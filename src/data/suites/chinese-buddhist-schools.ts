import type { PhilosophySuite } from '../../types/philosophy.ts';

const chineseBuddhistSchoolsSuite: PhilosophySuite = {
  id: 'chinese-buddhist-schools',
  code: '15',
  title: 'Chinese Sinification: Tiantai, Huayan & Pure Land',
  subtitle: 'Sanlun, Zhiyi’s Threefold Truth, Fazang’s Indra’s Net & Tariki Soteriology',
  group: 'Tantra, East Asian & Tibetan',
  guideWords: 'YINIAN SANQIAN — SHISHI WUAI',
  summary:
    'The reception and creative transformation of Indian Buddhism in China from the Eastern Han through the Tang and Song dynasties constitutes one of the richest philosophical syntheses in world history. Moving beyond early *geyi* ("matching concepts") analogies that assimilated *śūnyatā* to Xuanxue Neo-Daoist *benwu* ("original nonbeing"), Kumārajīva’s Chang’an translation bureau and his disciple Sengzhao (*Zhaolun*) separated Mādhyamika emptiness from ontological nothingness, laying the groundwork for Jizang’s *Sanlun* dialectical negation (*Double Truth on Three Levels*). Upon this foundation, indigenous Sinitic schools constructed comprehensive doctrinal classifications (*panjiao*) and totalistic ontologies: Zhiyi’s *Tiantai* integrated the *Lotus Sūtra* and Mādhyamika into the simultaneous *Threefold Truth* (*sandi*) and *Three Thousand Realms in a Single Thought-Moment* (*yinian sanqian*), while *Huayan* masters from Dushun and Zhiyan to Fazang (*Treatise on the Golden Lion*) and Zongmi articulated the *Fourfold Dharmadhātu*, culminating in the mutual non-obstruction of all phenomena (*shishi wu’ai*). Parallel to these scholastic architectures, *Pure Land* (*Jingtu*) thinkers—Huiyuan, Tanluan, Daochuo, and Shandao—forged an egalitarian soteriology centered on *Other-Power* (*tali*), Amitābha’s primal vow, and *nianfo*, while Xuanzang and Kuiji introduced rigorous *Weishi* (*Yogācāra*) epistemology that clashed with *Tathāgatagarbha*-rooted *xingqi* ("nature-origination") models from the *Awakening of Faith* (*Dasheng Qixinlun*), all amid fierce polemical encounters with Confucian and Daoist interlocutors from *Mouzi* and Huiyuan to Han Yu and Song Neo-Confucianism.',
  primarySources: [
    'Sengzhao (僧肇, 384–414), Zhaolun 肇論 (Treatises of Sengzhao: Wubuqian lun, Buzhenkong lun, Borewuzhi lun, Niepan wuming lun; T1858)',
    'Jizang (吉藏, 549–623), Erdi yi 二諦義 (Meaning of the Two Truths; T1854) & Sanlun Xuanyi 三論玄義 (Profound Meaning of the Three Treatises; T1852)',
    'Zhiyi (智顗, 538–597), Mohe Zhiguan 摩訶止觀 (Great Calming and Contemplation; T1911)',
    'Zhiyi (智顗), Fahua Xuanyi 法華玄義 (Profound Meaning of the Lotus Sūtra; T1716) & Fahua Wenju 法華文句 (T1718)',
    'Dushun (杜順, 557–640), Huayan Fajie Guanmen 華嚴法界觀門 (Contemplation of the Dharmadhātu; in T1884/T1867)',
    'Fazang (法藏, 643–712), Huayan Jinshizi zhang 華嚴金師子章 (Treatise on the Golden Lion; T1880) & Huayan Yicheng Jiao Yi Fenqi Zhang 華嚴一乘教義分齊章 (Wujiao zhang; T1866)',
    'Xuanzang (玄奘, 602–664) & Kuiji (窺基, 632–682), Cheng Weishi Lun 成唯識論 (Demonstration of Consciousness-Only; T1585)',
    'Paramārtha (真諦, attr. trans.), Dasheng Qixinlun 大乘起信論 (Awakening of Faith in the Mahāyāna; T1666)',
    'Tanluan (曇鸞, 476–542), Wuliangshoujing Youbotishe Yuanshengjie Zhu 無量壽經優婆提舍願生偈註 (Wangshenglun zhu; Commentary on Vasubandhu’s Sukhāvatīvyūhopadeśa; T1819)',
    'Shandao (善導, 613–681), Guan Wuliangshoufo jing shu 觀無量壽佛經疏 (Commentary on the Contemplation Sūtra; T1753)',
    'Huiyuan (慧遠, 334–416), Shamen bujing wangzhe lun 沙門不敬王者論 (A Monk Does Not Bow Down Before a King; in Hongming ji T2102)',
    'Han Yu (韓愈, 768–824), Yuan Dao 原道 (Inquiry on the Way) & Lun Fogu biao 論佛骨表 (Memorial on the Bone of the Buddha, 819 CE)',
  ],
  etymologyLexicon: [
    {
      term: 'Geyi',
      transliteration: '格義 (Géyì)',
      tradition: 'Early Chinese Buddhism / Hermeneutics',
      meaning: '"Matching concepts" or "categorizing meanings"—an early 4th-century pedagogical method (associated with Zhu Faya) pairing Indian Buddhist numerical lists and ontological terms with indigenous Chinese classical and Xuanxue Daoist vocabulary (e.g., śūnyatā = wu/benwu).',
      source: 'Gaoseng zhuan 高僧傳 (Biographies of Eminent Monks; T2059); Dao’an’s later critique',
      contrastTerm: 'Kumārajīva’s contextual translation & Sengzhao’s critique of benwu',
      teachingCue: 'Explain geyi not as naive ignorance, but as a bilingual bridge that created structural distortions later dismantled by Dao’an and Kumārajīva.',
    },
    {
      term: 'Erdi (Sanchong Erdi)',
      transliteration: '二諦 / 三重二諦 (Èrdì / Sānchóng Èrdì)',
      tradition: 'Sanlun (Chinese Madhyamaka)',
      meaning: 'The Two Truths (conventional *sudi* 俗諦 and ultimate *zhendi* 真諦), systematized by Jizang as a dialectical ladder of Three Levels where what counts as "ultimate" on a lower level becomes "conventional" on the next until all duality is negated in *wusuode* (non-acquisition).',
      source: 'Jizang, Erdi yi 二諦義 (T1854) & Dasheng Xuanlun 大乘玄論 (T1853)',
      contrastTerm: 'Static ontological two-world dualism (e.g., Xuanxue ben/mo)',
      teachingCue: 'Stress that Jizang’s Two Truths are *yuedi* (pedagogical principles/teachings, not two separate realms of objects).',
    },
    {
      term: 'Sandi (Yuanrong Sandi)',
      transliteration: '圓融三諦 (Yuánróng Sāndì)',
      tradition: 'Tiantai',
      meaning: 'The Perfectly Harmonized Threefold Truth: Emptiness (*kong* 空), Provisionality (*jia* 假), and the Middle (*zhong* 中), wherein each single dharma is simultaneously empty of self-nature, provisionally posited in interdependence, and the very Middle uniting both.',
      source: 'Zhiyi, Mohe Zhiguan 摩訶止觀 (T1911) & Fahua Xuanyi 法華玄義 (T1716)',
      contrastTerm: 'Gradual/sequential Threefold Truth (*cidi sandi* 次前三諦)',
      teachingCue: 'Use Zhiyi’s own metaphor of a bright mirror: clarity = emptiness, reflections = provisionality, the mirror itself = middle—three aspects in one instant.',
    },
    {
      term: 'Yinian Sanqian',
      transliteration: '一念三千 (Yīniàn Sānqiān)',
      tradition: 'Tiantai',
      meaning: 'Three Thousand Realms in a Single Thought-Moment: 10 Dharma-realms × 10 mutual inclusions (100 realms) × 10 Suchnesses (*shiru* 十如是) = 1,000 × 3 realms of existence (five aggregates, sentient beings, environment) = 3,000, all inherently entailed (*xingju*) in every concrete moment of mind.',
      source: 'Zhiyi, Mohe Zhiguan 摩訶止觀, fasc. 5a (T1911.46.54a)',
      contrastTerm: 'Huayan *xingqi* (pure mind generating phenomena)',
      teachingCue: 'Warn students: *yinian sanqian* does NOT mean "I create 3,000 worlds mentally" (idealism); it means every concrete thought-moment and all realms mutually entail one another without ontological priority.',
    },
    {
      term: 'Shishi Wu’ai',
      transliteration: '事事無礙 (Shìshì Wú’ài)',
      tradition: 'Huayan',
      meaning: 'Non-obstruction between phenomenon and phenomenon—the highest of the Fourfold Dharmadhātu (*sifajie*), in which every particular event (*shi*) contains and interpenetrates every other event (*shi*) through their shared emptiness/principle (*li*).',
      source: 'Dushun, Fajie Guanmen; Zhiyan; Chengguan, Huayan Fajie Xuanjing (T1883)',
      contrastTerm: 'Lishi wu’ai 理事無礙 (non-obstruction of principle and phenomenon)',
      teachingCue: 'Remind learners that *shishi wu’ai* is logically mediated by *lishi wu’ai*: particulars interpenetrate only because each is completely empty of fixed self-nature (*li*).',
    },
    {
      term: 'Panjiao',
      transliteration: '判教 (Pànjiào)',
      tradition: 'Tiantai / Huayan / Chinese Scholasticism',
      meaning: 'Doctrinal classification ("judging/dividing the teachings")—hermeneutical taxonomies ordering contradictory Indian scriptures into progressive pedagogical tiers (e.g., Tiantai *Five Periods and Eight Teachings*, Huayan *Five Teachings*).',
      source: 'Zhiyi, Fahua Xuanyi (T1716); Chegwan, Tiantai Sijiaoyi (T1931); Fazang, Wujiao zhang (T1866)',
      contrastTerm: 'Historical-critical philology or sect-rejection of rival sūtras',
      teachingCue: 'Frame *panjiao* as an indigenous Chinese solution to receiving five centuries of Indian Mahāyāna and Hīnayāna texts simultaneously without historical chronology.',
    },
    {
      term: 'Tali / Zili',
      transliteration: '他力 / 自力 (Tālì / Zìlì)',
      tradition: 'Pure Land (Jingtu)',
      meaning: 'Other-Power (the salvific power of Amitābha’s 18th Primal Vow) versus Self-Power (one’s own ascetic, meditative, and ethical efforts), first contrasted systematically by Tanluan on the basis of Nāgārjuna’s Easy vs. Difficult Path distinction.',
      source: 'Tanluan, Wangshenglun zhu 往生論註 (T1819); Daochuo, Anleji (T1958)',
      contrastTerm: 'Chan self-cultivation and monastic śīla-samādhi-prajñā path',
      teachingCue: 'Clarify that for Tanluan, *tali* is grounded in *śūnyatā* and non-duality—Amitābha’s Pure Land is unconditioned (*wuwei*), not a dualistic creator god rescuing souls.',
    },
    {
      term: 'Xingju vs. Xingqi',
      transliteration: '性具 vs. 性起 (Xìngjù vs. Xìngqǐ)',
      tradition: 'Tiantai vs. Huayan',
      meaning: '"Nature-inclusion" (*xingju*, Tiantai: ultimate reality inherently includes both pure and defiled/evil dharmas, *xing’e*) versus "nature-origination" (*xingqi*, Huayan: phenomena arise dynamically from the pure, luminous Buddha-nature / True Mind).',
      source: 'Zhiyi & Zhanran & Siming Zhili vs. Fazang & Chengguan (Avataṃsaka Ch. 37/50 *Rulai xingqi pin*)',
      contrastTerm: 'Weishi *parināma* (karmic seed-transformation in the ālayavijñāna)',
      teachingCue: 'This single pair (*xingju* vs. *xingqi*) unlocks the deepest metaphysical divide in Tang–Song Chinese Buddhism.',
    },
  ],
  progressionLadder: [
    {
      tier: 'Basic',
      focus: 'Translation shift, foundational schools, and core slogans',
      competency: 'Distinguish early *geyi* misreadings from Kumārajīva’s Mādhyamika translations, identify the founders and root texts of Sanlun, Tiantai, Huayan, Pure Land, and Weishi, and decode basic terms (*sandi*, *panjiao*, *shishi wu’ai*, *tali*).',
      diagnosticCheck: 'Can explain why Dao’an and Kumārajīva criticized *geyi* without relying on anachronistic slogans, and accurately match Zhiyi, Fazang, Jizang, Shandao, and Xuanzang to their core treatises.',
    },
    {
      tier: 'Intermediate',
      focus: 'Structural mechanics of Threefold Truth, Fourfold Dharmadhātu, and Pure Land hermeneutics',
      competency: 'Trace how Jizang’s Three Levels of Two Truths overcome reification, how Zhiyi derives *yinian sanqian* from the Threefold Truth, how Fazang links *Six Characteristics* and *Ten Mysterious Gates* to *shishi wu’ai*, and how Daochuo/Shandao justify *nianfo* in an age of *mofa*.',
      diagnosticCheck: 'Can reconstruct the Golden Lion analogy in Fazang’s treatise to show why *li* (gold) and *shi* (lion) are neither identical nor separate.',
    },
    {
      tier: 'Advanced',
      focus: 'Intra-Buddhist polemics (*panjiao*, *Weishi* vs. *Tathāgatagarbha*, *xingju* vs. *xingqi*) and Confucian-Daoist debates',
      competency: 'Analyze why Xuanzang’s *Cheng Weishi Lun* clashed with *Dasheng Qixinlun* soteriology over *icchantikas* and *tathāgatagarbha*, evaluate Tiantai’s *shanjia–shanwai* split over *xing’e* (inherent evil), and assess Huiyuan’s and Han Yu’s political-ontological arguments.',
      diagnosticCheck: 'Can show why Zhili defended "inherent evil" (*xing’e*) in Tiantai against *shanwai* Huayan-influenced Tiantai monks who posited a pure True Mind (*zhenxin*).',
    },
    {
      tier: 'Expert',
      focus: 'Fine-grained exegetical reconstructions and primary-source textual critiques',
      competency: 'Evaluate Sengzhao’s *Wubuqian lun* defense of temporal non-migration against standard Abhidharma momentariness, dissect Zhiyi’s critique of *Dilun/Shelun* vs. his own *yinian sanqian*, trace Zongmi’s *Yuanrenlun* synthesis of *Weishi*, *Madhyamaka*, and *Tathāgatagarbha*, and critique anachronistic Hegelian/monistic readings of Huayan.',
      diagnosticCheck: 'Can refute the claim that Fazang’s *shishi wu’ai* or Zhiyi’s *yinian sanqian* collapses into Vedāntic monism or subjective idealism using primary textual distinctions.',
    },
  ],
  coreConcepts: [
    {
      id: 'geyi-and-benwu-hermeneutics',
      name: 'Geyi ("Matching Concepts") & the Benwu Misreading',
      tier: 'Basic',
      subfield: 'translation-geyi-hermeneutics',
      definition:
        'An early Chinese exegetical practice (4th century CE, notably used by Zhu Faya and Kang Falang) that glossed Indian Buddhist concepts—especially *prajñā* and *śūnyatā*—through indigenous Daoist *Xuanxue* ("Dark Learning") terms such as *benwu* ("original nonbeing"), *wuwei*, and *li*, leading to early "Six Houses and Seven Schools" (*liujia qizong*) ontologies.',
      intuitiveAnalogy:
        'Like translating "quantum entanglement" using 19th-century "luminiferous ether" metaphors: it makes an alien framework intelligible to local scholars, while smuggled-in substance assumptions distort what the original theory denies.',
      mechanism:
        'In *Xuanxue* (Wang Bi, Guo Xiang), *benwu* functioned as the unmanifest, generative ontological root (*ti*) from which myriad things (*yong*) emerge. When Dao’an’s *benwu* school or early translators rendered *śūnyatā* as *benwu*, readers mistook emptiness (the relational lack of intrinsic nature) for a primordial void-substrate producing phenomena.',
      nuanceAndEdgeCases:
        'Recent scholarship (e.g., Victor Mair, Tang Yongtong’s nuance) notes *geyi* originally referred strictly to matching numerical lists (*shushu*, e.g., five precepts to five Confucian virtues) rather than all Sino-Buddhist vocabulary borrowing, though in broader philosophical historiography it names the Neo-Daoist conceptual assimilation corrected by Dao’an’s later doubts and Kumārajīva’s team.',
      argueAndTeachPlaybook:
        'Use *geyi* to demonstrate that "Sinification" was not linear: it began with conceptual hybridization, required a radical Mādhyamika corrective under Kumārajīva and Sengzhao, and only then yielded mature Sinitic systems.',
      linkedConceptIds: ['sengzhao-buzhenkong', 'kumarajiva-translation-bureau'],
      linkedSuiteIds: ['nagarjuna-madhyamaka', 'councils-and-canonization'],
      primarySource: 'Huijiao, Gaoseng zhuan 高僧傳 (T2059, biography of Zhu Faya); Sengzhao, Buzhenkong lun (T1858)',
      recallAnchor: 'Geyi = Daoist filter on Indian emptiness (*benwu* ≠ *śūnyatā*).',
    },
    {
      id: 'kumarajiva-translation-bureau',
      name: 'Kumārajīva’s Chang’an Bureau & Dynamic Translation',
      tier: 'Basic',
      subfield: 'translation-geyi-hermeneutics',
      definition:
        'The state-sponsored translation academy led by the Kuchean scholar-monk Kumārajīva (344–413) in Later Qin Chang’an (401–413), which translated the *Mūlamadhyamakakārikā* (*Zhonglun*), *Śataśāstra*, *Dvādaśamukha*, *Dazhidulun*, *Lotus Sūtra*, and *Vimalakīrti* with literary elegance and unprecedented philosophical precision.',
      intuitiveAnalogy:
        'Moving from rough word-for-word machine translation to a master seminar where an entire bilingual editorial board debates every technical term before writing a single polished line.',
      mechanism:
        'Kumārajīva replaced crude Daoist equivalents with disciplined Sino-Buddhist terminology (e.g., *kong* 空 for *śūnyatā*, *jiaming* 假名 for *prajñapti*, *shixiang* 實相 for *dharmatā*) and collaborated directly with elite Chinese literati-monks (Sengzhao, Sengrui, Daosheng), establishing the "Old Translations" (*jiuyi*) prized for literary resonance across East Asia.',
      nuanceAndEdgeCases:
        'Kumārajīva’s translations prioritized readability and doctrinal coherence over mechanical Sanskrit syntax—leading Xuanzang two centuries later to criticize the "Old Translations" for omitting nuances and to launch the literalist "New Translations" (*xinyi*). Yet East Asian liturgy and Tiantai/Chan continued to rely on Kumārajīva’s *Lotus* and *Diamond* translations.',
      argueAndTeachPlaybook:
        'Contrast Kumārajīva’s collaborative, idiomatically fluent *jiuyi* with Xuanzang’s philologically rigorous *xinyi* to show how translation theory itself became a philosophical battleground.',
      linkedConceptIds: ['geyi-and-benwu-hermeneutics', 'xuanzang-new-translation'],
      linkedSuiteIds: ['nagarjuna-madhyamaka', 'prajnaparamita-mahayana'],
      primarySource: 'Sengyou, Chu Sanzang Jiji 出三藏記集 (T2145); Kumārajīva, Zhonglun 中論 (T1564)',
      recallAnchor: 'Kumārajīva (401 CE) = Sanlun texts + *Lotus* + literary *jiuyi* precision.',
    },
    {
      id: 'sengzhao-buzhenkong',
      name: 'Sengzhao’s "Emptiness of the Unreal" (Buzhenkong)',
      tier: 'Intermediate',
      subfield: 'sanlun-three-treatise',
      definition:
        'Sengzhao’s (384–414) decisive Mādhyamika critique in *Buzhenkong lun* (On the Emptiness of the Unreal), dismantling three contemporary Chinese schools (*Xinwu*, *Jise*, and *Benwu*) by proving that "not real" (*buzhen*) is identical to "empty" (*kong*)—things do not need to be destroyed or reduced to an underlying *benwu* void to be empty.',
      intuitiveAnalogy:
        'A mirage does not turn into nothingness when you understand optics; the very shimmering appearance is already devoid of real water while remaining visibly present.',
      mechanism:
        'Sengzhao diagnoses each *Xuanxue*-tainted school: *Xinwu* ("nonbeing of mind") leaves external objects real while merely blanking consciousness; *Jise* ("emptiness as matter") fails to explain how matter itself lacks self-nature; *Benwu* ("original nonbeing") reifies *wu* into a separate source behind *you* (being). Using Kumārajīva’s Mādhyamika dialectic, Sengzhao shows *you* (conditioned existence) is neither truly existent (being dependent) nor non-existent (being conventionally manifest).',
      nuanceAndEdgeCases:
        'Despite his fierce anti-Daoist correction, Sengzhao still deploys classical Daoist prose rhythms (*Zhuangzi*, *Laozi* allusions) rhetorically—making his *Zhaolun* a classic case of using Daoist literary form to convey non-Daoist Buddhist logic.',
      argueAndTeachPlaybook:
        'Quote Sengzhao’s dictum—"Things are not truly real, hence they are called empty; it is not that things are wiped out to make them empty"—as the cleanest refutation of nihilistic misreadings of *śūnyatā*.',
      linkedConceptIds: ['geyi-and-benwu-hermeneutics', 'jizang-sanchong-erdi'],
      linkedSuiteIds: ['nagarjuna-madhyamaka'],
      primarySource: 'Sengzhao, Zhaolun 肇論: Buzhenkong lun 不真空論 (T1858.45.152a–153a)',
      recallAnchor: 'Buzhenkong: Unreal = Empty (no destruction of phenomena, no Daoist *benwu* substrate).',
    },
    {
      id: 'jizang-sanchong-erdi',
      name: 'Jizang’s Double Truth on Three Levels (Sanchong Erdi)',
      tier: 'Intermediate',
      subfield: 'sanlun-three-treatise',
      definition:
        'Jizang’s (549–623) systematic *Sanlun* reconstruction of Nāgārjuna’s Two Truths into a three-tier pedagogical progression (*sanchong erdi*), in which each higher level reveals the previous level’s "ultimate truth" to be merely a provisional "conventional truth" until all conceptual attachments dissolve into *wusuode* (non-acquisition).',
      intuitiveAnalogy:
        'Climbing scaffolding where each upper platform treats the platform below as ground, until you step past scaffolding altogether rather than treating the top plank as an eternal castle.',
      mechanism:
        'Level 1: Conventional = Being (*you*); Ultimate = Emptiness/Non-being (*wu*). Level 2: Conventional = duality of Being and Non-being; Ultimate = Neither Being nor Non-being (the Middle Way). Level 3: Conventional = duality of "duality vs. non-duality"; Ultimate = Neither duality nor non-duality (thoroughgoing *poyé xianzhèng*, "refuting the false is itself revealing the true").',
      nuanceAndEdgeCases:
        'Jizang insists the Two Truths are *yuedi* (hermeneutical teachings/principles for liberation) rather than *jingdi* (two ontological realms). Consequently, refuting erroneous views leaves no separate positive thesis (*wusuode*) to cling to—even "Middle Way" must not be reified.',
      argueAndTeachPlaybook:
        'Ask students: "On Level 2, why does Emptiness itself slide to the Conventional side?" Because as soon as someone clings to "everything is empty" as an ontological dogma, it becomes a reified view requiring higher negation.',
      linkedConceptIds: ['sengzhao-buzhenkong', 'zhiyi-threefold-truth'],
      linkedSuiteIds: ['nagarjuna-madhyamaka'],
      primarySource: 'Jizang, Erdi yi 二諦義 (T1854.45.90c–91a) & Dasheng Xuanlun (T1853)',
      recallAnchor: 'Three Levels: (1) Being/Emptiness -> (2) Duality/Non-duality -> (3) Neither dual nor non-dual (*wusuode*).',
    },
    {
      id: 'zhiyi-threefold-truth',
      name: 'Zhiyi’s Perfectly Harmonized Threefold Truth (Yuanrong Sandi)',
      tier: 'Intermediate',
      subfield: 'tiantai-philosophy-zhiyi',
      definition:
        'Tiantai master Zhiyi’s (538–597) transformation of Nāgārjuna’s MMK 24.18 into a symmetrical triad—Emptiness (*kong* 空), Provisionality (*jia* 假), and the Middle (*zhong* 中)—wherein each truth simultaneously *is* the other two without hierarchy or sequence.',
      intuitiveAnalogy:
        'Three sides of a single triangular prism or three facets of one mirror: you cannot isolate the mirror’s transparency (*kong*) from its capacity to display images (*jia*) or its unified presence (*zhong*).',
      mechanism:
        'Drawing on Kumārajīva’s translation of MMK 24.18 ("Dependent origination I call emptiness; it is also provisional designation; it is also the meaning of the Middle Way"), Zhiyi argues that any phenomenon is (1) Empty because it lacks fixed *svabhāva*, (2) Provisional because it functions relationally in everyday convention, and (3) Middle because it is simultaneously both and neither. In the *Perfect Teaching* (*yuanjiao*), contemplating one truth immediately realizes all three (*yixin san’guan*).',
      nuanceAndEdgeCases:
        'Crucially, Zhiyi distinguishes *cidi sandi* (sequential Threefold Truth of the Separate Teaching, where one moves linearly from emptiness to provisionality to middle) from *yuanrong sandi* (simultaneous identity of the three in the Perfect Teaching). Unlike some readings of Madhyamaka that treat emptiness as the final word and convention as merely instrumental, Tiantai grants *jia* (provisional phenomenal multiplicity) co-equal ultimacy with *kong*.',
      argueAndTeachPlaybook:
        'Highlight the ontological rehabilitation of *jia* (the provisional/mundane world): if *jia* is co-identical with *kong* and *zhong*, then ordinary daily existence and moral forms need not be transcended to reach the ultimate.',
      linkedConceptIds: ['yinian-sanqian', 'jizang-sanchong-erdi'],
      linkedSuiteIds: ['nagarjuna-madhyamaka', 'prajnaparamita-mahayana'],
      primarySource: 'Zhiyi, Mohe Zhiguan 摩訶止觀, fasc. 3a & 5a (T1911); Fahua Xuanyi (T1716)',
      recallAnchor: 'Sandi = Kong (Empty) ≡ Jia (Provisional) ≡ Zhong (Middle), simultaneous in one instant.',
    },
    {
      id: 'yinian-sanqian',
      name: 'Three Thousand Realms in a Single Thought-Moment (Yinian Sanqian)',
      tier: 'Advanced',
      subfield: 'tiantai-philosophy-zhiyi',
      definition:
        'Zhiyi’s culminating metaphysical-meditative doctrine in *Mohe Zhiguan* that a single concrete moment of ordinary, deluded mind (*yinian*) inherently encompasses (*xingju*) all 3,000 interpenetrating dharmas of the cosmos—every realm from hell-beings to Buddhas, every physical and mental factor.',
      intuitiveAnalogy:
        'A single pixel in an optical hologram: rather than storing one isolated dot or generating the scene outward, each concrete unit already embeds the interference pattern of the entire image.',
      mechanism:
        'Calculated via three concentric factors: 10 Dharma-realms (hell through Buddhahood) mutually include one another (*shijie huju* = 100 realms); each of the 100 possesses the *Lotus Sūtra*’s 10 Suchnesses (*shiru* 十如是 = 1,000); each of the 1,000 manifests across 3 domains (*san shijian*: five aggregates, sentient beings, and insentient environment) = 3,000. Zhiyi famously rejects both the *Dilun* view (pure mind produces all dharmas) and *Shelun* view (defiled *ālayavijñāna* produces all dharmas), insisting mind and dharmas are neither cause-and-effect nor separate—both are simultaneously non-dual *yinian sanqian*.',
      nuanceAndEdgeCases:
        'A standard scholarly blunder is reading *yinian sanqian* as subjective idealism ("the mind projects the 3,000 worlds"). Zhiyi explicitly states that the mind *neither precedes* the 3,000 dharmas (as in *Dilun*) *nor stands outside* them; rather, any one of the 3,000 dharmas—even a speck of dust—equally entails all 3,000 (*yise yixiang wufei zhongdao*). Contemplating the ordinary *deluded* mind (*wangxin*) directly is mandated because *xingju* entails *xing’e* (inherent evil) alongside inherent Buddhahood.',
      argueAndTeachPlaybook:
        'Always pair *yinian sanqian* with Zhiyi’s explicit rejection of *Dilun* ("one mind produces") and *Shelun* ("ālaya produces") in *Mohe Zhiguan* fasc. 5a—this kills the "Tiantai idealism" trap instantly.',
      linkedConceptIds: ['zhiyi-threefold-truth', 'xingju-vs-xingqi'],
      linkedSuiteIds: ['yogacara-cittamatra', 'chan-and-zen-philosophy'],
      primarySource: 'Zhiyi, Mohe Zhiguan 摩訶止觀, fasc. 5a (T1911.46.52b–55b)',
      recallAnchor: '10×10×10×3 = 3,000: Mind neither *produces* nor *precedes* dharmas; mutual *xingju* inclusion.',
    },
    {
      id: 'fazang-fourfold-dharmadhatu',
      name: 'Huayan Fourfold Dharmadhātu & Shishi Wu’ai',
      tier: 'Intermediate',
      subfield: 'huayan-totalistic-cosmology',
      definition:
        'The fourfold ontological architecture systematized by Chengguan from Dushun’s *Fajie Guanmen* and Fazang’s works: (1) Realm of Phenomena (*shi fajie*), (2) Realm of Principle (*li fajie*), (3) Non-obstruction of Principle and Phenomena (*lishi wu’ai*), and (4) Non-obstruction of Phenomena and Phenomena (*shishi wu’ai*).',
      intuitiveAnalogy:
        'Gold (*li*) and gold coins/lions (*shi*): every shape is purely gold (*lishi wu’ai*), and because every shape is made entirely of the same non-obstructing goldness, each shape inter-reflects all others like mirrors in Fazang’s Hall of Mirrors (*shishi wu’ai*).',
      mechanism:
        'Particular phenomena (*shi*) initially appear mutually exclusive in space and time (level 1). Contemplation of emptiness (*li*, level 2) reveals that every *shi* lacks intrinsic boundary and is totally identical with *li*, while *li* only exists embodied in *shi* (level 3: *lishi wu’ai*). Because *li* is indivisible and wholly present in every *shi*, any two phenomena *shi₁* and *shi₂* interpenetrate and mutually contain one another without losing their distinct identity (level 4: *shishi wu’ai*, symbolized by Indra’s Net).',
      nuanceAndEdgeCases:
        'Students often confuse *shishi wu’ai* with chaotic mush where distinctions vanish. Huayan insists on *both* mutual identity (*xiangji*) and mutual inclusion/interpenetration (*xiangru*) *while preserving* distinct phenomenal particularity (*bu huai xiang*). Moreover, Fazang’s *Treatise on the Golden Lion* shows that *lishi wu’ai* is the necessary logical bridge to *shishi wu’ai*—phenomena do not directly fuse without emptiness/principle.',
      argueAndTeachPlaybook:
        'Walk learners through Fazang’s famous demonstration for Empress Wu Zetian: placing ten mirrors around a central Buddha statue and a torch so every mirror reflects every other mirror’s reflection infinitely (*Chongchong wujin*).',
      linkedConceptIds: ['fazang-ten-mysterious-gates', 'xingju-vs-xingqi'],
      linkedSuiteIds: ['prajnaparamita-mahayana', 'engaged-buddhism-ecophilosophy'],
      primarySource: 'Dushun, Huayan Fajie Guanmen; Fazang, Huayan Jinshizi zhang (T1880); Chengguan, Huayan Fajie Xuanjing (T1883)',
      recallAnchor: '4 Dharmadhātus: Shi → Li → Lishi Wu’ai → Shishi Wu’ai (Indra’s Net).',
    },
    {
      id: 'tanluan-zili-tali',
      name: 'Tanluan’s Self-Power (Zili) vs. Other-Power (Tali)',
      tier: 'Basic',
      subfield: 'pure-land-jingtu',
      definition:
        'Tanluan’s (476–542) foundational Pure Land distinction in the *Wangshenglun zhu* separating liberation achieved through one’s own unaided effort in the "Difficult Path" (*zili* 自力) from birth in Sukhāvatī accomplished by relying upon Amitābha Buddha’s 18th Primal Vow in the "Easy Path" (*tali* 他力).',
      intuitiveAnalogy:
        'Walking ten thousand miles on foot across rugged mountains (*zili*, the Difficult Path) versus boarding a great ocean-going vessel powered by winds and currents (*tali*, the Easy Path), drawing on Nāgārjuna’s *Daśabhūmikavibhāṣā*.',
      mechanism:
        'Building on the *Daśabhūmikavibhāṣā* (trad. Nāgārjuna, Ch. 9 *Yixing pin*), Tanluan links the Difficult Path to *zili* (perseverance in a Buddha-less world of *mofa* risks regression) and the Easy Path to *tali* (entrusting oneself to Amitābha’s Vow-power, *benyuanli*). Crucially, Tanluan grounds *tali* in Mādhyamika philosophy: Amitābha’s Pure Land is unconditioned *dharmatā* (*shixiang shen* / *wuwei*), so "birth" there is paradoxically "non-birth" (*wusheng zhi sheng*), purifying the practitioner’s defiled karma upon entry.',
      nuanceAndEdgeCases:
        'Tanluan is NOT teaching anti-intellectual theism or effortless moral license: he explicitly integrates *śamatha-vipaśyanā* visualization from Vasubandhu’s *Five Gates of Mindfulness* (*wunianmen*) and insists *tali* works precisely because the practitioner’s self-clinging is empty (*śūnya*).',
      argueAndTeachPlaybook:
        'Emphasize that Tanluan fuses Nāgārjuna’s *śūnyatā* with Amitābha devotion—disproving the stereotype that Pure Land is "popular superstition" divorced from Mādhyamika philosophy.',
      linkedConceptIds: ['shandao-nianfo-three-minds', 'daochuo-mofa-two-gates'],
      linkedSuiteIds: ['japanese-modern-kyoto', 'prajnaparamita-mahayana'],
      primarySource: 'Tanluan, Wangshenglun zhu 往生論註 (T1819.40.826b, 844a)',
      recallAnchor: 'Tanluan: Difficult/Zili vs. Easy/Tali—and Pure Land birth = non-birth (*wusheng*).',
    },
    {
      id: 'huiyuan-shamen-bujing',
      name: 'Huiyuan’s "Monks Do Not Bow Before Kings" (Shamen Bujing Wangzhe)',
      tier: 'Intermediate',
      subfield: 'buddhist-confucian-daoist-debates',
      definition:
        'Lushan Huiyuan’s (334–416) landmark 404 CE political-philosophical treatise defending monastic autonomy against the warlord-regent Huan Xuan, arguing that ordained *śramaṇas* transcend mundane imperial hierarchy precisely so they can serve as universal spiritual benefactors of the realm.',
      intuitiveAnalogy:
        'An ambassador or court physician whose immunity from kneeling at court etiquette enables them to preserve a higher healing law that ultimately stabilizes the kingdom itself.',
      mechanism:
        'Facing Confucian charges of unfiliality (*buxiao*) and sedition (*bujing*), Huiyuan divides Buddhism into two tiers: lay Buddhists (*zaijia*) who obey filial piety and royal ritual (*li*), and renunciants (*chujia*) who step outside cosmic-social cycles of birth and death. By leaving household rituals, the monk breaks neither filiality nor loyalty—on the contrary, attaining liberation benefits ancestors and ruler alike, fulfilling Confucian ends (*shun*) through transcendent means.',
      nuanceAndEdgeCases:
        'In the same treatise (Chapter 5), Huiyuan advances the doctrine of *shenbumie* ("the spirit does not perish") to explain karmic rebirth to Chinese literati—a quasi-substantialist *shen* (spirit) notion borrowed from Chinese psychology that later Sanlun and Tiantai Buddhists criticized as subtly contradicting Indian *anātman*.',
      argueAndTeachPlaybook:
        'Show the double-edged nature of Huiyuan’s apology: politically brilliant in winning imperial exemption under Huan Xuan, yet philosophically vulnerable in using *shenbumie* ("imperishable spirit") to bridge karma to Chinese audiences.',
      linkedConceptIds: ['shenmie-vs-shenbumie', 'han-yu-anti-buddhist-polemic'],
      linkedSuiteIds: ['councils-and-canonization'],
      primarySource: 'Huiyuan, Shamen bujing wangzhe lun 沙門不敬王者論 (in Sengyou, Hongming ji 弘明集; T2102.52.29c–32b)',
      recallAnchor: 'Huiyuan (404 CE): Laymen bow; monks transcend hierarchy to benefit ancestors & state; *shenbumie*.',
    },
    {
      id: 'xingju-vs-xingqi',
      name: 'Xingju (Nature-Inclusion) vs. Xingqi (Nature-Origination)',
      tier: 'Expert',
      subfield: 'weishi-and-xingqi-debates',
      definition:
        'The defining metaphysical divide between mature Tiantai and Huayan: Tiantai *xingju* ("inherent inclusion") holds that ultimate Suchness inherently contains all pure and impure dharmas (*xing’e* included), whereas Huayan *xingqi* ("nature-origination") holds that all phenomena arise as the unobstructed manifestation of an intrinsically pure, luminous Buddha-nature (*zhenxin*).',
      intuitiveAnalogy:
        'Tiantai *xingju*: a mosaic where dark and bright tiles are equally intrinsic to the mosaic’s very pattern (*xing’e* cannot be excised). Huayan *xingqi*: pure white sunlight refracting into colors, where darkness/delusion is merely an adventitious cloud obscuring the sun.',
      mechanism:
        'Rooted in the *Awakening of Faith* (*Dasheng Qixinlun*) and *Avataṃsaka*’s Chapter on the Manifestation of the Tathāgata (*Rulai xingqi pin*), Huayan treats conditioned phenomena (*yuanqi*) as flowing from True Suchness responding to conditions (*suiyuan*) while remaining pure in essence (*bubian*). Tiantai (Zhiyi, Zhanran, and especially Song master Siming Zhili) objects that if Buddha-nature only includes purity, evil is either ontologically dualistic (a second root) or illusory—so Tiantai insists even Buddhas retain *xing’e* ("inherent evil" in principle, though unmanifested in action, *xiu’e* extinguished) in order to rescue beings in hell.',
      nuanceAndEdgeCases:
        'During the Song dynasty, this tension erupted into the *shanjia* ("Mountain Home," led by Zhili) vs. *shanwai* ("Off-Mountain," led by Wu’en and Yuanqing) schism within Tiantai itself, with Zhili fiercely purging Huayan-derived "One True Mind" (*yixin* as pure essence) readings from Tiantai doctrine.',
      argueAndTeachPlaybook:
        'Frame *xing’e* (inherent evil in Tiantai) as one of the boldest philosophical moves in Buddhist history—preventing non-duality from collapsing into naive purity-monism.',
      linkedConceptIds: ['yinian-sanqian', 'fazang-fourfold-dharmadhatu', 'dasheng-qixinlun-yixin-ermen'],
      linkedSuiteIds: ['tathagatagarbha-synthesis', 'chan-and-zen-philosophy'],
      primarySource: 'Siming Zhili, Shi Bu’er Men Zhiyao Chao 十不二門指要鈔 (T1928); Fazang, Huayan Tanxuan ji (T1733)',
      recallAnchor: 'Huayan *xingqi* = pure True Mind radiates phenomena; Tiantai *xingju* = totality includes *xing’e* without pure-essence bias.',
    },
  ],
  conceptualChains: [
    {
      id: 'chain-geyi-to-sanlun',
      title: 'From Xuanxue Geyi to Sanlun Dialectical Non-Acquisition',
      subfield: 'sanlun-three-treatise',
      arcSummary:
        'Traces how Chinese Buddhism broke free of Neo-Daoist ontological misreadings of emptiness (*benwu*) through Dao’an’s hermeneutical doubt, Kumārajīva’s Mādhyamika translations, Sengzhao’s *Zhaolun*, and Jizang’s Three-Level Two Truths.',
      synthesisTakeaway:
        'Sinification did not stay stuck in Daoist assimilation; Sanlun internalized Indian *śūnyatā* with surgical rigor before Tiantai and Huayan built Sinitic syntheses upon it.',
      linkedConceptIds: ['geyi-and-benwu-hermeneutics', 'kumarajiva-translation-bureau', 'sengzhao-buzhenkong', 'jizang-sanchong-erdi'],
      steps: [
        {
          stepNumber: 1,
          label: 'Xuanxue Geyi & Six Houses',
          thinkerOrText: 'Zhu Faya & Dao’an’s early *Benwu* / *Jise* / *Xinwu* schools',
          claim: 'Early Chinese thinkers map *śūnyatā* onto *Xuanxue* "original nonbeing" (*benwu*) or subjective mental blanking (*xinwu*).',
          transitionWhy: 'Dao’an himself grew suspicious of *geyi*, realizing Chinese Neo-Daoist substance-categories distorted Indian Buddhist texts.',
        },
        {
          stepNumber: 2,
          label: 'Kumārajīva’s Chang’an Bureau',
          thinkerOrText: 'Kumārajīva (401–413 CE), *Zhonglun* & *Dazhidulun*',
          claim: 'Translates Nāgārjuna and Āryadeva systematically, establishing *kong* (emptiness) as dependent co-arising rather than ontological void.',
          transitionWhy: 'Equipped with authentic Mādhyamika treatises, Kumārajīva’s Chinese disciples could audit earlier native schools.',
        },
        {
          stepNumber: 3,
          label: 'Sengzhao’s Refutation of the Three Schools',
          thinkerOrText: 'Sengzhao, *Buzhenkong lun* (*Zhaolun*)',
          claim: 'Demonstrates that *Xinwu*, *Jise*, and *Benwu* each reify either mind, matter, or nonbeing; emptiness simply means things are *buzhen* (lack self-standing reality).',
          transitionWhy: 'Sengzhao cleared the conceptual debris, leaving the question of how pedagogical tiers of truth operate.',
        },
        {
          stepNumber: 4,
          label: 'Jizang’s Three-Level Two Truths',
          thinkerOrText: 'Jizang, *Erdi yi* & *Sanlun Xuanyi*',
          claim: 'Reframes *saṃvṛti* and *paramārtha* as a three-level dialectical escalator ending in *wusuode* (non-acquisition), where refuting falsehood *is* revealing truth (*poyé xianzhèng*).',
          transitionWhy: 'Completes pure Mādhyamika deconstruction in China, setting up Zhiyi’s constructive turn to *Threefold Truth*.',
        },
      ],
    },
    {
      id: 'chain-tiantai-lotus-yinian',
      title: 'Zhiyi’s Tiantai Architecture: Panjiao → Threefold Truth → Yinian Sanqian',
      subfield: 'tiantai-philosophy-zhiyi',
      arcSummary:
        'Follows Zhiyi’s transformation of the *Lotus Sūtra* and Mādhyamika into an integrated hermeneutical, ontological, and meditative system.',
      synthesisTakeaway:
        'Tiantai unites scripture classification (*panjiao*), non-dual truth (*sandi*), and contemplative practice (*zhiguan*) into one seamless circle.',
      linkedConceptIds: ['zhiyi-threefold-truth', 'yinian-sanqian', 'xingju-vs-xingqi'],
      steps: [
        {
          stepNumber: 1,
          label: 'Hermeneutical Resolution via Panjiao',
          thinkerOrText: 'Zhiyi, *Fahua Xuanyi* (Five Periods & Eight Teachings)',
          claim: 'Reconciles conflicting Hīnayāna and Mahāyāna sūtras as progressive *upāya* culminating in the *Ekayāna* Perfect Teaching of the *Lotus Sūtra*.',
          transitionWhy: 'If the *Lotus* opens provisional teachings to reveal the One Vehicle, what philosophical truth grounds that integration?',
        },
        {
          stepNumber: 2,
          label: 'Symmetrical Threefold Truth (Yuanrong Sandi)',
          thinkerOrText: 'Zhiyi, *Mohe Zhiguan* & *Wei Mo Jing Xuanshu*',
          claim: 'Expands MMK 24.18 so Emptiness (*kong*), Provisionality (*jia*), and the Middle (*zhong*) are simultaneously identical, rehabilitating the provisional world.',
          transitionWhy: 'If every provisional dharma is identical with Emptiness and the Middle, each concrete locus must imply the whole.',
        },
        {
          stepNumber: 3,
          label: 'Three Thousand Realms in One Thought (Yinian Sanqian)',
          thinkerOrText: 'Zhiyi, *Mohe Zhiguan* fasc. 5a',
          claim: 'A single concrete moment of ordinary mind inherently entails (*xingju*) all 10×10×10×3 = 3,000 realms without idealistic production.',
          transitionWhy: 'Requires a direct contemplative method grounded in ordinary experience rather than rarefied trance.',
        },
        {
          stepNumber: 4,
          label: 'Contemplating the Ordinary Mind (Guan Yinian Xin)',
          thinkerOrText: 'Zhiyi’s *Ten Modes of Contemplation* (*Shisheng Guanfa*) & Zhili’s *xing’e*',
          claim: 'The meditator contemplates the immediate, deluded thought-moment itself as the locus of Awakening, grounding later Tiantai *xing’e* realism.',
          transitionWhy: 'Secures Tiantai’s distinctive non-idealistic immanence against Huayan’s pure-mind *xingqi*.',
        },
      ],
    },
    {
      id: 'chain-pure-land-soteriology',
      title: 'The Pure Land Paradigm Shift: Huiyuan → Tanluan → Daochuo → Shandao',
      subfield: 'pure-land-jingtu',
      arcSummary:
        'Charts how Pure Land evolved from elite monastic visualization on Mount Lu into an inclusive, philosophically grounded soteriology of oral *nianfo* and *Other-Power* (*tali*).',
      synthesisTakeaway:
        'Pure Land shifted the soteriological center of gravity from exceptional meditative *zili* to universal trust in Amitābha’s Vow without abandoning Mahāyāna emptiness.',
      linkedConceptIds: ['tanluan-zili-tali'],
      steps: [
        {
          stepNumber: 1,
          label: 'Elite Contemplative Nianfo',
          thinkerOrText: 'Lushan Huiyuan (402 CE White Lotus Society, *Pratyutpanna Samādhi*)',
          claim: 'Aristocratic monks and literati vow rebirth in Sukhāvatī through rigorous meditative visualization (*guanxiang nianfo*) of Amitābha.',
          transitionWhy: 'Accessible only to leisured elite practitioners; raised the question of how ordinary beings in troubled times attain liberation.',
        },
        {
          stepNumber: 2,
          label: 'Other-Power Grounded in Śūnyatā',
          thinkerOrText: 'Tanluan, *Wangshenglun zhu*',
          claim: 'Uses Nāgārjuna’s Easy vs. Difficult Path to contrast *zili* and *tali*, arguing Amitābha’s Pure Land is unconditioned *dharmatā* where birth is non-birth.',
          transitionWhy: 'Provided the metaphysical justification for *tali*, which Daochuo next situated historically.',
        },
        {
          stepNumber: 3,
          label: 'Historical Crisis of Mofa & Two Gates',
          thinkerOrText: 'Daochuo, *Anleji* (Collection on the Land of Peace and Bliss)',
          claim: 'Diagnoses the era as *mofa* (Latter Dharma), dividing all Buddhism into the *Sacred Path* (*shengdaomen*, now near-impossible) and the *Pure Land Gate* (*jingtumen*).',
          transitionWhy: 'Created urgency for a concrete, universally practicable method matching ordinary capacities.',
        },
        {
          stepNumber: 4,
          label: 'Oral Recitation & the Three Minds',
          thinkerOrText: 'Shandao, *Guan Wuliangshoufo jing shu*',
          claim: 'Elevates vocal *nianfo* (*chengming nianfo*) as the Primary Act (*zhengdingye*) guaranteed by the 18th Vow, paired with the *Three Minds* (*sanxin*) and *Two Rivers and a White Path*.',
          transitionWhy: 'Defined East Asian Pure Land orthodoxy, directly inspiring Hōnen and Shinran in Japan.',
        },
      ],
    },
  ],
  argumentReconstructions: [
    {
      id: 'arg-sengzhao-wubuqian',
      title: 'Sengzhao’s Argument That Things Do Not Migrate Across Time (Wubuqian)',
      subfield: 'sanlun-three-treatise',
      proponent: 'Sengzhao (僧肇)',
      sourceWork: 'Wubuqian lun 物不遷論 (Treatise on the Non-Migration of Things; Zhaolun, T1858)',
      premises: [
        'P1: Ordinary perception splits stillness and motion, assuming a single enduring object "moves" from past (*xi*) into present (*jin*).',
        'P2: If past things actually arrived in the present, then past causes would still exist in the present (contradicting temporal change and impermanence).',
        'P3: Conversely, if present effects existed in the past, effects would pre-exist their causes (contradicting causation and dependent origination).',
        'P4: Therefore, past dharmas remain strictly at their past locus (*ge xing yu yishi*) and present dharmas at their present locus, yet causal continuity operates conventionally without a traveling substratum.',
      ],
      bridgeRule:
        'Non-duality of stillness and motion (*dongjing weishi*): motion *is* stillness seen dynamically, because nothing travels across instants.',
      conclusion:
        'True stillness does not mean stopping motion; rather, "searching for past things in the past reveals they were never absent there, and searching for them in the present reveals they never arrived here"—everything abides in its moment without substance-migration.',
      steelmanVersion:
        'Sengzhao anticipates modern perdurantist/stage-theoretic accounts of persistence: there is no enduring thing-substrate (*svabhāva*) sliding along a timeline; causal succession links discrete temporal stages without anything crossing the temporal boundary.',
      classicObjection:
        'Does *Wubuqian* collapse into Sarvāstivāda eternalism ("past dharmas still exist in the past") or violate karma if the past actor never reaches the present recipient?',
      counterReply:
        'No: Sengzhao explicitly affirms in *Buzhenkong lun* that dharmas lack *svabhāva* even in their own moment; saying past things "do not go" (*buqu*) denies an enduring entity that relocates, while causal dependence (*yinyuan*) preserves karmic continuity without substance-identity—a point Jizang and later Huayan commentators clarified against eternalist misreadings.',
      seminarDebateMove:
        'Compare Sengzhao’s *Wubuqian* directly with Dōgen’s *Uji* ("Being-Time") and Nāgārjuna’s MMK Ch. 2 (critique of motion) to show how *Wubuqian* rethinks motion without substantialism.',
      teachingAnalogy:
        'Frames on a film reel: Frame 1 never slides into Frame 2’s slot on the strip, yet projecting the sequence produces seamless narrative continuity.',
    },
    {
      id: 'arg-fazang-golden-lion',
      title: 'Fazang’s Golden Lion Proof of Lishi Wu’ai and Shishi Wu’ai',
      subfield: 'huayan-totalistic-cosmology',
      proponent: 'Fazang (法藏)',
      sourceWork: 'Huayan Jinshizi zhang 華嚴金師子章 (Treatise on the Golden Lion, T1880)',
      premises: [
        'P1: Gold (*li*, principle/emptiness) lacks any intrinsic shape of its own, yet without gold there is no lion (*shi*, phenomenon) at all.',
        'P2: Every particular part of the lion—its eye, ear, mane, claw—is 100% gold, not partly gold and partly "lion-stuff."',
        'P3: Therefore, gold (*li*) is wholly and indivisibly present in the lion’s eye and wholly present in its ear (*lishi wu’ai*).',
        'P4: Since the entire essence of the lion’s eye *is* the whole indivisible gold, and the entire essence of the lion’s ear *is* that exact same gold, the eye and ear mutually include one another without erasing their distinct shapes (*shishi wu’ai*).',
      ],
      bridgeRule:
        'Totalistic identity of *li* and *shi* (*quanti xiangji*): because principle has no fractional parts, wherever principle is, the *whole* principle—and thus all phenomena grounded in it—is present.',
      conclusion:
        'Every single hair of the Golden Lion contains the entire lion and all infinite lions (*yiyi mao zhong jie you jinzishi*), establishing the non-obstruction of phenomenon and phenomenon (*shishi wu’ai*).',
      steelmanVersion:
        'Fazang is not claiming physical parts occupy the same spatial volume like colliding billiard balls; rather, at the level of ontological grounding (*li*), no phenomenon has an independent essence separating it from the relational totality of all other phenomena.',
      classicObjection:
        'If gold is the unchanging substrate (*ti*) and the lion-shapes are temporary appearances (*yong*), isn’t Fazang smuggled back into Brahmanical Advaita Vedānta (Brahman = gold, world = ornaments), violating Buddhist *anātman* and *śūnyatā*?',
      counterReply:
        'Fazang immediately blocks the Vedāntic reading in Section 2 (*Bian se kong*, "Discerning Matter and Emptiness"): the "gold" itself is merely a pedagogical stand-in for *śūnyatā* (dependent emptiness), NOT a self-existent eternal substance! Furthermore, gold itself depends on conditions and has no independent *svabhāva* apart from its manifestations (*shi*).',
      seminarDebateMove:
        'Ask any student who calls Huayan "substance monism": "In Fazang’s treatise, does gold exist apart from the lion, or is gold itself a metaphor for *śūnyatā*?" Point straight to Section 2 (*Bian se kong*).',
      teachingAnalogy:
        'A melody and its notes: the musical key/tonality (*li*) has no sound apart from notes (*shi*), yet every note embodies the entire tonal grammar connecting it to every other note in the symphony.',
    },
    {
      id: 'arg-zhili-xinge-shanjia',
      title: 'Siming Zhili’s Defense of Inherent Evil (Xing’e) Against Shanwai Idealism',
      subfield: 'tiantai-philosophy-zhiyi',
      proponent: 'Siming Zhili (四明知禮, 960–1028)',
      sourceWork: 'Shi Bu’er Men Zhiyao Chao 十不二門指要鈔 (T1928) & Guanyin Xuanyi Ji (T1727)',
      premises: [
        'P1: According to Zhiyi’s *yinian sanqian*, all 10 Dharma-realms—including the three evil paths (hell, hungry ghosts, animals) and the realm of *icchantikas*—are inherently entailed (*xingju*) in ultimate reality.',
        'P2: The *Shanwai* ("Off-Mountain") Tiantai faction, influenced by Huayan *xingqi* and Guifeng Zongmi, claims only an intrinsically pure "True Mind" (*zhenxin*) is inherent, while evil arises solely from accidental ignorance (*yuanqi*).',
        'P3: If evil has no basis in ultimate nature (*xing*), then either evil originates from nothing (causeless), from a second non-Buddha source (metaphysical dualism), or is wholly illusory—meaning a Buddha would lack any intrinsic ontological link to the hell-realms needed to manifest there compassionately.',
        'P4: Conversely, distinguishing *nature* (*xing*) from *cultivation* (*xiu*): a Buddha retains *xing’e* (inherent evil in principle/potential) while having completely severed *xiu’e* (actualized karmic evil in action).',
      ],
      bridgeRule:
        'Symmetry of *xingju* non-duality: what cannot be conceptually excluded from Suchness (*dharmatā*) cannot be purged from *nature*, only transformed in *cultivation*.',
      conclusion:
        'Both Buddhas and ordinary beings possess inherent good (*xingde*) and inherent evil (*xing’e*) equally in nature; enlightenment transforms cultivated evil (*xiu’e*) into skillful means (*upāya*) without mutilating the 3,000-realm totality.',
      steelmanVersion:
        'Zhili provides a non-dualistic solution to the problem of evil: evil is neither an independent Manichaean force nor an inexplicable accident corrupting a pristine Absolute, because potentiality for all ten realms belongs to the relational structure of *dharmatā* itself.',
      classicObjection:
        'Does attributing *xing’e* ("inherent evil") to the Buddha imply that an awakened Buddha still harbors greed, hatred, and delusion or might commit evil deeds?',
      counterReply:
        'Zhili anticipates this via the *xing* (nature-inclusion) vs. *xiu* (cultivated/actualized) distinction: *xiu’e* (deluded afflictions and karmic acts) is completely eradicated in Buddhahood, whereas *xing’e* means the structural potential of the lower realms remains present as the very condition enabling the Buddha’s compassionate manifestation (*yinghua*) among beings in hell without defilement.',
      seminarDebateMove:
        'Deploy the *xing’e* / *xiu’e* distinction whenever someone equates Tiantai with generic East Asian "innate goodness" (*benjue* / original enlightenment) optimism.',
      teachingAnalogy:
        'An expert actor who has mastered every emotion including villainy (*xing’e* in repertoire) without personally harboring malice (*xiu’e*): because the range exists in their art, they can enter any tragic scene to awaken the audience.',
    },
  ],
  operationalAnalysis: {
    id: 'op-panjiao-diagnostic',
    title: 'Doctrinal Classification (Panjiao) Diagnostic Protocol',
    subfield: 'tiantai-philosophy-zhiyi',
    purpose:
      'Analyze how Chinese Buddhist scholastics resolve apparent contradictions across the Indian Tripiṭaka using Tiantai’s *Five Periods and Eight Teachings* vs. Huayan’s *Five Teachings* without rejecting any canonical sūtra as spurious.',
    steps: [
      {
        phase: 'Step 1: Identify the Scriptural Tension',
        operation:
          'Pinpoint the exact doctrinal clash (e.g., *Āgama* teaching of *anātman* and nirvāṇa-extinction vs. *Mahāparinirvāṇa Sūtra* teaching of permanent *Buddha-dhātu*, or *Prajñāpāramitā* total emptiness vs. *Saṃdhinirmocana* Three Turnings).',
        edgeCaseFailure:
          'Treating conflicting sūtras as historical accidents or picking one text while dismissing others as "corrupted"—a move rejected by Chinese *panjiao* exegetes.',
      },
      {
        phase: 'Step 2: Apply Audience & Capacity Indexing (Huayi / Huafa)',
        operation:
          'Determine who the Buddha addressed and by what pedagogical mode: in Tiantai, distinguish *Huayi* (Four Methods: Sudden, Gradual, Secret, Indeterminate) from *Huafa* (Four Doctrines: Tripiṭaka, Shared, Separate, Perfect).',
        edgeCaseFailure:
          'Confusing Tiantai’s chronological *Five Periods* (Avataṃsaka → Āgama → Vaipulya → Prajñāpāramitā → Lotus/Nirvāṇa) with the *Huafa* doctrines—for instance, forgetting that the *Lotus* belongs to the Perfect Teaching while the *Avataṃsaka* mixes Separate and Perfect.',
      },
      {
        phase: 'Step 3: Contrast Tiantai vs. Huayan Ranking Criteria',
        operation:
          'Check whether the taxonomy ranks *unfiltered revelation* vs. *pedagogical skillfulness*: Fazang’s Huayan places *Avataṃsaka* at the summit (5th *Round Teaching* *yuanjiao*) as direct unmediated expression (*chuxin* / *benjiao*), whereas Zhiyi places the *Lotus* at the summit because it *opens and integrates* all earlier provisional vehicles (*kaiquan xianshi*).',
        edgeCaseFailure:
          'Assuming Tiantai and Huayan agree on the same text as supreme, or overlooking that Huayan splits "Gradual" into Elementary (*shijiao*, Madhyamaka/Yogācāra) and Final (*zhongjiao*, Tathāgatagarbha).',
      },
      {
        phase: 'Step 4: Audit Soteriological Consequences',
        operation:
          'Verify how the classification shapes practice: e.g., Huayan treats *Madhyamaka* and *Yogācāra* as "Elementary Mahāyāna" (*shijiao*) inferior to *Tathāgatagarbha* (*zhongjiao*), whereas Sanlun’s Jizang rejects multi-tier hierarchy in favor of *Three Dharma-Wheels* centering on Prajñāpāramitā/Lotus non-duality.',
        edgeCaseFailure:
          'Assuming *panjiao* is neutral cataloging; in reality, every *panjiao* is a polemical hierarchy placing its own school’s root sūtra at the apex.',
      },
    ],
    workedCase: {
      scenario:
        'A student reads the *Heart Sūtra* ("no ignorance, no extinction of ignorance, no wisdom, no attainment") alongside the *Nirvāṇa Sūtra* ("all sentient beings possess Buddha-nature, permanent, blissful, self, pure") and concludes that the two texts logically contradict each other.',
      diagnosis:
        'Using Zhiyi’s Tiantai *panjiao*, the *Heart Sūtra* belongs to the 4th *Prajñāpāramitā* Period—expounding the Shared and Separate teachings to purge śrāvaka attachment to *dharmas* through *śūnyatā*. The *Nirvāṇa Sūtra* belongs to the 5th *Lotus–Nirvāṇa* Period ("ghee" stage), deploying positive *Buddha-nature* vocabulary as *upāya* for *Perfect* integration (*kaiquan xianshi*), not reifying an Upaniṣadic Ātman. Under Fazang’s Huayan *Five Teachings*, by contrast, *Prajñāpāramitā* emptiness exemplifies the *Elementary Mahāyāna* (*shijiao*, negating characteristics), whereas *Nirvāṇa/Qixinlun* Tathāgatagarbha exemplifies the *Final Mahāyāna* (*zhongjiao*, revealing true nature).',
    },
    applyInDebateOrTeaching:
      'Have students classify the exact same sūtra (*Vimalakīrti* or *Avataṃsaka*) twice—once as Zhiyi, once as Fazang—to expose how *panjiao* operates as competing philosophical hermeneutics.',
  },
  wisdomOutline: [
    'Geyi built the bridge into China, but Kumārajīva and Sengzhao had to burn down its Neo-Daoist *benwu* scaffolding so *śūnyatā* could breathe.',
    'Sengzhao’s golden rule: phenomena do not turn into zero to become empty—their dependent unreality *is* their emptiness (*buzhenkong*).',
    'Jizang’s Three Levels of Two Truths are a ladder you kick away at every rung: the moment "Emptiness" becomes a dogma, it drops back to Conventional.',
    'Zhiyi rescued the everyday world from dismissal by proving *Provisionality* (*jia*) is co-equal with *Emptiness* (*kong*) in the *Threefold Truth*.',
    'Yinian sanqian is anti-idealism disguised as mind-contemplation: a single thought-moment does not *create* 3,000 worlds—it *entails* them.',
    'In Huayan, *shishi wu’ai* (phenomena interpenetrating phenomena) stands on the shoulders of *lishi wu’ai*—without emptiness, particulars would merely collide.',
    'Tanluan’s *tali* is not theistic grace from a creator outside the universe; it is *śūnyatā*-grounded resonance with Amitābha’s unconditioned Vow.',
    'Where Huayan *xingqi* sees phenomena shining out of a pure True Mind, Tiantai *xingju* dares to say even Buddhahood inherently includes *xing’e*.',
  ],
  connectionsAndPatterns: {
    recurringPatterns: [
      {
        name: 'Substance-To-Function Reinterpretation (Ti–Yong 體用)',
        subfield: 'translation-geyi-hermeneutics',
        mechanics:
          'Indigenous Chinese polarity between *ti* (essence/root) and *yong* (function/manifestation), adapted by Chinese Buddhists (*Dasheng Qixinlun*, Huayan, Zongmi) to explain how non-dual emptiness/Suchness expresses dynamic compassionate activity without dualism.',
        canonicalExamples: [
          'Dasheng Qixinlun: Three Greatnesses—Essence (*ti*), Characteristics (*xiang*), Function (*yong*)',
          'Fazang’s Golden Lion: Gold (*ti*) and Lion-form (*yong*)',
          'Sengzhao’s *Borewuzhi*: *ti* (non-knowing wisdom) and *yong* (responsive illumination)',
        ],
        recognitionCue: 'Look for arguments showing an unmoving principle cannot exist apart from its dynamic activity—unlike Indian *svabhāva* vs. *lakṣaṇa*.',
        teachingHook: 'Warn learners that *ti* in Chinese Buddhism means relational nature/emptiness, not an unchanging Aristotelian substance.',
        linkedConceptIds: ['geyi-and-benwu-hermeneutics', 'fazang-fourfold-dharmadhatu'],
      },
      {
        name: 'Hermeneutical Reconciliation via Doctrinal Tiers (Panjiao)',
        subfield: 'tiantai-philosophy-zhiyi',
        mechanics:
          'Rather than declaring rival canonical scriptures inauthentic, Chinese masters arrange all translated sūtras into ascending pedagogical audiences (*Sudden/Gradual*, *Provisional/Perfect*) so apparent contradictions become developmental stages.',
        canonicalExamples: [
          'Zhiyi’s Five Periods & Eight Teachings (*Wushi Bajiao*)',
          'Fazang’s Five Teachings & Ten Doctrines (*Wujiao Shizong*)',
          'Xuanzang/Kuiji’s Three Dharma-Wheels (*Sanfalun*, from *Saṃdhinirmocana*)',
        ],
        recognitionCue: 'Whenever a Chinese master asks "To whom and for what pedagogical purpose was this sūtra spoken?" you are seeing *panjiao*.',
        teachingHook: 'Compare *panjiao* to a university curriculum: Kindergarten math doesn’t contradict calculus; it scaffolds toward it.',
        linkedConceptIds: ['zhiyi-threefold-truth', 'fazang-fourfold-dharmadhatu'],
      },
      {
        name: 'Soteriological Democratization in the Age of Mofa',
        subfield: 'pure-land-jingtu',
        mechanics:
          'Belief in the decline of the Dharma (*mofa* 末法) motivates shifting away from elite monastic virtuosity toward accessible, universal practices (*nianfo*, *Lotus* faith, one-moment *guanxin*) capable of liberating householders and "evil persons" (*efu*).',
        canonicalExamples: [
          'Daochuo’s *Anleji*: Sacred Path (*shengdao*) vs. Pure Land (*jingtu*)',
          'Shandao’s focus on the 18th Vow for *fanfu* (ordinary deluded beings)',
          'Zhiyi’s lay-accessible *Lotus* repentance and 10-Realms inclusivism',
        ],
        recognitionCue: 'Arguments citing human moral incapacity in the final Dharma-age (*mofa*) as warrant for radical *upāya*.',
        teachingHook: 'Notice the paradox: pessimistic diagnosis of history (*mofa*) produces the most optimistic, universal soteriology.',
        linkedConceptIds: ['tanluan-zili-tali'],
      },
      {
        name: 'Apologetic Synthesis Under Confucian Political Pressure',
        subfield: 'buddhist-confucian-daoist-debates',
        mechanics:
          'When attacked as unfilial, seditious, or fiscally parasitic, Chinese Buddhist apologists argue that Buddhist liberation fulfills Confucian moral aims (*xiao* filial piety, cosmic harmony) on a deeper universal register.',
        canonicalExamples: [
          'Mouzi *Lihuolun* (c. 3rd–5th c.): pairing Buddhist precepts with Confucian virtues',
          'Huiyuan’s *Shamen bujing wangzhe lun* (404 CE): monks benefit ancestors and throne universally',
          'Zongmi’s *Yuanrenlun* (9th c.): incorporating Confucian/Daoist ethics as the lowest *Human-and-Heaven* vehicle (*rentian jiao*)',
        ],
        recognitionCue: 'Defensive move reframing renunciation (*chujia*) as "higher filial piety" rather than anti-family rebellion.',
        teachingHook: 'Show how Zongmi’s *Yuanrenlun* folds Confucius and Laozi *inside* Buddhist *panjiao* instead of merely refuting them.',
        linkedConceptIds: ['huiyuan-shamen-bujing'],
      },
    ],
    crossConnections: [
      {
        targetSuiteId: 'nagarjuna-madhyamaka',
        targetSuiteTitle: 'Nāgārjuna & The Madhyamaka Dialectic',
        bridgeConcept: 'MMK 24.18 & Two Truths (*Satyadvaya*)',
        structuralParallel:
          'Both Sanlun (Sengzhao, Jizang) and Tiantai (Zhiyi) anchor their entire systems in Kumārajīva’s translation of MMK 24.18 and the Two Truths dialectic.',
        keyContrast:
          'Sanlun preserves Nāgārjuna’s apophatic *prasajya*-style negation via Three Levels of Two Truths (*wusuode*), whereas Tiantai symmetrically upgrades provisionality (*jia*) into the Threefold Truth (*sandi*) and *yinian sanqian*.',
        teachingBridge:
          'Put MMK 24.18 in Sanskrit beside Kumārajīva’s Chinese rendering (*yi shijiaming*, *yi shi zhongdao yi*) to show how one translation phrase launched Tiantai *sandi*.',
      },
      {
        targetSuiteId: 'yogacara-cittamatra',
        targetSuiteTitle: 'Yogācāra, Vijñaptimātra & Eight Consciousnesses',
        bridgeConcept: 'Ālayavijñāna vs. Tathāgatagarbha / True Mind',
        structuralParallel:
          'Xuanzang’s *Cheng Weishi Lun* preserves the Indian Dharmapāla lineage of *vijñaptimātra*, seed-transformation (*bīja*), and five *gotras*, directly continuing Indian Yogācāra.',
        keyContrast:
          'Earlier Paramārtha-era *Shelun/Dilun* syntheses and the *Dasheng Qixinlun* merged *ālayavijñāna* with immaculate *Tathāgatagarbha*—which Xuanzang’s *Weishi* rejected, yet Sinitic *Xingqi* schools (Huayan, Chan) favored.',
        teachingBridge:
          'Explain why Xuanzang’s intellectually brilliant *Faxiang/Weishi* school remained small in China: its denial of universal Buddhahood (*icchantika* exclusion) clashed with Chinese *Tathāgatagarbha* optimism.',
      },
      {
        targetSuiteId: 'japanese-modern-kyoto',
        targetSuiteTitle: 'Japanese Traditions & The Kyoto School',
        bridgeConcept: 'Chinese Root Doctrines → Japanese Kamakura & Tendai Transformations',
        structuralParallel:
          'Every major Japanese Buddhist school inherits a Chinese Tang–Song template: Saichō’s Tendai from Zhiyi/Zhanran, Kegon from Fazang, and Hōnen/Shinran’s Jōdo from Tanluan, Daochuo, and Shandao.',
        keyContrast:
          'While Chinese Tiantai balanced *zhiguan* meditation with *yinian sanqian* realism, Japanese *Hongaku* radicalized original enlightenment; similarly, Shinran pushed Shandao’s *tali* even further by turning even *faith* (*shinjin*) into Amitābha’s gift.',
        teachingBridge:
          'Trace Hōnen’s direct conversion upon reading Shandao’s *Guanjing shu* passage on single-minded *nianfo* (*yixiang zhuan nian*).',
      },
    ],
  },
  keyDistractors: [
    {
      id: 'dist-benwu-sunyata',
      trapName: 'Conflating Xuanxue Benwu ("Original Nonbeing") with Buddhist Śūnyatā',
      subfield: 'translation-geyi-hermeneutics',
      severity: 'Lethal',
      confusedPair: 'Daoist *benwu* (primordial unmanifest source) vs. Mādhyamika *śūnyatā* (lack of intrinsic existence)',
      whySmartLearnersFallForIt:
        'Early 4th-century Chinese monks themselves used *benwu* to translate emptiness, and both terms sound negative ("nonbeing" / "emptiness").',
      exactDistinction:
        '*Benwu* in Wang Bi’s *Xuanxue* posits a real, hidden ontological root (*ti*) generating myriad beings (*yong*), whereas *śūnyatā* denies any self-standing root whatsoever—things are empty precisely because they are dependently co-arisen (*buzhenkong*).',
      primarySourceDisproof:
        'Sengzhao, *Buzhenkong lun* (*Zhaolun*, T1858): explicitly refutes the *Benwu* school for clinging to "nonbeing" (*wu*) as an entity behind phenomena.',
      quickDiagnosticTest:
        'Does the text treat "emptiness/nonbeing" as a cosmic womb producing things, or as the relational interdependence of things themselves?',
      argueToExposeIt:
        'Cite Sengzhao: "It is not that things must be annihilated or traced to an underlying nonbeing to be empty; their very conditioned mode of appearance lacks real self-nature."',
    },
    {
      id: 'dist-yinian-idealism',
      trapName: 'Reading Yinian Sanqian as Subjective Mental Creation (Idealism)',
      subfield: 'tiantai-philosophy-zhiyi',
      severity: 'Lethal',
      confusedPair: 'Tiantai *yinian sanqian* (mutual *xingju* entailment) vs. Yogācāra/Dilun mental production (*xin sheng yiqiefa*)',
      whySmartLearnersFallForIt:
        'The slogan "Three Thousand Realms in a Single Thought-Moment" sounds like solipsistic or idealistic mental projection ("my mind makes the universe").',
      exactDistinction:
        'In *Mohe Zhiguan* fasc. 5a, Zhiyi explicitly rejects both *Dilun* ("pure mind produces dharmas") and *Shelun* ("ālaya produces dharmas"), insisting mind neither precedes nor creates the 3,000 dharmas; rather, mind and all dharmas mutually contain one another simultaneously.',
      primarySourceDisproof:
        'Zhiyi, *Mohe Zhiguan* fasc. 5a (T1911.46.54a): "Mind is not prior and dharmas are not posterior; dharmas are not prior and mind is not posterior."',
      quickDiagnosticTest:
        'Check whether the explanation claims "mind comes first and generates objects" (wrong—that is *Dilun/Shelun* or *Weishi*) vs. "every thought-moment and every speck of dust mutually entail all 3,000 realms" (Tiantai).',
      argueToExposeIt:
        'Point out that in Tiantai, *yise yixiang* ("one color, one fragrance") means a speck of dust equally contains all 3,000 realms—proving it is mutual ontological inclusion, not brain-projection.',
    },
    {
      id: 'dist-fazang-vedanta',
      trapName: 'Mistaking Fazang’s Golden Lion for Advaita Vedānta Substance Monism',
      subfield: 'huayan-totalistic-cosmology',
      severity: 'Subtle',
      confusedPair: 'Huayan *li* (principle = *śūnyatā*) vs. Brahman (unchanging substantial substratum)',
      whySmartLearnersFallForIt:
        'Comparing *li* to gold and phenomena (*shi*) to lion ornaments closely echoes Upaniṣadic clay-and-pots or gold-and-ornaments analogies.',
      exactDistinction:
        'In Fazang’s *Treatise on the Golden Lion* (Sec. 2), gold is merely a provisional metaphor for *emptiness* (*śūnyatā*) / dependent origination, which has NO existence apart from the lion; moreover, gold itself lacks *svabhāva*, whereas Vedāntic Brahman is *sat-cit-ānanda* existing independently of illusion (*māyā*).',
      primarySourceDisproof:
        'Fazang, *Huayan Jinshizi zhang* (T1880), Sec. 2 (*Bian se kong*): "The lion has no self-nature; it is wholly the true gold... yet gold is dependent and empty."',
      quickDiagnosticTest:
        'Ask: Can gold exist in Fazang’s system without phenomenal manifestation, or are *li* and *shi* mutually dependent?',
      argueToExposeIt:
        'Show that for Fazang, *li* depends on *shi* just as much as *shi* depends on *li* (*lishi wu’ai*)—unlike Brahman, which remains untouched if the world-illusion disappears.',
    },
    {
      id: 'dist-pureland-theism',
      trapName: 'Reducing Tanluan’s Tariki to Creator-God Grace',
      subfield: 'pure-land-jingtu',
      severity: 'Classic',
      confusedPair: 'Pure Land *tali* (Other-Power of Amitābha’s Vow) vs. Abrahamic *ex nihilo* divine grace',
      whySmartLearnersFallForIt:
        'The vocabulary of "faith," "salvation by another," and "Paradise" triggers Western Christian theological templates.',
      exactDistinction:
        'Amitābha is neither an eternal uncreated creator of the cosmos nor an ontological sovereign separate from *dharmatā*; Tanluan explicitly grounds *tali* in *śūnyatā* and non-duality, arguing Sukhāvatī is unconditioned (*wuwei*) so "birth" there is "non-birth" (*wusheng*).',
      primarySourceDisproof:
        'Tanluan, *Wangshenglun zhu* (T1819.40.826b, 838c): identifies Amitābha’s Pure Land with the unconditioned *dharmakāya* (*shixiang shen*) and non-arising.',
      quickDiagnosticTest:
        'Does the account treat Amitābha as an eternal Creator outside karma, or as a former Bodhisattva (Dharmākara) whose purified Vow resonates non-dually with *dharmatā*?',
      argueToExposeIt:
        'Cite Dharmākara’s 48 Vows (karma/aspiration within dependent origination) and Tanluan’s *wusheng zhi sheng* ("birth of non-birth").',
    },
    {
      id: 'dist-xuanzang-chinese-orthodox',
      trapName: 'Assuming Xuanzang’s Weishi Represents Mainstream Sinitic Orthodoxy',
      subfield: 'weishi-and-xingqi-debates',
      severity: 'Subtle',
      confusedPair: 'Tang imperial prestige of Xuanzang vs. long-term philosophical victory in China',
      whySmartLearnersFallForIt:
        'Xuanzang is the most famous Chinese pilgrim-translator in world history and enjoyed Emperor Taizong’s patronage.',
      exactDistinction:
        'Despite imperial prestige and Kuiji’s brilliance, Xuanzang’s *Faxiang/Weishi* declined rapidly within a century after Kuiji because its strict *Five Gotras* doctrine (asserting some *icchantikas* permanently lack Buddha-nature) contradicted the indigenous Sinitic consensus anchored in the *Nirvāṇa Sūtra*, *Lotus Sūtra*, and *Awakening of Faith*.',
      primarySourceDisproof:
        'Kuiji, *Cheng Weishi Lun Shuji*; contrasted with Fazang’s *Wujiao zhang* (demoting *Weishi* to "Elementary Mahāyāna", *shijiao*).',
      quickDiagnosticTest:
        'Check whether a text affirms universal Buddha-nature (*yiqie zhongsheng jieyou foxing*)—if it denies it for *agotra* beings, it is *Faxiang/Weishi*, not Tiantai/Huayan/Chan.',
      argueToExposeIt:
        'Highlight Fazang’s *panjiao* coup: placing Xuanzang’s cutting-edge Yogācāra *below* the *Awakening of Faith* as mere "Elementary Mahāyāna."',
    },
    {
      id: 'dist-huiyuan-anatta',
      trapName: 'Overlooking Huiyuan’s Non-Canonical Shenbumie ("Imperishable Spirit")',
      subfield: 'buddhist-confucian-daoist-debates',
      severity: 'Subtle',
      confusedPair: 'Huiyuan’s apologetic *shenbumie* vs. Indian Buddhist *anātman* and *pratītyasamutpāda*',
      whySmartLearnersFallForIt:
        'Huiyuan is revered as the first patriarch of Pure Land and a pillar of Chinese monasticism, so learners assume his metaphysics of rebirth is strictly canonical.',
      exactDistinction:
        'In *Shamen bujing wangzhe lun* Sec. 5 (*Xing jin shen bu mie*), Huiyuan defended rebirth against Confucian materialists by borrowing the Chinese notion of an imperishable *shen* (spirit) passing from body to body like fire moving across firewood—a quasi-ātman strategy that later Sanlun and Tiantai scholastics silently abandoned or corrected.',
      primarySourceDisproof:
        'Huiyuan, *Shamen bujing wangzhe lun* Sec. 5 (T2102.52.31b–32a); contrasted with Sengzhao’s and Jizang’s strict *anātman* Mādhyamika critiques.',
      quickDiagnosticTest:
        'Look for the "fire passing to new firewood" (*huo chuan yu xin*) metaphor in early medieval Chinese rebirth debates—it flags Huiyuan’s *shenbumie* apologetic, not standard Abhidharma *skandha* continuity.',
      argueToExposeIt:
        'Show how Fan Zhen’s materialist critique (*Shenmie lun*, "spirit is to body as sharpness is to a knife") exploited the very dualism Huiyuan had conceded!',
    },
  ],
  questions: [
    {
      id: 'cbs-q001',
      number: 1,
      tier: 'Basic',
      subfield: 'translation-geyi-hermeneutics',
      topic: 'Geyi Definition and Origin',
      sourceAnchor: 'Huijiao, Gaoseng zhuan 高僧傳 (T2059, biography of Zhu Faya)',
      stem: 'What was *geyi* (格義, "matching concepts") in fourth-century Chinese Buddhism?',
      options: [
        'A Tang-dynasty imperial exam testing monks on Confucian classics.',
        'An early exegetical method pairing Indian Buddhist numerical categories and concepts with indigenous Daoist and Confucian classical terms.',
        'A Pure Land chanting liturgy introduced by Shandao in Chang’an.',
        'A Tiantai meditation technique concentrating on the tip of the nose.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Attested in the *Gaoseng zhuan* (biography of Zhu Faya), *geyi* matched Buddhist numerical sets and philosophical notions with indigenous Chinese classical and *Xuanxue* categories to make foreign teachings intelligible to literati.',
      teachingTakeaway:
        '*Geyi* was a pedagogical translation bridge—initially useful, later criticized by Dao’an for distorting Indian meanings.',
      distractorAnalysis: {
        0: {
          trapName: 'Imperial Examination Confusion',
          whyTempting: 'Tang and Song states did regulate monastic ordination exams (*shijing*).',
          refutation: '*Geyi* arose in the 4th century (Eastern Jin) as a hermeneutical method, not a Tang bureaucratic exam.',
        },
        2: {
          trapName: 'Pure Land Liturgy Distractor',
          whyTempting: 'Shandao standardized Pure Land liturgies in the Tang.',
          refutation: '*Geyi* predates Shandao by three centuries and concerns philosophical translation.',
        },
        3: {
          trapName: 'Tiantai Praxis Distractor',
          whyTempting: 'Zhiyi discusses *ānapānasmṛti* in *Xiao Zhiguan*.',
          refutation: '*Geyi* is a hermeneutical/translation practice, not a breath meditation.',
        },
      },
    },
    {
      id: 'cbs-q002',
      number: 2,
      tier: 'Basic',
      subfield: 'translation-geyi-hermeneutics',
      topic: 'Kumārajīva’s Chang’an Bureau',
      sourceAnchor: 'Sengyou, Chu Sanzang Jiji (T2145); Zhonglun (T1564)',
      stem: 'Why was Kumārajīva’s (344–413 CE) translation bureau in Chang’an a decisive philosophical turning point in Chinese Buddhism?',
      options: [
        'He translated the Yogācāra *Cheng Weishi Lun* and introduced Indian *hetuvidyā* logic.',
        'He banned all Chinese disciples from using literary Chinese prose.',
        'He systematically translated Nāgārjuna’s Mādhyamika treatises and the *Lotus Sūtra*, separating *śūnyatā* from Neo-Daoist *benwu* ontology.',
        'He founded the White Lotus Society on Mount Lu to worship Amitābha.',
      ],
      correctIndex: 2,
      correctExplanation:
        'Sponsored by the Later Qin court in Chang’an (401–413), Kumārajīva translated the *Three Treatises* (*Zhonglun*, *Bailun*, *Shiermen lun*), *Dazhidulun*, *Lotus Sūtra*, and *Vimalakīrti*, enabling Chinese thinkers like Sengzhao to distinguish *śūnyatā* from *Xuanxue* *benwu*.',
      teachingTakeaway:
        'Kumārajīva gave China authentic Mādhyamika texts and enduring literary *jiuyi* ("Old Translations").',
      distractorAnalysis: {
        0: {
          trapName: 'Xuanzang Anachronism',
          whyTempting: 'Xuanzang also ran a famous Chang’an translation bureau two centuries later.',
          refutation: '*Cheng Weishi Lun* and *hetuvidyā* belong to Xuanzang (7th c.), not Kumārajīva (early 5th c.).',
        },
        1: {
          trapName: 'Literalism Inversion',
          whyTempting: 'Later literalists debated translation style.',
          refutation: 'Kumārajīva collaborated closely with Chinese stylists like Sengzhao and Sengrui to craft polished literary Chinese.',
        },
        3: {
          trapName: 'Mount Lu Huiyuan Confusion',
          whyTempting: 'Huiyuan was an exact contemporary (334–416) who corresponded with Kumārajīva.',
          refutation: 'Huiyuan led the White Lotus Society on Mount Lu in the south, while Kumārajīva worked in northern Chang’an.',
        },
      },
    },
    {
      id: 'cbs-q003',
      number: 3,
      tier: 'Basic',
      subfield: 'sanlun-three-treatise',
      topic: 'The Three Treatises of Sanlun',
      sourceAnchor: 'Jizang, Sanlun Xuanyi (T1852)',
      stem: 'Which three foundational Indian treatises give the Chinese *Sanlun* ("Three-Treatise") school its name?',
      options: [
        'Nāgārjuna’s *Mūlamadhyamakakārikā* (*Zhonglun*), Nāgārjuna’s *Dvādaśamukha* (*Shiermen lun*), and Āryadeva’s *Śataśāstra* (*Bailun*).',
        'Vasubandhu’s *Viṃśatikā*, *Triṃśikā*, and Asaṅga’s *Mahāyānasaṃgraha*.',
        'The *Lotus Sūtra*, *Nirvāṇa Sūtra*, and *Avataṃsaka Sūtra*.',
        'The *Dīrghāgama*, *Madhyamāgama*, and *Saṃyuktāgama*.',
      ],
      correctIndex: 0,
      correctExplanation:
        'All three texts were translated by Kumārajīva in Chang’an: *Zhonglun* (MMK with Piṅgala’s commentary), *Shiermen lun* (Twelve Gates), and *Bailun* (One Hundred Verses, Āryadeva with Vasu’s commentary).',
      teachingTakeaway:
        '*Sanlun* literally means "Three Treatises"—and when Nāgārjuna’s *Dazhidulun* was added, it was sometimes called *Silun* (Four Treatises).',
      distractorAnalysis: {
        1: {
          trapName: 'Yogācāra Treatise Mix-up',
          whyTempting: 'Those are also three core philosophical treatises in Chinese Buddhism.',
          refutation: 'They belong to *Weishi/Shelun* Yogācāra, not *Sanlun* Madhyamaka.',
        },
        2: {
          trapName: 'Sūtra vs. Śāstra Confusion',
          whyTempting: 'Those three Mahāyāna sūtras dominate Tiantai and Huayan.',
          refutation: '*Lun* (śāstra) denotes philosophical treatises, whereas *jing* (sūtra) denotes Buddha-discourses.',
        },
        3: {
          trapName: 'Āgama Confusion',
          whyTempting: 'Āgamas are early canonical collections in Chinese.',
          refutation: 'Āgamas are early sūtra collections, not the Mādhyamika śāstras of Sanlun.',
        },
      },
    },
    {
      id: 'cbs-q004',
      number: 4,
      tier: 'Basic',
      subfield: 'tiantai-philosophy-zhiyi',
      topic: 'Tiantai Founder and Three Great Works',
      sourceAnchor: 'Zhiyi, Mohe Zhiguan (T1911), Fahua Xuanyi (T1716), Fahua Wenju (T1718)',
      stem: 'Which trilogy by Zhiyi (538–597 CE), recorded by his disciple Guanding, constitutes the doctrinal and contemplative core of the Tiantai school?',
      options: [
        '*Zhaolun*, *Erdi yi*, and *Sanlun Xuanyi*',
        '*Fahua Xuanyi*, *Fahua Wenju*, and *Mohe Zhiguan*',
        '*Huayan Wujiao zhang*, *Jinshizi zhang*, and *Tanxuan ji*',
        '*Wangshenglun zhu*, *Anleji*, and *Guanjing shu*',
      ],
      correctIndex: 1,
      correctExplanation:
        'Known as the "Three Great Tiantai Works" (*Tiantai Sandabu*), *Fahua Xuanyi* (Profound Meaning of the Lotus), *Fahua Wenju* (Words and Phrases of the Lotus), and *Mohe Zhiguan* (Great Calming and Contemplation) systematically establish Tiantai hermeneutics and meditation.',
      teachingTakeaway:
        'Remember *Tiantai Sandabu*: *Xuanyi* (meaning), *Wenju* (text), *Zhiguan* (practice).',
      distractorAnalysis: {
        0: {
          trapName: 'Sanlun Canon Distractor',
          whyTempting: 'These are seminal early Chinese Mādhyamika treatises.',
          refutation: 'Written by Sengzhao and Jizang of the Sanlun tradition.',
        },
        2: {
          trapName: 'Huayan Canon Distractor',
          whyTempting: 'Huayan and Tiantai are often compared as parallel Sinitic syntheses.',
          refutation: 'These three are Fazang’s Huayan works.',
        },
        3: {
          trapName: 'Pure Land Canon Distractor',
          whyTempting: 'These are three foundational Chinese treatises.',
          refutation: 'Authored by Tanluan, Daochuo, and Shandao of Pure Land.',
        },
      },
    },
    {
      id: 'cbs-q005',
      number: 5,
      tier: 'Basic',
      subfield: 'tiantai-philosophy-zhiyi',
      topic: 'Threefold Truth Components',
      sourceAnchor: 'Zhiyi, Mohe Zhiguan fasc. 3a (T1911)',
      stem: 'In Zhiyi’s Tiantai philosophy, what are the three components of the *Threefold Truth* (*sandi* 三諦)?',
      options: [
        'Emptiness (*kong*), Provisionality (*jia*), and the Middle (*zhong*)',
        'Suffering (*ku*), Origin (*ji*), and Cessation (*mie*)',
        'Essence (*ti*), Characteristics (*xiang*), and Function (*yong*)',
        'Precepts (*jie*), Concentration (*ding*), and Wisdom (*hui*)',
      ],
      correctIndex: 0,
      correctExplanation:
        'Zhiyi expands the Indian Two Truths into *kong* (empty of fixed essence), *jia* (conventionally/provisionally posited), and *zhong* (the Middle simultaneously transcending and uniting both).',
      teachingTakeaway:
        '*Sandi* = *kong* (空) + *jia* (假) + *zhong* (中), perfectly fused (*yuanrong*).',
      distractorAnalysis: {
        1: {
          trapName: 'Four Noble Truths Truncation',
          whyTempting: 'These are classic foundational truths in Buddhism.',
          refutation: 'Those are the first three of the Four Noble Truths (*sidi*), not Tiantai’s *sandi*.',
        },
        2: {
          trapName: 'Awakening of Faith Triad',
          whyTempting: '*Ti–xiang–yong* is a major Chinese Mahāyāna triad.',
          refutation: 'Belongs to the *Dasheng Qixinlun* ("Three Greatnesses"), not Zhiyi’s *sandi*.',
        },
        3: {
          trapName: 'Threefold Training Distractor',
          whyTempting: '*Jie–ding–hui* (*śīla–samādhi–prajñā*) is a ubiquitous Buddhist triad.',
          refutation: 'That is the Threefold Training (*sanxue*), not the Threefold Truth (*sandi*).',
        },
      },
    },
    {
      id: 'cbs-q006',
      number: 6,
      tier: 'Basic',
      subfield: 'huayan-totalistic-cosmology',
      topic: 'Huayan Golden Lion Metaphor',
      sourceAnchor: 'Fazang, Huayan Jinshizi zhang (T1880)',
      stem: 'In Fazang’s *Treatise on the Golden Lion* (*Jinshizi zhang*), what do the *gold* and the *lion* represent philosophically?',
      options: [
        'Gold represents imperial sovereignty (*wang*), and the lion represents monastic submission.',
        'Gold represents *li* (principle / emptiness), and the lion represents *shi* (conditioned phenomenal forms).',
        'Gold represents the *ālayavijñāna*, and the lion represents the six sense-consciousnesses.',
        'Gold represents *zili* (self-power), and the lion represents *tali* (other-power).',
      ],
      correctIndex: 1,
      correctExplanation:
        'In lecturing to Empress Wu Zetian, Fazang used a palace golden lion statue: the unshaped gold signifies *li* (principle/emptiness), and the lion’s sculpted form signifies *shi* (phenomena), showing their total non-obstruction (*lishi wu’ai*).',
      teachingTakeaway:
        'Gold (*li*) and Lion (*shi*) are never separate: every part of the lion is 100% gold.',
      distractorAnalysis: {
        0: {
          trapName: 'Political Allegory Trap',
          whyTempting: 'Fazang actually delivered the lecture to Empress Wu Zetian in the imperial palace.',
          refutation: 'While delivered at court, the analogy illustrates Huayan metaphysics (*li* and *shi*), not political subservience.',
        },
        2: {
          trapName: 'Yogācāra Mapping Trap',
          whyTempting: 'Eight consciousnesses also relate a fundamental store to surface manifestations.',
          refutation: 'Fazang is expounding Huayan *dharmadhātu* philosophy, not *Weishi* psychology.',
        },
        3: {
          trapName: 'Pure Land Mapping Trap',
          whyTempting: '*Zili* and *tali* are prominent Chinese binary pairs.',
          refutation: 'Those are Tanluan’s Pure Land terms, unrelated to Fazang’s Golden Lion.',
        },
      },
    },
    {
      id: 'cbs-q007',
      number: 7,
      tier: 'Basic',
      subfield: 'pure-land-jingtu',
      topic: 'Three Pure Land Sūtras',
      sourceAnchor: 'T360, T365, T366 (Chinese Pure Land Canon)',
      stem: 'Which three sūtras form the core canonical foundation of the Chinese Pure Land (*Jingtu*) tradition?',
      options: [
        'The *Larger Sukhāvatīvyūha Sūtra*, the *Smaller Sukhāvatīvyūha* (Amitābha) *Sūtra*, and the *Contemplation Sūtra* (*Guan Wuliangshoufo jing*).',
        'The *Lotus Sūtra*, the *Diamond Sūtra*, and the *Heart Sūtra*.',
        'The *Avataṃsaka Sūtra*, the *Laṅkāvatāra Sūtra*, and the *Śūraṅgama Sūtra*.',
        'The *Brahmajāla Sūtra*, the *Vimalakīrti Sūtra*, and the *Śrīmālādevī Sūtra*.',
      ],
      correctIndex: 0,
      correctExplanation:
        'The Three Pure Land Sūtras (*Jingtu Sanjing*) are the *Larger Sukhāvatīvyūha* (containing Dharmākara’s 48 Vows), the *Amitābha Sūtra* (*Emituo jing*, Kumārajīva), and the *Contemplation Sūtra* (16 visualizations and 9 grades of rebirth).',
      teachingTakeaway:
        'Know the *Jingtu Sanjing*: Larger (48 Vows), Smaller (*Amituo jing*), and Contemplation Sūtra (16 visualizations).',
      distractorAnalysis: {
        1: {
          trapName: 'Prajñā-Lotus Mix-up',
          whyTempting: 'These are the three most widely chanted sūtras in East Asia overall.',
          refutation: 'They anchor Tiantai and Chan, not the specific *Jingtu Sanjing* triad.',
        },
        2: {
          trapName: 'Huayan-Chan Mix-up',
          whyTempting: 'All three are central Mahāyāna texts in Tang China.',
          refutation: 'They belong primarily to Huayan and early Chan.',
        },
        3: {
          trapName: 'Tathāgatagarbha-Vinaya Mix-up',
          whyTempting: 'All three shaped Chinese Mahāyāna ethics and ontology.',
          refutation: 'None of them centers on Amitābha’s Sukhāvatī vows.',
        },
      },
    },
    {
      id: 'cbs-q008',
      number: 8,
      tier: 'Basic',
      subfield: 'buddhist-confucian-daoist-debates',
      topic: 'Han Yu’s Anti-Buddhist Polemic',
      sourceAnchor: 'Han Yu, Lun Fogu biao 論佛骨表 (819 CE) & Yuan Dao 原道',
      stem: 'In his 819 CE *Memorial on the Bone of the Buddha* (*Lun Fogu biao*), why did the Tang Confucian literatus Han Yu urge Emperor Xianzong to reject the Buddha’s finger-bone relic?',
      options: [
        'Because he preferred Pure Land *nianfo* over monastic relic veneration.',
        'Because he argued Buddhism was an alien "barbarian" teaching that undermined filial piety, social hierarchy, and Confucian imperial longevity.',
        'Because he held that Yogācāra *ālayavijñāna* was superior to relic worship.',
        'Because he sought to establish Daoism as the exclusive state religion.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Han Yu’s *Memorial* and *Yuan Dao* attacked Buddhism on cultural-nativist, economic, and Confucian ethical grounds—claiming pre-Buddhist sage-kings lived long without Buddhism, whereas Buddhist-favoring emperors suffered short reigns, and monks abandoned ruler-subject and father-son duties.',
      teachingTakeaway:
        'Han Yu’s *Yuan Dao* and *Memorial* became the blueprint for Song Neo-Confucian anti-Buddhist polemics.',
      distractorAnalysis: {
        0: {
          trapName: 'Intra-Buddhist Critique Error',
          whyTempting: 'Some Chan masters also criticized relic worship.',
          refutation: 'Han Yu was an ardent Confucian polemicist against *all* Buddhism, not a Pure Land partisan.',
        },
        2: {
          trapName: 'Weishi Scholasticism Error',
          whyTempting: 'Relic debates occurred in Tang court salons.',
          refutation: 'Han Yu rejected Indian Buddhist metaphysics altogether.',
        },
        3: {
          trapName: 'Pro-Daoist Misattribution',
          whyTempting: 'Tang Emperors often favored Daoism (sharing the Li surname with Laozi).',
          refutation: 'In *Yuan Dao*, Han Yu explicitly criticized *both* Buddhism and Daoism (*Fo Lao*) to revive Confucian antiquity (*guwen*).',
        },
      },
    },
    {
      id: 'cbs-q009',
      number: 9,
      tier: 'Basic',
      subfield: 'weishi-and-xingqi-debates',
      topic: 'Xuanzang’s Cheng Weishi Lun',
      sourceAnchor: 'Xuanzang & Kuiji, Cheng Weishi Lun (T1585)',
      stem: 'What makes Xuanzang and Kuiji’s *Cheng Weishi Lun* (*Demonstration of Consciousness-Only*) doctrinally distinct from earlier Chinese Yogācāra syntheses?',
      options: [
        'It synthesizes Vasubandhu’s *Triṃśikā* primarily through Dharmapāla’s lineage, preserving strict *bīja* realism and five *gotras* rather than merging *ālaya* with *tathāgatagarbha*.',
        'It declares that all sentient beings and even grass and trees possess Buddha-nature.',
        'It replaces the eight consciousnesses with Zhiyi’s Threefold Truth.',
        'It translates Nāgārjuna’s *Mūlamadhyamakakārikā* into Sanskrit.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Compiled from ten Indian commentaries with Dharmapāla’s interpretation privileged, the *Cheng Weishi Lun* upheld orthodox Indian Yogācāra distinctions—rejecting Paramārtha’s ninefold *amalavijñāna* and the *Tathāgatagarbha* merger found in the *Awakening of Faith*.',
      teachingTakeaway:
        'Xuanzang/Kuiji (*Faxiang/Weishi*) = Dharmapāla orthodoxy vs. Paramārtha’s *Shelun*/*Qixinlun* synthesis.',
      distractorAnalysis: {
        1: {
          trapName: 'Tiantai/Zhanran Confusion',
          whyTempting: '"Grass and trees attain Buddhahood" is a famous Chinese Buddhist thesis.',
          refutation: 'That is Zhanran’s Tiantai position (*wuqing youxing*), whereas *Weishi* denied Buddhahood even to *agotra* sentient beings.',
        },
        2: {
          trapName: 'Tiantai Replacement Error',
          whyTempting: 'Both systems analyze mind.',
          refutation: '*Cheng Weishi Lun* is rigorously Yogācāra (*Triṃśikā* commentary).',
        },
        3: {
          trapName: 'Language Direction Error',
          whyTempting: 'Xuanzang did translate a few Chinese texts (like *Daodejing*) into Sanskrit!',
          refutation: 'MMK was already in Sanskrit; Xuanzang translated Yogācāra works *from* Sanskrit *into* Chinese.',
        },
      },
    },
    {
      id: 'cbs-q010',
      number: 10,
      tier: 'Basic',
      subfield: 'huayan-totalistic-cosmology',
      topic: 'Fourfold Dharmadhātu Sequence',
      sourceAnchor: 'Chengguan, Huayan Fajie Xuanjing (T1883)',
      stem: 'Which sequence correctly orders Huayan’s *Fourfold Dharmadhātu* (*sifajie* 四法界) from ordinary phenomenal perception to highest totalistic realization?',
      options: [
        'Principle (*li*) → Phenomena (*shi*) → *Shishi wu’ai* → *Lishi wu’ai*',
        'Phenomena (*shi*) → Principle (*li*) → *Lishi wu’ai* (Principle–Phenomena non-obstruction) → *Shishi wu’ai* (Phenomena–Phenomena non-obstruction)',
        '*Sandi* → *Yinian sanqian* → *Panjao* → *Wusuode*',
        'Difficult Path → Easy Path → *Zili* → *Tali*',
      ],
      correctIndex: 1,
      correctExplanation:
        'Chengguan systematized the fourfold sequence from Dushun’s *Fajie Guanmen*: (1) *shi* (distinct phenomena), (2) *li* (principle/emptiness), (3) *lishi wu’ai* (mutual non-obstruction of principle and phenomena), and (4) *shishi wu’ai* (mutual non-obstruction of phenomenon and phenomenon).',
      teachingTakeaway:
        'Always place *lishi wu’ai* (3rd) right before *shishi wu’ai* (4th)—the 3rd makes the 4th possible.',
      distractorAnalysis: {
        0: {
          trapName: 'Reversed Progression Trap',
          whyTempting: 'Has all four correct terms in scrambled order.',
          refutation: '*Shishi wu’ai* is the pinnacle (4th), mediated by *lishi wu’ai* (3rd).',
        },
        2: {
          trapName: 'Tiantai–Sanlun Term Scramble',
          whyTempting: 'Uses genuine Chinese Buddhist terms.',
          refutation: 'Those belong to Tiantai and Sanlun, not the Fourfold Dharmadhātu.',
        },
        3: {
          trapName: 'Pure Land Binary Scramble',
          whyTempting: 'Includes authentic Pure Land categories.',
          refutation: 'Those belong to Tanluan’s soteriology, not Huayan cosmology.',
        },
      },
    },
    {
      id: 'cbs-q011',
      number: 11,
      tier: 'Intermediate',
      subfield: 'sanlun-three-treatise',
      topic: 'Sengzhao on the Three Early Schools',
      sourceAnchor: 'Sengzhao, Buzhenkong lun (T1858)',
      stem: 'In *Buzhenkong lun*, what defect does Sengzhao diagnose in the *Xinwu* ("Nonbeing of Mind") school of early Chinese Buddhism?',
      options: [
        'It denies the Buddha’s historical existence in India.',
        'It quiets subjective mental grasping while leaving external objects intact as possessing real self-existence (*you*).',
        'It posits an unchanging Daoist *benwu* substrate behind all forms.',
        'It insists that chanting Amitābha’s name substitutes for *prajñā*.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Sengzhao writes of *Xinwu* (associated with Zhi Mindu) that while it rightly stops mental attachment toward things, it fails to understand that external objects themselves are empty (*wu*), leaving external reality unanalyzed.',
      teachingTakeaway:
        'Sengzhao’s precision: *Xinwu* empties the mind but leaves objects real; true *śūnyatā* empties both subject and object.',
      distractorAnalysis: {
        0: {
          trapName: 'Docetic Distractor',
          whyTempting: 'Mahāyāna *trikāya* later raised historicity questions.',
          refutation: 'The *Xinwu* school concerned the epistemology of emptiness, not historical buddhology.',
        },
        2: {
          trapName: 'Benwu School Confusion',
          whyTempting: 'Sengzhao attacks *Benwu* in the very same essay.',
          refutation: 'Positing *benwu* as a cosmic substrate is the error of the *Benwu* school, not *Xinwu*.',
        },
        3: {
          trapName: 'Pure Land Anachronism',
          whyTempting: 'Oral *nianfo* became prominent later.',
          refutation: 'Unrelated to 4th-century *Liujia Qizong* (*Six Houses*) debates.',
        },
      },
    },
    {
      id: 'cbs-q012',
      number: 12,
      tier: 'Intermediate',
      subfield: 'sanlun-three-treatise',
      topic: 'Jizang’s Three-Level Two Truths',
      sourceAnchor: 'Jizang, Erdi yi (T1854)',
      stem: 'In Jizang’s *Sanchong Erdi* (Double Truth on Three Levels), what happens to the "Emptiness" (*wu*) that served as the Ultimate Truth on Level 1 when the practitioner ascends to Level 2?',
      options: [
        'It is discarded as a Daoist heresy.',
        'It becomes part of the Conventional Truth (*sudi*) alongside Being (*you*), while the new Ultimate is "Neither Being nor Emptiness."',
        'It transforms into Amitābha’s Pure Land.',
        'It is identified with the eighth *ālayavijñāna*.',
      ],
      correctIndex: 1,
      correctExplanation:
        'On Level 1, Being = conventional, Emptiness = ultimate. On Level 2, both Being and Emptiness are paired as dualistic extremes belonging to the Conventional, while "Neither Being nor Emptiness" (non-duality) serves as the Ultimate.',
      teachingTakeaway:
        'Dialectical escalation: yesterday’s Ultimate becomes today’s Conventional once reified.',
      distractorAnalysis: {
        0: {
          trapName: 'Total Rejection Trap',
          whyTempting: 'Sounds like a critique of *geyi*.',
          refutation: 'Jizang does not discard Level 1 as heresy; he treats it as a valid lower pedagogical step (*yuedi*).',
        },
        2: {
          trapName: 'Pure Land Conflation',
          whyTempting: 'Tanluan did link Pure Land to emptiness.',
          refutation: 'Jizang’s *Erdi yi* is strictly Mādhyamika dialectic.',
        },
        3: {
          trapName: 'Yogācāra Mapping Trap',
          whyTempting: 'Vasubandhu’s Three Natures also exhibit layered negation.',
          refutation: 'Jizang explicitly criticized Yogācāra *ālayavijñāna* as clinging to an ultimate ground.',
        },
      },
    },
    {
      id: 'cbs-q013',
      number: 13,
      tier: 'Intermediate',
      subfield: 'tiantai-philosophy-zhiyi',
      topic: 'Tiantai Five Periods (Wushi)',
      sourceAnchor: 'Zhiyi, Fahua Xuanyi (T1716); Chegwan, Tiantai Sijiaoyi (T1931)',
      stem: 'In Tiantai’s *Five Periods* (*wushi* 五時) metaphor of dairy refinement, which period corresponds to "ghee" (*tihu*, the finest clarified butter) representing the supreme *Ekayāna* truth?',
      options: [
        'The *Avataṃsaka* (*Huayan*) Period',
        'The *Āgama* (*Ahan*) Period',
        'The *Prajñāpāramitā* (*Bore*) Period',
        'The *Lotus–Nirvāṇa* (*Fahua–Niepan*) Period',
      ],
      correctIndex: 3,
      correctExplanation:
        'Mapping the five stages from the *Nirvāṇa Sūtra* (milk → cream → curds → butter → ghee), Zhiyi assigns ghee (*tihu*) to the fifth *Lotus–Nirvāṇa* Period, where all earlier provisional vehicles are opened and integrated into the One Vehicle.',
      teachingTakeaway:
        'Five dairy stages: Avataṃsaka (fresh milk) → Āgama (cream) → Vaipulya (curds) → Prajñā (butter) → Lotus/Nirvāṇa (ghee).',
      distractorAnalysis: {
        0: {
          trapName: 'Huayan Ranking Confusion',
          whyTempting: 'Huayan masters put *Avataṃsaka* at the absolute summit!',
          refutation: 'For Tiantai, *Avataṃsaka* is the first period ("fresh milk"—brilliant yet indigestible for śrāvakas), not the final ghee.',
        },
        1: {
          trapName: 'Early Canon Confusion',
          whyTempting: 'Āgamas are chronologically earliest.',
          refutation: 'Tiantai treats Āgama as the second stage ("cream")—adapted to basic capacities.',
        },
        2: {
          trapName: 'Fourth Period Confusion',
          whyTempting: 'Prajñāpāramitā is deeply philosophical and essential to Mādhyamika.',
          refutation: 'Tiantai ranks Prajñā as the fourth stage ("butter"), still needing the *Lotus* to unify all vehicles.',
        },
      },
    },
    {
      id: 'cbs-q014',
      number: 14,
      tier: 'Intermediate',
      subfield: 'tiantai-philosophy-zhiyi',
      topic: 'Deriving Three Thousand Realms',
      sourceAnchor: 'Zhiyi, Mohe Zhiguan fasc. 5a (T1911.46.54a)',
      stem: 'How does Zhiyi mathematically derive the "Three Thousand Realms" (*sanqian*) in *yinian sanqian*?',
      options: [
        'Three Vehicles × 10 Stages × 100 Paramitās = 3,000',
        '10 Dharma-realms × 10 mutual inclusions (100 realms) × 10 Suchnesses (*shiru*) × 3 domains of existence (*san shijian*) = 3,000',
        '1,000 Buddhas of the past × 1,000 of the present × 1,000 of the future = 3,000',
        '100 mind-factors × 30 mental realms = 3,000',
      ],
      correctIndex: 1,
      correctExplanation:
        'Zhiyi combines Huisi’s *Lotus* 10 Suchnesses (*shiru* 十如是) with the *Avataṃsaka* 10 Dharma-realms mutually including each other (10×10 = 100), multiplied by 10 Suchnesses (1,000) and the *Dazhidulun*’s 3 domains (aggregates, sentient beings, insentient environment) = 3,000.',
      teachingTakeaway:
        '10 realms × 10 mutual inclusions × 10 Suchnesses × 3 domains = 3,000.',
      distractorAnalysis: {
        0: {
          trapName: 'Arbitrary Formula Trap',
          whyTempting: 'Uses authentic Buddhist numbers (3 vehicles, 10 bhūmis).',
          refutation: 'Not Zhiyi’s formula in *Mohe Zhiguan* fasc. 5a.',
        },
        2: {
          trapName: 'Three-Kalpa Buddhas Trap',
          whyTempting: '"Three Thousand Buddhas" is a well-known Mahāyāna sūtra motif.',
          refutation: 'Those are temporal Buddhas (*Sanqian Fo*), not Tiantai’s spatial-ontological *yinian sanqian*.',
        },
        3: {
          trapName: 'Abhidharma Mental Factor Trap',
          whyTempting: 'Abhidharma and Yogācāra enumerate mental factors (*caitta*, e.g., 51 or 75).',
          refutation: 'Zhiyi uses *Lotus* Suchnesses and *Avataṃsaka* realms, not Abhidharma dharmas.',
        },
      },
    },
    {
      id: 'cbs-q015',
      number: 15,
      tier: 'Intermediate',
      subfield: 'huayan-totalistic-cosmology',
      topic: 'Huayan Five Teachings (Wujiao)',
      sourceAnchor: 'Fazang, Huayan Wujiao zhang (T1866)',
      stem: 'In Fazang’s Huayan *Five Teachings* (*wujiao*) classification, where are Indian *Madhyamaka* and *Yogācāra* placed relative to *Tathāgatagarbha* (*Dasheng Qixinlun*) and *Avataṃsaka*?',
      options: [
        'At the highest *Round Teaching* (*yuanjiao*) alongside the *Avataṃsaka*.',
        'In the *Elementary Mahāyāna Teaching* (*dasheng shijiao*), below the *Final Mahāyāna Teaching* (*zhongjiao*, Tathāgatagarbha) and the *Round Teaching* (*yuanjiao*).',
        'In the *Sudden Teaching* (*dunjiao*) exclusively.',
        'Outside Buddhism altogether as *Small Vehicle* (*xiaojiao*).',
      ],
      correctIndex: 1,
      correctExplanation:
        'Fazang’s *Wujiao* orders: (1) Small Vehicle (*xiaojiao*), (2) Elementary Mahāyāna (*shijiao*: Madhyamaka "emptiness" and Yogācāra "characteristics"), (3) Final Mahāyāna (*zhongjiao*: *Qixinlun*/*Nirvāṇa* Tathāgatagarbha), (4) Sudden (*dunjiao*: *Vimalakīrti* silence), and (5) Round (*yuanjiao*: *Avataṃsaka*).',
      teachingTakeaway:
        'Fazang subordinates Indian *Madhyamaka* and *Yogācāra* (*shijiao*) under Chinese *Tathāgatagarbha* (*zhongjiao*) and *Avataṃsaka* (*yuanjiao*).',
      distractorAnalysis: {
        0: {
          trapName: 'Indian Primacy Assumption',
          whyTempting: 'Modern scholars often assume Indian schools sit atop all Buddhist rankings.',
          refutation: 'Fazang boldly subordinated Xuanzang’s newly imported *Weishi* Yogācāra to *shijiao*!',
        },
        2: {
          trapName: 'Sudden Teaching Conflation',
          whyTempting: 'Madhyamaka deconstruction can sound sudden.',
          refutation: 'Fazang assigns *dunjiao* to speechless non-conceptual realization (*Vimalakīrti*’s silence), not scholastic Madhyamaka/Yogācāra.',
        },
        3: {
          trapName: 'Hīnayāna Confusion',
          whyTempting: 'Xuanzang’s *Weishi* and *Abhidharma* share analytical styles.',
          refutation: 'Fazang includes them inside *Mahāyāna* (*dasheng shijiao*), not *xiaojiao* (Āgama/Abhidharma).',
        },
      },
    },
    {
      id: 'cbs-q016',
      number: 16,
      tier: 'Intermediate',
      subfield: 'huayan-totalistic-cosmology',
      topic: 'Six Characteristics (Liuxiang)',
      sourceAnchor: 'Zhiyan & Fazang, Wujiao zhang (T1866); Jinshizi zhang Sec. 8',
      stem: 'What function do the *Six Characteristics* (*liuxiang* 六相: Whole/Parts, Identity/Difference, Integration/Disintegration) serve in Fazang’s Huayan philosophy?',
      options: [
        'They prove that parts are unreal illusions while only the Whole exists.',
        'They demonstrate that the Whole and its Parts mutually depend on and constitute each other without contradiction (*yuanrong*).',
        'They categorize six classes of karmic rebirth in the Pure Land.',
        'They list six logical fallacies in Xuanzang’s *hetuvidyā* syllogism.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Illustrated by Fazang’s famous "rafter and house" (*chuan yu she*) example: a rafter *is* the house (Identity/Whole) because without rafters there is no house, yet each rafter retains its distinct function (Difference/Parts)—showing totalistic interdependence.',
      teachingTakeaway:
        'Fazang’s rafter-and-house proof: neither Whole-monism nor Part-atomism; Whole ≡ relational totality of Parts.',
      distractorAnalysis: {
        0: {
          trapName: 'Part-Denying Monism Trap',
          whyTempting: 'People assume holism erases individual parts.',
          refutation: 'Huayan *liuxiang* gives equal weight to *Bie* (particularity) and *Yi* (difference) alongside *Zong* (universality) and *Tong* (identity).',
        },
        2: {
          trapName: 'Pure Land Grades Confusion',
          whyTempting: 'Pure Land *Contemplation Sūtra* has 9 grades of birth.',
          refutation: '*Liuxiang* is derived from the *Daśabhūmika* section of the *Avataṃsaka*, not Pure Land.',
        },
        3: {
          trapName: 'Pramāṇa Fallacy Confusion',
          whyTempting: 'Xuanzang did teach Dignāga’s *hetuvidyā* (*yinming*) logic.',
          refutation: '*Liuxiang* is Huayan mereology (part–whole ontology), not *hetuvidyā* fallacies.',
        },
      },
    },
    {
      id: 'cbs-q017',
      number: 17,
      tier: 'Intermediate',
      subfield: 'pure-land-jingtu',
      topic: 'Daochuo’s Mofa and Two Gates',
      sourceAnchor: 'Daochuo, Anleji 安樂集 (T1958)',
      stem: 'In Daochuo’s (562–645) *Anleji*, what is the structural contrast between the *Sacred Path Gate* (*shengdaomen*) and the *Pure Land Gate* (*jingtumen*)?',
      options: [
        'The Sacred Path is exclusively for women, while the Pure Land Gate is for monks.',
        'The Sacred Path requires abandoning afflictions via self-power (*zili*), which Daochuo deems unviable in the age of *mofa*, whereas the Pure Land Gate leads ordinary beings to liberation via Amitābha’s *tali*.',
        'The Sacred Path relies on the *Lotus Sūtra*, while the Pure Land Gate rejects all Mahāyāna sūtras.',
        'The Sacred Path is practiced after death, while the Pure Land Gate brings political utopia on Earth.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Daochuo’s historical consciousness of *mofa* (the final degenerate age of the Dharma) led him to classify all non-Pure Land self-effort paths as *shengdaomen*—valid in principle but practically inaccessible to ordinary deluded beings—recommending *jingtumen* as the sole effective path.',
      teachingTakeaway:
        'Daochuo invented the *shengdao* vs. *jingtu* binary, grounding Pure Land urgency in *mofa* history.',
      distractorAnalysis: {
        0: {
          trapName: 'Gender Exclusion Trap',
          whyTempting: 'Pure Land texts do discuss women’s liberation (e.g., 35th Vow).',
          refutation: 'Daochuo addresses *all* beings in *mofa* without limiting the Sacred Path to women.',
        },
        2: {
          trapName: 'Anti-Sūtra Trap',
          whyTempting: 'Later Chan sometimes used anti-textual rhetoric.',
          refutation: 'Pure Land is thoroughly sūtra-based (*Jingtu Sanjing*, *Nirvāṇa*, *Lotus*).',
        },
        3: {
          trapName: 'Maitreyan Utopianism Trap',
          whyTempting: 'Messianic movements in China promised earthly Pure Lands.',
          refutation: 'Daochuo’s Sukhāvatī is Amitābha’s Pure Land accessed upon death via *wangsheng*, not a terrestrial revolution.',
        },
      },
    },
    {
      id: 'cbs-q018',
      number: 18,
      tier: 'Intermediate',
      subfield: 'pure-land-jingtu',
      topic: 'Shandao’s Two Rivers and a White Path',
      sourceAnchor: 'Shandao, Guan Wuliangshoufo jing shu (T1753.37.272c–273b)',
      stem: 'In Shandao’s famous parable of the *Two Rivers and a White Path* (*Erhe baidao*), what do the River of Fire, the River of Water, and the narrow White Path symbolize?',
      options: [
        'Fire = *śūnyatā*, Water = *karuṇā*, White Path = the Eightfold Path.',
        'Fire = anger/hatred, Water = greed/desire, and the narrow White Path = the pure aspiration for birth in the Pure Land protected by Śākyamuni’s encouragement and Amitābha’s call.',
        'Fire = Daoism, Water = Confucianism, White Path = Xuanzang’s *Weishi* logic.',
        'Fire = hell-beings, Water = hungry ghosts, White Path = Tiantai *yinian sanqian*.',
      ],
      correctIndex: 1,
      correctExplanation:
        'In *Guanjing shu*, Shandao depicts a traveler chased by bandits/beasts (aggregates/sense-objects) facing a surging river of Water (greed) and Fire (anger), bridged only by a four-inch White Path (pure mind aspiring to Sukhāvatī) guided from behind by Śākyamuni and beckoned ahead by Amitābha.',
      teachingTakeaway:
        'Shandao’s *White Path* captures existential urgency: surrounded by greed (water) and anger (fire), trust the dual call of Śākyamuni and Amitābha.',
      distractorAnalysis: {
        0: {
          trapName: 'Inverted Positive Symbolism',
          whyTempting: 'Fire and water are sometimes positive symbols (wisdom/compassion) in tantra.',
          refutation: 'Shandao explicitly defines fire as anger/hatred (*chenhui*) and water as greed/lust (*tan’ai*).',
        },
        2: {
          trapName: 'Three Teachings Allegory Error',
          whyTempting: 'Three-tradition metaphors were popular in later China.',
          refutation: 'Shandao’s allegory is strictly soteriological psychology, not inter-religious polemic.',
        },
        3: {
          trapName: 'Tiantai Mapping Error',
          whyTempting: 'Hell and ghosts are among Tiantai’s Ten Realms.',
          refutation: 'Not part of Shandao’s Pure Land parable.',
        },
      },
    },
    {
      id: 'cbs-q019',
      number: 19,
      tier: 'Intermediate',
      subfield: 'buddhist-confucian-daoist-debates',
      topic: 'Fan Zhen vs. Shenbumie',
      sourceAnchor: 'Fan Zhen, Shenmie lun 神滅論 (in Liangshu & Hongming ji)',
      stem: 'How did the Southern Dynasties thinker Fan Zhen (c. 450–515) attack the Chinese Buddhist doctrine of *shenbumie* ("indestructibility of the spirit") in his *Shenmie lun*?',
      options: [
        'By citing Nāgārjuna’s *anātman* to prove Huiyuan was unorthodox.',
        'By arguing that spirit (*shen*) is to the body (*xing*) as sharpness (*li*) is to a knife (*ren*)—when the knife dissolves, sharpness cannot survive on its own.',
        'By claiming that only Amitābha preserves the spirit in Sukhāvatī.',
        'By invoking *yinian sanqian* to merge body and mind.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Using the famous *knife-and-sharpness* (*ren li*) analogy against Xiao Ziliang’s court Buddhists, Fan Zhen argued spirit is merely a functional property (*yong*) of the physical body (*ti/zhi*), so bodily death extinguishes spirit and refutes karmic rebirth.',
      teachingTakeaway:
        'Fan Zhen’s *knife and sharpness* analogy is the sharpest materialist challenge in medieval Chinese philosophy.',
      distractorAnalysis: {
        0: {
          trapName: 'Buddhist Internal Critique Trap',
          whyTempting: 'Mādhyamika *anātman* actually *would* critique *shenbumie*!',
          refutation: 'Fan Zhen was a Confucian-naturalist critic attacking *rebirth and karma* altogether, not a Buddhist purist.',
        },
        2: {
          trapName: 'Pure Land Synthesis Trap',
          whyTempting: 'Huiyuan promoted both *shenbumie* and Pure Land.',
          refutation: 'Fan Zhen rejected rebirth entirely.',
        },
        3: {
          trapName: 'Anachronism Trap',
          whyTempting: 'Zhiyi later dissolved body-mind dualism.',
          refutation: 'Fan Zhen wrote decades before Zhiyi (538–597).',
        },
      },
    },
    {
      id: 'cbs-q020',
      number: 20,
      tier: 'Intermediate',
      subfield: 'weishi-and-xingqi-debates',
      topic: 'Dasheng Qixinlun Two Aspects',
      sourceAnchor: 'Dasheng Qixinlun 大乘起信論 (Awakening of Faith; T1666.32.576a)',
      stem: 'What is the foundational structural model of the *Dasheng Qixinlun* (*Awakening of Faith in the Mahāyāna*) that profoundly shaped Huayan and Chan?',
      options: [
        'One Mind, Two Aspects (*yixin ermen*): the Aspect of Mind as Suchness (*xin zhenru men*) and the Aspect of Mind as Arising-and-Ceasing (*xin shengmie men*).',
        'One Principle, Five Vehicles (*yili wucheng*).',
        'Two Truths on Three Levels (*sanchong erdi*).',
        'Eight Consciousnesses completely severed from *tathāgatagarbha*.',
      ],
      correctIndex: 0,
      correctExplanation:
        'The *Awakening of Faith* posits *yixin ermen*: One Mind viewed simultaneously under its unconditioned Suchness aspect (*zhenru*) and its conditioned, *ālaya*-mediated cyclic aspect (*shengmie*), bridged by *original enlightenment* (*benjue*) and *incipient enlightenment* (*shijue*).',
      teachingTakeaway:
        'No single text shaped Sinitic Huayan and Chan ontology more than the *Dasheng Qixinlun*’s *yixin ermen*.',
      distractorAnalysis: {
        1: {
          trapName: 'Invented Formula Trap',
          whyTempting: 'Uses genuine Buddhist terms (*li* and *cheng*).',
          refutation: 'Not a structural model of the *Qixinlun*.',
        },
        2: {
          trapName: 'Sanlun Substitution Trap',
          whyTempting: 'Both texts use "Two + Three" patterns.',
          refutation: '*Sanchong erdi* is Jizang’s *Sanlun* framework.',
        },
        3: {
          trapName: 'Xuanzang Weishi Inversion',
          whyTempting: 'Describes Xuanzang’s separation of *ālaya* from *tathāgatagarbha*.',
          refutation: 'The *Qixinlun* does the exact opposite: it *fuses* *tathāgatagarbha* with *ālayavijñāna*!',
        },
      },
    },
    {
      id: 'cbs-q021',
      number: 21,
      tier: 'Intermediate',
      subfield: 'translation-geyi-hermeneutics',
      topic: 'Dao’an’s Five Losses and Three Difficulties',
      sourceAnchor: 'Dao’an, Mohe Bore Boluomijing Chaoxu (in Chu Sanzang Jiji, T2145)',
      stem: 'In his famous translation preface, what did Dao’an (312–385) mean by the "Five Losses of Original Meaning" (*wu shiben*) and "Three Difficulties" (*san buyi*)?',
      options: [
        'Five lost Indian sūtras that were never carried over the Silk Road.',
        'Five structural distortions introduced when adapting Sanskrit syntax and prose into elegant Chinese, and three historical/hermeneutical hurdles in transmitting ancient Indian texts.',
        'Five monastic precepts broken by early foreign translators.',
        'Three stages of Daoist alchemy lost during the Jin dynasty.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Dao’an formulated the earliest systematic translation theory in China: *wu shiben* catalogs five ways stylistic Sinification alters Indian originals (reordering syntax, prioritizing literary grace over plain directness, cutting repetitions, omitting summaries, dropping recapitulations), while *san buyi* notes the gap between ancient Indian audiences and contemporary Chinese readers.',
      teachingTakeaway:
        'Dao’an pioneered self-critical translation theory in China, paving the way for Kumārajīva’s precision.',
      distractorAnalysis: {
        0: {
          trapName: 'Missing Manuscript Trap',
          whyTempting: '"Five Losses" sounds like lost books.',
          refutation: '*Shiben* means departing from the source text’s linguistic/structural form during translation.',
        },
        2: {
          trapName: 'Vinaya Violation Trap',
          whyTempting: 'Dao’an also standardized monastic *Vinaya* rules (*Sengni guifan*).',
          refutation: '*Wu shiben* refers strictly to translation methodology, not *Vinaya* infractions.',
        },
        3: {
          trapName: 'Daoist Alchemy Trap',
          whyTempting: 'Early Daoism used numerical "three/five" lists.',
          refutation: 'Dao’an wrote on translating the *Prajñāpāramitā* (*Fangguang/Guangzan*) sūtras.',
        },
      },
    },
    {
      id: 'cbs-q022',
      number: 22,
      tier: 'Intermediate',
      subfield: 'weishi-and-xingqi-debates',
      topic: 'Paramārtha’s Amalavijñāna',
      sourceAnchor: 'Paramārtha, Shiba Kong Lun & She Dashenglun Shi (T1595)',
      stem: 'Which distinctive ninth-consciousness doctrine did the 6th-century translator Paramārtha (499–569) introduce into Chinese Yogācāra (*Shelun* school), later rejected by Xuanzang?',
      options: [
        '*Ālayavijñāna* as purely defiled with no liberation potential.',
        '*Amalavijñāna* (stainless, pure ninth consciousness) identical to *tathatā* / *tathāgatagarbha*.',
        '*Manovijñāna* as the sole creator of external mountains.',
        '*Yinian sanqian* as the tenth consciousness.',
      ],
      correctIndex: 1,
      correctExplanation:
        'In Paramārtha’s *Shelun* translations, the eighth *ālayavijñāna* is a mixed, transitional storehouse that ceases upon awakening, leaving a pure ninth *amalavijñāna* ("immaculate consciousness") identified with *tathāgatagarbha*—a synthesis Xuanzang later rejected as non-Dharmapāla.',
      teachingTakeaway:
        'Paramārtha’s 9th consciousness (*amala*) built the bridge between Indian Yogācāra and Chinese *Tathāgatagarbha*.',
      distractorAnalysis: {
        0: {
          trapName: 'Half-Truth Misreading',
          whyTempting: 'Paramārtha *did* view *ālaya* as mixed/defiled rather than purely pristine.',
          refutation: 'He did not leave beings without liberation potential; he posited the pure 9th *amalavijñāna* as the true ground.',
        },
        2: {
          trapName: 'Sixth Consciousness Error',
          whyTempting: '*Manovijñāna* is a real Yogācāra consciousness.',
          refutation: 'Paramārtha’s signature innovation was the 9th *amalavijñāna*, not the 6th.',
        },
        3: {
          trapName: 'Tiantai Mix-up',
          whyTempting: '*Yinian sanqian* involves mind.',
          refutation: 'Zhiyi never posited a "tenth consciousness."',
        },
      },
    },
    {
      id: 'cbs-q023',
      number: 23,
      tier: 'Intermediate',
      subfield: 'buddhist-confucian-daoist-debates',
      topic: 'Huichang Persecution (845 CE)',
      sourceAnchor: 'Tang histories (*Jiu Tangshu*); Ennin’s *Nittō Guhō Junrei Gyōki*',
      stem: 'What combination of ideological, economic, and political factors triggered Emperor Wuzong’s Huichang Persecution of Buddhism (842–845 CE)?',
      options: [
        'Purely a doctrinal dispute between Tiantai and Huayan monks over *xing’e*.',
        'Fiscal crisis from tax-exempt monastic estates, Confucian anti-foreign resentment (echoing Han Yu), and Wuzong’s ardent Daoist patronage under Zhao Guizhen.',
        'An invasion by Tibetan Buddhists demanding the abolition of Chinese temples.',
        'A Pure Land uprising against Chan monasteries in Chang’an.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Recorded vividly by the Japanese Tendai pilgrim Ennin, Wuzong (with Chief Minister Li Deyu and Daoist master Zhao Guizhen) confiscated vast monastic lands and bronze bells/statues to relieve Tang treasury debt, laicizing ~260,000 monks and nuns while attacking Buddhism as foreign and economically parasitic.',
      teachingTakeaway:
        'The 845 CE Huichang Persecution devastated scholastic schools (*Weishi*, *Huayan*, *Tiantai*) dependent on libraries and patronage, accelerating the rise of self-reliant Chan and Pure Land.',
      distractorAnalysis: {
        0: {
          trapName: 'Scholastic Reductionism',
          whyTempting: 'Tiantai and Huayan did debate *xingju* vs. *xingqi*.',
          refutation: 'Wuzong’s crackdown was imperial-fiscal and Daoist-Confucian political, not an intra-Buddhist academic dispute.',
        },
        2: {
          trapName: 'Tibetan Inversion',
          whyTempting: 'Tibet’s King Langdarma also persecuted Buddhism around the very same years (c. 838–842)!',
          refutation: 'Langdarma’s persecution occurred inside Tibet, not by Tibetans invading Tang China to close Chinese temples.',
        },
        3: {
          trapName: 'Sectarian Civil War Trap',
          whyTempting: 'Pure Land and Chan did compete for followers.',
          refutation: 'No Pure Land uprising caused the Huichang edicts; both Pure Land and Chan suffered closures.',
        },
      },
    },
    {
      id: 'cbs-q024',
      number: 24,
      tier: 'Intermediate',
      subfield: 'tiantai-philosophy-zhiyi',
      topic: 'Zhanran’s Buddha-Nature of Insentient Things',
      sourceAnchor: 'Zhanran, Jin’gang Pi 金剛錍 (The Diamond Scalpel; T1932)',
      stem: 'In *Jin’gang Pi* (*The Diamond Scalpel*), how did the sixth Tiantai patriarch Zhanran (711–782) defend the radical thesis that insentient objects (*wuqing*, e.g., grass, trees, tiles, pebbles) possess Buddha-nature (*foxing*)?',
      options: [
        'By claiming rocks have hidden sense-organs and reincarnate as humans.',
        'By arguing from *yinian sanqian* and non-duality (*bu’er*) that *dharmatā* / Suchness is all-pervading without mind-matter dualism—so excluding insentient matter from Buddha-nature would split Suchness in two.',
        'By citing Xuanzang’s *Cheng Weishi Lun* doctrine of five *gotras*.',
        'By adopting Daoist *qi* animism without any Buddhist textual basis.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Zhanran’s *Jin’gang Pi* argues against Huayan/Chan mind-only exclusions: since *Buddha-nature* is identical to *dharmatā* (Suchness) and *yinian sanqian* includes the physical environment (*guotu shijian*), denying Buddha-nature to insentient things reifies a mind-matter dualism.',
      teachingTakeaway:
        'Zhanran (*wuqing youxing*) pushed Tiantai non-duality to its logical limit: if Suchness has no outside, even tiles and pebbles embody Buddha-nature.',
      distractorAnalysis: {
        0: {
          trapName: 'Naive Animism Trap',
          whyTempting: 'Sounds like attributing consciousness to stones.',
          refutation: 'Zhanran distinguishes *sentient awareness* (*youqing*) from *Buddha-nature/dharmatā* (*foxing*)—stones don’t suffer or feel, yet partake of non-dual Suchness.',
        },
        2: {
          trapName: 'Weishi Contradiction',
          whyTempting: 'Xuanzang discussed *gotra* extensively.',
          refutation: '*Weishi* denied Buddhahood even to some *sentient* beings (*agotra*), let alone rocks.',
        },
        3: {
          trapName: 'Daoist Reduction Trap',
          whyTempting: 'Zhuangzi famously located the Dao "in tiles and shards."',
          refutation: 'While echoing Chinese sensibility, Zhanran’s formal proof derives rigorously from *Nirvāṇa Sūtra* *dharmatā*, *Avataṃsaka*, and Zhiyi’s *yinian sanqian*.',
        },
      },
    },
    {
      id: 'cbs-q025',
      number: 25,
      tier: 'Advanced',
      subfield: 'sanlun-three-treatise',
      topic: 'Sengzhao’s Prajñā Has No Knowing',
      sourceAnchor: 'Sengzhao, Borewuzhi lun 般若無知論 (Zhaolun, T1858)',
      stem: 'What philosophical paradox does Sengzhao resolve in *Borewuzhi lun* ("Prajñā Has No Knowing")?',
      options: [
        'How enlightened wisdom (*bore*) can illuminate all phenomena (*wubuzhi*, "nothing left un-illuminated") while having no conceptual, objectifying "knowing" (*wuzhi*).',
        'How a Buddha can forget all past lives while remaining omniscient.',
        'How Amitābha knows every practitioner’s name without listening.',
        'How Confucian ritual produces *prajñā* without meditation.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Using the *ti–yong* polarity, Sengzhao argues ordinary dualistic cognition (*youzhi*) grasps fixed objects and thus fails to know emptiness (*shixiang*); true *prajñā* is *wuzhi* (free of dualistic objectification) in essence (*ti*), and precisely therefore *wubuzhi* (mirrors all conditions without distortion) in function (*yong*).',
      teachingTakeaway:
        '*Wuzhi er wubuzhi*: without conceptual grasping, *prajñā* illuminates everything clearly.',
      distractorAnalysis: {
        1: {
          trapName: 'Abhijñā Distractor',
          whyTempting: 'Buddhist texts discuss *pubbenivāsānussati* (memory of past lives).',
          refutation: 'Sengzhao’s treatise analyzes the epistemology of *prajñā* vs. ordinary discriminative cognition.',
        },
        2: {
          trapName: 'Pure Land Conflation',
          whyTempting: 'Pure Land texts praise Amitābha’s omniscience.',
          refutation: '*Borewuzhi lun* is an early 5th-century *Prajñāpāramitā/Vimalakīrti* treatise.',
        },
        3: {
          trapName: 'Confucian Ritual Trap',
          whyTempting: 'Sengzhao engaged literati questions.',
          refutation: 'The essay’s interlocutor is a puzzled Buddhist student (including Liu Yimin on Mount Lu), not a Confucian ritualist.',
        },
      },
    },
    {
      id: 'cbs-q026',
      number: 26,
      tier: 'Advanced',
      subfield: 'tiantai-philosophy-zhiyi',
      topic: 'Zhiyi’s Critique of Dilun and Shelun',
      sourceAnchor: 'Zhiyi, Mohe Zhiguan fasc. 5a (T1911.46.54a)',
      stem: 'In *Mohe Zhiguan* fasc. 5a, why does Zhiyi reject both the *Dilun* (pure true-mind origination) and *Shelun* (defiled *ālaya* origination) explanations of how mind relates to all phenomena?',
      options: [
        'Because he holds that external physical atoms exist independently of mind.',
        'Because both *Dilun* and *Shelun* posit a temporal or causal priority in which "mind produces dharmas" (*xin sheng yiqiefa*), violating simultaneous non-dual mutual inclusion (*yinian sanqian*).',
        'Because Zhiyi rejected all Indian Yogācāra texts as apocryphal.',
        'Because he believed only Amitābha’s mind generates phenomena.',
      ],
      correctIndex: 1,
      correctExplanation:
        'In a celebrated passage immediately following the *yinian sanqian* derivation, Zhiyi rejects *Dilun* ("one mind produces") and *Shelun* ("ālaya produces") because causal production implies mind comes *before* dharmas; instead, mind *is* the 3,000 dharmas simultaneously (*bu zong bu heng*, neither vertical causation nor horizontal separation).',
      teachingTakeaway:
        'Zhiyi explicitly rules out mind-priority idealism: *yinian sanqian* is *simultaneous mutual entailment*, not mental causation.',
      distractorAnalysis: {
        0: {
          trapName: 'Vaibhāṣika Atomism Trap',
          whyTempting: 'Rejecting mental creation can sound like material realism.',
          refutation: 'Zhiyi equally denies self-existent material atoms—both mind and dharmas are *kong-jia-zhong*.',
        },
        2: {
          trapName: 'Canon Rejection Trap',
          whyTempting: 'Tiantai criticized *Dilun/Shelun* masters.',
          refutation: 'Zhiyi respected Yogācāra texts under his *Separate* teaching tier rather than calling them apocryphal.',
        },
        3: {
          trapName: 'Pure Land Projection Trap',
          whyTempting: 'Tiantai monks practiced Pure Land visualization.',
          refutation: 'Not the philosophical issue in *Mohe Zhiguan* fasc. 5a.',
        },
      },
    },
    {
      id: 'cbs-q027',
      number: 27,
      tier: 'Advanced',
      subfield: 'huayan-totalistic-cosmology',
      topic: 'Fazang’s Ten Mysterious Gates (Shixuanmen)',
      sourceAnchor: 'Zhiyan, Souxuan ji; Fazang, Wujiao zhang (T1866) & Tanxuan ji (T1733)',
      stem: 'What is the shared philosophical purpose of Fazang’s *Ten Mysterious Gates* (*shixuanmen* 十玄門)?',
      options: [
        'To describe ten literal architectural gates inside the imperial palace in Luoyang.',
        'To articulate ten complementary perspectives on *shishi wu’ai*—showing how every particular phenomenon interpenetrates all spatial, temporal, and causal scales without losing its individuality.',
        'To rank ten Confucian classics according to their compatibility with Buddhism.',
        'To list ten stages of Pure Land oral chanting.',
      ],
      correctIndex: 1,
      correctExplanation:
        'From *Simultaneous Complete Correspondence* (*tongshi juzu xiangying men*) and *Indra’s Net* (*yintuoluowang jingjie men*) to *Ten Times Non-Separate* (*shishi gefa yicheng men*), the *Ten Mysterious Gates* unpack how spatial, temporal, hidden/manifest, and micro/macro dimensions interpenetrate in *shishi wu’ai*.',
      teachingTakeaway:
        'The *Ten Mysterious Gates* are ten analytical lenses onto one jewel of Indra’s Net (*shishi wu’ai*).',
      distractorAnalysis: {
        0: {
          trapName: 'Literal Palace Architecture Trap',
          whyTempting: 'Fazang did lecture inside the Tang imperial palace.',
          refutation: 'The *Ten Gates* are cosmological-epistemological modes of *dharmadhātu* contemplation.',
        },
        2: {
          trapName: 'Confucian Ranking Trap',
          whyTempting: 'Zongmi later bridged Confucianism and Buddhism.',
          refutation: 'Fazang’s *Shixuanmen* analyzes *Avataṃsaka* interpenetration, not Confucian classics.',
        },
        3: {
          trapName: 'Pure Land Praxis Trap',
          whyTempting: 'Shandao has a *Five Right Practices* list.',
          refutation: '*Shixuanmen* is purely Huayan *shishi wu’ai* ontology.',
        },
      },
    },
    {
      id: 'cbs-q028',
      number: 28,
      tier: 'Advanced',
      subfield: 'pure-land-jingtu',
      topic: 'Shandao on Contemplative vs. Oral Nianfo',
      sourceAnchor: 'Shandao, Guan Wuliangshoufo jing shu (T1753.37.278a)',
      stem: 'How did Shandao (613–681) reinterpret the *Contemplation Sūtra* (*Guan Wuliangshoufo jing*) to elevate oral recitation (*chengming nianfo*) over elite visualization?',
      options: [
        'He argued the sūtra’s 16 visualizations were interpolations added by Tiantai monks.',
        'He distinguished the sūtra’s *explicit* teaching (13 meditative + 3 non-meditative practices) from its *underlying intent* (*benyi*), concluding Śākyamuni ultimately entrusts ordinary beings (*fanfu*) to vocal *nianfo* grounded in Amitābha’s 18th Vow.',
        'He banned all visualization images from Pure Land temples.',
        'He insisted only arhats could recite Amitābha’s name effectively.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Against earlier masters (like Huiyuan of Jingying and Zhiyi) who read the *Contemplation Sūtra* primarily as advanced *samādhi* for high bodhisattvas, Shandao’s *Siyi* ("Four-Fascicle Commentary") argued the text targets distressed *ordinary worldlings* (*fanfu*, like Queen Vaidehī), culminating in vocal recitation (*chengming*) as the *Act of Assured Rebirth* (*zhengdingye*).',
      teachingTakeaway:
        'Shandao turned the *Contemplation Sūtra* from an elitist meditation manual into a charter of *fanfu* liberation via vocal *nianfo*.',
      distractorAnalysis: {
        0: {
          trapName: 'Textual Rejection Trap',
          whyTempting: 'Modern scholars note the sūtra likely has Central Asian/Chinese redaction.',
          refutation: 'Shandao venerated all 16 contemplations as authentic Buddhavacana, while ranking *chengming* as the *zhengdingye*.',
        },
        2: {
          trapName: 'Iconoclasm Trap',
          whyTempting: 'Some later Chan/Shin branches deemphasized icons.',
          refutation: 'Shandao himself painted Pure Land *bianxiang* murals and practiced intensive visualization!',
        },
        3: {
          trapName: 'Arhat Elitism Trap',
          whyTempting: 'Early scholastic commentaries restricted the highest grades to sages.',
          refutation: 'Shandao’s revolutionary thesis was that all nine grades belong to *ordinary deluded beings* (*fanfu*), not sages.',
        },
      },
    },
    {
      id: 'cbs-q029',
      number: 29,
      tier: 'Advanced',
      subfield: 'weishi-and-xingqi-debates',
      topic: 'Five Gotras & Icchantika Debate',
      sourceAnchor: 'Kuiji, Cheng Weishi Lun Shuji; Fa’bao, Yicheng Foxing Jiujing Lun',
      stem: 'Why did Xuanzang and Kuiji’s doctrine of the *Five Gotras* (*wu zhongxing*, five fixed spiritual lineages) provoke fierce opposition in Tang China from *Tathāgatagarbha* and *Huayan/Tiantai* thinkers like Fabao and Fazang?',
      options: [
        'Because *Weishi* taught that one of the five lineages (*agotra* / certain *icchantikas*) permanently lacks any pure seed (*bīja*) for Buddhahood, contradicting the *Nirvāṇa* and *Lotus* sūtras’ promise of universal Buddhahood.',
        'Because *Five Gotras* was confused with Daoist Five Phases (*wuxing*).',
        'Because Xuanzang claimed all five *gotras* belong exclusively to Amitābha’s Pure Land.',
        'Because Kuiji denied that monks could attain *arhatship*.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Following the *Saṃdhinirmocana* and Dharmapāla, Xuanzang’s *Weishi* maintained that beings have unalterable *anāsrava* seed-potentials: śrāvaka, pratyekabuddha, bodhisattva, indeterminate, and *agotra* (permanently lacking liberation seeds). Fabao and Fazang attacked this as contradicting *Ekayāna* universal Buddha-nature.',
      teachingTakeaway:
        'The *Wu zhongxing* (*Five Gotras*) vs. *Ekayāna* (*One Vehicle*) debate was the defining fault-line between Indian *Weishi* and Sinitic Buddhism.',
      distractorAnalysis: {
        1: {
          trapName: 'Wuxing Homophone Trap',
          whyTempting: '*Wuxing* (Five Phases) and *wu zhongxing* sound somewhat parallel.',
          refutation: 'The debate was soteriological (universal vs. restricted Buddhahood), not cosmological Five Phases.',
        },
        2: {
          trapName: 'Pure Land Conflation',
          whyTempting: 'Tang masters debated Pure Land eligibility too.',
          refutation: 'Pure Land actually welcomed *icchantikas* via the 18th Vow, opposite to *Weishi* *agotra*.',
        },
        3: {
          trapName: 'Śrāvaka Denial Error',
          whyTempting: 'Mahāyāna sometimes critiques arhats.',
          refutation: 'Xuanzang explicitly affirmed separate *śrāvaka* and *pratyekabuddha* *gotras* attaining nirvāṇa.',
        },
      },
    },
    {
      id: 'cbs-q030',
      number: 30,
      tier: 'Advanced',
      subfield: 'buddhist-confucian-daoist-debates',
      topic: 'Huahu (Conversion of the Barbarians) Controversy',
      sourceAnchor: 'Zhenluan, Xiaodao lun; Falin, Bianzheng lun (T2110)',
      stem: 'What was the core claim of the Daoist *Huahu jing* ("Scripture of the Conversion of the Barbarians") that sparked centuries of Buddhist–Daoist court debates from the 4th to 13th centuries?',
      options: [
        'That Confucius was a secret disciple of Nāgārjuna.',
        'That Laozi traveled west past the Hangu Pass to India, transformed into Śākyamuni Buddha, and taught Buddhism as a harsh, celibate creed tailored to tame unruly barbarians.',
        'That Kumārajīva had forged the *Daodejing* in Chang’an.',
        'That Amitābha’s Pure Land was located in the Kunlun Mountains.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Attributed to Wang Fu (c. 300 CE), the *Laozi Huahu jing* turned Sima Qian’s account of Laozi departing west into a polemic: Buddhism was merely an inferior Daoist *upāya* for Western barbarians, unfit for civilized China—provoking Buddhist counter-forgeries claiming Confucius and Laozi were bodhisattva emissaries (*san sheng*) and culminating in Mongol-era court debates (1258/1281) that proscribed the *Huahu jing*.',
      teachingTakeaway:
        'The *Huahu* ("Laozi became the Buddha") vs. *Three Sages* (*san sheng*, "Buddha sent Laozi and Confucius") duel illustrates how Daoist and Buddhist polemics mirrored each other’s *upāya* strategies.',
      distractorAnalysis: {
        0: {
          trapName: 'Reversed Polemic Trap',
          whyTempting: 'Buddhists *did* respond with apocrypha making Laozi/Confucius disciples of the Buddha!',
          refutation: '*Huahu* was the *Daoist* offensive claiming Laozi became the Buddha, not vice versa.',
        },
        2: {
          trapName: 'Translation Forgery Trap',
          whyTempting: 'Kumārajīva was a master translator in Chang’an.',
          refutation: 'Nobody ever claimed Kumārajīva forged the *Daodejing*.',
        },
        3: {
          trapName: 'Kunlun Paradise Confusion',
          whyTempting: 'Daoist Queen Mother of the West (*Xiwangmu*) resided on Kunlun.',
          refutation: 'Not the thesis of the *Huahu jing*.',
        },
      },
    },
    {
      id: 'cbs-q031',
      number: 31,
      tier: 'Expert',
      subfield: 'tiantai-philosophy-zhiyi',
      topic: 'Shanjia vs. Shanwai Song Tiantai Schism',
      sourceAnchor: 'Siming Zhili, Shi Bu’er Men Zhiyao Chao (T1928)',
      stem: 'What philosophical error did Siming Zhili (*Shanjia* / "Mountain Home") accuse the *Shanwai* ("Off-Mountain") Tiantai faction of committing during the Song dynasty?',
      options: [
        'Abandoning Pure Land *nianfo* in favor of *Weishi* logic.',
        'Importing Huayan/Zongmi’s pure "True Mind" (*zhenxin* / *xingqi*) into Tiantai, thereby erasing Zhiyi’s *yinian sanqian* contemplation of the ordinary *deluded* mind (*wangxin*) and *xing’e* (inherent evil).',
        'Claiming that the *Āgamas* were superior to the *Lotus Sūtra*.',
        'Denying the existence of the Threefold Truth (*sandi*).',
      ],
      correctIndex: 1,
      correctExplanation:
        'Influenced by Zongmi and Huayan, *Shanwai* masters (Wu’en, Yuanqing, Qingzhao) identified Zhiyi’s object of contemplation (*yinian*) with an intrinsically pure, transcendent "True Mind" (*zhenxin*) standing behind deluded phenomena. Zhili proved this collapsed Tiantai *xingju* into Huayan *xingqi*, insisting Zhiyi mandated contemplating the immediate *deluded* mind (*wangxin*) itself because it inherently includes all 3,000 dharmas including *xing’e*.',
      teachingTakeaway:
        'Zhili’s *Shanjia* victory preserved Tiantai’s radical immanence (*wangxin* contemplation + *xing’e*) against Huayanized pure-mind idealism.',
      distractorAnalysis: {
        0: {
          trapName: 'Pure Land Inversion Trap',
          whyTempting: 'Zhili himself was a fervent Pure Land practitioner (*Jieguan* societies)!',
          refutation: 'Neither *Shanjia* nor *Shanwai* abandoned Pure Land; the dispute concerned *Mohe Zhiguan*’s object of contemplation (*guanxin*) and *xing’e*.',
        },
        2: {
          trapName: 'Panjiao Inversion Trap',
          whyTempting: 'Schools often fought over *panjiao*.',
          refutation: 'Both factions revered the *Lotus Sūtra* as supreme; their clash was over how to interpret *Zhiyi’s* commentaries.',
        },
        3: {
          trapName: 'Sandi Denial Trap',
          whyTempting: 'Both factions debated *sandi*.',
          refutation: '*Shanwai* did not reject *sandi*; they prioritized a pure *zhenxin* substrate beneath *sandi*’s phenomenal manifestations.',
        },
      },
    },
    {
      id: 'cbs-q032',
      number: 32,
      tier: 'Expert',
      subfield: 'weishi-and-xingqi-debates',
      topic: 'Zongmi’s Yuanrenlun Synthesis',
      sourceAnchor: 'Guifeng Zongmi, Yuanrenlun 原人論 (Inquiry into the Origin of Humanity; T1886)',
      stem: 'In *Yuanrenlun* ("Inquiry into the Origin of Humanity"), how does the Huayan–Chan patriarch Guifeng Zongmi (780–841) reconcile Confucianism, Daoism, *Weishi* (*Faxiang*), and *Madhyamaka* (*Poyou*) under *Tathāgatagarbha* (*Xianshi*)?',
      options: [
        'He dismisses Confucianism and Daoism as demonic illusions with no moral value.',
        'He places Confucian/Daoist teachings at Tier 1 (*Human-and-Heaven* karma/ethics), *Abhidharma* at Tier 2, *Weishi* (*Faxiang*) at Tier 3, *Madhyamaka* (*Poyou*) at Tier 4, and the *Tathāgatagarbha* (*Xianshi*, revealing the True Mind) at Tier 5.',
        'He ranks *Weishi* above *Madhyamaka* and *Tathāgatagarbha* as the final truth.',
        'He argues that *Yuanrenlun* refutes Huayan *shishi wu’ai* in favor of *Sanlun*.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Zongmi’s *Yuanrenlun* first critiques Confucian/Daoist *Mandate of Heaven* and *Dao/Qi* as incapable of explaining moral disparities across lives, yet inclusively ranks them as the foundational *Human-and-Heaven* moral tier (*rentian jiao*), ascending through *Xiaocheng* (karma without self), *Faxiang* (phenomena from *ālaya*), *Poyou* (Madhyamaka emptiness of mind and objects), up to *Xianshi* (Tathāgatagarbha/Huayan True Mind).',
      teachingTakeaway:
        'Zongmi’s *Yuanrenlun* is the masterpiece of Tang *panjiao* diplomacy: folding Confucius, Laozi, Abhidharma, Yogācāra, and Madhyamaka into one ascending ladder topped by *Tathāgatagarbha*.',
      distractorAnalysis: {
        0: {
          trapName: 'Hard Exclusivism Trap',
          whyTempting: 'Zongmi *does* refute Confucian/Daoist metaphysics (*Tianming*, *Ziran*) sharply.',
          refutation: 'After refuting their ultimate explanatory adequacy, Zongmi explicitly integrates their ethical-social teachings into Tier 1 (*rentian jiao*).',
        },
        2: {
          trapName: 'Inverted Buddhist Hierarchy',
          whyTempting: 'Zongmi does treat *Weishi* seriously as a step above Abhidharma.',
          refutation: 'Like Fazang, Zongmi places *Madhyamaka* (*Poyou*) above *Weishi* (*Faxiang*) because *Poyou* empties the reified *ālaya*-seeds, and places *Xianshi* (*Tathāgatagarbha*) above both.',
        },
        3: {
          trapName: 'Sanlun Shift Error',
          whyTempting: 'Zongmi admired Mādhyamika critique of *Weishi*.',
          refutation: 'Zongmi remained the Fifth Huayan Patriarch and critiqued *Madhyamaka* for stopping at mere negation without affirming luminous *True Mind*.',
        },
      },
    },
    {
      id: 'cbs-q033',
      number: 33,
      tier: 'Basic',
      subfield: 'pure-land-jingtu',
      topic: 'Lushan Huiyuan’s White Lotus Society',
      sourceAnchor: 'Huijiao, Gaoseng zhuan (T2059); Pratyutpanna Samādhi Sūtra',
      stem: 'How did Lushan Huiyuan’s 402 CE White Lotus Society (*Bailianshe*) practice *nianfo* on Mount Lu?',
      options: [
        'Through casual one-time oral repetition while farming in the village.',
        'Through intensive meditative visualization (*guanxiang nianfo*) rooted in the *Pratyutpanna Samādhi Sūtra* to behold Amitābha face-to-face in samādhi.',
        'By rejecting all sūtras and meditating silently facing a wall.',
        'By performing tantric fire offerings to Vairocana.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Huiyuan and 123 monastic and lay elites vowed rebirth in Sukhāvatī before an icon of Amitābha on Mount Lu (402 CE), practicing elite *samādhi* visualization (*Banzhou sanmei*) rather than the popularized oral *chengming* later championed by Daochuo and Shandao.',
      teachingTakeaway:
        'Huiyuan’s Mount Lu *nianfo* = elite meditative visualization (*guanxiang*), preceding Shandao’s popular oral *chengming* by two centuries.',
      distractorAnalysis: {
        0: {
          trapName: 'Later Oral-Nianfo Retrojection',
          whyTempting: '"Nianfo" today usually suggests simple oral chanting.',
          refutation: 'In Huiyuan’s 4th–5th century milieu, *nianfo* meant *buddhānusmṛti* (concentrated visualization in *samādhi*).',
        },
        2: {
          trapName: 'Chan Wall-Gazing Confusion',
          whyTempting: 'Bodhidharma’s *biguan* is also early Chinese meditation.',
          refutation: 'Wall-gazing belongs to Bodhidharma (6th c.), not Huiyuan’s Amitābha samādhi.',
        },
        3: {
          trapName: 'Tang Esotericism Confusion',
          whyTempting: 'Esoteric *homa* rituals arrived in Tang China.',
          refutation: 'Tantric *Zhenyan* arrived three centuries later under Śubhākarasiṃha and Amoghavajra.',
        },
      },
    },
    {
      id: 'cbs-q034',
      number: 34,
      tier: 'Basic',
      subfield: 'buddhist-confucian-daoist-debates',
      topic: 'Mouzi Lihuolun Apologetics',
      sourceAnchor: 'Mouzi Lihuolun 牟子理惑論 (in Hongming ji, T2102)',
      stem: 'What makes *Mouzi Lihuolun* (*Master Mou’s Treatise Settling Doubts*, earliest surviving Chinese Buddhist apologetic in *Hongming ji*) historically significant?',
      options: [
        'It defends Buddhism against Confucian and Daoist critics—on shaving the head (*bu xiao*), celibacy, and non-Chinese origins—using Confucian classics and *Laozi* itself.',
        'It attacks Confucius as an ignorant materialist.',
        'It introduces Dignāga’s three-condition syllogism (*trairūpya*) to China.',
        'It translates the *Heart Sūtra* into Tang court poetry.',
      ],
      correctIndex: 0,
      correctExplanation:
        'In 37 Q&A dialogues, *Mouzi* answers literati objections (e.g., cutting hair violates the *Xiaojing*’s rule against harming parents’ bodily gift, or Buddhism lacks mention by Confucius) by citing Confucius’s own praise of sagehood outside Zhou borders and *Dao/yin-yang* harmony.',
      teachingTakeaway:
        '*Mouzi Lihuolun* is the foundational blueprint of Sino-Buddhist apologetics: answering Confucian filiality attacks with Confucian precedents.',
      distractorAnalysis: {
        1: {
          trapName: 'Anti-Confucian Inversion',
          whyTempting: 'Polemics often attack rival founders.',
          refutation: '*Mouzi* speaks with deep reverence for Confucius and the *Book of Filial Piety* (*Xiaojing*), arguing Buddhism complements rather than violates them.',
        },
        2: {
          trapName: 'Xuanzang Logic Anachronism',
          whyTempting: 'Logic arrived in China via Buddhist texts.',
          refutation: '*Hetuvidyā* (*yinming*) arrived with Xuanzang in the 7th century, centuries after *Mouzi*.',
        },
        3: {
          trapName: 'Tang Poetry Trap',
          whyTempting: 'Tang poets like Wang Wei wrote Buddhist verse.',
          refutation: '*Mouzi* is pre-Tang prose dialogue.',
        },
      },
    },
    {
      id: 'cbs-q035',
      number: 35,
      tier: 'Intermediate',
      subfield: 'huayan-totalistic-cosmology',
      topic: 'Dushun’s Three Contemplations',
      sourceAnchor: 'Dushun (attr.), Huayan Fajie Guanmen 華嚴法界觀門',
      stem: 'What are the *Three Contemplations* (*sanguan*) of Dushun’s *Huayan Fajie Guanmen* (*Contemplation of the Dharmadhātu*) that became the blueprint for the Fourfold Dharmadhātu?',
      options: [
        'Contemplation of True Emptiness (*zhenkong*), Contemplation of Principle–Phenomena Non-Obstruction (*lishi wu’ai*), and Contemplation of Total Pervasiveness and Inclusion (*zhoubian hanrong*).',
        'Contemplation of Impurity, Contemplation of Breath, and Contemplation of Bones.',
        'Contemplation of Emptiness, Provisionality, and Middle.',
        'Contemplation of Amitābha’s body, lotus throne, and light.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Dushun’s *Fajie Guanmen* moves through (1) *Zhenkong guan* (reducing form to emptiness and emptiness to form), (2) *Lishi wu’ai guan* (mutually unobstructed principle and phenomena), and (3) *Zhoubian hanrong guan* (every phenomenon totally pervading and containing all others—later termed *shishi wu’ai*).',
      teachingTakeaway:
        'Dushun’s *Zhoubian hanrong* ("all-pervading inclusion") is the contemplative ancestor of *shishi wu’ai*.',
      distractorAnalysis: {
        1: {
          trapName: 'Early Abhidharma Meditation Trap',
          whyTempting: 'Those are classic *aśubha* and *ānāpāna* practices.',
          refutation: 'Not Dushun’s Huayan *dharmadhātu* contemplations.',
        },
        2: {
          trapName: 'Tiantai Sandi Substitution',
          whyTempting: 'Zhiyi also uses a famous *sanguan* ("Three Contemplations" of *kong–jia–zhong*).',
          refutation: 'Crucial distinction: Tiantai *sanguan* = *kong–jia–zhong*; Huayan *sanguan* = *zhenkong–lishi wu’ai–zhoubian hanrong*!',
        },
        3: {
          trapName: 'Pure Land Contemplation Sūtra Trap',
          whyTempting: 'The *Guanjing* has 16 contemplations (*guan*).',
          refutation: 'Belongs to Pure Land, not Dushun’s *Fajie Guanmen*.',
        },
      },
    },
    {
      id: 'cbs-q036',
      number: 36,
      tier: 'Intermediate',
      subfield: 'tiantai-philosophy-zhiyi',
      topic: 'Tiantai Four Doctrines of Conversion (Huafa Sijiao)',
      sourceAnchor: 'Zhiyi, Fahua Xuanyi (T1716); Chegwan, Tiantai Sijiaoyi (T1931)',
      stem: 'Within Tiantai’s *Eight Teachings*, how do the *Four Doctrines of Conversion* (*huafa sijiao*: Tripiṭaka, Shared, Separate, Perfect) differ from the *Four Methods of Conversion* (*huayi sijiao*)?',
      options: [
        '*Huafa* classifies the *doctrinal content/depth* of the teaching, whereas *huayi* classifies the *pedagogical mode/manner* of delivery (Sudden, Gradual, Secret, Indeterminate).',
        '*Huafa* is for laypeople, while *huayi* is strictly for monks.',
        '*Huafa* belongs to Huayan, while *huayi* belongs to Pure Land.',
        '*Huafa* lists four vinaya rules, while *huayi* lists four meditation postures.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Zhiyi’s *Eight Teachings* (*bajiao*) cross-classify *how* the Buddha teaches (*huayi*: *dun* Sudden, *jian* Gradual, *mimi* Secret, *buding* Indeterminate) with *what* doctrinal horizon is taught (*huafa*: *zang* Tripiṭaka/Hīnayāna, *tong* Shared emptiness, *bie* Separate bodhisattva stages, *yuan* Perfect simultaneous Threefold Truth).',
      teachingTakeaway:
        'Think of *Huayi* (4 methods) as pedagogical *delivery*, and *Huafa* (4 doctrines) as philosophical *curriculum*.',
      distractorAnalysis: {
        1: {
          trapName: 'Monastic–Lay Binary Trap',
          whyTempting: 'Huiyuan used a monastic–lay division in *Shamen bujing*.',
          refutation: 'Both *huafa* and *huayi* concern all Buddhist scriptures, not monastic vs. lay status.',
        },
        2: {
          trapName: 'Cross-School Split Trap',
          whyTempting: 'Huayan also uses *dun* and *yuan*.',
          refutation: 'Both *huafa* and *huayi* together constitute Tiantai’s *Eight Teachings* (*bajiao*).',
        },
        3: {
          trapName: 'Vinaya–Posture Distractor',
          whyTempting: 'Four postures (walking, standing, sitting, lying) appear in *Mohe Zhiguan*.',
          refutation: 'Those are the *Four Samādhis* (*sizhong sanmei*), not *huafa* and *huayi*.',
        },
      },
    },
    {
      id: 'cbs-q037',
      number: 37,
      tier: 'Intermediate',
      subfield: 'weishi-and-xingqi-debates',
      topic: 'Xuanzang’s New Translation vs. Old Translation',
      sourceAnchor: 'Xuanzang, Wuzhong Bufan 五種不翻 ("Five Untranslatables") & Xinyi corpus',
      stem: 'What principle did Xuanzang’s "Five Untranslatables" (*wu zhong bufan*) establish for his *New Translation* (*xinyi*) methodology?',
      options: [
        'Five entire Indian sūtras that were too sacred to translate into Chinese.',
        'Five conditions under which a Sanskrit term should be transliterated phonetically rather than translated semantically—e.g., when a term is esoteric (*dhāraṇī*), polysemous (*bhagavān*), absent in China (*jambu* tree), conforms to old precedent (*anuttara-samyak-saṃbodhi*), or inspires reverence (*prajñā*).',
        'Five Sanskrit grammatical cases that have no Chinese equivalent.',
        'Five Daoist terms banned from Tang monasteries.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Attributed to Xuanzang (recorded by Zanning in *Song Gaoseng zhuan*), the *Five Untranslatables* codify disciplined criteria for phonetic transliteration (*yinyi*) vs. semantic translation (*yiyi*), balancing philological rigor with liturgical tradition.',
      teachingTakeaway:
        'Xuanzang’s *Wu zhong bufan* explains why Chinese canons preserve Sanskrit sounds like *bore* (*prajñā*) and *anouduoluo* (*anuttara*).',
      distractorAnalysis: {
        0: {
          trapName: 'Forbidden Sūtra Trap',
          whyTempting: '"Untranslatable" sounds like "prohibited from translation."',
          refutation: 'It regulates *word-level* transliteration vs. semantic rendering, not banning entire sūtras.',
        },
        2: {
          trapName: 'Sanskrit Grammar Trap',
          whyTempting: 'Xuanzang mastered Sanskrit grammar (*Pāṇini*/*śabdavidyā*).',
          refutation: 'The five rules are semantic/pragmatic categories (*mimi*, *duoyi*, *ciwu*, *shungu*, *shengshan*), not nominal case endings.',
        },
        3: {
          trapName: 'Anti-Daoist Censorship Trap',
          whyTempting: 'Tang translators did purge crude *geyi* terms.',
          refutation: '*Wu zhong bufan* governs Sanskrit-to-Chinese rendering, not banning Daoist words.',
        },
      },
    },
    {
      id: 'cbs-q038',
      number: 38,
      tier: 'Intermediate',
      subfield: 'sanlun-three-treatise',
      topic: 'Jizang’s Poyé Xianzhèng',
      sourceAnchor: 'Jizang, Sanlun Xuanyi (T1852.45.1a–b)',
      stem: 'What does Jizang’s signature *Sanlun* maxim *poyé xianzhèng* (破邪顯正, "refuting the false reveals the true") assert about Buddhist truth?',
      options: [
        'First one destroys all false views, and then one constructs a new positive metaphysical system in their place.',
        'Refutation of false reifications *is* the very manifestation of truth; there is no separate positive dogma remaining once clinging is dismantled (*wusuode*).',
        'Monks must physically destroy non-Buddhist shrines to manifest the Dharma.',
        'Confucian texts are false while Daoist texts are true.',
      ],
      correctIndex: 1,
      correctExplanation:
        'In *Sanlun Xuanyi*, Jizang rejects treating "refuting the false" (*poyé*) and "revealing the true" (*xianzhèng*) as two sequential tasks: because *śūnyatā* is not a hidden thing behind concepts, dismantling attachment to false views *simultaneously* is awakening.',
      teachingTakeaway:
        '*Poyé* = *Xianzhèng*: removing darkness *is* illumination, not an action followed later by importing light.',
      distractorAnalysis: {
        0: {
          trapName: 'Two-Step Metaphysics Trap',
          whyTempting: 'English syntax "A reveals B" sounds like two separate steps.',
          refutation: 'Jizang explicitly denies a separate "establishing" (*li*) after "refuting" (*po*), warning against *yousuode* (acquisitive clinging).',
        },
        2: {
          trapName: 'Literal Violence Trap',
          whyTempting: 'Iconoclastic misreading of *po* ("smash/refute").',
          refutation: '*Po* in *Sanlun* is strictly logical/dialectical refutation of views (*dṛṣṭi*), never physical destruction.',
        },
        3: {
          trapName: 'Daoist Preference Trap',
          whyTempting: 'Some early Buddhists favored Laozi over Confucius.',
          refutation: 'Jizang critiques *waiji* (Confucian/Daoist) and *neijia* (reified Buddhist Abhidharma/Satyasiddhi) alike.',
        },
      },
    },
    {
      id: 'cbs-q039',
      number: 39,
      tier: 'Advanced',
      subfield: 'tiantai-philosophy-zhiyi',
      topic: 'Zhiyi’s Four Samādhis',
      sourceAnchor: 'Zhiyi, Mohe Zhiguan fasc. 2a (T1911.46.11a–16b)',
      stem: 'Which of Zhiyi’s *Four Samādhis* (*sizhong sanmei*)—specifically the *Neither-Walking-Nor-Sitting Samādhi* (*feixing feizuo sanmei*)—became the basis for Tiantai contemplative engagement with ordinary daily actions?',
      options: [
        'Sitting silently in strict lotus posture for 90 days without speaking.',
        'Walking continuously around an Amitābha altar for 90 days (*pratyutpanna*).',
        'Contemplating every bodily, verbal, and mental movement—even walking, eating, or afflicted impulses—*right in the midst of ordinary life* (*suizi yi*).',
        'Fasting completely until visions of Maitreya appear.',
      ],
      correctIndex: 2,
      correctExplanation:
        'Alongside *Constantly Sitting* (90 days), *Constantly Walking* (90 days *pratyutpanna*), and *Half-Walking Half-Sitting* (Lotus and Vaipulya repentances), Zhiyi’s 4th *Neither-Walking-Nor-Sitting Samādhi* (*suizi yi*) turns any everyday activity—and even arising afflictions (*kleśa*)—into the site of *yinian sanqian* contemplation.',
      teachingTakeaway:
        '*Feixing feizuo* (*suizi yi*) democratized Tiantai *zhiguan*, bridging monastery and everyday action.',
      distractorAnalysis: {
        0: {
          trapName: 'First Samādhi Confusion',
          whyTempting: 'That *is* one of Zhiyi’s Four Samādhis (*changzuo sanmei*).',
          refutation: 'The question asks specifically about *feixing feizuo* (the 4th samādhi), not *changzuo* (the 1st).',
        },
        1: {
          trapName: 'Second Samādhi Confusion',
          whyTempting: 'That *is* Zhiyi’s *changxing sanmei* (90-day *pratyutpanna* circumambulation).',
          refutation: 'Again, that is the 2nd samādhi, not *feixing feizuo* (4th).',
        },
        3: {
          trapName: 'Ascetic Fasting Trap',
          whyTempting: 'Extreme asceticism occurred in medieval China.',
          refutation: 'Zhiyi follows the Middle Way and does not prescribe starvation visions as one of the Four Samādhis.',
        },
      },
    },
    {
      id: 'cbs-q040',
      number: 40,
      tier: 'Advanced',
      subfield: 'huayan-totalistic-cosmology',
      topic: 'Huayan Mutual Identity vs. Mutual Inclusion',
      sourceAnchor: 'Fazang, Huayan Wujiao zhang (T1866.45.503a–505a)',
      stem: 'In Fazang’s *Wujiao zhang*, how does the pair *xiangji* (相即, mutual identity) differ from *xiangru* (相入, mutual inclusion/interpenetration) in explaining *shishi wu’ai*?',
      options: [
        '*Xiangji* concerns spatial size, whereas *xiangru* concerns temporal duration.',
        '*Xiangji* analyzes phenomena from the standpoint of *essence/entity* (*ti*: "one *is* all" via shared emptiness), whereas *xiangru* analyzes them from the standpoint of *causal power/function* (*yong*: "one *contains/supports* all").',
        '*Xiangji* applies only to Buddhas, whereas *xiangru* applies only to sentient beings.',
        '*Xiangji* is a Tiantai term, whereas *xiangru* is a Pure Land term.',
      ],
      correctIndex: 1,
      correctExplanation:
        'In *Wujiao zhang* Ch. 10, Fazang explains causal interdependence (*tongti* vs. *yiti*) through two axes: *xiangji* (viewed via *ti*/being vs. non-being: because B’s existence empties A or relies wholly on A, A *is* B) and *xiangru* (viewed via *yong*/power vs. powerlessness: A’s causal potency enters and sustains B while B receives A).',
      teachingTakeaway:
        '*Xiangji* (mutual identity) = *ti*/entity axis; *Xiangru* (mutual inclusion) = *yong*/causal-power axis.',
      distractorAnalysis: {
        0: {
          trapName: 'Space–Time Split Trap',
          whyTempting: 'Huayan does discuss space and time in the *Ten Mysterious Gates*.',
          refutation: 'Fazang explicitly defines *xiangji* via essence/existence (*you/kong*) and *xiangru* via causal potency (*li/wuli*).',
        },
        2: {
          trapName: 'Buddha–Sentient Split Trap',
          whyTempting: 'Pure/impure divisions exist in *xingqi* debates.',
          refutation: 'Both *xiangji* and *xiangru* apply universally to all *dharmas* in *shishi wu’ai*.',
        },
        3: {
          trapName: 'School Misattribution',
          whyTempting: 'Tiantai and Pure Land also use *xiang* compounds.',
          refutation: 'The *xiangji / xiangru* pairing is technical Huayan vocabulary from Zhiyan and Fazang.',
        },
      },
    },
    {
      id: 'cbs-q041',
      number: 41,
      tier: 'Advanced',
      subfield: 'pure-land-jingtu',
      topic: 'Shandao’s Five Right Practices',
      sourceAnchor: 'Shandao, Guan Wuliangshoufo jing shu (T1753.37.272b)',
      stem: 'In Shandao’s *Five Right Practices* (*wuzhengxing* 五正行), what distinguishes the *Act of Assured Rebirth* (*zhengdingye*) from the four *Auxiliary Acts* (*zhuye*)?',
      options: [
        'Reciting Amitābha’s name single-mindedly (*chengming*) is the *zhengdingye*, whereas chanting Pure Land sūtras, visualizing Sukhāvatī, bowing to Amitābha, and praising/offering to him are *zhuye*.',
        'Visualizing the sun is *zhengdingye*, whereas oral chanting is merely an auxiliary act.',
        'Monastic celibacy is *zhengdingye*, whereas lay charity is an auxiliary act.',
        'Meditating on *śūnyatā* is *zhengdingye*, whereas Pure Land devotion is auxiliary.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Shandao divides the Five Right Practices into (1) chanting sūtras, (2) visualization, (3) prostration, (4) vocal recitation (*chengming*), and (5) praise/offerings—identifying (4) vocal recitation alone as *zhengdingye* ("the Act of Truly Settled/Assured Rebirth") because it directly accords with Amitābha’s 18th Primal Vow.',
      teachingTakeaway:
        'This exact paragraph of Shandao’s *Guanjing shu* converted Hōnen in 1175 and launched independent Japanese Pure Land.',
      distractorAnalysis: {
        1: {
          trapName: 'Huiyuan Visualization Bias',
          whyTempting: 'The *Contemplation Sūtra* opens with sun-visualization.',
          refutation: 'Shandao demoted visualization to *zhuye* (auxiliary) and elevated oral *chengming* to *zhengdingye*.',
        },
        2: {
          trapName: 'Monastic–Lay Split Error',
          whyTempting: 'Monastic vs. lay status mattered in Huiyuan’s *Shamen bujing*.',
          refutation: 'Shandao’s *zhengdingye* is explicitly open to monastics and laypeople alike.',
        },
        3: {
          trapName: 'Non-Pure Land Hybrid Error',
          whyTempting: 'Later Song *Chan-Pure Land* synthesis stressed *śūnyatā* mindfulness.',
          refutation: 'Shandao’s *wuzhengxing* are all focused strictly on Amitābha.',
        },
      },
    },
    {
      id: 'cbs-q042',
      number: 42,
      tier: 'Advanced',
      subfield: 'buddhist-confucian-daoist-debates',
      topic: 'Song Neo-Confucian Critique of Buddhism',
      sourceAnchor: 'Cheng Yi & Zhu Xi, Ercheng Yishu & Zhuzi Yulei (Ch. 126)',
      stem: 'How did Song Neo-Confucians like Cheng Yi and Zhu Xi adapt *Huayan* and *Tiantai* concepts of *li* (principle) while simultaneously attacking Buddhism as morally nihilistic?',
      options: [
        'They embraced Buddhist monasticism while rejecting *li*.',
        'They transformed *li* into cosmic-moral Confucian *Tianli* ("Heavenly Principle") grounding social duties, accusing Buddhism of abandoning real moral relations (*lunli*) for an empty, selfish escape from life-and-death.',
        'They declared Fazang’s *Golden Lion* to be an authentic Confucian classic.',
        'They adopted *yinian sanqian* while banning the *Analects*.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Scholars note that Zhu Xi’s *li yi fen shu* ("principle is one, its manifestations are many", echoing Huayan’s moon-in-many-rivers metaphor) owes deep structural debts to Huayan *lishi wu’ai*; yet Zhu Xi fiercely attacked Buddhism in *Zhuzi Yulei* Ch. 126 for treating moral relationships as empty illusions (*kong*) and fleeing filial obligations out of selfish fear of rebirth.',
      teachingTakeaway:
        'Cheng–Zhu Neo-Confucianism absorbed Huayan’s *li/shi* architecture while weaponizing it against Buddhist *śūnyatā* and monasticism.',
      distractorAnalysis: {
        0: {
          trapName: 'Monastic Endorsement Trap',
          whyTempting: 'Many Song literati socialized with Chan monks.',
          refutation: 'Cheng Yi and Zhu Xi staunchly opposed monastic celibacy and leaving the household (*chujia*).',
        },
        2: {
          trapName: 'Open Citation Error',
          whyTempting: 'Zhu Xi’s moon-in-ten-thousand-rivers image directly parallels Huayan/Chan metaphors.',
          refutation: 'Neo-Confucians repudiated Buddhist authorship while re-grounding *li* in the *Book of Changes* and *Four Books*.',
        },
        3: {
          trapName: 'Confucian Abandonment Trap',
          whyTempting: 'Inverted polemic.',
          refutation: 'Zhu Xi canonized the *Four Books* (*Analects*, *Mencius*, *Great Learning*, *Doctrine of the Mean*).',
        },
      },
    },
    {
      id: 'cbs-q043',
      number: 43,
      tier: 'Expert',
      subfield: 'translation-geyi-hermeneutics',
      topic: 'Modern Reassessment of Geyi',
      sourceAnchor: 'Tang Yongtong (1962) & Victor Mair (2010/2012) on *geyi*',
      stem: 'How does critical historical scholarship nuance the classic textbook picture of *geyi* ("matching concepts") as a pervasive 4th-century practice of translating every Buddhist word into Daoism?',
      options: [
        'It shows *geyi* never existed in Chinese sources at all.',
        'It notes that in *Gaoseng zhuan*, Zhu Faya’s *geyi* specifically meant cross-referencing Buddhist *numbered lists* (*shushu*, e.g., five precepts / four elements) with classical Chinese numerical lists (*wai shu*) for pedagogy—a narrow technique that Dao’an later criticized and abandoned.',
        'It proves Kumārajīva invented *geyi* in Chang’an.',
        'It shows *geyi* meant translating Sanskrit backwards.',
      ],
      correctIndex: 1,
      correctExplanation:
        'As Victor Mair and Tang Yongtong highlighted, actual mentions of *geyi* in the *Gaoseng zhuan* are remarkably sparse and refer specifically to Zhu Faya and Kang Falang matching enumerated lists (*shishu*) with indigenous texts (*wai shu*)—though modern historiography expanded the term to label the wider Neo-Daoist conceptual assimilation.',
      teachingTakeaway:
        'Expert nuance: distinguish *strict historical geyi* (Zhu Faya’s numbered-list pedagogy) from *broad historiographical geyi* (*Xuanxue* vocabulary borrowing).',
      distractorAnalysis: {
        0: {
          trapName: 'Overcorrection Trap',
          whyTempting: 'Revisionist essays sometimes sound like total denial.',
          refutation: '*Geyi* is genuinely attested in *Gaoseng zhuan* (for Zhu Faya, Huiyuan’s early training, and Dao’an’s critique).',
        },
        2: {
          trapName: 'Kumārajīva Inversion',
          whyTempting: 'Kumārajīva appears in the same biographies.',
          refutation: 'Kumārajīva arrived in Chang’an in 401 CE—long after Zhu Faya and Dao’an’s *geyi* controversy.',
        },
        3: {
          trapName: 'Linguistic Nonsense Trap',
          whyTempting: 'Chinese and Sanskrit have opposite word order.',
          refutation: '*Geyi* means "categorizing/matching meanings," not reversing word order.',
        },
      },
    },
    {
      id: 'cbs-q044',
      number: 44,
      tier: 'Expert',
      subfield: 'sanlun-three-treatise',
      topic: 'Jizang’s Buddha-Nature as the Middle Way',
      sourceAnchor: 'Jizang, Dasheng Xuanlun 大乘玄論 Ch. 3 (Foxing yi; T1853.45.35b–37c)',
      stem: 'In *Dasheng Xuanlun* (Ch. 3, *Foxing yi*), after rejecting ten rival Chinese definitions of Buddha-nature (*foxing*), how does Jizang define the "True Cause" (*zhengyin*) of Buddha-nature?',
      options: [
        'As an eternal, luminous soul inside every heart.',
        'As *Neither-True-Nor-Conventional Middle Way* (*fei zhen fei su zhongdao*), refusing to reify Buddha-nature as either sentient consciousness, objective principle, or a substantial seed.',
        'As the *ālayavijñāna*’s untainted seeds (*anāsrava-bīja*).',
        'As Amitābha’s 18th Vow.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Reviewing rival views (such as *Dilun*/*Nirvāṇa* commentators identifying *zhengyin* as sentient beings, *ālaya*, *li*, or *six dharmas*), Jizang insists that Buddha-nature cannot be pinned down as either *true* or *conventional*—its *zhengyin* is *Neither-True-Nor-Conventional Middle Way* (*fei zhen fei su zhongdao*), i.e., non-acquisition (*wusuode*).',
      teachingTakeaway:
        'Even on *Buddha-nature*, Jizang refuses substantialism: *foxing* = the Middle Way of *wusuode*.',
      distractorAnalysis: {
        0: {
          trapName: 'Ātman/Shenbumie Trap',
          whyTempting: 'Popular Chinese readings sometimes equated *foxing* with an inner soul.',
          refutation: 'Jizang systematically dismantled any substantialist reading of *foxing*.',
        },
        2: {
          trapName: 'Weishi Seed Trap',
          whyTempting: 'That is *Weishi*’s definition of liberation-potential.',
          refutation: 'Jizang explicitly listed *ālayavijñāna* among the inadequate rival hypotheses he refuted.',
        },
        3: {
          trapName: 'Pure Land Conflation',
          whyTempting: 'Jizang did write a minor commentary on the *Contemplation Sūtra*.',
          refutation: 'In *Dasheng Xuanlun*, *foxing* is defined strictly via Sanlun Middle Way dialectic.',
        },
      },
    },
    {
      id: 'cbs-q045',
      number: 45,
      tier: 'Expert',
      subfield: 'huayan-totalistic-cosmology',
      topic: 'Chengguan vs. Fazang on Shishi Wu’ai and Mind',
      sourceAnchor: 'Chengguan, Huayan Jing Suishu Yanyi Chao (T1736) & Fajie Xuanjing (T1883)',
      stem: 'How did the fourth Huayan patriarch Chengguan (738–839) shift Huayan’s philosophical emphasis compared to Fazang (643–712)?',
      options: [
        'Chengguan rejected the *Avataṃsaka Sūtra* in favor of Xuanzang’s *Cheng Weishi Lun*.',
        'Chengguan explicitly framed the *Fourfold Dharmadhātu* as grounded in the *One True Mind* (*yixin* / *zhenxin*), paving the way for Zongmi’s synthesis of Huayan with Chan (*jiaoxian yizhi*) and *Awakening of Faith* mind-monism.',
        'Chengguan abandoned *shishi wu’ai* and taught only *Hīnayāna* Abhidharma.',
        'Chengguan adopted Siming Zhili’s *xing’e* doctrine against *xingqi*.',
      ],
      correctIndex: 1,
      correctExplanation:
        'While Fazang grounded *shishi wu’ai* primarily in dependent origination (*fajie yuanqi*) and *Tathāgatagarbha* *xingqi*, Chengguan elevated the *One True Dharmadhātu Mind* (*yixin*) as the explicit unifying ground of all Fourfold Dharmadhātus and bridged Huayan directly with Southern Chan—a trajectory Zongmi completed.',
      teachingTakeaway:
        'Trace the Huayan arc: Dushun (contemplation) → Fazang (*dharmadhātu* totalism) → Chengguan (*One Mind* turn) → Zongmi (Huayan–Chan fusion).',
      distractorAnalysis: {
        0: {
          trapName: 'Weishi Conversion Trap',
          whyTempting: 'Chengguan studied *Weishi* and *Sanlun* broadly in his youth.',
          refutation: 'Chengguan authored the massive 90-fascicle *Avataṃsaka* commentary championing Huayan supremacy.',
        },
        2: {
          trapName: 'Abhidharma Regression Trap',
          whyTempting: 'Chengguan was famously erudite in all Vinaya and Abhidharma traditions.',
          refutation: 'He coined the canonical label *Fourfold Dharmadhātu* (*sifajie*) to crown *shishi wu’ai*!',
        },
        3: {
          trapName: 'Chronological & School Inversion',
          whyTempting: 'Zhili debated Huayan influence.',
          refutation: 'Zhili lived two centuries later (960–1028) and attacked *Shanwai* for adopting *Chengguan/Zongmi’s* pure *One Mind*!',
        },
      },
    },
    {
      id: 'cbs-q046',
      number: 46,
      tier: 'Expert',
      subfield: 'weishi-and-xingqi-debates',
      topic: 'Huayan Subordination of Weishi via Three Natures',
      sourceAnchor: 'Fazang, Huayan Wujiao zhang Ch. 9 (T1866.45.499a–501b)',
      stem: 'In *Wujiao zhang* Ch. 9, how does Fazang reinterpret Vasubandhu’s Yogācāra *Three Natures* (*trisvabhāva*) to prove Huayan *xingqi* superiority over *Weishi*?',
      options: [
        'By deleting *pariniṣpanna* (perfected nature) completely.',
        'By analyzing each of the three natures into two paired aspects—e.g., *pariniṣpanna* has *unchanging* (*bubian*) and *condition-following* (*suiyuan*) aspects—so that *paratantra* (dependent) and *pariniṣpanna* fuse dynamically rather than leaving *tathatā* passively uninvolved in conditioned arising.',
        'By claiming *parikalpita* (imagined nature) is the ultimate Buddha-nature.',
        'By restricting the Three Natures to *śrāvakas* only.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Fazang’s famous *Three-Nature Six-Aspect* analysis splits *pariniṣpanna* into *bubian* (unchanging) and *suiyuan* (accordant with conditions), *paratantra* into *wuxing* (no self-nature) and *siyou* (apparent existence), and *parikalpita* into *liwu* (empty in reality) and *qingyou* (existent to deluded emotion). Because *tathatā* itself "accords with conditions" (*zhenru suiyuan*), it dynamically *is* dependent origination—bypassing *Weishi*’s static separation of *tathatā* from *ālayavijñāna* seeds.',
      teachingTakeaway:
        'Fazang’s *zhenru suiyuan* ("Suchness accords with conditions") is the precise philosophical wedge splitting Huayan from Xuanzang’s *Weishi* ("Suchness does not generate dharmas").',
      distractorAnalysis: {
        0: {
          trapName: 'Partial Erasure Trap',
          whyTempting: 'Critics sometimes reduce rival triads.',
          refutation: 'Fazang preserves all three natures and expands each into two aspects (*sanxing tongyi*).',
        },
        2: {
          trapName: 'Parikalpita Inversion Trap',
          whyTempting: 'Non-duality can sound like affirming everything equally.',
          refutation: 'Fazang affirms *parikalpita* is *liwu* (non-existent in reality), never equating delusion-grasping with Buddha-nature.',
        },
        3: {
          trapName: 'Śrāvaka Restriction Error',
          whyTempting: 'Fazang ranked *Weishi* as *shijiao*.',
          refutation: '*Shijiao* is Elementary *Mahāyāna*, not *śrāvaka* (*xiaojiao*), and Fazang integrates *trisvabhāva* into *zhongjiao/yuanjiao*.',
        },
      },
    },
    {
      id: 'cbs-q047',
      number: 47,
      tier: 'Expert',
      subfield: 'pure-land-jingtu',
      topic: 'Shandao’s Three Minds (Sanxin)',
      sourceAnchor: 'Shandao, Guan Wuliangshoufo jing shu fasc. 4 (T1753.37.270c–272a)',
      stem: 'In Shandao’s commentary on the *Contemplation Sūtra*’s *Three Minds* (*sanxin* 三心), how does he interpret the first mind—*zhichengxin* (至誠心, "Sincere Mind")—for ordinary deluded beings?',
      options: [
        'As requiring spotless, sinless moral perfection before one may recite *nianfo*.',
        'As inner-and-outer genuineness without hypocritical display (*wai xian xian shan jingjin zhi xiang, nei huai xujia*), grounded in Amitābha’s own sincere Vow rather than pretending one has overcome greed and anger.',
        'As suppressing all thoughts in *fourth jhāna* absorption.',
        'As memorizing the entire Tripiṭaka.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Along with *shenxin* (Deep Mind: dual conviction of one’s own karmic helplessness and Amitābha’s unfailing Vow) and *huixiang fayuan xin* (Dedication-and-Vow Mind), Shandao defines *zhichengxin* as unpretentious honesty: neither faking saintliness outwardly while harboring delusion inwardly, nor doubting Amitābha’s sincere Vow.',
      teachingTakeaway:
        'Notice Shandao’s psychological realism: *Sincere Mind* (*zhichengxin*) + *Deep Mind* (*shenxin*) begin by honestly admitting one is a *fanfu* (ordinary deluded being), not feigning purity.',
      distractorAnalysis: {
        0: {
          trapName: 'Moral Perfectionism Trap',
          whyTempting: '"Sincere mind" sounds like moral flawlessness.',
          refutation: 'Shandao explicitly pairs *zhichengxin* with *shenxin*’s recognition that one is a sinful *fanfu* drowning in *saṃsāra* with no self-power exit.',
        },
        2: {
          trapName: 'Jhāna Suppression Trap',
          whyTempting: 'Meditative sincerity often means mental stillness.',
          refutation: 'Shandao rejects making meditative attainment a precondition for *sanxin*.',
        },
        3: {
          trapName: 'Scholastic Mastery Trap',
          whyTempting: 'Shandao was himself deeply learned.',
          refutation: '*Sanxin* is accessible to illiterate laypeople (*yifu yifu*) as well as scholars.',
        },
      },
    },
    {
      id: 'cbs-q048',
      number: 48,
      tier: 'Expert',
      subfield: 'buddhist-confucian-daoist-debates',
      topic: 'Qisong’s Song Defense of Buddhism',
      sourceAnchor: 'Qisong (契嵩, 1007–1072), Fujiao Bian 輔教編 (T2115)',
      stem: 'How did the Northern Song Yunmen Chan scholar-monk Qisong respond to Ouyang Xiu and early Neo-Confucian attacks in his *Fujiao Bian* ("Essays Assisting the [Confucian] Teaching")?',
      options: [
        'By arguing that Buddhism’s *Five Precepts* and *filial piety* (*xiao*) are even more radical and comprehensive than Confucian *Five Constants* (*wuchang*), making Buddhism an indispensable ally (*fujiao*) to Confucian governance.',
        'By demanding that the Song emperor abolish the Confucian civil service exams.',
        'By converting from Buddhism to Cheng–Zhu Neo-Confucianism.',
        'By reviving the *Huahu jing* against Daoists.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Addressing Song literati (like Han Qi and Ouyang Xiu) directly in classical *guwen* prose, Qisong’s *Fujiao Bian* (including *Xiao lun*, "On Filial Piety") argued that *xiao* is the root of Buddhist precepts (*Fanwang jing* calls filiality *jie*), and that Buddhism disciplines the mind (*zhi xin*) where Confucian law only polices outward behavior.',
      teachingTakeaway:
        'Qisong flipped Han Yu’s script: using Ouyang Xiu’s prized *guwen* prose style to argue Buddhism *assists* (*fu*) Confucian moral order.',
      distractorAnalysis: {
        1: {
          trapName: 'Anti-Exam Confrontation Trap',
          whyTempting: 'Confucian exams excluded Buddhist doctrine.',
          refutation: 'Qisong sought respectful coexistence and imperial patronage (winning Emperor Renzong’s inclusion of *Fujiao Bian* in the canon), not abolishing exams.',
        },
        2: {
          trapName: 'Apostasy Trap',
          whyTempting: 'Qisong praised Confucius warmly.',
          refutation: 'Qisong remained a devout Yunmen Chan master who always ranked Buddhist awakening above worldly Confucian ethics.',
        },
        3: {
          trapName: 'Daoist Forgery Trap',
          whyTempting: '*Huahu* was a medieval debate.',
          refutation: 'No Buddhist ever revived the anti-Buddhist *Huahu jing*.',
        },
      },
    },
    {
      id: 'cbs-q049',
      number: 49,
      tier: 'Expert',
      subfield: 'tiantai-philosophy-zhiyi',
      topic: 'Mutual Inclusion of the Ten Realms (Shijie Huju)',
      sourceAnchor: 'Zhiyi, Mohe Zhiguan fasc. 5a & Guanyin Xuanyi (T1726)',
      stem: 'Why is Zhiyi’s doctrine of the *Mutual Inclusion of the Ten Dharma-Realms* (*shijie huju* 十界互具) philosophically required for the bodhisattva path in Tiantai?',
      options: [
        'Because without the Buddha-realm inherently containing the nine lower realms (and vice versa), neither could ordinary beings possess the capacity for Buddhahood nor could a Buddha enter hell to save beings without losing enlightenment.',
        'Because it proves that hell-beings automatically skip all rebirths and become Buddhas instantly without practice.',
        'Because it restricts Buddhahood to celestial *devas* and humans only.',
        'Because it adopts *Weishi*’s five fixed *gotras*.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Mutual inclusion (*huju*) guarantees two-way soteriological permeability: (1) even a hell-being inherently possesses the Buddha-realm (universal potential for awakening), and (2) even a Buddha inherently possesses the hell-realm in nature (*xing’e*), enabling compassionate manifestation (*yinghua*) among suffering beings without defilement.',
      teachingTakeaway:
        'Two-way traffic in *shijie huju*: hell holds Buddhahood (hope for beings), and Buddhahood holds hell (compassionate entry for Buddhas).',
      distractorAnalysis: {
        1: {
          trapName: 'Effortless Antinomianism Trap',
          whyTempting: 'Inherent Buddhahood can be misread as "no practice needed."',
          refutation: 'Tiantai distinguishes *li* (inherent principle, *li ji*) from *jiu* (actualized attainment via *zhiguan* practice).',
        },
        2: {
          trapName: 'Human/Deva Exclusivism Trap',
          whyTempting: 'Early Buddhism notes human birth is optimal for attaining *nibbāna*.',
          refutation: 'Tiantai’s *shijie huju* explicitly extends Buddha-potential across all ten realms, including animals, ghosts, and hells.',
        },
        3: {
          trapName: 'Gotra Contradiction Trap',
          whyTempting: 'Both classify types of beings.',
          refutation: '*Shijie huju* is the exact antithesis of *Weishi*’s fixed, impermeable *gotras*.',
        },
      },
    },
    {
      id: 'cbs-q050',
      number: 50,
      tier: 'Expert',
      subfield: 'sanlun-three-treatise',
      topic: 'Sengzhao’s Nirvana Has No Name',
      sourceAnchor: 'Sengzhao (trad. attr.), Niepan wuming lun 涅槃無名論 (Zhaolun, T1858)',
      stem: 'In *Niepan wuming lun* ("Nirvāṇa Has No Name," preserved in the *Zhaolun*), how does the treatise resolve the paradox between "nirvāṇa is beyond all conceptualization" and "the Buddha teaches nirvāṇa as attainable in stages"?',
      options: [
        'By adopting *Weishi*’s five fixed *gotras*.',
        'By arguing that while nirvāṇa’s essence (*ti*) transcends verbal names (*wuming*) and spatial location, its non-duality with *saṃsāra* allows skillful progressive teaching (*youming*) without either turning nirvāṇa into a localized place or denying liberation.',
        'By locating nirvāṇa exclusively in Amitābha’s Western Pure Land.',
        'By rejecting all Mahāyāna sūtras as later interpolations.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Though some modern philologists debate whether *Niepan wuming lun* is entirely Sengzhao’s or slightly later 5th-century compilation, within the *Zhaolun* it critiques both literalist nirvāṇa-locations and antinomian denials of practice, harmonizing *nameless Suchness* with skillful *three-vehicle* pedagogy.',
      teachingTakeaway:
        '*Niepan wuming lun* bridges Sengzhao’s Mādhyamika negation with Chinese debates over gradual vs. sudden attainment of *nirvāṇa*.',
      distractorAnalysis: {
        0: {
          trapName: 'Xuanzang Anachronism',
          whyTempting: 'Discusses differences in attainment.',
          refutation: 'Written two centuries before Xuanzang’s *Weishi* (*gotra*) system.',
        },
        2: {
          trapName: 'Pure Land Localization Trap',
          whyTempting: 'Sukhāvatī is located "west."',
          refutation: 'The text explicitly rejects localizing nirvāṇa in any direction.',
        },
        3: {
          trapName: 'Anti-Mahāyāna Trap',
          whyTempting: 'Critiques literalist readings of paths.',
          refutation: 'It relies heavily on Mahāyāna texts (*Vimalakīrti*, *Lotus*, *Prajñāpāramitā*).',
        },
      },
    },
  ],
};

export default chineseBuddhistSchoolsSuite;
