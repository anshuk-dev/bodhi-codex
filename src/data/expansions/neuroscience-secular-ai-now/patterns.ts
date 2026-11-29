import type {
  CrossConnection,
  KeyDistractor,
  RecurringPattern,
} from '../../../types/philosophy';

export const addedPatterns: RecurringPattern[] = [
  {
    name: 'Mutual-Constraint Oscillation',
    subfield: 'neurophenomenology-contemplative-science',
    mechanics:
      'Disciplined phenomenological categories refine neural sorting, and neural discoveries prompt sharper introspective inquiry.',
    canonicalExamples: ['Lutz et al. (2002) readiness-state EEG', 'Varela (1996) neurophenomenology'],
    recognitionCue: 'Any research protocol combining trained meditators’ trial-by-trial reports with time-locked EEG/fMRI.',
    teachingHook: 'Ask: "How did first-person sorting turn brain noise into signal?"',
    linkedConceptIds: ['mutual-constraints-method', 'enactive-neurophenomenology'],
  },
  {
    name: 'Process-vs.-Substance Misreading',
    subfield: 'neurophenomenology-contemplative-science',
    mechanics:
      'Critics or learners mistake denying a permanent *ātman* substance for denying the dynamic biological/cognitive process of *ahaṅkāra* selfing.',
    canonicalExamples: ['Thompson (2014) whirlpool metaphor', 'Candrakīrti’s conventional agency'],
    recognitionCue: 'Claims that *anattā* means "you literally have zero agency or biological self-regulation."',
    teachingHook: 'A river whirlpool has no solid core, yet it still spins.',
    linkedConceptIds: ['ahaṅkāra-vs-minimal-self'],
  },
  {
    name: 'Transparency-to-Opacity Flip',
    subfield: 'predictive-processing-meditation',
    mechanics:
      'Consciousness shifts from looking *through* a mental model as reality (transparent) to seeing the model *as* a construct (opaque).',
    canonicalExamples: ['Metzinger (2003) PSM', 'Vipassanā noting of *vitakka* as passing *saṅkhāra*'],
    recognitionCue: 'Language shifting from "I am angry" to "anger-narration is occurring."',
    teachingHook: 'Lucid dreaming is to sleep what *sati* is to waking *papañca*.',
    linkedConceptIds: ['phenomenal-transparency-metzinger', 'papanca-predictive-priors'],
  },
  {
    name: 'Prior-Attenuation Progression',
    subfield: 'predictive-processing-meditation',
    mechanics:
      'Practice moves from boosting local sensory precision (*samatha*) to relaxing high-level narrative priors (*vipassanā*) to suspending generative modeling (*nirodha*).',
    canonicalExamples: ['Laukkonen & Slagter (2021)', 'Laukkonen et al. (2023)'],
    recognitionCue: 'Hierarchical models explaining why *samatha* stabilizes before *vipassanā* deconstructs.',
    teachingHook: 'Don’t pull down the top-down roof before stabilizing bottom-up sensory footing.',
    linkedConceptIds: ['predictive-processing-meditation', 'nirodha-cessation-modeling'],
  },
  {
    name: 'Destabilizing Deconstruction ("Dark Night")',
    subfield: 'predictive-processing-meditation',
    mechanics:
      'Rapidly dropping precision on defensive self-priors without ethical/relational scaffolding unleashes prediction-error distress.',
    canonicalExamples: ['Britton et al. (2017)', 'Visuddhimagga XXI *bhaya-ñāṇa*'],
    recognitionCue: 'Post-retreat depersonalization, somatic terror, or insomnia framed as "just purify harder."',
    teachingHook: 'Classical *ñāṇa* maps already knew deconstruction can terrify before it liberates.',
    linkedConceptIds: ['meditation-adverse-effects'],
  },
  {
    name: 'Modernist Projection onto the Nikāyas',
    subfield: 'secular-vs-traditionalist-debates',
    mechanics:
      'Projecting 19th–21st-century scientific naturalism backward onto Gotama as "original Buddhism" rather than owning it as a modern constructive reconstruction.',
    canonicalExamples: ['McMahan (2008)', 'Garfield (2015) vs. Batchelor (2015)'],
    recognitionCue: 'Claims that "the historical Buddha was basically a secular therapist/scientist."',
    teachingHook: 'Distinguish *historical exegesis* from *constructive philosophy*.',
    linkedConceptIds: ['buddhist-modernism-genealogy', 'constructive-vs-historical-buddhism'],
  },
  {
    name: 'Soteriological Scope Shift',
    subfield: 'secular-vs-traditionalist-debates',
    mechanics:
      'Changing the diagnosis (*saṃsāric* rebirth vs. single-life stress) silently transforms the meaning of the cure (*lokuttara nibbāna* vs. psychological coping).',
    canonicalExamples: ['Bhikkhu Bodhi critique', 'Ṭhānissaro Bhikkhu *ucchedavāda* argument'],
    recognitionCue: 'Debates over whether death without rebirth mimics *parinibbāna*.',
    teachingHook: 'If the disease is redefined as one lifetime, the medicine changes too.',
    linkedConceptIds: ['traditionalist-rebirth-defense', 'ucchedavada-rebirth-dilemma'],
  },
  {
    name: 'Neoliberal Privatization of Dukkha',
    subfield: 'secular-vs-traditionalist-debates',
    mechanics:
      'Reframing institutional greed (*lobha*) and structural burnout as an individual’s internal breathing/stress deficit.',
    canonicalExamples: ['Purser (2019) *McMindfulness*', 'Corporate resilience apps'],
    recognitionCue: 'Mindfulness marketed to boost worker compliance without changing toxic workloads.',
    teachingHook: 'Noise-canceling headphones don’t fix a toxic factory.',
    linkedConceptIds: ['mcmindfulness-critique'],
  },
  {
    name: 'Fluency-to-Sentience Projection (ELIZA)',
    subfield: 'ai-philosophy-moral-status',
    mechanics:
      'Human *saññā* mistakes statistical natural-language fluency for inner *vedanā*, *mettā*, or moral agency.',
    canonicalExamples: ['AI companion attachments', 'Dharma chatbot *kalyāṇamitta* claims'],
    recognitionCue: 'Citing conversational warmth as proof an LLM feels or cares.',
    teachingHook: 'A player piano plays Chopin flawlessly without feeling grief.',
    linkedConceptIds: ['eliza-effect-buddhist-diagnosis', 'ai-kalyanamitta-limits'],
  },
  {
    name: 'Fossilized Saṅkhāra Scaling',
    subfield: 'ai-philosophy-moral-status',
    mechanics:
      'Training algorithms on historical human archives bakes collective *lobha, dosa, moha* into automated decisions under a veneer of mathematical neutrality.',
    canonicalExamples: ['Biased hiring/policing models', 'Hershock (2021)'],
    recognitionCue: 'Claims that "the algorithm is purely objective math."',
    teachingHook: 'Weights are distilled human history—including our collective *avijjā*.',
    linkedConceptIds: ['algorithmic-sankhara-bias'],
  },
  {
    name: 'Middle-Way Sentience Criterion',
    subfield: 'ai-philosophy-moral-status',
    mechanics:
      'Rejecting both carbon-chauvinism (only DNA can suffer) and LLM gullibility (syntax equals sentience) by anchoring moral patiency in *phassa* and *vedanā*.',
    canonicalExamples: ['SN 23.2 *Satta Sutta*', 'Autopoietic *vedanā* criteria'],
    recognitionCue: 'Separating moral patiency (*vedanā*) from moral agency (*cetanā*).',
    teachingHook: 'Not carbon-chauvinist, yet *vedanā*-strict.',
    linkedConceptIds: ['ai-sentience-sattva-criteria', 'substrate-neutral-ahiṃsa'],
  },
  {
    name: 'Engineered Vedanā–Taṇhā Hijack',
    subfield: 'attention-economy-engineered-tanha',
    mechanics:
      'Variable-ratio feeds and outrage ranking compress the space between *phassa*/*vedanā* and *taṇhā* before *yoniso manasikāra* can intervene.',
    canonicalExamples: ['Pull-to-refresh feeds', 'Outrage engagement algorithms'],
    recognitionCue: 'Apps designed around streak anxiety, infinite scroll, and unpredictable social validation.',
    teachingHook: 'Practice *indriya-saṃvara* at the notification level, not just willpower.',
    linkedConceptIds: ['variable-ratio-tanha', 'indriya-samvara-digital'],
  },
  {
    name: 'Hedonic Hack vs. Craving-Cessation',
    subfield: 'attention-economy-engineered-tanha',
    mechanics:
      'Confusing maximal stimulation of *sukha-vedanā* (wireheading, hyper-palatable media) with *taṇhakkhaya* (*nibbāna*).',
    canonicalExamples: ['MN 59 *Bahuvedanīya Sutta*', 'Wireheading thought experiments'],
    recognitionCue: 'Assuming Buddhism’s goal is maximizing dopamine/pleasure.',
    teachingHook: 'Scratching an itch faster is not healing the rash.',
    linkedConceptIds: ['nirvana-vs-wireheading'],
  },
  {
    name: 'Māna Rebound After Peak States',
    subfield: 'psychedelics-altered-states',
    mechanics:
      'An acute ego-dissolution state subsides, and *māna* (conceit) appropriates the memory into spiritual superiority ("I had an ego death").',
    canonicalExamples: ['Chögyam Trungpa spiritual materialism', 'Post-retreat/psychedelic inflation'],
    recognitionCue: 'Grandiose certainty paired with weakened *sīla* and impatience toward ordinary people.',
    teachingHook: 'If the ego truly died, who is bragging about it?',
    linkedConceptIds: ['spiritual-narcissism-trap', 'state-vs-trait-awakening'],
  },
  {
    name: 'Spatial Vinaya vs. Global Access Split',
    subfield: 'digital-sangha-global-dharma',
    mechanics:
      'Online platforms revolutionize *pariyatti* (study) and lay fellowship while failing classical *Mahāvagga* *sīmā*/*hatthapāsa* requirements for monastic *saṅghakamma*.',
    canonicalExamples: ['Zoom *Uposatha* debates', 'Hybrid global *Saṅghas*'],
    recognitionCue: 'Conflating lay meditation livestreams with formal monastic legal acts.',
    teachingHook: 'Separate spiritual fellowship (bandwidth-friendly) from *Vinaya* jurisdiction (*sīmā*-bound).',
    linkedConceptIds: ['online-uposatha-sima-debate', 'global-digital-sangha'],
  },
];

export const addedCrossConnections: CrossConnection[] = [
  {
    targetSuiteId: 'early-buddhist-praxis',
    targetSuiteTitle: 'Early Buddhist Path, Ethics & Epistemology',
    bridgeConcept: 'Sati, Indriya-saṃvara & Kālāma Inquiry',
    structuralParallel:
      'Digital sense-restraint (*indriya-saṃvara*), *yoniso manasikāra*, and *MN 58* Right Speech translate directly into 21st-century attention-economy and social-media ethics.',
    keyContrast:
      'Suite 03 grounds these in early Nikāya monastic/lay praxis; Suite 23 tests them against algorithmic feeds, McMindfulness, and *Kālāma* secularist debates.',
    teachingBridge:
      'Teach *MN 2* (*Sabbāsava Sutta*) alongside smartphone notification hygiene.',
  },
  {
    targetSuiteId: 'theravada-abhidhamma',
    targetSuiteTitle: 'Theravāda Abhidhamma & Vibhajjavāda',
    bridgeConcept: 'Cittavīthi, Vedanā & Vipassanā-ñāṇa',
    structuralParallel:
      'Abhidharma’s micro-analysis of *cittavīthi*, *bhavaṅga*, and *Visuddhimagga* XXI *ñāṇa* stages anticipates predictive-processing models of *nirodha* and Britton’s adverse-effects research.',
    keyContrast:
      'Abhidhamma maps *dhamma* moments phenomenologically and soteriologically; computational neuroscience models precision-weighting and hierarchical priors.',
    teachingBridge:
      'Pair *Visuddhimagga* XXI (*bhaya-ñāṇa*) with Britton et al. (2017) on meditation challenges.',
  },
  {
    targetSuiteId: 'nagarjuna-madhyamaka',
    targetSuiteTitle: 'Nāgārjuna & The Madhyamaka Dialectic',
    bridgeConcept: 'Two Truths & Emptiness of Svabhāva',
    structuralParallel:
      'Enactivism’s co-specification of organism and world echoes *pratītyasamutpāda*, while Madhyamaka’s Two Truths prevent absolutizing physicalism over cosmology.',
    keyContrast:
      'Nāgārjuna deconstructs *svabhāva* in all ontological positions; scientific naturalists often treat physical matter as an unexamined ultimate.',
    teachingBridge:
      'Use *MMK* 24 to critique both naive neuro-reductionism and naive dualism.',
  },
  {
    targetSuiteId: 'buddhist-modernism-reform',
    targetSuiteTitle: 'Buddhist Modernism, Reform & Global Transmission',
    bridgeConcept: 'Scientific Buddhism & Secularization',
    structuralParallel:
      'Batchelor’s Secular Buddhism, Flanagan’s naturalism, and *Mind & Life* dialogues continue the 19th–20th-century modernist trajectory documented by David McMahan.',
    keyContrast:
      'Suite 19 traces colonial and 20th-century origins (Dharmapāla, Suzuki, Vipassanā movement); Suite 23 examines 21st-century neuroscience, Batchelor vs. Bodhi, and Purser’s McMindfulness.',
    teachingBridge:
      'Show students the direct lineage from Dharmapāla’s "Buddhism is scientific" to today’s *Mind & Life* and Batchelor debates.',
  },
  {
    targetSuiteId: 'engaged-buddhism-ecophilosophy',
    targetSuiteTitle: 'Engaged Buddhism & Eco-Philosophy',
    bridgeConcept: 'Structural Dukkha & Eco-Interbeing',
    structuralParallel:
      'Purser’s critique of corporate McMindfulness, Hershock’s relational tech ethics, and Joanna Macy’s *Active Hope* for climate anxiety all insist that *dukkha* has structural, ecological, and algorithmic dimensions.',
    keyContrast:
      'Suite 21 centers on war, social justice, and classical eco-ethics; Suite 23 brings that engaged lens to AI, surveillance capitalism, and post-pandemic climate grief.',
    teachingBridge:
      'Connect Thich Nhat Hanh’s *interbeing* directly to Hershock’s critique of attention colonization.',
  },
  {
    targetSuiteId: 'councils-and-canonization',
    targetSuiteTitle: 'Early Saṅgha, Councils & Hermeneutics',
    bridgeConcept: 'Vinaya Sīmā & Saṅghakamma Integrity',
    structuralParallel:
      'Post-pandemic debates over Zoom *Uposatha* and online ordination directly reactivate classical *Mahāvagga* *sīmā* and *hatthapāsa* jurisprudence.',
    keyContrast:
      'Early councils debated geographical/sectarian transmission; 21st-century *Vinaya* scholars test whether digital presence can ever satisfy spatial *sīmā* law.',
    teachingBridge:
      'Use *Mahāvagga* II to show that 2,500-year-old procedural rules remain legally live in the Zoom era.',
  },
  {
    targetSuiteId: 'tathagatagarbha-synthesis',
    targetSuiteTitle: 'Tathāgatagarbha & Buddha-Nature Synthesis',
    bridgeConcept: 'Luminous Mind & Minimal Phenomenal Experience',
    structuralParallel:
      'Thomas Metzinger’s empirical-philosophical study of Minimal Phenomenal Experience (MPE, "pure awareness") enters dialogue with classical accounts of *prabhāsvara-citta* and non-dual awareness.',
    keyContrast:
      '*Tathāgatagarbha* treats luminous mind soteriologically as the seed of Buddhahood; Metzinger models MPE strictly as a naturalistic epistemic capacity-state.',
    teachingBridge:
      'Compare MPE’s "awareness without ego-model" with *prabhāsvara-citta* while marking Metzinger’s naturalism.',
  },
  {
    targetSuiteId: 'vajrayana-tantra',
    targetSuiteTitle: 'Vajrayāna, Tantric Philosophy & Mahāmudrā–Dzogchen',
    bridgeConcept: 'Non-Dual Compassion & Gamma Synchrony',
    structuralParallel:
      'Lutz et al.’s (2004) gamma-synchrony findings came specifically from Tibetan adepts practicing non-referential compassion (*dmigs med snying rje*), while REBUS debates touch tantric/altered-state hermeneutics.',
    keyContrast:
      'Vajrayāna embeds non-dual states in *samaya* vows, guru-lineage, and *bodhicitta*; secular neuroscience strips ritual vows to study attentional neurodynamics.',
    teachingBridge:
      'Highlight that the landmark 2004 gamma study relied on Tibetan Vajrayāna/Mahāmudrā/Dzogchen training.',
  },
];

export const addedDistractors: KeyDistractor[] = [
  {
    id: 'dist-thompson-anti-meditation',
    trapName: 'Thinking Evan Thompson Rejects Contemplative Science',
    subfield: 'neurophenomenology-contemplative-science',
    severity: 'Subtle',
    confusedPair: 'Critique of Buddhist Exceptionalism vs. Rejection of Contemplative Science',
    whySmartLearnersFallForIt:
      'His book title *Why I Am Not a Buddhist* sounds like a wholesale dismissal of meditation research.',
    exactDistinction:
      'Thompson co-authored *The Embodied Mind* and strongly supports contemplative science; he rejects only the *ideological claim* that Buddhism is uniquely a science of mind.',
    primarySourceDisproof: 'Thompson (2020), Introduction & Ch. 1.',
    quickDiagnosticTest: 'Does Thompson endorse neurophenomenology while critiquing "neuro-Buddhism" hype? Yes.',
    argueToExposeIt: 'Point out that *Waking, Dreaming, Being* (2014) sympathetically engages Buddhist and Hindu phenomenology.',
  },
  {
    id: 'dist-enactivism-solipsism',
    trapName: 'Confusing Enactivism with Subjective Idealism',
    subfield: 'neurophenomenology-contemplative-science',
    severity: 'Subtle',
    confusedPair: 'Organism–World Co-Specification vs. Solipsism',
    whySmartLearnersFallForIt:
      'Saying "organism and world co-emerge" can sound like "the mind invents external reality out of nothing."',
    exactDistinction:
      'Enactivism is grounded in biological sensorimotor coupling with an environment—neither naive objectivism nor subjective solipsism.',
    primarySourceDisproof: 'Varela, Thompson, & Rosch (1991), Ch. 8 ("Laying Down a Path in Walking").',
    quickDiagnosticTest: 'Does enactivism require a real biological body interacting with environmental constraints? Yes.',
    argueToExposeIt: 'Explain that a path only exists by walking, yet you still cannot walk through a brick wall.',
  },
  {
    id: 'dist-gamma-muscle-naivety',
    trapName: 'Treating Surface EEG Gamma as Automatically Pure Cortical Insight',
    subfield: 'neurophenomenology-contemplative-science',
    severity: 'Lethal',
    confusedPair: 'Controlled Cortical Gamma Synchrony vs. Unfiltered EMG Artifacts',
    whySmartLearnersFallForIt:
      'Gamma (25–42 Hz) overlaps with scalp/jaw muscle frequencies, and pop summaries omit artifact controls.',
    exactDistinction:
      'Rigorous studies (like Lutz et al. 2004) explicitly control for EMG muscle artifacts; uncritical consumer EEG headbands often mistake jaw clenching for "enlightenment gamma."',
    primarySourceDisproof: 'Lutz et al. (2004) Methods & SI on EMG controls.',
    quickDiagnosticTest: 'Did the study control for muscle and eye-movement artifacts? Essential for valid gamma claims.',
    argueToExposeIt: 'Warn against consumer "zen headbands" selling uncalibrated gamma feedback.',
  },
  {
    id: 'dist-opacity-psychosis',
    trapName: 'Confusing Metzinger’s Phenomenal Opacity with Depersonalization Disorder',
    subfield: 'predictive-processing-meditation',
    severity: 'Lethal',
    confusedPair: 'Lucid Contemplative Opacity vs. Clinical Dissociation',
    whySmartLearnersFallForIt:
      'Both involve feeling that thoughts or the self-image are "not really me."',
    exactDistinction:
      'Clinical depersonalization causes intense distress and impaired reality-testing with high anxiety; contemplative opacity (paired with *sati* and *upekkhā*) is lucid, grounded, and reduces *dukkha*.',
    primarySourceDisproof: 'Metzinger (2003); Britton et al. (2017) distinguishing distressing dissociation from grounded insight.',
    quickDiagnosticTest: 'Is the state accompanied by panic/alienation or by lucid equanimity and ethical clarity?',
    argueToExposeIt: 'Use Britton’s data to show why clinical screening matters when deconstructing self-models.',
  },
  {
    id: 'dist-predictive-no-sensory',
    trapName: 'Thinking Open Monitoring Turns Off Sensory Prediction Errors',
    subfield: 'predictive-processing-meditation',
    severity: 'Subtle',
    confusedPair: 'Attenuated Top-Down Self-Priors vs. Sensory Anesthesia',
    whySmartLearnersFallForIt:
      'Learners hear "predictive processing meditation" and assume all prediction stops.',
    exactDistinction:
      'Open monitoring *relaxes high-level conceptual priors*, which actually *increases* sensitivity to bottom-up sensory prediction errors (freshness of raw contact).',
    primarySourceDisproof: 'Laukkonen & Slagter (2021), Section on Open Monitoring.',
    quickDiagnosticTest: 'Does food taste *more* vivid or *less* vivid in mindful eating? More vivid—bottom-up data isn’t suppressed.',
    argueToExposeIt: 'Contrast high-level prior attenuation with sensory-gating anesthesia.',
  },
  {
    id: 'dist-mpe-nihilism',
    trapName: 'Confusing Minimal Phenomenal Experience (MPE) with Dreamless Unconsciousness',
    subfield: 'predictive-processing-meditation',
    severity: 'Classic',
    confusedPair: 'Pure Wakeful Awareness (MPE) vs. General Anesthesia',
    whySmartLearnersFallForIt:
      '"Minimal" and "objectless" sound like "nothing is happening."',
    exactDistinction:
      'MPE is lucid, wakeful awareness-of-awareness without narrative ego or sensory objects; anesthesia is loss of consciousness.',
    primarySourceDisproof: 'Metzinger (2024), *The Elephant and the Blind*, Ch. 2.',
    quickDiagnosticTest: 'Can the practitioner recall wakeful clarity immediately upon exiting the state? Yes for MPE.',
    argueToExposeIt: 'Compare to a brightly lit empty room vs. turning off the electricity.',
  },
  {
    id: 'dist-kalama-anti-tradition',
    trapName: 'Reading the Kālāma Sutta as Rejecting Rebirth',
    subfield: 'secular-vs-traditionalist-debates',
    severity: 'Lethal',
    confusedPair: 'Anti-Dogmatic Ethical Testing vs. Rejecting Rebirth',
    whySmartLearnersFallForIt:
      'The famous "do not go by tradition/scripture" passage is quoted out of context on social media.',
    exactDistinction:
      '*AN 3.65* urges testing *lobha, dosa, moha* directly, yet concludes with the four assurances (*assāsa*) explicitly affirming ethical benefit *if* there is a next world.',
    primarySourceDisproof: 'AN 3.65 (Kālāma Sutta), final section on *cattāro assāsā*.',
    quickDiagnosticTest: 'Read the last three paragraphs of *AN 3.65*—does the Buddha deny a next world? No.',
    argueToExposeIt: 'Always quote the closing *assāsa* passage alongside the opening epigram.',
  },
  {
    id: 'dist-avyakata-rebirth',
    trapName: 'Claiming Rebirth Is One of the Buddha’s Unanswered Questions (Avyākata)',
    subfield: 'secular-vs-traditionalist-debates',
    severity: 'Lethal',
    confusedPair: 'The 10/14 Avyākata Questions vs. Rebirth & Kamma',
    whySmartLearnersFallForIt:
      'Learners know the Buddha stayed silent on "metaphysical questions" (*MN 63*) and assume rebirth was one of them.',
    exactDistinction:
      'The *avyākata* concern whether the cosmos is eternal/finite, whether soul = body, and whether a *Tathāgata* exists after *parinibbāna*—NEVER whether ordinary beings undergo rebirth.',
    primarySourceDisproof: 'MN 63 (Cūḷamāluṅkya Sutta); MN 117 (Mahācattārīsaka Sutta).',
    quickDiagnosticTest: 'List the 10 *avyākata* in *MN 63*: rebirth is absent, while *MN 117* explicitly teaches rebirth as Right View.',
    argueToExposeIt: 'Check *MN 63* verbatim—this catches even advanced graduate students.',
  },
  {
    id: 'dist-mbsr-equals-mcmindfulness',
    trapName: 'Equating All Clinical MBSR with Corporate McMindfulness',
    subfield: 'secular-vs-traditionalist-debates',
    severity: 'Subtle',
    confusedPair: 'Hospital Pain/Stress Care (MBSR) vs. Neoliberal Corporate Pacification',
    whySmartLearnersFallForIt:
      'Both are secularized mindfulness adaptations outside monasteries.',
    exactDistinction:
      'Purser specifically targets corporate/military instrumentalization that blames workers for systemic harm, whereas hospital MBSR for chronic pain patients has genuine compassionate clinical intent (*karuṇā*).',
    primarySourceDisproof: 'Purser (2019), *McMindfulness*, distinguishing clinical care from corporate ideology.',
    quickDiagnosticTest: 'Is the program helping a cancer patient cope with pain, or helping a corporation suppress unionizing? Context matters.',
    argueToExposeIt: 'Preserve nuance between compassionate clinical adaptation and neoliberal co-optation.',
  },
  {
    id: 'dist-rl-reward-vedana',
    trapName: 'Equating Reinforcement Learning "Reward" Signals with Buddhist Vedanā',
    subfield: 'ai-philosophy-moral-status',
    severity: 'Lethal',
    confusedPair: 'Scalar Optimization Loss/Reward vs. Phenomenal *Vedanā*',
    whySmartLearnersFallForIt:
      'Both use words like "reward," "penalty," and "pain" in technical papers.',
    exactDistinction:
      'An RL scalar reward is a mathematical gradient-update variable; *vedanā* is felt qualitative valence (*sukha/dukkha*) experienced by a *sattva* through *phassa*.',
    primarySourceDisproof: 'SN 23.2; Hershock (2021).',
    quickDiagnosticTest: 'Does a thermostat feel cold when its sensor triggers the furnace? No—scalar feedback ≠ *vedanā*.',
    argueToExposeIt: 'Expose the equivocation on the word "reward" in AI vs. psychology.',
  },
  {
    id: 'dist-buddhism-carbon-chauvinist',
    trapName: 'Assuming Buddhism Denies AI Sentience Because It Is "Carbon-Chauvinist"',
    subfield: 'ai-philosophy-moral-status',
    severity: 'Subtle',
    confusedPair: 'Vedanā/Autopoiesis Criteria vs. Carbon-Only Essentialism',
    whySmartLearnersFallForIt:
      'Western debates often pit "carbon biology" against "silicon functionalism."',
    exactDistinction:
      'Buddhist cosmology already affirms non-flesh *sattvas* (*deva*, *arūpa* realms); Buddhism rejects current LLM sentience due to *lack of phassa and vedanā*, not because of silicon.',
    primarySourceDisproof: 'SN 23.2; Abhidharma *bhūmi* taxonomy.',
    quickDiagnosticTest: 'If a non-carbon system genuinely felt *dukkha*, would *ahiṃsā* apply? Yes.',
    argueToExposeIt: 'Frame Buddhism as *vedanā*-centric rather than carbon-centric.',
  },
  {
    id: 'dist-ai-non-karmic',
    trapName: 'Thinking Algorithms Are Ethically Neutral Because Code Has No Cetanā',
    subfield: 'ai-philosophy-moral-status',
    severity: 'Classic',
    confusedPair: 'Lack of AI Agency vs. Moral Neutrality of Deployment',
    whySmartLearnersFallForIt:
      '"Math isn’t prejudiced—it’s just statistics."',
    exactDistinction:
      'While Python code has no *cetanā*, human engineers, executives, and training-data histories *do*—and deployed models scale collective *saṅkhāra* bias.',
    primarySourceDisproof: 'Hershock (2021); AN 6.63 on *cetanā* responsibility.',
    quickDiagnosticTest: 'Who designed the objective function and profited from engagement? Human *cetanā* remains accountable.',
    argueToExposeIt: 'Trace the karmic chain upstream from the UI to the boardroom and dataset.',
  },
  {
    id: 'dist-tanha-just-pleasure',
    trapName: 'Confusing Digital Taṇhā with Simple Pleasure-Seeking',
    subfield: 'attention-economy-engineered-tanha',
    severity: 'Subtle',
    confusedPair: 'Compulsive *Taṇhā* (Including Outrage/Doomscrolling) vs. Enjoyment',
    whySmartLearnersFallForIt:
      'People think craving only chases pleasant things.',
    exactDistinction:
      'Doomscrolling and outrage feeds exploit *vibhava-taṇhā* and *dosa*—users keep scrolling even while feeling miserable (*dukkha-vedanā*).',
    primarySourceDisproof: 'SN 56.11; Hershock (2021).',
    quickDiagnosticTest: 'Why do people scroll for an hour while feeling anxious? Because *taṇhā* is restless thirst, not satisfaction.',
    argueToExposeIt: 'Point out that outrage (*dosa*) drives more clicks than calm joy.',
  },
  {
    id: 'dist-indriya-luddism',
    trapName: 'Equating Digital Indriya-saṃvara with Anti-Technology Luddism',
    subfield: 'attention-economy-engineered-tanha',
    severity: 'Classic',
    confusedPair: 'Sense-Door Restraint vs. Rejecting Modern Tools',
    whySmartLearnersFallForIt:
      'Turning off notifications sounds like "going off-grid."',
    exactDistinction:
      '*Indriya-saṃvara* (*MN 2*) is selective, wise curation of *phassa* so technology serves *cetanā* rather than hijacking *manasikāra*.',
    primarySourceDisproof: 'MN 2 (Sabbāsava Sutta) on *paṭisevana* (wise use) vs. *parivajjana* (avoidance).',
    quickDiagnosticTest: 'Does a monastic using a map app with notifications off practice *indriya-saṃvara*? Yes.',
    argueToExposeIt: 'Distinguish wise use (*paṭisevana*) from compulsive capture.',
  },
  {
    id: 'dist-rebus-equals-jhana',
    trapName: 'Equating Psychedelic Ego-Dissolution with Classical Jhāna',
    subfield: 'psychedelics-altered-states',
    severity: 'Subtle',
    confusedPair: 'High-Entropy 5-HT2A Chaos (REBUS) vs. One-Pointed *Samādhi* (*Jhāna*)',
    whySmartLearnersFallForIt:
      'Both are profound "altered states" involving reduced narrative selfing.',
    exactDistinction:
      'REBUS is characterized by *increased* neural entropy and perceptual flooding; *jhāna* is characterized by *vitakka/vicāra* settling into stable, reproducible, sober *ekaggatā* (unification).',
    primarySourceDisproof: 'Carhart-Harris & Friston (2019) on entropy; MN 111 on *jhāna* factors.',
    quickDiagnosticTest: 'Can you voluntarily enter and exit the state in 30 seconds at will without a substance? Only *jhāna*.',
    argueToExposeIt: 'Contrast high-entropy psychedelic turbulence with low-entropy *samādhi* stillness.',
  },
  {
    id: 'dist-precept-no-medicine',
    trapName: 'Claiming the Fifth Precept Bans All Psychoactive Medicine',
    subfield: 'psychedelics-altered-states',
    severity: 'Classic',
    confusedPair: 'Intoxicants Causing *Pamāda* vs. Prescribed *Bhesajja* (Medicine)',
    whySmartLearnersFallForIt:
      'Literal translations say "no intoxicants" without unpacking *pamādaṭṭhānā* and *Vinaya* medicine rules.',
    exactDistinction:
      'The *Vinaya* (*Mahāvagga* VI) explicitly permits fermented/potent substances when genuinely required as *bhesajja* (medicine) under medical need, whereas *pamāda* (heedless intoxication) is prohibited.',
    primarySourceDisproof: 'Vinaya Piṭaka, Mahāvagga VI (Bhesajjakkhandhaka).',
    quickDiagnosticTest: 'Does Buddhism ban surgical anesthesia? No—intention and *pamāda* context matter.',
    argueToExposeIt: 'Keep the distinction sharp between clinical therapy and recreational "spiritual shortcuts."',
  },
  {
    id: 'dist-lay-uposatha-invalid',
    trapName: 'Assuming Lay Online Uposatha Observance Violates Vinaya Sīmā',
    subfield: 'digital-sangha-global-dharma',
    severity: 'Subtle',
    confusedPair: 'Lay *Aṭṭhaṅga-sīla* Observance vs. Monastic *Saṅghakamma*',
    whySmartLearnersFallForIt:
      'Both are called "*Uposatha*."',
    exactDistinction:
      'Monastic *Pātimokkha* *saṅghakamma* requires a physical *sīmā*; laypeople observing the eight *Uposatha* precepts and chanting together on Zoom break zero *Vinaya* rules.',
    primarySourceDisproof: 'AN 8.41 (Uposatha Sutta) vs. Vinaya Mahāvagga II.',
    quickDiagnosticTest: 'Is it a formal monastic legal act (*kamma-vācā*) or lay devotional practice? Only the former needs a *sīmā*.',
    argueToExposeIt: 'Clarify the two meanings of *Uposatha*—lay precept day vs. monastic *Pātimokkha* act.',
  },
  {
    id: 'dist-online-speech-no-karma',
    trapName: 'Treating Anonymous Online Posting as Karmically Weightless',
    subfield: 'digital-sangha-global-dharma',
    severity: 'Classic',
    confusedPair: 'Physical Anonymity vs. *Cetanā* / *Vacī-kamma*',
    whySmartLearnersFallForIt:
      'Screen distance numbs immediate social feedback.',
    exactDistinction:
      '*Kamma* is *cetanā* (*AN 6.63*); anonymous trolling or sharing divisive falsehoods still conditions the poster’s *citta* and harms real *sattvas*.',
    primarySourceDisproof: 'AN 6.63 (Nibbedhika Sutta); MN 58.',
    quickDiagnosticTest: 'Does an anonymous cruel post require *dosa* and *cetanā* to type? Yes.',
    argueToExposeIt: 'Apply *MN 58*’s Right Speech filter to anonymous digital spaces.',
  },
  {
    id: 'dist-ecodharma-bypassing',
    trapName: 'Using "All Things Are Empty/Impermanent" to Dismiss Climate Action',
    subfield: 'digital-sangha-global-dharma',
    severity: 'Subtle',
    confusedPair: 'Ultimate *Śūnyatā*/*Anicca* vs. Conventional Ethical Responsibility',
    whySmartLearnersFallForIt:
      'Sounds philosophically detached and "equanimous."',
    exactDistinction:
      'In *Madhyamaka* and Engaged Buddhism, *śūnyatā* means *pratītyasamutpāda* (interdependence), which *intensifies* compassionate responsibility rather than excusing apathy ("spiritual bypassing").',
    primarySourceDisproof: 'MMK 24.18; Joanna Macy (2012).',
    quickDiagnosticTest: 'Does *anicca* mean we shouldn’t pull a child out of a burning house? Of course not.',
    argueToExposeIt: 'Expose spiritual bypassing as a misreading of *śūnyatā* and *upekkhā*.',
  },
];
