import type { ExamQuestion } from '../../../types/philosophy.ts';

export const questionsPart2: ExamQuestion[] = [
  {
    id: 'vt-q151',
    number: 151,
    tier: 'Basic',
    subfield: 'paramita-to-mantranaya',
    topic: 'Threefold Contemplation in Vairocanābhisaṃbodhi',
    sourceAnchor: 'Vairocanābhisaṃbodhi Sūtra; Buddhaguhya’s Vṛtti',
    stem: 'In the early *Caryā* and *Yoga* Tantra practice of *Vairocanābhisaṃbodhi* and *STTS*, what three visual-sonic supports form the classic meditative sequence inside the heart?',
    options: [
      'A blazing iron sword, a skull cup, and a black cemetery flag',
      'A sacrificial altar, a Vedic priest, and soma juice',
      'A luminous full moon disc (pure *bodhicitta*), a lotus or *vajra*/deity form (*karuṇā/samādhi*), and a revolving ring of *mantra* syllables radiating wisdom-light',
      'A blank stone wall, a rosary of 108 bones, and silent fasting',
    ],
    correctIndex: 2,
    correctExplanation:
      'Early systematic Tantras (*Vairocanābhisaṃbodhi*, *STTS*) teach the "threefold contemplation": visualizing the full moon disc of pure awakened mind (*bodhicitta*), generating the *vajra*/lotus deity form upon it, and visualizing luminous *mantra* syllables radiating compassion and dissolving into *tathatā*.',
    teachingTakeaway:
      'Moon disc (*bodhicitta*) + *Vajra*/Deity (*samādhi*) + *Mantra* syllables (*upāya*) = early Tantric meditative grammar.',
    distractorAnalysis: {
      0: {
        trapName: 'Anuttarayoga Charnel Projection',
        whyTempting: 'Skull-cups and swords appear prominently in later *Yoginī* Tantras.',
        refutation: '*Vairocanābhisaṃbodhi* (*Caryā*) and *STTS* (*Yoga*) feature serene moon-disc, lotus, and royal *vajra* symbolism rather than fierce *kāpālika* implements.',
      },
      1: {
        trapName: 'Vedic Ritual Substitution',
        whyTempting: 'Early Tantras also contain *homa* fire offerings.',
        refutation: 'Buddhist heart-visualization centers on *bodhicitta* moon-discs, never *soma* sacrifices.',
      },
      3: {
        trapName: 'Zen Wall-Gazing Mix-Up',
        whyTempting: 'Recalls Bodhidharma’s wall-gazing.',
        refutation: 'Tantric *Caryā* and *Yoga* actively cultivate luminous *maṇḍala* and *mantra* visualization.',
      },
    },
  },
  {
    id: 'vt-q152',
    number: 152,
    tier: 'Basic',
    subfield: 'tantra-taxonomies',
    topic: 'Three vs. Five Buddha Families',
    sourceAnchor: 'Mañjuśrīmūlakalpa; Vairocanābhisaṃbodhi vs. STTS / Guhyasamāja',
    stem: 'What structural expansion marks the historical transition from *Kriyā/Caryā* Tantras (such as *Vairocanābhisaṃbodhi*) to *Yoga* and *Anuttarayoga* Tantras (*STTS*, *Guhyasamāja*) regarding Buddha Families (*buddhakula*)?',
    options: [
      'Moving from Three Families (*Tathāgata, Padma, Vajra*) to Five Families (*Buddha/Tathāgata, Vajra, Ratna, Padma, Karma*) mapping the Five Aggregates and Five Wisdoms',
      'Reducing Five Families down to One Hindu Trimūrti family',
      'Eliminating *Padma* (Lotus) family altogether',
      'Replacing Buddhas with Twelve Zodiac Animals',
    ],
    correctIndex: 0,
    correctExplanation:
      'Earlier *Kriyā* and *Caryā* systems organize the cosmos into Three Families (*Tathāgata*—Vairocana/Śākyamuni, *Padma*—Avalokiteśvara/Amitābha, *Vajra*—Vajrapāṇi/Akṣobhya), whereas *STTS* and *Guhyasamāja* expand this into the symmetrical Five Families adding *Ratna* (south) and *Karma* (north).',
    teachingTakeaway:
      'Three Families (*Kriyā/Caryā*: *Tathāgata–Padma–Vajra*) → Five Families (*Yoga/Anuttarayoga*: adding *Ratna* and *Karma*).',
    distractorAnalysis: {
      1: {
        trapName: 'Hindu Trimūrti Assimilation',
        whyTempting: 'Both feature triadic structures.',
        refutation: 'The Three Families (*Tathāgata, Padma, Vajra*) represent Buddha Body, Speech, and Mind—not Brahmā, Viṣṇu, Śiva.',
      },
      2: {
        trapName: 'Lotus Deletion Error',
        whyTempting: 'Random family omission.',
        refutation: '*Padma* (*Amitābha/Avalokiteśvara*) remains indispensable in both 3-family and 5-family *maṇḍalas*.',
      },
      3: {
        trapName: 'Zodiac Substitution',
        whyTempting: 'Twelve signs appear in *Kālacakra* astronomy.',
        refutation: 'Buddha-families organize *kāya–skandha–kleśa* transformation, not zodiac animals.',
      },
    },
  },
  {
    id: 'vt-q153',
    number: 153,
    tier: 'Basic',
    subfield: 'bliss-emptiness-yuganaddha',
    topic: 'Water-in-the-Ear Analogy in Hevajra',
    sourceAnchor: 'Hevajra Tantra II.ii.51',
    stem: 'Alongside the poison-as-medicine simile, what everyday physical analogy does *Hevajra Tantra* II.ii.51 cite to justify transforming passion (*rāga*) on the path?',
    options: [
      'Extinguishing a forest fire by pouring gasoline over dry trees',
      'Building a stone dam across the Ganges river forever',
      'Drawing water trapped inside the ear by pouring a little water in—just as passion is used to dispel passion’s bondage',
      'Breaking an iron pot with a wooden stick',
    ],
    correctIndex: 2,
    correctExplanation:
      '*Hevajra Tantra* II.ii.51 uses homeopathic analogies—removing ear-water with water, removing a thorn with a thorn, neutralizing poison with purified poison—to illustrate how *rāga*’s concentrated energetic force, guided by *śūnyatā*, frees mind from *rāga*-clinging.',
    teachingTakeaway:
      'Like using a drop of water to draw trapped water from the ear (*Hevajra* II.ii.51), tantric *upāya* uses passion’s intensity to dissolve passion’s grip.',
    distractorAnalysis: {
      0: {
        trapName: 'Uncontrolled Fuel Fallacy',
        whyTempting: 'Reckless indulgence *does* act like pouring gasoline on fire.',
        refutation: '*Hevajra* explicitly pairs the ear-water/thorn analogies with emptiness insight and *samaya* control—the opposite of reckless indulgence.',
      },
      1: {
        trapName: 'Suppression Analogy Swap',
        whyTempting: 'Sounds like blocking desire.',
        refutation: 'Damming a river evokes blocking/suppression rather than *Hevajra*’s homeopathic simile.',
      },
      3: {
        trapName: 'Brute Force Foil',
        whyTempting: 'Generic physical metaphor.',
        refutation: 'Not the canonical *Hevajra* II.ii.51 verse.',
      },
    },
  },
  {
    id: 'vt-q154',
    number: 154,
    tier: 'Basic',
    subfield: 'utpatti-sampanna-krama',
    topic: 'Meaning of the Opening Mantra Oṃ Śūnyatājñāna',
    sourceAnchor: 'Standard Anuttarayoga Sādhana Liturgy; Sādhanamālā',
    stem: 'What literal philosophical assertion does the practitioner declare when reciting the standard opening *utpatti-krama* mantra, *Oṃ śūnyatājñānavajrasvabhāvātmako ’ham*?',
    options: [
      '"I am an eternal, unchanging creator God ruling over lesser souls"',
      '"I abandon all compassion and enter permanent unconscious cessation"',
      '"External statues possess intrinsic *svabhāva* independent of my mind"',
      '"I am of the nature of the indestructible *vajra* of emptiness-gnosis"—dissolving reified ego before generating the deity',
    ],
    correctIndex: 3,
    correctExplanation:
      'Translated literally, *śūnyatājñānavajrasvabhāvātmako ’ham* means "I am of the nature (*svabhāvātmaka*) of the *vajra* of emptiness-knowledge (*śūnyatā-jñāna*)." Recited as ordinary appearances dissolve into space, it anchors divine pride strictly in emptiness rather than neurotic ego.',
    teachingTakeaway:
      'The mantra literally seals identity in *emptiness-gnosis* (*śūnyatā-jñāna*) before a single deity petal is visualized.',
    distractorAnalysis: {
      0: {
        trapName: 'Theistic Ego-Inflation',
        whyTempting: 'Uses *ātmako ’ham* ("I am of the nature of...").',
        refutation: 'What one identifies with is explicitly *śūnyatā-jñāna* ("knowledge of emptiness"), the antithesis of an eternal ego-god.',
      },
      1: {
        trapName: 'Cessation Trap',
        whyTempting: 'Dissolving appearances sounds like ending experience.',
        refutation: 'Emptiness dissolution immediately gives rise to compassionate deity display for all beings.',
      },
      2: {
        trapName: 'Idol Essentialism',
        whyTempting: 'Contains the word *svabhāva*.',
        refutation: 'Here *vajra-svabhāva* is a compound meaning "nature of emptiness-gnosis," negating solid intrinsic essence.',
      },
    },
  },
  {
    id: 'vt-q155',
    number: 155,
    tier: 'Basic',
    subfield: 'subtle-body-six-dharmas',
    topic: 'Etymology of Avadhūtī',
    sourceAnchor: 'Hevajra Tantra; Cakrasaṃvara; Caryāgīti',
    stem: 'Why is the central channel in Buddhist *Anuttarayoga* Tantra called **Avadhūtī** (a feminine Sanskrit noun)?',
    options: [
      'Because it literally means "she who casts off / shakes away" dualistic extremes, afflictions, and conceptual *vikalpa* when winds enter it',
      'Because it was named after an ancient Greek physician',
      'Because only female monastics possess a central channel',
      'Because it stores gross digested food from the stomach',
    ],
    correctIndex: 0,
    correctExplanation:
      'Derived from *ava-dhū* ("to shake off / cast aside"), *Avadhūtī* signifies the central conduit that shakes off the twin dualistic currents of *lalanā* and *rasanā* (subject–object clinging, eternalism–nihilism), personified poetically in *Caryāgīti* as the non-dual *Ḍombī* or *Avadhūtī*.',
    teachingTakeaway:
      '*Avadhūtī* = "she who shakes off duality"—linking grammatical etymology, subtle anatomy, and Middle Way philosophy.',
    distractorAnalysis: {
      1: {
        trapName: 'Hellenistic Diffusion Myth',
        whyTempting: 'Random etymological foil.',
        refutation: '*Avadhūtī* is pure Sanskrit (*ava + dhū*, related to *avadhūta*, "one who has cast off worldly conventions").',
      },
      2: {
        trapName: 'Gendered Anatomy Error',
        whyTempting: '*Avadhūtī* is grammatically feminine.',
        refutation: 'All human beings possess *avadhūtī*; feminine grammar reflects its link with *prajñā* wisdom.',
      },
      3: {
        trapName: 'Digestive Organ Materialism',
        whyTempting: 'Sits near the spinal/navel core.',
        refutation: '*Avadhūtī* conducts subtle *prāṇa* and *bodhicitta*, never gross food.',
      },
    },
  },
  {
    id: 'vt-q156',
    number: 156,
    tier: 'Basic',
    subfield: 'mahasiddha-sahajayana',
    topic: 'Saraha’s Donkey Carrying Sandalwood Metaphor',
    sourceAnchor: 'Saraha, Dohākoṣa',
    stem: 'In his *Dohākoṣa*, what does Saraha illustrate with the memorable image of a donkey carrying heavy loads of fragrant sandalwood logs without ever knowing their scent?',
    options: [
      'The ecological importance of forest animals in Bengal',
      'Monastic scholars who memorize countless *śāstras* and debate words heavily without ever tasting the direct fragrance of *sahaja* realization',
      'Merchants traveling to Sri Lanka to trade spices',
      'The futility of compassion toward animals',
    ],
    correctIndex: 1,
    correctExplanation:
      'Saraha’s *Dohākoṣa* mocks dry *paṇḍitas* weighed down by memorized syllogisms and texts like donkeys hauling sandalwood: carrying the outward burden of Dharma words while remaining completely ignorant of its living liberative fragrance.',
    teachingTakeaway:
      'Book-learning without experiential insight = carrying sandalwood on your back without smelling it.',
    distractorAnalysis: {
      0: {
        trapName: 'Literal Zoology Error',
        whyTempting: 'Reads the simile literally.',
        refutation: 'It is a classic *dohā* satire aimed at scholastic vanity.',
      },
      2: {
        trapName: 'Mercantile Literalism',
        whyTempting: 'Sandalwood was an actual medieval trade good.',
        refutation: 'Saraha uses trade imagery purely as a spiritual metaphor.',
      },
      3: {
        trapName: 'Compassion Inversion',
        whyTempting: 'Assumes mocking a donkey disrespects animals.',
        refutation: 'The target is pretentious human scholars, never animals.',
      },
    },
  },
  {
    id: 'vt-q157',
    number: 157,
    tier: 'Basic',
    subfield: 'sandhabhasa-hermeneutics-ethics',
    topic: 'Why Samaya Includes Not Divulging Secret Teachings',
    sourceAnchor: 'Fourteen Root Downfalls (#7); Gurupañcāśikā',
    stem: 'What ethical and pedagogical rationale explains the seventh Root *Samaya* Downfall—forbidding the disclosure of esoteric *Anuttarayoga* symbols and subtle-body practices to uninitiated or unprepared listeners?',
    options: [
      'Hoarding spiritual power to charge higher initiation fees',
      'Preventing severe harm: unprepared listeners lacking *bodhicitta* and *śūnyatā* foundations routinely misread *sandhābhāṣā* literally (leading to antinomian abuse or cynical slander of Dharma) or attempt subtle *prāṇa* yogas unsafely',
      'Hiding the fact that Vajrayāna teaches eternal *ātman*',
      'Keeping non-Brahmin castes permanently excluded from Buddhism',
    ],
    correctIndex: 1,
    correctExplanation:
      'Secrecy (*guhya*) in Vajrayāna is protective, not elitist: just as a surgeon does not hand scalpels to untrained passersby, exposing *sandhābhāṣā* erotic/wrathful codes without prior emptiness and *bodhicitta* framing causes either reckless literalism or hostile misjudgment.',
    teachingTakeaway:
      'Tantric secrecy (*guhya*) is pedagogical safety against literalist abuse and unsafe subtle-wind experimentation—never caste gatekeeping.',
    distractorAnalysis: {
      0: {
        trapName: 'Commercial Cynicism Trap',
        whyTempting: 'Secrecy can be abused for prestige or money.',
        refutation: 'Selling Dharma or exploiting students breaks *Bodhisattva* and *Samaya* vows directly.',
      },
      2: {
        trapName: 'Crypto-Ātman Conspiracy',
        whyTempting: 'Assumes secrets must hide heterodoxy.',
        refutation: 'Tantra’s open foundation *is* Madhyamaka *śūnyatā* and *anātman*.',
      },
      3: {
        trapName: 'Brahmanical Gatekeeping Confusion',
        whyTempting: 'Vedic Vedas excluded *śūdras* by birth.',
        refutation: 'Vajrayāna initiation is open across all castes and genders based solely on *bodhicitta* readiness, never birth.',
      },
    },
  },
  {
    id: 'vt-q158',
    number: 158,
    tier: 'Intermediate',
    subfield: 'paramita-to-mantranaya',
    topic: 'STTS Four Mudrās System',
    sourceAnchor: 'Sarvatathāgatatattvasaṃgraha (STTS); Ānandagarbha’s Tattvālokakarī',
    stem: 'In *Yoga* Tantra (*Sarvatathāgatatattvasaṃgraha*), what are the "Four Mudrās" (*caturmudrā*—*Mahā, Samaya, Dharma, Karma*) sealing every ritual and contemplative act?',
    options: [
      'Four hand gestures used exclusively in *Śrāvakayāna* begging rounds',
      'Four integrated seals corresponding to Body/form (*Mahāmudrā*), Mind/implement-pledge (*Samayamudrā*), Speech/syllable (*Dharmamudrā*), and Enlightened Activity (*Karmamudrā*)',
      'Four physical consorts required at *Kriyā* initiation',
      'Four forbidden foods in *gaṇacakra*',
    ],
    correctIndex: 1,
    correctExplanation:
      'Before *mahāmudrā* and *karmamudrā* acquired specialized *Anuttarayoga* meanings, *STTS* systematized the Four Seals: *Mahāmudrā* (full deity-body identification), *Samayamudrā* (hand/mind seal & vajra pledge), *Dharmamudrā* (seed-syllable speech seal), and *Karmamudrā* (awakened ritual/compassionate action).',
    teachingTakeaway:
      'Notice semantic evolution: *Mahāmudrā* and *Karmamudrā* already appeared in *Yoga* Tantra (*STTS*) as Body and Activity seals before *Anuttarayoga* specialized them!',
    distractorAnalysis: {
      0: {
        trapName: 'Hīnayāna Gesture Error',
        whyTempting: '*Mudrā* often means hand-sign.',
        refutation: 'The Four Seals belong specifically to *STTS* *Yoga* Tantra.',
      },
      2: {
        trapName: 'Anuttarayoga Retrojection',
        whyTempting: 'In *Anuttarayoga*, *karmamudrā* means physical consort.',
        refutation: 'In *STTS* *Yoga* Tantra, *karmamudrā* means *action-seal* (symbolic gestures/ritual deeds), not consort yoga.',
      },
      3: {
        trapName: 'Substance Mix-Up',
        whyTempting: 'Confuses with *pañcāmṛta*.',
        refutation: 'The Four Seals seal Body, Mind, Speech, and Activity.',
      },
    },
  },
  {
    id: 'vt-q159',
    number: 159,
    tier: 'Intermediate',
    subfield: 'paramita-to-mantranaya',
    topic: 'Bodhicittavivaraṇa Bridge Between Madhyamaka and Tantra',
    sourceAnchor: 'Bodhicittavivaraṇa (Exposition of Awakening Mind, attributed to Tantric Nāgārjuna)',
    stem: 'Why does the *Bodhicittavivaraṇa*—attributed in Tibetan canons to Nāgārjuna and widely cited in Indo-Tibetan tantric literature—spend dozens of verses refuting *ātman* and *cittamātra* substantialism before praising tantric *bodhicitta*?',
    options: [
      'To prove that *Anuttarayoga* *bodhicitta* requires *Prāsaṅgika*-style *śūnyatā* as its non-negotiable philosophical anchor rather than Yogācāra *svabhāva* consciousness',
      'Because its author opposed Buddhism and defended *Nyāya* realism',
      'Because it was an accidental splicing of two unrelated Jain texts',
      'To argue that compassionate *bodhicitta* is inferior to *Śrāvaka* nirvāṇa',
    ],
    correctIndex: 0,
    correctExplanation:
      'Preserved in Tibetan (with Sanskrit fragments), *Bodhicittavivaraṇa* weaves *MMK*-style refutations of *svabhāva*, atoms, and eternal *ālayavijñāna* directly into a celebration of non-dual *bodhicitta*—forming a crucial textual bridge between Madhyamaka dialectics and *Guhyasamāja* initiation manuals.',
    teachingTakeaway:
      '*Bodhicittavivaraṇa* anchors tantric *bodhicitta* rigorously inside Madhyamaka anti-essentialism (*śūnyatā*) + great compassion.',
    distractorAnalysis: {
      1: {
        trapName: 'Heterodox Misattribution',
        whyTempting: 'Attacks Yogācāra idealism.',
        refutation: 'Critiquing Yogācāra substantialism from a Madhyamaka standpoint is classic Buddhist intra-debate.',
      },
      2: {
        trapName: 'Editorial Accident Myth',
        whyTempting: 'Combines scholastic polemic with tantric praise.',
        refutation: 'The synthesis of Madhyamaka emptiness and tantric *bodhicitta* is deliberate and sustained throughout.',
      },
      3: {
        trapName: 'Vehicle Demotion Error',
        whyTempting: 'Random reversal.',
        refutation: 'The entire work glorifies Mahāyāna–Vajrayāna *bodhicitta*.',
      },
    },
  },
  {
    id: 'vt-q160',
    number: 160,
    tier: 'Intermediate',
    subfield: 'tantra-taxonomies',
    topic: 'Mañjuśrīnāmasaṃgīti Across Tantra Classes',
    sourceAnchor: 'Mañjuśrīnāmasaṃgīti (Chanting the Names of Mañjuśrī); Vilāsavajra; Puṇḍarīka',
    stem: 'Why does the *Mañjuśrīnāmasaṃgīti* ("Chanting the Names of Mañjuśrī") occupy a unique, cross-class status in Indian and Tibetan tantric doxography?',
    options: [
      'It was classified strictly as a non-Buddhist *Purāṇa*',
      'Originating in the *Yoga* Tantra milieu (Vilāsavajra’s *Nāmamantrārthāvalokinī*), it came to be interpreted simultaneously across *Yoga*, *Father*, *Mother*, and *Kālacakra* Non-Dual *Anuttarayoga* lineages as the quintessential hymn to non-dual *Jñānasattva* Mañjuśrī',
      'It forbids reciting mantras and praises only silence',
      'It was composed in Tibet in the 17th century',
    ],
    correctIndex: 1,
    correctExplanation:
      'Lauded as the "crest-jewel" by *Kālacakra*, *Guhyasamāja*, and *Yoga* Tantra masters alike, *Mañjuśrīnāmasaṃgīti* straddles the *Yoga*–*Anuttarayoga* threshold: commented upon as *Yoga* Tantra by Vilāsavajra and as Non-Dual *Anuttarayoga* by *Kālacakra* exegetes.',
    teachingTakeaway:
      '*Mañjuśrīnāmasaṃgīti* demonstrates the fluid historical evolution between *Yoga* Tantra and Non-Dual *Anuttarayoga*.',
    distractorAnalysis: {
      0: {
        trapName: 'Purāṇic Misidentification',
        whyTempting: '*Nāmasaṃgīti* ("litany of names") resembles Hindu *sahasranāma* hymns.',
        refutation: 'Its "names" encode Buddhist *dharmakāya*, *śūnyatā*, *Vajradhātu*, and *tathāgata* wisdoms.',
      },
      2: {
        trapName: 'Litany Contradiction',
        whyTempting: 'Emphasizes *advaya* silence.',
        refutation: 'The entire text is a sacred *mantra* recitation (*saṃgīti*) celebrating *A-kāra* and *oṃ vajratīkṣṇa*.',
      },
      3: {
        trapName: 'Late Tibetan Anachronism',
        whyTempting: 'Recited daily across all Tibetan schools.',
        refutation: 'It is an early medieval Indian Sanskrit masterpiece (c. 7th–8th c. CE).',
      },
    },
  },
  {
    id: 'vt-q161',
    number: 161,
    tier: 'Intermediate',
    subfield: 'tantra-taxonomies',
    topic: 'Role of Guhyasamāja Chapter 18 (Uttaratantra)',
    sourceAnchor: 'Guhyasamāja Tantra Ch. 18 (Uttaratantra)',
    stem: 'How does Chapter 18 (*Uttaratantra*, "Subsequent Tantra") function relative to Chapters 1–17 of the *Guhyasamāja Tantra*?',
    options: [
      'It is an unrelated cookbook appended by mistake',
      'It functions as an authoritative internal *meta-commentary* and summary—introducing the Four Empowerments, the *Ṣaṭkoṭi* hermeneutic rules, Six-Limbed Yoga motifs, and *Utpatti–Saṃpanna* structure to decode Chapters 1–17',
      'It repudiates Chapters 1–17 as heretical',
      'It belongs exclusively to *Kriyā* Tantra',
    ],
    correctIndex: 1,
    correctExplanation:
      'Many major Indian Tantras feature an *Uttaratantra* ("Subsequent/Explanatory Tantra") summarizing and interpreting the root text. *Guhyasamāja* Ch. 18 supplies the hermeneutical key (*ṣaṭkoṭi*) and yogic synthesis guiding Candrakīrti’s *Pradīpoddyotana* and *Pañcakrama*.',
    teachingTakeaway:
      '*Guhyasamāja* Ch. 18 (*Uttaratantra*) is the Tantra’s own internal user-manual and hermeneutical key.',
    distractorAnalysis: {
      0: {
        trapName: 'Accidental Appendix Myth',
        whyTempting: 'Scholars note Ch. 18 was likely added slightly after Ch. 1–17.',
        refutation: 'Its addition was a deliberate canonical meta-commentary integrating Ch. 1–17.',
      },
      2: {
        trapName: 'Self-Refutation Error',
        whyTempting: 'Changes style from narrative chapters to analytical Q&A.',
        refutation: 'Ch. 18 explicates and crowns Ch. 1–17 rather than repudiating them.',
      },
      3: {
        trapName: 'Class Demotion',
        whyTempting: 'Random class swap.',
        refutation: 'Ch. 18 explicitly codifies *Anuttarayoga* *abhiṣeka* and *ṣaṭkoṭi*.',
      },
    },
  },
  {
    id: 'vt-q162',
    number: 162,
    tier: 'Intermediate',
    subfield: 'bliss-emptiness-yuganaddha',
    topic: 'Śūnyatābimba vs. Saṃkalpita-rūpa in Kālacakra',
    sourceAnchor: 'Kālacakra Tantra Ch. 4–5; Vimalaprabhā',
    stem: 'In *Kālacakra* philosophy, what crucial epistemic difference separates **Śūnyatābimba** ("Empty Form") from ordinary *Utpatti-krama* deity visualization (*saṃkalpita-rūpa*)?',
    options: [
      '*Saṃkalpita-rūpa* is deliberately constructed by conceptual imagination (*vikalpa*), whereas *Śūnyatābimba* arises effortlessly and non-conceptually from space during *Ṣaḍaṅgayoga* dark-gazing when sensory winds enter *avadhūtī*',
      '*Śūnyatābimba* is made of physical bronze and stone, whereas *saṃkalpita-rūpa* is invisible',
      '*Śūnyatābimba* exists only in *Kriyā* Tantra',
      'Both are identical types of deliberate discursive daydreaming',
    ],
    correctIndex: 0,
    correctExplanation:
      'Puṇḍarīka’s *Vimalaprabhā* draws a bright line: Generation Stage creates *saṃkalpita-rūpa* (mentally fabricated imagery dependent on active conceptualization), whereas *Kālacakra* Completion Stage manifests *śūnyatābimba*—spontaneous, non-conceptual, mirror-like rainbow forms free of atomic matter (*paramāṇu*) uniting with *akṣara-mahāsukha*.',
    teachingTakeaway:
      'Deliberately imagined visualization (*saṃkalpita-rūpa*) vs. spontaneous non-conceptual Empty Form (*śūnyatābimba*).',
    distractorAnalysis: {
      1: {
        trapName: 'Material Statue Inversion',
        whyTempting: '*Bimba* can mean "statue/reflection."',
        refutation: '*Śūnyatābimba* is explicitly defined as non-atomic (*aparamāṇu*) luminous appearance in space.',
      },
      2: {
        trapName: 'Class Misplacement',
        whyTempting: 'Random taxonomy foil.',
        refutation: '*Śūnyatābimba* is the signature Completion-Stage hallmark of *Kālacakra* (*Anuttarayoga*).',
      },
      3: {
        trapName: 'Conceptual Equivalence Error',
        whyTempting: 'Both involve radiant deity/light appearances.',
        refutation: '*Vimalaprabhā* explicitly contrasts *conceptual* fabrication against *non-conceptual* empty-form.',
      },
    },
  },
  {
    id: 'vt-q163',
    number: 163,
    tier: 'Intermediate',
    subfield: 'bliss-emptiness-yuganaddha',
    topic: 'Mahāmudrā as the Seal of Emptiness',
    sourceAnchor: 'Hevajra Tantra; Maitrīpa’s Caturmudrānvaya',
    stem: 'Why do Indian and Tibetan masters refer to ultimate realization as **Mahāmudrā**—literally "the Great Seal"?',
    options: [
      'Because initiates stamp wax onto royal tax receipts',
      'Because like a sovereign’s royal wax seal stamping every decree, empty luminous awareness (*mahāmudrā*) "seals" every phenomenon as inseparably stamped with *śūnyatā* and non-dual bliss—leaving nothing outside it',
      'Because it seals the doors of monasteries against laypeople',
      'Because it refers solely to crossing two fingers during *Kriyā* chants',
    ],
    correctIndex: 1,
    correctExplanation:
      'Etymologically, *mudrā* ("seal/stamp") expands from hand gestures and consort seals into *mahāmudrā* ("Great Seal"): nothing in *saṃsāra* or *nirvāṇa* escapes the stamp of emptiness-luminosity, just as a royal seal authenticates every document in the realm.',
    teachingTakeaway:
      'Everything "sealed" by *Mahāmudrā* bears the single non-dual imprint of emptiness and luminous bliss.',
    distractorAnalysis: {
      0: {
        trapName: 'Secular Bureaucratic Literalism',
        whyTempting: 'Explains the etymological root *mudrā* ("signet ring/seal").',
        refutation: 'Tantra borrows the *metaphor* of a royal seal to express universal non-duality, not tax paperwork.',
      },
      2: {
        trapName: 'Exclusionary Closure Myth',
        whyTempting: '"Seal" sounds like locking a door.',
        refutation: '*Mahāmudrā* seals all phenomena *together* in openness, rather than locking out lay practitioners.',
      },
      3: {
        trapName: 'Hand-Gesture Reduction',
        whyTempting: 'In common English, *mudrā* means hand pose.',
        refutation: 'Hand poses are *hasta-mudrā*; *Mahāmudrā* is the Great Seal of all reality.',
      },
    },
  },
  {
    id: 'vt-q164',
    number: 164,
    tier: 'Intermediate',
    subfield: 'utpatti-sampanna-krama',
    topic: 'Purifying Birth, Death & Bardo Through Three Kāyas',
    sourceAnchor: 'Guhyasamāja; Tsongkhapa’s Sngags rim chen mo',
    stem: 'In *Anuttarayoga* *utpatti-krama*, how does a single daily *sādhana* session systematically purify the three involuntary phases of *saṃsāric* existence—death, intermediate state (*bardo*), and rebirth?',
    options: [
      'By memorizing obituary dates of past teachers',
      'By rehearsing emptiness dissolution (*Dharmakāya* purifying death), arising as seed-syllable/luminous essence (*Saṃbhogakāya* purifying *bardo*), and manifesting full deity/*maṇḍala* form (*Nirmāṇakāya* purifying rebirth)',
      'By refusing to breathe during night sleep',
      'By worshipping Yama, lord of death, to bribe extra years of life',
    ],
    correctIndex: 1,
    correctExplanation:
      'Known in Tibetan as *taking the Three Bodies into the path* (*sku gsum lam khyer*), *utpatti-krama* rewires subconscious existential habits: dissolving into *śūnyatā* transforms death; emerging as subtle syllable/light transforms *bardo*; taking full deity form in a pure *maṇḍala* transforms rebirth.',
    teachingTakeaway:
      'Death → *Dharmakāya* dissolution; *Bardo* → *Saṃbhogakāya* light-syllable; Rebirth → *Nirmāṇakāya* deity-*maṇḍala*.',
    distractorAnalysis: {
      0: {
        trapName: 'Genealogical Trivialization',
        whyTempting: 'Lineage prayers do recall past masters.',
        refutation: 'Purifying death/*bardo*/rebirth works directly on one’s *own* contemplative transitions.',
      },
      2: {
        trapName: 'Asphyxiation Error',
        whyTempting: 'Random physiological distortion.',
        refutation: '*Utpatti-krama* operates through vivid sequential visualization grounded in emptiness.',
      },
      3: {
        trapName: 'Bribe-Deity Myth',
        whyTempting: 'Some deities like Yamāntaka ("Conqueror of Death") engage death imagery.',
        refutation: 'Yamāntaka *conquers* death-ignorance through emptiness and *Trikāya* yoga, rather than bribing Yama.',
      },
    },
  },
  {
    id: 'vt-q165',
    number: 165,
    tier: 'Intermediate',
    subfield: 'utpatti-sampanna-krama',
    topic: 'Bīja Syllable to Full Deity Generation Sequence',
    sourceAnchor: 'Sādhanamālā; Niṣpannayogāvalī',
    stem: 'Following emptiness dissolution in a standard tantric *sādhana*, what is the classic sequence by which a deity takes form out of open space?',
    options: [
      'Gross physical clay statue → Skeleton → Seed syllable → Emptiness',
      'Elemental discs/lotus–moon–sun throne → Seed syllable (*bīja*) → Hand implement (*cihna*/*mudrā*) → Complete luminous deity body (*saṃpūrṇa-kāya*)',
      'Only mental repetition of *Vaibhāṣika* dharma lists',
      'Sleeping for three hours until a random dream appears',
    ],
    correctIndex: 1,
    correctExplanation:
      'After dissolving ordinary perception into *śūnyatā*, the yogin generates the pure *maṇḍala* throne (elements, lotus, moon/sun discs), places the deity’s seed-syllable (*bīja*, e.g., *hūṃ*, *hrīḥ*, *tāṃ*), transforms it into the characteristic implement (*vajra*, lotus, sword), and unfolds the complete luminous deity.',
    teachingTakeaway:
      'Emptiness → Throne/Lotus → Seed Syllable (*bīja*) → Implement (*vajra/lotus*) → Full Deity Body.',
    distractorAnalysis: {
      0: {
        trapName: 'Material-Backward Sequence',
        whyTempting: 'Lists genuine steps in reverse.',
        refutation: 'Deity generation unfolds *from* emptiness outward through *bīja* and implement to full form.',
      },
      2: {
        trapName: 'Scholastic Substitution',
        whyTempting: 'Unrelated Abhidharma exercise.',
        refutation: '*Sādhana* generation is imaginal *buddha-kāya* yoga.',
      },
      3: {
        trapName: 'Passive Dreaming Confusion',
        whyTempting: 'Dream yoga works with sleep.',
        refutation: '*Utpatti-krama* is awake, lucid, highly structured contemplation.',
      },
    },
  },
  {
    id: 'vt-q166',
    number: 166,
    tier: 'Intermediate',
    subfield: 'subtle-body-six-dharmas',
    topic: 'Caṇḍālī Short Stroke (A-śad) vs. Coiled Serpent Kuṇḍalinī',
    sourceAnchor: 'Hevajra Tantra I.i.31; Six Dharmas of Nāropa; Tsongkhapa on Gtum mo',
    stem: 'How does the central subtle ignition image of Buddhist *caṇḍālī* (*gtum mo*) differ iconographically and functionally from Hindu *Haṭha/Śaiva* *kuṇḍalinī*?',
    options: [
      'Both systems visualize a three-and-a-half coiled serpent goddess biting her tail at the perineum to unite with *Śiva*',
      'Buddhist *caṇḍālī* is typically visualized as a fierce, blazing red fire-stroke (the Tibetan/Sanskrit *a-śad* short vowel stroke) at the navel *nirmāṇacakra* burning upward to melt white *haṃ* *bodhicitta* at the crown for *śūnyatā* bliss—never a coiled serpent uniting *Śakti* with eternal *Śiva*',
      'Buddhist *caṇḍālī* uses ice cubes at the throat to freeze *avadhūtī* shut',
      '*Kuṇḍalinī* belongs to *Kriyā* Tantra while *caṇḍālī* belongs to Jainism',
    ],
    correctIndex: 1,
    correctExplanation:
      'While medieval Indian yoga traditions exchanged somatic techniques, Buddhist *caṇḍālī* (*Hevajra* I.i.31; Six Dharmas) uses the fiery navel *a-śad* stroke (associated with the "untouchable" fierce goddess *Caṇḍālī* burning up the 5 *skandhas*) to melt crown *bodhicitta* and realize *anātman–śūnyatā*, distinct from *Śaiva* *kuṇḍalinī* serpent theology.',
    teachingTakeaway:
      'Navel blazing *a-śad* melting crown *bodhicitta* for *śūnyatā* (*caṇḍālī*) ≠ coiled serpent rising to *Śiva–Ātman* (*kuṇḍalinī*).',
    distractorAnalysis: {
      0: {
        trapName: 'Kuṇḍalinī Conflation Trap',
        whyTempting: 'Popular wellness books freely merge *gtum mo* and *kuṇḍalinī*.',
        refutation: 'Three-and-a-half coiled serpent imagery at *mūlādhāra* is specifically *Śaiva/Haṭha*, not Buddhist *caṇḍālī*.',
      },
      2: {
        trapName: 'Thermal Reversal',
        whyTempting: 'Random opposite.',
        refutation: '*Caṇḍālī* (*gtum mo*) literally means "fierce inner *heat*."',
      },
      3: {
        trapName: 'Tradition Scramble',
        whyTempting: 'Random misattribution.',
        refutation: '*Caṇḍālī* is core Buddhist *Anuttarayoga* (*Hevajra*, Six Dharmas).',
      },
    },
  },
  {
    id: 'vt-q167',
    number: 167,
    tier: 'Intermediate',
    subfield: 'subtle-body-six-dharmas',
    topic: 'Three Bardos in Six Dharmas of Nāropa',
    sourceAnchor: 'Six Dharmas of Nāropa; Tibetan Bardo Teachings',
    stem: 'In Tibetan *Bardo* (*antarābhava*, intermediate state) teachings integrated with Nāropa’s Six Dharmas, what three post-mortem/existential transitions follow the moment of dying?',
    options: [
      'Heaven, Purgatory, and Eternal Hell',
      'The *Bardo* of the Moment of Death (*’chi kha’i bar do* / Clear Light), the *Bardo* of Reality/Luminous Visions (*chos nyid bar do*), and the *Bardo* of Becoming/Rebirth-seeking (*srid pa’i bar do*)',
      'Kriyā, Caryā, and Yoga',
      'Childhood, Adulthood, and Old Age only',
    ],
    correctIndex: 1,
    correctExplanation:
      'Alongside the *bardos* of life, dream, and meditation, death initiates three sequential opportunities for awakening: (1) *’chi kha’i bar do* (dawning of Clear Light at Stage 8), (2) *chos nyid bar do* (luminous peaceful/wrathful sound-and-light appearances of *dharmatā*), and (3) *srid pa’i bar do* (karmic mental body seeking rebirth, where *’pho ba* or closing womb-doors applies).',
    teachingTakeaway:
      'Death Clear Light (*’chi kha*) → Luminous Visions (*chos nyid*) → Rebirth-seeking (*srid pa*) = three post-mortem *bardo* liberation gates.',
    distractorAnalysis: {
      0: {
        trapName: 'Abrahamic Eschatology Projection',
        whyTempting: 'Familiar afterlife triad.',
        refutation: 'Buddhism rejects eternal heaven/hell and maps *bardo* as an impermanent transitional continuum.',
      },
      2: {
        trapName: 'Tantra-Class Swap',
        whyTempting: 'Random three-item Buddhist list.',
        refutation: '*Kriyā–Yoga* classify tantric texts, not *bardo* states.',
      },
      3: {
        trapName: 'Living-Only Lifespan Trap',
        whyTempting: 'The *skye gnas bar do* ("bardo of this life") covers waking life.',
        refutation: 'The question asks specifically for the three transitions *following the moment of dying*.',
      },
    },
  },
  {
    id: 'vt-q168',
    number: 168,
    tier: 'Intermediate',
    subfield: 'mahasiddha-sahajayana',
    topic: 'Tilopa’s Six Words of Advice Exact Sense',
    sourceAnchor: 'Tilopa, Ṣaḍupadeśa / Six Words of Advice (*Gnad kyi gdam ngag drug*)',
    stem: 'What do Tilopa’s celebrated "Six Words of Advice"—*do not recall (past), do not anticipate (future), do not think/deliberate (present), do not meditate (fabricate), do not analyze, leave mind in its natural state*—actually instruct?',
    options: [
      'A clinical command to induce amnesia and forget your name',
      'Dropping conceptual grasping across the three times and ceasing contrived mental manipulation so the unfabricated *sahaja* clarity of present awareness stands revealed',
      'Giving up ethical compassion and sleeping all day',
      'Replacing *Mahāmudrā* with *Vaibhāṣika* scholastic memorization',
    ],
    correctIndex: 1,
    correctExplanation:
      'Often summarized in English as "Don’t recall, don’t imagine, don’t think, don’t examine, don’t control, rest!" Tilopa’s Six Words dismantle temporal projection (past/future) and artificial conceptual control (*bcos ma*), exposing natural self-luminous awareness (*rang babs*).',
    teachingTakeaway:
      'Tilopa’s Six Words cut *past*, *future*, and *artificial fabrication*—not ethical mindfulness or clarity.',
    distractorAnalysis: {
      0: {
        trapName: 'Pathological Amnesia Reading',
        whyTempting: 'Takes "do not recall" (*mi mno*) literally as memory erasure.',
        refutation: 'It stops *nostalgic/regretful clinging* to past thoughts during meditation, leaving memory intact conventionally.',
      },
      2: {
        trapName: 'Laziness Distortion',
        whyTempting: '"Rest / don’t meditate" sounds like taking a nap.',
        refutation: 'Tilopa insists awareness must remain vividly awake and un-distracted (*ma yengs*), never slumped into sleep.',
      },
      3: {
        trapName: 'Scholastic Reversal',
        whyTempting: 'Random opposite.',
        refutation: 'The Six Words directly point *beyond* conceptual analysis.',
      },
    },
  },
  {
    id: 'vt-q169',
    number: 169,
    tier: 'Intermediate',
    subfield: 'mahasiddha-sahajayana',
    topic: 'Lūipa’s Five-Branched Tree Song (Caryā #1)',
    sourceAnchor: 'Caryāgītikoṣa #1 (Lūipa); Munidatta’s Sanskrit Commentary',
    stem: 'In the opening song of the *Caryāgītikoṣa* (#1), the *Mahāsiddha* Lūipa sings: "The body is a tree with five branches (*kāā tarubara pañca biḍāla*); into the restless mind, Time (*kāla*) enters." What do the "five branches" symbolize?',
    options: [
      'Five species of mango trees in Bengal',
      'The Five Aggregates (*pañcaskandha*) or five sensory gates—requiring the yogin to ask the *satguru* how to stabilize the restless mind so time-bound karmic *vikalpa* stops',
      'The five Vedas of Brahmanism',
      'Five monastic punishments for breaking silence',
    ],
    correctIndex: 1,
    correctExplanation:
      'Lūipa’s celebrated opening *Caryā* introduces *Sahajayāna*’s central diagnosis: embodied existence ("this tree of five branches" = the five *skandhas* / senses) constantly suffers under fleeting time (*kāla*) until a realized guru’s instruction (*upadeśa*) reveals timeless *mahāsukha*.',
    teachingTakeaway:
      'Lūipa’s *Caryā* #1 proves *Sahajayāna* songs start straight from classic Buddhist *dukkha/skandha/impermanence* diagnosis before pointing to *sahaja*.',
    distractorAnalysis: {
      0: {
        trapName: 'Botanical Literalism',
        whyTempting: 'Uses vivid tree imagery.',
        refutation: '*Kāā* literally means "body (*kāya*)"; five branches gloss the 5 *skandhas*/senses.',
      },
      2: {
        trapName: 'Vedic Count Error',
        whyTempting: 'There are four Vedas anyway.',
        refutation: 'Lūipa sings Buddhist *skandha* diagnosis, unrelated to Vedas.',
      },
      3: {
        trapName: 'Vinaya Invention',
        whyTempting: 'Random monastic foil.',
        refutation: 'Five branches = 5 aggregates/senses, never punishments.',
      },
    },
  },
  {
    id: 'vt-q170',
    number: 170,
    tier: 'Intermediate',
    subfield: 'sandhabhasa-hermeneutics-ethics',
    topic: 'Pre-Initiation Guru Vetting Criteria',
    sourceAnchor: 'Gurupañcāśikā; Bodhipathapradīpa; Sngags rim chen mo',
    stem: 'Before entering *Anuttarayoga* *samaya* bonds with a tantric master (*vajrācārya*), what responsibility do classical Indian and Tibetan manuals place squarely on the *prospective disciple*?',
    options: [
      'Accepting the very first charismatic teacher encountered within five minutes',
      'Thoroughly examining (*brtag pa*) the teacher’s ethical restraint (*śīla*), *bodhicitta* compassion, lineage mastery, and freedom from greed or hypocrisy—sometimes for years—before taking empowerment',
      'Testing whether the teacher can perform violent black magic against enemies',
      'Checking only the teacher’s aristocratic family wealth',
    ],
    correctIndex: 1,
    correctExplanation:
      'Contrary to caricatures of blind cultic submission, *Gurupañcāśikā*, *Bodhipathapradīpa*, and *Vimalaprabhā* insist that *brtag pa* (critical mutual examination of guru and disciple *prior* to initiation) is mandatory, warning that taking *abhiṣeka* from an unqualified or predatory teacher harms both parties.',
    teachingTakeaway:
      'Rigorous critical scrutiny *before* *abhiṣeka* (*brtag pa*) is a canonical Vajrayāna duty, not disloyalty.',
    distractorAnalysis: {
      0: {
        trapName: 'Impulsive Devotion Trap',
        whyTempting: 'Hagiographies sometimes depict instant recognition.',
        refutation: 'Standard *śāstras* explicitly warn against hasty initiation without multi-year vetting.',
      },
      2: {
        trapName: 'Miracle-Mongering Test',
        whyTempting: 'Siddha legends feature supernatural feats.',
        refutation: 'Canonical vetting criteria prioritize *śīla*, *karuṇā*, and *prajñā*, warning against chasing flashy *siddhis*.',
      },
      3: {
        trapName: 'Class-Status Bias',
        whyTempting: 'Inverts *Mahāsiddha* values.',
        refutation: 'Spiritual qualification rests on Dharma realization and ethics, never family wealth or caste.',
      },
    },
  },
  {
    id: 'vt-q171',
    number: 171,
    tier: 'Intermediate',
    subfield: 'sandhabhasa-hermeneutics-ethics',
    topic: 'Pañcāmṛta & Pañcamāṃsa Inner Codes',
    sourceAnchor: 'Hevajra Tantra II.iii; Guhyasamāja; Pradīpoddyotana',
    stem: 'When *Anuttarayoga* *ṣaṭkoṭi* commentaries decode the "Five Nectars" (*pañcāmṛta*) and "Five Fleshes" (*pañcamāṃsa*) at the inner *garbha* / *samasta* levels, what do these fivefold sets symbolize?',
    options: [
      'Five forbidden spices imported from Southeast Asia',
      'The purified Five Aggregates (*pañcaskandha*), Five Elements (*pañcamahābhūta*), Five Winds (*pañcavāyu*), and Five Buddha-Wisdoms—signifying the non-dual equality (*samarasa*) of all bodily constituents',
      'Five types of animal sacrifice required for *Kriyā* ordination',
      'Five secular taxes owed to Pāla monarchs',
    ],
    correctIndex: 1,
    correctExplanation:
      'On the outer ritual plane (*gaṇacakra*), *pañcāmṛta* and *pañcamāṃsa* challenged Brahmanical purity/pollution disgust (later enacted symbolically with consecrated dough/nectar in Tibet). On the inner *garbha*/*kolika* planes, the pentads symbolize transforming the 5 *skandhas*, 5 elements, and 5 *vāyus* into the 5 Buddha-Wisdoms.',
    teachingTakeaway:
      'Every taboo pentad (*5 fleshes / 5 nectars*) maps systematically onto the 5 *skandhas*, 5 elements, 5 winds, and 5 Buddha-Wisdoms.',
    distractorAnalysis: {
      0: {
        trapName: 'Culinary Invention',
        whyTempting: 'Random literal foil.',
        refutation: 'The literal list names human/animal fluids and meats specifically for their extreme *varṇa*-impurity shock value.',
      },
      2: {
        trapName: 'Blood-Sacrifice Confusion',
        whyTempting: 'Mentions "flesh" (*māṃsa*).',
        refutation: 'Buddhist Tantra strictly forbids slaughtering animals (*ahiṃsā*); the inner code signifies the 5 *skandhas* and elements.',
      },
      3: {
        trapName: 'Fiscal Misreading',
        whyTempting: 'Random historical foil.',
        refutation: 'Purely yogic-hermeneutical categories.',
      },
    },
  },
  {
    id: 'vt-q172',
    number: 172,
    tier: 'Advanced',
    subfield: 'paramita-to-mantranaya',
    topic: 'Kūkai’s Benkenmitsu nikyōron (Exoteric vs. Esoteric)',
    sourceAnchor: 'Kūkai, Benkenmitsu nikyōron (Differentiating Exoteric and Esoteric Teachings)',
    stem: 'How does Japanese *Shingon* founder **Kūkai** (774–835 CE), inheriting Indian *Vairocanābhisaṃbodhi* and *STTS* via Tang *Zhenyan*, philosophically distinguish *Esoteric* (*Mikkyō*) from *Exoteric* (*Kengyō*) Mahāyāna?',
    options: [
      'Exoteric teachings claim the *Dharmakāya* is completely silent and ineffable, whereas Esoteric *Mikkyō* reveals that the *Dharmakāya* itself (Mahāvairocana) actively preaches reality’s truth through all forms, sounds, and *mantras* (*Hosshin seppō*)',
      'Exoteric teachings accept *śūnyatā*, while Esoteric *Mikkyō* rejects emptiness in favor of *Śiva*',
      'Kūkai argued *STTS* belongs to *Śrāvakayāna*',
      'Kūkai rejected *Vairocanābhisaṃbodhi* completely',
    ],
    correctIndex: 0,
    correctExplanation:
      'Drawing directly on Indian *Vairocanābhisaṃbodhi* and *STTS*, Kūkai’s *Benkenmitsu nikyōron* argues that exoteric Sūtra schools treat *Dharmakāya* as transcendent and wordless (preaching only via provisional *Nirmāṇakāya*), whereas *Mikkyō* unveils *Hosshin seppō*—the *Dharmakāya* itself speaking in the *Three Mysteries* (*body, speech, mind*) here and now.',
    teachingTakeaway:
      'Kūkai’s *Hosshin seppō* ("Dharmakāya preaches directly") extends Indian *Vairocanābhisaṃbodhi* into East Asia’s deepest philosophy of tantric language.',
    distractorAnalysis: {
      1: {
        trapName: 'Śaiva Misattribution',
        whyTempting: 'Random non-Buddhist comparison.',
        refutation: 'Kūkai grounds *Mikkyō* squarely in Mahāyāna *śūnyatā* and *Six Great Elements* interdependence.',
      },
      2: {
        trapName: 'Vehicle Downgrade',
        whyTempting: 'Random reversal.',
        refutation: 'Kūkai places *Shingon* (*STTS* + *Vairocanābhisaṃbodhi*) at Stage 10, the summit of his *Ten Stages of Mind*.',
      },
      3: {
        trapName: 'Textual Rejection Myth',
        whyTempting: 'Contradicts *Shingon*’s core.',
        refutation: '*Vairocanābhisaṃbodhi* (*Garbhadhātu*) is one of *Shingon*’s two foundational scriptures.',
      },
    },
  },
  {
    id: 'vt-q173',
    number: 173,
    tier: 'Advanced',
    subfield: 'paramita-to-mantranaya',
    topic: 'Bodhicitta-Cause & Akaniṣṭha Shift in STTS',
    sourceAnchor: 'Sarvatathāgatatattvasaṃgraha Ch. 1; Ānandagarbha',
    stem: 'In the opening dramatic scene of the *Sarvatathāgatatattvasaṃgraha* (*STTS*), why do all the Tathāgatas interrupt Sarvārthasiddha’s six years of austere meditation by the Nairañjanā river?',
    options: [
      'To scold him for being a householder',
      'To explain that austere asceticism without realizing the *tattva* (truth) of one’s own *bodhicitta* cannot yield supreme Buddhahood—initiating him instead into the Five *Abhisaṃbodhis* inside Akaniṣṭha',
      'To teach him *Cārvāka* materialism',
      'To instruct him to abandon *karuṇā* and seek *Śrāvaka* extinction',
    ],
    correctIndex: 1,
    correctExplanation:
      '*STTS* Ch. 1 brilliantly stages the shift from Sūtra to Yoga Tantra: Sarvārthasiddha’s solitary asceticism is shown to be insufficient for full Buddhahood until the Tathāgatas confer the Five *Abhisaṃbodhis*—revealing *bodhicitta* as a full moon and *vajra* inside his own heart.',
    teachingTakeaway:
      '*STTS* re-narrates Bodhgayā as an inner *vajra-bodhicitta* empowerment—turning historical biography into universal contemplative method.',
    distractorAnalysis: {
      0: {
        trapName: 'Biographical Error',
        whyTempting: 'Random foil.',
        refutation: 'Sarvārthasiddha had already renounced palace life and practiced six years of *duṣkaracaryā*.',
      },
      2: {
        trapName: 'Materialist Invention',
        whyTempting: 'Contrasts with austerity.',
        refutation: 'The Tathāgatas teach pure *bodhicitta* contemplation, never materialism.',
      },
      3: {
        trapName: 'Hīnayāna Reversal',
        whyTempting: 'Random error.',
        refutation: 'The entire *Vajradhātu* initiation establishes universal Mahāyāna Buddhahood.',
      },
    },
  },
  {
    id: 'vt-q174',
    number: 174,
    tier: 'Advanced',
    subfield: 'tantra-taxonomies',
    topic: 'Buddha-Family & Five-Element Consort Mapping in Guhyasamāja',
    sourceAnchor: 'Guhyasamāja Tantra Ch. 1 & 17; Caryāmelāpakapradīpa',
    stem: 'In the *Guhyasamāja* *maṇḍala*, while the five male Tathāgatas consecrate the Five Aggregates (*skandhas*), what fundamental psycho-cosmic components do their five female consorts (*Locanā, Māmakī, Pāṇḍarā, Tārā, Vajradhātīśvarī*) embody?',
    options: [
      'The five external Hindu castes',
      'The Five Elements (*dhātu*: earth, water, fire, wind, space)—demonstrating that outer physical materiality and inner embodiment alike are purified wisdom-qualities',
      'Five minor obstacles to be banished from the *maṇḍala*',
      'Five stages of *Kriyā* bathing',
    ],
    correctIndex: 1,
    correctExplanation:
      '*Guhyasamāja* pairs the 5 *skandhas* (5 male Tathāgatas) with the 5 elements (5 female Buddhas: *Locanā* = earth, *Māmakī* = water, *Pāṇḍarā* = fire, *Tārā* = wind, *Vajradhātīśvarī* = space), establishing that matter (*bhūta*) and consciousness (*skandha*) alike are non-dual awakened nature.',
    teachingTakeaway:
      'Male Tathāgatas = purified 5 *skandhas*; Female Buddhas = purified 5 elements (*earth, water, fire, wind, space*).',
    distractorAnalysis: {
      0: {
        trapName: 'Caste Projection',
        whyTempting: 'Random fivefold foil.',
        refutation: 'Vajrayāna *maṇḍalas* reject caste hierarchies entirely.',
      },
      2: {
        trapName: 'Gendered Demotion Error',
        whyTempting: 'Misunderstands female consorts as secondary.',
        refutation: 'The five female Buddhas are full awakened *prajñā* embodiments at the core of the *maṇḍala*.',
      },
      3: {
        trapName: 'Outer Ritual Misplacement',
        whyTempting: 'Water/earth appear in *Kriyā* cleansing.',
        refutation: 'In *Guhyasamāja*, the five elements represent the purified physical basis of *Anuttarayoga* embodiment.',
      },
    },
  },
  {
    id: 'vt-q175',
    number: 175,
    tier: 'Advanced',
    subfield: 'tantra-taxonomies',
    topic: 'Susiddhikara & Subāhuparipṛcchā in Kriyā Ethics',
    sourceAnchor: 'Susiddhikara Tantra; Subāhuparipṛcchā Tantra',
    stem: 'What distinctive philosophical and ethical posture characterizes early *Kriyā* Tantras such as the *Susiddhikara* and *Subāhuparipṛcchā*?',
    options: [
      'Unrestrained charnel-ground transgression and *pañcamāṃsa* feasts',
      'Strict integration of *bodhicitta*, careful ritual purity (*śauca*), non-harm (*ahiṃsā*), and auspicious astrological timing to cultivate worldly and supramundane *siddhis* safely alongside *paramārtha-dhyāna* emptiness',
      'Total rejection of *mantras* and *mudrās* as superstitious',
      'Exclusive focus on *caṇḍālī* inner heat',
    ],
    correctIndex: 1,
    correctExplanation:
      'Representing the early *Kriyā* stratum (7th c.), *Subāhuparipṛcchā* and *Susiddhikara* insist on immaculate *bodhicitta* motivation, strict dietary/ritual purity, and meticulous *mantra* discipline while crowning ritual with emptiness contemplation (*paramārtha-dhyāna*).',
    teachingTakeaway:
      'Early *Kriyā* Tantras (*Susiddhikara, Subāhuparipṛcchā*) are fiercely purity-conscious and *bodhicitta*-driven—the antithesis of *Anuttarayoga* antinomianism.',
    distractorAnalysis: {
      0: {
        trapName: 'Anuttarayoga Retrojection',
        whyTempting: 'Projects *Yoginī* Tantra traits onto all Tantras.',
        refutation: '*Kriyā* Tantra strictly *avoids* impure meats, alcohol, and charnel transgression.',
      },
      2: {
        trapName: 'Anti-Ritual Error',
        whyTempting: 'Confuses *Kriyā* with *Sahajayāna*.',
        refutation: '*Kriyā* literally means "Action/Ritual" Tantra, centered on *mantra* and *mudrā*.',
      },
      3: {
        trapName: 'Mother-Tantra Swap',
        whyTempting: 'Mixes subtle-body heat into *Kriyā*.',
        refutation: '*Caṇḍālī* belongs to *Anuttarayoga* Completion Stage, not *Kriyā*.',
      },
    },
  },
  {
    id: 'vt-q176',
    number: 176,
    tier: 'Advanced',
    subfield: 'bliss-emptiness-yuganaddha',
    topic: 'Dombiheruka’s Sahajasiddhi on Non-Dual Yuganaddha',
    sourceAnchor: 'Dombiheruka, Sahajasiddhi',
    stem: 'In Dombiheruka’s early *Anuttarayoga* treatise *Sahajasiddhi* ("Accomplishment of the Co-Emergent"), how does he characterize the relationship between *upāya* (blissful method) and *prajñā* (emptiness)?',
    options: [
      'As mutually hostile opposites where cultivating bliss destroys emptiness',
      'As an indivisible co-emergent unity (*yuganaddha* / *sahaja*): method without wisdom traps one in *saṃsāra*, while wisdom without blissful method stagnates in dry quietism',
      'As two separate Hindu deities residing on Mount Kailāśa',
      'As optional decorations unnecessary after receiving Vase empowerment',
    ],
    correctIndex: 1,
    correctExplanation:
      'Part of the *Seven Siddhi Texts*, Dombiheruka’s *Sahajasiddhi* argues systematically that neither emptiness-wisdom alone (which risks stagnant quietism) nor blissful energy alone (which risks *saṃsāric* attachment) suffices; their indivisible *sahaja* union yields spontaneous Buddhahood.',
    teachingTakeaway:
      'Dombiheruka’s *Sahajasiddhi*: *Prajñā* without *Upāya* = dry quietism; *Upāya* without *Prajñā* = *saṃsāra*; their union = *Sahaja*.',
    distractorAnalysis: {
      0: {
        trapName: 'Ascetic Dichotomy Trap',
        whyTempting: 'Early renunciation pits pleasure against wisdom.',
        refutation: '*Sahajasiddhi* specifically overcomes the pleasure-vs.-wisdom binary.',
      },
      2: {
        trapName: 'Śaiva Mythologization',
        whyTempting: 'Echoes *Śiva–Pārvatī* on Kailāśa.',
        refutation: '*Sahajasiddhi* is a Buddhist non-dual *Hevajra*-lineage work.',
      },
      3: {
        trapName: 'Vase-Only Reduction',
        whyTempting: 'Downplays Completion Stage.',
        refutation: '*Sahaja* union is the very heart of *Anuttarayoga* Completion realization.',
      },
    },
  },
  {
    id: 'vt-q177',
    number: 177,
    tier: 'Advanced',
    subfield: 'bliss-emptiness-yuganaddha',
    topic: 'Why Mahāsukha Needs Subtle Mind (Sūkṣmacitta) Rather Than Coarse Sense Consciousness',
    sourceAnchor: 'Sngags rim chen mo; Pañcakrama; Tibetan Gelug/Sakya Epistemology',
    stem: 'Why do *Anuttarayoga* epistemologists insist that the bliss realized in Completion Stage (*mahāsukha*) is qualitatively superior to ordinary joy felt during Sūtra *śamatha* or *prajñā* reflection?',
    options: [
      'Because ordinary Sūtra joy uses gross sense/conceptual consciousnesses (*sthūlacitta*), whereas central-channel *bindu*-melting manifests the subtlest, non-conceptual Clear Light consciousness (*sūkṣmacitta*)—rendering its cognition of *śūnyatā* incomparably sharper at uprooting innate ignorance',
      'Because ordinary Sūtra joy is *akusala* evil karma',
      'Because *mahāsukha* occurs only in *Kāmadhātu* sensory organs without mind',
      'Because Sūtra joy denies dependent origination',
    ],
    correctIndex: 0,
    correctExplanation:
      'In *Anuttarayoga* theory, the power of wisdom depends not only on *what* it knows (*śūnyatā*), but on the *subtlety and unity* of the mind knowing it. Coarse conceptual minds leave deep *vāsanās* untouched; melting drops in *avadhūtī* unleashes an ultra-subtle blissful mind that cuts obscurations cleanly.',
    teachingTakeaway:
      'Subtle blissful Clear Light mind (*sūkṣmacitta*) cuts innate ignorance far deeper than coarse conceptual reasoning alone.',
    distractorAnalysis: {
      1: {
        trapName: 'Sūtra-Slander Error',
        whyTempting: 'Assumes Sūtra joy is defiled.',
        refutation: 'Sūtra *pīti*/*sukha* in *jhāna* is genuinely wholesome, only coarser than central-channel Clear Light.',
      },
      2: {
        trapName: 'Sensory Organ Reduction',
        whyTempting: 'Confuses *kāmasukha* with *mahāsukha*.',
        refutation: '*Mahāsukha* is mental/non-conceptual gnosis (*manovijñāna/sūkṣmacitta* transformed), not raw tactile sense-organ pleasure.',
      },
      3: {
        trapName: 'Doctrinal Distortion',
        whyTempting: 'Random false contrast.',
        refutation: 'Sūtra Mahāyāna and Vajrayāna share dependent origination completely.',
      },
    },
  },
  {
    id: 'vt-q178',
    number: 178,
    tier: 'Advanced',
    subfield: 'utpatti-sampanna-krama',
    topic: 'Role of Nāda Dissolution in Bīja & Vajrajāpa',
    sourceAnchor: 'Pañcakrama Ch. 1; Guhyasamāja; Subtle Mantra Yoga',
    stem: 'In advanced subtle-mantra and *Vajrajāpa* contemplation, what does the rising flame-like hook (**nāda**) atop a seed-syllable (*bīja* such as *hūṃ*) symbolize as it dissolves upward into space?',
    options: [
      'A purely decorative Sanskrit calligraphy flourish with zero contemplative use',
      'The progressive refinement of audible mantra-sound into subtle vibration (*bindu*), ultra-subtle *nāda* resonance, and finally non-conceptual *śūnyatā* / Clear Light silence',
      'A literal physical flame used to light *homa* firewood',
      'The eternal sound of Vedic *Śabda-Brahman*',
    ],
    correctIndex: 1,
    correctExplanation:
      'Dissolving a visualized *hūṃ* from bottom to top (*u → ha → anusvāra/bindu → nāda*) progressively strips away coarse form and sound until even the hair-thin *nāda* tip vanishes into Clear Light emptiness—providing a concise meditative map from language into *nirvikalpa* stillness.',
    teachingTakeaway:
      'Bottom-up dissolution of *Hūṃ* into *Bindu* and *Nāda* turns Sanskrit calligraphy into an ascending staircase into emptiness.',
    distractorAnalysis: {
      0: {
        trapName: 'Ornamental Reduction',
        whyTempting: 'Mistakes *candrabindu*/*nāda* for mere calligraphy.',
        refutation: 'Tantric manuals give precise step-by-step dissolution instructions for each curve of *hūṃ* up through *nāda*.',
      },
      2: {
        trapName: 'External Fire Mix-Up',
        whyTempting: '*Nāda* often curls like a flame.',
        refutation: 'It is a subtle visualized resonance inside the heart/sky, not kindling.',
      },
      3: {
        trapName: 'Brahmanical Sound Eternalism',
        whyTempting: 'Upaniṣadic *nāda-brahman* uses similar *nāda* imagery.',
        refutation: 'In Buddhist Tantra, *nāda* *dissolves into śūnyatā*, negating any eternal *Śabda-Brahman*.',
      },
    },
  },
  {
    id: 'vt-q179',
    number: 179,
    tier: 'Advanced',
    subfield: 'utpatti-sampanna-krama',
    topic: 'Distinguishing Anusmṛti and Samādhi in Kālacakra Ṣaḍaṅgayoga',
    sourceAnchor: 'Kālacakra Tantra Ch. 4–5; Anupamarakṣita; Sekoddeśaṭīkā',
    stem: 'In the final two limbs of *Kālacakra*’s *Ṣaḍaṅgayoga*—**Anusmṛti** (Recollection, Limb 5) and **Samādhi** (Absorption, Limb 6)—what culmination occurs?',
    options: [
      'The yogin forgets all *bodhicitta* and returns to *Kriyā* water purification',
      'After *prāṇāyāma* and *dhāraṇā* lock winds into *avadhūtī*, *Anusmṛti* ignites blazing *caṇḍālī* light pervading the body with *śūnyatābimba*, and *Samādhi* stabilizes all 21,600 unchanging drops (*akṣara-mahāsukha*) into complete Buddhahood',
      'The yogin recites Pāli *suttas* from memory for six hours',
      '*Anusmṛti* destroys *śūnyatābimba* leaving bare stone',
    ],
    correctIndex: 1,
    correctExplanation:
      'Whereas Limbs 1–2 (*pratyāhāra, dhyāna*) manifest *śūnyatābimba* and Limbs 3–4 (*prāṇāyāma, dhāraṇā*) gather and hold *prāṇa* in *avadhūtī*, Limb 5 (*anusmṛti*) blazes non-conceptual gnosis across the subtle *nāḍīs* and Limb 6 (*samādhi*) fuses *akṣara-mahāsukha* with *śūnyatābimba* permanently.',
    teachingTakeaway:
      '*Ṣaḍaṅgayoga* climax: *Prāṇāyāma/Dhāraṇā* lock winds → *Anusmṛti* ignites bliss-light → *Samādhi* stabilizes *akṣara* Buddhahood.',
    distractorAnalysis: {
      0: {
        trapName: 'Regression Error',
        whyTempting: 'Random foil.',
        refutation: 'Limbs 5 and 6 represent the supreme culmination of *Kālacakra* Buddhahood.',
      },
      2: {
        trapName: 'Early-Sutta Verbal Recall Trap',
        whyTempting: '*Anusmṛti* (*anussati*) in early Buddhism means recollection of Buddha/Dhamma.',
        refutation: '*Kālacakra* radically re-engineers *anusmṛti* as blazing non-conceptual completion gnosis inside *avadhūtī*.',
      },
      3: {
        trapName: 'Nihilistic Erasure',
        whyTempting: 'Random opposite.',
        refutation: '*Anusmṛti* and *Samādhi* unite *śūnyatābimba* and *akṣara-mahāsukha* irreversibly.',
      },
    },
  },
  {
    id: 'vt-q180',
    number: 180,
    tier: 'Advanced',
    subfield: 'subtle-body-six-dharmas',
    topic: 'Benson’s Harvard Gtum mo Studies vs. Tantric Soteriology',
    sourceAnchor: 'Herbert Benson et al. (1982 Nature; 2013 PLOS ONE) vs. Six Dharmas Texts',
    stem: 'When contemporary physiologists (e.g., Herbert Benson’s studies of Tibetan monks raising peripheral skin temperature and drying cold wet sheets via *gtum mo*) document measurable thermogenesis, what critical philosophical caveat do Buddhist scholars add?',
    options: [
      'That drying wet sheets proves Tibetan monks do not need *bodhicitta* or *śūnyatā*',
      'That physical heat is merely an outer *secondary sign* (*rtags*) of *prāṇa* entry—whereas *gtum mo*’s soteriological purpose in Nāropa’s Six Dharmas is melting *bodhicitta* to realize non-dual bliss–emptiness and Clear Light',
      'That Benson’s studies proved *avadhūtī* is a physical copper wire',
      'That *gtum mo* is identical to ordinary shivering in cold weather',
    ],
    correctIndex: 1,
    correctExplanation:
      'Empirical studies confirm remarkable voluntary autonomic and thermogenic control in *gtum mo* practitioners (vase-breathing + inner-fire visualization). Yet traditional masters insist heat alone is not liberation: without *śūnyatā* and *bodhicitta*, thermogenesis is merely a physical skill rather than *mahāsukha–prabhāsvara*.',
    teachingTakeaway:
      'Thermogenesis is a real physiological *byproduct* of *gtum mo*; non-dual *bliss–emptiness* is its actual goal.',
    distractorAnalysis: {
      0: {
        trapName: 'Secular-Performance Reduction',
        whyTempting: 'Media stories treat sheet-drying as the goal of *gtum mo*.',
        refutation: 'Classical Six Dharmas manuals regard heat tests as mere side-checks, never the end.',
      },
      2: {
        trapName: 'Materialist Misreading',
        whyTempting: 'Random absurdity.',
        refutation: 'Physiology measured skin/core temperature and EEG shifts, not metallic channels.',
      },
      3: {
        trapName: 'Shivering Equivalence Error',
        whyTempting: 'Shivering also produces heat.',
        refutation: 'Research showed practitioners elevated peripheral finger/toe temperature deliberately via *vasodilation* and visualization without shivering.',
      },
    },
  },
  {
    id: 'vt-q181',
    number: 181,
    tier: 'Advanced',
    subfield: 'subtle-body-six-dharmas',
    topic: 'Prāṇa–Apāna Convergence at Navel Nirmāṇacakra',
    sourceAnchor: 'Six Dharmas of Nāropa; Vase-Breathing (*Kumbhaka* / *Bum pa can*)',
    stem: 'In the *Six Dharmas* vase-breathing (*bum pa can* / *kumbhaka*) technique for igniting *caṇḍālī*, how are the upper life-sustaining wind (*prāṇa*) and lower downward-voiding wind (*apāna*) manipulated?',
    options: [
      'Both are expelled forcefully out the mouth to empty the lungs permanently',
      'Upper *prāṇa* is gently pressed downward while lower *apāna* is gently drawn upward so both meet and compress at the navel *nirmāṇacakra* (four finger-breadths below the navel), igniting *caṇḍālī* upward into *avadhūtī*',
      'Upper *prāṇa* is sent into the left ear and *apāna* into the right foot',
      'Both winds are ignored in favor of eating spicy chili peppers',
    ],
    correctIndex: 1,
    correctExplanation:
      'Shaped like a rounded pot (*bum pa can* = "vase"), subtle vase-breathing brings downward-drawn *prāṇa* and upward-drawn *apāna* into gentle union at the navel center, awakening the *samāna* fire / *caṇḍālī* flame so winds pierce the central channel.',
    teachingTakeaway:
      'Upper wind down + lower wind up → meeting at the navel "vase" (*bum pa can*) ignites *caṇḍālī* into *avadhūtī*.',
    distractorAnalysis: {
      0: {
        trapName: 'Empty-Lung Confusion',
        whyTempting: 'External *recaka* exhalation precedes some yogas.',
        refutation: 'Vase-breathing specifically *retains and converges* upper and lower winds at the navel.',
      },
      2: {
        trapName: 'Lateral Dispersion Error',
        whyTempting: 'Random direction swap.',
        refutation: 'The goal is *central* convergence at the navel axis, not lateral scattering.',
      },
      3: {
        trapName: 'Dietary Reduction',
        whyTempting: 'Spices produce bodily warmth.',
        refutation: '*Gtum mo* heat is generated by subtle wind–mind convergence, not capsaicin.',
      },
    },
  },
  {
    id: 'vt-q182',
    number: 182,
    tier: 'Advanced',
    subfield: 'mahasiddha-sahajayana',
    topic: 'Dkar po chig thub ("White Panacea") Controversy',
    sourceAnchor: 'Sakya Paṇḍita, Sdom gsum rab dbye; Zhang Rinpoche / Gampopa Debates',
    stem: 'In 13th-century Tibetan polemics, what doctrine did Sakya Paṇḍita sharply attack under the label **dkar po chig thub** ("Self-Sufficient White Panacea")?',
    options: [
      'A medical herbal pill imported from Kashmir',
      'The claim attributed to certain *Mahāmudrā* teachers (such as Lama Zhang and *Sūtra-Mahāmudrā* partisans) that a single direct non-conceptual recognition of mind’s nature suffices *all by itself* for Buddhahood—allegedly bypassing *abhiṣeka*, gradual merit, and analytical *vipaśyanā*',
      'The practice of drawing white *maṇḍala* sand lines',
      'Atiśa’s *Bodhipathapradīpa* insistence on *Prātimokṣa* vows',
    ],
    correctIndex: 1,
    correctExplanation:
      'In *Sdom gsum rab dbye*, Sakya Paṇḍita mocked the "White Panacea" (*dkar po chig thub*—one medicine curing every disease) as reviving Heshang Moheyan’s Samye quietism, arguing that authentic *Mahāmudrā* requires full Mahāyāna preparations plus Tantric *abhiṣeka*. Later Kagyü thinkers replied that *Mahāmudrā* realization *presupposes* merit and *śūnyatā* rather than scorning ethics.',
    teachingTakeaway:
      '*Dkar po chig thub* ("White Panacea") = Sakya Paṇḍita’s polemical target against claiming bare mind-recognition replaces all gradual paths and *abhiṣeka*.',
    distractorAnalysis: {
      0: {
        trapName: 'Medical Literalism',
        whyTempting: '*Dkar po chig thub* literally refers to a famous medicinal root/panacea.',
        refutation: 'Sakya Paṇḍita used the medical term sarcastically as a philosophical label.',
      },
      2: {
        trapName: 'Artistic Misreading',
        whyTempting: 'White chalk is used to snap *maṇḍala* lines.',
        refutation: 'It denotes a contemplative soteriology, not *maṇḍala* drafting.',
      },
      3: {
        trapName: 'Gradualist Inversion',
        whyTempting: 'Atiśa also shaped Kagyü via Gampopa.',
        refutation: 'Atiśa championed gradual *lamrim* ethics—the exact opposite of a single-pill shortcut.',
      },
    },
  },
  {
    id: 'vt-q183',
    number: 183,
    tier: 'Advanced',
    subfield: 'mahasiddha-sahajayana',
    topic: 'Milarepa’s Songs (Mgur ’bum): Tummo & Mahāmudrā Unity',
    sourceAnchor: 'Milarepa, Mgur ’bum (Hundred Thousand Songs); Tsangnyön Heruka',
    stem: 'How does the life and poetry of **Milarepa** (1052–1135 CE) exemplify the Tibetan integration of Indian *Anuttarayoga* subtle-body yogas with *Sahajayāna* *dohā* spontaneity?',
    options: [
      'Milarepa abandoned *gtum mo* to become a settled scholastic abbot at Vikramaśīla',
      'Inheriting both Nāropa’s *gtum mo* / *māyādeha* and Maitrīpa’s *Mahāmudrā* via Marpa, Milarepa composed vernacular Tibetan *mgur* realization songs—echoing Indian *dohās*—while uniting austere cave *gtum mo* mastery with effortless *sahaja* compassion',
      'Milarepa rejected Marpa and founded a Vedic fire-temple',
      'Milarepa taught only *Kriyā* water rituals',
    ],
    correctIndex: 1,
    correctExplanation:
      'Marpa transmitted both streams to Milarepa, who lived in cotton-clad mountain caves mastering *gtum mo* inner heat and *Mahāmudrā* while singing spontaneous *mgur* songs (*rdzogs pa’i mgur*, direct descendants of Apabhraṃśa *dohās* and *caryāgīti*) to laypeople, demons, and scholars alike.',
    teachingTakeaway:
      'Milarepa’s *mgur* songs are the Tibetan heir to Indian *dohās*—uniting intense *gtum mo* practice with luminous *Mahāmudrā* freedom.',
    distractorAnalysis: {
      0: {
        trapName: 'Institutional Swap',
        whyTempting: 'Gampopa later built monasteries.',
        refutation: 'Milarepa remained a wandering cave-yogi (*ras pa*) in Tibet and never lived in India.',
      },
      2: {
        trapName: 'Guru-Rejection Error',
        whyTempting: 'His early trials under Marpa were notoriously harsh.',
        refutation: 'Milarepa’s devotion to Marpa is one of Buddhism’s most famous guru–disciple bonds.',
      },
      3: {
        trapName: 'Outer-Tantra Downgrade',
        whyTempting: 'Random taxonomy swap.',
        refutation: 'Milarepa practiced pinnacle *Anuttarayoga* (*Cakrasaṃvara*, *Hevajra*, Six Dharmas, *Mahāmudrā*).',
      },
    },
  },
  {
    id: 'vt-q184',
    number: 184,
    tier: 'Advanced',
    subfield: 'sandhabhasa-hermeneutics-ethics',
    topic: 'Expanding Sūtra’s Four Reliances into Tantric Ṣaṭkoṭi',
    sourceAnchor: 'Catuḥpratisaraṇa Sūtra; Pradīpoddyotana on Guhyasamāja Ch. 18',
    stem: 'How does Candrakīrti’s *Ṣaṭkoṭi* ("Six Parameters") extend classical Mahāyāna Sūtra hermeneutics (*Catuḥpratisaraṇa* / *nītārtha–neyārtha*) to meet the unique challenges of *Anuttarayoga* texts?',
    options: [
      'It discards *nītārtha* and *neyārtha* altogether',
      'Retaining Sūtra’s *nītārtha* (definitive) vs. *neyārtha* (provisional) pair, it adds two tantra-specific axes—*sandhāya / na-sandhāya* (intentional code vs. direct) and *yathāruta / na-yathāruta* (literal vs. non-literal)—to govern cryptic and antinomian language without losing doctrinal rigor',
      'It declares that every word in *Guhyasamāja* is *nītāruta* literal history',
      'It applies solely to Pāli Vinaya rules',
    ],
    correctIndex: 1,
    correctExplanation:
      'Sūtra Mahāyāna needed only *nītārtha* vs. *neyārtha* to harmonize differing ontological teachings. Because Tantras intentionally embed subtle-body and transgressive riddles beneath surface syntax, *Guhyasamāja* Ch. 18 and *Pradīpoddyotana* add *sandhāya* and *yathāruta* distinctions across six coordinates.',
    teachingTakeaway:
      '*Ṣaṭkoṭi* = Sūtra hermeneutics (*nīta/neya*) upgraded with two tantric code-breakers (*sandhā/na-sandhā*, *yathāruta/na-yathāruta*).',
    distractorAnalysis: {
      0: {
        trapName: 'Continuity Erasure',
        whyTempting: 'Assumes Tantra invented unrelated rules.',
        refutation: '*Nītārtha/neyārtha* remains the very first pair of the *Ṣaṭkoṭi*.',
      },
      2: {
        trapName: 'Naive Literalism',
        whyTempting: 'Reverses *na-yathāruta*.',
        refutation: 'Much of *Guhyasamāja*’s shocking surface phrasing is explicitly classified *na-yathāruta* and *sandhāya*.',
      },
      3: {
        trapName: 'Canon Swap Error',
        whyTempting: 'Random foil.',
        refutation: '*Ṣaṭkoṭi* is an *Anuttarayoga* *Guhyasamāja* framework.',
      },
    },
  },
  {
    id: 'vt-q185',
    number: 185,
    tier: 'Advanced',
    subfield: 'sandhabhasa-hermeneutics-ethics',
    topic: 'Samaya Downfalls Protecting Dharma Pluralism (#6)',
    sourceAnchor: 'Fourteen Root Downfalls (#6); Atiśa; Sakya Paṇḍita',
    stem: 'What does the sixth Root *Samaya* Downfall prohibit, and why is it philosophically crucial inside Buddhist ecumenical history?',
    options: [
      'Debating non-Buddhist *Nyāya* philosophers',
      'Disparaging or slandering the authentic teachings of the three vehicles (*Śrāvakayāna*, *Pratyekabuddhayāna*, or *Pāramitāyāna*/*Mahāyāna*) out of sectarian tantric arrogance',
      'Studying logic (*pramāṇa*) after taking *abhiṣeka*',
      'Practicing *Śamatha* meditation on the breath',
    ],
    correctIndex: 1,
    correctExplanation:
      'Far from encouraging tantric elitism toward Sūtra Buddhism, the sixth Root *Samaya* Downfall makes *disparaging Śrāvaka, Pratyekabuddha, or Sūtra-Mahāyāna vehicles* a grave tantric breach—recognizing all Buddhist vehicles as harmonious limbs of the Buddha’s skillful means.',
    teachingTakeaway:
      'Disparaging *Śrāvakayāna* or Sūtra *Mahāyāna* breaks a Root Tantric *Samaya* Downfall (#6)!',
    distractorAnalysis: {
      0: {
        trapName: 'Anti-Debate Confusion',
        whyTempting: 'Downfall forbids *disparaging* Dharma.',
        refutation: 'Philosophical debate with *Nyāya* or *Sāṃkhya* was central at Nālandā and never forbidden by #6.',
      },
      2: {
        trapName: 'Anti-Logic Error',
        whyTempting: 'Confuses with *siddha* mockery of pedantry.',
        refutation: 'Mastering *pramāṇa* is praised throughout Vikramaśīla and Tibetan curricula.',
      },
      3: {
        trapName: 'Meditation Ban Nonsense',
        whyTempting: 'Random foil.',
        refutation: '*Śamatha* breath-focus underpins both *Vajrajāpa* and *Mahāmudrā* *rtse gcig*.',
      },
    },
  },
  {
    id: 'vt-q186',
    number: 186,
    tier: 'Expert',
    subfield: 'paramita-to-mantranaya',
    topic: 'David Snellgrove vs. Colonial "Degeneration" Historiography',
    sourceAnchor: 'David Snellgrove (1987), Indo-Tibetan Buddhism; Ronald Davidson',
    stem: 'How did 20th-century Tibetologist **David Snellgrove** reshape Western historiography of Vajrayāna compared to 19th-century scholars like L. Austine Waddell or Eugène Burnouf?',
    options: [
      'Snellgrove agreed with Waddell that Vajrayāna was demon-worshipping medieval decay',
      'Whereas colonial writers condemned Tantra as degenerate superstition alien to "pure rational early Buddhism," Snellgrove demonstrated through Sanskrit and Tibetan texts (*Hevajra*, *STTS*) that Tantra evolved coherently inside Mahāyāna ritual, buddhology, and *śūnyatā* philosophy',
      'Snellgrove argued *Hevajra* was originally written in English in Calcutta',
      'Snellgrove claimed early Buddhism never used meditation',
    ],
    correctIndex: 1,
    correctExplanation:
      'Colonial Indologists (reflecting Protestant anti-ritualism and Victorian prudery) dismissed Vajrayāna as "Lamaist degeneration." Beginning with his landmark 1959 edition/translation of *Hevajra Tantra* and *Indo-Tibetan Buddhism* (1987), Snellgrove showed *Mantranaya*’s continuous philosophical-liturgical roots inside Indian Mahāyāna.',
    teachingTakeaway:
      'Snellgrove (alongside Wayman, Ruegg, Sanderson, Davidson, Wedemeyer) dismantled colonial "degeneration" myths through philology.',
    distractorAnalysis: {
      0: {
        trapName: 'Historiographical Inversion',
        whyTempting: 'L.A. Waddell (*The Buddhism of Tibet*, 1895) famously used "degenerate Lamaism" rhetoric.',
        refutation: 'Snellgrove explicitly critiqued Waddell’s colonial bias.',
      },
      2: {
        trapName: 'Linguistic Absurdity',
        whyTempting: 'Random foil.',
        refutation: 'Snellgrove edited the Sanskrit and Tibetan manuscripts of *Hevajra*.',
      },
      3: {
        trapName: 'Early-Buddhism Distortion',
        whyTempting: 'Random negative claim.',
        refutation: 'Snellgrove emphasized contemplative continuity from early *buddhānusmṛti* and *dhyāna* through Tantra.',
      },
    },
  },
  {
    id: 'vt-q187',
    number: 187,
    tier: 'Expert',
    subfield: 'tantra-taxonomies',
    topic: 'Vidyāpīṭha Śaiva Parallels vs. Buddhist Cakrasaṃvara Redaction',
    sourceAnchor: 'Alexis Sanderson (2009), "The Śaiva Age"; Tsunehiko Sugiki / David Gray on Cakrasaṃvara',
    stem: 'In scholarly analyses of how *Cakrasaṃvara*/*Laghusaṃvara* redactors adapted material from Śaiva *Vidyāpīṭha* (*Yoginīsaṃcāra* / *Picumata*) sources, what reveals that the Buddhist adaptation was philosophically transformative rather than mechanical plagiarism?',
    options: [
      'They left *Śiva* as supreme eternal creator untouched in every verse',
      'Where verses were adapted, Buddhist redactors systematically replaced Śaiva *ātman/Śiva* ontology with *anātman*, *śūnyatā*, *skandha* consecration, and *bodhicitta*—and in the famous *Bhairava/Kālarātri* subjugation myth, Heruka literally tramples Śiva/Bhairava to symbolize overcoming substantialist *svabhāva* and ego',
      'They removed all *ḍākinīs* and female figures completely',
      'They translated *Cakrasaṃvara* out of Tibetan into Sanskrit',
    ],
    correctIndex: 1,
    correctExplanation:
      'As Sanderson, Gray, and Sugiki document, *Cakrasaṃvara* adapts medieval *Vidyāpīṭha* liturgical/pīṭha syntax while inverting its theological core: Bhairava and Kālarātri lie crushed beneath Heruka’s feet as emblems of *saṃsāric* ignorance and eternalist ego, replaced by empty luminous *Mahāsukha*.',
    teachingTakeaway:
      'Even where *Cakrasaṃvara* echoes Śaiva *Vidyāpīṭha* vocabulary, Heruka literally *tramples* Bhairava/Śiva to signal Buddhist *anātman* transformation.',
    distractorAnalysis: {
      0: {
        trapName: 'Passive Copying Myth',
        whyTempting: 'Noticeable verbatim line borrowings exist in *Abhidhānottara*/*Saṃvarodaya*.',
        refutation: 'Redactors actively re-engineered theological terms and subordinated Bhairava under Heruka’s feet.',
      },
      2: {
        trapName: 'Feminine Deletion Error',
        whyTempting: 'Random opposite.',
        refutation: '*Cakrasaṃvara* is filled with *ḍākinīs* and *Vajravārāhī* at its center.',
      },
      3: {
        trapName: 'Language Reversal',
        whyTempting: 'Only Tibetan translations survive for some commentaries.',
        refutation: '*Cakrasaṃvara* originated in Indian Sanskrit (with surviving Sanskrit MSS in Nepal) before Tibetan translation.',
      },
    },
  },
  {
    id: 'vt-q188',
    number: 188,
    tier: 'Expert',
    subfield: 'bliss-emptiness-yuganaddha',
    topic: 'Shentong vs. Rangtong Resonances of Prabhāsvara & Mahāsukha',
    sourceAnchor: 'Dolpopa / Śākya Chokden (Shentong) vs. Tsongkhapa (Rangtong) on Clear Light',
    stem: 'How did the 11th-century Indian *Hevajra/Kālacakra* philosophical tension between Ratnākaraśānti (*Nirākāra* *prakāśamātra*) and Madhyamaka *Prāsaṅgika* re-emerge in Tibet’s **Rangtong vs. Shentong** debates?',
    options: [
      'Both *Rangtong* and *Shentong* rejected *Kālacakra* and *Prabhāsvara* completely',
      '*Shentong* thinkers (Dolpopa, Śākya Chokden) drew on *Uttaratantra*, *Kālacakra*, and Ratnākaraśānti-like *prakāśa* currents to treat ultimate *Dharmakāya* Clear Light as an unconditioned primordial gnosis empty only of adventitious (*gzhan stong*) dualities, whereas *Rangtong* (*Tsongkhapa*, *Gorampa*) insisted Clear Light itself is empty of intrinsic *svabhāva* (*rang stong*)',
      '*Rangtong* taught an eternal *Ātman* while *Shentong* taught *Cārvāka* materialism',
      'The debate concerned solely whether monks may wear red hats',
    ],
    correctIndex: 1,
    correctExplanation:
      'Tibet’s deepest metaphysical divide directly echoes Indian tantric-epistemological fault lines: *Shentong* ("Other-Empty") aligns *Kālacakra*’s *akṣara-mahāsukha* and *Tathāgatagarbha* with primordial luminous gnosis empty of *other* adventitious stains, while *Rangtong* ("Self-Empty") insists even *prabhāsvara* is *niḥsvabhāva* (*empty of itself*).',
    teachingTakeaway:
      'Indian *Ratnākaraśānti vs. Prāsaṅgika* on luminous *prabhāsvara* directly foreshadowed Tibetan *Shentong vs. Rangtong*.',
    distractorAnalysis: {
      0: {
        trapName: 'Mutual Tantra Rejection Myth',
        whyTempting: 'Assumes philosophical debates mean rejecting tantras.',
        refutation: 'Dolpopa and Tsongkhapa were both foremost authorities on *Kālacakra* and *Clear Light*.',
      },
      2: {
        trapName: 'Reversal of Poles',
        whyTempting: 'Swaps labels carelessly.',
        refutation: '*Rangtong* insists on universal *niḥsvabhāvatā*; neither school teaches *Cārvāka* materialism.',
      },
      3: {
        trapName: 'Sartorial Trivialization',
        whyTempting: 'Tibetan schools are loosely nicknamed Red/Yellow Hats in popular writing.',
        refutation: '*Rangtong–Shentong* is a profound ontological dispute over *Tathāgatagarbha* and Clear Light.',
      },
    },
  },
  {
    id: 'vt-q189',
    number: 189,
    tier: 'Expert',
    subfield: 'utpatti-sampanna-krama',
    topic: 'Bodhicitta-Vajra & Six-Stage vs. Five-Stage Ārya Completion Maps',
    sourceAnchor: 'Ārya Nāgārjuna’s Pañcakrama vs. Tsongkhapa’s Rim lnga gsal sgron (Six Stages)',
    stem: 'Why do Gelug *Guhyasamāja* commentaries (following Tsongkhapa’s *Rim lnga gsal sgron*) frequently speak of **Six** Stages of Completion Practice (*rim pa drug*), whereas Nāgārjuna’s root *Pañcakrama* enumerates **Five**?',
    options: [
      'Because Tsongkhapa could not count to five in Sanskrit',
      'Because Gelug splits out **Body Isolation** (*kāyaviveka* / *lus dben*, isolating the subtle *skandhas* and senses into empty deity-radiance via subtle drop yoga) as Stage 1 preceding *Vajrajāpa* (Speech Isolation), whereas *Pañcakrama* assumes Body Isolation as the bridge from subtle *utpatti-krama* into Speech Isolation',
      'Because Gelug deleted *Yuganaddha* and replaced it with *Kriyā* Tantra',
      'Because *Kālacakra*’s six limbs were pasted onto *Guhyasamāja*',
    ],
    correctIndex: 1,
    correctExplanation:
      'Counting *Body Isolation* (*lus dben*), *Speech Isolation* (*ngag dben* = *Vajrajāpa*), *Mind Isolation* (*sems dben*), *Illusory Body* (*sgyu lus*), *Clear Light* (*’od gsal*), and *Union* (*zung ’jug*) yields six stages; Nāgārjuna’s *Pañcakrama* starts at Speech Isolation (*Vajrajāpa*) while treating Body Isolation inside *Utpatti*/*Vajrajāpa* preliminaries.',
    teachingTakeaway:
      '5 stages (*Pañcakrama*: Speech → Mind → Illusory Body → Clear Light → Union) vs. 6 stages (adding *Body Isolation* at the front) = same *Ārya* path, two ways of slicing the seam.',
    distractorAnalysis: {
      0: {
        trapName: 'Scholarly Incompetence Caricature',
        whyTempting: 'Obvious absurd foil.',
        refutation: 'Tsongkhapa explicitly explains *why* he separates Body Isolation when commenting on *Pañcakrama*.',
      },
      2: {
        trapName: 'Apex Deletion Error',
        whyTempting: 'Assumes the 5th stage vanished.',
        refutation: '*Yuganaddha* (*zung ’jug*) remains the crowning final stage in both 5-fold and 6-fold counts.',
      },
      3: {
        trapName: 'Kālacakra Confusion',
        whyTempting: 'Both have the number six.',
        refutation: '*Kālacakra*’s six limbs (*pratyāhāra–samādhi*) are completely distinct from *Guhyasamāja*’s *Body–Speech–Mind Isolation* triad.',
      },
    },
  },
  {
    id: 'vt-q190',
    number: 190,
    tier: 'Expert',
    subfield: 'subtle-body-six-dharmas',
    topic: 'Comparing Buddhist Six-Limbed Yoga with Maitrī Upaniṣad & Patañjali',
    sourceAnchor: 'Kālacakra Ṣaḍaṅgayoga; Maitrī Upaniṣad 6.18; Patañjali Yoga Sūtras',
    stem: 'Indologists note that the specific six-limb list of *Kālacakra* (*pratyāhāra, dhyāna, prāṇāyāma, dhāraṇā, anusmṛti/tarka, samādhi*) parallels an older pre-Pātañjala yoga tradition seen in the *Maitrī Upaniṣad*. How does *Kālacakra*’s philosophical re-working alter this shared sixfold framework?',
    options: [
      'It retains *Maitrī Upaniṣad*’s goal of merging into eternal *Ātman–Brahman*',
      'It replaces *tarka* (Upaniṣadic inquiry into *Ātman*) with *anusmṛti* (blazing non-dual bliss-gnosis), grounds *pratyāhāra/dhyāna* in non-atomic *śūnyatābimba* emptiness, and aims at *akṣara-mahāsukha* Buddhahood for all beings (*anātman* + *bodhicitta*)',
      'It bans *prāṇāyāma* and *samādhi* as Vedic heresies',
      'It adds *yama* and *niyama* back in to make nine limbs',
    ],
    correctIndex: 1,
    correctExplanation:
      'While *Maitrī Upaniṣad* 6.18 lists *prāṇāyāma, pratyāhāra, dhyāna, dhāraṇā, tarka, samādhi* oriented toward *Brahman*, *Guhyasamāja* Ch. 18 and *Kālacakra* adopt the six-limb template while substituting *anusmṛti* for *tarka*, centering *avadhūtī* and *śūnyatābimba*, and dedicating the fruit to universal *bodhicitta*.',
    teachingTakeaway:
      '*Kālacakra*’s *Ṣaḍaṅgayoga* echoes pre-Pātañjala sixfold yoga forms while thoroughly re-engineering their aim around *śūnyatābimba*, *akṣara-sukha*, and *bodhicitta*.',
    distractorAnalysis: {
      0: {
        trapName: 'Upaniṣadic Goal Retention Error',
        whyTempting: 'Structural list similarity invites assuming identical soteriology.',
        refutation: '*Kālacakra* explicitly refutes eternal *Ātman* and creator *Īśvara*.',
      },
      2: {
        trapName: 'Limb-Rejection Nonsense',
        whyTempting: 'Assumes Buddhists avoided shared Sanskrit yoga terms.',
        refutation: '*Prāṇāyāma* and *samādhi* are explicit limbs #3 and #6 of *Kālacakra*.',
      },
      3: {
        trapName: 'Limb-Count Distortion',
        whyTempting: 'Confuses with Patañjali’s eight limbs.',
        refutation: '*Kālacakra* strictly teaches *Ṣaḍaṅga*—six limbs.',
      },
    },
  },
  {
    id: 'vt-q191',
    number: 191,
    tier: 'Expert',
    subfield: 'mahasiddha-sahajayana',
    topic: 'Twelve Sub-Levels of the Four Yogas (Lesser, Middling, Great)',
    sourceAnchor: 'Phagmodrupa; Dakpo Tashi Namgyal, Moonbeams of Mahāmudrā',
    stem: 'How does the Kagyü *Four Yogas of Mahāmudrā* schema address the gradual maturation of insight within each stage (*One-Pointedness, Simplicity, One Taste, Non-Meditation*)?',
    options: [
      'It insists one leaps from Stage 1 to Stage 4 instantaneously in one afternoon',
      'It divides each of the Four Yogas into *lesser, middling,* and *great* degrees (12 sub-levels total)—so for instance, stable *śamatha* matures through lesser/middling/great *rtse gcig* before subtle dualistic grasping dissolves in *spros bral*',
      'It restricts *One Taste* strictly to monks and *Non-Meditation* strictly to kings',
      'It eliminates meditation practice entirely after Stage 1',
    ],
    correctIndex: 1,
    correctExplanation:
      'Kagyü manuals (*Moonbeams of Mahāmudrā*) map twelve nuanced grades (*chung, ’bring, chen po* across each of the 4 Yogas)—showing that sudden pointing-out (*ngo sprod*) is only the seed that must ripen through disciplined stabilization, emptiness recognition, effortless integration, and post-meditation continuity.',
    teachingTakeaway:
      '4 Yogas × 3 grades (*lesser, middling, great*) = 12 disciplined benchmarks uniting sudden recognition with gradual maturation.',
    distractorAnalysis: {
      0: {
        trapName: 'Instant-Perfection Myth',
        whyTempting: '"Sudden" rhetoric in *Mahāmudrā* sounds like instant perfection.',
        refutation: 'Even after direct pointing-out, Kagyü emphasizes twelve progressive degrees of stabilization.',
      },
      2: {
        trapName: 'Role Segregation Fiction',
        whyTempting: 'Random institutional split.',
        refutation: 'All twelve sub-levels apply universally to every *Mahāmudrā* practitioner.',
      },
      3: {
        trapName: 'Early-Quit Error',
        whyTempting: 'Confuses *sgom med* ("Non-Meditation" at Stage 4) with quitting at Stage 1.',
        refutation: 'Continuous post-meditation and meditative integration deepen all the way through Great *One Taste* before *Non-Meditation* dawns.',
      },
    },
  },
  {
    id: 'vt-q192',
    number: 192,
    tier: 'Expert',
    subfield: 'sandhabhasa-hermeneutics-ethics',
    topic: 'Two Nāgārjunas Chronological & Philosophical Question',
    sourceAnchor: 'D.S. Ruegg (1981); Christian Wedemeyer (2007); Traditional Chos ’byung',
    stem: 'Just as philologists distinguish a 7th-century *Madhyamaka* Candrakīrti from a 9th-century *Tantric* Candrakīrti, why do modern historians distinguish the 2nd–3rd century author of *Mūlamadhyamakakārikā* (*MMK*) from the author of *Pañcakrama*?',
    options: [
      'Because *Pañcakrama* was originally written in Mongolian',
      'Because *Pañcakrama* presupposes fully developed *Guhyasamāja* subtle-body terminology (*Vajrajāpa*, *Āloka* triad, *Māyādeha*) dating to the 8th–9th centuries CE—roughly 600 years after historical Nāgārjuna—whereas Tibetan tradition unites them to express unbroken Madhyamaka–Tantra doctrinal continuity',
      'Because *Pañcakrama* defends *Sarvāstivāda* eternal substance (*svabhāva*)',
      'Because historical Nāgārjuna was a *Śrāvaka* who rejected Mahāyāna',
    ],
    correctIndex: 1,
    correctExplanation:
      'Linguistic and historical evidence places *Guhyasamāja* and *Pañcakrama* centuries after the 2nd–3rd century Mādhyamika Nāgārjuna. Yet Tibetan *chos ’byung* historiography treats them as one immortalized *Ārya* master (*slob dpon klu sgrub*)—honoring the genuine philosophical truth that *Pañcakrama* applies *MMK*’s *śūnyatā* directly to *saṃpanna-krama*.',
    teachingTakeaway:
      'Hold both facts cleanly: historical chronology separates 2nd–3rd c. *MMK* from 9th c. *Pañcakrama*, while doctrinal continuity unites them under *śūnyatā*.',
    distractorAnalysis: {
      0: {
        trapName: 'Geographic–Linguistic Error',
        whyTempting: 'Mongolia later adopted Tibetan Buddhism.',
        refutation: '*Pañcakrama* is an Indian Sanskrit treatise.',
      },
      2: {
        trapName: 'Ontological Flip',
        whyTempting: 'Assumes tantric Nāgārjuna disagreed with *MMK*.',
        refutation: '*Pañcakrama* explicitly rests on Madhyamaka *śūnyatā* (*sarvaśūnya*).',
      },
      3: {
        trapName: 'Mahāyāna Denial',
        whyTempting: 'Random absurd foil.',
        refutation: 'Nāgārjuna is the foundational philosopher of Mahāyāna *Śūnyatā*.',
      },
    },
  },
  {
    id: 'vt-q193',
    number: 193,
    tier: 'Basic',
    subfield: 'paramita-to-mantranaya',
    topic: 'Vajrapāṇi as Tantric Revealer',
    sourceAnchor: 'Vairocanābhisaṃbodhi; STTS; Guhyasamāja',
    stem: 'Why does the bodhisattva **Vajrapāṇi** ("Vajra-in-Hand", Lord of Secrets / *Guhyapati*)—rather than Śrāvaka elder Ānanda—frequently serve as the primary interlocutor or transmitter in Buddhist Tantras?',
    options: [
      'Because Ānanda was absent from Magadha and never memorized sūtras',
      'Because Vajrapāṇi embodies the *power and indestructible skillful means* (*vajra-śakti/upāya*) of all Buddhas—signifying a shift from exoteric monastic memory (*Ānanda*: "Thus have I heard") to direct esoteric *maṇḍala* transmission',
      'Because Vajrapāṇi represents the Hindu god Indra rejecting Buddhism',
      'Because Tantras forbid spoken transmission entirely',
    ],
    correctIndex: 1,
    correctExplanation:
      'While early sūtras open with Ānanda’s "Thus have I heard," Tantras showcase Vajrapāṇi (*Guhyapati*, transformed historically from the protective *yakṣa* attending Śākyamuni into the cosmic embodiment of Buddha-power) receiving and guarding *Mantranaya* mysteries.',
    teachingTakeaway:
      'Ānanda (*Śrāvaka* memory) → Vajrapāṇi (*Guhyapati*, Buddha-power and *upāya*): the iconic shift of interlocutor from Sūtra to Tantra.',
    distractorAnalysis: {
      0: {
        trapName: 'Biographical Distortion',
        whyTempting: 'Ānanda was famously the Buddha’s attendant.',
        refutation: 'Ānanda’s mastery of Sūtra was never denied; Tantra simply shifts focus to cosmic *bodhisattva* power (*Vajrapāṇi*).',
      },
      2: {
        trapName: 'Vedic Assimilation Error',
        whyTempting: 'Early iconography echoed Indra’s thunderbolt (*vajra*) or Herakles’ club in Gandhāra.',
        refutation: 'In *Vairocanābhisaṃbodhi* and *STTS*, Vajrapāṇi is a fully Buddhist *mahāsattva* embodying awakened power.',
      },
      3: {
        trapName: 'Anti-Transmission Myth',
        whyTempting: 'Highlights silent pointing-out.',
        refutation: 'Tantras are filled with explicit dialogues between Mahāvairocana/Vajradhara and Vajrapāṇi.',
      },
    },
  },
  {
    id: 'vt-q194',
    number: 194,
    tier: 'Basic',
    subfield: 'tantra-taxonomies',
    topic: 'Vajradhara as Cosmic Tantra Source',
    sourceAnchor: 'Guhyasamāja; Tibetan Sarma Doxography',
    stem: 'In Indo-Tibetan *Anuttarayoga* lineages, who is **Vajradhara** ("Vajra-Holder"), and why is he depicted as the ultimate source of *Anuttarayoga* Tantras?',
    options: [
      'A mortal Tibetan king from the 11th century',
      'The cosmic *Saṃbhogakāya* / *Dharmakāya* Buddha form in which Śākyamuni manifested specifically to teach *Vajrayāna* non-dual truth, uniting all Five Buddha-families',
      'An external Hindu war god opposed to enlightenment',
      'A symbol of unawakened ignorance (*avidyā*)',
    ],
    correctIndex: 1,
    correctExplanation:
      'Rather than inventing an independent rival to Śākyamuni, Vajrayāna identifies *Vajradhara* (holding *vajra* and *ghaṇṭā* bell crossed at the heart—method and wisdom) as Śākyamuni’s *tantric* Buddha-aspect revealing *Mantranaya* to sharp-faculty disciples.',
    teachingTakeaway:
      'Vajradhara’s crossed *vajra* (method) and *bell* (wisdom) symbolize Śākyamuni manifested as the cosmic teacher of *Yuganaddha*.',
    distractorAnalysis: {
      0: {
        trapName: 'Historical Confusion',
        whyTempting: 'Tibetan kings were revered as *bodhisattva* emanations.',
        refutation: 'Vajradhara is a timeless *Trikāya* Buddha form, not a mortal Tibetan monarch.',
      },
      2: {
        trapName: 'Polytheistic Misreading',
        whyTempting: 'Visualizes a crowned blue deity.',
        refutation: 'Vajradhara is the supreme Buddhist emblem of emptiness–compassion non-duality.',
      },
      3: {
        trapName: 'Exact Antonym',
        whyTempting: 'Random negative foil.',
        refutation: 'Vajradhara represents complete Buddhahood itself.',
      },
    },
  },
  {
    id: 'vt-q195',
    number: 195,
    tier: 'Basic',
    subfield: 'bliss-emptiness-yuganaddha',
    topic: 'Vajra and Bell (Ghaṇṭā) Symbolism',
    sourceAnchor: 'Guhyasamāja; Hevajra; Standard Vajrayāna Ritual',
    stem: 'In almost all *Anuttarayoga* rituals and *yab-yum* iconography, what non-dual philosophical pair do the **Vajra** (held in the right hand) and the **Bell** (*ghaṇṭā*, held in the left hand) embody?',
    options: [
      'Good luck in commerce and military victory',
      'Skillful Means / Great Bliss (*upāya* / *mahāsukha* = *Vajra* in right hand) and Transcendent Wisdom / Emptiness (*prajñā* / *śūnyatā* = *Bell* in left hand)',
      'Monastic poverty and caste hierarchy',
      'Eternal soul (*ātman*) and inert matter (*prakṛti*)',
    ],
    correctIndex: 1,
    correctExplanation:
      'Across Indo-Tibetan iconography, the indestructible five-pronged *vajra* in the right hand stands for *upāya* (compassionate method and Great Bliss), while the hollow ringing *ghaṇṭā* bell in the left hand stands for *prajñā* (emptiness—empty inside yet resonating Dharma sound). Crossing them at the heart enacts *Yuganaddha*.',
    teachingTakeaway:
      'Right hand *Vajra* (*Upāya*/Bliss) + Left hand *Bell* (*Prajñā*/Emptiness) → crossed at the heart = *Yuganaddha*.',
    distractorAnalysis: {
      0: {
        trapName: 'Worldly Magic Reduction',
        whyTempting: 'Ritual bells look magical to outsiders.',
        refutation: 'Every *sādhana* explicitly glosses *vajra* and *ghaṇṭā* as *upāya* and *prajñā*.',
      },
      2: {
        trapName: 'Institutional Foil',
        whyTempting: 'Random contrast.',
        refutation: 'Unrelated to poverty or caste.',
      },
      3: {
        trapName: 'Sāṃkhya Dualism Swap',
        whyTempting: 'Dual-principle pairing.',
        refutation: '*Upāya* and *prajñā* are non-dual and empty of *svabhāva*, never *Puruṣa* and *Prakṛti*.',
      },
    },
  },
  {
    id: 'vt-q196',
    number: 196,
    tier: 'Basic',
    subfield: 'utpatti-sampanna-krama',
    topic: 'Purpose of Vajra-Pride Against Low Self-Worth',
    sourceAnchor: 'Deity Yoga Pedagogy; Guhyasamāja',
    stem: 'Psychologically and soteriologically, how does *devatā-ahaṃkāra* ("divine pride" grounded in emptiness) counter habitual *saṃsāric* self-perception?',
    options: [
      'It convinces practitioners they are biologically immortal and superior to other humans',
      'It directly dismantles both neurotic self-loathing ("I am hopelessly defiled and incapable") and arrogant ego-clinging by anchoring identity in empty, compassionate buddha-potential',
      'It commands practitioners to despise all uninitiated neighbors',
      'It replaces *śūnyatā* with *satkāyadṛṣṭi* (personality-view)',
    ],
    correctIndex: 1,
    correctExplanation:
      'Ordinary *ahaṃkāra* oscillates between grandiose pride and depressive helplessness—both rooted in reifying a fragile *skandha*-ego. Anchored in prior emptiness dissolution, *devatā-ahaṃkāra* breaks that trap by identifying with awakened compassionate clarity free of intrinsic essence.',
    teachingTakeaway:
      'Divine pride cuts *both* narcissistic arrogance and neurotic self-despair because its referent is *empty awakened compassion*.',
    distractorAnalysis: {
      0: {
        trapName: 'Grandiose Delusion Trap',
        whyTempting: 'The English word "pride" sounds arrogant.',
        refutation: 'Authentic *nga rgyal* arises only *after* dissolving ordinary ego in emptiness and *bodhicitta*.',
      },
      2: {
        trapName: 'Elitist Contempt Error',
        whyTempting: 'Mistakes sacred confidence for social snobbery.',
        refutation: 'Looking down on beings violates *bodhicitta* and *samaya* vows.',
      },
      3: {
        trapName: 'Satkāyadṛṣṭi Confusion',
        whyTempting: 'Both involve self-reference ("I am...").',
        refutation: '*Satkāyadṛṣṭi* reifies an intrinsic self; divine pride knows itself to be empty like a reflection.',
      },
    },
  },
  {
    id: 'vt-q197',
    number: 197,
    tier: 'Basic',
    subfield: 'subtle-body-six-dharmas',
    topic: 'Heart Knot & Lateral Channel Constriction',
    sourceAnchor: 'Hevajra; Six Dharmas; Subtle Body Physiology',
    stem: 'In *Anuttarayoga* subtle-body anatomy, why do *lalanā* and *rasanā* block winds from naturally flowing through *avadhūtī* during ordinary waking life?',
    options: [
      'Because *lalanā* and *rasanā* literally twist tightly around *avadhūtī* as subtle "knots" (*granthi*) at the *cakras* (especially the heart), constricting the central axis until untied by yogic heat or *bindu* focus',
      'Because ordinary humans have no *avadhūtī* until surgical implantation',
      'Because breathing through the nose destroys *avadhūtī*',
      'Because *avadhūtī* operates only in *Śrāvakayāna* monks',
    ],
    correctIndex: 0,
    correctExplanation:
      'Tantric physiology depicts the two lateral channels coiling around *avadhūtī* to form constricting knots (*granthi*—typically threefold at the heart *dharmacakra* and at other *cakras*). Untying these knots through *caṇḍālī*, *prāṇāyāma*, or subtle concentration opens the central channel.',
    teachingTakeaway:
      'Channel knots (*granthi*) physically model habitual conceptual clinging blocking central-channel Clear Light.',
    distractorAnalysis: {
      1: {
        trapName: 'Absent-Channel Myth',
        whyTempting: 'Thinks yoga *creates* *avadhūtī* from scratch.',
        refutation: '*Avadhūtī* is innate in all beings (hence dying beings dissolve into it naturally), merely constricted by knots.',
      },
      2: {
        trapName: 'Nasal-Breathing Prohibition Error',
        whyTempting: 'Random absurdity.',
        refutation: '*Prāṇāyāma* and *Vajrajāpa* deliberately work *with* nasal breathing.',
      },
      3: {
        trapName: 'Vehicle Restriction Error',
        whyTempting: 'Random exclusion.',
        refutation: 'Subtle physiology belongs universally to embodied sentient beings.',
      },
    },
  },
  {
    id: 'vt-q198',
    number: 198,
    tier: 'Basic',
    subfield: 'mahasiddha-sahajayana',
    topic: 'Saraha the Arrow-Maker’s Awakening Emblem',
    sourceAnchor: 'Abhayadattaśrī, Caturaśītisiddhapravṛtti (Legends of 84 Mahāsiddhas)',
    stem: 'In the hagiography of **Saraha** (Rāhulabhadra, "He Who Shot the Arrow"), what everyday workshop activity with his female *ḍākinī* companion triggered his realization of *sahaja*?',
    options: [
      'Filing and crafting bamboo arrows with unblinking single-pointed non-dual concentration while his companion prepared radishes/feathers, discovering the Middle Way free of subject–object split inside ordinary work',
      'Burning down Nālandā monastery with flaming arrows',
      'Competing in royal archery tournaments for gold',
      'Memorizing Sanskrit grammar tables for forty years in silence',
    ],
    correctIndex: 0,
    correctExplanation:
      'Abhayadattaśrī’s *Caturaśītisiddhapravṛtti* recounts how the former scholar Rāhulabhadra lived with a female arrow-maker (*śarakāra*) companion: gazing single-pointedly at an arrow shaft straight between extremes, he realized *sahaja* non-duality—earning the name *Saraha* and proving awakening happens inside ordinary labor.',
    teachingTakeaway:
      'Saraha’s arrow-making embodies *Sahajayāna*: single-pointed presence amid everyday craft unveils non-dual *sahaja*.',
    distractorAnalysis: {
      1: {
        trapName: 'Arson Fabrication',
        whyTempting: 'Confuses metaphorical "burning books" rhetoric with literal arson.',
        refutation: 'Saraha never burned Nālandā; he left monastic prestige for simple *siddha* practice.',
      },
      2: {
        trapName: 'Royal-Sport Confusion',
        whyTempting: 'Buddha Siddhārtha won an archery contest in his youth.',
        refutation: 'Saraha was a humble artisan arrow-maker, not a tournament prince.',
      },
      3: {
        trapName: 'Scholastic Reversal',
        whyTempting: 'Saraha *started* as a scholar before his conversion.',
        refutation: 'His realization occurred precisely when leaving arid book-study for living practice.',
      },
    },
  },
  {
    id: 'vt-q199',
    number: 199,
    tier: 'Basic',
    subfield: 'sandhabhasa-hermeneutics-ethics',
    topic: 'Distinguishing Nītārtha vs. Neyārtha in Tantric Exegesis',
    sourceAnchor: 'Guhyasamāja Ch. 18; Candrakīrti’s Pradīpoddyotana',
    stem: 'Within Candrakīrti’s *Ṣaṭkoṭi* hermeneutic, what separates a **nītārtha** ("definitive meaning") tantric teaching from a **neyārtha** ("provisional / requiring interpretation") teaching?',
    options: [
      '*Nītārtha* directly expresses ultimate reality (*śūnyatā*, Clear Light, *Yuganaddha*) as it actually is, whereas *neyārtha* uses pedagogical imagery, provisional Deity features, or cryptic *sandhābhāṣā* riddles pointing beyond their surface wording',
      '*Nītārtha* means literal violence, while *neyārtha* means non-violence',
      '*Nītārtha* belongs exclusively to *Kriyā* Tantra',
      '*Neyārtha* means false nonsense that should be deleted from the canon',
    ],
    correctIndex: 0,
    correctExplanation:
      'Inheriting the universal Mahāyāna distinction (*Akṣayamatinirdeśa Sūtra*), *Pradīpoddyotana* classifies direct expressions of ultimate emptiness and *Yuganaddha* Clear Light as *nītārtha*, while provisional skill-in-means descriptions—including shocking *sandhābhāṣā* puzzles—are *neyārtha* needing deeper decoding.',
    teachingTakeaway:
      '*Nītārtha* = direct ultimate emptiness/*Yuganaddha*; *Neyārtha* = provisional pedagogical forms and *sandhābhāṣā* riddles.',
    distractorAnalysis: {
      1: {
        trapName: 'Violence-Reversal Trap',
        whyTempting: 'Confuses *nītārtha* with *yathāruta* literalism.',
        refutation: 'Literal violence is *never* definitive Buddhist truth; shocking verses are flagged *neyārtha*/*sandhāya*/*na-yathāruta*.',
      },
      2: {
        trapName: 'Class Restriction Error',
        whyTempting: 'Random taxonomy assignment.',
        refutation: '*Nītārtha* (*śūnyatā*) is supreme across all Mahāyāna and Tantric classes.',
      },
      3: {
        trapName: 'Provisional-Equals-False Fallacy',
        whyTempting: 'Beginners assume "provisional" means "wrong."',
        refutation: '*Neyārtha* teachings are vital skillful means (*upāya*) guiding disciples toward *nītārtha*.',
      },
    },
  },
  {
    id: 'vt-q200',
    number: 200,
    tier: 'Intermediate',
    subfield: 'paramita-to-mantranaya',
    topic: 'Why Mahāyāna Dhāraṇī Evolved Into Deity Maṇḍala',
    sourceAnchor: 'Mañjuśrīmūlakalpa; Vairocanābhisaṃbodhi; Davidson (2002)',
    stem: 'What philosophical tension inside early Mahāyāna ritual drove the shift from reciting protective *dhāraṇīs* to external Buddhas toward generating oneself *as* the central deity of a *maṇḍala*?',
    options: [
      'A belief that external Buddhas had died and abandoned the universe',
      'The realization that if all phenomena are empty (*śūnyatā*) and mind is innately luminous (*prakṛtiprabhāsvara*), then treating the Buddha solely as a distant external patron perpetuates subject–object duality—inviting direct non-dual self-identification as the *maṇḍala*’s center',
      'Pressure from Roman merchants to build symmetrical theaters',
      'Rejection of *bodhicitta* in favor of selfish *siddhis*',
    ],
    correctIndex: 1,
    correctExplanation:
      'Once Mahāyāna philosophy established *śūnyatā* and innate *tathāgatagarbha* luminosity, praying solely to an external Buddha atop an altar looked philosophically inconsistent—catalyzing *Vairocanābhisaṃbodhi* and *STTS*’s revolutionary shift to internalizing the entire *maṇḍala* as one’s own empty, compassionate mind.',
    teachingTakeaway:
      'If mind is luminous and reality is empty, dualistic petitioning yields naturally to non-dual *maṇḍala* identification.',
    distractorAnalysis: {
      0: {
        trapName: 'Absent-Buddha Myth',
        whyTempting: 'Early *Hīnayāna* debated Buddha’s post-*parinirvāṇa* presence.',
        refutation: 'Mahāyāna always affirmed eternal/inexhaustible Buddha-compassion; the shift was *non-dual* identification.',
      },
      2: {
        trapName: 'Architectural Diffusion Fantasy',
        whyTempting: 'Random external influence.',
        refutation: '*Maṇḍala* geometry grows from Indian Vedic altars, stūpas, and *cakravartin* royal courts.',
      },
      3: {
        trapName: 'Selfish Magic Distortion',
        whyTempting: 'Prototantric texts do include worldly *siddhis* (rain, healing).',
        refutation: 'The philosophical leap to deity-yoga specifically centered on *bodhicitta* and *śūnyatā*.',
      },
    },
  },
  {
    id: 'vt-q201',
    number: 201,
    tier: 'Expert',
    subfield: 'subtle-body-six-dharmas',
    topic: 'Why Ālokopalabdhi (Black Near-Attainment) Is Not Yet Prabhāsvara',
    sourceAnchor: 'Ārya Nāgārjuna, Pañcakrama Ch. 3 (Abhisambodhikrama); Candrakīrti’s Pradīpoddyotana',
    stem: 'In the *Ārya Guhyasamāja* Completion-Stage dissolution sequence (*Āloka → Ālokābhāsa → Ālokopalabdhi → Prabhāsvara*), why does *Pañcakrama* warn that resting in *Ālokopalabdhi* ("Near-Attainment", black darkness) must not be mistaken for *Prabhāsvara* (Clear Light)?',
    options: [
      'Because *Ālokopalabdhi* still contains subtle dualistic *avidyā*-wind imprints (the final 7 *prakṛtis*) and manifests as black unconsciousness rather than the all-empty (*sarvaśūnya*) luminous awareness of *Prabhāsvara*',
      'Because *Ālokopalabdhi* occurs only in *Kriyā* Tantra while *Prabhāsvara* belongs solely to *Sūtra*',
      'Because *Ālokopalabdhi* corresponds to coarse waking anger (*dveṣa*) before any wind enters *avadhūtī*',
      'Because *Ālokopalabdhi* already equals complete Buddhahood’s *Saṃbhogakāya*',
    ],
    correctIndex: 0,
    correctExplanation:
      'In *Pañcakrama*, the three lights (*āloka*, *ālokābhāsa*, *ālokopalabdhi*) correspond to progressively subtler winds and residual ignorance (*tamas* / *avidyā*). Even after white and red radiances cease, *ālokopalabdhi* remains veiled by the final seven subtle delusion-*prakṛtis* (*moha*-darkness), which must dissolve completely before unconditioned *sarvaśūnya* Clear Light (*prabhāsvara*) dawns.',
    teachingTakeaway:
      'Black "Near-Attainment" (*ālokopalabdhi*) is the final veil of subtle ignorance—*Prabhāsvara* dawns only when that blackness dissolves.',
    distractorAnalysis: {
      1: {
        trapName: 'Tantra-Class Misassignment',
        whyTempting: 'Separates subtle-body stages into external tantra tiers.',
        refutation: 'All four subtle emptinesses belong strictly inside *Anuttarayoga* Completion Stage.',
      },
      2: {
        trapName: 'Coarse-Wind Inversion',
        whyTempting: 'Associates darkness with coarse emotional turbulence.',
        refutation: '*Ālokopalabdhi* arises only after winds have already entered the central channel and dissolved 73 of the 80 *prakṛtis*.',
      },
      3: {
        trapName: 'Premature Fruition Trap',
        whyTempting: 'Deep blank stillness can feel transcendent to untrained meditators.',
        refutation: 'Mistaking dark near-attainment for *buddhakāya* is a classic meditative error leading to *arūpa*-like stagnation.',
      },
    },
  },
  {
    id: 'vt-q202',
    number: 202,
    tier: 'Advanced',
    subfield: 'subtle-body-six-dharmas',
    topic: 'Anuloma Descent vs. Pratiloma Reversal of Bindu in Caṇḍālī',
    sourceAnchor: 'Six Dharmas of Nāropa; Hevajra Tantra; Tsongkhapa’s Zab lam nā ro’i chos drug',
    stem: 'In the *Caṇḍālī* (*gtum mo*) and *Caturānanda* yoga of the *Six Dharmas of Nāropa*, why must the descending melting of white *bodhicitta* (*anuloma* / *thur babs*) be systematically followed by upward reversal and stabilization (*pratiloma* / *gyen ldog*)?',
    options: [
      'To expel the *bodhicitta* drop rapidly through the lower orifice so physical desire disappears permanently',
      'Because *anuloma* works only for monks while *pratiloma* works only for laypeople',
      'Because *anuloma* descent generates the Four Blisses sequentially from crown to secret center, while *pratiloma* draws the bliss-saturated drop back upward along *avadhūtī* without emission—permeating all four *cakras* with stabilized *sahajānanda*',
      'To redirect subtle winds out of *avadhūtī* back into *lalanā* and *rasanā*',
    ],
    correctIndex: 2,
    correctExplanation:
      'When *gtum mo* heat at the navel melts the white *haṃ* drop at the crown, its descent (*anuloma*) through throat, heart, navel, and secret *cakras* triggers *ānanda, paramānanda, viramānanda,* and *sahajānanda*. Reversing and holding it upward (*pratiloma*, *gyen ldog*) prevents coarse seminal emission (*cyuti*) and anchors non-dual bliss-emptiness throughout the central channel.',
    teachingTakeaway:
      'Descent (*anuloma*) kindles the Four Blisses; upward reversal (*pratiloma*) prevents emission and stabilizes *sahajānanda* in *avadhūtī*.',
    distractorAnalysis: {
      0: {
        trapName: 'Emissionist Error',
        whyTempting: 'Conflates *Anuttarayoga* retention with ordinary physiological climax.',
        refutation: 'Physical emission (*cyuti*) dissipates *bindu* and breaks *samaya*; *pratiloma* explicitly prevents emission.',
      },
      1: {
        trapName: 'Sociological Split Myth',
        whyTempting: 'Atiśa separated monastic vs. lay *abhiṣekas*.',
        refutation: '*Anuloma* and *pratiloma* are complementary physiological phases practiced within *caṇḍālī* regardless of ordination.',
      },
      3: {
        trapName: 'Lateral-Channel Regression',
        whyTempting: 'Reverses the entire goal of *avadhūtī* yoga.',
        refutation: 'Completion Stage aims to *dissolve* lateral *lalanā/rasanā* winds into *avadhūtī*, never return them outward.',
      },
    },
  },
  {
    id: 'vt-q203',
    number: 203,
    tier: 'Expert',
    subfield: 'subtle-body-six-dharmas',
    topic: 'Causal Pivot Between Svādhiṣṭhāna (Stage 3) and Abhisambodhi (Stage 4)',
    sourceAnchor: 'Ārya Nāgārjuna, Pañcakrama Ch. 3–4; Tsongkhapa’s Rim lnga gsal sgron',
    stem: 'Within the *Ārya Guhyasamāja* *Pañcakrama* sequence, what is the precise soteriological function of Stage 3 (*Svādhiṣṭhāna* / Impure Illusory Body) relative to Stage 4 (*Abhisambodhi* / Meaning Clear Light)?',
    options: [
      'Stage 3 is an optional decorative visualization practiced only after Stage 5 (*Yuganaddha*) is completed',
      'Stage 3 arises from the subtlest five-colored *prāṇa* of *Ālokopalabdhi* (paired with *exemplar* Clear Light) to serve as the substantial cause of Buddha’s *Rūpakāya*, which then dissolves directly into Stage 4 (*Meaning* Clear Light, the cause of *Dharmakāya*) before uniting in Stage 5',
      'Stage 3 permanently replaces Clear Light so the yogin never needs *śūnyatā* realization',
      'Stage 3 consists solely of reciting *Pāramitā* sutras aloud without subtle-body *prāṇa*',
    ],
    correctIndex: 1,
    correctExplanation:
      'In *Ārya Guhyasamāja*’s Completion architecture, after *exemplar* Clear Light (Stage 2) dissolves conceptual winds, the yogin emerges in reverse order into *Svādhiṣṭhāna* (Impure Illusory Body) woven from the subtlest five-light *prāṇa* of *ālokopalabdhi*. That radiant illusory body then enters Stage 4 (*Abhisambodhi*, Meaning Clear Light) to eradicate *kleśāvaraṇa* seeds, re-emerging as the Pure Illusory Body in *Yuganaddha* (Stage 5).',
    teachingTakeaway:
      '*Svādhiṣṭhāna* (Impure *Māyādeha*) → dissolves into *Abhisambodhi* (Meaning Clear Light) → re-emerges as *Yuganaddha* (Pure *Māyādeha* + Clear Light).',
    distractorAnalysis: {
      0: {
        trapName: 'Sequence Inversion Error',
        whyTempting: 'Assumes *Māyādeha* only appears at the very end.',
        refutation: 'Only the *Pure* Illusory Body belongs to Stage 5; the *Impure* Illusory Body is Stage 3 (*Svādhiṣṭhāna*).',
      },
      2: {
        trapName: 'Form-Without-Emptiness Trap',
        whyTempting: 'Reifies radiant deity-light as final enlightenment.',
        refutation: 'Without dissolving into Stage 4 *Abhisambodhi* (Meaning Clear Light), the Impure Illusory Body has not severed *avidyā* seeds.',
      },
      3: {
        trapName: 'Exoteric Reduction',
        whyTempting: 'Reads *svādhiṣṭhāna* ("self-consecration") purely metaphorically.',
        refutation: '*Pañcakrama* defines *Svādhiṣṭhāna* technically in terms of subtle *vāyu* and mirror-like *māyādeha*.',
      },
    },
  },
  {
    id: 'vt-q204',
    number: 204,
    tier: 'Advanced',
    subfield: 'subtle-body-six-dharmas',
    topic: 'Sgyu lus Mirror Practice & Dream Yoga Synergy for Bardo',
    sourceAnchor: 'Six Dharmas of Nāropa; Marpa & Milarepa’s Oral Instructions; Gyalwa Yangönpa',
    stem: 'In the *Six Dharmas of Nāropa*, why do Illusory Body (*sgyu lus*) instructions pair gazing at one’s deity-reflection in a mirror (while hearing praise and blame) with Dream Yoga (*rmi lam*) training?',
    options: [
      'To prove that the physical skull contains no brain tissue',
      'To summon external Vedic deities into household mirrors for fortune-telling',
      'To achieve complete amnesia during both sleep and waking life',
      'To train the mind to recognize waking sensory appearances, emotional reactions, and dream-forms alike as non-substantial *māyā* projections of wind-mind—directly preparing the subtle mental body (*yid lus*) for the *srid pa’i bar do*',
    ],
    correctIndex: 3,
    correctExplanation:
      'In Nāropa’s *Six Dharmas*, mirror practice deconstructs waking ego-reification (seeing one’s reflection praised or insulted as empty shimmer), while Dream Yoga trains the yogin to recognize dream-bodies as *māyā* and transform dream-phenomena at will. Together they forge contemplative mastery over the post-mortem mental body (*yid lus*) in the *bardo* of becoming.',
    teachingTakeaway:
      'Waking mirror-illusion (*sgyu lus*) + lucid dream-transformation (*rmi lam*) = direct rehearsal for navigating the *bardo* mental body.',
    distractorAnalysis: {
      0: {
        trapName: 'Anatomical Absurdity',
        whyTempting: 'Random somatic claim.',
        refutation: 'Mirror practice targets *epistemic reification*, not anatomy.',
      },
      1: {
        trapName: 'Prasenā Divination Confusion',
        whyTempting: 'Mirror divination (*prasenā* / *pra*) exists in Indic ritual texts.',
        refutation: 'In *Six Dharmas* Illusory Body yoga, the mirror is a philosophical catalyst for *māyā*-insight, not divination.',
      },
      2: {
        trapName: 'Amnesia Confabulation',
        whyTempting: 'Confuses non-conceptual awareness with forgetting.',
        refutation: 'Dream Yoga requires *hyper-lucid* mindfulness (*dran pa*) inside sleep, the opposite of amnesia.',
      },
    },
  },
  {
    id: 'vt-q205',
    number: 205,
    tier: 'Expert',
    subfield: 'subtle-body-six-dharmas',
    topic: 'Unifying Prāṇa (Srog ’dzin) and Apāna (Thur sel) at the Navel',
    sourceAnchor: 'Six Dharmas of Nāropa; Guhyasamāja Subtle Physiology; Kongtrul’s Treasury',
    stem: 'In *Anuttarayoga* subtle-wind physiology, why does *gtum mo* breath retention (*kumbhaka*) compress the descending *apāna* ("downward-clearing") wind upward and the upper *prāṇa* ("life-holding") wind downward specifically at the navel *nirmāṇacakra*?',
    options: [
      'Because *apāna* resides at the crown and *prāṇa* resides in the soles of the feet',
      'Because the navel is the only *cakra* recognized in *Hevajra* Tantra',
      'Because bringing upper *prāṇa* and lower *apāna* into collision at the navel hub forces winds out of lateral *lalanā/rasanā* into *avadhūtī*, igniting *caṇḍālī* heat to melt the crown *bindu* and loosen heart-center knots',
      'Because *kumbhaka* seeks to stop *samāna* ("fire-equalizing") wind permanently from digesting food',
    ],
    correctIndex: 2,
    correctExplanation:
      'Upper life-wind (*prāṇa*, chest/heart) and lower downward-clearing wind (*apāna*, pelvic floor) govern opposing vertical currents. In *gtum mo* vase-breath (*bum pa can*), pressing *prāṇa* down and drawing *apāna* up converges them at the navel *nirmāṇacakra* (home of *samāna* digestive/inner-fire wind), forcing wind into *avadhūtī* and kindling *caṇḍālī*.',
    teachingTakeaway:
      'Upper *prāṇa* pressed down + lower *apāna* drawn up = navel *samāna* ignition driving wind into *avadhūtī*.',
    distractorAnalysis: {
      0: {
        trapName: 'Anatomical Inversion',
        whyTempting: 'Swaps the standard *mūla-vāyu* loci.',
        refutation: '*Prāṇa* (*srog ’dzin*) abides in the heart/chest; *apāna* (*thur sel*) abides in the lower abdomen/pelvis.',
      },
      1: {
        trapName: 'Single-Cakra Reduction',
        whyTempting: 'Navel is central to *gtum mo* ignition.',
        refutation: '*Hevajra* maps four *cakras* (crown, throat, heart, navel) and *caṇḍālī* melts drops from the crown down through all four.',
      },
      3: {
        trapName: 'Anti-Samāna Error',
        whyTempting: 'Links *samāna* to digestion.',
        refutation: '*Samāna* ("fire-accompanying wind" at the navel) is *utilized* as the fiery catalyst for *caṇḍālī*, not destroyed.',
      },
    },
  },
  {
    id: 'vt-q206',
    number: 206,
    tier: 'Advanced',
    subfield: 'subtle-body-six-dharmas',
    topic: 'Cross-Tantric Provenance of the Six Dharmas of Nāropa',
    sourceAnchor: 'Nāropa, Vajrapada-sārasaṃgraha; Marpa’s Transmission; Mullin/Kragh Studies',
    stem: 'Text-historically, what makes Nāropa’s *Six Dharmas* (*Nā ro chos drug*) an extraordinary Indian–Tibetan Completion-Stage synthesis rather than a commentary on a single root tantra?',
    options: [
      'It weaves together *Caṇḍālī* and *Caturānanda* (primarily *Hevajra* / *Cakrasaṃvara* Mother Tantras), *Māyādeha* and *Prabhāsvara* (*Guhyasamāja* / *Pañcakrama* Father Tantra), and *Antarābhava* / *Saṃkrānti* (*Catuḥpīṭha* / *Vajraḍāka* cycles) into one cohesive yogic curriculum',
      'It combines *Vinaya* monastic codes with Confucian filial piety manuals',
      'It extracts all six yogas verbatim from *Vairocanābhisaṃbodhi Sūtra* (*Caryā* Tantra)',
      'It was composed originally in 15th-century Mongolia without Indian tantric sources',
    ],
    correctIndex: 0,
    correctExplanation:
      'Modern philology and Tibetan *chos ’byung* histories confirm that Nāropa and Marpa integrated distinct *Anuttarayoga* lineages into one experiential suite: *gtum mo* from *Hevajra/Cakrasaṃvara*, *sgyu lus* and *’od gsal* from *Ārya Guhyasamāja*’s *Pañcakrama*, and *rmi lam*, *bar do*, and *’pho ba* (*grong ’jug*) from *Catuḥpīṭha* and *Samputa/Vajraḍāka* cycles.',
    teachingTakeaway:
      'The *Six Dharmas of Nāropa* unify Mother-Tantra *gtum mo* bliss, Father-Tantra *māyādeha*/Clear Light, and *Catuḥpīṭha* *bardo*/transference.',
    distractorAnalysis: {
      1: {
        trapName: 'East Asian Conflation',
        whyTempting: 'Random external tradition.',
        refutation: 'Nāropa’s sources are purely Indo-Tibetan *Anuttarayoga* Tantras.',
      },
      2: {
        trapName: 'Lower-Tantra Attribution',
        whyTempting: '*Vairocanābhisaṃbodhi* is an early systematic tantra.',
        refutation: '*Caṇḍālī*, *māyādeha*, and *caturānanda* belong exclusively to *Anuttarayoga*, not *Caryā* Tantra.',
      },
      3: {
        trapName: 'Late-Origin Anachronism',
        whyTempting: 'Tibetan lineages spread to Mongolia later.',
        refutation: 'Nāropa (10th–11th c. India) and Marpa (11th c. Tibet) transmitted these directly from Indian *Anuttarayoga* sources.',
      },
    },
  },
  {
    id: 'vt-q207',
    number: 207,
    tier: 'Expert',
    subfield: 'subtle-body-six-dharmas',
    topic: 'Deep-Sleep Clear Light vs. Ordinary Unconscious Mūrcchā',
    sourceAnchor: 'Six Dharmas of Nāropa; Tsongkhapa & Pema Karpo on Sleep Clear Light',
    stem: 'If *Anuttarayoga* theory holds that all sentient beings pass through the subtle element-dissolutions into innate Clear Light during deep dreamless sleep every night, why does ordinary sleep fail to liberate them?',
    options: [
      'Because Clear Light manifests in deep sleep only for ordained monks',
      'Because deep sleep reverses the *nāḍīs* permanently out of the body',
      'Because sleeping humans do not possess an indestructible drop (*mi shigs pa’i thig le*) at the heart',
      'Because without prior *śamatha–vipaśyanā* and *guru*-guided *pratyabhijñā* (recognition) trained in waking Completion Stage, ordinary beings plunge into the pre-dawn dissolution clouded by thick *moha* stupor (*ma rig pa’i mun pa*) and fail to recognize Clear Light',
    ],
    correctIndex: 3,
    correctExplanation:
      'Both sleep and death naturally draw gross winds inward toward the heart, briefly exposing the subtlest ground consciousness (*gzhi’i ’od gsal*). Yet lacking meditative mindfulness (*dran pa*) and *śūnyatā*-wisdom, ordinary beings black out into dull ignorance (*moha*) just as they do at *ālokopalabdhi*; training in *rmi lam* and *’od gsal* turns unconscious blackout into lucid *dharmakāya* recognition.',
    teachingTakeaway:
      'Natural sleep exposes Clear Light in *potential*; trained meditative *recognition* (*ngos zin*) turns unconscious blackout into *Path Clear Light*.',
    distractorAnalysis: {
      0: {
        trapName: 'Clerical Restriction Error',
        whyTempting: 'Confuses institutional status with physiological universality.',
        refutation: 'Sleep and death dissolutions are universal biological-subtle processes shared by all sentient beings.',
      },
      1: {
        trapName: 'Anatomical Ejection Fantasy',
        whyTempting: 'Confuses dreamless sleep with *’pho ba* transference.',
        refutation: 'During sleep, winds withdraw *inward* to the heart—they do not leave the body.',
      },
      2: {
        trapName: 'Ontological Deprivation',
        whyTempting: 'Assumes only yogins have the subtle body.',
        refutation: 'Every sentient being possesses the heart *avadhūtī* and indestructible drop; training merely *activates* and recognizes them.',
      },
    },
  },
  {
    id: 'vt-q208',
    number: 208,
    tier: 'Expert',
    subfield: 'subtle-body-six-dharmas',
    topic: 'Triple Wrapping of Lateral Channels at the Heart Knot',
    sourceAnchor: 'Ārya Guhyasamāja Tradition; Tsongkhapa’s Sngags rim & Rim lnga gsal sgron',
    stem: 'In *Ārya Guhyasamāja* subtle-body anatomy, why is untying the heart *cakra* knot (*snying ga’i rtsa mdud*) treated as the decisive watershed between ordinary conceptual mind and death-like *Prabhāsvara*?',
    options: [
      'Because the heart is the only *cakra* with zero *nāḍī* intersections',
      'Because *lalanā* and *rasanā* coil three times (forming a tight sixfold constriction) around *avadhūtī* at the heart—guarding the indestructible drop and subtlest life-wind, so opening the heart knot releases full *prabhāsvara* during life',
      'Because untying the heart knot stops blood circulation permanently while alive',
      'Because the heart *cakra* belongs exclusively to *Kriyā* Tantra purification',
    ],
    correctIndex: 1,
    correctExplanation:
      'While channel-knots exist at crown, throat, navel, and secret centers (typically single folds), *Guhyasamāja* commentaries describe *lalanā* and *rasanā* wrapping three times around *avadhūtī* at the heart center—sealing the indestructible *bindu* and subtlest *prāṇa*. Untying the navel knot triggers *caṇḍālī* heat, but untying the triple heart knot unveils the full death-like Clear Light while alive.',
    teachingTakeaway:
      'Navel-knot opening sparks *gtum mo*; opening the triple-coiled heart knot unveils living *Prabhāsvara*.',
    distractorAnalysis: {
      0: {
        trapName: 'Zero-Intersection Error',
        whyTempting: 'Misreads "central emptiness" at the heart.',
        refutation: 'The heart *dharmacakra* has eight petals and the tightest *lalanā/rasanā* constriction in the body.',
      },
      2: {
        trapName: 'Cardiac Arrest Confusion',
        whyTempting: 'Takes "stopping heart-winds" as clinical cardiac arrest.',
        refutation: 'Subtle *prāṇa* gathering into *avadhūtī* suspends coarse karmic winds without causing biological death.',
      },
      3: {
        trapName: 'Tantra-Class Misplacement',
        whyTempting: 'Random class attribution.',
        refutation: 'Subtle channel-knot untying is the core physiological mechanism of *Anuttarayoga* Completion Stage.',
      },
    },
  },
  {
    id: 'vt-q209',
    number: 209,
    tier: 'Advanced',
    subfield: 'subtle-body-six-dharmas',
    topic: 'Kālacakra Daytime vs. Nighttime Visionary Signs in Pratyāhāra',
    sourceAnchor: 'Kālacakra Tantra Ch. 4–5; Vimalaprabhā; Anupamarakṣita’s Ṣaḍaṅgayoga',
    stem: 'How does the *Kālacakra Tantra*’s *Ṣaḍaṅgayoga* organize its ten visionary signs (*nimitta*) during *pratyāhāra* ("withdrawal") and *dhyāna* ("concentration") differently from *Guhyasamāja*’s eight death-dissolution signs?',
    options: [
      '*Kālacakra* rejects all luminous signs and allows only auditory bells',
      '*Kālacakra* places the ten signs strictly inside *Kriyā* Tantra fasting rites',
      '*Kālacakra* teaches that the ten signs are external weather forecasts for Śambhala’s crops',
      '*Kālacakra* distinguishes four "nighttime" signs practiced in total darkness (smoke, mirage, fireflies, butter-lamp) from six "daytime" cloudless-sky signs (flame, moon, sun, *Rāhu*, lightning, blue *bindu*)—revealing *śūnyatābimba* without requiring death-like unconsciousness',
    ],
    correctIndex: 3,
    correctExplanation:
      'In *Kālacakra*’s *Ṣaḍaṅgayoga*, withdrawing senses from external objects (*pratyāhāra*) in a dark room reveals four initial signs (smoke, mirage, fireflies, lamp-glow), while gazing into a cloudless sky (*dhyāna* / daytime yoga) reveals six radiant signs (flame, moon, sun, *Rāhu* eclipse-disk, lightning, *bindu*)—yielding the *śūnyatābimba* (Empty Form) directly in open awareness.',
    teachingTakeaway:
      '*Kālacakra*’s 4 dark-retreat signs + 6 open-sky signs manifest *śūnyatābimba* ("Empty Form") via sensory withdrawal.',
    distractorAnalysis: {
      0: {
        trapName: 'Iconoclastic Sound-Only Error',
        whyTempting: 'Confuses *Kālacakra* with *nāda*-only yoga.',
        refutation: 'Visual *nimittas* culminating in *śūnyatābimba* are the signature hallmark of *Kālacakra* *pratyāhāra/dhyāna*.',
      },
      1: {
        trapName: 'Kriyā Fast Attribution',
        whyTempting: 'Dark retreats involve strict seclusion.',
        refutation: '*Ṣaḍaṅgayoga* is the pinnacle Completion Stage of *Non-Dual Anuttarayoga* (*Kālacakra*).',
      },
      2: {
        trapName: 'Meteorological Literalism',
        whyTempting: 'External *Kālacakra* (Ch. 1) covers astronomy and calendars.',
        refutation: 'The ten *nimittas* in Ch. 4–5 are *internal* subtle-body signs perceived when *prāṇa* enters *avadhūtī*.',
      },
    },
  },
  {
    id: 'vt-q210',
    number: 210,
    tier: 'Expert',
    subfield: 'subtle-body-six-dharmas',
    topic: 'Four Wind-Actions of Vase-Breath (Bum pa can / Kumbhaka)',
    sourceAnchor: 'Six Dharmas of Nāropa; Pema Karpo & Tsongkhapa’s Gtum mo Commentaries',
    stem: 'In classical Tibetan *gtum mo* manuals teaching *bum pa can* ("vase-breath" *kumbhaka*), what four sequential wind-actions unite upper and lower *vāyus* at the navel without causing physical wind-disorder (*rlung nad*)?',
    options: [
      'Drawing in (*rngub pa* / *’gengs pa*), filling/pressing down (*dgang ba*), holding/equalizing at the navel (*gzhil ba*), and gently projecting/dissolving upward (*’phen pa*) into *avadhūtī*',
      'Hyperventilating rapidly, shouting *phaṭ* 100 times, jumping up, and lying flat',
      'Holding the breath purely in the nasal sinuses while clenching the jaw forcefully',
      'Exhaling completely and refusing to inhale for three minutes',
    ],
    correctIndex: 0,
    correctExplanation:
      'Classical *gtum mo* manuals specify four precise stages of gentle *kumbhaka*: smoothly inhaling upper wind downward (*rngub/’gengs*), filling the lower abdomen like a pot while gently raising lower *apāna* (*dgang*), stabilizing/holding the unified winds in equilibrium at the navel *a-śad* (*gzhil*), and releasing/directing subtle wind up *avadhūtī* (*’phen*)—preventing violent strain (*rlung* imbalance).',
    teachingTakeaway:
      'Draw in → Fill/converge → Hold in balance at navel → Project upward: the four gentle mechanics of *bum pa can* (*kumbhaka*).',
    distractorAnalysis: {
      1: {
        trapName: 'Hyperventilation Misconception',
        whyTempting: 'Modern breathwork (*e.g.*, Wim Hof) uses rapid hyperventilation.',
        refutation: 'Traditional *gtum mo* *kumbhaka* is slow, gentle, and centered in subtle stillness (*gzhil ba*), avoiding agitated hyperventilation.',
      },
      2: {
        trapName: 'Sinus-Tension Error',
        whyTempting: 'Beginners hold tension in the head and chest.',
        refutation: 'Holding tension in the head causes *rlung* disorders; the breath is settled softly below the navel.',
      },
      3: {
        trapName: 'Apneic Force Trap',
        whyTempting: 'Assumes longer breath-deprivation equals deeper yoga.',
        refutation: '*Bum pa can* is an *internalized retention* (*antar-kumbhaka*) converging *prāṇa* and *apāna*, not hypoxic strain.',
      },
    },
  },
  {
    id: 'vt-q211',
    number: 211,
    tier: 'Advanced',
    subfield: 'subtle-body-six-dharmas',
    topic: 'Six Dharmas of Niguma (Ni gu chos drug) Organic Tree Metaphor',
    sourceAnchor: 'Shangpa Kagyü Tradition; Niguma’s Six Dharmas; Jamgön Kongtrul’s Treasury of Instructions',
    stem: 'How does the Indian *ḍākinī* master Niguma (founder of the Shangpa Kagyü *Ni gu chos drug*) structure the *Six Dharmas* differently from Nāropa’s sequential pedagogy through her famous "tree" metaphor?',
    options: [
      'She discards *caṇḍālī* and *māyādeha* completely and keeps only *’pho ba*',
      'She teaches that the six yogas apply only to trees and plant spirits',
      'She maps *caṇḍālī* (inner heat) as the *root*, *māyādeha* (illusory body) as the *trunk*, *svapna* (dream yoga) as the *branches*, *prabhāsvara* (clear light) as the *flowers*, and *’pho ba* / *bar do* as the *fruits*, stressing effortless "uncontrived" (*ma bcos*) *Mahāmudrā* integration',
      'She replaces all subtle-body visualization with strict *Vaibhāṣika* atomic analysis',
    ],
    correctIndex: 2,
    correctExplanation:
      'Transmitted to Khyungpo Naljor in 11th-century India, Niguma’s *Six Dharmas* (*Ni gu chos drug*) organize the identical *Anuttarayoga* yogas organically: *gtum mo* as root, *sgyu lus* as trunk, *rmi lam* as branches, *’od gsal* as flowers, and *’pho ba* / *bar do* as fruits—distinctively coupling them with immediate "Three Words of Uncontrived Release" (*rang grol*) akin to Essence *Mahāmudrā*.',
    teachingTakeaway:
      'Niguma’s *Six Dharmas* (Shangpa Kagyü) arrange the six yogas as a living tree—root (*gtum mo*) to fruit (*’pho ba* / *bar do*)—infused with uncontrived *Mahāmudrā*.',
    distractorAnalysis: {
      0: {
        trapName: 'Partial Deletion Error',
        whyTempting: 'Assumes Niguma taught a completely unrelated list.',
        refutation: 'Niguma’s six dharmas share the core six practices with Nāropa, reorganized in a distinctive Shangpa synthesis.',
      },
      1: {
        trapName: 'Animistic Misreading',
        whyTempting: 'Takes "root/trunk/branches" literally.',
        refutation: 'The tree is a pedagogical metaphor showing organic interdependence among the six contemplative stages.',
      },
      3: {
        trapName: 'Abhidharma Substitution',
        whyTempting: 'Random scholastic school.',
        refutation: 'Niguma was an *Anuttarayoga* *ḍākinī*-master transmitting *Cakrasaṃvara*/Completion Stage yogas.',
      },
    },
  },
  {
    id: 'vt-q212',
    number: 212,
    tier: 'Expert',
    subfield: 'subtle-body-six-dharmas',
    topic: 'Ground, Path, and Fruit Clear Light (Gzhi, Lam, ’Bras bu’i ’od gsal)',
    sourceAnchor: 'Six Dharmas of Nāropa; Guhyasamāja Tradition; Pema Karpo & Longchenpa Resonances',
    stem: 'In Indo-Tibetan Clear Light (*prabhāsvara* / *’od gsal*) epistemology, what distinguishes **Ground Clear Light** (*gzhi’i ’od gsal*), **Path Clear Light** (*lam gyi ’od gsal*), and **Fruition Clear Light** (*’bras bu’i ’od gsal*)?',
    options: [
      'Ground belongs to rocks, Path belongs to roads, and Fruition belongs to monastic harvests',
      'Ground Clear Light is the innate luminous-empty mind exposed naturally at death or deep sleep; Path Clear Light is the yogin’s cultivated recognition of *prabhāsvara* united with *śūnyatā* in meditation; Fruition Clear Light is their inseparable union (*yuganaddha*) as permanent *Dharmakāya* Buddhahood',
      'Ground Clear Light exists only after taking *bodhisattva* vows, while Path Clear Light occurs only in *Saṃsāra*',
      'All three are identical in every respect, making meditation completely unnecessary',
    ],
    correctIndex: 1,
    correctExplanation:
      'The triad of Ground, Path, and Fruit (*gzhi lam ’bras bu*) structures *Anuttarayoga* Clear Light pedagogy: *gzhi* is the universal empty-luminous nature present in every being (briefly uncovered at death/sleep); *lam* is recognizing and stabilizing it through *Completion Stage* / *Mahāmudrā*; *’bras bu* is the irreversible exhaustion of *āvaraṇas* in *Yuganaddha* Buddhahood.',
    teachingTakeaway:
      'Ground (*gzhi*) = universal innate nature; Path (*lam*) = yogic recognition; Fruit (*’bras bu*) = irreversible *Dharmakāya* stabilization.',
    distractorAnalysis: {
      0: {
        trapName: 'Literal Agrarian Misreading',
        whyTempting: 'Takes "ground, path, fruit" in ordinary physical terms.',
        refutation: '*Gzhi-lam-’bras bu* is standard Buddhist philosophical syntax for ontological basis, contemplative method, and soteriological culmination.',
      },
      2: {
        trapName: 'Vow-Conditional Ontology',
        whyTempting: 'Ties innate mind-nature to ritual ordination.',
        refutation: 'Ground Clear Light (*gzhi*) is innate to all sentient minds prior to any vow.',
      },
      3: {
        trapName: 'Quietist Collapse',
        whyTempting: 'Overstates non-duality by erasing *lam* (path).',
        refutation: 'Though Ground and Fruit share the same *dharmatā* essence, Path training is indispensable to remove *āgantukamala* (adventitious obscurations).',
      },
    },
  },
  {
    id: 'vt-q213',
    number: 213,
    tier: 'Expert',
    subfield: 'mahasiddha-sahajayana',
    topic: 'Saraha’s Trilogy of Dohās (King, Queen, and People Dohākoṣas)',
    sourceAnchor: 'Saraha, Dohākoṣatraya (Rāja-, Devī-, and Jana-dohākoṣa; Jackson 2004)',
    stem: 'In the Tibetan *Tengyur* preservation of Saraha’s *Trilogy of Dohās* (the *People*, *Queen*, and *King Dohākoṣas*, correlated with Body, Speech, and Mind cycles), how do these three poetic cycles tailor *Sahajayāna* instruction?',
    options: [
      'Addressing ordinary householders/ascetics (*People*), royal court tantrikas (*Queen*), and sovereign contemplative awareness (*King*), all three dismantle external ritualism and conceptual *kalpanā* while escalating from fierce social satire toward subtle *sahaja* non-duality of bliss and emptiness',
      'They teach three incompatible religions—Vedic, Jain, and Buddhist—for different castes',
      'Only the *King Dohās* mention *sahaja*, while the *People Dohās* teach *Vaibhāṣika* meditation',
      'They consist solely of administrative tax lists for Pāla-dynasty monasteries',
    ],
    correctIndex: 0,
    correctExplanation:
      'Saraha’s *Dohākoṣa* trilogy (*People*, *Queen*, *King*—corresponding in Tibetan commentaries to *kāya, vāk, citta* cycles) progressively refines one *Sahajayāna* insight: the *People Dohās* famously lampoon Brahmins, ascetics, and bookish monks to point homeward to *sahaja*, while the *Queen* and *King* cycles deepen into non-dual *yuganaddha*, guru devotion, and effortless *dharmakāya* resting.',
    teachingTakeaway:
      'Saraha’s *People–Queen–King Dohā* trilogy adapts one *Sahaja* awakening message across social satire, subtle *upāya*, and sovereign *dharmatā*.',
    distractorAnalysis: {
      1: {
        trapName: 'Syncretic Poly-Religion Error',
        whyTempting: 'Saraha mentions Brahmins and naked Jain-style ascetics.',
        refutation: 'Saraha *satirizes* external Vedic/Jain/literalist practices precisely to assert non-dual Buddhist *sahaja*.',
      },
      2: {
        trapName: 'Cycle-Separation Misreading',
        whyTempting: 'Assumes each cycle belongs to a different vehicle.',
        refutation: 'The *People’s Dohās* (*Dohākoṣagīti*) explicitly celebrate *sahaja* ("co-emergent") from start to finish.',
      },
      3: {
        trapName: 'Bureaucratic Fantasy',
        whyTempting: 'Misreads "King/Queen" as secular Pāla records.',
        refutation: 'These are mystical Apabhraṃśa *dohā* couplets preserved in the *Bstan ’gyur* under Tantric *upadeśa*.',
      },
    },
  },
  {
    id: 'vt-q214',
    number: 214,
    tier: 'Expert',
    subfield: 'mahasiddha-sahajayana',
    topic: 'Maitrīpa’s Pañcākāra & Sahaja Five-Wisdom Integration',
    sourceAnchor: 'Maitrīpa (Advayavajra), Pañcākāra & Dharmadhātudarśanopāya (Advayavajrasaṃgraha)',
    stem: 'In *Pañcākāra* ("Five Aspects") inside the *Advayavajrasaṃgraha*, how does Maitrīpa bridge *Anuttarayoga*’s Five-Buddha *maṇḍala* with *Essence Mahāmudrā*’s direct realization of mind’s nature?',
    options: [
      'He abolishes the Five Buddha Families and replaces them with five material elements',
      'He identifies Akṣobhya with eternal *Puruṣa* and Vairocana with *Prakṛti*',
      'He restricts the Five Buddhas exclusively to outer *Kriyā* painting',
      'He correlates the five *skandhas* and five Buddha-families (*Vairocana, Akṣobhya, Ratnasambhava, Amitābha, Amoghasiddhi*) with the five wisdoms (*dharmadhātu, ādarśa, samatā, pratyavekṣaṇā, kṛtyānuṣṭhāna*) as spontaneous non-dual aspects of *sahaja* awareness itself—needing no reifying external ritual',
    ],
    correctIndex: 3,
    correctExplanation:
      'Far from rejecting *Anuttarayoga* *maṇḍala* structure, Maitrīpa’s *Pañcākāra* distills the five *skandhas*, five *kleśas*, five elements, and Five Tathāgatas directly into the five wisdom-aspects of non-dual *tathatā* / *Mahāmudrā*—showing how *pañcabuddha* ontology lives immediately inside ordinary embodied awareness when *kalpanā* ceases.',
    teachingTakeaway:
      'Maitrīpa’s *Pañcākāra* internalizes the entire Five-Buddha *maṇḍala* as five natural wisdom-facets of *sahaja* awareness.',
    distractorAnalysis: {
      0: {
        trapName: 'Materialist Reduction',
        whyTempting: 'Ignores *Mahāmudrā*’s Tantric scaffolding.',
        refutation: 'Maitrīpa explicitly preserves the Five Tathāgatas and transforms them into wisdom-aspects of *mahāsukha–śūnyatā*.',
      },
      1: {
        trapName: 'Sāṃkhya Projection',
        whyTempting: 'Pairs dualistic cosmic principles.',
        refutation: '*Pañcākāra* is strictly non-dual Buddhist *śūnyatā* and *buddha-jñāna*.',
      },
      2: {
        trapName: 'Externalization Error',
        whyTempting: 'Assumes *Mahāmudrā* despises all *maṇḍala* symbolism.',
        refutation: 'Maitrīpa’s *Advayavajrasaṃgraha* unites Sanskrit *Anuttarayoga* *maṇḍala* theory with *amanasikāra* *Mahāmudrā*.',
      },
    },
  },
  {
    id: 'vt-q215',
    number: 215,
    tier: 'Advanced',
    subfield: 'mahasiddha-sahajayana',
    topic: 'Maitrīpa’s Tattvaratnāvalī: Māyopamādvaya vs. Apratiṣṭhāna',
    sourceAnchor: 'Maitrīpa, Tattvaratnāvalī (Advayavajrasaṃgraha); Mathes (2015)',
    stem: 'In his famous doxographical treatise *Tattvaratnāvalī* ("Garland of Jewels of Reality"), why does Maitrīpa divide Madhyamaka into *Māyopamādvayavāda* and *Sarvadharmāpratiṣṭhānavāda*, and which does he place at the summit for *Mahāmudrā*?',
    options: [
      'He places *Māyopamādvayavāda* above *Apratiṣṭhāna* because illusions are made of solid atoms',
      'He elevates *Sarvadharmāpratiṣṭhānavāda* ("non-abiding of all dharmas") above *Māyopamādvayavāda* ("illusion-like non-duality"), because even the subtle reification of an illusion-like mind or appearance must be relinquished for uncontrived *Mahāmudrā*',
      'He rejects both divisions of Madhyamaka in favor of *Vaibhāṣika* eternalism',
      'He defines *Apratiṣṭhāna* as physical homelessness without meditation',
    ],
    correctIndex: 1,
    correctExplanation:
      'In *Tattvaratnāvalī*, Maitrīpa distinguishes *Māyopamādvayavāda* (aligned with Śāntarakṣita/Kamalaśīla’s Yogācāra-Madhyamaka synthesis, which still affirms non-dual illusion-like cognition conventionally/reflexively) from *Sarvadharmāpratiṣṭhānavāda* (aligned with Candrakīrti’s radical non-abiding). Maitrīpa crowns *Apratiṣṭhāna* as the exact philosophical ground of *amanasikāra* *Mahāmudrā*.',
    teachingTakeaway:
      'Maitrīpa’s *Tattvaratnāvalī*: *Sarvadharmāpratiṣṭhānavāda* ("nothing whatsoever established/abiding") outranks *Māyopamādvaya* as the bedrock of *Mahāmudrā*.',
    distractorAnalysis: {
      0: {
        trapName: 'Doxographical Reversal',
        whyTempting: 'Both sound sophisticated and non-dual.',
        refutation: 'Maitrīpa explicitly ranks *Sarvadharmāpratiṣṭhānavāda* highest because it drops even subtle *svasaṃvedana* reification.',
      },
      2: {
        trapName: 'Hīnayāna Regression',
        whyTempting: '*Tattvaratnāvalī* does survey *Śrāvakayāna* (*Vaibhāṣika*/*Sautrāntika*) first.',
        refutation: 'It surveys *Śrāvakayāna* and *Yogācāra* only as lower rungs ascending to *Apratiṣṭhāna* Madhyamaka and *Mantranaya*.',
      },
      3: {
        trapName: 'Etymological Literalism',
        whyTempting: 'Translates *apratiṣṭhāna* ("non-abiding") socially.',
        refutation: 'It denotes *ontological/epistemic* non-fixation on any extreme (*sat, asat, ubhaya, anubhaya*).',
      },
    },
  },
  {
    id: 'vt-q216',
    number: 216,
    tier: 'Expert',
    subfield: 'mahasiddha-sahajayana',
    topic: 'Tilopa’s Gaṅgā-Mahāmudrā: Hollow Bamboo & Cutting the Root',
    sourceAnchor: 'Tilopa, Mahāmudropadeśa (Gaṅgā-Mahāmudrā / Phyag rgya chen po’i man ngag)',
    stem: 'In Tilopa’s *Mahāmudropadeśa* ("Ganges Mahāmudrā", delivered to Nāropa), what contemplative point is conveyed by the paired metaphors of "a hollow bamboo stalk" (*smyug ma*) and "cutting the root of a tree"?',
    options: [
      'A hollow bamboo requires forceful hyperventilation, while cutting the root means abandoning moral compassion',
      'The metaphors instruct disciples to live in bamboo forests and cut timber for monasteries',
      'Holding the subtle body transparent and unobstructed like hollow bamboo allows conceptual knots to relax, while recognizing mind’s luminous-empty root directly severs all ten thousand branches of *kleśa* simultaneously rather than trimming leaves one by one',
      'They argue that *Mahāmudrā* has a solid woody core (*svabhāva*) inside an empty bark',
    ],
    correctIndex: 2,
    correctExplanation:
      'Tilopa’s *Gaṅgā-Mahāmudrā* integrates somatic ease with direct insight: keeping body-mind open and unblocked like a hollow reed/bamboo prevents forceful manipulation of *prāṇa*, while direct recognition of *citta-dharmatā* ("cutting the root") collapses the entire canopy of *saṃsāric* habits at once without piecemeal suppression.',
    teachingTakeaway:
      'Hollow bamboo = effortless unblocked presence; cutting the root = recognizing mind’s empty nature rather than trimming *kleśas* piecemeal.',
    distractorAnalysis: {
      0: {
        trapName: 'Forceful-Breath / Antinomian Misreading',
        whyTempting: 'Reads "bamboo" as a breathing pipe and "root-cutting" as moral rejection.',
        refutation: 'Tilopa explicitly teaches resting *without contrivance*; cutting the root means severing *avidyā* at its source.',
      },
      1: {
        trapName: 'Ecological Literalism',
        whyTempting: 'Ignores Indic poetic convention.',
        refutation: 'Both are classic *upadeśa* contemplative similes in Tibetan *Bstan ’gyur* *Mahāmudrā* poetry.',
      },
      3: {
        trapName: 'Essentialist Core Trap',
        whyTempting: 'Confuses "root of mind" with a permanent *Ātman* core.',
        refutation: 'Bamboo is specifically *hollow* inside—representing *śūnyatā*, not a solid *svabhāva* pith.',
      },
    },
  },
  {
    id: 'vt-q217',
    number: 217,
    tier: 'Advanced',
    subfield: 'mahasiddha-sahajayana',
    topic: 'Saraha’s Dehe Tīrtha: Interiorizing Gaṅgā, Yamunā, and Prayāga',
    sourceAnchor: 'Saraha’s Dohākoṣa; Hevajra Tantra I.vii (24 Pīṭhas Internalized)',
    stem: 'When Saraha and the *Caryāgīti* poets sing "Within this very body are the Gaṅgā and Yamunā, here Prayāga and Banaras, here the Moon and Sun," what twin Brahmanical institutions are they subverting simultaneously?',
    options: [
      'Greek astrology and Chinese alchemy',
      'Agricultural irrigation canals in Bengal',
      'Buddhist *bodhicitta* and *ahiṃsā* ethics',
      'External ritual bathing at sacred *tīrtha* confluences (exclusively policed by Brahmin priests) and external *pīṭha* pilgrimages—re-mapping them onto *lalanā*, *rasanā*, and their *avadhūtī* confluence inside any human body regardless of caste',
    ],
    correctIndex: 3,
    correctExplanation:
      'In medieval India, sacred *tīrthas* (Prayāga’s confluence of Gaṅgā and Yamunā) and *varṇa*-regulated pilgrimage shrines required wealth, leisure, and ritual purity. *Sahajayāna* songs interiorize *Gaṅgā* (*lalanā*), *Yamunā* (*rasanā*), and *Prayāga* (their convergence into central *avadhūtī*) directly inside the practitioner’s body—democratizing awakening across caste and gender.',
    teachingTakeaway:
      '*Dehe Tīrtha* ("pilgrimage inside the body"): *lalanā* + *rasanā* → *avadhūtī* replaces Brahmin-policed external sacred rivers.',
    distractorAnalysis: {
      0: {
        trapName: 'Cross-Cultural Anachronism',
        whyTempting: 'Random external traditions.',
        refutation: 'Gaṅgā, Yamunā, Prayāga, and Kāśī are specifically North Indian Brahmanical *tīrthas*.',
      },
      1: {
        trapName: 'Hydraulic Literalism',
        whyTempting: 'Bengal had river-delta agriculture.',
        refutation: 'This is classic *sandhābhāṣā* / *dohā* interiorization of sacred geography into subtle *nāḍīs*.',
      },
      2: {
        trapName: 'Buddhist Self-Negation Error',
        whyTempting: 'Saraha critiques monastic literalism too.',
        refutation: 'Saraha never rejects *bodhicitta* or *karuṇā*—he mocks external ritualism devoid of *bodhicitta* and *sahaja*.',
      },
    },
  },
  {
    id: 'vt-q218',
    number: 218,
    tier: 'Expert',
    subfield: 'mahasiddha-sahajayana',
    topic: 'Kāṇha’s Caryāgīti Ḍombī & Chess (Caturāṅga) Allegories',
    sourceAnchor: 'Kāṇha (Kṛṣṇācārya), Caryāgīti #10 & #12; Munidatta’s Sanskrit Commentary',
    stem: 'In Kāṇha’s Old Bengali/Apabhraṃśa *Caryāgīti* songs (#10, #12), why does the poet depict himself as a *kāpālika* marrying an untouchable *Ḍombī* ("outside the city stands your hut") and playing a game of chess (*caturāṅga*)?',
    options: [
      'To encode *Sahajayāna* realization in *sandhābhāṣā*: the untouchable *Ḍombī* (inaccessible to orthodox Brahmins) embodies *Nairātmyā* / *avadhūtī* non-dual wisdom, while sweeping away the chess pieces (*pañcaskandha* and *kleśas*) signifies checkmating dualistic existence into *sahaja*',
      'To endorse secular gambling and hereditary caste endogamy',
      'To instruct monks how to earn money playing board games in royal courts',
      'To mock *Prajñāpāramitā* emptiness as a childish game',
    ],
    correctIndex: 0,
    correctExplanation:
      'As Munidatta’s Sanskrit *Caryāgītikoṣa* commentary confirms, Kāṇha’s *Ḍombī* ("living outside the city" of ordinary *saṃsāra*/caste-orthodoxy, untouched by Brahmins) symbolizes *Nairātmyā* (*avadhūtī* non-duality). In Song #12, the *caturāṅga* chessboard represents the four elements/aggregates, and capturing the opponent’s king with compassion and wisdom signifies attaining *sahaja* liberation.',
    teachingTakeaway:
      'In Kāṇha’s *Caryāgīti*, the outcaste *Ḍombī* = *Nairātmyā/avadhūtī*; checkmating the *caturāṅga* board = dissolving dualistic *skandhas* and *kleśas*.',
    distractorAnalysis: {
      1: {
        trapName: 'Secular Endogamy Trap',
        whyTempting: 'Takes "marriage" and "chess" literally.',
        refutation: 'Marrying an outcaste *Ḍombī* *shatters* caste endogamy, and the song uses classic *kāpālika* *sandhābhāṣā*.',
      },
      2: {
        trapName: 'Monastic Fundraising Myth',
        whyTempting: 'Misses the poetic genre.',
        refutation: '*Vinaya* forbids gambling for gain; Kāṇha’s chess is strictly an esoteric *yogic* allegory.',
      },
      3: {
        trapName: 'Anti-Prajñā Misreading',
        whyTempting: 'Misinterprets *siddha* playfulness (*līlā*).',
        refutation: 'The *Ḍombī* *is* *Nairātmyā*—the very personification of *Prajñāpāramitā* emptiness.',
      },
    },
  },
  {
    id: 'vt-q219',
    number: 219,
    tier: 'Advanced',
    subfield: 'mahasiddha-sahajayana',
    topic: 'Maitrīpa’s Sekanirdeśa: Bridging Abhiṣeka, Mudrās & Sahajānanda',
    sourceAnchor: 'Maitrīpa, Sekanirdeśa & Sekanirdeśapañjikā (Rāmapāla); Isaacson & Sferra (2014)',
    stem: 'Why is Maitrīpa’s *Sekanirdeśa* ("Instruction on Consecration") decisive evidence against the claim that *Sahajayāna* *Mahāmudrā* rejected Tantric *abhiṣeka* and *mudrā* theory?',
    options: [
      'Because *Sekanirdeśa* bans all four *abhiṣekas* as *Kriyā* superstition',
      'Because *Sekanirdeśa* teaches only Pāramitā *śamatha* without mentioning *Hevajra* or bliss',
      'Because Maitrīpa systematically correlates the four *abhiṣekas* (especially the Third and Fourth), the four *mudrās* (*karma, dharma, mahā, samaya*), and the four moments (*vicitra, vipāka, vimarda, vilakṣaṇa*) to locate *Mahāmudrā* at the pinnacle of *sahajānanda*',
      'Because Maitrīpa wrote *Sekanirdeśa* strictly as a *Sarvāstivāda* *abhidharma* manual',
    ],
    correctIndex: 2,
    correctExplanation:
      'Far from divorcing *Mahāmudrā* from *Anuttarayoga*, Maitrīpa’s *Sekanirdeśa* (commented upon by Rāmapāla) weaves *Hevajra*’s four *mudrās*, four blisses, and four moments directly into the *abhiṣeka* framework—defining *mahāmudrā* as the non-dual gnosis of *yuganaddha* arising in the *vilakṣaṇa* / *sahajānanda* culmination.',
    teachingTakeaway:
      'Maitrīpa’s *Sekanirdeśa* proves Indian *Mahāmudrā* was rooted inside *Anuttarayoga* *abhiṣeka* and *caturmudrā* theory.',
    distractorAnalysis: {
      0: {
        trapName: 'Anti-Ritualist Projection',
        whyTempting: 'Some *dohās* mock empty ritualism.',
        refutation: '*Sekanirdeśa* literally means "Instruction on Tantric Consecration (*seka/abhiṣeka*)."',
      },
      1: {
        trapName: 'Exoteric Erasure',
        whyTempting: 'Projects later *Sūtra-Mahāmudrā* debates back onto Maitrīpa.',
        refutation: 'Maitrīpa explicitly engages *Hevajra* bliss, moments, and *caturmudrā* in *Sekanirdeśa*.',
      },
      3: {
        trapName: 'Abhidharma Anachronism',
        whyTempting: 'Random earlier school.',
        refutation: 'Maitrīpa was an 11th-century *Apratiṣṭhāna* Mādhyamika and *Siddha*.',
      },
    },
  },
  {
    id: 'vt-q220',
    number: 220,
    tier: 'Expert',
    subfield: 'mahasiddha-sahajayana',
    topic: 'Dakpo Tashi Namgyal’s Moonbeams: Why "Non-Meditation" Presupposes Training',
    sourceAnchor: 'Dakpo Tashi Namgyal, Moonbeams of Mahāmudrā (Phyag chen zla ba’i ’od zer)',
    stem: 'In Dakpo Tashi Namgyal’s authoritative Kagyü treatise *Moonbeams of Mahāmudrā*, how does he prevent beginners from abusing the Fourth Yoga ("Non-Meditation", *sgom med*) or Tilopa’s directive "Do not meditate" (*ma bsgom*) as an excuse to quit formal practice?',
    options: [
      'He declares Tilopa’s *ma bsgom* to be a translation error that should be ignored',
      'He distinguishes ordinary untrained laziness from *sgom med*—explaining that "non-meditation" means the *exhaustion of effortful dualistic meditativeness* only *after* stabilizing *śamatha* (*rtse gcig*), seeing *śūnyatā* (*spros bral*), and integrating appearances (*ro gcig*)',
      'He insists *sgom med* applies only while physically running or shouting',
      'He limits *Mahāmudrā* exclusively to memorized debate logic without quiet sitting',
    ],
    correctIndex: 1,
    correctExplanation:
      '*Moonbeams of Mahāmudrā* carefully defends Gampopa’s Four Yogas: beginners *must* cultivate deliberate *śamatha* (One-Pointedness, *rtse gcig*) and analytical/experiential *vipaśyanā* (Simplicity, *spros bral*). Only after One Taste (*ro gcig*) matures does dualistic effort ("meditator meditating on an object") dissolve naturally into *sgom med* ("Non-Meditation")—continuous effortless wisdom.',
    teachingTakeaway:
      'In *Moonbeams*, "Non-Meditation" (*sgom med*) is not *zero* practice—it is *post-effort* mastery where dualistic meditator–object division vanishes.',
    distractorAnalysis: {
      0: {
        trapName: 'Scriptural Dismissal',
        whyTempting: 'Avoids explaining a paradoxical phrase.',
        refutation: 'Tilopa’s *ma bsgom* is revered across all Kagyü lineages and thoroughly harmonized in *Moonbeams*.',
      },
      2: {
        trapName: 'Kinetic Caricature',
        whyTempting: 'Confuses eccentric *siddha* anecdotes with systematic *bhāvanā*.',
        refutation: '*Moonbeams* provides meticulous seated posture, gaze, and *śamatha* instructions.',
      },
      3: {
        trapName: 'Scholastic-Only Distortion',
        whyTempting: 'Overcorrects toward debate.',
        refutation: '*Moonbeams* centers on direct contemplative *śamatha–vipaśyanā* and *ngo sprod* pointing-out.',
      },
    },
  },
  {
    id: 'vt-q221',
    number: 221,
    tier: 'Advanced',
    subfield: 'mahasiddha-sahajayana',
    topic: 'Lama Zhang’s Dkar po chig thub & Later Kagyü Scholastic Defense',
    sourceAnchor: 'Lama Zhang (Zhang Tshal pa); Sakya Paṇḍita’s Sdom gsum rab dbye; 8th Karmapa Mikyö Dorje',
    stem: 'How did later Kagyü masters (such as the 8th Karmapa Mikyö Dorje and Dakpo Tashi Namgyal) respond to Sakya Paṇḍita’s fierce critique of Lama Zhang’s *dkar po chig thub* ("self-sufficient white panacea")?',
    options: [
      'They abandoned Gampopa and *Mahāmudrā* completely and converted to Sakya *Lam ’bras*',
      'They acknowledged that reckless anti-virtue or anti-tantric distortions must be rejected, while defending authentic *dkar po chig thub* as pointing to *Prajñāpāramitā* / *bodhicitta* emptiness-awareness—the single vital root (*chig thub*) that animates ethical *pāramitās* and tantric yogas without replacing them',
      'They claimed *dkar po chig thub* meant consuming white herbal medicine instead of meditating',
      'They argued that Lama Zhang had actually translated the *Lotus Sūtra* from Chinese',
    ],
    correctIndex: 1,
    correctExplanation:
      'Sakya Paṇḍita targeted *dkar po chig thub* (especially popularized by Lama Zhang) for sounding like Hwa shang’s Chan quietism that bypassed *abhiṣeka*, vows, and gradual *upāya*. Later Kagyü exegetes (*Mikyö Dorje*, *Dakpo Tashi Namgyal*, *Padma Karpo*) clarified that *dkar po chig thub* means mind’s luminous-empty *bodhicitta* is the indispensable "white root" empowering all virtues—never an excuse to neglect ethics or vows.',
    teachingTakeaway:
      'Later Kagyü defended *dkar po chig thub* not as anti-ethical quietism, but as *bodhicitta*-*prajñā* illuminating all *pāramitās* and tantras.',
    distractorAnalysis: {
      0: {
        trapName: 'Lineage Surrender Myth',
        whyTempting: 'Assumes Sakya Paṇḍita silenced Kagyü *Mahāmudrā*.',
        refutation: 'Kagyü *Sūtra-* and *Tantric Mahāmudrā* flourished vigorously and produced brilliant scholastic defenses.',
      },
      2: {
        trapName: 'Pharmacological Literalism',
        whyTempting: 'Translates "white panacea" (*dkar po chig thub*) as a literal pill.',
        refutation: 'It is a classic Tibetan philosophical metaphor for an all-sufficient root insight.',
      },
      3: {
        trapName: 'Chinese Translation Error',
        whyTempting: 'Sakya Paṇḍita compared it polemically to Chinese Chan.',
        refutation: 'Lama Zhang was a 12th-century Tibetan disciple of Gampopa’s student Gomtsul, not a translator from Chinese.',
      },
    },
  },
  {
    id: 'vt-q222',
    number: 222,
    tier: 'Expert',
    subfield: 'mahasiddha-sahajayana',
    topic: 'Saraha on "Golden Chains vs. Iron Chains": Avoiding Bliss & Emptiness Fixation',
    sourceAnchor: 'Saraha’s Dohākoṣa; Maitrīpa’s Sahaja Commentaries',
    stem: 'Why do Saraha and later *Mahāmudrā* masters warn that subtle meditative attachment to *śūnyatā* or *ānanda* (bliss) is like being bound by "golden chains rather than iron chains"?',
    options: [
      'Because gold is chemically softer than iron and breaks easily in meditation',
      'Because *ānanda* and *śūnyatā* are inherently demonic illusions created by *Māra*',
      'Because gold jewelry is forbidden in *Kriyā* Tantra rituals',
      'Because clinging to blissful stillness or conceptual "emptiness" as a prized possession still preserves subject–object grasping (*grāhya–grāhaka*)—binding the mind within subtle *saṃsāric* fabrication just as surely as coarse afflictions',
    ],
    correctIndex: 3,
    correctExplanation:
      'A classic *Mahāmudrā* / *Sahajayāna* warning compares coarse *kleśas* to iron chains and subtle attachment to bliss, clarity, or conceptual emptiness (*nyams* / meditative experiences) to golden chains: gold looks precious, yet still locks the prisoner inside duality. *Sahaja* requires releasing attachment even to spiritual attainments.',
    teachingTakeaway:
      'Coarse *kleśas* = iron chains; clinging to bliss or conceptual "emptiness" = golden chains—both preserve dualistic bondage.',
    distractorAnalysis: {
      0: {
        trapName: 'Metallurgical Misreading',
        whyTempting: 'Takes physical malleability literally.',
        refutation: 'The metaphor emphasizes that *both* iron and golden chains equally imprison.',
      },
      1: {
        trapName: 'Nihilistic Demonization',
        whyTempting: 'Assumes bliss and emptiness themselves are evil.',
        refutation: 'Bliss and emptiness are awakened qualities; the *chains* are *reifying clinging* toward them.',
      },
      2: {
        trapName: 'Monastic Dress Code Confusion',
        whyTempting: 'Vinaya restricts gold ornaments.',
        refutation: 'The simile addresses subtle cognitive grasping (*grāha*), not jewelry.',
      },
    },
  },
  {
    id: 'vt-q223',
    number: 223,
    tier: 'Advanced',
    subfield: 'mahasiddha-sahajayana',
    topic: 'Nāropa’s Sekoddeśaṭīkā: Pramāṇa Logic Inside a Siddha Treatise',
    sourceAnchor: 'Nāropa, Sekoddeśaṭīkā (Commentary on Kālacakra Initiation Verses; Sferra ed.)',
    stem: 'What does Nāropa’s *Sekoddeśaṭīkā* (an authoritative Sanskrit commentary on the initiation chapter of *Kālacakra*) demonstrate about the relationship between *Mahāsiddha* lineages and Nālandā/Vikramaśīla scholasticism?',
    options: [
      'That the very master famous for enduring Tilopa’s rough *siddha* training also wielded rigorous *pramāṇa* epistemology, Sanskrit grammar (*vyākaraṇa*), and Madhyamaka/Yogācāra dialectics to defend *Kālacakra*’s *akṣara-mahāsukha* and *śūnyatābimba*',
      'That Nāropa forgot how to read Sanskrit after meeting Tilopa',
      'That *Kālacakra* was invented solely by illiterate fishermen in Bengal',
      'That *Sekoddeśaṭīkā* rejects all Tibetan and Indian *abhiṣekas* as invalid',
    ],
    correctIndex: 0,
    correctExplanation:
      'Prior to meeting Tilopa, Abhayakīrti (Nāropa) served as a renowned *dvāra-paṇḍita* ("gatekeeper scholar") at Vikramaśīla. His surviving Sanskrit *Sekoddeśaṭīkā* weaves *Dharmakīrti*-style *pramāṇa* reasoning, *vyākaraṇa*, and *Śūnyatāvāda* seamlessly into *Kālacakra* initiation and *ṣaḍaṅgayoga*—proving that *siddha* directness enhanced rather than erased Indian scholastic mastery.',
    teachingTakeaway:
      'Nāropa’s *Sekoddeśaṭīkā* unites Tilopa’s *siddha* realization with Vikramaśīla’s highest Sanskrit *pramāṇa* scholarship.',
    distractorAnalysis: {
      1: {
        trapName: 'Anti-Literate Siddha Myth',
        whyTempting: 'Hagiography stresses Nāropa throwing away books after meeting the *ḍākinī* (*Vajrayoginī*).',
        refutation: 'Throwing away *conceptual arrogance* freed Nāropa to write even sharper tantric *śāstras* like *Sekoddeśaṭīkā*.',
      },
      2: {
        trapName: 'Folk-Origin Oversimplification',
        whyTempting: 'Some *siddhas* (like Lūipa) were associated with humble guilds.',
        refutation: '*Kālacakra* and *Sekoddeśaṭīkā* display elite Sanskrit astronomical, grammatical, and philosophical erudition.',
      },
      3: {
        trapName: 'Title Contradiction',
        whyTempting: 'Ignores the meaning of *Sekoddeśa* ("Summary of Consecration").',
        refutation: 'The entire text is an explicit philosophical defense and exposition of *Kālacakra* *abhiṣeka*.',
      },
    },
  },
  {
    id: 'vt-q224',
    number: 224,
    tier: 'Expert',
    subfield: 'mahasiddha-sahajayana',
    topic: 'Gampopa’s Four Dharmas & 3rd Karmapa’s Zab mo nang don Synthesis',
    sourceAnchor: 'Gampopa, Dwags po’i chos bzhi; 3rd Karmapa Rangjung Dorje, Zab mo nang don & Phyag chen smon lam',
    stem: 'How did the 3rd Karmapa Rangjung Dorje (building on Gampopa’s *Four Dharmas* and *Jewel Ornament*) philosophically anchor Kagyü *Mahāmudrā* in his masterwork *Zab mo nang don* ("Profound Inner Meaning")?',
    options: [
      'By declaring that *Tathāgatagarbha* and *ālayavijñāna* are identical to an eternal Hindu *Ātman*',
      'By eliminating all subtle-body teachings from Tibetan Kagyü practice',
      'By synthesizing *Uttaratantra* (*Tathāgatagarbha*) innate luminosity, *Madhyamaka* emptiness, and *Anuttarayoga* subtle-body *nāḍī-prāṇa-bindu* into a single unified account—distinguishing impure *ālayavijñāna* from pure luminous *dharmadhātu-jñāna*',
      'By arguing that *saṃsāra* and *nirvāṇa* are two separate geographic continents',
    ],
    correctIndex: 2,
    correctExplanation:
      'In *Zab mo nang don* ("Profound Inner Meaning") and his *Aspiration Prayer of Mahāmudrā*, Rangjung Dorje fused *Tathāgatagarbha* (*Ratnagotravibhāga*), *Nāgārjuna*’s *Madhyamaka*, and *Anuttarayoga* subtle anatomy (*Hevajra*, *Kālacakra*, *Guhyasamāja*). Crucially, he distinguished conditioned *ālayavijñāna* (storehouse consciousness carrying karmic *vāsanās*) from unconditioned *tathāgatagarbha* / *dharmakāya* wisdom.',
    teachingTakeaway:
      'Rangjung Dorje’s *Zab mo nang don*: *Tathāgatagarbha* luminosity + *Madhyamaka* emptiness + subtle-body *nāḍī–prāṇa–bindu* in one synthesis.',
    distractorAnalysis: {
      0: {
        trapName: 'Ālaya–Ātman Conflation',
        whyTempting: 'Shentong-leaning phrasing can sound substantive to critics.',
        refutation: 'Rangjung Dorje explicitly separates conditioned *ālayavijñāna* from empty-luminous *buddha-nature*, rejecting *Ātman* essentialism.',
      },
      1: {
        trapName: 'Anti-Tantric Kagyü Distortion',
        whyTempting: 'Focuses solely on *Sūtra-Mahāmudrā*.',
        refutation: '*Zab mo nang don* is Tibet’s premier encyclopedic treatise on *Anuttarayoga* subtle-body physiology.',
      },
      3: {
        trapName: 'Spatial Dualism',
        whyTempting: 'Random literalism.',
        refutation: 'Kagyü *Mahāmudrā* asserts the non-duality of *saṃsāra* and *nirvāṇa* (*’khor ’das dbyer med*) when confusion dawns as wisdom.',
      },
    },
  },
  {
    id: 'vt-q225',
    number: 225,
    tier: 'Expert',
    subfield: 'tantra-taxonomies',
    topic: 'Guhyasamāja Mūlatantra’s Dependence on Explanatory Tantras',
    sourceAnchor: 'Guhyasamāja Mūlatantra (Ch. 1–17) & Uttaratantra (Ch. 18); Sandhivyākaraṇa; Vajramālā',
    stem: 'Why did the *Ārya Guhyasamāja* exegetical tradition (Nāgārjuna, Āryadeva, Candrakīrti) insist that the 17-chapter *Guhyasamāja Mūlatantra* cannot be practiced or decoded independently of its *vyākhyātantras* ("explanatory tantras" like *Sandhivyākaraṇa* and *Vajramālā*)?',
    options: [
      'Because the *Mūlatantra* intentionally conceals transitions, encodes subtle-body *Pañcakrama* links in elliptical *sandhābhāṣā*, and omits explicit ritual keys that only the *vyākhyātantras* supply across the *utpatti* and *saṃpanna* stages',
      'Because the *Mūlatantra* was written in Tibetan while the explanatory tantras were in Pāli',
      'Because the *Mūlatantra* contains only *Hīnayāna* *Vinaya* rules and no deity yoga',
      'Because *vyākhyātantras* were invented merely to replace *abhiṣeka* with public lectures',
    ],
    correctIndex: 0,
    correctExplanation:
      'Reading the *Guhyasamāja Mūlatantra* nakedly yields abrupt shifts, paradoxical commands, and cryptic lists. Candrakīrti’s *Pradīpoddyotana* explicitly cross-references *Guhyasamāja*’s *vyākhyātantras* (*Sandhivyākaraṇa*, *Caturdevīparipṛcchā*, *Vajrajñānasamuccaya*, *Vajramālā*) plus Ch. 18 (*Uttaratantra*) to reconstruct the missing physiological and meditative joints of *Pañcakrama*.',
    teachingTakeaway:
      '*Guhyasamāja Mūlatantra* is a deliberately compressed lock; its *vyākhyātantras* and *Pradīpoddyotana* supply the interpretive keys.',
    distractorAnalysis: {
      1: {
        trapName: 'Linguistic Anachronism',
        whyTempting: 'Random language mix-up.',
        refutation: 'Both the *Guhyasamāja Mūlatantra* and its *vyākhyātantras* originated in Indian Buddhist Hybrid/Tantric Sanskrit.',
      },
      2: {
        trapName: 'Vinaya Mischaracterization',
        whyTempting: 'Assumes root texts must be basic.',
        refutation: '*Guhyasamāja* Ch. 1 immediately launches into the Five-Buddha *maṇḍala* and radical *Anuttarayoga* imagery.',
      },
      3: {
        trapName: 'Public Lecture Myth',
        whyTempting: 'Calls "explanatory" texts exoteric.',
        refutation: 'The *vyākhyātantras* are themselves esoteric *Anuttarayoga* scriptures requiring *abhiṣeka*.',
      },
    },
  },
  {
    id: 'vt-q226',
    number: 226,
    tier: 'Advanced',
    subfield: 'utpatti-sampanna-krama',
    topic: 'Piṇḍīkrama’s 32-Deity Kāyamaṇḍala Mapped Onto Embodied Existence',
    sourceAnchor: 'Nāgārjuna (Tantric), Piṇḍīkrama-sādhana; Ārya Guhyasamāja Tradition',
    stem: 'In the *Piṇḍīkrama-sādhana* of the *Ārya Guhyasamāja* lineage, what soteriological transformation is enacted by meditating on the 32 deities of Akṣobhya’s *kāyamaṇḍala* ("body-maṇḍala") mapped directly onto one’s own *skandhas*, elements, sense-bases, and bodily joints?',
    options: [
      'It proves that external painted *maṇḍalas* are heretical objects to be burned',
      'It adds 32 extra physical bones to the human skeleton during retreat',
      'It deconstructs the ordinary sense of a profane, suffering body ("bag of filth") by recognizing every psychophysical constituent—aggregates, elements, senses, and limbs—as inherently pure awakened *buddhakāya* when freed from clinging',
      'It replaces *śūnyatā* emptiness with 32 eternal Vedic *devas*',
    ],
    correctIndex: 2,
    correctExplanation:
      'While early Buddhism uses *aśubha* ("repulsiveness of the body") to sever sensual attachment, *Guhyasamāja*’s *kāyamaṇḍala* takes the next Mahāyāna step: mapping the 5 *skandhas* (Five Buddhas), 4 *dhātus* (Four Consorts), 6 *āyatanas*/sense-faculties (Bodhisattvas), and joints/gates (Wrathful Protectors) onto one’s own body to realize embodiment itself as awakened *maṇḍala*.',
    teachingTakeaway:
      '*Kāyamaṇḍala* transforms the *skandha–dhātu–āyatana* body from a site of suffering (*duḥkha*) into the living 32-deity *buddhakāya*.',
    distractorAnalysis: {
      0: {
        trapName: 'Iconoclastic Binary Trap',
        whyTempting: 'Body-*maṇḍala* is higher/subtler than cloth-*maṇḍala*.',
        refutation: 'Outer painted/sand *maṇḍalas* (*rās’i* / *paṭa*) remain valid *utpatti* supports preparing the yogin for *kāyamaṇḍala*.',
      },
      1: {
        trapName: 'Anatomical Multiplication Absurdity',
        whyTempting: 'Takes 32 deities biologically.',
        refutation: 'The 32 deities are consecrated contemplative identities of existing psychophysical factors.',
      },
      3: {
        trapName: 'Vedic Polytheism Confusion',
        whyTempting: 'Counts "32 deities" like Vedic pantheons (33 *devas*).',
        refutation: 'Every deity in *Piṇḍīkrama* is generated out of emptiness (*śūnyatā*) and represents purified Buddhist *skandha/āyatana* factors.',
      },
    },
  },
  {
    id: 'vt-q227',
    number: 227,
    tier: 'Expert',
    subfield: 'utpatti-sampanna-krama',
    topic: 'Guhyasamāja’s Three Samādhis (Ādiyoga, Maṇḍalarājāgra, Karmarājāgra)',
    sourceAnchor: 'Ārya Guhyasamāja Utpatti-krama; Tsongkhapa’s Sngags rim chen mo',
    stem: 'In *Guhyasamāja* Generation Stage (*utpatti-krama*), what is the exact structural arc of the **Three Samādhis** (*Ādiyoga*, *Maṇḍalarājāgra*, and *Karmarājāgra*)?',
    options: [
      'Morning fasting, afternoon debate, and evening prostrations',
      'All three *samādhis* prohibit visualizing any deity forms',
      '*Ādiyoga* belongs to *Kriyā*, *Maṇḍalarājāgra* to *Caryā*, and *Karmarājāgra* to *Yoga* Tantra',
      '*Ādiyoga* ("Initial Union") establishes the emptiness-ground, deity palace, and principal father-mother union; *Maṇḍalarājāgra* ("Supreme King of Maṇḍalas") emanates the full 32-deity *maṇḍala* and consecrates senses/speech; *Karmarājāgra* ("Supreme King of Activities") performs the four enlightened buddha-activities and subtle drop dissolutions',
    ],
    correctIndex: 3,
    correctExplanation:
      'Classical *Guhyasamāja* *sādhana* organizes Generation Stage into three nested *samādhis*: (1) *Ādiyoga* (*dang po sbyor ba*) generates the protective circle, celestial palace, and central Akṣobhya–Sparśavajrā union; (2) *Maṇḍalarājāgra* (*dkyil ’khor rgyal mchog*) manifests the full 32-deity retinue; (3) *Karmarājāgra* (*las rgyal mchog*) enacts *vajra*-recitation, *bindu* practices, and universal compassionate activity.',
    teachingTakeaway:
      '*Ādiyoga* (palace + central union) → *Maṇḍalarājāgra* (full retinue) → *Karmarājāgra* (enlightened activities + subtle yoga).',
    distractorAnalysis: {
      0: {
        trapName: 'Monastic Schedule Substitution',
        whyTempting: 'Arbitrary daily routine.',
        refutation: 'The Three *Samādhis* are technical *utpatti-krama* meditative phases within a single *sādhana*.',
      },
      1: {
        trapName: 'Aniconic Error',
        whyTempting: 'Confuses *utpatti-krama* with *Mahāmudrā* resting.',
        refutation: 'Detailed deity and *maṇḍala* visualization is the very substance of *Ādiyoga* and *Maṇḍalarājāgra*.',
      },
      2: {
        trapName: 'Lower-Tantra Split',
        whyTempting: 'Distributes a triad across lower classes.',
        refutation: 'All three *samādhis* form the unified architecture of *Anuttarayoga* (*Guhyasamāja*) Generation Stage.',
      },
    },
  },
  {
    id: 'vt-q228',
    number: 228,
    tier: 'Expert',
    subfield: 'bliss-emptiness-yuganaddha',
    topic: 'Hevajra Tantra’s E-VAṂ Hermeneutic (I.i & II.ii)',
    sourceAnchor: 'Hevajra Tantra I.i & II.ii; Kāṇha’s Yogaratnamālā; Ratnākaraśānti’s Muktāvalī',
    stem: 'How do the *Hevajra Tantra* and its Indian commentaries (*Yogaratnamālā*, *Muktāvalī*) decode the opening Sanskrit word **E-VAṂ** (*Evaṃ mayā śrutam*, "Thus have I heard") at the start of the tantra?',
    options: [
      'As a mere grammatical particle meaning "and so forth" with no tantric significance',
      '**E** signifies the triangular lotus/*bhaga*/wisdom (*prajñā*, *Nairātmyā*, emptiness), while **VAṂ** signifies the *vajra*/skillful means (*upāya*, *Hevajra*, great bliss)—encoding their non-dual union across the four *cakras* in the very first syllable of the scripture',
      '**E** signifies *Īśvara* and **VAṂ** signifies eternal *Prakṛti* substance',
      '**E-VAṂ** warns readers never to listen to oral teachings from a guru',
    ],
    correctIndex: 1,
    correctExplanation:
      'Inheriting the classic *sūtra* opening *Evaṃ mayā śrutam*, *Hevajra* immediately tantricizes its first word: *E* (triangular *dharmodaya* / *bhaga* / *prajñā* / *śūnyatā*) united with *VAṂ* (*vajra* / *upāya* / *mahāsukha*), establishing *yuganaddha* across the four *cakras* (Navel, Heart, Throat, Crown) as the hermeneutical seal of the entire tantra.',
    teachingTakeaway:
      'In *Hevajra*, even "Thus [*E-vaṃ*] have I heard" encodes *E* (*prajñā*/emptiness) united with *VAṂ* (*upāya*/bliss).',
    distractorAnalysis: {
      0: {
        trapName: 'Exoteric Grammatical Flatness',
        whyTempting: 'In ordinary Sanskrit, *evam* simply means "thus."',
        refutation: '*Hevajra* I.i and *Yogaratnamālā* devote explicit verses to decoding *E* and *VAṂ* as *prajñā* and *upāya*.',
      },
      2: {
        trapName: 'Śaiva–Sāṃkhya Projection',
        whyTempting: 'Both traditions use male–female polarity.',
        refutation: 'In *Hevajra*, *E* is *Nairātmyā* ("Selflessness/Emptiness"), directly negating *Īśvara* and *Prakṛti* substantialism.',
      },
      3: {
        trapName: 'Anti-Śrutam Paradox',
        whyTempting: 'Random reversal.',
        refutation: '*Mayā śrutam* ("heard by me") affirms authentic oral transmission (*āgama*) within the *maṇḍala*.',
      },
    },
  },
  {
    id: 'vt-q229',
    number: 229,
    tier: 'Expert',
    subfield: 'subtle-body-six-dharmas',
    topic: 'Hevajra I.i.13 vs. Guhyasamāja/Cakrasaṃvara Channel Polarity',
    sourceAnchor: 'Hevajra Tantra I.i.13 vs. Cakrasaṃvara / Guhyasamāja Subtle-Body Commentaries',
    stem: 'What notable textual divergence separates *Hevajra Tantra* I.i.13 from many *Guhyasamāja* and *Cakrasaṃvara* commentaries regarding the *prajñā* / *upāya* polarity of *lalanā* (left) and *rasanā* (right) channels?',
    options: [
      '*Hevajra* teaches that *avadhūtī* sits on the far left side of the body',
      '*Guhyasamāja* claims *lalanā* and *rasanā* do not exist in humans',
      '*Hevajra* I.i.13 explicitly defines *lalanā* as having the nature of *prajñā* and *rasanā* as resting in *upāya* (with *avadhūtī* free of grasped and grasper), whereas *Guhyasamāja*/*Cakrasaṃvara* commonly associate *lalanā* with *upāya*/moon/white and *rasanā* with *prajñā*/sun/red',
      '*Hevajra* uses *lalanā* exclusively for digestion and *rasanā* exclusively for walking',
    ],
    correctIndex: 2,
    correctExplanation:
      'In *Hevajra* I.i.13 (*lalanā prajñāsvabhāvena rasanā copāyasaṃsthitā*), *lalanā* is *prajñā* and *rasanā* is *upāya*—the reverse of the common *Cakrasaṃvara*/*Guhyasamāja* polarity (*lalanā* = white/moon/*upāya*; *rasanā* = red/sun/*prajñā*). Tibetan scholastics cite such variations to prove subtle-body schemas are *sādhana*-specific contemplative topologies rather than rigid gross-anatomical dogmas.',
    teachingTakeaway:
      '*Hevajra* (*lalanā* = *prajñā*, *rasanā* = *upāya*) vs. *Cakrasaṃvara* (*lalanā* = *upāya*, *rasanā* = *prajñā*) confirms subtle maps are pragmatic, not rigid corpse anatomy.',
    distractorAnalysis: {
      0: {
        trapName: 'Spatial Misplacement',
        whyTempting: 'Shifting *avadhūtī* off-center.',
        refutation: 'All Buddhist Tantras place *avadhūtī* (*suṣumnā*/*madhyamā*) strictly along the central axis.',
      },
      1: {
        trapName: 'Channel Denial',
        whyTempting: 'Assumes Father Tantras omit subtle channels.',
        refutation: '*Ārya Guhyasamāja* and *Pañcakrama* rely centrally on *lalanā, rasanā,* and *avadhūtī*.',
      },
      3: {
        trapName: 'Gross-Function Reduction',
        whyTempting: 'Etymologically *rasanā* relates to taste/tongue in Sanskrit.',
        refutation: 'In tantric physiology, both lateral channels govern subtle *prāṇa* and *bindu* polarities, not merely chewing or walking.',
      },
    },
  },
  {
    id: 'vt-q230',
    number: 230,
    tier: 'Advanced',
    subfield: 'tantra-taxonomies',
    topic: 'Hevajra’s Two-Kalpa Architecture & Eight-Goddess Gaurī Retinue',
    sourceAnchor: 'Hevajra Tantra Part I (Yoginī/Ḍākinījāla) & Part II (Māyākalpa); Snellgrove (1959)',
    stem: 'In the two-part (*dvikalpa*) *Hevajra Tantra*, what philosophical and psychological function does the eight-goddess *Gaurī* retinue (*Gaurī, Caurī, Vetālī, Ghasmarī, Pukkasī, Śabarī, Caṇḍālī, Ḍombī*) perform around central *Hevajra–Nairātmyā*?',
    options: [
      'They represent eight historical queens of Bengal who outlawed Buddhism',
      'They guard the outer wall of Pāla monasteries against taxes',
      'They serve solely as *Śrāvaka* monastic disciplinarians',
      'They personify the purified sensory-cognitive matrix, elements, and outcaste/fierce margins of Indian society—transforming low-caste/charnel taboos and dualistic *vijñānas* into the liberated *maṇḍala* circle',
    ],
    correctIndex: 3,
    correctExplanation:
      'Surrounding 16-armed *Hevajra* and *Nairātmyā* on an eight-petaled lotus, the eight goddesses include fiercely marginal names (*Caṇḍālī*, *Ḍombī*, *Śabarī*, *Pukkasī*) alongside charnel-ground figures (*Vetālī*, *Gaurī*). Inside the *maṇḍala*, they encode purified elements, *smṛtyupasthānas*/senses, and the radical overturning of Brahmanical *varṇa*-pollution hierarchies.',
    teachingTakeaway:
      '*Hevajra*’s eight-goddess *Gaurī* retinue turns outcaste and charnel-ground figures into purified *maṇḍala* wisdom-energies.',
    distractorAnalysis: {
      0: {
        trapName: 'Secular Political Fantasy',
        whyTempting: 'Bengal (*Pāla*) was a center of *Hevajra* practice.',
        refutation: 'These eight are classic *Yoginī* Tantra *maṇḍala* deities, not historical queens.',
      },
      1: {
        trapName: 'Economic Literalism',
        whyTempting: 'Misses symbolic *maṇḍala* gates.',
        refutation: 'Their roles are purely contemplative, cosmological, and socio-semiotic.',
      },
      2: {
        trapName: 'Vinaya Anachronism',
        whyTempting: 'Random Buddhist group.',
        refutation: 'Fierce skull-bearing *yoginīs* belong to *Anuttarayoga*, far removed from *Śrāvaka* monastic roles.',
      },
    },
  },
  {
    id: 'vt-q231',
    number: 231,
    tier: 'Expert',
    subfield: 'paramita-to-mantranaya',
    topic: 'Kālacakra’s Vimalaprabhā Engagement With Islamicate Cosmology & Ādibuddha',
    sourceAnchor: 'Kālacakra Tantra Ch. 1–2; Vimalaprabhā Commentary; John Newman & Vesna Wallace',
    stem: 'Unique among Sanskrit Buddhist Tantras, the 11th-century *Kālacakra Tantra* and *Vimalaprabhā* explicitly engage *Mleccha* (Islamicate) prophets/teachings and proclaim an *Ādibuddha*. How does *Vimalaprabhā* defend *Ādibuddha* against collapsing into *Īśvara* or monotheistic creationism?',
    options: [
      'It explicitly refutes any external creator god (*īśvara*), defining *Ādibuddha* as the beginningless non-dual Clear Light wisdom (*jñānakāya*) innate within all beings, while internalizing the prophesied *Śambhala* war as inner *prāṇa–prajñā* conquering *kleśas*',
      'It concedes that *Ādibuddha* created the universe out of nothing (*ex nihilo*) in six days',
      'It replaces *śūnyatā* with *Vaiśeṣika* eternal atoms orchestrated by *Brahmā*',
      'It orders Buddhists to convert to *Cārvāka* materialism to defeat foreign armies',
    ],
    correctIndex: 0,
    correctExplanation:
      'Composed in Northwest India/Kashmir around the early 11th century amid Ghaznavid incursions, *Kālacakra* employs universalist *Ādibuddha* vocabulary to address both Hindu *Īśvara*-theists and Islamicate monotheists—yet *Vimalaprabhā* strictly maintains Buddhist *anātman* and *pratītyasamutpāda*, rejecting an external creator and reading the *Śambhala* battle both macrocosmically and as an inner *Completion Stage* allegory.',
    teachingTakeaway:
      '*Kālacakra*’s *Ādibuddha* is *innate non-dual gnosis*, never an external creator god—rejecting *Īśvara* while engaging 11th-century interreligious horizons.',
    distractorAnalysis: {
      1: {
        trapName: 'Monotheistic Assimilation Trap',
        whyTempting: 'The word *Ādibuddha* ("Primordial Buddha") resembles a supreme creator deity.',
        refutation: '*Vimalaprabhā* repeatedly polemicizes against *īśvara-kartṛtva* (divine creation) using classic Buddhist causal arguments.',
      },
      2: {
        trapName: 'Heterodox Atomism',
        whyTempting: 'External *Kālacakra* discusses material elements (*paramāṇu*).',
        refutation: 'Ultimate *Kālacakra* *śūnyatābimba* is explicitly *paramāṇu-rahita* ("devoid of material atoms") and devoid of *Brahmā* creation.',
      },
      3: {
        trapName: 'Cārvāka Alliance Fantasy',
        whyTempting: 'Random heterodox school.',
        refutation: '*Kālacakra* rejects *Cārvāka* nihilism as fiercely as eternalist *Īśvara* theology.',
      },
    },
  },
  {
    id: 'vt-q232',
    number: 232,
    tier: 'Expert',
    subfield: 'utpatti-sampanna-krama',
    topic: 'Kālacakra’s Four Drops (Caturbindu) & Four States of Consciousness',
    sourceAnchor: 'Kālacakra Tantra Ch. 2 & 5; Vimalaprabhā; Vesna Wallace (2001)',
    stem: 'In the *Kālacakra* subtle-body anthropology, how are the **Four Drops** (*caturbindu*) aligned vertically with the four states of consciousness (waking, dream, deep sleep, and fourth/*turīya*) and the Four Buddha-Bodies?',
    options: [
      'All four drops sit inside the left big toe and govern only physical walking',
      'Body-drop at the forehead (waking / *Nirmāṇakāya*), Speech-drop at the throat (dream / *Saṃbhogakāya*), Mind-drop at the heart (deep sleep / *Dharmakāya*), and *Jñāna*-drop at the navel (fourth state / *Sahajakāya*)—purified sequentially into *akṣara-mahāsukha*',
      'They correspond to four external oceans surrounding Mount Meru',
      'They are abandoned permanently during *Kriyā* bathing rituals',
    ],
    correctIndex: 1,
    correctExplanation:
      'Reinterpreting pan-Indian *Māṇḍūkya*-style four-state phenomenology without an *Ātman*, *Kālacakra* locates four subtle drops along the central axis: forehead (*kāya-bindu*, waking), throat (*vāk-bindu*, dream), heart (*citta-bindu*, deep sleep), and navel (*jñāna-bindu*, fourth state *turīya*). Completion Stage purifies these four *bindus* into the Four *Kāyas* and non-emissionary *akṣara-mahāsukha*.',
    teachingTakeaway:
      '*Kālacakra*’s *Caturbindu*: Forehead (Waking) → Throat (Dream) → Heart (Deep Sleep) → Navel (*Turīya/Jñāna*) → Four *Kāyas*.',
    distractorAnalysis: {
      0: {
        trapName: 'Peripheral Misplacement',
        whyTempting: 'Random anatomical spot.',
        refutation: 'The *caturbindu* align along the central vertical axis (forehead, throat, heart, navel).',
      },
      2: {
        trapName: 'Outer-Only Reduction',
        whyTempting: 'External *Kālacakra* Ch. 1 treats Mount Meru cosmology.',
        refutation: 'The *caturbindu* belong specifically to *Inner* (*Ādhyātmika*) and *Alternative* subtle-body soteriology.',
      },
      3: {
        trapName: 'Kriyā Cleansing Confusion',
        whyTempting: 'Water drops vs. subtle *bindus*.',
        refutation: '*Caturbindu* are internal *bodhicitta* drops purified in *Kālacakra*’s highest *Completion Stage*.',
      },
    },
  },
  {
    id: 'vt-q233',
    number: 233,
    tier: 'Advanced',
    subfield: 'paramita-to-mantranaya',
    topic: 'Āryadeva’s Cittaviśuddhiprakaraṇa: Crystal & Illusionist Analogies',
    sourceAnchor: 'Āryadeva (Tantric), Cittaviśuddhiprakaraṇa',
    stem: 'In the *Cittaviśuddhiprakaraṇa* ("Treatise on the Purification of Mind"), how does Tantric Āryadeva defend *Mantranaya*’s engagement with sensory pleasure (*pañcakāmaguṇa*) against *Pāramitā* and *Śrāvaka* critics who insist desire can never coexist with purity?',
    options: [
      'He concedes that tantric yogis become stained with *kleśas* and must abandon Mahāyāna',
      'He recommends swallowing literal molten iron to prove purity',
      'He argues that sensory objects cease to appear to enlightened beings entirely',
      'He compares the *śūnyatā*-grounded mind to a spotless crystal that reflects vibrant colors without being dyed, and to a master illusionist who conjures sensual forms without being deceived into clinging to them as intrinsically real',
    ],
    correctIndex: 3,
    correctExplanation:
      'Addressing orthodox anxieties over tantric sensory offerings and *rāga*-transmutation, *Cittaviśuddhiprakaraṇa* invokes classic Madhyamaka epistemology: stain arises from *svabhāva*-reification (*vikalpa*), not from sense-objects themselves. Like a clear crystal reflecting red/blue dyes unstained, or an illusionist witnessing his own magical show without delusion, non-dual *prajñā* engages sensory beauty as *upāya* without *tṛṣṇā*.',
    teachingTakeaway:
      '*Cittaviśuddhiprakaraṇa*: *Śūnyatā*-grounded mind is an unstained crystal and an undeceived illusionist—sensory form stains only *clinging*, not *prajñā*.',
    distractorAnalysis: {
      0: {
        trapName: 'Moral Capitulation Error',
        whyTempting: 'Accepts the critic’s premise.',
        refutation: 'Āryadeva writes *Cittaviśuddhiprakaraṇa* precisely to vindicate *Mantranaya* purity.',
      },
      1: {
        trapName: 'Extreme Asceticism Trap',
        whyTempting: 'Echoes early ascetic mortification images.',
        refutation: 'Buddhist Tantra explicitly rejects painful self-mortification as contrary to the Middle Way.',
      },
      2: {
        trapName: 'Sensory Blindness Myth',
        whyTempting: 'Assumes awakening shuts down all perception.',
        refutation: 'The crystal *reflects* colors vividly without stain—signifying luminous non-attached perception, not blank blindness.',
      },
    },
  },
  {
    id: 'vt-q234',
    number: 234,
    tier: 'Expert',
    subfield: 'bliss-emptiness-yuganaddha',
    topic: 'Tsongkhapa on Exemplar vs. Meaning Clear Light Requiring Prāsaṅgika View',
    sourceAnchor: 'Tsongkhapa, Sngags rim chen mo & Rim lnga gsal sgron',
    stem: 'Why does Tsongkhapa (*Sngags rim chen mo*) insist that even if a yogin draws all *vāyus* into *avadhūtī* and experiences intense *caturānanda* and **Exemplar Clear Light** (*dpe’i ’od gsal*), liberation remains impossible without *Prāsaṅgika-Madhyamaka* *śūnyatā* insight?',
    options: [
      'Because *Prāsaṅgika* forbids subtle-body yoga and allows only logical debate',
      'Because *exemplar* Clear Light belongs solely to *Kriyā* Tantra',
      'Because intense somatic bliss and *exemplar* Clear Light are *non-conceptual experiences* that quiet coarse thoughts temporarily, yet only *Meaning Clear Light* (*don gyi ’od gsal*)—which directly realizes *niḥsvabhāvatā* (emptiness of intrinsic existence)—severs *avidyā* at the root',
      'Because *Prāsaṅgika* teaches that bliss and emptiness are eternally incompatible enemies',
    ],
    correctIndex: 2,
    correctExplanation:
      'Tsongkhapa’s monumental synthesis argues that subtle-body *prāṇa* manipulation alone yields extraordinary *samādhi* and *exemplar* Clear Light (*dpe’i ’od gsal*), yet without the *Prāsaṅgika* wisdom directly negating inherent existence (*svabhāva*), subtle ignorance returns once *prāṇa* leaves *avadhūtī*. Joining subtle blissful awareness (*upāya*) with direct *Prāsaṅgika* *śūnyatā* (*prajñā*) turns *exemplar* into liberating *Meaning Clear Light* (*don gyi ’od gsal*).',
    teachingTakeaway:
      'Somatic wind-bliss alone = *Exemplar* Clear Light (temporary calm); *Exemplar* + *Prāsaṅgika śūnyatā* = *Meaning* Clear Light (liberating).',
    distractorAnalysis: {
      0: {
        trapName: 'Anti-Tantric Gelug Caricature',
        whyTempting: 'Gelug emphasizes rigorous monastic debate.',
        refutation: 'Tsongkhapa’s *Sngags rim chen mo* is a deep, devoted treatise on *Guhyasamāja*, *Cakrasaṃvara*, and *Completion Stage* subtle-body yoga.',
      },
      1: {
        trapName: 'Class Misassignment',
        whyTempting: 'Random lower-tantra placement.',
        refutation: 'Both *exemplar* and *meaning* Clear Light are technical *Anuttarayoga* Completion-Stage stages.',
      },
      3: {
        trapName: 'Dualistic Polarity Error',
        whyTempting: 'Separates *prajñā* from *upāya*.',
        refutation: 'Tsongkhapa champions *yuganaddha*: subjective Great Bliss *itself* becomes the cognizer of objective Emptiness.',
      },
    },
  },
  {
    id: 'vt-q235',
    number: 235,
    tier: 'Advanced',
    subfield: 'utpatti-sampanna-krama',
    topic: 'Mandatory Maṇḍala Dissolution (Thim rim) & Post-Meditation Re-Emergence',
    sourceAnchor: 'Anuttarayoga Sādhana Liturgies; Kongtrul’s Treasury of Knowledge',
    stem: 'In *Anuttarayoga* *sādhana*, why does every Generation-Stage (*utpatti-krama*) session conclude by dissolving the outer *maṇḍala*, palace, retinue, and central deity sequentially into the heart *bīja*, *nāda*, and emptiness (*thim rim*), before re-arising in ordinary activity?',
    options: [
      'To punish the practitioner for visualizing imperfectly',
      'To dismantle subtle eternalist clinging (*śāśvatavāda*) to visualized deity-forms, rehearse death-time *prabhāsvara* dissolution, and re-emerge into post-meditation (*rjes thob*) experiencing daily phenomena as pure *māyā*-like compassion',
      'To erase all memory of the *bodhisattva* vows upon standing up',
      'Because deities only exist during seated hours and vanish from reality afterward',
    ],
    correctIndex: 1,
    correctExplanation:
      'If *utpatti-krama* stopped at vivid deity-appearance without dissolution, practitioners could reify the *maṇḍala* into a static idol or eternal self (*śāśvatavāda*). Dissolving the entire cosmos inward into *nāda* and *śūnyatā* embeds impermanence and emptiness directly into the ritual arc, rehearses *saṃpanna-krama* / death dissolution, and launches post-meditation pure vision (*dag snang*).',
    teachingTakeaway:
      'Construct *maṇḍala* (*utpatti*) → Dissolve into emptiness (*thim rim*) → Re-emerge as compassionate illusion (*rjes thob*)—preventing deity reification.',
    distractorAnalysis: {
      0: {
        trapName: 'Punitive Ritual Misreading',
        whyTempting: 'Sounds like tearing down faulty work.',
        refutation: 'Even the most vivid, perfected visualization *must* undergo *thim rim* dissolution as an integral contemplative step.',
      },
      2: {
        trapName: 'Vow-Nullification Error',
        whyTempting: 'Misunderstands "dissolving all appearances."',
        refutation: 'Sessions conclude with dedication of merit (*bsngo ba*) and *bodhisattva* aspiration for all beings.',
      },
      3: {
        trapName: 'Naive Ontology Trap',
        whyTempting: 'Takes visualization existence literally.',
        refutation: 'Immediately after *thim rim*, the practitioner re-arises *as* the simple deity (*rjes thob*) to carry pure vision into daily life.',
      },
    },
  },
  {
    id: 'vt-q236',
    number: 236,
    tier: 'Advanced',
    subfield: 'paramita-to-mantranaya',
    topic: 'Ratnagotravibhāga (Uttaratantra) as Philosophical Soil for Phalayāna',
    sourceAnchor: 'Ratnagotravibhāga (Uttaratantraśāstra); Vairocanābhisaṃbodhi; Maitrīpa’s Lineage',
    stem: 'How did the *Ratnagotravibhāga* (*Mahāyānottaratantraśāstra*) provide crucial philosophical justification for *Vajrayāna*’s signature claim to be a *Phalayāna* ("Result-Vehicle")?',
    options: [
      'Its doctrine that innate *tathāgatagarbha* (*buddhadhātu*) is already endowed with all buddha-qualities—merely veiled by adventitious stains (*āgantukamala*) like gold wrapped in filthy cloth—legitimized taking the *present* buddha-nature as the immediate *maṇḍala* fruition path',
      'It argued that sentient beings contain zero awakened qualities until after three incalculable aeons',
      'It recommended replacing *bodhicitta* with *Sāṃkhya* *guṇa* metaphysics',
      'It prohibited all visualization of *rūpakāya* buddha-forms',
    ],
    correctIndex: 0,
    correctExplanation:
      'If awakening had to be manufactured *ex nihilo* out of impure clay, taking the awakened fruit as one’s immediate identity (*phalayāna*) would be absurd wishful thinking. *Ratnagotravibhāga*’s thesis that *buddhadhātu* is intrinsically complete and stains are merely adventitious (*āgantukamala*) supplied the exact Mahāyāna bridge for deity yoga, *Mahāmudrā*, and *prabhāsvara* Tantra.',
    teachingTakeaway:
      '*Uttaratantra* (*buddha-nature* veiled only by *adventitious* stains) + *śūnyatā* = the ontological license for *Phalayāna* deity yoga.',
    distractorAnalysis: {
      1: {
        trapName: 'Purely Causal-Creation Error',
        whyTempting: 'Classical *Pāramitā* narratives speak of three incalculable aeons (*asaṃkhyeya-kalpa*).',
        refutation: '*Ratnagotravibhāga* explicitly asserts that *buddhadhātu* is *presently* complete inside every sentient being.',
      },
      2: {
        trapName: 'Heterodox Substitution',
        whyTempting: 'External *prakṛti* metaphors.',
        refutation: '*Ratnagotravibhāga* anchors *tathāgatagarbha* in Mahāyāna *dharmakāya* and *karuṇā*.',
      },
      3: {
        trapName: 'Aniconic Reduction',
        whyTempting: 'Overfocuses on *dharmakāya* abstraction.',
        refutation: '*Uttaratantra* affirms *both* *dharmakāya* and *rūpakāya* qualities as latent in *tathāgatagarbha*.',
      },
    },
  },
  {
    id: 'vt-q237',
    number: 237,
    tier: 'Expert',
    subfield: 'tantra-taxonomies',
    topic: 'Nyingma Mahāyoga (Guhyagarbha) vs. Sarma Anuttarayoga Sequencing',
    sourceAnchor: 'Guhyagarbha Tantra; Rongzom Chökyi Zangpo’s Lta ba’i brjed byang; Longchenpa',
    stem: 'How does Nyingma *Mahāyoga* (centered on the *Guhyagarbha Tantra* and defended by 11th-century master Rongzom Chökyi Zangpo) organize Generation and Completion differently from standard Sarma *Anuttarayoga* manuals?',
    options: [
      '*Mahāyoga* forbids Generation Stage entirely and relies solely on *Kriyā* bathing',
      '*Mahāyoga* teaches that *Guhyagarbha* was authored in 18th-century Lhasa',
      'Rather than treating *utpatti* as a strictly fabricated preliminary step discarded before *saṃpanna*, *Guhyagarbha* *Mahāyoga* views all phenomena as primordially pure (*ka dag*) and spontaneously present (*lhun grub*)—uniting *bskyed rim* (pure appearance as *maṇḍala*) and *rdzogs rim* (emptiness) inseparably (*bskyed rdzogs dbyer med*)',
      '*Mahāyoga* classifies *Guhyasamāja* below *Śrāvaka* *Vinaya*',
    ],
    correctIndex: 2,
    correctExplanation:
      'In Sarma *Anuttarayoga* (especially Gelug/Sakya), *utpatti-krama* is generally framed as fabricated (*kṛtrima*) conceptual rehearsal preceding *saṃpanna-krama* subtle-body realization. In Nyingma *Mahāyoga* (*Guhyagarbha*), Rongzompa and Longchenpa argue from primordial purity (*dag pa rab ’byams* / *ka dag*) and spontaneous presence (*lhun grub*) that appearance *is* already the *maṇḍala*—yielding *bskyed rdzogs dbyer med* ("inseparable generation and completion").',
    teachingTakeaway:
      'Sarma tends to sequence *utpatti* (rehearsal) → *saṃpanna* (subtle reality); Nyingma *Mahāyoga* (*Guhyagarbha*) integrates *bskyed rdzogs dbyer med* via primordial purity.',
    distractorAnalysis: {
      0: {
        trapName: 'Anti-Utpatti Misreading',
        whyTempting: 'Assumes non-gradualism drops deity *maṇḍala*.',
        refutation: '*Mahāyoga* (*Guhyagarbha*) features the elaborate 42-deity Peaceful and 58-deity Wrathful *maṇḍala* cycles.',
      },
      1: {
        trapName: 'Chronological Fabrication',
        whyTempting: 'Some Sarma translators doubted *Guhyagarbha*’s Sanskrit provenance.',
        refutation: 'Rongzom (11th c.) already commented on it, and Sanskrit fragments / Dunhuang *Guhyagarbha* manuscripts attest its early Indo-Tibetan antiquity.',
      },
      3: {
        trapName: 'Inverted Hierarchy',
        whyTempting: 'Random polemic.',
        refutation: 'Nyingma nine-*yāna* honors *Śrāvakayāna* at the base while placing *Mahā–Anu–Atiyoga* at the pinnacle.',
      },
    },
  },
  {
    id: 'vt-q238',
    number: 238,
    tier: 'Advanced',
    subfield: 'utpatti-sampanna-krama',
    topic: 'Sāmānya-siddhi (Common Accomplishments) vs. Uttama-siddhi',
    sourceAnchor: 'Susiddhikara Tantra; Guhyasamāja; Abhayadattaśrī’s Mahāsiddha Legends',
    stem: 'Across *Vajrayāna* ritual and *sādhana* literature, why do masters insist on subordinating *sāmānya-siddhi* (the eight common magical accomplishments such as alchemy, flight, or longevity) to *uttama-siddhi* (*Mahāmudrā* / Buddhahood)?',
    options: [
      'Because common *siddhis* remain conditioned samsaric powers capable of inflating subtle *ahaṃkāra* (ego-pride) if pursued selfishly, whereas *uttama-siddhi* eradicates *kleśāvaraṇa* and *jñeyāvaraṇa* completely for all beings',
      'Because common *siddhis* automatically produce *nirvāṇa* without needing *bodhicitta*',
      'Because *Vajrayāna* teaches that mundane *siddhis* are physically impossible under all circumstances',
      'Because *uttama-siddhi* means accumulating royal gold in this lifetime',
    ],
    correctIndex: 0,
    correctExplanation:
      'Early and late Tantras (*Susiddhikara*, *Guhyasamāja*, *Cakrasaṃvara*) routinely list the eight *sāmānya-siddhis* (eye-salve, swift-footedness, invisibility, elixir, sword, etc.) alongside *uttama-siddhi* (*Mahāmudrā* awakening). Yet *bodhicitta*-guided texts warn that chasing worldly *siddhis* traps yogins in samsaric egoism, whereas *uttama-siddhi* alone liberates.',
    teachingTakeaway:
      'Mundane *siddhis* (*sāmānya*) are secondary conditional tools; *uttama-siddhi* (*Mahāmudrā* awakening) alone ends *saṃsāra*.',
    distractorAnalysis: {
      1: {
        trapName: 'Power-Equals-Liberation Fallacy',
        whyTempting: 'Hagiographies celebrate miraculous *siddha* feats.',
        refutation: 'Even non-Buddhist yogins and *devas* attain magical powers (*ṛddhi*) while remaining bound in *saṃsāra*.',
      },
      2: {
        trapName: 'Modernist Denial',
        whyTempting: 'Applies secular skepticism onto premodern texts.',
        refutation: 'Classical texts treat *sāmānya-siddhis* as real *karmic/subtle-prāṇic* capacities—yet warn against prioritizing them.',
      },
      3: {
        trapName: 'Wealth Inversion',
        whyTempting: 'Alchemy (*rasāyana*) appears among common *siddhis*.',
        refutation: 'Gold-making is a *sāmānya* ("common") attainment; *uttama-siddhi* is complete Buddhahood.',
      },
    },
  },
  {
    id: 'vt-q239',
    number: 239,
    tier: 'Expert',
    subfield: 'sandhabhasa-hermeneutics-ethics',
    topic: 'Ṣaṭkoṭi Precision: Sandhāyabhāṣita vs. Na-Yathāruta',
    sourceAnchor: 'Guhyasamāja Ch. 18; Candrakīrti’s Pradīpoddyotana; Steinkellner & Wedemeyer',
    stem: 'Within the *Ṣaṭkoṭi* ("Six Parameters") of *Guhyasamāja* Ch. 18 and Candrakīrti’s *Pradīpoddyotana*, what subtle technical distinction separates **sandhāyabhāṣita** ("spoken with hidden intent") from **na-yathāruta** ("non-literal")?',
    options: [
      'They are identical synonyms with zero difference in *Pradīpoddyotana*',
      '*Na-yathāruta* applies exclusively to *Pāli Nikāya* prose',
      '*Sandhāyabhāṣita* means literal physical murder, while *na-yathāruta* means silent gesture',
      '*Sandhāyabhāṣita* flags paradoxical, shocking, or riddle-like statements possessing a deliberate hidden soteriological intent (e.g., "slay mother and father" = sever *tṛṣṇā* and *avidyā*), whereas *na-yathāruta* flags expressions (such as coded *sandhābhāṣā* nouns or figurative metaphors) whose literal grammatical surface sense does not hold',
    ],
    correctIndex: 3,
    correctExplanation:
      'Candrakīrti’s *ṣaṭkoṭi* pairs *nītārtha/neyārtha* (epistemic-doctrinal directness), *sandhāyabhāṣita/na-sandhāyabhāṣita* (presence or absence of deliberate enigmatic/shocking pedagogical intent), and *yathāruta/na-yathāruta* (whether surface lexical sense applies directly). Distinguishing *sandhāya* from *na-yathāruta* prevents crude conflation of intentional paradox with ordinary poetic metaphor.',
    teachingTakeaway:
      '*Sandhāya* = deliberate hidden/paradoxical intent; *Na-yathāruta* = non-literal surface vocabulary—two distinct axes inside *Ṣaṭkoṭi*.',
    distractorAnalysis: {
      0: {
        trapName: 'Pair Collapse',
        whyTempting: 'Both categories indicate "don’t read flatly."',
        refutation: 'If they were identical, *Pradīpoddyotana* would use four parameters (*catuṣkoṭi*), not six (*ṣaṭkoṭi*).',
      },
      1: {
        trapName: 'Canon Misplacement',
        whyTempting: '*Pāli* has *neyyattha/nītattha*.',
        refutation: 'The *ṣaṭkoṭi* triad is specifically the Sanskrit *Guhyasamāja* / *Pradīpoddyotana* hermeneutical system.',
      },
      2: {
        trapName: 'Antinomian Inversion',
        whyTempting: 'Reads "intentional" as "intended literally."',
        refutation: '*Sandhāya* specifically denotes *indirect* coded intent (*abhiprāya*), explicitly ruling out literal slaughter.',
      },
    },
  },
  {
    id: 'vt-q240',
    number: 240,
    tier: 'Expert',
    subfield: 'sandhabhasa-hermeneutics-ethics',
    topic: 'Ratnākaraśānti’s Bhramahara: Refuting Antinomianism via Causality',
    sourceAnchor: 'Ratnākaraśānti (Śāntipa), Bhramahara (Dispeller of Confusion); Vikramaśīla Literature',
    stem: 'In his *Bhramahara* ("Dispeller of Confusion"), how does the Vikramaśīla master Ratnākaraśānti refute tantric practitioners who claim that realizing "all dharmas are empty" frees them to disregard *śīla* and *karmic* consequences?',
    options: [
      'He admits that *karma* ceases to operate the moment someone receives Vase Empowerment',
      'He demonstrates via Madhyamaka/Yogācāra two-truths causality that precisely because phenomena are empty of *svabhāva*, conventional karmic cause-and-effect (*karmaphala*) operates inexorably—so antinomian indulgence driven by *kleśa* ripens in suffering, whereas *Vajrayāna* pure vision requires *bodhicitta* and *samaya* restraint',
      'He advises *śrāvakas* to burn all *Anuttarayoga* manuscripts',
      'He claims that *karma* affects only non-Buddhists',
    ],
    correctIndex: 1,
    correctExplanation:
      'Ratnākaraśānti’s *Bhramahara* addresses late Indian abuses where half-baked non-dual rhetoric ("nothing exists, so everything is permitted") excused unethical behavior. Invoking Nāgārjuna’s core insight (*MMK* 24.18–36), he proves *śūnyatā* *enables* karmic causality rather than abolishing it, exposing reckless antinomianism as fatal confusion (*bhrama*).',
    teachingTakeaway:
      '*Bhramahara*: Emptiness does *not* cancel *karma*; claiming "all is empty, therefore anything goes" is *bhrama* (delusion), not *Vajrayāna*.',
    distractorAnalysis: {
      0: {
        trapName: 'Initiatory Immunity Fallacy',
        whyTempting: 'Misreads *abhiṣeka* purification as moral immunity.',
        refutation: 'Breaking *samaya* or *śīla* after *abhiṣeka* carries *heavier*, not lighter, karmic weight.',
      },
      2: {
        trapName: 'Anti-Tantric Overreaction',
        whyTempting: 'Assumes moral critique must reject Tantra.',
        refutation: 'Ratnākaraśānti was himself a premier commentator on *Hevajra* (*Muktāvalī*) and *Guhyasamāja*.',
      },
      3: {
        trapName: 'Sectarian Exemption',
        whyTempting: 'Assumes vows exempt initiates from natural law.',
        refutation: '*Pratītyasamutpāda* applies universally across all sentient beings.',
      },
    },
  },
  {
    id: 'vt-q241',
    number: 241,
    tier: 'Expert',
    subfield: 'sandhabhasa-hermeneutics-ethics',
    topic: 'Mukhāgama (Living Oral Key) as Epistemic Safeguard',
    sourceAnchor: 'Hevajra Tantra; Guhyasamāja Tradition; Buddhajñānapāda’s Mukhāgama',
    stem: 'Why do *Anuttarayoga* Tantras repeatedly forbid uninitiated readers from decoding *sandhābhāṣā* texts purely by dictionary philology—insisting instead on *abhiṣeka* and living *vajrācārya* *mukhāgama* ("oral transmission")?',
    options: [
      'Because *sandhābhāṣā* intentionally operates as an underdetermined code whose subtle-body, meditative, and ethical thresholds cannot be safely calibrated without a qualified guru assessing the disciple’s readiness and imparting the non-literal *upadeśa* key',
      'Because Sanskrit tantras were written in an extinct alphabet no scholar could read',
      'Because *ācāryas* wanted to keep meditative breathing completely secret for financial profit',
      'Because oral transmission automatically cancels all written vows',
    ],
    correctIndex: 0,
    correctExplanation:
      'A text like *Hevajra* or *Guhyasamāja* deliberately layers literal impossibilities, subtle-body codes, and shock terms to prevent untrained self-experimentation or destructive literalism. Pairing scripture with *abhiṣeka* and *mukhāgama* ("mouth-to-ear" oral key, as in Buddhajñānapāda’s *Mukhāgama*) creates an epistemic and ethical firewall ensuring context-sensitive guidance.',
    teachingTakeaway:
      '*Abhiṣeka* + *Mukhāgama* function as an ethical-epistemic firewall preventing reckless literalism and unguided subtle-body misuse.',
    distractorAnalysis: {
      1: {
        trapName: 'Paleographic Myth',
        whyTempting: 'Assumes esotericism means unreadable script.',
        refutation: 'Tantras were written in standard regional Indic scripts (*Siddhamātṛkā*, *Śāradā*, *Proto-Bengali*); the barrier was *hermeneutical*, not alphabetical.',
      },
      2: {
        trapName: 'Cynical Guild Reduction',
        whyTempting: 'Projects modern commercial secrecy onto monastic *ācāryas*.',
        refutation: '*Gurupañcāśikā* and *Vajrayāna* ethics prohibit selling empowerments (*dharma* commercialization).',
      },
      3: {
        trapName: 'Oral-Overrides-Vow Fallacy',
        whyTempting: 'Pits oral secrecy against public ethics.',
        refutation: '*Mukhāgama* transmits *samaya* and *upāya* in strict alignment with *bodhicitta*.',
      },
    },
  },
  {
    id: 'vt-q242',
    number: 242,
    tier: 'Advanced',
    subfield: 'sandhabhasa-hermeneutics-ethics',
    topic: 'Gaṇacakra Consecration (Oṃ Āḥ Hūṃ) & Prohibition of Intoxication',
    sourceAnchor: 'Cakrasaṃvara & Hevajra Gaṇacakra Liturgies; Tibetan Tantra Ethics (Patrul Rinpoche / Kongtrul)',
    stem: 'In an authentic *Anuttarayoga* *gaṇacakra* ("tantric feast gathering"), why are *madanā* (alcohol) and *bala* (meat) consecrated with *Oṃ Āḥ Hūṃ* into wisdom-*amṛta* and tasted in minute ritual drops (*ring finger* sip), while actual drunkenness is strictly condemned?',
    options: [
      'Because *gaṇacakra* is a social banquet meant to celebrate secular holidays',
      'Because *Oṃ Āḥ Hūṃ* chemically converts ethanol into pure water',
      'Because larger quantities would run out before the *maṇḍala* painting dries',
      'Because tasting tiny consecrated tokens dismantles egoistic purity/pollution obsessions (*vikalpa*) and honors the inner *maṇḍala* deities without clouding mindfulness (*smṛti*) or breaking *śīla* through intoxication and gluttony',
    ],
    correctIndex: 3,
    correctExplanation:
      'Authentic *gaṇacakra* manuals explicitly warn against turning the feast into a drunken party: participants meditate that ordinary substances dissolve into emptiness and arise as wisdom-nectar (*amṛta*) via *Oṃ Āḥ Hūṃ*, taking a mere drop on the ring finger to offer to the body’s inner *maṇḍala* while maintaining razor-sharp *smṛti* and *bodhicitta*.',
    teachingTakeaway:
      '*Gaṇacakra* uses *symbolic* consecrated tasting to dissolve *śubha/aśubha* duality—never drunkenness or gluttony, which destroy mindfulness.',
    distractorAnalysis: {
      0: {
        trapName: 'Social-Banquet Reduction',
        whyTempting: 'Literally translates *tshogs* as "feast/party."',
        refutation: '*Gaṇacakra* is a solemn *samaya*-repair and communal *maṇḍala* liturgy.',
      },
      1: {
        trapName: 'Physical-Alchemy Literalism',
        whyTempting: 'Takes "transforming into *amṛta*" chemically.',
        refutation: 'The transformation is contemplative and epistemic (purifying impure perception into *dag snang*), not chemical distillation.',
      },
      2: {
        trapName: 'Logistical Trivialization',
        whyTempting: 'Invented practical excuse.',
        refutation: 'The restraint is doctrinal: preserving *śīla*, *smṛti*, and subtle *prāṇa* clarity.',
      },
    },
  },
  {
    id: 'vt-q243',
    number: 243,
    tier: 'Expert',
    subfield: 'sandhabhasa-hermeneutics-ethics',
    topic: 'Structural Logic of Mūlāpatti #1, #5, and #14',
    sourceAnchor: 'Aśvaghoṣa (attrib.), Fourteen Root Downfalls (Mūlāpatti); Sakya & Gelug Samaya Commentaries',
    stem: 'How do Root Downfalls #1 (contempt for the *vajra* master), #5 (relinquishing *bodhicitta*), and #14 (disparaging women) function together to form a cohesive ethical-contemplative architecture in *Anuttarayoga*?',
    options: [
      'They are three unrelated rules copied randomly from early *Prātimokṣa* monastic lists',
      '#5 forbids compassion toward enemies while #14 applies only to goddesses in heaven',
      '#1 protects the *relational transmission* of the lineage; #5 protects *both* altruistic resolve (*relative bodhicitta*) and subtle *bindu* non-emission (*ultimate/physiological bodhicitta*); and #14 protects the *embodied dignity of Prajñā* (women as living embodiments of *Vajrayoginī*/*Nairātmyā*)',
      'Breaking #14 is considered minor unless committed during a full eclipse',
    ],
    correctIndex: 2,
    correctExplanation:
      'Far from an arbitrary list, the Fourteen Root Downfalls weave relational integrity (#1), Mahāyāna compassion and subtle-body mastery (#5—explicitly glossed as *both* abandoning compassionate resolve and emitting *bindu* out of lust), and radical gender-wisdom reverence (#14—honoring all women as embodiments of *prajñā*) into one indivisible *samaya* whole.',
    teachingTakeaway:
      '*Mūlāpatti* #1 (guru integrity) + #5 (compassionate & *bindu* *bodhicitta*) + #14 (honoring women as *prajñā*) safeguard the whole *Vajrayāna* path.',
    distractorAnalysis: {
      0: {
        trapName: 'Prātimokṣa Provenance Error',
        whyTempting: 'All vows involve ethical discipline.',
        refutation: 'Vajrayāna *samaya* (#14 praising women as *prajñā*, #5 subtle *bindu*) is distinctly *Anuttarayoga*, absent from *Prātimokṣa*.',
      },
      1: {
        trapName: 'Heaven-Only Restriction',
        whyTempting: 'Confuses *Vajrayoginī* with distant celestial deities.',
        refutation: 'Commentaries explicitly apply #14 to *ordinary human women* as embodiments of *prajñāsvabhāva*.',
      },
      3: {
        trapName: 'Trivialization Error',
        whyTempting: 'Downgrades gender ethics.',
        refutation: '#14 is a *root downfall* (*mūlāpatti*) on par with abandoning *bodhicitta* or slandering one’s guru.',
      },
    },
  },
  {
    id: 'vt-q244',
    number: 244,
    tier: 'Advanced',
    subfield: 'sandhabhasa-hermeneutics-ethics',
    topic: 'Vajrasattva & Four Opponent Powers: Repair Without Fatalism or Laxity',
    sourceAnchor: 'Bodhisattvacaryāvatāra / Sūtra Caturbala; Vajrasattva 100-Syllable Sādhana',
    stem: 'Given *Anuttarayoga*’s severe warnings about *vajra*-hell consequences for breaking *samaya*, how does *Vajrasattva* purification via the **Four Opponent Powers** (*Caturbala*) avoid both fatalistic despair and antinomian moral laxity?',
    options: [
      'By claiming broken vows erase themselves automatically after twenty-four hours without remorse',
      'By pairing *honest moral accountability* (remorse, firm resolve not to repeat, and remedial *bodhicitta* action) with *dependent-origination / emptiness* insight—showing karmic stains are conditioned (*kṛtrima*) and purifiable when confronted sincerely',
      'By transferring one’s broken vows onto an animal sacrifice',
      'By promising to conceal all broken vows permanently from one’s own conscience',
    ],
    correctIndex: 1,
    correctExplanation:
      'In *Vajrayāna* ethics, *samaya* downfalls are serious precisely because subtle-body and relational commitments amplify intention. Yet Buddhist *śūnyatā* guarantees no karmic stain is intrinsically permanent: through *Vajrasattva* (Support), intense *remorse* (*rnam par sun ’byin pa*), *restraint-resolve* (*nyes pa las log pa*), and *remedial action* (100-syllable mantra / *gaṇacakra*), broken *samaya* is restored without excusing negligence.',
    teachingTakeaway:
      '*Vajrasattva* + *Caturbala*: serious accountability (remorse + restraint) + *śūnyatā* hope (nothing karmic is irredeemably fixed).',
    distractorAnalysis: {
      0: {
        trapName: 'Antinomian Auto-Reset',
        whyTempting: 'Overstates non-dual "innate purity."',
        refutation: 'Without genuine remorse and resolve not to repeat (*caturbala*), mantra recitation cannot repair *samaya*.',
      },
      2: {
        trapName: 'Vedic Scapegoat Confusion',
        whyTempting: 'Animal sacrifice existed in non-Buddhist rites.',
        refutation: 'Animal sacrifice directly violates *ahiṃsā* and *prātimokṣa*/*bodhisattva* vows.',
      },
      3: {
        trapName: 'Repression Error',
        whyTempting: 'Confuses secrecy of *tantra* with hiding guilt.',
        refutation: 'Sincere inner confession (*pratideśanā*) without self-deception is the second Opponent Power.',
      },
    },
  },
  {
    id: 'vt-q245',
    number: 245,
    tier: 'Expert',
    subfield: 'sandhabhasa-hermeneutics-ethics',
    topic: 'Sandhābhāṣā as Performative Shock Rather Than Polite Euphemism',
    sourceAnchor: 'George Elder; Christian Wedemeyer (2013); Hevajra & Guhyasamāja Exegesis',
    stem: 'Why do contemporary Indologists (such as George Elder and Christian Wedemeyer) argue that *sandhābhāṣā* ("twilight / intentional language") functions oppositely to ordinary **euphemism**?',
    options: [
      'Because *sandhābhāṣā* replaces unpleasant bodily words with polite Victorian floral terms',
      'Because *sandhābhāṣā* was invented strictly as a military telegraph code for Pāla generals',
      'Because whereas euphemism softens taboo reality with polite words, *sandhābhāṣā* deliberately picks *maximally shocking, impure, and transgressive terms* (murder, outcastes, forbidden meats, bodily fluids) to signify subtle meditative/philosophical truths—performative cognitive shock shattering *vikalpa* (*śubha/aśubha*)',
      'Because *sandhābhāṣā* never uses metaphors and always speaks in dry legal prose',
    ],
    correctIndex: 2,
    correctExplanation:
      'Normal euphemism hides embarrassing realities behind polite phrasing ("passed away"). *Sandhābhāṣā* does the exact inverse: it dresses subtle, sacred contemplative dynamics (central-channel *bindu*, severing *avidyā*, *śūnyatā* non-duality) in *terrifying or polluted vocabulary* ("eat dog meat," "kill your parents") specifically to shock the mind out of *brahmanical* purity/impurity *vikalpa* while concealing secrets from uninitiated outsiders.',
    teachingTakeaway:
      'Euphemism = polite veil over coarse things; *Sandhābhāṣā* = shocking, taboo veil over subtle meditative truths to shatter *vikalpa*.',
    distractorAnalysis: {
      0: {
        trapName: 'Euphemism Reversal',
        whyTempting: 'Assumes all secret codes soften harsh subjects.',
        refutation: 'Tantric *sandhābhāṣā* deliberately escalates shock value (*kaṭhina* / impure imagery).',
      },
      1: {
        trapName: 'Military Cipher Fantasy',
        whyTempting: 'Over-literalizes "secret code."',
        refutation: 'Its domain is *sādhana*, *nāḍī–bindu*, and *prajñā–upāya*, not military logistics.',
      },
      3: {
        trapName: 'Dry-Prose Contradiction',
        whyTempting: 'Ignores the *Hevajra* II.iii glossary.',
        refutation: '*Sandhābhāṣā* thrives on dense poetic metaphor, punning, and paradoxical inversion.',
      },
    },
  },
  {
    id: 'vt-q246',
    number: 246,
    tier: 'Expert',
    subfield: 'sandhabhasa-hermeneutics-ethics',
    topic: 'Restricting Wrathful Subjugation (Abhicāra / Sgrol ba) to High-Bhūmi Bodhisattvas',
    sourceAnchor: 'Ngari Panchen Pema Wangyal, Sdom gsum rnam nges; Sakya Paṇḍita & Tsongkhapa on Abhicāra',
    stem: 'In classical Tibetan *Three Vows* (*sdom gsum*) jurisprudence, what strict qualifications are demanded before a practitioner could ever legitimately enact *Vajrayāna* "wrathful liberation" (*sgrol ba* / *abhicāra*), effectively disqualifying ordinary angry egoism?',
    options: [
      'Direct non-conceptual realization of *śūnyatā*, *bodhicitta* completely free of personal malice/hatred, exhaustion of all peaceful remedies against a severely destructive actor, and actual yogic power to transfer the target’s consciousness (*’pho ba*) directly to a pure buddhafield',
      'Merely feeling intense personal anger and reciting a wrathful mantra once',
      'Paying a local monastery an exemption tax prior to the ritual',
      'Being born into a royal warrior (*kṣatriya*) clan regardless of meditation',
    ],
    correctIndex: 0,
    correctExplanation:
      'Classical *Sdom gsum* treatises (Sakya Paṇḍita, Ngari Panchen, Tsongkhapa) draw an iron barrier against vigilante violence: *sgrol ba* requires an advanced *bodhisattva* free of *dveṣa* (anger), acting strictly after peaceful/enriching/magnetizing means fail, and possessing verifiable yogic mastery to guide the target’s *vijñāna* straight into pure rebirth or awakening—exposing ordinary retaliatory magic as pure *prātimokṣa* and *samaya* ruin.',
    teachingTakeaway:
      '*Abhicāra*/*sgrol ba* requires zero anger, direct *śūnyatā*, exhausted peaceful options, and verifiable *’pho ba* power—disqualifying ordinary ego-wrath.',
    distractorAnalysis: {
      1: {
        trapName: 'Anger-Equals-Wrath Confusion',
        whyTempting: 'Iconography shows fierce wrathful deities (*Bhairava*, *Heruka*).',
        refutation: 'Iconographic *krodha* symbolizes *compassionate energy* cutting *avidyā*, whereas egoic *dveṣa* (hatred) destroys *bodhicitta* and *samaya*.',
      },
      2: {
        trapName: 'Indulgence-Purchase Myth',
        whyTempting: 'Arbitrary institutional caricature.',
        refutation: 'No payment can license *ahiṃsā* violations in Buddhist ethics.',
      },
      3: {
        trapName: 'Caste Privilege Error',
        whyTempting: 'Hindu *Dharmaśāstra* grants *kṣatriyas* war-duties.',
        refutation: 'Vajrayāna *samaya* criteria are strictly *yogic and ethical*, independent of birth-caste.',
      },
    },
  },
  {
    id: 'vt-q247',
    number: 247,
    tier: 'Expert',
    subfield: 'sandhabhasa-hermeneutics-ethics',
    topic: 'Zhiwa Ö’s 1092 CE Open Letter: Text-Critical Filtering of Forgeries',
    sourceAnchor: 'Lha Bla ma Zhi ba ’od, Open Letter (*Bka’ shog*, 1092 CE); Karmay (1980)',
    stem: 'In 1092 CE, Yeshe Ö’s nephew, the Tibetan monk-prince **Zhiwa Ö** (*Zhi ba ’od*), issued a landmark open letter (*bka’ shog*). What unprecedented text-critical and ethical standard did Zhiwa Ö apply to Tibetan *tantric* manuscripts?',
    options: [
      'He declared all Sanskrit texts from India to be forged and promoted only indigenous Tibetan compositions',
      'He systematically differentiated authentic Indian Sanskrit *Anuttarayoga* Tantras (*Guhyasamāja*, *Hevajra*, *Cakrasaṃvara*) from dubious unattested apocryphal texts lacking Indian Sanskrit originals—condemning *sbyor sgrol* literalists who invoked spurious scriptures to justify sexual abuse and violence',
      'He banned all translation of *Nāgārjuna*’s *Mūlamadhyamakakārikā*',
      'He mandated that *Vajrayāna* initiates abandon *Prātimokṣa* vows completely',
    ],
    correctIndex: 1,
    correctExplanation:
      'Building on Yeshe Ö’s reforms, Zhiwa Ö’s 1092 CE *bka’ shog* is a milestone in Tibetan historical philology: he painstakingly listed genuine Indian-attested Tantras versus spurious or interpolated texts (*rgyud log*) circulating without Sanskrit lineage, exposing how unverified scriptures were being abused to justify *sbyor sgrol* sexual exploitation and murder.',
    teachingTakeaway:
      'Zhiwa Ö’s 1092 CE *Bka’ shog*: rigorous Sanskrit provenance-checking used to protect Tibetan *Vajrayāna* from spurious antinomian forgeries.',
    distractorAnalysis: {
      0: {
        trapName: 'Nativeness Reversal',
        whyTempting: 'Later Tibetan *gter ma* debates involved indigenous revelation.',
        refutation: 'Zhiwa Ö specifically championed *verified Indian Sanskrit* provenance as the gold standard.',
      },
      2: {
        trapName: 'Madhyamaka Ban Fantasy',
        whyTempting: 'Random anti-philosophical guess.',
        refutation: 'Western Tibetan *Sarma* scholarship deeply revered *Nāgārjuna* and *Atiśa*’s *Madhyamaka*.',
      },
      3: {
        trapName: 'Vinaya-Rejection Inversion',
        whyTempting: 'Reverses Zhiwa Ö’s entire purpose.',
        refutation: 'Zhiwa Ö was an ordained Guge monk-prince defending *Vinaya* integrity alongside authentic Indian Tantra.',
      },
    },
  },
  {
    id: 'vt-q248',
    number: 248,
    tier: 'Expert',
    subfield: 'sandhabhasa-hermeneutics-ethics',
    topic: 'Michael Broido’s Intentional Hermeneutic Under Parāśraya Compassion',
    sourceAnchor: 'Michael M. Broido, "Killing, Lying, Stealing, and Adultery: A Problem of Interpretation in the Tantras" (1988)',
    stem: 'In his landmark philosophical study of tantric *sandhābhāṣā* and ethics, how does **Michael Broido** analyze seemingly transgressive verses ("kill, lie, steal, commit adultery") beyond simple word-substitution codes?',
    options: [
      'He argues that tantric texts contain purely meaningless gibberish generated randomly',
      'He argues that *sandhābhāṣā* proves Tibetan translators never knew Sanskrit',
      'He claims *Hevajra* teaches literal theft to fund monastery libraries',
      'He analyzes *sandhā* ("intentional", *ābhiprāyika*) language as an *action-description hermeneutic*: actions cannot be evaluated from bare physical morphology alone, but require knowing the *intention* (*parāśraya*, acting solely for others’ liberation) and *contemplative referent* (*sādhana* / subtle-body meaning) encoded in *Pradīpoddyotana* and *Kālacakra* commentaries',
    ],
    correctIndex: 3,
    correctExplanation:
      'Broido (1988) showed that traditional Indo-Tibetan commentaries (*Pradīpoddyotana*, *Vimalaprabhā*, *Tsongkhapa*) do not treat *sandhābhāṣā* as mere secret slang; rather, *ābhiprāyika* ("intentional") interpretation examines *what action is actually being performed* given *parāśraya* (other-directed *bodhicitta* intention) and meditative context—dissolving apparent moral paradoxes rigorously.',
    teachingTakeaway:
      'Broido (1988): *Sandhā* hermeneutics evaluates *intention-governed action descriptions* (*parāśraya* + subtle-body referents), not bare literal surfaces.',
    distractorAnalysis: {
      0: {
        trapName: 'Nonsense Dismissal',
        whyTempting: 'Early Orientalists dismissed obscure tantras as gibberish.',
        refutation: 'Broido demonstrates tight logical and commentarial coherence across Sanskrit and Tibetan exegesis.',
      },
      1: {
        trapName: 'Translation-Incompetence Myth',
        whyTempting: 'Random philological skepticism.',
        refutation: 'Broido highlights the extraordinary precision of Tibetan *lotsāwas* in preserving Sanskrit *ṣaṭkoṭi* distinctions.',
      },
      2: {
        trapName: 'Utilitarian Theft Fallacy',
        whyTempting: 'Takes "steal" literally as monastic fundraising.',
        refutation: 'In *sandhābhāṣā*, "stealing" standardly denotes drawing *prāṇa*/bliss or liberating beings from *Māra*’s grip—never literal theft for profit.',
      },
    },
  },
  {
    id: 'vt-q249',
    number: 249,
    tier: 'Advanced',
    subfield: 'sandhabhasa-hermeneutics-ethics',
    topic: 'Hevajra & Cakrasaṃvara Redefining Śauca/Aśauca Against Dharmaśāstra',
    sourceAnchor: 'Hevajra Tantra II.ii–iii; Cakrasaṃvara Tantra; Manusmṛti Contrast',
    stem: 'When *Hevajra* and *Cakrasaṃvara* challenge orthodox Brahmanical *Dharmaśāstra* (*Manusmṛti*) purity codes (*śauca/aśauca*), what do they redefine as the *true* source of impurity (*aśauca*) and the *true* source of purity (*śauca*)?',
    options: [
      'True impurity is dualistic conceptual clinging (*vikalpa* / *grāhya–grāhaka*, including caste arrogance and aversion), whereas true purity is non-dual *bodhicitta* and *samatā* ("equal taste") free of grasping',
      'True impurity is touching *śūdra* shadows, while true purity is bathing three times daily in sacred rivers',
      'True purity is eating exclusively raw meat without any meditation',
      'True impurity is practicing *karuṇā* toward outcastes',
    ],
    correctIndex: 0,
    correctExplanation:
      'Against *Dharmaśāstra*’s ontological pollution model (where contact with outcastes, corpses, or bodily fluids externally defiles an *ātman*-caste status), *Anuttarayoga* Tantras relocate *aśauca* inside the *mind’s own reifying aversion and pride* (*vikalpa*). When *prajñā* cuts dualistic discrimination, *śauca* becomes *samatā*—non-dual *bodhicitta* compassion.',
    teachingTakeaway:
      '*Dharmaśāstra* locates pollution in caste/substances; *Anuttarayoga* locates *aśauca* in *dualistic vikalpa* and *śauca* in *samatā bodhicitta*.',
    distractorAnalysis: {
      1: {
        trapName: 'Brahmanical Orthodoxy Confusion',
        whyTempting: 'States the *Manusmṛti* view that Tantra attacks.',
        refutation: '*Hevajra* explicitly overturns caste-based pollution and ritual bathing.',
      },
      2: {
        trapName: 'Coarse Material Inversion',
        whyTempting: 'Assumes simply breaking taboos automatically purifies.',
        refutation: 'Breaking taboos out of egoic craving or bravado remains impure *vikalpa*; purity lies in non-dual *bodhicitta*.',
      },
      3: {
        trapName: 'Compassion Reversal',
        whyTempting: 'Applies *varṇa* avoidance to ethics.',
        refutation: 'Universal *karuṇā* embracing all castes is the beating heart of *Vajrayāna* *samaya*.',
      },
    },
  },
  {
    id: 'vt-q250',
    number: 250,
    tier: 'Expert',
    subfield: 'bliss-emptiness-yuganaddha',
    topic: 'Triadic Contrast: Cārvāka Hedonism, Kaula Śaktism & Buddhist Yuganaddha',
    sourceAnchor: 'Hevajra; Pañcakrama; Kālacakra; Sanderson & Wallace Comparative Analyses',
    stem: 'What exact philosophical triad differentiates Buddhist *Anuttarayoga* *yuganaddha* (Bliss–Emptiness Union) from *both* **Cārvāka** sensory hedonism and **Kaula Śaiva** non-dual tantra?',
    options: [
      'Buddhist *Anuttarayoga* rejects meditation entirely in favor of *Cārvāka* perception and *Śiva–Śakti* eternalism',
      'Buddhist *Anuttarayoga* differs only in wearing yellow robes instead of red',
      'Against *Cārvāka*’s transient ego-bound *kāmasukha*, Buddhist *yuganaddha* cultivates non-emissionary subtle-mind *mahāsukha* free of *tṛṣṇā*; against *Kaula Śaktism*’s substantialist *Ātman* (*Śiva–Śakti* divine ground), Buddhist *yuganaddha* anchors bliss strictly in *niḥsvabhāva śūnyatā* (*anātman*) and universal *bodhicitta*',
      '*Cārvāka* teaches *Prabhāsvara* Clear Light while *Kaula Śaivas* teach *Anātman*',
    ],
    correctIndex: 2,
    correctExplanation:
      'This three-way philosophical distinction captures the genius of Buddhist *Vajrayāna*: (1) versus *Cārvāka* (*kāma* as ordinary sensory craving), *Anuttarayoga* harnesses subtle *avadhūtī* bliss free of *tṛṣṇā* and emission; (2) versus *Kaula/Trika Śaivism* (which realizes *ānanda* as the eternal *Paramaśiva Ātman*), Buddhist Tantra insists bliss-awareness itself is *empty of intrinsic existence* (*niḥsvabhāva*), inseparable from *anātman* and *mahākaruṇā*.',
    teachingTakeaway:
      'Buddhist *Yuganaddha*: neither *Cārvāka* craving (*kāma*) nor *Kaula* eternal *Ātman–Śiva* bliss, but *niḥsvabhāva* Great Bliss united with Emptiness and Compassion.',
    distractorAnalysis: {
      0: {
        trapName: 'Double-Conflation Trap',
        whyTempting: 'Merges Buddhist Tantra with both rivals.',
        refutation: 'Buddhist *Anuttarayoga* explicitly refutes both *Cārvāka* sensualism and *Śaiva* *Ātman*-ontology.',
      },
      1: {
        trapName: 'Cosmetic Reduction',
        whyTempting: 'Shared ritual lexicon (*maṇḍala*, *mudrā*, *pīṭha*) can look superficially similar.',
        refutation: 'Beneath shared medieval vocabulary, *anātman* / *niḥsvabhāva śūnyatā* marks a foundational ontological divide from *Śaivism*.',
      },
      3: {
        trapName: 'School-Doctrine Swap',
        whyTempting: 'Scrambles the schools’ core tenets.',
        refutation: '*Cārvāka* denies subtle-body yogas and liberation; *Kaula Śaivas* affirm *Ātman/Śiva*, whereas Buddhism affirms *anātman*.',
      },
    },
  },
];
