import type { ExamQuestion } from '../../../types/philosophy.ts';

export const questionsPart1: ExamQuestion[] = [
  {
    id: 'bmr-q-051',
    number: 51,
    tier: 'Basic',
    subfield: 'colonial-textualization',
    topic: 'Eugène Burnouf’s 1844 Introduction',
    sourceAnchor: 'Eugène Burnouf, Introduction à l’histoire du bouddhisme indien (1844)',
    stem: 'What primary archive enabled Eugène Burnouf to compose his foundational 1844 history of Indian Buddhism in Paris?',
    options: [
      'Sanskrit Buddhist manuscripts sent from Nepal by British resident Brian Houghton Hodgson',
      'Chinese Tripiṭaka woodblocks gifted by Emperor Qianlong to the French Academy',
      'Palm-leaf commentaries collected by T.W. Rhys Davids during his 1860s Ceylon magistracy',
      'Burmese royal inscriptions excavated at Pagan by the Archaeological Survey of India',
    ],
    correctIndex: 0,
    correctExplanation:
      'Brian Houghton Hodgson collected dozens of Nepalese Sanskrit Buddhist manuscripts in Kathmandu and dispatched sets to Paris (Société Asiatique), London, and Calcutta, enabling Burnouf’s 1844 synthesis.',
    teachingTakeaway:
      'European academic Buddhology began inside colonial manuscript networks linking Kathmandu diplomatic posts to Paris philological salons.',
    distractorAnalysis: {
      1: {
        trapName: 'East Asian Archive Projection',
        whyTempting: 'French Sinologists like Abel-Rémusat also studied Chinese sources early on.',
        refutation: 'Burnouf’s 1844 breakthrough focused specifically on Indian Sanskrit manuscripts supplied by Hodgson from Nepal.',
      },
      2: {
        trapName: 'Chronological Compression',
        whyTempting: 'Rhys Davids did collect Pāli texts in Ceylon.',
        refutation: 'Rhys Davids arrived in Ceylon in 1864 and founded the PTS in 1881—decades after Burnouf’s 1844 masterwork.',
      },
      3: {
        trapName: 'Epigraphic Inversion',
        whyTempting: 'Pagan archaeology later enriched Theravāda history.',
        refutation: 'Burnouf worked from Nepalese Sanskrit texts, not Burmese stone inscriptions.',
      },
    },
  },
  {
    id: 'bmr-q-052',
    number: 52,
    tier: 'Intermediate',
    subfield: 'colonial-textualization',
    topic: 'Burnouf’s Stratification of Sūtras',
    sourceAnchor: 'Eugène Burnouf, Introduction à l’histoire du bouddhisme indien (1844)',
    stem: 'How did Burnouf’s distinction between "simple sūtras" and "developed (Mahāyāna) sūtras" shape subsequent 19th-century European scholarship?',
    options: [
      'It persuaded European scholars that Tantric ritual represented the earliest strata of Śākyamuni’s teaching',
      'It seeded the long-lived assumption that austere, non-ritual early texts alone represented authentic Buddhism, while later Mahāyāna and Tantra were corruptions',
      'It proved that Sanskrit was chronologically older than Pāli in all surviving canonical strata',
      'It led European universities to abandon textual philology in favor of ethnography in Sri Lanka',
    ],
    correctIndex: 1,
    correctExplanation:
      'By separating unadorned "simple sūtras" from elaborate "developed" Mahāyāna sūtras and Tantras, Burnouf inadvertently reinforced a Protestant-style narrative of pure origin followed by scholastic and ritual degeneration.',
    teachingTakeaway:
      'Textual stratification easily morphs into normative hierarchy when unadorned prose is equated with original purity.',
    distractorAnalysis: {
      0: {
        trapName: 'Inverted Chronology',
        whyTempting: 'Tantra does claim esoteric antiquity internally.',
        refutation: 'Burnouf placed Tantric materials at the latest, most "degenerate" end of Indian Buddhist history.',
      },
      2: {
        trapName: 'Linguistic Misattribution',
        whyTempting: 'Sanskrit is older than Prakrit in Vedic history.',
        refutation: 'Burnouf recognized Pāli/Prakrit antiquity in early strata and did not claim all Mahāyāna Sanskrit predated Pāli.',
      },
      3: {
        trapName: 'Methodological Reversal',
        whyTempting: 'Ethnography became prominent in the 20th century.',
        refutation: 'Burnouf’s work cemented philology—not field ethnography—as the prestige method of 19th-century Buddhology.',
      },
    },
  },
  {
    id: 'bmr-q-053',
    number: 53,
    tier: 'Basic',
    subfield: 'colonial-textualization',
    topic: 'T.W. Rhys Davids and the Pali Text Society',
    sourceAnchor: 'T.W. Rhys Davids, Pali Text Society Prospectus (1881)',
    stem: 'What primary institutional aim guided T.W. Rhys Davids when he founded the Pali Text Society in 1881?',
    options: [
      'To convert British Anglican clergy to Theravāda monastic ordination',
      'To edit, romanize, and translate the Pāli Canon so European scholars could access "primitive" early Buddhism directly in print',
      'To collect donations to rebuild the Mahābodhi Temple in Bodh Gaya under Burmese royal control',
      'To synthesize Tibetan Vajrayāna and Chinese Chan manuscripts into a single comparative lexicon',
    ],
    correctIndex: 1,
    correctExplanation:
      'Rhys Davids established the PTS to publish critical romanized editions and English translations of the Pāli Tipiṭaka, treating it as an indispensable historical archive of early Indian thought and "original" Buddhism.',
    teachingTakeaway:
      'The PTS standardized Pāli in Roman script, turning regional palm-leaf manuscripts into a globally portable print canon.',
    distractorAnalysis: {
      0: {
        trapName: 'Missionary Mirror Error',
        whyTempting: 'Rhys Davids admired Buddhist ethics warmly.',
        refutation: 'He remained a British liberal scholar-rationalist rather than a monastic proselytizer.',
      },
      2: {
        trapName: 'Bodh Gaya Conflation',
        whyTempting: 'Sir Edwin Arnold and Dharmapala championed Bodh Gaya.',
        refutation: 'Bodh Gaya’s organizational campaign belonged to Anagārika Dharmapala’s Maha Bodhi Society (1891).',
      },
      3: {
        trapName: 'Canonical Mismatch',
        whyTempting: 'Comparative encyclopedias appeared later.',
        refutation: 'The PTS focused exclusively on Pāli canonical and commentarial literature.',
      },
    },
  },
  {
    id: 'bmr-q-054',
    number: 54,
    tier: 'Intermediate',
    subfield: 'colonial-textualization',
    topic: 'Philip Almond’s "British Discovery of Buddhism"',
    sourceAnchor: 'Philip C. Almond, The British Discovery of Buddhism (1988)',
    stem: 'According to Philip Almond, what decisive epistemic shift occurred in mid-19th-century Britain regarding how "Buddhism" was located and judged?',
    options: [
      'Britons concluded that Buddhism had never existed as an Indian religion outside Tibet',
      'Buddhism was relocated from living Asian practice into curated Western textual libraries, enabling Victorians to judge living Asians as fallen from their own books',
      'British scholars adopted Burmese *vipassanā* retreats as the sole empirical test of canonical authenticity',
      'Parliament outlawed Orientalist translations to protect Anglican missions in Ceylon',
    ],
    correctIndex: 1,
    correctExplanation:
      'Almond argues that once Orientalists objectified "Buddhism" as an idealized textual system inside European archives, colonial writers routinely praised ancient textual Buddhism while disparaging living Asian monks as ignorant corruptions of it.',
    teachingTakeaway:
      'Textual reification creates an asymmetry of authority: the Western scholar claims to know "real Buddhism" better than practicing Buddhists.',
    distractorAnalysis: {
      0: {
        trapName: 'Early Confusion Anachronism',
        whyTempting: 'Before 1830, Europeans often confused Buddha with Woden or Hindu avatars.',
        refutation: 'By the 1840s–1860s, Britons firmly recognized Buddhism’s Indian origin—that was precisely the shift Almond traces.',
      },
      2: {
        trapName: '20th-Century Anachronism',
        whyTempting: 'Westerners later embraced Burmese retreats in the 1960s–1970s.',
        refutation: 'Victorian Britons showed virtually no interest in practicing Burmese *vipassanā*.',
      },
      3: {
        trapName: 'Legal Fabrication',
        whyTempting: 'Missionaries certainly clashed with Orientalists.',
        refutation: 'No parliamentary ban occurred; Max Müller and Rhys Davids published extensively with Oxford and academic backing.',
      },
    },
  },
  {
    id: 'bmr-q-055',
    number: 55,
    tier: 'Expert',
    subfield: 'colonial-textualization',
    topic: 'Gregory Schopen on Epigraphy vs. Texts',
    sourceAnchor: 'Gregory Schopen, "Archaeology and Protestant Presuppositions in the Study of Indian Buddhism" (1991)',
    stem: 'Why does Gregory Schopen argue that privileging Pāli/Sanskrit manuscripts over Indian stone inscriptions distorts early Buddhist history?',
    options: [
      'Because surviving Pāli manuscripts were mostly written down or copied centuries *after* Aśokan and Śuṅga inscriptions, which show monastics actively practicing relic worship, property donation, and merit transfer',
      'Because Indian stone inscriptions prove that the historical Buddha never existed outside Sri Lanka',
      'Because all Pāli Nikāyas were translated from Victorian English back into Sinhala script',
      'Because inscriptions demonstrate that laypeople were legally barred from donating to stūpas',
    ],
    correctIndex: 0,
    correctExplanation:
      'Schopen observes that dated donative inscriptions (Sāñcī, Bhārhut, Mathurā) are centuries older than our surviving medieval manuscripts and explicitly record monks and nuns handling property, venerating stūpas, and transferring merit—refuting the notion that ritual and merit-transfer were "late lay corruptions."',
    teachingTakeaway:
      'Treating prescriptive texts as raw social history while ignoring older material inscriptions betrays an unexamined Protestant bias toward scripture over materiality.',
    distractorAnalysis: {
      1: {
        trapName: 'Historical Hyper-Skepticism',
        whyTempting: 'Archaeology can unsettle mythic dates.',
        refutation: 'Lumbinī and Kapilavastu inscriptions actually anchor Śākyamuni in northern India, not Sri Lanka.',
      },
      2: {
        trapName: 'Absurd Reverse-Translation',
        whyTempting: 'Modern revivalists did use English books.',
        refutation: 'Pāli canonical manuscripts are authentically ancient Asian textual lineages, even if copied in later centuries.',
      },
      3: {
        trapName: 'Epigraphic Reversal',
        whyTempting: 'Vinaya restricts certain gifts.',
        refutation: 'Inscriptions show laypeople, kings, monks, and nuns alike generously funding stūpas.',
      },
    },
  },
  {
    id: 'bmr-q-056',
    number: 56,
    tier: 'Advanced',
    subfield: 'colonial-textualization',
    topic: 'Victorian Protestant Lens on Buddha as "Luther"',
    sourceAnchor: 'Hermann Oldenberg, Buddha (1881); T.W. Rhys Davids, Buddhism (1877)',
    stem: 'Why did 19th-century scholars like T.W. Rhys Davids and Hermann Oldenberg frequently compare Siddhārtha Gautama to Martin Luther?',
    options: [
      'Because Gautama translated Vedic hymns into Pāli vernaculars for peasant literacy',
      'Because Victorian scholars projected Protestant anti-Catholic polemics onto ancient India—casting Gautama as a rational moral reformer liberating people from "Brahmanical priestcraft" and empty ritual',
      'Because early Pāli suttas endorse salvation by faith alone (*sola fide*) without ethical precepts',
      'Because Luther personally wrote commentaries on the *Dhammapada* during the Reformation',
    ],
    correctIndex: 1,
    correctExplanation:
      'Casting the Buddha as an Indian Martin Luther opposing corrupt Brahmanical "priestcraft" made early Buddhism intelligible and sympathetic to Protestant European readers—while implicitly condemning living Asian ritualists as "Catholic/Popish" degenerates.',
    teachingTakeaway:
      'Analogies are never neutral: calling the Buddha "the Luther of India" framed Brahmanism (and later Mahāyāna/Tantra) as medieval Catholicism.',
    distractorAnalysis: {
      0: {
        trapName: 'Literal Linguistic Parallel',
        whyTempting: 'Buddha did authorize teaching in regional dialects rather than Vedic Sanskrit.',
        refutation: 'He did not translate Vedic hymns into Pāli; he rejected Vedic sacrificial authority altogether.',
      },
      2: {
        trapName: 'Theological Mismatch',
        whyTempting: 'Pure Land Shinran was later compared to Luther over *tariki* faith.',
        refutation: 'Early Pāli Buddhism taught path-cultivation (*sīla–samādhi–paññā*), not Lutheran *sola fide*.',
      },
      3: {
        trapName: 'Anachronistic Attribution',
        whyTempting: 'Arthur Schopenhauer later engaged Upaniṣads and Buddhism.',
        refutation: 'Martin Luther in the 1520s had no access to the *Dhammapada*.',
      },
    },
  },
  {
    id: 'bmr-q-057',
    number: 57,
    tier: 'Advanced',
    subfield: 'colonial-textualization',
    topic: 'Donald Lopez’s "Curators of the Buddha"',
    sourceAnchor: 'Donald S. Lopez Jr. (ed.), Curators of the Buddha (1995)',
    stem: 'What central dynamic does Donald S. Lopez Jr.’s metaphor "Curators of the Buddha" diagnose in modern Buddhist studies?',
    options: [
      'Museum thefts of Gandhāran sculptures by Burmese royalists',
      'How Western scholars assumed curatorial authority to classify, preserve, and adjudicate what counted as "authentic" Buddhism, often sidelining living Asian interpreters',
      'A monastic council held at the British Museum in 1901 to standardize Sanskrit diacritics',
      'The complete irrelevance of Western philology to Asian Buddhist revivals',
    ],
    correctIndex: 1,
    correctExplanation:
      'Lopez shows how colonial-era Orientalists operated like museum curators—extracting, cataloguing, and defining "essential" Buddhism for display in the West while treating living Asian Buddhists either as unreliable custodians or exotic specimens.',
    teachingTakeaway:
      'Curatorial scholarship preserves manuscripts brilliantly while quietly claiming ownership over the tradition’s normative definition.',
    distractorAnalysis: {
      0: {
        trapName: 'Over-Literal Reading',
        whyTempting: 'Museums really did acquire colonial artifacts.',
        refutation: 'Lopez’s title is a conceptual critique of academic epistemic authority, not an art-crime history.',
      },
      2: {
        trapName: 'Invented Event',
        whyTempting: 'Transliteration congresses did happen in Europe (e.g., Geneva 1894).',
        refutation: 'No Buddhist council occurred at the British Museum in 1901.',
      },
      3: {
        trapName: 'Missed Feedback Loop',
        whyTempting: 'It protects Asian agency.',
        refutation: 'Lopez specifically stresses how Asian elites engaged and appropriated Western Orientalist scholarship.',
      },
    },
  },
  {
    id: 'bmr-q-058',
    number: 58,
    tier: 'Intermediate',
    subfield: 'colonial-textualization',
    topic: 'Colonial Term "Lamaism" for Tibetan Buddhism',
    sourceAnchor: 'Donald S. Lopez Jr., Prisoners of Shangri-La (1998); L. Austine Waddell, The Buddhism of Tibet, or Lamaism (1895)',
    stem: 'Why did 19th-century British writers like L. Austine Waddell label Tibetan Buddhism "Lamaism" rather than simply "Buddhism"?',
    options: [
      'To honor the Dalai Lama as the rightful supreme pontiff of all Asian Buddhists',
      'To depict Tibetan religion as a corrupted, priestly, magical hybrid ("degenerate Lamaism") sharply divorced from the "pure" rational Buddhism of the Pāli texts',
      'Because Tibetan texts contain no translations of Indian Madhyamaka or Pramāṇa treatises',
      'To distinguish Gelug monastics from Japanese Shingon priests in the Pali Text Society',
    ],
    correctIndex: 1,
    correctExplanation:
      'Coined and popularized by colonial officials like Waddell, "Lamaism" severed Tibet from "authentic Buddhism"—echoing Protestant anti-Catholicism ("priest-ridden superstition") before 20th-century romanticism inverted the same stereotype into utopian "Shangri-La."',
    teachingTakeaway:
      'Notice the symmetry Lopez uncovers: both "corrupt Lamaism" and "magical Shangri-La" treat Tibet through Western projections.',
    distractorAnalysis: {
      0: {
        trapName: 'Tone Blindness',
        whyTempting: 'Lama is an honorific title (*bla ma*).',
        refutation: 'Waddell used "Lamaism" pejoratively to contrast priestly magic against Gautama’s rationalism.',
      },
      2: {
        trapName: 'Canonical Ignorance',
        whyTempting: 'Tibet emphasizes Tantra.',
        refutation: 'The Tibetan Kangyur/Tengyur preserves immense volumes of Indian Madhyamaka, Yogācāra, and Pramāṇa.',
      },
      3: {
        trapName: 'Institutional Mismatch',
        whyTempting: 'Both are Tantric.',
        refutation: 'The PTS had nothing to do with Shingon or Gelug scholasticism.',
      },
    },
  },
  {
    id: 'bmr-q-059',
    number: 59,
    tier: 'Expert',
    subfield: 'colonial-textualization',
    topic: 'Orientalist Feedback Loop in Ceylon',
    sourceAnchor: 'Charles Hallisey, "Roads Taken and Not Taken in the Study of Theravāda Buddhism" (1995)',
    stem: 'What crucial nuance does Charles Hallisey add to simplistic "Orientalist imposition" accounts of 19th-century Sri Lankan textualism?',
    options: [
      'That European scholars had no contact whatsoever with Sinhala monastics and worked purely from Indian stone ruins',
      'That indigenous Sinhala scholar-monks actively collaborated in producing Pali Text Society scholarship through "intercultural mimesis," leveraging their own Pāli philological traditions',
      'That Sinhala monks forged the *Visuddhimagga* in 1875 to impress Rhys Davids',
      'That British civil servants banned the study of *Abhidhamma* in Colombo libraries',
    ],
    correctIndex: 1,
    correctExplanation:
      'Hallisey shows that Orientalist textualism was co-produced through "intercultural mimesis": learned Sinhala monastics (like Yātrāmullē Dhammārāma and Hikkaduwe Sri Sumangala) guided Rhys Davids and Childers, while simultaneously elevating classical Pāli textualism for internal reformist prestige.',
    teachingTakeaway:
      'Colonial encounters were asymmetrical collaborations—never simple unilateral European invention over passive Asian subjects.',
    distractorAnalysis: {
      0: {
        trapName: 'False Isolationism',
        whyTempting: 'Saidian models sometimes understate native informants.',
        refutation: 'Rhys Davids explicitly studied Pāli under Yātrāmullē Dhammārāma in Bentota.',
      },
      2: {
        trapName: 'Chronological Absurdity',
        whyTempting: 'Modernists did print new editions.',
        refutation: 'Buddhaghosa’s *Visuddhimagga* dates to 5th-century CE Anurādhapura.',
      },
      3: {
        trapName: 'Policy Fabrication',
        whyTempting: 'Colonial states favored Christian schools financially.',
        refutation: 'No British ban on *Abhidhamma* ever existed in Ceylon.',
      },
    },
  },
  {
    id: 'bmr-q-060',
    number: 60,
    tier: 'Basic',
    subfield: 'colonial-textualization',
    topic: 'Sacred Books of the East',
    sourceAnchor: 'F. Max Müller (ed.), Sacred Books of the East (1879–1910)',
    stem: 'How did F. Max Müller’s monumental *Sacred Books of the East* series reinforce the textualization of Buddhism in the English-speaking world?',
    options: [
      'By publishing ethnographic photographs of village *pirit* ceremonies across Burma',
      'By canonizing a curated shelf of translated classical scriptures (*Dhammapada*, *Suttanipāta*, *Vinaya*, *Lotus Sūtra*) as the authoritative measure of Asian religions',
      'By arguing that oral chanting held higher historical authority than written manuscripts',
      'By including only modern 19th-century Burmese *vipassanā* manuals',
    ],
    correctIndex: 1,
    correctExplanation:
      'Edited at Oxford by Max Müller, the 50-volume *Sacred Books of the East* treated world religions primarily as literary canons analogous to the Protestant Bible, reinforcing the notion that religion equals translated sacred text.',
    teachingTakeaway:
      'Putting Buddhism inside a uniform multi-volume "Sacred Books" shelf implicitly modeled Dharma on *sola scriptura*.',
    distractorAnalysis: {
      0: {
        trapName: 'Visual Ethnography Confusion',
        whyTempting: 'Ethnographic photography emerged around the same era.',
        refutation: 'Müller’s series consisted strictly of scholarly translations without ritual ethnography.',
      },
      2: {
        trapName: 'Medium Reversal',
        whyTempting: 'Buddhism began orally via *bhāṇakas*.',
        refutation: 'Müller’s entire comparative-religion paradigm was book-centered philology.',
      },
      3: {
        trapName: 'Chronological Mismatch',
        whyTempting: 'Modern manuals flourished in translation later.',
        refutation: 'SBE published ancient canonical texts, not Ledi Sayadaw or Mahāsī booklets.',
      },
    },
  },
  {
    id: 'bmr-q-061',
    number: 61,
    tier: 'Intermediate',
    subfield: 'colonial-textualization',
    topic: 'Vinaya Prohibitions as Historical Traps',
    sourceAnchor: 'Gregory Schopen, Bones, Stones, and Buddhist Monks (1997)',
    stem: 'What methodological error does Gregory Schopen highlight when scholars cite monastic Vinaya prohibitions as proof that ancient monks lived strictly apart from money or relic cults?',
    options: [
      'Vinaya texts were secretly written by Hindu Brahmins to mock Buddhists',
      'Prescriptive legal codes often forbid behaviors precisely *because* monks were actually engaging in them—and inscriptions confirm monastic property ownership and relic donations',
      'The Pāli Vinaya contains zero rules about property or stūpas',
      'Archaeological sites in India show zero evidence of monastic residences before 1000 CE',
    ],
    correctIndex: 1,
    correctExplanation:
      'Reading prescriptive law codes as descriptive sociology commits a classic historiographical fallacy: Vinaya rules banning or regulating gold, property, and funerary rites often testify to real monastic involvement, corroborated directly by donative inscriptions.',
    teachingTakeaway:
      'Never confuse "what a rulebook idealizes" with "what historical monastics uniformly practiced on the ground."',
    distractorAnalysis: {
      0: {
        trapName: 'Conspiracy Fabrication',
        whyTempting: 'Some polemics existed between schools.',
        refutation: 'Vinaya codes are internal Buddhist monastic jurisprudence.',
      },
      2: {
        trapName: 'Textual Ignorance',
        whyTempting: 'Early monks were mendicants.',
        refutation: 'The Vinaya has extensive *Nissaggiya Pācittiya* and *Khandhaka* rules governing money, bowls, and stūpa property.',
      },
      3: {
        trapName: 'Archaeological Falsehood',
        whyTempting: 'Some timber structures decayed.',
        refutation: 'Stone vihāras, stūpas, and rock-cut caves abound from the 3rd century BCE onward.',
      },
    },
  },
  {
    id: 'bmr-q-062',
    number: 62,
    tier: 'Advanced',
    subfield: 'colonial-textualization',
    topic: 'Colonial Census & Reifying "Buddhism" as Bounded Identity',
    sourceAnchor: 'Richard King, Orientalism and Religion (1999); Bernard Cohn, Colonialism and Its Forms of Knowledge',
    stem: 'How did British colonial censuses and administrative taxonomies alter Asian Buddhist self-understanding?',
    options: [
      'They encouraged fluid, overlapping ritual participation across Buddhist, Hindu, and local spirit shrines',
      'They forced fluid, overlapping religious practices into mutually exclusive statistical boxes ("Buddhist" vs. "Hindu"), fostering modern bounded religious identity',
      'They banned monks from registering as residents in monastic census counts',
      'They classified all Theravāda Buddhists under "Confucian Secularists"',
    ],
    correctIndex: 1,
    correctExplanation:
      'Colonial censuses required subjects to check a single mutually exclusive religious label—encouraging modernist reformers to purge "syncretic" local *deva* shrines and define crisp doctrinal boundaries for "true Buddhism."',
    teachingTakeaway:
      'Modern bureaucratic enumeration helped turn porous ritual ecosystems into competing, mutually exclusive "-isms."',
    distractorAnalysis: {
      0: {
        trapName: 'Opposite Effect',
        whyTempting: 'Precolonial practice really was fluid.',
        refutation: 'Colonial censuses *suppressed* overlap rather than encouraging it.',
      },
      2: {
        trapName: 'Invented Prohibition',
        whyTempting: 'Monks occupied distinct social categories.',
        refutation: 'Colonial censuses eagerly counted monastics inside religious demographics.',
      },
      3: {
        trapName: 'Geographical Misplacement',
        whyTempting: 'Early travelers sometimes grouped Asian traditions loosely.',
        refutation: 'British Indian/Ceylon/Burma censuses explicitly had a "Buddhist" category.',
      },
    },
  },
  {
    id: 'bmr-q-063',
    number: 63,
    tier: 'Intermediate',
    subfield: 'colonial-textualization',
    topic: 'Edwin Arnold’s The Light of Asia (1879)',
    sourceAnchor: 'Sir Edwin Arnold, The Light of Asia (1879)',
    stem: 'What immense cultural impact did Sir Edwin Arnold’s 1879 blank-verse epic *The Light of Asia* have on both Western readers and Asian Buddhist modernizers?',
    options: [
      'It attacked Siddhārtha Gautama as a nihilistic pessimist hostile to social ethics',
      'It popularized a compassionate, Christ-like yet non-dogmatic portrait of the Buddha across Europe, America, and English-educated Asia—inspiring Dharmapala’s Bodh Gaya campaign',
      'It translated the *Abhidhammapiṭaka* word-for-word into Victorian couplets',
      'It argued that only Tibetan Tantric lamas preserved the historical Buddha’s biography',
    ],
    correctIndex: 1,
    correctExplanation:
      'Selling hundreds of thousands of copies, Arnold’s poetic biography romanticized Prince Siddhārtha as a noble, tender-hearted, rational sage; his subsequent 1885–1890 articles on Bodh Gaya’s neglect directly spurred Anagārika Dharmapala to found the Maha Bodhi Society.',
    teachingTakeaway:
      'Poetry bridged Victorian sentiment and Asian revival: Arnold’s *Light of Asia* primed Western audiences for Chicago 1893 and sparked Bodh Gaya’s reclamation.',
    distractorAnalysis: {
      0: {
        trapName: 'Schopenhauerian Confusion',
        whyTempting: 'Some Victorian critics did call Buddhism pessimistic nihilism.',
        refutation: 'Arnold’s epic famously *countered* pessimism charges with luminous ethical warmth.',
      },
      2: {
        trapName: 'Genre Error',
        whyTempting: 'Both involve Pāli/Sanskrit sources.',
        refutation: '*The Light of Asia* adapted the *Lalitavistara* life-story, not the Abhidhamma.',
      },
      3: {
        trapName: 'Regional Error',
        whyTempting: 'Arnold used Sanskrit sources.',
        refutation: 'Arnold never elevated Tibetan lamas over Indian/Theravāda traditions.',
      },
    },
  },
  {
    id: 'bmr-q-064',
    number: 64,
    tier: 'Expert',
    subfield: 'colonial-textualization',
    topic: 'The "Original Buddhism" Fallacy in Colonial Scholarship',
    sourceAnchor: 'Steven Collins, Selfless Persons (1982); Tomoko Masuzawa, The Invention of World Religions (2005)',
    stem: 'Why do historians like Tomoko Masuzawa critique the 19th-century obsession with isolating "Original Buddhism" (*Ur-Buddhismus*) from all later Asian developments?',
    options: [
      'Because historical philology proved no Buddhist texts existed before 500 CE',
      'Because treating a reconstructed textual origin as the sole normative essence mirrors Protestant primitivism and obscures how living traditions evolve coherently across history',
      'Because all Mahāyāna sūtras are demonstrably older than the Pāli Nikāyas',
      'Because the historical Buddha forbade writing down any philosophical teachings permanently',
    ],
    correctIndex: 1,
    correctExplanation:
      'Masuzawa shows that the European "World Religions" discourse idealized Gautama’s reconstructed philosophical origin while writing off two millennia of living Asian Buddhist practice, art, and scholasticism as decline—an explicitly Protestant historiographical pattern.',
    teachingTakeaway:
      'Origins illuminate history, but equating "earliest stratum" with "only authentic form" turns philology into disguised theology.',
    distractorAnalysis: {
      0: {
        trapName: 'Chronological Hyperbole',
        whyTempting: 'Early transmission was oral.',
        refutation: 'Aśokan inscriptions (3rd c. BCE) and Aluvihāra/Gandhāran manuscripts prove rich pre-500 CE textual history.',
      },
      2: {
        trapName: 'Sectarian Inversion',
        whyTempting: 'Mahāyāna claims higher status.',
        refutation: 'Critical scholarship still dates the core Nikāya/Āgama strata earlier than Mahāyāna sūtras.',
      },
      3: {
        trapName: 'Fake Vinaya Rule',
        whyTempting: 'Oral *bhāṇaka* recitation came first.',
        refutation: 'No canonical ban prevented later writing of the Dharma.',
      },
    },
  },
  {
    id: 'bmr-q-065',
    number: 65,
    tier: 'Intermediate',
    subfield: 'colonial-textualization',
    topic: 'Caroline Rhys Davids & Modernizing Translations',
    sourceAnchor: 'C.A.F. Rhys Davids, Buddhist Psychology (1914) & Pali Text Society editions',
    stem: 'How did Caroline Rhys Davids’s influential Pali Text Society scholarship contribute simultaneously to textualization and early psychologization?',
    options: [
      'She argued that Pāli *Abhidhamma* texts were actually treatises in modern empirical psychology ("Buddhist Psychology"), while controversially claiming early Buddhism originally taught a positive *Attā* (Self) later erased by monks',
      'She translated only Chinese Chan *gōng’àn* collections for London psychoanalysts',
      'She insisted that *nibbāna* meant eternal physical resurrection in Tuṣita heaven',
      'She burned her husband’s PTS manuscripts to support Theosophical spiritualism',
    ],
    correctIndex: 0,
    correctExplanation:
      'A brilliant pioneer in Pāli Abhidhamma translation (*Dhammasaṅgaṇī*, 1900), Caroline Rhys Davids framed Abhidhamma as "Buddhist psychological ethics" (helping launch modern psychologization), though in later life she idiosyncratically claimed "monkish editors" distorted Gautama’s original positive "Self" (*attā*) teaching.',
    teachingTakeaway:
      'Caroline Rhys Davids pioneered reading *Abhidhamma* as psychology—yet also illustrates how Western expectations about "Soul" and "monkish corruption" colored early translations.',
    distractorAnalysis: {
      1: {
        trapName: 'Tradition Swap',
        whyTempting: 'D.T. Suzuki later linked Chan/Zen and psychoanalysis.',
        refutation: 'C.A.F. Rhys Davids worked exclusively on Pāli texts, not Chinese Chan.',
      },
      2: {
        trapName: 'Abrahamic Conflation',
        whyTempting: 'She did speculate about afterlife/spiritualism after her son’s WWI death.',
        refutation: 'She never taught physical resurrection in Tuṣita.',
      },
      3: {
        trapName: 'Biographical Fabrication',
        whyTempting: 'Her late views diverged sharply from T.W. Rhys Davids.',
        refutation: 'She served as President of the PTS after his death and tirelessly continued its publishing work.',
      },
    },
  },
  {
    id: 'bmr-q-066',
    number: 66,
    tier: 'Basic',
    subfield: 'olcott-theosophical-universalism',
    topic: 'The 1873 Pānadura Debate',
    sourceAnchor: 'The Great Debate of Pānadura (August 1873); Migettuwatte Gunananda Thera',
    stem: 'Why was the August 1873 Pānadura Debate between Migettuwatte Gunananda Thera and Protestant missionaries a turning point in modern Buddhism?',
    options: [
      'It marked the first public Catholic–Theravāda ecumenical council in Rome',
      'Gunananda’s dazzling mastery of missionary print tracts and biblical criticism secured a decisive public victory for Buddhists, inspiring Sinhala confidence and drawing Col. Olcott to Ceylon',
      'It led British authorities to outlaw Christian churches throughout Sri Lanka',
      'It established the first *vipassanā* meditation center in Mandalay',
    ],
    correctIndex: 1,
    correctExplanation:
      'Before an audience of thousands at Pānadura, Ven. Migettuwatte Gunananda deployed Western biblical criticism and rationalist polemic to out-debate Rev. David de Silva; an English pamphlet account by John Capper reached Olcott in New York and catalyzed his 1880 voyage.',
    teachingTakeaway:
      'The Sinhala revival was ignited by indigenous monastic mastery of modern print debate seven years *before* Olcott arrived.',
    distractorAnalysis: {
      0: {
        trapName: 'Geographic & Denominational Error',
        whyTempting: 'Christian–Buddhist dialogue happened.',
        refutation: 'It took place in Pānadura, Sri Lanka, with Wesleyan/Anglican Protestant missionaries, not in Rome.',
      },
      2: {
        trapName: 'Legal Inversion',
        whyTempting: 'Buddhists felt triumphant.',
        refutation: 'British Ceylon remained under colonial administration protecting Christian institutions.',
      },
      3: {
        trapName: 'Country Confusion',
        whyTempting: 'Both are 19th-century Theravāda revivals.',
        refutation: 'Pānadura is in Sri Lanka; Mandalay is in Burma.',
      },
    },
  },
  {
    id: 'bmr-q-067',
    number: 67,
    tier: 'Basic',
    subfield: 'olcott-theosophical-universalism',
    topic: 'Olcott and Blavatsky at Galle (1880)',
    sourceAnchor: 'H.S. Olcott, Old Diary Leaves, Vol. II (1900)',
    stem: 'What symbolic event took place on May 25, 1880, at Wijayananda Vihara in Galle, Sri Lanka?',
    options: [
      'Anagārika Dharmapala was ordained as a full *bhikkhu* by King Mindon',
      'Henry Steel Olcott and Helena Petrovna Blavatsky formally took *tisaraṇa* and *pañcasīla* before a crowd of Sinhala Buddhists, becoming celebrated Western converts',
      'T.W. Rhys Davids founded the Maha Bodhi Society',
      'Master Taixu lectured in English on *Renjian Fojiao*',
    ],
    correctIndex: 1,
    correctExplanation:
      'Taking the Three Refuges and Five Precepts publicly in Galle electrified colonial Ceylon: for the first time, prominent white Euro-Americans publicly affirmed Buddhism over Christianity, boosting local anti-missionary morale.',
    teachingTakeaway:
      'In colonial racial hierarchies, white Americans taking *pañcasīla* carried immense symbolic weight for embattled Asian Buddhists.',
    distractorAnalysis: {
      0: {
        trapName: 'Person & Date Mismatch',
        whyTempting: 'Dharmapala met Blavatsky and Olcott as a youth.',
        refutation: 'Dharmapala remained a lay *anāgārika* until 1933, and King Mindon died in 1878 in Burma.',
      },
      2: {
        trapName: 'Founder Mix-up',
        whyTempting: 'Both organizations were vital in 1881–1891.',
        refutation: 'Rhys Davids founded the PTS (1881); Dharmapala founded the Maha Bodhi Society (1891).',
      },
      3: {
        trapName: 'Geographical & Era Error',
        whyTempting: 'Taixu later visited Sri Lanka in 1940.',
        refutation: 'In 1880, Taixu had not even been born (born 1890).',
      },
    },
  },
  {
    id: 'bmr-q-068',
    number: 68,
    tier: 'Intermediate',
    subfield: 'olcott-theosophical-universalism',
    topic: 'Format Innovation of The Buddhist Catechism (1881)',
    sourceAnchor: 'H.S. Olcott, The Buddhist Catechism (1881)',
    stem: 'Beyond its specific answers, why does historian Stephen Prothero describe Olcott’s 1881 *Buddhist Catechism* as a "Creolized" Protestant innovation?',
    options: [
      'Because it was written exclusively in ecclesiastical Latin for Kandyan aristocrats',
      'Because compressing fluid narrative, ritual, and Abhidhamma traditions into numbered Q&A doctrinal propositions adopted the pedagogical technology of Protestant Christian catechisms',
      'Because it instructed Sinhala schoolchildren to pray to Blavatsky’s Tibetan Mahatmas during Vesak',
      'Because it eliminated karma and rebirth from its text completely',
    ],
    correctIndex: 1,
    correctExplanation:
      'Prothero (*The White Buddhist*, 1996) highlights how the catechism form itself—standardized Q&A propositions testable in classroom exams—was borrowed directly from Christian missionary primers to unify and modernize Buddhist schooling.',
    teachingTakeaway:
      'Medium shapes religion: turning Dharma into numbered Q&A bullets transformed how modern Buddhists conceptualized "doctrine."',
    distractorAnalysis: {
      0: {
        trapName: 'Language Fabrication',
        whyTempting: 'Latin was a Christian scholastic language.',
        refutation: 'Olcott’s Catechism appeared in English and Sinhala simultaneously (and was translated into over 20 languages).',
      },
      2: {
        trapName: 'Occult Exaggeration',
        whyTempting: 'Blavatsky certainly talked about Tibetan Mahatmas.',
        refutation: 'Hikkaduwe Sri Sumangala carefully vetted the Catechism’s Theravāda orthodoxy before granting his imprimatur.',
      },
      3: {
        trapName: 'Secular Retrojection',
        whyTempting: 'Some 21st-century secular Buddhists drop literal rebirth.',
        refutation: 'Olcott’s Catechism explicitly affirmed karma and rebirth.',
      },
    },
  },
  {
    id: 'bmr-q-069',
    number: 69,
    tier: 'Intermediate',
    subfield: 'olcott-theosophical-universalism',
    topic: 'Hikkaduwe Sri Sumangala & Olcott’s Rift',
    sourceAnchor: 'Hikkaduwe Sri Sumangala Thera, Vidyodaya Pirivena records; Stephen Prothero, The White Buddhist (1996)',
    stem: 'What eventually strained the close partnership between Ven. Hikkaduwe Sri Sumangala and Colonel Olcott in the 1890s–1900s?',
    options: [
      'Sumangala’s conversion to Wesleyan Methodism',
      'Sumangala’s rejection of Blavatsky/Olcott’s Theosophical syncretism (claiming all religions share one esoteric core) and Olcott’s skepticism toward the Kandy Tooth Relic',
      'Olcott’s refusal to support Buddhist schools in Colombo',
      'Sumangala’s attempt to merge Vidyodaya Pirivena with Japanese Pure Land temples',
    ],
    correctIndex: 1,
    correctExplanation:
      'Although Sumangala initially welcomed Olcott’s educational aid and certified the *Buddhist Catechism*, he grew alarmed by Theosophical claims of an underlying esoteric super-religion and broke sharply when Olcott dismissed the Kandy Tooth Relic as mere animal bone in *Old Diary Leaves*.',
    teachingTakeaway:
      'Sinhala scholar-monks used Theosophy strategically—and drew firm orthodox lines whenever Theosophical universalism threatened Theravāda particularity.',
    distractorAnalysis: {
      0: {
        trapName: 'Biographical Falsehood',
        whyTempting: 'Missionaries always hoped for elite conversions.',
        refutation: 'Sumangala remained a towering Theravāda scholar-monk and founder of Vidyodaya Pirivena until death (1911).',
      },
      2: {
        trapName: 'Record Inversion',
        whyTempting: 'Disputes often involved money.',
        refutation: 'Helping build Buddhist schools (like Ananda College) was Olcott’s proudest achievement in Ceylon.',
      },
      3: {
        trapName: 'Tradition Confusion',
        whyTempting: 'Olcott visited Japan in 1889.',
        refutation: 'Sumangala’s Vidyodaya Pirivena remained staunchly Pāli Theravāda.',
      },
    },
  },
  {
    id: 'bmr-q-070',
    number: 70,
    tier: 'Advanced',
    subfield: 'olcott-theosophical-universalism',
    topic: 'The 1885 Six-Colored Buddhist Flag',
    sourceAnchor: 'Colombo Committee Records (1885); H.S. Olcott, Old Diary Leaves',
    stem: 'What is the accurate historical relationship between the Colombo Committee and Colonel Olcott regarding the six-colored Buddhist Flag first hoisted in 1885?',
    options: [
      'Olcott painted the flag secretly in New York without consulting any Sri Lankan Buddhists',
      'The Colombo Committee (with Carolis Pujitha Gunawardena) conceived the six aura-color design for Vesak 1885, and Olcott suggested resizing its long streamer proportions into a standard rectangular flag',
      'T.W. Rhys Davids stitched the flag using colors derived from British Union Jack heraldry',
      'King Thibaw sent the flag from Mandalay just before British annexation',
    ],
    correctIndex: 1,
    correctExplanation:
      'The ten-member Colombo Committee (chaired by Ven. Hikkaduwe Sri Sumangala, with Carolis Pujitha Gunawardena credited with the concept) designed the six colors symbolizing the Buddha’s enlightenment aura; Olcott later advised standardizing its shape to match national flags for international durability.',
    teachingTakeaway:
      'Restoring Sinhala agency corrects the colonial cliché that Olcott single-handedly invented the Buddhist flag.',
    distractorAnalysis: {
      0: {
        trapName: 'Western Solo-Credit Myth',
        whyTempting: 'Many brief encyclopedias credit Olcott alone.',
        refutation: 'Primary Sinhala records confirm the Colombo Committee designed the six-color schema.',
      },
      2: {
        trapName: 'Heraldic Fabrication',
        whyTempting: 'Flags often borrow colonial colors.',
        refutation: 'The six colors come strictly from Pāli commentarial accounts of the Buddha’s *chabbaṇṇa-raṃsi* (six-hued radiance).',
      },
      3: {
        trapName: 'Burmese Royal Attribution',
        whyTempting: '1885 was also the year of Thibaw’s fall.',
        refutation: 'The flag originated in Colombo to mark Britain restoring Vesak as a public holiday in Ceylon.',
      },
    },
  },
  {
    id: 'bmr-q-071',
    number: 71,
    tier: 'Intermediate',
    subfield: 'olcott-theosophical-universalism',
    topic: 'Fourteen Fundamental Buddhistic Beliefs (1891)',
    sourceAnchor: 'H.S. Olcott, "Fundamental Buddhistic Beliefs" (1891)',
    stem: 'What was the historic ecumenical purpose of Olcott’s *Fourteen Fundamental Buddhistic Beliefs* (1891)?',
    options: [
      'To expel Japanese Mahāyāna sects from international Buddhist conferences',
      'To establish a minimalist shared doctrinal platform signed by Theravāda and Mahāyāna delegates across Sri Lanka, Burma, Chittagong, and Japan',
      'To canonize Helena Blavatsky’s *Secret Doctrine* inside the Pāli Canon',
      'To require all Buddhist laity to adopt vegetarianism and celibacy',
    ],
    correctIndex: 1,
    correctExplanation:
      'Adopted at Adyar in 1891 with signatures from Ceylon, Burma, Chittagong, and Japanese Mahāyāna leaders (who had hosted Olcott in 1889), the Fourteen Beliefs articulated a common rationalist core bridging Northern and Southern Buddhism.',
    teachingTakeaway:
      'Before 1891, Southern Theravādins and Northern Mahāyānists had virtually no shared creedal statement; Olcott engineered pan-Buddhist diplomacy.',
    distractorAnalysis: {
      0: {
        trapName: 'Sectarian Reversal',
        whyTempting: 'Some Theravādins did distrust Mahāyāna.',
        refutation: 'Olcott worked energetically to *include* Japanese Mahāyāna alongside Theravāda.',
      },
      2: {
        trapName: 'Blavatsky Overreach',
        whyTempting: 'Olcott was a Theosophist.',
        refutation: 'Asian signatories would never have endorsed Blavatsky’s esoteric text as Tipiṭaka.',
      },
      3: {
        trapName: 'Ascetic Interpolation',
        whyTempting: 'Dharmapala urged temperance.',
        refutation: 'The 14 Beliefs did not mandate universal lay celibacy or strict vegetarianism.',
      },
    },
  },
  {
    id: 'bmr-q-072',
    number: 72,
    tier: 'Expert',
    subfield: 'olcott-theosophical-universalism',
    topic: 'Hidden Theosophy Inside "Scientific Buddhism"',
    sourceAnchor: 'Stephen Prothero, The White Buddhist (1996); D.S. Lopez Jr., Buddhism and Science (2008)',
    stem: 'What hidden tension lurked inside Olcott’s portrayal of Buddhism as wholly compatible with "modern science"?',
    options: [
      'Olcott refused to allow Western scientists inside Theosophical lodges',
      'What Olcott called "science" in the 1880s included Mesmerism, spiritualist astral light, and occult ether-laws—used to rationalize Buddhist miracles and *iddhis* alongside Darwinian evolution',
      'Olcott secretly argued that Newton’s laws contradicted dependent origination',
      'Sinhala monastics forbade Olcott from mentioning astronomy or geology',
    ],
    correctIndex: 1,
    correctExplanation:
      'In the late 19th century, boundaries between Victorian physics, Mesmerism, and spiritualism were porous; Olcott defended the Buddha’s miraculous *iddhis* as mastery of "Mesmeric/magnetic laws," showing how "Buddhism and Science" always reflects the specific scientific-occult fashion of its era.',
    teachingTakeaway:
      'When reading 1880s claims that "Buddhism is scientific," ask *whose* 1880s science—often it meant Mesmeric ether rather than 21st-century neuroscience.',
    distractorAnalysis: {
      0: {
        trapName: 'Exclusion Error',
        whyTempting: 'Occultists clashed with materialists.',
        refutation: 'Theosophists actively courted scientists like Alfred Russel Wallace and William Crookes.',
      },
      2: {
        trapName: 'Logical Inversion',
        whyTempting: 'Modernists critique materialism.',
        refutation: 'Olcott argued natural law *validated* karma and dependent origination.',
      },
      3: {
        trapName: 'Monastic Censorship Myth',
        whyTempting: 'Cosmology debates existed (e.g., Mount Meru vs. globe).',
        refutation: 'Sumangala engaged modern geography/astronomy openly rather than banning Olcott.',
      },
    },
  },
  {
    id: 'bmr-q-073',
    number: 73,
    tier: 'Intermediate',
    subfield: 'olcott-theosophical-universalism',
    topic: 'Olcott’s 1889 Japan Mission',
    sourceAnchor: 'H.S. Olcott, Old Diary Leaves, Vol. IV; Judith Snodgrass, Presenting Japanese Buddhism to the West (2003)',
    stem: 'Why did Japanese Buddhist reformers invite Colonel Olcott to tour Japan in 1889?',
    options: [
      'To replace the Japanese emperor with a Sinhala Theravāda monarch',
      'To bolster domestic morale and international prestige for Japanese Buddhism after Meiji anti-Buddhist persecution (*haibutsu kishaku*) by showcasing Western validation of Dharma as modern and scientific',
      'To translate Japanese Pure Land liturgies into Pāli for exclusive use in Kyoto',
      'To oppose all Western education in Tokyo universities',
    ],
    correctIndex: 1,
    correctExplanation:
      'Reeling from early Meiji *haibutsu kishaku* (1868–1871) and Christian missionary prestige, Japanese Buddhist leaders welcomed Olcott on a triumphant lecture tour to prove to Japanese elites that enlightened Westerners respected Buddhism as a rational world religion.',
    teachingTakeaway:
      'Olcott’s 1889 Japan tour linked Sinhala and Meiji Buddhist modernizations into a single trans-Asian anti-missionary network.',
    distractorAnalysis: {
      0: {
        trapName: 'Political Fabrication',
        whyTempting: 'Asian solidarity existed.',
        refutation: 'Japanese Buddhists were intensely patriotic Meiji subjects.',
      },
      2: {
        trapName: 'Liturgical Absurdity',
        whyTempting: 'Japan did send scholars to Ceylon/India to study Pāli and Sanskrit.',
        refutation: 'Nobody proposed replacing Japanese Pure Land services with Pāli liturgy.',
      },
      3: {
        trapName: 'Cultural Inversion',
        whyTempting: 'Anti-Western currents existed.',
        refutation: 'Japanese Buddhist modernizers (like Inoue Enryō) were embracing Western philosophy and universities.',
      },
    },
  },
  {
    id: 'bmr-q-074',
    number: 74,
    tier: 'Basic',
    subfield: 'olcott-theosophical-universalism',
    topic: 'Buddhist Theosophical Society Schools',
    sourceAnchor: 'Buddhist Theosophical Society (est. Colombo, 1880); Ananda College history',
    stem: 'What was the single most concrete domestic institution built by the Buddhist Theosophical Society in colonial Sri Lanka?',
    options: [
      'A monastic army defending Kandy from British troops',
      'Hundreds of modern Buddhist primary and secondary schools (such as Ananda College) breaking the Christian missionary monopoly on English-medium education',
      'A centralized forest-monastery network enforcing strict *rūpa-jhāna* exams',
      'An island-wide prohibition against printing Sinhala newspapers',
    ],
    correctIndex: 1,
    correctExplanation:
      'Prior to 1880, ambitious Sinhala children had to attend Christian missionary schools to learn English and qualify for government jobs—where many faced conversion pressure. The BTS established hundreds of Buddhist schools (most famously Ananda College, 1886) with modern curricula and Buddhist instruction.',
    teachingTakeaway:
      'Education—not abstract occult philosophy—was the powerhouse that cemented Olcott’s legacy in Sri Lanka.',
    distractorAnalysis: {
      0: {
        trapName: 'Militarized Invention',
        whyTempting: 'Anti-colonial resistance sounds militant.',
        refutation: 'BTS resistance was strictly legal, educational, and print-based.',
      },
      2: {
        trapName: 'Burmese/Forest Confusion',
        whyTempting: 'Forest revivals arose later.',
        refutation: 'BTS built urban lay-run schools, not forest meditation hermitages.',
      },
      3: {
        trapName: 'Media Reversal',
        whyTempting: 'Colonial censorship occurred elsewhere.',
        refutation: 'BTS launched newspapers like *Sarasavi Sandaresa* to expand Sinhala Buddhist print.',
      },
    },
  },
  {
    id: 'bmr-q-075',
    number: 75,
    tier: 'Advanced',
    subfield: 'olcott-theosophical-universalism',
    topic: 'Olcott’s *Buddhist Catechism* on Karma and God',
    sourceAnchor: 'H.S. Olcott, The Buddhist Catechism (1881)',
    stem: 'How did Olcott’s *Buddhist Catechism* define Buddhism’s stance toward a personal Creator God in order to appeal to modern scientific rationalists?',
    options: [
      'As a form of polytheistic worship of Mount Meru *devas* superior to science',
      'As rejecting any personal anthropomorphic Creator who suspends natural law, framing karma instead as an inviolable cosmic law of cause and effect',
      'As teaching that the historical Buddha is the eternal Second Person of a cosmic Trinity',
      'As denying moral causality altogether in favor of pure chance',
    ],
    correctIndex: 1,
    correctExplanation:
      'In direct polemic against Christian missionary theology, Olcott’s Catechism stressed that Buddhism knows no capricious creator-deity granting arbitrary miracles or forgiveness, presenting *karma* as impartial natural causation consonant with scientific law.',
    teachingTakeaway:
      'Translating *karma* into "impersonal scientific law of cause and effect" was a signature modernist apologetic move.',
    distractorAnalysis: {
      0: {
        trapName: 'Cosmological Reversal',
        whyTempting: 'Traditional Theravāda affirms *devas* exist.',
        refutation: 'Olcott minimized *devas* and denied supreme Creator theology.',
      },
      2: {
        trapName: 'Theistic Syncretism Error',
        whyTempting: 'Some Theosophists used Logos language privately.',
        refutation: 'The *Buddhist Catechism* explicitly rejected divine incarnation/Trinity doctrines.',
      },
      3: {
        trapName: 'Ajīvika/Cārvāka Confusion',
        whyTempting: 'Rejection of God sometimes worries theists into assuming moral nihilism.',
        refutation: 'Olcott used strict moral karma precisely to show atheism did not mean amorality.',
      },
    },
  },
  {
    id: 'bmr-q-076',
    number: 76,
    tier: 'Intermediate',
    subfield: 'olcott-theosophical-universalism',
    topic: 'Vesak Public Holiday Reinstatement (1885)',
    sourceAnchor: 'Colombo Buddhist revival petitions (1884–1885)',
    stem: 'What civic victory in British Ceylon directly occasioned the first hoisting of the six-colored Buddhist Flag in 1885?',
    options: [
      'Sri Lanka gaining full political independence from Britain',
      'The British colonial governor reinstating Vesak (full moon of May) as an official public holiday alongside Christmas and Good Friday',
      'The ordination of Helena Blavatsky as head of the Siyam Nikāya',
      'The closure of all Christian churches in Kandy',
    ],
    correctIndex: 1,
    correctExplanation:
      'After intense petitions led by Sumangala, Olcott, and Sinhala laity (especially following the 1883 Kotahena anti-Buddhist riots), Governor Arthur Gordon declared Vesak Day a public holiday in 1885, celebrated by hoisting the new Buddhist Flag.',
    teachingTakeaway:
      'Public calendar recognition—winning Vesak parity with Christian holidays—was a key civic milestone of colonial Buddhist revival.',
    distractorAnalysis: {
      0: {
        trapName: 'Date Error',
        whyTempting: 'Nationalism was growing.',
        refutation: 'Sri Lanka gained independence in 1948, over sixty years later.',
      },
      2: {
        trapName: 'Absurd Fabrication',
        whyTempting: 'Blavatsky took *pañcasīla* in 1880.',
        refutation: 'Women could not even receive *bhikkhunī* ordination in the Siyam Nikāya then, let alone lead it.',
      },
      3: {
        trapName: 'Hyperbolic Reversal',
        whyTempting: 'Riots occurred at Kotahena in 1883.',
        refutation: 'No churches were closed by colonial mandate.',
      },
    },
  },
  {
    id: 'bmr-q-077',
    number: 77,
    tier: 'Expert',
    subfield: 'olcott-theosophical-universalism',
    topic: 'Theosophy’s Shift from Ceylon to Hindu Advaita',
    sourceAnchor: 'Stephen Prothero, The White Buddhist (1996); Mark Bevir, "Theosophy and Indian Nationalism"',
    stem: 'How did the Theosophical Society’s center of gravity shift after Annie Besant succeeded Blavatsky and Olcott moved headquarters to Adyar (Madras)?',
    options: [
      'Theosophy abandoned India entirely to build Theravāda monasteries in Rangoon',
      'Under Annie Besant, Theosophy pivoted strongly toward neo-Vedāntic Hinduism and Indian Home Rule, leading Dharmapala and Sinhala Buddhists to break away from Theosophical tutelage',
      'Olcott disavowed the *Buddhist Catechism* and endorsed Catholic scholasticism',
      'Theosophy became the official state branch of Burmese *vipassanā*',
    ],
    correctIndex: 1,
    correctExplanation:
      'Once headquartered at Adyar (1882) and increasingly shaped by Annie Besant’s Hindu-centric occultism (centering on a cosmic World Teacher / Krishnamurti and Vedānta), Theosophy diverged from Dharmapala’s uncompromising Buddhist identity, culminating in bitter breaks by 1905–1907.',
    teachingTakeaway:
      'Dharmapala outgrew Theosophy’s syncretic umbrella once it subordinated distinct Buddhist awakening to Hindu–esoteric universalism.',
    distractorAnalysis: {
      0: {
        trapName: 'Direction Reversal',
        whyTempting: 'Olcott did travel to Burma.',
        refutation: 'Adyar (Madras/Chennai) became the global headquarters pulling Theosophy toward Hindu-Advaita idioms.',
      },
      2: {
        trapName: 'Personal Fabrication',
        whyTempting: 'Olcott had late tensions with Dharmapala.',
        refutation: 'Olcott proudly maintained his Buddhist identity until his death in 1907.',
      },
      3: {
        trapName: 'Burmese Misattribution',
        whyTempting: 'Ledi Sayadaw interacted with Westerners occasionally.',
        refutation: 'Burmese *vipassanā* developed completely independently of Annie Besant’s Theosophy.',
      },
    },
  },
  {
    id: 'bmr-q-078',
    number: 78,
    tier: 'Intermediate',
    subfield: 'olcott-theosophical-universalism',
    topic: 'World Fellowship of Buddhists (1950)',
    sourceAnchor: 'World Fellowship of Buddhists Founding Congress (Colombo, 1950); G.P. Malalasekera',
    stem: 'Which 1950 post-colonial organization, founded in Colombo under Sri Lankan scholar G.P. Malalasekera, formally adopted the 1885 six-colored flag as the international emblem of all Buddhists?',
    options: [
      'The Pali Text Society',
      'The World Fellowship of Buddhists (WFB)',
      'The Wuchang Buddhist Institute',
      'The International Meditation Centre',
    ],
    correctIndex: 1,
    correctExplanation:
      'Bringing together delegates from 29 countries across Theravāda, Mahāyāna, and Vajrayāna lineages in Colombo in 1950, Malalasekera’s World Fellowship of Buddhists institutionalized Olcott’s ecumenical dream and adopted the six-colored flag globally.',
    teachingTakeaway:
      'The WFB (1950) marked the post-colonial maturation of pan-Buddhist diplomacy first sketched in Olcott’s 1891 Fourteen Beliefs.',
    distractorAnalysis: {
      0: {
        trapName: 'Academic Society Confusion',
        whyTempting: 'PTS was central to modern Pāli identity.',
        refutation: 'PTS (London, 1881) is a scholarly publishing society, not a global religious federation.',
      },
      2: {
        trapName: 'Chinese Seminary Confusion',
        whyTempting: 'Taixu also envisioned a World Buddhist Federation earlier.',
        refutation: 'Wuchang (1922) was Taixu’s Chinese seminary, though Taixu’s ecumenical vision anticipated the WFB.',
      },
      3: {
        trapName: 'Meditation Center Confusion',
        whyTempting: 'IMC (1952) also had "International" in its name.',
        refutation: 'U Ba Khin’s IMC in Rangoon was a meditation center, not a 29-nation diplomatic congress.',
      },
    },
  },
  {
    id: 'bmr-q-079',
    number: 79,
    tier: 'Advanced',
    subfield: 'olcott-theosophical-universalism',
    topic: 'Olcott on "The Buddha" vs. "Buddhism"',
    sourceAnchor: 'H.S. Olcott, The Buddhist Catechism (1881)',
    stem: 'How did Olcott’s *Buddhist Catechism* address traditional miracles and supernatural *devas* in the Pāli Canon?',
    options: [
      'It instructed followers to worship Indra and Brahmā daily before meditation',
      'It systematically distinguished "pure Buddhism" (ethical-rational Dharma of Gautama) from alleged popular Hindu/folk accretions and interpreted extraordinary powers as subtle natural psychic laws',
      'It omitted Siddhārtha Gautama’s historical life completely in favor of Vairocana',
      'It defended literal Mount Meru geography against European astronomy',
    ],
    correctIndex: 1,
    correctExplanation:
      'Olcott combined Victorian demythologization ("popular superstitions crept in later") with Theosophical occultism (recasting *iddhis* as mastery of natural psychic forces), letting modernizers keep scientific dignity without rejecting canonical wonder outright.',
    teachingTakeaway:
      'Notice the surgical filter: what fits Enlightenment reason is "pure Buddha"; what doesn’t is "folk accretion" or "hidden natural psychic law."',
    distractorAnalysis: {
      0: {
        trapName: 'Ritual Reversal',
        whyTempting: 'Traditional Sinhala temples include *devalayas*.',
        refutation: 'Olcott and Dharmapala actively discouraged *deva*-propitiation rituals.',
      },
      2: {
        trapName: 'Esoteric Mahāyāna Confusion',
        whyTempting: 'Shingon centers Vairocana.',
        refutation: 'The Catechism opens directly with the historical biography of Gautama.',
      },
      3: {
        trapName: 'Cosmological Defense Error',
        whyTempting: 'Some 19th-century Burmese monks initially defended Meru.',
        refutation: 'Olcott championed modern globe astronomy and discarded literal Mount Meru.',
      },
    },
  },
  {
    id: 'bmr-q-080',
    number: 80,
    tier: 'Basic',
    subfield: 'olcott-theosophical-universalism',
    topic: 'Pali vs. Mahāyāna in Olcott’s Universalism',
    sourceAnchor: 'H.S. Olcott, Old Diary Leaves & Buddhist Catechism',
    stem: 'What paradox characterized Olcott’s pan-Buddhist universalism when he mediated between Ceylon and Japan?',
    options: [
      'He demanded that Japanese Pure Land priests burn the *Lotus Sūtra*',
      'While championing global Buddhist unity, his own "universal" creed heavily privileged rationalized Theravāda categories and omitted Pure Land faith, bodhisattva devotion, and Tantric ritual',
      'He declared Tibetan Tantra to be the sole legitimate path for Sinhala villagers',
      'He prohibited Sinhala monastics from reading Pāli texts',
    ],
    correctIndex: 1,
    correctExplanation:
      'Like many 19th-century modernizers, Olcott mistook an Enlightenment-pruned, Theravāda-leaning rationalism for the "universal essence" shared by all sects—forcing Japanese Mahāyāna delegates to translate devotional and metaphysical traditions into his stripped-down template.',
    teachingTakeaway:
      '"Universalism" in colonial modernism rarely stayed neutral; it usually universalized one pruned rationalist dialect.',
    distractorAnalysis: {
      0: {
        trapName: 'Hostility Fabrication',
        whyTempting: 'Theravāda purists dismissed Mahāyāna.',
        refutation: 'Olcott respected Japan deeply and never demanded burning Mahāyāna sūtras.',
      },
      2: {
        trapName: 'Tradition Inversion',
        whyTempting: 'Blavatsky praised mystical Tibet.',
        refutation: 'Olcott’s Ceylonese public work was firmly rationalist-Theravāda.',
      },
      3: {
        trapName: 'Absurd Prohibition',
        whyTempting: 'He published English/Sinhala primers.',
        refutation: 'Olcott promoted Pāli scholarship alongside vernacular schooling.',
      },
    },
  },
  {
    id: 'bmr-q-081',
    number: 81,
    tier: 'Basic',
    subfield: 'dharmapala-protestant-buddhism',
    topic: 'Origin of Anagārika Dharmapala',
    sourceAnchor: 'Ananda Guruge, Return to Righteousness (1965)',
    stem: 'What early childhood experience deeply shaped Don David Hewavitarne’s lifelong fierce opposition to Christian missionary dominance in Sri Lanka?',
    options: [
      'Growing up in a Buddhist household while forced to attend Christian missionary schools (St. Benedict’s, St. Thomas’s) where teachers ridiculed Buddhism and pressured conversions',
      'Being deported to Rangoon by King Thibaw as a child',
      'Studying under Master Taixu at the Wuchang Buddhist Institute',
      'Serving as a British Anglican deacon before converting at age fifty',
    ],
    correctIndex: 0,
    correctExplanation:
      'Born into a pious Colombo merchant family, young Hewavitarne attended Catholic and Anglican schools because no Buddhist English-medium schools existed yet—enduring daily disparagement of Buddhism while simultaneously mastering the Bible and English polemic.',
    teachingTakeaway:
      'Dharmapala learned Christian scripture and Victorian moral rhetoric inside the very missionary classrooms he later fought.',
    distractorAnalysis: {
      1: {
        trapName: 'Geographical Confusion',
        whyTempting: 'Dharmapala later visited Burma.',
        refutation: 'He was born in Colombo (1864), not deported from Burma.',
      },
      2: {
        trapName: 'Chronological Impossible',
        whyTempting: 'Dharmapala did correspond with Chinese reformers later.',
        refutation: 'Dharmapala was 26 years older than Taixu (1864 vs. 1890).',
      },
      3: {
        trapName: 'Biographical Fabrication',
        whyTempting: 'He knew the Christian Bible inside out.',
        refutation: 'He never became an Anglican deacon and committed to Buddhist celibacy in his early twenties.',
      },
    },
  },
  {
    id: 'bmr-q-082',
    number: 82,
    tier: 'Intermediate',
    subfield: 'dharmapala-protestant-buddhism',
    topic: 'The Title "Anagārika"',
    sourceAnchor: 'Richard Gombrich & Gananath Obeyesekere, Buddhism Transformed (1988)',
    stem: 'How did Dharmapala’s adoption of the title *Anagārika* ("Homeless One") innovate on classical Theravāda social roles?',
    options: [
      'It revived an ancient Sri Lankan royal warrior caste title',
      'It invented a permanent, celibate, robe-wearing lay-activist status between householder and *bhikkhu*, bypassing Vinaya bans on handling money and political organizing',
      'It abolished the *bhikkhunī* ordination lineage permanently',
      'It required married couples to live inside forest caves',
    ],
    correctIndex: 1,
    correctExplanation:
      'In canonical Pāli, *anāgārika* meant a monk who had gone forth into homelessness. Dharmapala ingeniously turned it into a liminal modern vocation: observing Eight Precepts and lifelong celibacy while remaining legally a layman free to manage funds, publish journals, and travel globally.',
    teachingTakeaway:
      'The *Anagārika* status is the living sociological emblem of Protestant Buddhism’s lay-monastic boundary shift.',
    distractorAnalysis: {
      0: {
        trapName: 'Caste Fabrication',
        whyTempting: 'Dharmapala later used "Aryan" heritage rhetoric.',
        refutation: '*Anagārika* is a Pāli renunciant term, not a military caste.',
      },
      2: {
        trapName: 'Vinaya Error',
        whyTempting: 'Women’s status changed in modern revival.',
        refutation: 'The Theravāda *bhikkhunī* lineage had already vanished in Sri Lanka centuries earlier (c. 11th c.).',
      },
      3: {
        trapName: 'Inversion of Celibacy',
        whyTempting: 'Forest hermitages existed.',
        refutation: 'Dharmapala’s *anāgārika* vow explicitly required strict celibacy, not married forest life.',
      },
    },
  },
  {
    id: 'bmr-q-083',
    number: 83,
    tier: 'Basic',
    subfield: 'dharmapala-protestant-buddhism',
    topic: 'Founding of the Maha Bodhi Society (1891)',
    sourceAnchor: 'Maha Bodhi Society Founding Minutes (Colombo, May 31, 1891)',
    stem: 'What immediate crisis prompted Anagārika Dharmapala to found the Maha Bodhi Society in May 1891?',
    options: [
      'The 1885 overthrow of King Thibaw in Burma',
      'Seeing the Mahābodhi Temple at Bodh Gaya under the private control of a Śaiva Hindu *mahant* and neglected as a Buddhist pilgrimage site during his January 1891 visit',
      'A ban on printing Pāli texts in London by the British Parliament',
      'Master Taixu’s request to build a Chinese temple in Colombo',
    ],
    correctIndex: 1,
    correctExplanation:
      'Moved by Edwin Arnold’s *Daily Telegraph* dispatches, Dharmapala visited Bodh Gaya in January 1891 and vowed at the Vajrāsana beneath the Bodhi Tree to restore Buddhist stewardship—founding the Maha Bodhi Society in Colombo four months later.',
    teachingTakeaway:
      'Reclaiming Bodh Gaya transformed a local Indian temple dispute into a global pan-Buddhist solidarity campaign.',
    distractorAnalysis: {
      0: {
        trapName: 'Burma-India Conflation',
        whyTempting: 'Burmese kings had actually repaired Bodh Gaya earlier (1870s).',
        refutation: 'The immediate catalyst for the May 1891 Maha Bodhi Society was Dharmapala’s personal shock at Bodh Gaya in Jan 1891.',
      },
      2: {
        trapName: 'Legal Fabrication',
        whyTempting: 'Colonial tensions existed.',
        refutation: 'Britain never banned printing Pāli texts in London.',
      },
      3: {
        trapName: 'Chronological Impossible',
        whyTempting: 'International Buddhist ties later grew.',
        refutation: 'Taixu was one year old in 1891.',
      },
    },
  },
  {
    id: 'bmr-q-084',
    number: 84,
    tier: 'Intermediate',
    subfield: 'dharmapala-protestant-buddhism',
    topic: 'Dharmapala at the 1893 World’s Parliament of Religions',
    sourceAnchor: 'Anagārika Dharmapala, "The World’s Debt to Buddha" (Chicago, 1893)',
    stem: 'Which rhetorical themes did Anagārika Dharmapala emphasize in his celebrated 1893 Chicago address "The World’s Debt to Buddha"?',
    options: [
      'Superiority of Sinhala caste hierarchy and ritual propitiation of planetary spirits',
      'Buddhism’s harmony with modern science and evolution, universal compassion, temperance, lay self-reliance, and freedom from priestly dogma',
      'Mandatory Tantric initiation and worship of celestial Bodhisattvas',
      'Total rejection of the Pāli Nikāyas in favor of Blavatsky’s *Isis Unveiled*',
    ],
    correctIndex: 1,
    correctExplanation:
      'Speaking alongside Swami Vivekananda and Zen master Soyen Shaku in Chicago, Dharmapala wowed Western liberals by portraying the Buddha as a compassionate, rational pioneer of evolutionary causation, moral purity, and universal brotherhood.',
    teachingTakeaway:
      'Chicago 1893 proved Asian modernizers could step onto Western stages and frame Dharma in fluent Enlightenment-liberal prose.',
    distractorAnalysis: {
      0: {
        trapName: 'Domestic vs. Global Confusion',
        whyTempting: 'Traditional caste and *deva* customs existed in Sri Lanka.',
        refutation: 'Dharmapala aggressively condemned spirit cults and caste discrimination in Chicago.',
      },
      2: {
        trapName: 'Sectarian Mismatch',
        whyTempting: 'Tantric traditions also entered the West later.',
        refutation: 'Dharmapala represented modernist Theravāda and avoided Tantra.',
      },
      3: {
        trapName: 'Theosophical Conflation',
        whyTempting: 'Dharmapala had early Theosophical ties.',
        refutation: 'By 1893 he spoke explicitly as a Theravāda Buddhist championing Pāli scriptures, not Blavatsky’s *Isis Unveiled*.',
      },
    },
  },
  {
    id: 'bmr-q-085',
    number: 85,
    tier: 'Advanced',
    subfield: 'dharmapala-protestant-buddhism',
    topic: 'C.T. Strauss & Paul Carus in 1893',
    sourceAnchor: 'Charles T. Strauss conversion (Chicago, Sept 1893); Paul Carus, The Gospel of Buddha (1894)',
    stem: 'What immediate American impact followed Dharmapala’s and Soyen Shaku’s appearances at the 1893 Chicago Parliament?',
    options: [
      'C.T. Strauss took *pañcasīla* from Dharmapala as the first public American Buddhist convert on U.S. soil, and publisher Paul Carus forged enduring ties producing *The Gospel of Buddha* and sponsoring D.T. Suzuki',
      'The U.S. Congress enacted Pāli as an optional federal court language',
      'Mahāsī Sayadaw opened a 10-day noting center in downtown Chicago',
      'Dharmapala abandoned Buddhism after debating Christian delegates',
    ],
    correctIndex: 0,
    correctExplanation:
      'New York businessman Charles T. Strauss took the Five Precepts from Dharmapala immediately after the Parliament (Sept 26, 1893), while Chicago editor Paul Carus (*Open Court*) befriended both Dharmapala and Soyen Shaku—leading directly to Carus’s *The Gospel of Buddha* (1894) and D.T. Suzuki’s 1897 arrival in LaSalle, Illinois.',
    teachingTakeaway:
      'Chicago 1893 wasn’t just a lecture: it catalyzed both American Theravāda conversion (Strauss) and American Zen transmission (Carus → Suzuki).',
    distractorAnalysis: {
      1: {
        trapName: 'Absurd Legal Claim',
        whyTempting: 'Chicago gave Buddhism sudden visibility.',
        refutation: 'No linguistic legislation was ever proposed.',
      },
      2: {
        trapName: 'Anachronism',
        whyTempting: 'Burmese centers reached America later.',
        refutation: 'Mahāsī Sayadaw wasn’t even born until 1904.',
      },
      3: {
        trapName: 'Biographical Reversal',
        whyTempting: 'Missionaries tried to convert attendees.',
        refutation: 'Chicago made Dharmapala a lifelong global Buddhist missionary.',
      },
    },
  },
  {
    id: 'bmr-q-086',
    number: 86,
    tier: 'Intermediate',
    subfield: 'dharmapala-protestant-buddhism',
    topic: 'Gombrich & Obeyesekere’s "Protestant Buddhism" Criteria',
    sourceAnchor: 'Richard Gombrich & Gananath Obeyesekere, Buddhism Transformed (1988)',
    stem: 'Which combination of features best defines "Protestant Buddhism" as analyzed by Richard Gombrich and Gananath Obeyesekere?',
    options: [
      'Monastic supremacy over illiterate peasants, Latin liturgy, and reverence for village exorcism priests',
      'Anti-Christian protest paired with Protestant-like laicization, direct lay access to scripture and meditation, anti-ritualism, and Victorian bourgeois moralism',
      'Abandoning *nirvāṇa* in favor of worship of Hindu Viṣṇu as Buddha’s creator',
      'Replacing the Pāli Canon with Martin Luther’s 95 Theses',
    ],
    correctIndex: 1,
    correctExplanation:
      'Gombrich and Obeyesekere identify Protestant Buddhism by its structural shift of religious agency from monastic ritual mediators to morally disciplined, scripturally literate lay individuals protesting missionary hegemony while mirroring Protestant forms.',
    teachingTakeaway:
      'Protestant Buddhism = Anti-Christian *content* + Protestant-reformation *sociological form* (priesthood of all lay believers).',
    distractorAnalysis: {
      0: {
        trapName: 'Premodern Traditionalism',
        whyTempting: 'Describes older hierarchical structures (minus Latin).',
        refutation: 'Protestant Buddhism actively *dismantled* village ritualism and monastic monopoly.',
      },
      2: {
        trapName: 'Hindu Assimilation Error',
        whyTempting: 'Some Hindu nationalists viewed Buddha as Viṣṇu’s avatāra.',
        refutation: 'Dharmapala fiercely *rejected* Hindu absorption of the Buddha at Bodh Gaya.',
      },
      3: {
        trapName: 'Hyper-Literal Misreading',
        whyTempting: 'Takes "Protestant" literally as Lutheran theology.',
        refutation: 'It is a sociological analogy, not adoption of Christian doctrine.',
      },
    },
  },
  {
    id: 'bmr-q-087',
    number: 87,
    tier: 'Intermediate',
    subfield: 'dharmapala-protestant-buddhism',
    topic: 'Dharmapala’s *Gihi Vinaya* (1898)',
    sourceAnchor: 'Anagārika Dharmapala, Gihi Vinaya (1898); Gananath Obeyesekere (1972)',
    stem: 'Why do sociologists compare Dharmapala’s 1898 lay manual *Gihi Vinaya* to Max Weber’s "Protestant Ethic" and this-worldly asceticism?',
    options: [
      'Because it advised Sinhala farmers to abandon all commercial work and move into forest caves',
      'Because it codified over 200 rules of table manners, hygiene, punctuality, thrift, sobriety, and domestic order, turning bourgeois self-discipline into a Buddhist spiritual duty',
      'Because it advocated Calvinist predestination as the true meaning of *kamma*',
      'Because it promoted lavish village alcohol festivals to build Sinhala solidarity',
    ],
    correctIndex: 1,
    correctExplanation:
      '*Gihi Vinaya* fused Pāli householder ethics (*Sigālovāda Sutta*) with Victorian domestic etiquette, urging Sinhala Buddhists to work diligently, keep spotless homes, abstain from alcohol and beef, and embody sober, disciplined citizenship.',
    teachingTakeaway:
      'Dharmapala countered colonial caricatures of "lazy natives" by making bourgeois punctuality and hygiene part of lay *sīla*.',
    distractorAnalysis: {
      0: {
        trapName: 'World-Flight Confusion',
        whyTempting: 'Classical asceticism leaves the world.',
        refutation: '*This-worldly* asceticism operates *inside* commerce, office work, and family life.',
      },
      2: {
        trapName: 'Doctrinal Mismatch',
        whyTempting: 'Weber studied Calvinism.',
        refutation: 'Dharmapala championed moral agency and effort (*vīriya*), the exact opposite of predestination.',
      },
      3: {
        trapName: 'Temperance Reversal',
        whyTempting: 'Popular festivals existed.',
        refutation: 'Dharmapala led fierce temperance campaigns against British liquor revenues.',
      },
    },
  },
  {
    id: 'bmr-q-088',
    number: 88,
    tier: 'Expert',
    subfield: 'dharmapala-protestant-buddhism',
    topic: 'H.L. Seneviratne on Dharmapala’s Dual Legacy',
    sourceAnchor: 'H.L. Seneviratne, The Work of Kings (1999)',
    stem: 'How does anthropologist H.L. Seneviratne (*The Work of Kings*, 1999) assess the long-term political legacy of Anagārika Dharmapala’s Sinhala revivalism?',
    options: [
      'He argues Dharmapala successfully depoliticized the Sinhala sangha permanently',
      'He traces how Dharmapala’s rural-uplift ideal (*Vidyodaya* pragmatic reform) split from his militant *Sinhala Bauddhaya* ethno-nationalist rhetoric—with Vidyālankāra political monks later weaponizing the latter for exclusionary Sinhala majoritarianism',
      'He concludes Dharmapala was secretly an agent of the British Colonial Office',
      'He claims Dharmapala opposed any involvement of monks in education or social work',
    ],
    correctIndex: 1,
    correctExplanation:
      'Seneviratne distinguishes two strands inherited from Dharmapala: pragmatic moral-economic uplift (exemplified by Vidyodaya) versus romanticized Sinhala-Aryan *Dhammadīpa* ethno-nationalism (politicized at Vidyālankāra), arguing that the latter fostered postcolonial Sinhala-Tamil polarization.',
    teachingTakeaway:
      'Modernist revivals carry ambivalent political seeds: anti-colonial liberation rhetoric can harden into postcolonial majoritarian exclusion.',
    distractorAnalysis: {
      0: {
        trapName: 'Opposite Historical Outcome',
        whyTempting: 'Some monks did want pure meditation.',
        refutation: '20th-century Sri Lankan monks became famously *politicized* (e.g., 1956 elections).',
      },
      2: {
        trapName: 'Absurd Conspiracy',
        whyTempting: 'He wrote in English.',
        refutation: 'British intelligence actually kept Dharmapala under surveillance and restricted his travel during WWI (1915 riots).',
      },
      3: {
        trapName: 'Role Inversion',
        whyTempting: 'He critiqued "lazy" ritual monks.',
        refutation: 'Dharmapala explicitly demanded monks become active educators and social-moral guides.',
      },
    },
  },
  {
    id: 'bmr-q-089',
    number: 89,
    tier: 'Advanced',
    subfield: 'dharmapala-protestant-buddhism',
    topic: '1915 Anti-Muslim Riots & British Internment of Dharmapala',
    sourceAnchor: '1915 Ceylon Riots Colonial Archive; Alan Trevithick (2006)',
    stem: 'What happened to Anagārika Dharmapala under British martial law in 1915–1916 following riots in colonial Ceylon?',
    options: [
      'Britain awarded him a knighthood for calming Colombo crowds',
      'Suspecting his anti-colonial *Sinhala Bauddhaya* journalism of inciting unrest, British authorities banned his newspaper, detained him in Calcutta, and imprisoned his brother Edmund Hewavitarne',
      'He fled permanently to Tokyo to become a Shingon priest',
      'He abandoned the Maha Bodhi Society and joined the Śaiva *mahant* at Bodh Gaya',
    ],
    correctIndex: 1,
    correctExplanation:
      'During the 1915 Sinhala–Muslim riots (catalyzed by Kandy procession disputes and wartime anxieties), British martial law swept up Sinhala leaders: *Sinhala Bauddhaya* was suppressed, Dharmapala was interned under surveillance in Calcutta, and his brother Edmund died in colonial custody.',
    teachingTakeaway:
      'Colonial Britain viewed Dharmapala’s vernacular nationalism not as harmless "Victorian spirituality," but as dangerous anti-imperial sedition.',
    distractorAnalysis: {
      0: {
        trapName: 'Reward Reversal',
        whyTempting: 'British Orientalists had earlier praised Buddhism.',
        refutation: 'British martial law treated Dharmapala as a subversive agitator.',
      },
      2: {
        trapName: 'Japanese Exile Myth',
        whyTempting: 'He visited Japan four times.',
        refutation: 'He was restricted to Calcutta during the war years, not exiled to Tokyo.',
      },
      3: {
        trapName: 'Betrayal Fabrication',
        whyTempting: 'Bodh Gaya dragged on for decades.',
        refutation: 'Dharmapala fought tirelessly for Bodh Gaya until his death at Sārnāth in 1933.',
      },
    },
  },
  {
    id: 'bmr-q-090',
    number: 90,
    tier: 'Intermediate',
    subfield: 'dharmapala-protestant-buddhism',
    topic: 'Bodh Gaya Temple Act (1949)',
    sourceAnchor: 'Bodh Gaya Temple Act (Bihar Government, 1949)',
    stem: 'How was Dharmapala’s 1891 campaign to reclaim the Mahābodhi Temple at Bodh Gaya finally resolved legally after Indian independence?',
    options: [
      'Complete exclusive ownership was handed solely to the Sinhala Siyam Nikāya',
      'The 1949 Bodh Gaya Temple Act established a joint management committee comprising four Buddhists and four Hindus (chaired ex officio by the Gaya District Magistrate)',
      'The Indian Supreme Court demolished the temple as a medieval Hindu shrine',
      'Full ownership passed to the Pali Text Society in London',
    ],
    correctIndex: 1,
    correctExplanation:
      'Sixteen years after Dharmapala’s death (1933), the Bihar legislature passed the 1949 Bodh Gaya Temple Act removing sole control from the Śaiva *mahant* and creating an eight-member joint committee (4 Buddhists, 4 Hindus) under the Gaya District Magistrate—a compromise still debated by Indian Buddhists today.',
    teachingTakeaway:
      'Bodh Gaya’s 1949 joint-committee compromise secured Buddhist worship rights without giving Buddhists majority institutional control.',
    distractorAnalysis: {
      0: {
        trapName: 'Exclusive Victory Overstatement',
        whyTempting: 'Dharmapala certainly demanded sole Buddhist control.',
        refutation: 'The 1949 Act instituted shared Hindu–Buddhist governance rather than sole Buddhist control.',
      },
      2: {
        trapName: 'Destruction Fabrication',
        whyTempting: 'Temple disputes in India can be tense.',
        refutation: 'Independent India protected Mahābodhi as a premier heritage shrine (later UNESCO World Heritage).',
      },
      3: {
        trapName: 'Jurisdictional Error',
        whyTempting: 'Arnold and PTS supported Bodh Gaya.',
        refutation: 'A London scholarly publishing society never held legal title to Indian temples.',
      },
    },
  },
  {
    id: 'bmr-q-091',
    number: 91,
    tier: 'Advanced',
    subfield: 'dharmapala-protestant-buddhism',
    topic: 'Critiques of "Protestant Buddhism" Term',
    sourceAnchor: 'Anne Blackburn, Locations of Buddhism (2010); John Clifford Holt',
    stem: 'What scholarly nuance have historians like Anne Blackburn (*Locations of Buddhism*, 2010) added to Gombrich and Obeyesekere’s "Protestant Buddhism" thesis?',
    options: [
      'They proved Dharmapala never read English or met any Protestant missionaries',
      'They cautioned that overusing "Protestant Buddhism" can exaggerate Western Christian influence while overlooking continuous 18th–19th-century pre-colonial Sinhala–Burmese monastic reforms and internal *pirivena* networks',
      'They argued Sri Lankan Buddhists actually converted to Calvinism in 1885',
      'They showed that Hikkaduwe Sri Sumangala invented the 10-day Goenka body-scan',
    ],
    correctIndex: 1,
    correctExplanation:
      'Blackburn documents how Sinhala *pirivena* scholarship, Kandy/maritime monastic rivalries, and Burma–Sri Lanka *nikāya* exchanges (Amarapura, Rāmañña) operated with deep indigenous continuity—warning scholars not to reduce all 19th-century Asian change to passive mimicry of Protestantism.',
    teachingTakeaway:
      'Best scholarly synthesis: recognize *both* Protestant missionary provocation (Gombrich–Obeyesekere) *and* resilient indigenous Theravāda reform traditions (Blackburn).',
    distractorAnalysis: {
      0: {
        trapName: 'Biographical Falsehood',
        whyTempting: 'Corrects Eurocentrism too far.',
        refutation: 'Dharmapala’s missionary schooling and fluent English are undisputed facts.',
      },
      2: {
        trapName: 'Literalist Misreading',
        whyTempting: 'Plays on the word "Protestant."',
        refutation: 'No scholar claims Sri Lankans adopted Calvinist theology.',
      },
      3: {
        trapName: 'Lineage Confusion',
        whyTempting: 'Sumangala interacted with Burma.',
        refutation: 'Goenka’s body-scan descends from Ledi–Saya Thetgyi–U Ba Khin in Burma.',
      },
    },
  },
  {
    id: 'bmr-q-092',
    number: 92,
    tier: 'Basic',
    subfield: 'dharmapala-protestant-buddhism',
    topic: 'YMBA and Buddhist Sunday Schools',
    sourceAnchor: 'Young Men’s Buddhist Association (Colombo, 1898); Sir Baron Jayatilaka',
    stem: 'Which pair of urban Sri Lankan institutions formed in the 1890s–1900s most visibly demonstrated Protestant institutional mirroring?',
    options: [
      'Forest *dhutaṅga* caves and Tantric *abhiṣeka* mandalas',
      'Buddhist Sunday Dhamma Schools (*Daham Pāsäl*) and the Young Men’s Buddhist Association (YMBA)',
      'Royal *asvamedha* horse sacrifices and hereditary *pirit* guilds',
      'Pure Land *nianfo* halls and Tibetan *geshe* debate courtyards',
    ],
    correctIndex: 1,
    correctExplanation:
      'Directly modeled on Christian Sunday schools and the YMCA, Buddhist Sunday Schools (teaching standardized *Buddhist Catechism* and moral precepts to children) and the YMBA (founded 1898, led by Sir D.B. Jayatilaka) institutionalized urban lay Buddhism.',
    teachingTakeaway:
      'If a Buddhist group adopts the exact acronym-template of the YMCA, you are witnessing Protestant Buddhism in institutional ink.',
    distractorAnalysis: {
      0: {
        trapName: 'Traditional/Tantric Mismatch',
        whyTempting: 'Forest monks also revived later.',
        refutation: 'Forest *dhutaṅga* was ascetic withdrawal, not Protestant institutional mimicry.',
      },
      2: {
        trapName: 'Vedic Anachronism',
        whyTempting: 'Sound traditional.',
        refutation: 'Horse sacrifices were ancient Vedic rituals condemned by the Buddha.',
      },
      3: {
        trapName: 'Regional Mismatch',
        whyTempting: 'Important elsewhere in Asia.',
        refutation: 'Chinese *nianfo* and Tibetan *geshe* debates are not Sinhala YMBA forms.',
      },
    },
  },
  {
    id: 'bmr-q-093',
    number: 93,
    tier: 'Intermediate',
    subfield: 'dharmapala-protestant-buddhism',
    topic: 'Dharmapala’s Anti-Ritual Critique of Village *Deva* Cults',
    sourceAnchor: 'Gananath Obeyesekere, "Personal Identity and Cultural Crisis" (1972); Gombrich (1988)',
    stem: 'How did Protestant Buddhism’s urban lay reformers view traditional Sri Lankan village rituals invoking protective deities (*devas* like Kataragama or Viṣṇu) and *bali* healing?',
    options: [
      'As the highest esoteric core of the Pāli *Abhidhamma*',
      'As embarrassing "Hindu/folk superstition" contaminating rational textual Buddhism—even as later urban stress ironically sparked a revival of ecstatic *kavaḍi* and Kataragama shrines',
      'As practices personally prescribed by Colonel Olcott in 1881',
      'As valid replacements for the Four Noble Truths',
    ],
    correctIndex: 1,
    correctExplanation:
      'Urban Protestant Buddhists scorned village *deva* propitiation and spirit exorcisms as non-Buddhist superstition; yet Gombrich and Obeyesekere famously showed that post-independence urban anxieties simultaneously produced a parallel surge in ecstatic *bhakti*-style Kataragama/Kālī worship.',
    teachingTakeaway:
      'Modernization in Sri Lanka didn’t simply erase folk religion—it split into sober Protestant Buddhism alongside ecstatic urban shrine revival.',
    distractorAnalysis: {
      0: {
        trapName: 'Doctrinal Reversal',
        whyTempting: 'Abhidhamma discusses *deva* realms.',
        refutation: 'Reformers despised *deva*-placating magic as anti-Abhidhamma superstition.',
      },
      2: {
        trapName: 'Olcott Fabrication',
        whyTempting: 'Olcott occasionally used Mesmeric healing.',
        refutation: 'Olcott’s Catechism discouraged worshipping deities for worldly favors.',
      },
      3: {
        trapName: 'Theological Absurdity',
        whyTempting: 'Villagers did seek worldly help from *devas*.',
        refutation: 'Even traditional villagers kept *devas* strictly subordinate to Buddha and *nibbāna*, never replacing the Four Noble Truths.',
      },
    },
  },
  {
    id: 'bmr-q-094',
    number: 94,
    tier: 'Expert',
    subfield: 'dharmapala-protestant-buddhism',
    topic: 'Dharmapala’s Final Ordination (1933)',
    sourceAnchor: 'Maha Bodhi Journal (1933); Sārnāth Mūlagandhakuṭī Vihāra archive',
    stem: 'Where and under what monastic name did Anagārika Dharmapala finally receive full *upasampadā* (*bhikkhu*) ordination shortly before his death in 1933?',
    options: [
      'At Lumbinī under the name Ven. Nāgārjuna Thera',
      'At Sārnāth (near the Mūlagandhakuṭī Vihāra he built) as Ven. Siri Devamitta Dhammapāla',
      'In Rangoon under Ledi Sayadaw as Ven. U Sobhana',
      'In Wuhan under Master Taixu as Ven. Yinshun',
    ],
    correctIndex: 1,
    correctExplanation:
      'Having built the Mūlagandhakuṭī Vihāra at Sārnāth (opened 1931), Dharmapala received novice and higher *bhikkhu* ordination there in 1931–1933 as Ven. Siri Devamitta Dhammapāla shortly before passing away at Sārnāth in April 1933.',
    teachingTakeaway:
      'Even the pioneer of anti-clerical lay empowerment sought traditional *bhikkhu* ordination at Sārnāth at the close of his life.',
    distractorAnalysis: {
      0: {
        trapName: 'Name & Place Swap',
        whyTempting: 'Lumbinī is sacred.',
        refutation: 'His final base and ordination occurred at Sārnāth, not Lumbinī, and never under "Nāgārjuna."',
      },
      2: {
        trapName: 'Identity Theft',
        whyTempting: 'U Sobhana is a famous Burmese name.',
        refutation: 'U Sobhana is the monastic name of Mahāsī Sayadaw.',
      },
      3: {
        trapName: 'Tradition Cross-Wire',
        whyTempting: 'Taixu and Dharmapala were contemporaries.',
        refutation: 'Yinshun was Taixu’s Chinese disciple (1906–2005), wholly distinct from Dharmapala.',
      },
    },
  },
  {
    id: 'bmr-q-095',
    number: 95,
    tier: 'Intermediate',
    subfield: 'dharmapala-protestant-buddhism',
    topic: 'The Maha Bodhi Journal (1892)',
    sourceAnchor: 'The Maha Bodhi and the United Buddhist World (est. May 1892)',
    stem: 'What groundbreaking transnational role did *The Maha Bodhi Journal*, launched by Dharmapala in May 1892, play for modern Buddhism?',
    options: [
      'It functioned as an English-language global clearinghouse connecting Asian Buddhists (Sri Lanka, Burma, India, Japan) with Western Orientalists and converts',
      'It published confidential British military maps for the Konbaung dynasty',
      'It served solely as a local Sinhala agricultural almanac',
      'It printed exclusively Tibetan Woodblock tantras',
    ],
    correctIndex: 0,
    correctExplanation:
      'Published in English from Calcutta, *The Maha Bodhi* created one of the earliest transnational Buddhist public spheres—circulating essays by Rhys Davids, Edwin Arnold, Soyen Shaku, Burmese masters, and Indian scholars while rallying global support for Bodh Gaya.',
    teachingTakeaway:
      'English print journals acted as the nervous system of pan-Buddhist modernism across colonial borders.',
    distractorAnalysis: {
      1: {
        trapName: 'Military Fantasy',
        whyTempting: 'Konbaung fell in 1885.',
        refutation: 'Dharmapala ran a religious-cultural periodical, not military espionage, and Konbaung fell seven years earlier.',
      },
      2: {
        trapName: 'Audience Inversion',
        whyTempting: 'He later founded *Sinhala Bauddhaya* (1906) for Sinhala readers.',
        refutation: '*The Maha Bodhi* was intentionally an international English-language journal.',
      },
      3: {
        trapName: 'Sectarian Mismatch',
        whyTempting: 'Dharmapala corresponded occasionally with Tibet.',
        refutation: 'The journal centered on Indian archaeology, Theravāda, and pan-Buddhist diplomacy.',
      },
    },
  },
  {
    id: 'bmr-q-096',
    number: 96,
    tier: 'Advanced',
    subfield: 'dharmapala-protestant-buddhism',
    topic: 'Impact on Sinhala Monastic Education (Vidyodaya & Vidyālankāra)',
    sourceAnchor: 'K.N.O. Dharmadasa; H.L. Seneviratne, The Work of Kings (1999)',
    stem: 'How did the late-19th-century founding of Vidyodaya (1873) and Vidyālankāra (1875) *pirivenas* transform traditional monastic training in Sri Lanka?',
    options: [
      'They banned all Pāli grammar and replaced it with European calculus',
      'They modernized monastic higher learning into structured examination-based academies combining classical Pāli/Sanskrit scholarship with print publishing and civic engagement',
      'They closed ordination to anyone unable to speak Victorian English',
      'They converted all Sri Lankan monasteries into Zen meditation halls',
    ],
    correctIndex: 1,
    correctExplanation:
      'Founded by Hikkaduwe Sri Sumangala (Vidyodaya) and Ratmalane Dhammaloka (Vidyālankāra), these premier monastic colleges standardized curricula, revived Pāli/Sanskrit erudition, and later became full universities (1959) shaping modern Sinhala intellectual life.',
    teachingTakeaway:
      'Sri Lankan revival relied on modernized *pirivena* monastic academies every bit as much as lay organizations.',
    distractorAnalysis: {
      0: {
        trapName: 'Curriculum Reversal',
        whyTempting: 'Modern schools added secular subjects.',
        refutation: 'Vidyodaya and Vidyālankāra deepened classical Pāli/Sanskrit erudition rather than banning it.',
      },
      2: {
        trapName: 'Language Barrier Fabrication',
        whyTempting: 'English prestige rose.',
        refutation: 'Sinhala and Pāli remained the primary media of monastic *pirivena* education.',
      },
      3: {
        trapName: 'Tradition Confusion',
        whyTempting: 'Cross-Asian contacts grew.',
        refutation: 'Both *pirivenas* were unwaveringly Theravāda.',
      },
    },
  },
  {
    id: 'bmr-q-097',
    number: 97,
    tier: 'Basic',
    subfield: 'dharmapala-protestant-buddhism',
    topic: 'Monastic–Lay Division Before Protestant Buddhism',
    sourceAnchor: 'Melford Spiro, Buddhism and Society (1970); Richard Gombrich (1988)',
    stem: 'In classical pre-modern Theravāda societies, how was soteriological labor typically divided between *bhikkhus* and ordinary *upāsakas*?',
    options: [
      'Laypeople pursued rapid *nirvāṇa* through daily *vipassanā* while monks handled village farming',
      'Monks were seen as the primary seekers of *nirvāṇa* and custodians of *dhamma-vinaya*, while laypeople supported the sangha through *dāna* to accumulate merit (*puñña*) for fortunate rebirths',
      'Only kings could observe the Five Precepts',
      'Monks were forbidden from chanting *paritta* protections for laity',
    ],
    correctIndex: 1,
    correctExplanation:
      'Anthropologists distinguish *nibbanic* (monastic liberation) from *kammatic* (lay merit-making for better rebirth) orientations in premodern Theravāda—a division Protestant Buddhism and Burmese mass *vipassanā* dramatically collapsed by urging laity to pursue *nibbāna* directly.',
    teachingTakeaway:
      'Understanding the traditional *dāna–puñña* economy makes clear why 19th-century lay meditation was genuinely revolutionary.',
    distractorAnalysis: {
      0: {
        trapName: 'Modern Retrojection',
        whyTempting: 'Describes modern lay meditation retreats.',
        refutation: 'Vinaya forbids monks from farming; premodern laity rarely practiced seated *vipassanā*.',
      },
      2: {
        trapName: 'Elite Restriction Myth',
        whyTempting: 'Kings had special *Dhammarāja* ideals.',
        refutation: 'Five Precepts (*pañcasīla*) were always standard lay morality.',
      },
      3: {
        trapName: 'Ritual Inversion',
        whyTempting: 'Modernists criticized ritualism.',
        refutation: 'Chanting protective *paritta* (*pirit*) was a quintessential traditional monastic duty for lay well-being.',
      },
    },
  },
  {
    id: 'bmr-q-098',
    number: 98,
    tier: 'Expert',
    subfield: 'dharmapala-protestant-buddhism',
    topic: 'Dharmapala and Women’s Education / Sanghamitta',
    sourceAnchor: 'Kumari Jayawardena, Feminism and Nationalism in the Third World (1986); Tessa Bartholomeusz, Women Under the Bo Tree (1994)',
    stem: 'How did Protestant Buddhism’s reform agenda affect Buddhist women’s religious roles in colonial Sri Lanka?',
    options: [
      'It immediately restored full dual-sangha *bhikkhunī* ordination in 1895',
      'It expanded female literacy and lay *dasa-sil-mātā* (ten-precept mother) educational institutions (like Sanghamitta School) while simultaneously confining ideal middle-class women within Victorian-tinged domestic motherhood',
      'It forbade women from taking the Five Precepts in public temples',
      'It installed Helena Blavatsky as abbot of Malwatte Vihara',
    ],
    correctIndex: 1,
    correctExplanation:
      'As Tessa Bartholomeusz documents, revivalists promoted Buddhist girls’ schools and lay *upāsikā* piety (giving rise to the modern *dasa-sil-mātā* renunciant movement), yet Dharmapala’s *Gihi Vinaya* reinforced patriarchal Victorian domestic ideals and full *bhikkhunī* restoration waited until the late 1990s.',
    teachingTakeaway:
      'Protestant Buddhism empowered female education and lay renunciant piety (*dasa-sil-mātā*) even while reinforcing Victorian domestic norms.',
    distractorAnalysis: {
      0: {
        trapName: 'Chronological Jump',
        whyTempting: 'Sri Lanka later became a leader in *bhikkhunī* revival.',
        refutation: 'Modern Theravāda *bhikkhunī* ordination revivals occurred at Sārnāth (1996) and Bodh Gaya/Dambulla (1998), a century later.',
      },
      2: {
        trapName: 'Prohibition Fabrication',
        whyTempting: 'Reformers regulated female shrine behavior.',
        refutation: 'Women actively participated in public *sīla* observances on *poya* days.',
      },
      3: {
        trapName: 'Biographical Absurdity',
        whyTempting: 'Blavatsky visited Ceylon.',
        refutation: 'Malwatte is the citadel of orthodox male Siyam Nikāya monasticism.',
      },
    },
  },
  {
    id: 'bmr-q-099',
    number: 99,
    tier: 'Basic',
    subfield: 'burmese-mass-vipassana',
    topic: '1885 Fall of King Thibaw',
    sourceAnchor: 'Erik Braun, The Birth of Insight (2013), Ch. 1; Alicia Turner, Saving Buddhism (2014)',
    stem: 'Why did the British annexation of Upper Burma and exile of King Thibaw Min in 1885 trigger Burma’s mass lay meditation revolution?',
    options: [
      'British officials ordered every Burmese civil servant to meditate one hour daily',
      'Losing the Buddhist *dhammarāja* (royal protector of the *sāsana*) convinced monks like Ledi Sayadaw that laypeople had to internalize *Abhidhamma* and *vipassanā* personally to prevent the Dharma’s extinction',
      'King Thibaw issued a royal decree from India inventing the 10-day Goenka timer',
      'Burmese monasteries burned all Pāli manuscripts in protest of British rule',
    ],
    correctIndex: 1,
    correctExplanation:
      'With the Konbaung monarchy abolished and the British refusing to empower a royal *thathanabaing*, Burmese Buddhists feared accelerated cosmic *sāsana* decline. Ledi Sayadaw’s brilliant solution was empowering ordinary laypeople to carry *Abhidhamma* and *vipassanā* inside their own minds.',
    teachingTakeaway:
      'Colonial crisis—not modern Western secularism—was the midwife of mass lay *vipassanā*.',
    distractorAnalysis: {
      0: {
        trapName: 'Colonial Policy Inversion',
        whyTempting: 'Post-independence U Nu later gave civil servants meditation leave.',
        refutation: 'British rulers were indifferent or suspicious toward Burmese Buddhist mobilization.',
      },
      2: {
        trapName: 'Chronological Fabrication',
        whyTempting: 'Thibaw was exiled to Ratnagiri, India.',
        refutation: 'Thibaw died in 1916 and had nothing to do with Goenka’s 1969 course format.',
      },
      3: {
        trapName: 'Self-Defeating Absurdity',
        whyTempting: 'Fear for texts was real.',
        refutation: 'Burmese monks printed *more* texts via Mandalay/Rangoon presses to preserve them.',
      },
    },
  },
  {
    id: 'bmr-q-100',
    number: 100,
    tier: 'Intermediate',
    subfield: 'burmese-mass-vipassana',
    topic: 'Ledi Sayadaw’s Abhidhamma Democratization',
    sourceAnchor: 'Ledi Sayadaw, Paramattha Dīpanī & Paramattha Saṅkhepa; Erik Braun (2013)',
    stem: 'What was Ledi Sayadaw’s decisive pedagogical breakthrough before he even began teaching *vipassanā* broadly to laypeople?',
    options: [
      'Translating Pāli *Abhidhamma* technical ontology (*citta, cetasika, rūpa*) into lucid Burmese prose and mnemonic verse booklets for ordinary lay study societies',
      'Replacing the *Abhidhammapiṭaka* with Tibetan Dzogchen pointing-out instructions',
      'Abolishing the Five Precepts for busy urban merchants',
      'Insisting that *vipassanā* required 30 years of forest seclusion before reading any text',
    ],
    correctIndex: 0,
    correctExplanation:
      'As Erik Braun emphasizes, Ledi Sayadaw first democratized *Abhidhamma*—writing cheap, vivid vernacular tracts (like *Paramattha Saṅkhepa*, "Summary of Ultimates") and founding lay *Abhidhamma* associations across Burma so householders could discern ultimate mind-matter phenomena (*paramattha*) from conceptual illusions (*paññatti*).',
    teachingTakeaway:
      'In Ledi’s Burma, mass lay *vipassanā* stood on the shoulders of mass lay *Abhidhamma* literacy.',
    distractorAnalysis: {
      1: {
        trapName: 'Tradition Swap',
        whyTempting: 'Dzogchen also points directly to mind.',
        refutation: 'Ledi was an orthodox Burmese Theravāda *Abhidhamma* titan.',
      },
      2: {
        trapName: 'Antinomian Error',
        whyTempting: 'Laicization relaxed monastic barriers.',
        refutation: 'Ledi strictly insisted on *sīla* (precepts) and moral reform (including abstaining from beef) as foundation.',
      },
      3: {
        trapName: 'Elitist Inversion',
        whyTempting: 'Traditional commentators did stress long seclusion.',
        refutation: 'Ledi explicitly lowered barriers to make insight urgent and accessible to working laypeople.',
      },
    },
  },
  {
    id: 'bmr-q-101',
    number: 101,
    tier: 'Advanced',
    subfield: 'burmese-mass-vipassana',
    topic: 'Ledi Sayadaw & C.A.F. Rhys Davids',
    sourceAnchor: 'Journal of the Pali Text Society (1913–1916); Erik Braun, The Birth of Insight (2013)',
    stem: 'What remarkable international scholarly exchange occurred between Ledi Sayadaw in Burma and the Pali Text Society in London during the 1910s?',
    options: [
      'Ledi sent essays on *paṭiccasamuppāda*, *nibbāna*, and *yamaka* logic to London, which Caroline Rhys Davids edited and published in the *Journal of the Pali Text Society*',
      'Ledi traveled to Oxford to take an Anglican doctorate in comparative literature',
      'The PTS ordered Ledi to stop teaching lay meditation in Monywa',
      'Ledi translated Shakespeare’s *Hamlet* into Pāli verse for King Mindon',
    ],
    correctIndex: 0,
    correctExplanation:
      'Through Burmese translators like U Shwe Zan Aung, Ledi Sayadaw corresponded directly with Caroline Rhys Davids and contributed learned Pāli/English treatises (such as "On the Philosophy of Relations") to the *Journal of the Pali Text Society*—bridging rural Burmese monastic scholarship and European Indology.',
    teachingTakeaway:
      'Burmese *Abhidhamma* masters were not isolated provincials; Ledi debated fine points of Buddhist causality with London’s PTS editors.',
    distractorAnalysis: {
      1: {
        trapName: 'Biographical Fabrication',
        whyTempting: 'Asian scholars did study at Oxford later.',
        refutation: 'Ledi never visited Europe; he remained in Burma.',
      },
      2: {
        trapName: 'Authority Fantasy',
        whyTempting: 'PTS had prestige.',
        refutation: 'A London scholarly society had zero authority over Burmese sayadaws.',
      },
      3: {
        trapName: 'Literary Absurdity',
        whyTempting: 'Combines two famous names.',
        refutation: 'Ledi wrote *Dīpanī* Dharma manuals, not Shakespeare translations.',
      },
    },
  },
  {
    id: 'bmr-q-102',
    number: 102,
    tier: 'Intermediate',
    subfield: 'burmese-mass-vipassana',
    topic: 'Mingun Jetawun Sayadaw (U Nārada)',
    sourceAnchor: 'Mingun Jetawun lineage records; Mahāsī Sayadaw, Progress of Insight',
    stem: 'What crucial link connects Mingun Jetawun Sayadaw (U Nārada, 1868–1955) to the modern global "Insight Meditation" movement?',
    options: [
      'He invented *ānāpāna*-plus-head-to-toe *vedanā* body-scanning for government accountants',
      'He pioneered the intensive *satipaṭṭhāna* bare-noting technique bypassing prior *rūpa-jhāna* mastery and trained Mahāsī Sayadaw, whose centers later taught Western IMS founders',
      'He founded Fo Guang Shan in Taipei in 1967',
      'He forbade laypeople from entering meditation monasteries',
    ],
    correctIndex: 1,
    correctExplanation:
      'Seeking direct realization of the *Mahāsatipaṭṭhāna Sutta*, U Nārada forged an intense "dry-insight" (*sukkhavipassaka*) noting practice at Mingun Jetawun and transmitted it directly to U Sobhana (Mahāsī Sayadaw), who exported it worldwide.',
    teachingTakeaway:
      'Behind Mahāsī Sayadaw’s famous noting method stands his formidable Mingun teacher, U Nārada.',
    distractorAnalysis: {
      0: {
        trapName: 'Lineage Swap',
        whyTempting: 'Both are 20th-century Burmese lineages.',
        refutation: 'That method belongs to Saya Thetgyi → U Ba Khin → S.N. Goenka.',
      },
      2: {
        trapName: 'Tradition Cross-Wire',
        whyTempting: 'Both modernized Buddhism.',
        refutation: 'Fo Guang Shan was founded by Master Hsing Yun in Taiwan.',
      },
      3: {
        trapName: 'Exclusion Reversal',
        whyTempting: 'He was austere.',
        refutation: 'Mingun Jetawun taught both monks and committed lay retreatants.',
      },
    },
  },
  {
    id: 'bmr-q-103',
    number: 103,
    tier: 'Basic',
    subfield: 'burmese-mass-vipassana',
    topic: 'Mahāsī Sayadaw’s Rising-Falling Abdominal Anchor',
    sourceAnchor: 'Mahāsī Sayadaw, Practical Insight Meditation',
    stem: 'In Mahāsī Sayadaw’s *satipaṭṭhāna vipassanā* method, why does the meditator begin by silently noting the "rising" and "falling" movement of the abdomen?',
    options: [
      'To build supernatural *iddhi* powers of levitation before ethics training',
      'To use the tactile sensations of expansion and contraction (the wind element, *vāyo-dhātu*) as an accessible anchor for discerning impermanent *rūpa* and mental noting (*nāma*) moment-to-moment',
      'To stimulate the Tantric *kuṇḍalinī* energy along the central spine',
      'To induce deep sleep so subconscious dreams can be psychoanalyzed',
    ],
    correctIndex: 1,
    correctExplanation:
      'Rather than focusing on conceptual "belly" or "breath," the Mahāsī meditator observes raw pressure, tension, and motion (*vāyo-dhātu*—air/motion element) via silent noting ("rising, falling"), breaking the illusion of a solid body-self into fleeting *nāma-rūpa* events.',
    teachingTakeaway:
      'Abdominal noting is applied *Abhidhamma*: observing wind-element (*vāyo*) motion directly rather than conceptualizing "my belly."',
    distractorAnalysis: {
      0: {
        trapName: 'Samatha Siddhi Confusion',
        whyTempting: 'Classical texts mention *iddhi*.',
        refutation: 'Mahāsī’s "dry-insight" (*sukkhavipassaka*) explicitly bypasses *jhānic* psychic powers.',
      },
      2: {
        trapName: 'Vajrayāna/Yogic Import',
        whyTempting: 'Abdominal *tummo* / *hara* exists in Tibetan/Zen traditions.',
        refutation: 'Mahāsī relies purely on Theravāda *Satipaṭṭhāna* and four-elements analysis, not *kuṇḍalinī*.',
      },
      3: {
        trapName: 'Sloth-and-Torpor Error',
        whyTempting: 'Abdominal breathing relaxes people.',
        refutation: 'Noting demands razor-sharp wakeful *sati* to combat drowsiness (*thīna-middha*).',
      },
    },
  },
  {
    id: 'bmr-q-104',
    number: 104,
    tier: 'Expert',
    subfield: 'burmese-mass-vipassana',
    topic: 'Controversy Over Mahāsī’s "Dry Insight" Method',
    sourceAnchor: 'Ven. Kheminda / Sri Lankan orthodox critiques; Mahāsī Sayadaw, Visuddhi-ñāṇa-kathā',
    stem: 'What classical Theravāda objection did Sri Lankan and Burmese traditionalist scholars raise against Mahāsī Sayadaw’s *sukkhavipassaka* method in the 1950s–1960s?',
    options: [
      'That the *Mahāsatipaṭṭhāna Sutta* never mentions observing bodily postures or feelings',
      'That observing the abdomen wasn’t explicitly named in the Pāli suttas (*ānāpānasati* specifies the nostrils/body) and that skipping deep *jhāna* or *upacāra-samādhi* undermined authentic *vipassanā-ñāṇa*',
      'That Mahāsī taught Mahāyāna *śūnyatā* instead of the Three Marks',
      'That Mahāsī forbade monks from participating in the Sixth Buddhist Council',
    ],
    correctIndex: 1,
    correctExplanation:
      'Orthodox critics (notably Ven. Kheminda in Sri Lanka) argued that *ānāpānasati* targets the breath-touch, not abdominal movement, and maintained that classical texts require at least access concentration or *jhāna* before *vipassanā* can mature—prompting vigorous Burmese commentarial defenses by Mahāsī.',
    teachingTakeaway:
      'Even within modern Theravāda, Burma’s dry-insight abdominal revolution sparked fierce canonical and commentarial debate.',
    distractorAnalysis: {
      0: {
        trapName: 'Textual Ignorance',
        whyTempting: 'Debates centered on *where* to watch breath.',
        refutation: 'DN 22 explicitly covers postures (*iriyāpatha*) and feelings (*vedanā*).',
      },
      2: {
        trapName: 'Sectarian Misattribution',
        whyTempting: 'Insight dissolves self.',
        refutation: 'Mahāsī was strictly orthodox Theravāda (*anicca, dukkha, anattā*).',
      },
      3: {
        trapName: 'Historical Reversal',
        whyTempting: 'Tensions existed in Ceylon.',
        refutation: 'Mahāsī Sayadaw himself served as the chief questioner (*pucchaka*) at the Sixth Buddhist Council!',
      },
    },
  },
  {
    id: 'bmr-q-105',
    number: 105,
    tier: 'Intermediate',
    subfield: 'burmese-mass-vipassana',
    topic: 'Mahāsī’s *Progress of Insight* (*Visuddhi-ñāṇa-kathā*)',
    sourceAnchor: 'Mahāsī Sayadaw, The Progress of Insight (trans. Nyanaponika Thera, 1965)',
    stem: 'How does Mahāsī Sayadaw structure the practitioner’s journey in *The Progress of Insight* (*Visuddhi-ñāṇa-kathā*)?',
    options: [
      'As a vague stress-reduction curve measured by heart-rate monitors',
      'As an exact sequence of sixteen classical *vipassanā-ñāṇas* (insight knowledges)—from *nāma-rūpa* discernment through *bhaṅga* (dissolution) and *dukkha-ñāṇas* to *gotrabhū* and *magga-phala*',
      'As ten Zen ox-herding paintings culminating in entering the marketplace',
      'As a gradual ascent through eight Confucian moral virtues',
    ],
    correctIndex: 1,
    correctExplanation:
      'Far from loose modern mindfulness, Mahāsī mapped retreatants’ moment-to-moment experience directly onto the *Visuddhimagga*’s classical sixteen insight knowledges (*soḷasa-ñāṇa*), culminating in supra-mundane path and fruition (*magga–phala*).',
    teachingTakeaway:
      'Mahāsī modernized *access* (urban lay retreats) while keeping *soteriological architecture* rigidly tied to Buddhaghosa’s 5th-century insight stages.',
    distractorAnalysis: {
      0: {
        trapName: 'Clinical Anachronism',
        whyTempting: 'Western clinical mindfulness later measured heart rate.',
        refutation: 'Mahāsī’s 1950 treatise used Pāli Abhidhamma insight maps, not medical biofeedback.',
      },
      2: {
        trapName: 'Zen Tradition Swap',
        whyTempting: 'Both map stages of awakening.',
        refutation: 'Ten Ox-Herding Pictures belong to Chinese Chan/Zen.',
      },
      3: {
        trapName: 'Confucian Mismatch',
        whyTempting: 'Moral foundation (*sīla*) is required.',
        refutation: '*Progress of Insight* follows the Seven Purifications (*satta-visuddhi*), not Confucian virtues.',
      },
    },
  },
  {
    id: 'bmr-q-106',
    number: 106,
    tier: 'Intermediate',
    subfield: 'burmese-mass-vipassana',
    topic: 'Saya Thetgyi & Lay Meditation Authority',
    sourceAnchor: 'Erik Braun, The Birth of Insight (2013); U Ba Khin lineage biographies',
    stem: 'Why was Saya Thetgyi (1873–1945), a rice-farmer and village elder authorized by Ledi Sayadaw, historically pivotal in Burmese Buddhism?',
    options: [
      'He became the first non-monastic lay meditation master formally authorized by a towering monk (Ledi) to teach *vipassanā* widely—even instructing monks—creating the lay lineage to U Ba Khin and Goenka',
      'He abolished monastic robes throughout Upper Burma',
      'He translated the Chinese *Diamond Sūtra* into Burmese',
      'He served as the British colonial governor of Rangoon',
    ],
    correctIndex: 0,
    correctExplanation:
      'After intense practice following family tragedy, layman Saya Thetgyi received Ledi Sayadaw’s blessing to teach *ānāpāna* and insight meditation at Pyawbwegyi, breaking the centuries-old assumption that only ordained monks could serve as authoritative meditation masters.',
    teachingTakeaway:
      'Ledi’s authorization of lay teacher Saya Thetgyi opened the institutional door to U Ba Khin, S.N. Goenka, and modern lay Dharma teachers worldwide.',
    distractorAnalysis: {
      1: {
        trapName: 'Anti-Monastic Distortion',
        whyTempting: 'Lay authority grew dramatically.',
        refutation: 'Saya Thetgyi deeply revered Ledi Sayadaw and the sangha.',
      },
      2: {
        trapName: 'Tradition Cross-Wire',
        whyTempting: 'Translations surged.',
        refutation: 'Burmese masters stayed within Pāli Theravāda texts.',
      },
      3: {
        trapName: 'Biographical Absurdity',
        whyTempting: 'U Ba Khin later held high civil office.',
        refutation: 'Saya Thetgyi was a rural Burmese landowner/farmer, not a British governor.',
      },
    },
  },
  {
    id: 'bmr-q-107',
    number: 107,
    tier: 'Basic',
    subfield: 'burmese-mass-vipassana',
    topic: 'Sayagyi U Ba Khin’s IMC Method',
    sourceAnchor: 'Sayagyi U Ba Khin, The Essentials of Buddha Dhamma in Meditative Practice',
    stem: 'What distinctive technical sequence characterizes Sayagyi U Ba Khin’s International Meditation Centre (IMC) method (later popularized by S.N. Goenka)?',
    options: [
      'Continuous verbal mental noting ("rising, falling, hearing, thinking") combined with slow walking meditation',
      'Cultivating concentrated attention at the nostrils (*ānāpāna*) followed by systematically sweeping awareness over subtle bodily sensations (*vedanā*) to perceive *anicca* at the subatomic *kalāpa* level',
      'Reciting Amitābha’s name 10,000 times daily while gazing at a mandala',
      'Arguing *prasaṅga* syllogisms in pairs while clapping hands',
    ],
    correctIndex: 1,
    correctExplanation:
      'Rooted in Ledi Sayadaw’s Abhidhamma teaching on material *kalāpas* arising and passing instantaneously, U Ba Khin trained meditators to sharpen *samādhi* via *ānāpānasati* and then systematically sweep bodily sensations (*vedanānupassanā*) with equanimity (*upekkhā*).',
    teachingTakeaway:
      'Goenka’s signature 10-day format (3 days *ānāpāna*, 7 days *vedanā* body-scanning) comes directly from Burmese civil servant U Ba Khin.',
    distractorAnalysis: {
      0: {
        trapName: 'Mahāsī Conflation',
        whyTempting: 'Both are famous Rangoon centers.',
        refutation: 'Mental noting and walking meditation characterize the Mahāsī lineage, not U Ba Khin/Goenka.',
      },
      2: {
        trapName: 'Pure Land/Vajrayāna Mix-up',
        whyTempting: 'Mantra/visualization practices exist elsewhere.',
        refutation: 'U Ba Khin taught Theravāda *vedanānupassanā* without deity mandalas or Pure Land recitation.',
      },
      3: {
        trapName: 'Tibetan Monastic Confusion',
        whyTempting: 'Scholastic debate is famous.',
        refutation: 'Hand-clapping debate belongs to Tibetan Gelug/Sakya monasteries.',
      },
    },
  },
  {
    id: 'bmr-q-108',
    number: 108,
    tier: 'Intermediate',
    subfield: 'burmese-mass-vipassana',
    topic: 'Goenka’s "Non-Sectarian" Strategy in India and the West',
    sourceAnchor: 'S.N. Goenka, The Discourse Summaries; William Hart, The Art of Living (1987)',
    stem: 'How did S.N. Goenka strategically frame *vipassanā* when bringing U Ba Khin’s Burmese teaching back to India in 1969 and around the globe?',
    options: [
      'By insisting all course participants formally renounce Hinduism or Christianity and wear ochre robes',
      'By presenting Dhamma as a universal, non-sectarian "art of living" and empirical science of mind-matter rather than an organized religion—allowing Hindus, Christians, and secularists to attend without "converting"',
      'By removing *sīla* (Five Precepts) and *ānāpāna* from the 10-day timetable',
      'By charging steep commercial tuition fees to fund corporate meditation spas',
    ],
    correctIndex: 1,
    correctExplanation:
      'Raised in a conservative Marwari Hindu family in Burma, Goenka recognized that labeling meditation "Buddhist conversion" would alienate Indian Hindus and Western secularists; framing Dhamma as non-sectarian universal law enabled explosive global growth while preserving strict *sīla*, silence, and *dāna*-only funding.',
    teachingTakeaway:
      'Goenka’s genius was *cultural secularization of the wrapper* ("universal art of living") paired with *strict traditionalism of the container* (precepts, silence, *dāna* economy).',
    distractorAnalysis: {
      0: {
        trapName: 'Sectarian Inversion',
        whyTempting: 'Courses include Pāli chants.',
        refutation: 'Goenka explicitly told students they did not need to call themselves "Buddhist."',
      },
      2: {
        trapName: 'Modern Clinical Conflation',
        whyTempting: 'Some Western apps drop precepts.',
        refutation: 'Goenka’s 10-day courses strictly enforce the Five Precepts (Eight for old students) and days of *ānāpāna*.',
      },
      3: {
        trapName: 'Commercial Misattribution',
        whyTempting: 'Corporate mindfulness charges fees.',
        refutation: 'Goenka’s global centers famously operate strictly on voluntary *dāna* (donations) from past students.',
      },
    },
  },
  {
    id: 'bmr-q-109',
    number: 109,
    tier: 'Expert',
    subfield: 'burmese-mass-vipassana',
    topic: 'The Paradox in Goenka’s "Non-Sectarianism"',
    sourceAnchor: 'Daniel M. Stuart, S.N. Goenka: Emissary of Insight (2020); Erik Braun (2013)',
    stem: 'What subtle ideological paradox do scholars like Daniel M. Stuart identify in Goenka’s claim that his 10-day *vipassanā* method is purely "non-sectarian" and free of "tradition"?',
    options: [
      'That Goenka secretly taught Japanese Shingon rituals on Day 9',
      'That while rejecting sectarian "-isms," Goenka’s discourses claim his specific Ledi–U Ba Khin technique alone preserves the pristine, uncorrupted *vipassanā* of the Buddha—effectively functioning as a universalist orthodoxy',
      'That Goenka forbade students from observing breath at the nostrils',
      'That Goenka denied the historical existence of Siddhārtha Gautama',
    ],
    correctIndex: 1,
    correctExplanation:
      'Stuart shows that Goenka’s rhetoric of pure "non-sectarianism" rests on a classic Burmese *sāsana*-preservation narrative: that Buddhism degenerated into sectarian rites elsewhere while pure *vipassanā* survived intact exclusively in Burma’s Ledi–U Ba Khin lineage until Goenka returned it to India.',
    teachingTakeaway:
      'Claiming to stand "above all sects as pure original truth" is often itself a powerful sectarian boundary move.',
    distractorAnalysis: {
      0: {
        trapName: 'Tradition Fabrication',
        whyTempting: 'He taught in India and globally.',
        refutation: 'Zero Shingon or Tantric material exists in Goenka’s standardized tapes.',
      },
      2: {
        trapName: 'Technique Reversal',
        whyTempting: 'Some lineages avoid breath counting.',
        refutation: 'Nostril *ānāpāna* is mandatory for days 1–3 of every Goenka 10-day course.',
      },
      3: {
        trapName: 'Historical Error',
        whyTempting: 'Secularists focus on principles over persons.',
        refutation: 'Goenka’s evening discourses vividly narrate Siddhārtha Gautama’s historical awakening in India.',
      },
    },
  },
  {
    id: 'bmr-q-110',
    number: 110,
    tier: 'Advanced',
    subfield: 'burmese-mass-vipassana',
    topic: 'U Nu & The Sixth Buddhist Council (1954–1956)',
    sourceAnchor: 'Ingrid Jordt, Burma’s Mass Lay Meditation Movement (2007)',
    stem: 'How did Prime Minister U Nu’s government link the 1954–1956 Sixth Buddhist Council (*Chaṭṭha Saṅgāyana*) in Rangoon to Mahāsī Sayadaw’s mass lay meditation movement?',
    options: [
      'U Nu banned lay meditation so only the 2,500 council monks could practice',
      'U Nu invited Mahāsī Sayadaw to lead the Sasana Yeiktha, gave civil servants meditation leave, and framed lay *vipassanā* alongside Tipiṭaka editing as civic preparation for the 2,500th Buddha Jayanti',
      'U Nu invited Colonel Olcott to preside over the council',
      'The council relocated permanently to Taipei',
    ],
    correctIndex: 1,
    correctExplanation:
      'As Ingrid Jordt documents, postcolonial Burma paired textual preservation (2,500 monks redacting the Pāli Tipiṭaka in the Kaba Aye cave) with mass experiential realization—making Mahāsī’s Sasana Yeiktha a state-endorsed pillar of independent Buddhist modernity.',
    teachingTakeaway:
      'Modern Insight Meditation scaled globally thanks to postcolonial Burmese state sponsorship in the 1950s.',
    distractorAnalysis: {
      0: {
        trapName: 'Policy Inversion',
        whyTempting: 'Councils are classically monastic.',
        refutation: 'U Nu actively *subsidized* lay meditation centers nationwide.',
      },
      2: {
        trapName: 'Chronological Impossible',
        whyTempting: 'Olcott championed Theravāda unity.',
        refutation: 'Olcott died in 1907, nearly half a century before the 1954 council.',
      },
      3: {
        trapName: 'Geographical Confusion',
        whyTempting: 'Chinese Buddhism thrived in Taipei after 1949.',
        refutation: 'The Sixth Council was convened at Kaba Aye in Rangoon, Burma.',
      },
    },
  },
  {
    id: 'bmr-q-111',
    number: 111,
    tier: 'Intermediate',
    subfield: 'burmese-mass-vipassana',
    topic: 'Webu Sayadaw & Forest–Urban Bridge',
    sourceAnchor: 'Webu Sayadaw, The Way to Ultimate Calm; Jack Kornfield, Living Buddhist Masters (1977)',
    stem: 'Alongside Mahāsī Sayadaw and U Ba Khin, what distinctive contribution did Burmese master Webu Sayadaw (1896–1977) make to lay *vipassanā*?',
    options: [
      'He insisted on relentless, cheerful 24-hour *ānāpānasati* practice at the nostrils even amid manual work, famously certifying U Ba Khin’s students and emphasizing direct effort over scholastic complexity',
      'He wrote 40 volumes of Chinese Madhyamaka commentary',
      'He refused to teach laypeople and condemned U Ba Khin',
      'He introduced Zen *kōan* shouting into Mandalay temples',
    ],
    correctIndex: 0,
    correctExplanation:
      'Revered across Burma as an arahant-like forest/village master, Webu Sayadaw warmly endorsed U Ba Khin’s lay IMC center, urging practitioners to maintain unbroken *ānāpānasati* awareness ("with every breath, strive!") regardless of lay occupation.',
    teachingTakeaway:
      'Webu Sayadaw provided charismatic monastic validation for lay master U Ba Khin’s Rangoon center.',
    distractorAnalysis: {
      1: {
        trapName: 'Scholar Confusion',
        whyTempting: 'Yinshun wrote 40+ volumes in Chinese.',
        refutation: 'Webu Sayadaw was famous for oral simplicity, not written Chinese treatises.',
      },
      2: {
        trapName: 'Relationship Reversal',
        whyTempting: 'Traditional monks sometimes distrusted lay teachers.',
        refutation: 'Webu Sayadaw actively visited IMC and deeply praised U Ba Khin’s lay teaching.',
      },
      3: {
        trapName: 'Tradition Cross-Wire',
        whyTempting: 'Directness sounds Zen-like.',
        refutation: 'Webu Sayadaw remained purely within Burmese Pāli *ānāpānasati* orthodoxy.',
      },
    },
  },
  {
    id: 'bmr-q-112',
    number: 112,
    tier: 'Advanced',
    subfield: 'burmese-mass-vipassana',
    topic: 'Abhidhamma *Kalāpas* in Burmese Lay Meditation',
    sourceAnchor: 'Ledi Sayadaw, Paramattha Dīpanī; U Ba Khin, What Buddhism Is',
    stem: 'How did Burmese modernists from Ledi Sayadaw to U Ba Khin and S.N. Goenka link classical Abhidhamma *rūpa-kalāpas* (material clusters) to modern atomic physics?',
    options: [
      'They rejected *rūpa-kalāpas* as obsolete medieval alchemy',
      'They equated *kalāpas* arising and passing trillions of times per second with subatomic wave-particle flux—presenting *vipassanā* body-scanning as direct experiential physics',
      'They argued *kalāpas* are permanent indivisible atoms resembling Vaiśeṣika *paramāṇus*',
      'They claimed *kalāpas* exist only inside Mahāyāna Pure Lands',
    ],
    correctIndex: 1,
    correctExplanation:
      'Goenka and U Ba Khin explicitly cited modern particle physics alongside Abhidhamma *rūpa-kalāpas*, telling retreatants that feeling subtle body vibrations proves firsthand what physicists observe with accelerators—namely that solid matter is fleeting vibrational flux.',
    teachingTakeaway:
      'Translating *kalāpas* into "subatomic vibrations" gave Burmese *Abhidhamma* instant credibility among 20th-century science-trained laypeople.',
    distractorAnalysis: {
      0: {
        trapName: 'Omission Error',
        whyTempting: 'Modernists did drop some cosmology.',
        refutation: 'U Ba Khin and Goenka explicitly retained the Abhidhamma term *kalāpa*.',
      },
      2: {
        trapName: 'Eternalist Trap',
        whyTempting: 'Ancient Indian schools debated atoms.',
        refutation: 'Abhidhamma *kalāpas* are radically impermanent process-clusters, never permanent eternal atoms.',
      },
      3: {
        trapName: 'Sectarian Error',
        whyTempting: 'Pure Land terms sound exotic.',
        refutation: '*Rūpa-kalāpa* is a standard Theravāda post-canonical Abhidhamma category.',
      },
    },
  },
  {
    id: 'bmr-q-113',
    number: 113,
    tier: 'Basic',
    subfield: 'burmese-mass-vipassana',
    topic: 'Export to the Western Insight Meditation Society (1975)',
    sourceAnchor: 'Insight Meditation Society (Barre, MA, est. 1975); Joseph Goldstein, Jack Kornfield, Sharon Salzberg',
    stem: 'Which Burmese-trained Western teachers founded the Insight Meditation Society (IMS) in Barre, Massachusetts in 1975, transplanting Mahāsī and U Ba Khin lineages to North America?',
    options: [
      'Henry Steel Olcott and Helena Blavatsky',
      'Joseph Goldstein, Jack Kornfield, and Sharon Salzberg (with Jacqueline Schwartz)',
      'D.T. Suzuki and Alan Watts',
      'Master Sheng Yen and Ven. Cheng Yen',
    ],
    correctIndex: 1,
    correctExplanation:
      'Having trained in Burma, India, and Thailand under Mahāsī-lineage teachers (Anāgārika Munindra, Sayadaw U Pandita), S.N. Goenka, and Ajahn Chah, Goldstein, Kornfield, and Salzberg launched IMS in 1975—creating the major conduit of Burmese lay *vipassanā* into American mindfulness.',
    teachingTakeaway:
      'Trace the straight pipeline: 1885 Burma crisis → Ledi/Mingun/Mahāsī/U Ba Khin → Munindra/Goenka → IMS (1975) → American mindfulness.',
    distractorAnalysis: {
      0: {
        trapName: 'Century Off',
        whyTempting: 'Famous early American Buddhists.',
        refutation: 'Olcott and Blavatsky died in 1907 and 1891 respectively.',
      },
      2: {
        trapName: 'Zen Lineage Swap',
        whyTempting: 'Massive influences on Western Buddhism.',
        refutation: 'Suzuki and Watts popularized Japanese Zen and Daoism, not Burmese *vipassanā*.',
      },
      3: {
        trapName: 'Taiwanese Lineage Swap',
        whyTempting: 'Sheng Yen did establish a Chan center in New York.',
        refutation: 'IMS is a Theravāda-derived *vipassanā* center, not Taiwanese *Renjian Fojiao* Chan.',
      },
    },
  },
  {
    id: 'bmr-q-114',
    number: 114,
    tier: 'Expert',
    subfield: 'burmese-mass-vipassana',
    topic: 'Alicia Turner’s *Saving Buddhism* (2014)',
    sourceAnchor: 'Alicia Turner, Saving Buddhism: The Impermanence of Religion in Colonial Burma (2014)',
    stem: 'What crucial pre-nationalist layer does Alicia Turner uncover beneath early colonial Burmese lay associations (like the YMBA and *wunthanu* groups, 1890–1920)?',
    options: [
      'That early Burmese lay associations cared strictly about modern parliamentary democracy and ignored religion',
      'That Burmese lay activists organized around protecting the *sāsana* (moral precepts, Buddhist schools, *shoe question* temple respect) *before* secular nationalism became dominant',
      'That British missionaries secretly funded the Burmese YMBA to convert monks',
      'That Burmese lay societies rejected all printed books in favor of silence',
    ],
    correctIndex: 1,
    correctExplanation:
      'Turner demonstrates that colonial Burmese lay associations mobilized first to "save the *sāsana*"—promoting *sīla*, abstaining from intoxicants, banning British shoes inside pagodas, and studying *Abhidhamma*—before later historians retroactively read their actions solely as secular anticolonial nationalism.',
    teachingTakeaway:
      'Don’t reduce 1900s Burmese lay movements to "disguised nationalism": protecting the cosmic *sāsana* was their primary framework.',
    distractorAnalysis: {
      0: {
        trapName: 'Secularist Retrojection',
        whyTempting: '1920s Burmese politics did turn fiercely nationalist.',
        refutation: 'Turner specifically refutes reading 1890–1920 *sāsana* societies as merely secular proto-nationalism.',
      },
      2: {
        trapName: 'Factual Inversion',
        whyTempting: 'Missionaries ran schools.',
        refutation: 'Burmese YMBA schools competed directly *against* missionary schools.',
      },
      3: {
        trapName: 'Media Reversal',
        whyTempting: 'Meditation is silent.',
        refutation: 'Burmese lay associations relied heavily on print journals and *Abhidhamma* study pamphlets.',
      },
    },
  },
  {
    id: 'bmr-q-115',
    number: 115,
    tier: 'Intermediate',
    subfield: 'burmese-mass-vipassana',
    topic: 'The "Shoe Question" in Colonial Burma',
    sourceAnchor: 'Burmese YMBA agitation (1916–1919); Donald E. Smith, Religion and Politics in Burma',
    stem: 'Why did the "Shoe Question"—demanding European visitors remove footwear inside Burmese pagodas—become a major flashpoint of colonial Buddhist reform?',
    options: [
      'Because Burmese monks wanted to adopt British leather boots for forest walking',
      'Because British refusal to remove shoes on sacred pagoda platforms symbolized colonial disrespect toward the *sāsana*, uniting lay YMBA reformers and monks in mass non-violent defiance',
      'Because shoes were banned by the Sixth Buddhist Council in 1956',
      'Because Ledi Sayadaw wrote a treatise claiming leather shoes prevented *jhāna*',
    ],
    correctIndex: 1,
    correctExplanation:
      'Between 1916 and 1919, Burmese lay leaders (U Thein Maung, YMBA) and monks like U Ottama successfully forced the colonial government to allow pagodas to bar shod Europeans—turning traditional bodily reverence (*vinaya* respect) into a decisive anti-colonial victory.',
    teachingTakeaway:
      'Sacred spatial sovereignty ("take off your shoes at the pagoda") galvanized modern Burmese lay-monastic civic mobilization.',
    distractorAnalysis: {
      0: {
        trapName: 'Reversal',
        whyTempting: 'Some Vinaya discussions mention sandals.',
        refutation: 'Burmese Buddhists went barefoot on pagoda grounds and demanded Europeans do the same.',
      },
      2: {
        trapName: 'Chronological Delay',
        whyTempting: '1956 was prominent.',
        refutation: 'The Shoe Question peaked in 1916–1919 under British rule.',
      },
      3: {
        trapName: 'Textual Fabrication',
        whyTempting: 'Ledi wrote on beef abstention.',
        refutation: 'Ledi campaigned against eating beef (cow protection), not against shoes stopping *jhāna*.',
      },
    },
  },
  {
    id: 'bmr-q-116',
    number: 116,
    tier: 'Advanced',
    subfield: 'burmese-mass-vipassana',
    topic: 'Ledi Sayadaw’s Beef Boycott Campaign',
    sourceAnchor: 'Ledi Sayadaw, Nwa-myitta-sa ("Epistle on Cattle," c. 1887–1900); Erik Braun (2013)',
    stem: 'Alongside Abhidhamma manuals, why did Ledi Sayadaw campaign vigorously across Burma against eating beef?',
    options: [
      'He viewed protecting plow cattle—and refraining from slaughter driven by colonial meat markets—as a vital *mettā* and economic duty sustaining Burmese Buddhist society',
      'He adopted strict Hindu caste taboos worshipping Krishna’s sacred cows',
      'He declared vegetarianism the Fourth Noble Truth',
      'He sought to replace *dāna* rice offerings with dairy exports to London',
    ],
    correctIndex: 0,
    correctExplanation:
      'Alarmed by commercial cattle slaughter expanding under British rule, Ledi authored *Nwa-myitta-sa* ("Epistle of Loving-Kindness for Cattle"), appealing to compassion (*mettā*), gratitude toward working farm animals, and economic solidarity.',
    teachingTakeaway:
      'Ledi’s moral reform linked *mettā*, economic survival of peasant farmers, and *sāsana* preservation into one grassroots movement.',
    distractorAnalysis: {
      1: {
        trapName: 'Hindu Conflation',
        whyTempting: 'Cow protection is famous in Hindu movements.',
        refutation: 'Ledi grounded his campaign strictly in Buddhist *mettā* and gratitude to agricultural companions, not Hindu deity worship.',
      },
      2: {
        trapName: 'Doctrinal Distortion',
        whyTempting: 'Moral passion runs high.',
        refutation: 'Ledi never altered the Four Noble Truths.',
      },
      3: {
        trapName: 'Economic Fabrication',
        whyTempting: 'Burma was an agricultural economy.',
        refutation: 'Ledi opposed commercial slaughter rather than promoting dairy exports.',
      },
    },
  },
  {
    id: 'bmr-q-117',
    number: 117,
    tier: 'Intermediate',
    subfield: 'burmese-mass-vipassana',
    topic: 'Mahāsī vs. Ledi on Conceptual Knowledge',
    sourceAnchor: 'Erik Braun, The Birth of Insight (2013); Mahāsī Sayadaw, Practical Insight Meditation',
    stem: 'What pedagogical shift distinguishes Mahāsī Sayadaw’s retreat method from Ledi Sayadaw’s earlier lay revival?',
    options: [
      'Ledi demanded intensive *Abhidhamma* conceptual study *before* deep insight, whereas Mahāsī enabled immediate beginners—including foreigners with zero Abhidhamma literacy—to plunge directly into abdominal noting',
      'Ledi forbade reading books, while Mahāsī required memorizing the entire *Paṭṭhāna* first',
      'Ledi taught exclusively in English, while Mahāsī refused all foreign students',
      'Mahāsī replaced *anicca* with Hindu *Advaita* non-duality',
    ],
    correctIndex: 0,
    correctExplanation:
      'While Ledi distributed thick *Abhidhamma* study primers so laypeople mastered *citta–cetasika–rūpa* theory alongside meditation, Mahāsī’s "dry-insight" noting could be taught in minutes to novices lacking any textual background—a decisive factor in its global scalability.',
    teachingTakeaway:
      'Dropping the heavy *Abhidhamma* study prerequisite made Mahāsī’s method instantly portable across languages and continents.',
    distractorAnalysis: {
      1: {
        trapName: 'Exact Inversion',
        whyTempting: 'Swaps the two masters cleanly.',
        refutation: 'Ledi was the supreme popularizer of *Abhidhamma* manuals; Mahāsī streamlined direct practice.',
      },
      2: {
        trapName: 'Linguistic Error',
        whyTempting: 'Both reached international audiences.',
        refutation: 'Ledi wrote in Burmese and Pāli; Mahāsī actively welcomed Western and Asian retreatants to Rangoon.',
      },
      3: {
        trapName: 'Doctrinal Misattribution',
        whyTempting: 'Non-duality is common in modern books.',
        refutation: 'Mahāsī remained rigidly loyal to Theravāda *anattā* and *anicca*.',
      },
    },
  },
  {
    id: 'bmr-q-118',
    number: 118,
    tier: 'Expert',
    subfield: 'burmese-mass-vipassana',
    topic: 'Ingrid Jordt on "Mass Laity" Moral Authority',
    sourceAnchor: 'Ingrid Jordt, Burma’s Mass Lay Meditation Movement (2007)',
    stem: 'In Ingrid Jordt’s ethnography of post-1988 Myanmar, why did Burmese military rulers and democratic dissidents alike compete to patronize Mahāsī-style *vipassanā* centers?',
    options: [
      'Because meditation centers legally doubled as armed guerrilla bases',
      'Because in Burmese political cosmology, verified meditative purity (*paṭipatti*) and *sāsana* patronage confer supreme moral legitimacy capable of validating or challenging state sovereignty',
      'Because foreign tourists paid massive cash entry tickets to Mahāsī centers',
      'Because *vipassanā* replaced *monastic ordination* as the legal condition for voting',
    ],
    correctIndex: 1,
    correctExplanation:
      'Jordt reveals that mass lay *vipassanā* forged a powerful moral community ("the mass laity") whose sincere cultivation of *sīla–samādhi–paññā* creates karmic and public legitimacy—explaining why both generals seeking cosmic merit and pro-democracy figures like Aung San Suu Kyi engaged meditation discourse.',
    teachingTakeaway:
      'In modern Myanmar, lay *vipassanā* is never merely private therapy; it is a central currency of moral-political legitimacy.',
    distractorAnalysis: {
      0: {
        trapName: 'Militarized Fiction',
        whyTempting: 'Monks joined protests in 2007.',
        refutation: 'Mahāsī centers remained strictly contemplative and non-violent.',
      },
      2: {
        trapName: 'Economic Error',
        whyTempting: 'Tourism grew later.',
        refutation: 'Traditional Burmese centers operated via *dāna* (voluntary donations), not tourist tickets.',
      },
      3: {
        trapName: 'Constitutional Fabrication',
        whyTempting: 'U Nu promoted Buddhism as state religion (1961).',
        refutation: 'No voting rule ever mandated *vipassanā* retreat completion.',
      },
    },
  },
  {
    id: 'bmr-q-119',
    number: 119,
    tier: 'Basic',
    subfield: 'taixu-renjian-fojiao',
    topic: 'Miaochan Xingxue Crisis',
    sourceAnchor: 'Zhang Zhidong, Quanxue pian (1898); Holmes Welch, The Buddhist Revival in China (1968)',
    stem: 'What was the *miaochan xingxue* ("build schools with temple property") movement that alarmed Chinese monastics from 1898 through the 1920s?',
    options: [
      'A monastic initiative by Taixu to build meditation halls inside Confucian academies',
      'A late-Qing and Republican state-backed campaign confiscating Buddhist and Daoist temple lands and buildings to convert them into modern secular public schools',
      'A decree by the Dalai Lama closing all Pure Land monasteries in Shanghai',
      'A Japanese program translating Chinese sūtras into English',
    ],
    correctIndex: 1,
    correctExplanation:
      'Beginning with Zhang Zhidong’s 1898 *Exhortation to Study* and accelerating under Republican modernizers (like Tai Shuangqiu in the late 1920s), *miaochan xingxue* threatened to confiscate monasteries nationwide as "useless superstition," compelling Taixu to prove Buddhism’s modern educational and social value.',
    teachingTakeaway:
      'Taixu’s *Renjian Fojiao* began as an urgent survival response to modernizing states seizing "unproductive" temples.',
    distractorAnalysis: {
      0: {
        trapName: 'Agent Reversal',
        whyTempting: 'Taixu *did* build modern Buddhist schools.',
        refutation: '*Miaochan xingxue* was a *secular state threat* against temples, which Taixu countered by building Buddhist-run schools himself.',
      },
      2: {
        trapName: 'Jurisdictional Absurdity',
        whyTempting: 'Tibet–China relations existed.',
        refutation: 'The Dalai Lama had zero jurisdiction over Shanghai Pure Land temples.',
      },
      3: {
        trapName: 'Linguistic Confusion',
        whyTempting: 'Meiji Japan influenced Chinese reform terms.',
        refutation: '*Miaochan xingxue* refers strictly to confiscating temple property for secular schools.',
      },
    },
  },
  {
    id: 'bmr-q-120',
    number: 120,
    tier: 'Intermediate',
    subfield: 'taixu-renjian-fojiao',
    topic: 'Taixu’s Awakening at Putuoshan',
    sourceAnchor: 'Taixu, Taixu zizhuan (Autobiography); Don Pittman, Toward a Modern Chinese Buddhism (2001)',
    stem: 'What intellectual influences shaped young Taixu’s reformist vision prior to his famous 1914–1917 three-year solitary confinement (*biguan*) at Putuoshan?',
    options: [
      'Victorian Anglican liturgy and Burmese *dry-insight* noting manuals',
      'Radical political-philosophical writings by Kang Youwei, Liang Qichao, Tan Sitong (*Renxue*), Zhang Taiyan, and European anarchism/socialism',
      'Tibetan Gelug debate manuals translated into Cantonese',
      'Exclusively silent contemplation with zero modern books',
    ],
    correctIndex: 1,
    correctExplanation:
      'Before his deep meditative and doctrinal retreat at Putuoshan (1914–1917), young Taixu read late-Qing reformers (Tan Sitong, Liang Qichao), Western sociology, and socialist/anarchist thinkers alongside revolutionary monk-comrades like Zongyang—fusing modern social revolution with Yogācāra and Huayan.',
    teachingTakeaway:
      'Taixu read Tan Sitong, Liang Qichao, and European political thought *before* retreating to Putuoshan to forge modern Chinese Buddhist philosophy.',
    distractorAnalysis: {
      0: {
        trapName: 'South Asian Swap',
        whyTempting: 'Burmese/Sri Lankan reforms ran parallel.',
        refutation: 'In the 1900s–1910s, Taixu was immersed in Chinese Republican reformism, not Burmese noting.',
      },
      2: {
        trapName: 'Regional Error',
        whyTempting: 'Taixu later valued Sino-Tibetan dialogue (Fazun).',
        refutation: 'Early Taixu read late-Qing reformist and anarchist Chinese translations, not Cantonese Gelug texts.',
      },
      3: {
        trapName: 'Anti-Intellectual Myth',
        whyTempting: 'Putuoshan *biguan* was solitary meditation.',
        refutation: 'Taixu was voraciously cosmopolitan in reading modern philosophy and science.',
      },
    },
  },
  {
    id: 'bmr-q-121',
    number: 121,
    tier: 'Basic',
    subfield: 'taixu-renjian-fojiao',
    topic: 'Wuchang Buddhist Institute & *Haichaoyin*',
    sourceAnchor: 'Wuchang Foxueyuan (est. 1922); Haichaoyin (est. 1920)',
    stem: 'What two flagship vehicles established by Master Taixu in 1920–1922 trained a generation of modern Chinese scholar-monks?',
    options: [
      'The Pali Text Society and the Maha Bodhi Journal',
      'The periodical *Haichaoyin* ("Sound of the Sea Tide," 1920) and the Wuchang Buddhist Institute (*Wuchang Foxueyuan*, 1922)',
      'The International Meditation Centre and Sixth Buddhist Council',
      'Tzu Chi University and Dharma Drum Mountain',
    ],
    correctIndex: 1,
    correctExplanation:
      'Founded by Taixu in 1920, *Haichaoyin* became the premier modernist Chinese Buddhist journal (still published today in Taiwan), while the Wuchang Buddhist Institute (1922) introduced desks, blackboards, comparative philosophy, and foreign languages into monastic education.',
    teachingTakeaway:
      'Modern seminaries (*foxueyuan*) and journals (*Haichaoyin*) succeeded where Taixu’s top-down monastic bureaucracy failed.',
    distractorAnalysis: {
      0: {
        trapName: 'Theravāda/South Asia Swap',
        whyTempting: 'Analogous modernist tools.',
        refutation: 'PTS (1881) and Maha Bodhi (1892) belong to London and Calcutta/Colombo.',
      },
      2: {
        trapName: 'Burmese Swap',
        whyTempting: '1950s institutions.',
        refutation: 'IMC and the Sixth Council were Burmese institutions.',
      },
      3: {
        trapName: 'Generational Jump',
        whyTempting: 'Both are Taixu’s descendants.',
        refutation: 'Tzu Chi and Dharma Drum were founded decades later in Taiwan (1966 / 1989).',
      },
    },
  },
  {
    id: 'bmr-q-122',
    number: 122,
    tier: 'Intermediate',
    subfield: 'taixu-renjian-fojiao',
    topic: 'Taixu’s "Three Revolutions" (*San da geming*)',
    sourceAnchor: 'Taixu, "Zhengli sengqie zhidu lun" & Don Pittman (2001)',
    stem: 'What were the three domains targeted by Taixu’s famous "Three Revolutions" (*san da geming*) for Chinese Buddhism?',
    options: [
      'Abolishing celibacy, eating meat, and closing all nunneries',
      'Revolution in organization (*jiaozhi*), monastic property (*jiaochan*), and doctrine/education (*jiaoli*)',
      'Replacing Chinese translations with Pāli, dismantling Pure Land, and outlawing vegetarianism',
      'Military revolution against Taiwan, Japan, and Burma',
    ],
    correctIndex: 1,
    correctExplanation:
      'Taixu aimed to end private hereditary temple ownership (*zisun miao*) by pooling property (*jiaochan*), creating a democratic national sangha council (*jiaozhi*), and modernizing curricula and human-world doctrine (*jiaoli*).',
    teachingTakeaway:
      'Notice Taixu never targeted celibate Vinaya vows—his Three Revolutions targeted feudal temple ownership, disorganized administration, and obsolete pedagogy.',
    distractorAnalysis: {
      0: {
        trapName: 'Meiji Japan Projection',
        whyTempting: 'Meiji Japan permitted married clergy and meat-eating.',
        refutation: 'Taixu staunchly defended Chinese monastic celibacy and vegetarian precepts.',
      },
      2: {
        trapName: 'Sectarian Invention',
        whyTempting: 'Modernists did study Pāli.',
        refutation: 'Taixu championed Chinese Mahāyāna canons and reinterpreted Pure Land for Earth rather than dismantling it.',
      },
      3: {
        trapName: 'Militaristic Fabrication',
        whyTempting: 'Uses the word "revolution" (*geming*).',
        refutation: '"Geming" meant internal institutional-doctrinal transformation, not warfare.',
      },
    },
  },
  {
    id: 'bmr-q-123',
    number: 123,
    tier: 'Intermediate',
    subfield: 'taixu-renjian-fojiao',
    topic: 'Critique of *Guishen Fojiao* ("Buddhism for Ghosts")',
    sourceAnchor: 'Taixu, "Rensheng fojiao de shuoming" (1928) & "Zenyang lai jianshe renjian fojiao" (1933)',
    stem: 'What practice was Master Taixu condemning when he derided late-imperial Chinese monasticism as *guishen fojiao* ("Buddhism for ghosts and spirits") or *siren fojiao* ("Buddhism for the dead")?',
    options: [
      'Studying Nāgārjuna’s *Mūlamadhyamakakārikā* in monastic seminaries',
      'Monks making their primary livelihood from commercialized funerary chanting and ghost-appeasement rites while neglecting ethical education and social compassion for the living',
      'Practicing silent *Chan* sitting meditation (*zuochan*)',
      'Teaching the Five Precepts to ordinary lay citizens',
    ],
    correctIndex: 1,
    correctExplanation:
      'By the early 20th century, many urban Chinese temples survived primarily by performing paid funeral liturgies (*jingchan*), reinforcing intellectual contempt that Buddhism was a morbid death-cult. Taixu urged shifting focus squarely to *rensheng* (human life) and *renjian* (this human world).',
    teachingTakeaway:
      'Taixu attacked *economic dependence on funeral commerce*, reclaiming Buddhism as a vibrant philosophy for living society.',
    distractorAnalysis: {
      0: {
        trapName: 'Target Inversion',
        whyTempting: 'Scholasticism can seem dry.',
        refutation: 'Taixu prized Mahāyāna philosophical study in his academies.',
      },
      2: {
        trapName: 'Practice Confusion',
        whyTempting: 'Taixu critiqued overly insular Chan quietism at times.',
        refutation: '*Guishen fojiao* specifically targeted paid funerary and spirit-placation commercialism.',
      },
      3: {
        trapName: 'Exact Opposite',
        whyTempting: 'Lay ethics sounds mundane.',
        refutation: 'Teaching the Five Precepts and Ten Good Deeds to living laity was the very core of Taixu’s *renjian* cure!',
      },
    },
  },
  {
    id: 'bmr-q-124',
    number: 124,
    tier: 'Advanced',
    subfield: 'taixu-renjian-fojiao',
    topic: 'Rensheng Fojiao vs. Renjian Fojiao',
    sourceAnchor: 'Taixu (1928, 1933); Yinshun, Qili qiji zhi renjian fojiao (1989)',
    stem: 'What subtle nuance distinguishes Taixu’s earlier phrase *rensheng fojiao* (人生佛教, "Buddhism for Human Life," c. 1928) from his 1933–1940s shift to *renjian fojiao* (人間佛教, "Buddhism for the Human World/Realm")?',
    options: [
      '*Rensheng* emphasized human moral-existential cultivation over death-rituals, while *renjian* expanded explicitly into building compassionate social institutions and purifying the *human realm* (*renjian jingtu*) in the Āgama sense',
      '*Rensheng* denied karma, whereas *renjian* embraced Daoist immortality elixirs',
      '*Rensheng* applied only to monks, whereas *renjian* expelled all monks from leadership',
      'The two terms have identical meanings in classical Pāli inscriptions',
    ],
    correctIndex: 0,
    correctExplanation:
      'While *rensheng fojiao* ("Buddhism for human life") contrasted living ethics against death/ghost rites (*siren/guishen*), *renjian fojiao* ("Buddhism in/for the human realm") foregrounded both *social/institutional world-building* and Yinshun’s canonical principle that Buddhas arise specifically in the human realm (*renjian*) among the six destinies.',
    teachingTakeaway:
      '*Rensheng* = life vs. funeral death; *Renjian* = this human world/society as the primary arena of Bodhisattva awakening.',
    distractorAnalysis: {
      1: {
        trapName: 'Doctrinal Fabrication',
        whyTempting: 'Daoism influenced medieval China.',
        refutation: 'Neither term rejected karma or adopted Daoist physical immortality pills.',
      },
      2: {
        trapName: 'Anti-Clerical Misreading',
        whyTempting: 'Lay roles grew under both.',
        refutation: 'Taixu never sought to expel celibate monastics from leadership.',
      },
      3: {
        trapName: 'Language Error',
        whyTempting: 'Both translate similarly in casual English.',
        refutation: 'They are modern Chinese terms (*rensheng* / *renjian*), not Pāli inscription phrases.',
      },
    },
  },
  {
    id: 'bmr-q-125',
    number: 125,
    tier: 'Intermediate',
    subfield: 'taixu-renjian-fojiao',
    topic: 'Ouyang Jingwu & The China Inner Studies Institute',
    sourceAnchor: 'Ouyang Jingwu, Zhina Neixueyuan (Nanjing, est. 1922); Eyal Aviv, Differentiating the Pearl from the Fish-Eye (2020)',
    stem: 'How did layman scholar Ouyang Jingwu’s China Inner Studies Institute (*Zhina Neixueyuan*, 1922) differ from Taixu’s reform project in Republican China?',
    options: [
      'Ouyang rejected all Buddhist scriptures in favor of Marxist historical materialism',
      'Ouyang spearheaded a fiercely critical *lay* Yogācāra philological renaissance questioning East Asian apocrypha (like the *Awakening of Faith*), whereas Taixu championed *monastic-led* doctrinal synthesis and social institution-building',
      'Ouyang moved to Colombo to join the Maha Bodhi Society',
      'Ouyang taught Mahāsī abdominal noting in Shanghai',
    ],
    correctIndex: 1,
    correctExplanation:
      'While Taixu and Ouyang both modernized Chinese Buddhism, Ouyang Jingwu’s Nanjing institute championed lay-led critical Sanskrit/Chinese Yogācāra (*Faxiang–Weishi*) scholarship—sharply critiquing the *Awakening of Faith* as conflating *tathatā* and *ālayavijñāna*—sparking fierce debates with Taixu’s monastic academy.',
    teachingTakeaway:
      'Republican China held *two* vibrant modernisms: Taixu’s monastic-led social-synthesizing reform and Ouyang Jingwu’s lay-led critical Yogācāra philology.',
    distractorAnalysis: {
      0: {
        trapName: 'Political Conflation',
        whyTempting: 'Republican China surged with Marxism.',
        refutation: 'Ouyang was a deeply devout Yogācāra Buddhist scholar, not a Marxist materialist.',
      },
      2: {
        trapName: 'Geographic Swap',
        whyTempting: 'Asian scholars exchanged letters.',
        refutation: 'Ouyang remained in Nanjing/Sichuan throughout his career.',
      },
      3: {
        trapName: 'Burmese Conflation',
        whyTempting: 'Both are 20th-century lay reformers.',
        refutation: 'Ouyang focused on Xuanzang/Dharmapāla Yogācāra texts, not Burmese *vipassanā*.',
      },
    },
  },
  {
    id: 'bmr-q-126',
    number: 126,
    tier: 'Advanced',
    subfield: 'taixu-renjian-fojiao',
    topic: 'Conservative Opposition: Yinguang & Yuanying',
    sourceAnchor: 'Jan Kiely, "Spreading the Dharma with the Mechanized Press"; Don Pittman (2001)',
    stem: 'Why did towering conservative Chinese masters like Pure Land patriarch Yinguang (1862–1940) and Abbot Yuanying oppose Taixu’s radical institutional reforms?',
    options: [
      'Because they believed Buddhism should merge with Confucian state ritual exclusively',
      'Yuanying defended traditional temple autonomy and lineage networks against Taixu’s centralized reformist bureaucracy, while Yinguang feared worldly activism diluted urgent *nianfo* liberation from *saṃsāra*',
      'Because Yinguang secretly supported *miaochan xingxue* temple confiscations',
      'Because both demanded converting Chinese monasteries to Tibetan Gelug rule',
    ],
    correctIndex: 1,
    correctExplanation:
      'Chinese Buddhism’s modernization wasn’t monochrome: Yinguang used modern printing brilliantly yet defended traditional Pure Land *saṃsāric* urgency against worldly distractions, while Yuanying mobilized conservative abbots inside the Chinese Buddhist Association to block Taixu’s organizational takeover.',
    teachingTakeaway:
      'Avoid teleological hindsight: in the 1920s–1930s, conservative Pure Land and Chan abbots commanded far wider traditional loyalty than Taixu.',
    distractorAnalysis: {
      0: {
        trapName: 'Confucian Confusion',
        whyTempting: 'Yinguang did praise filial morality (*xiaodao*).',
        refutation: 'Yinguang prioritized Amitābha’s Western Pure Land above Confucian statecraft.',
      },
      2: {
        trapName: 'Enemy Alliance Fabrication',
        whyTempting: 'Both opposed Taixu.',
        refutation: 'Yuanying fiercely fought *miaochan xingxue* temple seizures alongside Taixu on external defense.',
      },
      3: {
        trapName: 'Tradition Mix-up',
        whyTempting: 'Taixu helped establish a Sino-Tibetan college.',
        refutation: 'Yinguang and Yuanying were pure Chinese Pure Land and Chan/Tiantai conservatives.',
      },
    },
  },
  {
    id: 'bmr-q-127',
    number: 127,
    tier: 'Basic',
    subfield: 'taixu-renjian-fojiao',
    topic: 'Taixu’s Couplet on Human Perfection',
    sourceAnchor: 'Taixu, "Jiren chengfo de zhen xianshi" (Achieving Buddhahood Through Humanity)',
    stem: 'What does Taixu’s celebrated maxim *"Yang cheng Fodao, xian wan rende"* (仰止唯佛陀，完成在人格 — "Look up only to Buddhahood; completion lies in human character") articulate?',
    options: [
      'A secular rejection of Buddhahood as an unattainable fairy tale',
      'The foundational principle of *Renjian Fojiao* that moral perfection of human character (*rencheng*) within daily ethical relationships is the indispensable gateway to Bodhisattvahood and Buddhahood',
      'An argument that only Confucian emperors can become Buddhas',
      'A claim that meditating silently in mountain caves makes ethics unnecessary',
    ],
    correctIndex: 1,
    correctExplanation:
      'Taixu bridged Confucian-style moral seriousness and Mahāyāna soteriology by insisting that one cannot leap into celestial Buddhahood while neglecting concrete human integrity, social responsibility, and compassion (*rencheng* → *fohua*).',
    teachingTakeaway:
      'For Taixu, becoming fully human ethically is the launchpad—not the denial—of transcendent Buddhahood.',
    distractorAnalysis: {
      0: {
        trapName: 'Secular Reductionism',
        whyTempting: 'Focuses strongly on human character.',
        refutation: 'The first half explicitly looks upward to supreme Buddhahood (*Fodao*).',
      },
      2: {
        trapName: 'Imperial Anachronism',
        whyTempting: 'Emperors were no longer reigning in the 1920s.',
        refutation: 'Taixu wrote for Republican citizens, not Qing emperors.',
      },
      3: {
        trapName: 'Quietist Reversal',
        whyTempting: 'Traditional hermits lived in caves.',
        refutation: 'Taixu’s couplet directly rebuked ethics-neglecting escapism.',
      },
    },
  },
  {
    id: 'bmr-q-128',
    number: 128,
    tier: 'Basic',
    subfield: 'taixu-renjian-fojiao',
    topic: 'Ven. Cheng Yen & Tzu Chi Foundation (1966)',
    sourceAnchor: 'Ven. Cheng Yen, Tzu Chi Foundation (Hualien, est. 1966); C. Julia Huang, Charisma and Compassion (2009)',
    stem: 'Guided by her mentor Yinshun’s charge *"For Buddhism, for all sentient beings"*, how did Taiwanese nun Ven. Cheng Yen operationalize *Renjian Fojiao* through the Tzu Chi Foundation?',
    options: [
      'By building exclusive monastic debate colleges closed to female lay volunteers',
      'By mobilizing millions of lay volunteers (beginning with 30 housewives saving daily grocery coins in bamboo banks) into global medical care, hospitals, disaster relief, environmental recycling, and bone-marrow registries',
      'By banning hospital medicine in favor of *paritta* healing chants',
      'By requiring every volunteer to receive Tibetan Vajrayāna empowerment',
    ],
    correctIndex: 1,
    correctExplanation:
      'Ordained under Yinshun’s mentorship in 1963, Ven. Cheng Yen launched the Buddhist Compassion Relief Tzu Chi Foundation in Hualien (1966), transforming *Renjian Fojiao* into a massive grassroots humanitarian network integrating charity, medicine, education, and humanistic culture.',
    teachingTakeaway:
      'Tzu Chi represents Yinshun’s philosophy + Taixu’s *renjian* vision translated into hands-on lay female volunteer compassion.',
    distractorAnalysis: {
      0: {
        trapName: 'Gender & Access Inversion',
        whyTempting: 'Monastic seminaries existed.',
        refutation: 'Tzu Chi became world-famous specifically for empowering laywomen in active public compassion.',
      },
      2: {
        trapName: 'Medical Reversal',
        whyTempting: 'Some folk traditions relied on chants.',
        refutation: 'Tzu Chi built state-of-the-art modern hospitals across Taiwan.',
      },
      3: {
        trapName: 'Tradition Swap',
        whyTempting: 'Tibet and Taiwan later interacted.',
        refutation: 'Tzu Chi operates strictly within Taiwanese Chinese Mahāyāna *Renjian Fojiao*.',
      },
    },
  },
  {
    id: 'bmr-q-129',
    number: 129,
    tier: 'Intermediate',
    subfield: 'taixu-renjian-fojiao',
    topic: 'Master Hsing Yun & Fo Guang Shan (1967)',
    sourceAnchor: 'Master Hsing Yun, Humanistic Buddhism: Holding True to the Original Intents of Buddha; Stuart Chandler (2004)',
    stem: 'How did Master Hsing Yun’s Fo Guang Shan ("Buddha’s Light Mountain," est. 1967) distinctively institutionalize *Renjian Fojiao* globally?',
    options: [
      'Through centralized, large-scale cultural-educational infrastructure—universities, publishing houses, art museums, international lay chapters (BLIA), and accessible modern temples',
      'Through strict refusal to ever construct temples outside rural Kaohsiung mountains',
      'Through abolishing Pure Land chanting and *dāna* completely',
      'Through adopting Burmese Mahāsī noting as its sole practice',
    ],
    correctIndex: 0,
    correctExplanation:
      'Master Hsing Yun fused institutional scale with cultural accessibility—building universities (Fo Guang, Nan Hua, University of the West), global Buddha’s Light International Association (BLIA) lay chapters, and "Pure Land on Earth" mega-complexes designed to bring Dharma into everyday modern culture.',
    teachingTakeaway:
      'If Tzu Chi excels in medical-disaster charity, Fo Guang Shan excels in global cultural, university, and institutional outreach.',
    distractorAnalysis: {
      1: {
        trapName: 'Geographic Reversal',
        whyTempting: 'Fo Guang Shan began in rural Dashu, Kaohsiung.',
        refutation: 'It rapidly built major urban temples across Taiwan, North America (Hsi Lai Temple), Australia (Nan Tien), and Europe.',
      },
      2: {
        trapName: 'Practice Misattribution',
        whyTempting: 'Focuses heavily on social education.',
        refutation: 'Fo Guang Shan actively integrates Pure Land *nianfo*, Chan, and *sīla* within Humanistic Buddhism.',
      },
      3: {
        trapName: 'Technique Swap',
        whyTempting: 'Inter-Buddhist dialogue occurs at FGS.',
        refutation: 'FGS teaches Chinese Mahāyāna Chan/Pure Land/San-lun practices, not Burmese noting.',
      },
    },
  },
  {
    id: 'bmr-q-130',
    number: 130,
    tier: 'Intermediate',
    subfield: 'taixu-renjian-fojiao',
    topic: 'Master Sheng Yen & Dharma Drum Mountain (1989)',
    sourceAnchor: 'Master Sheng Yen, Footprints in the Snow; Jimmy Yu (2022)',
    stem: 'What distinctive synthesis characterizes Master Sheng Yen’s Dharma Drum Mountain (*Fagushan*, est. 1989) contribution to Taiwan’s *Renjian Fojiao* landscape?',
    options: [
      'Focusing exclusively on corporate wealth generation without meditation',
      'Integrating rigorous Japanese-trained academic Buddhology, dual Chan (*Linji/Caodong*) silent-illumination retreats, and "Protecting the Spiritual Environment" ecological ethics',
      'Rejecting Chan completely as a Northern distraction from Burmese Abhidhamma',
      'Banning graduate academic study among monastics',
    ],
    correctIndex: 1,
    correctExplanation:
      'A brilliant scholar-monk holding a Risshō University PhD (studying late-Ming master Ouyi Zhixu), Master Sheng Yen united academic rigor (Chung-Hwa Institute of Buddhist Studies), intensive Chan meditation (*huatou* and *mozhao* Silent Illumination), and *Renjian Fojiao* ecological and funeral reform ("Protecting the Spiritual Environment").',
    teachingTakeaway:
      'Dharma Drum shows how Taixu’s seminary ideal matured into PhD-level Buddhology married to authentic Chan contemplative rigor.',
    distractorAnalysis: {
      0: {
        trapName: 'Commercial Distortion',
        whyTempting: 'Taiwanese mega-temples draw huge donations.',
        refutation: 'Sheng Yen emphasized extreme simplicity, silent eco-burials, and anti-consumerism.',
      },
      2: {
        trapName: 'Lineage Inversion',
        whyTempting: 'Sheng Yen respected Theravāda deeply.',
        refutation: 'Sheng Yen was a Dharma heir in both Linji and Caodong Chan lineages.',
      },
      3: {
        trapName: 'Anti-Intellectual Inversion',
        whyTempting: 'Old Chan slogans mock book-learning.',
        refutation: 'Sheng Yen was the first Taiwanese master to earn a modern Buddhist doctorate in Japan and founded Dharma Drum University.',
      },
    },
  },
  {
    id: 'bmr-q-131',
    number: 131,
    tier: 'Advanced',
    subfield: 'taixu-renjian-fojiao',
    topic: 'Taixu’s *Pure Land in the Human World* (1926)',
    sourceAnchor: 'Taixu, "Jianshe renjian jingtu lun" (On Building a Pure Land in the Human World, 1926)',
    stem: 'Which classic Mahāyāna sūtra provided Taixu with the decisive canonical proof-text for *renjian jingtu* ("Pure Land in the Human World")?',
    options: [
      'The *Vimalakīrti Nirdeśa Sūtra* declaration: "When the Bodhisattva’s mind is pure, the Buddha-land is pure"',
      'The *Kathāvatthu* refutation of the *Pudgala*',
      'The *Āgama* narrative of King Ajātaśatru’s parricide',
      'The *Guhyasamāja Tantra* empowerment liturgy',
    ],
    correctIndex: 0,
    correctExplanation:
      'By appealing to *Vimalakīrti* Ch. 1 ("according to the purity of mind, the Buddha-field is pure") alongside the *Platform Sūtra*, Taixu proved that transforming human hearts and social institutions into a compassionate Pure Land on Earth stands inside orthodox Mahāyāna.',
    teachingTakeaway:
      '*Vimalakīrti*’s "pure mind = pure land" is the canonical hinge turning Pure Land eschatology into social reconstruction.',
    distractorAnalysis: {
      1: {
        trapName: 'Theravāda Text Swap',
        whyTempting: 'Important canonical text.',
        refutation: '*Kathāvatthu* is a Theravāda Abhidhamma polemic, not a Mahāyāna Pure Land blueprint.',
      },
      2: {
        trapName: 'Narrative Mismatch',
        whyTempting: 'Important in *Sāmaññaphala* and *Nirvāṇa* sūtras.',
        refutation: 'Ajātaśatru’s repentance does not articulate *renjian jingtu*.',
      },
      3: {
        trapName: 'Tantric Mismatch',
        whyTempting: 'Tantra transforms environments as mandalas.',
        refutation: 'Taixu’s 1926 essay specifically quoted the *Vimalakīrti Sūtra*, a centerpiece of Chinese lay-friendly Mahāyāna.',
      },
    },
  },
  {
    id: 'bmr-q-132',
    number: 132,
    tier: 'Expert',
    subfield: 'taixu-renjian-fojiao',
    topic: 'Sociological Critique of Taiwanese Humanistic Buddhism',
    sourceAnchor: 'Richard Madsen, Democracy’s Dharma (2007); André Laliberté (2004)',
    stem: 'What ambivalent sociological dynamic do scholars like Richard Madsen and André Laliberté note regarding Taiwan’s post-1987 Humanistic Buddhist giants (Tzu Chi, Fo Guang Shan, Dharma Drum)?',
    options: [
      'They openly advocated violent overthrow of Taiwan’s democratic government',
      'They cultivated remarkable civic virtue, charitable efficiency, and democratic transition stability—yet their harmonious, middle-class apolitical ethos often avoided structural critique of economic inequality or political authoritarianism',
      'They banned laywomen from serving on charity committees',
      'They refused to engage with Taiwan’s rapid democratization',
    ],
    correctIndex: 1,
    correctExplanation:
      'Madsen’s *Democracy’s Dharma* praises Taiwanese *Renjian Fojiao* organizations as pillars of civic trust and peaceful democratization, while noting how emphasis on personal gratitude, harmony, and apolitical charity can blur into conservative accommodation with corporate and state power.',
    teachingTakeaway:
      'Compare Taiwanese *Renjian Fojiao* (charitable harmony) with Ambedkarite *Navayāna* or Sulak Sivaraksa (structural political confrontation).',
    distractorAnalysis: {
      0: {
        trapName: 'Militant Reversal',
        whyTempting: 'Some religions backed revolutions.',
        refutation: 'Taiwan’s major Buddhist groups championed harmony and non-confrontational civic service.',
      },
      2: {
        trapName: 'Gender Reversal',
        whyTempting: 'Patriarchy existed historically.',
        refutation: 'Tzu Chi in particular relied overwhelmingly on laywomen’s leadership.',
      },
      3: {
        trapName: 'Withdrawal Myth',
        whyTempting: 'Monks avoided partisan campaigning mostly.',
        refutation: 'Madsen specifically argues they shaped Taiwan’s civic culture during democratization.',
      },
    },
  },
  {
    id: 'bmr-q-133',
    number: 133,
    tier: 'Intermediate',
    subfield: 'taixu-renjian-fojiao',
    topic: 'Taixu’s Global Vision (1928–1940)',
    sourceAnchor: 'Taixu’s 1928–1929 Europe/America Tour & 1939–1940 South/Southeast Asia Goodwill Mission',
    stem: 'What did Taixu accomplish during his 1928–1929 tour of Europe and North America and his 1939–1940 wartime goodwill mission to Burma, India, and Sri Lanka?',
    options: [
      'He became the first modern Chinese monastic leader to dialogue directly with European intellectuals (like Sylvain Lévi), propose a World Buddhist Institute in Paris, and build anti-imperial solidarity with South Asian Theravāda leaders',
      'He converted to French Catholicism in Paris and abandoned Wuhan',
      'He successfully persuaded Britain to hand Hong Kong to Fo Guang Shan',
      'He defeated Dharmapala in a public debate at Chicago in 1928',
    ],
    correctIndex: 0,
    correctExplanation:
      'Traveling widely in 1928–1929 (Paris, London, Berlin, New York) and leading a goodwill delegation across Burma, India (visiting Nehru/Gandhi/Tagore), and Ceylon during WWII, Taixu positioned modern Chinese Buddhism as an active participant in global pan-Buddhist diplomacy.',
    teachingTakeaway:
      'Taixu was China’s counterpart to Dharmapala and Soyen Shaku—taking Mahāyāna modernism directly onto the world stage.',
    distractorAnalysis: {
      1: {
        trapName: 'Apostasy Fabrication',
        whyTempting: 'He met Christian theologians.',
        refutation: 'Taixu sought mutual exchange to propagate Dharma globally, never converting.',
      },
      2: {
        trapName: 'Chronological & Political Fiction',
        whyTempting: 'Hong Kong became a Buddhist hub.',
        refutation: 'Fo Guang Shan wasn’t founded until 1967, twenty years after Taixu’s death.',
      },
      3: {
        trapName: 'Event Fabrication',
        whyTempting: 'Both were famous modernist leaders.',
        refutation: 'Dharmapala’s Chicago Parliament was 1893, and no Chicago debate occurred between them in 1928.',
      },
    },
  },
  {
    id: 'bmr-q-134',
    number: 134,
    tier: 'Advanced',
    subfield: 'taixu-renjian-fojiao',
    topic: 'Taixu on Yogācāra vs. Scientific Psychology',
    sourceAnchor: 'Taixu, "Faxiang Weishi xue" lectures; Erik Hammerstrom, The Science of Chinese Buddhism (2015)',
    stem: 'As Erik Hammerstrom documents, why did Master Taixu and Republican Chinese modernists rely heavily on *Yogācāra* (*Weishi*) when engaging modern Western science and psychology?',
    options: [
      'Because *Weishi* denies that mind exists altogether',
      'Because *Weishi*’s rigorous analytical taxonomy of eight consciousnesses, perception, and mental factors (*caitasika*) allowed Chinese modernists to engage empirical science critically while refuting reductive materialism',
      'Because *Weishi* manuscripts were written originally in Newtonian English',
      'Because Taixu believed *Weishi* was invented by Charles Darwin',
    ],
    correctIndex: 1,
    correctExplanation:
      'In Republican China, Yogācāra (*Weishi*) enjoyed a massive revival precisely because its razor-sharp epistemology and eight-consciousness phenomenology offered a sophisticated counter to both naive scientific materialism and vague poetic mysticism.',
    teachingTakeaway:
      'Notice the regional divergence: Theravāda modernists used *Abhidhamma* to match science; Chinese modernists used *Yogācāra/Weishi* (while Yinshun later shifted the anchor to *Madhyamaka*).',
    distractorAnalysis: {
      0: {
        trapName: 'Doctrine Inversion',
        whyTempting: 'Empty mind sounds similar.',
        refutation: '*Weishi* ("consciousness-only") analyzes mind exhaustively rather than denying it.',
      },
      2: {
        trapName: 'Absurd Anachronism',
        whyTempting: 'Modernists cited Newton and Einstein.',
        refutation: 'Xuanzang translated *Weishi* in 7th-century Tang China.',
      },
      3: {
        trapName: 'Biographical Absurdity',
        whyTempting: 'Taixu engaged evolutionary thought.',
        refutation: 'He traced *Weishi* to Maitreya, Asaṅga, Vasubandhu, and Xuanzang.',
      },
    },
  },
  {
    id: 'bmr-q-135',
    number: 135,
    tier: 'Basic',
    subfield: 'yinshun-neo-madhyamaka',
    topic: 'Ven. Yinshun’s Biographical Context',
    sourceAnchor: 'Yinshun, Pingfan de yisheng (An Ordinary Life); Marcus Bingenheimer (2004)',
    stem: 'Who was Ven. Yinshun (印順, 1906–2005), and what was his historical relationship to Master Taixu?',
    options: [
      'A Burmese meditation master who criticized Taixu’s seminary curriculum from Rangoon',
      'Taixu’s foremost scholar-disciple who relocated to Taiwan after 1949 and supplied *Renjian Fojiao* with a rigorous Neo-Madhyamaka and Āgama philosophical foundation',
      'A Japanese Kyoto School philosopher who rejected all Chinese Buddhism',
      'A Qing official who led the *miaochan xingxue* temple confiscations',
    ],
    correctIndex: 1,
    correctExplanation:
      'Initially trained at the Minnan and Wuchang institutes under Taixu’s circle and later editing Taixu’s Complete Works in Hong Kong and Taiwan, Yinshun became the intellectual titan of modern Taiwanese Buddhism—earning the honorific "Master’s Mentor" (*daoshi*) including mentoring Ven. Cheng Yen.',
    teachingTakeaway:
      'Taixu provided *Renjian Fojiao*’s visionary slogan and institutional blueprint; Yinshun gave it world-class critical philology and Madhyamaka rigor.',
    distractorAnalysis: {
      0: {
        trapName: 'Country & Lineage Error',
        whyTempting: 'Burma also revived early texts.',
        refutation: 'Yinshun was a Chinese Mahāyāna scholar-monk based in mainland China, Hong Kong, and Taiwan.',
      },
      2: {
        trapName: 'Japanese Philosophy Swap',
        whyTempting: 'Both critiqued *tathāgatagarbha* later (Critical Buddhism).',
        refutation: 'Yinshun was Chinese/Taiwanese, not a Kyoto School academic.',
      },
      3: {
        trapName: 'Role Reversal',
        whyTempting: 'Yinshun had a secular background in youth.',
        refutation: 'Yinshun ordained as a monk in 1930 and defended Buddhism all his life.',
      },
    },
  },
  {
    id: 'bmr-q-136',
    number: 136,
    tier: 'Intermediate',
    subfield: 'yinshun-neo-madhyamaka',
    topic: 'Yinshun’s Three Streams of Indian Mahāyāna',
    sourceAnchor: 'Yinshun, Yindu zhi Fojiao (1942) & Miaoyun ji panjiao treatises',
    stem: 'In Ven. Yinshun’s revisionist *panjiao* (doctrinal classification), what are the three great historical streams of Indian Mahāyāna Buddhism?',
    options: [
      'Pure Land, Chan, and Japanese Nichiren',
      '*Xingkong weiming lun* (Emptiness & Mere Designation / Madhyamaka), *Xuwang weishi lun* (Illusory Consciousness-Only / Yogācāra), and *Zhenchang weixin lun* (True Permanent Mind-Only / Tathāgatagarbha)',
      'Sautrāntika, Sarvāstivāda, and Mahāsāṃghika',
      'Vinaya, Sūtra, and Folk Devotion',
    ],
    correctIndex: 1,
    correctExplanation:
      'Yinshun grouped Indian Mahāyāna into three doctrinal paradigms: (1) *Xingkong weiming* (Prajñāpāramitā–Nāgārjuna), (2) *Xuwang weishi* (Asaṅga–Vasubandhu Yogācāra), and (3) *Zhenchang weixin* (*Tathāgatagarbha* / *Awakening of Faith*)—judging the first to be the philosophical apex.',
    teachingTakeaway:
      'Memorize Yinshun’s triad: *Xingkong weiming* (peak) → *Xuwang weishi* → *Zhenchang weixin* (provisional *upāya*).',
    distractorAnalysis: {
      0: {
        trapName: 'East Asian Sector Error',
        whyTempting: 'Important East Asian schools.',
        refutation: 'Yinshun’s three-stream taxonomy classified *Indian* Mahāyāna philosophical systems.',
      },
      2: {
        trapName: 'Nikāya Schools Error',
        whyTempting: 'Yinshun also wrote extensively on early sectarianism.',
        refutation: 'Those are pre-Mahāyāna Nikāya/Abhidharma schools, not his three Mahāyāna streams.',
      },
      3: {
        trapName: 'Piṭaka Confusion',
        whyTempting: 'Tripiṭaka has three baskets.',
        refutation: 'Yinshun’s *panjiao* distinguishes ontological paradigms, not textual baskets.',
      },
    },
  },
  {
    id: 'bmr-q-137',
    number: 137,
    tier: 'Expert',
    subfield: 'yinshun-neo-madhyamaka',
    topic: 'Inverting Huayan/Tiantai *Panjiao*',
    sourceAnchor: 'Yinshun, Panjiao essays; Whalen Lai, "The Three Jewels in China"',
    stem: 'Why was Yinshun’s decision to crown *Xingkong weiming lun* (Madhyamaka) above *Zhenchang weixin lun* (*Tathāgatagarbha*) an explosive reversal of traditional Chinese Buddhist *panjiao*?',
    options: [
      'Because Huayan and Tiantai traditionally treated Madhyamaka emptiness as an elementary "gateway" or "partial" teaching inferior to *Tathāgatagarbha* / *Awakening of Faith* "One Mind" perfection',
      'Because Chinese Buddhists historically banned Nāgārjuna’s *Mūlamadhyamakakārikā* as heretical',
      'Because Yinshun declared Huineng’s *Platform Sūtra* to be a Tibetan forgery',
      'Because Madhyamaka had never been translated into Chinese before 1949',
    ],
    correctIndex: 0,
    correctExplanation:
      'Classical Chinese *panjiao* (Fazang’s Huayan Five Teachings, Zongmi, Tiantai’s Four Teachings) ranked *śūnyatā* Madhyamaka as "Beginning" or "Common" teaching below "Final/Sudden" *Tathāgatagarbha* True Mind. Yinshun inverted that pyramid back toward Nāgārjuna and the Āgamas.',
    teachingTakeaway:
      'To appreciate Yinshun’s boldness, contrast Fazang’s Huayan pyramid (*Tathāgatagarbha* at top) directly against Yinshun’s (*Xingkong weiming* at top).',
    distractorAnalysis: {
      1: {
        trapName: 'Exaggeration Error',
        whyTempting: 'Madhyamaka was demoted in rank, not banned.',
        refutation: 'Kumārajīva and Sanlun revered Nāgārjuna deeply; Chinese schools subordinated rather than banned him.',
      },
      2: {
        trapName: 'Textual Fabrication',
        whyTempting: 'Yinshun actually studied Chan history critically (*Zhongguo Chanzong shi*, 1971).',
        refutation: 'He never called the *Platform Sūtra* a Tibetan forgery.',
      },
      3: {
        trapName: 'Historical Ignorance',
        whyTempting: 'Yinshun wrote a *Modern* Treatise on Madhyamaka.',
        refutation: 'Kumārajīva translated *MMK* (*Zhonglun*) in 409 CE.',
      },
    },
  },
  {
    id: 'bmr-q-138',
    number: 138,
    tier: 'Intermediate',
    subfield: 'yinshun-neo-madhyamaka',
    topic: 'Yinshun’s Critique of *Zhenchang Weixin* as *Ātman*-Adjacent',
    sourceAnchor: 'Yinshun, Rulaizang zhi yanjiu (1981) & Fofa gailun (1949)',
    stem: 'What primary doctrinal danger did Ven. Yinshun diagnose in East Asia’s heavy reliance on *Zhenchang weixin* (*Tathāgatagarbha* / *Awakening of Faith* "True Permanent Mind")?',
    options: [
      'It denied any possibility of enlightenment for laypeople',
      'By reifying emptiness into an immutable, eternal, intrinsically endowed cosmic Mind-substance, it drifted dangerously close to Brahmanical *Ātman–Brahman* eternalism and quietist withdrawal from history',
      'It encouraged strict atheistic materialism hostile to compassion',
      'It relied exclusively on the Pāli *Saṃyutta Nikāya*',
    ],
    correctIndex: 1,
    correctExplanation:
      'Yinshun argued that *Tathāgatagarbha* texts borrowed positive Upaniṣadic-sounding vocabulary (*nitya*, *ātman*, pure eternal matrix) as skillful outreach to those terrified of emptiness—but when Chinese Buddhism treated this as literal ultimate metaphysics, it compromised *anātman* and *pratītyasamutpāda*.',
    teachingTakeaway:
      'For Yinshun, mistaking a pedagogical comfort-bridge (*Tathāgatagarbha*) for ultimate reality invites *Ātman* back through the back door.',
    distractorAnalysis: {
      0: {
        trapName: 'Inversion of Buddha-Nature',
        whyTempting: 'Critiques often allege elitism.',
        refutation: 'Universal *Tathāgatagarbha* actually *promised* universal Buddhahood to all beings.',
      },
      2: {
        trapName: 'Ontology Reversal',
        whyTempting: 'Modern critiques warn against materialism.',
        refutation: 'Yinshun’s worry was the *opposite*—metaphysical eternalism/idealism, not materialism.',
      },
      3: {
        trapName: 'Source Confusion',
        whyTempting: 'Yinshun championed the Āgama.',
        refutation: 'The *Saṃyuktāgama* was Yinshun’s *antidote* to *Zhenchang weixin*, not its source.',
      },
    },
  },
  {
    id: 'bmr-q-139',
    number: 139,
    tier: 'Intermediate',
    subfield: 'yinshun-neo-madhyamaka',
    topic: 'Yinshun’s Recovery of the *Saṃyuktāgama* (*Za Ahanjing*)',
    sourceAnchor: 'Yinshun, Yuanshi Fojiao shengdian zhi jicheng (1971) & Za Ahanjing lun huibian',
    stem: 'Why did Ven. Yinshun devote immense scholarly labor to editing and championing the Chinese *Saṃyuktāgama* (*Za Ahanjing*, T99) inside a Mahāyāna environment?',
    options: [
      'To prove that Mahāyāna Buddhism was completely illegitimate and urge Chinese monks to convert to Sinhala Theravāda',
      'Because he identified the *Saṃyuktāgama* as the earliest stratum of *Buddhavacana*, whose dependent-origination core directly inspired Nāgārjuna’s *MMK* and grounds human-centered *Renjian Fojiao*',
      'Because it was the shortest text to memorize for monastic funerals',
      'Because it contained the secret blueprint for Wuchang seminary finances',
    ],
    correctIndex: 1,
    correctExplanation:
      'Long before Western Anglophone scholars embraced comparative *Āgama–Nikāya* studies, Yinshun proved through internal textual analysis that *Za Ahanjing* preserves the bedrock teachings of *skandhas*, *āyatanas*, and *pratītyasamutpāda*—showing Mahāyāna emptiness to be the organic defense of early Āgama Dharma.',
    teachingTakeaway:
      'Yinshun healed the false Chinese Mahāyāna–Hīnayāna rift by showing Nāgārjuna standing squarely atop the *Saṃyuktāgama*.',
    distractorAnalysis: {
      0: {
        trapName: 'Anti-Mahāyāna Trap',
        whyTempting: 'Conservatives accused Yinshun of "Hīnayāna bias."',
        refutation: 'Yinshun remained a lifelong Mahāyāna Bodhisattva theorist, critiquing Abhidharma literalism just as firmly.',
      },
      2: {
        trapName: 'Liturgical Absurdity',
        whyTempting: 'Funerals used short texts like *Amitābha Sūtra*.',
        refutation: '*Za Ahanjing* is 50 fascicles long and was virtually ignored in Chinese funerals.',
      },
      3: {
        trapName: 'Institutional Confusion',
        whyTempting: 'Taixu managed Wuchang.',
        refutation: '*Za Ahanjing* is an ancient canonical Āgama, not a modern financial plan.',
      },
    },
  },
  {
    id: 'bmr-q-140',
    number: 140,
    tier: 'Expert',
    subfield: 'yinshun-neo-madhyamaka',
    topic: 'Yinshun vs. Japanese Critical Buddhism',
    sourceAnchor: 'Yinshun, Rulaizang zhi yanjiu (1981); Matsumoto Shirō & Hakamaya Noriaki (Pruning the Bodhi Tree, 1997)',
    stem: 'Where does Ven. Yinshun’s critique of *Tathāgatagarbha* diverge sharply from the later Japanese *Hihan Bukkyō* (Critical Buddhism) thesis of Hakamaya Noriaki and Matsumoto Shirō?',
    options: [
      'Critical Buddhists embraced *Tathāgatagarbha* wholeheartedly while Yinshun called it non-Buddhist',
      'Critical Buddhists declared *tathāgatagarbha* (*dhātu-vāda*) to be outright "not Buddhism," whereas Yinshun defended it as an authentic, compassionate Mahāyāna *upāya* that must simply remain subordinate to Madhyamaka emptiness',
      'Yinshun argued *Tathāgatagarbha* came from Confucius, whereas Critical Buddhists traced it to Christian missionaries',
      'Critical Buddhists practiced Burmese noting while Yinshun practiced Goenka body-scanning',
    ],
    correctIndex: 1,
    correctExplanation:
      'Both detected quasi-substantialist *Ātman*-parallels in East Asian *tathāgatagarbha*. Yet Matsumoto and Hakamaya drew a stark exclusionary line ("*dhātu-vāda* is not Buddhism!"), whereas Yinshun applied Madhyamaka hermeneutics charitably—honoring *zhenchang weixin* as skillful provisional *upāya* while denying it ultimate status.',
    teachingTakeaway:
      'Nuance test: Hakamaya/Matsumoto = "Not Buddhism!"; Yinshun = "Valid provisional *upāya*, subordinate to *Xingkong weiming*."',
    distractorAnalysis: {
      0: {
        trapName: 'Exact Position Swap',
        whyTempting: 'Both names appear together in *tathāgatagarbha* debates.',
        refutation: 'Critical Buddhists were the *more extreme* exclusionists ("not Buddhism"), not the defenders.',
      },
      2: {
        trapName: 'Origin Fabrication',
        whyTempting: 'Cultural influence arguments exist.',
        refutation: 'Both traced *tathāgatagarbha* tensions to Indian *Ātman*/*Brahman* motifs and Chinese Daoist/metaphysical resonances.',
      },
      3: {
        trapName: 'Practice Mismatch',
        whyTempting: 'Mixes subfields.',
        refutation: 'Neither Japanese Critical Buddhists nor Yinshun practiced Burmese lay *vipassanā* retreats.',
      },
    },
  },
  {
    id: 'bmr-q-141',
    number: 141,
    tier: 'Advanced',
    subfield: 'yinshun-neo-madhyamaka',
    topic: 'Yinshun on *Fofa Gailun* & Conservative Backlash (1950s)',
    sourceAnchor: 'Yinshun, Fofa gailun (An Outline of Dharma, 1949); Stefania Travagnin',
    stem: 'What fierce controversy greeted Ven. Yinshun’s 1949 textbook *Fofa gailun* ("An Outline of the Buddha-Dharma") after it circulated in early 1950s Taiwan?',
    options: [
      'Traditionalist mainland-refugee monks and Kuomintang security circles accused him of "pro-communist materialism" and disrespecting Pure Land/bodhisattva devotion for grounding the Dharma in historical human conditions and criticizing mythic deification',
      'Taiwanese Pure Land masters unanimously named him Patriarch of Amitābha temples',
      'Japanese Zen scholars arrested him for publishing in Pāli',
      'The United Nations banned the book as anti-scientific',
    ],
    correctIndex: 0,
    correctExplanation:
      'During Taiwan’s White Terror (1953–1954), conservative monastics alarmed by Yinshun’s demythologizing historiography (e.g., interpreting cosmic *deva*/Pure Land motifs critically and stressing *Ekottarāgama* humanism) denounced *Fofa gailun* to KMT authorities as Marxist-tinged heresy, forcing Yinshun to write formal self-defenses.',
    teachingTakeaway:
      'Even in free-market Taipei, questioning cosmic myths and *Zhenchang* orthodoxy carried severe political peril during the 1950s White Terror.',
    distractorAnalysis: {
      1: {
        trapName: 'Acceptance Fantasy',
        whyTempting: 'Yinshun is universally honored today.',
        refutation: 'In 1953–1954, Pure Land conservatives vehemently attacked *Fofa gailun*—even leading to temporary suppression attempts.',
      },
      2: {
        trapName: 'Historical Timing Error',
        whyTempting: 'Japan ruled Taiwan until 1945.',
        refutation: 'By 1949–1954, Taiwan was under KMT rule, not Japanese rule, and *Fofa gailun* was in Chinese.',
      },
      3: {
        trapName: 'Institutional Absurdity',
        whyTempting: 'Book controversies happen.',
        refutation: 'The UN had nothing to do with *Fofa gailun*.',
      },
    },
  },
  {
    id: 'bmr-q-142',
    number: 142,
    tier: 'Intermediate',
    subfield: 'yinshun-neo-madhyamaka',
    topic: 'Yinshun’s Dual Guardrail: *Tianhua* vs. *Suhua*',
    sourceAnchor: 'Yinshun, Qili qiji zhi renjian fojiao (1989)',
    stem: 'In Yinshun’s *Qili qiji zhi renjian fojiao* (1989), what two opposite distortions threaten authentic Buddhism in the modern world?',
    options: [
      'Too much Pāli grammar and too many meditation cushions',
      '*Tianhua* / *Shenhua* (celestial/divine deification detaching Dharma into ghost-and-god escape) and *Suhua* (vulgar secularization stripping Dharma of transcendent wisdom into mere social clubs)',
      'Burmese dry-insight and Sri Lankan *pirivenas*',
      'Vegetarian cooking and monastic celibacy',
    ],
    correctIndex: 1,
    correctExplanation:
      'Yinshun steered *Renjian Fojiao* sharply between two cliffs: traditional *tianhua* ("celestialization/deification" forgetting human ethical urgency) and modernist *suhua* ("vulgar secularization" forgetting *anātman*, *śūnyatā*, and *nirvāṇic* liberation).',
    teachingTakeaway:
      '*Tianhua* loses the world; *suhua* loses the Dharma. Authentic *Renjian Fojiao* walks the Madhyamaka ridge between both.',
    distractorAnalysis: {
      0: {
        trapName: 'Trivialization Error',
        whyTempting: 'Refers to external forms.',
        refutation: 'Yinshun’s critique was deeply ontological and soteriological.',
      },
      2: {
        trapName: 'Geographic Mismatch',
        whyTempting: 'Theravāda reforms appear elsewhere in this suite.',
        refutation: 'Yinshun diagnosed internal Chinese/Taiwanese Mahāyāna tendencies.',
      },
      3: {
        trapName: 'Precepts Inversion',
        whyTempting: 'Some modernists debate diet/celibacy.',
        refutation: 'Yinshun strictly practiced vegetarianism and celibate monasticism all his life.',
      },
    },
  },
  {
    id: 'bmr-q-143',
    number: 143,
    tier: 'Expert',
    subfield: 'yinshun-neo-madhyamaka',
    topic: 'Why Emptiness (*Śūnyatā*) Empowers *Renjian Fojiao*',
    sourceAnchor: 'Yinshun, Zhongguan jinlun (1949), Ch. 1–3',
    stem: 'Philosophically, why did Yinshun insist in *Zhongguan jinlun* that *Prāsaṅgika* Madhyamaka (*pratītyasamutpāda ≡ śūnyatā*) supports engaged human ethics better than substantialist metaphysics?',
    options: [
      'Because if things are empty, moral actions have zero karmic consequences',
      'Because only if beings and social structures lack fixed, unchangeable intrinsic essence (*niḥsvabhāva*) is genuine transformation, learning, and societal healing causally possible',
      'Because Nāgārjuna proved that physical human suffering is merely an optical illusion with no empirical reality',
      'Because emptiness proves that an omnipotent God controls social history',
    ],
    correctIndex: 1,
    correctExplanation:
      'Echoing Nāgārjuna’s *MMK* 24 ("everything is possible when emptiness is possible"), Yinshun emphasized that non-substantiality means nothing—neither oppression, ignorance, nor ego—is frozen permanently; interdependence guarantees that compassionate human effort genuinely alters reality.',
    teachingTakeaway:
      'If oppression or defilement had *svabhāva* (fixed essence), social reform and awakening alike would be impossible; *śūnyatā* makes change possible.',
    distractorAnalysis: {
      0: {
        trapName: 'Nihilist Misreading of Emptiness',
        whyTempting: 'Classical *ucchedavāda* objection against Madhyamaka.',
        refutation: 'Yinshun explicitly counters nihilism by identifying emptiness strictly with causal *pratītyasamutpāda*.',
      },
      2: {
        trapName: 'Illusionist Distortion',
        whyTempting: 'Some confuse *māyopama* with denying pain.',
        refutation: 'Emptiness negates *svabhāva*, never conventional empirical suffering (*duḥkha*).',
      },
      3: {
        trapName: 'Theistic Interpolation',
        whyTempting: 'Substitutes divine providence.',
        refutation: 'Nāgārjuna and Yinshun categorically reject an eternal creator deity (*Īśvara*).',
      },
    },
  },
  {
    id: 'bmr-q-144',
    number: 144,
    tier: 'Intermediate',
    subfield: 'yinshun-neo-madhyamaka',
    topic: 'Yinshun’s Three Characteristics of *Yuanqi* (Dependent Origination)',
    sourceAnchor: 'Yinshun, Fofa gailun (1949) & Zhongguan jinlun (1949)',
    stem: 'In Yinshun’s *Zhongguan jinlun*, what three interlocking characteristics unfold from understanding dependent origination (*yuanqi*) in the human world?',
    options: [
      'Creation, preservation, and divine apocalypse',
      'Impermanence/no-self in time (*wuchang wuwo*), relational interdependence in space/community (*xiangyi xiangdai*), and peaceful non-substantiality (*nirvāṇa* / *jijing*)',
      'Caste hierarchy, royal patronage, and ghost appeasement',
      'Pure Land faith, mantra chanting, and *kuṇḍalinī* heat',
    ],
    correctIndex: 1,
    correctExplanation:
      'Yinshun analyzed *yuanqi* across three axes corresponding to the Three Dharma Seals: processual impermanence and *anātman* ("all conditioned things are impermanent / all dharmas are not-self") plus relational mutuality (*this arises because that arises*), culminating in nirvāṇic peace.',
    teachingTakeaway:
      'Yinshun maps *Pratītyasamutpāda* directly onto the Three Dharma Seals—turning Madhyamaka into an ecological and relational philosophy.',
    distractorAnalysis: {
      0: {
        trapName: 'Puranic Trimūrti Import',
        whyTempting: 'Threefold cosmic schemas sound familiar.',
        refutation: 'Creation/preservation/destruction is Hindu *Trimūrti* theology, alien to Yinshun.',
      },
      2: {
        trapName: 'Rejected Targets',
        whyTempting: 'All three appear in this suite.',
        refutation: 'Yinshun actively critiqued ghost rites and hierarchical exclusions.',
      },
      3: {
        trapName: 'Eclectic Mix-up',
        whyTempting: 'Other Buddhist streams exist.',
        refutation: 'Yinshun’s *Zhongguan jinlun* centers strictly on Madhyamaka *yuanqi* and Dharma Seals.',
      },
    },
  },
  {
    id: 'bmr-q-145',
    number: 145,
    tier: 'Advanced',
    subfield: 'yinshun-neo-madhyamaka',
    topic: 'Yinshun on Pure Land’s "Western Paradise" Origins',
    sourceAnchor: 'Yinshun, "Jingtu xinlun" (New Treatise on the Pure Land, 1951)',
    stem: 'In his controversial 1951 lecture "New Treatise on the Pure Land" (*Jingtu xinlun*), how did Yinshun interpret Amitābha and Pure Land devotion through historical-critical philology?',
    options: [
      'He declared that Amitābha is a purely historical 6th-century BCE king of Magadha',
      'He traced Sukhāvatī imagery to solar/symbolic aspirations of early Mahāyāna and argued that true Pure Land practice must cultivate *bodhicitta* and purify the human world rather than relying lazily on magical deathbed rescue',
      'He burned the *Smaller Sukhāvatīvyūha Sūtra* in public at Shandao Temple',
      'He urged Taiwanese Buddhists to worship the Sun instead of Śākyamuni',
    ],
    correctIndex: 1,
    correctExplanation:
      'In *Jingtu xinlun* (and *Initial Origins of Early Mahāyāna*), Yinshun respected *nianfo* mindfulness while historically contextualizing solar/celestial motifs in Amitābha’s infinite light and warning against escapist Pure Land passivity—igniting fierce outrage among traditional Pure Land devotees in Taiwan.',
    teachingTakeaway:
      'Yinshun applied modern historical-critical philology directly to East Asia’s most beloved devotional symbol—Amitābha’s Western Pure Land.',
    distractorAnalysis: {
      0: {
        trapName: 'Historicist Invention',
        whyTempting: 'Modernists historicize figures.',
        refutation: 'Yinshun recognized Amitābha as a symbolic cosmic Buddha, never a literal Magadhan king.',
      },
      2: {
        trapName: 'Iconoclastic Fiction',
        whyTempting: 'Conservatives burned *his* pamphlets figuratively in outrage.',
        refutation: 'Yinshun revered the Pure Land sūtras as valid Mahāyāna *upāya*.',
      },
      3: {
        trapName: 'Sun-Worship Reduction',
        whyTempting: 'Yinshun did note solar-light symbolism in *Amitābha* (Infinite Light).',
        refutation: 'He analyzed solar symbolism historically—never urging literal sun worship!',
      },
    },
  },
  {
    id: 'bmr-q-146',
    number: 146,
    tier: 'Basic',
    subfield: 'yinshun-neo-madhyamaka',
    topic: 'Ekottarāgama Dictum on Human Buddhahood',
    sourceAnchor: 'Ekottarāgama (Zengyi Ahanjing, T125); Yinshun, Fofa gailun (1949)',
    stem: 'Which canonical line from the Chinese Āgamas did Yinshun adopt as the scriptural motto of *Renjian Fojiao*?',
    options: [
      '"Only in the Tusita Heaven do Bodhisattvas attain full awakening"',
      '"All Buddhas emerge in the human world; none ever attain Buddhahood in the heavens" (*Zhufo jie chu renjian, zhong bu zai tian shang chengfo*)',
      '"Ritual funerals for ancestors are the highest perfection of wisdom"',
      '"Emptiness is identical to an eternal cosmic Self (*Ātman*)"',
    ],
    correctIndex: 1,
    correctExplanation:
      'Quoting this striking *Ekottarāgama* passage repeatedly, Yinshun proved from early scripture that human existence—with its unique mix of suffering and rational reflection—is the sole realm where full awakening matures, ruling out heavenly escapism.',
    teachingTakeaway:
      'One crisp Āgama line—"Buddhas arise in the human realm, never in heaven"—anchors Yinshun’s entire anti-deification humanism.',
    distractorAnalysis: {
      0: {
        trapName: 'Cosmological Reversal',
        whyTempting: 'Bodhisattvas wait in Tuṣita before final birth.',
        refutation: 'They must descend *into human birth* precisely because Buddhahood isn’t achieved in Tuṣita!',
      },
      2: {
        trapName: 'Taixu’s Foil',
        whyTempting: 'Common folk custom.',
        refutation: 'Both Taixu and Yinshun fought hard against reducing Dharma to ancestral funerals.',
      },
      3: {
        trapName: 'Vedāntic Error',
        whyTempting: 'Resembles *Zhenchang* drift.',
        refutation: 'Yinshun spent his career opposing *Ātman* reification.',
      },
    },
  },
  {
    id: 'bmr-q-147',
    number: 147,
    tier: 'Expert',
    subfield: 'yinshun-neo-madhyamaka',
    topic: 'Yinshun on Candrakīrti & Tsongkhapa Parallels',
    sourceAnchor: 'Yinshun, Zhongguan jinlun (1949) & Kong zhi tanjiu (1985)',
    stem: 'Which Indian Madhyamaka lineage did Ven. Yinshun align with most closely in *Zhongguan jinlun*—creating an intriguing cross-traditional resonance with Tibetan Gelug scholasticism?',
    options: [
      'Shentong (extrinsic-emptiness) absolutism',
      'Candrakīrti’s *Prāsaṅgika* Madhyamaka—insisting emptiness leaves no intrinsic nature (*svabhāva*) even conventionally, while sustaining robust conventional causal efficacy',
      'Bhāviveka’s *Svātantrika* insistence on autonomous real conventional *svalakṣaṇas*',
      'Vātsīputrīya personalism (*pudgalavāda*)',
    ],
    correctIndex: 1,
    correctExplanation:
      'Through reading Chinese translations alongside Tibetan-trained Chinese scholar Fazun (translator of Tsongkhapa’s *Lam rim chen mo*), Yinshun warmly appreciated Candrakīrti’s and Tsongkhapa’s *Prāsaṅgika* synthesis pairing radical *niḥsvabhāvatā* with dependable conventional causality.',
    teachingTakeaway:
      'Modern Sino-Tibetan translation exchange (via Fazun) helped Yinshun recover *Prāsaṅgika* subtlety inside Republican China!',
    distractorAnalysis: {
      0: {
        trapName: 'Tibetan Foil Error',
        whyTempting: 'Shentong parallels *tathāgatagarbha*.',
        refutation: 'Shentong corresponds to *Zhenchang weixin*, the very view Yinshun subordinated to *Xingkong weiming* (*Rangtong*).',
      },
      2: {
        trapName: 'Sub-School Swap',
        whyTempting: 'Bhāviveka is major Madhyamaka.',
        refutation: 'Yinshun sided decisively with *Prāsaṅgika* non-intrinsicness via Fazun’s Tsongkhapa translations.',
      },
      3: {
        trapName: 'Early Sectarian Trap',
        whyTempting: 'Pudgala debates existed.',
        refutation: 'Madhyamaka and Yinshun alike refute *pudgalavāda*.',
      },
    },
  },
  {
    id: 'bmr-q-148',
    number: 148,
    tier: 'Intermediate',
    subfield: 'yinshun-neo-madhyamaka',
    topic: 'Yinshun’s Impact on Modern Buddhist Historiography',
    sourceAnchor: 'Yinshun, Chuqi Dasheng Fojiao zhi qiyuan yu kaizhan (1981); Marcus Bingenheimer',
    stem: 'Why do contemporary Western and Japanese Buddhologists regard Yinshun’s 1981 *Origin and Development of Early Mahāyāna Buddhism* as a landmark alongside Western scholarship?',
    options: [
      'Because he proved Mahāyāna sūtras were all forged in 18th-century Taiwan',
      'Because working strictly inside monastic robes and Chinese/Āgama sources, he traced the historical evolution of Mahāyāna to post-parinirvāṇa stūpa-worship, Jātaka devotion, and monastic reflection on the Buddha’s ideal—years before similar Western theories',
      'Because he claimed Nāgārjuna lived in 500 BCE before Siddhārtha Gautama',
      'Because he translated the entire Pāli Canon into Korean hangul',
    ],
    correctIndex: 1,
    correctExplanation:
      'Independently anticipating (and paralleling) Akira Hirakawa and Gregory Schopen, Yinshun argued that early Mahāyāna did not drop from the sky at once: it emerged organically from mourning the historical Buddha, stūpa commemoration, Bodhisattva *avādana* tales, and *prajñā* contemplation.',
    teachingTakeaway:
      'Yinshun was simultaneously an orthodox Mahāyāna monk *and* a pioneering critical historian of Buddhism’s multi-layered origins.',
    distractorAnalysis: {
      0: {
        trapName: 'Date Fabrication',
        whyTempting: 'Critiques questioned sūtra authorship.',
        refutation: 'Mahāyāna sūtras clearly arose in ancient India around the 1st c. BCE–CE centuries.',
      },
      2: {
        trapName: 'Chronological Nonsense',
        whyTempting: 'Nāgārjuna is central to Yinshun.',
        refutation: 'Yinshun accurately dated Nāgārjuna to the 2nd–3rd centuries CE.',
      },
      3: {
        trapName: 'Linguistic Error',
        whyTempting: 'East Asian canons interact.',
        refutation: 'Yinshun published in classical and modern Mandarin Chinese.',
      },
    },
  },
  {
    id: 'bmr-q-149',
    number: 149,
    tier: 'Advanced',
    subfield: 'taixu-renjian-fojiao',
    topic: 'Taixu’s *Wuchang* Curriculum Reform',
    sourceAnchor: 'Don A. Pittman, Toward a Modern Chinese Buddhism (2001), Ch. 3',
    stem: 'What made the daily curriculum of Taixu’s Wuchang Buddhist Institute (1922) unprecedented in late-imperial Chinese monastic education?',
    options: [
      'It abolished all Buddhist sūtra classes to focus exclusively on military drills',
      'Alongside Yogācāra, Madhyamaka, Tiantai, and Huayan, monks studied Western philosophy, modern science, psychology, sociology, English/Japanese, and public lecturing in modern classrooms',
      'It mandated silent *vipassanā* noting for 16 hours daily with no books',
      'It taught exclusively Daoist internal alchemy',
    ],
    correctIndex: 1,
    correctExplanation:
      'Modeled after modern colleges with desks, blackboards, bell schedules, and comparative humanities alongside classical Buddhist *śāstras*, Wuchang trained articulate scholar-monks able to debate secular intellectuals on their own terms.',
    teachingTakeaway:
      'Changing monastic furniture (desks and blackboards) and adding Western philosophy transformed Chinese monastic self-confidence.',
    distractorAnalysis: {
      0: {
        trapName: 'Militarist Distortion',
        whyTempting: 'Some monks formed ambulance corps during WWII later.',
        refutation: 'Wuchang’s 1922 curriculum was scholarly, philosophical, and pastoral.',
      },
      2: {
        trapName: 'Burmese Swap',
        whyTempting: '16-hour schedules belong to intensive retreats.',
        refutation: 'Wuchang was an academic seminary, not a silent Burmese noting hall.',
      },
      3: {
        trapName: 'Tradition Confusion',
        whyTempting: 'Syncretism existed in folk China.',
        refutation: 'Taixu aimed to purify and modernize Mahāyāna Buddhism, not teach Daoist alchemy.',
      },
    },
  },
  {
    id: 'bmr-q-150',
    number: 150,
    tier: 'Expert',
    subfield: 'colonial-textualization',
    topic: 'Comparing Textualization Across South and East Asia',
    sourceAnchor: 'Philip Almond (1988); Donald Lopez (1995); Yinshun (1971)',
    stem: 'Compare how 19th-century European "textualization" and Ven. Yinshun’s 20th-century return to the *Saṃyuktāgama* differed in their use of early Buddhist texts.',
    options: [
      'Both rejected all Mahāyāna teachings as completely non-Buddhist',
      'European textualists privileged ancient Pāli texts to *dismiss* living Asian ritual and Mahāyāna as degenerate, whereas Yinshun recovered the *Saṃyuktāgama* specifically to show Nāgārjuna’s *Mahāyāna* emptiness as its living continuation supporting contemporary social ethics',
      'European textualists championed *Tathāgatagarbha*, while Yinshun championed Burmese *vipassanā*',
      'There is no difference whatsoever; Yinshun simply translated Rhys Davids’s PTS introductions word-for-word',
    ],
    correctIndex: 1,
    correctExplanation:
      'Both turned to the earliest sūtra strata—creating a striking superficial parallel. Yet Victorian Orientalists used Pāli texts to *freeze* "pure Buddhism" in antiquity and devalue Mahāyāna, whereas Yinshun bridged *Saṃyuktāgama* directly to Nāgārjuna and *Renjian Fojiao* to revitalize Mahāyāna from within.',
    teachingTakeaway:
      'Returning to early texts doesn’t dictate one outcome: Rhys Davids used early strata to critique Mahāyāna; Yinshun used early strata to ground Mahāyāna.',
    distractorAnalysis: {
      0: {
        trapName: 'Overgeneralization Error',
        whyTempting: 'Both valued early sūtras.',
        refutation: 'Yinshun was a devout Mahāyāna scholar defending Madhyamaka and the Bodhisattva path.',
      },
      2: {
        trapName: 'Position Scramble',
        whyTempting: 'Mixes up schools.',
        refutation: 'European textualists ignored or disliked *Tathāgatagarbha*, and Yinshun was not a Burmese *vipassanā* teacher.',
      },
      3: {
        trapName: 'Derivative Erasure',
        whyTempting: 'Modern Chinese scholars did read Japanese/Western philology.',
        refutation: 'Yinshun developed an original Chinese-language *Āgama–Madhyamaka* synthesis deeply anchored in *Taishō* sources.',
      },
    },
  },
];
