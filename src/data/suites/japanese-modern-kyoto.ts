import type { PhilosophySuite } from '../../types/philosophy.ts';

const japaneseModernKyotoSuite: PhilosophySuite = {
  id: 'japanese-modern-kyoto',
  code: '18',
  title: 'Japanese Traditions & The Kyoto School',
  subtitle: 'Kūkai Shingon, Hongaku, Shinran’s Shinjin, Nishida’s Basho & Absolute Nothingness',
  group: 'Tantra, East Asian & Tibetan',
  guideWords: 'SHINJIN — ZETTAI MU',
  summary:
    'Spanning twelve centuries from eighth-century Nara scholasticism to twentieth-century Kyoto phenomenology and contemporary Critical Buddhism, this suite traces how Japanese thinkers radically transformed East Asian Mahāyāna—moving from textual taxonomy and ritual immanence to existential faith and post-Kantian logics of nothingness. Beginning with the Six Nara Schools (Nanto Rokushū) and Saichō’s Heian Tendai defense of universal Ekayāna Buddhahood against Hossō five-gotra exclusivity, Japanese thought turned inward and materialward in Kūkai’s Shingon philosophy, where the Dharmakāya Mahāvairocana preaches directly through the Six Great Elements (hosshin seppō) and Buddhahood is realized in this very body (sokushin jōbutsu). Medieval Tendai’s original enlightenment (hongaku) paradigm radicalized this immanence—declaring grasses, trees, and ordinary passions already awakened—yet precipitated a soteriological crisis over moral laxity and the Age of Dharma Decline (mappō). Kamakura reformers answered from opposite poles: Hōnen and Shinran relocated liberation into Amida’s Other-Power (tariki), culminating in Shinran’s doctrine of shinjin as Amida’s own gifted trust and naturalness (jinen hōni), while Nichiren welded Tiantai’s ichinen sanzen into prophetic devotion to the Lotus Sūtra’s title (daimoku). In modern Japan, Nishida Kitarō confronted Western substance ontology and Kantian subject–object dualism with Pure Experience (junsui keiken) and the Logic of Place (basho) grounded in Absolute Nothingness (zettai mu); Tanabe Hajime challenged Nishida’s intuitionism through Shinran-inspired Metanoetics (zangedō) and the Logic of the Specific (shu no ronri); and Nishitani Keiji brought Śūnyatā into direct confrontation with Nietzschean and Sartrean nihilism, setting the stage for late-twentieth-century Critical Buddhism’s (Hihan Bukkyō) interrogation of hongaku and Kyoto-school essentialism.',
  primarySources: [
    'Saichō (最澄), Kenkairon (顕戒論, Treatise Clarifying the Precepts, 820; T2376) & Shugo kokkaishō (守護国界章, 818; T2362)',
    'Kūkai (空海), Benkenmitsu nikyōron (弁顕密二教論, On the Differences Between Exoteric and Esoteric Teachings, c. 815; T2427)',
    'Kūkai (空海), Sokushin jōbutsugi (即身成仏義, Attaining Enlightenment in This Very Existence, c. 817; T2428)',
    'Kūkai (空海), Himitsu mandara jūjūshinron (秘密曼荼羅十住心論, Treatise on the Ten Mind-States, 830; T2425)',
    'Hōnen (法然), Senchaku hongan nenbutsushū (選択本願念仏集, Passages on the Selection of the Nenbutsu, 1198; T2608)',
    'Shinran (親鸞), Ken jōdo shinjitsu kyōgyōshō monrui (Kyōgyōshinshū 教行信証, c. 1224; T2646)',
    'Yuien (唯円, attr.), Tannishō (歎異抄, A Record in Lament of Divergences, late 13th c.; T2661)',
    'Nichiren (日蓮), Risshō Ankokuron (立正安国論, 1260; T2688) & Kanjin no honzon shō (観心本尊抄, 1273; T2692)',
    'Nishida Kitarō (西田幾多郎), Zen no kenkyū (善の研究, An Inquiry into the Good, 1911)',
    'Nishida Kitarō (西田幾多郎), Bashoteki ronri to shūkyōteki sekaikan (場所的論理と宗教的世界観, 1945)',
    'Tanabe Hajime (田辺元), Zangedō toshite no tetsugaku (懺悔道としての哲学, Philosophy as Metanoetics, 1946)',
    'Nishitani Keiji (西谷啓治), Shūkyō to wa nanika (宗教とは何か, Religion and Nothingness, 1961)',
  ],
  etymologyLexicon: [
    {
      term: 'Sokushin Jōbutsu',
      transliteration: '即身成仏',
      tradition: 'Shingon (Kūkai)',
      meaning:
        'Realizing Buddhahood in this very bodily existence without waiting three incalculable eons, achieved through integrating body, speech, and mind with the Dharmakāya via the Three Mysteries (sanmitsu).',
      source: 'Kūkai, Sokushin jōbutsugi (T2428)',
      contrastTerm: 'Kōgyō jōbutsu (three-kalpa gradual attainment)',
      teachingCue:
        'Not discarding the flesh to become spiritual, but tuning this physical six-element body into the resonant mandala of Mahāvairocana.',
    },
    {
      term: 'Hosshin Seppō',
      transliteration: '法身説法',
      tradition: 'Shingon Esotericism',
      meaning:
        'The Dharmakāya (Dharma-body) itself actively preaches the Dharma—not remaining silent and ineffable, but articulating truth as cosmic sound, light, and material elements.',
      source: 'Kūkai, Benkenmitsu nikyōron (T2427)',
      contrastTerm: 'Exoteric claim that only Nirmāṇakāya/Saṃbhogakāya preach',
      teachingCue:
        'For exoteric schools the ultimate is mute and needs historical accommodation; for Kūkai reality itself is constantly speaking.',
    },
    {
      term: 'Hongaku',
      transliteration: '本覚',
      tradition: 'Medieval Tendai',
      meaning:
        'Original or innate enlightenment: the thesis that awakening is already the fundamental ground of all sentient and insentient phenomena rather than a future goal to be manufactured.',
      source: 'Medieval Tendai Kuden texts; Awakening of Faith (Dasheng qixin lun)',
      contrastTerm: 'Shikaku (始覚, acquired/temporal enlightenment)',
      teachingCue:
        'Turns the path upside down: practice does not produce Buddha; it expresses or uncovers what was never absent.',
    },
    {
      term: 'Shinjin',
      transliteration: '信心',
      tradition: 'Jōdo Shinshū (Shinran)',
      meaning:
        'True, entrusting heart-mind—not human willpower or psychological belief, but Amida Buddha’s own pure mind transferred (ekō) to the foolish being (bonbu).',
      source: 'Shinran, Kyōgyōshinshū (Shinjin fascicle, T2646)',
      contrastTerm: 'Jiriki-driven faith or calculating merit-transfer',
      teachingCue:
        'In Shinran, you do not conjure shinjin by trying harder; the realization that your trying fails is already Amida’s gift working within you.',
    },
    {
      term: 'Jinen Hōni',
      transliteration: '自然法爾',
      tradition: 'Jōdo Shinshū (Shinran)',
      meaning:
        'Being made to become so of itself by Dharma-nature—spontaneous soteriological unfolding beyond human calculation (hakarai).',
      source: 'Shinran, Mattōshō (Letter 5) & Yuishinhōmon’i',
      contrastTerm: 'Hakarai (計らい, self-powered calculation/contrivance)',
      teachingCue:
        'Not Daoist laissez-faire nature-worship, but the collapse of egoic manipulation before Amida’s Vow.',
    },
    {
      term: 'Basho',
      transliteration: '場所',
      tradition: 'Kyoto School (Nishida Kitarō)',
      meaning:
        'Place, field, or topos in which beings and grammatical subjects appear—inverting Aristotle’s logic of the grammatical subject (hypokeimenon) into a logic of the enveloping predicate.',
      source: 'Nishida, Basho (1926), in Hataraku mono kara miru mono e',
      contrastTerm: 'Hypokeimenon / substance (kikei / kitai)',
      teachingCue:
        'Like a visual field that lets red and blue appear without itself being a colored object inside the field.',
    },
    {
      term: 'Zettai Mu',
      transliteration: '絶対無',
      tradition: 'Kyoto School',
      meaning:
        'Absolute Nothingness: not mere non-existence opposed to being (relative nothingness), but the dynamic, self-emptying field enabling both being and non-being to arise in mutual determination.',
      source: 'Nishida, Bashoteki ronri to shūkyōteki sekaikan (1945)',
      contrastTerm: 'Sōtai mu (相対無, relative nothingness / privation)',
      teachingCue:
        'Relative nothingness is an empty box; Absolute Nothingness is the open space that makes boxes, contents, and emptiness itself possible.',
    },
    {
      term: 'Zangedō',
      transliteration: '懺悔道',
      tradition: 'Kyoto School (Tanabe Hajime)',
      meaning:
        'The Way of Metanoesis (repentance/contrition): philosophy reborn after the self-shattering of autonomous reason (jiriki), mediated by absolute Other-Power (tariki).',
      source: 'Tanabe, Zangedō toshite no tetsugaku (1946)',
      contrastTerm: 'Autonomous transcendental reason / pure intuition',
      teachingCue:
        'Where Kant hits antinomies and stops, Tanabe pushes reason until it breaks—discovering philosophy anew in repentance.',
    },
  ],
  progressionLadder: [
    {
      tier: 'Basic',
      focus: 'Historical Matrix, Core Vocabulary & Reform Trajectories',
      competency:
        'Distinguish the Six Nara Schools, Heian Tendai/Shingon, Kamakura Pure Land/Nichiren/Zen reforms, and the major figures of the Kyoto School (Nishida, Tanabe, Nishitani).',
      diagnosticCheck:
        'Can you explain why Kūkai differed from Saichō and why Shinran moved beyond Hōnen’s emphasis on repeated vocal nenbutsu?',
    },
    {
      tier: 'Intermediate',
      focus: 'Doctrinal Mechanisms & Philosophical Innovations',
      competency:
        'Trace how Hosshin Seppō, Hongaku immanence, Shinjin as Amida’s ekō, and Nishida’s Pure Experience/Basho solve classical East Asian Mahāyāna tensions.',
      diagnosticCheck:
        'Can you articulate why hongaku thought both empowered egalitarian Buddhahood and risked antinomian ethical collapse?',
    },
    {
      tier: 'Advanced',
      focus: 'Dialectic, Critiques & Cross-Traditional Polemics',
      competency:
        'Reconstruct Saichō vs. Tokuitsu on gotra, Tanabe’s critique of Nishida’s Plotinian intuitionism, and Nishitani’s distinction between nihilism (nihility) and śūnyatā.',
      diagnosticCheck:
        'Can you defend Tanabe’s "absolute mediation" against Nishida’s "acting intuition" without reducing either to mere subjectivism?',
    },
    {
      tier: 'Expert',
      focus: 'Metaphilosophical Precision, Political Ambiguities & Critical Buddhism',
      competency:
        'Evaluate gyaku taiō (inverse correspondence), egoteki sōnyū (circuminsessional interpenetration), wartime Kyoto School nationalism, and Hakamaya/Matsumoto’s dhātu-vāda charge.',
      diagnosticCheck:
        'Can you assess whether Nishida’s zettai mu and hongaku thought are vulnerable to Critical Buddhism’s charge of covert substantialism (dhātu-vāda)?',
    },
  ],
  coreConcepts: [
    {
      id: 'nara-six-schools-taxonomy',
      name: 'Nanto Rokushū (The Six Nara Schools)',
      tier: 'Basic',
      subfield: 'nara-heian-scholasticism',
      definition:
        'The six scholarly traditions institutionalized in Nara-period Japan (710–794)—Kusha, Jōjitsu, Ritsu, Hossō, Sanron, and Kegon—operating as academic study divisions (shū) rather than exclusive sectarian churches.',
      intuitiveAnalogy:
        'Like six specialized graduate departments inside a single state-sponsored research university rather than competing rival denominations.',
      mechanism:
        'Monks routinely studied multiple shū simultaneously (kengaku): Kusha (Abhidharmakośa) and Jōjitsu (Satyasiddhi) served as foundational Abhidharma/Hīnayāna curricula; Ritsu (Dharmaguptaka Vinaya) regulated monastic ordination; Sanron (Madhyamaka) and Hossō (Yogācāra) debated emptiness vs. eight-consciousness idealism; and Kegon (Huayan) crowned imperial ideology under Emperor Shōmu’s Tōdai-ji.',
      nuanceAndEdgeCases:
        'Unlike later Kamakura sects, Nara schools rarely required exclusive allegiance; moreover, "Hīnayāna" schools like Kusha and Jōjitsu had no independent monastic ordinations in Japan and functioned purely as doctrinal textbooks.',
      argueAndTeachPlaybook:
        'Use this to dismantle the anachronism of projecting Kamakura denominational exclusivity back onto Nara Buddhism.',
      linkedConceptIds: ['kegon-kusha-jojitsu-ritsu-lineage', 'hosso-sanron-kegon-doctrinal-debate', 'saicho-ekayana-precepts'],
      linkedSuiteIds: ['chinese-buddhist-schools', 'yogacara-cittamatra', 'sarvastivada-vaibhasika'],
      primarySource: 'Gyōnen, Hasshū kōyō (T2604); Shoku Nihongi',
      recallAnchor: 'Six academic departments under Tōdai-ji and Kōfuku-ji—study guilds, not exclusive churches.',
    },
    {
      id: 'saicho-ekayana-precepts',
      name: 'Saichō’s Tendai Ekayāna & Mahāyāna Precepts',
      tier: 'Intermediate',
      subfield: 'nara-heian-scholasticism',
      definition:
        'Saichō’s (Dengyō Daishi, 767–822) institutional and doctrinal break from Nara control, asserting that all beings possess Buddha-nature (Ekayāna) and that Tendai monks should be ordained solely on the Brahmajāla Bodhisattva Precepts rather than the 250-precept Hīnayāna Vinaya.',
      intuitiveAnalogy:
        'Replacing an undergraduate prerequisite exam administered by a rival faculty with a direct graduate charter anchored in the Lotus Sūtra.',
      mechanism:
        'By petitioning the court in Kenkairon for an independent Mahāyāna ordination platform (daijō kaidan) on Mount Hiei, Saichō unified doctrinal universalism (everyone can realize Buddhahood) with institutional autonomy from Tōdai-ji’s Vinaya monopoly.',
      nuanceAndEdgeCases:
        'Imperial permission for the Mount Hiei ordination platform was only granted days after Saichō’s death in 822; meanwhile, Saichō’s Tendai still preserved four strands (En-Mitsu-Zen-Kai: Lotus, Esotericism, Meditation, Precepts) rather than pure Tiantai.',
      argueAndTeachPlaybook:
        'Connect Saichō’s institutional move directly to his philosophical dispute with Tokuitsu: if the Lotus Ekayāna is genuinely supreme, why subordinate Mahāyāna monks to Hīnayāna ordination rules?',
      linkedConceptIds: ['saicho-tokuitsu-gotra-debate', 'saicho-bonmo-mahayana-precepts', 'hongaku-original-enlightenment'],
      linkedSuiteIds: ['chinese-buddhist-schools', 'prajnaparamita-mahayana'],
      primarySource: 'Saichō, Kenkairon (T2376) & Sange gakushōshiki',
      recallAnchor: 'One Vehicle (Ekayāna) requires One Mahāyāna Ordination Platform on Mt. Hiei.',
    },
    {
      id: 'kukai-hosshin-seppo',
      name: 'Hosshin Seppō (The Dharmakāya Preaches)',
      tier: 'Intermediate',
      subfield: 'kukai-shingon',
      definition:
        'Kūkai’s radical esoteric claim that the absolute Dharma-body (Dharmakāya Mahāvairocana) actively preaches the esoteric truth directly to its own retinue, rather than remaining silent and unknowable.',
      intuitiveAnalogy:
        'Exoteric Buddhism treats ultimate reality like a mute sun whose warmth we only infer through translated lanterns; Kūkai treats reality itself as a symphony broadcasting continuously in every atom.',
      mechanism:
        'In Benkenmitsu nikyōron, Kūkai divides all Buddhism into exoteric (kengyō, preached by Nirmāṇakāya/Saṃbhogakāya as provisional medicine) and esoteric (mikkyō, the self-enjoyment Dharmakāya Mahāvairocana expressing its own inner realization through cosmic sound, form, and mind).',
      nuanceAndEdgeCases:
        'Kūkai does not reduce Dharmakāya to a localized anthropomorphic deity; rather, the "preaching" is the vibrant semiotic articulation of the Six Great Elements (shōji jissō: sound, sign, and reality are non-dual).',
      argueAndTeachPlaybook:
        'Ask students: "If ultimate truth is ineffable, how can language ever connect to awakening?" Show how Kūkai flips ineffability into cosmic expression.',
      linkedConceptIds: ['benkenmitsu-exoteric-esoteric', 'rokudai-six-great-elements', 'ryokai-mandala-shoji-jisso'],
      linkedSuiteIds: ['vajrayana-tantra', 'tathagatagarbha-synthesis'],
      primarySource: 'Kūkai, Benkenmitsu nikyōron (T2427) & Shōji jissōgi (T2429)',
      recallAnchor: 'In Shingon, ultimate reality is not silent—Mahāvairocana preaches through the cosmos itself.',
    },
    {
      id: 'kukai-sokushin-jobutsu',
      name: 'Sokushin Jōbutsu (Buddhahood in This Very Body)',
      tier: 'Advanced',
      subfield: 'kukai-shingon',
      definition:
        'Kūkai’s soteriological thesis that an embodied practitioner can realize full Buddhahood in this very lifetime and physical form through the Three Mysteries (sanmitsu) and mutual empowerment (kaji).',
      intuitiveAnalogy:
        'Two tuning forks of identical alloy: when the practitioner aligns body (mudrā), speech (mantra), and mind (samādhi) with the Buddha’s, cosmic resonance manifests Buddhahood immediately.',
      mechanism:
        'Grounded in the verse from Sokushin jōbutsugi: the Six Great Elements (earth, water, fire, wind, space, consciousness) constitute both Buddha and sentient beings without obstruction; the Four Mandalas are inseparable; and through Sanmitsu Kaji (Buddha’s grace meeting practitioner’s resonance), the two become non-dual.',
      nuanceAndEdgeCases:
        'Kūkai distinguishes three modalities of sokushin jōbutsu (rigyō natural principle, kaji empowerment, and kendoku manifest attainment), preventing naive physicalism while affirming bodily materiality.',
      argueAndTeachPlaybook:
        'Contrast this carefully with Zen’s kenshō and medieval hongaku: Shingon retains rigorous ritual technology (mudrā/mantra/maṇḍala) precisely because the body is the locus of awakening.',
      linkedConceptIds: ['sanmitsu-kaji-empowerment', 'rokudai-six-great-elements', 'kukai-hosshin-seppo'],
      linkedSuiteIds: ['vajrayana-tantra', 'chan-and-zen-philosophy'],
      primarySource: 'Kūkai, Sokushin jōbutsugi (T2428)',
      recallAnchor: 'Six Elements + Four Mandalas + Three Mysteries = Awakening in this very flesh.',
    },
    {
      id: 'hongaku-original-enlightenment',
      name: 'Hongaku Shisō (Original Enlightenment Paradigm)',
      tier: 'Intermediate',
      subfield: 'hongaku-paradigm',
      definition:
        'The medieval Tendai hermeneutical paradigm—rooted in the Awakening of Faith and Lotus exegetics—holding that all phenomena, including deluded minds and insentient grasses and trees, are already originally awakened just as they are.',
      intuitiveAnalogy:
        'Discovering that the "dirty window" you spent lifetimes trying to scrape clean is already crystal clear—and the dust itself is part of the stained-glass brilliance.',
      mechanism:
        'Inverting the standard path from delusion to awakening (shikaku, acquired enlightenment), medieval Tendai oral transmissions (kuden) treated ultimate reality (jissō) as immediately identical with everyday phenomena (shihō jissō), collapsing subject/object, good/evil, and practice/fruition.',
      nuanceAndEdgeCases:
        'Modern scholars (Tamura Yoshirō, Jacqueline Stone) distinguish early doctrinal hongaku from medieval radicalized texts that occasionally justified antinomian laxity—a tension that provoked both Kamakura founders and twentieth-century Critical Buddhism.',
      argueAndTeachPlaybook:
        'Show the double-edged sword of hongaku: aesthetically breathtaking (nature and art as Buddha) yet soteriologically perilous (why keep precepts if delusion is already enlightenment?).',
      linkedConceptIds: ['somoku-jobutsu-plants-buddhahood', 'hongaku-shikaku-dialectic', 'hongaku-antinomian-crisis'],
      linkedSuiteIds: ['tathagatagarbha-synthesis', 'chinese-buddhist-schools', 'chan-and-zen-philosophy'],
      primarySource: 'Kankō ruijū; Sanjūshika no kotogaki; Dasheng qixin lun (T1666)',
      recallAnchor: 'Not becoming Buddha later, but awakening to the fact that phenomena are already Buddha.',
    },
    {
      id: 'mappo-senju-nenbutsu',
      name: 'Mappō & Hōnen’s Exclusive Nenbutsu (Senju Nenbutsu)',
      tier: 'Basic',
      subfield: 'kamakura-reformation',
      definition:
        'The conviction that humanity had entered Mappō (the Final Age of Dharma Decline, calculated in Japan as beginning 1052 CE), prompting Hōnen to reject arduous self-power (jiriki) practices and advocate exclusive reliance on reciting Amida’s Name (senju nenbutsu).',
      intuitiveAnalogy:
        'When a ship is sinking in a storm, throwing off heavy luggage of elite scholastic rituals so everyone—literate or unlettered—can board the single lifeboat Amida built.',
      mechanism:
        'Drawing on Daochuo and Shandao, Hōnen’s Senchakushū divides Buddhist paths into the Difficult Path of Sages (shōdōmon) and the Easy Pure Land Gate (jōdomon), arguing that Amida’s 18th Vow specifically selected (senchaku) the simple oral nenbutsu (Namu Amida Butsu) as universally accessible in Mappō.',
      nuanceAndEdgeCases:
        'Hōnen did not personally despise precepts or monastic ethics—he kept the precepts strictly—but his doctrinal elevation of exclusive nenbutsu threatened Nara/Hiei institutions and led to the 1207 Ken’ei Persecution.',
      argueAndTeachPlaybook:
        'Use Mappō as the historical catalyst explaining why Kamakura Buddhism shifted from aristocratic temple mastery to universal, accessible praxis.',
      linkedConceptIds: ['honen-senchakushu-single-practice', 'shinran-shinjin-tariki', 'nichiren-rissho-ankoku-shakubuku'],
      linkedSuiteIds: ['chinese-buddhist-schools', 'buddhist-modernism-reform'],
      primarySource: 'Hōnen, Senchaku hongan nenbutsushū (T2608)',
      recallAnchor: '1052 CE Mappō crisis → Sages’ Path fails → Hōnen selects the single easy gate of Nenbutsu.',
    },
    {
      id: 'shinran-shinjin-tariki',
      name: 'Shinran’s Shinjin & Absolute Other-Power (Tariki)',
      tier: 'Advanced',
      subfield: 'kamakura-reformation',
      definition:
        'Shinran’s radicalization of Pure Land soteriology: shinjin (true entrusting) is not an act of human willpower or merit-accumulation, but Amida Buddha’s own awakened mind transferred (ekō) directly to the powerless ordinary person (bonbu).',
      intuitiveAnalogy:
        'Not climbing a rope thrown down from a cliff, but realizing your hands are paralyzed—and discovering the rescue harness is already buckled around you.',
      mechanism:
        'In Kyōgyōshinshū, Shinran re-reads the 18th Vow’s "sincere mind, entrusting, and aspiration" as Amida’s gift rather than human prerequisites. Once shinjin arises, the practitioner enters the stage of the truly settled (shōjōju), equal to Maitreya, assured of birth and Buddhahood without waiting for deathbed merit.',
      nuanceAndEdgeCases:
        'Crucially, even vocal nenbutsu ceases to be a causal instrument to buy rebirth and becomes an expression of gratitude (hōon) after shinjin; clinging to the number of recitations is already a relapse into jiriki calculation (hakarai).',
      argueAndTeachPlaybook:
        'Highlight the structural irony: Hōnen emphasized saying the Name often; Shinran realized that counting recitations can become subtle self-power, relocating everything into gifted shinjin.',
      linkedConceptIds: ['shinran-akunin-shoki', 'shinran-jinen-honi-eko', 'tanabe-shinran-tariki-philosophy'],
      linkedSuiteIds: ['chinese-buddhist-schools', 'tathagatagarbha-synthesis'],
      primarySource: 'Shinran, Kyōgyōshinshū (T2646, Shinjin fascicle); Tannishō (T2661)',
      recallAnchor: 'Shinjin is Amida’s gift (ekō), not human belief; nenbutsu shifts from cause to gratitude.',
    },
    {
      id: 'nishida-pure-experience-basho',
      name: 'Pure Experience & Nishida’s Logic of Basho',
      tier: 'Intermediate',
      subfield: 'nishida-basho',
      definition:
        'Nishida Kitarō’s philosophical trajectory from pre-reflective Pure Experience (junsui keiken, 1911)—prior to subject–object split—to the Logic of Basho (place/topos, 1926), which shifts ontology from substances/subjects to the enveloping field of consciousness and nothingness.',
      intuitiveAnalogy:
        'Like a mirror or open sky: you never see the sky as one thing beside clouds, yet only within its openness can clouds, birds, and colors appear and interact.',
      mechanism:
        'Dissatisfied with both psychologistic readings of Pure Experience and Western logic’s grounding in grammatical subjects (Aristotle’s hypokeimenon) or transcendental egos (Kant), Nishida inverted predication: the true concrete universal is the predicate-place (basho) that contains and determines its subjects.',
      nuanceAndEdgeCases:
        'Nishida criticized his own early Pure Experience in Zen no kenkyū as still sounding overly subjective/psychologistic, deliberately moving to Basho to strip away residual idealism.',
      argueAndTeachPlaybook:
        'Teach the Aristotelian reversal cleanly: "Socrates is mortal" normally centers Socrates (substance); Nishida asks what horizon/place ("mortality" / consciousness / nothingness) allows "Socrates" to show up at all.',
      linkedConceptIds: ['nishida-predicate-logic-hypokeimenon', 'three-basho-hierarchy', 'nishida-zettai-mu-contradictory-identity'],
      linkedSuiteIds: ['analytic-buddhist-philosophy', 'nagarjuna-madhyamaka'],
      primarySource: 'Nishida, Zen no kenkyū (1911) & Basho (1926)',
      recallAnchor: 'From pre-dualistic Pure Experience (1911) to the enveloping Predicate-Place Basho (1926).',
    },
    {
      id: 'nishida-zettai-mu-contradictory-identity',
      name: 'Absolute Nothingness & Absolutely Contradictory Self-Identity',
      tier: 'Expert',
      subfield: 'nishida-basho',
      definition:
        'Nishida’s mature formulation of the ultimate basho as Absolute Nothingness (zettai mu), whose concrete structure in the historical world is "absolutely contradictory self-identity" (zettai mujunteki jiko dōitsu)—the dynamic mutual negation of one and many, self and world, immanence and transcendence.',
      intuitiveAnalogy:
        'An authentic dialogue or musical counterpoint: the unity of the piece exists precisely through the irreducibly distinct voices negating and answering each other—never collapsing into monochrome unison.',
      mechanism:
        'Because Absolute Nothingness cannot be an objectified "Being" standing alongside beings (otherwise it would be relative), it functions only by self-negating into concrete historical individuals who mutually determine each other (the Many) while remaining grounded in one non-substantial field (the One).',
      nuanceAndEdgeCases:
        'This is NOT Hegelian synthesis where contradictions are resolved into a higher third concept (Aufhebung); the contradiction remains irreducible even as it constitutes dynamic identity—reflecting Huayan shishi wuai and Diamond Sūtra soku-hi ("A is not-A, therefore it is A").',
      argueAndTeachPlaybook:
        'Warn students against treating "Absolute Nothingness" as a nihilistic void or a disguised Neo-Platonic One; test it via the Diamond Sūtra’s logic of soku-hi.',
      linkedConceptIds: ['relative-vs-absolute-nothingness', 'gyaku-taio-inverse-correspondence', 'koiteki-chokkan-acting-intuition'],
      linkedSuiteIds: ['prajnaparamita-mahayana', 'chinese-buddhist-schools', 'nagarjuna-madhyamaka'],
      primarySource: 'Nishida, Bashoteki ronri to shūkyōteki sekaikan (1945)',
      recallAnchor: 'Zettai Mu is not static emptiness—it is living world-activity via contradictory self-identity.',
    },
    {
      id: 'tanabe-zangedo-metanoetics',
      name: 'Tanabe’s Zangedō (Philosophy as Metanoetics)',
      tier: 'Advanced',
      subfield: 'tanabe-metanoetics',
      definition:
        'Tanabe Hajime’s post-1945 reconstruction of philosophy as "philosophy that is not a philosophy" (tetsugaku naranu tetsugaku), born when autonomous human reason (jiriki) collapses in guilt and contradiction and is reborn through absolute repentance (zange) mediated by Other-Power (tariki).',
      intuitiveAnalogy:
        'A physicist whose entire theory crashes at a singularity, yet instead of quitting science, turns the very crash site into a new observational instrument.',
      mechanism:
        'Responding to Kantian antinomies and Japan’s wartime catastrophe (including his own compromised Logic of the Specific), Tanabe argued that reason’s ultimate act of honesty is confessing its own impotence; in that death-and-resurrection (great conversion / metanoia), Absolute Nothingness acts dialectically as transforming grace (tariki).',
      nuanceAndEdgeCases:
        'Metanoetics is neither pious fideism abandoning philosophy nor proud Hegelian rationalism; Tanabe insists that reason itself discovers its limits rationally, then continues as "mediated" rather than "sovereign" thought.',
      argueAndTeachPlaybook:
        'Contrast Tanabe’s Shinran-mediated "death of the ego-philosopher" with Nishida’s contemplative "seeing" of basho.',
      linkedConceptIds: ['tanabe-critique-of-nishida', 'tanabe-zettai-baikai-mediation', 'tanabe-shinran-tariki-philosophy'],
      linkedSuiteIds: ['buddhist-modernism-reform', 'analytic-buddhist-philosophy'],
      primarySource: 'Tanabe, Zangedō toshite no tetsugaku (1946)',
      recallAnchor: 'Reason breaks in guilt (jiriki collapse) → repentance (zange) → rebirth via Other-Power (tariki).',
    },
  ],
  conceptualChains: [
    {
      id: 'chain-immanence-to-reformation',
      title: 'From Nara Scholasticism & Shingon Immanence to Kamakura Reformation',
      subfield: 'kamakura-reformation',
      arcSummary:
        'Tracks how universal Buddha-nature evolved from Saichō’s Ekayāna and Kūkai’s embodied cosmos into medieval Tendai hongaku immanence—and why hongaku’s moral paradoxes plus Mappō pushed Kamakura thinkers toward Pure Land tariki and Nichiren’s Lotus absolutism.',
      synthesisTakeaway:
        'Immanence pushed to the extreme ("everything is already Buddha") paradoxically generated a crisis that forced Kamakura reformers to rebuild sharp soteriological distinctions.',
      linkedConceptIds: [
        'saicho-ekayana-precepts',
        'kukai-sokushin-jobutsu',
        'hongaku-original-enlightenment',
        'mappo-senju-nenbutsu',
        'shinran-shinjin-tariki',
      ],
      steps: [
        {
          stepNumber: 1,
          label: 'Universal Potential & Institutional Autonomy',
          thinkerOrText: 'Saichō, Kenkairon & Shugo kokkaishō',
          claim: 'All beings possess Buddha-nature (Ekayāna), invalidating Hossō’s permanent icchantika exclusion.',
          transitionWhy: 'Once universal Buddhahood is asserted in principle, the next question is how fast and how bodily it can be realized.',
        },
        {
          stepNumber: 2,
          label: 'Cosmic Embodiment in This Flesh',
          thinkerOrText: 'Kūkai, Sokushin jōbutsugi',
          claim: 'Dharmakāya Mahāvairocana preaches through the Six Great Elements; awakening occurs in this body via Three Mysteries.',
          transitionWhy: 'Tendai esotericists (Taimitsu) absorbed Kūkai’s immanent cosmos back into Lotus theory, stretching awakening to plants and trees.',
        },
        {
          stepNumber: 3,
          label: 'Radical Original Enlightenment (Hongaku)',
          thinkerOrText: 'Medieval Tendai Kuden (Kankō ruijū)',
          claim: 'Delusions, everyday phenomena, and insentient grasses are already originally Buddha without needing transformative stages.',
          transitionWhy: 'If everyone is already enlightened, moral discipline collapses—yet in the real world of Mappō wars and famine, humans feel utterly powerless.',
        },
        {
          stepNumber: 4,
          label: 'The Kamakura Antithesis: Powerless Bonbu & Tariki',
          thinkerOrText: 'Hōnen (Senchakushū) & Shinran (Kyōgyōshinshū)',
          claim: 'Rather than assuming humans can live up to innate perfection, admit total incapacity in Mappō and entrust wholly to Amida’s gifted shinjin.',
          transitionWhy: 'Even here, hongaku’s non-duality returns in Shinran’s jinen hōni—yet strictly as Amida’s Vow rather than innate human merit.',
        },
      ],
    },
    {
      id: 'chain-kyoto-school-dialectic',
      title: 'The Kyoto School Internal Dialectic: Nishida → Tanabe → Nishitani',
      subfield: 'nishitani-kyoto-dialogue',
      arcSummary:
        'Follows the three-generation Kyoto School evolution from Nishida’s contemplative logic of Basho through Tanabe’s ethical-historical critique of intuitionism to Nishitani’s existential encounter with Western nihilism.',
      synthesisTakeaway:
        'The Kyoto School was never a monolithic orthodoxy; each generation reworked Absolute Nothingness to fix the philosophical blind spots of its predecessor.',
      linkedConceptIds: [
        'nishida-pure-experience-basho',
        'nishida-zettai-mu-contradictory-identity',
        'tanabe-zangedo-metanoetics',
        'nishitani-nihility-vs-sunyata',
      ],
      steps: [
        {
          stepNumber: 1,
          label: 'Pure Experience & The Logic of Basho',
          thinkerOrText: 'Nishida Kitarō, Zen no kenkyū & Basho',
          claim: 'Overcomes subject–object dualism by grounding being in enveloping predicates culminating in Absolute Nothingness.',
          transitionWhy: 'Tanabe feared Nishida’s "self-awareness of the seeing" collapsed ethical struggle and historical mediation into aesthetic mysticism.',
        },
        {
          stepNumber: 2,
          label: 'Specific Mediation & Metanoetic Critique',
          thinkerOrText: 'Tanabe Hajime, Shu no ronri & Zangedō',
          claim: 'Nothingness cannot be directly intuited; it operates solely through negating and mediating the socio-historical "Specific" and shattering ego-reason in repentance.',
          transitionWhy: 'While Tanabe highlighted historical guilt and tariki, postwar Europe and Japan faced an even deeper existential crisis: modern scientific nihilism.',
        },
        {
          stepNumber: 3,
          label: 'Overcoming Nihilism on the Field of Śūnyatā',
          thinkerOrText: 'Nishitani Keiji, Shūkyō to wa nanika',
          claim: 'Western nihilism (Nietzsche, Sartre) stops at relative "nihility" (kūmu) as an abyss outside the self; only breaking through the Great Doubt reaches true Śūnyatā.',
          transitionWhy: 'Later Critical Buddhists questioned whether all three generations smuggled essentialist Tathāgatagarbha/hongaku ontology under the label "Nothingness."',
        },
        {
          stepNumber: 4,
          label: 'The Critical Buddhism Interrogation',
          thinkerOrText: 'Hakamaya Noriaki & Matsumoto Shirō',
          claim: 'Real Buddhism is strictly pratītyasamutpāda and critical discrimination; basho and hongaku risk collapsing into non-Buddhist locus-monism (dhātu-vāda).',
          transitionWhy: 'This debate forces contemporary scholars to separate genuine relational emptiness from crypto-substantialist metaphysics.',
        },
      ],
    },
    {
      id: 'chain-pure-land-evolution',
      title: 'The Pure Land Shift: From Visualization to Exclusive Name to Gifted Shinjin',
      subfield: 'kamakura-reformation',
      arcSummary:
        'Traces how Japanese Pure Land distilled centuries of Chinese contemplation into Hōnen’s single practice and finally Shinran’s non-calculating shinjin and jinen hōni.',
      synthesisTakeaway:
        'Shinran turns Pure Land from a devotional technique into a phenomenology of radical grace compatible with Mahāyāna non-duality.',
      linkedConceptIds: ['mappo-senju-nenbutsu', 'honen-senchakushu-single-practice', 'shinran-shinjin-tariki', 'shinran-jinen-honi-eko'],
      steps: [
        {
          stepNumber: 1,
          label: 'Tendai Auxiliary Nenbutsu',
          thinkerOrText: 'Genshin, Ōjōyōshū (985)',
          claim: 'Combines contemplative visualization of Amida and fear of hells with deathbed recitation within Tendai practice.',
          transitionWhy: 'Requires monastic concentration and deathbed lucidity unavailable to ordinary people in Mappō.',
        },
        {
          stepNumber: 2,
          label: 'Exclusive Vocal Nenbutsu',
          thinkerOrText: 'Hōnen, Senchakushū (1198)',
          claim: 'Rejects auxiliary meditative prerequisites; Amida’s 18th Vow selects vocal recitation alone for everyone.',
          transitionWhy: 'Disciples quickly drifted into quantifying recitations (ten thousand/million times) as meritorious self-effort.',
        },
        {
          stepNumber: 3,
          label: 'Shinjin as Amida’s Transferred Mind',
          thinkerOrText: 'Shinran, Kyōgyōshinshū',
          claim: 'Even the faith-moment is not human willpower; shinjin is Amida’s ekō, settling assurance (shōjōju) right now.',
          transitionWhy: 'If assurance happens now without merit-calculation, what becomes of deliberate moral striving or deathbed ritual?',
        },
        {
          stepNumber: 4,
          label: 'Akunin Shōki & Jinen Hōni',
          thinkerOrText: 'Tannishō §3 & Shinran, Mattōshō',
          claim: 'The evil person—who sees no goodness to rely on—is the primary object of the Vow; liberation unfolds naturally without calculation.',
          transitionWhy: 'Foreshadows Tanabe’s modern metanoetics and Nishida’s inverse correspondence.',
        },
      ],
    },
  ],
  argumentReconstructions: [
    {
      id: 'arg-saicho-vs-tokuitsu-ekayana',
      title: 'Saichō’s Ekayāna Argument Against Hossō Five-Gotra Exclusivity',
      subfield: 'nara-heian-scholasticism',
      proponent: 'Saichō (Dengyō Daishi)',
      sourceWork: 'Shugo kokkaishō (T2362) & Hokke shūku (T2363)',
      premises: [
        'P1: The Lotus Sūtra (Saddharmapuṇḍarīka) represents the Buddha’s definitive, ultimate teaching (nītārtha), whereas the Saṃdhinirmocana Sūtra’s Three Vehicles are provisional pedagogical devices (upāya).',
        'P2: In the Lotus Sūtra, the Buddha explicitly declares there is only One Buddha Vehicle (Ekayāna) and prophesies future Buddhahood even for Devadatta and the Nāga girl.',
        'P3: Hossō doctrine posits five fixed spiritual lineages (pañcagotra), including icchantikas permanently incapable of Buddhahood, taking the Three Vehicles as ultimate.',
      ],
      bridgeRule:
        'If a definitive sūtra establishes universal Buddha-nature and universal prophecy of awakening, any taxonomy locking a class of beings permanently outside Buddhahood must be provisional or mistaken.',
      conclusion:
        'Therefore, the Hossō Five-Gotra doctrine of permanent icchantikas is overturned, and all sentient beings universally possess the capacity for supreme Buddhahood.',
      steelmanVersion:
        'Tokuitsu can argue that empirical diversity of dispositions requires distinct seed-capacities (bīja) in the ālayavijñāna, and that "universal Buddha-nature" in the Lotus refers only to abstract Dharma-nature (ri-busshō) rather than actualized karmic potential (gyō-busshō).',
      classicObjection:
        'Tokuitsu counters that if everyone already has identical karmic potential for Buddhahood, why do beings exhibit radically different moral and spiritual capacities across lifetimes, and why did Yogācāra texts teach the Five Gotras?',
      counterReply:
        'Saichō distinguishes provisional Yogācāra stratification (meant to motivate beginners) from the Lotus Sūtra’s final unveiling of universal Dharma-nature, insisting that karmic obscurations are adventitious rather than ontologically permanent.',
      seminarDebateMove:
        'Ask whether Saichō wins on scriptural hierarchy (Lotus > Saṃdhinirmocana) while Tokuitsu exposes a persistent philosophical puzzle about individuation and moral effort.',
      teachingAnalogy:
        'Tokuitsu treats spiritual capacities like fixed genetic blood types; Saichō treats them like temporary mud covering diamonds of identical crystalline structure.',
    },
    {
      id: 'arg-kukai-hosshin-seppo',
      title: 'Kūkai’s Argument for Dharmakāya Preaching (Hosshin Seppō)',
      subfield: 'kukai-shingon',
      proponent: 'Kūkai (Kōbō Daishi)',
      sourceWork: 'Benkenmitsu nikyōron (T2427)',
      premises: [
        'P1: Exoteric schools hold that the Dharmakāya (suchness/dharmadhātu) is devoid of characteristics and silent, while only Nirmāṇakāya and Saṃbhogakāya preach doctrines adapted to listeners’ limited capacities.',
        'P2: Any teaching accommodated to deluded listeners’ capacities remains indirect, conceptual, and mediated by provisional signs.',
        'P3: Yet the Mahāvairocana Sūtra and Vajraśekhara Sūtra reveal the self-enjoyment Dharmakāya (jijuyū hosshin) conversing with its own retinue of emanated qualities through mantra, mudrā, and maṇḍala.',
      ],
      bridgeRule:
        'Where reality itself articulates its own non-conceptual wisdom directly through cosmic elements rather than adapting to dualistic intellect, that articulation is superior to accommodated speech.',
      conclusion:
        'Therefore, the Dharmakāya actively preaches (hosshin seppō), establishing esoteric Shingon as qualitatively distinct from and superior to all exoteric teachings.',
      steelmanVersion:
        'Exoteric Tiantai or Huayan replies that silence does not mean absence of truth—for ultimate truth transcends subject–object speech—and that calling Dharmakāya a "preacher" risks reifying cosmic reality into a quasi-personal creator.',
      classicObjection:
        'Doesn’t asserting that the absolute Dharmakāya "speaks" anthropomorphize nirguṇa-like emptiness and contradict Nāgārjuna’s claim that reality is beyond conceptual elaboration (prapañca)?',
      counterReply:
        'Kūkai responds that "speech" in Shingon is not dualistic prose but the resonant vibration of the Six Great Elements (shōji jissō): the Dharmakāya’s "preaching" IS the dynamic interplay of cosmic emptiness and form itself.',
      seminarDebateMove:
        'Test whether Kūkai’s esoteric/exoteric divide collapses once Tendai Taimitsu claims the Lotus Sūtra already expresses the same non-dual Dharmakāya.',
      teachingAnalogy:
        'Exoteric teachers give you a written travel guide about the ocean; Hosshin Seppō is the roar of the ocean waves speaking their own reality directly into your bones.',
    },
    {
      id: 'arg-shinran-akunin-shoki',
      title: 'Shinran’s Akunin Shōki Paradox ("How Much More the Evil Person")',
      subfield: 'kamakura-reformation',
      proponent: 'Shinran (as recorded by Yuien)',
      sourceWork: 'Tannishō §3 (T2661)',
      premises: [
        'P1: Amida Buddha’s Primal Vow was established precisely out of compassion to save beings utterly trapped in karmic passions and incapable of freeing themselves through virtuous practices.',
        'P2: Those who consider themselves "good" (zen’nin) naturally rely on their own accumulated moral virtues (jiriki) and lack wholehearted reliance on Amida’s Other-Power (tariki).',
        'P3: Conversely, the "evil person" (akunin)—awakened to their own moral bankruptcy—has no self-generated merit to lean on and relies exclusively on the Primal Vow.',
      ],
      bridgeRule:
        'When salvation depends strictly on abandoning self-reliant calculation (hakarai) rather than earning merit, whatever exposes the futility of self-reliance places one closest to the Vow.',
      conclusion:
        'Therefore, even a good person attains birth in the Pure Land—how much more so the evil person (zen’nin nao mote ōjō o togu, iwan’ya akunin o ya).',
      steelmanVersion:
        'Critics worry this turns moral failure into a spiritual badge of honor, incentivizing sin ("let us do evil so Amida’s grace abounds"—what Shinran’s contemporaries called zōaku muge, "unhindered evil").',
      classicObjection:
        'If the evil person is the primary target of Amida’s Vow, why shouldn’t a practitioner deliberately commit crimes to qualify more deeply as an akunin?',
      counterReply:
        'Yuien explicitly refutes zōaku muge in Tannishō §13: deliberately sinning because one has the antidote is calculated self-power (hakarai), not genuine awareness of helplessness; moreover, one does not seek poison simply because medicine exists.',
      seminarDebateMove:
        'Clarify that "good" and "evil" here are existential stances toward jiriki/tariki, not an inversion of ethical norms.',
      teachingAnalogy:
        'An emergency trauma surgeon exists first for the critically injured; saying "even a healthy hiker can enter the clinic, how much more the bleeding patient" does not encourage hikers to break their own legs.',
    },
  ],
  operationalAnalysis: {
    id: 'proto-basho-diagnosis',
    title: 'Protocol for Diagnosing Basho vs. Substance Ontology',
    subfield: 'nishida-basho',
    purpose:
      'Step-by-step analytical procedure to distinguish Nishida’s Logic of Basho and Absolute Nothingness from Western substance metaphysics, Kantian subjectivism, and nihilism.',
    steps: [
      {
        phase: '1. Locate the Logical Anchor (Subject vs. Predicate)',
        operation:
          'Ask whether an account grounds reality in an underlying grammatical subject/entity (Aristotelian hypokeimenon) or in the enveloping horizon/predicate-field (basho) in which entities determine each other.',
        edgeCaseFailure:
          'Confusing Nishida’s "predicate" with an abstract Platonic universal floating above particulars rather than the concrete enveloping field.',
      },
      {
        phase: '2. Test the Kind of Nothingness (Relative vs. Absolute)',
        operation:
          'Determine whether "nothingness" is treated as a privation opposed to being (sōtai mu, e.g., empty space inside a room) or as Zettai Mu—the non-objectifiable ground enabling both being and non-being.',
        edgeCaseFailure:
          'Hypostatizing Absolute Nothingness into a hidden cosmic super-substance ("God by another name"), which falls back into being.',
      },
      {
        phase: '3. Verify Contradictory Self-Identity (Soku-Hi vs. Aufhebung)',
        operation:
          'Check whether the unity of One and Many preserves mutual negation (A is A because A is not-A) or dissolves differences into a Hegelian higher synthesis or Plotinian emanation.',
        edgeCaseFailure:
          'Collapsing into monistic pantheism where individuals lose ethical agency and historical specificity—the exact danger Tanabe criticized.',
      },
      {
        phase: '4. Audit Ethical & Historical Mediation',
        operation:
          'Assess whether the individual’s encounter with the absolute occurs through contemplative intuition alone or via concrete historical action, guilt, and Other-Power mediation.',
        edgeCaseFailure:
          'Using "contradictory self-identity" to sanctify an existing political state as an uncriticizable manifestation of the absolute.',
      },
    ],
    workedCase: {
      scenario:
        'A seminar speaker claims: "Nishida’s Absolute Nothingness is just Spinoza’s single divine Substance renamed in Buddhist vocabulary, because everything exists inside it."',
      diagnosis:
        'Step 1 & 2 expose the category mistake: Spinoza’s Substance is a supreme self-caused Being (ens realissimum, logical subject) of which things are modes. Nishida’s Zettai Mu cannot be a supreme substance or substrate; it self-negates completely into mutually determining historical individuals (Step 3), leaving no transcendent "thing" behind phenomena. Only if one forgets self-negation does basho degenerate into crypto-substantialism (Step 4 / Critical Buddhism’s warning).',
    },
    applyInDebateOrTeaching:
      'Deploy this 4-step grid whenever comparing Kyoto School philosophy to Spinoza, Hegel, Plotinus, or Nāgārjuna.',
  },
  wisdomOutline: [
    'Nara’s six schools were research guilds under one roof; Kamakura’s sects were existential lifeboats in a storm.',
    'In Saichō, universal Buddha-nature demanded institutional liberation: you cannot preach the One Vehicle while bowing to a Hīnayāna ordination monopoly.',
    'Kūkai flipped ineffability on its head: ultimate truth is not silent—it is the universe speaking in mantra, mudrā, and the Six Great Elements.',
    'Hongaku’s triumph is its danger: declaring every pebble and passion already Buddha heals dualism, yet threatens to erase the urgency of ethical transformation.',
    'Shinran moved Pure Land from counting beads to surrendering calculation: even your trust in Amida is Amida trusting through you.',
    'Nichiren turned a medieval cosmological scheme (ichinen sanzen) into public prophetic conscience: when Dharma decays, the land itself trembles.',
    'Nishida replaced "things inside a container" with "place (basho) as self-emptying horizon"—where One and Many hold together solely by negating one another.',
    'Tanabe showed that philosophy’s deepest rigor begins not where reason triumphs, but where autonomous reason breaks in repentance.',
  ],
  connectionsAndPatterns: {
    recurringPatterns: [
      {
        name: 'Immanence vs. Alterity Pendulum',
        subfield: 'hongaku-paradigm',
        mechanics:
          'Japanese Buddhism oscillates between radical non-dual immanence (Shingon sokushin jōbutsu, Tendai hongaku, Zen busshō) and radical existential alterity (Hōnen/Shinran’s tariki, Tanabe’s metanoetics), each correcting the blind spots of the other.',
        canonicalExamples: [
          'Kūkai & medieval Tendai hongaku vs. Shinran’s powerless bonbu',
          'Nishida’s intuitive basho vs. Tanabe’s tariki mediation',
        ],
        recognitionCue:
          'When a Japanese thinker stresses "this very world/mind is already Buddha," look immediately for the counter-critique warning against complacency or ego-inflation.',
        teachingHook:
          'Draw a pendulum on the board: Too much Immanence → complacency; Too much Alterity → dualism. The greatest thinkers hold both in tension (e.g., Shinran’s jinen hōni).',
        linkedConceptIds: ['hongaku-original-enlightenment', 'shinran-shinjin-tariki', 'tanabe-critique-of-nishida'],
      },
      {
        name: 'Taxonomic Hierarchy (Kyōsō Hanjaku) as Philosophical Critique',
        subfield: 'nara-heian-scholasticism',
        mechanics:
          'Rather than simply rejecting rival Buddhist schools as false, Japanese founders inherited Chinese panjiao (doctrinal classification) to subordinate rivals as preliminary stages inside their own comprehensive architecture.',
        canonicalExamples: [
          'Kūkai’s Ten Mind-States (Jūjūshinron)',
          'Saichō’s Lotus Ekayāna vs. Hossō Triyāna',
          'Nichiren’s Fivefold Comparison (Gojū no sōtai)',
        ],
        recognitionCue:
          'Look for ranked ladders of schools (e.g., Hossō < Sanron < Kegon < Tendai < Shingon) where earlier schools are preserved yet transcended.',
        teachingHook:
          'Show how Kūkai does not burn Confucian or Yogācāra books—he gives them floors 2 and 6 inside a ten-story skyscraper.',
        linkedConceptIds: ['kukai-jujushin-ten-mind-states', 'benkenmitsu-exoteric-esoteric'],
      },
      {
        name: 'Single-Practice Radicalization (Senchaku) in Mappō',
        subfield: 'kamakura-reformation',
        mechanics:
          'Under the pressure of Mappō crisis, Kamakura masters distilled sprawling monastic curricula into one supreme, concentrated practice capable of containing the whole Dharma.',
        canonicalExamples: [
          'Hōnen’s senju nenbutsu',
          'Dōgen’s shikan-taza',
          'Nichiren’s shōdai (daimoku)',
        ],
        recognitionCue:
          'Watch for the Japanese term senchaku (choosing/selecting one essential practice) paired with dismissal of "miscellaneous" (zōgyō) merit-making.',
        teachingHook:
          'Compare Kamakura "one-gate" movements as parallel responses to the exact same historical diagnosis: time has run out for encyclopedic gradualism.',
        linkedConceptIds: ['mappo-senju-nenbutsu', 'honen-senchakushu-single-practice', 'nichiren-ichinen-sanzen-honzon'],
      },
      {
        name: 'East–West Philosophical Re-Translation via Negation',
        subfield: 'nishida-basho',
        mechanics:
          'Kyoto School philosophers engage Kant, Hegel, Nietzsche, and Heidegger not by copying Western categories, but by pushing Western dualisms to their breaking point and re-grounding them in Mahāyāna śūnyatā/mu.',
        canonicalExamples: [
          'Nishida inverting Aristotle’s hypokeimenon via basho',
          'Tanabe inverting Kantian antinomies via Shinran’s tariki',
          'Nishitani overcoming Nietzschean nihilism via śūnyatā',
        ],
        recognitionCue:
          'Look for a Western problem (subject–object split, antinomy of reason, nihilism) resolved through a Buddhist self-negating logic (soku-hi, zettai mu).',
        teachingHook:
          'Emphasize that Kyoto philosophy is world philosophy—neither exoticized Zen mysticism nor derivative European commentary.',
        linkedConceptIds: ['nishida-pure-experience-basho', 'tanabe-zangedo-metanoetics', 'nishitani-nihility-vs-sunyata'],
      },
    ],
    crossConnections: [
      {
        targetSuiteId: 'chinese-buddhist-schools',
        targetSuiteTitle: 'Chinese Sinification: Tiantai, Huayan & Pure Land',
        bridgeConcept: 'Ichinen Sanzen, Shishi Wuai & Tariki',
        structuralParallel:
          'Japanese Tendai, Kegon, Pure Land, and Nichiren directly inherit Zhiyi’s Threefold Truth, Fazang’s interpenetration, and Shandao’s exclusive nenbutsu.',
        keyContrast:
          'Japanese thinkers pushed Chinese syntheses toward unprecedented radicality—from Zhiyi’s meditative ichinen sanzen to Nichiren’s concrete Honzon mandala, and from Shandao’s recitation to Shinran’s non-calculating shinjin.',
        teachingBridge:
          'Trace Zhiyi → Saichō → Hongaku → Nichiren, and Shandao → Hōnen → Shinran → Nishida’s inverse correspondence.',
      },
      {
        targetSuiteId: 'vajrayana-tantra',
        targetSuiteTitle: 'Vajrayāna, Tantra & Sahajayāna Philosophy',
        bridgeConcept: 'Embodied Awakening & Maṇḍala',
        structuralParallel:
          'Both Indo-Tibetan Highest Yoga Tantra and Kūkai’s Shingon reject multi-kalpa gradualism in favor of body-speech-mind integration with a cosmic Buddha-maṇḍala.',
        keyContrast:
          'Kūkai’s Shingon derives from earlier mid-Tang Yogācāra-Tantra (Mahāvairocana & Vajraśekhara sūtras) without the later Indian antinomian yoginī-tantra sexual yogas or fierce transgressive imagery.',
        teachingBridge:
          'Use Shingon as a crucial counterexample when students assume all Vajrayāna involves Anuttarayogatantra sexual completion-stage yogas.',
      },
      {
        targetSuiteId: 'analytic-buddhist-philosophy',
        targetSuiteTitle: 'Analytic Buddhist Philosophy & Global Dialogue',
        bridgeConcept: 'Anti-Substantialism & Logic of Emptiness',
        structuralParallel:
          'Both Kyoto School thinkers and contemporary analytic Buddhist philosophers critique substance metaphysics (svabhāva / hypokeimenon) and engage Kantian epistemology.',
        keyContrast:
          'Analytic Buddhist philosophy prioritizes paraconsistent logic, reductionism, and semantic rigor, whereas the Kyoto School works through Continental phenomenology, German Idealism, and existential crisis.',
        teachingBridge:
          'Compare Graham Priest’s dialetheism on Nāgārjuna with Nishida’s "absolutely contradictory self-identity" and Diamond Sūtra soku-hi.',
      },
    ],
  },
  keyDistractors: [
    {
      id: 'dist-nara-sects',
      trapName: 'Anachronistic Denominationalism in Nara',
      subfield: 'nara-heian-scholasticism',
      severity: 'Classic',
      confusedPair: 'Nara Six Schools (shū) vs. Kamakura Exclusive Sects',
      whySmartLearnersFallForIt:
        'Because modern Japanese Buddhism consists of mutually exclusive denominations (Jōdo Shinshū, Nichiren-shū, etc.), students assume Nara’s Six Schools operated as competing rival churches.',
      exactDistinction:
        'Nara’s Nanto Rokushū were academic doctrinal study guilds housed inside the same monasteries (e.g., Tōdai-ji); monks routinely mastered multiple schools concurrently.',
      primarySourceDisproof: 'Gyōnen, Hasshū kōyō (T2604); monastic registers showing multi-school study (kengaku).',
      quickDiagnosticTest: 'Could a Nara monk hold a Kusha and Sanron curriculum inside the same temple? Yes.',
      argueToExposeIt:
        'Point out that Kusha and Jōjitsu never even had separate Japanese ordination lineages—they were textbooks, not denominations.',
    },
    {
      id: 'dist-shinran-human-faith',
      trapName: 'Psychologizing Shinran’s Shinjin as Human Willpower',
      subfield: 'kamakura-reformation',
      severity: 'Lethal',
      confusedPair: 'Shinjin as Amida’s Ekō Gift vs. Subjective Human Belief',
      whySmartLearnersFallForIt:
        'Translating shinjin as "faith" makes English readers imagine an individual conjuring up intense psychological certainty by trying hard to believe.',
      exactDistinction:
        'Shinran explicitly defines shinjin as Amida Buddha’s own pure, sincere mind transferred (ekō) to the practitioner; treating faith as one’s own achievement collapses back into jiriki.',
      primarySourceDisproof: 'Shinran, Kyōgyōshinshū (Shinjin fascicle): "True shinjin is directed to us by Amida’s Vow."',
      quickDiagnosticTest: 'Ask: "Who produces shinjin in Shinran?" If the answer is "the believer’s effort," it is wrong.',
      argueToExposeIt:
        'Cite Shinran’s famous insistence that even the aspiration to say the nenbutsu arises from Amida’s Vow working within us.',
    },
    {
      id: 'dist-zettai-mu-void',
      trapName: 'Equating Zettai Mu with Nihilistic Void or Being',
      subfield: 'nishida-basho',
      severity: 'Lethal',
      confusedPair: 'Absolute Nothingness (Zettai Mu) vs. Relative Nothingness / Hidden Substance',
      whySmartLearnersFallForIt:
        'The word "nothingness" tempts readers either toward nihilistic vacuum (mere absence of things) or toward treating it as a mystical dark substance behind appearances.',
      exactDistinction:
        'Zettai Mu is neither empty non-existence (sōtai mu, which stands opposed to being) nor a transcendent super-entity; it is the self-emptying field enabling beings to co-determine one another.',
      primarySourceDisproof: 'Nishida, Basho (1926) & Bashoteki ronri to shūkyōteki sekaikan (1945).',
      quickDiagnosticTest: 'Does Zettai Mu stand outside the world like a container? No—it negates itself into concrete historical reality.',
      argueToExposeIt:
        'Use Nishitani’s distinction: nihility (relative emptiness) leaves you staring into an abyss; śūnyatā/zettai mu turns the abyss into the transparent openness of ordinary things.',
    },
    {
      id: 'dist-kukai-antinomian-flesh',
      trapName: 'Reading Sokushin Jōbutsu as Anti-Ritual Materialism',
      subfield: 'kukai-shingon',
      severity: 'Subtle',
      confusedPair: 'Kūkai’s Embodied Attainment vs. Spontaneous Non-Ritual Awakening',
      whySmartLearnersFallForIt:
        'Hearing "Buddhahood in this very body," readers assimilate Shingon to Zen iconoclasm or secular body-affirmation that dispenses with ritual.',
      exactDistinction:
        'Kūkai requires rigorous, esoteric initiation (kanjō) and disciplined performance of the Three Mysteries (mudrā, mantra, maṇḍala) to realize the resonance between human and cosmic Six Elements.',
      primarySourceDisproof: 'Kūkai, Sokushin jōbutsugi (T2428) & Benkenmitsu nikyōron (T2427).',
      quickDiagnosticTest: 'Does Kūkai discard mantra and mudrā? Never—they are the exact mechanism of kaji.',
      argueToExposeIt:
        'Remind students that "this very body" becomes Buddha through sanmitsu ritual alignment, not by leaving ordinary habits untransformed.',
    },
    {
      id: 'dist-tanabe-anti-reason',
      trapName: 'Dismissing Tanabe’s Metanoetics as Anti-Philosophical Fideism',
      subfield: 'tanabe-metanoetics',
      severity: 'Subtle',
      confusedPair: 'Tanabe’s Zangedō vs. Blind Religious Irrationalism',
      whySmartLearnersFallForIt:
        'Words like "repentance" (zange) and "Other-Power" sound like a pious abandonment of rational inquiry.',
      exactDistinction:
        'Tanabe insists reason must push itself honestly to its own Kantian antinomies and historical guilt before breaking open; metanoetics remains rigorous philosophy mediated by self-negation, not dogmatic theology.',
      primarySourceDisproof: 'Tanabe, Zangedō toshite no tetsugaku (1946), Ch. 1.',
      quickDiagnosticTest: 'Does Tanabe bypass rational critique? No—he drives autonomous reason through crisis to reconstruct dialectic.',
      argueToExposeIt:
        'Quote Tanabe’s paradox: metanoetics is "a philosophy that is not a philosophy" precisely because philosophy survives its own ego-death.',
    },
    {
      id: 'dist-hongaku-zen-conflation',
      trapName: 'Treating Medieval Hongaku as Purely Zen Doctrine',
      subfield: 'hongaku-paradigm',
      severity: 'Classic',
      confusedPair: 'Medieval Tendai Hongaku vs. Sōtō/Rinzai Zen Exclusivity',
      whySmartLearnersFallForIt:
        'Because Dōgen’s early biography begins on Mount Hiei and Dōgen wrestles directly with original enlightenment, learners assume hongaku was originally a Zen invention.',
      exactDistinction:
        'Hongaku hōmon developed centrally within medieval Tendai esoteric–Lotus oral lineages (kuden) on Mount Hiei, forming the shared intellectual matrix out of which all Kamakura schools (including Dōgen, Shinran, and Nichiren) emerged.',
      primarySourceDisproof: 'Medieval Tendai texts in Tendai Hongakuron (e.g., Kankō ruijū, Sanjūshika no kotogaki).',
      quickDiagnosticTest: 'Where did Dōgen first encounter the hongaku paradox that sent him to China? Mount Hiei Tendai.',
      argueToExposeIt:
        'Point to Dōgen’s famous "great doubt" on Mt. Hiei: "If all beings are already endowed with Buddha-nature, why do all Buddhas arouse the mind of awakening and practice?"',
    },
  ],
  questions: [
    {
      id: "jmk-q001",
      number: 1,
      tier: "Basic",
      subfield: "nara-heian-scholasticism",
      topic: "Six Nara Schools Institutional Structure",
      sourceAnchor: "Gyōnen, Hasshū kōyō (T2604)",
      stem: "Which characterization most accurately describes the institutional status of the Six Nara Schools (Nanto Rokushū) in eighth-century Japan?",
      options: [
        "They functioned as six mutually exclusive denominations banning monks from cross-studying rival doctrines",
        "They consisted exclusively of esoteric tantric lineages imported directly from Tibet",
        "They operated largely as specialized doctrinal study guilds (shū) within shared monastic complexes like Tōdai-ji",
        "They replaced the Dharmaguptaka Vinaya with the Brahmajāla Bodhisattva Precepts",
      ],
      correctIndex: 2,
      correctExplanation: "The Six Nara Schools (Kusha, Jōjitsu, Ritsu, Hossō, Sanron, Kegon) were academic schools or study lineages housed within major state monasteries rather than exclusive churches; monks routinely studied multiple traditions concurrently (kengaku).",
      teachingTakeaway: "Never project Kamakura sectarian exclusivity backward onto Nara Buddhist scholasticism.",
      distractorAnalysis: {
        0: {
          trapName: "Anachronistic Denominationalism",
          whyTempting: "Modern Japanese Buddhism has distinct denominations like Jōdo Shinshū and Sōtō Zen.",
          refutation: "Nara monks frequently held dual or triple specializations inside the same temple.",
        },
        1: {
          trapName: "Esoteric Chronological Collapse",
          whyTempting: "Esoteric Buddhism became prominent in Japan shortly afterward.",
          refutation: "Systematic mikkyō was established in the early Heian period by Kūkai and Saichō, and came from Tang China, not Tibet.",
        },
        3: {
          trapName: "Precept Platform Confusion",
          whyTempting: "The Brahmajāla Bodhisattva Precepts became famous in Japan’s ordination debates.",
          refutation: "That exclusive Bodhisattva-precept ordination was Saichō’s Heian Tendai reform, fiercely opposed by Nara’s Ritsu/Hossō establishments.",
        },
      },
    },
    {
      id: "jmk-q002",
      number: 2,
      tier: "Basic",
      subfield: "nara-heian-scholasticism",
      topic: "Saichō’s Ordination Reform",
      sourceAnchor: "Saichō, Kenkairon (T2376)",
      stem: "In Kenkairon (820), what central institutional reform did Saichō demand against the Nara Buddhist establishment?",
      options: [
        "Establishing an independent Mahāyāna ordination platform on Mount Hiei using the Brahmajāla Bodhisattva Precepts",
        "Abolishing all monastic precepts in favor of lay household life",
        "Replacing the Lotus Sūtra with the Abhidharmakośa as the state-protecting scripture",
        "Mandating that all Tendai monks receive tantric initiation in Tang Chang’an",
      ],
      correctIndex: 0,
      correctExplanation: "Saichō petitioned for an independent Mahāyāna ordination platform (daijō kaidan) on Mount Hiei so Tendai monks would be ordained solely on the Bodhisattva Precepts of the Brahmajāla Sūtra rather than the 250-precept Hīnayāna Vinaya controlled at Tōdai-ji.",
      teachingTakeaway: "Saichō linked Lotus Ekayāna universality directly to institutional independence from Nara’s Vinaya.",
      distractorAnalysis: {
        1: {
          trapName: "Kamakura Conflation",
          whyTempting: "Later Shinran openly married and rejected monastic celibacy.",
          refutation: "Saichō remained deeply committed to strict twelve-year mountain monastic discipline on Mount Hiei.",
        },
        2: {
          trapName: "Nara Reversal",
          whyTempting: "Abhidharmakośa (Kusha) was indeed studied in Nara.",
          refutation: "Saichō championed the Lotus Sūtra as the supreme Ekayāna scripture above Abhidharma.",
        },
        3: {
          trapName: "Kūkai Confusion",
          whyTempting: "Kūkai received full esoteric transmission in Chang’an from Huiguo.",
          refutation: "Saichō did not require all Tendai monks to travel to Chang’an; he sought domestic institutional autonomy on Hiei.",
        },
      },
    },
    {
      id: "jmk-q003",
      number: 3,
      tier: "Intermediate",
      subfield: "nara-heian-scholasticism",
      topic: "Saichō vs. Tokuitsu Debate",
      sourceAnchor: "Saichō, Shugo kokkaishō (T2362)",
      stem: "What was the core philosophical issue dividing Tendai’s Saichō and the Hossō scholar-monk Tokuitsu?",
      options: [
        "Whether Amida Buddha resides in the Western Pure Land or inside the human heart",
        "Whether Kūkai’s Taizōkai Mandala is superior to the Kongōkai Mandala",
        "Whether all sentient beings universally possess the capacity for Buddhahood (Ekayāna) or some are permanently excluded by fixed lineages (pañcagotra / icchantika)",
        "Whether Japanese emperors descend from Amaterasu or Mahāvairocana",
      ],
      correctIndex: 2,
      correctExplanation: "Tokuitsu defended classical Hossō/Yogācāra doctrine of five fixed spiritual lineages (pañcagotra), including icchantikas lacking pure Buddha-seeds; Saichō countered with the Lotus Sūtra’s Ekayāna teaching that all beings universally attain Buddhahood.",
      teachingTakeaway: "The Saichō–Tokuitsu debate is Japan’s foundational clash between Yogācāra stratified realism and Lotus Ekayāna universalism.",
      distractorAnalysis: {
        0: {
          trapName: "Pure Land Anachronism",
          whyTempting: "Later Japanese debates often centered on Pure Land literalism vs. immanence.",
          refutation: "The early ninth-century Saichō–Tokuitsu polemic centered on gotra, Buddha-nature, and scriptural hierarchy.",
        },
        1: {
          trapName: "Shingon Misattribution",
          whyTempting: "Saichō and Kūkai did interact and later diverged over esoteric transmission.",
          refutation: "Tokuitsu was a Hossō master stationed in eastern Japan (Aizu), not debating Shingon dual mandalas.",
        },
        3: {
          trapName: "Shinbutsu-Shūgō Projection",
          whyTempting: "Honji suijaku later linked Shinto kami and Buddhas.",
          refutation: "That ideological synthesis developed later; the Saichō–Tokuitsu conflict was strictly Mahāyāna soteriology.",
        },
      },
    },
    {
      id: "jmk-q004",
      number: 4,
      tier: "Basic",
      subfield: "kukai-shingon",
      topic: "Exoteric vs. Esoteric Distinction",
      sourceAnchor: "Kūkai, Benkenmitsu nikyōron (T2427)",
      stem: "According to Kūkai’s Benkenmitsu nikyōron, what fundamentally distinguishes esoteric Shingon (mikkyō) from all exoteric Buddhist schools (kengyō)?",
      options: [
        "Exoteric schools rely on Sanskrit, whereas esoteric Shingon uses only classical Japanese",
        "Exoteric teachings are accommodated discourses of Nirmāṇakāya/Saṃbhogakāya, whereas esoteric teaching is the direct preaching of the Dharmakāya (hosshin seppō)",
        "Exoteric schools teach meditation, whereas Shingon rejects meditation entirely",
        "Exoteric schools teach non-self, whereas Shingon teaches an eternal ātman",
      ],
      correctIndex: 1,
      correctExplanation: "Kūkai argued that exoteric schools (even advanced ones like Huayan and Tiantai) regard the Dharmakāya as silent and attribute scriptures to accommodated Buddha-bodies, whereas Shingon alone recognizes that the Dharmakāya Mahāvairocana actively preaches reality itself.",
      teachingTakeaway: "Hosshin seppō—who preaches the Dharma—is Kūkai’s razor dividing mikkyō from kengyō.",
      distractorAnalysis: {
        0: {
          trapName: "Linguistic Inversion",
          whyTempting: "Kūkai composed important works in Japan and popularized kana lore.",
          refutation: "Shingon mantras and Siddhaṃ (bonji) script rely heavily on Sanskrit seed-syllables.",
        },
        2: {
          trapName: "Anti-Contemplative Caricature",
          whyTempting: "Ritualistic stereotypes often pit ritual against meditation.",
          refutation: "Mental contemplation (samādhi / ajikan) is one of the essential Three Mysteries (sanmitsu).",
        },
        3: {
          trapName: "Ātman Essentialism",
          whyTempting: "Mahāvairocana sounds cosmic and eternal like Brahman.",
          refutation: "Kūkai grounds Mahāvairocana in dependent co-arising of the Six Great Elements, explicitly denying an unchanging eternal ātman.",
        },
      },
    },
    {
      id: "jmk-q005",
      number: 5,
      tier: "Intermediate",
      subfield: "kukai-shingon",
      topic: "Sokushin Jōbutsu Mechanism",
      sourceAnchor: "Kūkai, Sokushin jōbutsugi (T2428)",
      stem: "In Kūkai’s Sokushin jōbutsugi, how does the practitioner realize Buddhahood \"in this very body\"?",
      options: [
        "By abandoning the physical body through ascetic starvation so pure spirit escapes",
        "By waiting three incalculable eons while gradually purifying past karmic seeds",
        "By aligning body (mudrā), speech (mantra), and mind (samādhi) with the Dharmakāya’s Three Mysteries through kaji empowerment",
        "By rejecting all ritual forms as dualistic obstructions to empty awareness",
      ],
      correctIndex: 2,
      correctExplanation: "Because the Six Great Elements constitute both the Buddha and the practitioner without barrier, harmonizing one’s body, speech, and mind with the Buddha’s Three Mysteries (sanmitsu kaji) manifests immediate Buddhahood in this very body.",
      teachingTakeaway: "Sanmitsu kaji transforms the physical body into the active locus of awakening rather than a shell to escape.",
      distractorAnalysis: {
        0: {
          trapName: "World-Denying Asceticism",
          whyTempting: "Ascetic traditions often treat the body as a prison.",
          refutation: "Kūkai explicitly affirms that this very flesh-and-blood body composed of the Six Elements is the Dharmakāya.",
        },
        1: {
          trapName: "Exoteric Gradualism",
          whyTempting: "Three-kalpa bodhisattva progression is standard exoteric Mahāyāna doctrine.",
          refutation: "Kūkai contrasts sokushin jōbutsu directly against three-kalpa gradualism.",
        },
        3: {
          trapName: "Iconoclastic Zen Projection",
          whyTempting: "Some Chan rhetoric mocks ritual mudrās and mantras.",
          refutation: "Shingon makes embodied ritual semiotic practice the indispensable catalyst of awakening.",
        },
      },
    },
    {
      id: "jmk-q006",
      number: 6,
      tier: "Advanced",
      subfield: "kukai-shingon",
      topic: "Ten Mind-States Taxonomy",
      sourceAnchor: "Kūkai, Himitsu mandara jūjūshinron (T2425)",
      stem: "In Kūkai’s Himitsu mandara jūjūshinron (Ten Stages of Mind), how are rival non-Buddhist and exoteric Buddhist schools positioned relative to Shingon?",
      options: [
        "They are condemned as demonic heresies completely devoid of any truth",
        "They are treated as completely equal paths that achieve the exact same realization as Shingon",
        "They are arranged in an ascending ten-stage hierarchy (from animal impulse through Confucianism, Abhidharma, Hossō, Sanron, Tendai, and Kegon) culminating in the Esoteric Mind",
        "Only Kegon and Pure Land are included; Indian schools like Abhidharma are omitted",
      ],
      correctIndex: 2,
      correctExplanation: "Kūkai’s Jūjūshinron adapts panjiao taxonomy into an ascending psychology of mind-states—ranging from goatish instinct (1) and Confucian morality (2) up through Hīnayāna (4–5), Hossō (6), Sanron (7), Tendai (8), Kegon (9), and finally the Secret Adorned Mind of Shingon (10).",
      teachingTakeaway: "Kūkai’s taxonomy is inclusivist-hierarchical: earlier systems are valid partial truths subsumed into Shingon.",
      distractorAnalysis: {
        0: {
          trapName: "Exclusivist Polemic",
          whyTempting: "Religious polemics often dismiss rivals outright.",
          refutation: "Kūkai values Confucianism, Daoism, and exoteric schools as legitimate developmental stages.",
        },
        1: {
          trapName: "Flat Relativism",
          whyTempting: "Modern pluralism tends to flatten hierarchies.",
          refutation: "Kūkai sharply ranks Shingon at stage 10 above Tendai (8) and Kegon (9), insisting only mikkyō grasps the ultimate directly.",
        },
        3: {
          trapName: "Historical Omission",
          whyTempting: "Students may remember Kegon at stage 9 and forget earlier stages.",
          refutation: "Stages 4–7 explicitly analyze Pratyekabuddha, Śrāvaka, Yogācāra (Hossō), and Madhyamaka (Sanron) mindsets.",
        },
      },
    },
    {
      id: "jmk-q007",
      number: 7,
      tier: "Intermediate",
      subfield: "hongaku-paradigm",
      topic: "Hongaku vs. Shikaku",
      sourceAnchor: "Kankō ruijū; Tendai Hongakuron",
      stem: "In medieval Tendai hongaku thought, how is the relation between original enlightenment (hongaku) and acquired enlightenment (shikaku) ultimately reinterpreted?",
      options: [
        "Acquired awakening (shikaku) is revealed to be non-dual with original enlightenment (hongaku), such that even ordinary deluded phenomena are already ultimate reality",
        "Shikaku is the only real enlightenment; hongaku is merely a poetic metaphor",
        "Hongaku belongs exclusively to the Buddha in heaven, while humans can only strive for shikaku",
        "Hongaku requires fifty-two sequential bodhisattva stages before it becomes active",
      ],
      correctIndex: 0,
      correctExplanation: "Radicalized medieval Tendai hongaku texts dissolve the linear gap between practice and goal, arguing that shikaku does not manufacture a new enlightenment; rather, phenomena as they already appear (shihō jissō) embody original enlightenment.",
      teachingTakeaway: "Medieval hongaku collapses \"goal\" into \"ground,\" making ordinary phenomena the direct site of ultimate truth.",
      distractorAnalysis: {
        1: {
          trapName: "Gradualist Inversion",
          whyTempting: "Standard path narratives treat awakening as solely acquired.",
          refutation: "Hongaku literature explicitly subordinates linear acquisition to innate awakening.",
        },
        2: {
          trapName: "Theistic Dualism",
          whyTempting: "Reads hongaku like transcendent divine grace.",
          refutation: "Hongaku is radical immanence within all sentient and insentient things, not a distant heaven.",
        },
        3: {
          trapName: "Fifty-Two Stage Confusion",
          whyTempting: "Classical Tiantai/Avataṃsaka textbooks detail fifty-two bodhisattva stages.",
          refutation: "Medieval hongaku explicitly bypassed fifty-two-stage gradualism, provoking Dōgen’s and Nichiren’s differing responses.",
        },
      },
    },
    {
      id: "jmk-q008",
      number: 8,
      tier: "Advanced",
      subfield: "hongaku-paradigm",
      topic: "Sōmoku Jōbutsu & Ethics Paradox",
      sourceAnchor: "Annen, Shingonshū kyōjigi; Medieval Tendai Kuden",
      stem: "What philosophical and ethical crisis emerged out of radical medieval hongaku claims such as sōmoku jōbutsu (\"grasses and trees attain Buddhahood\") and \"afflictions just as they are are awakening\"?",
      options: [
        "If every being and every passion is already enlightened, deliberate moral discipline, precept-keeping, and meditative effort risk appearing superfluous or even dualistic",
        "It banned all poetry and landscape painting as idolatrous",
        "It forced monks to abandon Mount Hiei and convert to Confucianism",
        "It claimed only plants—not human beings—possess Buddha-nature",
      ],
      correctIndex: 0,
      correctExplanation: "If ordinary greed, anger, and ignorance are already expressions of original enlightenment, practitioners may conclude that moral transformation and ethical effort are unnecessary—precisely the antinomian peril later targeted by Kamakura reformers and Critical Buddhism.",
      teachingTakeaway: "Hongaku’s ontological beauty (\"grasses are Buddha\") carries an ethical shadow (\"why repent or reform?\").",
      distractorAnalysis: {
        1: {
          trapName: "Aesthetic Reversal",
          whyTempting: "Puritanical movements sometimes suppress art.",
          refutation: "Actually, hongaku inspired medieval waka poetry and Noh aesthetics by sacralizing nature and art (kadan as Dharma).",
        },
        2: {
          trapName: "Institutional Fabrication",
          whyTempting: "Some Edo intellectuals later moved toward Neo-Confucianism.",
          refutation: "Hongaku flourished inside Mount Hiei Tendai monasteries throughout the medieval period.",
        },
        3: {
          trapName: "Scope Misreading",
          whyTempting: "Focusing narrowly on the phrase sōmoku (grasses and trees).",
          refutation: "Sōmoku jōbutsu expanded Buddha-nature BEYOND humans to include insentient nature; it never excluded humans.",
        },
      },
    },
    {
      id: "jmk-q009",
      number: 9,
      tier: "Basic",
      subfield: "kamakura-reformation",
      topic: "Mappō & Hōnen’s Choice",
      sourceAnchor: "Hōnen, Senchakushū (T2608)",
      stem: "Why did Hōnen argue in the Senchakushū that practitioners in his era must rely exclusively on the vocal nenbutsu (senju nenbutsu)?",
      options: [
        "Because he believed the Lotus Sūtra had been lost and only the Shorter Sukhāvatīvyūha survived",
        "Because Mount Hiei banned meditative practice in 1175",
        "Because humanity had entered Mappō (the Final Age of Dharma Decline), rendering complex Path of Sages (shōdōmon) practices unworkable while Amida’s 18th Vow selected the accessible Name",
        "Because reciting Amida’s name generates superior worldly wealth and political stability",
      ],
      correctIndex: 2,
      correctExplanation: "Following Daochuo and Shandao, Hōnen diagnosed his age as Mappō—where capacity for self-powered monastic mastery had collapsed—and argued that Amida’s 18th Vow deliberately selected (senchaku) vocal recitation as universally efficacious.",
      teachingTakeaway: "Mappō shifts soteriology from elite heroic virtue to egalitarian rescue via the Primal Vow.",
      distractorAnalysis: {
        0: {
          trapName: "Textual Fabrication",
          whyTempting: "Mappō prophecies speak of Dharma vanishing.",
          refutation: "The Lotus Sūtra was fully intact and revered at Mt. Hiei; Hōnen’s issue was human capacity, not missing manuscripts.",
        },
        1: {
          trapName: "Historical Error",
          whyTempting: "Hōnen left Mt. Hiei in 1175 after reading Shandao.",
          refutation: "Hiei did not ban meditation; Hōnen departed voluntarily out of conviction that shōdōmon paths failed in Mappō.",
        },
        3: {
          trapName: "This-Worldly Reduction",
          whyTempting: "Folk religion often seeks material blessings (genze riyaku).",
          refutation: "Hōnen oriented nenbutsu squarely toward birth in Amida’s Pure Land (ōjō) and ultimate liberation.",
        },
      },
    },
    {
      id: "jmk-q010",
      number: 10,
      tier: "Advanced",
      subfield: "kamakura-reformation",
      topic: "Shinran on Shinjin vs. Vocal Quantity",
      sourceAnchor: "Shinran, Kyōgyōshinshū (T2646)",
      stem: "How did Shinran radically reinterpret Hōnen’s exclusive nenbutsu in the Kyōgyōshinshū?",
      options: [
        "He identified shinjin (entrusting heart-mind)—given directly by Amida via ekō—as the true cause of birth, making vocal nenbutsu an expression of gratitude rather than a human technique to earn rebirth",
        "He required practitioners to recite the nenbutsu at least 70,000 times per day to qualify for birth",
        "He returned to Mount Hiei to combine nenbutsu with Shingon fire rituals (goma)",
        "He denied the existence of Amida Buddha and redefined Pure Land as a purely political utopia",
      ],
      correctIndex: 0,
      correctExplanation: "Seeing disciples turn Hōnen’s oral recitation into quantitative self-effort, Shinran relocated the causal root into shinjin—Amida’s own mind transferred (ekō) to the believer—so that reciting the Name becomes grateful response (hōon) rather than instrumental merit.",
      teachingTakeaway: "In Shinran, even faith is Other-Power: shinjin is not something you muster, it is Amida awakening within you.",
      distractorAnalysis: {
        1: {
          trapName: "Quantitative Self-Power Trap",
          whyTempting: "Some of Hōnen’s followers practiced massive daily recitation counts (e.g., 60,000–70,000).",
          refutation: "Shinran explicitly rejected reliance on numerical counts (ichinen vs. tanen debates) as covert jiriki.",
        },
        2: {
          trapName: "Syncretic Reversal",
          whyTempting: "Earlier Tendai figures like Kakuban blended Shingon and Pure Land.",
          refutation: "Shinran maintained strict Pure Land orthodoxy (senju) while critiquing mixed practices (zōgyō).",
        },
        3: {
          trapName: "Modern Secular Projection",
          whyTempting: "Twentieth-century demythologizers sometimes reduce Pure Land to social metaphor.",
          refutation: "Shinran treated Amida’s Vow and Dharmakāya-as-compassion with total soteriological seriousness.",
        },
      },
    },
    {
      id: "jmk-q011",
      number: 11,
      tier: "Intermediate",
      subfield: "kamakura-reformation",
      topic: "Akunin Shōki in Tannishō",
      sourceAnchor: "Yuien, Tannishō §3 (T2661)",
      stem: "What is the precise meaning of Shinran’s famous paradox in Tannishō §3: \"Even a good person attains birth in the Pure Land—how much more so the evil person (akunin shōki)\"?",
      options: [
        "Because those who rely on their own moral goodness trust in jiriki, whereas those acutely aware of their karmic helplessness have no merit to cling to and surrender fully to Amida’s tariki",
        "Amida prefers violent criminals and rewards deliberate wrongdoing with higher ranks in paradise",
        "Moral precepts should be broken intentionally in order to accelerate enlightenment",
        "Only ordained monks count as \"good persons,\" while all laypeople are condemned",
      ],
      correctIndex: 0,
      correctExplanation: "Amida’s Primal Vow was forged for beings incapable of saving themselves; the \"good person\" is tempted to trust personal virtue (jiriki), while the \"evil person\" (akunin) who recognizes their own moral incapacity relies purely on tariki.",
      teachingTakeaway: "Akunin shōki diagnoses the spiritual trap of moral pride, never licensing unethical behavior.",
      distractorAnalysis: {
        1: {
          trapName: "Zōaku Muge Heresy",
          whyTempting: "Taken out of context, the slogan sounds like celebrating evil.",
          refutation: "Tannishō §13 explicitly condemns \"unhindered evil\" (zōaku muge) as perverse self-power calculation.",
        },
        2: {
          trapName: "Antinomian License",
          whyTempting: "Echoes crude readings of Tantric or hongaku transgression.",
          refutation: "Shinran insisted that taking poison because an antidote exists is spiritual stupidity, not shinjin.",
        },
        3: {
          trapName: "Monastic–Lay Binary",
          whyTempting: "Shinran called himself \"neither monk nor layman\" (hisō hizoku).",
          refutation: "Bonbu (foolish/passionate being) applies universally to monks and laypeople alike.",
        },
      },
    },
    {
      id: "jmk-q012",
      number: 12,
      tier: "Intermediate",
      subfield: "kamakura-reformation",
      topic: "Nichiren’s Risshō Ankokuron & Daimoku",
      sourceAnchor: "Nichiren, Risshō Ankokuron (T2688); Kanjin no honzon shō (T2692)",
      stem: "How did Nichiren diagnose Japan’s thirteenth-century famines, earthquakes, and impending Mongol threat in Risshō Ankokuron (1260)?",
      options: [
        "As purely mechanical meteorological events unrelated to religious practice",
        "As punishment from Amida Buddha for insufficient vocal nenbutsu chanting",
        "As cosmic and social consequences of the nation’s slander of the Lotus Sūtra through reliance on Hōnen’s Pure Land and other provisional teachings",
        "As proof that the Lotus Sūtra had already lost all efficacy in Mappō",
      ],
      correctIndex: 2,
      correctExplanation: "Nichiren argued that abandoning the supreme Lotus Sūtra for provisional teachings (especially Hōnen’s exclusive nenbutsu) caused protective deities to withdraw, unleashing natural calamities and foreign invasion—resolvable only by establishing the Lotus Dharma (daimoku) nationwide.",
      teachingTakeaway: "For Nichiren, right Dharma and socio-political peace are causally inseparable (risshō ankoku).",
      distractorAnalysis: {
        0: {
          trapName: "Secular Naturalism",
          whyTempting: "Modern readers separate geology from theology.",
          refutation: "Medieval East Asian Buddhism (following Sūtra of Golden Light and Benevolent Kings Sūtra) tied cosmic order directly to Dharma fidelity.",
        },
        1: {
          trapName: "Pure Land Inversion",
          whyTempting: "Hōnen was hugely popular at the time.",
          refutation: "Nichiren famously attacked Hōnen’s Senchakushū in his \"Four Dictums\" (Shika kakugen), calling nenbutsu a path to Avīci hell.",
        },
        3: {
          trapName: "Mappō Slander Reversal",
          whyTempting: "Pure Land teachers claimed the Lotus was too difficult in Mappō.",
          refutation: "Nichiren insisted the Lotus Sūtra—distilled into the five-character daimoku (Namu Myōhō Renge Kyō)—was uniquely made FOR Mappō.",
        },
      },
    },
    {
      id: "jmk-q013",
      number: 13,
      tier: "Intermediate",
      subfield: "nishida-basho",
      topic: "Nishida’s Pure Experience",
      sourceAnchor: "Nishida Kitarō, Zen no kenkyū (1911), Ch. 1",
      stem: "What does Nishida Kitarō mean by \"Pure Experience\" (junsui keiken) at the outset of An Inquiry into the Good (1911)?",
      options: [
        "Immediate concrete awareness prior to the reflective bifurcation into experiencing subject and experienced object",
        "Sense-data received passively by an isolated Cartesian mind before conceptual synthesis",
        "A mystical trance state accessible only after twenty years of monastic zazen",
        "Empirical laboratory data verified strictly by mathematical physics",
      ],
      correctIndex: 0,
      correctExplanation: "Drawing on William James and Zen non-duality, Nishida defines Pure Experience as the direct moment of consciousness (such as hearing a sound or seeing a color before judging \"I see red\") prior to any split between subject and object.",
      teachingTakeaway: "Subject and object are secondary abstractions carved out of an initially unified Pure Experience.",
      distractorAnalysis: {
        1: {
          trapName: "Lockean Sense-Data Trap",
          whyTempting: "British empiricism also talks about \"immediate experience.\"",
          refutation: "Locke presupposes an inner mind receiving outer impressions; Nishida insists Pure Experience precedes both \"inner subject\" and \"outer object.\"",
        },
        2: {
          trapName: "Esoteric Elitism",
          whyTempting: "Nishida practiced zazen intensely in his youth.",
          refutation: "Nishida stresses that Pure Experience occurs in everyday perception, artistic creation, and musical performance—not only in rare trances.",
        },
        3: {
          trapName: "Positivist Reduction",
          whyTempting: "The adjective \"pure\" can sound like sterile scientific objectivity.",
          refutation: "Scientific objectivity presupposes the very subject–object split that Pure Experience undercuts.",
        },
      },
    },
    {
      id: "jmk-q014",
      number: 14,
      tier: "Advanced",
      subfield: "nishida-basho",
      topic: "Logic of Basho vs. Aristotle",
      sourceAnchor: "Nishida, Basho (1926)",
      stem: "How does Nishida’s \"Logic of Basho\" (place/topos) invert classical Aristotelian logic?",
      options: [
        "It replaces deductive syllogisms with pure mathematical probability theory",
        "Whereas Aristotle grounds reality in the grammatical subject (hypokeimenon/substance) that cannot become a predicate, Nishida grounds reality in the enveloping predicate-place (basho) that cannot become a grammatical subject",
        "It restores Platonic Forms as transcendent objects floating above space and time",
        "It denies that predicates ever have any logical or ontological relevance",
      ],
      correctIndex: 1,
      correctExplanation: "Aristotle defined primary substance as that which is always a subject and never predicated of anything else (hypokeimenon). Nishida flipped the axis: true concrete reality is the ever-wider predicate-field (ultimately the basho of Absolute Nothingness) within which subjects appear.",
      teachingTakeaway: "Aristotle = Logic of the Subject (Substance); Nishida = Logic of the Predicate (Place/Field).",
      distractorAnalysis: {
        0: {
          trapName: "Analytic Mischaracterization",
          whyTempting: "Logic often evokes formal symbolic calculus.",
          refutation: "Nishida develops a transcendental-phenomenological ontology of judgment, not probability theory.",
        },
        2: {
          trapName: "Platonic Realism Trap",
          whyTempting: "Prioritizing predicates/universals sounds Platonic.",
          refutation: "Platonic Forms are still reified objects of thought; Nishida’s basho of Absolute Nothingness is non-objectifiable openness.",
        },
        3: {
          trapName: "Grammatical Reversal",
          whyTempting: "Misreading which term Nishida elevates.",
          refutation: "Nishida elevates the enveloping predicate-horizon, not the bare substance-subject.",
        },
      },
    },
    {
      id: "jmk-q015",
      number: 15,
      tier: "Expert",
      subfield: "nishida-basho",
      topic: "Relative vs. Absolute Nothingness",
      sourceAnchor: "Nishida, Bashoteki ronri to shūkyōteki sekaikan (1945)",
      stem: "In Nishida’s mature philosophy, why does he insist on distinguishing \"Absolute Nothingness\" (zettai mu) from \"Relative Nothingness\" (sōtai mu)?",
      options: [
        "Relative nothingness is merely the conceptual negation or absence of being (still standing dualistically opposed to being), whereas Absolute Nothingness transcends the being/non-being opposition by self-negating into concrete historical reality",
        "Relative nothingness applies only to mental states, while Absolute Nothingness refers to empty outer space",
        "Absolute Nothingness means total ontological annihilation where no finite individuals can exist",
        "Relative nothingness is Buddhist śūnyatā, while Absolute Nothingness is Kant’s noumenal thing-in-itself",
      ],
      correctIndex: 0,
      correctExplanation: "If nothingness is merely \"not-being,\" it remains relative to being—just another concept on the same plane. Zettai Mu transcends both being and relative non-being by emptying itself so completely that concrete things appear in their mutual determination.",
      teachingTakeaway: "Relative nothingness opposes being; Absolute Nothingness is the dynamic openness allowing both being and negation.",
      distractorAnalysis: {
        1: {
          trapName: "Physical Vacuum Error",
          whyTempting: "Space is often used as a metaphor for emptiness.",
          refutation: "Physical empty space is still an objectifiable container (relative nothingness), not zettai mu.",
        },
        2: {
          trapName: "Nihilistic Misreading",
          whyTempting: "\"Absolute Nothingness\" sounds like total destruction.",
          refutation: "For Nishida, zettai mu is the productive matrix of concrete individuality, never mere annihilation.",
        },
        3: {
          trapName: "Kantian Conflation",
          whyTempting: "Both Kyoto thinkers and Kant speak of limits to objectifying cognition.",
          refutation: "Kant’s Ding an sich remains an unknowable posited entity; Nishida critiques Kant precisely for retaining a subject–object residue.",
        },
      },
    },
    {
      id: "jmk-q016",
      number: 16,
      tier: "Advanced",
      subfield: "tanabe-metanoetics",
      topic: "Tanabe’s Critique of Nishida",
      sourceAnchor: "Tanabe Hajime, Zangedō toshite no tetsugaku (1946)",
      stem: "What was Tanabe Hajime’s sharpest philosophical critique of Nishida Kitarō’s Logic of Basho?",
      options: [
        "That Nishida failed to read any German Idealist philosophers",
        "That Nishida’s contemplative \"self-awareness\" and \"acting intuition\" collapsed historical conflict and ethical mediation into Plotinian-style aesthetic intuitionism",
        "That Nishida relied too heavily on Shinran’s Pure Land soteriology",
        "That Nishida rejected Mahāyāna Buddhism in favor of British empiricism",
      ],
      correctIndex: 1,
      correctExplanation: "Tanabe charged that Nishida’s basho functioned like a static Plotinian One intuited directly by the philosopher’s gaze, bypassing concrete historical negativity, socio-political struggle (the Specific), and the moral shattering of self-power.",
      teachingTakeaway: "Tanabe opposed Nishida’s contemplative \"seeing\" with dialectical \"mediation\" and repentance.",
      distractorAnalysis: {
        0: {
          trapName: "Biographical Falsehood",
          whyTempting: "One might guess a cultural divide.",
          refutation: "Nishida engaged deeply with Kant, Fichte, Hegel, and Husserl throughout his career.",
        },
        2: {
          trapName: "Thinker Reversal",
          whyTempting: "Both Nishida (in 1945) and Tanabe engaged Shinran.",
          refutation: "It was Tanabe who explicitly placed Shinran’s tariki at the center of Philosophy as Metanoetics to critique Nishida’s Zen-inflected intuitionism.",
        },
        3: {
          trapName: "Zen no kenkyū Misreading",
          whyTempting: "Nishida cited William James in 1911.",
          refutation: "Nishida’s mature philosophy is profoundly rooted in Mahāyāna soku-hi and Zen, not British empiricism.",
        },
      },
    },
    {
      id: "jmk-q017",
      number: 17,
      tier: "Intermediate",
      subfield: "tanabe-metanoetics",
      topic: "Philosophy as Metanoetics (Zangedō)",
      sourceAnchor: "Tanabe, Zangedō toshite no tetsugaku (1946)",
      stem: "What does Tanabe Hajime mean by calling Metanoetics (zangedō) \"a philosophy that is not a philosophy\"?",
      options: [
        "It arises only when autonomous philosophical reason (jiriki) confronts its own antinomies and wartime guilt, surrenders in repentance (zange), and is reborn as reason mediated by Other-Power (tariki)",
        "It abandons rational argument entirely and replaces it with silent ritual chanting",
        "It proves that philosophy is strictly a branch of empirical sociology",
        "It rejects all Buddhist and Christian concepts in order to return to Aristotelian realism",
      ],
      correctIndex: 0,
      correctExplanation: "For Tanabe, conventional philosophy rests on sovereign self-powered reason (jiriki); when reason breaks down honestly before antinomies and historical complicity, that self-shattering (zange) opens reason to tariki transformation—yielding a post-autonomous, mediated philosophy.",
      teachingTakeaway: "Metanoetics is not anti-philosophy; it is philosophy resurrected after the death of intellectual pride.",
      distractorAnalysis: {
        1: {
          trapName: "Fideist Caricature",
          whyTempting: "Repentance sounds religious rather than philosophical.",
          refutation: "Tanabe keeps rigorous Hegelian-Kantian dialectic alive inside zangedō rather than retreating into anti-intellectual piety.",
        },
        2: {
          trapName: "Disciplinary Reduction",
          whyTempting: "Tanabe’s Logic of the Specific treats society and nation.",
          refutation: "Metanoetics is an ontological and existential-dialectical critique of reason, not empirical sociology.",
        },
        3: {
          trapName: "Aristotelian Inversion",
          whyTempting: "Aristotle appears in Kyoto School discussions.",
          refutation: "Tanabe explicitly integrates Shinran’s Pure Land tariki and Christian grace motifs, moving away from substance realism.",
        },
      },
    },
    {
      id: "jmk-q018",
      number: 18,
      tier: "Advanced",
      subfield: "nishitani-kyoto-dialogue",
      topic: "Nishitani: Nihility vs. Śūnyatā",
      sourceAnchor: "Nishitani Keiji, Shūkyō to wa nanika (1961), Ch. 3–4",
      stem: "In Religion and Nothingness, how does Nishitani Keiji differentiate modern Western \"nihility\" (kūmu) from the Buddhist standpoint of Śūnyatā (kū)?",
      options: [
        "Nihility is an ancient Indian heresy, whereas Śūnyatā was invented by Heidegger",
        "Nihility affirms absolute moral values, whereas Śūnyatā denies all ethics",
        "Nihility remains a relative abyss viewed from outside by a clinging ego (still tethered to being as its negation), whereas Śūnyatā is realized only when the ego itself dies through the Great Doubt, turning emptiness into the true home-ground of ordinary things",
        "They are completely synonymous translations of the exact same concept",
      ],
      correctIndex: 2,
      correctExplanation: "Nishitani argues that Nietzsche and Sartre stand on the threshold of nihility (kūmu)—where meaning collapses into an abyss opposing the ego—but fail to overcome nihilism because the standpoint of nihility itself has not been emptied into Śūnyatā.",
      teachingTakeaway: "Nihility is still an \"objectified abyss\" staring back at the ego; Śūnyatā empties the abyss-maker too.",
      distractorAnalysis: {
        0: {
          trapName: "Historical Reversal",
          whyTempting: "Nishitani studied with Heidegger in Freiburg.",
          refutation: "Śūnyatā is classical Mahāyāna Buddhism; Nishitani uses it to diagnose and surpass modern European nihilism.",
        },
        1: {
          trapName: "Nietzsche Inversion",
          whyTempting: "Nihilism involves the collapse of traditional values.",
          refutation: "Nihility represents value-collapse, whereas Nishitani argues Śūnyatā restores genuine relational ethics and compassion.",
        },
        3: {
          trapName: "Synonymous Flattening",
          whyTempting: "Both words translate as \"nothingness/emptiness\" in casual English.",
          refutation: "The central thesis of Religion and Nothingness is precisely that Śūnyatā overcomes nihility/nihilism rather than being identical to it.",
        },
      },
    },
    {
      id: "jmk-q019",
      number: 19,
      tier: "Expert",
      subfield: "nishitani-kyoto-dialogue",
      topic: "Critical Buddhism Critique",
      sourceAnchor: "Matsumoto Shirō, Engi to kū (1989); Hakamaya Noriaki, Hihan Bukkyō (1990)",
      stem: "Why do Critical Buddhism (Hihan Bukkyō) scholars Hakamaya Noriaki and Matsumoto Shirō reject hongaku thought, Tathāgatagarbha, and Kyoto School Absolute Nothingness?",
      options: [
        "Because they diagnose them as non-Buddhist \"locus-monism\" (dhātu-vāda)—positing an underlying generative ground that undermines causal dependent origination (pratītyasamutpāda) and critical ethical judgment",
        "Because they prefer Shingon ritual magic over philosophical analysis",
        "Because those traditions originated in Japan rather than Sri Lanka",
        "Because they want to replace all Mahāyāna sūtras with Nishida’s Zen no kenkyū",
      ],
      correctIndex: 0,
      correctExplanation: "Matsumoto coined \"dhātu-vāda\" for ontologies positing a single foundational locus (dhātu) from which phenomena emanate; Hakamaya and Matsumoto argue that hongaku and Nishida’s basho smuggle in this essentialist ground, violating anātman and pratītyasamutpāda while encouraging uncritical acceptance of social injustice.",
      teachingTakeaway: "Critical Buddhism is an internal Japanese Mahāyāna revolt accusing hongaku and Kyoto philosophy of disguised substantialism.",
      distractorAnalysis: {
        1: {
          trapName: "Ritual Misattribution",
          whyTempting: "Both scholars are Sōtō Zen priests/scholars.",
          refutation: "They strongly favor critical rationalism and early/late Dōgen’s anti-hongaku moments over esoteric ritualism.",
        },
        2: {
          trapName: "Geographic Reduction",
          whyTempting: "They critique Chinese-Japanese syncretisms.",
          refutation: "Their critique is doctrinal and ethical (anti-dhātu-vāda), targeting Indian Tathāgatagarbha texts just as fiercely as Japanese hongaku.",
        },
        3: {
          trapName: "Target Reversal",
          whyTempting: "Both Hihan Bukkyō and Kyoto School discuss Nishida.",
          refutation: "Hakamaya and Matsumoto sharply critique Nishida and Nishitani as heirs of uncritical hongaku/topical philosophy.",
        },
      },
    },
    {
      id: "jmk-q020",
      number: 20,
      tier: "Basic",
      subfield: "kukai-shingon",
      topic: "Six Great Elements (Rokudai)",
      sourceAnchor: "Kūkai, Sokushin jōbutsugi (T2428)",
      stem: "Which sixth element does Kūkai include alongside earth, water, fire, wind, and space in his doctrine of the Six Great Elements (rokudai) constituting both Buddha and sentient beings?",
      options: [
        "Ātman (eternal self)",
        "Prakṛti (primordial matter)",
        "Consciousness / Mind (shiki / vijñāna)",
        "Śraddhā (devotional faith)",
      ],
      correctIndex: 2,
      correctExplanation: "In Shingon ontology, the Six Great Elements (rokudai) are earth, water, fire, wind, space, and consciousness (shiki)—bridging materiality and mind inside the single non-dual body of Dharmakāya Mahāvairocana.",
      teachingTakeaway: "By making consciousness the sixth Great Element, Kūkai prevents both dualistic idealism and dead materialism.",
      distractorAnalysis: {
        0: {
          trapName: "Upaniṣadic Intrusion",
          whyTempting: "Vedānta adds an eternal witness to physical elements.",
          refutation: "Buddhism rejects an eternal substantial ātman; Shingon’s sixth element is interdependent vijñāna/shiki.",
        },
        1: {
          trapName: "Sāṃkhya Confusion",
          whyTempting: "Sāṃkhya lists elements evolving from prakṛti.",
          refutation: "Rokudai is explicitly Buddhist and non-dual with Dharmakāya, not Sāṃkhya prakṛti-puruṣa dualism.",
        },
        3: {
          trapName: "Pure Land Blending",
          whyTempting: "Faith (shinjin) is central in Kamakura Buddhism.",
          refutation: "Shingon’s elemental taxonomy is cosmological-epistemological (consciousness), not devotional faith.",
        },
      },
    },
    {
      id: "jmk-q021",
      number: 21,
      tier: "Intermediate",
      subfield: "kamakura-reformation",
      topic: "Jinen Hōni in Shinran",
      sourceAnchor: "Shinran, Mattōshō Letter 5",
      stem: "In Shinran’s late letters (Mattōshō), what does the concept of jinen hōni (\"naturalness / being made to become so\") signify?",
      options: [
        "A soteriological spontaneity in which salvation unfolds entirely by Amida’s Vow without the practitioner’s egoic contrivance or calculation (hakarai)",
        "Worshipping mountains and rivers as Shinto kami without reference to Amida",
        "Allowing one’s biological instincts to dominate without remorse",
        "Achieving immortality by eating wild herbs in monastic seclusion",
      ],
      correctIndex: 0,
      correctExplanation: "Shinran defines ji (\"of itself\") and nen (\"made to become so\") as the working of the Primal Vow where the practitioner ceases calculating good/evil merit (hakarai), letting Dharmakāya-as-compassion bring one naturally to supreme nirvāṇa.",
      teachingTakeaway: "Jinen hōni is non-calculation before Amida’s Vow, not romantic nature-mysticism.",
      distractorAnalysis: {
        1: {
          trapName: "Shinto Nature Projection",
          whyTempting: "Modern Japanese uses shizen (same characters as jinen) for physical \"nature.\"",
          refutation: "In Shinran, jinen is strictly a Buddhist soteriological term denoting absence of egoic calculation.",
        },
        2: {
          trapName: "Hedonistic Distortion",
          whyTempting: "\"Acting naturally\" sounds like indulging every impulse.",
          refutation: "Shinran defines jinen as Amida’s Vow making one attain nirvāṇa, not surrender to selfish passions.",
        },
        3: {
          trapName: "Daoist Alchemy Confusion",
          whyTempting: "Daoist ziran sometimes accompanies longevity diets.",
          refutation: "Shinran rejected Daoist/folk longevity practices and astrological taboos.",
        },
      },
    },
    {
      id: "jmk-q022",
      number: 22,
      tier: "Expert",
      subfield: "nishida-basho",
      topic: "Gyaku Taiō (Inverse Correspondence)",
      sourceAnchor: "Nishida, Bashoteki ronri to shūkyōteki sekaikan (1945)",
      stem: "In his 1945 essay \"The Logic of the Place of Nothingness and the Religious Worldview,\" what does Nishida mean by gyaku taiō (\"inverse correspondence\")?",
      options: [
        "A mathematical formula proving reincarnation across infinite universes",
        "The paradoxical relation in which the finite self encounters the Absolute (Buddha/God) precisely at the point of its own deepest self-negation and sinfulness—not through gradual mystical ascent",
        "The correspondence theory of truth in logical positivism",
        "The mirror reflection between Nara and Heian architectural styles",
      ],
      correctIndex: 1,
      correctExplanation: "Drawing explicitly on Shinran’s akunin shōki and Zen death of the ego, Nishida describes gyaku taiō as a relationship of inverse polarity: the finite self touches the Absolute not by climbing higher in self-perfection, but by confronting its own absolute finitude and self-negation.",
      teachingTakeaway: "Inverse correspondence bridges Nishida’s mature Logic of Basho directly with Shinran’s Pure Land paradox.",
      distractorAnalysis: {
        0: {
          trapName: "Scientistic Literalism",
          whyTempting: "\"Correspondence\" appears in mathematical bijections.",
          refutation: "Gyaku taiō is an existential-religious relation between Absolute Nothingness and the finite individual.",
        },
        2: {
          trapName: "Epistemological Misreading",
          whyTempting: "Analytic philosophy features \"correspondence theories of truth.\"",
          refutation: "Nishida’s term describes paradoxical religious encounter (absolute transcendence meeting absolute immanence), not sentence–fact matching.",
        },
        3: {
          trapName: "Art Historical Detour",
          whyTempting: "Pure guesswork on architectural symmetry.",
          refutation: "Completely unrelated to Nishida’s final 1945 philosophical-religious treatise.",
        },
      },
    },
    {
      id: "jmk-q023",
      number: 23,
      tier: "Intermediate",
      subfield: "nara-heian-scholasticism",
      topic: "Taimitsu (Tendai Esotericism)",
      sourceAnchor: "Ennin, Enchin, & Annen (T2396–2397)",
      stem: "How did Tendai esotericism (Taimitsu), developed by figures such as Ennin, Enchin, and Annen, differ from Kūkai’s Tōmitsu (Shingon)?",
      options: [
        "Taimitsu integrated esoteric ritual (mikkyō) as harmonious with the Lotus Sūtra’s One Vehicle (enmitsu itchi), rather than ranking the Lotus below Shingon",
        "Taimitsu rejected all mantras and mudrās as demonic illusions",
        "Taimitsu abandoned Mount Hiei and transferred all authority to Tō-ji",
        "Taimitsu worshipped only Śākyamuni and banned Mahāvairocana",
      ],
      correctIndex: 0,
      correctExplanation: "Where Kūkai ranked Tendai (Lotus) as stage 8 below Shingon’s stage 10, Taimitsu masters (Ennin, Enchin, Annen) argued that the Lotus Sūtra and Esoteric teachings share the exact same ultimate principle (enmitsu itchi), even placing esoteric ritual practice above exoteric theory in praxis.",
      teachingTakeaway: "Tōmitsu subordinates the Lotus to Esotericism; Taimitsu fuses Lotus perfection and Esoteric practice.",
      distractorAnalysis: {
        1: {
          trapName: "Anti-Esoteric Error",
          whyTempting: "Students associate Tendai primarily with Tiantai meditation.",
          refutation: "Heian Tendai became heavily esotericized, rivaling Shingon in courtly mikkyō rituals.",
        },
        2: {
          trapName: "Geographic Inversion",
          whyTempting: "Tō-ji was Kūkai’s central temple in Kyoto.",
          refutation: "Ennin and Annen operated out of Mount Hiei (Enryaku-ji) and Enchin’s lineage at Onjō-ji (Miidera).",
        },
        3: {
          trapName: "Iconographic Fabrication",
          whyTempting: "Lotus Sūtra features Śākyamuni prominently.",
          refutation: "Taimitsu identified the Lotus’s eternal Śākyamuni (honmon) directly with Mahāvairocana.",
        },
      },
    },
    {
      id: "jmk-q024",
      number: 24,
      tier: "Advanced",
      subfield: "tanabe-metanoetics",
      topic: "Logic of the Specific (Shu no Ronri)",
      sourceAnchor: "Tanabe Hajime, Shu no ronri (1934–1940)",
      stem: "In Tanabe Hajime’s \"Logic of the Specific\" (shu no ronri), what role does the \"Specific\" (shu) play between the Universal (rui) and the Individual (ko)?",
      options: [
        "It represents the concrete socio-historical substrate (ethnic community, state, tradition) that mediates between abstract universality and the concrete individual—yet becomes demonic if absolutized without self-negation",
        "It is a biological taxonomy used solely for classifying botanical species",
        "It eliminates the individual completely in favor of pure abstract logic",
        "It refers to the specific mantra assigned to a Shingon initiate at ordination",
      ],
      correctIndex: 0,
      correctExplanation: "Critiquing both abstract cosmopolitan individualism and Nishida’s immediate Absolute–Individual leap, Tanabe introduced the \"Specific\" (historical society/nation) as necessary mediation—a triad whose failure to self-negate during the 1930s–40s led Tanabe himself into wartime nationalism and postwar repentance.",
      teachingTakeaway: "Shu no ronri reveals both the philosophical necessity of social mediation and the political peril of absolutizing the nation-state.",
      distractorAnalysis: {
        1: {
          trapName: "Biological Literalism",
          whyTempting: "Shu translates biological \"species\" as well as logical \"species.\"",
          refutation: "Tanabe employs Hegelian–Aristotelian genus/species/individual (rui–shu–ko) as socio-historical ontology.",
        },
        2: {
          trapName: "Totalitarian Reduction",
          whyTempting: "Critics often accuse Tanabe’s 1930s essays of subordinating individuals to the state.",
          refutation: "Even in Shu no ronri, Tanabe insisted the individual must negate and reform the closed Specific through Absolute Nothingness, though wartime pressures compromised his balance.",
        },
        3: {
          trapName: "Shingon Misattribution",
          whyTempting: "Esoteric initiation assigns specific deities.",
          refutation: "Tanabe’s Logic of the Specific is a 1930s Kyoto School socio-political dialectic.",
        },
      },
    },
    {
      id: "jmk-q025",
      number: 25,
      tier: "Expert",
      subfield: "nishitani-kyoto-dialogue",
      topic: "Circuminsessional Interpenetration",
      sourceAnchor: "Nishitani Keiji, Shūkyō to wa nanika (1961), Ch. 4–5",
      stem: "What does Nishitani Keiji’s technical term \"circuminsessional interpenetration\" (egoteki sōnyū) describe on the field of Śūnyatā?",
      options: [
        "A hierarchical chain of command in which higher Buddhas rule lower souls",
        "A literal physical fusion of all human bodies into one cosmic organism",
        "The non-substantial mutual serving and interpenetration whereby each finite thing is what it is (in its own \"home-ground\" jitai) solely by supporting and emptying itself for all other things",
        "The logical contradiction between Kant’s categories and Hume’s skepticism",
      ],
      correctIndex: 2,
      correctExplanation: "Drawing on Huayan (Kegon) mutual interpenetration (sōsoku sōnyū) and Christian perichōrēsis, Nishitani argues that on the field of Śūnyatā every thing stands at the center as master and simultaneously at the periphery as servant to all others—establishing individuality through radical self-emptying.",
      teachingTakeaway: "On the field of Śūnyatā, uniqueness and interdependence are not opposites: being yourself IS serving everything else.",
      distractorAnalysis: {
        0: {
          trapName: "Authoritarian Hierarchy",
          whyTempting: "Medieval cosmos often used feudal ladders.",
          refutation: "Egoteki sōnyū is radically non-hierarchical: every point is both center and servant.",
        },
        1: {
          trapName: "Monistic Melting",
          whyTempting: "\"Interpenetration\" sounds like boundaries blurring into mush.",
          refutation: "Nishitani emphasizes that precisely on the field of Śūnyatā, fire remains fire and water remains water in their irreducible uniqueness (jitai).",
        },
        3: {
          trapName: "Western Epistemology Shift",
          whyTempting: "Kyoto thinkers often cite Kant.",
          refutation: "Egoteki sōnyū is Nishitani’s constructive ontology of relationality in Ch. 4–5, not a Kant–Hume summary.",
        },
      },
    },
    {
      id: "jmk-q026",
      number: 26,
      tier: "Basic",
      subfield: "nara-heian-scholasticism",
      topic: "Kusha & Jōjitsu Status",
      sourceAnchor: "Gyōnen, Hasshū kōyō (T2604)",
      stem: "How were the Kusha (Abhidharmakośa) and Jōjitsu (Satyasiddhi) traditions classified within Nara-period Japanese Buddhism?",
      options: [
        "As independent Mahāyāna warrior-monk orders",
        "As Hīnayāna foundational study divisions attached to Mahāyāna schools (Hossō and Sanron respectively) without separate monastic ordination lineages",
        "As Shinto purification sects native to Ise Shrine",
        "As secret tantric manuals reserved exclusively for the Emperor",
      ],
      correctIndex: 1,
      correctExplanation: "Neither Kusha nor Jōjitsu existed as an autonomous monastic institution in Nara; Kusha was studied as Abhidharma preparation alongside Hossō, while Jōjitsu was studied alongside Sanron.",
      teachingTakeaway: "Japan received East Asian Hīnayāna treatises strictly as scholarly adjuncts inside a Mahāyāna curriculum.",
      distractorAnalysis: {
        0: {
          trapName: "Sōhei Anachronism",
          whyTempting: "Later Heian/Kamakura temples had armed monks (sōhei).",
          refutation: "Kusha and Jōjitsu were textual Abhidharma traditions, never warrior-monk orders.",
        },
        2: {
          trapName: "Shinto Confusion",
          whyTempting: "Shinbutsu-shūgō blended Shinto and Buddhism later.",
          refutation: "Vasubandhu’s Abhidharmakośa and Harivarman’s Satyasiddhi are Indian Buddhist scholastic treatises.",
        },
        3: {
          trapName: "Esoteric Misreading",
          whyTempting: "Imperial patronage did occur in Nara.",
          refutation: "Abhidharma texts were open scholastic curricula, not secret tantric manuals.",
        },
      },
    },
    {
      id: "jmk-q027",
      number: 27,
      tier: "Intermediate",
      subfield: "kukai-shingon",
      topic: "Two Mandalas (Ryōkai Mandara)",
      sourceAnchor: "Kūkai, Shōrai mokuroku & Sokushin jōbutsugi",
      stem: "In Shingon Buddhism, what do the Womb Realm (Taizōkai) and Diamond Realm (Kongōkai) Mandalas represent together (funi)?",
      options: [
        "The non-dual unity of innate awakened Principle/compassion (ri, Womb) and discriminating Wisdom/knowledge (chi, Diamond) of Mahāvairocana",
        "Good versus evil cosmic forces locked in eternal war",
        "Hīnayāna ethics versus Mahāyāna emptiness",
        "Heaven above versus hell below",
      ],
      correctIndex: 0,
      correctExplanation: "Kūkai taught the non-duality of the Two Realms (ryōbu funi): the Taizōkai (Mahāvairocana Sūtra) expresses innate cosmic principle and compassion (ri), while the Kongōkai (Vajraśekhara Sūtra) expresses unshakable discriminating wisdom (chi).",
      teachingTakeaway: "Shingon pairs Compassion-Principle (Womb) and Wisdom-Knowledge (Diamond) as two faces of one Dharmakāya.",
      distractorAnalysis: {
        1: {
          trapName: "Manichaean Dualism",
          whyTempting: "Pairs of cosmic diagrams often suggest warring opposites.",
          refutation: "Both mandalas depict Mahāvairocana’s unified awakening; they are strictly non-dual (funi).",
        },
        2: {
          trapName: "Yāna Misattribution",
          whyTempting: "Exoteric texts divide Hīnayāna and Mahāyāna.",
          refutation: "Both mandalas are fully esoteric mikkyō systems.",
        },
        3: {
          trapName: "Cosmological Tier Error",
          whyTempting: "Vertical cosmologies separate heaven and hell.",
          refutation: "Both mandalas map the total awakened cosmos from complementary angles of principle and wisdom.",
        },
      },
    },
    {
      id: "jmk-q028",
      number: 28,
      tier: "Advanced",
      subfield: "kukai-shingon",
      topic: "Shōji Jissōgi (Sound, Word, Reality)",
      sourceAnchor: "Kūkai, Shōji jissōgi (T2429)",
      stem: "What philosophical claim about language does Kūkai defend in Shōji jissōgi (\"The Meanings of Sound, Word, and Reality\")?",
      options: [
        "All human and cosmic words are deceptive traps that must be discarded in total silence",
        "Only classical Chinese grammar accurately mirrors reality, whereas Sanskrit is defective",
        "Vibration (sound), semiotic differentiation (word/character), and ultimate reality (jissō) are non-dual—making mantra an intrinsic expression of the cosmos rather than an arbitrary human label",
        "Words acquire meaning strictly through arbitrary social conventions with no ontological grounding",
      ],
      correctIndex: 2,
      correctExplanation: "Countering Madhyamaka/Chan skepticism toward language, Kūkai argues that every collision of the Six Elements produces sound (shō), every sound manifests pattern/sign (ji), and those patterns ARE the Dharmakāya’s self-expression (jissō).",
      teachingTakeaway: "Kūkai constructs a non-dual Buddhist semiotics where cosmic reality itself is linguistic/vibrational.",
      distractorAnalysis: {
        0: {
          trapName: "Chan/Madhyamaka Conflation",
          whyTempting: "Many Buddhist thinkers stress the inadequacy of words.",
          refutation: "Kūkai intentionally overturns exoteric claims that ultimate truth is beyond all signs.",
        },
        1: {
          trapName: "Sinocentric Reversal",
          whyTempting: "Kūkai wrote in literary Chinese.",
          refutation: "Kūkai praised Sanskrit Siddhaṃ seed-syllables (especially A and Hūṃ) as foundational cosmic phonemes.",
        },
        3: {
          trapName: "Nominalist Conventionalism",
          whyTempting: "Dignāga/Dharmakīrti treat words as conventional exclusions (apoha).",
          refutation: "Kūkai’s esoteric semiotics treats primal phonemes (dhāraṇī/mantra) as ontologically rooted in Dharmakāya.",
        },
      },
    },
    {
      id: "jmk-q029",
      number: 29,
      tier: "Intermediate",
      subfield: "hongaku-paradigm",
      topic: "Dōgen’s Question on Mount Hiei",
      sourceAnchor: "Kenzeiki; Shōbōgenzō",
      stem: "How did the medieval Tendai hongaku paradigm directly precipitate Dōgen’s famous existential \"great doubt\" on Mount Hiei?",
      options: [
        "He doubted whether Amida Buddha’s Pure Land actually lay in the West",
        "He questioned whether Kūkai’s mantras were superior to Saichō’s precepts",
        "He asked why past and present Buddhas aroused bodhicitta and practiced austerities if all beings are already originally endowed with Dharma-nature (hongaku)",
        "He wondered how to reconcile Confucian filial piety with monastic celibacy",
      ],
      correctIndex: 2,
      correctExplanation: "Confronting Tendai’s hongaku teaching that all beings are inherently Buddha, young Dōgen faced its core paradox: if we are already awakened, why is rigorous Buddhist practice necessary at all?—a puzzle he resolved in China via \"practice-realization oneness\" (shushō-ittō).",
      teachingTakeaway: "Dōgen’s philosophy of Zen practice is a direct answer to the Tendai hongaku paradox.",
      distractorAnalysis: {
        0: {
          trapName: "Pure Land Substitution",
          whyTempting: "Hōnen and Shinran also left Mt. Hiei.",
          refutation: "Dōgen’s specific recorded Hiei question directly targeted hongaku vs. practice, not Pure Land geography.",
        },
        1: {
          trapName: "Heian Polemic Delay",
          whyTempting: "Taimitsu vs. Tōmitsu mattered on Hiei.",
          refutation: "Dōgen’s central crisis was soteriological: innate awakening vs. arduous practice.",
        },
        3: {
          trapName: "Confucian Intrusion",
          whyTempting: "Confucian–Buddhist friction existed in East Asia.",
          refutation: "Not the source of Dōgen’s famed Hiei great doubt.",
        },
      },
    },
    {
      id: "jmk-q030",
      number: 30,
      tier: "Advanced",
      subfield: "kamakura-reformation",
      topic: "Ōsō & Gensō Ekō in Shinran",
      sourceAnchor: "Shinran, Kyōgyōshinshū (T2646)",
      stem: "In Shinran’s Pure Land soteriology, what do the \"two aspects of Amida’s merit-transference\" (nishu ekō)—ōsō and gensō—signify?",
      options: [
        "Going up to Mount Hiei to study and returning down to Kyoto to preach",
        "Amida’s outward gift bringing the practitioner to the Pure Land (ōsō, going) and returning them into saṃsāra as a bodhisattva to liberate others (gensō, returning)",
        "Reciting the nenbutsu once in the morning and once at night",
        "Separating good karma from bad karma at the moment of death",
      ],
      correctIndex: 1,
      correctExplanation: "Reinterpreting Tanluan’s categories, Shinran holds that Amida transfers both the going-aspect (ōsō ekō: shinjin, birth, and Buddhahood) and the returning-aspect (gensō ekō: re-entering the world of suffering to save sentient beings)—removing all human ownership even of bodhisattva compassion.",
      teachingTakeaway: "Pure Land in Shinran is not an eternal retirement vacation; Amida’s returning-grace sends awakened beings back into saṃsāra.",
      distractorAnalysis: {
        0: {
          trapName: "Geographic Literalism",
          whyTempting: "Monks literally went up and down Mt. Hiei.",
          refutation: "Ōsō and gensō are technical Tanluan/Shinran soteriological concepts of Pure Land exit and bodhisattva return.",
        },
        2: {
          trapName: "Liturgical Schedule Error",
          whyTempting: "Daily liturgies have morning and evening services.",
          refutation: "Nothing to do with liturgical clock times.",
        },
        3: {
          trapName: "Karmic Bookkeeping Trap",
          whyTempting: "Conventional merit-transfer (ekō) sorts karmic merit.",
          refutation: "Shinran deliberately flips ekō from human merit-calculation into Amida’s bidirectional compassion.",
        },
      },
    },
    {
      id: "jmk-q031",
      number: 31,
      tier: "Advanced",
      subfield: "kamakura-reformation",
      topic: "Nichiren’s Kanjin no Honzon Shō",
      sourceAnchor: "Nichiren, Kanjin no honzon shō (T2692)",
      stem: "In Kanjin no honzon shō (1273), how does Nichiren concretize Tiantai’s abstract meditation of \"three thousand realms in a single moment of thought\" (ichinen sanzen)?",
      options: [
        "By ordering practitioners to memorize Zhiyi’s entire Mohe zhiguan before chanting",
        "By abolishing the Lotus Sūtra’s sixteenth chapter on the Buddha’s immeasurable lifespan",
        "By inscribing the calligraphic Gohonzon mandala—centered on Namu Myōhō Renge Kyō—as the objective locus where the practitioner’s faith (shinjin) embodies ichinen sanzen immediately",
        "By teaching that ichinen sanzen applies only to heavenly deities, not ordinary humans in Mappō",
      ],
      correctIndex: 2,
      correctExplanation: "Recognizing that elite Tiantai contemplative visualization (kanjin) was beyond ordinary people in Mappō, Nichiren externalized and crystallized ichinen sanzen into the inscribed Gohonzon centered on the daimoku, realized directly through faith in the Lotus.",
      teachingTakeaway: "Nichiren translates Zhiyi’s meditative ichinen sanzen into an accessible object of devotion (Honzon) and vocal practice (daimoku).",
      distractorAnalysis: {
        0: {
          trapName: "Scholastic Elitism Trap",
          whyTempting: "Zhiyi’s Mohe zhiguan is indeed the source of ichinen sanzen.",
          refutation: "Nichiren explicitly argued that complex zhiguan meditation was unsuited for Mappō, replacing it with faith-filled daimoku before the Gohonzon.",
        },
        1: {
          trapName: "Lotus Chapter Reversal",
          whyTempting: "Nichiren focuses closely on specific Lotus chapters.",
          refutation: "Chapter 16 (Lifespan of the Tathāgata, Juryō-hon) is actually one of Nichiren’s two supreme pillars alongside Chapter 2.",
        },
        3: {
          trapName: "Elitist Exclusion",
          whyTempting: "Mappō often lowers expectations.",
          refutation: "Nichiren made the \"mutual possession of the Ten Worlds\" universal for all Mappō practitioners.",
        },
      },
    },
    {
      id: "jmk-q032",
      number: 32,
      tier: "Intermediate",
      subfield: "nishida-basho",
      topic: "Hierarchy of Three Basho",
      sourceAnchor: "Nishida, Basho (1926)",
      stem: "In Nishida’s 1926 essay \"Basho,\" what is the ascending triad of places (basho) through which reality and knowing are articulated?",
      options: [
        "Nara, Kyoto, and Tokyo",
        "The Basho of Matter, the Basho of Logic, and the Basho of Theology",
        "The Basho of Being (natural objects), the Basho of Relative Nothingness (subjective consciousness), and the Basho of Absolute Nothingness (true self-awareness/action)",
        "The Basho of Karma, the Basho of Rebirth, and the Basho of Heaven",
      ],
      correctIndex: 2,
      correctExplanation: "Nishida structures knowing and being across three enveloping horizons: (1) the physical world of Being (yū no basho), (2) the reflective field of conscious ego/Relative Nothingness (sōtai mu no basho), and (3) the non-objectifiable Basho of Absolute Nothingness (zettai mu no basho).",
      teachingTakeaway: "Consciousness envelops physical objects (as relative nothingness), and Absolute Nothingness envelops consciousness itself.",
      distractorAnalysis: {
        0: {
          trapName: "Geographic Literalism",
          whyTempting: "Basho literally means \"place\" in everyday Japanese.",
          refutation: "Nishida’s basho is an ontological/logical horizon, not a map of Japanese cities.",
        },
        1: {
          trapName: "Generic Western Triad",
          whyTempting: "Sounds like a plausible academic syllabus.",
          refutation: "Misses Nishida’s exact technical distinction between Being, Relative Nothingness, and Absolute Nothingness.",
        },
        3: {
          trapName: "Popular Cosmology Substitution",
          whyTempting: "Uses standard Buddhist terms.",
          refutation: "Nishida’s 1926 essay employs epistemological-ontological categories engaging Neo-Kantianism, not traditional realms of rebirth.",
        },
      },
    },
    {
      id: "jmk-q033",
      number: 33,
      tier: "Advanced",
      subfield: "nishida-basho",
      topic: "Acting Intuition (Kōiteki Chokkan)",
      sourceAnchor: "Nishida, Tetsugaku no konpon mondai & later essays",
      stem: "Why did Nishida introduce \"acting intuition\" (kōiteki chokkan) in his later work?",
      options: [
        "To show that true knowing is neither passive contemplation nor blind bodily action, but an embodied historical circularity in which we see things by making/acting on the world and act by seeing from within it",
        "To replace rational philosophy with impulsive emotional instincts",
        "To prove that artistic intuition belongs only to aristocratic painters",
        "To endorse Tanabe’s Logic of the Specific word-for-word",
      ],
      correctIndex: 0,
      correctExplanation: "Responding partly to criticisms that his early basho sounded overly passive or subjective, Nishida forged kōiteki chokkan (\"from the made to the making\"): embodied historical action and perceptive seeing mutually produce each other within the dialectical world.",
      teachingTakeaway: "Acting intuition fuses praxis and perception—the potter shapes clay only by responding to the clay’s own form.",
      distractorAnalysis: {
        1: {
          trapName: "Irrational Impulse Trap",
          whyTempting: "\"Intuition\" in casual English suggests gut feelings.",
          refutation: "Nishida insists kōiteki chokkan operates in scientific experimentation and artistic craft alike, not irrational impulse.",
        },
        2: {
          trapName: "Aesthetic Exclusivity",
          whyTempting: "Nishida loved art and calligraphy examples.",
          refutation: "He explicitly cites laboratory science, tool-use, and historical creation as instances of acting intuition.",
        },
        3: {
          trapName: "Kyoto School Conflation",
          whyTempting: "Nishida and Tanabe were colleagues at Kyoto University.",
          refutation: "Tanabe continued attacking even acting intuition as still retaining intuitive immediacy rather than dialectical mediation.",
        },
      },
    },
    {
      id: "jmk-q034",
      number: 34,
      tier: "Expert",
      subfield: "tanabe-metanoetics",
      topic: "Absolute Mediation (Zettai Baikai)",
      sourceAnchor: "Tanabe, Zangedō toshite no tetsugaku (1946)",
      stem: "In Tanabe’s Metanoetics, why does he insist that Absolute Nothingness can only function as \"absolute mediation\" (zettai baikai)?",
      options: [
        "Because Nothingness requires a human priesthood to mediate between Amida and laypeople",
        "Because any claim to possess or intuit Absolute Nothingness directly reifies it into an immediate \"Being\"; Nothingness exists solely in negating and mediating finite relative things with one another",
        "Because Tanabe wanted to harmonize Buddhism with classical Stoic physics",
        "Because mediation proves that finite individuals do not actually exist",
      ],
      correctIndex: 1,
      correctExplanation: "If you could stand back and \"intuit\" Absolute Nothingness directly (as Tanabe accused Nishida of doing), Nothingness would freeze into a static object of contemplation; for Tanabe, Nothingness IS solely the self-negating activity mediating finite historical beings.",
      teachingTakeaway: "For Tanabe, immediacy is an illusion: even the Absolute operates exclusively through negating relative mediators.",
      distractorAnalysis: {
        0: {
          trapName: "Sacerdotal Projection",
          whyTempting: "\"Mediation\" can sound like priestly intercession.",
          refutation: "Tanabe follows Shinran in rejecting priestly monopolies; baikai is dialectical ontology, not clerical hierarchy.",
        },
        2: {
          trapName: "Ancient Western Detour",
          whyTempting: "Tanabe read Greek philosophy.",
          refutation: "Tanabe’s dialectic engages Hegel, Kant, and Shinran—not Stoic physics.",
        },
        3: {
          trapName: "Illusionist Collapse",
          whyTempting: "Negation can sound like erasing individuals.",
          refutation: "Tanabe insists absolute mediation preserves and resurrects finite moral agents through tariki.",
        },
      },
    },
    {
      id: "jmk-q035",
      number: 35,
      tier: "Intermediate",
      subfield: "nishitani-kyoto-dialogue",
      topic: "The Great Doubt & Ego–Self Conversion",
      sourceAnchor: "Nishitani, Shūkyō to wa nanika (1961), Ch. 1–2",
      stem: "In Religion and Nothingness, how does Nishitani describe the function of the Zen \"Great Doubt\" (taigi) in confronting modern existential crisis?",
      options: [
        "As temporary academic skepticism about whether historical texts are authentic",
        "As a logical proof demonstrating God’s existence from empirical design",
        "As an existential breakdown in which the questioning ego itself becomes the question, shattering Cartesian self-certainty and opening the field of Śūnyatā",
        "As a method for strengthening the ego’s willpower over external nature",
      ],
      correctIndex: 2,
      correctExplanation: "Unlike Descartes’s methodical doubt—which preserves an intact doubting \"I\" as an indubitable foundation—the Great Doubt swallows the doubter as well, exposing the groundless nihility under the ego until it breaks through into Śūnyatā.",
      teachingTakeaway: "Descartes doubts objects to save the Ego; Nishitani’s Great Doubt dissolves the Ego itself.",
      distractorAnalysis: {
        0: {
          trapName: "Philological Reduction",
          whyTempting: "Doubt can mean historical skepticism.",
          refutation: "Taigi is an all-consuming existential crisis of being, not textual source-criticism.",
        },
        1: {
          trapName: "Natural Theology Error",
          whyTempting: "Cosmological proofs address ultimate questions.",
          refutation: "Nishitani explicitly critiques Western theistic proofs as objectifying the Absolute from an unshattered ego.",
        },
        3: {
          trapName: "Voluntarist Inversion",
          whyTempting: "Self-mastery sounds heroic.",
          refutation: "Technology/willpower over nature is precisely what Nishitani diagnoses as the ego’s self-imprisonment.",
        },
      },
    },
    {
      id: "jmk-q036",
      number: 36,
      tier: "Basic",
      subfield: "nara-heian-scholasticism",
      topic: "Kegon & Emperor Shōmu",
      sourceAnchor: "Tōdai-ji archives; Kegonkyō (Avataṃsaka Sūtra)",
      stem: "Which Nara school’s philosophy of cosmic harmony (Vairocana Buddha radiating through every realm) provided the ideological centerpiece for Emperor Shōmu’s construction of the Great Buddha at Tōdai-ji?",
      options: [
        "Jōjitsu",
        "Kegon (Huayan)",
        "Kusha",
        "Ritsu",
      ],
      correctIndex: 1,
      correctExplanation: "Emperor Shōmu modeled the Great Buddha (Daibutsu) of Tōdai-ji on Roshana (Vairocana) from the Avataṃsaka/Brahmajāla traditions of the Kegon school, symbolizing cosmic order radiating outward from the imperial center across provincial kokubun-ji temples.",
      teachingTakeaway: "Kegon’s \"one in all, all in one\" served as Nara Japan’s grand state-cosmological vision.",
      distractorAnalysis: {
        0: {
          trapName: "Hīnayāna Textbook Confusion",
          whyTempting: "Jōjitsu was one of the Six Nara Schools.",
          refutation: "Jōjitsu was a minor Abhidharma/Satyasiddhi study line, not the imperial Tōdai-ji ideology.",
        },
        2: {
          trapName: "Abhidharma Confusion",
          whyTempting: "Kusha was widely studied in Nara.",
          refutation: "Kusha analyzes dharmas analytically rather than centering on cosmic Vairocana.",
        },
        3: {
          trapName: "Vinaya Confusion",
          whyTempting: "Ganjin established the ordination platform at Tōdai-ji.",
          refutation: "Ritsu governed monastic discipline and ordination, while Kegon supplied the cosmic Vairocana theology.",
        },
      },
    },
    {
      id: "jmk-q037",
      number: 37,
      tier: "Intermediate",
      subfield: "kukai-shingon",
      topic: "Meaning of the Syllable A (Ajikan)",
      sourceAnchor: "Kūkai, Unjigi (T2430) & Mahāvairocana Sūtra",
      stem: "In Kūkai’s esoteric contemplation (Ajikan) and linguistic metaphysics, what does the Sanskrit seed-syllable \"A\" primarily signify?",
      options: [
        "Pure evil and karmic obstruction to be erased",
        "Only the first letter of the Japanese kana syllabary invented by Saichō",
        "The originally unarisen (honpushō) nature of all dharmas—simultaneously the source of all speech and the emblem of dependent emptiness",
        "A secret political code against the Fujiwara regency",
      ],
      correctIndex: 2,
      correctExplanation: "Drawing on the Mahāvairocana Sūtra’s \"a-kāro mukhaḥ sarva-dharmāṇām ādyanutpannatvāt,\" Kūkai reads the syllable A as both the primal vowel supporting every consonant and the mark of original non-arising (honpushō / śūnyatā).",
      teachingTakeaway: "In Sanskrit negative prefixes (a-nutpanna) and vocal acoustics alike, \"A\" unites emptiness with cosmic sound.",
      distractorAnalysis: {
        0: {
          trapName: "Polarity Error",
          whyTempting: "Negative prefix \"a-\" might sound negative in a bad sense.",
          refutation: "Unarisenness (anutpāda) is supreme awakened truth, never evil.",
        },
        1: {
          trapName: "Kana Attribution Error",
          whyTempting: "Popular legend credits Kūkai (not Saichō) with the Iroha poem.",
          refutation: "Ajikan centers on the Sanskrit Siddhaṃ letter A from the Mahāvairocana Sūtra, not kana authored by Saichō.",
        },
        3: {
          trapName: "Conspiracy Fabrication",
          whyTempting: "Esotericism invites \"secret code\" imaginations.",
          refutation: "Kūkai worked closely with the Heian court and taught Ajikan openly as contemplative soteriology.",
        },
      },
    },
    {
      id: "jmk-q038",
      number: 38,
      tier: "Advanced",
      subfield: "hongaku-paradigm",
      topic: "Kuden (Oral Transmission) Authority",
      sourceAnchor: "Tendai Hongakuron (e.g., Sanjūshika no kotogaki)",
      stem: "Why did medieval Tendai hongaku masters rely heavily on secret master-to-disciple oral transmissions (kuden / kirigami) rather than solely public scriptural commentary?",
      options: [
        "Because printing paper did not exist in East Asia until 1868",
        "Because Kūkai forbade Tendai monks from writing Chinese characters",
        "Because Mount Hiei burned all copies of the Lotus Sūtra in 1100",
        "Because identifying everyday delusions and natural objects with ultimate Buddhahood was treated as a transformative, non-discursive insight unsafe for literalistic public consumption—and because lineage secrecy conferred institutional prestige",
      ],
      correctIndex: 3,
      correctExplanation: "Medieval Tendai kuden lineages used secret oral initiation and strip-notes (kirigami) both to protect radical non-dual formulations from antinomian misreading and to consolidate lineage authority amid fierce monastic competition.",
      teachingTakeaway: "Kuden secrecy guarded radical non-duality—yet also shielded hongaku claims from public dialectical scrutiny.",
      distractorAnalysis: {
        0: {
          trapName: "Technological Falsehood",
          whyTempting: "Secret oral traditions sometimes predate literacy.",
          refutation: "East Asia had sophisticated woodblock printing and massive textual scholarship centuries earlier.",
        },
        1: {
          trapName: "Institutional Authority Error",
          whyTempting: "Kūkai and Saichō had tensions.",
          refutation: "Kūkai had zero authority to ban Tendai monks from writing.",
        },
        2: {
          trapName: "Historical Fabrication",
          whyTempting: "Warrior-monk conflicts caused fires on Hiei.",
          refutation: "The Lotus Sūtra remained the absolute textual center of Tendai worship and recitation.",
        },
      },
    },
    {
      id: "jmk-q039",
      number: 39,
      tier: "Basic",
      subfield: "kamakura-reformation",
      topic: "Shinran’s \"Neither Monk Nor Layman\"",
      sourceAnchor: "Shinran, Kyōgyōshinshū Postscript (T2646)",
      stem: "Why did Shinran famously sign his writings as \"Gutoku Shinran\"—identifying himself as \"neither monk nor layman\" (hisō hizoku)?",
      options: [
        "Because after the 1207 Ken’ei Persecution stripped him of official monastic status, he openly married and embraced the condition of an ordinary passionate being (bonbu) incapable of pure monastic celibacy",
        "Because he converted to Shinto priesthood during exile in Echigo",
        "Because he achieved arhatship and transcended all social labels",
        "Because he belonged to the Ritsu school’s elite Vinaya council",
      ],
      correctIndex: 0,
      correctExplanation: "Exiled to Echigo in 1207 and defrocked by state authorities, Shinran refused to pretend to recover pure monastic status (hizoku), yet lived dedicated to the Dharma rather than ordinary secular life (hisō), adopting \"Gutoku\" (\"stubble-haired fool\").",
      teachingTakeaway: "Shinran turned his forced defrocking into an existential declaration of solidarity with ordinary, imperfect householders.",
      distractorAnalysis: {
        1: {
          trapName: "Religious Conversion Error",
          whyTempting: "Shinto priests married openly.",
          refutation: "Shinran remained fiercely devoted to Amida and Pure Land Buddhism, rejecting Shinto kami-appeasement.",
        },
        2: {
          trapName: "Spiritual Pride Inversion",
          whyTempting: "Zen masters sometimes claim to transcend monk/lay labels via realization.",
          refutation: "Gutoku (\"bald-headed fool\") emphasizes moral humility and helplessness, the opposite of claiming arhatship.",
        },
        3: {
          trapName: "Vinaya Confusion",
          whyTempting: "Ritsu governed monastic status.",
          refutation: "Shinran openly married Eshinni and lived outside traditional Ritsu celibacy.",
        },
      },
    },
    {
      id: "jmk-q040",
      number: 40,
      tier: "Intermediate",
      subfield: "kamakura-reformation",
      topic: "Nichiren’s Shakubuku vs. Shōju",
      sourceAnchor: "Nichiren, Kaimoku shō (Opening the Eyes, 1272)",
      stem: "Why did Nichiren insist on aggressive polemical confrontation (shakubuku) rather than gentle accommodation (shōju) in Kamakura Japan?",
      options: [
        "Because in an age where \"slander of the Lotus Dharma\" (hōbō) was rampant and causing national ruin, gentle tolerance would ratify fatal error",
        "Because he believed the Buddha prohibited compassionate speech under all circumstances",
        "Because shakubuku meant launching military invasions against China",
        "Because he rejected the Nirvana Sūtra and Lotus Sūtra’s teaching of upāya",
      ],
      correctIndex: 0,
      correctExplanation: "Drawing on the Nirvana Sūtra and Zhiyi, Nichiren distinguished shōju (gentle persuasion when Dharma-slander is absent or capacity is weak) from shakubuku (forceful refutation of error when truth is openly suppressed—the diagnosis he applied to Mappō Japan).",
      teachingTakeaway: "Shakubuku for Nichiren was tough-love spiritual medicine for an age drowning in Dharma-slander, not personal malice.",
      distractorAnalysis: {
        1: {
          trapName: "Caricature of Harshness",
          whyTempting: "Nichiren’s polemics were notoriously fierce.",
          refutation: "He explicitly defended shōju in appropriate contexts and grounded shakubuku in bodhisattva compassion.",
        },
        2: {
          trapName: "Militarist Projection",
          whyTempting: "Modern nationalist Nichirenists (e.g., Kita Ikki) militarized Nichiren.",
          refutation: "Nichiren himself used rhetorical, textual, and prophetic confrontation—never advocating foreign military conquest.",
        },
        3: {
          trapName: "Scriptural Error",
          whyTempting: "He rejected provisional practices as final.",
          refutation: "Nichiren derived the shōju/shakubuku distinction directly from the Nirvana Sūtra and Tiantai commentaries.",
        },
      },
    },
    {
      id: "jmk-q041",
      number: 41,
      tier: "Expert",
      subfield: "nishida-basho",
      topic: "Self-Negation of the One and Many",
      sourceAnchor: "Nishida, Bashoteki ronri to shūkyōteki sekaikan (1945)",
      stem: "How does Nishida’s concept of \"absolutely contradictory self-identity\" (zettai mujunteki jiko dōitsu) avoid collapsing into a static monistic One?",
      options: [
        "By insisting that the One exists solely insofar as it negates itself into irreducibly free Many individuals, and the Many exist solely by mutually negating and forming the One—mirroring the Diamond Sūtra’s logic of soku-hi",
        "By asserting that the One is merely an illusion invented by individual brains",
        "By adopting Descartes’s substance dualism of res cogitans and res extensa",
        "By arguing that contradictions are only linguistic mistakes in Japanese syntax",
      ],
      correctIndex: 0,
      correctExplanation: "Using the Diamond Sūtra formula (\"Buddha-nature is not Buddha-nature, therefore it is called Buddha-nature\"—soku-hi), Nishida preserves genuine plurality: the Whole never swallows the Individual, because the Whole is Absolute Nothingness acting only as mutual self-negation among free individuals.",
      teachingTakeaway: "Soku-hi (\"is and is-not\") keeps Nishida’s One and Many in dynamic tension rather than monistic absorption.",
      distractorAnalysis: {
        1: {
          trapName: "Eliminative Materialism",
          whyTempting: "Neuro-reductionism treats unity as brain illusion.",
          refutation: "Nishida explicitly rejects reductive materialism as trapped inside the lowest basho of mere physical objects.",
        },
        2: {
          trapName: "Cartesian Dualism Trap",
          whyTempting: "Dualism avoids monism.",
          refutation: "Nishida’s entire project from 1911 onward systematically dismantles Cartesian subject–object dualism.",
        },
        3: {
          trapName: "Linguistic Dismissal",
          whyTempting: "Analytic critiques sometimes treat paradoxes as grammar glitches.",
          refutation: "Nishida views contradiction as the ontological pulse of living historical reality, not syntactic confusion.",
        },
      },
    },
    {
      id: "jmk-q042",
      number: 42,
      tier: "Advanced",
      subfield: "tanabe-metanoetics",
      topic: "Shinran as Proto-Philosopher in Tanabe",
      sourceAnchor: "Tanabe, Zangedō toshite no tetsugaku (1946), Ch. 2–4",
      stem: "Why did Tanabe Hajime turn specifically to Shinran’s Kyōgyōshinshū when constructing Philosophy as Metanoetics after World War II?",
      options: [
        "Because Shinran demonstrated that liberation begins only when egoic self-power (jiriki) collapses in confession of powerlessness, turning failure into the threshold of Other-Power (tariki) rebirth",
        "Because Shinran advocated absolute obedience to the Japanese Emperor",
        "Because Shinran wrote a formal commentary on Kant’s Critique of Pure Reason",
        "Because Shinran favored Zen-style immediate intuition over repentance",
      ],
      correctIndex: 0,
      correctExplanation: "In Shinran’s account of the powerless bonbu and the three-vow transformation (sangan tennyū), Tanabe found an existential-dialectical model for philosophy’s own post-war crisis: reason must die to its hubris in repentance before it can be reborn through tariki.",
      teachingTakeaway: "Tanabe read Shinran not as sectarian dogma, but as the deepest Japanese critique of autonomous self-power.",
      distractorAnalysis: {
        1: {
          trapName: "Wartime Propaganda Misreading",
          whyTempting: "Wartime Shinshū priests did preach state loyalty.",
          refutation: "Historical Shinran famously refused court-centered obedience in Kyōgyōshinshū’s epilogue, criticizing the emperor and ministers for the 1207 persecution.",
        },
        2: {
          trapName: "Chronological Absurdity",
          whyTempting: "Tanabe reads Kant alongside Shinran.",
          refutation: "Shinran lived in 13th-century Japan, five centuries before Kant.",
        },
        3: {
          trapName: "Zen–Pure Land Confusion",
          whyTempting: "Nishida leaned strongly toward Zen motifs.",
          refutation: "Tanabe specifically chose Shinran’s tariki OVER Zen immediacy to dismantle Nishida’s intuitionism.",
        },
      },
    },
    {
      id: "jmk-q043",
      number: 43,
      tier: "Expert",
      subfield: "nishitani-kyoto-dialogue",
      topic: "Kyoto School Political Controversy",
      sourceAnchor: "Chūōkōron Roundtables (1941–42); Tanabe’s postwar Zangedō; Nishitani’s Sekaikan to kokkakan",
      stem: "Which assessment best captures the scholarly consensus regarding the Kyoto School’s wartime writings (\"Overcoming Modernity\" / Chūōkōron symposia)?",
      options: [
        "Every Kyoto School philosopher was an outspoken antifascist imprisoned throughout the 1930s",
        "Their philosophy was purely a military manual with zero genuine Buddhist or Western philosophical substance",
        "While figures like Nishida, Tanabe, and Nishitani sought intellectually to oppose crude biological racism and Western imperialism, their abstract rhetoric of \"world-historical standpoint\" and national mediation was perilously ambiguous and lent philosophical cover to Japanese imperial ideology",
        "They emigrated to Berkeley before Pearl Harbor and wrote exclusively in English",
      ],
      correctIndex: 2,
      correctExplanation: "Modern scholarship (Heisig, Maraldo, Goto-Jones, Parkes) rejects both hagiographic exoneration and simplistic dismissal: Kyoto thinkers critiqued ultranationalist myth-racism and sought a pluralist world order, yet compromised fatally by spiritualizing Japan’s wartime role—prompting Tanabe’s postwar metanoetics.",
      teachingTakeaway: "The Kyoto wartime tragedy illustrates how sublime metaphysics of \"nothingness\" can still rationalize state power if historical critique lags.",
      distractorAnalysis: {
        0: {
          trapName: "Apologetic Whitewash",
          whyTempting: "Some later defenders emphasize that ultranationalists attacked Nishida as \"pro-Western.\"",
          refutation: "Even though right-wing militarists distrusted them, their Chūōkōron essays and wartime tracts still endorsed imperial leadership in East Asia.",
        },
        1: {
          trapName: "Total Dismissal Fallacy",
          whyTempting: "Polemics sometimes discard the entire Kyoto School as fascism.",
          refutation: "Their critiques of Eurocentrism, Cartesianism, and nihilism remain philosophically formidable and anti-racist in intent.",
        },
        3: {
          trapName: "Biographical Fabrication",
          whyTempting: "D.T. Suzuki lived abroad after the war.",
          refutation: "Nishida, Tanabe, and Nishitani all remained in Japan throughout the war.",
        },
      },
    },
    {
      id: "jmk-q044",
      number: 44,
      tier: "Intermediate",
      subfield: "nara-heian-scholasticism",
      topic: "Saichō’s Twelve-Year Mountain Curriculum",
      sourceAnchor: "Saichō, Sange gakushōshiki (818–819)",
      stem: "In Saichō’s Sange gakushōshiki (\"Regulations for Mountain Students\"), what was the overarching purpose of requiring newly ordained Tendai monks to spend twelve years on Mount Hiei?",
      options: [
        "To isolate them permanently from society as world-hating hermits",
        "To train elite samurai archers for imperial border defense",
        "To forge \"treasures of the nation\" (kokuhō) trained simultaneously in Lotus meditation (shikan) and esoteric ritual (shanagō) before serving society",
        "To prepare exclusively for translation work in Tang China",
      ],
      correctIndex: 2,
      correctExplanation: "Saichō’s Sange gakushōshiki instituted a twelve-year monastic residency on Mount Hiei dividing students into shikan (Tiantai meditation/study) and shanagō (esoteric ritual) tracks, cultivating morally rigorous bodhisattvas (\"treasures of the nation\") for public service.",
      teachingTakeaway: "Mount Hiei’s twelve-year seclusion was preparation for engaged bodhisattva service, not permanent escapism.",
      distractorAnalysis: {
        0: {
          trapName: "Solitary Ascetic Error",
          whyTempting: "Twelve years in the mountains sounds purely eremitic.",
          refutation: "Saichō explicitly framed graduates as kokuhō (\"national treasures\") descending to teach and protect society.",
        },
        1: {
          trapName: "Sōhei Back-Projection",
          whyTempting: "Mount Hiei later fielded monastic armies in the late Heian period.",
          refutation: "Saichō’s original ninth-century regulations were strictly contemplative and scholastic.",
        },
        3: {
          trapName: "Translation Guild Error",
          whyTempting: "Translation bureaus existed in Chang’an.",
          refutation: "Japanese Buddhism read Chinese canonical translations directly; Hiei was not a Tang translation bureau.",
        },
      },
    },
    {
      id: "jmk-q045",
      number: 45,
      tier: "Basic",
      subfield: "kukai-shingon",
      topic: "Kūkai’s Kōya-san & Public Education",
      sourceAnchor: "Kūkai, Shugei shuchiin shiki (828)",
      stem: "Beyond founding Mount Kōya as Shingon’s monastic center, how did Kūkai demonstrate his commitment to accessible education in Kyoto?",
      options: [
        "He burned all Confucian classics in the imperial library",
        "He forbade laypeople from learning to read Chinese characters",
        "He founded the Shugei Shuchiin (School of Arts and Sciences) in 828—Japan’s first school open to commoners as well as aristocrats, teaching Buddhism alongside Confucianism and Daoism",
        "He restricted temple admission exclusively to members of the Fujiwara clan",
      ],
      correctIndex: 2,
      correctExplanation: "In contrast to state academies restricted to aristocratic sons, Kūkai established the Shugei Shuchiin near Tō-ji to educate students regardless of social class in both Buddhist and non-Buddhist arts.",
      teachingTakeaway: "Kūkai’s esoteric hierarchy never prevented broad educational egalitarianism.",
      distractorAnalysis: {
        0: {
          trapName: "Exclusivist Stereotype",
          whyTempting: "Ranked taxonomies sometimes sound intolerant.",
          refutation: "Kūkai praised Confucian and Daoist classics as valuable stages in his Sangō shiiki and Shugei shuchiin.",
        },
        1: {
          trapName: "Literacy Inversion",
          whyTempting: "Esoteric secrecy might suggest restricting literacy.",
          refutation: "Kūkai actively promoted broad literacy, calligraphy, and encyclopedic learning.",
        },
        3: {
          trapName: "Aristocratic Projection",
          whyTempting: "Heian culture was heavily aristocratic.",
          refutation: "The explicit novelty of Kūkai’s Shugei Shuchiin charter was welcoming commoners alongside nobles.",
        },
      },
    },
    {
      id: "jmk-q046",
      number: 46,
      tier: "Intermediate",
      subfield: "hongaku-paradigm",
      topic: "Shihō Jissō (Phenomena as Reality)",
      sourceAnchor: "Lotus Sūtra Ch. 2; Tendai Hongakuron",
      stem: "How did medieval Tendai hongaku interpreters transform Zhiyi’s doctrine that \"every phenomenon is ultimate reality\" (shihō jissō)?",
      options: [
        "They shifted emphasis from \"seeing emptiness in things\" to affirming empirical things in their raw particularity—colors, sounds, even passions—as already fully Buddha without transformation",
        "They interpreted it as meaning only invisible noumenal essences are real while empirical things are illusions",
        "They claimed that only the Emperor’s body embodies jissō",
        "They restricted jissō strictly to the Pure Land in the West",
      ],
      correctIndex: 0,
      correctExplanation: "Whereas classical Tiantai balanced emptiness, provisionality, and the Middle (Threefold Truth), medieval Tendai hongaku tipped the scale toward radical phenomenological affirmation of ordinary phenomena just as they are.",
      teachingTakeaway: "Hongaku shifts the center of gravity in Tiantai’s Threefold Truth toward radical immanence of the provisional.",
      distractorAnalysis: {
        1: {
          trapName: "Platonic Noumenalism",
          whyTempting: "Jissō (\"true mark/reality\") sounds transcendent.",
          refutation: "Shihō jissō specifically fuses phenomena (shihō) with true mark (jissō), rejecting a two-world split.",
        },
        2: {
          trapName: "Imperial Restriction",
          whyTempting: "Medieval texts occasionally used royal metaphors.",
          refutation: "Hongaku famously extends jissō to all creatures, pebbles, and grasses.",
        },
        3: {
          trapName: "Pure Land Displacement",
          whyTempting: "Pure Land locates perfection in Sukhāvatī.",
          refutation: "Hongaku emphasizes immediate this-worldly reality (shaba soku jakkōdo).",
        },
      },
    },
    {
      id: "jmk-q047",
      number: 47,
      tier: "Advanced",
      subfield: "nishida-basho",
      topic: "Dialectic of Self-Identity and History",
      sourceAnchor: "Nishida, Tetsugaku ronbunshū (Philosophical Essays, 1930s–40s)",
      stem: "In Nishida’s later philosophy of the historical world (\"from the made to the making\"), what prevents human individuals from being mere deterministic puppets of the historical cosmos?",
      options: [
        "The world’s absolute contradiction gives each individual genuine creative freedom as a focal point (koko) where the world uniquely determines itself",
        "Each individual possesses an isolated Cartesian soul completely disconnected from matter",
        "Individuals escape history entirely by entering nirvāṇa-without-remainder",
        "Quantum randomness cancels all human intentions",
      ],
      correctIndex: 0,
      correctExplanation: "Because the universal basho is Absolute Nothingness rather than a deterministic substance, each concrete individual is an irreducible focal point of freedom (\"individual-qua-universal\") shaping history from within.",
      teachingTakeaway: "Absolute Nothingness grounds freedom rather than determinism, because there is no coercive cosmic substance above individuals.",
      distractorAnalysis: {
        1: {
          trapName: "Cartesian Escape",
          whyTempting: "Dualism protects free will via an immaterial soul.",
          refutation: "Nishida insists freedom happens through embodied historical interaction, never inside a ghostly soul.",
        },
        2: {
          trapName: "World-Escaping Nirvāṇa",
          whyTempting: "Classical nirupadhiśeṣa nirvāṇa exits saṃsāra.",
          refutation: "Nishida insists religious realization occurs dynamically INSIDE historical existence (\"immanent transcendence\").",
        },
        3: {
          trapName: "Quantum Determinism Swap",
          whyTempting: "Modern debates link physics indeterminism to free will.",
          refutation: "Randomness is not creative historical responsibility in Nishida’s dialectical sense.",
        },
      },
    },
    {
      id: "jmk-q048",
      number: 48,
      tier: "Intermediate",
      subfield: "nishitani-kyoto-dialogue",
      topic: "Critique of Cartesian Cogito",
      sourceAnchor: "Nishitani, Shūkyō to wa nanika (1961), Ch. 1",
      stem: "Why does Nishitani argue in Religion and Nothingness that Descartes’s cogito ergo sum (\"I think, therefore I am\") fails to reach true self-knowledge?",
      options: [
        "Because Descartes could not speak Japanese or Sanskrit",
        "Because Descartes denied the existence of mathematics",
        "Because the cogito views the self from the closed standpoint of representational consciousness, turning both the world and the self itself into objects measured against a clinging ego",
        "Because Descartes placed too much emphasis on Zen meditation",
      ],
      correctIndex: 2,
      correctExplanation: "Nishitani diagnoses Descartes’s cogito as the birthplace of modern anthropocentric dualism: the thinking ego treats itself as a self-evident substance while reducing nature to dead mechanical objects—the very alienation culminating in modern nihilism.",
      teachingTakeaway: "From the Cartesian cogito to technological nihilism is one continuous arc of ego-centered objectification in Nishitani.",
      distractorAnalysis: {
        0: {
          trapName: "Cultural Essentialism",
          whyTempting: "East–West stereotypes cite language barriers.",
          refutation: "Nishitani’s critique is phenomenological and ontological, not linguistic.",
        },
        1: {
          trapName: "Historical Error",
          whyTempting: "Pure guess.",
          refutation: "Descartes pioneered analytic geometry and viewed mathematics as the gold standard of clarity.",
        },
        3: {
          trapName: "Anachronistic Inversion",
          whyTempting: "Descartes practiced meditative \"Meditations.\"",
          refutation: "Nishitani contrasts Cartesian methodical doubt sharply against Zen’s Great Doubt.",
        },
      },
    },
    {
      id: "jmk-q049",
      number: 49,
      tier: "Advanced",
      subfield: "nishitani-kyoto-dialogue",
      topic: "Nietzsche & Nihilism in Nishitani",
      sourceAnchor: "Nishitani, The Self-Overcoming of Nihilism (1949) & Religion and Nothingness",
      stem: "How does Nishitani evaluate Friedrich Nietzsche’s \"active nihilism\" and Eternal Recurrence?",
      options: [
        "He dismisses Nietzsche as an unimportant minor journalist",
        "He adopts Nietzsche’s Will to Power unmodified as the exact meaning of Nāgārjuna’s emptiness",
        "He credits Nietzsche with exposing the collapse of transcendent Christian–Platonic otherworldliness, yet argues Nietzsche stops short of true Śūnyatā because his \"Will to Power\" still clings to a cosmic affirming Subject/Force",
        "He claims Nietzsche secretly studied Shinran’s Tannishō in Basel",
      ],
      correctIndex: 2,
      correctExplanation: "Nishitani saw Nietzsche as Europe’s most profound diagnostician of nihilism (recognizing that the \"death of God\" empties both heaven and earthly teleology), yet held that Will to Power remains trapped inside life-force affirmation rather than full self-emptying Śūnyatā.",
      teachingTakeaway: "Nietzsche reaches the threshold of emptiness via Will to Power, but only Śūnyatā empties the Will itself.",
      distractorAnalysis: {
        0: {
          trapName: "Dismissal Error",
          whyTempting: "Buddhist thinkers might dismiss Western atheists.",
          refutation: "Nishitani devoted an entire 1949 book (Nihirizumu) to praising Nietzsche’s diagnostic depth.",
        },
        1: {
          trapName: "Unqualified Equating",
          whyTempting: "Both Nietzsche and Mahāyāna affirm this world over \"two-world\" metaphysics.",
          refutation: "Nishitani explicitly criticizes Will to Power as retaining an assertive life-ego incompatible with anātman.",
        },
        3: {
          trapName: "Biographical Fabrication",
          whyTempting: "Schopenhauer and Nietzsche engaged Indian thought.",
          refutation: "Nietzsche knew Schopenhauer’s version of early Indian Buddhism, never Shinran’s Tannishō.",
        },
      },
    },
    {
      id: "jmk-q050",
      number: 50,
      tier: "Expert",
      subfield: "tanabe-metanoetics",
      topic: "Tanabe’s Critique of Heidegger’s Being-Toward-Death",
      sourceAnchor: "Tanabe, Zangedō & Existenz, Love, and Praxis",
      stem: "How did Tanabe Hajime (and later his philosophy of death / mementō morī) criticize Martin Heidegger’s existential analysis of \"Being-toward-death\"?",
      options: [
        "He argued that Heidegger treats death primarily as a solitary, self-powered (jiriki) horizon guaranteeing authentic individuality, missing the relational resurrection through Other-Power (tariki) and communal love",
        "He claimed Heidegger ignored death altogether and wrote only about joyful childhood",
        "He argued that Heidegger was too devoted to Pure Land Buddhism",
        "He insisted that death is purely a chemical process without any existential meaning",
      ],
      correctIndex: 0,
      correctExplanation: "Having studied with Heidegger, Tanabe came to view Heideggerian resoluteness (Entschlossenheit) before death as an isolated, heroic jiriki posture—contrasting it with metanoetic death-and-resurrection mediated by tariki and the \"communion of saints.\"",
      teachingTakeaway: "Even Heidegger’s mortality-analysis looked like subtle self-power (jiriki) through Tanabe’s Shinran-filtered lens.",
      distractorAnalysis: {
        1: {
          trapName: "Inversion of Being and Time",
          whyTempting: "Guessing the opposite.",
          refutation: "Being-toward-death (Sein zum Tode) is famously central to Division II of Heidegger’s Being and Time.",
        },
        2: {
          trapName: "Geographic/Doctrinal Error",
          whyTempting: "Heidegger later showed interest in Daoism and Zen.",
          refutation: "In Being and Time, Heidegger operates strictly within Western existential-ontological phenomenology, not Pure Land Buddhism.",
        },
        3: {
          trapName: "Positivist Reduction",
          whyTempting: "Physicalism views death biologically.",
          refutation: "Tanabe placed existential death and resurrection at the absolute core of his late philosophy.",
        },
      },
    },
  ],
};

export default japaneseModernKyotoSuite;
