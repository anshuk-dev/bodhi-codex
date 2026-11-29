import type {
  ArgumentReconstruction,
  ConceptualChain,
  OperationalProtocol,
  TeachingScript,
} from '../../../types/philosophy.ts';

export const addedChains: ConceptualChain[] = [
  {
    id: 'chain-nga-to-kadampa-lamrim',
    title: 'From Samye Synthesis to Kadampa Lojong Architecture',
    subfield: 'nga-dar-phyi-dar',
    arcSummary:
      'Traces how 8th-century Indian gradualism and tantric esotericism survived imperial collapse to crystallize into Atiśa’s three-tier path and Kadampa mind-training.',
    synthesisTakeaway:
      'Tibetan scholasticism did not invent a split between ethics and meditation; Atiśa fused Vinaya, Madhyamaka, and Tantra into a single progressive ladder.',
    linkedConceptIds: [
      'nga-dar-imperial-synthesis',
      'bsam-yas-debate-aftermath',
      'phyi-dar-lo-tsawa-revival',
      'bodhipathapradipa-three-scopes',
      'kadampa-lojong-mind-training',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Imperial Triad at Samye',
        thinkerOrText: 'Śāntarakṣita, Padmasambhava & Trisong Detsen (8th c.)',
        claim:
          'Śāntarakṣita establishes monastic Vinaya and Yogācāra–Svātantrika philosophy while Padmasambhava tames local obstacles and transmits inner Vajrayāna.',
        transitionWhy:
          'This twin foundation raises the urgent question of whether sudden non-conceptual quietism can bypass gradual philosophical and ethical training.',
      },
      {
        stepNumber: 2,
        label: 'Kamalaśīla’s Gradualist Verdict',
        thinkerOrText: 'Kamalaśīla, Bhāvanākrama I–III',
        claim:
          'Blank cessation of thought (Moheyan’s amanasikāra) only suspends delusion temporarily; analytical vipaśyanā joined with bodhisattva accumulation is required to uproot ignorance.',
        transitionWhy:
          'After Langdarma’s persecution and the Fragmentation era, unregulated tantric literalism re-emerged, threatening Kamalaśīla’s synthesis.',
      },
      {
        stepNumber: 3,
        label: 'Western Tibetan Restoration',
        thinkerOrText: 'Yeshe Ö, Rinchen Zangpo & Atiśa (10th–11th c.)',
        claim:
          'Guge monarchs sponsor exact Sanskrit re-translations and invite Atiśa, whose Bodhipathapradīpa ranks practitioners into Three Scopes culminating in regulated Mantra.',
        transitionWhy:
          'Once the doctrinal ladder is secured, Atiśa’s Tibetan heirs need an intimate daily psychological method to dismantle self-cherishing.',
      },
      {
        stepNumber: 4,
        label: 'Kadampa Mind-Training (Lojong)',
        thinkerOrText: 'Dromtön, Langri Tangpa & Chekawa (Blo sbyong don bdun ma)',
        claim:
          'Equalizing and exchanging self and other (tonglen) operationalizes Śāntideva’s bodhicitta and emptiness directly inside adversity and interpersonal conflict.',
        transitionWhy:
          'This Kadampa template becomes the shared backbone later inherited by Gampopa’s Kagyu, Sakya Paṇḍita, and Tsongkhapa’s New Kadampa (Gelug).',
      },
    ],
  },
  {
    id: 'chain-sangphu-to-sapa-nominalism',
    title: 'From Phya pa’s Sangphu Realism to Sakya Paṇḍita’s Anti-Realism',
    subfield: 'sakya-pandita-realism',
    arcSummary:
      'Follows the epistemic battle over universals (spyi) and monastic debate rules between Sangphu Neuthog and Sakya.',
    synthesisTakeaway:
      'Sakya Paṇḍita overturned Phya pa’s realist ontology of universals while preserving Dharmakīrti’s inferential engine—even as Phya pa’s debate style conquered Tibetan monasteries.',
    linkedConceptIds: [
      'phya-pa-bsdus-grwa',
      'spyi-anti-realism',
      'tshad-ma-rigs-gter-apoha',
      'sapa-epistemic-realist-polemic',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Sangphu Debate Revolution',
        thinkerOrText: 'Ngok Loden Sherab & Phya pa Chos kyi seng ge (11th–12th c.)',
        claim:
          'Phya pa systemizes Dharmakīrti into Collected Topics (bsdus grwa) and thal ’gyur debate, treating universals (spyi) and negations as objective knowables (gzhal bya).',
        transitionWhy:
          'Treating universals and mental concepts as externally existent entities collides with Dharmakīrti’s strict particularism.',
      },
      {
        stepNumber: 2,
        label: 'Recovering Sanskrit Dharmakīrti',
        thinkerOrText: 'Sakya Paṇḍita, Tshad ma rigs gter (13th c.)',
        claim:
          'Reading Dharmakīrti directly in Sanskrit, Sakya Paṇḍita proves that only momentary particulars (rang mtshan) exist objectively; universals (spyi) are conceptual projections formed by exclusion (gzhan sel / apoha).',
        transitionWhy:
          'If logic deals only with conceptual constructs, how does Pramāṇa remain relevant to liberation?',
      },
      {
        stepNumber: 3,
        label: 'Epistemology as Soteriological Gatekeeper',
        thinkerOrText: 'Sakya Paṇḍita, Thub pa’i dgongs gsal & Sdom gsum rab dbye',
        claim:
          'Pramāṇa exposes conceptual error and verifies the Buddha as a reliable guide, clearing the ground for Madhyamaka freedom from extremes and regulated Three-Vow practice.',
        transitionWhy:
          'Tsongkhapa will later borrow Phya pa’s bsdus grwa machinery while trying to combine Dharmakīrtian conventional validity with Candrakīrti’s Prāsaṅgika.',
      },
    ],
  },
  {
    id: 'chain-tsongkhapa-dgag-bya-precision',
    title: 'Tsongkhapa’s Surgical Isolation of the Object of Negation (Dgag bya)',
    subfield: 'tsongkhapa-gelug-prasangika',
    arcSummary:
      'Traces the exact analytical sequence by which Gelug Prāsaṅgika preserves conventional reality while completely negating intrinsic existence.',
    synthesisTakeaway:
      'For Tsongkhapa, failing to pinpoint innate reification (bden grub) guarantees either nihilistic devastation of karma or eternalist compromise.',
    linkedConceptIds: [
      'dgag-bya-identification',
      'khyab-ches-khyab-chungs',
      'bden-grub-svabhava-target',
      'med-dgag-non-affirming-negation',
      'tha-snyad-tshad-ma-conventional-pramana',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Diagnosing the Twin Cliffs',
        thinkerOrText: 'Tsongkhapa, Lam rim chen mo (Vipaśyanā)',
        claim:
          'Earlier Tibetan readings fall either into over-negation (khyab ches, negating mere existence) or under-negation (khyab chungs, sparing subtle intrinsic essence).',
        transitionWhy:
          'To avoid both cliffs, the meditator must first identify precisely what innate ignorance grasps at.',
      },
      {
        stepNumber: 2,
        label: 'Targeting True Establishment (Bden grub)',
        thinkerOrText: 'Tsongkhapa, Legs bshad snying po',
        claim:
          'The object of negation (dgag bya) is existence from its own side (rang ngos nas grub pa / bden grub)—even conventionally—leaving mere nominal imputation (ming rkyang btags yod) untouched.',
        transitionWhy:
          'What kind of negation results once true establishment is negated?',
      },
      {
        stepNumber: 3,
        label: 'Strict Non-Affirming Negation (Med dgag)',
        thinkerOrText: 'Tsongkhapa, Rtsa she ṭīk chen',
        claim:
          'Emptiness is strictly a non-affirming negation (med dgag), clearing away bden grub without positing any unconditioned residual substance behind phenomena.',
        transitionWhy:
          'If nothing exists from its own side and ultimate truth is mere absence, what grounds everyday logic and morality?',
      },
      {
        stepNumber: 4,
        label: 'Conventional Valid Cognition (Tha snyad tshad ma)',
        thinkerOrText: 'Tsongkhapa, Dbu ma dgongs pa rab gsal',
        claim:
          'Dependent origination and emptiness entail each other: unanalyzed conventional valid cognition reliably establishes fire, karma, and Buddhahood precisely because nothing is rigidly self-existent.',
        transitionWhy:
          'Yet Gorampa and Taktsang will attack this exact step as a contradictory hybrid of Candrakīrti and Dharmakīrti.',
      },
    ],
  },
  {
    id: 'chain-sakya-counter-offensive',
    title: 'The 15th-Century Sakya Counter-Offensive Against Tsongkhapa',
    subfield: 'gorampa-sakya-critique',
    arcSummary:
      'Maps how Rendawa’s Sakya heirs—Taktsang, Gorampa, and Shākya Chokden—dismantled Tsongkhapa’s Gelug Prāsaṅgika innovations.',
    synthesisTakeaway:
      'The Sakya critique refuses to separate conventional reliability from ultimate inconceivability, insisting authentic Madhyamaka transcends all four extremes (spros bral).',
    linkedConceptIds: [
      'taktsang-eighteen-contradictions',
      'gorampa-chad-rtag-critique',
      'lta-bai-shan-byed-nihilism-diagnosis',
      'spros-bral-four-extremes',
      'snang-stong-zung-jug',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Exposing the Candrakīrti–Dharmakīrti Tension',
        thinkerOrText: 'Taktsang Lotsawa, Grub mtha’ kun shes',
        claim:
          'Tsongkhapa’s "Eighteen Contradictions" arise from forcing Candrakīrti—who explicitly rejects intrinsic pramāṇa and thesis-holding—into Dharmakīrti’s pramāṇa framework.',
        transitionWhy:
          'Beyond methodological tension, Gorampa diagnoses a deeper ontological error in Tsongkhapa’s Two Truths.',
      },
      {
        stepNumber: 2,
        label: 'The Double Accusation (Chad & Rtag)',
        thinkerOrText: 'Gorampa Sönam Senge, Lta ba’i shan ’byed',
        claim:
          'Qualifying Madhyamaka negation with "truly established" spares conventional objects (rtag lta / eternalism), while defining ultimate truth as mere non-affirming negation (med dgag) reduces emptiness to an intellectual void (chad lta / nihilism).',
        transitionWhy:
          'What must replace both med dgag nihilism and Dolpopa’s substantialist eternalism?',
      },
      {
        stepNumber: 3,
        label: 'Freedom from the Four Extremes (Spros bral)',
        thinkerOrText: 'Gorampa, Nges don rab gsal',
        claim:
          'Reasoning uses med dgag only provisionally (approximate ultimate) to clear conceptual grasping; the true ultimate is spros bral—beyond existence, non-existence, both, and neither.',
        transitionWhy:
          'In meditative realization, spros bral reveals the indivisible unity of phenomenal appearance and emptiness.',
      },
      {
        stepNumber: 4,
        label: 'Appearance–Emptiness Non-Duality',
        thinkerOrText: 'Gorampa & Sakya Lam ’bras Tradition',
        claim:
          'Snang stong zung ’jug unifies sūtra emptiness with tantric non-duality (’khor ’das dbyer med), rendering Tsongkhapa’s separate conventional-pramāṇa safety net unnecessary.',
        transitionWhy:
          'Meanwhile, Shākya Chokden pushed Sakya further by validating Yogācāra Alīkākāra as an equal partner to Niḥsvabhāva Madhyamaka.',
      },
    ],
  },
  {
    id: 'chain-dolpopa-to-taranatha-shentong',
    title: 'Development of Jonang Shentong: Dolpopa to Tāranātha',
    subfield: 'dolpopa-jonang-shentong',
    arcSummary:
      'Follows the doctrinal formation, scriptural hermeneutics, and institutional survival of Other-Emptiness (gzhan stong).',
    synthesisTakeaway:
      'Jonang Shentong is not a rejection of emptiness, but a bifurcation between self-empty conditioned illusions and an other-empty unconditioned Dharmadhātu.',
    linkedConceptIds: [
      'gzhan-stong-shentong',
      'rang-stong-vs-gzhan-stong',
      'dolpopa-three-turnings-hermeneutic',
      'shentong-trisvabhava-realignment',
      'taranatha-jonang-systematization',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Kālacakra & Third-Turning Convergence',
        thinkerOrText: 'Dolpopa Sherab Gyaltsen, Ri chos nges don rgya mtsho (14th c.)',
        claim:
          'Synthesizing the Kālacakra Tantra with the Uttaratantra and Mahāparinirvāṇa Sūtra, Dolpopa concludes that the Third Turning alone is strictly definitive (nges don).',
        transitionWhy:
          'To harmonize this with Nāgārjuna’s Second Turning negations, Dolpopa distinguishes two radically different modes of emptiness.',
      },
      {
        stepNumber: 2,
        label: 'Rang stong vs. Gzhan stong Division',
        thinkerOrText: 'Dolpopa, Bka’ bsdu bzhi pa',
        claim:
          'Conditioned relative phenomena (parikalpita and paratantra) are empty of themselves (rang stong), whereas the unconditioned Perfected Nature (pariniṣpanna / Dharmadhātu) is empty only *of* adventitious stains (gzhan stong).',
        transitionWhy:
          'Dolpopa’s fierce assertion of eternal, blissful Buddha-nature invited widespread Gelug and Sakya charges of crypto-Vedānta.',
      },
      {
        stepNumber: 3,
        label: 'Tāranātha’s Scholarly Moderation',
        thinkerOrText: 'Jetsun Tāranātha, Gzhan stong snying po (16th–17th c.)',
        claim:
          'Tāranātha differentiates Nāgārjuna’s analytical works (rang stong) from his praise hymns (gzhan stong), framing Shentong as "Great Madhyamaka" rather than anti-Madhyamaka.',
        transitionWhy:
          'Though political suppression closed Jonang centers in central Tibet in the 17th century, Tāranātha’s texts directly nourished Karma Kagyu and Rimé syntheses.',
      },
    ],
  },
  {
    id: 'chain-kagyu-mahamudra-evolution',
    title: 'Kagyu Philosophical Evolution: Gampopa to Mikyö Dorje & Rimé',
    subfield: 'kagyu-mahamudra-synthesis',
    arcSummary:
      'Traces how Kagyu moved from Gampopa’s Sūtra–Mahāmudrā synthesis through Rangjung Dorje’s Buddha-nature framework to Mikyö Dorje’s scholastic defense and Rimé.',
    synthesisTakeaway:
      'Kagyu Mahāmudrā is neither anti-scholastic quietism nor uncritical Dolpopa eternalism; its greatest masters defended ordinary awareness through both Yogācāra and Candrakīrti.',
    linkedConceptIds: [
      'gampopa-sutra-mahamudra',
      'sahaja-mahamudra',
      'rangjung-dorje-buddha-nature',
      'mikyo-dorje-shentong-defense',
      'padma-karpo-tha-mal-shes-pa',
      'rime-nonsectarian-synthesis',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Confluence of Two Rivers',
        thinkerOrText: 'Gampopa, Dwags po’i thar rgyan (12th c.)',
        claim:
          'Gampopa fuses Kadampa gradual stages with Indian Sahaja Mahāmudrā, teaching direct recognition of co-emergent mind (lhan cig skyes sbyor) via Buddha-nature.',
        transitionWhy:
          'Sakya Paṇḍita’s dkar po chig thub attack forces Kagyu masters to articulate a watertight doctrinal foundation.',
      },
      {
        stepNumber: 2,
        label: 'Yogācāra–Tantra Architecture',
        thinkerOrText: '3rd Karmapa Rangjung Dorje, Zab mo nang don & Rnam shes ye shes ’byed pa',
        claim:
          'Luminous Buddha-nature underpins both subtle-body tantra and the transformation of the eight consciousnesses into five wisdoms.',
        transitionWhy:
          'By the 16th century, Gelug Prāsaṅgika dominance demands an explicit Madhyamaka defense of Kagyu Mahāmudrā.',
      },
      {
        stepNumber: 3,
        label: 'Scholastic Defense of Ordinary Mind',
        thinkerOrText: '8th Karmapa Mikyö Dorje & Drukpa Padma Karpo (16th c.)',
        claim:
          'Mikyö Dorje uses Candrakīrti to critique Gelug dualism while defending nuanced Kagyu Shentong; Padma Karpo shows Maitrīpa’s amanasikāra and ordinary awareness (tha mal shes pa) are pure Madhyamaka.',
        transitionWhy:
          'This cumulative Kagyu synthesis flows directly into Jamgön Kongtrul’s 19th-century Rimé treasury.',
      },
    ],
  },
  {
    id: 'chain-longchenpa-to-mipham',
    title: 'Nyingma Synthesis: From Longchenpa’s Seven Treasuries to Mipham’s Beacon',
    subfield: 'nyingma-dzogchen-mipham',
    arcSummary:
      'Follows Nyingma’s internal codification of Atiyoga by Longchenpa and its 19th-century dialectical reconciliation with Gelug Madhyamaka by Ju Mipham.',
    synthesisTakeaway:
      'Longchenpa mapped the luminous Ground (ka dag + lhun grub); Mipham proved that Candrakīrti’s emptiness and Longchenpa’s rigpa meet without contradiction.',
    linkedConceptIds: [
      'theg-pa-dgu-nine-vehicles',
      'rigpa-vs-sems',
      'ka-dag-primordial-purity',
      'lhun-grub-spontaneous-presence',
      'gzhi-triune-ground-ontology',
      'mipham-nges-shes-sgron-me',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Categorizing the Nine Vehicles',
        thinkerOrText: 'Rongzompa & Longchenpa, Theg mchog mdzod',
        claim:
          'Atiyoga (Dzogchen) stands atop the nine vehicles not by negating Sūtra and Outer/Inner Tantra, but by directly recognizing the non-dual Ground beyond causal fabrication.',
        transitionWhy:
          'How is this Ground structured so that it avoids both nihilism and Hindu substantialism?',
      },
      {
        stepNumber: 2,
        label: 'Ka dag & Lhun grub in the Triune Ground',
        thinkerOrText: 'Longchenpa, Tshig don mdzod & Chos dbyings mdzod (14th c.)',
        claim:
          'The Ground unites empty Essence (ngo bo = ka dag), luminous Nature (rang bzhin = lhun grub), and Compassionate Responsiveness (thugs rje); failing to recognize this display generates conceptual mind (sems), while recognizing it reveals rigpa.',
        transitionWhy:
          'Centuries later, Gelug scholars challenge whether Dzogchen’s positive language about rigpa violates Prāsaṅgika emptiness.',
      },
      {
        stepNumber: 3,
        label: 'Mipham’s Dialectical Bridge',
        thinkerOrText: 'Ju Mipham Gyatso, Nges shes sgron me (19th c.)',
        claim:
          'Mipham validates Tsongkhapa’s med dgag as the indispensable approximate ultimate for conceptual intellect, yet demonstrates that the true non-conceptual ultimate is appearance-emptiness coalescence—identical with Dzogchen rigpa.',
        transitionWhy:
          'Mipham thus equips Nyingma monasteries with a complete scholastic curriculum alongside direct Menngagde practice.',
      },
    ],
  },
];

export const addedArguments: ArgumentReconstruction[] = [
  {
    id: 'arg-kamalasila-anti-quietism',
    title: 'Kamalaśīla’s Refutation of Blank-Mind Quietism (Samye Debate)',
    subfield: 'nga-dar-phyi-dar',
    proponent: 'Kamalaśīla',
    sourceWork: 'Bhāvanākrama I & III',
    premises: [
      'Innate ignorance (avidyā) is an active, deeply rooted cognitive superimposition (adhyāropa) of intrinsic selfhood onto phenomena.',
      'Mere cessation of conceptual activity (amanasikāra as mental blanking) suspends explicit thoughts temporarily, just like deep sleep or fainting, without examining or refuting the cognitive error.',
      'Only penetrating analytical discernment (pratyavekṣaṇā / vipaśyanā) investigating phenomena and seeing their lack of intrinsic nature directly contradicts and eradicates ignorance.',
    ],
    bridgeRule:
      'A psychological state that merely suspends surface conceptualization cannot uproot an active false belief; only direct cognitive insight contradicting the belief’s content eradicates it.',
    conclusion:
      'Therefore, non-conceptual awakening cannot be achieved by mere mental blanking (ston mun); analytical vipaśyanā paired with ethical upāya is indispensable.',
    steelmanVersion:
      'Moheyan may reply that all conceptual analysis—even Madhyamaka reasoning—is itself dualistic clinging (white clouds still obscure the sun just like black clouds). Kamalaśīla rejoins that analytical prajñā is like the fire rubbed from two sticks that burns up both the firewood of delusion and finally itself.',
    classicObjection:
      'If analytical thinking is conceptual, how can a conceptual process ever produce a non-conceptual Buddha-gnosis?',
    counterReply:
      'Conceptual analysis is the instrumental cause (upādāna/hetu), not the final state itself: once analytical investigation exhausts every reified referent, conceptuality naturally subsides into non-dual wisdom grounded in insight rather than dullness.',
    seminarDebateMove:
      'Distinguish "pre-analytic mental suspension" (stupor/blankness) from "post-analytic non-conceptuality" (direct seeing after error is dismantled).',
    teachingAnalogy:
      'Turning off the lights in a snake-infested room makes you stop thinking about snakes until morning; turning on a flashlight and seeing only a coiled rope permanently ends the fear.',
  },
  {
    id: 'arg-sapa-apoha-nominalism',
    title: 'Sakya Paṇḍita’s Nominalist Dismantling of Abstract Universals (Spyi)',
    subfield: 'sakya-pandita-realism',
    proponent: 'Sakya Paṇḍita Kunga Gyaltsen',
    sourceWork: 'Tshad ma rigs gter (Chapters 1–3)',
    premises: [
      'Whatever exists objectively (don dam par yod pa / rang mtshan) must be capable of causal efficacy (arthakriyā) and possess a unique spatial-temporal locus.',
      'An abstract universal (spyi / sāmānya) posited by Phya pa as an independent knowable would either reside wholly in each particular (violating its unity) or be divided across particulars (destroying its universality), and performs no causal work apart from particulars.',
      'Every linguistic and inferential "universal" arises strictly when conceptual thought projects a shared exclusion of non-members (gzhan sel / apoha) onto causally similar particulars.',
    ],
    bridgeRule:
      'What fails every coherent mereological relation to particulars and lacks causal efficacy cannot be an objective entity; it is a nominal construct.',
    conclusion:
      'Therefore, universals (spyi) and abstract relations are conceptual imputations rather than objectively existing knowables.',
    steelmanVersion:
      'Phya pa’s Sangphu school counters that if universals are totally unreal, then valid inference ("because it is produced, sound is impermanent") would lack any objective truth-maker. Sakya Paṇḍita responds that the *particulars’* causal similarity grounds conventional truth without reifying a third abstract entity hovering over them.',
    classicObjection:
      'If you deny all universals, isn’t even your statement "no universals exist" relying on the universal "universal"?',
    counterReply:
      'Conventional discourse uses apoha exclusions pragmatically like pointing a finger at the moon; using a conceptual label to negate objective reification does not endow the label with Platonic existence.',
    seminarDebateMove:
      'Ask the Sangphu realist: "Does the universal \'potness\' sit inside one clay pot in Lhasa and simultaneously inside another in Bodhgaya—if so, how does breaking the Lhasa pot leave potness intact?"',
    teachingAnalogy:
      'A "constellation" helps sailors navigate by grouping stars visually, yet no cosmic wire connects Orion’s belt in outer space.',
  },
  {
    id: 'arg-sapa-against-dkar-po-chig-thub',
    title: 'Sakya Paṇḍita’s Causal-Parity Critique of "White Panacea" (Dkar po chig thub)',
    subfield: 'sakya-pandita-realism',
    proponent: 'Sakya Paṇḍita Kunga Gyaltsen',
    sourceWork: 'Sdom gsum rab dbye (Ch. 2–3)',
    premises: [
      'Every authentic Buddhist fruit (Buddhahood’s Rūpakāya and Dharmakāya) requires commensurate causes: vast accumulation of merit (ethical conduct, generosity, vows) and wisdom.',
      'The so-called "white panacea" (dkar po chig thub) claims that resting in a single uncontrived recognition of mind’s nature suffices alone to yield Buddhahood without Vinaya vows, merit accumulation, or tantric empowerment.',
      'Furthermore, Vajrayāna Mahāmudrā is canonically defined in Indian siddha texts as the wisdom arising specifically from the four tantric empowerments (dbang bzhi) and completion-stage subtle-body yoga.',
    ],
    bridgeRule:
      'A fruit requiring dual causal complexes (merit + wisdom, or tantric empowerment + completion yoga) cannot arise from a single isolated non-conceptual resting technique.',
    conclusion:
      'Therefore, Sūtra-only "white panacea" Mahāmudrā divorced from vows, merit, and tantric empowerment is neither authentic Sūtra nor authentic Tantra.',
    steelmanVersion:
      'Sakya Paṇḍita does not deny the reality of sudden Mahāmudrā insight; he insists such insight only ripens as genuine Vajrayāna realization when anchored in the Three Vows and valid Abhiṣeka.',
    classicObjection:
      'Kagyu defenders (like the 8th Karmapa) reply that Gampopa never rejected merit or vows—his Sūtra Mahāmudrā explicitly presupposes Kadampa refuge, renunciation, and bodhicitta, and Indian texts like Ratnagotravibhāga point directly to Buddha-nature.',
    counterReply:
      'Sakya Paṇḍita grants that Gampopa’s full gradual curriculum includes merit, yet insists his polemic targets precisely those reckless epigones (like Lama Zhang’s militant or antinomian imitators) who turned direct pointing into an excuse to discard discipline and empowerment.',
    seminarDebateMove:
      'Separate the *strawman of antinomian shortcuts* (which even Kagyu masters reject) from the *legitimate doctrinal dispute* over whether Mahāmudrā realization can occur prior to Anuttarayoga empowerment.',
    teachingAnalogy:
      'Even a brilliant medical intuition cannot legally qualify someone as a surgeon if they refuse anatomy lab, sterile protocol, and residency.',
  },
  {
    id: 'arg-tsongkhapa-emptiness-entails-causality',
    title: 'Tsongkhapa’s Equivalence of Emptiness and Dependent Origination',
    subfield: 'tsongkhapa-gelug-prasangika',
    proponent: 'Je Tsongkhapa',
    sourceWork: 'Lam rim chen mo; Rten ’brel bstod pa (In Praise of Dependent Origination)',
    premises: [
      'If a phenomenon possessed intrinsic, self-established existence (rang bzhin gyis grub pa / bden grub), it would exist autonomously without depending on causes, parts, or conceptual imputation.',
      'Whatever exists autonomously and independently cannot undergo production, cessation, change, or causal interaction—freezing the universe into static impotence.',
      'Conversely, precisely because phenomena are completely empty of intrinsic existence (bden stong), they exist solely in dependence on causes, conditions, and nominal designation (rten ’byung).',
    ],
    bridgeRule:
      'Intrinsic independence and causal/conceptual dependence are mutually exclusive contradictories; negating one entails the possibility of the other.',
    conclusion:
      'Therefore, emptiness of true establishment does not destroy conventional causality and ethics—it is the sole condition making causality, karma, and liberation possible.',
    steelmanVersion:
      'Even an empiricist realist might think "real things need solid essences to push each other around." Tsongkhapa flips that intuition completely: solid, self-contained essences could never interact or change; *only* empty, relational nodes can participate in causal networks.',
    classicObjection:
      'If things exist merely by conceptual imputation (ming rkyang btags yod), why can’t I call a stone "gold" and pay my debts with it?',
    counterReply:
      'Nominal imputation is constrained by conventional valid cognition (tha snyad tshad ma) and unanalyzed causal functionality: a stone lacks the conventional causal efficacy (arthakriyā) and shared linguistic basis required for valid "gold" imputation.',
    seminarDebateMove:
      'Quote Nāgārjuna’s MMK 24.18–19 ("For whom emptiness is possible, everything is possible") to show Tsongkhapa’s tha snyad tshad ma is orthodox Nāgārjunian reasoning.',
    teachingAnalogy:
      'Money works *precisely because* a $100 bill has no intrinsic worth as edible grain or metal—its emptiness of intrinsic substance is what lets it circulate everywhere in exchange.',
  },
  {
    id: 'arg-tsongkhapa-against-svasamvedana',
    title: 'Tsongkhapa’s Prāsaṅgika Refutation of Reflexive Awareness (Rang rig)',
    subfield: 'tsongkhapa-gelug-prasangika',
    proponent: 'Je Tsongkhapa (following Candrakīrti & Śāntideva)',
    sourceWork: 'Dbu ma dgongs pa rab gsal (on Madhyamakāvatāra 6.72–76)',
    premises: [
      'Proponents of svasaṃvedana (Dignāga, Dharmakīrti, Śāntarakṣita) argue that later memory ("I saw blue") proves the prior cognition must have directly cognized itself at the moment of seeing.',
      'For an action (cognizing) to occur, agent, object, and instrument cannot be numerically identical; a blade cannot cut itself, and a single cognition cannot simultaneously be subject and object without internal self-establishment.',
      'Memory of "having seen blue" is fully explained conventionally without svasaṃvedana: the original perceptual cognition grasped blue, and a subsequent conceptual memory recalls both blue and—through relational dependency—the subjective event of seeing.',
    ],
    bridgeRule:
      'An explanatory postulate (svasaṃvedana) that introduces an unviable self-relational ontology and is unnecessary to explain the target phenomenon (memory) must be rejected even conventionally.',
    conclusion:
      'Therefore, reflexive awareness (rang rig) exists neither ultimately nor conventionally.',
    steelmanVersion:
      'Dharmakīrti replies via the "lamp analogy": just as a lamp illuminates a pot and itself simultaneously without needing a second lamp, awareness is self-luminous. Tsongkhapa counters (via Candrakīrti) that a lamp is never in darkness to begin with, so "illuminating itself" is an empty metaphor—it merely illuminates visible objects.',
    classicObjection:
      'Ju Mipham objects that if consciousness doesn’t know itself as it occurs, how could an unconscious subjective act ever generate first-person memory ("*I* saw blue") rather than mere third-person memory ("blue existed")?',
    counterReply:
      'Tsongkhapa replies that the subject and object belong to one dependent conventional continuum; when a later mind recalls "blue," it recalls blue *as experienced* through conventional causal continuity without positing an intrinsic self-knowing faculty.',
    seminarDebateMove:
      'Ask: "If memory requires svasaṃvedana, must svasaṃvedana itself be cognized by another awareness to be remembered?" (Dharmakīrti stops the regress by making svasaṃvedana self-luminous; Tsongkhapa denies the first step needs to start at all.)',
    teachingAnalogy:
      'A camera lens photographs the mountain without having to bend backward and photograph its own glass surface; looking at the photo later still tells you where the camera stood.',
  },
  {
    id: 'arg-gorampa-med-dgag-critique',
    title: 'Gorampa’s Refutation of Tsongkhapa’s "Mere Absence" (Med dgag) Ultimate',
    subfield: 'gorampa-sakya-critique',
    proponent: 'Gorampa Sönam Senge',
    sourceWork: 'Lta ba’i shan ’byed (Distinguishing the Views)',
    premises: [
      'Ultimate truth (paramārthasatya) in Madhyamaka is explicitly defined by Nāgārjuna (MMK 18.9) and Candrakīrti as beyond conceptual proliferation (niṣprapañca / spros bral) and free of all four extremes of the tetralemma: existence, non-existence, both, and neither.',
      'A non-affirming negation (med dgag)—such as "a vase lacks true establishment"—is strictly the negation-side of a binary conceptual opposition (affirmation vs. negation), corresponding to the second extreme ("non-existence") when taken as the final referent.',
      'Tsongkhapa defines ultimate truth strictly as this med dgag apprehended by conceptual analytical reason, while preserving conventional existence as established by tha snyad tshad ma.',
    ],
    bridgeRule:
      'Anything apprehended within the binary of affirmation/negation falls inside the Four Extremes (spros pa) and therefore cannot be the genuine ultimate truth.',
    conclusion:
      'Therefore, Tsongkhapa’s identification of the ultimate with med dgag falls into conceptual nihilism (chad lta), while his preservation of conventional existence falls into subtle eternalism (rtag lta).',
    steelmanVersion:
      'Gorampa grants that med dgag is an essential *provisional* pedagogy ("approximate ultimate") to break naive realism—like using one thorn to pull out another—so long as one does not mistake the thorn of negation for the unelaborated sky of spros bral.',
    classicObjection:
      'Gelug scholars counter that if the ultimate cannot be identified as a non-affirming negation of intrinsic existence, then meditation on emptiness loses any definite object and collapses into vague quietism.',
    counterReply:
      'Gorampa answers that direct meditative wisdom (mnyam gzhag ye shes) does not grasp an object at all—not even an absence! Freedom from extremes is realized precisely when the dualistic subject-object scaffold dissolves.',
    seminarDebateMove:
      'Force the distinction between *conceptual negation as a clearing tool* (approximate ultimate) and *non-dual dissolution of all four extremes* (actual ultimate).',
    teachingAnalogy:
      'Saying "the mirror has no dust" clears away your mistake about dust; staring forever at "the absence of dust" still keeps you thinking about dust instead of just seeing clearly.',
  },
  {
    id: 'arg-dolpopa-shentong-syllogism',
    title: 'Dolpopa’s Bifurcated Emptiness Argument (Shentong over Rangtong)',
    subfield: 'dolpopa-jonang-shentong',
    proponent: 'Dolpopa Sherab Gyaltsen',
    sourceWork: 'Ri chos nges don rgya mtsho (Mountain Doctrine)',
    premises: [
      'Every scriptural statement of emptiness requires both a *locus* that remains and an *adventitious overlay* that is absent from it (per the Cūḷasuññata Sutta and Madhyāntavibhāga 1.1–2: "When something is absent from a place, that place is empty of it, while what remains truly exists there").',
      'If *both* conditioned saṃsāra and the unconditioned Dharmadhātu were self-empty (rang stong)—lacking all intrinsic reality—there would be no luminous ground of liberation, reducing nirvāṇa to annihilation and contradicting the Third Turning’s affirmation of permanent, pure Buddha-nature.',
      'Therefore, conditioned relative phenomena (parikalpita and paratantra) are wholly self-empty (rang stong), whereas the unconditioned Perfected Nature (pariniṣpanna / Dharmadhātu) is empty *only of* those relative stains (gzhan stong) while remaining full of intrinsic Buddha-qualities.',
    ],
    bridgeRule:
      'Universal self-emptiness leads to nihilism unless an unconditioned, non-dual reality remains empty only of adventitious dualities.',
    conclusion:
      'Therefore, ultimate reality is strictly other-empty (gzhan stong), and Third-Turning Buddha-nature sūtras are definitive (nges don).',
    steelmanVersion:
      'Dolpopa’s argument brilliantly rescues positive soteriology: how can awakening occur if there is zero luminous potential already inherent in reality, and how can an unconditioned nirvāṇa ever arise from purely conditioned causes?',
    classicObjection:
      'Tsongkhapa and Gorampa object that any reality possessing "intrinsic, unconditioned existence from its own side" violates Nāgārjuna’s universal dictum (MMK 24.19: "There exists nothing whatsoever that is not empty of intrinsic nature").',
    counterReply:
      'Dolpopa (and Tāranātha) replies that Nāgārjuna’s MMK targets *conditioned things* and conceptual extremes, whereas Nāgārjuna’s own Dharmadhātustava explicitly celebrates the luminous, non-arising Dharmadhātu present inside all beings like butter inside milk.',
    seminarDebateMove:
      'Point directly to the two-fold hermeneutic of Nāgārjuna: Yuktikāya (analytical texts) vs. Stavakāya (hymns of praise). Does Nāgārjuna speak with one voice or two?',
    teachingAnalogy:
      'Clearing fog off a mountain lake leaves the water itself completely intact—empty of fog, not empty of water.',
  },
  {
    id: 'arg-mikyo-dorje-ordinary-mind',
    title: 'Mikyö Dorje’s Defense of Mahāmudrā Ordinary Awareness',
    subfield: 'kagyu-mahamudra-synthesis',
    proponent: '8th Karmapa Mikyö Dorje',
    sourceWork: 'Dwags brgyud grub pa’i shing rta; Phyag chen rgyas pa',
    premises: [
      'Gelug critics assert that direct Mahāmudrā resting in uncontrived "ordinary awareness" (tha mal gyi shes pa) without first generating a conceptual inferential image of emptiness is non-Buddhist or Moheyan-style quietism.',
      'In authentic Indian Mahāmudrā (Saraha, Tilopa, Maitrīpa) and Candrakīrti’s Madhyamakāvatāra, conceptual proliferation (prapañca) is itself the root of saṃsāra, while primordial mind-nature is already co-emergently free of intrinsic existence.',
      'When a qualified disciple, prepared by devotion, renunciation, and guru-pointing, directly recognizes the empty-luminous nature of a present thought, that recognition *is* direct prajñā perceiving emptiness without needing an intermediate syllogistic construct of med dgag.',
    ],
    bridgeRule:
      'Direct non-dual recognition of mind’s empty-luminous nature fulfills the exact soteriological function of Madhyamaka insight without requiring scholastic inferential mediation at the moment of recognition.',
    conclusion:
      'Therefore, Kagyu Mahāmudrā is authentic non-conceptual Madhyamaka wisdom, not Moheyan’s dull amanasikāra.',
    steelmanVersion:
      'Mikyö Dorje concedes that unguided blank staring without recognizing emptiness is useless stupor; what differentiates Mahāmudrā is unmistakable *recognition* (ngo shes) of awareness as simultaneously radiant and ungraspable.',
    classicObjection:
      'How can an ordinary untrained mind skip inferential ascertainment (rigs shes) and reliably distinguish true emptiness from vague restful calm (zhi gnas)?',
    counterReply:
      'Through the lineage guru’s pointing-out transmission (ngo sprod) combined with analytical testing when doubts arise—just as Padma Karpo and Gampopa pair sharp Madhyamaka checking with direct resting.',
    seminarDebateMove:
      'Compare the Gelug requirement ("inference before direct yogic perception") against the Kagyu/Nyingma path ("direct pointing-out by a master, confirmed by Madhyamaka analysis").',
    teachingAnalogy:
      'You can recognize your friend’s face instantly when someone points him out in a crowd without first computing his facial geometry from an algebraic formula.',
  },
  {
    id: 'arg-mipham-beacon-two-truths',
    title: 'Ju Mipham’s Reconciliation of Gelug Med dgag and Dzogchen Rigpa',
    subfield: 'nyingma-dzogchen-mipham',
    proponent: 'Ju Mipham Gyatso',
    sourceWork: 'Nges shes rin po che’i sgron me (Beacon of Certainty, Questions 1 & 3)',
    premises: [
      'Gelug scholars argue that the Madhyamaka view must be a non-affirming negation (med dgag), whereas Nyingma and Kagyu meditators affirm an indivisible coalescence of appearance and emptiness (zung ’jug / rigpa).',
      'When conceptual intellect begins dismantling reified existence, it cannot simultaneously affirm and negate without contradiction; hence, on the *provisional inferential level* (rnam grangs pa’i don dam), Madhyamaka reasoning rightly yields a pure non-affirming negation (med dgag).',
      'Yet once all four conceptual extremes dissolve in non-dual meditative equipoise (rnam grangs ma yin pa’i don dam), what remains is neither a blank void nor a solid entity, but self-knowing luminous emptiness—coalescent rigpa.',
    ],
    bridgeRule:
      'Distinguishing two phases of the ultimate (conceptual approximate ultimate vs. non-conceptual actual ultimate) dissolves the apparent contradiction between pure negation and luminous coalescence.',
    conclusion:
      'Therefore, Tsongkhapa’s med dgag and Longchenpa’s Dzogchen rigpa are sequential phases of one unified Madhyamaka realization rather than rival ontologies.',
    steelmanVersion:
      'Mipham refuses to belittle Gelug dialectics as "inferior"; he insists that without first passing through razor-sharp med dgag negation, practitioners easily mistake luminous states for a subtle Vedāntic self.',
    classicObjection:
      'Hardline Gelug respondents object that calling Dzogchen rigpa "coalescent appearance-emptiness" re-introduces an affirming negation (ma yin dgag) and violates Candrakīrti’s refutation of svasaṃvedana.',
    counterReply:
      'Mipham clarifies that conventional reflexive awareness (rang rig) is merely mind’s non-insentient clarity—not an inherently existent self—and that coalescence is not a third substantial entity, just the non-duality of the Two Truths themselves.',
    seminarDebateMove:
      'Show how Mipham turns a centuries-old polemical deadlock into a two-stage pedagogical stairway: analytical med dgag clears the ground; non-dual zung ’jug completes the view.',
    teachingAnalogy:
      'Scraping every smudge off a windowpane (med dgag) is the negative operation that lets sunlight stream effortlessly through the clear glass (zung ’jug / rigpa).',
  },
];

export const addedProtocols: OperationalProtocol[] = [
  {
    id: 'proto-rangtong-vs-shentong-diagnostic',
    title: 'Protocol for Diagnosing Rangtong vs. Shentong Claims in Any Tibetan Text',
    subfield: 'dolpopa-jonang-shentong',
    purpose:
      'Allows scholars and students to classify any Tibetan passage accurately into Gelug Rangtong, Sakya Spros-bral Rangtong, Dolpopa Shentong, or Kagyu/Nyingma synthesis without falling for caricature.',
    steps: [
      {
        phase: '1. Audit the Scope of "Empty"',
        operation:
          'Check whether *ultimate truth* (dharmadhātu / emptiness / rigpa) is itself declared empty of intrinsic nature (rang stong) or exempt from self-emptiness and empty only of relative defilements (gzhan stong).',
        edgeCaseFailure:
          'Assuming anyone who praises "luminous Buddha-nature" automatically holds Dolpopa’s Shentong (Longchenpa and Mipham praise luminous Buddha-nature while maintaining ka dag primordial emptiness).',
      },
      {
        phase: '2. Classify the Turning-of-the-Wheel Hierarchy',
        operation:
          'Determine whether the Second Turning (Prajñāpāramitā) or Third Turning (Tathāgatagarbha / Saṃdhinirmocana) is treated as strictly definitive (nges don).',
        edgeCaseFailure:
          'Confusing Mipham’s "harmonized Third Turning" (reading Buddha-nature as non-dual coalescence) with Dolpopa’s literalist ranking that demotes Prajñāpāramitā to provisional status.',
      },
      {
        phase: '3. Identify the Logical Form of Emptiness',
        operation:
          'Ask whether emptiness is classified as a non-affirming negation (med dgag), freedom from all four extremes (spros bral), or an affirming positive residue (ma yin dgag / positive gnosis).',
        edgeCaseFailure:
          'Equating Sakya spros bral ("beyond med dgag") with Shentong—Gorampa rejects *both* Gelug med dgag and Jonang gzhan stong.',
      },
    ],
    workedCase: {
      scenario:
        'A passage states: "All samsaric appearances are utterly empty of self-nature like dreams, yet the unconditioned luminous Dharmadhātu has never been empty of its innate Buddha-powers—it is empty solely of adventitious stains."',
      diagnosis:
        'Unmistakably Gzhan stong (Shentong): step 1 exempts the unconditioned Dharmadhātu from self-emptiness, step 2 elevates Third-Turning Buddha-nature, and step 3 uses an affirming/extrinsic-emptiness structure.',
    },
    applyInDebateOrTeaching:
      'Run this three-step audit before labeling any author "Rangtong" or "Shentong"; it immediately prevents conflating Sakya, Gelug, Jonang, and Nyingma positions.',
  },
  {
    id: 'proto-tsongkhapa-dgag-bya-audit',
    title: 'Gelug Four-Point Protocol for Identifying the Object of Negation (Dgag bya)',
    subfield: 'tsongkhapa-gelug-prasangika',
    purpose:
      'Operationalizes Tsongkhapa’s Lam rim chen mo method for pinpointing innate reification before applying Madhyamaka reasoning.',
    steps: [
      {
        phase: '1. Observe Innate Grasping (Lhan skyes bdag ’dzin)',
        operation:
          'Notice how ordinary perception makes things (a pot, the "I", anger) appear as existing solidly from their own side (rang ngos nas grub pa), independent of parts and imputation.',
        edgeCaseFailure:
          'Skipping felt recognition and merely memorizing "true establishment" as a philosophical slogan.',
      },
      {
        phase: '2. Separate Conventional Existence from Intrinsic Existence',
        operation:
          'Verify that Madhyamaka reasoning targets *only* that autonomous, findable essence—never the conventional pot that holds water.',
        edgeCaseFailure:
          'Falling into over-negation (khyab ches) by thinking "since the pot cannot be found under ultimate analysis, the pot does not exist at all."',
      },
      {
        phase: '3. Apply Ultimate Analysis (e.g., Sevenfold Chariot or Neither-One-Nor-Many)',
        operation:
          'Search for the object among its parts, apart from its parts, or identical with the collection; register its total unfindability as a pure non-affirming negation (med dgag).',
        edgeCaseFailure:
          'Concluding that "something subtle yet real must underlie the parts" (under-negation / khyab chungs).',
      },
      {
        phase: '4. Re-enter Dependent Imputation (Rten ’byung)',
        operation:
          'Experience conventional appearances returning like illusions or reflections—dependently functional precisely because unfindable.',
        edgeCaseFailure:
          'Leaving emptiness and appearance on two unconnected mental tracks instead of recognizing emptiness as the condition of appearance.',
      },
    ],
    workedCase: {
      scenario:
        'A student argues: "Because Nāgārjuna proved a chariot cannot be found among its parts or apart from them, riding in a taxi is an illusion and the taxi literally does not exist."',
      diagnosis:
        'Classic khyab ches (over-negation): the student failed Step 2 by confusing unfindability under ultimate analysis with total conventional non-existence.',
    },
    applyInDebateOrTeaching:
      'Use this four-step audit when teaching Madhyamaka to beginners who oscillate between "nothing exists!" and "surely atoms exist!"',
  },
  {
    id: 'proto-sapa-apoha-analysis',
    title: 'Sakya Paṇḍita’s Protocol for Dismantling Reified Universals in Debate',
    subfield: 'sakya-pandita-realism',
    purpose:
      'Applies Tshad ma rigs gter nominalism to expose hidden Platonism inSangphu/Western realist claims about classes, properties, and relations.',
    steps: [
      {
        phase: '1. Demand Causal Efficacy (Arthakriyā Test)',
        operation:
          'Ask whether the alleged universal ("humanity," "impermanence-in-general," "causality") can boil water, reflect light, or produce a sensory imprint independently of concrete particulars.',
        edgeCaseFailure:
          'Allowing vague metaphorical talk ("ideas change history") to pass as ontological proof of an independent abstract entity.',
      },
      {
        phase: '2. Run the One-vs-Many Mereological Dilemma',
        operation:
          'Ask whether the single universal resides wholly inside each member (multiplying it into many universals) or partially in each (destroying the universal’s wholeness).',
        edgeCaseFailure:
          'Accepting "mysterious participation" without pressing the contradiction of one indivisible entity occupying separate locations.',
      },
      {
        phase: '3. Reconstruct via Exclusion (Gzhan sel / Apoha)',
        operation:
          'Show that thought groups similar particulars by excluding everything lacking the relevant causal profile, projecting a single mental image (don spyi) onto diverse particulars.',
        edgeCaseFailure:
          'Thinking apoha reduces language to useless chaos—Sakya Paṇḍita stresses conventional inference remains reliable through causal similarity.',
      },
    ],
    workedCase: {
      scenario:
        'A debater asserts: "Since every valid syllogism relies on pervasion (khyab pa) between smoke and fire, pervasion itself must be an objectively existing relation separate from individual puffs of smoke and flames."',
      diagnosis:
        'Reifying a relation (’brel pa) into a third real entity (Phya pa’s error). Sakya Paṇḍita shows only individual smoke-events caused by fire-events exist; "pervasion" is an apoha-based conceptual generalization.',
    },
    applyInDebateOrTeaching:
      'Deploy this protocol whenever comparing Buddhist nominalism with Platonic realism or modern analytic metaphysics of properties.',
  },
  {
    id: 'proto-spros-bral-vs-med-dgag',
    title: 'Gorampa & Mipham Protocol: Navigating Approximate vs. Actual Ultimate',
    subfield: 'gorampa-sakya-critique',
    purpose:
      'Helps advanced readers untangle the Gelug–Sakya–Nyingma clash over whether emptiness is a non-affirming negation (med dgag) or beyond all four extremes (spros bral).',
    steps: [
      {
        phase: '1. Identify the Cognitive Faculty Engaged',
        operation:
          'Check whether the text is describing *inferential reasoning* (rjes dpag / rigs shes) operating through concepts, or *meditative equipoise* (mnyam gzhag ye shes) free of subject-object duality.',
        edgeCaseFailure:
          'Applying rules valid for conceptual logic directly to non-conceptual meditative wisdom—or vice versa.',
      },
      {
        phase: '2. Map onto Approximate vs. Actual Ultimate',
        operation:
          'Locate conceptual med dgag ("mere absence of true establishment") as the *rnam grangs pa’i don dam* (approximate ultimate) that cuts clinging to existence, and spros bral ("freedom from all four extremes") as *rnam grangs ma yin pa’i don dam* (actual ultimate).',
        edgeCaseFailure:
          'Claiming Gorampa rejects logical negation altogether, or claiming Tsongkhapa believes conceptual thought never subsides in Buddhahood.',
      },
      {
        phase: '3. Check for Residual Reification of Absence',
        operation:
          'Ask whether the meditator is subtly clinging to "empty space / mere absence" as an object of awareness (chad lta trap) rather than letting even negation self-liberate.',
        edgeCaseFailure:
          'Stopping at intellectual relief ("nothing truly exists!") and mistaking an inferred absence for direct realization.',
      },
    ],
    workedCase: {
      scenario:
        'In a seminar, a Gelug debater asks: "If you deny that emptiness is a non-affirming negation, don’t you automatically fall into eternalism?" while a Sakya debater replies: "If you affirm emptiness is a non-affirming negation, don’t you cling to the second extreme of non-existence?"',
      diagnosis:
        'Both are talking past each other across the approximate/actual ultimate boundary: on the inferential ladder, med dgag prevents eternalism; at the non-conceptual summit, releasing fixation on med dgag prevents conceptual nihilism.',
    },
    applyInDebateOrTeaching:
      'This distinction is the master key to Mipham’s Beacon of Certainty and resolves apparent contradictions between Candrakīrti’s polemics and Dzogchen.',
  },
  {
    id: 'proto-dzogchen-sems-rigpa',
    title: 'Longchenpa’s Diagnostic Protocol: Separating Sems (Mind) from Rigpa (Awareness)',
    subfield: 'nyingma-dzogchen-mipham',
    purpose:
      'Distinguishes authentic Dzogchen rigpa from ordinary calm abiding (śamatha), conceptual introspection, and ālayavijñāna.',
    steps: [
      {
        phase: '1. Test for Dualistic Reference (Gnyis ’dzin)',
        operation:
          'Ask whether there is a subtle watcher observing thoughts or resting inside a blank calm state: any subject watching an object—even blankness—belongs to sems / kun gzhi, not rigpa.',
        edgeCaseFailure:
          'Mistaking deep tranquil śamatha or neutral indeterminacy (lung ma bstan) for pristine awareness.',
      },
      {
        phase: '2. Check Ka dag + Lhun grub Simultaneity',
        operation:
          'Verify that clarity/vividness (lhun grub) is inseparable from open, ungraspable emptiness (ka dag): rigpa is neither dull darkness nor reified bright light.',
        edgeCaseFailure:
          'Over-emphasizing emptiness into dry detachment, or over-emphasizing luminosity into visionary excitement.',
      },
      {
        phase: '3. Observe Thought Self-Liberation (Rang grol)',
        operation:
          'When a conceptual thought arises, notice whether it needs to be suppressed by an antidote (sems/gradual path) or dissolves effortlessly upon recognition like drawing on water (rigpa).',
        edgeCaseFailure:
          'Indulging distracted thoughts under the slogan "everything is self-liberated" without genuine non-dual recognition.',
      },
    ],
    workedCase: {
      scenario:
        'A practitioner reports: "I sat for an hour with zero thoughts, feeling peaceful and dark, like deep dreamless sleep with faint awareness—surely that was rigpa!"',
      diagnosis:
        'Longchenpa diagnoses this as ālayavijñāna / neutral śamatha (lung ma bstan), lacking the unmistakable radiant clarity and non-dual self-knowing wisdom of rigpa.',
    },
    applyInDebateOrTeaching:
      'Essential for distinguishing Dzogchen from both mere relaxation techniques and Yogācāra storehouse consciousness.',
  },
];

export const addedWisdom: string[] = [
  'Nga-dar planted the monastic and tantric roots; Phyi-dar grafted Indian canonical accountability onto them.',
  'Atiśa’s Three Scopes proved that renunciation, bodhicitta, and tantra form one ascending staircase, not rival religions.',
  'Lojong is applied Madhyamaka: when self-cherishing is treated as a dreamlike mistake, adversity becomes fuel rather than poison.',
  'Sakya Paṇḍita won the ontological battle against Phya pa’s universals, yet Phya pa’s debate method conquered every Tibetan courtyard.',
  'The Three Vows (sdom gsum) do not cancel each other upward; Vinaya ethics, bodhisattva compassion, and tantric pure view co-inhere like rivers feeding one ocean.',
  'Tsongkhapa’s genius lies in narrowing the target: destroy intrinsic existence completely so that ordinary dependent reality can stand more firmly than ever.',
  'To miss the object of negation (dgag bya) is to fire blindly: too wide kills karma (khyab ches), too narrow spares ego (khyab chungs).',
  'For Tsongkhapa, emptiness and dependent origination are not two peaceful neighbors—they are two names for the very same relational fact.',
  'Rejecting reflexive awareness (rang rig) and ālayavijñāna shows how uncompromisingly Tsongkhapa prioritized Prāsaṅgika anti-foundationalism over Yogācāra psychology.',
  'Gorampa’s sting hits the paradox of conceptual emptiness: if the ultimate is only a negation apprehended by thought, thought still owns the throne.',
  'Taktsang’s Eighteen Contradictions ask the sharpest question in Tibetan epistemology: can Candrakīrti’s radical skepticism wear Dharmakīrti’s logical armor?',
  'Dolpopa did not abandon emptiness—he drew a razor line between self-empty illusions and an other-empty Dharmadhātu that refuses to be reduced to nothingness.',
  'Whenever someone reduces Shentong to "Vedānta in robes," remember Dolpopa’s rule: conditioned saṃsāra is 100% rang stong.',
  'Tāranātha showed that reading Nāgārjuna’s hymns alongside his treatises opens a bridge between Second-Turning deconstruction and Third-Turning luminous gnosis.',
  'Gampopa’s Sūtra-Mahāmudrā united Kadampa bone structure with Kagyu marrow—earning both immense lineage fruitfulness and Sakya Paṇḍita’s scrutiny.',
  'Padma Karpo’s "ordinary mind" (tha mal shes pa) is ordinary only in having zero artificial makeup; it is extraordinary in its unshakeable wakefulness.',
  'Longchenpa’s triad of Essence (ka dag), Nature (lhun grub), and Responsiveness (thugs rje) gives Dzogchen an ontology where emptiness never turns sterile and radiance never turns solid.',
];

export const teachingScripts: TeachingScript[] = [
  {
    id: 'script-nga-dar-phyi-dar',
    topic: 'Samye Aftermath, Atiśa & Lojong',
    subfield: 'nga-dar-phyi-dar',
    noviceExplanation:
      'Think of Tibetan Buddhism as arriving in two great waves: first in the 8th century under royal patronage (where Indian scholar Śāntarakṣita, tantric master Padmasambhava, and gradualist Kamalaśīla laid the foundation), and again in the 10th–11th century when Western Tibetan kings and translators like Rinchen Zangpo and Atiśa restored disciplined monasticism and created the "Three Scopes" and lojong mind-training.',
    expertDefense:
      'Kamalaśīla’s victory over Moheyan in the Bhāvanākrama permanently shaped Tibetan orthodoxy by tying non-conceptual realization to prior analytical vipaśyanā and ethical accumulation—a synthesis formalized in Atiśa’s Bodhipathapradīpa and internalized psychologically in Chekawa’s seven-point lojong.',
    socraticSequence: [
      'If ultimate truth is non-conceptual, why didn’t Tibet simply adopt Heshang Moheyan’s technique of stopping all thoughts?',
      'What specific danger prompted Guge king Yeshe Ö to invite Atiśa during the Phyi-dar?',
      'How does tonglen prevent compassion from collapsing into sentimental pity or ego-pride?',
    ],
    memorableAnalogy:
      'Turning off the headlights stops you from seeing potholes, whereas Atiśa’s path uses bright diagnostic headlights (study and ethics) to reach an open, obstacle-free horizon.',
    commonAudienceTrap:
      'Assuming Nyingma represents "tantric magic" and Sarma represents "dry Vinaya"—when in fact Śāntarakṣita and Kamalaśīla were core architects of the Early Dissemination, and Sarma lineages are equally tantric.',
  },
  {
    id: 'script-sakya-pandita-realism',
    topic: 'Sakya Paṇḍita’s Nominalism & Sdom gsum rab dbye',
    subfield: 'sakya-pandita-realism',
    noviceExplanation:
      'Sakya Paṇḍita acted as Tibet’s great philosophical auditor: in logic, he corrected earlier Tibetan scholastics by showing that abstract categories like "cowness" are mental sorting tools rather than invisible real objects; in practice, he insisted nobody gets to skip monastic vows, study, or tantric empowerment by claiming one sudden insight replaces the whole path.',
    expertDefense:
      'In Tshad ma rigs gter, Sakya Paṇḍita restores Dharmakīrti’s strict svalakṣaṇa/apoha nominalism against Phya pa Chos kyi seng ge’s Sangphu realism over spyi and gzhal bya; in Sdom gsum rab dbye, he establishes strict structural boundaries separating Sūtra pāramitās from empowerment-dependent Anuttarayoga Mahāmudrā.',
    socraticSequence: [
      'Why does Sakya Paṇḍita care so fiercely whether "universals" (spyi) exist objectively or only conceptually?',
      'How can Phya pa’s debate system (bsdus grwa) remain useful even if his realist ontology of universals is false?',
      'What does the "white panacea" (dkar po chig thub) critique share with Kamalaśīla’s argument at Samye?',
    ],
    memorableAnalogy:
      'A map’s latitude and longitude lines help you sail across the ocean, even though you will never bump your ship into a physical latitude line.',
    commonAudienceTrap:
      'Thinking Sakya Paṇḍita disliked Mahāmudrā or logic; he revered Indian Mahāmudrā siddhas (like Virūpa) and mastered Dharmakīrti—he simply demanded canonical, causal, and nominalist rigor.',
  },
  {
    id: 'script-tsongkhapa-gelug-prasangika',
    topic: 'Tsongkhapa’s Dgag bya & Eight Uncommon Tenets',
    subfield: 'tsongkhapa-gelug-prasangika',
    noviceExplanation:
      'Tsongkhapa argued that understanding emptiness is like threading a needle: if you negate too much ("nothing exists at all"), you ruin morality and everyday truth; if you negate too little ("only permanent souls are false"), you leave subtle ego-grasping intact. By targeting only *intrinsic, self-powered existence* (bden grub), emptiness actually makes everyday causes and effects work reliably.',
    expertDefense:
      'Tsongkhapa’s Prāsaṅgika synthesis in Legs bshad snying po and Lam rim chen mo couples strict med dgag emptiness—eliminating svalakṣaṇa even conventionally—with tha snyad tshad ma (conventional valid cognition), further distinguishing Gelug via the Eight Uncommon Tenets including the wholesale rejection of svasaṃvedana and ālayavijñāna.',
    socraticSequence: [
      'Why does Tsongkhapa insist that emptiness is strictly a non-affirming negation (med dgag) rather than a positive luminous residue?',
      'How can a Prāsaṅgika reject intrinsic character (rang mtshan) even conventionally yet still use valid conventional inference?',
      'If Tsongkhapa rejects ālayavijñāna, what carries karmic potential from a past deed to a future rebirth?',
    ],
    memorableAnalogy:
      'Paper currency buys real bread precisely because the paper has no intrinsic golden essence of its own; if each bill were a locked-up lump of solid substance, trade would freeze.',
    commonAudienceTrap:
      'Thinking Tsongkhapa says "things exist conventionally, therefore they have a little bit of intrinsic existence conventionally"—no! He denies intrinsic existence *even conventionally*, leaving pure nominal dependence.',
  },
  {
    id: 'script-gorampa-sakya-critique',
    topic: 'Gorampa’s Critique & Freedom from Extremes (Spros bral)',
    subfield: 'gorampa-sakya-critique',
    noviceExplanation:
      'Sakya master Gorampa looked at Tsongkhapa’s precision and argued it actually backfired in two directions at once: by making ultimate reality a mere logical absence ("not truly existent"), it turned emptiness into an intellectual void; and by carefully sparing everyday objects as "conventionally existent," it let ordinary things off the hook of emptiness.',
    expertDefense:
      'In Lta ba’i shan ’byed, Gorampa positions Sakya spros bral ("freedom from all four extremes") between Dolpopa’s eternalism (rtag lta) and Tsongkhapa’s conceptual nihilism (chad lta), arguing alongside Taktsang Lotsawa that Candrakīrti’s anti-foundationalism cannot be harmonized with Dharmakīrti’s pramāṇa or positive conventional theses.',
    socraticSequence: [
      'How can Gorampa accuse Tsongkhapa of *both* nihilism and eternalism in the very same system?',
      'What is the difference between Gorampa’s "approximate ultimate" (rnam grangs pa’i don dam) and "actual ultimate" (spros bral)?',
      'Why does Sakya Lam ’bras insist on appearance–emptiness inseparability (snang stong zung ’jug) rather than Tsongkhapa’s division of epistemic objects?',
    ],
    memorableAnalogy:
      'Using an eraser to rub out pencil marks (med dgag) is essential, but staring at the empty eraser smudge is not the same as stepping out of the notebook altogether (spros bral).',
    commonAudienceTrap:
      'Confusing Gorampa’s anti-Gelug critique with Jonang Shentong; Gorampa is a fierce *rang stong* Madhyamika who critiques Dolpopa just as severely as Tsongkhapa.',
  },
  {
    id: 'script-dolpopa-jonang-shentong',
    topic: 'Dolpopa, Tāranātha & Jonang Shentong',
    subfield: 'dolpopa-jonang-shentong',
    noviceExplanation:
      'Dolpopa asked a startling question: "When a sky is empty of clouds, is the sky itself empty of sky—or only empty of clouds?" He argued that changing, confusing worldly things are empty of themselves (self-empty), whereas awakened Buddha-nature is empty *only of* confusion and delusion (other-empty), shining eternally with wisdom and compassion.',
    expertDefense:
      'Drawing on the Third Turning (Tathāgatagarbha sūtras, Ratnagotravibhāga, Kālacakra), Dolpopa’s Ri chos nges don rgya mtsho restricts rang stong to parikalpita and paratantra while affirming pariniṣpanna (unconditioned dharmadhātu) as gzhan stong—a system later moderated and linked to Nāgārjuna’s hymns by Tāranātha.',
    socraticSequence: [
      'Why is it inaccurate to say Dolpopa rejects self-emptiness (rang stong) altogether?',
      'How does Dolpopa re-assign Yogācāra’s Three Natures between the Two Truths?',
      'How does Tāranātha reconcile Nāgārjuna’s deconstructive treatises with Third-Turning Buddha-nature teachings?',
    ],
    memorableAnalogy:
      'Muddy water is completely self-empty of being clear glass, yet clearing the mud reveals water that is empty *of mud*, not empty of wetness.',
    commonAudienceTrap:
      'Assuming Shentong teaches a personal Hindu soul (jīvātman) surviving inside each person—Jonang explicitly affirms individual egos are utterly empty, reserving "supreme self" solely for non-dual Dharmadhātu.',
  },
  {
    id: 'script-kagyu-mahamudra-synthesis',
    topic: 'Kagyu Mahāmudrā, Mikyö Dorje & Padma Karpo',
    subfield: 'kagyu-mahamudra-synthesis',
    noviceExplanation:
      'Kagyu masters combined Kadampa step-by-step compassion training with the direct recognition of "ordinary awareness"—present wakefulness just as it is before we weave stories around it. When critics accused them of skipping logic or smearing Vedānta onto Buddhism, masters like the 8th Karmapa Mikyö Dorje and Padma Karpo answered using Candrakīrti’s sharpest reasoning.',
    expertDefense:
      'From Gampopa’s Sūtra-Mahāmudrā and Rangjung Dorje’s eight-consciousness-to-five-wisdoms synthesis to Mikyö Dorje’s Chariot of the Dakpo Siddhas and Padma Karpo’s defense of tha mal gyi shes pa, Kagyu scholasticism forged an experiential Madhyamaka–Buddha-nature bridge later preserved in Kongtrul’s Rimé movement.',
    socraticSequence: [
      'Why did Gampopa’s teaching of Sūtra-Mahāmudrā spark controversy with Sakya Paṇḍita?',
      'How does the 3rd Karmapa Rangjung Dorje connect ālayavijñāna with primordial Buddha-nature?',
      'How does Padma Karpo defend Maitrīpa’s amanasikāra ("non-mentation") from being collapsed into Moheyan’s quietism?',
    ],
    memorableAnalogy:
      'Waves do not need to be flattened before you recognize they are water; Mahāmudrā recognizes the water *inside* the moving wave.',
    commonAudienceTrap:
      'Equating "ordinary mind" (tha mal shes pa) with distracted everyday ego-chatter; "ordinary" means uncontrived and natural, not habitual confusion.',
  },
  {
    id: 'script-nyingma-dzogchen-mipham',
    topic: 'Longchenpa’s Rigpa & Mipham’s Beacon of Certainty',
    subfield: 'nyingma-dzogchen-mipham',
    noviceExplanation:
      'In Nyingma Dzogchen, Longchenpa contrasts our restless thinking mind (*sems*) with pristine open awareness (*rigpa*)—comparing them to passing clouds versus the sky itself. That natural awareness has two inseparable sides: primordial purity (empty of any solid flaw) and spontaneous presence (effortlessly radiant). Centuries later, Ju Mipham wrote the Beacon of Certainty to prove that Longchenpa’s awareness and Gelug emptiness logic point to the exact same truth.',
    expertDefense:
      'Longchenpa’s Seven Treasuries organize the Ground (gzhi) across empty Essence (ka dag / ngo bo), luminous Nature (lhun grub / rang bzhin), and compassionate Responsiveness (thugs rje) across Trekchö and Tögal; Ju Mipham’s Nges shes sgron me synthesizes Gelug analytical med dgag as the approximate ultimate with coalescent Dzogchen rigpa and conventional svasaṃvedana.',
    socraticSequence: [
      'Why does Longchenpa insist that ka dag (primordial purity) and lhun grub (spontaneous presence) can never be separated?',
      'How does ordinary conceptual mind (sems) arise from the Ground without the Ground itself ever becoming impure?',
      'How does Ju Mipham honor Tsongkhapa’s non-affirming negation while still defending Dzogchen’s positive luminosity?',
    ],
    memorableAnalogy:
      'A crystal ball is completely transparent (ka dag) and effortlessly flashes rainbows in sunlight (lhun grub) without trying to invent colors or becoming stained by them.',
    commonAudienceTrap:
      'Confusing Dzogchen’s Ground (gzhi) with ālayavijñāna (kun gzhi) or a cosmic creator deity—Longchenpa explicitly separates pristine rigpa from the neutral karmic storehouse.',
  },
];
