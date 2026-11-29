import type {
  CoreConcept,
  LexiconEntry,
  SubfieldOverview,
} from '../../../types/philosophy';

export const addedPrimarySources: string[] = [
  'Thich Nhat Hanh, The Miracle of Mindfulness (1975) & Being Peace (1987)',
  'Sulak Sivaraksa, Siam in Crisis (1980) & Conflict, Culture, Change (2005)',
  'Buddhadasa Bhikkhu, Heartwood of the Bodhi Tree & Paticcasamuppada: Practical Dependent Origination (1986)',
  'Joanna Macy, Dharma and Development: Religion as Resource in the Sarvodaya Self-Help Movement (1983)',
  'George D. Bond, Buddhism at Work: Community Development, Social Empowerment and the Sarvodaya Movement (2004)',
  'Lambert Schmithausen, Buddhism and Nature (1991) & The Problem of the Sentience of Plants in Earliest Buddhism (1991)',
  'Stephanie Kaza & Kenneth Kraft (eds.), Dharma Rain: Sources of Buddhist Environmentalism (2000)',
  'Tessa J. Bartholomeusz, In Defense of Dharma: Just-War Ideology in Buddhist Sri Lanka (2002)',
  'Michael Jerryson, Buddhist Fury: Religion and Violence in Southern Thailand (2011)',
  'Bhikkhu Anālayo, The Foundation History of the Nuns’ Order (2016) & Rita M. Gross, Buddhism After Patriarchy (1993)',
];

export const subfields: SubfieldOverview[] = [
  {
    id: 'interbeing-tiep-hien',
    name: 'Thich Nhat Hanh & Order of Interbeing',
    summary:
      'Explores Thich Nhat Hanh’s wartime Vietnamese Thiền synthesis—coining "Engaged Buddhism," founding the Order of Interbeing (Tiếp Hiện) with its Fourteen Mindfulness Trainings, and articulating interbeing (tương tức) as a non-dual ethics of compassion.',
    coreTension:
      'Preserving contemplative non-duality and refusal to demonize opponents while confronting violent war machines and systemic injustice.',
    whyOftenOverlooked:
      'Popular Western audiences often reduce Thich Nhat Hanh to gentle mindfulness aphorisms, forgetting that Tiếp Hiện was forged amid bombing campaigns, exile, and radical political non-alignment.',
  },
  {
    id: 'structural-dukkha-sulak',
    name: 'Sulak Sivaraksa & Structural Dukkha',
    summary:
      'Examines how Thai social critic Sulak Sivaraksa and INEB translate the Three Poisons (lobha, dosa, moha) into a macro-sociological critique of consumer capitalism, militarism, GNP-driven developmentalism, and state-co-opted "capital-B Buddhism."',
    coreTension:
      'Addressing structural injustice and state authoritarianism without turning Buddhism into an angry partisan ideology.',
    whyOftenOverlooked:
      'Mainstream Buddhist studies frequently separates individual soteriology from political economy, overlooking how Asian public intellectuals diagnose corporate and state structures as karmic engines of dukkha.',
  },
  {
    id: 'dhammic-socialism',
    name: 'Buddhadasa Bhikkhu’s Dhammic Socialism',
    summary:
      'Investigates Buddhadasa Bhikkhu’s Thai Theravāda reform at Suan Mokkh, grounding non-hoarding social ethics in idappaccayatā (specific conditionality), everyday suññatā (emptiness of "I" and "mine"), and phasa tham (Dhamma language).',
    coreTension:
      'Reconciling Buddhadasa’s nature-based anti-capitalist interdependence with his controversial paternalistic appeal to a benevolent "dharmic dictator."',
    whyOftenOverlooked:
      'Cold War labels led outsiders to misread Dhammic Socialism as either Marxist infiltration or apolitical monasticism, missing its distinctively Theravāda philosophical architecture.',
  },
  {
    id: 'sarvodaya-shramadana',
    name: 'A. T. Ariyaratne & Sarvodaya Shramadana',
    summary:
      'Analyzes Sri Lanka’s largest grassroots Buddhist development movement, turning village labor camps (shramadana) into collective practice of the brahmavihāras and four saṅgaha-vatthus to secure Ten Basic Human Needs.',
    coreTension:
      'Maintaining decentralized, non-sectarian village awakening amid international NGO donor bureaucracy and Sri Lanka’s Sinhala-Tamil ethnic conflict.',
    whyOftenOverlooked:
      'Western philosophy curricula rarely study South Asian grassroots development movements as rigorous ethical laboratories.',
  },
  {
    id: 'eco-dharma-deep-ecology',
    name: 'Eco-Dharma & Deep Ecology',
    summary:
      'Maps the constructive ecological syntheses of Joanna Macy (systems theory, ecological self, Active Hope) and David Loy (anattā-lack and consumerism) alongside the philological critiques of Ian Harris and Lambert Schmithausen.',
    coreTension:
      'Constructing a philosophically urgent Buddhist response to climate collapse without committing historical anachronism ("eco-apologetics") against early renunciant canons.',
    whyOftenOverlooked:
      'Popular eco-Buddhism often cites romanticized quotes without engaging Ian Harris’s razor-sharp textual challenge regarding saṃsāric impermanence.',
  },
  {
    id: 'war-violence-complicity',
    name: 'War, Violence & Imperial Complicity',
    summary:
      'Confronts the historical reality of Buddhist-justified violence—from Brian Victoria’s Zen at War and issatsu tashō to Mahāvaṃsa Chapter 25, Upāyakauśalya casuistry, and Michael Jerryson’s study of Southern Thai "military monks."',
    coreTension:
      'Explaining how a tradition anchored in the First Precept and the Kakacūpama Sutta repeatedly generated casuistic loopholes for state warfare.',
    whyOftenOverlooked:
      'Romantic Orientalism portrays Buddhism as uniquely immune to religious violence, leaving practitioners unprepared for how non-duality can be weaponized.',
  },
  {
    id: 'bhikkhuni-gender-ethics',
    name: 'Bhikkhunī Ordination & Gender Ethics',
    summary:
      'Examines the tension between soteriological equality (Cullavagga X.1, Therīgāthā, Somā Sutta) and institutional subordination (Eight Garudhammas), as well as the modern Sakyadhita movement and Bhikkhu Anālayo’s comparative Vinaya restoration arguments.',
    coreTension:
      'Navigating strict legalistic Vinaya quorum rules (dual-Saṅgha ordination) when historical extinction of the Theravāda nuns’ lineage collides with the Buddha’s affirmation of women’s equal awakening.',
    whyOftenOverlooked:
      'Male-dominated monastic histories and secular feminist dismissals both overlook the sophisticated comparative Vinaya philology driving contemporary nuns’ restoration.',
  },
];

export const addedLexicon: LexiconEntry[] = [
  {
    term: 'SYSS (School of Youth for Social Service)',
    transliteration: 'Trường Thanh niên Phụng sự Xã hội',
    tradition: 'Vietnamese Engaged Buddhism',
    meaning:
      'Non-partisan relief organization founded by Thich Nhat Hanh in Saigon in 1964 to rebuild bombed villages, run clinics, and teach literacy during the Vietnam War.',
    source: 'Thich Nhat Hanh, Vietnam: Lotus in a Sea of Fire (1967)',
    contrastTerm: 'Partisan war mobilization',
    teachingCue: 'Note that SYSS workers endured assassinations and bombings by both sides because they refused ideological alignment.',
  },
  {
    term: 'Sammā-ājīva',
    transliteration: 'सम्मा-आजीव (Pāli) / Samyag-ājīva (Skt.)',
    tradition: 'Early Buddhism / Engaged Economics',
    meaning:
      'Right Livelihood—the fifth factor of the Noble Eightfold Path, forbidding trades in weapons, living beings, meat, intoxicants, and poisons; mobilized by Engaged Buddhists against war industries and ecocide.',
    source: 'Aṅguttara Nikāya 5.177 (Vaṇijjā Sutta)',
    contrastTerm: 'Value-neutral market labor',
    teachingCue: 'Show how AN 5.177 provides a direct canonical anchor for modern ethical supply-chain critiques.',
  },
  {
    term: 'Capital-B Buddhism vs. small-b buddhism',
    transliteration: 'Institutional vs. Liberative Dhamma',
    tradition: 'Sulak Sivaraksa / Thai Engaged Buddhism',
    meaning:
      'Sulak’s heuristic distinguishing state-co-opted, hierarchical, ritualized religion ("Buddhism") from humble, egalitarian, socially liberating Dharma practice ("buddhism").',
    source: 'Sulak Sivaraksa, Seeds of Peace (1992)',
    contrastTerm: 'Uncritical sangha nationalism',
    teachingCue: 'Use this pair to explain how Sulak critiques corrupt clerics while remaining a devout Buddhist.',
  },
  {
    term: 'INEB',
    transliteration: 'International Network of Engaged Buddhists',
    tradition: 'Cross-Sectarian Engaged Buddhism',
    meaning:
      'Global network co-founded in 1989 by Sulak Sivaraksa with patrons Buddhadasa, Thich Nhat Hanh, and the Dalai Lama to coordinate Buddhist human rights, ecology, and peace work.',
    source: 'INEB Founding Charter (1989)',
    contrastTerm: 'Isolated national sanghas',
    teachingCue: 'Highlight INEB as the institutional bridge connecting Asian and Western Engaged Buddhists.',
  },
  {
    term: 'Phasa Khon / Phasa Tham',
    transliteration: 'ภาษาคน / ภาษาธรรม (Thai)',
    tradition: 'Buddhadasa Bhikkhu (Suan Mokkh)',
    meaning:
      '"Human/everyday language" (literal, conventional speech) vs. "Dhamma language" (deep psychological/spiritual meaning); used by Buddhadasa to demythologize heaven, hell, and rebirth into immediate ethical realities.',
    source: 'Buddhadasa Bhikkhu, Heartwood of the Bodhi Tree',
    contrastTerm: 'Superstitious literalism',
    teachingCue: 'Contrast "hell as a subterranean realm after death" (phasa khon) with "hell as burning hatred right now" (phasa tham).',
  },
  {
    term: 'Jit Wang',
    transliteration: 'จิตว่าง (Thai) / Free or Void Mind',
    tradition: 'Buddhadasa Bhikkhu',
    meaning:
      'A mind empty of ego-clinging ("I" and "mine"), enabling vigorous, selfless civic and manual work without burnout or possessiveness.',
    source: 'Buddhadasa Bhikkhu, Working with an Empty Mind',
    contrastTerm: 'Blank-mind torpor (thīna-middha)',
    teachingCue: 'Clarify that jit wang is active freedom from ego, not spaced-out passivity.',
  },
  {
    term: 'Saṅgaha-vatthu',
    transliteration: 'संगह-वत्थु (Pāli) / Bases of Social Solidarity',
    tradition: 'Pāli Nikāyas / Sarvodaya Shramadana',
    meaning:
      'Four classical principles of communal harmony: dāna (generosity), piyavacana (kindly speech), atthacariyā (beneficial action), and samānattatā (impartial equality).',
    source: 'Dīgha Nikāya 31 (Sigālovāda Sutta); A. T. Ariyaratne',
    contrastTerm: 'Atomistic individualism',
    teachingCue: 'Show how Ariyaratne turned these four ancient lay virtues into village development methodology.',
  },
  {
    term: 'Dasa Mula Avashyata',
    transliteration: 'Ten Basic Human Needs (Sinhala)',
    tradition: 'Sarvodaya Shramadana',
    meaning:
      'Ariyaratne’s holistic village metric encompassing clean environment, water, clothing, food, housing, health care, communication, energy, education, and spiritual/cultural needs.',
    source: 'A. T. Ariyaratne, Sarvodaya Concept Papers',
    contrastTerm: 'Purely monetary poverty lines',
    teachingCue: 'Note how spiritual/cultural needs sit alongside clean water and housing as non-negotiable basics.',
  },
  {
    term: 'Active Hope',
    transliteration: 'Relational Praxis (Joanna Macy)',
    tradition: 'Eco-Dharma / Systems Theory',
    meaning:
      'A practice of moving from ecological grief into clear-eyed participation in healing the world, grounded in mutual causality rather than passive optimism about guaranteed outcomes.',
    source: 'Joanna Macy & Chris Johnstone, Active Hope (2012)',
    contrastTerm: 'Passive optimism / Climate fatalism',
    teachingCue: 'Distinguish "having hope" (passive wish) from "practicing Active Hope" (choosing our role in causal webs).',
  },
  {
    term: 'Eco-Apologetics',
    transliteration: 'Anachronistic Environmental Projection',
    tradition: 'Critical Buddhist Studies (Ian Harris)',
    meaning:
      'Ian Harris’s term for uncritically projecting modern Western Deep Ecology or conservation biology onto ancient Buddhist texts that actually treat saṃsāra as dukkha.',
    source: 'Ian Harris, "How Environmentalist is Buddhism?" (1991)',
    contrastTerm: 'Historically grounded constructive Eco-Dharma',
    teachingCue: 'Use this term to teach students intellectual honesty when reading ancient scriptures.',
  },
  {
    term: 'Bhūtagāma',
    transliteration: 'भूतगाम (Pāli) / Living Vegetation',
    tradition: 'Pāli Vinaya (Pācittiya 11)',
    meaning:
      'The Vinaya category of living plants and seeds, which fully ordained monastics are forbidden from cutting or damaging without due cause.',
    source: 'Vinaya Piṭaka, Suttavibhaṅga Pācittiya 11; Lambert Schmithausen',
    contrastTerm: 'Unrestricted resource extraction',
    teachingCue: 'Cite Pācittiya 11 as concrete canonical evidence against claiming early Buddhism ignored plant life.',
  },
  {
    term: 'Buat Ton Mai',
    transliteration: 'บวชต้นไม้ (Thai) / Tree Ordination',
    tradition: 'Thai Ecology Monks (Phra Nak Anuraksa)',
    meaning:
      'A contemporary ritual innovation wrapping saffron monastic robes around threatened old-growth trees to invoke moral reverence and deter illegal logging.',
    source: 'Susan Darlington, The Ordination of a Tree (2012)',
    contrastTerm: 'Commercial forest clearing',
    teachingCue: 'Illustrate how ritual symbolism adapts creatively to modern ecological crises.',
  },
  {
    term: 'Mushin',
    transliteration: '無心 (Japanese) / No-Mind',
    tradition: 'Zen Buddhism / Co-opted by Imperial Zen',
    meaning:
      'Spontaneous, unselfconscious awareness free of dualistic calculation—authentic in Zen art/meditation, yet weaponized by wartime Zen masters to demand unthinking military obedience.',
    source: 'Brian Daizen Victoria, Zen at War (1997)',
    contrastTerm: 'Critical moral discernment (paññā + sīla)',
    teachingCue: 'Warn that "no-mind" without ethical precepts can become blind obedience to authority.',
  },
  {
    term: 'Kokutai',
    transliteration: '国体 (Japanese) / National Polity',
    tradition: 'State Shintō / Meiji–Shōwa Imperial Ideology',
    meaning:
      'The divine, family-state ideology centered on the Japanese Emperor, to which wartime Buddhist institutions subordinated the Dharma.',
    source: 'Brian Daizen Victoria, Zen at War (1997)',
    contrastTerm: 'Supranational Dharma universality',
    teachingCue: 'Show how Buddhist institutions accommodated kokutai after Meiji anti-Buddhist persecution.',
  },
  {
    term: 'Thahan Phra',
    transliteration: 'ทหารพระ (Thai) / Military Monks',
    tradition: 'Southern Thai Counterinsurgency',
    meaning:
      'Covertly armed Thai soldiers temporarily ordained into the monkhood to guard Buddhist temples in conflict zones, violating Vinaya prohibitions on weapons.',
    source: 'Michael Jerryson, Buddhist Fury (2011)',
    contrastTerm: 'Vinaya non-possession of weapons',
    teachingCue: 'Use Jerryson’s fieldwork to show that Buddhist state-militarism is a contemporary, not merely historical, issue.',
  },
  {
    term: 'Upāyakauśalya',
    transliteration: 'उपायकौशल्य (Skt.) / Skill in Means',
    tradition: 'Mahāyāna Ethics',
    meaning:
      'Pedagogical and ethical flexibility whereby a bodhisattva adapts teachings or—in extreme narrative dilemmas—breaks lesser rules out of pure compassion while accepting karmic risk.',
    source: 'Upāyakauśalya Sūtra',
    contrastTerm: 'Rigid rule-fetishism / Antinomian license',
    teachingCue: 'Emphasize the strict conditions: zero self-interest, total compassion, and willingness to bear karmic cost.',
  },
  {
    term: 'Therīgāthā',
    transliteration: 'थेरीगाथा (Pāli) / Verses of the Elder Nuns',
    tradition: 'Khuddaka Nikāya (Pāli Canon)',
    meaning:
      'The earliest extant anthology of women’s spiritual poetry in world literature, recording the struggles and arahantship declarations of early bhikkhunīs.',
    source: 'Khuddaka Nikāya, Therīgāthā',
    contrastTerm: 'Androcentric monastic erasure',
    teachingCue: 'Point to the Therīgāthā as irrefutable canonical proof of women’s early leadership and awakening.',
  },
  {
    term: 'Sakyadhita',
    transliteration: 'शाक्यधीता (Pāli/Skt.) / Daughters of the Buddha',
    tradition: 'Global Buddhist Women’s Movement',
    meaning:
      'International association founded in Bodh Gaya in 1987 to advance Buddhist women’s education, research, and full bhikkhunī ordination worldwide.',
    source: 'Karma Lekshe Tsomo, Sakyadhita (1987)',
    contrastTerm: 'Unchallenged institutional patriarchy',
    teachingCue: 'Highlight Sakyadhita’s cross-traditional alliance across Theravāda, Tibetan, and East Asian nuns.',
  },
  {
    term: 'Dual-Saṅgha Ordination',
    transliteration: 'Ubhayato-saṅgha Upasampadā (Pāli)',
    tradition: 'Vinaya Piṭaka (Cullavagga X)',
    meaning:
      'The Vinaya procedure requiring a female candidate to be ordained first by a quorum of bhikkhunīs and then confirmed by a quorum of bhikkhus.',
    source: 'Vinaya Piṭaka, Cullavagga X.17; Bhikkhu Anālayo (2016)',
    contrastTerm: 'Single-Saṅgha ordination (Cullavagga X.2)',
    teachingCue: 'Explain how this quorum rule became the technical bottleneck after Theravāda nuns’ lineages died out.',
  },
];

export const addedConcepts: CoreConcept[] = [
  {
    id: 'eb-10',
    name: 'School of Youth for Social Service (SYSS)',
    tier: 'Basic',
    subfield: 'interbeing-tiep-hien',
    definition:
      'The grassroots non-partisan relief corps founded by Thich Nhat Hanh in Saigon (1964) where young Buddhist monastics and lay volunteers rebuilt bombed villages and ran clinics under active war fire.',
    intuitiveAnalogy:
      'A monastic Peace Corps operating directly between two firing lines, refusing to carry weapons for either side.',
    mechanism:
      'Trained volunteers to combine daily mindfulness practice with practical rural medicine, education, and reconstruction, embodying non-alignment in the Cold War proxy conflict.',
    nuanceAndEdgeCases:
      'Both South Vietnamese anti-communists and Viet Cong cadres suspected SYSS of serving the enemy; several SYSS workers were assassinated, testing their vow of non-retaliation.',
    argueAndTeachPlaybook:
      'Cite SYSS to prove Engaged Buddhism was born in lethal wartime sacrifice, not comfortable suburban seminar rooms.',
    linkedConceptIds: ['eb-01', 'eb-03'],
    linkedSuiteIds: ['buddhist-modernism-reform'],
    primarySource: 'Thich Nhat Hanh, Vietnam: Lotus in a Sea of Fire (1967)',
    recallAnchor: '1964 Saigon relief corps: non-aligned service under fire.',
  },
  {
    id: 'eb-11',
    name: 'Non-Duality of Means and Ends ("Peace Is the Way")',
    tier: 'Basic',
    subfield: 'interbeing-tiep-hien',
    definition:
      'Thich Nhat Hanh’s principle that the emotional and ethical quality of activist methods already shapes the outcome; violent or hateful means cannot produce a peaceful society.',
    intuitiveAnalogy:
      'You cannot grow apple trees by planting thorn seeds, no matter how loudly you declare the orchard is for peace.',
    mechanism:
      'Applies causal conditionality (hetu-paccaya) to social change: anger and dehumanization plant seeds of future retaliation, whereas mindful speech and deep listening transform adversaries.',
    nuanceAndEdgeCases:
      'Does not mean avoiding confrontation with injustice; Plum Village engaged in vigorous peace advocacy and civil disobedience while maintaining emotional discipline.',
    argueAndTeachPlaybook:
      'Use this to critique burnout and toxic polarization inside modern activist movements.',
    linkedConceptIds: ['eb-01', 'eb-02'],
    linkedSuiteIds: ['early-buddhist-praxis'],
    primarySource: 'Thich Nhat Hanh, Being Peace (1987)',
    recallAnchor: 'No way to peace; peace IS the way.',
  },
  {
    id: 'eb-12',
    name: 'Deep Listening & Loving Speech (Training 4 & 12)',
    tier: 'Intermediate',
    subfield: 'interbeing-tiep-hien',
    definition:
      'Communicative practices in the Order of Interbeing designed to de-escalate conflict by listening without interrupting or judging until the other’s suffering is understood.',
    intuitiveAnalogy:
      'Acting as a clear mirror for someone’s pain before attempting to correct their factual errors.',
    mechanism:
      'Grounded in the bodhisattva Avalokiteśvara ("one who hears the cries of the world"), deep listening weakens defensive ego-armor and reveals hidden structural fears behind ideological hostility.',
    nuanceAndEdgeCases:
      'Deep listening is not passive agreement; once the speaker feels heard, loving speech can deliver firm, honest ethical feedback without cruelty.',
    argueAndTeachPlaybook:
      'Model a two-minute deep listening exercise in class to demonstrate how Buddhist epistemology transforms conflict resolution.',
    linkedConceptIds: ['eb-03', 'eb-11'],
    linkedSuiteIds: ['prajnaparamita-mahayana'],
    primarySource: 'Thich Nhat Hanh, Interbeing (1987)',
    recallAnchor: 'Avalokiteśvara praxis: listen first to disarm, speak truth without cruelty.',
  },
  {
    id: 'eb-13',
    name: 'The Raft Metaphor Applied to Engaged Ideology',
    tier: 'Advanced',
    subfield: 'interbeing-tiep-hien',
    definition:
      'Thich Nhat Hanh’s adaptation of the Alagaddūpama Sutta (MN 22) in Training 1 of Tiếp Hiện: even Buddhist doctrines and social theories are provisional rafts to cross suffering, never idols to cling to.',
    intuitiveAnalogy:
      'Carrying a heavy wooden boat on your head across dry land after crossing the river, or fighting other travelers over whose boat paint is sacred.',
    mechanism:
      'Prevents Engaged Buddhists from absolutizing political platforms or turning Dharma into sectarian tribalism.',
    nuanceAndEdgeCases:
      'Anti-dogmatism must not collapse into spineless relativism: you still need a sturdy raft while crossing the flood of war and ecological crisis.',
    argueAndTeachPlaybook:
      'Pair MN 22 with Training 1 to show direct continuity between early Pāli anti-dogmatism and 20th-century Engaged Buddhism.',
    linkedConceptIds: ['eb-03'],
    linkedSuiteIds: ['buddhavacana-nikayas'],
    primarySource: 'Majjhima Nikāya 22; Thich Nhat Hanh, Interbeing (1987)',
    recallAnchor: 'MN 22 → Training 1: use the raft, do not worship it.',
  },
  {
    id: 'eb-14',
    name: 'Non-Dual Solidarity ("Call Me by My True Names")',
    tier: 'Advanced',
    subfield: 'interbeing-tiep-hien',
    definition:
      'The contemplative discipline of recognizing one’s shared human and causal vulnerability with both victims and perpetrators of atrocity, dissolving self-righteous hatred.',
    intuitiveAnalogy:
      'A physician examining a contagious patient without despising the patient, while still isolating and treating the pathogen.',
    mechanism:
      'By tracing how poverty, trauma, and war conditioning produce perpetrators (like the sea pirate), the practitioner transforms vengeful dosa into fierce protective action for victims and rehabilitative compassion.',
    nuanceAndEdgeCases:
      'Critics warn this can be misread as excusing perpetrators; Thich Nhat Hanh insists causal understanding and legal accountability are fully compatible.',
    argueAndTeachPlaybook:
      'Always pair the poem’s pirate stanza with its refugee stanza to show it demands active protection, not passivity.',
    linkedConceptIds: ['eb-02', 'eb-11'],
    linkedSuiteIds: ['nagarjuna-madhyamaka'],
    primarySource: 'Thich Nhat Hanh, Call Me by My True Names (1993)',
    recallAnchor: 'Both refugee and pirate: causal insight without moral erasure.',
  },
  {
    id: 'eb-15',
    name: 'Small-b "buddhism" vs. Capital-B "Buddhism"',
    tier: 'Basic',
    subfield: 'structural-dukkha-sulak',
    definition:
      'Sulak Sivaraksa’s distinction between liberating, humble Dharma practice ("buddhism") and state-sanctioned, wealth-aligned institutional religion ("Buddhism").',
    intuitiveAnalogy:
      'Distinguishing the Hippocratic healing art from a corporate hospital lobby protecting pharmaceutical monopolies.',
    mechanism:
      'Exposes how royal patronage, nationalist rituals, and commercial merit-selling co-opt monastic hierarchies into legitimizing authoritarianism and inequality.',
    nuanceAndEdgeCases:
      'Sulak’s target is institutional corruption, not monasticism itself; he champions forest reformers like Buddhadasa.',
    argueAndTeachPlaybook:
      'Ask students to identify modern examples where religious institutions bless nationalist wars or consumer wealth.',
    linkedConceptIds: ['eb-04', 'eb-16'],
    linkedSuiteIds: ['buddhist-modernism-reform'],
    primarySource: 'Sulak Sivaraksa, Seeds of Peace (1992)',
    recallAnchor: 'Small-b = liberative Dharma; Capital-B = state-co-opted establishment.',
  },
  {
    id: 'eb-16',
    name: 'Critique of GNP & Developmentalism',
    tier: 'Intermediate',
    subfield: 'structural-dukkha-sulak',
    definition:
      'Sulak Sivaraksa’s argument that Western-exported "development" models measured by GNP/GDP equate endless material consumption with human progress, destroying local communities and ecosystems.',
    intuitiveAnalogy:
      'Measuring a family’s health by how much money they spend on hospital bills and junk food.',
    mechanism:
      'Shows that GNP treats clear-cut forests, arms sales, and toxic cleanup as economic positives while ignoring unpaid care work, spiritual peace, and biodiversity.',
    nuanceAndEdgeCases:
      'Sulak does not romanticize pre-modern poverty; he advocates "sufficiency economy" and Bhutan-style Gross National Happiness (GNH) metrics.',
    argueAndTeachPlaybook:
      'Contrast GDP growth curves with Bhutan’s four pillars of GNH in economics or ethics seminars.',
    linkedConceptIds: ['eb-04', 'eb-15'],
    linkedSuiteIds: ['ambedkar-navayana-liberation'],
    primarySource: 'Sulak Sivaraksa, Conflict, Culture, Change (2005)',
    recallAnchor: 'GNP counts greed and ecocide as growth; GNH measures holistic sufficiency.',
  },
  {
    id: 'eb-17',
    name: 'Structural Violence & Consumerism as Religion',
    tier: 'Intermediate',
    subfield: 'structural-dukkha-sulak',
    definition:
      'David Loy and Sulak Sivaraksa’s diagnosis that global consumerism functions as a rival religion—complete with temples (malls), clergy (advertisers), and a false soteriology (salvation through buying).',
    intuitiveAnalogy:
      'Trying to quench thirst by drinking salt water: every purchase temporarily soothes the ego’s lack while intensifying craving.',
    mechanism:
      'Institutionalized lobha turns citizens into perpetual consumers whose identity depends on commodities, locking societies into ecological overshoot and geopolitical resource wars.',
    nuanceAndEdgeCases:
      'Critics ask whether Buddhists can participate in modern markets at all; Engaged Buddhists point to Right Livelihood and cooperative/fair-trade alternatives.',
    argueAndTeachPlaybook:
      'Use Loy’s "Religion of the Market" thesis to show how Buddhist critique of taṇhā applies to advertising.',
    linkedConceptIds: ['eb-04', 'eb-29'],
    linkedSuiteIds: ['neuroscience-secular-ai-now'],
    primarySource: 'David R. Loy, The Great Awakening (2003); Sulak Sivaraksa, Seeds of Peace (1992)',
    recallAnchor: 'Consumerism = rival religion promising salvation via lobha.',
  },
  {
    id: 'eb-18',
    name: 'Corporate "McMindfulness" Critique',
    tier: 'Advanced',
    subfield: 'structural-dukkha-sulak',
    definition:
      'The critique (advanced by David Loy, Ronald Purser, and Sulak) that stripping mindfulness of ethical precepts and Right View turns it into a corporate tool for worker compliance.',
    intuitiveAnalogy:
      'Giving assembly-line workers noise-canceling headphones instead of fixing an unsafe factory.',
    mechanism:
      'Classical sammā-sati (Right Mindfulness) operates inseparably with sammā-diṭṭhi (Right View) and sammā-ājīva (Right Livelihood); isolated bare attention can just as easily optimize a sniper or a predatory trader.',
    nuanceAndEdgeCases:
      'Clinical mindfulness (MBSR) genuinely relieves patient pain; the critique targets institutional deployment that individualizes structural stress.',
    argueAndTeachPlaybook:
      'Distinguish clinical stress-reduction from ethical-structural liberation using the Eightfold Path.',
    linkedConceptIds: ['eb-04', 'eb-17'],
    linkedSuiteIds: ['neuroscience-secular-ai-now', 'early-buddhist-praxis'],
    primarySource: 'Ronald Purser, McMindfulness (2019); David R. Loy (2013)',
    recallAnchor: 'Mindfulness minus sīla and Right View = corporate pacification.',
  },
  {
    id: 'eb-19',
    name: 'Christopher Queen’s "Fourth Yāna" Debate',
    tier: 'Expert',
    subfield: 'structural-dukkha-sulak',
    definition:
      'The scholarly debate over whether Engaged Buddhism represents a historically novel "Fourth Yāna" (Navayāna) alongside Theravāda, Mahāyāna, and Vajrayāna, or an authentic retrieval of early Dhamma.',
    intuitiveAnalogy:
      'Asking whether modern constitutional democracy is a brand-new invention or the mature unfolding of ancient civic principles.',
    mechanism:
      'Christopher Queen emphasizes its unprecedented focus on structural/institutional sin and global activism; traditionalists and Asian practitioners (Thich Nhat Hanh, Sulak) stress continuity with the Buddha’s anti-caste, compassionate ministry.',
    nuanceAndEdgeCases:
      'Both views capture half the truth: the doctrinal roots (paṭiccasamuppāda, ahiṃsā) are ancient, while the sociological vocabulary ("structural violence," human rights) is distinctively modern.',
    argueAndTeachPlaybook:
      'Frame the debate as a classic hermeneutic tension between historical innovation and tradition-internal retrieval.',
    linkedConceptIds: ['eb-01', 'eb-04'],
    linkedSuiteIds: ['buddhist-modernism-reform', 'ambedkar-navayana-liberation'],
    primarySource: 'Christopher S. Queen, Engaged Buddhism in the West (2000)',
    recallAnchor: 'Novel Fourth Yāna (Queen) vs. faithful retrieval (Sulak/Thich Nhat Hanh).',
  },
  {
    id: 'eb-20',
    name: 'Idappaccayatā (Specific Conditionality) as Social Law',
    tier: 'Basic',
    subfield: 'dhammic-socialism',
    definition:
      'Buddhadasa Bhikkhu’s elevation of idappaccayatā ("when this exists, that comes to be") as the impersonal natural law governing both mental liberation and equitable social organization.',
    intuitiveAnalogy:
      'Gravity and ecology do not care about anyone’s ego; a society that ignores mutual dependence collapses just like a bridge built without physics.',
    mechanism:
      'Because no person produces wealth or knowledge alone, idappaccayatā dismantles the myth of absolute private entitlement and grounds mutual responsibility.',
    nuanceAndEdgeCases:
      'Buddhadasa treats idappaccayatā as non-theistic "God" in Dhamma language—an impersonal cosmic order replacing creator-deity ethics.',
    argueAndTeachPlaybook:
      'Show how MN 115’s formula of conditionality becomes a civic foundation without invoking divine command.',
    linkedConceptIds: ['eb-05', 'eb-21'],
    linkedSuiteIds: ['buddhavacana-nikayas'],
    primarySource: 'Buddhadasa Bhikkhu, Paticcasamuppada: Practical Dependent Origination (1986)',
    recallAnchor: 'Idappaccayatā = impersonal conditionality obligating mutual social care.',
  },
  {
    id: 'eb-21',
    name: 'Phasa Khon vs. Phasa Tham Hermeneutic',
    tier: 'Intermediate',
    subfield: 'dhammic-socialism',
    definition:
      'Buddhadasa’s two-level interpretive key distinguishing literal, folk-cosmological speech (phasa khon) from immediate psychological-ethical Dhamma meaning (phasa tham).',
    intuitiveAnalogy:
      'Reading "the sun rises" in everyday weather talk vs. understanding orbital mechanics in physics.',
    mechanism:
      'Reinterprets "birth," "hell," "heaven," and "Māra" as states of ego-clinging or freedom arising right now in daily work, politics, and economics.',
    nuanceAndEdgeCases:
      'Conservative Thai clerics accused Buddhadasa of undermining traditional merit-making and literal rebirth; he replied that phasa tham deepens rather than abolishes sīla.',
    argueAndTeachPlaybook:
      'Compare Buddhadasa’s phasa khon/tham with Nāgārjuna’s two truths (saṃvṛti/paramārtha).',
    linkedConceptIds: ['eb-05', 'eb-20'],
    linkedSuiteIds: ['nagarjuna-madhyamaka', 'theravada-abhidhamma'],
    primarySource: 'Buddhadasa Bhikkhu, Heartwood of the Bodhi Tree',
    recallAnchor: 'Phasa khon = literal folk speech; Phasa tham = immediate Dhamma reality.',
  },
  {
    id: 'eb-22',
    name: 'Everyday Suññatā & Jit Wang ("Free Mind")',
    tier: 'Intermediate',
    subfield: 'dhammic-socialism',
    definition:
      'Buddhadasa’s insistence that emptiness (suññatā of "I" and "mine") is not an esoteric monastic attainment but the practical freedom to work vigorously for society without selfish clinging.',
    intuitiveAnalogy:
      'A skilled carpenter who builds a community hall with total precision and care, without obsessing over applause or personal credit.',
    mechanism:
      'Anchored in the Pāli phrase suññaṃ attena vā attaniyena vā ("empty of self or anything belonging to self"), jit wang eliminates ego-friction, corruption, and hoarding.',
    nuanceAndEdgeCases:
      'Opposes the stereotype that emptiness induces laziness; for Buddhadasa, an empty mind works harder and cleaner than an ego-driven mind.',
    argueAndTeachPlaybook:
      'Use jit wang to refute the charge that Buddhist non-attachment destroys civic motivation.',
    linkedConceptIds: ['eb-05', 'eb-21'],
    linkedSuiteIds: ['early-buddhist-praxis', 'chan-and-zen-philosophy'],
    primarySource: 'Buddhadasa Bhikkhu, Heartwood of the Bodhi Tree',
    recallAnchor: 'Suññatā = acting vigorously without "I" and "mine."',
  },
  {
    id: 'eb-23',
    name: 'Single-Moment Paṭiccasamuppāda',
    tier: 'Advanced',
    subfield: 'dhammic-socialism',
    definition:
      'Buddhadasa’s controversial reading of the twelve links of dependent origination as arising and ceasing within a single psychological moment of craving, rather than strictly across three lifetimes.',
    intuitiveAnalogy:
      'Seeing a spark ignite dry grass in one second rather than waiting three generations to trace the fire.',
    mechanism:
      'By locating "birth" (jāti) and "suffering" (dukkha) in the moment ego-clinging ("I") arises, Buddhadasa empowers laypeople and activists to interrupt greed and anger immediately.',
    nuanceAndEdgeCases:
      'Put Buddhadasa in direct conflict with orthodox Visuddhimagga three-lifetime commentators (e.g., Bhikkhu P. A. Payutto’s nuanced defense of both readings).',
    argueAndTeachPlaybook:
      'Contrast Buddhaghosa’s three-lifetime model with Buddhadasa’s single-moment model to show how hermeneutics drives social urgency.',
    linkedConceptIds: ['eb-20', 'eb-21'],
    linkedSuiteIds: ['theravada-abhidhamma'],
    primarySource: 'Buddhadasa Bhikkhu, Paticcasamuppada: Practical Dependent Origination (1986)',
    recallAnchor: '12 links in one mind-moment → immediate diagnosis of ego-greed.',
  },
  {
    id: 'eb-24',
    name: 'The "Dharmic Dictator" Tension in Dhammic Socialism',
    tier: 'Expert',
    subfield: 'dhammic-socialism',
    definition:
      'Buddhadasa’s provocative claim that a morally awakened, selfless ruler ("dharmic dictator" on the Aśokan model) would serve collective welfare better than corrupt, lobby-driven liberal democracies.',
    intuitiveAnalogy:
      'Preferring a wise,incorruptible ship captain during a storm over a bickering committee bribed by cargo owners.',
    mechanism:
      'Reflects classical Theravāda Cakkavatti/Dhammarāja political theory prioritizing the ruler’s moral sīla over institutional checks and balances.',
    nuanceAndEdgeCases:
      'Sulak Sivaraksa and democratic Thai intellectuals sharply criticized this as dangerously naive toward modern military juntas who gladly claim "dharmic" legitimacy.',
    argueAndTeachPlaybook:
      'Use this as a case study in why classical royal-Dhamma ideals need modern constitutional safeguards.',
    linkedConceptIds: ['eb-05', 'eb-15'],
    linkedSuiteIds: ['buddhist-modernism-reform'],
    primarySource: 'Buddhadasa Bhikkhu, Dhammic Socialism (1986)',
    recallAnchor: 'Aśokan moral ideal vs. authoritarian abuse risk.',
  },
  {
    id: 'eb-25',
    name: 'Ten Basic Human Needs (Dasa Mula Avashyata)',
    tier: 'Basic',
    subfield: 'sarvodaya-shramadana',
    definition:
      'A. T. Ariyaratne’s holistic development framework defining minimum conditions for human dignity—spanning water, food, housing, health, education, and spiritual-cultural life.',
    intuitiveAnalogy:
      'A village wellness checklist that treats clean drinking water and cultural/spiritual dignity as equally essential.',
    mechanism:
      'Replaces abstract macroeconomic GDP targets with concrete, community-verified sufficiency goals in rural Sri Lankan villages.',
    nuanceAndEdgeCases:
      'Challenges both materialist Marxism (which ignores spiritual needs) and otherworldly asceticism (which ignores clean water and sanitation).',
    argueAndTeachPlaybook:
      'Compare Sarvodaya’s Ten Basic Needs with Amartya Sen’s Capabilities Approach.',
    linkedConceptIds: ['eb-06', 'eb-26'],
    linkedSuiteIds: ['ambedkar-navayana-liberation'],
    primarySource: 'A. T. Ariyaratne, Collected Works (1978)',
    recallAnchor: 'Material sufficiency + spiritual dignity = holistic village metric.',
  },
  {
    id: 'eb-26',
    name: 'Four Saṅgaha-vatthus in Village Praxis',
    tier: 'Intermediate',
    subfield: 'sarvodaya-shramadana',
    definition:
      'Sarvodaya’s operationalization of the four canonical bases of social solidarity—dāna (sharing), piyavacana (kind speech), atthacariyā (constructive service), and samānattatā (equality)—in shramadana camps.',
    intuitiveAnalogy:
      'Four structural pillars holding up a community bridge: shared resources, respectful dialogue, rolled-up sleeves, and sitting on the same mat.',
    mechanism:
      'Samānattatā ("equality/impartiality") directly subverts Sri Lankan caste and class hierarchies by having university students, monks, and low-caste villagers dig and eat together.',
    nuanceAndEdgeCases:
      'Translating samānattatā across deeply ingrained caste and ethnic divides required persistent leadership and faced local resistance.',
    argueAndTeachPlaybook:
      'Show how DN 31’s ancient lay social ethic was turned into an anti-caste rural development methodology.',
    linkedConceptIds: ['eb-06', 'eb-25'],
    linkedSuiteIds: ['buddhavacana-nikayas', 'ambedkar-navayana-liberation'],
    primarySource: 'Dīgha Nikāya 31; A. T. Ariyaratne, Collected Works',
    recallAnchor: 'Dāna, piyavacana, atthacariyā, samānattatā = Sarvodaya’s social engine.',
  },
  {
    id: 'eb-27',
    name: 'Concentric Awakening (Personal to Global)',
    tier: 'Intermediate',
    subfield: 'sarvodaya-shramadana',
    definition:
      'Ariyaratne’s model of sarvodaya ("awakening of all") as nested, mutually reinforcing circles: self-awakening, family, village, nation, and world.',
    intuitiveAnalogy:
      'Ripples expanding outward from a stone dropped in a pond, where outer ripples stabilize the center.',
    mechanism:
      'Refuses the false choice between "fix yourself first" and "fix society first": digging a village well diminishes personal ego while improving communal health.',
    nuanceAndEdgeCases:
      'During Sri Lanka’s civil war, scaling from village awakening to national peace walks exposed intense friction with Sinhala and Tamil militant nationalisms.',
    argueAndTeachPlaybook:
      'Contrast Ariyaratne’s concentric bodhi with solitary forest arahantship.',
    linkedConceptIds: ['eb-06', 'eb-28'],
    linkedSuiteIds: ['early-buddhist-praxis'],
    primarySource: 'A. T. Ariyaratne, Sarvodaya Concept Papers; Joanna Macy, Dharma and Development (1983)',
    recallAnchor: 'Personal → family → village → nation → world awakening.',
  },
  {
    id: 'eb-28',
    name: 'NGO Bureaucratization & Ethnic Conflict Friction',
    tier: 'Advanced',
    subfield: 'sarvodaya-shramadana',
    definition:
      'The sociological critique (George Bond, Richard Gombrich) analyzing how international donor funding and Sri Lanka’s civil war strained Sarvodaya’s grassroots spiritual idealism.',
    intuitiveAnalogy:
      'A nimble grassroots village guild growing into a massive foundation that must satisfy foreign auditors while navigating a warzone.',
    mechanism:
      'Large Western aid grants required professionalized accounting and measurable outputs, creating tension with spontaneous spiritual awakening, while Sinhala majoritarian politics pressured Sarvodaya’s non-sectarian peace stance.',
    nuanceAndEdgeCases:
      'Despite these pressures, Sarvodaya organized massive multi-ethnic peace meditations and village reconciliation programs.',
    argueAndTeachPlaybook:
      'Use Bond’s Buddhism at Work to teach realistic institutional sociology alongside normative Engaged philosophy.',
    linkedConceptIds: ['eb-06', 'eb-27'],
    linkedSuiteIds: ['buddhist-modernism-reform'],
    primarySource: 'George D. Bond, Buddhism at Work (2004); Gombrich & Obeyesekere, Buddhism Transformed (1988)',
    recallAnchor: 'Grassroots Dharma meets foreign NGO audits and ethno-nationalist war.',
  },
  {
    id: 'eb-29',
    name: 'Work That Reconnects & Active Hope',
    tier: 'Basic',
    subfield: 'eco-dharma-deep-ecology',
    definition:
      'Joanna Macy’s four-stage spiral (Coming from Gratitude, Honoring Our Pain for the World, Seeing with New Eyes, Going Forth) synthesizing systems theory and Buddhist pratītyasamutpāda.',
    intuitiveAnalogy:
      'Composting ecological grief and numbness into fertile soil for sustained, joyful planetary action.',
    mechanism:
      'Treats eco-despair not as clinical failure but as evidence of interconnectedness; shifting from ego-self to ecological self unlocks resilience without toxic optimism.',
    nuanceAndEdgeCases:
      'Some traditionalist Buddhists worry Macy psychologizes Dhamma; Macy explicitly credits Tibetan and Theravāda teachers for her mutual-causality framework.',
    argueAndTeachPlaybook:
      'Walk students through the four spiral stages to show how meditation and systems thinking reinforce each other.',
    linkedConceptIds: ['eb-07', 'eb-30'],
    linkedSuiteIds: ['neuroscience-secular-ai-now'],
    primarySource: 'Joanna Macy & Chris Johnstone, Active Hope (2012)',
    recallAnchor: 'Gratitude → Pain for the World → New Eyes → Going Forth.',
  },
  {
    id: 'eb-30',
    name: 'David Loy’s Institutional Anattā & Ecodharma',
    tier: 'Intermediate',
    subfield: 'eco-dharma-deep-ecology',
    definition:
      'David R. Loy’s synthesis arguing that unexamined non-self anxiety ("sense of lack") fuels consumerism and ecological destruction, requiring collective institutional transformation.',
    intuitiveAnalogy:
      'A phantom limb that society tries to soothe by buying endless shoes.',
    mechanism:
      'Connects individual śūnyatā/anattā insight with political economy: recognizing our groundlessness frees us from compulsive accumulation and mobilizes "bodhisattva" systemic action for climate justice.',
    nuanceAndEdgeCases:
      'Loy explicitly accepts Ian Harris’s historical caution—acknowledging that Eco-Dharma is a creative, necessary modern development rather than ancient literalism.',
    argueAndTeachPlaybook:
      'Pair Loy’s Ecodharma with Harris’s critique to show how constructive Eco-Dharma matures after absorbing philological skepticism.',
    linkedConceptIds: ['eb-07', 'eb-17', 'eb-31'],
    linkedSuiteIds: ['nagarjuna-madhyamaka'],
    primarySource: 'David R. Loy, Ecodharma: Buddhist Teachings for the Ecological Crisis (2018)',
    recallAnchor: 'Anattā anxiety ("lack") → consumerist overshoot → systemic Ecodharma.',
  },
  {
    id: 'eb-31',
    name: 'Ian Harris’s Eco-Apologetics Critique',
    tier: 'Advanced',
    subfield: 'eco-dharma-deep-ecology',
    definition:
      'Ian Harris’s influential historical-textual critique arguing that early Pāli Buddhism lacks a teleological preservationist ethic because it views conditioned nature as impermanent and dukkha.',
    intuitiveAnalogy:
      'Pointing out that an ancient ascetic praising a quiet cave for meditation is not the same as a modern biologist campaigning to preserve an endangered marsh.',
    mechanism:
      'Separates causal conditionality (which explains saṃsāra in order to transcend it) from Deep Ecology (which sacralizes ecological webs as intrinsically good).',
    nuanceAndEdgeCases:
      'Harris’s critique targets naive historical anachronism ("the Buddha was the first deep ecologist"), not the legitimacy of modern Buddhists crafting new eco-ethics.',
    argueAndTeachPlaybook:
      'Always test Eco-Dharma claims against Harris’s standard: are we describing ancient intent or constructing modern ethics?',
    linkedConceptIds: ['eb-07', 'eb-32'],
    linkedSuiteIds: ['buddhavacana-nikayas'],
    primarySource: 'Ian Harris, "How Environmentalist is Buddhism?" (Religion 21, 1991)',
    recallAnchor: 'Saṃsāra = dukkha ≠ modern teleological Nature preservation.',
  },
  {
    id: 'eb-32',
    name: 'Schmithausen on Plants, Hermits & Vinaya Bhūtagāma',
    tier: 'Expert',
    subfield: 'eco-dharma-deep-ecology',
    definition:
      'Lambert Schmithausen’s philological mapping of early Buddhist attitudes toward plants and wilderness, identifying genuine anti-harm norms (Pācittiya 11) alongside hermit nature appreciation.',
    intuitiveAnalogy:
      'A careful archaeologist sifting between genuine ancient stone tools and modern restorations.',
    mechanism:
      'Shows that early Vinaya forbade damaging living vegetation (bhūtagāma) partly out of sensitivity to Pan-Indian life-notions and tree-spirits, while Theragāthā hermits celebrated forest harmony.',
    nuanceAndEdgeCases:
      'Provides a middle way between Harris’s strong skepticism and Macy’s systems-theory enthusiasm.',
    argueAndTeachPlaybook:
      'Cite Pācittiya 11 and the Khandha Paritta to show authentic early non-harm toward non-human life without exaggerating.',
    linkedConceptIds: ['eb-07', 'eb-31'],
    linkedSuiteIds: ['early-buddhist-praxis'],
    primarySource: 'Lambert Schmithausen, Buddhism and Nature (1991)',
    recallAnchor: 'Vinaya Pācittiya 11 + Theragāthā hermits = nuanced canonical middle path.',
  },
  {
    id: 'eb-33',
    name: 'Thai Ecology Monks & Tree Ordination (Buat Ton Mai)',
    tier: 'Intermediate',
    subfield: 'eco-dharma-deep-ecology',
    definition:
      'The grassroots ritual innovation by rural Thai monks (documented by Susan Darlington) wrapping saffron robes around old-growth trees to protect watersheds from logging.',
    intuitiveAnalogy:
      'Placing a sacred monastic robe on a threatened giant tree so that chainsaws face the moral taboo of harming the Saṅgha.',
    mechanism:
      'Mobilizes traditional Buddhist merit, ritual respect, and community solidarity to achieve non-violent forest conservation.',
    nuanceAndEdgeCases:
      'Conservative clerics objected that only humans can be ordained; ecology monks clarified the ritual is symbolic education, not literal upasampadā.',
    argueAndTeachPlaybook:
      'Use tree ordination to show how traditional ritual—often dismissed by modernists—can be a potent tool of Eco-Dharma.',
    linkedConceptIds: ['eb-07', 'eb-15'],
    linkedSuiteIds: ['buddhist-modernism-reform'],
    primarySource: 'Susan M. Darlington, The Ordination of a Tree (2012)',
    recallAnchor: 'Saffron robes on ancient trees = ritual turned into non-violent conservation.',
  },
  {
    id: 'eb-34',
    name: 'Canonical Pacifism (Kakacūpama & Yodhājīva Suttas)',
    tier: 'Basic',
    subfield: 'war-violence-complicity',
    definition:
      'The uncompromising early Pāli rejection of retaliatory violence and martial glory, anchored in MN 21 (Simile of the Saw), Dhammapada 129–130, and SN 42.3 (Yodhājīva Sutta).',
    intuitiveAnalogy:
      'Even under torture by bandits with a two-handled saw, harboring ill-will violates the Buddha’s training.',
    mechanism:
      'Grounds non-violence in universal empathy ("all tremble at violence") and karmic intention (cetanā): a soldier’s mind intent on killing cannot lead to heavenly rebirth.',
    nuanceAndEdgeCases:
      'Creates acute tension with later statecraft texts (DN 26’s fourfold army) and chronicles (Mahāvaṃsa) that accommodate kingship.',
    argueAndTeachPlaybook:
      'Establish MN 21 and SN 42.3 as the baseline canonical standard before analyzing later historical compromises.',
    linkedConceptIds: ['eb-08', 'eb-35'],
    linkedSuiteIds: ['buddhavacana-nikayas'],
    primarySource: 'Majjhima Nikāya 21; Saṃyutta Nikāya 42.3',
    recallAnchor: 'MN 21 (Saw) + SN 42.3 (no warrior heaven) = Nikāya anti-war baseline.',
  },
  {
    id: 'eb-35',
    name: 'Mahāvaṃsa Ch. 25 & Sinhala Just-War Ideology',
    tier: 'Intermediate',
    subfield: 'war-violence-complicity',
    definition:
      'The 5th-century Sri Lankan chronicle episode where arahants console King Dutthagāmaṇī by minimizing the karmic weight of killing non-Buddhists, later invoked in modern ethnic conflict.',
    intuitiveAnalogy:
      'Redefining enemy combatants as spiritually sub-human to quiet a victorious king’s conscience.',
    mechanism:
      'Tessa Bartholomeusz demonstrates how modern Sri Lankan nationalists cited Mahāvaṃsa 25 to construct a "Dharma-defense" just-war ideology (Dharmayuddhaya) overriding universal ahiṃsā.',
    nuanceAndEdgeCases:
      'Stands in stark contradiction to Aśoka’s Rock Edict 13 remorse and early Nikāya suttas.',
    argueAndTeachPlaybook:
      'Contrast Mahāvaṃsa 25 with SN 42.3 to expose how ethno-nationalism alters karmic arithmetic.',
    linkedConceptIds: ['eb-08', 'eb-34'],
    linkedSuiteIds: ['early-sectarianism'],
    primarySource: 'Mahāvaṃsa Ch. 25; Tessa Bartholomeusz, In Defense of Dharma (2002)',
    recallAnchor: 'Dutthagāmaṇī’s consolation: "one and a half human beings" = ethno-Buddhist exception.',
  },
  {
    id: 'eb-36',
    name: 'Upāyakauśalya & Issatsu Tashō Casuistry',
    tier: 'Advanced',
    subfield: 'war-violence-complicity',
    definition:
      'The Mahāyāna casuistry of compassionate killing—from Captain Mahākaruṇā’s tragic self-sacrifice in the Upāyakauśalya Sūtra to its imperial distortion as issatsu tashō ("kill one so many may live").',
    intuitiveAnalogy:
      'An emergency medical amputation rule twisted by a regime into a license for mass conscription.',
    mechanism:
      'In the Sūtra, killing the bandit is a last-resort personal sacrifice accepting hell-karma; in Meiji–Shōwa Zen, state ideologues stripped away the karmic risk and applied it to aggressive imperial war.',
    nuanceAndEdgeCases:
      'Demonstrates the extreme moral hazard of exception-clauses whenever institutional power controls the definition of "many."',
    argueAndTeachPlaybook:
      'Compare the Sūtra’s strict conditions (direct knowledge, zero hatred, accepting hell) with wartime propaganda.',
    linkedConceptIds: ['eb-08', 'eb-34'],
    linkedSuiteIds: ['prajnaparamita-mahayana', 'chan-and-zen-philosophy'],
    primarySource: 'Upāyakauśalya Sūtra; Brian Daizen Victoria, Zen at War (1997)',
    recallAnchor: 'Tragic bodhisattva exception → state-sanctioned issatsu tashō.',
  },
  {
    id: 'eb-37',
    name: 'Satyakaparivarta Defensive Statecraft',
    tier: 'Expert',
    subfield: 'war-violence-complicity',
    definition:
      'A Mahāyāna sūtra analyzed by Michael Zimmermann that outlines strict, reluctant criteria for a Buddhist king’s defensive military force.',
    intuitiveAnalogy:
      'A reluctant firefighter who exhausts every fire-prevention measure before using minimal water that might damage property.',
    mechanism:
      'Requires the king to try diplomacy, gifts, and non-lethal deterrence first; if war is forced upon him, he must fight solely to protect subjects, without hatred, aiming to capture rather than slaughter.',
    nuanceAndEdgeCases:
      'Reveals that Mahāyāna political philosophy did develop a quasi-just-war framework, though far more restrictive than modern nationalism.',
    argueAndTeachPlaybook:
      'Use Satyakaparivarta to show Buddhism’s internal spectrum between absolute pacifism and reluctant defensive force.',
    linkedConceptIds: ['eb-34', 'eb-36'],
    linkedSuiteIds: ['prajnaparamita-mahayana'],
    primarySource: 'Satyakaparivarta; Michael Zimmermann (2000)',
    recallAnchor: 'Diplomacy first, non-lethal deterrence second, minimal defensive force last.',
  },
  {
    id: 'eb-38',
    name: 'Ichikawa Hakugen & Postwar Zen War Responsibility',
    tier: 'Expert',
    subfield: 'war-violence-complicity',
    definition:
      'The pioneering postwar self-critique by Rinzai Zen scholar Ichikawa Hakugen diagnosing how Zen’s lack of social ethics enabled fascism.',
    intuitiveAnalogy:
      'A structural engineer inspecting why a celebrated bridge collapsed under political pressure.',
    mechanism:
      'Identified twelve systemic vulnerabilities in Japanese Zen, including over-accommodation to state authority, uncritical harmony (wa), and detachment of enlightenment from historical justice.',
    nuanceAndEdgeCases:
      'Ichikawa’s 1970 work anticipated Brian Victoria’s English-language Zen at War by nearly three decades.',
    argueAndTeachPlaybook:
      'Cite Ichikawa to show that the sharpest critique of Zen war complicity emerged from within Japanese Zen itself.',
    linkedConceptIds: ['eb-08', 'eb-36'],
    linkedSuiteIds: ['japanese-modern-kyoto', 'chan-and-zen-philosophy'],
    primarySource: 'Ichikawa Hakugen, Bukkyōsha no sensō sekinin (1970)',
    recallAnchor: '1970 internal Zen autopsy: non-resistance + uncritical wa = war complicity.',
  },
  {
    id: 'eb-39',
    name: 'Southern Thai "Military Monks" (Thahan Phra)',
    tier: 'Advanced',
    subfield: 'war-violence-complicity',
    definition:
      'Michael Jerryson’s ethnographic finding of state-backed Thai soldiers temporarily ordained as armed monks in conflict-torn Southern Thailand.',
    intuitiveAnalogy:
      'Putting camouflage body armor underneath a saffron monastic robe.',
    mechanism:
      'Driven by perceived existential threat to Buddhism in Muslim-majority border provinces, military authorities bypassed Vinaya norms against carrying weapons.',
    nuanceAndEdgeCases:
      'Exposes how ethno-religious nationalism can militarize Theravāda institutions even without Mahāyāna upāya doctrines.',
    argueAndTeachPlaybook:
      'Pair Jerryson’s Thailand fieldwork with Victoria’s Japan to prove war complicity spans both Mahāyāna and Theravāda.',
    linkedConceptIds: ['eb-08', 'eb-35'],
    linkedSuiteIds: ['early-sectarianism'],
    primarySource: 'Michael Jerryson, Buddhist Fury (2011)',
    recallAnchor: 'Thahan phra = armed soldiers in saffron robes in Southern Thailand.',
  },
  {
    id: 'eb-40',
    name: 'Therīgāthā & Somā’s Anti-Essentialist Awakening',
    tier: 'Basic',
    subfield: 'bhikkhuni-gender-ethics',
    definition:
      'The canonical collection of elder nuns’ liberation poetry (Therīgāthā) and Somā’s refutation of Māra (SN 5.2), proving women’s direct attainment of arahantship.',
    intuitiveAnalogy:
      'An ancient choir of liberated women’s voices testifying directly in their own words against claims of female incapacity.',
    mechanism:
      'Somā turns anattā against gender prejudice: "What does womanhood matter when the mind is well concentrated?"—deconstructing gender essentialism as Māra’s trap.',
    nuanceAndEdgeCases:
      'Preserved inside the same Pāli Canon that contains the garudhammas, demonstrating canonical multivocality.',
    argueAndTeachPlaybook:
      'Quote SN 5.2 and Therīgāthā verses (e.g., Paṭācārā, Kisāgotamī) as primary textual anchors for gender equality.',
    linkedConceptIds: ['eb-09', 'eb-41'],
    linkedSuiteIds: ['buddhavacana-nikayas'],
    primarySource: 'Therīgāthā; Saṃyutta Nikāya 5.2 (Somā Sutta)',
    recallAnchor: 'Somā to Māra: gender essentialism collapses in concentrated insight.',
  },
  {
    id: 'eb-41',
    name: 'Eight Garudhammas (Institutional Androcentrism)',
    tier: 'Intermediate',
    subfield: 'bhikkhuni-gender-ethics',
    definition:
      'The eight rules in Cullavagga X.1 subordinating all bhikkhunīs to bhikkhus (e.g., even a 100-year-ordained nun must bow to a newly ordained monk).',
    intuitiveAnalogy:
      'Institutionalizing permanent junior status for women regardless of seniority, wisdom, or realization.',
    mechanism:
      'Reflects ancient Indian patriarchal social norms accommodated by early monastic redactors to protect the Saṅgha’s public respectability.',
    nuanceAndEdgeCases:
      'Comparative Vinaya scholars (Anālayo) note narrative seams showing Mahāpajāpatī questioning the seniority rule, suggesting later editorial expansion.',
    argueAndTeachPlaybook:
      'Distinguish soteriological equality (AN 8.51) from institutional hierarchy (garudhamma) without denying either.',
    linkedConceptIds: ['eb-09', 'eb-40', 'eb-43'],
    linkedSuiteIds: ['early-buddhist-praxis'],
    primarySource: 'Vinaya Piṭaka, Cullavagga X.1; Aṅguttara Nikāya 8.51',
    recallAnchor: 'Equal awakening capacity vs. institutional seniority subordination.',
  },
  {
    id: 'eb-42',
    name: 'Alan Sponberg’s Fourfold Gender Typology',
    tier: 'Intermediate',
    subfield: 'bhikkhuni-gender-ethics',
    definition:
      'Sponberg’s analytical framework mapping four distinct, competing attitudes toward women in early Buddhism: soteriological inclusiveness, institutional androcentrism, ascetic misogyny, and soteriological androgyny.',
    intuitiveAnalogy:
      'Four different lenses inside the same canonical camera, explaining why readers see both radical liberation and patriarchal anxiety.',
    mechanism:
      'Prevents reductive stereotyping by showing how male celibate fear of desire (ascetic misogyny) and social conformity (androcentrism) coexisted with radical spiritual equality.',
    nuanceAndEdgeCases:
      'Liz Wilson (Charming Cadavers) further examines how ascetic contemplation of female corpses functioned in male monastic pedagogy.',
    argueAndTeachPlaybook:
      'Use Sponberg’s four categories as an analytical rubric when students encounter conflicting passages on women.',
    linkedConceptIds: ['eb-09', 'eb-41'],
    linkedSuiteIds: ['buddhavacana-nikayas'],
    primarySource: 'Alan Sponberg, "Attitudes toward Women and the Feminine in Early Buddhism" (1992)',
    recallAnchor: 'Inclusiveness + Androcentrism + Ascetic Misogyny + Androgyny.',
  },
  {
    id: 'eb-43',
    name: 'Dharmaguptaka Transmission & 1998 Bodh Gaya Restoration',
    tier: 'Advanced',
    subfield: 'bhikkhuni-gender-ethics',
    definition:
      'The modern restoration of the Theravāda bhikkhunī order by receiving dual-Saṅgha ordination from East Asian Dharmaguptaka nuns—whose lineage originally came from Sri Lanka in the 5th century CE.',
    intuitiveAnalogy:
      'Replanting an heirloom Sri Lankan orchard from cuttings preserved for 1,500 years in a sister East Asian garden.',
    mechanism:
      'Because Dharmaguptaka and Theravāda share the same pre-sectarian Vinaya root, reformers (Sakyadhita, Bhikkhunī Dhammanandā, Bodh Gaya 1998) argue cross-lineage dual ordination satisfies Cullavagga X.',
    nuanceAndEdgeCases:
      'Sri Lankan Dambulla chapter recognizes restored bhikkhunīs, whereas official Thai and Burmese Sangha councils still largely withhold state recognition.',
    argueAndTeachPlaybook:
      'Trace the 433 CE Sri Lanka → China transmission and its 1998 Bodh Gaya/Dambulla return.',
    linkedConceptIds: ['eb-09', 'eb-44'],
    linkedSuiteIds: ['councils-and-canonization'],
    primarySource: 'Karma Lekshe Tsomo (ed.), Innovative Buddhist Women (2000)',
    recallAnchor: '433 CE Sri Lanka → China → 1998 Bodh Gaya/Dambulla restoration.',
  },
  {
    id: 'eb-44',
    name: 'Bhikkhu Anālayo’s Comparative Vinaya Defense',
    tier: 'Expert',
    subfield: 'bhikkhuni-gender-ethics',
    definition:
      'Anālayo’s philological argument across Pāli, Chinese, and Tibetan Vinayas demonstrating that bhikkhu-only ordination (Cullavagga X.2) and Dharmaguptaka cooperation are Vinaya-legitimate.',
    intuitiveAnalogy:
      'Using five independent ancient manuscripts of the same legal code to prove an emergency clause was never repealed.',
    mechanism:
      'Shows that Cullavagga X.2 explicitly permitted bhikkhus alone to ordain nuns before a Bhikkhunī Saṅgha existed, and argues this provision remains valid when no local bhikkhunīs are available.',
    nuanceAndEdgeCases:
      'Shifts the debate from "rebellious Western feminism" to rigorous traditional Pāli and Āgama Vinaya scholarship.',
    argueAndTeachPlaybook:
      'Cite Anālayo’s comparative method to show how strict textual scholarship can empower institutional reform.',
    linkedConceptIds: ['eb-09', 'eb-43'],
    linkedSuiteIds: ['early-sectarianism'],
    primarySource: 'Bhikkhu Anālayo, The Foundation History of the Nuns’ Order (2016)',
    recallAnchor: 'Cullavagga X.2 + 5-Vinaya comparison = Vinaya-legitimate restoration.',
  },
  {
    id: 'eb-45',
    name: 'Rita Gross’s "Buddhism After Patriarchy"',
    tier: 'Advanced',
    subfield: 'bhikkhuni-gender-ethics',
    definition:
      'Rita M. Gross’s feminist Buddhist methodology separating Buddhism’s non-essentialist core (anattā, śūnyatā, Buddha-nature) from historical patriarchal institutional forms.',
    intuitiveAnalogy:
      'Distinguishing the architectural strength of a foundation from centuries of patriarchal scaffolding bolted onto the facade.',
    mechanism:
      'Argues that patriarchy is a form of rigid ego-clinging and essentialism ("maleness as superior"), making feminist reform an internal fulfillment of Dharma rather than an alien import.',
    nuanceAndEdgeCases:
      'Gross insists on "the prophet’s voice" (critiquing injustice) alongside contemplative non-duality.',
    argueAndTeachPlaybook:
      'Show how Gross uses anattā and śūnyatā to dismantle gender hierarchy from inside Buddhist philosophy.',
    linkedConceptIds: ['eb-40', 'eb-42'],
    linkedSuiteIds: ['buddhist-modernism-reform'],
    primarySource: 'Rita M. Gross, Buddhism After Patriarchy (1993)',
    recallAnchor: 'Non-essentialist Dharma core vs. historical patriarchal accretions.',
  },
];
