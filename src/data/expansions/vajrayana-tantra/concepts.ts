import type { CoreConcept, LexiconEntry, SubfieldOverview } from '../../../types/philosophy.ts';

export const addedPrimarySources: string[] = [
  'Tripiṭakamāla, Nayātrayapradīpa (Lamp of the Three Vehicles; comparing Pāramitāyāna and Mantranaya)',
  'Buddhaguhya, Mahāvairocanābhisaṃbodhivikurvitādhiṣṭhānavṛtti & Tantrārthāvatāra',
  'Āryadeva (Tantric), Caryāmelāpakapradīpa (Lamp Integrating Practices; Ārya Guhyasamāja)',
  'Buddhajñānapāda, Samantabhadrasādhana & Mukhāgama (Jñānapāda Guhyasamāja lineage)',
  'Ratnākaraśānti (Śāntipa), Muktāvalī (Hevajratantrapañjikā) & Bhramahara',
  'Lakṣmīṅkarā, Advayasiddhi (Realization of Non-Duality)',
  'Dombiheruka, Sahajasiddhi; Indrabhūti, Jñānasiddhi; Anangavajra, Prajñopāyaviniścayasiddhi',
  'Abhayadattaśrī, Caturaśītisiddhapravṛtti (Legends of the Eighty-Four Mahāsiddhas)',
  'Atiśa Dīpaṃkaraśrījñāna, Bodhipathapradīpa (Lamp for the Path to Awakening) & Autocommentary',
  'Sakya Paṇḍita, Sdom gsum rab dbye (Clarifying the Sage’s Intent / Three Vows); Tsongkhapa, Sngags rim chen mo',
];

export const subfields: SubfieldOverview[] = [
  {
    id: 'paramita-to-mantranaya',
    name: 'Transition from Pāramitāyāna to Mantranaya / Vajrayāna',
    summary:
      'Examines how Buddhist Tantra emerged continuously out of late Mahāyāna dhāraṇī, *buddhānusmṛti*, *tathāgatagarbha*, and Madhyamaka/Yogācāra philosophy through foundational Yoga Tantras (*Vairocanābhisaṃbodhi*, *Sarvatathāgatatattvasaṃgraha*), defending *Mantranaya* as sharing the identical emptiness view (*ekārtha*) while introducing the "result-vehicle" (*phalayāna*) method.',
    coreTension:
      'If *Mantranaya* shares the exact same ultimate truth (*śūnyatā*) and compassionate goal (*bodhi*) as *Pāramitāyāna*, what philosophically justifies its claim to be a radically swifter, unexcelled vehicle rather than mere ritual embellishment or Śaiva syncretism?',
    whyOftenOverlooked:
      'Survey courses leap straight to late *Anuttarayoga* sexual/wrathful imagery, skipping *Vairocanābhisaṃbodhi* and *STTS* as well as the sophisticated Sanskrit apologetics of Tripiṭakamāla, Buddhaguhya, and Ratnākaraśānti.',
  },
  {
    id: 'tantra-taxonomies',
    name: 'Kriyā–Caryā–Yoga–Anuttarayoga & Mahāyoga Classifications',
    summary:
      'Maps the Indo-Tibetan doxographical architectures classifying tantric scriptures: the Sarma four-tier schema (*Kriyā, Caryā, Yoga, Anuttarayoga*), the Nyingma nine-yāna hierarchy (*Mahāyoga, Anuyoga, Atiyoga*), and internal *Anuttarayoga* divisions into Father (*Guhyasamāja*), Mother (*Cakrasaṃvara*), and Non-Dual (*Hevajra*, *Kālacakra*) Tantras.',
    coreTension:
      'Do these taxonomies reflect neutral historical chronology, psychological calibrations of practitioner capacity to transform desire, or sectarian polemics over which *maṇḍala* and subtle-body method sits at the pinnacle?',
    whyOftenOverlooked:
      'Learners memorize the four names as dry labels without grasping how Father vs. Mother divisions encode concrete differences between Illusory Body (*upāya*) and Clear Light/Bliss (*prajñā*), or why Sakya and Gelug classify *Hevajra* differently.',
  },
  {
    id: 'bliss-emptiness-yuganaddha',
    name: 'Non-Dual Bliss–Emptiness (Mahāsukha–Śūnyatā & Yuganaddha)',
    summary:
      'Analyzes the signature *Anuttarayoga* soteriology of transforming *kleśa* (especially *rāga*) from an obstacle into transformative energetic fuel, distinguishing non-emissionary, non-dual *mahāsukha* (*akṣara-sukha*) from ordinary *kāmasukha* and uniting subjective bliss with objective emptiness (*yuganaddha*).',
    coreTension:
      'How can Vajrayāna systematically harness desire and erotic symbolism as instruments of liberation without collapsing either into ordinary hedonistic craving (*tṛṣṇā*) or into an eternalist Vedāntic *Ānanda*-Brahman?',
    whyOftenOverlooked:
      'Popular culture flattens *mahāsukha* into "spiritualized sex," while overly puritanical accounts sanitize Tantra into disembodied allegory—missing the precise epistemic role of subtle blissful consciousness realizing *śūnyatā*.',
  },
  {
    id: 'utpatti-sampanna-krama',
    name: 'Generation Stage (Utpatti-krama) & Completion Stage (Saṃpanna-krama)',
    summary:
      'Traces the two-stage contemplative architecture of *Anuttarayoga* *sādhana*: *utpatti-krama* dismantling ordinary ego-perception through emptiness dissolution, *maṇḍala* construction, divine pride (*devatā-ahaṃkāra*), and purification of death/*bardo*/rebirth, followed by *saṃpanna-krama* actualizing *Pañcakrama* and *ṣaḍaṅgayoga*.',
    coreTension:
      'Why does Generation Stage expend immense effort constructing intricate deity and *maṇḍala* visualizations—explicitly acknowledged as fabricated (*kṛtrima*)—only for Completion Stage to dissolve them into uncontrived Clear Light?',
    whyOftenOverlooked:
      'Observers treat deity-yoga as external polytheistic devotion or New Age positive visualization, missing its strict opening emptiness-dissolution and its precise homeopathic counter-conditioning against ordinary *skandha*-reification.',
  },
  {
    id: 'subtle-body-six-dharmas',
    name: 'Subtle Body Philosophy (Nāḍī–Prāṇa–Bindu) & Six Dharmas of Nāropa',
    summary:
      'Investigates the embodied phenomenology of channels (*lalanā, rasanā, avadhūtī*), winds (*prāṇa*), and drops (*bindu*), the wind–mind unity axiom (*vāyu-citta*), the eight dissolution signs culminating in *prabhāsvara*, *caṇḍālī* (*gtum mo*), Illusory Body (*māyādeha*), Dream Yoga, *Bardo*, and *’Pho ba*.',
    coreTension:
      'How can manipulating physiological breath, heat, and subtle bodily drops serve as an epistemic catalyst for unconditioned wisdom (*prajñā*) without slipping into reductive physicalism or Hindu *Kuṇḍalinī–Ātman* metaphysics?',
    whyOftenOverlooked:
      'Western philosophy often divorces epistemology from somatic physiology, while popular yoga conflates Buddhist *avadhūtī* and *caṇḍālī* indiscriminately with Patañjali or Śaiva *kuṇḍalinī*.',
  },
  {
    id: 'mahasiddha-sahajayana',
    name: 'Mahāsiddha Movement, Sahajayāna & Essence Mahāmudrā',
    summary:
      'Follows the 8th–12th century *Mahāsiddha* counter-culture (Saraha, Kāṇha, Lakṣmīṅkarā, Tilopa, Nāropa, Maitrīpa) through Apabhraṃśa *dohā* songs, anti-scholastic and anti-caste critique, *sahaja* (co-emergent) realization, and *amanasikāra* Essence *Mahāmudrā* alongside later Tibetan *Sūtra-Mahāmudrā* debates.',
    coreTension:
      'When *Mahāsiddhas* tell practitioners to burn books, drop meditation, and rest in *amanasikāra* ("non-mentation"), how does *Sahaja Mahāmudrā* avoid collapsing into anti-intellectual laziness or dull, unconscious stupor?',
    whyOftenOverlooked:
      'Romanticized portrayals celebrate *Mahāsiddhas* as wild antinomian rebels while ignoring Maitrīpa’s rigorous Sanskrit Madhyamaka–Yogācāra defense of *amanasikāra* and Lakṣmīṅkarā’s explicit ethical compassion.',
  },
  {
    id: 'sandhabhasa-hermeneutics-ethics',
    name: 'Tantric Hermeneutics (Sandhābhāṣā, Ṣaṭkoṭi) & Samaya Ethics',
    summary:
      'Analyzes the canonical hermeneutical codes (*sandhābhāṣā*, *Guhyasamāja* Ch. 18’s *ṣaṭkoṭi* six parameters, *Pradīpoddyotana*’s four exegetical modes), *pañcāmṛta* transgressive symbolism, the Three Vows (*sdom gsum*) integration, and modern Indological debates over literal vs. figurative ritual transgression.',
    coreTension:
      'Were shocking tantric commands ("kill buddhas," "eat forbidden meats," "unite with outcaste women") strictly inner subtle-body codes, actual socio-ritual transgression against Brahmanical purity, or both under strict *samaya* governance?',
    whyOftenOverlooked:
      'Victorian Orientalism condemned Tantra at literal face value as moral decay, while apologetic responses sometimes pretend no historical transgression occurred—neglecting the tradition’s own sophisticated *ṣaṭkoṭi* exegesis.',
  },
];

export const addedLexicon: LexiconEntry[] = [
  {
    term: 'Mantranaya',
    transliteration: 'मन्त्रनय (Mantranaya)',
    tradition: 'Indian Mahāyāna–Vajrayāna Taxonomy',
    meaning:
      'The "Way of Mantras": standard Sanskrit self-designation of Tantric Mahāyāna (contrasted with *Pāramitānaya*, the Way of Perfections).',
    source: 'Nayātrayapradīpa; Bodhipathapradīpa; Advayavajrasaṃgraha',
    contrastTerm: 'Pāramitānaya (Perfection Way)',
    teachingCue:
      'Note that Indian Sanskrit texts far more frequently use *Mantranaya* or *Vajrayāna* alongside *Pāramitānaya* as two branches *within* Mahāyāna.',
  },
  {
    term: 'Abhiṣeka',
    transliteration: 'अभिषेक (Abhiṣeka)',
    tradition: 'Vajrayāna Initiation',
    meaning:
      'Empowerment or Consecration: ritual transmission authorizing a disciple into a *maṇḍala* and planting seeds for *kāya–vāk–citta* realization (fourfold in *Anuttarayoga*: Vase, Secret, Wisdom-Gnosis, Fourth/Word).',
    source: 'Guhyasamāja Ch. 18; Kālacakra; Vajrāvalī',
    contrastTerm: 'Upasampadā (monastic ordination)',
    teachingCue:
      'Modeled historically on medieval Indian royal coronation (*rājyābhiṣeka*), *abhiṣeka* crowns the yogin as sovereign of the *maṇḍala*.',
  },
  {
    term: 'Maṇḍala',
    transliteration: 'मण्डल (Maṇḍala)',
    tradition: 'Vajrayāna Cosmology & Contemplation',
    meaning:
      'Sacred Circle or Palace-Cosmos: purified awakened environment surrounding a central deity, representing the non-dual integration of cosmos, psyche, and five buddha-wisdoms.',
    source: 'Vairocanābhisaṃbodhi; STTS; Niṣpannayogāvalī',
    contrastTerm: 'Bhājana-loka (ordinary impure vessel-world)',
    teachingCue:
      'A *maṇḍala* is not mere decorative art; it is a cognitive blueprint for perceiving reality as sacred awakened geometry.',
  },
  {
    term: 'Mudrā',
    transliteration: 'मुद्रा (Mudrā)',
    tradition: 'Vajrayāna Ritual & Completion Yoga',
    meaning:
      'Seal: spanning symbolic hand gestures (*hasta-mudrā*), physical/visualized consorts (*karmamudrā* / *jñānamudrā*), and the ultimate seal of emptiness (*mahāmudrā*).',
    source: 'Hevajra Tantra; Caturmudrānvaya; STTS',
    contrastTerm: 'Unsealed dualistic action',
    teachingCue:
      'Everything "sealed" by *mahāmudrā* is stamped with emptiness—preventing form from solidifying into *svabhāva*.',
  },
  {
    term: 'Samaya',
    transliteration: 'समय (Samaya)',
    tradition: 'Vajrayāna Ethics & Vows',
    meaning:
      'Sacred Pledge or Binding Commitment: ethical and perceptual vows taken at *abhiṣeka* (especially the fourteen root downfalls), maintaining harmony with guru, *vajra* siblings, and non-dual view.',
    source: 'Guhyasamāja; Cakrasaṃvara; Root Downfalls (*mūlāpatti*) literature',
    contrastTerm: 'Pārājika (monastic defeat) / Samaya transgression',
    teachingCue:
      '*Samaya* literally means "coming together" or "accord"—never let students think tantra has no ethical guardrails.',
  },
  {
    term: 'Devatā-ahaṃkāra',
    transliteration: 'देवताहङ्कार (Devatāhaṅkāra)',
    tradition: 'Utpatti-krama (Generation Stage)',
    meaning:
      'Divine Pride: stable meditative self-identification with the awakened deity’s body, speech, and mind, strictly anchored in prior emptiness realization.',
    source: 'Guhyasamāja; Sādhanamālā; Tsongkhapa’s Sngags rim',
    contrastTerm: 'Laukika-ahaṃkāra (ordinary neurotic ego-grasping)',
    teachingCue:
      'Divine pride directly opposes low self-worth *and* neurotic narcissism by identifying with compassionate empty appearance.',
  },
  {
    term: 'Prabhāsvara',
    transliteration: 'प्रभास्वर (Prabhāsvara)',
    tradition: 'Anuttarayoga Completion Stage',
    meaning:
      'Clear Light or Luminosity: the subtlest, non-conceptual, self-luminous dimension of mind uncovered when all coarse winds dissolve into the heart’s indestructible drop.',
    source: 'Pañcakrama Ch. 2 & 4; Guhyasamāja',
    contrastTerm: 'Āgantuka-kleśa (adventitious mental obscurations)',
    teachingCue:
      'Tantric *prabhāsvara* operationalizes the Sūtra–Tathāgatagarbha thesis of *prakṛtiprabhāsvara-citta* inside subtle-body physiology.',
  },
  {
    term: 'Māyādeha',
    transliteration: 'मायादेह (Māyādeha)',
    tradition: 'Father Tantra / Six Dharmas',
    meaning:
      'Illusory Body: an ethereal, rainbow-like subtle deity body woven exclusively from the very subtle *prāṇa* mounting Clear Light mind (*Pañcakrama* Stage 3).',
    source: 'Pañcakrama Ch. 3 (Svādhiṣṭhānakrama); Six Dharmas of Nāropa',
    contrastTerm: 'Sthūla-deha (gross flesh-and-blood karmic body)',
    teachingCue:
      'The Illusory Body is the tantric engine for manifesting *Saṃbhogakāya* / *Nirmāṇakāya* form without solid attachment.',
  },
  {
    term: 'Caṇḍālī',
    transliteration: 'चण्डाली (Caṇḍālī)',
    tradition: 'Mother Tantra / Six Dharmas (Tib. Gtum mo)',
    meaning:
      'Fierce Inner Heat: subtle yogic fire ignited at the navel *nirmāṇacakra* by drawing winds into *avadhūtī*, melting crown *bodhicitta* to catalyze the Four Blisses.',
    source: 'Hevajra Tantra I.i.31; Ṣaḍdharmopadeśa',
    contrastTerm: 'External fire sacrifice (*homa*)',
    teachingCue:
      'Notice the provocative social pun: *Caṇḍālī* (an "untouchable" fierce woman) lives at the navel and burns away caste and dualistic *skandha* pride.',
  },
  {
    term: 'Lalanā & Rasanā',
    transliteration: 'ललना — रसना (Lalanā / Rasanā)',
    tradition: 'Tantric Subtle Body',
    meaning:
      'The left (*lalanā*, white/moon/wisdom or vowel-side) and right (*rasanā*, red/sun/method) lateral channels flanking the central *avadhūtī*, carrying dualistic conceptual currents.',
    source: 'Hevajra Tantra I.i; Cakrasaṃvara',
    contrastTerm: 'Avadhūtī (non-dual central channel)',
    teachingCue:
      'Left and right channels mirror subject–object split; yoga pulls both currents into the center.',
  },
  {
    term: 'Bindu',
    transliteration: 'बिन्दु (Bindu)',
    tradition: 'Subtle Body & Bliss Yoga (Tib. Thig le)',
    meaning:
      'Vital Drop or Essence: subtle psychophysical droplets (white paternal *haṃ* at crown, red maternal *āḥ* at navel, indestructible drop at heart) supporting bliss and Clear Light.',
    source: 'Hevajra; Kālacakra; Six Dharmas',
    contrastTerm: 'Gross reproductive emission (*kṣara*)',
    teachingCue:
      '*Bindu* operates on multiple levels—from gross vitality to the ultra-subtle heart drop housing consciousness across lifetimes.',
  },
  {
    term: 'Vāyu / Prāṇa',
    transliteration: 'वायु / प्राण (Vāyu / Prāṇa)',
    tradition: 'Subtle Body Physiology (Tib. Rlung)',
    meaning:
      'Vital Wind or Energy-Current: the motile energetic substrate inseparable from mental activity (five root winds and five branch winds).',
    source: 'Pañcakrama; Guhyasamāja; Kālacakra Ch. 2',
    contrastTerm: 'Inert gross matter (*jaḍa-rūpa*)',
    teachingCue:
      'Every mental state—from rage to Clear Light—has an exact wind-profile.',
  },
  {
    term: 'Caturānanda',
    transliteration: 'चतुरानन्द (Caturānanda)',
    tradition: 'Mother & Non-Dual Tantra',
    meaning:
      'The Four Blisses (*ānanda*, *paramānanda*, *viramānanda*, *sahajānanda*) progressively experienced as melted *bodhicitta* traverses the four *cakras* without emission.',
    source: 'Hevajra Tantra I.viii & II.iii',
    contrastTerm: 'Kṣara-sukha (ordinary fleeting orgasmic discharge)',
    teachingCue:
      'The Four Blisses correlate subtle anatomy (*cakras*), phenomenology (joys), and buddhology (Four Kāyas).',
  },
  {
    term: 'Śūnyatābimba',
    transliteration: 'शून्यताबिम्ब (Śūnyatābimba)',
    tradition: 'Kālacakra Ṣaḍaṅgayoga',
    meaning:
      'Empty Form: non-conceptual, luminous rainbow-like visions manifesting spontaneously in space during *Kālacakra*’s Six-Limbed Yoga, free of atomic obstruction.',
    source: 'Kālacakra Tantra Ch. 4–5; Vimalaprabhā',
    contrastTerm: 'Saṃkalpita-rūpa (mentally fabricated visualization)',
    teachingCue:
      '*Kālacakra* distinguishes *deliberately imagined* deity forms from *spontaneously arising* empty forms (*śūnyatābimba*).',
  },
  {
    term: 'Akṣara-mahāsukha',
    transliteration: 'अक्षरमहासुख (Akṣaramahāsukha)',
    tradition: 'Kālacakra Completion Stage',
    meaning:
      'Unchanging Great Bliss: non-emissionary, non-perishing blissful gnosis uniting with *śūnyatābimba* when all winds and drops stabilize in the central channel.',
    source: 'Kālacakra Tantra; Vimalaprabhā',
    contrastTerm: 'Kṣara-sukha (mutable, leaking pleasure)',
    teachingCue:
      '*A-kṣara* literally means "un-flowing / imperishable"—total mastery of subtle retention.',
  },
  {
    term: 'Amanasikāra',
    transliteration: 'अमनसिकार (Amanasikāra)',
    tradition: 'Essence Mahāmudrā / Maitrīpa',
    meaning:
      'Non-Mentation / Non-Conceptual Luminosity: suspending dualistic conceptual attention (*manasikāra*) while abiding in self-luminous (*a-*) non-dual awareness.',
    source: 'Maitrīpa, Amanasikārādhāra; Tilopa’s Gaṅgāmāhāmudropadeśa',
    contrastTerm: 'Acittikā (dull unconscious blankness)',
    teachingCue:
      'Always give Maitrīpa’s two-part gloss: luminous presence (*a-*) + absence of dualistic grasping (*manasikāra*).',
  },
  {
    term: 'Dohākoṣa',
    transliteration: 'दोहाकोष (Dohākoṣa)',
    tradition: 'Sahajayāna / Mahāsiddha Literature',
    meaning:
      'Treasury of Couplets: vernacular Apabhraṃśa rhymed couplets composed by *mahāsiddhas* (Saraha, Kāṇha, Tilopa) mocking empty scholasticism and singing direct *sahaja* realization.',
    source: 'Saraha’s Dohākoṣa; Caryāgīti',
    contrastTerm: 'Sanskrit scholastic *śāstra* prose',
    teachingCue:
      'Writing in vernacular Apabhraṃśa rather than elite Sanskrit was itself a philosophical statement against Brahmanical and monastic elitism.',
  },
  {
    term: 'Ṣaṭkoṭi',
    transliteration: 'षट्कोटि (Ṣaṭkoṭi)',
    tradition: 'Guhyasamāja Hermeneutics',
    meaning:
      'The Six Parameters of tantric scriptural interpretation (*neyārtha/nītārtha*, *sandhāya/na-sandhāya*, *yathāruta/na-yathāruta*), governing how surface verses are decoded.',
    source: 'Guhyasamāja Ch. 18; Candrakīrti’s Pradīpoddyotana',
    contrastTerm: 'Ekānta-yathāruta (univocal naive literalism)',
    teachingCue:
      '*Ṣaṭkoṭi* proves that tantric commentators wielded an exacting philological rulebook before unlocking any cryptic verse.',
  },
  {
    term: 'Samarasa',
    transliteration: 'समरस (Samarasa)',
    tradition: 'Mahāsiddha & Mahāmudrā Praxis',
    meaning:
      'Equal Taste or One Taste: realizing that pleasure and pain, pure and impure, *saṃsāra* and *nirvāṇa*, all share the single non-dual flavor of emptiness-luminosity.',
    source: 'Hevajra Tantra; Saraha; Kagyü Four Yogas of Mahāmudrā',
    contrastTerm: 'Śubhāśubha-vikalpa (dualistic attraction and aversion)',
    teachingCue:
      '*Samarasa* does not mean everything feels numb; it means everything is experienced vividly without preference or clinging.',
  },
  {
    term: 'Caryāgīti',
    transliteration: 'चर्यागीति (Caryāgīti / Caryāpada)',
    tradition: 'Eastern Indian Sahajayāna (8th–12th c.)',
    meaning:
      'Songs of Practice: Old Bengali/Maithili/Odia esoteric songs by *siddhas* (Lūipa, Kāṇha, Bhusuku, Kukkurīpa) encoding subtle-body *avadhūtī* yoga in everyday metaphors (boatman, weaver, deer, *ḍombī*).',
    source: 'Caryāgītikoṣa (ed. Bagchi / Munidatta’s Sanskrit commentary)',
    contrastTerm: 'Formal Sanskrit *stotra* liturgy',
    teachingCue:
      'These songs represent the earliest literary strata of Bengali/eastern Indo-Aryan poetry, proving Tantra reshaped South Asian vernacular culture.',
  },
];

export const addedConcepts: CoreConcept[] = [
  {
    id: 'vt-mahavairocana-bodhicitta',
    name: 'Threefold Mind in Vairocanābhisaṃbodhi (Knowledge of One’s Own Mind)',
    tier: 'Basic',
    subfield: 'paramita-to-mantranaya',
    definition:
      'In *Vairocanābhisaṃbodhi* Ch. 1, Vajrapāṇi’s question "What is omniscience?" receives the famous answer defining *bodhicitta* as knowing one’s own mind truly (*yathābhūtaṃ svacittaparijñāna*), structured across cause (*bodhicitta*), root (*karuṇā*), and culmination (*upāya*).',
    intuitiveAnalogy:
      'Like polishing a muddied gold coin already in one’s pocket: omniscience is not imported from cosmic space, but uncovered by recognizing the luminous non-arising nature of one’s own mind.',
    mechanism:
      'By equating *bodhicitta* with knowing mind’s true nature (empty of intrinsic marks yet luminous and compassionate), the text legitimizes *maṇḍala*, *mantra*, and *mudrā* as direct expressions of awakened mind rather than external magic.',
    nuanceAndEdgeCases:
      'Buddhaguhya’s Tibetan-preserved commentary interprets "knowing one’s own mind" along both Yogācāra (luminosity free of subject–object duality) and Madhyamaka (mind empty of *svabhāva*) lines—never as solipsistic *ātman*.',
    argueAndTeachPlaybook:
      'Use Ch. 1’s dialogue to show students how East Asian *Shingon* (*Kūkai*) and Tibetan *Caryā* Tantra share a common Indian root in *Vairocanābhisaṃbodhi*.',
    linkedConceptIds: ['vt-abhinna-view-method', 'vt-stts-five-abhisambodhis'],
    linkedSuiteIds: ['tathagatagarbha-synthesis', 'yogacara-cittamatra'],
    primarySource: 'Vairocanābhisaṃbodhi Sūtra Ch. 1; Buddhaguhya’s Vṛtti',
    recallAnchor: 'Omniscience = knowing one’s own mind truly (*bodhicitta* cause, *karuṇā* root, *upāya* culmination).',
  },
  {
    id: 'vt-stts-five-abhisambodhis',
    name: 'Fivefold Awakening (Pañcākārābhisaṃbodhi) in STTS',
    tier: 'Intermediate',
    subfield: 'paramita-to-mantranaya',
    definition:
      'The five-step meditative template introduced in the *Sarvatathāgatatattvasaṃgraha* (*STTS*) by which Sarvārthasiddha attains complete Buddhahood as Mahāvairocana—subsequently becoming the structural template for *Yoga* and *Anuttarayoga* generation liturgies.',
    intuitiveAnalogy:
      'A five-stage photographic development process: first revealing the blank moon-mirror of mind, then focusing the vajra-insight, stabilizing the awakened symbol, sealing full deity-body, and radiating light to all beings.',
    mechanism:
      'The five stages unfold sequentially: (1) realizing pure *bodhicitta* as a full moon disc (*cittaprativedha*), (2) visualizing the moon disc itself, (3) generating the *vajra* symbol (*samādhi-sattva*), (4) fusing into the full deity body (*vajrakāya*), and (5) radiating buddha-activity across the *Vajradhātu* *maṇḍala*.',
    nuanceAndEdgeCases:
      'Notice the deliberate polemical shift from Pāli/early Mahāyāna biography: Śākyamuni’s austere asceticism at Bodhgayā is judged incomplete until all Tathāgatas instruct him in inner *vajra-bodhicitta* visualization in Akaniṣṭha.',
    argueAndTeachPlaybook:
      'Contrast Bodhgayā’s historical enlightenment under a tree with *STTS*’s cosmic Akaniṣṭha awakening to illustrate Tantra’s shift from historical biography to contemplative *maṇḍala* psychology.',
    linkedConceptIds: ['vt-mahavairocana-bodhicitta', 'vt-deity-yoga'],
    linkedSuiteIds: ['prajnaparamita-mahayana'],
    primarySource: 'Sarvatathāgatatattvasaṃgraha Ch. 1; Ānandagarbha’s Tattvālokakarī',
    recallAnchor: 'Moon disc → Vajra → Deity body → Cosmic Vairocana (*STTS* Five Abhisaṃbodhis).',
  },
  {
    id: 'vt-four-superiorities-mantranaya',
    name: 'Tripiṭakamāla’s Four Superiorities of Mantranaya',
    tier: 'Intermediate',
    subfield: 'paramita-to-mantranaya',
    definition:
      'The classic fourfold criterion formulated in Tripiṭakamāla’s *Nayātrayapradīpa* explaining why *Mantranaya* surpasses *Pāramitānaya* in efficacy despite sharing the same ultimate goal (*ekārtha*).',
    intuitiveAnalogy:
      'Four advantages of an experienced mountain guide with climbing gear over walking barefoot through brambles: same summit, dramatically safer, richer, and faster ascent.',
    mechanism:
      'Tripiṭakamāla enumerates: (1) *asammoha* (non-delusion regarding methods), (2) *bahūpāya* (abundance of skillful means: deity, mantra, mudrā, subtle-body), (3) *aduṣkaratva* (absence of extreme ascetic self-mortification or multi-eon hardship), and (4) *tīkṣṇendriya* (suitability for sharp faculties capable of bliss–emptiness).',
    nuanceAndEdgeCases:
      'Because *aduṣkaratva* ("not difficult/harsh") literally includes engaging sensory pleasure skillfully rather than severe asceticism, commentators warn it requires *sharper* discipline (*samaya*), not moral laxity.',
    argueAndTeachPlaybook:
      'Have students recite the four reasons whenever asked "Why Vajrayāna if Madhyamaka already has full *śūnyatā*?"',
    linkedConceptIds: ['vt-phalayana-method', 'vt-mahasiddha-anti-scholasticism'],
    linkedSuiteIds: ['nagarjuna-madhyamaka'],
    primarySource: 'Tripiṭakamāla, Nayātrayapradīpa; quoted in Atiśa’s Bodhipathapradīpapañjikā & Sngags rim chen mo',
    recallAnchor: 'Non-delusion + Abundant Methods + Non-hardship + Sharp Faculties = *Mantranaya* superiority.',
  },
  {
    id: 'vt-vairochana-shingon-bridge',
    name: 'Two-Maṇḍala System (Garbhadhātu & Vajradhātu) as Early Tantric Synthesis',
    tier: 'Intermediate',
    subfield: 'paramita-to-mantranaya',
    definition:
      'The pairing of *Vairocanābhisaṃbodhi* (*Garbhadhātu* / Womb-Matrix *Maṇḍala* of innate compassionate principle) with *Sarvatathāgatatattvasaṃgraha* (*Vajradhātu* / Diamond-Realm *Maṇḍala* of awakened gnosis), forming the doctrinal core of East Asian *Zhenyan*/*Shingon* and early Indo-Tibetan Yoga Tantra.',
    intuitiveAnalogy:
      'The Matrix (*Garbha*) is the fertile womb of innate compassion and buddha-potential; the Diamond (*Vajra*) is the razor-sharp crystal of awakened wisdom activating that potential.',
    mechanism:
      'Master Śubhākarasiṃha, Vajrabodhi, Amoghavajra, and Kūkai harmonized these two 7th-century scriptures into a single non-dual bipolarity (*ri-chi funi* / principle and wisdom non-dual), predating the fierce *Anuttarayoga* shift in India.',
    nuanceAndEdgeCases:
      'While Tibet later added *Anuttarayoga* (*Guhyasamāja–Kālacakra*) atop *Yoga* Tantra, China and Japan largely stabilized esoteric Buddhism around this *Caryā–Yoga* synthesis—avoiding transgressive *yoginī* sexual yogas.',
    argueAndTeachPlaybook:
      'Use the *Garbha–Vajra* pairing to explain why Japanese *Shingon* ("Mikkyō") looks strikingly sober and monastic compared to Indo-Tibetan *Cakrasaṃvara* or *Hevajra*.',
    linkedConceptIds: ['vt-mahavairocana-bodhicitta', 'vt-stts-five-abhisambodhis'],
    linkedSuiteIds: ['chinese-buddhist-schools', 'japanese-modern-kyoto'],
    primarySource: 'Vairocanābhisaṃbodhi; STTS; Amoghavajra & Kūkai’s Benkenmitsu nikyōron',
    recallAnchor: 'Garbha (Matrix/Compassion, *Vairocanābhisaṃbodhi*) + Vajra (Gnosis, *STTS*) = East Asian Tantric Axis.',
  },
  {
    id: 'vt-ratnakarasanti-tantric-yogacara',
    name: 'Ratnākaraśānti’s Nirākāra Yogācāra Reading of Tantra',
    tier: 'Expert',
    subfield: 'paramita-to-mantranaya',
    definition:
      'The sophisticated late-Pāla synthesis by Vikramaśīla master Ratnākaraśānti (11th c.), interpreting *Hevajra* and *Guhyasamāja* through *Alīkākāra* ("false-aspect" / *Nirākāra*) Yogācāra rather than Madhyamaka.',
    intuitiveAnalogy:
      'When a mirror shows false reflections of castles and dragons, the images (*ākāra*) are illusory fabrications, yet the pure luminosity (*prakāśa*) of the mirror itself is undeniably real and self-knowing.',
    mechanism:
      'In *Muktāvalī* and *Prajñāpāramitopadeśa*, Ratnākaraśānti argues that dualistic phenomenal forms are utterly false superimpositions (*alīka*), whereas non-dual, aspectless, self-luminous awareness (*prakāśamātra* / *svasaṃvedana*) experiencing *mahāsukha* is the ultimate *pariniṣpanna* reality.',
    nuanceAndEdgeCases:
      'Fiercely contested by Jñānaśrīmitra (*Sākāra* Yogācārin) and by Madhyamaka commentators (like Tibetan Prāsaṅgikas), who argue that even luminous self-awareness lacks *svabhāva* and depends on emptiness.',
    argueAndTeachPlaybook:
      'Demonstrate that Indian *Anuttarayoga* Tantra hosted genuine inter-school philosophical warfare: *Hevajra* was claimed simultaneously by Yogācāra (*Ratnākaraśānti*) and Madhyamaka (*Maitrīpa*/Candrakīrti).',
    linkedConceptIds: ['vt-maitripa-apratisthana', 'vt-yuganaddha-bliss-emptiness'],
    linkedSuiteIds: ['yogacara-cittamatra', 'pramana-epistemology'],
    primarySource: 'Ratnākaraśānti, Muktāvalī (Hevajra Pañjikā) & Bhramahara',
    recallAnchor: 'False images (*alīka*) + Real aspectless luminosity (*prakāśa*) = Ratnākaraśānti’s Tantric Yogācāra.',
  },
  {
    id: 'vt-maitripa-apratisthana',
    name: 'Maitrīpa’s Apratiṣṭhāna Madhyamaka in Tantric Epistemology',
    tier: 'Expert',
    subfield: 'paramita-to-mantranaya',
    definition:
      'Advayavajra/Maitrīpa’s classification of ultimate Buddhist philosophy in *Tattvaratnāvalī* as *Apratiṣṭhāna* ("non-abiding") Madhyamaka—distinguished from *Māyopamādvaya* ("illusion-like non-duality") and positioned as the philosophical bedrock of *Mahāmudrā* and *Anuttarayoga*.',
    intuitiveAnalogy:
      'Rather than clinging to the world as "like a real dream-illusion" (*māyopamādvaya*), *Apratiṣṭhāna* releases even the concept of illusion, leaving awareness utterly ungrounded in any conceptual extreme.',
    mechanism:
      'In *Tattvaratnāvalī*, Maitrīpa maps the four Buddhist schools (Vaibhāṣika, Sautrāntika, Yogācāra [*sākāra*/*nirākāra*], Madhyamaka), arguing that *Apratiṣṭhāna* Madhyamaka—holding neither existence, non-existence, both, nor neither—harmonizes seamlessly with *sahaja* *Mahāmudrā* and *amanasikāra*.',
    nuanceAndEdgeCases:
      'Scholarly debate persists over how far Maitrīpa’s *Apratiṣṭhāna* aligns with Candrakīrti’s *Prāsaṅgika* vs. retaining Yogācāra *svasaṃvedana* undertones via *prakāśa*/*amanasikāra*.',
    argueAndTeachPlaybook:
      'Cite *Tattvaratnāvalī* as proof that 11th-century *siddha* masters were master doxographers who positioned *Mahāmudrā* directly atop Madhyamaka dialectics.',
    linkedConceptIds: ['vt-ratnakarasanti-tantric-yogacara', 'vt-sahaja-mahamudra'],
    linkedSuiteIds: ['nagarjuna-madhyamaka', 'tibetan-scholasticism'],
    primarySource: 'Maitrīpa (Advayavajra), Tattvaratnāvalī & Tattvadaśaka',
    recallAnchor: 'Maitrīpa’s apex: *Apratiṣṭhāna* (Non-Abiding) Madhyamaka + *Mahāmudrā*.',
  },
  {
    id: 'vt-kriya-carya-outer-tantras',
    name: 'Kriyā and Caryā Tantra Ritual-Ethical Epistemology',
    tier: 'Basic',
    subfield: 'tantra-taxonomies',
    definition:
      'The foundational two classes of the Sarma fourfold tantra taxonomy (*Kriyā* = Action; *Caryā* = Performance), characterized by strict purity/dietary observances, external *maṇḍala* altars, and relational devotion to the deity as lord (*Kriyā*) or companion (*Caryā*).',
    intuitiveAnalogy:
      'Before moving into an unfamiliar high-voltage laboratory, an apprentice learns cleanroom protocols, calibrated tools, and respectful precision (*Kriyā* and *Caryā*).',
    mechanism:
      'By purifying speech through *mantra*, body through *mudrā* and ritual ablutions (*śauca*), and mind through deity-recollection (*buddhānusmṛti*), *Kriyā* and *Caryā* bridge ordinary dualistic devotion with empty awareness (*paramārtha-dhyāna* / "threefold fire/sound/liberation-end" concentration).',
    nuanceAndEdgeCases:
      'Even *Kriyā* Tantra (e.g., *Susiddhikara*, *Subāhuparipṛcchā*) contains genuine contemplative emptiness (*niḥsvabhāva*) stages—it is never mere blind superstition, though its emphasis remains predominantly external.',
    argueAndTeachPlaybook:
      'Remind learners that *Kriyā* and *Caryā* remain actively practiced across Tibet and East Asia (e.g., *Avalokiteśvara*, *Tārā*, *Mañjuśrī*, *Bhaiṣajyaguru* cycles) and are not obsolete.',
    linkedConceptIds: ['vt-fourfold-tantra-taxonomy', 'vt-mahavairocana-bodhicitta'],
    linkedSuiteIds: ['early-buddhist-praxis', 'prajnaparamita-mahayana'],
    primarySource: 'Susiddhikara Tantra; Subāhuparipṛcchā; Vairocanābhisaṃbodhi',
    recallAnchor: 'Kriyā = outer ritual / servant-lord; Caryā = balanced outer-inner / friend-friend.',
  },
  {
    id: 'vt-yogottara-vs-yogini',
    name: 'Yogottara (Father) vs. Yoginī (Mother) Structural Divergences',
    tier: 'Advanced',
    subfield: 'tantra-taxonomies',
    definition:
      'The structural and thematic contrast between earlier *Anuttarayoga* (*Yogottara* / Father Tantras like *Guhyasamāja* and *Kṛṣṇayamāri*) and later *Yoginī* (Mother) Tantras (*Cakrasaṃvara*, *Hevajra*, *Buddha-kapāla*, *Caturyoginīsaṃpuṭa*).',
    intuitiveAnalogy:
      'If Father Tantras resemble an imperial cosmic architecture centered on a royal Buddha-family *maṇḍala*, Mother Tantras resemble fierce charnel-ground *ḍākinī* gatherings dancing through subtle inner heat.',
    mechanism:
      'Father Tantras foreground *Akṣobhya*/*Vairocana* *maṇḍalas*, elaborate *pañcakrama* subtle-body stages leading to *māyādeha*, and anger-transformation; Mother Tantras foreground fierce *Heruka*/*Vajravārāhī*/*Ḍākinī* retinues, *pīṭha* sacred geography mapped onto the body, *caṇḍālī* inner fire, and desire-bliss transformation.',
    nuanceAndEdgeCases:
      'Historically (as Sanderson showed), *Yoginī* Tantras absorb substantial charnel-ground *Vidyāpīṭha* Śaiva vocabulary and iconography while completely replacing Śaiva *ātman*/*bhairava* metaphysics with Buddhist *anātman*, *śūnyatā*, and *karuṇā*.',
    argueAndTeachPlaybook:
      'Show how *Cakrasaṃvara*’s 24 *pīṭhas* map external Indian pilgrimage sites directly onto 24 anatomical locations inside the yogin’s body!',
    linkedConceptIds: ['vt-father-mother-nondual', 'vt-cakrasamvara-pitha-body'],
    linkedSuiteIds: ['tibetan-scholasticism'],
    primarySource: 'Guhyasamāja; Cakrasaṃvara; Abhidhānottara; Sanderson (2009) "The Śaiva Age"',
    recallAnchor: 'Yogottara/Father = royal *Guhyasamāja* + *māyādeha*; Yoginī/Mother = charnel *ḍākinī* + *caṇḍālī* bliss.',
  },
  {
    id: 'vt-cakrasamvara-pitha-body',
    name: 'Sacred Geography as Subtle Body (24 Pīṭhas in Cakrasaṃvara)',
    tier: 'Advanced',
    subfield: 'tantra-taxonomies',
    definition:
      'The *Cakrasaṃvara Tantra*’s systematic internalization of 24 Indian sacred pilgrimage sites (*pīṭha*, *upapīṭha*, *kṣetra*, etc.) directly onto 24 channels, joints, and bodily constituents (*dhātu*) of the practitioner’s body.',
    intuitiveAnalogy:
      'Rather than trekking thousands of miles across India to visit sacred shrines, the yogin discovers the entire map of India’s holy power-places woven into their own spine, skull, and bloodstream.',
    mechanism:
      'Each of the 24 inner *pīṭhas* pairs a heroic *vīra* (method/wind) with a *ḍākinī* (wisdom/channel-constituent). Meditating on this inner *maṇḍala* consecrates everyday anatomy as an awakened landscape (*kāyamaṇḍala*).',
    nuanceAndEdgeCases:
      'Historically preserves geographical data of medieval Indian *śākta/śaiva* sites (e.g., Oḍḍiyāna, Jālandhara, Pūrṇagiri, Kāmarūpa) while philosophically neutralizing external pilgrimage dependence in favor of inner realization.',
    argueAndTeachPlaybook:
      'Connect this to *Saraha*’s *Dohākoṣa*: "Why wander to rivers and *pīṭhas*? Within this body dwell all sacred places!"',
    linkedConceptIds: ['vt-yogottara-vs-yogini', 'vt-subtle-body-nadi-prana-bindu'],
    linkedSuiteIds: ['early-buddhist-praxis'],
    primarySource: 'Cakrasaṃvara Tantra; Kambala & Bhavabhaṭṭa’s Commentaries',
    recallAnchor: '24 outer Indian *pīṭhas* = 24 inner subtle-body channels/loci (*kāyamaṇḍala*).',
  },
  {
    id: 'vt-guhyagarbha-mahayoga',
    name: 'Guhyagarbha Tantra & Nyingma Mahāyoga View of Primordial Purity',
    tier: 'Advanced',
    subfield: 'tantra-taxonomies',
    definition:
      'The foundational *Mahāyoga* scripture of the Nyingma school (*Guhyagarbha Māyājāla Tantra*), teaching that all phenomena are primordially pure (*dag pa*) and spontaneously complete as the peaceful and wrathful *maṇḍala* of Samantabhadra.',
    intuitiveAnalogy:
      'A crystal ball resting on colored cloth looks red or blue, yet never loses its spotless transparency; *saṃsāra* is simply misrecognizing the crystal’s own display.',
    mechanism:
      'Combines *bden gnyis dbyer med* (inseparability of appearance and emptiness as the Two Truths) with *three samādhis* (*suchness*, *all-illuminating compassion*, *causal seed*), grounding *Mahāyoga* deity-yoga directly in innate primordial buddhahood rather than solely future attainment.',
    nuanceAndEdgeCases:
      'Debated in 11th-century Tibet when Sarma translators questioned its Sanskrit pedigree prior to the discovery of Sanskrit fragments/parallels and Rongzompa & Longchenpa’s monumental defenses (*Dkon mchog ’grel*, *Phyogs bcu mun sel*).',
    argueAndTeachPlaybook:
      'Pair *Guhyasamāja* (Sarma Father Tantra paradigm) with *Guhyagarbha* (Nyingma *Mahāyoga* paradigm) to prevent Sarma-only blind spots in Tantra surveys.',
    linkedConceptIds: ['vt-fourfold-tantra-taxonomy', 'vt-sahaja-mahamudra'],
    linkedSuiteIds: ['tibetan-scholasticism', 'tathagatagarbha-synthesis'],
    primarySource: 'Guhyagarbha Tantra (Māyājāla); Rongzompa’s Dkon mchog ’grel; Longchenpa’s Phyogs bcu mun sel',
    recallAnchor: 'Guhyagarbha = Nyingma *Mahāyoga* root: appearance and emptiness indivisible as Samantabhadra’s *maṇḍala*.',
  },
  {
    id: 'vt-arya-vs-jnanapada',
    name: 'Ārya vs. Jñānapāda Guhyasamāja Exegetical Traditions',
    tier: 'Expert',
    subfield: 'tantra-taxonomies',
    definition:
      'The two major Indian commentarial schools of the *Guhyasamāja Tantra*: the *Ārya* (*’Phags lugs*) school of Nāgārjuna, Āryadeva, and Candrakīrti, versus the *Jñānapāda* (*Ye shes zhabs*) school founded by Buddhajñānapāda (8th–9th c.).',
    intuitiveAnalogy:
      'Two master architectural blueprints drawn from the same blueprint text: one places Akṣobhyavajra at the center and builds the Five Stages (*Pañcakrama*), while the other places Mañjuvajra at the center and emphasizes Four Drops/Branches.',
    mechanism:
      'Beyond iconographic deity shifts (32-deity *Akṣobhyavajra* vs. 19-deity *Mañjuvajra*), the *Ārya* lineage systematized the *ṣaṭkoṭi* hermeneutics and *Pañcakrama* Illusory Body/Clear Light stages, whereas *Jñānapāda* focused on *bodhicitta* drops, *bindu-yoga*, and distinctive *utpatti–saṃpanna* structures.',
    nuanceAndEdgeCases:
      'Early Nyingma *Mahāyoga* shows notable affinity with *Jñānapāda* motifs, whereas later Sakya and especially Gelug traditions elevated the *Ārya* *Guhyasamāja* lineage as "king of Tantras."',
    argueAndTeachPlaybook:
      'Clarify for advanced learners that "Nāgārjuna" and "Candrakīrti" of the *Ārya Guhyasamāja* tradition are placed centuries after 2nd-c. Mādhyamika Nāgārjuna by modern historians, though revered as the same figures in Tibetan tradition.',
    linkedConceptIds: ['vt-panchakrama-overview', 'vt-two-candrakirtis'],
    linkedSuiteIds: ['nagarjuna-madhyamaka', 'tibetan-scholasticism'],
    primarySource: 'Pañcakrama; Pradīpoddyotana; Buddhajñānapāda’s Samantabhadrasādhana',
    recallAnchor: 'Ārya (Akṣobhya + *Pañcakrama* + *Pradīpoddyotana*) vs. Jñānapāda (Mañjuvajra + *Samantabhadrasādhana*).',
  },
  {
    id: 'vt-bodhicitta-semantic-shift',
    name: 'Bodhicitta’s Dual Shift: Altruistic Resolve & Subtle Bindu',
    tier: 'Intermediate',
    subfield: 'bliss-emptiness-yuganaddha',
    definition:
      'The semantic expansion of *bodhicitta* ("awakening mind") from Mahāyāna ethical resolve and ultimate emptiness (*saṃvṛti/paramārtha bodhicitta*) to subtle psychophysical vital essence (*kuṇḍa/bindu* drops) in *Anuttarayoga* Tantra.',
    intuitiveAnalogy:
      'Just as "heart" means both emotional courage and the physical muscular organ pumping blood, *bodhicitta* in Tantra unites altruistic wisdom-intent with the literal subtle energetic drops supporting bliss.',
    mechanism:
      'When white and red *bodhicitta* drops melt and unite in the central channel without downward emission, physical vitality becomes the direct somatic vehicle for non-dual realization of ultimate *bodhicitta* (emptiness–bliss).',
    nuanceAndEdgeCases:
      'Crucially, tantric *bindu-bodhicitta* never replaces altruistic *bodhicitta*; rather, as *Bodhicittavivaraṇa* and *Hevajra* insist, dropping compassionate resolve degrades subtle drop yoga into mere physicalism.',
    argueAndTeachPlaybook:
      'Trace *bodhicitta* across three suites: altruistic vow (*Prajñāpāramitā*) → emptiness/non-duality (*Madhyamaka*) → subtle white/red drops (*Vajrayāna*).',
    linkedConceptIds: ['vt-yuganaddha-bliss-emptiness', 'vt-subtle-body-nadi-prana-bindu'],
    linkedSuiteIds: ['prajnaparamita-mahayana', 'nagarjuna-madhyamaka'],
    primarySource: 'Hevajra Tantra I.x; Guhyasamāja; Bodhicittavivaraṇa',
    recallAnchor: 'Relative *bodhicitta* (compassion) + Ultimate *bodhicitta* (emptiness) + Tantric *bodhicitta* (melted subtle *bindu*).',
  },
  {
    id: 'vt-four-joys-and-moments',
    name: 'Four Blisses (Caturānanda) & Four Moments (Caturkṣaṇa)',
    tier: 'Advanced',
    subfield: 'bliss-emptiness-yuganaddha',
    definition:
      'The correlated phenomenological and temporal anatomy in *Hevajra* Tantra (II.iii) pairing the Four Blisses (*ānanda, paramānanda, viramānanda, sahajānanda*) with the Four Moments (*vicitra, vipāka, vimarda, vilakṣaṇa*) during *bindu* descent/ascent.',
    intuitiveAnalogy:
      'A four-frame slow-motion camera capturing the exact micro-moment when ordinary sensory excitement transforms into timeless non-dual clarity.',
    mechanism:
      '*Vicitra* ("variegated") corresponds to initial *ānanda*; *vipāka* ("ripening") to *paramānanda*; *vimarda* ("crushing/reflecting") to *viramānanda*/*sahajānanda*; and *vilakṣaṇa* ("markless/transcending marks") to the pure non-conceptual *sahaja* realization free of passion and non-passion.',
    nuanceAndEdgeCases:
      'The Four Moments provide an explicit *anti-hedonic safeguard*: *vilakṣaṇa* ("devoid of ordinary marks") specifies that ultimate *sahaja* is recognized only when clinging to pleasure *and* aversion to cessation both vanish.',
    argueAndTeachPlaybook:
      'Point to *vilakṣaṇa* ("markless") to refute claims that *Hevajra*’s Four Blisses merely celebrate ordinary erotic climax.',
    linkedConceptIds: ['vt-yuganaddha-bliss-emptiness', 'vt-bodhicitta-semantic-shift'],
    linkedSuiteIds: ['early-buddhist-praxis'],
    primarySource: 'Hevajra Tantra II.iii.4–14; Kāṇha’s Yogaratnamālā',
    recallAnchor: 'Four Moments (*vicitra, vipāka, vimarda, vilakṣaṇa*) map the Four Blisses down to markless *sahaja*.',
  },
  {
    id: 'vt-karmamudra-vs-jnanamudra',
    name: 'Karmamudrā, Jñānamudrā & Mahāmudrā: Graduated Seals of Bliss',
    tier: 'Advanced',
    subfield: 'bliss-emptiness-yuganaddha',
    definition:
      'The classical Completion-Stage distinction between working with an external physical consort (*karmamudrā*), an internally visualized wisdom consort (*jñānamudrā*), and realizing the non-dual Seal of Emptiness–Bliss (*mahāmudrā*) directly.',
    intuitiveAnalogy:
      'Training wheels vs. inner balance: for rare practitioners with total subtle-wind mastery, *karmamudrā* externally catalyzes *bindu* melting; for monastic or solitary adepts, *jñānamudrā* and *caṇḍālī* catalyze the exact same inner channel-melt internally.',
    mechanism:
      'Both *karmamudrā* and *jñānamudrā* serve merely as *causes* (*hetu*) to draw winds into *avadhūtī* and melt the drops; *mahāmudrā* is the *fruit*—non-conceptual Clear Light united with emptiness.',
    nuanceAndEdgeCases:
      'Strict prerequisites govern *karmamudrā*: Atiśa (*Bodhipathapradīpa*) famously restricted full Secret/Wisdom empowerments for ordained monks lest Vinaya vows collapse, whereas Tsongkhapa and Sakya masters affirmed monks can attain complete Buddhahood via *jñānamudrā* + *caṇḍālī* (or taking lay *siddha* vows if practicing *karmamudrā*).',
    argueAndTeachPlaybook:
      'Use Atiśa’s *Bodhipathapradīpa* restriction to illustrate how Indian and Tibetan monastics regulated *karmamudrā* rather than treating it as casual romance.',
    linkedConceptIds: ['vt-yuganaddha-bliss-emptiness', 'vt-three-vows-samaya'],
    linkedSuiteIds: ['tibetan-scholasticism'],
    primarySource: 'Atiśa, Bodhipathapradīpa; Maitrīpa, Caturmudrānvaya; Tsongkhapa, Sngags rim chen mo',
    recallAnchor: '*Karmamudrā* (external consort) & *Jñānamudrā* (visualized consort) are tools; *Mahāmudrā* is the non-dual realization.',
  },
  {
    id: 'vt-kalacakra-aksara-bliss',
    name: 'Kālacakra’s Akṣara-Mahāsukha & Stacked-Drop Imperishability',
    tier: 'Expert',
    subfield: 'bliss-emptiness-yuganaddha',
    definition:
      'The *Kālacakra Tantra*’s radical doctrine of *akṣara-mahāsukha* ("unchanging/non-emitting great bliss"): attaining Buddhahood by stabilizing 21,600 subtle drops sequentially stacked within the central channel without a single drop lost.',
    intuitiveAnalogy:
      'Ordinary pleasure is like spending coins from a finite jar; *akṣara-mahāsukha* melts and locks every coin into a permanent radiant pillar of gold that never leaks.',
    mechanism:
      'Mapping 21,600 daily breaths onto 21,600 karmic drops and 21,600 *śūnyatābimba* moments, *Kālacakra*’s *ṣaḍaṅgayoga* systematically burns away coarse material aggregates (*skandhas*) until the yogin’s body becomes pure luminous empty form (*śūnyatābimba*) pervaded by unchanging bliss.',
    nuanceAndEdgeCases:
      '*Kālacakra* delivers the harshest canonical polemic against ordinary emission (*kṣara*), warning that any practice causing semen/bindu discharge fails *paramārtha* entirely and belongs only to worldly lust.',
    argueAndTeachPlaybook:
      'Cite *Kālacakra*’s math (21,600 breaths/day) to show how *Vimalaprabhā* weaves physiology, astronomy, and strict anti-hedonistic ethics into one cohesive whole.',
    linkedConceptIds: ['vt-kalacakra-sadangayoga', 'vt-yuganaddha-bliss-emptiness'],
    linkedSuiteIds: ['tibetan-scholasticism'],
    primarySource: 'Kālacakra Tantra Ch. 4–5; Puṇḍarīka’s Vimalaprabhā',
    recallAnchor: '21,600 breaths/drops → zero emission → *akṣara-mahāsukha* + *śūnyatābimba*.',
  },
  {
    id: 'vt-five-wisdoms-five-poisons',
    name: 'Transmutation of the Five Poisons into Five Buddha-Wisdoms',
    tier: 'Basic',
    subfield: 'bliss-emptiness-yuganaddha',
    definition:
      'The symmetrical tantric psychology mapping the five fundamental afflictions (*kleśa*: delusion, anger, pride, attachment/desire, envy/jealousy) onto the five awakened Buddha-Wisdoms (*dharmadhātu*, *ādarśa*, *samatā*, *pratyavekṣaṇa*, *kṛtyānuṣṭhāna*) and Five Buddhas.',
    intuitiveAnalogy:
      'Like refining crude ore: poison is not destroyed into nothingness; the exact energetic raw material of anger becomes razor-sharp mirror clarity, and desire becomes vivid discriminating appreciation.',
    mechanism:
      'Rooted in Yogācāra’s four/five wisdoms and extended through *STTS* and *Guhyasamāja*, each *kleśa* is recognized in *saṃsāra* as a misdirected distortion of a specific aspect of enlightened awareness, purified when grasped essence dissolves into *maṇḍala* wisdom.',
    nuanceAndEdgeCases:
      'Traditional mappings vary slightly across *Kriyā/Yoga* vs. *Anuttarayoga* systems (e.g., Vairocana vs. Akṣobhya switching between center and east, and thus delusion vs. anger switching between *dharmadhātu* and *ādarśa* wisdoms).',
    argueAndTeachPlaybook:
      'Remind advanced learners of the Vairocana/Akṣobhya swap between *STTS* (Vairocana center) and *Guhyasamāja* (Akṣobhya center) so they don’t overgeneralize one fixed table.',
    linkedConceptIds: ['vt-klesa-transformation', 'vt-mandala-architecture'],
    linkedSuiteIds: ['yogacara-cittamatra'],
    primarySource: 'STTS; Guhyasamāja; Hevajra Tantra; Tibetan Maṇḍala Commentaries',
    recallAnchor: 'Delusion/Anger/Pride/Desire/Envy → Five Buddha-Families & Five Wisdoms.',
  },
  {
    id: 'vt-mandala-architecture',
    name: 'Maṇḍala as Cognitive Architecture & Pure Environment',
    tier: 'Basic',
    subfield: 'utpatti-sampanna-krama',
    definition:
      'The multi-layered symbolic palace-cosmos visualized in *Utpatti-krama*—four square walls, four gateways, central *lotus* seat, surrounding *śmaśāna* charnel grounds—serving as a complete cognitive map of purified *skandhas*, elements, and sensory realms.',
    intuitiveAnalogy:
      'A psychological architectural model: every doorway, pillar, and guardian corresponds to a purified facet of perception (Four Immeasurables, Four Foundations of Mindfulness, 37 Factors of Awakening).',
    mechanism:
      'By replacing chaotic, self-centered perception of an ordinary room with a symmetrical four-gated *maṇḍala* resting in emptiness, the practitioner trains perception to experience every phenomenon (*dhātu*, *āyatana*) as radiant, interconnected, and free of defilement.',
    nuanceAndEdgeCases:
      'Sand *maṇḍalas* (e.g., *Kālacakra* or *Guhyasamāja*) are ritually swept away at completion to dramatize impermanence and *śūnyatā*, preventing attachment even to sacred geometry.',
    argueAndTeachPlaybook:
      'Decode the 4 gates = Four Immeasurables (*brahmavihāra*) / Four Mindfulnesses to show how deeply early Buddhist categories are embedded inside Tantric iconography.',
    linkedConceptIds: ['vt-deity-yoga', 'vt-five-wisdoms-five-poisons'],
    linkedSuiteIds: ['early-buddhist-praxis'],
    primarySource: 'Abhayākaragupta, Niṣpannayogāvalī; Guhyasamāja; Vairocanābhisaṃbodhi',
    recallAnchor: 'Square palace + 4 gates + 37 Enlightenment Factors + swept away at end = *maṇḍala* pedagogy.',
  },
  {
    id: 'vt-subtle-vs-gross-utpatti',
    name: 'Gross vs. Subtle Generation Stage (Sthūla vs. Sūkṣma Utpatti-krama)',
    tier: 'Advanced',
    subfield: 'utpatti-sampanna-krama',
    definition:
      'The twofold internal division of Generation Stage: *Sthūla* (Gross) Generation visualizes the entire *maṇḍala* palace and deities vividly, whereas *Sūkṣma* (Subtle) Generation concentrates a tiny drop (*bindu* / *sūkṣma-vajra*) at a nasal or heart center to stabilize single-pointed *śamatha*.',
    intuitiveAnalogy:
      'First painting a vast panoramic mural (*sthūla*), then focusing the entire light of the projector onto a single pinpoint lens (*sūkṣma*) until wind begins to enter the central channel.',
    mechanism:
      'Subtle *utpatti-krama* directly bridges imagination and physiology: holding the mind effortlessly on a mustard-seed-sized *bindu* containing the full *maṇḍala* naturally pacifies coarse discursive thought and begins drawing *prāṇa* inward.',
    nuanceAndEdgeCases:
      'Scholars note that *sūkṣma-yoga* in *Guhyasamāja* Ch. 6–12 serves as the exact hinge between conceptual deity visualization and non-conceptual *Pañcakrama* Completion practice.',
    argueAndTeachPlaybook:
      'Use this distinction to counter the misconception that *Utpatti-krama* is just "daydreaming colorful pictures"—its subtle phase is ferocious single-pointed concentration.',
    linkedConceptIds: ['vt-deity-yoga', 'vt-panchakrama-overview'],
    linkedSuiteIds: ['early-buddhist-praxis'],
    primarySource: 'Guhyasamāja Ch. 6–12; Āryadeva’s Caryāmelāpakapradīpa; Tsongkhapa’s Sngags rim',
    recallAnchor: 'Gross = full *maṇḍala* clarity; Subtle = tiny *bindu* concentration bridging into Completion.',
  },
  {
    id: 'vt-panchakrama-overview',
    name: 'Pañcakrama (Five Stages) of Ārya Guhyasamāja Completion Stage',
    tier: 'Advanced',
    subfield: 'utpatti-sampanna-krama',
    definition:
      'The authoritative five-stage Completion-Stage manual attributed to the tantric Nāgārjuna: (1) *Vajrajāpa* (wind-mantra/speech isolation), (2) *Cittaviśuddhi* / *Sarvaśuddhi* (mind isolation/exemplar clear light), (3) *Svādhiṣṭhāna* (Illusory Body), (4) *Abhisaṃbodhi* (Ultimate Clear Light), and (5) *Yuganaddha* (Union-in-Pair).',
    intuitiveAnalogy:
      'Tuning a cosmic instrument in five stages: quiet the breath-strings (1), calm the mind-resonator (2), forge a subtle crystal violin (3), strike the pure soundless note (4), and play endlessly without separating player and music (5).',
    mechanism:
      'Each stage systematically peels off grosser layers of dualistic karmic winds: Speech Isolation harnesses inhalation/abiding/exhalation as *oṃ āḥ hūṃ* at the heart; Mind Isolation dissolves the 80 indicative conceptions (*aśīti-prakṛti*) into Clear Light; *Svādhiṣṭhāna* weaves the subtle wind–mind into *māyādeha*; *Abhisaṃbodhi* realizes non-dual Ultimate Clear Light; *Yuganaddha* fuses them permanently.',
    nuanceAndEdgeCases:
      'Tibetan *Ārya* exegetes debate whether "Body Isolation" (*kāyaviveka*) precedes *Vajrajāpa* as a sixth preliminary Completion stage (making a six-stage map in Gelug *Rim lnga*) or belongs to subtle *utpatti-krama*.',
    argueAndTeachPlaybook:
      'Have learners trace the *Pañcakrama* sequence—it is the Rosetta Stone for Father Tantra Completion Stage.',
    linkedConceptIds: ['vt-arya-vs-jnanapada', 'vt-mayadeha-illusory-body', 'vt-eighty-prakrtis'],
    linkedSuiteIds: ['tibetan-scholasticism'],
    primarySource: 'Ārya Nāgārjuna, Pañcakrama; Āryadeva’s Caryāmelāpakapradīpa',
    recallAnchor: 'Vajrajāpa (Speech) → Mind Isolation → Māyādeha (Illusory Body) → Clear Light → Yuganaddha.',
  },
  {
    id: 'vt-mayadeha-illusory-body',
    name: 'Svādhiṣṭhāna / Māyādeha (Impure and Pure Illusory Bodies)',
    tier: 'Expert',
    subfield: 'utpatti-sampanna-krama',
    definition:
      'Stage 3 of *Pañcakrama* (*Svādhiṣṭhānakrama*): emerging from the Exemplar Clear Light of Mind Isolation not into an ordinary flesh body, but as a luminous, rainbow-like *māyādeha* forged purely from the very subtle *prāṇa* mounting Clear Light mind.',
    intuitiveAnalogy:
      'Like a lucid dreamer realizing the body in the dream is made purely of light-energy while still moving through the dream world—except *māyādeha* arises from death-simulating subtle wind rather than ordinary REM sleep.',
    mechanism:
      'After the 80 conceptions dissolve into Clear Light, the subtle five-colored wind (*pañcaraśmi-vāyu*) rises in reverse order (*āloka-ālokābhāsa-ālokopalabdhi*), manifesting as the deity’s subtle illusory form (*aśuddha-māyādeha*), which later re-enters Ultimate Clear Light to cut innate obscurations and emerge as Pure Illusory Body (*śuddha-māyādeha*).',
    nuanceAndEdgeCases:
      'Crucial scholastic distinction: *aśuddha-māyādeha* still coexists with uneliminated obscurations (Path of Accumulation/Preparation equivalent), whereas *śuddha-māyādeha* belongs to the Path of Seeing/Meditation and directly produces Buddhahood’s *Rūpakāya*.',
    argueAndTeachPlaybook:
      'Explain why Father Tantra calls *māyādeha* the "substantial cause" (*upādāna-kāraṇa*) of a Buddha’s Form Body (*Rūpakāya*), whereas Clear Light is the substantial cause of *Dharmakāya*.',
    linkedConceptIds: ['vt-panchakrama-overview', 'vt-clear-light-exemplar-vs-meaning'],
    linkedSuiteIds: ['tibetan-scholasticism'],
    primarySource: 'Pañcakrama Ch. 3 (Svādhiṣṭhānakrama); Six Dharmas of Nāropa',
    recallAnchor: 'Subtle wind + Clear Light = Illusory Body (*Rūpakāya* seed): Impure (pre-Ultimate Clear Light) → Pure (post-Ultimate Clear Light).',
  },
  {
    id: 'vt-kalacakra-sadangayoga',
    name: 'Kālacakra’s Six-Limbed Yoga (Ṣaḍaṅgayoga)',
    tier: 'Expert',
    subfield: 'utpatti-sampanna-krama',
    definition:
      'The distinct Completion-Stage sequence of the *Kālacakra Tantra* adapting classical sixfold yogic limbs (*pratyāhāra, dhyāna, prāṇāyāma, dhāraṇā, anusmṛti, samādhi*) into an *Anuttarayoga* path yielding *śūnyatābimba* and *akṣara-mahāsukha*.',
    intuitiveAnalogy:
      'Six calibrated stages of a darkroom telescope: first shut out external light (*pratyāhāra*), steady the lens (*dhyāna*), align the central axis (*prāṇāyāma*), lock the drops (*dhāraṇā*), ignite cosmic bliss (*anusmṛti*), and dissolve into unchanging gnosis (*samādhi*).',
    mechanism:
      'In *pratyāhāra* and *dhyāna* (often practiced in dark-retreat *śūnyatābimba* gazing), sensory winds withdraw into *avadhūtī*, spontaneously revealing ten visionary signs (four nocturnal, six diurnal); *prāṇāyāma* and *dhāraṇā* draw winds centrally; *anusmṛti* and *samādhi* stack 21,600 unchanging drops of *akṣara-mahāsukha*.',
    nuanceAndEdgeCases:
      'Notice the structural difference from Patañjali’s *Aṣṭāṅgayoga*: *Kālacakra* uses six limbs (shared with *Guhyasamāja* Ch. 18 and *Maitrī Upaniṣad* parallels) and redefines every limb around *avadhūtī*, *śūnyatābimba*, and *akṣara-sukha*.',
    argueAndTeachPlaybook:
      'Compare *Pañcakrama* (5 stages, *Guhyasamāja*) with *Ṣaḍaṅgayoga* (6 limbs, *Kālacakra*) to show the remarkable methodological diversity within *Anuttarayoga* Completion practice.',
    linkedConceptIds: ['vt-kalacakra-aksara-bliss', 'vt-panchakrama-overview'],
    linkedSuiteIds: ['pre-buddhist-matrix', 'tibetan-scholasticism'],
    primarySource: 'Kālacakra Tantra Ch. 4–5; Anupamarakṣita’s Ṣaḍaṅgayoga; Nāropa’s Sekoddeśaṭīkā',
    recallAnchor: 'Pratyāhāra → Dhyāna → Prāṇāyāma → Dhāraṇā → Anusmṛti → Samādhi (*Kālacakra* 6-Limbed Yoga).',
  },
  {
    id: 'vt-vajra-body-cakras',
    name: 'Subtle Cakra Cartography (Four, Five, or Six Cakras)',
    tier: 'Intermediate',
    subfield: 'subtle-body-six-dharmas',
    definition:
      'The energetic focal centers (*cakra* / "wheels") distributed along the central *avadhūtī* where side channels knot around the central axis—typically mapped as four *cakras* in *Hevajra*/*Cakrasaṃvara* (Navel, Heart, Throat, Crown) or six in *Kālacakra*.',
    intuitiveAnalogy:
      'Railway junctions along a central trunk line where side-tracks twist into tight knots (*granthi*), blocking express trains until untied by *caṇḍālī* heat or focal *bindu* yoga.',
    mechanism:
      'In *Hevajra*, the four *cakras*—*Nirmāṇacakra* (navel, 64 petals), *Dharmacakra* (heart, 8 petals), *Saṃbhogacakra* (throat, 16 petals), and *Mahāsukhacakra* (crown, 32 petals)—correspond to the Four Kāyas and Four Blisses as melted *bodhicitta* descends and ascends.',
    nuanceAndEdgeCases:
      'Crucial cross-tradition check: Buddhist Tantras vary in *cakra* count (4 in *Hevajra*, 5 in *Guhyasamāja*/*Six Dharmas*, 6 in *Kālacakra*) and never treat them as fixed anatomical organs—commentaries call them functional meditative loci (*cakra* schemas tailored to specific *sādhanas*).',
    argueAndTeachPlaybook:
      'Always emphasize the anti-literal point from Tibetan masters like Tsongkhapa and Jamgön Kongtrul: differing *cakra* petal counts across Tantras show they are pragmatic yogic maps, not conflicting autopsy reports.',
    linkedConceptIds: ['vt-subtle-body-nadi-prana-bindu', 'vt-four-joys-and-moments'],
    linkedSuiteIds: ['tibetan-scholasticism'],
    primarySource: 'Hevajra Tantra I.i; Kālacakra Ch. 2; Six Dharmas of Nāropa',
    recallAnchor: 'Crown (32, *Mahāsukha*) → Throat (16, *Saṃbhoga*) → Heart (8, *Dharma*) → Navel (64, *Nirmāṇa*).',
  },
  {
    id: 'vt-eighty-prakrtis',
    name: 'Eighty Indicative Conceptions (Aśīti-Prakṛti) & Subtle Dissolution',
    tier: 'Expert',
    subfield: 'subtle-body-six-dharmas',
    definition:
      'The comprehensive psychological taxonomy of eighty coarse conceptual/emotional patterns (*prakṛti*) grouped under the three subtle pre-Clear-Light phases (*āloka* [33 anger-linked], *ālokābhāsa* [40 desire-linked], and *ālokopalabdhi* [7 delusion-linked]) in *Pañcakrama* Ch. 2.',
    intuitiveAnalogy:
      'Eighty surface ripples categorized into three deep underwater currents—when the currents halt sequentially in *avadhūtī*, the surface ripples vanish automatically into Clear Light.',
    mechanism:
      'During death or Completion-Stage wind dissolution, the 33 *prakṛtis* of *āloka* (white) cease as *āloka* dissolves into *ālokābhāsa* (red); the 40 *prakṛtis* of *ālokābhāsa* cease entering *ālokopalabdhi* (black); and the final 7 *prakṛtis* dissolve as *ālokopalabdhi* opens into Clear Light (*prabhāsvara*).',
    nuanceAndEdgeCases:
      'Notice the gendered/energetic coding in *Guhyasamāja*: the white drop (male/father, associated with *āloka* / 33 anger-currents) and red drop (female/mother, *ālokābhāsa* / 40 desire-currents) meet at the heart to dissolve the final 7 ignorance-currents.',
    argueAndTeachPlaybook:
      'Show how *Pañcakrama* links cognitive psychology (80 specific emotions/concepts) directly to neuro-energetic dissolution stages.',
    linkedConceptIds: ['vt-panchakrama-overview', 'vt-clear-light-exemplar-vs-meaning'],
    linkedSuiteIds: ['theravada-abhidhamma', 'yogacara-cittamatra'],
    primarySource: 'Ārya Nāgārjuna, Pañcakrama Ch. 2; Candrakīrti’s Pradīpoddyotana',
    recallAnchor: '33 (*Āloka*/white) + 40 (*Ālokābhāsa*/red) + 7 (*Ālokopalabdhi*/black) = 80 conceptual currents dissolving into Clear Light.',
  },
  {
    id: 'vt-clear-light-exemplar-vs-meaning',
    name: 'Exemplar Clear Light (Dṛṣṭānta) vs. Ultimate Meaning Clear Light (Artha Prabhāsvara)',
    tier: 'Expert',
    subfield: 'subtle-body-six-dharmas',
    definition:
      'The vital *Anuttarayoga* distinction between *Exemplar / Metaphorical Clear Light* (*dpe’i ’od gsal*, arising from subtle wind dissolution *without* yet directly realizing *śūnyatā* non-conceptually or cutting obscurations) and *Meaning / Ultimate Clear Light* (*don gyi ’od gsal*, which directly cognizes *śūnyatā* and eradicates *kleśas*).',
    intuitiveAnalogy:
      'Seeing a clear cloudless night sky in a mirror (*exemplar* clear light) versus stepping out under the actual infinite sky (*meaning* clear light) that permanently dispels darkness.',
    mechanism:
      'In *Pañcakrama* Stage 2 (Mind Isolation), gathering winds into the heart produces Exemplar Clear Light—an intensely pure non-conceptual luminescence that serves as a *simile* for ultimate truth; in Stage 4 (*Abhisaṃbodhi*), uniting that ultra-subtle mind with direct *prajñā* of emptiness produces Meaning Clear Light on the Path of Seeing.',
    nuanceAndEdgeCases:
      'Similarly, every dying ordinary being briefly touches natural *Mother Clear Light* (*ma’i ’od gsal*) at the end of death’s 8-stage dissolution—yet without prior yoga/insight (*bu’i ’od gsal* / Child Clear Light), they fail to recognize it and slip back into *bardo* rebirth.',
    argueAndTeachPlaybook:
      'This distinction prevents a lethal meditation mistake: having a brilliant blank-light subtle-wind experience (*exemplar* clear light) is *not* yet liberating insight unless joined with direct *śūnyatā* realization!',
    linkedConceptIds: ['vt-panchakrama-overview', 'vt-mayadeha-illusory-body'],
    linkedSuiteIds: ['tibetan-scholasticism'],
    primarySource: 'Pañcakrama Ch. 2 & 4; Tsongkhapa’s Rim lnga gsal sgron; Six Dharmas Commentaries',
    recallAnchor: 'Exemplar Clear Light = subtle wind-luminosity *without* cutting ignorance; Meaning Clear Light = direct *śūnyatā* realization.',
  },
  {
    id: 'vt-dream-and-bardo-yogas',
    name: 'Dream Yoga (Svapna / Rmi lam) & Intermediate State (Antarābhava / Bar do)',
    tier: 'Intermediate',
    subfield: 'subtle-body-six-dharmas',
    definition:
      'Two pivotal yogas among the Six Dharmas of Nāropa extending subtle-body lucidity across sleep and post-mortem transition: *Dream Yoga* trains recognizing dream appearances as empty mind-displays (*māyā*), preparing the mind to recognize *bardo* appearances and Clear Light at death.',
    intuitiveAnalogy:
      'Sleep is a nightly rehearsal for dying: if you cannot recognize a dream tiger as empty while asleep in your bed, how will you recognize terrifying *bardo* projections after your body dies?',
    mechanism:
      'Through *prāṇa* concentration at the throat *cakra* before sleep, the practitioner retains lucid awareness inside REM dreaming, transforms terrifying dream objects into *maṇḍala* displays, and dissolves dream-imagery into Clear Light of deep sleep—building continuity for the three *bardos* (death-Clear-Light, *dharmatā*, and *bhava* rebirth-*bardo*).',
    nuanceAndEdgeCases:
      'Far from mere lucid-dream entertainment, classical Dream Yoga stresses *dissolving* even lucid dream palaces into emptiness; clinging to dream superpowers violates *māyā* insight.',
    argueAndTeachPlaybook:
      'Connect *svapna* (dream) from Madhyamaka/Yogācāra analogies (*māyā*, *svapna*) directly to Nāropa’s *rmi lam*: Tantra turns a philosophical *simile* into a nocturnal laboratory.',
    linkedConceptIds: ['vt-clear-light-exemplar-vs-meaning', 'vt-mayadeha-illusory-body'],
    linkedSuiteIds: ['yogacara-cittamatra', 'early-buddhist-praxis'],
    primarySource: 'Tilopa, Ṣaḍdharmopadeśa; Nāropa; Mahāmāyā Tantra; Guhyasamāja',
    recallAnchor: 'Nightly lucid dream emptiness → rehearsal for *bardo* clarity and *māyādeha*.',
  },
  {
    id: 'vt-phowa-transference',
    name: '’Pho ba (Saṃkrānti — Transference of Consciousness) & Dead-End Bypass',
    tier: 'Intermediate',
    subfield: 'subtle-body-six-dharmas',
    definition:
      'The sixth of Nāropa’s Six Dharmas: the subtle-body technique of propelling the very subtle wind–mind drop (*bindu*) up the central *avadhūtī* and out the crown aperture (*brahmarandhra*) at death into a pure buddha-field.',
    intuitiveAnalogy:
      'An emergency ejection seat for trained pilots: if the practitioner cannot land directly in the Clear Light runway at death, *’pho ba* ejects consciousness cleanly out the crown before karmic winds pull it toward lower realms.',
    mechanism:
      'By repeatedly rehearsing channel-visualization (*avadhūtī* open at crown, closed below), seed-syllable *hūṃ*/*hiḥ*, and upward wind-propulsion during life, the practitioner closes the nine ordinary sensory exits (eyes, ears, nose, mouth, lower doors) at death and shoots consciousness upward.',
    nuanceAndEdgeCases:
      'Traditional manuals warn against practicing *’pho ba* excessively without longevity rituals, lest premature wind-displacement shorten lifespan; also distinguish self-*’pho ba* from *grong ’jug* (transference into another fresh corpse, famously tied to Marpa’s son Darma Dodé).',
    argueAndTeachPlaybook:
      'Show how *’pho ba* bridges tantric subtle-body mechanics with Pure Land (*Sukhāvatī*) devotional rebirth—combining self-power yoga with Buddha-field aspiration.',
    linkedConceptIds: ['vt-dream-and-bardo-yogas', 'vt-subtle-body-nadi-prana-bindu'],
    linkedSuiteIds: ['chinese-buddhist-schools'],
    primarySource: 'Catuḥpīṭha Tantra; Vajraḍāka Tantra; Six Dharmas of Nāropa',
    recallAnchor: 'Crown exit (*brahmarandhra*) + closed lower gates = *’pho ba* emergency passage to a pure field.',
  },
  {
    id: 'vt-sahaja-etymology-philosophy',
    name: 'Sahaja ("Born Together With"): Co-Emergent Non-Duality',
    tier: 'Basic',
    subfield: 'mahasiddha-sahajayana',
    definition:
      'The signature *Sahajayāna* concept (*saha* = together + *ja* = born): ultimate reality is not a distant transcendent realm attained by destroying ordinary existence, but the innate, unfabricated nature co-arising simultaneously with every moment of mind and appearance.',
    intuitiveAnalogy:
      'Salt dissolved in ocean water or fire latent inside dry wood: *sahaja* is born simultaneously with ordinary awareness—you don’t build it, you stop overlooking it.',
    mechanism:
      'In Saraha’s *Dohākoṣa* and *Hevajra* II.ii, *saṃsāra* and *nirvāṇa* share the exact same *sahaja* ground: when dualistic subject–object grasping (*kalpanā*) ceases, ordinary mind is revealed as co-emergent Clear Light and Great Bliss (*sahajānanda*).',
    nuanceAndEdgeCases:
      'Warn against "spiritual laziness": saying awakening is *sahaja* ("already innate") does *not* mean ordinary neurotic habits are already enlightened without recognition—just as gold buried inside ore still needs recognition and smelting.',
    argueAndTeachPlaybook:
      'Connect *sahaja* directly to Nāgārjuna’s MMK 25.19 ("no difference whatever between *saṃsāra* and *nirvāṇa*")—*Sahajayāna* turns Nāgārjuna’s dialectic into visceral experiential immediacy.',
    linkedConceptIds: ['vt-sahaja-mahamudra', 'vt-mahasiddha-anti-scholasticism'],
    linkedSuiteIds: ['nagarjuna-madhyamaka', 'tathagatagarbha-synthesis'],
    primarySource: 'Saraha’s Dohākoṣa; Hevajra Tantra II.ii; Maitrīpa’s Sahajaṣaṭka',
    recallAnchor: '*Saha-ja* = "born together with"; *nirvāṇa* co-emerges within ordinary mind once clinging drops.',
  },
  {
    id: 'vt-mahasiddha-anti-scholasticism',
    name: 'Mahāsiddha Critique of Arid Scholasticism & Ritual Pedantry',
    tier: 'Basic',
    subfield: 'mahasiddha-sahajayana',
    definition:
      'The pointed epistemological satire launched by *Mahāsiddhas* (Saraha, Kāṇha, Tilopa, Maitrīpa) against monastic pedants (*paṇḍitas*) who accumulate syllogisms, grammar, and external rituals while remaining enslaved to ego-grasping.',
    intuitiveAnalogy:
      'Like a starving scholar endlessly memorizing restaurant menus without ever tasting food, or a donkey carrying heavy sandalwood logs on its back without knowing their fragrance (*Dohākoṣa*).',
    mechanism:
      'By composing in vernacular Apabhraṃśa (*dohā*) and Old Bengali (*caryāgīti*) rather than elite Sanskrit, and framing realization through arrow-makers (Saraha), weavers, fishermen (Lūipa), and hunters (Śabaripa), the *siddha* movement democratized awakening beyond monastery walls.',
    nuanceAndEdgeCases:
      'Crucial historical irony: many famous *Mahāsiddhas* (Nāropa—former northern gate-keeper scholar of Nālandā; Maitrīpa; Ratnākaraśānti; Virūpa) *were* elite Vikramaśīla/Nālandā *paṇḍitas* first! Their critique targets *attachment to learning without realization*, not literacy itself.',
    argueAndTeachPlaybook:
      'Tell the story of Nāropa at Nālandā meeting the old *ḍākinī* who laughs that he knows the *words* of Tantra but not the *meaning*—illustrating how *siddha* critique humbles scholastic pride without despising scholarship.',
    linkedConceptIds: ['vt-sahaja-etymology-philosophy', 'vt-naropa-dakini-story'],
    linkedSuiteIds: ['chan-and-zen-philosophy'],
    primarySource: 'Saraha, Dohākoṣa; Kāṇha, Dohākoṣa; Abhayadattaśrī, Caturaśītisiddhapravṛtti',
    recallAnchor: 'Critique of *attachment to books* ≠ praise of ignorance (Nāropa mastered Nālandā before finding Tilopa).',
  },
  {
    id: 'vt-naropa-dakini-story',
    name: 'Nāropa’s Twelve Hardships & Words-vs.-Meaning Epistemology',
    tier: 'Intermediate',
    subfield: 'mahasiddha-sahajayana',
    definition:
      'The paradigmatic hagiographic–philosophical narrative of Nāropa leaving his prestigious post as Nālandā gate-keeper scholar after an ugly 37-mark *ḍākinī* exposes his gap between intellectual mastery of words (*tshig*) and direct realization of meaning (*don*).',
    intuitiveAnalogy:
      'A brilliant music theorist who can parse every counterpoint rule on paper yet has never heard an actual note played—until a street musician shatters his scorebook.',
    mechanism:
      'Over twelve grueling, seemingly absurd trials under Tilopa, Nāropa’s scholastic conceptual rigidity (*vikalpa*) is systematically shattered until Tilopa strikes him with a sandal, triggering direct non-dual realization of *Mahāmudrā* (*mind-transmission* beyond words).',
    nuanceAndEdgeCases:
      'In Tibetan pedagogy, Nāropa’s biography resolves the tension between monastic university (*bshad grwa*) and yogic hermitage (*sgrub grwa*): intellectual study prepares the vessel, while direct pointing-out (*ngo sprod*) and guru devotion shatter the last conceptual shell.',
    argueAndTeachPlaybook:
      'Pair Nāropa’s Nālandā–Tilopa arc with Chan encounter dialogues (e.g., Deshan burning his *Diamond Sūtra* commentaries) to showcase pan-Asian Buddhist epistemologies of breaking conceptual fixation.',
    linkedConceptIds: ['vt-mahasiddha-anti-scholasticism', 'vt-sahaja-mahamudra'],
    linkedSuiteIds: ['chan-and-zen-philosophy'],
    primarySource: 'Life of Nāropa (Nā ro pa’i rnam thar); Caturaśītisiddhapravṛtti',
    recallAnchor: 'Nālandā *paṇḍita* + 37-mark *ḍākinī* + Tilopa’s sandal = bridge from *words* (*tshig*) to *meaning* (*don*).',
  },
  {
    id: 'vt-gangamahamudra-tilopa',
    name: 'Tilopa’s Gaṅgāmāhāmudropadeśa (Ganges Mahāmudrā)',
    tier: 'Intermediate',
    subfield: 'mahasiddha-sahajayana',
    definition:
      'The foundational 28/29-verse oral instruction spoken by Tilopa to Nāropa on the banks of the Ganges, distilling Essence *Mahāmudrā* into poetic pointers on space-like non-duality, cutting conceptual roots, and effortless resting.',
    intuitiveAnalogy:
      'Like trying to paint pictures on empty space or strike space with a stick: thoughts and emotions are colors painted onto the sky of awareness—the sky itself is never stained or bounded.',
    mechanism:
      'Tilopa combines apophatic Madhyamaka ("*Mahāmudrā* is beyond all words and symbols") with direct experiential instructions ("look at the root of mind," "cut conceptual clinging like a hollow bamboo," "do not chase sense objects, cut off grasping at their root") to reveal luminous *sahaja* awareness.',
    nuanceAndEdgeCases:
      'Note Tilopa’s explicit qualifier: he tells Nāropa that *Mahāmudrā* is hard to convey to those of dull faculties (*skal dman*), yet reveals itself through faith, guru devotion, and releasing fabrication—supporting both *guru-yoga* and non-dual insight.',
    argueAndTeachPlaybook:
      'Read v. 23–25 ("Neither do anything with the body... rest mind like hollow bamboo") alongside Tilopa’s Six Words to show how Kagyü *Mahāmudrā* unites somatic stillness with mental non-fabrication.',
    linkedConceptIds: ['vt-sahaja-mahamudra', 'vt-naropa-dakini-story'],
    linkedSuiteIds: ['chan-and-zen-philosophy', 'tibetan-scholasticism'],
    primarySource: 'Tilopa, Gaṅgāmāhāmudropadeśa (Phyag rgya chen po gang gā ma)',
    recallAnchor: 'Space cannot be stained; cut root of grasping; rest like hollow bamboo (*Gaṅgāmāhāmudropadeśa*).',
  },
  {
    id: 'vt-four-yogas-mahamudra',
    name: 'Four Yogas of Mahāmudrā (Rtse gcig, Spros bral, Ro gcig, Sgom med)',
    tier: 'Intermediate',
    subfield: 'mahasiddha-sahajayana',
    definition:
      'The classic four-stage Kagyü contemplative roadmap charting Essence *Mahāmudrā* maturation from initial concentration to effortless Buddhahood: (1) One-Pointedness (*ekāgra* / *rtse gcig*), (2) Simplicity / Freedom from Elaboration (*niṣprapañca* / *spros bral*), (3) One Taste (*samarasa* / *ro gcig*), and (4) Non-Meditation (*abhāvanā* / *sgom med*).',
    intuitiveAnalogy:
      'First learning to steer a boat steady on one river (*one-pointed*), then realizing the river and banks have no solid boundary (*simplicity*), then seeing ocean waves and ocean water are one taste (*samarasa*), until steering itself disappears (*non-meditation*).',
    mechanism:
      'Each yoga subdivides into lesser, middling, and great phases (twelve steps total), bridging *śamatha* stability (*rtse gcig*) into Madhyamaka insight (*spros bral*), integration of all *kleśas* and appearances (*ro gcig*), and permanent effortless awakening (*sgom med*).',
    nuanceAndEdgeCases:
      'Notice how "Non-Meditation" (*sgom med*) sits at Stage 4—*after* immense meditative mastery (*rtse gcig–ro gcig*)! Beginners claiming "non-meditation" prematurely commit the fallacy of imitating Stage 4 from Stage 0.',
    argueAndTeachPlaybook:
      'Always emphasize the order: *rtse gcig* comes *first*! Skipping one-pointedness straight to "non-meditation" yields ordinary distraction, not Stage 4 *sgom med*.',
    linkedConceptIds: ['vt-sahaja-mahamudra', 'vt-sutra-vs-tantra-mahamudra'],
    linkedSuiteIds: ['tibetan-scholasticism'],
    primarySource: 'Gampopa; Phagmodrupa; Dakpo Tashi Namgyal’s Moonbeams of Mahāmudrā',
    recallAnchor: 'One-Pointedness → Simplicity → One Taste → Non-Meditation (12 sub-levels).',
  },
  {
    id: 'vt-sutra-vs-tantra-mahamudra',
    name: 'Sūtra-Mahāmudrā vs. Tantric-Mahāmudrā Debate (Gampopa vs. Sakya Paṇḍita)',
    tier: 'Expert',
    subfield: 'mahasiddha-sahajayana',
    definition:
      'The landmark Tibetan philosophical controversy over Gampopa’s teaching of *Sūtra-Mahāmudrā* (pointing out mind’s luminous empty nature directly without prior *Anuttarayoga* *abhiṣeka*), fiercely challenged by Sakya Paṇḍita in *Sdom gsum rab dbye*.',
    intuitiveAnalogy:
      'Can you reach the mountain summit by taking a direct footpath straight up the ridge (*Sūtra-Mahāmudrā*), or is the official climbing harness and rope (*Tantric abhiṣeka* and subtle-body *caṇḍālī*) strictly required to reach genuine *Mahāmudrā*?',
    mechanism:
      'Sakya Paṇḍita argued that *Mahāmudrā* is by definition the fourth-empowerment gnosis born of subtle-body bliss (*Kālacakra*/*Hevajra*), so calling non-tantric pointing-out "*Mahāmudrā*" confuses *śamatha* or Chan-style simultaneousness (*Moheyan*) with Tantra. Kagyü masters (8th Karmapa Mikyö Dorje, Dakpo Tashi Namgyal) cited Maitrīpa’s *Amanasikārādhāra* and *Ratnagotravibhāga* to defend *Sūtra-Mahāmudrā* as a genuine third stream alongside *Sūtra* and *Mantra*.',
    nuanceAndEdgeCases:
      'Later Kagyü scholarship clarified that while Gampopa taught *Sūtra-Mahāmudrā* for direct mind-recognition, he simultaneously preserved full *Anuttarayoga* *abhiṣeka* and Nāropa’s Six Dharmas (*Tantric-Mahāmudrā*), treating them as complementary rather than mutually exclusive.',
    argueAndTeachPlaybook:
      'Present both sides charitably: Sakya Paṇḍita guards strict *tantric* definitions against Samye-style Chan quietism; Kagyü guards Maitrīpa’s *amanasikāra* directness against turning *abhiṣeka* into mechanical gatekeeping.',
    linkedConceptIds: ['vt-sahaja-mahamudra', 'vt-four-yogas-mahamudra'],
    linkedSuiteIds: ['tibetan-scholasticism', 'chan-and-zen-philosophy'],
    primarySource: 'Sakya Paṇḍita, Sdom gsum rab dbye; Dakpo Tashi Namgyal, Phyag chen zla ba’i ’od zer',
    recallAnchor: 'Sakya Paṇḍita: *Mahāmudrā* requires *abhiṣeka* + subtle-body bliss; Gampopa/Kagyü: Maitrīpa’s direct mind-pointing works on Sūtra basis too.',
  },
  {
    id: 'vt-caryagiti-semiotics',
    name: 'Caryāgīti Twilight Metaphors (Boatwoman, Weaver & Deer)',
    tier: 'Intermediate',
    subfield: 'mahasiddha-sahajayana',
    definition:
      'The vernacular *Caryāpada* (*Caryāgīti*) song corpus of eastern Indian *siddhas* (8th–12th c.), using everyday working-class imagery—a boatwoman (*ḍombī*) ferrying across the Ganges, a deer fleeing hunters, a weaver spinning cotton—to encode *avadhūtī* subtle-body yoga and *sahaja*.',
    intuitiveAnalogy:
      'Code-poetry sung around village fires: to outsiders, it is a folk song about a low-caste *ḍombī* ferrywoman; to initiates (and Munidatta’s Sanskrit *ṭīkā*), the boat is the body, the oars are *lalanā* and *rasanā*, and the *ḍombī* is *avadhūtī* / *nairātmyā* carrying the yogin across *saṃsāra*.',
    mechanism:
      'This double-coded vernacular artistry fuses *Sahajayāna*’s social critique (honoring marginalized *ḍombī*, *śabarī*, and *caṇḍālī* figures) with precise *Hevajra*–*Cakrasaṃvara* subtle-body instructions.',
    nuanceAndEdgeCases:
      'Modern South Asian literary historians recognize the *Caryāgīti* (discovered in Nepal by Haraprasad Shastri in 1907) as both crucial Buddhist tantric documents and the earliest extant monuments of Bengali/Assamese/Odia/Maithili literature.',
    argueAndTeachPlaybook:
      'Quote Kāṇha’s famous *Caryā* song ("Outside the city, O *Ḍombī*, stands your little hut") and show Munidatta’s decoding ("city" = *skandhas*; *Ḍombī* = pure *avadhūtī* wisdom untouchable by dualistic Brahmins).',
    linkedConceptIds: ['vt-sandhabhasa-hermeneutics', 'vt-mahasiddha-anti-scholasticism'],
    linkedSuiteIds: ['buddhavacana-nikayas'],
    primarySource: 'Caryāgītikoṣa (ed. Haraprasad Shastri / P.C. Bagchi; Munidatta’s Sanskrit commentary)',
    recallAnchor: 'Folk metaphors (*Ḍombī*, boat, deer) + Munidatta’s commentary = vernacular *sandhābhāṣā* of *avadhūtī*.',
  },
  {
    id: 'vt-hevajra-sandhabhasa-lexicon',
    name: 'Hevajra II.iii Sandhābhāṣā Lexicon & Self-Decoding',
    tier: 'Intermediate',
    subfield: 'sandhabhasa-hermeneutics-ethics',
    definition:
      'The explicit cryptographic vocabulary list embedded directly inside *Hevajra Tantra* II.iii.53–67, translating taboo substances, social outcastes, and bodily terms into standard yogic and ritual referents.',
    intuitiveAnalogy:
      'A built-in glossary printed inside the spy novel itself—proving the author never intended the codewords to be misread by strangers.',
    mechanism:
      'In *Hevajra* II.iii, terms such as *madana* (wine/intoxicant), *bala* (flesh), *karpūra* (camphor/semen), *bihala* (feces), *ḍombī*, and *caṇḍālī* are mapped systematically onto subtle elements, wisdom-aspects, and *gaṇacakra* sacrament codes, protecting oral lineage secrecy (*guhya*).',
    nuanceAndEdgeCases:
      'Scholars note that even with *Hevajra*’s glossary, some terms decode *from* one taboo *into* another ritual substance (e.g., *bala* = *māṃsa*), while higher *kolika* commentaries decode both into inner *skandha* and *dhātu* transformations.',
    argueAndTeachPlaybook:
      'Use *Hevajra* II.iii to refute the claim that *sandhābhāṣā* was a late Tibetan invention—the root Tantra itself provides an explicit code-key.',
    linkedConceptIds: ['vt-sandhabhasa-hermeneutics', 'vt-caryagiti-semiotics'],
    linkedSuiteIds: ['councils-and-canonization'],
    primarySource: 'Hevajra Tantra II.iii.53–67; Kāṇha’s Yogaratnamālā',
    recallAnchor: '*Hevajra* II.iii contains its own built-in *sandhābhāṣā* dictionary.',
  },
  {
    id: 'vt-six-parameters-satkoti',
    name: 'Architectural Mechanics of Candrakīrti’s Six Parameters (Ṣaṭkoṭi)',
    tier: 'Expert',
    subfield: 'sandhabhasa-hermeneutics-ethics',
    definition:
      'The formal hermeneutical matrix in *Pradīpoddyotana* classifying every statement in *Guhyasamāja* along three orthogonal axes—(1) *neyārtha/nītārtha*, (2) *sandhāya/na-sandhāya*, (3) *yathāruta/na-yathāruta*—to prevent conflating figurative codes with literal ethics.',
    intuitiveAnalogy:
      'A three-axis diagnostic grid (Meaning Depth × Intentional Coding × Surface Literality) that pinpoints the exact semantic coordinates of any puzzling scriptural sentence.',
    mechanism:
      'For example, an apparent command to "kill all buddhas" is *neyārtha* (requires further decoding) or *sandhāya* (intentional) and *na-yathāruta* (non-literal)—signifying dissolving conceptual reification of the Five Aggregates (the Five Buddhas) into Clear Light (*garbha*/*kolika* reading). Meanwhile, *śūnyatā* and non-dual *yuganaddha* teachings are *nītārtha* (definitive).',
    nuanceAndEdgeCases:
      'As Steinkellner, Thurman, and Wedemeyer detail, Candrakīrti expands Buddhist *catuṣpratisaraṇa* (Four Reliances) Sūtra hermeneutics (*nītārtha/neyārtha*) by adding *sandhāya* and *yathāruta* pairs specifically required for tantric literature.',
    argueAndTeachPlaybook:
      'Compare Sūtra’s two-part *neyārtha/nītārtha* rule with *Pradīpoddyotana*’s six-part *ṣaṭkoṭi*—showing continuity plus innovation in Buddhist hermeneutics.',
    linkedConceptIds: ['vt-sandhabhasa-hermeneutics', 'vt-four-modes-exegesis'],
    linkedSuiteIds: ['councils-and-canonization', 'nagarjuna-madhyamaka'],
    primarySource: 'Guhyasamāja Ch. 18; Candrakīrti’s Pradīpoddyotana',
    recallAnchor: 'Sūtra (*neya/nīta*) + Tantra (*sandhā/na-sandhā*, *yathāruta/na-yathāruta*) = *Ṣaṭkoṭi*.',
  },
  {
    id: 'vt-four-modes-exegesis',
    name: 'Pradīpoddyotana’s Four Exegetical Modes (Akṣara, Samasta, Garbha, Kolika)',
    tier: 'Expert',
    subfield: 'sandhabhasa-hermeneutics-ethics',
    definition:
      'Candrakīrti’s four concentric interpretive layers in *Pradīpoddyotana* unlocking any *Guhyasamāja* verse from outward grammar down to subtle physiology and ultimate Clear Light.',
    intuitiveAnalogy:
      'Peeling four nested layers of a Russian *matryoshka* doll: outer lexical grammar (*akṣara*), shared Mahāyāna/generation praxis (*samasta*), inner subtle-body *prāṇa–nāḍī* secrets (*garbha*), and ultimate non-dual *yuganaddha* (*kolika*).',
    mechanism:
      'Rather than discarding surface text once an esoteric sense is found, *Pradīpoddyotana* respects all four levels simultaneously—teaching that a true Vajrācārya must be able to unpack a single verse across outer ethics, generation *maṇḍala*, completion subtle body, and ultimate emptiness.',
    nuanceAndEdgeCases:
      'Specifically, *garbha* ("womb-hidden") always maps onto the Three Light-phases (*āloka*, *ālokābhāsa*, *ālokopalabdhi*) and winds, while *kolika* ("ultimate/lineage culmination") maps onto Clear Light and *Yuganaddha*.',
    argueAndTeachPlaybook:
      'Walk students through a concrete example (e.g., "union of Vajrasattva and Consort"): *akṣara* = union grammar; *samasta* = compassion + emptiness; *garbha* = winds merging in *avadhūtī*; *kolika* = *Yuganaddha* of *māyādeha* and Clear Light.',
    linkedConceptIds: ['vt-six-parameters-satkoti', 'vt-panchakrama-overview'],
    linkedSuiteIds: ['councils-and-canonization'],
    primarySource: 'Candrakīrti, Pradīpoddyotana',
    recallAnchor: 'Akṣara (word) → Samasta (shared path) → Garbha (subtle body) → Kolika (ultimate *Yuganaddha*).',
  },
  {
    id: 'vt-three-vows-samaya',
    name: 'Tri-Saṃvara (Three Vows) & Fourteen Root Tantric Downfalls',
    tier: 'Intermediate',
    subfield: 'sandhabhasa-hermeneutics-ethics',
    definition:
      'The comprehensive ethical architecture unifying *Prātimokṣa* (non-harm), *Bodhisattva* (altruism), and *Vajrayāna Samaya* (14 *mūlāpatti* root downfalls)—establishing rigorous moral accountability for tantric initiates.',
    intuitiveAnalogy:
      'Three concentric layers of spiritual armor: outer *Prātimokṣa* prevents harming others; middle *Bodhisattva* actively benefits them; inner *Samaya* purifies every perception of teacher, companion, and phenomena.',
    mechanism:
      'Among the fourteen *mūlāpatti* root downfalls (codified in *Aśvaghoṣa*/*Vajraśekhara*/*Sādhana* lineages), top violations include despising the guru, transgressing buddha-word, harboring malice toward *vajra* siblings, abandoning loving-kindness, discarding *bodhicitta*, disparaging other Buddhist vehicles, divulging secret teachings to unprepared persons, abusing one’s own body-aggregates, doubting emptiness, and failing to protect beings when able.',
    nuanceAndEdgeCases:
      'Notice the crucial eighth downfall: "abusing or despising one’s own *skandhas* (*svaskandhāvamāna*)"—because the body is itself the *maṇḍala* of the Five Buddhas! And the first/third downfalls protect relational trust and non-aggression inside the *saṅgha*.',
    argueAndTeachPlaybook:
      'Point out the fourteenth downfall ("disparaging women, who are the nature of *prajñā*") in Mother Tantra *samaya* lists—demonstrating explicit gender-protective ethics inside Tantra.',
    linkedConceptIds: ['vt-sandhabhasa-hermeneutics', 'vt-karmamudra-vs-jnanamudra'],
    linkedSuiteIds: ['early-buddhist-praxis', 'tibetan-scholasticism'],
    primarySource: 'Aśvaghoṣa (attributed), Gurupañcāśikā & Mūlāpatti texts; Sakya Paṇḍita’s Sdom gsum rab dbye',
    recallAnchor: 'Prātimokṣa (no harm) + Bodhisattva (benefit) + Samaya (pure vision, non-abuse of body/women/companions).',
  },
  {
    id: 'vt-ganacakra-transgressive-ethics',
    name: 'Gaṇacakra (Tantric Feast): Ritual Inversion & Caste Dissolution',
    tier: 'Intermediate',
    subfield: 'sandhabhasa-hermeneutics-ethics',
    definition:
      'The communal nocturnal tantric gathering (*gaṇacakra* / *tsog*) in *Yoginī* Tantras where initiates of diverse castes and genders share consecrated *pañcāmṛta* and *pañcamāṃsa* offerings while singing *vajragīti* songs to enact non-dual equality.',
    intuitiveAnalogy:
      'A sacred anti-caste banquet held on forbidden ground: by sitting shoulder-to-shoulder across Brahmin and outcaste lines and transforming impure symbols with *oṃ āḥ hūṃ*, dualistic disgust dissolves into *samarasa*.',
    mechanism:
      'Guided by strict *samaya* liturgy, the *gaṇacakra* begins with deity generation and consecration of offerings into wisdom-nectar (*amṛta*), honors the guru and *vajra* siblings as living deities, and dissolves attachment to purity/pollution binaries (*śuci-aśuci-vikalpa*).',
    nuanceAndEdgeCases:
      'Historically, *gaṇacakras* also helped forge tightly knit esoteric brotherhoods/sisterhoods (*vajra-kula*); later monastic Tibetan adaptations substituted symbolic dough/tea/alcohol drops (*tshogs*) for literal taboo substances while preserving the philosophical point.',
    argueAndTeachPlaybook:
      'Show how *gaṇacakra* combines social equality (breaking Indian *varṇa* purity taboos) with meditative non-duality (equalizing pure and impure appearances).',
    linkedConceptIds: ['vt-three-vows-samaya', 'vt-caryagiti-semiotics'],
    linkedSuiteIds: ['ambedkar-navayana-liberation'],
    primarySource: 'Cakrasaṃvara Tantra; Hevajra Tantra; Abhayākaragupta’s Vajrāvalī',
    recallAnchor: '*Gaṇacakra* = communal non-dual feast dismantling caste & purity *vikalpas* under *samaya*.',
  },
  {
    id: 'vt-two-candrakirtis',
    name: 'Historical-Critical vs. Traditional Attribution: The Two Candrakīrtis & Two Nāgārjunas',
    tier: 'Expert',
    subfield: 'sandhabhasa-hermeneutics-ethics',
    definition:
      'The methodological tension between traditional Tibetan *chos ’byung* historiography—which identifies the Mādhyamika Nāgārjuna (2nd–3rd c.) and Candrakīrti (7th c.) with the tantric authors of *Pañcakrama* and *Pradīpoddyotana*—and modern philology distinguishing later homonymous tantric masters (8th–10th c.).',
    intuitiveAnalogy:
      'Like traditional vs. critical readings of "Dionysius the Areopagite": tradition links the later mystical treatise directly to the founding philosophical saint to express doctrinal continuity, while historians date the texts centuries apart.',
    mechanism:
      'Critical scholarship notes linguistic strata, citations of post-Dharmakīrti terminology, and explicit *Guhyasamāja* frameworks absent in *MMK* and *Prasannapadā*. Conversely, traditional commentators read this continuity philosophically: *Pañcakrama* and *Pradīpoddyotana* genuinely extend Prāsaṅgika *śūnyatā* into tantric practice.',
    nuanceAndEdgeCases:
      'Beware of calling the tantric authors "forgers": adopting a revered lineage name (*nāma-saṃketa*) or attributing texts to great masters was a standard Indian reverential convention, and *Pradīpoddyotana* remains one of the sharpest works of Indian Buddhist hermeneutics regardless of century.',
    argueAndTeachPlaybook:
      'Equip learners to handle both perspectives fluently: state the historical chronology (7th c. vs. 9th c.) cleanly while acknowledging why the *Ārya* lineage claimed unbroken philosophical continuity.',
    linkedConceptIds: ['vt-arya-vs-jnanapada', 'vt-six-parameters-satkoti'],
    linkedSuiteIds: ['nagarjuna-madhyamaka', 'councils-and-canonization'],
    primarySource: 'Ruegg (1981); Wedemeyer (2007/2013); Traditional Tibetan Chos ’byung histories',
    recallAnchor: 'Traditional unity (Madhyamaka = Tantra continuity) vs. Philological chronology (2nd/7th c. ≠ 8th/9th c.).',
  },
  {
    id: 'vt-five-tathagatas-skandhas',
    name: 'Consecration of the Five Skandhas as Five Tathāgatas',
    tier: 'Basic',
    subfield: 'utpatti-sampanna-krama',
    definition:
      'The foundational *Guhyasamāja* and *Yoga* Tantra paradigm reinterpreting the five psychophysical aggregates (*rūpa, vedanā, saṃjñā, saṃskāra, vijñāna*) not as mere fuel of suffering, but as inherently pure manifestations of the Five Buddhas.',
    intuitiveAnalogy:
      'Like realizing that a pile of tangled stage-props in a dark warehouse are actually royal instruments waiting for the stage lights to turn on.',
    mechanism:
      'Instead of viewing the five *skandhas* solely through *anattā* deconstruction to induce disenchantment (*nibbidā*), *Guhyasamāja* reveals each aggregate’s purified nature as Vairocana, Ratnasambhava, Amitābha, Amoghasiddhi, and Akṣobhya—together with their five consorts (*Locanā, Māmakī, Pāṇḍarā, Tārā, Vajradhātīśvarī*) representing the Five Elements.',
    nuanceAndEdgeCases:
      'Crucially, the aggregates are not said to be *intrinsically* (*svabhāva*) permanent Buddhas; rather, their emptiness of *svabhāva* makes them infinitely transformable from *upādānaskandha* (grasping aggregates) into *buddhakula* display.',
    argueAndTeachPlaybook:
      'Contrast Nikāya Buddhism ("the five clinging-aggregates are *dukkha*") with *Guhyasamāja* ("the five aggregates *when free of clinging* are the Five Buddhas") to crystallize the shift from Sūtra to Tantra.',
    linkedConceptIds: ['vt-deity-yoga', 'vt-five-wisdoms-five-poisons'],
    linkedSuiteIds: ['buddhavacana-nikayas'],
    primarySource: 'Guhyasamāja Tantra Ch. 1 & 17; Āryadeva’s Caryāmelāpakapradīpa',
    recallAnchor: '5 Aggregates → 5 Male Buddhas; 5 Elements → 5 Consort Buddhas (*skandha* consecration).',
  },
  {
    id: 'vt-vajrasattva-purification',
    name: 'Vajrasattva & Non-Dual Samaya Repair',
    tier: 'Basic',
    subfield: 'sandhabhasa-hermeneutics-ethics',
    definition:
      'The archetypal tantric deity and 100-syllable mantra praxis dedicated to purifying *samaya* breaches and karmic obscurations through the Four Opponent Powers grounded in non-dual emptiness.',
    intuitiveAnalogy:
      'An emergency reset-valve for *samaya* vows: rather than festering in guilt, the initiate dissolves transgression back into luminous *vajra*-purity through honest regret, repair, and emptiness.',
    mechanism:
      'Combines the Sūtra Four Opponent Powers (regret, support, resolve not to repeat, antidote action) with nectar-light visualization descending from *Vajrasattva* (who embodies the unity of all five Buddha-families) until karma, confessor, and confession dissolve into non-dual *śūnyatā*.',
    nuanceAndEdgeCases:
      'In tantric ethics, *Vajrasattva* confession is *not* a cheap "get out of jail free" ticket: genuine *samaya* restoration requires sincere cessation of harmful action (*saṃvara-bala*), not mechanical mantra repetition while continuing harm.',
    argueAndTeachPlaybook:
      'Highlight the final phrase of the 100-syllable mantra (*sarvadharmāḥ śūnyatā...* / *mahāsamayasattva āḥ*): guilt and wrongdoing are purified *because* karmic imprints lack inherent essence, yet ethical accountability remains binding.',
    linkedConceptIds: ['vt-three-vows-samaya', 'vt-deity-yoga'],
    linkedSuiteIds: ['early-buddhist-praxis'],
    primarySource: 'STTS; Guhyasamāja; Vajrasattva Sādhana Manuals',
    recallAnchor: 'Four Opponent Powers + Nectar Light + Emptiness of Confessor/Act = *Vajrasattva* *samaya* repair.',
  },
  {
    id: 'vt-four-empowered-activities',
    name: 'Four Enlightened Activities (Śāntika, Pauṣṭika, Vaśīkaraṇa, Abhicāra)',
    tier: 'Basic',
    subfield: 'paramita-to-mantranaya',
    definition:
      'The classical fourfold functional typology of tantric ritual and enlightened activity (*karmāṇi*): Pacifying (*śāntika*), Enriching (*pauṣṭika*), Magnetizing/Subjugating (*vaśīkaraṇa*), and Wrathful/Destroying Obstacles (*abhicāra*).',
    intuitiveAnalogy:
      'A physician’s four clinical modes: soothing fever (pacifying), nourishing strength (enriching), attracting patient cooperation (magnetizing), and performing emergency surgery on a lethal tumor (wrathful).',
    mechanism:
      'Inherited from early *Kriyā* and *Caryā* *homa* (fire-ritual) manuals and integrated into *Anuttarayoga*, each activity uses corresponding colors (white, yellow, red, dark blue/black), directions, hearth shapes, and mental stances (*maitrī/karuṇā* grounded in emptiness).',
    nuanceAndEdgeCases:
      'Ethical boundary stressed in all authentic manuals (*Vairocanābhisaṃbodhi*, *Guhyasamāja*): wrathful *abhicāra* is permitted *only* when driven by boundless compassion to halt severe harm to Dharma/beings (releasing the obstacle’s consciousness to a pure field)—never out of personal anger (*dveṣa*)!',
    argueAndTeachPlaybook:
      'Ask: "What makes wrathful *abhicāra* Buddhist rather than black magic?" Answer: complete absence of egoic hatred and presence of *mahākaruṇā* + *śūnyatā*.',
    linkedConceptIds: ['vt-abhinna-view-method', 'vt-three-vows-samaya'],
    linkedSuiteIds: ['pre-buddhist-matrix'],
    primarySource: 'Vairocanābhisaṃbodhi; Susiddhikara Tantra; Vajrāvalī',
    recallAnchor: 'Pacify (white) + Enrich (yellow) + Magnetize (red) + Wrathful Compassion (blue/black).',
  },
  {
    id: 'vt-three-kayas-in-tantra',
    name: 'Tantric Realization of Trikāya via Subtle Body & Utpatti–Saṃpanna',
    tier: 'Intermediate',
    subfield: 'utpatti-sampanna-krama',
    definition:
      'The concrete tantric re-engineering of the Mahāyāna Three Bodies (*Dharmakāya, Saṃbhogakāya, Nirmāṇakāya*) from abstract cosmic buddhology into experiential meditative attainments forged through *Utpatti* and *Saṃpanna* stages.',
    intuitiveAnalogy:
      'Sūtra Mahāyāna describes the Three Bodies like an astronomical chart of distant stars; Vajrayāna turns your own death-sleep-waking cycle and subtle winds into the direct forge producing those Three Bodies.',
    mechanism:
      'Clear Light (*prabhāsvara*) directly realizing emptiness acts as the proximate cause of *Dharmakāya* (and *Svābhāvikakāya* in *Yuganaddha*); the Pure Illusory Body (*śuddha-māyādeha*) forged from subtle *prāṇa* acts as the substantial cause of *Saṃbhogakāya* and its compassionate *Nirmāṇakāya* emanations.',
    nuanceAndEdgeCases:
      'In *Hevajra* and *Cakrasaṃvara*, a fourth body—*Mahāsukhakāya* or *Vajrakāya* / *Sahajakāya*—is often added to emphasize the indivisible unity of the first three.',
    argueAndTeachPlaybook:
      'Bridge Suite 9 (*Prajñāpāramitā Trikāya*) with Suite 14: show *how* Tantra provides a subtle-material mechanism (*prāṇa–māyādeha*) for *Rūpakāya*, which Sūtra treats mostly as merit-accumulation.',
    linkedConceptIds: ['vt-mayadeha-illusory-body', 'vt-clear-light-exemplar-vs-meaning'],
    linkedSuiteIds: ['prajnaparamita-mahayana', 'yogacara-cittamatra'],
    primarySource: 'Pañcakrama Ch. 3–5; Hevajra Tantra; Sngags rim chen mo',
    recallAnchor: 'Clear Light → *Dharmakāya*; Pure Illusory Body → *Saṃbhogakāya/Nirmāṇakāya*; Union → *Svābhāvikakāya/Sahajakāya*.',
  },
  {
    id: 'vt-three-lights-and-death-parallel',
    name: 'Homology of Death, Deep Sleep, Orgasm & Completion-Stage Dissolution',
    tier: 'Intermediate',
    subfield: 'subtle-body-six-dharmas',
    definition:
      'The core empirical insight of *Anuttarayoga* subtle-body theory: four universal human transitions—dying, falling into deep sleep, yawning/fainting, and sexual climax—naturally compress winds toward the central channel, offering glimpses of the subtle dissolution sequence.',
    intuitiveAnalogy:
      'Every night when you fall asleep and every time you die, the subtle elevator descends to the basement of Clear Light; ordinary beings sleep through the ride, whereas a yogin keeps their eyes open inside the elevator.',
    mechanism:
      'By mapping the exact eight-stage dissolution (4 coarse elements + *āloka*, *ālokābhāsa*, *ālokopalabdhi*, *prabhāsvara*) across sleep, death, and meditative *saṃpanna-krama*, Vajrayāna transforms unavoidable biological transitions into daily contemplative opportunities.',
    nuanceAndEdgeCases:
      'In ordinary orgasm, the winds touch *avadhūtī* only fleetingly before violently scattering outward with *bindu* loss—which is why ordinary *kāmasukha* cannot sustain Clear Light realization, whereas yogic retention stabilizes it.',
    argueAndTeachPlaybook:
      'Use this homology to demystify subtle-body talk: Tantra isn’t inventing bizarre alien physiology; it is studying what already happens to human awareness during sleep and dying.',
    linkedConceptIds: ['vt-eighty-prakrtis', 'vt-dream-and-bardo-yogas'],
    linkedSuiteIds: ['early-buddhist-praxis', 'neuroscience-secular-ai-now'],
    primarySource: 'Pañcakrama Ch. 2; Six Dharmas of Nāropa; Guhyasamāja Commentaries',
    recallAnchor: 'Death, deep sleep, fainting, and climax briefly echo central-channel wind dissolution.',
  },
  {
    id: 'vt-bija-mantra-nada',
    name: 'Vajra Recitation (Vajrajāpa) & Nada Dissolution of Mantra',
    tier: 'Advanced',
    subfield: 'utpatti-sampanna-krama',
    definition:
      'Stage 1 of *Pañcakrama* (*Vajrajāpa* / Speech Isolation): transforming verbal mantra recitation into silent, breath-synchronized subtle wind yoga where inhalation (*oṃ*), retention (*āḥ*), and exhalation (*hūṃ*) converge at the heart’s *bindu*.',
    intuitiveAnalogy:
      'Moving from shouting a song aloud to hearing its silent vibration inside the body’s breath-rhythm until sound dissolves into luminous stillness.',
    mechanism:
      'First purifying gross speech into three-syllable *prāṇa* rhythm (*oṃ āḥ hūṃ*—body, speech, mind of all Buddhas), the yogin tracks the rising and dissolving *nāda* (subtle resonance) atop a seed-syllable (*bīja*) until wind enters the central channel, shifting effortlessly into Mind Isolation.',
    nuanceAndEdgeCases:
      'Contrasts sharply with *Kriyā*/*Caryā* external repetition (*japa* with rosary): in *Vajrajāpa*, the breath *itself* recites the mantra continuously without moving the tongue.',
    argueAndTeachPlaybook:
      'Show how *oṃ āḥ hūṃ* in *Vajrajāpa* converts ordinary involuntary breathing (21,600 breaths/day) into continuous unconscious *mantra* meditation.',
    linkedConceptIds: ['vt-panchakrama-overview', 'vt-subtle-body-nadi-prana-bindu'],
    linkedSuiteIds: ['pre-buddhist-matrix'],
    primarySource: 'Pañcakrama Ch. 1 (Vajrajāpakrama); Guhyasamāja Ch. 18',
    recallAnchor: 'Inhale (*Oṃ*) + Abide (*Āḥ*) + Exhale (*Hūṃ*) = silent breath-*mantra* (*Vajrajāpa*).',
  },
  {
    id: 'vt-abhinna-guru-yoga',
    name: 'Guru Yoga (Gurubhakti / Bla ma’i rnal ’byor) as Epistemic Catalyst',
    tier: 'Basic',
    subfield: 'mahasiddha-sahajayana',
    definition:
      'The quintessential Vajrayāna devotional-epistemological practice of viewing one’s qualified root teacher (*mūlaguru*) as inseparable from the *yidam* and *Dharmakāya*, dissolving egoic pride to receive direct recognition of mind’s nature.',
    intuitiveAnalogy:
      'Not blind authoritarian submission to a flawed human personality, but tuning a radio receiver to the clearest awakened frequency available—using devotion to melt conceptual resistance.',
    mechanism:
      'In *Sahajayāna* (*Saraha*, *Tilopa*) and *Mahāmudrā*, conceptual effort (*rtsol ba*) cannot easily force non-conceptual recognition; fervent devotion (*mos gus*) coupled with *abhiṣeka* blessing opens the heart-knot, culminating in dissolving the guru’s visualized form into one’s own luminous heart-mind (*thugs yid gcig ’dres*).',
    nuanceAndEdgeCases:
      'Classical manuals (*Gurupañcāśikā*, *Bodhipathapradīpa*, *Vimalaprabhā*) balance devotion with strict *pre-initiation examination* (*brtag pa*): a disciple is commanded to scrutinize a teacher’s ethics, wisdom, and compassion for years before accepting them as a tantric guru, and to reject harmful or unethical commands.',
    argueAndTeachPlaybook:
      'Always pair *Guru Yoga* with *Gurupañcāśikā*/*Bodhipathapradīpa*’s strict teacher-vetting rules—preventing the dangerous modern abuse distortion of "blind obedience."',
    linkedConceptIds: ['vt-three-vows-samaya', 'vt-naropa-dakini-story'],
    linkedSuiteIds: ['buddhavacana-nikayas', 'tibetan-scholasticism'],
    primarySource: 'Saraha’s Dohākoṣa; Aśvaghoṣa’s Gurupañcāśikā; Bodhipathapradīpa',
    recallAnchor: 'Scrutinize thoroughly *before* empowerment; merge guru and own mind into *Dharmakāya* *during* practice.',
  },
  {
    id: 'vt-four-empowered-initiations',
    name: 'The Four Abhiṣekas (Vase, Secret, Wisdom-Gnosis, Fourth/Word)',
    tier: 'Intermediate',
    subfield: 'utpatti-sampanna-krama',
    definition:
      'The canonical fourfold empowerment sequence of *Anuttarayoga* Tantra (*kalaśa*, *guhya*, *prajñājñāna*, and *caturtha*/*śabda*), progressively authorizing Generation Stage, Speech/Illusory Body, Bliss–Emptiness, and non-dual *Yuganaddha* / *Mahāmudrā*.',
    intuitiveAnalogy:
      'Four keys unlocking four consecutive chambers: Vase unlocks *maṇḍala* visualization; Secret unlocks subtle *prāṇa*/*māyādeha*; Wisdom-Gnosis unlocks *mahāsukha*; Fourth unlocks non-dual *yuganaddha* directly.',
    mechanism:
      'Each empowerment plants specific karmic potencies (*vāsanā*) on body, speech, mind, and their union, simultaneously imposing corresponding *samaya* commitments and ripening the practitioner for each stage of the Two-Stage path.',
    nuanceAndEdgeCases:
      'Historically, *Kriyā*/*Caryā*/*Yoga* only had Vase-level (*vidyā*/*ācārya*) empowerments; the Secret, Wisdom-Gnosis, and Fourth empowerments are unique hallmarks of *Anuttarayoga* Tantra (and were central to Atiśa’s monastic restrictions on *guhya*/*prajñājñāna*).',
    argueAndTeachPlaybook:
      'Map the Four *Abhiṣekas* 1-to-1 onto Generation Stage, Illusory Body, Bliss–Clear Light, and *Yuganaddha*—giving students an instant architectural overview of the whole *Anuttarayoga* path.',
    linkedConceptIds: ['vt-panchakrama-overview', 'vt-three-vows-samaya'],
    linkedSuiteIds: ['tibetan-scholasticism'],
    primarySource: 'Guhyasamāja Ch. 18; Kālacakra; Abhayākaragupta’s Vajrāvalī; Bodhipathapradīpa',
    recallAnchor: 'Vase (*Utpatti*) → Secret (*Māyādeha*/Speech) → Wisdom-Gnosis (*Mahāsukha*) → Fourth (*Yuganaddha*).',
  },
  {
    id: 'vt-saiva-buddhist-borrowings',
    name: 'Medieval Indian Tantric Matrix: Śaiva Interface & Buddhist Transformation',
    tier: 'Expert',
    subfield: 'paramita-to-mantranaya',
    definition:
      'The historical-philological recognition (pioneered by Alexis Sanderson and Ronald Davidson) that Buddhist *Yoginī* Tantras shared a broader medieval Indian ritual-iconographic *lingua franca* with Śaiva *Vidyāpīṭha* Tantras while fundamentally transforming their metaphysics.',
    intuitiveAnalogy:
      'Just as early Buddhists adopted Vedic words like *brāhmaṇa* and *karma* only to empty them of caste and soul-metaphysics, *Yoginī* Tantras adopted medieval *śmaśāna* and *pīṭha* idioms only to re-engineer them around *śūnyatā* and *karuṇā*.',
    mechanism:
      'Textual parallels between *Cakrasaṃvara*/*Abhidhānottara* and Śaiva *Brahmayāmala*/*Picumata* show shared mantra-codes, skull-ornaments, and *pīṭha* lists—yet Buddhist redactors systematically replace *Śiva/Śakti* substance-theism with *śūnyatā*, *bodhicitta*, *anātman*, and universal liberation.',
    nuanceAndEdgeCases:
      'Reject both extremes: neither claim Buddhist Tantra was wholly insulated from medieval Śaiva culture nor reduce it to "crypto-Hinduism." As Davidson emphasizes, *Vairocanābhisaṃbodhi*, *STTS*, and *Guhyasamāja* emerge strongly out of Mahāyāna and royal *abhiṣeka* models prior to peak Śaiva *Yoginī* borrowing.',
    argueAndTeachPlaybook:
      'Frame Sanderson’s findings calmly: shared medieval Indian ritual syntax proves historical realism, while *śūnyatā–karuṇā* proves radical doctrinal divergence.',
    linkedConceptIds: ['vt-yogottara-vs-yogini', 'vt-cakrasamvara-pitha-body'],
    linkedSuiteIds: ['pre-buddhist-matrix'],
    primarySource: 'Sanderson (2009), The Śaiva Age; Davidson (2002), Indian Esoteric Buddhism',
    recallAnchor: 'Shared medieval *kāpālika/pīṭha* grammar ≠ shared ontology (*Ātman/Śiva* replaced by *Śūnyatā/Bodhicitta*).',
  },
  {
    id: 'vt-kalacakra-shambhala-apocalyptic',
    name: 'Kālacakra’s Socio-Historical Vision: Śambhala & Anti-Sectarian Synthesis',
    tier: 'Advanced',
    subfield: 'tantra-taxonomies',
    definition:
      'The distinctive 11th-century North Indian socio-political horizon of *Kālacakra* (*Outer Kālacakra*), responding to Ghaznavid/Turko-Persian expansions by forging a broad Buddhist-led alliance in the mythic kingdom of Śambhala while condemning caste prejudice and violent blood sacrifice.',
    intuitiveAnalogy:
      'A philosophical peace-treaty encoded inside an apocalyptic prophecy: uniting Brahmin, Śaiva, Jain, and Buddhist subjects inside one shared *maṇḍala* of ethical compassion against militarized intolerance.',
    mechanism:
      'Uniquely among Tantras, *Kālacakra* explicitly dialogues with Islamic (*mleccha*/*tāyin*) astronomy and theology (referencing *Rahman*/creator debates to refute creator-theism), promotes multi-caste solidarity through common initiation meals, and places the ultimate battle within the practitioner’s own subtle channels (*adhyātma-kālacakra*).',
    nuanceAndEdgeCases:
      'Reading Śambhala’s future battle *purely* as literal military triumphalism ignores *Vimalaprabhā*’s explicit internalization: the armies of Śambhala symbolize the purified *skandhas*, *dhātus*, and *pāramitās* vanquishing ignorance (*mleccha-dharma* of dualistic craving).',
    argueAndTeachPlaybook:
      'Highlight *Kālacakra*’s unique 11th-century historical fingerprint (Arabic weekdays, critique of *Ādi-creator* theology, inter-caste dining) as proof of Tantra’s dynamic engagement with Indian history.',
    linkedConceptIds: ['vt-kalacakra-sadangayoga', 'vt-ganacakra-transgressive-ethics'],
    linkedSuiteIds: ['buddhist-modernism-reform'],
    primarySource: 'Kālacakra Tantra Ch. 1–2; Vimalaprabhā; Newman & Wallace studies on Kālacakra',
    recallAnchor: '11th-c. historical engagement + anti-caste solidarity + internalized Śambhala battle (*Kālacakra*).',
  },
  {
    id: 'vt-five-certaintys-sambhogakaya',
    name: 'Five Certainties of Saṃbhogakāya & Pure Vision (Dag snang)',
    tier: 'Intermediate',
    subfield: 'utpatti-sampanna-krama',
    definition:
      'The classical five invariable features characterizing the Tantric *Saṃbhogakāya* Buddha—definite place (Akaniṣṭha), teacher (Vairocana/Vajradhara), retinue (10th-bhūmi bodhisattvas), teaching (Mahāyāna/Vajrayāna), and time (eternal continuum until *saṃsāra* empties)—grounding the practice of Pure Vision (*dag snang*).',
    intuitiveAnalogy:
      'Looking through rose-tinted glasses hides dust; Pure Vision cleans the lens itself so every sound is recognized as mantra, every form as *maṇḍala*, and every thought as *Dharmakāya* play.',
    mechanism:
      'By cultivating *dag snang* ("pure perception") in *Utpatti-krama*, the yogin refuses to split the world into profane daily life vs. sacred meditation hall—training all six sense spheres to remain continuously aware of reality’s empty, awakened radiance.',
    nuanceAndEdgeCases:
      'Pure Vision is *not* gullible denial of suffering or abuse: recognizing ultimate empty purity in phenomena coexists with sharp conventional discernment (*viveka*) of harmful vs. compassionate actions.',
    argueAndTeachPlaybook:
      'Clarify that *dag snang* does not mean "pretend everything abusive is fine"; it means seeing beings’ fundamental buddha-potential while acting skillfully to stop harm conventionally.',
    linkedConceptIds: ['vt-deity-yoga', 'vt-three-kayas-in-tantra'],
    linkedSuiteIds: ['tathagatagarbha-synthesis'],
    primarySource: 'Guhyagarbha; Mahāyānasūtrālaṃkāra (Trikāya background); Tibetan Ngags rim',
    recallAnchor: 'Pure Vision = form as deity, sound as mantra, thought as gnosis—without abandoning conventional discernment.',
  },
  {
    id: 'vt-charya-vs-yoga-mantra-contemplation',
    name: 'Sound, Letter, and Emptiness in Early Mantra Theory (A-kāra & Three Realities)',
    tier: 'Advanced',
    subfield: 'paramita-to-mantranaya',
    definition:
      'The contemplative philosophy of *mantra* developed in *Vairocanābhisaṃbodhi* and *STTS*: mantra is not magical gibberish compelling gods, but the sonic condensation of *śūnyatā*—epitomized by the syllable *A* (*akāra*) symbolizing the primordial non-arising (*ādyanutpāda*) of all dharmas.',
    intuitiveAnalogy:
      'In Sanskrit grammar, the vowel *a* is inherent in every consonant; philosophically, *A* encodes emptiness—the unarisen openness permeating every phenomenon and word.',
    mechanism:
      'Through "threefold contemplation" (visualizing the moon-disc of pure mind, the lotus/deity form, and the *mantra* ring of syllables radiating compassion and returning to emptiness), sonic vibration bridges conceptual thought and non-conceptual *tathatā*.',
    nuanceAndEdgeCases:
      'Rejects Brahmanical *Mīmāṃsā* eternalism (*śabda-nityatā*): tantric *mantra* derives its power *not* from eternal self-existent Sanskrit phonemes, but from conditioned *pratītyasamutpāda*, compassionate *praṇidhāna* (buddha-vows), and emptiness.',
    argueAndTeachPlaybook:
      'Contrast *Mīmāṃsā* (eternal uncreated *Veda* sounds) with Buddhist *Mantranaya* (*A* = *ādyanutpāda*, empty dependent resonance empowered by awakened vows).',
    linkedConceptIds: ['vt-mahavairocana-bodhicitta', 'vt-bija-mantra-nada'],
    linkedSuiteIds: ['pramana-epistemology', 'pre-buddhist-matrix'],
    primarySource: 'Vairocanābhisaṃbodhi Ch. 2 & 6; Buddhaguhya; Kūkai’s Shōji jissō gi',
    recallAnchor: 'Buddhist *mantra* ≠ eternal *Mīmāṃsā* word; *A* = non-arising (*ādyanutpāda*) emptiness in sound.',
  },
  {
    id: 'vt-sekoddesa-empowerment-metaphysics',
    name: 'Nāropa’s Sekoddeśaṭīkā & Kālacakra Empowerment Theory',
    tier: 'Expert',
    subfield: 'tantra-taxonomies',
    definition:
      'Nāropa’s monumental Sanskrit commentary on the *Sekoddeśa* section of the *Kālacakra* cycle, systematizing the outer, inner, and supreme empowerments alongside the theory of *mahāmudrā* as the non-dual union of empty form and unchanging bliss.',
    intuitiveAnalogy:
      'A master bridge-text linking Bengali/Magadhan *siddha* song directly to encyclopedic *Kālacakra* yoga.',
    mechanism:
      '*Sekoddeśaṭīkā* expands the traditional four *abhiṣekas* into seven/ten/eleven *Kālacakra* consecrations (mirroring childhood maturation to sovereignty) while tightly arguing that every ritual drop and crown must culminate in direct realization of *akṣara-sukha* within *śūnyatābimba*.',
    nuanceAndEdgeCases:
      'Crucial historical witness: shows Nāropa was both Tilopa’s *mahāsiddha* disciple *and* a premier Sanskrit exegete of *Kālacakra* and *Hevajra*—refuting any simplistic binary between wild *siddhas* and learned *paṇḍitas*.',
    argueAndTeachPlaybook:
      'Cite *Sekoddeśaṭīkā* whenever students think *mahāsiddhas* rejected Sanskrit learning: Nāropa was simultaneously a *siddha* and a master *Kālacakra* commentator.',
    linkedConceptIds: ['vt-kalacakra-aksara-bliss', 'vt-four-empowered-initiations'],
    linkedSuiteIds: ['tibetan-scholasticism'],
    primarySource: 'Nāropa, Sekoddeśaṭīkā (ed. Mario Carelli / Raniero Gnoli)',
    recallAnchor: 'Nāropa’s *Sekoddeśaṭīkā* unites *siddha* directness with *Kālacakra*’s 7/11-tier initiation philosophy.',
  },
  {
    id: 'vt-rainbow-body-and-yuganaddha',
    name: 'Yuganaddha as Culmination: Dissolving the Sūtra Dualism of Wisdom vs. Form',
    tier: 'Expert',
    subfield: 'utpatti-sampanna-krama',
    definition:
      'The fifth and culminating stage of *Pañcakrama* (*Yuganaddhakrama*): the irreversible integration of Ultimate Clear Light (*Dharmakāya* / *prajñā*) and Pure Illusory Body (*Rūpakāya* / *upāya*) into a single non-dual Buddha-continuum.',
    intuitiveAnalogy:
      'Like waking up inside a lucid dream *and* retaining full creative mastery to manifest healing forms inside the dream for others simultaneously, with zero alternation.',
    mechanism:
      'Whereas earlier paths alternate between meditative equipoise (*mnyam bzhag*, empty stillness without form) and post-meditation (*rjes thob*, compassionate action with illusion-like form), *Yuganaddha* ends alternation permanently: Pure Illusory Body and Clear Light occupy the exact same subtle continuum (*ekacitta-vāyu*) forever.',
    nuanceAndEdgeCases:
      'Compare *Anuttarayoga* *Yuganaddha* with *Dzogchen* *’ja’ lus* (Rainbow Body): both resolve body–mind dualism at the subtle-elemental level, though *Pañcakrama* weaves *māyādeha* out of *prāṇa* via *cakras* whereas *Dzogchen* *thod rgal* dissolves gross elements directly into five-colored light via *rigpa*.',
    argueAndTeachPlaybook:
      'Emphasize that *Yuganaddha* solves Mahāyāna’s deepest structural tension—how a Buddha can rest in utterly non-conceptual *Dharmakāya* yet perpetually act in compassionate *Rūpakāya* forms.',
    linkedConceptIds: ['vt-panchakrama-overview', 'vt-mayadeha-illusory-body'],
    linkedSuiteIds: ['prajnaparamita-mahayana', 'tibetan-scholasticism'],
    primarySource: 'Ārya Nāgārjuna, Pañcakrama Ch. 5 (Yuganaddhakrama); Sngags rim chen mo',
    recallAnchor: 'No more alternation between emptiness-equipoise and post-meditation form = *Yuganaddha* Buddhahood.',
  },
  {
    id: 'vt-four-kayas-four-blisses-map',
    name: 'Systematic Homology of Four Cakras, Four Blisses, Four Moments & Four Kāyas',
    tier: 'Expert',
    subfield: 'bliss-emptiness-yuganaddha',
    definition:
      'The master architectural grid of *Hevajra* Tantra correlating subtle anatomical centers (*nirmāṇa, dharma, saṃbhoga, mahāsukha* *cakras*), experiential joys (*ānanda* through *sahajānanda*), temporal micro-moments (*vicitra* through *vilakṣaṇa*), and Buddha-bodies (*Nirmāṇa, Dharma, Saṃbhoga, Sahaja/Mahāsukha kāya*).',
    intuitiveAnalogy:
      'A four-row periodic table of awakening: anatomy, phenomenology, temporality, and buddhology align row-by-row inside one lived somatic experience.',
    mechanism:
      'Notice the intentional non-linear pedagogy: *Dharmacakra* (Heart) and *Dharmakāya* sit in the middle rather than only at the crown, teaching that *Saṃbhoga* and *Mahāsukha* pervade all planes when *bodhicitta* is stabilized without emission.',
    nuanceAndEdgeCases:
      'Different lineages reverse or cross-map descending (*anuloma* from crown to tip) vs. ascending (*pratiloma* returning upward) sequences, explaining why commentaries warn against reading *Hevajra* tables mechanically without oral transmission.',
    argueAndTeachPlaybook:
      'Draw the 4×4 matrix on the board in advanced seminars—it showcases the breathtaking architectural rigor of *Yoginī* Tantra scholasticism.',
    linkedConceptIds: ['vt-four-joys-and-moments', 'vt-vajra-body-cakras'],
    linkedSuiteIds: ['tibetan-scholasticism'],
    primarySource: 'Hevajra Tantra I.i & II.iii–iv; Kāṇha’s Yogaratnamālā',
    recallAnchor: '4 Cakras × 4 Blisses × 4 Moments × 4 Kāyas = *Hevajra*’s unified somatic-philosophical grid.',
  },
  {
    id: 'vt-doha-apabhramsa-poetics',
    name: 'Apabhraṃśa Poetics & Anti-Caste Subversion in Kāṇha and Śabaripa',
    tier: 'Intermediate',
    subfield: 'mahasiddha-sahajayana',
    definition:
      'The literary and philosophical strategy of 9th–11th century *siddhas* like Kāṇha, Śabaripa, and Bhusuku, deploying Apabhraṃśa *dohā* couplets and tribal/outcaste (*śabara*, *ḍombī*) personas to dismantle Brahmanical hierarchy and monastic pride.',
    intuitiveAnalogy:
      'Writing profound metaphysics in street-ballads sung by tribal mountain hunters rather than Latin academic treatises—making the medium itself refute elitism.',
    mechanism:
      'By casting awakened wisdom (*prajñā*) as a tribal *Śabarī* woman roaming mountain peaks or a marginalized *Ḍombī* living outside city gates, these poets invert Hindu *dharmaśāstra* impurity rules: true purity is freedom from dualistic *vikalpa*, never high-caste birth.',
    nuanceAndEdgeCases:
      'Do not flatten these poems into purely secular class-protest songs: Munidatta’s Sanskrit commentary proves every *Śabarī* and *Ḍombī* verse simultaneously encodes *avadhūtī*, *bindu*, and *mahāsukha* realization.',
    argueAndTeachPlaybook:
      'Connect medieval *Mahāsiddha* anti-caste *dohās* to modern Ambedkarite critiques of *varṇa*—noting both the parallel anti-caste impulse and their differing ritual vs. socio-rational contexts.',
    linkedConceptIds: ['vt-caryagiti-semiotics', 'vt-mahasiddha-anti-scholasticism'],
    linkedSuiteIds: ['ambedkar-navayana-liberation'],
    primarySource: 'Kāṇha’s Dohākoṣa; Caryāgīti #28 (Śabaripa) & #10/#18 (Kāṇha)',
    recallAnchor: 'Outcaste/tribal personas (*Śabarī*, *Ḍombī*) = simultaneous anti-caste satire and *avadhūtī* wisdom code.',
  },
];
