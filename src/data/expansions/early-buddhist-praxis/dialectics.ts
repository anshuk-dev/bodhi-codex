import type {
  ArgumentReconstruction,
  ConceptualChain,
  OperationalProtocol,
  TeachingScript,
} from '../../../types/philosophy.ts';

export const addedChains: ConceptualChain[] = [
  {
    id: 'chain-mn117-cybernetic-path',
    title: 'How Right View, Effort, and Mindfulness Drive All Path Factors (MN 117)',
    subfield: 'eightfold-path',
    arcSummary:
      'Rather than walking eight isolated steps one after another, MN 117 shows how Right View, Right Effort, and Right Mindfulness act as an internal three-part steering loop accompanying Right Intention, Speech, Action, Livelihood, and Concentration.',
    synthesisTakeaway:
      'The Noble Eightfold Path is a non-linear feedback circuit: cognitive clarity (diṭṭhi), energetic regulation (vāyāma), and present vigilance (sati) run inside every ethical and meditative factor.',
    linkedConceptIds: [
      'ariyo-atthangiko-maggo',
      'samma-ditthi-forerunner',
      'sasava-vs-anasava-magga',
      'miccha-vimutti-vs-samma-vimutti',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Right View as Forerunner (Pubbaṅgama)',
        thinkerOrText: 'MN 117 (Mahācattārīsaka Sutta)',
        claim:
          'Right View recognizes what is wrong intention, wrong speech, wrong action, and wrong livelihood versus right intention, speech, action, and livelihood.',
        transitionWhy:
          'Without diagnostic recognition of unwholesome vs. wholesome patterns, moral effort cannot aim accurately.',
      },
      {
        stepNumber: 2,
        label: 'Right Effort Initiates Transformation',
        thinkerOrText: 'MN 117',
        claim:
          'Once Right View spots an unwholesome factor, the practitioner exerts Right Effort to abandon the wrong factor and arouse the right factor.',
        transitionWhy:
          'Recognition without energetic application remains merely intellectual assent.',
      },
      {
        stepNumber: 3,
        label: 'Right Mindfulness Stabilizes the Factor',
        thinkerOrText: 'MN 117',
        claim:
          'Mindfully the practitioner abandons the wrong factor and mindfully enters and abides in the right factor.',
        transitionWhy:
          'Thus three states—Right View, Right Effort, Right Mindfulness—circle around each of the five factors (View, Intention, Speech, Action, Livelihood).',
      },
      {
        stepNumber: 4,
        label: 'Unification into Right Concentration & Knowledge',
        thinkerOrText: 'MN 117',
        claim:
          'Supported by these seven factors as requisites (parikkhārā), Right Concentration culminates in Right Knowledge (sammā-ñāṇa) and Right Liberation (sammā-vimutti).',
        transitionWhy:
          'Concentration is not a standalone hypnotic trick; it is the maturation of a sevenfold ethical-cognitive ecology.',
      },
    ],
  },
  {
    id: 'chain-mn118-breath-to-liberation',
    title: 'From Sixteen-Step Breath Awareness to Clear Knowing & Liberation (MN 118)',
    subfield: 'satipatthana-anapanasati',
    arcSummary:
      'MN 118 demonstrates how a single somatic anchor—in-and-out breathing—progressively fulfills the Four Establishments of Mindfulness, the Seven Factors of Awakening, and final liberation.',
    synthesisTakeaway:
      'Ānāpānasati is a unified architecture: somatic quieting, affective joy, mental clarity, and impermanence-insight flow seamlessly along one breath thread.',
    linkedConceptIds: [
      'anapanasati-sixteen-steps',
      'satipatthana-four-foundations',
      'seven-bojjhanga-awakening-factors',
      'vedananupassana-affective-tone',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'First Tetrad: Kāyānupassanā (Breath & Bodily Formation)',
        thinkerOrText: 'MN 118 (Steps 1–4)',
        claim:
          'Discerning long/short breaths, experiencing the whole breath-body (sabbakāya), and tranquilizing the bodily formation (kāyasaṅkhāra).',
        transitionWhy:
          'Calming breath coarseness naturally yields unworldly pleasure and rapture, shifting attention smoothly to feeling.',
      },
      {
        stepNumber: 2,
        label: 'Second Tetrad: Vedanānupassanā (Rapture, Pleasure & Mind-Conditioning)',
        thinkerOrText: 'MN 118 (Steps 5–8)',
        claim:
          'Experiencing pīti and sukha, discerning mental formations (cittasaṅkhāra = perception and feeling), and tranquilizing them.',
        transitionWhy:
          'Quietening affective turbulence exposes the subtle texture of mind itself.',
      },
      {
        stepNumber: 3,
        label: 'Third Tetrad: Cittānupassanā (Gladdening, Concentrating, Releasing Mind)',
        thinkerOrText: 'MN 118 (Steps 9–12)',
        claim:
          'Knowing the mind, gladdening it when sluggish, steadying it in samādhi, and liberating it from hindrances.',
        transitionWhy:
          'A steady, unburdened mind can now observe universal arising and fading without flinching.',
      },
      {
        stepNumber: 4,
        label: 'Fourth Tetrad: Dhammānupassanā (Impermanence, Fading, Cessation, Relinquishment)',
        thinkerOrText: 'MN 118 (Steps 13–16)',
        claim:
          'Contemplating anicca, virāga, nirodha, and paṭinissagga with each breath, fulfilling the Seven Bojjhaṅgas and releasing into vijjā-vimutti.',
        transitionWhy:
          'Every exhalation becomes a direct perceptual rehearsal of letting go.',
      },
    ],
  },
  {
    id: 'chain-anupubba-jhana-to-cessation',
    title: 'Progressive Quieting Across Rūpa Jhānas, Arūpa Spheres & Cessation',
    subfield: 'samatha-vipassana-jhana',
    arcSummary:
      'Combining DN 2, SN 36.11, and MN 111, this chain traces the step-by-step subsidence of cognitive and bodily formations from sense-sphere agitation to nirodha-samāpatti.',
    synthesisTakeaway:
      'Meditative depth proceeds by subtraction of coarser formations—not accumulation of esoteric metaphysical substances.',
    linkedConceptIds: [
      'rupa-jhana-factors',
      'vitakka-vicara-subsidence',
      'arupa-ayatanas-formless-spheres',
      'nirodha-samapatti-cessation',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'First & Second Jhāna: Dropping Hindrances, Then Discursive Placement',
        thinkerOrText: 'DN 2; SN 36.11; MN 111',
        claim:
          'Seclusion from sensual hindrances produces first jhāna (vitakka, vicāra, pīti, sukha, ekaggatā); quieting vitakka-vicāra opens internal confidence and second jhāna.',
        transitionWhy:
          'Once attention stays unified effortlessly, even the thrill of rapture feels slightly restless.',
      },
      {
        stepNumber: 2,
        label: 'Third & Fourth Jhāna: Dropping Rapture, Then Hedonic Valence & Breath',
        thinkerOrText: 'DN 2; SN 36.11',
        claim:
          'Fading of pīti leaves equanimous mindfulness and pure sukha (3rd jhāna); abandoning pleasant/unpleasant bodily feeling yields pure equanimity-mindfulness and cessation of coarse breathing (4th jhāna).',
        transitionWhy:
          'A luminous, perfectly balanced mind can now drop even physical form-perception.',
      },
      {
        stepNumber: 3,
        label: 'Four Arūpa Āyatanas: Dropping Form, Space, Consciousness, Nothingness',
        thinkerOrText: 'MN 26; MN 111; MN 121',
        claim:
          'Attention moves sequentially from infinite space → infinite consciousness → nothingness → neither-perception-nor-non-perception.',
        transitionWhy:
          'Yet Sāriputta in MN 111 still notes these states are conditioned and impermanent unless paired with vipassanā.',
      },
      {
        stepNumber: 4,
        label: 'Nirodha-samāpatti: Temporary Cessation of Perception & Feeling',
        thinkerOrText: 'MN 43; MN 44; AN 9.34',
        claim:
          'Accessible only to Anāgāmīs and Arahants uniting samatha and vipassanā, perception and feeling temporarily cease while vitality and heat remain.',
        transitionWhy:
          'Upon emergence, the mind touches emptiness, signlessness, and undirectedness directly.',
      },
    ],
  },
  {
    id: 'chain-cetana-to-non-linear-vipaka',
    title: 'From Cetanā to Multi-Causal Ripening Without Fatalism',
    subfield: 'kamma-cetana',
    arcSummary:
      'Tracing how early Buddhism redefines kamma as ethical volition while protecting moral agency from deterministic fatalism.',
    synthesisTakeaway:
      'Intention seeds moral character, yet present bodily, environmental, and contemplative factors co-determine how and when any seed ripens.',
    linkedConceptIds: [
      'cetana-as-kamma',
      'sivaka-anti-fatalism',
      'lonaphala-salt-crystal',
      'mahakammavibhanga-non-linearity',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Ethicization of Action into Cetanā',
        thinkerOrText: 'AN 6.63 (Nibbedhika Sutta)',
        claim:
          '"Intention, monks, I declare to be kamma; having intended, one acts by body, speech, and mind."',
        transitionWhy:
          'Shifts moral assessment from ritual externals and accidental physical contact to conscious motivational roots (greed, hatred, delusion vs. non-greed, non-hatred, non-delusion).',
      },
      {
        stepNumber: 2,
        label: 'Rejection of Pan-Kammic Fatalism',
        thinkerOrText: 'SN 36.21 (Sīvaka Sutta); AN 3.61',
        claim:
          'Kammic ripening is only one of eight causes of bodily feeling alongside humors, weather, imbalance, improper exertion, and external assault.',
        transitionWhy:
          'Preserves empirical medicine, social justice, and present moral initiative.',
      },
      {
        stepNumber: 3,
        label: 'Character-Mediated Dilution',
        thinkerOrText: 'AN 3.99 (Loṇaphala Sutta)',
        claim:
          'An identical minor misdeed produces catastrophic bitterness in a narrow, uncultivated mind yet dissolves harmlessly in a mind steeped in virtue, samādhi, and wisdom.',
        transitionWhy:
          'Moral transformation now alters the impact of past errors.',
      },
      {
        stepNumber: 4,
        label: 'Fourth Kamma: Volition Ending the Cycle',
        thinkerOrText: 'MN 57; AN 4.235',
        claim:
          'Volition guided by the Noble Eightfold Path abandons dark, bright, and mixed kamma alike, culminating in kammic exhaustion.',
        transitionWhy:
          'Freedom is achieved not by infinite merit accumulation, but by relinquishing clinging.',
      },
    ],
  },
  {
    id: 'chain-kalama-to-saccanubodha',
    title: 'From Suspicion of Dogma to Direct Awakening to Truth (AN 3.65 → MN 95)',
    subfield: 'early-epistemology',
    arcSummary:
      'Connecting the Kālāma Sutta’s negative clearing of ten unreliable authorities with the Caṅkī Sutta’s twelve-stage positive pathway to verified knowledge.',
    synthesisTakeaway:
      'Early Buddhist epistemology rejects blind authority without sliding into subjective relativism: trust is provisionally tested through ethical-experiential apprenticeship.',
    linkedConceptIds: [
      'kalama-epistemic-criterion',
      'canki-twelve-step-truth',
      'vimamsaka-testing-the-teacher',
      'ehipassiko-sanditthiko-qualifiers',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Clearing Ten Pseudo-Certainties',
        thinkerOrText: 'AN 3.65 (Kesamutti / Kālāma)',
        claim:
          'Do not accept claims merely on oral tradition, lineage, hearsay, scripture, logic, inference, analogy, plausibility, bias, or teacher prestige.',
        transitionWhy:
          'Clears dogmatic clutter—yet raises the question: by what criterion should seekers test claims?',
      },
      {
        stepNumber: 2,
        label: 'Normative Diagnostic: Greed, Hatred, Delusion & Judgment of the Wise',
        thinkerOrText: 'AN 3.65; MN 47',
        claim:
          'Test whether a teaching or conduct, when adopted, leads to harm and suffering via greed, hatred, and delusion, and whether it is censured or praised by the wise (*viññū*).',
        transitionWhy:
          'Establishes observable behavioral reliability in both teaching and teacher (MN 47).',
      },
      {
        stepNumber: 3,
        label: 'Guarding Truth Without Dogmatism',
        thinkerOrText: 'MN 95 (Caṅkī Sutta)',
        claim:
          'Before personal realization, guard truth (*saccānurakkhaṇā*) by saying "this is my confidence/tradition," never "only this is true, all else is foolish."',
        transitionWhy:
          'Prevents epistemic overclaiming while permitting provisional commitment.',
      },
      {
        stepNumber: 4,
        label: 'Twelve-Step Verification to Saccānubodha',
        thinkerOrText: 'MN 95',
        claim:
          'Testing teacher → faith → approaching → attending → lending ear → hearing → remembering → examining meaning → reflective acceptance → zeal → weighing → bodily realization of ultimate truth.',
        transitionWhy:
          'Awakening to truth (*saccānubodha*) matures through sustained practice into final attainment (*saccānupatti*).',
      },
    ],
  },
  {
    id: 'chain-civic-ethics-social-order',
    title: 'From Moral Reciprocity to Civic Economy and Anti-Caste Critique',
    subfield: 'lay-civic-monastic-ethics',
    arcSummary:
      'Linking interpersonal empathy (SN 55.7) and household mutuality (DN 31) to structural anti-poverty policy (DN 5) and anti-Brahmanical political contractarianism (DN 27).',
    synthesisTakeaway:
      'Early Buddhist ethics scales coherently from the individual nervous system to household partnerships and state economic justice.',
    linkedConceptIds: [
      'attupanayika-golden-rule',
      'sigalovada-six-directions',
      'kutadanta-economic-dana',
      'agganna-social-contract-irony',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Empathetic Baseline (Attūpanāyika)',
        thinkerOrText: 'SN 55.7; Dhp 129–130',
        claim:
          'Every being recoils from pain and cherishes life; therefore abstain from harming, encourage others to abstain, and praise abstention.',
        transitionWhy:
          'Universal empathy requires concrete institutional roles to stabilize everyday life.',
      },
      {
        stepNumber: 2,
        label: 'Reciprocal Web of Six Directions',
        thinkerOrText: 'DN 31 (Siṅgālovāda)',
        claim:
          'Parents–children, teachers–students, spouses, friends, employers–workers, and lay–monastics each owe five reciprocal obligations—never unilateral exploitation.',
        transitionWhy:
          'Even employers owe fair wages, health care, bonuses, and rest—anticipating systemic economic responsibility.',
      },
      {
        stepNumber: 3,
        label: 'Macro-Economic Cure for Social Disorder',
        thinkerOrText: 'DN 5 (Kūṭadanta); DN 26',
        claim:
          'Banditry stems from material deprivation; wise statecraft distributes agricultural seed, commercial capital, and wages rather than executing the desperate.',
        transitionWhy:
          'Legitimate governance rests on economic care and justice, not hereditary bloodline.',
      },
      {
        stepNumber: 4,
        label: 'Demystifying Caste & Kingship',
        thinkerOrText: 'DN 27 (Aggañña); MN 93',
        claim:
          'The first king (Mahāsammata) is hired by community consent for a share of rice, and caste reflects contingent occupation rather than cosmic essence.',
        transitionWhy:
          'Ethics—not birth or sacrifice—defines true nobility.',
      },
    ],
  },
  {
    id: 'chain-fetter-dismantling-stages',
    title: 'Progressive Dismantling of the Ten Fetters Across Four Fruitions',
    subfield: 'soteriological-fruition',
    arcSummary:
      'Mapping how cognitive error, affective reactivity, and subtle ego-conceit fall in a lawful sequence across Sotāpanna, Sakadāgāmī, Anāgāmī, and Arahant.',
    synthesisTakeaway:
      'Liberation is neither instant magic nor arbitrary delay: conceptual self-belief breaks first, sensual reactivity breaks next, and visceral "I am" conceit breaks last.',
    linkedConceptIds: [
      'four-stages-awakening',
      'ten-samyojana-fetters',
      'sotapanna-stream-entry-factors',
      'anagami-non-returner-dynamics',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Stream-Entry (Sotāpanna): Breaking Cognitive & Ritual Fetters (1–3)',
        thinkerOrText: 'SN 55; MN 2; AN 10.13',
        claim:
          'Seeing dependent arising shatters identity-view (*sakkāya-diṭṭhi*), skeptical doubt (*vicikicchā*), and superstitious attachment to rules (*sīlabbata-parāmāsa*).',
        transitionWhy:
          'Once direction is irreversible, emotional craving and aversion must still be eroded.',
      },
      {
        stepNumber: 2,
        label: 'Once-Returner (Sakadāgāmī): Attenuating Greed, Hatred & Delusion',
        thinkerOrText: 'AN 3.85–86; MN 70',
        claim:
          'Sensual desire (*kāma-rāga*) and ill-will (*vyāpāda*) arise only occasionally and weakly; at most one more return to the human/sensual world remains.',
        transitionWhy:
          'Deepening concentration and insight prepare the total severance of sense-sphere reactivity.',
      },
      {
        stepNumber: 3,
        label: 'Non-Returner (Anāgāmī): Cutting Lower Fetters (4–5)',
        thinkerOrText: 'AN 3.85–86; MN 64',
        claim:
          'Sensual lust and ill-will are completely uprooted; never returning to the sensual world, the Anāgāmī still carries subtle desire for fine-material/formless states and residual *asmimāna*.',
        transitionWhy:
          'As SN 22.89 (Khemaka) notes, like scent lingering in freshly washed cloth, subtle "I am" conceit persists until full wisdom.',
      },
      {
        stepNumber: 4,
        label: 'Arahant: Cutting Higher Fetters (6–10) & Realizing Unshakeable Freedom',
        thinkerOrText: 'AN 10.13; SN 22.89; Iti 44',
        claim:
          'Craving for rūpa/arūpa, conceit, restlessness, and ignorance vanish permanently; the Arahant abides in *sa-upādisesa nibbāna* until parinibbāna.',
        transitionWhy:
          'With all ten fetters cut, neither pain nor pleasant states generate future becoming.',
      },
    ],
  },
];

export const addedArguments: ArgumentReconstruction[] = [
  {
    id: 'arg-mn117-right-view-forerunner',
    title: 'Argument That Right View Must Precede & Permeate Ethical-Meditative Praxis',
    subfield: 'eightfold-path',
    proponent: 'Gotama Buddha (MN 117 Mahācattārīsaka)',
    sourceWork: 'Majjhima Nikāya 117',
    premises: [
      'P1: Every path factor (intention, speech, action, livelihood) admits both an unwholesome counterfeit (micchā) and a wholesome reality (sammā).',
      'P2: Without cognitive discernment distinguishing wholesome from unwholesome (sammā-diṭṭhi), effort and mindfulness lack normative orientation and merely reinforce existing habits.',
      'P3: Therefore Right Effort and Right Mindfulness depend on Right View to know what to abandon, arouse, and stabilize.',
    ],
    bridgeRule: 'Normative Orientation Principle: Actional regulation presupposes diagnostic discrimination.',
    conclusion:
      'Sammā-diṭṭhi is the functional forerunner (pubbaṅgama) of the entire Noble Eightfold Path, even though ethical conduct supports concentration and concentration matures supramundane Right View.',
    steelmanVersion:
      'Not an intellectualist claim that one must master Abhidhamma metaphysics before keeping precepts; rather, minimal mundane Right View (recognizing actions have moral consequences) launches ethics, which iteratively refines into direct supramundane Right View.',
    classicObjection:
      'Does making Right View the forerunner contradict the Threefold Training order (sīla → samādhi → paññā), turning Buddhism into dogmatic orthodoxy before practice?',
    counterReply:
      'MN 117 resolves this via its two-tier Right View: provisional/mundane Right View (moral causality) comes first to guide sīla, whereas supramundane Right View (direct penetration of the Four Noble Truths) matures through samādhi and paññā.',
    seminarDebateMove:
      'Ask the objector: "If zero view precedes ethics, how does a practitioner tell Right Speech from clever flattery or self-harming asceticism?"',
    teachingAnalogy:
      'You need a rough compass reading (mundane Right View) before hiking; only by hiking up the ridge (sīla and samādhi) do you gain the panoramic summit survey (supramundane Right View).',
  },
  {
    id: 'arg-mn10-non-reification-mindfulness',
    title: 'Argument That Satipaṭṭhāna Dissolves Self-Clinging Rather Than Enhancing Ego',
    subfield: 'satipatthana-anapanasati',
    proponent: 'Gotama Buddha (MN 10 Satipaṭṭhāna)',
    sourceWork: 'Majjhima Nikāya 10',
    premises: [
      'P1: Clinging to a fixed self arises from misreading dynamic body, feelings, moods, and mental patterns as "I" or "mine."',
      'P2: Satipaṭṭhāna trains continuous observation of these four domains internally and externally (ajjhatta-bahiddhā) strictly as arising and vanishing phenomena (samudaya-vaya-dhamma).',
      'P3: Mindfulness establishes awareness solely "to the extent necessary for bare knowledge and remembrance" (ñāṇamattāya paṭissatimattāya).',
    ],
    bridgeRule: 'Phenomenological De-appropriation Principle: Observing conditioned arising and passing undermines permanent-owner attribution.',
    conclusion:
      'Practiced in its full refrain, satipaṭṭhāna produces independence and non-clinging ("clinging to nothing in the world"), rather than narcissistic self-monitoring.',
    steelmanVersion:
      'Mindfulness is not introspection of an inner homunculus; it is process-literacy that dissolves the owner-illusion by tracking conditioned fluctuations in real time.',
    classicObjection:
      'Contemporary critics argue that mindfulness meditation turns practitioners inward toward hyper-self-focused detachment and quietism.',
    counterReply:
      'That critique hits commercialized "stress-reduction" disconnected from MN 10’s refrain. Canonical satipaṭṭhāna explicitly contemplates *bahiddhā* (others/external) and dhammānupassanā (hindrances, aggregates, awakening factors) to dismantle self-centered craving (*vineyya loke abhijjhā-domanassaṃ*).',
    seminarDebateMove:
      'Quote the exact MN 10 refrain word-for-word: "anissito ca viharati, na ca kiñci loke upādiyati"—non-clinging is built into the method, not bolted on afterward.',
    teachingAnalogy:
      'Studying storm fronts on a radar screen doesn’t make you worship the clouds; it frees you from taking personal offense at the weather.',
  },
  {
    id: 'arg-mn26-jhana-insufficiency',
    title: 'Argument That Formless Absorption Without Insight Is Not Final Liberation',
    subfield: 'samatha-vipassana-jhana',
    proponent: 'Bodhisatta Gotama (MN 26 Ariyapariyesanā)',
    sourceWork: 'Majjhima Nikāya 26; Majjhima Nikāya 111',
    premises: [
      'P1: The highest pre-Buddhist formless absorptions taught by Āḷāra Kālāma (nothingness) and Uddaka Rāmaputta (neither-perception-nor-non-perception) remain conditioned states (saṅkhata) entered and exited temporally.',
      'P2: Whatever is conditioned and temporarily entered leaves underlying latent tendencies (anusayas) untouched once the meditator emerges back into sense-contact.',
      'P3: Final nibbāna requires irreversible uprooting of craving, conceit, and ignorance (āsavakkhaya), not temporary suspension of coarse cognition.',
    ],
    bridgeRule: 'Conditioned-State Limitation: Temporary suppression (vikkhambhana) cannot equal permanent uprooting (samuccheda).',
    conclusion:
      'Even the summit of arūpa samādhi falls short of awakening unless yoked with vipassanā insight into the impermanence and non-self of those very absorptions.',
    steelmanVersion:
      'Gotama does not dismiss Āḷāra or Uddaka as frauds; he verifies their states by direct mastery, praises their peace, and diagnoses precisely why conditioned tranquility is incomplete.',
    classicObjection:
      'If deep jhāna and arūpa states are conditioned and insufficient, why does the Buddha praise jhāna in DN 2 and make Right Concentration the eighth path factor?',
    counterReply:
      'Conditioned states can be indispensable *instruments* without being the *goal*. As MN 52 (Aṭṭhakanāgara) and MN 111 show, jhāna provides the luminous, stable platform from which the meditator directly discerns conditioned arising—turning samādhi into the doorway of the deathless.',
    seminarDebateMove:
      'Distinguish instrumental sufficiency from constitutive identity: a boat is indispensable for crossing the river without being the far shore.',
    teachingAnalogy:
      'Turning up noise-canceling headphones gives genuine silence, yet the noisy crowd outside the room hasn’t dispersed; wisdom opens the door and sees what noise actually is.',
  },
  {
    id: 'arg-an663-cetana-ethics',
    title: 'Argument That Moral Agency Resides in Cetanā, Not Accidental Physical Effect',
    subfield: 'kamma-cetana',
    proponent: 'Gotama Buddha (AN 6.63 & MN 56 Upāli)',
    sourceWork: 'Aṅguttara Nikāya 6.63; Majjhima Nikāya 56',
    premises: [
      'P1: In MN 56, the Jain representative Dīgha Tapassī ranks physical action (kāya-daṇḍa) as morally weightier than mental action (mano-daṇḍa), even penalizing accidental stepping on insects.',
      'P2: If purely involuntary bodily motions generated heavy moral guilt, moral responsibility would become arbitrary and un-cultivable—even a blind or sleeping person could incur grave karmic stain.',
      'P3: In AN 6.63, the Buddha defines kamma directly as *cetanā* (volition), because bodily and verbal acts express prior intentional choices rooted in greed, hatred, or delusion (or their opposites).',
    ],
    bridgeRule: 'Volitional Responsibility Principle: Moral accountability tracks controllable motivational agency rather than bare physical kinematics.',
    conclusion:
      'Mind-action (*mano-kamma*)—and specifically volitional intention (*cetanā*)—is the primary locus of kammic ethics, transforming morality from ritual/physical taboos into cultivation of heart-mind.',
    steelmanVersion:
      'Ethicizing kamma as *cetanā* does NOT excuse reckless negligence (since carelessness reflects unwholesome heedlessness, *pamāda*), while cleanly exonerating genuinely non-volitional accidents (as codified throughout Vinaya Pārājika casuistry).',
    classicObjection:
      'Does reducing kamma to *cetanā* collapse ethics into pure "good intentions," ignoring real-world consequences when well-meaning people cause massive harm?',
    counterReply:
      'No—because AN 6.63’s *cetanā* operates within MN 61’s mirror-reflection and MN 117’s Right View: sincere wholesome intention includes learning actual causal consequences, checking for harm before/during/after, and refraining when delusion blinds one to harm.',
    seminarDebateMove:
      'Cite MN 56 (Upāli Sutta) where the Buddha turns the Jain analogy against itself: a single angry mental curse of a sage could wipe out an entire forest kingdom faster than swinging a stick.',
    teachingAnalogy:
      'A surgeon’s scalpel cut and a mugger’s knife cut have identical bodily kinematics; only intention (*cetanā*) separates healing from assault.',
  },
  {
    id: 'arg-sn3621-against-karma-fatalism',
    title: 'Argument Against Pan-Kammic Fatalism (SN 36.21 & AN 3.61)',
    subfield: 'kamma-cetana',
    proponent: 'Gotama Buddha (SN 36.21 Sīvaka; AN 3.61 Titthāyatana)',
    sourceWork: 'Saṃyutta Nikāya 36.21; Aṅguttara Nikāya 3.61',
    premises: [
      'P1: Some śramaṇas and brahmins claim that whatever pleasant, painful, or neutral feeling a person experiences is caused entirely by past kamma (*pubbekatahetu*).',
      'P2: Everyday empirical observation and medical knowledge show that feelings arise from bile, phlegm, wind, humoral imbalance, seasonal change, improper self-care, and external assault—as well as kamma.',
      'P3: Moreover (AN 3.61), if everything were strictly determined by past kamma, present moral effort (*vāyāma*) to abandon unwholesomeness and cultivate wholesomeness would be futile.',
    ],
    bridgeRule: 'Multi-Factor Causal Pluralism & Agency Preservation.',
    conclusion:
      'Pan-kammic determinism is both empirically false ("going beyond what is known in the world") and soteriologically self-defeating.',
    steelmanVersion:
      'Past kamma acts as one conditioning strand among physical, biological, environmental, and present volitional causes (*idappaccayatā*), never as a deterministic iron cage.',
    classicObjection:
      'If non-kammic causes (e.g., an assault or climate event) cause intense pain, doesn’t that make suffering unjust or random under Buddhism?',
    counterReply:
      'Early Buddhism does not offer a naive "cosmic fairness" theodicy where every tragedy is deserved; rather, *saṃsāra* is inherently fragile (*dukkha*), which is precisely why compassionate rescue and systemic protection matter—and why the second dart of mental anguish can be conquered even amid physical misfortune.',
    seminarDebateMove:
      'Read SN 36.21 aloud verbatim whenever someone equates Buddhist karma with victim-blaming: "Seven causes are non-kammic; only the eighth is kammavipākaja."',
    teachingAnalogy:
      'Your driving record affects your insurance premium, yet a falling tree branch in a storm still hits cars regardless of their driver’s virtue.',
  },
  {
    id: 'arg-an365-kalama-non-relativism',
    title: 'Argument That Kālāma Inquiry Rejects Dogmatism Without Endorsing Relativism',
    subfield: 'early-epistemology',
    proponent: 'Gotama Buddha (AN 3.65 Kesamutti / Kālāma)',
    sourceWork: 'Aṅguttara Nikāya 3.65',
    premises: [
      'P1: The Kālāmas are bewildered by rival teachers praising only their own doctrines while abusing others’ doctrines, so the Buddha rejects ten external/speculative epistemic shortcuts (hearsay, tradition, scripture, mere logic, teacher-charisma).',
      'P2: Immediately after saying "know for yourselves" (*attanaṃ jāneyyātha*), the Buddha does NOT say "whatever feels true to you is true"; he supplies an objective moral-psychological test.',
      'P3: Namely, examine whether greed, hatred, and delusion (lobha, dosa, moha) lead to harm and censure by the wise, whereas non-greed, non-hatred, and non-delusion lead to welfare and praise by the wise.',
    ],
    bridgeRule: 'Pragmatic-Ethical Falsification Criterion: Teachings are tested by observable psychological and communal fruits.',
    conclusion:
      'AN 3.65 establishes critical empirical-ethical fallibilism—accountable both to direct experience and to the intersubjective judgment of the wise—not relativistic subjectivism.',
    steelmanVersion:
      'By removing appeal to infallible scripture or partisan lineage, the Buddha shifts verification onto reproducible mental states (reduction of greed, hatred, delusion) open to any serious observer.',
    classicObjection:
      'If an inexperienced person is still full of greed and delusion, won’t their "knowing for themselves" simply ratify their own biases?',
    counterReply:
      'That is why AN 3.65 explicitly pairs *attanaṃ jāneyyātha* with *viññū-garahitā / viññū-pasatthā* ("censured/praised by the wise") and tests concrete behavioral patterns (killing, stealing, adultery, lying), rather than vague intuition.',
    seminarDebateMove:
      'Ask anyone quoting "believe nothing unless it agrees with your own common sense" to read the very next sentence of AN 3.65—which never mentions "agreeing with your opinion" and instead names greed, hatred, and delusion.',
    teachingAnalogy:
      'Rejecting branded advertisements on medicine bottles doesn’t mean "invent whatever cure feels cozy"; it means testing which formula actually lowers the fever under clinical observation.',
  },
  {
    id: 'arg-dn5-economic-roots-crime',
    title: 'Argument That Crime & Violence Have Structural Economic Remedies (DN 5 & DN 26)',
    subfield: 'lay-civic-monastic-ethics',
    proponent: 'Gotama Buddha (DN 5 Kūṭadanta; DN 26 Cakkavatti-sīhanāda)',
    sourceWork: 'Dīgha Nikāya 5; Dīgha Nikāya 26',
    premises: [
      'P1: When a kingdom is plagued by banditry, punitive executions, imprisonment, and confiscations fail to eradicate disorder because desperate subjects continue rebelling.',
      'P2: In DN 26, failing to distribute wealth (*dhana*) to the destitute triggers poverty → theft → weapons → murder → social decay.',
      'P3: In DN 5, King Mahāvijita eliminates banditry completely by distributing seed and fodder to farmers, capital to merchants, and fair wages and food to state employees.',
    ],
    bridgeRule: 'Structural Conditionality in Ethics: Social virtues require material preconditions of livelihood stability.',
    conclusion:
      'Early Buddhist civic ethics treats poverty-alleviation and productive economic support as primary preventive Dharma-statecraft superior to punitive violence or ritual sacrifice.',
    steelmanVersion:
      'Far from ignoring material conditions in favor of purely inner meditation, DN 5 and DN 26 apply dependent origination (*idappaccayatā*) directly to macro-economic sociology.',
    classicObjection:
      'Doesn’t focusing on state wealth distribution contradict the Buddhist thesis that craving (*taṇhā*)—not material scarcity—is the root of suffering?',
    counterReply:
      'Psychological craving is the root of existential *saṃsāric* dukkha, yet acute material starvation conditions desperation and social breakdown; as Dhp 203 notes, "hunger is the greatest illness," and the Buddha once insisted a starving peasant be fed before hearing a Dhamma talk.',
    seminarDebateMove:
      'Cite the Buddha’s direct economic prescription in DN 5 alongside DN 26’s causal chain (*adāna → dāḷiddiya → adinnādāna → sattha → pāṇātipāta*)—conditionality applies to institutions as well as minds.',
    teachingAnalogy:
      'Teaching meditation to someone drowning in a flood without throwing a rope first confuses soteriology with callousness.',
  },
  {
    id: 'arg-dn27-anti-caste-contract',
    title: 'Argument Against Birth-Caste Essentialism & Divine Kingship (DN 27 & MN 93)',
    subfield: 'lay-civic-monastic-ethics',
    proponent: 'Gotama Buddha (DN 27 Aggañña; MN 93 Assalāyana)',
    sourceWork: 'Dīgha Nikāya 27; Majjhima Nikāya 93',
    premises: [
      'P1: Vedic orthodoxy claims Brahmins alone are born from Brahmā’s mouth and inherently superior by birth (*jāti*), and kings hold divine authority.',
      'P2: Empirical observation shows all four varṇas are born identically from human wombs, interbreed freely (MN 93), and equally suffer the moral consequences of virtue or vice (DN 27).',
      'P3: Genealogically (DN 27), occupational classes arose from contingent ecological hoarding and division of labor, and kingship arose as a pragmatic wage-contract (*Mahāsammata*, paid a share of rice to arbitrate disputes).',
    ],
    bridgeRule: 'Functional-Moral Criterion: Human standing derives from conduct (*dhamma/kamma*) and social function, not natal essence.',
    conclusion:
      'Birth-based caste hierarchy and divine-right monarchy are ideological fictions; true nobility belongs equally to anyone of any background who cultivates ethical purity and wisdom.',
    steelmanVersion:
      'Even within the monastic Saṅgha, former caste identities dissolve "just as great rivers lose their previous names upon entering the ocean" (AN 8.19).',
    classicObjection:
      'Why then did the Buddha continue using terms like *brāhmaṇa* approvingly in texts like the Dhammapada (Brāhmaṇavagga)?',
    counterReply:
      'By deliberate semantic subversion: redefining *brāhmaṇa* ethically ("not by matted hair, clan, or birth is one a brahmin; whoever has truth and Dhamma is pure and a brahmin," Dhp 393), the Buddha stripped the prestige term of its hereditary monopoly.',
    seminarDebateMove:
      'Point out the biological test in MN 93: "Does a fire lit by a Caṇḍāla burn less brightly than a fire lit by a Brahmin?"—collapsing essentialist ritual purity.',
    teachingAnalogy:
      'Keeping the word "aristocrat" while redefining it to mean "anyone who acts with integrity and courage," stripping inherited titles of all magic.',
  },
  {
    id: 'arg-sn2289-khemaka-conceit',
    title: 'Argument Distinguishing Theoretical Self-View from Residual "I Am" Conceit (SN 22.89)',
    subfield: 'soteriological-fruition',
    proponent: 'Venerable Khemaka (SN 22.89 Khemaka Sutta)',
    sourceWork: 'Saṃyutta Nikāya 22.89',
    premises: [
      'P1: A noble trainee (Sotāpanna/Anāgāmī) has already abandoned *sakkāya-diṭṭhi* (explicit view identifying any of the five aggregates as self or belonging to self).',
      'P2: Yet when asked if he still senses "I am" (*asmī ti*), Khemaka admits a subtle, non-conceptual "I am" persists without locating it as "I am form" or "I am feeling."',
      'P3: Just as a freshly laundered cloth retains a lingering scent of soap-alkali until aired out completely, *asmimāna* (visceral self-comparison/conceit) lingers across the middle stages until full Arahantship.',
    ],
    bridgeRule: 'Cognitive vs. Affective-Habituated Layering: Conceptual refutation precedes affective-perceptual de-habituation.',
    conclusion:
      'Abandoning philosophical self-view at Stream-Entry does not immediately extinguish subtle pre-reflective "I am" conceit; full uprooting of *asmimāna* occurs only at Arahantship.',
    steelmanVersion:
      'This explains why intermediate stages (Once-Returner, Non-Returner) exist meaningfully in early Buddhist psychology: dismantling a worldview and dismantling deep somatic/affective habits operate on different timescales.',
    classicObjection:
      'If *asmimāna* persists, how can a Stream-enterer or Non-returner truly be free of *sakkāya-diṭṭhi*?',
    counterReply:
      'Khemaka’s own analogy solves it: the soap-powder (*sakkāya-diṭṭhi*, explicit reification of an aggregate as "this is my self") is washed away, whereas the faint odor (*asmimāna*, a diffuse background sense of "I am" comparable to the scent of a flower belonging to no single petal) takes continued contemplation of impermanence to evaporate.',
    seminarDebateMove:
      'Ask: "Have you ever logically convinced yourself a fear is irrational, yet felt the nervous habit linger?"—SN 22.89 maps that exact gap between *diṭṭhi* and *māna*.',
    teachingAnalogy:
      'Scrubbing garlic off a wooden cutting board: the cloves are completely gone (*sakkāya-diṭṭhi*), yet a faint aroma (*asmimāna*) lingers until repeated airing removes every trace.',
  },
];

export const addedProtocols: OperationalProtocol[] = [
  {
    id: 'proto-mn117-path-diagnostics',
    title: 'MN 117 Path-Triage Protocol (Sāsava vs. Anāsava & Threefold Loop)',
    subfield: 'eightfold-path',
    purpose:
      'Diagnose whether an ethical or meditative practice is merely reinforcing worldly merit/ego-pride (*sāsava*) or cultivating supramundane liberation (*anāsava*), and locate which of the three steering factors (View, Effort, Mindfulness) has stalled.',
    steps: [
      {
        phase: '1. Tier Audit (Sāsava vs. Anāsava)',
        operation:
          'Check whether the motivation behind speech, action, or concentration aims at reputational gain, pleasant rebirth, or identity-bolstering (*sāsava*) versus disenchantment and insight into the Four Noble Truths (*anāsava*).',
        edgeCaseFailure:
          'Dismissing mundane Right View/ethics as worthless (antinomianism) OR mistaking comfortable merit-making for liberating wisdom.',
      },
      {
        phase: '2. Forerunner Check (Sammā-diṭṭhi)',
        operation:
          'Verify whether the practitioner clearly discriminates wholesome from unwholesome manifestations of the current factor (e.g., Right Speech vs. clever gossip).',
        edgeCaseFailure:
          'Relying on vague good intentions without diagnostic clarity about subtle forms of harm or rationalization.',
      },
      {
        phase: '3. Steering-Loop Check (Vāyāma & Sati)',
        operation:
          'Audit whether Right Effort is actively abandoning the wrong variant and cultivating the right variant while Right Mindfulness holds the transition steady without repression.',
        edgeCaseFailure:
          'Forcing compliance via harsh willpower (suppression) or observing passively without effort to abandon unwholesomeness.',
      },
    ],
    workedCase: {
      scenario:
        'A conscientious practitioner keeps strict vegetarian precepts and daily charity yet feels chronic resentment toward "less ethical" peers and pride in their spiritual discipline.',
      diagnosis:
        'Ethics operates at a *sāsava* merit level hijacked by conceit (*māna*); sammā-diṭṭhi is missing the recognition that virtue exists to attenuate craving rather than feed ego-superiority. Apply MN 117’s steering loop: recognize pride as micchā-saṅkappa, exert Right Effort to drop comparison, and stabilize Right Mindfulness on non-ill-will.',
    },
    applyInDebateOrTeaching:
      'Use this protocol to bridge beginner moralism and advanced non-clinging without ever severing ethics from awakening.',
  },
  {
    id: 'proto-bojjhanga-thermostat',
    title: 'SN 46.53 Bojjhaṅga Mental-Balancing Protocol (Arousal vs. Tranquilization)',
    subfield: 'satipatthana-anapanasati',
    purpose:
      'Calibrate contemplative interventions dynamically when the mind becomes either sluggish/dull (*līna*) or restless/agitated (*uddhatā*), preventing practitioners from applying the wrong antidote.',
    steps: [
      {
        phase: '1. State Diagnosis via Sati',
        operation:
          'Use Right Mindfulness and clear comprehension to classify current mind-state: sluggish/constricted (sloth-torpor) OR over-energized/scattered (restlessness).',
        edgeCaseFailure:
          'Misreading subtle dullness/spaced-out calm as deep equanimity or samādhi.',
      },
      {
        phase: '2.Targeted Factor Selection (Arousers vs. Calmers)',
        operation:
          'If sluggish, cultivate the arousing triad: *dhammavicaya* (investigation), *viriya* (energy), *pīti* (rapture). If agitated, cultivate the calming triad: *passaddhi* (tranquility), *samādhi* (concentration), *upekkhā* (equanimity).',
        edgeCaseFailure:
          'Using calming breath-softening when drowsy (putting oneself to sleep) or forcing energetic analysis when hyper-anxious (fueling panic).',
      },
      {
        phase: '3. Re-equilibration & Soṇa Tuning',
        operation:
          'Monitor responsiveness just like tuning lute strings (AN 6.55) until energy and stillness balance in steady, bright clarity.',
        edgeCaseFailure:
          'Dogmatically forcing one fixed meditation script regardless of current mental climate.',
      },
    ],
    workedCase: {
      scenario:
        'During retreat, a meditator experiences racing conceptual insights accompanied by insomnia and heart palpitations, yet keeps aggressively practicing rapid body-scanning and analytical investigation.',
      diagnosis:
        'Classic *dhammuddhacca* (restlessness from excessive arousers): applying *dhammavicaya* and *viriya* to an already overheated mind acts like tossing dry sticks onto a bonfire (SN 46.53). Switch immediately to calming triad: whole-body softening (*passaddhi*), broad gentle contact (*samādhi*), and relaxed non-interference (*upekkhā*).',
    },
    applyInDebateOrTeaching:
      'Demonstrates that early Buddhist meditation is empirically adaptive diagnostics, never one-size-fits-all technique worship.',
  },
  {
    id: 'proto-cetana-causal-audit',
    title: 'Multi-Causal Kamma & Mirror-Reflection Audit (AN 6.63 + SN 36.21 + MN 61)',
    subfield: 'kamma-cetana',
    purpose:
      'Distinguish ethical agency, non-kammic natural causation, and character-context effects when evaluating suffering, moral responsibility, and difficult decisions.',
    steps: [
      {
        phase: '1. Non-Fatalist Cause Sifting (SN 36.21)',
        operation:
          'When analyzing pain or misfortune, screen out the seven non-kammic causes (physiology, climate, improper care, external injustice/assault) before invoking speculative past-life kamma.',
        edgeCaseFailure:
          'Victim-blaming ("they must have done something in a past life") or neglecting medical/structural remedies.',
      },
      {
        phase: '2. Volitional Root Inspection (AN 6.63 & MN 61)',
        operation:
          'Before, during, and after action, test underlying *cetanā*: is it driven by greed, hatred, or delusion, and does it lead to self-harm, other-harm, or both?',
        edgeCaseFailure:
          'Excusing harmful actions via superficial rationalizations ("I meant well") without checking foreseeable harm.',
      },
      {
        phase: '3. Ganges-Solvent Cultivation (AN 3.99)',
        operation:
          'Respond to past errors not with paralyzed guilt, but with MN 61 disclosure/restraint and broad cultivation of virtue, samādhi, and wisdom to expand the "river" in which minor slips dissolve.',
        edgeCaseFailure:
          'Fatalistic despair ("my bad karma makes liberation impossible").',
      },
    ],
    workedCase: {
      scenario:
        'A community member loses their livelihood in an economic downturn and falls ill, concluding that past-life kamma has doomed them and refusing medical or community assistance.',
      diagnosis:
        'Pubbekatahetuvāda error: SN 36.21 classifies illness and external economic shocks largely under physiological, environmental, and systemic conditions—not irreversible personal doom. Mobilize medical care, mutual aid (DN 5/DN 31 logic), and present wholesome cetanā.',
    },
    applyInDebateOrTeaching:
      'Equips students to defend Buddhist kamma rigorously against both fatalism and secular caricatures.',
  },
  {
    id: 'proto-kalama-canki-epistemic-filter',
    title: 'Kālāma–Caṅkī Epistemic Verification Protocol (AN 3.65 + MN 95 + MN 47)',
    subfield: 'early-epistemology',
    purpose:
      'Evaluate a spiritual claim, teacher, or ethical norm systematically—avoiding both gullible authoritarianism and lazy relativism.',
    steps: [
      {
        phase: '1. Authority-Filter (AN 3.65)',
        operation:
          'Bracket appeals to tradition, scripture, lineage charisma, or deductive plausibility alone as non-conclusive epistemic grounds.',
        edgeCaseFailure:
          'Treating "bracket non-conclusive authority" as "reject all expertise and trust random personal hunches."',
      },
      {
        phase: '2. Behavioral & Ethical Audit (MN 47 & AN 3.65)',
        operation:
          'Observe over time whether the teaching and its proponent decrease greed, hatred, and delusion, remain consistent in private and public, and stand up to scrutiny by the wise (*viññū*).',
        edgeCaseFailure:
          'Overlooking abusive or hypocritical conduct because of impressive rhetoric or charisma.',
      },
      {
        phase: '3. Truth-Guarding Discipline (MN 95)',
        operation:
          'Until personally realized through practice, state convictions modestly ("this is my working confidence," *saccānurakkhaṇā*) rather than absolutizing unverified claims (*idaṃ eva saccaṃ*), then run the empirical apprenticeship.',
        edgeCaseFailure:
          'Claiming premature enlightenment or dogmatic exclusivity before direct verification.',
      },
    ],
    workedCase: {
      scenario:
        'A charismatic teacher claims an esoteric shortcut beyond ethics, cites ancient lineage, and demands unquestioning obedience while displaying greed for wealth and intolerance of critique.',
      diagnosis:
        'Fails both AN 3.65 (lineage appeal + fuels lobha/dosa/moha) and MN 47 (behavioral audit reveals defiled states under eye/ear observation). Reject epistemic trust immediately without waiting for mystical verification.',
    },
    applyInDebateOrTeaching:
      'Turns the Kālāma and Caṅkī Suttas into an operational critical-thinking toolkit for spiritual communities and philosophy seminars.',
  },
  {
    id: 'proto-fetter-diagnostic-map',
    title: 'Four-Stage Fetter & Liberation Diagnostic (AN 10.13 + SN 22.89 + MN 70)',
    subfield: 'soteriological-fruition',
    purpose:
      'Accurately differentiate genuine soteriological maturation across Stream-Entry, Once-Return, Non-Return, and Arahantship from counterfeit claims or conceptual misunderstandings of awakening.',
    steps: [
      {
        phase: '1. Cognitive-Ritual Baseline (Fetters 1–3)',
        operation:
          'Test whether theoretical self-identification with the aggregates (*sakkāya-diṭṭhi*), existential doubt about the path (*vicikicchā*), and superstitious rule-fetishism (*sīlabbata-parāmāsa*) have ceased alongside unbroken ethical integrity (*ariyakanta-sīla*).',
        edgeCaseFailure:
          'Confusing intellectual agreement with *anattā* for genuine Stream-Entry while broken precepts or deep path-doubt remain.',
      },
      {
        phase: '2. Affective Reactivity Check (Fetters 4–5)',
        operation:
          'Audit whether sensual craving (*kāma-rāga*) and anger/ill-will (*vyāpāda*) merely subsided temporarily in meditation (suppression) or no longer arise even under provocation.',
        edgeCaseFailure:
          'Mistaking temporary jhāna serenity for Anāgāmī status, only to erupt in anger outside the cushion.',
      },
      {
        phase: '3. Conceit & Residual-Scent Check (Fetters 6–10)',
        operation:
          'Look for subtle *asmimāna* ("I am awakened / better / equal / worse"), subtle craving for meditative bliss (*rūpa/arūpa-rāga*), and residual restlessness—remembering SN 22.89’s soap-scent analogy.',
        edgeCaseFailure:
          'Dismissing a genuine trainee as unawakened because faint *asmimāna* remains, OR declaring someone an Arahant while subtle conceit and subtle anger persist.',
      },
    ],
    workedCase: {
      scenario:
        'After a peak retreat experience of spacious stillness, a meditator announces they are an Arahant because they can describe *anattā* fluently—yet grows defensive and irritable when criticized by peers.',
      diagnosis:
        'Fails Fetter 5 (*vyāpāda* / ill-will) and Fetter 8 (*māna* / conceit): irritability under critique shows *vyāpāda* is not uprooted (so not even Anāgāmī, let alone Arahant), and intellectual fluency on *anattā* has mistaken conceptual comprehension for eradication of *asmimāna*.',
    },
    applyInDebateOrTeaching:
      'Provides non-sectarian, textually grounded safeguards against premature awakening claims.',
  },
];

export const addedWisdom: string[] = [
  'MN 117 turns the Eightfold Path from a ladder into a three-part engine: Right View spots the target, Right Effort shifts the weight, and Right Mindfulness holds the course.',
  'Sāsava virtue earns better rooms inside saṃsāra; anāsava virtue walks out the front door.',
  'Mindfulness without clear comprehension (*sampajañña*) is just staring; with ardency and discernment, it unravels craving.',
  'First dart: the body hurts. Second dart: the story insists "this shouldn’t happen to me." Satipaṭṭhāna intercepts the second dart at *vedanā*.',
  'SN 46.53 treats meditation like thermodynamics: never throw energetic fuel onto a restless fire, nor cold tranquilizers onto a drowsy lamp.',
  'Jhāna is not hypnotic numbness; in MN 111 Sāriputta watches mental factors flicker and fade inside every absorption like clear water over pebbles.',
  'Pre-Buddhist formless spheres quiet the surface of consciousness; only vipassanā pulls out the root of clinging beneath them.',
  'Cessation (*nirodha-samāpatti*) differs from death because life-warmth and bright sense faculties wait undisturbed beneath the quiet.',
  'Calling kamma *cetanā* (AN 6.63) rescues ethics from both external ritual taboos and helpless fatalism.',
  'When someone blames cancer or poverty on past-life karma, SN 36.21 replies sharply: seven of eight causes of feeling have nothing to do with kamma.',
  'AN 3.99 replaces karmic bookkeeping with chemistry: the same spoonful of salt ruins a teacup yet disappears in the Ganges.',
  'In MN 61, conscience is a mirror held before, during, and after action—designed for clear adjustment, never self-hatred.',
  'The Kālāma Sutta does not say "believe whatever you like"; it says test every doctrine by whether it shrinks greed, hatred, and delusion under wise scrutiny.',
  'MN 95’s honesty rule (*saccānurakkhaṇā*): say "this is my trusted map," never "only my map is true," until you have walked the canyon yourself.',
  'Papañca (MN 18) is the exact moment bare contact becomes an ego-drama that ends up bossing around the thinker who started it.',
  'In DN 5, King Mahāvijita solves crime not with sharper axes or richer altars, but with grain for farmers, capital for traders, and fair wages for workers.',
  'DN 27 reduces divine-right kingship to a town hire: *Mahāsammata* earns a portion of rice strictly for keeping justice fair.',
  'Stream-Entry breaks *sakkāya-diṭṭhi* (belief in a fixed self) at once, while *asmimāna* (the lingering soap-scent of "I am") fades only at Arahantship.',
];

export const teachingScripts: TeachingScript[] = [
  {
    id: 'teach-eightfold-cybernetic',
    topic: 'Noble Eightfold Path as Feedback Loop (MN 117)',
    subfield: 'eightfold-path',
    noviceExplanation:
      'People often imagine the Eightfold Path as eight school grades you graduate one by one: first finish Right Speech, then move to Right Action, and finally reach Wisdom at the end. Actually, the Buddha compares it to a team working together: even basic ethical integrity needs a bit of Right View to recognize harm, Right Effort to steer away from it, and Right Mindfulness to notice when you slip. As ethics stabilizes your mind, meditation deepens, which sharpens your wisdom—feeding back into even cleaner ethics.',
    expertDefense:
      'In MN 117 (*Mahācattārīsaka Sutta*), the Buddha explicitly frames *sammā-diṭṭhi* as forerunner (*pubbaṅgama*) while showing that *diṭṭhi*, *vāyāma*, and *sati* circle around (*anuparidhāvanti*) every factor from Right Intention to Right Livelihood. Simultaneously, MN 117 differentiates *sāsava* (mundane merit-partaking) factors from *anāsava lokuttara* (supramundane path) factors and appends *sammā-ñāṇa* and *sammā-vimutti* as the tenfold Arahant fruition, preventing both linear reductionism and antinomian neglect of sīla.',
    socraticSequence: [
      'If wisdom is the "end" of the path, how could a beginner know what counts as Right Speech or Right Livelihood without some initial Right View?',
      'Conversely, if you already hold clear philosophical Right View intellectually, why does MN 44 still insist on training ethics (*adhisīla*) and concentration (*adhicitta*)?',
      'How does MN 117’s distinction between *sāsava* and *anāsava* factors reconcile the paradox that Right View comes both first and last?',
    ],
    memorableAnalogy:
      'Learning to play chamber music: basic posture (sīla), listening steadiness (samādhi), and reading the score (paññā) grow together in rehearsal rather than waiting years in separate rooms.',
    commonAudienceTrap:
      'Treating the Eightfold Path as a sequential checklist where ethics is discarded once meditation begins.',
  },
  {
    id: 'teach-satipatthana-active',
    topic: 'Satipaṭṭhāna Beyond Passive "Bare Attention" (MN 10 & MN 118)',
    subfield: 'satipatthana-anapanasati',
    noviceExplanation:
      'Modern mindfulness apps often say "just watch whatever happens without judging anything." In early Buddhism, mindfulness (*sati*) works alongside clear comprehension (*sampajañña*) and healthy diligence (*ātāpī*). You are not passively watching anger burn down the house; you clearly recognize "anger is present, this is harmful, here is how it arose and how it fades," while gently starving craving and grief so the mind grows steady and free.',
    expertDefense:
      'MN 10’s refrain anchors every contemplation in *ātāpī sampajāno satimā vineyya loke abhijjhā-domanassaṃ*, plus internal-external (*ajjhatta-bahiddhā*) observation of arising and passing (*samudaya-vaya-dhamma*), culminating in *dhammānupassanā*’s five analytical matrices (hindrances, aggregates, sense-bases, awakening factors, noble truths). Likewise, MN 118 sequences 16 steps across four tetrads so breath-awareness systematically fulfills all four satipaṭṭhānas and the seven bojjhaṅgas—combining somatic soothing, active ethical discrimination, and non-clinging insight.',
    socraticSequence: [
      'Look at MN 10’s opening phrase: why does the Buddha pair *satimā* with *ātāpī* (ardent) and *sampajāno* (clearly comprehending)?',
      'What changes psychologically when you shift from observing breath "in my nose" to observing body/feelings/mind "internally and externally" (*ajjhatta-bahiddhā*)?',
      'Why does *dhammānupassanā* analyze experience specifically through Hindrances, Aggregates, and Awakening Factors rather than "any random thoughts"?',
    ],
    memorableAnalogy:
      'An experienced botanist walking a forest: *sati* keeps attention on the trail, *sampajañña* distinguishes healing herbs from poison ivy, and *ātāpī* keeps walking instead of napping.',
    commonAudienceTrap:
      'Equating *sati* with value-neutral passivity that never distinguishes wholesome from unwholesome mental habits.',
  },
  {
    id: 'teach-jhana-vs-dry-insight',
    topic: 'Samatha, Vipassanā & Jhāna Pluralism (AN 4.170 & MN 111)',
    subfield: 'samatha-vipassana-jhana',
    noviceExplanation:
      'Meditators often argue endlessly: "Should I get deep meditative absorption (*jhāna*) first, or just do insight practice directly?" In AN 4.170, the elder Ānanda settles this calmly: people awaken in four ways—calm first then insight, insight first then calm, both yoked together side by side, or deep concentration settling right after intense insight excitement. Calm steadies the lens; insight sees impermanence through it. You need both at the moment of liberation.',
    expertDefense:
      'While MN 26 demonstrates that even the highest *arūpa* spheres learned under Āḷāra Kālāma and Uddaka Rāmaputta are conditioned (*saṅkhata*) and leave latent tendencies intact, MN 111 (*Anupada*) proves that *vipassanā* need not be anti-jhānic: Sāriputta dissects individual mental constituents inside every jhāna up to *ākiñcaññāyatana*. AN 4.170 codifies four canonical sequences culminating equally in fetter-cutting where calm and insight operate jointly.',
    socraticSequence: [
      'If deep formless absorptions don’t by themselves end rebirth (MN 26), why didn’t the Buddha abandon concentration training altogether?',
      'How does Sāriputta’s step-by-step analysis in MN 111 refute the view that jhāna is a blank trance incompatible with insight?',
      'In AN 4.170’s four modes, what invariant condition remains mandatory regardless of whether calm or insight comes first?',
    ],
    memorableAnalogy:
      'Focusing a telescope on a shaky boat: calm (*samatha*) stabilizes the tripod; insight (*vipassanā*) brings the star into sharp focus. Whether you build the tripod first or adjust optics while steadying it, both must align to see.',
    commonAudienceTrap:
      'Positing an irreconcilable war between "jhāna-only bliss" and "dry insight completely divorced from samādhi."',
  },
  {
    id: 'teach-kamma-non-fatalism',
    topic: 'Cetanā as Kamma Without Cosmic Fatalism (AN 6.63 & SN 36.21)',
    subfield: 'kamma-cetana',
    noviceExplanation:
      'Popular culture treats karma as fate: "If someone gets sick or mistreated, it must be past-life payback." The Buddha explicitly rejected that idea! In AN 6.63 he defined kamma as *intention*—choosing out of kindness or harm—and in SN 36.21 he told Sīvaka that illness, weather, accidents, and assaults are real non-kammic causes of pain. Karma is about your moral agency *now*, not blaming victims.',
    expertDefense:
      'Against both Vedic ritualism and Jain physical-particle determinism (*pubbekatahetuvāda*, MN 56/MN 101/AN 3.61), the Buddha ethicized kamma as *cetanā* (AN 6.63), embedded within multi-causal conditionality (*idappaccayatā*, SN 36.21’s eightfold etiology of feeling), character-sensitive proportionality (*AN 3.99 Loṇaphala*), and multi-temporal maturation (*MN 136*). Finally, MN 57’s fourth kamma—volition oriented toward abandoning craving via the Eightfold Path—resolves the cycle of action and rebirth entirely.',
    socraticSequence: [
      'If kamma is defined as *cetanā* (intention), how does the Buddha avoid judging accidental physical harm the same as deliberate cruelty?',
      'Why does AN 3.61 warn that claiming "everything experienced is caused by past kamma" destroys moral effort?',
      'Using AN 3.99’s salt-crystal simile, how can present spiritual cultivation transform the impact of past unwholesome deeds without magic?',
    ],
    memorableAnalogy:
      'Salt in a teacup vs. salt in the Ganges (AN 3.99): past deeds are real ingredients, yet the size and purity of your present mind-river determines whether they taste bitter or dissolve cleanly.',
    commonAudienceTrap:
      'Equating kamma with deterministic fatalism ("everything happens for a deserved past-life reason").',
  },
  {
    id: 'teach-kalama-canki-epistemology',
    topic: 'The Kālāma Criterion & Caṅkī’s Truth-Guarding (AN 3.65 & MN 95)',
    subfield: 'early-epistemology',
    noviceExplanation:
      'The Kālāma Sutta is famous for saying "don’t blindly believe scriptures, traditions, or teachers—see for yourself." Many people stop reading right there and assume Buddhism says "whatever you feel is true for you." Actually, the very next lines give a strict reality check: test whether an idea increases greed, hatred, and delusion or reduces them, and check how wise, ethical people assess its real-world harm or benefit.',
    expertDefense:
      'Read together, AN 3.65, MN 95 (*Caṅkī*), and MN 47 (*Vīmaṃsaka*) form a coherent fallibilist epistemology: rejecting external epistemic authoritarianism (*anussava, paramparā, piṭaka-sampadā*) and pure armchair speculation (*takka*) in favor of behavioral-ethical falsification, prolonged auditing of teachers (*MN 47*), epistemic modesty prior to verification (*saccānurakkhaṇā*, MN 95), and twelve-stage experiential realization (*saccānubodha* → *saccānupatti*).',
    socraticSequence: [
      'Why did the Buddha reject *takka* (mere logical reasoning) alongside *anussava* (oral tradition) in AN 3.65 and MN 95?',
      'How does the *viññū* ("wise") standard in AN 3.65 prevent Kālāma inquiry from collapsing into individual ego-bias?',
      'What exact epistemic boundary separates *saccānurakkhaṇā* (preserving truth) from *saccānubodha* (awakening to truth) in MN 95?',
    ],
    memorableAnalogy:
      'Testing a bridge before driving a truck across: you don’t trust the contractor’s brochure blindly, nor do you invent physics by personal mood—you inspect the pilings, test the load carefully, and trust only after it holds.',
    commonAudienceTrap:
      'Quoting AN 3.65 out of context as a blank check for "anything-goes" New Age relativism.',
  },
  {
    id: 'teach-civic-economics-caste',
    topic: 'Household Reciprocity, Civic Economy & Anti-Caste Critique (DN 31, DN 5, DN 27)',
    subfield: 'lay-civic-monastic-ethics',
    noviceExplanation:
      'Early Buddhism was never just forest monks ignoring society. In DN 31, the Buddha spells out two-way responsibilities between parents and kids, spouses, friends, teachers, and bosses and workers (including fair wages and vacation!). In DN 5, he advises a king that crime won’t stop through executions or animal sacrifices—stop poverty by giving farmers seed, merchants capital, and workers living wages. And in DN 27, he laughs at birth-caste pride by explaining kingship as an elected public job.',
    expertDefense:
      'The Dīgha Nikāya’s civic corpus integrates micro-reciprocity (*DN 31* six directions + *saṅgaha-vatthus*), universal empathy (*SN 55.7 attūpanāyika*), structural macro-economics (*DN 5*, *DN 26*), and satirical socio-genealogy (*DN 27 Mahāsammata* + *MN 93*) under a unified causal ethic: suffering has social-material conditions as well as psychological roots, and legitimacy belongs to functional justice and moral conduct rather than Vedic *jāti* or sacrificial slaughter.',
    socraticSequence: [
      'In DN 31, how does replacing directional worship with five-fold reciprocal duties reshape hierarchical relationships like employer–employee?',
      'Why does DN 5 diagnose violent banditry as an economic policy failure rather than an innate moral defect of poor subjects?',
      'What makes DN 27’s origin story of *Mahāsammata* an ironic subversion of Brahmanical caste and divine kingship rather than literal cosmology?',
    ],
    memorableAnalogy:
      'Fixing a leaking roof instead of punishing wet floorboards: DN 5 addresses poverty at its economic root while DN 31 weaves daily mutual accountability.',
    commonAudienceTrap:
      'Caricaturing early Buddhism as apolitical quietism indifferent to poverty, labor justice, or caste oppression.',
  },
  {
    id: 'teach-four-stages-fetters',
    topic: 'Four Stages of Awakening & Residual Conceit (AN 10.13 & SN 22.89)',
    subfield: 'soteriological-fruition',
    noviceExplanation:
      'Awakening in early Buddhism isn’t just an on/off light switch. First, a Stream-enterer sees through the illusion of a permanent separate self, drops crippling doubt, and stops treating rituals like magic—yet still gets annoyed or tempted sometimes. A Non-returner breaks all sensual craving and anger completely. Only an Arahant washes away even the faint lingering habit of "I am" pride and subtle restlessness.',
    expertDefense:
      'The fourfold *sāmaññaphala* taxonomy tracks the sequential severing of the ten fetters (*AN 10.13*, *MN 64*), cross-mapped onto the Threefold Training (*AN 3.85–86*), entry temperaments (*saddhānusārī* / *dhammānusārī*, *SN 25*, *MN 70*), dual Arahant profiles (*ubhatobhāga-vimutta* vs. *paññā-vimutta*, *MN 70*, *SN 12.70*), and Khemaka’s crucial distinction (*SN 22.89*) between conceptual *sakkāya-diṭṭhi* (cut at stream-entry) and affective-visceral *asmimāna* (cut at Arahantship), culminating in *sa-upādisesa* vs. *anupādisesa nibbāna* (*Iti 44*).',
    socraticSequence: [
      'Why does a Stream-enterer lose *sakkāya-diṭṭhi* yet still experience lingering *asmimāna* according to SN 22.89?',
      'How do *paññā-vimutta* Arahants in SN 12.70 prove that formless absorptions and psychic powers are unnecessary for full liberation?',
      'In Iti 44, what remains active in *sa-upādisesa nibbāna* so that the living Buddha still feels physical pain without suffering mentally?',
    ],
    memorableAnalogy:
      'Washing garlic off a cutting board (SN 22.89): Stream-entry scrubs off the actual garlic cloves (*sakkāya-diṭṭhi*), while Arahantship airs out even the lingering scent (*asmimāna*).',
    commonAudienceTrap:
      'Assuming anyone who still feels physical pain or hasn’t mastered psychic levitation cannot be fully awakened—or conversely claiming awakening while anger and conceit remain intact.',
  },
];
