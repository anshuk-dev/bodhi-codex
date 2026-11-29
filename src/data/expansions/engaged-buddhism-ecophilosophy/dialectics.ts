import type {
  ArgumentReconstruction,
  ConceptualChain,
  OperationalProtocol,
  TeachingScript,
} from '../../../types/philosophy';

export const addedChains: ConceptualChain[] = [
  {
    id: 'chain-sulak-structural-dukkha',
    title: 'From Private Defilements to Structural Dukkha (Sulak Sivaraksa & INEB)',
    subfield: 'structural-dukkha-sulak',
    arcSummary:
      'Traces how Thai and international Engaged Buddhists scaled the Three Poisons from individual psychology to macroeconomic and political critique.',
    synthesisTakeaway:
      'Authentic Buddhist ethics requires simultaneous inner cultivation (small-b buddhism) and systemic resistance to institutionalized greed and violence.',
    linkedConceptIds: ['eb-04', 'eb-15', 'eb-16'],
    steps: [
      {
        stepNumber: 1,
        label: 'Individual Three Poisons',
        thinkerOrText: 'Pāli Nikāyas (AN 3.69)',
        claim: 'Greed (lobha), hatred (dosa), and delusion (moha) are the unwholesome roots of personal suffering.',
        transitionWhy: 'Provides the diagnostic root, yet traditional preaching often stops at personal merit-making.',
      },
      {
        stepNumber: 2,
        label: 'Demythologized Social Critique',
        thinkerOrText: 'Buddhadasa Bhikkhu (Suan Mokkh)',
        claim: 'Dhamma language (phasa tham) reveals that hoarding and egoism destroy communal harmony right now.',
        transitionWhy: 'Equips lay intellectuals like Sulak Sivaraksa with a Theravāda vocabulary for social criticism.',
      },
      {
        stepNumber: 3,
        label: 'Institutionalization of the Poisons',
        thinkerOrText: 'Sulak Sivaraksa, Seeds of Peace (1992)',
        claim: 'Consumerism institutionalizes lobha, militarism institutionalizes dosa, and corporate/state propaganda institutionalizes moha.',
        transitionWhy: 'Exposes why private meditation alone cannot dismantle systemic oppression ("capital-B Buddhism" complicity).',
      },
      {
        stepNumber: 4,
        label: 'Transnational Engaged Solidarity',
        thinkerOrText: 'INEB (1989) & GNH Sufficiency Models',
        claim: 'Buddhists across lineages collaborate on human rights, sufficiency economics, and non-violent democratic reform.',
        transitionWhy: 'Operationalizes structural critique into enduring Asian and global civic networks.',
      },
    ],
  },
  {
    id: 'chain-buddhadasa-dhammic-socialism',
    title: 'Buddhadasa’s Suan Mokkh Synthesis: Idappaccayatā to Dhammic Socialism',
    subfield: 'dhammic-socialism',
    arcSummary:
      'Follows Buddhadasa Bhikkhu’s path from forest-monastery hermeneutics to a distinctive Buddhist political economy.',
    synthesisTakeaway:
      'Suññatā and idappaccayatā form a non-Marxist, non-capitalist social ethic of natural sufficiency, though its royal-moralist politics requires democratic checks.',
    linkedConceptIds: ['eb-05', 'eb-20', 'eb-22', 'eb-24'],
    steps: [
      {
        stepNumber: 1,
        label: 'Two-Language Hermeneutic',
        thinkerOrText: 'Buddhadasa, Heartwood of the Bodhi Tree',
        claim: 'Phasa tham interprets nibbāna, hell, and suññatā as immediate freedom from or bondage to "I" and "mine."',
        transitionWhy: 'Liberates Dhamma from otherworldly postponement into present-moment social action.',
      },
      {
        stepNumber: 2,
        label: 'Idappaccayatā as Natural Law',
        thinkerOrText: 'Buddhadasa, Paticcasamuppada (1986)',
        claim: 'All beings arise in mutual conditionality; no one’s survival or wealth is self-created.',
        transitionWhy: 'Undercuts laissez-faire individualism and establishes natural mutual obligation.',
      },
      {
        stepNumber: 3,
        label: 'Nature’s Socialism',
        thinkerOrText: 'Buddhadasa, Dhammic Socialism (1986)',
        claim: 'Ecosystems take only what suffices and share the surplus; human society should mirror this non-hoarding balance.',
        transitionWhy: 'Rejects both capitalist greed and violent Marxist class warfare.',
      },
      {
        stepNumber: 4,
        label: 'The Dharmic Dictator Apologetic Tension',
        thinkerOrText: 'Dhammic Socialism vs. Sulak Sivaraksa',
        claim: 'Buddhadasa’s nostalgia for an Aśokan "dharmic dictator" collides with modern democratic safeguards against authoritarian abuse.',
        transitionWhy: 'Highlights the exact point where contemporary Thai Engaged Buddhists revise Buddhadasa.',
      },
    ],
  },
  {
    id: 'chain-sarvodaya-development',
    title: 'Sarvodaya Shramadana: From Nalanda Work Camp to National Peace Walks',
    subfield: 'sarvodaya-shramadana',
    arcSummary:
      'Traces A. T. Ariyaratne’s transformation of Gandhian-Buddhist ideals into Sri Lanka’s largest village movement.',
    synthesisTakeaway:
      'Sarvodaya proves Buddhist virtues can drive material infrastructure, even as scaling up exposes friction with NGO donors and ethnic nationalism.',
    linkedConceptIds: ['eb-06', 'eb-25', 'eb-27', 'eb-28'],
    steps: [
      {
        stepNumber: 1,
        label: '1958 Kanatoluwa Shramadana',
        thinkerOrText: 'A. T. Ariyaratne & Nalanda College',
        claim: 'Urban students and marginalized low-caste villagers share manual labor as dāna and samānattatā.',
        transitionWhy: 'Breaks caste barriers and turns physical development into collective spiritual practice.',
      },
      {
        stepNumber: 2,
        label: 'Ten Basic Human Needs',
        thinkerOrText: 'Sarvodaya Concept Papers',
        claim: 'Material sufficiency (water, housing, health) and spiritual-cultural dignity are inseparable.',
        transitionWhy: 'Creates a holistic alternative to technocratic GDP development.',
      },
      {
        stepNumber: 3,
        label: 'Concentric Awakening',
        thinkerOrText: 'Joanna Macy, Dharma and Development (1983)',
        claim: 'Personal, village, national, and global awakening form nested, mutually reinforcing circles.',
        transitionWhy: 'Expands Sarvodaya to thousands of Sri Lankan villages.',
      },
      {
        stepNumber: 4,
        label: 'Warzone & Donor Tensions',
        thinkerOrText: 'George Bond, Buddhism at Work (2004)',
        claim: 'International donor bureaucracy and Sinhala-Tamil civil war polarization test Sarvodaya’s non-sectarian idealism.',
        transitionWhy: 'Demonstrates the real-world institutional pressures facing Engaged movements.',
      },
    ],
  },
  {
    id: 'chain-bhikkhuni-restoration',
    title: 'The Bhikkhunī Restoration Arc: From Cullavagga X to Bodh Gaya 1998',
    subfield: 'bhikkhuni-gender-ethics',
    arcSummary:
      'Follows the institutional and philological struggle to restore full female monastic ordination across Theravāda.',
    synthesisTakeaway:
      'Comparative Vinaya scholarship and transnational monastic solidarity have overcome a thousand-year institutional bottleneck.',
    linkedConceptIds: ['eb-09', 'eb-40', 'eb-43', 'eb-44'],
    steps: [
      {
        stepNumber: 1,
        label: 'Foundational Paradox',
        thinkerOrText: 'Cullavagga X.1; AN 8.51; Therīgāthā',
        claim: 'Women possess full capacity for arahantship, yet Mahāpajāpatī receives the Eight Garudhammas.',
        transitionWhy: 'Establishes a flourishing Bhikkhunī Saṅgha alongside unresolved institutional hierarchy.',
      },
      {
        stepNumber: 2,
        label: 'Transmission & Extinction',
        thinkerOrText: '5th-c. Sri Lanka → China; 11th-c. Chola Collapse',
        claim: 'Sri Lankan nuns transmit ordination to China (Dharmaguptaka) before the Theravāda nuns’ order dies out in South Asia.',
        transitionWhy: 'Creates the dual-Saṅgha quorum impasse in conservative Theravāda.',
      },
      {
        stepNumber: 3,
        label: 'Global Mobilization & Restoration',
        thinkerOrText: 'Sakyadhita (1987); Bodh Gaya & Dambulla (1998)',
        claim: 'East Asian Dharmaguptaka nuns and supportive Theravāda monks conduct dual-Saṅgha ordinations for Sri Lankan and Thai women.',
        transitionWhy: 'Re-establishes living Theravāda bhikkhunī lineages in Sri Lanka and beyond.',
      },
      {
        stepNumber: 4,
        label: 'Comparative Vinaya Vindication',
        thinkerOrText: 'Bhikkhu Anālayo (2016)',
        claim: 'Cross-canonical Vinaya analysis exposes garudhamma editorial seams and validates bhikkhu-only fallback clauses (Cullavagga X.2).',
        transitionWhy: 'Provides rigorous orthodox philological grounding for gender justice.',
      },
    ],
  },
  {
    id: 'chain-loy-anatta-ecodharma',
    title: 'From Anattā Anxiety to Institutional Ecodharma (David R. Loy)',
    subfield: 'eco-dharma-deep-ecology',
    arcSummary:
      'Explains David Loy’s psychological-economic bridge linking existential non-self dread to consumerist climate overshoot.',
    synthesisTakeaway:
      'Solving the ecological crisis requires addressing both the spiritual "lack" inside individuals and the growth-addicted institutions exploiting it.',
    linkedConceptIds: ['eb-07', 'eb-17', 'eb-30'],
    steps: [
      {
        stepNumber: 1,
        label: 'Existential "Lack" (Anattā Anxiety)',
        thinkerOrText: 'David R. Loy, Lack and Transcendence',
        claim: 'The constructed ego senses its own groundlessness and experiences a haunting "lack."',
        transitionWhy: 'Drives compulsive attempts to solidify the self through wealth, status, and power.',
      },
      {
        stepNumber: 2,
        label: 'The Religion of the Market',
        thinkerOrText: 'David R. Loy, The Great Awakening (2003)',
        claim: 'Consumer capitalism promises salvation through endless acquisition, institutionalizing lobha.',
        transitionWhy: 'Converts personal existential anxiety into planetary resource extraction.',
      },
      {
        stepNumber: 3,
        label: 'Absorbing the Harris Critique',
        thinkerOrText: 'David R. Loy, Ecodharma (2018)',
        claim: 'Acknowledges early Buddhism was not modern ecology, yet insists Dharma must evolve to meet ecological collapse.',
        transitionWhy: 'Moves Eco-Dharma past naive eco-apologetics into honest constructive ethics.',
      },
      {
        stepNumber: 4,
        label: 'The Bodhisattva Path as Systemic Action',
        thinkerOrText: 'Ecodharma (2018)',
        claim: 'Awakening from lack frees energy for non-violent climate activism and post-growth economics.',
        transitionWhy: 'Unites contemplative non-attachment with planetary stewardship.',
      },
    ],
  },
  {
    id: 'chain-thai-ecology-vs-military-monks',
    title: 'Two Faces of Modern Thai Monasticism: Ecology Monks vs. Military Monks',
    subfield: 'war-violence-complicity',
    arcSummary:
      'Contrasts how Thai monastic symbols and rituals were mobilized in opposite directions—for forest protection and for armed counterinsurgency.',
    synthesisTakeaway:
      'Ritual and monastic authority are morally malleable: they can sacralize ecological defense or state violence depending on ethical discernment.',
    linkedConceptIds: ['eb-33', 'eb-39'],
    steps: [
      {
        stepNumber: 1,
        label: 'Crisis of Rapid Modernization',
        thinkerOrText: 'Late 20th-c. Thailand',
        claim: 'State-led deforestation and southern ethno-religious insurgency destabilize traditional Thai Buddhist life.',
        transitionWhy: 'Forces rural and border monks to respond beyond routine merit rituals.',
      },
      {
        stepNumber: 2,
        label: 'Ecological Ritual Innovation',
        thinkerOrText: 'Susan Darlington, The Ordination of a Tree (2012)',
        claim: 'Phra nak anuraksa wrap saffron robes around threatened trees (buat ton mai) to protect watersheds non-violently.',
        transitionWhy: 'Demonstrates creative, compassionate adaptation of monastic symbolism.',
      },
      {
        stepNumber: 3,
        label: 'Militarized State Co-optation',
        thinkerOrText: 'Michael Jerryson, Buddhist Fury (2011)',
        claim: 'State insecurity produces thahan phra—armed soldiers ordained as monks to guard temples in Southern Thailand.',
        transitionWhy: 'Exposes how nationalism can override explicit Vinaya prohibitions on weapons.',
      },
      {
        stepNumber: 4,
        label: 'Normative Diagnostic',
        thinkerOrText: 'Sulak Sivaraksa & Vinaya Ethics',
        claim: 'Only strict accountability to ahiṃsā and small-b buddhism distinguishes authentic engagement from state co-optation.',
        transitionWhy: 'Reinforces the necessity of critical ethical guardrails.',
      },
    ],
  },
];

export const addedArguments: ArgumentReconstruction[] = [
  {
    id: 'arg-interbeing-non-monism',
    title: 'Why Interbeing Is Not Flat Monism (Thich Nhat Hanh)',
    subfield: 'interbeing-tiep-hien',
    proponent: 'Thich Nhat Hanh',
    sourceWork: 'The Heart of Understanding (1988); Interbeing (1987)',
    premises: [
      'P1: Every phenomenon arises solely through dependent co-arising (pratītyasamutpāda) and lacks independent essence (svabhāva).',
      'P2: Mutual containment ("the cloud is in the paper") means entities are relationally constituted, not collapsed into an undifferentiated, unchanging cosmic substance.',
      'P3: Causal and ethical differences (between harming and healing, victim and perpetrator) operate within conventional dependent arising.',
    ],
    bridgeRule:
      'Relational emptiness preserves causal differentiation while eliminating isolated ego-boundaries.',
    conclusion:
      'Therefore, Interbeing demands active, differentiated ethical responsibility rather than monistic quietism.',
    steelmanVersion:
      'Unlike Advaita-style substance monism where multiplicity is mere illusion, Interbeing treats each distinct leaf, refugee, and river as irreplaceable within the causal web.',
    classicObjection:
      'Critics argue that if "I am the pirate and the refugee," moral blame and justice dissolve into sameness.',
    counterReply:
      'Recognizing shared causal vulnerability dissolves dehumanizing hatred, while conventional causal discernment still requires restraining the pirate and rescuing the refugee.',
    seminarDebateMove:
      'Ask the objector: "Does a doctor who recognizes she shares the same human biology as a patient stop treating the infection?"',
    teachingAnalogy:
      'In an orchestra, the violin and cello inter-depend to create a symphony without melting into one identical instrument.',
  },
  {
    id: 'arg-buddhadasa-non-hoarding',
    title: 'The Idappaccayatā Argument Against Private Hoarding',
    subfield: 'dhammic-socialism',
    proponent: 'Buddhadasa Bhikkhu',
    sourceWork: 'Dhammic Socialism (1986)',
    premises: [
      'P1: Under idappaccayatā (specific conditionality), every human achievement depends on countless natural and social conditions (soil, rain, farmers, teachers).',
      'P2: Absolute private ownership ("mine") rests on the illusion of an independent self (atta-vāda).',
      'P3: Nature sustains ecosystems when organisms take only what they need and return the surplus to the common web.',
    ],
    bridgeRule:
      'Social institutions aligned with Dhamma must mirror natural interdependence rather than ego-illusion.',
    conclusion:
      'Therefore, hoarding surplus wealth beyond sufficiency is both an epistemological delusion and a social pathology.',
    steelmanVersion:
      'Buddhadasa does not abolish personal use of necessities; he critiques surplus accumulation driven by taṇhā that deprives others of basic needs.',
    classicObjection:
      'Free-market defenders argue private profit incentives are required to motivate human productivity.',
    counterReply:
      'Buddhadasa counters with jit wang ("free mind"): work performed without ego-greed is cleaner, more cooperative, and sustainable.',
    seminarDebateMove:
      'Challenge market defenders to explain whether open-source software, volunteer rescue, or monastic scholarship depend on billionaire accumulation.',
    teachingAnalogy:
      'A human stomach that hoards all nutrients instead of circulating them to the limbs kills the entire body.',
  },
  {
    id: 'arg-mcmindfulness-ethics',
    title: 'The Right-Mindfulness vs. McMindfulness Argument',
    subfield: 'structural-dukkha-sulak',
    proponent: 'David R. Loy & Ronald Purser',
    sourceWork: 'The Great Awakening (2003); McMindfulness (2019)',
    premises: [
      'P1: In the Noble Eightfold Path, sammā-sati (Right Mindfulness) is inseparable from sammā-diṭṭhi (Right View), sammā-kammanta (Right Action), and sammā-ājīva (Right Livelihood).',
      'P2: Corporate mindfulness programs frequently strip away ethical discernment and structural critique, framing burnout solely as an individual’s neural-management failure.',
      'P3: Value-neutral attention can optimize harmful professions (predatory finance, drone warfare) just as easily as wholesome ones.',
    ],
    bridgeRule:
      'A practice severed from ethical discernment cannot guarantee liberation and may reinforce structural dukkha.',
    conclusion:
      'Therefore, secularized corporate mindfulness without ethical-structural context is a domestication, not a fulfillment, of Buddhist sati.',
    steelmanVersion:
      'Clinical MBSR genuinely alleviates chronic pain and anxiety; the critique targets institutional misuse that shifts systemic blame onto workers.',
    classicObjection:
      'Proponents argue that calm workers will naturally become more ethical over time without explicit moral teaching.',
    counterReply:
      'History (including Zen at War) proves that high meditative concentration without explicit precept-ethics can coexist with extreme institutional violence.',
    seminarDebateMove:
      'Cite the classic Abhidhamma distinction between sammā-sati (wholesome mindfulness) and micchā-sati (wrong mindfulness, e.g., a sniper’s steady focus).',
    teachingAnalogy:
      'Sharpening a knife makes it better at surgery or better at mugging—the sharpness itself does not choose the ethics.',
  },
  {
    id: 'arg-macy-active-hope',
    title: 'The Systems-Theory Mutual Causality Argument for Active Hope',
    subfield: 'eco-dharma-deep-ecology',
    proponent: 'Joanna Macy',
    sourceWork: 'Mutual Causality in Buddhism and General Systems Theory (1991); Active Hope (2012)',
    premises: [
      'P1: Both general systems theory and Buddhist pratītyasamutpāda show that open living systems co-evolve through feedback loops rather than linear, isolated causation.',
      'P2: Ecological despair arises because we are embedded in these feedback loops and feel the biosphere’s distress.',
      'P3: Because causal webs remain open and nonlinear, small, aligned shifts in collective action can trigger unexpected systemic healing.',
    ],
    bridgeRule:
      'Moral agency does not require guaranteed optimistic outcomes; it requires participating skillfully in open causal networks.',
    conclusion:
      'Therefore, ecological grief should be metabolized into "Active Hope" rather than repressed into apathy or fatalism.',
    steelmanVersion:
      'Even if civilizational tipping points are grave, Active Hope remains rational because every degree of warming prevented reduces real sentient suffering.',
    classicObjection:
      'Climate fatalists argue individual or community actions are statistically negligible against global fossil-fuel inertia.',
    counterReply:
      'Linear fatalism ignores nonlinear social-tipping feedback loops and abdicates moral responsibility in the present.',
    seminarDebateMove:
      'Ask fatalists whether abolitionists or anti-colonialists waited for a statistical guarantee before acting.',
    teachingAnalogy:
      'A paramedic does not wait for a 100% survival guarantee before starting CPR.',
  },
  {
    id: 'arg-schmithausen-middle-way',
    title: 'Schmithausen’s Philological Middle Way on Early Buddhism and Nature',
    subfield: 'eco-dharma-deep-ecology',
    proponent: 'Lambert Schmithausen',
    sourceWork: 'Buddhism and Nature (1991)',
    premises: [
      'P1: Early Pāli texts lack modern concepts of ecosystem management and treat saṃsāra as unsatisfactory (dukkha).',
      'P2: Nevertheless, the early canon contains explicit norms against harming animals (ahiṃsā) and living plants (bhūtagāma, Pācittiya 11), plus Theragāthā hermit appreciation of unspoiled forests.',
      'P3: Rejecting anachronistic "eco-apologetics" does not require denying these authentic non-harm resources.',
    ],
    bridgeRule:
      'Responsible historical hermeneutics acknowledges both textual limits and genuine ethical precedents.',
    conclusion:
      'Therefore, early Buddhism offers real—though pre-modern—moral building blocks for contemporary Eco-Dharma.',
    steelmanVersion:
      'Schmithausen satisfies both rigorous philologists (by refusing romantic invention) and constructive ethicists (by identifying authentic textual anchors).',
    classicObjection:
      'Hardline skeptics argue that Vinaya plant rules were merely about avoiding tree-spirit annoyance or lay criticism, not ecological care.',
    counterReply:
      'Even if ancient motives included pan-Indian animist sensibilities, the resulting behavioral norm institutionalizes restraint against gratuitous destruction of living flora.',
    seminarDebateMove:
      'Distinguish historical motive (why ancient monks avoided cutting trees) from normative trajectory (how that restraint informs modern eco-ethics).',
    teachingAnalogy:
      'Ancient quarantine customs arose before germ theory, yet still preserved real public health wisdom.',
  },
  {
    id: 'arg-victoria-zen-guardrail',
    title: 'The Ethical-Guardrail Argument from Zen at War',
    subfield: 'war-violence-complicity',
    proponent: 'Brian Daizen Victoria & Ichikawa Hakugen',
    sourceWork: 'Zen at War (1997); Bukkyōsha no sensō sekinin (1970)',
    premises: [
      'P1: Japanese Zen masters who claimed realization of mushin ("no-mind") and non-duality actively endorsed imperial aggression and wartime killing.',
      'P2: They did so by detaching non-dual spontaneity from the First Precept (non-killing) and subordinating Dharma to state kokutai.',
      'P3: Any spiritual doctrine that claims enlightenment "transcends good and evil" without institutional precept-accountability is vulnerable to state co-optation.',
    ],
    bridgeRule:
      'Authentic awakening cannot be verified apart from compassion and non-harm toward sentient beings.',
    conclusion:
      'Therefore, non-dual meditation traditions require explicit, inviolable ethical guardrails (sīla) and critical social conscience.',
    steelmanVersion:
      'Dōgen and classical Chan masters emphasized precepts; the wartime pathology arose specifically when nationalism overrode precept-ethics.',
    classicObjection:
      'Defenders of Zen claim wartime masters were merely imperfect individuals, so Zen doctrine itself bears no structural responsibility.',
    counterReply:
      'Ichikawa Hakugen showed that specific doctrinal habits—such as uncritical harmony (wa) and lack of social-justice criteria—systematically invited authoritarian abuse.',
    seminarDebateMove:
      'Ask: "If a master’s mushin cannot distinguish between liberating peace and imperial slaughter, what good is mushin?"',
    teachingAnalogy:
      'An airplane with a powerful jet engine (samādhi) but no rudder or brakes (sīla) is more dangerous than a bicycle.',
  },
  {
    id: 'arg-nikaya-vs-mahavamsa',
    title: 'Canonical Pacifism vs. Chronicle Just-War Casuistry',
    subfield: 'war-violence-complicity',
    proponent: 'Tessa Bartholomeusz (analyzing Nikāyas vs. Mahāvaṃsa)',
    sourceWork: 'In Defense of Dharma (2002); MN 21; SN 42.3; Mahāvaṃsa Ch. 25',
    premises: [
      'P1: Early Pāli suttas (MN 21, SN 42.3) condemn intentional killing unconditionally and deny heavenly reward to soldiers dying with murderous intent.',
      'P2: The later Sri Lankan chronicle Mahāvaṃsa (Ch. 25) consoles King Dutthagāmaṇī by claiming killing non-Buddhists carries negligible karmic weight.',
      'P3: Modern ethno-nationalists invoke Mahāvaṃsa Ch. 25 to justify military campaigns as "Dharma defense."',
    ],
    bridgeRule:
      'When later regional chronicles contradict foundational Nikāya ethics, historical-critical hierarchy must privilege core Dhamma-Vinaya.',
    conclusion:
      'Therefore, Buddhist "just-war" ideology rests on a post-canonical ethno-nationalist accommodation rather than foundational Buddhavacana.',
    steelmanVersion:
      'Chroniclers faced real anxieties over political survival of the sāsana, explaining—though not ethically justifying—their compromise.',
    classicObjection:
      'Nationalists argue that without Dutthagāmaṇī’s military victory, Theravāda Buddhism would have vanished from Sri Lanka.',
    counterReply:
      'Historical survival under a king does not alter the karmic law of cetanā taught in SN 42.3, nor does it justify dehumanizing minorities as "half-human."',
    seminarDebateMove:
      'Place Emperor Aśoka’s Rock Edict 13 (repentance after Kalinga) side-by-side with Mahāvaṃsa 25 to show an alternative royal Buddhist model.',
    teachingAnalogy:
      'A fire marshal who burns down a neighboring village to protect his own station has abandoned the fire code.',
  },
  {
    id: 'arg-sarvodaya-middle-way',
    title: 'Sarvodaya’s "No Poverty, No Affluence" Middle Way Argument',
    subfield: 'sarvodaya-shramadana',
    proponent: 'A. T. Ariyaratne',
    sourceWork: 'Collected Works (1978)',
    premises: [
      'P1: Extreme poverty deprives human beings of dignity, health, and the leisure needed for moral and spiritual flourishing (cf. Cakkavatti-Sīhanāda Sutta).',
      'P2: Extreme affluence fuels lobha, status anxiety, ecological waste, and structural exploitation of the poor.',
      'P3: The Buddhist Middle Way avoids both deprivation and indulgent excess.',
    ],
    bridgeRule:
      'Economic institutions should be calibrated to universal sufficiency (Ten Basic Human Needs) rather than limitless accumulation.',
    conclusion:
      'Therefore, "No Poverty, No Affluence" is the coherent macroeconomic expression of the Buddhist Middle Way.',
    steelmanVersion:
      'Ariyaratne’s model anticipates modern "doughnut economics" (meeting a social foundation without overshooting ecological ceilings).',
    classicObjection:
      'Development economists object that curbing affluence slows capital formation and innovation.',
    counterReply:
      'Cooperative village credit, shared labor (shramadana), and appropriate technology meet real human needs without billionaire inequality.',
    seminarDebateMove:
      'Compare Ariyaratne’s 1970s Ten Basic Needs with Kate Raworth’s 21st-century Doughnut Economics.',
    teachingAnalogy:
      'Just as a healthy body needs neither starvation nor obesity, a healthy economy needs sufficiency, not infinite growth.',
  },
  {
    id: 'arg-soma-anatta-gender',
    title: 'Somā’s Anattā Argument Against Gender Essentialism',
    subfield: 'bhikkhuni-gender-ethics',
    proponent: 'Bhikkhunī Somā (Therīgāthā / SN 5.2) & Rita M. Gross',
    sourceWork: 'Saṃyutta Nikāya 5.2; Rita M. Gross, Buddhism After Patriarchy (1993)',
    premises: [
      'P1: All conditioned phenomena are anattā (non-self), devoid of permanent, unchanging essence.',
      'P2: Treating biological sex or gender roles as an ontological barrier to awakening ("woman’s two-finger wisdom") reifies a conditioned identity ("I am a woman" / "I am a man").',
      'P3: Awakening arises from mental concentration (samādhi) and insight into Dhamma (paññā), which are non-gendered.',
    ],
    bridgeRule:
      'Any institutional rule grounded in gender essentialism contradicts the core Buddhist doctrine of anattā.',
    conclusion:
      'Therefore, patriarchal exclusion or permanent subordination of women in the Saṅgha is philosophically inconsistent with Dhamma.',
    steelmanVersion:
      'Somā does not merely ask for inclusion within patriarchy; she exposes patriarchy itself as a conceptual delusion of Māra.',
    classicObjection:
      'Conservatives reply that the garudhammas are practical social-respectability rules, not ontological claims about female souls.',
    counterReply:
      'In modern societies where gender equality is the norm, enforcing medieval subordination undermines rather than protects the Saṅgha’s public moral credibility.',
    seminarDebateMove:
      'Point out the irony: if garudhammas were meant to respect contemporary social norms, clinging to 5th-century BCE patriarchy today violates the very principle of social adaptability.',
    teachingAnalogy:
      'Refusing to let women fly airplanes today out of deference to ancient chariot etiquette.',
  },
];

export const addedProtocols: OperationalProtocol[] = [
  {
    id: 'proto-eco-hermeneutic-audit',
    title: 'Protocol for Testing Eco-Dharma Claims Against Historical-Textual Rigor',
    subfield: 'eco-dharma-deep-ecology',
    purpose:
      'To distinguish historically accurate textual retrieval from anachronistic "eco-apologetics" when teaching or writing on Buddhism and ecology.',
    steps: [
      {
        phase: '1. Check Soteriological Context',
        operation:
          'Verify whether the cited passage values nature for its own ecological telos or as a quiet venue for renunciant detachment from saṃsāra.',
        edgeCaseFailure:
          'Claiming the Theragāthā teaches modern Deep Ecology biodiversity preservation.',
      },
      {
        phase: '2. Distinguish Causal vs. Normative Claims',
        operation:
          'Ask whether pratītyasamutpāda is being used descriptively (how suffering arises) or constructively (why we ought to protect watersheds).',
        edgeCaseFailure:
          'Treating "everything is connected" as automatically implying a conservationist ethic without adding ahiṃsā.',
      },
      {
        phase: '3. Identify Authentic Restraint Norms',
        operation:
          'Anchor ecological ethics in verifiable canonical restraints: ahiṃsā, Right Livelihood, Vinaya Pācittiya 11 (bhūtagāma), and non-greed.',
        edgeCaseFailure:
          'Ignoring real canonical animal/plant protections out of excessive Harris-style skepticism.',
      },
      {
        phase: '4. Label Constructive Innovation Transparently',
        operation:
          'Explicitly mark modern syntheses (Joanna Macy’s ecological self, Thai tree ordination) as creative contemporary Dharma responses.',
        edgeCaseFailure:
          'Pretending 21st-century climate science was explicitly taught in the Pāli Nikāyas.',
      },
    ],
    workedCase: {
      scenario:
        'An essay claims: "The Buddha was the world’s first deep ecologist because he taught pratītyasamutpāda under a Bodhi tree."',
      diagnosis:
        'Fails Phase 1 and Phase 4 (eco-apologetics). Rewrite cleanly: "While early Buddhism viewed saṃsāra as dukkha rather than modern Deep Ecology, contemporary thinkers like Joanna Macy and David Loy constructively mobilize pratītyasamutpāda and ahiṃsā to address ecological collapse."',
    },
    applyInDebateOrTeaching:
      'Require students to pass every eco-Buddhist quote through this four-step filter before citing it in papers.',
  },
  {
    id: 'proto-war-complicity-audit',
    title: 'Protocol for Detecting Antinomian Weaponization of Non-Duality & Upāya',
    subfield: 'war-violence-complicity',
    purpose:
      'To spot when concepts like emptiness, mushin, or skillful means are being abused to justify state violence or suppress moral accountability.',
    steps: [
      {
        phase: '1. First-Precept Baseline Check',
        operation:
          'Test whether the argument honors or bypasses pāṇātipātā veramaṇī (abstaining from intentional killing) and SN 42.3.',
        edgeCaseFailure:
          'Accepting "awakened killing" or "compassionate war" at face value.',
      },
      {
        phase: '2. State-Nationalist Alignment Check',
        operation:
          'Inspect whether the Dharma is subordinated to national polity (kokutai), ethnic survival (Mahāvaṃsa 25), or military security (thahan phra).',
        edgeCaseFailure:
          'Mistaking state propaganda dressed in Buddhist vocabulary for universal compassion.',
      },
      {
        phase: '3. Karmic-Cost Accountability Check',
        operation:
          'In Mahāyāna upāya cases, verify whether the actor accepts personal karmic cost in a tragic last resort—or claims karma-free heroic triumph.',
        edgeCaseFailure:
          'Turning Captain Mahākaruṇā’s tragic sacrifice into a blanket license for military slaughter.',
      },
    ],
    workedCase: {
      scenario:
        'A wartime chaplain tells soldiers that because life and death are non-dual in Zen, pulling the trigger with "no-mind" creates zero karmic stain.',
      diagnosis:
        'Fails all three phases: violates the First Precept and SN 42.3, serves state militarism, and erases karmic cetanā.',
    },
    applyInDebateOrTeaching:
      'Apply this audit to both historical Zen at War texts and contemporary ethno-nationalist conflicts.',
  },
  {
    id: 'proto-vinaya-restoration-audit',
    title: 'Protocol for Evaluating Bhikkhunī Ordination & Gender Reform Arguments',
    subfield: 'bhikkhuni-gender-ethics',
    purpose:
      'To analyze disputes over Theravāda bhikkhunī restoration without collapsing into either patriarchal legalism or ahistorical dismissal of Vinaya.',
    steps: [
      {
        phase: '1. Separate Soteriology from Institution',
        operation:
          'Distinguish spiritual equality (AN 8.51, Somā Sutta) from institutional hierarchy (Eight Garudhammas).',
        edgeCaseFailure:
          'Claiming the Buddha denied women’s capacity for nibbāna.',
      },
      {
        phase: '2. Locate the Exact Quorum Bottleneck',
        operation:
          'Identify the dual-Saṅgha requirement in Cullavagga X and the 11th-century CE extinction of the Theravāda nuns’ lineage.',
        edgeCaseFailure:
          'Assuming conservatives oppose nuns solely out of personal whim without understanding their legalistic Vinaya argument.',
      },
      {
        phase: '3. Apply Comparative Vinaya Remedies',
        operation:
          'Evaluate Dharmaguptaka cross-lineage restoration (sharing pre-sectarian Vinaya roots) and Bhikkhu Anālayo’s analysis of Cullavagga X.2.',
        edgeCaseFailure:
          'Treating Pāli Cullavagga X as the sole, unedited textual witness while ignoring parallel Āgama Vinayas.',
      },
    ],
    workedCase: {
      scenario:
        'A council declares that bhikkhunī ordination is "impossible forever" because no Theravāda bhikkhunī survived in Thailand.',
      diagnosis:
        'Fails Phase 3: ignores both the historically unbroken Dharmaguptaka lineage (originally transmitted from Sri Lanka) and the Cullavagga X.2 single-Saṅgha precedent.',
    },
    applyInDebateOrTeaching:
      'Use this three-step protocol to structure balanced, philologically grounded seminars on Buddhist gender ethics.',
  },
  {
    id: 'proto-dhammic-economy-audit',
    title: 'Protocol for Evaluating Buddhist Economic & Development Models',
    subfield: 'dhammic-socialism',
    purpose:
      'To compare Dhammic Socialism, Sarvodaya Shramadana, and GNH sufficiency models against both laissez-faire capitalism and Marxist materialism.',
    steps: [
      {
        phase: '1. Anthropological Premise Check',
        operation:
          'Determine whether the model assumes humans are insatiable utility-maximizers (homo economicus) or conditioned beings capable of sufficiency and generosity.',
        edgeCaseFailure:
          'Importing GDP growth assumptions uncritically into Buddhist ethics.',
      },
      {
        phase: '2. Holistic Metric Check',
        operation:
          'Verify whether well-being includes relational, ecological, and spiritual dimensions (Ten Basic Human Needs, GNH) alongside material basics.',
        edgeCaseFailure:
          'Reducing human flourishing to per-capita income.',
      },
      {
        phase: '3. Political Safeguard Check',
        operation:
          'Check for institutional checks against paternalism or authoritarianism (e.g., guarding against Buddhadasa’s "dharmic dictator" blind spot).',
        edgeCaseFailure:
          'Assuming moral rhetoric alone prevents state corruption.',
      },
    ],
    workedCase: {
      scenario:
        'A military regime cites "Dhammic Socialism" to justify banning independent labor unions and elections.',
      diagnosis:
        'Fails Phase 3: weaponizes Buddhadasa’s royal-moralist language while violating Sulak’s small-b buddhism and Sarvodaya’s participatory equality (samānattatā).',
    },
    applyInDebateOrTeaching:
      'Ideal for comparative political philosophy and Buddhist economics courses.',
  },
];

export const addedWisdom: string[] = [
  'Tiếp Hiện means continuing the wisdom of the ancestors while being courageously present in the midst of today’s suffering. — Thich Nhat Hanh',
  'Do not be idolatrous about or bound to any doctrine, theory, or ideology—even Buddhist ones. — First Mindfulness Training',
  'There is no way to peace; peace is the way: hateful means cannot plant a peaceful world. — Thich Nhat Hanh',
  'Small-b buddhism liberates the oppressed; capital-B Buddhism blesses the state and the market. — Sulak Sivaraksa',
  'GNP rises when we clear-cut forests and sell weapons; Buddhist economics measures sufficiency, community, and ecological health. — After Sulak Sivaraksa',
  'When corporate mindfulness ignores Right Livelihood, it becomes a tranquilizer for unjust workplaces. — After David R. Loy & Ronald Purser',
  'In Dhamma language (phasa tham), heaven and hell are not distant post-mortem addresses; they arise whenever ego-clinging or freedom governs our work. — Buddhadasa Bhikkhu',
  'Jit wang—an empty, free mind—does not sit idle; it works harder and cleaner because it carries no "I" and "mine." — Buddhadasa Bhikkhu',
  'Never confuse moral governance with unchecked autocracy: even Aśokan ideals need democratic accountability. — Lesson from Dhammic Socialism',
  'Sarvodaya’s "No Poverty, No Affluence" translates the Middle Way from personal ethics into village economics. — A. T. Ariyaratne',
  'Dāna, piyavacana, atthacariyā, and samānattatā turn road-building and well-digging into collective awakening. — Sarvodaya Shramadana',
  'Ecological grief is not clinical weakness; it is the compass of an interconnected heart ready for Active Hope. — Joanna Macy',
  'Compulsive consumerism is an attempt to fill the existential "lack" of non-self with endless commodities. — David R. Loy',
  'Honest Eco-Dharma neither invents anachronistic eco-suttas nor ignores early Vinaya restraints against harming living life. — Synthesis of Harris & Schmithausen',
  'In the Yodhājīva Sutta (SN 42.3), the Buddha dismantles the myth of warrior-heaven: killing with hatred never bears wholesome fruit.',
  'When non-duality is severed from the First Precept, even meditation can be enlisted to march and shoot without remorse. — Lesson of Zen at War',
];

export const teachingScripts: TeachingScript[] = [
  {
    id: 'ts-interbeing',
    topic: 'Teaching Interbeing Without Falling into Flat Monism',
    subfield: 'interbeing-tiep-hien',
    noviceExplanation:
      'Hold up a sheet of paper and trace the cloud, rain, sunshine, tree, and logger inside it. Nothing exists as a sealed island; everything inter-is.',
    expertDefense:
      'Interbeing fuses Madhyamaka niḥsvabhāva (emptiness of inherent essence) with Huayan mutual penetration (shishi wu’ai), preserving conventional causal and ethical distinctions rather than collapsing into Advaita substance monism.',
    socraticSequence: [
      'If I burn this paper, did I only destroy wood pulp, or did I affect the work of the sun, cloud, and logger?',
      'If the paper depends on the cloud, does that mean the paper and the cloud are literally identical—can you write on a raincloud?',
      'So how does mutual dependence sharpen moral responsibility toward refugees and pirates without erasing the difference between harm and care?',
    ],
    memorableAnalogy: 'A symphony where violin and cello inter-depend to make music without melting into one instrument.',
    commonAudienceTrap: 'Thinking "we are all one" means individual ethical accountability no longer matters.',
  },
  {
    id: 'ts-structural-dukkha',
    topic: 'Scaling the Three Poisons to Structural Dukkha',
    subfield: 'structural-dukkha-sulak',
    noviceExplanation:
      'Buddhism names greed, anger, and delusion as the roots of suffering. Sulak Sivaraksa shows that modern consumerism, militarism, and propaganda bake those three poisons into our institutions.',
    expertDefense:
      'This structural hermeneutic extends classical Right Livelihood (AN 5.177) and Cakkavatti-Sīhanāda Sutta (DN 26) poverty-crime causality into modern political economy, distinguishing liberative small-b buddhism from state-co-opted capital-B Buddhism.',
    socraticSequence: [
      'When an ad convinces you that your worth depends on buying a new phone every year, is that purely a private psychological flaw?',
      'Why does GNP go up when a forest is clear-cut or a missile is manufactured?',
      'How does mindfulness change when paired with Right Livelihood rather than used solely to cope with workplace burnout?',
    ],
    memorableAnalogy: 'Mopping a flooded floor while leaving the broken corporate water main wide open.',
    commonAudienceTrap: 'Assuming Buddhism only addresses private stress and considers economic systems off-limits.',
  },
  {
    id: 'ts-dhammic-socialism',
    topic: 'Explaining Buddhadasa’s Dhammic Socialism',
    subfield: 'dhammic-socialism',
    noviceExplanation:
      'Buddhadasa observed that in a healthy forest, no tree hoards sunlight or water beyond its need. "Dhammic Socialism" means organizing society around sufficiency and sharing rather than ego-hoarding.',
    expertDefense:
      'Rooted in idappaccayatā, everyday suññatā, and phasa tham, Buddhadasa’s model rejects both capitalist accumulation and violent Marxist materialism—though his Aśokan "dharmic dictator" remarks require democratic correction.',
    socraticSequence: [
      'Can any billionaire claim they created their wealth without relying on roads, teachers, farmers, and ecosystems?',
      'How does Buddhadasa’s "working with an empty mind" (jit wang) differ from laziness or apathy?',
      'Why did democratic Engaged Buddhists like Sulak Sivaraksa push back against Buddhadasa’s praise of a "dharmic dictator"?',
    ],
    memorableAnalogy: 'A stomach that hoards all nutrients instead of sharing them with the limbs kills the whole body.',
    commonAudienceTrap: 'Confusing "Dhammic Socialism" with Soviet-style state Marxism.',
  },
  {
    id: 'ts-sarvodaya',
    topic: 'Sarvodaya Shramadana as Collective Practice',
    subfield: 'sarvodaya-shramadana',
    noviceExplanation:
      'In Sri Lanka, A. T. Ariyaratne organized village work camps where digging a well or building a road together became a shared spiritual practice of generosity and equality.',
    expertDefense:
      'Sarvodaya operationalizes the four brahmavihāras and four saṅgaha-vatthus to secure Ten Basic Human Needs ("No Poverty, No Affluence"), though George Bond and Richard Gombrich highlight tensions with NGO bureaucracy and ethnic conflict.',
    socraticSequence: [
      'How can digging an irrigation ditch with neighbors function as meditation on non-egoism?',
      'Why does Sarvodaya include spiritual and cultural needs alongside clean water in its Ten Basic Needs?',
      'What happens to a grassroots spiritual movement when it accepts millions in international NGO funding during a civil war?',
    ],
    memorableAnalogy: 'We build the road, and the road builds us.',
    commonAudienceTrap: 'Assuming Buddhist awakening is only solitary meditation inside a monastery.',
  },
  {
    id: 'ts-eco-dharma',
    topic: 'Navigating Eco-Dharma Between Macy and Harris',
    subfield: 'eco-dharma-deep-ecology',
    noviceExplanation:
      'Thinkers like Joanna Macy and David Loy connect Buddhist interdependence to protecting the Earth, while historians like Ian Harris remind us not to pretend ancient monks were modern climate scientists.',
    expertDefense:
      'Integrating Macy’s ecological self and Loy’s anattā-lack critique with Schmithausen’s philological recovery (Vinaya Pācittiya 11) and Harris’s anti-teleological caveat yields an intellectually honest constructive Eco-Dharma.',
    socraticSequence: [
      'If early Pāli texts teach that all conditioned things (including forests) are impermanent and dukkha, can we call the Buddha a Deep Ecologist?',
      'Does admitting that early Buddhism wasn’t modern ecology prevent us from using ahiṃsā and non-greed to fight climate collapse today?',
      'How does David Loy’s diagnosis of "anattā anxiety" explain compulsive consumerism?',
    ],
    memorableAnalogy: 'Applying constitutional principles to digital privacy without pretending the founders owned smartphones.',
    commonAudienceTrap: 'Repeating romanticized "Buddhist ecology" slogans without engaging Ian Harris’s textual critique.',
  },
  {
    id: 'ts-war-complicity',
    topic: 'Teaching Zen at War and Buddhist Violence',
    subfield: 'war-violence-complicity',
    noviceExplanation:
      'Although Buddhism teaches non-violence, history shows that Zen masters in imperial Japan and nationalists in Sri Lanka and Thailand sometimes twisted Buddhist ideas to bless war.',
    expertDefense:
      'From Mahāvaṃsa Ch. 25 and Upāyakauśalya casuistry to Brian Victoria’s Zen at War (issatsu tashō, mushin) and Michael Jerryson’s thahan phra, historical cases prove non-duality without strict First Precept accountability can serve state violence.',
    socraticSequence: [
      'In the Yodhājīva Sutta (SN 42.3), what does the Buddha tell a warrior who asks if dying in battle leads to heaven?',
      'How did wartime Zen masters turn "no-mind" (mushin) into a tool for blind military obedience?',
      'What safeguards keep "skillful means" (upāya) from becoming a blank check for state atrocities?',
    ],
    memorableAnalogy: 'A powerful jet engine (meditative concentration) without a rudder or brakes (precepts).',
    commonAudienceTrap: 'Believing Buddhism is uniquely immune to religious nationalism and violence.',
  },
  {
    id: 'ts-bhikkhuni',
    topic: 'Unpacking the Bhikkhunī Ordination Debate',
    subfield: 'bhikkhuni-gender-ethics',
    noviceExplanation:
      'The Buddha affirmed that women can reach full enlightenment just like men, yet institutional rules made nuns subordinate—and when the Theravāda nuns’ lineage died out, conservatives claimed it could never be restarted.',
    expertDefense:
      'Distinguishing soteriological inclusiveness (AN 8.51, Somā Sutta) from institutional androcentrism (garudhamma), Sakyadhita reformers and Bhikkhu Anālayo’s comparative Vinaya research validate restoration via Dharmaguptaka transmission and Cullavagga X.2.',
    socraticSequence: [
      'How can a text affirm women’s equal capacity for arahantship while imposing the Eight Garudhammas?',
      'Why does Cullavagga X’s dual-Saṅgha rule create a legal bottleneck once a local nuns’ lineage disappears?',
      'How did the 1998 Bodh Gaya ordination use East Asian Dharmaguptaka nuns to close a 1,500-year historical circle?',
    ],
    memorableAnalogy: 'Replanting an heirloom Sri Lankan orchard from cuttings preserved for centuries in a sister garden.',
    commonAudienceTrap: 'Confusing institutional subordination in the Vinaya with a denial of women’s spiritual capacity.',
  },
];
