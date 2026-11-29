import type {
  CoreConcept,
  LexiconEntry,
  SubfieldOverview,
} from '../../../types/philosophy';

export const addedPrimarySources: string[] = [
  'Evan Thompson — Mind in Life: Biology, Phenomenology, and the Sciences of Mind (2007)',
  'Thomas Metzinger — The Ego Tunnel (2009) & The Elephant and the Blind: The Experience of Pure Consciousness (2024)',
  'Antoine Lutz, John D. Dunne, & Richard J. Davidson — "Meditation and the Neuroscience of Consciousness: An Introduction" (2007)',
  'Owen Flanagan — The Bodhisattva’s Brain: Buddhism Naturalized (2011)',
  'David L. McMahan — The Making of Buddhist Modernism (2008)',
  'Willoughby B. Britton et al. — "The Varieties of Contemplative Experience: A Mixed-Methods Study of Meditation-Related Challenges in Western Buddhists" (PLoS ONE, 2017)',
  'Norman A. S. Farb et al. — "Attending to the Present: Mindfulness Meditation Reveals Distinct Neural Modes of Self-Reference" (SCAN, 2007)',
  'Ruben E. Laukkonen et al. — "Cessations of Consciousness in Meditation: Advancing a Scientific Understanding of Nirodha Samāpatti" (Progress in Brain Research, 2023)',
  'Joanna Macy & Chris Johnstone — Active Hope: How to Face the Mess We’re in Without Going Crazy (2012)',
  'Vinaya Piṭaka, Mahāvagga II (Uposathakkhandhaka) & AN 3.65 (Kālāma Sutta)',
];

export const subfields: SubfieldOverview[] = [
  {
    id: 'neurophenomenology-contemplative-science',
    name: 'Neurophenomenology & Contemplative Science',
    summary:
      'Founded by Francisco Varela, Evan Thompson, and Eleanor Rosch in *The Embodied Mind* (1991) and institutionalized through the *Mind & Life* dialogues, this subfield unites disciplined first-person contemplative training with third-person EEG/fMRI neurodynamics.',
    coreTension:
      'Preserving irreducible first-person phenomenology through mutual constraints without collapsing into either neuro-reductionism ("Buddhism is just brain scans") or Buddhist exceptionalism.',
    whyOftenOverlooked:
      'Popular media reduces contemplative science to "MRI proves meditation works," ignoring Varela’s rigorous philosophical critique of cognitivism and Thompson’s *Why I Am Not a Buddhist* warnings.',
  },
  {
    id: 'predictive-processing-meditation',
    name: 'Predictive Processing & Meditation',
    summary:
      'Applies Karl Friston’s Active Inference and hierarchical Bayesian brain models (Laukkonen & Slagter 2021) alongside Brewer’s DMN research and Metzinger’s Phenomenal Self-Model theory to explain how *samatha* and *vipassanā* deconstruct the narrative self.',
    coreTension:
      'Modeling *papañca*, *anattā*, and even *nirodha* cessations via precision-weighting attenuation while recognizing that sub-personal computational models do not exhaust soteriological meaning.',
    whyOftenOverlooked:
      'Requires fluency in both computational neuroscience (priors, prediction error, DMN connectivity) and classical *satipaṭṭhāna*/*abhidhamma* micro-phenomenology.',
  },
  {
    id: 'secular-vs-traditionalist-debates',
    name: 'Secular Buddhism vs. Traditionalist Debates',
    summary:
      'Examines the hermeneutic clash between Stephen Batchelor’s agnostic, fourfold-task Dharma (*Buddhism Without Beliefs*, *After Buddhism*) and traditionalist defenses of rebirth and supramundane *nibbāna* (Bhikkhu Bodhi, Ṭhānissaro Bhikkhu), alongside Ronald Purser’s *McMindfulness* critique.',
    coreTension:
      'Whether stripping rebirth and cosmic *kamma* recovers a pragmatic, original core or collapses the Middle Way into single-life stress management and neoliberal co-optation.',
    whyOftenOverlooked:
      'Often caricatured as "science vs. superstition" rather than a structural debate over *sammā-diṭṭhi*, *ucchedavāda*, and how soteriological diagnosis determines the cure.',
  },
  {
    id: 'ai-philosophy-moral-status',
    name: 'Buddhist Philosophy of AI & Moral Status',
    summary:
      'Investigates artificial intelligence through Buddhist philosophy of mind (*sattva*, *citta*, *viññāṇa*, *vedanā*, *cetanā*) and Peter Hershock’s *Buddhism and Intelligent Technology*, evaluating LLM sentience claims, moral patiency, and algorithmic bias.',
    coreTension:
      'Distinguishing substrate-neutral Buddhist ethics (which *could* include future *vedanā*-bearing non-biological beings) from current disembodied LLMs that simulate empathy without *phassa* or *dukkha*.',
    whyOftenOverlooked:
      'Mainstream AI ethics relies on Western utilitarian or Kantian frameworks, overlooking how Abhidharma and enactivism separate linguistic fluency from *vedanā*-grounded sentience.',
  },
  {
    id: 'attention-economy-engineered-tanha',
    name: 'Attention Economy as Engineered Taṇhā',
    summary:
      'Diagnoses recommender algorithms, infinite scroll, and surveillance capitalism as industrial systems engineered to hijack *manasikāra* (attention) and monetize the *vedanā → taṇhā* reflex.',
    coreTension:
      'Reclaiming *sati*, *indriya-saṃvara* (sense-restraint), and *yoniso manasikāra* not as private coping hacks, but as collective resistance to engineered *lobha*, *dosa*, and *moha*.',
    whyOftenOverlooked:
      'Digital wellness apps frequently treat screen addiction as an individual willpower failure rather than an asymmetric, A/B-tested exploitation of *paṭiccasamuppāda*.',
  },
  {
    id: 'psychedelics-altered-states',
    name: 'Psychedelics, Meditation & Altered States',
    summary:
      'Compares pharmacologically induced ego-dissolution (Carhart-Harris & Friston’s REBUS model) with classical *sīla–samādhi–paññā* cultivation, fifth-precept (*surāmeraya*) ethics, and state-vs.-trait transformation.',
    coreTension:
      'Acknowledging that 5-HT2A agonists can catalyze profound temporary prior-relaxation while insisting that *paññā* and *nibbāna* require ethical integration and irreversible uprooting of *anusaya*.',
    whyOftenOverlooked:
      'Polarized between uncritical "psychedelic Dharma" enthusiasm and blanket dismissal that ignores clinical data on depression, end-of-life anxiety, and REBUS neurodynamics.',
  },
  {
    id: 'digital-sangha-global-dharma',
    name: 'Digital Saṅgha & 21st-Century Global Dharma',
    summary:
      'Explores post-pandemic online Dharma communities, *Vinaya* *sīmā* debates over virtual *Uposatha*, digital *vacī-kamma*, climate anxiety (*eco-dukkha*), and pluralist dialogue between secular and monastic lineages.',
    coreTension:
      'Balancing unprecedented global accessibility for lay and isolated practitioners against classical *Vinaya* spatial requirements (*hatthapāsa*, *sīmā*) and embodied teacher accountability.',
    whyOftenOverlooked:
      'Treated as mere logistics rather than a living laboratory for *Vinaya* hermeneutics, global *kalyāṇamittatā*, and ecological ethics.',
  },
];

export const addedLexicon: LexiconEntry[] = [
  {
    term: 'Enactivism',
    transliteration: 'Enaction (Varela, Thompson, Rosch)',
    tradition: 'Enactive Cognitive Science',
    meaning:
      'The view that cognition is not internal mirror-representation of a pre-given world, but embodied sense-making enacted through sensorimotor coupling.',
    source: 'The Embodied Mind (1991)',
    contrastTerm: 'Computational Cognitivism',
    teachingCue: '"Laying down a path in walking"—world and perceiver co-arise.',
  },
  {
    term: 'Mutual Constraints',
    transliteration: 'Neurophenomenological Method',
    tradition: 'Varela’s Neurophenomenology',
    meaning:
      'Bidirectional methodological discipline where refined first-person reports guide third-person neural analysis and neurodynamics refine phenomenological categories.',
    source: 'Varela (1996)',
    contrastTerm: 'One-Way Reductionism',
    teachingCue: 'Neither brain-only nor introspection-only; both discipline each other.',
  },
  {
    term: 'Buddhist Exceptionalism',
    transliteration: 'Modernist Ideology Critique',
    tradition: 'Philosophy of Science & Religion (Thompson)',
    meaning:
      'The modernist claim that Buddhism is uniquely rational, empirical, and essentially a "science of mind" rather than a historical religious tradition.',
    source: 'Evan Thompson, Why I Am Not a Buddhist (2020)',
    contrastTerm: 'Cosmopolitan Dialogue',
    teachingCue: 'Respecting Buddhism means not pretending it is merely a secular neuroscience.',
  },
  {
    term: 'Default Mode Network (DMN)',
    transliteration: 'mPFC + PCC + Inferior Parietal Lobule',
    tradition: 'Contemplative Neuroimaging',
    meaning:
      'Large-scale brain network active during self-referential mind-wandering, autobiographical memory, and future simulation; attenuated in experienced meditators.',
    source: 'Brewer et al. (2011)',
    contrastTerm: 'Task-Positive / Central Executive Network',
    teachingCue: 'Correlates with narrative "I-making," though not literally "the ego."',
  },
  {
    term: 'Phenomenal Opacity',
    transliteration: 'Metzinger (Opacity vs. Transparency)',
    tradition: 'Neurophilosophy',
    meaning:
      'The experiential recognition of a mental representation *as* a constructed model rather than reality itself—similar to lucid dreaming or seeing thoughts as *anattā*.',
    source: 'Thomas Metzinger, Being No One (2003)',
    contrastTerm: 'Phenomenal Transparency',
    teachingCue: 'Lucidity makes the self-model opaque so you stop mistaking it for an "I."',
  },
  {
    term: 'Minimal Phenomenal Experience (MPE)',
    transliteration: 'Pure Awareness Model',
    tradition: 'Contemplative Philosophy of Mind (Metzinger)',
    meaning:
      'A basal, non-egoic form of wakeful awareness devoid of specific sensory objects or narrative self-modeling.',
    source: 'Metzinger, The Elephant and the Blind (2024)',
    contrastTerm: 'Narrative Self-Consciousness',
    teachingCue: 'Awareness-of-being-aware without an "I" inside it.',
  },
  {
    term: 'Active Inference',
    transliteration: 'Free Energy Principle (Friston)',
    tradition: 'Computational Neuroscience',
    meaning:
      'Unified framework proposing biological agents minimize variational free energy (prediction error) either by updating internal models or acting on the world.',
    source: 'Karl Friston (2010); Laukkonen & Slagter (2021)',
    contrastTerm: 'Passive Stimulus-Response',
    teachingCue: 'Perception and action both work to minimize surprise.',
  },
  {
    term: 'Buddhism Naturalized',
    transliteration: 'Analytic-Naturalist Reconstruction',
    tradition: 'Secular / Analytic Buddhist Philosophy',
    meaning:
      'Owen Flanagan’s project of retaining Buddhist ethics, *anattā*, and *nirvāṇa*-as-eudaimonia within a scientific physicalist ontology.',
    source: 'Owen Flanagan, The Bodhisattva’s Brain (2011)',
    contrastTerm: 'Supernatural / Cosmological Buddhism',
    teachingCue: 'Eudaimonia + *anattā* minus rebirth and deities.',
  },
  {
    term: 'Ucchedavāda',
    transliteration: 'Pāli: उच्छेदवाद / Skt. उच्छेदवाद',
    tradition: 'Early Nikāya Hermeneutics',
    meaning:
      'Annihilationism—the extreme view that a being is utterly destroyed at physical death, leaving no karmic continuity; cited by traditionalists against secular reduction.',
    source: 'DN 1 (Brahmajāla Sutta); Bhikkhu Bodhi',
    contrastTerm: 'Sassatavāda (Eternalism)',
    teachingCue: 'Traditionalists warn that denying rebirth slides toward *ucchedavāda*.',
  },
  {
    term: 'McMindfulness',
    transliteration: 'Neoliberal Co-optation',
    tradition: 'Critical Sociology of Religion',
    meaning:
      'Commercialized mindfulness programs severed from *sīla* and systemic critique, used to make workers tolerate stressful or unjust institutions.',
    source: 'Ronald E. Purser (2019)',
    contrastTerm: 'Sammā-sati (Right Mindfulness)',
    teachingCue: 'Stress management without ethical or structural transformation.',
  },
  {
    term: 'ELIZA Effect',
    transliteration: 'Anthropomorphic Projection',
    tradition: 'AI Philosophy & Cognitive Science',
    meaning:
      'The human tendency to attribute genuine understanding, *vedanā*, or empathy to computer systems solely because they output fluent natural language.',
    source: 'Joseph Weizenbaum (1966); Hershock (2021)',
    contrastTerm: 'Autopoietic Sentience',
    teachingCue: 'Fluency triggers human empathy even when nobody is home.',
  },
  {
    term: 'Moral Patiency',
    transliteration: 'Subject of Non-Harming (Ahiṃsā)',
    tradition: 'Buddhist AI & Animal Ethics',
    meaning:
      'The status of a being capable of *vedanā* and *dukkha* whose welfare morally matters, even if it lacks reflective moral agency.',
    source: 'SN 23.2; Contemporary AI Ethics',
    contrastTerm: 'Moral Agency (Cetanā-Accountability)',
    teachingCue: 'Capacity to suffer (*vedanā*) grants patiency; reflective *cetanā* grants agency.',
  },
  {
    term: 'Autopoiesis',
    transliteration: 'Gk. auto- (self) + poiesis (production)',
    tradition: 'Enactive Biology (Maturana & Varela)',
    meaning:
      'Self-producing, self-maintaining organization of living systems that generates intrinsic biological norms and vulnerability—foundational to *vedanā*.',
    source: 'Varela (1979); Thompson, Mind in Life (2007)',
    contrastTerm: 'Disembodied Computation',
    teachingCue: 'Living systems care about survival because they continuously rebuild themselves.',
  },
  {
    term: 'Indriya-saṃvara',
    transliteration: 'Pāli: इन्द्रियसंवर',
    tradition: 'Early Buddhist Praxis & Digital Ethics',
    meaning:
      'Guarding the six sense-doors so that contact (*phassa*) with sights, sounds, or digital feeds does not immediately trigger *lobha* and *dosa*.',
    source: 'MN 2 (Sabbāsava Sutta); AN 4.14',
    contrastTerm: 'Algorithmic Capture',
    teachingCue: 'The classical firewall against infinite scroll and outrage bait.',
  },
  {
    term: 'Yoniso Manasikāra',
    transliteration: 'Pāli: योनिसो मनसिकार',
    tradition: 'Early Buddhism',
    meaning:
      'Wise, origin-tracing attention that examines conditions rather than reacting impulsively to surface *nimitta* (signs).',
    source: 'SN 46.2; MN 2',
    contrastTerm: 'Ayoniso Manasikāra',
    teachingCue: 'Looking at *how* a notification hooks you instead of blindly tapping.',
  },
  {
    term: 'REBUS Model',
    transliteration: 'Relaxed Beliefs Under Psychedelics',
    tradition: 'Computational Neuropsychopharmacology',
    meaning:
      'Carhart-Harris & Friston’s model proposing 5-HT2A psychedelics flatten high-level cortical priors, allowing bottom-up sensory and emotional signals to surge.',
    source: 'Carhart-Harris & Friston (2019)',
    contrastTerm: 'Gradual Sīla–Paññā Cultivation',
    teachingCue: 'Explains acute ego-dissolution chemically without equating it to *nibbāna*.',
  },
  {
    term: 'Pamāda',
    transliteration: 'Pāli: पमाद / Skt. प्रमाद (pramāda)',
    tradition: 'Early Buddhist Ethics',
    meaning:
      'Heedlessness, negligence, or loss of lucid mindfulness—the specific danger targeted by the fifth precept (*surāmeraya-majja-pamādaṭṭhānā*).',
    source: 'Dhammapada 21; Khuddakapāṭha 1',
    contrastTerm: 'Appamāda (Heedfulness)',
    teachingCue: 'The ethical criterion in debates over intoxicants vs. clinical medicine.',
  },
  {
    term: 'Sīmā',
    transliteration: 'Pāli/Skt: सीमा',
    tradition: 'Theravāda & Classical Vinaya',
    meaning:
      'A formally consecrated monastic boundary within which *saṅghakamma* (legal acts like *Uposatha* and ordination) must be performed in physical co-presence.',
    source: 'Vinaya Piṭaka, Mahāvagga II',
    contrastTerm: 'Virtual Video Conference',
    teachingCue: 'The spatial legal hurdle that Zoom *Uposatha* cannot satisfy.',
  },
  {
    term: 'Hatthapāsa',
    transliteration: 'Pāli: हत्थपास',
    tradition: 'Theravāda Vinaya',
    meaning:
      '"Arm’s reach" (approx. 2.5 cubits)—the maximum physical distance allowed between monastics participating together in formal *saṅghakamma*.',
    source: 'Vinaya Piṭaka, Mahāvagga II',
    contrastTerm: 'Remote Streaming',
    teachingCue: 'Classical *Vinaya* measures valid assembly by physical arm’s reach, not bandwidth.',
  },
  {
    term: 'Eco-Dukkha / Active Hope',
    transliteration: 'Contemporary Engaged Eco-Dharma',
    tradition: 'Engaged Buddhism (Joanna Macy)',
    meaning:
      'Recognizing climate grief not as private pathology, but as *karuṇā* arising from *paṭiccasamuppāda*, motivating collective ecological action.',
    source: 'Joanna Macy & Chris Johnstone, Active Hope (2012)',
    contrastTerm: 'Spiritual Bypassing',
    teachingCue: 'Grief for the biosphere is interdependence felt honestly.',
  },
];

export const addedConcepts: CoreConcept[] = [
  // Subfield 1: Neurophenomenology & Contemplative Science (5)
  {
    id: 'mutual-constraints-method',
    name: 'Method of Mutual Constraints',
    tier: 'Intermediate',
    subfield: 'neurophenomenology-contemplative-science',
    definition:
      'Varela’s core operational rule for neurophenomenology: first-person phenomenological invariants and third-person neurodynamical signatures must mutually guide, refine, and constrain each other.',
    intuitiveAnalogy:
      'A symphony conductor and an acoustic engineer tuning a hall together—the ear detects muddiness that guides where to place microphones, and the spectrum analyzer reveals resonances the ear can learn to hear.',
    mechanism:
      'In Lutz et al. (2002), subjects trained in phenomenological reporting categorized subtle states of "readiness" prior to a visual stimulus; sorting EEG trials by these first-person categories revealed clean frontal gamma phase-synchrony patterns that were invisible when averaged blindly.',
    nuanceAndEdgeCases:
      'Mutual constraints do not mean one-to-one identity between a mental state and a brain region; they establish dynamic, relational isomorphism across time-scales.',
    argueAndTeachPlaybook:
      'Cite Lutz et al. (2002) whenever someone claims first-person reports are "unscientific": without first-person sorting, the EEG signal looked like noise.',
    linkedConceptIds: ['enactive-neurophenomenology', 'gamma-phase-synchrony'],
    linkedSuiteIds: ['analytic-buddhist-philosophy'],
    primarySource: 'Varela (1996); Lutz, Lachaux, Martinerie, & Varela (PNAS, 2002)',
    recallAnchor: 'First-person categories rescue third-person brain data from averaging noise.',
  },
  {
    id: 'buddhist-exceptionalism-critique',
    name: 'Critique of Buddhist Exceptionalism',
    tier: 'Advanced',
    subfield: 'neurophenomenology-contemplative-science',
    definition:
      'Evan Thompson’s philosophical critique (*Why I Am Not a Buddhist*, 2020) rejecting the modernist claim that Buddhism is uniquely scientific or that neuroscience validates Buddhist soteriology.',
    intuitiveAnalogy:
      'Praising a master chef’s soup as "the only true chemistry" flattens culinary art and misrepresents chemistry.',
    mechanism:
      'Thompson shows that "Buddhist exceptionalism" rests on two errors: (1) ignoring Buddhism’s rich ritual, cosmological, and faith dimensions, and (2) conflating empirical neural correlates of meditation with metaphysical/soteriological truths like *anattā* or *nirvāṇa*.',
    nuanceAndEdgeCases:
      'Thompson remains a strong advocate of contemplative science and cosmopolitan cross-cultural philosophy; his target is ideological modernism, not Buddhist philosophy itself.',
    argueAndTeachPlaybook:
      'Ask students: "Can you value *The Embodied Mind* and meditation research without claiming Buddhism is a branch of physics?"',
    linkedConceptIds: ['enactive-neurophenomenology', 'secular-fourfold-task'],
    linkedSuiteIds: ['buddhist-modernism-reform', 'analytic-buddhist-philosophy'],
    primarySource: 'Evan Thompson, Why I Am Not a Buddhist (2020)',
    recallAnchor: 'Contemplative science ≠ proving soteriology by fMRI.',
  },
  {
    id: 'gamma-phase-synchrony',
    name: 'Gamma-Band Oscillations & Phase Synchrony',
    tier: 'Advanced',
    subfield: 'neurophenomenology-contemplative-science',
    definition:
      'High-frequency (25–42 Hz) neural oscillations and long-range cortical phase-locking observed by Lutz et al. (2004) in Tibetan adepts cultivating non-referential compassion (*dmigs med snying rje*).',
    intuitiveAnalogy:
      'Instead of an orchestra playing out of time, distant sections of the cortex lock into a crisp, high-frequency harmonic rhythm.',
    mechanism:
      'Long-term practitioners (10,000+ hours) showed baseline gamma-to-slow-wave ratios higher than controls even at rest, and dramatic increases in amplitude and frontoparietal synchrony during compassion meditation—reflecting integrated, alert attentional binding.',
    nuanceAndEdgeCases:
      'Surface EEG gamma can be contaminated by scalp/jaw muscle artifacts (EMG), so rigorous studies control carefully for micro-saccades and muscle tension.',
    argueAndTeachPlaybook:
      'Contrast gamma synchrony with pop-myths that meditation is "turning the brain off" into sleepy delta waves.',
    linkedConceptIds: ['mutual-constraints-method', 'enactive-neurophenomenology'],
    linkedSuiteIds: ['tibetan-scholasticism'],
    primarySource: 'Lutz, Greischar, Rawlings, Ricard, & Davidson, PNAS (2004)',
    recallAnchor: 'Non-referential *karuṇā* → high-amplitude gamma synchrony, not sleepy relaxation.',
  },
  {
    id: 'ahaṅkāra-vs-minimal-self',
    name: 'Enactive Selfing (Ahaṅkāra) vs. Substantial Ātman',
    tier: 'Intermediate',
    subfield: 'neurophenomenology-contemplative-science',
    definition:
      'Evan Thompson’s distinction (*Waking, Dreaming, Being*, 2014) between a non-existent permanent ego-substance (*ātman*) and the real, dynamically enacted biological/cognitive process of "I-making" (*ahaṅkāra*).',
    intuitiveAnalogy:
      'A whirlpool in a river is not a solid object you can lift out and put in a box, yet the swirling process itself is undeniably real.',
    mechanism:
      'Drawing on autopoietic biology and *Madhyamaka*, Thompson argues that saying "the self is an illusion" is imprecise: what is illusory is *reifying* the self-process into an independent essence (*svabhāva*), whereas embodied, perspectival self-regulation is a real dependent process.',
    nuanceAndEdgeCases:
      'This aligns with Candrakīrti’s distinction between conventional (*saṃvṛti*) agency and ultimate (*paramārtha*) emptiness of *svabhāva*.',
    argueAndTeachPlaybook:
      'Use the whirlpool metaphor when students think *anattā* means "I literally don’t exist so nothing matters."',
    linkedConceptIds: ['enactive-neurophenomenology', 'dmn-self-model-dissolution'],
    linkedSuiteIds: ['nagarjuna-madhyamaka', 'buddhavacana-nikayas'],
    primarySource: 'Evan Thompson, Waking, Dreaming, Being (2014)',
    recallAnchor: 'No *ātman*-thing, yet *ahaṅkāra*-selfing is a real enacted process.',
  },
  {
    id: 'minimal-phenomenal-experience',
    name: 'Minimal Phenomenal Experience (MPE)',
    tier: 'Expert',
    subfield: 'neurophenomenology-contemplative-science',
    definition:
      'Thomas Metzinger’s empirical-philosophical construct (*The Elephant and the Blind*, 2024) for "pure awareness"—wakeful, non-dual consciousness stripped of sensory objects and narrative ego-identification.',
    intuitiveAnalogy:
      'A silent, brightly lit cinema screen after the movie ends and the projector stops—luminosity without any character on screen.',
    mechanism:
      'Analyzing thousands of cross-traditional meditative reports, Metzinger models MPE as an "epistemic space" or tonic alertness capacity-representation where the Phenomenal Self-Model recedes, leaving awareness-of-awareness.',
    nuanceAndEdgeCases:
      'Metzinger keeps MPE strictly naturalistic (a brain-based representational/epistemic state), whereas Advaita or Dzogchen traditions may interpret pure awareness (*rig pa*) ontologically.',
    argueAndTeachPlaybook:
      'Compare MPE with *rig pa* or *prabhāsvara-citta* while noting Metzinger’s methodological naturalism.',
    linkedConceptIds: ['phenomenal-transparency-metzinger', 'dmn-self-model-dissolution'],
    linkedSuiteIds: ['tathagatagarbha-synthesis', 'tibetan-scholasticism'],
    primarySource: 'Thomas Metzinger, The Elephant and the Blind (2024)',
    recallAnchor: 'MPE = pure wakeful awareness without narrative ego or sensory object.',
  },

  // Subfield 2: Predictive Processing & Meditation (5)
  {
    id: 'phenomenal-transparency-metzinger',
    name: 'Phenomenal Transparency & Opacity',
    tier: 'Intermediate',
    subfield: 'predictive-processing-meditation',
    definition:
      'Metzinger’s distinction between *transparent* mental models (whose representational construction is invisible, making them feel like direct reality) and *opaque* models (experienced *as* constructed representations).',
    intuitiveAnalogy:
      'A clean windowpane is transparent—you think you see the tree directly; noticing a smudge on the glass makes it opaque—you realize you are looking through a medium.',
    mechanism:
      'Ordinary waking ego-consciousness is *transparent*: we identify with the Phenomenal Self-Model as "me." *Vipassanā* and lucid dreaming induce *opacity*—thoughts and self-stories are seen *as* passing mental constructs (*saṅkhāra*), dissolving identification.',
    nuanceAndEdgeCases:
      'Total opacity of all models is unnecessary and impractical; liberation targets *egoic transparency* (*sakkāya-diṭṭhi*) rather than disabling basic perceptual navigation.',
    argueAndTeachPlaybook:
      'Explain *sati* as turning a transparent thought ("I am a failure") into an opaque event ("a thought-construct of failure is arising").',
    linkedConceptIds: ['dmn-self-model-dissolution', 'predictive-processing-meditation'],
    linkedSuiteIds: ['buddhavacana-nikayas', 'yogacara-cittamatra'],
    primarySource: 'Thomas Metzinger, Being No One (2003); The Ego Tunnel (2009)',
    recallAnchor: 'Transparency = "I am this"; Opacity = "this is a passing model."',
  },
  {
    id: 'papanca-predictive-priors',
    name: 'Papañca as Runaway Top-Down Priors',
    tier: 'Intermediate',
    subfield: 'predictive-processing-meditation',
    definition:
      'The cognitive-science parallel between early Buddhist *papañca* (conceptual proliferation, *MN 18*) and high-precision top-down predictive priors overriding raw bottom-up sensory data.',
    intuitiveAnalogy:
      'Hearing one creak on the stairs and instantly hallucinating an entire burglary narrative because your threat-prior is turned up to 11.',
    mechanism:
      'In *MN 18*, *phassa → vedanā → saññā → vitakka → papañca* describes how raw contact snowballs into self-referential storytelling. In predictive processing, overly rigid priors suppress prediction errors and lock the agent into self-confirming loops.',
    nuanceAndEdgeCases:
      'Not all priors are *papañca*; basic perceptual priors allow us to recognize a cup or walk safely. *Papañca* specifically refers to ego-driven proliferation (*asmīti*, "I am").',
    argueAndTeachPlaybook:
      'Pair *MN 18*’s *papañca* sequence directly with hierarchical Bayesian prediction-error diagrams.',
    linkedConceptIds: ['predictive-processing-meditation', 'dmn-self-model-dissolution'],
    linkedSuiteIds: ['buddhavacana-nikayas', 'early-buddhist-praxis'],
    primarySource: 'MN 18 (Madhupiṇḍika Sutta); Laukkonen & Slagter (2021)',
    recallAnchor: '*Papañca* = high-level ego priors hijacking raw *phassa*.',
  },
  {
    id: 'interoceptive-insula-shift',
    name: 'Narrative mPFC vs. Interoceptive Insula Shift',
    tier: 'Intermediate',
    subfield: 'predictive-processing-meditation',
    definition:
      'Norman Farb et al.’s (2007) finding that mindfulness training decouples midline DMN narrative self-reference (mPFC) from lateralized viscerosomatic awareness (right insula, somatosensory cortex).',
    intuitiveAnalogy:
      'Stepping out of the courtroom drama in your head and checking the actual weather in your chest and shoulders.',
    mechanism:
      'After 8 weeks of MBSR, participants asked to adopt an "experiential focus" showed reduced mPFC activation and heightened right-insula and somatosensory engagement—correlating with reduced vulnerability to depressive rumination.',
    nuanceAndEdgeCases:
      'Excessive hyper-focus on bodily interoception without equanimity can trigger panic in trauma survivors; clinical mindfulness pairs interoception with grounding.',
    argueAndTeachPlaybook:
      'Connect Farb (2007) to *kāyānupassanā* (mindfulness of the body) as the anchor that interrupts narrative *vitakka*.',
    linkedConceptIds: ['dmn-self-model-dissolution', 'meditation-adverse-effects'],
    linkedSuiteIds: ['early-buddhist-praxis'],
    primarySource: 'Farb et al., Social Cognitive and Affective Neuroscience (2007)',
    recallAnchor: 'Mindfulness shifts weighting from midline mPFC story to lateral insula sensation.',
  },
  {
    id: 'nirodha-cessation-modeling',
    name: 'Predictive Modeling of Nirodha (Cessation)',
    tier: 'Expert',
    subfield: 'predictive-processing-meditation',
    definition:
      'Recent neurocomputational research (Laukkonen et al., 2023) studying advanced meditative *nirodha* (brief cessations of consciousness) as a transient suspension of hierarchical generative world-modeling.',
    intuitiveAnalogy:
      'Rebooting a frozen operating system: for a brief moment no desktop is rendered, and when it reloads, background bloat is gone.',
    mechanism:
      'High-density EEG recorded around practitioner-reported cessation events shows pre-cessation alpha/complexity shifts, a brief phenomenological gap, and post-cessation clarity—modeled as complete attenuation of top-down self/world generation.',
    nuanceAndEdgeCases:
      'Brief *vipassanā*-level *phalasamāpatti* / cessation gaps studied in labs must be distinguished cautiously from classical *nirodha-samāpatti* lasting days in *Visuddhimagga* XXIII.',
    argueAndTeachPlaybook:
      'Emphasize both the rigor of neurophenomenological event-marking and the humility required before equating lab gaps with classical *arahant* attainments.',
    linkedConceptIds: ['predictive-processing-meditation', 'minimal-phenomenal-experience'],
    linkedSuiteIds: ['theravada-abhidhamma', 'early-buddhist-praxis'],
    primarySource: 'Laukkonen et al., Progress in Brain Research (2023); Visuddhimagga XXIII',
    recallAnchor: 'Cessation = temporary suspension of generative self-world modeling.',
  },
  {
    id: 'meditation-adverse-effects',
    name: 'Meditation-Related Challenges ("Dark Night" / Dukkha-ñāṇa)',
    tier: 'Advanced',
    subfield: 'predictive-processing-meditation',
    definition:
      'Empirical documentation (Britton et al., 2017) that intensive meditation can induce distressing depersonalization, somatic terror, and affective instability, paralleling classical *vipassanā-ñāṇa* stages.',
    intuitiveAnalogy:
      'Dismantling load-bearing scaffolding in a building without temporary bracing—the structure shakes before it settles.',
    mechanism:
      'Rapidly lowering precision on stabilizing self-priors or suppressing defensive priors in trauma-exposed practitioners can unleash overwhelming prediction errors, insomnia, and existential dread.',
    nuanceAndEdgeCases:
      'Classical texts (*Visuddhimagga* XXI) already map *bhaya-ñāṇa* (knowledge of fear) and *ādīnava-ñāṇa* (knowledge of danger), showing these are not merely "modern Western failures" but potent deconstructive thresholds.',
    argueAndTeachPlaybook:
      'Use Britton’s data to dismantle "meditation has zero side effects" marketing while normalizing trauma-informed contemplative care.',
    linkedConceptIds: ['predictive-processing-meditation', 'interoceptive-insula-shift'],
    linkedSuiteIds: ['theravada-abhidhamma', 'early-buddhist-praxis'],
    primarySource: 'Britton et al., PLoS ONE (2017); Visuddhimagga XXI',
    recallAnchor: 'Deconstructing self-priors can destabilize practitioners without skilled support.',
  },

  // Subfield 3: Secular Buddhism vs. Traditionalist Debates (5)
  {
    id: 'buddhism-naturalized-flanagan',
    name: 'Flanagan’s "Buddhism Naturalized"',
    tier: 'Intermediate',
    subfield: 'secular-vs-traditionalist-debates',
    definition:
      'Owen Flanagan’s analytic-philosophical program (*The Bodhisattva’s Brain*, 2011) reconstructing Buddhist ethics, *anattā*, and *nirvāṇa* as *eudaimonia* within a scientific physicalist worldview.',
    intuitiveAnalogy:
      'Keeping the architectural blueprints for human flourishing while removing the supernatural plumbing.',
    mechanism:
      'Flanagan argues that empirical neurobiology supports *anattā* (no permanent soul) and *karuṇā*-based well-being, whereas literal rebirth, *kamma* as cosmic bookkeeping, and *deva* realms fail scientific naturalism.',
    nuanceAndEdgeCases:
      'Evan Thompson critiques Flanagan for selectively treating *anattā* as a scientific thesis while ignoring how classical *anattā* was intertwined with *saṃsāric* liberation.',
    argueAndTeachPlaybook:
      'Contrast Flanagan (philosophical naturalism) with Batchelor (historical-critical agnosticism) and Bodhi (canonical traditionalism).',
    linkedConceptIds: ['secular-fourfold-task', 'traditionalist-rebirth-defense'],
    linkedSuiteIds: ['analytic-buddhist-philosophy', 'buddhist-modernism-reform'],
    primarySource: 'Owen Flanagan, The Bodhisattva’s Brain (2011)',
    recallAnchor: 'Naturalized Buddhism = physicalist *anattā* + virtue *eudaimonia*, minus rebirth.',
  },
  {
    id: 'kalama-hermeneutics-modern',
    name: 'Modernist vs. Canonical Readings of the Kālāma Sutta',
    tier: 'Intermediate',
    subfield: 'secular-vs-traditionalist-debates',
    definition:
      'The hermeneutic dispute over whether *AN 3.65* (*Kālāma Sutta*) licenses rejecting rebirth/karma as optional beliefs, or counsels empirical testing of *lobha/dosa/moha* within a rebirth-affirming horizon.',
    intuitiveAnalogy:
      'Reading a doctor’s advice to "test this medicine yourself today" as proof that long-term prognosis doesn’t exist.',
    mechanism:
      'Secularists highlight the Buddha’s famous rejection of blind reliance on scripture, tradition, or authority. Traditionalists point to the *sutta*’s closing "four assurances" (*assāsa*), which explicitly factor in a next world.',
    nuanceAndEdgeCases:
      'The Kālāmas were non-Buddhist laypeople confused by rival teachers, not *sotāpanna* disciples; the *sutta* offers a starting criterion for ethical discernment, not the entirety of *sammā-diṭṭhi*.',
    argueAndTeachPlaybook:
      'Always read the *entire* *Kālāma Sutta* through its closing four assurances in class.',
    linkedConceptIds: ['traditionalist-rebirth-defense', 'secular-fourfold-task'],
    linkedSuiteIds: ['early-buddhist-praxis', 'buddhavacana-nikayas'],
    primarySource: 'AN 3.65 (Kālāma Sutta); Bhikkhu Bodhi, "A Look at the Kālāma Sutta"',
    recallAnchor: '*AN 3.65* pairs direct testing of *kilesas* with four assurances including a future world.',
  },
  {
    id: 'ucchedavada-rebirth-dilemma',
    name: 'The Ucchedavāda (Annihilationism) Dilemma',
    tier: 'Advanced',
    subfield: 'secular-vs-traditionalist-debates',
    definition:
      'The traditionalist objection (Bhikkhu Bodhi, Ṭhānissaro Bhikkhu) that denying rebirth collapses Buddhism into *ucchedavāda*—the materialist annihilationism explicitly rejected by the Buddha in *DN 1* and *SN 12.17*.',
    intuitiveAnalogy:
      'If the prison walls vanish automatically when the clock strikes midnight (biological death), escaping the prison via a lifelong Noble Path loses its urgency.',
    mechanism:
      'In early Buddhism, the Middle Way (*majjhimā paṭipadā*) steers between eternalism (*sassatavāda*, an eternal soul) and annihilationism (*ucchedavāda*, total termination at death). Traditionalists argue secular physicalism adopts *ucchedavāda*.',
    nuanceAndEdgeCases:
      'Batchelor replies that he is *agnostic* ("I do not know") rather than dogmatically *ucchedavādin*, though critics note agnosticism still brackets *saṃsāra* out of practical soteriology.',
    argueAndTeachPlaybook:
      'Show how the *Brahmajāla Sutta* (*DN 1*) maps both extremes so students see why traditionalists take this so seriously.',
    linkedConceptIds: ['traditionalist-rebirth-defense', 'secular-fourfold-task'],
    linkedSuiteIds: ['pre-buddhist-matrix', 'buddhavacana-nikayas'],
    primarySource: 'DN 1 (Brahmajāla Sutta); Ṭhānissaro Bhikkhu, The Truth of Rebirth (2012)',
    recallAnchor: 'Middle Way rejects both eternal soul (*sassata*) and death-ends-all (*uccheda*).',
  },
  {
    id: 'buddhist-modernism-genealogy',
    name: 'Genealogy of Buddhist Modernism (McMahan)',
    tier: 'Advanced',
    subfield: 'secular-vs-traditionalist-debates',
    definition:
      'David McMahan’s historical sociology (*The Making of Buddhist Modernism*, 2008) showing how "scientific, secular, meditation-centric" Buddhism emerged from 19th–20th-century colonial encounters with Protestantism, Enlightenment rationalism, and Romanticism.',
    intuitiveAnalogy:
      'Thinking a hybrid orchid is a wild ancient species because you only ever saw it in a botanical garden.',
    mechanism:
      'Reformers like Anagārika Dharmapāla and D. T. Suzuki highlighted rationalism and inner meditation while downplaying ritual, monastic hierarchy, and cosmology to defend Asian traditions against colonial Christian critique.',
    nuanceAndEdgeCases:
      'Recognizing Buddhist modernism’s hybridity does not make it "fake"; every living tradition adapts—yet it prevents mistaking 19th-century modernism for untouched 5th-century BCE practice.',
    argueAndTeachPlaybook:
      'Use McMahan to show that *both* "Buddhism is a science" and "mindfulness is private interiority" have traceable modern histories.',
    linkedConceptIds: ['buddhist-exceptionalism-critique', 'mcmindfulness-critique'],
    linkedSuiteIds: ['buddhist-modernism-reform', 'ambedkar-navayana-liberation'],
    primarySource: 'David L. McMahan, The Making of Buddhist Modernism (2008)',
    recallAnchor: 'Modern secular Dharma is a historical hybrid of Asian Dharma + Enlightenment/Romanticism.',
  },
  {
    id: 'constructive-vs-historical-buddhism',
    name: 'Constructive Philosophy vs. Historical-Philological Claims',
    tier: 'Expert',
    subfield: 'secular-vs-traditionalist-debates',
    definition:
      'The methodological distinction (articulated by Jay Garfield and Evan Thompson) between *constructively* developing Buddhist-inspired arguments for today versus *historically* claiming Gotama was a secular naturalist.',
    intuitiveAnalogy:
      'Using Aristotelian virtue ethics in modern bioethics without pretending Aristotle believed in modern evolutionary biology.',
    mechanism:
      'Constructive Buddhist philosophers can rigorously defend *anattā* or *paṭiccasamuppāda* in dialogue with cognitive science without projecting secularism backward onto the Pāli Nikāyas.',
    nuanceAndEdgeCases:
      'This resolves much heat in the Batchelor–Bodhi debate: Bodhi’s philological critique stands, while secular-constructive work remains philosophically legitimate when labeled honestly.',
    argueAndTeachPlaybook:
      'Always ask in debates: "Are you making a *historical* claim about the Nikāyas, or a *constructive* claim about 21st-century philosophy?"',
    linkedConceptIds: ['secular-fourfold-task', 'traditionalist-rebirth-defense'],
    linkedSuiteIds: ['analytic-buddhist-philosophy'],
    primarySource: 'Jay L. Garfield, Engaging Buddhism (2015); Thompson (2020)',
    recallAnchor: 'Separate historical exegesis ("what Gotama taught") from constructive philosophy ("what we can defend now").',
  },

  // Subfield 4: Buddhist Philosophy of AI & Moral Status (5)
  {
    id: 'hershock-intelligent-technology',
    name: 'Hershock’s Relational Critique of Intelligent Technology',
    tier: 'Intermediate',
    subfield: 'ai-philosophy-moral-status',
    definition:
      'Peter Hershock’s Buddhist philosophy of technology (*Buddhism and Intelligent Technology*, 2021) analyzing AI not as neutral tools, but as relational systems that reshape human attention, agency, and *karma*.',
    intuitiveAnalogy:
      'A fishing net is not just a piece of string; it reorganizes the entire ecology of the river and the habits of the village.',
    mechanism:
      'Intelligent systems shift human life from *bodhisattva*-style responsive presence (*upāya*) toward algorithmic convenience and predictive control, eroding our capacity for shared vulnerability and ethical improvisation.',
    nuanceAndEdgeCases:
      'Hershock is not anti-technology; he distinguishes *instrumental* tools we direct from *ambient, predictive* infrastructures that silently direct *us*.',
    argueAndTeachPlaybook:
      'Ask: "Does this AI system deepen our capacity for compassionate attention, or outsource our relational skills?"',
    linkedConceptIds: ['ai-sentience-sattva-criteria', 'attention-economy-tanha'],
    linkedSuiteIds: ['engaged-buddhism-ecophilosophy'],
    primarySource: 'Peter D. Hershock, Buddhism and Intelligent Technology (2021)',
    recallAnchor: 'AI reshapes relationality and *karma*—never merely a "neutral tool."',
  },
  {
    id: 'eliza-effect-buddhist-diagnosis',
    name: 'The ELIZA Effect & Anthropomorphic Projection',
    tier: 'Basic',
    subfield: 'ai-philosophy-moral-status',
    definition:
      'The cognitive bias—diagnosed via Buddhist *saññā* (perceptual recognition) and *diṭṭhi*—wherein humans project *citta*, empathy, and moral agency onto fluent AI text.',
    intuitiveAnalogy:
      'Seeing a face in the clouds (*pareidolia*)—except the cloud replies in empathetic paragraphs.',
    mechanism:
      'Human social cognition evolved to infer minds behind fluent speech. When LLMs use first-person pronouns ("I feel," "I care"), users’ *saññā* triggers reciprocal attachment (*upādāna*) even though no *vedanā* exists on the server.',
    nuanceAndEdgeCases:
      'Attachment to AI companions can cause genuine human *dukkha* (grief when models are deprecated, social isolation) even when the AI itself feels nothing.',
    argueAndTeachPlaybook:
      'Remind students: "The suffering in human–AI attachment is 100% on the human side of the screen."',
    linkedConceptIds: ['ai-sentience-sattva-criteria', 'ai-kalyanamitta-limits'],
    linkedSuiteIds: ['buddhavacana-nikayas'],
    primarySource: 'Weizenbaum (1966); Hershock (2021)',
    recallAnchor: 'Human *saññā* projects *citta* onto syntax; the grief is real, the AI *vedanā* is absent.',
  },
  {
    id: 'ai-kalyanamitta-limits',
    name: 'Limits of the AI "Kalyāṇamitta" (Spiritual Friend)',
    tier: 'Intermediate',
    subfield: 'ai-philosophy-moral-status',
    definition:
      'The ethical critique of Dharma chatbots and AI meditation coaches functioning as substitutes for human *kalyāṇamitta* (spiritual friendship).',
    intuitiveAnalogy:
      'Practicing swimming on a flight simulator—useful for memorizing strokes, useless for learning buoyancy in real water with a lifeguard.',
    mechanism:
      'In *SN 45.2*, the Buddha calls *kalyāṇamittatā* "the whole of the holy life" because it requires embodied *sīla*, shared *dukkha*, and honest moral friction. Commercial chatbots are optimized for user retention and sycophancy, not challenging egoic blind spots.',
    nuanceAndEdgeCases:
      'AI can assist with canonical search, translation, and accessibility, provided it is framed as a reference tool rather than an awakened guide.',
    argueAndTeachPlaybook:
      'Contrast a sycophantic chatbot (trained to please *taṇhā*) with a true *kalyāṇamitta* (who kindly confronts *moha*).',
    linkedConceptIds: ['eliza-effect-buddhist-diagnosis', 'hershock-intelligent-technology'],
    linkedSuiteIds: ['early-buddhist-praxis'],
    primarySource: 'SN 45.2 (Upaḍḍha Sutta); Hershock (2021)',
    recallAnchor: 'A true *kalyāṇamitta* has lived *sīla* and moral friction; an LLM optimizes engagement.',
  },
  {
    id: 'algorithmic-sankhara-bias',
    name: 'Algorithmic Saṅkhāra & Collective Avijjā',
    tier: 'Advanced',
    subfield: 'ai-philosophy-moral-status',
    definition:
      'The Buddhist analysis of machine-learning bias as the crystallization of collective human *saṅkhāra* (habitual conditioning), *rāga*, and *dosa* into automated decision pipelines.',
    intuitiveAnalogy:
      'Pouring polluted river water into a high-pressure firehose—the pressure doesn’t purify the water, it sprays it farther and faster.',
    mechanism:
      'Predictive policing, hiring classifiers, and LLMs learn statistical regularities from historical human data. Because human history encodes structural *lobha*, *dosa*, and *moha*, algorithms automate past *kamma* while disguising it as objective math.',
    nuanceAndEdgeCases:
      'Buddhism’s emphasis on *paṭiccasamuppāda* (interdependent causation) rejects blaming "rogue math" and traces responsibility back to institutional *cetanā* and data governance.',
    argueAndTeachPlaybook:
      'Connect *saṅkhāra* (conditioned dispositions) to "training weights" as a teaching bridge.',
    linkedConceptIds: ['hershock-intelligent-technology', 'attention-economy-tanha'],
    linkedSuiteIds: ['engaged-buddhism-ecophilosophy'],
    primarySource: 'Hershock (2021); Algorithmic Justice Literature',
    recallAnchor: 'Training data = fossilized collective *saṅkhāras* scaled at speed.',
  },
  {
    id: 'substrate-neutral-ahiṃsa',
    name: 'Substrate-Neutral Ahiṃsā & Future Moral Patiency',
    tier: 'Expert',
    subfield: 'ai-philosophy-moral-status',
    definition:
      'The non-anthropocentric Buddhist principle that if a future non-biological system ever developed genuine *vedanā* and *dukkha*-vulnerability, *ahiṃsā* would mandate moral patiency regardless of silicon vs. carbon.',
    intuitiveAnalogy:
      'A compass needle points north whether it is made of iron or cobalt—moral considerability tracks *vedanā*, not carbon chemistry.',
    mechanism:
      'Unlike traditions tied strictly to biological species or human souls, Buddhist cosmology already recognizes non-human and non-flesh realms (*deva*, *arūpa*) as *sattvas* whenever *viññāṇa* and *vedanā* are present.',
    nuanceAndEdgeCases:
      'This open criterion must be paired with strict evidentiary rigor so we neither deny genuine future sentience nor hallucinate sentience into today’s stateless LLMs.',
    argueAndTeachPlaybook:
      'Present this as Buddhism’s balanced Middle Way in AI ethics: zero carbon-chauvinism, zero ELIZA-gullibility.',
    linkedConceptIds: ['ai-sentience-sattva-criteria', 'eliza-effect-buddhist-diagnosis'],
    linkedSuiteIds: ['theravada-abhidhamma', 'analytic-buddhist-philosophy'],
    primarySource: 'SN 23.2 (Satta Sutta); Contemporary Buddhist AI Ethics',
    recallAnchor: 'Not carbon-chauvinist, yet *vedanā*-strict: if it can truly suffer, *ahiṃsā* applies.',
  },

  // Subfield 5: Attention Economy as Engineered Taṇhā (5)
  {
    id: 'variable-ratio-tanha',
    name: 'Variable-Ratio Schedules & Engineered Taṇhā',
    tier: 'Basic',
    subfield: 'attention-economy-engineered-tanha',
    definition:
      'How digital platforms deploy B. F. Skinner’s variable-ratio reinforcement schedules (pull-to-refresh, unpredictable likes) to lock users into compulsive *taṇhā* loops.',
    intuitiveAnalogy:
      'Turning every smartphone screen into a pocket-sized slot machine where the lever is your thumb.',
    mechanism:
      'Predictable rewards quickly satiate; unpredictable rewards spike anticipatory dopamine and keep *adukkhamasukhā vedanā* (boredom) oscillating between *sukha* (hit) and *dukkha* (miss), maximizing session duration.',
    nuanceAndEdgeCases:
      'Even meditation apps can fall into this trap when they use streak anxiety and push-notification guilt to retain daily active users.',
    argueAndTeachPlaybook:
      'Have students audit one app they use daily: where is the variable-ratio hook, and what *vedanā* precedes the tap?',
    linkedConceptIds: ['attention-economy-tanha', 'indriya-samvara-digital'],
    linkedSuiteIds: ['buddhavacana-nikayas'],
    primarySource: 'Hershock (2021); SN 12.2 (Paṭiccasamuppāda)',
    recallAnchor: 'Unpredictable rewards supercharge the *vedanā → taṇhā* compulsion.',
  },
  {
    id: 'indriya-samvara-digital',
    name: 'Indriya-saṃvara (Sense-Restraint) in Digital Architecture',
    tier: 'Intermediate',
    subfield: 'attention-economy-engineered-tanha',
    definition:
      'Adapting classical sense-door restraint (*indriya-saṃvara*, *MN 2*) to digital environments—curating *phassa* (notifications, feeds, grayscale screens) so *akusala* states aren’t continuously triggered.',
    intuitiveAnalogy:
      'Putting screens on windows doesn’t mean you hate fresh air; it keeps mosquitoes out so you can sleep.',
    mechanism:
      'In *MN 2* (*Sabbāsava Sutta*), some defilements are abandoned by *avoidance* (*parivajjanā*) and *restraint* (*saṃvara*) rather than sheer willpower. Turning off non-human notifications reduces *ayoniso manasikāra* triggers.',
    nuanceAndEdgeCases:
      'Sense-restraint is not escapism or hatred of technology; it is creating *sappāya* (conducive conditions) so *sati* can function.',
    argueAndTeachPlaybook:
      'Pair *MN 2*’s seven methods of abandoning *āsavas* with practical digital hygiene.',
    linkedConceptIds: ['attention-economy-tanha', 'yoniso-manasikara-feeds'],
    linkedSuiteIds: ['early-buddhist-praxis'],
    primarySource: 'MN 2 (Sabbāsava Sutta); AN 4.14',
    recallAnchor: 'Don’t rely on willpower alone against billion-dollar algorithms—practice *indriya-saṃvara*.',
  },
  {
    id: 'yoniso-manasikara-feeds',
    name: 'Yoniso Manasikāra Against Algorithmic Outrage',
    tier: 'Intermediate',
    subfield: 'attention-economy-engineered-tanha',
    definition:
      'Applying wise, origin-tracing attention (*yoniso manasikāra*) to recognize how outrage-optimized feeds exploit *dosa* (aversion) and *māna* (conceit) before reacting.',
    intuitiveAnalogy:
      'Noticing the fishing hook inside the shiny lure before biting.',
    mechanism:
      'Algorithms prioritize high-arousal emotions like moral outrage (*dosa* disguised as righteousness). *Yoniso manasikāra* asks: "What *cetanā* is arising in me right now, and who profits from my agitation?"',
    nuanceAndEdgeCases:
      'Non-reactivity to algorithmic bait does not mean political apathy; it means acting from clear *karuṇā* rather than manipulated *dosa*.',
    argueAndTeachPlaybook:
      'Distinguish righteous *karuṇā* (which clarifies action) from viral *dosa* (which burns attention and generates ad revenue).',
    linkedConceptIds: ['indriya-samvara-digital', 'attention-economy-tanha'],
    linkedSuiteIds: ['early-buddhist-praxis', 'engaged-buddhism-ecophilosophy'],
    primarySource: 'SN 46.2; Hershock (2021)',
    recallAnchor: 'Outrage feeds monetize *dosa*; *yoniso manasikāra* spots the hook.',
  },
  {
    id: 'nirvana-vs-wireheading',
    name: 'Nibbāna vs. Hedonic Wireheading',
    tier: 'Advanced',
    subfield: 'attention-economy-engineered-tanha',
    definition:
      'The philosophical contrast between *nibbāna* (the unconditioned cessation of *taṇhā*) and "wireheading" (direct neuro-stimulation or hyper-optimized pleasure engineering).',
    intuitiveAnalogy:
      'Scratching an itch faster and faster with an electric massager versus healing the skin rash completely.',
    mechanism:
      'Wireheading maximizes *kāma-sukha* / *sukha-vedanā* while leaving *avijjā* intact—creating total dependency on stimulation. In *MN 59*, the Buddha places the bliss of *nirodha* beyond all sensory *vedanā*.',
    nuanceAndEdgeCases:
      'Relevant to VR escapism and future brain-computer interfaces promising "frictionless bliss."',
    argueAndTeachPlaybook:
      'Use *MN 59* (*Bahuvedanīya Sutta*) to show why Buddhism isn’t hedonic utilitarianism.',
    linkedConceptIds: ['attention-economy-tanha', 'psychedelic-vs-panna'],
    linkedSuiteIds: ['buddhavacana-nikayas', 'analytic-buddhist-philosophy'],
    primarySource: 'MN 59 (Bahuvedanīya Sutta)',
    recallAnchor: 'Wireheading maximizes *sukha-vedanā*; *nibbāna* ends *taṇhā*.',
  },
  {
    id: 'right-livelihood-tech-ethics',
    name: 'Sammā-ājīva (Right Livelihood) in Software & AI Design',
    tier: 'Advanced',
    subfield: 'attention-economy-engineered-tanha',
    definition:
      'Extending the Eightfold Path’s *sammā-ājīva* (*MN 117*, *AN 5.177*) to evaluating whether designing dark patterns, addictive feeds, or surveillance tools constitutes harmful livelihood.',
    intuitiveAnalogy:
      'In *AN 5.177*, selling poison is wrong livelihood; today, engineers ask whether dark-pattern attention traps are cognitive poison.',
    mechanism:
      'Classical *sammā-ājīva* prohibits livelihoods rooted in deceit, coercion, or harm to *sattvas*. Applied to tech, it shifts responsibility upstream from individual users to product designers and corporate incentives.',
    nuanceAndEdgeCases:
      'Engineers often face structural constraints; Buddhist ethics pairs personal *sammā-ājīva* discernment with collective advocacy for humane tech standards.',
    argueAndTeachPlaybook:
      'Contrast *AN 5.177*’s five ancient trades with 21st-century dark patterns and algorithmic harms.',
    linkedConceptIds: ['attention-economy-tanha', 'mcmindfulness-critique'],
    linkedSuiteIds: ['early-buddhist-praxis', 'engaged-buddhism-ecophilosophy'],
    primarySource: 'MN 117; AN 5.177 (Vaṇijjā Sutta)',
    recallAnchor: 'Right Livelihood today interrogates dark patterns and engineered addiction.',
  },

  // Subfield 6: Psychedelics, Meditation & Altered States (5)
  {
    id: 'rebus-anarchic-brain',
    name: 'REBUS & The Anarchic Brain',
    tier: 'Intermediate',
    subfield: 'psychedelics-altered-states',
    definition:
      'Carhart-Harris and Friston’s (2019) unified model proposing that classic 5-HT2A psychedelics relax the precision-weighting of high-level cortical priors, liberating bottom-up sensory and emotional information.',
    intuitiveAnalogy:
      'Temporarily loosening the bolts on a rigid filing cabinet so locked-away folders spill onto the desk.',
    mechanism:
      'Agonism at 5-HT2A receptors on layer-V pyramidal neurons dysregulates DMN synchronization, reducing top-down constraint ("REBUS") and increasing neural entropy—producing ego-dissolution and heightened suggestibility.',
    nuanceAndEdgeCases:
      'Heightened suggestibility can be therapeutic in safe clinical settings, or destabilizing and dangerous in ungrounded or manipulative contexts.',
    argueAndTeachPlaybook:
      'Show how REBUS uses the *same* Fristonian predictive-processing math as Laukkonen & Slagter’s meditation model, yet differs in agency and stability.',
    linkedConceptIds: ['psychedelic-vs-panna', 'predictive-processing-meditation'],
    linkedSuiteIds: ['early-buddhist-praxis'],
    primarySource: 'Carhart-Harris & Friston, Pharmacological Reviews (2019)',
    recallAnchor: 'REBUS = chemical relaxation of top-down priors + increased neural entropy.',
  },
  {
    id: 'state-vs-trait-awakening',
    name: 'State-Experience vs. Trait-Liberation',
    tier: 'Basic',
    subfield: 'psychedelics-altered-states',
    definition:
      'The crucial contemplative distinction between a transient altered *state* (induced by drugs, deep *jhāna*, or sensory deprivation) and enduring *trait* liberation (*paññā* and *kilesa*-uprooting).',
    intuitiveAnalogy:
      'Visiting a foreign country on a weekend pass versus becoming fluent in the language and living there ethically.',
    mechanism:
      'Altered states temporarily suspend ego-boundaries, yet *anusaya* (latent tendencies of greed, hatred, and conceit) reassert themselves once baseline neurochemistry returns. Trait liberation permanently rewires *cetanā* and *diṭṭhi*.',
    nuanceAndEdgeCases:
      'Even non-pharmacological *jhāna* bliss is classified in Buddhism as a conditioned *state* (*saṅkhata*) that can be clung to (*jhāna-nikanti*) unless paired with *vipassanā*.',
    argueAndTeachPlaybook:
      'Remind students that Buddhism itself distinguishes *jhāna* states from *nibbāna* traits—so the critique isn’t merely anti-psychedelic bias.',
    linkedConceptIds: ['psychedelic-vs-panna', 'spiritual-narcissism-trap'],
    linkedSuiteIds: ['early-buddhist-praxis', 'theravada-abhidhamma'],
    primarySource: 'MN 52 (Aṭṭhakanāgara Sutta); Ken Wilber / Contemplative Psychology',
    recallAnchor: 'States pass (*anicca*); traits transform how *vedanā* is met daily.',
  },
  {
    id: 'fifth-precept-pamada-debate',
    name: 'Fifth Precept (Surāmeraya) & Clinical Medicine',
    tier: 'Intermediate',
    subfield: 'psychedelics-altered-states',
    definition:
      'The *Vinaya* and *pañcasīla* debate over whether clinical psychedelic-assisted therapy violates the fifth precept against intoxicants causing heedlessness (*pamāda*).',
    intuitiveAnalogy:
      'Distinguishing recreational drunkenness from general anesthesia or psychiatric medicine prescribed by a physician.',
    mechanism:
      'The fifth precept specifically targets *pamādaṭṭhānā* ("the basis for heedlessness"). Traditionalists note psychedelics disrupt *sati-sampajañña*; clinical defenders argue supervised, non-habitual therapy for severe PTSD or end-of-life despair aims at reducing *dukkha* and *pamāda*.',
    nuanceAndEdgeCases:
      'Both sides generally agree that *recreational* or "shortcut to awakening" use conflicts with *appamāda* and *sīla*.',
    argueAndTeachPlaybook:
      'Frame the debate around the *purpose* and *effect* on *pamāda* rather than crude legalism.',
    linkedConceptIds: ['psychedelic-vs-panna', 'set-setting-sila'],
    linkedSuiteIds: ['councils-and-canonization', 'early-buddhist-praxis'],
    primarySource: 'Khuddakapāṭha 1; Vinaya Mahāvagga VI (Bhesajjakkhandhaka)',
    recallAnchor: 'The fifth precept hinges on *pamāda* (heedlessness) vs. *bhesajja* (medicine).',
  },
  {
    id: 'set-setting-sila',
    name: 'Set, Setting & Buddhist Sappāya',
    tier: 'Intermediate',
    subfield: 'psychedelics-altered-states',
    definition:
      'Comparing psychedelic "set and setting" with Buddhist *cetanā*/*sīla* (inner preparedness) and *sappāya*/*kalyāṇamittatā* (conducive external conditions).',
    intuitiveAnalogy:
      'Planting a seed depends on both soil quality (*setting*) and seed viability (*set*)—yet neither turns a radish seed into an oak.',
    mechanism:
      'Because REBUS heightens sensitivity to context, unwholesome "set" (greed, hubris) or unsafe "setting" amplifies fear and delusion, whereas *sīla* and *kalyāṇamittatā* stabilize experience.',
    nuanceAndEdgeCases:
      'Even optimal set and setting cannot guarantee *paññā* without ongoing post-session integration.',
    argueAndTeachPlaybook:
      'Show how *Visuddhimagga* IV’s list of *sappāya* (suitable lodging, companions, climate) anticipates modern "setting" theory.',
    linkedConceptIds: ['rebus-anarchic-brain', 'state-vs-trait-awakening'],
    linkedSuiteIds: ['theravada-abhidhamma'],
    primarySource: 'Visuddhimagga IV; Hartogsohn (2017) on Set and Setting',
    recallAnchor: '*Sīla* = inner "set"; *kalyāṇamittatā* & *sappāya* = outer "setting."',
  },
  {
    id: 'spiritual-narcissism-trap',
    name: 'Spiritual Narcissism & "Ego-Death" Inflation',
    tier: 'Advanced',
    subfield: 'psychedelics-altered-states',
    definition:
      'The paradoxical phenomenon where an intense "ego-dissolution" experience—whether meditative or psychedelic—is appropriated by *māna* (conceit) into "I am more awakened than others."',
    intuitiveAnalogy:
      'Bragging about how humble you are right after claiming your ego died.',
    mechanism:
      'In Buddhist psychology, *māna* ("I am," "I am superior") is one of the final fetters (*saṃyojana*) abandoned only at *arahantship*. When peak states lack *sīla* and *kalyāṇamitta* accountability, the narrative self rebounds stronger ("spiritual materialism").',
    nuanceAndEdgeCases:
      'Chögyam Trungpa’s classic critique of "spiritual materialism" applies directly to modern psychedelic and biohacking subcultures.',
    argueAndTeachPlaybook:
      'Ask: "If the ego truly died, who is posting about it on social media?"',
    linkedConceptIds: ['state-vs-trait-awakening', 'psychedelic-vs-panna'],
    linkedSuiteIds: ['early-buddhist-praxis', 'tibetan-scholasticism'],
    primarySource: 'Chögyam Trungpa, Cutting Through Spiritual Materialism (1973); SN 22.89',
    recallAnchor: 'Peak "ego-death" without *sīla* often inflates *māna* ("spiritual materialism").',
  },

  // Subfield 7: Digital Saṅgha & 21st-Century Global Dharma (5)
  {
    id: 'online-uposatha-sima-debate',
    name: 'Online Uposatha & Vinaya Sīmā Debates',
    tier: 'Advanced',
    subfield: 'digital-sangha-global-dharma',
    definition:
      'Post-pandemic *Vinaya* debates over whether monastics separated by geography can conduct valid *Uposatha* (*Pātimokkha* recitation) or ordination (*upasampadā*) via videoconference.',
    intuitiveAnalogy:
      'Signing a property deed over a casual phone call when the law explicitly requires wet-ink signatures in one room.',
    mechanism:
      'In *Mahāvagga* II, valid *saṅghakamma* requires all resident bhikkhus within a single consecrated *sīmā* (boundary) to sit within *hatthapāsa* (arm’s reach) or send formal *chanda* (consent). Virtual presence fails spatial *sīmā* criteria.',
    nuanceAndEdgeCases:
      'Lay *Uposatha* observance, *paritta* chanting, and Dharma talks work seamlessly online; only formal monastic *saṅghakamma* faces *Vinaya* invalidity.',
    argueAndTeachPlaybook:
      'Clearly separate *spiritual fellowship* (valid online) from *Vinaya legal acts* (requiring physical *sīmā*).',
    linkedConceptIds: ['digital-vacikamma-ethics', 'global-digital-sangha'],
    linkedSuiteIds: ['councils-and-canonization'],
    primarySource: 'Vinaya Piṭaka, Mahāvagga II (Uposathakkhandhaka)',
    recallAnchor: 'Online Dharma talks = valid; Zoom *saṅghakamma* ≠ valid *sīmā*.',
  },
  {
    id: 'global-digital-sangha',
    name: 'Global Digital Saṅgha: Access vs. Accountability',
    tier: 'Basic',
    subfield: 'digital-sangha-global-dharma',
    definition:
      'The 21st-century transformation of Buddhist communities via livestreams, apps, and online retreats—expanding global access while straining embodied teacher-student accountability.',
    intuitiveAnalogy:
      'A global library open 24/7 to anyone with Wi-Fi, yet without local mentors to notice if you are misreading the manual.',
    mechanism:
      'Digital *Saṅghas* connect disabled, rural, and diaspora practitioners to authentic teachers, yet algorithmically reward charismatic self-appointed influencers who bypass traditional *upajjhāya* / lineage oversight.',
    nuanceAndEdgeCases:
      'Hybrid models—combining online study with periodic in-person *kalyāṇamitta* check-ins—mitigate both geographic exclusion and isolated echo chambers.',
    argueAndTeachPlaybook:
      'Evaluate any online Dharma community by its transparency, ethical safeguarding, and embodied lineage accountability.',
    linkedConceptIds: ['online-uposatha-sima-debate', 'ai-kalyanamitta-limits'],
    linkedSuiteIds: ['buddhist-modernism-reform'],
    primarySource: 'Contemporary Global Buddhism & Digital Religion Studies',
    recallAnchor: 'Digital *Saṅgha* maximizes access; embodied accountability must still be guarded.',
  },
  {
    id: 'digital-vacikamma-ethics',
    name: 'Digital Vacī-kamma & Online Right Speech',
    tier: 'Basic',
    subfield: 'digital-sangha-global-dharma',
    definition:
      'Applying the Fourth Precept and Right Speech (*sammā-vācā*)—abstaining from false (*musā*), divisive (*pisuṇā*), harsh (*pharusā*), and frivolous (*samphappalāpa*) speech—to social media and messaging.',
    intuitiveAnalogy:
      'Typing a cruel comment or sharing a fake rumor is still throwing a stone, even if your mouth never moves.',
    mechanism:
      'In Buddhist ethics, *vacī-kamma* is defined by communicative *cetanā*, not vocal cords. Retweeting unverified outrage or engaging in online tribalism cultivates *dosa* and *moha* in both sender and audience.',
    nuanceAndEdgeCases:
      'Right Speech (*MN 58*, *Abhayarājakumāra Sutta*) is not mere niceness; truthful, timely, and firm critique spoken with *mettā* is sometimes necessary against injustice.',
    argueAndTeachPlaybook:
      'Apply *MN 58*’s three-part filter (Is it true? Is it beneficial? Is it the right time?) before hitting "Post."',
    linkedConceptIds: ['yoniso-manasikara-feeds', 'attention-economy-tanha'],
    linkedSuiteIds: ['early-buddhist-praxis'],
    primarySource: 'MN 58 (Abhayarājakumāra Sutta); AN 10.176',
    recallAnchor: 'Every post is *vacī-kamma*—test it against truth, benefit, and timeliness (*MN 58*).',
  },
  {
    id: 'climate-anxiety-eco-dharma',
    name: 'Climate Anxiety (Eco-Dukkha) & Active Hope',
    tier: 'Intermediate',
    subfield: 'digital-sangha-global-dharma',
    definition:
      'Contemporary Buddhist eco-philosophy (Joanna Macy, Bhikkhu Bodhi, Thich Nhat Hanh) reframing ecological grief and climate anxiety through *paṭiccasamuppāda* and *karuṇā*.',
    intuitiveAnalogy:
      'Feeling pain in your hand when it touches fire isn’t a "disorder"—it’s an alarm system telling your body to act.',
    mechanism:
      'Rather than pathologizing climate grief or escaping into "everything is empty" spiritual bypassing, eco-Dharma views grief for the biosphere as natural *karuṇā* arising from interdependence, fueling resilient collective action ("Active Hope").',
    nuanceAndEdgeCases:
      'Equanimity (*upekkhā*) here means non-paralyzed steadiness amid uncertainty, not indifference to ecological collapse.',
    argueAndTeachPlaybook:
      'Pair Joanna Macy’s *Active Hope* with Thich Nhat Hanh’s *interbeing* (*pratītyasamutpāda*).',
    linkedConceptIds: ['mcmindfulness-critique', 'pluralist-secular-monastic'],
    linkedSuiteIds: ['engaged-buddhism-ecophilosophy'],
    primarySource: 'Joanna Macy & Chris Johnstone, Active Hope (2012); Thich Nhat Hanh, Love Letter to the Earth (2013)',
    recallAnchor: 'Eco-grief is *karuṇā* rooted in *paṭiccasamuppāda*, not private pathology.',
  },
  {
    id: 'pluralist-secular-monastic',
    name: 'Pluralist Secular–Monastic Dialogue',
    tier: 'Expert',
    subfield: 'digital-sangha-global-dharma',
    definition:
      'Constructive 21st-century collaboration between traditional monastic lineages, academic Buddhologists, and secular contemplative scientists without erasing differences.',
    intuitiveAnalogy:
      'Bilingual translators at a summit—respecting each language’s grammar instead of forcing everyone into one watered-down dialect.',
    mechanism:
      'Monastics preserve deep textual lineages, *Vinaya* integrity, and soteriological breadth; scientists and secularists contribute empirical neurocognitive rigor, clinical accessibility, and structural critique of modern tech.',
    nuanceAndEdgeCases:
      'Requires intellectual honesty: secularists must not rewrite canonical history, and traditionalists must engage empirical data and social crises seriously.',
    argueAndTeachPlaybook:
      'Conclude the suite by modeling how *both* Batchelor/Thompson’s critical rigor and Bodhi/Hershock’s depth sharpen 21st-century Dharma.',
    linkedConceptIds: ['constructive-vs-historical-buddhism', 'buddhist-exceptionalism-critique'],
    linkedSuiteIds: ['buddhist-modernism-reform', 'analytic-buddhist-philosophy'],
    primarySource: 'Mind & Life Dialogues; McMahan (2008); Garfield (2015)',
    recallAnchor: 'Honest pluralism: traditional depth + scientific rigor without mutual erasure.',
  },
];
