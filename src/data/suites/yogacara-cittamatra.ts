import type { PhilosophySuite } from '../../types/philosophy.ts';

const yogacaraCittamatraSuite: PhilosophySuite = {
  id: 'yogacara-cittamatra',
  code: '11',
  title: 'Yogācāra, Vijñaptimātra & Eight Consciousnesses',
  subtitle: 'Asaṅga–Vasubandhu, Ālayavijñāna, Three Natures & Sākāra vs. Nirākāra',
  group: 'Mahāyāna Turn & Pramāṇa',
  guideWords: 'ĀLAYA — TRISVABHĀVA',
  summary:
    'Emerging out of contemplative *yoga* lineages in 4th-century Gandhāra and Ayodhyā around the *Saṃdhinirmocana Sūtra* and the Maitreya–Asaṅga corpus (*Yogācārabhūmi*, *Mahāyānasaṃgraha*, *Madhyāntavibhāga*, *Abhidharmasamuccaya*), Yogācāra—also termed *Vijñānavāda* or *Vijñaptimātravāda* ("Representation-Only")—executed the great constructive, phenomenological, and hermeneutical turn of Indian Mahāyāna Buddhism. Framing itself as the definitive (*nītārtha*) Third Turning of the Dharma Wheel to resolve apparent contradictions between Āgama–Abhidharma dharma realism and *Prajñāpāramitā* universal emptiness without collapsing into nihilism (*durgrhīta-śūnyatā*), Yogācāra disambiguated reality through the Three Natures (*trisvabhāva*): *parikalpita* (the completely unreal, conceptually imputed subject-object duality), *paratantra* (the dependently originated stream of cognitive appearances, *abhūta-parikalpa*), and *pariniṣpanna* (not a separate metaphysical heaven, but *paratantra*’s perpetual emptiness of *parikalpita*). Vasubandhu’s *Viṃśatikā* (Twenty Verses) dismantled mind-independent physical atoms (*paramāṇu*) via six-directional mereology while grounding shared spatial-temporal regularity in *karmic consensus* (*sādhāraṇa-vipāka*) and plural intersubjective conditioning (*parasparādhipatitva*), while his *Triṃśikā* (Thirty Verses) mapped all experience onto the Eight Consciousnesses (*ālayavijñāna* storehouse-stream of momentary *bījas*, *kliṣṭamanas* afflicted ego-mentation, and six *pravṛtti-vijñānas*) before dissolving even "mind-only" objectification into non-dual *āśraya-parāvṛtti* (Transformation of Basis) and the Four Awakened Wisdoms. Far from monolithic, the tradition fractured vibrantly across India, China, and Tibet over the ontological status of cognitive aspects (*ākāra*) and Buddha-lineage (*gotra*)—pitting Dharmapāla–Xuanzang’s four-part *sākāra* Faxiang synthesis (*Cheng Weishi Lun*) against Sthiramati’s single-part *ekabhāga* reading, Paramārtha’s ninth *amalavijñāna*, and late Indian *Satyākāravāda* vs. *Alīkākāravāda*.',
  primarySources: [
    'Saṃdhinirmocana Sūtra (Elucidation of the Intention, Chs. 1–10; Xuanzang T676, Bodhiruci T675)',
    'Maitreya–Asaṅga, Yogācārabhūmiśāstra (esp. Bodhisattvabhūmi Ch. 1 Gotra & Ch. 4 Tattvārtha; Viniścayasaṃgrahaṇī)',
    'Maitreya–Asaṅga, Madhyāntavibhāgakārikā (with Vasubandhu’s Bhāṣya & Sthiramati’s Ṭīkā)',
    'Asaṅga, Mahāyānasaṃgraha (Compendium of the Mahāyāna, T1593/T1594; with Vasubandhu’s Bhāṣya)',
    'Asaṅga, Abhidharmasamuccaya (Compendium of Higher Dharma, T1605)',
    'Vasubandhu, Viṃśatikākārikā & Vṛtti (Twenty Verses on Representation-Only, T1590)',
    'Vasubandhu, Triṃśikākārikā (Thirty Verses on Representation-Only, T1586)',
    'Vasubandhu (attr.), Trisvabhāvanirdeśa (Treatise on the Three Natures)',
    'Xuanzang (comp., centering Dharmapāla), Cheng Weishi Lun (Vijñaptimātratāsiddhi, T1585)',
    'Laṅkāvatāra Sūtra (Descent into Laṅkā, T670/T671/T672 — Yogācāra–Tathāgatagarbha synthesis)',
    'Dignāga, Ālambanaparīkṣā & Vṛtti (Investigation of the Perceptual Object, T1624)',
    'Jñānaśrīmitra, Sākārasiddhiśāstra (Treatise Establishing Sākāravāda)',
  ],
  etymologyLexicon: [
    {
      term: 'Yogācāra',
      transliteration: 'योगाचार (rnal ’byor spyod pa / 瑜伽行)',
      tradition: 'Mahāyāna Yogācāra',
      meaning: 'Literally "practice/conduct (*ācāra*) of spiritual discipline/meditation (*yoga*)"; the historical self-designation of contemplative masters whose *samādhi* insights grounded *vijñaptimātra*.',
      source: 'Yogācārabhūmiśāstra; Saṃdhinirmocana Sūtra Ch. 8',
      contrastTerm: 'Vijñānavāda / Cittamātra (later polemical/doxographical labels)',
      teachingCue: 'Remind students the school is named after *yogic practice*, not armchair subjective idealism.',
    },
    {
      term: 'Ālayavijñāna',
      transliteration: 'आलयविज्ञान (kun gzhi rnam par shes pa / 阿賴耶識)',
      tradition: 'Yogācāra',
      meaning: '"Storehouse" or "home/clinging-site" consciousness (from *ā-√lī*, to settle/hide/cling): the 8th, uninterrupted, morally unobscured-neutral (*anivṛtāvyākṛta*) continuum holding all karmic *bījas* and sustaining bodily appropriation.',
      source: 'Saṃdhinirmocana Ch. 5; Mahāyānasaṃgraha Ch. 1; Triṃśikā vv. 2–4',
      contrastTerm: 'Pravṛtti-vijñāna (evolving 6/7 surface consciousnesses)',
      teachingCue: 'Emphasize *srotasaughavat* ("like a rushing torrent") and cessation in Arhatship to block the *Ātman* confusion.',
    },
    {
      term: 'Kliṣṭamanas',
      transliteration: 'क्लिष्टमनस् (nyon yid / 末那識)',
      tradition: 'Yogācāra',
      meaning: '"Afflicted mentation"—the 7th consciousness, whose essence is ceaseless self-referential cogitation (*manana*), leaning on *ālaya* and clinging to *ālaya* as "I/Self" via four root *ātma-kleśas*.',
      source: 'Triṃśikā vv. 5–7; Mahāyānasaṃgraha 1.7',
      contrastTerm: 'Manovijñāna (6th discursive mental consciousness)',
      teachingCue: 'Explain *kliṣṭamanas* as the hidden "ego-watermark" running even during sincere altruistic acts.',
    },
    {
      term: 'Vijñāna-pariṇāma',
      transliteration: 'विज्ञानपरिणाम (rnam shes yongs su gyur pa / 識轉變)',
      tradition: 'Vasubandhu (Triṃśikā)',
      meaning: '"Transformation of consciousness": the threefold momentary causal unfolding (*vipāka*, *manana*, *viṣaya-vijñapti*) within which all talk of self and dharmas occurs metaphorically (*upacāra*).',
      source: 'Vasubandhu, Triṃśikā vv. 1–2, 17–18',
      contrastTerm: 'Sāṃkhya Prakṛti-pariṇāma (static substance evolution)',
      teachingCue: 'Contrast Vasubandhu’s momentary causal replacement (*kṣaṇika*) with Sāṃkhya’s eternal evolving *prakṛti*.',
    },
    {
      term: 'Abhūta-parikalpa',
      transliteration: 'अभूतपरिकल्प (yang dag ma yin kun rtog)',
      tradition: 'Maitreya–Asaṅga (Madhyāntavibhāga)',
      meaning: '"Imagination *of* the unreal" (*tatpuruṣa* compound): the conditionally existent dependent cognitive process that falsely constructs subject-object duality (*grāhya-grāhaka*) where none exists.',
      source: 'Madhyāntavibhāga 1.1–5 & Vasubandhu’s Bhāṣya',
      contrastTerm: 'Dvaya (the non-existent duality projected by it)',
      teachingCue: 'Crucial grammar guard: *abhūta-parikalpa* DOES exist conventionally (*asti*), while the *dvaya* inside it does NOT.',
    },
    {
      term: 'Trisvabhāva',
      transliteration: 'त्रिस्वभाव (ngo bo nyid gsum / 三性)',
      tradition: 'Saṃdhinirmocana / Vasubandhu',
      meaning: 'The Three Natures: *parikalpita* (imagined essence/duality), *paratantra* (condition-dependent cognitive stream), and *pariniṣpanna* (consummate emptiness of *parikalpita* within *paratantra*).',
      source: 'Saṃdhinirmocana Ch. 6; Triṃśikā vv. 20–22; Trisvabhāvanirdeśa',
      contrastTerm: 'Trividha-niḥsvabhāvatā (Three Absences of Own-Being)',
      teachingCue: 'Stress they are *three analytic aspects of one experience*, never three spatially separate realms.',
    },
    {
      term: 'Paramāṇu',
      transliteration: 'परमाणु (rdul phra rab / 極微)',
      tradition: 'Indian Atomism / Vasubandhu’s Critique',
      meaning: 'Hypothetical indivisible, partless physical atom posited by Vaibhāṣika, Sautrāntika, and Vaiśeṣika realists—dismantled by Vasubandhu via the six-directional mereological dilemma.',
      source: 'Vasubandhu, Viṃśatikā vv. 11–15',
      contrastTerm: 'Vijñaptimātra (representation-only without atomic substrata)',
      teachingCue: 'Walk through the central dot + six neighbors dilemma: 6 facets OR zero bulk!',
    },
    {
      term: 'Sākāra vs. Nirākāra',
      transliteration: 'साकार / निराकार (rnam bcas / rnam med)',
      tradition: 'Yogācāra Epistemology',
      meaning: 'Debate over whether phenomenal aspects (*ākāra*, e.g., color/shape) appearing in awareness are genuine dependent modifications of consciousness (*Sākāra* / *Satyākāra*, Dharmapāla & Jñānaśrīmitra) or entirely illusory smudges (*Nirākāra* / *Alīkākāra*, Sthiramati & Ratnākaraśānti).',
      source: 'Cheng Weishi Lun Ch. 2; Sākārasiddhiśāstra; Prajñāpāramitopadeśa',
      contrastTerm: 'Externalist Sākāra (Sautrāntika) vs. Direct Nirākāra (Vaibhāṣika)',
      teachingCue: 'Always specify *externalist* vs. *idealist* frame before applying *sākāra/nirākāra* labels.',
    },
  ],
  progressionLadder: [
    {
      tier: 'Basic',
      focus: 'Core Orientation: Three Turnings, Vijñaptimātra, 8 Consciousnesses & Three Natures',
      competency:
        'Correctly articulate why *Saṃdhinirmocana* distinguishes Three Turnings, what *vijñaptimātra* excludes, how *ālaya* and *kliṣṭamanas* extend the six senses, and what *parikalpita, paratantra, pariniṣpanna* mean via the rope-snake/elephant similes.',
      diagnosticCheck:
        'Can explain in plain language why Yogācāra is neither solipsism nor a disguised *Ātman*, and map the 8 consciousnesses onto the 4 Wisdoms.',
    },
    {
      tier: 'Intermediate',
      focus: 'Deductive Proofs & Textual Architecture: Viṃśatikā, MAV 1.1 & Bīja Dynamics',
      competency:
        'Reconstruct Vasubandhu’s replies to the four realist objections (*deśa, kāla, santāna, kṛtyakriyā*), unpack *Madhyāntavibhāga* 1.1’s double locative, trace mutual *bīja–vāsanā* perfuming, and connect *Trisvabhāva* to *Trividha-niḥsvabhāvatā*.',
      diagnosticCheck:
        'Can contrast *bhavaṅga* with *ālayavijñāna*, and *kliṣṭamanas* (7th) with *manovijñāna* (6th) across sleep and *nirodhasamāpatti*.',
    },
    {
      tier: 'Advanced',
      focus: 'Mereology, Non-Dual Self-Subversion & Path Stratification',
      competency:
        'Execute Vasubandhu’s six-directional *paramāṇu* dilemma (*chāyā-vṛti* included), explain *Triṃśikā* vv. 26–29’s collapse of "mind-only" objectification, master the Six Characteristics of *Bīja* and *Śruta-vāsanā*, and trace *kleśa/jñeyāvaraṇa* removal across the *bhūmis*.',
      diagnosticCheck:
        'Can debate a Prāsaṅgika Mādhyamika over *nītārtha* vs. *neyārtha* and a Sautrāntika over *nirodhasamāpatti* continuity without slipping into eternalism.',
    },
    {
      tier: 'Expert',
      focus: 'Intra-Yogācāra Schisms: Dharmapāla vs. Sthiramati, Paramārtha vs. Xuanzang, Satyākāra vs. Alīkākāra',
      competency:
        'Navigate the ten commentators of *Cheng Weishi Lun* (*An–Nan–Chen–Hu* 1–4 parts, *sanlei jing*, innate vs. perfumed *bījas*, *pañca-gotra* vs. *Ekayāna*), distinguish Paramārtha’s 9th *amalavijñāna* from Xuanzang’s Faxiang, and deploy Ratnākaraśānti’s mereological boomerang against *citra-advaita*.',
      diagnosticCheck:
        'Can adjudicate *Satyākāravāda* vs. *Alīkākāravāda* (*samala/nirmala*) and show how *Alīkākāra* + *Bodhisattvabhūmi* fed Tibetan *Shentong* vs. *Rangtong*.',
    },
  ],
  coreConcepts: [
    {
      id: 'yc-three-turnings',
      name: 'The Three Turnings of the Dharma Wheel',
      tier: 'Basic',
      subfield: 'samdhinirmocana-three-turnings',
      definition:
        'The *Saṃdhinirmocana Sūtra* Ch. 7 hermeneutical taxonomy organizing the Buddha’s entire teaching career into First Turning (Four Noble Truths, *neyārtha*), Second Turning (*Prajñāpāramitā* universal *niḥsvabhāvatā*, *neyārtha*), and Third Turning (*Trisvabhāva* & *Trividha-niḥsvabhāvatā* analytical resolution, *nītārtha* / *niravakāśa*).',
      intuitiveAnalogy:
        'Three stages of medical instruction: naming symptoms (First), ordering complete fasting to break toxic habits (Second), and prescribing a balanced diagnostic chart distinguishing toxins from nutrients (Third).',
      mechanism:
        'By declaring the Second Turning *sāvakāśa* (open to dispute/misreading) and *neyārtha*, Yogācāra neither discards *śūnyatā* nor accepts literal nihilism; it claims the Third Turning explicitly spells out *how* each of the Three Natures lacks own-being.',
      nuanceAndEdgeCases:
        'Prāsaṅgika Madhyamaka (Candrakīrti, Tsongkhapa) accepts the sūtra’s existence as *Buddhavacana* yet completely inverts its hierarchy, declaring the Second Turning *nītārtha* and the Third Turning a provisional accommodation (*neyārtha*).',
      argueAndTeachPlaybook:
        'Always emphasize that "Third Turning" in *Saṃdhinirmocana* is a *hermeneutical* reconciliation of earlier canons, not an attempt to invent a new religion.',
      linkedConceptIds: ['yc-neyartha-nitartha-yogacara', 'yc-trividha-nihsvabhavata'],
      linkedSuiteIds: ['prajnaparamita-mahayana', 'nagarjuna-madhyamaka', 'councils-and-canonization'],
      primarySource: 'Saṃdhinirmocana Sūtra, Ch. 7 (Paramārthasamudgata-parivarta)',
      recallAnchor: '1st Truths (neyārtha) → 2nd Undifferentiated Emptiness (neyārtha) → 3rd Trisvabhāva Distinction (nītārtha).',
    },
    {
      id: 'yc-abhuta-parikalpa',
      name: 'Abhūta-parikalpa (Imagination of the Unreal)',
      tier: 'Intermediate',
      subfield: 'maitreya-asanga-corpus',
      definition:
        'The central ontological concept of Maitreya–Asaṅga’s *Madhyāntavibhāga* (1.1–5): the conditionally arising cognitive stream that constructs unreal subject-object duality (*grāhya-grāhaka*), existing dependently (*asti*) while being empty of the duality it projects (*dvayaṃ tatra na vidyate*).',
      intuitiveAnalogy:
        'Like a desert mirage-shimmer: the cool drinking water does not exist, yet the optical refracting-process *does* occur and is empty of any real water.',
      mechanism:
        'In *Madhyāntavibhāga* 1.1–2, affirming that *abhūta-parikalpa* exists blocks nihilism (*ucchedavāda*), while denying existence to *dvaya* inside it blocks eternalism (*śāśvatavāda*). It maps directly onto *paratantra-svabhāva* in MAV 1.5.',
      nuanceAndEdgeCases:
        'Grammatically, *abhūta-parikalpa* is a *tatpuruṣa* ("construction *of* what is unreal"), never "non-existent construction"—a lethal translation trap.',
      argueAndTeachPlaybook:
        'Use MAV 1.1 to show how early Maitreya–Asaṅga Yogācāra forged its Middle Way *independently* of Berkeleyan idealism, strictly via anti-nihilist *śūnyatā* precision.',
      linkedConceptIds: ['yc-bodhisattvabhumi-tattvartha', 'yc-paratantra-svabhava'],
      linkedSuiteIds: ['nagarjuna-madhyamaka', 'prajnaparamita-mahayana'],
      primarySource: 'Maitreya–Asaṅga & Vasubandhu, Madhyāntavibhāga 1.1–5 & Bhāṣya',
      recallAnchor: 'Abhūta-parikalpo ’sti (process exists) + dvayaṃ na vidyate (duality absent) = MAV Middle Way.',
    },
    {
      id: 'yc-vijnaptimatra',
      name: 'Vijñaptimātratā (Representation-Only)',
      tier: 'Basic',
      subfield: 'vasubandhu-vijnaptimatra',
      definition:
        'Vasubandhu’s signature philosophical thesis (*Viṃśatikā* v. 1; *Triṃśikā* v. 17) that all apparent external objects and autonomous subjects are *cognitive intimations only* (*vijñapti-mātra*), devoid of mind-independent physical *paramāṇu* substrata yet causally ordered through shared karmic maturation.',
      intuitiveAnalogy:
        'Like hairs and double moons seen by an eye-disease sufferer (*taimirika*), or a shared multiplayer simulation: appearances are vivid and rule-governed without corresponding to physical atoms outside experience.',
      mechanism:
        'Established negatively in *Viṃśatikā* via explanatory redundancy (dreams, *pretas*, wet dreams, hell-guards) plus the six-directional refutation of *paramāṇus*, and positively via intersubjective *parasparādhipatitva* and *Triṃśikā*’s threefold *vijñāna-pariṇāma*.',
      nuanceAndEdgeCases:
        'Crucially, *Triṃśikā* vv. 27–28 warns that treating "all this is *vijñaptimātra*" as a grasped object fails true realization: once *grāhya* vanishes, *grāhaka* subjectivity must also dissolve.',
      argueAndTeachPlaybook:
        'Always unpack the suffix *-mātra* ("only") as *anti-externalist negation* (*excluding* independent *artha*), rather than asserting an eternal Cartesian Mind-substance.',
      linkedConceptIds: ['yc-four-realist-objections', 'yc-paramanu-mereological-refutation', 'yc-grhya-grahaka-dvaya'],
      linkedSuiteIds: ['sautrantika-critique', 'pramana-epistemology', 'analytic-buddhist-philosophy'],
      primarySource: 'Vasubandhu, Viṃśatikā vv. 1–22; Triṃśikā vv. 17, 26–28',
      recallAnchor: 'Vijñapti (cognitive appearing) + Mātra (excluding mind-independent objects); no solipsism, no Ātman.',
    },
    {
      id: 'yc-vijnana-parinama',
      name: 'Threefold Vijñāna-pariṇāma (Transformation of Consciousness)',
      tier: 'Basic',
      subfield: 'vasubandhu-vijnaptimatra',
      definition:
        'Vasubandhu’s dynamic architecture (*Triṃśikā* vv. 1–16) analyzing all experience and metaphorical talk of "self" and "dharmas" (*upacāra*) into three momentary transformations of consciousness: (1) *vipāka* (*ālayavijñāna*), (2) *manana* (*kliṣṭamanas*), and (3) *viṣaya-vijñapti* (the six *pravṛtti-vijñānas*).',
      intuitiveAnalogy:
        'A three-tier software stack: background database/OS kernel (*vipāka/ālaya*), continuous ego-tagging daemon (*manana/kliṣṭamanas*), and foreground sensory/conceptual windows (*viṣaya-vijñapti* / six senses).',
      mechanism:
        'Unlike Sāṃkhya *pariṇāma* (an eternal *prakṛti* substance changing surface states), Vasubandhu’s *pariṇāma* is strict momentary causal flux (*kṣaṇikatva*): *bījas* ripen into active cognitions while active cognitions perfume fresh *bījas* back into *ālaya*.',
      nuanceAndEdgeCases:
        'Verse 17 unites all three transformations as *vikalpa* (*paratantra*), clarifying that the *subject-object entities* imagined within them (*yad vikalpyate*) do not exist.',
      argueAndTeachPlaybook:
        'Draw *Triṃśikā* vv. 2–16 as three concentric circles from deepest (*vipāka*, vv. 2–4) to middle (*manana*, vv. 5–7) to surface (*viṣaya-vijñapti*, vv. 8–16).',
      linkedConceptIds: ['yc-alayavijnana', 'yc-klistamanas', 'yc-pravrtti-vijnana-waves'],
      linkedSuiteIds: ['sautrantika-critique', 'theravada-abhidhamma'],
      primarySource: 'Vasubandhu, Triṃśikā vv. 1–18',
      recallAnchor: '1. Vipāka (8th Ālaya) · 2. Manana (7th Kliṣṭamanas) · 3. Viṣaya-vijñapti (1st–6th Senses/Mind).',
    },
    {
      id: 'yc-alayavijnana',
      name: 'Ālayavijñāna (Storehouse Consciousness)',
      tier: 'Basic',
      subfield: 'eight-consciousnesses',
      definition:
        'The eighth, continuous, subliminal consciousness (*Triṃśikā* vv. 2–4; *Mahāyānasaṃgraha* Ch. 1) storing all karmic seeds (*sarva-bījaka*), receiving *vāsanā* perfumings from active consciousnesses, sustaining the somatic body and *bhājana-loka*, and flowing uninterruptedly like a torrent (*srotasaughavat*) until Arhatship/Buddhahood.',
      intuitiveAnalogy:
        'A constantly flowing deep river carrying dissolved minerals (*bījas*): the water changes every single instant (no permanent *Ātman*), yet carries yesterday’s rain forward seamlessly into tomorrow’s delta.',
      mechanism:
        'Morally unobscured-neutral (*anivṛtāvyākṛta*) and paired solely with the five *sarvatraga* factors + *upekṣā* (neutral feeling), *ālayavijñāna* persists through dreamless sleep, fainting, and *nirodhasamāpatti*, solving rebirth and karmic memory without Vaibhāṣika tri-temporal realism or Sautrāntika materialism.',
      nuanceAndEdgeCases:
        'In classical Indian Yogācāra (*Triṃśikā* v. 4, *Cheng Weishi Lun* Ch. 3), *ālayavijñāna* is strictly *conditioned* and ceases its *ālaya*-role in Arhatship (*arhattve tad-vyāvṛttiḥ*), transforming into *Ādarśa-jñāna* at Buddhahood—never to be conflated uncritically with unconditioned *Tathāgatagarbha*.',
      argueAndTeachPlaybook:
        'Always pair every explanation of *ālayavijñāna* with its five anti-*Ātman* guards: momentary, torrential, neutral, dependent, and ceasing at liberation.',
      linkedConceptIds: ['yc-bija-six-characteristics', 'yc-vasana-mutual-perfuming', 'yc-nirodhasamapatti-continuity'],
      linkedSuiteIds: ['sautrantika-critique', 'theravada-abhidhamma', 'tathagatagarbha-synthesis'],
      primarySource: 'Saṃdhinirmocana Ch. 5; Mahāyānasaṃgraha Ch. 1; Triṃśikā vv. 2–4',
      recallAnchor: '8th Consciousness: Anivṛtāvyākṛta + Upekṣā + 5 Sarvatragas; torrent of bījas ceasing in Arhatship.',
    },
    {
      id: 'yc-klistamanas',
      name: 'Kliṣṭamanas (Afflicted Mentation / Seventh Consciousness)',
      tier: 'Intermediate',
      subfield: 'eight-consciousnesses',
      definition:
        'The seventh consciousness (*Triṃśikā* vv. 5–7), whose essence is continuous ego-referential reflection (*mananātmakam*), perpetually resting on *ālayavijñāna* and misapprehending it as a permanent "Self" (*Ātman*) via four innate afflictions (*ātma-dṛṣṭi, ātma-moha, ātma-māna, ātma-sneha*).',
      intuitiveAnalogy:
        'A silent background watermark-generator stamping "MINE / ME" onto every file entering and leaving the hard drive—even when the foreground screen is watching a selfless charity act.',
      mechanism:
        'Morally obscured-neutral (*nivṛtāvyākṛta*), *kliṣṭamanas* runs continuously through waking life, dreams, and fainting, explaining why ordinary beings possess persistent *ahaṃkāra* even during wholesome *manovijñāna* acts. It ceases only in *nirodhasamāpatti*, supramundane *lokottara-mārga*, and Arhatship (v. 7).',
      nuanceAndEdgeCases:
        'In *Cheng Weishi Lun* Ch. 4, Dharmapāla specifies that *kliṣṭamanas* clings specifically to *ālayavijñāna*’s *darśana-bhāga* ("seeing-part") as its counterfeit "Self," and expands its *caitta* entourage from 9 to 18.',
      argueAndTeachPlaybook:
        'Show how *kliṣṭamanas* explains **spiritual egoism**: you can practice selfless generosity in the 6th consciousness while the 7th quietly congratulates "Me!"',
      linkedConceptIds: ['yc-alayavijnana', 'yc-samata-jnana', 'yc-sarvatraga-mental-factors'],
      linkedSuiteIds: ['buddhavacana-nikayas', 'theravada-abhidhamma'],
      primarySource: 'Vasubandhu, Triṃśikā vv. 5–7; Mahāyānasaṃgraha 1.7',
      recallAnchor: '7th Consciousness: Nivṛtāvyākṛta + 4 Ātma-kleśas; clings to Ālaya; pauses in Nirodha/Lokottara/Arhat.',
    },
    {
      id: 'yc-trisvabhava',
      name: 'Trisvabhāva (The Three Natures Framework)',
      tier: 'Basic',
      subfield: 'trisvabhava-three-natures',
      definition:
        'Yogācāra’s master ontological-phenomenological triad (*Saṃdhinirmocana* Ch. 6; *Triṃśikā* vv. 20–25; *Trisvabhāvanirdeśa*): *parikalpita* (imagined essence/subject-object split, utterly non-existent), *paratantra* (condition-dependent cognitive flow, conventionally real), and *pariniṣpanna* (*paratantra*’s eternal emptiness of *parikalpita*, neither identical to nor different from *paratantra*).',
      intuitiveAnalogy:
        'In a magician’s elephant-illusion (*Trisvabhāvanirdeśa* vv. 27–30): the *real elephant* panicked over = *parikalpita*; the *shimmering visual shape* produced by mantra and wood = *paratantra*; the *non-existence of any real elephant in that shape* = *pariniṣpanna*.',
      mechanism:
        'By mapping the Three Absences of Own-Being (*trividha-niḥsvabhāvatā*) onto these three modes, Yogācāra preserves dependent causation (*paratantra*) against nihilism while eliminating essentialist reification (*parikalpita*) and avoiding transcendent dualism (*pariniṣpanna = sadā rahitatā*).',
      nuanceAndEdgeCases:
        'Never treat *Trisvabhāva* as three separate tiers of objects or three worlds; *Triṃśikā* v. 22 compares *pariniṣpanna* and *paratantra* to impermanence and a pot (*anityatādivat*).',
      argueAndTeachPlaybook:
        'Teach *Trisvabhāva* as a diagnostic lens: for any troubling experience, ask what is *parikalpita* (drop it), what is *paratantra* (understand its conditions), and where is *pariniṣpanna* (right there in the absence of duality!).',
      linkedConceptIds: ['yc-parikalpita-svabhava', 'yc-paratantra-svabhava', 'yc-parinispanna-svabhava', 'yc-tsn-magical-elephant'],
      linkedSuiteIds: ['nagarjuna-madhyamaka', 'chinese-buddhist-schools', 'tibetan-scholasticism'],
      primarySource: 'Saṃdhinirmocana Ch. 6; Triṃśikā vv. 20–25; Trisvabhāvanirdeśa',
      recallAnchor: 'Parikalpita (absent illusion) · Paratantra (dependent flow) · Pariniṣpanna (Paratantra empty of Parikalpita).',
    },
    {
      id: 'yc-asraya-paravrtti',
      name: 'Āśraya-parāvṛtti & the Four Awakened Wisdoms',
      tier: 'Intermediate',
      subfield: 'asraya-paravrtti-wisdoms',
      definition:
        'The soteriological culmination of Yogācāra (*Triṃśikā* vv. 29–30; *Mahāyānasūtrālaṅkāra* Ch. 9; *Cheng Weishi Lun* Ch. 10): abandoning the twofold *dauṣṭhulya* (*kleśāvaraṇa* & *jñeyāvaraṇa*) overturns the cognitive basis (*ālayavijñāna*), revolutionizing the Eight Consciousnesses into the Four Wisdoms (*Ādarśa*, *Samatā*, *Pratyavekṣaṇa*, *Kṛtyānuṣṭhāna*) and Three Buddha-Bodies (*Trikāya*).',
      intuitiveAnalogy:
        'Rather than smashing a compromised computer, you purge its malware (*āvaraṇa*) and flip every compromised process into peak clean performance: storage becomes a flawless mirror, ego-division becomes equality-compassion, thought becomes precision teaching, and senses become effortless helpful action.',
      mechanism:
        '8th *Ālaya* → *Ādarśa-jñāna* (*Dharmakāya*/*Svābhāvika*); 7th *Kliṣṭamanas* → *Samatā-jñāna* (unconditional *mahākaruṇā* / *Saṃbhogakāya* foundation); 6th *Manovijñāna* → *Pratyavekṣaṇa-jñāna* (*Saṃbhogakāya* preaching); 1st–5th senses → *Kṛtyānuṣṭhāna-jñāna* (*Nirmāṇakāya* activities)—realizing *apratisṭhita-nirvāṇa*.',
      nuanceAndEdgeCases:
        'In Dharmapāla–Xuanzang, *Samatā* and *Pratyavekṣaṇa* first ignite intermittently on the 1st *bhūmi* (*darśana-mārga*), whereas *Ādarśa* and *Kṛtyānuṣṭhāna* consummate strictly at Buddhahood’s *vajropama-samādhi*. Also note *acitta* in v. 29 means *non-dual lokottara-jñāna*, never blank unconsciousness.',
      argueAndTeachPlaybook:
        'Present the 8 → 4 → 3 chart as proof that Buddhist awakening is *maximal cognitive clarity and compassionate responsiveness*, not annihilating the mind.',
      linkedConceptIds: ['yc-dvidha-avarana', 'yc-adarsa-jnana', 'yc-samata-jnana', 'yc-pratyaveksana-jnana', 'yc-krtyanusthana-jnana'],
      linkedSuiteIds: ['prajnaparamita-mahayana', 'vajrayana-tantra', 'tathagatagarbha-synthesis'],
      primarySource: 'Vasubandhu, Triṃśikā vv. 29–30; Mahāyānasūtrālaṅkāra 9.67–76; Cheng Weishi Lun Ch. 10',
      recallAnchor: '8→Ādarśa (Mirror) · 7→Samatā (Equality) · 6→Pratyavekṣaṇa (Discerning) · 1–5→Kṛtyānuṣṭhāna (Accomplishing).',
    },
    {
      id: 'yc-sakara-vs-nirakara',
      name: 'Sākāravāda vs. Nirākāravāda Intra-Yogācāra Schism',
      tier: 'Advanced',
      subfield: 'sakara-vs-nirakara',
      definition:
        'The overarching internal Yogācāra split over whether phenomenal images/aspects (*ākāra* / *nimitta-bhāga*) are real dependent transformations of consciousness (*Sākāra* / *Satyākāravāda*: Dharmapāla–Xuanzang 4-part *catur-bhāga* and Jñānaśrīmitra’s *citra-advaita*) or false *avidyā*-born illusions stripped away in pure luminous awareness (*Nirākāra* / *Alīkākāravāda*: Sthiramati’s 1-part *ekabhāga*, Paramārtha’s 9th *amalavijñāna*, and Ratnākaraśānti’s *prakāśa-mātra*).',
      intuitiveAnalogy:
        'When a flawless crystal reflects a blue patch: is the "blueness" a genuine dependent texture of the dynamic crystal-mind (*Sākāra*), or a wholly false illusion (*alīka*) absent from the crystal’s pure colorless luminosity (*Nirākāra*)?',
      mechanism:
        'Both sides deny mind-independent physical matter and affirm reflexive *svasaṃvedana*; they divide over *Triṃśikā* v. 17, the status of *anāsrava* Buddha-perception, and whether *ekānekaviyoga* mereology refutes variegated mental *ākāras* just as fatally as physical *paramāṇus*.',
      nuanceAndEdgeCases:
        'Never conflate *idealist* *Sākāra/Nirākāra* with *externalist* *Sākāra* (Sautrāntika) vs. *Nirākāra* (Vaibhāṣika); in China, this divide also intertwined with *pañca-gotra* vs. *Ekayāna* and 8 consciousnesses (Xuanzang) vs. 9th *amalavijñāna* (Paramārtha).',
      argueAndTeachPlaybook:
        'Use the "An–Nan–Chen–Hu" (1–2–3–4 *bhāga*) ladder and the *Jñānaśrīmitra vs. Ratnākaraśānti* clash to show Yogācāra as a centuries-long living dialectical tradition.',
      linkedConceptIds: ['yc-catur-bhaga-dharmapala', 'yc-sthiramati-ekabhaga', 'yc-paramartha-amalavijnana', 'yc-satyakara-vs-alikakara'],
      linkedSuiteIds: ['pramana-epistemology', 'chinese-buddhist-schools', 'tibetan-scholasticism'],
      primarySource: 'Cheng Weishi Lun Ch. 2; Sthiramati, Triṃśikābhāṣya; Sākārasiddhiśāstra; Prajñāpāramitopadeśa',
      recallAnchor: 'Dharmapāla/Jñānaśrī (Sākāra: ākāras real in paratantra) vs. Sthiramati/Paramārtha/Ratnākaraśānti (Nirākāra: ākāras false).',
    },
  ],
  conceptualChains: [
    {
      id: 'yc-chain-vijnana-to-jnana',
      title: 'The Grand Yogācāra Arc: Vijñaptimātra to Āśraya-parāvṛtti',
      subfield: 'asraya-paravrtti-wisdoms',
      arcSummary:
        'Connects the epistemological critique of external matter, the eight-consciousness model, the Three Natures, and the soteriological transformation into the Four Wisdoms.',
      synthesisTakeaway:
        'Yogācāra epistemology is never an end in itself; dismantling external *grāhya* is the first lever that dissolves internal *grāhaka* and unleashes *Four-Wisdom* Buddha activity.',
      linkedConceptIds: ['yc-vijnaptimatra', 'yc-alayavijnana', 'yc-trisvabhava', 'yc-asraya-paravrtti'],
      steps: [
        {
          stepNumber: 1,
          label: 'Deconstruct External Matter',
          thinkerOrText: 'Vasubandhu, Viṃśatikā vv. 1–15',
          claim: 'Indivisible physical *paramāṇus* fail six-directional mereology, while *karmic consensus* already explains shared experience.',
          transitionWhy: 'Shifts explanatory weight entirely onto the dependent stream of *vijñapti* transformations.',
        },
        {
          stepNumber: 2,
          label: 'Map the Threefold Cognitive Machine',
          thinkerOrText: 'Vasubandhu, Triṃśikā vv. 1–19',
          claim: 'Experience unfolds across *ālayavijñāna* (*bīja* storehouse), *kliṣṭamanas* (ego-clinging), and six *pravṛtti-vijñānas* via mutual *vāsanā* perfuming.',
          transitionWhy: 'Identifies exactly where *saṃsāric* bondage (*grāha-dvaya-vāsanā*) is reproduced every instant.',
        },
        {
          stepNumber: 3,
          label: 'Disambiguate via Trisvabhāva',
          thinkerOrText: 'Triṃśikā vv. 20–25 / TSN vv. 27–33',
          claim: 'Subject-object duality (*parikalpita*) is utterly unreal inside the dependent stream (*paratantra*), whose freedom from that duality is *pariniṣpanna*.',
          transitionWhy: 'Shows liberation does not destroy experience—it strips *parikalpita* reification from *paratantra*.',
        },
        {
          stepNumber: 4,
          label: 'Transcend Mind-Only & Revolutionize Basis',
          thinkerOrText: 'Triṃśikā vv. 26–30 / Cheng Weishi Lun Ch. 10',
          claim: 'Letting go of even "mind-only" objectification extinguishes *grāhaka*, clearing twofold *dauṣṭhulya* and turning the 8 consciousnesses into the 4 Wisdoms.',
          transitionWhy: 'Consummates *apratisṭhita-nirvāṇa* and *Trikāya* compassion.',
        },
      ],
    },
    {
      id: 'yc-chain-trisvabhava-hermeneutic',
      title: 'From Prajñāpāramitā Paradox to Three-Natures Clarity',
      subfield: 'trisvabhava-three-natures',
      arcSummary:
        'Traces how Yogācāra resolves the crisis of unqualified emptiness (*sarvadharma-niḥsvabhāvatā*) via the *Saṃdhinirmocana* and *Madhyāntavibhāga* precision tools.',
      synthesisTakeaway:
        'Every apparent contradiction in Mahāyāna sūtras dissolves once you specify *which* of the Three Natures—and *which* of the Three Non-Natures—is under discussion.',
      linkedConceptIds: ['yc-three-turnings', 'yc-abhuta-parikalpa', 'yc-trisvabhava'],
      steps: [
        {
          stepNumber: 1,
          label: 'The Canonical Antinomy',
          thinkerOrText: 'Saṃdhinirmocana Sūtra Ch. 7',
          claim: 'First Turning teaches specific dharmas; Second Turning teaches all dharmas lack own-being and are unarisen.',
          transitionWhy: 'Taken flatly, either Abhidharma is false or *Prajñāpāramitā* slips into nihilism.',
        },
        {
          stepNumber: 2,
          label: 'The Locative Rule of Emptiness',
          thinkerOrText: 'Asaṅga, Bodhisattvabhūmi Ch. 4 & MAV 1.1',
          claim: 'Emptiness requires a dependent locus (*vastu* / *abhūta-parikalpa*) empty *of* duality (*yena śūnyaṃ tad asad, yatra śūnyaṃ tad sad*).',
          transitionWhy: 'Prevents *durgrhīta-śūnyatā* (total annihilationism) without reviving independent *svabhāva*.',
        },
        {
          stepNumber: 3,
          label: 'Trividha-niḥsvabhāvatā',
          thinkerOrText: 'Saṃdhinirmocana Ch. 7 / Triṃśikā vv. 23–25',
          claim: '*Parikalpita* lacks *lakṣaṇa*, *paratantra* lacks *utpatti* (self-origination), and *pariniṣpanna* is *paramārtha-niḥsvabhāva*.',
          transitionWhy: 'Honors "all dharmas lack *svabhāva*" across three non-contradictory registers.',
        },
        {
          stepNumber: 4,
          label: 'Non-Dual Pot & Impermanence Synthesis',
          thinkerOrText: 'Triṃśikā v. 22 / TSN vv. 27–33',
          claim: '*Pariniṣpanna* is neither identical with nor separate from *paratantra*, realized simultaneously (*yugapad*) by seeing through the illusion.',
          transitionWhy: 'Closes the door on both Vedāntic absolutism and nihilistic *śūnyatā*.',
        },
      ],
    },
    {
      id: 'yc-chain-eight-consciousnesses-feedback',
      title: 'The Cybernetic Loop of Karma Across Eight Consciousnesses',
      subfield: 'eight-consciousnesses',
      arcSummary:
        'Follows a single volitional act from sensory surface perception down into *ālayavijñāna*, *kliṣṭamanas*, and back up into future karmic experience.',
      synthesisTakeaway:
        'Samsaric bondage is a self-sustaining circular feedback loop across the 8th, 7th, and 6th consciousnesses—requiring *nirvikalpa-jñāna* to break.',
      linkedConceptIds: ['yc-alayavijnana', 'yc-klistamanas', 'yc-vijnana-parinama'],
      steps: [
        {
          stepNumber: 1,
          label: 'Latent Seed Maturation',
          thinkerOrText: 'Triṃśikā v. 2, 18 / Cheng Weishi Lun Ch. 2',
          claim: 'Momentary *bījas* inside *ālayavijñāna* ripen simultaneously (*sahabhū*) with auxiliary conditions to manifest sensory/mental appearances.',
          transitionWhy: 'Generates the raw phenomenological field (*bhājana-loka* and sensory *nimitta*).',
        },
        {
          stepNumber: 2,
          label: 'Pre-Reflective Ego Tagging',
          thinkerOrText: 'Triṃśikā vv. 5–6',
          claim: '*Kliṣṭamanas* leans on *ālaya*’s *darśana-bhāga* and stamps "I/mine" onto the stream via the four *ātma-kleśas*.',
          transitionWhy: 'Colors the sixth consciousness (*manovijñāna*) with subtle self-interest.',
        },
        {
          stepNumber: 3,
          label: 'Volitional Action in Surface Mind',
          thinkerOrText: 'Triṃśikā vv. 8–14',
          claim: 'The 6th *manovijñāna* generates ethically potent *kuśala* or *akuśala* *cetanā* responding to dualistic objects.',
          transitionWhy: 'Unlike neutral *ālaya*, surface *pravṛtti-vijñānas* carry active perfuming force (*neng-xun*).',
        },
        {
          stepNumber: 4,
          label: 'Simultaneous Vāsanā Re-Imprinting',
          thinkerOrText: 'Mahāyānasaṃgraha 1.24–27 / Triṃśikā v. 19',
          claim: 'Active *cetanā* and *grāha-dvaya* immediately perfume new *dengliu* and *yishu* seeds back into receptive *ālayavijñāna*, fueling future *vipāka*.',
          transitionWhy: 'Completes the unbroken *saṃsāric* circle without needing eternal *Ātman* or eternal past *dharmas*.',
        },
      ],
    },
  ],
  argumentReconstructions: [
    {
      id: 'yc-arg-main-vimsatika',
      title: 'Vasubandhu’s Master Dilemma Against External Matter (Viṃśatikā vv. 11–15)',
      subfield: 'vasubandhu-vijnaptimatra',
      proponent: 'Vasubandhu',
      sourceWork: 'Viṃśatikākārikā & Vṛtti vv. 11–15',
      premises: [
        'Any mind-independent physical object of perception must be either (a) a single macroscopic whole (*avayavin*), (b) uncombined plural indivisible atoms (*paramāṇu*), or (c) spatial aggregates (*saṃhata*) of indivisible atoms.',
        'Macroscopic wholes fail empirical perception (we never perceive front and back simultaneously as one indivisible unit), and isolated single *paramāṇus* are imperceptible.',
        'If indivisible atoms aggregate into macroscopic shapes, a central atom connecting with six directional neighbors either has six spatial facets (*ṣaḍaṃśatā*, contradicting indivisibility), or all six occupy the identical point (*samāna-deśatva*, collapsing any macroscopic bulk to one dimensionless point—and even non-touching spaced atoms cannot cast directional shadows *chāyā* or block *āvṛti* without distinct directional sides).',
      ],
      bridgeRule: 'Exhaustive Disjunctive Elimination: If every logically possible mereological structure for external physical matter fails under geometric/perceptual scrutiny, mind-independent physical matter cannot exist.',
      conclusion: 'Therefore, apparent extended objects are *vijñaptimātra* (cognitive representations without external atomic substrata).',
      steelmanVersion:
        'Even before invoking introspective idealism, realist physics collapses on its own geometric assumptions: you cannot construct spatially extended bodies out of genuinely partless points.',
      classicObjection:
        'Saṅghabhadra (*Nyāyānusāra*) & Nyāya: Atoms do not fuse in contact; spaced aggregates (*saṃghāta-paramāṇu*) act jointly as perceptual causes without individual atoms needing spatial parts.',
      counterReply:
        'Vasubandhu (*Viṃśatikā* v. 14) & Dignāga (*Ālambanaparīkṣā*): Spaced atoms still require distinct east/west-facing sides to explain directional occlusion (*āvṛti*) and shadow (*chāyā*), and a nominal collective shape not present in any real atom fails Dignāga’s *ākāra* resemblance criterion.',
      seminarDebateMove:
        'Compare Vasubandhu’s six-facet dilemma with Zeno’s paradoxes of extension and Kant’s Second Antinomy.',
      teachingAnalogy:
        'Try stacking seven zero-dimensional points into a 3D cube: either the center point has six distinct faces (so it has parts!), or all seven share one point (so the Himalayan mountains shrink to zero width!).',
    },
    {
      id: 'yc-arg-main-alaya-nirodha',
      title: 'The Continuity Proof for Ālayavijñāna (Mahāyānasaṃgraha & Karmasiddhi)',
      subfield: 'eight-consciousnesses',
      proponent: 'Asaṅga & Vasubandhu',
      sourceWork: 'Mahāyānasaṃgraha Ch. 1; Karmasiddhiprakaraṇa',
      premises: [
        'During *nirodhasamāpatti* (cessation attainment), deep dreamless sleep, and embryonic conception (*pratisandhi*), all six surface consciousnesses (*pravṛtti-vijñānas*, including *manovijñāna*) completely cease.',
        'Yet the yogin in *nirodhasamāpatti* maintains bodily warmth and intact faculties (unlike a corpse) and later emerges with intact memories and karmic continuity.',
        'Vaibhāṣika appeals to *prāpti* fail Sautrāntika nominalism, and Sautrāntika appeals to mind sprouting directly from physical organs (*rūpa-bīja*) violate homogeneous mental causality (*samanantara-pratyaya*), risking materialism.',
      ],
      bridgeRule: 'To preserve biological life-appropriation and unbroken karmic/mental continuity across complete interruptions of the six surface consciousnesses without positing an eternal *Ātman*, a continuous, neutral, momentary subliminal consciousness is required.',
      conclusion: 'Therefore, an eighth, torrent-like storehouse consciousness (*ālayavijñāna*) operates continuously beneath the six *pravṛtti-vijñānas* until Arhatship/Buddhahood.',
      steelmanVersion:
        'Far from being a mystical add-on, *ālayavijñāna* is the minimal Abhidharma-consistent causal mechanism capable of explaining unconscious biological continuity and post-cessation emergence.',
      classicObjection:
        'Candrakīrti (*Madhyamakāvatāra* 6.39–44): Positing an underlying *ālayavijñāna* merely disguises an eternal *Ātman* (*upādātṛ*) in Buddhist terminology; mere *śūnyatā* and sequential *pratītyasamutpāda* already allow karma to ripen without a storehouse!',
      counterReply:
        'Vasubandhu (*Triṃśikā* v. 4): An *Ātman* is permanent, unitary, and unaffected; *ālayavijñāna* perishes and renews every instant (*srotasaughavat*), shifts with *vāsanās*, depends on five *sarvatraga* factors, and *ceases* at Arhatship—making it the antithesis of *Ātman*.',
      seminarDebateMove:
        'Ask students: "In Candrakīrti’s critique, how *can* a completely extinct past deed produce a fruit eons later without *either* Sarvāstivāda past-existence *or* *ālaya-bījas*?" Compare both answers carefully.',
      teachingAnalogy:
        'When your laptop enters deep sleep, the display and active apps (*pravṛtti-vijñānas*) shut off completely, yet RAM/SSD state retention (*ālayavijñāna*) keeps the session intact rather than letting the machine die.',
    },
    {
      id: 'yc-arg-main-sakara-nirakara',
      title: 'Dharmapāla (Sākāra) vs. Sthiramati / Ratnākaraśānti (Nirākāra) on Ākāra Reality',
      subfield: 'sakara-vs-nirakara',
      proponent: 'Dharmapāla vs. Sthiramati & Ratnākaraśānti',
      sourceWork: 'Cheng Weishi Lun Ch. 2 vs. Triṃśikābhāṣya & Prajñāpāramitopadeśa',
      premises: [
        'Both sides agree mind-independent physical matter does not exist and every moment of awareness is reflexively self-aware (*svasaṃvedana*).',
        'Dharmapāla (*Sākāra*) argues *Triṃśikā* v. 17 leaves the functional subject-object divisions (*nimitta-bhāga* and *darśana-bhāga*) inside *paratantra* alongside *svasaṃvitti*, because without real *nimitta/darśana* divisions neither vivid sensory *arthakriyā* nor a Buddha’s *Pratyavekṣaṇa-jñāna* teaching beings could operate.',
        'Sthiramati (*Ekabhāga*) and Ratnākaraśānti (*Alīkākāravāda*) counter that splitting one unified awareness into real *darśana*/*nimitta* or variegated blue-yellow *ākāras* reintroduces subject-object duality and violates Vasubandhu’s own *one-vs.-many* mereological razor.',
      ],
      bridgeRule: 'Whichever theory preserves *both* non-dual unity of ultimate cognition *and* epistemic intelligibility of conventional diversity wins the intra-Yogācāra debate.',
      conclusion: 'Yogācāra divides permanently into *Sākāravāda* (retaining pure dependent *ākāras* even in Buddhahood’s *Svasaṃbhogakāya*) and *Nirākāravāda* (stripping all *ākāras* as false *alīka* illusions upon pure *prakāśa-mātra*).',
      steelmanVersion:
        'Both positions expose a genuine philosophical tension inside idealism: *Sākāra* protects phenomenology and Buddha-activity (*how does a Buddha know beings?*), while *Nirākāra* protects non-dual purity (*how can undivided awareness hold variegated shapes?*).',
      classicObjection:
        'Prāsaṅgika Madhyamaka (Śāntideva & Candrakīrti): *Both* Yogācāra camps fail because they leave *svasaṃvedana* itself standing as an inherently real, self-validating absolute!',
      counterReply:
        'Dignāga/Dharmapāla/Ratnākaraśānti: Without *svasaṃvedana* (immediate non-dual self-luminosity), no cognition could ever be known or remembered—rejecting reflexivity collapses epistemology into infinite regress.',
      seminarDebateMove:
        'Run a 3-way tribunal in seminar: Dharmapāla (*Sākāra*), Ratnākaraśānti (*Alīkākāra*), and Candrakīrti (*Prāsaṅgika*) arguing over a single perception of a blue lotus!',
      teachingAnalogy:
        'A hologram projector: Dharmapāla says the pure projection-field really contains pure light-patterns (*Sākāra*); Ratnākaraśānti says the projection-shapes are temporary dust on an imageless mirror-beam (*Nirākāra*).',
    },
  ],
  operationalAnalysis: {
    id: 'yc-proto-main-vimsatika-audit',
    title: 'Vijñaptimātra Anti-Realism & Intersubjectivity Audit',
    subfield: 'vasubandhu-vijnaptimatra',
    purpose:
      'To test any realist objection against Yogācāra (*Viṃśatikā* style) and ensure the defense neither collapses into external physicalism nor degenerates into solipsism or nihilism.',
    steps: [
      {
        phase: '1. Check Explanatory Redundancy (Four Realist Constraints)',
        operation:
          'Test whether spatial localization (*deśa*), timing (*kāla*), shared agreement (*santānāniyama*), or causal efficacy (*kṛtyakriyā*) actually *require* mind-independent physical matter—or are already explained by dreams, *sādhāraṇa-vipāka* (*preta* river), and karmic *vāsanā*.',
        edgeCaseFailure:
          'Claiming waking life is chaotic like a private dream (forgetting *sādhāraṇa-vipāka* stability in *ālaya*).',
      },
      {
        phase: '2. Apply the Paramāṇu Mereological Razor',
        operation:
          'Challenge the opponent’s posited external physical substrate with the three-way elimination: whole (*avayavin*), isolated atoms (*paramāṇu*), or aggregate (*saṃhata*—triggering the six-directional *ṣaḍaṃśatā* / *chāyā-vṛti* dilemma).',
        edgeCaseFailure:
          'Allowing "spaced non-touching atoms" to slip past without applying the *chāyā-vṛti* (shadow and occlusion) test of *Viṃśatikā* v. 14.',
      },
      {
        phase: '3. Verify Intersubjective Plurality & Moral Responsibility',
        operation:
          'Confirm plural mind-streams (*santānāntara*) conditioning each other reciprocally via *parasparādhipatitva* (*Viṃśatikā* v. 18), preserving full ethical accountability for speech and harm.',
        edgeCaseFailure:
          'Slipping into single-mind solipsism or claiming "since there’s no physical sword, killing has no karma."',
      },
      {
        phase: '4. Trigger Triṃśikā v. 27–28 Subject-Object Dissolution',
        operation:
          'Ensure the practitioner does not freeze "everything is representation-only" into a new grasped mental object (*upalambha*), recognizing that eliminating *grāhya* collapses *grāhaka* into non-dual *lokottara-jñāna*.',
        edgeCaseFailure:
          'Turning *vijñaptimātra* into static Berkeleyan mental-substance realism.',
      },
    ],
    workedCase: {
      scenario:
        'A student argues: "If physical bricks don’t exist outside my mind, then (a) bricks shouldn’t hurt when dropped on my foot, and (b) nobody else exists except my own imagination."',
      diagnosis:
        'Step 1 (*kṛtyakriyā*): *Viṃśatikā* v. 4 proves non-external representations produce unmistakable bodily effects (nocturnal emission / hell-guards) via deep *ālaya-vipāka* seeds, so pain and injury remain utterly real experientially. Step 2 (*paramāṇu*): The brick’s apparent hardness cannot coherently consist of dimensionless external atoms. Step 3 (*parasparādhipatitva*): Other people are real plural *santānas* synchronized by *sādhāraṇa-karma* (*preta* river), not private figments. Step 4: Even "my mind" as a solitary *grāhaka* must dissolve upon awakening.',
    },
    applyInDebateOrTeaching:
      'Use this 4-step audit whenever introducing *Viṃśatikā* to analytic philosophy students—it anticipates and neutralizes every knee-jerk caricature in ten minutes.',
  },
  wisdomOutline: [
    '*Saṃdhinirmocana*’s Third Turning doesn’t reject *Prajñāpāramitā* emptiness; it qualifies *what* is empty in *what* way (*trividha-niḥsvabhāvatā*) so emptiness never collapses into nihilism.',
    'Yogācāra means "Practitioners of Yoga": *vijñaptimātratā* was discovered first in *śamatha–vipaśyanā* samādhi (*Ch. 8*) before Vasubandhu forged it into anti-atomist logic.',
    'In *Viṃśatikā*, Vasubandhu shows external *paramāṇus* are both *explanatorily redundant* (dreams and *pretas* already match the data) and *geometrically impossible* (*ṣaḍaṃśatā* or zero size).',
    '*Ālayavijñāna* is a rushing, neutral, momentary torrent (*srotasaughavat*) that ceases as *ālaya* in Arhatship—never an eternal *Ātman* or universal Jungian pool.',
    '*Kliṣṭamanas* is the subtle background ego-tagger clinging to *ālayavijñāna*’s *darśana-bhāga*, explaining why ordinary virtue remains tainted by "I/mine."',
    '*Trisvabhāva* is not three separate worlds: *pariniṣpanna* is simply *paratantra*’s eternal emptiness of *parikalpita*—neither identical nor separate, like impermanence and a pot.',
    'Yogācāra’s final schism—Dharmapāla–Xuanzang’s 4-part *Sākāra* vs. Sthiramati’s *Ekabhāga*, Paramārtha’s 9th *Amalavijñāna*, and Ratnākaraśānti’s *Alīkākāra*—proves that once external matter falls, the deepest battle shifts inside consciousness itself.',
  ],
  connectionsAndPatterns: {
    recurringPatterns: [
      {
        name: 'Dual-Edge Middle Way (Anti-Realism + Anti-Nihilism)',
        subfield: 'maitreya-asanga-corpus',
        mechanics:
          'Every foundational Yogācāra move cuts two ways simultaneously: denying external objects / *parikalpita* essences defeats *eternalism*, while affirming *abhūta-parikalpa* / *paratantra* and *pariniṣpanna* defeats *nihilism*.',
        canonicalExamples: [
          'Madhyāntavibhāga 1.1–2',
          'Bodhisattvabhūmi Ch. 4 (yena śūnyaṃ tad asad, yatra śūnyaṃ tad sad)',
        ],
        recognitionCue: 'Spot "neither X nor non-X" paired with a locative distinction (*in what* vs. *of what*).',
        teachingHook: 'Show how Yogācāra fears *durgrhīta-śūnyatā* (nihilism) just as fiercely as *svabhāva*-realism.',
        linkedConceptIds: ['yc-abhuta-parikalpa', 'yc-trisvabhava'],
      },
      {
        name: 'Architectural Escalation From Abhidharma Problems',
        subfield: 'eight-consciousnesses',
        mechanics:
          'Yogācāra introduces new mental machinery (*ālayavijñāna*, *kliṣṭamanas*, *catur-bhāga*) only when classical six-consciousness Abhidharma hits concrete explanatory walls (*nirodhasamāpatti*, ego-persistence during charity, epistemic memory regress).',
        canonicalExamples: [
          'Karmasiddhiprakaraṇa (nirodhasamāpatti gap)',
          'Mahāyānasaṃgraha 1.7 (charity + ego-conceit)',
          'Cheng Weishi Lun Ch. 2 (4th bhāga closing regress)',
        ],
        recognitionCue: 'Ask: "What specific Abhidharma anomaly forced this technical innovation?"',
        teachingHook: 'Present the 7th and 8th consciousnesses as *problem-solving engineering*, not mystical dogma.',
        linkedConceptIds: ['yc-alayavijnana', 'yc-klistamanas'],
      },
      {
        name: 'Raft-Style Self-Subversion of Idealism',
        subfield: 'vasubandhu-vijnaptimatra',
        mechanics:
          'First deploy *vijñaptimātra* to strip away external *grāhya* objects; then immediately point out that without *grāhya*, internal *grāhaka* subjectivity ("this is mind-only!") has no anchor and dissolves.',
        canonicalExamples: ['Triṃśikā vv. 26–28', 'Madhyāntavibhāga 1.6'],
        recognitionCue: 'Watch for *upalambha* turning into *anupalambha* in the penultimate stage of the path.',
        teachingHook: 'Keep *Triṃśikā* v. 27 bookmarked as the instant cure for "Buddhist Berkeley" caricatures.',
        linkedConceptIds: ['yc-vijnaptimatra', 'yc-trisvabhava'],
      },
      {
        name: 'Soteriological Inversion Rather Than Destruction',
        subfield: 'asraya-paravrtti-wisdoms',
        mechanics:
          'Awakening (*āśraya-parāvṛtti*) leaves zero cognitive powers destroyed; each deluded module (8th, 7th, 6th, 1–5) converts into its corresponding purified Buddha-wisdom (*Ādarśa, Samatā, Pratyavekṣaṇa, Kṛtyānuṣṭhāna*).',
        canonicalExamples: ['Mahāyānasūtrālaṅkāra 9.67–76', 'Cheng Weishi Lun Ch. 10'],
        recognitionCue: 'Look for 1-to-1 correspondence between samsaric pathology and awakened *jñāna*.',
        teachingHook: 'Explain *zhuanshi chengzhi* ("transforming *vijñāna* into *jñāna*") as homeopathic soteriology.',
        linkedConceptIds: ['yc-asraya-paravrtti'],
      },
    ],
    crossConnections: [
      {
        targetSuiteId: 'nagarjuna-madhyamaka',
        targetSuiteTitle: 'Nāgārjuna & The Madhyamaka Dialectic',
        bridgeConcept: 'Śūnyatā vs. Abhūta-parikalpa & Nītārtha–Neyārtha',
        structuralParallel:
          'Both traditions reject Abhidharma *svabhāva*-realism, uphold *dharma-nairātmya*, and warn against *durgrhīta-śūnyatā* nihilism.',
        keyContrast:
          'Madhyamaka empties *all* phenomena equally without positing an existing mental locus (*vastu* / *svasaṃvedana*); Yogācāra argues emptiness requires a conditionally existent dependent locus (*paratantra*) devoid of subject-object duality.',
        teachingBridge:
          'Stage the classic Bhāviveka/Candrakīrti vs. Dharmapāla/Asaṅga debate right around *Bodhisattvabhūmi* Ch. 4 and *Saṃdhinirmocana* Ch. 7.',
      },
      {
        targetSuiteId: 'sautrantika-critique',
        targetSuiteTitle: 'Sautrāntika Nominalism & Vasubandhu’s Kośa',
        bridgeConcept: 'Bīja Theory, Kṣaṇabhaṅga & Sākārajñāna',
        structuralParallel:
          'Vasubandhu’s Yogācāra directly inherits Sautrāntika radical momentariness, anti-Vaibhāṣika nominalism (*prajñapti* over *prāpti*), *bīja*/*vāsanā* metaphors, and *ākāra*-mediated cognition.',
        keyContrast:
          'Sautrāntika stops at externalist representationalism (indirect external *paramāṇus* causing mental *ākāras*) and keeps only six consciousnesses; Yogācāra removes external *paramāṇus* completely (*Viṃśatikā*) and systematizes *bījas* inside *ālayavijñāna* (*Karmasiddhi*/*Triṃśikā*).',
        teachingBridge:
          'Trace Vasubandhu’s intellectual arc across Suites 08 and 11 as a continuous internal radicalization.',
      },
      {
        targetSuiteId: 'tathagatagarbha-synthesis',
        targetSuiteTitle: 'Tathāgatagarbha & Yogācāra–Madhyamaka Synthesis',
        bridgeConcept: 'Ālayavijñāna–Tathāgatagarbha Convergence & Śāntarakṣita',
        structuralParallel:
          'The *Laṅkāvatāra Sūtra*, Paramārtha’s *amalavijñāna*, *Awakening of Faith*, and Śāntarakṣita’s *Madhyamakālaṅkāra* weave Yogācāra psychology and *Cittamātra* directly into Buddha-nature and Madhyamaka.',
        keyContrast:
          'Pure classical Yogācāra (*Triṃśikā*, Xuanzang’s *Cheng Weishi Lun*) keeps *ālayavijñāna* strictly conditioned/impure (*ceasing* at Arhatship) and defends *pañca-gotra*, whereas *Tathāgatagarbha* syntheses treat awakened luminosity as universally innate (*Ekayāna*).',
        teachingBridge:
          'Use Suite 11’s *Paramārtha vs. Xuanzang* schism as the exact springboard into Suite 12!',
      },
    ],
  },
  keyDistractors: [
    {
      id: 'yc-dist-main-eternal-alaya',
      trapName: 'Conflating Ālayavijñāna With Eternal Ātman or Unconditioned Brahman',
      subfield: 'eight-consciousnesses',
      severity: 'Classic',
      confusedPair: 'Momentary conditioned *ālayavijñāna* vs. permanent *Ātman* / *Brahman*',
      whySmartLearnersFallForIt:
        'Both explain rebirth continuity across lifetimes and both lie beneath surface sensory consciousness.',
      exactDistinction:
        '*Triṃśikā* v. 4 explicitly defines *ālayavijñāna* as flowing every instant like a torrent (*srotasaughavat*) and *ceasing* as *ālaya* in Arhatship (*arhattve tad-vyāvṛttiḥ*). Clinging to *ālaya* as an *Ātman* is literally the pathology of *kliṣṭamanas*!',
      primarySourceDisproof: 'Saṃdhinirmocana Sūtra Ch. 5; Vasubandhu, Triṃśikā vv. 4–5',
      quickDiagnosticTest: 'Does it change every instant and cease in Arhatship? Yes = *ālaya*; No = *Ātman*.',
      argueToExposeIt:
        'Quote *Saṃdhinirmocana* Ch. 5: the Buddha hid *ādāna-vijñāna* precisely so fools wouldn’t confuse it with an *Ātman*.',
    },
    {
      id: 'yc-dist-main-naive-idealism',
      trapName: 'Caricaturing Vijñaptimātra as Solipsistic Subjective Idealism',
      subfield: 'vasubandhu-vijnaptimatra',
      severity: 'Classic',
      confusedPair: 'Intersubjective anti-externalist *vijñaptimātra* vs. one-mind solipsism',
      whySmartLearnersFallForIt:
        'Popular translations like "Mind-Only" and *Viṃśatikā*’s dream analogies suggest one solitary mind dreaming the universe.',
      exactDistinction:
        'Vasubandhu affirms plural mutually conditioning mind-streams (*parasparādhipatitva*, *Viṃśatikā* v. 18), explains shared objectivity via coordinated karmic maturation (*sādhāraṇa-vipāka* of *pretas*, vv. 3–4), and dissolves even "mind-only" subject-grasping (*Triṃśikā* vv. 27–28).',
      primarySourceDisproof: 'Vasubandhu, Viṃśatikā vv. 3–4, 18; Triṃśikā vv. 27–28',
      quickDiagnosticTest: 'Check *Viṃśatikā* v. 18: can one mind-stream teach or harm *another* mind-stream? Yes!',
      argueToExposeIt:
        'Remind critics that *Triṃśikā* v. 27 explicitly declares clinging to "all this is mind-only" fails true *vijñaptimātratā*.',
    },
    {
      id: 'yc-dist-main-three-realms',
      trapName: 'Treating Trisvabhāva as Three Separate Ontological Worlds or Objects',
      subfield: 'trisvabhava-three-natures',
      severity: 'Subtle',
      confusedPair: 'Three *aspects/modes* of one dependent stream vs. three separate *worlds*',
      whySmartLearnersFallForIt:
        'Reifying *pariniṣpanna* as a higher Platonic realm behind *paratantra* illusion feels intuitive.',
      exactDistinction:
        '*Triṃśikā* vv. 21–22 proves *pariniṣpanna* is *paratantra*’s constant state of lacking *parikalpita*—explicitly "neither different from nor identical with *paratantra*, like impermanence and a clay pot."',
      primarySourceDisproof: 'Vasubandhu, Triṃśikā vv. 21–22; Trisvabhāvanirdeśa vv. 27–33',
      quickDiagnosticTest: 'Apply the pot/impermanence analogy: is impermanence a second object next to the pot?',
      argueToExposeIt:
        'Walk through the magician’s elephant in TSN vv. 27–30: all three natures point to *one* optical event.',
    },
    {
      id: 'yc-dist-main-prajnaparamita-rejection',
      trapName: 'Assuming the Third Turning Rejects Śūnyatā or Prajñāpāramitā',
      subfield: 'samdhinirmocana-three-turnings',
      severity: 'Classic',
      confusedPair: 'Hermeneutical *qualification* (*neyārtha* → *nītārtha*) vs. doctrinal *rejection* of emptiness',
      whySmartLearnersFallForIt:
        'Seeing *Prajñāpāramitā* demoted to *neyārtha* in *Saṃdhinirmocana* Ch. 7 sounds like a sectarian rejection of emptiness.',
      exactDistinction:
        '*Saṃdhinirmocana* Ch. 7 fully affirms *sarvadharma-niḥsvabhāvatā*—provided it is unpacked via the Three Absences of Own-Being (*trividha-niḥsvabhāvatā*) so listeners do not fall into *durgrhīta-śūnyatā* nihilism.',
      primarySourceDisproof: 'Saṃdhinirmocana Sūtra Ch. 7; Madhyāntavibhāga 1.1–2',
      quickDiagnosticTest: 'Does Yogācāra assign a *niḥsvabhāvatā* to *each* of the Three Natures? Yes!',
      argueToExposeIt:
        'Cite *Triṃśikā* vv. 23–25: Vasubandhu explicitly teaches *all three* natures are *niḥsvabhāva* in distinct ways.',
    },
    {
      id: 'yc-dist-main-acitta-coma',
      trapName: 'Confusing Acitta in Triṃśikā v. 29 With Unconscious Cessation (v. 16)',
      subfield: 'asraya-paravrtti-wisdoms',
      severity: 'Lethal',
      confusedPair: 'Supramundane non-dual *acitta* gnosis (v. 29) vs. blank *acittaka* sleep/fainting (v. 16)',
      whySmartLearnersFallForIt:
        'Vasubandhu uses almost the identical Sanskrit word (*acittaka* in v. 16 and *acitta* in v. 29) inside the exact same 30-verse poem!',
      exactDistinction:
        'In v. 16, *acittaka* means temporary suspension of the 6th *manovijñāna* during sleep, fainting, or unconscious absorptions; in v. 29, *acitto ’nupalambhaḥ* is immediately glossed as *jñānaṃ lokottaraṃ* (supramundane non-dual Buddha-wisdom)—luminous, blissful, and active via the Four Wisdoms.',
      primarySourceDisproof: 'Vasubandhu, Triṃśikā v. 16 vs. vv. 29–30',
      quickDiagnosticTest: 'Read v. 29 to the end of the line: *acitto ’nupalambho ’sau jñānaṃ lokottaraṃ ca tat*.',
      argueToExposeIt:
        'Pair v. 29 with *Mahāyānasaṃgraha* Ch. 8 excluding stupor and infancy from *nirvikalpa-jñāna*.',
    },
    {
      id: 'yc-dist-main-monolithic-yogacara',
      trapName: 'Treating "Yogācāra" as One Uniform System Without Sākāra/Nirākāra or 8/9 Splits',
      subfield: 'sakara-vs-nirakara',
      severity: 'Lethal',
      confusedPair: 'Dharmapāla–Xuanzang (4 parts, 8 consciousnesses, *pañca-gotra*) vs. Sthiramati / Paramārtha / Ratnākaraśānti',
      whySmartLearnersFallForIt:
        'Introductory textbooks teach *Triṃśikā* + *Cheng Weishi Lun* as "the" Yogācāra view, erasing internal dissent.',
      exactDistinction:
        'Dharmapāla–Xuanzang championed 4-part *sākāra* cognition, strictly 8 consciousnesses, both innate and perfumed *bījas*, and 5 *gotras*; Sthiramati defended 1-part *ekabhāga*; Paramārtha added a 9th *amalavijñāna*; and late Indian *Alīkākāravāda* (Ratnākaraśānti) attacked *Satyākāravāda* (Jñānaśrīmitra) using Vasubandhu’s own mereological razor.',
      primarySourceDisproof: 'Cheng Weishi Lun Ch. 2 vs. Sthiramati’s Bhāṣya vs. Paramārtha vs. Ratnākaraśānti',
      quickDiagnosticTest: 'Ask: "Which Yogācāra?"—1 part or 4 parts? 8 consciousnesses or 9th *amala*? *Satyākāra* or *Alīkākāra*?',
      argueToExposeIt:
        'Invoke Kuiji’s mnemonic **An–Nan–Chen–Hu (1–2–3–4 parts)** to prove pluralism at the very heart of classical Indian Yogācāra.',
    },
  ],
  questions: [
    {
      id: 'yc-q001',
      number: 1,
      tier: 'Basic',
      subfield: 'samdhinirmocana-three-turnings',
      topic: 'Identity of the Third Turning',
      sourceAnchor: 'Saṃdhinirmocana Sūtra Ch. 7',
      stem: 'In the *Saṃdhinirmocana Sūtra* Ch. 7, what distinguishes the **Third Turning of the Dharma Wheel** from the First and Second Turnings?',
      options: [
        'It is the only Turning explicitly teaching the Three Natures (*trisvabhāva*) and Three Absences of Own-Being (*trividha-niḥsvabhāvatā*), making it definitive (*nītārtha*) and beyond dispute (*niravakāśa*)',
        'It rejects *śūnyatā* completely in favor of Sarvāstivāda tri-temporal existence',
        'It restricts Buddhist liberation solely to ordained male Śrāvakas',
        'It was preached exclusively in Classical Chinese by Xuanzang',
      ],
      correctIndex: 0,
      correctExplanation:
        '*Saṃdhinirmocana* Ch. 7 ranks the First Turning (Four Noble Truths) and Second Turning (unqualified *Prajñāpāramitā* *niḥsvabhāvatā*) as *sa-uttara* and *neyārtha*, elevating the Third Turning as *nītārtha* because it explicitly differentiates *parikalpita, paratantra,* and *pariniṣpanna* to prevent nihilism.',
      teachingTakeaway:
        'Third Turning *nītārtha* = *explicitly qualified emptiness* via *Trisvabhāva*, never an abandonment of emptiness.',
      distractorAnalysis: {
        1: {
          trapName: 'Svabhāva Regression',
          whyTempting: 'Critics accuse Yogācāra of retreating from emptiness.',
          refutation: 'Ch. 7 assigns a dedicated *niḥsvabhāvatā* to all three natures rather than reviving Sarvāstivāda *svabhāva*.',
        },
        2: {
          trapName: 'Śrāvakayāna Reversal',
          whyTempting: 'Pure distractor.',
          refutation: 'Ch. 7 addresses *all vehicles* (*sarvayāna-samprasthita*) in a Mahāyāna frame.',
        },
        3: {
          trapName: 'Historical Anachronism',
          whyTempting: 'Xuanzang translated it as T676.',
          refutation: '*Saṃdhinirmocana* is an early Indian Sanskrit Mahāyāna sūtra predating Xuanzang by centuries.',
        },
      },
    },
    {
      id: 'yc-q002',
      number: 2,
      tier: 'Basic',
      subfield: 'maitreya-asanga-corpus',
      topic: 'Four Foundational Maitreya–Asaṅga Works',
      sourceAnchor: 'Maitreya–Asaṅga Corpus (4th c. CE)',
      stem: 'Which quartet accurately pairs the four great foundational treatises of the Maitreya–Asaṅga corpus with their primary focus?',
      options: [
        '*Yogācārabhūmi* (encyclopedic meditative *bhūmis*), *Mahāyānasaṃgraha* (10-pillar systematic compendium), *Madhyāntavibhāga* (*abhūta-parikalpa* & Middle Way), *Abhidharmasamuccaya* (Mahāyāna Abhidharma dharma-taxonomy)',
        '*Viṃśatikā*, *Triṃśikā*, *Abhidharmakośa*, and *Karmasiddhi*',
        '*Visuddhimagga*, *Kathāvatthu*, *Milindapañha*, and *Dhammapada*',
        '*Mūlamadhyamakakārikā*, *Vigrahavyāvartanī*, *Madhyamakāvatāra*, and *Bodhicaryāvatāra*',
      ],
      correctIndex: 0,
      correctExplanation:
        'Asaṅga and the Maitreya revelations established the monumental architecture of early Yogācāra across *Yogācārabhūmi* (contemplative encyclopedism), *Mahāyānasaṃgraha* (10-chapter synthesis), *Madhyāntavibhāga* (Middle Way dialectics), and *Abhidharmasamuccaya* (Mahāyāna Abhidharma).',
      teachingTakeaway:
        'Separate the **Maitreya–Asaṅga foundational corpus** from **Vasubandhu’s shorter *Viṃśatikā*/*Triṃśikā* proofs** and **Madhyamaka classics**.',
      distractorAnalysis: {
        1: {
          trapName: 'Vasubandhu Attribution Swap',
          whyTempting: 'Those are all genuine major works—by Vasubandhu!',
          refutation: 'Vasubandhu wrote *Kośa, Karmasiddhi, Viṃśatikā, Triṃśikā*, not the Maitreya–Asaṅga quartet.',
        },
        2: {
          trapName: 'Theravāda Canon Swap',
          whyTempting: 'Classic Buddhist treatises.',
          refutation: 'Those belong to Pāli Theravāda (Suite 06).',
        },
        3: {
          trapName: 'Madhyamaka Canon Swap',
          whyTempting: 'Classic Indian Mahāyāna works.',
          refutation: 'Those are foundational Madhyamaka texts (Suite 10).',
        },
      },
    },
    {
      id: 'yc-q003',
      number: 3,
      tier: 'Basic',
      subfield: 'vasubandhu-vijnaptimatra',
      topic: 'Vijñaptimātra Meaning of "-mātra"',
      sourceAnchor: 'Vasubandhu, Viṃśatikā v. 1 & Vṛtti',
      stem: 'In Vasubandhu’s compound *vijñaptimātra* ("representation-only"), what exact philosophical work does the suffix **-mātra** ("only / merely") perform?',
      options: [
        'It excludes mind-independent external physical objects (*artha-pratiṣedha*), without denying *caittas*, plural mind-streams, or dependent *vijñapti*-causality',
        'It asserts that only one solitary person’s mind exists in the entire universe',
        'It denies that mental factors (*caittas*) like feeling and attention exist',
        'It affirms that physical atoms exist independently behind consciousness',
      ],
      correctIndex: 0,
      correctExplanation:
        'Vasubandhu’s *Vṛtti* on *Viṃśatikā* v. 1 explicitly clarifies: *mātra-śabdo ’rtha-pratiṣedhārthaḥ*—"the word *mātra* is for the purpose of negating [external] objects." *Citta, manas, vijñāna,* and *vijñapti* include concomitant mental factors (*caittas*) and plural *santānas*.',
      teachingTakeaway:
        '*-Mātra* is an **exclusion operator** (no external *artha*), not a reductive assertion of one solitary ego-substance.',
      distractorAnalysis: {
        1: {
          trapName: 'Solipsism Trap',
          whyTempting: '"Only mind" sounds like "only *my* mind."',
          refutation: '*Viṃśatikā* v. 18 explicitly affirms plural interacting mind-streams.',
        },
        2: {
          trapName: 'Caitta Exclusion Error',
          whyTempting: 'Thinking *citta-mātra* excludes *caittas*.',
          refutation: 'Vasubandhu’s *Vṛtti* on v. 1 explicitly states *citta* includes its *samprayukta* mental factors (*caittas*).',
        },
        3: {
          trapName: 'Realist Inversion',
          whyTempting: 'Pure distractor.',
          refutation: 'Directly contradicts *artha-pratiṣedhārthaḥ*.',
        },
      },
    },
    {
      id: 'yc-q004',
      number: 4,
      tier: 'Basic',
      subfield: 'eight-consciousnesses',
      topic: 'Inventory of the Eight Consciousnesses',
      sourceAnchor: 'Vasubandhu, Triṃśikā vv. 2–8',
      stem: 'Which complete inventory accurately lists the **Eight Consciousnesses** (*aṣṭau vijñānāni*) of classical Yogācāra?',
      options: [
        'Five sensory consciousnesses (eye, ear, nose, tongue, body), 6th *manovijñāna*, 7th *kliṣṭamanas*, and 8th *ālayavijñāna*',
        'Five physical elements, 6th *prāṇa*, 7th *Ātman*, and 8th *Brahman*',
        'Six sensory consciousnesses, 7th *bhavaṅga*, and 8th *amalavijñāna*',
        'Eight distinct sensory organs located in the brain',
      ],
      correctIndex: 0,
      correctExplanation:
        'Classical Yogācāra retains the early Buddhist six consciousnesses (five sensory + 6th *manovijñāna*) and adds two subliminal layers beneath them: the 7th *kliṣṭamanas* (afflicted ego-mentation) and the 8th *ālayavijñāna* (storehouse consciousness).',
      teachingTakeaway:
        '1–5 (Senses) + 6 (*Manovijñāna*) + 7 (*Kliṣṭamanas*) + 8 (*Ālayavijñāna*) = the classic 8-consciousness model.',
      distractorAnalysis: {
        1: {
          trapName: 'Hindu Vedānta/Sāṃkhya Mashup',
          whyTempting: 'Pure distractor.',
          refutation: 'Buddhism rejects *Ātman* and *Brahman*.',
        },
        2: {
          trapName: 'Hybrid Term Confusion',
          whyTempting: 'Combines Theravāda *bhavaṅga* and Paramārtha’s *amalavijñāna* (which is a *9th*!).',
          refutation: 'In classical Yogācāra, 7th is *kliṣṭamanas* and 8th is *ālayavijñāna* (*amalavijñāna* is Paramārtha’s 9th).',
        },
        3: {
          trapName: 'Neuro-Physicalist Error',
          whyTempting: 'Pure distractor.',
          refutation: 'Consciousnesses are mental events, not physical brain organs.',
        },
      },
    },
    {
      id: 'yc-q005',
      number: 5,
      tier: 'Basic',
      subfield: 'trisvabhava-three-natures',
      topic: 'Pariniṣpanna Defined Relationaly',
      sourceAnchor: 'Vasubandhu, Triṃśikā v. 21',
      stem: 'How does Vasubandhu’s *Triṃśikā* v. 21 precisely define *pariniṣpanna-svabhāva* (the consummate nature)?',
      options: [
        'As *paratantra*’s perpetual state of being devoid of *parikalpita* (*niṣpannas tasya pūrveṇa sadā rahitatā tu yā*)',
        'As an eternal creator deity dwelling above Mount Sumeru',
        'As the physical sum of all indivisible *paramāṇus* in the universe',
        'As the conceptual clinging to "I" and "mine" produced by *kliṣṭamanas*',
      ],
      correctIndex: 0,
      correctExplanation:
        '*Triṃśikā* v. 21 states unambiguously that *pariniṣpanna* is *paratantra*’s constant state of being empty (*sadā rahitatā*) of *parikalpita* (duality/imputed essences)—making it an intrinsic relational truth (*tathatā*), not a separate realm.',
      teachingTakeaway:
        'Don’t look *outside* *paratantra* for *pariniṣpanna*! *Pariniṣpanna* is *paratantra* seen free of *parikalpita*.',
      distractorAnalysis: {
        1: {
          trapName: 'Theistic Reification',
          whyTempting: '"Ultimate Nature" sounds divine.',
          refutation: 'Buddhism rejects *Īśvara* and spatial realms for *paramārtha*.',
        },
        2: {
          trapName: 'Physicalist Nonsense',
          whyTempting: 'Pure distractor.',
          refutation: 'Vasubandhu refutes *paramāṇus* entirely.',
        },
        3: {
          trapName: 'Parikalpita/Kliṣṭamanas Error',
          whyTempting: 'Pure distractor.',
          refutation: 'That describes *parikalpita* delusion, the exact *opposite* of *pariniṣpanna*.',
        },
      },
    },
    {
      id: 'yc-q006',
      number: 6,
      tier: 'Basic',
      subfield: 'asraya-paravrtti-wisdoms',
      topic: 'Four Wisdoms & Senses Transformation',
      sourceAnchor: 'Mahāyānasūtrālaṅkāra 9.67–76; Cheng Weishi Lun Ch. 10',
      stem: 'When *āśraya-parāvṛtti* occurs at Buddhahood, into which wisdom do the **five sensory consciousnesses** (eye, ear, nose, tongue, body) transform?',
      options: [
        '*Kṛtyānuṣṭhāna-jñāna* (All-Accomplishing Wisdom, manifesting effortless *Nirmāṇakāya* compassionate deeds)',
        '*Ādarśa-jñāna* (Great Mirror Wisdom)',
        '*Samatā-jñāna* (Wisdom of Equality)',
        '*Pratyavekṣaṇa-jñāna* (Discerning Wisdom)',
      ],
      correctIndex: 0,
      correctExplanation:
        'In the classical 8 → 4 mapping: 8th *Ālaya* → *Ādarśa*; 7th *Kliṣṭamanas* → *Samatā*; 6th *Manovijñāna* → *Pratyavekṣaṇa*; and the 1st–5th sensory *vijñānas* → *Kṛtyānuṣṭhāna-jñāna* ("Wisdom Accomplishing What Is to Be Done" across worlds via *Nirmāṇakāya*).',
      teachingTakeaway:
        'Sense faculties engage the outer world; once transformed, they carry out *Kṛtyānuṣṭhāna*—effortless helpful action.',
      distractorAnalysis: {
        1: {
          trapName: '8th Consciousness Swap',
          whyTempting: 'Another of the Four Wisdoms.',
          refutation: '*Ādarśa-jñāna* comes from the 8th *ālayavijñāna*.',
        },
        2: {
          trapName: '7th Consciousness Swap',
          whyTempting: 'Another of the Four Wisdoms.',
          refutation: '*Samatā-jñāna* comes from the 7th *kliṣṭamanas*.',
        },
        3: {
          trapName: '6th Consciousness Swap',
          whyTempting: 'Another of the Four Wisdoms.',
          refutation: '*Pratyavekṣaṇa-jñāna* comes from the 6th *manovijñāna*.',
        },
      },
    },
    {
      id: 'yc-q007',
      number: 7,
      tier: 'Basic',
      subfield: 'sakara-vs-nirakara',
      topic: 'Core Issue of Sākāra vs. Nirākāra in Yogācāra',
      sourceAnchor: 'Cheng Weishi Lun Ch. 2; Sākārasiddhiśāstra; Prajñāpāramitopadeśa',
      stem: 'Within idealist Yogācāra (where external physical matter is already denied), what central question divides **Sākāravāda** (*Satyākāravāda*) from **Nirākāravāda** (*Alīkākāravāda*)?',
      options: [
        'Whether the phenomenal aspects/forms (*ākāra*, such as colors and shapes) appearing in awareness are *real* dependent properties of consciousness (*satya*) or *false* illusions (*alīka*) absent in ultimate non-dual luminosity',
        'Whether the historical Buddha lived in India or China',
        'Whether meditation should replace ethics completely',
        'Whether external indivisible *paramāṇus* exist outside consciousness',
      ],
      correctIndex: 0,
      correctExplanation:
        'Once external atoms are eliminated, Yogācāra thinkers divide internally over *ākāras* (mental appearances): *Satyākāravādins* (Dharmapāla, Jñānaśrīmitra) treat *ākāras* as genuine dependent features of mind; *Alīkākāravādins* (Sthiramati, Ratnākaraśānti) treat all *ākāras* as false karmic illusions (*parikalpita/alīka*) absent from pure *prakāśa-mātra*.',
      teachingTakeaway:
        'In Yogācāra, *Sākāra vs. Nirākāra* is an **internal debate about mental appearances**, never about external physical objects.',
      distractorAnalysis: {
        1: {
          trapName: 'Geographical Distractor',
          whyTempting: 'Pure distractor.',
          refutation: 'Completely unrelated.',
        },
        2: {
          trapName: 'Antinomian Distractor',
          whyTempting: 'Pure distractor.',
          refutation: 'All Yogācāra schools uphold *śīla*.',
        },
        3: {
          trapName: 'Externalist Debate Confusion',
          whyTempting: 'Vaibhāṣika vs. Sautrāntika also uses *nirākāra/sākāra* labels.',
          refutation: 'Both Yogācāra camps already agree mind-independent *paramāṇus* do *not* exist.',
        },
      },
    },
    {
      id: 'yc-q008',
      number: 8,
      tier: 'Intermediate',
      subfield: 'vasubandhu-vijnaptimatra',
      topic: 'Preta River Intersubjectivity Proof',
      sourceAnchor: 'Vasubandhu, Viṃśatikā vv. 3–4; Mahāyānasaṃgraha 2.14',
      stem: 'How does the "river seen as pus by *pretas*, water by humans, and lapis/ambrosia by *devas*" example function in Yogācāra epistemology?',
      options: [
        'It demonstrates that shared perceptual regularity (*santānāniyama*) depends on species-specific *karmic consensus* (*sādhāraṇa-vipāka*) rather than a single mind-independent external substance',
        'It proves that human eyes are infallible and *pretas* are merely lying',
        'It proves that water is chemically composed of human tears and pus simultaneously',
        'It denies that *pretas* or *devas* experience any suffering or pleasure',
      ],
      correctIndex: 0,
      correctExplanation:
        'A single external substance cannot simultaneously possess incompatible intrinsic essences (potable water vs. burning pus). Instead, coordinated karmic seeds (*sādhāraṇa-vipāka*) among members of the same destiny-class generate shared perceptual worlds without mind-independent physical objects.',
      teachingTakeaway:
        'Same locus, conflicting shared realities across species = **karmic consensus**, not single objective matter.',
      distractorAnalysis: {
        1: {
          trapName: 'Anthropocentric Realism',
          whyTempting: 'We assume human vision matches reality.',
          refutation: 'Yogācāra challenges why human optics should be ontologically privileged over *deva* or *preta* optics.',
        },
        2: {
          trapName: 'Chemical Contradiction',
          whyTempting: 'Pure distractor.',
          refutation: 'Precisely that contradiction refutes a single external essence.',
        },
        3: {
          trapName: 'Hedonic Denial',
          whyTempting: 'Pure distractor.',
          refutation: '*Pretas* suffer acutely from seeing pus; experiential *vedanā* is fully affirmed.',
        },
      },
    },
    {
      id: 'yc-q009',
      number: 9,
      tier: 'Intermediate',
      subfield: 'eight-consciousnesses',
      topic: 'Bīja and Vāsanā Distinction',
      sourceAnchor: 'Mahāyānasaṃgraha 1.23–27; Cheng Weishi Lun Ch. 2',
      stem: 'In Yogācāra causal psychology, what subtle functional distinction separates **vāsanā** ("perfuming") from **bīja** ("seed")?',
      options: [
        '*Vāsanā* emphasizes the active *imprinting process* (or habit-residue) left upon *ālayavijñāna* by evolving consciousnesses, whereas *bīja* emphasizes the resulting *momentary causal potency* stored in *ālaya* ready to sprout when conditions converge',
        '*Vāsanā* is physical scent in flowers while *bīja* is physical wheat grain',
        '*Vāsanā* exists only in Buddhahood while *bīja* exists only in hell',
        'They mean *kleśāvaraṇa* and *Ātman* respectively',
      ],
      correctIndex: 0,
      correctExplanation:
        'Though texts frequently pair them closely, *vāsanā* ("perfuming" / *bhāvanā*) highlights the *deposit/imprint* aspect (like jasmine scent infusing sesame oil), while *bīja* ("seed") highlights the *generative causal capacity* (*śakti-viśeṣa*) stored inside *ālayavijñāna* to yield future manifestations.',
      teachingTakeaway:
        '*Vāsanā* = the **imprinting/trace** from past action; *Bīja* = the **latent sprouting potency** inside *ālaya*.',
      distractorAnalysis: {
        1: {
          trapName: 'Simile Literalism',
          whyTempting: 'Sesame-flower perfuming is the classic simile.',
          refutation: 'Both are strictly non-material mental-stream functions.',
        },
        2: {
          trapName: 'Realm Misplacement',
          whyTempting: 'Pure distractor.',
          refutation: 'Both operate throughout *saṃsāra* (and pure *anāsrava-bījas* grow on the path).',
        },
        3: {
          trapName: 'Ātman Error',
          whyTempting: 'Pure distractor.',
          refutation: 'Neither is an *Ātman*.',
        },
      },
    },
    {
      id: 'yc-q010',
      number: 10,
      tier: 'Intermediate',
      subfield: 'maitreya-asanga-corpus',
      topic: 'Madhyāntavibhāga 1.3 Mental-Factor Status of Dualism',
      sourceAnchor: 'Madhyāntavibhāga 1.3 & Vasubandhu’s Bhāṣya',
      stem: 'In *Madhyāntavibhāga* 1.3 (*arthasattvātmavijñaptipratibhāsaṃ prajāyate*), what four appearances (*pratibhāsa*) arise from *vijñāna*—and why does Maitreya say "its object does not exist, and therefore *that* [consciousness] does not exist as a grasper either"?',
      options: [
        'Appearances of *objects* (*artha*), *sentient beings/senses* (*sattva*), *self* (*ātman*), and *representations* (*vijñapti*) arise; since the grasped *artha/sattva* lacks external reality, consciousness cannot truly be a dualistic *grāhaka* either',
        'Appearances of earth, water, fire, and air prove atoms are real',
        'Only *ātman* exists while *vijñapti* is non-existent',
        'The four appearances prove that *nirvāṇa* does not exist',
      ],
      correctIndex: 0,
      correctExplanation:
        'MAV 1.3 explains how *vijñāna* generates four dualistic appearances: *artha* (externalized objects), *sattva* (sense-organs/beings), *ātman* (*kliṣṭamanas* ego), and *vijñapti* (surface representations). Because the *grasped* objects (*artha* etc.) are *asat*, the *grasping* subject-role collapses too (*tad-abhāvāt tad apy asat*)!',
      teachingTakeaway:
        'Even *MAV* 1.3 already previews *Triṃśikā* v. 28’s correlative collapse: **no grasped object (*artha*) → no grasping mind (*grāhaka*)**.',
      distractorAnalysis: {
        1: {
          trapName: 'Elemental Reduction',
          whyTempting: 'Fourfold lists.',
          refutation: 'MAV 1.3 lists *artha, sattva, ātman, vijñapti*, not the four elements.',
        },
        2: {
          trapName: 'Ātman Inversion',
          whyTempting: 'Notice *ātman* in the Sanskrit verse.',
          refutation: '*Ātman* is listed as one of the *delusive appearances* (*pratibhāsa*), never as an existent reality.',
        },
        3: {
          trapName: 'Nihilistic Non-Sequitur',
          whyTempting: 'Pure distractor.',
          refutation: 'MAV 1.1–3 moves toward realizing *śūnyatā*, never denying *nirvāṇa*.',
        },
      },
    },
    {
      id: 'yc-q011',
      number: 11,
      tier: 'Intermediate',
      subfield: 'asraya-paravrtti-wisdoms',
      topic: 'Pudgala-nairātmya vs. Dharma-nairātmya Mapping',
      sourceAnchor: 'Triṃśikā v. 29; Cheng Weishi Lun Ch. 1 & 9',
      stem: 'How does Yogācāra align the **Two Selflessnesses** (*pudgala-nairātmya* and *dharma-nairātmya*) with the **Two Obscurations** and the **Śrāvaka vs. Bodhisattva** attainments?',
      options: [
        'Realizing *pudgala-nairātmya* (no personal self) removes *kleśāvaraṇa* (attaining Arhat liberation from rebirth); realizing *dharma-nairātmya* (no independent subject-object dharmas) additionally removes *jñeyāvaraṇa* (attaining omniscient Buddhahood)',
        'Śrāvakas realize *dharma-nairātmya* while Bodhisattvas realize only *pudgala-nairātmya*',
        'Both obscurations are removed exclusively by *pudgala-nairātmya*',
        'Yogācāra denies both *pudgala-nairātmya* and *dharma-nairātmya*',
      ],
      correctIndex: 0,
      correctExplanation:
        'As *Cheng Weishi Lun* Ch. 1 opens: Vasubandhu composed *Triṃśikā* to reveal *both* selflessnesses so trainees remove *kleśāvaraṇa* (via *pudgala-nairātmya* → *vimukti*) and *jñeyāvaraṇa* (via *dharma-nairātmya* → *mahābodhi*).',
      teachingTakeaway:
        'Arhats conquer *ātma-grāha* (*kleśāvaraṇa*); Buddhas conquer *ātma-grāha* **and** *dharma-grāha* (*jñeyāvaraṇa*).',
      distractorAnalysis: {
        1: {
          trapName: 'Vehicle Inversion',
          whyTempting: 'Swaps the two vehicles.',
          refutation: 'Mahāyāna universally defines *dharma-nairātmya* as the distinctive Bodhisattva depth.',
        },
        2: {
          trapName: 'Single-Selflessness Reduction',
          whyTempting: 'Sarvāstivāda/Theravāda emphasize *pudgala-nairātmya*.',
          refutation: 'Yogācāra explicitly insists *pudgala-nairātmya* alone cannot clear *jñeyāvaraṇa*.',
        },
        3: {
          trapName: 'Heterodox Nonsense',
          whyTempting: 'Pure distractor.',
          refutation: 'Contradicts the opening page of *Cheng Weishi Lun*.',
        },
      },
    },
    {
      id: 'yc-q012',
      number: 12,
      tier: 'Intermediate',
      subfield: 'sakara-vs-nirakara',
      topic: 'Why Xuanzang Rejected a Ninth Consciousness',
      sourceAnchor: 'Xuanzang, Cheng Weishi Lun Ch. 3; Kuiji, Shuji',
      stem: 'On what scriptural and philosophical grounds did Xuanzang’s *Cheng Weishi Lun* reject Paramārtha’s doctrine of a **ninth consciousness** (*amalavijñāna*)?',
      options: [
        'Because *Saṃdhinirmocana*, *Laṅkāvatāra*, and *Triṃśikā* systematically enumerate strictly **eight** consciousnesses (*three transformations*), and *amala* ("immaculate") designates the purified *state* of the eighth consciousness (*Ādarśa-jñāna*) after *āśraya-parāvṛtti*, not a separate 9th faculty—while *tathatā* itself is unconditioned *dharmatā*, not a *vijñāna*',
        'Because Xuanzang rejected the purity of Buddhahood',
        'Because Paramārtha taught only six consciousnesses',
        'Because *amalavijñāna* was a Sanskrit word for *kleśa*',
      ],
      correctIndex: 0,
      correctExplanation:
        'Xuanzang upheld strict fidelity to the 8-consciousness canon: *tathatā* is unconditioned (*asaṃskṛta*, *pariniṣpanna*) and cannot be called a *vijñāna* (which always implies conditioned *saṃskṛta* cognition), while conditioned pure Buddha-cognition is simply the *transformed 8th consciousness* (*amala* / *Ādarśa-jñāna*), rendering a "9th consciousness" redundant and uncanonical.',
      teachingTakeaway:
        'Xuanzang’s distinction is crystal clear: **Unconditioned *Tathatā* is not a *vijñāna*; conditioned pure knowing is the transformed 8th (*Ādarśa*)**—hence zero need for a 9th!',
      distractorAnalysis: {
        1: {
          trapName: 'Purity-Denial Caricature',
          whyTempting: 'Pure distractor.',
          refutation: 'Xuanzang thoroughly affirmed *amala* purity of the 8th consciousness at Buddhahood.',
        },
        2: {
          trapName: 'Count Error',
          whyTempting: 'Pure distractor.',
          refutation: 'Paramārtha taught *nine* (*amalavijñāna* as 9th), not six.',
        },
        3: {
          trapName: 'Etymological Absurdity',
          whyTempting: 'Pure distractor.',
          refutation: '*A-mala* literally means "stainless."',
        },
      },
    },
    {
      id: 'yc-q013',
      number: 13,
      tier: 'Advanced',
      subfield: 'vasubandhu-vijnaptimatra',
      topic: 'Realist Appeal to Direct Perception (Pratyakṣa) in Viṃśatikā v. 16',
      sourceAnchor: 'Vasubandhu, Viṃśatikā v. 16',
      stem: 'In *Viṃśatikā* v. 16, why does Vasubandhu claim that even the ordinary conviction "I am *directly perceiving* this external object right now!" (*pratyakṣabuddhi*) happens *only* in dreams or retrospect?',
      options: [
        'Because when conceptual judgment ("this is directly perceived by me") arises in *manovijñāna*, the initial sensory moment has already vanished (*viṣayaḥ sa na dṛśyate*), leaving only *smṛti* (memory) of an appearance—just as in a dream one vividly feels "I directly see an elephant"',
        'Because sensory perception takes ten minutes to travel from eye to brain',
        'Because *pratyakṣa* means inferential reasoning via three marks',
        'Because Vasubandhu claimed nobody ever sees colors while awake',
      ],
      correctIndex: 0,
      correctExplanation:
        'Combining Sautrāntika momentariness with dream phenomenology, v. 16 points out two fatal flaws in realist *pratyakṣa*: (1) inside a dream you have identical *pratyakṣabuddhi* ("I see it right in front of me!") without any external object, and (2) under momentariness, by the time reflective *manovijñāna* asserts "I perceive X," the instant of X has already ceased, so reflective certainty is actually *memory* (*smṛti*), not direct external contact!',
      teachingTakeaway:
        'Under Buddhist momentariness, **reflective perceptual judgment is always one moment too late** to catch an external physical object!',
      distractorAnalysis: {
        1: {
          trapName: 'Neuro-Physicalist Insertion',
          whyTempting: 'Modern nerve-conduction delay echoes the logic.',
          refutation: 'Vasubandhu argues from philosophical *kṣaṇikatva*, not physiological axons.',
        },
        2: {
          trapName: 'Pramāṇa Term Swap',
          whyTempting: '*Trairūpya* three marks belong to inference.',
          refutation: '*Pratyakṣa* means direct perception, never inferential *anumāna*.',
        },
        3: {
          trapName: 'Blindness Fabrication',
          whyTempting: 'Pure distractor.',
          refutation: 'Waking color-appearances are fully acknowledged as *vijñaptis*.',
        },
      },
    },
    {
      id: 'yc-q014',
      number: 14,
      tier: 'Advanced',
      subfield: 'trisvabhava-three-natures',
      topic: 'How Three Non-Natures Explain All Three Natures in Triṃśikā vv. 23–24',
      sourceAnchor: 'Vasubandhu, Triṃśikā vv. 23–24',
      stem: 'In *Triṃśikā* vv. 23–24, what exact reason does Vasubandhu give for why *paratantra-svabhāva* possesses *utpatti-niḥsvabhāvatā* ("absence of own-being in origination")?',
      options: [
        'Because *paratantra* arises strictly through *other conditions* (*parapratyaya-utpatti*) rather than by its own autonomous power (*svayambhāvena*), appearing as if self-existent yet lacking self-origination',
        'Because *paratantra* never arises at all, like a rabbit’s horn',
        'Because *paratantra* creates itself out of its own permanent *svabhāva*',
        'Because *paratantra* is identical to *parikalpita*’s characterlessness',
      ],
      correctIndex: 0,
      correctExplanation:
        'Verse 24: *prathamo lakṣaṇenaiva niḥsvabhāvo ’paraḥ punaḥ / na svayambhāva etasyety utpattiniḥsvabhāvatā*. Anything arising through external/other conditions (*parapratyaya*) lacks autonomous self-origination (*na svayambhāva*), matching Nāgārjuna’s equation *pratītyasamutpāda = niḥsvabhāvatā*.',
      teachingTakeaway:
        '*Na svayambhāva* ("no self-arising") is Vasubandhu’s crisp proof that *paratantra* is *utpatti-niḥsvabhāva* without being non-existent.',
      distractorAnalysis: {
        1: {
          trapName: 'Parikalpita Conflation',
          whyTempting: 'A rabbit’s horn lacks *lakṣaṇa*.',
          refutation: 'Non-arising like a rabbit’s horn defines *lakṣaṇa-niḥsvabhāvatā* (*parikalpita*), not *paratantra*’s dependent arising!',
        },
        2: {
          trapName: 'Self-Origination Inversion',
          whyTempting: 'Pure distractor.',
          refutation: 'Literally contradicts *na svayambhāva* ("not self-existent").',
        },
        3: {
          trapName: 'Collapse of the Triad',
          whyTempting: 'Pure distractor.',
          refutation: 'Verse 24 carefully separates *prathama* (*lakṣaṇa*) from *apara* (*utpatti*).',
        },
      },
    },
    {
      id: 'yc-q015',
      number: 15,
      tier: 'Intermediate',
      subfield: 'eight-consciousnesses',
      topic: 'Why Six Pravṛtti-Vijñānas Alone Cannot Sustain Rebirth',
      sourceAnchor: 'Asaṅga, Mahāyānasaṃgraha 1.15–22; Cheng Weishi Lun Ch. 3',
      stem: 'According to Asaṅga’s *Mahāyānasaṃgraha* Ch. 1, why cannot the six *pravṛtti-vijñānas* themselves store karmic *bījas* across lifetimes and meditative cessations?',
      options: [
        'Because the six *pravṛttis* are **intermittent** (shutting down in sleep, fainting, and *nirodhasamāpatti*), **mutually heterogeneous** in moral valence (*kuśala/akuśala*), and **distinct in sense-bases**—violating the continuity and neutrality criteria required of a *vāsanā* receptacle',
        'Because the six *pravṛttis* exist only in enlightened Buddhas',
        'Because *manovijñāna* is a physical organ made of air',
        'Because *pravṛtti-vijñānas* are unconditioned and eternal',
      ],
      correctIndex: 0,
      correctExplanation:
        'Asaṅga proves systematically in MSg Ch. 1 that surface *pravṛttis* fail all criteria for holding seeds: when *eye-consciousness* shifts to *mind-consciousness*, or pauses in deep sleep/*nirodha*, or shifts between *kuśala* and *akuśala*, an intermittent surface mind cannot continuously carry dormant *bījas* across the gap. Only *ālayavijñāna* meets all four *perfumable* criteria.',
      teachingTakeaway:
        'Intermittency + shifting moral valences = why surface consciousnesses can **plant** seeds (*perfumer*) yet cannot **store** them (*receptacle*).',
      distractorAnalysis: {
        1: {
          trapName: 'Path Inversion',
          whyTempting: 'Pure distractor.',
          refutation: 'Every ordinary being operates via the six *pravṛtti-vijñānas*.',
        },
        2: {
          trapName: 'Materialist Fabrication',
          whyTempting: 'Pure distractor.',
          refutation: '*Manovijñāna* is mental consciousness, not air.',
        },
        3: {
          trapName: 'Permanence Swap',
          whyTempting: 'Pure distractor.',
          refutation: '*Pravṛttis* are fleeting and conditioned.',
        },
      },
    },
    {
      id: 'yc-q016',
      number: 16,
      tier: 'Intermediate',
      subfield: 'samdhinirmocana-three-turnings',
      topic: 'Why Paramārtha Is Neither Identical With Nor Different From Saṃskāras',
      sourceAnchor: 'Saṃdhinirmocana Sūtra Ch. 3 (Suviśuddhamati)',
      stem: 'In *Saṃdhinirmocana* Ch. 3, how does the Buddha refute *both* claims—that *paramārtha* (ultimate truth) is *strictly identical* to conditioned phenomena (*saṃskāras*) and that it is *wholly separate* from them?',
      options: [
        'If strictly identical, every ordinary person seeing *saṃskāras* would already realize *paramārtha* effortlessly (and *paramārtha* would be defiled); if wholly separate, *paramārtha* would not be the true *nature* (*dharmatā*) of *saṃskāras*, and realizing *paramārtha* would leave *saṃsāric* phenomena untransformed',
        'Because *paramārtha* does not exist at all',
        'Because *saṃskāras* are eternal while *paramārtha* perishes every instant',
        'Because *paramārtha* exists only in the desire realm (*kāmadhātu*)',
      ],
      correctIndex: 0,
      correctExplanation:
        'In *Saṃdhinirmocana* Ch. 3, the Buddha deploys a razor-sharp *prasanga* (later echoed in *Triṃśikā* v. 22): strict identity (*ekatva*) collapses awakening into ordinary delusion; strict separation (*pṛthaktva*) turns *paramārtha* into an irrelevant outside object rather than the *nairātmya* of *saṃskāras* themselves. Hence *paramārtha* and *saṃskāras* are *na ekatvaṃ na pṛthaktvam*.',
      teachingTakeaway:
        'Remember the two absurdities blocking both extremes: **Strict Identity** = worldlings are already Buddhas; **Strict Difference** = emptiness isn’t *your* mind’s nature.',
      distractorAnalysis: {
        1: {
          trapName: 'Nihilistic Dismissal',
          whyTempting: 'Pure distractor.',
          refutation: 'Chs. 2–4 intensely affirm ineffable *paramārtha*.',
        },
        2: {
          trapName: 'Permanence Swap',
          whyTempting: 'Pure distractor.',
          refutation: 'Reverses conditioned *saṃskāras* and unconditioned *paramārtha*.',
        },
        3: {
          trapName: 'Realm Restriction',
          whyTempting: 'Pure distractor.',
          refutation: '*Paramārtha* pervades all three realms (*ekarasa*, Ch. 4).',
        },
      },
    },
    {
      id: 'yc-q017',
      number: 17,
      tier: 'Advanced',
      subfield: 'maitreya-asanga-corpus',
      topic: 'How Abhidharmasamuccaya Defines Pratītyasamutpāda via Ālaya',
      sourceAnchor: 'Asaṅga, Abhidharmasamuccaya; Mahāyānasaṃgraha Ch. 1',
      stem: 'In *Mahāyānasaṃgraha* Ch. 1, how does Asaṅga reconcile the classical **Twelve Links (*pratītyasamutpāda*)** with the **Three Natures** and **Ālayavijñāna**?',
      options: [
        'By identifying *ālayavijñāna*’s *bīja*-continuity as the underlying *hetu-pratyaya* supporting *vijñāna*–*nāmarūpa*–*bhava* maturation across lives, while distinguishing *bīja*-level dependent arising from *karma-kleśa* maturation of the twelve links',
        'By declaring the twelve *nidānas* apply exclusively to inanimate rocks',
        'By eliminating *avidyā* and *saṃskāra* from the twelve links',
        'By claiming *ālayavijñāna* operates outside *pratītyasamutpāda*',
      ],
      correctIndex: 0,
      correctExplanation:
        'Asaṅga integrates classical *pratītyasamutpāda* into Yogācāra by treating *ālayavijñāna*’s all-seeded stream as the fundamental *pratyaya-pratītyasamutpāda* (*hetu* of all *dharmas*), upon which the twelve *nidānas* (*bhava-pratītyasamutpāda*, ignorance → birth → aging-death) unfold across rebirths.',
      teachingTakeaway:
        'Asaṅga distinguishes two levels of *pratītyasamutpāda*: **Self-nature/Seed (*ālaya*)** and **Karmic-Rebirth (*12 Nidānas*)**.',
      distractorAnalysis: {
        1: {
          trapName: 'Inanimate Absurdity',
          whyTempting: 'Pure distractor.',
          refutation: '12 *nidānas* explain sentient rebirth.',
        },
        2: {
          trapName: 'Link Deletion Error',
          whyTempting: 'Pure distractor.',
          refutation: 'All twelve links remain intact in *Abhidharmasamuccaya* and MSg.',
        },
        3: {
          trapName: 'Ālaya Absolutization',
          whyTempting: 'Treats *ālaya* as unconditioned.',
          refutation: '*Ālaya* itself is literally the core instance of conditioned *pratītyasamutpāda*!',
        },
      },
    },
    {
      id: 'yc-q018',
      number: 18,
      tier: 'Advanced',
      subfield: 'sakara-vs-nirakara',
      topic: 'Why Dharmapāla’s Catur-bhāga Divides Consciousness Into Four Rather Than Two or Three',
      sourceAnchor: 'Cheng Weishi Lun Ch. 2',
      stem: 'In Dharmapāla’s four-part (*catur-bhāga*) epistemology (*Cheng Weishi Lun* Ch. 2), what exact role does the **4th part** (*svasaṃvitti-saṃvitti-bhāga*) play that the **3rd part** (*svasaṃvitti-bhāga*) cannot play alone?',
      options: [
        'Because in *Cheng Weishi Lun*’s strict *pramāṇa* triad (object of measure *prameya*, means *pramāṇa*, result *pramāṇaphala*), the 3rd part (*svasaṃvitti*) serves as *pramāṇa-phala* verifying the 2nd part (*darśana*); therefore, for the 3rd part *itself* to be known/verified without an external 5th part, the 4th part verifies the 3rd while the 3rd simultaneously verifies the 4th',
        'Because the 4th part cognizes external physical atoms directly',
        'Because the 4th part is *kliṣṭamanas* spying on *manovijñāna*',
        'Because Dharmapāla wanted one part for each of the four physical elements',
      ],
      correctIndex: 0,
      correctExplanation:
        'Dharmapāla rigorously applies Dignāga’s *prameya–pramāṇa–phala* symmetry: (1) when *darśana* (2nd) measures *nimitta* (1st), *svasaṃvitti* (3rd) is its verifying result; (2) when *svasaṃvitti* (3rd) itself is measured, *svasaṃvitti-saṃvitti* (4th) is its verifying result; (3) crucially, *svasaṃvitti* (3rd) also directly verifies the 4th (*svasaṃvitti-saṃvitti*), forming a closed self-certifying loop (*3 ↔ 4*) without needing a 5th part.',
      teachingTakeaway:
        'Dharmapāla’s 4th part exists purely for **epistemic completeness**: ensuring *every* knowing division has a *pramāṇa-phala* without infinite regress.',
      distractorAnalysis: {
        1: {
          trapName: 'Externalist Intrusion',
          whyTempting: 'Pure distractor.',
          refutation: 'All four parts are purely internal to *vijñāna*.',
        },
        2: {
          trapName: '8-Consciousnesses Mix-up',
          whyTempting: 'Pure distractor.',
          refutation: 'Each individual consciousness (1–8) has its own four *bhāgas*.',
        },
        3: {
          trapName: 'Elemental Numerology',
          whyTempting: 'Pure distractor.',
          refutation: 'Completely unrelated to earth/water/fire/air.',
        },
      },
    },
    {
      id: 'yc-q019',
      number: 19,
      tier: 'Intermediate',
      subfield: 'asraya-paravrtti-wisdoms',
      topic: 'How Ādarśa-jñāna Differs From Ālayavijñāna',
      sourceAnchor: 'Mahāyānasūtrālaṅkāra 9.68–69; Cheng Weishi Lun Ch. 10',
      stem: 'When the eighth consciousness (*ālayavijñāna*) transforms into *Ādarśa-jñāna* (Great Mirror Wisdom) at Buddhahood, what decisive changes occur in its moral valence, *caittas*, and objects?',
      options: [
        'It shifts from morally neutral *sa-āsrava* (*anivṛtāvyākṛta*) paired with only 5 *sarvatragas* into strictly wholesome *anāsrava* (*kuśala*) paired with 21 purified *caittas* (5 *sarvatragas* + 5 *viniyatas* + 11 *kuśalas*), reflecting *tathatā* and all conditioned worlds simultaneously without clinging or *dauṣṭhulya*',
        'It stops cognizing anything whatsoever and enters permanent coma',
        'It becomes *nivṛtāvyākṛta* and acquires the four *ātma-kleśas*',
        'It retains contaminated *āsrava* seeds so the Buddha can still reincarnate in hell',
      ],
      correctIndex: 0,
      correctExplanation:
        'In *Cheng Weishi Lun* Ch. 10, transforming the 8th consciousness removes all contaminated *bījas* and *upekṣā*-only limitation: *Ādarśa-jñāna* operates as pure *anāsrava kuśala* accompanied by all 21 positive mental factors (5 *sarvatraga* + 5 *viniyata* + 11 *kuśala*, including perfected *prajñā*, *mahākaruṇā*, *samādhi*), effortlessly reflecting both *tathatā* and all beings’ worlds.',
      teachingTakeaway:
        '8th consciousness upgrade: from **5 neutral factors** (*ālaya*) → **21 purified wisdom-factors** (*Ādarśa-jñāna*)!',
      distractorAnalysis: {
        1: {
          trapName: 'Coma Misreading',
          whyTempting: 'Misreads *acitta* in *Triṃśikā* v. 29.',
          refutation: '*Ādarśa-jñāna* illuminates all dharmas like a spotless mirror, the opposite of a coma.',
        },
        2: {
          trapName: '7th Consciousness Contamination',
          whyTempting: 'Pure distractor.',
          refutation: 'Those belong to *saṃsāric* *kliṣṭamanas*.',
        },
        3: {
          trapName: 'Saṃsāric Relapse Error',
          whyTempting: 'Pure distractor.',
          refutation: 'Buddhahood permanently extinguishes *sa-āsrava* seeds.',
        },
      },
    },
    {
      id: 'yc-q020',
      number: 20,
      tier: 'Expert',
      subfield: 'sakara-vs-nirakara',
      topic: 'How Kuiji Reconciles Dharmapāla’s 4 Parts With Triṃśikā’s Non-Duality',
      sourceAnchor: 'Cheng Weishi Lun Ch. 2; Kuiji, Cheng Weishi Lun Shuji',
      stem: 'Why does *Cheng Weishi Lun* Ch. 2 insist that Dharmapāla’s four divisions (*catur-bhāga*) do **not** fracture a single momentary consciousness into four separate entities (*dravyas*)?',
      options: [
        'Because the 1st and 2nd divisions (*nimitta* and *darśana*) are outward/inward functional poles, while the 3rd and 4th (*svasaṃvitti* and *svasaṃvitti-saṃvitti*) are the *single undivided substance* (*ti* 體) of cognition—making all four *functionally* distinct (*yong* 用) yet *substantially* non-dual (*ti-yi*)',
        'Because *nimitta-bhāga* actually resides in an external physical table',
        'Because Dharmapāla admits *catur-bhāga* applies only to *kliṣṭamanas*',
        'Because the 4th part is unconditioned *tathatā*',
      ],
      correctIndex: 0,
      correctExplanation:
        'Dharmapāla–Xuanzang employs the classic *ti–yong* ("essence–function") integration in Ch. 2: *svasaṃvitti* (3rd) and *svasaṃvitti-saṃvitti* (4th) constitute the unitary self-cognizing essence (*ti*), while *nimitta* (1st) and *darśana* (2nd) are its manifested dual functions (*yong*). Hence "four parts" never implies four little homunculi inside one mind-moment.',
      teachingTakeaway:
        'Four *functional aspects* (*bhāga* / *yong*), **one single momentary cognitive event** (*svasaṃvitti* / *ti*).',
      distractorAnalysis: {
        1: {
          trapName: 'Externalist Intrusion',
          whyTempting: 'Pure distractor.',
          refutation: '*Nimitta-bhāga* is strictly internal to consciousness.',
        },
        2: {
          trapName: 'Partial Scope Error',
          whyTempting: 'Pure distractor.',
          refutation: 'All eight consciousnesses exhibit all four divisions.',
        },
        3: {
          trapName: 'Asaṃskṛta Confusion',
          whyTempting: 'Pure distractor.',
          refutation: 'All four *bhāgas* of conditioned *vijñāna* are *saṃskṛta* (conditioned).',
        },
      },
    },
    {
      id: 'yc-q021',
      number: 21,
      tier: 'Basic',
      subfield: 'vasubandhu-vijnaptimatra',
      topic: 'Optical Floaters & Double Moon Analogy (Viṃśatikā v. 1)',
      sourceAnchor: 'Vasubandhu, Viṃśatikā v. 1',
      stem: 'Why does Vasubandhu open *Viṃśatikā* v. 1 by comparing all sensory experiences to a person with *timira* (eye-disease) seeing non-existent floating hairs (*keśa*) and double moons?',
      options: [
        'To provide an immediate, undeniable phenomenological counterexample showing that an experience can present vivid *spatial location, shape, and color* even when no external physical object corresponding to it exists outside awareness',
        'To prove that every Buddhist monk suffers from physical astigmatism',
        'To argue that the physical moon literally splits into two moons at night',
        'To endorse Nyāya direct perceptual realism',
      ],
      correctIndex: 0,
      correctExplanation:
        'The *taimirika* (ophthalmia) simile in v. 1 establishes *possibility*: since floating hairs (*keśoṇḍuka*) and a second moon appear vividly *as if external* despite having zero external counterpart, vividness and spatial appearance (*avabhāsa*) never by themselves prove mind-independent physical existence.',
      teachingTakeaway:
        '*Viṃśatikā* v. 1 opens with a pure **phenomenological wedge**: vivid apparent externality ≠ actual externality.',
      distractorAnalysis: {
        1: {
          trapName: 'Absurd Literalism',
          whyTempting: 'Pure distractor.',
          refutation: 'Clearly a philosophical analogy (*dṛṣṭānta*).',
        },
        2: {
          trapName: 'Physicalist Distortion',
          whyTempting: 'Pure distractor.',
          refutation: 'The whole point is that there is *no* second moon out there!',
        },
        3: {
          trapName: 'Opposite School',
          whyTempting: 'Pure distractor.',
          refutation: 'Nyāya *direct realism* is Vasubandhu’s primary target.',
        },
      },
    },
    {
      id: 'yc-q022',
      number: 22,
      tier: 'Intermediate',
      subfield: 'trisvabhava-three-natures',
      topic: 'How Trisvabhāva Explains Bondage & Liberation Together',
      sourceAnchor: 'Trisvabhāvanirdeśa vv. 22–26; Mahāyānasaṃgraha 2.29',
      stem: 'In *Trisvabhāva* soteriology, why is *paratantra-svabhāva* described as the indispensable pivot of **both** *saṃsāra* and *nirvāṇa*?',
      options: [
        'Because when *paratantra* is misconstrued through *parikalpita* duality it manifests *saṃsāric* bondage, whereas when *paratantra* is directly seen empty of *parikalpita* (manifesting *pariniṣpanna*) it constitutes awakened *nirvāṇa*',
        'Because *paratantra* exists in *saṃsāra* and is replaced by *parikalpita* in *nirvāṇa*',
        'Because *paratantra* is an eternal *Ātman* trapped inside matter',
        'Because neither *saṃsāra* nor *nirvāṇa* involves *paratantra*',
      ],
      correctIndex: 0,
      correctExplanation:
        '*Paratantra* is the neutral, dependently arisen experiential continuum (*abhūta-parikalpa* / *vijñāna-pariṇāma*): stained by *parikalpita* reification, it yields *saṃsāra*; purified of *parikalpita* reification, its *pariniṣpanna* suchness shines as *nirvāṇa*.',
      teachingTakeaway:
        'Same dependent stream (*paratantra*): add *parikalpita* = *saṃsāra*; subtract *parikalpita* = *pariniṣpanna* (*nirvāṇa*).',
      distractorAnalysis: {
        1: {
          trapName: 'Parikalpita Replacement Error',
          whyTempting: 'Pure distractor.',
          refutation: '*Parikalpita* is abandoned, never attained in *nirvāṇa*.',
        },
        2: {
          trapName: 'Ātman Error',
          whyTempting: 'Pure distractor.',
          refutation: '*Paratantra* is conditioned and impermanent.',
        },
        3: {
          trapName: 'Irrelevance Claim',
          whyTempting: 'Pure distractor.',
          refutation: 'Contradicts *Mahāyānasaṃgraha* 2.29 directly.',
        },
      },
    },
    {
      id: 'yc-q023',
      number: 23,
      tier: 'Advanced',
      subfield: 'maitreya-asanga-corpus',
      topic: 'How Yogācārabhūmi Critiques Extreme Sarvāstivāda & Extreme Madhyamaka',
      sourceAnchor: 'Bodhisattvabhūmi Ch. 4 (Tattvārtha-paṭala)',
      stem: 'In *Bodhisattvabhūmi* Ch. 4 (*Tattvārtha-paṭala*), which **two opposite extremes** does Asaṅga condemn as fatal deviations from authentic Mahāyāna truth (*tattva*)?',
      options: [
        '1. **Superimposition** (*samāropa*—imagining linguistic essences *svabhāva* exist literally in phenomena, as realists do); 2. **Denial/Deprecating Nihilism** (*apavāda*—denying even the ineffable, non-verbalizable dependent *vastu-mātra* exists, as *durgrhīta-śūnyatā* nihilists do)',
        '1. Meditation and 2. Ethics',
        '1. Celibacy and 2. Alms-begging',
        '1. Affirming *ālayavijñāna* and 2. Affirming *pratītyasamutpāda*',
      ],
      correctIndex: 0,
      correctExplanation:
        'Throughout *Bodhisattvabhūmi* Ch. 4 (and *Cheng Weishi Lun* Ch. 8), Yogācāra defines its razor edge between **samāropa** (over-attribution / *parikalpita* realism) and **apavāda** (under-attribution / denying dependent *vastu-mātra* / *paratantra*). Both extremes miss *tattva*.',
      teachingTakeaway:
        'Memorize the classical Sanskrit pair **Samāropa (Superimposition)** vs. **Apavāda (Nihilistic Denial)**—the exact two traps *Trisvabhāva* navigates between!',
      distractorAnalysis: {
        1: {
          trapName: 'Path-Element Distractor',
          whyTempting: 'Pure distractor.',
          refutation: 'Meditation and ethics are foundational practices.',
        },
        2: {
          trapName: 'Vinaya Distractor',
          whyTempting: 'Pure distractor.',
          refutation: 'Unrelated to *Tattvārtha-paṭala*.',
        },
        3: {
          trapName: 'Core-Doctrine Inversion',
          whyTempting: 'Pure distractor.',
          refutation: 'Those are literally Yogācāra’s core pillars.',
        },
      },
    },
    {
      id: 'yc-q024',
      number: 24,
      tier: 'Intermediate',
      subfield: 'eight-consciousnesses',
      topic: 'Why Dharmapāla–Xuanzang Calls Ālayavijñāna "One, Continuous & Subtle"',
      sourceAnchor: 'Vasubandhu, Triṃśikā v. 4; Cheng Weishi Lun Ch. 3',
      stem: 'In *Triṃśikā* v. 4, why does Vasubandhu conclude the description of *ālayavijñāna* with the simile *tac ca vartate srotasaughavat* ("and it flows on like the flood of a stream")?',
      options: [
        'To illustrate that *ālayavijñāna* is neither static/permanent (*śāśvata*, since every moment perishes and arises fresh) nor broken/discontinuous (*uccheda*, since an unbroken causal succession of *bījas* and *vipāka* carries forward seamlessly across lives)',
        'To claim *ālayavijñāna* consists of physical river water',
        'To prove that *ālayavijñāna* flows backward from future to past',
        'To show that *ālayavijñāna* stops permanently every night during sleep',
      ],
      correctIndex: 0,
      correctExplanation:
        'As *Cheng Weishi Lun* Ch. 3 explains, *srotasaughavat* ("like a rushing river-current") hits both Buddhist extremes simultaneously: water molecules aren’t permanent (*anti-eternalism*), yet the river doesn’t vanish in between droplets (*anti-annihilationism*)—and like a flood sweeping twigs, it carries karmic *bījas* and *pravṛtti* waves forward until Arhatship.',
      teachingTakeaway:
        'A river has **continuity without permanence**: that is *ālayavijñāna*’s exact Middle Way solution to *anātman* + karma.',
      distractorAnalysis: {
        1: {
          trapName: 'Literalism',
          whyTempting: 'Pure distractor.',
          refutation: 'Explicitly a simile (*-vat*, "like").',
        },
        2: {
          trapName: 'Temporal Reversal',
          whyTempting: 'Pure distractor.',
          refutation: 'Causality flows sequentially past → present → future.',
        },
        3: {
          trapName: 'Bhavaṅga/Manovijñāna Confusion',
          whyTempting: 'Pure distractor.',
          refutation: '*Ālaya* *never* stops during sleep; that is the 6th *manovijñāna* (v. 16).',
        },
      },
    },
    {
      id: 'yc-q025',
      number: 25,
      tier: 'Expert',
      subfield: 'sakara-vs-nirakara',
      topic: 'How Cheng Weishi Lun Reconciles Triṃśikā With Sautrāntika/Vaibhāṣika Ālambana',
      sourceAnchor: 'Xuanzang, Cheng Weishi Lun Ch. 1 & 7',
      stem: 'In *Cheng Weishi Lun* Ch. 7, how does Dharmapāla–Xuanzang redefine the perceptual object condition (**ālambana-pratyaya**) internally into *qin suoyuan yuan* 親所緣緣 (immediate/intimate object) vs. *shu suoyuan yuan* 疏所緣緣 (remote object)?',
      options: [
        '*Qin suoyuan yuan* is the cognition’s own internal *nimitta-bhāga* (never separate from the cognizing *darśana-bhāga*—mandatory for every cognition); *shu suoyuan yuan* is another consciousness’s transformation (such as *ālayavijñāna*’s *bhājana-loka* or another being’s mind-stream) serving as external-seeming template—eliminating mind-independent physical matter while preserving intersubjective reality',
        '*Qin suoyuan yuan* is an indivisible physical *paramāṇu*, while *shu suoyuan yuan* is an *Ātman*',
        'Both are completely non-existent illusions (*parikalpita*)',
        'Only Buddhas have *qin suoyuan yuan* while ordinary beings have *shu suoyuan yuan*',
      ],
      correctIndex: 0,
      correctExplanation:
        'Dharmapāla’s *qin* (immediate) vs. *shu* (remote) *ālambana-pratyaya* distinction in Ch. 7 is a tour de force of *Sākāra* Yogācāra: *qin suoyuan yuan* is always the mind’s *own* *nimitta-bhāga* (satisfying Dignāga’s two *Ālambanaparīkṣā* criteria: causal + image-bearing); *shu suoyuan yuan* is the *other* *paratantra* basis (e.g., *ālaya*’s shared *bhājana-loka* *nimitta*, or a teacher’s speech-*vijñapti*) upon which the eye/ear constructs its own immediate *nimitta*.',
      teachingTakeaway:
        'Even when looking at a mountain, your eye-consciousness directly sees its *own* internal *nimitta* (*qin*), calibrated upon *ālayavijñāna*’s shared vessel-world (*shu*)—zero physical atoms required!',
      distractorAnalysis: {
        1: {
          trapName: 'Externalist-Ātman Mashup',
          whyTempting: 'Pure distractor.',
          refutation: 'Completely contradicts *Cheng Weishi Lun* Ch. 1–2.',
        },
        2: {
          trapName: 'Sthiramati/Nihilist Error',
          whyTempting: 'Sthiramati treats *nimitta* as *parikalpita*.',
          refutation: 'Dharmapāla insists *qin suoyuan yuan* (*nimitta*) is genuinely *paratantra* real and causally efficacious.',
        },
        3: {
          trapName: 'Inverted Scope',
          whyTempting: 'Pure distractor.',
          refutation: 'Every single cognition of every being *must* have a *qin suoyuan yuan* (*nimitta-bhāga*), whereas *shu suoyuan yuan* may be absent (e.g., in pure imagination).',
        },
      },
    },
    {
      id: 'yc-q026',
      number: 26,
      tier: 'Basic',
      subfield: 'samdhinirmocana-three-turnings',
      topic: 'Vārāṇasī Setting of the First Turning',
      sourceAnchor: 'Saṃdhinirmocana Sūtra Ch. 7',
      stem: 'According to *Saṃdhinirmocana* Ch. 7, where and for whom did the Buddha set in motion the **First Turning of the Dharma Wheel** (*dharmacakra-pravartana*)?',
      options: [
        'At Śrāvastī for Mahāyāna Bodhisattvas',
        'At the Deer Park (*Ṛṣipatana Mṛgadāva*) near Vārāṇasī for those set out on the Śrāvakayāna, teaching the Four Noble Truths (*sa-uttara*, *sāvakāśa*, *neyārtha*)',
        'In Tuṣita Heaven for Maitreya alone',
        'On Mount Meru for Asuras and Pretas',
      ],
      correctIndex: 1,
      correctExplanation:
        'Ch. 7 recounts that the First Turning occurred in the Deer Park at Vārāṇasī (*Ṛṣipatana*) for Śrāvakayāna followers via the Four Noble Truths—authentic *Buddhavacana*, yet *sa-uttara* (surpassable), *sāvakāśa* (open to further debate), and *neyārtha*.',
      teachingTakeaway:
        'Vārāṇasī (First Turning: 4 Truths) → Mahāyāna Emptiness (Second Turning) → *Trisvabhāva* Clarification (Third Turning).',
      distractorAnalysis: {
        0: {
          trapName: 'Location/Audience Swap',
          whyTempting: 'Śrāvastī is where *Prajñāpāramitā* / *Diamond Sūtra* takes place.',
          refutation: 'The First Turning took place at Vārāṇasī’s Deer Park.',
        },
        2: {
          trapName: 'Maitreya Legend Mix-up',
          whyTempting: 'Asaṅga later visited Maitreya in Tuṣita.',
          refutation: 'Tuṣita is not the setting of the First Turning.',
        },
        3: {
          trapName: 'Cosmological Distractor',
          whyTempting: 'Pure distractor.',
          refutation: 'Entirely fabricated.',
        },
      },
    },
    {
      id: 'yc-q027',
      number: 27,
      tier: 'Intermediate',
      subfield: 'samdhinirmocana-three-turnings',
      topic: 'Why Saṃdhinirmocana Is Called "Elucidation of the Intention"',
      sourceAnchor: 'Saṃdhinirmocana Sūtra Title & Ch. 7',
      stem: 'What does the Sanskrit title *Saṃdhinirmocana* (*Dgongs pa nges par ’grel pa* / *Jie shenmi*) literally indicate about the sūtra’s philosophical mission?',
      options: [
        '"Rejection of Early Buddhism"—declaring the Āgamas non-canonical',
        '"Unraveling the Knot / Elucidating the Deep Hidden Intention (*saṃdhi*)" behind the Buddha’s seemingly conflicting utterances on existence and emptiness',
        '"Manual of Monastic Architecture"',
        '"Hymn to the Eternal Creator God"',
      ],
      correctIndex: 1,
      correctExplanation:
        '*Saṃdhi* means "juncture / knot / underlying pedagogical intent (*abhisandhi*)," and *nirmocana* means "untying / releasing / elucidating." Thus *Saṃdhinirmocana* unties the apparent contradiction between Āgama existence-teachings and *Prajñāpāramitā* emptiness-teachings.',
      teachingTakeaway:
        'Even the sūtra’s **title** announces Yogācāra’s mission: untying the hermeneutical knot (*saṃdhi-nirmocana*) of earlier Mahāyāna.',
      distractorAnalysis: {
        0: {
          trapName: 'Canon Rejection Error',
          whyTempting: 'Pure distractor.',
          refutation: 'Yogācāra preserves early Āgamas faithfully.',
        },
        2: {
          trapName: 'Genre Nonsense',
          whyTempting: 'Pure distractor.',
          refutation: 'Completely unrelated.',
        },
        3: {
          trapName: 'Theistic Fabrication',
          whyTempting: 'Pure distractor.',
          refutation: 'Wholly un-Buddhist.',
        },
      },
    },
    {
      id: 'yc-q028',
      number: 28,
      tier: 'Basic',
      subfield: 'maitreya-asanga-corpus',
      topic: 'Conversion Narrative of Vasubandhu by Asaṅga',
      sourceAnchor: 'Paramārtha, Life of Vasubandhu (T2049); Xuanzang, Xiyu Ji',
      stem: 'According to classical Buddhist historiography (Paramārtha and Xuanzang), how did the Yogācāra school gain its two greatest Sanskrit systematizers, **Asaṅga** and **Vasubandhu**, in 4th–5th century Puruṣapura (Peshawar, Gandhāra)?',
      options: [
        'Vasubandhu converted Asaṅga from Yogācāra back to Sarvāstivāda',
        'Both were originally Tibetan monks from Lhasa',
        'Asaṅga first mastered Yogācāra through Maitreya’s instruction, and later converted his younger half-brother Vasubandhu—already famous as the Sautrāntika-leaning critic of Sarvāstivāda in *Abhidharmakośabhāṣya*—to Mahāyāna Yogācāra',
        'Asaṅga and Vasubandhu were two names for Xuanzang himself',
      ],
      correctIndex: 2,
      correctExplanation:
        'Traditional biographies report that Asaṅga (eldest of three brothers in Puruṣapura, Gandhāra) moved from Mahīśāsaka Abhidharma to Mahāyāna Yogācāra, and later had a disciple recite the *Daśabhūmika* / *Akṣayamatinirdeśa* Sūtra to Vasubandhu—provoking Vasubandhu’s remorse for having mocked Mahāyāna and launching his prolific Yogācāra treatises (*Viṃśatikā*, *Triṃśikā*, *MAV-bhāṣya*, *MSg-bhāṣya*).',
      teachingTakeaway:
        'Whether read literally or critically alongside Frauwallner’s chronology, the **Asaṅga → Vasubandhu** brother narrative frames how Abhidharma rigor poured into Yogācāra.',
      distractorAnalysis: {
        0: {
          trapName: 'Reversed Conversion',
          whyTempting: 'Pure distractor.',
          refutation: 'Asaṅga converted Vasubandhu *to* Mahāyāna, never the reverse.',
        },
        1: {
          trapName: 'Geographical Anachronism',
          whyTempting: 'Tibetan Buddhism preserved their texts brilliantly.',
          refutation: 'Both hailed from Gandhāra (modern Pakistan/Afghanistan) centuries before Buddhism entered Tibet.',
        },
        3: {
          trapName: 'Identity Conflation',
          whyTempting: 'Pure distractor.',
          refutation: 'Xuanzang lived 200+ years later in Tang China.',
        },
      },
    },
    {
      id: 'yc-q029',
      number: 29,
      tier: 'Intermediate',
      subfield: 'maitreya-asanga-corpus',
      topic: 'How Yogācārabhūmi Links Bhūmis With Śrāvakabhūmi & Bodhisattvabhūmi',
      sourceAnchor: 'Yogācārabhūmiśāstra (T1579)',
      stem: 'What makes the monumental 17-bhūmi *Yogācārabhūmiśāstra* structurally unique among early Mahāyāna encyclopedias?',
      options: [
        'It contains only Mahāyāna tantric rituals',
        'It rejects the *Śrāvakabhūmi* and *Pratyekabuddhabhūmi* completely',
        'It integrates **all three vehicles** (*Śrāvakabhūmi*, *Pratyekabuddhabhūmi*, and *Bodhisattvabhūmi*) plus foundational psychology (*Pañcavijñānakāya-bhūmi*, *Manobhūmi*) and *Viniścayasaṃgrahaṇī* into one unified contemplative-scholarly curriculum',
        'It consists solely of twenty verses by Vasubandhu',
      ],
      correctIndex: 2,
      correctExplanation:
        'Spanning 100 fascicles in Xuanzang’s Chinese translation (T1579), the *Yogācārabhūmi* walks from sensory/mental bases (*bhūmis* 1–2) through meditation levels (*samāhita/asamāhita*), *Śrāvakabhūmi*, *Pratyekabuddhabhūmi*, and *Bodhisattvabhūmi* up to *Nirupadhiśeṣa*, followed by *Viniścayasaṃgrahaṇī* exegetical elaborations.',
      teachingTakeaway:
        'It was specifically to bring back the complete *Yogācārabhūmiśāstra* to China that Xuanzang undertook his perilous 16-year journey to India!',
      distractorAnalysis: {
        0: {
          trapName: 'Tantric Anachronism',
          whyTempting: 'Pure distractor.',
          refutation: '*YBh* is classical Mahāyāna *pāramitā* / *dhyāna* yoga, centuries before Tantric *mahāyoga*.',
        },
        1: {
          trapName: 'Vehicle Exclusion Error',
          whyTempting: 'Mahāyāna sometimes polemicizes against Śrāvakas.',
          refutation: '*YBh* incorporates massive *Śrāvakabhūmi* meditation manuals intact inside its 17 *bhūmis*.',
        },
        3: {
          trapName: 'Size/Text Confusion',
          whyTempting: 'Confuses *YBh* with *Viṃśatikā*.',
          refutation: '*YBh* is a massive prose encyclopedia (100 fascicles in Chinese), not 20 verses.',
        },
      },
    },
    {
      id: 'yc-q030',
      number: 30,
      tier: 'Advanced',
      subfield: 'maitreya-asanga-corpus',
      topic: 'Madhyāntavibhāga 1.4: Characteristics of Abhūta-parikalpa',
      sourceAnchor: 'Madhyāntavibhāga 1.4',
      stem: 'In *Madhyāntavibhāga* 1.4, how does Maitreya concisely define the *intrinsic nature* (*svalakṣaṇa*) of *abhūta-parikalpa*?',
      options: [
        'As eternal *Brahman* without qualities',
        'As external physical atoms colliding in empty space',
        'As *asat-kalpa* ("constructing what is non-existent"), because subject and object do *not* exist in the way it constructs them—and yet it is *not* utterly non-existent either, because *delusion* (*bhrānti-mātra*) genuinely occurs and ceases only upon liberation (*kṣaya*)',
        'As pure *nirvāṇa* untouched by delusion',
      ],
      correctIndex: 2,
      correctExplanation:
        'MAV 1.4 (*abhūta-parikalpatvaṃ siddham asya bhavaty ataḥ / na tathā sarvathābhāvāt tat-kṣayān muktir iṣyate*): it is *abhūta-parikalpa* because things don’t exist *as imagined* (*na tathā*); yet it isn’t *wholly non-existent* (*sarvathābhāvāt*), for if delusion never existed at all, liberation through its cessation (*tat-kṣayān muktiḥ*) would be meaningless!',
      teachingTakeaway:
        'Notice the soteriological proof in MAV 1.4: **If delusion didn’t exist conditionally, liberation from delusion would be impossible.**',
      distractorAnalysis: {
        0: {
          trapName: 'Vedāntic Import',
          whyTempting: 'Pure distractor.',
          refutation: 'Completely foreign to MAV.',
        },
        1: {
          trapName: 'Atomist Error',
          whyTempting: 'Pure distractor.',
          refutation: 'MAV rejects external atomism.',
        },
        3: {
          trapName: 'Delusion–Nirvāṇa Collapse',
          whyTempting: 'Pure distractor.',
          refutation: 'Liberation (*mukti*) occurs specifically *through the cessation* (*kṣayāt*) of *abhūta-parikalpa*’s delusive dualizing.',
        },
      },
    },
    {
      id: 'yc-q031',
      number: 31,
      tier: 'Intermediate',
      subfield: 'vasubandhu-vijnaptimatra',
      topic: 'How Viṃśatikā Refutes "Waking Experience Cannot Be Like a Dream"',
      sourceAnchor: 'Vasubandhu, Viṃśatikā v. 17',
      stem: 'In *Viṃśatikā* v. 17, when the realist objects "Surely waking people know objects are real, whereas dreamers don’t realize dreams are unreal until waking up!", how does Vasubandhu turn that very analogy back against the realist?',
      options: [
        'He concedes waking objects must be real physical matter after all',
        'He replies that *while inside the dream*, the dreamer *also* feels utterly certain objects are external and real—until waking up reveals the illusion; identically, ordinary beings sleep in the slumber of beginningless false conceptualization (*vāsanā-nidrā*) until supramundane awakening (*prabodha*) reveals *vijñaptimātra*',
        'He argues nobody has ever woken up from a dream in human history',
        'He claims *nidrā* (sleep) is *ālayavijñāna*’s sole *sarvatraga* factor',
      ],
      correctIndex: 1,
      correctExplanation:
        'Verse 17: *yathā svapne dṛṣṭe ’rthe na prabudhyata ity uktam / tathā vitatha-vikalpābhyāsa-vāsanā-nidrayā prasupto loko na budhyate*. Just as dream-certainty looks unassailable *prior to waking*, waking realist certainty looks unassailable *prior to lokottara-jñāna*.',
      teachingTakeaway:
        'Two slumbers in *Viṃśatikā* v. 17: nightly *middha* (torpor-sleep) vs. samsaric *vāsanā-nidrā* (beginningless habit-slumber).',
      distractorAnalysis: {
        0: {
          trapName: 'Realist Concession',
          whyTempting: 'Pure distractor.',
          refutation: 'Vasubandhu flips the objection, never concedes it.',
        },
        2: {
          trapName: 'Absurd Denial',
          whyTempting: 'Pure distractor.',
          refutation: 'The analogy depends precisely on the fact that people *do* wake up from dreams.',
        },
        3: {
          trapName: 'Caitta Error',
          whyTempting: 'Mixes *Triṃśikā* terms.',
          refutation: '*Middha* (sleepiness) is an *aniyata* factor (v. 14), never one of *ālaya*’s five *sarvatragas*.',
        },
      },
    },
    {
      id: 'yc-q032',
      number: 32,
      tier: 'Advanced',
      subfield: 'vasubandhu-vijnaptimatra',
      topic: 'How Viṃśatikā v. 15 Refutes Physical Extension via Shadow & Touch',
      sourceAnchor: 'Vasubandhu, Viṃśatikā v. 15',
      stem: 'In *Viṃśatikā* v. 15, what absurd consequence does Vasubandhu draw if gross physical bodies were genuinely *one unitary continuous substance* lacking directional sub-parts?',
      options: [
        'Shadows would be impossible',
        'Moving one part of a room or stepping onto one edge of the earth would simultaneously move/touch the entire unbroken earth; seeing part of a wall would mean seeing the whole wall at once; and tiny bugs and giant elephants could never occupy different partial locations on the same floor',
        'Light would travel faster than sound',
        'Colors would cease to appear in dreams',
      ],
      correctIndex: 1,
      correctExplanation:
        'Verse 15 targets Vaiśeṣika *avayavin* (unitary whole) realism directly: if a physical object were truly one undivided whole without spatial parts, (1) moving sequentially across it (*kramavṛtti*), (2) stepping on one spot without stepping everywhere at once, (3) seeing front without back (*grahaṇāgrahaṇa*), and (4) different creatures occupying different spots on it (*vicchinnānekavṛtti*) would all be impossible!',
      teachingTakeaway:
        'Notice the pincher movement in vv. 11–15: **Partless whole (*v. 15*) fails motion/partial visibility; partless atoms (*vv. 12–14*) fail aggregation/shadow!**',
      distractorAnalysis: {
        0: {
          trapName: 'Partial v. 14 Echo',
          whyTempting: 'Shadows appear in v. 14.',
          refutation: 'While shadow/occlusion is in v. 14 (against *atoms*), v. 15 specifically runs the sequential-motion/partial-covering *reductio* against *unitary wholes*.',
        },
        2: {
          trapName: 'Physics Anachronism',
          whyTempting: 'Pure distractor.',
          refutation: 'Unrelated to *Viṃśatikā* v. 15.',
        },
        3: {
          trapName: 'Dream Confusion',
          whyTempting: 'Pure distractor.',
          refutation: 'Verse 15 refutes external physical *ekatva* (unity), not dreams.',
        },
      },
    },
    {
      id: 'yc-q033',
      number: 33,
      tier: 'Expert',
      subfield: 'vasubandhu-vijnaptimatra',
      topic: 'Why Triṃśikā Opens With Ātma-dharmopacāra Instead of Vijñaptimātra',
      sourceAnchor: 'Vasubandhu, Triṃśikā v. 1; Sthiramati, Triṃśikābhāṣya',
      stem: 'According to Sthiramati’s *Triṃśikābhāṣya* on v. 1, what **two pedagogical aims** motivate Vasubandhu to open *Triṃśikā* with *ātma-dharmopacāra* ("metaphorical designation of self and dharmas")?',
      options: [
        'To prove that *ātman* and *dharmas* are literally real external entities',
        'To simultaneously uproot *kleśāvaraṇa* (which springs from *ātma-grāha*, self-clinging) via *pudgala-nairātmya* and *jñeyāvaraṇa* (which springs from *dharma-grāha*, object-clinging) via *dharma-nairātmya*—showing right from line 1 that Yogācāra targets *both* obscurations',
        'To endorse Pāṇini’s grammar as ultimate truth',
        'To avoid mentioning consciousness until verse 25',
      ],
      correctIndex: 1,
      correctExplanation:
        'Sthiramati opens his *Bhāṣya* explaining the *prayojana* (purpose) of *Triṃśikā* v. 1: ordinary beings (*tīrthikas* and naive Śrāvakas) cling either to *ātman* (*kleśāvaraṇa*) or real external *dharmas* (*jñeyāvaraṇa*). Declaring *both* to be mere *upacāra* upon *vijñāna-pariṇāma* launches the dual eradication of both obscurations immediately.',
      teachingTakeaway:
        'Line 1 of *Triṃśikā* sets the dual target of the entire treatise: *ātma-upacāra* (defeating *kleśāvaraṇa*) + *dharma-upacāra* (defeating *jñeyāvaraṇa*).',
      distractorAnalysis: {
        0: {
          trapName: 'Literalist Reversal',
          whyTempting: 'Pure distractor.',
          refutation: '*Upacāra* means *figurative/metaphorical* designation where the literal referent is absent.',
        },
        2: {
          trapName: 'Linguistic Reduction',
          whyTempting: '*Upacāra* is a grammatical/poetic term too.',
          refutation: 'Sthiramati explicitly frames v. 1 around soteriological removal of the *two āvaraṇas*.',
        },
        3: {
          trapName: 'False Textual Claim',
          whyTempting: 'Pure distractor.',
          refutation: '*Vijñāna-pariṇāma* literally appears in line 2 of verse 1!',
        },
      },
    },
    {
      id: 'yc-q034',
      number: 34,
      tier: 'Intermediate',
      subfield: 'eight-consciousnesses',
      topic: 'Why Eight Consciousnesses Don’t Violate Anātman',
      sourceAnchor: 'Triṃśikā vv. 2–4; Mahāyānasaṃgraha Ch. 1',
      stem: 'If an opponent asks, "Doesn’t *ālayavijñāna* perform the exact unifying function of a permanent Hindu *Ātman* across rebirths?", which pair of facts in *Triṃśikā* v. 4 refutes that charge directly?',
      options: [
        'It is *anāsrava* and permanent (*nitya*)',
        'It is *vipāka* and eternal like *ākāśa*',
        'It transforms every single instant like a flowing torrent (*vartate srotasaughavat*) and ceases/reverses in Arhatship (*arhattve tad-vyāvṛttiḥ*)',
        'It exists only in *deva* realms and never in humans',
      ],
      correctIndex: 2,
      correctExplanation:
        'An *Ātman* must be eternal (*nitya*), unchanging (*akūṭastha*), and indestructible. *Triṃśikā* v. 4 explicitly strips *ālayavijñāna* of all three traits: it flows in continuous momentary transformation (*srotasaughavat*) and terminates its *ālaya*-existence at Arhatship (*arhattve tad-vyāvṛttiḥ*).',
      teachingTakeaway:
        'Two decisive *Triṃśikā* v. 4 killers against the *Ātman* charge: **torrential momentariness** + **cessation at Arhatship**.',
      distractorAnalysis: {
        0: {
          trapName: 'Eternalist Trap',
          whyTempting: 'Tathāgatagarbha texts sometimes sound permanent.',
          refutation: '*Triṃśikā* v. 4 calls *ālaya* *anivṛtāvyākṛta* and *vipāka*, never *anāsrava* or *nitya*.',
        },
        1: {
          trapName: 'Asaṃskṛta Mix-up',
          whyTempting: 'Both mention *vipāka*.',
          refutation: '*Vipāka* is conditioned fruition, the exact opposite of eternal unconditioned *ākāśa*.',
        },
        3: {
          trapName: 'Realm Restriction Error',
          whyTempting: 'Pure distractor.',
          refutation: '*Ālaya* operates across all sentient realms.',
        },
      },
    },
    {
      id: 'yc-q035',
      number: 35,
      tier: 'Intermediate',
      subfield: 'eight-consciousnesses',
      topic: 'Six Root Afflictions (Mūla-kleśa) in Triṃśikā v. 11–12',
      sourceAnchor: 'Vasubandhu, Triṃśikā vv. 11–12; Abhidharmasamuccaya',
      stem: 'Which exact set of six constitutes Vasubandhu’s **root afflictions** (*mūla-kleśa*) in *Triṃśikā* vv. 11–12 (accompanying *manovijñāna* and partially *kliṣṭamanas*)?',
      options: [
        'Greed (*rāga*), anger/aversion (*pratigha*), delusion (*moha*), conceit (*māna*), afflicted views (*dṛṣṭi*), and doubt (*vicikitsā*)',
        'Faith, vigor, shame, decorum, non-greed, and non-hatred',
        'Contact, attention, feeling, perception, volition, and mindfulness',
        'Form, feeling, perception, formations, consciousness, and *nirvāṇa*',
      ],
      correctIndex: 0,
      correctExplanation:
        'Verse 11–12 (*kleśā rāgapratigha-mūḍhayaḥ / mānadṛgvicikitsāś ca*) enumerates the six *mūla-kleśas*: (1) *rāga*, (2) *pratigha*, (3) *moha/mūḍhi*, (4) *māna*, (5) *dṛṣṭi* (further subdivided into 5 false views), and (6) *vicikitsā* (soteriological doubt)—forming the root of all 20 secondary *upakleśas*.',
      teachingTakeaway:
        'Notice that four of the six root afflictions (*moha, māna, dṛṣṭi*, plus *rāga/sneha* toward self) take the specialized ego-form running nonstop inside the 7th consciousness (*kliṣṭamanas*)!',
      distractorAnalysis: {
        1: {
          trapName: 'Kuśala-Caitta Swap',
          whyTempting: 'First six of the 11 wholesome factors.',
          refutation: 'Wholesome qualities are the exact antidotes to *mūla-kleśas*.',
        },
        2: {
          trapName: 'Sarvatraga/Viniyata Mix-up',
          whyTempting: 'Six valid *caittas*.',
          refutation: 'Those are universal/particular neutral factors, not root afflictions.',
        },
        3: {
          trapName: 'Skandha + Nirvāṇa Mashup',
          whyTempting: 'Pure distractor.',
          refutation: 'Not mental *kleśas*.',
        },
      },
    },
    {
      id: 'yc-q036',
      number: 36,
      tier: 'Advanced',
      subfield: 'eight-consciousnesses',
      topic: 'How Bījas Maintain Homogeneous Series Without Eternal Identity',
      sourceAnchor: 'Mahāyānasaṃgraha 1.23; Cheng Weishi Lun Ch. 2',
      stem: 'In *Cheng Weishi Lun* Ch. 2’s defense of the Six Characteristics of *Bīja*, why must a seed be **kṣaṇika** (strictly momentary, arising and perishing every instant) rather than sitting unchanged in *ālayavijñāna* until it sprouts?',
      options: [
        'Because an *unchanging* eternal entity (*nitya*) can never be modified by new *vāsanās* nor enter into causal productivity (*arthakriyā*) at one specific time rather than always or never—whereas a momentary *bīja*-series continually updates until auxiliary conditions trigger simultaneous manifestation',
        'Because seeds only exist for one lifetime and vanish at death',
        'Because *ālayavijñāna* itself is unconditioned *tathatā*',
        'Because *bījas* are physical flames inside the stomach',
      ],
      correctIndex: 0,
      correctExplanation:
        'Following Buddhist *kṣaṇabhaṅga* (and Dharmakīrti’s later *arthakriyā* proof), whatever is *nitya* (unchanging) cannot accept fresh perfumings (*vāsanā*) or ripen selectively at *t₂* instead of *t₁*. Only a *kṣaṇika* seed—replacing itself instant-by-instant like a growing sprout-series inside *ālaya*—can accumulate new *vāsanā* strength and burst into manifest fruit (*samudācāra*) once conditions assemble.',
      teachingTakeaway:
        'Remember why *nitya* things are causally impotent in Buddhism: **if a seed never changed from instant to instant, it could never ripen!**',
      distractorAnalysis: {
        1: {
          trapName: 'Single-Life Truncation',
          whyTempting: 'Misreads "momentary."',
          refutation: 'A momentary *series* (*santānānuvṛtti*, criterion #3) spans countless lifetimes across rebirths!',
        },
        2: {
          trapName: 'Tathatā Conflation',
          whyTempting: 'Pure distractor.',
          refutation: 'Unconditioned *tathatā* cannot hold *kṣaṇika* karmic seeds.',
        },
        3: {
          trapName: 'Somatic Literalism',
          whyTempting: 'Pure distractor.',
          refutation: 'Seeds are functional potencies in *ālayavijñāna*.',
        },
      },
    },
    {
      id: 'yc-q037',
      number: 37,
      tier: 'Intermediate',
      subfield: 'trisvabhava-three-natures',
      topic: 'Trisvabhāvanirdeśa on the Wood (*Kāṣṭha*) Beneath the Elephant',
      sourceAnchor: 'Trisvabhāvanirdeśa vv. 31–34',
      stem: 'In the concluding verses of *Trisvabhāvanirdeśa*’s magical-elephant simile (*vv. 31–34*), what does the **wooden block** (*kāṣṭha*)—upon which the magician cast the spell—signify once the illusion of the elephant dissolves?',
      options: [
        'External physical timber atoms',
        'The non-dual ground / *tathatā* (*mūla-vijñāna* seen free of *dvaya*), whereas *paratantra* was the conjured elephant-shape, *parikalpita* the real elephant, and *pariniṣpanna* the absence of the elephant',
        'The 7th consciousness *kliṣṭamanas*',
        'Unwholesome *karma-vāsanā*',
      ],
      correctIndex: 1,
      correctExplanation:
        'TSN vv. 27–31 works with extraordinary precision: *mūla-vijñāna* / *tathatā* corresponds to the *wood* (*kāṣṭha*); the magical spell-image (*ākṛti*) is *paratantra*; the imagined real elephant is *parikalpita*; and the elephant’s non-existence in the image is *pariniṣpanna*. Realizing the elephant isn’t there removes the spell-delusion and reveals the bare ground directly.',
      teachingTakeaway:
        'Notice all four elements in TSN vv. 27–31: **Wood** (*ground/tathatā*), **Mantra** (*causes/conditions*), **Illusion-shape** (*paratantra*), **Real Elephant** (*parikalpita*) & **Its Absence** (*pariniṣpanna*).',
      distractorAnalysis: {
        0: {
          trapName: 'Externalist Literalism',
          whyTempting: 'Wood is a physical object in everyday life.',
          refutation: 'Within an explicitly Yogācāra *cittamātra* treatise (TSN v. 36 calls all reality *citta-mātra*!), the wood symbolizes the non-dual *tathatā* / root-basis revealed beyond dualistic illusion, never external timber atoms.',
        },
        2: {
          trapName: '7th-Consciousness Mix-up',
          whyTempting: 'Pure distractor.',
          refutation: 'Nothing links the wood to *kliṣṭamanas*.',
        },
        3: {
          trapName: 'Mantra vs. Wood Swap',
          whyTempting: 'Mantra triggers the trick.',
          refutation: 'The *mantra* corresponds to karmic/conceptual *vāsanā* conditions, not the wood.',
        },
      },
    },
    {
      id: 'yc-q038',
      number: 38,
      tier: 'Advanced',
      subfield: 'trisvabhava-three-natures',
      topic: 'How Three Natures Map Onto One Single Experience (Mirage Example)',
      sourceAnchor: 'Saṃdhinirmocana Ch. 6; Madhyāntavibhāga 3.3–5',
      stem: 'Applying Yogācāra’s *Trisvabhāva* protocol to a **mirage** seen on a hot desert road, which diagnostic assignment is completely accurate?',
      options: [
        'Real cool drinking water = *paratantra*; Shimmering light-refraction appearance = *parikalpita*; Wetness = *pariniṣpanna*',
        'Real cool drinking water = *pariniṣpanna*; Mirage shimmer = *parikalpita*; Desert sand = *ālayavijñāna*',
        'Real cool drinking water believed to quench thirst = *parikalpita*; The shimmering optical appearance arising from heat and visual conditions = *paratantra*; The constant absence of actual water inside that shimmering appearance = *pariniṣpanna*',
        'All aspects of the mirage are external physical *paramāṇus*',
      ],
      correctIndex: 2,
      correctExplanation:
        'Running the *Trisvabhāva* protocol on a mirage: (1) *Parikalpita* = the imagined "real water" that isn’t there; (2) *Paratantra* = the dependent optical shimmer actually arising from perceptual conditions; (3) *Pariniṣpanna* = the invariant *water-lessness* of that shimmer—neither identical to the shimmer nor existing in a separate desert.',
      teachingTakeaway:
        'You can test mastery of *Trisvabhāva* on **any** perceptual illusion (rope-snake, mirage, rainbow, dream, movie screen) in ten seconds flat!',
      distractorAnalysis: {
        0: {
          trapName: 'Scrambled Mirage',
          whyTempting: 'Uses the right elements in the wrong slots.',
          refutation: '"Real cool drinking water" is the non-existent projection (*parikalpita*), never *paratantra*.',
        },
        1: {
          trapName: 'Inverted Ultimate',
          whyTempting: 'Pure distractor.',
          refutation: 'Mistaken water cannot be *pariniṣpanna*.',
        },
        3: {
          trapName: 'Realist Rejection',
          whyTempting: 'Pure distractor.',
          refutation: 'Contradicts *vijñaptimātra*.',
        },
      },
    },
    {
      id: 'yc-q039',
      number: 39,
      tier: 'Expert',
      subfield: 'trisvabhava-three-natures',
      topic: 'Triṃśikā v. 25–26: Why Vijñaptimātra Is Also Paramārtha',
      sourceAnchor: 'Vasubandhu, Triṃśikā vv. 25–26',
      stem: 'In *Triṃśikā* v. 25 (*dharmāṇāṃ paramārthaś ca sa yatas tathatāpi saḥ / sarvakālaṃ tathābhāvāt saiva vijñaptimātratā*), why does Vasubandhu equate *pariniṣpanna* / *tathatā* with **vijñaptimātratā itself** right before warning against grasping "mind-only" in v. 27?',
      options: [
        'Because *pariniṣpanna* is literally the *consummate truth of vijñaptimātratā*—the non-dual pure reality revealed once subject-object *grāhya–grāhaka* illusions are gone—whereas what v. 27 rejects is *conceptually objectifying* "this is mind-only" as an *upalambha*',
        'Because Vasubandhu contradicted himself within two verses',
        'Because *tathatā* means external physical atoms',
        'Because *vijñaptimātratā* exists only in *parikalpita*',
      ],
      correctIndex: 0,
      correctExplanation:
        'Notice the seamless precision across vv. 25–29: in v. 25, *saiva vijñaptimātratā* names the **ultimate non-dual reality** (*tathatā / pariniṣpanna*, *dharma-nairātmya* free of external objects and grasping subjects). In v. 27, Vasubandhu critiques a *conceptual beginner* who turns the *slogan* "all this is *vijñaptimātra*" into a dualistic object (*ālambana*)—before v. 28 returns to true *vijñaptimātratā* beyond all apprehension (*anupalambha*)!',
      teachingTakeaway:
        'Distinguish **provisional conceptual *vijñaptimātra*** (v. 27, a stepping-stone still tainted by subject-object grasp) from **realized *vijñaptimātratā*** (vv. 25 & 28, identical to *tathatā* and *anupalambha*).',
      distractorAnalysis: {
        1: {
          trapName: 'Self-Contradiction Misreading',
          whyTempting: 'Seeing *vijñaptimātratā* affirmed in v. 25 and critiqued in v. 27 looks paradoxical.',
          refutation: 'Verse 27 specifically targets *upalambhataḥ* ("treating it as an apprehended object"), not ultimate *vijñaptimātratā* (*v. 25, 28*).',
        },
        2: {
          trapName: 'Materialist Absurdity',
          whyTempting: 'Pure distractor.',
          refutation: '*Tathatā* never means external atoms.',
        },
        3: {
          trapName: 'Parikalpita Confusion',
          whyTempting: 'Pure distractor.',
          refutation: 'Verse 25 explicitly identifies *pariniṣpanna* with *vijñaptimātratā*.',
        },
      },
    },
    {
      id: 'yc-q040',
      number: 40,
      tier: 'Intermediate',
      subfield: 'asraya-paravrtti-wisdoms',
      topic: 'How Dharmadhātu-svabhāva / Svābhāvikakāya Relates to Four Wisdoms',
      sourceAnchor: 'Cheng Weishi Lun Ch. 10; Mahāyānasaṃgraha Ch. 10',
      stem: 'In *Cheng Weishi Lun* Ch. 10, why is *Svābhāvikakāya* (the Essence-Body / *Tathatā* aspect of *Dharmakāya*) distinguished analytically from the Four Wisdoms (*Four Jñānas*) even though they are inseparable in Buddhahood?',
      options: [
        'Because *Svābhāvikakāya* is unconditioned (*asaṃskṛta*) *tathatā*—the invariant non-dual *dharmatā* realized at *āśraya-parāvṛtti*—whereas the Four Wisdoms are conditioned (*saṃskṛta*) *anāsrava* cognitive capacities (*dharma*) that directly know *tathatā* and act tirelessly for beings',
        'Because *Svābhāvikakāya* is *kleśāvaraṇa* while the Four Wisdoms are *jñeyāvaraṇa*',
        'Because *Svābhāvikakāya* belongs to Śrāvakas while Four Wisdoms belong to *pretas*',
        'Because *Svābhāvikakāya* ceases at Buddhahood',
      ],
      correctIndex: 0,
      correctExplanation:
        'Following strict Abhidharma–Yogācāra categories, *Cheng Weishi Lun* Ch. 10 keeps *unconditioned truth* (*tathatā* = *Svābhāvikakāya*) distinct from *conditioned pure cognition* (*anāsrava-jñānas* = Four Wisdoms grounding *Svasaṃbhoga, Parasaṃbhoga, Nirmāṇa*)—while uniting both under the broad umbrella of the Buddha’s Great *Dharmakāya* (*Da Faben* / *Mahādharmakāya*).',
      teachingTakeaway:
        'In Faxiang Buddhology, **Tathatā (*asaṃskṛta*)** and **Four Wisdoms (*anāsrava-saṃskṛta*)** are two inseparable dimensions of *Buddhahood*—one invariant truth, one dynamic knowing.',
      distractorAnalysis: {
        1: {
          trapName: 'Obscuration Confusion',
          whyTempting: 'Pure distractor.',
          refutation: 'Both obscurations are completely eradicated at Buddhahood.',
        },
        2: {
          trapName: 'Realm Nonsense',
          whyTempting: 'Pure distractor.',
          refutation: 'Utterly nonsensical.',
        },
        3: {
          trapName: 'Extinction Error',
          whyTempting: 'Pure distractor.',
          refutation: '*Svābhāvikakāya* is literally eternal *tathatā* revealed at Buddhahood.',
        },
      },
    },
    {
      id: 'yc-q041',
      number: 41,
      tier: 'Advanced',
      subfield: 'asraya-paravrtti-wisdoms',
      topic: 'How Kṛtyānuṣṭhāna-jñāna Operates Without Deliberative Thought',
      sourceAnchor: 'Mahāyānasūtrālaṅkāra 9.74–75; Cheng Weishi Lun Ch. 10',
      stem: 'How do classical Yogācāra texts explain a Buddha’s ability to teach diverse beings through *Kṛtyānuṣṭhāna-jñāna* ("All-Accomplishing Wisdom") *without* conceptual deliberation (*vikalpa*) or egoistic calculation (*kliṣṭamanas*)?',
      options: [
        'Through **anābhoga** (effortless spontaneity) propelled by *pūrva-praṇidhāna* (past Bodhisattva vows) and the unobstructed clarity of the Four Wisdoms—compared to a wish-fulfilling jewel (*cintāmaṇi*) or celestial drum sounding according to listeners’ karmic readiness',
        'Because *Kṛtyānuṣṭhāna-jñāna* temporarily reactivates *kleśāvaraṇa* in order to talk',
        'Because Buddhas secretly read memorized *Abhidharmakośa* scripts',
        'Because *Kṛtyānuṣṭhāna-jñāna* only performs miracles silently without speaking',
      ],
      correctIndex: 0,
      correctExplanation:
        'Across *MSA* Ch. 9, *Mahāyānasaṃgraha* Ch. 10, and *Cheng Weishi Lun* Ch. 10, Buddha-activity is **anābhoga** ("effortless / without conceptual striving"): like a *cintāmaṇi* jewel, moon-reflection in clear water, or celestial drum, purified past Bodhisattva vows (*pūrva-praṇidhāna*) + sentient beings’ mature *śruta-vāsanās* spontaneously elicit *Nirmāṇakāya* teachings through *Kṛtyānuṣṭhāna* without conceptual effort.',
      teachingTakeaway:
        'Spontaneous (*anābhoga*) responsiveness without *vikalpa* ego-striving is Yogācāra’s solution to "How can a non-dual Buddha still act compassionately?"',
      distractorAnalysis: {
        1: {
          trapName: 'Affliction-Relapse Error',
          whyTempting: 'Pure distractor.',
          refutation: 'Buddhahood never reactivates eradicated *kleśāvaraṇa*.',
        },
        2: {
          trapName: 'Trivialization',
          whyTempting: 'Pure distractor.',
          refutation: 'Completely misses *anābhoga* Buddha-activity.',
        },
        3: {
          trapName: 'Silent-Buddha Error',
          whyTempting: 'Early *acitta* confusion.',
          refutation: 'The Three Wheels (*kāya, vāc, manas*) explicitly include skillful vocal teaching (*vāg-prātihārya*).',
        },
      },
    },
    {
      id: 'yc-q042',
      number: 42,
      tier: 'Intermediate',
      subfield: 'sakara-vs-nirakara',
      topic: 'Contrast: Sautrāntika Sākāra vs. Yogācāra Sākāra vs. Vaibhāṣika Nirākāra',
      sourceAnchor: 'Buddhist Epistemology Doxography (AKBh; Cheng Weishi Lun; Grub mtha’)',
      stem: 'Which 3-way alignment correctly contrasts *Sautrāntika*, *Vaibhāṣika*, and *Dharmapāla/Jñānaśrīmitra Yogācāra* on *ākāra* (cognitive aspect/image)?',
      options: [
        'Vaibhāṣika = **externalist Nirākāra** (direct perception of outer *paramāṇus* without mental image); Sautrāntika = **externalist Sākāra** (outer *paramāṇus* cause an internal mental *ākāra*); Yogācāra *Satyākāra* = **idealist Sākāra** (no outer *paramāṇus*; *ākāra* is a real internal aspect of *paratantra* awareness)',
        'Vaibhāṣika = idealist Sākāra; Sautrāntika = idealist Nirākāra; Yogācāra = externalist Nirākāra',
        'All three schools reject *ākāra* equally',
        'All three schools affirm external *paramāṇus* equally',
      ],
      correctIndex: 0,
      correctExplanation:
        'Mapping the 2×2 philosophical grid prevents permanent confusion: (1) Externalist + *Nirākāra* = **Vaibhāṣika**; (2) Externalist + *Sākāra* = **Sautrāntika**; (3) Idealist + *Sākāra* = **Dharmapāla / Satyākāravāda Yogācāra**; (4) Idealist + *Nirākāra* = **Sthiramati / Ratnākaraśānti Alīkākāravāda Yogācāra**.',
      teachingTakeaway:
        'Memorize the 2×2 *Externalist/Idealist × Sākāra/Nirākāra* grid—it immediately clarifies four entire Buddhist schools at once!',
      distractorAnalysis: {
        1: {
          trapName: 'Total Grid Scramble',
          whyTempting: 'Uses genuine terms in reversed slots.',
          refutation: 'Vaibhāṣika and Sautrāntika are both *externalists*, never idealists.',
        },
        2: {
          trapName: 'False Uniformity',
          whyTempting: 'Pure distractor.',
          refutation: 'Sautrāntika and Dharmapāla both champion *ākāras*.',
        },
        3: {
          trapName: 'Externalist Collapse',
          whyTempting: 'Pure distractor.',
          refutation: 'Yogācāra explicitly refutes external *paramāṇus*.',
        },
      },
    },
    {
      id: 'yc-q043',
      number: 43,
      tier: 'Advanced',
      subfield: 'sakara-vs-nirakara',
      topic: 'How Paramārtha’s Translations Shaped Tiantai, Huayan & Chan',
      sourceAnchor: 'Paramārtha (Zhendi, T1584, T1587, T1593, T1617); Tang Chinese Buddhism',
      stem: 'Why did **Paramārtha’s** 6th-century Yogācāra translations (Shelun tradition) exercise far greater long-term influence over Tiantai, Huayan, and Chan than Xuanzang’s 7th-century Faxiang orthodoxy?',
      options: [
        'Because Paramārtha’s synthesis of *ālayavijñāna* with *amalavijñāna* (9th pure consciousness), *tathāgatagarbha*, and universal Buddhahood (*Ekayāna*) harmonized seamlessly with Chinese Mahāyāna universalism—whereas Xuanzang’s strict *pañca-gotra* (excluding *icchantikas*) and unperfumable *tathatā* clashed with East Asian *Ekayāna* sensibilities',
        'Because Xuanzang’s translations were burned by Emperor Taizong',
        'Because Paramārtha taught in Japanese directly at Nara',
        'Because Paramārtha rejected *ālayavijñāna* and taught only Theravāda Abhidhamma',
      ],
      correctIndex: 0,
      correctExplanation:
        'Paramārtha’s corpus (*Mahāyānasaṃgraha*, *Jueding zang lun*, *Ratnagotravibhāga* links, and tradition around *Awakening of Faith*) bridged Indian Yogācāra with *Tathāgatagarbha* and *Ekayāna*, providing the exact conceptual vocabulary (*zhenwang hehe*, *amalavijñāna*, *benjue*) that Zhiyi (Tiantai), Fazang (Huayan), and Huineng/Zongmi (Chan) built upon—whereas Xuanzang’s Faxiang remained an austere scholastic specialist school after Kuiji.',
      teachingTakeaway:
        'Think of **Paramārtha** as the root of *Sinified Mahāyāna* (*Tathāgatagarbha–Yogācāra*), and **Xuanzang** as the high-water mark of *Indian Nālandā scholastic fidelity* in China.',
      distractorAnalysis: {
        1: {
          trapName: 'Historical Myth',
          whyTempting: 'Pure distractor.',
          refutation: 'Emperor Taizong and Gaozong lavished imperial patronage on Xuanzang’s translation academy!',
        },
        2: {
          trapName: 'Geographical/Temporal Error',
          whyTempting: 'Pure distractor.',
          refutation: 'Paramārtha worked in 6th-century South China (Guangzhou/Jiankang), never Japan.',
        },
        3: {
          trapName: 'School Mix-up',
          whyTempting: 'Pure distractor.',
          refutation: 'Paramārtha literally introduced *Mahāyānasaṃgraha* and *ālayavijñāna* systematically to South China.',
        },
      },
    },
    {
      id: 'yc-q044',
      number: 44,
      tier: 'Expert',
      subfield: 'sakara-vs-nirakara',
      topic: 'How Dharmapāla’s "Seed + Organ + Manifestation" Refutes Sthiramati’s Non-Duality Critique',
      sourceAnchor: 'Cheng Weishi Lun Ch. 2 & 8',
      stem: 'How does Dharmapāla (*Cheng Weishi Lun* Ch. 2 & 8) answer Sthiramati’s charge that allowing *nimitta* and *darśana* inside *paratantra* reifies subject-object duality?',
      options: [
        'Dharmapāla replies that *nimitta* and *darśana* within *paratantra* are merely **dependent functional polarity** (*neng-yuan* / *suo-yuan* arising together from *svasaṃvitti*), NOT *parikalpita* reification—what *parikalpita* falsely imagines is that *nimitta* is an independent external *artha* or *darśana* is an autonomous *Ātman*, and only that false overlay ceases at awakening while purified *nimitta/darśana* remain in *pṛṣṭhalabdha-jñāna*',
        'Dharmapāla concedes *nimitta* and *darśana* are eternal *Ātman* and *Prakṛti*',
        'Dharmapāla argues *paratantra* does not exist at all',
        'Dharmapāla abolishes *svasaṃvitti* completely',
      ],
      correctIndex: 0,
      correctExplanation:
        'This is Dharmapāla’s surgical distinction in *Cheng Weishi Lun* Ch. 2: **experiential intentionality** (*darśana* cognizing *nimitta* inside *svasaṃvitti*) is *paratantra* (not an error in itself, which is why Buddhas still know objects in *pṛṣṭhalabdha-jñāna*!); **ontological reification** (*parikalpita* clinging to *nimitta* as mind-independent object and *darśana* as eternal ego) is the sole delusion that *nirvikalpa-jñāna* eradicates.',
      teachingTakeaway:
        'Dharmapāla distinguishes **functional cognitive polarity** (*paratantra* — kept in purified form) from **substantialist duality-clinging** (*parikalpita* — eradicated).',
      distractorAnalysis: {
        1: {
          trapName: 'Sāṃkhya Distortion',
          whyTempting: 'Pure distractor.',
          refutation: 'Dharmapāla completely refutes *Ātman* and *Prakṛti*.',
        },
        2: {
          trapName: 'Madhyamaka Attribution Error',
          whyTempting: 'Pure distractor.',
          refutation: 'Dharmapāla fiercely defends *paratantra* conditional existence.',
        },
        3: {
          trapName: 'Self-Contradiction',
          whyTempting: 'Pure distractor.',
          refutation: 'Dharmapāla’s 3rd and 4th parts *are* *svasaṃvitti* and *svasaṃvitti-saṃvitti*!',
        },
      },
    },
    {
      id: 'yc-q045',
      number: 45,
      tier: 'Intermediate',
      subfield: 'samdhinirmocana-three-turnings',
      topic: 'How Saṃdhinirmocana Resolves "All Dharmas Are Empty"',
      sourceAnchor: 'Saṃdhinirmocana Sūtra Ch. 7',
      stem: 'In *Saṃdhinirmocana* Ch. 7, why does the Buddha state that someone who reads *Prajñāpāramitā*’s "all dharmas lack own-being" *without* understanding the Three Non-Natures falls into one of two fatal errors?',
      options: [
        'Either rejecting Mahāyāna sūtras altogether out of fear (because it seems to destroy karma/dharmas), or accepting *niḥsvabhāvatā* crudely as total non-existence (*apavāda* nihilism)',
        'Either becoming an Arhat too quickly or forgetting Sanskrit grammar',
        'Either inventing the *Vedas* or building stupas',
        'Either joining the Mahāsāṃghikas or worshipping Indra',
      ],
      correctIndex: 0,
      correctExplanation:
        'Ch. 7 describes both reactions of unprepared listeners (*śrāvakas* or crude Mahāyānists): those attached to dharma-existence slander *Prajñāpāramitā* as Māra’s fabrication, while literalists misread *sarvadharma-niḥsvabhāvatā* as flat denial of *paratantra* and *pariniṣpanna* (*nihilism*). Only the Third Turning’s *Trividha-niḥsvabhāvatā* rescues both groups!',
      teachingTakeaway:
        'Ch. 7 shows *Saṃdhinirmocana* fighting a two-front apologetic war: defending *Mahāyāna* against Śrāvaka literalists, and defending *causality* against nihilist *śūnyatā* readers.',
      distractorAnalysis: {
        1: {
          trapName: 'Trivialization',
          whyTempting: 'Pure distractor.',
          refutation: 'Completely misses the existential and soteriological warning of Ch. 7.',
        },
        2: {
          trapName: 'Irrelevant Distractor',
          whyTempting: 'Pure distractor.',
          refutation: 'Not mentioned in Ch. 7.',
        },
        3: {
          trapName: 'Historical Mashup',
          whyTempting: 'Pure distractor.',
          refutation: 'Unrelated to *Saṃdhinirmocana* Ch. 7.',
        },
      },
    },
    {
      id: 'yc-q046',
      number: 46,
      tier: 'Advanced',
      subfield: 'eight-consciousnesses',
      topic: 'Why Kliṣṭamanas Only Operates Within the Same Realm of Rebirth?',
      sourceAnchor: 'Cheng Weishi Lun Ch. 4–5',
      stem: 'In *Cheng Weishi Lun* Ch. 4–5’s technical psychology, why is *kliṣṭamanas* always bound to the **same realm/stage** (*bhūmi*) as the currently active *ālayavijñāna* rather than jumping across realms like *manovijñāna*?',
      options: [
        'Because *kliṣṭamanas* leans directly on *ālayavijñāna* as its root support and takes *ālaya*’s *darśana-bhāga* as its sole object (*tad-āśritya tad-ālambam*)—whereas *manovijñāna* (6th) can freely think about past heavens, future hells, or *nirvāṇa*',
        'Because *kliṣṭamanas* is a physical organ locked inside the ribcage',
        'Because *ālayavijñāna* never exists in the *rūpadhātu* or *ārūpyadhātu*',
        'Because *kliṣṭamanas* only works when looking at physical colors',
      ],
      correctIndex: 0,
      correctExplanation:
        'In *Cheng Weishi Lun* Ch. 4, Xuanzang explains that while your 6th *manovijñāna* can imagine higher *dhyāna* heavens or recall past lives (*bhūmi*-crossing), your 7th *kliṣṭamanas* is strictly tethered (*xi-shu* 繫屬) to the *current* *ālayavijñāna* (*vipāka* of your present *bhūmi*), clinging to *that* exact *ālaya* as "Me" until reborn in a new realm or transformed on the path.',
      teachingTakeaway:
        '6th *manovijñāna* roams imaginatively across all realms and times; 7th *kliṣṭamanas* stays glued (*tad-ālambam*) right onto your present *ālayavijñāna*!',
      distractorAnalysis: {
        1: {
          trapName: 'Anatomical Materialism',
          whyTempting: 'Pure distractor.',
          refutation: '*Kliṣṭamanas* is purely mental.',
        },
        2: {
          trapName: 'Realm Exclusion Error',
          whyTempting: 'Pure distractor.',
          refutation: '*Ālaya* operates across *kāma, rūpa,* and *ārūpya* realms.',
        },
        3: {
          trapName: 'Sensory Mix-up',
          whyTempting: 'Pure distractor.',
          refutation: '*Kliṣṭamanas* takes *ālaya* as its object, never physical colors.',
        },
      },
    },
    {
      id: 'yc-q047',
      number: 47,
      tier: 'Expert',
      subfield: 'vasubandhu-vijnaptimatra',
      topic: 'How Viṃśatikā v. 18–20 Handles Telepathy & Shared Karma Without Matter',
      sourceAnchor: 'Vasubandhu, Viṃśatikā vv. 18–20',
      stem: 'In *Viṃśatikā* vv. 18–20, how does Vasubandhu defend *karmic* culpability for killing a sheep or enemy if there is no mind-independent physical sword or external body?',
      options: [
        'He explains that intense murderous intention (*cetanā* / *vijñapti-viśeṣa*) in the killer’s mind-stream acts as a governing condition (*adhipati-pratyaya*) causing the premature interruption of the victim’s *jīvitendriya* / *ālaya*-stream (*marana*), citing scriptural rishis destroying whole forests by mental anger alone—so lethal harm and moral demerit remain fully real',
        'He admits killing is impossible without external physical swords',
        'He argues killing is morally neutral because sheep are mere *parikalpita* hallucinations',
        'He claims only *ālayavijñāna* commits murder while *manovijñāna* is innocent',
      ],
      correctIndex: 0,
      correctExplanation:
        'Responding to the realist’s sharpest ethical objection ("If there are no bodies or swords, how can anyone kill sheep or commit *pārājika* murder?"), *Viṃśatikā* vv. 18–19 invoke *parasparādhipatitva* (reciprocal mental *adhipati-pratyaya*): one stream’s intense harmful representation directly disrupts the victim’s *jīvitendriya* (*santāna-viccheda* = death), exactly as Vedic/Buddhist accounts describe mental curses destroying King Daṇḍaka’s realm (*Daṇḍakāraṇya*).',
      teachingTakeaway:
        'Yogācāra preserves **full Buddhist ethics** without external atoms: harming another’s stream via *adhipati-pratyaya* carries identical *pārājika* karmic weight.',
      distractorAnalysis: {
        1: {
          trapName: 'Realist Concession',
          whyTempting: 'Pure distractor.',
          refutation: 'Vasubandhu explicitly proves mental *adhipati* causes death *without* external swords.',
        },
        2: {
          trapName: 'Ethical Nihilism Trap',
          whyTempting: 'Common beginner worry about idealism.',
          refutation: 'Other sentient *santānas* are real plural streams (*paratantra*), never *parikalpita* figments!',
        },
        3: {
          trapName: 'Moral Responsibility Inversion',
          whyTempting: 'Pure distractor.',
          refutation: 'Morally potent *cetanā* occurs specifically in the 6th *manovijñāna*, not neutral *ālaya*.',
        },
      },
    },
    {
      id: 'yc-q048',
      number: 48,
      tier: 'Intermediate',
      subfield: 'maitreya-asanga-corpus',
      topic: 'Three Trainings (Śīla, Samādhi, Prajñā) in Mahāyānasaṃgraha Chs. 6–8',
      sourceAnchor: 'Asaṅga, Mahāyānasaṃgraha Chs. 6–8',
      stem: 'In *Mahāyānasaṃgraha* Chs. 6–8, how does Asaṅga differentiate the Mahāyāna **Three Higher Trainings** (*adhiśīla, adhicitta, adhiprajñā*) from Śrāvakayāna practice?',
      options: [
        'By showing Mahāyāna *adhiśīla* includes *bodhisattva* vows benefitting all beings (fourfold superiority); *adhicitta* encompasses Mahāyāna *samādhis* like *Śūraṃgama*; and *adhiprajñā* culminates in *nirvikalpa-jñāna* realizing *trisvabhāva* and *dharma-nairātmya*',
        'By claiming Mahāyāna abandons *śīla* and *samādhi* entirely',
        'By substituting Vaiśeṣika logic for *samādhi*',
        'By restricting *adhiprajñā* to memorizing *Abhidharmakośa* verses',
      ],
      correctIndex: 0,
      correctExplanation:
        'Asaṅga’s *Mahāyānasaṃgraha* Chs. 6–8 reframes the ancient *tri-śikṣā* (*śīla, samādhi, prajñā*) for the Mahāyāna: ethical discipline expands into positive *sattvārtha-kriyā-śīla* (benefiting beings); concentration expands into non-abiding Mahāyāna *samādhis*; and wisdom culminates in *nirvikalpa-jñāna* (*Ch. 8*) directly realizing *tathatā* without *grāhya–grāhaka*.',
      teachingTakeaway:
        'Chapters 6–8 of *Mahāyānasaṃgraha* show how Yogācāra pours new *Trisvabhāva* & *nirvikalpa* wine into the classical *tri-śikṣā* wineskin.',
      distractorAnalysis: {
        1: {
          trapName: 'Antinomian Error',
          whyTempting: 'Pure distractor.',
          refutation: 'MSg Ch. 6 rigorously details *bodhisattva-śīla*.',
        },
        2: {
          trapName: 'Heterodox Mashup',
          whyTempting: 'Pure distractor.',
          refutation: 'MSg Ch. 7 deals exclusively with Mahāyāna meditative *samādhis*.',
        },
        3: {
          trapName: 'Scholastic Reduction',
          whyTempting: 'Pure distractor.',
          refutation: 'MSg Ch. 8 defines *adhiprajñā* specifically as *nirvikalpa-jñāna*.',
        },
      },
    },
    {
      id: 'yc-q049',
      number: 49,
      tier: 'Advanced',
      subfield: 'asraya-paravrtti-wisdoms',
      topic: 'How Dharmakāya Manifests Pure Lands (Buddhabhūmisūtra & CWSL Ch. 10)',
      sourceAnchor: 'Buddhabhūmyupadeśa; Cheng Weishi Lun Ch. 10',
      stem: 'In Yogācāra Buddhology (*Cheng Weishi Lun* Ch. 10), how can a Buddha who has abandoned *saṃsāric* *ālayavijñāna* manifest luminous Pure Lands (*buddhakṣetra*) for Bodhisattvas and ordinary beings?',
      options: [
        'Through purified *anāsrava* *Ādarśa-jñāna* (transforming *ālaya*’s *sthāna/bhājana-loka* function into *Svasaṃbhoga* Pure Land) together with *Samatā*/*Pratyavekṣaṇa* (*Parasaṃbhoga* Pure Land for *bhūmi* Bodhisattvas) and *Kṛtyānuṣṭhāna* (*Nirmāṇakāya* pure/impure lands tailored to trainees’ karmic *vāsanās*)',
        'By importing physical gold atoms from external Hindu heavens',
        'Because *kliṣṭamanas* builds Pure Lands out of ego-pride',
        'Pure Lands do not exist in any sense in *Cheng Weishi Lun*',
      ],
      correctIndex: 0,
      correctExplanation:
        'Just as ordinary *ālayavijñāna* projects the shared *bhājana-loka* (*Triṃśikā* v. 3), transformed *Ādarśa-jñāna* (and *Samatā/Pratyavekṣaṇa/Kṛtyānuṣṭhāna*) effortlessly projects pure *kṣetra* appearances (*Svasaṃbhoga*, *Parasaṃbhoga*, and *Nirmāṇakāya* lands) calibrated via *adhipati-pratyaya* to trainees’ ripe wholesome roots!',
      teachingTakeaway:
        'Pure Lands in Yogācāra aren’t distant physical real estate—they are the **transformed *bhājana-loka* projection of *Ādarśa-jñāna* and the Four Wisdoms**!',
      distractorAnalysis: {
        1: {
          trapName: 'Externalist Materialism',
          whyTempting: 'Sūtras describe Pure Lands with gold and lapis.',
          refutation: 'Within *vijñaptimātra*, those luminous jewels are *anāsrava* wisdom-projections (*nimitta-bhāga*), never mind-independent *paramāṇus*.',
        },
        2: {
          trapName: 'Ego-Attribution Error',
          whyTempting: 'Pure distractor.',
          refutation: '*Kliṣṭamanas* is transformed into *Samatā-jñāna* at Buddhahood.',
        },
        3: {
          trapName: 'False Omission',
          whyTempting: 'Pure distractor.',
          refutation: '*Cheng Weishi Lun* Ch. 10 devotes an entire famous section to *Fotu* (Pure Lands / Buddha-fields)!',
        },
      },
    },
    {
      id: 'yc-q050',
      number: 50,
      tier: 'Expert',
      subfield: 'sakara-vs-nirakara',
      topic: 'How Dharmakīrti’s Sahopalambha-niyama Links Pramāṇa to Satyākāravāda',
      sourceAnchor: 'Dharmakīrti, Pramāṇaviniścaya 1.54ab; Jñānaśrīmitra, Sākārasiddhiśāstra',
      stem: 'How does Dharmakīrti’s celebrated *sahopalambha-niyama* ("invariably apprehended together") principle bridge Vasubandhu’s *vijñaptimātra* with later *Satyākāravāda* (*rnam bden pa*)?',
      options: [
        'Because blue and the awareness of blue are *invariably perceived simultaneously* (*sahopalambha-niyama*), they cannot be two ontologically distinct things (*nīla-tad-dhiyoḥ abhedaḥ*)—establishing that the vivid *ākāra* of blue is *non-different* from cognition itself (*Satyākāravāda*), whereas external realism collapses',
        'Because *sahopalambha-niyama* proves external physical atoms exist separately from consciousness',
        'Because *sahopalambha-niyama* refutes *svasaṃvedana* in favor of Prāsaṅgika',
        'Because *sahopalambha-niyama* was formulated by Xuanzang in Chang’an',
      ],
      correctIndex: 0,
      correctExplanation:
        'Dharmakīrti’s *sahopalambha-niyamād abhedo nīla-tad-dhiyoḥ* ("from the rule of invariably being apprehended together, blue and the awareness of blue are non-different") became the flagship proof of Yogācāra *Satyākāravāda* (celebrated by Śāntarakṣita and Jñānaśrīmitra): since you never apprehend an unexperienced external blue apart from blue-cognition, the phenomenal *ākāra* "blue" *is* cognition’s own non-dual manifestation!',
      teachingTakeaway:
        'One line of Dharmakīrti (*sahopalambha-niyama*) ties Vasubandhu (*Suite 11*), Dignāga–Dharmakīrti (*Suite 13*), and Śāntarakṣita (*Suite 12*) into a unified Indian epistemological tradition.',
      distractorAnalysis: {
        1: {
          trapName: 'Total Reversal',
          whyTempting: 'Pure distractor.',
          refutation: '*Abheda* ("non-difference") directly refutes mind-independent external blue.',
        },
        2: {
          trapName: 'School Inversion',
          whyTempting: 'Pure distractor.',
          refutation: '*Sahopalambha-niyama* presupposes *svasaṃvedana* (awareness knowing both itself and its *ākāra* simultaneously).',
        },
        3: {
          trapName: 'Author/Location Error',
          whyTempting: 'Pure distractor.',
          refutation: 'Authored by Dharmakīrti in 7th-century India (*Pramāṇaviniścaya* 1.54).',
        },
      },
    },
  ],
};

export default yogacaraCittamatraSuite;

