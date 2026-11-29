import type { PhilosophySuite } from '../../types/philosophy';

export const buddhistModernismReformSuite: PhilosophySuite = {
  id: 'buddhist-modernism-reform',
  code: '19',
  title: 'Buddhist Modernism, Colonialism & Revival',
  subtitle: 'Dharmapala, Olcott, Mass Vipassanā Laicization, Taixu & Yinshun',
  group: 'Modernity, Engaged & Today',
  guideWords: 'VIPASSANĀ — RENJIAN',
  summary:
    'Between the mid-nineteenth and late-twentieth centuries, Asian and Euro-American Buddhists forged a historically unprecedented transformation—variously termed "Protestant Buddhism" (Obeyesekere and Gombrich) and "Buddhist modernism" (Bechert and McMahan)—under the pressures of European colonialism, Christian missionary polemics, and state secularization. Beginning with Victorian Orientalists such as Eugène Burnouf and T.W. Rhys Davids, who "textualized" Buddhism by locating its essence in ancient Pāli and Sanskrit manuscripts over living ritual, colonized Asian reformers and Western allies turned these philological tools into engines of anti-colonial revival. In Sri Lanka, Colonel Henry Steel Olcott and Anagārika Dharmapala crafted catechisms, flags, lay moral codes (gihi vinaya), and international organizations like the Maha Bodhi Society (1891). In British-annexed Burma, Ledi Sayadaw, Mahāsī Sayadaw, U Ba Khin, and S.N. Goenka democratized Abhidhamma and "dry-insight" (sukkhavipassanā) meditation for householders. Meanwhile, in Republican China and postwar Taiwan, Master Taixu (太虛) and Ven. Yinshun (印順) countered temple confiscations and funerary commercialization by championing "Buddhism for the Human World" (renjian fojiao) grounded in a Neo-Madhyamaka return to the early Āgamas and Nāgārjuna.',
  primarySources: [
    'Henry Steel Olcott, A Buddhist Catechism (1881) & The Golden Rules of Buddhism (1887)',
    'Anagārika Dharmapala, Gihi Vinaya (Daily Code for the Laity, 1898) & Maha Bodhi Journal (1892–1933)',
    'Richard Gombrich & Gananath Obeyesekere, Buddhism Transformed: Religious Change in Sri Lanka (Princeton University Press, 1988)',
    'Heinz Bechert, Buddhismus, Staat und Gesellschaft in den Ländern des Theravāda-Buddhismus (3 vols., 1966–1973)',
    'David L. McMahan, The Making of Buddhist Modernism (Oxford University Press, 2008)',
    'Robert H. Sharf, "Buddhist Modernism and the Rhetoric of Meditative Experience" (Numen, 1995)',
    'Taixu (太虛), Zhengli Sengqie Zhidu Lun (整理僧伽制度論, On Reforming the Sangha System, 1915) & Rensheng Fojiao (人生佛教, Buddhism for Human Life, 1928)',
    'Yinshun (印順), Fofa Gailun (佛法概論, Introduction to the Buddhadharma, 1949) & Qili Qiji zhi Renjian Fojiao (契理契機之人間佛教, 1989)',
    'Don A. Pittman, Toward a Modern Chinese Buddhism: Taixu’s Reforms (University of Hawai‘i Press, 2001)',
    'Ingrid Jordt, Burma’s Mass Lay Meditation Movement: Buddhism and the Cultural Construction of Power (Ohio University Press, 2007)',
    'Anne M. Blackburn, Locations of Buddhism: Colonialism and Modernity in Sri Lanka (University of Chicago Press, 2010)',
    'Bhikkhu Bodhi, "A Look at the Kalama Sutta" (Buddhist Publication Society, Bodhi Leaves No. 109, 1988)',
  ],
  etymologyLexicon: [
    {
      term: 'Vipassanā (Modern Lay Usage)',
      transliteration: 'विपस्सना / विपश्यना (Pāli: vipassanā; Skt: vipaśyanā)',
      tradition: 'Theravāda / Burmese Mass Meditation Movement',
      meaning:
        'Literally "clear-seeing" or insight into impermanence, suffering, and non-self; in 20th-century Burmese reformism (Ledi, Mahāsī, U Ba Khin, Goenka), repackaged as a standardized, non-jhānic, lay-accessible contemplative technique.',
      source: 'Mahāsatipaṭṭhāna Sutta (DN 22); Ledi Sayadaw, Vipassanā Dīpanī (c. 1914)',
      contrastTerm: 'Samatha-yānika (Calm-abiding vehicle requiring jhāna first)',
      teachingCue:
        'Distinguish classical Pāli vipassanā (paired with samatha within monastic training) from modern "vipassanā-only" 10-day lay retreat formats.',
    },
    {
      term: 'Rensheng Fojiao (人生佛教)',
      transliteration: '人生佛教 (Buddhism for Human Life)',
      tradition: 'Republican-Era Chinese Mahāyāna Reform (Taixu)',
      meaning:
        'Taixu’s 1928 programmatic slogan redirecting Chinese Buddhism away from funerary services for ghosts and the dead (guishen fojiao) toward ethical cultivation, education, and social welfare in this present human life.',
      source: 'Taixu, "Rensheng Fojiao de Shuoming" (1928)',
      contrastTerm: 'Guishen Fojiao (鬼神佛教, Buddhism for Ghosts and Spirits)',
      teachingCue:
        'Note that Taixu coined rensheng fojiao first (1928) before also using renjian fojiao (1933), which Yinshun later systematized.',
    },
    {
      term: 'Guishen Fojiao (鬼神佛教)',
      transliteration: '鬼神佛教 (Buddhism of Ghosts and Spirits)',
      tradition: 'Taixu’s Polemical Critique of Late-Imperial Chinese Buddhism',
      meaning:
        'Taixu’s pejorative label for late-Qing and Republican monasticism reduced to paid chanting for ancestors, funeral rituals, and apotropaic magic, which made the sangha vulnerable to modernist and state charges of superstition.',
      source: 'Taixu, Complete Works (Taixu Dashi Quanshu)',
      contrastTerm: 'Renjian Fojiao (人間佛教, Buddhism for the Human World)',
      teachingCue:
        'Show how Taixu’s critique mirrors Protestant anti-ritualism from within a Mahāyāna Bodhisattva framework.',
    },
    {
      term: 'Renjian Jingtu (人間淨土)',
      transliteration: '人間淨土 (Pure Land in the Human World)',
      tradition: 'Chinese Humanistic Buddhism (Taixu / Yinshun / Dharma Drum)',
      meaning:
        'Reinterpretation of Pure Land aspiration: rather than passively awaiting rebirth in Amitābha’s Western Sukhāvatī after death, Buddhists transform this very human realm through ethical, educational, and compassionate action.',
      source: 'Taixu, "Jianshe Renjian Jingtu Lun" (On Establishing a Pure Land in the Human World, 1926)',
      contrastTerm: 'Other-worldly Sukhāvatī escapism (wangsheng xifang)',
      teachingCue:
        'Explain that Taixu did not abolish Pure Land devotion; he immanentized its teleology into social Bodhisattva practice.',
    },
    {
      term: 'Upāsaka / Lay Laicization',
      transliteration: 'उपासक (Pāli/Skt: upāsaka; fem. upāsikā)',
      tradition: 'Classical Vinaya vs. Buddhist Modernism',
      meaning:
        'Traditionally a lay supporter who takes the Three Refuges and Five Precepts while sustaining the monastic sangha for merit (puñña); under Buddhist modernism, elevated into an autonomous scriptural reader, meditator, and Dharma teacher.',
      source: 'Gombrich & Obeyesekere, Buddhism Transformed (1988)',
      contrastTerm: 'Bhikkhu-centric soteriological division of labor',
      teachingCue:
        'Track the shift from "laity gives dāna for rebirth, monks meditate for nibbāna" to "householders pursue stream-entry in 10-day retreats."',
    },
    {
      term: 'Psychologization',
      transliteration: 'Psychologization (Modernist Hermeneutic)',
      tradition: 'Global Buddhist Modernism (McMahan)',
      meaning:
        'The translation of Buddhist cosmology, karma, deities, and soteriological states (like nirvāṇa or the six realms) into internal psychological states, cognitive habits, and therapeutic well-being.',
      source: 'David L. McMahan, The Making of Buddhist Modernism (2008), ch. 2–3',
      contrastTerm: 'Cosmological / Ontological literalism in premodern canons',
      teachingCue:
        'Ask students: when "hungry ghosts" become metaphors for addiction, what is gained clinically and what is altered philosophically?',
    },
    {
      term: 'Fofa Gailun (佛法概論)',
      transliteration: '佛法概論 (Introduction to the Buddhadharma)',
      tradition: 'Postwar Taiwanese Neo-Madhyamaka (Yinshun)',
      meaning:
        'Yinshun’s landmark 1949 treatise reconstructing Buddhism around the early Āgamas (especially Saṃyuktāgama) and Nāgārjuna’s emptiness, challenging traditional Chinese panjiao hierarchies that subordinated early Buddhism as "Hīnayāna."',
      source: 'Yinshun, Fofa Gailun (1949)',
      contrastTerm: 'Traditional Tiantai / Huayan five-period panjiao',
      teachingCue:
        'Highlight the political irony: Yinshun’s 1949 book was briefly suspected of "pro-communist" materialism by conservative KMT monks in Taiwan because it stressed human-world history over eternal mind.',
    },
  ],
  progressionLadder: [
    {
      tier: 'Basic',
      focus: 'Historical Figures, Colonial Catalysts & Core Reform Slogans',
      competency:
        'Identify the key actors (Burnouf, Rhys Davids, Olcott, Dharmapala, Ledi Sayadaw, Mahāsī Sayadaw, Goenka, Taixu, Yinshun), foundational dates (1873 Pānadura, 1881 PTS & Catechism, 1891 Maha Bodhi, 1893 Chicago), and basic meanings of Protestant Buddhism, dry insight, and renjian fojiao.',
      diagnosticCheck:
        'Can you explain why both Sri Lankan and Burmese revivals accelerated in direct response to British colonial rule and Christian missionary challenges?',
    },
    {
      tier: 'Intermediate',
      focus: 'Structural Mechanics of Modernization & Laicization',
      competency:
        'Trace how colonial textualization fed Asian Protestant Buddhism, how Burmese monastic scholars simplified Abhidhamma and satipaṭṭhāna for laypeople after the 1885 fall of Mandalay, and how Taixu’s Three Revolutions responded to late-Qing temple confiscations.',
      diagnosticCheck:
        'Can you distinguish Mahāsī Sayadaw’s abdominal noting from U Ba Khin/Goenka’s body-scanning while locating both inside the post-1885 Burmese lineage?',
    },
    {
      tier: 'Advanced',
      focus: 'Doctrinal Polemics, Panjiao Revisions & Hybridity Debates',
      competency:
        'Analyze Yinshun’s critique of "True Permanent Mind" (tathāgatagarbha) as crypto-Ātman monism, Robert Sharf’s critique of the modernist "rhetoric of experience," and Gregory Schopen’s archaeological challenge to textualized Buddhology.',
      diagnosticCheck:
        'Can you articulate why Yinshun’s return to the Āgamas and Nāgārjuna differs philosophically from both Theravāda fundamentalism and Kyoto/Hakama Critical Buddhism?',
    },
    {
      tier: 'Expert',
      focus: 'Historiographical & Normative Evaluation of Buddhist Modernism',
      competency:
        'Evaluate David McMahan’s hybridity thesis against essentialist "pure vs. corrupted" binaries, diagnose hidden Protestant/Romantic presuppositions in contemporary mindfulness and secular Buddhism, and reconstruct cross-regional parallels between Sri Lanka, Burma, and China.',
      diagnosticCheck:
        'Can you audit a contemporary Dharma talk or translation to isolate which elements derive from premodern canonical traditions versus 19th-century Orientalism, Romanticism, or clinical psychology?',
    },
  ],
  coreConcepts: [
    {
      id: 'bmr-colonial-textualization-core',
      name: 'Colonial Textualization & the Myth of "Pure Original Buddhism"',
      tier: 'Basic',
      subfield: 'colonial-textualization',
      definition:
        'The 19th-century European scholarly habit of constructing "authentic Buddhism" entirely out of edited Pāli and Sanskrit texts in London, Paris, and Oxford while dismissing living Asian monastic ritual, relic devotion, and merit-making as degenerate "priestcraft."',
      intuitiveAnalogy:
        'Like judging a living cuisine solely by reading an ancient cookbook in a museum while calling every actual chef in the country a fraud.',
      mechanism:
        'Victorian philologists projected Protestant sola scriptura and anti-Catholicism onto Asia: the Buddha was cast as a rationalist anti-ritual "Luther of India," ancient texts were treated as pristine, and contemporary Asian practice was framed as a fall from grace needing Western scholarly rescue.',
      nuanceAndEdgeCases:
        'Textualization was not merely a Western imposition; Asian elites like Dharmapala and King Mongkut strategically adopted Western philological prestige to reform their own sanghas and counter Christian missionaries.',
      argueAndTeachPlaybook:
        'Pair Philip Almond’s The British Discovery of Buddhism (1988) with Gregory Schopen’s epigraphic evidence (1991) showing that actual Indian monks made relic donations and transferred merit from the earliest stone inscriptions onward.',
      linkedConceptIds: ['burnouf-orientalist-philology', 'rhys-davids-pts-primitivism', 'schopen-archaeology-vs-texts'],
      linkedSuiteIds: ['buddhavacana-nikayas', 'councils-and-canonization'],
      primarySource: 'Philip C. Almond, The British Discovery of Buddhism (1988); Gregory Schopen (1991)',
      recallAnchor: 'Cookbook in London vs. kitchen in Colombo: texts elevated, living ritual demoted.',
    },
    {
      id: 'bmr-olcott-buddhist-catechism-core',
      name: 'Olcott’s Buddhist Catechism & Ecumenical Creed-Making',
      tier: 'Basic',
      subfield: 'olcott-theosophical-universalism',
      definition:
        'Henry Steel Olcott’s 1881 question-and-answer primer—vetted by Ven. Hikkaḍuvē Sumaṅgala—that packaged Buddhism into a portable, anti-superstitious, Protestant-style catechism for Sri Lankan schools and global readers.',
      intuitiveAnalogy:
        'Pouring Theravāda wine into a Presbyterian Sunday-school bottle so Sinhala children could defend their faith against missionary schools.',
      mechanism:
        'By adopting the Christian catechism format, pairing it with modern schooling (Buddhist Theosophical Society) and the 1891 Fourteen Fundamental Buddhistic Beliefs, Olcott created a standardized "world religion" identity across Theravāda and Mahāyāna.',
      nuanceAndEdgeCases:
        'Hikkaḍuvē Sumaṅgala initially objected to Olcott’s Theosophical glosses on nirvāṇa and occult "auras," proving that Sinhala monastics actively negotiated and constrained Olcott’s universalism rather than passively obeying him.',
      argueAndTeachPlaybook:
        'Show how modern "Buddhism in 10 bullet points" summaries descend directly from Olcott’s 1881–1891 creedal standardization.',
      linkedConceptIds: ['theosophical-panadura-alliance', 'fourteen-fundamental-beliefs', 'pan-buddhist-ecumenical-turn'],
      linkedSuiteIds: ['buddhist-modernism-reform', 'buddhavacana-nikayas'],
      primarySource: 'Henry Steel Olcott, A Buddhist Catechism (1881); Stephen Prothero, The White Buddhist (1996)',
      recallAnchor: '1881 Catechism: Christian pedagogical form repurposed for anti-colonial Buddhist defense.',
    },
    {
      id: 'bmr-dharmapala-anagarika-ideal',
      name: 'Dharmapala’s Anagārika Vocation & Protestant Buddhism',
      tier: 'Intermediate',
      subfield: 'dharmapala-protestant-buddhism',
      definition:
        'Anagārika Dharmapala’s invention of a celibate, white-clad, politically active lay-renunciant role ("homeless one" without monastic ordination) that spearheaded global Dharma advocacy, Bodh Gaya reclamation, and Sinhala bourgeois moral reform.',
      intuitiveAnalogy:
        'A religious special-ops agent operating between the monastery and the modern civic square—free from vinaya restrictions on handling money and politics, yet commanding ascetic moral authority.',
      mechanism:
        'Dharmapala fused anti-Christian polemic with Victorian puritanism (Gihi Vinaya, 1898), elevating lay scriptural study and meditation while criticizing village monks as lazy, thus collapsing the traditional lay-monastic division of labor.',
      nuanceAndEdgeCases:
        'While celebrated at the 1893 Chicago World’s Parliament of Religions as a universalist sage, Dharmapala’s vernacular Sinhala writings also cultivated exclusionary Sinhala-Buddhist ethno-nationalism.',
      argueAndTeachPlaybook:
        'Use Gombrich & Obeyesekere’s double sense of "Protestant Buddhism": it protests against Christian dominance while structurally imitating Protestant lay individualism and work ethic.',
      linkedConceptIds: ['bodh-gaya-mahabodhi-reclamation', 'monastic-lay-boundary-collapse', 'gihi-vinaya-bourgeois-ethics'],
      linkedSuiteIds: ['ambedkar-navayana-liberation', 'engaged-buddhism-ecophilosophy'],
      primarySource: 'Anagārika Dharmapala, Gihi Vinaya (1898); Gombrich & Obeyesekere, Buddhism Transformed (1988)',
      recallAnchor: 'White robe, no razor, global podium: neither householder nor bhikkhu.',
    },
    {
      id: 'bmr-ledi-sayadaw-lay-abhidhamma',
      name: 'Ledi Sayadaw’s Lay Abhidhamma & Sāsana Preservation',
      tier: 'Intermediate',
      subfield: 'burmese-mass-vipassana',
      definition:
        'Burmese scholar-monk Ledi Sayadaw’s revolutionary campaign after the 1885 British annexation of Upper Burma to teach Abhidhamma philosophy and vipassanā insight directly to ordinary laypeople in vernacular Burmese.',
      intuitiveAnalogy:
        'When the royal fortress fell, Ledi distributed the crown jewels of monastic Abhidhamma into every village household so the Dharma could survive without a king.',
      mechanism:
        'Fearing the prophesied decline of the sāsana without royal patronage, Ledi composed concise Burmese manuals (paramattha saṅkhepa, vipassanā dīpanī) and founded lay study associations, arguing that direct insight into ultimate realities (nāma-rūpa) was both urgent and possible for householders.',
      nuanceAndEdgeCases:
        'Ledi was no secular modernist: he remained a deeply traditional Theravāda cosmological thinker who defended kamma, rebirth, and monastic vinaya, even as his pedagogy unleashed modern mass lay meditation.',
      argueAndTeachPlaybook:
        'Cite Erik Braun’s The Birth of Insight (2013) to show that mass vipassanā began as a conservative monastic crisis-response to British conquest, not as a Western wellness import.',
      linkedConceptIds: ['konbaung-fall-sasana-crisis', 'u-ba-khin-imc-body-scan', 'goenka-nonsectarian-art-of-living'],
      linkedSuiteIds: ['theravada-abhidhamma', 'early-buddhist-praxis'],
      primarySource: 'Ledi Sayadaw, Vipassanā Dīpanī (c. 1914); Erik Braun, The Birth of Insight (2013)',
      recallAnchor: '1885 Mandalay falls -> Ledi hands Abhidhamma & vipassanā to the laity.',
    },
    {
      id: 'bmr-mahasi-dry-insight-method',
      name: 'Mahāsī Sayadaw’s Dry-Insight (Sukkhavipassaka) Noting',
      tier: 'Intermediate',
      subfield: 'burmese-mass-vipassana',
      definition:
        'The standardized satipaṭṭhāna meditation protocol systematized by Mahāsī Sayadaw (building on Mingun Jetawun Sayadaw), using continuous mental noting of the rising and falling abdomen to cultivate vipassanā without prior mastery of absorption (jhāna).',
      intuitiveAnalogy:
        'Skipping the heavy scaffolding of deep trance-states and stepping straight onto an express elevator of moment-to-moment sensory observation.',
      mechanism:
        'Grounded in the Visuddhimagga’s "bare-insight" (sukkhavipassaka) path and momentary concentration (khaṇika-samādhi), Mahāsī’s centers mapped meditators’ experiences onto the classical sixteen insight-knowledges (vipassanā-ñāṇa) within intensive multi-week retreats.',
      nuanceAndEdgeCases:
        'Traditional Sri Lankan and Thai forest critics objected that omitting appanā-samādhi (jhāna) deviated from the Nikāyas and risked mistaking psychological agitation for genuine insight.',
      argueAndTeachPlaybook:
        'Contrast Mahāsī’s "mental noting + momentary concentration" with U Ba Khin/S.N. Goenka’s "silent body-scanning of vedanā" as twin Burmese exports that shaped global mindfulness.',
      linkedConceptIds: ['mingun-jetawun-satipatthana', 'sixth-council-state-meditation', 'u-ba-khin-imc-body-scan'],
      linkedSuiteIds: ['early-buddhist-praxis', 'theravada-abhidhamma'],
      primarySource: 'Mahāsī Sayadaw, Practical Insight Meditation & Progress of Insight',
      recallAnchor: 'Rising-falling belly + khaṇika-samādhi = dry-insight expressway for lay retreats.',
    },
    {
      id: 'bmr-taixu-rensheng-renjian-shift',
      name: 'Taixu’s Rensheng & Renjian Fojiao (Human-World Buddhism)',
      tier: 'Intermediate',
      subfield: 'taixu-renjian-fojiao',
      definition:
        'Master Taixu’s 1920s–1940s doctrinal and institutional reform program shifting Chinese Mahāyāna from funerary services for the dead (guishen fojiao) toward ethical cultivation, modern education, and building a Pure Land in the human world (renjian jingtu).',
      intuitiveAnalogy:
        'Closing down a ghost-insurance agency and reopening it as a university, hospital, and civic Bodhisattva training center.',
      mechanism:
        'Facing temple seizures (miaochan xingxue) and modernist mockery, Taixu proposed "Three Revolutions" (doctrine, organization, property), arguing that becoming a complete human being through the Five Precepts and Ten Good Deeds is the direct foundation of Buddhahood.',
      nuanceAndEdgeCases:
        'Taixu’s institutional reforms largely failed in war-torn mainland China during his lifetime, yet his blueprint bore massive fruit in postwar Taiwan through Tzu Chi, Fo Guang Shan, and Dharma Drum Mountain.',
      argueAndTeachPlaybook:
        'Explain Taixu’s famous couplet: "Perfecting humanity is the foundation of Buddhahood" (人成即佛成)—it bridges Confucian moral humanism with Mahāyāna Bodhisattva ethics.',
      linkedConceptIds: ['miaochan-xingxue-temple-crisis', 'taixu-three-revolutions', 'guishen-vs-rensheng-fojiao'],
      linkedSuiteIds: ['chinese-buddhist-schools', 'engaged-buddhism-ecophilosophy'],
      primarySource: 'Taixu, Zhengli Sengqie Zhidu Lun (1915) & Rensheng Fojiao (1928)',
      recallAnchor: 'From guishen (ghosts) to rensheng/renjian (human life/world): Taixu’s Taiwan-bound blueprint.',
    },
    {
      id: 'bmr-yinshun-human-world-madhyamaka',
      name: 'Yinshun’s Neo-Madhyamaka Critique of True Permanent Mind',
      tier: 'Advanced',
      subfield: 'yinshun-neo-madhyamaka',
      definition:
        'Ven. Yinshun’s philosophical re-grounding of Taixu’s Humanistic Buddhism through a three-stream panjiao that elevates the early Āgamas and Nāgārjuna’s Prāsaṅgika emptiness while critiquing East Asian tathāgatagarbha ("True Permanent Mind") orthodoxy as a concession to Ātman-like substantialism.',
      intuitiveAnalogy:
        'Scraping off centuries of metaphysical gold-leaf from a statue to recover the load-bearing structural frame of dependent origination.',
      mechanism:
        'In Fofa Gailun (1949) and Zhongguan Jinlun (1949), Yinshun argued that "the Buddhas appear in the human world" (諸佛世尊皆出人間), and that equating emptiness with dependent origination (緣起性空) restores ethical urgency in history rather than resting in an eternal cosmic Mind.',
      nuanceAndEdgeCases:
        'Unlike Japan’s Critical Buddhism (Hakamaya and Matsumoto), which declared tathāgatagarbha "not Buddhism" outright, Yinshun treated it as a skillful pedagogical expedient (upāya) for timid beings—inferior in ultimate truth to Nāgārjuna, yet still part of Mahāyāna.',
      argueAndTeachPlaybook:
        'Keep Yinshun’s three-stream order sharp: (1) Emptiness-Only of the Āgamas & Madhyamaka (highest), (2) Consciousness-Only (Yogācāra), (3) True Permanent Mind (tathāgatagarbha—most prone to Ātman-drift).',
      linkedConceptIds: ['yinshun-three-streams-panjiao', 'zhenchang-weixin-atman-critique', 'samyuktagama-buddhavacana-anchor'],
      linkedSuiteIds: ['nagarjuna-madhyamaka', 'tathagatagarbha-synthesis'],
      primarySource: 'Yinshun, Fofa Gailun (1949) & Chengfo zhi Dao (The Way to Buddhahood, 1960)',
      recallAnchor: 'Āgamas + Nāgārjuna > Tathāgatagarbha: Yinshun’s philosophical spine for renjian fojiao.',
    },
    {
      id: 'bmr-mcmahan-hybrid-modernism',
      name: 'McMahan’s Tri-Engine Model of Buddhist Modernism',
      tier: 'Advanced',
      subfield: 'mcmahan-buddhist-modernism',
      definition:
        'David McMahan’s analytical framework defining global Buddhist modernism not as a Western corruption or a recovered essence, but as a novel hybrid forged by three interacting cultural engines: demythologization, detraditionalization, and psychologization.',
      intuitiveAnalogy:
        'Like jazz—impossible without both West African rhythmic lineages and European harmonic instruments, yet genuinely a new, living musical tradition rather than a "fake" version of either.',
      mechanism:
        'Western Romanticism, Transcendentalism, and scientific naturalism cross-pollinated with Asian anti-colonial reformism, stripping away cosmological gods/hells (demythologization), elevating individual conscience over monastic authority (detraditionalization), and recoding karma/nirvāṇa as inner mental health (psychologization).',
      nuanceAndEdgeCases:
        'McMahan stresses that Buddhist modernism is co-authored by Asian reformers (Dharmapala, Soyen Shaku, Suzuki, Taixu, Dalai Lama) and Westerners alike—not a one-way Western imposition.',
      argueAndTeachPlaybook:
        'Use McMahan’s tri-engine diagnostic whenever someone asks whether secular mindfulness is "real Buddhism"—shift the question from essentialism to historical genealogy.',
      linkedConceptIds: ['bechert-buddhistischer-modernismus', 'demythologization-engine', 'psychologization-therapeutic-dharma'],
      linkedSuiteIds: ['neuroscience-secular-ai-now', 'analytic-buddhist-philosophy'],
      primarySource: 'David L. McMahan, The Making of Buddhist Modernism (2008)',
      recallAnchor: 'Demythologization + Detraditionalization + Psychologization = co-authored hybrid modernity.',
    },
    {
      id: 'bmr-kalama-sutta-modernist-canon',
      name: 'The Kālāma Sutta as the "Charter of Free Inquiry"',
      tier: 'Expert',
      subfield: 'mcmahan-buddhist-modernism',
      definition:
        'The modernist elevation of the Kesamutti (Kālāma) Sutta (AN 3.65) into a proto-Enlightenment manifesto for empirical skepticism and autonomous reason, often detached from its canonical context of moral pragmatism and rebirth.',
      intuitiveAnalogy:
        'Quoting one sentence of a judge’s ruling about "checking the evidence yourself" while skipping the next paragraph where the judge upholds the moral law.',
      mechanism:
        'Modernist apologists from Dharmapala to secular Buddhists cite the Buddha’s advice against blind reliance on tradition (anussava) or scripture (piṭakasampadā) as proof that Buddhism is a "scientific" religion of personal testing—ignoring that the sutta also instructs the Kālāmas to rely on "the wise" (viññū) and offers the "Four Solaces" explicitly presupposing kamma and rebirth.',
      nuanceAndEdgeCases:
        'Bhikkhu Bodhi (1988) famously cautioned that the Kālāma Sutta does not endorse relativistic "believe whatever feels good to you" individualism, nor does it reject faith (saddhā) after investigation.',
      argueAndTeachPlaybook:
        'Have students read AN 3.65 in full: point out both the epistemic caution against dogmatism and the normative anchor in greed/hatred/delusion and the Four Solaces.',
      linkedConceptIds: ['scientific-buddhism-apologetics', 'detraditionalization-individualism', 'sharf-rhetoric-of-experience'],
      linkedSuiteIds: ['buddhavacana-nikayas', 'neuroscience-secular-ai-now'],
      primarySource: 'Kesamutti Sutta (AN 3.65); Bhikkhu Bodhi, "A Look at the Kalama Sutta" (1988)',
      recallAnchor: 'AN 3.65: anti-dogmatic investigation, yes; relativistic "do your own truth," no.',
    },
  ],
  conceptualChains: [
    {
      id: 'bmr-chain-orientalism-to-panadura',
      title: 'From European Philology to the Sri Lankan Revival',
      subfield: 'colonial-textualization',
      arcSummary:
        'How 19th-century European manuscript-hunting inadvertently armed colonized Sinhala monastics and lay reformers with the prestige of "scientific" antiquity against Christian missionaries.',
      synthesisTakeaway:
        'Colonial philology did not stay locked in European libraries; colonized Buddhists weaponized its textual authority to dismantle missionary superiority.',
      linkedConceptIds: ['bmr-colonial-textualization-core', 'bmr-olcott-buddhist-catechism-core', 'bmr-dharmapala-anagarika-ideal'],
      steps: [
        {
          stepNumber: 1,
          label: 'Manuscript Extraction',
          thinkerOrText: 'Brian Houghton Hodgson & Eugène Burnouf (1820s–1844)',
          claim: 'Nepalese Sanskrit manuscripts dispatched to Paris enable Burnouf to define Indian Buddhism as an ancient textual-philosophical system.',
          transitionWhy: 'Once "authentic Buddhism" is equated with ancient texts, British scholars turn to Ceylon’s Pāli canon as an even earlier baseline.',
        },
        {
          stepNumber: 2,
          label: 'Pāli Primitivism & Protestant Lens',
          thinkerOrText: 'T.W. Rhys Davids & Pali Text Society (1881)',
          claim: 'Romanized editions and English translations of the Nikāyas portray Gotama as a rationalist anti-ritual reformer.',
          transitionWhy: 'Printed Pāli texts circulate back to Colombo and Galle, giving Sinhala monastics a standardized canonical arsenal.',
        },
        {
          stepNumber: 3,
          label: 'The Pānadura Debate',
          thinkerOrText: 'Ven. Migettuvatte Guṇānanda vs. Rev. David de Silva (1873)',
          claim: 'Armed with vernacular printing presses and sharp scriptural counter-arguments, Guṇānanda publicly defeats Christian missionaries before thousands.',
          transitionWhy: 'English transcripts of the debate reach New York, attracting Colonel Olcott and Madame Blavatsky to Ceylon.',
        },
        {
          stepNumber: 4,
          label: 'Catechism & Civic Institutions',
          thinkerOrText: 'Henry Steel Olcott (1881) & Anagārika Dharmapala (1891)',
          claim: 'Olcott’s Buddhist Catechism and Dharmapala’s Maha Bodhi Society institutionalize lay education, the Buddhist Flag, and global Dharma advocacy.',
          transitionWhy: 'Anti-colonial defense solidifies into a permanent "Protestant Buddhist" civic identity.',
        },
      ],
    },
    {
      id: 'bmr-chain-burma-royal-to-global',
      title: 'From the Fall of Mandalay to Global 10-Day Retreats',
      subfield: 'burmese-mass-vipassana',
      arcSummary:
        'The century-long institutional trajectory by which a Burmese monastic crisis-response to British conquest became a secularized global meditation industry.',
      synthesisTakeaway:
        'Modern lay vipassanā was born out of cosmological urgency to save the sāsana, before gradually shedding its cosmological framing in global transit.',
      linkedConceptIds: ['bmr-ledi-sayadaw-lay-abhidhamma', 'bmr-mahasi-dry-insight-method'],
      steps: [
        {
          stepNumber: 1,
          label: 'Collapse of Royal Patronage',
          thinkerOrText: 'British Annexation of Upper Burma & Exile of King Thibaw (1885)',
          claim: 'Without a Buddhist monarch to enforce vinaya and protect the sāsana, Burmese monks fear the rapid prophesied disappearance of the Dharma.',
          transitionWhy: 'If the monarchy cannot guard the Dharma, ordinary householders must become its living guardians.',
        },
        {
          stepNumber: 2,
          label: 'Lay Abhidhamma & Insight Manuals',
          thinkerOrText: 'Ledi Sayadaw (1890s–1914)',
          claim: 'Ledi translates abstruse Abhidhamma and vipassanā principles into accessible Burmese prose and poetry for lay study societies.',
          transitionWhy: 'Once laypeople believe they can cultivate insight, they need practical, repeatable meditation methods outside monasteries.',
        },
        {
          stepNumber: 3,
          label: 'Standardized Dry-Insight Retreats',
          thinkerOrText: 'Mingun Jetawun, Mahāsī Sayadaw & U Ba Khin (1930s–1950s)',
          claim: 'Centers introduce fixed 10-day to multi-week protocols (abdominal noting or body-scanning) bypassing years of samatha/jhāna training.',
          transitionWhy: 'Independent Burma’s Sixth Buddhist Council (1954–1956) gives Mahāsī state prestige, attracting international students.',
        },
        {
          stepNumber: 4,
          label: 'Non-Sectarian Global Export',
          thinkerOrText: 'S.N. Goenka (1969+) & Western Insight Meditation Society (1975)',
          claim: 'Goenka frames vipassanā as a universal "art of living" free of dogma, while Westerners like Kornfield, Goldstein, and Salzberg adapt Mahāsī-style retreats.',
          transitionWhy: 'A Burmese anti-colonial sāsana-rescue project becomes the template for modern global mindfulness.',
        },
      ],
    },
    {
      id: 'bmr-chain-china-crisis-to-neo-madhyamaka',
      title: 'From Temple Confiscations to Yinshun’s Neo-Madhyamaka',
      subfield: 'yinshun-neo-madhyamaka',
      arcSummary:
        'How Republican China’s existential threat to monastic property forced Taixu to reinvent institutional Buddhism, and how Yinshun supplied the rigorous doctrinal foundation.',
      synthesisTakeaway:
        'Taixu supplied the institutional and social vision of renjian fojiao; Yinshun supplied the canonical and Madhyamaka philosophy to sustain it.',
      linkedConceptIds: ['bmr-taixu-rensheng-renjian-shift', 'bmr-yinshun-human-world-madhyamaka'],
      steps: [
        {
          stepNumber: 1,
          label: 'Miaochan Xingxue Crisis',
          thinkerOrText: 'Late-Qing & Republican State Confiscations (1898–1920s)',
          claim: 'Reformist officials seize monasteries to fund modern schools, attacking monks as unproductive parasites performing ghost-rituals.',
          transitionWhy: 'To survive, Chinese Buddhism must prove its educational, ethical, and civic value in the modern nation-state.',
        },
        {
          stepNumber: 2,
          label: 'Taixu’s Three Revolutions & Rensheng Fojiao',
          thinkerOrText: 'Master Taixu (1915–1933)',
          claim: 'Taixu calls for monastic modernization, modern seminaries (Wuchang), and a shift from guishen fojiao to rensheng/renjian fojiao.',
          transitionWhy: 'Yet Taixu’s institutional activism still relies eclectically on traditional Chinese tathāgatagarbha and Yogācāra metaphysics.',
        },
        {
          stepNumber: 3,
          label: 'Yinshun’s Critical Return to the Āgamas',
          thinkerOrText: 'Ven. Yinshun, Fofa Gailun & Zhongguan Jinlun (1949)',
          claim: 'Yinshun critiques "True Permanent Mind" monism as an Ātman-like drift and re-centers Buddhism on early Āgama dependent origination and Nāgārjuna.',
          transitionWhy: 'If all phenomena—including Buddhahood—arise dependently in history, then ethical action in the human world is soteriologically indispensable.',
        },
        {
          stepNumber: 4,
          label: 'Taiwanese Institutional Flourishing',
          thinkerOrText: 'Zhengyan (Tzu Chi), Xingyun (Fo Guang Shan), Shengyan (Dharma Drum)',
          claim: 'Postwar Taiwanese Buddhist orders realize Taixu’s and Yinshun’s human-world Bodhisattva ideal in hospitals, universities, and global disaster relief.',
          transitionWhy: 'Humanistic Buddhism becomes the dominant paradigm of modern Sinophone Buddhism.',
        },
      ],
    },
  ],
  argumentReconstructions: [
    {
      id: 'bmr-arg-schopen-protestant-presuppositions',
      title: 'Schopen’s Archaeological Critique of Textualized Buddhology',
      subfield: 'colonial-textualization',
      proponent: 'Gregory Schopen',
      sourceWork: '"Archaeology and Protestant Presuppositions in the Study of Indian Buddhism" (1991)',
      premises: [
        '1. Nineteenth- and twentieth-century scholars systematically privileged surviving edited manuscripts over contemporaneous inscriptions, stūpa remains, and donor records.',
        '2. This preference rests on an unexamined Protestant assumption that "real religion" resides in canonical words and inner belief rather than material ritual.',
        '3. Earliest datable Indian Buddhist inscriptions (e.g., Aśokan, Bhārhut, Sāñcī, Mathurā) overwhelmingly show monks and nuns participating in relic veneration, image worship, and merit-transfer for deceased parents.',
      ],
      bridgeRule:
        'Where textual ideals and datable material evidence conflict regarding what historical Buddhists actually practiced, contemporaneous epigraphy is a more direct witness than late-copied manuscripts.',
      conclusion:
        'The textbook portrait of early Indian monks as purely rationalist, anti-ritual meditators is a modern Protestant projection rather than an empirical historical reality.',
      steelmanVersion:
        'Even if canonical texts prescribe austere meditation as the highest ideal, the living sangha from its earliest recoverable centuries integrated relic cult and merit-transfer into monastic life.',
      classicObjection:
        'Canonical texts still represent the normative ideals and oral traditions of the earliest generations, whereas inscriptions only record public donations by wealthy or popular factions.',
      counterReply:
        'Over half the donors in early Indian Buddhist inscriptions are themselves ordained bhikṣus, bhikṣuṇīs, and learned tripiṭaka masters—proving these rituals were central to elite monasticism, not mere lay concessions.',
      seminarDebateMove:
        'When a peer says "Buddhism originally had no rituals," ask: "Which century’s inscriptions prove that, or are we trusting 19th-century London editions of 18th-century palm-leaf copies?"',
      teachingAnalogy:
        'Reconstructing medieval Christianity solely from Thomas Aquinas’s Summa while ignoring every cathedral, reliquary, and tombstone in Europe.',
    },
    {
      id: 'bmr-arg-taixu-guishen-to-renjian',
      title: 'Taixu’s Argument Against Funerary Commercialism (Guishen Fojiao)',
      subfield: 'taixu-renjian-fojiao',
      proponent: 'Master Taixu (太虛)',
      sourceWork: 'Rensheng Fojiao (1928) & Zhengli Sengqie Zhidu Lun (1915)',
      premises: [
        '1. Late-imperial Chinese monasticism became economically dependent on performing paid funerary rites for ghosts and the dead (guishen fojiao).',
        '2. This dependency alienated modern intellectuals, invited state confiscation of temples (miaochan xingxue), and obscured the Bodhisattva path of wisdom and compassion.',
        '3. According to Mahāyāna scriptures, Buddhahood is achieved by perfecting human moral character and benefiting sentient beings in this world.',
      ],
      bridgeRule:
        'Any institutional form of Buddhism that undermines both its social credibility and its core Bodhisattva soteriology must be reformed back to human-centered ethical and educational praxis.',
      conclusion:
        'Chinese Buddhism must abandon commercialized ghost-ritualism and reorganize around "Buddhism for Human Life" (rensheng fojiao) and "Buddhism for the Human World" (renjian fojiao).',
      steelmanVersion:
        'Taixu does not deny rebirth or karmic continuity; rather, he argues that the human realm is the decisive ethical fulcrum where Bodhisattvas cultivate the six perfections.',
      classicObjection:
        'Traditionalist monks like Yinguang warned that sidelining funerary and Pure Land devotion risks turning Buddhism into secular Confucian humanism and cutting off ordinary villagers’ primary spiritual solace.',
      counterReply:
        'Taixu retained Pure Land practice by reinterpreting it as "Pure Land in the Human World" (renjian jingtu)—uniting devotional aspiration with active compassionate service.',
      seminarDebateMove:
        'Point out that Taixu’s critique of "ghost-Buddhism" was simultaneously a survival strategy against Republican temple seizures and an internal Mahāyāna revival.',
      teachingAnalogy:
        'A hospital that started out curing the living but ended up making all its revenue selling funeral wreaths—until a reformer insists on reopening the medical wards.',
    },
    {
      id: 'bmr-arg-sharf-rhetoric-of-experience',
      title: 'Sharf’s Critique of the Modernist "Rhetoric of Experience"',
      subfield: 'mcmahan-buddhist-modernism',
      proponent: 'Robert H. Sharf',
      sourceWork: '"Buddhist Modernism and the Rhetoric of Meditative Experience" (Numen, 1995)',
      premises: [
        '1. Modernist apologists (from D.T. Suzuki to vipassanā promoters) claim that Buddhism’s core is a private, non-conceptual "meditative experience" independent of dogma and ritual.',
        '2. Historically, premodern Buddhist texts rarely treat "inner subjective experience" as an autonomous epistemic court; rather, meditation was embedded in liturgical, ethical, and scholastic training.',
        '3. When modernists elevate "pure experience" as the universal essence of religion, they borrow William James’s and Romanticism’s Protestant-derived category of "religious experience."',
      ],
      bridgeRule:
        'If a supposedly timeless core ("pure meditative experience") relies on 19th-century Euro-American philosophical categories and obscures premodern liturgical praxis, it functions as a modernist ideological construct.',
      conclusion:
        'The claim that Buddhism is fundamentally about private "inner experience" rather than communal ritual and doctrine is a hallmark of Buddhist modernism, not an unmediated report of ancient Buddhism.',
      steelmanVersion:
        'Sharf does not claim premodern monks never meditated; he argues that modernists inverted the traditional relationship by making private subjective states the sole arbiter of Buddhist truth.',
      classicObjection:
        'The Pāli Nikāyas repeatedly emphasize "seeing for oneself" (ehipassiko, paccattaṃ veditabbo viññūhi) and first-person meditative states like the jhānas and nibbāna.',
      counterReply:
        'In the Nikāyas, "knowing and seeing" (ñāṇadassana) is strictly tethered to right view, vinaya, and doctrinal discernment of the Four Noble Truths—never a contentless, tradition-free "pure experience."',
      seminarDebateMove:
        'Distinguish carefully in debate: Sharf critiques the *rhetoric* of autonomous private experience as a modernist trope, without denying that contemplative practices transform cognition.',
      teachingAnalogy:
        'Treating a violin concerto as "pure acoustic emotion" while erasing the score, the conservatory training, and the concert hall.',
    },
  ],
  operationalAnalysis: {
    id: 'bmr-proto-modernist-genealogy-audit',
    title: 'Four-Step Genealogy Audit for Modernist Buddhist Claims',
    subfield: 'mcmahan-buddhist-modernism',
    purpose:
      'To dissect any contemporary Buddhist teaching, translation, or practice and separate premodern canonical roots from 19th–20th-century colonial, Protestant, Romantic, or scientific-therapeutic layers.',
    steps: [
      {
        phase: '1. Textual & Epigraphic Baseline Check',
        operation:
          'Ask whether the claim cites a premodern canonical/commentarial source in context or relies on a 19th-century "textualized" selection (e.g., isolated Kālāma Sutta quotes).',
        edgeCaseFailure:
          'Assuming that because a quote appears in the Pāli Canon, its modern individualistic framing is also ancient.',
      },
      {
        phase: '2. Protestant & Laicization Filter',
        operation:
          'Check whether monastic ritual, merit-transfer, and cosmological rebirth are minimized while lay scripturalism, anti-ritualism, and bourgeois moralism are elevated.',
        edgeCaseFailure:
          'Confusing "anti-colonial" with "non-Western"—missing how Dharmapala and Olcott absorbed Protestant forms while fighting Christian missionaries.',
      },
      {
        phase: '3. Lineage & Reformer Provenance',
        operation:
          'Trace contemplative or social claims to their specific 19th–20th-century institutional architects (Ledi, Mahāsī, U Ba Khin, Goenka, Taixu, Yinshun).',
        edgeCaseFailure:
          'Projecting 10-day dry-insight body-scanning or renjian fojiao social NGOs directly back onto Śākyamuni without historical mediation.',
      },
      {
        phase: '4. McMahan Tri-Engine Diagnosis',
        operation:
          'Tag whether the claim performs demythologization (dropping cosmology), detraditionalization (bypassing sangha authority), or psychologization (recoding states as therapy).',
        edgeCaseFailure:
          'Falling into the "pure vs. fake" binary instead of recognizing Buddhist modernism as a creative, historically situated hybrid.',
      },
    ],
    workedCase: {
      scenario:
        'A contemporary mindfulness app advertises: "The Buddha was a secular scientist who rejected all religion and ritual, teaching a 10-minute body scan based on the Kālāma Sutta to reduce workplace stress."',
      diagnosis:
        'Step 1 reveals selective Kālāma Sutta isolation (ignoring the Four Solaces and rebirth). Step 2 flags Protestant anti-ritualism. Step 3 traces the body-scan to U Ba Khin / S.N. Goenka’s 20th-century Burmese lay lineage. Step 4 identifies all three McMahan engines: demythologization ("secular"), detraditionalization ("rejected all religion"), and psychologization ("reduce workplace stress").',
    },
    applyInDebateOrTeaching:
      'Use this 4-step audit as a neutral diagnostic grid in seminars: it neither mocks modern mindfulness nor lets it masquerade as unmediated 5th-century BCE history.',
  },
  wisdomOutline: [
    'Colonial philology built "Buddhism" out of silent palm leaves in Europe, and colonized Buddhists turned that very canon into a shield against empire.',
    'Protestant Buddhism has two faces: it protests Christian missionary power while quietly adopting Christian forms—catechisms, lay preaching, and anti-ritual moralism.',
    'Mass vipassanā began not as a California wellness trend, but as Ledi Sayadaw’s 1885 emergency airlift of Abhidhamma to Burmese householders after the king fell.',
    'Taixu moved Chinese Buddhism from the cemetery to the city square; Yinshun gave that city square the structural steel of the Āgamas and Nāgārjuna.',
    'Beware the "pure vs. fake" trap: Buddhist modernism is neither the timeless essence of Gotama’s teaching nor a mere Western forgery—it is a co-authored global hybrid.',
    'When the Kālāma Sutta is quoted as "believe whatever works for you," half the sutta—and all of its moral accountability—has been left on the cutting-room floor.',
    'Studying Buddhist modernism teaches humility: even our sharpest critique of "modernist bias" stands inside the historical stream it analyzes.',
  ],
  connectionsAndPatterns: {
    recurringPatterns: [
      {
        name: 'Crisis-Driven Laicization',
        subfield: 'burmese-mass-vipassana',
        mechanics:
          'When royal or state patronage collapses (British annexation of Burma 1885; Qing fall and Republican temple seizures 1911+), monastic elites empower laypeople with previously guarded texts and practices to ensure Dharma survival.',
        canonicalExamples: ['Ledi Sayadaw’s lay Abhidhamma societies', 'Taixu’s lay Bodhisattva associations'],
        recognitionCue: 'Look for political loss of monastic patronage preceding sudden lay democratization.',
        teachingHook: 'Ask: did lay empowerment happen because monks were weak, or because they were desperate to save the Dharma?',
        linkedConceptIds: ['bmr-ledi-sayadaw-lay-abhidhamma', 'bmr-taixu-rensheng-renjian-shift'],
      },
      {
        name: 'Mimetic Resistance (Adversarial Borrowing)',
        subfield: 'dharmapala-protestant-buddhism',
        mechanics:
          'Anti-colonial reformers fiercely oppose Christian missionaries in doctrine while adopting missionary organizational tools: Sunday schools, catechisms, tracts, civic associations, and world-parliament speeches.',
        canonicalExamples: ['Olcott’s Buddhist Catechism (1881)', 'Dharmapala’s Gihi Vinaya (1898)', 'YMBA (Young Men’s Buddhist Association)'],
        recognitionCue: 'Spot Christian institutional vocabulary (catechism, Sunday school, YMBA) deployed to defeat Christianity.',
        teachingHook: 'Compare YMBA to YMCA to make mimetic resistance immediately visible.',
        linkedConceptIds: ['bmr-olcott-buddhist-catechism-core', 'bmr-dharmapala-anagarika-ideal'],
      },
      {
        name: 'Internal Panjiao Re-Ordering',
        subfield: 'yinshun-neo-madhyamaka',
        mechanics:
          'Modernizing thinkers invert traditional sectarian hierarchies (which placed late esoteric or mind-only texts at the apex) by elevating early historical strata (Nikāyas/Āgamas) plus Madhyamaka as the normative yardstick.',
        canonicalExamples: ['Yinshun’s three-stream panjiao', 'T.W. Rhys Davids’s Pāli primitivism (external parallel)'],
        recognitionCue: 'Watch for a return to "early texts" used to critique later metaphysical orthodoxy.',
        teachingHook: 'Contrast Yinshun’s Āgama+Nāgārjuna synthesis with Theravāda-only fundamentalism.',
        linkedConceptIds: ['bmr-yinshun-human-world-madhyamaka', 'bmr-colonial-textualization-core'],
      },
      {
        name: 'De-Cosmologizing Translation',
        subfield: 'mcmahan-buddhist-modernism',
        mechanics:
          'Translators and teachers quietly render cosmological realms, deities, and literal rebirth into psychological metaphors, cognitive habits, or scientific energies to win secular credibility.',
        canonicalExamples: ['Olcott’s "auras" and mesmerism', 'Therapeutic recoding of the six realms'],
        recognitionCue: 'Notice whenever karma becomes "psychological habit" and nibbāna becomes "stress-free flow."',
        teachingHook: 'Show how scientific apologetics changes shape every century—from 1880s ether/evolution to 2020s neuroscience.',
        linkedConceptIds: ['bmr-mcmahan-hybrid-modernism', 'bmr-kalama-sutta-modernist-canon'],
      },
    ],
    crossConnections: [
      {
        targetSuiteId: 'theravada-abhidhamma',
        targetSuiteTitle: 'Theravāda Abhidhamma',
        bridgeConcept: 'Dry-Insight (Sukkhavipassaka) & Khaṇika-samādhi',
        structuralParallel:
          'Modern Burmese mass vipassanā (Ledi, Mahāsī, U Ba Khin) did not invent its categories ex nihilo; it operationalized Buddhaghosa’s Visuddhimagga insight-knowledges and Abhidhamma paramattha-dhammas for lay retreats.',
        keyContrast:
          'Premodern Abhidhamma was a monastic scholasticism paired with cosmological merit; modern Burmese reform turned it into a mass lay cognitive technology.',
        teachingBridge:
          'Trace how "momentary concentration" moves from a commentarial footnote in the Visuddhimagga to the foundation of global mindfulness retreats.',
      },
      {
        targetSuiteId: 'ambedkar-navayana-liberation',
        targetSuiteTitle: 'Ambedkar’s Navayāna & Liberation',
        bridgeConcept: 'Anti-Colonial Rationalist Reconstruction of the Canon',
        structuralParallel:
          'Like Dharmapala, Olcott, and Taixu, B.R. Ambedkar (1956) selectively reconstructed early Buddhist texts to create a modern, rational, socially engaged Buddhism stripped of fatalistic karma-caste readings.',
        keyContrast:
          'While Dharmapala fused Protestant Buddhism with Sinhala-Buddhist nationalism, Ambedkar’s Navayāna explicitly forged a post-caste, egalitarian civic liberation movement for Dalits.',
        teachingBridge:
          'Compare Dharmapala’s 1891 Maha Bodhi Society (which Ambedkar knew) with Ambedkar’s 1956 Nagpur conversion.',
      },
      {
        targetSuiteId: 'tathagatagarbha-synthesis',
        targetSuiteTitle: 'Tathāgatagarbha Synthesis',
        bridgeConcept: 'True Permanent Mind (Zhenchang Weixin) Critique',
        structuralParallel:
          'Yinshun’s Neo-Madhyamaka critique directly targets the East Asian tathāgatagarbha orthodoxy (Awakening of Faith, Huayan, Chan) that equates Buddha-nature with an eternal, luminous Mind.',
        keyContrast:
          'Traditional Chinese synthesis views tathāgatagarbha as the crowning fulfillment of emptiness; Yinshun diagnoses it as an Ātman-like expedient that blunts dependent origination and human-world ethics.',
        teachingBridge:
          'Use Yinshun alongside Japan’s Critical Buddhism to ask whether tathāgatagarbha is Mahāyāna’s pinnacle or its subtle substantialist temptation.',
      },
    ],
  },
  keyDistractors: [
    {
      id: 'bmr-dist-burnouf-pali-only',
      trapName: 'Burnouf Pāli-Only Confabulation',
      subfield: 'colonial-textualization',
      severity: 'Classic',
      confusedPair: 'Eugène Burnouf (1844, Nepalese Sanskrit) vs. T.W. Rhys Davids (1881, Ceylon Pāli)',
      whySmartLearnersFallForIt:
        'Because 19th-century Orientalism famously privileged Pāli as "original Buddhism," learners project Pāli exclusivity backward onto Burnouf.',
      exactDistinction:
        'Burnouf’s landmark 1844 Introduction à l’histoire du bouddhisme indien was built primarily on Nepalese Sanskrit manuscripts sent by Brian Houghton Hodgson, though Burnouf also co-authored an earlier essay on Pāli with Lassen (1826).',
      primarySourceDisproof: 'Eugène Burnouf, Introduction à l’histoire du bouddhisme indien (1844).',
      quickDiagnosticTest: 'Ask: Where did Hodgson send the manuscripts from? Kathmandu (Sanskrit), not Colombo (Pāli).',
      argueToExposeIt:
        'Remind students that European Buddhology began with Hodgson’s Nepalese Sanskrit archive before the British Pāli shift under Rhys Davids.',
    },
    {
      id: 'bmr-dist-panadura-olcott-host',
      trapName: 'Olcott at Pānadura Anachronism',
      subfield: 'olcott-theosophical-universalism',
      severity: 'Classic',
      confusedPair: '1873 Pānadura Debate (Guṇānanda vs. de Silva) vs. 1880 Olcott Arrival in Ceylon',
      whySmartLearnersFallForIt:
        'Since Olcott’s fame in Sri Lanka is tightly linked to Pānadura, learners imagine Olcott organized or debated at Pānadura in 1873.',
      exactDistinction:
        'The Pānadura Debate was an entirely Sinhala-initiated triumph by Ven. Migettuvatte Guṇānanda in August 1873; Olcott only read an English pamphlet of it in the US and arrived in Galle in May 1880.',
      primarySourceDisproof: 'Olcott, Old Diary Leaves (1895); Stephen Prothero, The White Buddhist (1996).',
      quickDiagnosticTest: 'Check the seven-year gap: 1873 (Guṇānanda debates) -> 1880 (Olcott arrives) -> 1881 (Catechism).',
      argueToExposeIt:
        'Credit Sinhala monastic agency first: Olcott joined an already-surging indigenous Buddhist revival.',
    },
    {
      id: 'bmr-dist-goenka-invented-body-scan',
      trapName: 'Goenka Origination Illusion',
      subfield: 'burmese-mass-vipassana',
      severity: 'Subtle',
      confusedPair: 'S.N. Goenka (global 10-day popularizer, 1969+) vs. Sayagyi U Ba Khin (IMC architect, 1952)',
      whySmartLearnersFallForIt:
        'Goenka’s voice on retreat recordings is so iconic globally that practitioners assume Goenka devised the 10-day body-scan format himself.',
      exactDistinction:
        'Goenka faithfully transmitted the 10-day body-scanning method of his Burmese teacher, Accountant-General Sayagyi U Ba Khin (who trained under Saya Thetgyi, a lay disciple of Ledi Sayadaw).',
      primarySourceDisproof: 'Ingrid Jordt, Burma’s Mass Lay Meditation Movement (2007); Erik Braun (2013).',
      quickDiagnosticTest: 'Trace the chain backwards: Goenka <- U Ba Khin <- Saya Thetgyi <- Ledi Sayadaw.',
      argueToExposeIt:
        'Show how Ledi’s lay Abhidhamma lineage flowed through a Burmese civil servant (U Ba Khin) before Goenka carried it to India and the West.',
    },
    {
      id: 'bmr-dist-taixu-invented-renjian-only',
      trapName: 'Rensheng vs. Renjian Conflation',
      subfield: 'taixu-renjian-fojiao',
      severity: 'Subtle',
      confusedPair: 'Taixu’s Rensheng Fojiao (1928) vs. Yinshun’s systematized Renjian Fojiao',
      whySmartLearnersFallForIt:
        'Both phrases translate similarly in English ("Humanistic Buddhism"), so readers treat them as identical or attribute renjian fojiao solely to Yinshun.',
      exactDistinction:
        'Taixu coined "Buddhism for Human Life" (rensheng fojiao) in 1928 to counter "ghost Buddhism," and also used renjian fojiao ("Buddhism for the Human World") in 1933; Yinshun later adopted renjian fojiao as his preferred term and gave it a Neo-Madhyamaka critique of Taixu’s more eclectic idealism.',
      primarySourceDisproof: 'Yinshun, Qili Qiji zhi Renjian Fojiao (1989); Don Pittman (2001).',
      quickDiagnosticTest: 'Ask: Who emphasized rensheng (1928) first, and who grounded renjian in Āgama+Madhyamaka (1949)?',
      argueToExposeIt:
        'Distinguish Taixu’s institutional/eclectic reformism from Yinshun’s text-critical Neo-Madhyamaka re-grounding.',
    },
    {
      id: 'bmr-dist-yinshun-rejects-mahayana',
      trapName: 'Yinshun as Crypto-Theravādin',
      subfield: 'yinshun-neo-madhyamaka',
      severity: 'Lethal',
      confusedPair: 'Yinshun’s return to the early Āgamas vs. Theravāda rejection of Mahāyāna',
      whySmartLearnersFallForIt:
        'Because Yinshun elevated the Saṃyuktāgama and critiqued Chinese tathāgatagarbha orthodoxy, conservative Chinese critics accused him of demeaning Mahāyāna.',
      exactDistinction:
        'Yinshun was a committed Mahāyāna scholar-monk who viewed Nāgārjuna’s Madhyamaka—not Theravāda Abhidhamma—as the supreme philosophical articulation of the Āgamas’ dependent origination and Bodhisattva compassion.',
      primarySourceDisproof: 'Yinshun, Fofa Gailun (1949) & Zhongguan Jinlun (1949).',
      quickDiagnosticTest: 'Does Yinshun stop at the Nikāyas/Āgamas, or does he pair them directly with Nāgārjuna’s Mūlamadhyamakakārikā?',
      argueToExposeIt:
        'Quote Yinshun’s thesis: early Āgama dependent origination and Nāgārjuna’s emptiness are structurally one and the same Dharma.',
    },
    {
      id: 'bmr-dist-modernism-western-only',
      trapName: 'Unilateral Western Imposition Fallacy',
      subfield: 'mcmahan-buddhist-modernism',
      severity: 'Lethal',
      confusedPair: 'Co-authored global hybridity (McMahan) vs. passive Asian victimization by Western Orientalists',
      whySmartLearnersFallForIt:
        'Postcolonial critiques rightly expose European Orientalist power, tempting learners to treat Asian reformers as passive puppets of Western ideas.',
      exactDistinction:
        'Asian thinkers—from Dharmapala, Soyen Shaku, and Ledi Sayadaw to Taixu and Yinshun—actively appropriated, reshaped, and exported modernist tropes for their own anti-colonial, national, and soteriological agendas.',
      primarySourceDisproof: 'David L. McMahan, The Making of Buddhist Modernism (2008); Anne Blackburn, Locations of Buddhism (2010).',
      quickDiagnosticTest: 'Ask: Did Westerners force Ledi Sayadaw to teach Abhidhamma to Burmese villagers, or did Ledi initiate it to save the sāsana?',
      argueToExposeIt:
        'Restore Asian agency: Buddhist modernism was forged in a two-way colonial contact zone, not a one-way Western assembly line.',
    },
  ],
  questions: [
    {
      id: 'bmr-q-001',
      number: 1,
      tier: 'Basic',
      subfield: 'colonial-textualization',
      topic: 'Almond’s Thesis on Textualization',
      sourceAnchor: 'Philip C. Almond, The British Discovery of Buddhism (1988)',
      stem: 'What does Philip Almond mean by saying that Victorian Britain "discovered" and "textualized" Buddhism in the nineteenth century?',
      options: [
        'British scholars located "authentic" Buddhism almost exclusively in ancient Pāli and Sanskrit texts while dismissing living Asian rituals as degenerate',
        'British archaeologists translated only stone inscriptions and ignored all written palm-leaf manuscripts',
        'Victorian missionaries converted to Theravāda Buddhism in large numbers after reading the Tipiṭaka',
        'The British Crown officially established the Pāli Canon as the state scripture of colonial Ceylon',
      ],
      correctIndex: 0,
      correctExplanation:
        'Almond argues that 19th-century British Orientalists constructed "Buddhism" as an object of knowledge inside European libraries by privileging ancient manuscripts over observed Asian religious practice.',
      teachingTakeaway:
        'Textualization separates an idealized "pure textual Buddhism" from the messy, living practices of Buddhists on the ground.',
      distractorAnalysis: {
        1: {
          trapName: 'Epigraphic Inversion',
          whyTempting: 'Gregory Schopen later championed archaeology and inscriptions.',
          refutation: 'Victorian Orientalists did the exact opposite: they privileged texts over material archaeology.',
        },
        2: {
          trapName: 'Missionary Reversal',
          whyTempting: 'A few Westerners like Allan Bennett did ordain later.',
          refutation: 'Victorian missionaries overwhelmingly sought to refute Buddhism, not adopt it as a group.',
        },
        3: {
          trapName: 'Colonial State Fiction',
          whyTempting: 'Britain did administer Kandyan treaties.',
          refutation: 'The British Crown never made the Pāli Canon an official state scripture.',
        },
      },
    },
    {
      id: 'bmr-q-002',
      number: 2,
      tier: 'Basic',
      subfield: 'colonial-textualization',
      topic: 'T.W. Rhys Davids and the Pali Text Society',
      sourceAnchor: 'T.W. Rhys Davids, Prospectus of the Pali Text Society (1881)',
      stem: 'Which scholar founded the Pali Text Society (PTS) in London in 1881 to edit, romanize, and translate the Pāli Tipiṭaka?',
      options: [
        'Eugène Burnouf',
        'T.W. Rhys Davids',
        'Henry Steel Olcott',
        'Max Müller',
      ],
      correctIndex: 1,
      correctExplanation:
        'After serving as a British magistrate in Ceylon, Thomas William Rhys Davids founded the Pali Text Society in 1881, making the Pāli Canon accessible globally in Roman script and English translation.',
      teachingTakeaway:
        'The PTS established Pāli texts as the default scholarly baseline for "early Buddhism" in the Anglophone world.',
      distractorAnalysis: {
        0: {
          trapName: 'Parisian Precursor Swap',
          whyTempting: 'Burnouf was a pioneer of Indian Buddhist philology in 1844.',
          refutation: 'Burnouf died in 1852, nearly thirty years before the PTS was founded in London.',
        },
        2: {
          trapName: 'Theosophical Conflation',
          whyTempting: 'Olcott published his Buddhist Catechism in the very same year (1881).',
          refutation: 'Olcott worked on Sinhala education and Theosophy, not the London philological PTS.',
        },
        3: {
          trapName: 'Sacred Books Editor Trap',
          whyTempting: 'Max Müller edited the Sacred Books of the East series.',
          refutation: 'Müller was a Sanskritist at Oxford; Rhys Davids founded the PTS.',
        },
      },
    },
    {
      id: 'bmr-q-003',
      number: 3,
      tier: 'Basic',
      subfield: 'olcott-theosophical-universalism',
      topic: 'The 1873 Pānadura Debate',
      sourceAnchor: 'Stephen Prothero, The White Buddhist (1996); Gombrich & Obeyesekere (1988)',
      stem: 'Who was the Sinhala monk whose 1873 public debate victory at Pānadura energized the Sri Lankan Buddhist revival and drew Henry Steel Olcott to Ceylon?',
      options: [
        'Ven. Hikkaḍuvē Sumaṅgala',
        'Ven. Migettuvatte Guṇānanda',
        'Anagārika Dharmapala',
        'Ledi Sayadaw',
      ],
      correctIndex: 1,
      correctExplanation:
        'Ven. Migettuvatte Guṇānanda debated Wesleyan missionary Rev. David de Silva at Pānadura in August 1873; printed English accounts of his victory inspired Olcott and Blavatsky to sail to Ceylon in 1880.',
      teachingTakeaway:
        'The Sri Lankan revival was sparked by indigenous monastic oratorical brilliance before Olcott ever set foot on the island.',
      distractorAnalysis: {
        0: {
          trapName: 'Scholar-Ally Swap',
          whyTempting: 'Hikkaḍuvē Sumaṅgala was the leading scholar-monk who later vetted Olcott’s Catechism.',
          refutation: 'Guṇānanda, not Sumaṅgala, was the fiery debater at Pānadura.',
        },
        2: {
          trapName: 'Generational Compression',
          whyTempting: 'Dharmapala became the most famous Sinhala revivalist.',
          refutation: 'Born in 1864, Dharmapala was only nine years old at the time of the 1873 Pānadura Debate.',
        },
        3: {
          trapName: 'Regional Displacement',
          whyTempting: 'Ledi Sayadaw led an anti-colonial revival in Burma.',
          refutation: 'Ledi Sayadaw was Burmese, whereas Pānadura is in Sri Lanka.',
        },
      },
    },
    {
      id: 'bmr-q-004',
      number: 4,
      tier: 'Basic',
      subfield: 'olcott-theosophical-universalism',
      topic: 'Olcott’s 1881 Buddhist Catechism',
      sourceAnchor: 'Henry Steel Olcott, A Buddhist Catechism (1881)',
      stem: 'Why did Henry Steel Olcott choose the "catechism" question-and-answer format for his 1881 introductory Buddhist textbook in Sri Lanka?',
      options: [
        'To imitate the pedagogical format used in Christian missionary schools so Sinhala youths could learn and defend Buddhism systematically',
        'Because the Pāli Vinaya requires all laypeople to memorize a 100-question catechism before taking the Five Precepts',
        'To translate the Tibetan Lamrim directly into English for London aristocrats',
        'Because Sinhala monks forbade any narrative stories about the Buddha’s life',
      ],
      correctIndex: 0,
      correctExplanation:
        'Olcott adopted the familiar Christian Sunday-school catechism format to equip Sinhala students with concise, rationalized answers against missionary polemics.',
      teachingTakeaway:
        'Mimetic resistance often borrows an opponent’s most effective pedagogical technology.',
      distractorAnalysis: {
        1: {
          trapName: 'Fake Vinaya Rule',
          whyTempting: 'Upāsakas do recite the Three Refuges and Five Precepts.',
          refutation: 'No classical Pāli Vinaya rule mandates a catechism format.',
        },
        2: {
          trapName: 'Tibetan Misattribution',
          whyTempting: 'The Lamrim is a structured Tibetan genre.',
          refutation: 'Olcott’s 1881 Catechism was written for Theravāda Ceylon, not Tibetan Gelugpas.',
        },
        3: {
          trapName: 'Anti-Narrative Myth',
          whyTempting: 'Catechisms are dry compared to Jātaka tales.',
          refutation: 'Sinhala monks loved Jātaka narratives; Olcott simply added a Western primer format.',
        },
      },
    },
    {
      id: 'bmr-q-005',
      number: 5,
      tier: 'Basic',
      subfield: 'dharmapala-protestant-buddhism',
      topic: 'Meaning of "Anagārika"',
      sourceAnchor: 'Gombrich & Obeyesekere, Buddhism Transformed (1988)',
      stem: 'How did Don David Hewavitarne redefine the title "Anagārika" (homeless one) when he became Anagārika Dharmapala?',
      options: [
        'As a fully ordained Theravāda bhikkhu living strictly in forest caves',
        'As a celibate, white-robed, politically and socially active lay-ascetic operating between householder life and monastic ordination',
        'As a hereditary Hindu temple priest in Bodh Gaya',
        'As a married government magistrate under the British Raj',
      ],
      correctIndex: 1,
      correctExplanation:
        'Dharmapala created a new liminal vocation: celibate and wearing white robes like an eight-precept upāsaka, yet free of monastic vinaya restrictions on handling money, traveling globally, and engaging in politics.',
      teachingTakeaway:
        'The modern Anagārika role bridged ascetic moral authority and modern civic activism.',
      distractorAnalysis: {
        0: {
          trapName: 'Ordination Confusion',
          whyTempting: 'In the early Nikāyas, anagāriya refers to monastic homelessness.',
          refutation: 'Dharmapala only took full bhikkhu ordination (as Sri Devamitta Dhammapala) in 1933, right before his death.',
        },
        2: {
          trapName: 'Bodh Gaya Adversary Swap',
          whyTempting: 'Dharmapala fought a famous legal battle over Bodh Gaya.',
          refutation: 'The Bodh Gaya temple was controlled by a Śaiva Mahant, whom Dharmapala opposed.',
        },
        3: {
          trapName: 'Colonial Career Confusion',
          whyTempting: 'T.W. Rhys Davids was a British magistrate.',
          refutation: 'Dharmapala resigned his minor colonial clerkship to devote himself to Buddhist revival.',
        },
      },
    },
    {
      id: 'bmr-q-006',
      number: 6,
      tier: 'Basic',
      subfield: 'dharmapala-protestant-buddhism',
      topic: 'Founding of the Maha Bodhi Society (1891)',
      sourceAnchor: 'Anagārika Dharmapala, Return to Righteousness (1965)',
      stem: 'What was Anagārika Dharmapala’s primary founding objective when he established the Maha Bodhi Society in Colombo in 1891?',
      options: [
        'To translate the Tibetan Kangyur into Sinhala',
        'To restore Bodh Gaya’s Mahābodhi Temple to Buddhist control and revive Buddhism in India',
        'To merge the Pali Text Society with the Chinese Buddhist Association',
        'To abolish all monastic ordination in Sri Lanka',
      ],
      correctIndex: 1,
      correctExplanation:
        'Shocked by the neglect and Śaiva Mahant control of Bodh Gaya during his 1891 pilgrimage, Dharmapala founded the Maha Bodhi Society to reclaim the site of the Buddha’s awakening for Buddhists worldwide.',
      teachingTakeaway:
        'Bodh Gaya’s reclamation served as the pan-Buddhist focal point of Dharmapala’s international activism.',
      distractorAnalysis: {
        0: {
          trapName: 'Canon Swap',
          whyTempting: 'Dharmapala promoted pan-Buddhist solidarity.',
          refutation: 'Translating the Tibetan Kangyur was never the Maha Bodhi Society’s founding goal.',
        },
        2: {
          trapName: 'Institutional Anachronism',
          whyTempting: 'Dharmapala visited London and Shanghai.',
          refutation: 'The Chinese Buddhist Association was founded decades later in mainland China.',
        },
        3: {
          trapName: 'Anti-Sangha Exaggeration',
          whyTempting: 'Dharmapala criticized lazy monks.',
          refutation: 'He sought to reform and purify the sangha, not abolish ordination.',
        },
      },
    },
    {
      id: 'bmr-q-007',
      number: 7,
      tier: 'Basic',
      subfield: 'burmese-mass-vipassana',
      topic: 'Ledi Sayadaw and Lay Abhidhamma',
      sourceAnchor: 'Erik Braun, The Birth of Insight (2013)',
      stem: 'What historical crisis directly motivated Burmese monk Ledi Sayadaw to begin teaching Abhidhamma and vipassanā to ordinary laypeople?',
      options: [
        'The 1885 British annexation of Upper Burma and exile of King Thibaw, which ended royal patronage of the sāsana',
        'The 1962 military coup in Rangoon',
        'The arrival of Zen missionaries from Meiji Japan in Mandalay',
        'A decree by the Pali Text Society banning Burmese monks from teaching',
      ],
      correctIndex: 0,
      correctExplanation:
        'When Britain deposed King Thibaw in 1885, Burmese Buddhists feared the rapid decline of the sāsana without a Dharma-king; Ledi Sayadaw responded by empowering the laity with Abhidhamma and vipassanā.',
      teachingTakeaway:
        'Mass lay vipassanā began as an anti-colonial survival strategy for the Dharma after the monarchy fell.',
      distractorAnalysis: {
        1: {
          trapName: 'Post-Independence Date Error',
          whyTempting: '1962 is a major date in modern Burmese history.',
          refutation: 'Ledi Sayadaw died in 1923, nearly forty years before the 1962 coup.',
        },
        2: {
          trapName: 'East Asian Crossover',
          whyTempting: 'Japanese Buddhists did interact with South Asia later.',
          refutation: 'Ledi’s lay campaign was triggered by British conquest, not Japanese Zen.',
        },
        3: {
          trapName: 'PTS Jurisdiction Fiction',
          whyTempting: 'The PTS was influential in Europe.',
          refutation: 'The PTS was a private London scholarly society with no authority to ban Burmese teaching.',
        },
      },
    },
    {
      id: 'bmr-q-008',
      number: 8,
      tier: 'Basic',
      subfield: 'taixu-renjian-fojiao',
      topic: 'Taixu’s Critique of Guishen Fojiao',
      sourceAnchor: 'Taixu, Rensheng Fojiao (1928); Don Pittman (2001)',
      stem: 'What practice did Master Taixu criticize under the label "guishen fojiao" (Buddhism for ghosts and spirits)?',
      options: [
        'Early Indian forest meditation on impermanence',
        'Commercialized monastic funerary rites and ancestor-chanting that reduced Buddhism to services for the dead',
        'University departments teaching Buddhist philosophy in Beijing',
        'Laypeople observing the Five Precepts in daily family life',
      ],
      correctIndex: 1,
      correctExplanation:
        'Taixu lamented that late-imperial Chinese monks survived primarily by performing paid funeral rituals for ghosts and the deceased, which invited modernist contempt and state temple seizures.',
      teachingTakeaway:
        'Taixu’s "Buddhism for Human Life" (rensheng fojiao) was designed to replace funerary commercialism with living ethical and social engagement.',
      distractorAnalysis: {
        0: {
          trapName: 'Meditation Misattribution',
          whyTempting: 'Taixu also reformed Chan.',
          refutation: 'Forest meditation is not what guishen fojiao means.',
        },
        2: {
          trapName: 'Reform Goal Reversal',
          whyTempting: 'Taixu founded modern seminaries.',
          refutation: 'Taixu championed modern Buddhist education; he opposed ghost-ritual commercialism.',
        },
        3: {
          trapName: 'Positive Ideal Swap',
          whyTempting: 'Five Precepts are central to lay Buddhism.',
          refutation: 'Practicing the Five Precepts in daily life was Taixu’s positive goal (rensheng fojiao), not his target of critique.',
        },
      },
    },
    {
      id: 'bmr-q-009',
      number: 9,
      tier: 'Basic',
      subfield: 'yinshun-neo-madhyamaka',
      topic: 'Yinshun’s Canonical Anchor',
      sourceAnchor: 'Yinshun, Fofa Gailun (1949) & Zhongguan Jinlun (1949)',
      stem: 'Which combination of Buddhist textual corpora did Ven. Yinshun place at the philosophical foundation of his Neo-Madhyamaka Buddhism for the Human World?',
      options: [
        'The Tantric Hevajra Cycle and the Tibetan Book of the Dead',
        'The early Āgamas (especially Saṃyuktāgama) and Nāgārjuna’s Madhyamaka treatises',
        'The Pure Land Sukhāvatīvyūha Sūtras alone',
        'Victorian English translations of the Upaniṣads',
      ],
      correctIndex: 1,
      correctExplanation:
        'Yinshun argued that Nāgārjuna’s Mūlamadhyamakakārikā is the most faithful philosophical articulation of the early Āgamas’ teaching of dependent origination (pratītyasamutpāda).',
      teachingTakeaway:
        'Yinshun bridged early Indian Buddhism (Āgamas) and Mahāyāna philosophy (Nāgārjuna) into a single coherent foundation.',
      distractorAnalysis: {
        0: {
          trapName: 'Tantric Misattribution',
          whyTempting: 'Yinshun wrote on Indian Buddhist history broadly.',
          refutation: 'Yinshun was actually quite critical of late Indian Tantric developments.',
        },
        2: {
          trapName: 'Devotional Narrowing',
          whyTempting: 'Pure Land is huge in Chinese Buddhism.',
          refutation: 'Yinshun did not make Pure Land sūtras his supreme philosophical foundation.',
        },
        3: {
          trapName: 'Non-Buddhist Confabulation',
          whyTempting: 'Yinshun discussed Brahmanical Ātman.',
          refutation: 'Yinshun opposed Ātman metaphysics; he never grounded Buddhism in the Upaniṣads.',
        },
      },
    },
    {
      id: 'bmr-q-010',
      number: 10,
      tier: 'Basic',
      subfield: 'mcmahan-buddhist-modernism',
      topic: 'McMahan’s Three Modernist Processes',
      sourceAnchor: 'David L. McMahan, The Making of Buddhist Modernism (2008)',
      stem: 'In David McMahan’s analysis, which three cultural processes characterize the making of global Buddhist modernism?',
      options: [
        'Sanskritization, monasticization, and royalization',
        'Demythologization, detraditionalization, and psychologization',
        'Esotericization, relic-multiplication, and caste-stratification',
        'Isolationism, anti-literacy, and anti-science',
      ],
      correctIndex: 1,
      correctExplanation:
        'McMahan identifies demythologization (shedding literal cosmology), detraditionalization (privileging individual choice over institutional authority), and psychologization (recoding Dharma as inner mental therapy) as core engines of Buddhist modernism.',
      teachingTakeaway:
        'These three processes explain how ancient Asian traditions became legible to modern scientific and therapeutic cultures.',
      distractorAnalysis: {
        0: {
          trapName: 'Premodern Trend Swap',
          whyTempting: 'Sanskritization occurred in ancient India.',
          refutation: 'Modernism actually moved toward vernacularization and laicization, not royalization.',
        },
        2: {
          trapName: 'Inverted Features',
          whyTempting: 'These are real historical phenomena in South Asia.',
          refutation: 'Buddhist modernism generally downplays esotericism, relics, and caste.',
        },
        3: {
          trapName: 'Anti-Modernist Caricature',
          whyTempting: 'Some fundamentalisms are anti-science.',
          refutation: 'Buddhist modernism famously embraced print literacy and scientific dialogue.',
        },
      },
    },
    {
      id: 'bmr-q-011',
      number: 11,
      tier: 'Intermediate',
      subfield: 'colonial-textualization',
      topic: 'Gregory Schopen’s Epigraphic Challenge',
      sourceAnchor: 'Gregory Schopen, "Archaeology and Protestant Presuppositions in the Study of Indian Buddhism" (1991)',
      stem: 'What did Gregory Schopen’s study of early Indian Buddhist inscriptions demonstrate about the Victorian portrait of early monks as anti-ritual rationalists?',
      options: [
        'Inscriptions confirm that Indian monks never participated in stūpa or image veneration before 1000 CE',
        'From the earliest datable inscriptions onward, ordained monks and nuns actively funded stūpas, images, and merit-transfer for deceased parents',
        'Archaeology proves that the Pāli Canon was composed in nineteenth-century London',
        'Early Indian inscriptions were written exclusively by Hindu kings, never by Buddhist monastics',
      ],
      correctIndex: 1,
      correctExplanation:
        'Schopen showed that large numbers of donors recorded on early Indian stūpas and images were ordained bhikṣus and bhikṣuṇīs seeking merit for parents and teachers—contradicting the Victorian myth of purely non-ritual early monasticism.',
      teachingTakeaway:
        'Epigraphy exposes the gap between idealized textual prescriptions and actual monastic practice in ancient India.',
      distractorAnalysis: {
        0: {
          trapName: 'Thesis Reversal',
          whyTempting: 'Victorian scholars claimed monks avoided image worship.',
          refutation: 'Schopen proved the exact opposite: monastics were major patrons of image and relic cults.',
        },
        2: {
          trapName: 'Hyperbolic Distortion',
          whyTempting: 'Almond spoke of the "British discovery" of Buddhism.',
          refutation: 'No scholar claims the Pāli Canon itself was written in London; only its modern Western framing was.',
        },
        3: {
          trapName: 'Donor Misattribution',
          whyTempting: 'Kings like Aśoka did leave inscriptions.',
          refutation: 'Schopen’s key finding was precisely the high proportion of *monastic* donors.',
        },
      },
    },
    {
      id: 'bmr-q-012',
      number: 12,
      tier: 'Intermediate',
      subfield: 'olcott-theosophical-universalism',
      topic: 'Fourteen Fundamental Buddhistic Beliefs (1891)',
      sourceAnchor: 'Henry Steel Olcott, Fourteen Fundamental Buddhistic Beliefs (1891)',
      stem: 'What was the strategic purpose of Olcott’s "Fourteen Fundamental Buddhistic Beliefs" (1891), endorsed by delegates from several Asian countries?',
      options: [
        'To establish a universalist doctrinal platform uniting Theravāda and Mahāyāna traditions around shared ethical and rationalist principles',
        'To declare Tibetan Vajrayāna the sole authentic form of Buddhism',
        'To compel all Asian monks to adopt Western suits and abandon robes',
        'To replace the Four Noble Truths with fourteen Victorian parliamentary laws',
      ],
      correctIndex: 0,
      correctExplanation:
        'Olcott drafted the Fourteen Fundamental Buddhistic Beliefs as an ecumenical creed signed by representatives from Ceylon, Burma, Japan, and Chittagong to forge pan-Buddhist solidarity.',
      teachingTakeaway:
        'Before Olcott, "Buddhism" was rarely treated as a single creedal world religion across South, Southeast, and East Asia.',
      distractorAnalysis: {
        1: {
          trapName: 'Sectarian Exclusivism',
          whyTempting: 'Theosophists were fascinated by Tibet.',
          refutation: 'The 1891 platform was explicitly pan-Buddhist, not Vajrayāna-exclusivist.',
        },
        2: {
          trapName: 'Sartorial Fiction',
          whyTempting: 'Olcott wore Western suits himself.',
          refutation: 'Olcott never asked ordained monks to abandon monastic robes.',
        },
        3: {
          trapName: 'Caricature',
          whyTempting: 'Fourteen points sounds like a legal charter.',
          refutation: 'The Fourteen Beliefs explicitly included the Four Noble Truths, karma, and nirvāṇa.',
        },
      },
    },
    {
      id: 'bmr-q-013',
      number: 13,
      tier: 'Intermediate',
      subfield: 'dharmapala-protestant-buddhism',
      topic: 'Double Meaning of "Protestant Buddhism"',
      sourceAnchor: 'Richard Gombrich & Gananath Obeyesekere, Buddhism Transformed (1988)',
      stem: 'Why did Gananath Obeyesekere and Richard Gombrich coin and develop the term "Protestant Buddhism" for modern Sri Lankan Buddhism?',
      options: [
        'Because Sinhala Buddhists converted to Lutheranism while keeping Pāli chants',
        'Because the movement both protested against Christian missionary colonialism and structurally absorbed Protestant traits like lay scripturalism and anti-ritual moralism',
        'Because Dharmapala translated Martin Luther’s Ninety-Five Theses into Pāli',
        'Because Sri Lankan monks banned all meditation in favor of hymn-singing',
      ],
      correctIndex: 1,
      correctExplanation:
        'The term captures a historical irony: Sinhala revivalists fiercely resisted Protestant missionaries while internalizing Protestant norms—elevating lay Bible-style reading of the Canon, individual responsibility, and Victorian austerity.',
      teachingTakeaway:
        '"Protestant" in Protestant Buddhism signifies both anti-Christian *protest* and structural *mimicry*.',
      distractorAnalysis: {
        0: {
          trapName: 'Literal Conversion Trap',
          whyTempting: 'The word "Protestant" usually denotes Christian denominations.',
          refutation: 'Sinhala revivalists remained staunchly Buddhist and anti-Christian.',
        },
        2: {
          trapName: 'Lutheran Fabrication',
          whyTempting: 'Europeans called the Buddha the "Luther of India."',
          refutation: 'Dharmapala never translated Luther’s Theses into Pāli.',
        },
        3: {
          trapName: 'Praxis Inversion',
          whyTempting: 'Protestant services feature hymns.',
          refutation: 'Protestant Buddhism actually *promoted* lay meditation rather than banning it.',
        },
      },
    },
    {
      id: 'bmr-q-014',
      number: 14,
      tier: 'Intermediate',
      subfield: 'dharmapala-protestant-buddhism',
      topic: 'Dharmapala’s Gihi Vinaya (1898)',
      sourceAnchor: 'Anagārika Dharmapala, Gihi Vinaya (1898)',
      stem: 'What kind of behavioral ideal did Dharmapala’s 1898 Sinhala manual *Gihi Vinaya* (Daily Code for the Laity) prescribe for Sri Lankan Buddhists?',
      options: [
        'Tantric antinomianism breaking conventional social taboos',
        'Victorian-influenced bourgeois propriety covering table manners, hygiene, punctuality, and sober domestic conduct',
        'Complete abandonment of family life and agriculture for cave-dwelling',
        'Strict adherence to British Anglican Sunday liturgy',
      ],
      correctIndex: 1,
      correctExplanation:
        'Dharmapala’s Gihi Vinaya combined traditional Sigālovāda Sutta ethics with Victorian middle-class etiquette (using forks properly, personal cleanliness, thrift, and sobriety) to fashion respectable modern Sinhala Buddhists.',
      teachingTakeaway:
        'Even bodily etiquette became a battleground for proving Buddhist civilization equal or superior to colonial Victorianism.',
      distractorAnalysis: {
        0: {
          trapName: 'Tantric Mismatch',
          whyTempting: 'Antinomianism appears in Tantric studies.',
          refutation: 'Dharmapala was vehemently puritanical and anti-Tantric.',
        },
        2: {
          trapName: 'Extreme Asceticism',
          whyTempting: 'Dharmapala was personally celibate.',
          refutation: 'Gihi Vinaya was specifically a *householder* (gihi) code for modern families.',
        },
        3: {
          trapName: 'Liturgical Confusion',
          whyTempting: 'Victorian norms were British.',
          refutation: 'Dharmapala adopted Victorian manners while fiercely opposing Anglican religion.',
        },
      },
    },
    {
      id: 'bmr-q-015',
      number: 15,
      tier: 'Intermediate',
      subfield: 'burmese-mass-vipassana',
      topic: 'Mahāsī Sayadaw’s Dry-Insight Innovation',
      sourceAnchor: 'Mahāsī Sayadaw, Practical Insight Meditation; Visuddhimagga',
      stem: 'How does Mahāsī Sayadaw’s method enable busy laypeople to enter vipassanā retreats without spending years mastering jhāna (deep absorption)?',
      options: [
        'By relying on "momentary concentration" (khaṇika-samādhi) developed through continuous mental noting of bodily and mental phenomena',
        'By declaring concentration (samādhi) completely unnecessary for the Eightfold Path',
        'By substituting devotional chanting of Amitābha’s name for all mindfulness',
        'By administering psychoactive substances to induce instant insight',
      ],
      correctIndex: 0,
      correctExplanation:
        'Drawing on the commentarial "bare-insight" (sukkhavipassaka) path, Mahāsī taught that continuous noting (especially of the rising and falling abdomen) builds momentary concentration sufficient for insight-knowledge.',
      teachingTakeaway:
        'Khaṇika-samādhi was the technical commentarial key that unlocked mass lay retreats.',
      distractorAnalysis: {
        1: {
          trapName: 'Antinomian Simplification',
          whyTempting: '"Dry insight" sounds like no samādhi at all.',
          refutation: 'Mahāsī still required samādhi—specifically momentary concentration, not full absorption (jhāna).',
        },
        2: {
          trapName: 'East Asian Conflation',
          whyTempting: 'Nianfo is a major lay practice in China.',
          refutation: 'Mahāsī is Theravāda Burmese vipassanā, not Pure Land nianfo.',
        },
        3: {
          trapName: 'Psychedelic Anachronism',
          whyTempting: 'Modern debates compare meditation and psychedelics.',
          refutation: 'Mahāsī strictly upheld the Fifth Precept against intoxicants.',
        },
      },
    },
    {
      id: 'bmr-q-016',
      number: 16,
      tier: 'Intermediate',
      subfield: 'burmese-mass-vipassana',
      topic: 'U Ba Khin and S.N. Goenka Lineage',
      sourceAnchor: 'Ingrid Jordt, Burma’s Mass Lay Meditation Movement (2007)',
      stem: 'What distinguishes the U Ba Khin / S.N. Goenka vipassanā lineage from Mahāsī Sayadaw’s lineage?',
      options: [
        'Goenka’s lineage emphasizes silent, systematic body-scanning of physical sensations (vedanā) rather than verbal mental noting of the abdomen',
        'Goenka’s lineage rejects the Four Noble Truths and teaches only Confucian ethics',
        'U Ba Khin was a Sri Lankan bhikkhu who opposed Ledi Sayadaw',
        'Mahāsī forbade laypeople from meditating, whereas Goenka allowed it',
      ],
      correctIndex: 0,
      correctExplanation:
        'Both lineages descend from early 20th-century Burmese reformism, but Mahāsī uses verbal/mental noting anchored in abdominal movement, while U Ba Khin and Goenka use silent ānāpāna followed by systematic head-to-toe scanning of vedanā.',
      teachingTakeaway:
        'Recognizing technique differences inside Burmese mass vipassanā prevents lumping all modern Theravāda retreats together.',
      distractorAnalysis: {
        1: {
          trapName: 'Doctrinal Erasure',
          whyTempting: 'Goenka calls vipassanā "non-sectarian."',
          refutation: 'Goenka explicitly teaches the Four Noble Truths, anicca, and the Noble Eightfold Path.',
        },
        2: {
          trapName: 'Lineage Distortion',
          whyTempting: 'Ledi and U Ba Khin are different figures.',
          refutation: 'U Ba Khin was a Burmese lay civil servant in the direct lineage of Ledi Sayadaw via Saya Thetgyi.',
        },
        3: {
          trapName: 'Historical Falsehood',
          whyTempting: 'Mahāsī was a monk.',
          refutation: 'Mahāsī’s Thathana Yeiktha center was famous precisely for welcoming thousands of laypeople.',
        },
      },
    },
    {
      id: 'bmr-q-017',
      number: 17,
      tier: 'Intermediate',
      subfield: 'taixu-renjian-fojiao',
      topic: 'The Miaochan Xingxue Crisis',
      sourceAnchor: 'Don A. Pittman, Toward a Modern Chinese Buddhism (2001)',
      stem: 'What was the "miaochan xingxue" (廟產興學) policy that threatened Chinese monasteries during the late Qing and early Republic?',
      options: [
        'A state subsidy rewarding monks for building traditional Pure Land altars',
        'Campaigns by modernizing officials to confiscate temple property and revenues to fund secular public schools',
        'A decree requiring all Chinese officials to ordain as Chan monks for one year',
        'An imperial ban on translating Sanskrit texts into Chinese',
      ],
      correctIndex: 1,
      correctExplanation:
        'Beginning around 1898 and intensifying in the 1920s, reformers and warlords seized Buddhist and Daoist temple lands ("confiscate temple property to build schools"), forcing monks like Taixu to modernize or perish.',
      teachingTakeaway:
        'Taixu’s institutional reforms were forged under an acute threat of state expropriation.',
      distractorAnalysis: {
        0: {
          trapName: 'Policy Inversion',
          whyTempting: 'Schools were involved.',
          refutation: 'The policy took wealth *away* from temples to fund secular schools, rather than subsidizing altars.',
        },
        2: {
          trapName: 'Conscription Fiction',
          whyTempting: 'Temporary ordination exists in Thailand/Burma.',
          refutation: 'Republican China never mandated temporary monastic ordination for officials.',
        },
        3: {
          trapName: 'Anachronistic Ban',
          whyTempting: 'Imperial China did regulate translations in medieval times.',
          refutation: 'Miaochan xingxue concerned property and education, not Sanskrit translation bans.',
        },
      },
    },
    {
      id: 'bmr-q-018',
      number: 18,
      tier: 'Intermediate',
      subfield: 'taixu-renjian-fojiao',
      topic: 'Taixu’s Renjian Jingtu (Pure Land in the Human World)',
      sourceAnchor: 'Taixu, "On Establishing a Pure Land in the Human World" (1926)',
      stem: 'How did Master Taixu reinterpret the Pure Land tradition in his concept of *renjian jingtu* (人間淨土)?',
      options: [
        'He urged Buddhists to transform this present human society through ethical, educational, and compassionate action rather than merely awaiting rebirth in Sukhāvatī',
        'He declared Amitābha Buddha a colonial European myth and banned recitation of his name',
        'He argued that only wealthy donors could enter the Pure Land',
        'He moved the geographic location of Sukhāvatī to Mount Wutai',
      ],
      correctIndex: 0,
      correctExplanation:
        'Taixu did not reject Pure Land Buddhism; instead, he shifted its emphasis from post-mortem escape to building a Pure Land in the human world through Bodhisattva social engagement.',
      teachingTakeaway:
        'Immanentizing the Pure Land allowed Chinese reformers to compete directly with Christian social-gospel charities.',
      distractorAnalysis: {
        1: {
          trapName: 'Abolitionist Exaggeration',
          whyTempting: 'Taixu criticized funerary chanting.',
          refutation: 'Taixu respected Amitābha devotion; he simply opposed passive other-worldly escapism.',
        },
        2: {
          trapName: 'Plutocratic Distortion',
          whyTempting: 'Charity requires funds.',
          refutation: 'Taixu’s egalitarian Bodhisattva ideal was open to all human beings.',
        },
        3: {
          trapName: 'Geographic Literalism',
          whyTempting: 'Mount Wutai is sacred to Mañjuśrī.',
          refutation: 'Renjian jingtu refers to any human society purified by Dharma, not a single mountain.',
        },
      },
    },
    {
      id: 'bmr-q-019',
      number: 19,
      tier: 'Intermediate',
      subfield: 'yinshun-neo-madhyamaka',
      topic: 'Yinshun’s Three Streams of Indian Mahāyāna',
      sourceAnchor: 'Yinshun, Fofa Gailun (1949) & Yindu Fojiao Sixiang Shi (1988)',
      stem: 'In Ven. Yinshun’s classification of Indian Mahāyāna Buddhism, which doctrinal stream sits at the apex as the truest expression of the early Āgamas?',
      options: [
        'True Permanent Mind Only (Zhenchang Weixin / Tathāgatagarbha)',
        'Nature-Emptiness Only-Names (Xingkong Weiming / Madhyamaka)',
        'Vajrayāna Secret Mantra (Mijiao)',
        'Abhidharma Sarvāstivāda Realism',
      ],
      correctIndex: 1,
      correctExplanation:
        'Yinshun divided Indian Mahāyāna into three streams—(1) Xingkong Weiming (Madhyamaka), (2) Xuwang Weishi (Yogācāra), and (3) Zhenchang Weixin (Tathāgatagarbha)—placing Madhyamaka at the summit.',
      teachingTakeaway:
        'Yinshun’s three-stream taxonomy overturned centuries of Chinese panjiao that had ranked Tathāgatagarbha above Madhyamaka.',
      distractorAnalysis: {
        0: {
          trapName: 'Traditional Chinese Inversion',
          whyTempting: 'Tiantai and Huayan placed Tathāgatagarbha / Buddha-nature at the top.',
          refutation: 'Yinshun famously *demoted* Zhenchang Weixin below Madhyamaka as an Ātman-like expedient.',
        },
        2: {
          trapName: 'Tibetan Classification Swap',
          whyTempting: 'Tibetan doxography places Tantra at the top.',
          refutation: 'Yinshun saw late Tantric developments as a syncretic decline from Madhyamaka.',
        },
        3: {
          trapName: 'Non-Mahāyāna School',
          whyTempting: 'Abhidharma is early scholasticism.',
          refutation: 'Sarvāstivāda is a mainstream Nikāya school, not one of Yinshun’s three Mahāyāna streams.',
        },
      },
    },
    {
      id: 'bmr-q-020',
      number: 20,
      tier: 'Intermediate',
      subfield: 'mcmahan-buddhist-modernism',
      topic: 'Heinz Bechert’s Coinage of "Buddhist Modernism"',
      sourceAnchor: 'Heinz Bechert, Buddhismus, Staat und Gesellschaft (1966)',
      stem: 'Which German Buddhologist first systematized the term "Buddhistischer Modernismus" (Buddhist modernism) in the 1960s to describe 19th–20th-century Asian reforms?',
      options: [
        'Max Weber',
        'Heinz Bechert',
        'Eugène Burnouf',
        'Edward Conze',
      ],
      correctIndex: 1,
      correctExplanation:
        'Heinz Bechert introduced the analytical category "Buddhistischer Modernismus" in his 1966–1973 trilogy on Theravāda Buddhism, state, and society, laying the groundwork for Gombrich, Obeyesekere, and McMahan.',
      teachingTakeaway:
        'Bechert (1966) coined "Buddhist modernism" before Obeyesekere (1970) coined "Protestant Buddhism."',
      distractorAnalysis: {
        0: {
          trapName: 'Sociologist Precursor',
          whyTempting: 'Weber wrote famously on Buddhism in 1916.',
          refutation: 'Weber called ancient Buddhism "other-worldly mysticism"; he did not coin "Buddhist modernism."',
        },
        2: {
          trapName: '19th-Century Chronology Error',
          whyTempting: 'Burnouf studied Indian Buddhism.',
          refutation: 'Burnouf died in 1852, before Buddhist modernism even consolidated.',
        },
        3: {
          trapName: 'Prajñāpāramitā Scholar Swap',
          whyTempting: 'Conze was a major 20th-century Buddhologist.',
          refutation: 'Conze specialized in Perfection of Wisdom texts, not modern Theravāda sociology.',
        },
      },
    },
    {
      id: 'bmr-q-021',
      number: 21,
      tier: 'Advanced',
      subfield: 'colonial-textualization',
      topic: 'Romantic & Protestant Bias in Rhys Davids',
      sourceAnchor: 'Philip C. Almond (1988); Donald S. Lopez Jr. (ed.), Curators of the Buddha (1995)',
      stem: 'Why did Donald Lopez and Philip Almond argue that Victorian "textualization" functioned as a subtle form of colonial power?',
      options: [
        'By claiming that only European philologists could read the "true" ancient Buddhism in manuscripts, they positioned living Asian Buddhists as ignorant custodians of their own tradition',
        'Because European scholars burned all Asian palm-leaf libraries after translating them',
        'Because the Pali Text Society refused to allow Asian subscribers to buy its books',
        'Because Orientalists taught that Buddhism originated in ancient Greece rather than India',
      ],
      correctIndex: 0,
      correctExplanation:
        'Textualization granted European philologists epistemic authority over living Asian monastics: if "real" Buddhism existed only in ancient texts, then Western editors could lecture Asians on what their own religion "really" meant.',
      teachingTakeaway:
        'Epistemic authority in Orientalism worked by splitting the "textual ideal" (owned by scholars) from "corrupt practice" (lived by natives).',
      distractorAnalysis: {
        1: {
          trapName: 'Book-Burning Fabrication',
          whyTempting: 'Colonialism involved cultural destruction.',
          refutation: 'Philologists preserved and cataloged palm-leaf manuscripts rather than burning them.',
        },
        2: {
          trapName: 'Commercial Falsehood',
          whyTempting: 'Colonial exclusions were real.',
          refutation: 'Asian monarchs (like King Chulalongkorn of Siam) and elites actively funded and subscribed to the PTS.',
        },
        3: {
          trapName: 'Greco-Buddhist Confusion',
          whyTempting: 'Gandhāran art did show Greek influence.',
          refutation: 'Orientalists recognized the Buddha’s Indian origins (even debating his "Aryan" identity).',
        },
      },
    },
    {
      id: 'bmr-q-022',
      number: 22,
      tier: 'Advanced',
      subfield: 'olcott-theosophical-universalism',
      topic: 'Olcott vs. Hikkaḍuvē Sumaṅgala on Nirvāṇa',
      sourceAnchor: 'Stephen Prothero, The White Buddhist (1996); Anne Blackburn (2010)',
      stem: 'What theological friction arose between Henry Steel Olcott and Sri Lankan scholar-monk Ven. Hikkaḍuvē Sumaṅgala during the editing of *A Buddhist Catechism*?',
      options: [
        'Sumaṅgala rejected Olcott’s attempt to define nirvāṇa in Theosophical terms as a positive state of cosmic consciousness rather than the cessation of craving and conditioned existence',
        'Olcott insisted that the Buddha was a Christian prophet, which Sumaṅgala opposed',
        'Sumaṅgala wanted to remove all mention of the Five Precepts from the Catechism',
        'Olcott demanded that the Catechism be written in Sanskrit rather than English and Sinhala',
      ],
      correctIndex: 0,
      correctExplanation:
        'Olcott initially infused Theosophical-Vedāntic notions of a positive cosmic consciousness and occult "auras" into his drafts; Sumaṅgala forced revisions to align the Catechism closer to orthodox Theravāda.',
      teachingTakeaway:
        'Sinhala monastics were active gatekeepers who corrected Olcott’s Theosophical drift rather than passive pupils.',
      distractorAnalysis: {
        1: {
          trapName: 'Christianization Error',
          whyTempting: 'Olcott used Christian forms.',
          refutation: 'Olcott strongly opposed Christian missionaries and never called the Buddha a Christian prophet.',
        },
        2: {
          trapName: 'Precepts Inversion',
          whyTempting: 'Reforms sometimes drop rules.',
          refutation: 'Both Olcott and Sumaṅgala emphasized the Five Precepts as core ethics.',
        },
        3: {
          trapName: 'Language Trap',
          whyTempting: 'Theosophists admired Sanskrit.',
          refutation: 'The Catechism was published in English and Sinhala for mass education.',
        },
      },
    },
    {
      id: 'bmr-q-023',
      number: 23,
      tier: 'Advanced',
      subfield: 'dharmapala-protestant-buddhism',
      topic: 'Dharmapala’s Global Universalism vs. Local Nationalism',
      sourceAnchor: 'Richard Gombrich & Gananath Obeyesekere (1988); H.L. Seneviratne, The Work of Kings (1999)',
      stem: 'What striking tension appears when scholars compare Dharmapala’s 1893 Chicago Parliament speeches with his vernacular Sinhala writings in Sri Lanka?',
      options: [
        'In English he presented Buddhism as a universalist, scientific world-ethics, while in Sinhala he increasingly mobilized exclusivist Sinhala-Buddhist ethno-nationalism',
        'In Chicago he preached Tantric ritual, while in Colombo he preached Christian deism',
        'In English he defended British colonialism, while in Sinhala he praised American Theosophy',
        'There was no difference; both corpora advocated abolishing the Sri Lankan nation-state',
      ],
      correctIndex: 0,
      correctExplanation:
        'Dharmapala spoke two registers: cosmopolitan scientific universalism for Western audiences in Chicago and London, and defensive, sometimes chauvinistic Sinhala-Buddhist nationalism for domestic audiences.',
      teachingTakeaway:
        'Buddhist modernism could simultaneously fuel cosmopolitan globalism abroad and ethno-nationalism at home.',
      distractorAnalysis: {
        1: {
          trapName: 'Doctrinal Fabrication',
          whyTempting: 'He spoke to varied audiences.',
          refutation: 'He never preached Tantric ritual or Christian deism in either language.',
        },
        2: {
          trapName: 'Colonialism Reversal',
          whyTempting: 'Some elites cooperated with Britain.',
          refutation: 'Dharmapala was fiercely anti-colonial in both English and Sinhala.',
        },
        3: {
          trapName: 'Anarchist Projection',
          whyTempting: 'Cosmopolitans sometimes transcend borders.',
          refutation: 'Dharmapala sought Sinhala cultural and political sovereignty, not the abolition of the state.',
        },
      },
    },
    {
      id: 'bmr-q-024',
      number: 24,
      tier: 'Advanced',
      subfield: 'burmese-mass-vipassana',
      topic: 'Sixth Buddhist Council (Chaṭṭha Saṅgāyana) & State Meditation',
      sourceAnchor: 'Ingrid Jordt, Burma’s Mass Lay Meditation Movement (2007)',
      stem: 'How did Burma’s Sixth Buddhist Council (1954–1956) under Prime Minister U Nu transform Mahāsī Sayadaw’s meditation movement?',
      options: [
        'It elevated Mahāsī Sayadaw as the Council’s chief questioner (pucchaka) and linked lay vipassanā retreats to postcolonial Burmese state legitimacy and civic morality',
        'It condemned Mahāsī’s dry-insight method as heretical and closed his Yangon center',
        'It replaced the Pāli Canon with Mahāyāna Chinese Āgamas',
        'It restricted meditation exclusively to royal family members',
      ],
      correctIndex: 0,
      correctExplanation:
        'U Nu’s government hosted the Sixth Council in Yangon, appointed Mahāsī Sayadaw as pucchaka (questioner), and promoted mass lay vipassanā as a moral engine for the newly independent nation.',
      teachingTakeaway:
        'Postcolonial Burmese state-building and mass lay meditation reinforced one another in the 1950s.',
      distractorAnalysis: {
        1: {
          trapName: 'Condemnation Reversal',
          whyTempting: 'Some Sri Lankan monks did criticize Mahāsī.',
          refutation: 'The Sixth Council in Burma *honored* and institutionalized Mahāsī, rather than condemning him.',
        },
        2: {
          trapName: 'Canon Swap',
          whyTempting: 'Chinese Āgamas are studied comparatively.',
          refutation: 'The Sixth Council was a Theravāda council editing the Pāli Tipiṭaka.',
        },
        3: {
          trapName: 'Monarchical Regression',
          whyTempting: 'Burma once had kings.',
          refutation: 'Burma in 1954 was a parliamentary republic promoting *mass* lay meditation.',
        },
      },
    },
    {
      id: 'bmr-q-025',
      number: 25,
      tier: 'Advanced',
      subfield: 'yinshun-neo-madhyamaka',
      topic: 'Yinshun vs. Critical Buddhism (Hakamaya & Matsumoto)',
      sourceAnchor: 'Yinshun, Rulaizang zhi Yanjiu (1981); Jamie Hubbard & Paul Swanson (eds.), Pruning the Bodhi Tree (1997)',
      stem: 'How does Ven. Yinshun’s critique of *tathāgatagarbha* ("True Permanent Mind") differ from the 1980s–1990s Japanese "Critical Buddhism" of Noriaki Hakamaya and Shirō Matsumoto?',
      options: [
        'While Critical Buddhists declared tathāgatagarbha "not Buddhism" outright, Yinshun treated it as a valid but lower-tier pedagogical expedient (upāya) within Mahāyāna',
        'Yinshun praised tathāgatagarbha as higher than Nāgārjuna, whereas Critical Buddhists rejected Nāgārjuna',
        'Critical Buddhism originated in Taiwan in 1949, while Yinshun wrote in Tokyo in 1990',
        'Both movements concluded that only Zen kōan practice is authentic Buddhism',
      ],
      correctIndex: 0,
      correctExplanation:
        'Both critiqued tathāgatagarbha for sliding toward Ātman-like substantialism (dhātu-vāda), but Yinshun remained an inclusive Mahāyāna panjiao scholar who accepted it as skillful means, whereas Hakamaya and Matsumoto drew a hard boundary declaring it "not Buddhism."',
      teachingTakeaway:
        'Yinshun’s critique is sharp yet hermeneutically charitable—ranking rather than excommunicating tathāgatagarbha.',
      distractorAnalysis: {
        1: {
          trapName: 'Position Flip',
          whyTempting: 'Both scholars engaged Nāgārjuna and tathāgatagarbha.',
          refutation: 'Both Yinshun and Critical Buddhism placed Madhyamaka/pratītyasamutpāda *above* tathāgatagarbha.',
        },
        2: {
          trapName: 'Geography & Date Swap',
          whyTempting: 'They are often compared together.',
          refutation: 'Yinshun published his major critiques in 1949–1981 in Chinese; Critical Buddhism emerged in 1980s Japan.',
        },
        3: {
          trapName: 'Zen Exclusivism Error',
          whyTempting: 'Japanese Zen is famous.',
          refutation: 'Critical Buddhism actually attacked Sōtō Zen’s original-enlightenment (hongaku) thought.',
        },
      },
    },
    {
      id: 'bmr-q-026',
      number: 26,
      tier: 'Basic',
      subfield: 'olcott-theosophical-universalism',
      topic: 'The Six-Colored Buddhist Flag (1885)',
      sourceAnchor: 'Henry Steel Olcott, Old Diary Leaves; Stephen Prothero (1996)',
      stem: 'How was the six-colored Buddhist Flag (first hoisted in Colombo on Vesak 1885) actually created?',
      options: [
        'It was excavated from a 3rd-century BCE Mauryan pillar at Sāñcī',
        'It was designed solely by Madame Blavatsky in New York without Sinhala input',
        'It was conceived by the Colombo Committee (including Sinhala lay leaders and monks) and refined in proportion by Olcott to represent the six colors of the Buddha’s aura',
        'It was adopted from the imperial banner of the Qing Dynasty in Beijing',
      ],
      correctIndex: 2,
      correctExplanation:
        'The Colombo Committee (led by Sinhala revivalists such as Carolis Pujitha Gunawardena) designed the flag around the six colors of the Buddha’s radiance in Theravāda tradition, and Olcott suggested standardizing its proportions into a practical rectangular flag.',
      teachingTakeaway:
        'Even the iconic Buddhist Flag was a collaborative Colombo-Olcott creation, not a solo Western invention.',
      distractorAnalysis: {
        0: {
          trapName: 'Ancient Artifact Myth',
          whyTempting: 'Flags often claim ancient roots.',
          refutation: 'No Mauryan pillar contains a six-colored cloth flag; it was created in 1885.',
        },
        1: {
          trapName: 'Solo Theosophist Attribution',
          whyTempting: 'Blavatsky co-founded Theosophy with Olcott.',
          refutation: 'The Colombo Committee originated the flag; Blavatsky was not its designer.',
        },
        3: {
          trapName: 'East Asian Imperial Swap',
          whyTempting: 'Qing flags were colorful.',
          refutation: 'The Qing Dragon Flag has no connection to the 1885 Sri Lankan Buddhist Flag.',
        },
      },
    },
    {
      id: 'bmr-q-027',
      number: 27,
      tier: 'Basic',
      subfield: 'dharmapala-protestant-buddhism',
      topic: '1893 World’s Parliament of Religions in Chicago',
      sourceAnchor: 'Anagārika Dharmapala, "The World’s Debt to Buddha" (1893)',
      stem: 'Which Asian Buddhist delegates famously addressed the 1893 World’s Parliament of Religions in Chicago, catalyzing global Buddhist modernism?',
      options: [
        'Ledi Sayadaw and Taixu',
        'Yinshun and Mahāsī Sayadaw',
        'Anagārika Dharmapala (representing Southern/Theravāda Buddhism) and Shaku Sōen (representing Japanese Rinzai Zen)',
        'T.W. Rhys Davids and Max Müller',
      ],
      correctIndex: 2,
      correctExplanation:
        'Dharmapala and Japanese Rinzai Zen master Shaku Sōen (whose translations were later aided by his student D.T. Suzuki) captivated Chicago audiences by presenting Buddhism as rational, compassionate, and compatible with modern science.',
      teachingTakeaway:
        'Chicago 1893 was the debut stage for Asian Buddhist modernists speaking directly to the Western public.',
      distractorAnalysis: {
        0: {
          trapName: 'Wrong Reformer Pair',
          whyTempting: 'Ledi and Taixu were major reformers.',
          refutation: 'Taixu was only three years old in 1893, and Ledi Sayadaw never attended Chicago.',
        },
        1: {
          trapName: '20th-Century Anachronism',
          whyTempting: 'Both are central to this suite.',
          refutation: 'Mahāsī (b. 1904) and Yinshun (b. 1906) were not yet born in 1893.',
        },
        3: {
          trapName: 'European Philologist Swap',
          whyTempting: 'Müller and Rhys Davids were famous.',
          refutation: 'They were European scholars, not the Asian Buddhist delegates in Chicago.',
        },
      },
    },
    {
      id: 'bmr-q-028',
      number: 28,
      tier: 'Intermediate',
      subfield: 'burmese-mass-vipassana',
      topic: 'Traditional Objections to Dry-Insight Retreats',
      sourceAnchor: 'Erik Braun (2013); Mahāsī Sayadaw, Progress of Insight',
      stem: 'Why did some conservative Theravāda forest monks in Sri Lanka and Thailand criticize Mahāsī Sayadaw’s dry-insight (sukkhavipassaka) method?',
      options: [
        'They argued that Mahāsī required too many years of forest solitude before starting insight',
        'They claimed Mahāsī’s method was too devoted to Tantric mantra recitation',
        'They objected that bypassing deep absorption (jhāna / appanā-samādhi) in favor of momentary concentration and abdominal noting diverged from the Nikāya sequence',
        'They accused Mahāsī of abolishing the Pāli language in Burma',
      ],
      correctIndex: 2,
      correctExplanation:
        'Sri Lankan and Thai critics (such as Kassapa Thera and later forest teachers) contended that the early suttas pair vipassanā with jhāna mastery, warning that dry-insight shortcuts could mistake restless somatic sensations for genuine path-knowledge.',
      teachingTakeaway:
        'The jhāna-vs.-dry-insight debate remains one of the sharpest internal controversies in modern Theravāda.',
      distractorAnalysis: {
        0: {
          trapName: 'Critique Inversion',
          whyTempting: 'Forest monks value solitude.',
          refutation: 'Critics faulted Mahāsī for *skipping* long preparatory samatha solitude, not requiring too much of it.',
        },
        1: {
          trapName: 'Tantric Mislabeling',
          whyTempting: 'Noting involves mental words.',
          refutation: 'Mental noting of "rising, falling" is satipaṭṭhāna labeling, not Tantric mantra.',
        },
        3: {
          trapName: 'Linguistic Falsehood',
          whyTempting: 'Mahāsī taught in vernacular Burmese.',
          refutation: 'Mahāsī was a distinguished Pāli scholar and Sixth Council questioner.',
        },
      },
    },
    {
      id: 'bmr-q-029',
      number: 29,
      tier: 'Intermediate',
      subfield: 'taixu-renjian-fojiao',
      topic: 'Taixu’s "Three Revolutions"',
      sourceAnchor: 'Taixu, Zhengli Sengqie Zhidu Lun (1915); Don Pittman (2001)',
      stem: 'What were the three targets of Master Taixu’s proposed "Three Revolutions" (san da geming) for Chinese Buddhism?',
      options: [
        'Doctrine (jiaoli), monastic organization (sengzhi), and temple property/economy (sichan)',
        'Diet, robe color, and meditation posture',
        'Tibetan grammar, Sanskrit meter, and Pāli prosody',
        'Imperial taxation, naval defense, and railway construction',
      ],
      correctIndex: 0,
      correctExplanation:
        'Taixu called for revolutionizing (1) doctrine—shifting from ghost-rituals to human-life Buddhism; (2) monastic organization—modernizing sangha governance and seminaries; and (3) temple property—converting private hereditary/commercial estates into public educational and charitable trusts.',
      teachingTakeaway:
        'Taixu recognized that doctrinal reform fails without institutional and economic restructuring.',
      distractorAnalysis: {
        1: {
          trapName: 'Trivialization',
          whyTempting: 'Monastic reforms sometimes touch dress.',
          refutation: 'Taixu’s Three Revolutions targeted structural doctrine, governance, and property.',
        },
        2: {
          trapName: 'Philological Diversion',
          whyTempting: 'Taixu’s Wuchang seminary did teach languages.',
          refutation: 'Philology was not the triad of Taixu’s Three Revolutions.',
        },
        3: {
          trapName: 'Secular State Mix-up',
          whyTempting: 'Republican reformers debated railways and navies.',
          refutation: 'Taixu’s Three Revolutions were specifically internal to the Chinese Buddhist sangha.',
        },
      },
    },
    {
      id: 'bmr-q-030',
      number: 30,
      tier: 'Intermediate',
      subfield: 'taixu-renjian-fojiao',
      topic: 'Postwar Taiwanese Flowering of Humanistic Buddhism',
      sourceAnchor: 'Don Pittman (2001); Charles B. Jones, Buddhism in Taiwan (1999)',
      stem: 'Which cluster of major postwar Taiwanese Buddhist movements directly institutionalized Taixu’s and Yinshun’s *renjian fojiao* vision in hospitals, universities, and global disaster relief?',
      options: [
        'Sōka Gakkai, Risshō Kōseikai, and Nichiren Shōshū',
        'The Maha Bodhi Society, YMBA, and Sarvodaya Shramadana',
        'Tzu Chi (Zhengyan), Fo Guang Shan (Xingyun), and Dharma Drum Mountain (Shengyan)',
        'The Pali Text Society and the Insight Meditation Society',
      ],
      correctIndex: 2,
      correctExplanation:
        'Although Taixu’s reforms stalled on the war-torn mainland, his students and Yinshun’s disciples (including Ven. Zhengyan of Tzu Chi, Ven. Xingyun of Fo Guang Shan, and Ven. Shengyan of Dharma Drum) made renjian fojiao the powerhouse of modern Taiwan.',
      teachingTakeaway:
        'Taiwan’s "Four Great Mountains" represent the largest institutional realization of Republican-era Chinese Buddhist modernism.',
      distractorAnalysis: {
        0: {
          trapName: 'Japanese New Religions Swap',
          whyTempting: 'Sōka Gakkai is a huge modern East Asian lay movement.',
          refutation: 'Those are Japanese Nichiren-based movements, not Taiwanese renjian fojiao.',
        },
        1: {
          trapName: 'Sri Lankan Movement Swap',
          whyTempting: 'Sarvodaya is also socially engaged.',
          refutation: 'These are Sri Lankan Theravāda organizations.',
        },
        3: {
          trapName: 'Anglophone Organization Swap',
          whyTempting: 'IMS and PTS are influential modern institutions.',
          refutation: 'Neither is a Taiwanese Humanistic Buddhist order.',
        },
      },
    },
    {
      id: 'bmr-q-031',
      number: 31,
      tier: 'Advanced',
      subfield: 'yinshun-neo-madhyamaka',
      topic: 'Yinshun’s "Qili Qiji" Hermeneutic Principle',
      sourceAnchor: 'Yinshun, Qili Qiji zhi Renjian Fojiao (1989)',
      stem: 'In Ven. Yinshun’s hermeneutic standard *qili qiji* (契理契機), what must an authentic Humanistic Buddhism harmonize?',
      options: [
        'Royal patronage (*wangfa*) and monastic secrecy (*mimi*)',
        'Western scientific materialism (*kexue*) and Daoist immortality (*xiandao*)',
        'Funerary profit (*chaodu*) and state censorship (*shencha*)',
        'Accordance with ultimate Dharma-principle (*qili*, emptiness/dependent origination) and responsiveness to contemporary human capacities (*qiji*)',
      ],
      correctIndex: 3,
      correctExplanation:
        'Yinshun insisted that reform cannot merely chase modern trends (*qiji* alone risks secularizing Buddhism into mere social work) nor ignore historical context (*qili* alone risks irrelevance); both principle and capacity must align.',
      teachingTakeaway:
        '*Qili qiji* is Yinshun’s razor against both secular dilution and rigid antiquarianism.',
      distractorAnalysis: {
        0: {
          trapName: 'Premodern Political Pair',
          whyTempting: 'Chinese Buddhism engaged the state.',
          refutation: 'Qili qiji concerns Dharma-principle and audience capacity, not royal secrecy.',
        },
        1: {
          trapName: 'Syncretic Misreading',
          whyTempting: 'Modernists engaged science.',
          refutation: 'Yinshun rejected Daoist immortality and materialism as non-Buddhist.',
        },
        2: {
          trapName: 'Anti-Reform Caricature',
          whyTempting: 'Chaodu (funerary rites) appears in Taixu’s critique.',
          refutation: 'Yinshun opposed commercialized funerary Buddhism.',
        },
      },
    },
    {
      id: 'bmr-q-032',
      number: 32,
      tier: 'Advanced',
      subfield: 'yinshun-neo-madhyamaka',
      topic: '1950s Taiwanese Controversy Over Fofa Gailun',
      sourceAnchor: 'Marcus Bingenheimer, "Writing History of Buddhist Thought in 20th Century China" (2009)',
      stem: 'Why was Ven. Yinshun’s 1949 book *Fofa Gailun* (Introduction to the Buddhadharma) briefly investigated by Kuomintang authorities in 1950s Taiwan?',
      options: [
        'Conservative monks alleged that his emphasis on historical human-world Buddhism and critique of "True Permanent Mind" sounded dangerously close to Marxist materialism',
        'Because the book was written in Pāli rather than Mandarin',
        'Because Yinshun advocated restoring the Qing Dynasty monarchy',
        'Because he translated Karl Marx’s Das Kapital into Classical Chinese',
      ],
      correctIndex: 0,
      correctExplanation:
        'During Taiwan’s White Terror, conservative monastic rivals accused Yinshun’s rejection of eternal cosmic Mind and his phrase "the Buddhas appear in the human world" of smuggling communist materialism—an accusation Yinshun refuted.',
      teachingTakeaway:
        'Philosophical panjiao debates in 20th-century Taiwan carried real political peril under authoritarian anti-communism.',
      distractorAnalysis: {
        1: {
          trapName: 'Language Fiction',
          whyTempting: 'Yinshun valued the Āgamas.',
          refutation: 'Fofa Gailun was written in lucid modern Chinese.',
        },
        2: {
          trapName: 'Monarchist Fabrication',
          whyTempting: 'Qing nostalgia existed in some circles.',
          refutation: 'Yinshun had zero interest in restoring the Qing monarchy.',
        },
        3: {
          trapName: 'Translation Myth',
          whyTempting: 'He was accused of Marxist sympathy.',
          refutation: 'Yinshun never translated Das Kapital; the charge was a polemical smear by doctrinal rivals.',
        },
      },
    },
    {
      id: 'bmr-q-033',
      number: 33,
      tier: 'Advanced',
      subfield: 'mcmahan-buddhist-modernism',
      topic: 'Romanticism & Transcendentalism in Buddhist Modernism',
      sourceAnchor: 'David L. McMahan, The Making of Buddhist Modernism (2008), ch. 5',
      stem: 'How did 19th-century European Romanticism and American Transcendentalism shape modern Western understandings of Buddhism?',
      options: [
        'They encouraged reading Buddhism as a strict scholastic logic of Abhidharma lists',
        'They insisted that Buddhism could only be practiced inside celibate Asian monasteries',
        'They infused Buddhist modernism with reverence for spontaneous Nature, creative intuition, and the inner authority of the solitary individual over institutional dogma',
        'They persuaded Buddhists to abandon meditation in favor of industrial factory labor',
      ],
      correctIndex: 2,
      correctExplanation:
        'McMahan shows that Romantic/Transcendentalist ideals (Emerson, Thoreau, Whitman) merged with East Asian Zen and nature poetry, producing the modern trope of Buddhism as spontaneous ecological intuition free of institutional rules.',
      teachingTakeaway:
        'Contemporary "nature-spirituality" Buddhism owes as much to Wordsworth and Thoreau as to Dōgen or Hui-neng.',
      distractorAnalysis: {
        0: {
          trapName: 'Scholastic Inversion',
          whyTempting: 'Abhidharma is famous for lists.',
          refutation: 'Romantics despised dry scholasticism and sought poetic intuition.',
        },
        1: {
          trapName: 'Monastic Exclusivism',
          whyTempting: 'Traditionalism stresses monasticism.',
          refutation: 'Transcendentalism elevated the solitary lay individual in nature, not monastic vows.',
        },
        3: {
          trapName: 'Industrial Reversal',
          whyTempting: 'Modernity is industrial.',
          refutation: 'Romanticism was a reaction *against* industrial mechanization.',
        },
      },
    },
    {
      id: 'bmr-q-034',
      number: 34,
      tier: 'Expert',
      subfield: 'mcmahan-buddhist-modernism',
      topic: 'Bhikkhu Bodhi’s Critique of Kālāma Sutta Relativism',
      sourceAnchor: 'Bhikkhu Bodhi, "A Look at the Kalama Sutta" (BPS Bodhi Leaves No. 109, 1988)',
      stem: 'According to Bhikkhu Bodhi, what crucial canonical context is erased when modernists treat the *Kālāma Sutta* (AN 3.65) as a blanket endorsement of "believe whatever works for you"?',
      options: [
        'The sutta actually commands the Kālāmas to obey Brahmans without question',
        'The sutta tells the Kālāmas to reject all ethical precepts',
        'The sutta anchors testing in whether states lead to greed, hatred, and delusion, instructs consulting "the wise" (viññū), and concludes with Four Solaces explicitly affirming kamma and rebirth',
        'The sutta was written in 1893 by Anagārika Dharmapala',
      ],
      correctIndex: 2,
      correctExplanation:
        'Bhikkhu Bodhi points out that the Buddha’s epistemic criterion is not subjective preference ("whatever feels good"), but objective ethical-psychological wholesomeness verified alongside the wise and culminating in the Four Solaces.',
      teachingTakeaway:
        'Reading the full sutta dismantles the modernist myth that the Buddha taught relativistic individualism.',
      distractorAnalysis: {
        0: {
          trapName: 'Vedic Reversal',
          whyTempting: 'Kālāmas were confused by competing teachers.',
          refutation: 'The Buddha explicitly advised against blind acceptance of tradition or authority.',
        },
        1: {
          trapName: 'Antinomian Error',
          whyTempting: 'Anti-dogmatism can sound antinomian.',
          refutation: 'The sutta’s core test is explicitly moral: overcoming lobha, dosa, and moha.',
        },
        3: {
          trapName: 'Modern Forgery Fiction',
          whyTempting: 'Dharmapala popularized it.',
          refutation: 'AN 3.65 is a genuine Pāli Aṅguttara Nikāya discourse, though its modern reading is selective.',
        },
      },
    },
    {
      id: 'bmr-q-035',
      number: 35,
      tier: 'Expert',
      subfield: 'colonial-textualization',
      topic: 'Anne Blackburn’s Nuance on Colonial Sri Lanka',
      sourceAnchor: 'Anne M. Blackburn, Locations of Buddhism: Colonialism and Modernity in Sri Lanka (2010)',
      stem: 'How does Anne Blackburn’s *Locations of Buddhism* refine the classic Gombrich-Obeyesekere "Protestant Buddhism" thesis?',
      options: [
        'She argues that Sinhala monastics like Hikkaḍuvē Sumaṅgala operated within long-standing Lankan and pan-Theravāda networks of scholasticism and patronage that were never wholly reducible to British colonial mimicry',
        'She claims that British colonialism had zero impact on Sri Lankan Buddhism',
        'She proves that Olcott invented the Pāli Tipiṭaka in 1881',
        'She argues that Dharmapala was a secret agent of the Church of England',
      ],
      correctIndex: 0,
      correctExplanation:
        'Blackburn shows that 19th-century Lankan monks (especially Sumaṅgala) drew on precolonial Lankan/Siamese/Burmese monastic lineages and local pedagogical traditions even while engaging colonial print and bureaucracy.',
      teachingTakeaway:
        'Postcolonial scholarship warns against letting "Protestant Buddhism" erase indigenous monastic continuity.',
      distractorAnalysis: {
        1: {
          trapName: 'Overstatement of Thesis',
          whyTempting: 'Revisionist scholars push back on predecessors.',
          refutation: 'Blackburn acknowledges colonial impact; she simply rejects reducing all Lankan agency to colonial reaction.',
        },
        2: {
          trapName: 'Absurd Chronology',
          whyTempting: 'Olcott wrote a Catechism.',
          refutation: 'The Pāli Tipiṭaka predates Olcott by nearly two millennia.',
        },
        3: {
          trapName: 'Conspiracy Fabrication',
          whyTempting: 'Dharmapala’s style was "Protestant."',
          refutation: 'Dharmapala was a fierce opponent of Christian missionaries.',
        },
      },
    },
    {
      id: 'bmr-q-036',
      number: 36,
      tier: 'Basic',
      subfield: 'burmese-mass-vipassana',
      topic: 'S.N. Goenka’s Global Expansion',
      sourceAnchor: 'Ingrid Jordt (2007); Erik Braun (2013)',
      stem: 'Who carried Sayagyi U Ba Khin’s Burmese 10-day body-scanning vipassanā method back to India in 1969 and built a worldwide network of non-sectarian centers?',
      options: [
        'Mahāsī Sayadaw',
        'Anagārika Dharmapala',
        'S.N. Goenka',
        'Master Taixu',
      ],
      correctIndex: 2,
      correctExplanation:
        'Satya Narayan Goenka, a Burmese-born Indian industrialist who trained under U Ba Khin in Rangoon, returned to India in 1969 and established global 10-day Vipassana courses framed as a universal "art of living."',
      teachingTakeaway:
        'Goenka’s network is one of the most successful globalizations of a 20th-century Burmese lay meditation lineage.',
      distractorAnalysis: {
        0: {
          trapName: 'Lineage Swap',
          whyTempting: 'Mahāsī also went global.',
          refutation: 'Mahāsī taught abdominal noting, not U Ba Khin’s body-scanning.',
        },
        1: {
          trapName: 'Era Mismatch',
          whyTempting: 'Dharmapala worked in India.',
          refutation: 'Dharmapala died in 1933, decades before Goenka began teaching in 1969.',
        },
        3: {
          trapName: 'Tradition Swap',
          whyTempting: 'Taixu visited India/Asia.',
          refutation: 'Taixu was a Chinese Mahāyāna reformer who died in 1947.',
        },
      },
    },
    {
      id: 'bmr-q-037',
      number: 37,
      tier: 'Intermediate',
      subfield: 'olcott-theosophical-universalism',
      topic: 'Scientific Apologetics in Olcott & Dharmapala',
      sourceAnchor: 'Donald S. Lopez Jr., Buddhism and Science: A Guide for the Perplexed (2008)',
      stem: 'Why did 19th-century reformers like Olcott and Dharmapala repeatedly pair Buddhism with contemporary Victorian science (evolution, conservation of energy, astronomy)?',
      options: [
        'To turn the tables on Christian missionaries by arguing that Buddhism—unlike Biblical literalism—was already harmonious with modern scientific reason',
        'Because the Pāli Canon contains equations for Newtonian calculus',
        'To persuade British authorities to close all monasteries and open chemistry labs',
        'Because Charles Darwin ordained as a Theravāda monk in Colombo',
      ],
      correctIndex: 0,
      correctExplanation:
        'Facing missionary claims that Buddhism was idolatrous superstition, Asian and Theosophical apologists weaponized Buddhism’s non-theistic causality (kamma, dependent origination) to outflank Christianity as the truly "scientific religion."',
      teachingTakeaway:
        'The "Buddhism and Science" discourse began as an anti-missionary apologetic strategy in colonial Asia.',
      distractorAnalysis: {
        1: {
          trapName: 'Anachronistic Text Claim',
          whyTempting: 'Modernists claim scientific parallels.',
          refutation: 'The Pāli Canon contains no Newtonian calculus.',
        },
        2: {
          trapName: 'Anti-Monastic Distortion',
          whyTempting: 'Science labs were modern.',
          refutation: 'Reformers wanted to defend and modernize Buddhist institutions, not abolish monasteries.',
        },
        3: {
          trapName: 'Biographical Fiction',
          whyTempting: 'Evolution was cited by Dharmapala.',
          refutation: 'Charles Darwin never ordained as a Buddhist monk.',
        },
      },
    },
    {
      id: 'bmr-q-038',
      number: 38,
      tier: 'Intermediate',
      subfield: 'colonial-textualization',
      topic: 'Max Müller and the Sacred Books of the East',
      sourceAnchor: 'Philip C. Almond (1988); Tomoko Masuzawa, The Invention of World Religions (2005)',
      stem: 'How did Max Müller’s monumental *Sacred Books of the East* series (1879–1910) reinforce the modernist category of "World Religions"?',
      options: [
        'By prioritizing ethnographic interviews with village priests over written scriptures',
        'By canonizing a curated set of classical Asian texts as the "Bibles" of each religion, cementing textualism as the standard of religious authenticity',
        'By excluding all Buddhist texts in favor of European philosophy',
        'By translating only contemporary 19th-century newspaper articles',
      ],
      correctIndex: 1,
      correctExplanation:
        'Müller’s 50-volume series—including Rhys Davids’s and Fausböll’s Pāli translations—modeled Asian traditions on the Protestant "Book," teaching global readers to equate a religion with its ancient translated canon.',
      teachingTakeaway:
        'The "World Religions" paradigm itself was built on a Protestant scripture-centric template.',
      distractorAnalysis: {
        0: {
          trapName: 'Methodological Opposite',
          whyTempting: 'Ethnography is standard today.',
          refutation: 'Müller famously worked as an armchair philologist in Oxford and never visited India.',
        },
        2: {
          trapName: 'Content Falsehood',
          whyTempting: 'Müller was a Vedic Sanskritist.',
          refutation: 'The Sacred Books of the East included multiple landmark volumes of Buddhist suttas and vinaya.',
        },
        3: {
          trapName: 'Genre Error',
          whyTempting: 'Print media mattered in the 1880s.',
          refutation: 'The series exclusively translated ancient classical scriptures.',
        },
      },
    },
    {
      id: 'bmr-q-039',
      number: 39,
      tier: 'Intermediate',
      subfield: 'dharmapala-protestant-buddhism',
      topic: 'Collapse of the Traditional Lay-Monastic Division of Labor',
      sourceAnchor: 'Gombrich & Obeyesekere, Buddhism Transformed (1988)',
      stem: 'In Gombrich and Obeyesekere’s account, what structural shift occurred between traditional village Theravāda and Protestant Buddhism regarding nibbāna and meditation?',
      options: [
        'Traditionally, laypeople focused on generosity (dāna) for merit and better rebirth while monks pursued meditation/nibbāna; Protestant Buddhism urged laypeople to study texts and meditate for nibbāna directly',
        'Traditionally, laypeople meditated while monks only farmed land',
        'Protestant Buddhism banned laypeople from reading the Tipiṭaka',
        'Traditional village Buddhism rejected the concept of merit (puñña)',
      ],
      correctIndex: 0,
      correctExplanation:
        'Traditional Sri Lankan society maintained a clear division of labor (merit-making laity supporting renunciant monks); Protestant Buddhism democratized scriptural literacy and meditation to the urban laity.',
      teachingTakeaway:
        'Laicization is the single most consequential sociological shift in modern Theravāda.',
      distractorAnalysis: {
        1: {
          trapName: 'Historical Reversal',
          whyTempting: 'Some monks did manage temple lands.',
          refutation: 'Laypeople historically did not monopolize meditation while monks farmed.',
        },
        2: {
          trapName: 'Scripturalism Inversion',
          whyTempting: 'Catholicism once restricted vernacular Bibles.',
          refutation: 'Protestant Buddhism actively *promoted* lay reading of vernacular and English canons.',
        },
        3: {
          trapName: 'Merit Denial Error',
          whyTempting: 'Modernists sometimes downplay puñña.',
          refutation: 'Traditional village Buddhism was centered squarely on puñña (merit-making).',
        },
      },
    },
    {
      id: 'bmr-q-040',
      number: 40,
      tier: 'Advanced',
      subfield: 'taixu-renjian-fojiao',
      topic: 'Taixu’s Debate with Yinguang and Traditionalists',
      sourceAnchor: 'Don A. Pittman, Toward a Modern Chinese Buddhism (2001)',
      stem: 'Why did traditionalist Chinese Pure Land master Ven. Yinguang (印光) express reservations about Taixu’s radical institutional reforms?',
      options: [
        'Yinguang feared that sidelining traditional Pure Land recitation and monastic discipline in favor of modern schools and social activism would dilute soteriological urgency and secularize the sangha',
        'Yinguang was a Christian missionary disguised as a Chinese monk',
        'Yinguang wanted to abolish Amitābha recitation in favor of Pāli vipassanā',
        'Yinguang supported the state confiscation of all Buddhist temples',
      ],
      correctIndex: 0,
      correctExplanation:
        'Yinguang (1861–1940) prioritized deep faith, vinaya, and sincere nianfo for rebirth in Sukhāvatī, worrying that Taixu’s westernized seminaries and worldly activism risked turning monks into secular intellectuals.',
      teachingTakeaway:
        'The Taixu–Yinguang tension illustrates the classic modernist dilemma: how to engage the world without losing transcendence.',
      distractorAnalysis: {
        1: {
          trapName: 'Absurd Fabrication',
          whyTempting: 'Polemics were intense.',
          refutation: 'Yinguang is revered as the Thirteenth Patriarch of Chinese Pure Land Buddhism.',
        },
        2: {
          trapName: 'Tradition Flip',
          whyTempting: 'Vipassanā is another major reform.',
          refutation: 'Yinguang was a lifelong champion of Amitābha nianfo.',
        },
        3: {
          trapName: 'Political Inversion',
          whyTempting: 'They disagreed on strategy.',
          refutation: 'Both Taixu and Yinguang opposed state confiscation of temple property.',
        },
      },
    },
    {
      id: 'bmr-q-041',
      number: 41,
      tier: 'Advanced',
      subfield: 'yinshun-neo-madhyamaka',
      topic: 'Yinshun on "Human-World" Buddhahood',
      sourceAnchor: 'Yinshun, Fofa Gailun (1949)',
      stem: 'What canonical statement from the *Ekottarāgama* did Ven. Yinshun repeatedly cite to prove that Humanistic Buddhism is grounded in early scripture rather than modern invention?',
      options: [
        '"All Buddhas, the World-Honored Ones, appear in the human world—never in the heavens to attain Buddhahood"',
        '"Only celestial Bodhisattvas in Tuṣita Heaven can attain awakening"',
        '"Monks must never speak to laypeople about ethics"',
        '"Emptiness means the non-existence of social responsibility"',
      ],
      correctIndex: 0,
      correctExplanation:
        'Yinshun’s signature proof-text—"諸佛世尊，皆出人間，非由天而得也"—from the Ekottarāgama establishes the human realm (not heavenly realms or post-mortem pure lands) as the unique locus of Buddhahood.',
      teachingTakeaway:
        'Yinshun countered conservative critics by grounding human-world primacy in the early Chinese Āgamas themselves.',
      distractorAnalysis: {
        1: {
          trapName: 'Celestial Inversion',
          whyTempting: 'Maitreya resides in Tuṣita Heaven.',
          refutation: 'Even Maitreya must descend to the human world to attain Buddhahood.',
        },
        2: {
          trapName: 'Anti-Laity Distortion',
          whyTempting: 'Some vinaya rules restrict interaction.',
          refutation: 'The Buddha constantly taught ethics to householders.',
        },
        3: {
          trapName: 'Nihilistic Misreading',
          whyTempting: 'Śūnyatā is often misread as nihilism.',
          refutation: 'For Yinshun, emptiness equals dependent origination, which *grounds* ethical responsibility.',
        },
      },
    },
    {
      id: 'bmr-q-042',
      number: 42,
      tier: 'Expert',
      subfield: 'mcmahan-buddhist-modernism',
      topic: 'Detraditionalization and "Spiritual But Not Religious"',
      sourceAnchor: 'David L. McMahan, The Making of Buddhist Modernism (2008), ch. 2 & 7',
      stem: 'How does McMahan’s concept of "detraditionalization" explain the contemporary Western appeal of secular mindfulness and "Buddhist-inspired" wellness?',
      options: [
        'It elevates individual inner authority and personal choice over external monastic hierarchy, lineage, and communal obligation, allowing techniques to be extracted from religious institutions',
        'It requires every mindfulness practitioner to memorize the entire Pāli Vinaya in Pāli',
        'It strengthens traditional village temple festivals in rural Thailand',
        'It forbids psychologists from studying meditation clinically',
      ],
      correctIndex: 0,
      correctExplanation:
        'Rooted in Western Enlightenment autonomy and Protestant inwardness, detraditionalization treats institutions as optional husks and the individual’s private experience as sovereign—making meditation portable into clinics and corporations.',
      teachingTakeaway:
        'Detraditionalization is what turns a monastic path of liberation into an unbundled, consumer-friendly wellness technique.',
      distractorAnalysis: {
        1: {
          trapName: 'Traditionalist Opposite',
          whyTempting: 'Vinaya is central to monasticism.',
          refutation: 'Detraditionalization bypasses vinaya and lineage obligations.',
        },
        2: {
          trapName: 'Rural Continuation Trap',
          whyTempting: 'Village Buddhism persists in Asia.',
          refutation: 'Detraditionalization specifically erodes inherited communal-ritual authority.',
        },
        3: {
          trapName: 'Clinical Inversion',
          whyTempting: 'Some traditionalists distrust secular science.',
          refutation: 'Detraditionalization *enabled* clinical psychology to adopt mindfulness.',
        },
      },
    },
    {
      id: 'bmr-q-043',
      number: 43,
      tier: 'Expert',
      subfield: 'burmese-mass-vipassana',
      topic: 'Insight Meditation Society (IMS) & Burmese Lineage',
      sourceAnchor: 'Erik Braun (2013); Jeff Wilson, Mindful America (2014)',
      stem: 'Which 1975 American foundation became the primary institutional bridge translating Mahāsī Sayadaw’s and U Ba Khin’s Burmese vipassanā into the American Insight Meditation movement?',
      options: [
        'The Pali Text Society in Boston',
        'The Maha Bodhi Society of Chicago',
        'The Insight Meditation Society (IMS) in Barre, Massachusetts, co-founded by Joseph Goldstein, Jack Kornfield, and Sharon Salzberg',
        'Dharma Drum Mountain in Taipei',
      ],
      correctIndex: 2,
      correctExplanation:
        'Trained in Asia under Mahāsī Sayadaw, U Pandita, Ajahn Chah, and Munindra (a disciple of Mahāsī and Goenka’s circles), Goldstein, Kornfield, and Salzberg founded IMS in 1975, launching American vipassanā and later cross-pollinating with Jon Kabat-Zinn’s MBSR.',
      teachingTakeaway:
        'Modern American mindfulness traces a direct genealogical line back to post-1885 Burmese lay meditation.',
      distractorAnalysis: {
        0: {
          trapName: 'City & Organization Mismatch',
          whyTempting: 'PTS is famous.',
          refutation: 'The PTS is in London/UK, not Boston, and is a textual society.',
        },
        1: {
          trapName: 'Organization Swap',
          whyTempting: 'Dharmapala spoke in Chicago.',
          refutation: 'The Maha Bodhi Society was founded in Colombo/Calcutta in 1891.',
        },
        3: {
          trapName: 'Tradition & Geography Swap',
          whyTempting: 'Dharma Drum is major.',
          refutation: 'Dharma Drum Mountain is Master Shengyan’s Chinese Chan/Humanistic Buddhist center in Taiwan.',
        },
      },
    },
    {
      id: 'bmr-q-044',
      number: 44,
      tier: 'Expert',
      subfield: 'yinshun-neo-madhyamaka',
      topic: 'Yinshun’s Synthesis of Emptiness and Dependent Origination',
      sourceAnchor: 'Yinshun, Zhongguan Jinlun (Modern Treatise on Madhyamaka, 1949)',
      stem: 'Why did Ven. Yinshun insist that Madhyamaka *śūnyatā* (emptiness) must never be separated from *pratītyasamutpāda* (dependent origination) in his critique of Chinese Buddhist metaphysics?',
      options: [
        'Because separating emptiness from dependent origination turns emptiness into either nihilistic nothingness or a transcendent, unchanging Absolute (like Brahman/Ātman), undermining ethical action in history',
        'Because Nāgārjuna taught that dependent origination is an illusion created by Śaṅkara',
        'Because Yinshun wanted to replace Madhyamaka with Sarvāstivāda eternalism',
        'Because dependent origination applies only to rocks, whereas emptiness applies only to Buddha-nature',
      ],
      correctIndex: 0,
      correctExplanation:
        'Following MMK 24.18, Yinshun argued that emptiness *is* dependent origination: things lack independent self-nature precisely because they arise interdependently—which makes historical, compassionate action in the human world both possible and urgent.',
      teachingTakeaway:
        'For Yinshun, *yuánqǐ xìngkōng* (dependent origination is emptiness) is the philosophical engine of social ethics.',
      distractorAnalysis: {
        1: {
          trapName: 'Chronological & Doctrinal Error',
          whyTempting: 'Śaṅkara is often compared with Madhyamaka.',
          refutation: 'Śaṅkara lived centuries after Nāgārjuna and defended Advaita Brahman, not pratītyasamutpāda.',
        },
        2: {
          trapName: 'School Inversion',
          whyTempting: 'Sarvāstivāda was an early Abhidharma school.',
          refutation: 'Madhyamaka explicitly refuted Sarvāstivāda svabhāva realism.',
        },
        3: {
          trapName: 'Dualistic Split',
          whyTempting: 'Buddha-nature is a real topic.',
          refutation: 'Yinshun rejected any ontological split between phenomena and emptiness.',
        },
      },
    },
    {
      id: 'bmr-q-045',
      number: 45,
      tier: 'Expert',
      subfield: 'mcmahan-buddhist-modernism',
      topic: 'Avoiding Essentialism in Studying Buddhist Modernism',
      sourceAnchor: 'David L. McMahan, The Making of Buddhist Modernism (2008), Introduction & Conclusion',
      stem: 'What historiographical trap does McMahan warn scholars and practitioners against when evaluating Buddhist modernism?',
      options: [
        'Evaluating it solely through an essentialist "pure ancient Buddhism vs. corrupted Westernized fake" binary, rather than seeing Buddhism as a historically evolving tradition that has always hybridized with new cultures',
        'Assuming that 19th-century Sri Lanka was influenced by European colonialism',
        'Distinguishing between premodern ritual and modern psychologization',
        'Reading both Pāli texts and modern ethnographic studies',
      ],
      correctIndex: 0,
      correctExplanation:
        'McMahan notes that just as Indian Buddhism hybridized with Gandhāran, Chinese Daoist, and Tibetan cultures in the past, Buddhist modernism is a legitimate—if ambivalent—historical transformation forged jointly by Asian and Western actors.',
      teachingTakeaway:
        'Critiquing modernist blind spots does not require romanticizing an unchangeable "pure" premodern past.',
      distractorAnalysis: {
        1: {
          trapName: 'Obvious Fact Rejection',
          whyTempting: 'Colonialism can be overstated.',
          refutation: 'McMahan fully affirms the impact of European colonialism on Buddhist modernism.',
        },
        2: {
          trapName: 'Analytical Method Denial',
          whyTempting: 'Binaries can be tricky.',
          refutation: 'McMahan himself uses the distinction between premodern cosmology and modern psychologization.',
        },
        3: {
          trapName: 'Methodological Absurdity',
          whyTempting: 'Text vs. ethnography is a debate.',
          refutation: 'McMahan encourages combining textual history and ethnography.',
        },
      },
    },
    {
      id: 'bmr-q-046',
      number: 46,
      tier: 'Basic',
      subfield: 'taixu-renjian-fojiao',
      topic: 'Taixu’s Famous Maxim on Humanity and Buddhahood',
      sourceAnchor: 'Taixu, Complete Works; Don Pittman (2001)',
      stem: 'What does Master Taixu’s celebrated maxim "Rencheng ji Focheng" (人成即佛成) assert?',
      options: [
        'Only ordained monks can achieve human decency',
        'Becoming a fully realized, ethical human being is the direct foundation of attaining Buddhahood',
        'Buddhahood is a political office conferred by the Chinese president',
        'Animals and ghosts are closer to Buddhahood than human beings',
      ],
      correctIndex: 1,
      correctExplanation:
        'Taixu taught that the Bodhisattva path begins by perfecting human moral character (the Five Precepts and Ten Good Deeds) in society: "When humanity is perfected, Buddhahood is achieved."',
      teachingTakeaway:
        'This maxim bridged traditional Chinese ethical humanism with Mahāyāna soteriology.',
      distractorAnalysis: {
        0: {
          trapName: 'Clerical Exclusivism',
          whyTempting: 'Taixu was a monk.',
          refutation: 'Taixu explicitly opened this ethical path to all lay human beings.',
        },
        2: {
          trapName: 'Political Satire',
          whyTempting: 'Taixu engaged Republican leaders.',
          refutation: 'Focheng (Buddhahood) remained a spiritual-ethical awakening, not a state office.',
        },
        3: {
          trapName: 'Cosmological Inversion',
          whyTempting: 'All beings have Buddha-nature in Mahāyāna.',
          refutation: 'Classical Buddhism and Taixu both hold the human realm as uniquely favorable for awakening.',
        },
      },
    },
    {
      id: 'bmr-q-047',
      number: 47,
      tier: 'Intermediate',
      subfield: 'dharmapala-protestant-buddhism',
      topic: 'YMBA and Mimetic Institutions',
      sourceAnchor: 'Gombrich & Obeyesekere (1988); Stephen Prothero (1996)',
      stem: 'What does the founding of the Young Men’s Buddhist Association (YMBA) in Colombo in 1898 exemplify in the history of Buddhist modernism?',
      options: [
        'Adversarial mimetic borrowing—adopting the organizational model of the Christian YMCA to mobilize Buddhist youth and defend Buddhist culture',
        'A merger between the Anglican Church and the Maha Bodhi Society',
        'A purely military militia created by Ledi Sayadaw in Burma',
        'An ancient Aśokan guild revived from stone inscriptions',
      ],
      correctIndex: 0,
      correctExplanation:
        'Just as Olcott adopted the Sunday-school catechism, Sri Lankan lay activists founded the YMBA (modeled directly on the YMCA) to organize sports, debates, and Dharma exams for young Buddhists.',
      teachingTakeaway:
        'YMBA vs. YMCA is the textbook illustration of mimetic resistance in colonial South Asia.',
      distractorAnalysis: {
        1: {
          trapName: 'Ecumenical Fiction',
          whyTempting: 'Christian-Buddhist dialogue exists today.',
          refutation: 'The YMBA was created to *counter* Christian missionary influence, not merge with it.',
        },
        2: {
          trapName: 'Country & Role Error',
          whyTempting: 'Burma also had a YMBA later (1906).',
          refutation: 'The YMBA was a civic youth organization, not a military militia led by Ledi.',
        },
        3: {
          trapName: 'Antiquarian Myth',
          whyTempting: 'Aśoka created Dharma-mahāmātras.',
          refutation: 'The YMBA was an explicitly modern 1898 civic association.',
        },
      },
    },
    {
      id: 'bmr-q-048',
      number: 48,
      tier: 'Advanced',
      subfield: 'colonial-textualization',
      topic: 'Re-Importation of Orientalist Prestige into Asia',
      sourceAnchor: 'Donald S. Lopez Jr. (ed.), Curators of the Buddha (1995)',
      stem: 'What was the "boomerang effect" of European Orientalist philology on colonized Asian Buddhist intellectuals?',
      options: [
        'Asian reformers ignored European translations completely and burned English books',
        'Asian reformers cited European philological praise of "pure rationalist early Buddhism" as prestigious validation against Christian missionaries and local traditionalists alike',
        'European scholars moved permanently to Burmese forest monasteries and stopped publishing in Europe',
        'Colonized Asians abandoned all Asian languages and wrote only in Latin',
      ],
      correctIndex: 1,
      correctExplanation:
        'Reformers like Dharmapala eagerly quoted Max Müller, Edwin Arnold (The Light of Asia, 1879), and T.W. Rhys Davids to prove to colonial rulers and Westernized Asian elites that Buddhism was a rational, world-class philosophy.',
      teachingTakeaway:
        'Orientalist textualization was a two-way circuit: European praise became Asian anti-colonial capital.',
      distractorAnalysis: {
        0: {
          trapName: 'Rejectionist Fiction',
          whyTempting: 'Anti-colonialism can mean boycotting.',
          refutation: 'Dharmapala and Sinhala elites avidly read and cited PTS translations.',
        },
        2: {
          trapName: 'Biographical Reversal',
          whyTempting: 'A few Westerners did ordain later (e.g., Ñāṇatiloka).',
          refutation: 'Mainstream Orientalist philologists remained in European universities.',
        },
        3: {
          trapName: 'Linguistic Absurdity',
          whyTempting: 'Latin was a scholarly language in Europe.',
          refutation: 'Asian reformers wrote in English, Sinhala, Burmese, and Chinese, not Latin.',
        },
      },
    },
    {
      id: 'bmr-q-049',
      number: 49,
      tier: 'Expert',
      subfield: 'burmese-mass-vipassana',
      topic: 'Erik Braun’s Thesis on Ledi Sayadaw’s Traditionalism',
      sourceAnchor: 'Erik Braun, The Birth of Insight (2013)',
      stem: 'Why does Erik Braun argue in *The Birth of Insight* that calling Ledi Sayadaw a "secular modernist" is historically misleading?',
      options: [
        'Because Ledi never taught meditation to laypeople',
        'Because Ledi wrote only in Sanskrit and refused to use printing presses',
        'Because Ledi’s democratization of Abhidhamma and vipassanā was driven by deeply traditional Theravāda cosmology—preserving the 5,000-year sāsana against impending cosmic decline after the king’s exile',
        'Because Ledi rejected the Abhidhamma Piṭaka as a late forgery',
      ],
      correctIndex: 2,
      correctExplanation:
        'Braun demonstrates that Ledi embraced modern print, lay associations, and simplified manuals precisely to fulfill a conservative cosmological duty: safeguarding the sāsana and accelerating nibbāna before the predicted age of Dharma-decline.',
      teachingTakeaway:
        'Modernist institutions often grow out of profoundly premodern cosmological motivations.',
      distractorAnalysis: {
        0: {
          trapName: 'Historical Falsehood',
          whyTempting: 'Premodern monks rarely taught lay vipassanā.',
          refutation: 'Ledi famously pioneered lay Abhidhamma and vipassanā teaching.',
        },
        1: {
          trapName: 'Medium Error',
          whyTempting: 'Traditionalists sometimes distrusted print.',
          refutation: 'Ledi enthusiastically used Burmese print publishing to circulate his manuals.',
        },
        3: {
          trapName: 'Doctrinal Reversal',
          whyTempting: 'Some European scholars doubted Abhidhamma.',
          refutation: 'Ledi was one of Burma’s greatest champions and commentators on the Abhidhamma.',
        },
      },
    },
    {
      id: 'bmr-q-050',
      number: 50,
      tier: 'Expert',
      subfield: 'mcmahan-buddhist-modernism',
      topic: 'Robert Sharf’s Critique of Suzuki & Modernist Zen/Vipassanā',
      sourceAnchor: 'Robert H. Sharf, "Buddhist Modernism and the Rhetoric of Meditative Experience" (1995)',
      stem: 'In Robert Sharf’s analysis, why did 20th-century apologists (from D.T. Suzuki to modern vipassanā teachers) elevate "non-conceptual meditative experience" as the universal essence of Buddhism?',
      options: [
        'Because insulating an ineffable "pure inner experience" from doctrine, ritual, and history protected Buddhism from both scientific falsification and sectarian conflict',
        'Because medieval Chan and Theravāda texts never mention liturgy, precepts, or lineage',
        'Because William James converted D.T. Suzuki to Methodism in 1905',
        'Because neuroscientists in 1893 proved meditation creates alpha waves',
      ],
      correctIndex: 0,
      correctExplanation:
        'Sharf argues that locating Buddhism’s essence in a private, pre-linguistic "experience" served an apologetic function: it rendered Buddhism immune to historical criticism and compatible with modern pluralistic individualism.',
      teachingTakeaway:
        'Even the seemingly timeless claim that "Buddhism is pure direct experience, not religion" has a specific 20th-century apologetic history.',
      distractorAnalysis: {
        1: {
          trapName: 'Premodern Erasure',
          whyTempting: 'Modernists claim premodern masters ignored ritual.',
          refutation: 'Sharf stresses that premodern Chan and Theravāda were saturated with liturgy, precepts, and scholasticism.',
        },
        2: {
          trapName: 'Biographical Fabrication',
          whyTempting: 'Suzuki drew on William James’s Varieties of Religious Experience.',
          refutation: 'Suzuki never converted to Methodism.',
        },
        3: {
          trapName: 'Neuroscience Anachronism',
          whyTempting: 'EEG meditation studies are famous today.',
          refutation: 'EEG alpha-wave meditation research began in the mid-20th century, not 1893.',
        },
      },
    },
  ],
};

export default buddhistModernismReformSuite;

