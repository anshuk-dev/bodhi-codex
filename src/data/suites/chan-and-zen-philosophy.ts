import type { PhilosophySuite } from '../../types/philosophy.ts';

const chanAndZenSuite: PhilosophySuite = {
  id: 'chan-and-zen-philosophy',
  code: '16',
  title: 'Chan, Seon & Zen Philosophy',
  subtitle: 'Platform Sūtra, Sudden–Gradual Debate, Linji, Kanhua Kōan, Chinul & Dōgen',
  group: 'Tantra, East Asian & Tibetan',
  guideWords: 'UJI — GENJŌKŌAN',
  summary:
    'Tracing the East Asian meditation-awakening traditions from sixth-century Northern Wei proto-Chan to Tokugawa Japanese Zen, this suite examines how Chinese, Korean, and Japanese thinkers reimagined Mahāyāna emptiness, Buddha-nature, and non-dual phenomenology into direct contemplative praxis and radical philosophical rhetoric. Beginning with Bodhidharma’s Two Entrances and Four Practices (Erru sixing lun) and the fifth-patriarch East Mountain (Dongshan) shift from the Laṅkāvatāra Sūtra toward the Vajracchedikā (Diamond Sūtra), the tradition erupted into its defining hermeneutic crisis in the eighth-century Platform Sūtra (Liuzu tanjing) and Shenhui’s polemics pitting Huineng’s "sudden awakening" (dunwu) and no-thought (wunian) against Northern Chan mirror-polishing. Tang-dynasty Hongzhou masters—Mazu Daoyi, Baizhang Huaihai, Huangbo Xiyun, Zhaozhou Congshen, and Yunmen Wenyan—turned ordinary bodily action and iconoclastic encounter dialogues (jiyuan wenda) into living critiques of conceptual reification, before Linji Yixuan’s "True Person of No Rank" and Dongshan Liangjie’s Five Ranks (Wuwei) crystallized the functional-dynamic vs. polar-ontological styles of Rinzai and Sōtō. In the Song dynasty, Dahui Zonggao’s kanhua ("observing the critical phrase," huatou) clashed with Hongzhi Zhengjue’s "silent illumination" (mozhao), while in Korea Bojo Chinul forged a lasting synthesis of Hwaeom doctrine and Seon praxis through tono chŏmsu (sudden awakening followed by gradual cultivation). In Kamakura Japan, Eihei Dōgen’s Shōbōgenzō philosophized practice-enlightenment oneness (shushō-ittō), presencing (genjōkōan), Being-Time (uji), and "all existence IS Buddha-nature" (busshō), later complemented by Hakuin Ekaku’s rigorous Rinzai kōan curriculum.',
  primarySources: [
    'Erru sixing lun (二入四行論, Treatise on the Two Entrances and Four Practices, attributed to Bodhidharma, ed. Tanlin; Dunhuang Pelliot 3018 / Stein 2715)',
    'Xiuxin yaolun (修心要論, Treatise on the Essentials of Cultivating the Mind, attributed to Hongren; T2011)',
    'Liuzu tanjing (六祖壇經, Platform Sūtra of the Sixth Patriarch; Dunhuang S.5475 / P.2005 & Zongbao T2008)',
    'Jingjue, Lengqie shizi ji (楞伽師資記, Record of the Masters and Disciples of the Laṅkāvatāra, T2837)',
    'Heze Shenhui, Puti Damo nanzong ding shifei lun (菩提達摩南宗定是非論, Huatai 732 CE polemic; ed. Hu Shih / Pelliot 3047)',
    'Guifeng Zongmi, Chan yuan zhuquanji duxu (禪源諸詮集都序, Preface to the Collected Writings on the Source of Chan, T2015)',
    'Huangbo Xiyun, Chuanxin fayao (傳心法要) & Wanling lu (宛陵錄), compiled by Pei Xiu (T2012A/B)',
    'Zhenzhou Linji Huizhao chanshi yulu (鎮州臨濟慧照禪師語錄, Record of Linji, T1985)',
    'Xuedou Chongxian & Yuanwu Keqin, Biyan lu (碧巖錄, Blue Cliff Record, T2003) & Wumen Huikai, Wumenguan (無門關, Gateless Barrier, T2005)',
    'Dahui Zonggao, Dahui Pujue chanshi yulu (大慧普覺禪師語錄, T1998A) & Hongzhi Zhengjue, Hongzhi chanshi guanglu (宏智禪師廣錄, T2001, incl. Mozhao ming)',
    'Bojo Chinul (知訥), Susim-gyŏl (修心訣), Wŏndon sŏngbul-lon (圓頓成佛論) & Kanhwa gyŏrŭi-ron (看話決疑論, KTC / HPC 4)',
    'Eihei Dōgen (道元), Shōbōgenzō (正法眼藏, T2582 — esp. Bendōwa, Genjōkōan, Uji, Busshō, Sansuikyō, Kattō) & Fukan zazengi (普勸坐禪儀)',
    'Hakuin Ekaku (白隱慧鶴), Orategama (遠羅天釜) & Yabukōji (藪柑子)',
    'John R. McRae, Seeing Through Zen (2003); Bernard Faure, The Rhetoric of Immediacy (1991); Hee-Jin Kim, Eihei Dōgen: Mystical Realist (2004); Robert E. Buswell, Tracing Back the Radiance (1991)',
  ],
  etymologyLexicon: [
    {
      term: 'Chan / Seon / Zen',
      transliteration: '禪 (Ch. Chán / Kr. Sŏn / Jp. Zen ← Skt. dhyāna / Pāli jhāna)',
      tradition: 'East Asian Chan–Seon–Zen',
      meaning: 'Transliteration of Sanskrit dhyāna (meditative absorption), broadened in East Asia from a technical concentration state into the non-dual realization of Buddha-mind across all posture and activity.',
      source: 'Erru sixing lun; Platform Sūtra; Dōgen, Bendōwa',
      contrastTerm: 'Kōṭi-śamatha / dead sitting (simply suppressing thoughts)',
      teachingCue: 'Explain that while the word comes from Sanskrit dhyāna, mature Chan (e.g., Huineng and Dōgen) explicitly distinguishes Chan from mere trance-absorption.',
    },
    {
      term: 'Wunian',
      transliteration: '無念 (Ch. wúniàn / Jp. munen — No-Thought)',
      tradition: 'Southern Chan / Platform Sūtra',
      meaning: 'Not blank absence of cognition, but "not being stained amidst all cognitive objects" (yu nian er wunian)—awareness flowing freely without conceptual attachment or fixation.',
      source: 'Platform Sūtra (Liuzu tanjing §§17–19, Dunhuang S.5475)',
      contrastTerm: 'Duojue baiwei / Baishi nian ("hundred-thing non-thinking" / stone-like suppression)',
      teachingCue: 'Quote Huineng’s own gloss: "No" means without dualistic marks; "thought" means thinking of Thusness (zhenru).',
    },
    {
      term: 'Jiyuan Wenda',
      transliteration: '機緣問答 (Ch. jīyuán wèndá — Encounter Dialogue)',
      tradition: 'Classical Tang Hongzhou & Five Dynasties Chan',
      meaning: 'Spontaneous, context-sensitive verbal and bodily exchanges between master and student (shouts, slaps, paradoxical replies) designed to shatter conceptual reification on the spot.',
      source: 'Zutang ji; Jingde Chuandeng lu; Zhaozhou lu',
      contrastTerm: 'Shangtang (formal dharma-hall sermon) or scholastic commentary',
      teachingCue: 'Note John McRae’s caution: encounter dialogues were stylized Song-Tang literary retrospectives as much as historical transcripts, yet functioned philosophically as live diagnostic tests.',
    },
    {
      term: 'Huatou / Hwadu',
      transliteration: '話頭 (Ch. huàtóu / Kr. hwadu / Jp. watō — "Head of Speech")',
      tradition: 'Song Kanhua Chan / Korean Kanhwa Seon',
      meaning: 'The critical point or live semantic edge of a gōng’an before discursive conceptualization arises (e.g., Zhaozhou’s "Wu!"), held in sustained investigative doubt.',
      source: 'Dahui Zonggao, Dahui yulu; Chinul, Kanhwa gyŏrŭi-ron',
      contrastTerm: 'Huayi / sagu ("tail of speech" / dead explanatory words)',
      teachingCue: 'Use Chinul’s distinction: inspecting the *live word* (hwalgu) before conceptual meaning settles vs. chewing on the *dead word* (sagu) of doctrinal glosses.',
    },
    {
      term: 'Gōng’an / Kōan',
      transliteration: '公案 (Ch. gōng’àn / Kr. kongan / Jp. kōan — "Public Case")',
      tradition: 'Song Chan / Rinzai & Sōtō Zen',
      meaning: 'Originally a Tang–Song legal term for an authoritative magistrate’s precedent ("public record"), adopted in Chan for canonical master–disciple encounters that serve as an objective touchstone of awakening.',
      source: 'Biyan lu (Blue Cliff Record); Wumenguan; Dōgen, Genjōkōan',
      contrastTerm: 'Sian (private subjective opinion) or mere riddle',
      teachingCue: 'Always unpack *gōng’an* etymologically: a legal precedent—so Dōgen’s *Genjōkōan* means reality itself presencing as the ultimate public precedent!',
    },
    {
      term: 'Tono Chŏmsu',
      transliteration: '頓悟漸修 (Kr. tono chŏmsu / Ch. dùnwù jiànxiū)',
      tradition: 'Zongmi / Korean Seon (Bojo Chinul)',
      meaning: '"Sudden Awakening followed by Gradual Cultivation": an initial decisive insight into one’s inherently luminous Buddha-nature (*haeo*) must be followed by progressive elimination of entrenched karmic habits (*sŭpki*).',
      source: 'Zongmi, Chan yuan zhuquanji duxu; Chinul, Susim-gyŏl',
      contrastTerm: 'Tono tonsu (Sudden Awakening, Sudden Cultivation)',
      teachingCue: 'Cite Chinul’s famous sun-and-frost or infant-king analogies: the prince is born royal instantly, yet must still grow into ruling maturity.',
    },
    {
      term: 'Genjōkōan',
      transliteration: '現成公案 (Jp. genjōkōan — Actualizing the Fundamental Point)',
      tradition: 'Japanese Sōtō Zen (Eihei Dōgen)',
      meaning: 'The dynamic presencing (*genjō*) of ultimate truth (*kōan*) right within concrete, conditioned phenomena—where delusion and awakening are realized as mutually illuminating.',
      source: 'Dōgen, Shōbōgenzō, fascicle "Genjōkōan" (1233)',
      contrastTerm: 'Instrumental cultivation seeking awakening outside phenomena',
      teachingCue: 'Contrast Dōgen’s view with Song *kōan*-solving: for Dōgen, the bird flying and the fish swimming are themselves the presencing *kōan*.',
    },
    {
      term: 'Uji',
      transliteration: '有時 (Jp. uji / Ch. yǒushí — Being-Time)',
      tradition: 'Japanese Sōtō Zen (Eihei Dōgen)',
      meaning: 'A radical re-reading of the ordinary adverbial phrase "for the time being / sometimes" (*youshi*) as an ontological identity: every existent *is* time, and time *is* existence.',
      source: 'Dōgen, Shōbōgenzō, fascicle "Uji" (1240)',
      contrastTerm: 'Container view of time (empty timeline through which objects pass)',
      teachingCue: 'Explain Dōgen’s phrase "standing atop the highest peak is time; descending to the deepest ocean is time"—rejecting linear time as an external frame.',
    },
  ],
  progressionLadder: [
    {
      tier: 'Basic',
      focus: 'Lineage Arcs, Core Vocabulary & Canonical Parables',
      competency:
        'Map the historical arc from Bodhidharma and the Platform Sūtra through Tang Hongzhou iconoclasm, Song kōan anthologies, Chinul’s Seon, and Dōgen/Hakuin in Japan without falling for anti-intellectual caricatures.',
      diagnosticCheck:
        'Can you accurately explain Huineng’s *wunian*, Mazu’s "ordinary mind is the Way," Zhaozhou’s *Wu*, Chinul’s *tono chŏmsu*, and Dōgen’s *shikantaza* with real primary texts?',
    },
    {
      tier: 'Intermediate',
      focus: 'Dialectical Contrasts & Institutional–Doctrinal Mechanics',
      competency:
        'Distinguish sudden vs. gradual paradigms, *kanhua* (great doubt) vs. *mozhao* (silent illumination), Linji’s *wuyi zhenren* vs. Dongshan’s Five Ranks, and *shushō-ittō* vs. instrumental meditation.',
      diagnosticCheck:
        'Can you articulate why Huangbo’s *wuxin* is not blank mindlessness, why Hongzhi rejects "dead tree Chan," and why Chinul needs Li Tongxuan’s Hwaeom?',
    },
    {
      tier: 'Advanced',
      focus: 'Textual Stratification, Logic of Paradox & Inter-School Polemics',
      competency:
        'Analyze Linji’s *siliujian* (Four Considerations), Baizhang’s *buluo* vs. *bumei yinguo*, Dongshan’s *pian–zheng* dialectic, Chinul’s transition from *haeo* to *chŭngo*, and Dōgen’s grammatical reversals of the *Mahāparinirvāṇa Sūtra* (*shitsuu*).',
      diagnosticCheck:
        'Can you reconstruct Dōgen’s critique of the Senika heresy and Dahui’s critique of *wenzi chan* / *xiechan* without misrepresenting either Hongzhi or Nāgārjuna?',
    },
    {
      tier: 'Expert',
      focus: 'Philological Critique, Historiography & Cross-Tradition Metaphysics',
      competency:
        'Evaluate Dunhuang manuscript discrepancies (S.5475 vs. Zongbao *Platform Sūtra*), Shenhui’s polemical invention of lineage, Song-era projection of Tang *qinggui*, Zongmi’s ontological typologies, and Dōgen’s *uji* / *kyōryaku* philosophy of temporality.',
      diagnosticCheck:
        'Can you defend a nuanced thesis on whether Tang-Song Chan and Dōgen’s *Busshō* escape Hakamaya and Matsumoto’s *Critical Buddhism* charge of *dhātuvāda* essentialism?',
    },
  ],
  coreConcepts: [
    {
      id: 'erru-sixing',
      name: 'Two Entrances & Four Practices (Erru Sixing)',
      tier: 'Basic',
      subfield: 'proto-chan-east-mountain',
      definition:
        'Attributed to Bodhidharma and recorded by Tanlin, this foundational proto-Chan schema balances contemplative insight into universal Buddha-nature (*liru*, Entrance of Principle) with embodied karmic and ethical praxis in daily adversity (*xingru*, Entrance of Practice).',
      intuitiveAnalogy:
        'Like learning to swim by both understanding water’s buoyancy (Principle) and practicing four specific strokes against real currents (Four Practices).',
      mechanism:
        'Entrance of Principle uses scriptural faith plus *biguan* ("wall-gazing"—abiding unmoved like a wall without self-other clinging) to realize that all beings share one true nature (*yi zhenxing*). Entrance of Practice translates that non-dual insight into four concrete disciplines: accepting karmic hostility without resentment (*baoyuan*), adapting equanimously to changing conditions (*suiyuan*), ceasing grasping (*wusuoqiu*), and acting in accord with Dharma emptiness (*chengfa*).',
      nuanceAndEdgeCases:
        'Refutes the widespread myth that Bodhidharma rejected all scriptures or ethical rules: *liru* explicitly affirms "relying on the teaching to awaken to the essence" (*jiejiao wuzong*, associated with the *Laṅkāvatāra*), and *xingru* insists on patient endurance of karma rather than antinomian license.',
      argueAndTeachPlaybook:
        'When students claim "Zen has no ethics or texts," point straight to Bodhidharma’s *Erru sixing lun*: the earliest Chan document anchors contemplation in scriptural trust and four disciplined moral practices.',
      linkedConceptIds: ['bi-guan-wall-gazing', 'lankavatara-to-diamond-shift'],
      linkedSuiteIds: ['tathagatagarbha-synthesis', 'chinese-buddhist-schools'],
      primarySource: 'Erru sixing lun (Dunhuang P.3018 / S.2715; Jingde Chuandeng lu ch. 30)',
      recallAnchor: 'Two Entrances = Principle (*biguan* wall-mind) + Practice (4 karmic-ethical disciplines).',
    },
    {
      id: 'platform-sutra-wunian',
      name: 'Wunian, Wuxiang & Wuzhu (Three Marks of the Platform Sūtra)',
      tier: 'Basic',
      subfield: 'platform-sutra-sudden-gradual',
      definition:
        'The doctrinal core of the *Platform Sūtra* (*Liuzu tanjing*), defining Huineng’s teaching through non-abiding (*wuzhu*) as root, formlessness (*wuxiang*) as body, and no-thought (*wunian*) as principle.',
      intuitiveAnalogy:
        'Like a mirror reflecting passing birds and clouds clearly without suppressing perception (not stone-blind) and without clinging to any afterimage (non-abiding).',
      mechanism:
        'Huineng explicitly distinguishes *wunian* ("no-thought") from thought-suppression (*baishi nian*): "no" (*wu*) means free from dualistic marks and defilements; "thought" (*nian*) means thinking of the fundamental nature of Thusness (*zhenru*). When awareness functions amid sensory objects (*yu xiang er li xiang*) without halting or fixating (*nian nian bu zhu*), *samādhi* and *prajñā* operate inseparably.',
      nuanceAndEdgeCases:
        'If a meditator forcefully freezes thoughts into blankness, Huineng warns this is "bondage by Dharma" (*fafu*)—turning a living mind into an inanimate lump. Conversely, *wunian* does not mean impulsive indulgence; it operates *within* the Formless Precepts (*wuxiang jie*) and repentance.',
      argueAndTeachPlaybook:
        'Use Huineng’s own gloss ("*wu* is without dualities; *nian* is Thusness") to dismantle the persistent beginner mistake that Zen meditation means "emptying the brain of every thought."',
      linkedConceptIds: ['dinghui-dengchi', 'sudden-vs-gradual', 'huangbo-one-mind-wuxin'],
      linkedSuiteIds: ['prajnaparamita-mahayana', 'tathagatagarbha-synthesis'],
      primarySource: 'Liuzu tanjing (Platform Sūtra §§17–19, Dunhuang S.5475; Zongbao ch. 4)',
      recallAnchor: 'No-thought (*wunian*) = thought of Thusness without fixation, NOT blankness.',
    },
    {
      id: 'sudden-vs-gradual',
      name: 'Sudden Awakening vs. Gradual Cultivation (Dun vs. Jian)',
      tier: 'Intermediate',
      subfield: 'platform-sutra-sudden-gradual',
      definition:
        'The pivotal East Asian soteriological controversy over whether awakening is realized instantaneously upon recognizing unconditioned Buddha-nature (*dunwu*) or attained incrementally by purging karmic defilements (*jianxiu*).',
      intuitiveAnalogy:
        'Switching on a lamp in a thousand-year-old dark cave illuminates the whole room in a single instant (sudden), even if cleaning the furniture takes subsequent time (gradual cultivation).',
      mechanism:
        'In the *Platform Sūtra* and Shenhui’s Huatai polemics, the Dharma itself has no "sudden" or "gradual" — people’s capacities vary, yet the true recognition of non-dual *prajñā* cannot be assembled piecemeal out of conditioned steps because unconditioned reality has no parts. Northern Chan’s mirror-wiping metaphor was cast by Southern polemicists as treating enlightenment as an effect produced by progressive scrubbing, whereas Guifeng Zongmi later synthesized both into *dunwu jianxiu*.',
      nuanceAndEdgeCases:
        'Modern Dunhuang scholarship (McRae, Faure) shows Northern Chan masters like Shenxiu also taught sudden-style contemplation (*guanxin*) alongside gradual expedients; the sharp binary was largely a polemical construct forged by Shenhui in 732 CE and echoed at the Tibetan Samye Debate (Kamalaśīla vs. Moheyan).',
      argueAndTeachPlaybook:
        'Distinguish three positions cleanly in seminar: (1) Gradual cultivation → gradual awakening (Northern caricature); (2) Sudden awakening, sudden cultivation (radical Southern/Hongzhou ideal); (3) Sudden awakening followed by gradual cultivation (Zongmi & Chinul).',
      linkedConceptIds: ['shenxiu-northern-guanxin', 'shenhui-huatai-polemic', 'zongmi-chan-typology', 'chinul-tono-chomsu'],
      linkedSuiteIds: ['tathagatagarbha-synthesis', 'chinese-buddhist-schools'],
      primarySource: 'Liuzu tanjing §§16, 39; Shenhui, Ding shifei lun; Zongmi, Chan yuan zhuquanji duxu',
      recallAnchor: 'Dharma is neither sudden nor gradual; unconditioned seeing cannot be built out of conditioned bricks.',
    },
    {
      id: 'hongzhou-ordinary-mind',
      name: 'Mazu’s "Mind Is Buddha" & "Ordinary Mind Is the Way"',
      tier: 'Basic',
      subfield: 'hongzhou-iconoclasm',
      definition:
        'Mazu Daoyi’s foundational Hongzhou Chan formulas—*Jixin jifo* ("This very mind is Buddha") and *Pingchangxin shi dao* ("Ordinary mind is the Way")—affirming that all everyday perceptual and bodily functions are direct manifestations of Buddha-nature.',
      intuitiveAnalogy:
        'Trying to ride an ox while frantically searching everywhere for the ox: everyday seeing, hearing, and walking already operate by the very awareness one seeks.',
      mechanism:
        'Drawing on Tathāgatagarbha’s non-duality of principle and phenomena (*li–shi*), Mazu rejects seeking a transcendent Buddha outside conditioned activity. "Ordinary mind" (*pingchangxin*) does not mean undisciplined egoic whim, but mind free from artificial fabrication (*zaozuo*), grasping/rejecting (*qushe*), or dualistic calculation (*shifei*).',
      nuanceAndEdgeCases:
        'When students reified "Mind is Buddha" into a metaphysical idol, Mazu promptly negated it with *Feixin feifo* ("Neither mind nor Buddha")—demonstrating that *jixin jifo* was a therapeutic remedy to stop babies from crying, not a static dogma. Zongmi later criticized Hongzhou for collapsing the distinction between pure essence (*ti*) and deluded karmic function (*yong*).',
      argueAndTeachPlaybook:
        'Never let "ordinary mind" sound like pop-culture complacency ("just be yourself"). Cite Mazu’s own definition: *pingchangxin* means "no fabrication, no right/wrong, no grasping/rejecting, no permanence/annihilation."',
      linkedConceptIds: ['mazu-feixin-feifo', 'huangbo-one-mind-wuxin', 'zongmi-chan-typology'],
      linkedSuiteIds: ['tathagatagarbha-synthesis', 'chinese-buddhist-schools'],
      primarySource: 'Mazu Daoyi guanglu (Xuzangjing 119); Jingde Chuandeng lu ch. 6 & 28; Wumenguan Cases 19, 30, 33',
      recallAnchor: 'Ordinary mind = non-contrived awareness without grasping/rejecting, NOT egoic habit.',
    },
    {
      id: 'linji-true-person-no-rank',
      name: 'Linji’s "True Person of No Rank" (Wuyi Zhenren)',
      tier: 'Intermediate',
      subfield: 'linji-caodong-polarity',
      definition:
        'Linji Yixuan’s signature term (*wuyi zhenren* 無位真人) for the unlocalized, non-objectifiable locus of awakened subjectivity that hears the Dharma right now without belonging to any scholastic status, stage, or conceptual label.',
      intuitiveAnalogy:
        'The eye that sees every object in the room yet never appears as an object inside its own visual field—unless one foolishly looks for a "true person" outside oneself.',
      mechanism:
        'In *Linji lu*, Linji points directly to the "solitary brightness" listening to his lecture in the flesh-bag body (*chirou tuan*), declaring that a "true person of no rank" constantly goes in and out through the portals of the six senses. Yet the moment a monk asks "What is the true person of no rank?", Linji seizes him and pushes him away as a "dried shit-stick"—preventing the student from turning living subjectivity into an objective concept.',
      nuanceAndEdgeCases:
        'Avoid equating *wuyi zhenren* with a permanent Vedāntic *ātman* or Daoist immortal (*zhenren*): while Linji borrows the Daoist resonant term *zhenren*, he immediately deconstructs any substantialist possession of it through shouts, physical dislodging, and *siliujian* negation.',
      argueAndTeachPlaybook:
        'Pair Linji’s sermon ("the one listening right now") with his harsh follow-up ("a dried shit-stick!"). Together they show the pedagogical double-movement: affirm immediacy, then smash reification.',
      linkedConceptIds: ['linji-siliujian-four-considerations', 'linji-wushi-killing-buddha', 'hongzhou-ordinary-mind'],
      linkedSuiteIds: ['nagarjuna-madhyamaka', 'prajnaparamita-mahayana'],
      primarySource: 'Zhenzhou Linji Huizhao chanshi yulu (T1985, §§3, 10)',
      recallAnchor: 'True Person of No Rank = non-objectifiable awareness at the six sense-gates, instantly negated if reified.',
    },
    {
      id: 'dongshan-five-ranks',
      name: 'Dongshan’s Five Ranks (Wuwei / Pian–Zheng Polarity)',
      tier: 'Advanced',
      subfield: 'linji-caodong-polarity',
      definition:
        'Caodong founder Dongshan Liangjie’s dialectical matrix mapping five dynamic modes in which the Absolute/Straight (*zheng* 正, emptiness/principle) and the Relative/Crooked (*pian* 偏, concrete phenomena/particulars) interpenetrate.',
      intuitiveAnalogy:
        'Light and shadow, or an imperial Lord (*jun*) and Minister (*chen*): neither exists as a separate realm, yet wisdom matures through shifting perspectives until hierarchy itself dissolves.',
      mechanism:
        'Drawing on Huayan *li–shi wuai* and Shitou’s *Cantongqi* ("within light there is darkness; do not meet it as darkness"), the Five Ranks trace: (1) *Zhengzhong pian* (Crooked within Straight — phenomena arising from emptiness); (2) *Pianzhong zheng* (Straight within Crooked — emptiness discovered right in phenomena); (3) *Zhengzhong lai* (Coming from within Straight — compassionate action emerging unstained from emptiness); (4) *Pianzhong zhi* (Arriving within Crooked — mutual integration within worldly particulars); (5) *Jianzhong dao* (Attaining the Simultaneous/Both — complete non-duality where neither *zheng* nor *pian* dominates).',
      nuanceAndEdgeCases:
        'The Five Ranks are not a five-rung chronological ladder where Rank 1 is abandoned for Rank 5; rather, Ranks 1–2 express meditative epistemology, Ranks 3–4 express bodhisattva functioning, and Rank 5 marks their effortless unity—later elaborated by Caoshan Benji via Lord–Vassal (*jun-chen*) court metaphors and Hakuin in Rinzai training.',
      argueAndTeachPlaybook:
        'Contrast Linji’s vertical/explosive subject–object smashing (*siliujian*) with Dongshan’s subtle dialectical choreography (*pian–zheng*): both reject dualism, one via iconoclastic shock and the other via polar integration.',
      linkedConceptIds: ['shitou-cantongqi', 'baojing-sanmei-suchness', 'linji-siliujian-four-considerations'],
      linkedSuiteIds: ['chinese-buddhist-schools', 'prajnaparamita-mahayana'],
      primarySource: 'Dongshan Liangjie chanshi yulu (T1986A/B); Caoshan Benji yulu (T1987); Hakuin, Keisō dokuzui',
      recallAnchor: 'Five Ranks = five perspectives of *Zheng* (Absolute/Straight) and *Pian* (Relative/Crooked), culminating in *Jianzhong dao*.',
    },
    {
      id: 'kanhua-huatou-great-doubt',
      name: 'Dahui’s Kanhua Meditation & the Huatou ("Great Doubt")',
      tier: 'Intermediate',
      subfield: 'song-kanhua-mozhao',
      definition:
        'Dahui Zonggao’s Song-dynasty contemplative method of focusing undivided inquiry on the critical word (*huatou*, "head of speech") of a gōng’an—such as Zhaozhou’s "Wu"—to gather all scattered conceptual doubts into a single shattering "Great Doubt" (*dayiqing*).',
      intuitiveAnalogy:
        'Like a mosquito trying to bite an iron ox: every habitual intellectual strategy fails against "Wu," building existential pressure until the conceptual ego cracks open.',
      mechanism:
        'Dahui identifies eight ways of misusing a kōan (taking it as "not existing," as "existing," as literal Buddha-nature logic, as flicking eyebrows, as literary metaphor, etc.). Instead of interpreting the story (*huayi*, tail of speech), the practitioner watches the live *huatou* continuously amid busy lay or monastic life until doubt coalesces into an airtight "mass of doubt" (*yituan*), which suddenly collapses in awakening.',
      nuanceAndEdgeCases:
        'Dahui explicitly tailored *kanhua* for busy Song literati officials (like Zhang Jiucheng), arguing that unlike quietistic retreat (*mozhao*), *kanhua* thrives in noise and daily turmoil. Yet he burned the woodblocks of his teacher Yuanwu’s *Blue Cliff Record* when monks memorized commentaries instead of confronting the *huatou*.',
      argueAndTeachPlaybook:
        'Explain why "Great Doubt" in Chan is the polar opposite of Cartesian skepticism: it is not doubting whether awakening exists, but an intense existential pressure born of Great Faith that refuses cheap conceptual answers.',
      linkedConceptIds: ['live-word-vs-dead-word', 'three-essentials-of-huatou', 'dahui-xiechan-critique', 'chinul-kanhwa-conversion'],
      linkedSuiteIds: ['early-buddhist-praxis', 'prajnaparamita-mahayana'],
      primarySource: 'Dahui Pujue chanshi yulu (T1998A, Letters / Pushuo); Swampland Flowers (tr. Cleary)',
      recallAnchor: '*Kanhua* watches the live *huatou* (not the *huayi* story) until the iron ball of Great Doubt shatters.',
    },
    {
      id: 'chinul-tono-chomsu',
      name: 'Chinul’s Tono Chŏmsu (Sudden Awakening, Gradual Cultivation)',
      tier: 'Intermediate',
      subfield: 'korean-seon-chinul',
      definition:
        'Goryeo Korean master Bojo Chinul’s governing soteriological framework (*tono chŏmsu* 頓悟漸修), holding that an initial sudden insight into one’s inherently complete Buddha-mind must be followed by gradual cultivation to dissolve residual karmic habits (*sŭpki*).',
      intuitiveAnalogy:
        'A newly crowned infant king possesses full royal identity instantly upon birth (sudden awakening), yet must still undergo years of training to wield sovereign authority over the realm (gradual cultivation).',
      mechanism:
        'Adopting Guifeng Zongmi’s formulation, Chinul distinguishes two levels of awakening: *haeo* (understanding-awakening, recognizing clearly that mind is originally Buddha) and *chŭngo* (realization-awakening, direct somatic-nondual mastery free of latent habits). Because beginningless afflictive habits (*mushi sŭpki*) remain even after *haeo*, gradual cultivation (*chŏmsu*) through concurrent *samādhi* and *prajñā* (*chŏnghye ssangsu*) is indispensable—followed later in Chinul’s career by *kanhwa* shortcut (*hwadu*) to sever subtle intellectual attachment (*ŭiji*).',
      nuanceAndEdgeCases:
        'Chinul rejects both extremes: (1) pure gradualism without sudden awakening (like boiling sand expecting rice, never knowing true nature); and (2) radical anti-cultivation simultaneism (which confuses conceptual recognition of Buddha-nature with complete freedom from greed and anger).',
      argueAndTeachPlaybook:
        'Use Chinul’s "melting ice" analogy: sudden awakening is realizing that ice *is* water, while gradual cultivation is the sun’s warmth gradually melting solid blocks back into flowing water.',
      linkedConceptIds: ['chinul-jonghye-ssangsu', 'chinul-kanhwa-conversion', 'zongmi-chan-typology', 'sudden-vs-gradual'],
      linkedSuiteIds: ['tathagatagarbha-synthesis', 'chinese-buddhist-schools'],
      primarySource: 'Bojo Chinul, Susim-gyŏl (Secrets on Cultivating the Mind) & Pŏpjip pyŏrhaeng-nok chŏryo pyŏngip sagi',
      recallAnchor: 'Chinul’s *Tono chŏmsu*: *haeo* (sudden insight into true mind) + gradual melting of *sŭpki* habits.',
    },
    {
      id: 'dogen-genjokoan',
      name: 'Dōgen’s Genjōkōan (Presencing of Ultimate Reality)',
      tier: 'Intermediate',
      subfield: 'japanese-zen-dogen',
      definition:
        'Eihei Dōgen’s masterwork fascicle (*Genjōkōan* 現成公案, 1233), defining awakening not as an esoteric state reached beyond everyday things, but as the concrete, dynamic presencing (*genjō*) of the fundamental precedent (*kōan*) right within deluded and awakened phenomena.',
      intuitiveAnalogy:
        'A fish swimming in water or a bird flying in the sky: neither ever leaves its element nor ever reaches its outer edge—its very movement *is* the whole ocean or sky.',
      mechanism:
        'Dōgen traces a fourfold existential arc: (1) "To study the Buddha way is to study the self; to study the self is to forget the self; to forget the self is to be verified (*shō*) by the myriad dharmas; to be verified by the myriad dharmas is to cast off (*datsuraku*) the body-mind of self and other." Epistemologically, he rejects the "waiting-for-enlightenment" dualism with the firewood-and-ash analogy: firewood becomes ash and does not become firewood again, yet firewood inhabits its own total Dharma-position (*jūhōi*) with its own before and after—just as enlightenment is not an external destination.',
      nuanceAndEdgeCases:
        'Dōgen carefully avoids naive realism or quietist contentment ("delusion and awakening are identical, so do nothing"): he opens *Genjōkōan* with four balanced sentences—when all dharmas are Buddha-dharma, there *is* delusion and enlightenment, practice, birth, death; when dharmas are without self, there *is* no delusion or enlightenment; yet Buddha-way leaps beyond abundance and lack (*shū* and *zen*). Both perspectival poles operate simultaneously.',
      argueAndTeachPlaybook:
        'Walk listeners through Dōgen’s four-step cascade ("study the Buddha way → study the self → forget the self → verified by myriad dharmas") and show why "forgetting the self" is verified *by* things rather than by retreating into an inner void.',
      linkedConceptIds: ['dogen-shusho-itto', 'dogen-uji-being-time', 'dogen-bussho-shitsuu', 'dogen-shinjin-datsuraku-kattō'],
      linkedSuiteIds: ['nagarjuna-madhyamaka', 'japanese-modern-kyoto'],
      primarySource: 'Eihei Dōgen, Shōbōgenzō, fascicle "Genjōkōan" (1233; placed first in Honzan edition)',
      recallAnchor: '*Genjōkōan* = Study self → forget self → verified by myriad dharmas; firewood & ash each hold total Dharma-position.',
    },
  ],
  conceptualChains: [
    {
      id: 'chain-scriptural-and-polemical-shift',
      title: 'From Laṅkāvatāra Mind-Purity to Platform Sūtra Sudden Awakening',
      subfield: 'platform-sutra-sudden-gradual',
      arcSummary:
        'Traces how early Chinese Chan pivoted from Indian Tathāgatagarbha-Yogācāra introspection toward the *Vajracchedikā* (*Diamond Sūtra*) rhetoric of non-abiding and Shenhui’s Southern Sudden Awakening orthodoxy.',
      synthesisTakeaway:
        'The Platform Sūtra did not abandon Tathāgatagarbha; rather, it fused innate Buddha-nature with Prajñāpāramitā non-abiding (*wuzhu*) to delegitimize gradualist self-cultivation.',
      linkedConceptIds: ['erru-sixing', 'lankavatara-to-diamond-shift', 'platform-sutra-wunian', 'shenhui-huatai-polemic'],
      steps: [
        {
          stepNumber: 1,
          label: 'Bodhidharma & Laṅkāvatāra Anchor',
          thinkerOrText: 'Erru sixing lun & Lengqie shizi ji (6th–early 8th c.)',
          claim: 'Early proto-Chan grounded *biguan* ("wall-gazing") in the *Laṅkāvatāra Sūtra*’s teaching of the naturally pure *tathāgatagarbha-ālaya*.',
          transitionWhy: 'Yet textual reliance on the dense *Laṅkāvatāra* fostered scholastic obscurity and gradual mirror-purification metaphors.',
        },
        {
          stepNumber: 2,
          label: 'East Mountain Transition',
          thinkerOrText: 'Daoxin & Hongren (Xiuxin yaolun, 7th c.)',
          claim: 'Hongren combined *shouxin* ("guarding the original mind") with a new emphasis on reciting and internalizing the *Diamond Sūtra* (*Vajracchedikā*).',
          transitionWhy: 'The *Diamond Sūtra*’s call to "give rise to a mind abiding nowhere" (*ying wu suo zhu*) prepared the ground for subverting gradualism.',
        },
        {
          stepNumber: 3,
          label: 'The Mirror-Poem Dialectical Clash',
          thinkerOrText: 'Platform Sūtra (Shenxiu vs. Huineng)',
          claim: 'Shenxiu’s "wipe the bright mirror" expresses vigilant purification of stains; Huineng’s "no tree, no mirror stand" collapses the subject–object structure of purification itself.',
          transitionWhy: 'If Buddha-nature is empty of substantial marks (*wuxiang*), there is no reified mirror to scrub—only non-abiding *wunian*.',
        },
        {
          stepNumber: 4,
          label: 'Shenhui’s 732 CE Huatai Polemic & Southern Orthodoxy',
          thinkerOrText: 'Heze Shenhui (Puti Damo nanzong ding shifei lun)',
          claim: 'Shenhui branded Shenxiu’s lineage "Northern and Gradual" and crowned Huineng as sole Sixth Patriarch teaching *dunwu* (Sudden Awakening).',
          transitionWhy: 'This polemical victory canonized the *Platform Sūtra* as the sole Chinese text called a *jing* (sūtra), reshaping all subsequent Tang–Song Chan.',
        },
      ],
    },
    {
      id: 'chain-tang-iconoclasm-to-song-kanhua',
      title: 'From Hongzhou Living Speech to Song Kanhua Anthologies',
      subfield: 'song-kanhua-mozhao',
      arcSummary:
        'Shows how the spontaneous encounter dialogues of Tang Hongzhou and Linji masters were codified into Song literary *gōng’an* collections—triggering a methodological crisis resolved by Dahui’s *kanhua* and Hongzhi’s *mozhao*.',
      synthesisTakeaway:
        'What began as Tang oral anti-textualism became Song textual canon—forcing Dahui to invent the *huatou* technique so words would once again shatter rather than soothe conceptual thought.',
      linkedConceptIds: ['hongzhou-ordinary-mind', 'linji-true-person-no-rank', 'kanhua-huatou-great-doubt', 'mozhao-silent-illumination'],
      steps: [
        {
          stepNumber: 1,
          label: 'Hongzhou Living Function',
          thinkerOrText: 'Mazu Daoyi & Huangbo Xiyun (8th–9th c.)',
          claim: 'Awakening manifests in ordinary bodily responses (*jixin jifo*) and non-conceptual *wuxin*, articulated via spontaneous *jiyuan wenda*.',
          transitionWhy: 'Disciples recorded these sharp exchanges, turning anti-scholastic encounters into prized oral memory.',
        },
        {
          stepNumber: 2,
          label: 'Linji’s Pedagogical Weaponry',
          thinkerOrText: 'Linji Yixuan (Linji lu, 9th c.)',
          claim: 'Linji formalized encounter pedagogy into Four Shouts, Four Considerations (*siliujian*), and iconoclastic deconstruction ("kill the Buddha").',
          transitionWhy: 'After the late-Tang Huichang persecution and Five Dynasties disruption, Song elites craved access to these lost golden-age masters.',
        },
        {
          stepNumber: 3,
          label: 'Song Anthologization & Literary Chan (Wenzi Chan)',
          thinkerOrText: 'Jingde Chuandeng lu (1004) & Biyan lu (1125)',
          claim: 'Song editors compiled vast *yulu* and verse-commentary collections (*Blue Cliff Record*), turning Tang shocks into refined literati aesthetics.',
          transitionWhy: 'Monks began memorizing witty kōan explanations (*wenzi chan*), neutralizing their transformative shock.',
        },
        {
          stepNumber: 4,
          label: 'The Kanhua vs. Mozhao Divide',
          thinkerOrText: 'Dahui Zonggao vs. Hongzhi Zhengjue (12th c.)',
          claim: 'Dahui isolated the raw *huatou* ("Wu!") to ignite Great Doubt (*dayiqing*) against both literary Chan and "heretical silent illumination," while Hongzhi taught luminous, non-dual *mozhao* serenity.',
          transitionWhy: 'This Song polarity migrated directly into Korea (Chinul’s *kanhwa*) and Japan (Dōgen’s *shikantaza* vs. Hakuin’s *kōan* Rinzai).',
        },
      ],
    },
    {
      id: 'chain-east-asian-metamorphosis-chinul-dogen',
      title: 'Cross-Border Synthesis: Chinul’s Seon–Hwaeom & Dōgen’s Practice–Verification',
      subfield: 'japanese-zen-dogen',
      arcSummary:
        'Follows the maturation of Chinese Chan in Korea and Japan, where systemic thinkers reconciled sudden-awakening rhetoric with doctrinal philosophy, temporality, and lifelong embodied practice.',
      synthesisTakeaway:
        'Far from "anti-philosophical," Chinul and Dōgen produced East Asia’s sharpest metaphysical syntheses—Chinul via Hwaeom–Seon complementarity and Dōgen via non-dual Being-Time.',
      linkedConceptIds: ['chinul-tono-chomsu', 'chinul-hwaeom-seon-bridge', 'dogen-genjokoan', 'dogen-uji-being-time'],
      steps: [
        {
          stepNumber: 1,
          label: 'The Goryeo Kyo–Seon Impasse',
          thinkerOrText: 'Bojo Chinul (late 12th c. Korea)',
          claim: 'Korean doctrinal scholars (*Gyo*) dismissed *Seon* as anti-scriptural, while *Seon* monks dismissed *Hwaeom* texts as dead concepts.',
          transitionWhy: 'Chinul sought an integrative path showing that doctrinal vision and meditation point to the same True Mind.',
        },
        {
          stepNumber: 2,
          label: 'Chinul’s Two-Stage Synthesis',
          thinkerOrText: 'Wŏndon sŏngbul-lon & Kanhwa gyŏrŭi-ron',
          claim: 'Chinul used Li Tongxuan’s *Hwaeom* to spark initial sudden understanding (*haeo* / *tono chŏmsu*), then deployed Dahui’s *hwadu* to purge subtle intellectualism (*ŭiji*).',
          transitionWhy: 'While Chinul preserved a "sudden insight followed by gradual cultivation" sequence, Dōgen in Japan collapsed the very gap between means and end.',
        },
        {
          stepNumber: 3,
          label: 'Dōgen’s Question of Original Enlightenment',
          thinkerOrText: 'Eihei Dōgen (Bendōwa & Shōbōgenzō, 13th c.)',
          claim: 'Troubled by Tendai *hongaku* ("if all beings are already inherently enlightened, why practice?"), Dōgen discovered *shushō-ittō* under Rujing in Song China.',
          transitionWhy: 'Practice is not a tool to manufacture future enlightenment; practice itself *is* the ongoing authentication (*shō*) of Buddha-nature.',
        },
        {
          stepNumber: 4,
          label: 'Being-Time & All Existence as Buddha-Nature',
          thinkerOrText: 'Shōbōgenzō "Uji" & "Busshō"',
          claim: 'Dōgen dissolved substance-vs.-time dualism: all existence *is* Buddha-nature (*shitsuu*), and every moment of practice *is* total Being-Time (*uji*).',
          transitionWhy: 'This radical non-instrumentalism defines Sōtō Zen philosophy and later inspired the twentieth-century Kyoto School.',
        },
      ],
    },
  ],
  argumentReconstructions: [
    {
      id: 'arg-huineng-mirror-deconstruction',
      title: 'Huineng’s Non-Dual Critique of Mirror-Wiping Gradualism',
      subfield: 'platform-sutra-sudden-gradual',
      proponent: 'Huineng (as presented in the Platform Sūtra)',
      sourceWork: 'Liuzu tanjing (Dunhuang S.5475 §§8–16; Zongbao ch. 1)',
      premises: [
        '1. If awakening is produced by wiping dust off a pre-existing "mind-mirror," then mind, mirror, dust, and purifier must exist as genuinely distinct entities.',
        '2. By Prajñāpāramitā emptiness (*wuxiang*), neither Bodhi (as a tree) nor Mind (as a mirror-stand) possesses intrinsic self-nature (*svabhāva*); originally not a single reified thing exists (*benlai wu yiwu* / Buddha-nature is always pure).',
        '3. Treating purification as an incremental manufacture of enlightenment reinforces the very subject–object dualism (*neng–suo*) that constitutes delusion.',
      ],
      bridgeRule:
        'A conditioned, dualistic process aiming at a future objectified state cannot generate unconditioned non-duality; only direct non-abiding (*wuzhu*) stops projecting the dualism.',
      conclusion:
        'Therefore, authentic Chan realization is sudden and non-dual (*dunwu* / *wunian*), manifesting immediately wherever conceptual clinging ceases.',
      steelmanVersion:
        'Huineng does not deny ethical discipline or meditation; he denies the *metaphysical picture* in which an ego-agent scrubs an internal object called "my mind" to earn future Buddhahood.',
      classicObjection:
        'Northern Chan & Kamalaśīla’s gradualist objection: Even if ultimate nature is empty, empirical mental habits (greed, anger) persist chronologically; refusing progressive remedies leaves delusion intact.',
      counterReply:
        'Huineng (and later Zongmi/Chinul) distinguishes ontological insight from moral vigilance: *wunian* does not mean halting all effort, but practicing *within* non-abiding (*dinghui dengchi*) rather than chasing a reified future prize.',
      seminarDebateMove:
        'Ask the gradualist: "At the exact moment you wipe the mirror, who is holding the cloth, and what is the cloth made of?" If both are empty, gradual scrubbing presupposes the very duality it claims to cure.',
      teachingAnalogy:
        'Trying to turn a fist into an open palm by polishing the knuckles: you don’t manufacture openness gradually—you simply stop clenching.',
    },
    {
      id: 'arg-huangbo-wuxin-anti-reification',
      title: 'Huangbo’s Argument That Conceptual "Seeking" Obscures One Mind',
      subfield: 'hongzhou-iconoclasm',
      proponent: 'Huangbo Xiyun',
      sourceWork: 'Chuanxin fayao & Wanling lu (T2012A/B)',
      premises: [
        '1. All Buddhas and all sentient beings are nothing other than the One Mind (*yixin*), which is without shape, boundary, or dualistic mark.',
        '2. Every act of conceptual searching ("seeking Buddha," "attaining emptiness," "accumulating merit to purchase awakening") operates by splitting reality into seeker (*nengqiu*) and sought (*suoqiu*).',
        '3. What is already the very ground of awareness cannot become an object found at the end of a conceptual search, just as fire cannot burn itself or an eye see itself.',
      ],
      bridgeRule:
        'Seeking an unconditioned whole as an external or future object presupposes its absence and actively produces dualistic delusion (*wangyuan*).',
      conclusion:
        'Therefore, awakening occurs solely through *wuxin* ("no-mind")—ceasing all conceptual projections and seeking—not through accumulating meritorious concepts.',
      steelmanVersion:
        'Huangbo’s *wuxin* is epistemic cessation of conceptual fabrication (*xilun* / *prapañca*), not neurological unconsciousness: "It is not that there is no mind, only no contrived conceptualizing."',
      classicObjection:
        'If seeking itself is delusion, then practicing meditation, keeping precepts, or studying sūtras is counterproductive; hence doesn’t Huangbo collapse into antinomian quietism?',
      counterReply:
        'Huangbo explicitly warns in *Wanling lu* against taking *wuxin* to mean sitting "like wood or stone" or abandoning compassion: ceasing conceptual grasping (*wangyuan*) frees natural responsiveness rather than inducing stupor.',
      seminarDebateMove:
        'Use Huangbo’s "forgetting conditions" (*wangyuan*) test: ask whether a practice is done *as a conceptual transaction* ("If I meditate X hours, I get Y awakening") or *without transactional clinging*.',
      teachingAnalogy:
        'Like wearing eyeglasses while frantically tearing up the room looking for your glasses: the act of searching presupposes you aren’t already looking *through* them.',
    },
    {
      id: 'arg-dogen-shusho-itto',
      title: 'Dōgen’s Argument for the Oneness of Practice and Verification (Shushō-ittō)',
      subfield: 'japanese-zen-dogen',
      proponent: 'Eihei Dōgen',
      sourceWork: 'Shōbōgenzō "Bendōwa" (1231) & "Genjōkōan" (1233)',
      premises: [
        '1. Under the *hongaku* (original enlightenment) premise, all beings already possess intrinsic awakening; if practice were merely an *instrumental means* to acquire a missing enlightenment, practice would either be redundant or deny original Buddha-nature.',
        '2. Conversely, claiming one is "already enlightened without needing practice" splits non-dual reality into a static essence (enlightenment) and an irrelevant activity (deluded daily action).',
        '3. In authentic *zazen* (*shikantaza*), seated practice is not a causal ladder leading toward future verification; rather, practice is the direct enactment (*shū*) of inherent verification (*shō*), and verification is nothing apart from practice.',
      ],
      bridgeRule:
        'Where *shū* (practice) and *shō* (verification) are non-dual (*ittō*), practice does not produce awakening as an external effect—it *expresses* and *actualizes* awakening in each moment.',
      conclusion:
        'Therefore, "because it is already the verification of practice, verification has no end; because it is the practice of verification, practice has no beginning" (*Bendōwa*).',
      steelmanVersion:
        'Dōgen solves the classic Mahāyāna paradox ("why cultivate if Buddha-nature is innate?") without falling into either causal instrumentalism (gradualism) or lazy antinomianism (cheap *hongaku*).',
      classicObjection:
        'Rinzai *kanhua* objection (later echoed by Hakuin’s critique of "do-nothing Sōtō"): If sitting itself is already enlightenment, how do you prevent beginners from mistaking ordinary drowsy sitting for true kenshō?',
      counterReply:
        'Dōgen insists in *Fukan zazengi* and *Bendōwa* that true *zazen* requires exacting bodily-mental alignment and "casting off body-mind" (*shinjin datsuraku*) under a true teacher—it is vigorous non-seeking practice, never complacent lounging.',
      seminarDebateMove:
        'Ask: "When a master cellist plays Bach, is the performance a *means* to become a musician, or the *actualization* of musicianship?" Instrumentalism works for scales, not for *shushō-ittō*.',
      teachingAnalogy:
        'Breathing is not a "tool" to earn life later; breathing *is* living in action—yet you still have to breathe deeply right now.',
    },
  ],
  operationalAnalysis: {
    id: 'proto-huatou-diagnosis',
    title: 'Chan/Seon Contemplative Diagnosis: Live Word vs. Dead Word & Antidotal Negation',
    subfield: 'song-kanhua-mozhao',
    purpose:
      'A step-by-step analytical protocol for diagnosing whether a practitioner or philosophical text is engaging authentic Chan non-duality or slipping into conceptual reification, quietism, or antinomianism.',
    steps: [
      {
        phase: '1. Locate the Attachment Axis',
        operation:
          'Identify whether the student is clinging to *being/attainment* (reifying Buddha-nature, kenshō, or stages as possessions) or to *non-being/blankness* (equating emptiness with stone-like torpor or moral indifference).',
        edgeCaseFailure:
          'Giving an emptiness negation ("there is no Buddha!") to someone already trapped in nihilism or apathy deepens despair instead of liberating.',
      },
      {
        phase: '2. Distinguish Huatou (Live Edge) from Huayi (Story-Gloss)',
        operation:
          'Test whether the practitioner is analyzing *why* Zhaozhou said "Wu" (scholastic *sagu* / dead word) or confronting the raw, unanswerable present edge (*hwalgu* / live word) before discursive framing.',
        edgeCaseFailure:
          'Mistaking clever paradoxical imitation ("nothing exists, pass the tea!") for genuine *huatou* breakthrough.',
      },
      {
        phase: '3. Apply Linji’s Siliujian / Antidotal Pivot',
        operation:
          'Determine which diagnostic strike fits the moment: snatch the person (shatter ego-seeking), snatch the environment (dissolve objective fixation), snatch both, or affirm both (free responsiveness).',
        edgeCaseFailure:
          'Theatrical mimicry—shouting or striking without genuine diagnostic discernment of the student’s clinging.',
      },
      {
        phase: '4. Verify Embodied Post-Insight Integration',
        operation:
          'Check whether insight translates into uncontrived ethical responsiveness (*baizhang* work, Chinul’s *chŏmsu*, Dōgen’s *gyōji* continuous practice) rather than claiming exemption from causality (*buluo yinguo*).',
        edgeCaseFailure:
          'Falling into the "Wild Fox" trap (*buluo yinguo*): mistaking emptiness for immunity from karma.',
      },
    ],
    workedCase: {
      scenario:
        'A brilliant graduate student reads *Linji lu* and *Wumenguan*, concludes "there is no attainment and no causality, so meditation and ethics are just dualistic crutches," and imitates Zhaozhou’s "Wu" in seminar.',
      diagnosis:
        'Diagnosed as **Conceptual *Huayi* Mimicry + Wild Fox Antinomianism (*Buluo yinguo*)**: the student has turned "no-attainment" into an intellectual shield (*ŭiji* in Chinul’s terms) to evade *sŭpki* habit transformation. Remedy: Apply Chinul’s *tono chŏmsu* distinction (*haeo* vs. *chŭngo*) + Baizhang’s *bumei yinguo* ("not blind to causality") + Dahui’s warning against literary *wenzi chan*.',
    },
    applyInDebateOrTeaching:
      'Use this 4-step protocol whenever evaluating Zen rhetoric in essays or seminars: ask (1) what clinging is being targeted, (2) is the move live-diagnostic or literal-dogmatic, and (3) how does it preserve causal-ethical accountability?',
  },
  wisdomOutline: [
    'Huineng’s *wunian* is not empty-headed blankness: "No" means free of dualistic marks; "thought" means thinking of Thusness.',
    'Mazu’s "Mind is Buddha" and "Neither mind nor Buddha" are sequential medicines, not competing metaphysical dogmas.',
    'Baizhang’s Wild Fox kōan turns on a single character: *buluo yinguo* ("not falling into causality" = lethal delusion) vs. *bumei yinguo* ("not obscuring causality" = awakening).',
    'Linji’s "True Person of No Rank" is affirmed at the sense-gates and immediately called a "dried shit-stick" the instant you try to objectify it.',
    'Dahui’s *kanhua* attacks intellectual *huayi* ("tail of speech") and dead quietism; Hongzhi’s *mozhao* attacks dull torpor ("dead tree Chan")—both demand vivid, non-reified wakefulness.',
    'Chinul bridged Korea’s *Gyo–Seon* divide with *tono chŏmsu*: sudden insight into innate Buddha-mind (*haeo*) must mature through gradual melting of habits (*chŏmsu*) and *hwadu* shattering of *ŭiji*.',
    'Dōgen’s *Genjōkōan* and *Shushō-ittō* refuse to split life into "means" and "end": seated practice does not *produce* awakening later; it *actualizes* awakening right now.',
    'Dōgen’s *Busshō* re-reads "all sentient beings *have* Buddha-nature" as *shitsuu*—"all existence *is* Buddha-nature"—dissolving substance-attribute dualism.',
  ],
  connectionsAndPatterns: {
    recurringPatterns: [
      {
        name: 'Medicine-and-Poison Dialectical Reversal',
        subfield: 'hongzhou-iconoclasm',
        mechanics:
          'Chan masters issue an affirmative pointer ("Mind is Buddha") to cure nihilism or despair, then negate that very formula ("Neither mind nor Buddha") the moment students turn the medicine into a doctrinal fetish.',
        canonicalExamples: [
          'Mazu: *Jixin jifo* → *Feixin feifo*',
          'Linji: "True person of no rank" → "dried shit-stick"',
          'Dahui burning the *Blue Cliff Record* woodblocks',
        ],
        recognitionCue: 'Whenever a master appears to flatly contradict an earlier famous saying of their own.',
        teachingHook: 'Ask students: "Why did the same doctor prescribe heat yesterday and ice today?"',
        linkedConceptIds: ['hongzhou-ordinary-mind', 'mazu-feixin-feifo', 'linji-true-person-no-rank'],
      },
      {
        name: 'Cataphatic Tathāgatagarbha Grounded by Apophatic Prajñāpāramitā',
        subfield: 'proto-chan-east-mountain',
        mechanics:
          'Whenever Chan leans too heavily on innate Buddha-nature (risking *ātman*-like essentialism), masters inject *Diamond Sūtra* non-abiding (*wuzhu*) or Madhyamaka emptiness to prevent substantialist reification.',
        canonicalExamples: [
          'East Mountain *shouxin* → *Platform Sūtra* "no tree, no stand"',
          'Hongzhi’s luminous silence paired with radical non-clinging',
          'Dōgen’s *Busshō* reading *shitsuu* (neither permanent soul nor non-existent void)',
        ],
        recognitionCue: 'Look for the pairing of "luminosity/Buddha-nature" with "not a single thing / non-abiding."',
        teachingHook: 'Show how East Asian Chan is a permanent marriage between *Nirvāṇa Sūtra* affirmation and *Diamond Sūtra* negation.',
        linkedConceptIds: ['lankavatara-to-diamond-shift', 'platform-sutra-wunian', 'dogen-bussho-shitsuu'],
      },
      {
        name: 'Retrospective Lineage & Institutional Myth-Making',
        subfield: 'platform-sutra-sudden-gradual',
        mechanics:
          'Later Song and Tang factions frequently projected golden-age monastic rules, uninterrupted patriarchates, and spontaneous dialogue scripts backward onto earlier figures to legitimize contemporary orthodoxy.',
        canonicalExamples: [
          'Shenhui’s 732 CE elevation of Huineng and construction of the Six Patriarchs',
          'Song *Chanyuan qinggui* (1103) & Yuan *Chixiu Baizhang qinggui* attributed back to Tang Baizhang',
          'Zongbao’s 1291 *Platform Sūtra* expansion vs. Dunhuang S.5475',
        ],
        recognitionCue: 'Check the date of the extant manuscript or anthology (often 10th–13th c.) vs. the 6th–9th c. figure quoted.',
        teachingHook: 'Explain John McRae’s "Rules of Zen Studies": it’s not true, and therefore it’s more important (philosophically revealing)!',
        linkedConceptIds: ['dunhuang-platform-philology', 'shenhui-huatai-polemic', 'baizhang-qinggui-work'],
      },
      {
        name: 'Polar Integration Over Flat Elimination',
        subfield: 'linji-caodong-polarity',
        mechanics:
          'Rather than erasing differences between Absolute and Relative, Sudden and Gradual, or Doctrine and Meditation, mature thinkers map their dynamic complementarity in daily praxis.',
        canonicalExamples: [
          'Dongshan’s Five Ranks (*pian* and *zheng*)',
          'Zongmi & Chinul’s *Tono chŏmsu* (Sudden Awakening + Gradual Cultivation)',
          'Dōgen’s *Shushō-ittō* (Practice = Verification)',
        ],
        recognitionCue: 'Two seemingly rival terms (*sudden/gradual*, *crooked/straight*, *practice/enlightenment*) held in productive non-dual tension.',
        teachingHook: 'Show that mature East Asian Zen is rarely one-sided reductionism; it choreographs polarity.',
        linkedConceptIds: ['dongshan-five-ranks', 'chinul-tono-chomsu', 'dogen-shusho-itto'],
      },
    ],
    crossConnections: [
      {
        targetSuiteId: 'tathagatagarbha-synthesis',
        targetSuiteTitle: 'Tathāgatagarbha & Yogācāra–Madhyamaka Synthesis',
        bridgeConcept: 'Naturally Luminous Mind, Suddenism (Samye Debate) & Critical Buddhism',
        structuralParallel:
          'Chan’s *jixin jifo*, Chinul’s *True Mind*, and Dōgen’s *Busshō* inherit the *Laṅkāvatāra* and *Awakening of Faith* architecture, while Heshang Moheyan’s Samye *wunian* debate directly mirrors Southern Chan’s sudden–gradual clash.',
        keyContrast:
          'Whereas Indian *Ratnagotravibhāga* and Kamalaśīla built systematic scholastic arguments for gradual *bhāvanā*, Tang–Song Chan forged performative, anti-reifying encounter rhetoric—yet still faced Hakamaya and Matsumoto’s *Critical Buddhism* charge of *dhātuvāda* (from which Dōgen was partly exempted or debated).',
        teachingBridge:
          'Read Moheyan’s Dunhuang *Zhengli jue* alongside Huineng’s *Platform Sūtra* to see how Tang Chan *wunian* collided head-on with Nālandā gradualism in Tibet.',
      },
      {
        targetSuiteId: 'chinese-buddhist-schools',
        targetSuiteTitle: 'Chinese Buddhist Philosophy: Tiantai, Huayan & Pure Land',
        bridgeConcept: 'Huayan Li–Shi Interpenetration & Tiantai Non-Dual Nature-Inclusion',
        structuralParallel:
          'Shitou’s *Cantongqi*, Dongshan’s Five Ranks (*pian–zheng*), Zongmi’s Huayan–Chan synthesis, and Chinul’s *Wŏndon sŏngbul-lon* (via Li Tongxuan) all presuppose Huayan’s non-obstruction of principle and phenomena (*lishi wuai*).',
        keyContrast:
          'Huayan and Tiantai built encyclopedic *panjiao* doctrinal taxonomies centered on the *Avataṃsaka* and *Lotus* sūtras, whereas Hongzhou and Linji Chan asserted "a special transmission outside the scriptures" (*jiaowai biechuan*) rooted in live master–disciple verification.',
        teachingBridge:
          'Show students that "outside the scriptures" never meant outside Huayan and Tiantai metaphysics: Dongshan’s Five Ranks is virtually Huayan *lishi wuai* set to contemplative choreography.',
      },
      {
        targetSuiteId: 'japanese-modern-kyoto',
        targetSuiteTitle: 'Japanese Traditions & The Kyoto School',
        bridgeConcept: 'Basho, Absolute Nothingness (Zettai Mu) & Dōgen’s Non-Dual Temporality',
        structuralParallel:
          'Nishida Kitarō, Tanabe Hajime, and Nishitani Keiji drew profoundly on Linji’s *wuyi zhenren*, Zhaozhou’s *Mu*, and Dōgen’s *Genjōkōan* / *Shinjin datsuraku* to formulate modern philosophies of "Absolute Nothingness" (*zettai mu*) and *śūnyatā* against Western Cartesian subjectivism.',
        keyContrast:
          'Classical Chan and Dōgen operated within monastic *zazen*, *kōan* dharma-combat, and Buddhist *śīla-samādhi-prajñā*, whereas the Kyoto School translated Zen insights into comparative post-Kantian/Heideggerian ontology (and faced political controversies over wartime nationalism).',
        teachingBridge:
          'Trace *Genjōkōan*’s "study the self → forget the self" directly into Nishitani’s *Religion and Nothingness* critique of Cartesian ego.',
      },
    ],
  },
  keyDistractors: [
    {
      id: 'dist-wunian-blankness',
      trapName: 'Wunian as Thought-Suppression / Blank Mindlessness',
      subfield: 'platform-sutra-sudden-gradual',
      severity: 'Classic',
      confusedPair: 'Huineng’s *wunian* ("no-thought") vs. *baishi nian* (suppressing all cognition like a stone)',
      whySmartLearnersFallForIt:
        'Literally translated, *wúniàn* means "no-thought," and Huangbo’s *wúxīn* means "no-mind"—leading readers to equate Zen meditation with emptying the mind of all sensory or cognitive awareness.',
      exactDistinction:
        'Huineng explicitly defines *wunian* as "not being stained amidst all thoughts" (*yu nian er wunian*)—thinking of Thusness without clinging or halting awareness—and condemns blank thought-suppression as "Dharma-bondage" (*fafu*).',
      primarySourceDisproof:
        'Liuzu tanjing §17 (Dunhuang S.5475): "If one gives up thinking of the hundred things and cuts off thoughts completely, one dies and is reborn elsewhere—that is a great mistake!"',
      quickDiagnosticTest:
        'Does the definition freeze cognition into lifeless blankness (*kumu*, dead wood/stone), or let cognition flow unattached amid phenomena?',
      argueToExposeIt:
        'Quote Huineng’s lamp-and-light metaphor (*dinghui dengchi*): wisdom (*prajñā*) is the active luminous functioning of calm (*samādhi*), never comatose stupor.',
    },
    {
      id: 'dist-ordinary-mind-complacency',
      trapName: 'Ordinary Mind as Antinomian Egoic Indulgence',
      subfield: 'hongzhou-iconoclasm',
      severity: 'Classic',
      confusedPair: 'Mazu’s *pingchangxin* ("ordinary mind") vs. unexamined everyday habits and impulses',
      whySmartLearnersFallForIt:
        'Hearing that "carrying water and chopping wood" is the Way and "this very mind is Buddha," readers infer that ordinary greedy or lazy impulses need no transformation.',
      exactDistinction:
        'Mazu defines *pingchangxin* rigorously as mind free of artificial contrivance (*wu zaozuo*), dualistic judgment (*wu shifei*), and grasping/rejecting (*wu qushe*)—i.e., primordial equanimous responsiveness, not habitual *kleśa* indulgence.',
      primarySourceDisproof:
        'Mazu Daoyi guanglu & Wumenguan Case 19 (Zhaozhou asking Nanquan, "What is the Way?").',
      quickDiagnosticTest:
        'Does the claim preserve *wu qushe* (freedom from grasping and aversion) and ethical accountability (*bumei yinguo*), or excuse unwholesome behavior?',
      argueToExposeIt:
        'Pair Mazu’s "Ordinary mind is the Way" with Baizhang’s Wild Fox kōan (*bumei yinguo*): awakened ordinary action never claims exemption from moral causality.',
    },
    {
      id: 'dist-dogen-bussho-have',
      trapName: 'Translating Dōgen’s Busshō as "Sentient Beings Possess Buddha-Nature"',
      subfield: 'japanese-zen-dogen',
      severity: 'Lethal',
      confusedPair: 'Standard Chinese *shitsu u busshō* ("all beings *have* Buddha-nature") vs. Dōgen’s *shitsuu busshō* ("*all existence IS* Buddha-nature")',
      whySmartLearnersFallForIt:
        'Dōgen is quoting the famous line from the *Mahāparinirvāṇa Sūtra* (*yiqie zhongsheng xiyou foxing*), so anyone relying on standard grammar assumes Dōgen accepts the "sentient beings possess a hidden kernel" reading.',
      exactDistinction:
        'In *Shōbōgenzō* "Busshō," Dōgen deliberately breaks classical syntax to read *shitsu-u* (悉有, "all-existence" / "whole being") as a compound subject equated with *busshō*—meaning mountains, rivers, and tiles *are* Buddha-nature, not containers housing a separate internal property.',
      primarySourceDisproof:
        'Dōgen, Shōbōgenzō, fascicle "Busshō" (1241): "Whole-being is the Buddha-nature (*shitsuu kore busshō nari*); one part of whole-being is called sentient beings."',
      quickDiagnosticTest:
        'Ask: In Dōgen’s *Busshō*, is Buddha-nature an inner *possession* inside sentient beings, or the *totality* of impermanent existence itself?',
      argueToExposeIt:
        'Show Dōgen’s explicit critique of the Senika heresy and his insistence that *mu-busshō* ("no-Buddha-nature") is equally true against essentialist possession.',
    },
    {
      id: 'dist-hongzhi-dead-emptiness',
      trapName: 'Caricaturing Hongzhi’s Mozhao as Dahui’s "Heretical Silent Illumination"',
      subfield: 'song-kanhua-mozhao',
      severity: 'Subtle',
      confusedPair: 'Hongzhi Zhengjue’s actual *mozhao* teaching vs. Dahui Zonggao’s polemical target *mozhao xiechan*',
      whySmartLearnersFallForIt:
        'Dahui was the dominant voice of Song Rinzai/Linji *kanhua* and fiercely attacked "silent illumination Chan," causing readers to assume Hongzhi actually taught dull, passive quietism.',
      exactDistinction:
        'While Dahui attacked degenerate quietists who sat blankly like dead trees (*kumu chanjia*) rejecting enlightenment, Hongzhi’s *Mozhao ming* explicitly pairs *mo* (silence = non-discursive clarity) with *zhao* (illumination = radiant, responsive awareness) and rejects lifeless torpor.',
      primarySourceDisproof:
        'Hongzhi Zhengjue, Mozhao ming (Inscription on Silent Illumination, T2001): "Silently and serenely one forgets words; clearly and vividly it appears before you."',
      quickDiagnosticTest:
        'Does the text teach blank stupor devoid of wisdom, or simultaneous stillness (*mo*) and vivid panoramic awareness (*zhao*)?',
      argueToExposeIt:
        'Note the historical friendship between Dahui and Hongzhi: when Hongzhi died in 1157, he entrusted his temple affairs and funeral to Dahui—proving Dahui’s polemic targeted lazy imitators, not Hongzhi’s own realization.',
    },
    {
      id: 'dist-platform-sutra-dunhuang',
      trapName: 'Treating the 1291 Zongbao Platform Sūtra as Huineng’s Verbatim 7th-Century Transcript',
      subfield: 'platform-sutra-sudden-gradual',
      severity: 'Lethal',
      confusedPair: 'Later Yuan Zongbao recension (T2008) vs. early Dunhuang manuscript (S.5475 / P.2005)',
      whySmartLearnersFallForIt:
        'Most popular English translations (including Red Pine and Price/Wong) follow the expanded 1291 Zongbao text, including the famous line *benlai wu yiwu* ("originally not a single thing").',
      exactDistinction:
        'The earliest extant Dunhuang manuscript (S.5475, c. 8th–9th c.) is roughly half the length of Zongbao, contains two different versions of Huineng’s verse (featuring *foxing chang qingjing* "Buddha-nature is always pure" rather than *benlai wu yiwu* in its primary version, though Dunhuang also shows fluidity), and lacks later Tang–Song encounter dialogues added over five centuries.',
      primarySourceDisproof:
        'Stein 5475 (British Library Dunhuang MS); Philip Yampolsky, The Platform Sutra of the Sixth Patriarch (1967); Morten Schlütter’s philological studies.',
      quickDiagnosticTest:
        'Check whether a quoted anecdote (e.g., wind-vs.-flag at Guangxiao Temple or elaborated Dharma transmissions) belongs to the Dunhuang stratum or Song–Yuan expansions.',
      argueToExposeIt:
        'Explain that the *Platform Sūtra* is a living, stratified textual tradition reflecting evolving Southern Chan ideology—not a stenographic court record from 677 CE.',
    },
    {
      id: 'dist-chinul-pure-suddenism',
      trapName: 'Confusing Chinul’s Tono Chŏmsu with Either Gradualism or Pure Sudden-Sudden',
      subfield: 'korean-seon-chinul',
      severity: 'Subtle',
      confusedPair: 'Chinul’s *Tono chŏmsu* (Sudden Awakening, Gradual Cultivation) vs. *Chŏmo chŏmsu* or *Tono tonsu*',
      whySmartLearnersFallForIt:
        'Because Chinul champions sudden insight into True Mind and later adopts Dahui’s *hwadu*, students collapse him into pure suddenism (*tono tonsu*)—or, seeing his emphasis on gradual habit-purification, mistake him for a gradualist (*chŏmo*).',
      exactDistinction:
        'Chinul explicitly defends *tono chŏmsu* in *Susim-gyŏl* and *Pŏpjip*: awakening to original mind (*haeo*) is **sudden**, because True Mind is indivisible; cultivation (*chŏmsu*) after awakening is **gradual**, because karmic habits (*sŭpki*) dissolve progressively—while reserving *kanhwa* as a shortcut for upper capacities to reach *chŭngo*.',
      primarySourceDisproof:
        'Bojo Chinul, Susim-gyŏl (Secrets on Cultivating the Mind) & Kanhwa gyŏrŭi-ron (Resolving Doubts About Observing the Hwadu).',
      quickDiagnosticTest:
        'Ask: What is sudden (*tono*) and what is gradual (*chŏmsu*)? Insight into True Mind is sudden; removal of *sŭpki* habits is gradual.',
      argueToExposeIt:
        'Contrast Chinul’s *Susim-gyŏl* (gradual melting of frost after seeing the sun) with his *Kanhwa gyŏrŭi-ron* (using the *hwadu* to cut off residual *ŭiji* intellectualism).',
    },
  ],
  questions: [
    {
      id: 'q-16-001',
      number: 1,
      tier: 'Basic',
      subfield: 'proto-chan-east-mountain',
      topic: 'Two Entrances in Bodhidharma’s Erru Sixing Lun',
      sourceAnchor: 'Erru sixing lun (Treatise on the Two Entrances and Four Practices)',
      stem: 'In the Erru sixing lun attributed to Bodhidharma, what are the "Two Entrances" (*erru*) to the Way?',
      options: [
        'Entrance of Principle (*liru*) and Entrance of Practice (*xingru*)',
        'Entrance of Sudden Shouts and Entrance of Silent Illumination',
        'Entrance of the Five Ranks and Entrance of the Four Shouts',
        'Entrance of Monastic Vinaya and Entrance of Tantra',
      ],
      correctIndex: 0,
      correctExplanation:
        'The *Erru sixing lun*, recorded by Bodhidharma’s disciple Tanlin, opens by stating there are many paths to the Way, yet essentially two entrances: the Entrance of Principle (*liru*, realizing one true nature through scriptural faith and *biguan* wall-gazing) and the Entrance of Practice (*xingru*, the Four Practices in daily life).',
      teachingTakeaway: 'Earliest proto-Chan already pairs non-dual contemplative insight (*liru*) with ethical–karmic practice (*xingru*).',
      distractorAnalysis: {
        1: {
          trapName: 'Song–Tang Conflation',
          whyTempting: 'Uses famous later Chan methods.',
          refutation: 'Shouts (Linji) and Silent Illumination (Hongzhi) belong centuries after Bodhidharma.',
        },
        2: {
          trapName: 'Ninth-Century Mix-up',
          whyTempting: 'Both are famous numerical formulas in Chan.',
          refutation: 'Five Ranks belong to Dongshan and Four Shouts to Linji in the late Tang.',
        },
        3: {
          trapName: 'Vajrayāna Projection',
          whyTempting: 'Early Chan did interact with Vinaya.',
          refutation: 'Tantra is not one of Bodhidharma’s Two Entrances.',
        },
      },
    },
    {
      id: 'q-16-002',
      number: 2,
      tier: 'Basic',
      subfield: 'proto-chan-east-mountain',
      topic: 'Four Practices of the Erru Sixing Lun',
      sourceAnchor: 'Erru sixing lun',
      stem: 'Which of the following is the FIRST of Bodhidharma’s Four Practices (*sixing*) in the Erru sixing lun?',
      options: [
        'Practicing Zazen for seven days without lying down',
        'Debating Confucian literati on filial piety',
        'Requiting enmity (*baoyuan xing*)—accepting suffering calmly as the fruition of past karma without resentment',
        'Meditating on Zhaozhou’s "Wu" until Great Doubt arises',
      ],
      correctIndex: 2,
      correctExplanation:
        'The Four Practices are: (1) *baoyuan xing* (accepting enmity/suffering as karmic repayment without anger), (2) *suiyuan xing* (following conditions equanimously without clinging to fortune), (3) *wusuoqiu xing* (seeking nothing), and (4) *chengfa xing* (acting in accord with Dharma emptiness / six perfections).',
      teachingTakeaway: 'Bodhidharma’s first practical step transforms everyday adversity via karmic acceptance rather than mystical withdrawal.',
      distractorAnalysis: {
        0: {
          trapName: 'Later Sesshin Practice',
          whyTempting: 'Intensive seven-day meditation is famous in Zen.',
          refutation: 'Sesshin retreats are later institutional forms, not the first of the Four Practices.',
        },
        1: {
          trapName: 'Song Literati Projection',
          whyTempting: 'Later Chan apologized to Confucianism.',
          refutation: 'Not part of Bodhidharma’s Four Practices.',
        },
        3: {
          trapName: 'Song Kanhua Anachronism',
          whyTempting: 'Great Doubt is central in Suite 16.',
          refutation: 'Zhaozhou and Dahui lived 300–600 years after Bodhidharma.',
        },
      },
    },
    {
      id: 'q-16-003',
      number: 3,
      tier: 'Intermediate',
      subfield: 'proto-chan-east-mountain',
      topic: 'Meaning of Biguan ("Wall-Gazing")',
      sourceAnchor: 'Erru sixing lun; Jingde Chuandeng lu',
      stem: 'In the Erru sixing lun, how is Bodhidharma’s term *biguan* ("wall-gazing") philosophically defined?',
      options: [
        'Studying architectural murals inside Shaolin temple caves',
        'Abiding unmoved like a sheer upright wall, free from self–other discrimination and conceptual wavering',
        'Visualizing a bright white mandala on a plaster wall until hallucinations cease',
        'Refusing to speak to any layperson for nine consecutive years',
      ],
      correctIndex: 1,
      correctExplanation:
        'In *Erru sixing lun*, *biguan* characterizes the Entrance of Principle: "steadfastly abiding without shifting, not following written teachings, mysteriously merging with the Way, without discrimination, tranquil and non-acting"—a mind upright and unshakeable like a wall (*ru qiangbi*), rather than merely staring at bricks.',
      teachingTakeaway: '*Biguan* is a metaphor for an unshakeable, non-discriminating mind—though hagiography later literalized it into nine years facing a cave wall.',
      distractorAnalysis: {
        0: {
          trapName: 'Art-Historical Literalism',
          whyTempting: 'Plays on "wall" and "gazing."',
          refutation: 'The text uses "wall" (*bi*) as an emblem of unwavering mental stillness, not mural viewing.',
        },
        2: {
          trapName: 'Kasiṇa / Tantric Substitution',
          whyTempting: 'Resembles Theravāda *paṭhavī-kasiṇa*.',
          refutation: '*Erru sixing lun* describes non-discriminating stillness, not eidetic visualization.',
        },
        3: {
          trapName: 'Hagiographical Conflation',
          whyTempting: 'Echoes the later legend of Bodhidharma’s nine years at Shaolin.',
          refutation: 'The nine-year Shaolin legend is later hagiography, not the doctrinal definition of *biguan* in *Erru sixing lun*.',
        },
      },
    },
    {
      id: 'q-16-004',
      number: 4,
      tier: 'Intermediate',
      subfield: 'proto-chan-east-mountain',
      topic: 'East Mountain Shift from Laṅkāvatāra to Diamond Sūtra',
      sourceAnchor: 'Lengqie shizi ji; Xiuxin yaolun; Platform Sūtra',
      stem: 'Which major scriptural shift occurred across the Fifth Patriarch Hongren’s East Mountain community and Huineng’s Southern Chan?',
      options: [
        'From the Lotus Sūtra exclusively to the Pāli Abhidhamma',
        'From the Yogācāra–Tathāgatagarbha Laṅkāvatāra Sūtra toward the Prajñāpāramitā Vajracchedikā (Diamond Sūtra)',
        'From the Diamond Sūtra toward the Tantric Guhyasamāja',
        'From Chinese translations back to Sanskrit memorization only',
      ],
      correctIndex: 1,
      correctExplanation:
        'Early Chan ("Laṅkāvatāra masters" in *Lengqie shizi ji*) prized Guṇabhadra’s four-fascicle *Laṅkāvatāra Sūtra*. Beginning around Daoxin and especially Hongren and Huineng (whose awakening story centers on hearing "give rise to a mind abiding nowhere"), the *Vajracchedikā* (*Diamond Sūtra*) displaced the *Laṅkāvatāra* as Chan’s premier scriptural touchstone.',
      teachingTakeaway: 'The shift from *Laṅkāvatāra* to *Diamond Sūtra* parallels Chan’s transition from introspective mind-guarding to radical non-abiding.',
      distractorAnalysis: {
        0: {
          trapName: 'Sectarian Mismatch',
          whyTempting: 'Lotus Sūtra is Tiantai’s core.',
          refutation: 'Neither East Mountain nor Southern Chan replaced the Lotus with Pāli Abhidhamma.',
        },
        2: {
          trapName: 'Wrong Direction and Tradition',
          whyTempting: 'Guhyasamāja is Tantric.',
          refutation: 'Chan moved toward *Vajracchedikā* emptiness, not Indian Anuttarayoga Tantra.',
        },
        3: {
          trapName: 'Linguistic Inversion',
          whyTempting: 'Sounds scholarly.',
          refutation: 'Chan thrived in vernacular and literary Chinese, not Sanskrit-only memorization.',
        },
      },
    },
    {
      id: 'q-16-005',
      number: 5,
      tier: 'Basic',
      subfield: 'proto-chan-east-mountain',
      topic: 'Sengcan’s Xinxin Ming Opening Principle',
      sourceAnchor: 'Xinxin ming (Inscription on Faith in Mind, T2010)',
      stem: 'How does the Xinxin ming (attributed to the Third Patriarch Sengcan) open its diagnosis of delusion?',
      options: [
        '"The Great Way is not difficult—only avoid picking and choosing (*wei xian jianze*)."',
        '"First master the five hundred precepts, then contemplate emptiness."',
        '"Only those born in southern China possess innate Buddha-nature."',
        '"Abandon all breath and wait for Maitreya in Tuṣita heaven."',
      ],
      correctIndex: 0,
      correctExplanation:
        'The *Xinxin ming* famously begins: "The Great Way is not difficult; it just dislikes picking and choosing (*zhidao wunan, wei xian jianze*). Only when free of hate and love is everything crystal clear." Dualistic preference—clinging to one pole over another—is the root of obscuration.',
      teachingTakeaway: 'Sengcan diagnoses delusion not as lack of special mystical states, but as compulsive preference (*jianze*).',
      distractorAnalysis: {
        1: {
          trapName: 'Gradual Vinaya Substitution',
          whyTempting: 'Precepts are part of Buddhism.',
          refutation: 'The *Xinxin ming* targets dualistic mental discrimination, not enumerating precepts.',
        },
        2: {
          trapName: 'Regional Joke Misread',
          whyTempting: 'Echoes Huineng’s "barbarian from the south" dialogue.',
          refutation: 'Huineng *refuted* regional bias against southern Buddha-nature, and this is not in *Xinxin ming*.',
        },
        3: {
          trapName: 'Yogācāra Devotionalism',
          whyTempting: 'Maitreya devotion is found in Xuanzang’s circle.',
          refutation: 'Completely foreign to the non-dual *Xinxin ming*.',
        },
      },
    },
    {
      id: 'q-16-006',
      number: 6,
      tier: 'Intermediate',
      subfield: 'proto-chan-east-mountain',
      topic: 'Hongren’s Shouxin ("Guarding the Mind")',
      sourceAnchor: 'Xiuxin yaolun (T2011)',
      stem: 'In Hongren’s East Mountain treatise Xiuxin yaolun, what does *shouxin* ("guarding the true mind") refer to?',
      options: [
        'Keeping a vigil by the monastery gate against Tang tax collectors',
        'Maintaining constant lucid awareness of one’s own original pure mind without letting deluded thoughts obscure it',
        'Memorizing every word of the Yogācārabhūmi before ordaining',
        'Suppressing all breathing until heart rate stops',
      ],
      correctIndex: 1,
      correctExplanation:
        'The *Xiuxin yaolun* teaches *shou ben zhenxin* ("guarding the original true mind") as the supreme shortcut: recognizing that the pure sun of Buddha-nature lies behind clouds of delusion and sustaining uninterrupted mindfulness of it.',
      teachingTakeaway: 'East Mountain *shouxin* bridges *Tathāgatagarbha* purity with continuous contemplative presence—later critiqued by Huineng/Shenhui if reified into dualistic watching.',
      distractorAnalysis: {
        0: {
          trapName: 'Literal Pun',
          whyTempting: '*Shou* means "guard."',
          refutation: 'The text is an interior contemplative manual, not monastic security.',
        },
        2: {
          trapName: 'Scholastic Displacement',
          whyTempting: 'Xuanzang translated *Yogācārabhūmi* in the same century.',
          refutation: 'Hongren explicitly offered *shouxin* as simpler and more direct than vast scholastic study.',
        },
        3: {
          trapName: 'Extreme Asceticism',
          whyTempting: 'Resembles non-Buddhist breath-mortification.',
          refutation: 'Rejected in early Buddhism and *Xiuxin yaolun* alike.',
        },
      },
    },
    {
      id: 'q-16-007',
      number: 7,
      tier: 'Expert',
      subfield: 'proto-chan-east-mountain',
      topic: 'Historiography of the Lengqie Shizi Ji',
      sourceAnchor: 'Jingjue, Lengqie shizi ji (T2837)',
      stem: 'Why is Jingjue’s early eighth-century Lengqie shizi ji crucial to modern Chan historiography?',
      options: [
        'It proves Huineng was already universally recognized as sole Sixth Patriarch in 670 CE',
        'It preserves an early Northern/East Mountain lineage that traces from Guṇabhadra (the Laṅkāvatāra translator) through Bodhidharma down to Shenxiu—before Shenhui’s Southern polemic',
        'It contains the earliest complete text of the Blue Cliff Record',
        'It was written in Japanese by Dōgen during his stay in Song China',
      ],
      correctIndex: 1,
      correctExplanation:
        'Compiled around 713–716 by Jingjue (a disciple of Xuanze and Shenxiu’s circle), the *Lengqie shizi ji* constructs a seven-generation *Laṅkāvatāra* succession beginning with Guṇabhadra and culminating in Shenxiu (mentioning Huineng only briefly among ten disciples of Hongren)—proving the Huineng-centered orthodoxy was a later Southern triumph.',
      teachingTakeaway: 'Dunhuang texts like *Lengqie shizi ji* reveal that Chan’s "unbroken patriarchate" was contested and retroactively curated by competing factions.',
      distractorAnalysis: {
        0: {
          trapName: 'Retrospective Orthodoxy Bias',
          whyTempting: 'Later Chan treats Huineng’s sole primacy as timeless fact.',
          refutation: 'Jingjue actually highlights Shenxiu, not Huineng, as primary heir.',
        },
        2: {
          trapName: 'Four-Century Anachronism',
          whyTempting: 'Both are major Chan collections.',
          refutation: '*Blue Cliff Record* dates to the twelfth century (1125), 400 years after Jingjue.',
        },
        3: {
          trapName: 'Geographic–Temporal Mismatch',
          whyTempting: 'Dōgen did write in China (*Hōkyōki*).',
          refutation: 'Jingjue was an 8th-century Chinese Northern Chan compiler.',
        },
      },
    },
    {
      id: 'q-16-008',
      number: 8,
      tier: 'Basic',
      subfield: 'platform-sutra-sudden-gradual',
      topic: 'Three Principles of the Platform Sūtra',
      sourceAnchor: 'Liuzu tanjing (Platform Sūtra §17)',
      stem: 'In the Platform Sūtra, what triad of terms summarizes Huineng’s Dharma-gate (*famen*)?',
      options: [
        'No-thought (*wunian*) as principle, formlessness (*wuxiang*) as body, and non-abiding (*wuzhu*) as root',
        'Precepts as barrier, mantra as seed, and mandala as abode',
        'Five Skandhas, Twelve Links, and Eighteen Dhātus',
        'Four Shouts, Five Ranks, and Three Mysteries',
      ],
      correctIndex: 0,
      correctExplanation:
        'Huineng explicitly declares in the *Platform Sūtra*: "This Dharma-gate of mine from former times has established no-thought (*wunian*) as its principle (*zong*), formlessness (*wuxiang*) as its body (*ti*), and non-abiding (*wuzhu*) as its root (*ben*)."',
      teachingTakeaway: 'These three "no/without" terms (*wunian*, *wuxiang*, *wuzhu*) translate Prajñāpāramitā emptiness directly into contemplative psychology.',
      distractorAnalysis: {
        1: {
          trapName: 'Esoteric / Vajrayāna Shift',
          whyTempting: 'Mentions mantra and mandala.',
          refutation: 'Characteristic of Tantric ritual, not Huineng’s *Platform Sūtra*.',
        },
        2: {
          trapName: 'Abhidharma Taxonomy',
          whyTempting: 'Classic foundational Buddhist lists.',
          refutation: 'Not the signature three-term Dharma-gate of *Platform Sūtra* §17.',
        },
        3: {
          trapName: 'Late-Tang Anthology Blend',
          whyTempting: 'All three appear in Suite 16.',
          refutation: 'These belong to Linji and Dongshan over a century after Huineng.',
        },
      },
    },
    {
      id: 'q-16-009',
      number: 9,
      tier: 'Intermediate',
      subfield: 'platform-sutra-sudden-gradual',
      topic: 'Lamp and Light Metaphor (Dinghui Dengchi)',
      sourceAnchor: 'Liuzu tanjing (§§13–15)',
      stem: 'How does the Platform Sūtra resolve the relationship between meditative concentration (*ding* / *samādhi*) and liberating wisdom (*hui* / *prajñā*)?',
      options: [
        '*Ding* must be perfected for ten years before *hui* can begin',
        '*Ding* and *hui* are non-dual and simultaneous (*dinghui dengchi*), like a lamp and its light',
        '*Hui* destroys *ding* as an obstacle to sudden awakening',
        'Only laypeople practice *hui* while monastics practice *ding*',
      ],
      correctIndex: 1,
      correctExplanation:
        'Huineng rejects treating *samādhi* and *prajñā* as sequential stages (first *ding*, then *hui*): *ding* is the substance (*ti*) of *hui*, and *hui* is the function (*yong*) of *ding*. Like a lamp and its light, when the lamp is present, light is instantaneously present.',
      teachingTakeaway: '*Dinghui dengchi* undermines gradualism at its root: stillness without wisdom is dullness; wisdom without stillness is conceptual chatter.',
      distractorAnalysis: {
        0: {
          trapName: 'Sequential Gradualism',
          whyTempting: 'Matches some *śamatha-then-vipaśyanā* manuals.',
          refutation: 'Huineng explicitly criticizes sequential separation of *ding* and *hui* as dualistic.',
        },
        2: {
          trapName: 'Antagonistic Splitting',
          whyTempting: 'Sounded radical.',
          refutation: '*Platform Sūtra* insists *ding* and *hui* are inherently united, never enemies.',
        },
        3: {
          trapName: 'Sociological Invention',
          whyTempting: 'Huineng did address laypeople.',
          refutation: '*Platform Sūtra* teaches universal non-duality of *ding* and *hui* for all.',
        },
      },
    },
    {
      id: 'q-16-010',
      number: 10,
      tier: 'Advanced',
      subfield: 'platform-sutra-sudden-gradual',
      topic: 'Shenhui’s 732 CE Huatai Polemic',
      sourceAnchor: 'Heze Shenhui, Puti Damo nanzong ding shifei lun',
      stem: 'What was the decisive historical and doctrinal move made by Heze Shenhui at the 732 CE assembly at Dayun Monastery in Huatai?',
      options: [
        'He reconciled Northern and Southern Chan by declaring Shenxiu and Huineng joint Sixth Patriarchs',
        'He attacked Northern Chan (Puji/Shenxiu) as a collateral, gradualist school and promoted Huineng as sole legitimate Sixth Patriarch teaching Sudden Awakening',
        'He introduced Japanese *zazen* manuals into the Tang imperial court',
        'He rejected the *Platform Sūtra* as a Daoist forgery',
      ],
      correctIndex: 1,
      correctExplanation:
        'At the 732 CE Huatai "Great Dharma Assembly Without Barriers," Shenhui launched a sharp polemical campaign against Puji and Northern Chan, labeling them "collateral lineage, gradual teaching" (*pangzong jianjiao*) while establishing Huineng as the sole rightful Sixth Patriarch of the "direct Southern Sudden lineage."',
      teachingTakeaway: 'The famous "Southern Sudden vs. Northern Gradual" dichotomy owes its canonical victory less to Huineng personally than to Shenhui’s brilliant mid-8th-century advocacy.',
      distractorAnalysis: {
        0: {
          trapName: 'Harmonizing Revisionism',
          whyTempting: 'Zongmi later harmonized them somewhat.',
          refutation: 'Shenhui’s 732 CE Huatai speech was overtly adversarial, demanding exclusive legitimacy.',
        },
        2: {
          trapName: 'Reverse-Direction Anachronism',
          whyTempting: 'Mentions *zazen*.',
          refutation: 'Japanese Zen arose five centuries *after* Tang Chan.',
        },
        3: {
          trapName: 'Opposite of Shenhui’s Role',
          whyTempting: 'Scholars debate authorship of the *Platform Sūtra*.',
          refutation: 'Shenhui championed Huineng’s authority, which fed directly into the *Platform Sūtra*’s elevation.',
        },
      },
    },
    {
      id: 'q-16-011',
      number: 11,
      tier: 'Expert',
      subfield: 'platform-sutra-sudden-gradual',
      topic: 'Philological Discrepancy in Huineng’s Verse (Dunhuang vs. Zongbao)',
      sourceAnchor: 'Dunhuang MS Stein 5475 vs. Zongbao T2008',
      stem: 'Which textual fact distinguishes the early Dunhuang manuscript (S.5475) of the Platform Sūtra from the later 1291 Zongbao standard edition regarding Huineng’s famous verse?',
      options: [
        'The Dunhuang manuscript omits Shenxiu’s mirror verse altogether',
        'In the Dunhuang version’s primary stanza, the third line reads "Buddha-nature is always pure" (*foxing chang qingjing*) rather than the later universally famous "Originally not a single thing exists" (*benlai wu yiwu*)',
        'The Dunhuang version attributes the verse to Mazu Daoyi',
        'The Zongbao edition is half the length of the Dunhuang manuscript',
      ],
      correctIndex: 1,
      correctExplanation:
        'Dunhuang S.5475 presents two variant verses for Huineng, the first of which actually reads *foxing chang qingjing* ("Buddha-nature is always pure") in line 3—whereas *benlai wu yiwu* ("originally not a single thing") gained exclusive canonical dominance via Shenhui’s emphasis and later Song–Yuan editions like Huixin and Zongbao (which doubled the text’s length).',
      teachingTakeaway: 'Knowing the *foxing chang qingjing* vs. *benlai wu yiwu* textual shift reveals how Southern Chan gradually sharpened its *Prajñāpāramitā* apophatic edge.',
      distractorAnalysis: {
        0: {
          trapName: 'Overstatement',
          whyTempting: 'Dunhuang lacks later anecdotes.',
          refutation: 'Shenxiu’s mirror verse is definitely present in Dunhuang S.5475.',
        },
        2: {
          trapName: 'Lineage Confusion',
          whyTempting: 'Mazu is another Southern giant.',
          refutation: 'Mazu is absent from the Dunhuang *Platform Sūtra* core narrative.',
        },
        3: {
          trapName: 'Inverted Expansion Direction',
          whyTempting: 'Easy to mix up shorter vs. longer.',
          refutation: 'Zongbao (T2008) is roughly *twice* as long (~20,000+ chars) as Dunhuang (~12,000 chars), not half.',
        },
      },
    },
    {
      id: 'q-16-012',
      number: 12,
      tier: 'Advanced',
      subfield: 'platform-sutra-sudden-gradual',
      topic: 'Zongmi’s Critique of Hongzhou Chan',
      sourceAnchor: 'Guifeng Zongmi, Chan yuan zhuquanji duxu & Chan Chart',
      stem: 'Why did the ninth-century Huayan–Chan patriarch Guifeng Zongmi critique Mazu’s Hongzhou school in his Chan Chart (*Zhonghua chuanxindi chanmen shizi chengxi tu*)?',
      options: [
        'Because Hongzhou refused to recognize the Bodhidharma lineage',
        'Because Hongzhou treated all spontaneous mental and bodily functions equally as Buddha-nature ("all is real"), risking neglect of discriminating between wholesome cultivation and deluded habits',
        'Because Hongzhou promoted Pure Land recitation over meditation',
        'Because Hongzhou insisted on reading Sanskrit Abhidharma daily',
      ],
      correctIndex: 1,
      correctExplanation:
        'While praising Hongzhou’s non-duality, Zongmi argued that Hongzhou focused exclusively on Buddha-nature’s dynamic *function* (*yong*) as identical with principle (*ti*), erasing the distinction between deluded karmic impulses and pure luminous awareness (*lingzhi*), and thereby undercutting *jianxiu* (gradual ethical/meditative cultivation).',
      teachingTakeaway: 'Zongmi’s critique—favoring Heze Shenhui’s *lingzhi* ("numinous awareness") + *dunwu jianxiu*—became the direct philosophical ancestor of Korean master Chinul.',
      distractorAnalysis: {
        0: {
          trapName: 'False Historical Claim',
          whyTempting: 'Lineage disputes were common.',
          refutation: 'Hongzhou claimed descent from Huineng via Nanyue Huairang.',
        },
        2: {
          trapName: 'Later Ming–Song Conflation',
          whyTempting: 'Later Chan–Pure Land syncretism (*nifu*) arose in Ming/Song.',
          refutation: 'Mazu’s Hongzhou was known for encounter iconoclasm, not *nianfo* dominance.',
        },
        3: {
          trapName: 'Scholastic Inversion',
          whyTempting: 'Contrasts with Hongzhou.',
          refutation: 'Hongzhou was famous for downplaying scholastic Abhidharma.',
        },
      },
    },
    {
      id: 'q-16-013',
      number: 13,
      tier: 'Basic',
      subfield: 'hongzhou-iconoclasm',
      topic: 'Mazu’s Two Formulas: Jixin Jifo and Feixin Feifo',
      sourceAnchor: 'Wumenguan Cases 30 & 33; Jingde Chuandeng lu ch. 6',
      stem: 'Why did Mazu Daoyi shift from teaching "This very mind is Buddha" (*jixin jifo*) to later declaring "Neither mind nor Buddha" (*feixin feifo*)?',
      options: [
        'He converted from Buddhism to Daoism late in life',
        'He used "Mind is Buddha" to stop students from seeking externally, and "Neither mind nor Buddha" to shatter their reified attachment once they clung to "mind" as a dogma',
        'He forgot his earlier teaching due to old age',
        'Imperial censors banned the phrase "Mind is Buddha"',
      ],
      correctIndex: 1,
      correctExplanation:
        'When Damei Fachang left Mazu confident in "Mind is Buddha," Mazu later tested students with "Neither mind nor Buddha." As Mazu explained to a puzzled monk: "To stop a baby’s crying, I give it yellow leaves as gold; when the crying stops, there is no gold"—both formulas are contextual remedies (*upāya*), not static metaphysics.',
      teachingTakeaway: 'Chan sayings are pedagogical medicine for specific conceptual diseases, never timeless propositions isolated from the listener’s attachment.',
      distractorAnalysis: {
        0: {
          trapName: 'Religious Defection Myth',
          whyTempting: 'Chan used some Daoist vocabulary.',
          refutation: 'Mazu remained a leading Tang Chan master throughout his life.',
        },
        2: {
          trapName: 'Biographical Fabrication',
          whyTempting: 'Dismisses philosophical intent.',
          refutation: 'Mazu explicitly explained the *upāya* logic behind his shift (*Wumenguan* Case 30 commentary / *Chuandeng lu*).',
        },
        3: {
          trapName: 'Political Invention',
          whyTempting: 'The Huichang persecution happened in 845 CE.',
          refutation: 'Mazu died in 788 CE, decades before Huichang, and never changed teaching due to censorship.',
        },
      },
    },
    {
      id: 'q-16-014',
      number: 14,
      tier: 'Advanced',
      subfield: 'hongzhou-iconoclasm',
      topic: 'Baizhang’s Wild Fox Kōan and Moral Causality',
      sourceAnchor: 'Wumenguan Case 2 (Baizhang’s Wild Fox)',
      stem: 'In Wumenguan Case 2 ("Baizhang’s Wild Fox"), what single-character distinction liberated the old man from five hundred rebirths as a wild fox?',
      options: [
        'Changing *wu* (no) to *you* (yes)',
        'Changing *buluo yinguo* ("an enlightened person does NOT fall into causality") to *bumei yinguo* ("an enlightened person is NOT blind/obscured to causality")',
        'Changing *dun* (sudden) to *jian* (gradual)',
        'Changing *fo* (Buddha) to *dao* (Way)',
      ],
      correctIndex: 1,
      correctExplanation:
        'The former abbot fell into five hundred fox rebirths for answering that a great practitioner "does not fall into causality" (*buluo yinguo*), implying antinomian exemption from karma. Baizhang liberated him with a single turning word: *bumei yinguo* ("does not obscure / is not blind to causality")—awakening sees cause and effect transparently without clinging.',
      teachingTakeaway: 'Baizhang’s Wild Fox kōan is Chan’s classic refutation of ethical antinomianism: non-duality illuminates karma rather than abolishing it.',
      distractorAnalysis: {
        0: {
          trapName: 'Case 1 Confusion',
          whyTempting: '*Wu* is Case 1 of *Wumenguan*.',
          refutation: 'Case 2 turns specifically on *buluo* vs. *bumei yinguo*.',
        },
        2: {
          trapName: 'Platform Sūtra Transfer',
          whyTempting: 'Famous Chan dichotomy.',
          refutation: 'Not the turning phrase in the Wild Fox kōan.',
        },
        3: {
          trapName: 'Daoist Substitution',
          whyTempting: 'Echoes *pingchangxin shi dao*.',
          refutation: 'Unrelated to Case 2’s causality problem.',
        },
      },
    },
    {
      id: 'q-16-015',
      number: 15,
      tier: 'Intermediate',
      subfield: 'hongzhou-iconoclasm',
      topic: 'Baizhang’s Monastic Ethos and Historical Historiography',
      sourceAnchor: 'Chanyuan qinggui; Chixiu Baizhang qinggui; T. Griffith Foulk',
      stem: 'What does modern critical scholarship (e.g., T. Griffith Foulk) reveal about the famous Tang *Baizhang qinggui* (Pure Rules of Baizhang)?',
      options: [
        'The complete Yuan-era *Chixiu Baizhang qinggui* was excavated intact from Baizhang’s eighth-century tomb',
        'No full Tang *Baizhang qinggui* survives; the image of Baizhang creating completely independent non-Vinaya Chan monasteries was largely an idealized Song–Yuan retrojection built atop standard Vinaya practice',
        'Baizhang abolished all monastic robes and vegetarianism',
        'Baizhang’s rules were copied word-for-word from Japanese Tendai',
      ],
      correctIndex: 1,
      correctExplanation:
        'While Baizhang Huaihai is linked to a brief *Chanmen guishi* ("Regulations of the Chan Gate") and the ethos "a day without work is a day without food," historians (Foulk, Yifa) show that Song (*Chanyuan qinggui*, 1103) and Yuan (*Chixiu Baizhang qinggui*, 1338) compilers projected full sectarian monastic independence back onto Baizhang—whereas Tang Chan monks still lived largely inside ordinary Vinaya monasteries.',
      teachingTakeaway: 'Distinguish Baizhang’s genuine agricultural-work ethos from Song institutional mythology about "purely independent Chan monasteries."',
      distractorAnalysis: {
        0: {
          trapName: 'Traditional Hagiography',
          whyTempting: 'The 1338 text bears Baizhang’s name.',
          refutation: 'It is an imperial Yuan compilation centuries after Baizhang (d. 814).',
        },
        2: {
          trapName: 'Iconoclastic Caricature',
          whyTempting: 'People assume Chan discarded Vinaya.',
          refutation: 'Song *qinggui* actually *added* strict liturgical and Vinaya-compatible rules.',
        },
        3: {
          trapName: 'Chronological Inversion',
          whyTempting: 'Saichō and Eisai interacted with China.',
          refutation: 'Influence flowed from China to Japan, not 12th-century Japanese Tendai back to 8th-century Tang.',
        },
      },
    },
    {
      id: 'q-16-016',
      number: 16,
      tier: 'Intermediate',
      subfield: 'hongzhou-iconoclasm',
      topic: 'Huangbo’s Wuxin ("No-Mind") and Wangyuan ("Forgetting Conditions")',
      sourceAnchor: 'Huangbo Xiyun, Chuanxin fayao & Wanling lu',
      stem: 'In Huangbo Xiyun’s Chuanxin fayao, how does he prevent his teaching of *wuxin* ("no-mind") from being misunderstood as mental blankness?',
      options: [
        'By insisting monks must count breaths to ten thousand daily',
        'By clarifying that *wuxin* means ceasing conceptual fabrication and transactional clinging (*wangyuan*), not becoming insensate like wood or stone',
        'By declaring that only Buddhas have *wuxin* and humans should avoid it',
        'By defining *wuxin* as deep dreamless sleep (*suṣupti*)',
      ],
      correctIndex: 1,
      correctExplanation:
        'Huangbo warns directly: when students hear "no-mind," they fear falling into nothingness or sit motionless like wood and stone (*ru mashi*). Instead, *wuxin* means *wangyuan*—ceasing grasping/rejecting and conceptual objectification so the One Mind (*yixin*) shines effortlessly through ordinary awareness.',
      teachingTakeaway: 'Huangbo’s *wuxin* = "no conceptual reification," never "no consciousness."',
      distractorAnalysis: {
        0: {
          trapName: 'Ānāpāna Substitution',
          whyTempting: 'Breath-counting is taught to beginners in Zen.',
          refutation: 'Huangbo teaches direct relinquishment of conceptualizing, not breath arithmetic.',
        },
        2: {
          trapName: 'Dualistic Exclusion',
          whyTempting: 'Separates Buddhas from beings.',
          refutation: 'Huangbo’s premise is that all beings and Buddhas share the same One Mind.',
        },
        3: {
          trapName: 'Vedāntic Confusion',
          whyTempting: '*Suṣupti* appears in Upaniṣads.',
          refutation: 'Huangbo explicitly rejects blank unconsciousness.',
        },
      },
    },
    {
      id: 'q-16-017',
      number: 17,
      tier: 'Basic',
      subfield: 'hongzhou-iconoclasm',
      topic: 'Zhaozhou’s Cypress Tree and Everyday Kōans',
      sourceAnchor: 'Zhaozhou lu; Wumenguan Cases 1, 7, 37',
      stem: 'When a monk asked Zhaozhou Congshen, "Why did the First Patriarch come from the West?"—and Zhaozhou replied, "The cypress tree in the courtyard"—what philosophical point does this embody?',
      options: [
        'Bodhidharma came to China specifically to import cedar seeds',
        'Ultimate Buddha-meaning is not an abstract doctrine hidden behind appearances, but is immediately manifest in concrete present reality',
        'Trees have literal nervous systems capable of memorizing sūtras',
        'Monks should abandon meditation and take up forestry',
      ],
      correctIndex: 1,
      correctExplanation:
        'Asking "Why did Bodhidharma come from the West?" is standard Chan shorthand for "What is the ultimate essence of Buddhism?" By pointing to the concrete cypress tree right in the courtyard (*Wumenguan* Case 37), Zhaozhou snaps the monk out of metaphysical abstraction back into non-dual immediacy.',
      teachingTakeaway: 'Like "wash your bowl" (Case 7) and "have a cup of tea," Zhaozhou’s answers collapse the gap between sacred truth and concrete immediacy.',
      distractorAnalysis: {
        0: {
          trapName: 'Absurd Literalism',
          whyTempting: 'Plays on botanical phrasing.',
          refutation: 'Misses the standard Chan idiom of Bodhidharma’s arrival.',
        },
        2: {
          trapName: 'Pseudo-Scientific Projection',
          whyTempting: 'Confuses with Dōgen’s *Busshō* or modern panpsychism.',
          refutation: 'Zhaozhou makes an immediate pointing gesture, not a botanical claim about nervous systems.',
        },
        3: {
          trapName: 'Occupational Literalism',
          whyTempting: 'Baizhang emphasized manual work.',
          refutation: 'The cypress points to immediacy, not vocational advice.',
        },
      },
    },
    {
      id: 'q-16-018',
      number: 18,
      tier: 'Advanced',
      subfield: 'hongzhou-iconoclasm',
      topic: 'Yunmen’s Three Phrases (Sanju) and One-Word Barriers',
      sourceAnchor: 'Yunmen Kuangzhen chanshi guanglu (T1988)',
      stem: 'What are the "Three Phrases of Yunmen" (*Yunmen sanju*), later systematized by his lineage to categorize his teaching style?',
      options: [
        'Embracing heaven and earth (*hangai qiankun*), cutting off all streams (*jieduan zhongliu*), and following the waves (*suibo zhulang*)',
        'Three Jewels, Three Marks, and Three Trainings',
        'Greeting the guest, serving tea, and ringing the bell',
        'Sudden sitting, gradual walking, and silent chanting',
      ],
      correctIndex: 0,
      correctExplanation:
        'Yunmen Wenyan’s teaching was summarized in the *Sanju*: (1) *hangai qiankun* (encompassing heaven and earth—all-inclusive Buddha-totality), (2) *jieduan zhongliu* (cutting off the myriad streams—radical severance of all conceptual dependencies), and (3) *suibo zhulang* (following the waves and chasing the billows—responsive skillful means tailored to each student).',
      teachingTakeaway: 'Yunmen’s Three Phrases show that Tang–Five Dynasties iconoclasm ("dried shit-stick") functioned within a rigorous triad of totality, severance, and compassion.',
      distractorAnalysis: {
        1: {
          trapName: 'Foundational Triads Substitution',
          whyTempting: 'Real Buddhist triads.',
          refutation: 'Not Yunmen’s famous *sanju* hermeneutic.',
        },
        2: {
          trapName: 'Monastic Etiquette Replacement',
          whyTempting: 'Tea appears in Zhaozhou.',
          refutation: 'Etiquette rules, not Yunmen’s Three Phrases.',
        },
        3: {
          trapName: 'Fabricated Triad',
          whyTempting: 'Plausible-sounding Zen phrases.',
          refutation: 'No such Yunmen taxonomy exists.',
        },
      },
    },
    {
      id: 'q-16-019',
      number: 19,
      tier: 'Intermediate',
      subfield: 'linji-caodong-polarity',
      topic: 'Linji’s "Nothing to Do" (Wushi) vs. Seeking Outside',
      sourceAnchor: 'Linji lu (T1985)',
      stem: 'What does Linji Yixuan mean by praising the *wushi ren* ("person with nothing to do")?',
      options: [
        'An unemployed idler who sleeps all day in the sangha hall',
        'One who has ceased anxious conceptual striving and external Buddha-chasing, acting naturally without fabrication ("eating when hungry, sleeping when tired")',
        'A retired bureaucrat who funds monasteries without practicing',
        'A monk exempt from morning liturgy by imperial decree',
      ],
      correctIndex: 1,
      correctExplanation:
        'In *Linji lu*, *wushi* ("nothing to do / unconcerned") designates freedom from artificial religious anxiety—ceasing to run around seeking a Buddha outside oneself (*qiuxin*, seeking-mind) so that ordinary acts like pissing, shitting, wearing clothes, and eating rice happen effortlessly as awakened life.',
      teachingTakeaway: '*Wushi* is inner liberation from self-conscious religious striving—not laziness or abandoning monastic discipline.',
      distractorAnalysis: {
        0: {
          trapName: 'Literal Sloth Misreading',
          whyTempting: '*Wushi* can mean "idle" in everyday Chinese.',
          refutation: 'Linji harshly rebukes lazy monks; *wushi* means free of contrived mental striving.',
        },
        2: {
          trapName: 'Sociological Invention',
          whyTempting: 'Song patrons existed.',
          refutation: 'Linji speaks of spiritual maturity, not donor status.',
        },
        3: {
          trapName: 'Institutional Fabrication',
          whyTempting: 'Touches monastic rules.',
          refutation: '*Wushi* is an epistemological/existential state, not a schedule exemption.',
        },
      },
    },
    {
      id: 'q-16-020',
      number: 20,
      tier: 'Intermediate',
      subfield: 'linji-caodong-polarity',
      topic: 'Linji’s "Kill the Buddha"',
      sourceAnchor: 'Linji lu (T1985, §18)',
      stem: 'What is the precise philosophical intent of Linji’s notorious injunction: "If you meet the Buddha, kill the Buddha; if you meet the Patriarchs, kill the Patriarchs"?',
      options: [
        'Advocating physical violence against monks and statues',
        'Destroying internal conceptual projections and idolatrous reliance on external authorities so one stands free and unattached',
        'Replacing Śākyamuni Buddha with Amitābha in Pure Land devotion',
        'Denying that Siddhārtha Gautama ever lived historically',
      ],
      correctIndex: 1,
      correctExplanation:
        'Linji’s context makes the meaning unmistakable: "Followers of the Way, if you want insight as the Dharma is, just don’t be deluded by others. Inside or outside, whatever you meet, kill it! If you meet the Buddha, kill the Buddha... only then do you attain liberation, unentangled by things, passing freely." It targets mental idol-making (*neng-suo* dependency), not physical vandalism.',
      teachingTakeaway: 'To "kill the Buddha" in Linji is to slay any reified mental image of awakening that keeps you subservient to external validation.',
      distractorAnalysis: {
        0: {
          trapName: 'Violent Literalism',
          whyTempting: 'Reads the imperative at face value.',
          refutation: 'Contradicts Buddhist *ahiṃsā* and Linji’s explicit context ("inside or outside, don’t be deluded by others").',
        },
        2: {
          trapName: 'Devotional Shift Misreading',
          whyTempting: 'Mentions Pure Land.',
          refutation: 'Linji immediately also says "kill the Arhat, kill parents and relatives"—meaning ALL attachments, not switching Buddhas.',
        },
        3: {
          trapName: 'Historical Nihilism',
          whyTempting: 'Sounds iconoclastic.',
          refutation: 'Linji reveres Dharma liberation; he attacks mental dependency on "Buddha" as an object.',
        },
      },
    },
    {
      id: 'q-16-021',
      number: 21,
      tier: 'Expert',
      subfield: 'linji-caodong-polarity',
      topic: 'Linji’s Four Considerations (Siliujian)',
      sourceAnchor: 'Linji lu (T1985, §1)',
      stem: 'In Linji’s Four Considerations (*siliujian*), what does "snatching the person while leaving the environment" (*duoren bu duojing*) signify diagnostically?',
      options: [
        'Expelling a disruptive monk while keeping his robes',
        'Stripping away the student’s ego-subject clinging (their sense of an isolated self/seeker) while letting objective phenomena stand freely',
        'Banning students from reading nature poetry while encouraging sūtra debate',
        'Stealing temple land from rival sects',
      ],
      correctIndex: 1,
      correctExplanation:
        'Linji’s *siliujian* pairs *ren* (person/subject) and *jing* (environment/object) in four therapeutic modes: (1) snatching *ren* not *jing* (dissolving subjective ego-clinging while phenomena appear naturally); (2) snatching *jing* not *ren* (negating objective obstacles while affirming awakened subjectivity); (3) snatching both (*renjing juduo* — radical emptiness of both); (4) snatching neither (*renjing jubuduo* — free non-dual harmony where both shine).',
      teachingTakeaway: '*Siliujian* proves Linji was a systematic diagnostic dialectician, matching negation or affirmation precisely to subjective vs. objective clinging.',
      distractorAnalysis: {
        0: {
          trapName: 'Disciplinary Literalism',
          whyTempting: 'Takes "snatching the person" institutionally.',
          refutation: '*Ren* and *jing* are epistemological poles (subject and object), not disciplinary expulsions.',
        },
        2: {
          trapName: 'Literary Misreading',
          whyTempting: 'Poetic environment.',
          refutation: '*Jing* (*viṣaya*) means the objective perceptual field, not nature poetry.',
        },
        3: {
          trapName: 'Political Satire',
          whyTempting: 'Cynical reading of Tang monastic politics.',
          refutation: 'Entirely misses the *Linji lu* epistemic schema.',
        },
      },
    },
    {
      id: 'q-16-022',
      number: 22,
      tier: 'Advanced',
      subfield: 'linji-caodong-polarity',
      topic: 'Shitou Xiqian’s Cantongqi (Harmony of Difference and Sameness)',
      sourceAnchor: 'Shitou Xiqian, Cantongqi (T2010 / Chuandeng lu ch. 30)',
      stem: 'How does Shitou Xiqian’s Cantongqi frame the relationship between "light" (phenomenal differentiation) and "darkness" (undifferentiated emptiness)?',
      options: [
        'Light must permanently conquer and eradicate darkness',
        'Within light there is darkness, yet do not meet it as darkness; within darkness there is light, yet do not look upon it as light—both are mutually dependent like foot before and behind in walking',
        'Darkness represents bad karma and light represents good karma in rebirth',
        'Only Caodong masters reside in darkness while Linji masters reside in light',
      ],
      correctIndex: 1,
      correctExplanation:
        'Drawing on Sengzhao and Huayan non-duality, Shitou’s *Cantongqi* teaches that phenomenal particulars ("light") and undifferentiated emptiness ("darkness") cannot be split apart: "Right within light there is darkness... right within darkness there is light... mutually related like the front foot and back foot in walking."',
      teachingTakeaway: 'Shitou’s *Cantongqi* is chanted daily in Sōtō Zen and directly seeded Dongshan’s *pian–zheng* (Five Ranks) dialectics.',
      distractorAnalysis: {
        0: {
          trapName: 'Manichaean Dualism',
          whyTempting: 'In the West, light vs. darkness means good vs. evil.',
          refutation: 'Shitou explicitly refuses good-vs-evil dualism; light and darkness symbolize differentiation and sameness.',
        },
        2: {
          trapName: 'Moralizing Reduction',
          whyTempting: 'Standard karma terminology.',
          refutation: 'The *Cantongqi* addresses ontological sameness and difference (*can-tong*), not karmic retribution.',
        },
        3: {
          trapName: 'Sectarian Caricature',
          whyTempting: 'Divides the two schools crudely.',
          refutation: 'Shitou lived before the Linji and Caodong schools even crystallized.',
        },
      },
    },
    {
      id: 'q-16-023',
      number: 23,
      tier: 'Expert',
      subfield: 'linji-caodong-polarity',
      topic: 'Dongshan’s Five Ranks: First Two Positions',
      sourceAnchor: 'Dongshan Liangjie yulu; Baojing sanmei',
      stem: 'In Dongshan’s Five Ranks (*Wuwei*), what is the contrast between the first rank (*zhengzhong pian*, "Crooked within Straight") and the second rank (*pianzhong zheng*, "Straight within Crooked")?',
      options: [
        'The first rank is for novices and the second rank is for abbots',
        '*Zhengzhong pian* views phenomenal multiplicity (*pian*) from the standpoint of emptiness/principle (*zheng*); *pianzhong zheng* discovers emptiness/principle (*zheng*) directly within concrete particulars (*pian*)',
        'Both ranks reject phenomena entirely as illusion',
        'The first rank belongs to Theravāda and the second to Vajrayāna',
      ],
      correctIndex: 1,
      correctExplanation:
        'Using *zheng* (Straight = Absolute/Emptiness/Lord) and *pian* (Crooked = Relative/Phenomena/Vassal), Rank 1 (*zhengzhong pian*) turns from the absolute toward particular phenomena ("from within Straight, Crooked appears"), while Rank 2 (*pianzhong zheng*) penetrates concrete phenomena to realize their absolute ground ("within Crooked, Straight is present").',
      teachingTakeaway: 'Ranks 1 and 2 mirror the *Heart Sūtra*’s twin equation: "Emptiness is form" (*zhengzhong pian*) and "Form is emptiness" (*pianzhong zheng*).',
      distractorAnalysis: {
        0: {
          trapName: 'Institutional Misreading',
          whyTempting: '"Ranks" sounds like monastery hierarchy.',
          refutation: 'The Five Ranks are dialectical perspectives on reality, not clerical promotions.',
        },
        2: {
          trapName: 'One-Sided Illusionism',
          whyTempting: 'Common misreading of Mahāyāna.',
          refutation: 'Caodong honors *pian* (concrete particulars) as indispensable to awakening.',
        },
        3: {
          trapName: 'Doxographical Fabrication',
          whyTempting: 'Uses other suite labels.',
          refutation: 'Purely internal to Caodong Chan dialectics.',
        },
      },
    },
    {
      id: 'q-16-024',
      number: 24,
      tier: 'Basic',
      subfield: 'song-kanhua-mozhao',
      topic: 'Meaning of Huatou vs. Huayi',
      sourceAnchor: 'Dahui Pujue chanshi yulu (T1998A)',
      stem: 'In Dahui Zonggao’s *kanhua* terminology, what distinguishes a *huatou* ("head of speech") from a *huayi* ("tail of speech")?',
      options: [
        '*Huatou* is the title of a sūtra; *huayi* is its colophon',
        '*Huatou* is the raw, pre-conceptual edge of a kōan before discursive thought forms; *huayi* is intellectual commentary or narrative explanation after thought intervenes',
        '*Huatou* is spoken in Sanskrit; *huayi* is spoken in Chinese',
        '*Huatou* is only for abbots; *huayi* is for laypeople',
      ],
      correctIndex: 1,
      correctExplanation:
        'Dahui and later Korean master Chinul distinguish *huatou* ("head of speech"—the mind-moment *prior* to conceptual meaning, e.g., confronting "Wu" directly without analyzing why Zhaozhou said it) from *huayi* ("tail of speech"—after-the-fact doctrinal analysis, philosophical glosses, and narrative rationalization).',
      teachingTakeaway: 'If you are explaining *why* Zhaozhou said "Wu," you are holding the *huayi* (tail); only when conceptual explanation fails are you at the *huatou* (head).',
      distractorAnalysis: {
        0: {
          trapName: 'Bibliographic Guess',
          whyTempting: '"Head" and "tail" of text.',
          refutation: 'Dahui’s terms are contemplative-epistemological, not manuscript parts.',
        },
        2: {
          trapName: 'Linguistic Error',
          whyTempting: 'Translators used both languages.',
          refutation: 'Both terms refer to phases of cognitive engagement in Chinese Chan.',
        },
        3: {
          trapName: 'Elite Restriction Error',
          whyTempting: 'Assumes laypeople stay at commentary.',
          refutation: 'Dahui taught *huatou* practice aggressively to lay Confucian literati.',
        },
      },
    },
    {
      id: 'q-16-025',
      number: 25,
      tier: 'Intermediate',
      subfield: 'song-kanhua-mozhao',
      topic: 'Why Dahui Burned the Blue Cliff Record Woodblocks',
      sourceAnchor: 'Song Chan accounts of Yuanwu Keqin & Dahui Zonggao; Biyan lu',
      stem: 'Why did Dahui Zonggao famously destroy the printing blocks of his own teacher Yuanwu Keqin’s Blue Cliff Record (*Biyan lu*)?',
      options: [
        'Because he hated Yuanwu personally and joined the Caodong lineage',
        'Because students were memorizing Yuanwu’s brilliant literary commentaries as intellectual substitutes for genuine *huatou* inquiry',
        'Because the Song emperor outlawed all Chan texts',
        'Because the *Blue Cliff Record* contained Pure Land heresies',
      ],
      correctIndex: 1,
      correctExplanation:
        'Yuanwu’s *Biyan lu* combined Xuedou’s verses with dazzling literary pointers and prose commentaries. Seeing young monks treat it as a textbook for clever Chan-talk (*wenzi chan*) rather than wrestling with Great Doubt, Dahui burned the woodblocks to force practitioners back to direct experiential breakthrough.',
      teachingTakeaway: 'Dahui burned his own master’s masterpiece out of fierce pedagogical fidelity—not rejection of Yuanwu’s awakening, which he deeply revered.',
      distractorAnalysis: {
        0: {
          trapName: 'Personal Feud Myth',
          whyTempting: 'Dramatic explanation.',
          refutation: 'Dahui remained Yuanwu’s proud Linji dharma heir and praised his master.',
        },
        2: {
          trapName: 'Imperial Censorship Error',
          whyTempting: 'Emperors did intervene sometimes.',
          refutation: 'The destruction was Dahui’s own pedagogical act; the text was later reprinted in the Yuan/late Song.',
        },
        3: {
          trapName: 'Sectarian Smear',
          whyTempting: 'Pure Land vs. Chan tension.',
          refutation: '*Biyan lu* is a classic Linji–Yunmen anthology, not Pure Land.',
        },
      },
    },
    {
      id: 'q-16-026',
      number: 26,
      tier: 'Intermediate',
      subfield: 'song-kanhua-mozhao',
      topic: 'Hongzhi’s Mozhao ("Silent Illumination") Architecture',
      sourceAnchor: 'Hongzhi Zhengjue, Mozhao ming (T2001)',
      stem: 'In Hongzhi Zhengjue’s Mozhao ming ("Inscription on Silent Illumination"), how do the two poles *mo* ("silence") and *zhao* ("illumination") function together?',
      options: [
        '*Mo* means sleeping in meditation; *zhao* means reading by candlelight afterward',
        '*Mo* is freedom from conceptual grasping and discursive chatter; *zhao* is vivid, unobstructed luminous awareness present within that stillness',
        '*Mo* belongs to Hinayāna and *zhao* belongs to Mahāyāna',
        '*Mo* is practiced by monks and *zhao* by nuns',
      ],
      correctIndex: 1,
      correctExplanation:
        'Hongzhi defines *mozhao* as a single non-dual poise: *mo* ("silence") is the cessation of dualistic conceptual clinging ("silently and serenely one forgets words"), while *zhao* ("illumination") is panoramic, bright, responsive wakefulness ("clearly and vividly it appears before you"). Neither collapses into dull stupor.',
      teachingTakeaway: 'When *mo* lacks *zhao*, it degrades into sleepy blankness ("dead tree Chan"); when *zhao* lacks *mo*, it scatters into restless thinking.',
      distractorAnalysis: {
        0: {
          trapName: 'Physicalist Caricature',
          whyTempting: 'Literalizes "silence" and "light."',
          refutation: 'Hongzhi is describing meditative awareness, not sleep and lamps.',
        },
        2: {
          trapName: 'Yāna Polarization',
          whyTempting: 'Hīnayāna–Mahāyāna binaries appear elsewhere.',
          refutation: 'Hongzhi grounds both *mo* and *zhao* in Caodong Mahāyāna non-duality.',
        },
        3: {
          trapName: 'Gender Division Invention',
          whyTempting: 'Purely fabricated.',
          refutation: 'Completely absent from *Mozhao ming*.',
        },
      },
    },
    {
      id: 'q-16-027',
      number: 27,
      tier: 'Advanced',
      subfield: 'song-kanhua-mozhao',
      topic: 'Dahui’s Attack on Xiechan ("Heretical Silent Illumination")',
      sourceAnchor: 'Dahui Pujue chanshi yulu (T1998A); Morten Schlütter, How Zen Became Zen',
      stem: 'What specific distortion was Dahui attacking when he condemned *mozhao xiechan* ("heretical silent illumination") and *kumu chanjia* ("dead-tree Chan practitioners")?',
      options: [
        'People who practiced walking meditation outdoors',
        'Practitioners who sat passively in blank stillness denying the need for transformative awakening (*wu*), mistaking serene equanimity for liberation',
        'Monks who translated Sanskrit texts into Tibetan',
        'Scholars who studied Huayan *li–shi* metaphysics',
      ],
      correctIndex: 1,
      correctExplanation:
        'Dahui charged that "heretical silent-illumination" followers sat rigidly "like dead trees or cold ashes," rejecting kōan inquiry and claiming nothing needed to happen—thereby confusing calm *śamatha* stupor with true *prajñā* awakening. Modern scholarship (Schlütter) shows this was also an intra-Song sectarian competition for literati patronage.',
      teachingTakeaway: 'Dahui’s polemic sharpened Song Chan’s insistence on transformative awakening (*wu*)—though it unfairly tarred Hongzhi’s far subtler Caodong teaching.',
      distractorAnalysis: {
        0: {
          trapName: 'Posture Error',
          whyTempting: 'Kinhin walking meditation is real.',
          refutation: 'Dahui targeted static quietism, not walking meditation.',
        },
        2: {
          trapName: 'Geographic Mismatch',
          whyTempting: 'Dunhuang/Tibet translations occurred.',
          refutation: 'Unrelated to Song *mozhao* debates.',
        },
        3: {
          trapName: 'Wrong Target',
          whyTempting: 'Dahui disliked intellectualism too.',
          refutation: '*Wenzi chan* was Dahui’s literary target; *mozhao xiechan* specifically targeted passive quietism.',
        },
      },
    },
    {
      id: 'q-16-028',
      number: 28,
      tier: 'Basic',
      subfield: 'song-kanhua-mozhao',
      topic: 'Major Song Gōng’an Collections and Their Compilers',
      sourceAnchor: 'Biyan lu (1125); Wumenguan (1228); Congrong lu (1224)',
      stem: 'Which pairing correctly matches a major Song-era kōan anthology with its primary compiler/commentator?',
      options: [
        'Blue Cliff Record (*Biyan lu*) — Dōgen & Eisai',
        'Gateless Barrier (*Wumenguan*) — Wumen Huikai; Book of Equanimity (*Congrong lu*) — Hongzhi (verses) & Wansong Xingxiu (prose)',
        'Blue Cliff Record (*Biyan lu*) — Bodhidharma & Huike',
        'Gateless Barrier (*Wumenguan*) — Bojo Chinul',
      ],
      correctIndex: 1,
      correctExplanation:
        'The three towering Song gōng’an collections are: *Biyan lu* (verses by Xuedou Chongxian, commentary by Yuanwu Keqin, 1125), *Wumenguan* (48 cases compiled and commented by Wumen Huikai, 1228), and *Congrong lu* (100 cases selected/versified by Hongzhi Zhengjue, commented by Wansong Xingxiu, 1224).',
      teachingTakeaway: 'Notice the sectarian balance: *Biyan lu* and *Wumenguan* come from the Linji/Yangqi tradition, while *Congrong lu* represents the Caodong tradition.',
      distractorAnalysis: {
        0: {
          trapName: 'Japanese Pioneers Misattributed',
          whyTempting: 'Dōgen brought a *Biyan lu* copy ("One-Night Blue Cliff Record") back to Japan.',
          refutation: 'Dōgen copied it; Xuedou and Yuanwu authored it.',
        },
        2: {
          trapName: 'Six-Century Anachronism',
          whyTempting: 'Bodhidharma is mentioned in Case 1.',
          refutation: 'Anthologized six centuries after Bodhidharma.',
        },
        3: {
          trapName: 'Korean Misattribution',
          whyTempting: 'Chinul used *Wumenguan*-era *hwadu* cases like Zhaozhou’s "Wu."',
          refutation: 'Chinul died in 1210, eighteen years before Wumen compiled *Wumenguan* in 1228.',
        },
      },
    },
    {
      id: 'q-16-029',
      number: 29,
      tier: 'Basic',
      subfield: 'korean-seon-chinul',
      topic: 'Chinul’s Tono Chŏmsu Core Structure',
      sourceAnchor: 'Bojo Chinul, Susim-gyŏl (Secrets on Cultivating the Mind)',
      stem: 'In Bojo Chinul’s *tono chŏmsu* ("Sudden Awakening, Gradual Cultivation"), why is gradual cultivation still required *after* sudden awakening?',
      options: [
        'Because sudden awakening only reveals half of Buddha-nature',
        'Because although one’s true nature is instantly recognized as complete, beginningless karmic habits (*sŭpki*) take progressive cultivation to melt away',
        'Because the king of Goryeo required three years of monastic labor before ordination',
        'Because Korean Seon rejected the idea of sudden awakening',
      ],
      correctIndex: 1,
      correctExplanation:
        'Chinul distinguishes *haeo* (sudden understanding-awakening into original luminous mind) from deep-seated karmic tendencies (*mushi sŭpki*). Like ice suddenly recognized as water yet needing the sun’s steady warmth to melt, habits require patient *chŏmsu* after *tono*.',
      teachingTakeaway: 'Chinul’s *tono chŏmsu* prevents both hopeless gradualism (never knowing what you are cultivating) and arrogant suddenism (ignoring residual greed and anger).',
      distractorAnalysis: {
        0: {
          trapName: 'Partitive Ontology Error',
          whyTempting: 'Suggests gradualism finishes an incomplete nature.',
          refutation: 'True Mind is indivisible and wholly realized in *tono*; only *sŭpki* habits remain to be cleared.',
        },
        2: {
          trapName: 'Civic–Institutional Invention',
          whyTempting: 'Goryeo state exams (*Seon’gwa*) did exist.',
          refutation: '*Tono chŏmsu* is a soteriological principle, not a civil decree.',
        },
        3: {
          trapName: 'Inversion of Chinul',
          whyTempting: 'Confuses with pure gradualism.',
          refutation: '*Tono* literally means Sudden Awakening, which Chinul insists must come *first*.',
        },
      },
    },
    {
      id: 'q-16-030',
      number: 30,
      tier: 'Intermediate',
      subfield: 'korean-seon-chinul',
      topic: 'Chinul’s Chŏnghye Ssangsu (Concurrent Samādhi and Prajñā)',
      sourceAnchor: 'Chinul, Kwŏnsu Chŏnghye Kyŏlsa-mun & Susim-gyŏl',
      stem: 'Which two practices form the twin pillars of Chinul’s Suseon Community (*Chŏnghye Kyŏlsa*) program of *chŏnghye ssangsu*?',
      options: [
        'Sūtra copying and temple architecture',
        'Concurrent cultivation of *samādhi* (*chŏng* / *sŏngjŏk* empty stillness) and *prajñā* (*hye* / *sŏngji* luminous awareness)',
        'Pure Land chanting and Confucian ancestral rites',
        'Astrological divination and Vinaya debate',
      ],
      correctIndex: 1,
      correctExplanation:
        'Directly echoing Huineng’s *dinghui dengchi* and Zongmi’s *xingji* / *xingzhi*, Chinul founded his reform movement around *chŏnghye ssangsu*: cultivating *chŏng* (*samādhi*, essence-stillness) and *hye* (*prajñā*, radiant awareness) concurrently as two facets of the non-dual True Mind.',
      teachingTakeaway: 'Chinul explicitly distinguished "relative *samādhi* and *prajñā*" (needed to counter specific dullness and agitation during gradual cultivation) from "self-nature *samādhi* and *prajñā*" already innate in True Mind.',
      distractorAnalysis: {
        0: {
          trapName: 'External Merit Reduction',
          whyTempting: 'Common monastic activities.',
          refutation: '*Chŏng-hye* specifically translates *samādhi* and *prajñā*.',
        },
        2: {
          trapName: 'Late Joseon Confusion',
          whyTempting: 'Syncretism existed later.',
          refutation: 'Not the meaning of *chŏnghye ssangsu*.',
        },
        3: {
          trapName: 'Non-Contemplative Guess',
          whyTempting: 'Unrelated.',
          refutation: 'Both *chŏng* and *hye* are core contemplative pillars.',
        },
      },
    },
    {
      id: 'q-16-031',
      number: 31,
      tier: 'Advanced',
      subfield: 'korean-seon-chinul',
      topic: 'Chinul’s Integration of Li Tongxuan’s Hwaeom with Seon',
      sourceAnchor: 'Chinul, Wŏndon sŏngbul-lon (Treatise on Complete and Sudden Attainment of Buddhahood)',
      stem: 'Why did Chinul adopt the Tang lay scholar Li Tongxuan’s Huayan (*Hwaeom*) exegesis over Fazang’s orthodox Huayan in his Wŏndon sŏngbul-lon?',
      options: [
        'Because Li Tongxuan denied the authority of the *Avataṃsaka Sūtra*',
        'Because Li Tongxuan equated the ordinary deluded person’s fundamental "unmoving wisdom" directly with the Buddhas’ fruit—showing that faith-entry into *Hwaeom* aligns seamlessly with *Seon* sudden awakening',
        'Because Fazang opposed all meditation practices',
        'Because Li Tongxuan wrote in Korean Hangul',
      ],
      correctIndex: 1,
      correctExplanation:
        'In *Wŏndon sŏngbul-lon*, Chinul preferred Li Tongxuan’s *Xin Huayan jing lun* over Fazang because Fazang emphasized the distant causal-and-fruition progression across fifty-two stages (*yinhai* / *guohai*), whereas Li emphasized that one’s very mind at the first moment of faith (*chuxin*) already *is* the Buddha of Immovable Wisdom (*budong zhi*), harmonizing doctrinal *Kyo* with *Seon* immediacy.',
      teachingTakeaway: 'Chinul didn’t force *Seon* to bow to scholastic *Hwaeom*; he chose the exact *Hwaeom* exegete (Li Tongxuan) whose experiential immediacy matched *Seon*!',
      distractorAnalysis: {
        0: {
          trapName: 'Inversion of Li Tongxuan',
          whyTempting: 'Li was unconventional.',
          refutation: 'Li wrote a massive forty-fascicle commentary *on* the *Avataṃsaka Sūtra*.',
        },
        2: {
          trapName: 'Caricature of Fazang',
          whyTempting: 'Contrasts Fazang with Li.',
          refutation: 'Fazang valued meditation; the issue was structural soteriology (52-stage fruition vs. immediate identity of ordinary mind and Budddha-wisdom).',
        },
        3: {
          trapName: 'Seven-Century Anachronism',
          whyTempting: 'Chinul is Korean.',
          refutation: 'Li Tongxuan was Tang Chinese (635–730), and Hangul was invented in 1443.',
        },
      },
    },
    {
      id: 'q-16-032',
      number: 32,
      tier: 'Expert',
      subfield: 'korean-seon-chinul',
      topic: 'Chinul’s Kanhwa Gyŏrŭi-ron and Discarding Ŭiji',
      sourceAnchor: 'Chinul, Kanhwa gyŏrŭi-ron (Resolving Doubts About Observing the Hwadu)',
      stem: 'In Chinul’s late treatise Kanhwa gyŏrŭi-ron, what subtle obstacle does *kanhwa* (*hwadu*) meditation uniquely sever that *tono chŏmsu* intellectual insight (*haeo*) alone cannot?',
      options: [
        'Physical fatigue from agricultural work',
        '*Ŭiji* (intellectual/explanatory understanding)—the subtle dualistic residue of holding onto "I understand that my mind is Buddha"',
        'Faith in the historical Buddha',
        'Observance of monastic vegetarian vows',
      ],
      correctIndex: 1,
      correctExplanation:
        'Toward the end of his life, Chinul discovered Dahui’s *yulu* and authored *Kanhwa gyŏrŭi-ron*. He argued that while *Hwaeom* and *tono chŏmsu* heal despair via clear *haeo* understanding, practitioners still cling subtly to *ŭiji* (conceptual knowledge-understanding). Inspecting the non-conceptual "live word" (*hwalgu*) of a *hwadu* acts as a "diamond sword" that severs *ŭiji* itself, catapulting *haeo* into full *chŭngo* realization.',
      teachingTakeaway: 'Chinul’s two tracks form a complete Korean *Seon* ladder: *Hwaeom* + *tono chŏmsu* cure ignorance (*haeo*); *kanhwa hwadu* cures conceptual attachment (*ŭiji* → *chŭngo*).',
      distractorAnalysis: {
        0: {
          trapName: 'Physicalist Reduction',
          whyTempting: 'Monks did manual labor.',
          refutation: '*Ŭiji* is a subtle epistemic-conceptual trap, not bodily tiredness.',
        },
        2: {
          trapName: 'Skeptical Distortion',
          whyTempting: 'Great Doubt sounds anti-faith.',
          refutation: 'Chinul explicitly requires Great Faith as the foundation of *hwadu* doubt.',
        },
        3: {
          trapName: 'Vinaya Dismissal Error',
          whyTempting: 'Assumes *hwadu* breaks precepts.',
          refutation: 'Chinul was a strict monastic reformer (*Suseon-sa*).',
        },
      },
    },
    {
      id: 'q-16-033',
      number: 33,
      tier: 'Basic',
      subfield: 'japanese-zen-dogen',
      topic: 'Dōgen’s Shikantaza ("Just Sitting")',
      sourceAnchor: 'Dōgen, Fukan zazengi; Shōbōgenzō "Bendōwa" & "Zazenshin"',
      stem: 'What does Eihei Dōgen’s central meditative praxis *shikantaza* ("just sitting") reject?',
      options: [
        'Sitting upright in cross-legged posture',
        'Treating seated meditation as an instrumental ladder or waiting room to manufacture an external future "awakening"',
        'Using breath awareness or stillness altogether',
        'Practicing inside a monastic *zendō* hall',
      ],
      correctIndex: 1,
      correctExplanation:
        'For Dōgen, *shikantaza* ("single-mindedly sitting") is not a technique or stepping-stone toward a future goal (*shū* producing *shō*). Rather, in *shushō-ittō*, sitting with upright posture and non-thinking (*hishiryō*) is itself the full expression and authentication of Buddha-nature right now.',
      teachingTakeaway: '*Shikantaza* is the antithesis of utilitarian spirituality: you do not sit *in order to* become a Buddha; you sit *as* the immediate enactment of Buddhahood.',
      distractorAnalysis: {
        0: {
          trapName: 'Postural Inversion',
          whyTempting: 'Focuses on anti-ritual stereotypes.',
          refutation: 'Dōgen’s *Fukan zazengi* gives extraordinarily precise instructions on *lotus* posture, eyes open, spine straight.',
        },
        2: {
          trapName: 'Blank-Mind Mistake',
          whyTempting: 'Confuses *hishiryō* with suppression.',
          refutation: 'Dōgen explicitly distinguishes *hishiryō* ("non-thinking" beyond both thinking *shiryō* and not-thinking *fushiryō*) from blank torpor.',
        },
        3: {
          trapName: 'Anti-Monastic Projection',
          whyTempting: 'Modern secular Zen sits anywhere.',
          refutation: 'Dōgen built Eiheiji specifically to house rigorous communal *zendō* practice.',
        },
      },
    },
    {
      id: 'q-16-034',
      number: 34,
      tier: 'Intermediate',
      subfield: 'japanese-zen-dogen',
      topic: 'Dōgen’s Shinjin Datsuraku ("Body-Mind Cast Off")',
      sourceAnchor: 'Dōgen, Hōkyōki; Genjōkōan; Eihei kōroku',
      stem: 'What event in Song China (1225) catalyzed Dōgen’s decisive realization of *shinjin datsuraku* ("body and mind cast off")?',
      options: [
        'Reading a copy of Nāgārjuna’s *Mūlamadhyamakakārikā* alone in Kyoto',
        'Hearing his master Tiantong Rujing scold a sleeping monk during late-night *zazen*: "To study Zen is to cast off body and mind (*shinjin datsuraku*)!"',
        'Winning a debate against Dahui Zonggao in Hangzhou',
        'Receiving Tantric *abhiṣeka* empowerment at Mount Hiei',
      ],
      correctIndex: 1,
      correctExplanation:
        'During an intense summer retreat at Tiantong Mountain in 1225, Dōgen’s master Rujing struck a dozing monk and declared, "In Zen, body and mind must be cast off (*shinjin datsuraku*)—why are you sleeping?" Hearing this, Dōgen experienced Great Awakening, realizing that dropping off reified body-mind opens total verification (*shō*).',
      teachingTakeaway: '*Shinjin datsuraku* does not mean floating out of one’s corpse; it means dropping the dualistic ownership ("my body, my mind") that barricades self from myriad dharmas.',
      distractorAnalysis: {
        0: {
          trapName: 'Location and Source Error',
          whyTempting: 'Dōgen did engage Madhyamaka ideas.',
          refutation: 'His decisive *shinjin datsuraku* breakthrough happened under Rujing at Tiantongshan in China.',
        },
        2: {
          trapName: 'Sixty-Year Chronological Gap',
          whyTempting: 'Dahui is famous in Suite 16.',
          refutation: 'Dahui died in 1163; Dōgen wasn’t born until 1200.',
        },
        3: {
          trapName: 'Pre-Zen Tendai Past Confusion',
          whyTempting: 'Dōgen originally trained at Tendai Mount Hiei.',
          refutation: 'Dōgen left Mount Hiei precisely because its *hongaku* framework could not answer his foundational doubt.',
        },
      },
    },
    {
      id: 'q-16-035',
      number: 35,
      tier: 'Advanced',
      subfield: 'japanese-zen-dogen',
      topic: 'Dōgen’s Reversal of Buddha-Nature in Busshō',
      sourceAnchor: 'Dōgen, Shōbōgenzō, fascicle "Busshō" (1241)',
      stem: 'How does Dōgen grammatically and philosophically transform the Mahāparinirvāṇa Sūtra quote "All sentient beings possess Buddha-nature" (*issai shujō shitsu u busshō*) in Shōbōgenzō "Busshō"?',
      options: [
        'He argues only Japanese monks possess Buddha-nature',
        'He re-reads *shitsuu* (悉有, "all-have") as a noun compound meaning "whole-being / all existence," declaring: "All existence IS Buddha-nature" (*shitsuu kore busshō*)',
        'He deletes the word "Buddha" and replaces it with "empty space"',
        'He restricts Buddha-nature to future rebirth in Sukhāvatī',
      ],
      correctIndex: 1,
      correctExplanation:
        'In classical Chinese, *yiqie zhongsheng xiyou foxing* reads "all sentient beings universally *have* (*xiyou*) Buddha-nature." Dōgen deliberately splits *xiyou* (*shitsuu*) from its possessive verb sense and makes it the predicate-identity: *shitsuu* = "whole-being" (sentient and insentient alike), so Buddha-nature is not a static seed hidden *inside* beings—impermanent existence itself *is* Buddha-nature.',
      teachingTakeaway: 'Dōgen’s *shitsuu* move avoids *ātman*-like essentialism: Buddha-nature is not an eternal substance behind change; change and total relational existence *are* Buddha-nature.',
      distractorAnalysis: {
        0: {
          trapName: 'Parochial Invention',
          whyTempting: 'Later nationalist distortions existed in modern Zen.',
          refutation: 'Dōgen’s *shitsuu* is literally cosmic (*all* existence, grass, trees, fences, walls), the exact opposite of parochialism.',
        },
        2: {
          trapName: 'Nihilistic Rewrite',
          whyTempting: 'Dōgen does also discuss *mu-busshō* (no-Buddha-nature).',
          refutation: 'He doesn’t erase *Busshō*; he pairs *shitsuu* and *mu-busshō* dialectically.',
        },
        3: {
          trapName: 'Pure Land Conflation',
          whyTempting: 'Kamakura contemporary Shinran taught Sukhāvatī.',
          refutation: 'Dōgen explicitly criticized Pure Land exclusivity in *Bendōwa*.',
        },
      },
    },
    {
      id: 'q-16-036',
      number: 36,
      tier: 'Expert',
      subfield: 'japanese-zen-dogen',
      topic: 'Dōgen’s Uji ("Being-Time") and Kyōryaku',
      sourceAnchor: 'Dōgen, Shōbōgenzō, fascicle "Uji" (1240)',
      stem: 'In Shōbōgenzō "Uji" (Being-Time), what does Dōgen’s concept of *kyōryaku* ("passage" / "continuity") explain?',
      options: [
        'A linear Newtonian timeline along which unchanging objects slide from past to future',
        'Dynamic temporal interpenetration in which each present moment of Being-Time passes freely across past, present, and future without losing its total integrity (*jūhōi*)',
        'Transmigration of an eternal soul across six realms',
        'Annual calendar festivals at Eiheiji',
      ],
      correctIndex: 1,
      correctExplanation:
        'For Dōgen, time is not an empty container through which things move; things *are* time (*uji*). *Kyōryaku* ("seriatim passage") describes how Being-Time moves not merely from yesterday to today, but from today to yesterday, today to today, and today to tomorrow—meaning each discrete Dharma-position (*jūhōi*, like firewood and ash) expresses the totality of time dynamically.',
      teachingTakeaway: 'Dōgen’s *uji* + *kyōryaku* synthesizes Nāgārjuna’s critique of time, Huayan mutual containment, and immediate *zazen* presence.',
      distractorAnalysis: {
        0: {
          trapName: 'Container-Time Fallacy',
          whyTempting: 'Common-sense view of time.',
          refutation: 'Dōgen explicitly attacks the view of time as merely "flying away" past stationary objects.',
        },
        2: {
          trapName: 'Eternalist Ātman Drift',
          whyTempting: 'Rebirth involves passage.',
          refutation: 'Dōgen rejects a permanent soul enduring beneath moments (critiquing the Senika heresy).',
        },
        3: {
          trapName: 'Liturgical Literalism',
          whyTempting: 'Sounds like a monastic calendar.',
          refutation: '*Kyōryaku* is a foundational ontological term in *Uji*.',
        },
      },
    },
    {
      id: 'q-16-037',
      number: 37,
      tier: 'Intermediate',
      subfield: 'japanese-zen-dogen',
      topic: 'Hakuin Ekaku’s Rinzai Kōan System and "One Hand Clapping"',
      sourceAnchor: 'Hakuin Ekaku, Orategama & Yabukōji',
      stem: 'Why did Hakuin Ekaku (1686–1768) invent the famous kōan "What is the sound of one hand clapping?" (*sekishu no onjō*) for Tokugawa Rinzai training?',
      options: [
        'To replace all meditation with acoustic music theory',
        'As a crisp, accessible starter *kōan* designed to provoke Great Doubt (*taigi*) cleanly in place of over-analyzed Chinese *wuhua* formulas—paired with rigorous post-satori cultivation (*gogo no shugyō*)',
        'To prove that silence is superior to speech in court etiquette',
        'To refute Dōgen’s *Shōbōgenzō* line by line',
      ],
      correctIndex: 1,
      correctExplanation:
        'Confronting decadent Tokugawa Rinzai monasteries that mingled *nenbutsu* with lax sitting, Hakuin introduced "What is the sound of one hand?" as a direct, homegrown *huatou* to ignite Great Doubt (*taigi*) and Great Faith (*daishin*), then built a graded post-awakening (*gogo no shugyō*) curriculum so *kenshō* deepened into compassionate mastery.',
      teachingTakeaway: 'Hakuin’s Rinzai revival mirrors Dahui: sudden *kenshō* via Great Doubt is only the *entry*—followed by lifelong post-satori refinement (*gogo no shugyō*).',
      distractorAnalysis: {
        0: {
          trapName: 'Acoustic Literalism',
          whyTempting: 'Mentions "sound."',
          refutation: 'The "sound" of one hand cannot be produced acoustically; it shatters dualistic conception.',
        },
        2: {
          trapName: 'Etiquette Reduction',
          whyTempting: 'Silent vs. loud.',
          refutation: 'Hakuin’s aim was existential awakening (*kenshō*), not etiquette.',
        },
        3: {
          trapName: 'Wrong Rival',
          whyTempting: 'Hakuin did criticize stagnant "do-nothing" Sōtō imitators.',
          refutation: 'Hakuin praised true Zen rigor and did not write a line-by-line polemic against Dōgen’s *Shōbōgenzō*.',
        },
      },
    },
    {
      id: 'q-16-038',
      number: 38,
      tier: 'Advanced',
      subfield: 'japanese-zen-dogen',
      topic: 'Dōgen’s Kattō ("Entangled Vines") Reversal',
      sourceAnchor: 'Dōgen, Shōbōgenzō, fascicle "Kattō" (1243)',
      stem: 'In conventional Chan rhetoric, *kattō* ("entangled vines") disparaged tangled words and conceptual verbosity. How did Dōgen invert *kattō* in Shōbōgenzō "Kattō"?',
      options: [
        'He banned all written books from Eiheiji Monastery',
        'He redefined *kattō* positively as the living, mutually entwined Dharma-expression by which Buddhas and Patriarchs transmit awakening *through* language rather than outside it',
        'He equated *kattō* with garden weeding chores',
        'He argued only silent gestures without speech can transmit Dharma',
      ],
      correctIndex: 1,
      correctExplanation:
        'While ordinary Chan mocked linguistic expression as *kattō* ("tangled vines"), Dōgen’s fascicle "Kattō" turns the metaphor upside down: Buddhas and Patriarchs transmit "vines entangling vines"—meaning conceptual language and kōan speech, when wielded by awakened masters, are the indispensable expressive tissue of Dharma, not its enemy.',
      teachingTakeaway: 'Dōgen’s *Kattō* dismantles the crude stereotype that Zen is "anti-language": language isn’t a dirty ladder to kick away, it is entangled living realization.',
      distractorAnalysis: {
        0: {
          trapName: 'Anti-Textual Myth',
          whyTempting: 'Fits the "not founded on words" slogan.',
          refutation: 'Dōgen was one of Japan’s greatest philosophers of language and author of the massive *Shōbōgenzō*.',
        },
        2: {
          trapName: 'Agricultural Literalism',
          whyTempting: 'Vines grow in gardens.',
          refutation: '*Kattō* is a standard Chan metaphor for conceptual entanglement.',
        },
        3: {
          trapName: 'Pre-Dōgen Stereotype',
          whyTempting: 'Sounds like Mahākāśyapa’s silent smile.',
          refutation: 'Dōgen explicitly insists Bodhidharma’s "skin, flesh, bones, marrow" transmission IS *kattō* expression.',
        },
      },
    },
    {
      id: 'q-16-039',
      number: 39,
      tier: 'Intermediate',
      subfield: 'platform-sutra-sudden-gradual',
      topic: 'Huineng’s Formless Repentance and Precepts',
      sourceAnchor: 'Liuzu tanjing (§§20–26)',
      stem: 'Why does the Platform Sūtra retain Precepts (*jie*) and Repentance (*chanhui*) despite its radical rhetoric of Sudden Awakening?',
      options: [
        'To appease Confucian magistrates inspecting the temple',
        'It reinterprets them as "Formless Precepts" (*wuxiang jie*) and "Formless Repentance"—taking refuge in one’s own self-nature (*zixing*) Buddha, Dharma, and Saṅgha while dissolving future deluded karmic thoughts',
        'Because Huineng believed only literal blood-oaths purify karma',
        'As a gradual preliminary that is discarded once one reads the *Diamond Sūtra*',
      ],
      correctIndex: 1,
      correctExplanation:
        'In §§20–26 of the *Platform Sūtra*, Huineng conducts an elaborate liturgical ordination yet reframes the Three Refuges, Four Great Vows, and Repentance through *zixing* (self-nature): taking refuge in the Buddha/Dharma/Saṅgha of one’s own luminous nature and repenting past, present, and future deluded thoughts (*wuxiang chanhui*).',
      teachingTakeaway: 'Even the foundational charter of Southern "sudden" Chan is structured as a Mahāyāna **ordination liturgy** (*tanjing* = Platform Sūtra of the Ordination Platform)!',
      distractorAnalysis: {
        0: {
          trapName: 'Purely Political Reduction',
          whyTempting: 'Tang officials did monitor temples.',
          refutation: 'Ordination liturgies are structurally intrinsic to the *Platform Sūtra* ("Platform" = *jietan*, ordination platform).',
        },
        2: {
          trapName: 'Non-Buddhist Distortion',
          whyTempting: 'False contrast.',
          refutation: 'Completely foreign to Buddhism and the *Platform Sūtra*.',
        },
        3: {
          trapName: 'Discarded-Ladder Misreading',
          whyTempting: 'Assumes suddenness drops ethics.',
          refutation: 'The *Platform Sūtra* integrates precepts directly into self-nature awakening.',
        },
      },
    },
    {
      id: 'q-16-040',
      number: 40,
      tier: 'Basic',
      subfield: 'song-kanhua-mozhao',
      topic: 'Zhaozhou’s "Wu/Mu" as the First Barrier',
      sourceAnchor: 'Wumenguan Case 1 (Zhaozhou’s Dog)',
      stem: 'In Wumenguan Case 1, when a monk asks Zhaozhou, "Does a dog have Buddha-nature or not?"—and Zhaozhou replies "Wu" (*Mu*, "No / Not")—how does Wumen Huikai instruct practitioners to engage that word?',
      options: [
        'Write a doctoral essay proving dogs lack mental consciousness',
        'Do not construe *Wu* as "non-existence" or literal "not having," nor as nihilistic emptiness; gather your 360 bones and 84,000 pores into a single mass of doubt focused on *Wu* day and night',
        'Assume Zhaozhou simply made a factual error about the *Mahāparinirvāṇa Sūtra*',
        'Repeat *Wu* softly to fall asleep peacefully',
      ],
      correctIndex: 1,
      correctExplanation:
        'Wumen explicitly warns in Case 1: "Do not understand *Wu* as the *wu* of nothingness (*xuwu*), nor as the *wu* of having-and-lacking (*youwu*). Swallow it like a red-hot iron ball you can neither gulp down nor spit out"—dissolving intellectual clinging until inside and outside merge into one.',
      teachingTakeaway: 'Zhaozhou’s *Wu* works precisely because the *Nirvāṇa Sūtra* says all beings *do* have Buddha-nature—forcing the questioner’s dualistic "yes/no" intellect to short-circuit.',
      distractorAnalysis: {
        0: {
          trapName: 'Scholastic Missing of the Point',
          whyTempting: 'Debates over animal sentience existed.',
          refutation: 'Wumen explicitly forbids treating *Wu* as a conceptual proposition about canine ontology.',
        },
        2: {
          trapName: 'Literal Scripturalism',
          whyTempting: 'Zhaozhou knew the *Nirvāṇa Sūtra* well (and actually says "Yes" in another version of the encounter!).',
          refutation: 'Zhaozhou’s "Wu" is a diagnostic strike against conceptual *sūtra*-quoting, not ignorance.',
        },
        3: {
          trapName: 'Relaxation Technique Confusion',
          whyTempting: 'Treats *Wu* like a soothing mantra.',
          refutation: 'Wumen compares it to swallowing a red-hot iron ball—maximum existential urgency, not drowsiness.',
        },
      },
    },
    {
      id: 'q-16-041',
      number: 41,
      tier: 'Advanced',
      subfield: 'korean-seon-chinul',
      topic: 'Gusan Seonmun (Nine Mountains Seon) and Gyo Tension',
      sourceAnchor: 'Goryeo Seon historiography; Chinul’s Hwaeom–Seon background',
      stem: 'What historical problem in late Silla and Goryeo Korea did Bojo Chinul inherit from the Nine Mountains Seon (*Gusan Seonmun*) era?',
      options: [
        'Korean monks had never heard of the *Diamond Sūtra*',
        'Deep institutional and ideological hostility between textual–doctrinal schools (*Gyo*, especially *Hwaeom*) and *Seon* meditation lineages descending from Tang Mazu and Shitou',
        'The complete destruction of all Buddhist temples by Tokugawa shoguns',
        'A dispute over whether Zen came from Tibet or Sri Lanka',
      ],
      correctIndex: 1,
      correctExplanation:
        'Eight of the Nine Mountains of Korean *Seon* traced to Mazu’s Hongzhou lineage (plus one to Shitou/Qingyuan). By Goryeo, *Gyo* scholastics dismissed *Seon* as anti-intellectual emptiness, while *Seon* monks scorned *Gyo* as dead letter-counting—an impasse first addressed by Uicheon’s *Cheontae* (from the *Gyo* side) and decisively synthesized by Chinul (from the *Seon* side).',
      teachingTakeaway: 'Know the asymmetry: Uicheon attempted *Gyo*-centered unity; Chinul forged enduring *Seon*-centered unity incorporating *Hwaeom* faith.',
      distractorAnalysis: {
        0: {
          trapName: 'False Ignorance Claim',
          whyTempting: 'Seon valued direct transmission.',
          refutation: 'Korean Buddhism was deeply steeped in *Diamond*, *Avataṃsaka*, and *Awakening of Faith* texts.',
        },
        2: {
          trapName: 'Wrong Country and Era',
          whyTempting: 'Tokugawa Japan occurred centuries later.',
          refutation: 'Goryeo Korea (918–1392) predates Tokugawa Japan (1603–1868) by centuries.',
        },
        3: {
          trapName: 'Geographic Fabrication',
          whyTempting: 'Mentions major Buddhist hubs.',
          refutation: 'Korean *Seon* clearly derived from Tang China.',
        },
      },
    },
    {
      id: 'q-16-042',
      number: 42,
      tier: 'Expert',
      subfield: 'japanese-zen-dogen',
      topic: 'Critical Buddhism (Hihan Bukkyō) vs. Dōgen’s Shōbōgenzō',
      sourceAnchor: 'Hakamaya Noriaki & Matsumoto Shirō (1989); Heine & Wright (eds.)',
      stem: 'How did the twentieth-century Japanese Sōtō scholars Hakamaya Noriaki and Matsumoto Shirō ("Critical Buddhism") evaluate Dōgen in their sweeping attack on *tathāgatagarbha* and *hongaku* essentialism?',
      options: [
        'They praised 12th-century *hongaku* Tendai and condemned Dōgen as an Advaita Vedāntin',
        'They charged *tathāgatagarbha* and *hongaku* with *dhātuvāda* (monistic substance-locus ontology), yet generally defended (especially the later 12-fascicle) Dōgen as a champion of *pratītyasamutpāda*, causality, and critical discrimination',
        'They argued only Hakuin’s *kōan* curriculum represents authentic Buddhism',
        'They rejected Nāgārjuna as a crypto-essentialist',
      ],
      correctIndex: 1,
      correctExplanation:
        'In *Hongaku shisō hihan* and *Engi to kū*, Hakamaya and Matsumoto defined true Buddhism strictly by *pratītyasamutpāda*, *anātman*, and critical discrimination (*prajñā*), condemning *tathāgatagarbha* and medieval *hongaku* as non-Buddhist *dhātuvāda*. Strikingly—given their Sōtō affiliation—they exempted Dōgen (especially the late 12-fascicle *Shōbōgenzō* emphasizing strict karma and *jinshin inga* "deep belief in causality"), though critics argued even Dōgen uses *hongaku* vocabulary.',
      teachingTakeaway: 'Critical Buddhism forced scholars worldwide to examine whether East Asian Chan/Zen *Buddha-nature* slips into *dhātuvāda* or radicalizes *pratītyasamutpāda*.',
      distractorAnalysis: {
        0: {
          trapName: 'Exact Inversion',
          whyTempting: 'Reverses who they praised and blamed.',
          refutation: 'Hakamaya/Matsumoto relentlessly attacked *hongaku* and largely defended Dōgen.',
        },
        2: {
          trapName: 'Sectarian Inversion',
          whyTempting: 'Hakuin is major in Japanese Zen.',
          refutation: 'They were Sōtō Komazawa scholars and criticized Rinzai anti-intellectualism as well.',
        },
        3: {
          trapName: 'Reversal of Benchmark',
          whyTempting: 'Madhyamaka is central.',
          refutation: 'Nāgārjuna and *pratītyasamutpāda* served as their *touchstone* for authentic Buddhism!',
        },
      },
    },
    {
      id: 'q-16-043',
      number: 43,
      tier: 'Intermediate',
      subfield: 'japanese-zen-dogen',
      topic: 'Myōan Eisai and Kōzen Gokokuron',
      sourceAnchor: 'Myōan Eisai, Kōzen gokokuron (1198)',
      stem: 'How did Myōan Eisai defend the introduction of Rinzai Zen in his 1198 treatise Kōzen gokokuron ("Promoting Zen for the Protection of the State") against Tendai opposition?',
      options: [
        'By claiming Zen abolishes all Tendai precepts and monastic vows',
        'By arguing that Zen is not a disruptive anti-moral cult, but rigorously upholds the Hinayāna and Bodhisattva Vinaya precepts—invoking Zen’s alignment with state stability and Tendai’s original multi-tradition heritage',
        'By translating *Linji lu* into pure *kana* poetry for samurai alone',
        'By declaring that Emperor Go-Toba was an incarnation of Bodhidharma',
      ],
      correctIndex: 1,
      correctExplanation:
        'Facing accusations from Mount Hiei monks that "Daruma-shū" Zen promoted antinomian disregard for precepts (like Dainichibō Nōnin’s movement), Eisai’s *Kōzen gokokuron* emphasized strict Vinaya discipline ("outwardly observing the precepts, inwardly realizing Zen") and presented Zen as the very heart of Saichō’s original Tendai legacy.',
      teachingTakeaway: 'Zen entered medieval Japan not as wild iconoclasm, but through Eisai’s disciplined, precept-grounded, state-protective diplomacy.',
      distractorAnalysis: {
        0: {
          trapName: 'Dainichibō Nōnin Conflation',
          whyTempting: 'Nōnin’s *Daruma-shū* was accused of rejecting precepts.',
          refutation: 'Eisai explicitly distanced himself from antinomian *Daruma-shū* by stressing strict Vinaya.',
        },
        2: {
          trapName: 'Anachronistic Attribution',
          whyTempting: 'Samurai adopted Rinzai later in Kamakura/Muromachi.',
          refutation: '*Kōzen gokokuron* is written in formal literary Chinese (*kanbun*) for court and monastic authorities.',
        },
        3: {
          trapName: 'Invented Hagiography',
          whyTempting: 'Court ties existed.',
          refutation: 'No such claim appears in *Kōzen gokokuron*.',
        },
      },
    },
    {
      id: 'q-16-044',
      number: 44,
      tier: 'Intermediate',
      subfield: 'linji-caodong-polarity',
      topic: 'Linji’s Four Shouts (Sihe)',
      sourceAnchor: 'Linji lu (T1985, §45)',
      stem: 'In Linji’s pedagogical taxonomy of the Four Shouts (*sihe*), what do the four functions of a single *katsu* (*he*) shout demonstrate?',
      options: [
        'Four volume levels depending on the size of the dharma hall',
        'Like the Vajra King’s jeweled sword, a crouching golden-haired lion, a probe pole/reed-grass, or functioning where a shout does not function as a shout',
        'Four Buddhist hells awaiting lazy novices',
        'Four Tibetan mantras imported through Dunhuang',
      ],
      correctIndex: 1,
      correctExplanation:
        'Linji explains his famous *katsu* shouts have four distinct functions: (1) like the Vajra King’s jeweled sword (cutting off all conceptual delusions), (2) like a golden-haired lion crouching (shattering the pride of false teachers), (3) like a probe pole / bait-grass (testing a student’s depth), and (4) a shout that does not function as a shout at all (pure non-dual spontaneity beyond technique).',
      teachingTakeaway: 'Even Linji’s rawest shout (*he!*) is never arbitrary theatrics—it is calibrated to sever, stun, test, or transcend technique.',
      distractorAnalysis: {
        0: {
          trapName: 'Acoustic Misreading',
          whyTempting: 'Shouting involves volume.',
          refutation: 'The four shouts differ by *diagnostic intent*, not decibel level.',
        },
        2: {
          trapName: 'Moralistic Fabrication',
          whyTempting: 'Four hells sounds traditional.',
          refutation: 'Completely absent from *Linji lu*.',
        },
        3: {
          trapName: 'Tantric Misplacement',
          whyTempting: 'Mantras use sacred syllables.',
          refutation: 'Linji’s *he* is an explosive Chinese interjection, not a Sanskrit *dhāraṇī*.',
        },
      },
    },
    {
      id: 'q-16-045',
      number: 45,
      tier: 'Expert',
      subfield: 'linji-caodong-polarity',
      topic: 'Dongshan’s Jewel Mirror Samādhi (Baojing Sanmei)',
      sourceAnchor: 'Baojing sanmei (Song of the Jewel Mirror Samādhi, attributed to Dongshan Liangjie)',
      stem: 'In the Caodong liturgical poem Baojing sanmei, what does the image of "snow piled in a silver bowl" (*yinwan chengxue*) and "a white heron hidden in moonlight" (*mingyue canglu*) symbolize?',
      options: [
        'Winter monastery poverty during the Tang rebellion',
        'Non-duality within apparent distinction: sameness (silver/moonlight) and difference (snow/heron) sharing one hue yet remaining subtly distinguishable',
        'The superiority of white monastic robes over black robes',
        'An alchemical Daoist formula for immortality',
      ],
      correctIndex: 1,
      correctExplanation:
        'The *Baojing sanmei* uses "silver bowl filled with snow" and "egret/heron hidden in bright moonlight" to illustrate *pian–zheng* integration: "Put together, they are not identical; separated, you cannot distinguish them"—capturing the subtle Caodong poise where ultimate emptiness and concrete phenomena blend without erasing particularity.',
      teachingTakeaway: 'Notice the precision: "Not identical, yet indistinguishable when separated"—avoiding both flat monism and rigid dualism.',
      distractorAnalysis: {
        0: {
          trapName: 'Biographical Literalism',
          whyTempting: 'Tang monasteries did suffer winter hardship.',
          refutation: 'The imagery is poetic metaphysics of *pian* and *zheng*.',
        },
        2: {
          trapName: 'Vestment Trivia',
          whyTempting: 'Focuses on color white.',
          refutation: 'Unrelated to robe color disputes.',
        },
        3: {
          trapName: 'Daoist Alchemical Confusion',
          whyTempting: '*Cantongqi* shares a title with a Daoist alchemy text.',
          refutation: '*Baojing sanmei* is a pure Buddhist Caodong text on *tathatā* (Suchness).',
        },
      },
    },
    {
      id: 'q-16-046',
      number: 46,
      tier: 'Basic',
      subfield: 'korean-seon-chinul',
      topic: 'Sŏsan Hyujŏng’s Mirror of the Seon School',
      sourceAnchor: 'Sŏsan Hyujŏng, Sŏn’ga kwigam (1564)',
      stem: 'How does the Joseon master Sŏsan Hyujŏng formulate the classic relationship between doctrinal study (*Gyo*) and *Seon* in his Sŏn’ga kwigam?',
      options: [
        '"Gyo is heresy; burn all sūtras immediately."',
        '"Seon is the Buddha’s mind, and Gyo is the Buddha’s words"—urging practitioners to study *Gyo* for foundational understanding yet enter the shortcut gate (*kyŏngjŏl mun*) of *hwadu* for realization',
        '"Only Confucian classics contain the true mind."',
        '"Gyo is for kings and Seon is for peasants."',
      ],
      correctIndex: 1,
      correctExplanation:
        'Inheriting Chinul’s integrative legacy amid Joseon anti-Buddhist pressures, Hyujŏng’s *Sŏn’ga kwigam* declared: "*Seon* is the mind of the Buddha; *Gyo* is the words of the Buddha." Yet like Chinul, he instructed students to pass beyond conceptual *Gyo* via the "shortcut gate" (*kyŏngjŏl mun*) of *kanhwa hwadu*.',
      teachingTakeaway: 'Hyujŏng’s "Mind vs. Words" aphorism became the standard motto of modern Korean Jogye Buddhism.',
      distractorAnalysis: {
        0: {
          trapName: 'Extremist Caricature',
          whyTempting: 'Echoes crude anti-textual stereotypes.',
          refutation: 'Hyujŏng himself cited sūtras extensively and revered *Gyo* as the Buddha’s words.',
        },
        2: {
          trapName: 'Joseon Neo-Confucian Surrender',
          whyTempting: 'Joseon state ideology was Neo-Confucian.',
          refutation: 'Hyujŏng also wrote *Samga kwigam* comparing the Three Teachings, yet never reduced Buddha-mind to Confucian classics.',
        },
        3: {
          trapName: 'Class-Based Fabrication',
          whyTempting: 'Purely invented.',
          refutation: 'Completely absent from *Sŏn’ga kwigam*.',
        },
      },
    },
    {
      id: 'q-16-047',
      number: 47,
      tier: 'Intermediate',
      subfield: 'japanese-zen-dogen',
      topic: 'Dōgen’s Firewood and Ash Analogy',
      sourceAnchor: 'Dōgen, Shōbōgenzō "Genjōkōan"',
      stem: 'In Genjōkōan, what philosophical mistake does Dōgen’s famous "firewood and ash" (*takigi to hai*) analogy refute?',
      options: [
        'Using green wood in monastic kitchens',
        'Assuming that birth and death (or practice and enlightenment) form a linear, incomplete transition in which one state loses its reality to become the next',
        'Believing fire requires oxygen',
        'Refusing to preserve ancestral ashes in stupas',
      ],
      correctIndex: 1,
      correctExplanation:
        'Dōgen writes: "Firewood turns to ash and does not become firewood again. Yet do not view ash as after and firewood as before. Firewood abides in its Dharma-position of firewood (*hōi*), possessing before and after while cut off from before and after." Just so, life and death—and practice and awakening—are each complete totalities in their own Dharma-position, not deficient steps toward something else.',
      teachingTakeaway: 'Each moment (*jūhōi*) is whole and self-complete—refusing both eternalism (firewood secretly persisting inside ash) and instrumentalism (this moment is merely a cheap bridge to the next).',
      distractorAnalysis: {
        0: {
          trapName: 'Tenzo Kitchen Mix-up',
          whyTempting: 'Dōgen wrote *Tenzo kyōkun* (Instructions for the Cook).',
          refutation: 'Firewood and ash in *Genjōkōan* are ontological/temporal metaphors, not culinary tips.',
        },
        2: {
          trapName: 'Anachronistic Physics',
          whyTempting: 'Combustion chemistry.',
          refutation: 'Irrelevant to 13th-century Zen temporality.',
        },
        3: {
          trapName: 'Funerary Literalism',
          whyTempting: 'Mentions ash.',
          refutation: 'Uses cremation/fire imagery metaphorically for life and death (*shōji*).',
        },
      },
    },
    {
      id: 'q-16-048',
      number: 48,
      tier: 'Advanced',
      subfield: 'japanese-zen-dogen',
      topic: 'Bankei Yōtaku’s "Unborn Buddha-Mind"',
      sourceAnchor: 'Bankei Yōtaku, Bankei Zenji hōgo (Recorded Sayings)',
      stem: 'How did the seventeenth-century Japanese master Bankei Yōtaku teach realization to vast lay and monastic crowds compared to Hakuin’s kōan method?',
      options: [
        'By insisting everyone memorize 1,700 Chinese kōans in Classical Chinese',
        'By pointing directly to the *Fushō* ("Unborn Buddha-Mind") already functioning effortlessly when we hear crows caw and sparrows chirp without turning into "fighting demons" or "hungry ghosts"',
        'By forbidding seated meditation entirely for thirty years',
        'By teaching exclusively in Sanskrit',
      ],
      correctIndex: 1,
      correctExplanation:
        'Unlike Hakuin’s arduous kōan-and-Great-Doubt system, Bankei preached in plain colloquial Japanese that everyone already abides in the *Fushō* ("Unborn" Buddha-Mind): even before you deliberately try to listen, your Unborn mind clearly distinguishes a crow’s caw from a temple bell. Delusion occurs only when you fabricate self-centered thoughts, transforming the Unborn into a hungry ghost or fighting demon.',
      teachingTakeaway: 'Bankei represents the luminous "naturalness" pole of Japanese Rinzai—later balanced by Hakuin’s warning that without kōan-rigor, "Unborn" rhetoric risks complacency.',
      distractorAnalysis: {
        0: {
          trapName: 'Confusion with Later Rinzai',
          whyTempting: '1,700 kōans is a classic Rinzai figure.',
          refutation: 'Bankei avoided Chinese kōan jargon altogether, speaking plain Japanese about the *Unborn*.',
        },
        2: {
          trapName: 'Exaggeration of Bankei’s Critique',
          whyTempting: 'Bankei mocked forced ascetic sitting.',
          refutation: 'Bankei presided over large monastic retreats with daily meditation; he rejected tortured *forcing*, not *zazen* itself.',
        },
        3: {
          trapName: 'Linguistic Inversion',
          whyTempting: 'Reverses Bankei’s signature style.',
          refutation: 'Bankei was famous precisely for vernacular Japanese clarity.',
        },
      },
    },
    {
      id: 'q-16-049',
      number: 49,
      tier: 'Basic',
      subfield: 'proto-chan-east-mountain',
      topic: 'Bodhidharma’s Rejection of Merit-Counting with Emperor Wu',
      sourceAnchor: 'Biyan lu Case 1 (Emperor Wu of Liang & Bodhidharma)',
      stem: 'In Blue Cliff Record Case 1, when Emperor Wu of Liang asks how much merit (*gongde*) he earned by building temples and supporting monks, what is Bodhidharma’s famous reply?',
      options: [
        '"Infinite merit leading straight to Tusita heaven!"',
        '"No merit whatsoever (*wu gongde*)"—followed by "Vast emptiness, nothing holy (*kuoran wusheng*)!"',
        '"Seven rebirths as a wheel-turning king."',
        '"Merit depends on your Confucian scholarship."',
      ],
      correctIndex: 1,
      correctExplanation:
        'Emperor Wu expected praise for his vast donations; Bodhidharma shattered his transactional merit-accumulation with "No merit whatsoever (*wu gongde*)" (merely worldly *youlōu* karmic rewards, not true *prajñā*-merit). Asked what the highest truth is, he replied, "Vast emptiness, nothing holy"—and asked who stood before him, "Don’t know (*bushi*)."',
      teachingTakeaway: 'Even though the Emperor Wu dialogue is a later Tang/Song legend (absent from *Erru sixing lun*), it remains the iconic literary manifesto of Chan anti-transactionalism.',
      distractorAnalysis: {
        0: {
          trapName: 'Conventional Flattery',
          whyTempting: 'Standard clerical blessing.',
          refutation: 'Bodhidharma deliberately refused court flattery.',
        },
        2: {
          trapName: 'Cakravartin Reward Substitution',
          whyTempting: 'Classic merit-fruit motif.',
          refutation: 'Bodhidharma distinguished mundane heavenly rewards from genuine non-dual *gongde*.',
        },
        3: {
          trapName: 'Confucian Intrusion',
          whyTempting: 'Emperor Wu had Confucian advisers.',
          refutation: 'Unrelated to Case 1.',
        },
      },
    },
    {
      id: 'q-16-050',
      number: 50,
      tier: 'Expert',
      subfield: 'song-kanhua-mozhao',
      topic: 'Chan Rhetoric of "Outside Scriptures" vs. Actual Monastic Learning',
      sourceAnchor: 'Four-line Chan motto (attributed retroactively); John McRae, Seeing Through Zen; T. Griffith Foulk',
      stem: 'What do modern textual and institutional historians demonstrate about the famous four-line Chan motto ("A special transmission outside the scriptures, not founded upon words and letters...")?',
      options: [
        'Bodhidharma carved it in stone at Shaolin in 520 CE',
        'The four-line formula stabilized only in the Song dynasty (11th–12th c.), and in practice Chan monasteries produced more voluminous written literature (*yulu*, *denglu*, sūtra commentaries) than almost any other East Asian Buddhist school',
        'Tang Chan monks were legally prohibited from learning how to read',
        'The motto originally belonged to Tibetan Gelugpa scholasticism',
      ],
      correctIndex: 1,
      correctExplanation:
        'While the first two lines trace back toward late Tang/Five Dynasties expressions (such as Nanquan/Zutang ji), the complete four-line stanza coalesced only in the Northern Song (*Tiansheng guangdeng lu* / *Zuting shiyuan*, c. 1108). Paradoxically, "not founded upon words and letters" (*buli wenzi*) never meant literal illiteracy: Song Chan produced monumental printed *yulu* canons and literati commentaries.',
      teachingTakeaway: 'Chan’s *buli wenzi* is an **epistemic warning** not to mistake maps for territory—not a historical vow of illiteracy.',
      distractorAnalysis: {
        0: {
          trapName: 'Traditional Attribution Myth',
          whyTempting: 'Popular Zen books ascribe the poem directly to Bodhidharma.',
          refutation: 'Philology proves it assembled piecemeal over centuries and stabilized in the Song.',
        },
        2: {
          trapName: 'Anti-Literacy Caricature',
          whyTempting: 'Confuses Huineng’s legendary illiteracy with monastic reality.',
          refutation: 'Major Chan masters (Zongmi, Yuanwu, Hongzhi, Dahui, Chinul, Dōgen) were towering literary scholars.',
        },
        3: {
          trapName: 'Tradition Mismatch',
          whyTempting: 'Gelugpa is in Suite 17.',
          refutation: 'Unambiguously Chinese Song Chan.',
        },
      },
    },
  ],
};

export default chanAndZenSuite;
