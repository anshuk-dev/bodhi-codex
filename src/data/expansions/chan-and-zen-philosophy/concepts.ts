import type {
  CoreConcept,
  LexiconEntry,
  SubfieldOverview,
} from '../../../types/philosophy.ts';

export const addedPrimarySources: string[] = [
  'Sengcan (attr.), Xinxin ming (信心銘, Inscription on Faith in Mind, T2010)',
  'Daoxin, Rudao anxin yao fangbian famen (入道安心要方便法門, preserved in Lengqie shizi ji, T2837)',
  'Shenxiu (attr.), Guanxin lun (觀心論, Treatise on Contemplating Mind, T2833)',
  'Shitou Xiqian, Cantongqi (參同契, Harmony of Difference and Sameness) & Cao’an ge (草庵歌)',
  'Dongshan Liangjie, Baojing sanmei (寶鏡三昧, Jewel Mirror Samādhi) & Dongshan Liangjie chanshi yulu (T1986A/B)',
  'Zhaozhou Congshen, Zhaozhou Zhenji chanshi yulu (趙州真際禪師語錄, Recorded Sayings of Zhaozhou)',
  'Yunmen Wenyan, Yunmen Kuangzhen chanshi guanglu (雲門匡真禪師廣錄, T1988)',
  'Wansong Xingxiu & Hongzhi Zhengjue, Congrong lu (從容錄, Book of Equanimity, T2004)',
  'Keizan Jōkin, Denkōroku (傳光錄, Record of Transmitting the Light, T2585)',
  'Bankei Yōtaku, Bankei Zenji hōgo (Recorded Sayings of the Unborn)',
  'Sŏsan Hyujŏng, Sŏn’ga kwigam (禪家龜鑑, Mirror of the Seon School)',
  'Morten Schlütter, How Zen Became Zen (2008); Steven Heine, Dōgen and the Kōan Tradition (1994); T. Griffith Foulk, "Myth, Ritual, and Monastic Practice in Sung Ch’an Buddhism" (1993)',
];

export const subfields: SubfieldOverview[] = [
  {
    id: 'proto-chan-east-mountain',
    name: 'Proto-Chan & Laṅkāvatāra to Diamond Shift',
    summary:
      'Covers sixth- and seventh-century Northern Wei and early Tang meditative communities from Bodhidharma (Erru sixing lun) and Huike through Sengcan, Daoxin, and Hongren’s East Mountain Teaching (Dongshan famen), tracing how early Chan pivoted from Laṅkāvatāra introspection toward Vajracchedikā non-abiding.',
    coreTension:
      'How do early Chan texts combine deep reliance on Tathāgatagarbha mind-purity (*shouxin*, *biguan*) with an increasing Vajracchedikā critique of reifying any contemplative object or attainment?',
    whyOftenOverlooked:
      'Popular accounts leap directly from Bodhidharma’s cave legend to Huineng, ignoring the sophisticated contemplative manuals (*Erru sixing lun*, *Xiuxin yaolun*) and Northern/Laṅkāvatāra historiography (*Lengqie shizi ji*) that shaped Chan’s actual foundations.',
  },
  {
    id: 'platform-sutra-sudden-gradual',
    name: 'Platform Sūtra & Sudden–Gradual Debate',
    summary:
      'Examines the eighth-century doctrinal and political eruption around the *Platform Sūtra* (*Liuzu tanjing*): Shenxiu’s mirror-wiping gradualism vs. Huineng’s *wunian*/*wuxiang*/*wuzhu* and *dinghui dengchi*, Shenhui’s 732 CE Huatai polemic, Zongmi’s *dunwu jianxiu* synthesis, and Dunhuang manuscript philology.',
    coreTension:
      'If awakening is unconditioned and indivisible (*dunwu*), how can gradual ethical and contemplative effort (*jianxiu*) be meaningful—or if gradual cultivation is real, why doesn’t it turn awakening into a manufactured conditioned product?',
    whyOftenOverlooked:
      'Most readers rely solely on the expanded 1291 Zongbao *Platform Sūtra* and accept Shenhui’s partisan caricature of Northern Chan as lazy gradualism, missing Dunhuang manuscripts that prove Northern Chan also taught sudden-mind contemplation.',
  },
  {
    id: 'hongzhou-iconoclasm',
    name: 'Classical Hongzhou Chan Iconoclasm',
    summary:
      'Analyzes the classical Tang "golden age" of Mazu Daoyi, Baizhang Huaihai, Huangbo Xiyun, Zhaozhou Congshen, and Yunmen Wenyan—where "Mind is Buddha" (*jixin jifo*), "ordinary mind is the Way," work-ethos, and razor-sharp encounter dialogues (*jiyuan wenda*) dismantled conceptual idol-making.',
    coreTension:
      'When Hongzhou declares that every everyday act—chopping wood, carrying water, raising an eyebrow—is Buddha-nature functioning, how does it avoid collapsing into antinomian moral indifference (*buluo yinguo*) or uncritical egoism?',
    whyOftenOverlooked:
      'Readers mistake Tang encounter shocks ("dried shit-stick," "cypress tree") for anti-rational theatrical absurdity, missing Huangbo’s rigorous *wuxin* epistemology, Baizhang’s *bumei yinguo* moral accountability, and Song literary retrojection.',
  },
  {
    id: 'linji-caodong-polarity',
    name: 'Linji Yixuan & Sōtō/Caodong Polarity',
    summary:
      'Contrasts the two supreme late-Tang architectural styles that defined East Asian Zen: Linji Yixuan’s vertical, explosive deconstruction (*wuyi zhenren*, Four Shouts, *siliujian*, *sibinzhu*) and the Shitou–Dongshan–Caoshan Caodong school’s dialectical choreography of *pian* and *zheng* (*Cantongqi*, *Baojing sanmei*, Five Ranks).',
    coreTension:
      'Does liberating non-duality require violently shattering subject–object fixation in a live encounter (*duoren bu duojing*), or subtly integrating the Absolute (*zheng*) and the Relative (*pian*) until their hierarchy dissolves?',
    whyOftenOverlooked:
      'Linji is frequently reduced to screaming and slapping while Dongshan’s Five Ranks are dismissed as dry metaphysical diagrams—missing how both are precision diagnostic tools against conceptual clinging.',
  },
  {
    id: 'song-kanhua-mozhao',
    name: 'Song-Dynasty Kanhua Kōan vs. Mozhao Silent Illumination',
    summary:
      'Maps the Song-dynasty transformation of oral Tang dialogues into printed *yulu* and *gōng’an* anthologies (*Chuandeng lu*, *Biyan lu*, *Wumenguan*, *Congrong lu*), igniting the methodological clash between Dahui Zonggao’s *kanhua* (*huatou* / Great Doubt) and Hongzhi Zhengjue’s *mozhao* (Silent Illumination).',
    coreTension:
      'How do you keep a canonical textual tradition alive without degenerating into either scholastic *wenzi chan* (literary Chan) on one side or passive, contentless *kumu chanjia* ("dead-tree" quietism) on the other?',
    whyOftenOverlooked:
      'History written by Linji victors often paints Hongzhi’s *mozhao* as the dull quietism Dahui attacked, overlooking Hongzhi’s luminous non-dual clarity and his personal friendship with Dahui.',
  },
  {
    id: 'korean-seon-chinul',
    name: 'Korean Seon Integration',
    summary:
      'Traces Korean Buddhism from the Nine Mountains *Seon* (*Gusan Seonmun*) conflict with doctrinal *Gyo* schools through Bojo Chinul’s monumental synthesis (*Susim-gyŏl*, *Wŏndon sŏngbul-lon*, *Kanhwa gyŏrŭi-ron*)—uniting *tono chŏmsu*, *chŏnghye ssangsu*, Li Tongxuan’s *Hwaeom*, and Dahui’s *hwadu*—down to Sŏsan Hyujŏng.',
    coreTension:
      'Can sudden insight into innate Buddha-mind (*haeo*), gradual moral-meditative purification (*chŏmsu*), Huayan doctrinal vision (*Hwaeom*), and non-conceptual *hwadu* doubt (*kanhwa*) operate within one coherent path without contradicting each other?',
    whyOftenOverlooked:
      'Western Zen surveys routinely jump straight from Tang/Song China to Kamakura Japan, erasing Korea’s profound *Seon–Hwaeom* philosophical bridge and Chinul’s uniquely nuanced map of post-awakening cultivation.',
  },
  {
    id: 'japanese-zen-dogen',
    name: 'Japanese Zen Philosophy',
    summary:
      'Explores the Japanese appropriation and philosophical flowering of Zen from Myōan Eisai’s precept-grounded *Kōzen gokokuron* to Eihei Dōgen’s *Shōbōgenzō* (*Genjōkōan*, *Shushō-ittō*, *Uji*, *Busshō*, *Kattō*), Keizan’s Sōtō expansion, Bankei’s Unborn, and Hakuin Ekaku’s Tokugawa Rinzai *kōan* revival.',
    coreTension:
      'If all beings—indeed all existence (*shitsuu*)—already *are* Buddha-nature (*Busshō*), why engage in lifelong monastic *zazen* (*shikantaza*) or arduous post-*satori* *kōan* training (*gogo no shugyō*)?',
    whyOftenOverlooked:
      'Dōgen is often misread as an anti-intellectual quietist or assimilated into Tendai *hongaku* essentialism, concealing his radical grammatical subversion of *Mahāparinirvāṇa* ontology (*shitsuu*) and temporality (*uji* / *kyōryaku*).',
  },
];

export const addedLexicon: LexiconEntry[] = [
  {
    term: 'Liru & Xingru',
    transliteration: '理入 / 行入 (Ch. lǐrù / xíngrù — Entrance of Principle & Practice)',
    tradition: 'Proto-Chan (Bodhidharma)',
    meaning: 'The twin gateways of the Erru sixing lun: contemplative realization of one shared true nature via *biguan* (*liru*) and fourfold karmic-ethical endurance (*xingru*).',
    source: 'Erru sixing lun (Dunhuang P.3018)',
    contrastTerm: 'Antinomian quietism (principle divorced from ethical praxis)',
    teachingCue: 'Use this pair whenever anyone claims Bodhidharma taught pure anti-ethical meditation.',
  },
  {
    term: 'Biguan',
    transliteration: '壁觀 (Ch. bìguān — Wall-Gazing / Mind Like a Wall)',
    tradition: 'Proto-Chan (Bodhidharma)',
    meaning: 'Contemplative steadiness in which the mind abides upright and unmoved like a sheer wall, free from self-other discrimination.',
    source: 'Erru sixing lun',
    contrastTerm: 'Chaotic conceptual wandering or literal staring at stone',
    teachingCue: 'Distinguish the philosophical metaphor ("mind like a wall") from the later Shaolin cave hagiography.',
  },
  {
    term: 'Shouxin / Shouyi',
    transliteration: '守心 / 守一 (Ch. shǒuxīn / shǒuyī — Guarding Mind / Guarding the One)',
    tradition: 'East Mountain Chan (Daoxin & Hongren)',
    meaning: 'Sustaining unbroken lucid awareness of one’s inherently pure original mind amidst daily activity.',
    source: 'Hongren, Xiuxin yaolun (T2011); Lengqie shizi ji',
    contrastTerm: 'Huineng’s *wuzhu* (non-abiding without objectifying "one mind")',
    teachingCue: 'Show how *shouxin* paved the way for Southern Chan yet invited critique if "guarding" reified a watcher.',
  },
  {
    term: 'Zixing',
    transliteration: '自性 (Ch. zìxìng — Self-Nature / Original Nature)',
    tradition: 'Platform Sūtra / East Asian Chan',
    meaning: 'Used in Chinese Chan NOT for Indian *svabhāva* (substantial self-existence refuted by Nāgārjuna), but for one’s own intrinsically pure, unconditioned Buddha-nature.',
    source: 'Liuzu tanjing §§19–26',
    contrastTerm: 'Skt. *svabhāva* (intrinsic independent essence negated in Madhyamaka)',
    teachingCue: 'Crucial translation warning: *zixing* translates *svabhāva* negatively in Madhyamaka, yet positively as "true nature" in Huineng!',
  },
  {
    term: 'Dinghui Dengchi',
    transliteration: '定慧等持 (Ch. dìnghuì děngchí — Equal Holding of Samādhi and Prajñā)',
    tradition: 'Platform Sūtra / Chinul (*Chŏnghye ssangsu*)',
    meaning: 'The non-duality and simultaneous co-arising of meditative stillness (*samādhi*) and discerning wisdom (*prajñā*), likened to a lamp and its light.',
    source: 'Liuzu tanjing §§13–15',
    contrastTerm: 'Sequential *śamatha*-first, *vipaśyanā*-later gradualism',
    teachingCue: 'Point out how Huineng’s lamp–light simile echoes directly into Korean *Seon* (*chŏnghye ssangsu*).',
  },
  {
    term: 'Lingzhi',
    transliteration: '靈知 (Ch. língzhī — Numinous / Empty Luminous Awareness)',
    tradition: 'Heze Shenhui / Guifeng Zongmi / Chinul',
    meaning: 'The non-dual, empty yet vividly cognizant heart of awareness that knows without conceptual fabrication (*kōngjì zhī zhī*).',
    source: 'Zongmi, Chan yuan zhuquanji duxu; Chinul, Susim-gyŏl',
    contrastTerm: 'Blind unconsciousness (*wuming*) or ordinary discursive thought (*wangnian*)',
    teachingCue: 'Explain that *lingzhi* is the single word Zongmi claimed Hongzhou Chan under-emphasized.',
  },
  {
    term: 'Pingchangxin',
    transliteration: '平常心 (Ch. píngchángxīn — Ordinary / Everyday Mind)',
    tradition: 'Hongzhou Chan (Mazu Daoyi & Nanquan)',
    meaning: 'Mind wholly free from artificial striving, grasping, rejecting, or dualistic calculation—functioning naturally in walking, standing, sitting, and lying down.',
    source: 'Mazu Daoyi guanglu; Wumenguan Case 19',
    contrastTerm: 'Zaozuo (contrived spiritual posturing) or egoic indulgence',
    teachingCue: 'Quote Nanquan to Zhaozhou: "If you try to direct yourself toward it, you immediately deviate from it."',
  },
  {
    term: 'Bumei Yinguo',
    transliteration: '不昧因果 (Ch. bùmèi yīnguǒ — Not Obscured to Causality)',
    tradition: 'Hongzhou Chan (Baizhang Huaihai)',
    meaning: 'Clear-eyed accountability to moral cause and effect even in non-dual awakening, correcting the antinomian error *buluo yinguo* ("not falling into causality").',
    source: 'Wumenguan Case 2 (Baizhang’s Wild Fox)',
    contrastTerm: 'Buluo yinguo ("exempt from karma")',
    teachingCue: 'A one-character hinge (*luo* vs. *mei*) separating authentic emptiness from moral nihilism.',
  },
  {
    term: 'Yixin & Wuxin',
    transliteration: '一心 / 無心 (Ch. yīxīn / wúxīn — One Mind / No-Mind)',
    tradition: 'Huangbo Xiyun',
    meaning: '*Yixin* is the undivided totality of Buddha-mind; *wuxin* is the direct epistemic cessation of conceptual grasping (*wangyuan*) by which One Mind is realized.',
    source: 'Huangbo, Chuanxin fayao & Wanling lu (T2012A/B)',
    contrastTerm: 'Kumu ("dead wood or stone" mental blankness)',
    teachingCue: 'Always pair *wuxin* with *wangyuan* ("forgetting conceptual conditions") so students don’t confuse it with stupor.',
  },
  {
    term: 'Wuyi Zhenren',
    transliteration: '無位真人 (Ch. wúwèi zhēnrén — True Person of No Rank)',
    tradition: 'Linji Yixuan',
    meaning: 'Unconditioned, non-objectifiable awakened subjectivity active right now at the six sense-gates, unconstrained by hierarchical stages or labels.',
    source: 'Linji lu (T1985)',
    contrastTerm: 'Reified soul-entity or status-obsessed scholar-monk',
    teachingCue: 'Remind students that Linji calls the True Person a "dried shit-stick" the moment a monk tries to grasp it as a noun.',
  },
  {
    term: 'Siliujian',
    transliteration: '四料簡 (Ch. sìliàojiǎn — Four Considerations of Subject & Object)',
    tradition: 'Linji Yixuan',
    meaning: 'Linji’s fourfold diagnostic matrix manipulating subjective attachment (*ren*, person) and objective fixation (*jing*, environment): snatching person, snatching environment, snatching both, snatching neither.',
    source: 'Linji lu (T1985)',
    contrastTerm: 'One-size-fits-all negation',
    teachingCue: 'Demonstrate how *siliujian* adapts negation asymmetrically to the exact pole a student clings to.',
  },
  {
    term: 'Pian & Zheng (Five Ranks)',
    transliteration: '偏 / 正 (五位君臣, Ch. piān-zhèng wǔwèi)',
    tradition: 'Caodong School (Dongshan & Caoshan)',
    meaning: 'Polar pair signifying Relative/Crooked/Particular (*pian*) and Absolute/Straight/Principle (*zheng*), mapped across five dynamic modes of mutual interpenetration.',
    source: 'Dongshan yulu; Baojing sanmei; Caoshan yulu',
    contrastTerm: 'Dualistic split between *saṃsāra* and *nirvāṇa*',
    teachingCue: 'Compare *zheng* (Straight) and *pian* (Crooked) to the two sides of a single coin or Lord and Minister working as one.',
  },
  {
    term: 'Dayiqing (Great Doubt)',
    transliteration: '大疑情 (Ch. dàyíqíng / Jp. taigi — Great Ball of Doubt)',
    tradition: 'Dahui Zonggao / Hakuin Ekaku',
    meaning: 'An all-consuming existential questioning focused on a *huatou* ("Wu!") that suspends all conceptual explanations until egoic cognition shatters.',
    source: 'Dahui yulu; Wumenguan Case 1; Hakuin, Orategama',
    contrastTerm: 'Skeptical cynicism or intellectual puzzles',
    teachingCue: 'Invoke Hakuin’s rule: "At the bottom of Great Doubt lies Great Awakening; small doubt, small awakening; no doubt, no awakening."',
  },
  {
    term: 'Mozhao',
    transliteration: '默照 (Ch. mòzhào — Silent Illumination)',
    tradition: 'Song Caodong (Hongzhi Zhengjue)',
    meaning: 'Simultaneous serene non-discursive stillness (*mo*) and bright, panoramic, non-clinging awareness (*zhao*).',
    source: 'Hongzhi Zhengjue, Mozhao ming (T2001)',
    contrastTerm: 'Mozhao xiechan / kumu chanjia (Dahui’s term for dull quietism)',
    teachingCue: 'Stress that *zhao* ("illumination") prevents *mo* ("silence") from ever collapsing into sleep or blankness.',
  },
  {
    term: 'Haeo & Chŭngo',
    transliteration: '解悟 / 證悟 (Kr. haeo / chŭng’o — Understanding vs. Realization Awakening)',
    tradition: 'Korean Seon (Bojo Chinul)',
    meaning: '*Haeo* is clear sudden intellectual-intuitive insight into True Mind (*tono*); *chŭngo* is complete, non-dual, habit-free verification where *ŭiji* ceases.',
    source: 'Chinul, Susim-gyŏl & Kanhwa gyŏrŭi-ron',
    contrastTerm: 'Purely bookish learning lacking even *haeo*',
    teachingCue: 'Essential for understanding why Chinul’s *tono chŏmsu* and *kanhwa* complement rather than contradict one another.',
  },
  {
    term: 'Hwalgu & Sagu',
    transliteration: '活句 / 死句 (Kr. hwalgu / sagu; Ch. huójù / sǐjù — Live Word vs. Dead Word)',
    tradition: 'Song Kanhua / Korean Seon (Chinul)',
    meaning: 'A *live word* (*hwalgu*) points directly prior to conceptual elaboration, shattering *ŭiji*; a *dead word* (*sagu*) invites rational analysis, doctrinal explanation, and linguistic fixation.',
    source: 'Yuanwu / Dahui; Chinul, Kanhwa gyŏrŭi-ron',
    contrastTerm: 'Wenzi chan (literary/intellectual Chan)',
    teachingCue: 'The exact same phrase ("Wu!") is a *live word* when held beyond concept and a *dead word* the instant you write a thesis explaining it.',
  },
  {
    term: 'Shikantaza',
    transliteration: '只管打坐 (Jp. shikantaza — Just Sitting)',
    tradition: 'Japanese Sōtō Zen (Tiantong Rujing / Eihei Dōgen)',
    meaning: 'Wholehearted, non-instrumental seated *zazen* with body-mind aligned in *hishiryō* ("non-thinking"), enacting enlightenment rather than chasing a future goal.',
    source: 'Dōgen, Fukan zazengi; Shōbōgenzō "Bendōwa" & "Zazenshin"',
    contrastTerm: 'Utilitarian meditation ("meditating to get something")',
    teachingCue: 'Clarify Dōgen’s *hishiryō* triad: thinking (*shiryō*), not-thinking (*fushiryō*), and non-thinking (*hishiryō* = beyond grasping or suppressing thoughts).',
  },
  {
    term: 'Shushō-ittō',
    transliteration: '修證一等 / 修證一如 (Jp. shushō-ittō — Oneness of Practice and Verification)',
    tradition: 'Japanese Sōtō Zen (Eihei Dōgen)',
    meaning: 'Dōgen’s core axiom that practice (*shū*) and awakening/verification (*shō*) are fundamentally non-dual—practice does not manufacture enlightenment as a delayed effect.',
    source: 'Dōgen, Shōbōgenzō "Bendōwa" (1231)',
    contrastTerm: 'Means–end dualism or lazy *hongaku* quietism',
    teachingCue: 'Solves young Dōgen’s famous Tendai Mount Hiei question: "If all beings are inherently Buddha, why do all Buddhas still practice?"',
  },
  {
    term: 'Shitsuu (All Existence IS Buddha-Nature)',
    transliteration: '悉有 (Jp. shitsuu ← Ch. xīyǒu)',
    tradition: 'Japanese Sōtō Zen (Eihei Dōgen)',
    meaning: 'Dōgen’s grammatical reversal of the *Mahāparinirvāṇa Sūtra* from "all sentient beings *have* (*xiyou*) Buddha-nature" to "whole-being (*shitsuu*) *is* Buddha-nature."',
    source: 'Dōgen, Shōbōgenzō "Busshō" (1241)',
    contrastTerm: 'Substantialist view of Buddha-nature as a hidden nugget inside beings',
    teachingCue: 'Show how one syntactic re-parsing eliminates the *ātman*-like substance trap while honoring *mu-busshō* and impermanence.',
  },
  {
    term: 'Gogo no Shugyō',
    transliteration: '悟後修行 (Jp. gogo no shugyō — Post-Awakening Cultivation)',
    tradition: 'Tokugawa Rinzai Zen (Hakuin Ekaku)',
    meaning: 'Sustained kōan mastery, ethical refinement, and compassionate engagement undertaken *after* initial *kenshō* so insight matures into effortless bodhisattva life.',
    source: 'Hakuin, Orategama & Keisō dokuzui',
    contrastTerm: 'Treating a single initial *kenshō* flash as complete perfection',
    teachingCue: 'Compare Hakuin’s *gogo no shugyō* directly with Chinul’s *tono chŏmsu*—two traditions converging on the danger of stopping at initial insight.',
  },
];

export const addedConcepts: CoreConcept[] = [
  // Subfield 1: proto-chan-east-mountain (5)
  {
    id: 'lankavatara-to-diamond-shift',
    name: 'Scriptural Shift: Laṅkāvatāra to Diamond Sūtra',
    tier: 'Intermediate',
    subfield: 'proto-chan-east-mountain',
    definition:
      'The decisive seventh-century canonical pivot in early Chan from the *Laṅkāvatāra Sūtra* (focused on Yogācāra consciousness-only and *tathāgatagarbha* purity) to the *Vajracchedikā Prajñāpāramitā* (*Diamond Sūtra*), emphasizing non-abiding (*wuzhu*) and emptiness of marks.',
    intuitiveAnalogy:
      'Switching from a detailed anatomical textbook of the mind’s layers (*Laṅkāvatāra*) to a razor-sharp laser pointer dismantling every conceptual attachment (*Diamond Sūtra*).',
    mechanism:
      'In *Lengqie shizi ji*, early Bodhidharma–Huike masters are cast as *Laṅkāvatāra* masters (*Lengqie shi*) grounding contemplative mind-purity. Around Daoxin and Hongren, the *Diamond Sūtra* entered East Mountain recitation and became the catalyst for Huineng’s legendary awakening on hearing *ying wu suo zhu er sheng qi xin* ("give rise to a mind abiding nowhere"), arming Southern Chan to attack Northern mirror-polishing as residual essentialism.',
    nuanceAndEdgeCases:
      'The shift was neither total nor abrupt: *Platform Sūtra* and Tang Hongzhou still draw deeply on *Tathāgatagarbha* idioms (*foxing*, *zixing*, *yixin*), while Northern Chan also cited Prajñāpāramitā.',
    argueAndTeachPlaybook:
      'Explain this shift as Chan’s foundational synthesis: *Laṅkāvatāra* gave Chan innate Buddha-mind (*why awakening is possible*); *Diamond Sūtra* gave Chan non-abiding (*how not to turn Buddha-mind into an idol*).',
    linkedConceptIds: ['erru-sixing', 'platform-sutra-wunian', 'east-mountain-shouxin'],
    linkedSuiteIds: ['prajnaparamita-mahayana', 'tathagatagarbha-synthesis'],
    primarySource: 'Lengqie shizi ji (T2837); Liuzu tanjing §§2, 28',
    recallAnchor: '*Laṅkāvatāra* = innate mind purity; *Diamond Sūtra* = non-abiding (*wuzhu*) against reification.',
  },
  {
    id: 'bi-guan-wall-gazing',
    name: 'Biguan ("Wall-Gazing" / Mind-Like-a-Wall)',
    tier: 'Basic',
    subfield: 'proto-chan-east-mountain',
    definition:
      'Bodhidharma’s signature contemplative term in *Erru sixing lun*, describing an unshakeable, non-discriminating mind abiding steadfastly like a vertical wall (*ru qiangbi*), free from clinging to self and other.',
    intuitiveAnalogy:
      'Not staring blankly at drywall, but cultivating an awareness as unperturbed by passing thoughts as a sheer cliff wall is unmoved by wind and rain.',
    mechanism:
      'Functioning as the contemplative method of the Entrance of Principle (*liru*), *biguan* suspends conceptual comparison (*bu sui wenjiao*, not following lettered attachments) so that one merges quietly with the single true nature (*yi zhenxing*) shared by sages and ordinary beings alike.',
    nuanceAndEdgeCases:
      'Later Song hagiographies turned *biguan* into Bodhidharma sitting nine years facing a cave wall at Shaolin Monastery, whereas the earliest Dunhuang *Erru sixing lun* uses *biguan* strictly as a qualitative metaphor for mental firmness (*anshin*).',
    argueAndTeachPlaybook:
      'Always contrast the textual meaning in Tanlin’s preface (a non-dual mental poise) with the later Shaolin legend, illustrating how Chan metaphors get literalized over centuries.',
    linkedConceptIds: ['erru-sixing', 'sengcan-xinxin-ming'],
    linkedSuiteIds: ['early-buddhist-praxis'],
    primarySource: 'Erru sixing lun (Dunhuang P.3018 / S.2715)',
    recallAnchor: '*Biguan* = mind steadfast like a wall without self/other clinging (pre-dates Shaolin cave myth).',
  },
  {
    id: 'east-mountain-shouxin',
    name: 'East Mountain Teaching & Shouxin (Guarding Mind)',
    tier: 'Intermediate',
    subfield: 'proto-chan-east-mountain',
    definition:
      'The contemplative system of the Fourth and Fifth Patriarchs, Daoxin and Hongren, at Mount Shuangfeng / East Mountain (*Dongshan*) in Huangmei, centering on *shouxin* ("guarding the original true mind") and *yixing sanmei* ("one-practice samādhi").',
    intuitiveAnalogy:
      'Keeping watch over a luminous lamp inside a drafty house—not inventing the flame, but refusing to let gusts of distraction conceal it.',
    mechanism:
      'Synthesizing *Wenshushuo banruo jing*’s *yixing sanmei* and *Awakening of Faith* mind-purity, Daoxin and Hongren’s *Xiuxin yaolun* instruct practitioners to sit upright, focus on the naturally pure mind (*ben zhenxin*), and recognize thoughts as clouds passing across an inherently clear sun.',
    nuanceAndEdgeCases:
      'Because *shouxin* ("guarding mind") could easily sound like a dualistic watchman guarding an inner object, Huineng and Shenhui later criticized "viewing mind" (*kanxin*)—even though Hongren himself taught both Shenxiu and Huineng!',
    argueAndTeachPlaybook:
      'Show that Hongren’s East Mountain community was the true institutional birthplace of Chinese Chan—the first settled mountain monastic center transmitting a distinct contemplative ethos.',
    linkedConceptIds: ['lankavatara-to-diamond-shift', 'shenxiu-northern-guanxin', 'platform-sutra-wunian'],
    linkedSuiteIds: ['chinese-buddhist-schools', 'tathagatagarbha-synthesis'],
    primarySource: 'Hongren, Xiuxin yaolun (T2011); Daoxin in Lengqie shizi ji (T2837)',
    recallAnchor: 'East Mountain (*Dongshan*) = first settled Chan center; *shouxin* guards innate pure mind.',
  },
  {
    id: 'sengcan-xinxin-ming',
    name: 'Sengcan’s Xinxin Ming (Faith in Mind & Non-Choosing)',
    tier: 'Basic',
    subfield: 'proto-chan-east-mountain',
    definition:
      'Early verse masterpiece attributed to the Third Patriarch Sengcan (*Xinxin ming* 信心銘), diagnosing all spiritual alienation as *jianze* ("picking and choosing" between dualistic preferences) and affirming non-dual "not two" (*bu’er*).',
    intuitiveAnalogy:
      'Trying to smooth ripples in a pond by slapping the water: preference ("I want stillness, I hate restlessness") creates the very agitation it wants to end.',
    mechanism:
      'When the mind clings to neither existence nor emptiness, neither good nor bad, a hairsbreadth of distinction ceases to divide heaven and earth. *Xinxin* ("believing/trusting in Mind") means trusting that mind and things are already "one Thusness" (*yiru*), where "if you do not linger in dualities, they vanish of themselves."',
    nuanceAndEdgeCases:
      'Modern scholars (e.g., McRae, Faure) note *Xinxin ming* first appears reliably in Tang texts of the 8th century (likely composed in the Niutou / Oxhead or East Mountain milieu rather than literally penned by 6th-c. Sengcan), yet its philosophical synthesis of Madhyamaka and Tathāgatagarbha remains canonical.',
    argueAndTeachPlaybook:
      'Use *Xinxin ming*’s opening couplet to reframe mindfulness: spiritual struggle isn’t caused by thoughts appearing, but by *jianze*—our compulsive liking and hating of them.',
    linkedConceptIds: ['bi-guan-wall-gazing', 'hongzhou-ordinary-mind'],
    linkedSuiteIds: ['nagarjuna-madhyamaka'],
    primarySource: 'Xinxin ming (T2010; Jingde Chuandeng lu ch. 30)',
    recallAnchor: '*Xinxin ming*: "Great Way not difficult—just avoid picking and choosing (*jianze*)."',
  },
  {
    id: 'lengqie-shizi-ji-historiography',
    name: 'Lengqie Shizi Ji & Early Lineage Construction',
    tier: 'Expert',
    subfield: 'proto-chan-east-mountain',
    definition:
      'Jingjue’s early eighth-century chronicle (*Record of the Masters and Disciples of the Laṅkāvatāra*, c. 713–716 CE), preserving the earliest full Northern Chan patriarchal succession before Southern Chan rewrote the canon.',
    intuitiveAnalogy:
      'Discovering an earlier draft of a family tree in the attic where a cousin who was later erased turns out to have been the main heir.',
    mechanism:
      'Recovering *Lengqie shizi ji* from Dunhuang revealed that Northern Chan scholars created the first systematic Chan lineage—starting with translator Guṇabhadra, followed by Bodhidharma, Huike, Sengcan, Daoxin, Hongren, and Shenxiu—and attributed sophisticated *Laṅkāvatāra*-*Prajñāpāramitā* contemplations to Daoxin and Hongren, with Huineng listed merely as a minor regional disciple.',
    nuanceAndEdgeCases:
      'Demonstrates that "unbroken mind-to-mind patriarchal transmission" was a competitive Tang historiographical genre (*chuanfa*), not neutral archival reporting—yet precisely by studying competing genealogies we uncover early Northern Chan’s rich doctrine.',
    argueAndTeachPlaybook:
      'Cite *Lengqie shizi ji* alongside *Chuan fabao ji* to prove to advanced seminars that Chan’s Patriarchal mythos evolved through literary polemics between Northern and Southern lineages.',
    linkedConceptIds: ['dunhuang-platform-philology', 'shenhui-huatai-polemic'],
    linkedSuiteIds: ['councils-and-canonization'],
    primarySource: 'Jingjue, Lengqie shizi ji (T2837); John R. McRae, The Northern School (1986)',
    recallAnchor: '*Lengqie shizi ji* = early Dunhuang Northern Chan genealogy crowning Shenxiu, before Shenhui elevated Huineng.',
  },

  // Subfield 2: platform-sutra-sudden-gradual (5)
  {
    id: 'shenxiu-northern-guanxin',
    name: 'Shenxiu’s Northern Chan & Guanxin Lun',
    tier: 'Intermediate',
    subfield: 'platform-sutra-sudden-gradual',
    definition:
      'The sophisticated contemplative philosophy of Yuquan Shenxiu (606?–706), revered at Empress Wu Zetian’s court, which interpreted traditional Buddhist rituals, precepts, and sūtras interiorly as *guanxin* ("contemplating mind").',
    intuitiveAnalogy:
      'Translating an entire physical temple—incense, bells, bathing, lamps—into an interior architecture of alert mindfulness.',
    mechanism:
      'In the Dunhuang treatise *Guanxin lun* (once attributed to Bodhidharma, now identified as Shenxiu’s), Shenxiu teaches that mind is the root of all dharmas and asks students to maintain constant watchful awareness over the arising of the Three Poisons—using "polishing the bright mirror" and "guarding mind" (*shouxin*) as clear pedagogical allegories.',
    nuanceAndEdgeCases:
      'Far from being a dull, unawakened "gradualist" foil as portrayed in the *Platform Sūtra*, Dunhuang Northern texts (*Wu fangbian*) reveal Shenxiu also taught sudden non-dual transcendence of body and mind (*li nian*) and was honored by Tang emperors as "Lord of the Dharma in the Two Capitals."',
    argueAndTeachPlaybook:
      'Rehabilitate Shenxiu from his literary caricature: distinguish the *historical* Shenxiu (sophisticated interior allegorist) from the *rhetorical* "Shenxiu" created by Southern polemics to showcase Huineng.',
    linkedConceptIds: ['sudden-vs-gradual', 'shenhui-huatai-polemic', 'east-mountain-shouxin'],
    linkedSuiteIds: ['early-buddhist-praxis'],
    primarySource: 'Shenxiu, Guanxin lun (T2833); Wu fangbian (Five Expedient Means); McRae, The Northern School',
    recallAnchor: 'Historical Shenxiu (*Guanxin lun*) = master of contemplative allegory, NOT a simplistic gradualist strawman.',
  },
  {
    id: 'dinghui-dengchi',
    name: 'Dinghui Dengchi (Non-Duality of Samādhi & Prajñā)',
    tier: 'Intermediate',
    subfield: 'platform-sutra-sudden-gradual',
    definition:
      'Huineng’s structural thesis in the *Platform Sūtra* that *ding* (*samādhi*, calm concentration) and *hui* (*prajñā*, liberating wisdom) are identical in essence and mutually inseparable in operation.',
    intuitiveAnalogy:
      'A lit lamp and its light: you do not light a lamp today and wait till next Tuesday for brightness to arrive.',
    mechanism:
      'Using the substance–function (*ti–yong*) paradigm, *ding* is the substance of *hui*, and *hui* is the function of *ding*. When *ding* is mistakenly pursued first without *hui*, the practitioner falls into dull, quietistic stagnation; when *hui* is claimed without *ding*, intellect spins out arrogant concepts. True *yixing sanmei* ("one-practice samādhi") is maintaining a "straightforward mind" (*zhixin*) in all movement and stillness.',
    nuanceAndEdgeCases:
      'Huineng explicitly redefines *yixing sanmei* away from fixed sitting (*changzuo budong*) toward uninterrupted non-abiding across walking, standing, sitting, and lying down.',
    argueAndTeachPlaybook:
      'Connect Huineng’s *dinghui dengchi* straight forward to Chinul’s *chŏnghye ssangsu* (500 years later in Korea): the lamp-and-light model is East Asian Chan’s enduring check against both dull meditation and dry intellect.',
    linkedConceptIds: ['platform-sutra-wunian', 'chinul-jonghye-ssangsu'],
    linkedSuiteIds: ['early-buddhist-praxis', 'chinese-buddhist-schools'],
    primarySource: 'Liuzu tanjing §§13–15 (Dunhuang S.5475)',
    recallAnchor: '*Dinghui dengchi*: *Ding* (lamp) = *ti*; *Hui* (light) = *yong*; simultaneous, never sequential.',
  },
  {
    id: 'shenhui-huatai-polemic',
    name: 'Shenhui’s 732 CE Huatai Polemic & Southern Orthodoxy',
    tier: 'Advanced',
    subfield: 'platform-sutra-sudden-gradual',
    definition:
      'The historic 732 CE campaign by Heze Shenhui (684–758) at Huatai, which weaponized the "Sudden Southern vs. Gradual Northern" dichotomy to overthrow Puji’s dominant Northern establishment and canonize Huineng.',
    intuitiveAnalogy:
      'An insurgent political-theological manifesto that successfully redefined an entire tradition’s founding fathers retroactively.',
    mechanism:
      'In *Puti Damo nanzong ding shifei lun*, Shenhui accused Shenxiu’s heir Puji of stealing the Dharma-lineage, claimed Bodhidharma’s robe passed secretly from Hongren solely to Huineng as Sixth Patriarch, and argued that Northern *kanxin* ("viewing mind") traps practitioners in dualistic subject–object gradualism whereas Huineng’s *dunwu* realizes non-duality directly (*lingzhi*).',
    nuanceAndEdgeCases:
      'Ironically, later Hongzhou Chan masters eclipsed Shenhui’s own Heze lineage (even though Shenhui’s fundraising during the An Lushan rebellion saved the Tang court and won Huineng official imperial recognition in 796 CE)—leaving Zongmi as Heze’s last great champion.',
    argueAndTeachPlaybook:
      'Highlight the paradox: Shenhui won the *lineage war* for Huineng and the *sudden* slogan, yet lost the *institutional war* to Mazu’s Hongzhou lineage, which absorbed Huineng while mocking Shenhui as a "mere intellectual master" (*zhijie zongshi*).',
    linkedConceptIds: ['sudden-vs-gradual', 'dunhuang-platform-philology', 'zongmi-chan-typology'],
    linkedSuiteIds: ['councils-and-canonization'],
    primarySource: 'Heze Shenhui, Puti Damo nanzong ding shifei lun (P.3047); Hu Shih (1930); John McRae (2003)',
    recallAnchor: 'Shenhui (732 CE Huatai) invented the sharp North/Gradual vs. South/Sudden binary and crowned Huineng.',
  },
  {
    id: 'zongmi-chan-typology',
    name: 'Guifeng Zongmi’s Chan Chart & Dunwu Jianxiu Typology',
    tier: 'Expert',
    subfield: 'platform-sutra-sudden-gradual',
    definition:
      'Tang master Guifeng Zongmi’s systematic meta-philosophy mapping all rival Chan schools against Mahāyāna ontology (*Tathāgatagarbha*, *Prajñāpāramitā*, *Yogācāra*) and defending *dunwu jianxiu* ("Sudden Awakening, Gradual Cultivation").',
    intuitiveAnalogy:
      'An architectural blueprint placing rival Tang Chan houses on one coherent map—praising each house’s strength while diagnosing its blind spot.',
    mechanism:
      'Zongmi’s *Chan yuan zhuquanji duxu* and *Chan Chart* classify Chan into three ontological types: (1) Eliminating delusion to cultivate mind (Northern Chan—prone to dualistic gradualism); (2) Utterly without support (*minjue wuji*—Niutou/Oxhead school, rooted in Madhyamaka emptiness yet missing positive luminous awareness); and (3) Direct revelation of mind-nature (Hongzhou and Heze—where Hongzhou identifies all karma-tainted functions with Buddha-nature, whereas Heze distinguishes empty luminous *lingzhi* so ethical cultivation remains sharp).',
    nuanceAndEdgeCases:
      'Modern historians recognize Zongmi’s brilliance as an analytical taxonomist, while noting his partisan bias favoring his own Heze Shenhui lineage over Mazu’s surging Hongzhou school.',
    argueAndTeachPlaybook:
      'Teach Zongmi’s 3-fold ontological typology as the missing bridge between Indian Buddhist philosophy (Yogācāra/Madhyamaka/Garbha) and Tang Chan—and point out how Chinul imported Zongmi’s *dunwu jianxiu* straight into Korea.',
    linkedConceptIds: ['sudden-vs-gradual', 'hongzhou-ordinary-mind', 'chinul-tono-chomsu'],
    linkedSuiteIds: ['chinese-buddhist-schools', 'tathagatagarbha-synthesis'],
    primarySource: 'Guifeng Zongmi, Chan yuan zhuquanji duxu (T2015) & Chan Chart (Z1577); Peter Gregory, Tsung-mi (1991)',
    recallAnchor: 'Zongmi’s 3 Chan types: Northern (purge stains), Niutou (Madhyamaka emptiness), Hongzhou vs. Heze (*lingzhi*).',
  },
  {
    id: 'dunhuang-platform-philology',
    name: 'Dunhuang Platform Sūtra vs. Later Recensions',
    tier: 'Expert',
    subfield: 'platform-sutra-sudden-gradual',
    definition:
      'The textual criticism comparing the eighth/ninth-century Dunhuang manuscripts (esp. Stein 5475) of the *Platform Sūtra* with expanded Song and Yuan recensions (Huixin 967, Qisong 1056, Zongbao 1291 T2008).',
    intuitiveAnalogy:
      'Comparing an early quarto script of a Shakespeare play to a heavily expanded Restoration production packed with added scenes and sharpened punchlines.',
    mechanism:
      'Stein 5475 (~12,000 characters) reveals an early compilation closely tied to Shenhui’s Southern circle (with Huineng’s verse featuring *foxing chang qingjing* alongside variant stanzas). Over five centuries, editors expanded the text to ~20,000+ characters (Zongbao), adding the famous "originally not a single thing" (*benlai wu yiwu*) exclusivity, "the wind and flag vs. your mind moving" encounter, and Dharma-transmission encounters with Mazu-era successors.',
    nuanceAndEdgeCases:
      'Recognizing the *Platform Sūtra* as a composite, evolving scripture does not diminish its philosophical authority; it clarifies *why* the text harmonizes early Shenhui themes with later Tang–Song encounter motifs.',
    argueAndTeachPlaybook:
      'Whenever someone cites the "flag and wind" episode or *benlai wu yiwu* as Huineng’s literal 677 CE words, gently test them with the Dunhuang S.5475 vs. Zongbao T2008 stratification.',
    linkedConceptIds: ['platform-sutra-wunian', 'shenhui-huatai-polemic'],
    linkedSuiteIds: ['councils-and-canonization'],
    primarySource: 'Dunhuang MS Stein 5475; Philip Yampolsky, The Platform Sutra of the Sixth Patriarch (1967)',
    recallAnchor: 'Dunhuang S.5475 (~12k chars, *foxing chang qingjing*) vs. 1291 Zongbao (~20k+ chars, *benlai wu yiwu*).',
  },

  // Subfield 3: hongzhou-iconoclasm (6)
  {
    id: 'mazu-feixin-feifo',
    name: 'Mazu’s Dialectical Pivot: "Neither Mind Nor Buddha" (Feixin Feifo)',
    tier: 'Advanced',
    subfield: 'hongzhou-iconoclasm',
    definition:
      'Mazu Daoyi’s deliberate second-stage negation (*feixin feifo* 非心非佛) neutralizing students who turned his earlier slogan "This very mind is Buddha" (*jixin jifo*) into a static metaphysical possession.',
    intuitiveAnalogy:
      'Pulling away a crutch once the broken leg has healed—or telling a child crying for gold that the "yellow leaves" you handed them aren’t gold after all.',
    mechanism:
      'In *Wumenguan* Case 30 and Case 33, Mazu answers one monk with *jixin jifo* and later answers another with *feixin feifo* (and in a third encounter, "It is neither mind, nor Buddha, nor a thing"). This dialectical oscillation proves Hongzhou statements are context-relative therapeutic antidotes (*duizhi*), never propositions meant to be memorized like Abhidharma axioms.',
    nuanceAndEdgeCases:
      'When Damei Fachang heard Mazu had switched to *feixin feifo*, Damei replied "Let the old fellow say what he likes; I just keep to *jixin jifo*"—and Mazu approved Damei’s unshakeable ripeness ("The plum is ripe!"), showing freedom from verbal consistency.',
    argueAndTeachPlaybook:
      'Put Case 30 (*jixin jifo*) and Case 33 (*feixin feifo*) side-by-side: they form the cleanest masterclass in Chan’s non-dogmatic pedagogy.',
    linkedConceptIds: ['hongzhou-ordinary-mind', 'huangbo-one-mind-wuxin'],
    linkedSuiteIds: ['nagarjuna-madhyamaka'],
    primarySource: 'Wumenguan Cases 30 & 33; Jingde Chuandeng lu ch. 6–7',
    recallAnchor: 'Mazu: *Jixin jifo* stops external seeking; *Feixin feifo* smashes attachment to "Mind."',
  },
  {
    id: 'baizhang-qinggui-work',
    name: 'Baizhang’s Monastic Work Ethos & Song Qinggui Historiography',
    tier: 'Intermediate',
    subfield: 'hongzhou-iconoclasm',
    definition:
      'The Tang–Song Chan synthesis of manual agricultural labor and communal discipline epitomized by Baizhang Huaihai’s motto "A day without work is a day without food" (*yiri buzuo, yiri bushi*) and the later *Pure Rules* (*qinggui*) codes.',
    intuitiveAnalogy:
      'Pulling weeds in the temple garden is not a chore before or after meditation—it *is* the monastic hall in motion.',
    mechanism:
      'Unlike Indian Vinaya prohibitions against monks digging soil or farming, Chinese Chan embraced *puqing* (universal communal labor) as embodied *pingchangxin* and economic self-reliance. Later Song/Yuan texts (*Chanyuan qinggui* 1103; *Chixiu Baizhang qinggui* 1338) credited Baizhang with founding an autonomous Chan monastery system completely independent of Vinaya houses.',
    nuanceAndEdgeCases:
      'Modern historians (Foulk, Yifa) proved that no full Tang *Baizhang qinggui* existed—only a short *Chanmen guishi* appended to Song biographies—and Tang Chan monks actually resided in standard Vinaya institutions; yet Baizhang’s work-as-praxis ideal transformed East Asian monasticism.',
    argueAndTeachPlaybook:
      'Distinguish two truths: historically, *qinggui* codes were Song–Yuan institutional creations; philosophically, Baizhang’s "a day without work, a day without food" authentically anchored Chan in bodily labor.',
    linkedConceptIds: ['hongzhou-ordinary-mind', 'baizhang-wild-fox'],
    linkedSuiteIds: ['councils-and-canonization'],
    primarySource: 'Chanmen guishi (Chuandeng lu ch. 6); Chanyuan qinggui (1103); T. Griffith Foulk (1993)',
    recallAnchor: 'Baizhang = "No work, no food" (*puqing* work-praxis), while full *qinggui* codes are Song–Yuan retrojections.',
  },
  {
    id: 'baizhang-wild-fox',
    name: 'Baizhang’s Wild Fox Kōan (Buluo vs. Bumei Yinguo)',
    tier: 'Advanced',
    subfield: 'hongzhou-iconoclasm',
    definition:
      'The pivotal Chan ethical-ontological kōan (*Wumenguan* Case 2) distinguishing false antinomian immunity (*buluo yinguo*, "not falling into causality") from authentic non-dual lucidity (*bumei yinguo*, "not blind to causality").',
    intuitiveAnalogy:
      'Gravity doesn’t disappear when you understand aerodynamics—a pilot does not "fall outside" gravity (*buluo*), they navigate *without blindness* to it (*bumei*).',
    mechanism:
      'A former abbot answered a student "Does a person of great cultivation still fall into causality?" with *buluo yinguo* ("does not fall into causality") and suffered 500 rebirths as a wild fox. Appearing as an old man to Baizhang, he asked the same question; Baizhang shifted one character to *bumei yinguo* ("is not blind/obscured to causality"), freeing the fox instantly.',
    nuanceAndEdgeCases:
      'Wumen’s verse famously pushes even further—"*Not falling, not obscuring*—two faces of one die!"—meaning once moral accountability (*bumei*) is firmly established, neither *buluo* nor *bumei* should become a conceptual trap.',
    argueAndTeachPlaybook:
      'Deploy Baizhang’s Wild Fox as your #1 weapon against "Zen antinomianism" (the claim that awakened masters stand above karma and morality).',
    linkedConceptIds: ['baizhang-qinggui-work', 'hongzhou-ordinary-mind', 'dogen-shusho-itto'],
    linkedSuiteIds: ['early-buddhist-praxis', 'nagarjuna-madhyamaka'],
    primarySource: 'Wumenguan Case 2; Dōgen, Shōbōgenzō "Daishugyō" & "Jinshin inga"',
    recallAnchor: '*Buluo yinguo* (exempt from karma) = 500 fox lives; *Bumei yinguo* (transparent to karma) = liberation.',
  },
  {
    id: 'huangbo-one-mind-wuxin',
    name: 'Huangbo’s One Mind (Yixin) & No-Mind (Wuxin)',
    tier: 'Intermediate',
    subfield: 'hongzhou-iconoclasm',
    definition:
      'Huangbo Xiyun’s radical Hongzhou synthesis (*Chuanxin fayao* & *Wanling lu*) identifying all Buddhas and sentient beings with the undivided One Mind (*yixin*), realized solely through *wuxin* ("no-mind" / cessation of conceptual objectification).',
    intuitiveAnalogy:
      'All waves, foam, and spray are nothing other than the single ocean (*yixin*)—and *wuxin* is simply stopping the wave from trying to hunt for water outside itself.',
    mechanism:
      'Influenced by *Awakening of Faith* yet stripping away all scholastic stages, Huangbo insists that every conceptual distinction (pure/defiled, seeker/Buddha, graduated path/fruition) fabricates illusory duality. Practicing *wuxin* means *wangyuan* ("forgetting conceptual conditions")—dropping deliberate grasping/rejecting—while explicitly rejecting dull "wood and stone" stupor.',
    nuanceAndEdgeCases:
      'Recorded by his lay Confucian disciple Pei Xiu, Huangbo’s texts bridge high Tang encounter radicalism (*Linji* was his Dharma heir!) with remarkably lucid, accessible philosophical prose.',
    argueAndTeachPlaybook:
      'Show how Huangbo sits at the exact hinge between Mazu’s Hongzhou spontaneity and his own disciple Linji’s explosive iconoclasm.',
    linkedConceptIds: ['hongzhou-ordinary-mind', 'platform-sutra-wunian', 'linji-true-person-no-rank'],
    linkedSuiteIds: ['tathagatagarbha-synthesis', 'yogacara-cittamatra'],
    primarySource: 'Huangbo Xiyun, Chuanxin fayao & Wanling lu (T2012A/B, compiled by Pei Xiu)',
    recallAnchor: 'Huangbo: *Yixin* (One Mind) cannot be sought by *neng-suo* thinking; realized via *wuxin* (*wangyuan*).',
  },
  {
    id: 'zhaozhou-mu-cypress',
    name: 'Zhaozhou’s "Wu/Mu", Cypress Tree & Everyday Encounter Dialogue',
    tier: 'Basic',
    subfield: 'hongzhou-iconoclasm',
    definition:
      'Zhaozhou Congshen’s (778–897) terse, razor-sharp encounter dialogues (*jiyuan wenda*)—"Does a dog have Buddha-nature?" / "Wu!"; "Why did Bodhidharma come from the West?" / "The cypress tree in the courtyard"; "Wash your bowl"—that became the core curriculum of Song *kōan* training.',
    intuitiveAnalogy:
      'Walking into a hall expecting grand metaphysical fireworks and having someone hand you a warm cup of tea: the ordinary *is* the miraculous answer.',
    mechanism:
      'Studying under Nanquan Puyuan (who famously taught "Ordinary mind is the Way"), Zhaozhou rarely shouted or struck students; instead, his "lips-and-tongue Zen" (*chunjiao chan*) used deceptive simplicity—like telling both a newcomer and a veteran "Have a cup of tea!" or replying "Wu" to a textbook *Nirvāṇa Sūtra* question—to derail speculative habit on the spot.',
    nuanceAndEdgeCases:
      'In his full recorded sayings (*Zhaozhou lu*), Zhaozhou actually answers *both* "Does a dog have Buddha-nature?" with "No (*wu*)" in one encounter and "Yes (*you*)" ("Why? Because he has karmic consciousness!") in another—proving his "Wu" was targeted situational therapy, never a literal denial of Buddha-nature.',
    argueAndTeachPlaybook:
      'Always reveal the double-version of Zhaozhou’s dog kōan ("Wu" in one dialogue, "You" in the next)! Nothing breaks literalist misconceptions faster.',
    linkedConceptIds: ['kanhua-huatou-great-doubt', 'hongzhou-ordinary-mind'],
    linkedSuiteIds: ['tathagatagarbha-synthesis'],
    primarySource: 'Zhaozhou lu (Xuzangjing 118); Wumenguan Cases 1, 7, 11, 19, 37',
    recallAnchor: 'Zhaozhou answered "Wu" AND "You" to the dog question—proving *jiyuan wenda* is situational therapy.',
  },
  {
    id: 'yunmen-three-phrases',
    name: 'Yunmen’s Three Phrases (Sanju) & One-Word Barriers',
    tier: 'Advanced',
    subfield: 'hongzhou-iconoclasm',
    definition:
      'Five Dynasties master Yunmen Wenyan’s (864–949) compressed shock-pedagogy—famed for single-word answers (*yizi guan*, "One-Word Barriers"), "Every day is a good day," and "A dried shit-stick!"—codified into the Three Phrases (*Yunmen sanju*).',
    intuitiveAnalogy:
      'Compressing an entire encyclopedic treatise into a single lightning bolt of one syllable that knocks off every conceptual hat at once.',
    mechanism:
      'Yunmen’s three analytical phases move seamlessly from (1) *hangai qiankun* (encompassing heaven and earth—all phenomena equal as Buddha-totality), to (2) *jieduan zhongliu* (cutting off all streams—severing every conceptual dependency, as in "dried shit-stick" *ganshijue*), to (3) *suibo zhulang* (riding the waves—compassionately meeting students right inside ordinary convention).',
    nuanceAndEdgeCases:
      'Yunmen’s *yizi guan* ("pass," "yes," "exposed," "sword") directly bridged Tang spontaneous speech and Song *huatou* condensation; Xuedou Chongxian (a Yunmen heir!) later compiled the 100 core verses of the *Blue Cliff Record*.',
    argueAndTeachPlaybook:
      'Show how "What is Buddha? A dried shit-stick" (*Wumenguan* Case 21) is not vulgar disrespect toward the Buddha, but *jieduan zhongliu*—shattering sacred-vs.-profane clinging in one breath.',
    linkedConceptIds: ['song-yulu-gongan-anthologies', 'linji-wushi-killing-buddha'],
    linkedSuiteIds: ['prajnaparamita-mahayana'],
    primarySource: 'Yunmen Kuangzhen chanshi guanglu (T1988); Wumenguan Case 21',
    recallAnchor: 'Yunmen’s *Sanju*: encompass all, cut off all streams ("dried shit-stick"), ride the waves.',
  },

  // Subfield 4: linji-caodong-polarity (5)
  {
    id: 'linji-siliujian-four-considerations',
    name: 'Linji’s Four Considerations (Siliujian: Person & Environment)',
    tier: 'Expert',
    subfield: 'linji-caodong-polarity',
    definition:
      'Linji Yixuan’s precision diagnostic grid (*siliujian* 四料簡) pairing subjective ego-clinging (*ren*, person) and objective phenomenal fixation (*jing*, environment) across four strategic negations and affirmations.',
    intuitiveAnalogy:
      'Like a master physician adjusting medicine to whether the patient is poisoned by self-obsession, world-obsession, both, or neither.',
    mechanism:
      'Linji applies four calibrated moves: (1) *Duoren bu duojing* (snatching person, leaving environment — dissolving the student’s egoic seeker while leaving phenomena intact); (2) *Duojing bu duoren* (snatching environment, leaving person — negating external objects/dharma-anchors while affirming true subjectivity); (3) *Renjing juduo* (snatching both — total emptiness where neither self nor world stands); (4) *Renjing jubuduo* (snatching neither — mature awakened play where self and world interpenetrate harmoniously).',
    nuanceAndEdgeCases:
      'Notice the structural parallel to Nāgārjuna’s *catuṣkoṭi* and Tiantai/Huayan dialectics: Linji isn’t screaming randomly—he operates an explicit four-quadrant epistemology.',
    argueAndTeachPlaybook:
      'Map *siliujian* as a 2×2 matrix (`Person: Strip / Keep` × `Environment: Strip / Keep`) to prove Linji had one of Tang Buddhism’s sharpest logical architectures.',
    linkedConceptIds: ['linji-true-person-no-rank', 'linji-four-shouts-sibinzhu'],
    linkedSuiteIds: ['nagarjuna-madhyamaka'],
    primarySource: 'Linji lu (T1985, §1); Ruth Fuller Sasaki (tr.), The Record of Linji (2009)',
    recallAnchor: '*Siliujian* = 4 combinations of keeping/snatching *ren* (subject) and *jing* (object).',
  },
  {
    id: 'linji-four-shouts-sibinzhu',
    name: 'Linji’s Four Shouts (Sihe) & Four Guest–Host Relations (Sibinzhu)',
    tier: 'Advanced',
    subfield: 'linji-caodong-polarity',
    definition:
      'Linji’s twin performance taxonomies: the Four Shouts (*sihe* 四喝) diagnosing how a *katsu* exclamation functions, and the Four Guest–Host (*sibinzhu* 四賓主) exchanges assessing authenticity between master and student.',
    intuitiveAnalogy:
      'Two fencing manuals: one explaining four distinct sword strikes (*sihe*), the other judging which fencer actually holds the center of the ring (*sibinzhu*).',
    mechanism:
      'The Four Shouts function as: (1) Vajra King’s sword (cutting delusion), (2) crouching golden-haired lion (stunning pride), (3) probe pole/bait-grass (testing depth), and (4) a shout that does not act as a shout (transcending method). *Sibinzhu* diagnoses encounters into: Guest sees Host (unawakened student testing master), Host sees Guest (master testing student), Host sees Host (two realized masters sparring), and Guest sees Guest (two deluded pretenders trading slogans).',
    nuanceAndEdgeCases:
      'In *sibinzhu*, "Guest" and "Host" are fluid relational roles, not permanent ranks: an alert student can temporarily act as Host and expose a complacent master.',
    argueAndTeachPlaybook:
      'Use "Guest sees Guest" (*bin kan bin*) to critique superficial Zen banter where two people trade paradoxical clichés while neither actually understands.',
    linkedConceptIds: ['linji-siliujian-four-considerations', 'linji-true-person-no-rank'],
    linkedSuiteIds: ['pramana-epistemology'],
    primarySource: 'Linji lu (T1985, §§12, 45)',
    recallAnchor: '*Sihe* = 4 diagnostic shouts; *Sibinzhu* = 4 combinations of authentic (*Host*) vs. deluded (*Guest*).',
  },
  {
    id: 'linji-wushi-killing-buddha',
    name: 'Linji’s Wushi ("Nothing to Do") & Iconoclastic Sovereignty',
    tier: 'Intermediate',
    subfield: 'linji-caodong-polarity',
    definition:
      'Linji’s call to sovereign inner autonomy (*zuozhu*, "be master wherever you stand"), anchored in *wushi* ("nothing to do / free of artificial seeking") and the shock imperative to "kill the Buddha and Patriarchs" whenever they appear as external idols.',
    intuitiveAnalogy:
      'A traveler who stops asking passersby for directions home the instant they realize they are already standing inside their own house.',
    mechanism:
      'Linji diagnoses suffering as *qiuxin*—restless chasing after external Buddhas, sūtra-merits, or masters’ approval. Becoming a *wushi ren* ("person with nothing to do") means ceasing spiritual consumerism so ordinary life ("dressing, eating, pissing, shitting") manifests uncontrived Dharma. Killing Buddha, Patriarchs, Arhats, and parents symbolizes slashing every internal dependency.',
    nuanceAndEdgeCases:
      'Never read "kill the Buddha" or *wushi* as rejecting monastic discipline: Linji trained rigorously for years under Huangbo and Dayu, and spent his life guiding a strict monastic community in Zhenzhou.',
    argueAndTeachPlaybook:
      'Pair *wushi* ("nothing artificial to manufacture") with "be master wherever you stand" (*suichu zuozhu*): passive laziness fails both tests, because sovereign presence demands complete un-clinging.',
    linkedConceptIds: ['linji-true-person-no-rank', 'huangbo-one-mind-wuxin'],
    linkedSuiteIds: ['early-buddhist-praxis'],
    primarySource: 'Linji lu (T1985, §§10, 18)',
    recallAnchor: '*Wushi* + "kill the Buddha" = radical inner autonomy free of external idol-seeking.',
  },
  {
    id: 'shitou-cantongqi',
    name: 'Shitou Xiqian’s Cantongqi (Harmony of Difference and Sameness)',
    tier: 'Advanced',
    subfield: 'linji-caodong-polarity',
    definition:
      'Eighth-century master Shitou Xiqian’s foundational verse treatise (*Cantongqi* 參同契), articulating the mutual interpenetration of universal sameness (*tong* / "darkness") and phenomenal difference (*yi* / "light") as the philosophical matrix of the Caodong tradition.',
    intuitiveAnalogy:
      'Like front foot and back foot in walking, or elements inside a single box and lid: two distinct realities that only function together.',
    mechanism:
      'Drawing from Sengzhao and Huayan non-duality, Shitou writes that the mind of the great sage of India "is intimately transmitted from west to east," where phenomenal gates (eyes, ears, forms, sounds) and the fundamental source interact seamlessly: "Right within light there is darkness—do not meet it as darkness; right within darkness there is light—do not look at it as light."',
    nuanceAndEdgeCases:
      'Though sharing its title *Cantongqi* with Wei Boyang’s famous Han Daoist alchemical classic, Shitou’s poem is thoroughly Buddhist (*Prajñāpāramitā* + Huayan *li–shi* interpenetration), using Daoist resonance strictly for Chinese literary elegance.',
    argueAndTeachPlaybook:
      'Trace the lineage line: Shitou (*Cantongqi*) → Dongshan (*Baojing sanmei* & Five Ranks) → Hongzhi (*Mozhao*) → Dōgen (*Shōbōgenzō*). That single lineage explains Sōtō Zen’s philosophical DNA.',
    linkedConceptIds: ['dongshan-five-ranks', 'baojing-sanmei-suchness'],
    linkedSuiteIds: ['chinese-buddhist-schools', 'nagarjuna-madhyamaka'],
    primarySource: 'Shitou Xiqian, Cantongqi (Jingde Chuandeng lu ch. 30)',
    recallAnchor: '*Cantongqi* = Difference (light) & Sameness (darkness) interpenetrating like front/back foot in walking.',
  },
  {
    id: 'baojing-sanmei-suchness',
    name: 'Baojing Sanmei (Jewel Mirror Samādhi) & Caoshan’s Lord–Vassal',
    tier: 'Expert',
    subfield: 'linji-caodong-polarity',
    definition:
      'The Caodong doctrinal chant attributed to Dongshan Liangjie (*Baojing sanmei* 寶鏡三昧), further articulated by his heir Caoshan Benji via *jun-chen* ("Lord and Vassal") metaphors for *zheng* (Absolute) and *pian* (Relative).',
    intuitiveAnalogy:
      'Snow piled in a silver bowl or a white heron standing in moonlight: same luminous color, yet you still discern snow from bowl and heron from moon.',
    mechanism:
      '*Baojing sanmei* explores *tathatā* (Suchness) as a "jewel mirror" reflecting myriad forms without distortion: "You are not it, yet it actually is you." Combining the *Book of Changes* (*Yijing* *li* hexagram of overlapping lines) with Buddhist emptiness, Dongshan and Caoshan map how Lord (*zheng*) and Vassal (*pian*) turn toward and empower each other across the Five Ranks without collapsing hierarchy into flat monism or dualism.',
    nuanceAndEdgeCases:
      'Historically, *Baojing sanmei* and the Five Ranks were later adopted even into **Rinzai** kōan training by Hakuin Ekaku (*Keisō dokuzui*), proving that Five Ranks dialectics transcended sectarian walls.',
    argueAndTeachPlaybook:
      'Show how "You are not it, yet it actually is you" (*qu fei qu, qu zheng shi ru*) neatly escapes both eternalist identity ("my ego is God") and dualistic alienation ("truth is totally separate from me").',
    linkedConceptIds: ['dongshan-five-ranks', 'shitou-cantongqi', 'hakuin-koan-taigi-gogo'],
    linkedSuiteIds: ['chinese-buddhist-schools'],
    primarySource: 'Baojing sanmei (T1986B); Caoshan Benji chanshi yulu (T1987)',
    recallAnchor: '*Baojing sanmei*: "You are not it, yet it is you" — snow in silver bowl / *jun-chen* polarity.',
  },

  // Subfield 5: song-kanhua-mozhao (5)
  {
    id: 'mozhao-silent-illumination',
    name: 'Hongzhi’s Mozhao (Silent Illumination) & Luminous Serenity',
    tier: 'Intermediate',
    subfield: 'song-kanhua-mozhao',
    definition:
      'Northern/Southern Song Caodong master Hongzhi Zhengjue’s contemplative method (*mozhao* 默照), uniting conceptual non-proliferation (*mo*, silence) with radiant, panoramic, non-dual wakefulness (*zhao*, illumination).',
    intuitiveAnalogy:
      'A vast, windless autumn lake (*mo*, silence) that by its very stillness mirrors the entire sky, geese, and mountains clearly (*zhao*, illumination).',
    mechanism:
      'In *Mozhao ming* ("Inscription on Silent Illumination"), Hongzhi instructs practitioners to rest beneath "the root of the myriad transformations," letting conceptual discriminations fall away without forcefully suppressing awareness. Because stillness (*mo*) and clarity (*zhao*) are co-constitutive, every phenomenon shines unobstructed inside spacious, non-clinging presence—the direct Song antecedent to Dōgen’s *shikantaza*.',
    nuanceAndEdgeCases:
      'Hongzhi explicitly warns against "empty-headed sitting" and dead inactivity: if *zhao* fails, *mo* turns blind; only when *mo* and *zhao* operate seamlessly does compassion spontaneously benefit beings.',
    argueAndTeachPlaybook:
      'Always read *Mozhao ming* firsthand alongside Dahui’s polemics so learners see Hongzhi’s own luminous definition rather than taking his opponent’s caricature at face value.',
    linkedConceptIds: ['dahui-xiechan-critique', 'dogen-shusho-itto'],
    linkedSuiteIds: ['tathagatagarbha-synthesis', 'early-buddhist-praxis'],
    primarySource: 'Hongzhi Zhengjue, Mozhao ming & Hongzhi chanshi guanglu (T2001); Taigen Dan Leighton, Cultivating the Empty Field',
    recallAnchor: 'Hongzhi’s *Mozhao*: *Mo* = non-discursive stillness + *Zhao* = vivid panoramic clarity (NOT dull stupor).',
  },
  {
    id: 'dahui-xiechan-critique',
    name: 'Dahui’s Polemic Against Xiechan ("Heretical Silent Illumination")',
    tier: 'Advanced',
    subfield: 'song-kanhua-mozhao',
    definition:
      'Dahui Zonggao’s fierce twelfth-century campaign attacking *mozhao xiechan* ("heretical silent-illumination Chan") and *kumu chanjia* ("dead-tree Chan"), charging that passive sitting without *huatou* breakthrough induces tranquilized delusion.',
    intuitiveAnalogy:
      'Mistaking a calm, anesthetized coma for a clean bill of health—feeling peaceful simply because you never disturb the sleeping sickness of ignorance.',
    mechanism:
      'Dahui argued that without an explosive awakening (*wu*) triggered by Great Doubt (*dayiqing*), silent meditators merely sit in subtle *avidyā* ("sitting inside a ghost cave under a black mountain"), refusing to confront kōans and flattering literati patrons that nothing further need be achieved. As Morten Schlütter showed, this doctrinal dispute also reflected intense Song competition between Linji and Caodong monasteries for elite scholar-official patronage.',
    nuanceAndEdgeCases:
      'Despite fierce public polemics against *xiechan*, Dahui and Hongzhi maintained deep mutual respect: Hongzhi named Dahui executor of his monastery upon his death in 1157, and Dahui composed a moving eulogy honoring Hongzhi.',
    argueAndTeachPlaybook:
      'Combine philosophical accuracy (distinguishing dull *śamatha* stupor from genuine awakening) with historical nuance (Song literati patronage rivalry + Dahui–Hongzhi personal friendship).',
    linkedConceptIds: ['mozhao-silent-illumination', 'kanhua-huatou-great-doubt'],
    linkedSuiteIds: ['early-buddhist-praxis'],
    primarySource: 'Dahui Pujue chanshi yulu (T1998A); Morten Schlütter, How Zen Became Zen (2008)',
    recallAnchor: 'Dahui attacked *xiechan* (dead-tree quietism without *wu*), yet personally honored Hongzhi.',
  },
  {
    id: 'live-word-vs-dead-word',
    name: 'Live Word (Huoju) vs. Dead Word (Siju) & Rejecting Wenzi Chan',
    tier: 'Intermediate',
    subfield: 'song-kanhua-mozhao',
    definition:
      'The Song Chan hermeneutic dividing living, non-conceptual encounter pointers (*huoju* 活句, "live words") from dead, conceptually dissectible propositions (*siju* 死句, "dead words") and stylized literary play (*wenzi chan* 文字禪).',
    intuitiveAnalogy:
      'A live electrical wire that shocks your conceptual grip loose (*huoju*) vs. a museum diagram explaining voltage safely from behind glass (*siju*).',
    mechanism:
      'Originated by Yuanwu Keqin and systematized by Dahui and Chinul, this distinction diagnoses *how* a student relates to a kōan. Treating Zhaozhou’s "Wu" as a clever metaphor or philosophical riddle turns it into a *dead word* (*wenzi chan* / *huayi*); confronting "Wu" where every rational bridge collapses turns it into a *live word* (*huatou* / *hwalgu*).',
    nuanceAndEdgeCases:
      'Ironically, Song masters who condemned *wenzi chan* (literary Chan) were themselves towering poets and prose stylists; what they opposed was not writing well, but using literary cleverness as an ego-shield against existential transformation.',
    argueAndTeachPlaybook:
      'Remind students that *live* vs. *dead* is not a property of ink on a page—the very same sentence can be a *dead word* in an analytical lecture and a *live word* in intense contemplative confrontation.',
    linkedConceptIds: ['kanhua-huatou-great-doubt', 'chinul-kanhwa-conversion'],
    linkedSuiteIds: ['pramana-epistemology'],
    primarySource: 'Yuanwu Keqin, Biyan lu; Dahui yulu; Chinul, Kanhwa gyŏrŭi-ron',
    recallAnchor: '*Huoju* (live word) breaks conceptual grasping; *Siju* (dead word) feeds literary/intellectual analysis.',
  },
  {
    id: 'song-yulu-gongan-anthologies',
    name: 'Song Yulu & Gōng’an Canonization (Chuandeng Lu, Biyan Lu, Wumenguan, Congrong Lu)',
    tier: 'Advanced',
    subfield: 'song-kanhua-mozhao',
    definition:
      'The Song-dynasty literary revolution that transformed Tang oral traditions into monumental printed "lamp histories" (*denglu*), recorded sayings (*yulu*), and commented kōan anthologies (*gōng’an* collections).',
    intuitiveAnalogy:
      'Turning raw jazz improvisations of the Tang era into heavily annotated conservatory scores studied across China, Korea, and Japan.',
    mechanism:
      'Starting with *Zutang ji* (952) and imperial *Jingde Chuandeng lu* (1004, Daoyuan), Song editors created a shared sacred canon of 1,700+ encounter dialogues. Xuedou and Yuanwu’s *Biyan lu* (1125) and Hongzhi and Wansong’s *Congrong lu* (1224) layered multi-voice pointers, cases, capping phrases (*zhuoyu*), and prose critiques; Wumen Huikai’s *Wumenguan* (1228) pared 48 cases down to piercing, tight *kanhua* barriers.',
    nuanceAndEdgeCases:
      'Historians (Yanagida Seizan, John McRae, Mario Poceski) show that vernacular Tang dialogue styles in *yulu* were significantly edited and standardized during the Five Dynasties and Song, blending historical memory with pedagogical fiction.',
    argueAndTeachPlaybook:
      'Know the Big Four Song texts cleanly by date and school: *Jingde Chuandeng lu* (1004, imperial lamp history), *Biyan lu* (1125, Linji/Yunmen), *Congrong lu* (1224, Caodong), and *Wumenguan* (1228, tight *kanhua* 48 cases).',
    linkedConceptIds: ['kanhua-huatou-great-doubt', 'live-word-vs-dead-word'],
    linkedSuiteIds: ['councils-and-canonization'],
    primarySource: 'Jingde Chuandeng lu (T2076); Biyan lu (T2003); Congrong lu (T2004); Wumenguan (T2005)',
    recallAnchor: '1004 *Chuandeng lu* → 1125 *Biyan lu* → 1224 *Congrong lu* (Caodong) → 1228 *Wumenguan* (48 cases).',
  },
  {
    id: 'three-essentials-of-huatou',
    name: 'Three Essentials of Huatou Practice (Great Faith, Great Doubt, Great Determination)',
    tier: 'Advanced',
    subfield: 'song-kanhua-mozhao',
    definition:
      'The mature East Asian *kanhua* affective-cognitive triad—Great Faith (*daxin*), Great Doubt (*dayi*), and Great Determination (*dafen*)—required to drive *huatou* inquiry to breakthrough.',
    intuitiveAnalogy:
      'A pressure cooker: Faith is the sealed pot, Determination is the fire beneath, and Great Doubt is the rising steam that blasts open the lid of conceptual ego.',
    mechanism:
      'Systematized across late Song, Ming (Hanshan Deqing / Boshan), Korean *Seon*, and Hakuin’s Rinzai: (1) Great Faith trusts unequivocally that one’s own mind is intrinsically Buddha; (2) Great Doubt refuses every cheap conceptual substitute for direct verification; (3) Great Determination brings relentless urgency ("like a mouse trapped inside an ox-horn") so practice never slackens.',
    nuanceAndEdgeCases:
      'If Great Doubt lacks Great Faith, it degenerates into depressive cynicism; if Great Faith lacks Great Doubt, it ossifies into smug dogmatism; if both lack Great Determination, practice remains leisurely daydreaming.',
    argueAndTeachPlaybook:
      'Teach the Three Essentials as an interconnected equilibrium: Faith prevents nihilism, Doubt prevents dogmatism, Determination prevents complacency.',
    linkedConceptIds: ['kanhua-huatou-great-doubt', 'hakuin-koan-taigi-gogo'],
    linkedSuiteIds: ['early-buddhist-praxis'],
    primarySource: 'Boshan Yuanlai, Chan Alert; Hakuin, Orategama; Master Sheng Yen, Shattering the Great Doubt',
    recallAnchor: 'Three Essentials: Great Faith (no cynicism) + Great Doubt (no smug concepts) + Great Determination (no slackening).',
  },

  // Subfield 6: korean-seon-chinul (5)
  {
    id: 'chinul-jonghye-ssangsu',
    name: 'Chinul’s Chŏnghye Ssangsu (Concurrent Samādhi & Prajñā)',
    tier: 'Intermediate',
    subfield: 'korean-seon-chinul',
    definition:
      'Bojo Chinul’s foundational Suseon Community reform (*Kwŏnsu Chŏnghye Kyŏlsa-mun*, 1190), restoring strict balanced cultivation of *samādhi* (*chŏng*) and *prajñā* (*hye*) as the twin expressions of True Mind.',
    intuitiveAnalogy:
      'Two wings of a single eagle: stillness without clarity plunges into sleep; clarity without stillness flutters into neurotic distraction.',
    mechanism:
      'Inheriting Huineng’s *dinghui dengchi* and Zongmi’s *xingji* (essence-calm) and *xingzhi* (essence-awareness), Chinul distinguishes two levels: **Relative** *chŏnghye ssangsu* (applying intentional calm against agitation and intentional inquiry against torpor during *chŏmsu* cultivation) and **Self-Nature** *chŏnghye ssangsu* (discovering that True Mind is already naturally empty-yet-radiant).',
    nuanceAndEdgeCases:
      'Chinul deliberately launched the *Chŏnghye Kyŏlsa* ("Samādhi and Prajñā Compact") outside corrupt Goryeo capital politics, pairing meditation with ethical precepts and communal discipline.',
    argueAndTeachPlaybook:
      'Highlight Chinul’s genius distinction between *relative* (therapeutic antidotes against dullness/agitation) and *self-nature* *samādhi–prajñā*: beginners need relative balance first, yet never as a detached goal.',
    linkedConceptIds: ['chinul-tono-chomsu', 'dinghui-dengchi'],
    linkedSuiteIds: ['early-buddhist-praxis'],
    primarySource: 'Chinul, Kwŏnsu Chŏnghye Kyŏlsa-mun & Susim-gyŏl (tr. Robert E. Buswell, Tracing Back the Radiance)',
    recallAnchor: 'Chinul’s *Chŏnghye ssangsu*: Relative balance (cures dullness/agitation) + Self-nature balance (empty-radiant True Mind).',
  },
  {
    id: 'chinul-hwaeom-seon-bridge',
    name: 'Chinul’s Wŏndon Sŏngbul-lon (Hwaeom–Seon Bridge via Li Tongxuan)',
    tier: 'Advanced',
    subfield: 'korean-seon-chinul',
    definition:
      'Chinul’s doctrinal tour de force (*Treatise on the Complete and Sudden Attainment of Buddhahood*), proving that *Hwaeom* (*Huayan*) scripture-study and *Seon* direct awakening converge identically on the *budong zhi* (Immovable Wisdom) of ordinary mind.',
    intuitiveAnalogy:
      'Discovering that the architectural map (*Hwaeom*) and the mountain path (*Seon*) point to the exact same peak already beneath your boots.',
    mechanism:
      'Rather than forcing *Seon* into orthodox Fazang *Huayan* (which emphasized vast causal–fruition stages), Chinul chose Tang layman Li Tongxuan’s *Xin Huayan jing lun*, which taught that at the very first moment of faith (*chuxin*), an ordinary deluded person’s fundamental awareness already *is* the Buddha of Immovable Wisdom. Thus, doctrinal *Gyo* provides authentic initial map-faith (*haeo*), which *Seon* immediately actualizes.',
    nuanceAndEdgeCases:
      'Chinul called this first phase the "Complete and Sudden Faith and Understanding Gate" (*wŏndon sinhae mun*), serving as a doctrinal gateway into *tono chŏmsu*—yet still subordinate at the highest level to the *kanhwa* "Shortcut Gate" (*kyŏngjŏl mun*).',
    argueAndTeachPlaybook:
      'Explain why Chinul’s bridge succeeded where Uicheon’s *Cheontae* unity struggled: Uicheon tried to absorb *Seon* under *Gyo*, whereas Chinul validated *Hwaeom* from inside *Seon*’s sudden-mind paradigm.',
    linkedConceptIds: ['chinul-tono-chomsu', 'chinul-kanhwa-conversion', 'gusan-seonmun-gyo-conflict'],
    linkedSuiteIds: ['chinese-buddhist-schools', 'tathagatagarbha-synthesis'],
    primarySource: 'Chinul, Wŏndon sŏngbul-lon & Hwaŏm-non chŏryo',
    recallAnchor: 'Chinul bridged *Hwaeom* & *Seon* via Li Tongxuan’s "First-Thought = Immovable Wisdom" (*Wŏndon sŏngbul-lon*).',
  },
  {
    id: 'chinul-kanhwa-conversion',
    name: 'Chinul’s Kanhwa Gyŏrŭi-ron: From Haeo to Chŭngo',
    tier: 'Expert',
    subfield: 'korean-seon-chinul',
    definition:
      'Chinul’s late masterwork (*Resolving Doubts About Observing the Hwadu*), integrating Dahui Zonggao’s *kanhwa* method as the supreme "Shortcut Gate" (*kyŏngjŏl mun*) to shatter residual *ŭiji* (conceptual understanding) and transform *haeo* into *chŭngo*.',
    intuitiveAnalogy:
      'Having read the swimming manual so clearly you recognize buoyancy (*haeo*), you still must drop the manual and dive straight into deep water (*hwadu* → *chŭngo*).',
    mechanism:
      'Chinul codifies Dahui’s "ten defects" (conceptual errors when approaching Zhaozhou’s "Wu") and diagnoses the core danger of *tono chŏmsu* + *Hwaeom*: subtle attachment to *ŭiji* ("I intellectually grasp that my mind is empty Buddha-nature"). Contemplating the non-conceptual *hwalgu* ("live word") leaves *ŭiji* nowhere to land, burning out dualistic knowledge-clinging and triggering direct *chŭngo* realization.',
    nuanceAndEdgeCases:
      'Thus Chinul created Korea’s famous **Three Gates** (*samjong mun*) of Seon: (1) *Sŏngjŏk tŭngji mun* (Concurrent Stillness & Awareness / *tono chŏmsu*), (2) *Wŏndon sinhae mun* (*Hwaeom* Complete & Sudden Faith), and (3) *Kyŏngjŏl mun* (*Kanhwa hwadu* Shortcut).',
    argueAndTeachPlaybook:
      'Map Chinul’s Three Gates clearly: (1) *Chŏnghye* balanced cultivation, (2) *Hwaeom* faith-understanding, and (3) *Kanhwa* shortcut—showing how Korean *Seon* unified virtually every major East Asian Chan current.',
    linkedConceptIds: ['chinul-tono-chomsu', 'live-word-vs-dead-word', 'kanhua-huatou-great-doubt'],
    linkedSuiteIds: ['pramana-epistemology'],
    primarySource: 'Chinul, Kanhwa gyŏrŭi-ron (HPC 4; tr. Buswell, Tracing Back the Radiance)',
    recallAnchor: 'Chinul’s *Kanhwa gyŏrŭi-ron*: *Hwadu* acts as a shortcut (*kyŏngjŏl*) severing *ŭiji* so *haeo* matures into *chŭngo*.',
  },
  {
    id: 'gusan-seonmun-gyo-conflict',
    name: 'Nine Mountains Seon (Gusan Seonmun) & Gyo–Seon Divide',
    tier: 'Basic',
    subfield: 'korean-seon-chinul',
    definition:
      'The nine major regional monastic lineages (*Gusan Seonmun* 九山禪門) established in late Silla and early Goryeo Korea by disciples returning from Tang Chan masters, whose dominance sparked centuries of rivalry with doctrinal *Gyo* (*Hwaeom*, *Beopsang*) schools.',
    intuitiveAnalogy:
      'Nine regional mountain fortresses of direct meditation facing the royal capital’s grand textual academies—neither side trusting the other’s legitimacy.',
    mechanism:
      'Beginning with Doeui (studying under Mazu’s heir Xitang Zhizang), eight of the Nine Mountains traced to Hongzhou Mazu and one (Sumisan) to Shitou’s lineage. Because aristocratic *Gyo* scholars looked down on *Seon* as anti-textual while *Seon* monks scorned *Gyo* as empty scholasticism, Korean Buddhism remained fractured until Uicheon’s *Cheontae* (11th c.) and Chinul’s *Jogye/Suseon* synthesis (12th–13th c.).',
    nuanceAndEdgeCases:
      'Chinul himself was not a dharma heir of one of the Nine Mountains in the usual face-to-face manner; he experienced his major awakenings reading the *Platform Sūtra*, Li Tongxuan’s *Hwaeom*, and Dahui’s *Yulu*—making his institutional unification of Korean *Seon* all the more remarkable.',
    argueAndTeachPlaybook:
      'Use Chinul’s own "text-catalyzed awakenings" (reading *Platform Sūtra*, Li Tongxuan, and Dahui) to undercut the cliché that awakening can never occur via reading primary texts.',
    linkedConceptIds: ['chinul-hwaeom-seon-bridge', 'hyujeong-seon-gyo-synthesis'],
    linkedSuiteIds: ['chinese-buddhist-schools'],
    primarySource: 'Goryeo Seon lineage records; Robert E. Buswell, The Korean Approach to Zen (1983)',
    recallAnchor: '*Gusan Seonmun* = 9 Tang-derived Korean Seon centers vs. aristocratic *Gyo* schools until Chinul’s bridge.',
  },
  {
    id: 'hyujeong-seon-gyo-synthesis',
    name: 'Sŏsan Hyujŏng’s Sŏn’ga Kwigam & Joseon Seon Consolidation',
    tier: 'Advanced',
    subfield: 'korean-seon-chinul',
    definition:
      'Sixteenth-century master Sŏsan Hyujŏng’s (1520–1604) authoritative synthesis (*Sŏn’ga kwigam*, "Mirror of the Seon School"), which solidified *kanhwa seon* as the culmination of Korean monastic training under Neo-Confucian Joseon suppression.',
    intuitiveAnalogy:
      'Saying "Learning music theory (*Gyo*) shows you the score, yet stepping onto the stage (*Seon / hwadu*) is actually playing the symphony."',
    mechanism:
      'Adapting Chinul’s Three Gates into modern Joseon curricular progression (*Sŏgyo ipseon* — "discarding *Gyo* to enter *Seon*"), Hyujŏng ruled that *Gyo* is the Buddha’s words and *Seon* is the Buddha’s mind: students should first gain doctrinal grounding through *Gyo*, then cast aside conceptual explanations (*sagu*) to cultivate the *hwalgu* (*hwadu*) intensively.',
    nuanceAndEdgeCases:
      'Famous also for organizing Buddhist monk-militias against the 1592 Japanese Imjin invasions, Hyujŏng’s lineage (*Taego Bou* → *Hyujŏng*) became the direct backbone of contemporary Korean Jogye Order *Seon*.',
    argueAndTeachPlaybook:
      'Contrast Chinul’s Goryeo synthesis (where *Hwaeom* and *Seon* stand side-by-side) with Hyujŏng’s Joseon curriculum (which explicitly treats *Gyo* as a preparatory step to be dropped upon entering *hwadu*).',
    linkedConceptIds: ['chinul-kanhwa-conversion', 'gusan-seonmun-gyo-conflict'],
    linkedSuiteIds: ['engaged-buddhism-ecophilosophy'],
    primarySource: 'Sŏsan Hyujŏng, Sŏn’ga kwigam (1564; HPC 7)',
    recallAnchor: 'Hyujŏng: "*Seon* = Buddha’s mind, *Gyo* = Buddha’s words"; study *Gyo* first, then drop words for *hwadu*.',
  },

  // Subfield 7: japanese-zen-dogen (5)
  {
    id: 'dogen-shusho-itto',
    name: 'Dōgen’s Shushō-ittō (Oneness of Practice & Verification) & Shikantaza',
    tier: 'Intermediate',
    subfield: 'japanese-zen-dogen',
    definition:
      'Eihei Dōgen’s foundational anti-instrumentalist thesis (*Shushō-ittō* 修證一等) holding that practice (*shū*) and enlightenment/verification (*shō*) are fundamentally non-dual—enacted bodily through *shikantaza* ("just sitting").',
    intuitiveAnalogy:
      'Dancing is not a chore endured in order to arrive at the end of the song; the dance itself *is* the music made visible moment by moment.',
    mechanism:
      'Triggered by his teenage Tendai *hongaku* aporia ("If all beings are originally enlightened, why did all Buddhas undertake arduous practice?"), Dōgen concluded in *Bendōwa* (1231) that awakening is not an uncreated commodity waiting at the end of meditation. Because practice is already the active authentication of original enlightenment (*honshō myōshū*), "practice has no beginning and verification has no end."',
    nuanceAndEdgeCases:
      'Dōgen explicitly rejects both gradualism ("sit to get enlightenment later") and passive *hongaku* antinomianism ("I’m already enlightened so no need to sit"). Moreover, *shikantaza* includes rigorous daily bodily ritual (*gyōji*)—even cooking (*Tenzo kyōkun*) and washing.',
    argueAndTeachPlaybook:
      'Always begin a lecture on Dōgen with his Mount Hiei question: every concept in *Shōbōgenzō* flows from solving how innate enlightenment requires endless, exact, non-instrumental practice.',
    linkedConceptIds: ['dogen-genjokoan', 'dogen-uji-being-time', 'baizhang-wild-fox'],
    linkedSuiteIds: ['tathagatagarbha-synthesis', 'japanese-modern-kyoto'],
    primarySource: 'Dōgen, Shōbōgenzō "Bendōwa" (1231) & Fukan zazengi',
    recallAnchor: '*Shushō-ittō* = Practice (*shū*) IS Verification (*shō*), solving the Tendai *hongaku* paradox.',
  },
  {
    id: 'dogen-uji-being-time',
    name: 'Dōgen’s Uji ("Being-Time") & Kyōryaku',
    tier: 'Expert',
    subfield: 'japanese-zen-dogen',
    definition:
      'Dōgen’s radical philosophy of temporality (*Shōbōgenzō* "Uji" 有時, 1240), re-reading the ordinary Chinese adverbial phrase *youshi* ("sometimes / for the time being") to declare that every phenomenon *is* time and time *is* existence.',
    intuitiveAnalogy:
      'A river is not an empty glass trough that water happens to run through—the moving water *is* the river, and each wave *is* the whole ocean right now.',
    mechanism:
      'Rejecting the common illusion of time as an external conveyor belt carrying unchanging things from past to future, Dōgen declares: "Standing atop the highest peak is time; descending to the ocean floor is time; three heads and eight arms is time." Through *kyōryaku* ("dynamic passage"), every discrete Dharma-position (*jūhōi*) contains non-linear directional resonance across past, present, and future simultaneously.',
    nuanceAndEdgeCases:
      'Dōgen warns against two opposite temporal errors: (1) thinking time simply "flies away" leaving objects stranded in a fading past, and (2) collapsing all moments into timeless static eternity (*jōjū* / Senika heresy).',
    argueAndTeachPlaybook:
      'Pair *Uji* with *Genjōkōan*’s firewood-and-ash passage: firewood doesn’t slowly dissolve into ash while time passes over it; firewood *is* its total temporal display, and ash *is* its own total temporal display.',
    linkedConceptIds: ['dogen-genjokoan', 'dogen-bussho-shitsuu'],
    linkedSuiteIds: ['sarvastivada-vaibhasika', 'japanese-modern-kyoto'],
    primarySource: 'Dōgen, Shōbōgenzō, fascicle "Uji" (1240); Hee-Jin Kim, Eihei Dōgen: Mystical Realist',
    recallAnchor: '*Uji* = Being IS Time (not an object moving inside a clock-container); *kyōryaku* = dynamic inter-temporal passage.',
  },
  {
    id: 'dogen-bussho-shitsuu',
    name: 'Dōgen’s Busshō: "All Existence IS Buddha-Nature" (Shitsuu)',
    tier: 'Advanced',
    subfield: 'japanese-zen-dogen',
    definition:
      'Dōgen’s revolutionary ontological re-reading of the *Mahāparinirvāṇa Sūtra* in *Shōbōgenzō* "Busshō" (1241), turning "all sentient beings possess Buddha-nature" into "all existence (*shitsuu*) *is* Buddha-nature" (*shitsuu kore busshō*).',
    intuitiveAnalogy:
      'Instead of saying "apples *contain* an invisible apple-essence inside their skin," saying "the growing, ripening, rotting, tree-soil-rain apple-event *is* apple-nature."',
    mechanism:
      'By re-parsing the classical Chinese *xiyou* ("universally have") as the noun *shitsuu* ("whole-being"), Dōgen eliminates both substance-possession (*ātman*-like kernel hidden in sentient beings) and anthropocentric exclusion (grass, trees, fences, tiles are all *shitsuu*). Crucially, he adds that **impermanence itself** (*mujō*) *is* Buddha-nature—directly inverting traditional eternalist assumptions.',
    nuanceAndEdgeCases:
      'In the same fascicle, Dōgen immediately validates Baizhang/Nagarjuna’s *mu-busshō* ("no-Buddha-nature") and *kū-busshō* ("empty Buddha-nature") as vital counterweights so *shitsuu* never hardens into monistic substance (*dhātuvāda*).',
    argueAndTeachPlaybook:
      'Highlight Dōgen’s boldest line in "Busshō": "The very impermanence of grass and trees, thickets and forests, is itself Buddha-nature"—an unforgettable antidote to eternalism.',
    linkedConceptIds: ['dogen-uji-being-time', 'dogen-genjokoan'],
    linkedSuiteIds: ['tathagatagarbha-synthesis', 'engaged-buddhism-ecophilosophy'],
    primarySource: 'Dōgen, Shōbōgenzō, fascicle "Busshō" (1241)',
    recallAnchor: '*Shitsuu kore busshō*: Whole-being (including impermanent fences, tiles, rivers) IS Buddha-nature.',
  },
  {
    id: 'dogen-shinjin-datsuraku-kattō',
    name: 'Dōgen’s Shinjin Datsuraku & Kattō (Expressive Language)',
    tier: 'Advanced',
    subfield: 'japanese-zen-dogen',
    definition:
      'Dōgen’s twin pillars of embodied liberation and linguistic expression: *shinjin datsuraku* ("dropping off body-mind") realized under Tiantong Rujing, and *kattō* ("entangled vines") rehabilitated as living Dharma-speech.',
    intuitiveAnalogy:
      'Dropping off body-mind (*shinjin datsuraku*) isn’t leaving your body behind; it’s stepping out of armor so your own voice and words (*kattō*) can finally sing freely.',
    mechanism:
      'Under Rujing in 1225, Dōgen realized *shinjin datsuraku*—dropping the reified egoic boundary ("this private body and mind") so myriad dharmas verify the self. Later in *Shōbōgenzō* "Kattō" (1243) and "Sansuikyō" ("Mountains and Waters Sūtra"), Dōgen overturned Chan anti-linguistic clichés: mountains, rivers, and Bodhidharma’s fourfold transmission ("skin, flesh, bones, marrow") are *kattō*—entangled living expressions of truth, not linguistic failures.',
    nuanceAndEdgeCases:
      'While popular Zen claims "words cannot express truth," Dōgen insists in *Kattō* and *Dōtoku* ("Expression") that awakened words *actually express* (*dōtoku*) truth dynamically—even if they never exhaust it.',
    argueAndTeachPlaybook:
      'Use *Kattō* and *Sansuikyō* to demolish the stereotype that Japanese Zen is mute anti-intellectualism: Dōgen is among the world’s most subtle philosophers of language.',
    linkedConceptIds: ['dogen-genjokoan', 'dogen-shusho-itto'],
    linkedSuiteIds: ['analytic-buddhist-philosophy'],
    primarySource: 'Dōgen, Shōbōgenzō "Kattō" (1243), "Sansuikyō" (1240), & Hōkyōki',
    recallAnchor: '*Shinjin datsuraku* = casting off ego-boundary; *Kattō* = entangled words as living Dharma-transmission.',
  },
  {
    id: 'hakuin-koan-taigi-gogo',
    name: 'Hakuin’s Rinzai Kōan Curriculum, Great Doubt & Gogo no Shugyō',
    tier: 'Intermediate',
    subfield: 'japanese-zen-dogen',
    definition:
      'Eighteenth-century master Hakuin Ekaku’s (1686–1768) comprehensive revitalization of Japanese Rinzai Zen, standardizing progressive *kōan* contemplation ("What is the sound of one hand clapping?"), intense Great Doubt (*taigi*), and lifelong post-*satori* cultivation (*gogo no shugyō*).',
    intuitiveAnalogy:
      'Replacing ad-hoc mountain survivalism with a demanding five-stage martial-arts curriculum where earning your first black belt (*kenshō*) is merely the doorway to decades of true mastery (*gogo no shugyō*).',
    mechanism:
      'Seeing Tokugawa Rinzai slide into Pure Land syncretism (*nenbutsu*-Zen) and lax quietism, Hakuin crafted accessible vernacular writings (*Orategama*, *Yabukōji*), introduced "One Hand Clapping" (*sekishu no onjō*) alongside Zhaozhou’s *Mu*, and systematized post-awakening study through graded *kōan* categories (*hosshin*, *kikan*, *gonsen*, *nantō*, and *goi* Five Ranks) culminating in compassionate social service.',
    nuanceAndEdgeCases:
      'Modern scholars note that while Hakuin planted the seeds of the systematic curriculum, the rigid five-tier standardized *kōan* syllabus used in modern Rinzai *sōdō* halls was actually finalized by his successors Tōrei Enji and Inzan Ien / Takujū Kōsen.',
    argueAndTeachPlaybook:
      'Emphasize Hakuin’s *gogo no shugyō* ("practice after awakening"): just like Chinul’s *chŏmsu*, Hakuin insists initial *kenshō* without post-awakening cultivation breeds spiritual arrogance (*gedō zen*).',
    linkedConceptIds: ['kanhua-huatou-great-doubt', 'three-essentials-of-huatou', 'baojing-sanmei-suchness'],
    linkedSuiteIds: ['japanese-modern-kyoto'],
    primarySource: 'Hakuin Ekaku, Orategama & Yabukōji; Steven Heine & Dale S. Wright (eds.), The Kōan (2000)',
    recallAnchor: 'Hakuin = "One Hand" *kōan* + Great Doubt (*taigi*) + post-awakening *gogo no shugyō* curriculum.',
  },
];
