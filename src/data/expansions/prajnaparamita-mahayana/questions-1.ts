import type { ExamQuestion } from '../../../types/philosophy.ts';

export const questionsPart1: ExamQuestion[] = [
  {
    id: 'ppm-q-051',
    number: 51,
    tier: 'Basic',
    subfield: 'origins-historiography',
    topic: 'Lokakṣema’s 179 CE Translations',
    sourceAnchor: 'Lokakṣema corpus (T224, T313, T418, T626)',
    stem: 'Why are the Chinese translations completed by the Indo-Scythian (Yuezhi) monk Lokakṣema in Luoyang around 179 CE crucial for dating early Mahāyāna?',
    options: [
        'They prove Mahāyāna originated in China under Han Emperor Ling before spreading westward to India.',
        'They contain the first historical biography of Nāgārjuna written by Kumārajīva.',
        'They confirm that King Aśoka convened a Mahāyāna Fourth Council in Luoyang.',
        'They provide the earliest securely dated external terminus ante quem proving that major Indian Mahāyāna sūtras (like the Aṣṭasāhasrikā and Pratyutpanna Samādhi) were already circulating before the late 2nd century CE.',
      ],
    correctIndex: 3,
    correctExplanation:
      'Because Indian manuscripts rarely survive from the Kuṣāṇa era with exact colophons, Lokakṣema’s firmly dated 179 CE Chinese translations (including the Aṣṭasāhasrikā T224, Pratyutpanna T418, and Akṣobhyavyūha T313) prove these sūtras were already composed and transmitted across Central Asia before 179 CE.',
    teachingTakeaway:
      'Chinese translation colophons serve as indispensable chronological anchors for Indian Buddhist textual history.',
    distractorAnalysis: {
      0: {
        trapName: 'Reverse Diffusion Fallacy',
        whyTempting: 'Early surviving texts are in Chinese rather than extant 2nd-c. Indian palm leaves.',
        refutation: 'Lokakṣema explicitly translated Indic/Gāndhārī-Prakrit originals brought from Northwest India/Central Asia into Chinese.',
      },
      1: {
        trapName: 'Chronological & Authorial Mismatch',
        whyTempting: 'Kumārajīva did translate a biography of Nāgārjuna later.',
        refutation: 'Kumārajīva worked over two centuries after Lokakṣema (c. 401–413 CE).',
      },
      2: {
        trapName: 'Geographic Council Confusion',
        whyTempting: 'Mixes Aśoka and Kuṣāṇa/Han chronology.',
        refutation: 'Aśoka reigned in 3rd-c. BCE Mauryan India and never convened a council in Han China.',
      },
    },
  },
  {
    id: 'ppm-q-052',
    number: 52,
    tier: 'Basic',
    subfield: 'origins-historiography',
    topic: 'Meaning of "Mahāyāna" vs. "Hīnayāna"',
    sourceAnchor: 'Aṣṭasāhasrikā; Saddharmapuṇḍarīka',
    stem: 'In early Indian Mahāyāna sūtras, how did the polemical contrast "Mahāyāna" (Great Vehicle) versus "Hīnayāna" (Inferior/Lesser Vehicle) originally function?',
    options: [
        'As an official legal census distinction separating Sri Lankan Theravāda citizens from Tibetan Buddhists',
        'As an internal evaluative contrast between the universal Bodhisattva aspiration for full Buddhahood and the narrower Śrāvaka aspiration for personal arhatship',
        'As a geographical distinction between northern Himalayan temples and southern coastal ports',
        'As a linguistic contrast between pure Sanskrit poetry and colloquial Prakrit prose',
      ],
    correctIndex: 1,
    correctExplanation:
      'Originally, *Mahāyāna* ("Great Vehicle") and *Hīnayāna* ("Lesser/Deficient Vehicle") denoted rival soteriological horizons—aiming at omniscient Buddhahood for all beings versus seeking personal cessation as an Arhat—often held by monks living under the same roof.',
    teachingTakeaway:
      'Using "Hīnayāna" as a neutral synonym for Theravāda is both historically inaccurate and polemically biased; use "Śrāvakayāna" or "Nikāya Buddhism."',
    distractorAnalysis: {
      0: {
        trapName: 'Modern Geopolitical Projection',
        whyTempting: 'Contemporary Buddhism spans Sri Lanka and Tibet.',
        refutation: 'Tibetan Buddhism began centuries later, and Sri Lankan Theravāda was not the primary Indian interlocutor of early Mahāyāna.',
      },
      2: {
        trapName: 'North-South Geography Reduction',
        whyTempting: 'Textbooks call Mahāyāna "Northern" and Theravāda "Southern."',
        refutation: 'Early Mahāyāna flourished across both northern (Gandhāra) and southern (Āndhra/Nāgārjunakoṇḍa) India.',
      },
      3: {
        trapName: 'Linguistic Binary Error',
        whyTempting: 'Pāli vs. Sanskrit distinction is famous.',
        refutation: 'Sarvāstivādins also used Sanskrit, while early Mahāyāna sūtras themselves began in Prakrit/Gāndhārī and Buddhist Hybrid Sanskrit!',
      },
    },
  },
  {
    id: 'ppm-q-053',
    number: 53,
    tier: 'Intermediate',
    subfield: 'origins-historiography',
    topic: 'Gāndhārī Manuscripts & Northwest Evidence',
    sourceAnchor: 'Bajaur & Schøyen Gāndhārī Prajñāpāramitā fragments',
    stem: 'What major philological discovery from the Northwest Indian/Pakistani borderlands (Gandhāra) revolutionized recent scholarship on the earliest language of Prajñāpāramitā?',
    options: [
      'Complete marble tablets of the Lotus Sūtra carved in Greek hexameter at Taxila',
      'Birch-bark fragments of the Aṣṭasāhasrikā Prajñāpāramitā written in Gāndhārī Prakrit and Kharoṣṭhī script dating to the 1st–2nd century CE',
      'Clay seals proving Sanskrit was banned in Gandhāra until 600 CE',
      'A personal diary by Subhūti detailing the drafting of the Heart Sūtra in Bactria',
    ],
    correctIndex: 1,
    correctExplanation:
      'Radiocarbon-dated 1st–2nd c. CE Kharoṣṭhī/Gāndhārī fragments (such as the Split Collection Aṣṭasāhasrikā fragment) confirm that Prajñāpāramitā circulated very early in Gāndhārī Prakrit in Greater Gandhāra before or alongside Sanskritization.',
    teachingTakeaway:
      'Mahāyāna sūtras were not composed solely in elite Classical Sanskrit; Northwest Prakrit (Gāndhārī) played a pivotal formative role.',
    distractorAnalysis: {
      0: {
        trapName: 'Greco-Buddhist Exaggeration',
        whyTempting: 'Gandhāra famously featured Indo-Greek kings and Hellenistic sculpture.',
        refutation: 'No Greek verse translations of the Lotus Sūtra have ever been found.',
      },
      2: {
        trapName: 'Imagined Language Ban',
        whyTempting: 'Highlights Prakrit prominence overly rigidly.',
        refutation: 'Sanskritization proceeded gradually in Kuṣāṇa/Gupta Gandhāra without any legal ban on Sanskrit.',
      },
      3: {
        trapName: 'Character-as-Author Myth',
        whyTempting: 'Subhūti is the dialogue hero of the Aṣṭa.',
        refutation: 'Subhūti was a contemporary of the historical Buddha centuries before Gandhāran birch-bark manuscripts.',
      },
    },
  },
  {
    id: 'ppm-q-054',
    number: 54,
    tier: 'Intermediate',
    subfield: 'origins-historiography',
    topic: 'Yijing’s Eyewitness Account of Coexistence',
    sourceAnchor: 'Yijing, Nanhai jigui neifa zhuan (7th c. CE)',
    stem: 'What crucial institutional observation does the Chinese pilgrim Yijing make in his 7th-century report on Indian monasteries that confirms early Mahāyāna’s non-schismatic structure?',
    options: [
        'Mahāyāna monks wear blue robes while Hīnayāna monks wear white robes and never eat in the same refectory.',
        'By 680 CE, every single Nikāya Vinaya text in India had been burned by Mahāyāna emperors.',
        'Mahāyāna existed solely in secret underground caves hidden from Nikāya abbots.',
        'Mahāyāna and Hīnayāna monks live together in the very same monasteries, observe the exact same Vinaya code, and differ primarily by worshipping Bodhisattvas and reading Mahāyāna sūtras.',
      ],
    correctIndex: 3,
    correctExplanation:
      'Yijing explicitly writes that both Mahāyāna and Hīnayāna followers adopt the same Vinaya rules, share the five aggregates and Four Noble Truths, and dwell peacefully together in Indian vihāras—distinguished only by Mahāyāna sūtra study and Bodhisattva devotion.',
    teachingTakeaway:
      'Even in the 7th century CE, Indian Buddhism remained unified at the Vinaya level while plural at the sūtra/vocation level.',
    distractorAnalysis: {
      0: {
        trapName: 'Fabricated Robe Segregation',
        whyTempting: 'Different Vinaya schools did occasionally debate minor robe-wearing nuances.',
        refutation: 'Robe-color or fold variations tracked *Nikāya Vinaya lineages* (Mūlasarvāstivāda, Mahāsāṃghika, etc.), not a Mahāyāna/Hīnayāna split.',
      },
      2: {
        trapName: 'Underground Cult Fantasy',
        whyTempting: 'Dramatizes early marginality.',
        refutation: 'By Yijing’s era, Nālandā and Valabhī were massive state-patronized Mahāyāna-inclusive monastic universities.',
      },
      1: {
        trapName: 'Violent Purge Fabrication',
        whyTempting: 'Projects European Wars of Religion onto India.',
        refutation: 'Xuanzang and Yijing both studied traditional Nikāya Vinayas in India without any purge.',
      },
    },
  },
  {
    id: 'ppm-q-055',
    number: 55,
    tier: 'Advanced',
    subfield: 'origins-historiography',
    topic: 'Critiques of Schopen’s Cult of the Book',
    sourceAnchor: 'David Drewes (2007); Gregory Schopen (1975)',
    stem: 'How have scholars like David Drewes nuanced Gregory Schopen’s classic "cult of the book" thesis?',
    options: [
        'Drewes argued that while sūtras loudly praise manuscript veneration, early Mahāyāna communities still operated primarily through oral recitation, preaching, and memorization—and book-cult passages functioned partly as rhetorical self-promotion rather than evidence of isolated book-shrine cults replacing stūpas.',
        'Drewes demonstrated that the cult of the book was actually practiced exclusively by Śaiva Brahmins.',
        'Drewes proved that Mahāyāna sūtras were completely unwritten until 1100 CE.',
        'Drewes revived Hirakawa’s thesis that illiterate lay merchants created Mahāyāna without texts.',
      ],
    correctIndex: 0,
    correctExplanation:
      'While acknowledging the undeniable presence of *pustaka-pūjā* passages, Drewes noted that early Mahāyāna texts repeatedly emphasize oral recitation, hearing, and Dharma-preachers (*dharmabhāṇakas*), cautioning against treating book-praise hyperbole as proof of disconnected relic-hating book sects.',
    teachingTakeaway:
      'Good historiography holds nuance: manuscript veneration was a real ideological innovation *alongside* continuing oral recitation and stūpa piety.',
    distractorAnalysis: {
      2: {
        trapName: 'Extreme Late-Dating Error',
        whyTempting: 'Confuses oral persistence with total illiteracy.',
        refutation: 'Gandhāran birch-bark manuscripts prove written Mahāyāna sūtras existed already in the 1st–2nd c. CE.',
      },
      1: {
        trapName: 'Inter-Religious Misattribution',
        whyTempting: 'Hindu Purāṇas also later developed phalaśruti manuscript-praise.',
        refutation: 'The passages analyzed by Schopen and Drewes are unmistakably Buddhist sūtras (Aṣṭa, Lotus, Diamond).',
      },
      3: {
        trapName: 'Discredited Lay-Illiterate Fallback',
        whyTempting: 'Reverts to old stereotypes.',
        refutation: 'Drewes emphasizes *dharmabhāṇaka* monastic preachers, not illiterate lay stūpa guilds.',
      },
    },
  },
  {
    id: 'ppm-q-056',
    number: 56,
    tier: 'Advanced',
    subfield: 'origins-historiography',
    topic: 'Dharmabhāṇaka (Preachers of the Dharma)',
    sourceAnchor: 'Saddharmapuṇḍarīka Ch. 10; Aṣṭasāhasrikā',
    stem: 'What specialized institutional role—frequently praised and protected with curses against detractors in texts like the Lotus Sūtra Ch. 10 and Aṣṭasāhasrikā—played a central part in disseminating early Mahāyāna?',
    options: [
        'The kṣatriya-senāpati ("monastic army commander")',
        'The cakravartin ("imperial military conqueror")',
        'The dharmabhāṇaka ("Dharma-reciter/preacher")',
        'The brāhmaṇa-purohita ("royal Vedic fire-priest")',
      ],
    correctIndex: 2,
    correctExplanation:
      'The *dharmabhāṇaka* (preacher/reciter of the sūtra) is elevated in Lotus Ch. 10 as an envoy of the Tathāgata deserving divine protection and high reverence—pointing to charismatic preachers/reciters as key social catalysts for spreading Mahāyāna texts.',
    teachingTakeaway:
      'Think of *dharmabhāṇakas* as the mobile evangelists and performers linking written manuscripts with listening assemblies.',
    distractorAnalysis: {
      1: {
        trapName: 'Political Sovereignty Confusion',
        whyTempting: 'Cakravartin is a major Buddhist political concept.',
        refutation: 'Cakravartins are righteous monarchs, not textual preachers.',
      },
      3: {
        trapName: 'Vedic Ritualist Swap',
        whyTempting: 'Sanskrit institutional title.',
        refutation: 'Purohitas conducted Vedic domestic/royal sacrifices, never Mahāyāna sūtra preaching.',
      },
      0: {
        trapName: 'Militarized Monastic Anachronism',
        whyTempting: 'Distorts monastery administration.',
        refutation: 'Monasteries did not spread early Mahāyāna through army commanders.',
      },
    },
  },
  {
    id: 'ppm-q-057',
    number: 57,
    tier: 'Expert',
    subfield: 'origins-historiography',
    topic: 'Mahāsāṃghika–Lokottaravāda Precursors',
    sourceAnchor: 'Mahāvastu Avadāna; Early Sectarianism vs. Mahāyāna',
    stem: 'How did Mahāsāṃghika–Lokottaravāda texts like the Mahāvastu contribute to early Mahāyāna without themselves already being fully Mahāyāna?',
    options: [
      'The Mahāvastu declared that every Śrāvaka is secretly a fraud.',
      'The Mahāvastu contains the first complete Sanskrit text of the Heart Sūtra.',
      'The Mahāvastu taught that all 75 Vaibhāṣika dharmas are intrinsically empty of svabhāva.',
      'The Mahāvastu introduced a supramundane (lokottara) view of the Buddha’s body and an early ten-bhūmi Bodhisattva outline while remaining institutionally within a Nikāya Vinaya lineage.',
    ],
    correctIndex: 3,
    correctExplanation:
      'The Mahāvastu identifies explicitly as belonging to the Vinaya of the Lokottaravāda branch of the Mahāsāṃghikas, yet develops supramundane buddhology (viewing Śākyamuni’s hunger and aging as accommodation to worldly convention) and a ten-bhūmi Bodhisattva schema—serving as an indispensable bridge toward Mahāyāna.',
    teachingTakeaway:
      'Keep clear: Lokottaravāda *buddhology* anticipated Trikāya, and Mahāvastu *bhūmis* anticipated Daśabhūmika, yet it still lacked dharma-nairātmya emptiness and Mahāyāna self-identification.',
    distractorAnalysis: {
      1: {
        trapName: 'Corpus Misplacement',
        whyTempting: 'Connects two famous Sanskrit texts.',
        refutation: 'The Heart Sūtra is centuries later and completely absent from the Mahāvastu.',
      },
      2: {
        trapName: 'Dharma-Emptiness Back-Projection',
        whyTempting: 'Assumes Mahāsāṃghika = Prajñāpāramitā.',
        refutation: 'While later Bahuśrutīya/Prajñaptivāda branches leaned toward nominalism, the Mahāvastu does not propound universal Prajñāpāramitā *dharma-śūnyatā*.',
      },
      0: {
        trapName: 'Sectarian Hostility Fabrication',
        whyTempting: 'Overstates Mahāyāna polemic.',
        refutation: 'The Mahāvastu treats Śrāvaka Arhats with full traditional respect as part of its Vinaya corpus.',
      },
    },
  },
  {
    id: 'ppm-q-058',
    number: 58,
    tier: 'Basic',
    subfield: 'prajnaparamita-core',
    topic: 'Ratnaguṇasaṃcayagāthā & Aṣṭasāhasrikā',
    sourceAnchor: 'Ratnaguṇasaṃcayagāthā; Aṣṭasāhasrikā Prajñāpāramitā',
    stem: 'What is the widely held scholarly view regarding the relationship between the Ratnaguṇasaṃcayagāthā ("Verses on the Accumulation of Precious Qualities") and the Aṣṭasāhasrikā Prajñāpāramitā?',
    options: [
        'The Ratnaguṇasaṃcayagāthā was composed in 19th-century Japan as a commentary on the Lotus Sūtra.',
        'The Ratnaguṇasaṃcayagāthā is a verse summary whose earliest chapters (especially Chs. 1–2) likely preserve some of the oldest surviving Prajñāpāramitā strata alongside early prose Aṣṭasāhasrikā.',
        'The Aṣṭasāhasrikā is a verse translation of the Heart Sūtra made in Tibet.',
        'Both texts reject the concept of emptiness in favor of Sarvāstivāda eternal existence across three times.',
      ],
    correctIndex: 1,
    correctExplanation:
      'Edward Conze and subsequent philologists showed that the Hybrid Sanskrit verses of *Ratnaguṇasaṃcayagāthā* (esp. Chs. 1–2) closely parallel the prose *Aṣṭasāhasrikā* and preserve archaic linguistic features from the earliest phase of Prajñāpāramitā composition.',
    teachingTakeaway:
      'Whenever tracing the oldest bedrock of Prajñāpāramitā philosophy, always look first to *Ratnaguṇasaṃcayagāthā* and *Aṣṭasāhasrikā*—NOT the much later Heart Sūtra.',
    distractorAnalysis: {
      0: {
        trapName: 'Absurd Modern Dating',
        whyTempting: 'Tests basic textual chronology.',
        refutation: 'It is an ancient Indian Buddhist Hybrid Sanskrit text transmitted in Sanskrit, Tibetan, and Chinese.',
      },
      2: {
        trapName: 'Genre & Scale Inversion',
        whyTempting: 'Scrambles text titles.',
        refutation: 'Aṣṭasāhasrikā is an 8,000-line Indian prose sūtra, centuries older than the 1-page Heart Sūtra.',
      },
      3: {
        trapName: 'Doctrinal Polarity Swap',
        whyTempting: 'Substitutes rival school thesis.',
        refutation: 'Both texts directly attack Sarvāstivāda dharma-essentialism.',
      },
    },
  },
  {
    id: 'ppm-q-059',
    number: 59,
    tier: 'Basic',
    subfield: 'prajnaparamita-core',
    topic: 'Meaning of "Pāramitā"',
    sourceAnchor: 'Sanskrit & Buddhist Hybrid Sanskrit Etymology; Aṣṭasāhasrikā',
    stem: 'What are the two complementary classical etymologies of the Sanskrit term "pāramitā" (as in Prajñāpāramitā)?',
    options: [
        '"Written on palm leaves" (pattra + mita) and "chanted at dawn"',
        '"Strictly forbidden" (para + mita) and "limited measure" (parimita)',
        '"Gone to the far shore" (pāram + itā) and "supreme/highest perfection" (parama + itā)',
        '"Royal tax" (pāra + kara) and "monastic boundary" (sīmā)',
      ],
    correctIndex: 2,
    correctExplanation:
      'Buddhist tradition playfully combines *pāram-itā* ("gone to the beyond/other shore" of nirvāṇa/wisdom, reflected in Tibetan *pha rol tu phyin pa*) with *parama-itā* ("utmost perfection"), highlighting both transcendent crossing and excellence of practice.',
    teachingTakeaway:
      'Notice how the Heart Sūtra mantra *gate gate pāragate* explicitly echoes the "gone to the far shore" etymology of *pāramitā*!',
    distractorAnalysis: {
      1: {
        trapName: 'False Negative Prefix',
        whyTempting: 'Sounds phonetically plausible (*parimita* = measured/limited).',
        refutation: 'Pāramitā is literally *boundless/beyond limit*, the opposite of *parimita*.',
      },
      0: {
        trapName: 'Material Culture Confusion',
        whyTempting: 'Connects to birch-bark/palm-leaf manuscripts.',
        refutation: 'Pattra means leaf, unrelated to *pāra* (far shore) or *parama* (supreme).',
      },
      3: {
        trapName: 'Institutional Legal Swap',
        whyTempting: 'Uses real Vinaya word *sīmā*.',
        refutation: 'Wholly unrelated etymology.',
      },
    },
  },
  {
    id: 'ppm-q-060',
    number: 60,
    tier: 'Intermediate',
    subfield: 'prajnaparamita-core',
    topic: 'Why Fearlessness Before Emptiness Matters',
    sourceAnchor: 'Aṣṭasāhasrikā Ch. 1; Ratnaguṇasaṃcayagāthā Ch. 1',
    stem: 'In Chapter 1 of the Aṣṭasāhasrikā Prajñāpāramitā, what diagnostic sign identifies an irreversible or well-grounded Bodhisattva when hearing that all dharmas and even the Bodhisattva cannot be found?',
    options: [
        'They experience no panic, depression, or recoil (anuttrāsa / asantrāsa) upon hearing the radical teaching of emptiness.',
        'They immediately break their monastic vows to celebrate non-duality.',
        'They fall unconscious for seven days and wake up speaking Pali.',
        'They challenge Subhūti to a formal Nyāya syllogism contest to disprove emptiness.',
      ],
    correctIndex: 0,
    correctExplanation:
      'The Buddha repeatedly asks Śāriputra and Subhūti how a Bodhisattva responds upon hearing that "Bodhisattva" and "Prajñāpāramitā" cannot be apprehended; the authentic Bodhisattva neither despairs nor trembles (*na uttrasyati na santrasyati na saṃtrāsam āpadyate*), because they do not cling to spiritual self-image.',
    teachingTakeaway:
      'Existential terror before emptiness exposes hidden clinging to an enduring self or spiritual trophy; fearlessness signals genuine readiness.',
    distractorAnalysis: {
      1: {
        trapName: 'Antinomian License Error',
        whyTempting: 'Confuses fearlessness with recklessness.',
        refutation: 'Aṣṭasāhasrikā pairs fearlessness with deep ethical discipline and non-abiding effort.',
      },
      2: {
        trapName: 'Trance-Spectacle Fabrication',
        whyTempting: 'Dramatic physiological trope.',
        refutation: 'The text stresses lucid, unshaken composure, never fainting spells.',
      },
      3: {
        trapName: 'Scholastic Debater Projection',
        whyTempting: 'Nyāya debate rules dominate later centuries.',
        refutation: 'Disputation out of pride is precisely what non-abiding wisdom abandons.',
      },
    },
  },
  {
    id: 'ppm-q-061',
    number: 61,
    tier: 'Intermediate',
    subfield: 'prajnaparamita-core',
    topic: 'Four Notions Rejected in Diamond Sūtra',
    sourceAnchor: 'Vajracchedikā Prajñāpāramitā §§3, 6, 14, 17, 25',
    stem: 'Which four overlapping conceptual reifications of personhood are systematically negated throughout the Diamond Sūtra?',
    options: [
      'Ātma-saṃjñā (self), sattva-saṃjñā (being), jīva-saṃjñā (life-principle), and pudgala-saṃjñā (person)',
      'Earth, water, fire, and wind',
      'Greed, hatred, delusion, and jealousy',
      'Form, sound, smell, and taste',
    ],
    correctIndex: 0,
    correctExplanation:
      'Throughout the Diamond Sūtra (§§3, 6, 14, 17, 25), the fourfold formula *ātman, sattva, jīva, pudgala* covers all Indian ways of reifying an enduring personal subject—and the text goes on to negate even *dharma-saṃjñā* and *adharma-saṃjñā* (§6).',
    teachingTakeaway:
      'Notice the two-tier sweep in §6: first eliminate the four personal-subject notions (ātman, sattva, jīva, pudgala), then eliminate notions of *dharma* and *non-dharma*!',
    distractorAnalysis: {
      1: {
        trapName: 'Mahābhūta Elements Swap',
        whyTempting: 'Famous Buddhist fourfold list.',
        refutation: 'Those are the four great material elements, not the Diamond Sūtra’s personhood quartet.',
      },
      2: {
        trapName: 'Kleśa List Swap',
        whyTempting: 'Emotional afflictions.',
        refutation: 'Standard poisons are three (greed, hatred, delusion), not the four saṃjñās.',
      },
      3: {
        trapName: 'Sense-Objects Swap',
        whyTempting: 'Classical sensory items.',
        refutation: 'Vajracchedikā §4 warns against abiding in form, sound, smell, taste, touch, and dharmas (all six)—a different list from the four person-notions.',
      },
    },
  },
  {
    id: 'ppm-q-062',
    number: 62,
    tier: 'Advanced',
    subfield: 'prajnaparamita-core',
    topic: 'Vajracchedikā §6: Neither Dharma Nor Adharma',
    sourceAnchor: 'Vajracchedikā Prajñāpāramitā §6',
    stem: 'In Vajracchedikā §6, after warning against clinging to notions of "dharma" (doctrine/phenomenon), why does the Buddha immediately warn against clinging to "non-dharma" (adharma), citing the Parable of the Raft?',
    options: [
        'Because the Buddha wanted followers to build physical rafts across the Ganges instead of meditating.',
        'Because "adharma" refers strictly to breaking traffic laws in Śrāvastī.',
        'Because once the raft has ferried you across the flood, neither clinging to the raft (reifying dharmas) nor throwing away the raft before crossing (nihilistic rejection of practice) works—even genuine Dharma must eventually be relinquished rather than idolized.',
        'Because he wished to prove that Sarvāstivāda Abhidharma should be memorized permanently without questioning.',
      ],
    correctIndex: 2,
    correctExplanation:
      'Echoing the Alagaddūpama Sutta (MN 22) raft simile, Vajracchedikā §6 argues: "If even true Dharmas must be let go of (prahātavyāḥ), how much more non-dharmas!" Neither dogmatic clinging to doctrine nor cynical rejection of discipline survives.',
    teachingTakeaway:
      'Look at how the Diamond Sūtra deliberately invokes the *Nikāya Parable of the Raft*—proving continuity with early Buddhism while radicalizing it against dharma-essentialism.',
    distractorAnalysis: {
      0: {
        trapName: 'Literal Waterway Misreading',
        whyTempting: 'Takes "raft" literally.',
        refutation: 'The raft (*kolopama*) is explicitly identified as a simile for the *Dharmaparyāya* (Dharma-teaching).',
      },
      1: {
        trapName: 'Trivializing Wordplay',
        whyTempting: 'None—pure distractor.',
        refutation: '*Adharma* here denotes non-dharmas / absence of dharmas or false teachings.',
      },
      3: {
        trapName: 'Inverted Polemical Target',
        whyTempting: 'Mentions Sarvāstivāda.',
        refutation: 'The Diamond Sūtra dissolves attachment to *dharma-saṃjñā* rather than enshrining Abhidharma permanence.',
      },
    },
  },
  {
    id: 'ppm-q-063',
    number: 63,
    tier: 'Advanced',
    subfield: 'prajnaparamita-core',
    topic: 'Past, Present, and Future Mind Unfindable',
    sourceAnchor: 'Vajracchedikā Prajñāpāramitā §18',
    stem: 'What celebrated epistemological diagnosis appears in Vajracchedikā §18 concerning the three temporal phases of consciousness ("past mind, present mind, future mind")?',
    options: [
        'Only present mind possesses permanent svabhāva, whereas past and future minds are illusions.',
        'Past mind is unapprehendable, future mind is unapprehendable, and present mind is unapprehendable (cittaṃ nopalabhyate).',
        'Past mind exists forever in a cosmic archive, while future mind waits inside a golden vessel.',
        'All three minds exist simultaneously as Sarvāstivāda dravya-substances.',
      ],
    correctIndex: 1,
    correctExplanation:
      'Vajracchedikā §18 declares *atītaṃ cittaṃ nopalabhyate, anāgataṃ cittaṃ nopalabhyate, pratyutpannaṃ cittaṃ nopalabhyate*—directly challenging both Sarvāstivāda tri-temporal realism and any attempt to freeze the present instant as an immutable substantial mind.',
    teachingTakeaway:
      'Later immortalized in Chan via Deshan’s rice-cake encounter ("Which mind will you refresh with these cakes?"), §18 strikes at the root of temporal reification.',
    distractorAnalysis: {
      2: {
        trapName: 'Substantial Archive Fabrication',
        whyTempting: 'Echoes eternalist memory metaphors.',
        refutation: 'The text flatly denies any apprehendable past or future mind.',
      },
      0: {
        trapName: 'Presentist Realism Fallback',
        whyTempting: 'Matches Sautrāntika present-moment realism.',
        refutation: 'Even the *present* mind (*pratyutpannaṃ cittam*) is declared unapprehendable here!',
      },
      3: {
        trapName: 'Sarvāstivāda Orthodoxy Swap',
        whyTempting: 'Uses genuine rival thesis (*sarvam asti*).',
        refutation: 'Diamond Sūtra §18 is the exact anti-essentialist counter-thesis to Sarvāstivāda tri-temporal substance.',
      },
    },
  },
  {
    id: 'ppm-q-064',
    number: 64,
    tier: 'Expert',
    subfield: 'prajnaparamita-core',
    topic: 'Naturally Luminous Mind in Aṣṭasāhasrikā',
    sourceAnchor: 'Aṣṭasāhasrikā Ch. 1 (prakṛtiś cittasya prabhāsvarā)',
    stem: 'When Chapter 1 of the Aṣṭasāhasrikā states "the mind is no-mind, for the nature of mind is luminous" (tac cittam acittaṃ prakṛtiś cittasya prabhāsvarā), how does the sūtra itself guard against reading "luminous mind" as an eternal Ātman?',
    options: [
        'It restricts "luminous mind" to waking dreamless sleep.',
        'It states that luminous mind is actually an eternal personal creator god named Brahmā.',
        'It explains that only physical gold atoms emit cognitive light.',
        'It immediately defines that "no-mind" (acitta) as devoid of intrinsic existence, neither existing nor non-existing as a reified entity, and inseparable from emptiness.',
      ],
    correctIndex: 3,
    correctExplanation:
      'Subhūti and Śāriputra clarify at once that "no-mind" means the mind has no substantial essence to apprehend (*acittatā*), and its natural luminosity (*prabhāsvaratā*) signifies its natural purity from intrinsic defilements precisely because all dharmas are empty.',
    teachingTakeaway:
      'Watch how the exact same phrase (*prakṛtiprabhāsvara-citta*) flows from early Nikāyas (AN 1.49) through Aṣṭasāhasrikā into later Tathāgatagarbha literature—while Prajñāpāramitā keeps it strictly non-substantial via *acitta*!',
    distractorAnalysis: {
      1: {
        trapName: 'Brahmanical Interpolation',
        whyTempting: 'Luminous consciousness resembles Upaniṣadic *svayaṃprakāśa* Ātman.',
        refutation: 'Calling mind *acitta* ("no-mind") systematically blocks identifying it with a substantial Self.',
      },
      2: {
        trapName: 'Physicalist Literalism',
        whyTempting: 'Takes "luminous" as literal photons.',
        refutation: '*Prabhāsvara* is an epistemic/moral metaphor for non-defilement and clarity.',
      },
      0: {
        trapName: 'Māṇḍūkya Upaniṣad Confusion',
        whyTempting: 'Dreamless sleep (*suṣupti*) plays a major role in Vedānta.',
        refutation: 'Aṣṭasāhasrikā speaks of the nature of *all* mind-moments in waking insight, not *suṣupti*.',
      },
    },
  },
  {
    id: 'ppm-q-065',
    number: 65,
    tier: 'Expert',
    subfield: 'prajnaparamita-core',
    topic: 'Shorter vs. Longer Heart Sūtra Recensions',
    sourceAnchor: 'Prajñāpāramitāhṛdaya (Short vs. Long Sanskrit/Tibetan recensions)',
    stem: 'What structural feature distinguishes the Longer Recension of the Heart Sūtra (standard in Tibetan and Nepalese traditions) from the Shorter Recension (famous in East Asian liturgy via Xuanzang)?',
    options: [
      'The Shorter Recension contains 8,000 verses while the Longer contains 100,000.',
      'The Longer Recension omits the mantra *gate gate pāragate* entirely.',
      'The Longer Recension includes a traditional sūtra frame—opening with "Thus have I heard" at Vulture Peak with the Buddha entering *gambhīrāvasaṃbodha* samādhi and concluding with the Buddha praising Avalokiteśvara’s speech—whereas the Shorter Recension begins and ends directly with Avalokiteśvara’s discourse.',
      'The Longer Recension replaces Avalokiteśvara with Devadatta as the speaker.',
    ],
    correctIndex: 2,
    correctExplanation:
      'The Shorter Heart Sūtra (~260 Chinese characters in Xuanzang’s version) jumps straight into "Avalokiteśvara Bodhisattva, practicing deep Prajñāpāramitā..." without a *nidāna* opening or *anumodanā* closing, whereas the Longer Recension adds the standard Vulture Peak setting, the Buddha’s deep samādhi, and his closing endorsement "Sādhu, sādhu!"',
    teachingTakeaway:
      'Knowing the difference between the Shorter (East Asian) and Longer (Tibetan/Sanskrit) Heart Sūtra recensions is a classic hallmark of canonical literacy.',
    distractorAnalysis: {
      1: {
        trapName: 'Mantra Deletion Error',
        whyTempting: 'Assumes short/long differ doctrinally.',
        refutation: 'Both recensions share the exact same central core and concluding mantra.',
      },
      0: {
        trapName: 'Scale Confusion with Aṣṭa/Śatasāhasrikā',
        whyTempting: 'Prajñāpāramitā texts famously scale up to 8k, 25k, and 100k lines.',
        refutation: 'Even the "Longer" Heart Sūtra is only roughly two pages long!',
      },
      3: {
        trapName: 'Speaker Substitution Error',
        whyTempting: 'Swaps dramatic characters.',
        refutation: 'Avalokiteśvara speaks to Śāriputra in both recensions.',
      },
    },
  },
  {
    id: 'ppm-q-066',
    number: 66,
    tier: 'Basic',
    subfield: 'bodhicitta-paramitas',
    topic: 'Bodhicitta vs. Ordinary Pity',
    sourceAnchor: 'Aṣṭasāhasrikā Ch. 1; Bodhisattvayāna basics',
    stem: 'What distinguishes Mahāyāna *bodhicitta* from ordinary emotional sympathy or charitable goodwill?',
    options: [
        'Bodhicitta combines universal compassion for all beings with the specific resolve to attain supreme complete Buddhahood (anuttarā samyaksaṃbodhi) as the indispensable means to liberate them.',
        'Bodhicitta requires avoiding personal interaction with suffering people in order to remain calm.',
        'Bodhicitta aims exclusively at securing a pleasant human or heavenly rebirth for one’s family.',
        'Bodhicitta rejects wisdom and relies solely on sentimental tears.',
      ],
    correctIndex: 0,
    correctExplanation:
      'Ordinary pity feels sorrow at another’s pain without knowing how to uproot saṃsāra; *bodhicitta* pairs boundless compassion (*mahākaruṇā*) with the wisdom-oriented aspiration to become a Buddha capable of guiding all beings out of ignorance.',
    teachingTakeaway:
      'Two poles define bodhicitta: *for all beings* (compassion) + *supreme Buddhahood* (wisdom/capacity). Drop either pole and it is no longer bodhicitta.',
    distractorAnalysis: {
      1: {
        trapName: 'Cold Detachment Fallacy',
        whyTempting: 'Confuses equanimity (*upekṣā*) with aloofness.',
        refutation: 'Bodhisattvas actively enter every realm of suffering out of *karuṇā*.',
      },
      2: {
        trapName: 'Parochial Merit-Seeking',
        whyTempting: 'Common lay aspiration in ancient India.',
        refutation: 'Seeking personal/familial fortune is mundane aspiration (*laukika*), not universal *bodhicitta*.',
      },
      3: {
        trapName: 'Anti-Wisdom Sentimentalism',
        whyTempting: 'Reduces "citta" to emotion.',
        refutation: '*Bodhi-citta* literally means "awakening-mind," inseparable from Prajñāpāramitā.',
      },
    },
  },
  {
    id: 'ppm-q-067',
    number: 67,
    tier: 'Basic',
    subfield: 'bodhicitta-paramitas',
    topic: 'The Four Additional Pāramitās (Making Ten)',
    sourceAnchor: 'Daśabhūmika Sūtra (Bhūmis 7–10)',
    stem: 'When the Daśabhūmika Sūtra expands the classical six pāramitās into ten to align one-to-one with the ten bhūmis, which four perfections are added at stages 7 through 10?',
    options: [
        'Singing, painting, architecture, and astronomy',
        'Faith (śraddhā), renunciation (naiṣkramya), truthfulness (satya), and equanimity (upekṣā)',
        'Fasting, silence, pilgrimage, and relic-building',
        'Skillful means (upāya-kauśalya), vow (praṇidhāna), power (bala), and transcendent knowledge (jñāna)',
      ],
    correctIndex: 3,
    correctExplanation:
      'In the Daśabhūmika, stages 1–6 emphasize *dāna, śīla, kṣānti, vīrya, dhyāna, prajñā*, while stages 7–10 unfold post-emptiness capacities: *upāya-kauśalya* (7th), *praṇidhāna* (8th), *bala* (9th), and *jñāna* (10th)—showing how wisdom expands into omniscient compassionate execution.',
    teachingTakeaway:
      'Notice the symmetry: *prajñā* finishes the first six (at the 6th bhūmi), and the final four elaborate how wisdom operates actively across the cosmos.',
    distractorAnalysis: {
      1: {
        trapName: 'Theravāda Ten Pāramīs Blend',
        whyTempting: 'Uses genuine Buddhist virtues from the Pāli ten-pāramī list.',
        refutation: 'Renunciation, truthfulness, and equanimity belong to the Theravāda Cariyāpiṭaka list, not the Daśabhūmika’s 7–10.',
      },
      0: {
        trapName: 'Secular Arts Substitution',
        whyTempting: 'Indian treatises list vidyāsthānas (secular sciences).',
        refutation: 'While later Bodhisattvas study the five sciences, they are not the 7th–10th pāramitās.',
      },
      2: {
        trapName: 'External Ritual Reduction',
        whyTempting: 'Describes popular religious acts.',
        refutation: 'Not the structural Daśabhūmika list.',
      },
    },
  },
  {
    id: 'ppm-q-068',
    number: 68,
    tier: 'Intermediate',
    subfield: 'bodhicitta-paramitas',
    topic: 'Six-Bhūmi vs. Ten-Bhūmi & Pramuditā',
    sourceAnchor: 'Daśabhūmika Sūtra, Ch. 1 (Pramuditā)',
    stem: 'Why is the very first Bodhisattva bhūmi in the Daśabhūmika Sūtra named *Pramuditā* ("The Joyous")?',
    options: [
        'Because the first stage permits relaxing all moral discipline.',
        'Because the Bodhisattva attains direct, non-conceptual realization of emptiness/suchness alongside boundless joy at finally crossing from ordinary worldling status into the noble family of Buddhas and seeing the infinite benefit to sentient beings.',
        'Because the Bodhisattva receives a royal crown from the local king.',
        'Because at the first stage all physical illness and fatigue disappear forever.',
      ],
    correctIndex: 1,
    correctExplanation:
      'Entering *Pramuditā* marks the path of seeing (*darśanamārga*) in Mahāyāna: direct insight into dharma-emptiness frees the Bodhisattva from the five fears (livelihood, ill-repute, death, lower rebirth, assemblies) and floods them with joy at serving all beings.',
    teachingTakeaway:
      'Pramuditā connects insight directly to psychological liberation from the five primal existential fears.',
    distractorAnalysis: {
      3: {
        trapName: 'Physical Immortality Myth',
        whyTempting: 'Overstates joy as bodily invulnerability.',
        refutation: 'Bodhisattvas on early bhūmis still undergo physical birth, service, and bodily vulnerability.',
      },
      2: {
        trapName: 'Secular Coronation Literalism',
        whyTempting: 'The 10th bhūmi does use royal *abhiṣeka* consecration imagery!',
        refutation: 'Even at the 10th bhūmi, *abhiṣeka* is light-ray consecration by Buddhas, not earthly coronation.',
      },
      0: {
        trapName: 'Moral Relaxation Trap',
        whyTempting: 'Equates joy with ease.',
        refutation: 'Immediately after Pramuditā (1st, dāna), the 2nd bhūmi (*Vimalā*, "Stainless") specializes in immaculate *śīla* (moral discipline)!',
      },
    },
  },
  {
    id: 'ppm-q-069',
    number: 69,
    tier: 'Intermediate',
    subfield: 'bodhicitta-paramitas',
    topic: 'Dāna Without Merit-Hoarding',
    sourceAnchor: 'Vajracchedikā §4, §11; Aṣṭasāhasrikā Ch. 6 (Pariṇāmanā)',
    stem: 'In early Mahāyāna sūtras, what happens to the merit (*puṇya*) generated by practicing the pāramitās so that it does not simply buy a comfortable heavenly rebirth in saṃsāra?',
    options: [
      'The merit is ceremonially burned in a fire sacrifice so nobody can use it.',
      'Through *pariṇāmanā* (dedication/transfer of merit) paired with emptiness-insight, the Bodhisattva dedicates all merit to universal supreme awakening for all beings rather than personal reward.',
      'The Bodhisattva transfers all merit strictly to his biological ancestors.',
      'Merit automatically evaporates if the Bodhisattva smiles while giving.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Aṣṭasāhasrikā Ch. 6 explains *pariṇāmanā* ("bending/redirecting" merit): ordinary merit ripens inside saṃsāra and runs out, whereas dedicating merit toward *anuttarā samyaksaṃbodhi* for all beings—while knowing giver, merit, and awakening are empty—makes it inexhaustible.',
    teachingTakeaway:
      'Think of *pariṇāmanā* as aiming an arrow toward awakening instead of spending coins inside the saṃsāric arcade.',
    distractorAnalysis: {
      0: {
        trapName: 'Vedic Homa Confusion',
        whyTempting: 'Fire sacrifice destroys offerings physically.',
        refutation: 'Mahāyāna preserves and magnifies merit by dedicating it universally, never destroying it.',
      },
      2: {
        trapName: 'Ancestral Śrāddha Narrowing',
        whyTempting: 'Merit-transfer to deceased relatives is indeed common in Buddhist practice.',
        refutation: 'Bodhisattva *pariṇāmanā* explicitly expands dedication to *all sentient beings* and complete Buddhahood.',
      },
      3: {
        trapName: 'Grim Ascetic Stereotype',
        whyTempting: 'Confuses sincerity with gloom.',
        refutation: 'Rejoicing in merit (*anumodanā*) is itself celebrated throughout Aṣṭasāhasrikā Ch. 6!',
      },
    },
  },
  {
    id: 'ppm-q-070',
    number: 70,
    tier: 'Advanced',
    subfield: 'bodhicitta-paramitas',
    topic: 'Anumodanā (Sympathetic Rejoicing) & Bodhisattva Multiplication',
    sourceAnchor: 'Aṣṭasāhasrikā Prajñāpāramitā Ch. 6',
    stem: 'Why does Chapter 6 of the Aṣṭasāhasrikā dedicate so much philosophical weight to *anumodanā* (rejoicing in the wholesome deeds of all Buddhas, Bodhisattvas, and Śrāvakas)?',
    options: [
        'Because praising rival monks loudly causes them to give away their robes.',
        'Because only gods in Brahmā’s heaven are permitted to practice *dāna*.',
        'Because *anumodanā* replaces the need for personal ethics or meditation entirely.',
        'Rejoicing frees the practitioner from envy and ego-ownership of virtue, allowing one’s heart to participate in boundless goodness across the cosmos and dedicate that shared joy to universal awakening.',
      ],
    correctIndex: 3,
    correctExplanation:
      'In Ch. 6, Śākyamuni argues that someone who deeply rejoices in the merit of all Buddhas and beings—dedicating it without clinging to *svabhāva*—generates far more merit than someone who selfishly guards small private virtues.',
    teachingTakeaway:
      'Anumodanā is the Mahāyāna antidote to spiritual competitiveness ("my merit vs. your merit").',
    distractorAnalysis: {
      0: {
        trapName: 'Cynical Manipulation Claim',
        whyTempting: 'Reduces praise to flattery.',
        refutation: 'Anumodanā must be sincere, non-envious inner rejoicing.',
      },
      2: {
        trapName: 'Effortless Shortcut Fallacy',
        whyTempting: 'Hearing "rejoicing produces immense merit" tempts laziness.',
        refutation: 'Ch. 6 integrates *anumodanā* with active pāramitā practice and emptiness-wisdom.',
      },
      1: {
        trapName: 'Cosmological Restriction',
        whyTempting: 'Random heavenly restriction.',
        refutation: 'Human and lay practitioners are central subjects of Ch. 6.',
      },
    },
  },
  {
    id: 'ppm-q-071',
    number: 71,
    tier: 'Expert',
    subfield: 'bodhicitta-paramitas',
    topic: 'Sābhoga vs. Anābhoga at the 8th Bhūmi',
    sourceAnchor: 'Daśabhūmika Sūtra (7th Dūraṃgamā vs. 8th Acalā)',
    stem: 'Why must the Bodhisattva crossing from the 7th bhūmi (Dūraṃgamā) into the 8th bhūmi (Acalā) be awakened from peaceful absorption by all the Buddhas of the ten directions?',
    options: [
        'Entering deep effortless absorption into non-arising (anutpattika-dharma-kṣānti) could resemble permanent quietistic extinction unless the Buddhas remind the Bodhisattva of their original vows, propelling effortless cosmic manifestation (anābhoga) for beings.',
        'Because the Bodhisattva forgot the Sanskrit alphabet at the 7th stage and needs remedial tutoring.',
        'Because at the 8th stage the Bodhisattva violates the Vinaya by falling asleep during meditation.',
        'Because Buddhas forbid anyone from entering the 9th stage without paying an offering fee.',
      ],
    correctIndex: 0,
    correctExplanation:
      'At the threshold of the 8th bhūmi, the Bodhisattva’s mastery of non-arising is so total that, without the Buddhas’ rousing (*codanā*), they might abide in serene peace equivalent to Śrāvaka cessation; reminded of their *pūrva-praṇidhāna* (prior vows), they enter effortless, tireless activity across infinite bodies.',
    teachingTakeaway:
      'One of the subtlest psychological moments in Mahāyāna path theory: even near-perfected emptiness needs vow-memory to pivot into cosmic compassion!',
    distractorAnalysis: {
      1: {
        trapName: 'Trivial Academic Lapse',
        whyTempting: 'None.',
        refutation: 'The 9th bhūmi (*Sādhumatī*) actually unfolds total analytical eloquence (*pratisaṃvid*), not remedial literacy.',
      },
      2: {
        trapName: 'Sloth-and-Torpor Confusion',
        whyTempting: 'Mistakes profound samādhi for falling asleep.',
        refutation: 'The absorption is supreme *nirodha*-like stillness of non-arising, not physical drowsiness.',
      },
      3: {
        trapName: 'Transactional Gatekeeping',
        whyTempting: 'Projects mundane fees onto cosmic stages.',
        refutation: 'The Buddhas intervene purely out of compassion for sentient beings who need the Bodhisattva’s active presence.',
      },
    },
  },
  {
    id: 'ppm-q-072',
    number: 72,
    tier: 'Basic',
    subfield: 'lotus-ekayana-upaya',
    topic: 'Parable of the Prodigal Son',
    sourceAnchor: 'Saddharmapuṇḍarīka Sūtra, Ch. 4 (Adhimukti)',
    stem: 'In Chapter 4 of the Lotus Sūtra, why does the wealthy father hire his long-lost, terrified son to shovel manure for twenty years before finally revealing his true inheritance?',
    options: [
        'Because only manual sanitation work qualifies someone for Pure Land rebirth.',
        'Because the father enjoys humiliating poor laborers before firing them.',
        'Because sudden disclosure of immense royal wealth would overwhelm the son’s conditioned inferiority complex; gradual humble tasks slowly rebuild his confidence to claim his Buddha-inheritance (Ekayāna).',
        'Because the son committed murder and was serving a legal prison sentence.',
      ],
    correctIndex: 2,
    correctExplanation:
      'Narrated by Subhūti, Mahākāśyapa, Kātyāyana, and Maudgalyāyana to express their awakening in Ch. 4, the parable illustrates how Śrāvaka disciples—terrified of the vast Bodhisattva vocation—were gently trained on "wages" of arhatship until ready to realize they are heirs of the Buddha.',
    teachingTakeaway:
      'Notice the self-diagnosis: *the four great Arhats themselves* invent the Prodigal Son story to confess how they mistook "cleaning the stable" (personal nirvāṇa) for their ultimate ceiling!',
    distractorAnalysis: {
      1: {
        trapName: 'Cruel Employer Misreading',
        whyTempting: 'Twenty years of shoveling manure sounds harsh.',
        refutation: 'The father first tries summoning him in royal robes, and the son faints in panic—forcing gradual gentle mentorship.',
      },
      3: {
        trapName: 'Criminal Punitive Projection',
        whyTempting: 'Explains menial labor as punishment.',
        refutation: 'The son’s obstacle is poverty-conditioned self-doubt (*hīnadhimukti*), not legal guilt.',
      },
      0: {
        trapName: 'Literal Vocational Rule',
        whyTempting: 'Misses allegorical structure.',
        refutation: 'Shoveling manure symbolizes removing emotional defilements via Śrāvaka training.',
      },
    },
  },
  {
    id: 'ppm-q-073',
    number: 73,
    tier: 'Basic',
    subfield: 'lotus-ekayana-upaya',
    topic: 'Parable of the Medicinal Herbs',
    sourceAnchor: 'Saddharmapuṇḍarīka Sūtra, Ch. 5 (Oṣadhī)',
    stem: 'What does the Parable of the Medicinal Herbs (Chapter 5 of the Lotus Sūtra) teach about the relationship between the Buddha’s single Dharma and the differing attainments of listeners?',
    options: [
      'Only large trees deserve rain while small grass must wait for another cosmic aeon.',
      'Just as rain kills fragile seedlings while nourishing oaks, the Dharma destroys beginners.',
      'The Buddha intentionally brews different secret poisons for Śrāvakas and Bodhisattvas.',
      'Just as a single uniform monsoon cloud rains the same water onto small herbs, medium shrubs, and great trees—each absorbing according to its size and capacity—the Buddha teaches one uniform Dharma (Ekayāna) that manifests differently across diverse listeners.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Chapter 5 balances Chapter 3’s Burning House: whereas Ch. 3 emphasized *varied* provisional promises, Ch. 5 emphasizes the *impartiality and unity* of the Dharma-rain—diverse outcomes (humans, gods, Śrāvakas, Bodhisattvas) arise from listeners’ differing capacities rather than stinginess in the Buddha.',
    teachingTakeaway:
      'Keep Ch. 3 and Ch. 5 paired: Ch. 3 shows *active pedagogical tailoring* (3 carts), while Ch. 5 shows *impartial single-taste Dharma* (1 rain, varied plants).',
    distractorAnalysis: {
      1: {
        trapName: 'Destructive Rain Distortion',
        whyTempting: 'Inverts life-giving rain.',
        refutation: 'Every single plant—small, medium, or great—thrives, blossoms, and bears fruit according to its nature.',
      },
      2: {
        trapName: 'Deceptive Poison Fabrication',
        whyTempting: 'Plays on "medicinal herbs."',
        refutation: 'The rain is pure nourishment without partiality.',
      },
      0: {
        trapName: 'Elitist Exclusion Error',
        whyTempting: 'Confuses hierarchy of sizes with exclusion.',
        refutation: 'The cloud specifically showers equally on *all* plants regardless of stature.',
      },
    },
  },
  {
    id: 'ppm-q-074',
    number: 74,
    tier: 'Intermediate',
    subfield: 'lotus-ekayana-upaya',
    topic: 'The Five Thousand Arrogant Monks Walking Out',
    sourceAnchor: 'Saddharmapuṇḍarīka Sūtra, Ch. 2 (Upāyakauśalya)',
    stem: 'In Chapter 2 of the Lotus Sūtra, why does Śākyamuni allow five thousand proud monks, nuns, and lay followers to get up and walk out just before revealing Ekayāna—calling their departure "good"?',
    options: [
        'Because the Vulture Peak amphitheater lacked physical seating capacity.',
        'Because they clung complacently to having "attained what was not yet attained" (mistaking partial attainment for ultimate perfection), and forcing Ekayāna upon unready, arrogant listeners would provoke slander and deeper harm.',
        'Because the Buddha disliked monastics and preferred speaking only to celestial dragons.',
        'Because those five thousand monks were secret spies sent by King Ajātaśatru.',
      ],
    correctIndex: 1,
    correctExplanation:
      'Upāya requires knowing *when to withhold* as well as when to speak: the five thousand *abhimānika* (conceited) disciples believed they had already finished the path; staying to hear their arhatship relativized would only make them reject the Dharma in anger, so clearing the assembly leaves receptive listeners (*śuddhasāra*).',
    teachingTakeaway:
      'This episode underscores the Lotus Sūtra’s realism about resistance inside the Saṃgha—Ekayāna was genuinely controversial among entrenched Śrāvaka conservatives.',
    distractorAnalysis: {
      0: {
        trapName: 'Spatial Logistics Reduction',
        whyTempting: 'Trivializes a dramatic narrative event.',
        refutation: 'Cosmic assemblies in Mahāyāna hold billions without crowding; the reason is spiritual *abhimāna* (arrogance).',
      },
      2: {
        trapName: 'Anti-Monastic Misreading',
        whyTempting: 'Monks walked out.',
        refutation: 'Dedicated Arhats like Śāriputra and Mahākāśyapa remained and wept with joy upon hearing Ekayāna.',
      },
      3: {
        trapName: 'Political Espionage Fiction',
        whyTempting: 'Ajātaśatru is a real character on Vulture Peak.',
        refutation: 'No espionage plot exists in Ch. 2; the defect is spiritual conceit.',
      },
    },
  },
  {
    id: 'ppm-q-075',
    number: 75,
    tier: 'Intermediate',
    subfield: 'lotus-ekayana-upaya',
    topic: 'Bodhisattvas Emerging from the Earth',
    sourceAnchor: 'Saddharmapuṇḍarīka Sūtra, Ch. 15 (Pṛthivīvivarasamudgama)',
    stem: 'In Chapter 15 of the Lotus Sūtra, when visiting celestial Bodhisattvas volunteer to preserve the sūtra after Śākyamuni’s parinirvāṇa, why does Śākyamuni decline their offer and summon countless Bodhisattvas out of the clefts of the earth?',
    options: [
        'To prove that subterranean spirits are superior to sky deities in Vedic cosmology.',
        'Because foreign celestial Bodhisattvas refused to speak Sanskrit.',
        'To demonstrate that this Sahā world already possesses innumerable native Bodhisattvas trained by Śākyamuni himself over countless kalpas—directly setting up Chapter 16’s revelation of his immeasurable lifespan.',
        'Because Maitreya wanted to postpone his own awakening indefinitely.',
      ],
    correctIndex: 2,
    correctExplanation:
      'Maitreya immediately catches the chronological paradox: "How could you have trained millions of ancient Bodhisattvas in just forty years since Bodh Gayā?!" That stunned question triggers Chapter 16’s grand disclosure that Śākyamuni awakened countless aeons ago.',
    teachingTakeaway:
      'Chapters 15 and 16 form a single dramatic lock-and-key: the Earth-emerging Bodhisattvas are living evidence forcing Maitreya to ask the question Ch. 16 answers.',
    distractorAnalysis: {
      1: {
        trapName: 'Linguistic Barrier Fabrication',
        whyTempting: 'Comic mismatch.',
        refutation: 'Bodhisattvas communicate effortlessly across Buddha-lands.',
      },
      0: {
        trapName: 'Vedic Cosmology Transfer',
        whyTempting: 'Plays on earth vs. sky motifs.',
        refutation: 'Emerging from "below the Sahā world’s space" signifies deep indigenous commitment to this suffering world rather than escaping to pure heavens.',
      },
      3: {
        trapName: 'Maitreya Reluctance Myth',
        whyTempting: 'Maitreya is indeed the interlocutor in Ch. 15–16.',
        refutation: 'Maitreya voices perplexity on behalf of the assembly so Śākyamuni can reveal his true lifespan.',
      },
    },
  },
  {
    id: 'ppm-q-076',
    number: 76,
    tier: 'Advanced',
    subfield: 'lotus-ekayana-upaya',
    topic: 'Parable of the Hidden Jewel in the Robe',
    sourceAnchor: 'Saddharmapuṇḍarīka Sūtra, Ch. 8 (Pañcaśatavyākaraṇa)',
    stem: 'What philosophical nuance does the Parable of the Priceless Jewel Sewn into a Drunk Friend’s Robe (Lotus Ch. 8) add to the Burning House and Prodigal Son parables?',
    options: [
        'A traveler falls asleep drunk; a friend secretly sews a priceless jewel into the lining of his robe, yet the traveler wanders in poverty satisfied with pennies until told the jewel was already with him—symbolizing latent Buddha-potential planted long ago during previous Buddha-associations.',
        'It argues that intoxication is a reliable meditative method for discovering inner wisdom.',
        'It proves that external teachers are completely unnecessary because everyone already owns wealth.',
        'It advises monks to sew gold coins into their monastic patchwork robes.',
      ],
    correctIndex: 0,
    correctExplanation:
      'Spoken by five hundred Arhats receiving prophecy in Ch. 8, the parable explains how past Bodhisattva aspirations ("seeds" planted under past Buddhas) lay forgotten beneath the "drunkenness" of ignorance while Arhats settled for tiny "wages" of personal liberation—until the Buddha points out the jewel already in their robe.',
    teachingTakeaway:
      'Notice how Ch. 8’s "hidden jewel" parable directly prefigures the later *Tathāgatagarbha* (Buddha-nature) tradition!',
    distractorAnalysis: {
      1: {
        trapName: 'Literal Intoxication Confusion',
        whyTempting: 'Drunkenness is a vivid detail.',
        refutation: 'Drunkenness symbolizes *avidyā* (sleep of ignorance), not a meditative technique.',
      },
      2: {
        trapName: 'Auto-Sufficiency Overreach',
        whyTempting: '"Already inside his robe" sounds independent of teachers.',
        refutation: 'Notice the traveler remained impoverished *until his friend met him again and pointed out the jewel*—requiring the Buddha’s teaching!',
      },
      3: {
        trapName: 'Vinaya Violation Literalism',
        whyTempting: 'Monks carry stitched *kāṣāya* robes.',
        refutation: 'Vinaya strictly forbids hoarding money inside robes; the story is purely allegorical.',
      },
    },
  },
  {
    id: 'ppm-q-077',
    number: 77,
    tier: 'Expert',
    subfield: 'lotus-ekayana-upaya',
    topic: 'Hermeneutical Inversion in Sandhinirmocana vs. Lotus',
    sourceAnchor: 'Saddharmapuṇḍarīka Ch. 2 vs. Sandhinirmocana Sūtra Ch. 7',
    stem: 'How did the later Yogācāra *Sandhinirmocana Sūtra* ("Unraveling of the Thought") directly challenge the Lotus Sūtra’s hermeneutical hierarchy of *Ekayāna* as definitive (*nītārtha*)?',
    options: [
      'By declaring the Lotus’s Ekayāna itself to be provisional/interpretable (*neyārtha*) upāya—meant to encourage wavering Bodhisattvas—while restoring three permanently distinct final vehicles/capacities (*gotras*) in the Third Turning of the Wheel.',
      'By claiming the Lotus Sūtra was written by Mahākāśyapa rather than Śākyamuni.',
      'By eliminating all parables from Indian Buddhist literature.',
      'By declaring Prajñāpāramitā to be the Third and final Turning above Yogācāra.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Whereas the Lotus Sūtra places Ekayāna above Triyāna as *nītārtha*, the *Sandhinirmocana* (and Xuanzang’s Faxiang school) inverted that classification: arguing that because some beings have fixed Śrāvaka or Pratyekabuddha lineages (*gotra*)—or lack Buddha-seeds (*icchantika*)—teaching "one vehicle" was itself an encouraging expedient.',
    teachingTakeaway:
      'Understanding this *Lotus vs. Sandhinirmocana* reversal unlocks half of East Asian and Tibetan doxography!',
    distractorAnalysis: {
      1: {
        trapName: 'Authorship Denial Error',
        whyTempting: 'Modern debates question sūtra authorship.',
        refutation: 'Sandhinirmocana accepts Ekayāna texts as authentic *neyārtha* Buddha-word, never attributing them to Mahākāśyapa.',
      },
      2: {
        trapName: 'Literary Genre Confusion',
        whyTempting: 'Sandhinirmocana is philosophical prose.',
        refutation: 'Genre differences don’t explain the doctrinal dispute over *Ekayāna* vs. *pañcagotra*.',
      },
      3: {
        trapName: 'Inverted Three-Turnings Order',
        whyTempting: 'Gets the famous Three Turnings out of order.',
        refutation: 'Sandhinirmocana puts Āgamas in 1st Turning, Prajñāpāramitā in 2nd Turning (still *neyārtha*!), and itself/Yogācāra in the definitive 3rd Turning.',
      },
    },
  },
  {
    id: 'ppm-q-078',
    number: 78,
    tier: 'Basic',
    subfield: 'vimalakirti-advaya',
    topic: 'Why Mañjuśrī Alone Volunteers to Visit Vimalakīrti',
    sourceAnchor: 'Vimalakīrtinirdeśa Sūtra, Ch. 3–5',
    stem: 'After all ten great Śrāvakas and several prominent celestial Bodhisattvas (such as Maitreya and Prabhāvyūha) recount how Vimalakīrti refuted them, who finally agrees to visit the sick householder?',
    options: [
        'Subhūti, after gaining extra courage from Śakra',
        'King Ajātaśatru of Magadha',
        'Mañjuśrī, the Bodhisattva of transcendent wisdom',
        'Dharmākara, visiting from Sukhāvatī',
      ],
    correctIndex: 2,
    correctExplanation:
      'Having silenced the Śrāvakas (Ch. 3) and even major Bodhisattvas like Maitreya and Upāli/Rāhula (Ch. 4), the sūtra pairs Vimalakīrti with Mañjuśrī (Ch. 5)—setting up an intellectual equal capable of matching Vimalakīrti’s razor-sharp non-dual dialectic.',
    teachingTakeaway:
      'The narrative structure systematically climbs the status ladder: Śrāvakas → celestial Bodhisattvas → Mañjuśrī → Vimalakīrti’s silence.',
    distractorAnalysis: {
      0: {
        trapName: 'Recalled Elder Swap',
        whyTempting: 'Subhūti is prominent in Ch. 3.',
        refutation: 'Subhūti explicitly declines in Ch. 3 after recalling Vimalakīrti confounding him on emptiness during alms-begging.',
      },
      1: {
        trapName: 'Political Ruler Swap',
        whyTempting: 'Ajātaśatru is contemporary to Vaiśālī/Rājagṛha texts.',
        refutation: 'Ajātaśatru plays no visitor role in the Vimalakīrtinirdeśa.',
      },
      3: {
        trapName: 'Pure Land Text Crossover',
        whyTempting: 'Both are early Mahāyāna figures.',
        refutation: 'Dharmākara/Amitābha belongs to Sukhāvatīvyūha; Vimalakīrti’s own cosmic origin is revealed later in Ch. 12 to be Akṣobhya’s Abhirati!',
      },
    },
  },
  {
    id: 'ppm-q-079',
    number: 79,
    tier: 'Intermediate',
    subfield: 'vimalakirti-advaya',
    topic: 'The Fragrant Rice from Sarvagandhasugandhā',
    sourceAnchor: 'Vimalakīrtinirdeśa Sūtra, Ch. 10 (Sugandhakūṭa)',
    stem: 'In Chapter 10 of the Vimalakīrtinirdeśa, when Vimalakīrti summons miraculous fragrant food from the Buddha Sugandhakūṭa’s realm—where Dharma is taught through scents rather than words—what lesson does that episode reinforce?',
    options: [
        'Human speech should be permanently replaced with incense burning in all monasteries.',
        'Teaching methods are infinitely adaptable across worlds (even aromas can transmit liberation), and those eating without clinging digest the food into emptiness rather than indulgence.',
        'Only rich culinary spices can awaken Bodhisattvas.',
        'Śāriputra was secretly hungry because monks in Vaiśālī fasted for thirty days.',
      ],
    correctIndex: 1,
    correctExplanation:
      'Sugandhakūṭa’s Bodhisattvas are stunned to learn Śākyamuni teaches rebellious beings in the Sahā world with harsh, dualistic words and fierce warnings—while Sahā visitors marvel at Dharma transmitted effortlessly through fragrance. Both learn that *upāya* adapts to each realm’s conditions.',
    teachingTakeaway:
      'Chapter 10 turns the tables even on pure Buddha-lands: Sahā Bodhisattvas in a messy world practice ten rare qualities unattainable in peaceful paradises!',
    distractorAnalysis: {
      2: {
        trapName: 'Sensory Hedonism Trap',
        whyTempting: 'Focuses on delicious heavenly food.',
        refutation: 'The food’s aroma makes pores emit Dharma-wisdom rather than fueling sensory greed.',
      },
      0: {
        trapName: 'Liturgical Prescription Fallacy',
        whyTempting: 'Incense is standard in ritual.',
        refutation: 'The text contrasts Sahā’s verbal-ethical toughness with Sugandhakūṭa’s olfactory teaching—honoring Sahā’s grit!',
      },
      3: {
        trapName: 'Comedic Reduction',
        whyTempting: 'Śāriputra *does* wonder about lunch in Ch. 10—earning a gentle tease from Vimalakīrti!',
        refutation: 'Vimalakīrti actually rebukes Śāriputra for thinking of personal lunch instead of Dharma, then feeds everyone to teach *upāya*.',
      },
    },
  },
  {
    id: 'ppm-q-080',
    number: 80,
    tier: 'Intermediate',
    subfield: 'vimalakirti-advaya',
    topic: 'Vimalakīrti’s Rebuke of Upāli on Confession',
    sourceAnchor: 'Vimalakīrtinirdeśa Sūtra, Ch. 3 (Śrāvaka)',
    stem: 'When Upāli, the master of monastic discipline (Vinaya), counsels two guilty monks by strictly weighing their Vinaya infractions, why does Vimalakīrti intervene and rebuke him?',
    options: [
        'He demands that Upāli exile the two monks immediately.',
        'He tells Upāli that stealing and violence are commendable Bodhisattva virtues.',
        'He declares that the Vinaya rules were forged by Māra.',
        'He warns Upāli not to add conceptual guilt and fixed self-condemnation onto already distressed monks: because the nature of mind and offenses lacks intrinsic essence (svabhāva), true absolution dissolves the delusion of a permanent "sinner" rather than hardening remorse.',
      ],
    correctIndex: 3,
    correctExplanation:
      'Vimalakīrti compares Upāli’s rigid legalism to tightening knots on someone already tangled: just as a mirage or knot unties when seen clearly, understanding that neither offense nor offender resides inherently inside, outside, or between dissolves paralyzing guilt and liberates both monks.',
    teachingTakeaway:
      'Notice the pastoral brilliance: Vimalakīrti isn’t anti-ethical—he frees guilt-ridden monks from *essentialist shame* ("I am permanently tainted") that blocks repentance and growth.',
    distractorAnalysis: {
      1: {
        trapName: 'Antinomian Distortion',
        whyTempting: 'Criticizing Vinaya rigor sounds permissive.',
        refutation: 'Vimalakīrti intervenes *specifically* because the monks were deeply remorseful and trapped in self-torment.',
      },
      2: {
        trapName: 'Māra-Scripture Fabrication',
        whyTempting: 'Dramatic hostility.',
        refutation: 'Vimalakīrti respects discipline while warning against reifying transgression as an intrinsic stain.',
      },
      0: {
        trapName: 'Inverted Harshness',
        whyTempting: 'Reverses Vimalakīrti’s role.',
        refutation: 'He actually *heals* the two monks’ despair so they attain pure Dharma-insight.',
      },
    },
  },
  {
    id: 'ppm-q-081',
    number: 81,
    tier: 'Advanced',
    subfield: 'vimalakirti-advaya',
    topic: 'Vimalakīrti’s Origin in Abhirati',
    sourceAnchor: 'Vimalakīrtinirdeśa Sūtra, Ch. 12 (Akṣobhya)',
    stem: 'Where is Vimalakīrti revealed to have come from in Chapter 12 of the Vimalakīrtinirdeśa—linking this non-duality sūtra directly to early eastern Pure Land traditions?',
    options: [
      'From Tuṣita heaven alongside Maitreya’s mother',
      'From Sukhāvatī, the western pure Buddha-field of Amitābha',
      'From Abhirati, the eastern pure Buddha-field of Akṣobhya Buddha',
      'From the island of Laṅkā after debating Rāvaṇa',
    ],
    correctIndex: 2,
    correctExplanation:
      'In Chapter 12, Śākyamuni reveals that Vimalakīrti died/emanated from Akṣobhya’s eastern realm Abhirati—and Vimalakīrti momentarily places the entire Abhirati universe onto his palm and brings it to Vulture Peak to show the assembly!',
    teachingTakeaway:
      'This detail shows how closely early Pure Land sūtras (*Akṣobhyavyūha*) and non-duality masterpieces (*Vimalakīrti*) interacted in 2nd–3rd century India.',
    distractorAnalysis: {
      1: {
        trapName: 'Wrong Pure Land Swap',
        whyTempting: 'Amitābha’s Sukhāvatī is far more famous today.',
        refutation: 'In Vimalakīrti Ch. 12, it is explicitly *Abhirati* (East, Akṣobhya), demonstrating Abhirati’s early prominence.',
      },
      0: {
        trapName: 'Tuṣita Swap',
        whyTempting: 'Maitreya resides in Tuṣita.',
        refutation: 'Vimalakīrti’s origin is Akṣobhya’s pure land, not Tuṣita.',
      },
      3: {
        trapName: 'Laṅkāvatāra Crossover',
        whyTempting: 'Rāvaṇa opens the *Laṅkāvatāra Sūtra*.',
        refutation: 'Wrong sūtra and era.',
      },
    },
  },
  {
    id: 'ppm-q-082',
    number: 82,
    tier: 'Expert',
    subfield: 'vimalakirti-advaya',
    topic: 'Thirty-One Verbal Formulas vs. Mañjuśrī’s Meta-Critique',
    sourceAnchor: 'Vimalakīrtinirdeśa Sūtra, Ch. 8/9',
    stem: 'In the Gate of Non-Duality (Ch. 8/9 of the Vimalakīrtinirdeśa), why do the thirty-one Bodhisattvas’ answers still count as insightful *upāya* even though Mañjuśrī critiques them as dualistic?',
    options: [
        'Each verbal answer dismantles a specific conceptual binary (such as arising/ceasing, pure/impure, saṃsāra/nirvāṇa), clearing away substantive dualisms step by step so the listener can recognize why Mañjuśrī’s final turn beyond words—and Vimalakīrti’s silence—are required.',
        'Because Vimalakīrti gave every speaker a consolation prize regardless of logic.',
        'Because the first thirty-one Bodhisattvas were actually speaking in an encrypted dialect that only Maitreya understood.',
        'Because Mañjuśrī secretly disagreed with Vimalakīrti and wanted speech to win.',
      ],
    correctIndex: 0,
    correctExplanation:
      'Mañjuśrī does not dismiss the thirty-one Bodhisattvas as ignorant; he acknowledges they spoke well ("Sādhu!"), then elevates the dialectic one level higher by showing that *even discourse about non-duality* relies on linguistic distinctions—clearing the runway for Vimalakīrti’s silence.',
    teachingTakeaway:
      'Think of Ch. 8/9 as a graded pedagogy: (1) demolish pairs of opposites → (2) demolish the word-concept distinction itself → (3) silence.',
    distractorAnalysis: {
      1: {
        trapName: 'Trivializing Courtesy',
        whyTempting: 'Misses genuine philosophical merit of the 31 arguments.',
        refutation: 'Many of the 31 speeches encapsulate classic Prajñāpāramitā arguments (e.g., Bhadrajyotis on concentration vs. distraction).',
      },
      2: {
        trapName: 'Encrypted Dialect Myth',
        whyTempting: 'Pure invention.',
        refutation: 'The assembly clearly understands all 31 speeches.',
      },
      3: {
        trapName: 'Mañjuśrī-Vimalakīrti Rivalry Error',
        whyTempting: 'Assumes debate adversaries.',
        refutation: 'Mañjuśrī explicitly praises Vimalakīrti’s silence as the highest realization!',
      },
    },
  },
  {
    id: 'ppm-q-083',
    number: 83,
    tier: 'Basic',
    subfield: 'avatamsaka-interpenetration',
    topic: 'Central Buddha of the Avataṃsaka Sūtra',
    sourceAnchor: 'Buddhāvataṃsaka Sūtra (T278 / T279)',
    stem: 'Which cosmic Buddha presides at the center of the Avataṃsaka Sūtra’s luminous lotus-treasury world-system (Kusumatalagarbha-vyūhālaṃkāra), radiating awakening through silence and light?',
    options: [
        'Indra, Lord of the Thirty-Three Gods',
        'Kāśyapa Buddha of the previous kalpa',
        'Avalokiteśvara as a human king',
        'Vairocana ("The Illuminator")',
      ],
    correctIndex: 3,
    correctExplanation:
      'Vairocana (whose historical manifestation in our world-system is understood as Śākyamuni) sits in Ocean-Seal Samādhi atop a vast lotus cosmos, embodying the boundless Dharmadhātu.',
    teachingTakeaway:
      'Keep key cosmic Buddhas aligned by sūtra: Vairocana → Avataṃsaka; Amitābha → Sukhāvatīvyūha; Akṣobhya → Akṣobhyavyūha & Vimalakīrti Ch. 12; Śākyamuni/Prabhūtaratna → Lotus.',
    distractorAnalysis: {
      1: {
        trapName: 'Past Historical Buddha Swap',
        whyTempting: 'Kāśyapa is one of the seven Buddhas of antiquity.',
        refutation: 'Vairocana is the presiding cosmic Buddha of the Avataṃsaka.',
      },
      0: {
        trapName: 'Deva Confusion',
        whyTempting: 'Indra’s Net is a famous Avataṃsaka image.',
        refutation: 'Indra is a worldly deva king whose palace net serves as a metaphor; Vairocana is the awakened Buddha.',
      },
      2: {
        trapName: 'Bodhisattva/King Swap',
        whyTempting: 'Avalokiteśvara appears in Gaṇḍavyūha at Mount Potalaka.',
        refutation: 'Avalokiteśvara is one of Sudhana’s 53 Bodhisattva teachers, not the central Avataṃsaka Buddha.',
      },
    },
  },
  {
    id: 'ppm-q-084',
    number: 84,
    tier: 'Intermediate',
    subfield: 'avatamsaka-interpenetration',
    topic: 'Who Speaks Most of the Avataṃsaka Sūtra?',
    sourceAnchor: 'Buddhāvataṃsaka Sūtra structure',
    stem: 'In a remarkable buddhological departure from standard Nikāya sūtras, how is much of the Avataṃsaka Sūtra delivered?',
    options: [
        'Vairocana debates Cārvāka materialists for forty-five years on horseback.',
        'Vairocana remains silently absorbed in samādhi radiating light from his pores and crown, while great Bodhisattvas (such as Samantabhadra, Mañjuśrī, and Vajragarbha) are empowered by that radiance to expound the Dharma.',
        'A council of five hundred Arhats votes on each chapter by majority ballot.',
        'Ānanda reads aloud from stone pillars buried in Vaiśālī.',
      ],
    correctIndex: 1,
    correctExplanation:
      'Throughout the Avataṃsaka’s assemblies (even before the Buddha rises from his seat under the Bodhi tree!), Vairocana acts as the silent luminous center in *Sāgaramudrā-samādhi* while great Bodhisattvas articulate each cycle (*Daśabhūmika*, *Ten Dedications*, etc.) through his empowering blessing (*adhiṣṭhāna*).',
    teachingTakeaway:
      'Even the *narrative form* of the Avataṃsaka enacts non-obstruction: the Buddha doesn’t monopolize speech—his stillness empowers the entire assembly to become voices of awakening.',
    distractorAnalysis: {
      3: {
        trapName: 'Stone-Archive Fabrication',
        whyTempting: 'Invokes Aśokan pillars.',
        refutation: 'Ānanda plays almost no central lecturing role in the cosmic Avataṃsaka assemblies (indeed Śrāvakas like Śāriputra appear "deaf and blind" to the cosmic splendor!).',
      },
      2: {
        trapName: 'First Council Transfer',
        whyTempting: 'Recalls Rājagṛha’s 500 Arhats.',
        refutation: 'In the Avataṃsaka, Śrāvaka Arhats in the Jetavana assembly cannot even perceive Vairocana’s cosmic vision.',
      },
      0: {
        trapName: 'Bizarre Debate Fiction',
        whyTempting: 'None.',
        refutation: 'Wholly fabricated.',
      },
    },
  },
  {
    id: 'ppm-q-085',
    number: 85,
    tier: 'Intermediate',
    subfield: 'avatamsaka-interpenetration',
    topic: 'Why Śrāvakas Appear "Deaf and Blind" in Jetavana (Gaṇḍavyūha)',
    sourceAnchor: 'Gaṇḍavyūha Sūtra, Opening Chapter',
    stem: 'In the opening of the Gaṇḍavyūha Sūtra, when the Buddha enters samādhi and transforms the Jetavana grove into an infinite jewel-cosmos, why do great Śrāvakas like Śāriputra and Maudgalyāyana fail to see it at all?',
    options: [
      'Because they stepped outside Jetavana to collect firewood.',
      'Their karmic-cognitive conditioning remains calibrated to Śrāvaka cessation rather than Bodhisattva Dharmadhātu—demonstrating that shared physical space is experienced entirely differently depending on spiritual capacity.',
      'Because Māra placed blindfolds over their eyes.',
      'Because only non-Buddhists could see the jeweled pavilion.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Echoing Vimalakīrti Ch. 1, the Gaṇḍavyūha shows Śāriputra and the Arhats sitting in the exact same Jetavana grove seeing only ordinary dirt and trees while Bodhisattvas behold infinite jeweled pavilions—illustrating that purified Buddha-fields are functions of Bodhisattva wisdom and vows.',
    teachingTakeaway:
      'Compare Jetavana in Gaṇḍavyūha with Āmrapālī’s grove in Vimalakīrti Ch. 1: both texts use Śāriputra’s "blindness" to teach karmic-epistemic relativity.',
    distractorAnalysis: {
      0: {
        trapName: 'Trivial Absence Excuse',
        whyTempting: 'Simple physical explanation.',
        refutation: 'The text stresses they were seated right beside the Buddha inside the same assembly!',
      },
      2: {
        trapName: 'Māra-Sabotage Error',
        whyTempting: 'Externalizes cognitive limitation.',
        refutation: 'The obstruction is their lack of *kuśalamūla* (wholesome roots) oriented toward Bodhisattva omniscience, not Māra.',
      },
      3: {
        trapName: 'Inverted Audience Claim',
        whyTempting: 'Contradicts text directly.',
        refutation: 'The cosmic vision is beheld specifically by advanced Bodhisattvas gathered from ten directions.',
      },
    },
  },
  {
    id: 'ppm-q-086',
    number: 86,
    tier: 'Advanced',
    subfield: 'avatamsaka-interpenetration',
    topic: 'Vasumitrā & Unconventional Teachers in Gaṇḍavyūha',
    sourceAnchor: 'Gaṇḍavyūha Sūtra (Kalyāṇamitra #26: Vasumitrā)',
    stem: 'When Sudhana visits the courtesan Vasumitrā as his twenty-sixth *kalyāṇamitra* in the Gaṇḍavyūha, how does she explain her liberation-gate (*vimokṣa-mukha*)?',
    options: [
        'She teaches that sexual indulgence automatically produces enlightenment without mindfulness.',
        'She converts Sudhana into a merchant banker specializing in silk.',
        'She locks Sudhana out and instructs him to shun all laywomen as demonic temptations.',
        'Through skillful mastery of desirelessness, she uses apparent beauty, embraces, or kisses as compassionate *upāya* to lead beings consumed by lust to immediately lose all craving and attain non-attachment.',
      ],
    correctIndex: 3,
    correctExplanation:
      'Vasumitrā embodies *upāya-kauśalya* within the *dharmadhātu*: beings overwhelmed by desire approach her expecting ordinary passion, yet her pure Bodhisattva samādhi instantly cools their craving into *virāga* (dispassion).',
    teachingTakeaway:
      'Vasumitrā is not endorsing hedonism—she demonstrates *transmuting desire into dispassion* through fearless non-abiding presence, foreshadowing later Tantric *upāya* motifs.',
    distractorAnalysis: {
      0: {
        trapName: 'Libertine Antinomianism',
        whyTempting: 'Superficial reading of a courtesan-teacher.',
        refutation: 'The exact name of her liberation gate is *virāga-prāpta* ("attaining freedom from passion")!',
      },
      2: {
        trapName: 'Ascetic Misogyny Fallback',
        whyTempting: 'Matches early monastic warnings against courtesans.',
        refutation: 'Vasumitrā welcomes Sudhana respectfully and imparts profound Dharma—subverting patriarchal suspicion.',
      },
      1: {
        trapName: 'Biographical Distortion',
        whyTempting: 'Sudhana is a merchant’s son (*śreṣṭhi-dāraka*).',
        refutation: 'Sudhana’s pilgrimage leaves commercial life behind for awakening.',
      },
    },
  },
  {
    id: 'ppm-q-087',
    number: 87,
    tier: 'Expert',
    subfield: 'avatamsaka-interpenetration',
    topic: 'Ten Mysterious Gates / Six Characteristics Roots',
    sourceAnchor: 'Avataṃsaka Sūtra → Huayan Synthesis (Zhiyan / Fazang)',
    stem: 'How does the Avataṃsaka Sūtra’s emphasis on "mutual non-obstruction of one and many" directly prepare the philosophical distinction later formalized in Huayan as *shishi wu’ai* (non-obstruction between phenomenon and phenomenon)?',
    options: [
        'Because phenomena lack intrinsic svabhāva, a single phenomenon (e.g., one pore of Samantabhadra or one dust mote) does not merely relate to an abstract "principle" (emptiness), but directly contains and co-determines every other concrete phenomenon without crowding.',
        'Because the Avataṃsaka denies that concrete phenomena exist at all, leaving only abstract emptiness.',
        'Because every phenomenon is composed of rigid indivisible Vaibhāṣika atoms glued together by Īśvara.',
        'Because only the tenth bhūmi exists while the first nine are completely fake.',
      ],
    correctIndex: 0,
    correctExplanation:
      'In Avataṃsaka passages like Samantabhadra’s pores holding infinite world-systems and Maitreya’s Tower showing every jewel reflecting every other jewel, interpenetration holds *directly between concrete particulars*—giving Chinese Huayan masters the scriptural engine for *shishi wu’ai* beyond *lishi wu’ai* (principle-phenomenon non-obstruction).',
    teachingTakeaway:
      'Trace the line clearly: *Nāgārjuna* focuses on *emptiness ↔ phenomenon*; *Avataṃsaka* leaps forward to *every phenomenon ↔ every other phenomenon*.',
    distractorAnalysis: {
      1: {
        trapName: 'Abstract Nihilism Error',
        whyTempting: 'Confuses emptiness with deletion of particulars.',
        refutation: 'Avataṃsaka revels in hyperspecific jeweled details across every dust mote.',
      },
      2: {
        trapName: 'Theistic Atomism Swap',
        whyTempting: 'Invokes rival Indian ontologies.',
        refutation: 'Buddhism rejects both *Īśvara* and impermeable *svabhāva*-atoms.',
      },
      3: {
        trapName: 'Bhūmi-Negation Error',
        whyTempting: 'Overstates sudden perfection.',
        refutation: 'Avataṃsaka simultaneously affirms that "the initial generation of bodhicitta already equals perfect awakening" *without* abolishing the ten bhūmis’ gradual training.',
      },
    },
  },
  {
    id: 'ppm-q-088',
    number: 88,
    tier: 'Basic',
    subfield: 'pure-land-trikaya',
    topic: 'Amitābha / Amitāyus Meaning',
    sourceAnchor: 'Larger & Smaller Sukhāvatīvyūha Sūtras',
    stem: 'What do the two Sanskrit names of Sukhāvatī’s presiding Buddha—*Amitābha* and *Amitāyus*—respectively mean?',
    options: [
        '"Silent Forest" and "Empty Vessel"',
        '"Supreme Thunder" and "Lord of Mountains"',
        '"Immeasurable Light" and "Immeasurable Life"',
        '"Destroyer of Demons" and "Golden King"',
      ],
    correctIndex: 2,
    correctExplanation:
      '*Amita* ("immeasurable/limitless") + *ābhā* ("light/radiance") = Amitābha (symbolizing boundless wisdom illuminating all realms); *Amita* + *āyus* ("lifespan") = Amitāyus (symbolizing boundless compassionate longevity to liberate beings).',
    teachingTakeaway:
      'Wisdom (Light) + Compassion (Life) = the dual meaning of Amitābha/Amitāyus’s names.',
    distractorAnalysis: {
      1: {
        trapName: 'Vedic Indra/Śiva Epithet Swap',
        whyTempting: 'Dramatic mythological sound.',
        refutation: 'Unrelated to Sanskrit *ābhā* and *āyus*.',
      },
      3: {
        trapName: 'Generic Conqueror Epithet',
        whyTempting: 'Buddha is called Mārajit ("conqueror of Māra").',
        refutation: 'Does not translate *Amitābha* or *Amitāyus*.',
      },
      0: {
        trapName: 'Apophatic Poetry Swap',
        whyTempting: 'Sounds serene.',
        refutation: 'Incorrect etymology.',
      },
    },
  },
  {
    id: 'ppm-q-089',
    number: 89,
    tier: 'Intermediate',
    subfield: 'pure-land-trikaya',
    topic: 'Vow 18 vs. Five Heinous Offenses in Larger Sukhāvatīvyūha',
    sourceAnchor: 'Larger Sukhāvatīvyūha Sūtra (T360, Vow 18)',
    stem: 'In Sanghavarman’s canonical Chinese version (T360) of Dharmākara’s 18th Vow—promising birth in Sukhāvatī to beings who sincerely aspire and recollect Amitābha even ten times—what explicit exclusion clause appears at the end of the vow?',
    options: [
      '"Excepting women and elderly householders"',
      '"Excepting monks who have memorized Prajñāpāramitā sūtras"',
      '"Excepting anyone born outside Magadha"',
      '"Excepting those who commit the five heinous crimes (pañcānantarya) and slander the True Dharma"',
    ],
    correctIndex: 3,
    correctExplanation:
      'In T360’s Vow 18, universal accessibility explicitly pauses at the traditional moral boundary: *except those who commit the five heinous acts* (parricide, matricide, killing an Arhat, shedding a Buddha’s blood, causing a schism) and slander the Dharma—a clause later debated fiercely in the *Contemplation Sūtra* and Japanese Pure Land.',
    teachingTakeaway:
      'Knowing that Vow 18 *originally contains* that exclusion clause exposes why later East Asian Pure Land had to work philosophically to widen compassion even to the worst offenders.',
    distractorAnalysis: {
      1: {
        trapName: 'Inverted Hostility to Wisdom',
        whyTempting: 'Assumes Pure Land opposed Prajñāpāramitā.',
        refutation: 'Sukhāvatī sūtras celebrate Prajñāpāramitā and emptiness.',
      },
      2: {
        trapName: 'Regional Prejudice Fabrication',
        whyTempting: 'Magadha was the Buddhist heartland.',
        refutation: 'Sukhāvatīvyūha is radically universal across all regions and worlds.',
      },
      0: {
        trapName: 'Gender Exclusion Confusion',
        whyTempting: 'Vow 35 actually addresses women—promising anyone in a female body who despises female rebirth conditions attains male form in Sukhāvatī!',
        refutation: 'Vow 18 itself excludes neither women nor elderly householders (Vow 35 specifically addresses female aspiration, reflecting Indian social anxieties while assuring inclusion).',
      },
    },
  },
  {
    id: 'ppm-q-090',
    number: 90,
    tier: 'Intermediate',
    subfield: 'pure-land-trikaya',
    topic: 'Smaller Sukhāvatīvyūha: What the Jewel Birds Preach',
    sourceAnchor: 'Smaller Sukhāvatīvyūha Sūtra (Kumārajīva T366 / Sanskrit)',
    stem: 'In the Smaller Sukhāvatīvyūha (Amitābha Sūtra), when jewel birds and breeze-stirred jewel trees sing harmoniously in Sukhāvatī, what exact content do their melodies proclaim?',
    options: [
        'Romantic love songs praising earthly kings and royal warfare.',
        'Classical Buddhist awakening teachings—the five faculties, five powers, seven limbs of awakening, and the Noble Eightfold Path (alongside emptiness/non-self in broader Pure Land traditions), inspiring listeners to recollect the Three Jewels.',
        'Vedic fire hymns commanding animal sacrifice.',
        'Instructions to forget all meditation and sleep forever.',
      ],
    correctIndex: 1,
    correctExplanation:
      'In the Smaller Sukhāvatīvyūha, the birds (explicitly created by Amitābha’s Buddha-power, not trapped as karmic animals!) sing the 37 wings of awakening (*bodhipakṣika-dharmas*), turning every breeze and bird-call into Dharma instruction.',
    teachingTakeaway:
      'Even the *landscape* of Sukhāvatī teaches classical Buddhist soteriology (37 wings of awakening)—proving Pure Land was built on Nikāya/early Mahāyāna foundations, not hedonistic escapism.',
    distractorAnalysis: {
      0: {
        trapName: 'Sensory Paradise Caricature',
        whyTempting: 'Mistakes jewel gardens for secular pleasure parks.',
        refutation: 'Sensual indulgence is absent; ornaments serve purely as Dharma prompts.',
      },
      2: {
        trapName: 'Vedic Ritual Intrusion',
        whyTempting: 'Out-of-tradition substitute.',
        refutation: 'Explicitly Buddhist *indriya, bala, bodhyaṅga, mārga* lists.',
      },
      3: {
        trapName: 'Lazy Heaven Stereotype',
        whyTempting: 'Popular caricature of paradise.',
        refutation: 'Beings in Sukhāvatī actively gather flowers to offer to Buddhas across ten directions and cultivate awakening.',
      },
    },
  },
  {
    id: 'ppm-q-091',
    number: 91,
    tier: 'Advanced',
    subfield: 'pure-land-trikaya',
    topic: 'Why the Smaller Sukhāvatīvyūha Says "Not by Small Wholesome Roots"',
    sourceAnchor: 'Smaller Sukhāvatīvyūha Sūtra (Kumārajīva T366)',
    stem: 'What tension arises between the Smaller Sukhāvatīvyūha’s warning—"One cannot be born in that land with few wholesome roots (*alpakuśalamūla*) and minor merit"—and later popularized "easy path" Pure Land readings?',
    options: [
        'It requires paying ten thousand gold coins to monastic treasuries.',
        'The Smaller Sukhāvatīvyūha prohibits chanting Amitābha’s name altogether.',
        'The Indian sūtra itself treats one-to-seven days of undistracted mindfulness (*avikṣiptacitta*) of Amitābha’s name as a high meditative achievement backed by substantial prior merit—whereas later East Asian commentators reframed "merit" via Amitābha’s own merit shared through faith.',
        'It states that only Arhats from Magadha possess enough wholesome roots.',
      ],
    correctIndex: 2,
    correctExplanation:
      'In the Sanskrit and Kumārajīva text, attaining *avikṣiptacitta* ("undistracted/single-pointed mind") for 1–7 nights before death requires deep *kuśalamūla*; later masters like Shandao and Hōnen/Shinran creatively reinterpreted that line to broaden accessibility.',
    teachingTakeaway:
      'Separating the **early Indian sūtra baseline** from **later East Asian Pure Land exegesis** prevents huge historical anachronisms.',
    distractorAnalysis: {
      1: {
        trapName: 'Name-Recitation Denial',
        whyTempting: 'Overcorrects against late Pure Land.',
        refutation: 'Holding fast to the name (*nāmadheya*) of Amitābha for 1–7 days is literally the core instruction of the Smaller Sukhāvatīvyūha!',
      },
      0: {
        trapName: 'Simony Fabrication',
        whyTempting: 'Projects medieval indulgence scandals.',
        refutation: '*Kuśalamūla* (wholesome roots) refers to ethical-spiritual merit, never cash payment.',
      },
      3: {
        trapName: 'Geographic Elitism Error',
        whyTempting: 'Uses real place name.',
        refutation: 'The sūtra addresses all good sons and daughters everywhere.',
      },
    },
  },
  {
    id: 'ppm-q-092',
    number: 92,
    tier: 'Expert',
    subfield: 'pure-land-trikaya',
    topic: 'Suvarṇaprabhāsottama Ch. 3 & Three-Body Synthesis',
    sourceAnchor: 'Suvarṇaprabhāsottama Sūtra (Golden Light Sūtra), Ch. 3',
    stem: 'How does Chapter 3 of the Suvarṇaprabhāsottama (Golden Light Sūtra)—one of the earliest explicit sūtra expositions of the Three Bodies—reconcile the historical Buddha’s relics with the eternity of Buddhahood?',
    options: [
        'When Ruciraketu wonders why Śākyamuni’s lifespan was only eighty years, the Buddhas teach that Śākyamuni leaves behind sesame-sized relics (nirmāṇakāya trace) solely to benefit beings, while Dharmakāya is non-arising and Saṃbhogakāya radiates perpetually to Bodhisattvas.',
        'It claims Śākyamuni’s relics were actually tiny pebbles placed by Ānanda to fool kings.',
        'It denies that Dharmakāya exists, keeping only Nirmāṇakāya and Saṃbhogakāya.',
        'It teaches that the three bodies correspond to three different historical brothers born in Kapilavastu.',
      ],
    correctIndex: 0,
    correctExplanation:
      'Suvarṇaprabhāsottama Ch. 3 directly addresses Ruciraketu’s doubt ("If practicing pure conduct gives long life, why did Śākyamuni die at eighty?") by unfolding the Trikāya: historical mortality belongs to Nirmāṇakāya upāya, radiant merit-body to Saṃbhogakāya, and unconditioned reality to Dharmakāya.',
    teachingTakeaway:
      'Bookmark *Suvarṇaprabhāsottama Ch. 3*: alongside Yogācāra *Mahāyānasūtrālaṃkāra*, it is the premier early Trikāya source.',
    distractorAnalysis: {
      1: {
        trapName: 'Cynical Relic Fraud Claim',
        whyTempting: 'Distorts upāya.',
        refutation: 'The sūtra deeply honors relics as sacred blessings (*adhiṣṭhāna*) left out of compassion, never fake pebbles.',
      },
      2: {
        trapName: 'Dharmakāya Omission Error',
        whyTempting: 'Reverses the triad.',
        refutation: 'Dharmakāya is the unconditioned foundation of the other two bodies.',
      },
      3: {
        trapName: 'Three-Brothers Literalism',
        whyTempting: 'Turns Trikāya into family biography.',
        refutation: 'Trikāya analyzes dimensions of a single non-dual Buddhahood.',
      },
    },
  },
  {
    id: 'ppm-q-093',
    number: 93,
    tier: 'Basic',
    subfield: 'origins-historiography',
    topic: 'Polycentric Emergence Across India',
    sourceAnchor: 'Aṣṭasāhasrikā Southern Origin tradition; Gandhāran finds',
    stem: 'What does combining the Aṣṭasāhasrikā’s own prophecy ("Prajñāpāramitā will originate in the South [Dakṣiṇāpatha], spread to the East, and flourish in the North") with Gandhāran Kharoṣṭhī finds indicate about Mahāyāna’s geography?',
    options: [
      'Early Mahāyāna circulated widely across multiple Indian regions—linking Southern/Āndhra networks and Northwestern Gandhāra—rather than staying trapped in a single isolated village.',
      'Mahāyāna originated on an island south of Madagascar.',
      'Mahāyāna texts were legally banned south of the Vindhya mountains.',
      'Gandhāran monks rejected Prajñāpāramitā completely until 900 CE.',
    ],
    correctIndex: 0,
    correctExplanation:
      'While the Aṣṭasāhasrikā preserves an intriguing tradition linking Prajñāpāramitā’s expansion from the South (Āndhra/Dakṣiṇāpatha, later tied to Nāgārjuna at Amarāvatī/Nāgārjunakoṇḍa) northward, actual 1st–2nd c. CE Kharoṣṭhī manuscripts and Lokakṣema’s translations prove rapid early flourishing in the Northwest (Gandhāra/Kuṣāṇa realm).',
    teachingTakeaway:
      'Hold both regions together: Dakṣiṇāpatha (Āndhra) and Greater Gandhāra formed a dynamic pan-Indian monastic corridor.',
    distractorAnalysis: {
      1: {
        trapName: 'Geographic Nonsense',
        whyTempting: 'None.',
        refutation: '*Dakṣiṇāpatha* refers specifically to the Deccan/South India.',
      },
      2: {
        trapName: 'Inverted Regional Ban',
        whyTempting: 'Reverses the text’s own account.',
        refutation: 'The text itself locates early roots in the South.',
      },
      3: {
        trapName: 'Gandhāran Rejection Error',
        whyTempting: 'Gandhāra was a Sarvāstivāda stronghold.',
        refutation: 'Despite Sarvāstivāda prominence, Gandhāra yielded the oldest surviving Prajñāpāramitā birch-bark scrolls!',
      },
    },
  },
  {
    id: 'ppm-q-094',
    number: 94,
    tier: 'Intermediate',
    subfield: 'origins-historiography',
    topic: 'Nāga Realm Preservation Trope',
    sourceAnchor: 'Later Mahāyāna Tradition (Nāgārjuna & Nāgas); Prajñāpāramitā',
    stem: 'How did Buddhist tradition historically explain the emergence of vast Mahāyāna sūtras centuries after Śākyamuni’s parinirvāṇa when Nikāya schools objected that they were missing from the First Council?',
    options: [
        'By claiming the First Council was cancelled due to monsoon flooding.',
        'By insisting Ānanda deliberately hid the scrolls because he disliked Subhūti.',
        'Through narratives that the Buddha entrusted profound *Vaipulya* sūtras to celestial/Nāga guardians (and hidden stūpa vaults) until human spiritual capacity matured enough to receive them—alongside visionary samādhi transmission.',
        'By admitting they were invented by Kuṣāṇa tax collectors.',
      ],
    correctIndex: 2,
    correctExplanation:
      'Tradition accounts for the delayed public appearance of Mahāyāna scriptures via esoteric stewardship—most famously the legend that Nāgārjuna retrieved the *Śatasāhasrikā* / *Avataṃsaka* from the palace of the Nāgas, and sūtra accounts (like Pratyutpanna) of texts sealed underground until receptive ages.',
    teachingTakeaway:
      'Even mythological origin-stories ("Nāga palace") reveal real historical anxiety over canonical legitimacy and delayed appearance.',
    distractorAnalysis: {
      0: {
        trapName: 'Council Denial Fabrication',
        whyTempting: 'Rewrites early history.',
        refutation: 'Mahāyāna accepted the Rājagṛha First Council’s authority for Nikāya texts while claiming parallel/hidden Bodhisattva transmissions.',
      },
      1: {
        trapName: 'Petty Feud Invention',
        whyTempting: 'Personalizes textual history.',
        refutation: 'Ānanda is universally honored as the faithful Dharma-custodian.',
      },
      3: {
        trapName: 'Absurd Authorship Claim',
        whyTempting: 'Names Kuṣāṇa era correctly.',
        refutation: 'Sūtras were composed by learned Buddhist monastics and contemplatives, not tax officials.',
      },
    },
  },
  {
    id: 'ppm-q-095',
    number: 95,
    tier: 'Advanced',
    subfield: 'origins-historiography',
    topic: 'Universal Merit-Dedication Formula in Inscriptions',
    sourceAnchor: 'Gregory Schopen, "Mahāyāna in Indian Inscriptions" (1979)',
    stem: 'Besides the donor title *Śākyabhikṣu*, what distinctive phrasing in Indian votive inscriptions marks them as unambiguously Mahāyāna?',
    options: [
        'Cursing anyone who touches the stone with five hundred rebirths as a frog',
        'Dedicating the merit of the gift "for the attainment of unsurpassed supreme knowledge (*anuttarajñānāvāptaye*) by all sentient beings" (alongside parents and teachers)',
        'Dedicating the gift solely for the donor to conquer neighboring kingdoms',
        'Quoting verbatim from the Pāli Abhidhamma Aṭṭhasālinī',
      ],
    correctIndex: 1,
    correctExplanation:
      'Schopen identified a strict epigraphic formula starting around the 4th–5th century CE: donors styled *Śākyabhikṣu* dedicate merit *mātāpitṛpūrvaṃgamaṃ kṛtvā sakalasattvarāśer anuttarajñānāvāptaye* ("putting parents first, for all sentient beings’ attainment of supreme knowledge/Buddhahood").',
    teachingTakeaway:
      'Notice the sociological fusion in one sentence: monastic donor (*Śākyabhikṣu*) + filial piety (parents first) + Mahāyāna universalism (all beings attain Buddhahood)!',
    distractorAnalysis: {
      2: {
        trapName: 'Militaristic Distortion',
        whyTempting: 'Royal inscriptions elsewhere boast conquests.',
        refutation: 'Buddhist votive image/cave inscriptions seek liberation and supreme awakening, not military conquest.',
      },
      0: {
        trapName: 'Imprecatory Land-Grant Confusion',
        whyTempting: 'Copper-plate land grants *do* end with curses against land-grabbers!',
        refutation: 'Those imprecations appear in legal royal property deeds, not the diagnostic Mahāyāna *anuttarajñāna* formula.',
      },
      3: {
        trapName: 'Wrong School Text',
        whyTempting: 'Authentic Pāli commentary.',
        refutation: 'Atthasālinī is Theravāda Abhidhamma, not an Indian Mahāyāna inscription marker.',
      },
    },
  },
  {
    id: 'ppm-q-096',
    number: 96,
    tier: 'Basic',
    subfield: 'prajnaparamita-core',
    topic: 'Fourfold Diamond Sūtra Negation of Buddha’s Body',
    sourceAnchor: 'Vajracchedikā Prajñāpāramitā §§13, 20, 26',
    stem: 'In Vajracchedikā §13 and §20, why does the Buddha say a Tathāgata is NOT to be recognized by possessing the thirty-two auspicious physical marks of a Great Man (*mahāpuruṣa-lakṣaṇa*)?',
    options: [
        'Because only statues made of bronze have thirty-two marks.',
        'Because Siddhārtha Gautama actually lacked hands and feet.',
        'Because the thirty-two marks belong exclusively to Hindu kings and never to Buddhas.',
        'Because "the thirty-two marks taught by the Tathāgata are no-marks (alakṣaṇa), therefore they are called thirty-two marks"—any physical mark is conditioned and empty, whereas Tathāgata is Dharmakāya.',
      ],
    correctIndex: 3,
    correctExplanation:
      'Applying its triadic formula to iconography, the Diamond Sūtra warns that even the revered 32 major marks of a Buddha’s rūpakāya are conditioned appearances lacking svabhāva; mistaking them for the Tathāgata misses the Dharma-body.',
    teachingTakeaway:
      'This explains §26’s warning ("whoever sees me in form treads a mistaken path")—it directly critiques attachment to the 32 physical marks!',
    distractorAnalysis: {
      1: {
        trapName: 'Absurd Physical Denial',
        whyTempting: 'None.',
        refutation: 'The text applies ontological negation to *essentialized* marks, not claiming physical deformity.',
      },
      2: {
        trapName: 'Tradition Misattribution',
        whyTempting: 'Cakravartins share the 32 marks in Indian lore.',
        refutation: 'Buddhist sūtras explicitly attribute the 32 marks to Buddhas’ Nirmāṇakāya too—while warning against absolutizing them.',
      },
      0: {
        trapName: 'Art-Historical Literalism',
        whyTempting: 'Sculptors did carve the 32 marks onto Buddha images.',
        refutation: 'The sūtra critiques cognitive grasping at physical features, whether living or sculpted.',
      },
    },
  },
  {
    id: 'ppm-q-097',
    number: 97,
    tier: 'Intermediate',
    subfield: 'prajnaparamita-core',
    topic: 'Subhūti’s Tears in Vajracchedikā §14',
    sourceAnchor: 'Vajracchedikā Prajñāpāramitā §14',
    stem: 'In Vajracchedikā §14, why does the veteran elder Subhūti suddenly break down weeping upon hearing the Buddha’s teaching?',
    options: [
      'He is physically injured by royal guards during the discourse.',
      'He weeps out of frustration because he disagrees with the Buddha’s rejection of Sarvāstivāda.',
      'Overwhelmed by Dharma-awe, he realizes he has traveled across the deep stream of Dharma for so long yet never before heard so profound and inconceivable a teaching—and marvels that future beings who hear it without terror will generate pure, unconditioned clarity.',
      'He realizes he forgot to bring alms back to Jetavana.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Subhūti’s tears mark a rare emotional climax inside an otherwise austere philosophical dialogue: recognizing how utterly rare it is to hear non-abiding emptiness and still preserve serene faith (*bhūtasaṃjñā* without *saṃjñā*-clinging) in future degenerate ages.',
    teachingTakeaway:
      'Notice how *Vajracchedikā* validates deep emotional reverence (*prasāda*) alongside ruthless conceptual deconstruction.',
    distractorAnalysis: {
      1: {
        trapName: 'Secret Realist Sympathy',
        whyTempting: 'Subhūti is an early Śrāvaka elder.',
        refutation: 'In §14, Subhūti’s tears express profound *acceptance and awe*, not doctrinal rebellion.',
      },
      0: {
        trapName: 'Jātaka Scene Bleed-Through',
        whyTempting: 'King Kali dismembering the sage appears in §14 itself!',
        refutation: 'King Kali dismembered the *Buddha* in a past life; Subhūti is weeping peacefully in Jetavana.',
      },
      3: {
        trapName: 'Trivial Domestic Detail',
        whyTempting: 'Opening §1 starts with the Buddha returning from his alms round.',
        refutation: 'By §14, the entire scene is deep doctrinal dialogue.',
      },
    },
  },
  {
    id: 'ppm-q-098',
    number: 98,
    tier: 'Advanced',
    subfield: 'prajnaparamita-core',
    topic: 'Meaning of "Vajracchedikā"',
    sourceAnchor: 'Vajracchedikā Prajñāpāramitā §13; commentarial tradition',
    stem: 'What dual resonance is carried by the Sanskrit title *Vajracchedikā* ("Diamond-Cutter")?',
    options: [
        'Wisdom that is as adamantine and unbreakable as a diamond (*vajra*), cutting cleanly through all conceptual illusions and doubts—while itself remaining uncuttable by reification.',
        'A manual for lapidary jewelers in Vaiśālī cutting gemstones for stūpa decoration.',
        'A Tantric ritual weapon used exclusively to summon fierce wrathful deities.',
        'A refutation claiming diamonds are eternal physical atoms.',
      ],
    correctIndex: 0,
    correctExplanation:
      'In Indian lore, *vajra* denotes both diamond (hardest substance, capable of cutting anything) and Indra’s thunderbolt; §13 explicitly names the text *Prajñāpāramitā*, and tradition calls it *Vajracchedikā* because it slices cleanly through subtle clinging to self, dharmas, and nirvāṇa.',
    teachingTakeaway:
      'Keep both halves of the *vajra* metaphor: *unbreakable clarity* + *incisive cutting of delusion*.',
    distractorAnalysis: {
      1: {
        trapName: 'Trade Guild Literalism',
        whyTempting: 'Seven-jewel stūpas appear in the text.',
        refutation: 'Purely philosophical metaphor.',
      },
      2: {
        trapName: 'Later Vajrayāna Projection',
        whyTempting: '*Vajra* becomes the signature Tantric emblem later.',
        refutation: 'The Diamond Sūtra is non-Tantric early/middle Prajñāpāramitā, centuries prior to Tantric ritual implements.',
      },
      3: {
        trapName: 'Atomistic Inversion',
        whyTempting: 'Diamonds seem indestructible.',
        refutation: 'The sūtra compares conditioned things to bubbles and lightning, never affirming eternal physical atoms.',
      },
    },
  },
  {
    id: 'ppm-q-099',
    number: 99,
    tier: 'Expert',
    subfield: 'prajnaparamita-core',
    topic: 'Heart Sūtra "No Ignorance, No Extinction of Ignorance"',
    sourceAnchor: 'Prajñāpāramitāhṛdaya Sūtra (12 Nidānas negation)',
    stem: 'When the Heart Sūtra declares "no ignorance, and also no extinction of ignorance... up to no aging and death, and also no extinction of aging and death," why does it negate *both* the twelve links *and* their cessation?',
    options: [
        'Because the Buddha abandoned teaching Dependent Origination altogether.',
        'Because ignorant people cannot attain enlightenment.',
        'Because aging and death only happen inside dreams, not in waking life.',
        'Because if ignorance had no intrinsic essence (svabhāva) to begin with, its cessation cannot be the destruction of a real solid entity either—preventing practitioners from reifying nirvāṇa as an entity produced by annihilating substantial ignorance.',
      ],
    correctIndex: 3,
    correctExplanation:
      'Negating *avidyā* alone might leave "destruction of ignorance" (*avidyā-kṣaya*) intact as a substantial real event; by negating *both* arising links and their cessation (*na vidyākṣayo* / *nāvidyākṣayo*), the Heart Sūtra establishes thoroughgoing non-arising: what never intrinsically arose never intrinsically ceases.',
    teachingTakeaway:
      'Look at the direct parallel to Nāgārjuna’s *Pratītyasamutpāda* verses ("no cessation, no arising"): negating both bondage-link and cessation-link blocks subtle essentialism.',
    distractorAnalysis: {
      1: {
        trapName: 'Fatalist Misreading',
        whyTempting: '"No extinction of ignorance" sounds hopeless!',
        refutation: 'The closing paragraph confirms Bodhisattvas completely dissolve delusion (*viparyāsa*) and reach nirvāṇa!',
      },
      0: {
        trapName: 'Doctrinal Abandonment Fallacy',
        whyTempting: 'Sounds like rejecting Pratītyasamutpāda.',
        refutation: 'Actually, emptiness *is* Pratītyasamutpāda properly understood without svabhāva.',
      },
      2: {
        trapName: 'Crude Illusionism',
        whyTempting: 'Borrows dream simile.',
        refutation: 'Suffering of aging and death occurs conventionally in waking life too; it lacks *svabhāva*, not empirical pain.',
      },
    },
  },
  {
    id: 'ppm-q-100',
    number: 100,
    tier: 'Expert',
    subfield: 'prajnaparamita-core',
    topic: 'Aṣṭasāhasrikā Ch. 1: "Subhūti’s Silence/Eloquence Empowered by Buddha"',
    sourceAnchor: 'Aṣṭasāhasrikā Prajñāpāramitā, Ch. 1',
    stem: 'In the opening of the Aṣṭasāhasrikā, when Śāriputra wonders whether Subhūti’s breathtaking discourse on emptiness comes from Subhūti’s own personal mastery or from the Buddha’s empowering inspiration (*buddhānubhāva*), how does Subhūti respond?',
    options: [
        'He refuses to speak to Śāriputra because Śāriputra is an Abhidharma literalist.',
        'He attributes all his words to the Buddha’s *anubhāva* (sustaining power)—because Śrāvakas train in emptiness, yet only through the Buddha’s pedagogical support does Prajñāpāramitā unfold in its full Bodhisattva scope without contradicting non-apprehension.',
        'He admits he is reading off hidden notes under his seat.',
        'He boasts that he surpassed Śākyamuni in meditation three years earlier.',
      ],
    correctIndex: 1,
    correctExplanation:
      'Subhūti immediately bows to the Buddha’s empowering influence (*buddhānubhāva*), establishing a crucial early Mahāyāna pattern: even when Śrāvakas articulate Prajñāpāramitā, the teaching’s true source remains the Buddha’s awakened presence.',
    teachingTakeaway:
      'Notice how *buddhānubhāva* in Aṣṭasāhasrikā Ch. 1 already foreshadows Vairocana’s silent empowerment of Bodhisattvas in the Avataṃsaka!',
    distractorAnalysis: {
      3: {
        trapName: 'Arrogance Fabrication',
        whyTempting: 'Contrasts elder figures.',
        refutation: 'Subhūti is the paragon of humility and non-contention (*araṇavihāra*).',
      },
      2: {
        trapName: 'Anachronistic Prop',
        whyTempting: 'None.',
        refutation: 'Pure fiction.',
      },
      0: {
        trapName: 'Hostile Rift Fabrication',
        whyTempting: 'Śāriputra does play the questioning foil in Ch. 1.',
        refutation: 'Subhūti and Śāriputra converse courteously throughout the Aṣṭasāhasrikā.',
      },
    },
  },
  {
    id: 'ppm-q-101',
    number: 101,
    tier: 'Basic',
    subfield: 'bodhicitta-paramitas',
    topic: 'Why Prajñā Guides the Five Pāramitās',
    sourceAnchor: 'Ratnaguṇasaṃcayagāthā Ch. 1; Aṣṭasāhasrikā Ch. 7',
    stem: 'In the Ratnaguṇasaṃcayagāthā’s famous simile, what are the first five pāramitās (dāna through dhyāna) compared to when separated from Prajñāpāramitā?',
    options: [
      'Five golden statues resting safely inside a monastery vault',
      'Millions of blind people wandering without a sighted guide, unable to reach the city of awakening',
      'Five roaring lions guarding the forest from hunters',
      'Five useless pebbles that must be thrown away before practicing wisdom',
    ],
    correctIndex: 1,
    correctExplanation:
      'Without Prajñāpāramitā ("the sighted eye"), generosity, morality, patience, effort, and meditation produce only conditioned worldly merit rather than omniscient Buddhahood—like blind travelers walking energetically without knowing the road to the city.',
    teachingTakeaway:
      'Notice: Prajñā doesn’t replace the first five ("useless pebbles"); it *leads* them to their destination.',
    distractorAnalysis: {
      0: {
        trapName: 'Static Monument Error',
        whyTempting: 'Sounds reverential.',
        refutation: 'Misses the text’s exact mobile simile (blind travelers needing a sighted guide).',
      },
      2: {
        trapName: 'Protective Power Error',
        whyTempting: 'Lions are common Buddhist symbols.',
        refutation: 'Not the Ratnaguṇasaṃcayagāthā image for the five pāramitās without prajñā.',
      },
      3: {
        trapName: 'Antinomian Dismissal',
        whyTempting: 'Overstates wisdom at the expense of ethics.',
        refutation: 'A blind traveler isn’t useless—once given a guide, their legs carry the whole journey!',
      },
    },
  },
  {
    id: 'ppm-q-102',
    number: 102,
    tier: 'Intermediate',
    subfield: 'bodhicitta-paramitas',
    topic: 'Bodhisattva Vow vs. Śrāvaka Cessation in Aṣṭasāhasrikā',
    sourceAnchor: 'Aṣṭasāhasrikā Prajñāpāramitā Ch. 18–20',
    stem: 'According to the Aṣṭasāhasrikā, why must a Bodhisattva cultivating the Three Doors to Liberation (emptiness, signlessness, wishlessness) NOT prematurely realize the "reality-limit" (*bhūtakoṭi*)?',
    options: [
        'Because *bhūtakoṭi* is a secret Hindu mantra forbidden to Buddhists.',
        'Because only kings are permitted to realize emptiness before age sixty.',
        'Because *bhūtakoṭi* causes permanent amnesia.',
        'Because realizing *bhūtakoṭi* before maturing *upāya* and compassion would drop the Bodhisattva into personal Śrāvaka/Pratyekabuddha cessation, ending their career short of Buddhahood.',
      ],
    correctIndex: 3,
    correctExplanation:
      'One of the Aṣṭasāhasrikā’s keenest spiritual cautions: a Bodhisattva contemplates emptiness deeply yet restrains themselves via great compassion and *upāya* from sinking into premature nirvāṇic quiescence (*bhūtakoṭi-sākṣātkriyā*) until their vows and fields are fulfilled.',
    teachingTakeaway:
      'Early Mahāyāna treated *premature enlightenment-exit* as a genuine occupational hazard for gifted meditators!',
    distractorAnalysis: {
      0: {
        trapName: 'Inter-Religious Misattribution',
        whyTempting: 'Technical Sanskrit term.',
        refutation: '*Bhūtakoṭi* ("limit of reality") is thoroughly Buddhist terminology for nirvāṇa/suchness.',
      },
      2: {
        trapName: 'Physiological Fabrication',
        whyTempting: 'None.',
        refutation: 'Purely fabricated.',
      },
      1: {
        trapName: 'Age-and-Class Restriction',
        whyTempting: 'None.',
        refutation: 'Entirely ungrounded.',
      },
    },
  },
  {
    id: 'ppm-q-103',
    number: 103,
    tier: 'Intermediate',
    subfield: 'bodhicitta-paramitas',
    topic: 'Vīrya-Pāramitā (Armor-Like Effort)',
    sourceAnchor: 'Aṣṭasāhasrikā Ch. 1, 20; Daśabhūmika (4th Bhūmi)',
    stem: 'Why does early Mahāyāna describe *vīrya-pāramitā* (vigor/joyful perseverance) as putting on the "Great Armor" (*mahāsaṃnāha*)?',
    options: [
        'Because the Bodhisattva resolves tirelessly across countless aeons to rescue all beings—even enduring difficult realms without discouragement—knowing neither wearer nor battle has fixed svabhāva.',
        'Because Bodhisattvas wore iron chainmail over monastic robes during pilgrimage.',
        'Because vīrya means competing aggressively with rival monasteries for royal land.',
        'Because vīrya replaces sleep entirely from the first bhūmi onward.',
      ],
    correctIndex: 0,
    correctExplanation:
      'Putting on the *mahāsaṃnāha* ("Great Armor") in Aṣṭasāhasrikā Ch. 1 symbolizes fearless, unwearied psychological resilience: refusing to quit across immense time-spans while resting in non-apprehension.',
    teachingTakeaway:
      'Spiritual armor isn’t fighting other people—it is resilience against burnout, despair, and sloth.',
    distractorAnalysis: {
      1: {
        trapName: 'Martial Literalism',
        whyTempting: 'Takes "armor" physically.',
        refutation: 'Purely metaphorical (*saṃnāha-saṃnaddha* = armored in vow).',
      },
      2: {
        trapName: 'Institutional Rivalry Distortion',
        whyTempting: 'Confuses spiritual energy with worldly ambition.',
        refutation: 'Vīrya is joy in wholesome qualities (*kuśalotsāha*), devoid of jealousy.',
      },
      3: {
        trapName: 'Extreme Sleep-Deprivation Myth',
        whyTempting: 'Early monks did practice wakefulness (*jāgariyānuyoga*).',
        refutation: 'Buddhism advocates the Middle Way, not insane physical self-destruction.',
      },
    },
  },
  {
    id: 'ppm-q-104',
    number: 104,
    tier: 'Advanced',
    subfield: 'bodhicitta-paramitas',
    topic: 'Bodhisattva Precepts vs. Prātimokṣa',
    sourceAnchor: 'Ugraparipṛcchā; Upāyakauśalya; Mahāyāna Ethics',
    stem: 'How does the ethical orientation of Bodhisattva discipline (*śīla-pāramitā*) expand beyond standard *Prātimokṣa* monastic restraint?',
    options: [
        'It evaluates moral acts solely by wealth generated for the monastery.',
        'It abolishes the five lay precepts of non-killing and non-stealing entirely.',
        'Alongside refraining from harm (*saṃvara-śīla*), it emphasizes actively cultivating all wholesome virtues (*kuśala-dharmasaṃgrāhaka-śīla*) and directly benefiting sentient beings (*sattvārthakriyā-śīla*).',
        'It requires taking silent vows only before Hindu temple priests.',
      ],
    correctIndex: 2,
    correctExplanation:
      'Traditionally systematized as the threefold Bodhisattva morality (*trividha-śīla*): (1) restraint from misconduct, (2) gathering wholesome qualities, and (3) compassionate service to beings—shifting ethics from purely self-protective non-harm to proactive altruism.',
    teachingTakeaway:
      'Think of the shift as *not harming* (baseline) + *developing capacity* + *actively showing up for others*.',
    distractorAnalysis: {
      1: {
        trapName: 'Antinomian Mischaracterization',
        whyTempting: 'Misreads Upāyakauśalya Sūtra’s rare extreme exceptions as blanket abolition.',
        refutation: 'Vimalakīrti, Ugraparipṛcchā, and Daśabhūmika (2nd Bhūmi *Vimalā*) enforce meticulous observance of the ten wholesome paths (*daśakuśala*).',
      },
      3: {
        trapName: 'Inter-Religious Ritual Error',
        whyTempting: 'Pure distractor.',
        refutation: 'Bodhisattva vows are taken before Buddhas, Bodhisattvas, and Buddhist preceptors.',
      },
      0: {
        trapName: 'Mercenary Merit Distortion',
        whyTempting: 'Distorts *dāna*.',
        refutation: 'Intention (*cetanā*) and emptiness govern Mahāyāna ethics, not financial sum.',
      },
    },
  },
  {
    id: 'ppm-q-105',
    number: 105,
    tier: 'Expert',
    subfield: 'bodhicitta-paramitas',
    topic: 'Dhyāna-Pāramitā Without Trance-Attachment',
    sourceAnchor: 'Vimalakīrti Ch. 3; Pañcaviṃśatisāhasrikā; Daśabhūmika (5th Bhūmi)',
    stem: 'What distinguishes Mahāyāna *dhyāna-pāramitā* from dwelling blissfully in the four form and four formless absorptions (*jhānas / samāpattis*) as taught in earlier meditation manuals?',
    options: [
      'It aims to stay permanently trapped in the sphere of neither-perception-nor-non-perception.',
      'Bodhisattvas are forbidden from closing their eyes or practicing breath awareness.',
      'Dhyāna-pāramitā consists solely of memorizing long lists of Sanskrit verbs.',
      'A Bodhisattva masters meditative absorptions without craving rebirth in subtle Brahmā or formless heavens—and uses samādhi flexibility as a springboard to manifest skillfully across conditioned realms (*pratisamlayana* in Vimalakīrti).',
    ],
    correctIndex: 3,
    correctExplanation:
      'In Vimalakīrti Ch. 3 and Pañcaviṃśatisāhasrikā, true *dhyāna* does not seek peaceful escape from sensory pain or heavenly rebirth in Brahmā worlds; anchored in *prajñā* and *karuṇā*, it cultivates unshakable stillness *inside* ordinary engagement.',
    teachingTakeaway:
      'Remember Vimalakīrti’s exact rebuke to Śāriputra: "Not showing body or mind in the triple world while still manifesting ordinary conduct—that is true meditation!"',
    distractorAnalysis: {
      1: {
        trapName: 'Anti-Meditation Caricature',
        whyTempting: 'Takes Vimalakīrti’s rebuke of Śāriputra sitting under a tree literally.',
        refutation: 'Seated *dhyāna* remains essential across Mahāyāna—what’s critiqued is *equating posture with awakening*.',
      },
      2: {
        trapName: 'Scholastic Reduction',
        whyTempting: 'Confuses study with *dhyāna*.',
        refutation: 'Grammar belongs to secular learning, not *dhyāna-pāramitā*.',
      },
      0: {
        trapName: 'Formless Heaven Trap',
        whyTempting: 'Highest *arūpa* absorption sounds like ultimate enlightenment.',
        refutation: 'Even pre-Buddhist teachers (Āḷāra Kālāma, Uddaka Rāmaputta) reached formless absorptions without attaining liberation.',
      },
    },
  },
  {
    id: 'ppm-q-106',
    number: 106,
    tier: 'Basic',
    subfield: 'lotus-ekayana-upaya',
    topic: 'Dharma-Preacher Protections & Vows in Lotus',
    sourceAnchor: 'Saddharmapuṇḍarīka Sūtra, Ch. 10, Ch. 13',
    stem: 'Why does the Lotus Sūtra repeatedly warn that upholding and preaching the sūtra in the "evil age after the Tathāgata’s extinction" will bring fierce mockery, exile, and physical beatings?',
    options: [
        'Because kings outlawed reading all books written on palm leaves.',
        'It reflects the genuine social hostility early Mahāyāna preachers (*dharmabhāṇakas*) encountered from entrenched monastic and lay critics—and reframes persecution as the purifying proof of Bodhisattva endurance.',
        'Because the Lotus Sūtra commanded monks to attack rival temples.',
        'Because preachers were required to speak only while standing upside down.',
      ],
    correctIndex: 1,
    correctExplanation:
      'Chapters 10, 13, and 20 vividly mirror real historical friction: proclaiming that *Ekayāna* supersedes traditional Śrāvaka arhatship provoked ridicule and ostracism within conservative monasteries, which the sūtra transforms into heroic *kṣānti* ("robe of forbearance, seat of emptiness").',
    teachingTakeaway:
      'Look at Lotus Ch. 10’s famous triad for preachers: *Enter the Tathāgata’s room* (great compassion), *put on the Tathāgata’s robe* (gentleness and forbearance), *sit on the Tathāgata’s seat* (emptiness of all dharmas)!',
    distractorAnalysis: {
      0: {
        trapName: 'Royal Censorship Invention',
        whyTempting: 'Political persecution trope.',
        refutation: 'Opposition came predominantly from skeptical fellow Buddhists ("arrogant monks"), not a ban on palm-leaf books.',
      },
      2: {
        trapName: 'Aggressive Militancy Inversion',
        whyTempting: 'Reverses roles of attacker and defender.',
        refutation: 'Preachers are explicitly instructed to wear the "robe of gentleness and patience," never violence.',
      },
      3: {
        trapName: 'Absurd Ascetic Spectacle',
        whyTempting: 'None.',
        refutation: 'Wholly invented.',
      },
    },
  },
  {
    id: 'ppm-q-107',
    number: 107,
    tier: 'Intermediate',
    subfield: 'lotus-ekayana-upaya',
    topic: 'Lotus Ch. 25: Universal Gate of Avalokiteśvara',
    sourceAnchor: 'Saddharmapuṇḍarīka Sūtra, Ch. 25 (Samantamukha)',
    stem: 'In Chapter 25 of the Lotus Sūtra (the *Avalokiteśvara-vikurvaṇa-nirdeśa* / Universal Gate), how does Avalokiteśvara demonstrate supreme *upāya-kauśalya* across the cosmos?',
    options: [
        'By refusing to rescue anyone who forgets exact Sanskrit pronunciation.',
        'By forcing every petitioner to move to Mount Potalaka and become a celibate monk first.',
        'By manifesting in thirty-three (and innumerable) diverse forms—Buddha, Brahmā, monk, nun, layman, laywoman, child, or dragon—tailored precisely to whatever guise each suffering being needs in order to hear Dharma and receive rescue.',
        'By manifesting exclusively as a fierce celestial warrior wielding fireballs.',
      ],
    correctIndex: 2,
    correctExplanation:
      'Chapter 25—immensely influential across all East and Inner Asian Buddhism—dramatizes *upāya* as compassionate shape-shifting empathy: Avalokiteśvara ("Perceiver of the World’s Cries" / Guanyin) responds instantly to cries of danger and takes whatever social or cosmic body frees the listener.',
    teachingTakeaway:
      'Chapter 25 makes the Lotus Sūtra’s abstract *upāya* doctrine deeply personal and accessible—showing why Avalokiteśvara later evolved across male and female forms (Guanyin/Kannon).',
    distractorAnalysis: {
      1: {
        trapName: 'Monastic Gatekeeping Error',
        whyTempting: 'Misses universal inclusivity.',
        refutation: 'Avalokiteśvara explicitly saves merchants, prisoners, travelers, and children wherever they call out.',
      },
      0: {
        trapName: 'Ritual Pedantry Trap',
        whyTempting: 'Later tantric rituals emphasize exact Sanskrit mantra pronunciation.',
        refutation: 'Lotus Ch. 25 demands only sincere single-minded calling of the Bodhisattva’s name (*ekacitta*).',
      },
      3: {
        trapName: 'Wrathful Exclusivity Error',
        whyTempting: 'Later Vajrayāna includes wrathful forms like Hayagrīva.',
        refutation: 'Lotus Ch. 25 stresses gentle, non-violent rescue across peaceful civilian, monastic, and celestial forms.',
      },
    },
  },
  {
    id: 'ppm-q-108',
    number: 108,
    tier: 'Advanced',
    subfield: 'lotus-ekayana-upaya',
    topic: 'Textual Stratification of the Lotus Sūtra',
    sourceAnchor: 'Hendrik Kern; Karashima; Saddharmapuṇḍarīka textual criticism',
    stem: 'What do philological analyses of the Lotus Sūtra’s verse (*gāthā*) versus prose strata and translation history (Dharmarakṣa 286 CE vs. Kumārajīva 406 CE) suggest about how the sūtra grew?',
    options: [
        'It developed cumulatively in distinct historical layers: core prose/verse nuclei (e.g., Chs. 2–9 on Ekayāna & Upāya) were supplemented over time by the Chapter 10–22 sections (Stūpa, Ch. 16 lifespan, Devadatta Ch. 12 added separately) and late Bodhisattva chapters like Ch. 25.',
        'The entire 28-chapter text was dictated in one sitting in China in 406 CE.',
        'Chapter 28 was written first in 300 BCE and Chapter 1 was added in 1200 CE.',
        'Kumārajīva invented the Burning House parable himself without any Sanskrit original.',
      ],
    correctIndex: 0,
    correctExplanation:
      'Modern scholarship (e.g., Karashima, Silk, Fujita) distinguishes multiple redactional strata: early Ekayāna core (roughly Chs. 2–9/10), mid-strata expansions on cosmic presence and longevity (Chs. 11, 15–16), the later insertion of the Devadatta chapter (originally an independent text merged in Chinese/Central Asian witnesses), and devotion chapters (Chs. 23–28).',
    teachingTakeaway:
      'Seeing the Lotus as an evolving *living anthology* explains why Ekayāna dominates Chs. 2–9, cosmic lifespan dominates Chs. 15–16, and Avalokiteśvara/Bhaiṣajyarāja piety crowns Chs. 23–28.',
    distractorAnalysis: {
      1: {
        trapName: 'Chinese Fabrication Myth',
        whyTempting: 'Kumārajīva’s 406 CE version is iconic.',
        refutation: 'Dharmarakṣa translated an earlier version in 286 CE, and Sanskrit manuscripts (Gilgit, Nepal, Central Asia) preserve the Indic text.',
      },
      2: {
        trapName: 'Inverted Reverse Composition',
        whyTempting: 'Random reversal.',
        refutation: 'Ch. 28 (Samantabhadra encouragement) and devotional Dhāraṇī chapters belong to the latest strata.',
      },
      3: {
        trapName: 'Translator Invention Fallacy',
        whyTempting: 'Kumārajīva took stylistic liberties for literary elegance.',
        refutation: 'The Burning House parable appears clearly in both Dharmarakṣa’s earlier Chinese and extant Sanskrit manuscripts.',
      },
    },
  },
  {
    id: 'ppm-q-109',
    number: 109,
    tier: 'Expert',
    subfield: 'lotus-ekayana-upaya',
    topic: 'The Two-Fold Structure: Trace (Shaku-mon) vs. Origin (Hon-mon)',
    sourceAnchor: 'Saddharmapuṇḍarīka Chs. 1–14 vs. Chs. 15–28 (Tiantai reading)',
    stem: 'Even before Zhiyi’s formal Tiantai classification, what dramatic doctrinal pivot occurs inside the Lotus Sūtra between its first fourteen chapters and Chapters 15–16?',
    options: [
      'Chapters 1–14 unveil the *unity of the goal* (Ekayāna: all three vehicles converge in Buddhahood), whereas Chapters 15–16 unveil the *cosmic eternity/longevity of the teacher* (Śākyamuni awakened countless kalpas ago, reframing his historical life as upāya).',
      'Chapters 1–14 teach Sukhāvatī chanting, while Chapters 15–16 reject Pure Land.',
      'Chapters 1–14 endorse Abhidharma svabhāva, while Chapters 15–16 refute Nāgārjuna.',
      'Chapters 1–14 occur in Vaiśālī, while Chapters 15–16 occur in Sri Lanka.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Chs. 2–14 answer "Where are all paths going?" (One Vehicle, Ekayāna). Chs. 15–16 pivot to "Who is the Buddha teaching this?"—reinterpreting historical Gautama at Bodh Gayā as a skillful emanation of an inconceivably ancient awakening.',
    teachingTakeaway:
      'Half 1 transforms **the Path** (Triyāna → Ekayāna); Half 2 transforms **the Buddha** (80-year mortal → immeasurable cosmic presence).',
    distractorAnalysis: {
      1: {
        trapName: 'Pure Land Substitution',
        whyTempting: 'Ch. 23–25 mention Sukhāvatī and Avalokiteśvara.',
        refutation: 'Pure Land is not the organizing axis of Chs. 1–16.',
      },
      2: {
        trapName: 'Doxographical Anachronism',
        whyTempting: 'Drops Nāgārjuna’s name.',
        refutation: 'The Lotus never endorses Abhidharma svabhāva in Chs. 1–14; Ch. 2 explicitly aligns with *dharmatā* / emptiness.',
      },
      3: {
        trapName: 'Geographic Setting Error',
        whyTempting: 'Changes location randomly.',
        refutation: 'The setting remains Vulture Peak (*Gṛdhrakūṭa*) and airborne space above it.',
      },
    },
  },
  {
    id: 'ppm-q-110',
    number: 110,
    tier: 'Basic',
    subfield: 'vimalakirti-advaya',
    topic: 'Vimalakīrti’s Critique of Śāriputra’s Worry Over Empty Chairs',
    sourceAnchor: 'Vimalakīrtinirdeśa Sūtra, Ch. 5–6',
    stem: 'When Śāriputra steps into Vimalakīrti’s completely empty bedroom and secretly wonders where thousands of visiting Bodhisattvas will sit, how does Vimalakīrti diagnose Śāriputra’s thought?',
    options: [
        '"You should have reserved seating in Vaiśālī three weeks earlier."',
        '"Only householders deserve cushioned seats; monks must stand."',
        '"Did you come here for the sake of Dharma, or did you come looking for a chair?!"',
        '"Actually the chairs are invisible because you lack third-eye powers."',
      ],
    correctIndex: 2,
    correctExplanation:
      'Vimalakīrti reads Śāriputra’s mundane preoccupation with furniture and skewers it with razor wit—reminding him that true seekers of Dharma care nothing even for their own bodies, much less furniture, before summoning 84,000 towering lion-thrones into the tiny room.',
    teachingTakeaway:
      'Notice the comedic rhythm of the Vimalakīrtinirdeśa: humor strips away solemn stiffness right before shattering ontological assumptions.',
    distractorAnalysis: {
      0: {
        trapName: 'Event-Planner Literalism',
        whyTempting: 'None.',
        refutation: 'Pure humor-trap.',
      },
      1: {
        trapName: 'Reverse Social Hierarchy',
        whyTempting: 'Plays on householder-monk tensions.',
        refutation: 'Vimalakīrti honors all visitors equally with transcendent lion-thrones.',
      },
      3: {
        trapName: 'Invisible Furniture Error',
        whyTempting: 'Recalls Jetavana invisibility.',
        refutation: 'The room really was empty of furniture first (*śūnyaṃ geham*); Vimalakīrti summons the thrones from Sumerudhvaja’s realm!',
      },
    },
  },
  {
    id: 'ppm-q-111',
    number: 111,
    tier: 'Intermediate',
    subfield: 'vimalakirti-advaya',
    topic: 'Visiting Māra’s Disguised Gift (Ch. 4)',
    sourceAnchor: 'Vimalakīrtinirdeśa Sūtra, Ch. 4 (Jagatīṃdhara flashback)',
    stem: 'In Chapter 4 of the Vimalakīrtinirdeśa, when Māra disguises himself as Śakra offering twelve thousand celestial maidens to Bodhisattva Jagatīṃdhara and Vimalakīrti intervenes, what teaching does Vimalakīrti give regarding Māra’s gift?',
    options: [
        'He curses Māra’s retinue into stone statues.',
        'He accepts the maidens himself as a "Dharma-gift," teaches them *bodhicitta* and Dharma-joy (*dharmarati*) so they refuse to return to Māra’s sensual bondage, and uses Māra’s own snare to liberate beings.',
        'He tells Māra to return with gold coins instead of maidens.',
        'He orders Jagatīṃdhara to marry all twelve thousand maidens.',
      ],
    correctIndex: 1,
    correctExplanation:
      'When Māra tries to trap Jagatīṃdhara with sensual temptation disguised as virtuous generosity, Vimalakīrti steps in ("Give them to me!"), awakens *bodhicitta* in the maidens, and teaches them that *Dharma-joy* infinitely outshines sensual pleasure—turning Māra’s own trap into an awakening vehicle.',
    teachingTakeaway:
      'Classic *upāya* judo: Vimalakīrti never flees temptation in panic; he transforms the very instrument of temptation into a Dharma assembly.',
    distractorAnalysis: {
      2: {
        trapName: 'Greed Swap',
        whyTempting: 'None.',
        refutation: 'Vimalakīrti mocks attachment to wealth as thoroughly as attachment to lust.',
      },
      0: {
        trapName: 'Wrathful Curse Fabrication',
        whyTempting: 'Mythological trope.',
        refutation: 'Vimalakīrti liberates the maidens’ minds with compassion, never harming them.',
      },
      3: {
        trapName: 'Domestic Indulgence Error',
        whyTempting: 'Misses Vimalakīrti’s point.',
        refutation: 'Even when Māra begs to take them back, Vimalakīrti says "Take them!"—yet they themselves insist on staying in Dharma-joy until Vimalakīrti equips them with *inexhaustible lamp* practice to transform Māra’s palace too!',
      },
    },
  },
  {
    id: 'ppm-q-112',
    number: 112,
    tier: 'Advanced',
    subfield: 'vimalakirti-advaya',
    topic: 'The "Inexhaustible Lamp" (Akṣayapradīpa)',
    sourceAnchor: 'Vimalakīrtinirdeśa Sūtra, Ch. 4',
    stem: 'What does Vimalakīrti’s metaphor of the "Inexhaustible Lamp" (*akṣayapradīpa*) illustrate about Dharma-sharing?',
    options: [
        'Merit decreases every time you explain emptiness to a layperson.',
        'A lamp filled with special ghee from Magadha burns forever without oxygen.',
        'Teachers should keep their best insights secret so students remain dependent.',
        'Just as one lamp lights hundreds of thousands of other lamps without losing its own brightness, awakening *bodhicitta* in others multiplies light endlessly without depleting the giver.',
      ],
    correctIndex: 3,
    correctExplanation:
      'Before sending the awakened celestial maidens back into Māra’s palace, Vimalakīrti instructs them in the *Akṣayapradīpa* teaching: sharing Dharma never diminishes the teacher’s wisdom—every newly kindled mind lights countless others across Māra’s own domain.',
    teachingTakeaway:
      'A luminous contrast to scarcity economics: Dharma-merit grows precisely by being given away.',
    distractorAnalysis: {
      1: {
        trapName: 'Physical Miracle Literalism',
        whyTempting: 'Takes lamp literally.',
        refutation: 'Explicitly explained as a simile for inspiring *bodhicitta* in others.',
      },
      2: {
        trapName: 'Closed-Fist Esotericism',
        whyTempting: 'Secretive teacher cliché.',
        refutation: 'Buddhism famously rejects the "closed fist of a teacher" (*ācāryamuṣṭi*), and *akṣayapradīpa* maximizes open sharing.',
      },
      0: {
        trapName: 'Zero-Sum Scarcity Fallacy',
        whyTempting: 'Treats merit like finite cash.',
        refutation: 'The exact opposite of the inexhaustible-lamp simile.',
      },
    },
  },
  {
    id: 'ppm-q-113',
    number: 113,
    tier: 'Expert',
    subfield: 'vimalakirti-advaya',
    topic: 'Comparing Kumārajīva (T475) and Xuanzang (T476) & Sanskrit Vimalakīrti',
    sourceAnchor: 'Vimalakīrtinirdeśa (Sanskrit Potala MS vs. T475 / T476)',
    stem: 'What important philological breakthrough occurred in 1999 regarding the Vimalakīrtinirdeśa Sūtra, previously known completely only in Chinese and Tibetan translations?',
    options: [
      'Scholars discovered Vimalakīrti was actually a pseudonym for Asoka’s son Mahinda.',
      'Archaeologists proved the Vimalakīrtinirdeśa was originally written in Latin in Alexandria.',
      'A complete palm-leaf Sanskrit manuscript of the Vimalakīrtinirdeśa was rediscovered in the Potala Palace in Lhasa (published by Taishō University), confirming the fidelity of Tibetan and Xuanzang’s translations while illuminating Kumārajīva’s literary idioms.',
      'The Sanskrit manuscript omitted the Thunderous Silence scene completely.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Long presumed lost in Sanskrit (forcing reliance on Kumārajīva’s brilliant T475, Xuanzang’s literal T476, and Tibetan), an intact Sanskrit manuscript surfaced at the Potala Palace in 1999—enabling direct comparison of Sanskrit *advaya* vocabulary against Kumārajīva’s crisp Chinese prose.',
    teachingTakeaway:
      'Knowing that a real Sanskrit Potala manuscript exists (edited 2004–2006) keeps our Suite 09 scholarship up to modern philological standards.',
    distractorAnalysis: {
      1: {
        trapName: 'Mediterranean Origin Fantasy',
        whyTempting: 'None.',
        refutation: 'Unmistakably Indian Buddhist Sanskrit.',
      },
      0: {
        trapName: 'Mauryan Conflation',
        whyTempting: 'Mahinda is famous in early Sri Lanka.',
        refutation: 'Zero connection to Vimalakīrti.',
      },
      3: {
        trapName: 'Missing Climax Myth',
        whyTempting: 'Tests whether the climax is late Chinese Chan insertion.',
        refutation: 'The thunderous silence (*tūṣṇīṃbhāva*) appears intact in Sanskrit, Tibetan, and all Chinese translations!',
      },
    },
  },
  {
    id: 'ppm-q-114',
    number: 114,
    tier: 'Basic',
    subfield: 'avatamsaka-interpenetration',
    topic: 'Who Encourages Sudhana’s Final Vows?',
    sourceAnchor: 'Gaṇḍavyūha Sūtra (Closing Section: Bhadracarī)',
    stem: 'At the conclusion of Sudhana’s pilgrimage in the Gaṇḍavyūha Sūtra, which Bodhisattva guides him into the Ten Great Vows (*Bhadracarīpraṇidhāna*) representing boundless ethical-devotional activity?',
    options: [
        'Samantabhadra ("Universal Worthy / All-Good")',
        'Devadatta',
        'Kṣitigarbha',
        'Upāli',
      ],
    correctIndex: 0,
    correctExplanation:
      'Together with Mañjuśrī (Wisdom) and Vairocana (Illuminated Reality), Samantabhadra (Compassionate Practice/Vow) completes the Avataṃsaka triad—receiving Sudhana at the end and uttering the famed *Bhadracarī* vows.',
    teachingTakeaway:
      'Memorize the Avataṃsaka triad: **Vairocana** (center) + **Mañjuśrī** (left: wisdom) + **Samantabhadra** (right: universal practice).',
    distractorAnalysis: {
      1: {
        trapName: 'Lotus Ch. 12 Crossover',
        whyTempting: 'Famous dramatic figure.',
        refutation: 'Devadatta plays no closing role in Gaṇḍavyūha.',
      },
      2: {
        trapName: 'Bodhisattva Swap',
        whyTempting: 'Kṣitigarbha is known for great hell-rescue vows.',
        refutation: 'The Gaṇḍavyūha explicitly concludes with Samantabhadra.',
      },
      3: {
        trapName: 'Śrāvaka Vinaya Swap',
        whyTempting: 'Early monk.',
        refutation: 'Not part of the Gaṇḍavyūha climax.',
      },
    },
  },
  {
    id: 'ppm-q-115',
    number: 115,
    tier: 'Intermediate',
    subfield: 'avatamsaka-interpenetration',
    topic: 'Borobudur & Visual Reception of Gaṇḍavyūha',
    sourceAnchor: 'Gaṇḍavyūha Sūtra; Javanese Borobudur Monument',
    stem: 'What monumental Asian architectural site carved hundreds of detailed stone bas-relief panels illustrating Sudhana’s pilgrimage through the Gaṇḍavyūha Sūtra across its upper galleries?',
    options: [
        'The Great Wall near Beijing',
        'Angkor Wat’s Hindu Viṣṇu galleries in Cambodia',
        'The Sāñcī Great Stūpa Gateways in Mauryan India',
        'Borobudur in Central Java (Indonesia)',
      ],
    correctIndex: 3,
    correctExplanation:
      'Built under the Śailendra dynasty (c. 8th–9th c. CE), Borobudur’s 2nd, 3rd, and 4th galleries visually trace Sudhana’s encounters across the 53 *kalyāṇamitras*, Maitreya’s Tower, and Samantabhadra’s vows—making the pilgrim physically walk the Gaṇḍavyūha upward.',
    teachingTakeaway:
      'Borobudur is literally the Gaṇḍavyūha translated into stone architecture—proof of how deeply Suite 09 shaped Southeast Asian philosophy and art.',
    distractorAnalysis: {
      1: {
        trapName: 'Hindu Monument Confusion',
        whyTempting: 'Angkor Wat is another massive SE Asian temple.',
        refutation: 'Angkor Wat originally depicted Hindu Vaiṣṇava epics (*Mahābhārata/Rāmāyaṇa*); Borobudur is the Buddhist Gaṇḍavyūha monument.',
      },
      0: {
        trapName: 'Military Architecture Error',
        whyTempting: 'Famous Asian structure.',
        refutation: 'No Gaṇḍavyūha reliefs.',
      },
      2: {
        trapName: 'Early Mauryan/Śuṅga Overlap',
        whyTempting: 'Sāñcī has gorgeous Buddhist reliefs!',
        refutation: 'Sāñcī’s gateways depict *Jātaka* tales and Śākyamuni’s life, centuries prior to the Gaṇḍavyūha.',
      },
    },
  },
  {
    id: 'ppm-q-116',
    number: 116,
    tier: 'Advanced',
    subfield: 'avatamsaka-interpenetration',
    topic: 'Simultaneous Non-Obstruction of One and Many',
    sourceAnchor: 'Buddhāvataṃsaka Sūtra (Ten Stages / Hua-yen themes)',
    stem: 'In Avataṃsaka ontology, when one single hair-pore of Samantabhadra contains infinite Buddha-fields while remaining the size of a tiny pore, what mistaken conclusion must be avoided?',
    options: [
        'Conclude that only giant cosmic beings exist while human bodies are nonexistent.',
        'Do not think the pore physically inflated or the Buddha-fields shrank to microscopic crumbs; rather, emptiness of inherent boundaries allows qualitative/relational mutual containment without altering conventional appearances.',
        'Assume the Avataṃsaka means every finite object literally weighs infinity kilograms.',
        'Conclude that spatial measurement is purely an evil hallucination planted by Indra.',
      ],
    correctIndex: 1,
    correctExplanation:
      'Avataṃsaka texts insist *neither* does the pore grow huge *nor* do the worlds shrink small—their distinct conventional proportions stay intact even as every dharma reflects and contains all others without mutual obstruction.',
    teachingTakeaway:
      'Holding *neither giant inflation nor microscopic crushing* protects Avataṃsaka from turning into crude sci-fi geometry.',
    distractorAnalysis: {
      3: {
        trapName: 'Demonized Perception Error',
        whyTempting: 'Blames Indra due to Indra’s Net.',
        refutation: 'Indra’s Net is a positive metaphor of awakened interconnection, not demonic deception.',
      },
      2: {
        trapName: 'Physicalist Mass Confusion',
        whyTempting: 'Imports Newtonian mass.',
        refutation: 'Containment here is non-obstructed *dharmadhātu* relationality, not physical stacking.',
      },
      0: {
        trapName: 'Macro-Only Reduction',
        whyTempting: 'Focuses on cosmic scale.',
        refutation: 'The miracle equally honors the tiny hair-pore and single dust mote.',
      },
    },
  },
  {
    id: 'ppm-q-117',
    number: 117,
    tier: 'Expert',
    subfield: 'avatamsaka-interpenetration',
    topic: 'Avataṃsaka "All-in-One" vs. Śrāvaka "Serial Progress"',
    sourceAnchor: 'Daśabhūmika; Buddhāvataṃsaka ("Initial Mind Is Perfect Awakening")',
    stem: 'How does the Avataṃsaka Sūtra maintain a dialectical tension between *gradual ten-bhūmi progression* (Daśabhūmika) and its famous declaration that "at the first generation of bodhicitta, one already attains perfect awakening" (*prathamacittotpāda*)?',
    options: [
      'Because two contradictory editors forgot to check each other’s chapters.',
      'Because past, present, and future interpenetrate non-linearly in the *dharmadhātu*, the seed of initial *bodhicitta* already contains and reflects the fruit of Buddhahood—yet conventionally the Bodhisattva still walks step by step across all ten bhūmis to manifest it fully.',
      'Because once you arouse bodhicitta on Monday, you should quit all ethical discipline by Tuesday.',
      'Because the Daśabhūmika was written for dogs while the rest of Avataṃsaka was written for gods.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In Avataṃsaka’s temporal interpenetration ("one moment encompasses infinite kalpas"), cause (*bodhicitta*) and fruition (*samyaksaṃbodhi*) mutually include one another—giving profound confidence from Day One without canceling the ten-stage ethical and contemplative training.',
    teachingTakeaway:
      'This exact Avataṃsaka paradox ("first mind = full Buddhahood" + "10 progressive bhūmis") fueled centuries of East Asian sudden-vs.-gradual debates!',
    distractorAnalysis: {
      0: {
        trapName: 'Editorial Clumsiness Reduction',
        whyTempting: 'The Avataṃsaka *was* compiled from originally independent texts like Daśabhūmika and Gaṇḍavyūha.',
        refutation: 'Even recognizing composite compilation, the shared Avataṃsaka redaction deliberately weaves temporal mutual containment (*trikāla* in one thought) throughout.',
      },
      2: {
        trapName: 'Sudden-Laziness Fallacy',
        whyTempting: 'If initial mind = Buddhahood, why practice?',
        refutation: 'The same Avataṃsaka explicitly prescribes Samantabhadra’s endless vows and ten stages of tireless service.',
      },
      3: {
        trapName: 'Absurd Audience Fiction',
        whyTempting: 'None.',
        refutation: 'Pure distractor.',
      },
    },
  },
  {
    id: 'ppm-q-118',
    number: 118,
    tier: 'Basic',
    subfield: 'pure-land-trikaya',
    topic: 'Who Narrated the Larger Sukhāvatīvyūha?',
    sourceAnchor: 'Larger Sukhāvatīvyūha Sūtra (Opening & Closing)',
    stem: 'In the Larger Sukhāvatīvyūha Sūtra, which two companions of Śākyamuni receive the discourse about Dharmākara’s 48 vows and Amitābha’s western Pure Land?',
    options: [
        'Vimalakīrti and the Goddess',
        'Nāgārjuna and Vasubandhu',
        'King Kali and Subhūti',
        'Ānanda and Maitreya (with Ānanda initially marveling at Śākyamuni’s radiant complexion before hearing the story of Dharmākara)',
      ],
    correctIndex: 3,
    correctExplanation:
      'The Larger Sukhāvatīvyūha opens with Ānanda asking why Śākyamuni’s face shines with extraordinary radiance, prompting the Buddha to recount Dharmākara’s 48 vows—and concludes by entrusting the sūtra to Maitreya, future Buddha.',
    teachingTakeaway:
      'Notice the continuity across Mahāyāna genres: Ānanda (memory of oral Nikāyas) + Maitreya (next historical Buddha) anchor Sukhāvatī inside the main Vulture Peak lineage.',
    distractorAnalysis: {
      0: {
        trapName: 'Wrong Sūtra Duo',
        whyTempting: 'Famous Suite 09 pair.',
        refutation: 'Belongs to *Vimalakīrtinirdeśa*.',
      },
      2: {
        trapName: 'Diamond Sūtra Crossover',
        whyTempting: 'Subhūti and King Kali appear in Vajracchedikā §14.',
        refutation: 'Not the interlocutors of the Larger Sukhāvatīvyūha.',
      },
      1: {
        trapName: 'Scholastic Master Anachronism',
        whyTempting: 'Both Nāgārjuna and Vasubandhu wrote influential treatises praising Amitābha later.',
        refutation: 'They were post-canonical Indian philosophers, not dialogue characters inside the sūtra.',
      },
    },
  },
  {
    id: 'ppm-q-119',
    number: 119,
    tier: 'Intermediate',
    subfield: 'pure-land-trikaya',
    topic: 'Two Truths / Two Levels in Trikāya: Svābhāvika vs. Dharmakāya',
    sourceAnchor: 'Trikāya Systematic Terminology',
    stem: 'In Indian Mahāyāna buddhology, what does the distinction between Nirmāṇakāya and Saṃbhogakāya depend upon?',
    options: [
        'The spiritual capacity and purity of the observers: Saṃbhogakāya manifests exclusively to advanced (Ārya) Bodhisattvas in pure realms, whereas Nirmāṇakāya appears across impure realms to ordinary beings, Śrāvakas, and beginner Bodhisattvas.',
        'Saṃbhogakāya appears only during daytime while Nirmāṇakāya appears only at midnight.',
        'Nirmāṇakāya is made of stone whereas Saṃbhogakāya is made of bronze.',
        'Saṃbhogakāya exists solely in Sri Lanka while Nirmāṇakāya exists solely in Tibet.',
      ],
    correctIndex: 0,
    correctExplanation:
      'Both Saṃbhogakāya and Nirmāṇakāya are *rūpakāya* ("form bodies" grounded in Dharmakāya), differentiated by audience and soteriological function: transcendent radiant form teaching pure-land Bodhisattvas vs. mortal historical form teaching ordinary conditioned beings.',
    teachingTakeaway:
      'Remember the two-step division: **Trikāya** = 1 Reality Body (*Dharmakāya*) + 2 Form Bodies (*Rūpakāya*: *Saṃbhogakāya* for advanced Bodhisattvas, *Nirmāṇakāya* for everyone).',
    distractorAnalysis: {
      1: {
        trapName: 'Arbitrary Diurnal Split',
        whyTempting: 'None.',
        refutation: 'Pure distractor.',
      },
      2: {
        trapName: 'Sculptural Material Confusion',
        whyTempting: 'Connects to iconographic art.',
        refutation: 'Buddhological bodies are living dimensions of awakening, not metal/stone statues.',
      },
      3: {
        trapName: 'Regional Geography Error',
        whyTempting: 'Names famous Buddhist countries.',
        refutation: 'Trikāya is a pan-Mahāyāna doctrine describing cosmic-historical dimensions universally.',
      },
    },
  },
  {
    id: 'ppm-q-120',
    number: 120,
    tier: 'Advanced',
    subfield: 'pure-land-trikaya',
    topic: 'Pratyutpanna Samādhi’s Three Prerequisites & Mind-Only Simile',
    sourceAnchor: 'Pratyutpannabuddhasaṃmukhāvasthitasamādhi Sūtra, Ch. 2–3',
    stem: 'In the Pratyutpanna Samādhi Sūtra (T418), what classic simile does the text use to explain how a meditator sees Amitābha face-to-face without physically flying to the western universe?',
    options: [
        'Ingesting sacred soma juice to separate spirit from flesh.',
        'An eagle carrying the meditator’s soul through the upper atmosphere.',
        'A dreamer seeing a distant city or a person staring into clear water or a mirror—demonstrating that just as dream images appear vividly without traveling anywhere externally, the visualized Buddha appears through concentrated mind-emptiness.',
        'Opening a secret underground tunnel from Rājagṛha to Persia.',
      ],
    correctIndex: 2,
    correctExplanation:
      'Ch. 3 uses dream, mirror, and clear-water reflections to analyze the visionary encounter: "The Buddhas do not come here, nor do I go there"—the three realms are conditioned by mind, and realizing the vision’s dream-like emptiness grants *anutpattika-dharma-kṣānti*.',
    teachingTakeaway:
      'Note how *Pratyutpanna* uses mirror/dream similes *positively* (for meditative encounter) and *analytically* (to prevent reifying the vision).',
    distractorAnalysis: {
      1: {
        trapName: 'Astral Travel Projection',
        whyTempting: 'Mystical soul-flight tropes exist in other traditions.',
        refutation: 'The sūtra explicitly denies any substantial soul traveling across space ("I do not go there").',
      },
      3: {
        trapName: 'Literal Tunnel Fiction',
        whyTempting: 'None.',
        refutation: 'Purely invented.',
      },
      0: {
        trapName: 'Vedic Soma Intrusion',
        whyTempting: 'Soma produces Vedic visions.',
        refutation: 'Pratyutpanna explicitly prescribes sober *śīla*, fasting/vigilance, and seven-day single-minded meditation.',
      },
    },
  },
  {
    id: 'ppm-q-121',
    number: 121,
    tier: 'Expert',
    subfield: 'pure-land-trikaya',
    topic: 'Why Dharmakāya Does Not "Die" When Śākyamuni Enters Parinirvāṇa',
    sourceAnchor: 'Suvarṇaprabhāsottama Ch. 3; Lotus Ch. 16; Vajracchedikā §26',
    stem: 'Which synthesis accurately unifies the buddhology of Vajracchedikā §26, Lotus Ch. 16, and Suvarṇaprabhāsottama Ch. 3 without collapsing into eternalist theism?',
    options: [
      'Because Dharmakāya is empty, Nirmāṇakāya teachings like the Four Noble Truths are false illusions to ignore.',
      'Dharmakāya is an invisible elderly monarch resting on a throne inside the moon.',
      'Śākyamuni never actually lived in India at all; all three texts reject historical existence.',
      'True Buddhahood is *dharmatā* (unconditioned suchness/emptiness, Dharmakāya), which neither arises nor ceases; therefore historical birth and parinirvāṇa belong strictly to compassionate Nirmāṇakāya appearances rather than destroying reality or implying an eternal personal creator-god.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Uniting all three sūtras: Dharmakāya = *dharmatā* (empty, non-arising reality-body, never an anthropomorphic deity); Nirmāṇakāya = compassionate historical teaching body (valid conventionally, never empty fraud); Saṃbhogakāya = radiant merit-fruit teaching Bodhisattvas.',
    teachingTakeaway:
      'This single synthesis protects Mahāyāna buddhology against BOTH *Christianizing eternalism* (making Dharmakāya a personal God) and *radical docetic nihilism* (making history meaningless).',
    distractorAnalysis: {
      1: {
        trapName: 'Anthropomorphic Monarch Trap',
        whyTempting: 'Turns Dharmakāya into a supreme person.',
        refutation: 'Dharmakāya is non-conceptual suchness (*tathatā*), not an invisible king.',
      },
      2: {
        trapName: 'Historical Mythicism Error',
        whyTempting: 'Misreads "upāya display" as "never appeared."',
        refutation: 'Nirmāṇakāya truly appeared conventionally in Indian history.',
      },
      0: {
        trapName: 'Devaluing Nirmāṇakāya Teaching',
        whyTempting: 'Elevates ultimate above conventional.',
        refutation: 'Only through Nirmāṇakāya Dharma-teaching do ordinary beings ever enter the path toward Dharmakāya!',
      },
    },
  },
  {
    id: 'ppm-q-122',
    number: 122,
    tier: 'Basic',
    subfield: 'origins-historiography',
    topic: 'Role of Women & Nuns in Mahāyāna Inscriptions',
    sourceAnchor: 'Gregory Schopen, Epigraphic Studies',
    stem: 'What did Gregory Schopen’s survey of Indian Gupta-era Mahāyāna inscriptions reveal about female monastics (*śākyabhikṣuṇīs*)?',
    options: [
        'Women were completely barred from donating Buddha images in Gupta India.',
        'Ordained nuns (*śākyabhikṣuṇīs*) actively participated as religious donors using the exact same Mahāyāna dedication formula ("for all beings’ attainment of supreme knowledge") alongside monks.',
        'Every single Mahāyāna inscription in India was carved exclusively by queens.',
        'Nuns rejected Mahāyāna entirely to preserve Sarvāstivāda.',
      ],
    correctIndex: 1,
    correctExplanation:
      'Just as monks used *śākyabhikṣu*, ordained nuns styled themselves *śākyabhikṣuṇī* in Indian inscriptions (e.g., at Mathurā and elsewhere), showing female monastic involvement inside early institutional Mahāyāna.',
    teachingTakeaway:
      'Epigraphy restores real historical *bhikṣuṇīs* beside literary women like the Goddess and Nāga Princess.',
    distractorAnalysis: {
      0: {
        trapName: 'Total Exclusion Myth',
        whyTempting: 'Assumes rigid patriarchal erasure.',
        refutation: 'Stone inscriptions directly bear female monastic donor names.',
      },
      2: {
        trapName: 'Royal Exclusivity Error',
        whyTempting: 'Overstates elite patronage.',
        refutation: 'Over 70% of Mahāyāna votive inscriptions came from monastics (monks and nuns), not exclusively queens.',
      },
      3: {
        trapName: 'False Sectarian Divide',
        whyTempting: 'Fabricates gendered schism.',
        refutation: 'Disproved by surviving *śākyabhikṣuṇī* inscriptions.',
      },
    },
  },
  {
    id: 'ppm-q-123',
    number: 123,
    tier: 'Intermediate',
    subfield: 'prajnaparamita-core',
    topic: 'Kumārajīva’s Role in East Asian Reception',
    sourceAnchor: 'Kumārajīva translations (T223, T227, T235, T262, T475)',
    stem: 'Why did Kumārajīva’s early 5th-century Chang’an translations (of the Diamond Sūtra, Lotus Sūtra, Vimalakīrtinirdeśa, and 8k/25k Prajñāpāramitā) become the undisputed literary standard across East Asia even after Xuanzang’s more literal translations appeared two centuries later?',
    options: [
        'Because Kumārajīva wrote in classical Tibetan rather than Chinese.',
        'Because Xuanzang’s translations were burned by Tang emperors.',
        'Kumārajīva’s team prioritized luminous, idiomatic, philosophically natural Chinese prose and rhythmic clarity that captured the rhetorical spirit of Mahāyāna sūtras, whereas Xuanzang’s hyper-literal scholastic style felt denser.',
        'Because Xuanzang omitted the Lotus Sūtra and Vimalakīrti entirely.',
      ],
    correctIndex: 2,
    correctExplanation:
      'Kumārajīva (working in Chang’an 401–413 CE with brilliant Chinese stylists like Sengzhao) forged an unmatched Chinese philosophical idiom—so even though Xuanzang translated the Diamond, Heart, and Vimalakīrti with Sanskrit precision, East Asian devotion and Chan/Tiantai overwhelmingly memorized Kumārajīva’s versions.',
    teachingTakeaway:
      'Remember the two exceptions: for the **Heart Sūtra**, *Xuanzang’s* crisp 260-character version became standard; for **Diamond, Lotus, and Vimalakīrti**, *Kumārajīva’s* reign supreme!',
    distractorAnalysis: {
      1: {
        trapName: 'Censorship Fabrication',
        whyTempting: 'Tang politics had occasional purges.',
        refutation: 'Tang emperors actually patronized Xuanzang lavishly.',
      },
      0: {
        trapName: 'Language Misattribution',
        whyTempting: 'Kuqa (Kucha) is Central Asian.',
        refutation: 'Kumārajīva was Kuchean-Indian and translated into *Classical Chinese*.',
      },
      3: {
        trapName: 'Omission Error',
        whyTempting: 'Xuanzang focused heavily on Yogācāra.',
        refutation: 'Xuanzang *did* translate the Vimalakīrti (T476), Diamond (inside T220), and Heart Sūtra (T251)—never the Lotus Sūtra, though.',
      },
    },
  },
  {
    id: 'ppm-q-124',
    number: 124,
    tier: 'Intermediate',
    subfield: 'bodhicitta-paramitas',
    topic: 'Upāya Without Emptiness vs. With Emptiness',
    sourceAnchor: 'Aṣṭasāhasrikā Ch. 1–2, 20; Vimalakīrti Ch. 5',
    stem: 'How does *prajñā* prevent *bodhicitta* and active compassion from collapsing into paternalistic burnout or savior-complex egoism?',
    options: [
        'Prajñā strips away reified notions of "me as noble rescuer," "helpless inferior victims," and fixed outcomes—enabling sustained, joyful engagement free of resentment when beings resist help.',
        'Prajñā convinces the Bodhisattva that beings deserve their suffering.',
        'Prajñā commands the Bodhisattva to stop helping others after ten years.',
        'Prajñā hides suffering behind pleasurable trance states.',
      ],
    correctIndex: 0,
    correctExplanation:
      'Through *tri-maṇḍala-pariśuddhi* and *anupalambha*, wisdom dissolves ego-investment in gratitude, praise, or rapid victory—allowing compassion to endure across aeons without bitterness or burnout.',
    teachingTakeaway:
      'Egoistic altruism burns out because it secretly craves validation; emptiness-grounded compassion is sustainable because there is no ego keeping score.',
    distractorAnalysis: {
      1: {
        trapName: 'Callous Karma-Blaming',
        whyTempting: 'Misapplies karma fatally.',
        refutation: 'Compassion always responds to suffering regardless of past karma.',
      },
      2: {
        trapName: 'Time-Limit Fabrication',
        whyTempting: 'None.',
        refutation: 'Bodhisattva vows endure as long as space and sentient beings remain.',
      },
      3: {
        trapName: 'Escapist Anesthesia',
        whyTempting: 'Confuses emptiness with pleasant numbness.',
        refutation: 'Wisdom sees suffering clearly without ego-recoil.',
      },
    },
  },
  {
    id: 'ppm-q-125',
    number: 125,
    tier: 'Advanced',
    subfield: 'lotus-ekayana-upaya',
    topic: 'Why Prabhūtaratna’s Stūpa Must Be Opened by Śākyamuni',
    sourceAnchor: 'Saddharmapuṇḍarīka Sūtra, Ch. 11 (Stūpasaṃdarśana)',
    stem: 'In Lotus Chapter 11, why must Śākyamuni gather all his countless emanated Buddhas from the ten directions and purify multiple world-systems before opening the giant jeweled stūpa of Prabhūtaratna?',
    options: [
      'To visually demonstrate that all Buddhas across cosmic space are emanations of Śākyamuni’s single awakened reality sharing one unified Ekayāna truth—uniting past (Prabhūtaratna), present (Śākyamuni), and omnipresent Buddha-fields.',
      'Because the stūpa door had rusted shut over millions of years.',
      'Because Prabhūtaratna refused to talk to fewer than ten billion witnesses.',
      'To prove that celestial jewels weigh more than earth.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Before Prabhūtaratna’s stūpa opens, Śākyamuni transforms vast dirty realms into pure lands and recalls his own *nirmāṇakāya* emanation-Buddhas from infinite directions—demonstrating buddhological unity across space and time before sharing Prabhūtaratna’s seat.',
    teachingTakeaway:
      'Ch. 11’s gathering of emanation-Buddhas already performs *Trikāya* logic visually before the word *Trikāya* is even coined!',
    distractorAnalysis: {
      1: {
        trapName: 'Mechanical Literalism',
        whyTempting: 'None.',
        refutation: 'Cosmic jeweled stūpas symbolize Dharma-truth, not physical hardware.',
      },
      2: {
        trapName: 'Vanity-Audience Distortion',
        whyTempting: 'Mistakes pedagogical assembly for ego.',
        refutation: 'Prabhūtaratna specifically wished his *emanation-brothers* to witness the Lotus Sūtra’s integrity.',
      },
      3: {
        trapName: 'Physical Weight Silliness',
        whyTempting: 'None.',
        refutation: 'Pure distractor.',
      },
    },
  },
  {
    id: 'ppm-q-126',
    number: 126,
    tier: 'Basic',
    subfield: 'vimalakirti-advaya',
    topic: 'True Assembly of Vimalakīrti vs. Formal Monastic Ordination',
    sourceAnchor: 'Vimalakīrtinirdeśa Sūtra, Ch. 4 (Bodhicitta & Pravrajyā)',
    stem: 'When young Licchavi nobles ask Vimalakīrti how to "go forth" into renunciation (*pravrajyā*), what does he teach them constitutes authentic renunciation?',
    options: [
        'Throwing away one’s clothes and living naked in Vaiśālī’s market square.',
        'Memorizing only the financial contracts of the Licchavi republic.',
        'Generating the supreme mind of awakening (*bodhicitta*), freeing oneself from attachment, envy, and self-views, and cultivating the pāramitās—regardless of external social station.',
        'Shaving one’s head while continuing to despise poor beggars.',
      ],
    correctIndex: 2,
    correctExplanation:
      'In Ch. 4, Vimalakīrti tells the youths that *generating anuttarā samyaksaṃbodhi-citta IS true going forth*—redefining *pravrajyā* inwardly around non-clinging and universal compassion rather than mere tonsure.',
    teachingTakeaway:
      'Notice the symmetry with Vimalakīrti Ch. 3: robes without inner detachment aren’t true monkhood, and inner *bodhicitta* fulfills the spirit of renunciation even in lay life.',
    distractorAnalysis: {
      0: {
        trapName: 'Jain/Ājīvika Naked Asceticism',
        whyTempting: 'Other ancient Indian śramaṇas practiced sky-clad nudity.',
        refutation: 'Buddhism strictly rejected extreme nudity.',
      },
      1: {
        trapName: 'Civic Commerce Misreading',
        whyTempting: 'Vimalakīrti handles worldly affairs skillfully.',
        refutation: 'He handles business only as *upāya* without greed, never substituting commerce for Dharma.',
      },
      3: {
        trapName: 'Hypocritical Formalism',
        whyTempting: 'Exact opposite of Vimalakīrti’s teaching.',
        refutation: 'External tonsure paired with inner arrogance is precisely what Vimalakīrti mocks.',
      },
    },
  },
  {
    id: 'ppm-q-127',
    number: 127,
    tier: 'Intermediate',
    subfield: 'avatamsaka-interpenetration',
    topic: 'Ten Stages of Dedication (*Pariṇāmanā*) in Avataṃsaka',
    sourceAnchor: 'Buddhāvataṃsaka Sūtra (Ten Dedications Chapter)',
    stem: 'In the Avataṃsaka’s vast chapter on the Ten Dedications (*Daśapariṇāmanā*), what makes Bodhisattva dedication of merit structurally endless?',
    options: [
        'Because merit earns compound financial interest inside Vairocana’s vault.',
        'Because every tiny wholesome deed is dedicated equally to all beings across empty *dharmadhātu* without favoring kin over enemies or grasping at merit as private property.',
        'Because Bodhisattvas dedicate merit solely to preserve royal dynasties.',
        'Because only ten individual prayers are permitted per lifetime.',
      ],
    correctIndex: 1,
    correctExplanation:
      'The Ten Dedications chapter (*Vajradhvaja*) weaves emptiness, impartiality, and infinite scope together: even a single modest good act is united with *tathatā* and offered universally for every being’s awakening—illustrating "one in all" ethically.',
    teachingTakeaway:
      'Ethics in Avataṃsaka follows the same holographic law as its ontology: one tiny sincere act dedicated to all reaches the whole Dharmadhātu.',
    distractorAnalysis: {
      2: {
        trapName: 'Dynastic Statecraft Narrowing',
        whyTempting: 'Later East Asian rulers *did* sponsor Avataṃsaka rituals for state protection.',
        refutation: 'In the sūtra itself, dedication encompasses *all sentient beings* universally, never dynastic exclusivity.',
      },
      0: {
        trapName: 'Mercantile Metaphor Literalism',
        whyTempting: 'Uses economic imagery.',
        refutation: 'Merit expands by *non-possessive universalization*, not interest banking.',
      },
      3: {
        trapName: 'Numerical Misreading of "Ten"',
        whyTempting: 'Ten Dedications = ten chapters/modes.',
        refutation: 'The number ten represents *totality/completeness* of modes of dedication, not a lifetime quota.',
      },
    },
  },
  {
    id: 'ppm-q-128',
    number: 128,
    tier: 'Advanced',
    subfield: 'pure-land-trikaya',
    topic: 'Akṣobhya’s Vow Against Anger in Abhirati',
    sourceAnchor: 'Akṣobhyavyūha Sūtra (Lokakṣema T313)',
    stem: 'What foundational personal vow characterizes the Bodhisattva career of Akṣobhya ("The Imperturbable") before he awakens his eastern pure land Abhirati?',
    options: [
        'To live exclusively in an underwater palace.',
        'Never to speak a single word to any monastic disciple.',
        'To abolish all six pāramitās except generosity.',
        'Never to harbor a single thought of anger, malice, or ill-will toward any sentient being from the moment of generating *bodhicitta* onward—no matter how violently provoked.',
      ],
    correctIndex: 3,
    correctExplanation:
      'Akṣobhya’s very name ("Unshakable/Imperturbable") derives from his heroic vow never to feel anger (*dveṣa*) or revulsion toward any being—modeling severe, self-disciplined *kṣānti* and forest-ascetic rigor as the prerequisite for his pure Buddha-field Abhirati.',
    teachingTakeaway:
      'Notice the sharp temperamental contrast among early Pure Land ideals: **Akṣobhya** = heroic unshakable *kṣānti* & ascetic rigor; **Amitābha** = oceanic accessibility & welcoming light.',
    distractorAnalysis: {
      1: {
        trapName: 'Silent-Vow Misattribution',
        whyTempting: 'Confuses Akṣobhya with later silent ascetic traditions.',
        refutation: 'Akṣobhya actively teaches Dharma in Abhirati.',
      },
      2: {
        trapName: 'Pāramitā Reduction Error',
        whyTempting: 'None.',
        refutation: 'Akṣobhya practices all six pāramitās rigorously, especially patience and morality.',
      },
      0: {
        trapName: 'Nāga-Palace Crossover',
        whyTempting: 'Nāgas dwell underwater.',
        refutation: 'Abhirati is an eastern celestial/purified Buddha-field, not a submarine Nāga realm.',
      },
    },
  },
  {
    id: 'ppm-q-129',
    number: 129,
    tier: 'Expert',
    subfield: 'origins-historiography',
    topic: 'Jan Nattier’s "Self-Power / Ascetic" Reading of Ugraparipṛcchā',
    sourceAnchor: 'Jan Nattier, A Few Good Men (2003)',
    stem: 'In Jan Nattier’s landmark study of the *Ugraparipṛcchā Sūtra*, how does the sūtra treat ordinary Śrāvaka monks versus Bodhisattvas?',
    options: [
      'It teaches that every lay merchant is automatically superior to all monastics.',
      'It demands the immediate execution of all Śrāvaka monks.',
      'Surprisingly, the Ugraparipṛcchā displays little hostility toward Śrāvakas, assumes shared monastic life, and views the Bodhisattva path not as a mass popular religion replacing monasticism, but as an exceedingly rare, demanding elite calling pursued by "a few good men" alongside ordinary monastics.',
      'It claims that the Lotus Sūtra is superior to the Ugraparipṛcchā.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Nattier demonstrated that early texts like the Ugraparipṛcchā lack the triumphalist anti-Śrāvaka polemic of later sūtras; they treat Bodhisattvas as a tiny, intensely committed ascetic vanguard within the wider Buddhist community.',
    teachingTakeaway:
      'Remember Nattier’s striking title *A Few Good Men*: early Mahāyāna began as a *rare demanding elite vocation*, NOT a mass populist shortcut!',
    distractorAnalysis: {
      1: {
        trapName: 'Violent Sectarian Projection',
        whyTempting: 'Assumes bitter persecution.',
        refutation: 'Early texts show respectful coexistence inside shared monasteries.',
      },
      0: {
        trapName: 'Lay Triumphalism',
        whyTempting: 'Ugra is indeed a householder.',
        refutation: 'Even after instructing Ugra on lay ethics, the Buddha explicitly tells him full perfection demands leaving home for forest asceticism.',
      },
      3: {
        trapName: 'Self-Subordinating Anachronism',
        whyTempting: 'Mentions famous sūtra.',
        refutation: 'The Ugraparipṛcchā makes no reference to the Lotus Sūtra.',
      },
    },
  },
  {
    id: 'ppm-q-130',
    number: 130,
    tier: 'Intermediate',
    subfield: 'prajnaparamita-core',
    topic: 'Why Prajñāpāramitā Uses Negative Prefixes',
    sourceAnchor: 'Heart Sūtra; Vajracchedikā; Aṣṭasāhasrikā',
    stem: 'In the Heart Sūtra’s assertion that emptiness contains "no birth, no cessation, no defilement, no purity, no increase, no decrease," what conceptual error is this triad of paired negations eliminating?',
    options: [
        'Temporal/value dualisms applied to ultimate reality (*dharmatā*): emptiness neither gets dirtied in saṃsāra nor "cleaned up" at enlightenment, nor grows larger or smaller.',
        'Arithmetic operations in monastic bookkeeping.',
        'Physical hygiene rules in the Vinaya.',
        'The distinction between virtuous and harmful actions in conventional ethics.',
      ],
    correctIndex: 0,
    correctExplanation:
      'Applied to all dharmas’ *śūnyatā-lakṣaṇa* ("mark of emptiness"), the sixfold negation—not born/not ceasing, not stained/not pure, not decreasing/not increasing—prevents treating emptiness as a finite substance that fluctuates over time or gains/loses parts.',
    teachingTakeaway:
      'Notice the sixfold symmetry: ontological (arising/ceasing), axiological (stained/pure), quantitative (decreasing/increasing).',
    distractorAnalysis: {
      1: {
        trapName: 'Literal Accounting Confusion',
        whyTempting: '"Increase/decrease" sounds numerical.',
        refutation: 'Refers to whether ultimate emptiness grows when beings awaken or shrinks when beings remain deluded.',
      },
      2: {
        trapName: 'Vinaya Hygiene Literalism',
        whyTempting: '"Defilement/purity" (*mala/vimala*) has physical senses.',
        refutation: 'Used metaphysically for kleśa-staining vs. purification of essential nature.',
      },
      3: {
        trapName: 'Conventional Ethics Erasure',
        whyTempting: 'Classic nihilist trap.',
        refutation: 'Conventional karmic cause-and-effect remains intact even while *dharmatā* itself neither increases nor decreases.',
      },
    },
  },
  {
    id: 'ppm-q-131',
    number: 131,
    tier: 'Advanced',
    subfield: 'prajnaparamita-core',
    topic: 'Why Even "Buddha" Is Included in Empty Dharmas',
    sourceAnchor: 'Aṣṭasāhasrikā Ch. 1–2; Vajracchedikā §17, §26',
    stem: 'In Aṣṭasāhasrikā Ch. 2, Subhūti tells the astonished gods that even a Tathāgata—and even nirvāṇa—is like a magical illusion or dream (*māyopama*). Why didn’t the gods’ horrified question ("Could there be anything beyond nirvāṇa?!") force Subhūti to carve out an exception?',
    options: [
        'Because the gods were actually Hindus mocking Buddhism.',
        'Because Subhūti secretly despised the Buddha and wanted to shock the gods.',
        'Because Subhūti temporarily forgot the doctrine of nirvāṇa.',
        'Because carving out *any* dharma with independent *svabhāva* (even Buddhahood or nirvāṇa) would immediately restore the very essentialism Prajñāpāramitā dismantles—so Subhūti replies that *even if* there were a dharma surpassing nirvāṇa, it too would be illusion-like.',
      ],
    correctIndex: 3,
    correctExplanation:
      'This famous exchange in Aṣṭasāhasrikā Ch. 2 marks the absolute peak of consistency in Prajñāpāramitā: emptiness allows *zero* unempty exceptions. Even nirvāṇa is dependently designated rather than a rigid self-existent block.',
    teachingTakeaway:
      'Remember Subhūti’s fearless reply: "Even if there were any dharma exceeding nirvāṇa, I would declare it too to be like an illusion, like a dream!"',
    distractorAnalysis: {
      1: {
        trapName: 'Disrespect Fabrication',
        whyTempting: 'Statements sound irreverent to pious ears.',
        refutation: 'Calling nirvāṇa *māyopama* honors the Buddha’s deepest anti-essentialism.',
      },
      0: {
        trapName: 'Inter-Religious Misattribution',
        whyTempting: 'Devaputras resemble Indian gods.',
        refutation: 'The gods here are devout Buddhist devas anxious about losing nirvāṇa’s reality.',
      },
      2: {
        trapName: 'Memory Lapse Excuse',
        whyTempting: 'None.',
        refutation: 'Subhūti speaks with deliberate, crystal-clear philosophical rigor.',
      },
    },
  },
  {
    id: 'ppm-q-132',
    number: 132,
    tier: 'Basic',
    subfield: 'bodhicitta-paramitas',
    topic: 'Relative vs. Ultimate Bodhicitta',
    sourceAnchor: 'Aṣṭasāhasrikā Ch. 1; Bodhisattvayāna synthesis',
    stem: 'How do Mahāyāna traditions distinguish *relative* (conventional) bodhicitta from *ultimate* bodhicitta?',
    options: [
        'Relative bodhicitta rejects compassion while ultimate rejects wisdom.',
        'Relative bodhicitta is the compassionate vow and active practice to liberate all beings toward Buddhahood, whereas ultimate bodhicitta is direct non-conceptual insight into the emptiness of self, beings, and awakening.',
        'Relative bodhicitta is for laypeople, whereas ultimate is solely for gods.',
        'Relative bodhicitta applies only to family relatives, whereas ultimate applies to strangers.',
      ],
    correctIndex: 1,
    correctExplanation:
      'Using the Two Truths framework, relative (*saṃvṛti*) bodhicitta motivates loving aspiration and the six pāramitās in the conventional world, while ultimate (*paramārtha*) bodhicitta directly realizes non-dual emptiness—each protecting the other from distortion.',
    teachingTakeaway:
      'Two Truths applied to heart and mind: relative bodhicitta = limitless love in action; ultimate bodhicitta = limitless emptiness without clinging.',
    distractorAnalysis: {
      3: {
        trapName: 'Kinship Pun Confusion',
        whyTempting: 'Plays on the English word "relative."',
        refutation: '"Relative" translates *saṃvṛti* (conventional), never blood relatives.',
      },
      2: {
        trapName: 'Status Segregation Error',
        whyTempting: 'Misapplies hierarchy.',
        refutation: 'Both dimensions belong to every serious Bodhisattva’s cultivation.',
      },
      0: {
        trapName: 'Inverted Definition',
        whyTempting: 'Scrambles definitions.',
        refutation: 'Relative emphasizes *compassionate resolve*; ultimate emphasizes *emptiness-wisdom*.',
      },
    },
  },
  {
    id: 'ppm-q-133',
    number: 133,
    tier: 'Intermediate',
    subfield: 'bodhicitta-paramitas',
    topic: 'Four Means of Attracting Beings (Catvāri Saṃgrahavastūni)',
    sourceAnchor: 'Aṣṭasāhasrikā; Daśabhūmika; Vimalakīrti',
    stem: 'Alongside the six pāramitās for personal maturation, what four relational practices (*saṃgrahavastūni* / "four means of gathering beings") do early Mahāyāna sūtras prescribe for Bodhisattvas interacting in society?',
    options: [
      'Isolation, silence, fasting, and geographic exile',
      'Generosity (dāna), kind/helpful speech (priyavāditā), beneficial conduct (arthacaryā), and consistency/identifying with others’ condition (samānārthatā)',
      'Debate victory, temple taxation, royal decree, and secrecy',
      'Singing, astrology, medicine, and military escort',
    ],
    correctIndex: 1,
    correctExplanation:
      'Inherited from early Nikāyas and central to Mahāyāna Bodhisattva conduct, the four *saṃgrahavastūni* govern social *upāya*: meeting material needs (dāna), speaking warmly and truthfully (priyavāditā), working for others’ welfare (arthacaryā), and sharing lived solidarity without elitism (samānārthatā).',
    teachingTakeaway:
      'If the six pāramitās are the Bodhisattva’s personal training, the four *saṃgrahavastūni* are the Bodhisattva’s social-relational toolkit!',
    distractorAnalysis: {
      0: {
        trapName: 'Solitary Ascetic Swap',
        whyTempting: 'True *āraṇyaka* ideals appear in Ugraparipṛcchā.',
        refutation: '*Saṃgrahavastūni* specifically govern *gathering and guiding* communities.',
      },
      2: {
        trapName: 'Institutional Power Swap',
        whyTempting: 'Political administration tropes.',
        refutation: 'Opposite of *samānārthatā* (humble solidarity).',
      },
      3: {
        trapName: 'Arts/Sciences Confusion',
        whyTempting: 'Medicine *is* one of the five traditional sciences.',
        refutation: 'Not the canonical four *saṃgrahavastūni*.',
      },
    },
  },
  {
    id: 'ppm-q-134',
    number: 134,
    tier: 'Expert',
    subfield: 'bodhicitta-paramitas',
    topic: 'Mahāvastu’s Proto-Bhūmi List vs. Daśabhūmika’s',
    sourceAnchor: 'Mahāvastu Avadāna vs. Daśabhūmika Sūtra',
    stem: 'What major discrepancy demonstrates that the *Daśabhūmika Sūtra*’s ten bhūmis (Pramuditā through Dharmameghā) emerged through historical evolution rather than copying a single static pre-Mahāyāna list?',
    options: [
        'The Mahāvastu lists 108 bhūmis whereas Daśabhūmika lists only two.',
        'The Mahāvastu forbade Bodhisattvas from practicing generosity on stages 1–5.',
        'The Daśabhūmika copied its exact ten stage names verbatim from the Pāli Dhammapada.',
        'Earlier proto-Mahāyāna texts like the Lokottaravāda *Mahāvastu* list ten completely different bhūmi names (e.g., *Durārohā*, *Baddhamānā*, *Puṣpamaṇḍitā*) with very different transitions—including the possibility of retrogression on early stages—before Daśabhūmika standardized the classic schema.',
      ],
    correctIndex: 3,
    correctExplanation:
      'Comparing *Mahāvastu* (Durārohā, Baddhamānā, Puṣpamaṇḍitā, Rucirā, etc.) with *Daśabhūmika* (Pramuditā, Vimalā, Prabhākarī... Dharmameghā) and *Pañcaviṃśati* shows multiple competing Indian *bhūmi* blueprints before the *Daśabhūmika* achieved canonical dominance.',
    teachingTakeaway:
      'Knowing *Mahāvastu* had an earlier, distinct ten-bhūmi list protects you from assuming Mahāyāna path maps dropped from heaven fully standardized.',
    distractorAnalysis: {
      0: {
        trapName: 'Wrong Number Distortion',
        whyTempting: '108 is a sacred number.',
        refutation: 'Mahāvastu *also* uses ten bhūmis—just with different names and structure.',
      },
      2: {
        trapName: 'Pāli Source Fabrication',
        whyTempting: 'Names famous Pāli text.',
        refutation: 'Dhammapada contains zero ten-bhūmi schemas.',
      },
      1: {
        trapName: 'Absurd Restriction',
        whyTempting: 'None.',
        refutation: 'Generosity is universal across Buddhist Bodhisattva stages.',
      },
    },
  },
  {
    id: 'ppm-q-135',
    number: 135,
    tier: 'Basic',
    subfield: 'lotus-ekayana-upaya',
    topic: 'Meaning of "Saddharmapuṇḍarīka"',
    sourceAnchor: 'Saddharmapuṇḍarīka Sūtra Title',
    stem: 'What does the Sanskrit title *Saddharmapuṇḍarīka Sūtra* ("Lotus of the True Dharma") symbolize by choosing the white lotus (*puṇḍarīka*) as its emblem?',
    options: [
        'Just as a white lotus blooms pure and unstained out of muddy swamp water, the True Dharma (Ekayāna) emerges pure amidst the defiled Sahā world—and simultaneously bears both flower (provisional means) and seed-pod (ultimate Ekayāna) together.',
        'Only farmers cultivating lotus ponds in Bihar can attain awakening.',
        'The sūtra must be bound solely in white silk petals.',
        'The Buddha preferred white flowers over red flowers for monastery altars.',
      ],
    correctIndex: 0,
    correctExplanation:
      'Both traditional Indian symbolism (purity emerging unstained out of saṃsāric mud) and later East Asian Lotus exegesis (simultaneity of blossom and seed, *inga guji*, signifying provisional *upāya* and ultimate *Ekayāna* inseparable) unpack the *puṇḍarīka* symbol.',
    teachingTakeaway:
      'A lotus’s beauty needs mud without turning muddy—mirroring *apratisṭhita-nirvāṇa* and *klesa-as-mud* in Vimalakīrti!',
    distractorAnalysis: {
      1: {
        trapName: 'Agricultural Literalism',
        whyTempting: 'None.',
        refutation: 'Symbolic, not agrarian.',
      },
      2: {
        trapName: 'Bookbinding Fabrication',
        whyTempting: 'Connects to book cult.',
        refutation: 'Title names the Dharma-essence, not binding materials.',
      },
      3: {
        trapName: 'Botanical Preference Trivialization',
        whyTempting: 'Misses deep metaphor.',
        refutation: 'White *puṇḍarīka* represents spotless purity and fullness.',
      },
    },
  },
  {
    id: 'ppm-q-136',
    number: 136,
    tier: 'Intermediate',
    subfield: 'lotus-ekayana-upaya',
    topic: 'Chapter 23: Bhaiṣajyarāja Offering His Body',
    sourceAnchor: 'Saddharmapuṇḍarīka Sūtra, Ch. 23 (Bhaiṣajyarāja)',
    stem: 'In Chapter 23 of the Lotus Sūtra, Bodhisattva Sarvasattvapriyadarśana (a past life of Bhaiṣajyarāja, Medicine King) burns his own body as an offering to the Buddha and the Lotus Sūtra. What ethical-historical complexity did this chapter create in East Asian Buddhism?',
    options: [
        'It commanded followers to burn down neighboring rival monasteries.',
        'It became a mandatory initiation requirement for every newly ordained novice monk in India.',
        'Intended narratively as hyperbolic praise of supreme *dāna* and non-attachment to the physical body, its literal imitation in later China provoked intense Vinaya debates over self-immolation versus the monastic prohibition against suicide and self-harm.',
        'It taught that physical fire cannot burn a monk who holds a scroll.',
      ],
    correctIndex: 2,
    correctExplanation:
      'In Ch. 23, the Bodhisattva attains *sarvarūpasaṃdarśana-samādhi* first, drinks fragrant oils, and burns his body for 1,200 years—an obviously cosmic/mythic hyperbole of self-offering. Yet historically in China, some devotees practiced literal finger-burning or auto-cremation, sparking strong Vinaya critiques (e.g., Yijing).',
    teachingTakeaway:
      'A sobering reminder of hermeneutics: reading mythic *Jātaka/Avadāna* hyperbole literally without Vinaya guardrails created real ethical controversies.',
    distractorAnalysis: {
      1: {
        trapName: 'Mandatory Suicide Myth',
        whyTempting: 'Auto-cremation did occur rarely in China/Vietnam.',
        refutation: 'Never mandatory; standard Vinaya explicitly forbids suicide (*pārājika* / *duḥkṛta*).',
      },
      3: {
        trapName: 'Fireproof Miracle Claim',
        whyTempting: 'Ch. 25 *does* promise fire won’t burn one calling Avalokiteśvara!',
        refutation: 'In Ch. 23, the Bodhisattva’s body literally burns completely away and is reborn!',
      },
      0: {
        trapName: 'Arson Distortion',
        whyTempting: 'None.',
        refutation: 'Purely self-offering devotion, never harming others.',
      },
    },
  },
  {
    id: 'ppm-q-137',
    number: 137,
    tier: 'Advanced',
    subfield: 'lotus-ekayana-upaya',
    topic: 'The Parable of the Lost Son & Gradual Confidence',
    sourceAnchor: 'Saddharmapuṇḍarīka Ch. 2, 4, 7',
    stem: 'Why do both the Prodigal Son (Ch. 4) and the Conjured City (Ch. 7) criticize *hīnadhimukti* ("small-minded aspiration") without invalidating earlier Śrāvaka training?',
    options: [
      'They forbid Śrāvakas from ever advancing to the Bodhisattva path.',
      'They claim Śrāvaka monks are secretly worshippers of Māra.',
      'They assert that cleaning stables and resting in conjured cities actually make travelers dirtier.',
      'They treat Śrāvaka discipline as genuinely purifying and necessary preparation (clearing away defilements / letting weary travelers rest), while diagnosing its limitation as *self-imposed low expectations* rather than a defect in the Buddha’s capacity.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Both parables show extraordinary pastoral tact: Śrāvaka training *worked*—the son overcame fear and gained competence; travelers survived the perilous desert—yet mistaking that intermediate stage for the whole estate was only *hīnadhimukti* ("inferior aspiration"), now healed by Ekayāna.',
    teachingTakeaway:
      'The Lotus Sūtra’s polemic targets *premature satisfaction* (*alpasatuṣṭi*), not the ethical or meditative validity of early Buddhist training.',
    distractorAnalysis: {
      1: {
        trapName: 'Demonization Error',
        whyTempting: 'Assumes bitter schism.',
        refutation: 'The father and the guide *design* those intermediate stages lovingly.',
      },
      2: {
        trapName: 'Counterproductive Training Error',
        whyTempting: 'Misreads intermediate steps as harmful.',
        refutation: 'Both stages explicitly rescue and mature the protagonists.',
      },
      0: {
        trapName: 'Closed-Path Inversion',
        whyTempting: 'Exactly reverses Ekayāna!',
        refutation: 'Every Arhat in these chapters immediately embraces prophecy of Buddhahood.',
      },
    },
  },
  {
    id: 'ppm-q-138',
    number: 138,
    tier: 'Expert',
    subfield: 'lotus-ekayana-upaya',
    topic: 'Upāya vs. Satya (Truthfulness) in Mahāyāna Epistemology',
    sourceAnchor: 'Saddharmapuṇḍarīka Ch. 2–3 (Mṛṣāvāda defense)',
    stem: 'When Śāriputra initially fears that teaching three vehicles and then announcing "there is only one vehicle" exposes the Buddha to the charge of *mṛṣāvāda* (false speech), how does the Lotus Sūtra redefine the criterion of non-deceptive speech?',
    options: [
        'The Buddha declares that enlightened beings are completely above the precept against lying and may deceive freely for money.',
        'Speech is evaluated pragmatically and soteriologically by whether it liberates beings from danger toward highest truth (*paramārtha*)—since the father rescues the children and gives them a far superior Great White Ox Cart, his provisional promise lacked selfish deceit and delivered more than promised.',
        'The Buddha denies ever having spoken about Śrāvakas in his earlier life.',
        'The Buddha shifts blame onto Ānanda for misremembering the Āgamas.',
      ],
    correctIndex: 1,
    correctExplanation:
      'In Ch. 3, the Buddha directly asks Śāriputra: "Did that elder commit falsehood (*mṛṣāvāda*)?" Śāriputra’s answer establishes Mahāyāna’s teleological ethics of speech: saving beings from mortal peril and giving *vastly more* than promised cannot be falsehood (*mṛṣāvāda*), because intention was pure and fulfillment exceeded promise.',
    teachingTakeaway:
      'Notice the strict logical bar: provisional speech is defended *only* because (1) emergency rescue demanded it and (2) the eventual gift *surpassed* the promise.',
    distractorAnalysis: {
      0: {
        trapName: 'Immoral Relativism Trap',
        whyTempting: 'Mistakes contextual pedagogy for license.',
        refutation: 'The Buddha explicitly insists he *cannot* speak falsehood (*nāsti tathāgatasya mṛṣāvādaḥ*).',
      },
      2: {
        trapName: 'Historical Denial Error',
        whyTempting: 'Avoids tension by denying earlier teachings.',
        refutation: 'Ch. 2 openly acknowledges teaching the three vehicles at Vārāṇasī and elsewhere.',
      },
      3: {
        trapName: 'Blaming the Messenger',
        whyTempting: 'Uses Ānanda’s reciter role.',
        refutation: 'The Buddha takes full responsibility for preaching Triyāna as *upāya*.',
      },
    },
  },
  {
    id: 'ppm-q-139',
    number: 139,
    tier: 'Basic',
    subfield: 'vimalakirti-advaya',
    topic: 'Vimalakīrti’s Critique of Kātyāyana on Impermanence',
    sourceAnchor: 'Vimalakīrtinirdeśa Sūtra, Ch. 3 (Śrāvaka)',
    stem: 'Why does Vimalakīrti interrupt Mahākātyāyana in Chapter 3 while Mahākātyāyana is explaining the five marks of conditioned existence (impermanence, suffering, emptiness, non-self, peaceful cessation) to monks?',
    options: [
        'He complains that Kātyāyana speaks Sanskrit with a poor accent.',
        'He insists that all conditioned things are actually permanent and eternal.',
        'He warns Kātyāyana not to use "arising and perishing" (*udayavyaya*) to paint realities as if conditioned dharmas truly arise and vanish as solid entities—since ultimate reality is non-arising and non-ceasing.',
        'He forbids monks from ever mentioning impermanence (*anitya*).',
      ],
    correctIndex: 2,
    correctExplanation:
      'In Ch. 3, Vimalakīrti nudges Mahākātyāyana from elementary Abhidharma (*udayavyaya* of real momentary dharmas) to Prajñāpāramitā (*anutpāda*): dharmas do not *ultimately* arise or perish as real entities, and cessation (*śānta*) is not blowing out a real fire-thing!',
    teachingTakeaway:
      'Another brilliant Ch. 3 vignette: Vimalakīrti isn’t denying conventional change—he’s upgrading Śrāvaka Abhidharma realism into *dharma-śūnyatā*.',
    distractorAnalysis: {
      1: {
        trapName: 'Eternalist Reversal',
        whyTempting: 'Negating "impermanence" sounds like eternalism.',
        refutation: 'Negating both permanence and arising-perishing points to *emptiness*, not static permanence.',
      },
      0: {
        trapName: 'Linguistic Silliness',
        whyTempting: 'None.',
        refutation: 'Pure distractor.',
      },
      3: {
        trapName: 'Crude Prohibition Error',
        whyTempting: 'Misses pedagogical correction.',
        refutation: 'Vimalakīrti simply shows *anitya* without *śūnyatā* stops halfway.',
      },
    },
  },
  {
    id: 'ppm-q-140',
    number: 140,
    tier: 'Intermediate',
    subfield: 'vimalakirti-advaya',
    topic: 'How to Console a Sick Bodhisattva (Ch. 5)',
    sourceAnchor: 'Vimalakīrtinirdeśa Sūtra, Ch. 5',
    stem: 'In Chapter 5 of the Vimalakīrtinirdeśa, how does Vimalakīrti instruct Mañjuśrī that a wise Bodhisattva should console another sick Bodhisattva?',
    options: [
        'Remind them that the physical body is impermanent, conditioned, and empty of a "self" suffering behind it—so while caring for bodily illness with equanimity, they recognize suffering arises from clinging to false notions of ego.',
        'Tell them to pretend pain does not exist by refusing all medical treatment.',
        'Blame their illness solely on black magic cast by jealous neighbors.',
        'Assure them that Bodhisattvas never experience physical aging.',
      ],
    correctIndex: 0,
    correctExplanation:
      'Vimalakīrti outlines a remarkable contemplative therapy: analyze the body’s emptiness and impermanence without aversion, turn sickness into compassion for *all* fragile beings (*"may I take on the root of beings’ suffering"*), and cure self-clinging—not by denying pain, but by unhooking ego-panic from pain.',
    teachingTakeaway:
      'Vimalakīrti Ch. 5 offers one of Buddhism’s finest clinical contemplations of illness: somatic reality + non-self insight + universal solidarity.',
    distractorAnalysis: {
      1: {
        trapName: 'Anti-Medical Extremism',
        whyTempting: 'Confuses detachment with refusing medicine.',
        refutation: 'Earlier in Ch. 5, Vimalakīrti explicitly calls the Bodhisattva a master physician distributing medicine to beings.',
      },
      2: {
        trapName: 'Superstitious Blame',
        whyTempting: 'Common folk explanation for sickness.',
        refutation: 'Vimalakīrti traces existential illness strictly to *ignorance and thirst* (*avidyā-tṛṣṇā*).',
      },
      3: {
        trapName: 'Invulnerability Myth',
        whyTempting: 'Confuses high attainment with physical invincibility.',
        refutation: 'Vimalakīrti *is literally lying on a sickbed* while teaching this!',
      },
    },
  },
  {
    id: 'ppm-q-141',
    number: 141,
    tier: 'Advanced',
    subfield: 'vimalakirti-advaya',
    topic: 'Vimalakīrti’s Rebuke of Maitreya on Future Buddhahood',
    sourceAnchor: 'Vimalakīrtinirdeśa Sūtra, Ch. 4',
    stem: 'Why did even Maitreya—the future Buddha—hesitate to visit Vimalakīrti in Chapter 4?',
    options: [
      'Because when Maitreya was predicting enlightenment in Tuṣita heaven ("one lifetime away from Buddhahood"), Vimalakīrti asked which lifetime (past, present, or future) contains that awakening—demonstrating that if suchness (*tathatā*) is timeless and non-arising, every being is non-dual with suchness right now.',
      'Because Maitreya had lost his royal Tuṣita passport.',
      'Because Vimalakīrti denied Maitreya would ever teach in Jambudvīpa.',
      'Because Maitreya belonged to the Sarvāstivāda sect and refused to meet Prajñāpāramitā followers.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Ch. 4, Vimalakīrti dismantles Maitreya’s temporal pride (*ekajātipratibaddha*, "bound by only one more birth"): since past has vanished, future hasn’t arrived, and present doesn’t abide—and *tathatā* lacks past/present/future divisions—how can awakening be locked inside a "next lifetime" calendar?',
    teachingTakeaway:
      'Notice the link to Vajracchedikā §18 (three minds unfindable) and Avataṃsaka (all times in one moment): *tathatā* dissolves temporal essentialism!',
    distractorAnalysis: {
      1: {
        trapName: 'Silly Anachronism',
        whyTempting: 'None.',
        refutation: 'Pure distractor.',
      },
      2: {
        trapName: 'Prophecy Denial Error',
        whyTempting: 'Sounds like rejecting Maitreya.',
        refutation: 'Vimalakīrti doesn’t deny Maitreya’s conventional future ministry; he dismantles *essentialist reification of linear time*.',
      },
      3: {
        trapName: 'Sectarian Misplacement',
        whyTempting: 'Drops school name.',
        refutation: 'Maitreya is a pan-Buddhist Bodhisattva figure.',
      },
    },
  },
  {
    id: 'ppm-q-142',
    number: 142,
    tier: 'Expert',
    subfield: 'vimalakirti-advaya',
    topic: 'Non-Duality of Good and Evil? (Correct Reading of Ch. 8/9)',
    sourceAnchor: 'Vimalakīrtinirdeśa Sūtra, Ch. 8/9 (Padmavyūha / Puṣyākara)',
    stem: 'When Bodhisattvas in Chapter 8/9 declare that "wholesome (*kuśala*) and unwholesome (*akuśala*)" or "defilement and purity" are non-dual, how do they prevent this from erasing moral responsibility?',
    options: [
        'They state that murder and generosity produce identical karmic results.',
        'They advise listeners to abandon ethical discernment as soon as they hear the word *advaya*.',
        'Non-duality means *kuśala* and *akuśala* alike lack independent *svabhāva* and arise dependently without an ultimate self-existent essence—NOT that cruel actions produce pleasant liberation or that moral discernment ceases conventionally.',
        'They claim unwholesome acts exist ultimately whereas wholesome acts are merely conventional.',
      ],
    correctIndex: 2,
    correctExplanation:
      'For example, Bodhisattva Vidyuddeva explains that knowledge and ignorance are non-dual because ignorance’s own nature *is* emptiness, and Padmavyūha shows purity/impurity share the same empty nature—destroying dualistic pride ("I am pure, you are filthy") while preserving conventional karmic causality.',
    teachingTakeaway:
      'Apply the Two Truths test instantly: **ultimately** non-dual (both lack svabhāva); **conventionally** distinct (cruelty causes pain, kindness relieves it).',
    distractorAnalysis: {
      0: {
        trapName: 'Karmic Equivalence Fallacy',
        whyTempting: 'Misapplies "non-dual" to empirical consequences.',
        refutation: 'Early Mahāyāna consistently teaches conventional karmic ripening.',
      },
      1: {
        trapName: 'Antinomian License',
        whyTempting: 'Classic pitfall.',
        refutation: 'Vimalakīrti explicitly praises meticulous *kuśala* conduct throughout Chs. 1–4 and 11.',
      },
      3: {
        trapName: 'Asymmetric Ontology Error',
        whyTempting: 'Reifies evil.',
        refutation: 'Both *kuśala* and *akuśala* are equally empty of svabhāva.',
      },
    },
  },
  {
    id: 'ppm-q-143',
    number: 143,
    tier: 'Basic',
    subfield: 'avatamsaka-interpenetration',
    topic: 'Significance of Sudhana’s Name & Youth',
    sourceAnchor: 'Gaṇḍavyūha Sūtra, Opening Chapter',
    stem: 'Why is the hero of the Gaṇḍavyūha Sūtra a young lay merchant’s son named *Sudhana* ("Good Wealth") rather than a gray-haired senior monk?',
    options: [
        'Because older monks were banned from walking long distances.',
        'His youth symbolizes fresh, humble receptivity (*anabhimāna*) eager to learn from every kind of teacher, while his name "Good Wealth" signifies abundant spiritual roots (*kuśalamūla*) ready for endless Dharma-enrichment.',
        'To teach that inheriting gold mines guarantees enlightenment.',
        'Because Sudhana is actually a disguised form of Devadatta.',
      ],
    correctIndex: 1,
    correctExplanation:
      'At Sudhana’s birth, myriad treasures mysteriously appeared in his father’s house—yet Mañjuśrī recognizes his true "wealth" is spiritual openness, sending the unprejudiced young seeker across South India to humbly sit at the feet of 53 diverse masters.',
    teachingTakeaway:
      'Sudhana’s openness ("Tell me how a Bodhisattva practices!") contrasts deliberately with Śrāvaka seniors too proud or settled to venture beyond familiar robes.',
    distractorAnalysis: {
      2: {
        trapName: 'Prosperity-Gospel Misreading',
        whyTempting: 'Takes *Sudhana* literally.',
        refutation: 'Sudhana leaves his wealthy home immediately upon Mañjuśrī’s call.',
      },
      0: {
        trapName: 'Age-Ban Fabrication',
        whyTempting: 'None.',
        refutation: 'Pure distractor.',
      },
      3: {
        trapName: 'Character Confusion',
        whyTempting: 'None.',
        refutation: 'Sudhana is a completely distinct Bodhisattva archetype.',
      },
    },
  },
  {
    id: 'ppm-q-144',
    number: 144,
    tier: 'Intermediate',
    subfield: 'avatamsaka-interpenetration',
    topic: 'Ten Powers & Non-Obstruction in Avataṃsaka',
    sourceAnchor: 'Buddhāvataṃsaka Sūtra (Buddhabhadra T278 / Śikṣānanda T279)',
    stem: 'Which two major translations introduced the full composite *Buddhāvataṃsaka Sūtra* to East Asia (in 60 fascicles and 80 fascicles respectively)?',
    options: [
        'Bodhidharma (520 CE) and Huineng (700 CE)',
        'Lokakṣema (179 CE) and Xuanzang (650 CE)',
        'An Shigao (148 CE) and Yijing (700 CE)',
        'Buddhabhadra (c. 420 CE, 60 fascicles) and Śikṣānanda (c. 699 CE, 80 fascicles)—later supplemented by Prajñā’s 40-fascicle Gaṇḍavyūha translation',
      ],
    correctIndex: 3,
    correctExplanation:
      'Buddhabhadra’s 60-fascicle *Huayan jing* (T278) catalyzed early Chinese Huayan thought, while Empress Wu Zetian sponsored Śikṣānanda’s expanded 80-fascicle version (T279), used by Fazang; Prajñā later translated the expanded Gaṇḍavyūha + Samantabhadra vows (40 fascicles, T293).',
    teachingTakeaway:
      'Remember the three classic Avataṃsaka Chinese editions: **60** (Buddhabhadra) → **80** (Śikṣānanda) → **40** (Prajñā’s Gaṇḍavyūha).',
    distractorAnalysis: {
      1: {
        trapName: 'Wrong Translator Swap',
        whyTempting: 'Both are towering translators.',
        refutation: 'Lokakṣema translated small sections (like *Dousha jing*), and Xuanzang focused on *Mahāprajñāpāramitā* (T220) and Yogācāra rather than the full Avataṃsaka.',
      },
      2: {
        trapName: 'Early Meditation / Vinaya Translators',
        whyTempting: 'Famous names.',
        refutation: 'An Shigao specialized in early Āgama/dhyāna texts; Yijing specialized in Mūlasarvāstivāda Vinaya.',
      },
      0: {
        trapName: 'Chan Patriarch Attribution',
        whyTempting: 'Legendary figures.',
        refutation: 'Bodhidharma and Huineng were Chan masters, not Sanskrit-to-Chinese sūtra translation bureau directors.',
      },
    },
  },
  {
    id: 'ppm-q-145',
    number: 145,
    tier: 'Advanced',
    subfield: 'avatamsaka-interpenetration',
    topic: 'Sixty-Four / Infinite World-Systems Within Each Atom',
    sourceAnchor: 'Avataṃsaka Sūtra (Flower-Treasury World / Ten Subtle Manifestations)',
    stem: 'Why does the Avataṃsaka Sūtra repeatedly state that inside every single dust mote (*paramāṇu*) appear as many Buddha-fields as dust motes in the ten directions, with Buddhas turning the Dharma-wheel in each?',
    options: [
      'To prove that cleaning monastery floors destroys millions of Buddhas.',
      'To advance a literal theory of quantum string dimensions.',
      'To dismantle Abhidharmic materialism (*sapratigha* impenetrable atoms) and affirm that because every locus lacks independent *svabhāva*, the entire Buddha-activity of the Dharmadhātu is immanently present at every point of reality.',
      'To discourage travelers from going on pilgrimage in India.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Vaibhāṣika Abhidharma defined physical matter (*rūpa*) precisely by mutual impenetrability (*sapratighatva*: two atoms cannot occupy the same space). Avataṃsaka flips that definition inside out: without *svabhāva*, all spaces and Buddha-lands interpenetrate unobstructedly (*apratigha*) inside one dust mote.',
    teachingTakeaway:
      'Another brilliant anti-Vaibhāṣika punchline: Vaibhāṣika says "no two atoms share one spot"; Avataṃsaka says "infinite worlds shine inside one dust mote!"',
    distractorAnalysis: {
      1: {
        trapName: 'Modern Physics Concordism',
        whyTempting: 'Invokes string theory/holography.',
        refutation: 'Using physics as an *analogy* is helpful, but claiming ancient Sanskrit sūtras taught quantum mechanics is anachronistic concordism.',
      },
      0: {
        trapName: 'Literal Destruction Anxiety',
        whyTempting: 'Reminds of Jain non-violence worries.',
        refutation: 'Buddhas inside a dust mote are non-obstructed Dharmadhātu expressions, unharmed by brooms.',
      },
      3: {
        trapName: 'Anti-Pilgrimage Distortion',
        whyTempting: 'Sounds like "stay home."',
        refutation: 'Gaṇḍavyūha literally celebrates Sudhana walking across all of South India!',
      },
    },
  },
  {
    id: 'ppm-q-146',
    number: 146,
    tier: 'Expert',
    subfield: 'avatamsaka-interpenetration',
    topic: 'Threefold Non-Difference: Mind, Buddha, and Sentient Beings',
    sourceAnchor: 'Avataṃsaka Sūtra (Chapter 19/20, Night-Goddesses / Praise in Tuṣita)',
    stem: 'What does the celebrated Avataṃsaka verse—"Mind, Buddha, and sentient beings: among these three there is no difference"—assert, and what misreading must a Mahāyāna scholar reject?',
    options: [
        'It asserts shared empty, luminous relational nature (*tathatā* / potential for awakening) across mind, awakened Buddha, and beings—without claiming deluded beings have already ended karma and suffering conventionally.',
        'It asserts that ordinary angry people are already omniscient and need zero ethical restraint.',
        'It claims that the Buddha was defeated and reduced to an ignorant human level.',
        'It endorses Śaṅkara’s Vedāntic doctrine of an eternal individual soul identical to Īśvara.',
      ],
    correctIndex: 0,
    correctExplanation:
      'Quoted endlessly across Tiantai, Huayan, and Chan, the verse ("Like a skilled painter, mind paints all the skandhas... Mind, Buddha, and beings—these three have no distinction") locates non-difference in their shared non-substantial, creative *dharmatā*—while maintaining conventional differences between deluded confusion and awakened clarity.',
    teachingTakeaway:
      'Always pair the verse’s Two Truths: equal in *essential nature* (svabhāva-emptiness / capacity); distinct in *phenomenal cultivation* (delusion vs. Buddhahood).',
    distractorAnalysis: {
      1: {
        trapName: 'Original-Enlightenment Antinomianism',
        whyTempting: 'If no difference, why practice?',
        refutation: 'The same sūtra demands fifty-three teachers and ten endless bhūmis!',
      },
      2: {
        trapName: 'Downward Collapse',
        whyTempting: 'Reverses equality.',
        refutation: 'It elevates beings’ potential rather than dragging Buddhas into delusion.',
      },
      3: {
        trapName: 'Advaita Vedānta Conflation',
        whyTempting: 'Resembles *tat tvam asi*.',
        refutation: 'Grounded in dependent mind-painting and emptiness, never a substantial eternal Ātman-Brahman.',
      },
    },
  },
  {
    id: 'ppm-q-147',
    number: 147,
    tier: 'Basic',
    subfield: 'pure-land-trikaya',
    topic: 'Buddhānusmṛti as the Bridge to Pure Land',
    sourceAnchor: 'Pratyutpanna Samādhi Sūtra; Larger & Smaller Sukhāvatīvyūha',
    stem: 'Which traditional Early Buddhist meditation practice served as the historical and contemplative root for Pure Land visualization and recitation of Amitābha?',
    options: [
        'Kasiṇa gazing at mud bricks only',
        'Aśubha-bhāvanā ("Contemplation of decomposing corpses")',
        'Hatha-yoga breath-retention',
        'Buddhānusmṛti ("Recollection of the Buddha")',
      ],
    correctIndex: 3,
    correctExplanation:
      'Already prominent in the Āgamas/Nikāyas (*buddhānussati*, recollecting the Buddha’s ten epithets and boundless virtues to quiet fear and deepen samādhi), *buddhānusmṛti* was expanded by early Mahāyānists to recollect and visualize present cosmic Buddhas like Amitābha and Akṣobhya.',
    teachingTakeaway:
      'Pure Land *nianfo / nembutsu* didn’t fall out of the sky—it translates Sanskrit *buddhānusmṛti*!',
    distractorAnalysis: {
      1: {
        trapName: 'Wrong Nikāya Meditation Swap',
        whyTempting: 'Contemplation of foulness (*aśubha*) is famous in early texts.',
        refutation: 'Opposite emotional tone and focus from radiant Buddha visualization.',
      },
      0: {
        trapName: 'Kasiṇa Exclusivity Error',
        whyTempting: 'Uses real visual meditation object.',
        refutation: 'Kasiṇas focus on color/element disks, not Buddha attributes.',
      },
      2: {
        trapName: 'Medieval Haṭha-Yoga Anachronism',
        whyTempting: 'Physical yoga posture confusion.',
        refutation: 'Haṭha-yoga developed many centuries later.',
      },
    },
  },
  {
    id: 'ppm-q-148',
    number: 148,
    tier: 'Intermediate',
    subfield: 'pure-land-trikaya',
    topic: 'Sukhāvatī as Universal Hub Across Mahāyāna',
    sourceAnchor: 'Larger Sukhāvatīvyūha; Bhadracarī; Aṣṭasāhasrikā/Vimalakīrti context',
    stem: 'According to modern scholars like Gregory Schopen, how did early Indian Mahāyānists view Sukhāvatī compared to later exclusively "Pure Land" sectarians?',
    options: [
        'As a synonym for Avīci hell.',
        'As a widespread, generalized Mahāyāna goal—accessible across diverse sūtras (including the end of the Gaṇḍavyūha’s Bhadracarī and Lotus Ch. 23)—rather than the monopoly of a single rival "Pure Land school."',
        'As an exclusive retreat limited to Japanese immigrants living in India.',
        'As a heretical myth rejected by all Indian Prajñāpāramitā practitioners.',
      ],
    correctIndex: 1,
    correctExplanation:
      'Schopen’s landmark study "Sukhāvatī as a Generalized Religious Goal in Sanskrit Mahāyāna Sūtra Literature" (1977) showed that aspiration for Sukhāvatī appears across dozens of non-Pure-Land Indian sūtras (Lotus, Gaṇḍavyūha, Bhaiṣajyaguru, Karuṇāpuṇḍarīka) without forming a separate Indian "Pure Land sect."',
    teachingTakeaway:
      'Just as Mahāyāna itself wasn’t a separate Indian Vinaya sect, Sukhāvatī aspiration in India was a shared pan-Mahāyāna practice rather than an independent denomination.',
    distractorAnalysis: {
      3: {
        trapName: 'Imagined Emptiness vs. Pure Land War',
        whyTempting: 'Projects modern philosophical tensions backward.',
        refutation: 'Nāgārjuna, Vasubandhu, and Bhadracarī all embrace Sukhāvatī aspiration harmoniously.',
      },
      2: {
        trapName: 'Anachronistic Ethnic Error',
        whyTempting: 'Pure Land flourished magnificently in Japan centuries later.',
        refutation: 'Purely Indian roots.',
      },
      0: {
        trapName: 'Absurd Polarity Swap',
        whyTempting: 'None.',
        refutation: 'Sukhāvatī literally means "Endowed with Bliss."',
      },
    },
  },
  {
    id: 'ppm-q-149',
    number: 149,
    tier: 'Advanced',
    subfield: 'pure-land-trikaya',
    topic: 'The Sixteen Visualizations in Guan Wuliangshou Jing Context',
    sourceAnchor: 'Pure Land Visualization Corpus (Pratyutpanna → Contemplation Sūtra transition)',
    stem: 'While the *Contemplation Sūtra* (*Amitāyurdhyāna Sūtra*, T365—likely compiled in Central Asia/China) sits slightly later than Lokakṣema’s 2nd-c. texts, how does its visual structure continue the early *Pratyutpanna Samādhi* tradition?',
    options: [
      'It bans all visual imagery and mandates staring at blank white walls only.',
      'It sequences structured visualizations (setting sun, crystal earth, lotus throne, Amitābha, Avalokiteśvara, Mahāsthāmaprāpta) paired with the realization that "the Buddha’s Dharmadhātu body enters the mind of all beings; when you visualize the Buddha, your very mind possesses the 32 marks."',
      'It replaces Amitābha with Vairocana and Samantabhadra.',
      'It declares meditation impossible for anyone living after Śākyamuni.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Continuing Pratyutpanna’s non-dual visualization logic, the *Contemplation Sūtra* moves from setting-sun concentration through Sukhāvatī’s architecture to the famous insight: "This mind makes the Buddha; this mind *is* the Buddha" (*shi xin zuo fo, shi xin shi fo*).',
    teachingTakeaway:
      'Look at the clear evolutionary arc: **Pratyutpanna (179 CE)** → **Contemplation Sūtra** → **Chan/Pure Land non-duality**.',
    distractorAnalysis: {
      0: {
        trapName: 'Chan Wall-Gazing Swap',
        whyTempting: 'Bodhidharma’s wall-gazing is famous.',
        refutation: 'The Contemplation Sūtra prescribes sixteen richly detailed visualizations.',
      },
      2: {
        trapName: 'Wrong Cosmic Triad',
        whyTempting: 'Avataṃsaka triad.',
        refutation: 'Pure Land’s western triad is **Amitābha + Avalokiteśvara + Mahāsthāmaprāpta**.',
      },
      3: {
        trapName: 'Extreme Mappō Fatalism',
        whyTempting: 'Later *mappō* rhetoric emphasizes decline of capacity.',
        refutation: 'Even the Contemplation Sūtra’s lowest grades still achieve rebirth via ten-fold sincere recollection!',
      },
    },
  },
  {
    id: 'ppm-q-150',
    number: 150,
    tier: 'Expert',
    subfield: 'pure-land-trikaya',
    topic: 'Is Saṃbhogakāya Conditioned or Unconditioned?',
    sourceAnchor: 'Suvarṇaprabhāsottama Ch. 3; Mature Trikāya Distinctions',
    stem: 'In Trikāya philosophy, what subtle ontological tension makes *Saṃbhogakāya* both distinct from unconditioned *Dharmakāya* and distinct from mortal *Nirmāṇakāya*?',
    options: [
        'Saṃbhogakāya is strictly an ordinary mortal prince who lives for eighty years.',
        'Saṃbhogakāya exists solely for animals and hell-beings.',
        'Saṃbhogakāya is identical to unconditioned space (*ākāśa*) without any radiant form or speech.',
        'Whereas Dharmakāya is unconditioned, non-arising suchness beyond form, Saṃbhogakāya possesses radiant phenomenal marks (*lakṣaṇas*) ripened from vast Bodhisattva merit and appears specifically to pure Bodhisattva assemblies—yet unlike mortal Nirmāṇakāya, it never undergoes birth, aging, sickness, or parinirvāṇa.',
      ],
    correctIndex: 3,
    correctExplanation:
      'Saṃbhogakāya occupies a razor-sharp middle status: **with form and speech** (unlike formless Dharmakāya), yet **transcendent, non-mortal, and purely ripened from merit/wisdom** (unlike ordinary Nirmāṇakāya appearing in flesh and dying in impure worlds).',
    teachingTakeaway:
      'Keep the 2x2 grid crisp: Dharmakāya (formless, unconditioned); Saṃbhogakāya (radiant form, pure realms, non-mortal); Nirmāṇakāya (ordinary appearance, mixed realms, displays mortality).',
    distractorAnalysis: {
      0: {
        trapName: 'Nirmāṇakāya Collapse',
        whyTempting: 'Confuses the two form-bodies.',
        refutation: 'Mortal historical appearance is Nirmāṇakāya.',
      },
      2: {
        trapName: 'Dharmakāya Collapse',
        whyTempting: 'Confuses Saṃbhogakāya with ultimate emptiness.',
        refutation: 'Saṃbhogakāya specifically *has* glorious marks and preaches to tenth-bhūmi Bodhisattvas.',
      },
      1: {
        trapName: 'Audience Inversion',
        whyTempting: 'None.',
        refutation: 'Ordinary/lower realms perceive Nirmāṇakāya; Saṃbhogakāya requires high Bodhisattva purification.',
      },
    },
  },
];
