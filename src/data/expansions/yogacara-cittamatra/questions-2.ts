import type { ExamQuestion } from '../../../types/philosophy.ts';

export const questionsPart2: ExamQuestion[] = [
  {
    id: 'yc-q151',
    number: 151,
    tier: 'Basic',
    subfield: 'trisvabhava-three-natures',
    topic: 'Rope-Snake Simile of the Three Natures',
    sourceAnchor: 'Trisvabhāva Pedagogical Tradition (Asaṅga / Sthiramati / Tibetan Manuals)',
    stem: 'In the classical rope-and-snake simile used to introduce *Trisvabhāva*, what does each element represent?',
    options: [
      'Snake = *Parikalpita* (unreal projection); Coiled hemp fibers = *Paratantra* (dependent basis); Absence of snake in the rope = *Pariniṣpanna* (consummate truth)',
      'Snake = *Pariniṣpanna*; Rope = *Parikalpita*; Darkness = *Ālayavijñāna*',
      'Rope = *Ātman*; Snake = *Brahman*; Light = *Nirvāṇa*',
      'Snake = *Pratītyasamutpāda*; Rope = *Svabhāva*; Hemp = *Īśvara*',
    ],
    correctIndex: 0,
    correctExplanation:
      'In twilight, a traveler mistakes a coiled rope for a snake: the *snake* is *parikalpita* (wholly non-existent superimposition); the *braided hemp rope* arising from fibers and twisting is *paratantra* (causally dependent appearance); and the *snake-lessness of the rope* is *pariniṣpanna* (ever-present emptiness of the imputed illusion).',
    teachingTakeaway:
      'Note one pedagogical caveat: Advaita Vedānta also uses the rope-snake for *Brahman*, whereas Yogācāra uses the rope specifically as *dependent paratantra* (never an eternal unconditioned *Ātman*).',
    distractorAnalysis: {
      1: {
        trapName: 'Inverted Simile Mapping',
        whyTempting: 'Swaps snake and snake-lessness.',
        refutation: 'The terrifying *snake* cannot represent ultimate *pariniṣpanna*!',
      },
      2: {
        trapName: 'Advaita Vedānta Conflation',
        whyTempting: 'Śaṅkara’s Advaita famously uses the exact *rajju-sarpa* (rope-snake) illustration.',
        refutation: 'In Yogācāra, the rope is *dependent origination* (*paratantra*), not eternal *Brahman*.',
      },
      3: {
        trapName: 'Theistic/Svabhāva Mix-up',
        whyTempting: 'Distractor.',
        refutation: 'Buddhism rejects *svabhāva* and *Īśvara*.',
      },
    },
  },
  {
    id: 'yc-q152',
    number: 152,
    tier: 'Intermediate',
    subfield: 'trisvabhava-three-natures',
    topic: 'Ten Kinds of Tattva Mapped to Trisvabhāva in MAV Ch. 3',
    sourceAnchor: 'Madhyāntavibhāga Ch. 3 (Tattva-pariccheda)',
    stem: 'In Chapter 3 (*Tattva*, "Reality") of the *Madhyāntavibhāga*, how does Maitreya–Vasubandhu correlate the **Fundamental Threefold Truth** (*mūla-tattva*) with *parikalpita*, *paratantra*, and *pariniṣpanna*?',
    options: [
      '*Parikalpita* is *always* non-existent (*asat*); *Paratantra* *exists* conventionally yet is *not ultimate* (*abhūta*); *Pariniṣpanna* is *both existent and non-existent* (existing as ultimate reality while being the non-existence of duality)',
      'All three are equally non-existent (*asat*) in *mūla-tattva*',
      'Only *parikalpita* is *mūla-tattva*; the other two are *upāya*',
      '*Paratantra* is *sat* and permanent, whereas *pariniṣpanna* is *asat*',
    ],
    correctIndex: 0,
    correctExplanation:
      '*Madhyāntavibhāga* 3.3–4 systematizes *mūla-tattva* across the Three Natures: *parikalpita* is strictly *asat* (non-existent); *paratantra* is *sad-abhūta* (it exists dependently, yet is *not* ultimate truth and harbors false duality); *pariniṣpanna* is *bhāvābhāva-samatā* (ultimate truth *consisting* in the non-existence of duality). MAV Ch. 3 then maps nine more topics (skandhas, marks, truths, etc.) onto this same *mūla-tattva*!',
    teachingTakeaway:
      'MAV Ch. 3 demonstrates that *Trisvabhāva* is the master template (*mūla-tattva*) organizing every classical Buddhist doctrine—from *skandhas* to the Four Noble Truths.',
    distractorAnalysis: {
      1: {
        trapName: 'Blanket Nihilism',
        whyTempting: 'Sounds Madhyamaka-like.',
        refutation: 'Contradicts MAV 1.1 and 3.3 explicitly.',
      },
      2: {
        trapName: 'Inverted Hierarchy',
        whyTempting: 'Pure distractor.',
        refutation: '*Parikalpita* is never truth (*tattva*).',
      },
      3: {
        trapName: 'Permanence Swap',
        whyTempting: 'Swaps *paratantra* and *pariniṣpanna*.',
        refutation: '*Paratantra* is conditioned/impermanent; *pariniṣpanna* is the ultimate truth (*satya*).',
      },
    },
  },
  {
    id: 'yc-q153',
    number: 153,
    tier: 'Advanced',
    subfield: 'trisvabhava-three-natures',
    topic: 'Four Noble Truths Reinterpreted via Trisvabhāva (MAV 3.7–9)',
    sourceAnchor: 'Madhyāntavibhāga 3.7–9; Asaṅga, Abhidharmasamuccaya',
    stem: 'In *Madhyāntavibhāga* 3.7–9, how are the Four Noble Truths (*duḥkha, samudaya, nirodha, mārga*) analyzed through the lens of the Three Natures?',
    options: [
      'Suffering (*duḥkha*) covers all Three Natures in distinct aspects (non-apprehension, grasping, and *tathatā*’s marklessness); Origin (*samudaya*) is *parikalpita* craving + *paratantra* karmic/predispositional seeds; Cessation (*nirodha*) is *pariniṣpanna* (and extinction of *paratantra*-defilement); Path (*mārga*) is pure *paratantra* realizing *pariniṣpanna*',
      'The Four Noble Truths belong exclusively to *parikalpita* and are rejected by Yogācāra',
      'Suffering is *pariniṣpanna* while Cessation is *parikalpita*',
      'Only the First Noble Truth applies to *ālayavijñāna*; the other three apply to physical atoms',
    ],
    correctIndex: 0,
    correctExplanation:
      'In MAV 3.7–9, Vasubandhu’s *Bhāṣya* shows how each Noble Truth maps cleanly onto *Trisvabhāva*: *duḥkha* manifests as imputed pain (*parikalpita*), conditioned *skandha* suffering (*paratantra*), and the markless truth of suffering (*pariniṣpanna*); *samudaya* arises via dualistic *abhiniveśa* and *vāsanā*; *nirodha* corresponds to *pariniṣpanna*’s primordial purity and non-arising of defilement; *mārga* is purified *paratantra* (*parijñā* + *prahāṇa* + *prāpti*).',
    teachingTakeaway:
      'Yogācāra never abandons the Four Noble Truths; it reveals *Trisvabhāva* as their deeper Mahāyāna diagnostic engine.',
    distractorAnalysis: {
      1: {
        trapName: 'Early-Buddhism Rejection Myth',
        whyTempting: 'Heart Sūtra says "no suffering, no origin..."',
        refutation: 'Yogācāra preserves all Four Noble Truths inside its Mahāyāna synthesis.',
      },
      2: {
        trapName: 'Total Inversion',
        whyTempting: 'Pure distractor.',
        refutation: 'Cessation (*nirodha*) aligns with *pariniṣpanna*, never *parikalpita*.',
      },
      3: {
        trapName: 'Atomist Mashup',
        whyTempting: 'Distractor.',
        refutation: 'No external atoms exist in MAV.',
      },
    },
  },
  {
    id: 'yc-q154',
    number: 154,
    tier: 'Advanced',
    subfield: 'trisvabhava-three-natures',
    topic: 'Twofold Division of Paratantra in Paramārtha vs. Xuanzang',
    sourceAnchor: 'Asaṅga, Mahāyānasaṃgraha 2.29; Xuanzang, Cheng Weishi Lun Ch. 8',
    stem: 'How do Xuanzang (*Cheng Weishi Lun* Ch. 8) and Paramārtha (*San wuxing lun*) differ on the question of whether *paratantra-svabhāva* contains *pure* (*anāsrava*) phenomena?',
    options: [
      'Xuanzang classifies pure uncontaminated Buddha-wisdoms (*Four Jñānas*) and Pure Lands as *purified paratantra* (causally conditioned *anāsrava* appearances), whereas Paramārtha tends to restrict *paratantra* to delusive *saṃsāric* appearances that dissolve to reveal pure *pariniṣpanna* / *amalavijñāna*',
      'Paramārtha held *paratantra* is eternal while Xuanzang held *paratantra* vanishes into total nothingness at Buddhahood',
      'Both agreed *paratantra* is exclusively unwholesome physical matter',
      'Neither mentions *paratantra* in their commentaries',
    ],
    correctIndex: 0,
    correctExplanation:
      'For Dharmapāla–Xuanzang, *paratantra* encompasses *all* conditioned (*saṃskṛta*) mental phenomena—both contaminated (*sa-āsrava*) *saṃsāric* mind and uncontaminated (*anāsrava*) *lokottara* Buddha-wisdoms (which still depend on pure *bījas* and conditions!). By contrast, Paramārtha (closer to *Trisvabhāvanirdeśa*’s emphasis on *paratantra* as *vikalpa* illusion) treats *paratantra* primarily as deluded dependent appearance that dissolves into *pariniṣpanna* / *amalavijñāna*.',
    teachingTakeaway:
      'In Faxiang, even a Buddha’s *Ādarśa-jñāna* is *anāsrava-paratantra* (conditioned pure wisdom), distinct from unconditioned *tathatā* (*pariniṣpanna*).',
    distractorAnalysis: {
      1: {
        trapName: 'Reversed Extinction Positions',
        whyTempting: 'Swaps Xuanzang and Paramārtha.',
        refutation: 'It is Xuanzang who retains *pure paratantra* (*Four Wisdoms*) at Buddhahood, whereas Paramārtha dissolves *ālaya/paratantra* delusion into *amalavijñāna*.',
      },
      2: {
        trapName: 'Materialist Misreading',
        whyTempting: 'Pure distractor.',
        refutation: 'Neither holds *paratantra* is mind-independent matter.',
      },
      3: {
        trapName: 'False Omission Claim',
        whyTempting: 'Pure distractor.',
        refutation: '*Trisvabhāva* is central to both thinkers.',
      },
    },
  },
  {
    id: 'yc-q155',
    number: 155,
    tier: 'Expert',
    subfield: 'trisvabhava-three-natures',
    topic: 'Trisvabhāvanirdeśa Attribution & Chronology',
    sourceAnchor: 'Vasubandhu (attr.), Trisvabhāvanirdeśa (TSN)',
    stem: 'Why do contemporary philologists (such as Fernando Tola, Carmen Dragonetti, and Matthew Kapstein) note textual nuances regarding *Trisvabhāvanirdeśa*’s relation to *Triṃśikā*?',
    options: [
      'Because *Trisvabhāvanirdeśa* is preserved only in Japanese haiku manuscripts from the 18th century',
      'Because while traditionally attributed to Vasubandhu, TSN uses a more lyrical, non-dualist idiom—identifying *citta* / *mūla-vijñāna* directly with the *māyā* magic-show and emphasizing simultaneous *yugapad* awakening—which aligns remarkably closely with *Madhyāntavibhāga* and *Alīkākāra* sensibilities',
      'Because TSN rejects *ālayavijñāna* completely as an unorthodox heresy',
      'Because TSN was actually written by Nāgārjuna before the *Saṃdhinirmocana Sūtra* existed',
    ],
    correctIndex: 1,
    correctExplanation:
      'Preserved in Sanskrit and Tibetan (and curiously *never translated into Chinese* by Paramārtha or Xuanzang!), *Trisvabhāvanirdeśa* bears Vasubandhu’s colophon attribution, yet exhibits subtle terminological echoes of *Dharmadharmatāvibhāga* and *Mahāyānasaṃgraha* (and *Alīkākāra*-leaning non-duality)—reminding scholars to distinguish TSN’s *māyā-elephant* synthesis from *Cheng Weishi Lun*’s *sākāra* scholasticism.',
    teachingTakeaway:
      'Fact check for specialists: *Trisvabhāvanirdeśa* was preserved in Sanskrit and Tibetan, *not* in the classical Chinese Taishō translations of Paramārtha or Xuanzang!',
    distractorAnalysis: {
      0: {
        trapName: 'Absurd Provenance Myth',
        whyTempting: 'Pure distractor.',
        refutation: 'TSN survives in original Sanskrit (38 *ślokas*) and Tibetan Tanjur.',
      },
      2: {
        trapName: 'Anti-Ālaya Fabrication',
        whyTempting: 'TSN doesn’t dwell on *ālayavijñāna* at length.',
        refutation: 'TSN v. 6 explicitly mentions *mūla-vijñāna* / *ālayavijñāna* (*ālaya* as the root of appearance).',
      },
      3: {
        trapName: 'Chronological Inversion',
        whyTempting: 'Nāgārjuna also uses *māyā* similes.',
        refutation: 'TSN explicitly teaches Yogācāra *Trisvabhāva*, centuries after Nāgārjuna.',
      },
    },
  },
  {
    id: 'yc-q156',
    number: 156,
    tier: 'Intermediate',
    subfield: 'trisvabhava-three-natures',
    topic: 'Asaṅga’s Three-Fold Non-Duality in Mahāyānasaṃgraha',
    sourceAnchor: 'Asaṅga, Mahāyānasaṃgraha 2.26–28',
    stem: 'In *Mahāyānasaṃgraha* Ch. 2, how does Asaṅga demonstrate that *parikalpita*, *paratantra*, and *pariniṣpanna* are neither three isolated things nor simply one undifferentiated blur?',
    options: [
      'By explaining that *paratantra* is *itself* perceived as *parikalpita* when grasped dualistically, and *itself* realized as *pariniṣpanna* when freed from that dualistic grasping—so the Three Natures are distinct *modes of construing* the same dependent locus',
      'By proving they live in three separate spheres of the atmosphere',
      'By equating *parikalpita* with earth, *paratantra* with water, and *pariniṣpanna* with fire',
      'By rejecting *paratantra* completely in Ch. 2',
    ],
    correctIndex: 0,
    correctExplanation:
      'Asaṅga (MSg 2.17, 2.26–29) shows that *paratantra* is *dependent* (*paratantra*) insofar as it arises from *bīja* conditions; it manifests as *parikalpita* insofar as it serves as the object of dualistic delusion; and its very lack of dualistic essence is *pariniṣpanna*—preserving analytical rigor without triplicating reality into three worlds.',
    teachingTakeaway:
      'Think of the Three Natures as **three ways of experiencing one phenomenon**, not three separate ontological apartments.',
    distractorAnalysis: {
      1: {
        trapName: 'Spatial Cosmology Error',
        whyTempting: 'Pure distractor.',
        refutation: 'Three Natures are non-spatial phenomenological modes.',
      },
      2: {
        trapName: 'Elemental Allegory',
        whyTempting: 'Distractor.',
        refutation: 'Never used in MSg Ch. 2.',
      },
      3: {
        trapName: 'Paratantra Denial',
        whyTempting: 'Pure distractor.',
        refutation: '*Paratantra* is literally the central hinge of MSg Ch. 2.',
      },
    },
  },
  {
    id: 'yc-q157',
    number: 157,
    tier: 'Basic',
    subfield: 'asraya-paravrtti-wisdoms',
    topic: 'Meaning of "Āśraya-parāvṛtti"',
    sourceAnchor: 'Triṃśikā v. 29; Mahāyānasūtrālaṅkāra Ch. 9',
    stem: 'What does the Sanskrit term *āśraya-parāvṛtti* literally signify in Yogācāra soteriology?',
    options: [
      '"Destruction of consciousness"—total annihilation of all awareness into non-existence',
      '"Transformation / Revolution of the Basis"—a fundamental turning-over of *ālayavijñāna* and the cognitive foundation from defiled *saṃsāric* functioning into undefiled awakened wisdom',
      '"Flight to a distant paradise"—leaving earth physically for a material heaven',
      '"Accumulation of external atoms"—gathering pure physical matter to build a Buddha body',
    ],
    correctIndex: 1,
    correctExplanation:
      '*Āśraya* means "support/basis" (chiefly *ālayavijñāna* as the seed-repository and psycho-cognitive substrate), and *parāvṛtti* (*parā-√vṛt*) means "turning around / complete revolution." Thus *āśraya-parāvṛtti* is the radical overturning of the samsaric operating system into the *anāsrava-dhātu* of the Four Wisdoms.',
    teachingTakeaway:
      'Unlike *nirvāṇa* metaphors of simply "blowing out" a candle, *parāvṛtti* highlights **structural conversion**: deluded energy turns around into wisdom.',
    distractorAnalysis: {
      0: {
        trapName: 'Ucchedavāda Misreading',
        whyTempting: 'Confuses *parāvṛtti* with extinguishing consciousness.',
        refutation: 'Verse 29–30 defines it as *lokottara-jñāna* and *sukha*, never blank extinction.',
      },
      2: {
        trapName: 'Spatial Escape Error',
        whyTempting: 'Pure Land devotion speaks of distant buddhafields.',
        refutation: '*Āśraya-parāvṛtti* occurs right within the practitioner’s own cognitive basis (*āśraya*).',
      },
      3: {
        trapName: 'Materialist Fabrication',
        whyTempting: 'Pure distractor.',
        refutation: 'Yogācāra denies physical *paramāṇus*.',
      },
    },
  },
  {
    id: 'yc-q158',
    number: 158,
    tier: 'Intermediate',
    subfield: 'asraya-paravrtti-wisdoms',
    topic: 'Four Types of Nirvāṇa in Cheng Weishi Lun Ch. 10',
    sourceAnchor: 'Xuanzang, Cheng Weishi Lun Ch. 10',
    stem: 'In *Cheng Weishi Lun* Ch. 10, what are the Four Types of Nirvāṇa, and which one is uniquely possessed by a fully awakened Buddha rather than an Arhat or ordinary sentient being?',
    options: [
      '1. Naturally Pure (*prakṛti-śuddha*, possessed by all beings); 2. With Remainder (*sopadhiśeṣa*, Arhat alive); 3. Without Remainder (*nirupadhiśeṣa*, Arhat post-death); 4. Non-Abiding (*apratisṭhita-nirvāṇa*, uniquely possessed by Buddhas)',
      '1. Waking Nirvāṇa; 2. Dreaming Nirvāṇa; 3. Sleeping Nirvāṇa; 4. Fainting Nirvāṇa',
      '1. Earth Nirvāṇa; 2. Water Nirvāṇa; 3. Fire Nirvāṇa; 4. Air Nirvāṇa',
      '1. *Parikalpita*; 2. *Paratantra*; 3. *Pariniṣpanna*; 4. *Ālaya*',
    ],
    correctIndex: 0,
    correctExplanation:
      'Xuanzang systematizes four *nirvāṇas*: (1) *Benlai zixing qingjing niepan* (primordial purity of *tathatā*—shared by all dharmas/beings); (2) *Youyu yi niepan* (with *saṃsāric* bodily remainder—Arhats and Buddhas); (3) *Wuyu yi niepan* (without *duḥkha* skandha remainder); and (4) *Wuzhu chu niepan* (*apratisṭhita-nirvāṇa*—possessed *exclusively* by Buddhas, neither trapped in *saṃsāra* nor resting in quietist withdrawal).',
    teachingTakeaway:
      'Ordinary beings only have #1 (primordial *tathatā* purity); Arhats attain #2 and #3; **Buddhas** alone manifest #4 (*apratisṭhita-nirvāṇa*)!',
    distractorAnalysis: {
      1: {
        trapName: 'Consciousness-States Substitution',
        whyTempting: 'Four states look like Vedāntic *avasthās*.',
        refutation: 'Completely unrelated to *Cheng Weishi Lun* Ch. 10.',
      },
      2: {
        trapName: 'Elemental Error',
        whyTempting: 'Distractor.',
        refutation: 'Nothing to do with the four elements.',
      },
      3: {
        trapName: 'Taxonomy Mashup',
        whyTempting: 'Genuine Yogācāra terms.',
        refutation: 'Those are the Three Natures plus 8th consciousness, not the four *nirvāṇas*.',
      },
    },
  },
  {
    id: 'yc-q159',
    number: 159,
    tier: 'Advanced',
    subfield: 'asraya-paravrtti-wisdoms',
    topic: 'Vimuktikāya vs. Dharmakāya in Triṃśikā v. 30',
    sourceAnchor: 'Vasubandhu, Triṃśikā v. 30; Cheng Weishi Lun Ch. 10',
    stem: 'In *Triṃśikā* v. 30 (*sukho vimuktikāyo ’sau dharmākhyo ’yaṃ mahāmuneḥ*), why does Vasubandhu mention *both* *vimuktikāya* ("body of liberation") and *dharma[kāya]* ("body of the Great Sage’s Dharma")?',
    options: [
      'To distinguish Śrāvaka/Pratyekabuddha liberation (*vimuktikāya*, freed from *kleśāvaraṇa* only) from the Great Sage’s (Buddha’s) supreme *Dharmakāya* (freed from *both* *kleśāvaraṇa* and *jñeyāvaraṇa*, manifesting infinite virtues)',
      'To claim Śrāvakas attain a higher body than Buddhas',
      'To assert that Buddhas possess a physical body made of indestructible external iron atoms',
      'To reject the possibility of liberation for all beings',
    ],
    correctIndex: 0,
    correctExplanation:
      'According to Sthiramati and Dharmapāla on v. 30, *vimuktikāya* designates the liberation-body shared by Arhats and Buddhas (freedom from *kleśāvaraṇa*), whereas *dharmākhyo ’yaṃ mahāmuneḥ* (the *Dharmakāya* of the Great Sage) belongs *uniquely* to Buddhas who have eliminated *jñeyāvaraṇa* as well and perfected the Four Wisdoms.',
    teachingTakeaway:
      'Notice how the *very last line* of the *Triṃśikā* gracefully honors Śrāvaka *vimuktikāya* while elevating Buddha *Dharmakāya*!',
    distractorAnalysis: {
      1: {
        trapName: 'Vehicle Ranking Inversion',
        whyTempting: 'Pure distractor.',
        refutation: 'Mahāyāna always places Buddha *Dharmakāya* (*Mahāmuni*) above Śrāvaka *vimuktikāya*.',
      },
      2: {
        trapName: 'Physicalist Body Error',
        whyTempting: 'Word *kāya* ("body").',
        refutation: 'Both *vimuktikāya* and *dharmakāya* denote unconditioned/gnostic purity (*anāsrava-dhātu*), never external iron atoms.',
      },
      3: {
        trapName: 'Nihilistic Misreading',
        whyTempting: 'Pure distractor.',
        refutation: 'Verse 30 literally celebrates *sukho vimuktikāyo* (blissful liberation-body).',
      },
    },
  },
  {
    id: 'yc-q160',
    number: 160,
    tier: 'Intermediate',
    subfield: 'asraya-paravrtti-wisdoms',
    topic: 'Twofold Knowledge of Pratyavekṣaṇa-jñāna',
    sourceAnchor: 'Mahāyānasūtrālaṅkāra 9.72–73; Cheng Weishi Lun Ch. 10',
    stem: 'How does *Pratyavekṣaṇa-jñāna* (Discerning Wisdom, transformed 6th *manovijñāna*) differ in function from *Ādarśa-jñāna* (Great Mirror Wisdom, transformed 8th *ālayavijñāna*)?',
    options: [
      '*Ādarśa-jñāna* reflects all phenomena impartially and non-analytically like a silent mirror serving as the foundation, whereas *Pratyavekṣaṇa-jñāna* actively discerns the specific (*svalakṣaṇa*) and general (*sāmānyalakṣaṇa*) traits of dharmas and capacities of beings in order to teach the Dharma and resolve doubts',
      '*Ādarśa-jñāna* is unwholesome while *Pratyavekṣaṇa-jñāna* is neutral',
      '*Pratyavekṣaṇa-jñāna* only operates during dreamless sleep',
      'There is no difference; both transform out of the 8th consciousness',
    ],
    correctIndex: 0,
    correctExplanation:
      'In MSA 9.68–73 and *Cheng Weishi Lun* Ch. 10: *Ādarśa* is like a stationary clear mirror reflecting all objects passively without conceptualization or active pedagogical articulation; *Pratyavekṣaṇa* is the articulate, diagnostic wisdom (transformed *manovijñāna*) that examines every particular dharma, masters *samādhis* and *dhāraṇīs*, and preaches tailored Dharma in the assembly.',
    teachingTakeaway:
      'Mirror (*Ādarśa*) = panoramic non-reactive reception; Discerning (*Pratyavekṣaṇa*) = razor-sharp pedagogical precision without *vikalpa* clinging.',
    distractorAnalysis: {
      1: {
        trapName: 'Moral Confusion',
        whyTempting: 'Pure distractor.',
        refutation: 'All four wisdoms are purely *anāsrava* and *kuśala*.',
      },
      2: {
        trapName: 'Dream-State Fabrication',
        whyTempting: 'Pure distractor.',
        refutation: 'A Buddha’s *Pratyavekṣaṇa-jñāna* operates effortlessly while teaching.',
      },
      3: {
        trapName: 'Source Confusion',
        whyTempting: 'Both are wisdoms.',
        refutation: '*Pratyavekṣaṇa* transforms the *6th* (*manovijñāna*), whereas *Ādarśa* transforms the *8th* (*ālaya*).',
      },
    },
  },
  {
    id: 'yc-q161',
    number: 161,
    tier: 'Expert',
    subfield: 'asraya-paravrtti-wisdoms',
    topic: 'Three Stages of Kliṣṭamanas Abandonment Across Bhūmis',
    sourceAnchor: 'Xuanzang, Cheng Weishi Lun Ch. 4–5 & Ch. 10',
    stem: 'In Dharmapāla–Xuanzang’s developmental model (*Cheng Weishi Lun* Ch. 4–5), what happens to the seventh consciousness (*kliṣṭamanas*) across the stages from *prayoga-mārga* to the 8th *bhūmi* and Buddhahood?',
    options: [
      'It is completely annihilated permanently at the 1st *bhūmi* (*darśana-mārga*) with zero later activity',
      'Its *parikalpita* coarse views cease at *darśana-mārga* (1st *bhūmi*); it temporarily flips into *Samatā-jñāna* during non-conceptual equipoise on *bhūmis* 1–7 while its innate subtle ego-clinging (*sahaja*) re-emerges in post-meditation; from the 8th *bhūmi* onward its *kleśāvaraṇa* activity ceases completely; and at Buddhahood its subtle *jñeyāvaraṇa* vanishes permanently',
      'It remains completely unchanged until *parinirvāṇa* after death',
      'It only arises at the 8th *bhūmi* for the first time',
    ],
    correctIndex: 1,
    correctExplanation:
      'Xuanzang maps *kliṣṭamanas*’s purification with surgical precision: (1) coarse *vikalpita* self-views end at 1st *bhūmi* (*darśana-mārga*); (2) on *bhūmis* 1–7, *kliṣṭamanas* is suspended in *nirvikalpa* equipoise (where *Samatā-jñāna* flashes) yet *sahaja* (innate) *ātma-grāha* resurfaces in *pṛṣṭhalabdha*; (3) at the irreversible 8th *bhūmi* (*Acalā*), all active *kleśāvaraṇa* ego-outflows cease permanently; (4) at the 10th *bhūmi*’s end (*vajropama-samādhi*), residual *jñeyāvaraṇa* *bījas* are incinerated.',
    teachingTakeaway:
      'Even an enlightened Bodhisattva on *bhūmis* 1–7 still experiences subtle *sahaja* ego-echoes outside deep meditation until reaching the irreversible 8th *bhūmi* (*Acalā*)!',
    distractorAnalysis: {
      0: {
        trapName: 'Premature Eradication Error',
        whyTempting: '*Triṃśikā* v. 7 says *kliṣṭamanas* ceases in *lokottara-mārga*.',
        refutation: 'On *bhūmis* 1–7, *lokottara* equipoise suspends it *temporarily*; only at 8th *bhūmi* / Arhatship is *kleśāvaraṇa* active ego-grasping permanently halted.',
      },
      2: {
        trapName: 'Path-Stagnation Fallacy',
        whyTempting: 'Pure distractor.',
        refutation: 'Negates the entire ten-*bhūmi* purification arc.',
      },
      3: {
        trapName: 'Reversed Timeline',
        whyTempting: 'Pure distractor.',
        refutation: '*Kliṣṭamanas* operates beginninglessly in all *saṃsāric* beings.',
      },
    },
  },
  {
    id: 'yc-q162',
    number: 162,
    tier: 'Intermediate',
    subfield: 'sakara-vs-nirakara',
    topic: 'Dharmapāla’s Two Sub-Divisions of Nimitta & Darśana',
    sourceAnchor: 'Cheng Weishi Lun Ch. 2',
    stem: 'In Dharmapāla’s *sākāra* model (*Cheng Weishi Lun* Ch. 2), how do the two inner cognitive parts—*nimitta-bhāga* (image-part) and *darśana-bhāga* (seeing-part)—interact in a single perceptual moment?',
    options: [
      '*Nimitta-bhāga* is an external physical atom outside the mind, and *darśana-bhāga* shoots laser beams out of the eye',
      'Both *nimitta-bhāga* (the appearing perceptual form) and *darśana-bhāga* (the cognizing subjective aspect) arise *simultaneously inside the same momentary consciousness* from shared or coordinated *bījas*, giving the phenomenology of subject-knowing-object without any external physical bridge',
      '*Darśana-bhāga* occurs in one lifetime and *nimitta-bhāga* occurs in the next lifetime',
      'Only *ālayavijñāna* has *nimitta-bhāga*, while the six senses have only *darśana-bhāga*',
    ],
    correctIndex: 1,
    correctExplanation:
      'For Dharmapāla, every moment of any of the eight consciousnesses bifurcates internally into *nimitta* (the phenomenal form/aspect appearing as object) and *darśana* (the cognitive apprehension of that aspect), both grounded in *svasaṃvitti* (self-witnessing). Because both belong to *paratantra*, perceiving blue is an entirely intra-mental dependent transformation.',
    teachingTakeaway:
      'Dharmapāla explains the subject-object structure of experience *without* stepping outside consciousness—unlike Sautrāntika (*external cause*) and unlike Sthiramati (*nimitta/darśana* = unreal).',
    distractorAnalysis: {
      0: {
        trapName: 'Naive Realist Projection',
        whyTempting: 'Visual perception feels outward.',
        refutation: 'Both *nimitta* and *darśana* are *internal divisions* (*bhāga*) of *vijñāna*, never external atoms.',
      },
      2: {
        trapName: 'Temporal Split Error',
        whyTempting: 'Sautrāntika has a 1-instant lag between external object and mental *ākāra*.',
        refutation: 'In Dharmapāla’s Yogācāra, *nimitta* and *darśana* are *simultaneous* (*sahabhū*) divisions of the *same* momentary cognition.',
      },
      3: {
        trapName: 'Partial Distribution Error',
        whyTempting: 'Pure distractor.',
        refutation: 'Dharmapāla holds *all eight* consciousnesses possess all four *bhāgas*.',
      },
    },
  },
  {
    id: 'yc-q163',
    number: 163,
    tier: 'Advanced',
    subfield: 'sakara-vs-nirakara',
    topic: 'Shelun vs. Dilun vs. Faxiang in Early Chinese Yogācāra',
    sourceAnchor: 'Chinese Buddhist Historiography (6th–7th c. CE)',
    stem: 'Which historical triad accurately characterizes the three competing Chinese Yogācāra currents that Xuanzang sought to reconcile through his pilgrimage to India?',
    options: [
      '1. *Dilun* (based on Vasubandhu’s *Daśabhūmika-vyākhyā*, split North/South on *ālaya* vs. *tathatā*); 2. *Shelun* (Paramārtha’s *Mahāyānasaṃgraha* synthesis positing a 9th *amalavijñāna*); 3. *Faxiang* (Xuanzang–Kuiji’s Nālandā/Dharmapāla orthodoxy upholding 8 consciousnesses and *pañca-gotra*)',
      '1. Theravāda; 2. Jainism; 3. Vaiśeṣika',
      '1. Pure Land; 2. Shingon; 3. Soto Zen',
      '1. Sautrāntika; 2. Vaibhāṣika; 3. Pudgalavāda',
    ],
    correctIndex: 0,
    correctExplanation:
      'Before Xuanzang departed in 629 CE, Chinese scholars argued fiercely between the Northern/Southern **Dilun** traditions (diverging over whether *ālayavijñāna* was pure *tathatā* or deluded *saṃsāra*) and Paramārtha’s **Shelun** school (introducing a 9th *amalavijñāna*). Xuanzang returned with Dharmapāla’s Nālandā scholarship to establish **Faxiang** (Weishi), insisting on strictly eight consciousnesses, conditioned *ālaya*, and *pañca-gotra*.',
    teachingTakeaway:
      'Dilun (地論) → Shelun (攝論) → Faxiang (法相): knowing these three Chinese Yogācāra strata clarifies *why* Xuanzang’s pilgrimage happened!',
    distractorAnalysis: {
      1: {
        trapName: 'Non-Chinese / Non-Yogācāra Mashup',
        whyTempting: 'Pure distractor.',
        refutation: 'None of these are Chinese Yogācāra schools.',
      },
      2: {
        trapName: 'Japanese/Tang Later Schools',
        whyTempting: 'Well-known East Asian schools.',
        refutation: 'Shingon and Sōtō Zen arose centuries later in Japan and are not Yogācāra translation schools.',
      },
      3: {
        trapName: 'Indian Hīnayāna List',
        whyTempting: 'Early Buddhist schools.',
        refutation: 'Those are Indian *Nikāya* / Abhidharma schools, not Chinese Yogācāra currents.',
      },
    },
  },
  {
    id: 'yc-q164',
    number: 164,
    tier: 'Expert',
    subfield: 'sakara-vs-nirakara',
    topic: 'Awakening of Faith (Dasheng qixin lun) vs. Xuanzang’s Faxiang',
    sourceAnchor: 'Dasheng qixin lun (T1666); Cheng Weishi Lun (T1585)',
    stem: 'What fundamental metaphysical difference separates the *Awakening of Faith in the Mahāyāna* (*Dasheng qixin lun*) from Xuanzang’s *Cheng Weishi Lun* regarding *tathatā* and *ālayavijñāna*?',
    options: [
      'The *Awakening of Faith* posits "One Mind with Two Gateways" where *ālayavijñāna* is the non-dual *intersection* of unconditioned *tathatā* and ignorance, and *tathatā* actively "perfumes" (*xunxi*) ignorance back toward enlightenment—whereas *Cheng Weishi Lun* strictly forbids unconditioned *tathatā* from being perfumed or causally interacting as *ālaya*',
      'The *Awakening of Faith* denies *tathatā* exists, whereas *Cheng Weishi Lun* asserts *tathatā* creates physical atoms',
      'Both texts defend *pañca-gotra* and *icchantikas* identically',
      '*Cheng Weishi Lun* was written before the *Awakening of Faith* by Paramārtha',
    ],
    correctIndex: 0,
    correctExplanation:
      'In *Awakening of Faith*, *ālayavijñāna* is a dynamic fusion of unarising-unceasing (*tathatā*) and arising-ceasing (*avidyā*), and *tathatā* itself exerts active internal "perfuming" (*neixun*) awakening beings universally. Xuanzang and Kuiji vehemently rejected "tathatā perfuming" (*zhenru xunxi*) because unconditioned *tathatā* cannot undergo causal modification (*kṣaṇika/kexun*)—relying instead on *anāsrava-bījas* inside *ālaya*.',
    teachingTakeaway:
      'Can the Unconditioned (*tathatā*) actively perfume and change? *Awakening of Faith* says YES (powering Huayan/Chan); Xuanzang’s *Cheng Weishi Lun* says NO (preserving strict Abhidharma causality)!',
    distractorAnalysis: {
      1: {
        trapName: 'Reversed Tathatā Roles',
        whyTempting: 'Pure distractor.',
        refutation: 'Completely contradicts both texts.',
      },
      2: {
        trapName: 'Universalism Erasure',
        whyTempting: 'Both are Chinese classics.',
        refutation: '*Awakening of Faith* teaches universal innate enlightenment (*benjue*); Faxiang teaches *pañca-gotra* (*icchantikas*).',
      },
      3: {
        trapName: 'Chronology & Authorship Error',
        whyTempting: 'Paramārtha was traditionally linked to *Awakening of Faith*’s translation.',
        refutation: '*Cheng Weishi Lun* was compiled by Xuanzang in 659 CE—nearly a century *after* Paramārtha (d. 569 CE) and *Awakening of Faith*!',
      },
    },
  },
  {
    id: 'yc-q165',
    number: 165,
    tier: 'Intermediate',
    subfield: 'sakara-vs-nirakara',
    topic: 'Jñānaśrīmitra’s Sākārasiddhiśāstra Defense',
    sourceAnchor: 'Jñānaśrīmitra, Sākārasiddhiśāstra (11th c. Vikramaśīla)',
    stem: 'How does the late Vikramaśīla master Jñānaśrīmitra (*Sākārasiddhiśāstra*) defend *Satyākāravāda* against *Nirākāravāda*’s claim that phenomenal *ākāras* are false illusions?',
    options: [
      'He argues that whatever appears vividly in direct perception (*pratyakṣa*) must be genuinely present in awareness (*satya*), because a non-existent illusory *ākāra* (*alīka*) lacks causal efficacy (*arthakriyā*) and cannot explain why awareness manifests *blue* specifically rather than *yellow*',
      'He admits external physical atoms are real after all',
      'He claims *Nirākāravāda* is superior and abandons *Sākāra*',
      'He appeals solely to Tibetan *Terma* treasure texts',
    ],
    correctIndex: 0,
    correctExplanation:
      'Jñānaśrīmitra (and his student Ratnakīrti) argues in *Sākārasiddhiśāstra* that since Dharmakīrti defines the real as *arthakriyā-samartha* (causally efficacious) and direct perception (*pratyakṣa*) grasps real *svalakṣaṇas*, the vivid *ākāra* appearing in immediate awareness cannot be a wholly non-existent *alīka* phantom; it is a real, non-dual manifestation of luminous cognition (*citra-advaita*).',
    teachingTakeaway:
      'Notice how Jñānaśrīmitra mobilizes **Dharmakīrti’s own Pramāṇa criteria** (*pratyakṣa* + *arthakriyā*) to defend *Satyākāravāda*!',
    distractorAnalysis: {
      1: {
        trapName: 'Externalist Misattribution',
        whyTempting: 'Talks of *arthakriyā* and *svalakṣaṇa*.',
        refutation: 'Jñānaśrīmitra is a committed Yogācāra idealist, never an externalist.',
      },
      2: {
        trapName: 'Position Reversal',
        whyTempting: 'Pure distractor.',
        refutation: 'The very title *Sākārasiddhiśāstra* means "Treatise Establishing *Sākāravāda*."',
      },
      3: {
        trapName: 'Cultural/Temporal Anachronism',
        whyTempting: 'Pure distractor.',
        refutation: 'Jñānaśrīmitra was an 11th-century Indian logician at Vikramaśīla.',
      },
    },
  },
  {
    id: 'yc-q166',
    number: 166,
    tier: 'Advanced',
    subfield: 'samdhinirmocana-three-turnings',
    topic: 'Saṃdhinirmocana on Śamatha–Vipaśyanā Objects (Ch. 8)',
    sourceAnchor: 'Saṃdhinirmocana Sūtra Ch. 8 (Maitreya)',
    stem: 'In *Saṃdhinirmocana* Ch. 8, what four meditative objects (*ālambana*) are taught for *śamatha* and *vipaśyanā*—moving from conceptual representation to complete non-conceptual realization?',
    options: [
      '1. Conceptual meditative image (*savikalpa-pratibimba*); 2. Non-conceptual meditative image (*nirvikalpa-pratibimba*); 3. Limit of phenomena (*vastu-paryantatā*); 4. Accomplishment of the task (*kārya-pariniṣpatti*, *āśraya-parāvṛtti*)',
      '1. Earth; 2. Water; 3. Fire; 4. Wind',
      '1. Hell; 2. Preta; 3. Animal; 4. Human',
      '1. *Nimitta*; 2. *Darśana*; 3. *Svasaṃvitti*; 4. *Svasaṃvitti-saṃvitti*',
    ],
    correctIndex: 0,
    correctExplanation:
      'Chapter 8’s *Caturvidhālambana* ("Four Objects of Meditation") is foundational to both Tibetan *Lam rim* (Tsongkhapa’s *Śamatha/Vipaśyanā* chapters quote it extensively!) and Chinese Yogācāra: (1) conceptual reflection (*savikalpa-pratibimba* for *vipaśyanā*), (2) non-conceptual concentration image (*nirvikalpa-pratibimba* for *śamatha*), (3) *vastu-paryantatā* (all-encompassing *tathatā* and *skandha* limits), and (4) *kārya-pariniṣpatti* (*āśraya-parāvṛtti*).',
    teachingTakeaway:
      'Almost the entire Tibetan *śamatha–vipaśyanā* meditation curriculum traces straight back to *Saṃdhinirmocana* Ch. 8!',
    distractorAnalysis: {
      1: {
        trapName: 'Four Elements Mashup',
        whyTempting: '*Kasiṇa* meditation uses elements.',
        refutation: 'Not the four *ālambanas* of *Saṃdhinirmocana* Ch. 8.',
      },
      2: {
        trapName: 'Rebirth Realms Substitution',
        whyTempting: 'Pure distractor.',
        refutation: 'Unrelated to Ch. 8.',
      },
      3: {
        trapName: 'Catur-bhāga Conflation',
        whyTempting: 'Also a fourfold Yogācāra list.',
        refutation: 'Dharmapāla’s four cognitive divisions (*bhāgas*) are epistemological, not Ch. 8’s four meditative *ālambanas*.',
      },
    },
  },
  {
    id: 'yc-q167',
    number: 167,
    tier: 'Intermediate',
    subfield: 'maitreya-asanga-corpus',
    topic: 'Six Pāramitās in Mahāyānasaṃgraha Ch. 4',
    sourceAnchor: 'Asaṅga, Mahāyānasaṃgraha Ch. 4',
    stem: 'How does Asaṅga in *Mahāyānasaṃgraha* Ch. 4 distinguish authentic Mahāyāna practice of the six *pāramitās* from ordinary mundane virtue?',
    options: [
      'By showing each *pāramitā* must be anchored in *nirvikalpa-jñāna* (non-conceptual realization of *vijñaptimātra* / *trisvabhāva*—seeing giver, gift, and recipient as empty of *parikalpita* duality) and dedicated to supreme *bodhi* rather than worldly rewards',
      'By claiming Mahāyāna practitioners never practice generosity (*dāna*) or ethics (*śīla*) at all',
      'By restricting *pāramitā* practice exclusively to reciting Sanskrit mantras',
      'By insisting *prajñā* alone suffices without the other five *pāramitās*',
    ],
    correctIndex: 0,
    correctExplanation:
      'In MSg Ch. 4, Asaṅga integrates the six *pāramitās* directly with Chs. 2–3: each *pāramitā* becomes "perfection" (*pāramitā*) only when free from *parikalpita* grasping at agent/act/object (*trimaṇḍala-pariśuddhi*) and rooted in *nirvikalpa-jñāna* and *mahākaruṇā*, while *dāna–kṣānti* also balance *prajñā* and *dhyāna* mutually.',
    teachingTakeaway:
      'Yogācāra epistemology is never divorced from Mahāyāna ethics: *Trisvabhāva* non-duality is what turns ordinary charity into *dāna-pāramitā*.',
    distractorAnalysis: {
      1: {
        trapName: 'Antinomian Misreading',
        whyTempting: 'Pure distractor.',
        refutation: 'MSg Ch. 4–6 meticulously codifies *śīla* and all six *pāramitās*.',
      },
      2: {
        trapName: 'Tantric Reductionism',
        whyTempting: 'Pure distractor.',
        refutation: 'Classical Asaṅga teaches the six *pāramitās*, not mantra-exclusivism.',
      },
      3: {
        trapName: 'One-Pāramitā Reduction',
        whyTempting: '*Prajñāpāramitā* is supreme.',
        refutation: 'Asaṅga explicitly explains why all six *pāramitās* are mutually indispensable (and correlates them with the three *śikṣās*).',
      },
    },
  },
  {
    id: 'yc-q168',
    number: 168,
    tier: 'Advanced',
    subfield: 'maitreya-asanga-corpus',
    topic: 'Mahāyānasaṃgraha Five Reasons for Mahāyāna Authenticity',
    sourceAnchor: 'Asaṅga, Mahāyānasūtrālaṅkāra Ch. 1; Ratnagotravibhāga / Vyākhyāyukti',
    stem: 'When Śrāvakayāna opponents attacked Mahāyāna sūtras (including Yogācāra texts) as late fabrications, how did Asaṅga (*Mahāyānasūtrālaṅkāra* Ch. 1) and Vasubandhu (*Vyākhyāyukti*) defend Mahāyāna as genuine *Buddhavacana*?',
    options: [
      'By claiming Mahāyāna was never spoken by Śākyamuni Buddha and admitting it is superior despite being non-canonical',
      'By arguing Mahāyāna shares the exact *Dharmatā* criteria of *Buddhavacana* (eliminating *kleśas*, agreeing with *pratītyasamutpāda*, teaching *anātman/śūnyatā*), was withheld from unprepared audiences (*asama-kāla*), and that Śrāvaka canons themselves lack the complete teachings needed for full Buddhahood',
      'By forging copper-plate royal inscriptions dated to King Aśoka',
      'By rejecting the Pāli and Āgama canons as heretical',
    ],
    correctIndex: 1,
    correctExplanation:
      'In *Mahāyānasūtrālaṅkāra* 1.7–21 and *Vyākhyāyukti* Ch. 4, Asaṅga and Vasubandhu deploy brilliant historical-doctrinal arguments: (1) early Śrāvakas themselves lacked complete *Buddhavacana* records; (2) Mahāyāna passes the Buddha’s own *dharmatā* litmus test (leads to *nirodha* and *prajñā*, not *kleśa*); (3) early omission doesn’t imply fabrication (just as different regions preserved different Āgamas); and (4) if Mahāyāna were not *Buddhavacana*, Śrāvaka texts wouldn’t even explain how Śākyamuni himself attained Buddhahood!',
    teachingTakeaway:
      '*Vyākhyāyukti* ("Proper Mode of Exposition") is Vasubandhu’s master manual of Buddhist textual criticism and *Buddhavacana* apologetics.',
    distractorAnalysis: {
      0: {
        trapName: 'Concession Myth',
        whyTempting: 'Pure distractor.',
        refutation: 'Both Asaṅga and Vasubandhu staunchly defend Mahāyāna as authentic *Buddhavacana*.',
      },
      2: {
        trapName: 'Forgery Fabrication',
        whyTempting: 'Pure distractor.',
        refutation: 'Completely ahistorical.',
      },
      3: {
        trapName: 'Āgama Rejection Error',
        whyTempting: 'Polemical rivalries existed.',
        refutation: 'Both authors revere and quote Āgamas extensively as valid First-Turning *Buddhavacana*.',
      },
    },
  },
  {
    id: 'yc-q169',
    number: 169,
    tier: 'Intermediate',
    subfield: 'vasubandhu-vijnaptimatra',
    topic: 'Six-Part Refutation of Space-Time Without Matter',
    sourceAnchor: 'Vasubandhu, Viṃśatikā vv. 1–7',
    stem: 'In *Viṃśatikā* v. 1, why does Vasubandhu deliberately use the word *vijñapti-mātra* ("representation-only") rather than merely *citta-mātra* ("mind-only") in his opening thesis?',
    options: [
      'Because *vijñapti* ("making known / cognitive appearing") highlights the *dynamic experiential event* of objects appearing to awareness without external referents, avoiding the misleading impression of a static mental substance (*citta-dravya*)',
      'Because *citta* means physical atoms in Sanskrit while *vijñapti* means soul',
      'Because Vasubandhu rejects the word *citta* completely in his *Vṛtti*',
      'Because *vijñapti* means "monastic Vinaya announcement" and has no philosophical meaning',
    ],
    correctIndex: 0,
    correctExplanation:
      'While Vasubandhu’s prose *Vṛtti* immediately clarifies that *citta, manas, vijñāna,* and *vijñapti* are synonyms (all *caittas* included by *mātra* excluding only external *artha*), scholars (e.g., Dan Lusthaus, Stefan Anacker) emphasize why *vijñapti* (causative of *vi-√jñā*, "cognitive intimation/presentation") is philosophically sharper than *citta*: it emphasizes *how reality appears* phenomenologically rather than positing "Mind" as a metaphysical container-substance.',
    teachingTakeaway:
      '*Vijñapti* = "cognitive presentation/intimation"; *mātra* = "only (excluding external objects)." Together they yield phenomenological anti-realism without a static Mind-God.',
    distractorAnalysis: {
      1: {
        trapName: 'Lexical Inversion',
        whyTempting: 'Distractor.',
        refutation: '*Citta* never means physical atoms.',
      },
      2: {
        trapName: 'False Exclusion Claim',
        whyTempting: 'Contrasts *vijñapti* vs. *citta* too sharply.',
        refutation: 'The very first sentence of Vasubandhu’s *Vṛtti* explicitly quotes *cittamātram* from sūtra (*Daśabhūmika*) and treats *citta, manas, vijñāna, vijñapti* as synonyms!',
      },
      3: {
        trapName: 'Vinaya False Friend',
        whyTempting: 'In Vinaya, *kammavācā/vijñapti* literally means a formal monastic motion!',
        refutation: 'While *vijñapti* does mean "formal notification" in Vinaya (and *vijñapti-rūpa* in Abhidharma), in *Viṃśatikā* it is unequivocally an epistemological-phenomenological term.',
      },
    },
  },
  {
    id: 'yc-q170',
    number: 170,
    tier: 'Expert',
    subfield: 'vasubandhu-vijnaptimatra',
    topic: 'Paramāṇu vs. Space-Time Continuum & Dignāga’s Ālambanaparīkṣā',
    sourceAnchor: 'Vasubandhu, Viṃśatikā vv. 11–15; Dignāga, Ālambanaparīkṣā vv. 1–5',
    stem: 'How does Dignāga’s *Ālambanaparīkṣā* (*Investigation of the Perceptual Object*) sharpen Vasubandhu’s *Viṃśatikā* vv. 11–15 critique of external physical objects?',
    options: [
      'Dignāga drops atomism entirely and affirms Vaibhāṣika wholes',
      'Dignāga states two strict criteria for a true external perceptual object (*ālambana*): it must be (1) the *cause* of the cognition (*hetutva*) and (2) bear the *form/aspect* appearing in the cognition (*tad-ākāratā*). Indivisible *paramāṇus* satisfy (1) at best but fail (2) (they don’t look gross), while gross aggregates (*saṃghāta*) satisfy (2) in appearance only and fail (1) (being mere *prajñapti* names)—leaving only internal consciousness’s own *ākāra* as the true *ālambana*',
      'Dignāga proves that atoms are visible through meditation microscopes',
      'Dignāga argues that external objects exist only in dreams',
    ],
    correctIndex: 1,
    correctExplanation:
      'Building directly on Vasubandhu’s *Viṃśatikā* vv. 11–15, Dignāga’s *Ālambanaparīkṣā* vv. 1–6 pins externalism in an unbreakable fork: a valid *ālambana-pratyaya* requires *both* causal generation (*utpādaka*) and phenomenal resemblance (*ākārārpaṇa*). Single *paramāṇus* aren’t shaped like a cup (failing *ākāra*); gross cups are *prajñapti* fictions like a double moon (failing *dravya*-causality). Hence the *ālambana* is internal *nimitta/ākāra* inside cognition itself!',
    teachingTakeaway:
      'Notice the direct lineage: Vasubandhu’s *Viṃśatikā* vv. 11–15 (geometry of *paramāṇus*) → Dignāga’s *Ālambanaparīkṣā* (two-criterion *ālambana* fork).',
    distractorAnalysis: {
      0: {
        trapName: 'Reversal of Dignāga',
        whyTempting: 'Pure distractor.',
        refutation: 'Dignāga refutes both Vaibhāṣika and Vaiśeṣika externalism in *Ālambanaparīkṣā*.',
      },
      2: {
        trapName: 'Yogic Atom-Microscopy Error',
        whyTempting: 'Some later texts discuss yogic perception.',
        refutation: 'In *Ālambanaparīkṣā*, *paramāṇus* never appear as gross extended objects in sense perception.',
      },
      3: {
        trapName: 'Dream-Object Confusion',
        whyTempting: 'Pure distractor.',
        refutation: 'Dignāga denies mind-independent physical *ālambanas* altogether.',
      },
    },
  },
  {
    id: 'yc-q171',
    number: 171,
    tier: 'Intermediate',
    subfield: 'eight-consciousnesses',
    topic: 'Six Consciousnesses vs. Seven vs. Eight Terminology',
    sourceAnchor: 'Vasubandhu, Triṃśikā vv. 2–8; Cheng Weishi Lun Ch. 1',
    stem: 'In Yogācāra technical terminology, why are the three designations *citta*, *manas*, and *vijñāna*—which early Nikāyas treated largely as synonyms—assigned distinctively to the 8th, 7th, and 1st–6th consciousnesses?',
    options: [
      'Because *citta* ("gathering/accumulating," √*ci*) specially names the 8th *ālayavijñāna* (which gathers *bījas*); *manas* ("calculating/ego-reflecting," √*man*) specially names the 7th *kliṣṭamanas*; and *vijñāna* ("discerning objects," *vi-√jñā*) specially names the 1st–6th *pravṛtti-vijñānas*',
      'Because *citta* means physical body, *manas* means breath, and *vijñāna* means speech',
      'Because early Buddhists had no word for *citta* or *manas*',
      'Because only Buddhas have *citta* while animals have *manas*',
    ],
    correctIndex: 0,
    correctExplanation:
      'As *Cheng Weishi Lun* Ch. 1 & 5 and *Mahāyānasaṃgraha* Ch. 1 explain: although broadly synonymous (*Viṃśatikā* v. 1), *citta* (*√ci*, "accumulate" / *citra* "variegated with seeds") characterizes the 8th *ālaya*; *manas* ("continuous cogitation/ego-measurement") characterizes the 7th; and *vijñāna* ("object-discrimination") characterizes the 6 surface consciousnesses.',
    teachingTakeaway:
      'Broadly: *citta = manas = vijñāna*; Technically in Yogācāra: **Citta** = 8th (*ālaya*), **Manas** = 7th (*kliṣṭamanas*), **Vijñāna** = 1st–6th (*pravṛttis*).',
    distractorAnalysis: {
      1: {
        trapName: 'Somatic Reduction',
        whyTempting: 'Pure distractor.',
        refutation: 'All three are purely mental faculties.',
      },
      2: {
        trapName: 'Historical Ignorance',
        whyTempting: 'Pure distractor.',
        refutation: 'All three terms (*citta, mano, viññāṇa*) appear together already in the Pāli *Saṃyutta Nikāya* (SN 12.61)!',
      },
      3: {
        trapName: 'Species Partitioning',
        whyTempting: 'Pure distractor.',
        refutation: 'Every *saṃsāric* sentient being has all eight consciousnesses.',
      },
    },
  },
  {
    id: 'yc-q172',
    number: 172,
    tier: 'Advanced',
    subfield: 'eight-consciousnesses',
    topic: 'Five Omnipresent Factors (Sarvatraga) Exact List',
    sourceAnchor: 'Vasubandhu, Triṃśikā v. 3, 9; Abhidharmasamuccaya',
    stem: 'Which exact set constitutes the five "omnipresent" mental factors (*sarvatraga-caitta*) co-arising in *every* moment of all eight consciousnesses?',
    options: [
      'Contact (*sparśa*), attention (*manaskāra*), feeling (*vedanā*), perception/recognition (*saṃjñā*), and volition/impulse (*cetanā*)',
      'Faith (*śraddhā*), vigor (*vīrya*), mindfulness (*smṛti*), concentration (*samādhi*), and wisdom (*prajñā*)',
      'Greed (*lobha*), hatred (*dveṣa*), delusion (*moha*), pride (*māna*), and doubt (*vicikitsā*)',
      'Sight, hearing, smell, taste, and touch',
    ],
    correctIndex: 0,
    correctExplanation:
      '*Triṃśikā* v. 3 (*sparśa-manaskāra-vit-saṃjñā-cetanānvitam*) names the five *sarvatraga-caittas*: (1) *sparśa* (contact), (2) *manaskāra* (attention/orienting), (3) *vedanā* (*vit* = feeling), (4) *saṃjñā* (apperception/sign-grasping), and (5) *cetanā* (mental impulse/volition). They are present in every single *citta* across all eight consciousnesses.',
    teachingTakeaway:
      'Contrast the 5 *sarvatraga* (always present, morally adaptable) with the 5 *viniyata* (object-determined: *chanda, adhimokṣa, smṛti, samādhi, prajñā*).',
    distractorAnalysis: {
      1: {
        trapName: 'Five Spiritual Faculties Swap',
        whyTempting: 'Famous five-fold mental list.',
        refutation: 'Those are the *pañcendriya* (or part of *viniyata*/*kuśala*), absent in unwholesome states and *ālayavijñāna*.',
      },
      2: {
        trapName: 'Afflictions List Swap',
        whyTempting: 'Five *kleśas*.',
        refutation: 'Absent in wholesome states and unobscured *ālayavijñāna*.',
      },
      3: {
        trapName: 'Sense-Modalities Mix-up',
        whyTempting: 'Five sensory items.',
        refutation: 'Those are the five sensory *indriyas*/*vijñānas*, not *caittas*.',
      },
    },
  },
  {
    id: 'yc-q173',
    number: 173,
    tier: 'Intermediate',
    subfield: 'eight-consciousnesses',
    topic: 'Cetanā in Ālayavijñāna vs. Karmic Cetanā',
    sourceAnchor: 'Triṃśikā v. 3; Cheng Weishi Lun Ch. 3',
    stem: 'If *cetanā* (volition) is one of the five *sarvatraga* factors present in *ālayavijñāna*, why does *ālayavijñāna*’s *cetanā* **not** create new *saṃsāric* karma (*karma-abhisamskāra*)?',
    options: [
      'Because *ālayavijñāna*’s *cetanā* is *anivṛtāvyākṛta* (morally neutral, weak, non-deliberative mental directing toward its subtle objects) rather than ethically potent wholesome or unwholesome volition (*kuśala/akuśala cetanā*) belonging to the 6th *manovijñāna*',
      'Because *ālayavijñāna* has no *cetanā* at all',
      'Because karma is created exclusively by physical muscles without any *cetanā*',
      'Because *ālayavijñāna*’s *cetanā* is purely *anāsrava* (uncontaminated)',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Abhidharma/Yogācāra psychology, *cetanā* as a *sarvatraga* means minimal "mental functioning/impelling of *citta* toward its object." Only the ethically determined *cetanā* of the 6th *manovijñāna* (and sensory *pravṛttis* guided by it) is karmically productive (*karmābhisaṃskāra*) and capable of perfuming *vāsanās*; *ālaya*’s *cetanā* is weak, morally neutral *vipāka*.',
    teachingTakeaway:
      'Every consciousness has *cetanā* (minimal directional impulse), yet only ethically charged *pravṛtti-vijñāna* *cetanā* generates karmic *bījas*.',
    distractorAnalysis: {
      1: {
        trapName: 'Textual Contradiction',
        whyTempting: 'Equating *cetanā* exclusively with moral choice.',
        refutation: '*Triṃśikā* v. 3 explicitly lists *cetanā* among *ālayavijñāna*’s five *sarvatraga* factors.',
      },
      2: {
        trapName: 'Non-Buddhist Karma Theory',
        whyTempting: 'Jainism emphasizes physical action; early Buddhism defines *kamma* as *cetanā* (AN 6.63).',
        refutation: 'Yogācāra thoroughly maintains karma is *cetanā*, never muscle motion alone.',
      },
      3: {
        trapName: 'Uncontaminated Misattribution',
        whyTempting: 'Pure distractor.',
        refutation: 'Samsaric *ālayavijñāna* is *sa-āsrava* (contaminated *vipāka*), never *anāsrava*.',
      },
    },
  },
  {
    id: 'yc-q174',
    number: 174,
    tier: 'Expert',
    subfield: 'eight-consciousnesses',
    topic: 'Ālaya vs. Kliṣṭamanas Mutual Dependency at Rebirth',
    sourceAnchor: 'Cheng Weishi Lun Ch. 3–5; Mahāyānasaṃgraha 1.15–20',
    stem: 'In *Cheng Weishi Lun* Ch. 3–5, why are *ālayavijñāna* and *kliṣṭamanas* compared to the two reeds in a sheaf (*naḍakalāpika*) supporting each other?',
    options: [
      'Because *kliṣṭamanas* cannot arise without leaning on *ālayavijñāna* as its root support and object, while *ālayavijñāna*’s name and status as *ālaya* ("what is clung to")—along with the *grāha-dvaya* perfuming sustaining *saṃsāra*—depends reciprocally on *kliṣṭamanas* clinging to it',
      'Because both are physical bamboo reeds growing in Magadha',
      'Because neither can exist unless *nirodhasamāpatti* occurs first',
      'Because both cease simultaneously at birth and reappear only at death',
    ],
    correctIndex: 0,
    correctExplanation:
      'Adapting the Nikāya *naḍakalāpika* (two-reeds) simile, Yogācāra shows *ālaya* and *kliṣṭamanas* lock together in mutual samsaric sustenance: *kliṣṭamanas* rests on *ālaya* and clings to it (*tad-āśritya tad-ālambam*); simultaneously, *kliṣṭamanas*’s ego-clinging (*ātma-grāha*) perfumes *grāha-vāsanā* keeping *ālayavijñāna* bound to *saṃsāra*.',
    teachingTakeaway:
      'Think of the 7th and 8th consciousnesses as a self-reinforcing samsaric knot: 8th feeds 7th (*āśraya/ālambana*), 7th locks 8th into *ālaya*-clinging.',
    distractorAnalysis: {
      1: {
        trapName: 'Absurd Literalism',
        whyTempting: 'Pure distractor.',
        refutation: 'Clearly a classical canonical metaphor (*SN* 12.67).',
      },
      2: {
        trapName: 'Inversion of Nirodhasamāpatti',
        whyTempting: 'Distractor.',
        refutation: '*Nirodhasamāpatti* suspends *kliṣṭamanas*, rather than creating it.',
      },
      3: {
        trapName: 'Timeline Inversion',
        whyTempting: 'Pure distractor.',
        refutation: 'Both run continuously throughout life.',
      },
    },
  },
  {
    id: 'yc-q175',
    number: 175,
    tier: 'Intermediate',
    subfield: 'samdhinirmocana-three-turnings',
    topic: 'Saṃdhinirmocana Ch. 1–4 vs. Ch. 5–8 Unity',
    sourceAnchor: 'Saṃdhinirmocana Sūtra Chs. 1–10',
    stem: 'What overall thematic arc unifies the ten chapters (or 8 sections in Xuanzang) of the *Saṃdhinirmocana Sūtra*?',
    options: [
      '1. Ultimate Truth (*paramārtha*) as non-dual & ineffable (Chs. 1–4) → 2. Subliminal Consciousness (*ādāna/ālaya*, Ch. 5) → 3. Three Natures & Three Turnings (*trisvabhāva/nītārtha*, Chs. 6–7) → 4. Contemplative Yoga, Ten *Bhūmis*, & *Dharmakāya* Buddhology (Chs. 8–10)',
      '1. Cooking rules → 2. Temple architecture → 3. Astrology → 4. Horse medicine',
      '1. Sarvāstivāda defense → 2. Vaiśeṣika praise → 3. Denial of *nirvāṇa* → 4. Critique of compassion',
      'A random collection of unrelated Jātaka animal fables',
    ],
    correctIndex: 0,
    correctExplanation:
      'Far from being a loose anthology, *Saṃdhinirmocana Sūtra* unfolds a disciplined systematic sequence: ineffable *paramārtha* (Chs. 1–4) → psychological basis *ādāna/ālayavijñāna* (Ch. 5) → ontological-hermeneutical *trisvabhāva* & Three Turnings (Chs. 6–7) → meditative *śamatha–vipaśyanā* / *vijñaptimātra* (Ch. 8) → *bhūmi-pāramitā* path (Ch. 9) → *Trikāya* fruition (Ch. 10).',
    teachingTakeaway:
      'Every single subfield of later Yogācāra philosophy is already structured in embryo across the chapters of *Saṃdhinirmocana Sūtra*!',
    distractorAnalysis: {
      1: {
        trapName: 'Trivial Distractor',
        whyTempting: 'None.',
        refutation: 'Absurd distractor.',
      },
      2: {
        trapName: 'Doctrinal Inversion',
        whyTempting: 'Pure distractor.',
        refutation: 'Diametrically opposed to *Saṃdhinirmocana*.',
      },
      3: {
        trapName: 'Genre Confusion',
        whyTempting: 'Jātakas are famous sūtra narratives.',
        refutation: '*Saṃdhinirmocana* is a tight philosophical dialogue between the Buddha and senior Bodhisattvas (Gambhīrārthasandhinirmocana, Viśālamati, Guṇākara, Paramārthasamudgata, Maitreya, Avalokiteśvara, Mañjuśrī).',
      },
    },
  },
  {
    id: 'yc-q176',
    number: 176,
    tier: 'Intermediate',
    subfield: 'asraya-paravrtti-wisdoms',
    topic: 'Six Dharmas & Five Stages in Triṃśikā vv. 26–30',
    sourceAnchor: 'Vasubandhu, Triṃśikā vv. 26–30; Cheng Weishi Lun Ch. 9',
    stem: 'How did Xuanzang’s *Cheng Weishi Lun* Ch. 9 correlate *Triṃśikā* vv. 26–30 with the classical Mahāyāna **Five Paths** (*pañca-mārga*)?',
    options: [
      'v. 26 = Path of Accumulation (*sambhāra*); v. 27 = Path of Preparation (*prayoga*); v. 28 = Path of Seeing (*darśana*); v. 29 = Path of Cultivation (*bhāvanā*); v. 30 = Path of No-More-Learning / Fulfillment (*aśaikṣa / niṣṭhā*)',
      'All five verses describe *sambhāra-mārga* alone',
      'v. 26 = Buddhahood; v. 30 = Ordinary *pṛthagjana* delusion',
      'Five paths belong exclusively to Theravāda and never appear in Yogācāra',
    ],
    correctIndex: 0,
    correctExplanation:
      'In *Cheng Weishi Lun* Ch. 9, Dharmapāla–Xuanzang maps the closing five verses of *Triṃśikā* neatly 1-to-1 onto the Five Paths (*五位*): v. 26 (latent duality persists = *sambhāra*), v. 27 (objectifying "mind-only" = *prayoga*), v. 28 (zero object-apprehension = *darśana-mārga*), v. 29 (*acitta* *nirvikalpa* abandoning twofold *dauṣṭhulya* = *bhāvanā-mārga* → *āśraya-parāvṛtti*), v. 30 (*anāsravo dhātuḥ* = *niṣṭhā-mārga*).',
    teachingTakeaway:
      'Verses 26–30 of *Triṃśikā* are literally the 5-verse roadmap of the Bodhisattva’s Five Paths!',
    distractorAnalysis: {
      1: {
        trapName: 'Collapsed Path Stages',
        whyTempting: 'All five verses are compact.',
        refutation: 'Verse 29–30 explicitly describe *lokottara-jñāna* and *dharmakāya*, far beyond *sambhāra-mārga*.',
      },
      2: {
        trapName: 'Inverted Progression',
        whyTempting: 'Reverses start and end.',
        refutation: 'Completely backward.',
      },
      3: {
        trapName: 'Canon Attribution Error',
        whyTempting: 'Theravāda uses *magga-phala* (4 stages).',
        refutation: 'The *Five Paths* (*sambhāra, prayoga, darśana, bhāvanā, aśaikṣa*) are quintessentially *Sarvāstivāda/Yogācāra Mahāyāna* taxonomy, absent in that exact 5-fold form from Pāli Nikāyas.',
      },
    },
  },
  {
    id: 'yc-q177',
    number: 177,
    tier: 'Advanced',
    subfield: 'asraya-paravrtti-wisdoms',
    topic: 'Six-Fold Meaning of Āśraya-parāvṛtti in Mahāyānasūtrālaṅkāra',
    sourceAnchor: 'Mahāyānasūtrālaṅkāra Ch. 9 & Ch. 11; Sthiramati',
    stem: 'Why does *Triṃśikā* v. 30 characterize the fruit of *āśraya-parāvṛtti* with the specific epithets *anāsravo dhātuḥ* (undefiled expanse), *acintyaḥ* (inconceivable), *kuśalaḥ* (wholesome), and *dhruvaḥ* (stable/eternal)?',
    options: [
      'To affirm that Buddhahood is an active, radically purified, irreversible sphere of wisdom and compassion (*dhruva* in eternal non-ceasing activity rather than static *svabhāva*), surpassing ordinary *saṃsāric* impermanence without becoming an *Ātman*',
      'To admit that *Triṃśikā* ultimately converts back to Sāṃkhya *Puruṣa*',
      'To deny *kuśala* (wholesomeness) has any meaning in Mahāyāna',
      'To prove *ālayavijñāna* remains contaminated forever',
    ],
    correctIndex: 0,
    correctExplanation:
      'In *Triṃśikā* v. 30 (*sa evānāsravo dhātur acintyaḥ kuśalo dhruvaḥ / sukho vimuktikāyo ’sau dharmākhyo ’yaṃ mahāmuneḥ*), *dhruva* ("stable/constant") signifies either the unconditioned constancy of *tathatā* or the uninterrupted, irreversible continuity of a Buddha’s compassionate wisdom-stream (*anāsrava-pariṇāma*)—free of *āsrava* decay yet dynamic in *Trikāya* deeds.',
    teachingTakeaway:
      '*Anāsrava-dhātu* ("undefiled realm") in *Triṃśikā* v. 30 is *kuśala* (purely salutary) and *sukha* (blissful), proving Yogācāra *nirvāṇa* is luminous vitality, not blank nothingness.',
    distractorAnalysis: {
      1: {
        trapName: 'Heterodox Assimilation',
        whyTempting: '*Acintya* and *dhruva* sound Vedāntic/Sāṃkhyan.',
        refutation: 'Sāṃkhya *Puruṣa* is inactive (*akartṛ*) and *nirguṇa*; *Triṃśikā* v. 30’s *anāsravo dhātuḥ* is *kuśala*, *dharmakāya*, and flows into *Trikāya* action.',
      },
      2: {
        trapName: 'Amoral Mysticism Trap',
        whyTempting: 'Some traditions say awakening transcends *kuśala/akuśala*.',
        refutation: 'Vasubandhu explicitly calls the ultimate fruit **kuśala** (*wholesome*) in v. 30!',
      },
      3: {
        trapName: 'Eternal Contamination Error',
        whyTempting: 'Pure distractor.',
        refutation: '*An-āsrava* literally means *without* contaminations (*āsravas*).',
      },
    },
  },
  {
    id: 'yc-q178',
    number: 178,
    tier: 'Expert',
    subfield: 'asraya-paravrtti-wisdoms',
    topic: 'Two Ways of Reading "Dhruva" in Cheng Weishi Lun Ch. 10',
    sourceAnchor: 'Xuanzang, Cheng Weishi Lun Ch. 10; Sthiramati, Triṃśikābhāṣya',
    stem: 'How does *Cheng Weishi Lun* Ch. 10 carefully qualify the permanence (*dhruva* / *nitya*) of a Buddha’s Four Wisdoms (conditioned *anāsrava* minds) versus *Dharmatā*/*Tathatā* (unconditioned)?',
    options: [
      'Both the Four Wisdoms and *Tathatā* are unconditioned (*asaṃskṛta*) with zero momentary change',
      '*Tathatā* (*Svābhāvikakāya*) is unconditioned permanence (*zixing chang* 自性常), whereas the Four Wisdoms (*Svasaṃbhogakāya* etc.) remain *momentary conditioned* (*saṃskṛta*) pure cognitions whose permanence is *uninterrupted constant series-continuity* (*xiangxu chang* 相續常) rather than static immutability',
      'The Four Wisdoms cease completely after 80 years of Buddhahood',
      'Only *Kṛtyānuṣṭhāna-jñāna* is permanent; the other three wisdoms vanish',
    ],
    correctIndex: 1,
    correctExplanation:
      'A pinnacle of Faxiang precision (*Cheng Weishi Lun* Ch. 10): *Dharmakāya* as *tathatā* is *asaṃskṛta* (intrinsically eternal, *zixing chang*); however, the Four Wisdoms are *cognitive acts* (*anāsrava-citta-caittas*)—so if they were static and non-momentary, a Buddha could never respond to new beings’ prayers! Therefore their permanence is *xiangxu chang* (unbroken, non-regressing stream-continuity) and *buduanchang* (unceasing manifestation).',
    teachingTakeaway:
      'Intrinsic permanence (*tathatā*) vs. unbroken momentary stream-permanence (*Four Wisdoms*): Faxiang preserves *momentariness* even inside Buddhahood so Buddhas can stay responsive!',
    distractorAnalysis: {
      0: {
        trapName: 'Static-Wisdom Collapse',
        whyTempting: '*Triṃśikā* v. 30 applies *dhruva* generally.',
        refutation: 'Dharmapāla explicitly rejects making active *jñānas* static *asaṃskṛtas*, because static things cannot cognize shifting sentient beings.',
      },
      2: {
        trapName: 'Hīnayāna Parinirvāṇa Reduction',
        whyTempting: 'Śākyamuni passed away at 80.',
        refutation: 'Only the *Nirmāṇakāya* display appeared to pass away; the Four Wisdoms endure ceaselessly (*xiangxu chang*).',
      },
      3: {
        trapName: 'Asymmetric Wisdom Error',
        whyTempting: 'Pure distractor.',
        refutation: 'All four wisdoms share *xiangxu chang*, and in fact *Nirmāṇakāya* (*Kṛtyānuṣṭhāna*) appears discontinuously to observers while its *basis* is unbroken (*buduanchang*).',
      },
    },
  },
  {
    id: 'yc-q179',
    number: 179,
    tier: 'Intermediate',
    subfield: 'sakara-vs-nirakara',
    topic: 'Nanda’s Two-Part Model vs. Dignāga’s Three-Part Model',
    sourceAnchor: 'Cheng Weishi Lun Ch. 2',
    stem: 'Why did Dignāga (and Dharmapāla) reject Nanda’s two-part model (*nimitta-bhāga* + *darśana-bhāga* only) in *Cheng Weishi Lun* Ch. 2?',
    options: [
      'Because without a third reflexive division (*svasaṃvitti-bhāga*), *darśana-bhāga* cannot verify itself—making later *memory* ("I saw blue earlier") impossible without an external witness or infinite regress',
      'Because Nanda denied that *nimitta-bhāga* exists',
      'Because Dignāga believed there is only one part (*ekabhāga*)',
      'Because Nanda was a Vaibhāṣika direct realist',
    ],
    correctIndex: 0,
    correctExplanation:
      'In *Cheng Weishi Lun* Ch. 2 (echoing Dignāga’s *Pramāṇasamuccaya* 1.8–12), Nanda posited only *nimitta* (object-image) and *darśana* (seeing-subject). Dignāga objected: if *darśana* only cognizes *nimitta* and is never itself cognized reflexively (*svasaṃvitti*), you could remember the *blue object* later, yet could *never* remember *having perceived* it ("I saw blue")!',
    teachingTakeaway:
      'Dignāga’s famous **memory argument** (*smṛti*) forces a third reflexive part (*svasaṃvitti*) onto Nanda’s 2-part subject–object pair.',
    distractorAnalysis: {
      1: {
        trapName: 'Position Misstatement',
        whyTempting: 'Confuses Nanda with Sthiramati.',
        refutation: 'Sthiramati denied real *nimitta/darśana*; Nanda affirmed *both* (2 parts).',
      },
      2: {
        trapName: 'Sthiramati–Dignāga Swap',
        whyTempting: 'Pure distractor.',
        refutation: 'Dignāga famously pioneered *three* parts (*svasaṃvitti* included), whereas Sthiramati taught *ekabhāga* (1 part).',
      },
      3: {
        trapName: 'School Misidentification',
        whyTempting: 'Pure distractor.',
        refutation: 'Nanda was one of the ten Indian Yogācāra commentators on *Triṃśikā*.',
      },
    },
  },
  {
    id: 'yc-q180',
    number: 180,
    tier: 'Advanced',
    subfield: 'sakara-vs-nirakara',
    topic: 'Sthiramati’s Objection to Multiple Bhāgas',
    sourceAnchor: 'Sthiramati, Triṃśikābhāṣya; Cheng Weishi Lun Ch. 2',
    stem: 'What philosophical danger does Sthiramati (*Triṃśikābhāṣya* / *ekabhāga* view) see in Dharmapāla’s claim that *nimitta-bhāga* and *darśana-bhāga* are real dependent aspects (*paratantra*)?',
    options: [
      'He fears that granting real *paratantra* existence to the subject-object division (*darśana* vs. *nimitta*) re-legitimizes *grāhya–grāhaka* duality inside dependent consciousness instead of exposing duality itself as wholly *parikalpita*',
      'He fears Dharmapāla forgot to include *ālayavijñāna*',
      'He believes Dharmapāla was too sympathetic to Madhyamaka *śūnyatā*',
      'He argues *ekabhāga* means physical atoms are real',
    ],
    correctIndex: 0,
    correctExplanation:
      'For Sthiramati (and later *Alīkākāravādins*), *Triṃśikā* v. 17 means the *very split* into grasper (*darśana*) and grasped (*nimitta*) is *parikalpita* fabrication (*abhūta-parikalpa* imagining duality that isn’t there). Only undivided non-dual awareness (*svasaṃvitti* / *ekabhāga*) genuinely arises in *paratantra*.',
    teachingTakeaway:
      'Sthiramati prioritizes **non-duality** (subject-object division is *parikalpita*); Dharmapāla prioritizes **cognitive articulation** (subject-object *functional structure* is *paratantra*, only external/self *reification* is *parikalpita*).',
    distractorAnalysis: {
      1: {
        trapName: 'Irrelevant Accusation',
        whyTempting: 'Distractor.',
        refutation: 'Dharmapāla devotes chapters to *ālayavijñāna*.',
      },
      2: {
        trapName: 'Polar Inversion',
        whyTempting: 'Pure distractor.',
        refutation: 'Dharmapāla actually clashed sharply with Madhyamaka (Bhāviveka’s school) for *over-realizing* *paratantra*, not being too sympathetic to *śūnyatā*.',
      },
      3: {
        trapName: 'Materialist Confusion',
        whyTempting: 'Pure distractor.',
        refutation: '*Ekabhāga* is pure mental *svasaṃvitti*, rejecting external atoms.',
      },
    },
  },
  {
    id: 'yc-q181',
    number: 181,
    tier: 'Expert',
    subfield: 'sakara-vs-nirakara',
    topic: 'Xuanzang’s Refutation of Sthiramati’s Ekabhāga',
    sourceAnchor: 'Xuanzang, Cheng Weishi Lun Ch. 2',
    stem: 'In *Cheng Weishi Lun* Ch. 2, what decisive counter-argument does Dharmapāla–Xuanzang launch against Sthiramati’s claim that *nimitta* and *darśana* are wholly *parikalpita* (non-existent)?',
    options: [
      'If *nimitta* and *darśana* were totally non-existent like a sky-flower, then (1) consciousness could never experience *anything* or know distinct sensory objects (even *lokottara* Buddha-wisdoms like *Pratyavekṣaṇa* could not perceive beings to teach them), and (2) *prajñā* realizing *tathatā* would lack an apprehending *darśana* mode',
      'Because Vasubandhu was Sthiramati’s younger brother and disagreed with him personally',
      'Because *ekabhāga* violates the Pāli Vinaya',
      'Because *parikalpita* means eternal *paramāṇus*',
    ],
    correctIndex: 0,
    correctExplanation:
      'In *Cheng Weishi Lun* Ch. 2, Dharmapāla argues against Anhui (Sthiramati): if *nimitta* and *darśana* are *atyantāsat* (*parikalpita* illusions), how can *nirvikalpa-jñāna* and *pṛṣṭhalabdha-jñāna* arise at all, or how can a Buddha’s *Pratyavekṣaṇa* cognize sentient beings’ capacities? By locating *nimitta/darśana* inside *paratantra* (free of *external* reification), Dharmapāla keeps both ordinary perception and Buddha-omniscience structurally coherent.',
    teachingTakeaway:
      'Notice the symmetry: Dharmapāla hits Sthiramati with the **epistemic-blindness problem** (how does a Buddha know anything without *darśana/nimitta*?), while Sthiramati/Alīkākāra hits Dharmapāla with the **duality-smuggling problem**!',
    distractorAnalysis: {
      1: {
        trapName: 'Biographical Mix-up',
        whyTempting: 'Asaṅga and Vasubandhu were brothers.',
        refutation: 'Sthiramati lived *after* Vasubandhu as his commentator, not his brother.',
      },
      2: {
        trapName: 'Vinaya Distractor',
        whyTempting: 'Pure distractor.',
        refutation: 'Completely unrelated to monastic rules.',
      },
      3: {
        trapName: 'Term Inversion',
        whyTempting: 'Distractor.',
        refutation: '*Parikalpita* never means eternal real *paramāṇus*.',
      },
    },
  },
  {
    id: 'yc-q182',
    number: 182,
    tier: 'Intermediate',
    subfield: 'sakara-vs-nirakara',
    topic: 'Sākāra–Nirākāra in Śāntarakṣita & Kamalaśīla',
    sourceAnchor: 'Śāntarakṣita, Madhyamakālaṅkāra vv. 46–62',
    stem: 'In 8th-century Indian *Yogācāra–Madhyamaka* (*Madhyamakālaṅkāra*), how does Śāntarakṣita synthesize *Satyākāravāda* Yogācāra with *Madhyamaka*?',
    options: [
      'He uses *Satyākāra* Yogācāra’s *vijñaptimātra* and *svasaṃvedana* to refute external physical matter conventionally, and *then* applies the *ekānekaviyoga* (neither-one-nor-many) Madhyamaka razor to show even *sākāra* consciousness lacks ultimate *svabhāva*',
      'He rejects Madhyamaka entirely and proclaims *Satyākāravāda* as ultimate *nītārtha*',
      'He champions Vaibhāṣika direct *nirākāra* realism as ultimate truth',
      'He invents the 9th *amalavijñāna* in Tibet',
    ],
    correctIndex: 0,
    correctExplanation:
      'Śāntarakṣita’s *Madhyamakālaṅkāra* deploys a brilliant two-tier ascent: at the conventional level (*saṃvṛti*), he refutes Vaibhāṣika/Sautrāntika externalism and establishes *cittamātra* with *svasaṃvedana* (and famously tests *Satyākāra* *citra-advaita* vs. *Nirākāra*); then at the ultimate level (*paramārtha*), *ekānekaviyoga* deconstructs even non-dual consciousness (*v. 62*) into Madhyamaka *śūnyatā*.',
    teachingTakeaway:
      'Śāntarakṣita adopts Yogācāra as the **conventional ladder** (*Cittamātra* below *Madhyamaka*), famously summarized by his verse: "Relying on *Cittamātra*, know external objects do not exist; relying on this [Madhyamaka] reasoning, know mind too is devoid of self-nature."',
    distractorAnalysis: {
      1: {
        trapName: 'Cittamātra Reduction',
        whyTempting: '*Madhyamakālaṅkāra* praises Yogācāra warmly.',
        refutation: 'Śāntarakṣita explicitly subordinates *Cittamātra* beneath *Madhyamaka* (*paramārtha*).',
      },
      2: {
        trapName: 'Vaibhāṣika Regression',
        whyTempting: 'Pure distractor.',
        refutation: 'Śāntarakṣita refutes *paramāṇus* rigorously in vv. 11–15.',
      },
      3: {
        trapName: 'Paramārtha Conflation',
        whyTempting: 'Pure distractor.',
        refutation: '*Amalavijñāna* is Paramārtha’s 6th-c. Chinese Shelun term, not Śāntarakṣita’s.',
      },
    },
  },
  {
    id: 'yc-q183',
    number: 183,
    tier: 'Advanced',
    subfield: 'samdhinirmocana-three-turnings',
    topic: 'Five Characteristics of Paramārtha (Ch. 1–4)',
    sourceAnchor: 'Saṃdhinirmocana Sūtra Chs. 1–4; Mahāyānasaṃgraha',
    stem: 'In *Saṃdhinirmocana Sūtra* Ch. 4 (*Subhūti*), why does the Buddha declare that *paramārtha* is characterized by *ekarasa* ("single taste"), unlike diverse conditioned phenomena?',
    options: [
      'Because whether realized across the five *skandhas*, twelve *āyatanas*, or four truths, the *dharma-nairātmya* (selflessness/emptiness) of every phenomenon is qualitatively identical (*tathatā* has no hierarchical grades)',
      'Because every fruit and vegetable tastes identical to an awakened Arhat',
      'Because all five sensory organs merge physically into the tongue',
      'Because there is only one *bīja* inside *ālayavijñāna*',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Ch. 4, Subhūti asks how *paramārtha* relates to countless *skandha-āyatana-dhātu* classifications. The Buddha answers that *paramārtha* has *ekarasa* ("one single flavor"): the *śūnyatā* / *dharma-nairātmya* of form is completely indistinguishable from the *śūnyatā* of feeling, consciousness, or nirvāṇa—preventing the illusion that there are many separate "ultimates."',
    teachingTakeaway:
      'Compare *ekarasa* in *Saṃdhinirmocana* Ch. 4 with the early Nikāya simile: "Just as the great ocean has one taste—salt—so this Dharma has one taste—liberation."',
    distractorAnalysis: {
      1: {
        trapName: 'Gustatory Literalism',
        whyTempting: '*Rasa* literally means taste/flavor.',
        refutation: '*Ekarasa* is a standard philosophical metaphor for qualitative non-differentiation of *tathatā*.',
      },
      2: {
        trapName: 'Sensory-Organ Collapse',
        whyTempting: 'Some texts speak of *indriya-parāvṛtti* (interchangeability of senses in pure lands).',
        refutation: 'Ch. 4’s *ekarasa* explicitly defines *paramārtha*’s universal sameness across all *dharmas*, not tongue anatomy.',
      },
      3: {
        trapName: 'Single-Bīja Error',
        whyTempting: 'Pure distractor.',
        refutation: '*Ālaya* is *sarva-bīja* ("all-seeded," infinite variety of seeds), never one single *bīja*.',
      },
    },
  },
  {
    id: 'yc-q184',
    number: 184,
    tier: 'Intermediate',
    subfield: 'maitreya-asanga-corpus',
    topic: 'Vasubandhu’s Pañcaskandhaprakaraṇa',
    sourceAnchor: 'Vasubandhu, Pañcaskandhaprakaraṇa (T1612)',
    stem: 'In Vasubandhu’s *Pañcaskandhaprakaraṇa* ("Treatise on the Five Aggregates"), how does he quietly adapt the classical five-*skandha* framework to prepare students for Yogācāra?',
    options: [
      'By sliding *ālayavijñāna* and *kliṣṭamanas* into *vijñāna-skandha*, introducing *avijñapti* carefully, and presenting the 51 *caittas* alongside *saṃskāra-skandha* in a bridge readable by both Abhidharma and Mahāyāna practitioners',
      'By abolishing the five *skandhas* and replacing them with one eternal *Ātman*',
      'By teaching *paramāṇus* as ultimate unconditioned realities',
      'By writing only about monastic robes and alms bowls',
    ],
    correctIndex: 0,
    correctExplanation:
      'Vasubandhu’s *Pañcaskandhaprakaraṇa* (commented upon by Sthiramati in *Pañcaskandhavibhāṣā*) serves as an introductory Mahāyāna Abhidharma primer, seamlessly embedding *ālayavijñāna* and *kliṣṭamanas* inside the traditional *vijñāna-skandha* and tightening the *caitta* and *viprayukta* lists.',
    teachingTakeaway:
      'Think of *Pañcaskandhaprakaraṇa* as Vasubandhu’s compact "Yogācāra update" of early *skandha* Abhidharma.',
    distractorAnalysis: {
      1: {
        trapName: 'Ātman Insertion',
        whyTempting: 'Pure distractor.',
        refutation: 'Both Vasubandhu and Sthiramati thoroughly uphold *anātman*.',
      },
      2: {
        trapName: 'Vaibhāṣika Regression',
        whyTempting: 'Pure distractor.',
        refutation: 'Atoms are never unconditioned (*asaṃskṛta*) in any Buddhist school.',
      },
      3: {
        trapName: 'Genre Error',
        whyTempting: 'Pure distractor.',
        refutation: 'It is a dense Abhidharma taxonomy manual.',
      },
    },
  },
  {
    id: 'yc-q185',
    number: 185,
    tier: 'Expert',
    subfield: 'maitreya-asanga-corpus',
    topic: 'Schmithausen’s Stratigraphy of Ālayavijñāna in Yogācārabhūmi',
    sourceAnchor: 'Lambert Schmithausen (1987), Ālayavijñāna; Yogācārabhūmi',
    stem: 'What foundational historical discovery did Lambert Schmithausen’s philological analysis of the *Yogācārabhūmiśāstra* establish regarding the *initial origin* (*Initial Passage*) of *ālayavijñāna*?',
    options: [
      'That *ālayavijñāna* was borrowed verbatim from Greek Neo-Platonism',
      'That in the oldest strata of *Yogācārabhūmi* (e.g., *Maulī Bhūmi*), *ālayavijñāna* first appears specifically as a subliminal somatic-appropriating consciousness persisting inside *nirodhasamāpatti* (where *manovijñāna* stops) and "sticking/hiding inside the physical sense-faculties" (*ālīna*)—before expanding in *Saṃdhinirmocana* and *Viniścayasaṃgrahaṇī* into the full 8th storehouse of all *bījas* and *vijñaptimātra*',
      'That *ālayavijñāna* was invented by Xuanzang in 659 CE and inserted retroactively into Sanskrit texts',
      'That *Yogācārabhūmi* never mentions *nirodhasamāpatti* anywhere',
    ],
    correctIndex: 1,
    correctExplanation:
      'Schmithausen’s landmark 1987 monograph identified the *Initial Passage* in the *Samāhitā Bhūmi* / *Asamāhitā Bhūmi* layers of the *Yogācārabhūmi*: *ālayavijñāna* emerges concretely to solve how a yogin in *nirodhasamāpatti* remains alive (*upātta* sense-faculties containing hidden *bījas* without active *pravṛtti-vijñānas*), only *subsequently* synthesizing with *ādāna-vijñāna*, *kliṣṭamanas*, and *vijñaptimātra* idealism.',
    teachingTakeaway:
      'Historians distinguish the **contemplative/somatic birth** of *ālaya* (*nirodhasamāpatti* in early *YBh*) from its **idealist systematization** (*Mahāyānasaṃgraha* & *Triṃśikā*).',
    distractorAnalysis: {
      0: {
        trapName: 'Diffusionist Myth',
        whyTempting: 'Pure distractor.',
        refutation: 'Entirely rooted in internal Indian Abhidharma debates over *nirodhasamāpatti*.',
      },
      2: {
        trapName: 'Chinese Back-Projection Myth',
        whyTempting: 'Pure distractor.',
        refutation: 'Paramārtha and Tibetan Tanjur preserve *ālayavijñāna* texts centuries before and independently of Xuanzang.',
      },
      3: {
        trapName: 'False Omission',
        whyTempting: 'Pure distractor.',
        refutation: '*Nirodhasamāpatti* is literally the central trigger of the *Initial Passage*!',
      },
    },
  },
  {
    id: 'yc-q186',
    number: 186,
    tier: 'Intermediate',
    subfield: 'vasubandhu-vijnaptimatra',
    topic: 'Kṛtyakriyā vs. Epistemic Verification in Viṃśatikā',
    sourceAnchor: 'Vasubandhu, Viṃśatikā vv. 3–7 & 16–17',
    stem: 'In *Viṃśatikā*, why does Vasubandhu treat the *nocturnal emission* (*svapnopaghāta*) example as philosophically serious rather than trivial?',
    options: [
      'Because it provides an indisputable everyday counterexample proving that a *completely non-existent* object of perception (the dream-partner) still produces a *real physiological/causal effect* (*kṛtyakriyā*)—demolishing the realist claim that real physical effects require real physical external causes',
      'Because it proves dreams are caused by external demons',
      'Because it proves *ālayavijñāna* exists only during puberty',
      'Because it endorses hedonistic pursuit of dream-objects',
    ],
    correctIndex: 0,
    correctExplanation:
      'Realists assumed *kṛtyakriyā* (pragmatic causal efficacy) uniquely distinguishes mind-independent external objects from mental images. Vasubandhu counters (*v. 4*) with *svapnavat svapnopaghāte*: a purely mental dream-representation triggers unmistakable physical-physiological consequences—refuting the realist premise that real causal effects demand external physical objects.',
    teachingTakeaway:
      'Pragmatic effectiveness (*arthakriyā* / *kṛtyakriyā*) proves **causal potency in the mental stream**, NOT mind-independent external matter.',
    distractorAnalysis: {
      1: {
        trapName: 'Demonological Interpolation',
        whyTempting: 'Folklore attributes wet dreams to *yakṣas*/*piśācas*.',
        refutation: 'Vasubandhu cites it specifically as an *internal mental* phenomenon without external beings.',
      },
      2: {
        trapName: 'Trivialization Trap',
        whyTempting: 'Pure distractor.',
        refutation: 'Clearly misses the logical point about *kṛtyakriyā*.',
      },
      3: {
        trapName: 'Ethical Distortion',
        whyTempting: 'Pure distractor.',
        refutation: 'Completely unrelated to ethics of desire.',
      },
    },
  },
  {
    id: 'yc-q187',
    number: 187,
    tier: 'Advanced',
    subfield: 'vasubandhu-vijnaptimatra',
    topic: 'Six Objections & Replies in Viṃśatikā Summary',
    sourceAnchor: 'Vasubandhu, Viṃśatikā vv. 1–22',
    stem: 'Which sequence accurately summarizes the dialectical progression of Vasubandhu’s *Viṃśatikā* from verse 1 to verse 22?',
    options: [
      'Thesis (*vijñaptimātra*, v. 1) → Reply to 4 Realist Objections via Dream/*Preta*/Hell-Guards (vv. 2–7) → Hermeneutical re-reading of the 12 *Āyatanas* (vv. 8–10) → Mereological refutation of *Paramāṇus* (vv. 11–15) → *Pratyakṣa*/Memory/Waking-Dream reply (vv. 16–17) → Intersubjective *Parasparādhipatitva* & Telepathy limits (vv. 18–22)',
      'Defense of Vaibhāṣika atoms (vv. 1–10) → Refutation of *ālayavijñāna* (vv. 11–22)',
      'Catalog of 100 dharmas (vv. 1–15) → Praise of Paramārtha’s 9th consciousness (vv. 16–22)',
      'Story of Asaṅga in Tuṣita (vv. 1–11) → 10 *bhūmis* (vv. 12–22)',
    ],
    correctIndex: 0,
    correctExplanation:
      'Mastery of *Viṃśatikā*’s tight 22-verse architecture unlocks its entire logic: v. 1 states the thesis; vv. 2–7 neutralize empirical objections; vv. 8–10 harmonize sūtra *āyatanas*; vv. 11–15 destroy external atomism; vv. 16–17 disarm *pratyakṣa* realism; vv. 18–22 solve intersubjectivity, karma, and epistemic humility.',
    teachingTakeaway:
      'Every single cluster of verses in *Viṃśatikā* answers one exact opponent challenge—zero filler across all 22 stanzas.',
    distractorAnalysis: {
      1: {
        trapName: 'Opposite Thesis Error',
        whyTempting: 'Pure distractor.',
        refutation: '*Viṃśatikā* destroys atomism, never defends it.',
      },
      2: {
        trapName: 'Textual Mix-up',
        whyTempting: 'Mentions authentic Yogācāra topics.',
        refutation: '100 dharmas is *Śatadharma*; 9th consciousness is Paramārtha—neither is *Viṃśatikā*.',
      },
      3: {
        trapName: 'Genre/Text Mix-up',
        whyTempting: 'Asaṅga’s biography is famous.',
        refutation: 'Tuṣita hagiography and 10 *bhūmis* do not appear in *Viṃśatikā*.',
      },
    },
  },
  {
    id: 'yc-q188',
    number: 188,
    tier: 'Expert',
    subfield: 'vasubandhu-vijnaptimatra',
    topic: 'Epistemic vs. Metaphysical Readings of Vasubandhu (Lusthaus vs. Garfield/Gold)',
    sourceAnchor: 'Contemporary Analytic Yogācāra Scholarship (Lusthaus, Garfield, Gold, Westerhoff)',
    stem: 'What central interpretive debate divides modern Buddhist scholars (such as Dan Lusthaus vs. Jay Garfield, Jonathan Gold, and Jan Westerhoff) over Vasubandhu’s *Viṃśatikā* and *Triṃśikā*?',
    options: [
      'Whether Vasubandhu’s *vijñaptimātra* is strictly **epistemic/phenomenological** (bracketing mind-independent claims as cognitive error without asserting mind as an ontological substance, per Lusthaus) vs. a qualified **anti-externalist / causal-idealist** claim that only mental events and their seeds exist conventionally while matter is refuted as impossible (per Garfield, Gold, and Tibetan/Chinese commentators)',
      'Whether Vasubandhu actually taught Vaiśeṣika physical atomism',
      'Whether *Viṃśatikā* was written in Tibetan before Sanskrit existed',
      'Whether Vasubandhu endorsed solipsism as ultimate truth',
    ],
    correctIndex: 0,
    correctExplanation:
      'Dan Lusthaus (*Buddhist Phenomenology*, 2002) reads Yogācāra through Husserlian *epoché* as pure *epistemic phenomenology* rejecting *both* physical realism and metaphysical idealism; conversely, Lambert Schmithausen, Jonathan Gold (*Paving the Great Way*, 2015), Jay Garfield, and classical Indo-Tibetan/Chinese traditions argue Vasubandhu explicitly *rejects* mind-independent physical atoms (*Viṃśatikā* vv. 11–15) in favor of an internalist causal idealism of *vijñāna-pariṇāma*—before *Triṃśikā* vv. 27–29 transcends subject-object clinging at awakening.',
    teachingTakeaway:
      'Knowing *both* the phenomenological (*Lusthaus*) and anti-externalist (*Gold/Garfield/classical*) readings turns shallow summaries into graduate-level Yogācāra analysis.',
    distractorAnalysis: {
      1: {
        trapName: 'Absurd Attribution',
        whyTempting: 'Pure distractor.',
        refutation: 'No scholar claims Vasubandhu endorsed Vaiśeṣika atomism in *Viṃśatikā*.',
      },
      2: {
        trapName: 'Chronological Nonsense',
        whyTempting: 'Pure distractor.',
        refutation: 'Sanskrit predates Tibetan script (7th c.) by millennia.',
      },
      3: {
        trapName: 'Solipsism Error',
        whyTempting: 'Caricature.',
        refutation: 'All major scholars agree *Viṃśatikā* v. 18 explicitly refutes solipsism.',
      },
    },
  },
  {
    id: 'yc-q189',
    number: 189,
    tier: 'Intermediate',
    subfield: 'eight-consciousnesses',
    topic: 'Three Moral Valences & Five Viniyata Factors',
    sourceAnchor: 'Vasubandhu, Triṃśikā vv. 9–11',
    stem: 'In *Triṃśikā* v. 10, which five mental factors are classified as *viniyata* ("object-determined / occasional"), arising only when specific cognitive conditions occur?',
    options: [
      'Desire/aspiration (*chanda*), resolve (*adhimokṣa*), mindfulness (*smṛti*), concentration (*samādhi*), and discerning wisdom (*prajñā* / *dhī*)',
      'Contact (*sparśa*), attention (*manaskāra*), feeling (*vedanā*), perception (*saṃjñā*), and volition (*cetanā*)',
      'Faith (*śraddhā*), shame (*hrī*), decorum (*apatrāpya*), non-greed (*alobha*), and non-hatred (*adveṣa*)',
      'Anger (*krodha*), enmity (*upanāha*), hypocrisy (*mrakṣa*), malice (*pradāśa*), and envy (*īrṣyā*)',
    ],
    correctIndex: 0,
    correctExplanation:
      '*Triṃśikā* v. 10 (*chanda-adhimokṣa-smṛtayaḥ samādhi-dhī-viśeṣataḥ*) lists the five *viniyata* ("particular-object") factors: *chanda* (wish to act toward a desired object), *adhimokṣa* (decisive conviction), *smṛti* (retentive memory/mindfulness), *samādhi* (focused one-pointedness), and *prajñā/dhī* (discriminating insight). Unlike *sarvatragas*, they do not arise in *every* cognition (and none appear in *ālayavijñāna*).',
    teachingTakeaway:
      'Note that *smṛti*, *samādhi*, and *prajñā* here are *morally variable* (*viniyata*)—ordinary thieves use focus and recall too!—distinct from their *kuśala* spiritual perfection.',
    distractorAnalysis: {
      1: {
        trapName: 'Sarvatraga Swap',
        whyTempting: 'Also a famous five-factor group in *Triṃśikā*.',
        refutation: 'Those five are *sarvatraga* (omnipresent in all 8 consciousnesses), not *viniyata*.',
      },
      2: {
        trapName: 'Kuśala-Caitta Swap',
        whyTempting: 'First five of the 11 wholesome factors (v. 11).',
        refutation: 'Those are intrinsically *kuśala*, whereas *viniyatas* can occur in wholesome, unwholesome, or neutral states.',
      },
      3: {
        trapName: 'Upakleśa Swap',
        whyTempting: 'First five of the 20 secondary afflictions (v. 12).',
        refutation: 'Those are purely *akuśala/nivṛta* secondary afflictions.',
      },
    },
  },
  {
    id: 'yc-q190',
    number: 190,
    tier: 'Advanced',
    subfield: 'eight-consciousnesses',
    topic: 'Four Indeterminate Factors (Aniyata-caitta)',
    sourceAnchor: 'Vasubandhu, Triṃśikā v. 14; Cheng Weishi Lun Ch. 7',
    stem: 'Which four mental factors belong to Vasubandhu’s *aniyata* ("indeterminate") category in *Triṃśikā* v. 14—so named because they can become wholesome, unwholesome, or neutral and operate across realms?',
    options: [
      'Remorse/regret (*kaukṛtya*), torpor/sleepiness (*middha*), initial inquiry (*vitarka*), and sustained investigation (*vicāra*)',
      'Greed, hatred, delusion, and pride',
      'Equanimity, compassion, joy, and loving-kindness',
      'Contact, feeling, perception, and attention',
    ],
    correctIndex: 0,
    correctExplanation:
      '*Triṃśikā* v. 14 (*kaukṛtya-middha-vitarka-vicāra*) closes the 51-*caitta* list with the four *aniyata* ("indeterminate"): *kaukṛtya* (regret—wholesome if regretting sin, unwholesome if regretting charity), *middha* (drowsiness), *vitarka* (coarse thought-application), and *vicāra* (subtle mental examination).',
    teachingTakeaway:
      'Regret (*kaukṛtya*) and discursive thinking (*vitarka–vicāra*) aren’t inherently evil or good—their moral valence depends on what *cetanā* drives them.',
    distractorAnalysis: {
      1: {
        trapName: 'Mūla-kleśa Mix-up',
        whyTempting: 'Four afflictions.',
        refutation: 'Those are exclusively defiled *mūla-kleśas* (v. 11–12), never *aniyata*.',
      },
      2: {
        trapName: 'Brahmavihāra Swap',
        whyTempting: 'Four sublime abidings.',
        refutation: 'Those are purely wholesome (*kuśala*), never unwholesome.',
      },
      3: {
        trapName: 'Sarvatraga Mix-up',
        whyTempting: 'Four of the five omnipresent factors.',
        refutation: '*Sarvatragas* are always present in all 8 consciousnesses; *aniyatas* appear only sporadically in the 6th *manovijñāna*.',
      },
    },
  },
  {
    id: 'yc-q191',
    number: 191,
    tier: 'Expert',
    subfield: 'eight-consciousnesses',
    topic: 'Ālaya vs. Sautrāntika Rūpa-Citta Mutual Seeding',
    sourceAnchor: 'Vasubandhu, Karmasiddhiprakaraṇa; AKBh Ch. 2',
    stem: 'In *Karmasiddhiprakaraṇa*, why does Vasubandhu reject the Sautrāntika (*Vasuvarman/Śrīlāta*?) proposal that after *nirodhasamāpatti*, *manovijñāna* simply re-sprouts from seeds preserved inside the *physical sense-organs* (*rūpa-indriya-bīja*)?',
    options: [
      'Because *rūpa* (insentient physical organs) and *citta* (consciousness) belong to heterogeneous causal series (*visaṃyoga*); if mind could sprout directly from dead matter alone, a lifeless corpse could spontaneously generate consciousness, collapsing into Cārvāka/Lokāyata materialism',
      'Because Sautrāntikas never believed in *nirodhasamāpatti*',
      'Because Vasubandhu believed *rūpa* is eternal *Ātman*',
      'Because *nirodhasamāpatti* lasts only one millisecond',
    ],
    correctIndex: 0,
    correctExplanation:
      'In *Karmasiddhiprakaraṇa*, Vasubandhu dismantles the Sautrāntika claim that *rūpa* and *citta* mutually hold each other’s *bījas* (*anyonyabījaka*): if mind could arise strictly from physical sense-organs (*sādhiṣṭhāna-rūpa*) after all *citta* ceased in *nirodhasamāpatti*, then *citta* would be an emergent epiphenomenon of matter—contradicting Buddhist *mind-to-mind* homogeneous causality (*samanantara-pratyaya*). Hence continuous *ālayavijñāna* is mandatory!',
    teachingTakeaway:
      'This exact *Karmasiddhi* argument directly echoes contemporary debates over **emergent physicalism vs. causal closure of mental continuity**!',
    distractorAnalysis: {
      1: {
        trapName: 'False Historical Claim',
        whyTempting: 'Pure distractor.',
        refutation: 'All Abhidharma schools accepted *nirodhasamāpatti* as canonical.',
      },
      2: {
        trapName: 'Position Fabrication',
        whyTempting: 'Pure distractor.',
        refutation: 'Vasubandhu never called *rūpa* an eternal *Ātman*.',
      },
      3: {
        trapName: 'Duration Fabrication',
        whyTempting: 'Pure distractor.',
        refutation: 'A meditator can remain in *nirodhasamāpatti* for up to seven days in canonical accounts.',
      },
    },
  },
  {
    id: 'yc-q192',
    number: 192,
    tier: 'Intermediate',
    subfield: 'trisvabhava-three-natures',
    topic: 'Three Characteristics of Paratantra in Mahāyānasaṃgraha',
    sourceAnchor: 'Asaṅga, Mahāyānasaṃgraha 2.27; Triṃśikā vv. 20–22',
    stem: 'Why does Asaṅga (*Mahāyānasaṃgraha* Ch. 2) insist that denying *paratantra* (as some extreme emptiness literalists do) destroys *both* conventional ethics and liberation?',
    options: [
      'Because if dependent cognitive appearances and *bīja*-continuity (*paratantra*) did not exist even conventionally, there would be no suffering beings to liberate, no *śruta-vāsanā* to plant, and no *mārga* cultivation capable of realizing *pariniṣpanna*',
      'Because *paratantra* is an unconditioned creator deity rewarding good behavior',
      'Because denying *paratantra* proves external physical atoms are eternal',
      'Because *paratantra* is identical to *parikalpita* snake-illusions',
    ],
    correctIndex: 0,
    correctExplanation:
      'Consistent with *Bodhisattvabhūmi*’s critique of *durgrhīta-śūnyatā*, MSg 2.27–29 demonstrates that *paratantra* is the causal fabric of bondage *and* liberation: eliminate *paratantra*, and you erase both *saṃkleśa* (karmic defilement) and *vyavadāna* (path-purification).',
    teachingTakeaway:
      'Notice the structural parallel to Nāgārjuna’s *MMK* 24.14 ("For whom emptiness is possible, everything is possible")—yet Yogācāra locates that possibility specifically in *paratantra*!',
    distractorAnalysis: {
      1: {
        trapName: 'Theistic Import',
        whyTempting: 'Pure distractor.',
        refutation: '*Paratantra* is conditioned *pratītyasamutpāda*, never a creator deity.',
      },
      2: {
        trapName: 'Realist Non-Sequitur',
        whyTempting: 'Pure distractor.',
        refutation: 'Denying *paratantra* leans toward nihilism, not atomism.',
      },
      3: {
        trapName: 'Two-Natures Collapse',
        whyTempting: 'Confuses the locus with the overlay.',
        refutation: '*Paratantra* is the rope; *parikalpita* is the imagined snake.',
      },
    },
  },
  {
    id: 'yc-q193',
    number: 193,
    tier: 'Advanced',
    subfield: 'trisvabhava-three-natures',
    topic: 'Trisvabhāva & Two Truths Alignment',
    sourceAnchor: 'Madhyāntavibhāga 3.10–11; Saṃdhinirmocana Ch. 6–7',
    stem: 'How does Yogācāra (*Madhyāntavibhāga* Ch. 3 / *Cheng Weishi Lun* Ch. 8) align the **Three Natures** (*Trisvabhāva*) with the **Two Truths** (*saṃvṛti-satya* conventional vs. *paramārtha-satya* ultimate)?',
    options: [
      '*Parikalpita* is false even as genuine conventional causality (merely *loka-saṃvṛti* linguistic delusion); *Paratantra* constitutes true conventional/causal reality (*saṃvṛti-satya*, including *vyavahāra* and path); and *Pariniṣpanna* is *paramārtha-satya* (ultimate truth)',
      'All three natures are *paramārtha-satya*',
      '*Parikalpita* is *paramārtha-satya*, while *Pariniṣpanna* is *saṃvṛti-satya*',
      'Yogācāra rejects the Two Truths completely',
    ],
    correctIndex: 0,
    correctExplanation:
      'In *Madhyāntavibhāga* 3.10–11 (and *Cheng Weishi Lun* Ch. 8’s 4-level Two Truths), *parikalpita* belongs only to deluded *saṃjñā-saṃvṛti* (wholly non-existent in reality); *paratantra* accounts for genuine conventional causality (*yukti-* and *pratipatti-saṃvṛti*, including karmic seeds and the Bodhisattva path); and *pariniṣpanna* is *paramārtha-satya* (*tathatā*).',
    teachingTakeaway:
      'Seeing how the **Two Truths** (*Madhyamaka*) map onto the **Three Natures** (*Yogācāra*) reveals why *Paratantra* isn’t just "illusion"—it is the functional engine of conventional truth (*saṃvṛti*)!',
    distractorAnalysis: {
      1: {
        trapName: 'Triadic Collapse',
        whyTempting: 'Pure distractor.',
        refutation: '*Parikalpita* and conditioned *paratantra* are explicitly *not* *paramārtha-satya*.',
      },
      2: {
        trapName: 'Two-Truths Inversion',
        whyTempting: 'Swaps top and bottom.',
        refutation: 'Completely backward.',
      },
      3: {
        trapName: 'False Rejection',
        whyTempting: 'Assumes *Trisvabhāva* replaced Two Truths.',
        refutation: 'Yogācāra incorporates and expands the Two Truths (*Cheng Weishi Lun* Ch. 9 even details **Four Conventional** and **Four Ultimate** Truths!).',
      },
    },
  },
  {
    id: 'yc-q194',
    number: 194,
    tier: 'Expert',
    subfield: 'trisvabhava-three-natures',
    topic: 'Cheng Weishi Lun Four-Level Two Truths (Si-zhong Er-di)',
    sourceAnchor: 'Kuiji, Dasheng Fayuan Yilin Zhang (T1861); Cheng Weishi Lun Ch. 9',
    stem: 'In Kuiji and Xuanzang’s Faxiang system (*Four Levels of Conventional and Ultimate Truth*, *sizhong erdi* 四重二諦), which ultimate level represents the highest *paramārtha* transcending all conceptual marks?',
    options: [
      'Level 4 *Paramārtha-paramārtha* (*shengyi shengyi* 勝義勝義)—non-dual *tathatā* (*pariniṣpanna*) directly realized by *nirvikalpa-jñāna* beyond all words and conceptual labels, whereas *Vijñaptimātra* doctrine stated in words sits at Level 3 (*daoli shengyi* / *zhengde shengyi*)',
      'Level 1 *Shijian shisu* (mundane pots and pans)',
      'Level 1 *Paramārtha* (Sarvāstivāda 5 *skandhas* and 12 *āyatanas*)',
      'Level 2 *Daoli* (Four Noble Truths alone)',
    ],
    correctIndex: 0,
    correctExplanation:
      'Kuiji’s famous four-tier Two Truths ladder climbs steadily: (1) mundane *worldly* (*shijian*) vs. Abhidharma *skandha/āyatana* truth (*daoli*); (2) *daoli* (*skandhas*) vs. *Four Noble Truths*; (3) *Four Truths* vs. *Two Emptinesses / Vijñaptimātra principle* (*zhengde*); (4) *Two Emptinesses* vs. **Paramārtha-paramārtha** (ineffable *tathatā* itself, realized silently in *nirvikalpa-jñāna*). Notice how even spoken *Vijñaptimātra* concepts sit on rung #3 below silent *tathatā* on rung #4!',
    teachingTakeaway:
      'Faxiang’s 4-tier Two Truths ladder shows its pedagogical humility: spoken Yogācāra philosophy is *penultimate* (*#3*), pointing toward ineffable *tathatā* (*#4*).',
    distractorAnalysis: {
      1: {
        trapName: 'Lowest-Rung Error',
        whyTempting: 'Pots and pans are *shijian*.',
        refutation: 'That is the lowest conventional level (*#1 shisu*), never the highest ultimate.',
      },
      2: {
        trapName: 'Abhidharma Plateau',
        whyTempting: 'Abhidharma treats *skandhas* as *paramārtha*.',
        refutation: 'Faxiang places Abhidharma *skandhas* on Level 1–2, far below *tathatā* on Level 4.',
      },
      3: {
        trapName: 'Śrāvakayāna Plateau',
        whyTempting: 'Four Noble Truths are crucial.',
        refutation: 'Placed on Level 2–3 in Kuiji’s ladder, below ineffable *yizhiguan* *tathatā*.',
      },
    },
  },
  {
    id: 'yc-q195',
    number: 195,
    tier: 'Intermediate',
    subfield: 'asraya-paravrtti-wisdoms',
    topic: 'Sixty/Ten Bhūmis & Three Asamkhyeya Eons',
    sourceAnchor: 'Cheng Weishi Lun Ch. 9–10; Yogācārabhūmi (Bodhisattvabhūmi)',
    stem: 'In classical Yogācāra path theory (*Cheng Weishi Lun* Ch. 9–10), how long does the Bodhisattva trajectory from *first bodhicitta* to complete *āśraya-parāvṛtti* (*niṣṭhā-mārga*) take?',
    options: [
      'Three incalculable eons (*tri-asaṃkhyeya-kalpa*) spanning the Five Paths and Ten *Bhūmis*—progressing from *sambhāra/prayoga* (1st eon), through *bhūmis* 1–7 (2nd eon), to *bhūmis* 8–10 and Buddhahood (3rd eon)',
      'Exactly seven days of *śamatha* without ethical *pāramitās*',
      'One single instant immediately upon reading *Triṃśikā* v. 1',
      'Infinite time such that no being has ever attained Buddhahood',
    ],
    correctIndex: 0,
    correctExplanation:
      'Unlike later East Asian "sudden enlightenment" rhetoric, classical Indian/Faxiang Yogācāra preserves the *tri-asaṃkhyeya-kalpa* gradual path: (1) 1st *asaṃkhyeya* = *sambhāra* & *prayoga* up to *darśana-mārga* (1st *bhūmi*); (2) 2nd *asaṃkhyeya* = *bhūmis* 1–7 (culminating in irreversible *Acalā* 8th *bhūmi*); (3) 3rd *asaṃkhyeya* = *bhūmis* 8–10 culminating in *vajropama-samādhi* and *āśraya-parāvṛtti*.',
    teachingTakeaway:
      'Remember this gradualist benchmark (*three asaṃkhyeya-kalpas*) when contrasting Faxiang against Huayan/Chan "instantaneous Buddhahood" (Suites 15–16).',
    distractorAnalysis: {
      1: {
        trapName: 'Sudden-Shortcut Import',
        whyTempting: 'Chan/Tantra use rapid-path rhetoric.',
        refutation: 'Classical Indian Yogācāra insists on gradual *bhāvanā* purifying deep *dauṣṭhulya* seeds.',
      },
      2: {
        trapName: 'Intellectualist Instantaneity',
        whyTempting: 'Pure distractor.',
        refutation: 'Conceptual study (*prayoga*) only begins the path; v. 27 explicitly warns it isn’t yet realization.',
      },
      3: {
        trapName: 'Impossible-Liberation Skepticism',
        whyTempting: 'Pure distractor.',
        refutation: 'Contradicts Śākyamuni’s actual attainment of *Dharmakāya* celebrated in v. 30.',
      },
    },
  },
  {
    id: 'yc-q196',
    number: 196,
    tier: 'Advanced',
    subfield: 'asraya-paravrtti-wisdoms',
    topic: 'Two Types of Obstruction & Two Types of Death (Pariccheda vs. Acintya)',
    sourceAnchor: 'Cheng Weishi Lun Ch. 8 & 10; Śrīmālādevī Sūtra background',
    stem: 'In *Cheng Weishi Lun* Ch. 8–10, why do Arhats and 1st–7th *bhūmi* Bodhisattvas still differ regarding *acintya-pariṇāma-cyuti* ("inconceivable transformation-death") vs. ordinary *paricchinna-cyuti* ("delimited samsaric rebirth")?',
    options: [
      'Even after Arhats sever *kleśāvaraṇa* (ending ordinary karmic *paricchinna* rebirth), Bodhisattvas on the path (or Arhats turning toward Mahāyāna) retain subtle *jñeyāvaraṇa* and vow-power, experiencing *acintya-pariṇāma* ("transformation-birth") in pure wisdom-bodies until *vajropama-samādhi* purifies *jñeyāvaraṇa* completely',
      'Because Arhats physically live forever in Magadha while Bodhisattvas die every hour',
      'Because *acintya-pariṇāma* is a type of hell torment',
      'Because *jñeyāvaraṇa* is actually stronger than *kleśāvaraṇa* in causing hell rebirths',
    ],
    correctIndex: 0,
    correctExplanation:
      'Drawing from *Śrīmālādevī* and *Laṅkāvatāra*, Xuanzang explains in *Cheng Weishi Lun* Ch. 8/10 that *kleśāvaraṇa* drives ordinary *fenduan shengsi* 分段生死 (gross delimited death/rebirth), whereas *jñeyāvaraṇa* + *anāsrava* Bodhisattva vows condition *bianyi shengsi* 變易生死 (*acintya-pariṇāma-cyuti*—subtle mental-body transformation without gross karmic suffering) until full Buddhahood.',
    teachingTakeaway:
      'Two obscurations → Two kinds of death: *Kleśāvaraṇa* = gross delimited rebirth (*fenduan*); *Jñeyāvaraṇa* = subtle wisdom-body transformation (*bianyi*).',
    distractorAnalysis: {
      1: {
        trapName: 'Bodily-Immortality Myth',
        whyTempting: 'Distractor.',
        refutation: 'Arhats certainly undergo physical death (*parinirvāṇa*).',
      },
      2: {
        trapName: 'Realm Misidentification',
        whyTempting: 'Pure distractor.',
        refutation: '*Bianyi shengsi* is the subtle spiritual maturation of Aryas/Bodhisattvas, never hell torment.',
      },
      3: {
        trapName: 'Obscuration Causality Flip',
        whyTempting: 'Pure distractor.',
        refutation: 'Gross unwholesome rebirths (*hell, animal, preta*) are caused specifically by *kleśāvaraṇa* + *akuśala* karma, never *jñeyāvaraṇa*.',
      },
    },
  },
  {
    id: 'yc-q197',
    number: 197,
    tier: 'Intermediate',
    subfield: 'sakara-vs-nirakara',
    topic: 'Why Sākāra vs. Nirākāra Matters Soteriologically',
    sourceAnchor: 'Cheng Weishi Lun Ch. 2 & 10; Ratnākaraśānti, Prajñāpāramitopadeśa',
    stem: 'What is the ultimate **soteriological** stake between *Satyākāravāda* (Dharmapāla / Jñānaśrīmitra) and *Alīkākāravāda*/*Nirākāravāda* (Sthiramati / Ratnākaraśānti)?',
    options: [
      'Whether awakened Buddha-gnosis still manifests pure, vivid phenomenal aspects (*nimitta/ākāra*) to perceive and teach the manifold world (*Satyākāra*), or whether Buddhahood transcends *all* phenomenal *ākāras* as completely aspectless luminosity (*prakāśa-mātra*, *Alīkākāra*)',
      'Whether monks should meditate sitting cross-legged or standing up',
      'Whether Vasubandhu lived in Gandhāra or Sri Lanka',
      'Whether *ālayavijñāna* has 5 or 6 *sarvatraga* factors',
    ],
    correctIndex: 0,
    correctExplanation:
      'Far from arid hair-splitting, *Sākāra* vs. *Nirākāra* asks: **What is it like to be a Buddha?** For *Satyākāravādins*, non-dual Buddha-wisdom retains real pure *ākāras* (*Svasaṃbhogakāya* / *Pratyavekṣaṇa*); for *Alīkākāravādins*, *ākāras* are strictly *avidyā*-born illusions, so Buddhahood is pure aspectless luminosity (*prakāśa-mātra*), appearing in forms solely as an illusory display to deluded onlookers’ eyes.',
    teachingTakeaway:
      'Does a Buddha’s own mind see blue, yellow, and disciples (*Sākāra*), or only stainless, imageless luminosity (*Alīkākāra*)? That is the heart of the schism!',
    distractorAnalysis: {
      1: {
        trapName: 'Posture Trivia',
        whyTempting: 'Pure distractor.',
        refutation: 'Nothing to do with *ākāra* theory.',
      },
      2: {
        trapName: 'Biographical Trivia',
        whyTempting: 'Pure distractor.',
        refutation: 'Unrelated to *Sākāra* vs. *Nirākāra*.',
      },
      3: {
        trapName: 'Number Confusion',
        whyTempting: 'Pure distractor.',
        refutation: 'Both agree on the 5 *sarvatraga* factors.',
      },
    },
  },
  {
    id: 'yc-q198',
    number: 198,
    tier: 'Expert',
    subfield: 'sakara-vs-nirakara',
    topic: 'Paramārtha’s Dual-Part Paratantra & Tri-Niḥsvabhāva',
    sourceAnchor: 'Paramārtha, San wuxing lun (T1617); Zhuanshi lun (T1587)',
    stem: 'In Paramārtha’s Chinese *San wuxing lun* (Three Non-Natures Treatise) and *Zhuanshi lun*, how does he uniquely interpret *āśraya-parāvṛtti* and *amalavijñāna* in relation to *paratantra*?',
    options: [
      'He teaches that *paratantra* has both a defiled aspect (which ceases) and a pure *tathatā*-compatible aspect; when *parikalpita* object-grasping ceases (*jing-shi* 境識俱泯), the impure *ālayavijñāna* dissolves and *pariniṣpanna* shines forth as the ninth *amalavijñāna* (*non-dual subject-object purity*)',
      'He claims *amalavijñāna* is the 1st eye-consciousness',
      'He asserts *parikalpita* becomes eternal Buddhahood',
      'He rejects *Saṃdhinirmocana* and *Mahāyānasaṃgraha* as non-Buddhist',
    ],
    correctIndex: 0,
    correctExplanation:
      'In *San wuxing lun* and *Zhuanshi lun* (Paramārtha’s *Triṃśikā* rendering/paraphrase!), Paramārtha famously frames *āśraya-parāvṛtti* as "both object (*jing*) and consciousness (*shi*) extinguishing together" (*jing-shi ju min*): *paratantra*’s delusive *ālaya* attachment dissolves, unveiling *amalavijñāna* (9th consciousness = *tathatā* + pure knowing *jñāna*)—a *Nirākāra*-leaning *Tathāgatagarbha* synthesis.',
    teachingTakeaway:
      'Paramārtha’s *Zhuanshi lun* (T1587) gives us a fascinating 6th-century *pre-Dharmapāla* reading of *Triṃśikā* emphasizing *jing-shi ju min* ("object and dualistic consciousness dissolve together")!',
    distractorAnalysis: {
      1: {
        trapName: 'Faculty Confusion',
        whyTempting: 'Pure distractor.',
        refutation: '*Amalavijñāna* is the 9th consciousness, never the 1st.',
      },
      2: {
        trapName: 'Parikalpita Inversion',
        whyTempting: 'Pure distractor.',
        refutation: '*Parikalpita* is utterly non-existent.',
      },
      3: {
        trapName: 'Canon Rejection Myth',
        whyTempting: 'Pure distractor.',
        refutation: 'Paramārtha literally translated *Mahāyānasaṃgraha* (T1593) and *Saṃdhinirmocana* excerpts (T679)!',
      },
    },
  },
  {
    id: 'yc-q199',
    number: 199,
    tier: 'Intermediate',
    subfield: 'vasubandhu-vijnaptimatra',
    topic: 'How Yogācāra Explains Physical Laws & Karma Without Matter',
    sourceAnchor: 'Vasubandhu, Viṃśatikā vv. 2–4, 18; Triṃśikā vv. 18–19',
    stem: 'Why does Vasubandhu reject the charge that eliminating mind-independent external matter makes gravity, fire-burning, or bodily injury arbitrary and whimsical?',
    options: [
      'Because perceptual regularities are governed by deeply entrenched, collective *sādhāraṇa-vipāka* (shared karmic maturation in *ālayavijñāna*’s *bhājana-loka* representation), which individual conscious wishing (*manovijñāna*) cannot alter at whim',
      'Because external *paramāṇus* really do govern physics while consciousness only watches',
      'Because fire never actually feels hot in Yogācāra',
      'Because gravity is created by *kliṣṭamanas* thinking about apples',
    ],
    correctIndex: 0,
    correctExplanation:
      'In *Triṃśikā* v. 3 (*sthāna-vijñapti* = shared *bhājana-loka*) and *Viṃśatikā* vv. 3–4, physical laws are stable *not* because of mind-independent atoms, but because *sādhāraṇa-bījas* (shared karmic seeds across beings) mature synchronously as *ālayavijñāna*’s non-deliberative vessel-world appearance—which surface *manovijñāna* imagination cannot arbitrarily overwrite.',
    teachingTakeaway:
      'Why can’t you walk through a wall by thinking "it’s mind-only"? Because your *surface thought* (6th) cannot override deep collective *ālaya* *vipāka-bījas* (8th)!',
    distractorAnalysis: {
      1: {
        trapName: 'Realist Regression',
        whyTempting: 'Common-sense physics.',
        refutation: 'Vasubandhu explicitly denies external *paramāṇus* in vv. 11–15.',
      },
      2: {
        trapName: 'Sensory Denial Myth',
        whyTempting: 'Confuses anti-realism with anesthesia.',
        refutation: 'Heat and pain are undeniable *vedanā* appearances in *vijñāna-pariṇāma*.',
      },
      3: {
        trapName: '7th Consciousness Confusion',
        whyTempting: 'Pure distractor.',
        refutation: '*Kliṣṭamanas* projects ego-clinging onto *ālaya*, not physical laws onto *bhājana-loka*.',
      },
    },
  },
  {
    id: 'yc-q200',
    number: 200,
    tier: 'Advanced',
    subfield: 'maitreya-asanga-corpus',
    topic: 'Mahāyānasūtrālaṅkāra on One-Vehicle & Gotra Tension',
    sourceAnchor: 'Mahāyānasūtrālaṅkāra Ch. 3 & Ch. 11; Cheng Weishi Lun Ch. 2',
    stem: 'Which exact textual passage in the Maitreya–Asaṅga corpus became the canonical anchor for Dharmapāla and Xuanzang’s controversial assertion that some beings (*aparinirvāṇa-dharmaka* / *agotra*) permanently lack the capacity for Buddhahood (or even *nirvāṇa*)?',
    options: [
      '*Mahāyānasūtrālaṅkāra* 3.11 (*ekāntiko duścarite ’sti kaścit... hetv-abhāvāt*), alongside passages in *Bodhisattvabhūmi* and *Saṃdhinirmocana* Ch. 7, describing beings devoid of *nirvāṇa-gotra* either temporarily or perpetually (*atyanta-agotra*)',
      '*Triṃśikā* v. 30 declaring every atom has Buddha-nature',
      '*Madhyāntavibhāga* 1.1 saying all beings automatically become Buddhas without effort',
      '*Viṃśatikā* v. 4 about hell-guardians',
    ],
    correctIndex: 0,
    correctExplanation:
      'MSA 3.11 (and *Yogācārabhūmi* *Viniścayasaṃgrahaṇī* / *Bodhisattvabhūmi* *Gotra-paṭala*) explicitly describes *aparinirvāṇa-dharmakas* lacking liberation-causes (*hetv-abhāvāt*): some temporarily (*kādācitka*, due to extreme misconduct) and some perpetually (*atyanta*, utterly lacking uncontaminated seeds). While *Ratnagotravibhāga* later reinterpreted *icchantika* as strictly temporary (*kādācitka*), Dharmapāla–Xuanzang upheld literal *atyanta-agotra*!',
    teachingTakeaway:
      'Note how **one phrase** in MSA 3.11 (*hetv-abhāvāt*) split East Asia: Faxiang read it as literal permanent *agotra*; *Tathāgatagarbha* / Ekayāna read it as temporary pedagogical warning!',
    distractorAnalysis: {
      1: {
        trapName: 'Textual Fabrication',
        whyTempting: 'Chinese Huayan/Tiantai speaks of insentient Buddha-nature.',
        refutation: '*Triṃśikā* v. 30 never mentions atoms having Buddha-nature.',
      },
      2: {
        trapName: 'Universal Automaticity Myth',
        whyTempting: 'Pure distractor.',
        refutation: 'MAV 1.1 states nothing of the kind.',
      },
      3: {
        trapName: 'Wrong Text/Topic',
        whyTempting: 'Hell-beings might sound like *icchantikas*.',
        refutation: '*Viṃśatikā* v. 4 discusses hell-guardians (*kṛtyakriyā*), not *pañca-gotra* seed exclusion.',
      },
    },
  },
  {
    id: 'yc-q201',
    number: 201,
    tier: 'Intermediate',
    subfield: 'samdhinirmocana-three-turnings',
    topic: 'Six Meanings of Abhiprāya & Abhisandhi Comparison',
    sourceAnchor: 'Mahāyānasaṃgraha 2.28–30; Mahāyānasūtrālaṅkāra 12.16–18',
    stem: 'In Asaṅga’s hermeneutics (*Mahāyānasaṃgraha* 2.28–30), when a sūtra declares "I, Śākyamuni, was the past Buddha Vipaśyin," how does the *Samatābhiprāya* ("intention of sameness") explain this apparent paradox?',
    options: [
      'It indicates sameness of the *Dharmakāya* (*dharmakāya-samatā*) shared by all Buddhas, rather than claiming two historical lifetimes belong to one unchanging personal soul',
      'It proves *ālayavijñāna* is an eternal Hindu *Ātman* migrating unchanged',
      'It means Śākyamuni was lying to confuse Śrāvakas',
      'It establishes that *Vipaśyin* and *Śākyamuni* shared the exact same physical atoms',
    ],
    correctIndex: 0,
    correctExplanation:
      'Asaṅga’s *Four Intentions* (*catvāro ’bhiprāyāḥ*) decode scriptural puzzles: *samatābhiprāya* ("I was Buddha Vipaśyin" = sameness of *Dharmakāya*, not identical personal continuum); *arthāntarābhiprāya* (different meaning, e.g., Three Natures behind *niḥsvabhāva*); *kālāntarābhiprāya* (another time, e.g., reciting Amitābha’s name ensures Sukhāvatī rebirth later); *pudgalāśayābhiprāya* (calibrated to a person’s disposition).',
    teachingTakeaway:
      'Every time a sūtra sounds eternalist ("I was past Buddha X") or effortless ("one recitation guarantees Buddhahood"), Asaṅga decodes it via the Four *Abhiprāyas*!',
    distractorAnalysis: {
      1: {
        trapName: 'Eternalist Misreading',
        whyTempting: 'Surface phrasing sounds like a single eternal *Ātman*.',
        refutation: 'Asaṅga uses *samatābhiprāya* *specifically* to block that eternalist misreading.',
      },
      2: {
        trapName: 'Pious-Fraud Misreading',
        whyTempting: 'Western readers sometimes call *upāya* "noble lies."',
        refutation: 'Buddhist hermeneutics frames *abhiprāya* as skillful pedagogy anchored in *Dharmakāya* truth, never deception.',
      },
      3: {
        trapName: 'Atomist Error',
        whyTempting: 'Pure distractor.',
        refutation: 'Physical atoms are irrelevant to *Dharmakāya* sameness.',
      },
    },
  },
  {
    id: 'yc-q202',
    number: 202,
    tier: 'Expert',
    subfield: 'samdhinirmocana-three-turnings',
    topic: 'Lakṣaṇābhisandhi in Mahāyānasaṃgraha',
    sourceAnchor: 'Asaṅga, Mahāyānasaṃgraha 2.28–30',
    stem: 'Which of Asaṅga’s *Four Indirect Teachings* (*catvāro ’bhisandhayaḥ*) specifically accounts for *Prajñāpāramitā*’s declaration that "all dharmas lack own-being" by pointing covertly to the Three Natures?',
    options: [
      '*Avatāraṇābhisandhi* (allusion for introducing beginners to existence)',
      '*Lakṣaṇābhisandhi* (allusion concerning the three characteristics / *Trisvabhāva* and *Trividha-niḥsvabhāvatā*)',
      '*Pratipakṣābhisandhi* (allusion countering specific vices like stinginess)',
      '*Pariṇāmanābhisandhi* (allusion employing paradoxical riddle-speech like "kill father and mother")',
    ],
    correctIndex: 1,
    correctExplanation:
      'In MSg 2.28–30, Asaṅga’s Four *Abhisandhis* are: (1) *Avatāraṇa* (speaking of self/external *dharmas* gently to draw newcomers onto the path); (2) *Lakṣaṇa* (teaching *niḥsvabhāvatā* with reference to the Three Characteristics/Natures); (3) *Pratipakṣa* (teaching tailored antidotes for pride/sloth); (4) *Pariṇāmana* (sandhābhāṣya/paradoxical speech turning literal sense upside down, like "killing mother craving and father ignorance").',
    teachingTakeaway:
      'Knowing all four *Abhisandhis* (*Avatāraṇa, Lakṣaṇa, Pratipakṣa, Pariṇāmana*) unlocks the entire hermeneutical toolkit of Indian Mahāyāna scholasticism.',
    distractorAnalysis: {
      0: {
        trapName: 'Abhisandhi Swap #1',
        whyTempting: 'One of the four genuine *abhisandhis*.',
        refutation: '*Avatāraṇābhisandhi* explains why the Buddha sometimes *affirmed* *skandhas* or *pudgala*-talk for beginners, not *niḥsvabhāvatā*.',
      },
      2: {
        trapName: 'Abhisandhi Swap #2',
        whyTempting: 'One of the four genuine *abhisandhis*.',
        refutation: '*Pratipakṣābhisandhi* addresses moral faults (*stīnā* / stinginess, pride), not the Three Natures.',
      },
      3: {
        trapName: 'Abhisandhi Swap #3',
        whyTempting: 'One of the four genuine *abhisandhis*.',
        refutation: '*Pariṇāmanābhisandhi* decodes figurative paradoxes ("kill mother and father"), whereas *Lakṣaṇābhisandhi* decodes *Trisvabhāva* ontology.',
      },
    },
  },
  {
    id: 'yc-q203',
    number: 203,
    tier: 'Intermediate',
    subfield: 'maitreya-asanga-corpus',
    topic: 'Six Dharmas of Dharmatā in Mahāyānasaṃgraha Ch. 10',
    sourceAnchor: 'Asaṅga, Mahāyānasaṃgraha Ch. 10',
    stem: 'In Chapter 10 of *Mahāyānasaṃgraha*, how does Asaṅga analyze the *Dharmakāya* of a Buddha in relation to *āśraya-parāvṛtti*?',
    options: [
      'As the complete transformation of the five *skandhas* (*skandha-parāvṛtti*), realizing mastery (*vibhutva*) over *rūpa* (pure buddhafields), *vedanā* (non-conceptual bliss), *saṃjñā* (skillful conceptual designations), *saṃskāras* (magical emanations), and *vijñāna* (the Four Wisdoms)',
      'As a colossal golden statue made of eternal *paramāṇus* in Bodh Gayā',
      'As the total extinction of all five *skandhas* with zero remaining wisdom or activity',
      'As an uncreated cosmic Brahma-creator',
    ],
    correctIndex: 0,
    correctExplanation:
      'In a famous passage of MSg Ch. 10 (*skandha-parāvṛtti*), Asaṅga shows that *āśraya-parāvṛtti* transforms *all five aggregates* into Buddha-capacities: transformed *rūpa-skandha* yields mastery over pure buddhafields/emanations; *vedanā* yields boundless bliss; *saṃjñā* yields effortless Dharma-formulation; *saṃskāra* yields miraculous activity; and *vijñāna* yields the Four Wisdoms.',
    teachingTakeaway:
      'Not just *vijñāna* transforms in *āśraya-parāvṛtti*—Asaṅga shows the entire *five-skandha* psychophysical organism revolutions into *Dharmakāya* mastery!',
    distractorAnalysis: {
      1: {
        trapName: 'Idolatrous Literalism',
        whyTempting: 'Pure distractor.',
        refutation: '*Dharmakāya* is never a material statue.',
      },
      2: {
        trapName: 'Hīnayāna Extinction Mix-up',
        whyTempting: 'Early *anupādisesa-nibbāna* language.',
        refutation: 'Asaṅga explicitly champions *skandha-parāvṛtti* mastery rather than extinction.',
      },
      3: {
        trapName: 'Theistic Import',
        whyTempting: 'Pure distractor.',
        refutation: 'Wholly un-Buddhist.',
      },
    },
  },
  {
    id: 'yc-q204',
    number: 204,
    tier: 'Advanced',
    subfield: 'maitreya-asanga-corpus',
    topic: 'Five Obstacles & Ten Tattvas in Madhyāntavibhāga',
    sourceAnchor: 'Madhyāntavibhāga Ch. 2 (Āvaraṇa-pariccheda)',
    stem: 'In *Madhyāntavibhāga* Ch. 2, alongside *kleśāvaraṇa* and *jñeyāvaraṇa*, Maitreya–Vasubandhu analyzes *āvaraṇa* (obstructions) across specific practice-domains. Which fundamental structural relationship links *āvaraṇa* in Ch. 2 to *pratipakṣa* (37 *bodhipakṣya-dharmas*) in Ch. 4?',
    options: [
      'Each specific obstruction blocking *kuśala* cultivation, *bodhi*, or the 10 *pāramitās/bhūmis* is paired directly with a concrete contemplative antidote (*pratipakṣa*, e.g., the 4 *smṛtyupasthānas*, 5 *indriyas*, 8-fold path) proving Yogācāra ontology serves systematic meditative purification',
      'Ch. 2 proves all obstructions are permanent and can never be countered by Ch. 4',
      'Ch. 4 rejects the 37 *bodhipakṣya-dharmas* as Hīnayāna superstition',
      'Ch. 2 deals exclusively with monastic dietary restrictions',
    ],
    correctIndex: 0,
    correctExplanation:
      'MAV Ch. 2 catalogs obstructions (fivefold, tenfold blocking *pāramitās* and *bhūmis*, etc.) specifically so Ch. 4 can deploy the classical 37 *bodhipakṣya-dharmas*—reinterpreted through *abhūta-parikalpa* and *dharma-nairātmya*—as precise meditative antidotes (*pratipakṣa*).',
    teachingTakeaway:
      'Yogācāra never discarded early Buddhist *satipaṭṭhāna* and the 37 wings of awakening; *Madhyāntavibhāga* Ch. 4 embeds them inside Mahāyāna non-duality.',
    distractorAnalysis: {
      1: {
        trapName: 'Fatalism Error',
        whyTempting: 'Pure distractor.',
        refutation: 'Contradicts *pratipakṣa* liberation.',
      },
      2: {
        trapName: 'Anti-Śrāvaka Caricature',
        whyTempting: 'Mahāyāna critiques Śrāvakayāna.',
        refutation: 'Yogācāra preserves and Mahāyānizes all 37 *bodhipakṣyas*.',
      },
      3: {
        trapName: 'Vinaya Confusion',
        whyTempting: 'Pure distractor.',
        refutation: 'MAV Ch. 2 treats mental-cognitive *āvaraṇas*, not diet.',
      },
    },
  },
  {
    id: 'yc-q205',
    number: 205,
    tier: 'Expert',
    subfield: 'vasubandhu-vijnaptimatra',
    topic: 'Paramāṇu Critique: Dharmakīrti vs. Vasubandhu’s Scope',
    sourceAnchor: 'Vasubandhu, Viṃśatikā vv. 11–15; Dharmakīrti, Pramāṇavārttika 3.194–219',
    stem: 'How does Vasubandhu’s anti-atomist argument in *Viṃśatikā* vv. 11–15 relate to Dharmakīrti’s later epistemology (*Pramāṇavārttika* Ch. 3 *Pratyakṣa*)?',
    options: [
      'Dharmakīrti adopts a "sliding scale": at the Sautrāntika level he provisionally allows aggregated *paramāṇus* as perceptual causes (*ālambana*), yet when ascending to the ultimate Yogācāra standpoint (*PV* 3.209–219), he deploys Vasubandhu’s *Viṃśatikā* six-direction critique and the *sahopalambha-niyama* rule to dismantle external atoms completely',
      'Dharmakīrti refutes *Viṃśatikā* and becomes a lifelong Vaibhāṣika direct realist',
      'Vasubandhu copied *Viṃśatikā* word-for-word from Dharmakīrti',
      'Dharmakīrti proved *paramāṇus* are visible under water',
    ],
    correctIndex: 0,
    correctExplanation:
      'Building directly on *Viṃśatikā* vv. 11–15 and Dignāga’s *Ālambanaparīkṣā*, Dharmakīrti (*Pramāṇavārttika* 3.194–219) famously uses Sautrāntika externalism provisionally for mundane logic before climbing to *Vijñānavāda*: external objects fail mereology (*Viṃśatikā*) and are never perceived apart from cognition (*sahopalambha-niyama*, "invariably apprehended together").',
    teachingTakeaway:
      'Vasubandhu’s *mereology* (*Viṃśatikā* 12) + Dignāga’s *ālambana fork* + Dharmakīrti’s *sahopalambha-niyama* = the triple pillar of Buddhist epistemic idealism!',
    distractorAnalysis: {
      1: {
        trapName: 'Level-Flattening Error',
        whyTempting: 'Dharmakīrti’s *Nyāyabindu* uses Sautrāntika definitions.',
        refutation: 'Reading *PV* Ch. 3 shows Dharmakīrti explicitly ascends above Sautrāntika to *Vijñaptimātra* (*Satyākāravāda*).',
      },
      2: {
        trapName: 'Reversed Chronology',
        whyTempting: 'Both are major masters.',
        refutation: 'Vasubandhu (4th–5th c.) predates Dharmakīrti (7th c.) by two centuries.',
      },
      3: {
        trapName: 'Absurd Physics Fabrication',
        whyTempting: 'Pure distractor.',
        refutation: 'Completely fabricated.',
      },
    },
  },
  {
    id: 'yc-q206',
    number: 206,
    tier: 'Intermediate',
    subfield: 'vasubandhu-vijnaptimatra',
    topic: 'Six-Sensory Viṣaya-vijñapti & Mental Factors in Triṃśikā',
    sourceAnchor: 'Vasubandhu, Triṃśikā vv. 8–15',
    stem: 'In *Triṃśikā* v. 8, how does Vasubandhu characterize the third transformation of consciousness (*viṣaya-vijñapti*, the six *pravṛtti-vijñānas*) in terms of its objects and moral range?',
    options: [
      'It is the sixfold apprehension of objects (*ṣaḍvidhasya viṣayasyopalabdhiḥ*)—capable of being wholesome (*kuśala*), unwholesome (*akuśala*), or indeterminate (*avyākṛta*), unlike the 7th and 8th consciousnesses which are solely indeterminate',
      'It is strictly *anivṛtāvyākṛta* like *ālayavijñāna*',
      'It apprehends only *ālayavijñāna* and never sensory forms or sounds',
      'It exists only in Arhats after enlightenment',
    ],
    correctIndex: 0,
    correctExplanation:
      'Verse 8 defines the third *pariṇāma* as sixfold object-apprehension (*ṣaḍvidhasya viṣayasyopalabdhiḥ*)—the five sensory consciousnesses plus *manovijñāna*—and specifies *kuśalākuśalādvayā* (wholesome, unwholesome, and neutral). Only this third layer executes ethically potent *karma*!',
    teachingTakeaway:
      'Moral valence contrast across *Triṃśikā*: **8th** = unobscured neutral; **7th** = obscured neutral; **1st–6th** = wholesome, unwholesome, OR neutral.',
    distractorAnalysis: {
      1: {
        trapName: '8th-Consciousness Transfer',
        whyTempting: 'True of *ālayavijñāna* (v. 4).',
        refutation: 'Verse 8 explicitly gives the 6 *pravṛttis* all three moral valences (*kuśala, akuśala, advaya*).',
      },
      2: {
        trapName: '7th-Consciousness Transfer',
        whyTempting: 'True of *kliṣṭamanas* (v. 5).',
        refutation: 'The six *pravṛttis* apprehend the six externalized sense-objects (*rūpa, śabda, gandha, rasa, spraṣṭavya, dharma*).',
      },
      3: {
        trapName: 'Path Inversion',
        whyTempting: 'Pure distractor.',
        refutation: 'All ordinary *saṃsāric* beings operate via the six *pravṛtti-vijñānas*.',
      },
    },
  },
  {
    id: 'yc-q207',
    number: 207,
    tier: 'Advanced',
    subfield: 'vasubandhu-vijnaptimatra',
    topic: 'How Viṃśatikā Refutes Spatial Direction Without Parts',
    sourceAnchor: 'Vasubandhu, Viṃśatikā vv. 12–14',
    stem: 'Why can’t a realist defend indivisible physical atoms (*paramāṇus*) by saying "spatial directionality (*east, west, top, bottom*) is merely a *relational* property of an atom, not an internal spatial part"?',
    options: [
      'Because in *Viṃśatikā* v. 13–14, if an atom has *no distinct directional facets*, then the eastern point of contact/light and western point of shadow would coincide in the exact same indivisible locus—so another atom approaching from the west could pass right through without being blocked (*āvṛti*) and light would illuminate both sides equally (zero *chāyā*)',
      'Because Vasubandhu admitted relational direction saves indivisible *paramāṇus*',
      'Because Sanskrit grammar forbids directional words like "east" and "west"',
      'Because atoms only exist in the formless realm (*ārūpyadhātu*)',
    ],
    correctIndex: 0,
    correctExplanation:
      'Vasubandhu’s *dig-bhāga-bheda* ("division by directional facets") argument cuts off every relational dodge: for atom B to be *east* of A while atom C is *west* of A and blocked by A from touching B, A must mediate geometrically between east and west—meaning A’s east-facing aspect ≠ A’s west-facing aspect (*ṣaḍaṃśatā*). If those aspects collapse to identity, B and C collapse into A’s single point!',
    teachingTakeaway:
      'Even "extrinsic spatial relations" require distinct **spatial boundaries** (*chāyā-vṛti*) on the atom itself—which instantly destroys partlessness.',
    distractorAnalysis: {
      1: {
        trapName: 'False Concession',
        whyTempting: 'Modern relational metaphysics sounds tempting.',
        refutation: 'Vasubandhu explicitly refutes this in vv. 13–14.',
      },
      2: {
        trapName: 'Grammatical Absurdity',
        whyTempting: 'Pure distractor.',
        refutation: 'Sanskrit is full of directional terms (*prācī, pratīcī*).',
      },
      3: {
        trapName: 'Realm Contradiction',
        whyTempting: 'Pure distractor.',
        refutation: '*Ārūpyadhātu* by definition lacks *rūpa* (material atoms)!',
      },
    },
  },
  {
    id: 'yc-q208',
    number: 208,
    tier: 'Intermediate',
    subfield: 'eight-consciousnesses',
    topic: 'Sixteen/Eight Proofs of Ālaya: Simultaneous Sense Co-arising',
    sourceAnchor: 'Yogācārabhūmi (Viniścayasaṃgrahaṇī); Mahāyānasaṃgraha Ch. 1',
    stem: 'How does the phenomenon of *hearing a bell while simultaneously seeing a lamp and smelling incense* serve as one of Asaṅga’s proofs for *ālayavijñāna*?',
    options: [
      'Because multiple active sense-consciousnesses cannot share a single transient sense-moment as their common root; they require an underlying, continuous root consciousness (*ālayavijñāna* / *mūla-vijñāna*) capable of simultaneously sustaining multiple sensory *bīja*-activations like waves on one sea',
      'Because seeing and hearing actually happen five years apart',
      'Because only *kliṣṭamanas* can smell incense',
      'Because an eternal *Ātman* acts as the nose and ear simultaneously',
    ],
    correctIndex: 0,
    correctExplanation:
      'In the *Viniścayasaṃgrahaṇī*’s Eight Proofs of *Ālaya* (and *Triṃśikā* v. 15), simultaneous multi-modal perception (*seeing + hearing + smelling* at once) requires a common foundational consciousness (*āśraya*) providing *bījas* concurrently—since surface *manovijñāna* alone cannot serve as root-storehouse when *pravṛttis* co-occur.',
    teachingTakeaway:
      'Multi-sensory binding (*simultaneous sight + sound*) is one of Yogācāra’s sharpest empirical arguments for a deeper unifying *mūla-vijñāna* beneath sensory channels.',
    distractorAnalysis: {
      1: {
        trapName: 'Extreme Delay Fabrication',
        whyTempting: 'Pure distractor.',
        refutation: 'Contradicts immediate experience.',
      },
      2: {
        trapName: 'Sense-Consciousness Swap',
        whyTempting: 'Pure distractor.',
        refutation: 'Smelling belongs to *ghrāṇa-vijñāna* (nose-consciousness), not *kliṣṭamanas*.',
      },
      3: {
        trapName: 'Nyāya Ātman Proof',
        whyTempting: 'Nyāya-Vaiśeṣika *really does* use multi-sensory synthesis (*pratisandhāna*) to prove an eternal *Ātman*!',
        refutation: 'Yogācāra steals Nyāya’s phenomenal observation (multi-sensory unity) and explains it via *momentary conditioned ālayavijñāna* instead of an eternal *Ātman*!',
      },
    },
  },
  {
    id: 'yc-q209',
    number: 209,
    tier: 'Advanced',
    subfield: 'eight-consciousnesses',
    topic: 'How Ālayavijñāna Solves Conception & Embryonic Life',
    sourceAnchor: 'Yogācārabhūmi; Mahāyānasaṃgraha Ch. 1; Cheng Weishi Lun Ch. 3',
    stem: 'In Yogācāra embryology and rebirth theory (*Viniścayasaṃgrahaṇī* & *Cheng Weishi Lun* Ch. 3), what vital function does *ālayavijñāna* perform at the moment of conception (*pratisandhi*) and throughout death (*cyuti*)?',
    options: [
      'As *ādāna-vijñāna*, it is the very first consciousness entering/appropriating the fertilized zygote (*kalala*)—holding bodily warmth and life-faculty (*jīvitendriya*)—and the very last consciousness to depart at death (*pūrva-praviṣṭa, paścāt tyakta*)',
      'It enters the body only at age seven when the child learns Sanskrit',
      'It departs the body ten years before physical death',
      'It resides exclusively in the fingernails and hair',
    ],
    correctIndex: 0,
    correctExplanation:
      'Traditional Yogācāra texts cite the rule *first to arrive, last to depart* (*xian lai hou qu* 先來後去): at *pratisandhi* (conception), *ālayavijñāna* appropriates the biological *kalala* before active sensory *pravṛtti-vijñānas* develop; at death, sensory consciousnesses shut down sequentially while *ālayavijñāna* leaves last (explaining gradual bodily cooling).',
    teachingTakeaway:
      'Think of *ālaya*’s biological arc: *first in* at conception (*pratisandhi*), *continuous* through sleep/coma/*nirodha*, *last out* at death.',
    distractorAnalysis: {
      1: {
        trapName: 'Developmental Delay Error',
        whyTempting: 'Language/reasoning (*manovijñāna* concepts) mature in childhood.',
        refutation: 'Embryonic life and warmth already require *ālayavijñāna* at conception.',
      },
      2: {
        trapName: 'Early-Exit Absurdity',
        whyTempting: 'Pure distractor.',
        refutation: 'Without *ālaya*’s appropriation, the body becomes a cold corpse immediately.',
      },
      3: {
        trapName: 'Somatic Misplacement',
        whyTempting: 'Pure distractor.',
        refutation: 'Hair and nails lack *indriya* sensitivity; *ālaya* pervades the *sādhiṣṭhāna-rūpīndriya*.',
      },
    },
  },
  {
    id: 'yc-q210',
    number: 210,
    tier: 'Expert',
    subfield: 'eight-consciousnesses',
    topic: 'Six Dharmas & Three Modes of Ālayavijñāna (Lakṣaṇa-traya)',
    sourceAnchor: 'Cheng Weishi Lun Ch. 2',
    stem: 'In *Cheng Weishi Lun* Ch. 2, Xuanzang analyzes *ālayavijñāna* via three technical *marks* (*sanxiang* 三相): *zixiang* 自相 (own-mark), *guoxiang* 果相 (fruit-mark), and *yinxiang* 因相 (cause-mark). What do they respectively signify?',
    options: [
      '1. *Zixiang* (*ālaya* itself—storing, stored, and clung-to); 2. *Guoxiang* (*vipāka-vijñāna*—the karmic fruition of past *kuśala/akuśala* deeds); 3. *Yinxiang* (*sarva-bījaka*—the all-seeded causal matrix generating future manifest dharmas)',
      '1. *Parikalpita*; 2. *Paratantra*; 3. *Pariniṣpanna*',
      '1. Eye; 2. Ear; 3. Nose',
      '1. Birth; 2. Aging; 3. Death',
    ],
    correctIndex: 0,
    correctExplanation:
      'Commenting directly on *Triṃśikā* v. 2 (*tatrālaya-ākhyam vijñānaṃ vipākaḥ sarva-bījakam*), Xuanzang identifies three distinct words in Vasubandhu’s single line: *ālaya* = *zixiang* (own-characteristic), *vipāka* = *guoxiang* (effect of past karma), and *sarvabījakam* = *yinxiang* (all-seeded cause of future phenomena).',
    teachingTakeaway:
      'Read *Triṃśikā* v. 2c–d through Xuanzang’s 3-lens microscope: **Ālaya** (identity) = **Vipāka** (past-fruit) + **Sarvabījakam** (future-cause).',
    distractorAnalysis: {
      1: {
        trapName: 'Trisvabhāva Substitution',
        whyTempting: 'Three marks vs. three natures.',
        refutation: '*Sanxiang* here specifically dissects the three terms of *Triṃśikā* v. 2 describing *ālaya*.',
      },
      2: {
        trapName: 'Sensory Substitution',
        whyTempting: 'Pure distractor.',
        refutation: 'Unrelated to *ālaya*’s three marks.',
      },
      3: {
        trapName: 'Saṃskṛta-Lakṣaṇa Swap',
        whyTempting: 'Four conditioned marks (*jāti, sthiti, jarā, anityatā*) are famous.',
        refutation: 'Those are *saṃskṛta-lakṣaṇas*, not *ālaya*’s *sanxiang*.',
      },
    },
  },
  {
    id: 'yc-q211',
    number: 211,
    tier: 'Intermediate',
    subfield: 'trisvabhava-three-natures',
    topic: 'Six Meanings of Non-Duality in Trisvabhāva',
    sourceAnchor: 'Asaṅga, Mahāyānasaṃgraha 2.17–25; Madhyāntavibhāga 3.1',
    stem: 'Why does *Triṃśikā* v. 21 state *paratantra-svabhāvas tu vikalpaḥ pratyayodbhavaḥ* ("the dependent nature is *vikalpa* arising from conditions"), using the very word *vikalpa* that also triggers *parikalpita*?',
    options: [
      'Because *paratantra* IS the active dependent flow of dualistic-seeming mental construction (*abhūta-parikalpa*) conditioned by *bījas*—it is *not* an already enlightened blank slate, yet its *conditioned occurrence* differs radically from the non-existent objects/essences (*parikalpita*) posited within it',
      'Because *paratantra* and *parikalpita* are completely identical synonyms',
      'Because *pratyayodbhava* means arising uncaused from *Īśvara*',
      'Because Vasubandhu made a scribal typo between v. 20 and v. 21',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Vasubandhu’s system (matching MAV 1.1 & 1.5), *vikalpa* in v. 21 means the *dependent mental process of bifurcation* (*abhūta-parikalpa*), which genuinely arises from conditions (*pratyayodbhava*). What does *not* exist (*parikalpita*) is the *externalized/substantialized object* (*yad vikalpyate*) imputed by it!',
    teachingTakeaway:
      'Distinguish **vikalpa** (the dependent mental process = *paratantra*) from **yad vikalpyate** (the reified subject/object content = *parikalpita*).',
    distractorAnalysis: {
      1: {
        trapName: 'Parikalpita–Paratantra Merge',
        whyTempting: 'Both derive from *vi-√klṛp*.',
        refutation: 'Verse 20 explicitly denies existence to *parikalpita* (*asau na vidyate*), while v. 21 affirms *paratantra* arises from conditions (*pratyayodbhava*).',
      },
      2: {
        trapName: 'Etymological Reversal',
        whyTempting: 'Pure distractor.',
        refutation: '*Pratyayodbhava* literally means "arising from *conditions* (*pratyaya*)," the antithesis of *Īśvara*.',
      },
      3: {
        trapName: 'Scribal-Error Dodge',
        whyTempting: 'Pure distractor.',
        refutation: 'Intentional technical continuity linking v. 17 (*vikalpa*) directly to v. 21 (*paratantra*).',
      },
    },
  },
  {
    id: 'yc-q212',
    number: 212,
    tier: 'Advanced',
    subfield: 'trisvabhava-three-natures',
    topic: 'Sthiramati vs. Dharmapāla on Pure Paratantra',
    sourceAnchor: 'Sthiramati, Triṃśikābhāṣya (v. 21); Cheng Weishi Lun Ch. 8',
    stem: 'Why does Sthiramati’s reading of *Triṃśikā* v. 21 (*paratantra = vikalpa = three-realm citta-caittas*) create a subtle contrast with Dharmapāla’s *Cheng Weishi Lun* regarding Buddhahood’s Four Wisdoms?',
    options: [
      'Since Sthiramati equates *paratantra* closely with *saṃsāric* *abhūta-parikalpa* (*vikalpa*), he inclines toward viewing awakened *lokottara-jñāna* as transcending *vikalpa-paratantra* into non-dual *pariniṣpanna* (*nirākāra*), whereas Dharmapāla expands *paratantra* to include *anāsrava* (pure) conditioned Buddha-wisdoms alongside *sa-āsrava* phenomena',
      'Sthiramati holds *paratantra* is eternal matter while Dharmapāla holds it is a dream',
      'Dharmapāla holds Buddhahood has zero wisdoms while Sthiramati holds it has 100',
      'Both held identical positions on *anāsrava paratantra*',
    ],
    correctIndex: 0,
    correctExplanation:
      'In *Triṃśikābhāṣya* on v. 21 (following MAV 1.1), Sthiramati defines *paratantra* as *abhūta-parikalpa* (the three realms’ *citta-caittas* tainted by *dvaya*-appearance), which dissolves at complete awakening. Dharmapāla in *Cheng Weishi Lun* Ch. 8 broadens *paratantra*’s definition (*pratyayodbhava*) to embrace *both* defiled *saṃsāric* cognition *and* pure *anāsrava* Four Wisdoms (*pṛṣṭhalabdha-jñāna* etc.).',
    teachingTakeaway:
      'Is *paratantra* **only deluded dependent mind** (narrow MAV/Sthiramati reading) or **all conditioned phenomena, defiled and pure** (broad *Cheng Weishi Lun*/Dharmapāla reading)? That exact fork shapes East Asian vs. Indo-Tibetan Yogācāra!',
    distractorAnalysis: {
      1: {
        trapName: 'Materialist Misstatement',
        whyTempting: 'Pure distractor.',
        refutation: 'Neither treats *paratantra* as eternal physical matter.',
      },
      2: {
        trapName: 'Absurd Reversal',
        whyTempting: 'Pure distractor.',
        refutation: 'Dharmapāla devotes Ch. 10 to celebrating the Four Wisdoms.',
      },
      3: {
        trapName: 'False Consensus',
        whyTempting: 'Both comment on *Triṃśikā* v. 21.',
        refutation: 'Their disagreement on *anāsrava* *nimitta/darśana* inside *paratantra* is the hallmark of *Cheng Weishi Lun* Ch. 2 & 8.',
      },
    },
  },
  {
    id: 'yc-q213',
    number: 213,
    tier: 'Intermediate',
    subfield: 'asraya-paravrtti-wisdoms',
    topic: 'Six Dharmas & Twofold Transformation in Triṃśikā v. 29',
    sourceAnchor: 'Vasubandhu, Triṃśikā vv. 28–29',
    stem: 'In *Triṃśikā* v. 28–29, what triggers the moment when consciousness finally enters *acitto ’nupalambhaḥ* ("non-dual, non-apprehending *lokottara-jñāna*")?',
    options: [
      'Exhausting *all* apprehension of any object (*ālambana*) whatsoever—whereby, lacking a grasped object (*grāhya*), the correlative grasping subject (*grāhaka*) also ceases to operate (*grāhyābhāve tad-agrahāt*)',
      'Focusing obsessively on a single external blue physical atom for twelve years',
      'Repeating the sentence "Everything is my consciousness!" ten thousand times',
      'Falling into fainting (*mūrchā*) or dreamless sleep (*middha*)',
    ],
    correctIndex: 0,
    correctExplanation:
      'Reading vv. 27–29 together shows the exact psychological switch: v. 27 warns that holding "this is mind-only" as a grasped object fails; v. 28 states that when wisdom ceases to apprehend *any* object (*yadā tv ālambanaṃ jñānaṃ naivopalabhate*), grasping ceases too; v. 29 identifies that resulting state as *acitto ’nupalambho ’sau jñānaṃ lokottaraṃ* (*āśraya-parāvṛtti*).',
    teachingTakeaway:
      'Do not confuse *mūrchā* (unconscious fainting, v. 16) with *acitta* (non-dual *lokottara-jñāna*, v. 29): one is blank stupor, the other is luminous awakening!',
    distractorAnalysis: {
      1: {
        trapName: 'Realist Meditation Mix-up',
        whyTempting: '*Kasiṇa* uses blue color.',
        refutation: 'External atoms do not exist, and fixating on an object preserves *grāhya*.',
      },
      2: {
        trapName: 'Explicitly Refuted in v. 27',
        whyTempting: 'Sounds like Yogācāra affirmation.',
        refutation: 'Verse 27 literally refutes keeping "this is *vijñaptimātra*" before the mind as an object!',
      },
      3: {
        trapName: 'Acittaka Confusion',
        whyTempting: 'Both use the word *acitta* ("mindless")—v. 16 (*acittakāt*) vs. v. 29 (*acitto ’nupalambhaḥ*)!',
        refutation: 'Brilliantly subtle trap: v. 16 *acittaka* means lacking *manovijñāna* (sleep/fainting); v. 29 *acitta* means *supramundane gnosis* (*jñānaṃ lokottaram*) free of dualistic *citta*!',
      },
    },
  },
  {
    id: 'yc-q214',
    number: 214,
    tier: 'Expert',
    subfield: 'asraya-paravrtti-wisdoms',
    topic: 'Svasaṃbhogakāya vs. Parasaṃbhogakāya Distinction',
    sourceAnchor: 'Xuanzang, Cheng Weishi Lun Ch. 10; Buddhabhūmyupadeśa',
    stem: 'In *Cheng Weishi Lun* Ch. 10, how does Dharmapāla–Xuanzang refine the *Saṃbhogakāya* ("Body of Bliss/Enjoyment") into *Svasaṃbhogakāya* (Self-Enjoyment) vs. *Parasaṃbhogakāya* (Other-Enjoyment)?',
    options: [
      '*Svasaṃbhogakāya* is the Buddha’s own boundless, purified *anāsrava* Four-Wisdom continuum enjoying *Dharmatā* bliss, whereas *Parasaṃbhogakāya* is the radiant, subtle pure-land manifestation transformed via *Samatā* and *Pratyavekṣaṇa* specifically to teach *Daśabhūmi* Bodhisattvas',
      '*Svasaṃbhogakāya* is for hungry ghosts while *Parasaṃbhogakāya* is for animals',
      '*Svasaṃbhogakāya* is *parikalpita* delusion while *Parasaṃbhogakāya* is physical rock',
      'Xuanzang rejected *Saṃbhogakāya* and taught only one Buddha-body',
    ],
    correctIndex: 0,
    correctExplanation:
      'Synthesizing *Buddhabhūmisūtra* and *Cheng Weishi Lun* Ch. 10, Faxiang distinguishes four Buddha-aspects (*Three Bodies, Four Aspects*): (1) *Svābhāvikakāya* (*tathatā*); (2) *Svasaṃbhogakāya* (the Buddha’s own subtle *anāsrava* five-skandha wisdom-fruition); (3) *Parasaṃbhogakāya* (pure luminous forms appearing to *bhūmi* Bodhisattvas in Pure Lands); (4) *Nirmāṇakāya* (historical/miraculous forms appearing to ordinary beings and Śrāvakas).',
    teachingTakeaway:
      'Notice the pedagogical precision: *Svasaṃbhoga* = Buddha’s inner gnosis-enjoyment; *Parasaṃbhoga* = Bodhisattva-level Pure Land teaching display; *Nirmāṇa* = earthly Śākyamuni.',
    distractorAnalysis: {
      1: {
        trapName: 'Realm Misplacement',
        whyTempting: 'Pure distractor.',
        refutation: 'Ordinary beings and lower realms encounter *Nirmāṇakāya*, never *Saṃbhogakāya*.',
      },
      2: {
        trapName: 'Ontology Inversion',
        whyTempting: 'Pure distractor.',
        refutation: 'Both are wholly *anāsrava* awakened manifestations.',
      },
      3: {
        trapName: 'Eka-kāya Fabrication',
        whyTempting: 'Pure distractor.',
        refutation: '*Cheng Weishi Lun* Ch. 10 is one of the fullest expositions of *Trikāya*/*Caturkāya* in all of Buddhism.',
      },
    },
  },
  {
    id: 'yc-q215',
    number: 215,
    tier: 'Intermediate',
    subfield: 'sakara-vs-nirakara',
    topic: 'How Sākāravāda & Nirākāravāda Split on "Svasaṃvedana"',
    sourceAnchor: 'Dignāga, Pramāṇasamuccaya 1.9; Candrakīrti, Madhyamakāvatāra 6.72–76; Ratnākaraśānti',
    stem: 'What position do *both* *Satyākāravāda* (Dharmapāla/Jñānaśrīmitra) and *Alīkākāravāda* (Sthiramati/Ratnākaraśānti) share regarding **svasaṃvedana** (reflexive self-awareness), setting *all* classical Yogācāra apart from Prāsaṅgika Madhyamaka?',
    options: [
      'Both affirm *svasaṃvedana* (cognition’s non-dual self-luminosity / knowing itself immediately without a separate cognitive act)—whereas Prāsaṅgika Madhyamaka (Candrakīrti, Śāntideva) rejects *svasaṃvedana* as incoherent self-action ("a sword cannot cut itself")',
      'Both reject *svasaṃvedana* completely and affirm Vaibhāṣika direct contact',
      'Both claim *svasaṃvedana* is an external physical atom',
      'Only *Alīkākāravāda* affirms *svasaṃvedana* while Dharmapāla rejects it',
    ],
    correctIndex: 0,
    correctExplanation:
      'Despite their fierce battles over whether phenomenal *ākāras* are *satya* or *alīka*, *both* Sthiramati (*ekabhāga* = *svasaṃvitti*!) and Dharmapāla/Dignāga/Jñānaśrīmitra/Ratnākaraśānti affirm non-dual *svasaṃvedana* (like a lamp illuminating itself). By contrast, Candrakīrti (*Madhyamakāvatāra* 6.72–76) and Śāntideva (*Bodhicaryāvatāra* 9.17–25) famously dismantle *svasaṃvedana*!',
    teachingTakeaway:
      '*Svasaṃvedana* (self-illuminating awareness) is the shared family bedrock uniting Sthiramati, Dignāga, Dharmapāla, Jñānaśrīmitra, and Ratnākaraśānti against Prāsaṅgika Madhyamaka.',
    distractorAnalysis: {
      1: {
        trapName: 'Vaibhāṣika Inversion',
        whyTempting: 'Pure distractor.',
        refutation: 'Vaibhāṣikas reject *svasaṃvedana*; Yogācārins champion it.',
      },
      2: {
        trapName: 'Physicalist Nonsense',
        whyTempting: 'Pure distractor.',
        refutation: '*Svasaṃvedana* is pure mental reflexivity.',
      },
      3: {
        trapName: 'Dharmapāla Misreading',
        whyTempting: 'Dharmapāla adds a 4th part.',
        refutation: 'Dharmapāla’s 3rd and 4th *bhāgas* (*svasaṃvitti* and *svasaṃvitti-saṃvitti*) explicitly preserve and fortify *svasaṃvedana*!',
      },
    },
  },
  {
    id: 'yc-q216',
    number: 216,
    tier: 'Expert',
    subfield: 'sakara-vs-nirakara',
    topic: 'Dolpopa’s Shentong Appropriation of Alīkākāravāda',
    sourceAnchor: 'Dolpopa Sherab Gyaltsen (14th c. Tibet); Ratnākaraśānti',
    stem: 'Why did 14th-century Tibetan Jonang master Dolpopa Sherab Gyaltsen (*Ri chos nges don rgya mtsho*) embrace *Alīkākāravāda* (*rnam rdzun pa*) alongside *Tathāgatagarbha* while Geluk Prāsaṅgika (Tsongkhapa) critiqued it?',
    options: [
      'Because Dolpopa identified *Alīkākāra*’s stainless, aspectless *prakāśa-mātra* (which is empty *of* false dualistic *ākāras* = *gzhan stong*, "empty of other," yet intrinsically full of Buddha-virtues) with ultimate *paramārtha*, whereas Tsongkhapa argued even pure *prakāśa-mātra* is merely dependent *paratantra* lacking inherent *svabhāva* (*rang stong*)',
      'Because Dolpopa wanted to defend Dharmapāla’s *pañca-gotra* exclusion of *icchantikas*',
      'Because Tsongkhapa defended *Satyākāravāda* as ultimate truth',
      'Because Dolpopa rejected the *Saṃdhinirmocana Sūtra* as *neyārtha*',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Tibetan philosophy, *Alīkākāravāda* (via Ratnākaraśānti and Maitrīpa/Sahajavajra debates) fed directly into *Shentong* (*gzhan stong*): *pariniṣpanna* / luminous *dharmadhātu* is empty *of* adventitious *parikalpita* *ākāras* (*alīka*), not empty of its own innate Buddha-gnosis—harmonizing *Saṃdhinirmocana*’s Third Turning and *Bodhisattvabhūmi*’s locative emptiness rule with *Uttaratantra*. Geluk *Rangtong* (*Tsongkhapa*) countered that *both* *Satyākāra* and *Alīkākāra* reify an inherently existent non-dual mind (*svasaṃvedana* / *paratantra*).',
    teachingTakeaway:
      'Tibetan *Shentong* ("empty of other") is literally the **long historical afterlife** of *Bodhisattvabhūmi*’s *yena-śūnya/yatra-śūnya* rule + *Alīkākāravāda* + *Tathāgatagarbha*!',
    distractorAnalysis: {
      1: {
        trapName: 'Gotra Contradiction',
        whyTempting: 'Both are Yogācāra-related.',
        refutation: 'Dolpopa championed universal *Tathāgatagarbha*, completely rejecting permanent *icchantika* exclusion.',
      },
      2: {
        trapName: 'Tsongkhapa Misplacement',
        whyTempting: 'Tsongkhapa praised Dharmakīrti in pramāṇa.',
        refutation: 'In ultimate Madhyamaka view, Tsongkhapa (*Prāsaṅgika*) refutes *both* *Satyākāra* and *Alīkākāra* Cittamātra.',
      },
      3: {
        trapName: 'Hermeneutic Inversion',
        whyTempting: 'Reverses Geluk and Jonang.',
        refutation: 'Dolpopa champions the Third Turning (*Saṃdhinirmocana* / *Tathāgatagarbha*) as supreme *nītārtha*; Tsongkhapa treats it as *neyārtha*.',
      },
    },
  },
  {
    id: 'yc-q217',
    number: 217,
    tier: 'Intermediate',
    subfield: 'vasubandhu-vijnaptimatra',
    topic: 'Why External Objects Aren’t Needed for Memory (Viṃśatikā v. 16)',
    sourceAnchor: 'Vasubandhu, Viṃśatikā vv. 16–17',
    stem: 'In *Viṃśatikā* v. 16, when a realist claims "I remember seeing an external blue pot yesterday, proving an external pot existed," how does Vasubandhu respond?',
    options: [
      'Memory requires only an earlier *cognitive representation* (*pūrva-anubhava* / *vijñapti*) perfuming a seed in *ālayavijñāna*—one remembers *having had a blue-pot experience*, just as one remembers a vivid dream upon waking, without any mind-independent external pot ever having existed',
      'Memory proves external physical atoms survive inside the skull',
      'Memory is impossible in Yogācāra because past *bījas* disappear permanently',
      'Only Buddhas can remember anything from yesterday',
    ],
    correctIndex: 0,
    correctExplanation:
      'In v. 16–17 (*smṛtiś ca pūrvānubhūtākārā...*), Vasubandhu shows that recalling an object from yesterday presupposes only an earlier *vijñapti* leaving a *vāsanā* trace (*sva-anubhava* via reflexive awareness)—not an external physical cause—exactly as we remember vivid dream palaces every morning.',
    teachingTakeaway:
      'You remember *experiencing* a pot, not a mind-independent physical pot jumping into your memory bank.',
    distractorAnalysis: {
      1: {
        trapName: 'Brain-Trace Materialism',
        whyTempting: 'Modern neuroscience speaks of physical engrams.',
        refutation: 'Vasubandhu replaces physical storage with non-material *bīja/vāsanā* continuity.',
      },
      2: {
        trapName: 'Momentariness Misreading',
        whyTempting: 'If moments vanish instantly, how does memory survive?',
        refutation: 'Momentary *vāsanā* transmission across *ālayavijñāna* preserves representational memory without eternal objects.',
      },
      3: {
        trapName: 'Absurd Hyperbole',
        whyTempting: 'Pure distractor.',
        refutation: 'Ordinary beings obviously possess *smṛti* (listed as a *viniyata* factor in *Triṃśikā* v. 10).',
      },
    },
  },
  {
    id: 'yc-q218',
    number: 218,
    tier: 'Advanced',
    subfield: 'eight-consciousnesses',
    topic: 'Six Dharmas & Three Kinds of Vāsanā in Mahāyānasaṃgraha',
    sourceAnchor: 'Asaṅga, Mahāyānasaṃgraha 1.58–61; Cheng Weishi Lun Ch. 8',
    stem: 'Which threefold classification of *vāsanā* (imprints/habit-energies) in Yogācāra (*Cheng Weishi Lun* Ch. 8 / *Mahāyānasaṃgraha*) accounts respectively for conceptual world-construction, self-other clinging, and rebirth across realms?',
    options: [
      '1. *Abhilāpa-vāsanā* (image/linguistic habit-energy creating phenomenal diversity); 2. *Ātma-grāha-vāsanā* (self-grasping habit-energy of *kliṣṭamanas*); 3. *Bhavāṅga-vāsanā* (karmic *puṇya/apuṇya/āneñjya* seeds propelling rebirth into specific destinies)',
      '1. Earth-vāsanā; 2. Water-vāsanā; 3. Wind-vāsanā',
      '1. Śrāvaka-vāsanā; 2. Pratyekabuddha-vāsanā; 3. Buddha-vāsanā only',
      '1. Past; 2. Present; 3. Future *svabhāva*',
    ],
    correctIndex: 0,
    correctExplanation:
      '*Cheng Weishi Lun* Ch. 8 (synthesizing *Mahāyānasaṃgraha* Ch. 1–2) organizes all *saṃsāric* seeds under **Three Vāsanās**: (1) *Mingyan xiqi* (*abhilāpa-vāsanā*, linguistic/conceptual *bījas* acting as *hetu-pratyaya* for all conditioned *skandhas*); (2) *Wozhi xiqi* (*ātma-grāha-vāsanā*, self-other separation driven by 7th *kliṣṭamanas*); (3) *Youzhi xiqi* (*bhavāṅga-vāsanā*, wholesome/unwholesome karmic *adhipati* seeds projecting new *vipāka* lifespans).',
    teachingTakeaway:
      'Think of the **Three Vāsanās** as the three engines of *saṃsāra*: Language/Concept (*Abhilāpa* = content), Ego (*Ātma-grāha* = self/other), and Karma (*Bhavāṅga* = rebirth fuel).',
    distractorAnalysis: {
      1: {
        trapName: 'Elemental Fabrication',
        whyTempting: 'Pure distractor.',
        refutation: 'Nothing to do with physical elements.',
      },
      2: {
        trapName: 'Three-Vehicles Swap',
        whyTempting: 'Genuine Buddhist triad.',
        refutation: 'Those are the Three Vehicles (*triyāna*), not the Three *Vāsanās* of *saṃsāric* rebirth.',
      },
      3: {
        trapName: 'Tri-Temporal Swap',
        whyTempting: 'Sarvāstivāda triad.',
        refutation: 'Unrelated to *vāsanā* typology.',
      },
    },
  },
  {
    id: 'yc-q219',
    number: 219,
    tier: 'Expert',
    subfield: 'eight-consciousnesses',
    topic: 'Equal-Category vs. Different-Category Bījas (Dengliu vs. Yishu)',
    sourceAnchor: 'Cheng Weishi Lun Ch. 2 & Ch. 8',
    stem: 'In Faxiang *bīja* mechanics (*Cheng Weishi Lun* Ch. 2 & 8), what crucial causal distinction separates *dengliu xunxi* 等流習氣 ("homogeneous-outflow seeds") from *yishu xunxi* 異熟習氣 ("heterogeneous-maturation karmic seeds")?',
    options: [
      '*Dengliu* seeds act as direct *hetu-pratyaya* (generating effects of the *same* moral/dharmic nature—wholesome yields wholesome, visual yields visual), whereas *yishu* seeds (ethically *kuśala/akuśala* deeds) act as *adhipati-pratyaya* (governing condition) projecting morally *neutral* (*avyākṛta*) *vipāka* rebirth bodies/lifespans',
      '*Dengliu* seeds produce hells, whereas *yishu* seeds produce only Buddhahood',
      'Both *dengliu* and *yishu* seeds are unconditioned *asaṃskṛta* realities',
      'Only *ālayavijñāna* produces *dengliu* seeds without any *pravṛtti-vijñāna* involvement',
    ],
    correctIndex: 0,
    correctExplanation:
      'This distinction solves a classic Abhidharma puzzle: how can an *unwholesome* deed (like killing) produce a *morally neutral* (*avyākṛta*) physical body in hell? Faxiang answers: *yishu* (karmic maturation) acts as *adhipati-pratyaya* determining *when/where* morally neutral *dengliu* seeds (*abhilāpa-vāsanā*) sprout as a *vipāka* body (*hetu-pratyaya*)!',
    teachingTakeaway:
      '*Dengliu* (*hetu-pratyaya*) explains *what kind* of dharma sprouts (same moral species); *Yishu* (*adhipati-pratyaya*) explains *why* a karmically earned neutral *vipāka* destiny ripens!',
    distractorAnalysis: {
      1: {
        trapName: 'Moral Polarity Fabrication',
        whyTempting: 'Pure distractor.',
        refutation: 'Both wholesome (*deva*) and unwholesome (*hell*) rebirths involve *yishu* maturation.',
      },
      2: {
        trapName: 'Asaṃskṛta Error',
        whyTempting: 'Pure distractor.',
        refutation: 'All *bījas* are strictly conditioned and momentary.',
      },
      3: {
        trapName: 'Passive-Ālaya Fallacy',
        whyTempting: 'Distractor.',
        refutation: 'As *Cheng Weishi Lun* Ch. 2 stresses, active *pravṛtti-vijñānas* are required to perfume new *bījas* into *ālaya*.',
      },
    },
  },
  {
    id: 'yc-q220',
    number: 220,
    tier: 'Intermediate',
    subfield: 'trisvabhava-three-natures',
    topic: 'Huayan Fazang’s Dynamic Re-Reading of Trisvabhāva',
    sourceAnchor: 'Fazang, Huayan Wujiao Zhang (Treatise on the Five Teachings, T1866)',
    stem: 'How did the Chinese Huayan patriarch Fazang adapt Yogācāra’s *Trisvabhāva* in his *Treatise on the Five Teachings* (*Wujiao Zhang*) to build Huayan’s doctrine of total interpenetration?',
    options: [
      'By assigning each of the Three Natures two aspects—e.g., *pariniṣpanna* as both *immutable* (*bubian*) and *responsive to conditions* (*suiyuan*), and *paratantra* as both *appearing like existence* (*siyou*) and *devoid of own-nature* (*wuxing*)—thereby uniting ultimate *tathatā* dynamically with every conditioned phenomenon',
      'By rejecting *pariniṣpanna* as an illusion and elevating *parikalpita* to absolute truth',
      'By adopting Dharmapāla’s *pañca-gotra* exclusion of *icchantikas*',
      'By claiming Yogācāra *Trisvabhāva* was actually taught by Confucius',
    ],
    correctIndex: 0,
    correctExplanation:
      'Fazang’s *Wujiao Zhang* brilliantly re-engineers *Trisvabhāva* (synthesizing *Mahāyānasaṃgraha* with *Awakening of Faith*): *pariniṣpanna* has *bubian* (unchanging purity) and *suiyuan* (accords with conditions); *paratantra* has *siyou* (conventional causal appearance) and *wuxing* (emptiness of self-nature); *parikalpita* has *qingyou* (existent in deluded clinging) and *liwu* (non-existent in reality)—fusing root and branch (*benmo yuanrong*).',
    teachingTakeaway:
      'Fazang didn’t throw away Yogācāra *Trisvabhāva*; he gave *pariniṣpanna* the *suiyuan* ("according with conditions") hinge that Faxiang denied *tathatā*!',
    distractorAnalysis: {
      1: {
        trapName: 'Parikalpita Reversal',
        whyTempting: 'Pure distractor.',
        refutation: 'Fazang preserves *parikalpita* as *liwu* (utterly non-existent in truth).',
      },
      2: {
        trapName: 'Faxiang Conflation',
        whyTempting: 'Fazang worked closely in Xuanzang’s translation bureau briefly.',
        refutation: 'Fazang famously broke with Xuanzang/Kuiji precisely over *pañca-gotra* and static *tathatā*, championing universal *Ekayāna*.',
      },
      3: {
        trapName: 'Confucian Fabrication',
        whyTempting: 'Pure distractor.',
        refutation: 'Wholly unhistorical.',
      },
    },
  },
  {
    id: 'yc-q221',
    number: 221,
    tier: 'Advanced',
    subfield: 'samdhinirmocana-three-turnings',
    topic: 'Paramārthasamudgata’s Five Questions in Ch. 7',
    sourceAnchor: 'Saṃdhinirmocana Sūtra Ch. 7',
    stem: 'What paradox originally prompts the Bodhisattva *Paramārthasamudgata* in *Saṃdhinirmocana* Ch. 7 to ask the Buddha for the definitive resolution that produces the Three Turnings?',
    options: [
      'The apparent contradiction between the Buddha’s earlier teachings detailing specific *skandhas, āyatanas, dhātus,* and *four truths* (which affirm dharma-characteristics) and his *Prajñāpāramitā* sermons declaring *all dharmas lack own-being, are unarisen, unceased, and quiescent from the beginning*',
      'Whether monks may eat after midday',
      'Whether *Paramāṇus* have six sides or eight sides',
      'Why *Vasubandhu* wrote *Triṃśikā* in thirty verses rather than twenty',
    ],
    correctIndex: 0,
    correctExplanation:
      'Paramārthasamudgata voices the exact existential perplexity felt by early Mahāyānists: in the Āgamas/Abhidharma, the Buddha exhaustively teaches the specific marks (*svalakṣaṇa*) of *skandhas*, *āyatanas*, and *pratītyasamutpāda*, yet in *Prajñāpāramitā* he declares all dharmas *niḥsvabhāva, anutpanna, aniruddha*. The Buddha’s reply—*trividha-niḥsvabhāvatā* and the *Three Turnings*—resolves this exact canonical tension.',
    teachingTakeaway:
      'The *Saṃdhinirmocana Sūtra* opens Ch. 7 with a real **intra-canonical hermeneutical crisis**, showing how Buddhist philosophy grows out of resolving textual tensions.',
    distractorAnalysis: {
      1: {
        trapName: 'Vinaya Trivia',
        whyTempting: 'Pure distractor.',
        refutation: 'Ch. 7 is purely philosophical-hermeneutical.',
      },
      2: {
        trapName: 'Viṃśatikā Cross-Wiring',
        whyTempting: 'Vasubandhu’s atom debate.',
        refutation: 'Not Paramārthasamudgata’s question in Ch. 7.',
      },
      3: {
        trapName: 'Chronological Nonsense',
        whyTempting: 'Pure distractor.',
        refutation: '*Saṃdhinirmocana* predates Vasubandhu by centuries.',
      },
    },
  },
  {
    id: 'yc-q222',
    number: 222,
    tier: 'Intermediate',
    subfield: 'maitreya-asanga-corpus',
    topic: 'Eighteen Emptinesses & Sixteen Emptinesses in MAV',
    sourceAnchor: 'Madhyāntavibhāga 1.16–22',
    stem: 'In *Madhyāntavibhāga* 1.16–22, how does Maitreya–Vasubandhu summarize the *purpose* of meditating on the classical Mahāyāna list of sixteen emptinesses (emptiness of internal, external, emptiness-of-emptiness, etc.)?',
    options: [
      'To dismantle every subtle attachment across all experiential objects—enjoyer (*bhoktṛ*), enjoyed (*bhojya*), body (*śarīra*), receptacle world (*bhājana*), and even emptiness itself (*śūnyatā-śūnyatā*)—for the sake of liberating all sentient beings (*satvārtha*) without clinging to *śūnyatā* as a new thing',
      'To prove that *bhoktṛ* (an eternal soul) is non-empty',
      'To replace meditation with grammatical categorization',
      'To argue that only external objects are empty while the enjoyer is permanent',
    ],
    correctIndex: 0,
    correctExplanation:
      'In MAV 1.17–21, Vasubandhu maps the sixteen emptinesses systematically onto the experiential world: *adhyātma-śūnyatā* empties the enjoyer (*bhoktṛ* = internal sense-bases); *bahirdhā-śūnyatā* empties the enjoyed (*bhojya*); *śūnyatā-śūnyatā* prevents reifying *śūnyatā*-insight itself; and *mahā-śūnyatā* empties the *bhājana-loka*—all aimed at *bodhisattva* compassionate liberation (*parārtha*).',
    teachingTakeaway:
      'Even *emptiness itself* (*śūnyatā-śūnyatā*) is emptied in MAV 1.18, mirroring Nāgārjuna’s anti-reification vigilance inside Yogācāra.',
    distractorAnalysis: {
      1: {
        trapName: 'Ātman Retention',
        whyTempting: 'Pure distractor.',
        refutation: '*Adhyātma-śūnyatā* explicitly empties the internal *bhoktṛ*.',
      },
      2: {
        trapName: 'Scholastic Reduction',
        whyTempting: 'Pure distractor.',
        refutation: 'MAV frames all 16 emptinesses as contemplative *bhāvanā* tools.',
      },
      3: {
        trapName: 'Asymmetric Emptiness',
        whyTempting: 'Pure distractor.',
        refutation: 'Both *bhoktṛ* (subject) and *bhojya* (object) are emptied equally.',
      },
    },
  },
  {
    id: 'yc-q223',
    number: 223,
    tier: 'Advanced',
    subfield: 'vasubandhu-vijnaptimatra',
    topic: 'How Viṃśatikā Refutes Spatial Extension Without Indivisibles (Infinite Divisibility?)',
    sourceAnchor: 'Vasubandhu, Viṃśatikā vv. 11–15; Sthiramati / Kuiji commentary',
    stem: 'If an atomist retreats from indivisible *paramāṇus* by claiming "matter has *no* indivisible limit at all—every piece is infinitely divisible," why does Vasubandhu’s *Viṃśatikā* framework still undermine mind-independent matter?',
    options: [
      'Because under classical Buddhist mereology, if every composite depends *entirely* on smaller parts ad infinitum with zero fundamental *dravya* building-blocks (*paramāṇu*), then no *real* substantial entity (*dravyasat*) exists anywhere to ground external realism—leaving only dependent *prajñapti* appearances (*vijñaptimātra*)',
      'Because infinite divisibility proves *paramāṇus* are eternal souls',
      'Because Vasubandhu agreed infinite divisibility proves physicalism',
      'Because infinitely small parts weigh infinitely more than mountains',
    ],
    correctIndex: 0,
    correctExplanation:
      'As later Yogācāra commentators (*Cheng Weishi Lun* Ch. 1, Śāntarakṣita) draw out from *Viṃśatikā* v. 11: realists *must* posit indivisible *paramāṇus* because classical Buddhist/Vaiśeṣika ontology holds that a composite whole (*avayavin* / *saṃghāta*) is merely nominal (*prajñapti*) unless grounded in real *dravya* parts. Without indivisible ultimate parts (refuted in vv. 12–15), there is *no* non-nominal physical foundation anywhere—confirming *vijñaptimātra*!',
    teachingTakeaway:
      'Notice the deep philosophical alliance: *Abhidharma* already reduced wholes to parts; Vasubandhu merely finishes the job by knocking out the indivisible *parts* at the bottom!',
    distractorAnalysis: {
      1: {
        trapName: 'Non-Sequitur',
        whyTempting: 'Pure distractor.',
        refutation: 'Infinite regress of division destroys indivisible *dravya* permanence rather than proving souls.',
      },
      2: {
        trapName: 'Opposite Conclusion',
        whyTempting: 'Pure distractor.',
        refutation: 'Lack of foundational *dravya* parts undermines physical realism under Abhidharma/Vaiśeṣika axioms.',
      },
      3: {
        trapName: 'Physics Nonsense',
        whyTempting: 'Pure distractor.',
        refutation: 'Absurd claim.',
      },
    },
  },
  {
    id: 'yc-q224',
    number: 224,
    tier: 'Intermediate',
    subfield: 'eight-consciousnesses',
    topic: 'Six Dharmas & Three Meanings of Manas in Triṃśikā',
    sourceAnchor: 'Vasubandhu, Triṃśikā vv. 5–7; Cheng Weishi Lun Ch. 4–5',
    stem: 'In *Triṃśikā* v. 5, what literally defines the nature of the seventh consciousness (*mananātmakaṃ* / *kliṣṭamanas*)?',
    options: [
      '"Its nature is continuous cogitation / ego-measuring reflection (*manana*)," constantly leaning upon *ālayavijñāna* and taking *ālayavijñāna* as its object (*tad-āśritya tad-ālambam*) while projecting "I" and "mine"',
      '"Its nature is storing physical food seeds"',
      '"Its nature is perceiving blue and yellow colors externally"',
      '"Its nature is pure non-conceptual *tathatā*"',
    ],
    correctIndex: 0,
    correctExplanation:
      'Verse 5: *tad-āśritya pravartate / tad-ālambaṃ mano nāma vijñānaṃ mananātmakam*. The root *√man* ("to think/measure/conceive") gives *mananātmakam* ("consisting in continuous self-referential cogitation"), constantly clinging to *ālaya* as an ego (*ātman*).',
    teachingTakeaway:
      'Etymology matches function: **Manas** = *mananātmakam* (ceaseless self-referential measuring/ego-conceiving).',
    distractorAnalysis: {
      1: {
        trapName: 'Biological Absurdity',
        whyTempting: 'Pure distractor.',
        refutation: 'Completely unrelated.',
      },
      2: {
        trapName: 'Sensory Confusion',
        whyTempting: 'Pure distractor.',
        refutation: 'Color perception belongs to eye-consciousness and *manovijñāna*.',
      },
      3: {
        trapName: 'Ultimate Confusion',
        whyTempting: 'Pure distractor.',
        refutation: '*Kliṣṭamanas* is literally *afflicted* ego-mentation, the opposite of *tathatā*.',
      },
    },
  },
  {
    id: 'yc-q225',
    number: 225,
    tier: 'Expert',
    subfield: 'eight-consciousnesses',
    topic: 'What Exactly Does Kliṣṭamanas Cling To Inside Ālaya? (Four Commentators)',
    sourceAnchor: 'Xuanzang, Cheng Weishi Lun Ch. 4',
    stem: 'In *Cheng Weishi Lun* Ch. 4, the ten commentators even debate *which part* of the 8th consciousness (*ālayavijñāna*) the 7th consciousness (*kliṣṭamanas*) mistakes for an *Ātman*. What is Dharmapāla’s authoritative verdict?',
    options: [
      'It clings specifically to *ālayavijñāna*’s **darśana-bhāga** (the uninterrupted, subtle knowing/seeing division), because *darśana-bhāga* appears constant, unitary, and interior like a "subject/soul"—unlike *bījas* or *bhājana-loka* (*nimitta-bhāga*)',
      'It clings exclusively to the external physical rocks of *bhājana-loka*',
      'It clings to the 6th consciousness’s temporary dreams',
      'It clings to *tathatā* (*pariniṣpanna*) directly',
    ],
    correctIndex: 0,
    correctExplanation:
      'In *Cheng Weishi Lun* Ch. 4, Dharmapāla refutes earlier views (such as Nanda’s claim that *kliṣṭamanas* clings to both *darśana* and *nimitta* or *bījas*): *bījas* are plural and changing, and *bhājana-loka* appears outward; only *ālayavijñāna*’s **darśana-bhāga** (seeing-part) runs uniformly and inwardly across one’s entire lifetime—making it the perfect counterfeit *Ātman* (*daizhijing*) for *kliṣṭamanas*!',
    teachingTakeaway:
      'Think about the psychological realism of Dharmapāla’s insight: what feels like "the constant inner Witness / I" (*Ātman*) is actually *kliṣṭamanas* misreading *ālaya*’s continuous *darśana-bhāga*!',
    distractorAnalysis: {
      1: {
        trapName: 'External-Object Trap',
        whyTempting: '*Bhājana-loka* is an object of *ālaya*.',
        refutation: 'Nobody mistakes outer rocks for their inner *Ātman*.',
      },
      2: {
        trapName: '6th-Consciousness Mix-up',
        whyTempting: 'Surface thoughts feel like "me."',
        refutation: 'Dreams and 6th-consciousness thoughts start and stop constantly; *kliṣṭamanas* takes *ālaya* (*tad-ālambam*) as its steady object.',
      },
      3: {
        trapName: 'Tathatā Confusion',
        whyTempting: 'Pure distractor.',
        refutation: '*Kliṣṭamanas* is incapable of directly cognizing *tathatā* prior to *āśraya-parāvṛtti*.',
      },
    },
  },
  {
    id: 'yc-q226',
    number: 226,
    tier: 'Intermediate',
    subfield: 'trisvabhava-three-natures',
    topic: 'Why Parikalpita Is Called "Thoroughly Imagined" (Parikalpita)',
    sourceAnchor: 'Vasubandhu, Triṃśikā v. 20; Sthiramati, Triṃśikābhāṣya',
    stem: 'In Sanskrit, why does *pari-kalpita* carry the intensive prefix *pari-* ("around / completely / universally")?',
    options: [
      'Because conceptual discrimination (*parikalpa*) weaves a complete, pervasive web of false essences (*svabhāva*), subject-object dichotomies, and linguistic designations across all realms and appearances (*samantāt kalpanāt*)',
      'Because *pari-* means "located outside India"',
      'Because *parikalpita* exists eternally in *nirvāṇa*',
      'Because it was invented by Paramārtha in China',
    ],
    correctIndex: 0,
    correctExplanation:
      'As *Cheng Weishi Lun* Ch. 8 (*bianji suozhi* 遍計所執, "pervasively calculated and clung to") and Sthiramati’s *Bhāṣya* explain, *pari-* indicates exhaustive, pervasive conceptual fabrication (*vikalpas* of *nāma* and *svabhāva*) projecting independent entities everywhere throughout *saṃsāra*.',
    teachingTakeaway:
      'Xuanzang’s Chinese rendering *bianji suozhi* ("everywhere imputed and clung to") captures the exact nuance of *pari-kalpita*.',
    distractorAnalysis: {
      1: {
        trapName: 'Geographical Fabrication',
        whyTempting: 'Pure distractor.',
        refutation: 'Nonsensical etymology.',
      },
      2: {
        trapName: 'Ontology Reversal',
        whyTempting: 'Pure distractor.',
        refutation: '*Parikalpita* never exists in *nirvāṇa* or *saṃsāra* in reality.',
      },
      3: {
        trapName: 'Chronological Error',
        whyTempting: 'Pure distractor.',
        refutation: '*Parikalpita* is already a core term in the Indian *Saṃdhinirmocana Sūtra* and *Prajñāpāramitā* revisions.',
      },
    },
  },
  {
    id: 'yc-q227',
    number: 227,
    tier: 'Advanced',
    subfield: 'asraya-paravrtti-wisdoms',
    topic: 'Four Wisdoms & Five Buddha-Families (Vajrayāna Continuity)',
    sourceAnchor: 'Mahāyānasūtrālaṅkāra Ch. 9; Buddhist Tantra Synthesis',
    stem: 'How did later Indian Vajrayāna (*Yoga* and *Mahāyoga* Tantras) directly build their Five Buddha-Wisdoms (*pañca-jñāna*) mandala atop Yogācāra’s Four Wisdoms?',
    options: [
      'By retaining Yogācāra’s exact four wisdoms (*Ādarśa, Samatā, Pratyavekṣaṇa, Kṛtyānuṣṭhāna*) and adding *Dharmadhātu-svabhāva-jñāna* (Wisdom of the Expanse of Reality, corresponding to purified *tathatā* / Vairocana) as the central fifth wisdom',
      'By deleting all four Yogācāra wisdoms and inventing five brand-new terms',
      'By turning *kliṣṭamanas* into Vairocana without transforming it',
      'By rejecting *āśraya-parāvṛtti* completely',
    ],
    correctIndex: 0,
    correctExplanation:
      'Buddhist Tantra’s iconic Five Wisdoms (*Vairocana* = *Dharmadhātu*, *Akṣobhya* = *Ādarśa*, *Ratnasambhava* = *Samatā*, *Amitābha* = *Pratyavekṣaṇa*, *Amoghasiddhi* = *Kṛtyānuṣṭhāna*) is literally Yogācāra’s *Four Wisdoms* plus *Dharmadhātu-jñāna* (the *Svābhāvika/Tathatā* core already paired with them in *Cheng Weishi Lun* Ch. 10 and *Buddhabhūmyupadeśa*)!',
    teachingTakeaway:
      'Every time you see a Five-Buddha mandala in Tibetan or Shingon Tantra, four of the five wisdoms come straight from **Asaṅga–Vasubandhu Yogācāra**!',
    distractorAnalysis: {
      1: {
        trapName: 'Historical Discontinuity Myth',
        whyTempting: 'Treats Tantra as totally separate from Yogācāra.',
        refutation: 'Vajrayāna absorbed Yogācāra *jñāna* terminology verbatim.',
      },
      2: {
        trapName: 'Affliction-Retention Error',
        whyTempting: 'Tantra transforms passions (*kleśas*).',
        refutation: 'Vairocana embodies *Dharmadhātu* (purified ignorance/expanse), while transformed *kliṣṭamanas* corresponds to *Samatā-jñāna* (Ratnasambhava), never untransformed ego!',
      },
      3: {
        trapName: 'Soteriological Rejection Myth',
        whyTempting: 'Pure distractor.',
        refutation: 'Tantra accelerates *āśraya-parāvṛtti*; it never rejects it.',
      },
    },
  },
  {
    id: 'yc-q228',
    number: 228,
    tier: 'Expert',
    subfield: 'sakara-vs-nirakara',
    topic: 'Kuiji’s Fivefold Contemplation of Vijñaptimātra (Wuchong Weishi Guan)',
    sourceAnchor: 'Kuiji, Dasheng Fayuan Yilin Zhang (T1861)',
    stem: 'What progressive five-step contemplative ladder did Xuanzang’s chief disciple Kuiji (*Wuchong Weishi Guan* 五重唯識觀) formulate to unite practical meditation with Faxiang ontology?',
    options: [
      '1. Dismiss false (*parikalpita*) to preserve real (*paratantra/pariniṣpanna*); 2. Dismiss outer objects (*nimitta*) to abide in pure inner seeing (*darśana*); 3. Fold branches (*nimitta/darśana*) back into root *svasaṃvitti*; 4. Sublate secondary *caittas* into sovereign *citta* (*wang*); 5. Dissolve conditioned phenomena (*xiang*) to realize true *tathatā* (*xing*, *pariniṣpanna*)',
      '1. Breathing; 2. Walking; 3. Sitting; 4. Eating; 5. Sleeping',
      '1. Vaibhāṣika; 2. Sautrāntika; 3. Jainism; 4. Vaiśeṣika; 5. Cārvāka',
      '1. Worshipping 5 cosmic mountains in China',
    ],
    correctIndex: 0,
    correctExplanation:
      'Kuiji’s *Five Levels of Vijñaptimātra Contemplation* (*Wuchong Weishi Guan*) turns Faxiang’s intricate *catur-bhāga* and *trisvabhāva* metaphysics into an ascending contemplative exercise: (1) *Qianxu cunshi* (discard *parikalpita*, keep *paratantra/pariniṣpanna*), (2) *Shemo liuchun* (discard externalized *nimitta*, stay in *darśana*), (3) *Shemo guiben* (return *nimitta/darśana* to *svasaṃvitti*), (4) *Yinlie xiansheng* (subordinate *caittas* to *citta*), (5) *Qianxiang zhengxing* (transcend conditioned *paratantra* marks to realize *pariniṣpanna*/*tathatā*).',
    teachingTakeaway:
      'Notice how Step #5 (*qianxiang zhengxing*, transcending conditioned marks into *tathatā*) proves Faxiang scholasticism wasn’t dry hair-splitting—it culminated in silent non-dual realization!',
    distractorAnalysis: {
      1: {
        trapName: 'Postural Trivialization',
        whyTempting: 'Pure distractor.',
        refutation: 'Completely misses Kuiji’s famous fivefold contemplation.',
      },
      2: {
        trapName: 'Doxographical Mashup',
        whyTempting: 'Pure distractor.',
        refutation: 'Unrelated to Kuiji’s meditative ascent.',
      },
      3: {
        trapName: 'Pilgrimage Distractor',
        whyTempting: 'China has sacred mountains (Wutai, etc.).',
        refutation: 'Unrelated to *Wuchong Weishi Guan*.',
      },
    },
  },
  {
    id: 'yc-q229',
    number: 229,
    tier: 'Intermediate',
    subfield: 'sakara-vs-nirakara',
    topic: 'Six Dharmas & Sthiramati’s Legacy in India & Tibet',
    sourceAnchor: 'Sthiramati, Triṃśikābhāṣya & Madhyāntavibhāgaṭīkā',
    stem: 'Why is Sthiramati (6th c., Valabhī) especially prized by contemporary Indo-Tibetan and Sanskrit philologists alongside Xuanzang’s *Cheng Weishi Lun*?',
    options: [
      'Because Sthiramati’s *Triṃśikābhāṣya* and *Madhyāntavibhāgaṭīkā* survive in **original Sanskrit** (unlike Dharmapāla’s lost Sanskrit commentary) and preserve an *ekabhāga* / *nirākāra*-leaning Indian Yogācāra tradition independent of Dharmapāla’s Nālandā orthodoxy',
      'Because Sthiramati converted Xuanzang to Theravāda Buddhism',
      'Because Sthiramati wrote only in Classical Japanese',
      'Because Sthiramati rejected Vasubandhu’s *Triṃśikā* as a forgery',
    ],
    correctIndex: 0,
    correctExplanation:
      'Sylvain Lévi’s 1925 discovery of Sthiramati’s Sanskrit *Triṃśikābhāṣya* in Nepal revolutionized Yogācāra studies: previously, scholars knew *Triṃśikā* mainly through Xuanzang’s Dharmapāla-centered *Cheng Weishi Lun*. Sthiramati’s surviving Sanskrit (*Bhāṣya* and *MAV-ṭīkā*) gave modern scholarship direct access to Vasubandhu’s Sanskrit text and to Dharmapāla’s chief Indian rival!',
    teachingTakeaway:
      'Having *both* Sthiramati’s original Sanskrit *Triṃśikābhāṣya* and Xuanzang’s Chinese *Cheng Weishi Lun* lets scholars triangulate Vasubandhu’s exact meaning across rival lineages.',
    distractorAnalysis: {
      1: {
        trapName: 'Chronological/Sectarian Fiction',
        whyTempting: 'Pure distractor.',
        refutation: 'Sthiramati lived before Xuanzang and was a staunch Yogācārin.',
      },
      2: {
        trapName: 'Linguistic Absurdity',
        whyTempting: 'Pure distractor.',
        refutation: 'Sthiramati wrote in 6th-century Indian Sanskrit.',
      },
      3: {
        trapName: 'Opposite Thesis Error',
        whyTempting: 'Pure distractor.',
        refutation: 'Sthiramati wrote devoted commentaries on Vasubandhu’s *Triṃśikā*, *Abhidharmakośa*, *Pañcaskandhaka*, and *Madhyāntavibhāga*!',
      },
    },
  },
  {
    id: 'yc-q230',
    number: 230,
    tier: 'Advanced',
    subfield: 'vasubandhu-vijnaptimatra',
    topic: 'How Viṃśatikā & Triṃśikā Complement Each Other',
    sourceAnchor: 'Vasubandhu, Viṃśatikā & Triṃśikā',
    stem: 'What complementary division of philosophical labor exists between Vasubandhu’s *Viṃśatikā* (Twenty Verses) and *Triṃśikā* (Thirty Verses)?',
    options: [
      '*Viṃśatikā* is primarily **polemical and negative**—refuting external physical realism (*paramāṇus*) and realist objections (*deśa, kāla, santāna, kṛtyakriyā*)—whereas *Triṃśikā* is primarily **constructive and soteriological**, mapping the Eight Consciousnesses (*vijñāna-pariṇāma*), 51 *caittas*, *Trisvabhāva*, and the Five-Stage Path to *āśraya-parāvṛtti*',
      '*Viṃśatikā* teaches Eight Consciousnesses in detail while *Triṃśikā* only attacks atoms',
      '*Viṃśatikā* defends Vaibhāṣika realism while *Triṃśikā* defends Sāṃkhya',
      'Both treatises cover the exact same 20 verses word-for-word',
    ],
    correctIndex: 0,
    correctExplanation:
      'Vasubandhu’s two masterpieces form a matched diptych: *Viṃśatikā* (with his own prose *Vṛtti*) demolishes external-object realism (*bāhyārthavāda*) through mereology and intersubjective *karmic consensus*; *Triṃśikā* (left without an auto-commentary, inviting ten commentaries!) builds the complete positive psychology (*ālaya, kliṣṭamanas, 6 pravṛttis, 51 caittas*), ontology (*trisvabhāva*), and path (*āśraya-parāvṛtti*).',
    teachingTakeaway:
      '*Viṃśatikā* = **Tear down external realism**; *Triṃśikā* = **Map consciousness, Three Natures, and awakening**.',
    distractorAnalysis: {
      1: {
        trapName: 'Swapped Treatises',
        whyTempting: 'Both are short verse works by Vasubandhu.',
        refutation: '*Viṃśatikā* doesn’t even systematically expound *kliṣṭamanas* or the 51 *caittas*; *Triṃśikā* doesn’t rehearse the 6-directional *paramāṇu* proof.',
      },
      2: {
        trapName: 'Doctrinal Inversion',
        whyTempting: 'Pure distractor.',
        refutation: 'Both treatises are flagship Yogācāra classics.',
      },
      3: {
        trapName: 'Identity Myth',
        whyTempting: 'Pure distractor.',
        refutation: '20 verses vs. 30 verses with starkly distinct architectures.',
      },
    },
  },
  {
    id: 'yc-q231',
    number: 231,
    tier: 'Expert',
    subfield: 'eight-consciousnesses',
    topic: 'Śrīlāta’s Anudhātu vs. Yogācāra Ālayavijñāna',
    sourceAnchor: 'Saṅghabhadra, Nyāyānusāra; Vasubandhu, AKBh / Karmasiddhi',
    stem: 'How does the Sautrāntika master Śrīlāta’s *anudhātu* ("subsidiary element" / *pūrvānudhātu*) differ from mature Yogācāra *ālayavijñāna*?',
    options: [
      'Śrīlāta kept *anudhātu* as a latent causal potency attached to the *six* classical consciousnesses (or subtle *ṣaḍāyatana* continuum) without positing an independent *eighth* consciousness or *kliṣṭamanas*, whereas Yogācāra elevated the seed-store into a distinct uninterrupted eighth *vipāka-vijñāna* beneath the surface six',
      'Śrīlāta posited twelve consciousnesses while Yogācāra posited only five',
      'Śrīlāta identified *anudhātu* with external *paramāṇus* in the sky',
      'There is no historical link between Sautrāntika *bīja/anudhātu* and Yogācāra *ālaya*',
    ],
    correctIndex: 0,
    correctExplanation:
      'Sautrāntikas like Śrīlāta (preserved in Saṅghabhadra’s *Nyāyānusāra*) explained karmic continuity via *bīja* / *anudhātu* without adding a 7th or 8th consciousness to the Nikāya six. Vasubandhu (*Karmasiddhi* → *Triṃśikā*) showed why six intermittent consciousnesses cannot preserve continuity through *nirodhasamāpatti*—pushing Sautrāntika *bīja* theory over the threshold into Yogācāra *ālayavijñāna*.',
    teachingTakeaway:
      'Tracing **Śrīlāta’s *anudhātu* (Suite 08)** → **Vasubandhu’s *ālayavijñāna* (Suite 11)** reveals the exact evolutionary bridge from Sautrāntika to Yogācāra!',
    distractorAnalysis: {
      1: {
        trapName: 'Number Fabrication',
        whyTempting: 'Pure distractor.',
        refutation: 'Sautrāntika strictly upheld six consciousnesses.',
      },
      2: {
        trapName: 'Materialist Misplacement',
        whyTempting: 'Pure distractor.',
        refutation: '*Anudhātu* is a subtle mental/karmic trace, never sky-atoms.',
      },
      3: {
        trapName: 'False Discontinuity',
        whyTempting: 'Pure distractor.',
        refutation: 'Modern scholarship (e.g., Yamabe, Park, Kritzer) extensively documents the Sautrāntika–Yogācāra *bīja* cross-fertilization.',
      },
    },
  },
  {
    id: 'yc-q232',
    number: 232,
    tier: 'Intermediate',
    subfield: 'trisvabhava-three-natures',
    topic: 'Three Natures & Three Marks of Existence',
    sourceAnchor: 'Mahāyānasūtrālaṅkāra; Dharmadharmatāvibhāga',
    stem: 'When Yogācāra synthesizes the Three Natures (*trisvabhāva*) with early Buddhism’s Three Marks (*trilakṣaṇa*: *anitya*, *duḥkha*, *anātman*), which nature specially manifests the ultimate depth of *anātman* / *nirvāṇa-śānti*?',
    options: [
      '*Pariniṣpanna* (the complete absence of *ātman* and dualistic *dharma-svabhāva* in dependent phenomena), while *paratantra* embodies conditioned impermanence (*anityatā*) and *duḥkha*-susceptibility when clung to via *parikalpita*',
      '*Parikalpita* embodies eternal *nirvāṇa-śānti*',
      '*Paratantra* embodies permanent *Ātman*',
      'Yogācāra rejects impermanence (*anityatā*) completely',
    ],
    correctIndex: 0,
    correctExplanation:
      'In *Madhyāntavibhāga* Ch. 3 and *Mahāyānasūtrālaṅkāra*, *paratantra* is conditioned arising (*anitya*, non-self-existent, vulnerable to suffering when misconstrued via *parikalpita*); *pariniṣpanna* is the realized selflessness (*anātman / śūnyatā*) and peace (*śānti*) of that very dependent flow.',
    teachingTakeaway:
      'Early Buddhist *anicca-dukkha-anattā* maps seamlessly onto Yogācāra’s *Trisvabhāva* without inventing an extra substance.',
    distractorAnalysis: {
      1: {
        trapName: 'Polar Inversion',
        whyTempting: 'Pure distractor.',
        refutation: '*Parikalpita* is delusive clinging, never peace.',
      },
      2: {
        trapName: 'Ātman Smuggling',
        whyTempting: 'Pure distractor.',
        refutation: '*Paratantra* is strictly conditioned and *utpatti-niḥsvabhāva*.',
      },
      3: {
        trapName: 'Anti-Nikāya Myth',
        whyTempting: 'Pure distractor.',
        refutation: '*Triṃśikā* v. 22 literally uses impermanence (*anityatā*) as its benchmark example!',
      },
    },
  },
  {
    id: 'yc-q233',
    number: 233,
    tier: 'Advanced',
    subfield: 'samdhinirmocana-three-turnings',
    topic: 'Saṃdhinirmocana vs. Prajñāpāramitā on "All Dharmas Are Unarisen"',
    sourceAnchor: 'Saṃdhinirmocana Sūtra Ch. 7',
    stem: 'How does *Saṃdhinirmocana* Ch. 7 interpret the classic *Prajñāpāramitā* formula "all dharmas are unarisen, unceased, quiescent from the very start (*ādiśānta*)" so that it remains true without erasing *paratantra* causality?',
    options: [
      'By glossing "unarisen and unceased" as referring specifically to *parikalpita-svabhāva* (*lakṣaṇa-niḥsvabhāva*—imagined essences never arise or cease because they never existed!) and to *pariniṣpanna* (*paramārtha*—unconditioned suchness never arises or ceases), while *paratantra* does arise and cease dependently',
      'By claiming the Buddha misspoke in *Prajñāpāramitā* and meant "all dharmas are eternal"',
      'By applying "unarisen" strictly to physical gold while applying "arisen" to mind',
      'By declaring *Prajñāpāramitā* was written for Hindus rather than Buddhists',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Ch. 7, *Paramārthasamudgata* explicitly quotes "all dharmas are without own-being, unarisen, unceased, quiescent from the start, naturally in *parinirvāṇa*." The Buddha replies: spoken with *lakṣaṇābhisandhi* (allusion to *parikalpita*—imaginary snakes are never born!) and *paramārthābhisandhi* (*pariniṣpanna* is unconditioned and never arises/ceases). Thus *Prajñāpāramitā* is vindicated *once qualified* by *Trisvabhāva*!',
    teachingTakeaway:
      'Notice the precision: an *imagined snake* (*parikalpita*) is literally **unarisen and unceased** (*anutpanna, aniruddha*) because it was never born in the first place!',
    distractorAnalysis: {
      1: {
        trapName: 'Eternalist Distortion',
        whyTempting: 'Pure distractor.',
        refutation: 'Completely contradicts *Saṃdhinirmocana* Ch. 7.',
      },
      2: {
        trapName: 'Materialist Misreading',
        whyTempting: 'Pure distractor.',
        refutation: 'Completely unrelated.',
      },
      3: {
        trapName: 'Sectarian Fabrication',
        whyTempting: 'Pure distractor.',
        refutation: 'Ch. 7 treats the Second Turning as genuine Mahāyāna *Buddhavacana* (*neyārtha* only in precision).',
      },
    },
  },
  {
    id: 'yc-q234',
    number: 234,
    tier: 'Expert',
    subfield: 'sakara-vs-nirakara',
    topic: 'Six Dharmas & Dharmapāla vs. Candrakīrti / Bhāviveka Debate',
    sourceAnchor: 'Bhāviveka, Madhyamakahṛdaya Ch. 5; Dharmapāla, Cheng Weishi Lun / Guan Suoyuan Lun Shi',
    stem: 'What historic 6th-century debate at Nālandā / South India directly pitted **Dharmapāla** (Yogācāra *Sākāravāda*) against **Bhāviveka** (Svātantrika Madhyamaka) over *Trisvabhāva*?',
    options: [
      'Bhāviveka (*Madhyamakahṛdaya* Ch. 5 / *Tarkajvālā*) attacked Yogācāra for granting *svabhāva* or ultimate reality to *paratantra* and denying *parikalpita*’s conventional status, whereas Dharmapāla defended dependent *paratantra* as the necessary causal substratum (*vastu*) against Bhāviveka’s *śūnyatā* negation—preserved in Xuanzang’s accounts as the "Emptiness–Existence Debate" (*kong-you zhi zheng* 空有之爭)',
      'They debated whether Pāli or Chinese was the older language',
      'Bhāviveka defended *ālayavijñāna* while Dharmapāla rejected it',
      'Both converted together to Vaiśeṣika atomism',
    ],
    correctIndex: 0,
    correctExplanation:
      'The famous Indian *Śūnyatā–Astitva* ("Emptiness vs. Existence" / *Kong-You*) controversy between Bhāviveka (*Madhyamakahṛdaya* Ch. 5) and Dharmapāla (reported by Xuanzang’s disciple Kuiji and Yijing, and echoed in Dharmapāla’s commentary on Āryadeva’s *Catuḥśataka*) centered precisely on whether *paratantra* consciousness possesses genuine conditional reality (*vastu-sat* / *saṃvṛti* efficacy) or collapses under Madhyamaka *niḥsvabhāva* analysis.',
    teachingTakeaway:
      'Xuanzang’s Chinese tradition literally framed Indian Mahāyāna around two twin poles: the **Madhyamaka–Yogācāra (*Kong–You*)** debate between Bhāviveka and Dharmapāla!',
    distractorAnalysis: {
      1: {
        trapName: 'Philological Trivia',
        whyTempting: 'Pure distractor.',
        refutation: 'Both wrote in Sanskrit.',
      },
      2: {
        trapName: 'Polar Reversal',
        whyTempting: 'Swaps the two figures.',
        refutation: 'Dharmapāla championed *ālayavijñāna*; Bhāviveka critiqued it!',
      },
      3: {
        trapName: 'Heterodox Nonsense',
        whyTempting: 'Pure distractor.',
        refutation: 'Both refuted Vaiśeṣika relentlessly.',
      },
    },
  },
  {
    id: 'yc-q235',
    number: 235,
    tier: 'Intermediate',
    subfield: 'asraya-paravrtti-wisdoms',
    topic: 'Two Types of Non-Conceptuality (Saṃsāric vs. Awakened)',
    sourceAnchor: 'Asaṅga, Mahāyānasaṃgraha Ch. 8; Madhyāntavibhāga',
    stem: 'In *Mahāyānasaṃgraha* Ch. 8, why does Asaṅga carefully exclude infants’ minds, unconscious trance (*asaṃjñi-samāpatti*), and sensory stupor from counting as *nirvikalpa-jñāna* ("non-conceptual wisdom")?',
    options: [
      'Because true *nirvikalpa-jñāna* is not mere *absence of thought* (*avikalpa* through dullness or immaturity), but lucid, non-dual direct insight realizing *tathatā* while having abandoned *grāhya–grāhaka* conceptual grasping (*prajñā* + *nirvikalpa*)',
      'Because infants already possess *nirvikalpa-jñāna* and simply forget it later',
      'Because *nirvikalpa-jñāna* means thinking as fast as possible in syllogisms',
      'Because Asaṅga believes *asaṃjñi-samāpatti* is full Buddhahood',
    ],
    correctIndex: 0,
    correctExplanation:
      'In MSg 8.2, Asaṅga excludes five false candidates for *nirvikalpa-jñāna*: (1) non-reflection (*amanaskāra*, like infants or sleep), (2) transcendence of *vitarka–vicāra* in 2nd+ *dhyāna*, (3) suppression in *asaṃjñi/nirodha-samāpatti*, (4) insentient matter, and (5) deliberate non-thinking (*asambhāva* stillness). Genuine *nirvikalpa-jñāna* is *active, luminous wisdom* realizing *dharma-nairātmya*, not mental blankness!',
    teachingTakeaway:
      'Memorize Asaṅga’s crucial anti-quietist boundary: **sleep, infancy, and blank no-thought are NOT *nirvikalpa-jñāna***!',
    distractorAnalysis: {
      1: {
        trapName: 'Romantic-Innocence Myth',
        whyTempting: 'Infants lack discursive language.',
        refutation: 'Infants still possess latent *grāha-dvaya* *anuśayas* and *kliṣṭamanas*; they lack *prajñā* realizing *tathatā*.',
      },
      2: {
        trapName: 'Hyper-Intellectualist Error',
        whyTempting: 'Pure distractor.',
        refutation: 'Syllogistic reasoning is *savikalpa*, not *nirvikalpa-jñāna*.',
      },
      3: {
        trapName: 'Asaṃjñi Trap',
        whyTempting: 'Already explicitly warned against in early Buddhism.',
        refutation: '*Asaṃjñi-samāpatti* is a mundane *rūpa-dhātu* attainment often mistaken by non-Buddhists for *mokṣa*.',
      },
    },
  },
  {
    id: 'yc-q236',
    number: 236,
    tier: 'Advanced',
    subfield: 'vasubandhu-vijnaptimatra',
    topic: 'Is Vijñaptimātra Foundationalist or Anti-Foundationalist?',
    sourceAnchor: 'Triṃśikā vv. 22, 27–29; Viṃśatikā v. 22',
    stem: 'Which nuanced assessment best characterizes classical Vasubandhu (*Viṃśatikā* & *Triṃśikā*) on whether consciousness (*vijñāna*) serves as an *absolute metaphysical foundation* (*svabhāva*)?',
    options: [
      'Consciousness (*vijñāna-pariṇāma*) serves as a **conventional causal/phenomenological foundation** (*paratantra*) eliminating external matter, yet Vasubandhu explicitly denies it independent *svabhāva* (*utpatti-niḥsvabhāvatā*, v. 24) and deconstructs even clinging to "mind-only" as an object (vv. 27–28), culminating in non-dual *anupalambha* gnosis',
      'Consciousness is an eternal, unconditioned *svabhāva* creator identical to *Īśvara*',
      'Consciousness does not exist even conventionally in *Triṃśikā*',
      'Vasubandhu held *parikalpita* is the true foundation of reality',
    ],
    correctIndex: 0,
    correctExplanation:
      'Reading *Triṃśikā* as a whole (vv. 1–30) resolves naive caricatures: conventionally (*paratantra*), *vijñāna-pariṇāma* replaces external matter as the dependent causal stream; yet ontologically, it lacks self-origination (*utpatti-niḥsvabhāvatā*, v. 24), ceases as *ālaya* (v. 4), and dissolves subject-object clinging (*vv. 27–29*) into non-dual *lokottara-jñāna*.',
    teachingTakeaway:
      'Classical Vasubandhu is **anti-physicalist and conventionally mentalist**, yet **non-substantialist and ultimately non-dual**.',
    distractorAnalysis: {
      1: {
        trapName: 'Substance-Idealism Caricature',
        whyTempting: 'Ignores vv. 24 & 27–28.',
        refutation: 'Explicitly contradicted by *utpatti-niḥsvabhāvatā* and *arhattve tad-vyāvṛttiḥ*.',
      },
      2: {
        trapName: 'Nihilistic Erasure',
        whyTempting: 'Ignores vv. 1–21.',
        refutation: '*Triṃśikā* devotes 21 verses to detailing *vijñāna-pariṇāma* and *paratantra* causality.',
      },
      3: {
        trapName: 'Parikalpita Inversion',
        whyTempting: 'Pure distractor.',
        refutation: '*Parikalpita* is strictly non-existent.',
      },
    },
  },
  {
    id: 'yc-q237',
    number: 237,
    tier: 'Intermediate',
    subfield: 'maitreya-asanga-corpus',
    topic: 'Five Skandhas vs. Eight Consciousnesses in Abhidharmasamuccaya',
    sourceAnchor: 'Asaṅga, Abhidharmasamuccaya',
    stem: 'In Asaṅga’s *Abhidharmasamuccaya*, how are the newly systematized 7th (*kliṣṭamanas*) and 8th (*ālayavijñāna*) consciousnesses integrated into the classical Five Aggregates (*pañca-skandha*)?',
    options: [
      'Both *ālayavijñāna* and *kliṣṭamanas* are included seamlessly alongside the six *pravṛtti-vijñānas* inside **vijñāna-skandha** (the consciousness aggregate), preserving continuity with early Nikāya *skandha* taxonomy',
      'Asaṅga creates a 6th and 7th *skandha* specifically for *kliṣṭamanas* and *ālaya*',
      'Asaṅga places *ālayavijñāna* inside *rūpa-skandha* (physical form)',
      'Asaṅga places *ālayavijñāna* outside all five *skandhas* as an *asaṃskṛta* absolute',
    ],
    correctIndex: 0,
    correctExplanation:
      'In the *Skandha* section of *Abhidharmasamuccaya* (and *Pañcaskandhaka*), Asaṅga explicitly defines *vijñāna-skandha* as comprising *citta* (*ālayavijñāna*), *manas* (*kliṣṭamanas*), and *vijñāna* (the six *pravṛttis*)—demonstrating that eight consciousnesses do not violate the classical five-*skandha* framework.',
    teachingTakeaway:
      'Adding 7th and 8th consciousnesses expands *vijñāna-skandha* internally; it never invents a "sixth *skandha*"!',
    distractorAnalysis: {
      1: {
        trapName: 'Skandha Multiplication Myth',
        whyTempting: '6th/7th/8th sounds like needing extra *skandhas*.',
        refutation: 'Buddhism strictly preserves five *skandhas*; Asaṅga folds 7th and 8th under *vijñāna-skandha*.',
      },
      2: {
        trapName: 'Rūpa Category Mistake',
        whyTempting: 'Pure distractor.',
        refutation: '*Ālaya* is mental *vijñāna*, never *rūpa*.',
      },
      3: {
        trapName: 'Asaṃskṛta Misplacement',
        whyTempting: 'Confuses *ālaya* with *tathatā*.',
        refutation: '*Ālayavijñāna* is conditioned (*saṃskṛta*), firmly inside *vijñāna-skandha*.',
      },
    },
  },
  {
    id: 'yc-q238',
    number: 238,
    tier: 'Expert',
    subfield: 'sakara-vs-nirakara',
    topic: 'Xuanzang’s "Eight Proofs" & Ten Commentators: Why Bandhuśrī vs. Dharmapāla Differed',
    sourceAnchor: 'Xuanzang, Cheng Weishi Lun Ch. 1–10; Kuiji, Shuji',
    stem: 'What distinctive feature of Xuanzang’s *Cheng Weishi Lun* makes it uniquely indispensable for reconstructing 6th-century Indian Yogācāra beyond Vasubandhu’s bare 30 verses?',
    options: [
      'It preserves the competing doctrines of **ten named Indian commentators** on *Triṃśikā* (including Dharmapāla, Sthiramati, Nanda, Dignāga/Citrabhānu, Candrapāla, Bandhuśrī, Jinaputra, Śuddhacandra, Viśeṣamitra, and Jayasena/Jñānacandra) on *bījas*, *bhāgas*, *kliṣṭamanas*, *gotra*, and *āśraya-parāvṛtti*—nearly all of whose standalone Sanskrit texts are otherwise lost',
      'It is the shortest text in the Chinese Buddhist canon at only 30 characters',
      'It excludes every Indian opinion except Nāgārjuna’s *MMK*',
      'It translates Sthiramati verbatim while rejecting Dharmapāla completely',
    ],
    correctIndex: 0,
    correctExplanation:
      'Apart from Sthiramati’s surviving Sanskrit *Triṃśikābhāṣya*, the works of the other nine Indian *Triṃśikā* commentators perished in Sanskrit. *Cheng Weishi Lun* (together with Kuiji’s *Shuji* identifying each anonymous view!) is our sole window into the vibrant internal pluralism of Nālandā and Valabhī Yogācāra.',
    teachingTakeaway:
      '*Cheng Weishi Lun* + Kuiji’s *Shuji* = a fossil record preserving an entire vanished century of Indian Yogācāra scholastic debates.',
    distractorAnalysis: {
      1: {
        trapName: 'Length Fabrication',
        whyTempting: 'Pure distractor.',
        refutation: '*Cheng Weishi Lun* spans ten rich fascicles (T1585).',
      },
      2: {
        trapName: 'Madhyamaka Mix-up',
        whyTempting: 'Pure distractor.',
        refutation: 'It is a Yogācāra *Triṃśikā* synthesis, not *MMK*.',
      },
      3: {
        trapName: 'Author Reversal',
        whyTempting: 'Swaps Sthiramati and Dharmapāla.',
        refutation: '*Cheng Weishi Lun* treats Dharmapāla (*Hufa*) as authoritative and refutes Sthiramati (*Anhui*).',
      },
    },
  },
  {
    id: 'yc-q239',
    number: 239,
    tier: 'Intermediate',
    subfield: 'eight-consciousnesses',
    topic: 'Six Dharmas & Three Modes of Mental Support for Sensory Consciousnesses',
    sourceAnchor: 'Cheng Weishi Lun Ch. 4–5',
    stem: 'In Dharmapāla–Xuanzang’s analysis (*Cheng Weishi Lun* Ch. 4–5), why do the five sensory consciousnesses depend on *three* supports (*āśrayas*), whereas *ālayavijñāna* needs only its own continuous stream?',
    options: [
      'Each of the five sensory consciousnesses requires (1) its *samānāntara* (immediately preceding consciousness), (2) its *bīja* + *rūpīndriya* (physical sense-organ), and (3) *mano-āśraya* (*kliṣṭamanas* / 6th *manovijñāna*’s discerning support + root *ālaya*), showing all eight consciousnesses form an integrated cognitive ecology',
      'Because sensory consciousnesses rest on three physical mountains',
      'Because the eye needs three eyeballs to perceive color',
      'Because *ālayavijñāna* has zero causal conditions whatsoever',
    ],
    correctIndex: 0,
    correctExplanation:
      'In *Cheng Weishi Lun* Ch. 4, Dharmapāla maps *co-occurring supports* (*juyou yi* 俱有依): the five sensory *vijñānas* depend simultaneously on their own *rūpīndriya* (sense organ), *manovijñāna* (distinguishing awareness), *kliṣṭamanas* (dyed mental ground), and *ālayavijñāna* (fundamental seed-support)—integrating the eight consciousnesses into one interlocking living architecture.',
    teachingTakeaway:
      'The eight consciousnesses aren’t eight isolated boxes stacked in a silo; every single moment of seeing involves *ālaya*, *kliṣṭamanas*, and *manovijñāna* working together!',
    distractorAnalysis: {
      1: {
        trapName: 'Absurd Literalism',
        whyTempting: 'Pure distractor.',
        refutation: 'Completely nonsensical.',
      },
      2: {
        trapName: 'Anatomical Nonsense',
        whyTempting: 'Pure distractor.',
        refutation: 'Clearly fabricated.',
      },
      3: {
        trapName: 'Uncaused Ālaya Fallacy',
        whyTempting: 'Mistakes *ālaya* as root for *ālaya* as uncaused.',
        refutation: '*Ālaya* itself depends concurrently on *bījas*, *kliṣṭamanas* (as co-occurring *āśraya* per Dharmapāla!), and its immediately preceding moment.',
      },
    },
  },
  {
    id: 'yc-q240',
    number: 240,
    tier: 'Basic',
    subfield: 'trisvabhava-three-natures',
    topic: 'Avoiding Both Eternalism & Nihilism via Trisvabhāva',
    sourceAnchor: 'Saṃdhinirmocana Sūtra Ch. 7; Triṃśikā vv. 20–25; MAV 1.1–2',
    stem: 'Summary check: How does the Three-Natures (*trisvabhāva*) schema jointly defeat the two classical Buddhist philosophical extremes of **eternalism** (*śāśvatavāda*) and **nihilism** (*ucchedavāda*)?',
    options: [
      'Denying reality to *parikalpita* (permanent selves and independent external essences) defeats **eternalism**, while affirming the dependent occurrence of *paratantra* and the ultimate reality of *pariniṣpanna* defeats **nihilism**',
      'Affirming *parikalpita* defeats nihilism while denying *pariniṣpanna* defeats eternalism',
      'Denying all three natures completely establishes eternalism',
      'Affirming external physical atoms defeats both extremes',
    ],
    correctIndex: 0,
    correctExplanation:
      'Throughout *Saṃdhinirmocana*, *Madhyāntavibhāga*, and *Cheng Weishi Lun* Ch. 8: *parikalpita* = non-existent (*anti-eternalism*); *paratantra* & *pariniṣpanna* = conditionally/ultimately existent (*anti-nihilism*). This dual balance *is* the Yogācāra Middle Way.',
    teachingTakeaway:
      'One-sentence summary of *Trisvabhāva*: **No imagined essences (*parikalpita* = anti-eternalism); real dependent process & its non-dual truth (*paratantra/pariniṣpanna* = anti-nihilism).**',
    distractorAnalysis: {
      1: {
        trapName: 'Total Inversion',
        whyTempting: 'Pure distractor.',
        refutation: 'Completely backward.',
      },
      2: {
        trapName: 'Nihilist Misstep',
        whyTempting: 'Pure distractor.',
        refutation: 'Denying all three collapses into *durgrhīta-śūnyatā* nihilism.',
      },
      3: {
        trapName: 'Realist Regression',
        whyTempting: 'Pure distractor.',
        refutation: 'Yogācāra refutes external physical atoms.',
      },
    },
  },
  {
    id: 'yc-q241',
    number: 241,
    tier: 'Advanced',
    subfield: 'samdhinirmocana-three-turnings',
    topic: 'Cross-Comparison: Yogācāra vs. Madhyamaka on Two-Truths / Three-Natures',
    sourceAnchor: 'Saṃdhinirmocana Ch. 7; Nāgārjuna MMK; Candrakīrti Madhyamakāvatāra',
    stem: 'Which precise philosophical disagreement separates classical Yogācāra from Prāsaṅgika Madhyamaka even when both use the language of *śūnyatā* and *pratītyasamutpāda*?',
    options: [
      'Classical Yogācāra holds that dependent cognition (*paratantra* / *abhūta-parikalpa*) must exist *truly/non-linguistically* (*vastu-sat*) as the locus (*āśraya*) empty *of* subject-object duality (*parikalpita*), whereas Prāsaṅgika Madhyamaka insists *paratantra* itself lacks *all* inherent existence (*svabhāva*) and exists purely as nominal dependent designation (*prajñaptir upādāya*) without needing an intrinsic mental substratum',
      'Yogācāra denies rebirth while Madhyamaka affirms an eternal *Ātman*',
      'Madhyamaka affirms eight consciousnesses while Yogācāra affirms only six',
      'Yogācāra rejects *Prajñāpāramitā* while Madhyamaka rejects the Four Noble Truths',
    ],
    correctIndex: 0,
    correctExplanation:
      'Both schools champion *dharma-nairātmya* and reject external substance-realism. The razor-sharp boundary lies in *what counts as conventionally/dependently given*: Yogācāra (*Bodhisattvabhūmi*, *MAV* 1.1, *Cheng Weishi Lun*) maintains *paratantra* consciousness possesses genuine conditional existence (*vastu-mātra* / *svabhāva-paratantra* in Xuanzang’s sense of *dharmas* arising from *bījas*), whereas Candrakīrti’s Prāsaṅgika (*Madhyamakāvatāra* 6.45–97) rejects *svasaṃvedana*, *ālayavijñāna*, and any *vastu-sat* *paratantra* as residual substantialism.',
    teachingTakeaway:
      'Never reduce the Madhyamaka–Yogācāra debate to "Madhyamaka teaches emptiness, Yogācāra teaches mind." Both teach emptiness; they clash over whether emptiness needs an existing non-dual **locus** (*vastu/paratantra*)!',
    distractorAnalysis: {
      1: {
        trapName: 'Gross Caricature',
        whyTempting: 'Pure distractor.',
        refutation: 'Both affirm rebirth and *anātman*.',
      },
      2: {
        trapName: 'Inverted Consciousness Count',
        whyTempting: 'Pure distractor.',
        refutation: 'It is *Yogācāra* that teaches eight consciousnesses and *Prāsaṅgika* that retains six!',
      },
      3: {
        trapName: 'Mutual Rejection Myth',
        whyTempting: 'Pure distractor.',
        refutation: 'Both accept both *Prajñāpāramitā* and Four Noble Truths.',
      },
    },
  },
  {
    id: 'yc-q242',
    number: 242,
    tier: 'Expert',
    subfield: 'vasubandhu-vijnaptimatra',
    topic: 'Critique of Vasubandhu’s Mereology in Nyāya (Uddyotakara) & Vaibhāṣika (Saṅghabhadra)',
    sourceAnchor: 'Saṅghabhadra, Nyāyānusāra; Uddyotakara, Nyāyavārttika; Viṃśatikā vv. 11–15',
    stem: 'How did the great Kāśmīra Vaibhāṣika realist Saṅghabhadra (*Abhidharmanyāyānusāra*) attempt to rescue physical *paramāṇus* from Vasubandhu’s six-directional refutation in *Viṃśatikā* vv. 12–14?',
    options: [
      'Saṅghabhadra conceded single atoms have no directional parts, yet argued that seven atoms arranged with tiny *gaps* (*nirantara* / non-touching *saṃghāta-paramāṇu*) act as a collective *ālambana* cause of gross perception without needing individual atoms to touch or split into six facets',
      'Saṅghabhadra immediately abandoned Vaibhāṣika realism and became a follower of *Triṃśikā*',
      'Saṅghabhadra claimed atoms are purely imaginary dreams (*parikalpita*)',
      'Saṅghabhadra argued atoms are infinite in size',
    ],
    correctIndex: 0,
    correctExplanation:
      'Saṅghabhadra (*Nyāyānusāra*, T1562) fought a heroic rearguard action against Vasubandhu: claiming an aggregate molecule (*saṃghāta-paramāṇu*, minimum 7–8 atoms arranged with non-touching intervals) is *jointly* perceptible and resists *ṣaḍaṃśatā* because the atoms don’t physically fuse. Vasubandhu (*Viṃśatikā* v. 14) and Dignāga (*Ālambanaparīkṣā*) countered that even *spaced* atoms require distinct directional faces to cast shadows (*chāyā*) or block other atoms (*āvṛti*), and a collective *shape* not possessed by any single atom is merely nominal (*prajñapti*)!',
    teachingTakeaway:
      'Knowing *Saṅghabhadra’s* actual counter-move (*non-touching saṃghāta-paramāṇu*) elevates this from monologue into real historical Indian philosophy!',
    distractorAnalysis: {
      1: {
        trapName: 'False Conversion',
        whyTempting: 'Pure distractor.',
        refutation: 'Saṅghabhadra died fiercely defending Vaibhāṣika realism against Vasubandhu.',
      },
      2: {
        trapName: 'Opposite Position',
        whyTempting: 'Pure distractor.',
        refutation: 'Saṅghabhadra was Buddhism’s sharpest defender of *realist* atomism.',
      },
      3: {
        trapName: 'Absurd Size Error',
        whyTempting: 'Pure distractor.',
        refutation: '*Paramāṇu* literally means "supreme minuteness."',
      },
    },
  },
  {
    id: 'yc-q243',
    number: 243,
    tier: 'Intermediate',
    subfield: 'eight-consciousnesses',
    topic: 'Contrast: Eight Consciousnesses vs. Jung’s Collective Unconscious',
    sourceAnchor: 'Comparative Philosophy of Mind (Triṃśikā vv. 2–4 vs. Jung)',
    stem: 'Why do rigorous scholars of Yogācāra warn against casually equating *ālayavijñāna* with Carl Jung’s "collective unconscious"?',
    options: [
      'Because *ālayavijñāna* is an **individualized** (*svasantāna*) momentary karmic continuum unique to each sentient being’s rebirth stream (with *sādhāraṇa* seeds yielding *coordinated* shared worlds, not one shared metaphysical pool of universal archetypes) and *ceases/transforms* at awakening, unlike Jung’s universal transpersonal psyche',
      'Because Jung rejected the existence of dreams while Vasubandhu affirmed them',
      'Because *ālayavijñāna* is consciously accessible at every moment in waking *manovijñāna*',
      'Because Jung’s collective unconscious is identical to *kliṣṭamanas*',
    ],
    correctIndex: 0,
    correctExplanation:
      'While both deal with subliminal mental structures beneath ego-consciousness, Jung’s collective unconscious is a shared transpersonal repository of universal evolutionary archetypes; in Yogācāra (*Cheng Weishi Lun* Ch. 2–3), **every sentient being has their own distinct *ālayavijñāna* stream** (*svasantāna*) containing *both* private (*asādhāraṇa*) and karmically aligned (*sādhāraṇa*) seeds—and awakening (*āśraya-parāvṛtti*) completely transforms it rather than "integrating archetypes."',
    teachingTakeaway:
      'Crucial clarification: there is **not** one single cosmic *ālayavijñāna* shared by all beings; each *santāna* carries its own 8th consciousness!',
    distractorAnalysis: {
      1: {
        trapName: 'Absurd Jung Error',
        whyTempting: 'Pure distractor.',
        refutation: 'Jungian psychology revolves around dream analysis.',
      },
      2: {
        trapName: 'Triṃśikā v. 3 Contradiction',
        whyTempting: 'Pure distractor.',
        refutation: '*Triṃśikā* v. 3 explicitly defines *ālaya*’s cognition as *asaṃviditaka* (imperceptible/subliminal to ordinary introspection).',
      },
      3: {
        trapName: 'Layer Confusion',
        whyTempting: 'Pure distractor.',
        refutation: '*Kliṣṭamanas* is individualized ego-clinging, not a collective psyche.',
      },
    },
  },
  {
    id: 'yc-q244',
    number: 244,
    tier: 'Advanced',
    subfield: 'asraya-paravrtti-wisdoms',
    topic: 'Six Dharmas & Āśraya-parāvṛtti in Mahāyānasūtrālaṅkāra 9 vs. Triṃśikā',
    sourceAnchor: 'Mahāyānasūtrālaṅkāra Ch. 9; Triṃśikā vv. 29–30',
    stem: 'How does *Mahāyānasūtrālaṅkāra* 9.67–76 enrich *Triṃśikā* vv. 29–30’s brief statement of *āśraya-parāvṛtti*?',
    options: [
      'Whereas *Triṃśikā* vv. 29–30 concisely states the two-obscuration removal, *lokottara-jñāna*, and *vimukti/dharmakāya*, *Mahāyānasūtrālaṅkāra* Ch. 9 systematically unfolds the **Four Awakened Wisdoms** (*ādarśa, samatā, pratyavekṣaṇa, kṛtyānuṣṭhāna*) and **Trikāya** details that *Cheng Weishi Lun* Ch. 10 later synthesizes directly onto *Triṃśikā* v. 30',
      '*Mahāyānasūtrālaṅkāra* Ch. 9 rejects *āśraya-parāvṛtti* completely',
      '*Triṃśikā* vv. 29–30 lists all 64 Tantric *dākinīs*',
      'Both texts deny that Buddhas possess wisdom (*jñāna*)',
    ],
    correctIndex: 0,
    correctExplanation:
      'Vasubandhu’s *Triṃśikā* compresses Buddhahood into just two stanzas (vv. 29–30) without naming the Four Wisdoms explicitly; Dharmapāla–Xuanzang (*Cheng Weishi Lun* Ch. 10) imports the detailed Four-Wisdoms architecture from Maitreya–Asaṅga’s *Mahāyānasūtrālaṅkāra* 9.67–76 and the *Buddhabhūmisūtra* to unpack v. 30!',
    teachingTakeaway:
      'Think of *Triṃśikā* vv. 29–30 as the compressed zip-file, and *MSA* Ch. 9 + *CWSL* Ch. 10 as the full unpacked Four-Wisdoms expansion.',
    distractorAnalysis: {
      1: {
        trapName: 'Reversal of MSA',
        whyTempting: 'Pure distractor.',
        refutation: 'MSA Ch. 9 is literally the foundational canonical locus of *āśraya-parāvṛtti*!',
      },
      2: {
        trapName: 'Tantric Anachronism',
        whyTempting: 'Pure distractor.',
        refutation: 'Wholly absent from *Triṃśikā*.',
      },
      3: {
        trapName: 'Anti-Jñāna Distortion',
        whyTempting: 'Pure distractor.',
        refutation: 'Both texts celebrate *lokottara-jñāna* and the Four *Jñānas*.',
      },
    },
  },
  {
    id: 'yc-q245',
    number: 245,
    tier: 'Expert',
    subfield: 'sakara-vs-nirakara',
    topic: 'Ten Commentators: Jayasena & Candrapāla vs. Dharmapāla on Gotra & Ālaya',
    sourceAnchor: 'Cheng Weishi Lun Ch. 2; Kuiji, Shuji',
    stem: 'In *Cheng Weishi Lun* Ch. 2, how did Xuanzang’s own Indian teacher **Jayasena** (*Shengjun* 勝軍) differ from Dharmapāla on the question of whether *new* uncontaminated seeds (*anāsrava-bīja*) can arise without innate *benyou* seeds?',
    options: [
      'Jayasena sided with Nanda/Śrīlāta’s "newly perfumed only" (*xinxun*) model—arguing that pure *śruta-vāsanā* from hearing Buddha-Dharma can plant brand-new *anāsrava* seeds—whereas Dharmapāla refuted Jayasena by insisting *sa-āsrava* (contaminated) hearing-consciousness cannot act as direct *hetu-pratyaya* for an *anāsrava* seed without an innate *benyou* uncontaminated seed already present',
      'Jayasena argued *ālayavijñāna* does not exist at all',
      'Dharmapāla rejected innate *benyou* seeds completely',
      'Jayasena was a Chinese emperor rather than an Indian scholar',
    ],
    correctIndex: 0,
    correctExplanation:
      'Though Xuanzang studied extensively under Jayasena in India (*Xuanzang’s Biography*), *Cheng Weishi Lun* Ch. 2 candidly critiques Jayasena’s Nanda-aligned *xinxun* ("newly perfumed only") stance! Dharmapāla’s argument is razor-sharp: because *hetu-pratyaya* requires moral homogeneity (*dengliu*), a *contaminated* (*sa-āsrava*) *manovijñāna* hearing a sermon can only *nourish* (*adhipati-pratyaya*) an *innate* uncontaminated *bīja* (*benyou*), never *generate* it out of thin air.',
    teachingTakeaway:
      'Xuanzang’s intellectual integrity shines here: he honored Jayasena as his personal guru yet refuted Jayasena’s *xinxun*-only view in favor of Dharmapāla’s *benyou + xinxun* synthesis!',
    distractorAnalysis: {
      1: {
        trapName: 'Anti-Ālaya Distortion',
        whyTempting: 'Pure distractor.',
        refutation: 'Jayasena was a learned Yogācāra master.',
      },
      2: {
        trapName: 'Dharmapāla Inversion',
        whyTempting: 'Swaps Dharmapāla and Nanda/Jayasena.',
        refutation: 'Dharmapāla specifically championed *both* innate (*benyou*) and newly perfumed (*xinxun*) seeds.',
      },
      3: {
        trapName: 'Historical Fabrication',
        whyTempting: 'Pure distractor.',
        refutation: 'Jayasena was an Indian master near Nālandā whom Xuanzang studied with for two years.',
      },
    },
  },
  {
    id: 'yc-q246',
    number: 246,
    tier: 'Intermediate',
    subfield: 'vasubandhu-vijnaptimatra',
    topic: 'Why Yogācāra Is Called Vijñaptimātra Instead of "Subjective Idealism"',
    sourceAnchor: 'Vasubandhu, Triṃśikā vv. 17–29; Viṃśatikā vv. 1, 18',
    stem: 'Which combination of three doctrinal features best explains why translating *vijñaptimātra* simplistically as "Western subjective idealism" misleads students?',
    options: [
      '1. Rejection of any permanent mental *Ātman*/Cartesian ego-substance (*Triṃśikā* v. 4); 2. Explicit affirmation of plural intersubjective mind-streams (*Viṃśatikā* v. 18, no solipsism); 3. Ultimate collapse of *both* grasped object (*grāhya*) and grasping subject (*grāhaka*) in non-dual awakening (*Triṃśikā* vv. 27–29)',
      '1. Affirmation of eternal physical atoms; 2. Affirmation of *Īśvara*; 3. Rejection of meditation',
      '1. Denial that consciousness occurs; 2. Denial of karma; 3. Denial of *nirvāṇa*',
      '1. Worship of Berkeley; 2. Worship of Plato; 3. Worship of Brahmā',
    ],
    correctIndex: 0,
    correctExplanation:
      'Every classic hallmark of Western subjective idealism (permanent soul-subject, solipsistic enclosure, or static mind-substance) is explicitly dismantled by Vasubandhu: no *Ātman* (v. 4), plural *santānas* via *parasparādhipatitva* (*Viṃśatikā* v. 18), and self-subversion of the grasping subject in *Triṃśikā* vv. 27–29.',
    teachingTakeaway:
      'Three quick bullet points to shatter the "Buddhist Berkeley" cliché in any seminar: **No Ego-Substance, No Solipsism, No Final Subject-Object Duality.**',
    distractorAnalysis: {
      1: {
        trapName: 'Triple Error',
        whyTempting: 'Pure distractor.',
        refutation: 'Reverses all three Yogācāra positions.',
      },
      2: {
        trapName: 'Nihilism Mashup',
        whyTempting: 'Pure distractor.',
        refutation: 'Yogācāra affirms consciousness phenomenally, karma, and *nirvāṇa*.',
      },
      3: {
        trapName: 'Anachronistic Nonsense',
        whyTempting: 'Pure distractor.',
        refutation: 'Absurd distractor.',
      },
    },
  },
  {
    id: 'yc-q247',
    number: 247,
    tier: 'Advanced',
    subfield: 'trisvabhava-three-natures',
    topic: 'Six Meanings of Non-Identity in Triṃśikā v. 22 vs. Advaita Māyā',
    sourceAnchor: 'Vasubandhu, Triṃśikā v. 22; Śaṅkara’s Advaita Contrast',
    stem: 'How does Yogācāra’s *Trisvabhāva* (*Triṃśikā* v. 22) differ structurally from Advaita Vedānta’s *Brahman–Māyā* distinction, despite surface similarities like the rope-snake simile?',
    options: [
      'In Advaita, ultimate reality (*Brahman*) is a permanent, unitary, self-identical Conscious *Ātman* (*sat-cit-ānanda*) standing behind cosmic *māyā*; in Yogācāra, *pariniṣpanna* is *not* an eternal *Ātman* or cosmic creator, but the relational *absence* of *parikalpita* subject-object duality within momentary, plural *paratantra* consciousness-streams',
      'Advaita denies *Brahman* exists while Yogācāra affirms *Brahman* as the 9th consciousness',
      'Advaita teaches eight consciousnesses while Yogācāra teaches one *Ātman*',
      'There is zero philosophical difference between Advaita Vedānta and Yogācāra',
    ],
    correctIndex: 0,
    correctExplanation:
      'Historically, Advaita Vedāntins (Gauḍapāda, Śaṅkara) borrowed heavily from Buddhist *māyā* and *Cittamātra* dialectics—which is why Advaita critics even called Śaṅkara a *pracchanna-bauddha* ("crypto-Buddhist")! Yet the structural divide remains absolute: Advaita grounds *māyā* in one immutable, eternal *Ātman/Brahman* (*vastu-sat* One Self), whereas Yogācāra denies *Ātman*, maintains plural momentary *santānas*, and defines *pariniṣpanna* as *absence of duality* (*śūnyatā*), never a permanent *Ātman*.',
    teachingTakeaway:
      'Same rope-snake metaphor, opposite metaphysics: Advaita = **One Eternal Self** behind illusion; Yogācāra = **Plural Momentary Streams** empty of subject-object duality.',
    distractorAnalysis: {
      1: {
        trapName: 'Total Reversal',
        whyTempting: 'Pure distractor.',
        refutation: 'Advaita champions *Brahman*; Yogācāra rejects *Brahman* and *Ātman*.',
      },
      2: {
        trapName: 'School Inversion',
        whyTempting: 'Pure distractor.',
        refutation: 'Completely inverted.',
      },
      3: {
        trapName: 'Perennialist Flattening',
        whyTempting: 'Popular syncretism equates all non-dualisms.',
        refutation: 'Gauḍapāda himself (*Māṇḍūkyakārikā* 4.99) explicitly marks the difference: *"This was NOT spoken by the Buddha"* (*naitad buddhena bhāṣitam*)!',
      },
    },
  },
  {
    id: 'yc-q248',
    number: 248,
    tier: 'Expert',
    subfield: 'sakara-vs-nirakara',
    topic: 'Ratnākaraśānti’s Influence & Late Indian Buddhist Synthesis',
    sourceAnchor: 'Ratnākaraśānti, Sāratamā & Prajñāpāramitopadeśa (11th c.)',
    stem: 'Why is the 11th-century Vikramaśīla master Ratnākaraśānti (*Śānti-pā*) uniquely pivotal in the final phase of Indian Buddhist philosophy?',
    options: [
      'He synthesized *Alīkākāravāda* (*Nirākāra* Yogācāra) with *Prajñāpāramitā* and *Guhyasamāja/Hevajra* Tantric luminosity—arguing that *both* Madhyamaka and true Yogācāra converge on non-dual *prakāśa-mātra* (sheer self-luminous awareness free of false *ākāras*), directly sparking debates with Jñānaśrīmitra and later Tibetan *Shentong* vs. *Rangtong* thinkers',
      'He abolished *ālayavijñāna* and revived Vaibhāṣika realism in Tibet',
      'He translated Xuanzang’s *Cheng Weishi Lun* from Chinese back into Sanskrit',
      'He was Vasubandhu’s immediate teacher in 4th-century Gandhāra',
    ],
    correctIndex: 0,
    correctExplanation:
      'Ratnākaraśānti (one of Vikramaśīla’s great "Gatekeeper" scholars and *mahāsiddha* Śāntipa) articulated the sophisticated late Pāla defense of *Nirākāra / Alīkākāravāda* (*Prajñāpāramitopadeśa*, *Sāratamā*), bridging Yogācāra *Trisvabhāva*, *Prajñāpāramitā* non-duality, and Tantric *mahāsukha/prabhāsvara*—while clashing with his colleague Jñānaśrīmitra (*Satyākāravāda*) and inspiring Atiśa’s Tibetan contemporaries.',
    teachingTakeaway:
      'Late Pāla Vikramaśīla wasn’t declining—its *Jñānaśrīmitra (Satyākāra) vs. Ratnākaraśānti (Alīkākāra)* debates represent the zenith of Indian Yogācāra subtlety!',
    distractorAnalysis: {
      1: {
        trapName: 'Vaibhāṣika Fabrication',
        whyTempting: 'Pure distractor.',
        refutation: 'Ratnākaraśānti was a fervent *Alīkākāra* Yogācārin and Tantrika.',
      },
      2: {
        trapName: 'Reverse-Translation Myth',
        whyTempting: 'Pure distractor.',
        refutation: 'Completely ahistorical.',
      },
      3: {
        trapName: '700-Year Chronology Error',
        whyTempting: 'Pure distractor.',
        refutation: 'Ratnākaraśānti lived ~1000 CE, roughly 600 years *after* Vasubandhu.',
      },
    },
  },
  {
    id: 'yc-q249',
    number: 249,
    tier: 'Intermediate',
    subfield: 'asraya-paravrtti-wisdoms',
    topic: 'Why Eight Consciousnesses Transform Rather Than Disappear Into Nothing',
    sourceAnchor: 'Triṃśikā vv. 29–30; Mahāyānasūtrālaṅkāra Ch. 9; Cheng Weishi Lun Ch. 10',
    stem: 'What core philosophical principle distinguishes Yogācāra *āśraya-parāvṛtti* ("Transformation of the Basis") from *nirvāṇa* interpreted as sheer cessation of awareness?',
    options: [
      'Cognition’s dependent capacity (*citta/vijñāna*) is not intrinsically evil or unreal—only its dualistic *kleśāvaraṇa* and *jñeyāvaraṇa* distortions (*dauṣṭhulya*) are adventitious; removing those distortions reveals purified, non-dual *jñāna* (Four Wisdoms) sustaining boundless *Trikāya* compassion',
      'Because *parikalpita* itself is transformed into *Ādarśa-jñāna*',
      'Because *kliṣṭamanas* keeps clinging to ego even after Buddhahood',
      'Because *āśraya-parāvṛtti* turns consciousness into solid physical gold',
    ],
    correctIndex: 0,
    correctExplanation:
      'Because delusion lies in *parikalpita* superimposition and *dauṣṭhulya* inertia—not in cognition’s bare capacity to know—stripping away dualistic *grāhya–grāhaka* converts samsaric *vijñāna* into awakened *jñāna* (*zhuanshi chengzhi*), empowering active *apratisṭhita-nirvāṇa*.',
    teachingTakeaway:
      'Yogācāra’s soteriological optimism: **The raw energy of your eight consciousnesses is already the fuel of the Four Buddha-Wisdoms—once cleansed of dualistic grasping.**',
    distractorAnalysis: {
      1: {
        trapName: 'Parikalpita Error',
        whyTempting: 'Pure distractor.',
        refutation: '*Parikalpita* is utterly non-existent and abandoned; *paratantra* (the basis) is what transforms.',
      },
      2: {
        trapName: 'Ego-Retention Error',
        whyTempting: 'Pure distractor.',
        refutation: '*Kliṣṭamanas*’s ego-clinging is transformed into *Samatā-jñāna*.',
      },
      3: {
        trapName: 'Materialist Literalism',
        whyTempting: 'Misreads the gold-ore simile in MSg 2.29.',
        refutation: 'Gold symbolizes purified *jñāna*/*dharmatā*, not metallic bullion.',
      },
    },
  },
  {
    id: 'yc-q250',
    number: 250,
    tier: 'Expert',
    subfield: 'samdhinirmocana-three-turnings',
    topic: 'Grand Architectural Synthesis of Suite 11',
    sourceAnchor: 'Saṃdhinirmocana; MAV; MSg; Viṃśatikā; Triṃśikā; CWSL; TSN',
    stem: 'Synthesizing the entire classical Yogācāra system from *Saṃdhinirmocana* to *Cheng Weishi Lun* and late Indian *Sākāra/Nirākāra* debates, which integrated trajectory accurately links all seven pillars of Suite 11?',
    options: [
      'A *nītārtha* hermeneutic (*Saṃdhinirmocana* Three Turnings) → systematized by Maitreya–Asaṅga (*abhūta-parikalpa* & *Mahāyānasaṃgraha*) → argued deductively by Vasubandhu against atoms via *karmic consensus* (*Viṃśatikā*) and threefold *vijñāna-pariṇāma* (*Triṃśikā*) → modeled psychology across Eight Consciousnesses & *bīja*/*vāsanā* → structured ontologically as *Trisvabhāva* non-duality → consummated soteriologically as *Āśraya-parāvṛtti* & Four Wisdoms → and fiercely debated internally over cognitive *ākāras* (Dharmapāla–Xuanzang vs. Sthiramati–Paramārtha & Satyākāra vs. Alīkākāra)',
      'A defense of eternal physical *paramāṇus* → proving *Ātman* exists inside *bhavaṅga* → rejecting all meditation → culminating in *parikalpita* absolutism',
      'A purely Chinese invention by Xuanzang with zero Indian Sanskrit precursors',
      'A sub-sect of Sarvāstivāda teaching only the first turning at Vārāṇasī',
    ],
    correctIndex: 0,
    correctExplanation:
      'Every piece of Suite 11 interlocks into a single coherent architecture: hermeneutics (*Saṃdhinirmocana*) → encyclopedic yoga & Abhidharma (*Maitreya–Asaṅga*) → anti-atomist & cognitive-transformation proofs (*Vasubandhu*) → mental-stream mechanics (*Eight Consciousnesses*) → non-dual ontology (*Trisvabhāva*) → awakened transformation (*Four Wisdoms*) → and internal scholastic sharpening (*Sākāra vs. Nirākāra*).',
    teachingTakeaway:
      'Hold this seven-pillar arch in memory as a master map of Yogācāra—capable of locating any text, argument, or schism in its exact philosophical slot.',
    distractorAnalysis: {
      1: {
        trapName: 'Total Doctrinal Inversion',
        whyTempting: 'Pure distractor.',
        refutation: 'Contradicts every single pillar of Yogācāra philosophy.',
      },
      2: {
        trapName: 'Sinocentric Origin Myth',
        whyTempting: 'Chinese Faxiang is monumental.',
        refutation: 'Yogācāra flourished for centuries in Gandhāra, Ayodhyā, Valabhī, Nālandā, and Vikramaśīla before entering China and Tibet.',
      },
      3: {
        trapName: 'Hīnayāna Reduction',
        whyTempting: 'Pure distractor.',
        refutation: 'Yogācāra is a foundational Mahāyāna tradition explicitly formulating the Third Turning.',
      },
    },
  },
];
