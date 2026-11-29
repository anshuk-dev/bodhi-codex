import type { ExamQuestion } from '../../../types/philosophy.ts';

export const questionsPart1: ExamQuestion[] = [
  {
    id: 'anl-q051',
    number: 51,
    tier: 'Basic',
    subfield: 'south-asian-dalit-antecedents',
    topic: 'Oru Paisa Tamilan (1907)',
    sourceAnchor: 'Iyothee Thass, Oru Paisa Tamilan / Tamilan (1907–1914)',
    stem: 'What was the name of the influential Tamil weekly launched by Iyothee Thass in 1907 to propagate anti-caste Buddhism and Paraiyar emancipation?',
    options: [
      'Oru Paisa Tamilan (later Tamilan)',
      'Mooknayak',
      'Prabuddha Bhārata',
      'The Maha Bodhi',
    ],
    correctIndex: 0,
    correctExplanation:
      'Iyothee Thass launched Oru Paisa Tamilan ("One-Paisa Tamilian," later renamed Tamilan) in June 1907 from Madras—making it a foundational print organ of subaltern anti-caste Buddhism in South Asia.',
    teachingTakeaway:
      'Print journalism was central to Dalit-Buddhist mobilization from Iyothee Thass (1907) to Ambedkar’s Mooknayak (1920) and Prabuddha Bhārata (1956).',
    distractorAnalysis: {
      1: {
        trapName: 'Ambedkar Periodical Substitution',
        whyTempting: 'Mooknayak ("Leader of the Dumb") was a famous Dalit periodical.',
        refutation: 'Mooknayak was launched by B. R. Ambedkar in Marathi in 1920, not by Iyothee Thass in Tamil in 1907.',
      },
      2: {
        trapName: '1956 Renaming Anachronism',
        whyTempting: 'Prabuddha Bhārata was Ambedkar’s 1956 Buddhist periodical.',
        refutation: 'Ambedkar renamed Janata to Prabuddha Bhārata in February 1956—nearly fifty years after Oru Paisa Tamilan.',
      },
      3: {
        trapName: 'Sri Lankan Revival Organ Mix-up',
        whyTempting: 'The Maha Bodhi journal was active in Calcutta by the 1890s.',
        refutation: 'The Maha Bodhi was founded in English by Anagārika Dharmapala, whereas Iyothee Thass edited the Tamil Oru Paisa Tamilan.',
      },
    },
  },
  {
    id: 'anl-q052',
    number: 52,
    tier: 'Intermediate',
    subfield: 'south-asian-dalit-antecedents',
    topic: 'Sakya Buddhist Society Network',
    sourceAnchor: 'G. Aloysius, Religion as Emancipatory Identity (1998)',
    stem: 'Beyond Madras city, which industrial and diasporic hubs hosted active branches of Iyothee Thass’s Sakya Buddhist Society in the early twentieth century?',
    options: [
      'Lahore and Peshawar',
      'Kolar Gold Fields (Karnataka), Bangalore, and Rangoon (Burma)',
      'Lhasa and Kathmandu',
      'Kyoto and Colombo only',
    ],
    correctIndex: 1,
    correctExplanation:
      'Migrating Tamil Dalit laborers carried Sakya Buddhist branches to the Kolar Gold Fields, Bangalore, Secunderabad, and overseas to Rangoon and South Africa—turning Iyothee Thass’s movement into a trans-regional subaltern network.',
    teachingTakeaway:
      'Tamil working-class mobility spread Sakya Buddhism across Mysore’s mines and colonial Burma decades before 1956.',
    distractorAnalysis: {
      0: {
        trapName: 'Northwest Frontier Confusion',
        whyTempting: 'Gandhāra was an ancient Buddhist center.',
        refutation: 'Sakya Buddhist branches followed Tamil migrant networks in South India and Burma, not Punjab/NWFP.',
      },
      2: {
        trapName: 'Himalayan Misplacement',
        whyTempting: 'Kathmandu hosted Ambedkar in 1956.',
        refutation: 'Neither Lhasa nor Kathmandu hosted Tamil Sakya Buddhist branches.',
      },
      3: {
        trapName: 'Foreign Capital Guess',
        whyTempting: 'Iyothee Thass took refuge in Colombo in 1898.',
        refutation: 'His working-class branches thrived inside Kolar Gold Fields, Bangalore, and Rangoon.',
      },
    },
  },
  {
    id: 'anl-q053',
    number: 53,
    tier: 'Advanced',
    subfield: 'south-asian-dalit-antecedents',
    topic: 'Iyothee Thass on Tirukkuṛaḷ & Tamil Classics',
    sourceAnchor: 'Iyothee Thass, Tamilan Essays on Tiruvaḷḷuvar',
    stem: 'How did Iyothee Thass interpret classical Tamil ethical texts like Tiruvaḷḷuvar’s Tirukkuṛaḷ in his anti-caste Buddhist hermeneutics?',
    options: [
      'He dismissed Tirukkuṛaḷ as an irredeemable Brahmanical Smṛti manual.',
      'He read Tiruvaḷḷuvar as a Buddhist sage whose Tirukkuṛaḷ preserved egalitarian Śramaṇa–Bauddha morality prior to Brahmanical distortion.',
      'He argued Tirukkuṛaḷ was translated from Portuguese Jesuit catechisms.',
      'He restricted Tirukkuṛaḷ exclusively to celibate forest bhikkhus.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Iyothee Thass claimed Tiruvaḷḷuvar was an egalitarian Tamil Buddhist thinker and interpreted Tamil classics and festivals (like Pongal and Deepavali) as originally Buddhist traditions later co-opted by Brahminism.',
    teachingTakeaway:
      'Reclaiming vernacular classics as suppressed Buddhist wisdom gave Tamil Dalits cultural ownership over Tamil civilization.',
    distractorAnalysis: {
      0: {
        trapName: 'Anti-Classical Overgeneralization',
        whyTempting: 'Ambedkar criticized Sanskrit Śāstras sharply.',
        refutation: 'Iyothee Thass sharply distinguished Sanskrit Dharmaśāstra from Tamil ethical works like Tirukkuṛaḷ.',
      },
      2: {
        trapName: 'Colonial Missionary Distortion',
        whyTempting: 'G. U. Pope translated Tirukkuṛaḷ in 1886 and noted universal ethical parallels.',
        refutation: 'Iyothee Thass firmly rejected missionary origin myths and traced Tirukkuṛaḷ to ancient Tamil Buddhism.',
      },
      3: {
        trapName: 'Monastic Restriction Error',
        whyTempting: 'Confuses householder chapters (*Illara-iyal*) with monastic rules.',
        refutation: 'Tirukkuṛaḷ explicitly celebrates ethical household life, ideal for lay Sakya Buddhists.',
      },
    },
  },
  {
    id: 'anl-q054',
    number: 54,
    tier: 'Intermediate',
    subfield: 'south-asian-dalit-antecedents',
    topic: 'P. Lakshmi Narasu’s Scientific Buddhism',
    sourceAnchor: 'P. Lakshmi Narasu, The Essence of Buddhism (1907) & A Study of Caste (1922)',
    stem: 'Why was Madras physics professor P. Lakshmi Narasu’s The Essence of Buddhism (1907) uniquely attractive to Dr. Ambedkar compared to European Orientalist surveys?',
    options: [
      'Because Narasu defended caste hierarchy as ecologically balanced',
      'Because Narasu combined rigorous scientific rationalism, non-theism, and explicit anti-caste egalitarianism from within an Indian reformist circle linked to Iyothee Thass',
      'Because Narasu argued Buddhism was merely a devotional branch of Śaṅkara’s Advaita Vedānta',
      'Because Narasu advocated violent revolutionary seizure of British colleges',
    ],
    correctIndex: 1,
    correctExplanation:
      'Working alongside Iyothee Thass in Madras, Narasu presented Buddhism as a strictly non-theistic, scientifically compatible morality that dismantled caste and gender subordination—directly anticipating Book III of Ambedkar’s TBHD.',
    teachingTakeaway:
      'Narasu supplied the intellectual bridge connecting Madras Dalit activism and modern scientific-constitutional ethics.',
    distractorAnalysis: {
      0: {
        trapName: 'Apologetic Inversion',
        whyTempting: 'Other Indian writers defended varṇa.',
        refutation: 'Narasu also authored A Study of Caste (1922) attacking caste root and branch.',
      },
      2: {
        trapName: 'Neo-Vedānta Confusion',
        whyTempting: 'Swami Vivekananda and S. Radhakrishnan assimilated Buddhism to Advaita.',
        refutation: 'Narasu explicitly rejected Ātman, Brahman, and creator-god metaphysics.',
      },
      3: {
        trapName: 'Militant Fabrication',
        whyTempting: 'Uses anti-colonial language.',
        refutation: 'Narasu was an academic physicist and civic rationalist, not an armed revolutionary.',
      },
    },
  },
  {
    id: 'anl-q055',
    number: 55,
    tier: 'Intermediate',
    subfield: 'south-asian-dalit-antecedents',
    topic: 'Iyothee Thass & Census Politics',
    sourceAnchor: 'Iyothee Thass, Memorandum to the 1911 Census Commissioner; Tamilan',
    stem: 'What radical demand did Iyothee Thass’s Sakya Buddhist Society press upon colonial census authorities in 1911?',
    options: [
      'To register Paraiyars as high-caste Vaiśyas within Hinduism',
      'To stop classifying Paraiyars automatically as "Hindus" and record them instead as "Casteless Dravidians" / Buddhists',
      'To abolish the decennial census across Madras Presidency',
      'To list Tamil Brahmins as Buddhists against their will',
    ],
    correctIndex: 1,
    correctExplanation:
      'Recognizing that inflating the "Hindu majority" via oppressed communities strengthened upper-caste Congress dominance, Iyothee Thass urged census officials to enumerate Paraiyars as Buddhists / Casteless Dravidians rather than Hindus.',
    teachingTakeaway:
      'Contesting automatic "Hindu" enumeration in the census began with Iyothee Thass in 1911, foreshadowing Ambedkar’s 1930s political battles.',
    distractorAnalysis: {
      0: {
        trapName: 'Sanskritization Trap',
        whyTempting: 'Some intermediate castes petitioned for higher varṇa status in colonial censuses.',
        refutation: 'Iyothee Thass rejected varṇa climbing entirely and demanded exit from the Hindu label.',
      },
      2: {
        trapName: 'Abolitionist Nonsense',
        whyTempting: 'Confuses contesting categories with opposing data collection.',
        refutation: 'Iyothee Thass used census records strategically to prove Paraiyars’ distinct non-Hindu identity.',
      },
      3: {
        trapName: 'Absurd Reversal',
        whyTempting: 'Random inversion.',
        refutation: 'He sought accurate self-identification for Dalits, not reclassifying Brahmins.',
      },
    },
  },
  {
    id: 'anl-q056',
    number: 56,
    tier: 'Advanced',
    subfield: 'south-asian-dalit-antecedents',
    topic: 'Dharmananda Kosambi’s Scholarly Profile',
    sourceAnchor: 'Dharmananda Kosambi, Bhagavān Buddha (1940); Meera Kosambi (2010)',
    stem: 'Why was Dharmananda Kosambi’s Marathi biography Bhagavān Buddha (1940) methodologically decisive for Ambedkar’s later Buddhist reconstruction?',
    options: [
      'It translated Tibetan Kalacakra Tantras into Marathi verse.',
      'Grounded in deep Pāli philology (including editing Visuddhimagga at Harvard), Kosambi stripped away supernatural hagiography to highlight the Buddha’s confrontation with social conflict, animal sacrifice, and clan warfare.',
      'It argued that Siddhārtha Gautama never existed historically.',
      'It defended hereditary varṇa as a precondition for monastic ordination.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Trained across Sri Lanka, Burma, and Harvard (collaborating with Lanman and Woods on Visuddhimagga), Kosambi brought world-class Pāli expertise to Marathi readers—demystifying miracles and elevating the Rohiṇī River conflict.',
    teachingTakeaway:
      'Kosambi united elite Pāli philology with rationalist social history—giving Ambedkar credible textual footing.',
    distractorAnalysis: {
      0: {
        trapName: 'Tantric Confusion',
        whyTempting: 'Mentions a real Buddhist tradition.',
        refutation: 'Kosambi specialized in Pāli Theravāda texts, not Tibetan Tantra.',
      },
      2: {
        trapName: 'Mythicism Error',
        whyTempting: 'Some 19th-century skeptics doubted historical founders.',
        refutation: 'Kosambi intensely sought the *historical* social Buddha inside the Pāli canon.',
      },
      3: {
        trapName: 'Varṇa Distortion',
        whyTempting: 'Inverts Kosambi’s actual position.',
        refutation: 'Kosambi celebrated the Buddha’s openness to all castes and anti-ritual ethics.',
      },
    },
  },
  {
    id: 'anl-q057',
    number: 57,
    tier: 'Intermediate',
    subfield: 'south-asian-dalit-antecedents',
    topic: 'Rahul Sankrityayan & Anti-Caste Rationalism',
    sourceAnchor: 'Rahul Sankrityayan, Bauddha Darśana; Volgā se Gaṅgā',
    stem: 'How did Hindi polymath Rahul Sankrityayan complement the pre-1956 Indian Buddhist intellectual climate alongside Bodhanand and Kosambi?',
    options: [
      'By discouraging Indian scholars from reading Sanskrit or Tibetan Buddhist logic',
      'By recovering ancient Sanskrit Buddhist philosophical manuscripts from Tibet and articulating a rationalist, egalitarian Buddhist-Marxist synthesis in Hindi',
      'By leading orthodox campaigns to preserve Manusmṛti in Banaras',
      'By insisting only Sri Lankan monks could teach Dhamma in India',
    ],
    correctIndex: 1,
    correctExplanation:
      'Rahul Sankrityayan’s heroic expeditions to Tibet recovered key Pramāṇa works (like Dharmakīrti’s Pramāṇavārttika), while his Hindi writings bridged Buddhist rationalism and anti-feudal socialism—enriching North India’s pre-1956 intellectual milieu.',
    teachingTakeaway:
      'Sankrityayan’s Hindi rationalist-Buddhist corpus helped prepare North India for dialogues between Buddhism and Marxism.',
    distractorAnalysis: {
      0: {
        trapName: 'Anti-Textual Inversion',
        whyTempting: 'Swaps recovery with suppression.',
        refutation: 'Sankrityayan famously risked his life crossing into Tibet specifically to rescue Sanskrit Buddhist manuscripts.',
      },
      2: {
        trapName: 'Orthodox Reversal',
        whyTempting: 'He was born into an orthodox Brahmin family (Kedarnath Pandey).',
        refutation: 'He renounced orthodoxy completely, became a Buddhist monk (then Marxist), and attacked caste.',
      },
      3: {
        trapName: 'Foreign-Monopoly Fabrication',
        whyTempting: 'Sinhala monks led early Maha Bodhi work.',
        refutation: 'Sankrityayan championed indigenous Indian Buddhist scholarship in Hindi.',
      },
    },
  },
  {
    id: 'anl-q058',
    number: 58,
    tier: 'Expert',
    subfield: 'south-asian-dalit-antecedents',
    topic: 'Sumangala Thera & 1898 Colombo Ordination',
    sourceAnchor: 'G. Aloysius (1998); Tamilan Reports on 1898',
    stem: 'Why was Iyothee Thass’s 1898 voyage to Colombo to receive Pañcaśīla from Ven. Hikkaḍuvē Sumaṅgala Thera strategically significant for Tamil Dalit Buddhism?',
    options: [
      'It secured British knighthoods for Sakya Buddhist leaders.',
      'It connected Madras Paraiyar emancipation to recognized Theravāda monastic lineage while allowing Iyothee Thass to establish autonomous lay Sakya societies back in Tamil Nadu.',
      'It forced Tamil converts to abandon Tamil and adopt Sinhala exclusively.',
      'It convinced Iyothee Thass to endorse the Puruṣasūkta four-varṇa myth.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Receiving Pañcaśīla from the renowned Sri Lankan scholar-monk Sumaṅgala Thera conferred canonical recognition on the Madras movement—mirroring Ambedkar’s later decision to take refuge from U Chandramani Mahasthavir before leading mass lay initiation.',
    teachingTakeaway:
      'Both Iyothee Thass (1898) and Ambedkar (1956) paired recognized Theravāda initiation with autonomous Dalit lay leadership.',
    distractorAnalysis: {
      0: {
        trapName: 'Imperial Honor Fabrication',
        whyTempting: 'Colonial context bait.',
        refutation: 'Iyothee Thass sought canonical legitimacy for Dalit dignity, never British titles.',
      },
      2: {
        trapName: 'Linguistic Erasure Myth',
        whyTempting: 'Sri Lankan monks used Sinhala and Pāli.',
        refutation: 'Upon returning, Iyothee Thass conducted Sakya rituals and journalism predominantly in *Tamil*.',
      },
      3: {
        trapName: 'Vedic Re-absorption Nonsense',
        whyTempting: 'Completely contradicts Iyothee Thass’s mission.',
        refutation: 'Iyothee Thass rejected Puruṣasūkta fiercely throughout his life.',
      },
    },
  },
  {
    id: 'anl-q059',
    number: 59,
    tier: 'Intermediate',
    subfield: 'south-asian-dalit-antecedents',
    topic: 'Iyothee Thass’s Re-reading of Festivals',
    sourceAnchor: 'Iyothee Thass, Essays in Oru Paisa Tamilan',
    stem: 'How did Iyothee Thass’s Oru Paisa Tamilan reinterpret popular Indian festivals like Deepavali and Pongal?',
    options: [
      'As strictly modern British industrial holidays',
      'As corrupted commemorations of ancient Buddhist events (such as the Buddha’s victory over Māra or harvest gratitude) overlaid by Brahmanical Purāṇic myths',
      'As secret Vedic fire-sacrifices reserved exclusively for Brahmins',
      'As festivals imported from Tibetan monasteries in the 18th century',
    ],
    correctIndex: 1,
    correctExplanation:
      'In his Pūrva Bauddha counter-historiography, Iyothee Thass re-narrated folk festivals like Deepavali (connected to oil/enlightenment traditions) as originally Buddhist celebrations obscured by Purāṇic storytelling.',
    teachingTakeaway:
      'Subaltern counter-historiography contested Brahmanism not only in philosophy, but in calendar, festival, and everyday folk memory.',
    distractorAnalysis: {
      0: {
        trapName: 'Modernist Chronology Error',
        whyTempting: 'Misses the ancient-reclamation strategy.',
        refutation: 'Iyothee Thass argued they were *ancient* Buddhist traditions corrupted over centuries.',
      },
      2: {
        trapName: 'Brahmanical Concession Trap',
        whyTempting: 'Standard Hindu explanations tie Deepavali to Purāṇic legends.',
        refutation: 'Iyothee Thass rejected Purāṇic ownership of popular Tamil festivals.',
      },
      3: {
        trapName: 'Tibetan Import Nonsense',
        whyTempting: 'Random geographic swap.',
        refutation: 'His thesis rooted these festivals in ancient Tamil Buddhist civilization.',
      },
    },
  },
  {
    id: 'anl-q060',
    number: 60,
    tier: 'Basic',
    subfield: 'south-asian-dalit-antecedents',
    topic: 'Ambedkar’s 1948 Preface to Narasu',
    sourceAnchor: 'B. R. Ambedkar, Preface to 3rd ed. of P. Lakshmi Narasu’s The Essence of Buddhism (1948)',
    stem: 'What did Dr. Ambedkar announce in his 1948 Preface to P. Lakshmi Narasu’s The Essence of Buddhism regarding his own literary plans?',
    options: [
      'That he had abandoned writing about Buddhism to focus solely on Sanskrit poetry',
      'That while Narasu’s book was the best available introduction, Ambedkar himself was working on a life and philosophy of the Buddha (which later became The Buddha and His Dhamma)',
      'That Narasu had secretly converted to Arya Samaj before his death',
      'That Buddhism was unsuitable for modern constitutional democracies',
    ],
    correctIndex: 1,
    correctExplanation:
      'In the 1948 Preface, Ambedkar praised Narasu’s 1907 book as the finest available work on Buddhism while noting his own ongoing project to write a comprehensive, accessible biography and gospel of the Buddha for the modern world.',
    teachingTakeaway:
      'The 1948 Narasu Preface marks the public bridge between Ambedkar’s reading of Madras antecedents and the drafting of TBHD.',
    distractorAnalysis: {
      0: {
        trapName: 'Absurd Career Pivot',
        whyTempting: 'Nonsensical distraction.',
        refutation: 'Ambedkar devoted his final decade intensely to constitutional law and Buddhist philosophy.',
      },
      2: {
        trapName: 'Sectarian Fabrication',
        whyTempting: 'Arya Samaj also critiqued idol worship.',
        refutation: 'Narasu remained a committed rationalist Buddhist until his death in 1934.',
      },
      3: {
        trapName: 'Complete Inversion',
        whyTempting: 'Directly contradicts the entire Preface.',
        refutation: 'Ambedkar explicitly championed Buddhism’s compatibility with modern democracy.',
      },
    },
  },
  {
    id: 'anl-q061',
    number: 61,
    tier: 'Intermediate',
    subfield: 'south-asian-dalit-antecedents',
    topic: 'Bhadant Anand Kausalyayan’s Role',
    sourceAnchor: 'Bhadant Anand Kausalyayan, Bhikṣu ke Patra; Hindi trans. of TBHD',
    stem: 'Which scholar-monk translated Ambedkar’s The Buddha and His Dhamma into Hindi and forcefully defended the 22 Vows within North Indian Buddhist circles?',
    options: [
      'Bhadant Anand Kausalyayan',
      'Kāśyapa Mātaṅga',
      'Vasubandhu',
      'Anagārika Dharmapala',
    ],
    correctIndex: 0,
    correctExplanation:
      'Bhadant Anand Kausalyayan (1905–1988)—a close colleague of Rahul Sankrityayan and Ambedkarite ally—translated TBHD into Hindi and staunchly defended Ambedkar’s 22 Vows against conservative monastic dismissals.',
    teachingTakeaway:
      'Kausalyayan’s Hindi translation carried Navayāna philosophy to millions across Uttar Pradesh, Bihar, and Punjab.',
    distractorAnalysis: {
      1: {
        trapName: '1st-Century CE China Missionary',
        whyTempting: 'Famous early Indian Buddhist missionary name.',
        refutation: 'Kāśyapa Mātaṅga lived in the 1st century CE in Han China.',
      },
      2: {
        trapName: 'Classical Gupta-Era Philosopher',
        whyTempting: 'Author of Abhidharmakośa.',
        refutation: 'Vasubandhu lived in 4th–5th century CE classical India.',
      },
      3: {
        trapName: 'Pre-1956 Sinhala Revivalist',
        whyTempting: 'Major figure in modern Indian Buddhist revival.',
        refutation: 'Dharmapala died in 1933, long before TBHD was written.',
      },
    },
  },
  {
    id: 'anl-q062',
    number: 62,
    tier: 'Advanced',
    subfield: 'south-asian-dalit-antecedents',
    topic: 'Narasu’s A Study of Caste (1922)',
    sourceAnchor: 'P. Lakshmi Narasu, A Study of Caste (1922)',
    stem: 'In A Study of Caste (1922), how did P. Lakshmi Narasu anticipate Ambedkar’s later critique of caste?',
    options: [
      'He defended varṇa as divine biological evolution.',
      'He analyzed caste as an irrational, anti-democratic obstacle to national unity rooted in priestly exclusivity rather than natural science.',
      'He recommended preserving endogamy while banning inter-dining.',
      'He argued that untouchability existed only in South India, not the North.',
    ],
    correctIndex: 1,
    correctExplanation:
      'A Study of Caste (1922) deployed scientific anthropology and ethical rationalism to expose caste as an artificial priestly hierarchy incompatible with human equality and civic progress—echoing Ambedkar’s 1916 and 1936 arguments.',
    teachingTakeaway:
      'Narasu’s 1907 Buddhism book and 1922 caste study formed a twin-pillar critique parallel to Ambedkar’s own corpus.',
    distractorAnalysis: {
      0: {
        trapName: 'Social-Darwinist Inversion',
        whyTempting: 'Early 20th-century apologists used pseudo-Darwinian arguments for caste.',
        refutation: 'As a trained scientist, Narasu demolished pseudo-biological defenses of caste.',
      },
      2: {
        trapName: 'Half-Measure Fabrication',
        whyTempting: 'Mimics cautious reformist compromises.',
        refutation: 'Narasu explicitly called for overcoming endogamy and caste consciousness entirely.',
      },
      3: {
        trapName: 'Geographic Myth',
        whyTempting: 'False regionalization.',
        refutation: 'Narasu analyzed caste as a pan-Indian Brahmanical institution.',
      },
    },
  },
  {
    id: 'anl-q063',
    number: 63,
    tier: 'Intermediate',
    subfield: 'south-asian-dalit-antecedents',
    topic: 'Bodhanand Mahasthavir & Mūlnivāsī Identity',
    sourceAnchor: 'Bodhanand Mahasthavir, Mūl Bhāratvāsī aur Ārya (1930)',
    stem: 'In Bodhanand Mahasthavir’s Lucknow-based anti-caste Buddhism (1916–1952), how was Buddhist awakening linked to Dalit–Bahujan history?',
    options: [
      'Through the thesis that oppressed castes are India’s original egalitarian inhabitants (Mūl Bhāratvāsīs / Mūlnivāsīs) subdued by Brahmanical priestcraft',
      'By praising Mughal imperial taxation as Buddhist Vinaya',
      'By encouraging Dalits to adopt Vedic Sanskrit surnames',
      'By opposing girls’ literacy in Uttar Pradesh',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Mūl Bhāratvāsī aur Ārya (1930) and his Lucknow Bharatiya Bauddha Samiti, Bodhanand Mahasthavir linked Buddhist rationalism with Mūlnivāsī ("original inhabitant") pride, inspiring North Indian Dalit-Bahujan intellectuals like Chandrika Prasad Jigyasu.',
    teachingTakeaway:
      'Bodhanand forged North India’s Mūlnivāsī-Buddhist bridge that later merged seamlessly into Ambedkarite Navayāna.',
    distractorAnalysis: {
      1: {
        trapName: 'Imperial Confusion',
        whyTempting: 'Random historical distraction.',
        refutation: 'Bodhanand focused on ancient Śramaṇa–Brahmanical conflict and modern Dalit dignity.',
      },
      2: {
        trapName: 'Sanskritization Error',
        whyTempting: 'Some anti-untouchability groups promoted Sanskrit sacred threads.',
        refutation: 'Bodhanand rejected Brahmanical symbols and ordained seekers into Buddhism.',
      },
      3: {
        trapName: 'Gender Reversal',
        whyTempting: 'Fabricated conservatism.',
        refutation: 'Anti-caste Buddhist networks strongly championed universal education for women and oppressed castes.',
      },
    },
  },
  {
    id: 'anl-q064',
    number: 64,
    tier: 'Expert',
    subfield: 'south-asian-dalit-antecedents',
    topic: 'G. Aloysius on Subaltern Buddhist Modernism',
    sourceAnchor: 'G. Aloysius, Religion as Emancipatory Identity (1998)',
    stem: 'What historiographical blind spot in standard Buddhist Studies did G. Aloysius expose through his recovery of Iyothee Thass and the Sakya Buddhist movement?',
    options: [
      'That Pāli texts were originally written in Tamil before Sanskrit',
      'That histories of "Indian Buddhist revival" privileged upper-caste/colonial Orientalist elites (like the Maha Bodhi circle) while erasing the earlier, far more radical Dalit rationalist movement in Madras',
      'That Ambedkar never read any English-language books on Buddhism before 1955',
      'That British missionaries paid Iyothee Thass to invent Pāli grammar',
    ],
    correctIndex: 1,
    correctExplanation:
      'Aloysius demonstrated that colonial and nationalist historiography rendered Tamil Dalit Buddhism invisible because it challenged both British "Hindu majority" categories and upper-caste nationalism—proving Dalit-Buddhist modernism preceded Ambedkar by nearly six decades.',
    teachingTakeaway:
      'Aloysius’s 1998 recovery restored Iyothee Thass to his rightful place at the headwaters of Dalit-Buddhist modernity.',
    distractorAnalysis: {
      0: {
        trapName: 'Linguistic Overclaim',
        whyTempting: 'Iyothee Thass did claim deep antiquity for Tamil Buddhism.',
        refutation: 'Aloysius documents Iyothee Thass’s *sociopolitical movement* without claiming Pāli texts were originally Tamil.',
      },
      2: {
        trapName: 'Factual Falsehood',
        whyTempting: 'Contrasts 1898 with 1956.',
        refutation: 'Ambedkar received Keluskar’s Life of Gautama Buddha in 1907 and read widely in Buddhism for decades.',
      },
      3: {
        trapName: 'Conspiracy Fabrication',
        whyTempting: 'Mirrors anti-Dalit polemics.',
        refutation: 'Iyothee Thass debated Christian missionaries sharply and built an autonomous Tamil movement.',
      },
    },
  },
  {
    id: 'anl-q065',
    number: 65,
    tier: 'Basic',
    subfield: 'south-asian-dalit-antecedents',
    topic: 'Keluskar’s Gift to Young Ambedkar (1907)',
    sourceAnchor: 'Dhananjay Keer, Dr. Ambedkar: Life and Mission; Krishnaji Arjun Keluskar',
    stem: 'Which 1907 event sparked young Bhimrao Ambedkar’s lifelong personal engagement with the life and teachings of the Buddha?',
    options: [
      'He attended a Zen sesshin in Kyoto as an exchange student.',
      'Marathi teacher and social reformer Krishnaji Arjun Keluskar gifted him a Marathi biography of Gautama Buddha upon passing his matriculation exam.',
      'He discovered the Ashokan pillars in Sarnath during a geological survey.',
      'He debated Anagārika Dharmapala in London in 1907.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In 1907, after young Bhimrao passed his matriculation examination, reformist teacher Krishnaji Arjun Keluskar presented him with his newly published Marathi biography of the Buddha—planting the seed nearly fifty years before Nagpur.',
    teachingTakeaway:
      'Ambedkar’s relationship with the Buddha spanned forty-nine years (1907–1956), not a sudden deathbed turn.',
    distractorAnalysis: {
      0: {
        trapName: 'Geographic/Date Fabrication',
        whyTempting: 'Ambedkar visited Japan later? No—he never studied in Kyoto.',
        refutation: 'In 1907 Ambedkar was a sixteen-year-old student in Bombay.',
      },
      2: {
        trapName: 'Archaeological Fiction',
        whyTempting: 'Ambedkar later championed the Sarnath Lion Capital.',
        refutation: 'Sarnath was excavated earlier by British archaeologists; Ambedkar’s 1907 encounter was Keluskar’s book.',
      },
      3: {
        trapName: 'Timeline Error',
        whyTempting: 'Ambedkar studied in London at LSE later (1916–1923).',
        refutation: 'In 1907 Ambedkar had not yet left Bombay.',
      },
    },
  },
  {
    id: 'anl-q066',
    number: 66,
    tier: 'Basic',
    subfield: 'critique-of-chaturvarnya',
    topic: 'Cancellation of the 1936 Lahore Conference',
    sourceAnchor: 'B. R. Ambedkar, Preface to Annihilation of Caste (1936)',
    stem: 'Why did the Jat-Pat Todak Mandal of Lahore cancel its 1936 annual conference after inviting Dr. Ambedkar to serve as President?',
    options: [
      'Because Ambedkar refused to travel by train to Punjab',
      'Because Ambedkar refused to delete his concluding critique calling for the repudiation of the Vedas and Śāstras and announcing his impending exit from Hinduism',
      'Because Ambedkar demanded separate military barracks for upper-caste delegates',
      'Because British police banned all discussions of economics in Lahore',
    ],
    correctIndex: 1,
    correctExplanation:
      'Even the Arya-Samaj-leaning anti-caste reformers of the Jat-Pat Todak Mandal panicked when they read Ambedkar’s advance manuscript calling Hindus to "dynamite the Vedas and Śāstras"—so Ambedkar published the undelivered address himself as Annihilation of Caste.',
    teachingTakeaway:
      'The cancellation itself proved Ambedkar’s thesis: even "progressive" Hindus balked at relinquishing Vedic–Śāstric infallibility.',
    distractorAnalysis: {
      0: {
        trapName: 'Logistical Trivialization',
        whyTempting: 'Sounds mundane.',
        refutation: 'The cancellation was purely ideological over Ambedkar’s attack on Śāstric authority.',
      },
      2: {
        trapName: 'Military Fabrication',
        whyTempting: 'Ambedkar did write on military recruitment (Mahar Regiment) elsewhere.',
        refutation: 'The Lahore conference was a social-reform gathering, not a military dispute.',
      },
      3: {
        trapName: 'Colonial Censorship Scapegoat',
        whyTempting: 'Blames British authorities instead of Hindu reformers.',
        refutation: 'The Reception Committee of the Jat-Pat Todak Mandal itself cancelled the conference.',
      },
    },
  },
  {
    id: 'anl-q067',
    number: 67,
    tier: 'Intermediate',
    subfield: 'critique-of-chaturvarnya',
    topic: 'Caste vs. Eugenic & Physical Efficiency',
    sourceAnchor: 'Annihilation of Caste (1936), §§6–9',
    stem: 'In Annihilation of Caste (§6), how does Ambedkar refute the pseudo-scientific claim of 20th-century eugenicists that caste preserves "racial purity"?',
    options: [
      'By conceding that Brahmins are genetically pure Aryans while defending Śūdras as pure Dravidians',
      'By pointing out that India’s castes share identical regional racial mixtures (pointing out Punjabi Brahmins resemble Punjabi Chamars far more than Madras Brahmins) and that caste destroys vigor by locking occupation regardless of aptitude',
      'By proposing mandatory genetic screening before every marriage',
      'By arguing that human biology has no hereditary traits whatsoever',
    ],
    correctIndex: 1,
    correctExplanation:
      'Ambedkar demolishes racial-eugenic apologetics empirically: a Punjabi Brahmin and Punjabi Dalit share the same regional anthropometry while differing sharply from South Indian Brahmins—proving caste is a social enclosure imposed *after* racial mixing.',
    teachingTakeaway:
      'Regional physical unity across castes in India refutes the myth that caste protects racial purity.',
    distractorAnalysis: {
      0: {
        trapName: 'Racial Concession Trap',
        whyTempting: 'Grants the false racial premise.',
        refutation: 'Ambedkar rejected racial purity myths in both 1916 and 1936.',
      },
      2: {
        trapName: 'Technocratic Absurdity',
        whyTempting: 'Plays on the word "eugenics."',
        refutation: 'Ambedkar argued inter-caste marriage—not genetic policing—heals social vitality.',
      },
      3: {
        trapName: 'Strawman Denial',
        whyTempting: 'Overstates his critique.',
        refutation: 'He argued specific cultural-social caste rules, not biological race, explain Indian inequality.',
      },
    },
  },
  {
    id: 'anl-q068',
    number: 68,
    tier: 'Intermediate',
    subfield: 'critique-of-chaturvarnya',
    topic: 'Hindus as Not a Society but a Collection of Castes',
    sourceAnchor: 'Annihilation of Caste (1936), §§10–13',
    stem: 'Why does Ambedkar declare in Annihilation of Caste (§10) that "Hindus do not form a society or a nation, but a collection of castes"?',
    options: [
      'Because Hindus spoke too many regional languages like Marathi and Bengali',
      'Because caste lacks "consciousness of kind" across groups—generating anti-social spirit, historical non-cooperation, and mutual jealousy that block collective civic action',
      'Because Hinduism prohibited building cities or ports',
      'Because Hindus refused to celebrate any public festivals together',
    ],
    correctIndex: 1,
    correctExplanation:
      'A true society requires shared purpose and reciprocal sympathy ("associated living"); caste fractures Hindus into mutually suspicious, endogamous silos devoid of shared fellow-feeling, explaining why a minority of invaders repeatedly conquered a divided population.',
    teachingTakeaway:
      'Like-mindedness inside each caste creates an *anti-social spirit* toward every other caste—making caste incompatible with nationhood.',
    distractorAnalysis: {
      0: {
        trapName: 'Linguistic Scapegoat',
        whyTempting: 'Multilingualism is often debated in Indian politics.',
        refutation: 'Ambedkar supported linguistic states (with safeguards) and traced social fragmentation specifically to *caste*, not language.',
      },
      2: {
        trapName: 'Economic Myth',
        whyTempting: 'Conflates *kālāpānī* sea-voyage taboos with urban bans.',
        refutation: 'Ancient and medieval India had major cities; caste fractured *civic solidarity*, not urbanization.',
      },
      3: {
        trapName: 'Festival Misstatement',
        whyTempting: 'Festivals did occur publicly, though segregated.',
        refutation: 'Ambedkar noted even shared festivals did not create civic equality or inter-caste kinship.',
      },
    },
  },
  {
    id: 'anl-q069',
    number: 69,
    tier: 'Advanced',
    subfield: 'critique-of-chaturvarnya',
    topic: 'The Untouchables & Gupta-Era Cow-Worship',
    sourceAnchor: 'B. R. Ambedkar, The Untouchables (1948), Chs. 10–14',
    stem: 'In The Untouchables (1948), how does Ambedkar explain the historical reversal by which Brahmins shifted from Vedic cow-sacrifice/beef-eating to strict vegetarianism and cow-sanctification?',
    options: [
      'As an economic adaptation forced by British dairy corporations in 1800',
      'As a strategic ideological counter-offensive around 400 CE to outbid Buddhist ahiṃsā and win back popular moral prestige—subsequently stigmatizing beef-eating Broken Men as "untouchable"',
      'As a direct command found in the Ṛgveda banning all cattle slaughter',
      'As an influence imported from medieval Christian monastic fasts',
    ],
    correctIndex: 1,
    correctExplanation:
      'Ambedkar cited Vedic texts proving ancient Brahmins sacrificed and ate cattle; when Buddhism won mass moral admiration through ahiṃsā, Gupta-era Brahmins went one step further—deifying the cow and turning beef-eating (especially carrion eaten by Broken Men) into permanent untouchability.',
    teachingTakeaway:
      'Dietary hierarchy in India was forged as religious competition between Brahmanism and Buddhism, not timeless Vedic purity.',
    distractorAnalysis: {
      0: {
        trapName: 'Colonial Chronology Error',
        whyTempting: 'Mentions economics.',
        refutation: 'Ambedkar dates this dietary transformation to c. 400 CE (Gupta period), fourteen centuries before British rule.',
      },
      2: {
        trapName: 'Vedic Revisionist Myth',
        whyTempting: 'Modern apologetics claim the Vedas always forbade beef.',
        refutation: 'Ambedkar cited Dharmasūtras and Śatapatha Brāhmaṇa (e.g., Yājñavalkya) proving Vedic beef-eating.',
      },
      3: {
        trapName: 'Foreign Diffusion Fiction',
        whyTempting: 'Random external source.',
        refutation: 'The competition was strictly internal between Brahmanism and Śramaṇa Buddhism.',
      },
    },
  },
  {
    id: 'anl-q070',
    number: 70,
    tier: 'Advanced',
    subfield: 'critique-of-chaturvarnya',
    topic: 'Tests of Justice and Utility',
    sourceAnchor: 'B. R. Ambedkar, Philosophy of Hinduism (BAWS Vol. 3)',
    stem: 'In Philosophy of Hinduism, what two normative criteria does Ambedkar apply to evaluate Hinduism as a moral system—concluding that it fails both?',
    options: [
      'Ritual antiquity and Sanskrit grammatical elegance',
      'The Test of Justice (Liberty, Equality, Fraternity) and the Test of Utility (social efficiency and collective welfare)',
      'Mystical yogic bliss and astrological precision',
      'Military conquest and temple architectural height',
    ],
    correctIndex: 1,
    correctExplanation:
      'Drawing on modern moral philosophy, Ambedkar tests Hinduism by Justice (does it secure Liberty, Equality, and Fraternity?) and Utility (does it promote general human well-being?)—demonstrating that Chaturvarnya violates both.',
    teachingTakeaway:
      'Ambedkar critiques religion using universal rational standards—Justice and Utility—never mere sectarian preference.',
    distractorAnalysis: {
      0: {
        trapName: 'Philological Apologetic',
        whyTempting: 'Defenders often praise Sanskrit antiquity.',
        refutation: 'Antiquity is not morality; Ambedkar rejected judging truth by age.',
      },
      2: {
        trapName: 'Esoteric Distractor',
        whyTempting: 'Uses Indian spiritual vocabulary.',
        refutation: 'Private yogic states cannot justify social cruelty.',
      },
      3: {
        trapName: 'Monumental Fallacy',
        whyTempting: 'Confuses imperial splendor with moral justice.',
        refutation: 'Philosophy of Hinduism strictly examines ethical norms and Dharmaśāstra law.',
      },
    },
  },
  {
    id: 'anl-q071',
    number: 71,
    tier: 'Intermediate',
    subfield: 'critique-of-chaturvarnya',
    topic: 'Nietzsche & Manu in Philosophy of Hinduism',
    sourceAnchor: 'B. R. Ambedkar, Philosophy of Hinduism (BAWS Vol. 3)',
    stem: 'Why does Ambedkar compare the Manusmṛti with Friedrich Nietzsche’s philosophy of the "Superman" in Philosophy of Hinduism?',
    options: [
      'To argue that Nietzsche was a secret Dalit Buddhist',
      'To expose Hinduism as an aristocratic "religion of inequality" valuing a super-class (Brahmins) at the crushing expense of the masses—yet even harsher than Nietzsche because Manu made superiority hereditary by birth',
      'To urge Dalits to adopt Nietzschean will-to-power against weak neighbors',
      'To prove that Manusmṛti copied 19th-century German philosophy',
    ],
    correctIndex: 1,
    correctExplanation:
      'Ambedkar used Nietzsche’s candid aristocratic anti-egalitarianism as a diagnostic mirror: Manu likewise sacrifices the many for a privileged few, except Manu locks the "superman" status into birth-caste permanently rather than individual striving.',
    teachingTakeaway:
      'Ambedkar’s comparative analysis of Manu and Nietzsche reveals the unapologetically anti-democratic core of Smṛti hierarchy.',
    distractorAnalysis: {
      0: {
        trapName: 'Comical Absurdity',
        whyTempting: 'Purely fabricated.',
        refutation: 'Nietzsche admired Manu’s aristocratic hierarchy (in Twilight of the Idols / Antichrist), which is why Ambedkar analyzed them together!',
      },
      2: {
        trapName: 'Ethical Inversion',
        whyTempting: 'Misreads Ambedkar’s citation of Nietzsche as endorsement.',
        refutation: 'Ambedkar *condemned* both Nietzsche’s anti-egalitarian cruelty and Manu’s caste tyranny in favor of Buddhist Maitrī.',
      },
      3: {
        trapName: 'Temporal Inversion',
        whyTempting: 'Backwards chronology.',
        refutation: 'Manusmṛti predates Nietzsche by over fifteen centuries; Nietzsche praised Manu.',
      },
    },
  },
  {
    id: 'anl-q072',
    number: 72,
    tier: 'Intermediate',
    subfield: 'critique-of-chaturvarnya',
    topic: 'Riddles in Hinduism: Structural Aim',
    sourceAnchor: 'B. R. Ambedkar, Riddles in Hinduism (BAWS Vol. 4)',
    stem: 'What was Ambedkar’s primary pedagogical aim in writing Riddles in Hinduism shortly before his 1956 conversion?',
    options: [
      'To provide Brahmin priests with a unified harmonization of Purāṇic contradictions',
      'To demystify Vedic, Upaniṣadic, and Purāṇic sacred texts for ordinary readers by exposing internal contradictions and caste-sanctioning myths',
      'To advocate banning all Hindu epics from university libraries',
      'To demonstrate that Purāṇas secretly teach Marxist economics',
    ],
    correctIndex: 1,
    correctExplanation:
      'Written around 1954–55 "for the common man," Riddles in Hinduism sets out 24 sharp rationalist riddles exposing conflicting creation accounts, Trimūrti rivalries, Śūdra exclusions, and moral paradoxes in Rāma/Kṛṣṇa stories—loosening psychological deference to Śāstric infallibility.',
    teachingTakeaway:
      'Riddles in Hinduism served as rationalist consciousness-raising right before the 22 Vows of 1956.',
    distractorAnalysis: {
      0: {
        trapName: 'Apologetic Harmonization Flip',
        whyTempting: 'Traditional commentators harmonize contradictions.',
        refutation: 'Ambedkar deliberately highlighted contradictions to break blind scriptural reverence.',
      },
      2: {
        trapName: 'Censorship Myth',
        whyTempting: 'Riddles sparked political controversy when published by Maharashtra in 1987.',
        refutation: 'Ambedkar argued via public critique and education, never library censorship.',
      },
      3: {
        trapName: 'Ideological Projection',
        whyTempting: 'Mixes 1956 texts carelessly.',
        refutation: 'Riddles is an internal textual critique of Hindu scripture, not a Marxist treatise.',
      },
    },
  },
  {
    id: 'anl-q073',
    number: 73,
    tier: 'Advanced',
    subfield: 'critique-of-chaturvarnya',
    topic: 'Śūdras vs. Ati-Śūdras (Untouchables)',
    sourceAnchor: 'Who Were the Shudras? (1946) & The Untouchables (1948)',
    stem: 'How does Ambedkar’s two-book historical trilogy (1946 & 1948) distinguish the historical origin of Śūdras from that of Untouchables (Ati-Śūdras)?',
    options: [
      'Both groups emerged identically in 1500 BCE from a single battle.',
      'Śūdras were degraded Aryan Kṣatriyas placed as the fourth tier *inside* Chaturvarnya via upanayana denial, whereas Untouchables were Broken Men outside the fourfold varṇa system stigmatized around 400 CE via anti-Buddhist and beef-eating politics.',
      'Śūdras were outside varṇa while Untouchables were the second varṇa.',
      'Both titles refer solely to Buddhist monks who retired to caves.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Ambedkar insisted on two distinct historical strata: Śūdras belong *within* the fourfold Chaturvarnya (savarṇa) through earlier upanayana-denial politics, while Ati-Śūdras (avarṇas/Untouchables) were pushed *outside* the village and varṇa order around 400 CE.',
    teachingTakeaway:
      'Keeping Savarṇa Śūdras distinct from Avarṇa Untouchables explains why intermediate castes often practiced untouchability downward.',
    distractorAnalysis: {
      0: {
        trapName: 'Monocausal Collapse',
        whyTempting: 'Simplifies two complex books into one myth.',
        refutation: 'Ambedkar wrote two separate monographs specifically because their origins and dates differed.',
      },
      2: {
        trapName: 'Varṇa Inversion',
        whyTempting: 'Reverses inside/outside status.',
        refutation: 'Śūdras are the 4th varṇa; Untouchables are *avarṇa* (outside the four varṇas).',
      },
      3: {
        trapName: 'Monastic Nonsense',
        whyTempting: 'Play on "Broken Men" / Buddhists.',
        refutation: 'Broken Men were defeated tribal remnants living as village watchmen, not cave monks.',
      },
    },
  },
  {
    id: 'anl-q074',
    number: 74,
    tier: 'Intermediate',
    subfield: 'critique-of-chaturvarnya',
    topic: 'Inter-Dining vs. Inter-Marriage in Annihilation of Caste',
    sourceAnchor: 'Annihilation of Caste (1936), §20',
    stem: 'Why did Ambedkar regard polite "inter-caste dining" campaigns as wholly insufficient to annihilate caste, insisting instead on inter-caste marriage ("fusion of blood")?',
    options: [
      'Because vegetarianism made shared meals impossible',
      'Because sharing a meal leaves the real engine of caste—endogamous marriage closure—completely intact, whereas intermarriage dissolves caste boundaries across generations',
      'Because Dharmaśāstras already mandated daily inter-caste banquets',
      'Because inter-dining was illegal under British railway law',
    ],
    correctIndex: 1,
    correctExplanation:
      'Connecting directly back to his 1916 endogamy thesis, Ambedkar argued in §20 that inter-dining is a superficial courtesy that leaves caste walls standing; only intermarriage attacks endogamy, and even intermarriage requires breaking sacred Śāstric faith first.',
    teachingTakeaway:
      'Endogamy (1916) → Intermarriage + Śāstric repudiation (1936) form one continuous structural argument.',
    distractorAnalysis: {
      0: {
        trapName: 'Dietary Distractor',
        whyTempting: 'Food rules do accompany caste.',
        refutation: 'Ambedkar’s objection is structural: shared meals don’t break hereditary endogamous reproduction.',
      },
      2: {
        trapName: 'Textual Fabrication',
        whyTempting: 'Pure invention.',
        refutation: 'Dharmaśāstras strictly policed commensality (*roṭī-beṭī*) alongside marriage.',
      },
      3: {
        trapName: 'Legal Myth',
        whyTempting: 'Colonial railways mixed passengers physically.',
        refutation: 'Railways actually relaxed physical contact temporarily without ending caste endogamy.',
      },
    },
  },
  {
    id: 'anl-q075',
    number: 75,
    tier: 'Basic',
    subfield: 'critique-of-chaturvarnya',
    topic: 'Hindu Code Bill & Gender Equality',
    sourceAnchor: 'B. R. Ambedkar, Parliamentary Debates on the Hindu Code Bill (1948–1951)',
    stem: 'How did Dr. Ambedkar’s 1951 resignation over the stalled Hindu Code Bill connect philosophically to his 1916–1936 critique of Chaturvarnya?',
    options: [
      'He resigned because he wanted to reintroduce child marriage.',
      'Granting women equal inheritance, divorce rights, and inter-caste civil marriage attacked the patriarchal-endogamous pillar that sustained caste hierarchy.',
      'He opposed women voting in Indian general elections.',
      'The Bill proposed making Manusmṛti the supreme criminal code of India.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In 1916 Ambedkar showed caste relies on controlling women’s sexuality and property inside endogamous cages; in 1948–51 he fought for women’s equal property, monogamy, divorce, and inter-caste marriage rights—resigning as Law Minister when orthodox resistance blocked the Bill.',
    teachingTakeaway:
      'Ambedkar’s feminism was structural anti-caste politics: liberating women from Manu’s tutelage dismantles endogamous caste.',
    distractorAnalysis: {
      0: {
        trapName: 'Direct Inversion',
        whyTempting: 'Swaps progressive reform with its opposite.',
        refutation: 'Ambedkar fiercely opposed child marriage and enforced widowhood since 1916.',
      },
      2: {
        trapName: 'Suffrage Myth',
        whyTempting: 'Some European thinkers opposed women’s suffrage.',
        refutation: 'Ambedkar enshrined universal adult franchise for women and men alike in the 1950 Constitution.',
      },
      3: {
        trapName: 'Absurd Reversal',
        whyTempting: 'Opposite of the Bill’s entire purpose.',
        refutation: 'Orthodox critics attacked the Hindu Code Bill precisely because it overthrew Manusmṛti’s gender rules.',
      },
    },
  },
  {
    id: 'anl-q076',
    number: 76,
    tier: 'Advanced',
    subfield: 'critique-of-chaturvarnya',
    topic: 'Puruṣasūkta (RV 10.90) Critique',
    sourceAnchor: 'Who Were the Shudras? (1946), Ch. 2; Riddles in Hinduism',
    stem: 'How does Ambedkar evaluate the Ṛgvedic Puruṣasūkta (10.90)—which derives Brāhmaṇa, Rājanya, Vaiśya, and Śūdra from the cosmic person’s mouth, arms, thighs, and feet?',
    options: [
      'As an authentic scientific metaphor compatible with constitutional democracy',
      'As a late, priest-crafted interpolation that perversely turns a descriptive "is" of social ranks into a divine, unalterable "ought" of permanent inequality',
      'As an early Buddhist sutta composed by Ānanda',
      'As an allegory proving all four varṇas receive equal political authority',
    ],
    correctIndex: 1,
    correctExplanation:
      'Ambedkar observes that the Puruṣasūkta belongs to the latest Tenth Maṇḍala of the Ṛgveda and commits a unique moral crime: converting contingent class dominance into an eternal cosmic anatomy so rebellion becomes blasphemy.',
    teachingTakeaway:
      'Ambedkar’s critique spots the naturalistic fallacy weaponized as theology: turning a violent status quo ("is") into sacred cosmic destiny ("ought").',
    distractorAnalysis: {
      0: {
        trapName: 'Organic Metaphor Apologetic',
        whyTempting: 'Apologists claim "a body needs head and feet harmoniously."',
        refutation: 'Ambedkar replies that human beings are not literal feet condemned to walk in filth while another family acts permanently as the mouth.',
      },
      2: {
        trapName: 'Canonical Confusion',
        whyTempting: 'Buddhist suttas (like Aggañña Sutta) satirize the Puruṣasūkta!',
        refutation: 'Puruṣasūkta is Vedic; the Buddha’s Aggañña Sutta mocked its claims.',
      },
      3: {
        trapName: 'Equality Fiction',
        whyTempting: 'Tries to sanitize 10.90.',
        refutation: 'In Dharmaśāstra, feet-origin explicitly justified Śūdra servitude.',
      },
    },
  },
  {
    id: 'anl-q077',
    number: 77,
    tier: 'Intermediate',
    subfield: 'critique-of-chaturvarnya',
    topic: 'Ambedkar’s "Reply to the Mahatma"',
    sourceAnchor: 'B. R. Ambedkar, "A Reply to the Mahatma" (Appendix to 2nd ed. of Annihilation of Caste, 1937)',
    stem: 'In his published Reply to Mahatma Gandhi’s critique of Annihilation of Caste, why did Ambedkar reject Gandhi’s distinction between "ideal varṇa" and "corrupt modern caste"?',
    options: [
      'Because Ambedkar believed Gandhi secretly wanted to abolish all religious texts',
      'Because Gandhi’s idealized hereditary ancestral calling still forces a scavenger’s child to stay a scavenger, preserving the core tyranny of caste under a poetic label',
      'Because Ambedkar favored hereditary feudalism over both varṇa and caste',
      'Because Gandhi advocated violent revolution against Brahmins',
    ],
    correctIndex: 1,
    correctExplanation:
      'Gandhi argued varṇa simply meant following one’s ancestral calling without hierarchy; Ambedkar replied devastatingly that tying occupation to birth ("varṇa of the fathers") condemns Dalits to inherited menial servitude forever and cannot be stripped of hierarchy in lived society.',
    teachingTakeaway:
      'Hereditary calling without freedom of choice is caste—calling it "ideal varṇa" changes the perfume, not the prison.',
    distractorAnalysis: {
      0: {
        trapName: 'Role Reversal',
        whyTempting: 'Flips Gandhi’s devotion to Śāstras.',
        refutation: 'Gandhi explicitly defended Sanātana Hindu scriptures and varṇa ideals.',
      },
      2: {
        trapName: 'Nonsensical Distractor',
        whyTempting: 'Contrasts terms randomly.',
        refutation: 'Ambedkar fought feudalism (like khoti landlordism) alongside caste.',
      },
      3: {
        trapName: 'Non-Violence Inversion',
        whyTempting: 'Absurdly misrepresents Gandhi.',
        refutation: 'Gandhi opposed violence; the dispute was over varṇa and Śāstric authority.',
      },
    },
  },
  {
    id: 'anl-q078',
    number: 78,
    tier: 'Advanced',
    subfield: 'critique-of-chaturvarnya',
    topic: 'Role of the Brahmin Class as Social Pace-Setter',
    sourceAnchor: 'Castes in India (1916); Annihilation of Caste (1936), §§22–23',
    stem: 'Why did Ambedkar argue in both 1916 and 1936 that the Brahmin class held decisive historical responsibility for both creating caste enclosure and resisting its reform?',
    options: [
      'Because Brahmins constituted ninety percent of India’s manual peasantry',
      'Because as the intellectual class monopolizing sacred literacy and ritual legitimacy, Brahmins initiated endogamous enclosure (imitated by others) and hold a vested material-status interest in defending Śāstric privilege',
      'Because Brahmins possessed exclusive ownership of all railway companies',
      'Because non-Brahmin castes invented the Manusmṛti without Brahmin knowledge',
    ],
    correctIndex: 1,
    correctExplanation:
      'Applying Gabriel Tarde’s sociology of imitation (in 1916) and his critique of intellectual classes (in 1936), Ambedkar explained that non-Brahmin castes imitated the prestige-bearing Brahmin enclosure, while the intellectual class would rarely lead a movement destroying its own scriptural monopoly.',
    teachingTakeaway:
      'Notice the sociological subtlety: Brahmins initiated enclosure, while *imitation* spread caste downward across the whole society.',
    distractorAnalysis: {
      0: {
        trapName: 'Demographic Absurdity',
        whyTempting: 'Obviously false.',
        refutation: 'Brahmins were a small demographic minority monopolizing priestly and literate authority.',
      },
      2: {
        trapName: 'Industrial Anachronism',
        whyTempting: 'Mixes modern industry with ancient caste.',
        refutation: 'Colonial railways were British-owned; Brahmin hegemony rested on ritual and literate monopoly.',
      },
      3: {
        trapName: 'Authorship Inversion',
        whyTempting: 'Reverses Dharmaśāstra history.',
        refutation: 'Smṛti legal codes were explicitly authored by and for Brahmanical supremacy.',
      },
    },
  },
  {
    id: 'anl-q079',
    number: 79,
    tier: 'Intermediate',
    subfield: 'critique-of-chaturvarnya',
    topic: 'Why Caste Prevents Socialist Class Solidarity',
    sourceAnchor: 'Annihilation of Caste (1936), §§15–16',
    stem: 'What warning did Ambedkar issue to Indian Socialists in Annihilation of Caste (§§15–16) who assumed economic revolution alone would cure caste?',
    options: [
      'That proletarians in India will never unite to fight capitalism while caste hierarchy divides workers into pure and impure ranks before they even enter the factory',
      'That socialism works only if led by hereditary Kṣatriya kings',
      'That Dalit factory workers received higher wages than upper-caste managers',
      'That private property is sacred in Pāli Vinaya law',
    ],
    correctIndex: 0,
    correctExplanation:
      'Ambedkar challenged Indian Marxists/Socialists directly: how can workers build a unified proletariat when upper-caste workers refuse to drink water alongside Dalit coworkers and defend graded inequality? Even after an economic revolution, caste consciousness would wreck socialist equality unless confronted head-on.',
    teachingTakeaway:
      '"Can you have economic revolution without social revolution?"—Ambedkar’s unforgettable 1936 challenge to the Indian Left.',
    distractorAnalysis: {
      1: {
        trapName: 'Monarchical Contradiction',
        whyTempting: 'Nonsensical.',
        refutation: 'Ambedkar championed democratic equality, not Kṣatriya monarchy.',
      },
      2: {
        trapName: 'Empirical Inversion',
        whyTempting: 'Reverses labor history.',
        refutation: 'Dalit workers were relegated to the lowest-paid, most hazardous jobs (e.g., Bombay textile weaving exclusions).',
      },
      3: {
        trapName: 'Vinaya Distortion',
        whyTempting: 'Contradicts Buddha or Karl Marx.',
        refutation: 'Ambedkar cited the Saṅgha as abolishing private property.',
      },
    },
  },
  {
    id: 'anl-q080',
    number: 80,
    tier: 'Expert',
    subfield: 'critique-of-chaturvarnya',
    topic: 'Gautama & Manusmṛti Criminal Law Inequality',
    sourceAnchor: 'Philosophy of Hinduism (BAWS Vol. 3); Annihilation of Caste',
    stem: 'How does Ambedkar use Dharmaśāstra penal provisions (such as unequal punishments for assault, theft, or Vedic listening across varṇas) in Philosophy of Hinduism?',
    options: [
      'To prove Dharmaśāstras practiced modern blindfolded equality before the law',
      'To demonstrate empirically that Hindu law codified inverse proportionality—heaviest penalties on Śūdras and lightest immunity for Brahmins—violating the core of Justice',
      'To show that Manusmṛti banned capital punishment completely',
      'To argue that Buddhism copied its Vinaya penalties directly from Manusmṛti',
    ],
    correctIndex: 1,
    correctExplanation:
      'Ambedkar catalogues Dharmaśāstra rules showing that identical offenses brought mild fines or mere penance for a Brahmin and mutilation or death for a Śūdra—proving graded inequality was not a medieval aberration, but formal Smṛti jurisprudence.',
    teachingTakeaway:
      'Rule of law (equal penalty regardless of birth) is the exact legal negation of Manusmṛti jurisprudence.',
    distractorAnalysis: {
      0: {
        trapName: 'Legal Idealization',
        whyTempting: 'Projects modern constitutionalism onto ancient Smṛtis.',
        refutation: 'Manusmṛti explicitly graduates penalties and interest rates by varṇa.',
      },
      2: {
        trapName: 'Factual Error',
        whyTempting: 'Confuses Aśokan clemency debates with Manu.',
        refutation: 'Manusmṛti mandates brutal corporal and capital punishments for lower varṇas while exempting Brahmins from execution.',
      },
      3: {
        trapName: 'Chronological/Normative Error',
        whyTempting: 'Both use legal-code formats.',
        refutation: 'Buddhist Vinaya applies *identically* regardless of former caste birth; Manusmṛti post-dates early Vinaya and codifies varṇa inequality.',
      },
    },
  },
  {
    id: 'anl-q081',
    number: 81,
    tier: 'Basic',
    subfield: 'critique-of-chaturvarnya',
    topic: 'Social Tyranny vs. Political Tyranny',
    sourceAnchor: 'B. R. Ambedkar, What Congress and Gandhi Have Done to the Untouchables (1945) / Annihilation of Caste',
    stem: 'Why did Ambedkar repeatedly warn that "social tyranny is far more ruthless than political tyranny"?',
    options: [
      'Because British judges imposed higher taxes than local landlords',
      'Because a political tyrant rules through impersonal laws at fixed hours, whereas caste social tyranny polices every meal, well, street, marriage, and livelihood 24 hours a day via community boycott',
      'Because ancient India had no kings or armies',
      'Because political tyranny only exists in island nations',
    ],
    correctIndex: 1,
    correctExplanation:
      'Drawing on his observations of village social boycotts, Ambedkar explained that political state coercion leaves private dignity intact, whereas caste social tyranny turns neighbors into constant enforcers who starve, ostracize, and humiliate dissenters.',
    teachingTakeaway:
      'This insight explains why Ambedkar insisted constitutional rights must protect citizens against *private social boycotts* (e.g., Article 17), not just state overreach.',
    distractorAnalysis: {
      0: {
        trapName: 'Fiscal Reduction',
        whyTempting: 'Focuses on colonial taxes.',
        refutation: 'Ambedkar’s point concerns total everyday existential control via social boycott.',
      },
      2: {
        trapName: 'Historical Nonsense',
        whyTempting: 'Wildly inaccurate.',
        refutation: 'Ancient India had powerful monarchies alongside caste.',
      },
      3: {
        trapName: 'Geographic Absurdity',
        whyTempting: 'Purely fabricated.',
        refutation: 'Irrelevant distractor.',
      },
    },
  },
  {
    id: 'anl-q082',
    number: 82,
    tier: 'Intermediate',
    subfield: 'critique-of-chaturvarnya',
    topic: 'Sati & Enforced Widowhood as Caste Locks',
    sourceAnchor: 'Castes in India (1916)',
    stem: 'According to Castes in India (1916), why were sati and enforced widowhood historically concentrated more rigidly among upper castes than lower castes?',
    options: [
      'Because upper castes lacked priests to conduct remarriage ceremonies',
      'Because the original endogamous enclosure began with the priestly class, which faced the steepest social pressure to prevent "surplus widows" from remarrying outside the group',
      'Because lower castes practiced Buddhist monasticism exclusively',
      'Because British law mandated sati only for landowners',
    ],
    correctIndex: 1,
    correctExplanation:
      'Ambedkar explained that the classes closest to the apex of prestige ("innermost circle") observed endogamous closure and surplus-woman disposal practices (sati, enforced widowhood, infant marriage) most fanatically, with outer castes imitating them to varying degrees.',
    teachingTakeaway:
      'The closer a caste stands to the Brahmanical apex, the harsher its patriarchal policing of widow remarriage.',
    distractorAnalysis: {
      0: {
        trapName: 'Ritual Scarcity Nonsense',
        whyTempting: 'Illogical.',
        refutation: 'Brahmins controlled all priesthood; prohibition was deliberate boundary policing.',
      },
      2: {
        trapName: 'Overstatement',
        whyTempting: 'Connects to Dalit-Buddhist themes.',
        refutation: 'In 1916, Ambedkar was analyzing Hindu sociological strata, not claiming all lower castes were Buddhist.',
      },
      3: {
        trapName: 'Historical Inversion',
        whyTempting: 'British Bengal Regulation XVII (1829) actually *banned* sati.',
        refutation: 'Sati long predated British rule.',
      },
    },
  },
  {
    id: 'anl-q083',
    number: 83,
    tier: 'Advanced',
    subfield: 'critique-of-chaturvarnya',
    topic: 'Ambedkar’s Critique of "Villages" as Republics',
    sourceAnchor: 'Constituent Assembly Debates (Nov 4, 1948); The Untouchables (1948)',
    stem: 'Why did Ambedkar shock Gandhian romanticists in the Constituent Assembly (Nov 4, 1948) by rejecting the Indian village as the primary unit of democratic governance?',
    options: [
      'Because he thought rural agriculture should be replaced completely by imported food',
      'Because he saw the traditional Indian village not as an idyllic little republic, but as "a sink of localism, a den of ignorance, narrow-mindedness and communalism" enforcing caste segregation',
      'Because villages had too many Buddhist vihāras',
      'Because Metcalfe’s phrase "little republics" was written in French',
    ],
    correctIndex: 1,
    correctExplanation:
      'In his famous Nov 4, 1948 Constituent Assembly speech introducing the Draft Constitution, Ambedkar declared that the individual—not the caste-segregated village—must be the unit of the Constitution, because Indian villages trapped Dalits outside the settlement boundary in daily servitude.',
    teachingTakeaway:
      'Making the *individual* (not the caste-village) the constitutional unit parallels Buddhist *attadīpa* and egalitarian citizenship.',
    distractorAnalysis: {
      0: {
        trapName: 'Agrarian Distortion',
        whyTempting: 'Ambedkar favored industrial modernization and collective agriculture.',
        refutation: 'He supported modernized, caste-free farming (States and Minorities), not abandoning agriculture.',
      },
      2: {
        trapName: 'Anachronistic Error',
        whyTempting: 'Random Buddhist insertion.',
        refutation: '1948 villages were dominated by upper-caste landlords, not Buddhist vihāras.',
      },
      3: {
        trapName: 'Trivial Fabrication',
        whyTempting: 'Charles Metcalfe coined "little republics" in English in 1830.',
        refutation: 'Ambedkar rejected Metcalfe’s romanticization on sociological grounds, not linguistic ones.',
      },
    },
  },
  {
    id: 'anl-q084',
    number: 84,
    tier: 'Intermediate',
    subfield: 'critique-of-chaturvarnya',
    topic: 'Riddles in Hinduism: Riddle of Rāma & Kṛṣṇa',
    sourceAnchor: 'B. R. Ambedkar, Riddles in Hinduism (BAWS Vol. 4, Appendix I)',
    stem: 'Why did the Appendix on Rāma and Kṛṣṇa in Ambedkar’s Riddles in Hinduism prove so philosophically unsettling to Hindu orthodoxy?',
    options: [
      'Because it claimed Rāma and Kṛṣṇa were European colonizers',
      'Because it evaluated legendary avatāras by ordinary human moral standards—pointing out Rāma’s execution of the Śūdra ascetic Śambūka, his killing of Vālin, and his treatment of Sītā—challenging blind divine infallibility',
      'Because it translated the Bhagavad Gītā into Arabic',
      'Because it praised Śambūka’s execution as upholding Chaturvarnya',
    ],
    correctIndex: 1,
    correctExplanation:
      'Applying rational moral scrutiny to Purāṇic/epic heroes, Ambedkar scrutinized Rāma’s slaying of Śambūka (for practicing tapas as a Śūdra) and treatment of Sītā to show how epic narratives reinforced caste and gender hierarchy under divine cover.',
    teachingTakeaway:
      'Testing sacred heroes by equal human morality laid the rational groundwork for Vows 2–3 renouncing Rāma and Kṛṣṇa as objects of worship.',
    distractorAnalysis: {
      0: {
        trapName: 'Absurd Fabrication',
        whyTempting: 'No basis in text.',
        refutation: 'Ambedkar analyzed the Vālmīki Rāmāyaṇa and Mahābhārata/Purāṇas internally.',
      },
      2: {
        trapName: 'Linguistic Nonsense',
        whyTempting: 'Random distraction.',
        refutation: 'Riddles was written in English analyzing Sanskrit epics.',
      },
      3: {
        trapName: 'Ethical Inversion',
        whyTempting: 'Completely reverses Ambedkar’s critique.',
        refutation: 'Ambedkar cited the Śambūka episode precisely to indict Brahmanical cruelty toward Śūdras.',
      },
    },
  },
  {
    id: 'anl-q085',
    number: 85,
    tier: 'Expert',
    subfield: 'critique-of-chaturvarnya',
    topic: 'Ambedkar on Bhagavad Gītā & Counter-Revolution',
    sourceAnchor: 'B. R. Ambedkar, Revolution and Counter-Revolution in Ancient India (BAWS Vol. 3)',
    stem: 'In his unfinished manuscript Revolution and Counter-Revolution in Ancient India, how does Ambedkar interpret the Bhagavad Gītā relative to Buddhism?',
    options: [
      'As an early Pāli Jātaka tale praising monastic celibacy',
      'As a Brahmanical counter-revolutionary text defending Chaturvarnya (svadharma) and war-duty against the egalitarian Buddhist revolution',
      'As a secular constitutional treatise written by Emperor Aśoka',
      'As a critique of Vedic ritual indistinguishable from the Kālāma Sutta',
    ],
    correctIndex: 1,
    correctExplanation:
      'Ambedkar framed Indian antiquity as a clash between the *Buddhist Revolution* (anti-caste, non-violent, egalitarian) and the *Brahmanical Counter-Revolution* (Puṣyamitra Śuṅga, Manusmṛti, and the Bhagavad Gītā philosophically re-defending Chaturvarnya and martial svadharma).',
    teachingTakeaway:
      'In Ambedkar’s historiography, Buddhism was India’s great social revolution; Manusmṛti and Gītā-svadharma represent the counter-revolution.',
    distractorAnalysis: {
      0: {
        trapName: 'Canonical Confusion',
        whyTempting: 'Both are ancient Indian dialogues.',
        refutation: 'The Gītā is part of the Mahābhārata and opposes ascetic renunciation of caste duty.',
      },
      2: {
        trapName: 'Aśokan Anachronism',
        whyTempting: 'Aśoka represents the Buddhist revolution in Ambedkar’s schema.',
        refutation: 'In Ambedkar’s manuscript, the Gītā belongs to the *anti-Buddhist counter-revolution* after Mauryan decline.',
      },
      3: {
        trapName: 'Harmonization Trap',
        whyTempting: 'Modern Neo-Vedāntins pair Gītā and Dhammapada peacefully.',
        refutation: 'Ambedkar explicitly argued the Gītā’s defense of varṇa-svadharma was an ideological polemic against Buddhism.',
      },
    },
  },
  {
    id: 'anl-q086',
    number: 86,
    tier: 'Intermediate',
    subfield: 'nagpur-conversion-22-vows',
    topic: 'Mukti Kon Pathe? (1936)',
    sourceAnchor: 'B. R. Ambedkar, Mukti Kon Pathe? ("What Way Emancipation?", May 31, 1936)',
    stem: 'In his 1936 Marathi speech Mukti Kon Pathe? ("What Way Emancipation?"), how did Ambedkar answer critics who claimed religious conversion would not help Dalits materially?',
    options: [
      'By claiming conversion guarantees instant wealth without work',
      'By arguing that staying within Hinduism guarantees eternal isolation and internalized humiliation, whereas joining a wider non-caste brotherhood restores self-respect, allies, and psychological freedom',
      'By promising that British troops would deport upper-caste landlords after conversion',
      'By abandoning economic and political struggles once conversion occurred',
    ],
    correctIndex: 1,
    correctExplanation:
      'Ambedkar showed both the *spiritual* benefit (breaking mental slavery to untouchability) and the *material/social* solidarity gained by leaving an isolated caste ghetto for a wider egalitarian religious community.',
    teachingTakeaway:
      'Conversion for Ambedkar operated simultaneously on consciousness (dignity) and sociology (breaking caste isolation).',
    distractorAnalysis: {
      0: {
        trapName: 'Materialist Bribe Caricature',
        whyTempting: 'Upper-caste critics accused Dalits of converting for material handouts.',
        refutation: 'Ambedkar explicitly rejected converting for rice or favors—insisting on self-respect and spiritual freedom.',
      },
      2: {
        trapName: 'Colonial Intervention Fiction',
        whyTempting: 'False historical trope.',
        refutation: 'Ambedkar never relied on British troops to deport landlords.',
      },
      3: {
        trapName: 'Quietist Dichotomy',
        whyTempting: 'Assumes religion replaces politics.',
        refutation: 'He insisted conversion *empowers* sustained civic and economic struggle.',
      },
    },
  },
  {
    id: 'anl-q087',
    number: 87,
    tier: 'Intermediate',
    subfield: 'nagpur-conversion-22-vows',
    topic: 'Why Nagpur Was Chosen for 1956',
    sourceAnchor: 'B. R. Ambedkar, Nagpur Conversion Speech (Oct 15, 1956), BAWS Vol. 17, Part 3',
    stem: 'In his October 15, 1956 speech at Nagpur, what historical reason did Dr. Ambedkar give for selecting Nagpur as the site of the Great Conversion?',
    options: [
      'Solely to provoke a confrontation with the RSS headquarters nearby',
      'Because Nagpur was historically the homeland of the ancient Nāga people—great propagators and protectors of the Buddha’s Dhamma in India—and a vibrant center of Dalit awakening',
      'Because Nagpur was the only city in India with a railway station',
      'Because the Burmese Prime Minister lived permanently in Nagpur',
    ],
    correctIndex: 1,
    correctExplanation:
      'Ambedkar explicitly addressed press rumors on Oct 15, explaining he did not choose Nagpur out of spite toward the RSS, but to honor the ancient *Nāgas* (associated with Nagpur and the Nāga river) whom historical records depict as fierce champions of Buddhism against Āryan Brahmanism.',
    teachingTakeaway:
      'Choosing Nagpur reclaimed ancient Nāga–Buddhist geography right in the heart of central India.',
    distractorAnalysis: {
      0: {
        trapName: 'Press Rumor Trap',
        whyTempting: 'Newspaper reporters immediately asked Ambedkar if he picked Nagpur to needle the RSS!',
        refutation: 'Ambedkar explicitly denied that motive in his Oct 15 speech, citing Nāga-Buddhist history instead.',
      },
      2: {
        trapName: 'Absurd Infrastructure Claim',
        whyTempting: 'Nagpur *is* centrally connected by rail, making travel easier.',
        refutation: 'Rail access helped attendance, but Ambedkar’s *stated historical reason* was the ancient Nāgas.',
      },
      3: {
        trapName: 'Biographical Fabrication',
        whyTempting: 'U Nu did correspond with Ambedkar.',
        refutation: 'Burmese Prime Minister U Nu resided in Rangoon, not Nagpur.',
      },
    },
  },
  {
    id: 'anl-q088',
    number: 88,
    tier: 'Intermediate',
    subfield: 'nagpur-conversion-22-vows',
    topic: 'Date Significance: Ashoka Vijayadashami',
    sourceAnchor: 'Nagpur Conversion Records (Oct 14, 1956); Eleanor Zelliot (1992)',
    stem: 'Why was October 14, 1956 calendrically significant in Ambedkar’s choice of date for the Nagpur Dhamma Dīkṣā?',
    options: [
      'It was the exact 100th anniversary of the 1857 Uprising.',
      'It fell on Vijayadashami—reclaimed in Buddhist tradition as Ashoka Vijayadashami, commemorating Emperor Aśoka’s turn to Buddhism after the Kalinga War—and occurred during the 2,500th Buddha Jayantī year (1956).',
      'It was the birthday of Karl Marx.',
      'It was mandated by the Supreme Court of India.',
    ],
    correctIndex: 1,
    correctExplanation:
      'October 14, 1956 combined Ashoka Vijayadashami (reinterpreting Dussehra/Vijayadashami through Emperor Aśoka’s renunciation of war for Dhamma-vijaya) with the global 2,500th Buddha Jayantī year.',
    teachingTakeaway:
      'Ashoka Vijayadashami transformed a martial Hindu festival date into a celebration of non-violent Dhamma-vijaya.',
    distractorAnalysis: {
      0: {
        trapName: 'Year Math Error',
        whyTempting: '1956 is close to 1957.',
        refutation: '1857 + 100 = 1957, not October 14, 1956.',
      },
      2: {
        trapName: 'Biographical Confusion',
        whyTempting: 'Mixes Buddha or Karl Marx.',
        refutation: 'Karl Marx was born on May 5, 1818.',
      },
      3: {
        trapName: 'Legal Fabrication',
        whyTempting: 'Ambedkar was a jurist.',
        refutation: 'The Supreme Court played zero role in choosing the religious ceremony date.',
      },
    },
  },
  {
    id: 'anl-q089',
    number: 89,
    tier: 'Advanced',
    subfield: 'nagpur-conversion-22-vows',
    topic: 'Why Ambedkar Declined Islam, Christianity & Sikhism',
    sourceAnchor: 'B. R. Ambedkar, Comparative Conversion Speeches & 1950 Essay; Dhananjay Keer',
    stem: 'During his twenty-one-year evaluation between Yeola (1935) and Nagpur (1956), why did Ambedkar ultimately choose Buddhism over Islam or Christianity?',
    options: [
      'Because he believed Christianity and Islam were indigenous Indian religions while Buddhism was European',
      'Because Buddhism offered an indigenous South Asian civilization rooted in rationalist non-theism, Liberty–Equality–Fraternity, and an anti-caste heritage free of colonial/denationalizing stigma or imported caste stratification',
      'Because Islamic and Christian leaders banned Dalits from entering their faiths',
      'Because he wished to restore Brahmanical Vedic sacrifices through Buddhism',
    ],
    correctIndex: 1,
    correctExplanation:
      'Ambedkar weighed social solidarity alongside philosophical compatibility and national rootedness: he noted that Indian Christian and Muslim communities had sadly reproduced caste subdivisions internally and risked alienating Dalits from India’s ancient heritage, whereas Buddhism was fiercely egalitarian, rational, and deeply Indian.',
    teachingTakeaway:
      'Buddhism uniquely solved three problems at once: rationalist non-theism, anti-caste ethics, and indigenous Indian roots.',
    distractorAnalysis: {
      0: {
        trapName: 'Geographic Inversion',
        whyTempting: 'Exact opposite of historical geography.',
        refutation: 'Buddhism originated in India, whereas Christianity and Islam originated in West Asia.',
      },
      2: {
        trapName: 'Access Fabrication',
        whyTempting: 'False historical claim.',
        refutation: 'Both Christian and Muslim leaders actively welcomed and courted Ambedkar after 1935.',
      },
      3: {
        trapName: 'Sacrificial Nonsense',
        whyTempting: 'Contradicts everything Ambedkar wrote.',
        refutation: 'Buddhism famously abolished Vedic animal sacrifice.',
      },
    },
  },
  {
    id: 'anl-q090',
    number: 90,
    tier: 'Intermediate',
    subfield: 'nagpur-conversion-22-vows',
    topic: 'Vows 6–8: Breaking Economic & Ritual Dependence on Priests',
    sourceAnchor: 'The 22 Vows (Oct 14, 1956), Vows 6–8',
    stem: 'What everyday domestic practices do Vows 6, 7, and 8 of the 22 Vows target?',
    options: [
      'Agricultural irrigation and masonry',
      'Performing śrāddha and piṇḍadāna (Brahmin-officiated ancestor rites) and hiring Brahmins to conduct any domestic ceremony',
      'Studying Pāli and Sanskrit grammar at universities',
      'Wearing blue clothing on national holidays',
    ],
    correctIndex: 1,
    correctExplanation:
      'Vow 6 rejects śrāddha and piṇḍadāna; Vow 7 pledges never to act contrary to the Buddha’s Dhamma; Vow 8 vows never to allow any ceremony to be performed by Brahmin priests—breaking everyday ritual and financial dependence on caste priestcraft.',
    teachingTakeaway:
      'Vows 6 and 8 turned every Navayāna birth, wedding, and funeral into an autonomous Buddhist community ceremony.',
    distractorAnalysis: {
      0: {
        trapName: 'Secular Craft Distractor',
        whyTempting: 'Unrelated occupations.',
        refutation: 'Vows 6–8 address lifecycle rituals and priestly monopoly.',
      },
      2: {
        trapName: 'Educational Inversion',
        whyTempting: 'Remember Ambedkar’s "Educate, Agitate, Organize."',
        refutation: 'Ambedkar championed scholarship, including Pāli studies.',
      },
      3: {
        trapName: 'Color-Symbolism Distractor',
        whyTempting: 'Blue became an Ambedkarite flag color.',
        refutation: 'The 22 Vows never restrict clothing colors.',
      },
    },
  },
  {
    id: 'anl-q091',
    number: 91,
    tier: 'Basic',
    subfield: 'nagpur-conversion-22-vows',
    topic: 'Vows 19–22: Renunciation of Hinduism & New Birth',
    sourceAnchor: 'The 22 Vows (Oct 14, 1956), Vows 19–22',
    stem: 'How do the concluding vows (Vows 19–22) summarize the meaning of embracing Buddhism at Nagpur?',
    options: [
      'They promise obedience to a hereditary Dalit king.',
      'They renounce Hinduism as based on inequality and harmful to human dignity, declare Buddhism the true Dhamma, affirm a "new birth" (navajanma), and vow to conduct life in accordance with the Buddha’s teachings.',
      'They instruct converts to conceal their Buddhist identity in public.',
      'They limit conversion strictly to elderly retirees.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Vow 19 explicitly renounces Hinduism because it stands on inequality and stunts humanity; Vow 20 affirms firm faith in Saddhamma; Vow 21 declares a "new birth"; Vow 22 pledges to live henceforth according to the Buddha’s Dhamma.',
    teachingTakeaway:
      'Vow 21’s "new birth" (*navajanma*) replaces Brahmanical "twice-born" (*dvija*) privilege with ethical rebirth into dignity.',
    distractorAnalysis: {
      0: {
        trapName: 'Monarchical Nonsense',
        whyTempting: 'Random political fabrication.',
        refutation: 'Ambedkar championed republican equality, never hereditary kingship.',
      },
      2: {
        trapName: 'Secrecy Inversion',
        whyTempting: 'Crypto-conversion occurs under persecution.',
        refutation: 'Nagpur was a massive, public, open declaration of dignity.',
      },
      3: {
        trapName: 'Age-Limit Fabrication',
        whyTempting: 'Traditional *vānaprastha* occurs in old age.',
        refutation: 'Families, youth, women, and children all took the 22 Vows together.',
      },
    },
  },
  {
    id: 'anl-q092',
    number: 92,
    tier: 'Advanced',
    subfield: 'nagpur-conversion-22-vows',
    topic: 'Vow 11 & 12: Eightfold Path & Ten Pāramitās',
    sourceAnchor: 'The 22 Vows (Oct 14, 1956), Vows 11–12',
    stem: 'Which canonical Buddhist doctrinal matrices are explicitly pledged by name in Vows 11 and 12 of the 22 Vows?',
    options: [
      'The Twelve Nidānas and Four Dhyānas',
      'The Noble Eightfold Path (Aṣṭāṅga Mārga) and the Ten Pāramitās (Perfections)',
      'The Five Skandhas and Seventy-Five Dharmas',
      'The Three Kāyas and Four Tantra Classes',
    ],
    correctIndex: 1,
    correctExplanation:
      'Vow 11 pledges to follow the Noble Eightfold Path taught by the Buddha, and Vow 12 pledges to observe the Ten Pāramitās (perfections such as generosity, morality, wisdom, patience, truthfulness, loving-kindness, equanimity).',
    teachingTakeaway:
      'Far from discarding classical Buddhist praxis, Vows 11–18 embed the Eightfold Path, Ten Pāramitās, and Five Precepts directly into lay life.',
    distractorAnalysis: {
      0: {
        trapName: 'Alternative Canonical List',
        whyTempting: 'Both are authentic Buddhist lists.',
        refutation: 'Vows 11 and 12 specifically name the *Eightfold Path* and *Ten Pāramitās*.',
      },
      2: {
        trapName: 'Sarvāstivāda Scholastic Mix',
        whyTempting: '75 Dharmas belong to Vaibhāṣika Abhidharma.',
        refutation: 'Abhidharma taxonomies do not appear in the 22 Vows.',
      },
      3: {
        trapName: 'Vajrayāna Taxonomy',
        whyTempting: 'Four tantra classes belong to Tibetan scholasticism.',
        refutation: 'The 22 Vows draw on Pāli/general Buddhist ethical paths, not Tantra.',
      },
    },
  },
  {
    id: 'anl-q093',
    number: 93,
    tier: 'Intermediate',
    subfield: 'nagpur-conversion-22-vows',
    topic: 'Constitutional Scheduled Caste Status Dilemma (1956)',
    sourceAnchor: 'Constitution (Scheduled Castes) Order, 1950; Eleanor Zelliot (1992)',
    stem: 'What severe legal penalty did Dalits knowingly accept in 1956 under the Constitution (Scheduled Castes) Order of 1950 when they publicly converted to Buddhism?',
    options: [
      'Immediate loss of Indian citizenship and voting rights',
      'Loss of statutory Scheduled Caste reservation benefits in education and government employment (until the 1990 amendment extended SC status to Buddhist converts)',
      'Automatic imprisonment for five years',
      'Confiscation of all personal bank accounts',
    ],
    correctIndex: 1,
    correctExplanation:
      'Under Paragraph 3 of the 1950 Presidential Order, only Hindu (and from 1956, Sikh) Dalits qualified for SC reservations—meaning Nagpur converts sacrificed material quotas for spiritual self-respect until 1990 when V. P. Singh’s government extended SC status to Dalit Buddhists.',
    teachingTakeaway:
      'Sacrificing statutory reservations in 1956 demolishes the cynical slander that Dalits converted for material gain.',
    distractorAnalysis: {
      0: {
        trapName: 'Citizenship Exaggeration',
        whyTempting: 'Conflates statutory quota definitions with constitutional citizenship.',
        refutation: 'Converts retained full fundamental rights and voting citizenship.',
      },
      2: {
        trapName: 'Criminalization Myth',
        whyTempting: 'Later state "anti-conversion" laws targeted forced/inducement conversion.',
        refutation: 'Voluntary conversion in 1956 was a protected Article 25 right, not a crime.',
      },
      3: {
        trapName: 'Financial Exaggeration',
        whyTempting: 'No legal basis.',
        refutation: 'The exact statutory cost was Paragraph 3 exclusion from SC reservation lists (1956–1990).',
      },
    },
  },
  {
    id: 'anl-q094',
    number: 94,
    tier: 'Intermediate',
    subfield: 'nagpur-conversion-22-vows',
    topic: 'Oct 15, 1956 Explanatory Address',
    sourceAnchor: 'B. R. Ambedkar, Nagpur Speech (Oct 15, 1956), BAWS Vol. 17, Part 3',
    stem: 'In his emotional October 15, 1956 address the day after the Nagpur conversion, how did Ambedkar describe his lifelong effort to ensure his followers were not misled into a half-baked path?',
    options: [
      'He apologized for choosing Buddhism quickly without studying it.',
      'He compared his 21-year preparation since Yeola to a careful father steering his community safely into a noble, pure, indigenous religion where he felt "as if released from hell"—demanding converts live morally so they never bring shame to the Buddha.',
      'He instructed followers to build only golden statues and ignore education.',
      'He announced his immediate resignation from public intellectual life.',
    ],
    correctIndex: 1,
    correctExplanation:
      'On October 15, Ambedkar spoke candidly about his 21 years since Yeola, the burden of leading millions, his profound sense of liberation ("as if released from hell"), and his stern charge that converts uphold ethical dignity lest outsiders mock Buddhism.',
    teachingTakeaway:
      'Freedom at Nagpur carried heavy moral responsibility: converts had to embody Saddhamma in conduct.',
    distractorAnalysis: {
      0: {
        trapName: 'Inversion of Preparation',
        whyTempting: 'Critics claimed he rushed.',
        refutation: 'He explicitly explained the 21-year deliberation from 1935 to 1956.',
      },
      2: {
        trapName: 'Material/Idol Distractor',
        whyTempting: 'Opposes his actual values.',
        refutation: 'He urged education, cleanliness, sobriety, and moral dignity.',
      },
      3: {
        trapName: 'Retirement Myth',
        whyTempting: 'He died seven weeks later.',
        refutation: 'He traveled to Kathmandu in November 1956 and worked on TBHD up to his final night.',
      },
    },
  },
  {
    id: 'anl-q095',
    number: 95,
    tier: 'Expert',
    subfield: 'nagpur-conversion-22-vows',
    topic: 'Two-Stage Choreography & Vinaya Legitimacy',
    sourceAnchor: 'Nagpur Dīkṣā Accounts; Sangharakshita (1986)',
    stem: 'Why did traditional Theravāda observers notice something unprecedented yet canonically intelligible in the choreography of the October 14, 1956 Nagpur ceremony?',
    options: [
      'Because Ambedkar used Tibetan vajra bells during Tiśaraṇa',
      'Because Ambedkar first received orthodox Tiśaraṇa–Pañcaśīla from a Burmese Mahāsthavira (honoring monastic lineage), and then—as a lay upāsaka—administered Refuge, Precepts, and 22 new socio-ethical vows to half a million converts',
      'Because Chandramani Mahasthavir refused to recite Pāli',
      'Because no Pāli formulas were used at all during the ceremony',
    ],
    correctIndex: 1,
    correctExplanation:
      'Canonically, any Buddhist can invite others to take the Three Refuges, yet mass lay-led dīkṣā paired with 22 explicit anti-caste vows was historically unprecedented—balancing Burmese monastic endorsement with bold lay egalitarianism.',
    teachingTakeaway:
      'Stage 1 (Chandramani → Ambedkar) + Stage 2 (Ambedkar → congregation) = lineage + democratic innovation.',
    distractorAnalysis: {
      0: {
        trapName: 'Tantric Misplacement',
        whyTempting: 'Vajra bells belong to Vajrayāna.',
        refutation: 'Deekshabhoomi followed Theravāda Pāli recitation plus Marathi vows.',
      },
      2: {
        trapName: 'Linguistic Falsehood',
        whyTempting: 'Inverts what happened.',
        refutation: 'Chandramani led Ambedkar in standard Pāli Tiśaraṇa and Pañcaśīla.',
      },
      3: {
        trapName: 'Non-Canonical Caricature',
        whyTempting: 'Exaggerates Navayāna’s novelty.',
        refutation: 'Pāli Buddham/Dhammam/Sangham saraṇaṃ gacchāmi opened the entire ceremony.',
      },
    },
  },
  {
    id: 'anl-q096',
    number: 96,
    tier: 'Intermediate',
    subfield: 'buddha-and-his-dhamma',
    topic: 'Posthumous Publication of TBHD (1957)',
    sourceAnchor: 'The Buddha and His Dhamma (1957), People’s Education Society / BAWS Vol. 11',
    stem: 'When and under what circumstances was Ambedkar’s magnum opus The Buddha and His Dhamma first published?',
    options: [
      'In 1936 alongside Annihilation of Caste',
      'Posthumously in 1957 by the People’s Education Society (Siddharth College Publications) after Ambedkar completed the manuscript days before his death on December 6, 1956',
      'In 1947 as an appendix to the Indian Independence Act',
      'In 1975 by the Government of Burma',
    ],
    correctIndex: 1,
    correctExplanation:
      'Ambedkar labored tirelessly on the manuscript through late 1956—completing the preface/introduction right before his mahāparinirvāṇa on December 6, 1956—and the People’s Education Society published it in 1957.',
    teachingTakeaway:
      'TBHD was literally Ambedkar’s final philosophical testament, published posthumously in 1957.',
    distractorAnalysis: {
      0: {
        trapName: 'Early-Date Error',
        whyTempting: '1936 was his great anti-caste manifesto.',
        refutation: 'TBHD was drafted in the 1950s and published in 1957.',
      },
      2: {
        trapName: 'Legal-Document Fabrication',
        whyTempting: 'Mixes 1947 constitutional work with TBHD.',
        refutation: 'TBHD is a standalone philosophical work published in 1957.',
      },
      3: {
        trapName: 'Publisher/Date Fabrication',
        whyTempting: 'Ambedkar visited Burma in 1954.',
        refutation: 'It was published in Bombay in 1957 by Ambedkar’s own People’s Education Society.',
      },
    },
  },
  {
    id: 'anl-q097',
    number: 97,
    tier: 'Advanced',
    subfield: 'buddha-and-his-dhamma',
    topic: 'Rejection of Āḷāra Kālāma & Extreme Tapas',
    sourceAnchor: 'The Buddha and His Dhamma, Book I, Part IV',
    stem: 'Why does Book I of The Buddha and His Dhamma emphasize Siddhārtha’s rejection of both Āḷāra Kālāma/Uddaka Rāmaputta’s trance states and extreme bodily self-mortification?',
    options: [
      'To prove Siddhārtha preferred hedonistic palace luxury',
      'To show that neither metaphysical yogic absorption (which leaves social suffering intact) nor bodily self-torture solves human dukkha, pointing instead to rational moral awakening (the Middle Way)',
      'To argue that breathing meditation is strictly forbidden by the 22 Vows',
      'To claim Āḷāra Kālāma was a disciple of Karl Marx',
    ],
    correctIndex: 1,
    correctExplanation:
      'Following early Nikāya accounts (MN 26 / MN 36) while sharpening their ethical import, Ambedkar highlights that yogic trance escapes reality without healing social conflict, and ascetic self-torture weakens the intellect needed for Prajñā.',
    teachingTakeaway:
      'Navayāna’s Middle Way rejects both hedonistic greed and anti-rational asceticism.',
    distractorAnalysis: {
      0: {
        trapName: 'Hedonist Strawman',
        whyTempting: 'Opposes extreme tapas.',
        refutation: 'The Middle Way explicitly rejects sensual indulgence (*kāmasukhallikānuyoga*) alongside self-mortification.',
      },
      2: {
        trapName: 'Anti-Meditation Distortion',
        whyTempting: 'Ambedkar de-emphasized passive trance.',
        refutation: 'TBHD affirms mindfulness and mental cultivation (*samādhi* / *citta-bhāvanā*) when integrated with ethical wisdom, rejecting only escapism.',
      },
      3: {
        trapName: 'Absurd Anachronism',
        whyTempting: 'Comical mix.',
        refutation: 'Āḷāra Kālāma was a 5th-century BCE Śramaṇa/Upaniṣadic teacher.',
      },
    },
  },
  {
    id: 'anl-q098',
    number: 98,
    tier: 'Intermediate',
    subfield: 'buddha-and-his-dhamma',
    topic: 'Yaśa, Śāriputra & Equal Standing in Book II',
    sourceAnchor: 'The Buddha and His Dhamma, Book II ("The Campaign of Conversion")',
    stem: 'What pattern does Ambedkar highlight in Book II of The Buddha and His Dhamma by placing the conversions of wealthy merchant Yaśa, Brahmin scholars Śāriputra and Maudgalyāyana, and low-caste disciples like Upāli side by side?',
    options: [
      'That only wealthy merchants funded the Saṅgha while lower castes were excluded from leadership',
      'That the Dhamma appealed across every stratum—rich, learned, outcaste, and women—creating a genuinely universal, barrier-free community',
      'That Śāriputra forced Upāli to perform menial cleaning inside the monastery',
      'That the Buddha preached two contradictory teachings: one secret for Brahmins and one simple for merchants',
    ],
    correctIndex: 1,
    correctExplanation:
      'Ambedkar deliberately showcases conversions across merchant, Brahmin, Kṣatriya, barber, and scavenger backgrounds to demonstrate that Saddhamma dismantled class and caste pride from the very outset of the Buddha’s mission.',
    teachingTakeaway:
      'Universality—neither upper-caste exclusivity nor reverse exclusion—marks the early Saṅgha in TBHD.',
    distractorAnalysis: {
      0: {
        trapName: 'Class-Segregation Error',
        whyTempting: 'Yaśa and Anāthapiṇḍika were wealthy patrons.',
        refutation: 'Inside the Saṅgha, former wealth gave zero seniority; Upāli ranked ahead of princes.',
      },
      2: {
        trapName: 'Hierarchy Projection',
        whyTempting: 'Projects caste labor divisions onto the Saṅgha.',
        refutation: 'Upāli became the foremost master of *Vinaya* discipline, respected by all.',
      },
      3: {
        trapName: 'Esoteric Double-Truth Error',
        whyTempting: 'Mimics Brahmanical *adhikāra* restriction.',
        refutation: 'In the Mahāparinibbāna Sutta and TBHD, the Buddha explicitly declares he holds no "closed fist of a teacher."',
      },
    },
  },
  {
    id: 'anl-q099',
    number: 99,
    tier: 'Advanced',
    subfield: 'buddha-and-his-dhamma',
    topic: 'Mahāprajāpatī Gautamī & Women’s Ordination',
    sourceAnchor: 'The Buddha and His Dhamma, Book II / Book V (Women & Bhikkhunī Saṅgha)',
    stem: 'How does Ambedkar treat the ordination of Mahāprajāpatī Gautamī and women’s spiritual equality in The Buddha and His Dhamma?',
    options: [
      'He argues women are karmically incapable of awakening until reborn as men.',
      'He celebrates the Buddha’s radical break with Brahmanical gender subordination by affirming women’s equal capacity for enlightenment and admitting them to the Saṅgha (while critiquing later monastic restrictions).',
      'He deletes all female disciples from the text.',
      'He endorses Manusmṛti’s rule that a woman must always remain under male guardianship.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Consistent with his lifelong defense of women’s equality (Castes in India, Hindu Code Bill), Ambedkar highlights Mahāprajāpatī Gautamī, Viśākhā, Prakṛti, and Ambapālī to prove Buddhism affirmed women’s equal moral and intellectual capacity against Manu’s tutelage.',
    teachingTakeaway:
      'Women’s equality in TBHD directly echoes Ambedkar’s 1916 insight linking caste endogamy to patriarchal control.',
    distractorAnalysis: {
      0: {
        trapName: 'Later Misogynist Interpolation Trap',
        whyTempting: 'Some later sectarian texts questioned women’s attainment of Buddhahood.',
        refutation: 'The Pāli canon (and TBHD) explicitly affirms women attain full arahatship/awakening (*mahāprajñā*).',
      },
      2: {
        trapName: 'Factual Falsehood',
        whyTempting: 'Pure guess.',
        refutation: 'Ambedkar devotes prominent sections to Mahāprajāpatī Gautamī, Yaśodharā, Sujātā, Viśākhā, and Prakṛti.',
      },
      3: {
        trapName: 'Manusmṛti Inversion',
        whyTempting: 'Completely contradicts Ambedkar.',
        refutation: 'Ambedkar explicitly contrasted Buddha’s liberation of women with Manu’s "na strī svātantryam arhati."',
      },
    },
  },
  {
    id: 'anl-q100',
    number: 100,
    tier: 'Expert',
    subfield: 'buddha-and-his-dhamma',
    topic: 'Element Recombination vs. Soul Transmigration in Book IV',
    sourceAnchor: 'The Buddha and His Dhamma, Book IV, Part II, Section III ("Rebirth")',
    stem: 'In Book IV, Part II of The Buddha and His Dhamma, what physicalist account does Ambedkar propose to reinterpret the word "rebirth" without violating anattā or science?',
    options: [
      'An astral subtle body (liṅga-śarīra) travels between galaxies seeking a high-caste womb.',
      'At death, the body’s four physical elements (earth, water, fire, air / mahābhūtas) disperse and recombine into new natural forms—while moral kamma shapes the living social world rather than a migrating personal soul.',
      'Consciousness freezes inside stupas until Maitreya descends.',
      'Each person is literally reborn as their own grandchild.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In one of TBHD’s boldest hermeneutic moves (Book IV, Part II), Ambedkar draws on materialist/scientific conservation of matter—explaining "rebirth" as physical element-recombination after death, while keeping moral kamma wholly empirical in human society.',
    teachingTakeaway:
      'Book IV splits *kamma* (living moral/social causation) from *rebirth* (material element recycling), neutralizing caste fatalism permanently.',
    distractorAnalysis: {
      0: {
        trapName: 'Sāṅkhya/Theosophical Subtle-Body Error',
        whyTempting: 'Sāṅkhya and Theosophy posit a migrating *liṅga-śarīra*.',
        refutation: 'Ambedkar rejected any subtle migrating soul-vehicle as incompatible with anattā.',
      },
      2: {
        trapName: 'Relic Fabrication',
        whyTempting: 'Relics are placed in stupas.',
        refutation: 'Nothing in TBHD teaches consciousness freezing inside stupas.',
      },
      3: {
        trapName: 'Folk Myth Distractor',
        whyTempting: 'Some folk traditions imagine ancestral return in grandchildren.',
        refutation: 'Ambedkar explicitly speaks of universal physical elements (*mahābhūtas*) returning to nature.',
      },
    },
  },
  {
    id: 'anl-q101',
    number: 101,
    tier: 'Basic',
    subfield: 'buddha-and-his-dhamma',
    topic: 'The Śākya–Koliya Water Dispute (Book I)',
    sourceAnchor: 'The Buddha and His Dhamma, Book I, Part II ("Why He Left Home")',
    stem: 'In Book I of The Buddha and His Dhamma, what concrete political crisis triggers Siddhārtha Gautama’s renunciation (parivrājā) instead of the traditional legend of the Four Sights?',
    options: [
      'A dispute over the waters of the Rohiṇī River between the Śākya and Koliya republics, where Siddhārtha opposed war and accepted exile.',
      'A royal decree banning all philosophical debate in Kapilavastu.',
      'An invasion of Magadha by Alexander of Macedon.',
      'A famine caused by the refusal of Brahmins to perform Vedic rain sacrifices.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Ambedkar rejects the traditional Four Sights (old age, sickness, death, ascetic) as psychologically implausible for a 29-year-old prince, reconstructing instead the Rohiṇī River water dispute between the Śākyas and Koliyas (drawn from Jātaka/commentarial lore) in which Siddhārtha voted against war in the Śākya Sangha and chose exile.',
    teachingTakeaway:
      'For Ambedkar, Siddhārtha’s renunciation is an act of anti-war civic conscience, not sudden existential shock at mortality.',
    distractorAnalysis: {
      1: {
        trapName: 'Fabricated Decree',
        whyTempting: 'Authoritarian censorship is a common political trope.',
        refutation: 'The Śākya Sangha operated by republican deliberation and voting, not a ban on debate.',
      },
      2: {
        trapName: 'Anachronistic Invasion',
        whyTempting: 'Alexander’s campaign (326 BCE) is famous in Indian history.',
        refutation: 'Alexander lived over a century after the Buddha’s lifetime.',
      },
      3: {
        trapName: 'Vedic Ritual Fable',
        whyTempting: 'Ambedkar critiques Vedic sacrifices elsewhere.',
        refutation: 'Book I specifically centers on the Śākya–Koliya conflict over the Rohiṇī River.',
      },
    },
  },
  {
    id: 'anl-q102',
    number: 102,
    tier: 'Intermediate',
    subfield: 'buddha-and-his-dhamma',
    topic: 'Critique of the Traditional Four Sights',
    sourceAnchor: 'The Buddha and His Dhamma, Introduction ("Four Problems")',
    stem: 'Why does Ambedkar reject the traditional narrative that Siddhārtha renounced the world after seeing an old man, a sick man, and a corpse at age twenty-nine?',
    options: [
      'Because he believed the Buddha never experienced aging or illness.',
      'Because he argued it is absurd that an educated twenty-nine-year-old prince with a wife and child would have never before seen old age, sickness, or death.',
      'Because the Four Sights appear only in Chinese Mahāyāna sūtras.',
      'Because he wanted to prove the Buddha was born a Brahmin rather than a Kṣatriya.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In the Introduction to TBHD, Ambedkar lists the cause of Parivrājā as his First Problem: it "does not appeal to reason" that a 29-year-old married man had never seen old age, sickness, or death until that chariot ride.',
    teachingTakeaway:
      'Ambedkar applies a rationalist plausibility test to canonical hagiography before reconstructing the Śākya–Koliya narrative.',
    distractorAnalysis: {
      0: {
        trapName: 'Docetic Misreading',
        whyTempting: 'Some Mahāsaṅghika/Lokottaravāda views elevated the Buddha above ordinary physiology.',
        refutation: 'Ambedkar insists on a thoroughly human, historical Buddha.',
      },
      2: {
        trapName: 'Provenance Error',
        whyTempting: 'Many legends were elaborated in later texts.',
        refutation: 'The Four Sights motif is already present in Pāli traditions (e.g., Mahāpadāna Sutta applied to Vipassī, later Buddhacarita/Nidānakathā).',
      },
      3: {
        trapName: 'Varṇa Inversion',
        whyTempting: 'Ambedkar critiques Brahmanical interpolations.',
        refutation: 'He fully affirms Siddhārtha’s Śākya Kṣatriya republican heritage.',
      },
    },
  },
  {
    id: 'anl-q103',
    number: 103,
    tier: 'Intermediate',
    subfield: 'buddha-and-his-dhamma',
    topic: 'Hermeneutic Criterion of Buddhavacana',
    sourceAnchor: 'The Buddha and His Dhamma, Book III, Part I & Book IV, Part II',
    stem: 'What hermeneutic principle does Ambedkar invoke in The Buddha and His Dhamma when confronting Pāli passages that appear fatalistic, superstitious, or caste-accommodating?',
    options: [
      'Every word preserved in the Pāli Tipiṭaka must be accepted as literal, infallible revelation.',
      'Only Sanskrit Mahāyāna texts are authentic; the Pāli canon is wholly fabricated.',
      'The Buddha’s authentic teaching is rational and ethical; passages contradicting reason, equality, and *karuṇā* are likely later monastic or Brahmanical interpolations.',
      'Whatever a living monk pronounces during Vesak supersedes written scripture.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Drawing on the Kālāma Sutta’s spirit and modern historical-critical method, Ambedkar treats consistency with reason, moral equality, and human welfare as the touchstone for separating core Buddhavacana from later monk-interpolations.',
    teachingTakeaway:
      'Ambedkar’s canon-criticism is principled rather than arbitrary: ethical coherence and rationality act as the hermeneutic filter.',
    distractorAnalysis: {
      0: {
        trapName: 'Scriptural Inerrancy Fallacy',
        whyTempting: 'Orthodox traditions often treat the Tipiṭaka as closed and authoritative.',
        refutation: 'Ambedkar explicitly rejects scriptural infallibility in both *Annihilation of Caste* and *TBHD*.',
      },
      1: {
        trapName: 'Sectarian Inversion',
        whyTempting: 'Ambedkar praises *karuṇā* and *prajñā*, which are prominent in Mahāyāna.',
        refutation: 'TBHD relies overwhelmingly on Pāli Nikāyas, Dhammapada, Sutta Nipāta, and Jātaka sources.',
      },
      3: {
        trapName: 'Clerical Authority Trap',
        whyTempting: 'Traditionalism elevates monastic hierarchy.',
        refutation: 'Ambedkar’s fourth problem in TBHD explicitly critiques passive, self-absorbed monasticism.',
      },
    },
  },
  {
    id: 'anl-q104',
    number: 104,
    tier: 'Advanced',
    subfield: 'buddha-and-his-dhamma',
    topic: 'The Second Problem: Four Noble Truths as Gospel of Pessimism',
    sourceAnchor: 'The Buddha and His Dhamma, Introduction ("Second Problem")',
    stem: 'Why does Ambedkar identify the traditional formulation of the Four Noble Truths as his "Second Problem" in the Introduction to The Buddha and His Dhamma?',
    options: [
      'Because he thought four was an unlucky number in Magadhan numerology.',
      'Because presenting life itself as wholly suffering (*dukkha*) without grounding it in social exploitation turns Buddhism into a "gospel of pessimism" that demobilizes the oppressed.',
      'Because the Four Noble Truths were copied verbatim from the Bhagavad Gītā.',
      'Because he wanted to replace the Eightfold Path with a Twelvefold Vedic Sacrifice.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Ambedkar warns that if Buddhism is reduced to "everything is suffering, desire is its cause, renounce desire," it becomes a pessimistic quietism. Instead, he highlights *dukkha* as concrete human misery—including poverty, exploitation, and social injustice—resolvable through ethical action and the Eightfold Path.',
    teachingTakeaway:
      'Ambedkar’s critique of "pessimism" does not discard *dukkha* or the Eightfold Path; it socializes *dukkha* so liberation includes structural transformation.',
    distractorAnalysis: {
      0: {
        trapName: 'Trivial Numerology Distractor',
        whyTempting: 'Purely invented.',
        refutation: 'Ambedkar’s objection is philosophical and sociological, not numerological.',
      },
      2: {
        trapName: 'Chronological Inversion',
        whyTempting: 'Both texts discuss suffering and desire.',
        refutation: 'Ambedkar viewed the Gītā as a post-Buddhist Brahmanical counter-revolution, not the source of the Four Noble Truths.',
      },
      3: {
        trapName: 'Vedic Ritual Error',
        whyTempting: 'Contradicts everything Ambedkar wrote.',
        refutation: 'Ambedkar affirms the Noble Eightfold Path as the core of *Saddhamma* (and Vow 11).',
      },
    },
  },
  {
    id: 'anl-q105',
    number: 105,
    tier: 'Advanced',
    subfield: 'buddha-and-his-dhamma',
    topic: 'The Fourth Problem: Role of the Bhikkhu',
    sourceAnchor: 'The Buddha and His Dhamma, Introduction ("Fourth Problem") & Book V',
    stem: 'In his "Fourth Problem" in the Introduction to The Buddha and His Dhamma, what ambiguity about the Buddhist bhikkhu does Ambedkar seek to resolve?',
    options: [
      'Whether bhikkhus should be permitted to own hereditary landed estates.',
      'Whether the bhikkhu was meant to be a self-absorbed ascetic seeking private salvation, or a "social servant" (*bahujana hitāya*) dedicated to moral instruction and service.',
      'Whether bhikkhus must recite the Vedas before morning alms-rounds.',
      'Whether bhikkhus should replace elected prime ministers in modern republics.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Ambedkar asks: "Was the Bhikshu to be a perfect man [for himself alone], or a social servant?" He argues that when monasticism became insulated from society, Buddhism lost its vitality; the true bhikkhu embodies *bahujana hitāya, bahujana sukhāya* through teaching and public moral service.',
    teachingTakeaway:
      'Book V ("The Sangha") recasts the bhikkhu as a disciplined, non-possessive public educator rather than a world-fleeing hermit.',
    distractorAnalysis: {
      0: {
        trapName: 'Feudal Monasticism Trap',
        whyTempting: 'Historically some monasteries accumulated large landholdings.',
        refutation: 'In *Buddha or Karl Marx*, Ambedkar praises the Sangha precisely for abolishing private property among bhikkhus.',
      },
      2: {
        trapName: 'Syncretic Absurdity',
        whyTempting: 'Confuses Vedic and Buddhist initiation.',
        refutation: 'The Buddha and Ambedkar both rejected Vedic authority.',
      },
      3: {
        trapName: 'Theocratic Confusion',
        whyTempting: 'Ambedkar was a constitutional democrat.',
        refutation: 'Ambedkar championed parliamentary democracy and constitutionalism, not monastic rule.',
      },
    },
  },
  {
    id: 'anl-q106',
    number: 106,
    tier: 'Intermediate',
    subfield: 'buddha-and-his-dhamma',
    topic: 'Upāli the Barber & Sunīta the Scavenger in Book II',
    sourceAnchor: 'The Buddha and His Dhamma, Book II, Part V ("Conversion of the Low and the Lowly")',
    stem: 'Why does Ambedkar prominently feature the ordinations of Upāli (the barber), Sunīta (the scavenger/sweeper), and Sopāka in Book II of The Buddha and His Dhamma?',
    options: [
      'To show that the Buddha barred manual workers from full ordination until they acquired wealth.',
      'To demonstrate historically that the Sangha abolished caste distinctions upon entry, elevating marginalized workers to equal seniority and spiritual authority.',
      'To argue that Upāli secretly remained a Vaishya merchant.',
      'To prove that the Sangha required separate monasteries for different castes.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Ambedkar highlights Upāli (who became the foremost Vinaya master, ordained ahead of Śākya princes) and Sunīta (who rose from despised street-sweeper to revered *arahant*) to prove that the Buddha’s Sangha practiced radical social equality, just as rivers lose their names upon entering the ocean.',
    teachingTakeaway:
      'The Upāli and Sunīta narratives provide canonical evidence that anti-caste egalitarianism was integral to the earliest Sangha.',
    distractorAnalysis: {
      0: {
        trapName: 'Wealth-Qualification Error',
        whyTempting: 'Guilds and temples often favored wealthy patrons.',
        refutation: 'Sunīta was destitute and despised, yet immediately welcomed into the Sangha.',
      },
      2: {
        trapName: 'Varṇa-Revisionism',
        whyTempting: 'Later apologists sometimes tried to upgrade saints’ birth-status.',
        refutation: 'Pāli texts and TBHD explicitly preserve Upāli’s barber status and Sunīta’s low-caste background.',
      },
      3: {
        trapName: 'Segregated Sangha Myth',
        whyTempting: 'In later Sri Lankan history, some Nikāyas became caste-restricted (e.g., Siyam Nikāya).',
        refutation: 'Ambedkar cites Upāli and Sunīta to prove the original Sangha rejected all caste segregation.',
      },
    },
  },
  {
    id: 'anl-q107',
    number: 107,
    tier: 'Expert',
    subfield: 'buddha-and-his-dhamma',
    topic: 'Sujātā, Prakṛti, and the Critique of Brahmanical Purity',
    sourceAnchor: 'The Buddha and His Dhamma, Book II, Part V & Book I',
    stem: 'In Book II of The Buddha and His Dhamma, what philosophical point does Ambedkar draw from Ānanda’s acceptance of water from the Caṇḍāla girl Prakṛti?',
    options: [
      'That water becomes impure if touched by an outcaste unless boiled by a Brahmin.',
      'That human dignity and purity depend on moral character rather than birth (*jāti*), directly refuting Brahmanical pollution taboos.',
      'That Ānanda was punished with expulsion from the Sangha for breaking caste rules.',
      'That Prakṛti was only permitted to become a lay servant, never a bhikkhunī.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Drawing on the *Śārdūlakarṇāvadāna* / *Mātaṅgī* tradition, Ambedkar narrates how Ānanda asked Prakṛti for water and told her he sought water, not her caste—followed by the Buddha’s teaching that birth does not confer purity or impurity, and Prakṛti’s ordination.',
    teachingTakeaway:
      'The Prakṛti episode directly confronts the core mechanism of untouchability: ritual pollution by touch and water.',
    distractorAnalysis: {
      0: {
        trapName: 'Purity-Pollution Reversal',
        whyTempting: 'Reflects orthodox Dharmaśāstra rules.',
        refutation: 'The entire point of Ānanda’s reply is to reject ritual pollution.',
      },
      2: {
        trapName: 'False Vinaya Penalty',
        whyTempting: 'Sounds like a disciplinary breach.',
        refutation: 'The Buddha defended Ānanda and welcomed Prakṛti into the Sangha.',
      },
      3: {
        trapName: 'Exclusionary Ordination Trap',
        whyTempting: 'Critics sometimes minimize women’s roles.',
        refutation: 'In the narrative, Prakṛti is ordained as a bhikkhunī.',
      },
    },
  },
  {
    id: 'anl-q108',
    number: 108,
    tier: 'Advanced',
    subfield: 'buddha-and-his-dhamma',
    topic: 'Aṅgulimāla and Moral Rehabilitative Justice',
    sourceAnchor: 'The Buddha and His Dhamma, Book II, Part VI ("Conversion of Criminals")',
    stem: 'How does Ambedkar interpret the Buddha’s conversion of the brigand Aṅgulimāla in The Buddha and His Dhamma?',
    options: [
      'As proof that violent criminals should be executed immediately without trial.',
      'As an illustration that human character is malleable through *karuṇā* and moral persuasion rather than fixed by birth or permanent depravity.',
      'As evidence that Aṅgulimāla used Vedic mantras to wash away murder.',
      'As a warning that monks should carry weapons when traveling.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Ambedkar includes Aṅgulimāla to contrast the Buddha’s rehabilitative compassion and belief in human transformation with hereditary caste-determinism and retributive brutality.',
    teachingTakeaway:
      'In Ambedkar’s reading, Aṅgulimāla proves that even the most severe moral corruption is transformable when met with fearless *karuṇā*.',
    distractorAnalysis: {
      0: {
        trapName: 'Retributive Distortion',
        whyTempting: 'King Pasenadi originally set out with troops to capture or kill him.',
        refutation: 'The Buddha intervened peacefully and transformed Aṅgulimāla into a monk.',
      },
      2: {
        trapName: 'Ritual Expiation Error',
        whyTempting: 'Dharmaśāstras prescribe ritual *prāyaścitta*.',
        refutation: 'Aṅgulimāla’s transformation is ethical and psychological, not Vedic.',
      },
      3: {
        trapName: 'Militarist Inversion',
        whyTempting: 'Purely invented.',
        refutation: 'The Buddha approached Aṅgulimāla unarmed.',
      },
    },
  },
  {
    id: 'anl-q109',
    number: 109,
    tier: 'Expert',
    subfield: 'buddha-and-his-dhamma',
    topic: 'Reinterpretation of Kamma Without Past-Life Fatalism',
    sourceAnchor: 'The Buddha and His Dhamma, Book IV, Part II, Section II ("The Law of Kamma")',
    stem: 'In Book IV of The Buddha and His Dhamma, how does Ambedkar distinguish the Buddha’s doctrine of *kamma* from the Brahmanical doctrine of *karma*?',
    options: [
      'Brahmanical *karma* holds that one’s current caste and suffering are unalterable punishments for past-life sins, whereas Ambedkar’s Buddha teaches *kamma* as present moral causation shaping character and society.',
      'The Buddha taught that *kamma* operates only on Brahmins, while Śūdras are governed by astrology.',
      'Ambedkar claimed the Buddha denied all cause and effect in human action.',
      'Brahmanical *karma* rejects rebirth, whereas the Buddha invented rebirth to justify caste.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Ambedkar argues that the Brahmanical *karma*–*punarjanma* nexus was an ideological weapon explaining untouchability as deserved punishment for past-life sin (*pūrvajanma-pāpa*). He reconstructs Buddhist *kamma* as empirical, non-fatalistic moral causation (*yathā kammaṁ tathā phalaṁ* in present life and social order).',
    teachingTakeaway:
      'Ambedkar’s *kamma* is moral responsibility in the present world, stripped of past-life caste fatalism.',
    distractorAnalysis: {
      1: {
        trapName: 'Caste-Segregated Causation Error',
        whyTempting: 'Brahmanical lawbooks apply different rules to different varṇas.',
        refutation: 'Buddhist *kamma* is universal and independent of birth.',
      },
      2: {
        trapName: 'Akiriyavāda Confusion',
        whyTempting: 'Some Śramaṇa rivals (like Pūraṇa Kassapa) taught *akiriyavāda* (non-action).',
        refutation: 'The Buddha strongly affirmed moral agency (*kiriyavāda*) and ethical responsibility.',
      },
      3: {
        trapName: 'Total Historical Inversion',
        whyTempting: 'Reverses both traditions.',
        refutation: 'The Buddha critiqued birth-caste determinism; Brahmanism wedded *karma* to *varṇa*.',
      },
    },
  },
  {
    id: 'anl-q110',
    number: 110,
    tier: 'Intermediate',
    subfield: 'buddha-and-his-dhamma',
    topic: 'Nibbāna as Ethical Liberation Rather Than Post-Mortem Extinction',
    sourceAnchor: 'The Buddha and His Dhamma, Book III, Part IV & Book IV',
    stem: 'How does Ambedkar interpret *Nibbāna* (Nirvāṇa) in The Buddha and His Dhamma?',
    options: [
      'As total physical annihilation achieved only through ritual suicide.',
      'As the extinction of greed, hatred, and delusion (*lobha, dosa, moha*) enabling a life of righteous conduct and peace in this very world.',
      'As absorption into a cosmic personal Creator God (Īśvara).',
      'As a heavenly palace reserved exclusively for celibate monks.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Following early canonical definitions (e.g., *rāgakkhayo dosakkhayo mohakkhayo*) and rejecting both nihilistic annihilationism and Vedāntic union with Brahman, Ambedkar presents *Nibbāna* as living ethical mastery over passions in accordance with the Noble Eightfold Path.',
    teachingTakeaway:
      'For Ambedkar, *Nibbāna* is this-worldly moral transformation, not other-worldly escape.',
    distractorAnalysis: {
      0: {
        trapName: 'Ucchedavāda (Annihilationism) Trap',
        whyTempting: 'Early Orientalists often mistranslated *Nibbāna* as sheer nothingness.',
        refutation: 'The Buddha explicitly rejected annihilationism; *Nibbāna* extinguishes defilements, not ethical life.',
      },
      2: {
        trapName: 'Vedāntic Assimilation Trap',
        whyTempting: 'Neo-Vedānta often equates *Nirvāṇa* with *Brahman-nirvāṇa*.',
        refutation: 'Ambedkar sharply separates Buddhism from Vedāntic *Brahman*/*Ātman* metaphysics.',
      },
      3: {
        trapName: 'Monastic Monopoly Error',
        whyTempting: 'Some traditions restrict *Nibbāna* to monastics.',
        refutation: 'Ambedkar insists householders and laypeople can live *Dhamma* and realize *Nibbāna*’s peace.',
      },
    },
  },
  {
    id: 'anl-q111',
    number: 111,
    tier: 'Advanced',
    subfield: 'buddha-and-his-dhamma',
    topic: 'Pali Textual Sources Behind TBHD',
    sourceAnchor: 'Aakash Singh Rathore & Ajay Verma (eds.), The Buddha and His Dhamma: A Critical Edition (2011)',
    stem: 'Which canonical and post-canonical texts did Ambedkar draw upon most heavily when composing The Buddha and His Dhamma?',
    options: [
      'The Pāli Nikāyas (Dīgha, Majjhima, Saṁyutta, Aṅguttara), Dhammapada, Sutta Nipāta, and Ashvaghoṣa’s Buddhacarita (alongside modern biographies like Narasu and Kosambi).',
      'Exclusively the Tibetan Kangyur and Tengyur in classical Tibetan.',
      'Only the Rigveda and Atharvaveda.',
      'Zen kōan collections from Song-dynasty China.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Critical editions (such as Rathore & Verma 2011) trace Ambedkar’s citations directly to the four Pāli Nikāyas, *Dhammapada*, *Sutta Nipāta*, *Theragāthā*/*Therīgāthā*, *Vinaya*, *Buddhacarita*, and works by P. Lakshmi Narasu, Dharmananda Kosambi, and E. J. Thomas.',
    teachingTakeaway:
      'TBHD is not written out of thin air; it is an intensive, selective synthesis of Pāli canonical texts and modern Buddhist scholarship.',
    distractorAnalysis: {
      1: {
        trapName: 'Tibetan Canon Misattribution',
        whyTempting: 'Ambedkar respected Mahāyāna compassion.',
        refutation: 'Ambedkar worked primarily from English translations of Pāli texts and Sanskrit *Buddhacarita*.',
      },
      2: {
        trapName: 'Vedic Misattribution',
        whyTempting: 'Ambedkar studied the Vedas in *Riddles in Hinduism*.',
        refutation: 'He used Vedic texts as objects of critique, not as sources for the Buddha’s Dhamma.',
      },
      3: {
        trapName: 'East Asian Anachronism',
        whyTempting: 'Zen became popular in the West in the 1950s.',
        refutation: 'TBHD draws on Indian Pāli/Sanskrit sources rather than Song-dynasty *kōans*.',
      },
    },
  },
  {
    id: 'anl-q112',
    number: 112,
    tier: 'Basic',
    subfield: 'buddha-and-his-dhamma',
    topic: 'Rejection of Miracle-Mongering (Book II & III)',
    sourceAnchor: 'The Buddha and His Dhamma, Book III, Part I ("What Is Dhamma")',
    stem: 'How does Ambedkar’s The Buddha and His Dhamma treat supernatural miracles (*iddhi* / *pāṭihāriya*) attributed to the Buddha?',
    options: [
      'It makes levitation and multiplying loaves the primary proof of Buddhahood.',
      'It systematically omits or demythologizes miracle stories, insisting the Buddha persuaded through reason, moral example, and dialogue rather than magic.',
      'It argues that miracles are valid only when performed by Brahmin priests.',
      'It claims the Buddha learned sorcery from the Ājīvikas.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Following the Kevaddha Sutta’s critique of miracle-displays and P. Lakshmi Narasu’s rationalism, Ambedkar strips away supernatural miracles so Dhamma stands on rational and ethical truth rather than credulity.',
    teachingTakeaway:
      'Ambedkar’s demythologization aligns with the canonical *anusāsanī-pāṭihāriya* (the "miracle of instruction") over psychic display.',
    distractorAnalysis: {
      0: {
        trapName: 'Thaumaturgic Confusion',
        whyTempting: 'Later hagiographies abound in miracles.',
        refutation: 'Ambedkar deliberately excludes miracle-mongering from TBHD.',
      },
      2: {
        trapName: 'Vedic Magic Error',
        whyTempting: 'Purely invented.',
        refutation: 'Ambedkar rejects supernaturalism across both Brahmanical and Buddhist legends.',
      },
      3: {
        trapName: 'Ājīvika Fabrication',
        whyTempting: 'The Ājīvikas were contemporaries of the Buddha.',
        refutation: 'Ambedkar critiques Ājīvika fatalism (*niyativāda*) as anti-ethical.',
      },
    },
  },
  {
    id: 'anl-q113',
    number: 113,
    tier: 'Expert',
    subfield: 'buddha-and-his-dhamma',
    topic: 'Bimbisāra’s Dialogue on War and Dharma (Book I)',
    sourceAnchor: 'The Buddha and His Dhamma, Book I, Part IV ("The Buddha and King Bimbisāra")',
    stem: 'In Book I of The Buddha and His Dhamma, when King Bimbisāra asks why Siddhārtha left his clan, what does Ambedkar have Siddhārtha explain about his opposition to the Śākya–Koliya war?',
    options: [
      'That war is acceptable whenever it enriches the royal treasury.',
      'That violence never ends hatred, and a single individual’s conscientious refusal to shed blood is worth risking exile and loss of property.',
      'That he left only because the Koliyas offered him a higher throne.',
      'That war is required by the *kṣatriya-dharma* of the Bhagavad Gītā.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Ambedkar’s Siddhārtha explains to Bimbisāra that he opposed war against the Koliyas on principle ("hatred is never appeased by hatred"), choosing voluntary exile to save his clan from bloodshed.',
    teachingTakeaway:
      'This episode grounds the Buddha’s renunciation in principled non-violence (*ahiṁsā*) and civic courage.',
    distractorAnalysis: {
      0: {
        trapName: 'Arthaśāstra Realpolitik',
        whyTempting: 'Kautilya’s statecraft prioritizes treasury and conquest.',
        refutation: 'Siddhārtha rejects realpolitik warfare in favor of peace.',
      },
      2: {
        trapName: 'Mercenary Defamation',
        whyTempting: 'Distractor invented to test textual fidelity.',
        refutation: 'Siddhārtha refused all royal power to pursue truth and peace.',
      },
      3: {
        trapName: 'Gītā *Svadharma* Trap',
        whyTempting: 'Kṛṣṇa urges Arjuna to fight as *kṣatriya-dharma*.',
        refutation: 'Ambedkar explicitly contrasts the Buddha’s anti-war stand with the Gītā’s sanctification of war.',
      },
    },
  },
  {
    id: 'anl-q114',
    number: 114,
    tier: 'Advanced',
    subfield: 'buddha-and-his-dhamma',
    topic: 'Critique of Vedic *Yajña* & Animal Sacrifice',
    sourceAnchor: 'The Buddha and His Dhamma, Book II, Part IV ("Campaign Against Brahmanism")',
    stem: 'In Book II of The Buddha and His Dhamma, on what dual grounds does Ambedkar’s Buddha condemn Vedic animal sacrifices (*yajña*)?',
    options: [
      'Only because animals were too expensive for poor peasants.',
      'On both moral grounds (cruelty and *hiṁsā* against sentient beings) and rational/economic grounds (fruitless destruction of productive cattle and priestly fraud).',
      'Because sacrifices should be offered to Śiva rather than Indra.',
      'Because only kings, not Brahmins, had the right to slaughter cattle.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Drawing on the *Kūṭadanta Sutta* and *Brāhmaṇadhammika Sutta*, Ambedkar shows the Buddha condemning *yajña* both ethically (*ahiṁsā* toward living beings) and socio-economically (wasteful slaughter of agricultural wealth to enrich priests).',
    teachingTakeaway:
      'The Buddha’s anti-sacrifice campaign combines compassion for animals with an agrarian critique of priestly parasitism.',
    distractorAnalysis: {
      0: {
        trapName: 'Purely Financial Reduction',
        whyTempting: 'Cost is part of the critique, but misses the ethical core.',
        refutation: 'The Buddha’s central objection is moral cruelty (*hiṁsā*) and the delusion that blood buys heaven.',
      },
      2: {
        trapName: 'Sectarian Hindu Substitution',
        whyTempting: 'Later Purāṇas debate Vedic vs. Śaiva rites.',
        refutation: 'The Buddha rejected animal sacrifice altogether, regardless of deity.',
      },
      3: {
        trapName: 'Varṇa-Privilege Error',
        whyTempting: 'Kṣatriyas sponsored *aśvamedha* and *rājasūya* sacrifices.',
        refutation: 'The Buddha’s critique applied to royal and priestly sacrifices alike.',
      },
    },
  },
  {
    id: 'anl-q115',
    number: 115,
    tier: 'Intermediate',
    subfield: 'buddha-and-his-dhamma',
    topic: 'Rejection of *Attā* (Soul) and *Īśvara* (Creator God)',
    sourceAnchor: 'The Buddha and His Dhamma, Book III, Part II ("What Is Not Dhamma")',
    stem: 'Why does Book III, Part II of The Buddha and His Dhamma classify belief in *Īśvara* (Creator God) and an eternal *Ātman* (soul) under "What Is Not Dhamma"?',
    options: [
      'Because Ambedkar believed God and the soul were proven by modern physics.',
      'Because belief in an omnipotent Creator and a permanent soul breeds fatalism, priestly mediation, and metaphysical speculation detached from moral responsibility.',
      'Because the Buddha secretly taught *Ātman* only to Brahmin converts.',
      'Because *Īśvara* was a Greek word unknown in ancient India.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In Book III, Part II ("Belief in God is not Dhamma"; "Belief in Soul is not Dhamma"), Ambedkar cites the Buddha’s *anattā* and *paṭiccasamuppāda* to show that Creator-theism undermines human moral agency and eternalism (*sassatavāda*) blocks ethical change.',
    teachingTakeaway:
      'Rejecting God and soul is not negative nihilism for Ambedkar; it clears the ground for autonomous human morality.',
    distractorAnalysis: {
      0: {
        trapName: 'Theistic Science Inversion',
        whyTempting: 'Reverses Ambedkar’s argument.',
        refutation: 'Ambedkar argued science and reason undermine Creator-theology and soul-substance.',
      },
      2: {
        trapName: 'Esoteric Ātman Myth',
        whyTempting: 'Some Neo-Vedāntins claim the Buddha taught an esoteric *Ātman*.',
        refutation: 'Ambedkar forcefully refutes any *Ātman*-assimilation of Buddhism.',
      },
      3: {
        trapName: 'Etymological Falsehood',
        whyTempting: '*Īśvara* is a standard Sanskrit term.',
        refutation: 'The term *Issara*/*Īśvara* appears directly in Pāli texts (e.g., *Issaranimmāṇavāda*).',
      },
    },
  },
  {
    id: 'anl-q116',
    number: 116,
    tier: 'Expert',
    subfield: 'buddha-and-his-dhamma',
    topic: 'The Third Problem: *Anattā* vs. Karma and Rebirth',
    sourceAnchor: 'The Buddha and His Dhamma, Introduction ("Third Problem")',
    stem: 'What logical contradiction does Ambedkar highlight as his "Third Problem" in the Introduction to The Buddha and His Dhamma?',
    options: [
      'How the Buddha could speak both Pāli and Tamil simultaneously.',
      'How orthodox interpreters claim the Buddha denied an enduring soul (*anattā*) while simultaneously affirming individual soul-transmigration (*rebirth*) carrying *karma* across lives.',
      'How a monk could be both vegetarian and a carpenter.',
      'How the Sangha could exist in both Magadha and Kośala.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Ambedkar’s Third Problem targets the tension between *anattā* (no enduring self) and literal personal rebirth: if nothing permanent transmigrates, what is reborn? He resolves this in Book IV by separating present-life moral *kamma* from physical element-recombination.',
    teachingTakeaway:
      'Ambedkar’s Third Problem is a classic philosophical puzzle in Buddhist Studies, which he solves via a radical non-transmigratory hermeneutic.',
    distractorAnalysis: {
      0: {
        trapName: 'Linguistic Fabrication',
        whyTempting: 'Purely invented.',
        refutation: 'The Third Problem concerns *anattā*, *karma*, and *rebirth*.',
      },
      2: {
        trapName: 'Irrelevant Lifestyle Distractor',
        whyTempting: 'Monastic dietary debates exist elsewhere.',
        refutation: 'Has nothing to do with the Four Problems of TBHD.',
      },
      3: {
        trapName: 'Geographic Non-Problem',
        whyTempting: 'Both kingdoms appear in the canon.',
        refutation: 'Wandering mendicants routinely traveled between Magadha and Kośala.',
      },
    },
  },
  {
    id: 'anl-q117',
    number: 117,
    tier: 'Advanced',
    subfield: 'buddha-and-his-dhamma',
    topic: 'Critique of *Infallibility of Scriptures* (Kālāma Sutta)',
    sourceAnchor: 'The Buddha and His Dhamma, Book III, Part II ("Belief in the Infallibility of Books is not Dhamma")',
    stem: 'In Book III, Part II of The Buddha and His Dhamma, which canonical discourse does Ambedkar invoke to establish that no book—not even Buddhist scripture—possesses infallible authority (*śabda-pramāṇa*)?',
    options: [
      'The Kālāma Sutta (Kesaputtiya Sutta).',
      'The Manusmṛti.',
      'The Puruṣasūkta.',
      'The Yoga Sūtras of Patañjali.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Ambedkar cites the Kālāma Sutta’s famous criteria—do not accept a teaching merely from oral tradition, lineage, or scriptural authority (*mā piṭakasampadānena*), but test it by reason and moral consequence—to contrast Buddhism with Vedic *apauruṣeyatva*.',
    teachingTakeaway:
      'The Kālāma Sutta functions for Ambedkar as Buddhism’s charter of critical epistemology against scriptural dogmatism.',
    distractorAnalysis: {
      1: {
        trapName: 'Opponent Text Error',
        whyTempting: 'Ambedkar frequently quotes Manusmṛti as his primary adversary.',
        refutation: 'Manusmṛti asserts Vedic infallibility; Kālāma Sutta rejects scriptural infallibility.',
      },
      2: {
        trapName: 'Vedic Hymn Confusion',
        whyTempting: 'Puruṣasūkta is central to Ambedkar’s caste critique.',
        refutation: 'It is a Vedic hymn, not a Buddhist sutta.',
      },
      3: {
        trapName: 'Classical Yoga Error',
        whyTempting: 'Patañjali’s Yoga Sūtras accept *āgama* (scriptural testimony) as a *pramāṇa*.',
        refutation: 'Ambedkar cites the Buddhist Kālāma Sutta against *śabda-pramāṇa*.',
      },
    },
  },
  {
    id: 'anl-q118',
    number: 118,
    tier: 'Basic',
    subfield: 'buddha-and-his-dhamma',
    topic: 'The Buddha’s Final Counsel: *Attadīpo Bhava*',
    sourceAnchor: 'The Buddha and His Dhamma, Book VII ("The Wanderer’s Last Journey")',
    stem: 'In Book VII of The Buddha and His Dhamma, what final counsel does the dying Buddha give to Ānanda regarding leadership and refuge after his *Parinibbāna*?',
    options: [
      'Appoint a hereditary dynasty of Śākya kings to rule the Sangha.',
      '"Be lamps unto yourselves; be your own refuge (*attadīpā viharatha*), taking the Dhamma as your refuge and nothing else."',
      'Wait passively for a divine avatar to rewrite the Tipiṭaka.',
      'Burn all written texts and obey only royal decrees.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Drawing on the *Mahāparinibbāna Sutta*, Ambedkar highlights *Attadīpo bhava* ("Be your own lamp/island") and *Dhamma* as the sole teacher after the Buddha—underscoring individual moral autonomy and anti-authoritarianism.',
    teachingTakeaway:
      'For Ambedkar, *Attadīpo bhava* is the ultimate charter of intellectual and spiritual self-reliance for Dalits.',
    distractorAnalysis: {
      0: {
        trapName: 'Dynastic Succession Error',
        whyTempting: 'Many religious movements establish hereditary leadership.',
        refutation: 'The Buddha explicitly refused to appoint any personal successor.',
      },
      2: {
        trapName: 'Avatāra-Bhakti Trap',
        whyTempting: 'Purāṇic traditions await Kalki or treat Buddha as an *avatāra*.',
        refutation: 'Ambedkar rejects *avatāra* theology as antithetical to self-reliance.',
      },
      3: {
        trapName: 'Anti-Intellectual Inversion',
        whyTempting: 'Purely invented.',
        refutation: 'The Buddha commended the Dhamma and Vinaya as enduring guides.',
      },
    },
  },
  {
    id: 'anl-q119',
    number: 119,
    tier: 'Intermediate',
    subfield: 'buddha-and-his-dhamma',
    topic: 'Vāseṭṭha Sutta: Deeds Over Birth',
    sourceAnchor: 'The Buddha and His Dhamma, Book III, Part V & Sutta Nipāta (Vāseṭṭha Sutta)',
    stem: 'Which canonical argument from the Vāseṭṭha Sutta does Ambedkar incorporate into The Buddha and His Dhamma to refute biological caste essentialism?',
    options: [
      'Just as grasses, trees, birds, and quadrupeds have distinct species marks while all humans share the same biological species marks, human distinctions are conventional and moral, not biological.',
      'Humans are divided into four distinct biological species created from different parts of Brahmā.',
      'Only people born in Magadha possess human DNA.',
      'Occupational castes are fixed in the stars at birth.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In the *Vāseṭṭha Sutta* (Sutta Nipāta 3.9 / MN 98), the Buddha points out that unlike distinct biological species (grasses, worms, birds, quadrupeds), humans exhibit no species-level differentiation—hence "not by birth is one a Brahmin, not by birth an outcaste; by action (*kamma*) one is so."',
    teachingTakeaway:
      'The *Vāseṭṭha Sutta* provides Ambedkar with a canonical biological-empirical refutation of birth-based *varṇa*.',
    distractorAnalysis: {
      1: {
        trapName: 'Puruṣasūkta Essentialism',
        whyTempting: 'That is the exact Brahmanical claim the sutta refutes.',
        refutation: 'The Buddha argues human unity across all groups.',
      },
      2: {
        trapName: 'Regional Chauvinism Error',
        whyTempting: 'Purely invented.',
        refutation: 'The Buddha’s argument applies universally to all *mānava* (humanity).',
      },
      3: {
        trapName: 'Astrological Determinism',
        whyTempting: 'Astrology is often used to legitimize fate.',
        refutation: 'Buddhism rejects astrological determinism in favor of ethical action.',
      },
    },
  },
  {
    id: 'anl-q120',
    number: 120,
    tier: 'Expert',
    subfield: 'buddha-and-his-dhamma',
    topic: 'Ambedkar’s Editing of the *Pabhassara* / *Dhammapada* Ethics',
    sourceAnchor: 'The Buddha and His Dhamma, Book III & Book VI ("He and His Contemporaries")',
    stem: 'In Book VI of The Buddha and His Dhamma, how does Ambedkar contrast the Buddha’s philosophy with rival Śramaṇa teachers like Pūraṇa Kassapa, Makkhali Gosāla, and Ajita Kesakambalin?',
    options: [
      'He claims the Buddha agreed with Makkhali Gosāla that human effort is completely futile.',
      'He shows the Buddha rejecting fatalism (*niyativāda*), moral nihilism (*akiriyavāda*), and crude hedonism, forging a middle path of causal moral responsibility and social ethics.',
      'He portrays the Buddha as an orthodox defender of Ajita Kesakambalin’s annihilationism.',
      'He omits all rival teachers to pretend no other schools existed.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Drawing on the *Sāmaññaphala Sutta*, Ambedkar contrasts the Buddha’s ethical-causal Dhamma against Pūraṇa Kassapa’s non-actionism, Makkhali Gosāla’s fatalism, and Ajita’s crude materialism—proving Buddhism is neither fatalistic nor amoral.',
    teachingTakeaway:
      'Book VI situates the Buddha in India’s axial-age philosophical debate, highlighting moral agency as his decisive contribution.',
    distractorAnalysis: {
      0: {
        trapName: 'Ājīvika Fatalism Trap',
        whyTempting: 'Critics sometimes confuse *paṭiccasamuppāda* with determinism.',
        refutation: 'The Buddha called Makkhali Gosāla’s fatalism the worst of doctrines because it destroys moral effort (*viriya*).',
      },
      2: {
        trapName: 'Annihilationist Misreading',
        whyTempting: 'Ambedkar’s physicalist account of death in Book IV resembles materialism superficially.',
        refutation: 'Unlike Ajita, Ambedkar’s Buddha fiercely upholds moral *kamma* and *sīla* in living society.',
      },
      3: {
        trapName: 'Historical Erasure Error',
        whyTempting: 'False.',
        refutation: 'Book VI explicitly engages the Buddha’s philosophical contemporaries.',
      },
    },
  },
  {
    id: 'anl-q121',
    number: 121,
    tier: 'Basic',
    subfield: 'dhamma-prajna-karuna-ethics',
    topic: 'Dhamma vs. Religion: Core Distinction',
    sourceAnchor: 'The Buddha and His Dhamma, Book III, Part I ("What Is Dhamma")',
    stem: 'According to Book III of The Buddha and His Dhamma, what is the fundamental difference between "Religion" and "Dhamma"?',
    options: [
      'Religion is private belief in God, soul, and salvation rituals, whereas Dhamma is universal morality governing the right relations between human beings in society.',
      'Religion is practiced in cities, whereas Dhamma can only be practiced in forests.',
      'Religion is for the young, whereas Dhamma is only for the elderly.',
      'There is no difference; Ambedkar used the two words as exact synonyms.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Ambedkar famously contrasts Religion (theistic, personal salvation, ritualistic, indifferent to social injustice) with Dhamma ("to maintain purity of life, to reach perfection in life, to live in *Nibbāna*, to give up craving, and above all, righteousness between man and man").',
    teachingTakeaway:
      'Religion is vertical (human-to-God); Dhamma is horizontal (human-to-human ethical solidarity).',
    distractorAnalysis: {
      1: {
        trapName: 'Spatial Binary Error',
        whyTempting: 'Forest vs. village monks is a historical distinction in Theravāda.',
        refutation: 'Ambedkar’s Dhamma is profoundly civic and social, not forest-bound.',
      },
      2: {
        trapName: 'Āśrama-Stage Confusion',
        whyTempting: 'Brahmanical *vānaprastha*/*saṁnyāsa* stages reserve renunciation for old age.',
        refutation: 'Ambedkar’s Dhamma is for all ages and active civic life.',
      },
      3: {
        trapName: 'Synonymy Fallacy',
        whyTempting: 'Standard English translations often render *Dhamma* as "Religion."',
        refutation: 'Ambedkar explicitly warns against translating *Dhamma* as "Religion."',
      },
    },
  },
  {
    id: 'anl-q122',
    number: 122,
    tier: 'Intermediate',
    subfield: 'dhamma-prajna-karuna-ethics',
    topic: 'Why *Prajñā* Alone Without *Karuṇā* Is Dangerous',
    sourceAnchor: 'The Buddha and His Dhamma, Book III, Part III ("Saddhamma")',
    stem: 'In Ambedkar’s ethical triad of *Prajñā*, *Karuṇā*, and *Maitrī*, why does he insist that *Prajñā* (knowledge/intellect) must be paired with *Karuṇā* (compassion)?',
    options: [
      'Because without *Karuṇā*, sharp intellect (*Prajñā*) can be weaponized by elites to justify exploitation and domination.',
      'Because *Prajñā* is only useful for memorizing Sanskrit grammar.',
      'Because *Karuṇā* means abandoning all critical thinking.',
      'Because *Prajñā* is a Hindu concept that must be diluted.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Ambedkar stresses that knowledge without compassion produces clever oppressors (like the learned defenders of *Manu*), whereas *Karuṇā* without *Prajñā* risks blind sentimentality. Together, *Prajñā* and *Karuṇā* form *Saddhamma*.',
    teachingTakeaway:
      'In Navayāna ethics, intellect and empathy are mutually corrective: *Prajñā* prevents blind superstition; *Karuṇā* prevents cold elitism.',
    distractorAnalysis: {
      1: {
        trapName: 'Pedantic Reduction',
        whyTempting: 'Grammar was a classical Brahmin specialty.',
        refutation: '*Prajñā* means critical, liberating understanding, not grammatical pedantry.',
      },
      2: {
        trapName: 'Anti-Rationalist Trap',
        whyTempting: 'Some devotional traditions pit love against reason.',
        refutation: 'Ambedkar pairs *Prajñā* (understanding) and *Karuṇā* (compassion) as inseparable pillars.',
      },
      3: {
        trapName: 'Provenance Error',
        whyTempting: 'The word *prajñā*/*paññā* appears in both Hindu and Buddhist texts.',
        refutation: 'It is a foundational Buddhist category (*sīla, samādhi, paññā*).',
      },
    },
  },
  {
    id: 'anl-q123',
    number: 123,
    tier: 'Advanced',
    subfield: 'dhamma-prajna-karuna-ethics',
    topic: '*Karuṇā* vs. *Maitrī* in Ambedkar’s Social Ethics',
    sourceAnchor: 'The Buddha and His Dhamma, Book III, Part III ("Saddhamma")',
    stem: 'How does Ambedkar expand the scope of *Karuṇā* and *Maitrī* in Book III of The Buddha and His Dhamma?',
    options: [
      'He restricts *Maitrī* exclusively to fellow members of one’s own sub-caste.',
      'He defines *Karuṇā* as love/compassion toward suffering human beings and *Maitrī* as active universal fellowship extending even to enemies and non-human living beings.',
      'He treats *Maitrī* as a passive emotional wish that requires no social action.',
      'He argues *Karuṇā* should be replaced by state police power.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Ambedkar distinguishes *Karuṇā* (love/compassion for human beings in suffering) and *Maitrī* (extending fellowship to all living beings, including one’s foes), making them the affective foundation of democratic fraternity.',
    teachingTakeaway:
      'For Ambedkar, *Maitrī* is not merely meditative goodwill; it is the ethical glue of a casteless society.',
    distractorAnalysis: {
      0: {
        trapName: 'Endogamous Charity Trap',
        whyTempting: 'Caste associations often practice intra-caste philanthropy.',
        refutation: 'Ambedkar’s *Maitrī* breaks all caste boundaries.',
      },
      2: {
        trapName: 'Quietist Reduction',
        whyTempting: '*Mettā* is often taught solely as a sitting meditation.',
        refutation: 'Ambedkar connects *Maitrī* directly to active social solidarity and justice.',
      },
      3: {
        trapName: 'Statist Substitution',
        whyTempting: 'Ambedkar valued constitutional law.',
        refutation: 'He explicitly argued in *Buddha or Karl Marx* and *Annihilation of Caste* that law without moral *Maitrī* cannot sustain fraternity.',
      },
    },
  },
  {
    id: 'anl-q124',
    number: 124,
    tier: 'Expert',
    subfield: 'dhamma-prajna-karuna-ethics',
    topic: 'The Two Functions of *Saddhamma*',
    sourceAnchor: 'The Buddha and His Dhamma, Book III, Part III ("What Is Saddhamma")',
    stem: 'In Book III, Part III ("What Is Saddhamma"), what two overarching purposes does Ambedkar assign to *Saddhamma* (True Dhamma)?',
    options: [
      'To preserve Vedic Sanskrit and build monumental royal temples.',
      'To cleanse the mind of its impurities (*citta-pariyodapana*) and to make the world a kingdom of righteousness (*dhammarājya*) by breaking down barriers between man and man.',
      'To guarantee rebirth in Indra’s heaven through chanting.',
      'To separate spiritual life completely from economic and social relations.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Ambedkar defines *Saddhamma* through two inseparable axes: (1) inner purification of mind (*citta* free from greed, hatred, delusion) and (2) social transformation—abolishing man-made barriers of caste and class to establish a "kingdom of righteousness."',
    teachingTakeaway:
      '*Saddhamma* unites inner psychological liberation with outer structural egalitarianism.',
    distractorAnalysis: {
      0: {
        trapName: 'Brahmanical/Monumental Error',
        whyTempting: 'Confuses Dhamma with temple-building.',
        refutation: 'Ambedkar’s *Saddhamma* focuses on mind and social relations, not monumentalism.',
      },
      2: {
        trapName: 'Svarga-Reward Fallacy',
        whyTempting: 'Vedic ritualism promises *svarga*.',
        refutation: 'Ambedkar explicitly rejects heaven-seeking (*Book III, Part II*).',
      },
      3: {
        trapName: 'Private-Public Split',
        whyTempting: 'Western secularism often privatizes religion.',
        refutation: 'Ambedkar insists Dhamma is inherently social.',
      },
    },
  },
  {
    id: 'anl-q125',
    number: 125,
    tier: 'Intermediate',
    subfield: 'dhamma-prajna-karuna-ethics',
    topic: 'Why Dhamma Is Indispensable for Society (Contra Secular Positivism)',
    sourceAnchor: 'The Buddha and His Dhamma, Book III, Part I ("Why Dhamma Is Necessary")',
    stem: 'Why does Ambedkar reject the secularist claim that modern law and science render Dhamma unnecessary?',
    options: [
      'Because he believed science cannot explain chemical reactions.',
      'Because police and law can only regulate external behavior through fear of punishment, whereas a free society requires internalized *Saddhamma* (moral conscience and *Maitrī*) to sustain voluntary fraternity.',
      'Because modern constitutions forbid parliaments from passing laws.',
      'Because only monastic courts should adjudicate criminal cases.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Echoing his 1954 radio address and Book III of TBHD, Ambedkar argues that law is external coercion for the few who break rules, whereas Dhamma is internal moral self-governance for the many—without which democracy degenerates into majority tyranny.',
    teachingTakeaway:
      'Ambedkar is neither a secular anti-religionist nor a theocrat: he sees non-theistic Dhamma as the moral precondition of democracy.',
    distractorAnalysis: {
      0: {
        trapName: 'Anti-Science Misreading',
        whyTempting: 'Some religious critiques attack science.',
        refutation: 'Ambedkar enthusiastically embraced modern science.',
      },
      2: {
        trapName: 'Legal Falsehood',
        whyTempting: 'Purely invented.',
        refutation: 'Ambedkar chaired the Drafting Committee of India’s Constitution.',
      },
      3: {
        trapName: 'Clerical Judiciary Error',
        whyTempting: 'Confuses secular courts with ecclesiastical courts.',
        refutation: 'Ambedkar championed an independent secular judiciary.',
      },
    },
  },
  {
    id: 'anl-q126',
    number: 126,
    tier: 'Basic',
    subfield: 'dhamma-prajna-karuna-ethics',
    topic: 'Five Precepts (*Pañcaśīla*) as Civic Ethics',
    sourceAnchor: 'The Buddha and His Dhamma, Book III, Part III ("Sīla")',
    stem: 'In Ambedkar’s presentation of the Five Precepts (*Pañcaśīla*), how do they function within *Saddhamma*?',
    options: [
      'As magical taboos whose violation angers planetary deities.',
      'As monastic vows forbidden to married householders.',
      'As foundational moral restraints (*ahiṁsā*, non-stealing, sexual integrity, truthfulness, non-intoxication) enabling mutual trust in everyday civic life.',
      'As optional aesthetic guidelines for Sanskrit poets.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Ambedkar treats *Pañcaśīla* as the baseline ethical discipline (*sīla*) of a rational, compassionate society—protecting life, property, family dignity, truth, and mental clarity without appealing to divine wrath.',
    teachingTakeaway:
      '*Pañcaśīla* is the minimum moral grammar of civic trust in Navayāna Buddhism.',
    distractorAnalysis: {
      0: {
        trapName: 'Superstitious Taboo Error',
        whyTempting: 'Folk religion often treats rules as planetary taboos.',
        refutation: 'Ambedkar grounds *Pañcaśīla* in social harm and self-mastery, not astrology.',
      },
      1: {
        trapName: 'Monastic-Only Misconception',
        whyTempting: 'Confuses *Pañcaśīla* with the 227 Vinaya rules.',
        refutation: '*Pañcaśīla* is specifically the universal lay and civic ethical code (also Vows 13–17).',
      },
      3: {
        trapName: 'Aesthetic Reduction',
        whyTempting: 'Purely invented.',
        refutation: '*Pañcaśīla* is binding moral conduct, not poetic style.',
      },
    },
  },
  {
    id: 'anl-q127',
    number: 127,
    tier: 'Intermediate',
    subfield: 'dhamma-prajna-karuna-ethics',
    topic: 'Critique of *Mokṣa* as Individualistic Soul-Salvation',
    sourceAnchor: 'The Buddha and His Dhamma, Book III, Part I & IV',
    stem: 'Why does Ambedkar sharply distinguish the Buddhist goal from the Brahmanical pursuit of *mokṣa* (individual soul-liberation)?',
    options: [
      'Because *mokṣa* is only attainable in the Himalayas.',
      'Because *mokṣa* presupposes an eternal *Ātman* escaping a wicked world, leaving caste oppression intact.',
      'Because *mokṣa* requires eating meat during Vedic rituals.',
      'Because the word *mokṣa* never appears in any Indian language.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Ambedkar argues that *mokṣa* is an individualistic, soul-centered quest for post-mortem release (*svarga*/*Brahman*-union) that leaves social injustice untouched, whereas *Saddhamma* demands active righteousness in human society.',
    teachingTakeaway:
      'Individual *mokṣa* asks "How do I escape the world?"; *Saddhamma* asks "How do we transform human relations?"',
    distractorAnalysis: {
      0: {
        trapName: 'Geographic Literalism',
        whyTempting: 'Ascetics often retreated to the Himalayas.',
        refutation: 'Ambedkar’s critique is philosophical and social, not geographic.',
      },
      2: {
        trapName: 'Ritual Confusion',
        whyTempting: 'Early Vedic sacrifices involved animal slaughter, whereas later *mokṣa* traditions were often ascetic.',
        refutation: 'Ambedkar critiques *mokṣa* for its individualistic other-worldliness and *Ātman*-presupposition.',
      },
      3: {
        trapName: 'Linguistic Falsehood',
        whyTempting: 'Purely false.',
        refutation: '*Mokṣa* (Pāli *mokkha*) is a standard classical Indian term.',
      },
    },
  },
  {
    id: 'anl-q128',
    number: 128,
    tier: 'Advanced',
    subfield: 'dhamma-prajna-karuna-ethics',
    topic: 'Sacred vs. Social Morality (1954 Radio Talk & TBHD)',
    sourceAnchor: 'Ambedkar, "My Personal Philosophy" (All India Radio, Oct 3, 1954) & TBHD Book III',
    stem: 'In his October 3, 1954 All India Radio broadcast ("My Personal Philosophy"), which three principles did Ambedkar declare to be the foundation of his life and Dhamma?',
    options: [
      'Karma, Varṇa, and Āśrama.',
      'Omniscience, Omnipotence, and Omnipresence.',
      'Liberty, Equality, and Fraternity—explicitly traced to the teachings of his Master, the Buddha.',
      'Wealth, Conquest, and Monastic Celibacy.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Ambedkar famously stated: "Positively, my social philosophy may be said to be enshrined in three words: Liberty, Equality and Fraternity. Let no one, however, say that I have borrowed my philosophy from the French Revolution. I have not. My philosophy has roots in religion and not in political science. I have derived them from the teachings of my Master, the Buddha."',
    teachingTakeaway:
      'Ambedkar locates Liberty, Equality, and Fraternity in the Buddha’s *Dhamma* (*paññā, sīla, maitrī*) rather than purely Enlightenment Europe.',
    distractorAnalysis: {
      0: {
        trapName: 'Sanātana Triad Error',
        whyTempting: 'Varṇāśrama-dharma is the orthodox Hindu triad.',
        refutation: 'Ambedkar spent his life dismantling *varṇāśrama*.',
      },
      1: {
        trapName: 'Theistic Attributes Trap',
        whyTempting: 'These are classical attributes of a Creator God.',
        refutation: 'Ambedkar rejected theistic metaphysics.',
      },
      3: {
        trapName: 'Artha-Śāstra Hybrid',
        whyTempting: 'Purely invented.',
        refutation: 'His 1954 broadcast explicitly named Liberty, Equality, and Fraternity.',
      },
    },
  },
  {
    id: 'anl-q129',
    number: 129,
    tier: 'Expert',
    subfield: 'dhamma-prajna-karuna-ethics',
    topic: 'Distinction Between *Ahimsā* in Jainism/Gandhism vs. Buddhism',
    sourceAnchor: 'The Buddha and His Dhamma, Book III, Part IV ("Ahimsa")',
    stem: 'How does Ambedkar’s Book III distinguish the Buddha’s principle of *ahiṁsā* (non-violence) from absolute, uncontextualized pacifism?',
    options: [
      'The Buddha taught that *ahiṁsā* forbids even boiling water or agriculture.',
      'The Buddha distinguished between aggressive violence (*hiṁsā*) and necessary, proportionate force to defend justice and punish wrongdoers when moral persuasion fails.',
      'The Buddha permitted animal sacrifice as long as it was performed at night.',
      'The Buddha rejected *ahiṁsā* altogether in favor of perpetual warfare.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Drawing on the *Sīha Senāpati* dialogue (Aṅguttara Nikāya), Ambedkar argues that the Buddha’s *ahiṁsā* means "love all so that you may not wish to kill any"—condemning cruelty and aggressive war while recognizing that just governance and self-defense may require proportionate force against wrongdoers.',
    teachingTakeaway:
      'Ambedkar’s *ahiṁsā* is an ethics of compassionate intention and justice, not dogmatic helplessness before tyranny.',
    distractorAnalysis: {
      0: {
        trapName: 'Jain Ascetic Confusion',
        whyTempting: 'Strict Jainism prohibits harming even microscopic organisms in water or soil.',
        refutation: 'Ambedkar explicitly contrasts Buddhist *ahiṁsā* (ethical intention) with extreme Jain physicalism.',
      },
      2: {
        trapName: 'Vedic Loophole Myth',
        whyTempting: 'Purely invented.',
        refutation: 'The Buddha unconditionally condemned animal sacrifice.',
      },
      3: {
        trapName: 'Militarist Distortion',
        whyTempting: 'Reverses the Buddha’s teaching.',
        refutation: 'The Buddha strongly opposed aggressive war (e.g., Śākya–Koliya, Ajātasattu’s campaign against Vajjīs).',
      },
    },
  },
  {
    id: 'anl-q130',
    number: 130,
    tier: 'Intermediate',
    subfield: 'dhamma-prajna-karuna-ethics',
    topic: 'Sacred vs. Secular Morality: Why Morality Needs Sacredness',
    sourceAnchor: 'The Buddha and His Dhamma, Book III, Part I ("Dhamma Is Morality and Morality Is Dhamma")',
    stem: 'When Ambedkar writes that "Morality is Dhamma and Dhamma is Morality," what does he add to explain why Dhamma is not mere conventional etiquette?',
    options: [
      'That morality in Dhamma is made *sacred*—elevated into a universal, binding reverence for human dignity rather than situational convenience.',
      'That morality depends on paying annual taxes to a temple.',
      'That morality is valid only when written in Pāli verse.',
      'That morality applies only inside monasteries, never in markets or parliaments.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Ambedkar distinguishes Dhamma from mere utilitarian convenience by noting that in Dhamma, morality is *sacred*—grounded in deep reverence for human life, *Prajñā*, and *Karuṇā* so it cannot be casually suspended for expediency.',
    teachingTakeaway:
      'Ambedkar’s "sacred morality" gives secular ethics the binding gravitas of conscience without needing a supernatural deity.',
    distractorAnalysis: {
      1: {
        trapName: 'Clerical Taxation Error',
        whyTempting: 'Medieval institutions collected tithes.',
        refutation: 'Ambedkar rejected priestly fees and temple-taxation.',
      },
      2: {
        trapName: 'Linguistic Fetishism',
        whyTempting: 'Orthodoxies often sacralize a single language.',
        refutation: 'The Buddha encouraged teaching in local vernaculars (*sakāya niruttiyā*).',
      },
      3: {
        trapName: 'Cloistered Ethics Error',
        whyTempting: 'Reduces Dhamma to monastic etiquette.',
        refutation: 'Ambedkar’s Dhamma is explicitly civic and public.',
      },
    },
  },
  {
    id: 'anl-q131',
    number: 131,
    tier: 'Advanced',
    subfield: 'dhamma-prajna-karuna-ethics',
    topic: 'The Ten *Pāramitās* as Civic Virtues',
    sourceAnchor: 'The Buddha and His Dhamma, Book III, Part IV & Vow 12',
    stem: 'Why does Ambedkar include the Ten *Pāramitās* (perfections) both in Book III of The Buddha and His Dhamma and in Vow 12 of the 22 Vows?',
    options: [
      'To require converts to perform ten years of silent cave meditation.',
      'Because he viewed the *Pāramitās* (*śīla, dāna, kṣānti, vīrya, prajñā, maitrī*, etc.) as a practical character-building curriculum for emancipated citizens.',
      'Because the *Pāramitās* were ten Vedic gods.',
      'To restrict Buddhism exclusively to Mahāyāna monastic scholars.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Ambedkar adopts the Ten *Pāramitās* (also present in Pāli *Buddhavaṁsa*/*Cariyāpiṭaka* and Mahāyāna) as an actionable ethical discipline cultivating generosity, forbearance, energy, wisdom, and loving-kindness in everyday life.',
    teachingTakeaway:
      'In Navayāna, the *Pāramitās* are democratized: every convert vows to practice them as daily civic character.',
    distractorAnalysis: {
      0: {
        trapName: 'Ascetic Cave-Retreat Error',
        whyTempting: 'Confuses *pāramitā* with solitary hermitage.',
        refutation: 'Vow 12 is taken by half a million lay citizens in Nagpur.',
      },
      2: {
        trapName: 'Polytheistic Confusion',
        whyTempting: 'Purely false.',
        refutation: '*Pāramitās* are ethical perfections, not deities.',
      },
      3: {
        trapName: 'Sectarian Gatekeeping',
        whyTempting: 'Mahāyāna emphasizes the Six/Ten *Pāramitās*.',
        refutation: 'Ambedkar synthesizes Theravāda and Mahāyāna ethical resources for lay Dalits.',
      },
    },
  },
  {
    id: 'anl-q132',
    number: 132,
    tier: 'Expert',
    subfield: 'dhamma-prajna-karuna-ethics',
    topic: 'Critique of *Pūjā*, *Prārthanā* (Prayer), and *Bhakti* Dependency',
    sourceAnchor: 'The Buddha and His Dhamma, Book III, Part II ("Belief in Prayer and Rituals Is Not Dhamma")',
    stem: 'In Book III, Part II of The Buddha and His Dhamma, why does Ambedkar classify *prārthanā* (petitionary prayer) and sacrificial *pūjā* under "What Is Not Dhamma"?',
    options: [
      'Because petitionary prayer fosters passive dependency on external deities and priestly intermediaries rather than self-reliant moral effort (*viriya*) and social action.',
      'Because the Buddha forbade music and poetry in all forms.',
      'Because only kings were allowed to pray in ancient Magadha.',
      'Because *pūjā* was invented by British colonial administrators.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Ambedkar distinguishes reflective *vandanā* (honoring the Buddha’s moral ideal) from petitionary *prārthanā* (begging a deity for favors), arguing that petitionary prayer pacifies the oppressed and enriches priests.',
    teachingTakeaway:
      'Navayāna *vandanā* is aspirational mindfulness of the Buddha’s virtues, never magical bargaining with a god.',
    distractorAnalysis: {
      1: {
        trapName: 'Puritanical Distortion',
        whyTempting: 'Critiques of ritual can look anti-aesthetic.',
        refutation: 'Dalit-Buddhist culture vibrantly embraces *bhīmgīt* and *buddhavandanā* poetry.',
      },
      2: {
        trapName: 'Royal Monopoly Myth',
        whyTempting: 'Purely invented.',
        refutation: 'Ambedkar’s critique is epistemological and emancipatory.',
      },
      3: {
        trapName: 'Colonial Origin Fallacy',
        whyTempting: 'Postcolonial arguments sometimes blame colonialism for everything.',
        refutation: '*Pūjā* and *prārthanā* are ancient Indian practices.',
      },
    },
  },
  {
    id: 'anl-q133',
    number: 133,
    tier: 'Intermediate',
    subfield: 'dhamma-prajna-karuna-ethics',
    topic: 'Buddha’s Social Equality vs. Hindu *Bhakti* Saints',
    sourceAnchor: 'Annihilation of Caste (1936) & The Buddha and His Dhamma, Book III',
    stem: 'Why did Ambedkar argue that medieval *Bhakti* saints (despite their devotional egalitarianism before God) failed to annihilate caste, whereas the Buddha’s Dhamma attacked caste at its root?',
    options: [
      'Because *Bhakti* saints wrote in regional vernaculars instead of Sanskrit.',
      'Because *Bhakti* generally preached spiritual equality before God while leaving the social *varṇāśrama* order and Śāstric authority intact, whereas the Buddha repudiated the Vedas and built an egalitarian Sangha.',
      'Because *Bhakti* saints banned untouchables from singing.',
      'Because the Buddha relied on the Bhagavad Gītā to abolish caste.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Ambedkar respected the personal devotion of saints like Chokhamela, Ravidas, and Tukaram, yet observed that *Bhakti* sought equality *within* devotion to God without rejecting the Vedas, *Śāstras*, or social caste rules—unlike the Buddha’s institutional and doctrinal rupture.',
    teachingTakeaway:
      'Spiritual equality before God (*Bhakti*) without structural repudiation of *Śāstras* leaves caste hierarchy untouched in daily life.',
    distractorAnalysis: {
      0: {
        trapName: 'Vernacular Misreading',
        whyTempting: 'Both *Bhakti* and Buddhism used vernaculars.',
        refutation: 'Ambedkar praised vernaculars; his critique was structural, not linguistic.',
      },
      2: {
        trapName: 'Factual Falsehood',
        whyTempting: 'Untouchables were barred from Vedic recitation, not *Bhakti* songs.',
        refutation: 'Many *Bhakti* saints (Chokhamela, Ravidas, Nandanar) were themselves Dalits who sang devotionally.',
      },
      3: {
        trapName: 'Gītā Inversion',
        whyTempting: 'The Gītā mixes *Bhakti* with *varṇa*.',
        refutation: 'Ambedkar critiqued the Gītā for defending *chaturvarnya*.',
      },
    },
  },
  {
    id: 'anl-q134',
    number: 134,
    tier: 'Basic',
    subfield: 'dhamma-prajna-karuna-ethics',
    topic: 'Tiśaraṇa (Three Refuges) in Navayāna',
    sourceAnchor: 'The Buddha and His Dhamma, Book II & Nagpur Liturgy',
    stem: 'In Navayāna Buddhism, what do the Three Refuges (*Buddhaṁ saraṇaṁ gacchāmi, Dhammaṁ saraṇaṁ gacchāmi, Saṅghaṁ saraṇaṁ gacchāmi*) signify?',
    options: [
      'Surrendering personal reason to an infallible pope.',
      'Taking refuge in the historical ideal of human enlightenment (Buddha), universal ethical righteousness (Dhamma), and egalitarian moral community (Sangha).',
      'Worshipping three separate creator deities.',
      'Pledging allegiance to the Mauryan military.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Ambedkar demystifies the *Tiśaraṇa*: the Buddha is the awakened human exemplar (not a god), Dhamma is righteous moral law, and Sangha is the casteless community of practice and solidarity.',
    teachingTakeaway:
      'The *Tiśaraṇa* is a rational commitment to exemplar, ethics, and community—not submission to supernaturalism.',
    distractorAnalysis: {
      0: {
        trapName: 'Papal Analogy Error',
        whyTempting: 'Confuses Buddhist refuge with hierarchical church obedience.',
        refutation: 'The Buddha’s *Attadīpo bhava* rejects blind obedience.',
      },
      2: {
        trapName: 'Trimūrti Projection',
        whyTempting: 'Hindu *Trimūrti* (Brahmā, Viṣṇu, Śiva) is a triad of gods.',
        refutation: 'The Three Jewels are not three deities.',
      },
      3: {
        trapName: 'Imperial Militarism',
        whyTempting: 'Ashoka was a Mauryan emperor.',
        refutation: 'The *Tiśaraṇa* is ethical and spiritual, not military.',
      },
    },
  },
  {
    id: 'anl-q135',
    number: 135,
    tier: 'Expert',
    subfield: 'dhamma-prajna-karuna-ethics',
    topic: 'The *Brahmavihāras* and Social Democracy',
    sourceAnchor: 'The Buddha and His Dhamma, Book III, Part III & IV',
    stem: 'How does Ambedkar’s social philosophy bridge the classical Buddhist *Brahmavihāras* (*mettā, karuṇā, muditā, upekkhā*) with modern constitutional democracy?',
    options: [
      'By arguing that *upekkhā* (equanimity) means remaining indifferent to caste atrocities.',
      'By translating *mettā* and *karuṇā* into "associated living" and civic fraternity—the emotional and ethical disposition required for citizens to treat one another as equals.',
      'By restricting the *Brahmavihāras* to Brahmins alone.',
      'By replacing all constitutional courts with *Brahmavihāra* meditation retreats.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Influenced by John Dewey’s "associated living" and the Pāli *Brahmavihāras*, Ambedkar treats *maitrī* and *karuṇā* as the affective substance of democratic fraternity—never passive indifference to injustice.',
    teachingTakeaway:
      'In Navayāna, *upekkhā* is impartiality toward persons, never apathy toward oppression.',
    distractorAnalysis: {
      0: {
        trapName: 'Quietist Upekkhā Trap',
        whyTempting: 'Equanimity is often mistranslated as cold detachment.',
        refutation: 'Ambedkar’s entire career and *TBHD* reject passive acquiescence to injustice.',
      },
      2: {
        trapName: 'Etymological Trap',
        whyTempting: 'The word *Brahma*-vihāra contains "Brahma."',
        refutation: 'In Buddhism, *Brahmavihāra* means "sublime/noble abidings," open to all regardless of birth.',
      },
      3: {
        trapName: 'Anti-Institutional Error',
        whyTempting: 'Purely invented.',
        refutation: 'Ambedkar insisted on both strong constitutional institutions and ethical *Maitrī*.',
      },
    },
  },
  {
    id: 'anl-q136',
    number: 136,
    tier: 'Advanced',
    subfield: 'dhamma-prajna-karuna-ethics',
    topic: 'John Dewey’s "Associated Living" & Buddhist *Sangha*',
    sourceAnchor: 'Annihilation of Caste (1936), §14 & The Buddha and His Dhamma, Book III',
    stem: 'How did John Dewey’s philosophy of democracy as "a mode of associated living" converge with Ambedkar’s turn to the Buddhist *Dhamma*?',
    options: [
      'Dewey taught that caste endogamy is the highest form of associated living.',
      'Dewey’s emphasis on free communication, shared experience, and breaking down class barriers resonated with the Buddha’s *Maitrī* and casteless *Sangha*, which Ambedkar saw as India’s indigenous root of democratic fraternity.',
      'Ambedkar abandoned Dewey’s pragmatism completely in 1956 in favor of Vedic mysticism.',
      'Dewey wrote the Sanskrit foreword to The Buddha and His Dhamma.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Ambedkar (who studied under Dewey at Columbia University) cited Dewey’s *Democracy and Education* in *Annihilation of Caste* to define ideal society as mobile, barrier-free associated living—and found that same ideal concretized in the Buddha’s *Saddhamma* and *Sangha*.',
    teachingTakeaway:
      'Ambedkar’s Navayāna is a creative synthesis of Deweyan democratic pragmatism and early Buddhist *Maitrī*.',
    distractorAnalysis: {
      0: {
        trapName: 'Dewey Inversion',
        whyTempting: 'Reverses Dewey’s entire democratic theory.',
        refutation: 'Dewey argued rigid group isolation destroys democracy.',
      },
      2: {
        trapName: 'Mystical Rupture Myth',
        whyTempting: 'Some assume religious conversion meant abandoning pragmatism.',
        refutation: 'Ambedkar’s 1956 *TBHD* remains thoroughly pragmatic, anti-metaphysical, and social.',
      },
      3: {
        trapName: 'Biographical Fabrication',
        whyTempting: 'Dewey died in 1952.',
        refutation: 'Dewey passed away in 1952, five years before *TBHD* was published.',
      },
    },
  },
  {
    id: 'anl-q137',
    number: 137,
    tier: 'Basic',
    subfield: 'dhamma-prajna-karuna-ethics',
    topic: 'Why *Prajñā* Means Critical Understanding, Not Blind Faith',
    sourceAnchor: 'The Buddha and His Dhamma, Book III, Part III ("Prajñā")',
    stem: 'In Ambedkar’s *Prajñā–Karuṇā* ethics, how does *Prajñā* relate to superstition and blind faith (*śraddhā* as credulity)?',
    options: [
      '*Prajñā* demands accepting priestly miracles without questioning.',
      '*Prajñā* means understanding based on reason and experience, directly opposing superstition, fatalism, and blind belief.',
      '*Prajñā* is a secret mantra whispered only at midnight.',
      '*Prajñā* is synonymous with caste pride.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Ambedkar translates *Prajñā* as "understanding" or critical intelligence—insisting that the Buddha made *Prajñā* central precisely to liberate minds from superstition, astrology, and blind dogma.',
    teachingTakeaway:
      'In Navayāna, *Prajñā* is intellectual emancipation: thinking critically rather than submitting to sacred authority.',
    distractorAnalysis: {
      0: {
        trapName: 'Credulity Confusion',
        whyTempting: 'Confuses *Prajñā* with blind *bhakti*.',
        refutation: 'Ambedkar defines *Prajñā* as the antidote to blind credulity.',
      },
      2: {
        trapName: 'Esoteric Mantra Trap',
        whyTempting: 'Some tantric lineages use secret mantras.',
        refutation: 'Ambedkar explicitly rejects secrecy and esotericism in *TBHD* ("the Buddha had no closed fist").',
      },
      3: {
        trapName: 'Arrogance Inversion',
        whyTempting: 'Purely invented.',
        refutation: '*Prajñā* dissolves ego and caste pride.',
      },
    },
  },
  {
    id: 'anl-q138',
    number: 138,
    tier: 'Expert',
    subfield: 'dhamma-prajna-karuna-ethics',
    topic: 'The "Closed Fist of the Teacher" (*Ācariyamuṭṭhi*)',
    sourceAnchor: 'The Buddha and His Dhamma, Book VII & Mahāparinibbāna Sutta (DN 16)',
    stem: 'Why does Ambedkar emphasize the Buddha’s declaration to Ānanda that he has no "closed fist of the teacher" (*ācariyamuṭṭhi*)?',
    options: [
      'To prove the Buddha was physically frail in old age.',
      'To contrast the Buddha’s open, universal accessibility of knowledge with Brahmanical esotericism that barred Śūdras and women from Vedic learning.',
      'To argue that monks should never shake hands.',
      'To show that the Buddha forgot half of his teachings.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In *Mahāparinibbāna Sutta* (and *TBHD* Book VII), the Buddha declares he has kept no secret esoteric doctrine in a "closed fist." Ambedkar uses this to contrast Buddhism’s democratic openness of knowledge against Manu’s ban on Śūdras hearing the Vedas.',
    teachingTakeaway:
      'Knowledge in *Dhamma* is a public good, never a hereditary priestly monopoly.',
    distractorAnalysis: {
      0: {
        trapName: 'Physicalist Literalism',
        whyTempting: 'The Buddha was eighty and ill in DN 16.',
        refutation: '*Ācariyamuṭṭhi* is an idiom for esoteric, withheld teaching.',
      },
      2: {
        trapName: 'Etiquette Absurdity',
        whyTempting: 'Purely invented.',
        refutation: 'Nothing to do with handshakes.',
      },
      3: {
        trapName: 'Memory Failure Misreading',
        whyTempting: 'Reverses the Buddha’s meaning.',
        refutation: 'He meant he had taught everything openly without secret reserve.',
      },
    },
  },
  {
    id: 'anl-q139',
    number: 139,
    tier: 'Intermediate',
    subfield: 'critique-of-chaturvarnya',
    topic: 'Why *Chaturvarnya* Cannot Work Even "By Worth" (*Guṇa-Karma*)',
    sourceAnchor: 'Annihilation of Caste (1936), §§17–19',
    stem: 'When defenders of Hinduism argue that *Chaturvarnya* was originally based on worth (*guṇa-karma*) rather than birth (*jāti*), what decisive practical objection does Ambedkar raise in Annihilation of Caste?',
    options: [
      'Even if classified by worth, how can society compel a Brahmin who becomes foolish or vicious to step down to Śūdra status—and how would children’s *varṇa* be re-assigned without an impossible bureaucratic tribunal?',
      'Because *guṇa* is a Pāli word that does not exist in Sanskrit.',
      'Because only four people lived in ancient India.',
      'Because worth can only be measured by height and weight.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In §§17–19 of *Annihilation of Caste*, Ambedkar dismantles the "by worth" defense: (1) it is impracticable to re-classify every child and demote unworthy elites; (2) it still forces individuals into four rigid compartments; and (3) it leaves the status of women unresolved.',
    teachingTakeaway:
      'Even in its idealized *guṇa-karma* form, *Chaturvarnya* is an unworkable and authoritarian pigeonholing of human potential.',
    distractorAnalysis: {
      1: {
        trapName: 'Linguistic Falsehood',
        whyTempting: 'Purely false.',
        refutation: '*Guṇa* and *karma* are core Sanskrit terms (e.g., Gītā 4.13).',
      },
      2: {
        trapName: 'Demographic Absurdity',
        whyTempting: 'Purely invented.',
        refutation: 'Ancient India had millions of people.',
      },
      3: {
        trapName: 'Anthropometric Caricature',
        whyTempting: 'Colonial race-science used anthropometry (Risley), which Ambedkar also critiqued.',
        refutation: 'Ambedkar’s objection is institutional and ethical, not anthropometric.',
      },
    },
  },
  {
    id: 'anl-q140',
    number: 140,
    tier: 'Advanced',
    subfield: 'critique-of-chaturvarnya',
    topic: 'Division of Labour vs. Division of Labourers',
    sourceAnchor: 'Annihilation of Caste (1936), §4',
    stem: 'In Section 4 of Annihilation of Caste, why does Ambedkar reject the claim that the caste system is merely a benign "division of labour"?',
    options: [
      'Because caste prohibits all agricultural labour.',
      'Because caste is not a voluntary division of labour based on aptitude, but an unnatural, birth-bound "division of labourers" into watertight compartments graded one above another.',
      'Because modern factories do not use division of labour.',
      'Because division of labour was invented by the Buddha.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Ambedkar’s classic formulation in §4: "Caste system is not merely division of labour. It is also a division of labourers"—assigning tasks in advance by parents’ social status, divorced from individual capacity or choice, and stigmatizing manual work.',
    teachingTakeaway:
      'Functional specialization is dynamic and chosen; caste is hereditary, ranked, and coercive.',
    distractorAnalysis: {
      0: {
        trapName: 'Factual Falsehood',
        whyTempting: 'Purely false.',
        refutation: 'Agrarian labour is central to the caste economy.',
      },
      2: {
        trapName: 'Industrial Error',
        whyTempting: 'Industrialization uses functional division of labour.',
        refutation: 'Ambedkar acknowledges civilized society needs division of labour, but condemns hereditary division of labourers.',
      },
      3: {
        trapName: 'Historical Inversion',
        whyTempting: 'Purely invented.',
        refutation: 'Ambedkar traces caste to Brahmanical endogamy, not the Buddha.',
      },
    },
  },
  {
    id: 'anl-q141',
    number: 141,
    tier: 'Expert',
    subfield: 'critique-of-chaturvarnya',
    topic: 'Graded Inequality (*Kramānvita Asamānatā*)',
    sourceAnchor: 'Ambedkar, Philosophy of Hinduism (BAWS Vol. 3) & Annihilation of Caste',
    stem: 'Why does Ambedkar argue that "graded inequality" makes the Hindu caste system far more durable against revolution than a simple two-class inequality?',
    options: [
      'Because in graded inequality, almost every caste has someone below it to look down upon, preventing the oppressed castes from uniting against the top.',
      'Because graded inequality pays equal wages to every caste.',
      'Because graded inequality was enforced by the United Nations.',
      'Because graded inequality allows instant upward mobility every year.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In *Philosophy of Hinduism* and *Untouchables or the Children of India’s Ghetto*, Ambedkar explains that under simple inequality, the majority can unite against a small ruling class; under *graded inequality*, each middle/lower stratum cherishes superiority over those below it, fracturing solidarity.',
    teachingTakeaway:
      'Graded inequality is caste’s self-policing psychological engine: every victim is simultaneously tempted to be an oppressor of someone lower.',
    distractorAnalysis: {
      1: {
        trapName: 'Economic Falsehood',
        whyTempting: 'Purely false.',
        refutation: 'Caste entails severe economic exploitation and wage disparity.',
      },
      2: {
        trapName: 'Anachronism',
        whyTempting: 'The UN was founded in 1945.',
        refutation: 'Caste predates the UN by millennia.',
      },
      3: {
        trapName: 'Mobility Inversion',
        whyTempting: 'Reverses the definition of caste.',
        refutation: 'Caste fixes status by birth.',
      },
    },
  },
  {
    id: 'anl-q142',
    number: 142,
    tier: 'Intermediate',
    subfield: 'critique-of-chaturvarnya',
    topic: 'Why Political Reform Must Be Preceded by Social Reform',
    sourceAnchor: 'Annihilation of Caste (1936), §§2–3',
    stem: 'In Sections 2–3 of Annihilation of Caste, how does Ambedkar adjudicate the historical debate between the Indian National Congress (political reform first) and the Social Conference (social reform first)?',
    options: [
      'He sides with the Congress, arguing that political independence automatically abolishes caste.',
      'He sides with the Social Conference, arguing that a people unfit to grant basic human rights to their own oppressed countrymen cannot build a stable, just political democracy.',
      'He argues that neither political nor social reform is needed.',
      'He proposes abolishing all elections in favor of hereditary monarchy.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Ambedkar cites the tragic defeat of Ranade’s Social Conference by Tilak’s political-first faction, arguing that political constitutions fail when social morality remains hierarchical ("You cannot build anything on the foundations of caste").',
    teachingTakeaway:
      'Political democracy without social democracy is a house built on sand.',
    distractorAnalysis: {
      0: {
        trapName: 'Political-First Fallacy',
        whyTempting: 'The Congress mainstream argued *Swaraj* first, social reform later.',
        refutation: 'Ambedkar wrote *Annihilation of Caste* precisely to refute that view.',
      },
      2: {
        trapName: 'Quietist Error',
        whyTempting: 'False.',
        refutation: 'Ambedkar championed both deep social transformation and constitutional rights.',
      },
      3: {
        trapName: 'Monarchist Inversion',
        whyTempting: 'Purely invented.',
        refutation: 'Ambedkar was a lifelong constitutional democrat.',
      },
    },
  },
  {
    id: 'anl-q143',
    number: 143,
    tier: 'Advanced',
    subfield: 'nagpur-conversion-22-vows',
    topic: 'Vows 1–5: Explicit Renunciation of Puranic & Avatāra Deities',
    sourceAnchor: '22 Vows (Bāīs Pratijñā), Oct 14, 1956, Vows 1–5',
    stem: 'What specific religious rupture do Vows 1 through 5 of the 22 Vows enact?',
    options: [
      'They pledge to worship Brahmā, Viṣṇu, Maheśvara, Rāma, Kṛṣṇa, Gaurī, and Gaṇapati alongside the Buddha.',
      'They explicitly renounce belief in and worship of Brahmā, Viṣṇu, Maheśvara, Rāma, Kṛṣṇa, Gaurī, Gaṇapati, and the claim that the Buddha was an *avatāra* of Viṣṇu.',
      'They require converts to fast every Tuesday.',
      'They abolish the Three Refuges in favor of state nationalism.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Vows 1–5 systematically dismantle Hindu-Buddhist syncretism: rejecting Brahmā-Viṣṇu-Maheśvara (Vow 1), Rāma-Kṛṣṇa (Vow 2), Gaurī-Gaṇapati (Vow 3), *avatāra* doctrine (Vow 4), and specifically the Purāṇic claim that Buddha was Viṣṇu’s incarnation (Vow 5).',
    teachingTakeaway:
      'Vow 5 is crucial: it blocks Brahmanical co-optation of the Buddha as a mere *avatāra* of Viṣṇu.',
    distractorAnalysis: {
      0: {
        trapName: 'Syncretic Reversal',
        whyTempting: 'Many folk traditions blend Hindu deities with the Buddha.',
        refutation: 'Vows 1–5 were designed specifically to prevent such syncretism.',
      },
      2: {
        trapName: 'Fasting Fabrication',
        whyTempting: 'Purely invented.',
        refutation: 'None of the 22 Vows mandates Tuesday fasting.',
      },
      3: {
        trapName: 'Nationalist Substitution',
        whyTempting: 'Purely invented.',
        refutation: 'Vows 9–12 affirm Buddhist equality and the Eightfold Path.',
      },
    },
  },
  {
    id: 'anl-q144',
    number: 144,
    tier: 'Expert',
    subfield: 'nagpur-conversion-22-vows',
    topic: 'Vow 6: Rejection of *Śrāddha* and *Piṇḍadāna*',
    sourceAnchor: '22 Vows (Bāīs Pratijñā), Vow 6',
    stem: 'Why did Ambedkar include the explicit renunciation of *śrāddha* and *piṇḍadāna* (ancestral funerary rice-ball offerings) in Vow 6?',
    options: [
      'Because rice was scarce in Maharashtra in 1956.',
      'Because *śrāddha* rituals tie families back to Brahmin priestly mediation, soul-transmigration metaphysics, and caste-cycle dependency at moments of bereavement.',
      'Because Buddhism forbids honoring deceased parents.',
      'Because *śrāddha* was a British military tax.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Life-cycle rituals—especially death rites (*śrāddha*/*piṇḍadāna*)—are where families most easily fall back under priestly authority and soul-belief. Vow 6 (paired with Vow 8 rejecting Brahmin priests) breaks that ritual-economic dependency.',
    teachingTakeaway:
      'True liberation requires alternative Buddhist life-cycle ceremonies (birth, marriage, death) free of priestly control.',
    distractorAnalysis: {
      0: {
        trapName: 'Economic Scarcity Fallacy',
        whyTempting: 'Purely invented.',
        refutation: 'The objection is doctrinal and anti-priestly, not agricultural.',
      },
      2: {
        trapName: 'Filial Piety Inversion',
        whyTempting: 'Critics sometimes accuse Buddhists of lacking filial respect.',
        refutation: 'Buddhism strongly honors parents (*mātā-pitu upaṭṭhāna*) through ethical remembrance and *dāna*, without *piṇḍadāna* superstition.',
      },
      3: {
        trapName: 'Historical Fabrication',
        whyTempting: 'Purely false.',
        refutation: '*Śrāddha* is an ancient Dharmaśāstra rite.',
      },
    },
  },
  {
    id: 'anl-q145',
    number: 145,
    tier: 'Intermediate',
    subfield: 'nagpur-conversion-22-vows',
    topic: 'Vows 9 & 10: Equality and the Endeavor for Equality',
    sourceAnchor: '22 Vows (Bāīs Pratijñā), Vows 9–10',
    stem: 'How do Vows 9 and 10 of the 22 Vows connect personal religious conversion to active social commitment?',
    options: [
      'They pledge converts to accept whatever caste rank the government assigns.',
      'Vow 9 affirms belief in the equality of all human beings, and Vow 10 pledges active effort to establish equality.',
      'They promise converts free land in Nagpur.',
      'They forbid converts from participating in politics.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Vow 9 ("I believe in the equality of man") and Vow 10 ("I will endeavour to establish equality") transform egalitarianism from an abstract creed into a daily moral obligation.',
    teachingTakeaway:
      'In the 22 Vows, believing in equality (Vow 9) is immediately paired with working to build it (Vow 10).',
    distractorAnalysis: {
      0: {
        trapName: 'Submissive Statism Error',
        whyTempting: 'Purely invented.',
        refutation: 'The 22 Vows reject caste rank altogether.',
      },
      2: {
        trapName: 'Material Bribe Myth',
        whyTempting: 'Anti-conversion polemics often allege material inducements.',
        refutation: 'Dalits converted at Nagpur at great personal and economic risk, without material bribes.',
      },
      3: {
        trapName: 'Apolitical Quietism',
        whyTempting: 'Some monastic groups avoid politics.',
        refutation: 'Ambedkarite Buddhism integrates civic and political struggle for equality.',
      },
    },
  },
  {
    id: 'anl-q146',
    number: 146,
    tier: 'Basic',
    subfield: 'south-asian-dalit-antecedents',
    topic: 'Ambedkar’s 1948 Preface to P. Lakshmi Narasu',
    sourceAnchor: 'B. R. Ambedkar, Preface to 3rd Edition of P. Lakshmi Narasu’s The Essence of Buddhism (1948)',
    stem: 'In his 1948 Preface to the third edition of P. Lakshmi Narasu’s The Essence of Buddhism, how did Ambedkar describe the book?',
    options: [
      'As an outdated colonial pamphlet to be discarded.',
      'As "the best book on Buddhism that has appeared so far," praising its rational, anti-superstitious, and socially egalitarian presentation of the Buddha’s Dhamma.',
      'As a defense of Vedic *chaturvarnya*.',
      'As a biography of Adi Śaṅkara.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Ambedkar reprinted Narasu’s *The Essence of Buddhism* in 1948 and hailed it as the finest introduction to Buddhism available—deeply shaping the rationalist, anti-caste architecture of his own *The Buddha and His Dhamma*.',
    teachingTakeaway:
      'Narasu’s 1907 book is the direct intellectual bridge between the Madras Sakya Buddhist movement and Ambedkar’s 1956 Navayāna.',
    distractorAnalysis: {
      0: {
        trapName: 'Dismissal Inversion',
        whyTempting: 'Purely false.',
        refutation: 'Ambedkar personally arranged the 1948 reprint.',
      },
      2: {
        trapName: 'Ideological Reversal',
        whyTempting: 'Purely false.',
        refutation: 'Narasu’s chapter on Caste fiercely attacks *chaturvarnya*.',
      },
      3: {
        trapName: 'Subject Substitution',
        whyTempting: 'Purely false.',
        refutation: 'The book is exclusively about Buddhism.',
      },
    },
  },
  {
    id: 'anl-q147',
    number: 147,
    tier: 'Intermediate',
    subfield: 'south-asian-dalit-antecedents',
    topic: 'Iyothee Thass’s *Indirar Desa Charitram* & Indigenous Buddhism',
    sourceAnchor: 'Iyothee Thass, Indirar Desa Charitram (serialized in Tamilan)',
    stem: 'In *Indirar Desa Charitram*, how did Iyothee Thass re-narrate South Asian history for Tamil Paraiyars?',
    options: [
      'He argued that Paraiyars were originally casteless Buddhists (*Pūrvīka Bauttar*) degraded into untouchability only after refusing Brahmanical hegemony.',
      'He claimed Paraiyars arrived from medieval Europe.',
      'He urged Paraiyars to accept Manu’s laws.',
      'He argued Buddhism never existed in Tamilakam.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Iyothee Thass’s *Indirar Desa Charitram* reclaimed *Paraiyar* identity as *Pūrvīka Bauttar* (original Buddhists of India/Indirar Desam), arguing that untouchability was a political-ritual punishment imposed on defiant anti-Brahmanical Buddhists—anticipating Ambedkar’s 1948 thesis in *The Untouchables*.',
    teachingTakeaway:
      'Both Iyothee Thass and Ambedkar inverted caste stigma by identifying Dalits as historical resisters who refused Brahmanical subjugation.',
    distractorAnalysis: {
      1: {
        trapName: 'Migration Fabrication',
        whyTempting: 'Colonial theories debated Aryan/Dravidian migrations.',
        refutation: 'Thass argued Paraiyars were indigenous (*ādi*) Tamils.',
      },
      2: {
        trapName: 'Submission Inversion',
        whyTempting: 'Purely false.',
        refutation: 'Thass was a fierce critic of Brahmanical texts.',
      },
      3: {
        trapName: 'Regional Erasure',
        whyTempting: 'Purely false.',
        refutation: 'Thass cited *Maṇimēkalai*, *Tirukkuṛaḷ*, and Tamil epigraphy to prove deep Tamil Buddhist roots.',
      },
    },
  },
  {
    id: 'anl-q148',
    number: 148,
    tier: 'Expert',
    subfield: 'critique-of-chaturvarnya',
    topic: 'Ambedkar’s 1948 Thesis in *The Untouchables*: Broken Men & Beef-Eating',
    sourceAnchor: 'B. R. Ambedkar, The Untouchables: Who Were They and Why They Became Untouchables? (1948)',
    stem: 'In his 1948 monograph *The Untouchables*, what two combined historical factors does Ambedkar propose to explain the origin of untouchability around 400 CE?',
    options: [
      'A racial difference between Aryans and Dravidians.',
      'Contempt for Buddhists combined with the "Broken Men" (*antyaja* outside-village settlers) continuing to eat beef after Brahmins strategically adopted vegetarianism and cow-worship.',
      'A decree by Emperor Ashoka.',
      'A plague that struck only coastal fishing villages.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Ambedkar rejects racial explanations of untouchability. He argues that "Broken Men" (defeated tribal remnants settled outside villages as watchmen) remained Buddhists and continued eating dead cattle’s flesh, while triumphant Gupta-era Brahmanism sacralized the cow to outbid Buddhism—turning beef-eating Buddhists into permanent "untouchables."',
    teachingTakeaway:
      'Ambedkar’s 1948 thesis makes untouchability a socio-religious consequence of the Brahmanism–Buddhism conflict, not a biological racial divide.',
    distractorAnalysis: {
      0: {
        trapName: 'Colonial Race-Theory Trap',
        whyTempting: 'Herbert Risley and colonial ethnographers explained caste via Aryan/Dravidian race.',
        refutation: 'Ambedkar explicitly refuted racial theories of caste and untouchability.',
      },
      2: {
        trapName: 'Ashokan Inversion',
        whyTempting: 'Ashoka promoted *ahiṁsā* toward animals.',
        refutation: 'Ashoka’s edicts championed equality and never instituted untouchability.',
      },
      3: {
        trapName: 'Epidemiological Myth',
        whyTempting: 'Purely invented.',
        refutation: 'Ambedkar’s explanation is historical-sociological.',
      },
    },
  },
  {
    id: 'anl-q149',
    number: 149,
    tier: 'Advanced',
    subfield: 'critique-of-chaturvarnya',
    topic: '*Who Were the Shudras?* (1946): Solar-Lineage Kṣatriyas',
    sourceAnchor: 'B. R. Ambedkar, Who Were the Shudras? (1946)',
    stem: 'What was Ambedkar’s central historical thesis in *Who Were the Shudras?* (1946)?',
    options: [
      'That Śūdras were originally a fourth non-Aryan race imported from Mesopotamia.',
      'That the Śūdras were originally Aryan Kṣatriyas of the Solar race who fell to the fourth *varṇa* after Brahmins refused them *upanayana* (sacred thread initiation) following bitter conflicts.',
      'That Śūdras never existed prior to 1857.',
      'That the Puruṣasūkta was written by Śūdra poets.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Dedicated to Jotirao Phule, *Who Were the Shudras?* argues that early Indo-Aryan society had three *varṇas*, and the Śūdras were degraded from Kṣatriya status through priestly denial of *upanayana* after conflicts with Brahmins (e.g., King Sudās).',
    teachingTakeaway:
      'Ambedkar demonstrates that even the fourfold *varṇa* order is a historical product of power struggle, not eternal divine creation.',
    distractorAnalysis: {
      0: {
        trapName: 'Racial/External Origin Trap',
        whyTempting: 'Many Orientalists assumed Śūdras were conquered non-Aryans.',
        refutation: 'Ambedkar argues against the racial *dāsa* = Śūdra equation.',
      },
      2: {
        trapName: 'Modernist Absurdity',
        whyTempting: 'Purely false.',
        refutation: 'Śūdras are attested in late Rigvedic and Dharmaśāstra texts.',
      },
      3: {
        trapName: 'Authorship Inversion',
        whyTempting: 'Purely false.',
        refutation: 'Ambedkar views the Puruṣasūkta (RV 10.90) as a late priestly interpolation.',
      },
    },
  },
  {
    id: 'anl-q150',
    number: 150,
    tier: 'Expert',
    subfield: 'nagpur-conversion-22-vows',
    topic: 'Mahāprajñā vs. *Mānasika* (Psychological) Decolonization',
    sourceAnchor: 'B. R. Ambedkar, Oct 15, 1956 Nagpur Address ("Why Conversion?")',
    stem: 'In his October 15, 1956 speech at Nagpur, what ultimate psychological transformation did Ambedkar say conversion to Buddhism had already achieved for Dalits?',
    options: [
      'It had made every convert a wealthy landlord overnight.',
      'It had liberated their minds from internalized inferiority—proving "man does not live by bread alone," and awakening self-respect (*ātmabala*) and human dignity.',
      'It had abolished the need for education or constitutional voting.',
      'It had convinced Brahmins to hand over all temple lands immediately.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Ambedkar declared in his Oct 15, 1956 address that conversion was not for material gain ("we do not convert for bread") but for *mānasika* (mental/spiritual) liberation—shedding centuries of internalized untouchable shame and standing upright as free human beings.',
    teachingTakeaway:
      'The 1956 conversion is fundamentally a revolution in consciousness and self-respect (*svābhimāna*), not a transactional bargain.',
    distractorAnalysis: {
      0: {
        trapName: 'Materialist Caricature',
        whyTempting: 'Critics reduced conversion to economic calculation.',
        refutation: 'Ambedkar explicitly rejected "bread-only" reductionism.',
      },
      2: {
        trapName: 'Anti-Civic Inversion',
        whyTempting: 'Purely false.',
        refutation: 'Ambedkar’s famous slogan remained "Educate, Agitate, Organize."',
      },
      3: {
        trapName: 'Utopian Falsehood',
        whyTempting: 'Purely false.',
        refutation: 'No such land transfer occurred.',
      },
    },
  },
];
