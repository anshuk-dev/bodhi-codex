import type { PhilosophySuite } from '../../types/philosophy.ts';

const suite: PhilosophySuite = {
  id: 'early-buddhist-praxis',
  code: '03',
  title: 'Early Buddhist Path, Ethics & Epistemology',
  subtitle: 'Eightfold Path, Satipaṭṭhāna, Jhānas, Kamma as Cetanā & Kālāma Inquiry',
  group: 'Pre-Buddhism & Buddhavacana',
  guideWords: 'CETANĀ — VIPASSANĀ',
  summary:
    'Early Buddhist praxis transforms liberation from speculative metaphysics or ritual mechanics into an empirical, ethically grounded, and phenomenologically exact therapy of mind and society. Across the Pāli Nikāyas and Āgama parallels, the Noble Eightfold Path operates not as a rigid ladder but as a reciprocally conditioning feedback architecture (*sīla–samādhi–paññā*) steered by Right View, Right Effort, and Right Mindfulness (*MN 117*). Contemplatively, *satipaṭṭhāna* (*MN 10*) and sixteen-step *ānāpānasati* (*MN 118*) unite ardency (*ātāpī*), evaluative clear comprehension (*sampajañña*), and somatic calm to sever craving at feeling (*vedanā*) and cultivate the seven awakening factors (*bojjhaṅga*), while fourfold *rūpa jhāna*, the formless spheres, and *nirodha-samāpatti* (*MN 43–44*, *MN 111*) are harnessed alongside *vipassanā* through four legitimate path modes (*AN 4.170*). Ethically and epistemologically, the Buddha redefines *kamma* as volitional intention (*cetanā*, *AN 6.63*) while refuting pan-kammic fatalism (*SN 36.21*), grounds non-dogmatic inquiry in ethical falsification and twelve-step empirical verification (*AN 3.65*, *MN 95*, *MN 47*), scales reciprocity into civic statecraft and anti-caste critique (*DN 31*, *DN 5*, *DN 27*), and charts liberation across four graded stages dismantling the ten fetters (*AN 10.13*, *SN 22.89*).',

  primarySources: [
    'Dīgha Nikāya 2 (Sāmaññaphala Sutta — Fruits of Renunciant Life & Four Jhānas)',
    'Dīgha Nikāya 5 (Kūṭadanta Sutta — Economic Root of Crime & Hierarchy of Giving)',
    'Dīgha Nikāya 13 (Tevijja Sutta — Brahmavihāras vs. Vedic Sacrifice)',
    'Dīgha Nikāya 22 (Mahāsatipaṭṭhāna Sutta — Four Establishments & Noble Truths)',
    'Dīgha Nikāya 27 (Aggañña Sutta — Mahāsammata & Critique of Birth-Caste)',
    'Dīgha Nikāya 31 (Siṅgālovāda / Sigālovāda Sutta — Household Reciprocity & Six Directions)',
    'Majjhima Nikāya 10 (Satipaṭṭhāna Sutta — Direct Path of Mindfulness)',
    'Majjhima Nikāya 18 (Madhupiṇḍika Sutta — Anatomy of Papañca Proliferation)',
    'Majjhima Nikāya 26 (Ariyapariyesanā Sutta — Critique of Āḷāra & Uddaka’s Arūpa States)',
    'Majjhima Nikāya 43 & 44 (Mahāvedalla & Cūḷavedalla Suttas — Cessation & Threefold Training)',
    'Majjhima Nikāya 95 (Caṅkī Sutta — Guarding Truth vs. Awakening to Truth)',
    'Saṃyutta Nikāya 36.21 (Moḷiyasīvaka Sutta — Eight Causes of Feeling vs. Kammic Fatalism)',
    'Aṅguttara Nikāya 3.65 (Kesamutti / Kālāma Sutta — Criterion of Non-Dogmatic Inquiry)',
    'Aṅguttara Nikāya 6.63 (Nibbedhika Sutta — Cetanā as Kamma)',
  ],

  etymologyLexicon: [
    {
      term: 'Cetanā',
      transliteration: 'चेतना',
      tradition: 'Pāli Nikāyas',
      meaning: 'Volition, intentional impulse, or purposive direction of mind—identified in AN 6.63 as the defining essence of moral action (*kamma*).',
      source: 'AN 6.63 (Nibbedhika Sutta); SN 12.2',
      contrastTerm: 'Kriyā / Kāya-daṇḍa (bare physical action divorced from intent)',
      teachingCue: 'Use AN 6.63 to separate Buddhist volitional ethics from Jain physical-contact karma and Vedic ritualism.',
    },
    {
      term: 'Satipaṭṭhāna',
      transliteration: 'सतिपट्ठान / स्मृत्युपस्थान',
      tradition: 'Pāli Nikāyas',
      meaning: 'Establishing/presence of mindfulness across four domains (*kāya, vedanā, citta, dhammā*), sustained with ardency (*ātāpī*) and clear comprehension (*sampajañña*).',
      source: 'MN 10; DN 22; SN 47',
      contrastTerm: 'Asati-asampajañña (absentminded drifting)',
      teachingCue: 'Note the double etymology: *upaṭṭhāna* (attending/presence) in Pāli and *smṛti-upasthāna* in Sanskrit.',
    },
    {
      term: 'Jhāna',
      transliteration: 'झान / ध्यान',
      tradition: 'Pāli Nikāyas',
      meaning: 'Lucid meditative absorption (*rūpa jhāna* 1–4) secluded from the five hindrances, characterized by progressive subsidence of coarse formations.',
      source: 'DN 2; MN 111; SN 36.11',
      contrastTerm: 'Nīvaraṇa (five hindrances) / Micchā-samādhi (wrong concentration)',
      teachingCue: 'Clarify that Nikāya *jhāna* retains purified mindfulness (*satipārisuddhi*), unlike unconscious stupor.',
    },
    {
      term: 'Vipassanā',
      transliteration: 'विपस्सना / विपश्यना',
      tradition: 'Pāli Nikāyas',
      meaning: 'Clear-seeing or liberating insight into phenomena as impermanent (*anicca*), unsatisfactory (*dukkha*), and non-self (*anattā*).',
      source: 'AN 4.170; SN 43.2; MN 149',
      contrastTerm: 'Avijjā (ignorance) / Vipallāsa (perceptual distortion)',
      teachingCue: 'In the Nikāyas, *samatha* and *vipassanā* are complementary qualities of mind, not rival sects.',
    },
    {
      term: 'Samatha',
      transliteration: 'समथ / शमथ',
      tradition: 'Pāli Nikāyas',
      meaning: 'Calm abiding or tranquilization of mental agitation through steady unification of mind (*cittekaggatā*), culminating in *cetovimutti* (release of heart).',
      source: 'AN 2.30; AN 4.170; MN 43',
      contrastTerm: 'Uddhacca-kukkucca (restlessness and remorse)',
      teachingCue: 'AN 2.30 links *samatha* with abandoning lust (*rāga*) and *vipassanā* with abandoning ignorance (*avijjā*).',
    },
    {
      term: 'Epassiko (Ehipassiko)',
      transliteration: 'एहिपस्सिको',
      tradition: 'Pāli Nikāyas',
      meaning: '"Come-and-see"—the Dhamma’s defining epistemic invitation to direct empirical testing rather than blind dogmatic assent.',
      source: 'DN 16; SN 11.3; AN 3.65',
      contrastTerm: 'Itikirā / Paramparā (unverified hearsay or lineage authority)',
      teachingCue: 'Pair *ehipassiko* with *viññūhi* ("verified by the wise") to rule out arbitrary relativism.',
    },
    {
      term: 'Sotāpanna',
      transliteration: 'सोतापन्न / स्रोतआपन्न',
      tradition: 'Pāli Nikāyas',
      meaning: 'Stream-enterer; one who has broken the first three fetters (*sakkāya-diṭṭhi, vicikicchā, sīlabbata-parāmāsa*) and entered the irreversible current toward nibbāna.',
      source: 'SN 55; AN 10.13; MN 22',
      contrastTerm: 'Puthujjana (uninstructed worldling)',
      teachingCue: 'Guaranteed liberation within seven births without ever falling to lower realms.',
    },
    {
      term: 'Arahant',
      transliteration: 'अरहन्त / अर्हत्',
      tradition: 'Pāli Nikāyas',
      meaning: 'Worthy/accomplished one who has severed all ten fetters and exhausted greed, hatred, and delusion (*āsavakkhaya*), abiding in *sa-upādisesa nibbāna*.',
      source: 'MN 70; AN 10.13; Iti 44',
      contrastTerm: 'Sekha (noble trainee still working on higher fetters)',
      teachingCue: 'Distinguish two Arahant profiles (*MN 70*): *ubhatobhāga-vimutta* and *paññā-vimutta*.',
    },
  ],

  progressionLadder: [
    {
      tier: 'Basic',
      focus: 'Foundational Frameworks of Path, Mindfulness, Intention & Reciprocal Ethics',
      competency:
        'Map the Eightfold Path into the Threefold Training (*sīla–samādhi–paññā*), recite the Four Establishments of Mindfulness (*kāya, vedanā, citta, dhammā*), state AN 6.63’s definition of *kamma* as *cetanā*, summarize the Kālāma test, and explain DN 31’s six social directions and the four awakening stages.',
      diagnosticCheck:
        'Can clearly explain why Buddhist *kamma* depends on intention rather than accidents, and why the Kālāma Sutta does not say "believe whatever feels right."',
    },
    {
      tier: 'Intermediate',
      focus: 'Contemplative Mechanics, Anti-Fatalism & Civic Political Economy',
      competency:
        'Trace the four *rūpa jhāna* factors (*vitakka, vicāra, pīti, sukha, ekaggatā*), balance the seven *bojjhaṅgas* against the five hindrances (*SN 46.53*), deploy SN 36.21’s eight causes of feeling against kammic fatalism, contrast *MN 63*’s arrow with *MN 72*’s fire, and reconstruct DN 5’s economic statecraft.',
      diagnosticCheck:
        'Can distinguish *pīti* from *sukha*, list non-kammic causes of bodily pain, and show how DN 5 connects poverty to crime.',
    },
    {
      tier: 'Advanced',
      focus: 'Structural Subtleties: Sāsava/Anāsava, Yuganaddha & Epistemic Verification',
      competency:
        'Analyze MN 117’s bifurcation of mundane (*sāsava*) vs. supramundane (*anāsava*) path factors, AN 4.170’s four coupling modes of *samatha* and *vipassanā*, AN 3.99’s salt-dilution proportionality, MN 47’s behavioral teacher-audit, DN 27’s anti-caste satire, and *Iti 44*’s two aspects of nibbāna.',
      diagnosticCheck:
        'Can reconcile Right View appearing first in the Eightfold Path with *paññā* crowning the Threefold Training.',
    },
    {
      tier: 'Expert',
      focus: 'Phenomenological Micro-Analysis, Conceit Layering & Soteriological Edge Cases',
      competency:
        'Evaluate *MN 111*’s factor-by-factor vipassanā inside jhāna, differentiate *nirodha-samāpatti* from physical death (*MN 43–44*), diagnose *papañca*’s agency-reversal (*MN 18*), distinguish *saccānurakkhaṇā* from *saccānubodha* (*MN 95*), explain non-linear ripening (*MN 136*), and contrast conceptual *sakkāya-diṭṭhi* with lingering *asmimāna* (*SN 22.89*).',
      diagnosticCheck:
        'Can defend *paññā-vimutta* Arahantship (*SN 12.70*) while refuting anti-*samādhi* caricatures of *AN 4.170*.',
    },
  ],

  coreConcepts: [
    {
      id: 'ariyo-atthangiko-maggo',
      name: 'Ariya Aṭṭhaṅgika Magga (Noble Eightfold Path as Middle Way)',
      tier: 'Basic',
      subfield: 'eightfold-path',
      definition:
        'The complete eight-factored praxis inaugurated in the Dhammacakkappavattana Sutta (SN 56.11)—Right View, Intention, Speech, Action, Livelihood, Effort, Mindfulness, Concentration—charted as the Middle Way (*majjhimā paṭipadā*) avoiding both sensual indulgence and sterile self-mortification.',
      intuitiveAnalogy:
        'Eight spokes joined to one wheel rim: strengthening one spoke stabilizes the axle, while neglecting any single sector warps the ride.',
      mechanism:
        'In *SN 45.8* and *MN 117*, the eight factors function interactively across cognition, emotion, ethical action, and attention so that moral restraint quiets mental remorse, concentration clarifies perception, and wisdom cuts clinging.',
      nuanceAndEdgeCases:
        'Early texts avoid calling the path "eight sequential steps"; they call it *aṭṭhaṅgika* ("eight-factored / eight-limbed"), emphasizing simultaneous mutual cultivation—which for the consummate Arahant expands into ten factors (*MN 117*).',
      argueAndTeachPlaybook:
        'Translate *aṅga* accurately as "limb/factor" rather than "step" to break students out of linear checklist thinking immediately.',
      linkedConceptIds: ['samma-ditthi-forerunner', 'threefold-training-sikkha', 'sasava-vs-anasava-magga'],
      linkedSuiteIds: ['buddhavacana-nikayas', 'theravada-abhidhamma'],
      primarySource: 'SN 56.11; SN 45.8 (Magga-vibhaṅga); MN 117',
      recallAnchor: 'Eight limbs of one organism, not eight rungs of a disposable ladder.',
    },
    {
      id: 'samma-ditthi-forerunner',
      name: 'Sammā-diṭṭhi as Pubbaṅgama (Right View as Forerunner)',
      tier: 'Intermediate',
      subfield: 'eightfold-path',
      definition:
        'The structural primacy assigned to Right View in MN 117 and SN 45.1: cognitive discernment of wholesome vs. unwholesome patterns precedes and steers Right Intention, Speech, Action, Livelihood, Effort, and Mindfulness.',
      intuitiveAnalogy:
        'Like sunrise heralding dawn (*SN 45.49*) or a navigator checking coordinates before pulling the oars.',
      mechanism:
        'Right View supplies diagnostic orientation so Right Effort knows *what* to abandon and cultivate and Right Mindfulness holds the wholesome factor steady (*MN 117*). Without Right View, energy and concentration can empower wrong liberation (*micchā-vimutti*).',
      nuanceAndEdgeCases:
        'Right View exists in two forms (*MN 117*): mundane/conceptual (*sāsava*, recognizing moral causality) and supramundane/experiential (*anāsava*, wisdom faculty seeing the Four Noble Truths). The first launches ethics; the second crowns meditation.',
      argueAndTeachPlaybook:
        'Reconcile *sīla-samādhi-paññā* with *MN 117* by distinguishing provisional orientation-view from liberating realization-view.',
      linkedConceptIds: ['ariyo-atthangiko-maggo', 'sasava-vs-anasava-magga', 'yoniso-manasikara-wise-attention'],
      linkedSuiteIds: ['buddhavacana-nikayas', 'nagarjuna-madhyamaka'],
      primarySource: 'MN 117 (Mahācattārīsaka); MN 9 (Sammādiṭṭhi Sutta); SN 45.1',
      recallAnchor: 'MN 117: *Sammā-diṭṭhi* leads (*pubbaṅgama*); View + Effort + Mindfulness circle every factor.',
    },
    {
      id: 'satipatthana-four-foundations',
      name: 'Cattāro Satipaṭṭhānā (Four Establishments of Mindfulness)',
      tier: 'Basic',
      subfield: 'satipatthana-anapanasati',
      definition:
        'The "direct path" (*ekāyano maggo*) of MN 10 and DN 22 establishing ardent, clearly comprehending mindfulness across four exhaustive domains of experience: body (*kāya*), hedonic feelings (*vedanā*), mind-states (*citta*), and analytical Dhamma frameworks (*dhammā*).',
      intuitiveAnalogy:
        'Four camera angles on one living event: physical posture/breath, pleasant/painful tone, emotional weather, and the underlying causal rules governing them.',
      mechanism:
        'Practiced across the refrain—internally, externally, both, observing arising and passing—each establishment weakens self-identification and leads to abiding independent without clinging (*anissito ca viharati*).',
      nuanceAndEdgeCases:
        'Scholars note *ekāyano maggo* (often translated "the only way") literally means "a path going in one direction / a direct unified path" toward nibbāna rather than a sectarian exclusion of other Nikāya tools like *ānāpānasati* or *brahmavihāras*.',
      argueAndTeachPlaybook:
        'Show how the four foundations move cleanly from gross sensory grounding (*kāya*) to subtle affective reactivity (*vedanā*), holistic mood (*citta*), and liberating structural insight (*dhammā*).',
      linkedConceptIds: ['atapi-sampajano-satima', 'ajjhatta-bahiddha-contemplation', 'dhammanupassana-hindrances-aggregates'],
      linkedSuiteIds: ['buddhavacana-nikayas', 'buddhist-modernism-reform'],
      primarySource: 'MN 10 (Satipaṭṭhāna Sutta); DN 22 (Mahāsatipaṭṭhāna)',
      recallAnchor: '4 Domains (Kāya, Vedanā, Citta, Dhammā) × Refrain (Internal/External + Impermanence + Non-Clinging).',
    },
    {
      id: 'anapanasati-sixteen-steps',
      name: 'Soḷasavatthuka Ānāpānasati (Sixteen-Step Breath Contemplation)',
      tier: 'Intermediate',
      subfield: 'satipatthana-anapanasati',
      definition:
        'The comprehensive sixteen-step breath discipline of MN 118 organized into four tetrads corresponding one-to-one with the Four Establishments of Mindfulness, which in turn cultivate the Seven Awakening Factors (*bojjhaṅga*) culminating in knowledge and liberation.',
      intuitiveAnalogy:
        'One continuous musical theme (the breath) played through four movements: somatic grounding, affective joy and calming, mental clearing, and insight-release.',
      mechanism:
        'Steps 1–4 train *kāyānupassanā* (long/short, whole breath-body, calming bodily formation); 5–8 train *vedanānupassanā* (rapture, pleasure, mental formations); 9–12 train *cittānupassanā* (knowing, gladdening, steadying, freeing mind); 13–16 train *dhammānupassanā* (impermanence, fading, cessation, relinquishment).',
      nuanceAndEdgeCases:
        'In step 3 ("experiencing the whole body," *sabbakāya-paṭisaṃvedī*), both the physical body and the "entire breath-body" (beginning, middle, end of each breath) are canonical readings, bridged harmoniously in practice.',
      argueAndTeachPlaybook:
        'Use MN 118 to demonstrate that *samatha* and *vipassanā* are woven seamlessly inside a single breath practice rather than housed in hostile camps.',
      linkedConceptIds: ['satipatthana-four-foundations', 'seven-bojjhanga-awakening-factors', 'samatha-vipassana-coupling'],
      linkedSuiteIds: ['theravada-abhidhamma', 'neuroscience-secular-ai-now'],
      primarySource: 'MN 118 (Ānāpānasati Sutta); SN 54 (Ānāpāna-saṃyutta)',
      recallAnchor: 'MN 118: 16 Steps → 4 Satipaṭṭhānas → 7 Bojjhaṅgas → Vijjā-Vimutti.',
    },
    {
      id: 'rupa-jhana-factors',
      name: 'Four Rūpa Jhānas & Their Five Factors',
      tier: 'Basic',
      subfield: 'samatha-vipassana-jhana',
      definition:
        'Four progressively unified, blissful meditative absorptions built after abandoning the five hindrances, defined dynamically by the presence and subsidence of five jhāna factors (*vitakka, vicāra, pīti, sukha, ekaggatā*) and culminating in fourth-jhāna equanimity-mindfulness purity.',
      intuitiveAnalogy:
        'Four bodily similes in DN 2: kneading wet soap-powder (1st), a spring-fed cool pond (2nd), lotuses submerged in cool water (3rd), and sitting wrapped head-to-foot in a spotless white cloth (4th).',
      mechanism:
        '1st jhāna gathers all five factors (*vitakka, vicāra, pīti, sukha, ekaggatā*) born of seclusion; 2nd stills *vitakka-vicāra* into internal confidence and unification; 3rd drops *pīti* leaving equanimous mindfulness and serene *sukha*; 4th drops *sukha* and *dukkha* into purified equanimity and mindfulness (*upekkhā-satipārisuddhi*).',
      nuanceAndEdgeCases:
        'Note the Theravāda Abhidhamma vs. Sutta nuance: the Suttas describe *four* jhānas (dropping *vitakka* and *vicāra* together in the 2nd), whereas later Abhidhamma adds a fivefold jhāna count for meditators who drop *vitakka* before *vicāra*.',
      argueAndTeachPlaybook:
        'Teach DN 2’s four physical-pervasion similes so students feel the embodied radiance of Nikāya jhāna instead of imagining stiff robotic staring.',
      linkedConceptIds: ['five-nivaranas-hindrances', 'vitakka-vicara-subsidence', 'arupa-ayatanas-formless-spheres'],
      linkedSuiteIds: ['theravada-abhidhamma', 'sarvastivada-vaibhasika'],
      primarySource: 'DN 2 (Sāmaññaphala); MN 111; AN 5.28 (Pañcaṅgika)',
      recallAnchor: '1st: 5 factors; 2nd: −vitakka/vicāra; 3rd: −pīti; 4th: −sukha/+pure equanimity-mindfulness.',
    },
    {
      id: 'samatha-vipassana-coupling',
      name: 'Samatha–Vipassanā Synergy (Yuganaddha Principle)',
      tier: 'Intermediate',
      subfield: 'samatha-vipassana-jhana',
      definition:
        'The functional interdependence of tranquility (*samatha*) and insight (*vipassanā*) across the Nikāyas (*AN 2.30*, *AN 4.170*, *MN 149*): calm subdues lust (*rāga*) and releases heart (*cetovimutti*), while insight subdues ignorance (*avijjā*) and yields liberation by wisdom (*paññāvimutti*).',
      intuitiveAnalogy:
        'A sharp chisel (*vipassanā*) and a steady, heavy mallet/hand (*samatha*): without steadiness the blade slips; without an edge a steady push cannot split wood.',
      mechanism:
        'In *AN 2.30*, developing calm alone yields heart-liberation from passion yet leaves ignorance intact; developing insight alone yields wisdom-liberation yet needs calm stabilization. Only when both cultivate together (*yuganaddha*, *AN 4.170*) are all fetters cut.',
      nuanceAndEdgeCases:
        'Early Nikāyas treat *samatha* and *vipassanā* as two qualities of a single developed mind (*MN 149*: "these two dhammas—samatha and vipassanā—occur yoked together"), NOT two incompatible meditation lineages.',
      argueAndTeachPlaybook:
        'Use AN 2.30 and MN 149 to undercut factional meditation wars.',
      linkedConceptIds: ['yuganaddha-four-path-modes', 'rupa-jhana-factors', 'anapanasati-sixteen-steps'],
      linkedSuiteIds: ['theravada-abhidhamma', 'buddhist-modernism-reform'],
      primarySource: 'AN 2.30 (Vijjābhāgiya); AN 4.170 (Yuganaddha); MN 149 (Mahāsaḷāyatanika)',
      recallAnchor: 'AN 2.30: Samatha → abandons rāga (*cetovimutti*); Vipassanā → abandons avijjā (*paññāvimutti*).',
    },
    {
      id: 'cetana-as-kamma',
      name: 'Cetanā as Kamma (Ethicization of Action, AN 6.63)',
      tier: 'Basic',
      subfield: 'kamma-cetana',
      definition:
        'The Buddha’s revolutionary definition in AN 6.63 (*Nibbedhika Sutta*): "It is intention (*cetanā*), monks, that I call kamma; having intended, one performs action through body, speech, and mind."',
      intuitiveAnalogy:
        'Software code vs. keystrokes: bodily and verbal acts are the printed output, while *cetanā* is the ethical algorithm executing behind them.',
      mechanism:
        'Because *cetanā* is shaped by the three wholesome or unwholesome roots (*alobha, adosa, amoha* vs. *lobha, dosa, moha*), moral quality tracks voluntary agency and motivational orientation rather than caste status, sacrificial slaughter, or accidental physical contact (*MN 56*).',
      nuanceAndEdgeCases:
        'Ethicizing kamma as *cetanā* does NOT mean physical outcomes are irrelevant: heedlessness (*pamāda*) and ignorance (*moha*) are themselves unwholesome mental factors, and MN 61 requires checking real-world harm before, during, and after acting.',
      argueAndTeachPlaybook:
        'Contrast AN 6.63 simultaneously with Vedic *karma* (ritual precision) and Jain *karma* (quasi-material particles sticking even to unintentional acts).',
      linkedConceptIds: ['fourfold-kamma-kukkuravatika', 'sivaka-anti-fatalism', 'rahulovada-mirror-reflection'],
      linkedSuiteIds: ['pre-buddhist-matrix', 'buddhavacana-nikayas', 'sautrantika-critique'],
      primarySource: 'AN 6.63 (Nibbedhika Sutta); MN 56 (Upāli Sutta)',
      recallAnchor: 'AN 6.63: *Cetanāhaṃ bhikkhave kammaṃ vadāmi*—Intention is the ethical core of action.',
    },
    {
      id: 'kalama-epistemic-criterion',
      name: 'Kesamutti / Kālāma Inquiry Criterion (AN 3.65)',
      tier: 'Basic',
      subfield: 'early-epistemology',
      definition:
        'The Buddha’s anti-dogmatic yet non-relativistic epistemic standard delivered to the Kālāmas: reject ten unreliable bases of certainty (hearsay, tradition, rumor, scripture, pure logic, inference, analogy, plausibility, bias, teacher prestige) and test doctrines by whether they increase or eliminate greed, hatred, and delusion under wise scrutiny.',
      intuitiveAnalogy:
        'Evaluating a medical claim not by who printed the poster or how poetic the slogan sounds, but by checking clinically whether the fever drops and healthy doctors confirm recovery.',
      mechanism:
        'Removing authoritarian shortcuts forces agents to test a teaching’s psychological and ethical fruits (*attanaṃ jāneyyātha*) in dialogue with communal wisdom (*viññū-garahita / viññū-pasattha*), yielding four "solaces" (*assāsa*) whether or not one yet knows post-mortem rebirth directly.',
      nuanceAndEdgeCases:
        'Note the famous "four solaces" at the end of AN 3.65 (often likened to a moral wager): even if there is no afterlife or karmic fruit, a person free of hate and harm lives happily *here and now*; and if there is an afterlife, they attain good rebirth.',
      argueAndTeachPlaybook:
        'Always teach the Kālāma criterion together with its second half (greed/hatred/delusion + *viññū*) and the four solaces—never as a one-line relativist slogan.',
      linkedConceptIds: ['canki-twelve-step-truth', 'vimamsaka-testing-the-teacher', 'ehipassiko-sanditthiko-qualifiers'],
      linkedSuiteIds: ['pramana-epistemology', 'ambedkar-navayana-liberation', 'analytic-buddhist-philosophy'],
      primarySource: 'AN 3.65 (Kesamutti / Kālāma Sutta)',
      recallAnchor: 'Reject 10 shortcuts → Test against Lobha/Dosa/Moha + Judgment of the Wise → 4 Solaces.',
    },
    {
      id: 'sigalovada-six-directions',
      name: 'Siṅgālovāda Civic & Household Ethics (DN 31)',
      tier: 'Basic',
      subfield: 'lay-civic-monastic-ethics',
      definition:
        'The "Lay Vinaya" (*gihi-vinaya*) in DN 31 replacing superstitious worship of six physical compass directions with ethical stewardship across six reciprocal relational networks: parents–children, teachers–students, spouses, friends, employers–workers, and laity–renunciants.',
      intuitiveAnalogy:
        'Turning a compass from empty sky-worship toward the six living relationships standing right around your dinner table and workplace.',
      mechanism:
        'Structured around avoiding the four defilements of action, the four biases (*chanda, dosa, moha, bhaya*), and six wealth-draining vices, DN 31 pairs each relationship with five reciprocal obligations—requiring employers to give fair wages, rest, bonuses, and medical care, and spouses to practice mutual fidelity and shared authority.',
      nuanceAndEdgeCases:
        'Notice the radical economic balance in DN 31’s household finance rule (echoing AN 4.61): divide income prudently (1 part for living expenses, 2 parts reinvested in livelihood, 1 part reserved for emergencies), proving early Buddhist lay ethics values prudent stewardship rather than reckless destitution.',
      argueAndTeachPlaybook:
        'Use DN 31’s employer–worker section and budget rule to dispel myths that early Buddhism lacked practical lay socio-economics.',
      linkedConceptIds: ['kutadanta-economic-dana', 'attupanayika-golden-rule', 'kalyanamitta-ethical-friendship'],
      linkedSuiteIds: ['engaged-buddhism-ecophilosophy', 'buddhist-modernism-reform'],
      primarySource: 'DN 31 (Siṅgālovāda / Sigālovāda Sutta); AN 8.54 (Dīghajāṇu)',
      recallAnchor: 'DN 31: 6 Directions = 6 Reciprocal Relationships (5 duties each way) + 4 Biases avoided.',
    },
    {
      id: 'four-stages-awakening',
      name: 'Cattāri Sāmaññaphalāni (Four Noble Stages of Awakening)',
      tier: 'Intermediate',
      subfield: 'soteriological-fruition',
      definition:
        'The four progressively deeper attainments of the noble community (*ariya-saṅgha*)—Stream-enterer (*Sotāpanna*), Once-returner (*Sakadāgāmī*), Non-returner (*Anāgāmī*), and *Arahant* (each split into path *magga* and fruition *phala*, making eight noble persons)—defined by sequential severance of the ten fetters.',
      intuitiveAnalogy:
        'Four stages of clearing an invasive forest: cutting the main taproot of delusion (Stream-entry), thinning the underbrush of passion/anger (Once-return), clearing the sense-sphere roots completely (Non-return), and uprooting even subtle airborne seeds (Arahantship).',
      mechanism:
        'In *AN 3.85–86*, Stream-enterers and Once-returners fulfill ethics while cultivating concentration and wisdom; Non-returners fulfill ethics and concentration; Arahants fulfill ethics, concentration, and wisdom completely.',
      nuanceAndEdgeCases:
        'Notice that all four stages are accessible in principle within the early community (including dedicated lay Stream-enterers, Once-returners, and Non-returners), though Arahantship ordinarily aligns with renunciant non-possession.',
      argueAndTeachPlaybook:
        'Present the four stages as a precise psychological progression (view-fetters → sense-affective fetters → subtle existence/conceit fetters), not mystical ranks.',
      linkedConceptIds: ['ten-samyojana-fetters', 'sotapanna-stream-entry-factors', 'anagami-non-returner-dynamics', 'ubhatobhaga-vs-panna-vimutta'],
      linkedSuiteIds: ['early-sectarianism', 'theravada-abhidhamma'],
      primarySource: 'DN 2; AN 3.85–86; AN 10.13; MN 70',
      recallAnchor: 'Sotāpanna (1–3) → Sakadāgāmī (4–5 weakened) → Anāgāmī (4–5 cut) → Arahant (6–10 cut).',
    },
  ],

  conceptualChains: [
    {
      id: 'chain-base-sila-to-nibbana',
      title: 'The Upanisā Causal Arc: From Ethics to Non-Remorse, Joy, Samādhi, Insight & Release',
      subfield: 'eightfold-path',
      arcSummary:
        'Unlike punitive guilt-driven ethics, AN 10.1–2 (Cetanākaraṇīya Suttas) traces an organic, joy-powered causal sequence from ethical restraint to liberation without needing forced willpower.',
      synthesisTakeaway:
        'Wholesome ethics naturally generates non-remorse, gladness, rapture, tranquility, happiness, concentration, seeing things as they are, disenchantment, dispassion, and liberation.',
      linkedConceptIds: ['ariyo-atthangiko-maggo', 'threefold-training-sikkha', 'rupa-jhana-factors'],
      steps: [
        {
          stepNumber: 1,
          label: 'Sīla → Avippaṭisāra (Non-Remorse)',
          thinkerOrText: 'AN 10.1–2 (Kimatthiya / Cetanākaraṇīya)',
          claim:
            'Wholesome ethical conduct (*kusala sīla*) needs no wish "may non-remorse arise"—non-remorse arises naturally from clean conduct.',
          transitionWhy:
            'An untroubled conscience removes baseline emotional friction.',
        },
        {
          stepNumber: 2,
          label: 'Avippaṭisāra → Pāmojja → Pīti → Passaddhi → Sukha',
          thinkerOrText: 'AN 10.1–2; SN 12.23 (Upanisā Sutta)',
          claim:
            'Non-remorse naturally blossoms into gladness (*pāmojja*), which sparks rapture (*pīti*), bodily tranquility (*passaddhi*), and happiness (*sukha*).',
          transitionWhy:
            'Happiness is the proximate condition (*upanisā*) for effortless unification of mind.',
        },
        {
          stepNumber: 3,
          label: 'Sukha → Samādhi → Yathābhūtañāṇadassana',
          thinkerOrText: 'AN 10.1–2',
          claim:
            'A happy mind naturally concentrates (*samādhi*), and a concentrated mind sees and knows reality as it actually is.',
          transitionWhy:
            'Clear seeing strips away illusory permanence and desirability.',
        },
        {
          stepNumber: 4,
          label: 'Yathābhūtañāṇadassana → Nibbidā → Virāga → Vimutti',
          thinkerOrText: 'AN 10.1–2',
          claim:
            'Direct knowledge naturally generates disenchantment (*nibbidā*), fading of lust (*virāga*), and knowledge-and-vision of liberation.',
          transitionWhy:
            'Awakening unfolds lawfully by conditionality (*dhammatā*), not brute strain.',
        },
      ],
    },
    {
      id: 'chain-base-papanca-interception',
      title: 'How Satipaṭṭhāna & Vedanānupassanā Intercept Papañca (MN 18 ↔ MN 10)',
      subfield: 'satipatthana-anapanasati',
      arcSummary:
        'Linking the Madhupiṇḍika Sutta’s cognitive-escalation chain (MN 18) with Satipaṭṭhāna’s observation of feeling (MN 10) and SN 36.6’s two darts.',
      synthesisTakeaway:
        'Mindfulness intervenes right between sensory contact/feeling and conceptual proliferation (*papañca*), preventing a neutral sensory event from hijacking agency.',
      linkedConceptIds: ['satipatthana-four-foundations', 'vedananupassana-affective-tone', 'papanca-conceptual-proliferation'],
      steps: [
        {
          stepNumber: 1,
          label: 'Sensory Meeting & Contact',
          thinkerOrText: 'MN 18 (Madhupiṇḍika Sutta)',
          claim:
            'Dependent on eye and visible form, eye-consciousness arises; the convergence of the three is contact (*phassa*).',
          transitionWhy:
            'Up to contact, no "I" or story has yet arisen.',
        },
        {
          stepNumber: 2,
          label: 'Feeling (Vedanā) as Fork in the Road',
          thinkerOrText: 'MN 18; MN 10; SN 36.6',
          claim:
            'Conditioned by contact arises pleasant, painful, or neutral feeling; untrained perception (*saññā*) immediately feeds discursive thought (*vitakka*) and proliferation (*papañca*).',
          transitionWhy:
            'If unobserved, *vedanā* triggers the second dart of craving, conceit, and reactive narratives.',
        },
        {
          stepNumber: 3,
          label: 'Mindful Interception at Vedanā & Saññā',
          thinkerOrText: 'MN 10 (Vedanānupassanā); Ud 1.10 (Bāhiya)',
          claim:
            'Discerning "I feel a pleasant/painful feeling" without ownership (*satimā sampajāno*) fulfills Bāhiya’s maxim: "in the seen, just the seen."',
          transitionWhy:
            'Without ego-identification, discursive *vitakka* receives no fuel to spin into *papañca*.',
        },
        {
          stepNumber: 4,
          label: 'Non-Delight & Cessation of Underlying Tendencies',
          thinkerOrText: 'MN 18; MN 148 (Chachakka)',
          claim:
            'Finding nothing to delight in, welcome, or hold onto across the six sense-spheres brings underlying tendencies (*anusayas*) to end.',
          transitionWhy:
            'Sensory life continues clearly without generating *saṃsāric* bondage.',
        },
      ],
    },
    {
      id: 'chain-base-sila-jhana-vijja',
      title: 'Gradual Training Sequence (Anupubba-sikkhā) in DN 2 Sāmaññaphala',
      subfield: 'soteriological-fruition',
      arcSummary:
        'King Ajātasattu’s question about visible fruits of contemplative life receives the classic Dīgha Nikāya progressive training blueprint from hearing Dhamma to destruction of taints.',
      synthesisTakeaway:
        'Early Buddhist praxis integrates ethical purification, sensory guarding, contentment, hindrance-removal, four jhānas, and triple liberating knowledge into one continuous visible arc.',
      linkedConceptIds: ['five-nivaranas-hindrances', 'rupa-jhana-factors', 'four-stages-awakening'],
      steps: [
        {
          stepNumber: 1,
          label: 'Confidence, Renunciation & Ethical Purification (Sīla)',
          thinkerOrText: 'DN 2 (Sāmaññaphala Sutta)',
          claim:
            'Hearing the Tathāgata’s teaching inspires confidence; adopting noble ethics frees the practitioner from danger like a safely guarded king.',
          transitionWhy:
            'Ethical safety creates the psychological bandwidth to guard the sense doors.',
        },
        {
          stepNumber: 2,
          label: 'Sense-Restraint, Mindfulness-Clear-Comprehension & Contentment',
          thinkerOrText: 'DN 2',
          claim:
            'Guarding eye, ear, nose, tongue, body, and mind prevents greed and grief from flooding in; contentment lightens life like a bird flying with only its wings.',
          transitionWhy:
            'Simplified external appetite enables sustained seclusion.',
        },
        {
          stepNumber: 3,
          label: 'Abandoning Five Hindrances & Entering Four Jhānas',
          thinkerOrText: 'DN 2',
          claim:
            'Like escaping debt, illness, prison, slavery, and a dangerous desert, abandoning the five hindrances ushers in the four radiant *rūpa jhānas*.',
          transitionWhy:
            'The fourth jhāna renders the mind supple, malleable, bright, and imperturbable.',
        },
        {
          stepNumber: 4,
          label: 'Directing Mind to Knowledge & Destruction of Āsavas',
          thinkerOrText: 'DN 2',
          claim:
            'Directing the concentrated mind to insight, the practitioner directly knows the Four Noble Truths and realizes destruction of taints (*āsavakkhaya*) right here and now.',
          transitionWhy:
            'Fulfilling the king’s demand for an undeniable visible fruit (*sandiṭṭhika sāmaññaphala*).',
        },
      ],
    },
  ],

  argumentReconstructions: [
    {
      id: 'arg-base-an10-joy-not-willpower',
      title: 'Argument That Concentration Arises Naturally from Non-Remorse & Joy Rather Than Force',
      subfield: 'eightfold-path',
      proponent: 'Gotama Buddha (AN 10.1–2 Cetanākaraṇīya)',
      sourceWork: 'Aṅguttara Nikāya 10.1–2; Saṃyutta Nikāya 12.23',
      premises: [
        'P1: Moral conduct (*sīla*) eliminates guilt and interpersonal remorse (*avippaṭisāra*) without requiring a separate act of willpower.',
        'P2: A mind free of remorse naturally gives rise to gladness, rapture, bodily tranquility, and happiness (*sukha*).',
        'P3: A happy, tranquil mind settles naturally into unification (*samādhi*), which enables seeing reality as it is.',
      ],
      bridgeRule: 'Causal Sufficiency of Natural Conditions (*Dhammatā*): Proper antecedents produce subsequent mental states lawfully.',
      conclusion:
        'Right Concentration is not achieved by aggressive mental clamping; it is the natural psychological fruit of ethical integrity and gladness.',
      steelmanVersion:
        'Willpower (*viriya*) is needed upstream to restrain unwholesome speech and action and abandon hindrances; once those wholesome conditions stand in place, *samādhi* coalesces effortlessly.',
      classicObjection:
        'If concentration arises "without needing an act of will," why does the Eightfold Path include Right Effort (*sammā-vāyāma*)?',
      counterReply:
        'Effort (*vāyāma*) applies to cultivating ethics, guarding the senses, and stepping out of hindrances—NOT to forcing *samādhi* directly once joy and tranquility are already ripe, just as a farmer irrigates and weeds so the crop grows by itself.',
      seminarDebateMove:
        'Cite AN 10.2’s refrain (*na cetanāya karaṇīyaṃ*—"no need for an extra wish") alongside Soṇa’s lute (*AN 6.55*) to expose over-efforting traps.',
      teachingAnalogy:
        'You cannot force yourself to fall asleep by clenching your fists; you darken the room, lie down quietly (*sīla* and seclusion), and sleep arrives naturally.',
    },
    {
      id: 'arg-base-mn72-fire-extinguished',
      title: 'Argument That Post-Mortem Existential Predicates Fail for an Awakened Being (MN 72)',
      subfield: 'early-epistemology',
      proponent: 'Gotama Buddha (MN 72 Aggivacchagotta)',
      sourceWork: 'Majjhima Nikāya 72',
      premises: [
        'P1: A fire is defined, tracked, and located solely in dependence on its fuel (grass and sticks); when the fuel runs out, asking "did the fire go north, south, east, or west?" commits a presupposition failure.',
        'P2: Similarly, any personal designation ("reborn / not reborn / both / neither") presupposes attachment (*upādāna*) to one or more of the five aggregates (*rūpa, vedanā, saññā, saṅkhārā, viññāṇa*).',
        'P3: In an awakened Tathāgata, every aggregate-fuel through which one could designate a localized being has been uprooted without remainder.',
      ],
      bridgeRule: 'Semantic Applicability Principle: Predications require their referential fuel-conditions; absent fuel, the fourfold grid does not apply (*na upeti*).',
      conclusion:
        'All four metaphysical answers ("exists / does not exist / both / neither after death") fail for the liberated Tathāgata—who is "deep, immeasurable, hard to fathom like the great ocean."',
      steelmanVersion:
        'This is neither annihilationism (since "does not exist" is equally rejected) nor eternalism (since "exists" is rejected); it exposes the linguistic mistake of treating liberation as a substance moving to another address.',
      classicObjection:
        'Doesn’t calling the Tathāgata "deep like the ocean" smuggle back an ineffable eternal ātman beyond the aggregates?',
      counterReply:
        'No: in MN 72 the Buddha explicitly checks every aggregate ("any form by which one might designate him is abandoned") and rejects *upapajjati* ("is reborn/continues"). "Deep like the ocean" means unmeasurable by fuel-based categories, not a hidden cosmic Self.',
      seminarDebateMove:
        'Notice that fire in ancient Indian physics did not "vanish into nothingness"; it reverted to an unmanifest, unbound state (*anidassana*)—so "extinguished" meant *unbound from fuel*, refuting crude nihilism too.',
      teachingAnalogy:
        'Asking "where did the flame go after the candle burned out?" or "where did the fist go when you opened your hand?"—the noun depended on a temporary configuration.',
    },
    {
      id: 'arg-base-sn557-empathy-without-self',
      title: 'Argument Grounding Universal Non-Harm Ethics Without a Metaphysical Soul (SN 55.7)',
      subfield: 'lay-civic-monastic-ethics',
      proponent: 'Gotama Buddha (SN 55.7 Veḷudvāreyya; Dhp 129–130)',
      sourceWork: 'Saṃyutta Nikāya 55.7; Dhammapada 129–130',
      premises: [
        'P1: Each sentient being directly knows that they recoil from violence, theft, betrayal, and harsh speech because these produce painful feeling (*dukkha-vedanā*).',
        'P2: Using oneself as the comparison (*attūpanāyika*), one recognizes that identical vulnerability to pain and desire for ease operates in other beings.',
        'P3: Moral restraint requires only shared sensitivity to *vedanā* and intentional non-harm (*cetanā*), not belief in an eternal metaphysical *ātman*.',
      ],
      bridgeRule: 'Phenomenological Reciprocity Principle: Shared capacity for suffering suffices to universalize ethical obligations.',
      conclusion:
        'Anattā does not undermine universal morality; instead, shared vulnerability to *dukkha* grounds a threefold civic-ethical commitment (abstain, encourage abstention, praise abstention).',
      steelmanVersion:
        'In fact, dropping a rigid ego-boundary (*sakkāya-diṭṭhi*) removes the principal motive for prioritizing "my group/soul" over other suffering beings.',
      classicObjection:
        'If there is no enduring self (*anattā*), why shouldn’t an egoist inflict pain on others as long as it feels pleasant to the present momentary stream?',
      counterReply:
        'First, SN 55.7 appeals to rational reciprocity and observable karmic conditioning (*AN 6.63*, *MN 61*: harming others coarsens one’s own intentional stream and invites retaliation/remorse). Second, suffering is bad *wherever it occurs*, not merely when labeled "mine"—an insight *anattā* strengthens rather than weakens.',
      seminarDebateMove:
        'Compare *attūpanāyika* directly with Parfitian/Sidgwickian impersonality: you don’t need a metaphysical soul to recognize pain across town is just as real as pain in your own tooth.',
      teachingAnalogy:
        'If two rooms in one house share thin walls, you don’t need them to be "one eternal room" to know that setting fire next door endangers both.',
    },
  ],

  operationalAnalysis: {
    id: 'proto-base-satipatthana-vipassana',
    title: 'Satipaṭṭhāna–Vipassanā Clinical Observation Protocol (MN 10 + SN 36.6)',
    subfield: 'satipatthana-anapanasati',
    purpose:
      'Step-by-step phenomenological procedure for intercepting craving and reactivity in real time by grounding awareness in body, isolating hedonic feeling (*vedanā*), naming mind-state, and applying Dhamma-diagnostic frames.',
    steps: [
      {
        phase: '1. Posture & Somatic Anchor (Kāyānupassanā)',
        operation:
          'Drop narrative speculation and register raw bodily posture, breath length, and physical tension (*ātāpī sampajāno satimā*).',
        edgeCaseFailure:
          'Remaining trapped in abstract thought stories while ignoring somatic tightness.',
      },
      {
        phase: '2. First-Dart / Second-Dart Separation (Vedanānupassanā)',
        operation:
          'Identify the bare hedonic tone (pleasant, painful, or neutral) separately from the reactive story ("I hate this / I must hold onto this"), cutting off the second dart (*SN 36.6*).',
        edgeCaseFailure:
          'Mistaking subtle pleasant calm for liberation or ignoring neutral feeling’s latent ignorance.',
      },
      {
        phase: '3. Mind-State & Hindrance Diagnosis (Citta & Dhammānupassanā)',
        operation:
          'Recognize neutrally whether greed, aversion, or one of the five hindrances is present, investigate its arising condition (*āhāra*), and apply the balancing *bojjhaṅga* (*SN 46.53*).',
        edgeCaseFailure:
          'Turning observation into moral self-condemnation ("I’m bad for feeling angry") or passive voyeurism.',
      },
      {
        phase: '4. Impermanence & Non-Clinging Refrain',
        operation:
          'Observe the arising and fading nature (*samudaya-vaya*) internally and externally until awareness rests independent, clinging to nothing (*anissito*).',
        edgeCaseFailure:
          'Appropriating insight itself into spiritual pride ("I’m such an advanced meditator").',
      },
    ],
    workedCase: {
      scenario:
        'A student receives harsh public criticism during a seminar and feels heat rising in the chest, accompanied by an urge to lash back sarcastically.',
      diagnosis:
        'First dart: auditory contact + unpleasant *vedanā* + sympathetic chest heat (*kāya*). Second dart: ego-protective *papañca* ("They humiliated *me*!") fueling *vyāpāda* (ill-will). Protocol response: note chest heat (*kāya*), label unpleasant *vedanā* without ownership, spot *vyāpāda* hindrance (*dhammānupassanā*), withhold harsh speech (*sammā-vācā*), and watch the wave peak and subside without retaliation.',
    },
    applyInDebateOrTeaching:
      'Turns MN 10 from an archaic list into a reproducible cognitive-affective de-escalation tool.',
  },

  wisdomOutline: [
    'The Noble Eightfold Path is a team of eight living limbs steered continuously by Right View, Right Effort, and Right Mindfulness (*MN 117*).',
    'Ethics is not a joyless tax paid for enlightenment; in *AN 10.2*, clean conduct naturally flowers into non-remorse, gladness, tranquility, and effortless concentration.',
    'Mindfulness (*sati*) is incomplete without ardency (*ātāpī*) and clear comprehension (*sampajañña*)—clarity with ethical backbone.',
    'You cannot dodge the first arrow of bodily pain, yet *vedanānupassanā* disarms the second arrow of mental agony (*SN 36.6*).',
    'Defining *kamma* as *cetanā* (*AN 6.63*) puts moral responsibility squarely inside reachable human agency—while *SN 36.21* forbids blaming every illness or tragedy on past karma.',
    'The Kālāma Sutta frees inquiry from dogma without surrendering to relativism: test every teaching by whether greed, hatred, and delusion shrink in real life.',
    'Household reciprocity (*DN 31*), anti-poverty statecraft (*DN 5*), and elected kingship (*DN 27*) reveal that dependent origination governs economies and societies as deeply as minds.',
    'Awakening unfolds in lawful layers: Stream-entry shatters belief in a permanent self, Non-return ends sensual craving and anger, and Arahantship washes out even the faint scent of "I am."',
  ],

  connectionsAndPatterns: {
    recurringPatterns: [
      {
        name: 'Middle Way Avoidance of Twin Extremes',
        subfield: 'eightfold-path',
        mechanics:
          'Across ethics, meditation, epistemology, and metaphysics, the Buddha steers between twin symmetric traps: indulgence vs. self-mortification (*SN 56.11*), fatalism vs. nihilism (*SN 36.21 / AN 3.61*), dogmatism vs. relativism (*AN 3.65 / MN 95*), and eternalism vs. annihilationism (*MN 72*).',
        canonicalExamples: ['SN 56.11', 'AN 3.61', 'MN 95', 'MN 72'],
        recognitionCue: 'Any pair of opposite errors diagnosed as sharing a common attachment to self or extremes.',
        teachingHook: 'Frame the Middle Way as a principled structural method, never wishy-washy compromise.',
        linkedConceptIds: ['ariyo-atthangiko-maggo', 'avyakata-pragmatic-epistemology', 'sivaka-anti-fatalism'],
      },
      {
        name: 'Conditioned Tools vs. Unconditioned Goal',
        subfield: 'samatha-vipassana-jhana',
        mechanics:
          'Practices such as ethical precepts, *rūpa jhānas*, *arūpa* spheres, and *brahmavihāras* are praised as indispensable vehicles (*raft simile*, *MN 22*) yet critiqued whenever mistaken for final nibbāna.',
        canonicalExamples: ['MN 22 (raft simile)', 'MN 26', 'MN 52 (Aṭṭhakanāgara)', 'MN 97'],
        recognitionCue: 'Explicit praise of an attainment followed by "this is conditioned (*saṅkhata*)—let go even of this."',
        teachingHook: 'Prevents both spiritual materialism and reckless anti-practice shortcuts.',
        linkedConceptIds: ['samatha-vipassana-coupling', 'arupa-ayatanas-formless-spheres', 'silabbata-vs-ariyakanta-sila'],
      },
      {
        name: 'Psychological Root-Tracing (Mūla / Āhāra Analysis)',
        subfield: 'kamma-cetana',
        mechanics:
          'Rather than merely forbidding surface symptoms, the Nikāyas trace behavior to its motivational roots (*lobha, dosa, moha*) and cognitive nutriments (*āhāra* of hindrances vs. awakening factors).',
        canonicalExamples: ['AN 6.63', 'SN 46.51', 'MN 2 (Sabbāsava)'],
        recognitionCue: 'Diagnostic language asking "what feeds (*āhāra*) and what starves (*anāhāra*) this mental state?"',
        teachingHook: 'Links Buddhist meditation and ethics to modern cognitive-ecological thinking.',
        linkedConceptIds: ['cetana-as-kamma', 'five-nivaranas-hindrances', 'yoniso-manasikara-wise-attention'],
      },
      {
        name: 'Ethical Demystification of Hierarchy & Ritual',
        subfield: 'lay-civic-monastic-ethics',
        mechanics:
          'External birth-rank, blood sacrifice, and directional worship are systematically replaced by verifiable conduct (*kamma/dhamma*), mutual care, and non-harm.',
        canonicalExamples: ['DN 5', 'DN 13', 'DN 27', 'DN 31'],
        recognitionCue: 'A Brahmin priest or traditionalist asks how to perform a ritual and receives an ethical/social redefinition.',
        teachingHook: 'Reveals the quiet social revolution embedded inside early Buddhist dialogues.',
        linkedConceptIds: ['sigalovada-six-directions', 'kutadanta-economic-dana', 'agganna-social-contract-irony'],
      },
    ],
    crossConnections: [
      {
        targetSuiteId: 'buddhavacana-nikayas',
        targetSuiteTitle: 'Buddhavacana & Nikāya–Āgama Core',
        bridgeConcept: 'Doctrinal Core Operationalized in Praxis',
        structuralParallel:
          'Four Noble Truths, *anattā*, and *paṭiccasamuppāda* from Suite 02 serve as the diagnostic engine driving Suite 03’s *satipaṭṭhāna*, *jhāna*, and *kamma* disciplines.',
        keyContrast:
          'Suite 02 establishes *what* dukkha and conditionality are; Suite 03 maps *how* to train body, feeling, mind, ethics, and inquiry to end dukkha.',
        teachingBridge:
          'Show how the Fourth Noble Truth (*magga*) unfolds into the entire architecture of Suite 03.',
      },
      {
        targetSuiteId: 'theravada-abhidhamma',
        targetSuiteTitle: 'Theravāda Abhidhamma & Vibhajjavāda',
        bridgeConcept: 'From Nikāya Meditation Maps to Visuddhimagga Scholasticism',
        structuralParallel:
          'MN 111 (*Anupada*) and AN 4.170 provide the canonical blueprint for Abhidhamma factor-lists and Buddhaghosa’s *Visuddhimagga* triad (*sīla–samādhi–paññā*).',
        keyContrast:
          'Nikāya praxis preserves flexible pluralism (*AN 4.170*), whereas Abhidhamma/Visuddhimagga systematize strict *cittavīthi* moments, *nimittas*, and fixed insight stages.',
        teachingBridge:
          'Compare *MN 10* and *Visuddhimagga* to track how oral meditative phenomenology matured into systematic psychology.',
      },
      {
        targetSuiteId: 'engaged-buddhism-ecophilosophy',
        targetSuiteTitle: 'Engaged Buddhism, Peace Ethics & Eco-Dharma',
        bridgeConcept: 'Canonical Precedents for Structural & Ecological Ethics',
        structuralParallel:
          'DN 5 (poverty as root of banditry), DN 31 (worker protections), DN 26 (welfare neglect breeding violence), and *Karaṇīyamettā* (*Sn 1.8*) directly inspire modern Engaged Buddhist social critique.',
        keyContrast:
          'Modern Engaged Buddhism explicitly addresses industrial capitalism, ecological crisis, and structural racism, whereas Nikāya texts frame systemic remedies within agrarian monarchy and personal *sīla*.',
        teachingBridge:
          'Ground contemporary Engaged Buddhism firmly in DN 5, DN 26, and DN 31 against critics who call social engagement "Western invention."',
      },
    ],
  },

  keyDistractors: [
    {
      id: 'dist-base-8-linear',
      trapName: 'Eightfold Path as Rigid Linear Sequence',
      subfield: 'eightfold-path',
      severity: 'Classic',
      confusedPair: 'Numerical listing (1→8) vs. reciprocal cybernetic conditioning (*MN 117*)',
      whySmartLearnersFallForIt:
        'Numbered lists naturally invite readers to treat step 1 as finished before step 2 begins, and *sīla–samādhi–paññā* reinforces a staircase image.',
      exactDistinction:
        'MN 117 shows Right View, Right Effort, and Right Mindfulness operate simultaneously inside every ethical factor, while AN 10.2 shows clean ethics feeds concentration, which refines wisdom, which purifies ethics further.',
      primarySourceDisproof: 'MN 117 (Mahācattārīsaka Sutta); DN 4 (Soṇadaṇḍa Sutta)',
      quickDiagnosticTest: 'Check whether Right View precedes Right Speech or only follows Right Concentration—in MN 117, it does both at different levels.',
      argueToExposeIt:
        'Quote DN 4: "Wisdom is purified by virtue, and virtue is purified by wisdom; where one is, the other is."',
    },
    {
      id: 'dist-base-bare-attention',
      trapName: 'Satipaṭṭhāna as Amoral "Bare Attention"',
      subfield: 'satipatthana-anapanasati',
      severity: 'Classic',
      confusedPair: 'Value-neutral relaxation vs. *ātāpī-sampajāno-satimā* ethical vigilance (*MN 10*)',
      whySmartLearnersFallForIt:
        'Modern secular meditation popularized "non-judgmental awareness," sounding like non-aversion.',
      exactDistinction:
        'MN 10 integrates *sati* with ardency (*ātāpī*), evaluative clear comprehension (*sampajañña*), active attenuation of greed/grief, and abandonment of the five hindrances.',
      primarySourceDisproof: 'MN 10 (Satipaṭṭhāna Sutta); MN 117',
      quickDiagnosticTest: 'Ask whether *sati* distinguishes wholesome from unwholesome states. In MN 117, yes.',
      argueToExposeIt:
        'Show that non-reactivity to pain (*vedanānupassanā*) is paired with active discernment (*sampajañña*)—never moral indifference.',
    },
    {
      id: 'dist-base-jhana-nibbana',
      trapName: 'Mistaking Deep Jhāna or Arūpa Absorption for Nibbāna',
      subfield: 'samatha-vipassana-jhana',
      severity: 'Subtle',
      confusedPair: 'Temporary conditioned stillness (*saṅkhata*) vs. irreversible fetter-uprooting (*āsavakkhaya*)',
      whySmartLearnersFallForIt:
        'Forfeiting discursive thought and sensory turmoil in *jhāna* or *ākiñcaññāyatana* feels utterly peaceful and ego-quiet.',
      exactDistinction:
        'MN 26 and MN 111 explicitly warn that *rūpa* and *arūpa* absorptions remain conditioned formations; only pairing them with *vipassanā* insight into impermanence and non-self cuts the fetters permanently.',
      primarySourceDisproof: 'MN 26 (Ariyapariyesanā); MN 111 (Anupada); MN 52',
      quickDiagnosticTest: 'Ask: "Do latent tendencies (*anusayas*) remain after emerging from an *arūpa* sphere without insight?" Yes.',
      argueToExposeIt:
        'Point to Gotama leaving Āḷāra Kālāma and Uddaka Rāmaputta precisely because *arūpa* attainments leave one bound to return.',
    },
    {
      id: 'dist-base-kamma-fatalism',
      trapName: 'Reading Buddhist Kamma as Total Determinism',
      subfield: 'kamma-cetana',
      severity: 'Classic',
      confusedPair: 'Multi-factor conditioned agency (*AN 6.63 + SN 36.21*) vs. *pubbekatahetuvāda*',
      whySmartLearnersFallForIt:
        'Popular usage treats "karma" as inescapable cosmic fate explaining every illness or misfortune.',
      exactDistinction:
        'The Buddha explicitly rejected *pubbekatahetuvāda* (*AN 3.61*, *MN 101*) and taught in *SN 36.21* that seven of eight causes of feeling are physiological, environmental, or external—not past kamma.',
      primarySourceDisproof: 'SN 36.21 (Sīvaka Sutta); AN 3.61 (Titthāyatana)',
      quickDiagnosticTest: 'Ask: "Can an innocent person suffer from external assault or viral illness without past-life guilt?" SN 36.21 says yes.',
      argueToExposeIt:
        'Cite SN 36.21 directly: claiming every feeling is past-karma-caused "goes beyond personal knowledge and worldly consensus."',
    },
    {
      id: 'dist-base-kalama-anything-goes',
      trapName: 'Weaponizing Kālāma Sutta as "Whatever Feels True to Me"',
      subfield: 'early-epistemology',
      severity: 'Classic',
      confusedPair: 'Critical ethical empiricism (*AN 3.65*) vs. ungrounded subjectivism',
      whySmartLearnersFallForIt:
        'Selective quoting drops everything after "know for yourselves."',
      exactDistinction:
        'AN 3.65 immediately demands testing claims against greed, hatred, delusion, real-world harm, and the judgment of the wise (*viññū*), reinforced by MN 95’s *saccānurakkhaṇā* discipline.',
      primarySourceDisproof: 'AN 3.65 (Kesamutti / Kālāma Sutta); MN 95 (Caṅkī)',
      quickDiagnosticTest: 'Check if the reading cites *lobha, dosa, moha* and *viññū*; if omitted, it is a distortion.',
      argueToExposeIt:
        'Read the Kālāma refrain aloud: "When you know for yourselves: these things are unwholesome, censured by the wise, lead to harm..."',
    },
    {
      id: 'dist-base-sotapanna-arahant-collapse',
      trapName: 'Collapsing Stream-Entry into Full Ego-Extinction (or vice versa)',
      subfield: 'soteriological-fruition',
      severity: 'Lethal',
      confusedPair: 'Abandoning *sakkāya-diṭṭhi* (*Sotāpanna*) vs. uprooting *kāma-rāga/vyāpāda* (*Anāgāmī*) & *asmimāna* (*Arahant*)',
      whySmartLearnersFallForIt:
        'Seeing *anattā* sounds total, leading readers to assume Stream-enterers never feel anger, desire, or "I am" habits.',
      exactDistinction:
        'Stream-entry destroys *sakkāya-diṭṭhi*, *vicikicchā*, and *sīlabbata-parāmāsa* (Fetters 1–3); *kāma-rāga* and *vyāpāda* only cease permanently at Non-Return (Fetters 4–5); and subtle *asmimāna* persists until Arahantship (*SN 22.89*).',
      primarySourceDisproof: 'AN 10.13 (Saṃyojana); SN 22.89 (Khemaka); AN 3.85–86',
      quickDiagnosticTest: 'Locate the specific Fetter number (1–3 vs. 4–5 vs. 6–10) before diagnosing a stage.',
      argueToExposeIt:
        'Show how *SN 22.89* resolves the gap cleanly via the soap-scent metaphor.',
    },
  ],

  questions: [
    {
      id: 'ebp-q001',
      number: 1,
      tier: 'Basic',
      subfield: 'eightfold-path',
      topic: 'Threefold Training Grouping',
      sourceAnchor: 'MN 44 (Cūḷavedalla Sutta)',
      stem: 'According to Bhikkhunī Dhammadinnā in the Cūḷavedalla Sutta (MN 44), how do the eight factors of the Noble Eightfold Path map onto the Threefold Training (tisikkhā)?',
      options: [
        'Right Speech, Action, and Livelihood belong to sīla; Right Effort, Mindfulness, and Concentration to samādhi; Right View and Intention to paññā.',
        'Right View and Speech belong to sīla; Action, Livelihood, and Effort to samādhi; Mindfulness, Concentration, and Intention to paññā.',
        'Right Effort belongs to sīla alongside Speech and Action; Mindfulness belongs to paññā alongside View.',
        'Only the first seven factors fall under the Threefold Training, while Right Concentration stands outside it.',
      ],
      correctIndex: 0,
      correctExplanation:
        'In MN 44, Dhammadinnā groups Speech, Action, and Livelihood under the aggregate of virtue (sīlakkhandha); Effort, Mindfulness, and Concentration under concentration (samādhikkhandha); and View and Intention under wisdom (paññākkhandha).',
      teachingTakeaway:
        'Notice that Right Effort and Right Mindfulness sit inside the samādhi group, showing meditation is active regulatory awareness, not blank trance.',
      distractorAnalysis: {
        1: {
          trapName: 'Scrambled Factor Allocation',
          whyTempting: 'Students forget that Right View opens the path numerically, so they sometimes try to group View with Speech.',
          refutation: 'MN 44 explicitly assigns *sammā-diṭṭhi* and *sammā-saṅkappa* to *paññākkhandha*.',
        },
        2: {
          trapName: 'Effort-as-Ethics / Mindfulness-as-Wisdom Misalignment',
          whyTempting: 'Effort sounds moral and mindfulness sounds cognitive, tempting readers to shift them out of *samādhi*.',
          refutation: 'MN 44 places *vāyāma*, *sati*, and *samādhi* together in *samādhikkhandha*.',
        },
        3: {
          trapName: 'Exclusion of Samādhi',
          whyTempting: 'Confuses the exclusion of *sammā-ñāṇa* and *sammā-vimutti* (added in MN 117) with Right Concentration.',
          refutation: 'Right Concentration is the core of *samādhikkhandha*; only the two Arahant fruition factors exceed the eightfold list.',
        },
      },
    },
    {
      id: 'ebp-q002',
      number: 2,
      tier: 'Intermediate',
      subfield: 'eightfold-path',
      topic: 'Forerunner Role of Right View',
      sourceAnchor: 'MN 117 (Mahācattārīsaka Sutta)',
      stem: 'In the Mahācattārīsaka Sutta (MN 117), which three path factors continuously "circle around and follow" (anuparidhāvanti) each ethical and cognitive factor from Right View through Right Livelihood?',
      options: [
        'Right Speech, Right Action, and Right Livelihood',
        'Right View, Right Effort, and Right Mindfulness',
        'Right Intention, Right Concentration, and Right Liberation',
        'Right Mindfulness, Right Concentration, and Right Knowledge',
      ],
      correctIndex: 1,
      correctExplanation:
        'MN 117 repeatedly states that for each factor (Right View, Intention, Speech, Action, Livelihood), three factors run alongside it: Right View (recognizing wrong vs. right), Right Effort (abandoning wrong, cultivating right), and Right Mindfulness (sustaining the transition).',
      teachingTakeaway:
        'The Eightfold Path operates as a cybernetic steering trio (*diṭṭhi–vāyāma–sati*) rather than isolated sequential grades.',
      distractorAnalysis: {
        0: {
          trapName: 'Moral-Triad Conflation',
          whyTempting: 'Speech, Action, and Livelihood form a familiar trio (*sīla*), leading readers to pick them by pattern recognition.',
          refutation: 'In MN 117, Speech, Action, and Livelihood are the factors *being steered* by View, Effort, and Mindfulness.',
        },
        2: {
          trapName: 'Fruition-Factor Intrusion',
          whyTempting: 'Right Knowledge and Liberation appear prominently in MN 117 as the 9th and 10th factors.',
          refutation: 'Right Liberation crowns the tenfold Arahant path; it is not the active steering loop accompanying livelihood or speech.',
        },
        3: {
          trapName: 'Samādhi-Substitution Error',
          whyTempting: 'Since Mindfulness and Concentration sit together in MN 44, learners assume Concentration replaces Effort in the loop.',
          refutation: 'Right Concentration is the *unified outcome* supported by the seven requisites (*satta parikkhārā*), not one of the three circling steering factors.',
        },
      },
    },
    {
      id: 'ebp-q003',
      number: 3,
      tier: 'Advanced',
      subfield: 'eightfold-path',
      topic: 'Sāsava vs. Anāsava Bifurcation',
      sourceAnchor: 'MN 117 (Mahācattārīsaka Sutta)',
      stem: 'How does MN 117 distinguish the two levels of Right View (sammā-diṭṭhi) rather than collapsing all correct belief into a single category?',
      options: [
        'As monastic Right View reserved for bhikkhus versus lay Right View restricted to generosity',
        'As tainted/meritorious Right View affirming kamma and rebirth (sāsava, puññabhāgiya) versus noble, taintless, supramundane Right View directly seeing the path (anāsava, lokuttara)',
        'As purely intellectual belief in anattā versus complete refusal to hold any propositions at all',
        'As belief in past-life determinism versus rejection of rebirth in favor of secular ethics',
      ],
      correctIndex: 1,
      correctExplanation:
        'MN 117 explicitly bifurcates Right View (and Intention, Speech, Action, Livelihood) into a mundane tier "affected by taints, partaking of merit, ripening in the acquisitions" (*sāsavā puññabhāgiyā upadhivepakkā*) and a noble, taintless, supramundane path tier (*ariyā anāsavā lokuttarā maggaṅgā*).',
      teachingTakeaway:
        'Mundane Right View steers wholesome saṃsāric action; supramundane Right View is wisdom directly penetrating the Four Noble Truths.',
      distractorAnalysis: {
        0: {
          trapName: 'Status-Based Segregation',
          whyTempting: 'Learners often map "mundane vs. supramundane" falsely onto "layperson vs. monk."',
          refutation: 'Lay Stream-enterers possess supramundane Right View, while unawakened monastics may still operate at the *sāsava* tier.',
        },
        2: {
          trapName: 'Radical Anti-Propositional Projection',
          whyTempting: 'Projects later *Prāsaṅgika* or Zen non-view slogans anachronistically onto MN 117.',
          refutation: 'MN 117 defines supramundane Right View positively as wisdom (*paññā*), faculty of wisdom, and investigation of dhammas on the noble path.',
        },
        3: {
          trapName: 'Modernist Secularization',
          whyTempting: 'Reflects contemporary attempts to strip rebirth from Right View.',
          refutation: 'Mundane Right View in MN 117 explicitly affirms fruit of good/bad kamma, this world and other worlds, and awakened teachers.',
        },
      },
    },
    {
      id: 'ebp-q004',
      number: 4,
      tier: 'Expert',
      subfield: 'eightfold-path',
      topic: 'Tenfold Path of the Arahant',
      sourceAnchor: 'MN 117; AN 10.103–122',
      stem: 'Why does MN 117 expand the path from eight factors to ten factors—adding sammā-ñāṇa and sammā-vimutti—when describing the consummate one (asekha)?',
      options: [
        'Because the Arahant replaces ethical precepts with two mystical powers beyond morality',
        'To distinguish the trainee’s eightfold path of cultivation from the Arahant’s consummated knowledge and liberation, guarding against counterfeit releases (micchā-vimutti)',
        'Because Right Concentration was considered too elementary for advanced practitioners and needed replacement',
        'To accommodate Mahāyāna bodhisattva stages alongside early Nikāya arhatship',
      ],
      correctIndex: 1,
      correctExplanation:
        'MN 117 contrasts twenty dark factors (culminating in *micchā-ñāṇa* and *micchā-vimutti*) with twenty bright factors culminating in *sammā-ñāṇa* (Right Knowledge) and *sammā-vimutti* (Right Liberation): the trainee (*sekha*) possesses eight factors; the *asekha* (Arahant) possesses ten.',
      teachingTakeaway:
        'Even liberation has an epistemic standard in MN 117: *sammā-vimutti* stands explicitly contrasted with counterfeit *micchā-vimutti*.',
      distractorAnalysis: {
        0: {
          trapName: 'Antinomian Transcendence Error',
          whyTempting: 'Some traditions treat awakening as "beyond good and evil" in a way that drops ethical factors.',
          refutation: 'The Arahant *retains* all eight preceding factors while adding Right Knowledge and Right Liberation.',
        },
        2: {
          trapName: 'Replacement of Samādhi',
          whyTempting: 'Assumes higher stages discard earlier ones like training wheels.',
          refutation: 'Factors 9 and 10 are *added* to the eight (*aṭṭhaṅga-samannāgato sekho, dasaṅga-samannāgato arahā*), not substituted for factor 8.',
        },
        3: {
          trapName: 'Chronological Anachronism',
          whyTempting: 'Conflates the tenfold Arahant factors with the later Mahāyāna ten *bhūmis* (stages of a Bodhisattva).',
          refutation: 'MN 117’s *dasaṅga* refers strictly to the Arahant (*asekha*) within early Nikāya taxonomy.',
        },
      },
    },
    {
      id: 'ebp-q005',
      number: 5,
      tier: 'Basic',
      subfield: 'eightfold-path',
      topic: 'Spiritual Friendship as the Whole Path',
      sourceAnchor: 'SN 45.2 (Upaḍḍha Sutta)',
      stem: 'When Ānanda tells the Buddha that admirable spiritual friendship (kalyāṇamittatā) seems to be half of the holy life, how does the Buddha correct him in SN 45.2?',
      options: [
        'He replies it is less than a tenth, since liberation is strictly solitary.',
        'He replies it is not half, but the entirety (sakalam eva) of the holy life, because through a good friend one develops the Noble Eightfold Path.',
        'He confirms it is exactly half, while meditation alone supplies the other half.',
        'He advises abandoning all companions to prevent emotional attachment.',
      ],
      correctIndex: 1,
      correctExplanation:
        'In SN 45.2, the Buddha says: "Not so, Ānanda! Admirableness of friendship is the *entirety* of the holy life," explaining that even he himself acts as the spiritual friend by relying on whom beings cultivate the Noble Eightfold Path.',
      teachingTakeaway:
        'Early Buddhism is deeply relational in its pedagogy (*kalyāṇamitta*), even while each practitioner must personally walk the path.',
      distractorAnalysis: {
        0: {
          trapName: 'Lone-Ascetic Caricature',
          whyTempting: 'Texts praising forest solitude (e.g., Sn 1.3 *Khaggavisāṇa*) tempt readers to think community is irrelevant.',
          refutation: 'Even solitude is framed around avoiding *foolish* companions; *SN 45.2* calls *kalyāṇamittatā* the whole holy life.',
        },
        2: {
          trapName: 'Ānanda’s Uncorrected Proposal',
          whyTempting: 'Ānanda himself initially proposes "half the holy life," which students misremember as the Buddha’s conclusion.',
          refutation: 'The narrative point of SN 45.2 is specifically the Buddha’s emphatic correction of Ānanda’s understatement.',
        },
        3: {
          trapName: 'Attachment-Phobia',
          whyTempting: 'Confuses unwise sensual attachment with wholesome ethical/spiritual friendship.',
          refutation: 'The Buddha explicitly identifies himself as the archetypal *kalyāṇamitta* leading beings to freedom from birth and aging.',
        },
      },
    },
    {
      id: 'ebp-q006',
      number: 6,
      tier: 'Intermediate',
      subfield: 'eightfold-path',
      topic: 'Calibrating Right Effort',
      sourceAnchor: 'AN 6.55 (Soṇa Sutta); MN 20',
      stem: 'What principle does the Buddha teach the overly zealous monk Soṇa Koḷivisa through the simile of the lute (vīṇā) in AN 6.55?',
      options: [
        'Musical instruments should be avoided because aesthetic pleasure feeds sensual desire.',
        'Just as a lute sounds true neither when strings are overly taut nor overly slack, energy (viriya) must be balanced evenly with calm and the other faculties.',
        'Maximum physical austerity guarantees rapid stream-entry regardless of mental tension.',
        'Concentration arises solely from relaxing all effort completely.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Soṇa walked meditation until his feet bled without attaining liberation; the Buddha asked about Soṇa’s former skill with the lute and showed that excessive energy leads to restlessness (*uddhacca*), while slackness leads to laziness (*kosajja*), requiring balanced tuning (*vīriya-samatā*).',
      teachingTakeaway:
        'Right Effort (*sammā-vāyāma*) is calibrated energy, never brute self-punishment.',
      distractorAnalysis: {
        0: {
          trapName: 'Literalist Precept Distortion',
          whyTempting: 'Novice/monastic precepts forbid entertainment, so learners assume the lute is mentioned only to condemn music.',
          refutation: 'The Buddha invokes Soṇa’s musical expertise approvingly as an exact pedagogical model for meditative faculty balance.',
        },
        2: {
          trapName: 'Self-Mortification Relapse',
          whyTempting: 'Mistakes heroic ascetic endurance for Right Effort.',
          refutation: 'Soṇa’s bleeding-feet exertion is the very failure the Buddha diagnoses as over-tightened strings.',
        },
        3: {
          trapName: 'Slackness Fallacy',
          whyTempting: 'Overcorrects against strain by assuming no effort is needed.',
          refutation: 'The Buddha explicitly rejects overly loose strings (*atisiṭhila*) equally with overly tight ones (*accāraddha*).',
        },
      },
    },
    {
      id: 'ebp-q007',
      number: 7,
      tier: 'Intermediate',
      subfield: 'eightfold-path',
      topic: 'Managing Unwholesome Thoughts',
      sourceAnchor: 'MN 20 (Vitakkasaṇṭhāna Sutta)',
      stem: 'In MN 20 (Vitakkasaṇṭhāna Sutta), when substituting wholesome thoughts, reflecting on danger, ignoring, and tracing causal origins all fail to stop a persistent unwholesome thought, what is the fifth and strictly last-resort step?',
      options: [
        'Immediately abandon meditation and perform penance before the Saṅgha',
        'Clenching teeth and pressing tongue to palate, forcefully restraining and crushing mind with mind',
        'Suppressing breath indefinitely until fainting occurs',
        'Indulging the thought fully until its energy exhausts itself naturally',
      ],
      correctIndex: 1,
      correctExplanation:
        'MN 20 lays out a five-step escalation ladder: (1) replace with a wholesome sign, (2) examine danger, (3) turn attention away/ignore, (4) relax/trace the thought’s formation-conditioning, and (5) only if still unsubdued, clench teeth, press tongue to roof of mouth, and forcefully subdue unwholesome mind with wholesome mind.',
      teachingTakeaway:
        'Forceful mental restraint is explicitly reserved as an emergency fifth resort—never the default first step of Buddhist meditation.',
      distractorAnalysis: {
        0: {
          trapName: 'Vinaya Confession Conflation',
          whyTempting: 'Confuses mental thought-management with monastic rule-transgression procedures.',
          refutation: 'Mere mental thoughts are not Vinaya offenses requiring Saṅgha penance; MN 20 prescribes internal cognitive strategies.',
        },
        2: {
          trapName: 'Bodhisatta Self-Mortification Error',
          whyTempting: 'Echoes the pre-awakening breath-stopping austerities described in MN 36.',
          refutation: 'The Buddha explicitly rejected breath-suffocation austerities in MN 36 as painful and fruitless.',
        },
        3: {
          trapName: 'Catharsis / Permissive Indulgence',
          whyTempting: 'Resonates with modern pop-psychological advice to "act out or indulge impulses so they pass."',
          refutation: 'In MN 19 (*Dvedhāvitakka*), whatever one repeatedly thinks and ponders becomes the inclination of the mind—indulging unwholesome thought strengthens the habit.',
        },
      },
    },
    {
      id: 'ebp-q008',
      number: 8,
      tier: 'Basic',
      subfield: 'satipatthana-anapanasati',
      topic: 'Satipaṭṭhāna Cognitive Qualities',
      sourceAnchor: 'MN 10 (Satipaṭṭhāna Sutta)',
      stem: 'In the opening formula of MN 10, which three qualities characterize how a practitioner contemplates body, feelings, mind, and dhammas while subduing worldly greed and grief?',
      options: [
        'Detached, passive, and non-conceptual',
        'Ardent (ātāpī), clearly comprehending (sampajāno), and mindful (satimā)',
        'Joyful, absorbed, and clairvoyant',
        'Silent, motionless, and breath-suppressed',
      ],
      correctIndex: 1,
      correctExplanation:
        'Every single foundation in MN 10 uses the fixed triad *ātāpī sampajāno satimā vineyya loke abhijjhā-domanassaṃ*—"ardent, clearly comprehending, and mindful, having removed greed and distress regarding the world."',
      teachingTakeaway:
        'This canonical triad refutes claims that early Buddhist mindfulness is sleepy, passive, or ethically neutral.',
      distractorAnalysis: {
        0: {
          trapName: 'Secular Bare-Attention Backprojection',
          whyTempting: 'Sounds like contemporary non-judgmental relaxation instruction.',
          refutation: 'Missing *ātāpī* (diligent energy) and *sampajañña* (situational discernment) strips out two-thirds of MN 10’s formula.',
        },
        2: {
          trapName: 'Abhiññā / Jhāna Substitution',
          whyTempting: 'Confuses preliminary satipaṭṭhāna stance with higher knowledges or third-jhāna factors.',
          refutation: 'Clairvoyance is never a requirement of satipaṭṭhāna; *ātāpī sampajāno satimā* is the invariable refrain.',
        },
        3: {
          trapName: 'Ascetic Immobility Stereotype',
          whyTempting: 'Picture of rigid cross-legged sitting only.',
          refutation: 'MN 10 explicitly applies *sampajañña* to walking, standing, sitting, lying down, eating, speaking, and keeping silent.',
        },
      },
    },
    {
      id: 'ebp-q009',
      number: 9,
      tier: 'Intermediate',
      subfield: 'satipatthana-anapanasati',
      topic: 'Four Tetrads of Ānāpānasati',
      sourceAnchor: 'MN 118 (Ānāpānasati Sutta)',
      stem: 'In the Ānāpānasati Sutta (MN 118), what are the exact four contemplations of the fourth and final tetrad of breathing awareness?',
      options: [
        'Loving-kindness, compassion, empathetic joy, and equanimity',
        'Impermanence (anicca), fading away (virāga), cessation (nirodha), and relinquishment (paṭinissagga)',
        'Long breath, short breath, whole breath-body, and calming bodily formation',
        'Infinite space, infinite consciousness, nothingness, and neither-perception-nor-non-perception',
      ],
      correctIndex: 1,
      correctExplanation:
        'Steps 13–16 of MN 118 correspond to *dhammānupassanā*: breathing in/out contemplating impermanence (*aniccānupassī*), fading away of passion (*virāgānupassī*), cessation (*nirodhānupassī*), and relinquishment (*paṭinissaggānupassī*).',
      teachingTakeaway:
        'In MN 118, insight into impermanence and letting go is woven directly into the breath, not bolted on afterward.',
      distractorAnalysis: {
        0: {
          trapName: 'Brahmavihāra Substitution',
          whyTempting: 'Four famous ethical-meditative terms that learners frequently swap with other fourfold lists.',
          refutation: 'The *brahmavihāras* are a distinct fourfold practice (*DN 13*, *MN 7*), not the fourth tetrad of MN 118.',
        },
        2: {
          trapName: 'First-Tetrad Confusion',
          whyTempting: 'These are indeed MN 118 steps—specifically steps 1 through 4!',
          refutation: 'Long, short, whole-body, and calming bodily formation constitute the *first* tetrad (*kāyānupassanā*), whereas the fourth tetrad is *dhammānupassanā*.',
        },
        3: {
          trapName: 'Arūpa-Āyatana Intrusion',
          whyTempting: 'Four famous progressive meditative realms.',
          refutation: 'MN 118 leads breath awareness directly through the four satipaṭṭhānas and seven *bojjhaṅgas* to liberation without requiring the *arūpa* spheres.',
        },
      },
    },
    {
      id: 'ebp-q010',
      number: 10,
      tier: 'Advanced',
      subfield: 'satipatthana-anapanasati',
      topic: 'Satipaṭṭhāna Refrain Purpose',
      sourceAnchor: 'MN 10 (Satipaṭṭhāna Sutta)',
      stem: 'What is the explicit cognitive and soteriological result stated in the recurring refrain after each exercise in MN 10 ("mindfulness that \'there is a body\' is established in him...")?',
      options: [
        'To remember all past lifetimes across ninety-one cosmic eons',
        'Just to the extent necessary for bare knowledge and remembrance, so he abides independent and clings to nothing in the world',
        'To achieve total cessation of bodily sensation while walking and speaking',
        'To merge individual consciousness into a universal cosmic mind',
      ],
      correctIndex: 1,
      correctExplanation:
        'MN 10’s refrain specifies: *ñāṇamattāya paṭissatimattāya, anissito ca viharati, na ca kiñci loke upādiyati*—"simply for the sake of knowledge and mindfulness; and he abides independent, not clinging to anything in the world."',
      teachingTakeaway:
        'Non-clinging (*anupādāna*) and phenomenological de-appropriation—not metaphysical merger or psychic recall—form the constant aim of every MN 10 exercise.',
      distractorAnalysis: {
        0: {
          trapName: 'Pubbenivāsānussati Conflation',
          whyTempting: 'Past-life recollection is one of the *tevijjā* knowledges following fourth jhāna in DN 2.',
          refutation: 'MN 10’s refrain aims directly at non-clinging insight, never past-life recall.',
        },
        2: {
          trapName: 'Sensory-Shutdown Error',
          whyTempting: 'Misreads "there is a body" as shutting down somatic feeling.',
          refutation: 'The exercise specifically relies on clear awareness of postures, breaths, and feelings—dropping *ownership*, not sensation.',
        },
        3: {
          trapName: 'Upaniṣadic Merger Projection',
          whyTempting: 'Sounds elevated and "non-dual" to readers projecting Advaita/Upaniṣadic tropes.',
          refutation: 'Early Buddhism rejects cosmic-Self merger; *anissito* means psychologically independent of craving-support.',
        },
      },
    },
    {
      id: 'ebp-q011',
      number: 11,
      tier: 'Intermediate',
      subfield: 'satipatthana-anapanasati',
      topic: 'Two Darts at Vedanā',
      sourceAnchor: 'SN 36.6 (Sallatha Sutta)',
      stem: 'In the Sallatha Sutta (SN 36.6), what distinguishes the instructed noble disciple from the uninstructed worldling when struck by painful bodily feeling?',
      options: [
        'The noble disciple feels neither physical pain nor mental grief because their body becomes anesthetized in jhāna.',
        'The noble disciple experiences one dart—bodily pain—without piercing themselves with the second dart of mental sorrow, resistance, and craving for sensual escape.',
        'The noble disciple suppresses the pain by thinking exclusively of future heavenly rewards.',
        'The noble disciple experiences only the mental dart because physical pain is purely illusory.',
      ],
      correctIndex: 1,
      correctExplanation:
        'In SN 36.6, the uninstructed worldling suffers two darts (bodily pain + mental grief/resistance, activating latent aversion and craving for pleasant distraction), whereas the noble disciple feels only the single bodily dart without grieving or resisting (*na socati na kilamati*).',
      teachingTakeaway:
        'Awakening eliminates existential suffering (*second dart*), not biological nociception (*first dart*).',
      distractorAnalysis: {
        0: {
          trapName: 'Physical Immunity Myth',
          whyTempting: 'Students assume ending *dukkha* means feeling zero physical discomfort.',
          refutation: 'SN 36.6 explicitly states the noble disciple *does* feel the first bodily dart (*kāyikaṃ dukkhaṃ vedanaṃ vediyati*).',
        },
        2: {
          trapName: 'Sensual-Escape Trap',
          whyTempting: 'Sounds like positive reframing.',
          refutation: 'SN 36.6 actually diagnoses *seeking delight in sensual pleasure as an escape from pain* as a primary fault of the untrained worldling!',
        },
        3: {
          trapName: 'Docetic / Illusionist Error',
          whyTempting: 'Treats physical pain as unreal.',
          refutation: 'Early Buddhism affirms real conditioned bodily pain while showing mental anguish is an added *saṅkhāra*.',
        },
      },
    },
    {
      id: 'ebp-q012',
      number: 12,
      tier: 'Advanced',
      subfield: 'satipatthana-anapanasati',
      topic: 'Balancing the Seven Awakening Factors',
      sourceAnchor: 'SN 46.53 (Aggi Sutta)',
      stem: 'According to SN 46.53 (Aggi Sutta), if a meditator’s mind is currently sluggish and drowsy (līna), which trio of Awakening Factors (bojjhaṅgas) is untimely to cultivate and which trio is timely?',
      options: [
        'Untimely: investigation, energy, rapture. Timely: tranquility, concentration, equanimity.',
        'Untimely: tranquility, concentration, equanimity. Timely: investigation of dhammas (dhammavicaya), energy (viriya), and rapture (pīti).',
        'Untimely: mindfulness (sati) and energy. Timely: equanimity only.',
        'All seven awakening factors should always be pushed equally regardless of mental state.',
      ],
      correctIndex: 1,
      correctExplanation:
        'SN 46.53 compares a sluggish mind to a small fire needing dry kindling: tranquility (*passaddhi*), concentration (*samādhi*), and equanimity (*upekkhā*) are untimely because they deepen dullness, whereas investigation (*dhammavicaya*), energy (*viriya*), and rapture (*pīti*) rouse clarity.',
      teachingTakeaway:
        'The *bojjhaṅgas* form two opposing functional triads (3 arousers vs. 3 calmers) regulated by *sati*—useful in every situation.',
      distractorAnalysis: {
        0: {
          trapName: 'Inverted Prescription',
          whyTempting: 'Applies the correct remedy for an *agitated* mind to a *sluggish* mind.',
          refutation: 'SN 46.53 likens calming factors on a sluggish mind to tossing wet grass and water onto a dying ember.',
        },
        2: {
          trapName: 'Exclusion of Sati',
          whyTempting: 'Forgets mindfulness’s universal balancing role.',
          refutation: 'SN 46.53 explicitly declares *sati* "always useful" (*sabbatthikā*) in every mental state.',
        },
        3: {
          trapName: 'One-Size-Fits-All Dogmatism',
          whyTempting: 'Assumes wholesome factors can never be mistimed.',
          refutation: 'The entire point of SN 46.53 is that even wholesome awakening factors become counterproductive if mismatched to mental energy.',
        },
      },
    },
    {
      id: 'ebp-q013',
      number: 13,
      tier: 'Basic',
      subfield: 'satipatthana-anapanasati',
      topic: 'Dhammānupassanā Contents',
      sourceAnchor: 'MN 10 (Satipaṭṭhāna Sutta)',
      stem: 'Which five structural categories comprise the fourth foundation of mindfulness (dhammānupassanā) in MN 10 and DN 22?',
      options: [
        'Five Precepts, Four Brahmavihāras, Eight Jhānas, Ten Perfections, and Six Realms',
        'Five Hindrances, Five Aggregates of Clinging, Six Internal/External Sense-Bases, Seven Awakening Factors, and Four Noble Truths',
        'Four Elements, Nine Charnel-Ground Contemplations, Four Postures, and Three Feelings',
        'Three Jewels, Five Spiritual Powers, Four Right Efforts, and Twelve Links of Dependent Origination',
      ],
      correctIndex: 1,
      correctExplanation:
        'MN 10’s *dhammānupassanā* systematically inspects experience through: (1) Five Hindrances (*nīvaraṇāni*), (2) Five Aggregates (*upādānakkhandhā*), (3) Six Sense-Bases and fetters (*āyatanāni*), (4) Seven Awakening Factors (*bojjhaṅgā*), and (5) Four Noble Truths (*ariyasaccāni*).',
      teachingTakeaway:
        '*Dhammānupassanā* is not vague "watching thoughts"—it trains the mind to read reality directly through core Buddhist diagnostic frameworks.',
      distractorAnalysis: {
        0: {
          trapName: 'Cross-Genre List Mixing',
          whyTempting: 'Lists authentic Buddhist categories from ethics and cosmology.',
          refutation: 'Ten Perfections (*pāramī*) belong mainly to Jātaka/commentarial literature, not MN 10’s fourth foundation.',
        },
        2: {
          trapName: 'Kāya & Vedanā Overlap',
          whyTempting: 'Contains genuine MN 10 sections!',
          refutation: 'Four Elements, Charnel-Grounds, and Four Postures belong to *kāyānupassanā*; Three Feelings belong to *vedanānupassanā*.',
        },
        3: {
          trapName: 'Canonical Substitution',
          whyTempting: 'Contains genuine *bodhipakkhiya* and *paṭiccasamuppāda* sets.',
          refutation: 'While consonant with Nikāya doctrine, these are not the five subsections enumerated inside *dhammānupassanā* of MN 10/DN 22.',
        },
      },
    },
    {
      id: 'ebp-q014',
      number: 14,
      tier: 'Basic',
      subfield: 'samatha-vipassana-jhana',
      topic: 'Transition from First to Second Jhāna',
      sourceAnchor: 'DN 2; MN 111; SN 36.11',
      stem: 'Which pair of jhāna factors subsides as the meditator transitions from the first rūpa jhāna into the second rūpa jhāna?',
      options: [
        'Pīti (rapture) and sukha (pleasure)',
        'Vitakka (initial application) and vicāra (sustained examination)',
        'Upekkhā (equanimity) and sati (mindfulness)',
        'Ekaggatā (one-pointedness) and pasaddhi (tranquility)',
      ],
      correctIndex: 1,
      correctExplanation:
        'With the stilling of *vitakka* and *vicāra*, the meditator enters the second jhāna characterized by internal confidence (*ajjhattaṃ sampasādanaṃ*), mental unification (*cetaso ekodibhāvaṃ*), and *pīti* and *sukha* born of concentration (*samādhijaṃ*).',
      teachingTakeaway:
        'Second jhāna is called "noble silence" (*ariyo tuṇhībhāvo*, SN 21.1) precisely because *vitakka-vicāra* quiet down.',
      distractorAnalysis: {
        0: {
          trapName: 'Off-by-One Jhāna Shift',
          whyTempting: 'Both *pīti* and *sukha* are key jhāna hedonic factors.',
          refutation: '*Pīti* fades moving into the *third* jhāna, and *sukha* fades moving into the *fourth* jhāna; both remain in the second.',
        },
        2: {
          trapName: 'Fourth-Jhāna Factor Misplacement',
          whyTempting: 'Associates equanimity-mindfulness with meditative quieting.',
          refutation: '*Upekkhā* and *sati* culminate in the third and fourth jhānas—they do not subside in the second.',
        },
        3: {
          trapName: 'Unification Inversion',
          whyTempting: 'Learners sometimes forget unification strengthens rather than fades.',
          refutation: 'Unification (*ekodibhāva / ekaggatā*) intensifies in the second jhāna once *vitakka-vicāra* cease.',
        },
      },
    },
    {
      id: 'ebp-q015',
      number: 15,
      tier: 'Intermediate',
      subfield: 'samatha-vipassana-jhana',
      topic: 'Distinguishing Pīti and Sukha',
      sourceAnchor: 'DN 2; MN 111; Visuddhimagga IV',
      stem: 'How do early Buddhist psychology and classical commentarial analysis distinguish jhānic rapture (pīti) from bliss/ease (sukha)?',
      options: [
        'Pīti is physical pleasure in the limbs; sukha is purely intellectual satisfaction.',
        'Pīti is an energizing, thrilling delight (a volitional formation, saṅkhāra) that fades in the third jhāna, whereas sukha is calm affective ease (vedanā) remaining into the third jhāna.',
        'Pīti occurs only in formless spheres; sukha occurs only in sense-sphere generosity.',
        'They are exact Pāli synonyms used purely for rhythmic prose repetition.',
      ],
      correctIndex: 1,
      correctExplanation:
        'In MN 111 and Abhidhamma psychology, *pīti* (thrilling interest/rapture, belonging to *saṅkhārakkhandha*) energizes first and second jhāna before fading due to its subtle stirring quality, leaving calm *sukha* (*vedanākkhandha*) in the third jhāna.',
      teachingTakeaway:
        'Spotting the oasis is *pīti*; drinking and bathing in the cool water is *sukha*.',
      distractorAnalysis: {
        0: {
          trapName: 'Body-vs.-Mind Dualism',
          whyTempting: 'People assume *pīti* is mental and *sukha* is bodily or vice versa.',
          refutation: 'Both have bodily permeation in jhāna (*DN 2* similes), yet technically *pīti* is a *saṅkhāra* (interest/delight) and *sukha* is *vedanā* (pleasant feeling).',
        },
        2: {
          trapName: 'Realm Inversion',
          whyTempting: 'Assumes higher means more intense rapture.',
          refutation: 'Neither *pīti* nor coarse *sukha* persists in the fourth jhāna or *arūpa* spheres, which rest in equanimity.',
        },
        3: {
          trapName: 'Synonym Dismissal',
          whyTempting: 'The Nikāyas frequently use near-synonymous pairs (*peyyāla* style).',
          refutation: 'If they were mere synonyms, the third jhāna formula could not explicitly specify "with the fading away of *pīti*... he experiences *sukha* with the body."',
        },
      },
    },
    {
      id: 'ebp-q016',
      number: 16,
      tier: 'Advanced',
      subfield: 'samatha-vipassana-jhana',
      topic: 'Four Coupling Modes of Calm & Insight',
      sourceAnchor: 'AN 4.170 (Yuganaddha Sutta)',
      stem: 'In AN 4.170 (Yuganaddha Sutta), what happens in the fourth path mode after a practitioner’s mind is seized by "agitation regarding the Dhamma" (dhammuddhacca)?',
      options: [
        'They are permanently disqualified from Arahantship and must return to lay life.',
        'There comes an occasion when their mind settles internally, calms down, unifies, and concentrates, and the path arises cutting the fetters.',
        'They bypass concentration entirely and attain Arahantship solely through philosophical debate.',
        'They enter involuntary nirodha-samāpatti for seven days before waking as a Sotāpanna.',
      ],
      correctIndex: 1,
      correctExplanation:
        'In AN 4.170’s fourth mode, when a practitioner’s mind is gripped by *dhammuddhacca* (restlessness/excitement amid intense insight phenomena), there comes a time when the mind settles internally, becomes unified and concentrated (*samādhiyati*), and the supramundane path arises.',
      teachingTakeaway:
        'Even in AN 4.170’s fourth mode, *samādhi* still occurs prior to fetter-destruction—showing calm and insight converge in liberation.',
      distractorAnalysis: {
        0: {
          trapName: 'Permanent-Disqualification Error',
          whyTempting: '*Uddhacca* is a hindrance and fetter, so students assume experiencing it disqualifies one.',
          refutation: 'Ānanda presents this explicitly as the *fourth valid pathway* by which monks and nuns declare Arahantship.',
        },
        2: {
          trapName: 'Anti-Samādhi Dry-Insight Projection',
          whyTempting: 'Reads mode 4 as proving concentration never occurs.',
          refutation: 'AN 4.170 explicitly uses the verbs *ajjhattaṃ yeva cittaṃ santiṭṭhati sannisīdati ekodi hoti samādhiyati*—"unifies and concentrates"!',
        },
        3: {
          trapName: 'Nirodha-Duration Confusion',
          whyTempting: 'Mixes *dhammuddhacca* with advanced cessation narratives.',
          refutation: '*Nirodha-samāpatti* is accessible only to Anāgāmīs and Arahants who have already mastered all eight attainments.',
        },
      },
    },
    {
      id: 'ebp-q017',
      number: 17,
      tier: 'Expert',
      subfield: 'samatha-vipassana-jhana',
      topic: 'Cessation vs. Death',
      sourceAnchor: 'MN 43 (Mahāvedalla) & MN 44 (Cūḷavedalla)',
      stem: 'According to Sāriputta (MN 43) and Dhammadinnā (MN 44), how does a practitioner in the cessation of perception and feeling (nirodha-samāpatti) differ physiologically and functionally from a corpse?',
      options: [
        'In cessation, mental formations remain active while only bodily formations cease; in death, all three cease.',
        'In both, bodily, verbal, and mental formations have ceased; however, in cessation vitality (āyu) is not exhausted, heat (usmā) has not subsided, and sense faculties remain clear and intact.',
        'A corpse retains bodily heat for three days, whereas cessation turns the body ice-cold while consciousness floats above it.',
        'There is no observable physiological difference; only an Arahant’s clairvoyance can tell them apart.',
      ],
      correctIndex: 1,
      correctExplanation:
        'MN 43 and MN 44 both specify identically: in both a corpse and a monk in *saññāvedayitanirodha*, bodily (breathing), verbal (*vitakka-vicāra*), and mental (*saññā-vedanā*) formations have ceased—yet in cessation *āyu* (vitality) is unexhausted, *usmā* (bodily heat) remains, and *indriyāni vippasannāni* (sense faculties stay bright/intact).',
      teachingTakeaway:
        'Early Buddhist texts draw a crisp naturalistic differential diagnosis between contemplative cessation and biological death.',
      distractorAnalysis: {
        0: {
          trapName: 'Half-Cessation Confusion',
          whyTempting: 'Students forget *saññāvedayitanirodha* suspends mental formations too.',
          refutation: 'MN 44 explicitly states *kāyasaṅkhārā, vacīsaṅkhārā, cittasaṅkhārā* have ALL ceased in cessation—just as in death.',
        },
        2: {
          trapName: 'Astral-Projection Intrusion',
          whyTempting: 'Blends popular out-of-body tropes with deep samādhi.',
          refutation: 'No floating consciousness is posited; perception and feeling genuinely cease temporarily while life-heat persists.',
        },
        3: {
          trapName: 'Mystical Indistinguishability',
          whyTempting: 'Assumes cessation is indistinguishable externally.',
          refutation: 'Heat (*usmā*) and intact bright faculties (*indriyāni vippasannāni*) are directly observable criteria in MN 43/44.',
        },
      },
    },
    {
      id: 'ebp-q018',
      number: 18,
      tier: 'Advanced',
      subfield: 'samatha-vipassana-jhana',
      topic: 'Vipassanā Inside Jhāna',
      sourceAnchor: 'MN 111 (Anupada Sutta)',
      stem: 'What distinctive contemplative capacity of Sāriputta does the Anupada Sutta (MN 111) demonstrate across the rūpa jhānas and arūpa spheres?',
      options: [
        'Total suspension of all cognitive awareness so no mental phenomena could be noted until days afterward',
        'Discerning individual mental factors (contact, feeling, perception, volition, consciousness, zeal, energy, equanimity) one by one as they arose, persisted, and subsided within each absorption',
        'Bypassing all four rūpa jhānas directly into infinite consciousness',
        'Using jhāna strictly to communicate with Vedic deities in the Brahmā realm',
      ],
      correctIndex: 1,
      correctExplanation:
        'In MN 111, Sāriputta practices *anupada-dhamma-vipassanā*—seeing each constituent factor inside every absorption (from first jhāna through *ākiñcaññāyatana*) clearly as known in its arising, presence, and passing away without clinging.',
      teachingTakeaway:
        'MN 111 refutes the myth that *jhāna* is a blind trance incompatible with analytical *vipassanā*.',
      distractorAnalysis: {
        0: {
          trapName: 'Post-Hoc Retrospection Only',
          whyTempting: 'Later Visuddhimagga practice often emphasizes reviewing jhāna factors *after* emerging.',
          refutation: 'While later manuals highlight post-jhāna review, MN 111 explicitly states these factors were known to Sāriputta as they occurred (*viditā uppajjanti, viditā upaṭṭhahanti, viditā abbhatthaṃ gacchanti*).',
        },
        2: {
          trapName: 'Skipping Rūpa Jhānas',
          whyTempting: 'Assumes formless states can bypass form-absorptions.',
          refutation: 'MN 111 walks strictly sequentially through first, second, third, and fourth *rūpa jhānas* before the *arūpa* spheres.',
        },
        3: {
          trapName: 'Devotional Cosmology Redirect',
          whyTempting: 'Associates jhāna with rebirth in Brahmā worlds (*AN 4.123*).',
          refutation: 'MN 111 uses jhāna factors strictly for non-clinging insight into impermanence.',
        },
      },
    },
    {
      id: 'ebp-q019',
      number: 19,
      tier: 'Basic',
      subfield: 'samatha-vipassana-jhana',
      topic: 'Five Hindrances Similes',
      sourceAnchor: 'DN 2 (Sāmaññaphala); SN 46.55 (Saṅgārava)',
      stem: 'In SN 46.55 (Saṅgārava Sutta), the five hindrances obstructing self-knowledge and mental clarity are compared to five distortions in a bowl of water. Which pairing correctly matches hindrance to water image?',
      options: [
        'Sensual desire = dyed water; ill-will = boiling water; sloth-and-torpor = mossy water; restlessness-and-remorse = wind-rippled water; doubt = muddy water in the dark',
        'Sensual desire = muddy water; ill-will = mossy water; sloth-and-torpor = boiling water; restlessness = frozen ice; doubt = empty bowl',
        'Sensual desire = boiling water; ill-will = dyed water; sloth-and-torpor = wind-rippled water; doubt = clear spring',
        'Ill-will = wind-rippled water; restlessness = mossy water; doubt = boiling water',
      ],
      correctIndex: 0,
      correctExplanation:
        'SN 46.55 maps: *kāmacchanda* (sensual desire) = water mixed with dye/lac; *vyāpāda* (ill-will) = water heated and boiling; *thīna-middha* (sloth-torpor) = water overgrown with moss/algae; *uddhacca-kukkucca* (restlessness-remorse) = wind-stirred rippling water; *vicikicchā* (doubt) = turbid, muddy water placed in the dark.',
      teachingTakeaway:
        'The water-bowl similes capture the exact phenomenology of each hindrance: attraction stains, anger boils, inertia stagnates, agitation ripples, and doubt clouds.',
      distractorAnalysis: {
        1: {
          trapName: 'Swapped Dye and Mud',
          whyTempting: 'Both dye and mud obscure transparency.',
          refutation: 'Dye conveys alluring coloration (desire), whereas muddy darkness conveys confusion/obscurity (doubt).',
        },
        2: {
          trapName: 'Swapped Boiling and Dye',
          whyTempting: 'Both desire and anger feel "hot" colloquially.',
          refutation: 'In SN 46.55, boiling/steaming unmistakably belongs to *vyāpāda* (ill-will), while colorful dye belongs to sensual lust.',
        },
        3: {
          trapName: 'Wind-vs.-Moss Swap',
          whyTempting: 'Mixes up kinetic agitation with stagnant inertia.',
          refutation: 'Wind-ripples mirror restless agitation (*uddhacca*); stagnant moss mirrors sluggish torpor (*thīna-middha*).',
        },
      },
    },
    {
      id: 'ebp-q020',
      number: 20,
      tier: 'Expert',
      subfield: 'samatha-vipassana-jhana',
      topic: 'Progressive Quieting Across Nine Stations',
      sourceAnchor: 'SN 36.11 (Rahogata Sutta); AN 9.31',
      stem: 'According to the progressive cessation (anupubba-nirodha) sequence in SN 36.11 and AN 9.31, which physical process ceases specifically upon entering the fourth rūpa jhāna?',
      options: [
        'Speech (vācā)',
        'In-and-out breathing (assāsa-passāsa)',
        'All tactile consciousness of the five aggregates',
        'Vitality (āyu) and bodily heat (usmā)',
      ],
      correctIndex: 1,
      correctExplanation:
        'SN 36.11 maps progressive quieting: speech ceases in 1st jhāna, *vitakka-vicāra* in 2nd, *pīti* in 3rd, and in-and-out breathing (*assāsa-passāsa*) ceases in the 4th jhāna.',
      teachingTakeaway:
        'Because breath is the "bodily formation" (*kāyasaṅkhāra*, MN 44), its quieting in the 4th jhāna marks deep somatic stillness while life-heat persists.',
      distractorAnalysis: {
        0: {
          trapName: 'First-Jhāna Subsidence',
          whyTempting: 'Speech is the very first item in SN 36.11’s list.',
          refutation: 'Speech ceases already upon entering the *first* jhāna, not the fourth.',
        },
        2: {
          trapName: 'Conflating 4th Jhāna with Nirodha-samāpatti',
          whyTempting: 'Assumes fourth jhāna shuts off all mental/sensory experience.',
          refutation: 'Total cessation of perception and feeling occurs only at the ninth station (*saññāvedayitanirodha*), far beyond 4th jhāna.',
        },
        3: {
          trapName: 'Biological Death Confusion',
          whyTempting: 'Confuses breath stillness with physical death.',
          refutation: 'Even in *nirodha-samāpatti* (let alone 4th jhāna), *āyu* and *usmā* do not cease (MN 44).',
        },
      },
    },
    {
      id: 'ebp-q021',
      number: 21,
      tier: 'Basic',
      subfield: 'kamma-cetana',
      topic: 'Core Definition of Kamma',
      sourceAnchor: 'AN 6.63 (Nibbedhika Sutta)',
      stem: 'In the Nibbedhika Sutta (AN 6.63), how does the Buddha define kamma in a single foundational sentence?',
      options: [
        '"Physical movement alone, monks, I declare to be kamma, whether intended or accidental."',
        '"It is intention (cetanā), monks, that I declare to be kamma; having intended, one performs action through body, speech, and mind."',
        '"Cosmic destiny inscribed at birth by Brahmā I declare to be kamma."',
        '"Only ritual offerings made with sacred verses I declare to be kamma."',
      ],
      correctIndex: 1,
      correctExplanation:
        'AN 6.63 states explicitly: *Cetanāhaṃ bhikkhave kammaṃ vadāmi; cetayitvā kammaṃ karoti kāyena vācāya manasā*—locating moral action in intentional volition (*cetanā*) expressed through three doors.',
      teachingTakeaway:
        'This single verse marks the Buddha’s decisive ethicization of *karma* in Indian philosophy.',
      distractorAnalysis: {
        0: {
          trapName: 'Jain Kāya-daṇḍa Position',
          whyTempting: 'Reflects the rival Nigaṇṭha/Jain emphasis on physical action (*MN 56*) that the Buddha critiqued.',
          refutation: 'By equating kamma with *cetanā*, the Buddha explicitly separates unintentional accidents from moral stain.',
        },
        2: {
          trapName: 'Theistic / Ājīvika Determinism',
          whyTempting: 'Conflates *kamma* with divine predestination or *niyati*.',
          refutation: 'In AN 3.61, the Buddha rejects both *pubbekatahetuvāda* and *issaranimmānahetuvāda* (creation by a supreme deity).',
        },
        3: {
          trapName: 'Pre-Buddhist Vedic Ritualism',
          whyTempting: 'Recalls the original Brāhmaṇa sense of *karman* as sacrificial rite.',
          refutation: 'Early Buddhism deliberately subverts ritual *karman* into universal psychological ethics.',
        },
      },
    },
    {
      id: 'ebp-q022',
      number: 22,
      tier: 'Intermediate',
      subfield: 'kamma-cetana',
      topic: 'Non-Kammic Causes of Feeling',
      sourceAnchor: 'SN 36.21 (Moḷiyasīvaka Sutta)',
      stem: 'When the wanderer Sīvaka asks about teachers who claim every pleasant, painful, or neutral feeling is caused by past kamma, what does the Buddha reply in SN 36.21?',
      options: [
        'He confirms that past kamma causes 100% of feelings, though meditation makes one indifferent to them.',
        'He rejects that claim as overstepping both personal knowledge and worldly consensus, listing seven non-kammic causes of feeling (humors, climate, improper care, assault) alongside kammic ripening as the eighth.',
        'He states that past kamma causes only painful feelings, while pleasant feelings come purely from chance.',
        'He refuses to answer on the grounds that kamma is one of the fourteen unanswered questions.',
      ],
      correctIndex: 1,
      correctExplanation:
        'In SN 36.21, the Buddha names eight sources of feelings: bile, phlegm, wind, their combination, seasonal changes, improper care/exertion, external assault (*opakkamika*), and—only as the eighth—kammic ripening (*kammavipākaja*).',
      teachingTakeaway:
        'SN 36.21 is the canonical proof-text against blaming illness, poverty, or assault on past-life karma.',
      distractorAnalysis: {
        0: {
          trapName: 'Soft-Fatalism Conflation',
          whyTempting: 'Sounds stoically Buddhist ("pain is karma, just accept it").',
          refutation: 'The Buddha explicitly calls universal past-kamma attribution false (*aticca dhāvanti*).',
        },
        2: {
          trapName: 'Asymmetric Karma Myth',
          whyTempting: 'People often invoke karma selectively for bad events ("what bad karma!") rather than good ones.',
          refutation: 'Sīvaka’s question explicitly covers *sukha, dukkha,* and *adukkhamasukha* feelings, and the Buddha treats *kammavipākaja* symmetrically as one of eight causes.',
        },
        3: {
          trapName: 'Avyākata Misapplication',
          whyTempting: 'Knows the Buddha set aside certain questions (*MN 63/72*).',
          refutation: 'The causes of empirical feeling are *not* *avyākata*; the Buddha answers Sīvaka directly and medically.',
        },
      },
    },
    {
      id: 'ebp-q023',
      number: 23,
      tier: 'Intermediate',
      subfield: 'kamma-cetana',
      topic: 'Fourfold Kamma Classification',
      sourceAnchor: 'MN 57 (Kukkuravatika Sutta); AN 4.235',
      stem: 'In MN 57 (Kukkuravatika Sutta), what is the fourth category of kamma—"neither dark nor bright with neither-dark-nor-bright result"—that leads to the ending of kamma?',
      options: [
        'Total physical immobility and fasting until death',
        'Moral indifference toward both harming and helping others',
        'Volition to abandon dark, bright, and dark-and-bright kamma—identified with the Noble Eightfold Path',
        'Ritual confession performed at full-moon uposatha gatherings',
      ],
      correctIndex: 2,
      correctExplanation:
        'MN 57 defines the fourth kamma as the volition (*cetanā*) to abandon the first three kinds of kamma; AN 4.235 explicitly equates this fourth kamma with the factors of the Noble Eightfold Path culminating in nibbāna.',
      teachingTakeaway:
        'Liberation is achieved not by hoarding infinite "bright" karma, but by path-volition aimed at relinquishing clinging.',
      distractorAnalysis: {
        0: {
          trapName: 'Jain Sallekhanā / Ascetic Self-Mortification',
          whyTempting: 'Literally addresses ascetics practicing dog/ox vows in MN 57.',
          refutation: 'The Buddha warns the dog- and ox-ascetics that bodily imitation of animals leads to animal rebirth or hell, not liberation.',
        },
        1: {
          trapName: 'Amoral Quietism Error',
          whyTempting: 'Takes "neither dark nor bright" to mean "neither good nor bad, so indifferent."',
          refutation: 'The fourth kamma is intensely wholesome path-cultivation (*sammā-diṭṭhi... sammā-samādhi*) aimed at transcending *saṃsāric* becoming.',
        },
        3: {
          trapName: 'Vinaya Formalism Confusion',
          whyTempting: 'Uposatha confession clears monastic offenses.',
          refutation: 'Confession restores monastic harmony (*pātimokkha*), whereas the fourth kamma is the supramundane Eightfold Path.',
        },
      },
    },
    {
      id: 'ebp-q024',
      number: 24,
      tier: 'Advanced',
      subfield: 'kamma-cetana',
      topic: 'Character Context & Kammic Proportionality',
      sourceAnchor: 'AN 3.99 (Loṇaphala Sutta)',
      stem: 'What principle does the simile of dropping a lump of salt into a cup of water versus into the Ganges river illustrate in AN 3.99 (Loṇaphala Sutta)?',
      options: [
        'Past misdeeds are instantly erased the moment one takes monastic ordination.',
        'The experiential severity of a minor unwholesome deed depends on the overall ethical, mental, and wisdom cultivation of the person’s character.',
        'Wealthy donors can dilute bad kamma simply by giving lavish feasts to monastics.',
        'Every identical physical offense always yields the mathematically identical quantity of suffering.',
      ],
      correctIndex: 1,
      correctExplanation:
        'AN 3.99 explains that the same small misdeed drags an uncultivated person (undeveloped in body, virtue, mind, and wisdom) into severe suffering, whereas in a person richly developed in virtue, *samādhi*, and wisdom it ripens minimally here and now like salt dissolved in the Ganges.',
      teachingTakeaway:
        'Buddhist kamma is organic and character-contextual, not rigid mechanical accounting.',
      distractorAnalysis: {
        0: {
          trapName: 'Magical Absolution Error',
          whyTempting: 'Misreads the Ganges as an external ritual washing (which the Buddha rejects in MN 7 *Vatthūpama*).',
          refutation: 'The "Ganges" in AN 3.99 symbolizes *internal* cultivation of body, *sīla*, *citta*, and *paññā*—not ritual bathing or ordination.',
        },
        2: {
          trapName: 'Transactional Merit-Buying',
          whyTempting: 'Common popular distortion of *dāna*.',
          refutation: 'AN 3.99 specifies *bhāvitakāyo, bhāvitasīlo, bhāvitacitto, bhāvitapañño*—deep character transformation, not financial bribery.',
        },
        3: {
          trapName: 'Exact-Tit-for-Tat Denial',
          whyTempting: 'Literally the opening thesis the Buddha *refutes* in AN 3.99!',
          refutation: 'The Buddha starts AN 3.99 by rejecting "exactly as a person acts, so they experience" (*yathā yathāyaṃ puriso kammaṃ karoti tathā tathā taṃ paṭisaṃvediyati*), explaining it would make ending *dukkha* impossible.',
        },
      },
    },
    {
      id: 'ebp-q025',
      number: 25,
      tier: 'Expert',
      subfield: 'kamma-cetana',
      topic: 'Temporal Non-Linearity of Kamma',
      sourceAnchor: 'MN 136 (Mahākammavibhaṅga Sutta)',
      stem: 'Why does the Buddha criticize clairvoyant ascetics in MN 136 (Mahākammavibhaṅga Sutta) who observe a killer reborn in heaven and conclude "therefore kamma is powerless"?',
      options: [
        'Because clairvoyants cannot actually see heavenly realms at all',
        'Because they confuse a single observed transition with universal causal law, overlooking prior or subsequent bright kamma or Right View at death, as well as delayed ripening in later lifetimes',
        'Because killing is morally neutral if performed without personal anger',
        'Because heaven rebirth happens purely randomly without relation to any action',
      ],
      correctIndex: 1,
      correctExplanation:
        'In MN 136, the Buddha affirms the ascetic’s psychic *observation* (that specific person was reborn in heaven) while dismantling their false *generalization*: that person also had prior bright kamma, later bright kamma, or Right View at death ripening first, while the dark kamma still ripens here, next birth, or in a subsequent birth.',
      teachingTakeaway:
        'MN 136 distinguishes empirical observation ("this person went to heaven") from invalid universal induction ("so bad acts bear no fruit").',
      distractorAnalysis: {
        0: {
          trapName: 'Dismissing Psychic Vision Outright',
          whyTempting: 'Easy rationalist dismissal.',
          refutation: 'The Buddha explicitly accepts the ascetic’s *fact* (*saccaṃ tassa bhoto*) while rejecting their *inference* (*tassa yaṃ ñāṇaṃ... taṃ micchā*).',
        },
        2: {
          trapName: 'Antinomian Ethics',
          whyTempting: 'Attempts to excuse the bad act.',
          refutation: 'MN 136 insists the unwholesome killing still produces painful fruit in its due temporal window.',
        },
        3: {
          trapName: 'Ahetuvāda / Randomness',
          whyTempting: 'Assumes non-linearity equals randomness.',
          refutation: 'Non-linear multi-temporal ripening (*diṭṭhe va dhamme, upapajja, apare vā pariyāye*) remains strictly lawful (*kamma-niyama*), just non-simplistic.',
        },
      },
    },
    {
      id: 'ebp-q026',
      number: 26,
      tier: 'Basic',
      subfield: 'kamma-cetana',
      topic: 'Three-Time Ethical Reflection',
      sourceAnchor: 'MN 61 (Ambalaṭṭhika-rāhulovāda Sutta)',
      stem: 'In the mirror-reflection ethics taught to Rāhula in MN 61, what three-stage check and harm criterion govern bodily, verbal, and mental actions?',
      options: [
        'Check only after acting whether the Saṅgha noticed; if undetected, proceed silently.',
        'Reflect before, during, and after acting whether the deed leads to self-harm, other-harm, or harm to both; stop if harmful, and disclose/learn if already done.',
        'Reflect solely on whether the deed conforms to Vedic caste custom.',
        'Avoid all bodily action entirely so no accidental harm can ever occur.',
      ],
      correctIndex: 1,
      correctExplanation:
        'MN 61 instructs Rāhula to inspect action *before*, *while*, and *after* acting as in a mirror: does it lead to affliction of self (*attabyābādhāya*), other (*parabyābādhāya*), or both? If harmful, abstain/halt/confess to a wise companion; if harmless, rejoice and continue training.',
      teachingTakeaway:
        'MN 61 turns morality into a transparent feedback loop of self-other harm checking and honest repair—not morbid guilt.',
      distractorAnalysis: {
        0: {
          trapName: 'Reputational Shame Only',
          whyTempting: 'Reduces ethics to avoiding public embarrassment.',
          refutation: 'MN 61 begins with the overturned water-pot condemning deliberate lying and commands *voluntary* disclosure when harm occurred.',
        },
        2: {
          trapName: 'Conventionalist Conformity',
          whyTempting: 'Conflates ethics with external traditionalism.',
          refutation: 'Custom is never the criterion in MN 61; actual affliction (*byābādha*) of self and others is.',
        },
        3: {
          trapName: 'Inaction Paralysis',
          whyTempting: 'Resembles extreme Jain *akiriya*-leaning restraint.',
          refutation: 'MN 61 actively encourages joyful repetition of *kusala* actions that harm neither self nor others.',
        },
      },
    },
    {
      id: 'ebp-q027',
      number: 27,
      tier: 'Basic',
      subfield: 'early-epistemology',
      topic: 'Kālāma Normative Criterion',
      sourceAnchor: 'AN 3.65 (Kesamutti / Kālāma Sutta)',
      stem: 'After advising the Kālāmas not to rely on ten sources such as hearsay, tradition, scripture, or pure logic in AN 3.65, what positive criterion does the Buddha instruct them to use to test any teaching?',
      options: [
        'Whether it feels immediately comforting and affirms their existing personal opinions',
        'Whether greed, hatred, and delusion (lobha, dosa, moha) arise or cease through it, leading to harm or welfare as judged by the wise (viññū)',
        'Whether the teacher can demonstrate psychic levitation before the town assembly',
        'Whether the doctrine agrees with the majority vote of all six śramaṇa schools',
      ],
      correctIndex: 1,
      correctExplanation:
        'AN 3.65 pairs *attanaṃ jāneyyātha* ("know for yourselves") directly with checking whether states rooted in greed, hatred, and delusion are unwholesome, censured by the wise (*viññū-garahitā*), and lead to harm and suffering, whereas non-greed, non-hatred, and non-delusion are praised by the wise and lead to welfare.',
      teachingTakeaway:
        'The Kālāma Sutta rejects authoritarian shortcuts in favor of observable moral-psychological outcomes—never subjective relativism.',
      distractorAnalysis: {
        0: {
          trapName: 'Subjectivist / Pop-Relativist Misreading',
          whyTempting: 'The single most widespread internet misquotation of the Kālāma Sutta.',
          refutation: 'If a comforting belief fuels greed or delusion, AN 3.65 demands rejecting it.',
        },
        2: {
          trapName: 'Miracle-Proof Fallacy',
          whyTempting: 'Popular expectation that spiritual authority requires supernatural display.',
          refutation: 'In DN 11 (*Kevaddha*), the Buddha explicitly disparages miracle-display compared to the miracle of ethical-wisdom instruction.',
        },
        3: {
          trapName: 'Consensus-of-Rivals Fallacy',
          whyTempting: 'Assumes agreement among teachers guarantees truth.',
          refutation: 'The Kālāmas came to the Buddha precisely because rival teachers contradicted and abused each other.',
        },
      },
    },
    {
      id: 'ebp-q028',
      number: 28,
      tier: 'Expert',
      subfield: 'early-epistemology',
      topic: 'Guarding Truth vs. Awakening to Truth',
      sourceAnchor: 'MN 95 (Caṅkī Sutta)',
      stem: 'In the Caṅkī Sutta (MN 95), what crucial epistemic distinction separates "preserving/guarding the truth" (saccānurakkhaṇā) from "awakening to the truth" (saccānubodha)?',
      options: [
        'Preserving truth means memorizing the Vedas verbatim; awakening to truth means rejecting all language.',
        'Preserving truth means modestly stating "this is my faith/tradition/reasoned view" without dogmatically claiming "only this is true"; awakening to truth requires testing a pure teacher and verifying the teaching directly through twelve progressive steps.',
        'Preserving truth is for laypeople while awakening to truth is impossible in this life.',
        'Preserving truth relies on deductive logic (takka), which alone guarantees final awakening to truth.',
      ],
      correctIndex: 1,
      correctExplanation:
        'In MN 95, the Buddha shows that five grounds (*saddhā, ruci, anussava, ākāra-parivitakka, diṭṭhi-nijjhānakhanti*) can all prove false. One *guards truth* (*saccānurakkhaṇā*) by honestly saying "this is my faith/tradition" rather than asserting exclusivity; one *awakens to truth* (*saccānubodha*) via the 12-stage empirical sequence beginning with auditing a teacher’s freedom from greed, hatred, and delusion.',
      teachingTakeaway:
        'MN 95 models intellectual honesty before direct realization: hold provisional hypotheses transparently without dogmatic absolutism.',
      distractorAnalysis: {
        0: {
          trapName: 'Vedic Preservation Conflation',
          whyTempting: 'Kāpaṭika is a young Brahmin student debating Vedic authority in MN 95.',
          refutation: 'The Buddha actively criticizes unbroken Vedic oral claims ("blind men leading blind men") and redefines *saccānurakkhaṇā* as epistemic modesty.',
        },
        2: {
          trapName: 'Postponement-of-Awakening Error',
          whyTempting: 'Confuses the final consummation (*saccānupatti*) with impossibility in this life.',
          refutation: 'MN 95 explicitly outlines *saccānubodha* and *saccānupatti* as achievable within the practitioner’s own disciplined practice.',
        },
        3: {
          trapName: 'Armchair Rationalism Trap',
          whyTempting: 'Puts deductive reasoning above experiential verification.',
          refutation: 'MN 95 explicitly lists *ākāra-parivitakka* (reasoned reflection) among the five fallible grounds that are NOT yet *saccānubodha*.',
        },
      },
    },
    {
      id: 'ebp-q029',
      number: 29,
      tier: 'Advanced',
      subfield: 'early-epistemology',
      topic: 'Auditing the Teacher',
      sourceAnchor: 'MN 47 (Vīmaṃsaka Sutta)',
      stem: 'How does the Vīmaṃsaka Sutta (MN 47) instruct an inquiring disciple to verify the Buddha’s own claim to full awakening?',
      options: [
        'Accept his claim unconditionally before practicing, since doubt blocks all progress.',
        'Examine the Tathāgata’s bodily and verbal behavior over a long period with eye and ear for traces of greed, hatred, delusion, hypocrisy, or fear, then question him directly.',
        'Check his royal Śākya genealogy and physical caste marks only.',
        'Ask local Brahmin astrologers whether his horoscope predicts omniscience.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Because an ordinary student cannot read another’s mind directly, MN 47 authorizes prolonged empirical observation via eye and ear—checking whether his purity is unbroken, whether he acts from fearlessness rather than fear, and questioning him face-to-face—producing *ākāravatī saddhā* (reasoned confidence).',
      teachingTakeaway:
        'Even the Buddha himself submits his conduct to open behavioral audit before expecting deep confidence (*ākāravatī saddhā*).',
      distractorAnalysis: {
        0: {
          trapName: 'Blind Fideism Trap',
          whyTempting: 'Since skeptical doubt (*vicikicchā*) is a hindrance, learners assume questioning the teacher is forbidden.',
          refutation: 'MN 47 explicitly commands *vīmaṃsā* (scrutiny/investigation) of the Tathāgata himself.',
        },
        2: {
          trapName: 'Lineage/Mark Reductionism',
          whyTempting: 'The 32 marks (*mahāpurisa-lakkhaṇa*) appear in texts like DN 30.',
          refutation: 'MN 47 makes *moral purity observable in speech and deed*—not birthmarks or clan—the epistemic test.',
        },
        3: {
          trapName: 'Divinatory Authority Fallacy',
          whyTempting: 'Appeals to traditional Indian validation of sages.',
          refutation: 'Astrology and divination are consistently rejected in the Brahmajāla Sutta (*DN 1*) as wrong livelihood/irrelevant grounds.',
        },
      },
    },
    {
      id: 'ebp-q030',
      number: 30,
      tier: 'Expert',
      subfield: 'early-epistemology',
      topic: 'Anatomy of Papañca',
      sourceAnchor: 'MN 18 (Madhupiṇḍika Sutta)',
      stem: 'In Mahākaccāna’s famous cognitive sequence in MN 18 (Madhupiṇḍika Sutta), what crucial shift occurs after bare feeling (vedanā) and perception (saññā) escalate into thought (vitakka) and proliferation (papañca)?',
      options: [
        'Sense consciousness immediately shuts off and enters fourth jhāna.',
        'Causal agency flips: perceptions and concepts born of proliferation (papañca-saññā-saṅkhā) assail and overwhelm the very subject who was perceiving.',
        'External physical objects dissolve into pure subjective idealism.',
        'The person instantly eradicates the five lower fetters through conceptual reflection.',
      ],
      correctIndex: 1,
      correctExplanation:
        'In MN 18, the chain shifts from neutral third-person verbs ("eye-consciousness arises... contact... feeling") to active personal verbs ("what one feels, one perceives, thinks about, proliferates") and finally reverses into passive subjection: *papañca-saññā-saṅkhā samudācaranti*—"the concepts/perceptions born of proliferation assail him" across past, present, and future.',
      teachingTakeaway:
        'Ego-driven *papañca* turns the apparent "thinker" into the prisoner of their own reactive narratives.',
      distractorAnalysis: {
        0: {
          trapName: 'Positive-Shift Error',
          whyTempting: 'Confuses *vitakka* in *papañca* with jhānic *vitakka*.',
          refutation: 'In MN 18, *papañca* generates quarrels, disputes, and mental suffering—the exact opposite of jhāna.',
        },
        2: {
          trapName: 'Yogācāra Anachronism',
          whyTempting: 'Reads *saññā* and *papañca* as ontological mind-only idealism.',
          refutation: 'MN 18 explicitly begins with external visible form (*rūpa*) and eye-organ meeting—it is cognitive-affective phenomenology, not metaphysical idealism.',
        },
        3: {
          trapName: 'Inverted Soteriology',
          whyTempting: 'Assumes thinking intensely about perceptions equals *dhammavicaya*.',
          refutation: '*Papañca* is the engine of *taṇhā, māna,* and *diṭṭhi* that binds beings, not liberates them.',
        },
      },
    },
    {
      id: 'ebp-q031',
      number: 31,
      tier: 'Basic',
      subfield: 'early-epistemology',
      topic: 'Attributes of the Dhamma',
      sourceAnchor: 'DN 16; SN 11.3; AN 3.70',
      stem: 'In the classical canonical formula describing the Dhamma—svākkhāto, sandiṭṭhiko, akāliko, ehipassiko, opanayiko, paccattaṃ veditabbo viññūhi—what does "ehipassiko" specifically signify?',
      options: [
        '"Secretly transmitted" only to initiated monastic elders',
        '"Come-and-see"—inviting open, personal empirical inspection rather than uncritical acceptance',
        '"Purely symbolic"—true only as poetic allegory without experiential content',
        '"Post-mortem"—verifiable only after bodily death in heaven',
      ],
      correctIndex: 1,
      correctExplanation:
        '*Ehipassiko* derives from *ehi passa* ("come and look!"), signaling that the Dhamma welcomes direct empirical scrutiny and personal verification rather than demanding blind credulity or hidden initiation.',
      teachingTakeaway:
        'Pair *ehipassiko* ("come and see") with *paccattaṃ veditabbo viññūhi* ("to be known personally by the wise") to capture early Buddhism’s empirical-accountable ethos.',
      distractorAnalysis: {
        0: {
          trapName: 'Esoteric / Closed-Fist Projection',
          whyTempting: 'Later tantric or secret-transmission imagery.',
          refutation: 'In DN 16, the Buddha declares he keeps no "closed fist of a teacher" (*ācariya-muṭṭhi*)—the Dhamma is open and *ehipassiko*.',
        },
        2: {
          trapName: 'Non-Cognitivist Reduction',
          whyTempting: 'Treats religious claims purely as metaphor.',
          refutation: '*Sandiṭṭhiko* and *ehipassiko* assert tangible, directly inspectable psychological transformation.',
        },
        3: {
          trapName: 'Deferred Eschatology',
          whyTempting: 'Contrasts with Abrahamic or Vedic post-mortem promises.',
          refutation: '*Sandiṭṭhiko* ("visible here and now") and *akāliko* ("immediate result") directly negate post-mortem-only verification.',
        },
      },
    },
    {
      id: 'ebp-q032',
      number: 32,
      tier: 'Intermediate',
      subfield: 'early-epistemology',
      topic: 'Pragmatic & Semantic Setting-Aside',
      sourceAnchor: 'MN 63 (Cūḷamāluṅkya) & MN 72 (Aggivacchagotta)',
      stem: 'How do the poisoned-arrow parable (MN 63) and the extinguished-fire parable (MN 72) together explain why the Buddha leaves ten metaphysical questions "undeclared" (avyākata)?',
      options: [
        'Because the Buddha secretly held eternalist views he feared would confuse laypeople',
        'Because the questions are soteriologically irrelevant to ending suffering (MN 63) AND commit a semantic category error rooted in aggregate-clinging where none of the four predicates applies (MN 72)',
        'Because language is incapable of expressing any true proposition whatsoever, including the Four Noble Truths',
        'Because early Buddhism adopted Sañjaya Belaṭṭhiputta’s total skepticism regarding all knowledge',
      ],
      correctIndex: 1,
      correctExplanation:
        'MN 63 provides the *pragmatic* rationale (demanding metaphysics before pulling out the arrow of craving wastes life), while MN 72 provides the *logical-semantic* rationale (asking where an extinguished fire went fails presupposition conditions—*na upeti*, "does not apply").',
      teachingTakeaway:
        'Read MN 63 and MN 72 as a pair: soteriological urgency + category-error critique, never skeptical ignorance.',
      distractorAnalysis: {
        0: {
          trapName: 'Crypto-Eternalist Hypothesis',
          whyTempting: 'Some interpreters imagine an ineffable cosmic Self hidden behind the silence.',
          refutation: 'MN 72 rejects the eternalist lemma ("Tathāgata exists after death") explicitly as ungrounded in aggregate-fuel.',
        },
        2: {
          trapName: 'Blanket Linguistic Nihilism',
          whyTempting: 'Overgeneralizes silence about *avyākata* to all Dharma discourse.',
          refutation: 'In MN 63, the Buddha immediately contrasts what he *did not* declare with what he *did* declare clearly: the Four Noble Truths.',
        },
        3: {
          trapName: 'Sañjaya-Evasion Conflation',
          whyTempting: 'Both avoid answering yes/no to the fourfold matrix.',
          refutation: 'Sañjaya evaded answers out of non-committal ignorance ("eel-wriggling," DN 2), whereas the Buddha diagnoses why the questions themselves are ill-formed.',
        },
      },
    },
    {
      id: 'ebp-q033',
      number: 33,
      tier: 'Basic',
      subfield: 'lay-civic-monastic-ethics',
      topic: 'Six Directions Social Matrix',
      sourceAnchor: 'DN 31 (Siṅgālovāda Sutta)',
      stem: 'In the Siṅgālovāda Sutta (DN 31), how does the Buddha reinterpret the young householder Siṅgāla’s daily ritual of bowing to the six physical compass directions?',
      options: [
        'As unnecessary once one memorizes the Pātimokkha rules',
        'As fivefold reciprocal ethical obligations across six social spheres: parents–children, teachers–students, spouses, friends, employers–workers, and laity–ascetics',
        'As unilateral obedience owed by inferiors (children, wives, servants) to patriarchal superiors',
        'As meditation on the six sense-doors alone without social involvement',
      ],
      correctIndex: 1,
      correctExplanation:
        'The Buddha maps the six directions onto six interpersonal relationships—east (parents/children), south (teachers/students), west (spouses), north (friends), nadir (employers/workers), zenith (laity/monastics)—specifying five *reciprocal* duties on both sides of each bond.',
      teachingTakeaway:
        'DN 31 replaces unilateral caste/patriarchal obedience with mutual accountability—even commanding masters to grant workers fair wages, rest, bonuses, and medical care.',
      distractorAnalysis: {
        0: {
          trapName: 'Monastic-Code Misplacement',
          whyTempting: 'Pātimokkha governs monastics, not householder Siṅgāla.',
          refutation: 'DN 31 is celebrated precisely as the layperson’s *gihi-vinaya*.',
        },
        2: {
          trapName: 'Confucian / Patriarchal Reduction',
          whyTempting: 'Ancient household codes often look purely top-down.',
          refutation: 'Every single pair in DN 31 explicitly requires reciprocal duties *from the superior side too* (including mutual fidelity and shared household authority between spouses, and care/bonuses for workers).',
        },
        3: {
          trapName: 'Six-Sense-Door Conflation',
          whyTempting: '"Six" frequently signals *saḷāyatana* in the Nikāyas.',
          refutation: 'DN 31’s six *disā* are explicitly social relations, not sense organs.',
        },
      },
    },
    {
      id: 'ebp-q034',
      number: 34,
      tier: 'Intermediate',
      subfield: 'lay-civic-monastic-ethics',
      topic: 'Economic Cure for Banditry',
      sourceAnchor: 'DN 5 (Kūṭadanta Sutta)',
      stem: 'When a king’s realm is overrun by banditry in the Kūṭadanta Sutta (DN 5), what policy does the chaplain advise instead of executions, imprisonment, or animal sacrifice?',
      options: [
        'Deporting all landless laborers and raising grain taxes to fund a larger army',
        'Distributing seed and fodder to farmers, capital to merchants, and fair wages and food to state employees so livelihoods flourish voluntarily',
        'Abolishing private trade and forcing citizens into monastic celibacy',
        'Performing a grand bloodless sacrifice inside the royal palace alone without social policy',
      ],
      correctIndex: 1,
      correctExplanation:
        'DN 5 diagnoses crime structurally as arising from economic deprivation and advises King Mahāvijita to invest directly in productive livelihoods—seed/fodder for agriculture, capital for commerce, and wages/food for state workers—whereupon banditry ceases and tax revenue increases naturally.',
      teachingTakeaway:
        'Early Buddhism treats economic livelihood security as the prerequisite of civic peace, long before modern welfare economics.',
      distractorAnalysis: {
        0: {
          trapName: 'Punitive Escalation Fallacy',
          whyTempting: 'Standard ancient royal response.',
          refutation: 'DN 5 explicitly notes that executions, fines, and mutilations fail because surviving desperate people continue rebelling.',
        },
        2: {
          trapName: 'Anti-Commerce Caricature',
          whyTempting: 'Assumes Buddhism despises merchants and trade.',
          refutation: 'DN 5 explicitly funds *commerce* (*vaṇijjāya*) with royal capital (*bījabhatta / mūla*) alongside farming.',
        },
        3: {
          trapName: 'Ritual-Only Reading',
          whyTempting: 'The second half of DN 5 *does* describe a bloodless sacrifice.',
          refutation: 'Only *after* economic stabilization eliminates banditry and citizens thrive willingly does the king conduct the bloodless celebration—economic justice comes first.',
        },
      },
    },
    {
      id: 'ebp-q035',
      number: 35,
      tier: 'Advanced',
      subfield: 'lay-civic-monastic-ethics',
      topic: 'Origins of Kingship & Caste Critique',
      sourceAnchor: 'DN 27 (Aggañña Sutta)',
      stem: 'In the Aggañña Sutta (DN 27), what political principle is encoded in the title "Mahāsammata" given to the very first human ruler?',
      options: [
        'Divinely anointed descent from the sun-god conferring absolute hereditary immunity',
        'Functional election by the community ("acclaimed by the great multitude") paid a share of rice to arbitrate theft and uphold justice',
        'Rule strictly by the Brahmin caste because they emerged from Brahmā’s mouth',
        'Anarchic abolition of all civic laws and property boundaries',
      ],
      correctIndex: 1,
      correctExplanation:
        'When greed, hoarding, and theft erupt in DN 27, the people assemble and select the finest person (*Mahāsammata*—"Chosen by the Great Multitude") to censure and punish rightly in exchange for a portion of rice—grounding political authority in social consent and public service.',
      teachingTakeaway:
        'DN 27 anticipates a functional social-contract theory of kingship while satirizing Vedic birth-caste myths.',
      distractorAnalysis: {
        0: {
          trapName: 'Solar-Dynasty / Divine-Right Projection',
          whyTempting: 'Later Indian and Buddhist royal chronicles sometimes invoked *Mahāsammata* as a prestigious ancestor.',
          refutation: 'Within DN 27 itself, *Mahāsammata* explicitly derives kingship from *popular selection* (*mahājanena sammato*) and wage-contract, opposing divine origin.',
        },
        2: {
          trapName: 'Vedic Puruṣa-sūkta Thesis',
          whyTempting: 'The exact Brahmin arrogance voiced at the opening of DN 27!',
          refutation: 'The Buddha explicitly mocks the "born from Brahmā’s mouth" boast by pointing out Brahmin women visibly conceive and nurse infants like everyone else.',
        },
        3: {
          trapName: 'Anti-State Anarchism',
          whyTempting: 'Assumes Buddhism views all governance as inherently evil.',
          refutation: 'In DN 27, electing a fair arbiter is portrayed as a necessary moral response to unchecked theft and violence.',
        },
      },
    },
    {
      id: 'ebp-q036',
      number: 36,
      tier: 'Intermediate',
      subfield: 'lay-civic-monastic-ethics',
      topic: 'Transvaluing Union with Brahmā',
      sourceAnchor: 'DN 13 (Tevijja Sutta)',
      stem: 'How does the Buddha answer two young Brahmins debating the true path to companionship with Brahmā (Brahmā-sahavyatā) in the Tevijja Sutta (DN 13)?',
      options: [
        'By revealing a secret Vedic hymn lost to their teachers',
        'By mocking their teachers as blind men in a line who have never seen Brahmā, and redefining union with Brahmā ethically as cultivating the four boundless Brahmavihāras (mettā, karuṇā, muditā, upekkhā)',
        'By declaring that Brahmā is completely non-existent even as a worldly deity',
        'By advising them to perform silent forest self-starvation instead of chanting',
      ],
      correctIndex: 1,
      correctExplanation:
        'In DN 13, the Buddha compares Brahmin teachers claiming to lead to a Brahmā they have never seen to a chain of blind men or a man building a staircase to a nonexistent mansion, then establishes common moral-relational ground: pervading all directions with boundless *mettā, karuṇā, muditā,* and *upekkhā* creates true affinity with an unangry, unobstructed Brahmā.',
      teachingTakeaway:
        'DN 13 illustrates early Buddhism’s signature strategy: convert ritual theology into boundless ethical psychology.',
      distractorAnalysis: {
        0: {
          trapName: 'Esoteric-Veda Illusion',
          whyTempting: 'Assumes the Buddha claims hidden Vedic knowledge.',
          refutation: 'The Buddha rejects Vedic sacrificial authority directly in DN 13.',
        },
        2: {
          trapName: 'Atheistic Overstatement',
          whyTempting: 'Conflates Buddhist non-creator theology with modern atheistic denial of *devas*.',
          refutation: 'In the Nikāyas, *devas* and *Brahmās* exist as long-lived impermanent beings (not omnipotent creators); DN 13 specifically teaches how to attain Brahmā’s companionship ethically while later suttas (*MN 97*) point even higher to nibbāna.',
        },
        3: {
          trapName: 'Self-Mortification Substitution',
          whyTempting: 'Assumes asceticism replaces ritual.',
          refutation: 'The Buddha prescribes the *Brahmavihāras* and ethical restraint, never self-starvation.',
        },
      },
    },
    {
      id: 'ebp-q037',
      number: 37,
      tier: 'Basic',
      subfield: 'soteriological-fruition',
      topic: 'Fetters Cut at Stream-Entry',
      sourceAnchor: 'AN 10.13 (Saṃyojana); MN 2; SN 55',
      stem: 'Which exact trio of fetters (saṃyojanāni) is permanently severed upon attaining Stream-Entry (Sotāpanna)?',
      options: [
        'Sensual craving (kāma-rāga), ill-will (vyāpāda), and ignorance (avijjā)',
        'Identity-view (sakkāya-diṭṭhi), skeptical doubt (vicikicchā), and clinging to rules and observances (sīlabbata-parāmāsa)',
        'Conceit (māna), restlessness (uddhacca), and craving for form (rūpa-rāga)',
        'Sloth-and-torpor, remorse, and attachment to family wealth',
      ],
      correctIndex: 1,
      correctExplanation:
        'Every Nikāya account of Stream-Entry (*MN 2, MN 64, AN 10.13, SN 55*) specifies that the *Sotāpanna* has abandoned the first three fetters: *sakkāya-diṭṭhi* (belief in a fixed self among the aggregates), *vicikicchā* (skeptical doubt regarding the path/Awakening), and *sīlabbata-parāmāsa* (treating rituals/rules as inherently salvific).',
      teachingTakeaway:
        'Stream-entry breaks cognitive-ritual illusions first (*1–3*); sensual desire and anger (*4–5*) fall later at Non-Return.',
      distractorAnalysis: {
        0: {
          trapName: 'Anāgāmī / Arahant Collapse',
          whyTempting: 'Lists major defilements everyone associates with awakening.',
          refutation: '*Kāma-rāga* and *vyāpāda* are severed only at *Anāgāmī*, and *avijjā* falls only at *Arahantship*.',
        },
        2: {
          trapName: 'Higher-Fetter Swap',
          whyTempting: 'Lists genuine fetters from AN 10.13.',
          refutation: 'Fetters 6, 8, and 9 are *higher* fetters (*uddhambhāgiya*) eradicated only by the *Arahant*.',
        },
        3: {
          trapName: 'Hindrance-and-Lay-Life Confusion',
          whyTempting: 'Mixes *nīvaraṇas* with sociological assumptions about lay life.',
          refutation: 'Lay Stream-enterers such as Anāthapiṇḍika and Visākhā retained family life and wealth while cutting Fetters 1–3.',
        },
      },
    },
    {
      id: 'ebp-q038',
      number: 38,
      tier: 'Intermediate',
      subfield: 'soteriological-fruition',
      topic: 'Training Matrix Across Four Stages',
      sourceAnchor: 'AN 3.85–86 (Sekha Suttas)',
      stem: 'According to AN 3.85–86, how do the Threefold Trainings (virtue, concentration, wisdom) map onto the four noble stages of awakening?',
      options: [
        'Stream-enterers fulfill wisdom first, then concentration, then virtue last.',
        'Stream-enterers and Once-returners have fulfilled virtue (and partial concentration/wisdom); Non-returners have fulfilled virtue and concentration (and partial wisdom); only Arahants have fulfilled all three completely.',
        'All four stages have fulfilled all three trainings equally; they differ only in past-life merit.',
        'Non-returners abandon virtue completely because they have perfected concentration.',
      ],
      correctIndex: 1,
      correctExplanation:
        'AN 3.85–86 states explicitly: *Sotāpanna* and *Sakadāgāmī* are *sīlesu paripūrakārī* (fulfillers of virtue) while moderate in *samādhi* and *paññā*; the *Anāgāmī* fulfills both *sīla* and *samādhi* while moderate in *paññā*; only the *Arahant* fulfills *sīla, samādhi,* and *paññā* completely.',
      teachingTakeaway:
        'AN 3.85–86 explains why unbroken *ariyakanta-sīla* is guaranteed at Stream-Entry, whereas deep *samādhi* mastery marks the Non-Returner.',
      distractorAnalysis: {
        0: {
          trapName: 'Inverted Training Order',
          whyTempting: 'Confuses the forerunner insight (*dhamma-cakkhu*) at Stream-Entry with *full perfection* of *paññā*.',
          refutation: 'Stream-Entry includes penetrating insight, yet *full* perfection of *paññā* (destroying all *āsavas*) belongs strictly to Arahantship.',
        },
        2: {
          trapName: 'Flat-Stage Egalitarianism',
          whyTempting: 'Assumes all awakened persons are identical internally.',
          refutation: 'AN 3.85–86 systematically differentiates the stages by progressive completion of *sīla*, *samādhi*, and *paññā*.',
        },
        3: {
          trapName: 'Transcendence-of-Ethics Error',
          whyTempting: 'Misreads higher meditative absorption as leaving ethics behind.',
          refutation: 'Each higher stage *retains* and builds upon fulfilled *sīla*; Non-returners fulfill *both* *sīla* and *samādhi*.',
        },
      },
    },
    {
      id: 'ebp-q039',
      number: 39,
      tier: 'Expert',
      subfield: 'soteriological-fruition',
      topic: 'Self-View vs. Residual Conceit',
      sourceAnchor: 'SN 22.89 (Khemaka Sutta)',
      stem: 'In SN 22.89, how does the gravely ill monk Khemaka explain why a noble trainee who has already abandoned identity-view (sakkāya-diṭṭhi) still experiences a subtle sense of "I am" (asmimāna)?',
      options: [
        'Because Stream-Entry actually leaves sakkāya-diṭṭhi intact until physical death',
        'Like a freshly washed cloth that no longer contains soap-alkali yet retains a faint lingering scent until aired out, theoretical self-view is gone while subtle non-locatable "I am" conceit lingers until Arahantship',
        'Because Khemaka had secretly relapsed back to uninstructed worldling status',
        'Because the sense "I am" refers to a genuine eternal ātman beneath the five aggregates',
      ],
      correctIndex: 1,
      correctExplanation:
        'Khemaka tells the senior elders he does not regard any of the five aggregates as "I" or "mine" (so *sakkāya-diṭṭhi* is gone), yet a subtle diffuse sense "I am" lingers—like the scent of a flower belonging to no single petal, or soap-scent lingering in clean cloth—until contemplating impermanence uproots *asmimāna* at Arahantship.',
      teachingTakeaway:
        'Intellectual/ontological rejection of a permanent self (*diṭṭhi*) precedes affective-somatic de-habituation (*māna*).',
      distractorAnalysis: {
        0: {
          trapName: 'Retraction of Stream-Entry Guarantee',
          whyTempting: 'If "I am" remains, students wonder if *sakkāya-diṭṭhi* really broke.',
          refutation: 'Khemaka explicitly confirms he does *not* identify any aggregate or separate entity as self—proving *sakkāya-diṭṭhi* is genuinely absent.',
        },
        2: {
          trapName: 'Relapse-of-Fruition Myth',
          whyTempting: 'Assumes honest admission of residual *māna* equals spiritual failure.',
          refutation: 'At the end of SN 22.89, Khemaka’s very teaching brings both the sixty elder monks and himself to Arahantship.',
        },
        3: {
          trapName: 'Ātman-Subreption Trap',
          whyTempting: 'Reads "not in form, not in feeling, yet \'I am\'" as pointing to a transcendent Self.',
          refutation: 'Khemaka calls that lingering "I am" an *imperfection to be washed out* (*asmimāna*, Fetter 8)—not an eternal Soul to be preserved.',
        },
      },
    },
    {
      id: 'ebp-q040',
      number: 40,
      tier: 'Expert',
      subfield: 'soteriological-fruition',
      topic: 'Paññā-vimutta Arahants Without Arūpa Spheres',
      sourceAnchor: 'SN 12.70 (Susīma Sutta); MN 70 (Kīṭāgiri Sutta)',
      stem: 'What critical doctrinal point do newly awakened monks establish in the Susīma Sutta (SN 12.70) when questioned by the skeptical monk Susīma?',
      options: [
        'That an Arahant can ignore the monastic Vinaya once insight arises',
        'That paññā-vimutta ("liberated by wisdom") Arahants attain full destruction of taints and direct knowledge of dependent origination without possessing psychic powers or formless meditative spheres (arūpa)',
        'That all Arahants must first master all five supernatural abhiññās and nirodha-samāpatti',
        'That faith alone without any wisdom or ethical training suffices for liberation',
      ],
      correctIndex: 1,
      correctExplanation:
        'When Susīma asks newly declared Arahants whether they possess psychic powers, divine ear, mind-reading, past-life recall, divine eye, or peaceful formless spheres, they repeatedly answer "No, friend Susīma"—explaining simply, "We are liberated by wisdom" (*paññā-vimuttā kho mayaṃ*), grounded in insight into dependent origination and impermanence.',
      teachingTakeaway:
        'SN 12.70 and MN 70 distinguish *ubhatobhāga-vimutta* (dual-liberated with formless realms) from *paññā-vimutta* (wisdom-liberated without them)—both equally Arahants.',
      distractorAnalysis: {
        0: {
          trapName: 'Antinomian Confusion',
          whyTempting: 'Misreads "without *arūpa* attainments" as "without ethics."',
          refutation: 'All Arahants fulfill *sīla* completely (*AN 3.86*); *paññā-vimutta* lacks only *arūpa* absorptions and *abhiññās*, never ethics.',
        },
        2: {
          trapName: 'Ubhatobhāga Universalization',
          whyTempting: 'Assumes the maximal *MN 111* / *DN 2* repertoire is mandatory for every Arahant.',
          refutation: 'Susīma’s monks explicitly refute that assumption with the Buddha’s full endorsement.',
        },
        3: {
          trapName: 'Saddhā-Only Collapse',
          whyTempting: 'Confuses *saddhānusārī* entry with Arahantship.',
          refutation: 'They are liberated by *wisdom* (*paññā-vimutta*) seeing *dhammaṭṭhiti-ñāṇa* (stability of conditionality) and *nibbāna-ñāṇa*.',
        },
      },
    },
    {
      id: 'ebp-q041',
      number: 41,
      tier: 'Intermediate',
      subfield: 'soteriological-fruition',
      topic: 'Two Aspects of Nibbāna Element',
      sourceAnchor: 'Itivuttaka 44 (Nibbānadhātu Sutta)',
      stem: 'In Itivuttaka 44, why does the Buddha describe a living Arahant as abiding in "nibbāna with fuel-residue remaining" (sa-upādisesa nibbānadhātu)?',
      options: [
        'Because the living Arahant still retains subtle sensual craving until old age',
        'Because greed, hatred, and delusion are completely extinguished while the five sense faculties—derived from past fuel—still persist, registering pleasant and painful bodily contacts until death',
        'Because Stream-enterers inhabit sa-upādisesa nibbāna while only Arahants enter anupādisesa nibbāna at awakening',
        'Because living Arahants remain bound to one more rebirth in the Pure Abodes',
      ],
      correctIndex: 1,
      correctExplanation:
        'Iti 44 defines *sa-upādisesa nibbānadhātu* as the Arahant who has utterly destroyed *rāga, dosa,* and *moha* while the five sense faculties (*pañcindriyāni*) remain intact, so they still experience agreeable and disagreeable sensory contacts (*manāpāmanāpaṃ*) without mental suffering; at death (*anupādisesa*), all feelings delighting in nothing grow cool.',
      teachingTakeaway:
        'The "residue" (*upādi*) in *sa-upādisesa* is the remaining biological aggregates born of past kamma—NOT leftover defilement (*kilesa*).',
      distractorAnalysis: {
        0: {
          trapName: 'Leftover-Defilement Misreading',
          whyTempting: 'Hears "residue remaining" and assumes some greed/ignorance remains.',
          refutation: 'Iti 44 explicitly states *rāgakkhayo, dosakkhayo, mohakkhayo*—all defilements are completely gone in *sa-upādisesa*.',
        },
        2: {
          trapName: 'Sotāpanna-vs.-Arahant Mapping Error',
          whyTempting: 'Tries to split the two nibbāna elements across trainee vs. Arahant.',
          refutation: 'Both *sa-upādisesa* and *anupādisesa* belong strictly to the *Arahant*—during life versus after *parinibbāna*.',
        },
        3: {
          trapName: 'Anāgāmī Conflation',
          whyTempting: 'Pure Abodes (*Suddhāvāsa*) apply to Non-returners.',
          refutation: 'An Arahant has zero future rebirths anywhere, including Pure Abodes.',
        },
      },
    },
    {
      id: 'ebp-q042',
      number: 42,
      tier: 'Intermediate',
      subfield: 'eightfold-path',
      topic: 'Right Intention Triad',
      sourceAnchor: 'MN 117; SN 45.8 (Magga-vibhaṅga)',
      stem: 'Which three mental orientations constitute Right Intention (sammā-saṅkappa) in the classic Nikāya definition?',
      options: [
        'Renunciation (nekkhamma), non-ill-will (avyāpāda), and harmlessness/compassion (avihiṃsā)',
        'Concentration, equanimity, and clairvoyance',
        'Renunciation, ritual precision, and scriptural memorization',
        'Non-greed, belief in an eternal self, and strict silence',
      ],
      correctIndex: 0,
      correctExplanation:
        'In SN 45.8 and MN 117, Right Intention (*sammā-saṅkappa*) is uniformly defined as *nekkhamma-saṅkappa* (intention of renunciation/letting go vs. sensual obsession), *avyāpāda-saṅkappa* (non-ill-will/goodwill vs. malice), and *avihiṃsā-saṅkappa* (harmlessness/compassion vs. cruelty).',
      teachingTakeaway:
        'Right Intention translates Right View directly into the emotional-motivational register before speech or bodily action occurs.',
      distractorAnalysis: {
        1: {
          trapName: 'Samādhi / Abhiññā Conflation',
          whyTempting: 'Equanimity and concentration are meditative factors.',
          refutation: '*Sammā-saṅkappa* belongs to the *paññā* group (alongside *sammā-diṭṭhi*) as motivational orientation, not jhāna attainment.',
        },
        2: {
          trapName: 'Brahmanical Scholarship Addition',
          whyTempting: 'Memorization was prized in oral canons.',
          refutation: 'Ritual precision and rote chanting are never listed in *sammā-saṅkappa*.',
        },
        3: {
          trapName: 'Eternal-Self Intrusion',
          whyTempting: 'Obvious doctrinal error mixed with *alobha*.',
          refutation: 'Early Buddhism rejects eternal self-belief (*sakkāya-diṭṭhi*) at the very threshold of Stream-Entry.',
        },
      },
    },
    {
      id: 'ebp-q043',
      number: 43,
      tier: 'Basic',
      subfield: 'eightfold-path',
      topic: 'Wrong Livelihood Occupations',
      sourceAnchor: 'AN 5.177 (Vaṇijjā Sutta)',
      stem: 'In the Vaṇijjā Sutta (AN 5.177), which five trades are explicitly forbidden to lay followers under Right Livelihood (sammā-ājīva)?',
      options: [
        'Farming, carpentry, pottery, weaving, and medicine',
        'Trade in weapons, human beings (slavery/trafficking), meat/animals for slaughter, intoxicants, and poisons',
        'Money-lending, architecture, shipping, music, and astronomy',
        'All forms of commerce involving currency or profit',
      ],
      correctIndex: 1,
      correctExplanation:
        'AN 5.177 lists five unrighteous trades (*pañca vaṇijjā*) that a lay follower should not engage in: *satthavaṇijjā* (weapons), *sattavaṇijjā* (living beings/slaves), *maṃsavaṇijjā* (flesh/slaughter), *majjavaṇijjā* (intoxicants), and *visavaṇijjā* (poisons).',
      teachingTakeaway:
        'Right Livelihood for laity prohibits profiting directly from violence, exploitation, intoxication, and lethal harm—while affirming honest commerce (DN 5, DN 31).',
      distractorAnalysis: {
        0: {
          trapName: 'Radical-Ascetic Confusion',
          whyTempting: 'Monastics avoid agriculture and commerce (*Vinaya*), so learners project monastic rules onto laity.',
          refutation: 'Medicine, carpentry, farming, and honest trades are fully praised for lay followers in DN 5 and DN 31.',
        },
        2: {
          trapName: 'Monastic Wrong-Livelihood Conflation',
          whyTempting: 'Astrology/fortune-telling (*DN 1*) is listed under wrong livelihood for *monastics* living off lay alms.',
          refutation: 'AN 5.177 addresses lay merchants specifically with the five harm-trades.',
        },
        3: {
          trapName: 'Anti-Commercial Extremism',
          whyTempting: 'Assumes profit itself violates non-greed.',
          refutation: 'DN 31 and AN 4.61 actively teach prudent investment and wealth preservation for ethical householders.',
        },
      },
    },
    {
      id: 'ebp-q044',
      number: 44,
      tier: 'Advanced',
      subfield: 'satipatthana-anapanasati',
      topic: 'Kāyānupassanā Scope',
      sourceAnchor: 'MN 10 (Satipaṭṭhāna Sutta); MN 119',
      stem: 'Which set accurately captures the six subsections of Contemplation of the Body (kāyānupassanā) in MN 10?',
      options: [
        'Breath, four postures, clear comprehension in daily acts, 31/32 bodily parts (repulsiveness), four primary elements, and nine charnel-ground contemplations',
        'Breath, five hindrances, six sense-doors, and seven awakening factors',
        'Yoga postures (āsanas), breath retention (kumbhaka), and kundalinī channels',
        'Fasting, hair-plucking, thorn-bed sleeping, and cold-water immersion',
      ],
      correctIndex: 0,
      correctExplanation:
        'MN 10’s *kāyānupassanā* spans six somatic contemplations: (1) mindfulness of breathing, (2) four postures, (3) *sampajañña* in everyday movements, (4) anatomical reflection on the 31/32 parts (*asubha*), (5) four material elements (*dhātu*: earth, water, fire, air), and (6) nine stages of corpse decomposition (*sīvathikā*).',
      teachingTakeaway:
        '*Kāyānupassanā* systematically dismantles narcissistic body-obsession (*kāya-rāga*) through breath, movement, anatomy, physics, and mortality.',
      distractorAnalysis: {
        1: {
          trapName: 'Dhammānupassanā Spillover',
          whyTempting: 'All are genuine MN 10 topics.',
          refutation: 'Hindrances, sense-doors, and awakening factors belong to *dhammānupassanā*, not *kāyānupassanā*.',
        },
        2: {
          trapName: 'Later Haṭha-Yoga Anachronism',
          whyTempting: 'Confuses classical *āsana/prāṇāyāma* yoga with early Buddhist body mindfulness.',
          refutation: 'MN 10 has no *kumbhaka* breath-retention or subtle *nāḍī/kuṇḍalinī* physiology.',
        },
        3: {
          trapName: 'Mortification / Tapas Confusion',
          whyTempting: 'Lists pre-awakening Jain/śramaṇa bodily austerities (*MN 12*).',
          refutation: 'The Buddha explicitly abandoned and critiqued self-mortification as ignoble and unprofitable.',
        },
      },
    },
    {
      id: 'ebp-q045',
      number: 45,
      tier: 'Intermediate',
      subfield: 'samatha-vipassana-jhana',
      topic: 'Emptiness & Formless Progression',
      sourceAnchor: 'MN 121 (Cūḷasuññata Sutta)',
      stem: 'In the Cūḷasuññata Sutta (MN 121), what invariant analytical formula does the Buddha apply at every progressive meditative station—from perception of the forest through earth, infinite space, infinite consciousness, nothingness, up to signless concentration?',
      options: [
        '"Whatever disturbs is absent here; only what depends on the remaining condition persists—thus it is empty of what is absent, yet the remainder genuinely exists."',
        '"Every perception is completely illusory and never existed at any moment."',
        '"Only infinite space possesses inherent self-existence (*svabhāva*), while lower perceptions are false."',
        '"At each station, a deeper eternal Self shines forth untouched by change."',
      ],
      correctIndex: 0,
      correctExplanation:
        'MN 121 repeats a crystal-clear phenomenological formula at each step: the meditator recognizes "this perception is empty (*suñña*) of the disturbances of the previous realm, and there is only this non-emptiness—namely, what depends on the current perception"—culminating in signless concentration (*animitta cetosamādhi*) itself seen as conditioned and volitionally produced, leading to liberation from all influxes.',
      teachingTakeaway:
        'Early Buddhist *suññatā* in MN 121 is a relational, contemplative method of seeing what is absent vs. conditioned—anticipating later Mahāyāna without denying empirical experience.',
      distractorAnalysis: {
        1: {
          trapName: 'Blanket Illusionism',
          whyTempting: 'Assumes emptiness means nothing exists.',
          refutation: 'MN 121 explicitly balances "empty of what is not there" with "this remainder truly exists (*atthidam eva asuññataṃ*)."',
        },
        2: {
          trapName: 'Svabhāva Reification',
          whyTempting: 'Freezes one high meditative sphere as an absolute substance.',
          refutation: 'Even signless concentration is explicitly diagnosed in MN 121 as *abhisaṅkhata* (volitionally constructed) and impermanent.',
        },
        3: {
          trapName: 'Vedāntic Ātman Layering',
          whyTempting: 'Reads "what remains" as a hidden pure Witness-Self.',
          refutation: 'Every remaining perception in MN 121 is recognized as *anicca* and relinquished until *āsavakkhaya* occurs.',
        },
      },
    },
    {
      id: 'ebp-q046',
      number: 46,
      tier: 'Advanced',
      subfield: 'kamma-cetana',
      topic: 'Jain vs. Buddhist Weight of Daṇḍas',
      sourceAnchor: 'MN 56 (Upāli Sutta)',
      stem: 'In the Upāli Sutta (MN 56), how does the Buddha refute the Jain (Nigaṇṭha) ranking that physical action (kāya-daṇḍa) is far weightier than mental action (mano-daṇḍa)?',
      options: [
        'By arguing that physical actions never produce any kammic results whatsoever',
        'By forcing Dīgha Tapassī and Upāli to compare an angry sage’s mental curse capable of destroying entire royal cities with a slow sword, demonstrating that mental volition (mano-kamma) carries supreme moral weight',
        'By citing Vedic sacrificial authorities against Jain asceticism',
        'By claiming mental states are unobservable and therefore morally irrelevant',
      ],
      correctIndex: 1,
      correctExplanation:
        'In MN 56, the Buddha prompts Upāli to acknowledge that an enraged psychic sage could incinerate Nālandā or Rājagaha in an instant through a mental intention of ill-will (*mano-padūsana*), whereas killing city by city with a sword takes far longer—showing *mano-kamma* is the most consequential moral root, alongside the principle that unintentional stepping on tiny creatures carries no moral guilt.',
      teachingTakeaway:
        'MN 56 establishes both the primacy of *mano-kamma*/*cetanā* and the exemption of non-volitional accidents.',
      distractorAnalysis: {
        0: {
          trapName: 'Mentalism Extremism',
          whyTempting: 'Overstates mental primacy into denying physical kamma exists.',
          refutation: 'AN 6.63 explicitly includes *kāya, vācā,* and *mano* as the three doors through which *cetanā* acts.',
        },
        2: {
          trapName: 'False Appeal to Vedas',
          whyTempting: 'Random polemical guess.',
          refutation: 'The Buddha argues strictly by internal consistency and moral-causal examples, never Vedic authority.',
        },
        3: {
          trapName: 'External Behaviorism',
          whyTempting: 'Literally the Jain-leaning thesis the Buddha overturns.',
          refutation: 'Early Buddhism prioritizes internal *cetanā* over outward bodily kinematics.',
        },
      },
    },
    {
      id: 'ebp-q047',
      number: 47,
      tier: 'Basic',
      subfield: 'lay-civic-monastic-ethics',
      topic: 'Four Bases of Social Solidarity',
      sourceAnchor: 'DN 31; AN 4.32 (Saṅgaha Sutta)',
      stem: 'What are the four Saṅgaha-vatthus (Bases of Social Solidarity / Cohesion) taught in DN 31 and AN 4.32 as the "linchpin of a rolling chariot" holding communities together?',
      options: [
        'Obedience, fear, hierarchy, and ritual purity',
        'Generosity (dāna), kindly speech (peyyavajja), beneficial action (atthacariyā), and impartiality/equal standing (samānattatā)',
        'Celibacy, fasting, solitude, and silence',
        'Wealth accumulation, military alliance, royal patronage, and caste endogamy',
      ],
      correctIndex: 1,
      correctExplanation:
        'AN 4.32 and DN 31 list *dāna* (giving/sharing), *peyyavajja* (affectionate/kindly speech), *atthacariyā* (working for others’ real welfare), and *samānattatā* (impartiality / treating others as equals without arrogance)—calling them the axle-linchpin (*āṇi*) keeping the social wheel from flying off.',
      teachingTakeaway:
        '*Samānattatā* ("same-heartedness / equal treatment") bridges private generosity with anti-caste egalitarianism.',
      distractorAnalysis: {
        0: {
          trapName: 'Authoritarian Cohesion Myth',
          whyTempting: 'Typical conservative model of social order.',
          refutation: 'Fear and rigid hierarchy belong to the *agatis* (biases) explicitly condemned in DN 31.',
        },
        2: {
          trapName: 'Monastic Austerity Swap',
          whyTempting: 'Confuses solitary monastic discipline with civic social cohesion.',
          refutation: 'These four *saṅgaha-vatthus* specifically govern harmonious communal and family life.',
        },
        3: {
          trapName: 'Realpolitik / Caste Reduction',
          whyTempting: 'Reflects Arthaśāstra or Dharmaśāstra statecraft.',
          refutation: 'Early Buddhism explicitly rejects birth-caste endogamy (*DN 27*, *MN 93*) and punitive coercion (*DN 5*).',
        },
      },
    },
    {
      id: 'ebp-q048',
      number: 48,
      tier: 'Intermediate',
      subfield: 'lay-civic-monastic-ethics',
      topic: 'Four Biases (Agati)',
      sourceAnchor: 'DN 31 (Siṅgālovāda Sutta); AN 4.17',
      stem: 'In DN 31 and AN 4.17, what four biases (agati) corrupt ethical and civic judgment, causing a leader or householder’s reputation to wane like the dark fortnight of the moon?',
      options: [
        'Partiality/desire (chanda), hostility/anger (dosa), delusion/ignorance (moha), and fear/cowardice (bhaya)',
        'Pleasure, pain, neutral feeling, and equanimity',
        'Birth, aging, sickness, and death',
        'Giving, morality, meditation, and wisdom',
      ],
      correctIndex: 0,
      correctExplanation:
        'DN 31 warns that whoever transgresses fairness out of partiality (*chanda*), anger (*dosa*), confusion (*moha*), or fear (*bhaya*) loses trustworthiness like a waning moon—making freedom from these four *agatis* the foundational standard of civic justice.',
      teachingTakeaway:
        'Notice the addition of *fear* (*bhaya*) alongside greed, hatred, and delusion when moving from inner psychology into public/civic ethics.',
      distractorAnalysis: {
        1: {
          trapName: 'Vedanā / Equanimity Swap',
          whyTempting: 'Familiar psychological fourfold set.',
          refutation: 'Feelings and equanimity are neutral or positive mental states, not corrupting judicial biases.',
        },
        2: {
          trapName: 'Four Messengers / Suffering Marks',
          whyTempting: 'The classic existential marks of *dukkha*.',
          refutation: 'Birth, aging, sickness, and death are biological facts, not moral-civic biases.',
        },
        3: {
          trapName: 'Virtue-List Inversion',
          whyTempting: 'Clearly positive qualities rather than *agatis* ("wrong courses").',
          refutation: '*Agati* literally means "wrong course / going astray" in ethical decision-making.',
        },
      },
    },
    {
      id: 'ebp-q049',
      number: 49,
      tier: 'Advanced',
      subfield: 'soteriological-fruition',
      topic: 'Faith-Follower vs. Dhamma-Follower',
      sourceAnchor: 'MN 70 (Kīṭāgiri Sutta); SN 25 (Okkantika-saṃyutta)',
      stem: 'How do MN 70 and SN 25 distinguish the Saddhānusārī ("faith-follower") from the Dhammānusārī ("Dhamma-follower") on the threshold of Stream-Entry?',
      options: [
        'The Saddhānusārī enters nirvāṇa purely by divine grace without understanding impermanence, while the Dhammānusārī relies on logic without confidence.',
        'Both accept and examine the impermanence of the aggregates/senses and are guaranteed Stream-Entry before death; the Saddhānusārī leads with heartfelt confidence in the Buddha, whereas the Dhammānusārī leads with analytical penetration of the teachings.',
        'Saddhānusārī refers strictly to laypeople, while Dhammānusārī refers strictly to monastics.',
        'Dhammānusārī is an advanced Non-returner, whereas Saddhānusārī is an ordinary uninstructed worldling.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Across SN 25 (*Okkantika-saṃyutta*), both the *saddhānusārī* and *dhammānusārī* have crossed beyond the state of an ordinary worldling (*puthujjana-bhūmi*) and cannot die without realizing the fruit of Stream-Entry—differing solely in whether affective confidence (*saddhā*) or reflective wisdom (*paññā*) predominates as their leading faculty.',
      teachingTakeaway:
        'Early Buddhism validates both devotionally oriented and analytically oriented practitioners equally at the gateway of awakening.',
      distractorAnalysis: {
        0: {
          trapName: 'Grace-vs.-Logic Dichotomy',
          whyTempting: 'Retrojects later Christian or Pure Land *tariki/jiriki* binaries.',
          refutation: 'SN 25 explicitly requires *both* to place confidence in or gain reflective acceptance of the *impermanence* of sense-bases, aggregates, and consciousness.',
        },
        2: {
          trapName: 'Lay-vs.-Monastic Stereotype',
          whyTempting: 'Assumes laypeople have faith and monks have doctrine.',
          refutation: 'Householders like Citta and Ugga showed profound doctrinal penetration; many monks entered primarily through devotion.',
        },
        3: {
          trapName: 'Stage-Inflation Error',
          whyTempting: 'Confuses the sevenfold noble list of MN 70.',
          refutation: 'Both *saddhānusārī* and *dhammānusārī* stand at the *stream-entry path* (*sotāpatti-magga*), below *sakadāgāmī* and *anāgāmī*.',
        },
      },
    },
    {
      id: 'ebp-q050',
      number: 50,
      tier: 'Expert',
      subfield: 'soteriological-fruition',
      topic: 'Anāgāmī and Pure Abodes',
      sourceAnchor: 'MN 64; AN 10.13; DN 33',
      stem: 'Why does a Non-returner (Anāgāmī) who does not attain Arahantship before death never take rebirth again in the sensual realm (kāma-dhātu), arising instead in the Pure Abodes (Suddhāvāsa)?',
      options: [
        'Because Non-returners retain subtle kāma-rāga but are rescued by the Buddha’s supernatural transfer',
        'Because they have permanently eradicated both sensual craving (kāma-rāga) and ill-will (vyāpāda), leaving only subtle attachment to fine-material existence (rūpa-rāga) and higher fetters',
        'Because Non-returners have severed all ten fetters except ignorance (avijjā) alone',
        'Because Pure Abodes are the lowest sensual heavens rewarded for animal sacrifice',
      ],
      correctIndex: 1,
      correctExplanation:
        'Having permanently cut all five lower fetters (*orambhāgiya-saṃyojana*: identity-view, doubt, ritual-clinging, sensual desire, and ill-will), the Non-returner has zero motivational magnet back to the sensual world (*kāma-dhātu*), while residual subtle desire for fine-material existence (*rūpa-rāga*), conceit, restlessness, and ignorance condition final nibbāna in the Pure Abodes.',
      teachingTakeaway:
        'Cosmology follows psychology in early Buddhism: rebirth realms correspond directly to which fetters remain unsevered.',
      distractorAnalysis: {
        0: {
          trapName: 'External-Rescue Projection',
          whyTempting: 'Resembles later Pure Land transfer narratives.',
          refutation: 'In the Nikāyas, non-return results lawfully from cutting *kāma-rāga* and *vyāpāda*, not external transfer.',
        },
        2: {
          trapName: 'Fetter-Count Compression',
          whyTempting: 'Forgets the four other higher fetters.',
          refutation: 'Besides *avijjā*, the Anāgāmī still has *rūpa-rāga, arūpa-rāga, māna,* and *uddhacca* to sever before Arahantship.',
        },
        3: {
          trapName: 'Vedic Heaven Confusion',
          whyTempting: 'Mistakes *Suddhāvāsa* (highest *rūpa-brahmā* planes reserved strictly for *Anāgāmīs*) for ordinary *deva* heavens.',
          refutation: 'Ordinary worldlings never enter the *Suddhāvāsa* Pure Abodes; they are strictly for Non-returners.',
        },
      },
    },
  ],
};

export default suite;
