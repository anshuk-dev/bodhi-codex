import type {
  ArgumentReconstruction,
  ConceptualChain,
  OperationalProtocol,
  TeachingScript,
} from '../../../types/philosophy.ts';

export const addedChains: ConceptualChain[] = [
  {
    id: 'chain-samkhya-proto-to-buddhist-critique',
    title: 'From Kaṭha Upaniṣad Chariot to Buddhist Critique of Formless Samāpatti',
    subfield: 'samkhya-yoga-proto-dualism',
    arcSummary:
      'Traces how proto-Sāṃkhya meditation layered consciousness into ascending subtleties culminating in isolated puruṣa, and why Gotama rejected that endpoint in MN 26.',
    synthesisTakeaway:
      'Isolating consciousness inside tranquil non-cognition (samāpatti) suspends gross agitation without uprooting latent craving or ignorance.',
    linkedConceptIds: ['proto-samkhya-chariot', 'alara-uddaka-samapatti', 'samkhya-purusa-prakrti-dualism'],
    steps: [
      {
        stepNumber: 1,
        label: 'Chariot Layering & Sensory Withdrawal',
        thinkerOrText: 'Kaṭha Upaniṣad 1.3.3–11, 2.3.10',
        claim:
          'Yogic ascent reverses cosmic emanation: reining senses into manas, buddhi, mahān, and avyakta to unveil the unmoved witness-passenger (puruṣa).',
        transitionWhy:
          'In practice, contemplative lineages sought progressively subtler meditative thresholds devoid of gross sensory content.',
      },
      {
        stepNumber: 2,
        label: 'Tri-colored Prakṛti & Isolation Ideal',
        thinkerOrText: 'Śvetāśvatara Upaniṣad 4.5 & Mokṣadharma',
        claim:
          'Disentangling passive witness-consciousness from active guṇas (sattva, rajas, tamas) promises final independence (kaivalya).',
        transitionWhy:
          'Wandering yogic masters in Greater Magadha systematized these withdrawn states into structured formless spheres.',
      },
      {
        stepNumber: 3,
        label: 'Āḷāra & Uddaka’s Formless Peaks',
        thinkerOrText: 'Ariyapariyesanā Sutta (MN 26)',
        claim:
          'Gotama rapidly masters the spheres of nothingness (ākiñcaññāyatana) and neither-perception-nor-non-perception (nevasaññānāsaññāyatana).',
        transitionWhy:
          'Upon emerging from absorption, Gotama observes that subtle clinging to meditative existence remains intact.',
      },
      {
        stepNumber: 4,
        label: 'Insight Beyond Mere Tranquility',
        thinkerOrText: 'MN 26 & Brahmajāla Sutta (DN 1)',
        claim:
          'The Buddha demotes formless absorptions from final liberation to conditioned meditative platforms requiring insight (paññā) into impermanence.',
        transitionWhy:
          'Liberation requires seeing conditioned arising and cessation, not retreating into an alleged permanent witness.',
        },
    ],
  },
  {
    id: 'chain-greater-magadha-to-brahmanical-response',
    title: 'Greater Magadha Challenge & Brahmanical Āśrama Domesticization',
    subfield: 'sramana-second-urbanization',
    arcSummary:
      'Explains how non-Vedic urban renouncers forced orthodox Brahmanism to adapt through interiorization and the four-stage āśrama model.',
    synthesisTakeaway:
      'What appears today as "classical Hindu four stages of life" was a creative legal-theological defense against young people leaving households for śramaṇa orders.',
    linkedConceptIds: ['greater-magadha-matrix', 'sramana-counterculture', 'varnasrama-critique-buddhism'],
    steps: [
      {
        stepNumber: 1,
        label: 'Second Urbanization & Independent Renouncers',
        thinkerOrText: 'Magadha–Kosala–Vajji Urban Belt',
        claim:
          'Agrarian surplus and merchant wealth allowed full-time homeless mendicants (Buddhists, Jains, Ājīvikas) to flourish outside Vedic hearth rituals.',
        transitionWhy:
          'Young sons of elite households began ordaining immediately without marrying, sparking alarm among householder guardians.',
      },
      {
        stepNumber: 2,
        label: 'Kutūhalasālā & Royal Patronage Competition',
        thinkerOrText: 'DN 2, DN 9, & MN 76',
        claim:
          'Kings like Bimbisāra, Ajātasattu, and Pasenadi patronized competing ascetic orders in public debate parks based on charisma and ethical clarity.',
        transitionWhy:
          'Vedic exclusivism could no longer rely solely on hereditary clan monopoly in eastern cities.',
      },
      {
        stepNumber: 3,
        label: 'Dharmasūtra Four-Āśrama Synthesis',
        thinkerOrText: 'Gautama & Baudhāyana Dharmasūtras',
        claim:
          'Early Brahmanical jurists initially treated lifelong renunciation as an alternative option (vikalpa), before Manu/later Dharmaśāstras sequenced student, householder, forest-dweller, and renouncer (saṃnyāsa) serially.',
        transitionWhy:
          'Sequencing saṃnyāsa after paying one’s debts to sages, gods, and ancestors neutralized the śramaṇa critique while preserving family ritual continuity.',
      },
      {
        stepNumber: 4,
        label: 'Buddhist Counter-Reaffirmation of Timely Renunciation',
        thinkerOrText: 'Raṭṭhapāla Sutta (MN 82) & Dhammapada',
        claim:
          'Early Buddhists rejected deferring awakening until old age, arguing that death waits for no ritual debt and ethical-contemplative urgency applies at any age.',
        transitionWhy:
          'The structural tension between household ritual continuity and immediate renunciation remained a defining cultural divide of ancient India.',
      },
    ],
  },
  {
    id: 'chain-brahmajala-epistemic-errors',
    title: 'How Contemplative Experience Turns into Eternalist & Creator Dogmas (DN 1)',
    subfield: 'brahmajala-sixty-two-views',
    arcSummary:
      'Maps the exact psychological chain by which genuine yogic attainments generate cosmic creationism, eternalism, and fortuitous origination in the Brahmajāla Sutta.',
    synthesisTakeaway:
      'Metaphysical errors in DN 1 are rarely sheer lies; they are over-generalizations from genuine but finite meditative memory.',
    linkedConceptIds: ['brahmajala-sixty-two-grid', 'ekaccasassatavada-brahma-delusion', 'pubbanta-eighteen-views'],
    steps: [
      {
        stepNumber: 1,
        label: 'Genuine Contemplative Attainment',
        thinkerOrText: 'Brahmajāla Sutta (DN 1.1.30–34, 1.2.2–6)',
        claim:
          'An ardent meditator attains concentration capable of recalling thousands of past lives or decades of cosmic contraction and expansion.',
        transitionWhy:
          'Direct first-person memory feels overwhelmingly authoritative compared to mere hearsay.',
      },
      {
        stepNumber: 2,
        label: 'Horizon Illusion (As Far Back As I Remember = Always)',
        thinkerOrText: 'DN 1.1.31 & 1.2.5',
        claim:
          'Recalling back to Brahmā’s palace (or to the moment after Asaññasattā) and seeing nothing prior, the meditator assumes that boundary is the absolute origin of everything.',
        transitionWhy:
          'Absence of memory before point T is confused with absolute non-existence or beginningless stasis before point T.',
      },
      {
        stepNumber: 3,
        label: 'Ontological Reification & Dogmatic Exclusion',
        thinkerOrText: 'DN 1.1.35 & 1.2.32',
        claim:
          'The meditator crystallizes the memory-horizon into a metaphysical thesis ("Brahmā created us," "Self and world are eternal," or "I arose without cause") and declares "only this is true!"',
        transitionWhy:
          'Once a theory becomes an identity anchor, pleasant or neutral feeling attached to the view breeds craving.',
      },
      {
        stepNumber: 4,
        label: 'Second-Order Liberation via Vedanā Comprehension',
        thinkerOrText: 'DN 1.3.32–74',
        claim:
          'The Tathāgata diagnoses all sixty-two outcomes as conditioned by phassa and vedanā, achieving release without clinging to any ontological boundary.',
        transitionWhy:
          'Understanding *how* metaphysical certainty forms dissolves the urge to champion one speculative camp against another.',
      },
    ],
  },
  {
    id: 'chain-upani-to-nikaya-self-refutation',
    title: 'Dialectical Arc from Upaniṣadic Self-Models to the Five-Aggregate Deconstruction',
    subfield: 'upanisadic-atman-brahman',
    arcSummary:
      'Shows how the early Nikāyas systematically address every major Upaniṣadic candidate for Ātman—body, breath, feeling, cognition, and unseen witness—turning each into an object of anattā inquiry.',
    synthesisTakeaway:
      'Every feature of Upaniṣadic Ātman (permanence, bliss, autonomous control) is explicitly inverted in the Anattalakkhaṇa criteria.',
    linkedConceptIds: ['upani-atman-brahman', 'antaryamin-inner-controller', 'yajnavalkya-neti-neti'],
    steps: [
      {
        stepNumber: 1,
        label: 'Positive Substance Identification',
        thinkerOrText: 'Taittirīya 2.1 & Chāndogya 6.8–16',
        claim:
          'Ātman–Brahman is characterized as real/permanent (satya), conscious (jñāna/cit), infinite (ananta), blissful (ānanda), and inner controller (antaryāmin).',
        transitionWhy:
          'Seekers searched within bodily and mental strata for something satisfying those exact criteria.',
      },
      {
        stepNumber: 2,
        label: 'Threefold Anattā Diagnostic Criterion',
        thinkerOrText: 'Anattalakkhaṇa Sutta (SN 22.59)',
        claim:
          'The Buddha asks: Is each aggregate (rūpa, vedanā, saññā, saṅkhārā, viññāṇa) permanent or impermanent? Does it yield mastery (vasa) or affliction (ābādha)?',
        transitionWhy:
          'Notice how "permanent, blissful, autonomous controller" mirrors the exact Upaniṣadic Ātman definition!',
      },
      {
        stepNumber: 3,
        label: 'Closing the "Pure Witness" Loophole',
        thinkerOrText: 'Mahātaṇhāsaṅkhaya Sutta (MN 38) & Sabbāsava (MN 2)',
        claim:
          'Consciousness (viññāṇa) itself is conditioned by sense-organ and object—no unconditioned witness hides behind the five aggregates.',
        transitionWhy:
          'This blocks the Yājñavalkya/Sāti move of rescuing an unchanging seer behind changing thoughts.',
      },
      {
        stepNumber: 4,
        label: 'Soteriological Liberation Without Substratum',
        thinkerOrText: 'Alagaddūpama Sutta (MN 22)',
        claim:
          'Disenchantment and release happen precisely by relinquishing all "I-making" (ahaṅkāra) rather than locating a cosmic Self.',
        transitionWhy:
          'Non-self ceases to be a theoretical negation and functions as direct liberation from existential anxiety.',
      },
    ],
  },
  {
    id: 'chain-ajivika-jain-buddhist-agency',
    title: 'Spectrum of Moral Agency: Fatalism → Physical Karma → Intentional Cetanā',
    subfield: 'sramana-karma-epistemology',
    arcSummary:
      'Positions Ājīvikas, Early Jains, and Early Buddhists along an ascending axis of moral agency and psychological inwardness.',
    synthesisTakeaway:
      'As the locus of karma shifts from cosmic fate to physical soot to mental volition, soteriology shifts from helpless endurance to mindful cognitive transformation.',
    linkedConceptIds: ['makkhali-gosala-niyati', 'jain-kamma-vs-buddhist-cetana', 'devadaha-threefold-critique'],
    steps: [
      {
        stepNumber: 1,
        label: 'Zero Moral Causality (Niyati)',
        thinkerOrText: 'Makkhali Gosāla (DN 2.20)',
        claim:
          'Human exertion (purisakāra) and moral conduct cannot accelerate, delay, or alter liberation; 8.4 million eons run automatically.',
        transitionWhy:
          'This position obliterates ethical responsibility, provoking fierce rebuttal from both Jains and Buddhists.',
      },
      {
        stepNumber: 2,
        label: 'Strict Physical-Liability Karma (Āsava & Nirjarā)',
        thinkerOrText: 'Nigaṇṭha Nātaputta (Ācārāṅga, MN 56, MN 101)',
        claim:
          'Actions truly bind and liberate, but karma behaves like physical dust sticking upon bodily/verbal contact even without full intention—requiring painful tapas to burn off.',
        transitionWhy:
          'Requiring bodily mortification and punishing accidental contact prompted the Buddha’s epistemic and ethical critique.',
      },
      {
        stepNumber: 3,
        label: 'Volitional Primacy (Cetanā)',
        thinkerOrText: 'Nibbedhika Sutta (AN 6.63) & Upāli Sutta (MN 56)',
        claim:
          'Volition (cetanā) is the decisive karmic driver; bodily and verbal deeds inherit their ethical valence from the mind directing them.',
        transitionWhy:
          'Locating kamma in cetanā makes present mental vigilance—not physical pain—the arena of liberation.',
      },
      {
        stepNumber: 4,
        label: 'Open Multi-Conditional Causality',
        thinkerOrText: 'Sīvaka Sutta (SN 36.21) & AN 3.61',
        claim:
          'Past kamma is one conditioning stream among biological, environmental, and present volitional factors, preserving genuine transformative freedom right now.',
        transitionWhy:
          'Ethics avoids both fatalistic despair and obsessive guilt over unavoidable physical accidents.',
      },
    ],
  },
  {
    id: 'chain-empiricism-materialism-debate',
    title: 'From Ajita’s Hair-Blanket Physicalism to Pāyāsi’s Experimental Materialism',
    subfield: 'six-teachers-samannaphala',
    arcSummary:
      'Follows the maturation of ancient Indian physicalism from Ajita’s declarative rejection of merit in DN 2 to Pāyāsi’s systematic empirical objections in DN 23.',
    synthesisTakeaway:
      'Ancient Indian physicalists moved beyond mere assertion to rudimentary empirical testing—forcing Buddhist interlocutors to sharpen non-materialist epistemology.',
    linkedConceptIds: ['ajita-kesakambali-materialism', 'carvaka-lokayata-hedonism-nuance', 'payasi-empirical-reductio'],
    steps: [
      {
        stepNumber: 1,
        label: 'Elemental Reductionism',
        thinkerOrText: 'Ajita Kesakambalī (DN 2.23)',
        claim:
          'The human person is nothing beyond the four physical elements plus sense-faculties dissolving into space; death leaves only ashes and dove-colored bones.',
        transitionWhy:
          'Skeptical rulers and nobles sought concrete observational confirmation rather than priestly dogma.',
      },
      {
        stepNumber: 2,
        label: 'Proto-Experimental Testing',
        thinkerOrText: 'Chieftain Pāyāsi (DN 23)',
        claim:
          'Pāyāsi weighs condemned prisoners before and after death, seals them in airtight jars, and instructs dead friends to send messages—finding zero empirical trace of a departing soul.',
        transitionWhy:
          'These tests appear devastating against any view claiming a physical soul-bird flies out of the mouth.',
      },
      {
        stepNumber: 3,
        label: 'Analogical & Verificationist Rebuttal',
        thinkerOrText: 'Kumāra Kassapa (DN 23)',
        claim:
          'Kassapa distinguishes coarse bodily mass from subtle conditioned continuity using dreams, latent fire in wood-sticks, and breath-sound in a conch—showing Pāyāsi’s scales cannot measure mental phenomena.',
        transitionWhy:
          'Buddhist rebuttal exposes that absence of gross physical weight does not refute subtle causal continuity.',
      },
      {
        stepNumber: 4,
        label: 'Legacy in Later Pramāṇa Debates',
        thinkerOrText: 'Dharmakīrti’s Pramāṇavārttika (Pramāṇasiddhi)',
        claim:
          'Later Buddhist logicians inherit this exact anti-physicalist defense, proving mind-stream continuity cannot reduce to dead elemental brain/body matter.',
        transitionWhy:
          'The DN 23 exchange seeded over a millennium of Indian mind-body philosophy.',
      },
    ],
  },
  {
    id: 'chain-sramana-epistemic-validation',
    title: 'Four Pre-Buddhist Epistemic Authorities and the Buddhist Pivot',
    subfield: 'sramana-karma-epistemology',
    arcSummary:
      'Compares the four main ways truth was authorized in 6th–5th c. BCE India—Vedic revelation, pure reasoning, yogic absorption, and sense-empiricism—against the Buddha’s experiential-diagnostic standard.',
    synthesisTakeaway:
      'In Sangārava Sutta (MN 100), the Buddha categorizes teachers by epistemic warrant (traditionalists, rationalists, direct experientialists), placing himself squarely among direct knowers without reifying absorption.',
    linkedConceptIds: ['tevijja-blind-leading-blind', 'vibhajjavada-vs-syadvada', 'avyakata-vs-amaravikkhepa'],
    steps: [
      {
        stepNumber: 1,
        label: 'Vedic Śruti / Anussava (Traditionalists)',
        thinkerOrText: 'Tevijja Brahmins (DN 13, MN 100)',
        claim:
          'Truth resides in unbroken oral transmission of ancient seers’ hymns.',
        transitionWhy:
          'Exposed as "blind leading the blind" when no living teacher has directly verified the claimed reality.',
      },
      {
        stepNumber: 2,
        label: 'Takka / Vīmaṃsā (Pure Speculative Rationalists)',
        thinkerOrText: 'DN 1 Rationalists & MN 76 Takkī',
        claim:
          'Reason alone can deduce eternalism, partial mind-eternalism, or cosmic finitude.',
        transitionWhy:
          'Critiqued in MN 76 & DN 1 because speculative logic is both well-reasoned and ill-reasoned—capable of arguing opposite conclusions equally well.',
      },
      {
        stepNumber: 3,
        label: 'Coarse Sense-Perception Only',
        thinkerOrText: 'Pāyāsi / Lokāyata (DN 23)',
        claim:
          'Only directly weighed, touched, or visually observed physical entities exist.',
        transitionWhy:
          'Refuted by showing even ordinary fire-potential, dreams, and mental pain escape crude scales.',
      },
      {
        stepNumber: 4,
        label: 'Direct Experiential Verification (Sāmaṃyeva Dhammaṃ Abhiññāya)',
        thinkerOrText: 'MN 100 (Sangārava) & MN 95 (Caṅkī)',
        claim:
          'The Buddha grounds Dharma in personal, repeatable phenomenological testing of greed, hatred, and delusion’s cessation—avoiding hearsay, dry rationalism, and physicalist dogmatism alike.',
        transitionWhy:
          'Epistemology becomes soteriologically accountable rather than a spectator sport.',
      },
    ],
  },
];

export const addedArguments: ArgumentReconstruction[] = [
  {
    id: 'arg-uddalaka-sat-monism',
    title: 'Uddālaka Āruṇi’s Ex Nihilo Argument for Non-Dual Sat',
    subfield: 'upanisadic-atman-brahman',
    proponent: 'Uddālaka Āruṇi',
    sourceWork: 'Chāndogya Upaniṣad 6.2.1–2 & 6.14',
    premises: [
      'Some thinkers claim that in the beginning there was only non-being (asat) and from non-being, being (sat) arose.',
      'Yet how could being possibly arise from sheer non-being? ("katham asataḥ saj jāyeta?")',
      'Empirical transformations like clay turning into pots or gold into ornaments show that diverse names and forms are mere verbal modifications (vācārambhaṇam) of one persistent underlying reality.',
    ],
    bridgeRule:
      'Ex Nihilo Impossibility & Substrate Principle: Novel effects cannot spring from absolute nothingness, nor do diverse appearances alter the unity of their material-conscious substratum.',
    conclusion:
      'Therefore, in the beginning there was Being (Sat) alone, one without a second, which constitutes the true self of all beings ("tat tvam asi").',
    steelmanVersion:
      'Ontological conservation requires an invariant ground beneath shifting phenomenal forms; treating distinct objects as radically separate substances mistakes linguistic labels for metaphysical divisions.',
    classicObjection:
      'Buddhist conditioned-process rebuttal (SN 12.15, SN 22.59): Rejecting "arising from absolute nothingness" does NOT force positing an eternal, monolithic Sat-substance; phenomena arise dependently from prior impermanent conditions (idappaccayatā), like flame passing from wick to wick without an eternal fire-essence.',
    counterReply:
      'Vedāntic rejoinder: Conditioned relays still require an ontological medium sustaining relational coherence, lest an infinite regress of unsupported moments collapse into chaos.',
    seminarDebateMove:
      'Show students that Chāndogya 6.2 is explicitly engaging a pre-Upaniṣadic *asat* cosmogony (like RV 10.129/TaittU 2.7)—proving early India already debated Being vs. Non-Being before the Buddha stepped between them in SN 12.15.',
    teachingAnalogy:
      'Clay and clay pots: Uddālaka says only "clay" is truly real; the Buddha counters that "clay" itself is a composite of changing elements and conditions with no permanent core.',
  },
  {
    id: 'arg-purana-kassapa-moral-nihilism',
    title: 'Pūraṇa Kassapa’s Inference from Cosmic Indifference to Akiriyavāda',
    subfield: 'six-teachers-samannaphala',
    proponent: 'Pūraṇa Kassapa',
    sourceWork: 'Sāmaññaphala Sutta (DN 2.17)',
    premises: [
      'A person who murders, tortures, and plunders along the south bank of the Ganges undergoes the exact same physical movements and natural surroundings as one who gives charity and practices restraint on the north bank.',
      'No cosmic ledger, deity, or unseen ritual mechanism visibly registers ethical merit (puñña) or demerit (pāpa) on physical actions.',
      'Therefore, moral labels of "evil" and "merit" are empty human conventions lacking causal efficacy.',
    ],
    bridgeRule:
      'Causal-Moral Anti-Realism: Unless actions trigger an objective causal payback (kiriyā), moral desert and karmic fruit do not exist.',
    conclusion:
      'From extreme cruelty there is no demerit, and from generosity, truthfulness, and self-control there is no merit (akiriyavāda).',
    steelmanVersion:
      'Physically identical muscular events—cutting flesh as a bandit vs. cutting flesh as a surgeon, or burning grain in arson vs. burning grain in ritual—exhibit no intrinsic physical force called "sin" or "merit."',
    classicObjection:
      'Buddhist rebuttal (DN 2.40–99, MN 56, AN 3.61): Physical geography along the Ganges banks is irrelevant because karmic efficacy resides in *cetanā* (mental volition), which measurably transforms the actor’s psychological character (remorse, cruelty, agitation vs. non-remorse, clarity, joy) here and now.',
    counterReply:
      'Hard-line Kassapa reply: Psychological guilt is merely conditioned social anxiety, not an objective metaphysical law of rebirth.',
    seminarDebateMove:
      'Challenge students to notice why King Ajātasattu—fresh from murdering his own father—found Kassapa’s doctrine both temporarily tempting and ultimately hollow.',
    teachingAnalogy:
      'Throwing a stone vs. throwing bread: physically both are parabolic trajectories through air, yet Kassapa ignores the psychological and relational consequences carved inside the mind that throws.',
  },
  {
    id: 'arg-makkhali-gosala-fatalism',
    title: 'Makkhali Gosāla’s Argument Against Free Effort (Purisakāra)',
    subfield: 'six-teachers-samannaphala',
    proponent: 'Makkhali Gosāla (Ājīvika)',
    sourceWork: 'Sāmaññaphala Sutta (DN 2.20)',
    premises: [
      'There is no causal efficacy (natthi hetu, natthi paccayo) to human virtue, vows, asceticism, or effort for altering the impurity or purity of beings.',
      'Every being’s sequence of births, pleasures, pains, and final perfection is strictly fixed across 8,400,000 great eons by destiny (niyati), circumstance (saṅgati), and inherent nature (bhāva).',
      'Just as a thrown ball of string unwinds completely to its fixed length and no further, neither fools nor wise ascetics can ripen unripened karma or eradicate ripened karma.',
    ],
    bridgeRule:
      'Necessitarian Exclusion Principle: If every state S(t) is exhaustively fixed by cosmic niyati, human initiative (purisakāra) can neither add nor subtract anything from the trajectory.',
    conclusion:
      'Both fools and wise beings alike will make an end of suffering solely upon completing their allotted cycle of transmigration (saṃsārasuddhi).',
    steelmanVersion:
      'Look at sincere ascetics who suffer misery and corrupt tyrants who thrive in health: moral effort fails to predict immediate fortune, suggesting an overarching non-moral cosmic script governs all outcomes.',
    classicObjection:
      'Buddhist critique (AN 3.61, AN 3.135): Gosāla’s thesis is practically self-defeating and ethically paralyzing—if effort changes nothing, Gosāla’s own teaching, preaching, and extreme Ājīvika nudity are absurdly pointless, and any distinction between wholesome restraint and reckless cruelty collapses.',
    counterReply:
      'Ājīvika necessitarian defense: Preaching fatalism and practicing extreme austerity are not free choices trying to change fate—they are themselves the predetermined final-stage phenomena written into niyati for supremely white souls!',
    seminarDebateMove:
      'Draw the exact parallel with modern "hard determinism / fatalism" debates: does determinism negate the causal efficacy of *deliberation itself* (fatalism, which Gosāla holds) or work *through* deliberation (compatibilism)?',
    teachingAnalogy:
      'A pre-recorded movie reel: even if a character inside the film shouts "I’m trying harder!", the frames on the reel were printed before the projector turned on.',
  },
  {
    id: 'arg-ajita-elemental-reduction',
    title: 'Ajita Kesakambalī’s Four-Element Dissolution Argument',
    subfield: 'six-teachers-samannaphala',
    proponent: 'Ajita Kesakambalī',
    sourceWork: 'Sāmaññaphala Sutta (DN 2.23)',
    premises: [
      'A human being is exhaustively constituted by the four great material elements (earth, water, fire, air).',
      'At death, each bodily element merges back into its corresponding external cosmic element-pool, while the sense faculties vanish into empty space (ākāsa).',
      'What remains after cremation are merely dove-colored bones and offerings turned to ash; both the fool and the wise person are cut off and annihilated.',
    ],
    bridgeRule:
      'Mereological Reductive Extinction: When a composite object possesses no non-physical bearer beyond its four material constituents, the dispersal of those constituents entails total cessation of the subject.',
    conclusion:
      'There is no other world, no karmic fruit of good or bad deeds, and no post-mortem survival of any sage or fool.',
    steelmanVersion:
      'Every observable function of speech, sensation, and locomotion tracks living bodily elements and vanishes instantly upon elemental disintegration—positing an invisible ghost-passenger multiplies entities without evidence.',
    classicObjection:
      'Buddhist critique (DN 1, DN 23, SN 12.15): Observing bodily cremation only proves the coarse physical form (rūpa) disperses; asserting *certainty* of total post-mortem mental cessation relies on a blind negative leap beyond direct perception while ignoring the causal power of intentional states (cetanā).',
    counterReply:
      'Materialist rejoinder: Burden of proof rests on whoever posits continuation after all four physical substrates dissolve.',
    seminarDebateMove:
      'Ask why Ajita calls even the "wise" and those claiming "there are realized recluses in the world" fools—he rejects not just afterlife, but even *this-life* awakening!',
    teachingAnalogy:
      'Four musicians disbanding after a concert: when each packs up and goes home, there is no invisible fifth "symphony-soul" floating off to heaven.',
  },
  {
    id: 'arg-sanjaya-fourfold-evasion',
    title: 'Sañjaya Belaṭṭhiputta’s Precautionary Epistemic Abstention',
    subfield: 'six-teachers-samannaphala',
    proponent: 'Sañjaya Belaṭṭhiputta',
    sourceWork: 'DN 1.2.24–28 & DN 2.32',
    premises: [
      'On transcendent or disputed topics (another world, spontaneous rebirth, fruits of good/bad deeds, post-mortem state of a Tathāgata), human debaters hold conflicting dogmatic stances without conclusive proof.',
      'Asserting any of the four logical options ("it is," "it is not," "it both is and is not," "it neither is nor is not") risks speaking falsehood, clinging through desire/aversion, or humiliating defeat in cross-examination.',
      'Peace of mind and intellectual safety lie in refusing commitment to any of the four corners.',
    ],
    bridgeRule:
      'Universal Epoche Rule: Where error, clinging, or debate risk exists, suspend judgment across all four truth-values.',
    conclusion:
      'I do not say it is so; I do not say it is otherwise; I do not say it is not so; nor do I say it is not not-so.',
    steelmanVersion:
      'For questions beyond direct sensory verification—especially metaphysical speculation—intellectual honesty demands admitting ignorance rather than faking certainty.',
    classicObjection:
      'Buddhist critique (DN 1.2.27, DN 2.33, MN 76): Universalized suspension collapses into paralysis on *practical ethical realities* (whether honesty, generosity, and harming produce verifiable suffering/welfare) and degenerates into cowardly evasion ("eel-wriggling").',
    counterReply:
      'Pyrrhonian-style rejoinder: Even practical action can follow appearances without holding dogmatic metaphysical beliefs.',
    seminarDebateMove:
      'Compare Sañjaya with Pyrrho of Elis (who accompanied Alexander to India): scholars debate whether Greek Pyrrhonism borrowed Indian fourfold-suspension tropes from śramaṇa sceptics!',
    teachingAnalogy:
      'Refusing to say whether a bridge is safe, unsafe, both, or neither when villagers are standing on the burning shore—prudence turns into paralysis.',
  },
  {
    id: 'arg-buddha-devadaha-past-karma',
    title: 'The Devadaha Epistemic Reductio Against Past-Karma Fatalism',
    subfield: 'sramana-karma-epistemology',
    proponent: 'Gotama Buddha vs. Nigaṇṭhas',
    sourceWork: 'Devadaha Sutta (MN 101)',
    premises: [
      'Nigaṇṭha ascetics assert that whatever pain, pleasure, or neutral feeling a person experiences now is caused solely by past deeds (pubbekatahetu), and that burning it out via present self-mortification guarantees future liberation.',
      'Yet the Nigaṇṭhas admit they do not directly know five critical facts: whether they existed in the past, what exact evil deeds they committed, how they committed them, how much suffering has been worn away, or how much remains.',
      'Without verifying those five facts, attributing current ascetic torture to burning off unseen past karma rests purely on blind conviction.',
    ],
    bridgeRule:
      'Epistemic Accountability Principle: A soteriological regimen inflicting severe bodily suffering requires direct causal verification that present pain exhausts past karmic debt rather than merely causing new distress.',
    conclusion:
      'The Jain theory of total past-karma determinism and ascetic self-mortification fails epistemic scrutiny; valid effort must directly observe and abandon present unwholesome states.',
    steelmanVersion:
      'If past karmic debt is a finite ledger (like paying off a loan), enduring intense hardship today discharges future painful repayment even without recalling every line item of the loan.',
    classicObjection:
      'Buddhist counter-argument in MN 101: Even on that loan model, you cannot tell whether your fierce austerity is paying off debt *or generating fresh aversion and conceit*—whereas mindful striving that directly observes greed, hatred, and delusion fading yields verifiable relief right now.',
    counterReply:
      'Jain defense: Kevalins (omniscient Jinas like Mahāvīra) *do* directly perceive the exact karma-particles falling away, providing reliable testimony for disciples.',
    seminarDebateMove:
      'Note how MN 101 also catches the Nigaṇṭhas in a contradiction: if present pain comes *solely* from past karma, then present ascetic pain isn’t caused by their voluntary exertion—so why claim credit for voluntary tapas?',
    teachingAnalogy:
      'Taking bitter poison claiming "it’s burning off an invisible hereditary curse from ten lifetimes ago" without knowing if the curse exists, how big it is, or if the poison is actually making you sicker.',
  },
  {
    id: 'arg-brahma-creator-genealogy',
    title: 'The Brahmajāla Psychological Derivation of Creator-Theism',
    subfield: 'brahmajala-sixty-two-views',
    proponent: 'Gotama Buddha',
    sourceWork: 'Brahmajāla Sutta (DN 1.2.2–6)',
    premises: [
      'When a world-system re-expands after cosmic contraction, one long-lived being from the Ābhassara realm happens to be reborn first in an empty Brahmā-mansion.',
      'Growing lonely, he wishes for other companions; shortly afterward, other Ābhassara beings whose merit expires naturally descend into that realm.',
      'The first-born deity commits the *post hoc ergo propter hoc* fallacy ("I wished they would come, and they appeared—therefore I am Great Brahmā, Creator and Father!"), while the newcomers conclude the older being created them.',
    ],
    bridgeRule:
      'Cognitive-Memory Projection Rule: When one of those later beings takes human birth, recalls only up to that Brahmā-realm life, and stops there, limited memory projects a conditioned, finite deity into an Eternal Creator.',
    conclusion:
      'Creator-theism is a partial-eternalist cognitive illusion (ekaccasassatavāda) generated by chronological priority, coincidental wishing, and truncated meditative memory.',
    steelmanVersion:
      'Notice the Buddha’s charitable realism: he does not accuse Brahmā or human prophets of cynical lying—both genuinely experienced extraordinary phenomena they honestly misread.',
    classicObjection:
      'Classical theist objection (later Nyāya/Vedānta): Even if a localized demiurge like Brahmā were deluded, that does not disprove an eternal, transcendent, non-localized Creator (Īśvara) who creates cosmic cycles themselves.',
    counterReply:
      'Buddhist rejoinder (later Abhidharma/Vasubandhu/Śāntarakṣita): An eternal, unchanging Īśvara cannot suddenly initiate temporal creation without either changing or depending on auxiliary conditions—contradicting his alleged unconditioned omnipotence.',
    seminarDebateMove:
      'Highlight how DN 1 anticipates modern cognitive science of religion (hyperactive agency detection + teleological bias) by two and a half millennia!',
    teachingAnalogy:
      'Waking up first in a dark theater, wishing the seats weren’t empty, and watching people walk in on schedule—convincing yourself your wish conjured the audience.',
  },
  {
    id: 'arg-assalayana-biological-parity',
    title: 'The Assalāyana–Vāseṭṭha Empirical Refutation of Varṇa Essentialism',
    subfield: 'sramana-second-urbanization',
    proponent: 'Gotama Buddha',
    sourceWork: 'Assalāyana Sutta (MN 93) & Vāseṭṭha Sutta (MN 98)',
    premises: [
      'Brahmin traditionalists claim only Brahmins are the legitimate offspring of Brahmā’s mouth, inherently superior and uniquely capable of spiritual purification.',
      'Yet across neighboring territories (Yona and Kamboja), only two fluid social statuses exist (masters and slaves) and swap reversibly; moreover, across all four varṇas, human birth, biological gestation, capacity for vice, and capacity for cultivating boundless loving-kindness are identical.',
      'Furthermore, physical nature shows no varṇa difference: fire kindled with sandalwood by a Brahmin and fire kindled with dog-trough wood by an outcaste burn with the same heat and light.',
    ],
    bridgeRule:
      'Biological & Moral Parity Criterion: Essential natural hierarchies must manifest in distinct biological species-marks or asymmetric physical/moral laws; where only conventional social names vary, essentialism fails.',
    conclusion:
      'Varṇa distinctions are historical, occupational conventions (vohāra), not natural or spiritual essences; moral conduct alone defines human nobility.',
    steelmanVersion:
      'Traditional varṇa defenders might argue that hereditary specialization preserves social order and ritual purity across generations.',
    classicObjection:
      'Buddhist rebuttal (MN 93 & DN 27): Social division of labor may be useful conventionally, yet turning functional guilds into birth-locked ontological castes creates cruelty and contradicts observable human equality.',
    counterReply:
      'Modern critical historiography note: While the Buddha decisively dismantled caste inside the Saṅgha and philosophically refuted birth-essentialism, lay society continued practicing endogamy outside monastic walls.',
    seminarDebateMove:
      'Ask why Dr. B. R. Ambedkar drew heavily on Assalāyana (MN 93) and Vāseṭṭha (MN 98) in his 20th-century Navayāna critique of Brahmanical hierarchy.',
    teachingAnalogy:
      'Testing water in four jars labeled gold, silver, clay, and wood: the container’s social label never changes the chemical purity of the water inside.',
  },
  {
    id: 'arg-payasi-kassapa-subtle-continuity',
    title: 'Kumāra Kassapa’s Analogical Defense Against Pāyāsi’s Verificationism',
    subfield: 'sramana-karma-epistemology',
    proponent: 'Venerable Kumāra Kassapa',
    sourceWork: 'Pāyāsi Sutta (DN 23)',
    premises: [
      'Pāyāsi denies afterlife and karmic rebirth because dead criminals lose weight/gain no weight, sealed jars show no escaping ghost, and dead friends fail to return with reports.',
      'However, many undeniable real phenomena—such as an asleep person’s vivid dream-travels while attendants watch an unmoved body, or latent fire inside dry fire-sticks not visible when split into splinters—cannot be detected by gross weighing or slicing.',
      'Similarly, demanding dead beings return from hell or heaven ignores cosmic moral constraints (just as an executed criminal cannot simply take lunch-leave from the executioner, nor would a bathed citizen jump back into a cesspool).',
    ],
    bridgeRule:
      'Methodological Pluralism Rule: Failing to detect phenomenon X with an instrument calibrated solely for macroscopic weight or visual form proves instrumental mismatch, not X’s non-existence.',
    conclusion:
      'Pāyāsi’s physicalist experiments fail to refute rebirth or moral causality, which operate through subtle psycho-karmic conditioning rather than detachable physical ghosts.',
    steelmanVersion:
      'Pāyāsi’s best challenge: Extraordinary claims about unseen post-mortem worlds should yield *some* public intersubjective evidence rather than relying on faith.',
    classicObjection:
      'Kassapa’s double answer: First, mental phenomena (dreams, volitions) already prove non-weighable reality in ordinary life; second, rebirth is directly observable via trained contemplative recollection (pubbenivāsānussati), not completely hidden.',
    counterReply:
      'Modern materialist reply: Dreams correlate tightly with REM brain activity, so Kassapa’s mind-weight contrast must eventually confront neuro-physical correlation debates.',
    seminarDebateMove:
      'Have students compare Pāyāsi’s corpse-weighing experiment in DN 23 (c. 4th–3rd c. BCE) with Duncan MacDougall’s famous 1907 "21 grams" soul-weighing experiment!',
    teachingAnalogy:
      'Chopping up a radio looking for the music inside, or weighing an SD card before and after saving a poem: information and mental continuity do not register as extra grams.',
  },
];

export const addedProtocols: OperationalProtocol[] = [
  {
    id: 'protocol-identify-dn2-teacher',
    title: 'Six-Teacher Attribution Protocol (Sāmaññaphala Sutta DN 2)',
    subfield: 'six-teachers-samannaphala',
    purpose:
      'Rapidly distinguish the six non-Buddhist śramaṇa masters by isolating their signature causal claim, metaphysical entities, and ethical implication.',
    steps: [
      {
        phase: '1. Scan for Causal & Moral Stance',
        operation:
          'Does the speaker assert actions yield zero merit/demerit (→ Kassapa), deny free effort due to fate (→ Gosāla), or endorse strict physical-karma restraint (→ Nātaputta)?',
        edgeCaseFailure:
          'Grouping Kassapa and Gosāla together; Kassapa gives no cosmology of 8.4M eons, while Gosāla builds an entire deterministic biology/cosmology.',
      },
      {
        phase: '2. Count the Fundamental Substances',
        operation:
          'If elemental constituents are named, count them: 4 elements dissolving at death (→ Ajita) vs. 7 eternal uncreated substances including sukha, dukkha, jīva (→ Pakudha).',
        edgeCaseFailure:
          'Mistaking Pakudha’s sword-between-substances example for Ajita’s materialism.',
      },
      {
        phase: '3. Check Epistemic Commitment',
        operation:
          'If every question receives a four-cornered refusal ("not so, not otherwise, not neither...") without positive doctrine, assign Sañjaya Belaṭṭhiputta.',
        edgeCaseFailure:
          'Confusing Sañjaya’s universal evasion with the Buddha’s selective avyākata silence on self-presupposing riddles.',
      },
    ],
    workedCase: {
      scenario:
        'A passage declares: "There is neither killer nor killed; a sharp blade merely enters the empty space between seven eternal, barren bodies—earth, water, fire, air, pleasure, pain, and life-soul."',
      diagnosis:
        'Pakudha Kaccāyana (Sattakāyavāda, DN 2.26). Key markers: seven substances, inclusion of sukha/dukkha/jīva, and eternalist non-interaction rather than Ajita’s four-element annihilation.',
    },
    applyInDebateOrTeaching:
      'Keep a 6-row cheat-grid on hand during text-reading seminars so students spot false merges instantly.',
  },
  {
    id: 'protocol-vedic-upani-buddhist-stratification',
    title: 'Textual Stratification Check: Vedic → Brāhmaṇa → Upaniṣad → Nikāya',
    subfield: 'vedic-yajna-rta',
    purpose:
      'Prevent chronological anachronisms by placing key Sanskrit/Pāli concepts in their proper historical stratum.',
    steps: [
      {
        phase: '1. Audit "Karma" & "Rebirth" Presence',
        operation:
          'Check whether "karman" means sacrificial ritual performance (Brāhmaṇa), desire-driven moral destiny (BṛhU 4.4.5 / ChU 5.10), physical dust (Early Jain), or volitional cetanā (Nikāyas).',
        edgeCaseFailure:
          'Reading Ṛgvedic hymns as if they already teach saṃsāra and mokṣa.',
      },
      {
        phase: '2. Audit "Brahman" vs. "Brahmā" & "Sāṃkhya"',
        operation:
          'Distinguish early prose Upaniṣadic monism (BṛhU, ChU) from later verse proto-Sāṃkhya Upaniṣads (Kaṭha, Śvetāśvatara) and classical Īśvarakṛṣṇa Sāṃkhya.',
        edgeCaseFailure:
          'Assuming Gotama read classical Advaita Vedānta (Śaṅkara, 8th c. CE) or classical Sāṃkhyakārikā (4th c. CE).',
      },
      {
        phase: '3. Cross-Check Greater Magadha Independence',
        operation:
          'Verify whether an idea (e.g., āsava, nigaṇṭha, niyati, samaṇa) belongs to eastern Greater Magadha śramaṇa culture rather than western Kuru–Pañcāla Vedism.',
        edgeCaseFailure:
          'Assuming every non-Buddhist concept in the Nikāyas derives from the Upaniṣads.',
      },
    ],
    workedCase: {
      scenario:
        'A student writes: "In the Brahmajāla Sutta, the Buddha refutes Śaṅkara’s Advaita doctrine of Māyā and classical Sāṃkhya’s twenty-five evolutes."',
      diagnosis:
        'Severe chronological anachronism (~1,200 years for Śaṅkara; ~800 years for classical Sāṃkhyakārikā). In DN 1, the Buddha critiques early eternalisms, partial eternalisms (like Brahmā creationism and mind-vs-sense dualism), and contemporary śramaṇa doctrines—not medieval systematic schools.',
    },
    applyInDebateOrTeaching:
      'Always verify textual stratum before claiming direct historical influence between Sanskrit and Pāli texts.',
  },
  {
    id: 'protocol-decode-brahmajala-62',
    title: 'Combinatorial Decoder for the 62 Brahmajāla Views (DN 1)',
    subfield: 'brahmajala-sixty-two-views',
    purpose:
      'Locate any speculative metaphysical theory inside the exact 18-Past / 44-Future coordinate grid of DN 1.',
    steps: [
      {
        phase: '1. Past Origin (18) vs. Future Destiny (44) Split',
        operation:
          'Ask: Does the claim concern origins, cosmic permanence, spatial borders, or present non-commitment (→ 18 Past: 4+4+4+4+2), OR post-mortem survival, death-extinction, or ultimate here-and-now bliss (→ 44 Future: 16+8+8+7+5)?',
        edgeCaseFailure:
          'Misplacing "five here-and-now nibbānas" in Past views; DN 1 places them at the climax of the 44 Future/goal views.',
      },
      {
        phase: '2. Apply the 3+1 Provenance Pattern (for Past Views)',
        operation:
          'Check whether the view stems from meditative past-life/kasiṇa recall (first 3 subtypes) or pure speculative reasoning/takka (4th subtype).',
        edgeCaseFailure:
          'Forgetting that DN 1 attributes many metaphysical errors to *real* meditative visions misread, not merely bad logic.',
      },
      {
        phase: '3. Apply the Predicate Multiplication (for Future Survival Views)',
        operation:
          'For post-mortem survival, check perception mode: Percipient (16 = 4 form + 4 extent + 4 perception-modes + 4 hedonic feelings) vs. Non-percipient (8) vs. Neither-nor (8).',
        edgeCaseFailure:
          'Forgetting why Saññīvāda has 16 while Asaññī and Nevasaññī each have 8.',
      },
    ],
    workedCase: {
      scenario:
        'A theorist asserts: "After death, the self survives intact, is entirely non-percipient, possesses material form, and is spatially finite."',
      diagnosis:
        'Aparantakappikā → 8 Asaññīvāda (Non-percipient survival), combining Predicate 1 (material form: rūpī) + Predicate 5 (finite: antavā).',
    },
    applyInDebateOrTeaching:
      'Use this grid to show how early Buddhism mapped the logical space of metaphysics with near-mathematical rigor.',
  },
  {
    id: 'protocol-distinguish-karma-models',
    title: 'Four-Model Karma Diagnostic (Vedic vs. Jain vs. Ājīvika vs. Buddhist)',
    subfield: 'sramana-karma-epistemology',
    purpose:
      'Prevent false equivalence when comparing ancient Indian theories of action, moral responsibility, and rebirth.',
    steps: [
      {
        phase: '1. Identify the Carrier of Efficacy',
        operation:
          'Check whether efficacy resides in liturgical correctness (Vedic yajña), cosmic fate overriding action (Ājīvika niyati), physical karmic particles (Jain āsava), or intentional volition (Buddhist cetanā).',
        edgeCaseFailure:
          'Assuming "karma" means the exact same causal mechanism across all Indian traditions.',
      },
      {
        phase: '2. Test the Accidental-Harm Edge Case',
        operation:
          'Ask: If a mindful monk accidentally steps on an insect in the dark, does he incur grave karmic bondage? Yes (early Jain physicalism / MN 56) vs. No (Buddhist cetanā).',
        edgeCaseFailure:
          'Assuming Buddhism penalizes unintentional accidents identically to deliberate killing.',
      },
      {
        phase: '3. Test the Exhaustion Mechanism',
        operation:
          'Check how old karma is overcome: waiting out 8.4M eons (Gosāla), burning it off through painful ascetic heat (Jain nirjarā), or uprooting craving/ignorance so kamma loses its fuel for rebirth (Buddhist nibbāna).',
        edgeCaseFailure:
          'Thinking Buddhist practice aims to "pay off every past deed one by one via suffering" (a Jain pubbekatahetu view refuted in MN 101).',
      },
    ],
    workedCase: {
      scenario:
        'A teacher advises: "All present illness and hardship are 100% caused by past-life sins; endure painful extremes silently so your karmic debt wears away."',
      diagnosis:
        'Pubbekatahetuvāda + tapas-nirjarā (the Nigaṇṭha-style position explicitly refuted by the Buddha in MN 101 Devadaha Sutta and SN 36.21 Sīvaka Sutta).',
    },
    applyInDebateOrTeaching:
      'Ideal for clearing up popular Western misunderstandings of "Buddhist karma" that actually echo Jain physicalism or Ājīvika fatalism.',
  },
  {
    id: 'protocol-evaluate-silent-middle',
    title: 'Diagnostic Distinction: Silence of Ignorance vs. Therapeutic Avyākata',
    subfield: 'sramana-karma-epistemology',
    purpose:
      'Separate Sañjaya’s sceptical evasion, Upaniṣadic apophatic neti-neti, and the Buddha’s diagnostic setting-aside of avyākata questions.',
    steps: [
      {
        phase: '1. Check Attitude Toward Moral-Causal Knowledge',
        operation:
          'Does the speaker withhold judgment even on whether good/bad actions bear fruit? Yes → Sañjaya (amarāvikkhepa). No → Upaniṣad or Buddha.',
        edgeCaseFailure:
          'Treating all ancient Indian "refusals to answer" as forms of philosophical scepticism.',
      },
      {
        phase: '2. Check for an Affirmed Hidden Substance',
        operation:
          'Does negation strip finite predicates to point toward an absolute, invariant Self/Brahman ("truth of truth")? Yes → Yājñavalkya’s neti-neti. No → Buddhist avyākata.',
        edgeCaseFailure:
          'Reading the Buddha’s refusal to affirm "Tathāgata exists/ceases" as secret endorsement of an ineffable Ātman.',
      },
      {
        phase: '3. Apply the Extinguished-Fire Diagnostic (MN 72)',
        operation:
          'Test whether the question’s presuppositions ("north, south, east, or west?") fail to fit a non-substantial causal process.',
        edgeCaseFailure:
          'Assuming "neither exists nor does not exist" is a mystical paradox rather than rejection of a faulty question frame.',
      },
    ],
    workedCase: {
      scenario:
        'An interlocutor asks: "After death, does an awakened saint exist, not exist, both, or neither?" and receives a refusal to accept any of the four options.',
      diagnosis:
        'Buddhist avyākata (MN 72): unlike Sañjaya (who also evades ethics) and Yājñavalkya (who affirms an eternal witnessing Ātman), the Buddha rejects all four options because clinging to a measurable self-substance has ceased like fuel feeding a fire.',
    },
    applyInDebateOrTeaching:
      'Use this three-step protocol whenever comparative philosophy students lump Śaṅkara, Sañjaya, and Gotama into "Eastern ineffability."',
  },
];

export const addedWisdom: string[] = [
  'Without the Brāhmaṇa fear of punarmṛtyu (re-death), the Indian quest for deathless liberation never gets off the ground.',
  'Upaniṣadic neti-neti negates finite labels to safeguard an eternal Knower; Buddhist anattā negates the eternal Knower itself.',
  'In Sāṃkhya, ego (ahaṃkāra) and intellect (buddhi) belong to material prakṛti—only silent witness-consciousness is puruṣa.',
  'Āḷāra Kālāma and Uddaka Rāmaputta prove that sublime formless concentration without liberating insight still leaves craving intact.',
  'The Second Urbanization turned wandering mendicants from eccentric hermits into organized philosophical debate communities.',
  'Pūraṇa Kassapa strips the moral ledger of ink; Makkhali Gosāla writes the entire ledger before birth.',
  'Ajita Kesakambalī dissolves the person into four perishable elements; Pakudha Kaccāyana freezes reality into seven indestructible blocks.',
  'Sañjaya Belaṭṭhiputta’s eel-wriggling mimics fourfold logic without diagnosis, paralyzing even basic ethical commitment.',
  'Pārśvanātha’s fourfold restraint and Mahāvīra’s physicalist āsava–nirjarā represent early Buddhism’s sharpest, closest Magadhan dialogue partner.',
  'The Buddha’s "cetanāhaṃ kammaṃ vadāmi" shifts Indian ethics from strict physical liability to intentional psychology.',
  'In DN 1, Great Brahmā becomes a "creator God" not through cosmic power, but through loneliness, coincidence, and amnesia.',
  'The Brahmajāla Sutta’s 18 + 44 grid turns every conceivable metaphysics into a symptom of contact (phassa) and feeling (vedanā).',
  'Mistaking the four rūpa-jhānas for final nibbāna (diṭṭhadhammanibbāna) is the most seductive counterfeit enlightenment in DN 1.',
  'You do not have to be a gross materialist to fall into ucchedavāda: asserting a subtle formless self that ends at death is still annihilationism.',
  'In AN 3.61 and MN 101, "everything happens because of past karma" is condemned right alongside divine determinism and blind fate.',
  'Chieftain Pāyāsi weighed corpses in jars and missed consciousness—because mind-streams do not register on physical scales.',
];

export const teachingScripts: TeachingScript[] = [
  {
    id: 'script-vedic-yajna-to-upani',
    topic: 'How Vedic Ritualism Mutated into Karma and Liberation',
    subfield: 'vedic-yajna-rta',
    noviceExplanation:
      'Early Vedic religion tried to keep the universe running smoothly through fire sacrifices and hymns. Eventually priests worried that even heaven runs out—so thinkers turned inward to seek an immortality that never expires.',
    expertDefense:
      'In the Brāhmaṇas, bandhutā homology turned yajña into autonomous causal engineering; yet Śatapatha Brāhmaṇa 10.4.3 voices dread of punarmṛtyu (re-death), forcing the transition through prāṇāgnihotra interiorization and the Pañcāgnividyā Two-Path cosmology toward non-depleting vidyā.',
    socraticSequence: [
      'If a sacrificial heaven is earned by finite ritual labor, what happens when that merit runs out?',
      'Why does interiorizing the fire-altar into vital breath (prāṇa) weaken hereditary priestly monopoly?',
      'How does "karma" change meaning from altar choreography to moral intention across this arc?',
    ],
    memorableAnalogy:
      'A high-interest savings account in heaven: eventually the balance reaches zero (punarmṛtyu), motivating seekers to look for permanent non-depleting freedom.',
    commonAudienceTrap:
      'Assuming "karma and reincarnation" were already standard features of early Ṛgvedic hymns.',
  },
  {
    id: 'script-atman-vs-anatta',
    topic: 'Upaniṣadic Ātman–Brahman vs. Buddhist Anattā',
    subfield: 'upanisadic-atman-brahman',
    noviceExplanation:
      'The Upaniṣads taught that beneath shifting body and mind lies one pure, permanent inner Self identical with ultimate cosmic Reality. The Buddha searched body and mind carefully and found no permanent controller—only changing processes.',
    expertDefense:
      'Far from agreeing silently with Yājñavalkya’s neti-neti witness, Nikāyas like SN 22.59 (Anattalakkhaṇa), MN 22 (Alagaddūpama), and MN 38 (Mahātaṇhāsaṅkhaya) explicitly target permanent, blissful inner-controller models (antaryāmin/vasavattin) and unconditioned migrating consciousness, replacing substance ontology with reciprocal conditioning (DN 15).',
    socraticSequence: [
      'What three properties must something have to count as Upaniṣadic Ātman (permanence, bliss, autonomous control)?',
      'If consciousness arises only when sense-organ meets object (MN 38), can it serve as an invariant Witness?',
      'Why does rejecting an eternal Self NOT collapse into materialist annihilationism?',
    ],
    memorableAnalogy:
      'Upaniṣadic pañcakośa is like nested wooden dolls guarding a diamond inside; Buddhist pañcakkhandha is like peeling an onion and discovering its reality IS the layered interplay itself.',
    commonAudienceTrap:
      'Claiming "the Buddha only denied the little ego, while secretly affirming the Big Self (Ātman)."',
  },
  {
    id: 'script-samkhya-proto-dualism',
    topic: 'Proto-Sāṃkhya & Why Gotama Left Āḷāra and Uddaka',
    subfield: 'samkhya-yoga-proto-dualism',
    noviceExplanation:
      'Before awakening, Gotama mastered deep yogic states of "nothingness" and "neither perception nor non-perception" under two great teachers. Yet he left because quiet bliss temporarily pauses suffering without curing its root.',
    expertDefense:
      'Kaṭha and Śvetāśvatara Upaniṣads trace a pre-classical yogic hierarchy separating witnessing puruṣa from evolving guṇas/buddhi; MN 26 shows Gotama realizing that even the summit of arūpa-samāpatti remains a conditioned, subtle clinging-ground incapable of uprooting latent tendencies (anusaya).',
    socraticSequence: [
      'In Kaṭha’s chariot, why is intellect (buddhi) only the charioteer rather than the true Self?',
      'What exact realization convinced Gotama to decline co-leadership under Āḷāra and Uddaka?',
      'How can deep meditative peace actually become a spiritual trap if mistaken for final liberation?',
    ],
    memorableAnalogy:
      'Taking general anesthesia during surgery: pain completely disappears while unconscious, yet the underlying tumor remains once you wake up.',
    commonAudienceTrap:
      'Treating Buddhist nirvāṇa as just a deeper version of formless yogic trance.',
  },
  {
    id: 'script-greater-magadha-urbanization',
    topic: 'Greater Magadha & the Śramaṇa Debate Culture',
    subfield: 'sramana-second-urbanization',
    noviceExplanation:
      'Buddhism and Jainism didn’t start as offshoots of Hindu temples—they grew up together in the booming trading cities and republics of eastern India, where wandering seekers debated ideas openly in public parks.',
    expertDefense:
      'Integrating archaeology of the Second Urbanization with Bronkhorst’s Greater Magadha thesis reveals an autonomous eastern karmic-ascetic culture supported by seṭṭhis and gaṇasaṅgha institutions (mirrored in DN 16 Vinaya procedures) that challenged Kuru–Pañcāla birth-hierarchy (MN 93, MN 98) and forced Brahmanism into the āśrama synthesis.',
    socraticSequence: [
      'Why is it historically misleading to call Buddhism "the Protestantism of Hinduism"?',
      'What economic conditions had to exist before thousands of full-time mendicants could live on daily alms?',
      'How did Vajjian republican assemblies leave a permanent stamp on Buddhist monastic law?',
    ],
    memorableAnalogy:
      'Think of ancient Athens’ Agora meeting a federation of philosophical startups—except the founders lived under trees on one meal a day.',
    commonAudienceTrap:
      'Assuming all ancient Indian religious movements began inside orthodox Vedic priesthood and merely rebelled against rituals.',
  },
  {
    id: 'script-six-teachers-matrix',
    topic: 'Decoding the Six Teachers of Sāmaññaphala Sutta (DN 2)',
    subfield: 'six-teachers-samannaphala',
    noviceExplanation:
      'A troubled king who killed his father asks six famous teachers whether the spiritual life works right now. Five give fatalistic, materialist, or slippery answers; only the Jain master offers strict discipline—setting the stage for the Buddha’s psychological path.',
    expertDefense:
      'Comparing DN 2 with MN 76 (Sandaka) reveals a complete typology of non-Buddhist options: moral anti-realism (Kassapa), niyati necessitarianism (Gosāla), four-element annihilationism (Ajita), seven-substance non-interactive pluralism (Pakudha), fourfold sceptical suspension (Sañjaya), and physicalist karmic restraint (Nigaṇṭha Nātaputta).',
    socraticSequence: [
      'Why is Makkhali Gosāla’s niyati the exact opposite of "extreme karma determinism"?',
      'Why do both Pakudha’s seven eternal substances and Ajita’s four perishable elements erase moral responsibility?',
      'Why did Sāriputta and Moggallāna leave Sañjaya so eagerly upon hearing a single verse about causes?',
    ],
    memorableAnalogy:
      'Six locked doors in Ajātasattu’s search: one has no moral ink (Kassapa), one is pre-programmed (Gosāla), one turns to dust (Ajita), one freezes into seven marbles (Pakudha), one refuses to turn the knob (Sañjaya), and one scrubs physical soot (Jains).',
    commonAudienceTrap:
      'Mixing up Pakudha Kaccāyana (7 eternal bodies) with Ajita Kesakambalī (4 mortal elements).',
  },
  {
    id: 'script-brahmajala-net',
    topic: 'The Brahmajāla Sutta’s 62 Views & Craving Diagnosis',
    subfield: 'brahmajala-sixty-two-views',
    noviceExplanation:
      'Instead of arguing endlessly over 62 rival theories about the soul and cosmos, the Buddha maps all of them into one net and shows how they sprout from meditative misinterpretations and emotional craving.',
    expertDefense:
      'DN 1 partitions 18 past-views (4+4+4+4+2) and 44 future-views (16+8+8+7+5), repeatedly deploying a 3+1 epistemic pattern (limited yogic recall vs. pure takka) and crowning the taxonomy with the phenomenological reduction of all 62 views to phassa → vedanā → taṇhā → paritassita-vipphandita.',
    socraticSequence: [
      'Why does DN 1 blame Creator-God belief on cosmic loneliness and truncated memory rather than malicious lying?',
      'Why do percipient post-mortem theories have 16 varieties while non-percipient theories have only 8?',
      'How does tracing views back to feeling (vedanā) escape becoming "just a 63rd speculative view"?',
    ],
    memorableAnalogy:
      'A skilled cartographer who doesn’t just argue about which mirage on the horizon is prettier—she explains how heat, eye-fatigue, and thirst generate every mirage in the desert.',
    commonAudienceTrap:
      'Thinking DN 1 is merely a dull historical catalog rather than a unified psychological critique of metaphysics.',
  },
  {
    id: 'script-karma-middle-way',
    topic: 'Karma as Cetanā & the Middle Way Between Being and Extinction',
    subfield: 'sramana-karma-epistemology',
    noviceExplanation:
      'Jains treated karma like invisible dirt sticking to the soul whenever you move; Materialists denied karma completely; the Buddha taught that karma is your mental intention—and reality is a changing flow, not a rigid soul that lives forever or gets crushed to zero.',
    expertDefense:
      'Synthesizing MN 56 (manodaṇḍa > kāyadaṇḍa), MN 101 (anti-pubbekatahetu), AN 3.61 (threefold closed determinisms), SN 36.21 (eightfold causality), and SN 12.15/17 yields a non-deterministic, process-relational theory of moral agency that preserves ethical accountability without positing an eternal satkāya.',
    socraticSequence: [
      'How does MN 56 prove intentional malice outweighs accidental bodily harm even on Jain intuitions?',
      'If Buddhism teaches anattā, why is it a mistake to call the Buddha an annihilationist (ucchedavādin)?',
      'Why does Sīvaka Sutta (SN 36.21) deny that everything suffering beings endure comes from past kamma?',
    ],
    memorableAnalogy:
      'Lighting one candle from another: neither does a solid immortal flame-object jump across (eternalism), nor does lighting fail to depend on the prior flame (annihilationism).',
    commonAudienceTrap:
      'Telling suffering people "that must be your past-life karma," which AN 3.61 and SN 36.21 explicitly reject.',
  },
];
