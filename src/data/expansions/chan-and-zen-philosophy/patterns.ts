import type {
  CrossConnection,
  KeyDistractor,
  RecurringPattern,
} from '../../../types/philosophy.ts';

export const addedPatterns: RecurringPattern[] = [
  {
    name: 'Grammatical & Syntactic Subversion of Reifying Metaphysics',
    subfield: 'japanese-zen-dogen',
    mechanics:
      'Rather than inventing an esoteric private vocabulary, masters from Dōgen back to Yunmen and Mazu twist classical Chinese syntax—turning nouns into verbs, predicates into subjects, and possessive verbs (*you*, "to have") into equational copulas (*shitsuu*, "whole-being is Buddha-nature")—so language itself performs non-duality.',
    canonicalExamples: [
      'Dōgen, Shōbōgenzō "Busshō" (*shitsuu* re-parsing of *Mahāparinirvāṇa Sūtra*)',
      'Mazu’s *jixin jifo* → *feixin feifo* pivot',
      'Zhaozhou’s "Does a dog have Buddha-nature?" — *Wu!*',
    ],
    recognitionCue:
      'Watch for a familiar canonical scripture quoted verbatim, followed by an unexpected grammatical break or reversal that dissolves a substance–attribute split.',
    teachingHook:
      'In Chan and Zen, grammar is ontology: changing "beings *have* Buddha-nature" to "whole-being *is* Buddha-nature" kills *ātman*-essentialism in one stroke.',
    linkedConceptIds: ['dogen-bussho-shitsuu', 'dogen-shinjin-datsuraku-kattō', 'mazu-feixin-feifo'],
  },
  {
    name: 'Vertical Cutting vs. Polar Choreography Across Rival Lineages',
    subfield: 'linji-caodong-polarity',
    mechanics:
      'Across Tang and Song Chan, two complementary pedagogical geometries recur: the Linji/Dahui vertical thrust that severs dualistic fixation instantaneously (Shouts, *siliujian*, *huatou* "Wu"), and the Caodong/Hongzhi horizontal integration that holds Absolute (*zheng*/*mo*) and Relative (*pian*/*zhao*) in mutual resonance until hierarchy dissolves.',
    canonicalExamples: [
      'Linji’s Four Shouts & *siliujian* vs. Dongshan’s Five Ranks',
      'Dahui’s *kanhua* Great Doubt vs. Hongzhi’s *mozhao* Silent Illumination',
      'Hakuin’s graduated Rinzai kōan curriculum vs. Dōgen’s *shikantaza*',
    ],
    recognitionCue:
      'Whenever a tradition splits over whether to "break through" or "embody as-is," check whether both methods target the exact same dualism from opposite angles.',
    teachingHook:
      'Linji breaks the mirror so you stop worshipping reflections; Dongshan shows the reflection and the mirror are never two.',
    linkedConceptIds: [
      'linji-siliujian-four-considerations',
      'dongshan-five-ranks',
      'mozhao-silent-illumination',
      'kanhua-huatou-great-doubt',
    ],
  },
  {
    name: 'Diagnostic Asymmetry: Tailoring Antidotes to the Listener’s Clinging',
    subfield: 'hongzhou-iconoclasm',
    mechanics:
      'Chan masters refuse to issue context-free propositional dogmas; statements function like targeted medical prescriptions (*duibing faya*) where opposite assertions ("Mind is Buddha" vs. "Neither mind nor Buddha"; "Has Buddha-nature" vs. "Wu") cure opposite diseases (self-doubt vs. complacency).',
    canonicalExamples: [
      'Mazu explaining why he shifted from *jixin jifo* to *feixin feifo* ("to stop the baby crying")',
      'Zhaozhou answering "No" (*Wu*) to one monk and "Yes" (*You*) to another on dog Buddha-nature',
      'Linji’s Four Considerations (*siliujian*) snatching person vs. snatching environment',
    ],
    recognitionCue:
      'Look for the same master giving flatly contradictory answers to identical questions in adjacent episodes.',
    teachingHook:
      'Ask students: "Did Zhaozhou change his metaphysical theory between Case 1’s ‘No’ and the ‘Yes’ variant?" No—he changed patients.',
    linkedConceptIds: [
      'mazu-feixin-feifo',
      'zhaozhou-mu-cypress',
      'linji-siliujian-four-considerations',
    ],
  },
  {
    name: 'Non-Instrumental Praxis: Collapsing Means and End',
    subfield: 'japanese-zen-dogen',
    mechanics:
      'From Huineng’s lamp–light simile (*dinghui dengchi*) to Dōgen’s *shushō-ittō* and Bankei’s Unborn, authentic Zen repeatedly dismantles *teleological* meditation—practice viewed as a temporal tool to manufacture a future enlightenment—insisting awakening is enacted inside the posture and ethical act itself.',
    canonicalExamples: [
      'Nanyue Huairang polishing a roof-tile to mirror Mazu’s sitting',
      'Huineng’s *Liuzu tanjing* §13: *samādhi* is the lamp, *prajñā* is its light',
      'Dōgen’s *Shōbōgenzō* "Bendōwa": *shushō-ittō* (oneness of practice and verification)',
    ],
    recognitionCue:
      'Parables attacking "polishing a brick into a mirror" or seeking Buddha outside the present activity of sitting, walking, or listening.',
    teachingHook:
      'If practice is merely a ladder you kick away after climbing, then practice itself becomes alienated drudgery; in Zen, each step *is* the summit.',
    linkedConceptIds: ['dinghui-dengchi', 'dogen-shusho-itto', 'hongzhou-ordinary-mind'],
  },
  {
    name: 'Asymmetric Twofold Awakening: Sudden Insight + Gradual Integration',
    subfield: 'korean-seon-chinul',
    mechanics:
      'To reconcile unconditioned Buddha-nature with persistent karmic habits (*xiguan* / *seupki*), major thinkers distinguish instantaneous recognition of true nature (*dunwu* / *haeo*) from lifelong cultivation (*jianxiu* / *chŭng’o* / *gogo no shugyō*) that dissolves residual conditioning without turning awakening into a gradual artifact.',
    canonicalExamples: [
      'Guifeng Zongmi’s *dunwu jianxiu* (following Shenhui’s lineage)',
      'Bojo Chinul’s *Susim-gyŏl* (*tono chŏmsu* via *haeo* and *chŏmsu*)',
      'Hakuin Ekaku’s post-*kenshō* *gogo no shugyō* (*Orategama*)',
    ],
    recognitionCue:
      'Analogies of a newborn prince already royal yet needing education, or the sun breaking through clouds while morning frost melts slowly.',
    teachingHook:
      'Distinguish *ontological* suddenness (your nature is never manufactured) from *phenomenological* maturation (habits still take time to clear).',
    linkedConceptIds: [
      'sudden-vs-gradual',
      'zongmi-chan-typology',
      'chinul-tono-chomsu',
      'hakuin-koan-taigi-gogo',
    ],
  },
  {
    name: 'Textual Iconoclasm Built Upon Deep Canonical Mastery',
    subfield: 'song-kanhua-mozhao',
    mechanics:
      'Despite slogans like "not founded upon words and letters" (*buli wenzi*), Chan’s sharpest anti-conceptualists were elite textual exegetes who weaponized sūtras—especially *Vajracchedikā*, *Vimalakīrti*, *Laṅkāvatāra*, and *Avataṃsaka*—to critique scholastic attachment from inside the canon.',
    canonicalExamples: [
      'Huangbo’s *Chuanxin fayao* saturated with *Vajracchedikā* and *Vimalakīrti* allusions',
      'Dahui Zonggao’s literate correspondence with Song scholar-officials (*Dahui shu*)',
      'Chinul’s *Wŏndon sŏngbul-lon* fusing Li Tongxuan’s *Avataṃsaka* exegesis with *Seon*',
    ],
    recognitionCue:
      'When a supposedly "anti-scriptural" passage quotes three Mahāyāna sūtras in two paragraphs to tell you not to cling to sūtras.',
    teachingHook:
      'Chan does not burn books out of ignorance; it burns conceptual crutches *after* mastering what the books point toward.',
    linkedConceptIds: [
      'lankavatara-to-diamond-shift',
      'live-word-vs-dead-word',
      'chinul-hwaeom-seon-bridge',
    ],
  },
  {
    name: 'Hagiographical Retrojection as Sectarian Legitimation',
    subfield: 'proto-chan-east-mountain',
    mechanics:
      'Modern Dunhuang and Song philology reveals a recurrent historiographical pattern: later factions project their polemical ideals backward onto silent patriarchs—turning Northern-style contemplation manuals into anti-gradualism, inventing the 28-patriarch chain, and fabricating Tang monastic codes (*qinggui*) in the Song.',
    canonicalExamples: [
      'Shenhui’s 732 CE Huatai revision of Huineng vs. Shenxiu',
      'Song *Chanyuan qinggui* (1103) retrojecting Pure Rules onto Tang Baizhang',
      'Zongbao’s 1291 *Platform Sūtra* expanding and smoothing Dunhuang Pelliot/Stein recensions',
    ],
    recognitionCue:
      'Compare sixth-to-eighth-century Dunhuang manuscripts against tenth-to-thirteenth-century printed *denglu* compendia.',
    teachingHook:
      'Chan’s golden Tang age was partly forged in Song printing houses—learning *how* legends were built illuminates what Song masters truly valued.',
    linkedConceptIds: [
      'lengqie-shizi-ji-historiography',
      'dunhuang-platform-philology',
      'baizhang-qinggui-work',
      'song-yulu-gongan-anthologies',
    ],
  },
  {
    name: 'Internalization of Precepts, Repentance & Ritual Within Mind-Nature',
    subfield: 'platform-sutra-sudden-gradual',
    mechanics:
      'Rather than abolishing monastic liturgy, Chan reinterprets external rituals—taking refuge, confession, precepts, and bodhisattva vows—as direct realizations of the Three Bodies (*trikāya*) and non-arising self-nature (*wuxiang jie*), uniting Vinaya accountability with sudden insight.',
    canonicalExamples: [
      'Huineng’s Formless Precepts & Three Refuges in *Liuzu tanjing* §§20–24',
      'Bodhidharma’s *Erru sixing lun* grounding contemplation in *xingru* ethical endurance',
      'Eisai’s *Kōzen gokokuron* insisting Zen revival requires strict Vinaya precepts',
    ],
    recognitionCue:
      'Reframing external ritual objects ("Buddha, Dharma, Saṅgha" or "repentance") as awakened awareness, purity, and harmony within one’s own mind.',
    teachingHook:
      'Chan did not discard Buddhist ethics; it relocated their center of gravity from external transaction to non-dual intention.',
    linkedConceptIds: ['erru-sixing', 'platform-sutra-wunian', 'baizhang-wild-fox'],
  },
  {
    name: 'Shifting Epistemic Friction: From Conceptual Meaning (Huayi) to Live Word (Huatou)',
    subfield: 'song-kanhua-mozhao',
    mechanics:
      'To prevent *gōng’an* dialogues from degenerating into literary riddles (*wenzi chan*), Song *kanhua* isolates the razor-edge before semantic interpretation (*huatou*, "head of speech") and amplifies *dayiqing* (Great Doubt) until discursive intellect (*ŭiji*) collapses under its own weight.',
    canonicalExamples: [
      'Dahui burning Yuanwu’s *Biyan lu* woodblocks to curb intellectual imitation',
      'Dahui’s instructions on Zhaozhou’s "Wu" (banning eight standard interpretive errors)',
      'Chinul’s *Kanhwa gyŏrŭi-ron* contrasting *hwalgu* (live word) with *sagu* (dead word)',
    ],
    recognitionCue:
      'Explicit prohibitions against interpreting a kōan symbolically, logically, or through Buddhist doctrinal categories (*ŭiji*).',
    teachingHook:
      'A *huatou* is not a puzzle with a clever philosophical answer waiting at the back of the book; it is a crowbar prying off conceptual clinging.',
    linkedConceptIds: [
      'kanhua-huatou-great-doubt',
      'live-word-vs-dead-word',
      'three-essentials-of-huatou',
      'chinul-kanhwa-conversion',
    ],
  },
  {
    name: 'Anti-Antinomian Guardrail: Awakening Never Exempts Causality',
    subfield: 'hongzhou-iconoclasm',
    mechanics:
      'Whenever radical non-duality ("ordinary mind," "no merit," "nothing to do") tempts students toward moral laxity or fatalism, Chan inserts a fierce karmic corrective: awakening means seeing emptiness *within* causal interdependence (*bumei yinguo*), never escaping causal responsibility (*buluo yinguo*).',
    canonicalExamples: [
      'Baizhang’s Wild Fox Kōan (*Wumenguan* Case 2: *buluo* vs. *bumei yinguo*)',
      'Dōgen’s *Shōbōgenzō* "Jinshin inga" ("Deep Faith in Causality") & "Daishugyō"',
      'Bodhidharma’s *bao yuan xing* (enduring karmic retribution without resentment)',
    ],
    recognitionCue:
      'Fierce polemics against claiming "enlightenment transcends good and evil" or "karma does not touch the awakened."',
    teachingHook:
      'One Chinese character—*luo* ("fall into") vs. *mei* ("be blind to")—separates authentic Madhyamaka–Chan from reckless spiritual bypassing.',
    linkedConceptIds: ['baizhang-wild-fox', 'erru-sixing', 'dogen-shusho-itto'],
  },
  {
    name: 'The Trap of Subtle Reification: Guarding Mind vs. Non-Abiding',
    subfield: 'proto-chan-east-mountain',
    mechanics:
      'Across early Chan, an inner tension drives doctrinal evolution: meditative techniques that stabilize awareness (*shouxin*, *kanxin*, *jingzuo*) risk quietly turning "pure mind" into a subtle watched object, prompting corrective waves (*wunian*, *wuxin*, *hishiryō*) that dissolve the watcher itself.',
    canonicalExamples: [
      'Daoxin/Hongren’s *shouxin* ("guarding mind") vs. Huineng’s *wuzhu* ("non-abiding")',
      'Shenxiu’s mirror-wiping metaphor vs. Huineng’s *benlai wu yiwu* ("nothing from the start")',
      'Huangbo’s warning against seeking Buddha through *mind* ("using mind to seek mind")',
    ],
    recognitionCue:
      'Critiques targeting not gross defilements, but subtle meditative attachments to "purity," "stillness," or "being the observer."',
    teachingHook:
      'Chan’s history is a staircase of self-critique: each generation catches the previous generation’s subtle objectification of awareness.',
    linkedConceptIds: [
      'east-mountain-shouxin',
      'shenxiu-northern-guanxin',
      'huangbo-one-mind-wuxin',
    ],
  },
  {
    name: 'Soteriological Continuity Across Doctrinal Pluralism (Seon–Gyo Synthesis)',
    subfield: 'korean-seon-chinul',
    mechanics:
      'Rather than declaring war on sūtra scholasticism (*Gyo*), Korean *Seon* repeatedly constructs explicit bridges showing how Huayan totality (*Hwaeom*) maps intellectually what *Seon* realizes directly, assigning each a non-competitive pedagogical tier (*haeo* → *chŭng’o*).',
    canonicalExamples: [
      'Chinul’s *Wŏndon sŏngbul-lon* pairing Li Tongxuan’s *Hwaeom* with *Seon* sudden insight',
      'Chinul’s *Kanhwa gyŏrŭi-ron* positioning *kanhwa* for advanced elimination of *ŭiji*',
      'Sŏsan Hyujŏng’s *Sŏn’ga kwigam* ("*Gyo* is the Buddha’s words; *Seon* is the Buddha’s mind")',
    ],
    recognitionCue:
      'Distinctions between doctrinal understanding (*haeo*) and experiential verification (*chŭng’o*) that honor scriptures as entry maps while insisting *Seon* completes the journey.',
    teachingHook:
      'Korea’s genius was refusing China’s bitter *Chan* vs. *Huayan* turf war and instead writing the manual for how both belong together.',
    linkedConceptIds: [
      'chinul-hwaeom-seon-bridge',
      'chinul-kanhwa-conversion',
      'gusan-seonmun-gyo-conflict',
      'hyujeong-seon-gyo-synthesis',
    ],
  },
  {
    name: 'Radical Phenomenal Affirmation: Emptiness as Concrete Particularity',
    subfield: 'hongzhou-iconoclasm',
    mechanics:
      'Chan refuses to locate the Absolute in a transcendent realm behind sensory particulars; when asked about Buddha or the ultimate truth, masters point straight at ordinary phenomena—cypress trees, tea, bowls, spring blossoms, mountains and rivers—because *dharmatā* exists nowhere outside concrete *dharmas*.',
    canonicalExamples: [
      'Zhaozhou: "Wash your bowl!" and "The cypress tree in the courtyard"',
      'Yunmen: "Every day is a good day" (*riri shi haori*)',
      'Dōgen’s *Shōbōgenzō* "Sansuikyō" ("Mountains and Waters Sūtra") & "Keisei sanshoku"',
    ],
    recognitionCue:
      'Replies that pivot from abstract metaphysical nouns ("What is the Dharma-body?") to immediate sensory tasks or natural landscapes.',
    teachingHook:
      'In Zen, the opposite of illusion is not an invisible heaven—it is this cup of tea seen without egoic overlay.',
    linkedConceptIds: ['zhaozhou-mu-cypress', 'shitou-cantongqi', 'dogen-genjokoan'],
  },
  {
    name: 'Temporality Unbound: Every Moment as Complete Passage (Kyōryaku)',
    subfield: 'japanese-zen-dogen',
    mechanics:
      'Against linear time as an empty container through which things slide toward future enlightenment, Dōgen identifies existence and time (*uji*): each momentary occasion (*nikon*) simultaneously stands complete in itself ("firewood does not become ash") while dynamically transitioning (*kyōryaku*) across past, present, and future.',
    canonicalExamples: [
      'Dōgen, *Shōbōgenzō* "Genjōkōan": firewood and ash each occupy their own *dharma*-position (*jūhōi*)',
      'Dōgen, *Shōbōgenzō* "Uji": "Pine is time, bamboo is time; passage (*kyōryaku*) moves from today to yesterday"',
      'Yunmen’s *riri shi haori* and Linji’s "one thought-moment" immediacy',
    ],
    recognitionCue:
      'Paradoxical statements denying that spring *turns into* summer or firewood *becomes* ash while affirming dynamic movement (*kyōryaku*).',
    teachingHook:
      'If enlightenment is always scheduled for "later," you’ve already missed *uji*: time isn’t a river carrying you—you are time itself.',
    linkedConceptIds: ['dogen-uji-being-time', 'dogen-genjokoan', 'dogen-shusho-itto'],
  },
  {
    name: 'Ecological & Institutional Grounding: Labor, Place & Lineage Stewardship',
    subfield: 'korean-seon-chinul',
    mechanics:
      'Chan and Zen survive not as disembodied philosophical ideals but through concrete socio-monastic institutions—Nine Mountains sanctuaries, Baizhang-style agricultural self-sufficiency, *Chŏnghye* reform communities, and Song state-chartered public monasteries—binding contemplative philosophy to shared labor and place.',
    canonicalExamples: [
      'Baizhang’s "A day without work is a day without food" (*yiri buzuo yiri bushi*)',
      'Chinul’s *Chŏnghye* Compact (*Kwon su Chŏnghye kyŏlsa mun*) at Susŏnsa',
      'Daoxin and Hongren’s settled East Mountain monastic community (Huangmei)',
    ],
    recognitionCue:
      'Doctrinal breakthroughs paired immediately with monastic rules (*qinggui*), reform compacts (*kyŏlsa*), or manual work dialogues.',
    teachingHook:
      'Even "Mind is Buddha" had to organize kitchen rosters, rice paddies, and abbot succession—Zen philosophy lives in communal architecture.',
    linkedConceptIds: ['baizhang-qinggui-work', 'gusan-seonmun-gyo-conflict', 'east-mountain-shouxin'],
  },
];

export const addedCrossConnections: CrossConnection[] = [
  {
    targetSuiteId: 'prajnaparamita-mahayana',
    targetSuiteTitle: 'Prajñāpāramitā & Early Mahāyāna Sūtras',
    bridgeConcept: 'Non-Abiding Awareness (*Apratiṣṭhitacitta* / *Wuzhu*) & *Vimalakīrti*’s Silence',
    structuralParallel:
      'Huineng’s *Platform Sūtra* awakening directly hinges on the *Diamond Sūtra* command to give rise to a mind abiding nowhere (*ying wu suo zhu er sheng qi xin*), while *Vimalakīrti*’s thunderous silence and non-dual illness (*Vimalakīrtinirdeśa*) serve as prototypes for Tang encounter dialogues.',
    keyContrast:
      'Early Indian Mahāyāna embeds non-abiding within cosmic bodhisattva eons and vast *saṃbhogakāya* narratives; Chan compresses non-abiding into immediate ordinary acts—sweeping, chopping wood, or a single shout.',
    teachingBridge:
      'Show students that Bodhidharma’s silence and Linji’s shout stand directly on the shoulders of Vimalakīrti’s thunderous silence.',
  },
  {
    targetSuiteId: 'nagarjuna-madhyamaka',
    targetSuiteTitle: 'Nāgārjuna & The Madhyamaka Dialectic',
    bridgeConcept: 'Deconstructive Tetralemma (*Catuṣkoṭi*) & Medicine-and-Poison Negation',
    structuralParallel:
      'Both Nāgārjuna’s *Mūlamadhyamakakārikā* and Tang Chan treat philosophical claims as therapeutic negations rather than positive ontologies: Nāgārjuna’s "emptiness of emptiness" (*śūnyatāśūnyatā*) directly anticipates Mazu’s *feixin feifo*, Huangbo’s *wuxin*, and Dahui’s ban on reifying *Wu*.',
    keyContrast:
      'Indian Madhyamaka refutes opponents via rigorous *prasaṅga* syllogistic reductio; Chan translates deconstruction into somatic-relational shock (*jiyuan wenda*) and non-verbal pointers.',
    teachingBridge:
      'Map Linji’s Four Considerations (*siliujian*) directly beside Nāgārjuna’s four-cornered *catuṣkoṭi*—both dismantle subject, object, both, and neither.',
  },
  {
    targetSuiteId: 'yogacara-cittamatra',
    targetSuiteTitle: 'Yogācāra, Vijñaptimātra & Eight Consciousnesses',
    bridgeConcept: 'Turning the Basis (*Āśrayaparāvṛtti*) & *Laṅkāvatāra* Mind-Only Psychology',
    structuralParallel:
      'Proto-Chan (*Erru sixing lun*, *Lengqie shizi ji*) drew its contemplative psychology from the *Laṅkāvatāra Sūtra*’s eight-consciousness model and *āśrayaparāvṛtti*—understanding conceptual clinging (*parikalpita*) as mistaking mental constructions for independent objects.',
    keyContrast:
      'Classical Yogācāra maps mental seeds (*bīja*) and causal transformations (*pariṇāma*) in exhaustive scholastic taxonomies; Chan leaps straight to the non-arising nature of *manas* and *ālaya* (*wunian*, *wuxin*) without building new cognitive inventories.',
    teachingBridge:
      'Explain why *Laṅkāvatāra* (Yogācāra + Tathāgatagarbha) was Chan’s first scripture before *Diamond Sūtra* pared away even Yogācāra architecture.',
  },
  {
    targetSuiteId: 'vajrayana-tantra',
    targetSuiteTitle: 'Vajrayāna, Tantra & Sahajayāna Philosophy',
    bridgeConcept: 'Co-Emergent Awakening (*Sahaja*) & Antinomian-Looking Rhetoric',
    structuralParallel:
      'Indian *Sahajayāna* (*dohā* songs of Saraha) and *Mahāmudrā* mirror Tang Hongzhou Chan remarkably: both mock scholastic pedantry, affirm ordinary embodied reality as the locus of awakening ("don’t abandon *saṃsāra*"), and insist on direct guru–disciple pointing-out.',
    keyContrast:
      'Vajrayāna integrates subtle-body *prāṇa-nāḍī* yoga, deity visualization (*utpattikrama*), and *samaya* ritual secrecy; mainstream Chan strips away deity liturgy in favor of austere monastic *zazen* and everyday encounter.',
    teachingBridge:
      'Compare Saraha’s *Dohākoṣa* ("Look at your own mind right here!") with Mazu’s *pingchangxin* to uncover a shared pan-Buddhist *sahaja* impulse.',
  },
  {
    targetSuiteId: 'tibetan-scholasticism',
    targetSuiteTitle: 'Tibetan Scholasticism: Rangtong, Shentong & Dzogchen',
    bridgeConcept: '*Heshang Moheyan* (Samye Debate), *Dzogchen* *Rigpa*, and *Rangtong/Shentong* Debates',
    structuralParallel:
      'Tibetan *Dzogchen* (*Trekchö* / *Rigpa*) and *Chagchen* (*Mahāmudrā*) share deep structural and even historical resonances with early Tang Chan (via Dunhuang Chan lineages and Heshang Moheyan at Samye): distinguishing bare intrinsic awareness (*rigpa* / *lingzhi*) from conceptual *sems* (*wangnian*).',
    keyContrast:
      'Mainstream Tibetan Gelugpa scholasticism rejected "Chan suddenism" after the Samye debate in favor of rigorous *pramāṇa* + *Madhyamaka* dialectic, whereas Chan institutionalized sudden-mind practice inside East Asian monasteries.',
    teachingBridge:
      'Cross-examine Heshang Moheyan’s Tibetan caricature against actual Dunhuang Chan texts—just as Hongzhi’s *mozhao* must be rescued from Dahui’s caricature.',
  },
  {
    targetSuiteId: 'early-buddhist-praxis',
    targetSuiteTitle: 'Early Buddhist Path, Ethics & Epistemology',
    bridgeConcept: 'Non-Duality of *Śamatha–Vipaśyanā* & *Cetanā* Moral Agency',
    structuralParallel:
      'Huineng’s *dinghui dengchi* and Chinul’s *chŏnghye ssangsu* (simultaneous stillness and insight) re-articulate the Nikāya balance of *samatha* and *vipassanā* (*AN 4.170* yoked pair), while Baizhang’s *bumei yinguo* upholds the early Buddhist axiom that awakened freedom deepens rather than abolishes ethical *cetanā*.',
    keyContrast:
      'Early Buddhist praxis frames the Eightfold Path across gradual developmental stages (*sotāpanna* to *arahant*); Chan collapses stages into sudden recognition (*dunwu*) before reintroducing gradual maturation (*chŏmsu* / *gogo no shugyō*).',
    teachingBridge:
      'Trace Huineng’s lamp–light metaphor back to the Nikāya "chariot pulled by two horses yoked evenly" (*samatha* + *vipassanā*).',
  },
  {
    targetSuiteId: 'buddhavacana-nikayas',
    targetSuiteTitle: 'Buddhavacana & Nikāya–Āgama Core',
    bridgeConcept: 'Bāhiya Bare Cognition (*Diṭṭhe Diṭṭhamattaṃ*) & *Avyākata* Unanswered Questions',
    structuralParallel:
      'The *Bāhiya Sutta* (Ud 1.10: "in the seen just the seen") anticipates Hongzhou’s *wuxin* and Dōgen’s *genjōkōan*, while the Buddha’s refusal of rigged speculative binaries (*avyākata* / MN 72) operates by the exact same logic as Zhaozhou’s "Wu!" and Linji’s shouts.',
    keyContrast:
      'Nikāya suttas explain *why* a question misfires via dependent co-arising (*na upeti*); Tang encounter dialogue performs the refusal abruptly without discursive scaffolding.',
    teachingBridge:
      'Show that "when seeing, just seeing—no ‘you’ added inside" is shared verbatim between Udāna 1.10 and Linji’s *Linji lu*.',
  },
  {
    targetSuiteId: 'engaged-buddhism-ecophilosophy',
    targetSuiteTitle: 'Engaged Buddhism, Peace Ethics & Eco-Dharma',
    bridgeConcept: 'Interbeing (*Tiếp Hiện*), Mountains–Waters Ontology & Daily Labor Mindfulness',
    structuralParallel:
      'Thich Nhat Hanh’s Vietnamese Thiền (*Lâm Tế* / Linji lineage) directly translates Chan/Huayan non-duality and *pingchangxin* ("washing dishes to wash dishes") into Engaged Buddhism, while eco-philosophers draw on Dōgen’s *Sansuikyō* ("Mountains and Waters Sūtra") and *shitsuu* to challenge anthropocentric nature-dualism.',
    keyContrast:
      'Classical Tang/Song Chan focused primarily on monastic awakening and elite literati patronage rather than structural social reform; modern Engaged Zen explicitly applies non-duality to war, ecology, and civic justice.',
    teachingBridge:
      'Follow the direct lineage line from Linji (*Lâm Tế*) through Thich Nhat Hanh’s *Order of Interbeing* and from Dōgen’s *Sansuikyō* to contemporary Buddhist eco-ethics.',
  },
  {
    targetSuiteId: 'analytic-buddhist-philosophy',
    targetSuiteTitle: 'Analytic & Cross-Cultural Buddhist Philosophy',
    bridgeConcept: 'Paradox, Dialetheism, Expressibility Limits & Semantic Ineffability',
    structuralParallel:
      'Analytic Buddhist philosophers (Garfield, Priest, Deguchi, Tillemans) analyze Dōgen’s *Kattō* ("entangled vines"), Nāgārjuna’s *catuṣkoṭi*, and Zen kōans through non-classical logic, dialetheism (true contradictions at the limits of thought), and Wittgensteinian therapy.',
    keyContrast:
      'Analytic philosophy formalizes kōan paradoxes as truth-value or semantic-closure phenomena; Zen masters deploy paradoxes soteriologically to induce *Great Doubt* and collapse conceptuality itself.',
    teachingBridge:
      'Ask seminar students: Is Zhaozhou’s "Wu" a dialetheia (both true and false), a presupposition rejection, or a non-propositional speech-act?',
  },
];

export const addedDistractors: KeyDistractor[] = [
  {
    id: 'dist-chan-16-biguan-stone-wall',
    trapName: 'Reading Bodhidharma’s Biguan Literally as Blankly Staring at Rock',
    subfield: 'proto-chan-east-mountain',
    severity: 'Classic',
    confusedPair: 'Inner *biguan* ("mind upright like a wall") vs. later Shaolin cave wall-staring legend',
    whySmartLearnersFallForIt:
      'Famous hagiographies depict Bodhidharma facing a stone wall at Shaolin for nine years until his legs withered, making the literal reading feel historically obvious.',
    exactDistinction:
      'In the earliest reliable source, *Erru sixing lun*, *biguan* defines *liru* (entrance of principle): holding the mind unmoved and upright like a sheer wall (*ru biguan*) free from self-other discrimination, not staring at masonry.',
    primarySourceDisproof:
      'Erru sixing lun (Dunhuang): "Firmly abiding without wavering... mind like a straight wall (*xin ru qiangbi*)—this is entering the Way."',
    quickDiagnosticTest:
      'Check if the explanation cites actual *Erru sixing lun* terminology (*liru*, *ningshu biguan*) or relies purely on Tang/Song Shaolin folklore.',
    argueToExposeIt:
      'Ask: "If enlightenment came from literal stone-gazing, any lizard facing a cliff would be a patriarch; *biguan* names mental non-duality, not masonry!"',
  },
  {
    id: 'dist-chan-16-shenhui-northern-caricature',
    trapName: 'Swallowing Shenhui’s Polemical Caricature of Northern Chan as Pure Gradualism',
    subfield: 'platform-sutra-sudden-gradual',
    severity: 'Lethal',
    confusedPair: 'Historical Northern Chan (*Guanxin lun*, *Dasheng wusheng fangbian men*) vs. Shenhui’s Huatai propaganda',
    whySmartLearnersFallForIt:
      'Because Southern Chan won institutional orthodoxy and *Platform Sūtra* immortalized Shenxiu’s mirror-wiping verse, even advanced students assume Northern Chan rejected sudden insight.',
    exactDistinction:
      'Dunhuang manuscripts of Shenxiu and Puji (*Wu fangbian*) explicitly teach sudden apprehension of non-arising mind (*dun*), merely retaining structured contemplative *upāya* for beginners—not mechanical gradualism.',
    primarySourceDisproof:
      'Dunhuang Northern Chan *Dasheng wusheng fangbian men* (Five Expedient Means) teaches sudden non-thought realization alongside methodical gates.',
    quickDiagnosticTest:
      'Whenever Northern Chan is described as "purely gradual, denying innate Buddha-nature," mark it as Shenhui’s 732 CE polemic rather than historical fact.',
    argueToExposeIt:
      'Read Shenxiu’s own *Guanxin lun* alongside Dunhuang *Wu fangbian*—you’ll find Mahāyāna non-duality, not ignorant mirror-polishing.',
  },
  {
    id: 'dist-chan-16-zixing-svabhava',
    trapName: 'Equating Chan Zixing ("Self-Nature") with Madhyamaka Svabhāva ("Intrinsic Essence")',
    subfield: 'platform-sutra-sudden-gradual',
    severity: 'Lethal',
    confusedPair: 'Chan *zixing* (自性 = intrinsically pure Buddha-nature) vs. Indian *svabhāva* (independent essence)',
    whySmartLearnersFallForIt:
      'In Sanskrit–Chinese translation lexicons, the characters 自性 (*zixing*) literally translate *svabhāva*! So scholars trained in Nāgārjuna think Huineng’s praise of *zixing* violates emptiness.',
    exactDistinction:
      'In Madhyamaka translations (Kumārajīva), *zixing* denotes independent substantial essence (*svabhāva*), which is negated; in the *Platform Sūtra* and Chinese *Tathāgatagarbha*, *zixing* shifts meaning to denote one’s unconditioned, empty, luminous original nature—never an isolated substance.',
    primarySourceDisproof:
      'Liuzu tanjing §19–26 identifies *zixing* directly with *prajñā* and emptiness (*kong*), declaring *zixing* contains all *dharmas* without reified marks (*wuxiang*).',
    quickDiagnosticTest:
      'Check the doctrinal register: Madhyamaka refutes *zixing*; *Platform Sūtra* awakens to *zixing* as empty luminous capacity.',
    argueToExposeIt:
      'Translating Huineng’s *zixing* as "inherent independent essence" commits a cross-tradition lexical blunder—like reading "organic" identically in chemistry and grocery ads.',
  },
  {
    id: 'dist-chan-16-mazu-jixin-jifo-fixed',
    trapName: 'Treating Mazu’s "Mind Is Buddha" as His Final Static Metaphysics',
    subfield: 'hongzhou-iconoclasm',
    severity: 'Subtle',
    confusedPair: 'Pedagogical antidote (*jixin jifo*) vs. Mazu’s dialectical reversal (*feixin feifo*)',
    whySmartLearnersFallForIt:
      '"Mind is Buddha" is one of the most famous four-character slogans in Chinese Buddhism, tempting readers to freeze Mazu as a pure subjective idealist.',
    exactDistinction:
      'When Damei Fachang clung to "Mind is Buddha" in isolation, Mazu deliberately countered with "Neither mind nor Buddha" (*feixin feifo*), explaining he used *jixin jifo* solely "to stop a crying baby" (*zhi xiao’er ti*) and switched once clinging set in.',
    primarySourceDisproof:
      'Mazu Daoyi guanglu / Wumenguan Cases 30 & 33 directly pair Mazu’s *jixin jifo* (Case 30) with *feixin feifo* (Case 33).',
    quickDiagnosticTest:
      'Never quote Case 30 without remembering Case 33 right behind it in the same anthology.',
    argueToExposeIt:
      'If "Mind is Buddha" were a fixed metaphysical proposition, Mazu would have contradicted himself; as medicine (*upāya*), the reversal proves its coherence.',
  },
  {
    id: 'dist-chan-16-baizhang-buluo-karma',
    trapName: 'Misreading the Wild Fox Kōan as Claiming Awakened Masters Escape Karma (Buluo Yinguo)',
    subfield: 'hongzhou-iconoclasm',
    severity: 'Classic',
    confusedPair: '*Buluo yinguo* ("not falling into causality") vs. *Bumei yinguo* ("not obscured to causality")',
    whySmartLearnersFallForIt:
      'Non-dual Zen often says "no birth, no death, no karma," leading students to guess that "not falling into causality" must be the enlightened high-road.',
    exactDistinction:
      'Saying a great cultivator *does not fall into causality* (*buluo yinguo*) earned the old monk 500 rebirths as a wild fox; Baizhang liberated him with *bumei yinguo* ("not obscured/blind to causality"), affirming full causal clarity and accountability.',
    primarySourceDisproof:
      'Wumenguan Case 2: Baizhang’s one-word pivot (*luo* → *mei*) immediately frees the wild fox spirit.',
    quickDiagnosticTest:
      'Remember: *luo* = "fall into / trapped by" (wrong denial of karma); *mei* = "darkened / ignorant of" (right lucid alignment).',
    argueToExposeIt:
      'Emptiness never exempts action from consequence; awakening removes delusion *about* causality, not causality itself.',
  },
  {
    id: 'dist-chan-16-baizhang-qinggui-tang',
    trapName: 'Assuming the Extant Chanyuan Qinggui Is Baizhang’s Verbatim 8th-Century Rulebook',
    subfield: 'hongzhou-iconoclasm',
    severity: 'Lethal',
    confusedPair: 'Song *Chanyuan qinggui* (1103 CE) vs. Tang Baizhang’s historical monastic innovations',
    whySmartLearnersFallForIt:
      'Traditional Zen histories credit Baizhang Huaihai with single-handedly inventing independent Zen monasteries and authoring the *Baizhang qinggui*, severing Chan from Vinaya.',
    exactDistinction:
      'No Tang manuscript of a *Baizhang qinggui* survives; the earliest extant Chan monastic code is Changlu Zongze’s Northern Song *Chanyuan qinggui* (1103 CE), which incorporates large amounts of Indian Vinaya and Song public-monastery governance while retrojecting prestige onto Baizhang.',
    primarySourceDisproof:
      'T. Griffith Foulk & Yifa’s critical historiography of *Chanyuan qinggui* (1103) vs. Zanning’s Song *Gaoseng zhuan* account.',
    quickDiagnosticTest:
      'Check dates: 1103 CE (*Chanyuan qinggui*) vs. 814 CE (Baizhang’s death)—nearly three centuries apart!',
    argueToExposeIt:
      'Baizhang championed communal work and abbot-centered instruction, yet Song Chan monasteries remained fully Vinaya-ordained institutions rather than anti-Vinaya communes.',
  },
  {
    id: 'dist-chan-16-wuxin-blankness',
    trapName: 'Equating Huangbo’s Wuxin ("No-Mind") with Blank Unconsciousness',
    subfield: 'hongzhou-iconoclasm',
    severity: 'Classic',
    confusedPair: '*Wuxin* (cessation of conceptual grasping) vs. *kumu* ("dead wood/stone" stupor)',
    whySmartLearnersFallForIt:
      'In English, "no-mind" sounds like having zero mental activity, fainting, or becoming a zombie without thoughts or perceptions.',
    exactDistinction:
      'Huangbo explicitly defines *wuxin* as *wangyuan* ("forgetting conceptual conditions/attachment")—seeing, hearing, feeling, and responding clearly without constructing subject–object conceptual clinging—while warning practitioners NOT to sink into dead-wood stupor (*kumu*).',
    primarySourceDisproof:
      'Huangbo, *Chuanxin fayao* & *Wanling lu*: "No-mind means no greedy, angry, or conceptual discrimination—not being like wood or stone (*mushi*)."',
    quickDiagnosticTest:
      'Ask: Does *wuxin* stop perception, or does it stop *egoic fabrication* upon perception?',
    argueToExposeIt:
      'If *wuxin* meant unconsciousness, deep dreamless sleep or anesthesia would be Buddhahood!',
  },
  {
    id: 'dist-chan-16-linji-true-person-atman',
    trapName: 'Reifying Linji’s "True Person of No Rank" (Wuyi Zhenren) into a Neo-Vedāntic Soul',
    subfield: 'linji-caodong-polarity',
    severity: 'Subtle',
    confusedPair: '*Wuyi zhenren* (non-objectifiable awakened functioning) vs. permanent *ātman* substance',
    whySmartLearnersFallForIt:
      'Capitalized "True Person" in English translations looks remarkably like the Upaniṣadic *Puruṣa* or eternal *Ātman* witnessing from inside the body.',
    exactDistinction:
      'The instant a monk asks "What is the True Person of No Rank?", Linji grabs him, demands a response, and scolds "What a dried shit-stick!"—smashing the noun before it can congeal into an *ātman*-entity.',
    primarySourceDisproof:
      'Linji lu (T1985): Linji immediately follows the *wuyi zhenren* sermon by calling it a "dried shit-stick" (*ganshijue*) the moment the monk hesitates.',
    quickDiagnosticTest:
      'Notice the second half of the episode: praise of *wuyi zhenren* → monk seeks to grasp it → Linji violently deconstructs it.',
    argueToExposeIt:
      'An eternal soul does not get called a dried shit-stick by its own discoverer; Linji’s phrase is a verb of living presence, never a metaphysical substance.',
  },
  {
    id: 'dist-chan-16-five-ranks-hierarchy',
    trapName: 'Reading Dongshan’s Five Ranks as Linear Spiritual Promotion Where Rank 5 Erases Rank 1',
    subfield: 'linji-caodong-polarity',
    severity: 'Subtle',
    confusedPair: 'Dialectical perspectives on *pian*–*zheng* interpenetration vs. ascending "levels" like video-game stages',
    whySmartLearnersFallForIt:
      'The word "Ranks" (*wuwei*) plus numbers 1–5 naturally suggests a chronological ladder where you leave Rank 1 behind forever once you reach Rank 5.',
    exactDistinction:
      'Dongshan and Caoshan’s Five Ranks (*zhengzhong pian*, *pianzhong zheng*, *zhengzhong lai*, *jianzhong zhi*, *jianzhong dao*) model dynamic relational perspectives between the Absolute (*zheng*) and Relative (*pian*), culminating in complete non-dual play *inside* ordinary phenomena—never leaving the Relative behind.',
    primarySourceDisproof:
      'Dongshan’s verse on Rank 5 ("Arrival Within Both"): "Neither falling into existence nor non-existence... everyone wishes to leave the ordinary flow, yet in the end sits right back amid the ashes."',
    quickDiagnosticTest:
      'Check whether Rank 5 transcends the world into pure Formlessness (wrong) or returns seamlessly into everyday *pian* (right).',
    argueToExposeIt:
      'In the Five Ranks, *zheng* without *pian* is one-sided emptiness; maturity is sitting comfortably in the charcoal ashes without duality.',
  },
  {
    id: 'dist-chan-16-dahui-burned-all-books',
    trapName: 'Claiming Dahui Burned the Biyan Lu Because He Opposed Written Words in Principle',
    subfield: 'song-kanhua-mozhao',
    severity: 'Subtle',
    confusedPair: 'Dahui destroying *Biyan lu* blocks (to cure *wenzi chan* fixation) vs. total anti-literacy',
    whySmartLearnersFallForIt:
      'The dramatic story of Dahui smashing his own teacher Yuanwu Keqin’s *Blue Cliff Record* printing blocks fits the popular myth of Zen anti-intellectualism.',
    exactDistinction:
      'Dahui himself was one of the most prolific letter-writers and textual compilers in Song history (*Dahui shu*, *Zhengfa yanzang*). He destroyed *Biyan lu* blocks specifically because younger monks were memorizing Xuedou’s poetic verses and Yuanwu’s commentary as clever *huayi* answers instead of generating living *Great Doubt* on the *huatou*.',
    primarySourceDisproof:
      'Dahui subsequently compiled *Zhengfa yanzang* (Treasury of the True Dharma Eye) and wrote extensive literate letters to Song literati.',
    quickDiagnosticTest:
      'Ask: Why did a man who supposedly hated books compile *Zhengfa yanzang* and write dozens of erudite epistles?',
    argueToExposeIt:
      'Dahui wasn’t anti-literate; he was surgical against mistaking someone else’s commentary for your own existential breakthrough.',
  },
  {
    id: 'dist-chan-16-huatou-riddle-solving',
    trapName: 'Treating a Huatou ("Wu!") as a Clever Symbolic Riddle to Decode Intellectually',
    subfield: 'song-kanhua-mozhao',
    severity: 'Classic',
    confusedPair: '*Huatou* (pre-conceptual "head of speech" generating *dayiqing*) vs. *huayi* ("meaning of speech" / clever allegory)',
    whySmartLearnersFallForIt:
      'Educated readers instinctively try to explain Zhaozhou’s "Wu" via Nāgārjuna, *śūnyatā*, or paradox logic—feeling triumphant when they craft a smart interpretation.',
    exactDistinction:
      'Dahui explicitly forbids ten (or eight) intellectual interpretations of "Wu"—including taking it as "emptiness," "nothingness," "Buddha-nature," or "not-yes-not-no." Investigating the *huatou* means resting at the pre-discursive "head of the phrase" where explanation stalls into pure existential questioning.',
    primarySourceDisproof:
      'Dahui yulu / Wumenguan Case 1 ("Do not interpret *Wu* as nothingness or relative non-existence...") and Chinul’s *Kanhwa gyŏrŭi-ron* warning against *ŭiji* (conceptual understanding).',
    quickDiagnosticTest:
      'If your explanation sounds like a neat graduate-seminar thesis explaining what "Wu" *means*, you have fallen back into *huayi* (*sagu*, dead word).',
    argueToExposeIt:
      'Explaining a *huatou* is like reading a menu description of salt instead of tasting salt—explanation feeds the very intellect *kanhua* aims to silence.',
  },
  {
    id: 'dist-chan-16-wenzi-chan-caricature',
    trapName: 'Conflating Song "Literary Chan" (Wenzi Chan) with Ignorance of Meditation',
    subfield: 'song-kanhua-mozhao',
    severity: 'Subtle',
    confusedPair: '*Wenzi chan* (literati–monastic poetic and kōan aesthetics, e.g., Huihong) vs. mere secular hobbyism',
    whySmartLearnersFallForIt:
      'Because Dahui attacked *wenzi chan* fiercely, students imagine Song literary Chan monks never sat in meditation and merely wrote poems over wine.',
    exactDistinction:
      'Juefan Huihong (*Linjian lu*) and Northern Song *wenzi chan* masters practiced rigorous monastic meditation while arguing that enlightened language (*wenzi*) itself is non-dual Dharma-expression—whereas Dahui warned that for *unawakened* novices, poetic commentary easily substitutes aesthetic appreciation for existential breakthrough.',
    primarySourceDisproof:
      'Juefan Huihong’s *Shimen wenzi chan* & *Chanlin sengbao zhuan* articulate a deliberate non-dual philosophy of language prior to Dahui’s critique.',
    quickDiagnosticTest:
      'Distinguish Huihong’s philosophical defense of expressive *prajñā*-language from Dahui’s pedagogical triage against novice intellectualizing.',
    argueToExposeIt:
      'Even Dōgen later sided more with Huihong and Yuanwu than with total anti-textualism when he defended *kattō* ("entangled vines") as the very flesh of transmission!',
  },
  {
    id: 'dist-chan-16-chinul-two-paths-contradiction',
    trapName: 'Assuming Chinul Abandoned Tono Chŏmsu When He Adopted Kanhwa in Late Life',
    subfield: 'korean-seon-chinul',
    severity: 'Lethal',
    confusedPair: 'Chinul’s *Kanhwa gyŏrŭi-ron* as *supplementing* vs. *repudiating* his *tono chŏmsu* soteriology',
    whySmartLearnersFallForIt:
      'In *Kanhwa gyŏrŭi-ron*, Chinul criticizes mere intellectual *haeo* ("understanding-awakening") and champions Dahui’s *kanhwa*, making it look like a late-career conversion repudiating his earlier *Susim-gyŏl*.',
    exactDistinction:
      'Buswell’s scholarship shows Chinul never abandoned *tono chŏmsu*: rather, he mapped *kanhwa* onto the path as a high-octane shortcut/post-insight catalyst that cuts off *ŭiji* (intellectual residue) faster than *Hwaeom*-assisted contemplation alone, turning *haeo* into full *chŭng’o*.',
    primarySourceDisproof:
      'Chinul’s *Kanhwa gyŏrŭi-ron* explicitly preserves the *haeo* → *chŭng’o* progression and validates *chŏnghye ssangsu* for practitioners of varied capacities.',
    quickDiagnosticTest:
      'Check whether Chinul calls *haeo* useless (false—it removes fundamental ignorance) or insufficient *on its own* without clearing *ŭiji* and habit-energies (true).',
    argueToExposeIt:
      'Adding a turbocharger to a ship does not repudiate navigation; *kanhwa* accelerates the purification of *ŭiji* within Chinul’s unified *Seon* architecture.',
  },
  {
    id: 'dist-chan-16-chinul-li-tongxuan-fazang',
    trapName: 'Confusing Chinul’s Hwaeom Bridge with Fazang’s Scholastic Huayan System',
    subfield: 'korean-seon-chinul',
    severity: 'Lethal',
    confusedPair: 'Li Tongxuan’s pragmatic lay *Hwaeom* (*Xin Huayan jing lun*) vs. Fazang’s scholastic *Huayan wujiao zhang*',
    whySmartLearnersFallForIt:
      'Fazang is the famous Third Patriarch of Chinese Huayan, so almost everyone assumes any Korean *Seon–Hwaeom* synthesis must run through Fazang (or Uisang).',
    exactDistinction:
      'Chinul deliberately bypassed Fazang’s elaborate scholastic *panjiao* hierarchies in his *Wŏndon sŏngbul-lon*, choosing the eccentric Tang lay master Li Tongxuan—whose *Xin Huayan jing lun* emphasized non-dual *immovable wisdom* (*budongzhi*) and immediate identity of ordinary beings with Vairocana’s enlightenment in the first thought of faith.',
    primarySourceDisproof:
      'Chinul, *Wŏndon sŏngbul-lon* (Complete and Sudden Attainment of Buddhahood) and *Hwaeom-non chŏryo* directly condense Li Tongxuan’s 40-fascicle commentary.',
    quickDiagnosticTest:
      'Spot the author Chinul excerpts in *Hwaeom-non chŏryo*: Li Tongxuan (right), not Fazang (wrong).',
    argueToExposeIt:
      'Fazang gave students an exquisite cosmic blueprint to study for decades; Li Tongxuan handed Chinul a live ignition key matching *Seon*’s suddenness.',
  },
  {
    id: 'dist-chan-16-korean-seon-gyo-war',
    trapName: 'Reducing Joseon Hyujŏng’s Formula to "Discard Gyo Completely"',
    subfield: 'korean-seon-chinul',
    severity: 'Subtle',
    confusedPair: 'Sŏsan Hyujŏng’s *sagi* ("abandoning doctrine *as attachment* upon entering *Seon*") vs. anti-scriptural rejection',
    whySmartLearnersFallForIt:
      'Hyujŏng’s famous phrase *sa-gyo ip-sŏn* ("set aside *Gyo* and enter *Seon*") sounds like total dismissal of sūtras if quoted out of context.',
    exactDistinction:
      'In *Sŏn’ga kwigam*, Hyujŏng first defines *Gyo* and *Seon* harmoniously ("*Gyo* is the Buddha’s words; *Seon* is the Buddha’s mind") and insists students learn doctrinal clarity *first* to avoid blind practice—only then "setting aside" conceptual scaffolding (*sa-gyo*) to enter direct *hwadu* realization (*ip-sŏn*).',
    primarySourceDisproof:
      'Sŏsan Hyujŏng, *Sŏn’ga kwigam* (Mirror of the Seon School): explicitly warns against entering *Seon* without doctrinal grounding while equally warning against staying trapped in words.',
    quickDiagnosticTest:
      'Check if *Gyo* is treated as poison (false) or as a vital map to be mastered and then put down when walking the actual road (true).',
    argueToExposeIt:
      'You don’t burn a map before reading where the mountain is; *sa-gyo ip-sŏn* means stop staring at the map once you step onto the trail.',
  },
  {
    id: 'dist-chan-16-dogen-shikantaza-passive',
    trapName: 'Equating Dōgen’s Shikantaza with Passive, Mind-Blank Relaxation',
    subfield: 'japanese-zen-dogen',
    severity: 'Classic',
    confusedPair: 'Dōgen’s active *hishiryō* ("non-thinking") *zazen* vs. passive drifting or suppressed *fushiryō*',
    whySmartLearnersFallForIt:
      '"Just sitting" sounds effortless in a colloquial English sense—like lounging on a cushion doing nothing and letting your mind go blank.',
    exactDistinction:
      'In *Fukan zazengi* and *Zazenshin*, Dōgen cites Yaoshan’s triad: thinking (*shiryō*), not-thinking (*fushiryō*), and non-thinking (*hishiryō*). *Shikantaza* is neither conceptual rumination nor blank suppression—it is razor-sharp somatic-attentional presence ("the essential art of *zazen*") enacting *shushō-ittō* with whole body-mind.',
    primarySourceDisproof:
      'Dōgen, *Shōbōgenzō* "Zazenshin" & "Zazengi": explicitly distinguishes *hishiryō* from *fushiryō* ("not-thinking") and prescribes exact posture, breathing, and open-eyed alertness.',
    quickDiagnosticTest:
      'Ask: Does Dōgen say "think of nothing" (*fushiryō*), or does he say "think of not-thinking... how? *Non-thinking* (*hishiryō*)"?',
    argueToExposeIt:
      'Trying to force thoughts off is *fushiryō*, which is still conceptual warfare; *hishiryō* sits upright right inside the passing stream without grasping or fighting.',
  },
  {
    id: 'dist-chan-16-dogen-uji-static-eternalism',
    trapName: 'Misreading Dōgen’s "Firewood Does Not Become Ash" as Static Eternalism',
    subfield: 'japanese-zen-dogen',
    severity: 'Lethal',
    confusedPair: 'Dōgen’s *jūhōi* (each dharma abiding in its own total time-position + *kyōryaku*) vs. Parmenidean changelessness',
    whySmartLearnersFallForIt:
      'Hearing "firewood does not become ash" and "time does not merely fly away" makes analytic readers think Dōgen is denying causal change or defending eternal unchanging substances.',
    exactDistinction:
      'In *Genjōkōan* and *Uji*, Dōgen denies *linear reductionism* (where firewood is merely a deficient pre-ash), affirming instead that firewood completely manifests its own *dharma*-position (*jūhōi*) with its own before-and-after, and ash completely manifests *its* *dharma*-position—precisely because everything is dynamic *kyōryaku* (passage) without an underlying substrate sliding from wood into ash.',
    primarySourceDisproof:
      'Dōgen, *Shōbōgenzō* "Genjōkōan": "Firewood has its before and after; yet although it has before and after, it is cut off from before and after."',
    quickDiagnosticTest:
      'Check if the explanation preserves radical impermanence (*mujō-busshō*) and passage (*kyōryaku*) alongside *jūhōi*.',
    argueToExposeIt:
      'Dōgen isn’t saying ash doesn’t follow fire; he is attacking the hidden *substance* ("wood-stuff") imagined to survive intact underneath wood and ash!',
  },
  {
    id: 'dist-chan-16-dogen-hongaku-collapse',
    trapName: 'Assimilating Dōgen Directly into Lax Tendai Hongaku ("Original Enlightenment") Quietism',
    subfield: 'japanese-zen-dogen',
    severity: 'Lethal',
    confusedPair: 'Dōgen’s *shushō-ittō* (enlightenment realized *only inside* practice) vs. *hongaku* complacency ("since we’re already Buddha, why practice?")',
    whySmartLearnersFallForIt:
      'Dōgen trained on Tendai Mount Hiei and speaks constantly of *busshō* and inherent wholeness, so both casual readers and *Critical Buddhism* (*Hihan Bukkyō*) debate whether he is just a *hongaku* essentialist.',
    exactDistinction:
      'The young Dōgen famously left Mount Hiei precisely over the paradox of *hongaku*: "If all beings are inherently Buddha, why did all Buddhas generate aspiration and practice?" His mature answer (*shushō-ittō* + *gyōji*, continuous practice) flips *hongaku* upside down: original endowment *demands* endless practice rather than excusing laziness, and *busshō* is explicitly identified with impermanence (*mujō-busshō*).',
    primarySourceDisproof:
      'Dōgen, *Shōbōgenzō* "Bendōwa", "Busshō" (*mujō-busshō*), and "Gyōji" (Continuous Practice): unremitting ethical and meditative exertion.',
    quickDiagnosticTest:
      'Ask: Does the text say "you’re already enlightened so relax," or "because practice and enlightenment are one, awakening never exists outside concrete practice"?',
    argueToExposeIt:
      'In *hongaku* complacency, inherent Buddhahood makes practice redundant; in Dōgen’s *shushō-ittō*, practice is the sole concrete body of Buddhahood.',
  },
  {
    id: 'dist-chan-16-dogen-katto-negative',
    trapName: 'Reading Dōgen’s "Entangled Vines" (Kattō) as Merely Pejorative Criticism of Language',
    subfield: 'japanese-zen-dogen',
    severity: 'Subtle',
    confusedPair: 'Standard Chan *kattō* (entangling conceptual delusions) vs. Dōgen’s positive inversion in *Shōbōgenzō "Kattō"*',
    whySmartLearnersFallForIt:
      'In Chinese Chan (*geteng*), "entangled vines" almost always insults tangled, useless verbalizing—just as it does in standard kōan prefaces.',
    exactDistinction:
      'In *Shōbōgenzō "Kattō"*, Dōgen radically reverses the trope: quoting Bodhidharma’s four disciples ("You have my skin, flesh, bones, marrow"), he insists masters and disciples transmit Dharma *precisely by means of* entangled vines (*kattō*), because expressive language (*dōtoku*) is an irreducible manifestation of Buddha-mind, not a barrier to be burned.',
    primarySourceDisproof:
      'Dōgen, *Shōbōgenzō* "Kattō" (1243): "Saints and sages all study by means of *kattō*... vines entangling vines in living transmission."',
    quickDiagnosticTest:
      'Notice whether the question cites standard Tang/Song *geteng* ("tangled delusions") or Dōgen’s specific fascicle *Kattō* ("expressive Dharma-transmission").',
    argueToExposeIt:
      'Dōgen turns a Chan insult into a sacrament of language: even Bodhidharma’s silence was one vine entangling Huike’s bow!',
  },
  {
    id: 'dist-chan-16-hakuin-satori-finality',
    trapName: 'Treating Hakuin’s First Kenshō Breakthrough as the End of Rinzai Training',
    subfield: 'japanese-zen-dogen',
    severity: 'Classic',
    confusedPair: 'Initial *kenshō* ("seeing nature") vs. Hakuin’s *gogo no shugyō* (post-awakening kōan & ethical cultivation)',
    whySmartLearnersFallForIt:
      'Popular Western Zen books glorify dramatic *satori* explosions as a once-and-for-all magical finish line.',
    exactDistinction:
      'Hakuin vigorously warned against "small *kenshō* pride," mocking people who stop after passing one kōan (*Sekishu onjō* or *Mu*) as suffering from "Zen sickness." In *Orategama* and *Keisō dokuzui*, initial *kenshō* is merely the *entry gate* to decades of *gogo no shugyō*—sequential kōan refinement, *nansō no hō* somatic integration, and compassionate service to ordinary villagers.',
    primarySourceDisproof:
      'Hakuin Ekaku, *Orategama* (Wild Ivy / Embossed Tea Kettle) & *Keisō dokuzui* (Poison Blossoms from a Thicket of Thorns).',
    quickDiagnosticTest:
      'Check if a statement treats *kenshō* as complete liberation without residual ego-habits (wrong) or as the starting line of *gogo no shugyō* (right).',
    argueToExposeIt:
      'Hakuin himself experienced dozens of deeper breakthroughs after his initial *satori*—stopping at the first flash is like declaring yourself a master surgeon after passing anatomy 101.',
  },
];
