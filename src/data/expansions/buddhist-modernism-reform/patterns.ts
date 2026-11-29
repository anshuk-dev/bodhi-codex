import type {
  CrossConnection,
  KeyDistractor,
  RecurringPattern,
} from '../../../types/philosophy.ts';

export const addedPatterns: RecurringPattern[] = [
  {
    name: 'The Colonial Mirror Boomerang (Orientalist Philology Turned Anti-Colonial)',
    subfield: 'colonial-textualization',
    mechanics:
      'European scholars isolate ancient Pāli/Sanskrit texts to declare living Asian ritual "corrupt"; Asian elites adopt those same critical editions to defeat Christian missionaries and claim Buddhism is more rational than Europe.',
    canonicalExamples: [
      'Pali Text Society editions cited by Sinhala revivalists',
      'Burnouf/Rhys Davids rationalism echoed in Chicago 1893 addresses',
    ],
    recognitionCue: 'Watch when an Asian modernist quotes a European Indologist to prove Buddhism’s superiority over Christianity.',
    teachingHook: 'Orientalism was never just a cage—colonized reformers picked its locks and used its tools in reverse.',
    linkedConceptIds: ['colonial-textualization', 'rhys-davids-pts-primitivism', 'scientific-buddhism-apologetics'],
  },
  {
    name: 'Protestant Mimicry Under Anti-Christian Resistance',
    subfield: 'dharmapala-protestant-buddhism',
    mechanics:
      'In defending Buddhism against Protestant missionaries, Sri Lankan reformers paradoxically replicate Protestant institutional architecture: Sunday schools, YMBAs, catechisms, lay scripturalism, and anti-ritualism.',
    canonicalExamples: [
      'Olcott’s Buddhist Catechism (1881)',
      'Dharmapala’s YMBA, Sunday Dhamma schools, and Gihi Vinaya (1898)',
    ],
    recognitionCue: 'Any Buddhist organization named after a Christian counterpart ("Young Men’s Buddhist Association") or publishing Q&A creeds.',
    teachingHook: 'Ask students why fighting a rival often forces you to adopt the rival’s weapons and organizational grammar.',
    linkedConceptIds: ['protestant-buddhism-thesis', 'olcott-buddhist-catechism', 'gihi-vinaya-bourgeois-ethics'],
  },
  {
    name: 'Crisis-Driven Laicization (Threatened Center → Mass Lay Mobilization)',
    subfield: 'burmese-mass-vipassana',
    mechanics:
      'When royal or state patronage collapses (1885 Burma, 1911–1920s China, British Ceylon), monastic elites democratize previously restricted doctrines (*Abhidhamma*, *vipassanā*, scripture) to ordinary laypeople so the Dharma survives.',
    canonicalExamples: [
      'Ledi Sayadaw teaching Abhidhamma and vipassanā after King Thibaw’s 1885 exile',
      'Taixu founding lay-monastic institutes amid Republican temple seizures',
    ],
    recognitionCue: 'Whenever "ancient democratization" tracks directly to a sudden political rupture in monastic patronage.',
    teachingHook: 'Modern lay empowerment was born less from democratic ideology than from survival panic when kings and imperial courts fell.',
    linkedConceptIds: ['konbaung-fall-sasana-crisis', 'ledi-sayadaw-laicization', 'miaochan-xingxue-temple-crisis'],
  },
  {
    name: 'Print Culture as Portable Monastery',
    subfield: 'burmese-mass-vipassana',
    mechanics:
      'Vernacular pamphlets, newspapers, and journals (*Maha Bodhi Journal*, *Sinhala Bauddhaya*, *Haichaoyin*, Ledi’s *Dīpanī* tracts) bypass oral temple gatekeeping and standardize practice across huge literate audiences.',
    canonicalExamples: [
      'Ledi Sayadaw’s inexpensive Burmese *Paramattha Dīpanī* booklets',
      'Taixu’s *Haichaoyin* (Sound of the Sea Tide, est. 1920)',
    ],
    recognitionCue: 'Rapid spread of uniform doctrinal vocabulary or meditation schedules across non-monastic urban readers.',
    teachingHook: 'Printing presses turned Abhidhamma commentaries and Mahāyāna reform debates into pocket-sized mass movements.',
    linkedConceptIds: ['ledi-sayadaw-laicization', 'taixu-three-revolutions', 'theosophical-panadura-alliance'],
  },
  {
    name: 'Commentarial Exception Promoted to Universal Norm',
    subfield: 'burmese-mass-vipassana',
    mechanics:
      'Modernizers search the canon/commentaries for a rare minority pathway (*sukkhavipassaka* dry-insight without *jhāna*, *Kālāma Sutta* free inquiry, *Vimalakīrti* worldly Bodhisattva) and elevate it into the primary model for all modern practitioners.',
    canonicalExamples: [
      'Mahāsī Sayadaw scaling *sukkhavipassaka* into Burma’s national norm',
      'Modernists elevating the *Kālāma Sutta* as Buddhism’s universal epistemology',
    ],
    recognitionCue: 'When a peripheral textual option suddenly becomes the default definition of "real Buddhism."',
    teachingHook: 'Modernists rarely invent doctrines out of thin air—they selectively amplify minor canonical footnotes into headlines.',
    linkedConceptIds: ['mahasi-noting-dry-insight', 'detraditionalization-individualism', 'renjian-jingtu-pure-land-on-earth'],
  },
  {
    name: 'Creedal Compression (Turning Complex Traditions into Portable Bullets)',
    subfield: 'olcott-theosophical-universalism',
    mechanics:
      'To unite diverse sects and teach modern schoolchildren, thick narrative and scholastic traditions are compressed into numbered lists of core "beliefs" or "principles."',
    canonicalExamples: [
      'Olcott’s 1881 Buddhist Catechism',
      'Olcott’s 1891 Fourteen Fundamental Buddhistic Beliefs',
    ],
    recognitionCue: 'Numbered doctrinal "platforms" claiming to summarize Theravāda and Mahāyāna in one page.',
    teachingHook: 'Every creed clarifies shared ground at the cost of silencing regional ritual, devotional, and philosophical nuance.',
    linkedConceptIds: ['olcott-buddhist-catechism', 'fourteen-fundamental-beliefs', 'pan-buddhist-ecumenical-turn'],
  },
  {
    name: 'Cosmopolitan English vs. Nationalist Vernacular Split',
    subfield: 'dharmapala-protestant-buddhism',
    mechanics:
      'Anti-colonial revivalists project universalist, scientific, pacifist tolerance in metropolitan English venues (Chicago, London) while mobilizing ethnic pride, cultural grievance, and purity rhetoric in domestic vernacular newspapers.',
    canonicalExamples: [
      'Dharmapala’s Chicago 1893 address vs. *Sinhala Bauddhaya* columns',
      'Postcolonial Burmese meditation rhetoric vs. domestic *sāsana* nationalism',
    ],
    recognitionCue: 'Sharp rhetorical contrast between a leader’s Western-facing English speeches and local-language tracts.',
    teachingHook: 'Read *both* languages of a modernizer before pronouncing them either a pure cosmopolitan saint or a narrow chauvinist.',
    linkedConceptIds: ['chicago-parliament-1893', 'sinhala-ethnonationalist-buddhism', 'dharmapala-anagarika-ideal'],
  },
  {
    name: 'Internal "Return to the Early Root" Against Later Scholastic Accretion',
    subfield: 'yinshun-neo-madhyamaka',
    mechanics:
      'Reformers leapfrog over centuries of perceived ritual or metaphysical degeneration back to an alleged pure early anchor—whether Pāli Nikāyas (Theravāda modernists) or *Saṃyuktāgama* + Nāgārjuna (Yinshun).',
    canonicalExamples: [
      'Yinshun prioritizing *Za Ahanjing* + *MMK* over *Awakening of Faith*',
      'Dharmapala prioritizing Nikāya ethics over village *deva* cults',
    ],
    recognitionCue: 'Arguments framed as "true recovery of Śākyamuni’s original intent against medieval compromises."',
    teachingHook: 'Notice how *every* "return to the source" still selects its own favored early text—Rhys Davids picks Dīgha/Majjhima; Yinshun picks Saṃyuktāgama + Nāgārjuna.',
    linkedConceptIds: ['samyuktagama-buddhavacana-anchor', 'yinshun-neo-madhyamaka-return', 'rhys-davids-pts-primitivism'],
  },
  {
    name: 'The "Upāya vs. Ātman" Hermeneutical Razor',
    subfield: 'yinshun-neo-madhyamaka',
    mechanics:
      'To preserve East Asian unity without conceding substantialism, Yinshun treats positive absolute-mind doctrines (*tathāgatagarbha*) as compassionate provisional pedagogy (*upāya*) while reserving ultimate philosophical truth strictly for *śūnyatā*.',
    canonicalExamples: [
      'Yinshun’s *Three-Stream Panjiao* placing *Xingkong Weiming* above *Zhenchang Weixin*',
      'Distinguishing provisional reassurance from *Ātman*-like ontology',
    ],
    recognitionCue: 'Critique that affirms a text’s pedagogical kindness while demoting its literal metaphysics.',
    teachingHook: 'Compare Yinshun’s surgical demotion (*upāya*) with Japanese Critical Buddhism’s total amputation ("not Buddhism!").',
    linkedConceptIds: ['yinshun-three-streams-panjiao', 'zhenchang-weixin-atman-critique', 'emptiness-dependent-origination-identity'],
  },
  {
    name: 'Anti-Ritualist Secularization of Meditation ("No Religion Needed")',
    subfield: 'burmese-mass-vipassana',
    mechanics:
      'Traditional monastic meditation practices are stripped of chanting, cosmology, merit-dedication, and sectarian affiliation, then rebranded as a universal empirical science of mind-body observation.',
    canonicalExamples: [
      'S.N. Goenka’s "non-sectarian Art of Living" 10-day *vipassanā* courses',
      'Jon Kabat-Zinn’s MBSR emerging from Burmese/Zen streams',
    ],
    recognitionCue: 'Insistence that "this is pure universal law/science, not a religion or sect."',
    teachingHook: 'Ask what happens when even non-sectarianism becomes its own exclusive brand claim ("only our method stays pure").',
    linkedConceptIds: ['goenka-nonsectarian-art-of-living', 'demythologization-engine', 'psychologization-therapeutic-dharma'],
  },
  {
    name: 'Hybridity Erasure ("Ancient Tradition" Branding for Modern Innovations)',
    subfield: 'mcmahan-buddhist-modernism',
    mechanics:
      'Innovations invented in 1880–1960 (flags, catechisms, 10-day lay retreats, *renjian* universities, mindfulness clinics) are rhetorically projected backward onto the historical Buddha to secure ancient legitimacy.',
    canonicalExamples: [
      'Claiming 10-day lay vipassanā retreats were unchanged since 500 BCE India',
      'Claiming the Buddha taught modern secular stress-reduction psychology',
    ],
    recognitionCue: 'Phrases like "for 2,500 years, Buddhists have always..." applied to a 20th-century format.',
    teachingHook: 'Date the *format*, not just the Pāli vocabulary inside it!',
    linkedConceptIds: ['mcmahan-modernist-hybridity', 'sharf-rhetoric-of-experience', 'six-colored-buddhist-flag'],
  },
  {
    name: 'This-Worldly Asceticism & Civic Respectability',
    subfield: 'dharmapala-protestant-buddhism',
    mechanics:
      'Under colonial moral scrutiny, urban reformers codify sobriety, punctuality, hygiene, charity, and professional diligence as core Buddhist duties, shifting spiritual status from forest renunciation to disciplined citizenship.',
    canonicalExamples: [
      'Dharmapala’s *Gihi Vinaya* (1898)',
      'U Ba Khin’s upright civil-servant meditation ethos at IMC Rangoon',
    ],
    recognitionCue: 'Sermons equating punctuality, thrift, and hard work with *sīla* and *vīriya*.',
    teachingHook: 'Trace Max Weber’s *Protestant Ethic* directly inside colonial Colombo and postcolonial Rangoon.',
    linkedConceptIds: ['gihi-vinaya-bourgeois-ethics', 'u-ba-khin-imc-body-scan', 'monastic-lay-boundary-collapse'],
  },
  {
    name: 'Pure Land Spatial Inversion (Sukhāvatī → Human Earth)',
    subfield: 'taixu-renjian-fojiao',
    mechanics:
      'Instead of waiting for post-mortem rebirth in Amitābha’s Western Paradise, modern Chinese and Taiwanese reformers activate *Vimalakīrti*’s "pure mind = pure land" to authorize hospitals, schools, and disaster relief on earth.',
    canonicalExamples: [
      'Taixu’s "On Building a Pure Land in the Human World" (1926)',
      'Tzu Chi’s medical-charity missions & Dharma Drum’s "Pure Land on Earth"',
    ],
    recognitionCue: 'Any Pure Land rhetoric emphasizing ecological, medical, or educational reconstruction in this lifetime.',
    teachingHook: 'Notice how *renjian jingtu* turned an other-worldly devotional hope into a civic blueprint.',
    linkedConceptIds: ['renjian-jingtu-pure-land-on-earth', 'taixu-renjian-fojiao', 'taiwan-four-great-mountains'],
  },
  {
    name: 'Epistemic Shift to Private Interiority (Rhetoric of Experience)',
    subfield: 'mcmahan-buddhist-modernism',
    mechanics:
      'Following Schleiermacher and William James, modernists relocate religious truth away from falsifiable scripture, cosmology, and public monastic ritual into private, allegedly unmediated "inner experience."',
    canonicalExamples: [
      'D.T. Suzuki & Nishida on *pure experience* (*junsui keiken*)',
      '20th-century Burmese disputes over private *sotāpanna* certification',
    ],
    recognitionCue: 'Claims that "doctrine and ritual don’t matter; only raw personal meditative experience is real."',
    teachingHook: 'Use Robert Sharf to ask: how do we verify "private unmediated experience" without falling back on shared linguistic and ethical norms?',
    linkedConceptIds: ['sharf-rhetoric-of-experience', 'detraditionalization-individualism', 'mcmahan-modernist-hybridity'],
  },
  {
    name: 'Romantic Re-Enchantment of Dependent Origination',
    subfield: 'mcmahan-buddhist-modernism',
    mechanics:
      'While Scientific Buddhism demythologizes miracles into physics, Romantic Buddhism re-enchants *pratītyasamutpāda* through Emersonian/Thoreauvian nature-mysticism as joyous cosmic interconnectedness.',
    canonicalExamples: [
      'Alan Watts, Gary Snyder, and Deep Ecology appropriations of Indra’s Net',
      'Popular mindfulness slogans equating emptiness with warm planetary oneness',
    ],
    recognitionCue: 'Dependent origination celebrated solely as joyful cosmic unity without mention of *dukkha* or *taṇhā*.',
    teachingHook: 'Show how Science and Romanticism form the twin western lungs of McMahan’s Buddhist modernism.',
    linkedConceptIds: ['romantic-transcendentalist-confluence', 'demythologization-engine', 'mcmahan-modernist-hybridity'],
  },
  {
    name: 'The Dual-Danger Tightrope (Tianhua vs. Suhua)',
    subfield: 'yinshun-neo-madhyamaka',
    mechanics:
      'Modern reformers walk a razor edge between *tianhua* (excessive cosmic deification/other-worldly ritual escape) and *suhua* (vulgar secularization reducing Dharma to an NGO or wellness clinic).',
    canonicalExamples: [
      'Yinshun’s *Qili qiji* manifesto balancing transcendent wisdom with worldly care',
      'Taiwanese *Renjian Fojiao* debates over institutional commercialization',
    ],
    recognitionCue: 'Criteria demanding *both* metaphysical non-substantialism (*qili*) and concrete human engagement (*qiji*).',
    teachingHook: 'A perennial compass for evaluating any modern Buddhist community: has it drifted into sky-myth or secular business?',
    linkedConceptIds: ['human-buddha-anti-deification', 'yinshun-neo-madhyamaka-return', 'taixu-renjian-fojiao'],
  },
];

export const addedCrossConnections: CrossConnection[] = [
  {
    targetSuiteId: 'buddhavacana-nikayas',
    targetSuiteTitle: 'Buddhavacana & Nikāya–Āgama Core',
    bridgeConcept: 'Early Nikāya–Āgama Texts as contested Modernist Ground',
    structuralParallel:
      'Both Victorian PTS textualists and Ven. Yinshun appealed back to the earliest sūtra strata—Rhys Davids to the Pāli Nikāyas and Yinshun to the Chinese *Saṃyuktāgama*—to bypass later ritual or metaphysical developments.',
    keyContrast:
      'Rhys Davids read the Pāli Nikāyas through Victorian Protestant rationalism (excluding monastic cosmology), whereas Yinshun read the *Saṃyuktāgama* through Nāgārjuna’s *Prāsaṅgika* emptiness to ground Mahāyāna *Renjian Fojiao*.',
    teachingBridge: 'Compare how two very different modernizers used the exact same early canonical strata for opposite institutional projects.',
  },
  {
    targetSuiteId: 'early-buddhist-praxis',
    targetSuiteTitle: 'Early Buddhist Path, Ethics & Epistemology',
    bridgeConcept: 'Satipaṭṭhāna & The Kālāma Sutta in Modern Transformation',
    structuralParallel:
      'Modern vipassanā (Mingun/Mahāsī) and modern epistemology draw directly on *Satipaṭṭhāna* (DN 22 / MN 10) and the *Kālāma Sutta* (AN 3.65) as living charters.',
    keyContrast:
      'In the Nikāyas, *satipaṭṭhāna* sat inside monastic *vinaya*, *jhāna*, and *saṃsāric* disenchantment, and *Kālāma* guided villagers away from blind dogma toward moral inquiry—whereas modernism stripped them into dry-insight lay intensives and Romantic individualism.',
    teachingBridge: 'Place MN 10 beside Mahāsī’s *Practical Insight Meditation* to show continuity of terminology and novelty of format.',
  },
  {
    targetSuiteId: 'theravada-abhidhamma',
    targetSuiteTitle: 'Theravāda Abhidhamma & Vibhajjavāda',
    bridgeConcept: 'Ledi Sayadaw’s Democratization of Paramattha & Kalāpa Analysis',
    structuralParallel:
      'Ledi Sayadaw, Mingun Jetawun, Mahāsī, and U Ba Khin all operationalized classical *Abhidhamma* momentariness (*nāma–rūpa*, *kalāpa*, *vipassanā-ñāṇa* stages of *Visuddhimagga*) into mass lay meditation.',
    keyContrast:
      'Whereas Buddhaghosa wrote *Visuddhimagga* for elite monastic scholars cultivating *rūpa-jhāna*, Burmese modernists made *sukkhavipassaka* Abhidhamma insight accessible to civil servants and householders in 10-day courses.',
    teachingBridge: 'Show students that modern "bare mindfulness" sits directly on top of medieval Pāli Abhidhamma architecture.',
  },
  {
    targetSuiteId: 'nagarjuna-madhyamaka',
    targetSuiteTitle: 'Nāgārjuna & The Madhyamaka Revolution',
    bridgeConcept: 'Yinshun’s Neo-Madhyamaka Retrieval of MMK 24.18',
    structuralParallel:
      'Yinshun revived Nāgārjuna’s strict equation of *pratītyasamutpāda* and *śūnyatā* (*Xingkong weiming lun*) as the ultimate philosophical anchor of 20th-century Chinese Mahāyāna.',
    keyContrast:
      'While Nāgārjuna dismantled Sarvāstivāda/Nyāya *svabhāva* in 2nd-century India, Yinshun aimed the exact same Madhyamaka razor internally at East Asian *tathāgatagarbha* mind-monism to protect *Renjian Fojiao*’s human-world realism.',
    teachingBridge: 'Use Yinshun’s *Zhongguan jinlun* to demonstrate how Nāgārjuna’s dialectic stays urgent in modern Taipei.',
  },
  {
    targetSuiteId: 'tathagatagarbha-synthesis',
    targetSuiteTitle: 'Tathāgatagarbha & Buddha-Nature Synthesis',
    bridgeConcept: 'Zhenchang Weixin Critique vs. Classical Ratnagotravibhāga',
    structuralParallel:
      'Both classical Indian debates (*Laṅkāvatāra* cautions) and Yinshun’s *Rulaizang zhi yanjiu* grapple with whether luminous Buddha-nature sounds dangerously close to Brahmanical *Ātman*.',
    keyContrast:
      'Classical East Asian schools crowned *Tathāgatagarbha* / *Awakening of Faith* as the highest teaching, whereas Yinshun demoted *zhenchang weixin* to provisional *upāya* subordinate to Madhyamaka emptiness.',
    teachingBridge: 'Connect Yinshun directly to Tibetan *Rangtong vs. Shentong* and Japanese *Critical Buddhism* debates.',
  },
  {
    targetSuiteId: 'japanese-modern-kyoto',
    targetSuiteTitle: 'Japanese Traditions & The Kyoto School',
    bridgeConcept: 'Meiji Shin Bukkyō, Chicago 1893, & "Pure Experience"',
    structuralParallel:
      'Just as Dharmapala modernized Sinhala Theravāda and Taixu reformed Chinese monasticism, Meiji New Buddhism (*Shin Bukkyō*), Soyen Shaku (1893 Chicago), D.T. Suzuki, and Nishida Kitarō forged Japanese Buddhist modernism—culminating in *Critical Buddhism*’s critique of *tathāgatagarbha* paralleling Yinshun.',
    keyContrast:
      'Japanese modernizers faced Meiji *haibutsu kishaku* (anti-Buddhist persecution) and state nationalism, whereas Sinhala/Burmese modernists navigated British Christian colonialism and Chinese reformers faced Republican secularism.',
    teachingBridge: 'Compare 1893 Chicago co-presenters Dharmapala and Soyen Shaku as twin architects of global Buddhist modernism.',
  },
  {
    targetSuiteId: 'ambedkar-navayana-liberation',
    targetSuiteTitle: 'Ambedkar, Navayāna & Anti-Caste Liberation',
    bridgeConcept: 'Bodh Gaya Reclamation, Rationalist Reconstruction & Post-Colonial Revival',
    structuralParallel:
      'Both Dharmapala’s Maha Bodhi revival and Dr. B.R. Ambedkar’s 1956 *Navayāna* conversion reclaimed India’s Buddhist heritage via demythologized, ethically egalitarian, socially engaged readings of the Pāli tradition.',
    keyContrast:
      'Dharmapala framed his revival around Sinhala-Aryan pride and monastic-adjacent *anāgārika* celibacy, whereas Ambedkar centered Dalit anti-caste emancipation, explicitly rewriting karma/rebirth and rejecting monastic parasitism.',
    teachingBridge: 'Contrast Dharmapala’s 1891 Bodh Gaya campaign with Ambedkar’s 1956 Nagpur Deekshabhoomi revolution.',
  },
  {
    targetSuiteId: 'engaged-buddhism-ecophilosophy',
    targetSuiteTitle: 'Engaged Buddhism, Peace Ethics & Eco-Dharma',
    bridgeConcept: 'From Taixu’s Renjian Fojiao to Modern Socially Engaged Buddhism',
    structuralParallel:
      'Taixu’s *Renjian Fojiao* and Taiwan’s Tzu Chi, Fo Guang Shan, and Dharma Drum Mountain directly parallel—and historically preceded—Thich Nhat Hanh’s Tiep Hien Engaged Buddhism and Sulak Sivaraksa’s social activism.',
    keyContrast:
      'Taixu’s Chinese reform arose from early-Republican institutional survival and monastic seminary reform, while postwar Engaged Buddhism responded to Cold War militarism, ecological crisis, and Western human-rights discourse.',
    teachingBridge: 'Trace the lineage of social Buddhism back to 1920s Wuhan before 1960s Saigon.',
  },
];

export const addedDistractors: KeyDistractor[] = [
  {
    id: 'dist-textualization-anti-philology',
    trapName: 'Conflating Critique of "Textualization" with Rejection of Pāli Texts',
    subfield: 'colonial-textualization',
    severity: 'Subtle',
    confusedPair: 'Critiquing Victorian textual bias vs. claiming the Pāli Canon is a colonial forgery',
    whySmartLearnersFallForIt:
      'After reading Almond or Schopen on "the British discovery of Buddhism," learners sometimes swing to the extreme of thinking Europeans invented the Pāli teachings.',
    exactDistinction:
      'Burnouf and Rhys Davids worked with authentic, centuries-old Asian manuscripts; "textualization" critiques their *methodological bias*—treating ancient prescriptive manuscripts as the sole "pure Buddhism" while dismissing living Asian ritual and archaeological inscriptions.',
    primarySourceDisproof: 'Philip Almond, The British Discovery of Buddhism (1988); Gregory Schopen (1991)',
    quickDiagnosticTest: 'Ask: did Rhys Davids *forge* the Dīgha Nikāya, or did he *selectively crown* it as the sole pure standard over living shrines?',
    argueToExposeIt: 'Distinguish textual antiquity (genuine) from Orientalist hierarchy (constructed).',
  },
  {
    id: 'dist-olcott-invented-revival',
    trapName: 'Crediting Colonel Olcott with Starting the Sinhala Buddhist Revival',
    subfield: 'olcott-theosophical-universalism',
    severity: 'Classic',
    confusedPair: 'Olcott’s 1880 organizational catalysis vs. indigenous Sinhala revival roots',
    whySmartLearnersFallForIt:
      'Western histories heavily spotlight Olcott’s dramatic arrival in Galle and his Buddhist Catechism.',
    exactDistinction:
      'Indigenous monastics—above all Migettuwatte Gunananda Thera and Hikkaduwe Sri Sumangala—had already launched Buddhist print presses and routed Christian missionaries at the 1873 Pānadura Debate *seven years before* Olcott set foot in Ceylon.',
    primarySourceDisproof: 'Proceedings of the 1873 Pānadura Debate; Richard Gombrich & Gananath Obeyesekere (1988)',
    quickDiagnosticTest: 'Check the dates: Pānadura Debate = 1873; Olcott lands in Galle = 1880.',
    argueToExposeIt: 'What brought Olcott to Ceylon in the first place? Reading the English transcript of Gunananda’s 1873 debate victory!',
  },
  {
    id: 'dist-protestant-buddhism-meaning',
    trapName: 'Misreading "Protestant Buddhism" as Doctrinal Conversion to Christianity',
    subfield: 'dharmapala-protestant-buddhism',
    severity: 'Classic',
    confusedPair: 'Sociological/organizational Protestantization vs. Christian theology',
    whySmartLearnersFallForIt:
      'The word "Protestant" misleads newcomers into imagining Dharmapala adopted Christian grace, salvation by faith, or Trinitarian theology.',
    exactDistinction:
      'Coined by Obeyesekere and Gombrich, "Protestant Buddhism" carries a double meaning: (1) Buddhism *protesting* Christian colonial domination, and (2) adopting Protestant *structural forms* (laicization, scriptural individualism, anti-ritualism, YMBA/Sunday schools) while upholding *karma*, *anattā*, and *nibbāna*.',
    primarySourceDisproof: 'Gombrich & Obeyesekere, Buddhism Transformed (1988), Ch. 1 & 6',
    quickDiagnosticTest: 'Look for organizational and epistemological parallels (catechisms, Sunday schools, anti-clerical laity), not Jesus or grace.',
    argueToExposeIt: 'Dharmapala fiercely attacked Christian missionaries *using* Protestant institutional tools.',
  },
  {
    id: 'dist-dharmapala-universalist-only',
    trapName: 'Romanticizing Dharmapala as Exclusively Cosmopolitan and Pluralist',
    subfield: 'dharmapala-protestant-buddhism',
    severity: 'Lethal',
    confusedPair: 'Dharmapala’s Chicago English persona vs. his Sinhala Bauddhaya writings',
    whySmartLearnersFallForIt:
      'Anthologies reprint his inspiring 1893 "World’s Debt to Buddha" Chicago speech while omitting his vernacular Colombo journalism.',
    exactDistinction:
      'While preaching universal brotherhood and anti-dogmatism in Chicago and London, Dharmapala’s vernacular *Sinhala Bauddhaya* columns fused Buddhist revival with exclusionary Sinhala-Aryan ethno-nationalism attacking foreign minorities and colonial habits.',
    primarySourceDisproof: 'Anagārika Dharmapala, Sinhala Bauddhaya essays; H.L. Seneviratne, The Work of Kings (1999)',
    quickDiagnosticTest: 'Compare his 1893 Chicago English text with his 1906–1915 Sinhala newspaper editorials.',
    argueToExposeIt: 'Always audit both metropolitan and vernacular archives of colonial reformers.',
  },
  {
    id: 'dist-anagarika-means-monk',
    trapName: 'Confusing Dharmapala’s "Anagārika" Status with Full Bhikkhu Ordination',
    subfield: 'dharmapala-protestant-buddhism',
    severity: 'Classic',
    confusedPair: 'Celibate lay-activist *Anagārika* vs. Vinaya-bound *Bhikkhu*',
    whySmartLearnersFallForIt:
      'Dharmapala wore ochre-tinted robes, shaved or cropped his hair, observed celibacy, and was called "homeless" (*anāgārika*)—and did not take *bhikkhu* ordination until just before his death in 1933.',
    exactDistinction:
      'For almost his entire public career (1880s–1931), Dharmapala intentionally operated *between* householder and monk—a permanent celibate lay Eight-Precept activist able to handle money, travel freely, run journals, and organize politics without Vinaya restrictions.',
    primarySourceDisproof: 'Ananda Guruge, Return to Righteousness (1965); Gombrich (1988)',
    quickDiagnosticTest: 'Ask: could a traditional *bhikkhu* manage Maha Bodhi bank accounts and travel constantly in steamships as Dharmapala did? Only shortly before dying (1933) was he ordained as Siri Devamitta Dhammapāla.',
    argueToExposeIt: 'His *anāgārika* role literally embodied the collapse of the premodern lay-monastic boundary.',
  },
  {
    id: 'dist-vipassana-always-lay',
    trapName: 'Assuming Mass Lay Vipassanā Retreats Are Unchanged 2,500-Year Practice',
    subfield: 'burmese-mass-vipassana',
    severity: 'Classic',
    confusedPair: 'Ancient canonical *satipaṭṭhāna* vs. 19th–20th-century Burmese mass lay retreats',
    whySmartLearnersFallForIt:
      'Retreat centers market themselves as teaching "the exact ancient technique of the Buddha" using Pāli terms like *satipaṭṭhāna*, *anicca*, and *nibbāna*.',
    exactDistinction:
      'While *satipaṭṭhāna* and *Abhidhamma* are ancient, premodern lay Theravādins overwhelmingly practiced *dāna*, *sīla*, and *paritta* rather than seated *vipassanā*. Mass lay insight meditation was engineered in 1885–1950s Burma (Ledi, Mingun, Mahāsī, U Ba Khin) following the fall of the Konbaung throne.',
    primarySourceDisproof: 'Erik Braun, The Birth of Insight (2013); Ingrid Jordt (2007)',
    quickDiagnosticTest: 'Ask for any pre-1880 evidence of hundreds of urban lay householders sitting 10-day timed silent *vipassanā* retreats.',
    argueToExposeIt: 'Separate ancient doctrinal ingredients (*satipaṭṭhāna*) from the modern institutional recipe (timed lay intensives).',
  },
  {
    id: 'dist-mahasi-vs-goenka-technique',
    trapName: 'Conflating Mahāsī Sayadaw’s Noting with U Ba Khin / Goenka’s Body-Scan',
    subfield: 'burmese-mass-vipassana',
    severity: 'Lethal',
    confusedPair: 'Mingun–Mahāsī abdominal mental-noting vs. Ledi–U Ba Khin–Goenka *vedanā* sweep',
    whySmartLearnersFallForIt:
      'Both are famous 20th-century Burmese lay *vipassanā* movements centered in Rangoon and exported globally in the 1960s–1970s.',
    exactDistinction:
      'Mahāsī Sayadaw (via Mingun Jetawun) teaches "dry insight" from moment one via silent verbal/mental noting ("rising, falling, thinking") of the abdomen and all passing phenomena. U Ba Khin and S.N. Goenka (via Ledi–Saya Thetgyi) prohibit mental noting, cultivating days of *ānāpāna* nostril focus before sweeping physical *vedanā* sensations head-to-toe.',
    primarySourceDisproof: 'Mahāsī Sayadaw, Practical Insight Meditation; S.N. Goenka, The Discourse Summaries',
    quickDiagnosticTest: 'Check two binary switches: (1) abdominal noting vs. nostril *ānāpāna* + body-scan; (2) mental labeling allowed vs. prohibited.',
    argueToExposeIt: 'Knowing Burmese Vipassanā means never blurring Mahāsī and Goenka’s sharply distinct lineages.',
  },
  {
    id: 'dist-ledi-was-secularist',
    trapName: 'Projecting Secular Mindfulness Motivations onto Ledi Sayadaw',
    subfield: 'burmese-mass-vipassana',
    severity: 'Subtle',
    confusedPair: 'Ledi’s traditionalist *sāsana*-rescue project vs. modern secular stress-relief',
    whySmartLearnersFallForIt:
      'Since Ledi Sayadaw catalyzed the movement that eventually birthed secular Western mindfulness, readers assume Ledi himself wanted to secularize Buddhism.',
    exactDistinction:
      'Ledi Sayadaw was a deeply conservative, hyper-scholastic *Abhidhamma* master alarmed by the 1885 British exile of King Thibaw; he democratized *Abhidhamma* and *vipassanā* specifically to protect the supernatural/cosmological *sāsana* and help laypeople escape *saṃsāra*.',
    primarySourceDisproof: 'Erik Braun, The Birth of Insight (2013), Ch. 2–4; Ledi Sayadaw, Nibbāna Dīpanī',
    quickDiagnosticTest: 'Did Ledi drop karma, rebirth, or Abhidhamma ontology? No—he taught them *more* widely so laypeople wouldn’t lose them!',
    argueToExposeIt: 'Separate Ledi’s *traditionalist intention* (saving the *sāsana*) from its *long-term unintended consequence* (global secular mindfulness).',
  },
  {
    id: 'dist-taixu-denied-rebirth',
    trapName: 'Mistaking Taixu’s Critique of "Buddhism for Ghosts" as Rejection of Rebirth',
    subfield: 'taixu-renjian-fojiao',
    severity: 'Subtle',
    confusedPair: 'Anti-commercial funeral reform (*anti-guishen fojiao*) vs. materialist denial of rebirth',
    whySmartLearnersFallForIt:
      'Translating *renjian fojiao* as "Humanistic Buddhism" evokes Western secular humanism, which rejects afterlife doctrines.',
    exactDistinction:
      'Taixu fiercely attacked monastic commercialism around ghost-placating funerals (*guishen fojiao* / *siren fojiao*), yet fully affirmed karma, rebirth, the six realms, and Bodhisattvahood—insisting that *human life* (*rencheng*) is the moral pivot of the cosmic path.',
    primarySourceDisproof: 'Taixu, "Rensheng fojiao de shuoming" (1928); Don Pittman (2001)',
    quickDiagnosticTest: 'Ask: did Taixu reject the six realms, or reject reducing monks to paid funeral technicians for ghosts?',
    argueToExposeIt: 'Taixu’s *Humanistic* Buddhism is *anthropocentric Bodhisattva soteriology*, not secular atheism.',
  },
  {
    id: 'dist-taixu-succeeded-immediately',
    trapName: 'Assuming Taixu Successfully Reorganized Mainland Monasteries in the 1920s',
    subfield: 'taixu-renjian-fojiao',
    severity: 'Subtle',
    confusedPair: 'Taixu’s institutional plans vs. Republican-era conservative reality',
    whySmartLearnersFallForIt:
      'Because *Renjian Fojiao* dominates Taiwanese Buddhism today, textbooks often write as if Taixu effortlessly swept aside traditional mainland sangha politics.',
    exactDistinction:
      'Taixu’s organizational and property reforms ("Three Revolutions") met fierce resistance from conservative abbots (Yuanying, Yinguang) and mostly stalled politically on the mainland; his triumph was *educational*—training disciples at Wuchang and Minnan who later realized his vision in Taiwan.',
    primarySourceDisproof: 'Holmes Welch, The Buddhist Revival in China (1968); Don Pittman, Toward a Modern Chinese Buddhism (2001)',
    quickDiagnosticTest: 'Check whether Taixu ever gained uncontested administrative control of the Chinese Buddhist Association during the 1920s–30s (no).',
    argueToExposeIt: 'Distinguish Taixu’s frustrated Republican institutional blueprints from his victorious postwar Taiwanese legacy.',
  },
  {
    id: 'dist-yinshun-critical-buddhism-collapse',
    trapName: 'Equating Yinshun’s Critique of Tathāgatagarbha with Hakamaya’s "Not Buddhism" Verdict',
    subfield: 'yinshun-neo-madhyamaka',
    severity: 'Lethal',
    confusedPair: 'Yinshun’s provisional-*upāya* subordination vs. Japanese Critical Buddhism’s total rejection',
    whySmartLearnersFallForIt:
      'Both Yinshun and Japanese Critical Buddhists (Hakamaya Noriaki, Matsumoto Shirō) criticized East Asian *tathāgatagarbha* / *hongaku* as resembling Hindu *Ātman* substantialism.',
    exactDistinction:
      'Japanese Critical Buddhists flatly declared *tathāgatagarbha* ("dhātu-vāda") to be *non-Buddhist*. Yinshun carefully classified *Zhenchang weixin* as a valid, compassionate *Mahāyāna upāya* (Skillful Means) for timid practitioners—while insisting *Xingkong weiming* (Nāgārjuna’s Madhyamaka) holds ultimate philosophical authority.',
    primarySourceDisproof: 'Yinshun, Rulaizang zhi yanjiu (1981); Jamie Hubbard & Paul Swanson (eds.), Pruning the Bodhi Tree (1997)',
    quickDiagnosticTest: 'Ask: did Yinshun expel *Tathāgatagarbha* outside Mahāyāna, or place it as the third stream beneath *Xingkong weiming*?',
    argueToExposeIt: 'Yinshun critiques *misplaced ultimacy*, not *canonical legitimacy as upāya*.',
  },
  {
    id: 'dist-yinshun-theravada-exclusivism',
    trapName: 'Confusing Yinshun’s Return to the Saṃyuktāgama with Anti-Mahāyāna Sectarianism',
    subfield: 'yinshun-neo-madhyamaka',
    severity: 'Subtle',
    confusedPair: 'Yinshun’s Āgama–Nāgārjuna continuity thesis vs. Theravāda rejection of Mahāyāna',
    whySmartLearnersFallForIt:
      'Because Yinshun elevated the *Saṃyuktāgama* (*Za Ahanjing*) over late Chinese apocrypha, traditionalists accused him of "abandoning Mahāyāna for Hīnayāna."',
    exactDistinction:
      'Yinshun was a committed Mahāyāna Bodhisattva theorist: he championed the *Saṃyuktāgama* specifically to show that Nāgārjuna’s *Prāsaṅgika* Mahāyāna is the *authentic flowering* of the Āgamas, critiquing narrow Sarvāstivāda Abhidharma essentialism just as sharply as Chinese mind-monism.',
    primarySourceDisproof: 'Yinshun, Chuqi Dasheng Fojiao zhi qiyuan yu kaizhan (1981) & Zhongguan jinlun (1949)',
    quickDiagnosticTest: 'Check Yinshun’s highest Mahāyāna stream: it’s *Nāgārjuna’s Prajñāpāramitā–Madhyamaka*, not Vaibhāṣika or Theravāda Abhidhamma!',
    argueToExposeIt: 'For Yinshun, Āgama dependent origination and Nāgārjuna’s emptiness are one unbroken Middle Way.',
  },
  {
    id: 'dist-yinshun-panjiao-order',
    trapName: 'Reversing Yinshun’s Three-Stream Panjiao Hierarchy',
    subfield: 'yinshun-neo-madhyamaka',
    severity: 'Lethal',
    confusedPair: 'Classical Huayan/Tiantai hierarchy vs. Yinshun’s Neo-Madhyamaka hierarchy',
    whySmartLearnersFallForIt:
      'Trained on classical Chinese *panjiao* (Suite 15), advanced scholars expect *tathāgatagarbha* / One-Mind (*Yuanjiao*) to sit at the apex above Madhyamaka ("merely negative emptiness").',
    exactDistinction:
      'Yinshun deliberately inverted the classical Chinese hierarchy: *Xingkong weiming lun* (Madhyamaka emptiness & mere designation) is the philosophical summit, while *Xuwang weishi* (Yogācāra) and *Zhenchang weixin* (*Tathāgatagarbha*) are secondary developments/pedagogical remedies.',
    primarySourceDisproof: 'Yinshun, Yindu zhi Fojiao (1942) & Miaoyun ji panjiao essays',
    quickDiagnosticTest: 'Check which stream Yinshun equates with Nāgārjuna’s *MMK*: *Xingkong weiming lun* sits at the top, NOT *Zhenchang weixin*.',
    argueToExposeIt: 'Remember Yinshun’s polemical thesis: East Asia put the provisional comfort-blanket on the throne; Nāgārjuna belongs on the throne.',
  },
  {
    id: 'dist-kalama-sutta-relativism',
    trapName: 'Reading the Kālāma Sutta as Modern Detraditionalized "Anything Goes" Individualism',
    subfield: 'mcmahan-buddhist-modernism',
    severity: 'Classic',
    confusedPair: 'Modernist "believe whatever feels true to you" vs. AN 3.65’s ethical test',
    whySmartLearnersFallForIt:
      'Internet memes and modernist primers quote AN 3.65 out of context as an endorsement of autonomous secular rationalism.',
    exactDistinction:
      'As Bhikkhu Bodhi and McMahan note, the Buddha addressed non-Buddhist Kālāma villagers confused by rival wandering teachers—urging them not to reject tradition altogether, but to test whether greed, hatred, and delusion increase or subside and consult the *wise* (*viññū*).',
    primarySourceDisproof: 'Aṅguttara Nikāya 3.65 (Kālāma Sutta); Bhikkhu Bodhi, "A Look at the Kalama Sutta" (1988)',
    quickDiagnosticTest: 'Check whether the sutta actually mentions "the wise" (*viññūgarahita / viññūpasattha*) alongside personal observation (yes!).',
    argueToExposeIt: 'Turning *Kālāma Sutta* into anti-sangha individualism is McMahan’s *detraditionalization* engine in real time.',
  },
  {
    id: 'dist-buddhist-modernism-pure-vs-fake',
    trapName: 'Binary Essentialism: "Modern Buddhism Is Either Pure Essence or Total Fake"',
    subfield: 'mcmahan-buddhist-modernism',
    severity: 'Subtle',
    confusedPair: 'Normative polemic vs. McMahan’s genealogical hybridity model',
    whySmartLearnersFallForIt:
      'Both secular triumphalists ("we finally stripped off Asian superstition") and rigid traditionalists ("Westerners ruined Buddhism") prefer clean moral binaries.',
    exactDistinction:
      'McMahan demonstrates that Buddhist modernism is a co-created East–West historical hybrid (just as Chinese Chan synthesized Indian Dharma with Daoist aesthetics); diagnosing Western Romantic and scientific roots clarifies *what changed* without automatically declaring hybridity illegitimate.',
    primarySourceDisproof: 'David L. McMahan, The Making of Buddhist Modernism (2008), Ch. 1 & 9',
    quickDiagnosticTest: 'Ask: if adapting to a host culture makes Buddhism "fake," what happened in 4th-century China or 8th-century Tibet?',
    argueToExposeIt: 'Replace purity/corruption binaries with genealogical precision.',
  },
  {
    id: 'dist-science-and-romanticism-same',
    trapName: 'Merging Scientific Rationalism and Romanticism into One Undifferentiated Modernism',
    subfield: 'mcmahan-buddhist-modernism',
    severity: 'Lethal',
    confusedPair: 'Disenchanted scientific naturalism vs. Romantic–Transcendentalist re-enchantment',
    whySmartLearnersFallForIt:
      'Both appear together inside contemporary Western Buddhist books and mindfulness retreats.',
    exactDistinction:
      'McMahan stresses that Buddhist modernism runs on *divergent* Western currents: Enlightenment/scientific rationalism *demythologizes* Dharma into mechanistic natural law (Olcott, cognitive science), whereas Romanticism/Transcendentalism *re-enchants* Dharma into organic nature mysticism, spontaneity, and cosmic oneness (Emerson, Watts, Snyder).',
    primarySourceDisproof: 'David L. McMahan, The Making of Buddhist Modernism (2008), Ch. 3–5',
    quickDiagnosticTest: 'Check the metaphor: "the mind is like a lawful causal laboratory" (Scientific) vs. "we are wild interconnected blossoms of the cosmos" (Romantic).',
    argueToExposeIt: 'Spot the internal tug-of-war inside modern Dharma between austere empiricism and poetic pantheism.',
  },
  {
    id: 'dist-sharf-denies-meditation',
    trapName: 'Thinking Robert Sharf Claims Ancient Monks Never Meditated',
    subfield: 'mcmahan-buddhist-modernism',
    severity: 'Lethal',
    confusedPair: 'Denying ancient contemplative praxis vs. critiquing "pure experience" epistemology',
    whySmartLearnersFallForIt:
      'Sharf’s provocative 1995 paper ("Buddhist Modernism and the Rhetoric of Meditative Experience") is easily caricatured as saying "meditation is a modern hoax."',
    exactDistinction:
      'Sharf never denies that premodern monks practiced meditation or wrote meditation manuals; he critiques the *modernist epistemic claim* that private, unmediated phenomenal experience (*taiken* / Jamesian mysticism) was historically the autonomous, decisive court of Buddhist authority.',
    primarySourceDisproof: 'Robert H. Sharf, "Buddhist Modernism and the Rhetoric of Meditative Experience" (1995)',
    quickDiagnosticTest: 'Distinguish *prescriptive contemplative liturgy/mapping* (ancient) from *Jamesian private-experience foundationalism* (modern).',
    argueToExposeIt: 'Precision check: Sharf targets *the rhetoric of unmediated experience*, not the historical existence of *jhāna* texts.',
  },
  {
    id: 'dist-six-colored-flag-olcott-solo',
    trapName: 'Attributing the Six-Colored Buddhist Flag Solely to Colonel Olcott',
    subfield: 'olcott-theosophical-universalism',
    severity: 'Subtle',
    confusedPair: 'Colombo Committee authorship vs. Olcott’s proportional redesign',
    whySmartLearnersFallForIt:
      'Popular summaries casually say "Colonel Olcott designed the Buddhist Flag in 1885."',
    exactDistinction:
      'The six-colored flag was conceived and originally designed by the **Colombo Committee** (notably Carolis Pujitha Gunawardena) for the 1885 Vesak holiday; Olcott suggested resizing its long streamer shape into standard rectangular national-flag proportions for durability and international display.',
    primarySourceDisproof: 'Colombo Committee 1885 records; H.S. Olcott, Old Diary Leaves',
    quickDiagnosticTest: 'Who picked the six aura colors? The Sinhala Colombo Committee. Who suggested standardizing the rectangle? Olcott.',
    argueToExposeIt: 'Restore indigenous Sinhala agency to modern Buddhist symbols!',
  },
  {
    id: 'dist-bechert-vs-gombrich-coinage',
    trapName: 'Confusing Who Coined "Buddhist Modernism" vs. "Protestant Buddhism"',
    subfield: 'mcmahan-buddhist-modernism',
    severity: 'Subtle',
    confusedPair: 'Heinz Bechert (1966) vs. Gananath Obeyesekere (1970) & Richard Gombrich (1988)',
    whySmartLearnersFallForIt:
      'Both phrases describe the same broad 19th–20th-century transformation in Sri Lanka and Southeast Asia.',
    exactDistinction:
      '**Heinz Bechert** introduced *Buddhistischer Modernismus* ("Buddhist modernism") in 1966 as a pan-Asian analytical term; **Gananath Obeyesekere** coined "Protestant Buddhism" in 1970 (and expanded it with **Richard Gombrich** in *Buddhism Transformed*, 1988) specifically to capture Sri Lanka’s anti-Christian/Protestant-mimicking revival.',
    primarySourceDisproof: 'Heinz Bechert (1966); Gananath Obeyesekere (1970/1972); Gombrich & Obeyesekere (1988)',
    quickDiagnosticTest: 'Pan-Asian modernist term (1966) = Bechert; Sri Lanka Protestant-paradox term (1970/1988) = Obeyesekere & Gombrich.',
    argueToExposeIt: 'Keep scholarly genealogy sharp: Bechert → Obeyesekere/Gombrich → McMahan.',
  },
  {
    id: 'dist-renjian-means-rejecting-monasticism',
    trapName: 'Thinking Taixu’s Renjian Fojiao Wanted to Abolish Monastic Ordination',
    subfield: 'taixu-renjian-fojiao',
    severity: 'Subtle',
    confusedPair: 'Reforming sangha structure (*jiaozhi geming*) vs. abolishing celibate monasticism',
    whySmartLearnersFallForIt:
      'Hearing that Taixu wanted monks out of funeral halls and engaged in lay society leads some to assimilate him to Japanese Meiji *nikujiki saitai* (married clergy).',
    exactDistinction:
      'Unlike Meiji Japan’s married-priest shift or lay-only movements, Taixu remained fiercely committed to celibate monastic *bhikṣu*/*bhikṣuṇī* vinaya—seeking to *educate and reorganize* the sangha as disciplined Bodhisattva leaders of lay society (a monastic-centered model preserved by Tzu Chi, Fo Guang Shan, and Dharma Drum).',
    primarySourceDisproof: 'Taixu, "Zhengli sengqie zhidu lun"; Don Pittman (2001)',
    quickDiagnosticTest: 'Check the leadership of Tzu Chi (Ven. Cheng Yen), Fo Guang Shan (Master Hsing Yun), and Dharma Drum (Master Sheng Yen)—all fully ordained celibate monastics!',
    argueToExposeIt: 'Taixu modernized *what monks do* (education/compassion over funerals), not *whether monks remain celibate renunciants*.',
  },
];
