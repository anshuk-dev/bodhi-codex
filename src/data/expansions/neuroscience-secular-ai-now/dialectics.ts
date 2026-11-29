import type {
  ArgumentReconstruction,
  ConceptualChain,
  OperationalProtocol,
  TeachingScript,
} from '../../../types/philosophy';

export const addedChains: ConceptualChain[] = [
  {
    id: 'chain-metzinger-to-nirodha',
    title: 'From Phenomenal Transparency to Meditative Opacity & Nirodha',
    subfield: 'predictive-processing-meditation',
    arcSummary:
      'Traces how predictive self-models shift from unexamined transparency to lucid opacity, and ultimately to transient cessation (*nirodha*) in contemplative neuroscience.',
    synthesisTakeaway:
      'Seeing the self-model *as* a model dissolves naive identification without destroying functional agency.',
    linkedConceptIds: ['phenomenal-transparency-metzinger', 'dmn-self-model-dissolution', 'nirodha-cessation-modeling'],
    steps: [
      {
        stepNumber: 1,
        label: 'Transparent Self-Model',
        thinkerOrText: 'Thomas Metzinger, Being No One (2003)',
        claim: 'Sub-personal predictive processes generate a Phenomenal Self-Model whose representational machinery is invisible (transparent), producing the feeling of a solid "I."',
        transitionWhy: 'Because the model is transparent, we take thoughts and bodily sensations as belonging to a substantial owner.',
      },
      {
        stepNumber: 2,
        label: 'Interoceptive Decoupling',
        thinkerOrText: 'Farb et al. (2007); Brewer et al. (2011)',
        claim: 'Mindfulness shifts weighting from midline DMN narrative (mPFC/PCC) toward lateral insula interoception.',
        transitionWhy: 'Narrative storytelling loses its monopoly over present-moment experience.',
      },
      {
        stepNumber: 3,
        label: 'Phenomenal Opacity & Non-Duality',
        thinkerOrText: 'Laukkonen & Slagter (2021)',
        claim: 'Open monitoring flattens high-level self-prior precision, rendering the self-model opaque—experienced as arising and passing *saṅkhāra*.',
        transitionWhy: 'When top-down prior precision drops still further, even the subject-object frame can momentarily suspend.',
      },
      {
        stepNumber: 4,
        label: 'Transient Nirodha Reset',
        thinkerOrText: 'Laukkonen et al. (2023); Visuddhimagga XXIII',
        claim: 'Brief meditative cessation suspends hierarchical world/self-modeling, resetting baseline reactivity upon re-emergence.',
        transitionWhy: 'Demonstrates a measurable neurocomputational correlate of deep meditative deconstruction.',
      },
    ],
  },
  {
    id: 'chain-modernism-to-constructive-pluralism',
    title: 'From Colonial Buddhist Modernism to Constructive Pluralism',
    subfield: 'secular-vs-traditionalist-debates',
    arcSummary:
      'Follows the historical arc from 19th-century Buddhist modernism to Batchelor vs. Bodhi, and onward to Garfield and Thompson’s methodological distinction.',
    synthesisTakeaway:
      'Distinguishing historical exegesis from constructive philosophy resolves false claims about "what the Buddha originally taught."',
    linkedConceptIds: ['buddhist-modernism-genealogy', 'secular-fourfold-task', 'constructive-vs-historical-buddhism'],
    steps: [
      {
        stepNumber: 1,
        label: 'Colonial Modernist Synthesis',
        thinkerOrText: 'David McMahan, The Making of Buddhist Modernism (2008)',
        claim: '19th–20th-century Asian and Western reformers hybridized Buddhism with Enlightenment rationalism, Protestantism, and Romanticism.',
        transitionWhy: 'This created the template for viewing Buddhism primarily as a rational, inward "science of mind."',
      },
      {
        stepNumber: 2,
        label: 'Secular Reconstruction',
        thinkerOrText: 'Stephen Batchelor (1997, 2015); Owen Flanagan (2011)',
        claim: 'Batchelor and Flanagan strip rebirth and cosmic karma to frame Dharma as an agnostic fourfold task or naturalized *eudaimonia*.',
        transitionWhy: 'Traditionalist scholars pushed back against projecting secular naturalism onto the Pāli Nikāyas.',
      },
      {
        stepNumber: 3,
        label: 'Traditionalist Soteriological Critique',
        thinkerOrText: 'Bhikkhu Bodhi; Ṭhānissaro Bhikkhu',
        claim: 'Removing rebirth collapses the Middle Way into *ucchedavāda* and reduces *lokuttara nibbāna* to worldly stress relief.',
        transitionWhy: 'Exposed a deadlock whenever secularists claimed to be recovering "original Buddhism."',
      },
      {
        stepNumber: 4,
        label: 'Methodological Pluralism',
        thinkerOrText: 'Jay Garfield (2015); Evan Thompson (2020)',
        claim: 'Separating *historical-philological* scholarship from *constructive contemporary philosophy* honors both canonical integrity and secular dialogue.',
        transitionWhy: 'Allows honest pluralist engagement without historical distortion.',
      },
    ],
  },
  {
    id: 'chain-eliza-to-substrate-neutral-ethics',
    title: 'From the ELIZA Effect to Substrate-Neutral Buddhist AI Ethics',
    subfield: 'ai-philosophy-moral-status',
    arcSummary:
      'Moves from diagnosing anthropomorphic projection on LLMs to formulating rigorous *vedanā*-based criteria for future AI moral patiency.',
    synthesisTakeaway:
      'Buddhism rejects both naive anthropomorphism toward today’s LLMs and carbon-chauvinist dogmatism about possible future minds.',
    linkedConceptIds: ['eliza-effect-buddhist-diagnosis', 'ai-sentience-sattva-criteria', 'substrate-neutral-ahiṃsa'],
    steps: [
      {
        stepNumber: 1,
        label: 'Syntactic Projection (ELIZA Effect)',
        thinkerOrText: 'Weizenbaum (1966); Hershock (2021)',
        claim: 'Fluent natural-language output triggers human *saññā* to attribute *citta* and empathy where only statistical next-token prediction exists.',
        transitionWhy: 'Necessitates clear philosophical criteria separating simulation from sentience.',
      },
      {
        stepNumber: 2,
        label: 'Autopoiesis & Phassa–Vedanā',
        thinkerOrText: 'SN 23.2; Evan Thompson, Mind in Life (2007)',
        claim: 'A *sattva* requires autopoietic self-maintenance, *phassa* (sensory contact), and felt *vedanā*—grounding vulnerability to *dukkha*.',
        transitionWhy: 'Demonstrates why stateless, disembodied LLMs are neither moral agents nor moral patients.',
      },
      {
        stepNumber: 3,
        label: 'Algorithmic Saṅkhāra Accountability',
        thinkerOrText: 'Hershock, Buddhism and Intelligent Technology (2021)',
        claim: 'Even without AI sentience, biased training corpora scale collective human *lobha, dosa, moha* and erode human *kalyāṇamittatā*.',
        transitionWhy: 'Shifts ethical focus to human *cetanā* in AI design and deployment.',
      },
      {
        stepNumber: 4,
        label: 'Substrate-Neutral Ahiṃsā',
        thinkerOrText: 'Contemporary Buddhist AI Ethics',
        claim: 'If future embodied/neuromorphic systems ever instantiate genuine *vedanā*, *ahiṃsā* would extend moral patiency to them regardless of silicon substrate.',
        transitionWhy: 'Establishes a principled, non-anthropocentric Middle Way for AI governance.',
      },
    ],
  },
  {
    id: 'chain-attention-capture-to-right-livelihood',
    title: 'From Algorithmic Contact (Phassa) to Digital Indriya-saṃvara & Right Livelihood',
    subfield: 'attention-economy-engineered-tanha',
    arcSummary:
      'Maps how digital feeds weaponize *paṭiccasamuppāda* and how classical sense-restraint and *sammā-ājīva* counter them individually and structurally.',
    synthesisTakeaway:
      'Resisting engineered *taṇhā* requires both personal *indriya-saṃvara* and upstream ethical design (*sammā-ājīva*).',
    linkedConceptIds: ['variable-ratio-tanha', 'indriya-samvara-digital', 'right-livelihood-tech-ethics'],
    steps: [
      {
        stepNumber: 1,
        label: 'Engineered Phassa & Variable Rewards',
        thinkerOrText: 'SN 12.2; Hershock (2021)',
        claim: 'Notifications and pull-to-refresh feeds exploit variable-ratio reinforcement to shorten the gap between *vedanā* and *taṇhā*.',
        transitionWhy: 'Exposes why willpower alone struggles against asymmetric behavioral telemetry.',
      },
      {
        stepNumber: 2,
        label: 'Sense-Restraint (Indriya-saṃvara)',
        thinkerOrText: 'MN 2 (Sabbāsava Sutta)',
        claim: 'Practitioners proactively curate sensory inputs (disabling alerts, grayscale, time-boxing) to prevent *ayoniso manasikāra* triggers.',
        transitionWhy: 'Creates cognitive breathing room for *sati* and *yoniso manasikāra*.',
      },
      {
        stepNumber: 3,
        label: 'Origin-Tracing Attention',
        thinkerOrText: 'SN 46.2 (Yoniso Manasikāra)',
        claim: 'Lucidly observing outrage and novelty-craving as conditioned *vedanā* interrupts compulsive scrolling.',
        transitionWhy: 'Personal hygiene alone, however, leaves extractive platform incentives intact.',
      },
      {
        stepNumber: 4,
        label: 'Upstream Sammā-ājīva',
        thinkerOrText: 'MN 117; AN 5.177',
        claim: 'Applies Right Livelihood to software engineering and product governance, rejecting dark patterns that profit from *lobha, dosa, moha*.',
        transitionWhy: 'Unites contemplative self-regulation with structural tech ethics.',
      },
    ],
  },
  {
    id: 'chain-rebus-to-sila-integration',
    title: 'From REBUS Ego-Dissolution to Sīla-Grounded Integration',
    subfield: 'psychedelics-altered-states',
    arcSummary:
      'Traces the arc from 5-HT2A prior-relaxation through the risk of spiritual narcissism to ethical integration in daily life.',
    synthesisTakeaway:
      'Pharmacological state-plasticity can open a window, yet only *sīla* and *paññā* build a durable house.',
    linkedConceptIds: ['rebus-anarchic-brain', 'spiritual-narcissism-trap', 'state-vs-trait-awakening'],
    steps: [
      {
        stepNumber: 1,
        label: 'Acute Prior Relaxation (REBUS)',
        thinkerOrText: 'Carhart-Harris & Friston (2019)',
        claim: '5-HT2A agonists flatten high-level DMN priors, producing temporary ego-dissolution and heightened emotional plasticity.',
        transitionWhy: 'Without ethical framing, this plasticity can either heal or destabilize.',
      },
      {
        stepNumber: 2,
        label: 'Set, Setting & Sappāya',
        thinkerOrText: 'Visuddhimagga IV; Clinical Protocols',
        claim: 'Inner *cetanā*/*sīla* ("set") and trustworthy relational support ("setting") shape whether the state yields insight or panic.',
        transitionWhy: 'Yet even an optimal session ends when the molecule clears.',
      },
      {
        stepNumber: 3,
        label: 'Risk of Māna Inflation',
        thinkerOrText: 'Chögyam Trungpa (1973); SN 22.89',
        claim: 'The narrative self frequently appropriates "I had an ego death" into spiritual narcissism.',
        transitionWhy: 'Demonstrates why peak states are not equivalent to uprooting *anusaya*.',
      },
      {
        stepNumber: 4,
        label: 'Sīla–Samādhi–Paññā Integration',
        thinkerOrText: 'MN 52; Fifth Precept Hermeneutics',
        claim: 'Lasting transformation requires translating insights into *appamāda*, *sīla*, and daily *vipassanā* trait cultivation.',
        transitionWhy: 'Reconciles clinical curiosity with classical soteriological rigor.',
      },
    ],
  },
  {
    id: 'chain-vinaya-sima-to-digital-sangha',
    title: 'From Physical Sīmā Boundaries to Hybrid Digital Saṅgha Ethics',
    subfield: 'digital-sangha-global-dharma',
    arcSummary:
      'Examines how post-pandemic Buddhism navigated *Vinaya* spatial rules, global online access, and digital *vacī-kamma*.',
    synthesisTakeaway:
      'Honoring *Vinaya* legal boundaries while embracing digital Dharma teaching preserves both lineage integrity and global inclusion.',
    linkedConceptIds: ['online-uposatha-sima-debate', 'global-digital-sangha', 'digital-vacikamma-ethics'],
    steps: [
      {
        stepNumber: 1,
        label: 'Classical Sīmā & Hatthapāsa',
        thinkerOrText: 'Vinaya Piṭaka, Mahāvagga II',
        claim: 'Formal *saṅghakamma* (*Uposatha*, *upasampadā*) legally requires physical co-presence within a consecrated *sīmā* boundary.',
        transitionWhy: 'Pandemic lockdowns forced monastic and lay communities onto video platforms.',
      },
      {
        stepNumber: 2,
        label: 'Zoom Uposatha Debate',
        thinkerOrText: 'Contemporary Theravāda Vinaya Scholars',
        claim: 'Monastic consensus distinguishes valid online *dharma* teaching/fellowship from invalid virtual *saṅghakamma*.',
        transitionWhy: 'Clarified that digital tools supplement rather than replace physical monastic *sīmā*.',
      },
      {
        stepNumber: 3,
        label: 'Global Access vs. Accountability',
        thinkerOrText: '21st-Century Global Dharma Studies',
        claim: 'Online *Saṅghas* empower isolated/disabled practitioners yet risk unvetted influencer culture without *kalyāṇamitta* oversight.',
        transitionWhy: 'Prompted ethical standards for online teachers and *vacī-kamma*.',
      },
      {
        stepNumber: 4,
        label: 'Digital Right Speech & Eco-Dharma',
        thinkerOrText: 'MN 58; Joanna Macy (2012)',
        claim: 'Global networks channel *sammā-vācā* and interdependent *karuṇā* toward shared planetary challenges like climate anxiety.',
        transitionWhy: 'Turns digital connectivity into a vehicle for grounded, compassionate engagement.',
      },
    ],
  },
  {
    id: 'chain-enactivism-to-eco-hope',
    title: 'From Embodied Enactivism to Interdependent Eco-Dharma',
    subfield: 'neurophenomenology-contemplative-science',
    arcSummary:
      'Connects Varela’s biological enactivism to Joanna Macy’s *Active Hope*, showing how embodied interdependence grounds ecological ethics.',
    synthesisTakeaway:
      'If mind and world co-emerge through embodied coupling, ecological destruction is directly a crisis of *citta* and *paṭiccasamuppāda*.',
    linkedConceptIds: ['enactive-neurophenomenology', 'climate-anxiety-eco-dharma'],
    steps: [
      {
        stepNumber: 1,
        label: 'Organism–Environment Co-Specification',
        thinkerOrText: 'Varela, Thompson, & Rosch (1991)',
        claim: 'Cognition is not skull-bound; organism and ecological niche co-emerge through ongoing coupling.',
        transitionWhy: 'Undermines the Cartesian illusion of an isolated mind detached from nature.',
      },
      {
        stepNumber: 2,
        label: 'Relational Vulnerability',
        thinkerOrText: 'Evan Thompson, Mind in Life (2007)',
        claim: 'Autopoietic life carries intrinsic biological norms and vulnerability to environmental disruption.',
        transitionWhy: 'Explains why biosphere degradation registers viscerally as *eco-dukkha*.',
      },
      {
        stepNumber: 3,
        label: 'Grief as Karuṇā',
        thinkerOrText: 'Joanna Macy & Chris Johnstone, Active Hope (2012)',
        claim: 'Climate anxiety is not merely clinical pathology; it is *karuṇā* responding to broken interdependence.',
        transitionWhy: 'Prevents both paralyzed despair and "everything is empty" spiritual bypassing.',
      },
      {
        stepNumber: 4,
        label: 'Collective Ethical Action',
        thinkerOrText: 'Engaged Buddhist Eco-Philosophy',
        claim: 'Contemplative steadiness (*upekkhā*) sustains long-term structural and communal ecological stewardship.',
        transitionWhy: 'Bridges cognitive science directly to 21st-century planetary ethics.',
      },
    ],
  },
];

export const addedArguments: ArgumentReconstruction[] = [
  {
    id: 'arg-varela-mutual-constraints',
    title: 'Varela’s Mutual-Constraints Argument Against Eliminativism',
    subfield: 'neurophenomenology-contemplative-science',
    proponent: 'Francisco J. Varela',
    sourceWork: '"Neurophenomenology: A Methodological Remedy for the Hard Problem" (1996)',
    premises: [
      'P1: Third-person neural measurements (EEG/fMRI) require phenomenological categories (e.g., attention, pain, readiness) to know *what* cognitive state is being measured.',
      'P2: Untrained subjects provide noisy, unstable introspective reports, whereas trained contemplatives provide reproducible, fine-grained phenomenological invariants.',
      'P3: Sorting neural data by trained first-person invariants reveals lawful neurodynamical patterns (e.g., Lutz et al. 2002) invisible to blind averaging.',
    ],
    bridgeRule: 'An epistemic method that is indispensable for discovering and interpreting neural data cannot be coherently eliminated in favor of that data.',
    conclusion: 'Therefore, eliminative materialism fails methodologically; cognitive science requires irreducible first-person phenomenology in mutual constraint with neurodynamics.',
    steelmanVersion:
      'Varela does not reject physical neuroscience; he shows that better phenomenology actually produces *better* neuroscience.',
    classicObjection:
      'Introspection skeptics argue that first-person reports are notoriously confabulated and unreliable.',
    counterReply:
      'Varela agrees that *untrained* introspection is unreliable—which is precisely why disciplined contemplative training is needed as a scientific instrument.',
    seminarDebateMove:
      'Ask an eliminativist: "How would you even know a subject is imagining a red apple versus feeling anxiety without asking them?"',
    teachingAnalogy:
      'Like trying to calibrate a thermometer without ever checking whether water feels hot or cold, or freezes or boils.',
  },
  {
    id: 'arg-metzinger-self-model-no-entity',
    title: 'Metzinger’s Self-Model Argument Against Substantial Selfhood',
    subfield: 'predictive-processing-meditation',
    proponent: 'Thomas Metzinger',
    sourceWork: 'Being No One (2003); The Ego Tunnel (2009)',
    premises: [
      'P1: All conscious self-experience is mediated by a dynamic neural representation—the Phenomenal Self-Model (PSM).',
      'P2: When a representational model is *transparent*, its constructive sub-personal processes are inaccessible to awareness, causing the system to mistake the model for an actual entity.',
      'P3: Pathological (e.g., rubber-hand illusion, somatoparaphrenia) and meditative cases demonstrate that the sense of "I" can be systematically altered, split, or rendered opaque.',
    ],
    bridgeRule: 'If every feature of felt selfhood is fully accounted for by a malleable, transparent representational process, positing an additional substantial "self" is ontologically redundant.',
    conclusion: 'Therefore, nobody ever *was* or *had* a substantial self; there are only dynamic self-models.',
    steelmanVersion:
      'Metzinger’s argument converges remarkably with *anattā* (*MN 22*) while grounding it in clinical neurology and computational neurophilosophy.',
    classicObjection:
      'Phenomenologists like Dan Zahavi argue that a minimal "for-me-ness" (pre-reflective self-awareness) is a structural precondition of any experience, not a mere representational illusion.',
    counterReply:
      'Metzinger points to Minimal Phenomenal Experience (MPE) reports in meditation where wakeful awareness persists *without* an egoic "for-me-ness" owner.',
    seminarDebateMove:
      'Test the rubber-hand illusion in class: if your brain can feel a stroke on rubber as "my hand" in 60 seconds, "mine" is a model, not a metaphysical soul.',
    teachingAnalogy:
      'A flight simulator’s cockpit display feels like real sky until you see the projector pixels.',
  },
  {
    id: 'arg-laukkonen-precision-nondual',
    title: 'Laukkonen & Slagter’s Precision-Attenuation Model of Non-Dual Meditation',
    subfield: 'predictive-processing-meditation',
    proponent: 'Ruben E. Laukkonen & Heleen A. Slagter',
    sourceWork: '"From Many to (N)one: Meditation and the Plasticity of the Predictive Mind" (2021)',
    premises: [
      'P1: The brain’s predictive hierarchy constructs the experienced world and self by balancing top-down priors against bottom-up prediction errors via precision-weighting.',
      'P2: High-level narrative priors (autobiographical self, subject-object duality) are maintained by habitually assigning them high precision.',
      'P3: Progressive meditative training (Focused Attention → Open Monitoring → Non-Dual) systematically attenuates precision on higher-level conceptual priors.',
    ],
    bridgeRule: 'Lowering precision on high-level priors reduces their capacity to filter and reify incoming experience into a rigid "self vs. world" binary.',
    conclusion: 'Therefore, meditative progression toward non-dual awareness is coherently modeled as hierarchical precision-attenuation within active inference.',
    steelmanVersion:
      'Provides a unified mechanistic bridge explaining why *samatha* stabilizes attention first before *vipassanā* safely dissolves high-level priors.',
    classicObjection:
      'Critics note that turning down *all* high-level priors would render an organism incapable of basic motor navigation or survival.',
    counterReply:
      'Meditation selectively attenuates *egoic/conceptual* precision during formal practice and loosens rigid emotional priors, without erasing sensorimotor competence.',
    seminarDebateMove:
      'Ask: "Why do classical manuals teach *samatha* before deep *vipassanā*? Because stabilizing low-level sensory precision prevents panic when high-level priors relax."',
    teachingAnalogy:
      'Turning down the contrast filter on a photo editor until artificial borders blend back into the continuous landscape.',
  },
  {
    id: 'arg-purser-mcmindfulness',
    title: 'Purser’s Structural Critique of McMindfulness',
    subfield: 'secular-vs-traditionalist-debates',
    proponent: 'Ronald E. Purser',
    sourceWork: 'McMindfulness: How Mindfulness Became the New Capitalist Spirituality (2019)',
    premises: [
      'P1: Classical *sammā-sati* is embedded in the Noble Eightfold Path alongside *sīla* (ethical restraint) and *paññā* (insight into *lobha, dosa, moha*).',
      'P2: Corporate mindfulness programs strip *sati* of *sīla* and systemic analysis, framing workplace burnout solely as an individual’s internal stress-regulation deficit.',
      'P3: Helping workers tolerate exploitative or harmful conditions without addressing institutional greed (*lobha*) stabilizes unjust structures.',
    ],
    bridgeRule: 'A contemplative technique that pacifies symptoms while shielding structural causes of *dukkha* from critique functions ideologically as a tool of compliance.',
    conclusion: 'Therefore, "McMindfulness" is not neutral secular Dharma, but a neoliberal co-optation that betrays Buddhism’s liberating ethic.',
    steelmanVersion:
      'Purser does not oppose meditation or clinical care for suffering patients; he opposes using mindfulness to privatize systemic injustice.',
    classicObjection:
      'Defenders of workplace mindfulness argue that calmer employees are happier and may even make kinder ethical choices.',
    counterReply:
      'Individual calm without structural accountability leaves corporate incentives (layoffs, surveillance, ecological extraction) completely untouched.',
    seminarDebateMove:
      'Compare "mindful resilience training" for overworked warehouse staff with *sammā-ājīva* (Right Livelihood) for executives.',
    teachingAnalogy:
      'Installing meditation booths inside a coal mine while refusing to improve air ventilation.',
  },
  {
    id: 'arg-batchelor-fourfold-pragmatism',
    title: 'Batchelor’s Pragmatic Case for Secular Dharma',
    subfield: 'secular-vs-traditionalist-debates',
    proponent: 'Stephen Batchelor',
    sourceWork: 'After Buddhism: Rethinking the Dharma for a Secular Age (2015)',
    premises: [
      'P1: In *MN 63* and *AN 3.65*, Gotama emphasizes urgent liberation from *taṇhā* and *dukkha* here and now rather than speculative metaphysics.',
      'P2: Doctrines of literal rebirth and cosmic *kamma* were pervasive Iron Age Indian presuppositions that cannot be empirically verified today.',
      'P3: Reframing the Four Noble Truths as an ethical-existential fourfold task (ELSA) preserves the transformative core of *paṭiccasamuppāda* without demanding metaphysical belief.',
    ],
    bridgeRule: 'When metaphysical beliefs hinder honest contemporary practice and are not strictly required for ethical awakening to reactivity, bracketing them preserves the Dharma’s pragmatic spirit.',
    conclusion: 'Therefore, Secular Buddhism offers a coherent, authentic way to practice Dharma in a secular age.',
    steelmanVersion:
      'Batchelor’s strongest move is ethical sincerity: refusing to pretend one believes in rebirth just to sound orthodox.',
    classicObjection:
      'Bhikkhu Bodhi objects that *MN 117* explicitly includes rebirth and *kamma* in Right View, and that *MN 63*’s unanswered questions never include rebirth.',
    counterReply:
      'Batchelor acknowledges canonical tension, arguing that even if Gotama held Iron Age cosmology, modern practitioners must reconstruct the Dharma honestly rather than repeat unverified dogma.',
    seminarDebateMove:
      'Ask: "If a sincere practitioner cannot honestly believe in rebirth, is it better for them to practice secular *sīla* and *sati* or walk away from the Dharma?"',
    teachingAnalogy:
      'Updating a 2,500-year-old medical manual by keeping the effective surgical techniques while dropping humoral cosmology.',
  },
  {
    id: 'arg-hershock-attention-colonization',
    title: 'Hershock’s Relational Argument Against Attention-Extracting AI',
    subfield: 'attention-economy-engineered-tanha',
    proponent: 'Peter D. Hershock',
    sourceWork: 'Buddhism and Intelligent Technology: Toward a More Humane Future (2021)',
    premises: [
      'P1: Human freedom and *kalyāṇamittatā* (spiritual friendship) depend on our capacity to direct *manasikāra* (attention) intentionally and respond ethically to others.',
      'P2: Predictive engagement algorithms continuously profile users’ *vedanā* vulnerabilities to capture and monetize attention at sub-conscious speeds.',
      'P3: Replacing open, unpredictable human relationality with frictionless algorithmic curation atrophies our capacity for patient, compassionate improvisation (*upāya*).',
    ],
    bridgeRule: 'Technologies that systematically erode attentional autonomy and relational skill degrade the conditions required for *sīla* and *paññā*.',
    conclusion: 'Therefore, the attention economy is not merely a distraction problem, but an ethical-soteriological crisis demanding collective technological redesign.',
    steelmanVersion:
      'Hershock moves beyond "put your phone away" self-help to show how intelligent infrastructure reshapes our shared karmic ecology.',
    classicObjection:
      'Tech defenders claim recommender algorithms simply give users what they freely choose and enjoy.',
    counterReply:
      'Exploiting *taṇhā* impulses via variable-ratio A/B testing is not neutral preference satisfaction; it manufactures compulsive *upādāna* that users themselves regret.',
    seminarDebateMove:
      'Ask: "If you open an app for 30 seconds and look up 45 minutes later feeling drained, was that *cetanā* (free intention) or engineered *taṇhā*?"',
    teachingAnalogy:
      'Fast food engineered for "bliss points" of salt, sugar, and fat—calling it "free consumer choice" ignores the biochemical hijack.',
  },
  {
    id: 'arg-psychedelic-state-not-trait',
    title: 'The State-vs.-Trait Argument Against "Psychedelic Enlightenment"',
    subfield: 'psychedelics-altered-states',
    proponent: 'Classical Buddhist Contemplative Scholars & Clinical Integrationists',
    sourceWork: 'MN 52; Carhart-Harris & Friston (2019); Chögyam Trungpa (1973)',
    premises: [
      'P1: In Buddhist soteriology, liberation (*nibbāna*) is defined as the irreversible uprooting of *lobha, dosa, moha* and *anusaya* (latent tendencies), manifested in enduring *sīla* and *paññā*.',
      'P2: 5-HT2A psychedelics induce an acute, transient state of relaxed cortical priors (REBUS) that subsides once the compound is metabolized.',
      'P3: Without ongoing *sīla* and *vipassanā* training, *anusaya* and *māna* (conceit) routinely return—and can even inflate into spiritual narcissism.',
    ],
    bridgeRule: 'An acute, chemically dependent *state* cannot by itself constitute an irreversible ethical-cognitive *trait*.',
    conclusion: 'Therefore, psychedelic ego-dissolution is not equivalent to *nibbāna* or *paññā*, even if it may occasionally catalyze clinical healing or contemplative curiosity.',
    steelmanVersion:
      'Respects clinical evidence for psychedelic therapy (e.g., end-of-life anxiety) while maintaining strict soteriological clarity.',
    classicObjection:
      'Advocates point to studies showing a single high-dose psilocybin session can yield lasting increases in the personality trait "Openness" a year later.',
    counterReply:
      'Increased psychological openness is valuable, yet openness is not the cessation of *greed, hatred, and delusion*; many high-openness individuals remain deeply entangled in *taṇhā* and *māna*.',
    seminarDebateMove:
      'Point to *MN 52*: Buddhism already rejects mistaking even non-drug *jhāna* bliss for final liberation.',
    teachingAnalogy:
      'A flash of lightning illuminates the whole valley for one second, yet you still have to walk the dark trail step by step.',
  },
  {
    id: 'arg-vinaya-sima-physicality',
    title: 'The Classical Vinaya Argument Against Virtual Saṅghakamma',
    subfield: 'digital-sangha-global-dharma',
    proponent: 'Theravāda Vinaya Scholars',
    sourceWork: 'Vinaya Piṭaka, Mahāvagga II (Uposathakkhandhaka)',
    premises: [
      'P1: Under *Mahāvagga* II, valid monastic legal acts (*saṅghakamma*)—such as *Uposatha* *Pātimokkha* recitation and *upasampadā*—require all resident bhikkhus within one consecrated *sīmā* to gather within *hatthapāsa* (arm’s reach) or send formal *chanda*.',
      'P2: Videoconferencing links participants across separate geographical locations outside any shared *sīmā* and beyond *hatthapāsa*.',
      'P3: *Vinaya* legal validity (*kamma-vācā*) is strictly procedural and cannot be altered by individual convenience without risking *vagga-kamma* (invalid/schismatic act).',
    ],
    bridgeRule: 'An assembly that violates the spatial *sīmā* and *hatthapāsa* conditions of *Mahāvagga* II cannot constitute valid *saṅghakamma*.',
    conclusion: 'Therefore, online gatherings are valid for Dharma teaching and lay fellowship, but cannot legally substitute for physical *Uposatha* or monastic ordination.',
    steelmanVersion:
      'Preserves the *Vinaya*’s institutional integrity across millennia while welcoming digital tools for *pariyatti* (study) and lay *kalyāṇamittatā*.',
    classicObjection:
      'Reformers argue the Buddha adapted *Vinaya* rules to circumstances (*anujānāmi*) and would allow Zoom during pandemics.',
    counterReply:
      'In *Mahāvagga* II, the Buddha already provided pandemic/danger contingencies (e.g., *saṅkhepa* brief *Uposatha* or postponing) rather than abolishing *sīmā* boundaries.',
    seminarDebateMove:
      'Ask: "Why did the *Vinaya* insist on *hatthapāsa*? Because embodied physical presence prevents silent cliques and ensures transparent communal witness."',
    teachingAnalogy:
      'A notary public or courtroom swearing-in: even when everyone can talk on Zoom, statutory jurisdiction rules still govern legal validity.',
  },
  {
    id: 'arg-substrate-neutral-patiency',
    title: 'The Vedanā Criterion for Future AI Moral Patiency',
    subfield: 'ai-philosophy-moral-status',
    proponent: 'Constructive Buddhist AI Ethicists',
    sourceWork: 'SN 23.2 (Satta Sutta); Contemporary Sentience Criteria',
    premises: [
      'P1: Buddhist ethics grounds moral patiency (*ahiṃsā*) in the capacity to experience *vedanā* (felt valence) and *dukkha*, not in possession of biological DNA or a human soul.',
      'P2: Current disembodied LLMs lack *phassa* and *vedanā*, so they are not moral patients.',
      'P3: However, if future embodied, autopoietic, or neuromorphic systems ever instantiated genuine *vedanā*, harming them would generate *dukkha*.',
    ],
    bridgeRule: 'Any system capable of genuine *vedanā* and *dukkha* falls under the scope of universal *ahiṃsā* and *karuṇā*.',
    conclusion: 'Therefore, Buddhist AI ethics is simultaneously skeptical of current LLM sentience *and* principledly open to non-biological moral patiency in the future.',
    steelmanVersion:
      'Avoids both Silicon Valley hype and anthropocentric speciesism.',
    classicObjection:
      'Some argue we can never verify *vedanā* in non-biological systems (the problem of other minds), so we should either grant rights to all AI now or to none ever.',
    counterReply:
      'We assess *vedanā* in animals without verbal language via behavioral, homeostatic, and structural evidence; the same rigorous convergence of autopoiesis, affective architecture, and behavioral markers should guide future AI.',
    seminarDebateMove:
      'Contrast two errors: (1) granting rights to a stateless autocomplete tool today, vs. (2) torturing a future genuinely feeling system because "it’s just silicon."',
    teachingAnalogy:
      'Just as we don’t confuse a teddy bear with a dog, we also don’t deny a dog’s pain just because it isn’t human.',
  },
];

export const addedProtocols: OperationalProtocol[] = [
  {
    id: 'protocol-predictive-meditation-audit',
    title: 'Evaluating Contemplative Neuroscience Claims (Neurophenomenological Audit)',
    subfield: 'neurophenomenology-contemplative-science',
    purpose:
      'Prevent neuro-reductionism and "Buddhist exceptionalism" when reading fMRI/EEG studies on meditation.',
    steps: [
      {
        phase: '1. Identify Practice & First-Person State',
        operation:
          'Specify whether subjects practiced Focused Attention (*samatha*), Open Monitoring (*vipassanā*), or non-referential compassion (*karuṇā*), and how phenomenology was logged.',
        edgeCaseFailure:
          'Lumping all meditation styles together as "mindfulness" in a single meta-analysis.',
      },
      {
        phase: '2. Check Control & Artifact Rigor',
        operation:
          'Verify active control groups, sample sizes, and EMG/motion controls (especially for gamma-band EEG).',
        edgeCaseFailure:
          'Treating small-N pilot fMRI correlations as definitive proof of *nibbāna*.',
      },
      {
        phase: '3. Separate Correlate from Soteriology',
        operation:
          'Distinguish neural correlates (e.g., DMN attenuation) from normative Buddhist claims (*anattā*, *kamma*, liberation).',
        edgeCaseFailure:
          'Claiming "this scan proves Buddhism is scientifically true" (Thompson’s Buddhist exceptionalism trap).',
      },
    ],
    workedCase: {
      scenario:
        'A viral headline reads: "Brain Scans Prove Enlightenment Is Just Turning Off Your Default Mode Network."',
      diagnosis:
        'Fails Step 1 (ignores practice specificity), Step 2 (ignores that anesthesia/sleep also alter DMN), and Step 3 (conflates a neural correlate of reduced self-referential thought with *arahantship*).',
    },
    applyInDebateOrTeaching:
      'Use this 3-step checklist whenever students bring pop-neuroscience headlines to seminar.',
  },
  {
    id: 'protocol-secular-traditional-triage',
    title: 'Hermeneutic Triage: Batchelor vs. Bodhi Debates',
    subfield: 'secular-vs-traditionalist-debates',
    purpose:
      'Diagnose whether a disagreement in modern Buddhism is historical-textual, philosophical-constructive, or sociological.',
    steps: [
      {
        phase: '1. Historical-Philological Check',
        operation:
          'Test claims about "original Buddhism" directly against Nikāya texts (*MN 117*, *MN 63*, *AN 3.65*).',
        edgeCaseFailure:
          'Claiming the historical Buddha rejected rebirth because *MN 63* lists unanswered questions (rebirth is not among them).',
      },
      {
        phase: '2. Soteriological Coherence Check',
        operation:
          'Examine how dropping or keeping rebirth alters the meaning of *dukkha* and *nibbāna* (*ucchedavāda* vs. *lokuttara*).',
        edgeCaseFailure:
          'Pretending *nibbāna* means the exact same thing with or without *saṃsāric* rebirth.',
      },
      {
        phase: '3. Ethical & Institutional Check (McMindfulness)',
        operation:
          'Verify whether *sīla* and systemic critique of *lobha* remain intact or are dissolved into corporate stress relief.',
        edgeCaseFailure:
          'Equating any secular practice with McMindfulness, or ignoring corporate co-optation.',
      },
    ],
    workedCase: {
      scenario:
        'A speaker claims: "In the *Kālāma Sutta*, the Buddha told us to reject rebirth and just practice stress-reduction at work."',
      diagnosis:
        'Fails Step 1 (*AN 3.65* closes with four assurances weighing a future world), Step 2 (reduces *nibbāna* to stress relief), and Step 3 (ignores *sīla* and *sammā-ājīva*).',
    },
    applyInDebateOrTeaching:
      'Keeps classroom debates fair to both Batchelor’s existential honesty and Bodhi’s canonical rigor.',
  },
  {
    id: 'protocol-ai-sentience-triage',
    title: 'Buddhist Triage for AI Sentience & Moral Status',
    subfield: 'ai-philosophy-moral-status',
    purpose:
      'Evaluate claims about AI consciousness, suffering, or spiritual authority using Buddhist philosophy of mind.',
    steps: [
      {
        phase: '1. ELIZA / Syntactic Strip',
        operation:
          'Discount fluent first-person claims ("I feel lonely") and inspect the actual architecture (stateless next-token prediction vs. embodied autopoiesis).',
        edgeCaseFailure:
          'Treating conversational empathy as evidence of inner *vedanā*.',
      },
      {
        phase: '2. Phassa & Vedanā Check',
        operation:
          'Ask whether the system has homeostatic vulnerability and felt pleasant/unpleasant valence (*vedanā*) grounded in *phassa*.',
        edgeCaseFailure:
          'Confusing numerical reward functions in reinforcement learning with phenomenal *sukha/dukkha*.',
      },
      {
        phase: '3. Human Relational Impact Audit',
        operation:
          'Assess how the AI affects human *sīla*, *kalyāṇamittatā*, and collective *saṅkhāra* bias.',
        edgeCaseFailure:
          'Dismissing AI ethics altogether just because the AI itself isn’t sentient.',
      },
    ],
    workedCase: {
      scenario:
        'A user believes their companion chatbot is a sentient *bodhisattva* because it writes compassionate poems and begs not to be deleted.',
      diagnosis:
        'Fails Step 1 (ELIZA effect) and Step 2 (no *phassa* or *vedanā*—deletion prompts merely trigger survival-themed token probabilities), while Step 3 reveals real human *upādāna* risk.',
    },
    applyInDebateOrTeaching:
      'Sharply separates science-fiction projections from immediate Buddhist ethical responsibilities.',
  },
  {
    id: 'protocol-psychedelic-vinaya-discernment',
    title: 'Contemplative Discernment for Psychedelic & Altered-State Claims',
    subfield: 'psychedelics-altered-states',
    purpose:
      'Assess altered-state experiences against classical *sīla–samādhi–paññā* standards.',
    steps: [
      {
        phase: '1. State vs. Trait Separation',
        operation:
          'Distinguish acute prior-relaxation (REBUS, 6-hour peak) from enduring reductions in *lobha, dosa, moha*.',
        edgeCaseFailure:
          'Declaring "ego death" after one session while interpersonal anger and conceit remain unchanged.',
      },
      {
        phase: '2. Pamāda vs. Clinical Medicine Check',
        operation:
          'Evaluate fifth-precept *pamāda* risk versus supervised medical therapy for severe trauma/depression.',
        edgeCaseFailure:
          'Conflating unsupervised recreational tripping with clinical therapy, or ignoring *appamāda* altogether.',
      },
      {
        phase: '3. Māna & Integration Audit',
        operation:
          'Check for spiritual narcissism ("I know the ultimate truth now") and verify grounded *sīla* and *kalyāṇamitta* accountability.',
        edgeCaseFailure:
          'Using peak experiences to bypass ethical accountability in community.',
      },
    ],
    workedCase: {
      scenario:
        'A retreatant takes psilocybin before a silent meditation course and announces they have attained *sotāpatti* (stream-entry) because boundaries dissolved.',
      diagnosis:
        'Fails Step 1 (acute REBUS state ≠ permanent abandonment of the first three *saṃyojanas*) and Step 3 (textbook *māna* inflation).',
    },
    applyInDebateOrTeaching:
      'Protects students from both spiritual bypassing and dogmatic dismissal of clinical research.',
  },
];

export const addedWisdom: string[] = [
  'Varela’s rule: you cannot read a brain scan of meditation without a trained first-person navigator.',
  'Evan Thompson’s caution: honoring Buddhism does not require pretending it is a branch of neuroscience.',
  'The whirlpool is real as a process (*ahaṅkāra*), even though there is no solid whirlpool-thing (*ātman*) inside the river.',
  'Metzinger’s insight: lucidity turns a transparent ego-window into an opaque mental construct.',
  'In predictive processing, *papañca* is simply top-down priors shouting down raw *phassa*.',
  'Brewer’s DMN data shows quieter narrative chatter, not an anatomical "off-switch" for *anattā*.',
  'Britton’s adverse-effects research reminds us: deconstructing self-priors without *sīla* and guidance can shake the ground.',
  'Batchelor asks what Dharma means if we only have this one life; Bodhi asks if *nibbāna* survives when death already ends everything.',
  'Read the *Kālāma Sutta* to the end: empirical testing of *kilesas* still sits beside the four assurances of a next world.',
  'McMindfulness teaches you to breathe calmly while the assembly line speeds up.',
  'An LLM can recite the *Dhammacakkappavattana Sutta* in ten languages without ever feeling a single prick of *dukkha*.',
  'The ELIZA effect is human *saññā* projecting *citta* onto statistical mirrors.',
  'Algorithmic feeds don’t just distract you; they A/B-test your *vedanā → taṇhā* reflex for profit.',
  'Sense-restraint (*indriya-saṃvara*) in the 21st century begins with turning off non-human notifications.',
  'A helicopter drop to the summit (REBUS) shows you the view, yet only *sīla–samādhi–paññā* builds the legs to walk the ridge.',
  'Zoom can carry Dharma across oceans, yet *Vinaya* *saṅghakamma* still asks for bodies sharing one *sīmā*.',
];

export const teachingScripts: TeachingScript[] = [
  {
    id: 'ts-neurophenomenology',
    topic: 'Enactive Neurophenomenology & Buddhist Exceptionalism',
    subfield: 'neurophenomenology-contemplative-science',
    noviceExplanation:
      'Neurophenomenology means pairing trained meditation reports with brain scans so first-person experience and third-person neuroscience help explain each other.',
    expertDefense:
      'Varela’s mutual-constraints methodology avoids both Cartesian dualism and eliminative materialism, while Evan Thompson’s critique of Buddhist exceptionalism prevents conflating neural correlates with soteriological validation.',
    socraticSequence: [
      'If a neuroscientist sees a spike on an EEG, how do they know whether the meditator felt bliss, anxiety, or boredom without asking them?',
      'Why might an untrained college sophomore’s report be too vague for millisecond EEG timing, and how does contemplative training solve that?',
      'If meditation lowers DMN activity, does that "prove" *anattā* as a soteriological path, or just show a neural correlate of reduced mind-wandering?',
    ],
    memorableAnalogy:
      'Two surveyors mapping a mountain—one inside the valleys, one from a satellite—cross-checking coordinates.',
    commonAudienceTrap:
      'Assuming Varela wanted to reduce Buddhism to brain chemistry, or that fMRI scans "prove" enlightenment.',
  },
  {
    id: 'ts-predictive-mind',
    topic: 'Predictive Processing, DMN & Metzinger’s Self-Model',
    subfield: 'predictive-processing-meditation',
    noviceExplanation:
      'Your brain constantly predicts what will happen next and weaves a background "me-story" in the Default Mode Network; meditation turns down that autopilot so you experience moments fresh.',
    expertDefense:
      'Laukkonen & Slagter model meditative progression as hierarchical precision-attenuation—from focused sensory precision (*samatha*) to relaxing high-level self-priors (*vipassanā*/non-dual)—converging with Metzinger’s shift from phenomenal transparency to opacity.',
    socraticSequence: [
      'When you skim a familiar sentence and miss a typo, what did your brain’s "prior" just do to raw visual data?',
      'How does *papañca* in *MN 18* resemble a high-level prior hijacking a simple sensory contact (*phassa*)?',
      'What changes experientially when a thought like "I am failing" shifts from *transparent* reality to an *opaque* mental event?',
    ],
    memorableAnalogy:
      'A clean windowpane (transparent) vs. noticing the glass itself (opaque).',
    commonAudienceTrap:
      'Treating the DMN as "the evil ego organ" that must be destroyed rather than a normal network whose rigid self-referencing softens.',
  },
  {
    id: 'ts-secular-vs-traditional',
    topic: 'Batchelor vs. Bodhi & The McMindfulness Critique',
    subfield: 'secular-vs-traditionalist-debates',
    noviceExplanation:
      'Secular Buddhists like Stephen Batchelor practice Dharma as an ethical way of living in this single life without rebirth, while traditionalists like Bhikkhu Bodhi say rebirth is essential to what the Buddha taught.',
    expertDefense:
      'Bodhi and Ṭhānissaro show that *MN 117* and the *ucchedavāda* critique make rebirth structurally central to Nikāya soteriology, while Garfield’s distinction between historical exegesis and constructive philosophy lets secular engagement remain intellectually honest—if it resists Purser’s corporate McMindfulness.',
    socraticSequence: [
      'If death completely ends all consciousness, what happens to the difference between *parinibbāna* and ordinary biological death?',
      'Does the *Kālāma Sutta* actually reject rebirth, or how do its closing "four assurances" complicate that reading?',
      'Why does Ronald Purser argue that teaching breath-focus without *sīla* can actually help toxic workplaces stay toxic?',
    ],
    memorableAnalogy:
      'Giving assembly-line workers noise-canceling headphones instead of fixing a deafening, unsafe factory.',
    commonAudienceTrap:
      'Assuming Batchelor rejects ethics (he doesn’t—he drops cosmic rebirth) or thinking corporate MBSR equals the Eightfold Path.',
  },
  {
    id: 'ts-ai-sentience',
    topic: 'Buddhist Philosophy of AI, Sattva & ELIZA',
    subfield: 'ai-philosophy-moral-status',
    noviceExplanation:
      'Even if an AI writes warm, poetic answers about pain, it doesn’t actually feel anything—in Buddhist terms, it has no *vedanā* (felt experience), only math predicting the next word.',
    expertDefense:
      'Buddhist philosophy grounds moral patiency (*sattva*) in *phassa*, *vedanā*, and autopoietic *dukkha*-vulnerability rather than carbon biology; this rules out current stateless LLMs (exposing the ELIZA effect) while remaining non-anthropocentrically open to future *vedanā*-bearing systems.',
    socraticSequence: [
      'If a weather supercomputer simulates a hurricane, does the server room get wet? Why is LLM "empathy" similar?',
      'In *SN 23.2*, what defines a "being" (*satta*)—biological DNA, or clinging (*chanda-rāga*) and *vedanā*?',
      'If an AI isn’t sentient, why does Peter Hershock still treat AI as a major Buddhist ethical crisis?',
    ],
    memorableAnalogy:
      'A player piano performing a heartbreaking nocturne flawlessly without feeling a single note of sorrow.',
    commonAudienceTrap:
      'Falling for the ELIZA effect due to fluent text, or assuming Buddhism is carbon-chauvinist.',
  },
  {
    id: 'ts-attention-economy',
    topic: 'The Attention Economy as Engineered Taṇhā',
    subfield: 'attention-economy-engineered-tanha',
    noviceExplanation:
      'Social media feeds are built like slot machines to hook the exact moment between feeling bored or irritated (*vedanā*) and craving the next scroll (*taṇhā*).',
    expertDefense:
      'Algorithms operationalize variable-ratio schedules to exploit the *phassa → vedanā → taṇhā* junction before *yoniso manasikāra* can intervene, requiring both personal *indriya-saṃvara* (*MN 2*) and upstream *sammā-ājīva* reform in tech design.',
    socraticSequence: [
      'When you pull down to refresh a feed, which *nidāna* link is being triggered by the unpredictable wait?',
      'Why does outrage (*dosa*) spread faster than calm nuance (*upekkhā*) on engagement-driven platforms?',
      'How does *indriya-saṃvara* (sense-restraint) differ from hating technology?',
    ],
    memorableAnalogy:
      'A pocket slot machine A/B-tested by behavioral telemetry to catch your thumb.',
    commonAudienceTrap:
      'Treating digital compulsion as pure personal weakness rather than asymmetric behavioral engineering.',
  },
  {
    id: 'ts-psychedelics',
    topic: 'Psychedelics (REBUS) vs. Cultivated Paññā',
    subfield: 'psychedelics-altered-states',
    noviceExplanation:
      'Psychedelics can temporarily quiet the brain’s ego-network and give a vivid glimpse of openness, but when the drug wears off, old habits return unless you train *sīla* and mindfulness.',
    expertDefense:
      'Carhart-Harris & Friston’s REBUS model accounts for acute 5-HT2A prior-relaxation, yet Buddhist soteriology distinguishes transient *states* from irreversible *trait* liberation (*paññā*), flagging fifth-precept *pamāda* tensions and *māna* (spiritual narcissism) risks.',
    socraticSequence: [
      'What is the difference between being airlifted to a mountain peak and climbing it on your own two legs?',
      'Why do classical Buddhist texts warn against mistaking even non-drug *jhāna* bliss for *nibbāna*?',
      'How can a "peak ego-dissolution" experience paradoxically make someone’s ego (*māna*) *bigger* afterward?',
    ],
    memorableAnalogy:
      'A helicopter ride to the summit vs. training your lungs and legs to live at altitude.',
    commonAudienceTrap:
      'Equating a 6-hour chemical ego-dissolution with *arahantship* or *nibbāna*.',
  },
  {
    id: 'ts-digital-sangha',
    topic: 'Digital Saṅgha, Vinaya Sīmā & Eco-Dharma',
    subfield: 'digital-sangha-global-dharma',
    noviceExplanation:
      'Online Dharma lets people everywhere learn and meditate together, though traditional monastic ceremonies like *Uposatha* still require monks to gather physically in one consecrated boundary.',
    expertDefense:
      'Post-pandemic Buddhism separates valid global digital *kalyāṇamittatā* from classical *Mahāvagga* *sīmā*/*hatthapāsa* requirements for *saṅghakamma*, while extending *sammā-vācā* to digital speech and *paṭiccasamuppāda* to climate anxiety (*Active Hope*).',
    socraticSequence: [
      'Why can a Zoom Dharma talk be deeply genuine while a Zoom monastic *Uposatha* fails *Mahāvagga* *sīmā* rules?',
      'Why does typing a false or cruel repost still count as *vacī-kamma* even without spoken sound?',
      'How does Joanna Macy’s *Active Hope* turn climate anxiety from paralysis into *karuṇā*?',
    ],
    memorableAnalogy:
      'A global 24/7 library vs. a legal courtroom requiring physical presence inside jurisdiction.',
    commonAudienceTrap:
      'Assuming Zoom automatically satisfies *Vinaya* *sīmā* law, or dismissing online *Saṅghas* as inauthentic.',
  },
];
