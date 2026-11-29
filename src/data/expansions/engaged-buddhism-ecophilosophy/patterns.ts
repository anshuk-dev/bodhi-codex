import type {
  CrossConnection,
  KeyDistractor,
  RecurringPattern,
} from '../../../types/philosophy';

export const addedPatterns: RecurringPattern[] = [
  {
    name: 'War-Zone Non-Alignment as Engaged Witness',
    subfield: 'interbeing-tiep-hien',
    mechanics:
      'Refusing ideological polarization in armed conflicts to serve wounded civilians on all sides without becoming a tool of either faction.',
    canonicalExamples: ['Thich Nhat Hanh, SYSS (1964)', 'Order of Interbeing (1966)'],
    recognitionCue: 'Peace activists attacked by both belligerent sides for refusing partisan loyalty.',
    teachingHook: 'Ask why non-alignment is far harder and riskier than taking a partisan side in war.',
    linkedConceptIds: ['eb-01', 'eb-10'],
  },
  {
    name: 'Anti-Dogmatic Precept Ordering',
    subfield: 'interbeing-tiep-hien',
    mechanics:
      'Placing epistemological humility ("do not be bound to any doctrine") ahead of ethical action rules to prevent righteous activism from turning fanatical.',
    canonicalExamples: ['Fourteen Mindfulness Trainings (Training 1)', 'Alagaddūpama Sutta (MN 22)'],
    recognitionCue: 'Ethical charters that begin by relativizing even their own doctrinal formulations.',
    teachingHook: 'Show how Training 1 operationalizes the Buddha’s raft metaphor for modern politics.',
    linkedConceptIds: ['eb-03', 'eb-13'],
  },
  {
    name: 'Means-Ends Causal Congruence',
    subfield: 'interbeing-tiep-hien',
    mechanics:
      'Applying hetu-paccaya (causal seed-fruit logic) to activism: angry or violent protest methods inevitably reproduce anger and violence in the resulting order.',
    canonicalExamples: ['Thich Nhat Hanh, Being Peace ("Peace is the way")'],
    recognitionCue: 'Critiques of activist burnout, outrage addiction, or revolutionary hatred.',
    teachingHook: 'Contrast means-ends congruence with Machiavellian "ends justify the means" politics.',
    linkedConceptIds: ['eb-11', 'eb-14'],
  },
  {
    name: 'Demythologizing Soteriology for Civic Action',
    subfield: 'dhammic-socialism',
    mechanics:
      'Reinterpreting cosmological terms (heaven, hell, rebirth, emptiness) as immediate psychological and social realities occurring right now.',
    canonicalExamples: ['Buddhadasa Bhikkhu, Phasa Khon vs. Phasa Tham', 'Single-Moment Paṭiccasamuppāda'],
    recognitionCue: 'When a reformer translates post-mortem destiny into present-moment ego-clinging vs. freedom.',
    teachingHook: 'Show how demythologization turns passive merit-seeking into urgent social ethics.',
    linkedConceptIds: ['eb-21', 'eb-23'],
  },
  {
    name: 'The Royal-Moralist Blind Spot',
    subfield: 'dhammic-socialism',
    mechanics:
      'Classical Dhammarāja/Cakkavatti ideals of a virtuous ruler are imported into modern politics without institutional checks, risking authoritarian co-optation.',
    canonicalExamples: ['Buddhadasa’s "Dharmic Dictator"', 'Cakkavatti-Sīhanāda Sutta (DN 26)'],
    recognitionCue: 'Appeals to benevolent autocracy as faster and purer than democratic debate.',
    teachingHook: 'Ask what happens when a military junta claims to be Buddhadasa’s "dharmic dictator."',
    linkedConceptIds: ['eb-05', 'eb-24'],
  },
  {
    name: 'Holistic Sufficiency Metrics Against GDP',
    subfield: 'structural-dukkha-sulak',
    mechanics:
      'Replacing aggregate market output (GNP/GDP) with multi-dimensional well-being indicators encompassing ecology, community, and spiritual health.',
    canonicalExamples: ['Sulak Sivaraksa’s GNH advocacy', 'Sarvodaya’s Ten Basic Human Needs'],
    recognitionCue: 'Critiques noting that disasters, clear-cutting, and arms sales increase GDP.',
    teachingHook: 'Have students audit a local economic policy using GNH or Ten Basic Needs instead of GDP.',
    linkedConceptIds: ['eb-16', 'eb-25'],
  },
  {
    name: 'Labor as Collective Contemplative Dāna',
    subfield: 'sarvodaya-shramadana',
    mechanics:
      'Reframing physical community infrastructure work (digging wells, building roads) as a meditative exercise in generosity and caste-dissolving equality.',
    canonicalExamples: ['A. T. Ariyaratne, Shramadana Camps (1958–present)'],
    recognitionCue: 'Manual labor organized explicitly around brahmavihāra reflection and shared meals.',
    teachingHook: 'Contrast shramadana with forced corvée labor or purely transactional wage work.',
    linkedConceptIds: ['eb-06', 'eb-26'],
  },
  {
    name: 'Donor Bureaucratization Drift',
    subfield: 'sarvodaya-shramadana',
    mechanics:
      'Grassroots spiritual movements that accept large international NGO grants face pressure to standardize, centralize, and prioritize donor metrics over relational awakening.',
    canonicalExamples: ['George Bond, Buddhism at Work (2004)', 'Sarvodaya’s 1980s–1990s expansion'],
    recognitionCue: 'Sociological tension between charismatic village volunteerism and professionalized NGO headquarters.',
    teachingHook: 'Use this pattern to discuss the institutional sociology of Engaged Buddhism.',
    linkedConceptIds: ['eb-27', 'eb-28'],
  },
  {
    name: 'Existential "Lack" Exploited by Markets',
    subfield: 'eco-dharma-deep-ecology',
    mechanics:
      'Unresolved anattā-groundlessness generates a chronic sense of deficiency ("lack") that consumer capitalism channels into endless commodity accumulation and ecological overshoot.',
    canonicalExamples: ['David R. Loy, Ecodharma (2018)', 'The Great Awakening (2003)'],
    recognitionCue: 'Linking psychological non-self anxiety directly to advertising and growth addiction.',
    teachingHook: 'Ask why high-consumption societies still report rising anxiety and emptiness.',
    linkedConceptIds: ['eb-17', 'eb-30'],
  },
  {
    name: 'Composting Eco-Grief into Active Hope',
    subfield: 'eco-dharma-deep-ecology',
    mechanics:
      'Using mutual-causality systems awareness to validate climate despair as relational compassion rather than suppressing it, unlocking resilient action without guaranteed outcomes.',
    canonicalExamples: ['Joanna Macy, Work That Reconnects', 'Active Hope (2012)'],
    recognitionCue: 'Four-stage spiral moving from gratitude and pain for the world to new systemic sight.',
    teachingHook: 'Contrast Active Hope with both passive optimism and paralyzed climate doomerism.',
    linkedConceptIds: ['eb-07', 'eb-29'],
  },
  {
    name: 'Ritual Sacralization for Ecological Defense',
    subfield: 'eco-dharma-deep-ecology',
    mechanics:
      'Adapting traditional monastic symbols (saffron robes, ordination vows) to non-human landscapes to create moral and community barriers against extraction.',
    canonicalExamples: ['Thai Ecology Monks (Buat Ton Mai)', 'Susan Darlington (2012)'],
    recognitionCue: 'Monks wrapping robes around threatened old-growth trees or blessing community watersheds.',
    teachingHook: 'Show that traditional ritual—often dismissed by rationalists—can protect biodiversity.',
    linkedConceptIds: ['eb-33'],
  },
  {
    name: 'Differential Karmic Valuation of the "Other"',
    subfield: 'war-violence-complicity',
    mechanics:
      'Reducing the perceived moral gravity of killing by classifying enemies as non-Buddhist, sub-human, or karmically doomed, thereby bypassing universal ahiṃsā.',
    canonicalExamples: ['Mahāvaṃsa Ch. 25 ("one and a half human beings")', 'Tessa Bartholomeusz (2002)'],
    recognitionCue: 'Religious chronicles or wartime sermons claiming enemy deaths carry minimal or zero karmic weight.',
    teachingHook: 'Contrast this directly with Dhammapada 129–130 ("all tremble at violence").',
    linkedConceptIds: ['eb-34', 'eb-35'],
  },
  {
    name: 'Existential-Threat Vinaya Erosion',
    subfield: 'war-violence-complicity',
    mechanics:
      'When nationalist elites frame Buddhism as facing imminent cultural or demographic extinction, core monastic prohibitions (like carrying weapons) are covertly suspended.',
    canonicalExamples: ['Michael Jerryson, Thahan Phra in Southern Thailand', 'Meiji–Shōwa Zen'],
    recognitionCue: 'Military-monastic hybrids justified as temporary emergency defense of the sāsana.',
    teachingHook: 'Ask how fear of institutional extinction can corrupt the very Dharma it claims to save.',
    linkedConceptIds: ['eb-08', 'eb-39'],
  },
  {
    name: 'Soteriological Equality vs. Institutional Androcentrism',
    subfield: 'bhikkhuni-gender-ethics',
    mechanics:
      'Canonical texts simultaneously affirm women’s full capacity for awakening while encoding social-structural subordination to protect monastic respectability.',
    canonicalExamples: ['AN 8.51 & Cullavagga X.1', 'Alan Sponberg (1992)'],
    recognitionCue: 'Passages affirming female arahantship paired immediately with seniority-subordinating rules.',
    teachingHook: 'Teach students to hold both textual truths together without erasing either.',
    linkedConceptIds: ['eb-09', 'eb-41', 'eb-42'],
  },
  {
    name: 'Cross-Lineage Vinaya Recovery',
    subfield: 'bhikkhuni-gender-ethics',
    mechanics:
      'Using sister monastic lineages preserved in another geographic canon (e.g., East Asian Dharmaguptaka) to restore an extinct local ordination line (e.g., Theravāda bhikkhunīs).',
    canonicalExamples: ['1998 Bodh Gaya & Dambulla Ordinations', 'Bhikkhu Anālayo (2016)'],
    recognitionCue: 'Historical 5th-century transmission arcs invoked to solve 21st-century quorum bottlenecks.',
    teachingHook: 'Trace the Sri Lanka → China → Sri Lanka circle as a model of living Vinaya.',
    linkedConceptIds: ['eb-43', 'eb-44'],
  },
];

export const addedCrossConnections: CrossConnection[] = [
  {
    targetSuiteId: 'buddhavacana-nikayas',
    targetSuiteTitle: 'Buddhavacana & the Early Nikāyas',
    bridgeConcept: 'Cakkavatti-Sīhanāda (DN 26), MN 21 & SN 42.3',
    structuralParallel:
      'Engaged Buddhism retrieves early Nikāya social causality (poverty → crime in DN 26), radical non-violence (MN 21, SN 42.3), and anti-essentialist gender equality (Somā Sutta, SN 5.2).',
    keyContrast:
      'Early Nikāyas primarily frame conditioned nature as saṃsāric dukkha to be transcended, whereas modern Eco-Dharma constructs positive ecological stewardship.',
    teachingBridge:
      'Use DN 26 and SN 42.3 as the canonical touchstone to test every modern Engaged or wartime claim.',
  },
  {
    targetSuiteId: 'early-buddhist-praxis',
    targetSuiteTitle: 'Early Buddhist Praxis & Vinaya',
    bridgeConcept: 'Sammā-ājīva, Bhūtagāma & Cullavagga X',
    structuralParallel:
      'Right Livelihood (AN 5.177), Vinaya plant protection (Pācittiya 11), and Cullavagga X ordination law provide the concrete disciplinary grammar for Engaged economics, ecology, and bhikkhunī restoration.',
    keyContrast:
      'Early Vinaya focused on monastic purity and lay harmony, whereas Engaged Buddhism scales these rules into systemic critiques of corporate and patriarchal institutions.',
    teachingBridge:
      'Show how Pācittiya 11 and Cullavagga X.2 anchor modern reforms in ancient Vinaya textuality.',
  },
  {
    targetSuiteId: 'nagarjuna-madhyamaka',
    targetSuiteTitle: 'Nāgārjuna & Madhyamaka',
    bridgeConcept: 'Śūnyatā as Relational Interdependence',
    structuralParallel:
      'Thich Nhat Hanh’s Interbeing, Buddhadasa’s suññatā, and David Loy’s Ecodharma all mobilize emptiness of svabhāva to dismantle ego-boundaries and justify compassionate social action.',
    keyContrast:
      'Nāgārjuna’s Mūlamadhyamakakārikā conducts rigorous dialectical refutation of metaphysical essences, while Engaged thinkers translate that relationality into accessible ethical metaphors like the sheet of paper.',
    teachingBridge:
      'Pair Nāgārjuna’s Pratītyasamutpāda = Śūnyatā with Thich Nhat Hanh’s Heart of Understanding.',
  },
  {
    targetSuiteId: 'prajnaparamita-mahayana',
    targetSuiteTitle: 'Prajñāpāramitā & Mahāyāna',
    bridgeConcept: 'Bodhisattva Karuṇā & Upāyakauśalya',
    structuralParallel:
      'Engaged Buddhism’s vow to remain in the world of suffering draws directly on the Mahāyāna bodhisattva ideal, while war-ethics debates wrestle with Upāyakauśalya Sūtra casuistry.',
    keyContrast:
      'Traditional Mahāyāna upāya stories are extreme narrative thought-experiments, whereas wartime nationalists flattened them into state military policy.',
    teachingBridge:
      'Compare the Upāyakauśalya ship-captain story with modern just-war rhetoric.',
  },
  {
    targetSuiteId: 'chinese-buddhist-schools',
    targetSuiteTitle: 'Chinese Buddhist Schools',
    bridgeConcept: 'Huayan Mutual Penetration (Indra’s Net)',
    structuralParallel:
      'Thich Nhat Hanh’s "interbeing" (tương tức) and Joanna Macy’s ecological systems self draw heavily on Huayan’s vision of each phenomenon containing all others.',
    keyContrast:
      'Classical Huayan developed metaphysical holism under Tang imperial patronage, whereas Thich Nhat Hanh deployed it for anti-war resistance and ecological ethics.',
    teachingBridge:
      'Trace Fazang’s Golden Lion and Indra’s Net directly into Plum Village’s sheet-of-paper meditation.',
  },
  {
    targetSuiteId: 'japanese-modern-kyoto',
    targetSuiteTitle: 'Japanese Modernity & the Kyoto School',
    bridgeConcept: 'Wartime Nationalism & Ichikawa Hakugen’s Critique',
    structuralParallel:
      'Brian Victoria’s Zen at War and Kyoto School wartime controversies examine the same historical crisis: how modern Japanese Buddhist thinkers accommodated imperial kokutai and World War II.',
    keyContrast:
      'Kyoto School philosophers (Nishida, Tanabe, Nishitani) engaged European philosophy and "Overcoming Modernity," while Zen masters like Harada Sōgaku directly militarized temple training.',
    teachingBridge:
      'Pair Kyoto School wartime texts with Ichikawa Hakugen’s 1970 war-responsibility critique.',
  },
  {
    targetSuiteId: 'early-sectarianism',
    targetSuiteTitle: 'Early Sectarianism & Vinaya Schools',
    bridgeConcept: 'Dharmaguptaka vs. Theravāda Vinaya Lineages',
    structuralParallel:
      'Contemporary bhikkhunī restoration depends directly on the historical divergence of pre-sectarian Vinaya schools (Theravāda, Dharmaguptaka, Mūlasarvāstivāda) and their shared Pātimokkha heritage.',
    keyContrast:
      'Ancient sectarian splits were over minor disciplinary points and geography; today’s reformers bridge those ancient splits to heal gender exclusion.',
    teachingBridge:
      'Use Bhikkhu Anālayo’s 5-Vinaya comparison to show why early sectarian history matters urgently today.',
  },
  {
    targetSuiteId: 'neuroscience-secular-ai-now',
    targetSuiteTitle: 'Neuroscience, Secular Buddhism & AI',
    bridgeConcept: 'McMindfulness vs. Ethical Sati',
    structuralParallel:
      'Both suites interrogate what happens when Buddhist meditation is extracted from its ethical and soteriological matrix into secular Western clinics, corporations, and tech.',
    keyContrast:
      'Neuroscience/secular Buddhism debates empirical efficacy and naturalism, whereas Engaged Buddhism critiques corporate "McMindfulness" for masking structural exploitation.',
    teachingBridge:
      'Ask whether secular mindfulness can retain Right Livelihood without traditional Buddhist cosmology.',
  },
];

export const addedDistractors: KeyDistractor[] = [
  {
    id: 'dist-sympathy-vs-nondual-solidarity',
    trapName: 'Confusing Non-Dual Solidarity with Moral Equivalence',
    subfield: 'interbeing-tiep-hien',
    severity: 'Lethal',
    confusedPair: 'Causal understanding of perpetrators ("Please Call Me by My True Names") vs. Exoneration of violence',
    whySmartLearnersFallForIt:
      'The poem’s line "I am the sea pirate" sounds as though victim and perpetrator are morally indistinguishable.',
    exactDistinction:
      'Non-dual solidarity recognizes shared conditioned vulnerability to dissolve vengeful hatred, while firmly opposing the pirate’s violence and protecting the refugee.',
    primarySourceDisproof: 'Thich Nhat Hanh, Call Me by My True Names (1993) & Being Peace (1987).',
    quickDiagnosticTest: 'Does the view abolish protective action for victims? If yes, it is moral equivalence, not Interbeing.',
    argueToExposeIt: 'Point out that diagnosing how poverty breeds crime never means legalizing assault.',
  },
  {
    id: 'dist-training1-relativism',
    trapName: 'Reading Training 1 Anti-Dogmatism as Spineless Relativism',
    subfield: 'interbeing-tiep-hien',
    severity: 'Subtle',
    confusedPair: 'Non-attachment to doctrines (Training 1) vs. Having no ethical commitments',
    whySmartLearnersFallForIt:
      'Rejecting ideological idolatry sounds like postmodern relativism where all claims are equally valid.',
    exactDistinction:
      'Training 1 rejects rigid doctrinal tribalism while Trainings 2–14 establish strict commitments to non-killing, non-exploitation, and solidarity with the oppressed.',
    primarySourceDisproof: 'Thich Nhat Hanh, Interbeing: Fourteen Guidelines for Engaged Buddhism (1987).',
    quickDiagnosticTest: 'Read Trainings 5, 11, and 12 alongside Training 1: anti-dogmatism serves compassion, not indifference.',
    argueToExposeIt: 'Recall the raft simile (MN 22): you do not worship the raft, yet you still use it to cross the river.',
  },
  {
    id: 'dist-syss-partisan',
    trapName: 'Mistaking SYSS War Relief for Political Partisanship',
    subfield: 'interbeing-tiep-hien',
    severity: 'Classic',
    confusedPair: 'Non-aligned humanitarian relief vs. Supporting either Saigon or Hanoi militarily',
    whySmartLearnersFallForIt:
      'Cold War histories often force every Vietnamese movement into pro-US or pro-communist boxes.',
    exactDistinction:
      'Thich Nhat Hanh’s SYSS and the "Third Way" Buddhist peace movement refused alignment with both regimes, suffering persecution from both.',
    primarySourceDisproof: 'Thich Nhat Hanh, Vietnam: Lotus in a Sea of Fire (1967).',
    quickDiagnosticTest: 'Check whether the group accepted weapons or foreign military funding: SYSS refused both.',
    argueToExposeIt: 'Note that Thich Nhat Hanh was exiled by South Vietnam and barred from returning for decades by unified communist Vietnam.',
  },
  {
    id: 'dist-sulak-antimodern',
    trapName: 'Caricaturing Sulak’s Critique of GNP as Anti-Health/Anti-Literacy',
    subfield: 'structural-dukkha-sulak',
    severity: 'Subtle',
    confusedPair: 'Critique of Western GDP developmentalism vs. Romanticizing rural poverty',
    whySmartLearnersFallForIt:
      'Attacking "development" makes Sulak sound like he opposes clean water, medicine, or education.',
    exactDistinction:
      'Sulak advocates sufficiency, local autonomy, healthcare, and education while opposing debt-driven consumerism and cultural homogenization.',
    primarySourceDisproof: 'Sulak Sivaraksa, Conflict, Culture, Change (2005).',
    quickDiagnosticTest: 'Does the critique target material sufficiency or endless GDP growth and corporate extraction?',
    argueToExposeIt: 'Cite Sulak’s support for Bhutan’s GNH, which includes health, education, and living standards.',
  },
  {
    id: 'dist-queen-consensus',
    trapName: 'Treating "Fourth Yāna" as Settled Consensus',
    subfield: 'structural-dukkha-sulak',
    severity: 'Subtle',
    confusedPair: 'Christopher Queen’s academic "Fourth Yāna" label vs. Asian practitioners’ self-understanding',
    whySmartLearnersFallForIt:
      'Textbooks repeat "Fourth Yāna" as if all Engaged Buddhists accept it.',
    exactDistinction:
      'Queen proposed "Fourth Yāna" as an analytical scholarly term, whereas Thich Nhat Hanh, Sulak, and Buddhadasa view their work as faithful retrieval of classical Dhamma.',
    primarySourceDisproof: 'Christopher S. Queen, Engaged Buddhism in the West (2000).',
    quickDiagnosticTest: 'Ask whether the term comes from an Asian monastic founder or a Western comparative scholar.',
    argueToExposeIt: 'Point out that calling it a "new vehicle" can unintentionally imply original Buddhism lacked social ethics.',
  },
  {
    id: 'dist-mcmindfulness-clinical',
    trapName: 'Conflating Clinical MBSR with Corporate McMindfulness',
    subfield: 'structural-dukkha-sulak',
    severity: 'Subtle',
    confusedPair: 'Therapeutic pain/anxiety relief vs. Corporate pacification of structural injustice',
    whySmartLearnersFallForIt:
      'Both are secularized mindfulness adaptations outside monasteries.',
    exactDistinction:
      'Purser and Loy target corporate/military deployment that blames workers for systemic burnout, not the compassionate clinical relief of patient pain.',
    primarySourceDisproof: 'Ronald Purser, McMindfulness (2019).',
    quickDiagnosticTest: 'Is mindfulness helping a patient manage chronic pain, or helping an employer avoid raising wages and fixing toxic hours?',
    argueToExposeIt: 'Separate clinical care from corporate HR deflection.',
  },
  {
    id: 'dist-jit-wang-torpor',
    trapName: 'Confusing Jit Wang ("Free Mind") with Passive Blankness',
    subfield: 'dhammic-socialism',
    severity: 'Classic',
    confusedPair: 'Buddhadasa’s jit wang (freedom from "I" and "mine") vs. Mental torpor or laziness',
    whySmartLearnersFallForIt:
      '"Empty mind" sounds like zoning out or refusing to think.',
    exactDistinction:
      'Jit wang means working vigorously and intelligently without ego-clinging, greed, or anxiety over personal credit.',
    primarySourceDisproof: 'Buddhadasa Bhikkhu, Working with an Empty Mind / Heartwood of the Bodhi Tree.',
    quickDiagnosticTest: 'Does the "empty mind" produce clear, energetic service or sluggish inaction?',
    argueToExposeIt: 'Point to Buddhadasa’s own tireless founding and building of Suan Mokkh.',
  },
  {
    id: 'dist-phasa-tham-antinomian',
    trapName: 'Reading Phasa Tham as Rejecting Moral Accountability',
    subfield: 'dhammic-socialism',
    severity: 'Subtle',
    confusedPair: 'Demythologizing literal hells (phasa tham) vs. Denying karmic consequences',
    whySmartLearnersFallForIt:
      'Saying "hell is a state of mind right now" sounds like removing future moral deterrence.',
    exactDistinction:
      'Buddhadasa intensifies moral urgency: greed and hatred produce immediate suffering in oneself and society here and now, alongside conventional kamma.',
    primarySourceDisproof: 'Buddhadasa Bhikkhu, Heartwood of the Bodhi Tree.',
    quickDiagnosticTest: 'Does phasa tham weaken sīla or make ethical consequences unavoidable in the present?',
    argueToExposeIt: 'Show that immediate psychological-social suffering is harder to rationalize away than a distant afterlife.',
  },
  {
    id: 'dist-dharmic-dictator-endorsement',
    trapName: 'Ignoring Buddhadasa’s Authoritarian Blind Spot',
    subfield: 'dhammic-socialism',
    severity: 'Lethal',
    confusedPair: 'Buddhadasa’s anti-capitalist interdependence vs. Democratic institutionalism',
    whySmartLearnersFallForIt:
      'Because Buddhadasa is an inspiring reformer, learners assume his politics were fully liberal-democratic.',
    exactDistinction:
      'Buddhadasa explicitly praised a benevolent "dharmic dictator" over parliamentary democracy, drawing sharp democratic critique from Sulak Sivaraksa.',
    primarySourceDisproof: 'Buddhadasa Bhikkhu, Dhammic Socialism (1986).',
    quickDiagnosticTest: 'Check how Buddhadasa treats multi-party parliaments vs. Aśokan moral autocracy.',
    argueToExposeIt: 'Acknowledge both his brilliant economic critique and his problematic political paternalism.',
  },
  {
    id: 'dist-sarvodaya-gandhi-copy',
    trapName: 'Reducing Sarvodaya to Pure Gandhian Hinduism',
    subfield: 'sarvodaya-shramadana',
    severity: 'Classic',
    confusedPair: 'Gandhi’s Sarvodaya vs. Ariyaratne’s Buddhist Sarvodaya Shramadana',
    whySmartLearnersFallForIt:
      'Ariyaratne borrowed the Sanskrit term "Sarvodaya" from Gandhi.',
    exactDistinction:
      'Ariyaratne thoroughly re-anchored Sarvodaya in Theravāda Buddhist categories: brahmavihāras, four saṅgaha-vatthus, and non-theistic awakening.',
    primarySourceDisproof: 'A. T. Ariyaratne, Collected Works (1978); George Bond (2004).',
    quickDiagnosticTest: 'Are the movement’s core texts grounded in the Bhagavad Gītā or the Pāli brahmavihāras and DN 31?',
    argueToExposeIt: 'Show how Ariyaratne adapted the word while substituting Buddhist social doctrine.',
  },
  {
    id: 'dist-sarvodaya-monastic-only',
    trapName: 'Mistaking Sarvodaya for a Monastic-Only Movement',
    subfield: 'sarvodaya-shramadana',
    severity: 'Classic',
    confusedPair: 'Traditional Sri Lankan monastic merit-ritual vs. Sarvodaya’s lay-led village awakening',
    whySmartLearnersFallForIt:
      'Monks often bless Sarvodaya events.',
    exactDistinction:
      'Sarvodaya was founded by a lay schoolteacher (Ariyaratne) and empowers lay villagers, youth, and women as primary agents of social awakening.',
    primarySourceDisproof: 'Joanna Macy, Dharma and Development (1983).',
    quickDiagnosticTest: 'Who leads shramadana camps and village councils? Lay villagers, alongside supportive monks.',
    argueToExposeIt: 'Note that Sarvodaya exemplifies Protestant-Buddhist lay empowerment.',
  },
  {
    id: 'dist-active-hope-optimism',
    trapName: 'Conflating Joanna Macy’s Active Hope with Naive Optimism',
    subfield: 'eco-dharma-deep-ecology',
    severity: 'Subtle',
    confusedPair: 'Active Hope (relational participation) vs. Passive optimism ("everything will work out")',
    whySmartLearnersFallForIt:
      'The word "Hope" in everyday English usually means predicting a happy outcome.',
    exactDistinction:
      'Macy explicitly defines Active Hope as choosing a clear intention and acting within open causal webs even when outcomes look grim.',
    primarySourceDisproof: 'Joanna Macy & Chris Johnstone, Active Hope (2012).',
    quickDiagnosticTest: 'Does the practice depend on a rosy forecast? If yes, it is passive optimism, not Active Hope.',
    argueToExposeIt: 'Quote Macy’s distinction between "hope as a feeling about odds" and "hope as a practice."',
  },
  {
    id: 'dist-harris-total-nihilism',
    trapName: 'Over-Reading Ian Harris as Claiming Buddhism Endorses Ecocide',
    subfield: 'eco-dharma-deep-ecology',
    severity: 'Lethal',
    confusedPair: 'Early Buddhism lacking modern ecological telos vs. Buddhism approving environmental destruction',
    whySmartLearnersFallForIt:
      'When Harris says early Buddhism is "not environmentalist," readers jump to the opposite extreme.',
    exactDistinction:
      'Harris argues early texts aim to transcend saṃsāra rather than preserve ecosystems as ultimate goods, while acknowledging Buddhist non-greed and ahiṃsā.',
    primarySourceDisproof: 'Ian Harris, "How Environmentalist is Buddhism?" (1991); Lambert Schmithausen (1991).',
    quickDiagnosticTest: 'Does Harris say the Buddha endorsed greed and pollution? No—he critiques anachronistic modern projection.',
    argueToExposeIt: 'Pair Harris with Schmithausen’s analysis of Pācittiya 11 to maintain precision.',
  },
  {
    id: 'dist-tree-ordination-animism',
    trapName: 'Reducing Thai Tree Ordination to Pre-Buddhist Animism',
    subfield: 'eco-dharma-deep-ecology',
    severity: 'Subtle',
    confusedPair: 'Buat ton mai (symbolic monastic-ecological ritual) vs. Literal tree-spirit worship',
    whySmartLearnersFallForIt:
      'Wrapping robes on trees looks like folk spirit-veneration.',
    exactDistinction:
      'Ecology monks intentionally deploy Buddhist ordination symbolism to dramatize interdependence and deter commercial loggers, explicitly teaching Dhamma conservation.',
    primarySourceDisproof: 'Susan M. Darlington, The Ordination of a Tree (2012).',
    quickDiagnosticTest: 'Do ecology monks believe the tree becomes a literal bhikkhu? No—it is a public moral boundary.',
    argueToExposeIt: 'Explain how rural Thai monks creatively bridge local reverence and Buddhist eco-ethics.',
  },
  {
    id: 'dist-upaya-blank-check',
    trapName: 'Treating Upāyakauśalya as a Blank Check for State Violence',
    subfield: 'war-violence-complicity',
    severity: 'Lethal',
    confusedPair: 'Captain Mahākaruṇā’s tragic self-sacrifice vs. Institutionalized military killing',
    whySmartLearnersFallForIt:
      'Both invoke "killing one to save many."',
    exactDistinction:
      'The Upāyakauśalya Sūtra requires direct omniscience-like certainty, zero hatred, and personal acceptance of hell-karma; state militaries strip away these safeguards.',
    primarySourceDisproof: 'Upāyakauśalya Sūtra vs. Brian Victoria, Zen at War (1997).',
    quickDiagnosticTest: 'Does the actor accept personal hell-consequences out of sorrow, or glorify soldiers as karma-free heroes?',
    argueToExposeIt: 'Show how wartime Zen inverted a tragic bodhisattva dilemma into triumphant nationalism.',
  },
  {
    id: 'dist-asoka-vs-mahavamsa',
    trapName: 'Conflating Emperor Aśoka’s Kalinga Remorse with Mahāvaṃsa 25',
    subfield: 'war-violence-complicity',
    severity: 'Subtle',
    confusedPair: 'Aśoka’s Rock Edict 13 repentance vs. Dutthagāmaṇī’s arahant consolation',
    whySmartLearnersFallForIt:
      'Both are famous ancient Buddhist royal narratives involving bloody conquest.',
    exactDistinction:
      'Aśoka publicly repented of the Kalinga slaughter and renounced aggressive conquest; Mahāvaṃsa 25’s arahants minimized Dutthagāmaṇī’s guilt by devaluing non-Buddhists.',
    primarySourceDisproof: 'Aśoka’s Major Rock Edict 13 vs. Mahāvaṃsa Ch. 25.',
    quickDiagnosticTest: 'Did the text mourn all human casualties equally (Aśoka) or count believers as "one and a half humans" (Mahāvaṃsa)?',
    argueToExposeIt: 'Place the two texts side by side to show divergent royal Buddhist legacies.',
  },
  {
    id: 'dist-yodhajiiva-omission',
    trapName: 'Ignoring SN 42.3 When Claiming Buddhism Has No Anti-War Canon',
    subfield: 'war-violence-complicity',
    severity: 'Classic',
    confusedPair: 'Nikāya condemnation of warrior-heaven myths vs. Later martial accommodations',
    whySmartLearnersFallForIt:
      'After reading Zen at War, learners sometimes assume Buddhist scriptures lack explicit anti-soldier teachings.',
    exactDistinction:
      'The Yodhājīva Sutta (SN 42.3) explicitly rejects the belief that dying in battle leads to heaven, diagnosing the warrior’s murderous cetanā as leading to woeful rebirth.',
    primarySourceDisproof: 'Saṃyutta Nikāya 42.3 (Yodhājīva Sutta).',
    quickDiagnosticTest: 'Cite SN 42.3 directly whenever someone claims wartime Zen had no canonical contradiction.',
    argueToExposeIt: 'Show that wartime Zen ideologues had to ignore or override explicit Nikāya suttas.',
  },
  {
    id: 'dist-garudhamma-unanimous',
    trapName: 'Assuming All Vinaya Schools Agree Word-for-Word on Garudhammas',
    subfield: 'bhikkhuni-gender-ethics',
    severity: 'Lethal',
    confusedPair: 'Pāli Cullavagga X narrative vs. Unanimous pre-sectarian Vinaya history',
    whySmartLearnersFallForIt:
      'Traditionalists present the Eight Garudhammas as an uncontested, seamless historical decree.',
    exactDistinction:
      'Bhikkhu Anālayo’s comparison of Pāli, Dharmaguptaka, Mahīśāsaka, Sarvāstivāda, and Mūlasarvāstivāda Vinayas reveals chronological seams and variations pointing to later redaction.',
    primarySourceDisproof: 'Bhikkhu Anālayo, The Foundation History of the Nuns’ Order (2016).',
    quickDiagnosticTest: 'Have all five Vinaya versions been compared, or is only the Pāli text being treated as sole witness?',
    argueToExposeIt: 'Highlight Mahāpajāpatī’s own recorded questioning of the seniority rule across Vinaya parallels.',
  },
  {
    id: 'dist-feminist-anti-monastic',
    trapName: 'Equating Buddhist Gender Reform with Secular Anti-Monasticism',
    subfield: 'bhikkhuni-gender-ethics',
    severity: 'Classic',
    confusedPair: 'Bhikkhunī restoration (Sakyadhita, Dhammanandā) vs. Rejecting monasticism',
    whySmartLearnersFallForIt:
      'Western secular critiques often view all religious robes and vows as patriarchal.',
    exactDistinction:
      'Sakyadhita and Asian nuns’ movements fight specifically for full monastic Vinaya ordination (upasampadā), viewing the fourfold Saṅgha as essential to women’s dignity and spiritual authority.',
    primarySourceDisproof: 'Karma Lekshe Tsomo, Innovative Buddhist Women (2000).',
    quickDiagnosticTest: 'Are reformers abandoning the Vinaya or demanding equal access to full Vinaya ordination?',
    argueToExposeIt: 'Point to the 1998 Bodh Gaya and Dambulla dual-Saṅgha ceremonies.',
  },
];
