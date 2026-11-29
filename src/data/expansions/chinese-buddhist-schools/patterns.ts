import type { CrossConnection, KeyDistractor, RecurringPattern } from '../../../types/philosophy.ts';

export const addedPatterns: RecurringPattern[] = [
  {
    name: 'Lexical Sinification vs. Terminological Purification (Geyi → Jiuyi → Xinyi)',
    subfield: 'translation-geyi-hermeneutics',
    mechanics:
      'Chinese Buddhist translation oscillated rhythmically between accessible indigenous idioms (*geyi* *benwu/dao*; Kumārajīva’s *jiuyi* literary fluency) and philological rigor (*Dao’an’s zhi*; Xuanzang’s *xinyi* and *Five Untranslatables*), with liturgical reception repeatedly favoring readability over literalism.',
    canonicalExamples: [
      'Zhu Faya’s numerical *geyi* vs. Dao’an’s *wu shiben* critique',
      'Kumārajīva’s *Lotus/Diamond* (*jiuyi*) outlasting Xuanzang’s technically exact *xinyi* in liturgy',
      'Paramārtha’s embedded *Shelun* oral glosses vs. Xuanzang’s Nālandā bureau separation of desks',
    ],
    recognitionCue:
      'Watch for debates contrasting *wen* (literary elegance) with *zhi* (unadorned fidelity), or phonetic transliteration (*yinyi*) with semantic translation (*yiyi*).',
    teachingHook:
      'Ask why virtually every East Asian temple still chants Kumārajīva’s *Heart* and *Diamond* sūtras even after Xuanzang corrected their Sanskrit syntax.',
    linkedConceptIds: ['daoan-translation-theory', 'xuanzang-new-translation', 'kumarajiva-translation-bureau'],
  },
  {
    name: 'Dialectical Escalation Against Reified Emptiness (Wusuode / Poyé)',
    subfield: 'sanlun-three-treatise',
    mechanics:
      'Whenever an opponent or student turns a negative Mādhyamika term (*śūnyatā*, *wuzhi*, *bu’er*, *foxing*) into a substantive metaphysical realm (*jingdi*) or positive dogma (*yousuode*), Sanlun shifts that term down to the *Conventional* side of the ledger and applies higher-order negation.',
    canonicalExamples: [
      'Sengzhao’s *Buzhenkong lun* dismantling *Xinwu*, *Jise*, and *Benwu*',
      'Jizang’s *Sanchong Erdi* demoting Level 1 "Emptiness" to Level 2 *sudi*',
      'Jizang’s *Foxing yi* defining Buddha-nature as *fei zhen fei su zhongdao*',
    ],
    recognitionCue:
      'Look for moves insisting that "refuting error *is* revealing truth" (*poyé xianzhèng*) with no residual thesis left to defend.',
    teachingHook:
      'Treat Jizang’s *Erdi yi* like an epistemic immune system attacking any concept that hardens into an idol—including "Emptiness" itself.',
    linkedConceptIds: ['jizang-sanchong-erdi', 'jizang-yuedi-not-jingdi', 'jizang-poye-xianzheng'],
  },
  {
    name: 'Triadic Isomorphism Across Ontology, Praxis, and Soteriology (Tiantai Sandi)',
    subfield: 'tiantai-philosophy-zhiyi',
    mechanics:
      'Zhiyi locks every major Buddhist doctrine into symmetrical, simultaneous three-part harmonies modeled on *Kong–Jia–Zhong* (*sandi*), ensuring metaphysics, contemplation, Buddha-nature, and Buddhahood mirror one another without hierarchy.',
    canonicalExamples: [
      '*Yuanrong Sandi* (Threefold Truth) ↔ *Yixin Sanguan* (Three Contemplations)',
      '*Sanyin Foxing* (*Zhengyin*, *Liaoyin*, *Yuanyin*) mapped onto *Zhong*, *Kong*, *Jia*',
      '*San Shen* (*Dharmakāya*, *Saṃbhogakāya*, *Nirmāṇakāya*) unified in *Mohe Zhiguan*',
    ],
    recognitionCue:
      'Whenever Zhiyi maps a triad simultaneously ("one is three, three is one," *ji yi er san, ji san er yi*) rather than sequentially (*cidi*), *yuanrong* triadic isomorphism is at work.',
    teachingHook:
      'Draw three interlocking circles labeled *Truth* (*sandi*), *Meditation* (*sanguan*), and *Buddha-Nature* (*sanyin*) to show Zhiyi’s architectural elegance.',
    linkedConceptIds: ['zhiyi-threefold-truth', 'tiantai-yixin-sanguan', 'tiantai-yuanjiao-three-causes-buddhahood'],
  },
  {
    name: 'Immanent Inclusion of the Impure (Xingju / Xing’e / Wangxin)',
    subfield: 'tiantai-philosophy-zhiyi',
    mechanics:
      'Rather than purifying the mind by peeling away delusion to uncover a pristine transcendental core (*zhenxin*), orthodox Tiantai locates awakening directly inside the ordinary deluded thought-moment (*wangxin*), defending *xing’e* (inherent evil in nature) so Buddhas remain ontologically connected to all ten realms.',
    canonicalExamples: [
      'Zhiyi’s *Mohe Zhiguan* fasc. 5a contemplating the *deluded* mind (*yinian sanqian*)',
      'Zhanran’s *Jin’gang Pi* extending Buddha-nature to insentient tiles and grass (*wuqing youxing*)',
      'Siming Zhili’s *Shanjia* victory over *Shanwai* pure-mind idealism via *xing’e* vs. *xiu’e*',
    ],
    recognitionCue:
      'Look for the refusal to privilege pure mind over defiled phenomena, paired with the motto *fan’nao ji puti* ("afflictions themselves are awakening").',
    teachingHook:
      'Contrast Tiantai’s *lotus growing in mud* (*xingju*) with Huayan’s *sun behind clouds* (*xingqi*).',
    linkedConceptIds: ['xingju-vs-xingqi', 'xingju-three-thousand-nature-inclusion', 'zhanran-wuqing-youxing'],
  },
  {
    name: 'Anti-Antinomian Calibration of Innate Buddhahood (Liuji / Shisheng Guanfa)',
    subfield: 'tiantai-philosophy-zhiyi',
    mechanics:
      'Because Sinitic non-duality risks moral complacency ("if all beings are already Buddhas, why practice?"), masters pair bold ontological identity (*ji* / *liji*) with rigorous stage-diagnostics (*liuji*, *zhishi tongse*, *zhi ciwei*) to block premature enlightenment claims (*zengshangman*).',
    canonicalExamples: [
      'Zhiyi’s *Liuji Fo* (*Six Identities* from *liji* principle to *jiujingji* ultimate)',
      'Zhiyi’s *Shisheng Guanfa* Stage 8 (*knowing one’s exact stage*)',
      'Guifeng Zongmi’s critique of Hongzhou Chan for blurring awakening and impulse',
    ],
    recognitionCue:
      'Arguments pairing "inherent equality in principle" (*li*) with "strict gradual discipline in realization" (*shi/guanxing*).',
    teachingHook:
      'Use Zhiyi’s *Liuji* ("Six Identities") as the master blueprint for balancing Sudden *insight* with Gradual *maturation*.',
    linkedConceptIds: ['tiantai-liuji-stages', 'tiantai-shisheng-guanfa'],
  },
  {
    name: 'Non-Dual Mereology: Preserving Parts Within Totalistic Interpenetration',
    subfield: 'huayan-totalistic-cosmology',
    mechanics:
      'Huayan prevents *shishi wu’ai* from collapsing into featureless monism by proving that Whole (*zong*) and Parts (*bie*) are co-constitutive: each part contains the whole (*xiangji/xiangru*) *only* insofar as each part preserves its distinct function (*huai* / *bu huai xiang*).',
    canonicalExamples: [
      'Fazang’s rafter-and-house proof (*Liuxiang*, *Wujiao zhang* Ch. 10)',
      'Fazang’s Hall of Mirrors (*chongchong wujin*) retaining ten distinct mirror frames',
      'Zhuban (*Host–Retinue*) switching where every node alternates as center without erasing nodes',
    ],
    recognitionCue:
      'Technical pairs like *cheng/huai* (integration/distinctness), *xiangji/xiangru* (identity/inclusion), and *zhuban* (host/retinue).',
    teachingHook:
      'Always emphasize *huai* ("preserving distinct individuality")—the most misunderstood term in Huayan mereology.',
    linkedConceptIds: ['huayan-liuxiang-mereology', 'huayan-zhuban-and-indras-net', 'fazang-ten-mysterious-gates'],
  },
  {
    name: 'Mediating Phenomenal Interpenetration Through Emptiness (Lishi → Shishi)',
    subfield: 'huayan-totalistic-cosmology',
    mechanics:
      'Huayan never leaps directly from naive plurality (*shi*) to totalistic mutual containment (*shishi wu’ai*); every systematic Huayan proof passes first through *True Emptiness* (*zhenkong* / *li*) and *Lishi wu’ai* to dissolve rigid *svabhāva* borders.',
    canonicalExamples: [
      'Dushun’s *Fajie Guanmen*: *Zhenkong* → *Lishi wu’ai* → *Zhoubian hanrong*',
      'Fazang’s *Golden Lion*: Sec. 2 *Bian se kong* (gold = *śūnyatā*) before Sec. 7–9 *shishi wu’ai*',
      'Fazang’s *Liuyin yi* deriving *xiangji/xiangru* from dependent Abhidharma conditions',
    ],
    recognitionCue:
      'Three-step or four-step *dharmadhātu* escalations where *li* (*śūnyatā*) acts as the solvent unlocking *shi–shi* interpenetration.',
    teachingHook:
      'Show why removing *lishi wu’ai* turns *shishi wu’ai* into magical thinking instead of Mādhyamika logic.',
    linkedConceptIds: ['dushun-fajie-guanmen', 'fazang-fourfold-dharmadhatu', 'fazang-six-causes-causation'],
  },
  {
    name: 'Universalizing Soteriology Through Ordinary-Person Hermeneutics (Fanfu / Benyi)',
    subfield: 'pure-land-jingtu',
    mechanics:
      'Pure Land thinkers overturn elitist meditative commentaries by arguing that the *fundamental intent* (*benyi*) of Pure Land sūtras targets distressed *ordinary deluded beings* (*fanfu*), transforming the simplest accessible practice (*chengming nianfo*) into the *Act of Assured Rebirth* (*zhengdingye*).',
    canonicalExamples: [
      'Daochuo’s *Anleji* shifting priority from *Shengdaomen* to *Jingtumen* in *mofa*',
      'Shandao’s *Siyi* re-reading the *Contemplation Sūtra*’s 9 grades as *fanfu*, not high bodhisattvas',
      'Shandao’s *erzhong shenxin* pairing deep self-diagnosis of helplessness with total trust in the 18th Vow',
    ],
    recognitionCue:
      'Distinguishing a sūtra’s surface accommodation to elite meditators from its hidden *benyi* ("underlying intent") for *fanfu*.',
    teachingHook:
      'Contrast how Zhiyi read the *Contemplation Sūtra* as elite *samādhi* vs. how Shandao democratized it for Queen Vaidehī and ordinary layfolk.',
    linkedConceptIds: ['shandao-nianfo-three-minds', 'daochuo-mofa-two-gates'],
  },
  {
    name: 'Synthesizing Internal Mind-Purification with External Vow-Practice (Chanjing Shuangxiu)',
    subfield: 'pure-land-jingtu',
    mechanics:
      'Facing Chan critiques of dualistic paradise-seeking (*weixin jingtu*), Song–Ming Chinese Pure Land apologists deploy *li–shi* non-duality to preserve *both* non-dual mind-awakening (*li*) and literal Western Sukhāvatī practice (*shi*) as mutually reinforcing.',
    canonicalExamples: [
      'Yongming Yanshou’s *Wanshan Tonggui Ji* (*chanjing shuangxiu*)',
      'Siming Zhili’s *Pure Land* societies harmonizing *yinian sanqian* with Western rebirth vows',
      'Yunqi Zhuhong’s Ming defense against *piankong* ("one-sided emptiness") dismissal of *nianfo*',
    ],
    recognitionCue:
      'Arguments warning that rejecting *shi* (oral *nianfo* and Western rebirth) in the name of *li* ("mind-only Pure Land") commits *piankong* arrogance.',
    teachingHook:
      'Use this pattern to explain why China developed *dual practice* (*chanjing shuangxiu*) while Japan developed *single-practice* (*senju nenbutsu*).',
    linkedConceptIds: ['ci-min-and-yongming-chan-pureland', 'weixin-jingtu-vs-xifang'],
  },
  {
    name: 'Mofa Crisis Triggering Divergent Institutional Strategies (Exclusive vs. Universal)',
    subfield: 'pure-land-jingtu',
    mechanics:
      'Sixth-century calculations of *mofa* ("Final Dharma Age") functioned as a philosophical crisis engine, generating opposite yet structurally parallel remedies: either *exclusive concentration* on Amitābha (*Pure Land*) or *non-selective humility* toward every being (*Sanjie* Three Stages).',
    canonicalExamples: [
      'Daochuo & Shandao: exclusive *zhuannian* Amitābha because ordinary beings lack wisdom in *mofa*',
      'Xinxing’s *Sanjie*: universal bowing (*pujing*) and *wujinzang* charity because *mofa* beings cannot discern which Buddha is best',
      'Nanyue Huisi’s *Lishi Yuanwen* vows amid Northern Dynasties Dharma-persecution',
    ],
    recognitionCue:
      'Arguments opening with chronological *zhengfa–xiangfa–mofa* decay to justify radical simplification or democratization of practice.',
    teachingHook:
      'Put Daochuo and Xinxing side by side: same *mofa* premise, opposite prescriptions—showing why the Tang state crushed *Sanjie* yet tolerated Pure Land.',
    linkedConceptIds: ['daochuo-mofa-two-gates', 'sanjie-three-stages-heresy', 'huisi-liting-and-fahuajing'],
  },
  {
    name: 'Two-Tier Civic Accommodation vs. Transcendent Monastic Autonomy',
    subfield: 'buddhist-confucian-daoist-debates',
    mechanics:
      'To survive imperial suspicion without surrendering *Vinaya* independence, Chinese Buddhist apologists bifurcated lay civic duty (obeying *xiao*, taxes, and royal etiquette) from monastic transcendence (*chujia*), arguing the monk’s spiritual liberation indirectly empowers the throne and ancestors.',
    canonicalExamples: [
      '*Mouzi Lihuolun* invoking Confucian *quan* (situational discretion) for tonsure',
      'Huiyuan’s *Shamen bujing wangzhe lun* (404 CE) separating *zaijia* and *chujia*',
      'Daoxuan’s *Nanshan Vinaya* anchoring monastic autonomy inside *Dharmaguptaka* discipline + Bodhisattva precepts',
    ],
    recognitionCue:
      'Appeals distinguishing *zaijia* (household ethics) from *chujia* (transcendent benefit) or reframing monasticism as *da xiao* ("supreme filiality").',
    teachingHook:
      'Contrast Huiyuan’s Southern *monk-does-not-bow* autonomy with Northern Wei Faguo’s *emperor-is-Tathāgata* accommodation.',
    linkedConceptIds: ['huiyuan-shamen-bujing', 'mouzi-lihuolun-apologetics', 'daoxuan-nanshan-vinaya-sinification'],
  },
  {
    name: 'Cross-Tradition Polemical Mirroring & Retroactive Lineage Borrowing',
    subfield: 'buddhist-confucian-daoist-debates',
    mechanics:
      'Rival Chinese traditions repeatedly denounced foreign or heretical opponents while covertly absorbing the opponent’s structural innovations—mirroring *upāya* origin myths, patriarchal succession charts, and *li/shi* metaphysics.',
    canonicalExamples: [
      'Daoist *Huahu* ("Laozi became Śākyamuni") mirrored by Buddhist *San Sheng* ("Buddha dispatched Confucius & Laozi")',
      'Han Yu attacking foreign Buddhism while inventing Confucian *Daotong* on the model of Chan *fasi* transmission',
      'Cheng–Zhu Neo-Confucians adopting Huayan *li yi fen shu* while condemning Buddhist *śūnyatā*',
    ],
    recognitionCue:
      'Look for sharp anti-other polemics paired with striking structural homologies (*upāya* disguises, patriarchal lineages, *li* vs. *shi*).',
    teachingHook:
      'Tell students: in medieval China, you can often spot who won an intellectual battle by seeing which metaphors the *critic* quietly stole.',
    linkedConceptIds: ['huahu-three-sages-debates', 'han-yu-anti-buddhist-polemic', 'song-neo-confucian-synthesis'],
  },
  {
    name: 'Apologetic Dualism Vulnerability (Shenbumie vs. Materialist Ti–Yong)',
    subfield: 'buddhist-confucian-daoist-debates',
    mechanics:
      'Whenever early Chinese apologists translated Indian karmic continuity using indigenous substantialist terms (*shenbumie* "imperishable spirit"), naturalist Confucian critics (*Fan Zhen*) exploited that substance-dualism—forcing later Buddhists to recover strict *anātman* and *ālayavijñāna* process models.',
    canonicalExamples: [
      'Huiyuan’s "fire passing across firewood" (*shenbumie*) vs. Fan Zhen’s "knife and sharpness" (*shenmie*)',
      'Sengzhao and Jizang’s quiet abandonment of *shenbumie* in favor of *śūnyatā* causation',
      'Zongmi’s *Yuanrenlun* refuting *qi*-materialism via karmic *ālayavijñāna* and *Tathāgatagarbha*',
    ],
    recognitionCue:
      'Rebirth debates turning on whether consciousness is a detachable entity (*shen*) or a body-bound function (*yong*).',
    teachingHook:
      'Show how Fan Zhen’s critique accidentally did Chinese Buddhism a philosophical favor by exposing *shenbumie*’s crypto-ātman flaw.',
    linkedConceptIds: ['shenmie-vs-shenbumie', 'zongmi-yuanrenlun-synthesis'],
  },
  {
    name: 'Active vs. Inert Suchness (Zhenru Suiyuan vs. Bu Bian Bu Suiyuan)',
    subfield: 'weishi-and-xingqi-debates',
    mechanics:
      'The master diagnostic separating Sinitic *Tathāgatagarbha/Huayan* (*Awakening of Faith*, *xingqi*) from orthodox *Weishi* (*Cheng Weishi Lun*): whether unconditioned *tathatā* dynamically responds to conditions and internally perfumes ignorance (*zhenru neixun/suiyuan*), or remains strictly immutable while conditioned *ālayavijñāna* seeds drive change.',
    canonicalExamples: [
      'Northern vs. Southern *Dilun* split over pure *tathatā* vs. defiled *ālaya*',
      '*Dasheng Qixinlun*’s *yixin ermen* and *zhenru neixun* vs. Xuanzang/Kuiji’s *Cheng Weishi Lun*',
      'Fazang’s *Wujiao zhang* Ch. 9 splitting *pariniṣpanna* into *bubian* and *suiyuan*',
    ],
    recognitionCue:
      'Look for the four-character diagnostic phrases *zhenru suiyuan* ("Suchness accords with conditions") and *zhenru neixun* ("internal perfuming of Suchness").',
    teachingHook:
      'Once students master *suiyuan* vs. *bu suiyuan*, every Tang *Weishi–Huayan–Chan* debate becomes transparent.',
    linkedConceptIds: ['cheng-weishi-lun-orthodoxy', 'dasheng-qixinlun-yixin-ermen', 'xingqi-nature-origination-huayan'],
  },
  {
    name: 'Inclusivist Universalism Defeating Fixed Lineage Exclusivism (Ekayāna vs. Wu Zhongxing)',
    subfield: 'weishi-and-xingqi-debates',
    mechanics:
      'Repeatedly across Chinese Buddhist history, doctrines restricting Buddhahood to fixed spiritual capacities (*agotra*, *icchantikas*) provoked intense *Ekayāna* counter-offensives grounded in *Nirvāṇa* and *Lotus* universalism—eventually marginalizing strict *Faxiang* within China.',
    canonicalExamples: [
      'Zhu Daosheng’s 5th-century thesis that even *icchantikas* possess Buddha-nature (vindicated by the complete *Nirvāṇa Sūtra*)',
      'Fabao’s *Yicheng Foxing Jiujing Lun* & Fazang’s *Wujiao zhang* attacking Kuiji’s *Five Gotras*',
      'Woncheuk’s *Ximing* *Weishi* softening *gotra* exclusivism toward Paramārtha and *Ekayāna*',
    ],
    recognitionCue:
      'Debates citing *icchantikas*, *agotra* (*wu xing*), or *benyou wulou zhongzi* ("innate untainted seeds") against *yiqie zhongsheng jieyou foxing*.',
    teachingHook:
      'Pair Daosheng (5th c.) with Woncheuk and Fabao (7th c.) to show the deep continuity of Chinese universalist intuition.',
    linkedConceptIds: ['daosheng-icchantika-universalism', 'weishi-five-gotras-debate', 'woncheuk-vs-kuiji-weishi'],
  },
];

export const addedCrossConnections: CrossConnection[] = [
  {
    targetSuiteId: 'prajnaparamita-mahayana',
    targetSuiteTitle: 'Prajñāpāramitā, Upāya & The Mahāyāna Turn',
    bridgeConcept: 'Prajñā, Ekayāna & Skillful Means (*Upāya*)',
    structuralParallel:
      'Chinese *panjiao* systems (Zhiyi’s *Five Periods*, Fazang’s *Five Teachings*) directly systematize the *Lotus Sūtra*’s *upāya* (*kaiquan xianshi*) and *Prajñāpāramitā*’s non-duality of form and emptiness.',
    keyContrast:
      'Whereas Indian Mahāyāna often left sūtra-hierarchies implicit or divided into *Three Turnings*, Tiantai and Huayan built exhaustive, competing encyclopedic taxonomies ranking every sūtra in the Chinese Tripiṭaka.',
    teachingBridge:
      'Show how Zhiyi read the *Lotus* parable of the Burning House as the hermeneutical key (*kaiquan xianshi*) to the entire canon.',
  },
  {
    targetSuiteId: 'tathagatagarbha-synthesis',
    targetSuiteTitle: 'Tathāgatagarbha, Buddha-Nature & Luminous Mind',
    bridgeConcept: 'Foxing (Buddha-Nature) & Dasheng Qixinlun Synthesis',
    structuralParallel:
      'Paramārtha’s *Foxing lun*, the *Dasheng Qixinlun*, Zhu Daosheng’s *icchantika* universalism, and Huayan *xingqi* form the direct East Asian flowering of Indian *Ratnagotravibhāga* and *Śrīmālādevī* Buddha-nature doctrine.',
    keyContrast:
      'While Sanlun (Jizang’s *fei zhen fei su* Buddha-nature) and Tiantai (*xingju* / *xing’e*) resisted pure-mind essentialism, Huayan (*xingqi*) and Zongmi fused *Tathāgatagarbha* directly with *ālayavijñāna* and *shishi wu’ai*.',
    teachingBridge:
      'Map the exact divergence between *Qixinlun* (*yixin ermen*), *Tiantai* (*xing’e*), and *Sanlun* (*wusuode* Buddha-nature) on how to interpret *foxing*.',
  },
  {
    targetSuiteId: 'chan-and-zen-philosophy',
    targetSuiteTitle: 'Chan, Seon & Zen Philosophy',
    bridgeConcept: 'Jiaocan Yizhi (Scriptural Teachings & Chan Accord)',
    structuralParallel:
      'Chan’s anti-conceptual *wunian* ("no-thought"), *sudden awakening* (*dunwu*), and *Mind-Only Pure Land* directly inherit Sengzhao’s *Borewuzhi* (*wuzhi er wubuzhi*), Zhu Daosheng’s *dunwu*, Zhiyi’s *yuan-dun zhiguan*, and Zongmi’s *Huayan–Chan* synthesis.',
    keyContrast:
      'Classical Tang Chan rhetorical iconoclasm ("separate transmission outside scriptures") masked deep doctrinal debts to Tiantai, Huayan, and the *Qixinlun*—debts explicitly exposed by Zongmi (*Chanyuan Zhuquanji Duxu*) and Yongming Yanshou (*Zongjing Lu*).',
    teachingBridge:
      'Use Zongmi’s 3-Chan / 3-Teaching grid to show students that Chan lineages mapped straight onto *Weishi*, *Madhyamaka*, and *Tathāgatagarbha*.',
  },
  {
    targetSuiteId: 'tibetan-scholasticism',
    targetSuiteTitle: 'Tibetan Scholasticism, Rangtong/Shentong & Tsongkhapa',
    bridgeConcept: 'Woncheuk’s Dunhuang Bridge & Parallel *Panjiao/Grub mtha’* Taxonomies',
    structuralParallel:
      'Chinese *panjiao* and Tibetan *grub mtha’* ("tenet systems") both rank *Abhidharma*, *Yogācāra*, *Madhyamaka*, and *Tathāgatagarbha* into ascending soteriological tiers, while Tiantai–Huayan *xingju/xingqi* debates closely parallel Tibetan *Rangtong vs. Shentong* controversies.',
    keyContrast:
      'Tibetan *Dge lugs* orthodoxy ranked *Prāsaṅgika Madhyamaka* above *Yogācāra* and *Shentong*, whereas Fazang and Zongmi ranked *Tathāgatagarbha/Huayan* above *Madhyamaka*; remarkably, Xuanzang’s marginalized Korean student Woncheuk (*Jie Shenmijing Shu*) became a major cited authority in Tibet via Dunhuang translation!',
    teachingBridge:
      'Compare Zongmi’s *Yuanrenlun* ranking directly with Tsongkhapa’s *Lam rim* / *Legs bshad snying po*—and highlight Woncheuk’s Dunhuang bridge.',
  },
  {
    targetSuiteId: 'pramana-epistemology',
    targetSuiteTitle: 'Buddhist Epistemology & Pramāṇa (Dignāga & Dharmakīrti)',
    bridgeConcept: 'Xuanzang’s *Yinming* (*Hetuvidyā*) & *Sifen* Reflexivity',
    structuralParallel:
      'Xuanzang and Kuiji introduced Dignāga’s *Nyāyamukha* and Śaṅkarasvāmin’s *Nyāyapraveśa* (*yinming*) to Tang China alongside Dharmapāla’s four-part cognition (*sifen*, expanding Dignāga’s three-part *svasaṃvedana*).',
    keyContrast:
      'Because Xuanzang departed India right before Dharmakīrti’s works dominated Nālandā, East Asian *yinming* remained rooted in Dignāga’s three-membered *sanzhi* syllogism and *svasaṃvedana* four-part analysis rather than Dharmakīrti’s *apoha* and *arthakriyā* epistemology.',
    teachingBridge:
      'Use Xuanzang’s famous *Weishi biliang* ("Thesis Establishing Consciousness-Only") to teach how Indian *trairūpya* logic was debated in Tang Chang’an and Nara Japan.',
  },
  {
    targetSuiteId: 'councils-and-canonization',
    targetSuiteTitle: 'Councils, Vinaya Lineages & Textual Canonization',
    bridgeConcept: 'Dao’an’s Catalogs, Vinaya Pilgrims & Printed Chinese Canons',
    structuralParallel:
      'The Chinese translation academies (Dao’an, Sengyou’s *Chu Sanzang Jiji*, Kumārajīva, Xuanzang) and Vinaya lineages (Faxian, Daoxuan’s *Dharmaguptaka* *Nanshan* synthesis, Yijing’s *Mūlasarvāstivāda* corpus) mirror Indian monastic canonization on an imperial bureaucratic scale.',
    keyContrast:
      'Without a single Sanskrit-reading pan-Chinese council, China solved canonical contradictions through *cataloging* (*Zhisheng’s Kaiyuan Shijiao Lu*), *panjiao* ranking, and eventually *woodblock printing* (*Kaibao* Canon, 971–983 CE).',
    teachingBridge:
      'Explain why East Asia still uses Daoxuan’s *Dharmaguptaka* (*Sifenlü*) ordination while Tibet uses Yijing-era *Mūlasarvāstivāda* Vinaya.',
  },
  {
    targetSuiteId: 'engaged-buddhism-ecophilosophy',
    targetSuiteTitle: 'Engaged Buddhism & Buddhist Ecophilosophy',
    bridgeConcept: 'Zhanran’s *Wuqing Youxing* & Huayan Indra’s Net',
    structuralParallel:
      'Modern Buddhist ecophilosophers (Joanna Macy, Gary Snyder, Thich Nhat Hanh) draw directly on Huayan *shishi wu’ai* ("Indra’s Net" / *zhuban* non-anthropocentrism) and Zhanran’s Tiantai thesis that grass, trees, and soil possess Buddha-nature (*wuqing youxing*).',
    keyContrast:
      'Classical Zhanran and Fazang formulated *wuqing youxing* and *Indra’s Net* as contemplative-ontological critiques of mind-matter dualism rather than modern environmental activism—so rigorous scholars must bridge classical *dharmadhātu* logic to ecological ethics carefully without erasing *lishi wu’ai*.',
    teachingBridge:
      'Show how *Huayan* *zhuban* reciprocity ("even a blade of grass can be cosmic Host *zhu*") gives ecophilosophy a non-anthropocentric ontology.',
  },
  {
    targetSuiteId: 'sarvastivada-vaibhasika',
    targetSuiteTitle: 'Sarvāstivāda Vaibhāṣika & Abhidharma Realism',
    bridgeConcept: 'Abhidharma Causal Plurality Sublated into Huayan *Liuyin Yi*',
    structuralParallel:
      'Before *Madhyamaka* and *Huayan* matured, Chinese scholars intensely studied Sarvāstivāda *Abhidharmakośa* (*Jushe* school, translated by Paramārtha and Xuanzang), using *hetu-pratyaya* causal taxonomies as the technical bedrock for *Wujiao zhang* Ch. 10 (*Liuyin yi*).',
    keyContrast:
      'Where Vaibhāṣika posited *svabhāva* across past, present, and future (*sarvam asti*), Sengzhao’s *Wubuqian* denied traveling essence while preserving temporal loci, and Fazang transformed *six causes / four conditions* into *shishi wu’ai* interdependence.',
    teachingBridge:
      'Trace *Jushe* (*Kośa*) causal mechanics directly into Fazang’s *Six-Conditions* proof (*Shiyi liuyin yi*) to prove Huayan built on Abhidharma precision.',
  },
  {
    targetSuiteId: 'early-buddhist-praxis',
    targetSuiteTitle: 'Early Buddhist Praxis: Jhāna, Śīla & Vipassanā',
    bridgeConcept: 'Śamatha–Vipaśyanā Reconfigured as Tiantai Zhiguan',
    structuralParallel:
      'Zhiyi’s *Mohe Zhiguan* and *Xiao Zhiguan* explicitly preserve classical *ānāpānasmṛti* breath counting, *aśubha* contemplation, and *śamatha–vipaśyanā* (*zhiguan*) balance as the foundational training of Tiantai meditation.',
    keyContrast:
      'Rather than separating *samatha* (jhāna absorption) and *vipassanā* (insight) sequentially or restricting awakening to forest renunciants, Zhiyi integrates *zhiguan* into *yixin sanguan* and ordinary daily postures (*feixing feizuo sanmei*).',
    teachingBridge:
      'Compare Zhiyi’s *Six Subtle Dharma-Gates* (*Liu Miaomen*: counting, following, stopping, contemplating, returning, purifying) directly with Pāli *ānāpānasati* stages.',
  },
];

export const addedDistractors: KeyDistractor[] = [
  {
    id: 'dist-xinwu-sunyata',
    trapName: 'Confusing the Xinwu ("Nonbeing of Mind") School with Orthodox Madhyamaka',
    subfield: 'translation-geyi-hermeneutics',
    severity: 'Subtle',
    confusedPair: 'Zhi Mindu’s *Xinwu* (blanking subjective thoughts while leaving objects real) vs. Sengzhao’s *Buzhenkong* (both mind and objects lack *svabhāva*)',
    whySmartLearnersFallForIt:
      'Contemporary mindfulness readers equate "having an empty mind" (*xinwu*) with Buddhist realization of emptiness.',
    exactDistinction:
      'In Sengzhao’s *Buzhenkong lun*, *Xinwu* achieves only psychological detachment (*wu xin yu wanwu*) while silently leaving external things (*wanwu*) endowed with real existence—failing to empty phenomena themselves.',
    primarySourceDisproof:
      'Sengzhao, *Buzhenkong lun* (T1858.45.152a): "Xinwu merely holds that one does not harbor mind toward myriad things, yet myriad things are not themselves non-existent—this attains stillness of mind, not emptiness of things."',
    quickDiagnosticTest:
      'Ask: Are external phenomena shown to lack self-nature (*svabhāva*), or is the meditator merely ignoring them mentally?',
    argueToExposeIt:
      'Cite Sengzhao’s critique of *Xinwu*: emptying your thoughts while leaving external rocks solid is psychological quietism, not *śūnyatā*.',
  },
  {
    id: 'dist-kumarajiva-xuanzang-liturgy',
    trapName: 'Assuming Xuanzang’s Philologically Superior Xinyi Replaced Kumārajīva’s Jiuyi in East Asia',
    subfield: 'translation-geyi-hermeneutics',
    severity: 'Classic',
    confusedPair: 'Philological accuracy (*xinyi*) vs. canonical liturgical dominance (*jiuyi*)',
    whySmartLearnersFallForIt:
      'Xuanzang brought superior Sanskrit manuscripts from Nālandā and introduced rigorous translation bureaus (*wu zhong bufan*).',
    exactDistinction:
      'Despite Xuanzang’s technical brilliance on *Yogācāra* and *Prajñā* (*Mahāprajñāpāramitā*), East Asian Buddhism overwhelmingly retained Kumārajīva’s *jiuyi* translations of the *Lotus*, *Vimalakīrti*, *Diamond*, and *Amitābha* sūtras because of their unmatched Chinese literary cadence.',
    primarySourceDisproof:
      'Compare Taishō canonical commentaries: Tiantai, Sanlun, Huayan, and Chan commentators overwhelmingly cite Kumārajīva’s *Lotus* (T262) and *Diamond* (T235) over Xuanzang’s T220.',
    quickDiagnosticTest:
      'Check which version of *Fahua Jing* or *Jin’gang Jing* is recited in Chinese/Japanese liturgy: Kumārajīva’s *jiuyi*, not Xuanzang’s *xinyi*.',
    argueToExposeIt:
      'Point out the irony: Xuanzang’s *Heart Sūtra* (T251) succeeded in liturgy precisely because it stayed concise like Kumārajīva, whereas his 600-fascicle *Mahāprajñāpāramitā* remained largely unread outside scholarship.',
  },
  {
    id: 'dist-jizang-two-realms',
    trapName: 'Treating Jizang’s Two Truths as Two Separate Metaphysical Realms (Jingdi)',
    subfield: 'sanlun-three-treatise',
    severity: 'Lethal',
    confusedPair: 'Two Truths as *yuedi* (pedagogical medicine) vs. *jingdi* (two ontological realms/objects)',
    whySmartLearnersFallForIt:
      'Western philosophy instinctively treats "truth" as correspondence to a realm of facts, making "Conventional vs. Ultimate Truth" look like Appearance vs. Noumenon.',
    exactDistinction:
      'Jizang’s *Erdi yi* explicitly attacks *Chengshi* scholastics for turning *sudi* and *zhendi* into *jingdi* (two objective realms); for Sanlun, *Erdi* are strictly *yuedi* (pedagogical principles for dissolving clinging) that vanish once *wusuode* is realized.',
    primarySourceDisproof:
      'Jizang, *Erdi yi* (T1854.45.78c–79a): "The Two Truths are *yuedi* (expressive teachings), not *jingdi* (objective principles/realms)."',
    quickDiagnosticTest:
      'Ask: Does the formulation leave *paramārtha* standing as an objective "realm" known by a subject? If yes, it fails Jizang’s *yuedi* test.',
    argueToExposeIt:
      'Remind opponents that turning "Ultimate Truth" into an object (*jing*) reproduces subject–object *yousuode* clinging.',
  },
  {
    id: 'dist-sengzhao-sarvastivada',
    trapName: 'Mistaking Sengzhao’s Wubuqian ("Things Do Not Migrate") for Sarvāstivāda Eternalism',
    subfield: 'sanlun-three-treatise',
    severity: 'Lethal',
    confusedPair: 'Sengzhao’s denial of a *migrating substance* across time vs. Sarvāstivāda *trikālāstitva* (past/future dharmas eternally exist)',
    whySmartLearnersFallForIt:
      'Sengzhao writes "past things stay in the past and do not vanish (*buqu*)"—sounding superficially like Sarvāstivāda "past dharmas still exist."',
    exactDistinction:
      'Sarvāstivāda posits real *svabhāva* in past, present, and future dharmas; Sengzhao’s *Wubuqian* denies *svabhāva* migration (*wuguo/wulai*), arguing precisely because every moment is dependently conditioned and empty (*buzhenkong*), no enduring entity travels from yesterday to today.',
    primarySourceDisproof:
      'Sengzhao, *Zhaolun*: read *Wubuqian lun* (T1858.45.151b) alongside *Buzhenkong lun* (152a), which explicitly strips all dharmas of self-nature (*svabhāva*).',
    quickDiagnosticTest:
      'Check whether "not going" denies an enduring substratum traveling across moments (Sengzhao) or affirms eternal *dravyasat* substance in the past (Sarvāstivāda).',
    argueToExposeIt:
      'Note that Ming monk Zhencheng’s *Wubuqian zhengliang lun* later stirred controversy precisely over this verbal ambiguity, which Sanlun/Huayan defenders resolved via *śūnyatā*.',
  },
  {
    id: 'dist-sanlun-nihilism-buddhanature',
    trapName: 'Assuming Sanlun Rejected the Doctrine of Buddha-Nature (Foxing)',
    subfield: 'sanlun-three-treatise',
    severity: 'Subtle',
    confusedPair: 'Sanlun apophatic *wusuode* vs. rejection of the *Nirvāṇa Sūtra* and *foxing*',
    whySmartLearnersFallForIt:
      'Introductory surveys label Sanlun "purely negative dialectics" before jumping to Tiantai/Huayan for positive Buddha-nature.',
    exactDistinction:
      'Jizang wrote an entire major chapter (*Foxing yi* in *Dasheng Xuanlun*) affirming Buddha-nature—defining its *True Cause* (*zhengyin*) as the *Neither-True-Nor-Conventional Middle Way* (*fei zhen fei su zhongdao*), salvaging *foxing* from substantialist *ātman* or *ālaya* reifications.',
    primarySourceDisproof:
      'Jizang, *Dasheng Xuanlun* Ch. 3 (*Foxing yi*, T1853.45.35b–39c).',
    quickDiagnosticTest:
      'Does Sanlun deny *foxing*, or deny the ten *substantialist* definitions of *foxing* while equating it with the Middle Way?',
    argueToExposeIt:
      'Cite *Dasheng Xuanlun* Ch. 3 directly: Jizang critiques *Dilun* and *Shelun* definitions of *foxing*, not Buddha-nature itself.',
  },
  {
    id: 'dist-tiantai-huayan-panjiao-confusion',
    trapName: 'Conflating Tiantai’s Five Periods & Eight Teachings with Huayan’s Five Teachings',
    subfield: 'tiantai-philosophy-zhiyi',
    severity: 'Classic',
    confusedPair: 'Tiantai *Wushi Bajiao* (*Lotus* at summit) vs. Huayan *Wujiao Shizong* (*Avataṃsaka* at summit)',
    whySmartLearnersFallForIt:
      'Both schools use "Five" (*Wushi* vs. *Wujiao*) and crown their hierarchy with a *Perfect/Round Teaching* (*Yuanjiao*).',
    exactDistinction:
      'Tiantai places *Avataṃsaka* in Period 1 ("fresh milk"—mixing Separate and Perfect, indigestible to śrāvakas) and crowns the *Lotus–Nirvāṇa* Period ("ghee") for *kaiquan xianshi*; Huayan inverts this, calling *Lotus* "Common One Vehicle" (*Tongjiao Yicheng*) and crowning *Avataṃsaka* alone as "Distinct One Vehicle" (*Biejiao Yicheng*).',
    primarySourceDisproof:
      'Zhiyi, *Fahua Xuanyi* (T1716) / Chegwan, *Tiantai Sijiaoyi* (T1931) vs. Fazang, *Wujiao zhang* (T1866.45.477a–482b).',
    quickDiagnosticTest:
      'Ask: Which sūtra sits at the absolute apex—*Lotus* (*kaiquan xianshi*) or *Avataṃsaka* (*biejiao yicheng*)?',
    argueToExposeIt:
      'Point out how both schools politely put the *rival’s* crown-jewel sūtra one step below their own!',
  },
  {
    id: 'dist-zhanran-animism',
    trapName: 'Reading Zhanran’s Wuqing Youxing ("Insentient Buddha-Nature") as Panpsychist Animism',
    subfield: 'tiantai-philosophy-zhiyi',
    severity: 'Subtle',
    confusedPair: 'Possessing *foxing* (non-dual *dharmatā*) vs. possessing sentient consciousness (*xinzhi / youqing*)',
    whySmartLearnersFallForIt:
      '"Tiles and grass have Buddha-nature" sounds like saying stones think, feel pain, and recite sūtras.',
    exactDistinction:
      'In *Jin’gang Pi*, Zhanran explicitly distinguishes *foxing* (Buddha-nature as indivisible *dharmatā* / Suchness) from *xinzhi* (sentient karmic mind): grass and tiles lack sense-organs and karmic volition, yet are non-dual with *yinian sanqian* Suchness.',
    primarySourceDisproof:
      'Zhanran, *Jin’gang Pi* (T1932.46.782c–784a): distinguishes *youqing* (sentient practice) from *foxing* (universal *dharmatā*).',
    quickDiagnosticTest:
      'Does the claim attribute *feelings/vows* to stones (panpsychism—wrong), or attribute *non-dual Suchness* without mind-matter boundary (Zhanran)?',
    argueToExposeIt:
      'Remind students that Zhanran denies insentient matter can practice precepts, while proving *dharmatā* cannot stop at skin-boundaries.',
  },
  {
    id: 'dist-zhili-xinge-license',
    trapName: 'Misreading Zhili’s Xing’e ("Inherent Evil") as Saying Buddhas Commit Evil Actions',
    subfield: 'tiantai-philosophy-zhiyi',
    severity: 'Lethal',
    confusedPair: '*Xing’e* (inherent potentiality of all realms in nature) vs. *xiu’e* (actualized karmic afflictions and harmful deeds)',
    whySmartLearnersFallForIt:
      'The phrase "even Buddhas possess inherent evil (*xing’e*)" looks shocking and antinomian out of context.',
    exactDistinction:
      'Siming Zhili’s *xing’e / xiu’e* distinction guarantees that Buddhas have *completely eradicated* all actualized defilements (*xiu’e*), while retaining the ontological structural inclusion of the lower realms (*xing’e*) solely so they can skillfully manifest in hells to liberate beings without becoming defiled.',
    primarySourceDisproof:
      'Siming Zhili, *Shi Bu’er Men Zhiyao Chao* (T1928) & *Guanyin Xuanyi Ji* (T1727): contrasts *xing’e* (unalterable *xingju* structure) with *xiu’e* (extinguished through *zhiguan*).',
    quickDiagnosticTest:
      'Check whether *xiu’e* (actualized evil) is affirmed (antinomianism—false) or completely severed while *xing’e* remains (Zhili’s *Shanjia* position).',
    argueToExposeIt:
      'Use the *actor’s repertoire* analogy: mastering tragic roles (*xing’e*) enables rescuing the audience without harboring malice (*xiu’e*).',
  },
  {
    id: 'dist-cidi-vs-yuanrong',
    trapName: 'Confusing Sequential Threefold Truth (Cidi Sandi) with Simultaneous Threefold Truth (Yuanrong Sandi)',
    subfield: 'tiantai-philosophy-zhiyi',
    severity: 'Subtle',
    confusedPair: 'Separate Teaching *cidi sandi* (step-by-step contemplation) vs. Perfect Teaching *yuanrong sandi* (instantaneous mutual identity)',
    whySmartLearnersFallForIt:
      'Both use the exact same three terms—Emptiness (*kong*), Provisionality (*jia*), and the Middle (*zhong*).',
    exactDistinction:
      'In Zhiyi’s *Fahua Xuanyi* and *Mohe Zhiguan*, the *Separate Teaching* (*biejiao*) contemplates Emptiness, Provisionality, and Middle sequentially (*cidi*, moving from *saṃsāra* → emptiness → provisional compassion → Middle), whereas the *Perfect Teaching* (*yuanjiao*) realizes all three simultaneously in a single thought-moment (*yixin sanguan*).',
    primarySourceDisproof:
      'Zhiyi, *Mohe Zhiguan* fasc. 3a (T1911.46.24b–25c): contrasts *cidi sanguan* with *yixin sanguan*.',
    quickDiagnosticTest:
      'Ask: Does the text require leaving *saṃsāra* into emptiness *first* and returning to provisionality *afterward* (*cidi*), or realizing all three in one flash (*yuanrong*)?',
    argueToExposeIt:
      'Remember Zhiyi’s *huafa sijiao*: *cidi sandi* = *Biejiao* (Separate), *yuanrong sandi* = *Yuanjiao* (Perfect).',
  },
  {
    id: 'dist-huayan-huai-destruction',
    trapName: 'Mistranslating Huai ("Distinctness") in Huayan’s Six Characteristics as Physical Demolition',
    subfield: 'huayan-totalistic-cosmology',
    severity: 'Subtle',
    confusedPair: '*Cheng/Huai* as "Integration / Preservation of Distinct Parts" vs. "Construction / Demolition of a House"',
    whySmartLearnersFallForIt:
      'In ordinary Chinese, *cheng* means "built/completed" and *huai* means "broken/destroyed."',
    exactDistinction:
      'In Fazang’s *Wujiao zhang* Ch. 10, *cheng* means the parts actively integrate to form the whole house, while *huai* means each part abides in its own distinct, unmelted self-boundary (rafters stay rafters, tiles stay tiles)—without *huai*, parts would dissolve into mush and *cheng* could not stand!',
    primarySourceDisproof:
      'Fazang, *Huayan Wujiao zhang* Ch. 10 (T1866.45.508b): defines *huai* as each condition remaining in its own dharma-locus (*zhuxian zifa*, not mutually dissolving).',
    quickDiagnosticTest:
      'Does *huai* mean the house collapses into rubble (wrong), or that rafters retain their distinctness while forming the house (correct)?',
    argueToExposeIt:
      'Quote Fazang’s key paradox: precisely because every rafter stays distinct (*huai*), the house stands integrated (*cheng*).',
  },
  {
    id: 'dist-shishi-without-lishi',
    trapName: 'Quoting Indra’s Net (Shishi Wu’ai) Without Its Logical Prerequisite Lishi Wu’ai',
    subfield: 'huayan-totalistic-cosmology',
    severity: 'Classic',
    confusedPair: 'Ontologically grounded *shishi wu’ai* (via *śūnyatā/li*) vs. naive cosmic interconnectedness ("everything touches everything")',
    whySmartLearnersFallForIt:
      'Popular books cite Indra’s Net as a poetic ecology metaphor without reading Dushun or Fazang’s causal proofs.',
    exactDistinction:
      'If phenomena possessed *svabhāva* (rigid boundaries), they could only bump into each other externally; *shishi wu’ai* is logically impossible without *lishi wu’ai* (each phenomenon being 100% empty of self-nature, *li*).',
    primarySourceDisproof:
      'Dushun, *Fajie Guanmen* (requires *Zhenkong* and *Lishi wu’ai* as Contemplations 1–2 before *Zhoubian hanrong*); Fazang, *Jinshizi zhang* Sec. 2.',
    quickDiagnosticTest:
      'Ask: *Why* can a mustard seed contain Mount Sumeru in Huayan? If the answer omits emptiness/*li*, the explanation collapses.',
    argueToExposeIt:
      'Remind students: in the *Fourfold Dharmadhātu*, Level 4 (*shishi wu’ai*) rests squarely on Level 3 (*lishi wu’ai*) and Level 2 (*li* = *śūnyatā*).',
  },
  {
    id: 'dist-fazang-chengguan-shift',
    trapName: 'Flattening Fazang and Chengguan Into Identical Mind-Monists',
    subfield: 'huayan-totalistic-cosmology',
    severity: 'Lethal',
    confusedPair: 'Fazang’s *dharmadhātu*-causation focus (*Tanxuan ji*) vs. Chengguan & Zongmi’s *One True Mind* (*yixin*) synthesis with Chan',
    whySmartLearnersFallForIt:
      'Because Chengguan coined the label *Fourfold Dharmadhātu* while commenting on Dushun and Fazang, textbooks blend all Huayan patriarchs together.',
    exactDistinction:
      'Fazang revised Zhiyan’s *Ten Mysterious Gates* by *removing* "Only-Mind Rotation" (*weixin huizhuan*) to foreground structural *dharmadhātu* interdependence (*zhuban yuanming*); a century later, Chengguan and Zongmi shifted the axis back toward *One True Mind* (*yixin*) to synthesize Huayan with Southern Chan.',
    primarySourceDisproof:
      'Compare Fazang’s *New Ten Gates* (*Tanxuan ji*, T1733.35.123a) with Chengguan’s *Fajie Xuanjing* (T1883) and Zongmi’s *Chanyuan Zhuquanji Duxu* (T2015).',
    quickDiagnosticTest:
      'Check whether *shishi wu’ai* is derived from *Six-Condition* causal reciprocity (Fazang) or grounded explicitly in *One True Mind* (*yixin*, Chengguan/Zongmi).',
    argueToExposeIt:
      'Point out Fazang’s deliberate deletion of *weixin huizhuan* in the *New Ten Gates*—the clearest textual proof of his distinction from Chengguan/Zongmi.',
  },
  {
    id: 'dist-huiyuan-vs-shandao-nianfo',
    trapName: 'Equating Lushan Huiyuan’s Mount Lu Nianfo with Shandao’s Oral Chengming Nianfo',
    subfield: 'pure-land-jingtu',
    severity: 'Classic',
    confusedPair: 'Huiyuan’s 402 CE *guanxiang/pratyutpanna* visualization samādhi vs. Shandao’s 7th-century vocal *chengming* for *fanfu*',
    whySmartLearnersFallForIt:
      'Both are revered as founding patriarchs of Chinese Pure Land (*Jingtu*) and both used the term *nianfo*.',
    exactDistinction:
      'In 402 CE, Huiyuan’s White Lotus Society practiced elite *buddhānusmṛti* (*Banzhou sanmei*) visualization to behold Amitābha in deep *samādhi*; two centuries later, Daochuo and Shandao shifted *nianfo* into universal vocal recitation (*chengming*) accessible to distressed ordinary beings (*fanfu*) without meditative virtuosity.',
    primarySourceDisproof:
      'Huijiao, *Gaoseng zhuan* (Huiyuan biography, T2059) vs. Shandao, *Guan Wuliangshoufo jing shu* (T1753.37.272b).',
    quickDiagnosticTest:
      'Does *nianfo* here mean concentrated visual *samādhi* (Huiyuan) or single-minded vocal recitation aligned with the 18th Vow (Shandao)?',
    argueToExposeIt:
      'Recall the semantic shift of the word *nian* (念): from *smṛti* ("recollecting/visualizing in samādhi") to *chengming* ("calling the Name aloud").',
  },
  {
    id: 'dist-chinese-dual-vs-japanese-senju',
    trapName: 'Projecting Japanese Single-Practice Senju Nenbutsu Back onto Late Tang/Song Pure Land',
    subfield: 'pure-land-jingtu',
    severity: 'Subtle',
    confusedPair: 'Shandao → Hōnen/Shinran exclusive *senju* lineage vs. mainstream Chinese *Chanjing Shuangxiu* (Yongming Yanshou)',
    whySmartLearnersFallForIt:
      'English surveys of Pure Land rely heavily on Japanese Jōdo/Jōdo Shinshū translations, making Shandao look like the end of Chinese Pure Land.',
    exactDistinction:
      'While Shandao’s exclusive emphasis inspired Hōnen and Shinran in Japan, mainstream Chinese Buddhism from Song through Ming–Qing followed Yongming Yanshou’s *Chanjing Shuangxiu* ("Dual Practice of Chan and Pure Land"), harmonizing *Weixin Jingtu* meditation with vocal *nianfo*.',
    primarySourceDisproof:
      'Yongming Yanshou, *Wanshan Tonggui Ji* (T2017) & Ming–Qing Pure Land patriarchs (Zhuhong, Ouyi Zhixu).',
    quickDiagnosticTest:
      'Ask: Does the Chinese author reject Chan meditation (Japanese *senju* trajectory) or fuse Chan insight and Pure Land vows (*chanjing shuangxiu*)?',
    argueToExposeIt:
      'Note that Shandao’s *Guanjing shu* was nearly lost in late imperial China until rediscovered from Japan by Yang Wenhui in the late 19th century!',
  },
  {
    id: 'dist-shandao-sincere-perfectionism',
    trapName: 'Misreading Shandao’s "Sincere Mind" (Zhichengxin) as Moral Perfectionism',
    subfield: 'pure-land-jingtu',
    severity: 'Subtle',
    confusedPair: 'Genuine non-hypocritical honesty (*zhichengxin* + *ji shenxin*) vs. achieving sinless purity prior to *nianfo*',
    whySmartLearnersFallForIt:
      'Confucian and everyday readings of "Sincere Mind" (*cheng*) imply moral perfection and mastering one’s passions first.',
    exactDistinction:
      'Shandao explicitly defines *zhichengxin* against outward pretense (*wai xian xian shan... nei huai xujia*) and pairs it with *erzhong shenxin*: true sincerity *begins* by honestly recognizing oneself as a greed-and-anger-ridden *fanfu* totally dependent on Amitābha’s Vow.',
    primarySourceDisproof:
      'Shandao, *Guan Wuliangshoufo jing shu* fasc. 4 (T1753.37.270c–271b).',
    quickDiagnosticTest:
      'Does the interpretation require eliminating afflictions *before* trusting the Vow (violating *fanfu* soteriology), or admitting helplessness honestly *within* the Vow?',
    argueToExposeIt:
      'Cite *erzhong shenxin*: if you waited until you were morally pure, you would lack the first half of *Deep Mind* (*ji shenxin*)!',
  },
  {
    id: 'dist-han-yu-daotong-irony',
    trapName: 'Missing the Chan Lineage Debt Inside Han Yu’s Anti-Buddhist Daotong',
    subfield: 'buddhist-confucian-daoist-debates',
    severity: 'Subtle',
    confusedPair: 'Han Yu’s anti-foreign rhetoric (*Yuan Dao*) vs. his structural borrowing of Chan patriarchal transmission (*Daotong*)',
    whySmartLearnersFallForIt:
      'Han Yu’s *Memorial on the Bone of the Buddha* is so fiercely xenophobic that readers assume his positive Confucian program had zero Buddhist influence.',
    exactDistinction:
      'Classical Confucianism had no unbroken esoteric "mind-to-mind lineage" bypassing centuries of silence; Han Yu’s *Yuan Dao* narrative (Yao → Shun → Yu → Tang → Wen/Wu → Zhougong → Confucius → Mencius, interrupted until Han Yu) directly mimicked Tang Chan’s *fasi* patriarchal transmission charts.',
    primarySourceDisproof:
      'Han Yu, *Yuan Dao* 原道 (contrasting with Tang Chan *Baolin zhuan* / *Lidai Fabao ji* lineage constructs, analyzed by Charles Hartman & T.H. Barrett).',
    quickDiagnosticTest:
      'Spot the structural shift from *institutional classicism* (Han dynasty *Jingxue*) to *personal sage-to-sage lineage* (*Daotong*): that template came from Tang Chan.',
    argueToExposeIt:
      'Also note Han Yu’s personal friendship with Chan master Dadian during his Chaozhou exile—showing polemic and intellectual borrowing coexisted.',
  },
  {
    id: 'dist-zhuxi-huayan-paradox',
    trapName: 'Assuming Cheng–Zhu Neo-Confucianism Either Rejected All Buddhism or Secretly Agreed with Śūnyatā',
    subfield: 'buddhist-confucian-daoist-debates',
    severity: 'Lethal',
    confusedPair: 'Structural adoption of Huayan *li/shi* (*li yi fen shu*) vs. fierce ontological and ethical rejection of Buddhist *kong* and *chujia*',
    whySmartLearnersFallForIt:
      'Seeing Zhu Xi use the Buddhist "moon in ten thousand rivers" metaphor tempts readers to call Neo-Confucianism "crypto-Buddhism."',
    exactDistinction:
      'Cheng Yi and Zhu Xi consciously adapted Huayan’s *li/shi* architecture to solve how moral *Heavenly Principle* (*Tianli*) is one yet varied across things (*li yi fen shu*), while genuinely rejecting Buddhist *śūnyatā* (which Zhu Xi viewed as nihilistic erasure of real moral *li*) and monastic celibacy.',
    primarySourceDisproof:
      'Zhu Xi, *Zhuzi Yulei* Ch. 126 (*Shi shi*, On Buddhism): explicitly distinguishes Confucian *real* *li* from Buddhist "emptiness" (*kong*).',
    quickDiagnosticTest:
      'Check whether *li* denotes relational emptiness of fixed essence (Huayan) or substantial cosmic-moral normativity inherent in *qi* (Zhu Xi).',
    argueToExposeIt:
      'Use Zhu Xi’s own slogan: "Confucian *li* is real (*shi*); Buddhist *kong* treats principle as an obstacle (*yi li wei zhang*)."',
  },
  {
    id: 'dist-qixinlun-weishi-conflation',
    trapName: 'Conflating Dasheng Qixinlun with Xuanzang’s Cheng Weishi Lun as One "Chinese Yogācāra"',
    subfield: 'weishi-and-xingqi-debates',
    severity: 'Lethal',
    confusedPair: '*Dasheng Qixinlun* (*tathāgatagarbha* fused with *ālaya*; *zhenru neixun*) vs. *Cheng Weishi Lun* (inert *tathatā*; *ālaya* seeds; *wu zhongxing*)',
    whySmartLearnersFallForIt:
      'Both texts prominently analyze *ālayavijñāna*, *vāsanā* ("perfuming" *xunxi*), and *awakening from ignorance*, and both are grouped loosely under "mind-oriented Mahāyāna."',
    exactDistinction:
      'In *Cheng Weishi Lun*, *tathatā* is strictly unconditioned and cannot perfume or originate dharmas (*bu suiyuan*), and *agotra* beings never attain Buddhahood; in *Dasheng Qixinlun*, *tathatā* actively perfumes ignorance from within (*zhenru neixun*), guaranteeing universal *benjue* Buddhahood.',
    primarySourceDisproof:
      'Compare *Dasheng Qixinlun* (T1666.32.576a–578a) with *Cheng Weishi Lun* fasc. 2 & 8 (T1585) and Fazang’s *Wujiao zhang* Ch. 9.',
    quickDiagnosticTest:
      'Apply the 1-second test: Does *Suchness* (*tathatā*) perfume ignorance? Yes = *Qixinlun/Huayan*; No = *Cheng Weishi Lun*.',
    argueToExposeIt:
      'Point out that Xuanzang’s disciples considered *Qixinlun* doctrinally incompatible with Dharmapāla’s *Weishi*, while Fazang ranked *Qixinlun* *above* *Weishi*!',
  },
  {
    id: 'dist-yinming-dharmakirti',
    trapName: 'Reading Dharmakīrti’s Epistemology Anachronistically into Tang Chinese Yinming Logic',
    subfield: 'weishi-and-xingqi-debates',
    severity: 'Lethal',
    confusedPair: 'Tang *Yinming* (*Dignāga* & *Śaṅkarasvāmin* 3-part *sanzhi*) vs. Indo-Tibetan *Pramāṇa* (*Dharmakīrti’s* *Pramāṇavārttika*)',
    whySmartLearnersFallForIt:
      'Standard Buddhist philosophy courses treat "Buddhist logic" as a single Dignāga–Dharmakīrti continuum.',
    exactDistinction:
      'Xuanzang left India (645 CE) just as Dharmakīrti’s career was beginning; consequently, Xuanzang translated Dignāga’s *Nyāyamukha* and Śaṅkarasvāmin’s *Nyāyapraveśa* (*Ruzhengli lun*), never Dharmakīrti! Tang *Yinming* focused on three-membered debate syllogisms (*zong–yin–yu*) and 33 fallacies, diverging sharply from Tibetan Dharmakīrtian *apoha/arthakriyā* epistemology.',
    primarySourceDisproof:
      'Xuanzang, *Yinming Ruzhengli Lun* (T1630) & Kuiji, *Yinming Dashu* (T1840)—zero translations of Dharmakīrti in the Tang Chinese canon.',
    quickDiagnosticTest:
      'Check whether the text invokes *Dharmakīrti’s seven treatises* / *causal efficacy* (*arthakriyā*) (Tibetan *tshad ma*—false for Tang China) or Śaṅkarasvāmin’s *33 fallacies* and Xuanzang’s *Weishi biliang* (Tang *yinming*).',
    argueToExposeIt:
      'Remind learners of 645 CE: Xuanzang brought back *Dignāga*, not *Dharmakīrti*—just as Yijing later noted Dharmakīrti’s rising fame in India too late to alter Tang *Weishi*.',
  },
  {
    id: 'dist-kuiji-vs-woncheuk',
    trapName: 'Assuming All Tang Weishi Masters Agreed with Kuiji’s Strict Agotra Exclusion',
    subfield: 'weishi-and-xingqi-debates',
    severity: 'Subtle',
    confusedPair: 'Kuiji’s orthodox *Ci’en* lineage (*wu zhongxing* rigor) vs. Woncheuk’s *Ximing* lineage (Paramārtha/*Ekayāna* mediation)',
    whySmartLearnersFallForIt:
      'Because Kuiji co-authored *Cheng Weishi Lun* with Xuanzang and founded the dominant *Ci’en* school, Woncheuk is often omitted from Chinese surveys.',
    exactDistinction:
      'Xuanzang’s Silla disciple Woncheuk (*Jie Shenmijing Shu*) bridged Dharmapāla’s *Weishi* with Paramārtha’s older *Shelun* scholarship and *Ekayāna* sympathies—provoking fierce polemics from Kuiji’s successors (Huizhao, Zhizhou) even as Woncheuk’s commentary achieved canonical influence in Dunhuang and Tibet.',
    primarySourceDisproof:
      'Woncheuk, *Jie Shenmijing Shu* (X21 / Derge Tanjur) vs. Huizhao, *Cheng Weishi Lun Liaoyi Deng* (T1832).',
    quickDiagnosticTest:
      'Ask: Does this Tang Yogācāra commentary harmonize *Weishi* with Paramārtha/*Ekayāna* (Woncheuk’s *Ximing* branch) or enforce pure Dharmapāla exclusion (Kuiji’s *Ci’en* branch)?',
    argueToExposeIt:
      'Highlight Woncheuk’s remarkable afterlife: attacked by Kuiji’s heirs in Chang’an, yet translated into Tibetan by Chödrub and revered by Tsongkhapa!',
  },
];
