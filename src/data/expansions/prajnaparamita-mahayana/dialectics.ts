import type {
  ArgumentReconstruction,
  ConceptualChain,
  OperationalProtocol,
  TeachingScript,
} from '../../../types/philosophy.ts';

export const addedChains: ConceptualChain[] = [
  {
    id: 'chain-book-cult-to-vajrayana-mantra',
    title: 'From Book-Shrine Veneration to Performative Mantra Distillation',
    subfield: 'origins-historiography',
    arcSummary:
      'Traces how early Mahāyāna turned written manuscripts into sacred ritual objects (caityas), condensed vast sūtras into portable hearts (hṛdaya), and paved the way for dhāraṇī and mantra praxis.',
    synthesisTakeaway:
      'Literary expansion and ritual condensation evolved together: 25,000 lines generated immense authority, while the 260-character Heart Sūtra distilled that authority into a single chantable seal.',
    linkedConceptIds: ['cult-of-the-book', 'stupa-versus-pustaka', 'hrdaya-mantra-pedagogy'],
    steps: [
      {
        stepNumber: 1,
        label: 'Oral Preservation Under Threat',
        thinkerOrText: '1st c. BCE–1st c. CE Early Mahāyāna Scribes',
        claim: 'Without centralized institutional patronage across every monastery, new Bodhisattva teachings risked vanishing unless copied onto birch bark and palm leaves.',
        transitionWhy: 'Physical survival of manuscripts demanded urgent religious incentives for copying, protecting, and enshrining texts.',
      },
      {
        stepNumber: 2,
        label: 'Consecration of the Manuscript Site (Pustaka-Pūjā)',
        thinkerOrText: 'Aṣṭasāhasrikā Ch. 3–5 & Vajracchedikā §12',
        claim: 'Any spot holding a Prajñāpāramitā book becomes a true caitya outranking gold relic-stūpas, because Dharmakāya/wisdom generates Buddhahood.',
        transitionWhy: 'Yet colossal recensions (8,000, 25,000, and 100,000 lines) were impossibly expensive to copy or memorize completely.',
      },
      {
        stepNumber: 3,
        label: 'Abridgment into Essential Summaries (Hṛdaya)',
        thinkerOrText: 'Prajñāpāramitāhṛdaya Sūtra',
        claim: 'Extracting the core form-emptiness passage from the 25,000-line corpus created a compact textual "heart" retaining the full soteriological potency of the vast sūtras.',
        transitionWhy: 'To seal the philosophical negation into non-discursive practice, the Heart Sūtra culminates in sonic utterance.',
      },
      {
        stepNumber: 4,
        label: 'Mantra Seal (Gate Gate Pāragate)',
        thinkerOrText: 'Heart Sūtra Mantra & Early Dhāraṇī Sūtras',
        claim: 'Prajñāpāramitā itself is proclaimed the supreme, unequaled mantra—bridging apophatic emptiness philosophy with embodied vocal performance.',
        transitionWhy: 'This ritual-philosophical fusion directly prefigured later Buddhist dhāraṇī and Vajrayāna traditions.',
      },
    ],
  },
  {
    id: 'chain-heart-sutra-deconstruction',
    title: 'The Heart Sūtra’s Systematic Deconstruction of Abhidharma Realism',
    subfield: 'prajnaparamita-core',
    arcSummary:
      'Maps the exact Abhidharmic progression negated by Avalokiteśvara in the Heart Sūtra so learners see its orderly scholastic architecture rather than random poetic negation.',
    synthesisTakeaway:
      'Every single negation in the Heart Sūtra targets a specific shelf in the classical Abhidharma warehouse—clearing away svabhāva from aggregates to attainment itself.',
    linkedConceptIds: ['form-emptiness-identity', 'anupalambha-non-apprehension', 'astasahasrika-dharma-emptiness'],
    steps: [
      {
        stepNumber: 1,
        label: 'Negation of the Five Skandhas',
        thinkerOrText: 'Avalokiteśvara (Heart Sūtra §§1–2)',
        claim: 'Form, feeling, perception, formations, and consciousness are all empty of own-being; emptiness is non-different from the aggregates themselves.',
        transitionWhy: 'Having cleared the personal psychophysical bundle, the critique moves to the sensory-perceptual taxonomy.',
      },
      {
        stepNumber: 2,
        label: 'Negation of the 12 Āyatanas & 18 Dhātus',
        thinkerOrText: 'Heart Sūtra ("no eye, ear, nose... no mind-consciousness element")',
        claim: 'Neither sense organs nor sense objects nor sense-consciousnesses exist as intrinsically real building blocks (dravyasat).',
        transitionWhy: 'Next, even the dynamic causal chain of bondage and liberation must be stripped of intrinsic status.',
      },
      {
        stepNumber: 3,
        label: 'Negation of the 12 Nidānas & Four Noble Truths',
        thinkerOrText: 'Heart Sūtra ("no ignorance... no suffering, origin, cessation, path")',
        claim: 'Dependent origination links and the Four Noble Truths have no independent essence apart from conceptual designation.',
        transitionWhy: 'What about the Vaibhāṣika’s ultimate spiritual achievement—the possession-dharma *prāpti*?',
      },
      {
        stepNumber: 4,
        label: 'Negation of Knowledge & Attainment (Aprāptitvāt)',
        thinkerOrText: 'Heart Sūtra ("no wisdom, and no attainment, because nothing is attained")',
        claim: 'Because there is no reified trophy to possess (aprāpti), the Bodhisattva dwells without mental obstruction (cittāvaraṇa) and attains unsurpassed awakening.',
        transitionWhy: 'Clearing away even the trophy of enlightenment liberates action from subtle spiritual ego.',
      },
    ],
  },
  {
    id: 'chain-ten-bhumis-progression',
    title: 'From Initial Bodhicitta to Dharmameghā (The Ten-Bhūmi Architecture)',
    subfield: 'bodhicitta-paramitas',
    arcSummary:
      'Traces the developmental trajectory across the Daśabhūmika Sūtra from preliminary vow through direct emptiness realization to effortless cosmic consecration.',
    synthesisTakeaway:
      'The Bodhisattva path unfolds through qualitative cognitive shifts: pre-emptiness aspiration (adhikāra) → direct insight (1st bhūmi) → effortless irreversibility (8th) → Buddha-consecration (10th).',
    linkedConceptIds: ['bodhicitta-dual-structure', 'ten-bhumis-ascent', 'dasabhumika-cittamatra-verse'],
    steps: [
      {
        stepNumber: 1,
        label: 'Pre-Bhūmi Preparation (Paths of Accumulation & Preparation)',
        thinkerOrText: 'Aṣṭasāhasrikā / Bodhisattva Preliminaries',
        claim: 'The aspirant generates relative bodhicitta, studies emptiness conceptually, and cultivates the first five pāramitās amidst ordinary effort.',
        transitionWhy: 'Conceptual study matures into direct, non-conceptual realization of dharma-emptiness.',
      },
      {
        stepNumber: 2,
        label: 'First Bhūmi: Pramuditā ("The Joyous")',
        thinkerOrText: 'Daśabhūmika Sūtra, Ch. 1',
        claim: 'Direct insight into emptiness (tathatā) dawns alongside immense joy and dāna-pāramitā perfection, making the Bodhisattva an Ārya (noble) child of the Buddhas.',
        transitionWhy: 'Ethical discipline, patience, vigor, and dhyāna must now be harmonized across bhūmis 2–5.',
      },
      {
        stepNumber: 3,
        label: 'Sixth Bhūmi: Abhimukhī ("Facing Reality")',
        thinkerOrText: 'Daśabhūmika Sūtra, Ch. 6',
        claim: 'Prajñāpāramitā matures as the Bodhisattva contemplates dependent origination ("triple world is cittamātra"), standing level with Śrāvaka cessation without entering it.',
        transitionWhy: 'One more stage of deliberate skillful effort (7th bhūmi, Dūraṃgamā) bridges effortful practice to natural spontaneity.',
      },
      {
        stepNumber: 4,
        label: 'Eighth Bhūmi: Acalā ("The Immovable")',
        thinkerOrText: 'Daśabhūmika Sūtra, Ch. 8',
        claim: 'Full forbearance of non-arising (anutpattika-dharma-kṣānti) renders activity effortless (anābhoga) and irreversible (avaivartika); Buddhas rouse the Bodhisattva to active cosmic manifestation.',
        transitionWhy: 'Mastery of powers and infinite teaching modalities (9th) culminates in consecration.',
      },
      {
        stepNumber: 5,
        label: 'Tenth Bhūmi: Dharmameghā ("Cloud of Dharma")',
        thinkerOrText: 'Daśabhūmika Sūtra, Ch. 10',
        claim: 'Raining Dharma-nectar like vast monsoon clouds across infinite worlds, the Bodhisattva receives light-ray abhiṣeka from all Buddhas, poised on the threshold of Buddhahood.',
        transitionWhy: 'Completes the ten-stage journey integrating transcendent wisdom with cosmic compassionate reach.',
      },
    ],
  },
  {
    id: 'chain-vimalakirti-binary-collapse',
    title: 'Vimalakīrti’s Systematic Collapse of Binary Polarities',
    subfield: 'vimalakirti-advaya',
    arcSummary:
      'Follows the escalating literary-philosophical method of the Vimalakīrtinirdeśa from external social binaries to ultimate linguistic non-duality.',
    synthesisTakeaway:
      'Every stage strips away a subtler dualism—urban vs. forest, pure vs. filthy, male vs. female, affliction vs. wisdom—until speech itself bows to silence.',
    linkedConceptIds: ['lay-bodhisattva-critique', 'buddhaksetra-purification-mind', 'goddess-sariputra-nonduality', 'vimalakirti-thunderous-silence'],
    steps: [
      {
        stepNumber: 1,
        label: 'Pure vs. Impure World (Ch. 1)',
        thinkerOrText: 'Śākyamuni & Śāriputra',
        claim: 'The Buddha touches the Sahā earth with his toe, transforming gravel and thorns into jeweled purity to expose impurity as a perceptual projection.',
        transitionWhy: 'Having collapsed environmental dualism, the text turns to social-institutional binaries.',
      },
      {
        stepNumber: 2,
        label: 'Householder vs. Monastic (Ch. 2–4)',
        thinkerOrText: 'Vimalakīrti rebuking the Ten Great Disciples',
        claim: 'True meditation, begging, and preaching consist in non-clinging across worldly activity rather than rigid physical separation.',
        transitionWhy: 'Even physical dimensions and bodily gender markers must next be dissolved.',
      },
      {
        stepNumber: 3,
        label: 'Big vs. Small & Male vs. Female (Ch. 6–7)',
        thinkerOrText: '84,000 Lion-Thrones & The Goddess',
        claim: 'Mount Sumeru fits inside a mustard seed (acintya-vimokṣa), and swapping Śāriputra’s body proves gender has no intrinsic svabhāva.',
        transitionWhy: 'Only one final dualism remains: conceptual expression of "non-duality" itself.',
      },
      {
        stepNumber: 4,
        label: 'Speech vs. Non-Dual Reality (Ch. 8/9)',
        thinkerOrText: '31 Bodhisattvas → Mañjuśrī → Vimalakīrti',
        claim: 'After 31 formulas name non-duality, Mañjuśrī notes speech remains dualistic, and Vimalakīrti’s thunderous silence enacts true advaya.',
        transitionWhy: 'Silence avoids turning non-duality into one more propositional dogma.',
      },
    ],
  },
  {
    id: 'chain-sudhana-spiral-pedagogy',
    title: 'Sudhana’s Spiral Journey in the Gaṇḍavyūha',
    subfield: 'avatamsaka-interpenetration',
    arcSummary:
      'Traces the philosophical pedagogy of the Gaṇḍavyūha Sūtra showing why Sudhana does not leave wisdom behind when touring the world, nor stay inside Maitreya’s tower.',
    synthesisTakeaway:
      'Awakening moves in a hermeneutical spiral: Wisdom sends you into the world’s diversity (53 teachers) → Vision integrates totality (Maitreya’s Tower) → Action returns you to serve (Samantabhadra).',
    linkedConceptIds: ['gandavyuha-sudhana-pilgrimage', 'maitreya-vairocana-kuta-tower', 'dharmadhatu-interpenetration'],
    steps: [
      {
        stepNumber: 1,
        label: 'Initial Awakening Under Mañjuśrī',
        thinkerOrText: 'Gaṇḍavyūha Opening (Jetavana → Dhanyākara)',
        claim: 'Sudhana arouses bodhicitta under Mañjuśrī, who directs him south into the ordinary world rather than keeping him cloistered.',
        transitionWhy: 'Dharmadhātu cannot be mastered through abstraction alone; it must be encountered across varied lived vocations.',
      },
      {
        stepNumber: 2,
        label: 'Fifty-Three Plural Gates of Liberation',
        thinkerOrText: '53 Kalyāṇamitras (monks, laywomen, artisans, gods)',
        claim: 'Each mentor shares one partial yet authentic Dharma-gate while modestly referring Sudhana to the next, shattering monopolistic spiritual authority.',
        transitionWhy: 'How do fifty-three distinct partial perspectives cohere into one totality?',
      },
      {
        stepNumber: 3,
        label: 'Inside Maitreya’s Vairocana Tower',
        thinkerOrText: 'Maitreya Bodhisattva',
        claim: 'Every ornament and nested tower reflects every other across infinite time, unifying all fifty-three teachings into non-obstructed interpenetration.',
        transitionWhy: 'Yet Maitreya snaps his fingers and closes the vision so Sudhana does not mistake cosmic spectacle for final practice.',
      },
      {
        stepNumber: 4,
        label: 'Return to Mañjuśrī & Samantabhadra’s Ten Vows',
        thinkerOrText: 'Samantabhadra (Bhadracarī)',
        claim: 'Sudhana rejoins Mañjuśrī and merges into Samantabhadra’s endless ocean of ten active ethical-devotional vows for all beings.',
        transitionWhy: 'Proves Dharmadhātu realization expresses itself precisely as tireless worldly service.',
      },
    ],
  },
  {
    id: 'chain-two-body-to-trikaya',
    title: 'Evolution from Two-Body Contrast to Mature Trikāya Buddhology',
    subfield: 'pure-land-trikaya',
    arcSummary:
      'Explains the internal doctrinal pressure that transformed early Buddhism’s two-category distinction (rūpakāya vs. dharmakāya) into the three-body Trikāya architecture.',
    synthesisTakeaway:
      'Trikāya wasn’t speculative ornament; it solved an acute paradox created by Mahāyāna sūtras featuring radiant cosmic Buddhas alongside mortal Śākyamuni and formless emptiness.',
    linkedConceptIds: ['trikaya-dharmakaya-axis', 'sambhogakaya-celestial-assembly', 'nirmanakaya-skillful-manifestation'],
    steps: [
      {
        stepNumber: 1,
        label: 'Early Nikāya & Abhidharma Dual Model',
        thinkerOrText: 'Pāli Nikāyas (SN 22.87) & Sarvāstivāda',
        claim: 'Distinguishes the Buddha’s mortal physical frame (rūpakāya) from his Dharma-body (dharmakāya: the corpus of teachings and pure qualities).',
        transitionWhy: 'Once Prajñāpāramitā elevated dharmakāya to unconditioned suchness (tathatā), it could no longer have physical traits or utter discourses.',
      },
      {
        stepNumber: 2,
        label: 'Ascent of Cosmic Preaching Buddhas',
        thinkerOrText: 'Lotus Ch. 16, Avataṃsaka & Sukhāvatīvyūha',
        claim: 'Mahāyāna sūtras depict luminous, jewel-crowned Buddhas (Amitābha, Vairocana, glorified Śākyamuni on Vulture Peak) teaching vast celestial assemblies.',
        transitionWhy: 'These radiant cosmic Buddhas fit neither mortal flesh (which dies at 80) nor formless, imageless Dharmakāya.',
      },
      {
        stepNumber: 3,
        label: 'Emergence of the Middle Category: Saṃbhogakāya',
        thinkerOrText: 'Suvarṇaprabhāsottama Ch. 3 & Mahāyānasūtrālaṃkāra',
        claim: 'Introduces the "Enjoyment Body" (Saṃbhogakāya) as the glorious yet conditioned/luminous fruit of merit visible exclusively to advanced Bodhisattvas.',
        transitionWhy: 'Historical Śākyamuni is correspondingly reinterpreted as the compassionate projection tailored to ordinary beings.',
      },
      {
        stepNumber: 4,
        label: 'Unified Trikāya Synthesis',
        thinkerOrText: 'Dharmakāya – Saṃbhogakāya – Nirmāṇakāya',
        claim: 'One non-dual Buddhahood operates simultaneously as reality-ground (Dharmakāya), beatific Dharma-bliss (Saṃbhogakāya), and historical teaching appearance (Nirmāṇakāya).',
        transitionWhy: 'Harmonizes historical biography, visionary pure lands, and apophatic emptiness within one framework.',
      },
    ],
  },
  {
    id: 'chain-pratyutpanna-to-pure-land-dialectic',
    title: 'From Mind-Only Samādhi to Accessible Sukhāvatī Soteriology',
    subfield: 'pure-land-trikaya',
    arcSummary:
      'Connects early visionary meditation (Pratyutpanna Samādhi) with Amitābha’s 48 vows (Larger Sukhāvatīvyūha) to reveal the philosophical depth beneath devotional Pure Land imagery.',
    synthesisTakeaway:
      'Pure Land devotion and emptiness meditation were twin faces of early Mahāyāna from the 2nd century CE onward, not late corruptions.',
    linkedConceptIds: ['pratyutpanna-samadhi-visualization', 'sukhavati-dharmakara-vows', 'buddhaksetra-purification-mind'],
    steps: [
      {
        stepNumber: 1,
        label: 'Nikāya Precedent: Buddhānusmṛti',
        thinkerOrText: 'Early Nikāyas / Ekottarāgama',
        claim: 'Practitioners cultivate calm and joy by recollecting the Buddha’s nine epithets and virtues.',
        transitionWhy: 'Early Mahāyāna meditators expanded recollection into sustained visualization of present living Buddhas across space.',
      },
      {
        stepNumber: 2,
        label: 'Face-to-Face Samādhi & Empty Vision',
        thinkerOrText: 'Pratyutpanna Samādhi Sūtra (T418, 179 CE)',
        claim: 'Seven-day concentrated visualization of Amitābha triggers direct encounter, immediately interpreted as dream-like and mind-constructed (no intrinsic self-nature).',
        transitionWhy: 'What if ordinary struggling beings cannot sustain seven-day nonstop samādhi?',
      },
      {
        stepNumber: 3,
        label: 'Dharmākara’s Vows Lower the Entry Threshold',
        thinkerOrText: 'Larger Sukhāvatīvyūha Sūtra (Vow 18)',
        claim: 'By dedicating infinite merit, Amitābha makes birth in Sukhāvatī accessible through sincere aspiration and recollection—deferring advanced emptiness realization until inside an optimal field.',
        transitionWhy: 'Inside Sukhāvatī, environmental Dharma sounds effortlessly ripen non-retrogression.',
      },
      {
        stepNumber: 4,
        label: 'Convergence in Awakening',
        thinkerOrText: 'Larger & Smaller Sukhāvatīvyūha',
        claim: 'Inhabitants of Sukhāvatī hear jewel birds singing emptiness and non-self, quickly attaining anutpattika-dharma-kṣānti and returning to aid other worlds.',
        transitionWhy: 'Confirms Pure Land is an upāya-academy oriented toward universal Bodhisattva Buddhahood, never an escapist retirement.',
      },
    ],
  },
];

export const addedArguments: ArgumentReconstruction[] = [
  {
    id: 'arg-cult-of-book-superiority',
    title: 'Why Book-Shrine Veneration Outranks Relic-Stūpa Worship',
    subfield: 'origins-historiography',
    proponent: 'Śākyamuni to Śakra in Aṣṭasāhasrikā Prajñāpāramitā',
    sourceWork: 'Aṣṭasāhasrikā Prajñāpāramitā Sūtra, Ch. 3–5',
    premises: [
      'P1: Bodily relics (śarīra) of a Buddha are worthy of worship solely because the Buddha’s body was saturated with and perfected by Prajñāpāramitā.',
      'P2: Whatever confers sanctity upon a relic (the cause/source) possesses greater ontological and soteriological value than the relic itself (the effect/vessel).',
      'P3: Written manuscripts of Prajñāpāramitā directly embody and transmit the wisdom that produces Buddhas (buddhamātā).',
    ],
    bridgeRule:
      'Derivative Sanctity Principle: Between source-wisdom (cause of Buddhahood) and physical relic (secondary trace of an awakened body), veneration of the living source yields vastly greater merit.',
    conclusion:
      'Therefore, copying, honoring, and enshrining a Prajñāpāramitā manuscript creates immeasurably greater merit than filling Jambudvīpa with jeweled stūpas over physical relics.',
    steelmanVersion:
      'Far from despising the historical Buddha, the argument locates what made Siddhārtha a Buddha—awakened wisdom—and honors its ongoing reproductive medium over static memorials.',
    classicObjection:
      'A conservative stūpa-devotee objects: "A written birch-bark scroll is just ink and bark—material objects too! Why isn’t book-worship just another form of fetishism?"',
    counterReply:
      'The sūtra concedes the ink is conditioned; however, unlike silent bones, the book *generates future Buddhas* whenever read, recited, and contemplated—making it a living causal engine of wisdom.',
    seminarDebateMove:
      'Point out the irony Schopen emphasized: the text attacks physical relic-worship by turning the *written scroll itself* into a competing ritual relic-shrine (caitya)!',
    teachingAnalogy:
      'Honoring a great scientist’s preserved laboratory notebooks and open-source equations that train new scientists outranks merely building a marble tomb over their skeleton.',
  },
  {
    id: 'arg-heart-sutra-nondual-form',
    title: 'The Heart Sūtra’s Bidirectional Argument Against Dualism & Nihilism',
    subfield: 'prajnaparamita-core',
    proponent: 'Avalokiteśvara to Śāriputra',
    sourceWork: 'Prajñāpāramitāhṛdaya Sūtra',
    premises: [
      'P1: If form possessed independent own-being (svabhāva), it could neither dependently arise nor change—so form is empty of intrinsic essence ("form is emptiness").',
      'P2: Conversely, emptiness is not a separate blank substance existing behind or after the destruction of things; it is simply the dependent relationality of things themselves ("emptiness is form").',
      'P3: Any view positing form apart from emptiness falls into eternalism/essentialism, while any view positing emptiness apart from form falls into nihilism.',
    ],
    bridgeRule:
      'Bidirectional Identity Rule: Non-difference of phenomenon (rūpa) and its lack of svabhāva (śūnyatā) avoids both reification and annihilation.',
    conclusion:
      'Therefore, form is not other than emptiness, and emptiness is not other than form—and the same holds across feeling, perception, formations, and consciousness.',
    steelmanVersion:
      'The fourfold chant ("form is emptiness, emptiness is form; emptiness is not other than form, form is not other than emptiness") functions as a logical pincer locking out both two-world Platonism and nihilistic reduction.',
    classicObjection:
      'An Abhidharma realist objects: "If A is identical with B, and B is absence of essence, then A reduces to mere absence—meaning tables and bodies don’t exist!"',
    counterReply:
      'Identity here is non-duality of locus (*tādātmya* as absence of independent *svabhāva* belonging *to* form), not reducing form to sheer nothingness (*abhāva*). Precisely because form is empty of fixed walls, dynamic forms can arise.',
    seminarDebateMove:
      'Ask the realist: "Can a clay pot hold water *in spite of* the empty space inside it, or *only because* of that space?" Form and emptiness co-constitute functionality.',
    teachingAnalogy:
      'A doorway’s wooden frame and its open space: the frame without openness is a solid wall, and openness without structural conditions isn’t a doorway.',
  },
  {
    id: 'arg-kasayapaparivarta-emptiness-medicine',
    title: 'Kāśyapaparivarta’s Medicine Argument Against Reifying Emptiness',
    subfield: 'prajnaparamita-core',
    proponent: 'Śākyamuni to Kāśyapa',
    sourceWork: 'Kāśyapaparivarta Sūtra §§63–65',
    premises: [
      'P1: Emptiness is prescribed like a powerful purgative medicine to expel the disease of essentialist views (svabhāva-dṛṣṭi) and self-clinging.',
      'P2: Once purgative medicine expels the toxins, it too must exit the body; if the medicine remains lodged inside the stomach, it becomes fatal poison.',
      'P3: A practitioner who grasps "emptiness" as a superior metaphysical stance or eternal ground (śūnyatā-dṛṣṭi) retains a view far harder to cure than ordinary eternalism.',
    ],
    bridgeRule:
      'Therapeutic Self-Elimination Principle: A deconstructive remedy loses its healing function and turns toxic the moment it is absolutized into a substantive view.',
    conclusion:
      'Therefore, it is better to hold a view of a person as huge as Mount Sumeru than to cling arrogantly to emptiness as an entity or badge of superiority.',
    steelmanVersion:
      'Pre-empts the sharpest external and internal critique of Mahāyāna ("you turned emptiness into your own hidden Absolute") by building self-emptying irony directly into the sūtra.',
    classicObjection:
      'If even emptiness must be relinquished, isn’t that giving up the core truth of Prajñāpāramitā and sliding back into ignorance?',
    counterReply:
      'Relinquishing the *reifying view* of emptiness is not returning to essentialism; it is realizing emptiness consistently! Just as curing a fever eliminates the fever without needing to hug the thermometer forever.',
    seminarDebateMove:
      'Cite Kāśyapaparivarta §64 alongside Nāgārjuna MMK 13.8 ("The Victorious Ones said emptiness is the relinquishing of all views; those who hold emptiness as a view are incurable")—showing Nāgārjuna quoted this sūtra image almost verbatim!',
    teachingAnalogy:
      'Soap washes dirt off your hands—and then you rinse the soap off too. Someone who refuses to rinse off the soap because "soap is clean" ends up sticky and irritated.',
  },
  {
    id: 'arg-apratisthita-compassion-entailment',
    title: 'Why Non-Abiding Wisdom Entails Non-Abiding Compassion',
    subfield: 'bodhicitta-paramitas',
    proponent: 'Bodhisattvayāna Dialectics',
    sourceWork: 'Aṣṭasāhasrikā Ch. 1–2; Vimalakīrti Ch. 5',
    premises: [
      'P1: Withdrawing permanently into quiescent nirvāṇa (like an isolated sanctuary) presupposes an intrinsic ontological divide separating polluted saṃsāra from pure nirvāṇa.',
      'P2: Prajñāpāramitā demonstrates that neither saṃsāra nor nirvāṇa possesses self-contained svabhāva; both are non-dual and empty.',
      'P3: Simultaneously, a Bodhisattva realizes suffering is still conventionally real for deluded beings and feels boundless compassion without egoistic fear of contamination.',
    ],
    bridgeRule:
      'Asymmetric Freedom Principle: Wisdom removes the fear of saṃsāra (no contamination possible without ego), while compassion removes the attraction to private escape.',
    conclusion:
      'Therefore, complete realization of emptiness naturally issues in apratiṣṭhita-nirvāṇa—liberated engagement inside the world without bondage or retreat.',
    steelmanVersion:
      'Demonstrates that Mahāyāna compassion is logically unified with ontology rather than an ad hoc emotional rule bolted onto cold detachment.',
    classicObjection:
      'An early Nikāya critic objects: "Returning repeatedly to saṃsāra means craving/bhava-taṇhā hasn’t been eradicated, since rebirth depends on craving!"',
    counterReply:
      'Rebirth propelled by *karma and craving* (karmakleśa-vaśāt) ceases completely upon wisdom; manifestation propelled by *vow and compassion* (praṇidhāna-vaśāt) does not generate egoistic suffering or bondage.',
    seminarDebateMove:
      'Distinguish carefully between *helpless rebirth driven by ignorance* and *compassionate presence driven by praṇidhāna*—that distinction preserves early Buddhist causality while defending Bodhisattva engagement.',
    teachingAnalogy:
      'A non-swimmer stays out of deep water out of fear of drowning; a champion lifeguard dives into rough surf freely—not because she loves drowning, but because she knows how to rescue others safely.',
  },
  {
    id: 'arg-upayakausalya-ship-captain',
    title: 'Compassionate Ethical Exceptions in the Upāyakauśalya Sūtra',
    subfield: 'bodhicitta-paramitas',
    proponent: 'Bodhisattva Captain Great Compassionate (Past Life of Śākyamuni)',
    sourceWork: 'Upāyakauśalya Sūtra',
    premises: [
      'P1: A wicked navigator plots to murder 500 Bodhisattva-merchants on a ship—which would both kill 500 innocent people and doom the murderer to aeons in Avīci hell.',
      'P2: Captain Great Compassionate determines via foresight that warning the merchants would provoke them to kill the navigator in anger, while doing nothing ensures the merchants’ slaughter.',
      'P3: Acting strictly without hatred or personal gain, and willingly accepting whatever hell-rebirth might result for himself, the Captain kills the single plot-maker to protect all parties.',
    ],
    bridgeRule:
      'Sacrificial Compassion Rule: When every alternative causes catastrophic multi-party harm, an act breaking a conventional precept out of pure non-hatred and self-sacrificing willingness to bear karmic cost expresses supreme upāya.',
    conclusion:
      'Therefore, the Bodhisattva’s action incurs no karmic ruin—in the sūtra’s telling, it even accelerates his progress—demonstrating that compassionate intention and harm-minimization govern Mahāyāna upāya over rigid rule-fetishism.',
    steelmanVersion:
      'Carefully fences the exception with impossible-to-fake conditions (omni-foresight, zero anger, no self-benefit, total willingness to go to hell oneself) so ordinary egoists cannot abuse it.',
    classicObjection:
      'A strict Vinaya deontologist objects: "Once you allow killing under \'pure compassion,\' every violent fanatic will claim to be Captain Great Compassionate saving souls!"',
    counterReply:
      'The sūtra anticipates that exact danger: the Captain possesses direct clairvoyant certainty, zero malice, exhausts non-lethal options, and expects personal hell-punishment rather than triumph. Anyone claiming "upāya" for glory, rage, or convenience fails every criterion.',
    seminarDebateMove:
      'Contrast the Upāyakauśalya Sūtra with modern "trolley problem" ethics: Mahāyāna refuses to pretend the Captain’s hands stay bloodless; taking on moral tragedy willingly out of love is the point.',
    teachingAnalogy:
      'A firefighter tackling a dangerous arsonist at lethal personal risk—not out of vengeance, and never pretending violence is pleasant, but solely to prevent mass casualties.',
  },
  {
    id: 'arg-vimalakirti-silence-meta-argument',
    title: 'Mañjuśrī & Vimalakīrti: Why Silence Outranks Verbal Non-Duality',
    subfield: 'vimalakirti-advaya',
    proponent: 'Mañjuśrī & Vimalakīrti',
    sourceWork: 'Vimalakīrtinirdeśa Sūtra, Ch. 8/9',
    premises: [
      'P1: Every declarative sentence operates by conceptual exclusion and binary contrast (identifying A as distinct from non-A, speaker from spoken, signifier from signified).',
      'P2: Therefore, even a true-sounding formula like "saṃsāra and nirvāṇa are non-dual" performatively reinstates a subtle duality between "verbal assertion of non-duality" and "duality."',
      'P3: When asked to enter the Gate of Non-Duality after Mañjuśrī exposes this linguistic trap, Vimalakīrti remains completely silent.',
    ],
    bridgeRule:
      'Performative Consistency Rule: Non-duality beyond conceptual proliferation (prapañca) can only be enacted—not propositionally captured—once language’s binary limits have been explicitly laid bare.',
    conclusion:
      'Therefore, Vimalakīrti’s silence (framed by Mañjuśrī’s diagnosis) constitutes the supreme, non-self-contradictory entry into advaya.',
    steelmanVersion:
      'Silence without prior dialectic is mere blankness; dialectic without eventual silence remains trapped in meta-concepts. Together, the 31 speeches + Mañjuśrī + Vimalakīrti complete a single unified proof.',
    classicObjection:
      'A Nyāya logician objects: "If silence is the highest truth, why did Vimalakīrti spend the previous eight chapters talking endlessly?"',
    counterReply:
      'Because silence works *only* as the culminating punctuation mark after dialectical preparation! Without the prior eight chapters clearing away misconceptions, silence would teach nothing to confused listeners.',
    seminarDebateMove:
      'Compare Wittgenstein’s *Tractatus* ladder ("throw away the ladder after climbing it")—except Vimalakīrti immediately keeps conversing in Ch. 9–10 once the ladder’s point is seen!',
    teachingAnalogy:
      'A music critic writing thirty-one essays explaining why music transcends words, a thirty-second critic noting that even essays are prose—and a cellist simply letting the final chord fade into resonant stillness.',
  },
  {
    id: 'arg-goddess-empty-gender',
    title: 'The Goddess’s Argument Against Essentialist Gender Obstacles',
    subfield: 'vimalakirti-advaya',
    proponent: 'The Goddess in Vimalakīrti’s House',
    sourceWork: 'Vimalakīrtinirdeśa Sūtra, Ch. 7',
    premises: [
      'P1: Śāriputra asserts that female bodily form inherently blocks supreme awakening (echoing traditional "five obstacles" lists) and challenges the Goddess to transform into a man.',
      'P2: The Goddess swaps bodies with Śāriputra and asks him to point out where his "maleness" went or where his new "femaleness" intrinsically resides.',
      'P3: Śāriputra admits he cannot apprehend any fixed essence of femaleness or maleness—both appear like magical illusions (māyā).',
    ],
    bridgeRule:
      'Symmetry of Emptiness Rule: If all dharmas lack svabhāva, biological/gender marks cannot possess fixed metaphysical inertia capable of blocking awakening.',
    conclusion:
      'Therefore, insisting a woman must become a man to awaken contradicts Prajñāpāramitā emptiness itself; both forms are equally empty and equally open to Buddhahood.',
    steelmanVersion:
      'Rather than begging for an exception to patriarchal rules, the Goddess deploys core Mahāyāna ontology (*dharma-nairātmya*) to show the patriarchal rule is metaphysically incoherent on Buddhist grounds.',
    classicObjection:
      'A traditionalist objects: "Even if ultimate truth is genderless, don’t conventional karmic marks still distinguish male and female social capacities?"',
    counterReply:
      'Conventional bodies differ in shape and social reception—the Goddess doesn’t deny conventional appearance—but conventional differences depend on conditions and cannot impose an *absolute soteriological ceiling*.',
    seminarDebateMove:
      'Contrast this argument sharply with Lotus Ch. 12: the Nāga Princess *performs* a male transformation to silence Śāriputra’s skepticism, whereas Vimalakīrti’s Goddess *forces Śāriputra himself* to inhabit a female form and see its emptiness!',
    teachingAnalogy:
      'Claiming only green chess pieces can win—and having your opponent swap sides of the board with you in one move to prove the color of the wood never determined checkmate.',
  },
  {
    id: 'arg-avatamsaka-no-walls-interpenetration',
    title: 'From Absence of Svabhāva to Holographic Interpenetration',
    subfield: 'avatamsaka-interpenetration',
    proponent: 'Avataṃsaka / Gaṇḍavyūha Metaphysics',
    sourceWork: 'Buddhāvataṃsaka Sūtra; Gaṇḍavyūha (Vairocana Tower)',
    premises: [
      'P1: Any phenomenon X has no self-enclosed core (svabhāva) separating what X is "in itself" from its web of causal conditions.',
      'P2: What X is is exhaustively constituted by its conditioning relations to every other phenomenon in the cosmos (pratītyasamutpāda without boundaries).',
      'P3: If X’s very being depends upon the totality Y, and Y’s being depends upon X, then X carries the causal imprint and presence of Y within it, and vice versa.',
    ],
    bridgeRule:
      'Unobstructed Mutual Containment Rule: Removing essentialist borders between things turns unilateral dependence into bilateral mutual containment (one-in-all, all-in-one).',
    conclusion:
      'Therefore, within a single dust mote or single jewel of Indra’s Net, the entire Dharmadhātu is reflected and contained without destroying distinct particulars.',
    steelmanVersion:
      'Shows that Avataṃsaka "cosmic wonder" is not arbitrary fantasy; it is the positive, constructive corollary of Prajñāpāramitā’s negative thesis that nothing has impermeable boundaries.',
    classicObjection:
      'An empiricist objects: "If every dust mote contains every elephant and galaxy, why don’t I trip over galaxies inside my teacup?"',
    counterReply:
      'Mutual containment is relational/non-obstructive (*apratigha*)—not physical stuffing of solid bricks into a smaller brick! Just as an entire landscape reflects inside a tiny raindrop without breaking the raindrop’s surface tension, conventional scale remains intact while causal constitution is cosmic.',
    seminarDebateMove:
      'Remind students of Nāgārjuna’s negative phrase "nothing arises from itself" vs. Avataṃsaka’s positive mirror-image "everything arises from all else"—two sides of the exact same emptiness coin.',
    teachingAnalogy:
      'Every individual leaf on an oak tree presupposes sunlight, soil minerals, ancient stars’ carbon, rain clouds, and Earth’s gravity—in that literal causal sense, the entire universe lives inside one leaf without expanding the leaf by a millimeter.',
  },
  {
    id: 'arg-trikaya-consistency-proof',
    title: 'Why Trikāya Resolves the Paradox of the "Passing" Yet "Present" Buddha',
    subfield: 'pure-land-trikaya',
    proponent: 'Suvarṇaprabhāsottama Buddhology',
    sourceWork: 'Suvarṇaprabhāsottama Sūtra, Ch. 3; Lotus Ch. 16',
    premises: [
      'P1: Ordinary human perception encounters a Buddha who was born in Lumbinī, aged, fell ill, and passed into parinirvāṇa at Kuśinagara.',
      'P2: Yet Mahāyāna sūtras insist the Tathāgata is unconditioned, non-arising, and ceaselessly active teaching Bodhisattvas in cosmic Buddha-fields like Sukhāvatī.',
      'P3: A single flat physical-body concept cannot simultaneously be mortal/aged AND unconditioned/omnipresent without contradiction.',
    ],
    bridgeRule:
      'Epistemic-Functional Stratification Rule: Differentiating dimensions of Buddhahood according to reality-nature (Dharmakāya), beatific merit-fruition (Saṃbhogakāya), and karmically accommodated appearance (Nirmāṇakāya) resolves the contradiction.',
    conclusion:
      'Therefore, the Tathāgata never truly dies as Dharmakāya, radiates ceaselessly as Saṃbhogakāya, and compassionately displays historical birth and parinirvāṇa as Nirmāṇakāya.',
    steelmanVersion:
      'Preserves historical realism for human followers (Śākyamuni really walked, taught, and died at 80), visionary devotional presence for advanced/Pure Land practice, and apophatic rigor for ultimate truth.',
    classicObjection:
      'A Theravāda/Sarvāstivāda critic objects: "Treating Śākyamuni’s struggle and parinirvāṇa as mere Nirmāṇakāya theater turns his real human sacrifice into fake docetic acting!"',
    counterReply:
      'Sophisticated Trikāya avoids pure docetic fakery: Nirmāṇakāya appearances arise through genuine, non-deceptive compassionate responsiveness to human karma—and Siddhārtha’s past-life Bodhisattva struggles *were* genuinely undergone before Buddhahood to mature those merit-conditions.',
    seminarDebateMove:
      'Highlight the delicate balance: lean too far into Nirmāṇakāya-as-illusion and you fall into *Lokottaravāda docetism*; lean too far into mortal flesh alone and you lose Dharmakāya universality. Mature Trikāya treads between them.',
    teachingAnalogy:
      'The sun’s nuclear fusion (ultimate source), its dazzling corona visible through solar telescopes (beatific radiance), and its gentle golden warmth ripening wheat in an earthly valley (accessible manifestation).',
  },
];

export const addedProtocols: OperationalProtocol[] = [
  {
    id: 'protocol-historiographical-vetting',
    title: 'Protocol for Evaluating Claims About Early Mahāyāna Origins',
    subfield: 'origins-historiography',
    purpose:
      'Test any historical generalization about how Mahāyāna began against textual, epigraphic, and Vinaya evidence before accepting outdated stereotypes.',
    steps: [
      {
        phase: '1. Check Vinaya & Nikāya Affiliation',
        operation:
          'Verify whether the historical claim assumes a separate Mahāyāna ordination code or recognizes shared Nikāya Vinayas inside mixed monasteries.',
        edgeCaseFailure:
          'Assuming "Mahāyāna vs. Theravāda" existed as two rival churches in 1st-century India.',
      },
      {
        phase: '2. Cross-Check Literary vs. Epigraphic Dates',
        operation:
          'Compare Chinese translation dates (e.g., Lokakṣema 179 CE) with Indian stone inscriptions (4th–5th c. CE Śākyabhikṣu formula) to separate literary presence from institutional dominance.',
        edgeCaseFailure:
          'Equating early textual composition with immediate mass popularity across India.',
      },
      {
        phase: '3. Audit Ascetic vs. Lay Ethos',
        operation:
          'Inspect primary texts (Ugraparipṛcchā, Rāṣṭrapālaparipṛcchā, Vimalakīrti) to see whether lay figures serve as *rhetorical critiques* of monks or actually reflect anti-monastic lay leadership.',
        edgeCaseFailure:
          'Using Vimalakīrti’s literary persona to claim all early Mahāyānists were wealthy urban laypeople.',
      },
    ],
    workedCase: {
      scenario:
        'A textbook states: "Mahāyāna broke away from conservative Theravāda monks in 100 BCE when lay stūpa worshippers formed an anti-ascetic lay church."',
      diagnosis:
        'Fails all three checks: (1) Theravāda is only one Southern Nikāya, not all Indian monasticism, and Mahāyāna had no separate Vinaya; (2) epigraphy lags centuries behind texts and shows monastic donors (*śākyabhikṣu*); (3) early Mahāyāna texts like Ugraparipṛcchā advocate extreme forest asceticism rather than laxity.',
    },
    applyInDebateOrTeaching:
      'Deploy this three-point check whenever revising introductory Asian philosophy syllabi or evaluating popular histories of Buddhism.',
  },
  {
    id: 'protocol-prajnaparamita-exegesis',
    title: 'Protocol for Interpreting Prajñāpāramitā Negations Without Nihilism',
    subfield: 'prajnaparamita-core',
    purpose:
      'Decode radical apophatic lines ("no eye, no suffering, no attainment," "X is not X") accurately by locating their exact polemical target.',
    steps: [
      {
        phase: '1. Identify the Reified Target (Svabhāva)',
        operation:
          'Specify what essentialist assumption (e.g., Vaibhāṣika dravyasat dharmas, prāpti-possession, fixed self-marks) the negation aims to dissolve.',
        edgeCaseFailure:
          'Reading "no eye, no suffering" as flatly denying empirical vision or human pain.',
      },
      {
        phase: '2. Check the Bidirectional / Conventional Rescue',
        operation:
          'Pair the negation with its affirmative twin ("emptiness is form," "therefore it is called X," "bodhisattva attains unsurpassed awakening").',
        edgeCaseFailure:
          'Quoting only the negative half ("X is not X") to argue Buddhism denies logic and ethics.',
      },
      {
        phase: '3. Apply the Kāśyapaparivarta Poison Check',
        operation:
          'Verify whether the interpreter has turned "emptiness" itself into a frozen noun or metaphysical bunker.',
        edgeCaseFailure:
          'Treating śūnyatā as a cosmic void-substance replacing Brahman.',
      },
    ],
    workedCase: {
      scenario:
        'A student reads the Heart Sūtra’s "no suffering, no origin, no cessation, no path" and concludes the Buddha abandoned the Four Noble Truths.',
      diagnosis:
        'Fails Step 1 and Step 2: the Heart Sūtra denies *svabhāva* (independent, self-existent essence) within the Four Noble Truths so practitioners don’t idolize Abhidharma categories, while immediately affirming that relying on Prajñāpāramitā leads Bodhisattvas beyond suffering to awakening.',
    },
    applyInDebateOrTeaching:
      'Keep the mental tag "[as svabhāva-entity]" ready to insert after every negated noun in the Heart and Diamond Sūtras.',
  },
  {
    id: 'protocol-upaya-hermeneutics',
    title: 'Protocol for Distinguishing Valid Upāya from Unethical Relativism',
    subfield: 'lotus-ekayana-upaya',
    purpose:
      'Assess whether a contested doctrinal shift or ethical exception genuinely qualifies as Mahāyāna *upāya-kauśalya* rather than opportunistic expediency.',
    steps: [
      {
        phase: '1. Motive Audit (Compassion vs. Self-Interest)',
        operation:
          'Check whether the agent acts exclusively for the listener’s liberation and safety (zero vanity, profit, or malice), as in the Burning House father and Captain Great Compassionate.',
        edgeCaseFailure:
          'Justifying dishonesty or harm to protect one’s own status, faction, or comfort.',
      },
      {
        phase: '2. Trajectory & Exceedance Test',
        operation:
          'Verify whether the provisional teaching actually moves the listener closer to safety and ultimate truth—eventually delivering *greater* value (the Great White Ox Cart) than initially promised.',
        edgeCaseFailure:
          'Keeping followers permanently trapped in convenient superstition.',
      },
      {
        phase: '3. Karmic Accountability Check',
        operation:
          'In ethical rule-breaking cases (Upāyakauśalya Sūtra), confirm the actor accepts full personal karmic responsibility without self-righteous exemption.',
        edgeCaseFailure:
          'Treating "emptiness" as a license to act recklessly without consequences.',
      },
    ],
    workedCase: {
      scenario:
        'A teacher exaggerates miraculous rewards to attract donations to build their personal retreat hall, claiming "It’s just Lotus Sūtra upāya to bring people to Dharma!"',
      diagnosis:
        'Fails Step 1 (mixed self-interest/fundraising prestige) and Step 2 (no trajectory toward non-clinging; reinforces transactional greed). Valid upāya rescues beings from fire at the teacher’s expense, never funds the teacher’s ego.',
    },
    applyInDebateOrTeaching:
      'Essential for seminars comparing Lotus Ch. 3 and the Upāyakauśalya Sūtra against modern criticisms of religious paternalism.',
  },
  {
    id: 'protocol-advaya-vs-monism',
    title: 'Protocol for Separating Buddhist Advaya from Monistic Advaita',
    subfield: 'vimalakirti-advaya',
    purpose:
      'Prevent comparative-philosophy slippage between Mahāyāna non-duality (Vimalakīrti, Avataṃsaka, Trikāya) and substantialist cosmic monism (Advaita Vedānta, pantheism).',
    steps: [
      {
        phase: '1. Test for Substantial Underlying One (Eka / Brahman)',
        operation:
          'Ask whether the text treats unity as an eternal, independent, conscious substance underlying appearances, or dissolves *both* "two" and "one" via mutual emptiness.',
        edgeCaseFailure:
          'Reading Indra’s Net or Dharmakāya as "everything is one giant cosmic Self."',
      },
      {
        phase: '2. Check Preservation of Conventional Multiplicity',
        operation:
          'Verify whether particulars retain distinct conventional identity (shishi wu’ai / lotus in mud) rather than dissolving into an undifferentiated ocean.',
        edgeCaseFailure:
          'Claiming Vimalakīrti teaches that moral or causal distinctions don’t exist.',
      },
      {
        phase: '3. Inspect the Epistemic Posture Toward Silence',
        operation:
          'Determine whether silence follows dialectical dismantling of all views (advaya) or venerates an ineffable ontological Essence (advaita).',
        edgeCaseFailure:
          'Treating Vimalakīrti’s silence as identical to Upaniṣadic "Neti Neti pointing to Ātman."',
      },
    ],
    workedCase: {
      scenario:
        'A reader synthesizes Suite 09 by writing: "In Vimalakīrti and the Avataṃsaka, all differences dissolve into one eternal cosmic Consciousness (Dharmakāya), proving early Mahāyāna returned to Upaniṣadic Advaita."',
      diagnosis:
        'Fails all three steps: (1) Dharmakāya in Prajñāpāramitā/Vimalakīrti is emptiness of svabhāva, not a substantial Ātman; (2) Gaṇḍavyūha celebrates 53 distinct perspectives inside mutual containment; (3) Vimalakīrti’s silence rejects *any* ontological reification—including "One Consciousness."',
    },
    applyInDebateOrTeaching:
      'Keep this protocol handy as a pre-emptive shield before transitioning students into Suite 12 (*Tathāgatagarbha*), where that exact tension intensifies.',
  },
];

export const addedWisdom: string[] = [
  'Mahāyāna began as a vow inside existing monasteries—not as a breakaway lay church.',
  'Epigraphic lag teaches humility: texts existed in Chinese translation centuries before Indian stone inscriptions announced "Śākyabhikṣus."',
  'Ugraparipṛcchā shatters romantic myths: early Mahāyāna often demanded *harsher* wilderness austerity, not easier rules.',
  'Honoring the Prajñāpāramitā book above relic stūpas makes the *source* of Buddhahood sacred above the bones it left behind.',
  'Pudgala-nairātmya frees you from clinging to "me"; dharma-nairātmya frees you from clinging to "the building blocks of the universe."',
  'The Heart Sūtra negates the Abhidharma inventory one shelf at a time so not even "attainment" becomes an ego-trophy.',
  'An illusion (māyopama) still hurts when you dream it—emptiness dismantles essentialist rigidity without abolishing karma.',
  'Kāśyapaparivarta’s warning never ages: clinging to emptiness turns spiritual medicine into fatal poison.',
  'Generosity only becomes dāna-pāramitā when giver, recipient, and gift dissolve into threefold purity.',
  'Prajñā is the sixth pāramitā in order yet the seeing eye without which the first five walk in the dark.',
  'At the eighth bhūmi (Acalā), goodness stops feeling like white-knuckled effort and flows effortlessly without grasping.',
  'Bodhicitta holds two paradoxes in one hand: "I will rescue limitless beings" and "no substantial being exists."',
  'In the Lotus Sūtra, the Conjured City honors Arhatship as lifesaving rest while reminding travelers the summit lies beyond.',
  'Chapter 16 of the Lotus Sūtra shifts awakening from a bygone date at Bodh Gayā into an ongoing cosmic presence.',
  'Vimalakīrti’s illness proves great compassion is solidarity inside vulnerability, not detached pity from afar.',
  'When the Goddess swaps bodies with Śāriputra, she doesn’t prove women are superior—she proves gender has no svabhāva.',
  'Kleśas are mud, not jewels—yet lotuses of Bodhisattva compassion bloom nowhere else except in mud.',
  'Mañjuśrī explains non-duality with words; Vimalakīrti enacts it with thunderous silence.',
  'Every jewel in Indra’s Net reflects the whole cosmos precisely because no jewel owns solid walls.',
  'Ocean-Seal Samādhi doesn’t blank out the world; stilling the waves lets every star shine cleanly in the water.',
  'Maitreya snaps his fingers to close the Vairocana Tower so Sudhana returns to Samantabhadra’s active vows.',
  'Sukhāvatī isn’t a static retirement heaven; its jewel birds preach emptiness and non-self to train irreversible Bodhisattvas.',
  'Pratyutpanna Samādhi proves Pure Land visualization and Prajñāpāramitā emptiness were allies from the second century CE.',
  'Trikāya integrates what two bodies split apart: Dharmakāya (reality), Saṃbhogakāya (blissful radiance), Nirmāṇakāya (historical presence).',
];

export const teachingScripts: TeachingScript[] = [
  {
    id: 'script-origins-myth',
    topic: 'Dismantling the "Lay Revolt" Myth of Mahāyāna Origins',
    subfield: 'origins-historiography',
    noviceExplanation:
      'Think of early Mahāyāna not as people leaving Buddhism to start a separate church, but as monks and lay followers inside the old monasteries taking up a radical extra curriculum—the Bodhisattva vow to become full Buddhas rather than stopping at personal peace.',
    expertDefense:
      'Schopen’s epigraphic analysis ("Śākyabhikṣu" donors in Gupta inscriptions), Yijing’s travelogue, and Nattier’s work on the Ugraparipṛcchā demonstrate shared Nikāya Vinayas, monastic authorship, and intense forest-ascetic rigor—refuting Hirakawa’s thesis of an anti-monastic lay stūpa schism.',
    socraticSequence: [
      'If Mahāyāna was a breakaway religion, what separate Vinaya ordination code did Indian Mahāyāna monks use?',
      'Why do early texts like the Ugraparipṛcchā praise wilderness forest austerity if Mahāyāna was supposedly about relaxing rules for laypeople?',
      'What does the three-century lag between Lokakṣema’s 179 CE translations and 4th–5th c. Indian inscriptions tell us about early Mahāyāna’s institutional scale?',
    ],
    memorableAnalogy:
      'An honors-research seminar inside an existing university: same dorms, same honor code, radically more ambitious thesis.',
    commonAudienceTrap:
      'Assuming "Hīnayāna vs. Mahāyāna" maps onto "monastic Theravāda vs. lay-friendly Mahāyāna."',
  },
  {
    id: 'script-form-emptiness',
    topic: 'Teaching "Form Is Emptiness, Emptiness Is Form" Clearly',
    subfield: 'prajnaparamita-core',
    noviceExplanation:
      'The Heart Sūtra isn’t saying physical things vanish into thin air. It is saying nothing stands alone with a permanent private core—things exist only as interconnected processes, and "emptiness" is just our name for that openness.',
    expertDefense:
      'Against Sarvāstivāda dharma-realism (svabhāva-existence of 75 dravyasat dharmas), the Heart Sūtra applies dharma-nairātmya across all skandhas, āyatanas, dhātus, and Four Truths, while preserving conventional emergence via the converse clause śūnyataiva rūpam.',
    socraticSequence: [
      'When you say a wave is empty of independent selfhood apart from ocean, wind, and gravity, does the wave vanish?',
      'Why did Avalokiteśvara need to add "emptiness is form" right after saying "form is emptiness"?',
      'What Abhidharma doctrine is specifically targeted by "no wisdom and no attainment" (aprāptitvāt)?',
    ],
    memorableAnalogy:
      'A doorway’s wooden frame and its empty opening: without the opening there’s no doorway, and without the frame there’s nothing to step through.',
    commonAudienceTrap:
      'Translating śūnyatā mentally as "nothing exists" (nihilism) or "invisible cosmic fog behind things" (two-world essentialism).',
  },
  {
    id: 'script-non-abiding-compassion',
    topic: 'Explaining Bodhicitta & Apratiṣṭhita-Nirvāṇa',
    subfield: 'bodhicitta-paramitas',
    noviceExplanation:
      'Why wouldn’t an enlightened person just check out of a suffering world forever? Because once you truly see through the illusion of a separate ego, you stop fearing the world—so wisdom lets you stay free inside messy life while compassion moves you to help everyone still stuck.',
    expertDefense:
      'Apratiṣṭhita-nirvāṇa resolves the apparent contradiction between Vajracchedikā §3 ("liberate all beings, yet no being exists") and freedom from saṃsāra: wisdom negates svabhāva-boundaries between saṃsāra and nirvāṇa, while praṇidhāna replaces kleśa-driven rebirth with effortless compassionate responsiveness at the 8th bhūmi.',
    socraticSequence: [
      'If a Bodhisattva realizes "no substantial being exists," why bother helping anyone at all?',
      'If nirvāṇa is freedom from craving-driven rebirth, how can an awakened Bodhisattva remain engaged in conditioned worlds?',
      'What turns ordinary generous donation into transcendent dāna-pāramitā?',
    ],
    memorableAnalogy:
      'An immune physician walking fearlessly into an epidemic ward—not because she enjoys infection, but because immunity plus care leaves no reason to hide.',
    commonAudienceTrap:
      'Thinking Bodhisattvas stay miserable in saṃsāra by delaying their own freedom indefinitely out of noble martyrdom.',
  },
  {
    id: 'script-lotus-upaya',
    topic: 'Defending Lotus Ekayāna & Upāya Against "Pious Lying"',
    subfield: 'lotus-ekayana-upaya',
    noviceExplanation:
      'When kids are playing inside a burning house and won’t listen to fire safety lectures, a parent promises toy carts outside to get them out fast—and once they’re safe, hands every kid a magnificent carriage far better than promised. That’s upāya: meeting people where they are so they survive to learn deeper truth.',
    expertDefense:
      'Saddharmapuṇḍarīka Ch. 2–3 reclassifies earlier Śrāvaka and Pratyekabuddha soteriologies as *neyārtha* (interpretable expedients) rather than falsehoods (*mṛṣāvāda*), grounding truthfulness in beneficent exceedance and universal *vyākaraṇa*—later extended in Ch. 16’s Physician parable.',
    socraticSequence: [
      'In Chapter 3, what three conditions keep the father’s promise from counting as ordinary selfish lying?',
      'How does the Conjured City parable treat Śrāvaka arhatship differently from flat rejection?',
      'Why did Chapter 3’s distinction between the initial ox-cart and the final Great White Ox Cart spark major debate in East Asia?',
    ],
    memorableAnalogy:
      'Teaching grade-schoolers "you can’t subtract 8 from 5" isn’t lying—it keeps arithmetic coherent until they’re ready for negative integers.',
    commonAudienceTrap:
      'Reducing upāya to relativistic manipulation ("anything goes if your intentions feel spiritual").',
  },
  {
    id: 'script-vimalakirti-silence',
    topic: 'Unboxing Vimalakīrti’s Thunderous Silence & Advaya',
    subfield: 'vimalakirti-advaya',
    noviceExplanation:
      'Thirty-one sages give brilliant speeches about how opposites aren’t separate. Then Mañjuśrī says, "Even saying \'not two\' still divides speech from truth." Vimalakīrti simply says nothing—and his silence lands louder than every lecture.',
    expertDefense:
      'Vimalakīrti Ch. 8/9 performs a disciplined critique of linguistic differentiation (*prapañca*): *advaya* negates binary opposition without positing a substantial Vedāntic One (*advaita*), distinguishing Vimalakīrti’s silence equally from skeptical stalemate and substantialist mysticism.',
    socraticSequence: [
      'If Vimalakīrti is silent at the climax, why did the author write eight chapters of eloquent dialogue before it?',
      'How does Mañjuśrī’s 32nd response make Vimalakīrti’s silence intelligible rather than an awkward debate defeat?',
      'What keeps Vimalakīrti’s "not-two" from collapsing into Advaita Vedānta’s "everything is One Eternal Brahman"?',
    ],
    memorableAnalogy:
      'Explaining why silence after a symphony feels profound—only *after* the orchestra has played all thirty-one movements does the final pause hold meaning.',
    commonAudienceTrap:
      'Treating Vimalakīrti’s silence as anti-intellectual proof that philosophy is useless ("just stop thinking!").',
  },
  {
    id: 'script-avatamsaka-indras-net',
    topic: 'Making Indra’s Net & Dharmadhātu Rigorous',
    subfield: 'avatamsaka-interpenetration',
    noviceExplanation:
      'Imagine an infinite spiderweb with a cut diamond at every knot: look closely into any single diamond and you see all the other diamonds reflected inside it, and inside those reflections are yet more reflections. That’s how Avataṃsaka views reality: nothing exists in isolation.',
    expertDefense:
      'Avataṃsaka/Gaṇḍavyūha interpenetration derives rigorously from radicalizing *śūnyatā*: eliminating *svabhāva*-walls means every dharma’s identity is exhaustively relational (*apratigha*), uniting cosmic containment (Maitreya’s Tower) with ethical pluralism (53 *kalyāṇamitras* and Samantabhadra’s vows).',
    socraticSequence: [
      'How does Indra’s Net follow logically from saying "no dharma possesses independent svabhāva"?',
      'Why does Maitreya snap his fingers to close the Vairocana Tower vision and send Sudhana back to ordinary action?',
      'Why is reading the Daśabhūmika’s "cittamātra" line as solo-mind solipsism inconsistent with its 6th-bhūmi context?',
    ],
    memorableAnalogy:
      'A single oak leaf causally containing sunlight, ocean rain, soil bacteria, and gravity—total cosmos woven into one unexpanded leaf.',
    commonAudienceTrap:
      'Confusing holographic interpenetration with physical crowding ("how do galaxies fit inside a teacup?") or pantheistic soup.',
  },
  {
    id: 'script-pureland-trikaya',
    topic: 'Bridging Early Pure Land Devotion & Trikāya Philosophy',
    subfield: 'pure-land-trikaya',
    noviceExplanation:
      'Sukhāvatī isn’t a Christian-style eternal heaven created by an omnipotent deity; it’s an ideal Buddha-school funded by Dharmākara’s vows where even the birds sing about emptiness so students can’t fail. And Trikāya explains how reality itself (Dharmakāya), cosmic pure-land radiance (Saṃbhogakāya), and historical teachers (Nirmāṇakāya) work together.',
    expertDefense:
      'The 179 CE Pratyutpanna Samādhi Sūtra integrates Amitābha-visualization directly with dream-like *śūnyatā*, while Suvarṇaprabhāsottama Ch. 3 resolves the post-parinirvāṇa paradox by expanding early *rūpakāya/dharmakāya* buddhology into the three-body Trikāya framework.',
    socraticSequence: [
      'How does Dharmākara’s 48-vow story keep Pure Land strictly consistent with Buddhist karma and dependent origination?',
      'What philosophical problem forced Mahāyāna thinkers to insert Saṃbhogakāya between Dharmakāya and Nirmāṇakāya?',
      'How does the 2nd-century Pratyutpanna Samādhi Sūtra dismantle the stereotype that Pure Land and Emptiness were separate traditions?',
    ],
    memorableAnalogy:
      'Sun-core physics (Dharmakāya), dazzling solar corona visible to specialists (Saṃbhogakāya), and everyday sunlight warming fields on Earth (Nirmāṇakāya).',
    commonAudienceTrap:
      'Treating Trikāya as three separate gods or viewing Sukhāvatī as an eternal heaven outside impermanence and nirvāṇa.',
  },
];
