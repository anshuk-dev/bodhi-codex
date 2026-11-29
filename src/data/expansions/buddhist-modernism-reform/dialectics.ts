import type {
  ArgumentReconstruction,
  ConceptualChain,
  OperationalProtocol,
  TeachingScript,
} from '../../../types/philosophy.ts';

export const addedChains: ConceptualChain[] = [
  {
    id: 'chain-textualization-to-protestant',
    title: 'From European Philology to Asian Anti-Colonial Revival (1844–1900)',
    subfield: 'colonial-textualization',
    arcSummary:
      'Traces the dialectical boomerang by which European Orientalist textualization—initially used to contrast "pure" ancient books against "degenerate" living Asians—was seized by Sinhala monastics and lay reformers to defeat Christian missionaries.',
    synthesisTakeaway:
      'Orientalist philology was never a one-way imperial monologue; colonized Buddhists weaponized London’s Pāli editions to claim modern intellectual superiority.',
    linkedConceptIds: [
      'burnouf-orientalist-philology',
      'rhys-davids-pts-primitivism',
      'theosophical-panadura-alliance',
      'protestant-buddhism-thesis',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Metropolitan Manuscript Archiving',
        thinkerOrText: 'Eugène Burnouf (1844) & T.W. Rhys Davids (1881)',
        claim: 'True Buddhism resides in ancient Pāli and Sanskrit texts edited in Paris and London, rather than living temple rituals.',
        transitionWhy: 'By defining Buddhism as a non-theistic ethical philosophy in print, scholars unintentionally gave Buddhism immense prestige among Victorian secularists.',
      },
      {
        stepNumber: 2,
        label: 'Indigenous Public Debate Counter-Offensive',
        thinkerOrText: 'Migettuwatte Gunananda Thera (Pānadura Debate, 1873)',
        claim: 'Using missionary printing presses and biblical higher criticism, Sinhala monastics publicly out-debated Protestant clergymen.',
        transitionWhy: 'English transcripts of Gunananda’s victory reached New York and drew Henry Steel Olcott to Ceylon.',
      },
      {
        stepNumber: 3,
        label: 'Theosophical Educational & Print Mobilization',
        thinkerOrText: 'H.S. Olcott & Hikkaduwe Sri Sumangala (1880–1885)',
        claim: 'Catechisms, English-medium Buddhist schools, and the six-colored flag institutionalized a rationalized, unified Buddhist identity.',
        transitionWhy: 'This print-and-school infrastructure trained a new bilingual Sinhala middle class ready for assertive leadership.',
      },
      {
        stepNumber: 4,
        label: 'Lay Ascetic Reform & Global Reclamation',
        thinkerOrText: 'Anagārika Dharmapala (1891–1898)',
        claim: 'Lay activists embraced direct scriptural authority, Victorian moral discipline (Gihi Vinaya), and global missionary outreach (Chicago 1893).',
        transitionWhy: 'Thus European textualization boomeranged into "Protestant Buddhism"—reversing colonial hierarchy while internalizing Protestant norms.',
      },
    ],
  },
  {
    id: 'chain-olcott-to-world-buddhism',
    title: 'How Isolated Asian Traditions Became "World Buddhism" (1880–1950)',
    subfield: 'olcott-theosophical-universalism',
    arcSummary:
      'Follows the institutional and creedal innovations that transformed regionally separated monastic lineages into a self-consciously coordinated global religion.',
    synthesisTakeaway:
      'Shared modern symbols—flags, catechisms, councils, and transnational societies—forged "Buddhism" as a unified ecumenical world actor.',
    linkedConceptIds: [
      'olcott-buddhist-catechism',
      'six-colored-buddhist-flag',
      'fourteen-fundamental-beliefs',
      'pan-buddhist-ecumenical-turn',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Catechistic Simplification',
        thinkerOrText: 'Olcott, The Buddhist Catechism (1881)',
        claim: 'Complex Abhidhamma and Jātaka traditions were distilled into portable Q&A propositions.',
        transitionWhy: 'A standardized Q&A format created a portable doctrinal baseline suitable for schools across linguistic borders.',
      },
      {
        stepNumber: 2,
        label: 'Visual Civic Heraldry',
        thinkerOrText: 'Colombo Committee & Olcott (1885)',
        claim: 'The six-colored Buddhist Flag translated Abhidhamma aura-lore into a modern national-style banner.',
        transitionWhy: 'A shared visual emblem allowed disparate communities to rally together on Vesak and international conferences.',
      },
      {
        stepNumber: 3,
        label: 'Trans-Sectarian Minimalist Creed',
        thinkerOrText: 'Olcott, Fourteen Fundamental Buddhistic Beliefs (1891)',
        claim: 'Theravāda and Japanese Mahāyāna delegates signed a common 14-point doctrinal platform.',
        transitionWhy: 'While smoothing over deep philosophical divergences, the platform established diplomatic solidarity across Asian sects.',
      },
      {
        stepNumber: 4,
        label: 'Permanent Transnational Federation',
        thinkerOrText: 'Dharmapala (Maha Bodhi, 1891) → G.P. Malalasekera (WFB, 1950)',
        claim: 'Transnational pilgrimage reclamation and the World Fellowship of Buddhists cemented global pan-Buddhist governance.',
        transitionWhy: 'By 1950, the six-colored flag flew as the official symbol of a unified modern World Buddhism.',
      },
    ],
  },
  {
    id: 'chain-burmese-vipassana-globalization',
    title: 'From Royal Throne Collapse (1885) to Global 10-Day Retreats',
    subfield: 'burmese-mass-vipassana',
    arcSummary:
      'Explains the unexpected historical chain linking British colonial conquest in Mandalay to contemporary secular meditation apps and Western retreat centers.',
    synthesisTakeaway:
      'Global mass vipassanā began not as modern stress relief, but as an emergency monastic strategy to deputize laypeople as guardians of a threatened sāsana.',
    linkedConceptIds: [
      'konbaung-fall-sasana-crisis',
      'ledi-sayadaw-laicization',
      'mingun-jetawun-satipatthana',
      'mahasi-noting-dry-insight',
      'u-ba-khin-imc-body-scan',
      'goenka-nonsectarian-art-of-living',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Loss of the Royal Protector',
        thinkerOrText: 'British Annexation of Upper Burma (1885)',
        claim: 'Exiling King Thibaw severed the traditional crown-sangha alliance, igniting fear of imminent sāsana collapse.',
        transitionWhy: 'Without a Dharmarāja to enforce monastic discipline and fund scholarship, monks turned directly to the lay public.',
      },
      {
        stepNumber: 2,
        label: 'Vernacular Abhidhamma & Lay Insight',
        thinkerOrText: 'Ledi Sayadaw (1846–1923)',
        claim: 'Even householders could master paramattha Abhidhamma and begin vipassanā without deep jhāna prerequisites.',
        transitionWhy: 'Print pamphlets and lay study societies broke the centuries-old monastic monopoly on advanced doctrinal insight.',
      },
      {
        stepNumber: 3,
        label: 'Standardized Dry-Insight Methodologies',
        thinkerOrText: 'Mingun Jetawun → Mahāsī Sayadaw & U Ba Khin (1930s–1950s)',
        claim: 'Intensive time-bounded retreat schedules (abdominal noting or 10-day body-scanning) made soteriology reproducible for busy laypersons.',
        transitionWhy: 'Postcolonial Prime Minister U Nu scaled Mahāsī’s model nationally via the Sixth Council (1954–1956), attracting foreign seekers.',
      },
      {
        stepNumber: 4,
        label: 'Global Non-Sectarian Export',
        thinkerOrText: 'S.N. Goenka (1969+) & IMS Founders (1975)',
        claim: 'Western disciples of Mahāsī/U Ba Khin and Goenka’s global centers stripped out Burmese nationalism and ritual to teach universal mindfulness.',
        transitionWhy: 'Thus an 1885 anti-colonial sāsana-rescue effort became the twin engine of global Vipassanā and Western Mindfulness.',
      },
    ],
  },
  {
    id: 'chain-taixu-to-taiwan',
    title: 'From Temple Confiscation to Taiwan’s Global Humanistic Buddhism',
    subfield: 'taixu-renjian-fojiao',
    arcSummary:
      'Maps the institutional and ideological arc from Republican China’s anti-clerical crisis through Taixu’s seminaries to Taiwan’s massive modern Buddhist organizations.',
    synthesisTakeaway:
      'Though Taixu’s centralized sangha politics failed on the mainland, his educational seed flourished in postwar Taiwan as Renjian Fojiao.',
    linkedConceptIds: [
      'miaochan-xingxue-temple-crisis',
      'taixu-three-revolutions',
      'guishen-vs-rensheng-fojiao',
      'renjian-jingtu-pure-land-on-earth',
      'taiwan-four-great-mountains',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'State Seizure & Secularist Ridicule',
        thinkerOrText: 'Miaochan Xingxue (1898–1920s)',
        claim: 'Modernizing elites targeted monasteries as parasitic centers of funeral superstition.',
        transitionWhy: 'Survival required proving that Buddhism served living citizens rather than merely chanting for ghosts.',
      },
      {
        stepNumber: 2,
        label: 'Seminary & Ideological Revolution',
        thinkerOrText: 'Taixu, Wuchang Buddhist Institute (1922) & "Jianshe renjian jingtu lun" (1926)',
        claim: 'Reformed monastics trained in modern philosophy and science would replace funerary rites with building a Pure Land in the human world.',
        transitionWhy: 'Conservatives blocked Taixu’s institutional takeover, but his seminary graduates carried his vision across the Taiwan Strait in 1949.',
      },
      {
        stepNumber: 3,
        label: 'Philosophical Grounding in Emptiness',
        thinkerOrText: 'Ven. Yinshun (1949–1989)',
        claim: 'Yinshun anchored renjian fojiao in early Āgama humanism and Nāgārjuna’s dependent origination rather than cosmic mind-monism.',
        transitionWhy: 'His scholarship intellectually legitimized active worldly Bodhisattva ethics within orthodox Chinese Mahāyāna.',
      },
      {
        stepNumber: 4,
        label: 'Mass Institutional Realization in Taiwan',
        thinkerOrText: 'Cheng Yen (Tzu Chi), Hsing Yun (Fo Guang Shan), Sheng Yen (DDM)',
        claim: 'Hospitals, universities, disaster relief, and environmental ethics operationalized Taixu’s vision on a planetary scale.',
        transitionWhy: 'Taiwan proved that Mahāyāna modernism could build durable civil-society institutions without abandoning monastic vows.',
      },
    ],
  },
  {
    id: 'chain-yinshun-neo-madhyamaka-arc',
    title: 'Yinshun’s Doctrinal Reset: Bypassing East Asian Monism Back to Āgama–Madhyamaka',
    subfield: 'yinshun-neo-madhyamaka',
    arcSummary:
      'Follows Ven. Yinshun’s radical historiographical and philosophical inversion of classical Chinese panjiao orthodoxy.',
    synthesisTakeaway:
      'By reconnecting the Saṃyuktāgama directly to Nāgārjuna, Yinshun cleared space for a non-substantialist, human-centered Mahāyāna.',
    linkedConceptIds: [
      'yinshun-three-streams-panjiao',
      'zhenchang-weixin-atman-critique',
      'samyuktagama-buddhavacana-anchor',
      'emptiness-dependent-origination-identity',
      'human-buddha-anti-deification',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Diagnosing Substantialist Drift',
        thinkerOrText: 'Yinshun, Rulaizang zhi yanjiu (1981)',
        claim: 'East Asian *zhenchang weixin* ("True Permanent Mind") risked assimilating Buddhism to Hindu *Ātman–Brahman* monism.',
        transitionWhy: 'If liberation rests on an unchanging cosmic substance, concrete human history and critical reason lose philosophical weight.',
      },
      {
        stepNumber: 2,
        label: 'Recovering the Early Āgama Core',
        thinkerOrText: 'Yinshun, Fofa gailun (1949) & Yuanshi Fojiao shengdian zhi jicheng (1971)',
        claim: 'The *Saṃyuktāgama* (*Za Ahanjing*) preserves the Buddha’s unembellished teaching that all Buddhas arise in the human world via dependent origination.',
        transitionWhy: 'To show Mahāyāna isn’t severed from this root, Yinshun needed a bridge between Āgama *pratītyasamutpāda* and Mahāyāna *prajñā*.',
      },
      {
        stepNumber: 3,
        label: 'Crowning Nāgārjuna’s Xingkong Weiming Lun',
        thinkerOrText: 'Yinshun, Zhongguan jinlun (1949)',
        claim: 'Nāgārjuna’s *Prāsaṅgika* identity of emptiness and dependent origination is the direct Mahāyāna defense of the Āgama middle way.',
        transitionWhy: 'Emptiness neither posits a cosmic Soul behind things nor negates causal moral responsibility in the world.',
      },
      {
        stepNumber: 4,
        label: 'Dual Criterion for Modern Praxis',
        thinkerOrText: 'Yinshun, Qili qiji zhi renjian fojiao (1989)',
        claim: 'Authentic modern Buddhism must align both with ultimate emptiness (*qili*) and contemporary human capacities (*qiji*).',
        transitionWhy: 'This prevented *renjian fojiao* from degrading into either ghost-ritualism or unprincipled secular philanthropy.',
      },
    ],
  },
  {
    id: 'chain-mcmahan-modernist-making',
    title: 'How Western Romanticism and Science Co-Authored Buddhist Modernism',
    subfield: 'mcmahan-buddhist-modernism',
    arcSummary:
      'Traces David McMahan’s genealogical model showing how Enlightenment naturalism, Protestant interiority, and Romanticism merged with Asian reforms.',
    synthesisTakeaway:
      'Modern global Buddhism is neither pure ancient recovery nor fraudulent Western invention, but a cross-cultural hybrid co-authored by Asian and Western actors.',
    linkedConceptIds: [
      'bechert-buddhistischer-modernismus',
      'demythologization-engine',
      'detraditionalization-individualism',
      'psychologization-therapeutic-dharma',
      'romantic-transcendentalist-confluence',
      'sharf-rhetoric-of-experience',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Enlightenment & Protestant Disenchantment',
        thinkerOrText: '19th-Century European Orientalists & Asian Apologists',
        claim: 'Demythologization stripped out cosmology, miracles, and merit-rituals to align Dharma with scientific causality.',
        transitionWhy: 'Yet bare mechanistic science felt spiritually sterile to Romantics and existential seekers.',
      },
      {
        stepNumber: 2,
        label: 'Romantic–Transcendentalist Re-Enchantment',
        thinkerOrText: 'Emerson, Thoreau, D.T. Suzuki, Gary Snyder',
        claim: 'Asian non-duality and interdependence were infused with Romantic longing for spontaneous nature mysticism and authentic inner self-expression.',
        transitionWhy: 'Detraditionalization relocated authority from external monastic rules to intense private personal experience.',
      },
      {
        stepNumber: 3,
        label: 'Psychotherapeutic Translation',
        thinkerOrText: 'Fromm, Trungpa, Kabat-Zinn',
        claim: 'Rebirth realms, Māra, and nirvāṇa were reinterpreted as inner psychological states and clinical mindfulness protocols.',
        transitionWhy: 'By emphasizing verifiable subjective benefits, Buddhism integrated smoothly into Western therapy and medicine.',
      },
      {
        stepNumber: 4,
        label: 'Critical Reflexivity & Genealogical Self-Awareness',
        thinkerOrText: 'Robert Sharf (1995) & David McMahan (2008)',
        claim: 'Critical scholarship exposes how "unmediated meditative experience" and "pure scientific Dharma" bear unmistakable modern Western fingerprints.',
        transitionWhy: 'Recognizing this hybridity lets contemporary practitioners navigate modernity consciously rather than mistaking 20th-century idioms for 5th-century BCE history.',
      },
    ],
  },
  {
    id: 'chain-gihi-vinaya-to-mindfulness',
    title: 'The Quiet Career of Lay Moral & Attentional Self-Regulation',
    subfield: 'dharmapala-protestant-buddhism',
    arcSummary:
      'Connects Dharmapala’s Victorian lay etiquette (*Gihi Vinaya*) with Burmese lay meditation and modern corporate mindfulness as evolving technologies of the modern lay self.',
    synthesisTakeaway:
      'Across Sri Lanka, Burma, and the West, Buddhist modernism consistently shifted soteriological labor into self-monitoring interior discipline.',
    linkedConceptIds: [
      'gihi-vinaya-bourgeois-ethics',
      'monastic-lay-boundary-collapse',
      'u-ba-khin-imc-body-scan',
      'psychologization-therapeutic-dharma',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Bourgeois Moral Codification',
        thinkerOrText: 'Dharmapala, Gihi Vinaya (1898)',
        claim: 'Urban Sinhala laypeople internalized strict personal hygiene, punctuality, and anti-alcohol sobriety to embody moral modernity.',
        transitionWhy: 'Self-discipline moved from external monastic supervision into private daily habit.',
      },
      {
        stepNumber: 2,
        label: 'Interiorized Moment-by-Moment Surveillance',
        thinkerOrText: 'Burmese Lay Vipassanā (1910s–1960s)',
        claim: 'Householders learned to monitor every rising breath, step, and sensory pain via Abhidhamma introspection.',
        transitionWhy: 'Attention itself became the portable monastery carried inside civil-service offices and homes.',
      },
      {
        stepNumber: 3,
        label: 'Clinical & Secular Optimization',
        thinkerOrText: 'MBSR & Global Corporate Mindfulness (1979–Present)',
        claim: 'Detached from sāsana survival and rebirth, bare attention became a secular self-regulation tool for stress and productivity.',
        transitionWhy: 'The arc from Dharmapala’s Victorian lay ethics to contemporary mindfulness reveals both continuity in self-discipline and radical rupture in soteriological horizon.',
      },
    ],
  },
];

export const addedArguments: ArgumentReconstruction[] = [
  {
    id: 'arg-schopen-epigraphic-critique',
    title: 'Schopen’s Epigraphic Refutation of Textualist Orientalism',
    subfield: 'colonial-textualization',
    proponent: 'Gregory Schopen',
    sourceWork: '"Archaeology and Protestant Presuppositions in the Study of Indian Buddhism" (1991)',
    premises: [
      'P1: Nineteenth- and twentieth-century Buddhology overwhelmingly privileged normative Pāli/Sanskrit monastic texts over inscriptions and archaeological remains as evidence for Indian Buddhism.',
      'P2: This methodological hierarchy rests on an unexamined Protestant assumption that "real religion" resides in canonical scripture while physical ritual, relic cults, and merit-donations are vulgar lay corruptions.',
      'P3: Dated Indian donative inscriptions (e.g., Sāñcī, Bhārhut, Mathurā) unequivocally record ordained monks and nuns—often learned Vinaya/Tripiṭaka masters—owning wealth, commissioning stūpa images, and transferring merit (*puṇya*) to their parents.',
    ],
    bridgeRule: 'Historical reconstruction cannot privilege prescriptive elite ideals over dated material testimony of actual institutional behavior.',
    conclusion: 'Therefore, the textbook dichotomy between "pure philosophical monastic Buddhism" and "superstitious ritualistic lay Buddhism" is a modern Protestant projection rather than an accurate history of Indian Buddhism.',
    steelmanVersion:
      'Even granting that canonical texts represent an influential normative ideal, inscriptions prove that image worship, relic veneration, and merit transfer were central practices of senior Indian monastics themselves from our earliest material records onward.',
    classicObjection:
      'Prescriptive texts came first historically and still reveal what the earliest community considered authoritative, whereas inscriptions reflect later regional compromises.',
    counterReply:
      'In fact, our surviving Pāli and Sanskrit manuscripts were committed to writing and copied centuries *after* the Aśokan and Śuṅga inscriptions; privileging late written manuscripts over contemporary stone inscriptions reverses standard historical method.',
    seminarDebateMove:
      'Ask the textualist: "Can you cite a single surviving Buddhist manuscript older than the Bhārhut and Sāñcī monk-donor inscriptions?"',
    teachingAnalogy:
      'Studying medieval Europe solely from theology treatises while ignoring cathedral stones and wills—and calling stained glass a "non-Christian lay corruption."',
  },
  {
    id: 'arg-olcott-scientific-religion',
    title: 'Olcott’s "Buddhism as Scientific Religion" Apologetic',
    subfield: 'olcott-theosophical-universalism',
    proponent: 'Col. Henry Steel Olcott',
    sourceWork: 'The Buddhist Catechism (1881, Ch. on Buddhism & Science)',
    premises: [
      'P1: True religion must harmonize with empirically verifiable laws of nature, evolutionary causality, and human reason without appealing to arbitrary divine miracles.',
      'P2: Unlike Abrahamic theism—which posits creatio ex nihilo and divine suspension of natural law—Buddhism teaches universal dependent causation (*paṭiccasamuppāda*) and karma without a creator deity.',
      'P3: Therefore, core Buddhism (*stripped of later folk myths*) aligns seamlessly with 19th-century science and evolutionary law.',
    ],
    bridgeRule: 'Compatibility with modern scientific naturalism confers epistemic and moral legitimacy in the colonial public sphere.',
    conclusion: 'Buddhism is uniquely qualified to serve as the rational, universal scientific religion of modernity.',
    steelmanVersion:
      'By rejecting supernatural creator intervention in favor of strict conditioned causality and empirical self-observation, early Buddhist philosophy shares genuine structural affinity with naturalistic inquiry.',
    classicObjection:
      'Traditional Buddhist texts are saturated with *devas*, *pretas*, six-realm rebirth, miraculous *iddhis*, and Mount Meru cosmology—none of which match Victorian physics.',
    counterReply:
      'Olcott argued those elements were either allegorical metaphors, misunderstood subtle psychic laws (Theosophical Mesmerism/ether), or later popular accretions—an early instance of modernist demythologization.',
    seminarDebateMove:
      'Point out the irony: Olcott cited Theosophical "astral light" and Mesmerism as "modern science" to validate Buddhist miracles—showing how time-bound "scientific Buddhism" always is.',
    teachingAnalogy:
      'Tailoring a classical coat to fit this year’s fashion suit—it fits brilliantly until the next decade changes the cut of the suit.',
  },
  {
    id: 'arg-gombrich-obeyesekere-protestant',
    title: 'The Gombrich–Obeyesekere "Protestant Buddhism" Thesis',
    subfield: 'dharmapala-protestant-buddhism',
    proponent: 'Richard Gombrich & Gananath Obeyesekere',
    sourceWork: 'Buddhism Transformed: Religious Change in Sri Lanka (1988)',
    premises: [
      'P1: Under British colonialism and evangelical missionary pressure, 19th-century urban Sinhala reformers fiercely protested Christian dominance and missionary slander.',
      'P2: Yet in constructing their counter-movement (YMBA, Sunday Dhamma schools, vernacular print tracts, lay *Gihi Vinaya*, anti-ritualism, and direct lay access to *nirvāṇa*), they internalized the exact organizational and theological forms of Protestant Christianity.',
      'P3: Consequently, the authority of village monks as ritual mediators eroded in favor of educated, morally ascetic lay activists reading scripture for themselves.',
    ],
    bridgeRule: 'Dialectical resistance against a hegemonic rival frequently reproduces the rival’s structural grammar.',
    conclusion: 'Modern Sinhala revivalist Buddhism is rightly characterized as "Protestant Buddhism" in both senses: anti-Christian protest and structural adoption of Protestant norms.',
    steelmanVersion:
      'Even without abandoning Theravāda doctrines of *karma* and *anattā*, urban Sinhala Buddhism underwent a profound sociological reorganization mirroring the European Reformation’s laicization and scriptural individualism.',
    classicObjection:
      'Calling Sinhala revivalism "Protestant" is Eurocentric; lay devotion, anti-clerical critique, and personal meditation already existed inside premodern South Asian Buddhism.',
    counterReply:
      'Gombrich and Obeyesekere acknowledge premodern roots (e.g., *Sigālovāda Sutta*), but demonstrate that the *specific constellation*—YMBA/Sunday schools, catechisms, bourgeois etiquette codes, and mass lay claim to *nirvāṇa*—emerged explicitly in dialogue with Protestant missionaries.',
    seminarDebateMove:
      'Ask critics why Dharmapala literally founded "Buddhist Sunday Schools" and the "Young Men’s Buddhist Association" if Protestant forms played no structural role.',
    teachingAnalogy:
      'A rebel army capturing the colonizer’s radio network and printing press—successfully broadcasting independence, while adopting the broadcast format itself.',
  },
  {
    id: 'arg-ledi-lay-vipassana',
    title: 'Ledi Sayadaw’s Emergency Argument for Lay Abhidhamma and Vipassanā',
    subfield: 'burmese-mass-vipassana',
    proponent: 'Ledi Sayadaw (U Ñāṇadhaja)',
    sourceWork: 'Paramattha Dīpanī & Vipassanā Dīpanī (c. 1897–1914); Erik Braun, The Birth of Insight (2013)',
    premises: [
      'P1: With the 1885 British exile of King Thibaw, the traditional royal pillar safeguarding the Burmese *sāsana* has collapsed, accelerating the predicted cosmic decline of the Dharma.',
      'P2: Historically, advanced *Abhidhamma* and *vipassanā* insight were restricted to elite monastics, leaving the laity reliant solely on moral precepts and *dāna*.',
      'P3: However, the Pāli Canon and *Visuddhimagga* permit a "dry-insight" (*sukkhavipassaka*) path grounded in momentary concentration (*khaṇika-samādhi*) accessible even to householders who grasp basic *nāma–rūpa* categories.',
    ],
    bridgeRule: 'Under existential threat to the Dharma, soteriological democratization is preferable to restrictive elite preservation.',
    conclusion: 'Therefore, laypeople must immediately study simplified vernacular *Abhidhamma* and practice *vipassanā* meditation so the *sāsana* survives inside the minds of ordinary citizens.',
    steelmanVersion:
      'Ledi did not abolish monastic superiority; rather, he mobilized the commentarial category of *sukkhavipassaka* and vernacular print pamphlets as an emergency measure so laypeople could reach stream-entry (*sotāpatti*) amid colonial disruption.',
    classicObjection:
      'Traditional *samatha-yānika* teachers argued that skipping deep *rūpa-jhāna* mastery leaves lay meditators vulnerable to subtle delusion and unstable pseudo-insights (*vipassanūpakkilesa*).',
    counterReply:
      'Ledi agreed that deep *samādhi* stabilizes insight, which is why he insisted on rigorous *Abhidhamma* conceptual grounding (*paramattha* discernment) and disciplined ethical precepts alongside *ānāpānasati* access concentration.',
    seminarDebateMove:
      'Remind secular modernists that Ledi’s lay meditation revolution was powered by intense traditionalist concern for cosmic *sāsana* decline and *Abhidhamma* orthodoxy, not secular stress relief.',
    teachingAnalogy:
      'When the fortress gates fall, the master swordsmith prints simple training manuals for every townsfolk—not because craftsmanship didn’t matter, but because survival demands mass literacy.',
  },
  {
    id: 'arg-taixu-renjian-imperative',
    title: 'Taixu’s Bodhisattva Argument Against "Buddhism for Ghosts" (Guishen Fojiao)',
    subfield: 'taixu-renjian-fojiao',
    proponent: 'Master Taixu (太虛)',
    sourceWork: '"Rensheng fojiao de shuoming" (1928) & "Jianshe renjian jingtu lun" (1926)',
    premises: [
      'P1: Mahāyāna Buddhism defines itself by the Bodhisattva vow to relieve the suffering of living beings and purify Buddha-fields (*jingfo guotu*).',
      'P2: Late-imperial Chinese monasticism reduced public Buddhism to paid funerary chanting for the dead (*guishen fojiao*), driving away youth and inviting Republican temple confiscation (*miaochan xingxue*).',
      'P3: According to the Āgamas and *Vimalakīrti Sūtra*, human birth is the decisive moral pivot toward awakening, and purifying minds/society here and now constitutes purifying the Pure Land.',
    ],
    bridgeRule: 'Doctrinal fidelity to Mahāyāna compassion and institutional survival in modernity converge on human-world transformation.',
    conclusion: 'Chinese Buddhism must pivot from posthumous funerary ritualism to *Renjian Fojiao*—establishing education, charity, and ethical community in the present human world.',
    steelmanVersion:
      'Taixu neither denied rebirth nor abandoned monastic discipline; he reordered priorities so that perfecting human ethical character (*rencheng*) and serving living society form the indispensable foundation of the Bodhisattva path.',
    classicObjection:
      'Traditional Pure Land masters like Yinguang objected that turning monasteries into social-welfare agencies diverts monks from single-minded *nianfo* liberation from *saṃsāra*, shrinking Buddhism into secular Confucian philanthropy.',
    counterReply:
      'Taixu countered that ignoring social suffering betrays *karuṇā* (great compassion) and ensures the sangha’s total destruction under modern secular states; moreover, engaged service *is* Bodhisattva cultivation when anchored in *bodhicitta* and emptiness.',
    seminarDebateMove:
      'Point out how both sides cited authentic Mahāyāna texts: Yinguang invoked *Sukhāvatī* urgency against worldly entanglement; Taixu invoked *Vimalakīrti* and *Avataṃsaka* world-engagement.',
    teachingAnalogy:
      'A hospital whose staff spent 90% of their budget conducting memorial services in the morgue while ignoring wounded patients waiting in the lobby.',
  },
  {
    id: 'arg-yinshun-atman-warning',
    title: 'Yinshun’s Neo-Madhyamaka Critique of Zhenchang Weixin (True Permanent Mind)',
    subfield: 'yinshun-neo-madhyamaka',
    proponent: 'Ven. Yinshun (印順)',
    sourceWork: 'Zhongguan jinlun (1949) & Rulaizang zhi yanjiu (1981)',
    premises: [
      'P1: The foundational seal separating Buddhism from Brahmanical *Ātman–Brahman* metaphysics is *anātman* and *pratītyasamutpāda*—no entity possesses intrinsic, permanent self-existence (*svabhāva*).',
      'P2: East Asian *zhenchang weixin* systems (building on *Tathāgatagarbha* sūtras and *Dasheng qixin lun*) describe an immutable, intrinsically pure "True Permanent Mind" (*zhenru* / *foxing*) possessing all Buddha qualities from eternity.',
      'P3: When pedagogical *upāya* meant to reassure fearful beginners is literalized as an ontological substratum underlying all phenomena, it collapses structurally back into non-Buddhist substantialist monism and encourages passive quietism.',
    ],
    bridgeRule: 'Any ontology positing a permanent, self-existent cosmic ground violates *pratītyasamutpāda* and obscures human-world moral agency.',
    conclusion: 'Therefore, contemporary *Renjian Fojiao* must recenter Nāgārjuna’s *Prāsaṅgika* identity of emptiness and dependent origination (*xingkong weiming lun*) anchored in the early *Saṃyuktāgama*.',
    steelmanVersion:
      'Yinshun charitably interprets *Tathāgatagarbha* as a compassionate *upāya* affirming everyone’s *potential* for awakening—while insisting that philosophically, ultimate truth must remain emptiness of intrinsic nature (*śūnyatā*), never a permanent cosmic soul.',
    classicObjection:
      'Without a luminous, non-empty *Tathāgatagarbha* ground, how can radically deluded beings ever generate pure *bodhicitta*, and doesn’t pure *śūnyatā* risk cold nihilism?',
    counterReply:
      'Precisely because things are empty of fixed essence (*niḥsvabhāva*), transformation is possible: if ignorance or defilement had intrinsic nature, no one could ever awaken! Dependent origination already explains both bondage and liberation without a permanent substratum.',
    seminarDebateMove:
      'Contrast Yinshun’s charitable "provisional *upāya*" critique with Japanese Critical Buddhism’s harsher verdict ("*tathāgatagarbha* is outright non-Buddhist heresy").',
    teachingAnalogy:
      'Calling an empty canvas "a hidden finished masterpiece waiting underneath the paint" comforts discouraged apprentices—until they stop learning how to paint because they think the masterpiece already exists eternally.',
  },
  {
    id: 'arg-sharf-experience-rhetoric',
    title: 'Sharf’s Deconstruction of "Unmediated Meditative Experience"',
    subfield: 'mcmahan-buddhist-modernism',
    proponent: 'Robert H. Sharf',
    sourceWork: '"Buddhist Modernism and the Rhetoric of Meditative Experience" (Numen 42, 1995)',
    premises: [
      'P1: Modernist apologists (D.T. Suzuki, Nishida Kitarō, modern vipassanā networks) claim Buddhism’s timeless essence is a private, pre-linguistic, unmediated "pure experience" (*taiken* / direct insight) superior to dogma and ritual.',
      'P2: Historical inspection shows that appeals to private "religious experience" as an autonomous epistemic court arose in 19th–20th-century Western theology (Schleiermacher, William James) to shield religion from scientific critique.',
      'P3: Premodern Asian monastic biographies and vinaya institutions prioritized ritual mastery, scriptural learning, and moral discipline over unverifiable inner phenomenal episodes.',
    ],
    bridgeRule: 'An epistemic category absent from premodern institutional validation and traceable to modern Western philosophy cannot be the timeless essence of ancient Buddhism.',
    conclusion: 'The universalist "rhetoric of meditative experience" is largely a 20th-century modernist ideological construct rather than the perennial core of historical Buddhism.',
    steelmanVersion:
      'Sharf does not deny that monks meditated or had vivid states; he shows that treating private, unmediated subjectivity as the *defining authoritative criterion* of Buddhism is a modern response to Western Enlightenment epistemology.',
    classicObjection:
      'Early Pāli suttas (*Sāmaññaphala*, *Satipaṭṭhāna*) and Abhidhamma maps (*Visuddhimagga*) give hyper-detailed first-person phenomenologies of *jhāna* and *vipassanā-ñāṇa*—proving experience always mattered.',
    counterReply:
      'Those classical maps functioned as *normative scholastic templates* prescribing what disciplined monastics ought to discern within cosmological frameworks—not William James’s "contentless, tradition-free mystical experience" accessible to secular weekend retreatants.',
    seminarDebateMove:
      'Distinguish carefully in seminar between (a) *having structured contemplative praxis* (clearly ancient) and (b) *claiming pure unmediated experience floats free of doctrine and ritual* (distinctly modern).',
    teachingAnalogy:
      'Classical musicians clearly hear melodies, yet claiming "music’s essence is pure pre-notational feeling independent of scales, instruments, or training" is a Romantic modern manifesto.',
  },
  {
    id: 'arg-mcmahan-hybridity-neither-pure-nor-fake',
    title: 'McMahan’s Anti-Essentialist Hybridity Thesis on Buddhist Modernism',
    subfield: 'mcmahan-buddhist-modernism',
    proponent: 'David L. McMahan',
    sourceWork: 'The Making of Buddhist Modernism (2008), Ch. 1 & 9',
    premises: [
      'P1: Two opposite polemics dominate debates over contemporary global Buddhism: modernist triumphalism ("we recovered the Buddha’s pure rational core") and traditionalist purism ("modern Buddhism is mere Western secular distortion").',
      'P2: Historical genealogy shows Buddhist modernism emerged via genuine two-way dialogue between Asian reformers (Olcott’s partners, Dharmapala, Taixu, Soyen Shaku, Burmese masters) and Western currents (science, Romanticism, psychology).',
      'P3: Buddhism has *always* evolved through cross-cultural hybridization (Indian-to-Gandhāran, Sanskrit-to-Chinese Daoist vocabulary, Indo-Tibetan syntheses).',
    ],
    bridgeRule: 'Historical authenticity belongs to living traditions adapting under real conditions rather than frozen archaeological purity.',
    conclusion: 'Buddhist modernism must be analyzed neither as timeless essence recovered nor as illegitimate corruption, but as an authentic yet ambivalent modern phase of Buddhist cultural evolution.',
    steelmanVersion:
      'Recognizing Western Romantic and Enlightenment DNA inside modern mindfulness and Humanistic Buddhism equips practitioners to evaluate what is gained (accessibility, egalitarianism, social compassion) and what risks being lost (ethical depth, soteriological rigor, institutional community).',
    classicObjection:
      'If everything is hybrid adaptation, do we lose all normative criteria to critique shallow "McMindfulness" or commodified Dharma?',
    counterReply:
      'Not at all: genealogical clarity sharpens critique! Once we see *how* demythologization and psychologization work, we can ask whether a given practice still uproots greed, hatred, and delusion or merely tranquilizes alienated consumers.',
    seminarDebateMove:
      'Pair McMahan’s neutral genealogy with Yinshun’s *qili qiji* rubric: historicity explains *how* a hybrid arose; philosophical rigor evaluates *whether* it still liberates.',
    teachingAnalogy:
      'Chinese Chan wasn’t "fake Indian Buddhism" for absorbing Daoist landscapes, nor was it "unchanged Gautama"—it was a creative new dialect; Buddhist modernism is the dialect spoken in the language of modernity.',
  },
  {
    id: 'arg-thanissaro-romanticism-critique',
    title: 'Thanissaro Bhikkhu’s Critique of "Buddhist Romanticism"',
    subfield: 'mcmahan-buddhist-modernism',
    proponent: 'Thanissaro Bhikkhu',
    sourceWork: '"The Roots of Buddhist Romanticism" (2002)',
    premises: [
      'P1: Romanticism (Schleiermacher, Emerson, Thoreau) views suffering as alienation from a benign, interconnected Cosmos/Nature, and healing as spontaneous surrender to wholeness.',
      'P2: Early Nikāya Buddhism views conditioned existence (*saṃsāra* and *paṭiccasamutpāda*) as inherently unstable, stress-ridden (*dukkha*), and propelled by craving (*taṇhā*), requiring disciplined effort to reach unconditioned *nibbāna*.',
      'P3: Contemporary Western Dharma routinely blends early Pāli vocabulary with Romantic nature-oneness, turning dependent origination into celebratory cosmic interconnectedness.',
    ],
    bridgeRule: 'Conflating two incompatible diagnoses of the human predicament reverses the direction of liberation.',
    conclusion: 'Uncritical "Buddhist Romanticism" risks pacifying practitioners into celebrating the very *saṃsāric* web that early Buddhism taught them to transcend.',
    steelmanVersion:
      'Thanissaro sharply pinpoints a genuine doctrinal shift documented independently by McMahan: in the Nikāyas, interdependence explains *how suffering arises and ceases*, whereas Romantic modernism turns interdependence into an aesthetic object of reverence.',
    classicObjection:
      'Later East Asian Huayan (*Indra’s Net*) and Zen traditions genuinely developed affirmative aesthetics of interdependence; Romantic-era Westerners simply resonated with an authentic Mahāyāna stream.',
    counterReply:
      'Even Huayan’s *dharmadhātu* interdependence presupposed rigorous monastic vows, emptiness of self, and transcendence of egoic craving—not Emersonian celebration of individual spontaneous impulse.',
    seminarDebateMove:
      'Compare how *paṭiccasamutpāda* sounds in SN 12.2 (birth → aging-and-death → whole mass of *dukkha*) versus a modern wellness poster ("we are all beautifully interconnected").',
    teachingAnalogy:
      'Hearing a fire alarm ("all wires in this building are linked, so one spark burns every floor!") and framing it on the wall as an inspiring poem about community connection.',
  },
];

export const addedProtocols: OperationalProtocol[] = [
  {
    id: 'proto-detect-modernist-translation',
    title: 'The Four-Engine Modernist Fingerprint Detector (McMahan Audit)',
    subfield: 'mcmahan-buddhist-modernism',
    purpose:
      'Diagnose exactly which modernist transformations are silently operating inside any contemporary Buddhist book, talk, meditation app, or syllabus.',
    steps: [
      {
        phase: '1. Cosmological Scrub Check (Demythologization)',
        operation: 'Inspect whether *devas*, *pretas*, karma-across-lives, and miracles are omitted, allegorized, or labeled "ancient Indian cultural myth."',
        edgeCaseFailure: 'Failing to distinguish classical metaphorical *upāya* (e.g., Vimalakīrti) from wholesale modernist submission to scientific materialism.',
      },
      {
        phase: '2. Authority Locus Check (Detraditionalization)',
        operation: 'Ask where epistemic authority rests: sangha lineage, vinaya, and commentarial consensus—or individual subjective "testing for yourself" (often citing Kālāma Sutta).',
        edgeCaseFailure: 'Mistaking early Buddhist encouragement of intelligent inquiry (*ehipassiko*) for modern autonomous consumer choice without ethical prerequisites.',
      },
      {
        phase: '3. Soteriological Horizon Check (Psychologization)',
        operation: 'Determine whether liberation means release from rebirth and *saṃsāra*, or clinical stress reduction, emotional resilience, and therapeutic self-acceptance.',
        edgeCaseFailure: 'Reducing classical *Abhidhamma* mental analysis to mere psychotherapy while overlooking its trans-life karmic architecture.',
      },
      {
        phase: '4. Aesthetic/Ontological Flavor Check (Romanticism vs. Science)',
        operation: 'Check whether *pratītyasamutpāda* and *śūnyatā* are framed as mechanized physical law (Olcott-scientific) or ecstatic Cosmic Oneness with Nature (Emersonian-Romantic).',
        edgeCaseFailure: 'Assuming "scientific" and "Romantic" modernisms are identical when they frequently pull in opposite rhetorical directions.',
      },
    ],
    workedCase: {
      scenario:
        'A bestselling contemporary book claims: "The Buddha wasn’t religious; he was an ancient neuroscientist who taught that hungry ghosts are simply our inner addictions and that we are all mystically interconnected with nature."',
      diagnosis:
        'All four McMahan engines are firing simultaneously: *demythologization* (denying religious/cosmological status), *scientific apologetics* ("ancient neuroscientist"), *psychologization* (hungry ghosts = inner addictions), and *Romanticism* (mystical nature-interconnectedness)—while presenting the hybrid as untouched 5th-century BCE original Buddhism.',
    },
    applyInDebateOrTeaching:
      'Have seminar students run this 4-step audit on a popular mindfulness article alongside an excerpt from the Pāli *Majjhima Nikāya* to make modernist mediation immediately visible.',
  },
  {
    id: 'proto-burmese-lineage-classifier',
    title: 'Burmese Lay Vipassanā Lineage & Technique Discriminator',
    subfield: 'burmese-mass-vipassana',
    purpose:
      'Rapidly distinguish the major 19th–20th-century Burmese insight lineages—Ledi Sayadaw, Mingun Jetawun/Mahāsī, and U Ba Khin/Goenka—without conflating their methods.',
    steps: [
      {
        phase: '1. Identify Institutional Driver',
        operation: 'Determine whether the primary mechanism is vernacular print/study societies (Ledi), monastic-led urban retreat centers/state patronage (Mahāsī/U Nu), or lay-led 10-day structured intensives (U Ba Khin/Goenka).',
        edgeCaseFailure: 'Assuming all Burmese vipassanā came solely from forest monks or solely from lay teachers.',
      },
      {
        phase: '2. Audit Samatha vs. Sukkhavipassaka Entry',
        operation: 'Check whether the method enters directly via bare *khaṇika-samādhi* noting ("dry insight") or builds preliminary *ānāpāna* concentration at the nostrils before body-scanning.',
        edgeCaseFailure: 'Claiming Goenka uses Mahāsī’s "rising-falling" mental noting, or that Mahāsī requires U Ba Khin’s head-to-toe *kalāpa* sensation sweeping.',
      },
      {
        phase: '3. Audit Verbal/Mental Labeling Policy',
        operation: 'Verify whether silent mental noting ("rising, falling, thinking, pain") is prescribed (Mingun/Mahāsī) or strictly prohibited in favor of non-verbal sensation observation (U Ba Khin/Goenka).',
        edgeCaseFailure: 'Treating "vipassanā" as a single uniform technique rather than competing Burmese pedagogical schools.',
      },
    ],
    workedCase: {
      scenario:
        'A student says: "I learned authentic Mahāsī-style Vipassanā on a Goenka 10-day course—we spent three days on nostril breath, never noted thoughts verbally, and swept sensations head to toe."',
      diagnosis:
        'Lineage conflation! The student practiced the **Ledi → Saya Thetgyi → U Ba Khin → S.N. Goenka** lineage (3+ days *ānāpāna* + silent body-scan of *vedanā*, prohibiting mental noting). **Mingun Jetawun → Mahāsī Sayadaw** uses continuous mental noting of abdominal rising-falling and wandering mental objects from day one.',
    },
    applyInDebateOrTeaching:
      'Use a 3-column comparison table (Ledi | Mingun–Mahāsī | U Ba Khin–Goenka) so students trace both shared 1885–1950s Burmese roots and crisp technical differences.',
  },
  {
    id: 'proto-qili-qiji-evaluation',
    title: 'Yinshun’s Qili Qiji (契理契機) Reform Stress-Test',
    subfield: 'yinshun-neo-madhyamaka',
    purpose:
      'Evaluate whether a Buddhist modernist adaptation remains authentically rooted in Dharma while genuinely engaging contemporary human reality.',
    steps: [
      {
        phase: '1. Check Qili (Fidelity to Principle)',
        operation: 'Test whether the reform preserves *pratītyasamutpāda*, *anātman*, *śūnyatā*, and liberation from *kleśas*—rejecting both substantialist eternalism (*Ātman* / reified *zhenchang*) and flat materialism.',
        edgeCaseFailure: 'Allowing "Buddhist" labels to cover generic self-help, nationalist triumphalism, or eternalist soul-monism.',
      },
      {
        phase: '2. Check Qiji (Responsiveness to Era & Audience)',
        operation: 'Test whether the pedagogy addresses real contemporary suffering—poverty, war, ecological crisis, modern education—rather than hiding in archaic funeral rituals (*guishen fojiao*).',
        edgeCaseFailure: 'Mistaking dry philological antiquarianism or monastic isolation for authentic spiritual purity.',
      },
      {
        phase: '3. Guard the Human-Realm Middle (Anti-Tianhua / Anti-Suhua)',
        operation: 'Verify that practice stays anchored in ethical human existence (*renjian*)—neither escaping into celestial deification (*tianhua*) nor collapsing into secular NGO-ism (*suhua*).',
        edgeCaseFailure: 'Losing the transcendent wisdom dimension (*fohua*) while expanding hospitals and charities.',
      },
    ],
    workedCase: {
      scenario:
        'A modern temple cancels all sutra study and *śūnyatā* contemplation to run a popular profitable café and wellness club, claiming "Serving coffee with a smile is pure *Renjian Fojiao*!"',
      diagnosis:
        'Passes superficial *qiji* (appealing to modern urbanites) but fails *qili* and falls into *suhua* (vulgar secularization): without dependent origination, *bodhicitta*, and wisdom training, worldly adaptation loses the liberating core of Dharma.',
    },
    applyInDebateOrTeaching:
      'Apply *qili qiji* to contemporary debates between Engaged Buddhists, secular Buddhists, and traditionalists—it cuts cleanly past false "innovate vs. freeze" binaries.',
  },
  {
    id: 'proto-protestant-buddhism-audit',
    title: 'Protestant Buddhism vs. Traditional Village Buddhism Diagnostic',
    subfield: 'dharmapala-protestant-buddhism',
    purpose:
      'Distinguish premodern Theravāda social structures from 19th–20th-century Protestant Buddhist transformations in Sri Lanka and Southeast Asia.',
    steps: [
      {
        phase: '1. Map the Soteriological Division of Labor',
        operation: 'Check whether *nibbāna* pursuit is reserved primarily for ordained monastics while laity seek *puñña* (merit), or whether laypeople claim direct meditative attainment.',
        edgeCaseFailure: 'Assuming premodern laypeople never practiced ethics or meditation, or ignoring how rare lay *vipassanā* centers were before 1880.',
      },
      {
        phase: '2. Inspect Attitude Toward Monastic Authority & Folk Deities',
        operation: 'Check whether village monks and protective *deva* shrines are treated with customary deference, or critiqued by educated lay reformers as "corrupt/superstitious."',
        edgeCaseFailure: 'Forgetting that Dharmapala’s anti-clericalism targeted *specific* perceived abuses while he still revered idealized scholarly monks.',
      },
      {
        phase: '3. Identify Organizational & Textual Forms',
        operation: 'Look for catechisms, YMBA chapters, Sunday Dhamma schools, vernacular print tracts, and lay etiquette codes (*Gihi Vinaya*).',
        edgeCaseFailure: 'Overlooking Christian missionary structural templates embedded inside fiercely anti-Christian Buddhist organizations.',
      },
    ],
    workedCase: {
      scenario:
        'A Colombo lay association in 1905 distributes English-and-Sinhala pamphlets condemning village *bali* healing rituals as "un-Buddhist," urges office workers to study the Pāli *Dhammapada* directly, and runs Sunday Dhamma classes.',
      diagnosis:
        'Classic **Protestant Buddhism** (Gombrich–Obeyesekere criteria): anti-ritualism against folk cosmology, direct lay scripturalism, and Sunday-school organizational mimicry deployed in defense of Buddhist identity.',
    },
    applyInDebateOrTeaching:
      'Show how the same person could fiercely attack Christian missionaries on Friday and organize a Buddhist Sunday School on Sunday—that paradox *is* Protestant Buddhism.',
  },
  {
    id: 'proto-textualization-source-triangulation',
    title: 'Colonial Textualization Triangulation Protocol',
    subfield: 'colonial-textualization',
    purpose:
      'Avoid repeating 19th-century Orientalist blind spots when reconstructing Buddhist history or teaching introductory Dharma courses.',
    steps: [
      {
        phase: '1. Separate Normative Text from Historical Behavior',
        operation: 'Label canonical Pāli/Sanskrit passages explicitly as *normative literary ideals* rather than automatic descriptions of what all ancient Buddhists did.',
        edgeCaseFailure: 'Reading a monastic Vinaya prohibition as proof monks never did what was prohibited (often prohibitions prove the opposite!).',
      },
      {
        phase: '2. Cross-Check Against Epigraphy and Archaeology',
        operation: 'Consult stone inscriptions, stūpa reliefs, relic caskets, and monastic architecture (Schopen’s method) alongside texts.',
        edgeCaseFailure: 'Treating non-textual artifacts as "silent" or secondary to late medieval palm-leaf manuscripts.',
      },
      {
        phase: '3. Track the Victorian Translator’s Lens',
        operation: 'Identify how 19th-century translations (e.g., Rhys Davids, Oldenberg) rendered terms like *dhamma*, *nibbāna*, or *puñña* through Protestant or Kantian vocabulary.',
        edgeCaseFailure: 'Quoting 1890s Victorian English translations uncritically as transparent windows into 5th-century BCE India.',
      },
    ],
    workedCase: {
      scenario:
        'An introductory textbook states: "Early Buddhism had no prayer, no relics, no devotion, and monks never handled money or cared about dead parents—that only happened centuries later when laypeople corrupted the philosophy."',
      diagnosis:
        'Textbook **colonial textualization** + **Protestant presuppositions** (Almond/Schopen). Archaeological inscriptions from Sāñcī and Bhārhut show monks and nuns actively dedicating stūpa gifts and transferring merit to parents in the earliest material strata.',
    },
    applyInDebateOrTeaching:
      'Assign one page of Rhys Davids alongside one Schopen epigraphic inscription in week one of any Buddhism course to vaccinate students against textualist naiveté.',
  },
];

export const addedWisdom: string[] = [
  'Victorian philology relocated Buddhism from living Asian shrines into London libraries—and then scolded Asia for failing to resemble London’s book.',
  'Colonized Buddhists did not merely submit to Orientalism; at Pānadura and Chicago, they seized the scholar’s texts and the missionary’s printing press as weapons of revival.',
  'Olcott’s Buddhist Catechism taught Asia a brand-new habit: answering "What is Buddhism?" in numbered, rationalist Q&A bullets.',
  'The six-colored Buddhist Flag poured classical Abhidhamma aura-lore into the thoroughly modern vessel of European national heraldry.',
  'Protestant Buddhism protested Christian empire with one hand while borrowing its Sunday schools, catechisms, and lay anti-ritualism with the other.',
  'Anagārika Dharmapala spoke in two frequencies: universal evolutionary brotherhood in Chicago English, and fierce Sinhala *Dhammadīpa* nationalism in Colombo print.',
  'Global mindfulness retreats began not in Silicon Valley wellness labs, but in 1885 Burma’s panic over losing its Buddhist king.',
  'Ledi Sayadaw democratized Abhidhamma not to make Buddhism trendy, but to deputize every Burmese householder as an emergency guardian of a threatened *sāsana*.',
  'Mahāsī’s "rising-falling" noting and Goenka’s 10-day body-scan share an 1885 Burmese root yet diverge sharply on verbal labeling and *samādhi* prerequisites.',
  'Taixu fought a double front: against secularists seizing monasteries as "useless superstition," and against monks reducing Dharma to paid funerals for ghosts.',
  'Taixu’s famous motto—"To achieve Buddhahood, first perfect humanity"—shifted existential gravity from posthumous escape to ethical construction in the human world.',
  'Taixu lost the organizational battle in Republican China yet won the century when his students built Tzu Chi, Fo Guang Shan, and Dharma Drum in Taiwan.',
  'Yinshun performed Chinese Buddhism’s boldest *panjiao* inversion: bypassing late mind-monism to reconnect the early *Saṃyuktāgama* straight to Nāgārjuna’s emptiness.',
  'Yinshun’s warning against *Zhenchang Weixin*: if you dress dependent emptiness in the robes of an Eternal Pure Mind, seekers will quietly bow to an *Ātman*.',
  'Qili Qiji: without *qili* (emptiness), reform dissolves into secular philanthropy; without *qiji* (human relevance), orthodoxy petrifies into irrelevant antiquarianism.',
  'As McMahan shows, modern Buddhism is neither pristine ancient recovery nor fake Western costume—it is a bilingual child raised by Asian reformers and Western modernity alike.',
];

export const teachingScripts: TeachingScript[] = [
  {
    id: 'ts-colonial-textualization',
    topic: 'How 19th-Century Europe "Textualized" Buddhism',
    subfield: 'colonial-textualization',
    noviceExplanation:
      'In the 1800s, European scholars collected ancient palm-leaf manuscripts from Nepal and Sri Lanka, translated them in Paris and London, and decided that "real Buddhism" lived inside those old books—while treating actual Asian Buddhists chanting, bowing to relics, and giving food to monks as degenerate superstition.',
    expertDefense:
      'Building on Philip Almond and Gregory Schopen, the issue wasn’t philological rigor per se (Burnouf and Rhys Davids made monumental linguistic advances), but an unexamined Protestant hierarchy equating *scriptural normativity* with *historical essence* while dismissing epigraphic and archaeological evidence of monastic relic cults and merit-transfer.',
    socraticSequence: [
      'If a historian 500 years from now studied your city solely from municipal law codes while ignoring every festival, family photo, and wedding, what would they get wrong?',
      'Why might Victorian British scholars—raised in Protestant critiques of Catholic "priestcraft"—have found an early Pāli philosopher-Buddha more appealing than Tibetan or Sinhala ritual monks?',
      'How do dated stone inscriptions at Sāñcī and Bhārhut complicate the claim that relic worship and merit transfer were "late lay corruptions"?',
    ],
    memorableAnalogy:
      'Grading a living orchestra solely against an idealized 18th-century manuscript score locked in a London museum—and declaring the musicians "inauthentic" whenever they improvise or dress differently.',
    commonAudienceTrap:
      'Assuming "anti-Orientalism" means the Pāli Nikāyas are fake, rather than seeing how colonial discourse selectively weaponized Pāli texts against living Asian traditions.',
  },
  {
    id: 'ts-olcott-theosophy',
    topic: 'Colonel Olcott, The Buddhist Catechism & Ecumenical Universalism',
    subfield: 'olcott-theosophical-universalism',
    noviceExplanation:
      'In 1880, an American Civil War veteran and co-founder of the Theosophical Society, Colonel Henry Steel Olcott, sailed to Sri Lanka, took Buddhist precepts, wrote a Q&A *Buddhist Catechism*, helped launch modern Buddhist schools, and championed the six-colored Buddhist flag to unite Buddhists worldwide.',
    expertDefense:
      'Olcott didn’t invent Sinhala resistance—Migettuwatte Gunananda’s 1873 Pānadura triumph preceded him—but he introduced Protestant-derived creedal packaging (*Buddhist Catechism*, 1881; *Fourteen Fundamental Beliefs*, 1891) and scientific apologetics that transformed fragmented regional traditions into a rationalized "World Buddhism," even while smuggling Theosophical esotericism that Sumangala eventually rejected.',
    socraticSequence: [
      'Before 1881, did Sinhala or Burmese villagers learn Dharma through numbered true/false Q&A catechisms—or through Jātaka stories, pirit chanting, and temple murals?',
      'What gets gained—and what gets quietly erased—when Theravāda and Japanese Mahāyāna leaders sign a 14-point "lowest common denominator" creed?',
      'Why was framing karma and dependent origination as "scientific natural laws" such a potent political shield under British rule?',
    ],
    memorableAnalogy:
      'Translating diverse regional cuisines onto one standardized laminated menu so diners across five continents think they are ordering the exact same dish.',
    commonAudienceTrap:
      'Either portraying Olcott as a "white savior" who invented modern Buddhism single-handedly, or ignoring how deeply his catechism format reshaped Asian Buddhist self-presentation.',
  },
  {
    id: 'ts-dharmapala-protestant',
    topic: 'Anagārika Dharmapala & "Protestant Buddhism"',
    subfield: 'dharmapala-protestant-buddhism',
    noviceExplanation:
      'Anagārika Dharmapala was neither a traditional monk nor an ordinary married layman—he created a new celibate activist role, fought to reclaim Bodh Gaya, wowed the 1893 World’s Parliament of Religions in Chicago, and promoted disciplined, educated, anti-ritual lay Buddhism across Sri Lanka.',
    expertDefense:
      'Gombrich and Obeyesekere’s "Protestant Buddhism" captures Dharmapala’s dialectical paradox: fiercely protesting Christian missionary power while adopting Protestant forms (YMBA, Sunday schools, lay scripturalism, bourgeois *Gihi Vinaya* asceticism, direct lay nirvāṇic striving) and pairing global universalism in English with exclusionary Sinhala ethno-nationalism in *Sinhala Bauddhaya*.',
    socraticSequence: [
      'Why did Dharmapala invent the hybrid status of *Anagārika* ("homeless layman") rather than either staying an ordinary merchant or taking full *bhikkhu* ordination?',
      'How can a movement be fiercely *anti-Christian* in content yet structurally *Protestant* in organization?',
      'How do we reconcile Dharmapala’s inclusive "World’s Debt to Buddha" speech in Chicago with his sharp Sinhala-Aryan polemics back home?',
    ],
    memorableAnalogy:
      'Building a fortified resistance headquarters using the exact architectural blueprints of the opponent’s missionary compound.',
    commonAudienceTrap:
      'Thinking "Protestant Buddhism" means Buddhists started worshipping Jesus or reading the Bible, rather than adopting Protestant sociological patterns (laicization, anti-ritualism, print individualism).',
  },
  {
    id: 'ts-burmese-vipassana',
    topic: 'How Burma’s Colonial Crisis Created Global Vipassanā',
    subfield: 'burmese-mass-vipassana',
    noviceExplanation:
      'When Britain abolished Burma’s Buddhist monarchy in 1885, monks feared the Dharma would die without royal protection—so Ledi Sayadaw taught deep philosophy and *vipassanā* meditation to ordinary laypeople, and later masters like Mahāsī Sayadaw, U Ba Khin, and S.N. Goenka turned it into the global 10-day retreat movement.',
    expertDefense:
      'Drawing on Erik Braun and Ingrid Jordt, mass lay *vipassanā* emerged from a traditionalist *sāsana*-preservation emergency rather than secular individualism. By activating the commentarial *sukkhavipassaka* ("dry-insight") path and pairing it with Burmese print culture and U Nu’s Sixth Council state infrastructure, Burmese teachers split into distinct lineages—most notably Mahāsī’s mental-noting vs. U Ba Khin/Goenka’s silent *vedanā* body-scanning.',
    socraticSequence: [
      'Before 1885 in Theravāda Asia, roughly what percentage of ordinary lay Buddhists practiced daily seated insight meditation (*vipassanā*)?',
      'Why did Ledi Sayadaw think printing accessible Burmese *Abhidhamma* books for laypeople was an urgent response to British annexation?',
      'If two modern meditators both say "I practice Burmese Vipassanā"—one mentally noting "rising, falling" and the other silently scanning body sensations without words—whose lineages are they following?',
    ],
    memorableAnalogy:
      'Emergency civil defense training: when the royal castle fell in 1885, monks handed the citadel’s secret survival keys directly to every householder.',
    commonAudienceTrap:
      'Believing 10-day silent Goenka retreats or Mahāsī abdominal noting have been the standard practice of Asian lay Buddhists continuously for 2,500 years.',
  },
  {
    id: 'ts-taixu-renjian',
    topic: 'Taixu’s Renjian Fojiao: From Funerals for Ghosts to Human-World Compassion',
    subfield: 'taixu-renjian-fojiao',
    noviceExplanation:
      'In early 20th-century China, temples were being seized for schools and mocked as places where monks just chanted paid funerals for ghosts. Master Taixu launched a reform called *Renjian Fojiao* ("Buddhism for the Human World"), urging Buddhists to build hospitals, schools, and an ethical Pure Land right here on earth—a vision alive today in Taiwan’s Tzu Chi, Fo Guang Shan, and Dharma Drum.',
    expertDefense:
      'Taixu’s *rensheng* / *renjian fojiao* strategically countered Republican *miaochan xingxue* seizures via his "Three Revolutions" (organization, property, doctrine) and a re-reading of *Vimalakīrti*’s pure-mind Buddha-field (*renjian jingtu*). Crucially, Taixu did *not* reject traditional cosmology or rebirth; he prioritized *rencheng fojiao* (perfecting human ethics) as the pivot of the Bodhisattva path despite conservative pushback from Yinguang and Yuanying.',
    socraticSequence: [
      'Why did Chinese modernizers in the 1920s threaten to confiscate monasteries—and how did Christian hospitals/universities expose Buddhism’s vulnerability?',
      'What did Taixu mean by attacking *guishen fojiao* ("Buddhism for ghosts")—was he rejecting rebirth itself, or criticizing economic dependence on funerals?',
      'How do Taiwan’s Tzu Chi, Fo Guang Shan, and Dharma Drum Mountain express different facets of Taixu’s blueprint?',
    ],
    memorableAnalogy:
      'Shifting a fire department from selling expensive memorial plaques after houses burn down to installing hydrants, clinics, and fire-safety schools across the living neighborhood.',
    commonAudienceTrap:
      'Confusing *Renjian Fojiao* with secular materialism that denies karma, rebirth, and monasticism.',
  },
  {
    id: 'ts-yinshun-madhyamaka',
    topic: 'Yinshun’s Neo-Madhyamaka Critique of Chinese "True Permanent Mind"',
    subfield: 'yinshun-neo-madhyamaka',
    noviceExplanation:
      'Taiwanese scholar-monk Yinshun worried that traditional Chinese Buddhism had leaned too heavily on the idea of an eternal, cosmic "True Mind" (*tathāgatagarbha*), making Buddhism sound too much like a permanent soul theory. He urged Buddhists to return to the earliest *Āgama* scriptures and Nāgārjuna’s philosophy of emptiness and interdependence so Humanistic Buddhism stays grounded and rigorous.',
    expertDefense:
      'Yinshun’s three-stream *panjiao* (*xingkong weiming*, *xuwang weishi*, *zhenchang weixin*) overturned Tiantai/Huayan orthodoxy by crowning Nāgārjuna’s *Prāsaṅgika* identity of *pratītyasamutpāda* and *śūnyatā* directly rooted in the *Saṃyuktāgama*. Unlike Japanese Critical Buddhism, Yinshun treated *tathāgatagarbha* as skillful provisional *upāya* rather than non-Buddhist heresy, anchoring *renjian fojiao* under his *qili qiji* standard.',
    socraticSequence: [
      'Why might calling ultimate reality "True Permanent Mind" (*zhenchang weixin*) comfort beginners—yet create a philosophical risk regarding *anātman*?',
      'Why was it revolutionary for a Chinese Mahāyāna monk in the 1940s–1970s to treat the *Saṃyuktāgama* (*Za Ahanjing*) as the doctrinal anchor of Mahāyāna?',
      'How does Nāgārjuna’s equation "emptiness = dependent origination" actually support social action in the human world better than a static Cosmic Mind?',
    ],
    memorableAnalogy:
      'Checking a skyscraper’s steel-and-bedrock foundation (*Āgama–Madhyamaka*) before adding another penthouse floor of poetic mysticism (*Zhenchang Weixin*).',
    commonAudienceTrap:
      'Equating Yinshun either with anti-Mahāyāna Theravāda exclusionism or with Hakamaya’s wholesale rejection of *tathāgatagarbha* as non-Buddhist.',
  },
  {
    id: 'ts-mcmahan-modernism',
    topic: 'David McMahan’s Four Engines of Buddhist Modernism',
    subfield: 'mcmahan-buddhist-modernism',
    noviceExplanation:
      'When people today say "Buddhism isn’t a religion, it’s a science of mind about living in the interconnected present moment," they are speaking *Buddhist modernism*. David McMahan shows this modern style was co-created by Asian reformers and Western thinkers blending Buddhism with science, psychology, individualism, and Romantic nature-love.',
    expertDefense:
      'Building on Heinz Bechert (*Buddhistischer Modernismus*) and Robert Sharf ("rhetoric of experience"), McMahan traces how demythologization, detraditionalization, psychologization, and Romantic-Transcendentalist cross-pollination generated a genuinely new historical hybrid—warning against both modernist amnesia ("this is pure Gautama") and purist dismissal ("this is fake Western distortion").',
    socraticSequence: [
      'If a modern teacher says "Hungry ghosts aren’t real creatures; they’re symbols of psychological addiction," which two McMahan engines are operating?',
      'Why do modern mindfulness writers quote the *Kālāma Sutta* constantly while rarely mentioning ancient monastic commentaries on it?',
      'Is hybridity automatically a corruption of Buddhism—or how else did Buddhism enter China, Tibet, and Japan historically?',
    ],
    memorableAnalogy:
      'Bilingual jazz fusion: you can hear classical Asian melodies and modern Western chords woven into one track—authentic as living music, even though neither ancestor played that exact groove alone.',
    commonAudienceTrap:
      'Using "Buddhist modernism" as a sneering insult rather than a neutral historical lens for understanding how Dharma adapts in modernity.',
  },
];
