import type { ExamQuestion } from '../../../types/philosophy.ts';

export const questionsPart1: ExamQuestion[] = [
  {
    id: 'yc-q051',
    number: 51,
    tier: 'Basic',
    subfield: 'samdhinirmocana-three-turnings',
    topic: 'Three Turnings of the Dharma Wheel',
    sourceAnchor: 'Saṃdhinirmocana Sūtra Ch. 7 (Paramārthasamudgata)',
    stem: 'In Chapter 7 of the *Saṃdhinirmocana Sūtra*, why is the Second Turning (*Prajñāpāramitā*) classified as *neyārtha* (provisional/interpretable) rather than *nītārtha* (definitive)?',
    options: [
      'Because it denies the historical existence of Śākyamuni Buddha and rejects monastic ethical precepts',
      'Because its unqualified declaration that all dharmas lack own-being is open to dispute (*sāvakāśa*) and risks nihilistic denial of dependent causation unless unpacked via the Three Natures',
      'Because it was delivered solely to Hindu brahmins at Vārāṇasī rather than to Mahāyāna bodhisattvas',
      'Because it teaches that external physical atoms possess permanent *svabhāva* across past, present, and future',
    ],
    correctIndex: 1,
    correctExplanation:
      'In *Saṃdhinirmocana* Ch. 7, the Second Turning teaches *niḥsvabhāvatā* without distinguishing *parikalpita*, *paratantra*, and *pariniṣpanna*. Taken literally without that qualification, it appears to negate *paratantra* causality and invite nihilism—hence it is *sa-uttara*, *sāvakāśa*, and *neyārtha*.',
    teachingTakeaway:
      'Yogācāra does not reject *Prajñāpāramitā* emptiness; it claims the Third Turning makes the Second Turning’s hidden intent (*abhisandhi*) explicit and dispute-proof (*niravakāśa*).',
    distractorAnalysis: {
      0: {
        trapName: 'Antinomian Misreading of Śūnyatā',
        whyTempting: 'Critics sometimes accuse *Prajñāpāramitā* of antinomianism.',
        refutation: '*Prajñāpāramitā* vigorously upholds *śīla* and the bodhisattva path; the hermeneutical critique in *Saṃdhinirmocana* concerns ontological ambiguity, not rejecting ethics.',
      },
      2: {
        trapName: 'First vs. Second Turning Swap',
        whyTempting: 'Vārāṇasī (Deer Park) is explicitly named in Ch. 7.',
        refutation: 'Vārāṇasī is the setting of the *First* Turning (Four Noble Truths for Śrāvakas), whereas the Second Turning was taught to Mahāyāna adherents (traditionally on Vulture Peak).',
      },
      3: {
        trapName: 'Sarvāstivāda Confabulation',
        whyTempting: 'Tri-temporal *svabhāva* realism is associated with early Abhidharma debates.',
        refutation: 'Tri-temporal *svabhāva* belongs to Sarvāstivāda–Vaibhāṣika realism, the exact opposite of *Prajñāpāramitā*’s universal *niḥsvabhāvatā*.',
      },
    },
  },
  {
    id: 'yc-q052',
    number: 52,
    tier: 'Intermediate',
    subfield: 'samdhinirmocana-three-turnings',
    topic: 'Trividha-niḥsvabhāvatā',
    sourceAnchor: 'Saṃdhinirmocana Sūtra Ch. 7; Triṃśikā vv. 23–25',
    stem: 'How does the *Saṃdhinirmocana Sūtra* align the Three Absences of Own-Being (*trividha-niḥsvabhāvatā*) with the Three Natures (*trisvabhāva*)?',
    options: [
      'Characterlessness (*lakṣaṇa*) → *parikalpita*; non-self-origination (*utpatti*) → *paratantra*; ultimate essence-lessness (*paramārtha*) → *pariniṣpanna*',
      'Non-self-origination (*utpatti*) → *parikalpita*; characterlessness (*lakṣaṇa*) → *pariniṣpanna*; ultimate essence-lessness (*paramārtha*) → *paratantra*',
      'All three absences apply exclusively to *parikalpita*, leaving *paratantra* and *pariniṣpanna* endowed with *svabhāva*',
      'Ultimate essence-lessness (*paramārtha*) → *parikalpita*; characterlessness (*lakṣaṇa*) → *paratantra*; non-self-origination (*utpatti*) → *pariniṣpanna*',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Ch. 7 (echoed verbatim in *Triṃśikā* vv. 23–25): *parikalpita* lacks own-being by character (*lakṣaṇa-niḥsvabhāvatā*) because imagined essences are mere names; *paratantra* lacks own-being by origination (*utpatti-niḥsvabhāvatā*) because it arises from other conditions; *pariniṣpanna* is *paramārtha-niḥsvabhāvatā* because ultimate suchness is pure selflessness.',
    teachingTakeaway:
      'Memorize the 1-to-1 triad: *Lakṣaṇa* (imagined) → *Utpatti* (dependent) → *Paramārtha* (consummate).',
    distractorAnalysis: {
      1: {
        trapName: 'Scrambled Triad Mapping',
        whyTempting: 'Uses the exact three Sanskrit technical terms in wrong order.',
        refutation: '*Parikalpita* does not arise from causes at all (so it cannot have *utpatti-niḥsvabhāvatā*), and *pariniṣpanna* is unconditioned ultimate truth (*paramārtha*), not *lakṣaṇa*.',
      },
      2: {
        trapName: 'Svabhāva Re-ontologizing Fallacy',
        whyTempting: 'Mādhyamikas sometimes charge Yogācāra with giving *svabhāva* to *paratantra*.',
        refutation: 'The *Saṃdhinirmocana* explicitly assigns a dedicated *niḥsvabhāvatā* to *each* of the three natures—none possesses independent *svabhāva*.',
      },
      3: {
        trapName: 'Inverted Ultimate/Imagined Pairing',
        whyTempting: 'Places *paramārtha* first to sound profound.',
        refutation: '*Parikalpita* is the lowest conventional error (sky-flower), never *paramārtha*.',
      },
    },
  },
  {
    id: 'yc-q053',
    number: 53,
    tier: 'Intermediate',
    subfield: 'samdhinirmocana-three-turnings',
    topic: 'Ādāna-vijñāna and the Ātman Risk',
    sourceAnchor: 'Saṃdhinirmocana Sūtra Ch. 5 (Viśālamati)',
    stem: 'In Chapter 5 of the *Saṃdhinirmocana Sūtra*, why did the Buddha refrain from explicitly teaching *ādāna-vijñāna* (appropriating consciousness) to Śrāvaka "fools" (*bālāḥ*)?',
    options: [
      'Because *ādāna-vijñāna* exists only in Bodhisattvas who have entered the first *bhūmi*',
      'Because immature listeners would mistake that deep, subtle, seed-bearing flood for an eternal *Ātman*',
      'Because *ādāna-vijñāna* is actually identical to the Hindu *Brahman* and had to be disguised',
      'Because *ādāna-vijñāna* ceases at birth and has no connection to sense-organs or rebirth',
    ],
    correctIndex: 1,
    correctExplanation:
      'The famous Ch. 5 stanza states: *ādāna-vijñāna gabhīra-sūkṣmo ogho yathā vartati sarva-bījo / bālāna eṣo mayi na prakāśi mā haiva ātmā parikalpayeyuḥ* ("lest fools imagine it to be an Ātman").',
    teachingTakeaway:
      'Early silence about *ālayavijñāna* in the Pāli Nikāyas is explained by Yogācāra as pedagogical protection against *ātma-dṛṣṭi*.',
    distractorAnalysis: {
      0: {
        trapName: 'Elitist Ontology Confusion',
        whyTempting: 'Students confuse Bodhisattva *jñāna* attainments with *ālaya* itself.',
        refutation: '*Ādāna*/*ālaya* operates in *all* sentient beings in *saṃsāra*; it is actually abandoned/transformed at Buddhahood, not newly acquired on the 1st *bhūmi*.',
      },
      2: {
        trapName: 'Crypto-Vedānta Charge',
        whyTempting: 'External critics frequently claim Yogācāra smuggles in Upaniṣadic *Brahman*.',
        refutation: 'The stanza compares *ādāna-vijñāna* to a flowing *flood* (*ogha*) carrying karmic seeds—diametrically opposed to static, unconditioned *Brahman*.',
      },
      3: {
        trapName: 'Somatic Function Inversion',
        whyTempting: 'Confuses *ādāna* with intermittent sensory *pravṛtti-vijñānas*.',
        refutation: '*Ādāna* specifically appropriates (*upādāna*) the physical sense-faculties (*rūpīndriya*) at conception and sustains life until death.',
      },
    },
  },
  {
    id: 'yc-q054',
    number: 54,
    tier: 'Advanced',
    subfield: 'samdhinirmocana-three-turnings',
    topic: 'Meditative Origin of Vijñaptimātra',
    sourceAnchor: 'Saṃdhinirmocana Sūtra Ch. 8 (Maitreya)',
    stem: 'When Maitreya asks in *Saṃdhinirmocana* Ch. 8 whether the visualized object (*pratibimba*) seen in *śamatha–vipaśyanā* meditation differs from the mind (*citta*), what is the Buddha’s decisive answer?',
    options: [
      'It is wholly distinct from the mind because it comes from an external subtle realm (*rūpadhātu*)',
      'It is not different (*ananya*) from the mind, because that meditative image is *vijñaptimātra* (cognition-only)',
      'It is neither mental nor physical, existing independently in *ākāśa* (space)',
      'It is created by *kliṣṭamanas* alone and proves *vipaśyanā* is impossible',
    ],
    correctIndex: 1,
    correctExplanation:
      'In Ch. 8, the Buddha answers that the *samādhi-pratibimba* is *not different* (*ananya*) from mind because it is *vijñaptimātra*—mind manifesting as its own cognitive object—and extends this insight from meditative visions to all perceptual appearances.',
    teachingTakeaway:
      '*Saṃdhinirmocana* Ch. 8 provides the earliest canonical bridge from *yogic concentration* to the *vijñaptimātra* doctrine.',
    distractorAnalysis: {
      0: {
        trapName: 'Realist Samādhi Misreading',
        whyTempting: 'Meditators often feel vivid visualizations exist objectively outside themselves.',
        refutation: 'The entire point of Ch. 8 is to break objectification of *samādhi* visions.',
      },
      2: {
        trapName: 'Vaibhāṣika Ākāśa Insertion',
        whyTempting: 'Uses Abhidharma unconditioned *ākāśa* vocabulary.',
        refutation: 'Meditative *pratibimbas* are conditioned mental appearances, not unconditioned *ākāśa*.',
      },
      3: {
        trapName: 'Kliṣṭamanas Misattribution',
        whyTempting: 'Assigns everything deceptive to *kliṣṭamanas*.',
        refutation: 'Ch. 8 does not attribute wholesome *śamatha–vipaśyanā* images to *kliṣṭamanas*; they arise in *manovijñāna* conditioned by meditative *manaskāra*.',
      },
    },
  },
  {
    id: 'yc-q055',
    number: 55,
    tier: 'Expert',
    subfield: 'samdhinirmocana-three-turnings',
    topic: 'Paramārtha-niḥsvabhāvatā Nuance',
    sourceAnchor: 'Saṃdhinirmocana Sūtra Ch. 7; Triṃśikā v. 25',
    stem: 'Which subtle distinction regarding *paramārtha-niḥsvabhāvatā* (ultimate absence of own-being) appears in *Saṃdhinirmocana* Ch. 7 and Vasubandhu’s *Triṃśikā* v. 25?',
    options: [
      '*Paratantra* is *paramārtha-niḥsvabhāva* because it is not the ultimate object, whereas *pariniṣpanna* IS *paramārtha* itself—which is *niḥsvabhāva* insofar as it is pure selflessness (*dharma-nairātmya*)',
      '*Pariniṣpanna* possesses eternal *svabhāva*, so *paramārtha-niḥsvabhāvatā* applies solely to *parikalpita*',
      '*Paramārtha-niḥsvabhāvatā* means ultimate reality does not exist at all, confirming pure nihilism',
      'It refers exclusively to the non-existence of sensory organs during deep dreamless sleep',
    ],
    correctIndex: 0,
    correctExplanation:
      'In *Saṃdhinirmocana* Ch. 7 (and *Triṃśikā* v. 25 / Sthiramati’s *Bhāṣya*), *paramārtha-niḥsvabhāvatā* has a crucial double register: *paratantra* lacks the ultimate nature as its own essence, while *pariniṣpanna* is *paramārtha* itself—understood as the very essence-lessness of dharmas (*dharmāṇāṃ paramārthaś ca sa yatas tathatāpi saḥ*).',
    teachingTakeaway:
      'Even ultimate *pariniṣpanna* is *niḥsvabhāva*—it is sheer non-essence (*tathatā*), not a bloated metaphysical thing.',
    distractorAnalysis: {
      1: {
        trapName: 'Pariniṣpanna Substance Trap',
        whyTempting: '*Triṃśikā* v. 25 calls *pariniṣpanna* "ever abiding thus" (*sarvakālaṃ tathābhāvāt*).',
        refutation: 'Its "ever-thusness" is precisely the invariant *absence* of imputed essences (*dharma-nairātmya*), not a positive *svabhāva* entity.',
      },
      2: {
        trapName: 'Nihilistic Translation Error',
        whyTempting: 'Translating *paramārtha-niḥsvabhāvatā* as "ultimate non-existence."',
        refutation: 'The compound means "the ultimate [which consists in] absence of own-being," directly opposing nihilism.',
      },
      3: {
        trapName: 'Sleep-State Conflation',
        whyTempting: 'Draws from *Triṃśikā* v. 16’s list of five states where *manovijñāna* ceases.',
        refutation: 'Deep sleep concerns *pravṛtti-vijñāna* interruption, unrelated to *paramārtha-niḥsvabhāvatā*.',
      },
    },
  },
  {
    id: 'yc-q056',
    number: 56,
    tier: 'Intermediate',
    subfield: 'samdhinirmocana-three-turnings',
    topic: 'Ekayāna in Saṃdhinirmocana Ch. 7',
    sourceAnchor: 'Saṃdhinirmocana Sūtra Ch. 7',
    stem: 'When *Paramārthasamudgata* asks why the Buddha teaches both Three Vehicles (*triyāna*) and One Vehicle (*ekayāna*), how does the *Saṃdhinirmocana Sūtra* reconcile them?',
    options: [
      'By declaring *ekayāna* completely false and condemning the *Lotus Sūtra* as non-Buddhist',
      'By explaining that *ekayāna* refers to the *single path of purity* (*ekam viśuddhi-mārgam*, realizing emptiness) shared by Śrāvakas, Pratyekabuddhas, and Bodhisattvas, even though their *gotra* capacities differ',
      'By claiming every Śrāvaka is secretly a Hindu god awaiting rebirth as a Bodhisattva',
      'By defining *ekayāna* as adherence solely to the Vinaya monastic code',
    ],
    correctIndex: 1,
    correctExplanation:
      'In Ch. 7, the Buddha explains he taught *ekayāna* ("one vehicle") because there is only one *path of purification* (*viśuddhi-mārga* / *dharmatā*) and one *tathatā*, not because Śrāvaka-gotra beings lacking Bodhisattva aspiration have identical capacities—an exegesis later crucial for Dharmapāla and Xuanzang’s *pañca-gotra* defense.',
    teachingTakeaway:
      '*Saṃdhinirmocana* Ch. 7 affirms *Ekayāna* in terms of *one truth of purity* while preserving *gotra* diversity in *capacity*.',
    distractorAnalysis: {
      0: {
        trapName: 'Anachronistic Polemic',
        whyTempting: 'Faxiang and *Lotus Sūtra* traditions later clashed bitterly over *Ekayāna*.',
        refutation: '*Saṃdhinirmocana* never rejects *ekayāna* as false; it interprets *ekayāna* via *abhisandhi* (shared *dharmatā* path).',
      },
      2: {
        trapName: 'Syncretic Fabrication',
        whyTempting: 'Pure distractor testing canonical accuracy.',
        refutation: 'Completely absent from *Saṃdhinirmocana*.',
      },
      3: {
        trapName: 'Vinaya Reductionism',
        whyTempting: 'Early *ekayāna* sometimes evokes early monastic unity.',
        refutation: 'Ch. 7 specifically identifies the single purity of *dharmatā* / *śūnyatā* as the referent of *ekayāna*.',
      },
    },
  },
  {
    id: 'yc-q057',
    number: 57,
    tier: 'Advanced',
    subfield: 'samdhinirmocana-three-turnings',
    topic: 'Prāsaṅgika Inversion of the Three Turnings',
    sourceAnchor: 'Candrakīrti, Madhyamakāvatāra 6.94–97; Saṃdhinirmocana Ch. 7',
    stem: 'How do Prāsaṅgika Mādhyamikas (such as Candrakīrti and Tsongkhapa) respond to *Saṃdhinirmocana*’s claim that the Third Turning is *nītārtha* and the Second Turning is *neyārtha*?',
    options: [
      'They accept the *Saṃdhinirmocana* ranking unconditionally and abandon Nāgārjuna’s *Mūlamadhyamakakārikā*',
      'They invert the ranking, arguing that *Saṃdhinirmocana*’s distinction between non-existent *parikalpita* and existent *paratantra* is *neyārtha* (pedagogical accommodation for students afraid of universal emptiness), while *Prajñāpāramitā* is *nītārtha*',
      'They reject the *Saṃdhinirmocana Sūtra* as a 19th-century forgery',
      'They claim the First Turning at Vārāṇasī is actually the only *nītārtha* teaching in the entire Tripiṭaka',
    ],
    correctIndex: 1,
    correctExplanation:
      'Following the *Akṣayamatinirdeśa Sūtra* criterion (teachings explaining *ultimate emptiness* directly are *nītārtha*; those teaching conventional distinctions like *ālaya* or *paratantra* existence are *neyārtha*), Candrakīrti (*Madhyamakāvatāra* 6.94–97) argues *Saṃdhinirmocana* gently accommodates minds unready for radical *Prajñāpāramitā* emptiness.',
    teachingTakeaway:
      'The *nītārtha*/*neyārtha* dispute between Yogācāra and Prāsaṅgika shows how two Mahāyāna schools use *incompatible hermeneutical rules* on the exact same canon.',
    distractorAnalysis: {
      0: {
        trapName: 'Doctrinal Capitulation Error',
        whyTempting: 'Svatantrika thinkers like Śāntarakṣita did synthesize Yogācāra conventionally.',
        refutation: 'Candrakīrti’s Prāsaṅgika vigorously rejects Yogācāra *paratantra* ontology and *nītārtha* ranking.',
      },
      2: {
        trapName: 'False Authenticity Claim',
        whyTempting: 'Later sectarian battles sometimes questioned sūtra provenance.',
        refutation: 'Candrakīrti accepts *Saṃdhinirmocana* and *Laṅkāvatāra* as authentic *Buddhavacana*, interpreting them as *neyārtha* upāya rather than rejecting them.',
      },
      3: {
        trapName: 'Śrāvakayāna Reversal',
        whyTempting: 'Early Theravāda treats Nikāyas as supreme.',
        refutation: 'Mahāyāna Prāsaṅgika never ranks First Turning *ābhidharmika* realism as ultimate *nītārtha* over *Prajñāpāramitā*.',
      },
    },
  },
  {
    id: 'yc-q058',
    number: 58,
    tier: 'Advanced',
    subfield: 'samdhinirmocana-three-turnings',
    topic: 'Paramārtha’s vs. Xuanzang’s Translations of Saṃdhinirmocana',
    sourceAnchor: 'Saṃdhinirmocana Sūtra (T675, T676, T679)',
    stem: 'Which historical sequence accurately describes the transmission and translation of the *Saṃdhinirmocana Sūtra* into East Asia?',
    options: [
      'It survived exclusively in Pāli and was never translated into Chinese or Tibetan',
      'After partial translations by Guṇabhadra (T678) and Paramārtha (T679) and an early complete version by Bodhiruci (T675), Xuanzang produced the authoritative 5-fascicle Chinese translation *Jie shenmi jing* (T676) in 647 CE',
      'Vasubandhu personally carried the Sanskrit manuscript to Chang’an in 420 CE',
      'It was originally composed in Classical Chinese by Kuiji and back-translated into Tibetan',
    ],
    correctIndex: 1,
    correctExplanation:
      'The *Saṃdhinirmocana* entered China in stages: partial renderings by Guṇabhadra (5th c., T678) and Paramārtha (6th c., T679), Bodhiruci’s complete *Shenmi jietuo jing* (514 CE, T675), and Xuanzang’s definitive *Jie shenmi jing* (647 CE, T676), alongside complete Tibetan translations in the Kangyur.',
    teachingTakeaway:
      'Knowing Xuanzang’s 647 CE *Jie shenmi jing* (T676) and Bodhiruci’s T675 anchors East Asian Yogācāra philology.',
    distractorAnalysis: {
      0: {
        trapName: 'Pāli Canon Misplacement',
        whyTempting: 'Early suttas are in Pāli.',
        refutation: '*Saṃdhinirmocana* is a Sanskrit Mahāyāna sūtra absent from the Pāli canon; fragments survive quoted in Sanskrit śāstras while full texts survive in Chinese and Tibetan.',
      },
      2: {
        trapName: 'Biographical Anachronism',
        whyTempting: 'Vasubandhu is famous across Chinese Buddhism.',
        refutation: 'Vasubandhu lived in India/Gandhāra and never traveled to China.',
      },
      3: {
        trapName: 'Apocryphal Origin Fallacy',
        whyTempting: 'Some texts like *Awakening of Faith* have disputed Chinese origins.',
        refutation: 'Large portions of *Saṃdhinirmocana* are quoted verbatim in Asaṅga’s *Yogācārabhūmi* (*Viniścayasaṃgrahaṇī*) and Tibetan Kangyur, proving unmistakable Indian provenance.',
      },
    },
  },
  {
    id: 'yc-q059',
    number: 59,
    tier: 'Basic',
    subfield: 'maitreya-asanga-corpus',
    topic: 'Madhyāntavibhāga 1.1',
    sourceAnchor: 'Maitreya–Asaṅga, Madhyāntavibhāga 1.1',
    stem: 'What does the celebrated opening verse of the *Madhyāntavibhāga* (*abhūta-parikalpo ’sti dvayaṃ tatra na vidyate / śūnyatā vidyate tv atra tasyām api sa vidyate*) literally assert?',
    options: [
      'Unreal imagination (*abhūta-parikalpa*) exists; duality (*dvaya*) is not found there; emptiness exists there, and unreal imagination also exists within that emptiness',
      'Unreal imagination does not exist at all; only external atoms and an eternal *Ātman* exist',
      'Subject-object duality exists ultimately inside *ālayavijñāna* and persists even after Buddhahood',
      'Emptiness destroys both *parikalpita* and *paratantra* until absolute nothingness remains',
    ],
    correctIndex: 0,
    correctExplanation:
      '*Madhyāntavibhāga* 1.1 encapsulates Yogācāra’s Middle Way: *abhūta-parikalpa* (the dependent process constructing unreal duality) *exists* conditionally; *dvaya* (grasped object / grasping subject) does *not* exist in it; *śūnyatā* (the absence of that duality) *exists* in it; and *abhūta-parikalpa* exists within *śūnyatā*.',
    teachingTakeaway:
      'MAV 1.1 is arguably the most densely compressed ontological verse in the entire Maitreya–Asaṅga corpus.',
    distractorAnalysis: {
      1: {
        trapName: 'Grammatical Compound Inversion',
        whyTempting: 'Misreading *abhūta-parikalpa* as "non-existent imagination."',
        refutation: 'The verb *asti* ("exists") governs *abhūta-parikalpo*, affirming the conditional occurrence of the misconstruing process.',
      },
      2: {
        trapName: 'Dualistic Realism Reversal',
        whyTempting: 'Sees *asti* and assumes duality itself is affirmed.',
        refutation: 'The very next clause states *dvayaṃ tatra na vidyate* ("duality is NOT found there").',
      },
      3: {
        trapName: 'Nihilistic Śūnyatā Error',
        whyTempting: 'Assumes emptiness simply erases *abhūta-parikalpa*.',
        refutation: 'The final quarter-verse (*tasyām api sa vidyate*) explicitly places *abhūta-parikalpa* within emptiness.',
      },
    },
  },
  {
    id: 'yc-q060',
    number: 60,
    tier: 'Intermediate',
    subfield: 'maitreya-asanga-corpus',
    topic: 'Bodhisattvabhūmi Locative Rule of Emptiness',
    sourceAnchor: 'Yogācārabhūmi, Bodhisattvabhūmi Ch. 4 (Tattvārtha-paṭala)',
    stem: 'In the *Tattvārtha-paṭala* of the *Bodhisattvabhūmi*, how does Asaṅga distinguish authentic emptiness (*sugrhīta-śūnyatā*) from nihilistically misapprehended emptiness (*durgrhīta-śūnyatā*)?',
    options: [
      'Authentic emptiness denies dependent phenomena (*vastu*) completely while affirming an eternal creator (*Īśvara*)',
      'Authentic emptiness recognizes that what something is empty *of* (imputed concepts/duality) does not exist (*asad*), while the dependent basis *in which* it is empty (*vastu-mātra*) does exist (*sad*)',
      'Authentic emptiness asserts that *rūpa* (physical matter) has *svabhāva* while consciousness is illusory',
      'Authentic emptiness requires abandoning meditation and practicing only philosophical logic',
    ],
    correctIndex: 1,
    correctExplanation:
      'Asaṅga’s classic criterion states: *yena śūnyaṃ tad asad, yatra śūnyaṃ tad sad*—"that *of which* it is empty (conceptual imputations) does not exist; that *in which* it is empty (the bare ineffable dependent *vastu*) does exist." Total denial of *vastu* is condemned as *durgrhīta-śūnyatā*.',
    teachingTakeaway:
      'Think of a cup empty of coffee: for "empty of coffee" to mean anything, *the cup* must be there.',
    distractorAnalysis: {
      0: {
        trapName: 'Theistic Interpolation',
        whyTempting: 'Confuses dependent *vastu* with a creator ground.',
        refutation: 'Yogācāra vehemently rejects *Īśvara* (see *Yogācārabhūmi* refutation of *parakāra*/creator doctrines).',
      },
      2: {
        trapName: 'Materialist Inversion',
        whyTempting: 'Uses the word *vastu* ("thing/entity") as if it meant physical matter.',
        refutation: 'In *Tattvārtha-paṭala*, *vastu* denotes the ineffable dependent reality (*nirabhilāpya-svabhāva*), never external *rūpa-svabhāva*.',
      },
      3: {
        trapName: 'Anti-Yogic Bias',
        whyTempting: 'Treats scholastic argumentation as primary.',
        refutation: 'The *Yogācārabhūmi* is literally an encyclopedia of meditative *yoga* stages (*bhūmis*).',
      },
    },
  },
  {
    id: 'yc-q061',
    number: 61,
    tier: 'Intermediate',
    subfield: 'maitreya-asanga-corpus',
    topic: 'Mahāyānasaṃgraha Architectonic',
    sourceAnchor: 'Asaṅga, Mahāyānasaṃgraha (She dasheng lun)',
    stem: 'Which sequence accurately reflects the foundational doctrinal progression across the opening three chapters of Asaṅga’s *Mahāyānasaṃgraha*?',
    options: [
      '1. *Trikāya* (Buddhology) → 2. *Vinaya* vows → 3. *Ālayavijñāna*',
      '1. *Jñeyāśraya* (Support of knowables = *ālayavijñāna*) → 2. *Jñeyalakṣaṇa* (Characteristics of knowables = *trisvabhāva*) → 3. *Jñeyalakṣaṇapraveśa* (Entry into those characteristics = *vijñaptimātratā*)',
      '1. Refutation of *Nāgārjuna* → 2. Defense of *Sarvāstivāda* atoms → 3. *Pure Land* recitation',
      '1. *Abhidharma* 75 dharmas → 2. *Prāpti* proof → 3. *Pudgalavāda* defense',
    ],
    correctIndex: 1,
    correctExplanation:
      'Asaṅga’s *Mahāyānasaṃgraha* builds systematically on ten Mahāyāna topics, opening with (Ch. 1) *ālayavijñāna* as the basis of knowables, (Ch. 2) *trisvabhāva* as their nature, and (Ch. 3) *vijñaptimātratā* as the contemplative entry into them, before covering *pāramitās*, *bhūmis*, *śīla-samādhi-prajñā*, *apratisṭhita-nirvāṇa*, and *trikāya*.',
    teachingTakeaway:
      '*Mahāyānasaṃgraha* connects psychology (*ālaya*), ontology (*trisvabhāva*), and phenomenology (*vijñaptimātra*) before moving to bodhisattva practice.',
    distractorAnalysis: {
      0: {
        trapName: 'Reversed Sequence Trap',
        whyTempting: '*Trikāya* is famously taught in *Mahāyānasaṃgraha*.',
        refutation: '*Trikāya* is the culmination (Chapter 10, *phala-viśeṣa*), not the opening chapter.',
      },
      2: {
        trapName: 'Anachronistic Polemic',
        whyTempting: 'Mixes later East Asian schools into Asaṅga.',
        refutation: 'Asaṅga never defends *Sarvāstivāda* atoms or teaches Chinese Pure Land *nianfo*.',
      },
      3: {
        trapName: 'Vaibhāṣika / Pudgalavāda Mix-up',
        whyTempting: 'Mentions *Abhidharma* terms.',
        refutation: 'Yogācāra explicitly rejects Vaibhāṣika *prāpti* and Pudgalavāda *pudgala* in Ch. 1.',
      },
    },
  },
  {
    id: 'yc-q062',
    number: 62,
    tier: 'Advanced',
    subfield: 'maitreya-asanga-corpus',
    topic: 'Abhidharmasamuccaya & Śatadharma',
    sourceAnchor: 'Asaṅga, Abhidharmasamuccaya; Śatadharmaprakāśamukha',
    stem: 'How does the *Abhidharmasamuccaya* / Yogācāra *Śatadharma* (100-dharma) taxonomy modify Sarvāstivāda’s classical 75-dharma system?',
    options: [
      'It reduces *citta* to zero and adds 50 material elements (*bhūtas*)',
      'It expands *citta* from 1 to 8 consciousnesses (incorporating *kliṣṭamanas* and *ālayavijñāna*), expands *caittas* from 46 to 51, *viprayuktas* to 24, and *asaṃskṛtas* to 6 (culminating in *tathatā*), while reinterpreting all *viprayuktas* as nominal (*prajñapti*)',
      'It retains 75 *dravyas* unchanged and simply adds *nirvāṇa* as a 76th dharma',
      'It eliminates all mental factors (*caittas*) on the grounds that mind has no parts',
    ],
    correctIndex: 1,
    correctExplanation:
      'Yogācāra’s 100-dharma catalog comprises 8 *cittas*, 51 *caittas*, 11 *rūpas*, 24 *cittaviprayukta-saṃskāras*, and 6 *asaṃskṛtas* (including *tathatā*). Unlike Vaibhāṣika realism, Yogācāra treats *viprayuktas* (like *prāpti*) and *dharmāyatana-rūpa* as nominal designations rooted in *vijñāna-pariṇāma*.',
    teachingTakeaway:
      '8 + 51 + 11 + 24 + 6 = 100 Dharmas: Yogācāra preserves Abhidharma analytical discipline while stripping it of *dravya*-realism.',
    distractorAnalysis: {
      0: {
        trapName: 'Materialist Inversion',
        whyTempting: 'Inverted counts.',
        refutation: 'Yogācāra reduces independent physical matter, never expanding *mahābhūtas* to 50.',
      },
      2: {
        trapName: 'Sarvāstivāda Freeze',
        whyTempting: 'Assumes Mahāyāna left Abhidharma untouched.',
        refutation: 'Asaṅga actively reorganized Abhidharma in *Abhidharmasamuccaya* to accommodate *ālayavijñāna* and *tathatā*.',
      },
      3: {
        trapName: 'Caitta-Denial Error',
        whyTempting: 'Confuses Sautrāntika/Harivarman critiques of *caittas* with Asaṅga.',
        refutation: 'Asaṅga’s *Abhidharmasamuccaya* actually *expands* the *caitta* inventory to 51 (or 55 in some recensions).',
      },
    },
  },
  {
    id: 'yc-q063',
    number: 63,
    tier: 'Expert',
    subfield: 'maitreya-asanga-corpus',
    topic: 'Chinese vs. Tibetan "Five Treatises of Maitreya"',
    sourceAnchor: 'Xuanzang/Kuiji Catalog vs. Tibetan Tanjur (*Byams chos sde lnga*)',
    stem: 'Which critical canonical divergence exists between the Chinese and Tibetan lists of the "Five Treatises of Maitreya" (*Maitreya-pañcadharma*)?',
    options: [
      'Both canons list the exact same five texts down to chapter numbers',
      'Both include *Mahāyānasūtrālaṅkāra* and *Madhyāntavibhāga*, while Tibetan tradition adds *Dharmadharmatāvibhāga*, *Abhisamayālaṅkāra*, and *Ratnagotravibhāga*, whereas the Chinese Faxiang list substitutes *Yogācārabhūmiśāstra* (plus *Yogavibhaṅga* and *Vajracchedikā-śāstra*)',
      'Tibetan tradition excludes *Madhyāntavibhāga* as apocryphal while Chinese tradition relies solely on *Abhisamayālaṅkāra*',
      'Chinese tradition attributes all five texts to Candrakīrti rather than Maitreya',
    ],
    correctIndex: 1,
    correctExplanation:
      'Tibetan *Byams chos sde lnga* lists MSA, MAV, DDV, AA (*Abhisamayālaṅkāra*), and RGV (*Uttaratantra*); Xuanzang/Kuiji’s Chinese tradition attributes *Yogācārabhūmi*, *Mahāyānasūtrālaṅkāra*, *Madhyāntavibhāga*, *Yogavibhaṅga* (lost), and *Vajracchedikā-vyākhyā* to Maitreya (translating *Ratnagotravibhāga* earlier under Ratnamati as Sāramati’s work).',
    teachingTakeaway:
      'Comparing the two "Five Maitreya" canons explains why Tibetan Buddhism fuses Maitreya with *Prajñāpāramitā* (AA) and *Tathāgatagarbha* (RGV), while Faxiang centers *Yogācārabhūmi*.',
    distractorAnalysis: {
      0: {
        trapName: 'False Canonical Uniformity',
        whyTempting: 'Both traditions speak of "Five Treatises of Maitreya."',
        refutation: 'Only two texts (*MSA* and *MAV*) overlap unambiguously between the two lists.',
      },
      2: {
        trapName: 'Reversed Attribution Error',
        whyTempting: 'Swaps Tibetan and Chinese canons.',
        refutation: '*Abhisamayālaṅkāra* was never even translated into classical Chinese until modern times, whereas Tibetan scholasticism makes it central.',
      },
      3: {
        trapName: 'Madhyamaka Misattribution',
        whyTempting: 'Random author swap.',
        refutation: 'Candrakīrti is a 7th-century Prāsaṅgika Mādhyamika, never credited with the Maitreya corpus.',
      },
    },
  },
  {
    id: 'yc-q064',
    number: 64,
    tier: 'Intermediate',
    subfield: 'maitreya-asanga-corpus',
    topic: 'Madhyāntavibhāga 1.2 Middle Way Formula',
    sourceAnchor: 'Madhyāntavibhāga 1.2',
    stem: 'In *Madhyāntavibhāga* 1.2 (*na śūnyaṃ nāpi cāśūnyaṃ tasmāt sarvaṃ vidhīyate*), why does Maitreya–Asaṅga declare everything to be "neither empty nor non-empty"?',
    options: [
      'Because neither *nirvāṇa* nor *saṃsāra* can ever be known by a Buddha',
      'Because *śūnyatā* (which exists) makes everything *not* utterly empty/non-existent, while the absence of *dvaya* (and existence of *abhūta-parikalpa*) prevents things from being *non-empty* of duality—thus avoiding both nihilism and eternalism',
      'Because Maitreya rejects the Buddha’s teaching of *śūnyatā* in favor of Vaiśeṣika atomism',
      'Because the verse is a poetic riddle with no philosophical meaning',
    ],
    correctIndex: 1,
    correctExplanation:
      'Verse 1.2 unpacks 1.1: nothing is flatly "empty" (non-existent) because *śūnyatā* and *abhūta-parikalpa* exist; yet nothing is "non-empty" (substantially real with subject-object duality) because *dvaya* is utterly absent. Thus "neither empty nor non-empty" defines the Middle Way (*madhyamā pratipat*).',
    teachingTakeaway:
      'MAV 1.2 gives the exact philosophical grammar behind the *Heart Sūtra* and *Madhyamaka* anti-nihilism from a Yogācāra standpoint.',
    distractorAnalysis: {
      0: {
        trapName: 'Agnostic Skepticism Trap',
        whyTempting: '"Neither X nor not-X" can sound like Pyrrhonian suspension of judgment.',
        refutation: 'Vasubandhu’s *Bhāṣya* explicitly assigns *satta* (existence of *abhūta-parikalpa* and *śūnyatā*) and *asatta* (non-existence of *dvaya*), not agnosticism.',
      },
      2: {
        trapName: 'Realist Inversion',
        whyTempting: 'Focuses only on *nāpi śūnyam* ("not empty").',
        refutation: 'The verse immediately pairs it with *nāpi cāśūnyam* ("nor non-empty") and ends *saiṣā madhyamā pratipat*.',
      },
      3: {
        trapName: 'Rhetorical Dismissal',
        whyTempting: 'Paradoxical phrasing feels poetic.',
        refutation: 'Vasubandhu and Sthiramati provide rigorous word-by-word scholastic exegesis for every syllable.',
      },
    },
  },
  {
    id: 'yc-q065',
    number: 65,
    tier: 'Advanced',
    subfield: 'maitreya-asanga-corpus',
    topic: 'Gotra in Bodhisattvabhūmi',
    sourceAnchor: 'Bodhisattvabhūmi Ch. 1 (Gotra-paṭala)',
    stem: 'How does *Bodhisattvabhūmi* Ch. 1 (*Gotra-paṭala*) define the two aspects of the Bodhisattva spiritual lineage (*gotra*)?',
    options: [
      'Biological caste lineage (*varṇa*) inherited from Brahmin parents vs. Kṣatriya parents',
      '*Prakṛtistha-gotra* (naturally abiding seed-potency present beginninglessly in *ālayavijñāna*/sense-bases) and *samudānīta-gotra* (acquired/nourished potency developed through listening to the Dharma and cultivating wholesome roots)',
      'External heavenly election by Indra vs. monastic ordination by ten elders',
      'Physical atoms of the heart vs. physical atoms of the brain',
    ],
    correctIndex: 1,
    correctExplanation:
      '*Gotra-paṭala* distinguishes *prakṛtistha-gotra* (innate, beginningless capacity) from *samudānīta-gotra* (acquired/nourished through prior wholesome practice). Both are required to explain varied receptivity to the Mahāyāna path.',
    teachingTakeaway:
      'Innate potential (*prakṛtistha*) and deliberate cultivation (*samudānīta*) together foreshadow Dharmapāla’s synthesis of *innate* and *newly perfumed* seeds.',
    distractorAnalysis: {
      0: {
        trapName: 'Vedic Jāti/Varṇa Conflation',
        whyTempting: 'In non-Buddhist Sanskrit, *gotra* literally means clan/family lineage.',
        refutation: 'Buddhist texts intentionally repurpose *gotra* from biological caste to spiritual disposition.',
      },
      2: {
        trapName: 'Theistic Predestination',
        whyTempting: 'Innate *gotra* sounds superficially like divine grace.',
        refutation: 'Yogācāra explains *prakṛtistha-gotra* through beginningless karmic/dharmic *dhātu* capacity, never divine favor.',
      },
      3: {
        trapName: 'Physicalist Reduction',
        whyTempting: 'Mentions *ṣaḍāyatana-viśeṣa* ("distinctiveness of the six sense-bases") in *Bodhisattvabhūmi*.',
        refutation: 'Even before explicit *ālaya* terminology in *Gotra-paṭala*, *āyatana-viśeṣa* refers to psycho-karmic functional capacity, not material atoms.',
      },
    },
  },
  {
    id: 'yc-q066',
    number: 66,
    tier: 'Advanced',
    subfield: 'maitreya-asanga-corpus',
    topic: 'Dharmadharmatāvibhāga Structure',
    sourceAnchor: 'Dharmadharmatāvibhāga (Maitreya–Asaṅga)',
    stem: 'In Maitreya’s *Dharmadharmatāvibhāga*, what is the defining mark of *dharma* (phenomena) as opposed to *dharmatā* (true nature of phenomena)?',
    options: [
      '*Dharma* is permanent unchanging emptiness, whereas *dharmatā* is impermanent physical matter',
      '*Dharma* is marked by *abhūta-parikalpa* (dualistic appearance of non-existent subject/object), whereas *dharmatā* is *tathatā*—suchness undifferentiated by subject-object bifurcation',
      '*Dharma* refers strictly to monastic Vinaya rules, whereas *dharmatā* refers to the *Abhidharmakośa*',
      '*Dharma* and *dharmatā* are completely unrelated realms having no contact even in meditation',
    ],
    correctIndex: 1,
    correctExplanation:
      'In *Dharmadharmatāvibhāga*, *dharma* is characterized by the dualistic appearance (*dvayāvabhāsa*) produced by *abhūta-parikalpa*, whereas *dharmatā* is *tathatā* free of grasped-grasper bifurcation; realizing *dharmatā* occurs through *nirvikalpa-jñāna* effecting *āśraya-parāvṛtti*.',
    teachingTakeaway:
      '*Dharmadharmatāvibhāga* maps the entire path around flipping perception from *dharma* (dualistic illusion) to *dharmatā* (non-dual reality) without leaving experience.',
    distractorAnalysis: {
      0: {
        trapName: 'Dyad Inversion',
        whyTempting: 'Swaps the two Sanskrit terms.',
        refutation: 'The abstract suffix *-tā* in *dharmatā* always marks the ultimate essence/nature ("dharmahood") of *dharmas*.',
      },
      2: {
        trapName: 'Lexical Scope Error',
        whyTempting: '*Dharma* has multiple meanings in Buddhism.',
        refutation: 'In this treatise, *dharma* specifically denotes conditioned experiential phenomena (*saṃsāra* appearances).',
      },
      3: {
        trapName: 'Radical Dualism Trap',
        whyTempting: 'Treating "distinguishing" (*vibhāga*) as ontological separation.',
        refutation: 'The text explicitly proves *dharma* and *dharmatā* are neither identical nor separate (*na ekatvaṃ na pṛthaktvam*).',
      },
    },
  },
  {
    id: 'yc-q067',
    number: 67,
    tier: 'Expert',
    subfield: 'maitreya-asanga-corpus',
    topic: 'Yogācārabhūmi Viniścayasaṃgrahaṇī Eight Proofs',
    sourceAnchor: 'Yogācārabhūmi (Viniścayasaṃgrahaṇī)',
    stem: 'Which doctrinal milestone appears inside the *Viniścayasaṃgrahaṇī* section of the *Yogācārabhūmiśāstra*?',
    options: [
      'A complete refutation of *ālayavijñāna* in favor of Pudgalavāda',
      'The systematic "Eight Proofs" (*aṣṭa-vidha-yukti*) establishing *ālayavijñāna* (bodily appropriation, simultaneous sensory arisings, mutual seeding, *nirodhasamāpatti*, death-birth transitions, etc.) alongside near-complete quotation of the *Saṃdhinirmocana Sūtra*',
      'Vasubandhu’s verse refutation of *paramāṇus* in twenty stanzas',
      'Xuanzang’s 7th-century Chinese defense of the Four-Part consciousness theory',
    ],
    correctIndex: 1,
    correctExplanation:
      'The *Viniścayasaṃgrahaṇī* of the *Yogācārabhūmi* (largely studied by Lambert Schmithausen) presents the classic Eight Proofs (*aṣṭa-yukti*) demonstrating why *ālayavijñāna* is indispensable, and incorporates almost the entire *Saṃdhinirmocana Sūtra* verbatim.',
    teachingTakeaway:
      '*Viniścayasaṃgrahaṇī* is the crucial historical bridge proving *Yogācārabhūmi* absorbed *Saṃdhinirmocana* and formalized the *ālaya* proofs later condensed by Asaṅga in *Mahāyānasaṃgraha*.',
    distractorAnalysis: {
      0: {
        trapName: 'Opposite Thesis Trap',
        whyTempting: 'Assumes early *Yogācārabhūmi* lacked *ālaya*.',
        refutation: 'While older *Maulī Bhūmi* strata only hint at *bījas*, *Viniścayasaṃgrahaṇī* rigorously proves *ālayavijñāna* and refutes *pudgala*.',
      },
      2: {
        trapName: 'Textual Misattribution',
        whyTempting: 'Both are major Yogācāra proofs.',
        refutation: 'The twenty-verse anti-atomist proof is Vasubandhu’s *Viṃśatikā*, not *Yogācārabhūmi*.',
      },
      3: {
        trapName: 'Chronological Anachronism',
        whyTempting: 'Xuanzang translated *Yogācārabhūmi* into Chinese (T1579).',
        refutation: 'Xuanzang’s Four-Part synthesis belongs to *Cheng Weishi Lun* (7th c.), centuries after the Indian *Yogācārabhūmi*.',
      },
    },
  },
  {
    id: 'yc-q068',
    number: 68,
    tier: 'Intermediate',
    subfield: 'maitreya-asanga-corpus',
    topic: 'Scholarly Debate on Maitreyanātha',
    sourceAnchor: 'Paramārtha’s Life of Vasubandhu; Modern Historiography (Ui, Frauwallner, Wayman)',
    stem: 'What is the main scholarly question surrounding "Maitreya" as the author of treatises such as *Madhyāntavibhāga* and *Mahāyānasūtrālaṅkāra*?',
    options: [
      'Whether Maitreya was actually a Greek Stoic philosopher living in Alexandria',
      'Whether "Maitreya" denotes a historical 4th-century human teacher (*Maitreyanātha*) of Asaṅga (per Hakuju Ui and Erich Frauwallner) or the celestial Bodhisattva Maitreya in Tuṣita heaven revealing texts to Asaṅga in meditative ascent (traditional account)',
      'Whether Maitreya lived two centuries *after* Xuanzang in Tang China',
      'Whether Maitreya authored the Pāli *Visuddhimagga* before converting to Yogācāra',
    ],
    correctIndex: 1,
    correctExplanation:
      'Traditional hagiographies (Paramārtha, Xuanzang, Tibetan histories) narrate Asaṅga ascending to Tuṣita heaven to receive teachings from the Bodhisattva Maitreya; modern historians (beginning with Hakuju Ui and Erich Frauwallner) often identify *Maitreyanātha* as a historical human master of Asaṅga in Ayodhyā/Gandhāra, while noting stylistic unity across the corpus.',
    teachingTakeaway:
      'Recognizing *Maitreyanātha* (historical guru hypothesis) vs. *Tuṣita revelation* (traditional meditative inspiration) keeps philology and emic tradition clearly distinguished.',
    distractorAnalysis: {
      0: {
        trapName: 'Fabricated Hellenistic Claim',
        whyTempting: 'Gandhāra had Greco-Buddhist art.',
        refutation: 'Zero historical evidence links Maitreya to Stoic Alexandria.',
      },
      2: {
        trapName: 'Impossible Timeline',
        whyTempting: 'Tests basic chronology.',
        refutation: 'Maitreya–Asaṅga belong to 4th-century India, three centuries *before* Xuanzang (7th c.).',
      },
      3: {
        trapName: 'Theravāda Crossover Confusion',
        whyTempting: '*Visuddhimagga* is a great meditation manual.',
        refutation: '*Visuddhimagga* was authored by Buddhaghosa in 5th-century Sri Lanka.',
      },
    },
  },
  {
    id: 'yc-q069',
    number: 69,
    tier: 'Advanced',
    subfield: 'maitreya-asanga-corpus',
    topic: 'Six Dharmic Causes & Eight Proofs in Mahāyānasaṃgraha',
    sourceAnchor: 'Asaṅga, Mahāyānasaṃgraha Ch. 1 (esp. 1.29–46)',
    stem: 'In *Mahāyānasaṃgraha* Ch. 1, why does Asaṅga argue that *saṃskāras* (karmic formations), *saṃkleśa* (defilement), and *vyavadāna* (purification) are impossible without *ālayavijñāna*?',
    options: [
      'Because without an uninterrupted, morally neutral receptor capable of retaining *vāsanās* across momentary surface gaps, karmic maturation and path-cultivation would break whenever *pravṛtti-vijñānas* interrupt or change moral valence',
      'Because *saṃskāras* are physical rocks stored inside the liver',
      'Because only an eternal unchanging *Ātman* can perform virtuous deeds',
      'Because Asaṅga holds that purification happens automatically by worshipping Vedic deities',
    ],
    correctIndex: 0,
    correctExplanation:
      'In MSg 1.29–46, Asaṅga shows that without *ālayavijñāna* as the constant, neutral *perfumable base* (*vāsanā-āśraya*), neither karmic defilement (*kleśa/karma/janma-saṃkleśa*) nor gradual path-purification (*vyavadāna*)—including *lokottara* supramundane hearing-seeds (*śruta-vāsanā*)—can persist across the shifting, intermittent *pravṛtti-vijñānas*.',
    teachingTakeaway:
      'Asaṅga’s genius is demonstrating that *both* bondage (*saṃkleśa*) and liberation (*vyavadāna*) require a continuous, neutral seed-repository.',
    distractorAnalysis: {
      1: {
        trapName: 'Materialist Caricature',
        whyTempting: 'Distorts *sādhiṣṭhāna* embodiment.',
        refutation: '*Saṃskāras* are mental/karmic formations, never physical stones.',
      },
      2: {
        trapName: 'Ātman Fallacy',
        whyTempting: 'Rebirth continuity often gets misread as *Ātman*.',
        refutation: 'MSg 1.1–14 explicitly distinguishes *ālaya* from *Ātman* via momentariness and perfuming.',
      },
      3: {
        trapName: 'Vedic Ritualism Trap',
        whyTempting: 'Pure distractor.',
        refutation: 'Asaṅga grounds purification in *śruta-vāsanā* (impressions of hearing Buddha-Dharma) and *bhāvanā*, not Vedic worship.',
      },
    },
  },
  {
    id: 'yc-q070',
    number: 70,
    tier: 'Basic',
    subfield: 'vasubandhu-vijnaptimatra',
    topic: 'Meaning of Vijñaptimātra',
    sourceAnchor: 'Vasubandhu, Viṃśatikā v. 1 & Vṛtti',
    stem: 'What does Vasubandhu mean by the opening claim of *Viṃśatikā* v. 1: *vijñapti-mātram evedam asad-arthāvabhāsanāt*?',
    options: [
      'Only a single eternal cosmic soul exists and everyone else is non-existent',
      'All experienced phenomena across the three realms are *representation-only* (*vijñapti-mātra*), because non-existent external objects appear to awareness just like hairs and double moons to someone with an eye defect (*timira*)',
      'External physical atoms are the true cause of consciousness, which merely mirrors them faithfully',
      'Words alone exist, and consciousness itself is an illusion produced by physical brain matter',
    ],
    correctIndex: 1,
    correctExplanation:
      '*Viṃśatikā* v. 1 opens by glossing Mahāyāna *cittamātra* (*traidhātukaṃ cittamātram*) as *vijñaptimātra*: the three realms appear as cognitive intimations (*vijñapti*) without independent external objects (*asad-artha*), illustrated by floaters (*keśa*) and double moons (*candra*) seen by an ophthalmia sufferer (*taimirika*).',
    teachingTakeaway:
      '*Mātra* ("only") excludes external objects (*artha*), while *citta/manas/vijñāna/vijñapti* are treated as synonyms in *Viṃśatikā* v. 1 *Vṛtti*.',
    distractorAnalysis: {
      0: {
        trapName: 'Advaita / Solipsism Merge',
        whyTempting: '"Only mind" sounds like monistic cosmic consciousness.',
        refutation: 'Vasubandhu affirms plural *santānas* (v. 18) and never posits an eternal cosmic *Ātman*.',
      },
      2: {
        trapName: 'Sautrāntika Representationalism',
        whyTempting: 'Mentions mental mirroring.',
        refutation: 'Sautrāntika posits external atoms causing mental images; *Viṃśatikā* explicitly refutes external *artha* as *asat* (non-existent).',
      },
      3: {
        trapName: 'Eliminative Materialism',
        whyTempting: 'Reverses Vasubandhu’s position.',
        refutation: 'Physicalism is the exact opposite of *Viṃśatikā*.',
      },
    },
  },
  {
    id: 'yc-q071',
    number: 71,
    tier: 'Intermediate',
    subfield: 'vasubandhu-vijnaptimatra',
    topic: 'The Four Realist Objections in Viṃśatikā v. 2',
    sourceAnchor: 'Vasubandhu, Viṃśatikā vv. 2–7',
    stem: 'In *Viṃśatikā* vv. 2–4, how does Vasubandhu answer the realist’s objection regarding *kṛtyakriyā* (causal efficacy—why imaginary poison kills or food nourishes)?',
    options: [
      'He concedes that real physical poison exists outside consciousness after all',
      'He cites nocturnal emission (*svapnopaghāta*) from a dream encounter and the karmic torment inflicted by illusory hell-guardians (*narakapāla*) to prove non-existent objects produce real physiological and karmic efficacy',
      'He argues that poison never actually harms anyone and death is purely a linguistic metaphor',
      'He appeals to an omnipotent creator god (*Īśvara*) to supply real causal effects',
    ],
    correctIndex: 1,
    correctExplanation:
      'Vasubandhu replies (v. 4): just as a dream-image causes real nocturnal emission (*svapnopaghāta*) without an external partner, and hell-beings suffer real torment from *narakapālas* (whom both Abhidharma and Mahāyāna recognize as non-sentient karmic projections rather than real beings), causal efficacy requires no mind-independent physical matter.',
    teachingTakeaway:
      'Match each of the 4 objections in v. 2 to its reply: Space/Time → Dream; Intersubjectivity → *Pretas*; Causal Efficacy → Wet Dream & Hell-Guards.',
    distractorAnalysis: {
      0: {
        trapName: 'Realist Concession Error',
        whyTempting: 'Causal efficacy feels like the hardest objection for idealists.',
        refutation: 'Vasubandhu never concedes external physical matter; he defeats the objection on purely internalist grounds.',
      },
      2: {
        trapName: 'Illusionist Denial of Efficacy',
        whyTempting: 'Confuses "no external object" with "no causal effects."',
        refutation: 'Vasubandhu affirms *kṛtyakriyā* wholeheartedly—inside *vijñapti*-causality.',
      },
      3: {
        trapName: 'Berkeleyan Divine Rescue',
        whyTempting: 'Berkeley invoked God to guarantee causal laws.',
        refutation: 'Buddhism strictly rejects *Īśvara*; karma and *vipāka* replace divine orchestration.',
      },
    },
  },
  {
    id: 'yc-q072',
    number: 72,
    tier: 'Advanced',
    subfield: 'vasubandhu-vijnaptimatra',
    topic: 'Hell-Guardians (Narakapāla) Argument',
    sourceAnchor: 'Vasubandhu, Viṃśatikā vv. 4–7',
    stem: 'Why is the *narakapāla* (Avīci hell-guardian) argument in *Viṃśatikā* vv. 4–7 rhetorically devastating against Vaibhāṣika and Sautrāntika Buddhist opponents?',
    options: [
      'Because Buddhist Abhidharma opponents *already* concede that hell-guardians are not real sentient beings but karmic projections (*karma-pratyaya*), yet refuse to extend that same karmic-projection principle to ordinary objects',
      'Because Vaibhāṣikas denied the existence of hell realms altogether',
      'Because *narakapālas* prove that physical atoms exist in Avīci hell',
      'Because Vasubandhu claims hell-guardians are actually enlightened Bodhisattvas',
    ],
    correctIndex: 0,
    correctExplanation:
      'In *Viṃśatikā* vv. 4–7, Vasubandhu catches Abhidharma realists in an internal inconsistency (*prasaṅga*): they already admit hell-beings’ own *karma* produces the sensory appearance and painful activity of non-sentient hell-guardians inside consciousness’s maturation—so insisting external objects must exist elsewhere is arbitrary special pleading (*pakṣapāta*).',
    teachingTakeaway:
      'Vasubandhu doesn’t ask opponents to accept exotic premises; he uses *their own accepted Abhidharma cosmology* against externalism.',
    distractorAnalysis: {
      1: {
        trapName: 'Cosmological Denial Error',
        whyTempting: 'Modernists sometimes read hell metaphorically.',
        refutation: 'Classical Vaibhāṣikas and Sautrāntikas fully affirmed hell realms in *Abhidharmakośa* Ch. 3.',
      },
      2: {
        trapName: 'Inverted Conclusion',
        whyTempting: 'Hell-guards appear physical (swords, iron trees).',
        refutation: 'Vasubandhu invokes them specifically to show *karmic projection* replaces physicality.',
      },
      3: {
        trapName: 'Tantric/Pure Land Misreading',
        whyTempting: 'Later lore sometimes treats wrathful figures as Buddhas.',
        refutation: '*Viṃśatikā* explicitly analyzes *narakapālas* as non-sentient karmic *vipāka* manifestations (*v. 5–6*), not Bodhisattvas.',
      },
    },
  },
  {
    id: 'yc-q073',
    number: 73,
    tier: 'Advanced',
    subfield: 'vasubandhu-vijnaptimatra',
    topic: 'Paramāṇu Six-Directional Dilemma',
    sourceAnchor: 'Vasubandhu, Viṃśatikā vv. 11–14',
    stem: 'In *Viṃśatikā* v. 12 (*ṣaṭkena yugapad yogāt paramāṇoḥ ṣaḍaṃśatā / ṣaṇṇāṃ samānadeśatvāt piṇḍaḥ syād aṇumātrakaḥ*), what are the two horns of Vasubandhu’s dilemma against indivisible physical atoms (*paramāṇu*)?',
    options: [
      'Either atoms are eternal or they are created by Brahmā',
      'If a central atom joins six atoms from six directions, either it has six spatial parts (contradicting indivisibility), or all six occupy the exact same locus (making any macroscopic aggregate no larger than one dimensionless atom)',
      'Either atoms move faster than light or they stand frozen in *nirodhasamāpatti*',
      'Either atoms are wholesome (*kuśala*) or unwholesome (*akuśala*)',
    ],
    correctIndex: 1,
    correctExplanation:
      'Horn 1: Simultaneous connection with six neighboring atoms (east, west, north, south, zenith, nadir) entails six distinct directional parts (*ṣaḍaṃśatā*), destroying partless *paramāṇu* unity. Horn 2: If all seven occupy the identical locus (*samāna-deśatva*) without parts, a mountain shrinks to the size of a single atom (*piṇḍaḥ syād aṇumātrakaḥ*).',
    teachingTakeaway:
      'Spatial extension cannot be built out of dimensionless, partless points without either breaking partlessness or collapsing volume to zero.',
    distractorAnalysis: {
      0: {
        trapName: 'Theistic Framing Error',
        whyTempting: 'Vaiśeṣika pairs *paramāṇus* with *Īśvara*.',
        refutation: 'Verse 12 is strictly a *mereological* geometric dilemma, not a theological debate.',
      },
      2: {
        trapName: 'Anachronistic Physics',
        whyTempting: 'Uses modern physics language.',
        refutation: 'Completely anachronistic to 4th–5th century Sanskrit mereology.',
      },
      3: {
        trapName: 'Moral Category Mistake',
        whyTempting: 'Mixes *Triṃśikā* moral categories into *Viṃśatikā*.',
        refutation: 'Physical *rūpa* atoms are morally indeterminate (*avyākṛta*); v. 12 attacks spatial indivisibility.',
      },
    },
  },
  {
    id: 'yc-q074',
    number: 74,
    tier: 'Expert',
    subfield: 'vasubandhu-vijnaptimatra',
    topic: 'Shadow & Occlusion Counter-Reply (Viṃśatikā v. 14)',
    sourceAnchor: 'Vasubandhu, Viṃśatikā v. 14',
    stem: 'How does Vasubandhu in *Viṃśatikā* v. 14 preemptively defeat the Vaibhāṣika (*Saṅghabhadra* / Kāśmīra) defense that atoms *do not touch* in aggregates, thereby escaping the six-parts dilemma?',
    options: [
      'By agreeing that non-touching atoms preserve physical realism after all',
      'By arguing that if atoms have no directional parts, an illuminated atom cannot cast a shadow (*chāyā*) on one side or block (*āvṛti*) another atom from passing through it—since there is no distinct "other side" to be blocked or shaded',
      'By citing the *Pāli Vinaya* rule against shadows at noon',
      'By claiming shadows are physical *viprayukta-saṃskāras* inside *ālayavijñāna*',
    ],
    correctIndex: 1,
    correctExplanation:
      'Even if atoms stand separated by gaps (*nirantara* or non-touching aggregates), *Viṃśatikā* v. 14 asks: why does sunrise illuminate one side of a wall while the other side lies in shadow (*chāyā*), and why do two atoms block each other (*āvṛti*)? Without directional parts (*dig-bhāga-bheda*), the sunlit side and shaded side would be identical—making shadows and physical impenetrability impossible!',
    teachingTakeaway:
      '*Chāyā-vṛti* (shadow and occlusion) in v. 14 closes the "atoms have gaps between them" loophole completely.',
    distractorAnalysis: {
      0: {
        trapName: 'False Concession',
        whyTempting: 'Thinkers like Saṅghabhadra really did propose non-touching atoms.',
        refutation: 'Vasubandhu already rejected non-touching atoms in vv. 13–14 (*yadi niravayava... chāyāvṛtī katham*).',
      },
      2: {
        trapName: 'Vinaya Trivia Trap',
        whyTempting: 'Monastic sundial measurements exist in Vinaya.',
        refutation: 'Zero connection to *Viṃśatikā*’s mereological epistemology.',
      },
      3: {
        trapName: 'Taxonomy Confusion',
        whyTempting: 'Sounds vaguely Abhidharmic.',
        refutation: 'Shadows are classified under visible *rūpa* in Abhidharma, never *viprayukta-saṃskāra*, and v. 14 argues purely from optical/spatial logic.',
      },
    },
  },
  {
    id: 'yc-q075',
    number: 75,
    tier: 'Intermediate',
    subfield: 'vasubandhu-vijnaptimatra',
    topic: 'Memory & Self-Cognition in Viṃśatikā v. 17',
    sourceAnchor: 'Vasubandhu, Viṃśatikā vv. 16–17',
    stem: 'In *Viṃśatikā* v. 16, why does Vasubandhu argue that the realist’s appeal to *pratyakṣa* ("I directly perceive this external object right now!") fails even on Buddhist representationalist grounds?',
    options: [
      'Because by the time conceptual *manovijñāna* judges "this is directly perceived by me," the momentary sensory awareness has already ceased—yielding only *memory* (*smṛti*) of a prior cognitive event, never direct verification of an external object',
      'Because sensory organs are blind unless illuminated by Brahmā',
      'Because *pratyakṣa* only apprehends future unarisen atoms',
      'Because Vasubandhu denies that anyone ever remembers past experiences',
    ],
    correctIndex: 0,
    correctExplanation:
      'In v. 16, Vasubandhu anticipates Dignāga: the discursive judgment "I directly perceive this" belongs to *manovijñāna* arising *after* the momentary sensory *vijñapti* has already vanished—so it is actually *memory* (*smṛti*) of an internal awareness, which proves neither external physicality nor simultaneous presence of the object.',
    teachingTakeaway:
      '*Viṃśatikā* v. 16 turns Buddhist *momentariness* (*kṣaṇikatva*) against realist direct perception (*pratyakṣa*).',
    distractorAnalysis: {
      1: {
        trapName: 'Theistic Misattribution',
        whyTempting: 'Distractor.',
        refutation: 'Vasubandhu never invokes Brahmā.',
      },
      2: {
        trapName: 'Future-Object Error',
        whyTempting: 'Sarvāstivāda discusses past/future dharmas.',
        refutation: 'Sensory perception never takes future unarisen atoms as direct *pratyakṣa* objects.',
      },
      3: {
        trapName: 'Memory Denial Inversion',
        whyTempting: 'Confuses Vasubandhu’s analysis *of* memory with *denial* of memory.',
        refutation: 'Vasubandhu affirms *smṛti* as explaining *v. 16*’s "pratyakṣa-buddhi" without external objects.',
      },
    },
  },
  {
    id: 'yc-q076',
    number: 76,
    tier: 'Advanced',
    subfield: 'vasubandhu-vijnaptimatra',
    topic: 'Intersubjective Causation & Ethics (Viṃśatikā vv. 18–20)',
    sourceAnchor: 'Vasubandhu, Viṃśatikā vv. 18–20',
    stem: 'How does Vasubandhu explain why a bad teacher’s words harm a student, or a king’s wrath/demon’s curse kills people, if there are no external physical bodies or sound-atoms?',
    options: [
      'Through *parasparādhipatitva* (mutual governing influence among distinct consciousness-streams), whereby strong mental *vijñaptis* in one stream condition *jīvitendriya*-severance or moral transformation in another stream',
      'By claiming murder is harmless illusion and carries zero karmic fruition',
      'By conceding that swords and vocal cords are real external *paramāṇus* after all',
      'By arguing that all sentient beings are actually one single nervous system',
    ],
    correctIndex: 0,
    correctExplanation:
      'In vv. 18–20, Vasubandhu explains that distinct mind-streams act reciprocally as *adhipati-pratyaya* (governing conditions): wholesome or hostile *vijñaptis* in one stream trigger corresponding modifications—including severing the life-faculty (*jīvitendriya* = death)—in another stream, preserving full karmic responsibility without external matter.',
    teachingTakeaway:
      '*Viṃśatikā* v. 18 proves Yogācāra is neither solipsistic nor ethically indifferent: mind-streams genuinely impact one another.',
    distractorAnalysis: {
      1: {
        trapName: 'Amoral Illusionism Caricature',
        whyTempting: 'Critics constantly accuse idealists of trivializing suffering and murder.',
        refutation: 'Vasubandhu explicitly insists killing still constitutes a grave karmic offense because it severs the victim’s *santāna* continuity via *adhipati-pratyaya*.',
      },
      2: {
        trapName: 'Realist Collapse',
        whyTempting: 'Physical swords seem necessary for murder.',
        refutation: 'He cites scriptural cases (e.g., King Daṇḍaka’s forest destroyed by rishis’ mental anger) to prove mental *adhipati* suffices without physical weapons.',
      },
      3: {
        trapName: 'Monistic Single-Mind Merge',
        whyTempting: 'Telepathic influence sounds like one shared mind.',
        refutation: 'The prefix *paraspara-* ("mutual/one-another") strictly presupposes a *plurality* of distinct *santānas*.',
      },
    },
  },
  {
    id: 'yc-q077',
    number: 77,
    tier: 'Basic',
    subfield: 'vasubandhu-vijnaptimatra',
    topic: 'Threefold Transformation in Triṃśikā v. 1–2',
    sourceAnchor: 'Vasubandhu, Triṃśikā vv. 1–2',
    stem: 'In *Triṃśikā* vv. 1–2, what are the three modes of *vijñāna-pariṇāma* (transformation of consciousness) within which all designations of "self" and "dharmas" occur?',
    options: [
      'Earth, water, and fire',
      '*Vipāka* (maturation = *ālayavijñāna*), *manana* (ego-mentation = *kliṣṭamanas*), and *viṣaya-vijñapti* (object-cognition = the six *pravṛtti-vijñānas*)',
      '*Parikalpita*, *paratantra*, and *pariniṣpanna*',
      '*Dharmakāya*, *Saṃbhogakāya*, and *Nirmāṇakāya*',
    ],
    correctIndex: 1,
    correctExplanation:
      '*Triṃśikā* v. 2 explicitly enumerates the threefold transformation (*pariṇāmaḥ sa ca tridhā*): *vipāko mananākhyaś ca vijñaptir viṣayasya ca*—namely (1) *vipāka* (*ālayavijñāna*), (2) *manana* (*kliṣṭamanas*), and (3) *viṣaya-vijñapti* (the six sensory and mental consciousnesses).',
    teachingTakeaway:
      'The entire first half of the *Triṃśikā* (vv. 2–16) unpacks these three *pariṇāmas* in exact sequence: vv. 2–4 (*vipāka*), vv. 5–7 (*manana*), vv. 8–16 (*viṣaya-vijñapti*).',
    distractorAnalysis: {
      0: {
        trapName: 'Elemental Error',
        whyTempting: 'Physical elements are classical triads/tetrads.',
        refutation: 'Completely unrelated to *vijñāna-pariṇāma*.',
      },
      2: {
        trapName: 'Three Natures Conflation',
        whyTempting: '*Trisvabhāva* is the other major triad in *Triṃśikā* (vv. 20–25).',
        refutation: 'The Three Natures are ontological/hermeneutical modes (*svabhāva*), whereas the Three *Pariṇāmas* (vv. 2–16) are the functional layers of the eight consciousnesses.',
      },
      3: {
        trapName: 'Trikāya Conflation',
        whyTempting: 'Another famous Mahāyāna triad.',
        refutation: '*Trikāya* pertains to Buddhahood fruition, not samsaric *vijñāna-pariṇāma*.',
      },
    },
  },
  {
    id: 'yc-q078',
    number: 78,
    tier: 'Intermediate',
    subfield: 'vasubandhu-vijnaptimatra',
    topic: 'Metaphorical Designation (Upacāra) in Triṃśikā v. 1',
    sourceAnchor: 'Vasubandhu, Triṃśikā v. 1; Sthiramati, Triṃśikābhāṣya',
    stem: 'Why does *Triṃśikā* v. 1 describe all talk of "self" (*ātman*) and "dharmas" (*dharmas*) as *upacāra* ("metaphorical/secondary designation") occurring within *vijñāna-pariṇāma*?',
    options: [
      'Because neither a permanent *ātman* nor independent external *dharmas* actually exist as literal referents; such terms are merely figurative labels applied to shifting transformations of consciousness',
      'Because *ātman* literally exists in the brain, whereas *dharmas* are poetic myths',
      'Because *upacāra* means "Vedic fire sacrifice" that purifies *ālayavijñāna*',
      'Because Vasubandhu wants to affirm Nyāya-Vaiśeṣika *padārtha* categories literally',
    ],
    correctIndex: 0,
    correctExplanation:
      'As Sthiramati explains on v. 1, *upacāra* is figurative transfer of a name where its literal object is absent (like calling a fierce boy a "lion"). Since real *ātman* and mind-independent *dharmas* do not exist, all discourse about them is figurative designation upon *vijñāna-pariṇāma*.',
    teachingTakeaway:
      'Calling someone a "lion" (*upacāra*) works even when no feline exists in the room; calling experiences "my soul" or "external tables" works the exact same way.',
    distractorAnalysis: {
      1: {
        trapName: 'Asymmetric Realism Trap',
        whyTempting: 'Tries to save *ātman*.',
        refutation: 'Verse 1 places *ātma* and *dharma* on the exact same footing as figurative *upacāra*—eliminating both *ātma-grāha* and *dharma-grāha*.',
      },
      2: {
        trapName: 'Etymological False Friend',
        whyTempting: 'Confuses *upacāra* ("metaphor/courtesy") with Vedic ritual *upacāra* ("offering").',
        refutation: 'In Sanskrit philosophy/linguistics (and Sthiramati’s *Bhāṣya*), *upacāra* is the standard technical term for secondary/metaphorical predication.',
      },
      3: {
        trapName: 'Nyāya Reversal',
        whyTempting: 'Nyāya-Vaiśeṣika defends literal *padārthas*.',
        refutation: 'Vasubandhu’s *upacāra* thesis is specifically aimed at dismantling Nyāya and Sarvāstivāda literal realism.',
      },
    },
  },
  {
    id: 'yc-q079',
    number: 79,
    tier: 'Expert',
    subfield: 'vasubandhu-vijnaptimatra',
    topic: 'Epistemic Limit of Ordinary Beings in Viṃśatikā v. 22',
    sourceAnchor: 'Vasubandhu, Viṃśatikā vv. 21–22',
    stem: 'What striking epistemic humility does Vasubandhu express in the concluding two verses (*vv. 21–22*) of the *Viṃśatikā*?',
    options: [
      'That he himself possesses complete omniscience and has exhausted every detail of *vijñaptimātra*',
      'That mutual telepathic knowledge of other minds (*paracitta-jñāna*) in ordinary yogins still grasps dualistic representations imperfectly, whereas the full, inconceivable depth of *vijñaptimātratā* is directly fathomed only by Buddhas (*buddha-gocara*)',
      'That *Viṃśatikā* is actually an early Vaibhāṣika text written before his conversion',
      'That logic alone without meditation already confers complete Buddhahood',
    ],
    correctIndex: 1,
    correctExplanation:
      'In v. 21, Vasubandhu notes even psychic knowledge of others’ minds (*paracittavidāṃ jñānam*) falls short of reality as long as dualistic subject-object framing remains; in v. 22, he concludes: *vijñaptimātratā-siddhiḥ svaśakti-sadṛśī mayā / kṛteyaṃ sarvathā sā tu na cintyā buddha-gocaraḥ* ("I have proved *vijñaptimātratā* according to my capacity, yet in its totality it is inconceivable, the sphere of Buddhas").',
    teachingTakeaway:
      '*Viṃśatikā* ends with epistemic modesty: philosophical argument clears away realist illusions, while direct non-dual fruition belongs to Buddha-gnosis.',
    distractorAnalysis: {
      0: {
        trapName: 'Arrogance Distortion',
        whyTempting: 'Polemicists often claim finality.',
        refutation: 'Verse 22 explicitly says *svaśakti-sadṛśī* ("according to my limited ability") and *buddha-gocaraḥ*.',
      },
      2: {
        trapName: 'Chronological Confusion',
        whyTempting: 'Vasubandhu wrote Vaibhāṣika-focused *AKBh* earlier.',
        refutation: '*Viṃśatikā* is a mature Yogācāra treatise refuting Vaibhāṣika atomism.',
      },
      3: {
        trapName: 'Intellectualist Fallacy',
        whyTempting: '*Viṃśatikā* is famously deductive.',
        refutation: 'By declaring total *vijñaptimātratā* beyond discursive thought (*na cintyā*), Vasubandhu points beyond mere syllogism to contemplative awakening.',
      },
    },
  },
  {
    id: 'yc-q080',
    number: 80,
    tier: 'Intermediate',
    subfield: 'vasubandhu-vijnaptimatra',
    topic: 'Frauwallner’s Two-Vasubandhus Hypothesis',
    sourceAnchor: 'Paramārtha’s Biography; E. Frauwallner (1951); J. Gold (2015)',
    stem: 'What was Erich Frauwallner’s famous 1951 hypothesis regarding Vasubandhu, and how do most contemporary scholars assess it?',
    options: [
      'He proposed Vasubandhu was a mythical figure invented in Tibet; modern scholars agree he never existed',
      'He proposed two distinct Vasubandhus—an older 4th-c. Yogācāra brother of Asaṅga and a younger 5th-c. Sautrāntika author of *Abhidharmakośa*—whereas contemporary scholars (e.g., Mejor, Schmithausen, Anacker, Gold) largely favor one Vasubandhu evolving from Abhidharma to Yogācāra (or nuanced single-career chronology)',
      'He argued Vasubandhu was actually Xuanzang writing under a Sanskrit pseudonym',
      'He claimed Vasubandhu wrote *Triṃśikā* first and later converted *back* to Sarvāstivāda realism',
    ],
    correctIndex: 1,
    correctExplanation:
      'Frauwallner split Vasubandhu into two historical figures to reconcile conflicting Chinese/Tibetan dates. Subsequent philological studies—showing deep stylistic and conceptual bridges from *Abhidharmakośa* Ch. 9 through *Karmasiddhiprakaraṇa* to *Viṃśatikā*/*Triṃśikā*—have led most scholars to defend a single evolving Vasubandhu (late 4th–early 5th c.).',
    teachingTakeaway:
      'Tracing *bīja* from *Abhidharmakośa* → *Karmasiddhi* → *Triṃśikā* illustrates how one brilliant mind grew out of Sautrāntika nominalism into Yogācāra.',
    distractorAnalysis: {
      0: {
        trapName: 'Historical Hyper-Skepticism',
        whyTempting: 'Many Indian dates are uncertain.',
        refutation: 'Nobody doubts Vasubandhu’s historical reality.',
      },
      2: {
        trapName: 'Cross-Century Fabrication',
        whyTempting: 'Xuanzang translated Vasubandhu.',
        refutation: 'Paramārtha translated Vasubandhu’s works a century *before* Xuanzang was born.',
      },
      3: {
        trapName: 'Conversion Reversal',
        whyTempting: 'Reverses the traditional narrative.',
        refutation: 'All traditional sources (Paramārtha, Xuanzang, Bu ston) agree Vasubandhu moved *from* Hīnayāna Abhidharma *to* Mahāyāna Yogācāra, never the reverse.',
      },
    },
  },
  {
    id: 'yc-q081',
    number: 81,
    tier: 'Basic',
    subfield: 'eight-consciousnesses',
    topic: 'Three Meanings of Ālaya',
    sourceAnchor: 'Asaṅga, Mahāyānasaṃgraha 1.3; Xuanzang, Cheng Weishi Lun Ch. 2',
    stem: 'According to classical Yogācāra exegesis (*Cheng Weishi Lun* Ch. 2), what are the three complementary etymological senses of *ālaya* in *ālayavijñāna* ("storehouse consciousness")?',
    options: [
      'Creator (*sraṣṭṛ*), preserver (*pālaka*), and destroyer (*saṃhāraka*) of the cosmos',
      'Active storage (*neng-cang* / storing seeds), passive repository (*suo-cang* / perfumed by active consciousnesses), and object of attachment (*zhi-cang* / clung to as "self" by *kliṣṭamanas*)',
      'Waking, dreaming, and dreamless sleep',
      'Past, present, and future *svabhāva*',
    ],
    correctIndex: 1,
    correctExplanation:
      'The Sanskrit root *ā-√lī* ("to cling to / settle in / store") yields three technical aspects emphasized by Xuanzang/Kuiji: (1) *neng-cang* (it holds all *bījas*), (2) *suo-cang* (it receives perfumings from the 7 evolving consciousnesses), and (3) *zhi-cang* (it is clung to as an *Ātman* by *kliṣṭamanas*).',
    teachingTakeaway:
      'Because *ālaya* means *both* "storehouse" and "clinging-home," dropping ego-clinging at Arhatship drops the name *ālayavijñāna* even while the 8th consciousness’s *vipāka* stream continues until Buddhahood!',
    distractorAnalysis: {
      0: {
        trapName: 'Hindu Trimūrti Import',
        whyTempting: 'A neat three-part cosmic triad.',
        refutation: 'Brahmā–Viṣṇu–Śiva cosmology is wholly alien to Yogācāra.',
      },
      2: {
        trapName: 'Māṇḍūkya Upaniṣad Confusion',
        whyTempting: 'Consciousness states are famously analyzed in Upaniṣads.',
        refutation: 'Waking/dream/deep sleep is the *Māṇḍūkya* *turya* triad, not the three meanings of *ālaya*.',
      },
      3: {
        trapName: 'Sarvāstivāda Tri-Temporalism',
        whyTempting: 'Another famous Buddhist triad.',
        refutation: 'Yogācāra rejects Sarvāstivāda tri-temporal eternal *dravyas*.',
      },
    },
  },
  {
    id: 'yc-q082',
    number: 82,
    tier: 'Intermediate',
    subfield: 'eight-consciousnesses',
    topic: 'Moral Indeterminacy of Ālaya vs. Kliṣṭamanas',
    sourceAnchor: 'Vasubandhu, Triṃśikā vv. 4, 6',
    stem: 'In *Triṃśikā* vv. 4 and 6, how do the moral classifications of the 8th consciousness (*ālayavijñāna*) and the 7th consciousness (*kliṣṭamanas*) differ?',
    options: [
      '*Ālayavijñāna* is strictly unwholesome (*akuśala*), whereas *kliṣṭamanas* is strictly wholesome (*kuśala*)',
      '*Ālayavijñāna* is *anivṛtāvyākṛta* (unobscured-neutral), whereas *kliṣṭamanas* is *nivṛtāvyākṛta* (obscured-neutral)',
      'Both are unconditioned (*asaṃskṛta*) and completely devoid of moral categories',
      'Both alternate randomly between wholesome and unwholesome depending on eye-contact',
    ],
    correctIndex: 1,
    correctExplanation:
      'In *Triṃśikā* v. 4, *ālayavijñāna* is *anivṛtāvyākṛta* (unobscured-neutral—neither wholesome, unwholesome, nor veiled by afflictions, enabling it to store opposite seeds impartially). In v. 6, *kliṣṭamanas* is *nivṛtāvyākṛta* (obscured-neutral—not actively gross *akuśala*, yet constantly veiled by the four subtle *kleśas* of self-grasping).',
    teachingTakeaway:
      'The single prefix *a-* (*anivṛta* vs. *nivṛta*) marks the exact structural boundary between impartial karmic storage (8th) and subtle ego-delusion (7th).',
    distractorAnalysis: {
      0: {
        trapName: 'Moral Polarity Inversion',
        whyTempting: 'Students forget *kliṣṭa* means "afflicted."',
        refutation: '*Kliṣṭamanas* literally means "afflicted mentation"—it can never be intrinsically *kuśala*!',
      },
      2: {
        trapName: 'Tathāgatagarbha Mix-up',
        whyTempting: 'Treats *ālaya* as unconditioned Absolute.',
        refutation: 'Both 7th and 8th consciousnesses are conditioned (*saṃskṛta*) transformations (*pariṇāma*).',
      },
      3: {
        trapName: 'Surface-Consciousness Projection',
        whyTempting: 'The *six* *pravṛtti-vijñānas* do shift between *kuśala*, *akuśala*, and *avyākṛta* (*Triṃśikā* v. 11).',
        refutation: 'Shifting across all three moral valences characterizes the 6th/sensory *pravṛtti-vijñānas*, not the 7th or 8th.',
      },
    },
  },
  {
    id: 'yc-q083',
    number: 83,
    tier: 'Intermediate',
    subfield: 'eight-consciousnesses',
    topic: 'Four Afflictions of Kliṣṭamanas',
    sourceAnchor: 'Vasubandhu, Triṃśikā v. 6',
    stem: 'Which four root afflictions (*kleśas*) perpetually accompany the seventh consciousness (*kliṣṭamanas*) in *Triṃśikā* v. 6?',
    options: [
      'Sensual lust (*kāma-rāga*), ill-will (*vyāpāda*), sloth (*styāna*), and doubt (*vicikitsā*)',
      '*Ātma-dṛṣṭi* (view of self), *ātma-moha* (delusion about self), *ātma-māna* (ego-pride), and *ātma-sneha* (ego-craving/self-love)',
      'Faith (*śraddhā*), vigor (*vīrya*), mindfulness (*smṛti*), and wisdom (*prajñā*)',
      'Contact (*sparśa*), feeling (*vedanā*), perception (*saṃjñā*), and volition (*cetanā*)',
    ],
    correctIndex: 1,
    correctExplanation:
      '*Triṃśikā* v. 6 explicitly lists: *kleśaiś caturbhiḥ sahitaṃ nivṛtāvyākṛtaiḥ sadā / ātmadṛṣṭyātmamohātmamānātmasneha-saṃjñitaiḥ*—view of self, ignorance of selflessness, pride of self, and craving/attachment to self.',
    teachingTakeaway:
      'Every single one of the 7th consciousness’s four afflictions begins with *ātma-* ("self"): it is an ego-fabricating engine locked onto *ālayavijñāna*.',
    distractorAnalysis: {
      0: {
        trapName: 'Five Hindrances Confusion',
        whyTempting: 'Lists genuine early Buddhist *nīvaraṇa* terms.',
        refutation: 'The Five Hindrances operate in the active 6th consciousness (*manovijñāna*), not constantly in *kliṣṭamanas*.',
      },
      2: {
        trapName: 'Five Faculties Swap',
        whyTempting: 'Canonical Buddhist list.',
        refutation: 'Those are *kuśala* (wholesome) faculties, incompatible with *kliṣṭa* mentation.',
      },
      3: {
        trapName: 'Sarvatraga Overlap',
        whyTempting: '*Triṃśikā* v. 6 *also* mentions *sparśādyaiḥ* (the 5 *sarvatragas*).',
        refutation: 'The 5 *sarvatragas* are universal neutral factors present in *all* 8 consciousnesses; the prompt specifically asks for the four *kleśas* unique to *kliṣṭamanas*.',
      },
    },
  },
  {
    id: 'yc-q084',
    number: 84,
    tier: 'Advanced',
    subfield: 'eight-consciousnesses',
    topic: 'Three States Where Kliṣṭamanas Ceases',
    sourceAnchor: 'Vasubandhu, Triṃśikā v. 7',
    stem: 'According to *Triṃśikā* v. 7 (*arhato na tat / na nirodhasamāpattau mārge lokottare na ca*), in which three exact situations is *kliṣṭamanas* absent or temporarily suspended?',
    options: [
      'Deep dreamless sleep, fainting, and infancy',
      'In an Arhat (eradicated), during *nirodhasamāpatti* (cessation attainment), and during the supramundane path (*lokottara-mārga* / non-conceptual equipoise)',
      'Only at physical death, during Vedic chanting, and in the desire realm (*kāmadhātu*)',
      'In all ordinary beings whenever they practice generosity (*dāna*)',
    ],
    correctIndex: 1,
    correctExplanation:
      'Verse 7 specifies the exact three interruptions/cessations of *kliṣṭamanas*: (1) permanently eliminated in the Arhat (as *kliṣṭa*, though its pure *manas* basis transforms), (2) temporarily suspended in *nirodhasamāpatti*, and (3) temporarily suspended during *lokottara-mārga* (direct realization of emptiness in *darśana*/*bhāvanā* equipoise).',
    teachingTakeaway:
      'Contrast v. 7 (3 interruptions of 7th *kliṣṭamanas*) with v. 16 (5 interruptions of 6th *manovijñāna*): *kliṣṭamanas* keeps running right through dreamless sleep and fainting!',
    distractorAnalysis: {
      0: {
        trapName: '6th vs. 7th Interruptions Mix-up',
        whyTempting: 'Sleep and fainting are genuinely listed in *Triṃśikā* v. 16.',
        refutation: 'Verse 16 lists the five conditions halting the *6th manovijñāna* (*asaṃjñika*, two *samāpattis*, torpor/sleep, fainting)—*kliṣṭamanas* continues unabated in sleep and fainting!',
      },
      2: {
        trapName: 'Arbitrary Distractor',
        whyTempting: 'Mentions *kāmadhātu*.',
        refutation: '*Kliṣṭamanas* operates nonstop throughout *kāma*, *rūpa*, and *ārūpya* realms.',
      },
      3: {
        trapName: 'Surface-Virtue Fallacy',
        whyTempting: 'Generosity feels selfless.',
        refutation: 'Asaṅga (*Mahāyānasaṃgraha* 1.7) specifically argues we *need* *kliṣṭamanas* precisely because ordinary generosity does *not* suspend subtle ego-clinging.',
      },
    },
  },
  {
    id: 'yc-q085',
    number: 85,
    tier: 'Advanced',
    subfield: 'eight-consciousnesses',
    topic: 'Six Characteristics of Bīja',
    sourceAnchor: 'Mahāyānasaṃgraha 1.23; Cheng Weishi Lun Ch. 2',
    stem: 'In Asaṅga’s *Six Characteristics of Bīja* (*Mahāyānasaṃgraha* 1.23), why is criterion #2—*simultaneity with its fruit* (*sahabhū*)—philosophically crucial?',
    options: [
      'Because it allows a seed from a previous life to leap directly across empty time without momentary renewal',
      'Because while a seed propagates its own *bīja*-lineage sequentially over time, at the moment it gives rise to an active manifest consciousness (*samudācāra*), cause and effect coexist in the same instant—avoiding Sarvāstivāda past-to-present causation across non-existent intervals',
      'Because it proves seeds are eternal unconditioned atoms inside physical food',
      'Because it means every action yields its karmic retribution instantly without any delay',
    ],
    correctIndex: 1,
    correctExplanation:
      'In Yogācāra momentariness, an extinct past moment cannot act upon the present. Thus, a seed renews itself longitudinally (*bīja → bīja*) until conditions ripen, and *simultaneously* (*sahabhū*) generates the active manifest dharma (*samudācāra*) while receiving reciprocal *vāsanā* imprinting—just as a sprout emerges simultaneously with the seed’s causal efficacy, or a wick and flame.',
    teachingTakeaway:
      'Don’t confuse *heterogeneous sequential karma* (karmic maturation takes lifetimes) with *simultaneous seed-to-manifestation production* (*sahabhū*) at the instant of ripening!',
    distractorAnalysis: {
      0: {
        trapName: 'Action-at-a-Distance Error',
        whyTempting: 'Karma operates across long delays.',
        refutation: '*Kṣaṇikatva* (criterion #1) forbids leaping across empty time; the *bīja* stream ticks continuously every single instant until ripening.',
      },
      2: {
        trapName: 'Substantialist Seed Error',
        whyTempting: 'Botanical seeds look solid.',
        refutation: 'Criterion #1 explicitly insists *bījas* are strictly momentary (*kṣaṇika*), never eternal atoms.',
      },
      3: {
        trapName: 'Immediate-Retribution Fallacy',
        whyTempting: 'Misreads "simultaneous with its fruit."',
        refutation: 'Criterion #5 (*pratyayāpekṣā*, dependence on conditions) explains why a seed can wait eons in *ālaya* before simultaneously producing its *samudācāra* fruit.',
      },
    },
  },
  {
    id: 'yc-q086',
    number: 86,
    tier: 'Expert',
    subfield: 'eight-consciousnesses',
    topic: 'Bīja Origin Debate in Cheng Weishi Lun',
    sourceAnchor: 'Xuanzang, Cheng Weishi Lun Ch. 2',
    stem: 'In *Cheng Weishi Lun* Ch. 2, how does Dharmapāla resolve the disagreement between Candrapāla (all *bījas* are beginninglessly innate) and Nanda (all *bījas* are newly perfumed)?',
    options: [
      'He sides completely with Nanda and declares innate uncontaminated seeds impossible',
      'He rejects both *bīja* theories and returns to Sarvāstivāda *prāpti*',
      'He synthesizes both: affirming beginninglessly innate seeds (*benyou*, indispensable for uncontaminated *anāsrava* seeds of awakening) *and* newly perfumed seeds (*xinxun*, indispensable for explaining novel karmic growth via *vāsanā*)',
      'He claims *bījas* are planted directly by Śākyamuni Buddha into each fetus at conception',
    ],
    correctIndex: 2,
    correctExplanation:
      'Dharmapāla exposes each one-sided view: if all seeds were innate (*Candrapāla*), active *pravṛtti-vijñāna* perfuming (*vāsanā*) would be redundant; if all seeds were newly perfumed (*Nanda*), a contaminated *saṃsāric* mind could never generate an *uncontaminated* (*anāsrava*) seed! Thus *ālaya* contains both *benyou* (innate, nourished by *vāsanā*) and *xinxun* (newly perfumed) seeds.',
    teachingTakeaway:
      'Dharmapāla’s two-source *bīja* theory is the exact metaphysical foundation for his controversial *pañca-gotra* doctrine.',
    distractorAnalysis: {
      0: {
        trapName: 'Nanda-Only Reduction',
        whyTempting: '*Vāsanā* is usually taught first as "perfuming creates seeds."',
        refutation: 'Dharmapāla explicitly refutes Nanda using the paradox of *anāsrava-bīja* emergence.',
      },
      1: {
        trapName: 'Vaibhāṣika Regression',
        whyTempting: 'Distractor.',
        refutation: '*Cheng Weishi Lun* systematically refutes Vaibhāṣika *prāpti*.',
      },
      3: {
        trapName: 'Theistic Seed-Planting',
        whyTempting: 'Sounds like a workaround for *anāsrava* origin.',
        refutation: 'Completely un-Buddhist; *benyou* seeds are *anādikālika* (beginningless), never implanted by a creator.',
      },
    },
  },
  {
    id: 'yc-q087',
    number: 87,
    tier: 'Intermediate',
    subfield: 'eight-consciousnesses',
    topic: 'Simultaneity of Sense Consciousnesses',
    sourceAnchor: 'Vasubandhu, Triṃśikā v. 15',
    stem: 'In *Triṃśikā* v. 15, how does Vasubandhu overturn the early Abhidharma (Theravāda/Vaibhāṣika) doctrine that only one moment of consciousness can arise at a time?',
    options: [
      'He affirms that the five sensory consciousnesses arise from *ālayavijñāna* either together (*saha*) or singly (*na vā*) depending on conditions—like one or many waves rising together on water',
      'He agrees that only one consciousness arises per lifetime',
      'He claims the five senses arise inside *kliṣṭamanas* rather than *ālayavijñāna*',
      'He argues that sensory awareness actually occurs in the physical eyes without *vijñāna*',
    ],
    correctIndex: 0,
    correctExplanation:
      '*Triṃśikā* v. 15 states: *pañcānāṃ mūla-vijñāne yathāpratyayam udbhavāḥ / vijñānānāṃ saha na vā taraṅgāṇāṃ yathā jale*. Because *ālayavijñāna* acts as a vast root-ocean, multiple sensory consciousnesses (e.g., seeing and hearing simultaneously) can arise concurrently like multiple waves on water.',
    teachingTakeaway:
      'In Theravāda *cittavīthi*, rapidity mimics simultaneity; in Yogācāra *Triṃśikā* v. 15, genuine simultaneous *pravṛtti-vijñānas* are permitted atop *ālaya*.',
    distractorAnalysis: {
      1: {
        trapName: 'Absurd Hyperbole',
        whyTempting: 'Pure distractor.',
        refutation: 'Absurdly contradicts momentariness.',
      },
      2: {
        trapName: '7th vs. 8th Root Mix-up',
        whyTempting: '*Triṃśikā* v. 5 says *kliṣṭamanas* is a basis.',
        refutation: '*Mūla-vijñāna* ("root consciousness") in v. 15 explicitly refers to *ālayavijñāna* (8th), not *kliṣṭamanas* (7th).',
      },
      3: {
        trapName: 'Physicalist Sense-Organ Error',
        whyTempting: 'Physical eyes (*cakṣur-indriya*) are supports.',
        refutation: 'Sense organs without *vijñāna* cannot cognize anything.',
      },
    },
  },
  {
    id: 'yc-q088',
    number: 88,
    tier: 'Intermediate',
    subfield: 'eight-consciousnesses',
    topic: 'Why Ālaya’s Vedanā Must Be Upekṣā',
    sourceAnchor: 'Vasubandhu, Triṃśikā v. 4; Cheng Weishi Lun Ch. 3',
    stem: 'Why does *Triṃśikā* v. 4 insist that *ālayavijñāna* can only be accompanied by neutral/equanimous feeling (*upekṣā*), never pleasure (*sukha*) or pain (*duḥkha*)?',
    options: [
      'Because *ālayavijñāna* exists only in the fourth *dhyāna* heaven',
      'Because pleasure and pain fluctuate constantly with pleasant/painful objects and generate craving or aversion (*rāga/dveṣa*), whereas *ālayavijñāna* must persist homogeneously across all realms and impartially retain seeds of both pleasant and painful karmic maturations',
      'Because Vasubandhu denied that *sukha* and *duḥkha* exist in any consciousness whatsoever',
      'Because *upekṣā* is an unwholesome mental factor that causes *saṃsāra*',
    ],
    correctIndex: 1,
    correctExplanation:
      'As *Cheng Weishi Lun* Ch. 3 explains on *Triṃśikā* v. 4: *ālayavijñāna*’s object (*bījas*, sense-faculties, vessel-world) is subtle and unchanging in its basic mode, and its karmic maturation spans all realms without interruption; if it experienced intense *sukha* or *duḥkha*, it could neither remain uninterrupted across hells and heavens nor serve as a neutral *vāsanā* receptacle.',
    teachingTakeaway:
      'Every restriction on *ālayavijñāna*’s *caittas* (*only* 5 *sarvatragas* + *upekṣā*) follows strictly from its job description as a universal, impartial seed-stream.',
    distractorAnalysis: {
      0: {
        trapName: 'Cosmological Restriction Error',
        whyTempting: 'Fourth *dhyāna* is characterized by *upekṣā*.',
        refutation: '*Ālayavijñāna* operates in every realm from Avīci hell to the peak of existence (*bhavāgra*).',
      },
      2: {
        trapName: 'Hedonic Denial Error',
        whyTempting: 'Confuses 8th *ālaya* with all 8 consciousnesses.',
        refutation: '*Triṃśikā* v. 10 explicitly assigns *sukha*, *duḥkha*, and *upekṣā* to the six *pravṛtti-vijñānas*.',
      },
      3: {
        trapName: 'Moral Valence Mistake',
        whyTempting: 'Sometimes equanimity is confused with dull indifference (*moha*).',
        refutation: '*Upekṣā* in *ālaya* is morally neutral (*avyākṛta*), never unwholesome *moha*.',
      },
    },
  },
  {
    id: 'yc-q089',
    number: 89,
    tier: 'Advanced',
    subfield: 'eight-consciousnesses',
    topic: 'The Three Objects of Ālayavijñāna (Triṃśikā v. 3)',
    sourceAnchor: 'Vasubandhu, Triṃśikā v. 3; Cheng Weishi Lun Ch. 2',
    stem: 'In *Triṃśikā* v. 3 (*asaṃviditakopādi-sthāna-vijñaptikaṃ ca tat*), what are the two/three subtle, indistinct objects (*asaṃviditaka*) cognized continuously by *ālayavijñāna*?',
    options: [
      'The four noble truths and nirvāṇa',
      'The internal *upādi* (karmic *bījas* plus the appropriated physical body/sense-faculties) and the external *sthāna* (the shared receptacle/vessel world, *bhājana-loka*)',
      'Only conceptual syllogisms (*hetu*) and linguistic grammar',
      'Only *kliṣṭamanas*’s ego-pride and past dreams',
    ],
    correctIndex: 1,
    correctExplanation:
      '*Triṃśikā* v. 3 states that *ālayavijñāna*’s own cognizing (*vijñapti*) of its objects—*upādi* (appropriation: seeds + *sādhiṣṭhāna* sense-body) and *sthāna* (the spatial receptacle world, *bhājana-loka*)—is *asaṃviditaka* ("unnoticed / indistinct" to surface introspective awareness).',
    teachingTakeaway:
      'Remarkably, Yogācāra locates the projection of the *shared physical environment* (*bhājana-loka*) right inside *ālayavijñāna*’s own continuous subconscious representation!',
    distractorAnalysis: {
      0: {
        trapName: 'Supramundane Misplacement',
        whyTempting: 'Sounds lofty.',
        refutation: 'Uncontaminated truths are realized by *nirvikalpa-jñāna* in *manovijñāna*, never as *ālayavijñāna*’s karmic objects.',
      },
      2: {
        trapName: 'Conceptual Logic Projection',
        whyTempting: 'Pramāṇa uses *hetu*.',
        refutation: '*Ālayavijñāna* is entirely non-conceptual and *asaṃviditaka*, lacking discursive *vikalpa*.',
      },
      3: {
        trapName: 'Reversed Directionality',
        whyTempting: '*Kliṣṭamanas* and *ālaya* are paired.',
        refutation: '*Kliṣṭamanas* takes *ālaya* as its object (*tad-ālambam*, v. 5)—*ālaya* does not take *kliṣṭamanas* as its primary object!',
      },
    },
  },
  {
    id: 'yc-q090',
    number: 90,
    tier: 'Expert',
    subfield: 'eight-consciousnesses',
    topic: 'Ālaya Cessation at Arhatship vs. Bodhisattva Path',
    sourceAnchor: 'Vasubandhu, Triṃśikā v. 4; Cheng Weishi Lun Ch. 3',
    stem: 'When *Triṃśikā* v. 4 states *arhattve tad vyāvṛttiḥ* ("in Arhatship, it reverses/ceases"), how does Xuanzang’s *Cheng Weishi Lun* interpret what ceases at Arhatship versus what remains until Buddhahood?',
    options: [
      'Both Śrāvaka Arhats and 8th-*bhūmi* Bodhisattvas lose the *name* and *clinging function* of "ālaya" (*舍阿賴耶名*) because *kleśāvaraṇa* ego-clinging is severed, yet the 8th consciousness’s *vipāka-vijñāna* stream continues until Buddhahood (*vajropama-samādhi*) transforms it into *Ādarśa-jñāna*',
      'An Arhat’s 8th consciousness immediately turns into *Ādarśa-jñāna* and attains full Buddhahood',
      'An Arhat’s 8th consciousness vanishes instantly while their physical body continues speaking without any consciousness',
      'Nothing changes in the 8th consciousness at Arhatship; *vyāvṛtti* means "reincarnating faster"',
    ],
    correctIndex: 0,
    correctExplanation:
      'In *Cheng Weishi Lun* Ch. 3, Xuanzang harmonizes *Triṃśikā* v. 4 with *Saṃdhinirmocana* and *Mahāyānasaṃgraha* via the three names of the 8th consciousness: (1) *Ālaya* (clung-to storehouse—discarded by Arhats and 8th-*bhūmi* Bodhisattvas), (2) *Vipāka-vijñāna* (karmic fruition—discarded only at Buddhahood’s *vajropama-samādhi*), and (3) *Ādāna* / *Amala* (continuous appropriator/purified *Ādarśa-jñāna*).',
    teachingTakeaway:
      'The 8th consciousness changes *functional titles* as obstructions peel off: *Ālaya* (ordinary) → *Vipāka* (Arhat / 8th+ Bodhisattva) → *Ādarśa-jñāna* (Buddha).',
    distractorAnalysis: {
      1: {
        trapName: 'Arhat = Buddha Collapse',
        whyTempting: 'Assumes Arhatship achieves complete *āśraya-parāvṛtti*.',
        refutation: 'Arhats eliminate *kleśāvaraṇa* (*ālaya*-clinging) but retain subtle *jñeyāvaraṇa* and *vipāka* until Buddhahood.',
      },
      2: {
        trapName: 'Zombie-Body Absurdity',
        whyTempting: 'Takes "ceasing" too literally for a living Arhat.',
        refutation: 'A living Arhat’s senses still require *vipāka*/*ādāna* support until *parinirvāṇa* (or Buddhahood).',
      },
      3: {
        trapName: 'Semantic Inversion',
        whyTempting: 'Misreads *vyāvṛtti* ("turning back/cessation").',
        refutation: '*Vyāvṛtti* always means reversal/cessation, never faster rebirth.',
      },
    },
  },
  {
    id: 'yc-q091',
    number: 91,
    tier: 'Basic',
    subfield: 'trisvabhava-three-natures',
    topic: 'Basic Definitions of Trisvabhāva',
    sourceAnchor: 'Saṃdhinirmocana Ch. 6; Triṃśikā vv. 20–21',
    stem: 'Which pairing correctly matches the Three Natures (*trisvabhāva*) to their standard definitions?',
    options: [
      '*Parikalpita* = non-dual suchness; *Paratantra* = permanent soul; *Pariniṣpanna* = imaginary snake',
      '*Parikalpita* = falsely imagined duality/essences; *Paratantra* = condition-dependent cognitive stream; *Pariniṣpanna* = *paratantra*’s eternal emptiness of *parikalpita*',
      '*Parikalpita* = physical atoms; *Paratantra* = creator God; *Pariniṣpanna* = monastic community',
      '*Parikalpita* = 8th consciousness; *Paratantra* = 7th consciousness; *Pariniṣpanna* = 6th consciousness',
    ],
    correctIndex: 1,
    correctExplanation:
      '*Parikalpita* is whatever dualistic/essentialized object is conceptually constructed (unreal); *paratantra* is the causally dependent flow (*vikalpa* arising from conditions); *pariniṣpanna* is *paratantra*’s perpetual freedom from *parikalpita*.',
    teachingTakeaway:
      'Think: **Imputed** (*parikalpita*) → **Interdependent** (*paratantra*) → **Inherent-duality-free** (*pariniṣpanna*).',
    distractorAnalysis: {
      0: {
        trapName: 'Scrambled Definitions',
        whyTempting: 'Uses genuine terms in wrong slots.',
        refutation: 'Reverses *parikalpita* and *pariniṣpanna* completely.',
      },
      2: {
        trapName: 'Heterodox Import',
        whyTempting: 'Pure distractor.',
        refutation: 'Completely unrelated to Yogācāra.',
      },
      3: {
        trapName: 'Mechanical Consciousness Mapping',
        whyTempting: 'Students love 1-to-1 mappings between triads.',
        refutation: 'All eight *saṃsāric* consciousnesses operate within *paratantra* (and generate *parikalpita* overlays); *pariniṣpanna* is their emptiness of duality, not the 6th consciousness!',
      },
    },
  },
  {
    id: 'yc-q092',
    number: 92,
    tier: 'Intermediate',
    subfield: 'trisvabhava-three-natures',
    topic: 'Triṃśikā v. 22 Impermanence–Pot Simile',
    sourceAnchor: 'Vasubandhu, Triṃśikā v. 22',
    stem: 'In *Triṃśikā* v. 22, why does Vasubandhu compare the relationship between *pariniṣpanna* and *paratantra* to that between *impermanence* (*anityatā*) and a conditioned thing (such as a pot)?',
    options: [
      'To prove that *pariniṣpanna* is an impermanent physical object that breaks when dropped',
      'To demonstrate that *pariniṣpanna* is neither a separate entity distinct from *paratantra* (*naivānyaḥ*) nor simply identical with *paratantra*’s conditioned characteristics (*nānanyaḥ*), just as a pot’s impermanence is not a second pot sitting beside it',
      'To prove that *paratantra* is eternal and unchanging while *pariniṣpanna* is momentary',
      'To endorse Vaiśeṣika *samavāya* (inherence) as an ultimate real category',
    ],
    correctIndex: 1,
    correctExplanation:
      'Verse 22: *ata eva sa naivānyo nānanyaḥ paratantrataḥ / anityatādivad vācyaḥ* ("Therefore it is neither different from nor identical with *paratantra*, like impermanence etc."). If they were identical, *pariniṣpanna* would be defiled like *paratantra*; if completely separate, *paratantra* could never be purified into *dharmatā*.',
    teachingTakeaway:
      'Impermanence isn’t a separate ghostly substance inside a pot, yet it isn’t identical to clay-shape either; likewise *pariniṣpanna* is the relational *non-duality* of *paratantra*.',
    distractorAnalysis: {
      0: {
        trapName: 'Literal Property Transfer Error',
        whyTempting: 'Reads "like impermanence" as attributing impermanence *to* *pariniṣpanna*.',
        refutation: 'The analogy concerns the *non-dual relational logic* ("neither other nor identical"), not impermanence itself—v. 25 calls *pariniṣpanna* invariant (*sarvakālaṃ tathābhāvāt*).',
      },
      2: {
        trapName: 'Reversed Permanence Error',
        whyTempting: 'Swaps the two natures.',
        refutation: '*Paratantra* is momentary/conditioned; *pariniṣpanna* is unconditioned invariant suchness.',
      },
      3: {
        trapName: 'Vaiśeṣika Category Import',
        whyTempting: 'Inherence relates qualities to substances.',
        refutation: 'Buddhism thoroughly rejects Vaiśeṣika *samavāya* as a reified *dravya*.',
      },
    },
  },
  {
    id: 'yc-q093',
    number: 93,
    tier: 'Intermediate',
    subfield: 'trisvabhava-three-natures',
    topic: 'Trisvabhāvanirdeśa Magician’s Elephant',
    sourceAnchor: 'Trisvabhāvanirdeśa vv. 27–30',
    stem: 'In the magical-elephant analogy of *Trisvabhāvanirdeśa* vv. 27–30, what do the three elements—(1) the real elephant imagined by spectators, (2) the illusory visual elephant-appearance conjured by mantra and wood, and (3) the absence of any real elephant in that appearance—respectively symbolize?',
    options: [
      '(1) *Paratantra*, (2) *Pariniṣpanna*, (3) *Parikalpita*',
      '(1) *Parikalpita*, (2) *Paratantra*, (3) *Pariniṣpanna*',
      '(1) *Ālayavijñāna*, (2) *Kliṣṭamanas*, (3) *Pravṛtti-vijñāna*',
      '(1) *Dharmakāya*, (2) *Saṃbhogakāya*, (3) *Nirmāṇakāya*',
    ],
    correctIndex: 1,
    correctExplanation:
      'In TSN vv. 27–30: the real elephant-essence believed to exist (*hasti-bhāva*) = *parikalpita*; the shimmering elephant-shape produced by spell + wood (*ākṛti-mātra*) = *paratantra*; and the complete non-existence of the real elephant in that appearance (*tatrābhāvo yaḥ hastinaḥ*) = *pariniṣpanna*.',
    teachingTakeaway:
      'TSN’s elephant trick also includes the *piece of wood* (*kāṣṭha*, v. 31) representing *tathatā* / the bare ground revealed when illusion ceases.',
    distractorAnalysis: {
      0: {
        trapName: 'Misaligned Analogy Order',
        whyTempting: 'Reverses the terms.',
        refutation: 'The *imagined* elephant can only be *parikalpita*, and the *absence* of that elephant can only be *pariniṣpanna*.',
      },
      2: {
        trapName: 'Eight-Consciousnesses Cross-Wiring',
        whyTempting: 'Another Yogācāra triad.',
        refutation: 'TSN vv. 27–30 is explicitly teaching *Trisvabhāva*, not the 8-consciousness strata.',
      },
      3: {
        trapName: 'Trikāya Cross-Wiring',
        whyTempting: 'Another Mahāyāna triad.',
        refutation: 'Unrelated to the elephant-illusion verses.',
      },
    },
  },
  {
    id: 'yc-q094',
    number: 94,
    tier: 'Advanced',
    subfield: 'trisvabhava-three-natures',
    topic: 'Simultaneous Insight in Trisvabhāvanirdeśa',
    sourceAnchor: 'Trisvabhāvanirdeśa vv. 31–34',
    stem: 'In *Trisvabhāvanirdeśa* vv. 31–34, how do the three soteriological acts—knowing (*parijñā*), abandoning (*prahāṇa*), and realizing (*prāpti*)—relate to the Three Natures?',
    options: [
      'One must wait eons after knowing *paratantra* before *parikalpita* begins to weaken',
      'They occur simultaneously (*yugapad*): the instant one sees there is no real elephant in the illusion (abandoning *parikalpita*), one sees the mere dependent appearance as it is (knowing *paratantra*) and directly realizes its emptiness of elephant-duality (*pariniṣpanna*)',
      'One must physically burn the wooden block (*paratantra*) in order to invent *pariniṣpanna*',
      'One realizes *parikalpita*, abandons *pariniṣpanna*, and suppresses *paratantra*',
    ],
    correctIndex: 1,
    correctExplanation:
      'TSN vv. 31–33 emphasize *yugapad* (simultaneity): just as recognizing the elephant’s non-existence simultaneously dispels delusion (*prahāṇa*), exposes the mere trick-appearance (*parijñā*), and reveals the wood/reality (*prāpti*), realizing *pariniṣpanna* happens in one non-dual stroke.',
    teachingTakeaway:
      'You don’t destroy *paratantra* to reach *pariniṣpanna*; seeing *pariniṣpanna* *is* seeing *paratantra* devoid of *parikalpita*.',
    distractorAnalysis: {
      0: {
        trapName: 'Sequential Separation Misreading',
        whyTempting: 'Elsewhere Yogācāra speaks of gradual *bhūmi* cultivation.',
        refutation: 'While deepening stability is gradual, TSN vv. 31–33 explicitly highlight the *logical simultaneity* (*yugapad*) of the three insights at the moment of awakening.',
      },
      2: {
        trapName: 'Destruction-of-Appearances Error',
        whyTempting: 'Assumes awakening deletes all phenomena.',
        refutation: 'Destroying the wood/world isn’t needed; realizing *there is no elephant* suffices.',
      },
      3: {
        trapName: 'Inverted Soteriology',
        whyTempting: 'Scrambles the three actions.',
        refutation: 'One never abandons *pariniṣpanna* or realizes *parikalpita*!',
      },
    },
  },
  {
    id: 'yc-q095',
    number: 95,
    tier: 'Advanced',
    subfield: 'trisvabhava-three-natures',
    topic: 'Triṃśikā v. 27 Anti-Idealist Pivot',
    sourceAnchor: 'Vasubandhu, Triṃśikā vv. 26–28',
    stem: 'Why does Vasubandhu assert in *Triṃśikā* v. 27 that someone who places "This is *vijñaptimātra*!" in front of themselves as an object (*vijñaptimātram evedam ity api hy upalambhataḥ*) does **not** yet abide in true *vijñaptimātratā*?',
    options: [
      'Because *vijñaptimātratā* can only be understood by reading Sāṃkhya texts',
      'Because treating "mind-only" as an apprehended object (*upalambha*) preserves the subject-object duality (*grāhya–grāhaka*) that *vijñaptimātratā* is meant to dissolve',
      'Because Vasubandhu secretly abandons *vijñaptimātra* and converts to physical atomism in v. 27',
      'Because "mind-only" must be chanted aloud rather than contemplated silently',
    ],
    correctIndex: 1,
    correctExplanation:
      'Verse 27 is Yogācāra’s famous self-transcending turn: holding "everything is mind-only" as a conceptual thesis/object (*upalambha*) keeps the subtle grasping ego (*grāhaka*) alive facing a grasped formula (*grāhya*). Only in v. 28—when consciousness no longer apprehends *any* object whatsoever (*yadā tv ālambanaṃ jñānaṃ naivopalabhate*)—does it truly abide in *vijñaptimātratā*.',
    teachingTakeaway:
      '*Triṃśikā* vv. 27–28 is the strongest textual proof that Yogācāra is not naive subjective idealism: even "mind-only" is a raft to be let go of.',
    distractorAnalysis: {
      0: {
        trapName: 'Heterodox Diversion',
        whyTempting: 'Distractor.',
        refutation: 'Vasubandhu polemically refuted Sāṃkhya throughout his career.',
      },
      2: {
        trapName: 'Realist U-Turn Myth',
        whyTempting: 'Sees a critique of "this is *vijñaptimātra*" and thinks Vasubandhu retracted his thesis.',
        refutation: 'Verse 28 immediately calls the non-apprehending state *true* *vijñaptimātratā* (*tadā vijñaptimātratve ’vasthitaṃ bhavati*), deepening rather than retracting it.',
      },
      3: {
        trapName: 'Ritualistic Misreading',
        whyTempting: 'Misreads *sthāpayaty agrataḥ* ("places before oneself").',
        refutation: '*Sthāpayaty agrataḥ* refers to conceptual objectification in meditation, not ritual chanting.',
      },
    },
  },
  {
    id: 'yc-q096',
    number: 96,
    tier: 'Expert',
    subfield: 'trisvabhava-three-natures',
    topic: 'Two Components of Parikalpita in Cheng Weishi Lun',
    sourceAnchor: 'Xuanzang, Cheng Weishi Lun Ch. 8',
    stem: 'In *Cheng Weishi Lun* Ch. 8, when analyzing *parikalpita* ("imagination"), how does Xuanzang carefully separate *neng-bianji* (the conceptualizing mental event) from *suo-bianji* (the imputed object/essence)?',
    options: [
      'Both *neng-bianji* and *suo-bianji* are completely non-existent illusions',
      '*Neng-bianji* (the actual conceptualizing act in the 6th and 7th consciousnesses) belongs to *paratantra* (existent dependent mental flow), whereas *suo-bianji* (the imagined real self and real external objects) alone is *parikalpita* (completely non-existent)',
      '*Neng-bianji* is *pariniṣpanna*, while *suo-bianji* is *ālayavijñāna*',
      'Only Dharmapāla uses *suo-bianji*, whereas Vasubandhu never mentioned *vikalpa*',
    ],
    correctIndex: 1,
    correctExplanation:
      'Xuanzang/Dharmapāla (Ch. 8) clarifies a crucial confusion: the *act* of falsely imagining (*neng-bianji*, occurring in *manovijñāna* and *kliṣṭamanas*) is itself a real conditioned cognitive event (*paratantra*); what is *parikalpita* and completely non-existent is *suo-bianji*—the imagined *svabhāva* of self and external objects.',
    teachingTakeaway:
      'Compare a hallucination: the *neurocognitive event of hallucinating* really occurs (*paratantra*), while the *pink elephant* (*suo-bianji* / *parikalpita*) does not exist at all.',
    distractorAnalysis: {
      0: {
        trapName: 'Nihilistic Collapse',
        whyTempting: 'Both terms contain *bianji* (*parikalpa*).',
        refutation: 'If the conceptualizing mind (*neng-bianji*) didn’t exist at all, there could be no delusion or karmic perfuming!',
      },
      2: {
        trapName: 'Ultimate-Delusion Mix-up',
        whyTempting: 'Scrambles technical terms.',
        refutation: 'Deluded conceptualization (*neng-bianji*) can never be *pariniṣpanna*.',
      },
      3: {
        trapName: 'Textual Ignorance',
        whyTempting: 'Attributes everything late to Dharmapāla.',
        refutation: '*Triṃśikā* v. 20 explicitly distinguishes *yena vikalpena* (instrument/agent of imagining) from *yad vastu vikalpyate* (the imagined object).',
      },
    },
  },
  {
    id: 'yc-q097',
    number: 97,
    tier: 'Intermediate',
    subfield: 'trisvabhava-three-natures',
    topic: 'Paratantra as Gold-Bearing Ore',
    sourceAnchor: 'Asaṅga, Mahāyānasaṃgraha 2.29',
    stem: 'In *Mahāyānasaṃgraha* 2.29, why does Asaṅga liken *paratantra-svabhāva* to gold-bearing earth/ore (*suvarṇa-bhūmi*), with *parikalpita* as the dirt and *pariniṣpanna* as the pure gold?',
    options: [
      'Because gold and dirt are physical *paramāṇus* stored inside the heart',
      'Because when purified by wisdom-fire (*nirvikalpa-jñāna*), the *parikalpita* dirt vanishes while *paratantra* does not annihilate into nothingness—its true pure aspect (*pariniṣpanna*) shines forth without duality',
      'Because gold is created out of nothing when dirt is worshipped',
      'Because *pariniṣpanna* is a monetary reward for building monasteries',
    ],
    correctIndex: 1,
    correctExplanation:
      'In MSg 2.29, earth-and-gold ore (*paratantra*) appears as mere dirt when covered by *parikalpita* ignorance; once smelted in the fire of non-conceptual wisdom, the dross (*parikalpita* duality) burns away and pure gold (*pariniṣpanna*) appears—illustrating how *paratantra* is the shared site of both defilement and purification.',
    teachingTakeaway:
      'Notice the dual aspect of *paratantra*: defiled when bound to *parikalpita*, purified when manifesting *pariniṣpanna*.',
    distractorAnalysis: {
      0: {
        trapName: 'Literalist Misreading',
        whyTempting: 'Mentions earth/gold.',
        refutation: 'It is explicitly a *similitude* (*dṛṣṭānta*), not physical geology.',
      },
      2: {
        trapName: 'Ex Nihilo Creation Error',
        whyTempting: 'Misreads smelting.',
        refutation: 'Gold isn’t created out of dirt; smelting *removes impurities* to reveal what was always gold.',
      },
      3: {
        trapName: 'Trivialization Trap',
        whyTempting: 'Pure distractor.',
        refutation: 'Completely misses the soteriological simile.',
      },
    },
  },
  {
    id: 'yc-q098',
    number: 98,
    tier: 'Advanced',
    subfield: 'trisvabhava-three-natures',
    topic: 'Sixteen Aspects of Śūnyatā in Madhyāntavibhāga',
    sourceAnchor: 'Madhyāntavibhāga 1.13–22',
    stem: 'In *Madhyāntavibhāga* 1.13–22, how does Maitreya–Vasubandhu summarize the *characteristics* and *synonymous names* of *śūnyatā* (which corresponds to *pariniṣpanna*)?',
    options: [
      'As *dvayābhāva* (non-existence of duality) and *abhāvasya bhāvaḥ* (the positive existence/fact of that non-existence), synonymous with *tathatā*, *bhūtakoṭi*, *animitta*, *paramārthatā*, and *dharmadhātu*',
      'As the eternal existence of *paramāṇus* and *Īśvara*',
      'As the complete non-existence of *nirvāṇa* and the Four Noble Truths',
      'As a purely linguistic mistake in Pāli grammar',
    ],
    correctIndex: 0,
    correctExplanation:
      '*Madhyāntavibhāga* 1.13–14 defines the characteristic of emptiness (*śūnyatā-lakṣaṇa*) as the non-existence of subject-object duality (*dvayābhāva*) *and* the reality of that very absence (*abhāvasya ca bhāvaḥ*), then equates it (v. 14–15) with *tathatā* (suchness), *bhūtakoṭi* (limit of reality), *animitta* (signless), *paramārthatā* (ultimate), and *dharmadhātu* (expanse of dharmas).',
    teachingTakeaway:
      '"Non-existence of duality, and the positive truth of that non-existence" (*dvayābhāvo hy abhāvasya bhāvaḥ*) is Maitreya’s crispest definition of *pariniṣpanna*.',
    distractorAnalysis: {
      1: {
        trapName: 'Realist-Theistic Mix-up',
        whyTempting: 'Distractor.',
        refutation: 'Completely foreign to *Madhyāntavibhāga*.',
      },
      2: {
        trapName: 'Nihilistic Collapse',
        whyTempting: 'Focuses on *abhāva* ("non-existence").',
        refutation: 'Verse 1.13 explicitly balances *dvayābhāva* with *abhāvasya bhāvaḥ* specifically to block nihilism.',
      },
      3: {
        trapName: 'Grammatical Dismissal',
        whyTempting: 'Pure distractor.',
        refutation: 'MAV treats emptiness as the pinnacle of contemplative reality (*dharmadhātu*).',
      },
    },
  },
  {
    id: 'yc-q099',
    number: 99,
    tier: 'Basic',
    subfield: 'asraya-paravrtti-wisdoms',
    topic: '8 Consciousnesses to 4 Wisdoms Mapping',
    sourceAnchor: 'Mahāyānasūtrālaṅkāra 9.67–76; Cheng Weishi Lun Ch. 10',
    stem: 'Which 1-to-1 correspondence accurately maps the Eight Consciousnesses onto the Four Wisdoms (*catvāri jñānāni*) at *āśraya-parāvṛtti*?',
    options: [
      '8th *Ālaya* → *Ādarśa* (Mirror); 7th *Kliṣṭamanas* → *Samatā* (Equality); 6th *Manovijñāna* → *Pratyavekṣaṇa* (Discerning); 1st–5th Senses → *Kṛtyānuṣṭhāna* (All-Accomplishing)',
      '8th *Ālaya* → *Kṛtyānuṣṭhāna*; 7th *Kliṣṭamanas* → *Ādarśa*; 6th *Manovijñāna* → *Samatā*; 1st–5th Senses → *Pratyavekṣaṇa*',
      '8th *Ālaya* → *Samatā*; 7th *Kliṣṭamanas* → *Pratyavekṣaṇa*; 6th *Manovijñāna* → *Ādarśa*; 1st–5th Senses → *Nirvikalpa*',
      'Only the 6th consciousness transforms into wisdom; the 7th and 8th vanish into blank void',
    ],
    correctIndex: 0,
    correctExplanation:
      'Classical Yogācāra maps: (1) 8th *Ālaya* → *Ādarśa-jñāna* (Great Mirror Wisdom), (2) 7th *Kliṣṭamanas* → *Samatā-jñāna* (Equality Wisdom), (3) 6th *Manovijñāna* → *Pratyavekṣaṇa-jñāna* (Discerning Wisdom), and (4) Five sensory *vijñānas* → *Kṛtyānuṣṭhāna-jñāna* (All-Accomplishing Wisdom).',
    teachingTakeaway:
      'Notice the functional symmetry: root-receptacle → impartial Mirror; ego-divider → Equality; thinker → Discerning; active senses → All-Accomplishing action.',
    distractorAnalysis: {
      1: {
        trapName: 'Rotated Matrix Trap',
        whyTempting: 'Contains all four genuine wisdom names.',
        refutation: 'Mismatches every single consciousness with the wrong wisdom function.',
      },
      2: {
        trapName: 'Partial Rotation Trap',
        whyTempting: 'Close enough to trick rapid readers.',
        refutation: 'Ego-equality (*Samatā*) specifically reverses *kliṣṭamanas* (7th), never *ālaya* (8th).',
      },
      3: {
        trapName: 'Annihilationist Misreading',
        whyTempting: 'Takes *arhattve tad-vyāvṛttiḥ* as annihilation of 7th/8th.',
        refutation: '*Āśraya-parāvṛtti* transforms all eight consciousnesses into the four wisdoms (*zhuanshi chengzhi*).',
      },
    },
  },
  {
    id: 'yc-q100',
    number: 100,
    tier: 'Intermediate',
    subfield: 'asraya-paravrtti-wisdoms',
    topic: 'Samatā-jñāna & Mahākaruṇā',
    sourceAnchor: 'Mahāyānasūtrālaṅkāra 9.70–71; Cheng Weishi Lun Ch. 10',
    stem: 'Why does unconditional great compassion (*mahākaruṇā*) and non-abiding *nirvāṇa* (*apratisṭhita-nirvāṇa*) specifically flow from *Samatā-jñāna* (Wisdom of Equality)?',
    options: [
      'Because *Samatā-jñāna* transforms *kliṣṭamanas*—the very faculty that erected the ego-other divide—revealing the fundamental equality (*samatā*) of self and all sentient beings so the Buddha neither clings to *saṃsāra* nor retreats into selfish quiescence',
      'Because *Samatā-jñāna* suppresses all awareness of suffering beings so the Buddha never feels anything',
      'Because *Samatā-jñāna* arises from transforming the eye-consciousness into an eternal physical eye',
      'Because *Samatā-jñāna* teaches that virtuous and evil actions have identical karmic fruits',
    ],
    correctIndex: 0,
    correctExplanation:
      'Since *kliṣṭamanas* (7th) creates the rigid boundary between "I" and "other," its revolution into *Samatā-jñāna* dissolves self-other dualism, manifesting uncontrived *mahākaruṇā* toward all beings equally and anchoring *apratisṭhita-nirvāṇa* (neither trapped in *saṃsāra* nor withdrawn into solitary peace).',
    teachingTakeaway:
      'Compassion in Yogācāra is structural ego-dismantling: break the 7th consciousness, and *Samatā* empathy flows spontaneously.',
    distractorAnalysis: {
      1: {
        trapName: 'Stoic Apathy Confusion',
        whyTempting: 'Equanimity (*upekṣā*) can sound cold.',
        refutation: '*Samatā-jñāna* is explicitly paired with *mahākaruṇā* (active great compassion) in *Cheng Weishi Lun* Ch. 10.',
      },
      2: {
        trapName: 'Sensory Misattribution',
        whyTempting: 'Wrong consciousness layer.',
        refutation: 'Eye-consciousness transforms into *Kṛtyānuṣṭhāna-jñāna*, not *Samatā*.',
      },
      3: {
        trapName: 'Antinomian Equality Fallacy',
        whyTempting: 'Misreads "equality" as moral relativism.',
        refutation: 'Moral cause-and-effect (*karmaphala*) remains razor-sharp in *Pratyavekṣaṇa-jñāna*; *Samatā* refers to the emptiness-equality of self and others.',
      },
    },
  },
  {
    id: 'yc-q101',
    number: 101,
    tier: 'Intermediate',
    subfield: 'asraya-paravrtti-wisdoms',
    topic: 'Twofold Dauṣṭhulya in Triṃśikā v. 29',
    sourceAnchor: 'Vasubandhu, Triṃśikā v. 29; Sthiramati’s Bhāṣya',
    stem: 'In *Triṃśikā* v. 29 (*āśrayasya parāvṛttir dvidhā dauṣṭhulya-hānitaḥ*), what does *dvidhā dauṣṭhulya* ("twofold coarseness/dysfunction") refer to?',
    options: [
      'Physical aging and physical illness',
      'The latent *bīja*-dysfunctions of the two obscurations: afflictive obscuration (*kleśāvaraṇa*) and cognitive/knowable obscuration (*jñeyāvaraṇa*)',
      'Daytime waking consciousness and nighttime dream consciousness',
      'Earth-element coarseness and water-element fluidity',
    ],
    correctIndex: 1,
    correctExplanation:
      'As Sthiramati and Xuanzang both gloss *Triṃśikā* v. 29, *dvidhā dauṣṭhulya* denotes the deep psychophysical inertia/seeds of *kleśāvaraṇa* (which blocks liberation from rebirth) and *jñeyāvaraṇa* (which blocks non-dual omniscience). Abandoning both realizes *āśraya-parāvṛtti*.',
    teachingTakeaway:
      '*Dauṣṭhulya* is Yogācāra’s phenomenological name for the deep subconscious rigidity that keeps *ālayavijñāna* bound to dualistic habits.',
    distractorAnalysis: {
      0: {
        trapName: 'Medical Literalism',
        whyTempting: '*Dauṣṭhulya* can denote bodily sluggishness in early texts.',
        refutation: 'In *Triṃśikā* v. 29, "twofold" explicitly maps onto the two Mahāyāna obscurations (*kleśa-* and *jñeya-āvaraṇa*).',
      },
      2: {
        trapName: 'Sleep-Wake Dichotomy',
        whyTempting: 'Drawn from *Viṃśatikā* v. 17.',
        refutation: 'Waking and dreaming are not the "twofold *dauṣṭhulya*" abandoned in *Triṃśikā* v. 29.',
      },
      3: {
        trapName: 'Elemental Literalism',
        whyTempting: 'Pure distractor.',
        refutation: 'Physical elements are *rūpa* appearances, not *dauṣṭhulya*.',
      },
    },
  },
  {
    id: 'yc-q102',
    number: 102,
    tier: 'Advanced',
    subfield: 'asraya-paravrtti-wisdoms',
    topic: 'Timing of the Four Wisdoms (Cheng Weishi Lun Ch. 10)',
    sourceAnchor: 'Xuanzang, Cheng Weishi Lun Ch. 10',
    stem: 'According to Dharmapāla–Xuanzang in *Cheng Weishi Lun* Ch. 10, which two wisdoms first begin arising intermittently at *darśana-mārga* (1st *bhūmi*), and which two arise *only* at full Buddhahood (*vajropama-samādhi*)?',
    options: [
      '*Ādarśa* and *Kṛtyānuṣṭhāna* arise at 1st *bhūmi*; *Samatā* and *Pratyavekṣaṇa* wait until Buddhahood',
      '*Pratyavekṣaṇa* (6th) and *Samatā* (7th) begin manifesting from the 1st *bhūmi* onward; *Ādarśa* (8th) and *Kṛtyānuṣṭhāna* (1st–5th) arise only at full Buddhahood',
      'All four wisdoms arise completely at the 1st *bhūmi* with zero subsequent growth',
      'All four wisdoms arise only after physical death (*parinirvāṇa*) with zero manifestation during life',
    ],
    correctIndex: 1,
    correctExplanation:
      'In *Cheng Weishi Lun* Ch. 10, the 6th and 7th consciousnesses can enter non-conceptual realization during *darśana-mārga* (1st *bhūmi*), allowing *Pratyavekṣaṇa* and *Samatā* to manifest intermittently (and continuously from 8th *bhūmi* onward). By contrast, *Ādarśa* (8th) and *Kṛtyānuṣṭhāna* (dependent on physical sense-organs purified from *āsrava* karma) manifest only upon destroying the final *bījas* at Buddhahood.',
    teachingTakeaway:
      'Think of the outer/mid layers (6th/7th) shifting first during path-equipoise, while the deepest root (*ālaya*) and its karmic sense-organs wait for the Diamond-like Samādhi.',
    distractorAnalysis: {
      0: {
        trapName: 'Timeline Inversion',
        whyTempting: 'Swaps the two pairs cleanly.',
        refutation: 'As long as *ālayavijñāna* still carries *vipāka* seeds on *bhūmis* 1–10, *Ādarśa-jñāna* cannot yet replace it.',
      },
      2: {
        trapName: 'Sudden-Perfection Conflation',
        whyTempting: 'Chan sudden-enlightenment rhetoric sometimes blurs *bhūmi* stages.',
        refutation: 'Indian/Faxiang Yogācāra preserves strict gradual *bhūmi* maturation across three *asaṃkhyeya* eons.',
      },
      3: {
        trapName: 'Post-Mortem Nirvāṇa Error',
        whyTempting: 'Confuses *nirupadhiśeṣa* with Buddhahood.',
        refutation: 'Śākyamuni taught the Dharma for 45 years *after* enlightenment via the Four Wisdoms.',
      },
    },
  },
  {
    id: 'yc-q103',
    number: 103,
    tier: 'Expert',
    subfield: 'asraya-paravrtti-wisdoms',
    topic: 'Svasaṃvitti and Trikāya Mapping',
    sourceAnchor: 'Mahāyānasaṃgraha Ch. 10; Cheng Weishi Lun Ch. 10',
    stem: 'How does *Cheng Weishi Lun* Ch. 10 correlate the Four Wisdoms with the Three Bodies (*Trikāya*) of a Buddha?',
    options: [
      '*Ādarśa-jñāna* grounds *Svābhāvika/Dharmakāya* (and reflects *Saṃbhogakāya*); *Samatā* and *Pratyavekṣaṇa* manifest *Saṃbhogakāya* (self- and other-enjoyment); *Kṛtyānuṣṭhāna* manifests *Nirmāṇakāya* emanations',
      'All four wisdoms map exclusively onto *Nirmāṇakāya* while *Dharmakāya* has zero wisdom',
      '*Kṛtyānuṣṭhāna* is *Dharmakāya*, while *Ādarśa* is *Nirmāṇakāya*',
      'Yogācāra rejects *Trikāya* completely as a Hīnayāna error',
    ],
    correctIndex: 0,
    correctExplanation:
      'In *Cheng Weishi Lun* Ch. 10 (and *Buddhabhūmyupadeśa*): *Tathatā* purified is *Svābhāvikakāya* (*Dharmakāya*); *Ādarśa-jñāna* serves as the mirror-root of *Dharmakāya* wisdoms and *Svasaṃbhogakāya*; *Samatā* and *Pratyavekṣaṇa* project *Parasaṃbhogakāya* teaching-fields for Bodhisattvas; and *Kṛtyānuṣṭhāna* displays *Nirmāṇakāya* manifestations for ordinary beings.',
    teachingTakeaway:
      'Depth of wisdom matches audience capacity: *Ādarśa* (essence) → *Samatā/Pratyavekṣaṇa* (Bodhisattvas in Pure Lands) → *Kṛtyānuṣṭhāna* (ordinary worldlings).',
    distractorAnalysis: {
      1: {
        trapName: 'Apophatic Dharmakāya Trap',
        whyTempting: 'Sometimes *Dharmakāya* is equated purely with silent *tathatā*.',
        refutation: 'Yogācāra explicitly includes *anāsrava-jñāna* (specifically *Ādarśa-jñāna* and the Four Wisdoms in *Svābhāvika/Svasaṃbhoga*) within Buddhahood’s *Dharmakāya* spectrum.',
      },
      2: {
        trapName: 'Inverted Kāya–Jñāna Pairing',
        whyTempting: 'Reverses root and emanation.',
        refutation: 'Sensory activity (*Kṛtyānuṣṭhāna*) manifestly belongs to *Nirmāṇakāya* historical/miraculous deeds, not *Dharmakāya*.',
      },
      3: {
        trapName: 'Trikāya Denial Error',
        whyTempting: 'Pure distractor.',
        refutation: 'Yogācāra (*Mahāyānasaṃgraha* Ch. 10, *Suvarṇaprabhāsa*, *MSA*) is literally the principal systematizer of classical *Trikāya* doctrine.',
      },
    },
  },
  {
    id: 'yc-q104',
    number: 104,
    tier: 'Basic',
    subfield: 'sakara-vs-nirakara',
    topic: 'Dharmapāla vs. Sthiramati Core Divide',
    sourceAnchor: 'Sthiramati, Triṃśikābhāṣya; Xuanzang, Cheng Weishi Lun Ch. 2',
    stem: 'What is the fundamental disagreement between Dharmapāla (*Cheng Weishi Lun*) and Sthiramati (*Triṃśikābhāṣya*) regarding the structure of a momentary cognition?',
    options: [
      'Dharmapāla affirms external physical atoms whereas Sthiramati denies them',
      'Dharmapāla analyzes every cognition into four *bhāgas* (*nimitta, darśana, svasaṃvitti, svasaṃvitti-saṃvitti*) where *nimitta* and *darśana* are real dependent aspects (*paratantra*); Sthiramati holds a single-part (*ekabhāga*) view where the subject-object *nimitta/darśana* split is wholly unreal (*parikalpita*)',
      'Sthiramati posited twelve consciousnesses while Dharmapāla posited only one',
      'Dharmapāla translated into Tibetan while Sthiramati wrote originally in Classical Chinese',
    ],
    correctIndex: 1,
    correctExplanation:
      'In *Cheng Weishi Lun* Ch. 2’s survey of the ten *Triṃśikā* commentators, Dharmapāla (4 parts) maintains that *nimitta* (object-image) and *darśana* (subject-gaze) genuinely arise in *paratantra* (making him *sākāra*), whereas Sthiramati (*ekabhāga*, 1 part) declares both *nimitta* and *darśana* to be unreal *parikalpita* projections atop unified *svasaṃvitti*.',
    teachingTakeaway:
      'Dharmapāla (4 parts, *nimitta/darśana* = *paratantra*) vs. Sthiramati (1 part, *nimitta/darśana* = *parikalpita*) is the foundational intra-Yogācāra divide.',
    distractorAnalysis: {
      0: {
        trapName: 'Externalism Charge',
        whyTempting: 'Dharmapāla’s *nimitta-bhāga* sounds external.',
        refutation: 'Both Dharmapāla and Sthiramati are thoroughgoing Yogācārins rejecting mind-independent physical atoms; *nimitta-bhāga* is *internal* to consciousness.',
      },
      2: {
        trapName: 'Consciousness-Count Fabrication',
        whyTempting: 'Paramārtha famously added a 9th consciousness.',
        refutation: 'Both Dharmapāla and Sthiramati uphold the classical 8-consciousness model of *Triṃśikā*.',
      },
      3: {
        trapName: 'Linguistic/Historical Fabrication',
        whyTempting: 'Xuanzang compiled Dharmapāla in Chinese.',
        refutation: 'Both Dharmapāla (Nālandā) and Sthiramati (Valabhī) were 6th-century Indian Sanskrit commentators.',
      },
    },
  },
  {
    id: 'yc-q105',
    number: 105,
    tier: 'Intermediate',
    subfield: 'sakara-vs-nirakara',
    topic: 'Paramārtha’s Amalavijñāna',
    sourceAnchor: 'Paramārtha, Jueding zang lun (T1584); Xuanzang, Cheng Weishi Lun Ch. 3',
    stem: 'How does Paramārtha’s (6th c. China) doctrine of *amalavijñāna* ("immaculate consciousness") diverge from Xuanzang’s 7th-century Faxiang orthodoxy?',
    options: [
      'Paramārtha treats *amalavijñāna* as a ninth, unconditioned pure consciousness (*tathatā* / *pariniṣpanna*) unveiled when the impure-mixed *ālayavijñāna* ceases, whereas Xuanzang insists there are only eight consciousnesses and *amala* merely names the transformed state of the eighth (*ādarśa-jñāna*)',
      'Paramārtha treats *amalavijñāna* as an unwholesome demon blocking enlightenment',
      'Xuanzang posited eleven consciousnesses while Paramārtha posited only six',
      'Both agreed completely on nine consciousnesses and *amalavijñāna* as a distinct ninth faculty',
    ],
    correctIndex: 0,
    correctExplanation:
      'Paramārtha (Shelun tradition) fused Yogācāra with *Tathāgatagarbha*, viewing *ālaya* as a truth-delusion mixture (*zhenwang hehe*) that dissolves so the ninth *amalavijñāna* shines forth. Xuanzang’s *Cheng Weishi Lun* explicitly rejects a separate 9th consciousness, maintaining *ālayavijñāna* is purely conditioned and *amala* simply designates the 8th consciousness after *āśraya-parāvṛtti*.',
    teachingTakeaway:
      'Paramārtha’s 9th consciousness (*Shelun* / *Tathāgatagarbha* bridge) vs. Xuanzang’s strict 8th consciousness (*Faxiang*) marks the watershed of Chinese Yogācāra.',
    distractorAnalysis: {
      1: {
        trapName: 'Etymological Inversion',
        whyTempting: 'Pure distractor.',
        refutation: '*A-mala* literally means "stainless/immaculate," the exact opposite of an evil demon.',
      },
      2: {
        trapName: 'Number Fabrication',
        whyTempting: 'Tests exact counts.',
        refutation: 'Xuanzang steadfastly defends eight consciousnesses; Paramārtha adds the ninth (*amala*).',
      },
      3: {
        trapName: 'False Consensus Error',
        whyTempting: 'Both translated *Mahāyānasaṃgraha*.',
        refutation: 'Xuanzang explicitly criticized Paramārtha’s Shelun innovations in *Cheng Weishi Lun* and his new translations.',
      },
    },
  },
  {
    id: 'yc-q106',
    number: 106,
    tier: 'Advanced',
    subfield: 'sakara-vs-nirakara',
    topic: 'Dignāga’s 3-Part vs. Dharmapāla’s 4-Part Model',
    sourceAnchor: 'Cheng Weishi Lun Ch. 2 (Nanda, Dignāga, Dharmapāla)',
    stem: 'In *Cheng Weishi Lun* Ch. 2, why does Dharmapāla add a fourth division (*svasaṃvitti-saṃvitti-bhāga*, witnessing of self-witnessing) to Dignāga’s three-part consciousness model without falling into infinite regress?',
    options: [
      'Because the 4th part is an external physical mirror outside consciousness',
      'Because the 3rd part (*svasaṃvitti*) needs an internal verifier just as the 2nd part (*darśana*) did, yet the 3rd and 4th divisions reciprocally verify each other (*anyonyapramāṇa*) in the same moment—closing the loop without needing a 5th part',
      'Because Dharmapāla admits an infinite tower of witnessing parts (*5th, 6th, 7th...*) exists in every instant',
      'Because the 4th part is actually *ālayavijñāna* verifying *kliṣṭamanas*',
    ],
    correctIndex: 1,
    correctExplanation:
      'Dharmapāla argues: if *darśana* (2nd) requires *svasaṃvitti* (3rd) as its result/verifier (*pramāṇa-phala*), then by parity *svasaṃvitti* (3rd) requires *svasaṃvitti-saṃvitti* (4th) as *its* verifier. However, unlike *darśana* (which looks outward at *nimitta* and cannot turn back on itself), the 3rd and 4th are both inward-reflexive and mutually certify each other simultaneously, halting regress at four.',
    teachingTakeaway:
      'Notice the symmetry-breaker: 2nd faces outward (1st) so it can’t self-verify; 3rd and 4th both face inward, forming a closed reflexive dyad.',
    distractorAnalysis: {
      0: {
        trapName: 'Externalist Intrusion',
        whyTempting: 'Uses mirror imagery.',
        refutation: 'All four *bhāgas* are internal functional aspects of a single momentary *vijñāna*.',
      },
      2: {
        trapName: 'Infinite Regress Concession',
        whyTempting: 'Critics (like Candrakīrti) charge *svasaṃvitti* entails infinite regress.',
        refutation: 'Dharmapāla specifically engineered the mutual 3rd↔4th closure to *block* infinite regress (*anavasthā*).',
      },
      3: {
        trapName: 'Layer-Part Conflation',
        whyTempting: 'Confuses the *8 consciousnesses* with the *4 parts* of *each* consciousness.',
        refutation: 'Every single one of the eight consciousnesses (including *ālaya* and eye-consciousness) possesses all four *bhāgas* in Dharmapāla’s system.',
      },
    },
  },
  {
    id: 'yc-q107',
    number: 107,
    tier: 'Expert',
    subfield: 'sakara-vs-nirakara',
    topic: 'Satyākāravāda vs. Alīkākāravāda Mereological Debate',
    sourceAnchor: 'Jñānaśrīmitra, Sākārasiddhiśāstra; Ratnākaraśānti, Prajñāpāramitopadeśa',
    stem: 'How does the late Indian *Alīkākāravādin* (*Nirākāravādin*) Ratnākaraśānti turn Vasubandhu’s own mereological *one-vs.-many* razor against *Satyākāravāda* (e.g., Jñānaśrīmitra’s *citra-advaita*)?',
    options: [
      'He argues that if variegated phenomenal *ākāras* (e.g., blue on the left and yellow on the right) were *real* features of one non-dual consciousness, that single consciousness would either split into spatial parts or contradict itself—proving all *ākāras* are false illusions (*alīka*) upon pure *prakāśa-mātra*',
      'He argues that physical *paramāṇus* really exist after all and explain blue and yellow',
      'He claims *citra-advaita* proves there are no colors in dreams',
      'He uses the argument to defend Dharmapāla’s *pañca-gotra* theory',
    ],
    correctIndex: 0,
    correctExplanation:
      '*Satyākāravādins* hold that a variegated visual field (*citra*) is a real, undivided non-dual modification of awareness (*citra-advaita*). Ratnākaraśānti applies *ekānekaviyoga* (the exact mereological razor Vasubandhu used against atoms in *Viṃśatikā*): a unitary, partless awareness cannot *really* possess multiple spatially arrayed aspects—therefore *ākāras* are strictly *alīka* (false appearances), leaving ultimate mind *nirākāra* (*prakāśa-mātra*).',
    teachingTakeaway:
      'Watch the historical irony: the exact anti-atomist geometry Vasubandhu used against realists is turned inward by *Alīkākāravādins* against *Satyākāravāda* mental mosaics!',
    distractorAnalysis: {
      1: {
        trapName: 'Realist U-Turn',
        whyTempting: 'Both mention *paramāṇu* logic.',
        refutation: 'Ratnākaraśānti completely rejects external physical atoms; he rejects *both* external matter and real internal *ākāras*.',
      },
      2: {
        trapName: 'Phenomenal Denial Error',
        whyTempting: 'Assumes *alīka* means "nothing appears."',
        refutation: 'Colors undeniably *appear* conventionally (*pratibhāsa*); *Alīkākāra* denies their *ultimate/real* status as genuine properties of luminous awareness.',
      },
      3: {
        trapName: 'Unrelated Issue Mix-up',
        whyTempting: 'Both are intra-Yogācāra debates.',
        refutation: '*Pañca-gotra* concerns seed determinism in Faxiang; Ratnākaraśānti’s debate concerns *ākāra* ontology in late Pāla India.',
      },
    },
  },
  {
    id: 'yc-q108',
    number: 108,
    tier: 'Intermediate',
    subfield: 'samdhinirmocana-three-turnings',
    topic: 'Saṃdhinirmocana Audience of the Three Turnings',
    sourceAnchor: 'Saṃdhinirmocana Sūtra Ch. 7',
    stem: 'In *Saṃdhinirmocana Sūtra* Ch. 7, to which respective audiences are the First, Second, and Third Turnings of the Dharma Wheel addressed?',
    options: [
      'First → Bodhisattvas; Second → Devas; Third → Śrāvakas',
      'First → Adherents of the Śrāvakayāna (teaching Four Noble Truths); Second → Adherents of the Mahāyāna (teaching universal *niḥsvabhāvatā* implicitly); Third → Adherents of *all* vehicles (explicitly elucidating the Three Natures with *niravakāśa* finality)',
      'First → Lay householders; Second → Forest hermits; Third → Only Buddhas',
      'All three turnings were spoken simultaneously in a single silent gesture at Bodh Gayā',
    ],
    correctIndex: 1,
    correctExplanation:
      '*Saṃdhinirmocana* Ch. 7 explicitly specifies: First Turning at Deer Park for Śrāvakayāna adherents; Second Turning on Mahāyāna universal emptiness (*niḥsvabhāvatā*) for Mahāyāna adherents yet *sa-uttara*/*neyārtha*; Third Turning for *sarvayāna-samprasthita* (all vehicles) cleanly articulating the Three Natures so no pretext for nihilism or conflict remains.',
    teachingTakeaway:
      'Notice the universalist claim of the Third Turning: *sarvayāna-samprasthita* ("those set out on all vehicles"), unifying Śrāvakayāna and Mahāyāna under one definitive hermeneutic.',
    distractorAnalysis: {
      0: {
        trapName: 'Reversed Audience Order',
        whyTempting: 'Scrambles the sequence.',
        refutation: 'The First Turning at Deer Park was unambiguously directed to the five Śrāvakas.',
      },
      2: {
        trapName: 'Sociological Fabrication',
        whyTempting: 'Sounds plausible as social distinction.',
        refutation: 'The sūtra classifies audiences by *yāna* (vehicle), not monastic vs. lay status.',
      },
      3: {
        trapName: 'Huayan / Avataṃsaka Confabulation',
        whyTempting: '*Avataṃsaka* teaches timeless simultaneous preaching after enlightenment.',
        refutation: '*Saṃdhinirmocana* Ch. 7 narrates three *sequential* historical-doctrinal Turnings (*prathama, dvitīya, tṛtīya*).',
      },
    },
  },
  {
    id: 'yc-q109',
    number: 109,
    tier: 'Advanced',
    subfield: 'samdhinirmocana-three-turnings',
    topic: 'Six Synonyms & Eight Similes in Saṃdhinirmocana',
    sourceAnchor: 'Saṃdhinirmocana Sūtra Ch. 6–7',
    stem: 'In *Saṃdhinirmocana Sūtra* Ch. 6, how does the simile of a clear crystal (*sphaṭika*) colored by blue, red, or yellow dyes illustrate the Three Natures?',
    options: [
      'The crystal is eternal *Ātman* and the dyes are physical atoms',
      'The transparent crystal itself is *paratantra* (which takes on apparent hues), the mistaken belief that the crystal *intrinsically is* blue or red sapphire is *parikalpita*, and the crystal’s pure freedom from intrinsic dye-hood is *pariniṣpanna*',
      'The dyes are *pariniṣpanna*, while the crystal is *parikalpita*',
      'Breaking the crystal into powder symbolizes *ālayavijñāna*',
    ],
    correctIndex: 1,
    correctExplanation:
      '*Saṃdhinirmocana* Ch. 6 compares *paratantra* to a clear crystal (*sphaṭika*) resting on colored cloth: ignorant viewers mistake the crystal for an intrinsically blue sapphire or ruby (*parikalpita*), whereas realizing the crystal is completely devoid of intrinsic blueness/redness reveals *pariniṣpanna*.',
    teachingTakeaway:
      'Alongside TSN’s magician-elephant, *Saṃdhinirmocana* Ch. 6’s crystal-on-cloth is the canonical scriptural simile for *Trisvabhāva*.',
    distractorAnalysis: {
      0: {
        trapName: 'Substantialist Misreading',
        whyTempting: 'Crystal sounds solid and permanent.',
        refutation: 'In *Saṃdhinirmocana*, the crystal models *dependent paratantra*, not a permanent *Ātman*.',
      },
      2: {
        trapName: 'Inverted Simile Mapping',
        whyTempting: 'Swaps crystal and dye.',
        refutation: 'Mistaken intrinsic dye-ness is *parikalpita*, never *pariniṣpanna*.',
      },
      3: {
        trapName: 'Atomist Interpolation',
        whyTempting: 'Powder suggests *paramāṇu*.',
        refutation: 'Crushing the crystal appears nowhere in *Saṃdhinirmocana* Ch. 6.',
      },
    },
  },
  {
    id: 'yc-q110',
    number: 110,
    tier: 'Expert',
    subfield: 'samdhinirmocana-three-turnings',
    topic: 'Paramārtha as Ineffable Non-Duality (Ch. 2)',
    sourceAnchor: 'Saṃdhinirmocana Sūtra Ch. 2–3',
    stem: 'In the opening philosophical chapters (*Chs. 2–4*) of the *Saṃdhinirmocana Sūtra*, what two defining characteristics mark *paramārtha* (ultimate truth) in relation to conditioned phenomena (*saṃskāra*)?',
    options: [
      'It is completely identical to *saṃskāras* and fully expressible in syllogisms',
      'It is *anabhilāpya* (inexpressible by conceptual words), *advaya* (non-dual), transcends *tarka* (discursive reasoning), and is neither identical with nor different from *saṃskāras* (*na ekatvaṃ na pṛthaktvam*)',
      'It is a separate physical heaven located above the Akaniṣṭha realm',
      'It is known exclusively by *kliṣṭamanas* during dreamless sleep',
    ],
    correctIndex: 1,
    correctExplanation:
      'Before Ch. 5 introduces *ādāna-vijñāna* and Ch. 6–7 introduce *trisvabhāva*, Chs. 2–4 (*Dharmodgata*, *Suviśuddhamati*, *Subhūti*) establish *paramārtha* as *anabhilāpya* (beyond linguistic designation), *tarka-atīta* (beyond inferential conjecture), and *neither identical with nor different from* conditioned phenomena (*naivaikatvaṃ na pṛthaktvam*).',
    teachingTakeaway:
      'Chs. 2–4 lay the apophatic *Madhyamaka*-compatible foundation of *Saṃdhinirmocana* before Chs. 5–7 build Yogācāra’s constructive psychology and hermeneutics.',
    distractorAnalysis: {
      0: {
        trapName: 'Rationalist Overreach',
        whyTempting: 'Later Pramāṇa values *tarka* / *anumāna*.',
        refutation: 'Ch. 2 explicitly states *paramārtha* is *atarkāvacara* (beyond the sphere of discursive reasoning).',
      },
      2: {
        trapName: 'Cosmological Reification',
        whyTempting: 'Pure Land / *Saṃbhogakāya* imagery.',
        refutation: 'Ch. 3 rigorously refutes treating *paramārtha* as a spatially separate thing.',
      },
      3: {
        trapName: '7th Consciousness Confusion',
        whyTempting: 'Distractor.',
        refutation: '*Kliṣṭamanas* is ego-delusion, incapable of knowing *paramārtha*.',
      },
    },
  },
  {
    id: 'yc-q111',
    number: 111,
    tier: 'Intermediate',
    subfield: 'maitreya-asanga-corpus',
    topic: 'Śruta-vāsanā (Seeds of Hearing the Dharma)',
    sourceAnchor: 'Asaṅga, Mahāyānasaṃgraha 1.45–48',
    stem: 'In *Mahāyānasaṃgraha* 1.45–48, how does Asaṅga explain the puzzle of how a defiled mind steeped in *saṃsāra* can ever give rise to *lokottara-citta* (supramundane awakened wisdom)?',
    options: [
      'Through *śruta-vāsanā*—impressions left by hearing the pure Dharma flowing out from the pure *Dharmadhātu* (*dharmadhātu-niṣyanda*), which lodge alongside *ālaya* without belonging to *ālaya*’s defiled essence, functioning as a counteractive *bīja* for *nirvikalpa-jñāna*',
      'By waiting passively until *ālayavijñāna* spontaneously turns wholesome by pure chance',
      'Through *kleśas* mutating into *prajñā* without any external Dharma-instruction',
      'By consuming enchanted elixirs prescribed in Vedic Āyurveda',
    ],
    correctIndex: 0,
    correctExplanation:
      'Asaṅga’s *śruta-vāsanā* (熏習 / listening-perfuming) theory in MSg 1.45–48 is a masterstroke: hearing authentic Mahāyāna teachings (which flow from the Buddha’s realized *Dharmadhātu*, *dharmadhātu-niṣyanda*) plants pure *śruta-vāsanā* seeds that coexist inside the mind-stream like water-and-milk with *ālaya*, acting as the indispensable causal condition for supramundane insight.',
    teachingTakeaway:
      '*Śruta-vāsanā* resolves the *paradox of awakening* before Dharmapāla’s innate *anāsrava-bīja* theory: the pure *Dharmadhātu* reaches into *saṃsāra* via Dharma-hearing!',
    distractorAnalysis: {
      1: {
        trapName: 'Accidentalism Error',
        whyTempting: 'Ignores causal conditions.',
        refutation: 'Asaṅga explicitly asks how *lokottara* can arise *hetutaḥ* (from a valid cause), rejecting uncaused chance.',
      },
      2: {
        trapName: 'Solipsistic Awakening Trap',
        whyTempting: 'Forgets the role of *parataḥ ghoṣa* (hearing Dharma from another).',
        refutation: 'MSg 1.45 emphasizes that without *śruta-vāsanā* from *dharmadhātu-niṣyanda*, supramundane mind cannot arise.',
      },
      3: {
        trapName: 'Heterodox Fabrication',
        whyTempting: 'Distractor.',
        refutation: 'Wholly alien to Asaṅga.',
      },
    },
  },
  {
    id: 'yc-q112',
    number: 112,
    tier: 'Advanced',
    subfield: 'maitreya-asanga-corpus',
    topic: 'Madhyāntavibhāga 1.6 Two-Step Yogic Non-Apprehension',
    sourceAnchor: 'Madhyāntavibhāga 1.6–7 & Vasubandhu’s Bhāṣya',
    stem: 'In *Madhyāntavibhāga* 1.6, what is the exact two-step logical/contemplative method by which a yogin transcends both external realism and subjective idealism?',
    options: [
      'Step 1: Affirm external atoms; Step 2: Affirm an eternal *Ātman*',
      'Step 1: Relying on *upalabdhi* (apprehension of *vijñaptimātra*), one generates *anupalabdhi* (non-apprehension of external objects); Step 2: Relying on that *anupalabdhi* of objects, one generates *anupalabdhi* of the apprehending mind itself',
      'Step 1: Suppress breathing for an hour; Step 2: Memorize the 75 Vaibhāṣika dharmas',
      'Step 1: Deny *paratantra*; Step 2: Worship *parikalpita*',
    ],
    correctIndex: 1,
    correctExplanation:
      'MAV 1.6 (*upalabdhiṃ samāśritya nopalabdhiḥ prajāyate / nopalabdhiṃ samāśritya nopalabdhiḥ prajāyate*) charts a crisp dialectical ascent: (1) realizing objects are *vijñaptimātra* removes apprehension of external objects (*grāhya*); (2) recognizing there is no *grāhya* removes any correlative apprehending mind (*grāhaka*), leaving non-dual *samatā* (v. 7).',
    teachingTakeaway:
      'Memorize MAV 1.6’s double *nopalabdhi* ("non-apprehension"): *upalabdhi* (mind-only) → *anupalabdhi* (no object) → *anupalabdhi* (no subject).',
    distractorAnalysis: {
      0: {
        trapName: 'Realist-Ātman Inversion',
        whyTempting: 'Distractor.',
        refutation: 'Completely opposite to MAV’s anti-dualist goal.',
      },
      2: {
        trapName: 'Hatha/Abhidharma Confusion',
        whyTempting: 'Mixes unrelated practices.',
        refutation: 'MAV 1.6 is a cognitive-phenomenological ascent, not breath-retention or Vaibhāṣika listing.',
      },
      3: {
        trapName: 'Three-Natures Sabotage',
        whyTempting: 'Scrambles *Trisvabhāva*.',
        refutation: 'One never worships *parikalpita* or denies dependent *paratantra*.',
      },
    },
  },
  {
    id: 'yc-q113',
    number: 113,
    tier: 'Basic',
    subfield: 'maitreya-asanga-corpus',
    topic: 'Etymology and Root Meaning of "Yogācāra"',
    sourceAnchor: 'Yogācārabhūmiśāstra; Saṃdhinirmocana Sūtra',
    stem: 'Why was the school of Maitreya, Asaṅga, and Vasubandhu historically named *Yogācāra* alongside *Vijñānavāda* / *Vijñaptimātravāda*?',
    options: [
      'Because it focused exclusively on physical acrobatic postures (*āsanas*)',
      'Because it emerged from meditation masters ("practitioners of spiritual discipline/yoga," *yogācāra*) compiling systematic contemplative manuals (*Yogācārabhūmi*) before formalizing their meditative insights into *vijñaptimātra* epistemology',
      'Because its founder’s personal family name was Yoga',
      'Because it was a sub-sect of Patañjali’s Hindu Yoga school',
    ],
    correctIndex: 1,
    correctExplanation:
      'Long before *Vijñānavāda* became a polemical label, early Sarvāstivāda/Mahāyāna meditation specialists were called *yogācāras* ("practitioners of meditative *yoga*"). Their monumental compendium, the *Yogācārabhūmi* ("Levels of Yoga Practice"), synthesized contemplative *bhūmis* from which *ālayavijñāna* and *vijñaptimātra* emerged.',
    teachingTakeaway:
      'Never reduce Yogācāra to mere academic idealism: *practice* (*yogācāra*, 瑜伽行) came first, and *theory* (*vijñaptimātra*, 唯識) grew out of *samādhi* observation.',
    distractorAnalysis: {
      0: {
        trapName: 'Modern Posture-Yoga Anachronism',
        whyTempting: 'Modern English "yoga" evokes *haṭha-yoga* postures.',
        refutation: 'Buddhist *yoga* in *Yogācārabhūmi* denotes *śamatha–vipaśyanā*, *dhyāna*, and *bodhisattva* contemplative cultivation.',
      },
      2: {
        trapName: 'Biographical Fabrication',
        whyTempting: 'Pure distractor.',
        refutation: 'No founder was named Yoga.',
      },
      3: {
        trapName: 'Hindu-Buddhist Conflation',
        whyTempting: 'Patañjali’s *Yogasūtra* shares vocabulary like *vṛtti*, *kleśa*, *vāsanā*, and *samādhi*.',
        refutation: 'Despite shared Indian contemplative terminology (and mutual influence), Buddhist Yogācāra strictly rejects Patañjali’s eternal *Puruṣa* and *Īśvara*.',
      },
    },
  },
  {
    id: 'yc-q114',
    number: 114,
    tier: 'Expert',
    subfield: 'maitreya-asanga-corpus',
    topic: 'Mahāyānasūtrālaṅkāra on Nirvikalpa-jñāna & Buddhahood',
    sourceAnchor: 'Mahāyānasūtrālaṅkāra Ch. 9 & Ch. 11',
    stem: 'In *Mahāyānasūtrālaṅkāra* Ch. 9, how does Maitreya–Asaṅga describe the *vastness* and *impartiality* of awakened *āśraya-parāvṛtti* without reifying an eternal personal soul?',
    options: [
      'By declaring all Buddhas merge numerically into one undifferentiated Hindu *Brahman*',
      'By describing Buddhahood as *buddhānām anāsrava-dhātu*—a purified, unobstructed sphere of non-dual wisdoms where Buddhas neither merge into one numeric ego nor remain divided by *kliṣṭamanas* self-boundaries (*eka-kāryatva* without numeric monism)',
      'By claiming Buddhas cease to exist completely like an extinguished candle with zero activity',
      'By stating Buddhas still possess *kliṣṭamanas* in order to recognize individual disciples',
    ],
    correctIndex: 1,
    correctExplanation:
      'In MSA 9.26–36 and 9.67–76 (and *Cheng Weishi Lun* Ch. 10), Buddhas share identical *Dharmatā*/*Tathatā* and unified compassionate intent (*samānāśaya*), yet each Buddha’s own *āśraya-parāvṛtti* continuum of Four Wisdoms remains distinct (*na ekaḥ*, avoiding numeric monism) while acting harmoniously without ego-division (*na nānā* in *dharmakāya*).',
    teachingTakeaway:
      'MSA Ch. 9 threads a razor’s edge: Buddhas aren’t numerically collapsed into one cosmic *Brahman*, yet without *kliṣṭamanas* there is zero egoistic separation between them.',
    distractorAnalysis: {
      0: {
        trapName: 'Advaita Monism Merge',
        whyTempting: 'All Buddhas sharing one *Dharmakāya* sounds like numeric fusion into *Brahman*.',
        refutation: 'Yogācāra explicitly clarifies *svasantāna-pariṇāma*: distinct purified mind-streams attain parallel *anāsrava* realization rather than collapsing into a single numeric soul.',
      },
      2: {
        trapName: 'Extinction Caricature',
        whyTempting: 'Early *nirupadhiśeṣa* analogies.',
        refutation: 'MSA Ch. 9 exhaustively celebrates the ceaseless *Trikāya* and Four Wisdoms activity of Buddhas.',
      },
      3: {
        trapName: 'Kliṣṭamanas Retention Error',
        whyTempting: 'Thinks distinguishing disciples requires ego-mentation.',
        refutation: 'Skillful discernment belongs to *Pratyavekṣaṇa-jñāna* (transformed 6th), whereas *kliṣṭamanas* is wholly transformed into *Samatā-jñāna*.',
      },
    },
  },
  {
    id: 'yc-q115',
    number: 115,
    tier: 'Intermediate',
    subfield: 'maitreya-asanga-corpus',
    topic: 'Sixteen-Verse Summary in Mahāyānasaṃgraha Ch. 3',
    sourceAnchor: 'Asaṅga, Mahāyānasaṃgraha Ch. 3',
    stem: 'In *Mahāyānasaṃgraha* Ch. 3 (*Entering the Characteristics of Knowables*), what meditative sequence moves a Bodhisattva through the Four Investigations (*paryeṣaṇā*) and Four Exact Comprehensions (*yathābhūta-parijñāna*)?',
    options: [
      'Investigating *name* (*nāma*), *thing* (*vastu*), *intrinsic essence* (*svabhāva*), and *qualities* (*viśeṣa*) as mere conceptual *prajñapti* / *vijñaptimātra*, thereby transcending *grāhya* and *grāhaka* in non-conceptual *darśana-mārga*',
      'Investigating earth, water, fire, and air as permanent *paramāṇus*',
      'Memorizing four grammatical declensions in Sanskrit without meditation',
      'Rejecting *ālayavijñāna* in favor of *bhavaṅga*',
    ],
    correctIndex: 0,
    correctExplanation:
      'The Four *Paryeṣaṇās* (*nāma*, *vastu*, *svabhāva-prajñapti*, *viśeṣa-prajñapti*) and Four *Yathābhūta-parijñānas* (systematized across *Bodhisattvabhūmi*, *Mahāyānasaṃgraha* Ch. 3, and *Madhyāntavibhāga*) deconstruct the linguistic illusion that names correspond to mind-independent things, preparing the *Prayoga-mārga* breakthrough into *Darśana-mārga*.',
    teachingTakeaway:
      'In Yogācāra praxis, *deconstructing language–object correspondence* (*nāma–vastu*) is a formal meditation stage (*prayoga-mārga*), not merely semantics.',
    distractorAnalysis: {
      1: {
        trapName: 'Atomist Inversion',
        whyTempting: 'Four great elements are a common meditation (*dhātu-vavatthāna*).',
        refutation: 'The *paryeṣaṇās* specifically target *nominal-essentialist* reification (*nāma-vastu-svabhāva-viśeṣa*), not physical *bhūtas*.',
      },
      2: {
        trapName: 'Pedagogical Trivialization',
        whyTempting: 'Focuses on *nāma* ("name").',
        refutation: 'MSg Ch. 3 outlines the exact *nirvedha-bhāgīya* meditative stages (*uṣmagata, mūrdhan, kṣānti, laukikāgradharma*) leading to *nirvikalpa-jñāna*.',
      },
      3: {
        trapName: 'School Mix-up',
        whyTempting: 'Distractor.',
        refutation: '*Mahāyānasaṃgraha* never abandons *ālayavijñāna* for Theravāda *bhavaṅga*.',
      },
    },
  },
  {
    id: 'yc-q116',
    number: 116,
    tier: 'Intermediate',
    subfield: 'vasubandhu-vijnaptimatra',
    topic: 'Deśa- and Kāla-niyama Reply in Viṃśatikā v. 3',
    sourceAnchor: 'Vasubandhu, Viṃśatikā vv. 2–3',
    stem: 'How does Vasubandhu’s *dream* example in *Viṃśatikā* v. 3 directly refute the realist’s first two objections—spatial determination (*deśa-niyama*) and temporal determination (*kāla-niyama*)?',
    options: [
      'It shows that in a dream, specific objects (like bees, gardens, or women) appear only in *particular places* and at *particular times* without any external physical objects existing in the bedroom',
      'It argues that dreams have no sense of space or time whatsoever',
      'It claims that physical objects sneak into the sleeper’s eyes during REM sleep',
      'It proves that waking reality actually takes place inside someone else’s dream',
    ],
    correctIndex: 0,
    correctExplanation:
      'In v. 3 (*deśādiniyamaḥ siddhaḥ svapnavat*), Vasubandhu notes that inside a dream you see a garden only at one spot in the dream-city and only at a certain moment—not everywhere and all the time—proving spatio-temporal restriction (*deśa-kāla-niyama*) can arise strictly from maturing *vāsanās* without external objects.',
    teachingTakeaway:
      'Notice the precision: Vasubandhu uses *dream* specifically for space/time restriction, *preta* for intersubjectivity, and *wet dream/hell* for causal efficacy.',
    distractorAnalysis: {
      1: {
        trapName: 'False Premise',
        whyTempting: 'Dreams are sometimes surreal.',
        refutation: 'Even surreal dreams exhibit localized scenes and sequential timing (*here*, *now*, not *everywhere always*).',
      },
      2: {
        trapName: 'Realist Dream Intrusion',
        whyTempting: 'Distractor.',
        refutation: 'Totally contradicts the premise of dreaming with closed eyes in a dark room.',
      },
      3: {
        trapName: 'Solipsistic Cosmic Dreamer',
        whyTempting: 'Common New Age misreading.',
        refutation: 'Vasubandhu rejects a single cosmic dreamer; each stream dreams/experiences via its own *bījas* and *sādhāraṇa-vipāka*.',
      },
    },
  },
  {
    id: 'yc-q117',
    number: 117,
    tier: 'Advanced',
    subfield: 'vasubandhu-vijnaptimatra',
    topic: 'Sixty-Four-Fold Paramāṇu Division & Nyāya–Vaiśeṣika',
    sourceAnchor: 'Vasubandhu, Viṃśatikā vv. 11–15',
    stem: 'Why does Vasubandhu in *Viṃśatikā* v. 11 first analyze *the whole* (*ekam*, Nyāya–Vaiśeṣika *avayavin*), *plural uncombined atoms* (*anekam*), and *combined atoms* (*saṃhatāḥ*) before presenting the six-directional dilemma?',
    options: [
      'To build an exhaustive disjunctive elimination covering all major Indian realist ontologies (Nyāya–Vaiśeṣika holism, early Sautrāntika/atomist pluralism, and Kāśmīra Vaibhāṣika aggregate realism)',
      'To prove that Nyāya–Vaiśeṣika *avayavin* wholes are actually correct',
      'To endorse Jain *anekāntavāda* atomism',
      'Because he forgot which school held which view and listed them randomly',
    ],
    correctIndex: 0,
    correctExplanation:
      'Verse 11 (*na tad ekaṃ na cānekaṃ viṣayaḥ paramāṇuśaḥ / na ca te saṃhatā yasmāt paramāṇur na sidhyati*) systematically eliminates every Indian realist candidate for external *rūpa*: (1) *ekam* = Vaiśeṣika *avayavin* (composite whole distinct from parts), (2) *anekam* = uncombined *paramāṇus* (imperceptible individually), (3) *saṃhatāḥ* = Vaibhāṣika/Sautrāntika atomic aggregates (collapsed in vv. 12–15).',
    teachingTakeaway:
      '*Viṃśatikā* v. 11 is a masterclass in exhaustive *prasaṅga* targeting *both* non-Buddhist (*Vaiśeṣika*) and Buddhist (*Vaibhāṣika/Sautrāntika*) realisms in one stanza.',
    distractorAnalysis: {
      1: {
        trapName: 'Reversed Dialectical Outcome',
        whyTempting: 'Mentions *avayavin*.',
        refutation: 'The prefix *na* ("neither one...") explicitly refutes the *avayavin* whole.',
      },
      2: {
        trapName: 'Jain Conflation',
        whyTempting: 'Jainism also has *paramāṇu* theory.',
        refutation: 'Verse 11 targets Vaiśeṣika *avayavin* and Buddhist Abhidharma *saṃghāta*, not Jain *syādvāda*.',
      },
      3: {
        trapName: 'Careless Organization Myth',
        whyTempting: 'Pure distractor.',
        refutation: 'Every word in v. 11 corresponds precisely to a recognized classical realist school.',
      },
    },
  },
  {
    id: 'yc-q118',
    number: 118,
    tier: 'Intermediate',
    subfield: 'vasubandhu-vijnaptimatra',
    topic: 'Mutual Determination of Karma & Vāsanā (Triṃśikā v. 19)',
    sourceAnchor: 'Vasubandhu, Triṃśikā vv. 18–19',
    stem: 'In *Triṃśikā* v. 19, how does Vasubandhu account for the unbroken continuation of *saṃsāra* across deaths and rebirths without external material bodies or an eternal soul?',
    options: [
      'Through the interaction of past action-imprints (*karmaṇo vāsanā*) together with the imprint of dualistic subject-object grasping (*grāha-dvaya-vāsanā*), which propel a fresh *vipāka* maturation when previous maturation exhausts',
      'Through *paramāṇus* migrating physically from the corpse into the womb',
      'Through *Brahmā* creating a brand-new *ālayavijñāna* at each birth',
      'Through *nirvāṇa* regenerating greed and anger every thousand years',
    ],
    correctIndex: 0,
    correctExplanation:
      '*Triṃśikā* v. 19 (*karmaṇo vāsanā grāhadvaya-vāsanayā saha / kṣīṇe pūrvavipāke ’nyad vipākaṃ janayanti tat*) explains rebirth through two synergistic habit-energies: (1) *karma-vāsanā* (imprints of wholesome/unwholesome volitional deeds determining *where* and *how* one is born) and (2) *grāha-dvaya-vāsanā* (imprints of subject-object clinging keeping the whole stream spinning in *saṃsāra*).',
    teachingTakeaway:
      'Even wholesome *karma-vāsanā* produces a new *vipāka* rebirth as long as *grāha-dvaya-vāsanā* (subject-object grasping) remains active!',
    distractorAnalysis: {
      1: {
        trapName: 'Physicalist Transmigration',
        whyTempting: 'Early folk notions imagine subtle matter moving.',
        refutation: 'In *Triṃśikā*, there are no mind-independent *paramāṇus* at all.',
      },
      2: {
        trapName: 'Creationist Interpolation',
        whyTempting: 'Pure distractor.',
        refutation: 'Buddhism thoroughly rejects *Brahmā* creation.',
      },
      3: {
        trapName: 'Cyclic Relapse Myth',
        whyTempting: 'Pure distractor.',
        refutation: '*Nirvāṇa* / Buddhahood is irreversible (*dhruva*, v. 30).',
      },
    },
  },
  {
    id: 'yc-q119',
    number: 119,
    tier: 'Advanced',
    subfield: 'vasubandhu-vijnaptimatra',
    topic: 'Six Types of Mental Factors in Triṃśikā vv. 9–14',
    sourceAnchor: 'Vasubandhu, Triṃśikā vv. 9–14',
    stem: 'In *Triṃśikā* vv. 9–14, Vasubandhu systematically classifies all 51 mental factors (*caittas*) accompanying the six *pravṛtti-vijñānas* into six exact groups. Which list matches Vasubandhu’s six categories?',
    options: [
      '5 *sarvatraga* (omnipresent), 5 *viniyata* (object-determined), 11 *kuśala* (wholesome), 6 *mūla-kleśa* (root afflictions), 20 *upakleśa* (secondary afflictions), and 4 *aniyata* (indeterminate)',
      '10 *pāramitās*, 8 *jhānas*, 4 *brahmavihāras*, 12 *nidānas*, 7 *bodhyaṅgas*, and 10 *daśabala*',
      '75 *dravyas* divided purely into *rūpa* and *nirvāṇa*',
      '4 *bhūtas*, 6 *indriyas*, 18 *dhātus*, 5 *skandhas*, 12 *āyatanas*, and 6 *abhijñās*',
    ],
    correctIndex: 0,
    correctExplanation:
      'Verses 9–14 present the iconic 51-*caitta* inventory adopted in *Cheng Weishi Lun* and *Śatadharma*: 5 *sarvatraga* + 5 *viniyata* + 11 *kuśala* + 6 *kleśa* + 20 *upakleśa* + 4 *aniyata* = 51 *caittas*.',
    teachingTakeaway:
      '5 + 5 + 11 + 6 + 20 + 4 = 51 *caittas*: Vasubandhu condensed Abhidharma psychology into six razor-sharp mnemonic verses!',
    distractorAnalysis: {
      1: {
        trapName: 'Path-Lists Mashup',
        whyTempting: 'All genuine Buddhist numerical lists.',
        refutation: 'None of those are the six *caitta* categories of *Triṃśikā* vv. 9–14.',
      },
      2: {
        trapName: 'Sarvāstivāda Regression',
        whyTempting: '75 is the Sarvāstivāda dharma total.',
        refutation: 'Sarvāstivāda had 46 *caittas* in 6 different groups (*mahābhūmika*, etc.), not 51.',
      },
      3: {
        trapName: 'Aggregate/Dhātu Mashup',
        whyTempting: 'Basic Abhidharma categories.',
        refutation: 'Those classify overall phenomena (*skandha-āyatana-dhātu*), not the 51 *caittas*.',
      },
    },
  },
  {
    id: 'yc-q120',
    number: 120,
    tier: 'Expert',
    subfield: 'vasubandhu-vijnaptimatra',
    topic: 'Meaning of "Pariṇāma" in Vasubandhu vs. Sāṃkhya',
    sourceAnchor: 'Triṃśikā v. 1; Sthiramati, Triṃśikābhāṣya; Cheng Weishi Lun Ch. 1–2',
    stem: 'Why must Yogācāra’s *vijñāna-pariṇāma* ("transformation of consciousness") be sharply distinguished from Sāṃkhya’s *prakṛti-pariṇāma* ("evolution of primordial matter")?',
    options: [
      'In Sāṃkhya, a *permanent, unchanging single substance* (*prakṛti*) undergoes surface modal shifts (*satkāryavāda*); in Yogācāra, *pariṇāma* means *anyathātva*—strictly momentary arising and perishing where each conditioned effect arises fresh from *bīja* conditions (*kṣaṇika*, *asatkāryavāda*), with zero enduring substratum',
      'In Sāṃkhya *pariṇāma* is instantaneous, whereas in Yogācāra consciousness never changes for eons',
      'Yogācāra borrowed Sāṃkhya’s three *guṇas* (*sattva, rajas, tamas*) unchanged as the three natures',
      'Sāṃkhya *pariṇāma* is idealist while Yogācāra *pariṇāma* is purely materialist',
    ],
    correctIndex: 0,
    correctExplanation:
      'Sthiramati explicitly warns on *Triṃśikā* v. 1 against reading *pariṇāma* in the Sāṃkhya sense of an eternal *dravya* changing states (*avasthā-pariṇāma*). In Yogācāra, *pariṇāma* denotes *momentary causal replacement* (*anyathābhāva*) between *bīja* maturation and manifest cognition—completely preserving *kṣaṇabhaṅga* and rejecting *satkāryavāda*.',
    teachingTakeaway:
      'Using the same Sanskrit word (*pariṇāma*) masks radically opposite ontologies: Sāṃkhya = substantialist *satkāryavāda*; Vasubandhu = momentary *pratītyasamutpāda*.',
    distractorAnalysis: {
      1: {
        trapName: 'Permanence Polarity Flip',
        whyTempting: 'Reverses both schools.',
        refutation: 'Sāṃkhya *prakṛti* is eternal; Yogācāra *vijñāna* perishes every instant.',
      },
      2: {
        trapName: 'Triad False Equivalence',
        whyTempting: 'Both have famous triads (*3 guṇas* vs. *3 svabhāvas*).',
        refutation: 'The three *guṇas* of material *prakṛti* bear no doctrinal equivalence to *parikalpita, paratantra, pariniṣpanna*.',
      },
      3: {
        trapName: 'Ontology Inversion',
        whyTempting: 'Pure distractor.',
        refutation: 'Sāṃkhya *prakṛti* is non-conscious matter (*jaḍa*), whereas Yogācāra *vijñapti* is cognitive.',
      },
    },
  },
  {
    id: 'yc-q121',
    number: 121,
    tier: 'Basic',
    subfield: 'eight-consciousnesses',
    topic: 'Five States Where Manovijñāna Halts (Triṃśikā v. 16)',
    sourceAnchor: 'Vasubandhu, Triṃśikā v. 16',
    stem: 'Which five conditions are listed in *Triṃśikā* v. 16 as temporarily halting the 6th consciousness (*manovijñāna*), thereby proving the necessity of a continuous 8th consciousness beneath it?',
    options: [
      'Birth in *asaṃjñika* (non-percipient heaven), *asaṃjñi-samāpatti* (absorption without perception), *nirodhasamāpatti* (cessation attainment), deep dreamless sleep (*middha*), and fainting (*mūrchā*)',
      'Hearing, seeing, smelling, tasting, and touching',
      'Greed, hatred, delusion, pride, and doubt',
      'First, second, third, fourth *dhyāna*, and *stream-entry*',
    ],
    correctIndex: 0,
    correctExplanation:
      '*Triṃśikā* v. 16 specifies: *manovijñāna-sambhūtiḥ sarvadāsaṃjñikād ṛte / samāpatti-dvayān middhān mūrchanād apy acittakāt*. In these five "mindless" (*acittaka*) states, the 6th *manovijñāna* shuts down completely while *ālayavijñāna* keeps the organism alive and continuous.',
    teachingTakeaway:
      'Think of the 5 *acittaka* states (2 heavens/absorptions of non-perception + *nirodha* + dreamless sleep + fainting) as empirical proof that surface mind isn’t the deepest thread of life.',
    distractorAnalysis: {
      1: {
        trapName: 'Five Senses Substitution',
        whyTempting: 'Lists five familiar consciousness items.',
        refutation: 'The five senses operate *alongside* *manovijñāna*, they don’t halt it.',
      },
      2: {
        trapName: 'Afflictions Substitution',
        whyTempting: 'Another five-item list.',
        refutation: 'Afflictions stimulate *manovijñāna* rather than halting it.',
      },
      3: {
        trapName: 'Dhyāna Confusion',
        whyTempting: 'Advanced meditation states.',
        refutation: '*Manovijñāna* remains intensely subtle and active throughout the four *rūpa-dhyānas* and stream-entry.',
      },
    },
  },
  {
    id: 'yc-q122',
    number: 122,
    tier: 'Intermediate',
    subfield: 'eight-consciousnesses',
    topic: 'Perfumable Conditions of Ālaya (Cheng Weishi Lun Ch. 2)',
    sourceAnchor: 'Mahāyānasaṃgraha 1.24–27; Cheng Weishi Lun Ch. 2',
    stem: 'In Yogācāra *vāsanā* theory, what four exact qualities (*所熏四義*) must *ālayavijñāna* possess in order to receive karmic "perfuming" (*vāsanā*) from the evolving consciousnesses?',
    options: [
      'Permanence, bliss, selfhood, and purity',
      'Continuity (*dhruvatva*/unbroken flow), moral neutrality (*avyākṛtatva*—non-resistance to good/bad), receptivity (*kṣamatva*—not fixed against new imprints), and intimate simultaneity (*samavadhāna*—coexisting with the perfumer)',
      'Physical solidity, redness, roundness, and spatial extension',
      'Omniscience, *mahākaruṇā*, emptiness of *bījas*, and independence from conditions',
    ],
    correctIndex: 1,
    correctExplanation:
      'As systematized in *Cheng Weishi Lun* Ch. 2 (from *Mahāyānasaṃgraha* 1.24–27): to be *perfumable* (*suo-xun*), a medium must be (1) continuous/unbroken (*jianzhu*), (2) morally neutral (*wuji*, neither inherently *kuśala* nor *akuśala* so it doesn’t repel opposite perfumings), (3) receptive/pliable (*kexun*, unlike unconditioned *tathatā*), and (4) intimately concurrent with the perfumer (*heho*). Only *ālayavijñāna* satisfies all four!',
    teachingTakeaway:
      'Notice why *neither* the 6th consciousness (fails #1 continuity), *nor* *kliṣṭamanas* (fails #2—veiled by *kleśas*), *nor* *tathatā* (fails #3—immutable) can serve as the karmic seedbed!',
    distractorAnalysis: {
      0: {
        trapName: 'Mahāparinirvāṇa Four Qualities Swap',
        whyTempting: '*Nitya-sukha-ātma-śubha* are famous *Tathāgatagarbha* qualities.',
        refutation: 'Unchanging *nitya* and *śubha* would make *ālaya* *unperfumable*, just like *tathatā*!',
      },
      2: {
        trapName: 'Materialist Confusion',
        whyTempting: 'Distractor.',
        refutation: '*Ālaya* is non-material *vijñāna*.',
      },
      3: {
        trapName: 'Buddhahood Projection',
        whyTempting: 'Attributes awakened traits to *ālaya*.',
        refutation: 'An omniscient, seedless Buddha-nature cannot receive *saṃsāric* karmic perfumings.',
      },
    },
  },
  {
    id: 'yc-q123',
    number: 123,
    tier: 'Advanced',
    subfield: 'eight-consciousnesses',
    topic: 'Perfumer Conditions (Neng-xun Four Qualities)',
    sourceAnchor: 'Cheng Weishi Lun Ch. 2',
    stem: 'Conversely, why can *ālayavijñāna* itself **not** act as a *perfumer* (*neng-xun*) imprinting new seeds, whereas the active *pravṛtti-vijñānas* (and their *caittas*) do?',
    options: [
      'Because a perfumer must possess active increasing/decreasing moral or cognitive *force* (*shengmie/shengyong*—arising, ceasing, and morally potent fluctuation), whereas *ālayavijñāna* is a passive, uniform *vipāka* stream lacking active *vāsanā*-impressing power',
      'Because *ālayavijñāna* ceases completely during waking hours',
      'Because *pravṛtti-vijñānas* are unconditioned (*asaṃskṛta*) while *ālaya* is conditioned',
      'Because *ālayavijñāna* only exists in hell realms',
    ],
    correctIndex: 0,
    correctExplanation:
      '*Cheng Weishi Lun* Ch. 2 specifies four criteria for a *perfumer* (*neng-xun*): (1) arising/ceasing (*youshengmie*), (2) active functional potency (*youshengyong*, wholesome/unwholesome/defiled intensity), (3) capability of waxing/waning (*youzengjian*), and (4) concurrent intimacy with the receptor. Because *ālaya* is uniformly *anivṛtāvyākṛta* without active waxing/waning moral thrust, only the seven *pravṛtti-vijñānas* perfume *ālaya*.',
    teachingTakeaway:
      'Think of wax (*ālaya* = soft, neutral, receptive) vs. a heated iron seal (*pravṛtti-vijñānas* = active, intense, carving marks): wax cannot carve itself.',
    distractorAnalysis: {
      1: {
        trapName: 'Waking-Absence Inversion',
        whyTempting: 'Reverses *ālaya* and *bhavaṅga*.',
        refutation: '*Ālaya* runs uninterruptedly during waking hours as well as sleep.',
      },
      2: {
        trapName: 'Conditionedness Inversion',
        whyTempting: 'Distractor.',
        refutation: 'All eight consciousnesses are conditioned (*saṃskṛta*).',
      },
      3: {
        trapName: 'Cosmological Error',
        whyTempting: 'Distractor.',
        refutation: '*Ālaya* operates in all *saṃsāric* realms.',
      },
    },
  },
  {
    id: 'yc-q124',
    number: 124,
    tier: 'Expert',
    subfield: 'eight-consciousnesses',
    topic: 'Manas as Dual Support (Āśraya) for Manovijñāna',
    sourceAnchor: 'Triṃśikā v. 5; Cheng Weishi Lun Ch. 4–5',
    stem: 'In Yogācāra epistemology, what dual role does the seventh consciousness (*manas* / *kliṣṭamanas*) perform in relation to the sixth consciousness (*manovijñāna*) and eighth consciousness (*ālayavijñāna*)?',
    options: [
      'It takes *ālaya*’s seeing-part (*darśana-bhāga*) as its object (*ālambana*) clinging to it as "self," while simultaneously serving as the immediate mental sense-organ/support (*indriya-āśraya*) for the sixth *manovijñāna*—making *manovijñāna*’s actions subtly self-tainted until *darśana-mārga*',
      'It connects the eye-organ to external physical light rays',
      'It stores *bījas* while *ālayavijñāna* clings to *kliṣṭamanas* as "self"',
      'It arises only after Buddhahood to organize the *trikāya*',
    ],
    correctIndex: 0,
    correctExplanation:
      'In *Triṃśikā* v. 5 (*tad-āśritya tad-ālambam*) and *Cheng Weishi Lun* Ch. 4–5: (1) relative to the 8th, *kliṣṭamanas* depends on *ālaya* as root-support and clings specifically to *ālaya*’s *darśana-bhāga* as an immutable "I" (*ātma-grāha*); (2) relative to the 6th, *manas* serves as the *indriya-āśraya* ("mental sense-base", analogous to the eye-organ for eye-consciousness), subtly infecting ordinary thoughts with *ahaṃkāra*.',
    teachingTakeaway:
      'Why does Yogācāra say all 6th-consciousness virtues in ordinary beings still have subtle "outflows" (*āsrava*)? Because the 6th rests on the 7th (*manas*) as its *indriya*!',
    distractorAnalysis: {
      1: {
        trapName: 'Sensory-Organ Conflation',
        whyTempting: 'Mentions *indriya*.',
        refutation: 'Eye-consciousness rests on *cakṣur-indriya*; *manas* is the support specifically for the 6th *manovijñāna*.',
      },
      2: {
        trapName: 'Reversed Dependency Error',
        whyTempting: 'Swaps 7th and 8th.',
        refutation: '*Ālaya* stores *bījas* neutrally; *kliṣṭamanas* clings to *ālaya*—never vice versa.',
      },
      3: {
        trapName: 'Post-Enlightenment Fabrication',
        whyTempting: 'Distractor.',
        refutation: '*Kliṣṭamanas* is eliminated/transformed at awakening into *Samatā-jñāna*.',
      },
    },
  },
  {
    id: 'yc-q125',
    number: 125,
    tier: 'Intermediate',
    subfield: 'eight-consciousnesses',
    topic: 'Eighteen Mental Factors of Kliṣṭamanas (Dharmapāla)',
    sourceAnchor: 'Cheng Weishi Lun Ch. 4',
    stem: 'While Vasubandhu’s *Triṃśikā* v. 6 explicitly names the 5 *sarvatragas* plus the 4 *ātma-kleśas* (9 factors) for *kliṣṭamanas*, why does Dharmapāla in *Cheng Weishi Lun* Ch. 4 expand *kliṣṭamanas*’s concomitant *caittas* to 18?',
    options: [
      'Because he adds 8 pervasive secondary afflictions (*upakleśas*: sloth, restlessness, faithlessness, laziness, heedlessness, forgetfulness, distraction, non-alertness) plus *mati/prajñā* (distorted discernment) that necessarily accompany deluded ego-mentation',
      'Because he adds 9 wholesome *kuśala* factors like *alobha* and *adveṣa*',
      'Because he merges the 6th and 7th consciousnesses into one faculty',
      'Because *kliṣṭamanas* contains the 9 physical *mahābhūtas*',
    ],
    correctIndex: 0,
    correctExplanation:
      'In *Cheng Weishi Lun* Ch. 4, Dharmapāla argues that the 4 root *ātma-kleśas* presuppose subtle *prajñā*/*mati* (false judgment) and 8 *daśa-mahābhūmika*-like pervasive *upakleśas* (bringing 5 + 4 + 1 + 8 = 18 *caittas*)—contrasting with Sthiramati’s stricter adherence to 9 *caittas* (*Triṃśikā* literal text).',
    teachingTakeaway:
      '9 *caittas* (Vasubandhu/Sthiramati literal count) vs. 18 *caittas* (Dharmapāla’s *Cheng Weishi Lun* elaboration) is a classic scholastic marker.',
    distractorAnalysis: {
      1: {
        trapName: 'Wholesome Contamination Error',
        whyTempting: 'Sums to 18.',
        refutation: 'Wholesome *kuśala* factors (*alobha*, *śraddhā*, etc.) can *never* co-arise with afflicted *kliṣṭamanas*.',
      },
      2: {
        trapName: 'Faculty Collapse',
        whyTempting: 'Early Buddhism didn’t separate 6th and 7th.',
        refutation: 'Dharmapāla rigorously defends the 7th consciousness’s independence.',
      },
      3: {
        trapName: 'Materialist Error',
        whyTempting: 'Distractor.',
        refutation: 'There are 4 *mahābhūtas*, not 9, and *kliṣṭamanas* has no material factors.',
      },
    },
  },
  {
    id: 'yc-q126',
    number: 126,
    tier: 'Intermediate',
    subfield: 'samdhinirmocana-three-turnings',
    topic: 'Paramārtha-niḥsvabhāvatā & Tathatā',
    sourceAnchor: 'Saṃdhinirmocana Sūtra Ch. 7; Triṃśikā v. 25',
    stem: 'In *Triṃśikā* v. 25 (*dharmāṇāṃ paramārthaś ca sa yatas tathatāpi saḥ*), why is *pariniṣpanna* identified with *tathatā* ("suchness")?',
    options: [
      'Because it is a mystical sound heard in the sky during *nirodhasamāpatti*',
      'Because at all times (*sarvakālaṃ tathābhāvāt*) it remains unchangingly devoid of *parikalpita* subject-object duality—unlike conditioned phenomena that shift',
      'Because it creates all physical atoms out of emptiness',
      'Because *tathatā* is just another word for *ālayavijñāna*’s karmic seeds',
    ],
    correctIndex: 1,
    correctExplanation:
      'Vasubandhu derives *tathatā* directly in v. 25: *sarvakālaṃ tathābhāvāt* ("because of being-thus at all times"). *Pariniṣpanna* is invariant across all times and minds—never becoming dualistic—precisely because the *absence* of *parikalpita* in *paratantra* holds perpetually (*sadā rahitatā*).',
    teachingTakeaway:
      '*Tathatā* is not a static object standing behind appearances; it is the *perpetual* (*sarvakālaṃ*) *suchness* that appearances never actually possess *parikalpita* duality.',
    distractorAnalysis: {
      0: {
        trapName: 'Mystical Sensory Error',
        whyTempting: 'Pure distractor.',
        refutation: '*Tathatā* is non-sensory *dharmatā*, never an acoustic phenomenon.',
      },
      2: {
        trapName: 'Emanationist Creationism',
        whyTempting: 'Confuses *tathatā* with Neoplatonic One or Sāṃkhya *prakṛti*.',
        refutation: 'Classical Yogācāra *tathatā* is unconditioned (*asaṃskṛta*) and *never* causally produces physical atoms or *bījas*.',
      },
      3: {
        trapName: 'Ālaya–Tathatā Conflation',
        whyTempting: 'Later Chinese texts sometimes blur *ālaya* and *tathatā*.',
        refutation: 'Vasubandhu in *Triṃśikā* keeps conditioned *ālaya* (vv. 2–4) rigorously separate from unconditioned *tathatā* (v. 25).',
      },
    },
  },
  {
    id: 'yc-q127',
    number: 127,
    tier: 'Advanced',
    subfield: 'samdhinirmocana-three-turnings',
    topic: 'Three Types of Upādāna in Saṃdhinirmocana Ch. 5',
    sourceAnchor: 'Saṃdhinirmocana Sūtra Ch. 5',
    stem: 'In *Saṃdhinirmocana Sūtra* Ch. 5, what are the two primary things appropriated (*upādāna*) by *ādāna-vijñāna* when taking rebirth in a new existence (*saṃsāra*)?',
    options: [
      'Gold ornaments and monastic robes',
      'The physical sense-faculties with their gross material support (*sādhiṣṭhāna-rūpīndriya*) and the predispositions for conceptual/linguistic proliferation (*nimitta-nāma-vikalpa-vyavahāra-prapañca-vāsanā*)',
      'Only the five *skandhas* of a previous Buddha',
      'Unconditioned *ākāśa* and *nirvāṇa*',
    ],
    correctIndex: 1,
    correctExplanation:
      'Chapter 5 explains that at rebirth in the desire or form realms, *ādāna-vijñāna* appropriates (1) the physical sense-organs together with the somatic body (*sādhiṣṭhāna-rūpīndriya*) and (2) the habit-energy of conceptual proliferation and linguistic naming (*vikalpa-vyavahāra-vāsanā*); in the formless realm (*ārūpya*), it appropriates only the second.',
    teachingTakeaway:
      'Look at how *Saṃdhinirmocana* Ch. 5 links *biology* (sense-organs) and *language/conceptuality* (*vyavahāra-vāsanā*) right inside *ādāna-vijñāna*!',
    distractorAnalysis: {
      0: {
        trapName: 'Trivial Distractor',
        whyTempting: 'None.',
        refutation: 'Pure distractor.',
      },
      2: {
        trapName: 'Buddhological Mix-up',
        whyTempting: 'Pure distractor.',
        refutation: '*Ādāna-vijñāna* belongs to *saṃsāric* rebirth, not a past Buddha.',
      },
      3: {
        trapName: 'Asaṃskṛta Error',
        whyTempting: 'Mentions Abhidharma categories.',
        refutation: 'Unconditioned dharmas cannot be appropriated as karmic bases for rebirth.',
      },
    },
  },
  {
    id: 'yc-q128',
    number: 128,
    tier: 'Intermediate',
    subfield: 'maitreya-asanga-corpus',
    topic: 'Eleven Meanings of Abhūta-parikalpa & Twelve Topics',
    sourceAnchor: 'Asaṅga / Vasubandhu, Madhyāntavibhāga Ch. 1–5',
    stem: 'Beyond ontology in Chapter 1, what comprehensive scope do Chapters 2 through 5 of the *Madhyāntavibhāga* cover?',
    options: [
      'A purely grammatical commentary on Pāṇini’s Sanskrit verbs',
      'Obscurations (*āvaraṇa*), True Reality (*tattva* via the Three Natures), Cultivation of Counter-Agents (*pratipakṣa* / 37 *bodhipakṣya* factors), Stages (*avasthā*), Fruition (*phala*), and Unsurpassed Vehicle (*yānānuttarya*)',
      'Military strategy and royal taxation for Gupta kings',
      'A defense of Vaiśeṣika *padārthas* against Buddhism',
    ],
    correctIndex: 1,
    correctExplanation:
      'While Ch. 1 of *Madhyāntavibhāga* is famous for *abhūta-parikalpa* and *śūnyatā*, the remaining four chapters systematically synthesize the entire Mahāyāna path: Ch. 2 *Āvaraṇa* (obscurations), Ch. 3 *Tattva* (mapping 10 kinds of truth onto *Trisvabhāva*), Ch. 4 *Pratipakṣa–Avasthā–Phala* (the 37 factors of awakening & stages), and Ch. 5 *Yānānuttarya* (supreme Mahāyāna practice).',
    teachingTakeaway:
      '*Madhyāntavibhāga* is not a 22-verse ontology pamphlet; it is a full five-chapter treatise uniting *Trisvabhāva* metaphysics with the 37 *bodhipakṣya-dharmas*.',
    distractorAnalysis: {
      0: {
        trapName: 'Linguistic Reduction',
        whyTempting: 'Pure distractor.',
        refutation: 'MAV is a Mahāyāna philosophical-soteriological śāstra, not grammar.',
      },
      2: {
        trapName: 'Arthaśāstra Confusion',
        whyTempting: 'Gupta era coincides with Asaṅga.',
        refutation: 'Completely unrelated to statecraft.',
      },
      3: {
        trapName: 'Heterodox Inversion',
        whyTempting: 'Pure distractor.',
        refutation: 'MAV explicitly dismantles non-Buddhist *svabhāva* realisms.',
      },
    },
  },
  {
    id: 'yc-q129',
    number: 129,
    tier: 'Advanced',
    subfield: 'maitreya-asanga-corpus',
    topic: 'Mahāyānasaṃgraha Ch. 2: Three Natures & Dependent Origination',
    sourceAnchor: 'Asaṅga, Mahāyānasaṃgraha Ch. 2 (2.15–22)',
    stem: 'In *Mahāyānasaṃgraha* Ch. 2, how does Asaṅga distinguish the *Eleven Vijñaptis* (covering self, body, objects, time, space, etc.) as all belonging to *paratantra* while still accommodating the Three Natures?',
    options: [
      'He divides the Eleven *Vijñaptis* into *paratantra* insofar as they arise from *abhilāpa-vāsanā* (seeds of linguistic habit in *ālaya*), *parikalpita* insofar as they are reified as external objects/selves, and *pariniṣpanna* insofar as that externalized duality is forever absent from them',
      'He assigns five *vijñaptis* to *parikalpita*, five to *paratantra*, and one to *pariniṣpanna*',
      'He declares all eleven *vijñaptis* are external physical substances',
      'He restricts *vijñapti* solely to visual perception, excluding sound and concept',
    ],
    correctIndex: 0,
    correctExplanation:
      'In MSg 2.2–16, Asaṅga catalogues eleven *vijñaptis* (bodily, enjoyer, enjoyed, time, number, place, speech, self/other distinction, wholesome/unwholesome realms, etc.), showing that *as dependent manifestations of linguistic/karmic seeds*, they are *paratantra*; *as misconstrued external entities*, *parikalpita*; and *devoid of that construction*, *pariniṣpanna*.',
    teachingTakeaway:
      'Space, time, number, and embodiment are all folded inside *vijñapti*-experience rather than outsourced to mind-independent matter.',
    distractorAnalysis: {
      1: {
        trapName: 'Artificial Partitioning',
        whyTempting: 'Sounds mathematically neat.',
        refutation: 'The Three Natures are not mutually exclusive buckets dividing up the 11 *vijñaptis*; they are three analytic aspects of the *same* experience.',
      },
      2: {
        trapName: 'Realist Inversion',
        whyTempting: 'Space/time/body sound physical.',
        refutation: 'MSg Ch. 2 specifically demonstrates all eleven are *vijñaptimātra*.',
      },
      3: {
        trapName: 'Visual-Only Reduction',
        whyTempting: 'Optical illusions are common examples.',
        refutation: '*Vijñapti* covers all six senses, language (*vyavahāra*), time, and conceptual designation.',
      },
    },
  },
  {
    id: 'yc-q130',
    number: 130,
    tier: 'Expert',
    subfield: 'maitreya-asanga-corpus',
    topic: 'Vasubandhu’s Karmasiddhiprakaraṇa Bridge',
    sourceAnchor: 'Vasubandhu, Karmasiddhiprakaraṇa (T1609)',
    stem: 'Why is Vasubandhu’s *Karmasiddhiprakaraṇa* ("Treatise on the Demonstration of Action") considered the pivotal philosophical bridge between *Abhidharmakośabhāṣya* and *Triṃśikā*?',
    options: [
      'Because it defends Vaibhāṣika *avijñapti-rūpa* as the true mechanism of karma',
      'Because after systematically refuting Vaibhāṣika *avijñapti-rūpa*, Vātsīputrīya *pudgala*, and Sautrāntika *rūpa-bīja* body-seed solutions to *nirodhasamāpatti*, Vasubandhu explicitly turns to *ālayavijñāna* (*vipāka-vijñāna*) citing *Saṃdhinirmocana* to solve karmic continuity—without yet developing full *vijñaptimātra* anti-atomism',
      'Because it was written before *Abhidharmakośa* to convert Nāgārjuna to Sarvāstivāda',
      'Because it rejects *bīja* entirely in favor of *svabhāva* realism',
    ],
    correctIndex: 1,
    correctExplanation:
      'In *Karmasiddhiprakaraṇa*, Vasubandhu still argues largely within an Abhidharma–Sautrāntika dialogue (refuting *avijñapti-rūpa* and *prāpti*), yet realizes Sautrāntika cannot bridge *nirodhasamāpatti* without risking materialism (*rūpa-to-citta*), so he adopts *ālayavijñāna* (explicitly referencing *Saṃdhinirmocana*)—marking his exact transitional step into full Yogācāra.',
    teachingTakeaway:
      'Reading *Abhidharmakośa* → *Karmasiddhi* → *Viṃśatikā*/*Triṃśikā* reveals the unbroken logical evolution of a single master.',
    distractorAnalysis: {
      0: {
        trapName: 'Vaibhāṣika Reversal',
        whyTempting: '*Avijñapti-rūpa* is prominently discussed in *Karmasiddhi*.',
        refutation: 'Vasubandhu discusses *avijñapti-rūpa* solely to *refute* it.',
      },
      2: {
        trapName: 'Impossible Chronology',
        whyTempting: 'Tests timeline.',
        refutation: 'Nāgārjuna lived ~150–250 CE, roughly two centuries *before* Vasubandhu.',
      },
      3: {
        trapName: 'Anti-Bīja Error',
        whyTempting: 'Pure distractor.',
        refutation: '*Karmasiddhi* relies heavily on *bīja*/*vāsanā* and culminates in *ālayavijñāna*.',
      },
    },
  },
  {
    id: 'yc-q131',
    number: 131,
    tier: 'Intermediate',
    subfield: 'vasubandhu-vijnaptimatra',
    topic: 'Why External Objects Are Not Even Needed for Inference (Viṃśatikā v. 10)',
    sourceAnchor: 'Vasubandhu, Viṃśatikā vv. 8–10',
    stem: 'In *Viṃśatikā* vv. 8–10, how does Vasubandhu address the realist objection that the Buddha himself explicitly taught the twelve *āyatanas* (six sense-organs and six external sense-objects like *rūpa* and *śabda*)?',
    options: [
      'He rejects the early Āgamas as non-Buddhist forgeries',
      'He explains the Buddha taught *rūpa-āyatana* etc. with hidden pedagogical intent (*abhiprāya*)—meaning the *bīja* (seed) and its corresponding *pratibhāsa* (sensory appearance) inside consciousness—to lead listeners gradually into *pudgala-nairātmya* and ultimately *dharma-nairātmya*',
      'He agrees that the twelve *āyatanas* prove indivisible physical *paramāṇus* exist',
      'He claims the Buddha only taught twelve *āyatanas* to demons in hell',
    ],
    correctIndex: 1,
    correctExplanation:
      'In vv. 8–10, Vasubandhu interprets the Buddha’s teaching of *rūpāyatana* through *abhiprāya* (pedagogical intent): the internal *bīja* from which a visual representation arises is called "eye-base," and the visual *pratibhāsa* (image appearing) is called "form-base," guiding trainees step-by-step first to *pudgala-nairātmya* (no self in the 12 *āyatanas*) and then to *dharma-nairātmya* (*vijñaptimātra*).',
    teachingTakeaway:
      'Even the classical *twelve āyatanas* get re-read internalistically in *Viṃśatikā* v. 9: *sva-bīja* (own-seed) = organ, *pratibhāsa* (appearance) = object!',
    distractorAnalysis: {
      0: {
        trapName: 'Canon Rejection Fallacy',
        whyTempting: 'Mahāyāna and Śrāvakayāna clash on Abhidharma.',
        refutation: 'Vasubandhu *always* honors the Āgamas as authentic Buddhavacana, using *abhiprāya* exegesis rather than rejection.',
      },
      2: {
        trapName: 'Realist Capitulation',
        whyTempting: 'Takes *āyatanas* literally.',
        refutation: 'Verse 11 immediately launches the refutation of *paramāṇus* to prove the Āgama *rūpāyatana* cannot mean indivisible external atoms.',
      },
      3: {
        trapName: 'Cosmological Fabrication',
        whyTempting: 'Pure distractor.',
        refutation: 'Entirely fabricated.',
      },
    },
  },
  {
    id: 'yc-q132',
    number: 132,
    tier: 'Advanced',
    subfield: 'vasubandhu-vijnaptimatra',
    topic: 'Triṃśikā v. 17: Pariṇāma as Vikalpa',
    sourceAnchor: 'Vasubandhu, Triṃśikā v. 17',
    stem: 'Translate and unpack the exact philosophical significance of *Triṃśikā* v. 17 (*vijñāna-pariṇāmo ’yaṃ vikalpo yad vikalpyate / tena tan nāsti tenedaṃ sarvaṃ vijñapti-mātrakam*):',
    options: [
      'This transformation of consciousness (*vijñāna-pariṇāma*) is discrimination (*vikalpa*); whatever is discriminated by it (as independent subject or external object) does not exist—therefore all this is representation-only (*vijñaptimātrakam*)',
      'Consciousness never transforms, whereas external objects exist independently of discrimination',
      'Only conceptual thinking exists; sensory experience does not occur at all',
      '*Vikalpa* creates real physical atoms outside consciousness',
    ],
    correctIndex: 0,
    correctExplanation:
      'Verse 17 is the pivot connecting the first 16 verses (*threefold pariṇāma*) to the final 14 verses (*trisvabhāva* & *path*): all three layers of *vijñāna-pariṇāma* are *vikalpa* (constructive differentiation, equivalent to *paratantra* / *abhūta-parikalpa*); whatever is dualistically posited by it (*yad vikalpyate* = *parikalpita*) does not exist (*tena tan nāsti*); hence everything is *vijñaptimātra*.',
    teachingTakeaway:
      'Notice how *vikalpa* in v. 17 encompasses *all three transformations* (including *ālaya* and *pravṛttis*) as *paratantra*, whereas *yad vikalpyate* marks *parikalpita*!',
    distractorAnalysis: {
      1: {
        trapName: 'Total Reversal',
        whyTempting: 'Pure distractor.',
        refutation: 'Directly contradicts *tena tan nāsti*.',
      },
      2: {
        trapName: 'Narrow Reading of Vikalpa',
        whyTempting: 'In Pramāṇa (Dignāga), *vikalpa* strictly means conceptual thought vs. non-conceptual perception (*pratyakṣa*).',
        refutation: 'In *Triṃśikā* v. 17 and *Madhyāntavibhāga*, *vikalpa* / *abhūta-parikalpa* covers *all* dualistic *citta-caittas* of the three realms, including sensory consciousness!',
      },
      3: {
        trapName: 'Physical Creationism',
        whyTempting: 'Distractor.',
        refutation: '*Tenatan nāsti* explicitly says what is discriminated *does not exist*.',
      },
    },
  },
  {
    id: 'yc-q133',
    number: 133,
    tier: 'Intermediate',
    subfield: 'vasubandhu-vijnaptimatra',
    topic: 'Sarva-bīja & Causal Potency in Triṃśikā v. 18',
    sourceAnchor: 'Vasubandhu, Triṃśikā v. 18',
    stem: 'In *Triṃśikā* v. 18 (*sarvabījaṃ hi vijñānaṃ pariṇāmas tathā tathā / yāty anyonyavaśād yena vikalpaḥ sa sa jāyate*), how does Vasubandhu explain the diverse variety of experiences without external objects or a Creator?',
    options: [
      'Through *ālayavijñāna* ("all-seeded consciousness") undergoing manifold transformations through mutual conditioning (*anyonyavaśāt*) with active discriminations, generating every variety of experience',
      'Through *Īśvara* painting mental images directly onto an empty canvas each morning',
      'Through external *paramāṇus* vibrating at different temperatures',
      'Through pure randomness lacking any causal law (*ahetuvāda*)',
    ],
    correctIndex: 0,
    correctExplanation:
      'Realists ask: "If there are no external objects, why do we experience such rich diversity (lions, mountains, sounds, thoughts)?" Verse 18 replies: *sarvabījaṃ vijñānam* (all-seeded *ālaya*) undergoes countless sequential modifications through mutual conditioning (*anyonyavaśāt*) with *pravṛtti-vijñānas*, accounting for full phenomenal diversity via *hetu-pratyaya* alone.',
    teachingTakeaway:
      'Phenomenal richness requires *causal complexity* (*sarvabīja* + *anyonyavaśa*), not mind-independent physical matter.',
    distractorAnalysis: {
      1: {
        trapName: 'Theistic Import',
        whyTempting: 'Berkeleyan God.',
        refutation: 'Buddhism systematically refutes *Īśvara*.',
      },
      2: {
        trapName: 'Atomist Regression',
        whyTempting: 'Common-sense realism.',
        refutation: 'Already refuted in *Viṃśatikā* vv. 11–15.',
      },
      3: {
        trapName: 'Ahetuvāda Error',
        whyTempting: 'Denying external objects looks like denying causes.',
        refutation: 'Verse 18 emphasizes strict causal conditioning (*pariṇāma* via *bīja* and *anyonyavaśa*), rejecting randomness.',
      },
    },
  },
  {
    id: 'yc-q134',
    number: 134,
    tier: 'Basic',
    subfield: 'eight-consciousnesses',
    topic: 'Ocean & Waves Analogy Scope',
    sourceAnchor: 'Triṃśikā v. 15; Laṅkāvatāra Sūtra',
    stem: 'What does the classical Yogācāra analogy comparing *ālayavijñāna* to an ocean and the *pravṛtti-vijñānas* to waves primarily illustrate?',
    options: [
      'That active sensory and mental consciousnesses arise from and subside back into the continuous root-consciousness depending on conditions, being neither rigidly separate substances nor static sameness',
      'That the mind literally contains saltwater and tidal gravity',
      'That once a wave rises, the ocean beneath ceases to exist completely',
      'That waves are permanent and eternal while the ocean is fleeting',
    ],
    correctIndex: 0,
    correctExplanation:
      'Like waves stirred by wind on ocean water (*Triṃśikā* v. 15; *Laṅkāvatāra*), active *pravṛtti-vijñānas* arise conditionally out of *ālayavijñāna*—one or many at a time—while *ālayavijñāna* continues unbroken underneath as their shared support.',
    teachingTakeaway:
      'Unlike Theravāda *bhavaṅga* (which stops whenever a cognitive wave rises), the Yogācāra *ālaya*-ocean persists *concurrently* beneath every wave!',
    distractorAnalysis: {
      1: {
        trapName: 'Absurd Literalism',
        whyTempting: 'Pure distractor.',
        refutation: 'Clearly metaphorical.',
      },
      2: {
        trapName: 'Bhavaṅga Substitution',
        whyTempting: 'Describes Theravāda *bhavaṅga* switching off during *cittavīthi*.',
        refutation: 'An ocean doesn’t vanish when waves appear on its surface; *ālaya* coexists simultaneously with *pravṛtti-vijñānas*.',
      },
      3: {
        trapName: 'Permanence Inversion',
        whyTempting: 'Reverses deep vs. surface.',
        refutation: 'Waves are intermittent and fleeting; *ālaya* is the uninterrupted continuous undercurrent.',
      },
    },
  },
  {
    id: 'yc-q135',
    number: 135,
    tier: 'Advanced',
    subfield: 'eight-consciousnesses',
    topic: 'How Ālaya Differs From Theravāda Bhavaṅga',
    sourceAnchor: 'Asaṅga, Mahāyānasaṃgraha Ch. 1; Theravāda Abhidhamma comparison',
    stem: 'Which structural contrast accurately distinguishes Yogācāra *ālayavijñāna* from Theravāda *bhavaṅga-citta*?',
    options: [
      'Only *bhavaṅga* acts as rebirth-linking consciousness (*paṭisandhi*); *ālayavijñāna* never participates in rebirth',
      '*Bhavaṅga* is interrupted whenever active *cittavīthi* or *nirodhasamāpatti* occurs, whereas *ālayavijñāna* persists *simultaneously* beneath active *pravṛtti-vijñānas*, persists throughout *nirodhasamāpatti*, and acts as the *bīja*-repository perfumed by *vāsanās*',
      '*Ālayavijñāna* is a single wholesome *kāmāvacara* thought-moment, whereas *bhavaṅga* has 8 consciousness layers',
      'There is zero philosophical difference between them; they are just Sanskrit and Pāli spellings of the same word',
    ],
    correctIndex: 1,
    correctExplanation:
      'While both *bhavaṅga* and *ālaya* address subconscious continuity (and *Mahāyānasaṃgraha* 1.11 even cites the Mahīśāsaka/Theravāda *bhavaṅga*-style *ākāśa-skandha* precedents), Theravāda allows only *one* *citta* per moment—so *bhavaṅga* ceases during waking perception and *nirodhasamāpatti*—whereas *ālayavijñāna* operates *concurrently* with surface consciousnesses and survives *nirodhasamāpatti*.',
    teachingTakeaway:
      'Key rule of thumb: *Bhavaṅga* = sequential gap-filler (stops when active mind runs); *Ālaya* = simultaneous root-ocean (never stops until Arhatship/Buddhahood).',
    distractorAnalysis: {
      0: {
        trapName: 'Rebirth Denial Error',
        whyTempting: 'Mentions *paṭisandhi*.',
        refutation: '*Ālayavijñāna* (as *ādāna* / *vipāka*) explicitly functions as the rebirth-appropriating consciousness at conception!',
      },
      2: {
        trapName: 'School Inversion',
        whyTempting: 'Scrambles technical traits.',
        refutation: 'Reverses Theravāda (*bhavaṅga* is a *vipāka* state often of *kāmāvacara* etc.) and Yogācāra (8 consciousnesses).',
      },
      3: {
        trapName: 'Linguistic Reductionism',
        whyTempting: 'Comparative scholars note functional kinship.',
        refutation: 'The two systems differ sharply on simultaneity, *nirodhasamāpatti*, and *bīja* perfuming (and classical Theravāda explicitly rejects *ālayavijñāna* as a doctrine).',
      },
    },
  },
  {
    id: 'yc-q136',
    number: 136,
    tier: 'Expert',
    subfield: 'eight-consciousnesses',
    topic: 'Ālaya’s Four Conditions in Cheng Weishi Lun',
    sourceAnchor: 'Cheng Weishi Lun Ch. 3–7',
    stem: 'In Dharmapāla–Xuanzang’s analysis of the Four Conditions (*catvāraḥ pratyayāḥ*) in *Cheng Weishi Lun* Ch. 7, how does *ālayavijñāna* relate to the "causal condition" (*hetu-pratyaya*)?',
    options: [
      'Only *bījas* (seeds) stored in *ālayavijñāna* producing their own future *bīja*-series or simultaneous manifest dharmas—and active dharmas perfuming *bījas*—constitute true *hetu-pratyaya* (direct generative cause), whereas external objects cannot be *hetu-pratyaya*',
      'Physical atoms are the sole *hetu-pratyaya* of all eight consciousnesses',
      '*Tathatā* is the *hetu-pratyaya* producing defiled *saṃsāra*',
      '*Ālayavijñāna* has no causal condition (*ahetuka*)',
    ],
    correctIndex: 0,
    correctExplanation:
      'In *Cheng Weishi Lun* Ch. 7, Dharmapāla restricts *hetu-pratyaya* ("direct causal condition") strictly to two relationships: (1) *bīja → bīja* (homogeneous sequential seed reproduction), (2) *bīja → manifest dharma* (simultaneous generation), and (3) *manifest dharma → bīja* (*vāsanā* perfuming). All other supportive relations fall under *samanantara*, *ālambana*, or *adhipati* conditions.',
    teachingTakeaway:
      'Notice how Yogācāra tightens Sarvāstivāda’s sprawling *hetu-pratyaya* into the tight cybernetic loop of *bījas* and *manifestations* inside *ālaya*!',
    distractorAnalysis: {
      1: {
        trapName: 'Externalist Intrusion',
        whyTempting: 'Sarvāstivāda counts external causes.',
        refutation: 'Yogācāra denies mind-independent physical atoms.',
      },
      2: {
        trapName: 'Tathatā-Causation Error',
        whyTempting: 'Later *Awakening of Faith* speaks of *tathatā* perfuming ignorance.',
        refutation: 'Xuanzang’s *Cheng Weishi Lun* strictly denies that unconditioned *tathatā* acts as a *hetu-pratyaya* producing conditioned dharmas!',
      },
      3: {
        trapName: 'Uncaused Ground Trap',
        whyTempting: 'Confuses *ālayavijñāna* with eternal *Brahman*.',
        refutation: '*Ālaya* arises every instant conditioned by prior *ālaya* (*samanantara*), *bījas* (*hetu*), and *karma-adhipati*.',
      },
    },
  },
  {
    id: 'yc-q137',
    number: 137,
    tier: 'Intermediate',
    subfield: 'trisvabhava-three-natures',
    topic: 'Three Natures & Language (Abhilāpa)',
    sourceAnchor: 'Asaṅga, Mahāyānasaṃgraha 2.16–20; Bodhisattvabhūmi Ch. 4',
    stem: 'According to Asaṅga, what primary cognitive mechanism turns bare *paratantra* experience into delusive *parikalpita* bondage?',
    options: [
      'Linguistic-conceptual superimposition (*abhilāpa-vāsanā* / *vikalpa*)—taking names and concepts to refer to intrinsic essences (*svabhāva*) existing out there in independent objects and an autonomous self',
      'Opening the physical eyes in sunlight',
      'Practicing *śamatha* meditation without speaking',
      'Accumulating wholesome *dāna* (generosity) toward monastics',
    ],
    correctIndex: 0,
    correctExplanation:
      'Across *Bodhisattvabhūmi* Ch. 4 and *Mahāyānasaṃgraha* Ch. 2, Asaṅga isolates linguistic-conceptual imputation (*nāma-saṃjñā-vikalpa* / *abhilāpa-vāsanā*): mistaking verbal labels and conceptual boundaries for mind-independent *svabhāvas* fabricates *parikalpita* out of *paratantra*.',
    teachingTakeaway:
      'In Yogācāra, *language* (*abhilāpa*) is not neutral labeling; beginningless *abhilāpa-vāsanā* is literally the engine creating dualistic objects!',
    distractorAnalysis: {
      1: {
        trapName: 'Sensory-Blame Error',
        whyTempting: 'Senses present *grāhya* shapes.',
        refutation: 'Bare dependent sensory appearance (*paratantra*) isn’t the error; *conceptual superimposition* of essence/externality (*parikalpita*) is.',
      },
      2: {
        trapName: 'Anti-Contemplative Error',
        whyTempting: 'Pure distractor.',
        refutation: '*Śamatha* actually weakens *vikalpa* rather than creating *parikalpita*.',
      },
      3: {
        trapName: 'Virtue Reversal',
        whyTempting: 'Distractor.',
        refutation: '*Dāna* nourishes wholesome *pāramitā* seeds, not *parikalpita* bondage.',
      },
    },
  },
  {
    id: 'yc-q138',
    number: 138,
    tier: 'Advanced',
    subfield: 'trisvabhava-three-natures',
    topic: 'Three Natures in Madhyāntavibhāga 1.5',
    sourceAnchor: 'Madhyāntavibhāga 1.5 & Bhāṣya',
    stem: 'How does *Madhyāntavibhāga* 1.5 map the Three Natures (*trisvabhāva*) onto the central terms of Verse 1.1 (*artha*/*dvaya*, *abhūta-parikalpa*, and *dvayābhāva*/*śūnyatā*)?',
    options: [
      '*Parikalpita* = the imagined object/duality (*artha*); *Paratantra* = unreal imagination (*abhūta-parikalpa*); *Pariniṣpanna* = the non-existence of duality (*dvayābhāva*)',
      '*Parikalpita* = *śūnyatā*; *Paratantra* = *tathatā*; *Pariniṣpanna* = *ālayavijñāna*',
      '*Parikalpita* = *ālayavijñāna*; *Paratantra* = *kliṣṭamanas*; *Pariniṣpanna* = *manovijñāna*',
      '*Madhyāntavibhāga* never mentions the Three Natures',
    ],
    correctIndex: 0,
    correctExplanation:
      'MAV 1.5 explicitly correlates the two vocabularies: *kalpitaḥ paratantraś ca pariniṣpanna eva ca / arthād abhūtakalpāc ca dvayābhāvāc ca deśitaḥ*—"the imagined is taught with reference to the [dually] imagined object (*artha*), the dependent with reference to *abhūta-parikalpa*, and the consummate with reference to the absence of duality (*dvayābhāva*)."',
    teachingTakeaway:
      'MAV 1.5 is the Rosetta Stone linking Maitreya’s *abhūta-parikalpa* terminology directly to *Saṃdhinirmocana*’s *Trisvabhāva* terminology.',
    distractorAnalysis: {
      1: {
        trapName: 'Scrambled Equivalence',
        whyTempting: 'Uses genuine Sanskrit terms.',
        refutation: 'Completely swaps *parikalpita* and *pariniṣpanna*.',
      },
      2: {
        trapName: '8-Consciousnesses Projection',
        whyTempting: 'Tries to equate the two triads.',
        refutation: 'All three transformation-layers of the 8 consciousnesses belong to *paratantra* / *abhūta-parikalpa*, not one per *svabhāva*.',
      },
      3: {
        trapName: 'False Textual Claim',
        whyTempting: 'MAV Ch. 1 emphasizes *abhūta-parikalpa* first.',
        refutation: 'MAV 1.5 and Ch. 3 (*Tattva*) explicitly organize doctrine around *trisvabhāva*.',
      },
    },
  },
  {
    id: 'yc-q139',
    number: 139,
    tier: 'Expert',
    subfield: 'trisvabhava-three-natures',
    topic: 'Sixfold Analysis of Trisvabhāva in Trisvabhāvanirdeśa',
    sourceAnchor: 'Trisvabhāvanirdeśa vv. 5–26',
    stem: 'In *Trisvabhāvanirdeśa* vv. 5–21, how does the author characterize the paradoxical *being/non-being* and *duality/non-duality* (*sadasattvād dvayādvayāt*) of the Three Natures?',
    options: [
      '*Parikalpita* is characterized by non-existence and duality (appears as two, doesn’t exist); *Paratantra* by existence and non-duality (exists as dependent appearance, lacks real *dvaya*); *Pariniṣpanna* by existence-of-non-existence and non-duality (*abhāvasvabhāva* & *advaya*)',
      'All three natures exist equally and possess real subject-object duality',
      'Only *parikalpita* exists, while *paratantra* and *pariniṣpanna* are illusions',
      '*Pariniṣpanna* is characterized by duality while *parikalpita* is non-dual',
    ],
    correctIndex: 0,
    correctExplanation:
      'TSN vv. 11–21 weaves intricate symmetries: *parikalpita* has the mark of being existent-in-appearance yet utterly non-existent (*sadasattā*) and dual (*dvaya*); *paratantra* exists conditionally as mere appearance (*sat*) without dualistic essence; *pariniṣpanna* has the nature of non-existence (*abhāva-svabhāva* of duality) and absolute non-duality (*advaya*)—explaining why all three are ultimately non-different (*abhinna*) in depth.',
    teachingTakeaway:
      'TSN plays deliberately with *sat/asat* and *dvaya/advaya* pairings to break rigid scholastic categorization before delivering the elephant-illusion climax.',
    distractorAnalysis: {
      1: {
        trapName: 'Uniform Realism Fallacy',
        whyTempting: 'Ignores the *Trisvabhāva* distinctions.',
        refutation: 'Contradicts *Triṃśikā* vv. 20–22 and TSN vv. 1–20.',
      },
      2: {
        trapName: 'Total Ontological Inversion',
        whyTempting: 'Pure distractor.',
        refutation: '*Parikalpita* is never the sole existent.',
      },
      3: {
        trapName: 'Duality Polarity Flip',
        whyTempting: 'Swaps *pariniṣpanna* and *parikalpita*.',
        refutation: '*Pariniṣpanna* is strictly *advaya* (non-dual).',
      },
    },
  },
  {
    id: 'yc-q140',
    number: 140,
    tier: 'Intermediate',
    subfield: 'asraya-paravrtti-wisdoms',
    topic: 'Six Kinds of Āśraya-parāvṛtti in Mahāyānasūtrālaṅkāra / CWSL',
    sourceAnchor: 'Xuanzang, Cheng Weishi Lun Ch. 9–10',
    stem: 'In *Cheng Weishi Lun* Ch. 9–10, why does Dharmapāla distinguish two specific meanings of *āśraya* ("basis") that undergo *parāvṛtti* ("transformation")?',
    options: [
      '1. The *support-basis* of *saṃsāra* and *nirvāṇa* (*ālayavijñāna* holding contaminated and uncontaminated *bījas*, and *paratantra* supporting *parikalpita*/*pariniṣpanna*); 2. The *fruit-basis* attained by abandoning the two *dauṣṭhulyas*—manifesting *Bodhi* (Great Wisdom) and *Nirvāṇa* (*Dharmakāya*)',
      '1. The physical liver; 2. The physical heart',
      '1. Monastic temples; 2. Forest caves',
      '1. Sanskrit grammar; 2. Tibetan script',
    ],
    correctIndex: 0,
    correctExplanation:
      'In *Cheng Weishi Lun* Ch. 9–10, Xuanzang organizes *āśraya-parāvṛtti* systematically into: (a) the *āśraya* that transforms (*ālayavijñāna* as *chi-zhong-yi* holding all seeds, plus *paratantra* as *mi-wu-yi* basis of delusion and truth), and (b) the twofold *phala* realized through abandoning the two obscurations: *Mahābodhi* (Four Wisdoms) and *Mahāparinirvāṇa* (*apratisṭhita-nirvāṇa*).',
    teachingTakeaway:
      '*Āśraya-parāvṛtti* yields two inseparable fruits: *Mahābodhi* (wisdom/Four Jñānas) and *Nirvāṇa* (*tathatā* freed from obscurations).',
    distractorAnalysis: {
      1: {
        trapName: 'Physiological Literalism',
        whyTempting: 'Pure distractor.',
        refutation: '*Āśraya* in *Triṃśikā* v. 29 is psycho-cognitive, not visceral organs.',
      },
      2: {
        trapName: 'Institutional Error',
        whyTempting: 'Pure distractor.',
        refutation: 'Unrelated to *āśraya-parāvṛtti*.',
      },
      3: {
        trapName: 'Philological Distractor',
        whyTempting: 'Pure distractor.',
        refutation: 'Not part of *Cheng Weishi Lun*.',
      },
    },
  },
  {
    id: 'yc-q141',
    number: 141,
    tier: 'Intermediate',
    subfield: 'asraya-paravrtti-wisdoms',
    topic: 'Apratisṭhita-nirvāṇa (Non-Abiding Nirvāṇa)',
    sourceAnchor: 'Asaṅga, Mahāyānasaṃgraha Ch. 9; Cheng Weishi Lun Ch. 10',
    stem: 'What does *apratisṭhita-nirvāṇa* ("non-abiding nirvāṇa") signify in Yogācāra soteriology (*Mahāyānasaṃgraha* Ch. 9 & *Cheng Weishi Lun* Ch. 10)?',
    options: [
      'A temporary heaven lasting only until karma runs out',
      'The supreme Buddha-liberation that neither abides in *saṃsāra* (due to *prajñā* realizing *dharma-nairātmya*) nor retreats into stagnant quiescent *nirvāṇa* (due to *mahākaruṇā* grounded in *Samatā-jñāna*)',
      'Failure to attain liberation due to remaining *kleśāvaraṇa*',
      'Remaining physically alive forever in one body',
    ],
    correctIndex: 1,
    correctExplanation:
      '*Mahāyānasaṃgraha* Ch. 9 culminates *āśraya-parāvṛtti* in *apratisṭhita-nirvāṇa* (one of four kinds of *nirvāṇa* in *Cheng Weishi Lun* Ch. 10): wisdom (*prajñā*) prevents falling back into defiled *saṃsāra*, while great compassion (*karuṇā*) prevents withdrawing into passive *nirupadhiśeṣa* quiescence—enabling tireless *Trikāya* activity throughout *saṃsāra* without being stained by it.',
    teachingTakeaway:
      '*Prajñā* saves from *saṃsāra*; *Karuṇā* saves from quietist *nirvāṇa*. Together they yield *apratisṭhita-nirvāṇa*.',
    distractorAnalysis: {
      0: {
        trapName: 'Deva-Realm Confusion',
        whyTempting: 'Heavenly bliss is temporary.',
        refutation: '*Apratisṭhita-nirvāṇa* is eternal (*dhruva*), unconditioned liberation, not a conditioned heaven.',
      },
      2: {
        trapName: 'Failure Misreading',
        whyTempting: 'Misreads "non-abiding" as "unsettled/incomplete."',
        refutation: '"Non-abiding" means *free from clinging to either extreme*, the highest of the four *nirvāṇas*!',
      },
      3: {
        trapName: 'Physical Immortality Myth',
        whyTempting: 'Confuses timeless activity with physical bodily immortality.',
        refutation: 'Buddhas manifest and dissolve *Nirmāṇakāya* appearances skillfully (*Śākyamuni* showed parinirvāṇa) while *Dharmakāya* transcends birth and death.',
      },
    },
  },
  {
    id: 'yc-q142',
    number: 142,
    tier: 'Advanced',
    subfield: 'asraya-paravrtti-wisdoms',
    topic: 'Nirvikalpa-jñāna vs. Pṛṣṭhalabdha-jñāna',
    sourceAnchor: 'Mahāyānasaṃgraha Ch. 8; Cheng Weishi Lun Ch. 9',
    stem: 'In Yogācāra path theory (*bhūmis* 1–10), how do *mūla-nirvikalpa-jñāna* (fundamental non-conceptual wisdom) and *pṛṣṭhalabdha-jñāna* (subsequently attained post-equipoise wisdom) collaborate?',
    options: [
      '*Nirvikalpa-jñāna* directly realizes *tathatā* without subject-object duality (*grāhya–grāhaka*) in meditative equipoise; *pṛṣṭhalabdha-jñāna* emerges immediately afterward to perceive illusions (*paratantra*) as illusion-like (*māyopama*), speak words, and teach beings skillfully',
      '*Nirvikalpa-jñāna* grasps external atoms while *pṛṣṭhalabdha-jñāna* forgets them',
      'Only ordinary unawakened beings have *nirvikalpa-jñāna*',
      '*Pṛṣṭhalabdha-jñāna* is unwholesome conceptual delusion (*kleśāvaraṇa*)',
    ],
    correctIndex: 0,
    correctExplanation:
      'In *Mahāyānasaṃgraha* Ch. 8 and *Cheng Weishi Lun* Ch. 9, *nirvikalpa-jñāna* (threefold: preparatory, fundamental *mūla*, and subsequent *pṛṣṭhalabdha*) realizes *tathatā* non-dually without even a *nimitta-bhāga* image in equipoise (or with *tathatā*’s bare fusion in Dharmapāla), whereas *pṛṣṭhalabdha-jñāna* operates with pure *nimitta/darśana* appearances—knowing them to be dream-like (*māyopama*)—to engage the world compassionately.',
    teachingTakeaway:
      '*Mūla-jñāna* realizes emptiness (*tathatā*); *pṛṣṭhalabdha-jñāna* navigates conventional reality (*paratantra*) without falling back into *parikalpita* reification.',
    distractorAnalysis: {
      1: {
        trapName: 'Realist Inversion',
        whyTempting: 'Pure distractor.',
        refutation: 'Non-conceptual wisdom never grasps external atoms.',
      },
      2: {
        trapName: 'Path-Level Inversion',
        whyTempting: 'Ordinary sensory perception is also called "non-conceptual" (*nirvikalpaka*) in Pramāṇa!',
        refutation: 'Crucial distinction: sensory *nirvikalpaka-pratyakṣa* lacks language yet remains *sa-āsrava* dualistic; Bodhisattva *lokottara nirvikalpa-jñāna* begins at *darśana-mārga* (1st *bhūmi*) and transcends *grāhya–grāhaka*!',
      },
      3: {
        trapName: 'Anti-Conventional Extreme',
        whyTempting: 'Post-equipoise awareness uses concepts/images.',
        refutation: '*Pṛṣṭhalabdha-jñāna* is pure awakened *kuśala* wisdom seeing phenomena as *māyā*, not *kleśāvaraṇa*.',
      },
    },
  },
  {
    id: 'yc-q143',
    number: 143,
    tier: 'Expert',
    subfield: 'sakara-vs-nirakara',
    topic: 'Three Types of Ālambana / Nimitta-bhāga in Cheng Weishi Lun',
    sourceAnchor: 'Cheng Weishi Lun Ch. 2; Kuiji, Cheng Weishi Lun Shuji',
    stem: 'In Dharmapāla–Xuanzang’s *Cheng Weishi Lun* (and Kuiji’s *Shuji*), how does the threefold classification of cognitive objects (*sanlei jing* 三類境)—*xingjing* 性境, *duyingjing* 獨影境, and *daizhijing* 帶質境—protect *Sākāra* Yogācāra from solipsistic fantasy?',
    options: [
      'By distinguishing (1) *xingjing* (direct perceptual *nimitta* constrained by real *bījas* and shared *bhājana-loka*), (2) *duyingjing* (purely subjective conceptual images like dreams or tortoise hair), and (3) *daizhijing* (mixed projected images like *kliṣṭamanas* taking *ālaya* as "self")',
      'By admitting that *xingjing* consists of external mind-independent physical atoms',
      'By claiming dreams and waking perceptions have the exact same *bīja* constraints',
      'By denying that *kliṣṭamanas* has any cognitive object at all',
    ],
    correctIndex: 0,
    correctExplanation:
      'Xuanzang’s *sanlei jing* (*Three Classes of Cognitive Objects*, Ch. 2 / Kuiji’s commentary) explains why an internalist *sākāra* model still distinguishes perception from fantasy: (1) *xingjing* arises from real *bījas* (sensory/material *rūpa-bījas* in *ālaya*) carrying genuine *arthakriyā*; (2) *duyingjing* is fabricated by *manovijñāna*’s imagination alone; (3) *daizhijing* ("object bearing an underlying substrate") occurs when a deluded gaze misreads a real mental substrate (e.g., *kliṣṭamanas* taking *ālaya*’s *darśana-bhāga* as an *Ātman*).',
    teachingTakeaway:
      'Notice the precision of *daizhijing*: *kliṣṭamanas* doesn’t invent *ālaya* out of thin air; it misreads a real dependent *ālaya* substrate (*zhi*) as an illusory self!',
    distractorAnalysis: {
      1: {
        trapName: 'Externalist Slip',
        whyTempting: '*Xingjing* literally means "real/substantial-nature object."',
        refutation: 'In Faxiang, *xingjing*’s "reality" comes from *paratantra* *bīja*-causality inside consciousness, never mind-independent atoms.',
      },
      2: {
        trapName: 'Dream-Waking Flattening',
        whyTempting: 'Dreams are *duyingjing* whereas waking vision is *xingjing*.',
        refutation: 'The *sanlei jing* schema was invented *precisely* to keep them strictly separated!',
      },
      3: {
        trapName: 'Objectless Kliṣṭamanas Error',
        whyTempting: 'Pure distractor.',
        refutation: '*Triṃśikā* v. 5 explicitly states *kliṣṭamanas* takes *ālaya* as its object (*tad-ālambam*).',
      },
    },
  },
  {
    id: 'yc-q144',
    number: 144,
    tier: 'Intermediate',
    subfield: 'sakara-vs-nirakara',
    topic: 'Xuanzang’s Three-Fold Sākāra Taxonomy vs. Earlier Schools',
    sourceAnchor: 'Cheng Weishi Lun Ch. 2 (Nanda, Dignāga, Sthiramati, Dharmapāla)',
    stem: 'Which ordered sequence accurately charts the four Indian commentators’ positions on the "parts of consciousness" (*bhāga*) recorded in *Cheng Weishi Lun* Ch. 2?',
    options: [
      'Sthiramati = 1 part (*ekabhāga*); Nanda = 2 parts (*nimitta, darśana*); Dignāga = 3 parts (+ *svasaṃvitti*); Dharmapāla = 4 parts (+ *svasaṃvitti-saṃvitti*)',
      'Dharmapāla = 1 part; Dignāga = 2 parts; Nanda = 3 parts; Sthiramati = 4 parts',
      'All four commentators held exactly 3 parts',
      'Xuanzang invented 4 parts in Tibet without mentioning Indian masters',
    ],
    correctIndex: 0,
    correctExplanation:
      'Kuiji famously summarizes the escalation in *Cheng Weishi Lun* Ch. 2 as "An–Nan–Chen–Hu" (安難陳護): **An**hui (Sthiramati) = 1 part; **Nan**tuo (Nanda) = 2 parts; **Chen**na (Dignāga) = 3 parts; **Hu**fa (Dharmapāla) = 4 parts.',
    teachingTakeaway:
      'Remember the classical Chinese mnemonic **An–Nan–Chen–Hu (1–2–3–4)**: Sthiramati (1) → Nanda (2) → Dignāga (3) → Dharmapāla (4).',
    distractorAnalysis: {
      1: {
        trapName: 'Reversed An-Nan-Chen-Hu Order',
        whyTempting: 'Swaps Sthiramati and Dharmapāla.',
        refutation: 'Dharmapāla is always the 4-part champion; Sthiramati is the 1-part *ekabhāga* champion.',
      },
      2: {
        trapName: 'False Consensus',
        whyTempting: 'Dignāga’s 3-part model is very famous.',
        refutation: '*Cheng Weishi Lun* explicitly contrasts 1, 2, 3, and 4 parts.',
      },
      3: {
        trapName: 'Geographical Fabrication',
        whyTempting: 'Pure distractor.',
        refutation: 'Xuanzang studied at Nālandā in India (not Tibet) and faithfully attributed the 4-part doctrine to Dharmapāla’s lineage.',
      },
    },
  },
  {
    id: 'yc-q145',
    number: 145,
    tier: 'Advanced',
    subfield: 'sakara-vs-nirakara',
    topic: 'Three Sub-Schools of Satyākāravāda in Tibetan Doxography',
    sourceAnchor: 'Jñānaśrīmitra; Tibetan Grub mtha’ (e.g., Janggya / Jetsün Chökyi Gyaltsen)',
    stem: 'In Indo-Tibetan doxography (*Grub mtha’*), how do the three sub-schools of *Satyākāravāda* (*rnam bden pa* / True Aspectarians) explain the numerical relation between a variegated visual *ākāra* (like a peacock feather) and the cognizing awareness?',
    options: [
      '1. *Ardhāṇḍa* ("Half-Egg" — subject and object parts arise together like two halves of one egg); 2. *Citra-advaita* ("Variegated Non-Duality" — one undivided cognition appears as many colors); 3. *Sama-saṅkhyā* ("Equal Number" — one distinct moment of consciousness corresponds 1-to-1 to each distinct color point)',
      '1. Four Elements; 2. Five Aggregates; 3. Eighteen Dhātus',
      '1. Paramārtha’s 9th; 2. Xuanzang’s 8th; 3. Theravāda 6th',
      '1. *Parikalpita*; 2. *Paratantra*; 3. *Pariniṣpanna*',
    ],
    correctIndex: 0,
    correctExplanation:
      'Tibetan doxographies (preserving late Indian epistemology) classify *Satyākāravāda* into three exact strategies for reconciling spatial multiplicity with mental unity: *sgo nga phyed tshal ba* (*ardhāṇḍa*, two halves of one egg), *sna tshogs gnyis med pa* (*citra-advaita*, single awareness bearing variegated non-dual image), and *gzung ’dzin grangs mnyam pa* (*sama-saṅkhyā*, matching each color-pixel with an equal number of microscopic mental moments).',
    teachingTakeaway:
      'Look at *Sama-saṅkhyā* ("Equal Number") vs. *Citra-advaita* ("Variegated Non-Duality"): both are heroic attempts by *Satyākāravādins* to dodge Ratnākaraśānti’s mereological boomerang!',
    distractorAnalysis: {
      1: {
        trapName: 'Abhidharma Category Swap',
        whyTempting: 'Standard numerical lists.',
        refutation: 'Completely unrelated to *Satyākāravāda* sub-schools.',
      },
      2: {
        trapName: 'Chinese School Mashup',
        whyTempting: 'Another intra-Yogācāra list.',
        refutation: 'Those are Chinese Yogācāra positions, not the Indo-Tibetan *Satyākāravāda* sub-divisions.',
      },
      3: {
        trapName: 'Trisvabhāva Substitution',
        whyTempting: 'Three-part Yogācāra list.',
        refutation: 'All Yogācārins accept *Trisvabhāva*; it doesn’t distinguish the three *Satyākāravāda* perceptual sub-schools.',
      },
    },
  },
  {
    id: 'yc-q146',
    number: 146,
    tier: 'Expert',
    subfield: 'sakara-vs-nirakara',
    topic: 'Why Cheng Weishi Lun Was Compiled as a Synthesis',
    sourceAnchor: 'Kuiji, Cheng Weishi Lun Shuji; Xuanzang (T1585)',
    stem: 'How did Xuanzang originally intend to translate the ten Indian commentaries on Vasubandhu’s *Triṃśikā*, and why did he instead compile *Cheng Weishi Lun* (成唯識論) centered on Dharmapāla?',
    options: [
      'He originally planned to translate all ten commentaries separately, but his senior assistant Kuiji persuaded him to synthesize them into a single unified treatise (*Cheng Weishi Lun*) adjudicating disputes with Dharmapāla’s Nālandā position as the authoritative norm (*zhengyi*)',
      'He burned the other nine commentaries because he lost them crossing the Taklamakan desert',
      'Dharmapāla’s commentary was the only one written in Sanskrit; the other nine were in Japanese',
      'Emperor Taizong ordered Xuanzang to invent a brand-new 9th consciousness treatise',
    ],
    correctIndex: 0,
    correctExplanation:
      'As recorded in Kuiji’s *Cheng Weishi Lun Shuji*, Xuanzang initially began translating all ten Indian *Triṃśikā* commentaries individually, which proved impossibly repetitive and confusing; Kuiji persuaded him to weave all ten voices together into *Cheng Weishi Lun* (659 CE), systematically testing nine positions (including Sthiramati, Nanda, Dignāga, Candrapāla, etc.) against Dharmapāla’s authoritative synthesis.',
    teachingTakeaway:
      '*Cheng Weishi Lun* is uniquely valuable to modern scholars precisely because Kuiji’s suggestion preserved ten otherwise lost Indian Yogācāra debates in one place.',
    distractorAnalysis: {
      1: {
        trapName: 'Lost-Manuscript Myth',
        whyTempting: 'Xuanzang did lose a small batch of manuscripts crossing the Indus river.',
        refutation: 'He actually brought all ten *Triṃśikā* commentaries safely to Chang’an and began translating them before adopting Kuiji’s editorial plan.',
      },
      2: {
        trapName: 'Linguistic Anachronism',
        whyTempting: 'Faxiang later flourished in Japan as Hossō.',
        refutation: 'All ten commentaries were 6th-century Indian Sanskrit works; Japanese Hossō received *Cheng Weishi Lun* later via Dōshō and Genbō.',
      },
      3: {
        trapName: '9th-Consciousness Inversion',
        whyTempting: 'Paramārtha taught a 9th consciousness.',
        refutation: '*Cheng Weishi Lun* explicitly *rejects* a 9th consciousness.',
      },
    },
  },
  {
    id: 'yc-q147',
    number: 147,
    tier: 'Intermediate',
    subfield: 'sakara-vs-nirakara',
    topic: 'Two Sub-Schools of Alīkākāravāda (Sama-mala vs. Nirmala)',
    sourceAnchor: 'Tibetan Grub mtha’ Doxography (Alīkākāravāda: rnam rdzun dri bcas vs. dri med)',
    stem: 'Within Tibetan doxography’s account of *Alīkākāravāda* (*rnam rdzun pa* / False Aspectarians), what distinguishes "stained" (*dri bcas* / *samala*) from "stainless" (*dri med* / *nirmala*) *Alīkākāravāda*?',
    options: [
      'Whether *avidyā*’s residual dualistic *ākāras* still linger temporarily even inside a Buddha’s wisdom (*samala*) vs. whether a Buddha’s awakened *prakāśa-mātra* is completely free of all false *ākāras* (*nirmala*)',
      'Whether monks wear stained or stainless robes',
      'Whether external physical atoms exist in winter vs. summer',
      'Whether *ālayavijñāna* is located in the head vs. the stomach',
    ],
    correctIndex: 0,
    correctExplanation:
      'Tibetan *Grub mtha’* divides *Alīkākāravāda* into two camps: *samala* (*dri bcas*, "with stain"—holding that even on the Buddha-stage some non-afflictive appearance-traces remain so a Buddha can interact with beings) and *nirmala* (*dri med*, "stainless"—like Ratnākaraśānti’s strict view that Buddhahood’s *prakāśa-mātra* is wholly devoid of false *ākāras*, manifesting *Nirmāṇakāyas* strictly through past vows for the eyes of disciples).',
    teachingTakeaway:
      'Think of the dilemma facing *Alīkākāravāda*: if all *ākāras* are false, does a Buddha perceive anything at all? *Samala* keeps pure traces; *Nirmala* keeps sheer stainless luminosity!',
    distractorAnalysis: {
      1: {
        trapName: 'Vinaya Literalism',
        whyTempting: 'Pure distractor.',
        refutation: '*Samala/nirmala* refers to epistemic *ākāra*-stains, not monastic laundry.',
      },
      2: {
        trapName: 'Seasonal Physics Fabrication',
        whyTempting: 'Pure distractor.',
        refutation: 'Completely nonsensical.',
      },
      3: {
        trapName: 'Anatomical Error',
        whyTempting: 'Pure distractor.',
        refutation: '*Ālaya* is non-spatial consciousness.',
      },
    },
  },
  {
    id: 'yc-q148',
    number: 148,
    tier: 'Basic',
    subfield: 'samdhinirmocana-three-turnings',
    topic: 'Role of Yogācāra in the Four-School Tibetan Ladder',
    sourceAnchor: 'Tibetan Grub mtha’ (Vaibhāṣika → Sautrāntika → Cittamātra → Madhyamaka)',
    stem: 'In classical Indo-Tibetan doxography (*Grub mtha’*), how is Yogācāra (*Cittamātra* / *Sems tsam*) positioned relative to Sautrāntika and Madhyamaka?',
    options: [
      'It is ranked *above* Sautrāntika (because it refutes external physical atoms and teaches *dharma-nairātmya* as subject-object non-duality) and generally *below* Madhyamaka (because Mādhyamikas critique Yogācāra for attributing true existence to *paratantra* and *pariniṣpanna*)',
      'It is ranked *below* Vaibhāṣika as a non-Buddhist *tīrthika* school',
      'It is treated as identical in every respect to Theravāda *Visuddhimagga*',
      'It is ranked above Madhyamaka by every Tibetan school without exception',
    ],
    correctIndex: 0,
    correctExplanation:
      'Standard Tibetan *Grub mtha’* orders the four Buddhist philosophical systems in ascending pedagogical subtlety: (1) Vaibhāṣika, (2) Sautrāntika (both Hīnayāna externalists), (3) *Cittamātra* / Yogācāra (Mahāyāna refuting external objects), and (4) Madhyamaka (refuting intrinsic *svabhāva* even in *paratantra* and *svasaṃvedana*)—though Jonang *Shentong* traditions elevate third-turning *Alīkākāra*/*Tathāgatagarbha* syntheses.',
    teachingTakeaway:
      'Knowing why Madhyamaka places *Cittamātra* on rung #3 out of 4 prepares students directly for the Suite 10 vs. Suite 11 debates!',
    distractorAnalysis: {
      1: {
        trapName: 'Tīrthika Demotion',
        whyTempting: 'Some fierce Prāsaṅgika polemics compare *ālaya* to *ātman*.',
        refutation: 'Even Prāsaṅgika universally honors Yogācāra as an authentic *Mahāyāna Buddhist* school.',
      },
      2: {
        trapName: 'Theravāda Merge',
        whyTempting: 'Pure distractor.',
        refutation: 'Theravāda does not accept *ālayavijñāna* or *vijñaptimātra*.',
      },
      3: {
        trapName: 'Universal Supremacy Myth',
        whyTempting: '*Saṃdhinirmocana* puts itself at #3 (highest).',
        refutation: 'Tibetan *Grub mtha’* (especially Geluk, Sakya, Kagyu, Nyingma *Rangtong* analyses) overwhelmingly places Madhyamaka above *Cittamātra*.',
      },
    },
  },
  {
    id: 'yc-q149',
    number: 149,
    tier: 'Advanced',
    subfield: 'eight-consciousnesses',
    topic: 'Six Dharmas & Ālaya in Triṃśikā vs. Laṅkāvatāra',
    sourceAnchor: 'Laṅkāvatāra Sūtra; Vasubandhu, Triṃśikā vv. 2–4',
    stem: 'How does the *Laṅkāvatāra Sūtra*’s depiction of *ālayavijñāna* differ subtly from Vasubandhu’s *Triṃśikā*?',
    options: [
      'The *Laṅkāvatāra Sūtra* explicitly fuses *ālayavijñāna* with *Tathāgatagarbha* ("womb of the Tathāgata"), describing it as a pure-yet-adventitiously-defiled matrix, whereas *Triṃśikā* treats *ālayavijñāna* strictly as a conditioned *sa-āsrava* karmic *vipāka* stream without *Tathāgatagarbha* vocabulary',
      'The *Laṅkāvatāra Sūtra* denies all eight consciousnesses exist',
      'Vasubandhu’s *Triṃśikā* devotes twenty verses to praising *Tathāgatagarbha* while *Laṅkāvatāra* rejects it',
      'Both texts were written by Bodhidharma in China',
    ],
    correctIndex: 0,
    correctExplanation:
      'Scholars (e.g., Schmithausen, Takasaki, Zimmermann) highlight two distinct textual streams: classical Maitreya–Asaṅga–Vasubandhu *Triṃśikā*/*Cheng Weishi Lun* defines *ālayavijñāna* as strictly conditioned and stained (*anivṛtāvyākṛta*, ceasing as *ālaya* at Arhatship), whereas *Laṅkāvatāra Sūtra* explicitly equates *tathāgatagarbha* with *ālayavijñāna*—paving the way for *Awakening of Faith* and Chan.',
    teachingTakeaway:
      'Always ask: "Are we looking at *Triṃśikā*-style *ālaya* (conditioned *vipāka*) or *Laṅkāvatāra*-style *ālaya-garbha* (synthesis with Buddha-nature)?"',
    distractorAnalysis: {
      1: {
        trapName: 'Reversal of Laṅkāvatāra',
        whyTempting: 'Pure distractor.',
        refutation: '*Laṅkāvatāra* famously systematizes the eight consciousnesses (*aṣṭau vijñānāni*).',
      },
      2: {
        trapName: 'Swapped Attribution',
        whyTempting: 'Tests textual precision.',
        refutation: '*Triṃśikā* never once uses the word *tathāgatagarbha*!',
      },
      3: {
        trapName: 'Chan Legend Confusion',
        whyTempting: 'Bodhidharma famously transmitted the 4-fascicle *Laṅkāvatāra Sūtra* in China.',
        refutation: '*Laṅkāvatāra* is an Indian Sanskrit sūtra translated by Guṇabhadra (443 CE) before Bodhidharma’s era.',
      },
    },
  },
  {
    id: 'yc-q150',
    number: 150,
    tier: 'Expert',
    subfield: 'sakara-vs-nirakara',
    topic: 'Pañca-gotra & Tokuitsu vs. Saichō Debate',
    sourceAnchor: 'Cheng Weishi Lun Ch. 2; Saichō vs. Tokuitsu (*Hossō* vs. *Tendai*, 9th c.)',
    stem: 'Which exact doctrinal clash centered on Yogācāra *gotra* theory drove the celebrated 9th-century Japanese philosophical debate between Tokuitsu (Hossō/Faxiang) and Saichō (Tendai)?',
    options: [
      'Whether *ālayavijñāna* is located in the heart or the brain',
      'Tokuitsu’s Faxiang defense of *pañca-gotra* (holding *icchantikas* permanently lack innate *anāsrava* Buddha-seeds so the Three Vehicles are ultimate) vs. Saichō’s *Ekayāna* defense (*Lotus Sūtra* / *Tathāgatagarbha*, holding every sentient being possesses Buddha-nature and will attain Buddhahood)',
      'Whether *Viṃśatikā* contains 20 verses or 22 verses',
      'Whether Xuanzang ever visited Nālandā',
    ],
    correctIndex: 1,
    correctExplanation:
      'In early Heian Japan, the Hossō (Faxiang) scholar-monk Tokuitsu fiercely defended Dharmapāla–Xuanzang’s *pañca-gotra* doctrine (*Five Spiritual Lineages*, including *agotra/icchantikas* permanently barred from Buddhahood) against Saichō’s Tendai *Ekayāna* (*All beings attain Buddhahood*). This debate (preserved in Saichō’s *Shugo kokkai shō* and *Hokke shūku*) replayed the Tang Chinese Faxiang–Huayan/Tiantai clash at highest rigor.',
    teachingTakeaway:
      'Faxiang’s commitment to *innate anāsrava-bīja determinism* (*pañca-gotra*) remained its proudest logical consistency—and its greatest barrier to East Asian popular dominance.',
    distractorAnalysis: {
      0: {
        trapName: 'Anatomical Distractor',
        whyTempting: 'Pure distractor.',
        refutation: 'Completely unrelated to Tokuitsu vs. Saichō.',
      },
      2: {
        trapName: 'Philological Trivia Trap',
        whyTempting: 'Verse counts vary slightly between Sanskrit and Chinese translations.',
        refutation: 'Saichō and Tokuitsu debated universal Buddhahood vs. *pañca-gotra*, not *Viṃśatikā* verse counts.',
      },
      3: {
        trapName: 'Biographical Doubt Fabrication',
        whyTempting: 'Pure distractor.',
        refutation: 'Xuanzang’s Nālandā stay was universally celebrated by both Hossō and Tendai.',
      },
    },
  },
];
