import type { PhilosophySuite } from '../../types/philosophy.ts';

const nagarjunaMadhyamakaSuite: PhilosophySuite = {
  id: 'nagarjuna-madhyamaka',
  code: '10',
  title: 'Nāgārjuna & The Madhyamaka Dialectic',
  subtitle: 'Śūnyatā, Two Truths, Catuṣkoṭi, Prāsaṅgika vs. Svātantrika & Candrakīrti',
  group: 'Mahāyāna Turn & Pramāṇa',
  guideWords: 'ŚŪNYATĀ — CATUṢKOṬI',
  summary:
    'Founded by Nāgārjuna (c. 150–250 CE) and systematized by Āryadeva, Buddhapālita, Bhāviveka, Candrakīrti, and Śāntideva, the Madhyamaka ("Middle Way") school represents the philosophical crucible of Indian Mahāyāna Buddhism. In the Mūlamadhyamakakārikā (MMK), Nāgārjuna turns rigorous reductio ad absurdum (prasaṅga) against both Brahmanical substance metaphysics (Ātman, Sāṃkhya satkāryavāda, Nyāya–Vaiśeṣika categories) and intra-Buddhist Abhidharma dharma-realism (svabhāva), proving that whatever depends on causes and conditions lacks intrinsic, self-standing essence—and that this very emptiness (śūnyatā) is identical to dependent co-arising (pratītyasamutpāda) and dependent designation (upādāya prajñapti). Far from descending into nihilism or anti-rational mysticism, Madhyamaka anchors empirical discernment and compassionate royal/bodhisattva ethics (Ratnāvalī, Bodhicaryāvatāra Ch. 8) in the Two Truths (saṃvṛti and paramārtha), defends itself against Nyāya self-refutation charges via Vigrahavyāvartanī’s critique of foundational pramāṇas, refines four-cornered negation (catuṣkoṭi) through non-implicative prasajya negation and śūnyatāśūnyatā, and splits over methodology into Bhāviveka’s Svātantrika autonomous syllogism versus Buddhapālita and Candrakīrti’s Prāsaṅgika appeal to unanalyzed worldly consensus (lokaprasiddha)—culminating in Candrakīrti’s Sevenfold Chariot analysis and Śāntideva’s synthesis of non-ego altruism with the refutation of Yogācāra svasaṃvedana.',
  primarySources: [
    'Nāgārjuna, Mūlamadhyamakakārikā (MMK — Fundamental Verses on the Middle Way, 27 chapters)',
    'Nāgārjuna, Vigrahavyāvartanī (Dispeller of Disputes) & Autocommentary (Svavṛtti)',
    'Nāgārjuna, Ratnāvalī (Precious Garland of Advice to a King)',
    'Nāgārjuna, Akutobhayā (traditional autocommentary attributed in Tibetan canon; early Indian MMK commentary)',
    'Āryadeva, Śataśāstra / Catuḥśataka (Four Hundred Verses)',
    'Piṅgala (Qingmu), Zhonglun 中論 (T1564, Kumārajīva’s Chinese translation of MMK with commentary)',
    'Candrakīrti, Prasannapadā Mūlamadhyamakavṛtti ("Clear Words" Commentary on MMK)',
    'Candrakīrti, Madhyamakāvatāra (Entering the Middle Way) & Autocommentary (Bhāṣya)',
    'Candrakīrti, Yuktiṣaṣṭikāvṛtti & Catuḥśatakaṭīkā',
    'Bhāviveka, Madhyamakahṛdayakārikā & Tarkajvālā (Heart of the Middle Way & Blaze of Reasoning)',
    'Śāntideva, Bodhicaryāvatāra (Entering the Path of Awakening, esp. Ch. 8 Dhyāna & Ch. 9 Prajñā)',
    'Prajñākaramati, Bodhicaryāvatārapañjikā (authoritative Sanskrit commentary on BCA)',
  ],
  etymologyLexicon: [
    {
      term: 'Śūnyatā',
      transliteration: 'शून्यता (Śūnyatā)',
      tradition: 'Madhyamaka / Prajñāpāramitā',
      meaning: 'Emptiness—specifically the absence of intrinsic, independent essence (niḥsvabhāvatā) in all persons and phenomena, never bare nothingness.',
      source: 'MMK 13.7–8, 18.5, 24.18',
      contrastTerm: 'Svabhāva (own-being) / Abhāva (sheer non-existence)',
      teachingCue: 'Always ask: "Empty *of what*?" In Madhyamaka, empty strictly means empty of svabhāva, not empty of causal interdependence.',
    },
    {
      term: 'Svabhāva',
      transliteration: 'स्वभाव (Svabhāva)',
      tradition: 'Abhidharma / Madhyamaka Critique',
      meaning: 'Own-being or intrinsic nature: in Nāgārjuna’s strict definition (MMK 15.2), something unfabricated (akṛtrima) and utterly independent of anything else (nirapekṣa).',
      source: 'MMK 15.1–4; Prasannapadā Ch. 15',
      contrastTerm: 'Pratītyasamutpāda / Niḥsvabhāva',
      teachingCue: 'Show how Nāgārjuna turns Abhidharma’s own term svabhāva against Abhidharma: conditioned dharmas cannot be unfabricated.',
    },
    {
      term: 'Pratītyasamutpāda',
      transliteration: 'प्रतीत्यसमुत्पाद (Pratītyasamutpāda)',
      tradition: 'Pan-Buddhist / Madhyamaka Core',
      meaning: 'Dependent co-origination: arising solely in mutual dependence upon causes, conditions, parts, and conceptual imputation—declared identical with śūnyatā.',
      source: 'MMK Dedication & 24.18; SN 12.15',
      contrastTerm: 'Svataḥ / Parataḥ intrinsic production',
      teachingCue: 'Anchor every lecture in MMK 24.18: dependent origination is not the opposite of emptiness; it IS emptiness.',
    },
    {
      term: 'Saṃvṛti-satya',
      transliteration: 'संवृतिसत्य (Saṃvṛtisatya)',
      tradition: 'Madhyamaka Two Truths',
      meaning: 'Conventional or worldly truth: phenomena functioning reliably through dependent designation (vyavahāra) while concealing intrinsic emptiness to deluded minds.',
      source: 'MMK 24.8–10; Prasannapadā Ch. 24; MA 6.23–28',
      contrastTerm: 'Paramārtha-satya (ultimate truth)',
      teachingCue: 'Emphasize MMK 24.10: ultimate truth cannot even be pointed out without relying on conventional truth.',
    },
    {
      term: 'Paramārtha-satya',
      transliteration: 'परमार्थसत्य (Paramārthasatya)',
      tradition: 'Madhyamaka Two Truths',
      meaning: 'Ultimate truth: the non-dual reality that all phenomena lack intrinsic svabhāva, realized through prapañca-pacification rather than grasped as a super-entity.',
      source: 'MMK 24.8–10; BCA 9.2; MA 6.23',
      contrastTerm: 'Saṃvṛtisatya (conventional truth)',
      teachingCue: 'Warn against Platonizing paramārtha into a second heavenly realm sitting behind everyday objects.',
    },
    {
      term: 'Catuṣkoṭi',
      transliteration: 'चतुष्कोटि (Catuṣkoṭi)',
      tradition: 'Indian Dialectic / Madhyamaka',
      meaning: 'The four-cornered tetralemma covering (1) is, (2) is not, (3) both is and is not, (4) neither is nor is not—systematically negated of intrinsic predicates.',
      source: 'MMK 1.1, 18.8, 22.11, 25.17–18',
      contrastTerm: 'Dvikoti (bivalent binary excluded middle)',
      teachingCue: 'Distinguish negative catuṣkoṭis (canceling all four corners via prasajya) from rare pedagogical positive tetralemmas like MMK 18.8.',
    },
    {
      term: 'Prāsaṅgika',
      transliteration: 'प्रासङ्गिक (Prāsaṅgika / Thal ’gyur ba)',
      tradition: 'Madhyamaka (Buddhapālita, Candrakīrti, Śāntideva)',
      meaning: '"Consequentialist": the Madhyamaka method relying on opponent-driven reductio ad absurdum (prasaṅga) and unanalyzed worldly convention (lokaprasiddha) without Dignāgan autonomous syllogisms.',
      source: 'Candrakīrti, Prasannapadā Ch. 1; MA 6',
      contrastTerm: 'Svātantrika (Bhāviveka, Śāntarakṣita)',
      teachingCue: 'Note that "Prāsaṅgika" was coined retrospectively in Tibet—Buddhapālita and Candrakīrti saw themselves simply as faithful Mādhyamikas.',
    },
    {
      term: 'Svātantrika',
      transliteration: 'स्वातन्त्रिक (Svātantrika / Rang rgyud pa)',
      tradition: 'Madhyamaka (Bhāviveka, Jñānagarbha, Śāntarakṣita)',
      meaning: '"Autonomist": the Madhyamaka method advocating formal Dignāgan syllogisms (svatantra-anumāna) with shared conventional subjects and the qualifier "ultimately" (paramārthataḥ).',
      source: 'Bhāviveka, Prajñāpradīpa Ch. 1; Tarkajvālā',
      contrastTerm: 'Prāsaṅgika (reductio method)',
      teachingCue: 'Prevent caricature: Svātantrikas fully affirm ultimate emptiness; the rift concerns logic and conventional svalakṣaṇas.',
    },
  ],
  progressionLadder: [
    {
      tier: 'Basic',
      focus: 'Core Orientation: Svabhāva vs. Śūnyatā & Two Truths',
      competency: 'Distinguish Madhyamaka emptiness (absence of svabhāva = dependent origination) from nihilism, and state the pedagogical link between saṃvṛti and paramārtha plus Ratnāvalī’s ethical grounding.',
      diagnosticCheck: 'Can explain MMK 24.18 ("whatever is dependently arisen is emptiness") and why MMK 24.11 warns against misgrasping emptiness like a venomous snake.',
    },
    {
      tier: 'Intermediate',
      focus: 'MMK Dialectics, Self-Refutation Reply & Sevenfold Chariot',
      competency: 'Reconstruct MMK 1.1’s four-corner causation critique, MMK 2’s motion triad, Vigrahavyāvartanī’s illusion-efficacy defense, Candrakīrti’s Sevenfold Chariot search, and Śāntideva’s parātma-samatā.',
      diagnosticCheck: 'Can articulate why empty words still refute essentialist claims (VV 22–28) and why Candrakīrti added "collection" and "shape" to Nāgārjuna’s fivefold self-search.',
    },
    {
      tier: 'Advanced',
      focus: 'Prasajya Negation, Svātantrika vs. Prāsaṅgika & Pramāṇa Critique',
      competency: 'Contrast prasajya vs. paryudāsa negation, trace Buddhapālita vs. Bhāviveka over Dignāgan trairūpya and paramārthataḥ, and explain Candrakīrti’s preference for four worldly pramāṇas and tathyasaṃvṛti vs. mithyāsaṃvṛti.',
      diagnosticCheck: 'Can show why Candrakīrti charges Bhāviveka’s syllogism with āśrayāsiddha ("unestablished subject") without endorsing Dignāgan ontology.',
    },
    {
      tier: 'Expert',
      focus: 'Meta-Epistemology, Anti-Svasaṃvedana & Modern Logical Debates',
      competency: 'Synthesize VV 31–51’s reciprocal pramāṇa–prameya collapse, Candrakīrti’s & Śāntideva’s (BCA 9.24 rat-bite) refutations of Yogācāra paratantra/svasaṃvedana, and presupposition-failure vs. dialetheic readings of catuṣkoṭi.',
      diagnosticCheck: 'Can track the 600-year anti-reflexive argument from VV 34–39’s lamp through MA 6.72–78 to BCA 9.17–26, and adjudicate Priest–Garfield vs. Ruegg–Siderits.',
    },
  ],
  coreConcepts: [
    {
      id: 'svabhava-three-marks',
      name: 'Svabhāva & Its Madhyamaka Refutation',
      tier: 'Basic',
      subfield: 'svabhava-critique-mmk',
      definition:
        'In Madhyamaka, svabhāva ("own-being" or intrinsic nature) denotes an entity’s putatively unfabricated (akṛtrima), non-dependent (nirapekṣa), and immutable essence—the primary target dismantled across all 27 chapters of MMK.',
      intuitiveAnalogy:
        'Imagine claiming a river wave has an independent, uncreated "wave-brick" inside it that would persist even if all ocean water and wind vanished.',
      mechanism:
        'Nāgārjuna shows that anything produced by causes (kṛtaka) or dependent on parts/conditions cannot possess svabhāva (MMK 15.1–2), while anything genuinely possessing svabhāva could never arise, interact, or cease (MMK 15.8, 24.20–36).',
      nuanceAndEdgeCases:
        'In later Tibetan Prāsaṅgika (Candrakīrti, Prasannapadā Ch. 15), the word svabhāva is sometimes reclaimed in a purely negative sense for emptiness itself ("dharmatā is the ultimate nature of things")—meaning *having no intrinsic nature*!',
      argueAndTeachPlaybook:
        'Open with Abhidharma’s own examples (fire’s heat, water’s wetness) and apply MMK 15.1–2 to show why even classic dharma definitions break under causal dependence.',
      linkedConceptIds: ['mmk15-svabhava-definition', 'pratityasamutpada-sunyata-equation'],
      linkedSuiteIds: ['sarvastivada-vaibhasika', 'theravada-abhidhamma'],
      primarySource: 'MMK 15.1–11; Candrakīrti, Prasannapadā Ch. 15',
      recallAnchor: 'Svabhāva = unmade + non-dependent; therefore impossible in a dependently arisen world.',
    },
    {
      id: 'pratityasamutpada-sunyata-equation',
      name: 'Identity of Pratītyasamutpāda and Śūnyatā (MMK 24.18–19)',
      tier: 'Intermediate',
      subfield: 'svabhava-critique-mmk',
      definition:
        'The structural keystone of Madhyamaka philosophy (MMK 24.18): "Whatever is dependently co-arisen, that we declare to be emptiness; that is dependent designation (prajñaptir upādāya); that itself is the middle way."',
      intuitiveAnalogy:
        'Two sides of a single coin: looking at how a coin depends on metal, mint, and economic agreement is pratītyasamutpāda; seeing it has zero isolated "money-atom" is śūnyatā.',
      mechanism:
        'Because things arise only in dependence (pratītyasamutpāda), they lack independent svabhāva (śūnyatā). Conversely, because they lack frozen svabhāva, they remain open to causal transformation, karma, the Four Noble Truths, and awakening (MMK 24.14, 24.19–40).',
      nuanceAndEdgeCases:
        'In MMK 24.18, "dependent origination" spans three levels in later commentary: causal dependence (causes/conditions), mereological dependence (whole/parts), and conceptual dependence (basis/designation).',
      argueAndTeachPlaybook:
        'Make students memorize MMK 24.18 in Sanskrit or English; it single-handedly refutes both eternalism and nihilism.',
      linkedConceptIds: ['svabhava-three-marks', 'upadaya-prajnapti', 'mmk1-fourfold-causation'],
      linkedSuiteIds: ['buddhavacana-nikayas', 'prajnaparamita-mahayana'],
      primarySource: 'MMK 24.14–20; Prasannapadā Ch. 24',
      recallAnchor: 'MMK 24.18: Dependent origination = Emptiness = Dependent designation = Middle Way.',
    },
    {
      id: 'vigraha-no-thesis',
      name: 'Vigrahavyāvartanī 29: "I Have No Thesis" (Nāsti ca Mama Pratijñā)',
      tier: 'Advanced',
      subfield: 'vigrahavyavartani-epistemology',
      definition:
        'Nāgārjuna’s celebrated methodological declaration in Vigrahavyāvartanī 29: "If I had any thesis (pratijñā), that fault [of self-refutation] would attach to me; but I have no thesis, so no fault attaches to me."',
      intuitiveAnalogy:
        'A referee checking whether claims on the board follow their own rules does not need to field a competing sports team of their own.',
      mechanism:
        'In classical Indian debate, a *pratijñā* asserts an intrinsically established property of an intrinsically established subject. By disclaiming any svabhāva-positing thesis while using empty conventional words (VV 22–28) and exposing opponents’ pramāṇa incoherence (VV 31–51), Nāgārjuna avoids self-contradiction.',
      nuanceAndEdgeCases:
        'Does NOT mean Nāgārjuna never asserts conventional claims or reductios; Candrakīrti (Prasannapadā Ch. 1) clarifies that Nāgārjuna lacks an *autonomous, essence-committing* thesis.',
      argueAndTeachPlaybook:
        'Read VV 29 together with VV 22–30 and VV 70 ("everything prospers for whom emptiness prospers") so "no thesis" never degenerates into anti-argument mysticism.',
      linkedConceptIds: ['svavacanavirodha-self-refutation', 'magical-emanation-speech', 'buddhapalita-prasanga-method'],
      linkedSuiteIds: ['analytic-buddhist-philosophy'],
      primarySource: 'Vigrahavyāvartanī 29–30 & Svavṛtti',
      recallAnchor: 'VV 29: No svabhāva-committing pratijñā—yet devastating conventional reductios remain.',
    },
    {
      id: 'two-truths-samvrti-paramartha',
      name: 'The Two Truths (Saṃvṛti-satya & Paramārtha-satya)',
      tier: 'Basic',
      subfield: 'two-truths-ethics',
      definition:
        'The dual epistemic-hermeneutic framework of MMK 24.8–10: Buddhas teach the Dharma relying on two truths—worldly conventional truth (lokasaṃvṛtisatya) and ultimate truth (paramārthasatya)—where understanding their distinction unlocks the profundity of the teaching.',
      intuitiveAnalogy:
        'Knowing both the conventional value printed on paper currency (needed to buy groceries) and the ultimate fact that the paper has zero intrinsic gold-essence.',
      mechanism:
        'MMK 24.10 specifies an asymmetric pedagogical dependency: without relying on everyday linguistic/causal convention (vyavahāra), the ultimate cannot be taught; without realizing the ultimate, nirvāṇa is unattained. Yet paramārtha is nothing separate from the emptiness of conventional things.',
      nuanceAndEdgeCases:
        'Avoid two opposite distortions: (1) Two-world Platonism (splitting reality into fake world vs. transcendent Realm), and (2) collapsing conventional truth into equal falsity (Candrakīrti blocks this via tathyasaṃvṛti vs. mithyāsaṃvṛti).',
      argueAndTeachPlaybook:
        'Keep repeating: Two Truths ≠ Two Universes. It is one dependently arisen world approached conventionally vs. under ultimate svabhāva-analysis.',
      linkedConceptIds: ['candrakirti-three-samvrtis', 'tathya-vs-mithya-samvrti', 'mmk25-nirvana-samsara-identity'],
      linkedSuiteIds: ['theravada-abhidhamma', 'tibetan-scholasticism'],
      primarySource: 'MMK 24.8–10; Madhyamakāvatāra 6.23–28; Bodhicaryāvatāra 9.2',
      recallAnchor: 'MMK 24.8–10: Convention is the indispensable ladder to ultimate truth and nirvāṇa.',
    },
    {
      id: 'catuskoti-tetralemma',
      name: 'Catuṣkoṭi (The Four-Cornered Tetralemma)',
      tier: 'Intermediate',
      subfield: 'catuskoti-negation-logic',
      definition:
        'The classical Indian dialectical schema evaluating four exhaustive logical possibilities regarding a metaphysical predicate P: (1) P, (2) ¬P, (3) P ∧ ¬P (both), and (4) ¬(P ∨ ¬P) (neither)—routinely negated across all four corners in Madhyamaka.',
      intuitiveAnalogy:
        'Checking all four rooms of a house for a ghost—"in room 1, not in room 1, in both ways, or in neither mystical way"—and walking out knowing the premise of a "ghost" was bogus from the start.',
      mechanism:
        'Applied to causation (MMK 1.1), Tathāgata post-mortem status (MMK 22.11), and nirvāṇa (MMK 25.17–18), the negative catuṣkoṭi exhausts every possible conceptual grid (eternalism, nihilism, syncretism, agnostic quietism) so reification (prapañca) has zero foothold.',
      nuanceAndEdgeCases:
        'Contrast negative catuṣkoṭis with rare positive/pedagogical catuṣkoṭis (MMK 18.8) and check modern debates between presupposition-failure (Ruegg/Westerhoff) and paraconsistent dialetheism (Priest/Garfield).',
      argueAndTeachPlaybook:
        'Write all 4 corners on the board and show why the 4th ("neither P nor ¬P") is ALSO negated—never treated as a cozy mystical resting place.',
      linkedConceptIds: ['prasajya-vs-paryudasa', 'negative-vs-positive-catuskoti', 'presupposition-failure-semantics'],
      linkedSuiteIds: ['buddhavacana-nikayas', 'analytic-buddhist-philosophy'],
      primarySource: 'MMK 1.1, 18.8, 22.11, 25.17–18; Prasannapadā Ch. 18 & 25',
      recallAnchor: 'Four corners: P, ¬P, both, neither—all four negated of svabhāva predicates.',
    },
    {
      id: 'prasajya-vs-paryudasa',
      name: 'Prasajya vs. Paryudāsa Negation',
      tier: 'Advanced',
      subfield: 'catuskoti-negation-logic',
      definition:
        'The Sanskrit grammatical-logical distinction adopted by Candrakīrti (following Pāṇinian vyākaraṇa) between prasajya-pratiṣedha (non-implicative pure cancellation leaving no positive residue) and paryudāsa-pratiṣedha (implicative negation implying an alternative property within a presupposed domain).',
      intuitiveAnalogy:
        '"Do not look at the sun" (prasajya: just stop looking—no command to stare at the moon instead) vs. "Bring a non-Brahmin" (paryudāsa: implies bringing someone from another varṇa).',
      mechanism:
        'If "things do not arise from themselves" used paryudāsa negation, it would tacitly commit the Mādhyamika to "things arise from other." Using prasajya negation simply cancels intrinsic self-production without asserting any alternative intrinsic mode—preventing emptiness itself from turning into a rival essence.',
      nuanceAndEdgeCases:
        'Bhāviveka’s Svātantrika syllogisms ("not intrinsically arisen, ultimately") raised Prāsaṅgika suspicion of slipping into paryudāsa unless explicitly constrained to prasajya, fueling centuries of Tibetan scholastic debate (Tsongkhapa vs. Gorampa).',
      argueAndTeachPlaybook:
        'Give students three quick English test sentences to classify as prasajya or paryudāsa before applying the distinction to MMK 1.1 and 22.11.',
      linkedConceptIds: ['catuskoti-tetralemma', 'presupposition-failure-semantics', 'sunyata-of-sunyata'],
      linkedSuiteIds: ['tibetan-scholasticism', 'analytic-buddhist-philosophy'],
      primarySource: 'Candrakīrti, Prasannapadā Ch. 1; Bhāviveka, Prajñāpradīpa Ch. 1',
      recallAnchor: 'Prasajya = pure cancellation (zero residue); Paryudāsa = implicative swap.',
    },
    {
      id: 'sunyata-of-sunyata',
      name: 'Śūnyatāśūnyatā (The Emptiness of Emptiness)',
      tier: 'Intermediate',
      subfield: 'catuskoti-negation-logic',
      definition:
        'Nāgārjuna’s radical self-application in MMK 13.7–8: emptiness is not an unconditioned super-substance standing behind empty phenomena; emptiness itself depends conceptually on empty phenomena, lacks svabhāva, and serves strictly as an exit from all metaphysical views (dṛṣṭi).',
      intuitiveAnalogy:
        'Like a purge-medicine that flushes out toxins and flushes itself out along with them—if the medicine lingered in the stomach, it would become a new poison.',
      mechanism:
        'MMK 13.7 argues: "If something non-empty existed, there might be something empty; since nothing non-empty exists, how could emptiness exist?" MMK 13.8 concludes that the Buddhas taught emptiness as the relinquishing of all views, while declaring those who hold emptiness as a view (śūnyatādṛṣṭi) incurable.',
      nuanceAndEdgeCases:
        'Forms the decisive dividing line between Indian Rangtong ("self-emptiness," including emptiness itself) and later Tibetan Shentong ("other-emptiness," which treats ultimate buddha-nature as non-empty of luminous qualities).',
      argueAndTeachPlaybook:
        'Pair MMK 13.8 (incurable view) with the Kāśyapaparivarta medicine simile cited by Candrakīrti in Prasannapadā Ch. 13.',
      linkedConceptIds: ['snake-grasping-simile', 'prapancopasama', 'prasajya-vs-paryudasa'],
      linkedSuiteIds: ['prajnaparamita-mahayana', 'tibetan-scholasticism'],
      primarySource: 'MMK 13.7–8; Prasannapadā Ch. 13 (citing Kāśyapaparivarta); MA 6.185–186',
      recallAnchor: 'MMK 13.8: Emptiness exits all views; turning emptiness into a view is incurable.',
    },
    {
      id: 'prasangika-vs-svatantrika',
      name: 'Prāsaṅgika vs. Svātantrika Methodological Divide',
      tier: 'Advanced',
      subfield: 'aryadeva-prasangika-svatantrika',
      definition:
        'The monumental intra-Madhyamaka divide—crystallized by Candrakīrti’s defense of Buddhapālita against Bhāviveka in Prasannapadā Ch. 1—over whether Mādhyamikas should argue solely via opponent-relative reductio (prasaṅga) or formulate Dignāgan autonomous syllogisms (svatantra-anumāna).',
      intuitiveAnalogy:
        'Cross-examining a witness solely through contradictions in their own testimony (Prāsaṅgika) vs. introducing your own independent forensic exhibit under shared courtroom rules (Svātantrika).',
      mechanism:
        'Bhāviveka demanded trairūpya syllogisms qualified by "ultimately" (paramārthataḥ) to avoid prasaṅga-reversal. Candrakīrti countered that Dignāgan syllogisms demand a commonly established subject (ubhayasiddha dharmin), which fails across realist/Madhyamaka ontologies (āśrayāsiddha) and secretly presupposes conventional svalakṣaṇa.',
      nuanceAndEdgeCases:
        'Remember: "Prāsaṅgika" (Thal ’gyur ba) and "Svātantrika" (Rang rgyud pa) are retrospective Tibetan scholastic terms; both camps agree completely that nothing possesses ultimate svabhāva.',
      argueAndTeachPlaybook:
        'Always map the dispute on two axes: (1) logical method (prasaṅga vs. svatantra) and (2) conventional ontology (pure lokaprasiddha vs. conventional svalakṣaṇa / cittamātra).',
      linkedConceptIds: ['buddhapalita-prasanga-method', 'bhaviveka-svatantra-anumana', 'paramarthatah-qualification'],
      linkedSuiteIds: ['tibetan-scholasticism', 'pramana-epistemology'],
      primarySource: 'Candrakīrti, Prasannapadā Ch. 1; Bhāviveka, Prajñāpradīpa Ch. 1',
      recallAnchor: 'Prāsaṅgika (prasaṅga + lokaprasiddha) vs. Svātantrika (Dignāgan svatantra + paramārthataḥ).',
    },
    {
      id: 'candrakirti-sevenfold-chariot',
      name: 'Candrakīrti’s Sevenfold Chariot Analysis (Madhyamakāvatāra 6.150–165)',
      tier: 'Intermediate',
      subfield: 'candrakirti-prasannapada-avatara',
      definition:
        'Candrakīrti’s expanded seven-part analytical deconstruction of the self and composite wholes (MA 6.150–165), proving a chariot (and analogously the person/ātman) is not intrinsically findable as identical to, different from, possessing, supporting, residing in, the mere collection of, or the spatial shape of its parts.',
      intuitiveAnalogy:
        'Searching every drawer, screw, blueprint, and pile of parts in a chariot workshop—never finding an independent "Chariot-Owner," yet stepping onto the assembled vehicle and riding smoothly down the road.',
      mechanism:
        'Extending Nāgārjuna’s fivefold search (MMK 22.1) by adding (6) mere collection (samudāya) and (7) shape/configuration (saṃsthāna), Candrakīrti shuts down both Abhidharma mereological reductionists and gestalt/holist realists—concluding that chariot and self exist solely as unanalyzed dependent designations (upādāya prajñapti).',
      nuanceAndEdgeCases:
        'Crucial nuance on #7: Candrakīrti notes that even if shape existed for physical chariots, a person comprises four formless mental aggregates (vedanā, saṃjñā, saṃskāra, vijñāna) that possess no spatial shape at all!',
      argueAndTeachPlaybook:
        'Have students memorize all 7 items by pairing 1–2 (identity/difference), 3–5 (containment/possession), and 6–7 (collection/shape).',
      linkedConceptIds: ['upadaya-prajnapti', 'lokaprasiddha-worldly-convention', 'mmk18-atman-skandha-analysis'],
      linkedSuiteIds: ['buddhavacana-nikayas', 'early-sectarianism'],
      primarySource: 'Candrakīrti, Madhyamakāvatāra 6.150–165 & Bhāṣya',
      recallAnchor: 'Sevenfold Chariot: Not same, different, possessor, locus, located, collection, or shape—yet rides conventionally.',
    },
    {
      id: 'santideva-paratma-parivartana',
      name: 'Śāntideva’s Exchange of Self and Other (Parātma-parivartana)',
      tier: 'Basic',
      subfield: 'santideva-ethical-madhyamaka',
      definition:
        'Śāntideva’s signature contemplative and ethical practice in Bodhicaryāvatāra Ch. 8 (vv. 90–173): dismantling habitual ego-clinging (ātmasneha) by recognizing the equality of self and other (parātma-samatā) in ownerless suffering and actively transferring protective care from "me" to "others."',
      intuitiveAnalogy:
        'Discovering that the fence between "my yard" and "my neighbor’s yard" was painted on thin air—so you rush to put out the fire wherever flames appear.',
      mechanism:
        'Grounded directly in Madhyamaka anātman ("suffering has no owner," BCA 8.102), parātma-parivartana trains the mind to view self-cherishing as the sole source of ruin and cherishing others as the root of awakening—culminating in meditative envy/pride/rivalry role-reversals (8.140–154).',
      nuanceAndEdgeCases:
        'Does NOT advocate masochistic neglect of one’s own capacity to help; BCA and Śikṣāsamuccaya emphasize guarding one’s body/mind as an instrument for all beings while uprooting ego-partiality.',
      argueAndTeachPlaybook:
        'Show how Ch. 8’s compassion meditation presupposes Ch. 9’s anātman logic—Śāntideva is one integrated philosopher-poet.',
      linkedConceptIds: ['paratma-samata-argument', 'siksasamuccaya-bodhisattva-praxis'],
      linkedSuiteIds: ['prajnaparamita-mahayana', 'engaged-buddhism-ecophilosophy'],
      primarySource: 'Śāntideva, Bodhicaryāvatāra 8.90–173',
      recallAnchor: 'BCA 8: Anātman dissolves ego-fences—self-cherishing yields to exchanging self and other.',
    },
  ],
  conceptualChains: [
    {
      id: 'chain-mmk-master-arc',
      title: 'The Master Arc of the Mūlamadhyamakakārikā (Ch. 1 → Ch. 15 → Ch. 24 → Ch. 25)',
      subfield: 'svabhava-critique-mmk',
      arcSummary:
        'Traces Nāgārjuna’s grand philosophical trajectory from dismantling intrinsic causal production (Ch. 1) and defining svabhāva’s impossibility (Ch. 15) to equating emptiness with dependent origination (Ch. 24) and realizing non-duality of saṃsāra and nirvāṇa (Ch. 25).',
      synthesisTakeaway:
        'MMK moves from negative reductio to constructive soteriological integration: emptiness rescues the Dharma rather than abolishing it.',
      linkedConceptIds: ['mmk1-fourfold-causation', 'svabhava-three-marks', 'pratityasamutpada-sunyata-equation', 'mmk25-nirvana-samsara-identity'],
      steps: [
        {
          stepNumber: 1,
          label: 'Dismantling Intrinsic Causation',
          thinkerOrText: 'MMK 1.1–14',
          claim: 'Nothing arises from itself, another, both, or without cause; Abhidharma’s four conditions cannot house intrinsic causal power.',
          transitionWhy: 'Raises the core diagnostic question: what exact property is being refuted across every chapter?',
        },
        {
          stepNumber: 2,
          label: 'Crystallizing the Target: Svabhāva',
          thinkerOrText: 'MMK 15.1–11',
          claim: 'True svabhāva must be unfabricated and non-dependent—rendering causal change impossible (eternalism) if affirmed, while reckless denial risks nihilism.',
          transitionWhy: 'Prompts the Abhidharma alarm in Ch. 24: "If everything is empty, you destroy the Four Noble Truths!"',
        },
        {
          stepNumber: 3,
          label: 'The Two Truths & Emptiness Equation',
          thinkerOrText: 'MMK 24.8–19',
          claim: 'Emptiness IS dependent origination and dependent designation; only empty phenomena can arise, change, suffer, and attain awakening.',
          transitionWhy: 'Leaves one final dualism to dissolve: saṃsāra vs. nirvāṇa as two opposing metaphysical states.',
        },
        {
          stepNumber: 4,
          label: 'Non-Duality & Pacification',
          thinkerOrText: 'MMK 25.19–24',
          claim: 'Not the slightest ultimate difference separates saṃsāra and nirvāṇa; awakening is the blissful pacification of all conceptual fabrication (prapañcopaśama).',
          transitionWhy: 'Completes the 27-chapter therapeutic arc.',
        },
      ],
    },
    {
      id: 'chain-debate-evolution',
      title: 'From Nāgārjuna & Āryadeva to Buddhapālita, Bhāviveka & Candrakīrti',
      subfield: 'aryadeva-prasangika-svatantrika',
      arcSummary:
        'Follows 500 years of Indian Madhyamaka methodological refinement as the school responds first to Brahmanical Nyāya–Sāṃkhya opponents and later to Dignāga’s epistemological revolution.',
      synthesisTakeaway:
        'Every shift in Madhyamaka debate style—from MMK/VV to Bhāviveka’s syllogisms to Candrakīrti’s prasaṅga defense—was calibrated to preserve non-essentialism against changing logical standards.',
      linkedConceptIds: ['vigraha-no-thesis', 'aryadeva-catuhsataka-critique', 'prasangika-vs-svatantrika', 'lokaprasiddha-worldly-convention'],
      steps: [
        {
          stepNumber: 1,
          label: 'Foundational Reductio & Anti-Nyāya',
          thinkerOrText: 'Nāgārjuna (MMK, VV) & Āryadeva (Catuḥśataka)',
          claim: 'Disclaim svabhāva-positing pratijñā while exposing internal contradictions across Abhidharma, Nyāya pramāṇas, and Vaiśeṣika atoms.',
          transitionWhy: 'Centuries later, Dignāga’s formal trairūpya logic transforms Indian debate norms.',
        },
        {
          stepNumber: 2,
          label: 'Pure Reductio Commentary',
          thinkerOrText: 'Buddhapālita (Buddhapālitavṛtti)',
          claim: 'Reads MMK 1.1 purely as opponent-directed prasaṅga without constructing formal Dignāgan syllogisms.',
          transitionWhy: 'Bhāviveka objects that unformalized prasaṅgas invite logical reversal.',
        },
        {
          stepNumber: 3,
          label: 'Autonomous Syllogism Reform',
          thinkerOrText: 'Bhāviveka (Prajñāpradīpa, Tarkajvālā)',
          claim: 'Constructs Dignāgan svatantra-anumānas qualified by paramārthataḥ to engage logicians on shared conventional terms.',
          transitionWhy: 'Candrakīrti audits Bhāviveka’s reform using Dignāga’s own rules.',
        },
        {
          stepNumber: 4,
          label: 'Prāsaṅgika Restoration',
          thinkerOrText: 'Candrakīrti (Prasannapadā, MA) & Śāntideva (BCA)',
          claim: 'Exposes āśrayāsiddha in Bhāviveka’s syllogism, restores prasaṅga + lokaprasiddha, refutes Yogācāra svasaṃvedana, and grounds universal altruism.',
          transitionWhy: 'Becomes the canonical Indo-Tibetan Madhyamaka paradigm.',
        },
      ],
    },
    {
      id: 'chain-selflessness-to-bodhisattva-praxis',
      title: 'The Soteriological Arc: Self-Analysis → Chariot Imputation → Parātma-parivartana',
      subfield: 'santideva-ethical-madhyamaka',
      arcSummary:
        'Connects Nāgārjuna’s aggregate critique (MMK 18) and Candrakīrti’s Sevenfold Chariot search (MA 6) directly to Śāntideva’s ethical transformation in Bodhicaryāvatāra Ch. 8–9.',
      synthesisTakeaway:
        'Madhyamaka deconstruction of the self is never purely destructive; clearing away the imaginary owner of pain directly liberates impartial compassion.',
      linkedConceptIds: ['mmk18-atman-skandha-analysis', 'candrakirti-sevenfold-chariot', 'santideva-paratma-parivartana'],
      steps: [
        {
          stepNumber: 1,
          label: 'Twofold Aggregate Dilemma',
          thinkerOrText: 'Nāgārjuna, MMK 18.1–5',
          claim: 'Self is neither identical to nor separate from skandhas; dissolving "I" and "mine" stops karma and kleśas.',
          transitionWhy: 'Candrakīrti closes remaining reductionist and holist escape hatches.',
        },
        {
          stepNumber: 2,
          label: 'Sevenfold Chariot Search',
          thinkerOrText: 'Candrakīrti, Madhyamakāvatāra 6.150–165',
          claim: 'Proves self fails all seven modes of intrinsic existence (including collection and shape), surviving solely as upādāya prajñapti.',
          transitionWhy: 'Śāntideva asks what follows morally once "owner of suffering" disappears.',
        },
        {
          stepNumber: 3,
          label: 'Parity & Exchange of Self/Other',
          thinkerOrText: 'Śāntideva, Bodhicaryāvatāra 8.90–140',
          claim: 'Because suffering has no owner, caring across persons follows the same logic as caring for one’s future body or injured foot.',
          transitionWhy: 'Sustaining compassion requires refuting subtle epistemic self-anchoring.',
        },
        {
          stepNumber: 4,
          label: 'Prajñā Disarms Subtle Consciousness-Self',
          thinkerOrText: 'Śāntideva, Bodhicaryāvatāra 9.2, 17–26',
          claim: 'Refuting Yogācāra svasaṃvedana, Īśvara, and Prakṛti prevents consciousness from quietly replacing Ātman.',
          transitionWhy: 'Seals wisdom and compassion in non-dual bodhisattva conduct.',
        },
      ],
    },
  ],
  argumentReconstructions: [
    {
      id: 'arg-mmk24-emptiness-saves-dharma',
      title: 'The Grand Reversal: Only Emptiness Makes Causation & Liberation Possible (MMK 24.14–20)',
      subfield: 'svabhava-critique-mmk',
      proponent: 'Nāgārjuna',
      sourceWork: 'Mūlamadhyamakakārikā 24.14–20',
      premises: [
        'P1: Opponent’s Charge (24.1–6): If everything is empty (lacks arising and ceasing), then the Four Noble Truths, Dharma, Saṅgha, karma, and Buddhahood are impossible.',
        'P2: Nāgārjuna’s Reply (24.14): Whatever is compatible with emptiness is compatible with everything; whatever is incompatible with emptiness is incompatible with everything.',
        'P3: If phenomena possessed intrinsic svabhāva (24.20–36), suffering would be unproduced and permanent, causes could not produce effects, defilements could never be abandoned, and liberation could never occur.',
        'P4: Because phenomena dependently co-arise (24.18), they are empty of svabhāva—and therefore mutable, ethical, and capable of liberation.',
      ],
      bridgeRule: 'Tu quoque reversal + modus tollens against svabhāva-ontology.',
      conclusion: 'Emptiness does not destroy the Four Noble Truths; intrinsic svabhāva would destroy them, while emptiness alone renders them possible.',
      steelmanVersion:
        'The Abhidharma critic fears that without real dharma-natures (e.g., kleśa-nature vs. bodhi-nature), ethical causality loses its anchor. Nāgārjuna shows that *fixed* natures would lock beings permanently in suffering—only relational openness permits transformation.',
      classicObjection:
        'Realist Abhidharmika: "If things lack intrinsic svabhāva, wouldn’t a fire seed produce water just as easily as fire—destroying karmic and causal regularity?"',
      counterReply:
        'Nāgārjuna & Candrakīrti (Prasannapadā 24.18): No! Regularity belongs to conditioned interdependence (pratītyasamutpāda) itself—seeds produce sprouts precisely by conventional causal dependence, not by an unconditioned inner essence.',
      seminarDebateMove:
        'Turn the opponent’s "emptiness ruins everything" speech straight into MMK 24.14’s famous epigram and run the MMK 24.20 check on *duḥkha* itself.',
      teachingAnalogy:
        'Only because metal is malleable (empty of unchangeable stone rigidity) can a blacksmith forge a sword into a plowshare.',
    },
    {
      id: 'arg-vigraha-no-self-refutation',
      title: 'Refuting the Charge of Self-Refutation (Vigrahavyāvartanī 21–30)',
      subfield: 'vigrahavyavartani-epistemology',
      proponent: 'Nāgārjuna',
      sourceWork: 'Vigrahavyāvartanī 21–30 & Svavṛtti',
      premises: [
        'P1: Opponent’s Dilemma (VV 1–4): Either Nāgārjuna’s negation ("all things lack svabhāva") lacks svabhāva (making it causally impotent to refute anything), or it possesses svabhāva (falsifying universal emptiness).',
        'P2: Nāgārjuna accepts that his own words depend on breath, tongue, intention, and linguistic convention, hence lack svabhāva (VV 22).',
        'P3: Causal and corrective efficacy do not require svabhāva: a magically conjured phantom (nirmāṇa) can restrain another phantom, and empty illusions dispel misconceptions conventionally (VV 23–28).',
        'P4: Furthermore, Nāgārjuna holds no svabhāva-asserting metaphysical thesis (pratijñā) to be refuted (VV 29).',
      ],
      bridgeRule: 'Rejection of the essentialist efficacy premise + conventional nirmāṇa parity.',
      conclusion: 'Universal emptiness applies consistently to Nāgārjuna’s own speech without self-refutation.',
      steelmanVersion:
        'Notice that Nāgārjuna avoids the cheap escape of exempting his statement via hierarchy; he embraces full universality while separating *functional efficacy* from *intrinsic essence*.',
      classicObjection:
        'Nyāya realist: "Even if an illusion stops an illusion, aren’t you at least asserting as *true* that all things lack svabhāva—which counts as a pratijñā?"',
      counterReply:
        'Candrakīrti (Prasannapadā Ch. 1): Pointing out that an opponent’s claim of svabhāva is empty is a conventional corrective (prasajya negation), not positing a new intrinsically true entity called "Emptiness."',
      seminarDebateMove:
        'Ask: "Which hidden premise in VV 1–4 is false?" Answer: the assumption that only things with svabhāva can exert causal or logical force.',
      teachingAnalogy:
        'An empty dream-bucket of water still puts out a dream-fire.',
    },
    {
      id: 'arg-mmk1-tetralemma-causation',
      title: 'Four-Corner Negation of Intrinsic Production (MMK 1.1)',
      subfield: 'catuskoti-negation-logic',
      proponent: 'Nāgārjuna & Buddhapālita / Candrakīrti',
      sourceWork: 'Mūlamadhyamakakārikā 1.1; Prasannapadā Ch. 1',
      premises: [
        'P1: If an entity arose with intrinsic svabhāva, it would have to arise (a) from itself, (b) from another, (c) from both, or (d) from no cause.',
        'P2: Not from itself (Sāṃkhya satkāryavāda): what already exists needs no re-production, and if it did, it would produce itself endlessly.',
        'P3: Not from an intrinsically separate other (Abhidharma/Nyāya asatkāryavāda): if cause and effect share no intrinsic bridge, anything (even darkness) could arise from anything (even a flame).',
        'P4: Not from both (combines both flaws) and not causelessly (eliminates empirical order and renders effort futile).',
      ],
      bridgeRule: 'Exhaustive disjunctive elimination under prasajya negation.',
      conclusion: 'No entity anywhere ever arises intrinsically.',
      steelmanVersion:
        'Against the objection that "dependent origination IS arising from other conditions," Candrakīrti (MA 6.14–30) clarifies that conventional sprout-from-seed dependence is NOT *parata utpāda* ("arising from an intrinsically independent other"), because seed and sprout co-depend without intrinsic boundaries.',
      classicObjection:
        'Abhidharmika: "Of course a pot doesn’t arise from just *any* other thing like darkness—only from clay and potter! Why say anything could produce anything?"',
      counterReply:
        'Candrakīrti (MA 6.14–19): To restrict clay to pots rather than darkness, you must invoke a specific relational dependence between clay and pot—which immediately forfeits the claim that clay and pot are intrinsically separate "others" (parabhāva)!',
      seminarDebateMove:
        'Hammer home the difference between conventional conditionality (seed → sprout) and metaphysical *parataḥ* (intrinsically distinct entities generating each other).',
      teachingAnalogy:
        'Two gears cannot turn each other if each sits inside a sealed, impenetrable diamond box.',
    },
  ],
  operationalAnalysis: {
    id: 'proto-mmk-master-dialectic',
    title: 'Master Madhyamaka Dialectic Audit (Prasaṅga + Two Truths Protocol)',
    subfield: 'svabhava-critique-mmk',
    purpose: 'Systematically diagnose and resolve any metaphysical reification, self-refutation objection, or nihilism confusion using core Madhyamaka tools.',
    steps: [
      {
        phase: '1. Locate the Reified Svabhāva',
        operation: 'Identify where an argument treats a phenomenon, cause, self, epistemic instrument, or even "emptiness" as unfabricated and self-standing (MMK 15.2).',
        edgeCaseFailure: 'Mistaking ordinary practical conventions (tables, ethical duties) for metaphysical svabhāva claims.',
      },
      {
        phase: '2. Deploy Internal Prasaṅga & Mutual Dependence',
        operation: 'Test the claim via MMK 1.1 (four-corner arising), tri-temporal analysis (MMK 2), or mutual dependence (VV 46–51) using the opponent’s own definitions.',
        edgeCaseFailure: 'Importing an unshared autonomous subject (āśrayāsiddha) as Bhāviveka does under Candrakīrti’s critique.',
      },
      {
        phase: '3. Apply Prasajya & Śūnyatāśūnyatā Guardrails',
        operation: 'Ensure the negation cancels the essence-presupposition purely (prasajya) without leaving "non-existence" or an ineffable fourth mystery.',
        edgeCaseFailure: 'Sliding into paryudāsa or turning śūnyatā into an incurable fifth view (MMK 13.8).',
      },
      {
        phase: '4. Restore Conventional Efficacy & Ethics',
        operation: 'Re-anchor empirical reliability (tathyasaṃvṛti / lokaprasiddha) and compassionate responsibility (Ratnāvalī / BCA 8) as upādāya prajñapti.',
        edgeCaseFailure: 'Collapsing into quietism or antinomian indifference.',
      },
    ],
    workedCase: {
      scenario: 'A philosopher insists: "If consciousness has no svabhāva, how can you argue against physicalism—your argument itself would be empty and powerless, and ethics would collapse!"',
      diagnosis: 'Step 1 spots essentialism about both consciousness and logical efficacy. Step 2 uses VV 22–28 (empty words refute illusions conventionally) and MA 6.45–97 (consciousness and matter share equal dependent status). Step 3 keeps negation prasajya (refuting physicalist AND idealist svabhāva). Step 4 invokes BCA 8.102–103 & Ratnāvalī 4: ownerless suffering demands universal compassion without metaphysical egos.',
    },
    applyInDebateOrTeaching:
      'Use this 4-step loop as the master template for analyzing any chapter of MMK, MA 6, or BCA 9.',
  },
  wisdomOutline: [
    'Emptiness is not the destruction of phenomena; it is the reason anything can happen at all (MMK 24.14, 24.18).',
    'To say a thing lacks svabhāva is to say it belongs entirely to relationships—never unmade, never standing alone (MMK 15.2).',
    'Nāgārjuna refuses to build a rival fortress of dogma ("I have no pratijñā," VV 29) because he is dismantling fortresses altogether.',
    'The Two Truths are not two worlds: ultimate truth is simply the empty way conventional things exist.',
    'Negating all four corners of the catuṣkoṭi via prasajya clears away reification without sneaking in a mystical "neither-nor" substance.',
    'Misgrasped emptiness is a venomous snake (MMK 24.11); clung to as a view, it is the one incurable disease (MMK 13.8).',
    'Candrakīrti’s chariot vanishes under sevenfold search yet carries passengers effortlessly when left unanalyzed (lokaprasiddha).',
    'Once Śāntideva proves suffering has no owner (BCA 8.102), compassion stops being heroic charity and becomes simple rationality.',
  ],
  connectionsAndPatterns: {
    recurringPatterns: [
      {
        name: 'Four-Corner Exhaustion (Catuṣkoṭi Elimination)',
        subfield: 'catuskoti-negation-logic',
        mechanics: 'Exhausts all four logical combinations of a metaphysical predicate (P, ¬P, both, neither) to eliminate conceptual reification completely.',
        canonicalExamples: ['MMK 1.1 (causation)', 'MMK 22.11 (Tathāgata)', 'MMK 25.17–18 (nirvāṇa)'],
        recognitionCue: 'Look for "na svataḥ nāpi parataḥ na dvābhyām nāpy ahetutaḥ" or "not empty, not non-empty, not both, not neither."',
        teachingHook: 'Show that eliminating all four closes every philosophical escape route simultaneously.',
        linkedConceptIds: ['catuskoti-tetralemma', 'prasajya-vs-paryudasa'],
      },
      {
        name: 'The Svabhāva-Impossibility Fork',
        subfield: 'svabhava-critique-mmk',
        mechanics: 'Forces any proposed real entity onto two lethal horns: either dependent/fabricated (hence no svabhāva) or non-dependent/immutable (hence incapable of causal change).',
        canonicalExamples: ['MMK 15.1–8 (svabhāva & alteration)', 'MMK 24.20–36 (Four Noble Truths)', 'BCA 9.119–137 (Īśvara & Prakṛti)'],
        recognitionCue: 'Any move pairing "unconditioned/intrinsic" with "causal change or dependence."',
        teachingHook: 'Ask: "Can it change? If yes, not svabhāva; if no, useless to explain our changing world."',
        linkedConceptIds: ['svabhava-three-marks', 'mmk15-svabhava-definition'],
      },
      {
        name: 'Emptiness Self-Application (Medicine Flushing Itself)',
        subfield: 'catuskoti-negation-logic',
        mechanics: 'Turns the critical razor onto the critic’s own tools—showing words (VV 22), emptiness (MMK 13.8), and ultimate truth (MMK 24.18) are themselves dependently designated.',
        canonicalExamples: ['MMK 13.7–8', 'Vigrahavyāvartanī 22–23', 'MA 6.185–186'],
        recognitionCue: 'Whenever Madhyamaka refuses to exempt its own key concepts from emptiness.',
        teachingHook: 'Emptiness is not an exception to dependent origination; it is its chief example.',
        linkedConceptIds: ['sunyata-of-sunyata', 'vigraha-no-thesis'],
      },
      {
        name: 'Deconstruction Liberating Conventional Praxis',
        subfield: 'two-truths-ethics',
        mechanics: 'Pairs radical analytical dissolution of intrinsic essence with emphatic validation of conventional ethics, statecraft, and compassion.',
        canonicalExamples: ['MMK 24.10 & 24.18', 'Ratnāvalī Ch. 4', 'BCA 8.90–103 & Ch. 9'],
        recognitionCue: 'Emptiness presented as the precondition—not the rival—of moral and empirical life.',
        teachingHook: 'Contrast "nothing matters because empty" (nihilism) with "everything is changeable and interconnected because empty" (Madhyamaka).',
        linkedConceptIds: ['two-truths-samvrti-paramartha', 'ratnavali-royal-ethics', 'santideva-paratma-parivartana'],
      },
    ],
    crossConnections: [
      {
        targetSuiteId: 'prajnaparamita-mahayana',
        targetSuiteTitle: 'Prajñāpāramitā & Early Mahāyāna Sūtras',
        bridgeConcept: 'Scriptural Emptiness (Śūnyatā) & Non-Abiding Wisdom',
        structuralParallel:
          'Prajñāpāramitā sūtras (Aṣṭasāhasrikā, Heart, Diamond) declare all dharmas empty like illusions without ontological grounding—providing the direct canonical inspiration Nāgārjuna translates into dialectical argument.',
        keyContrast:
          'Prajñāpāramitā uses paradoxical aphorism ("form is emptiness") and bodhisattva perfection narratives, whereas MMK and Prasannapadā supply rigorous logical reductios against Abhidharma and Nyāya opponents.',
        teachingBridge:
          'Read the Heart Sūtra’s "no eye, no ear... no suffering, no origination" right alongside MMK 24 to show how Nāgārjuna resolves its apparent nihilism.',
      },
      {
        targetSuiteId: 'yogacara-cittamatra',
        targetSuiteTitle: 'Yogācāra, Vijñaptimātra & Eight Consciousnesses',
        bridgeConcept: 'Paratantra-svabhāva, Ālayavijñāna & Svasaṃvedana Critique',
        structuralParallel:
          'Both schools uphold Mahāyāna emptiness against Abhidharma realism and treat the Three Natures/Two Truths as antidotes to clinging.',
        keyContrast:
          'Yogācāra preserves dependent consciousness (paratantra) and reflexive awareness (svasaṃvedana) as genuinely existent while denying external matter; Bhāviveka (Tarkajvālā 5), Candrakīrti (MA 6.45–97), and Śāntideva (BCA 9.11–26) insist mind and external objects share identical empty status.',
        teachingBridge:
          'Stage an authentic Indian seminar debate between Vasubandhu/Dignāga and Candrakīrti/Śāntideva over dream objects and svasaṃvedana.',
      },
      {
        targetSuiteId: 'pramana-epistemology',
        targetSuiteTitle: 'Buddhist Logic & Epistemology (Dignāga–Dharmakīrti)',
        bridgeConcept: 'Trairūpya Inference, Svalakṣaṇa & Pramāṇa Foundationalism',
        structuralParallel:
          'Bhāviveka and Śāntarakṣita enthusiastically integrate Dignāga–Dharmakīrti logic into Svātantrika Madhyamaka debate.',
        keyContrast:
          'Candrakīrti (Prasannapadā Ch. 1) rejects Dignāga’s two-pramāṇa system and svalakṣaṇa ontology as subtle essentialism—reverting to four worldly pramāṇas and extending Nāgārjuna’s VV 31–51 anti-foundationalism.',
        teachingBridge:
          'Use Prasannapadā Ch. 1 to show that Dignāga’s pramāṇa revolution split Madhyamaka itself into Svātantrika and Prāsaṅgika camps.',
      },
    ],
  },
  keyDistractors: [
    {
      id: 'dist-base-empty-vacuum',
      trapName: 'Conflating Emptiness (Śūnyatā) With Sheer Non-Existence',
      subfield: 'svabhava-critique-mmk',
      severity: 'Classic',
      confusedPair: 'Niḥsvabhāva (lacking intrinsic independence) vs. Abhāva (non-existence)',
      whySmartLearnersFallForIt:
        'Everyday English "empty" denotes absence of contents inside a container rather than absence of independent essence.',
      exactDistinction:
        'MMK 24.18 explicitly defines emptiness as dependent origination and dependent designation; MMK 15.10–11 condemns the denial of conventional existence as nihilism (nāstitva).',
      primarySourceDisproof: 'MMK 24.18–19 & 15.10–11.',
      quickDiagnosticTest: 'Ask: "Do pots and karma exist conventionally in Madhyamaka?" Answer: Yes, precisely as upādāya prajñapti.',
      argueToExposeIt: 'Cite MMK 24.14: if emptiness meant sheer non-existence, nothing could work—whereas Nāgārjuna says everything works *because* of emptiness.',
    },
    {
      id: 'dist-base-two-worlds',
      trapName: 'Splitting Saṃvṛti and Paramārtha Into Two Separate Realms',
      subfield: 'two-truths-ethics',
      severity: 'Classic',
      confusedPair: 'Non-dual Two Truths (emptiness *of* conventions) vs. Platonic/Advaitic Two-Realm Dualism',
      whySmartLearnersFallForIt:
        'Religious readers instinctively map paramārtha onto a transcendent Heaven or Brahman hidden behind a deceptive world.',
      exactDistinction:
        'Ultimate truth is solely the emptiness of svabhāva of conventional phenomena themselves (MMK 24.18, 25.19). There is no second substance-realm.',
      primarySourceDisproof: 'MMK 25.19–20; MMK 13.7.',
      quickDiagnosticTest: 'Ask: "Is paramārtha an independently real entity sitting apart from tables and minds?" No.',
      argueToExposeIt: 'Point out that reifying paramārtha into an independent entity violates MMK 15.2 and turns emptiness into an incurable dṛṣṭi (MMK 13.8).',
    },
    {
      id: 'dist-base-no-thesis-silence',
      trapName: 'Reading VV 29 as Abandoning All Rational Argument',
      subfield: 'vigrahavyavartani-epistemology',
      severity: 'Subtle',
      confusedPair: 'Disclaiming an essence-positing pratijñā vs. Refusing to use reasoning or refute opponents',
      whySmartLearnersFallForIt:
        '"I have no thesis" sounds like total philosophical quietism or Pyrrhonian suspension of all speech.',
      exactDistinction:
        'Nāgārjuna disclaims any assertion claiming intrinsic svabhāva, while deploying vigorous conventional reductios and dismantling Nyāya pramāṇas across VV 31–70.',
      primarySourceDisproof: 'Vigrahavyāvartanī 22–30 & 31–70.',
      quickDiagnosticTest: 'Look at what Nāgārjuna does immediately after VV 29: 41 verses of razor-sharp epistemic refutation.',
      argueToExposeIt: 'Distinguish holding a metaphysical dogma (pratijñā) from exposing internal contradictions conventionally.',
    },
    {
      id: 'dist-base-fourth-koti',
      trapName: 'Treating the 4th Catuṣkoṭi Corner as an Affirmed Mystery State',
      subfield: 'catuskoti-negation-logic',
      severity: 'Subtle',
      confusedPair: 'Negating all 4 lemmas (including "neither P nor ¬P") vs. Affirming "neither P nor ¬P" as ultimate truth',
      whySmartLearnersFallForIt:
        'Secondary surveys casually write "Nāgārjuna says reality is neither existent nor non-existent," stopping at lemma 4.',
      exactDistinction:
        'In MMK 22.11 and 25.17–18, Nāgārjuna negates all four corners—explicitly rejecting "neither empty nor non-empty" via prasajya cancellation.',
      primarySourceDisproof: 'MMK 22.11 & 25.17–18.',
      quickDiagnosticTest: 'Check whether the 4th corner is affirmed or negated in MMK 22.11: it is explicitly negated.',
      argueToExposeIt: 'Remind students that affirming "neither P nor ¬P" as a positive state merely invents a subtler fifth dṛṣṭi.',
    },
    {
      id: 'dist-base-svatantrika-realist',
      trapName: 'Mislabeling Bhāviveka as Non-Madhyamaka or Anti-Emptiness',
      subfield: 'aryadeva-prasangika-svatantrika',
      severity: 'Subtle',
      confusedPair: 'Svātantrika acceptance of Dignāgan syllogisms & conventional svalakṣaṇas vs. Belief in ultimate svabhāva',
      whySmartLearnersFallForIt:
        'Vigorous Prāsaṅgika polemics in Tibet make Bhāviveka look like a closet Sarvāstivādin.',
      exactDistinction:
        'Bhāviveka vigorously proves ultimate niḥsvabhāvatā; his dispute with Buddhapālita/Candrakīrti turns on logical methodology (svatantra vs. prasaṅga) and conventional definability.',
      primarySourceDisproof: 'Bhāviveka, Prajñāpradīpa Ch. 1; Madhyamakahṛdayakārikā Ch. 3.',
      quickDiagnosticTest: 'Ask: "What does Bhāviveka prove in his famous eye-sense syllogism?" That it does NOT arise from itself ultimately.',
      argueToExposeIt: 'Quote Bhāviveka’s paramārthataḥ qualifier—which explicitly denies ultimate intrinsic origination.',
    },
    {
      id: 'dist-base-santideva-sentimental',
      trapName: 'Divorcing Bodhicaryāvatāra Ch. 8 Ethics From Ch. 9 Epistemology',
      subfield: 'santideva-ethical-madhyamaka',
      severity: 'Lethal',
      confusedPair: 'Devotional altruism detached from metaphysics vs. Deductive ethics grounded in ownerless pain and anti-svasaṃvedana',
      whySmartLearnersFallForIt:
        'Many anthologies reprint BCA Ch. 8 as devotional poetry and omit Ch. 9’s austere scholastic debates.',
      exactDistinction:
        'BCA 8.95–103 explicitly deduces universal impartiality from Madhyamaka anātman (no owner separates my future self’s pain from another’s pain), which Ch. 9 secures by refuting svasaṃvedana, Īśvara, and Prakṛti.',
      primarySourceDisproof: 'Bodhicaryāvatāra 8.95–103 & 9.17–26.',
      quickDiagnosticTest: 'Ask: "What metaphysical premise powers BCA 8.102?" That suffering has no intrinsic owner (duḥkhasya svāmī nāsti).',
      argueToExposeIt: 'Show that without anātman, Śāntideva’s future-self vs. neighbor-self parity argument in 8.97–98 collapses.',
    },
  ],
  questions: [
    {
      id: 'madh-q001',
      number: 1,
      tier: 'Basic',
      subfield: 'svabhava-critique-mmk',
      topic: 'MMK 1.1 Fourfold Causation',
      sourceAnchor: 'Nāgārjuna, Mūlamadhyamakakārikā 1.1',
      stem: 'In the opening verse of the Mūlamadhyamakakārikā (MMK 1.1), how does Nāgārjuna characterize the intrinsic arising of any entity anywhere?',
      options: [
        'No entity ever arises anywhere from itself, from another, from both, or without a cause.',
        'Entities arise exclusively from an unconditioned primordial substance (prakṛti) guided by karma.',
        'Entities arise from their own latent seeds (bīja) stored in an underlying storehouse consciousness.',
        'Momentary dharmas arise from external causes, whereas unconditioned nirvāṇa arises from itself.',
      ],
      correctIndex: 0,
      correctExplanation:
        'MMK 1.1 states famously: "Neither from itself nor from another, nor from both, nor without a cause, does anything whatever, anywhere arise"—exhausting all four logical possibilities of intrinsic production.',
      teachingTakeaway:
        'MMK 1.1 launches the entire treatise with a four-corner negation targeting every essentialist causal model.',
      distractorAnalysis: {
1: {
          trapName: 'Sāṃkhya Satkāryavāda Confusion',
          whyTempting: 'Sāṃkhya posits prakṛti as the source of effects, which Nāgārjuna actually critiques.',
          refutation: 'Nāgārjuna explicitly rejects Sāṃkhya self-production ("not from itself") as redundant and infinite.',
        },
        2: {
          trapName: 'Yogācāra/Sautrāntika Projection',
          whyTempting: 'Bīja and ālayavijñāna are major later Mahāyāna causal models.',
          refutation: 'MMK precedes classical Yogācāra ālayavijñāna and rejects intrinsic arising across all four lemmas.',
        },
        3: {
          trapName: 'Abhidharma Dualism Trap',
          whyTempting: 'Abhidharma distinguishes conditioned causal arising from unconditioned dharmas.',
          refutation: 'MMK 1.1 applies universally ("kvacana"—anywhere), denying intrinsic arising to all putative entities.',
        },
      },
    },
    {
      id: 'madh-q002',
      number: 2,
      tier: 'Basic',
      subfield: 'svabhava-critique-mmk',
      topic: 'Definition of Svabhāva in MMK 15',
      sourceAnchor: 'Nāgārjuna, Mūlamadhyamakakārikā 15.1–2',
      stem: 'According to MMK 15.2, which pair of criteria defines genuine intrinsic nature (svabhāva)—and why does this disqualify conditioned phenomena?',
      options: [
        'Svabhāva is momentary and causally efficacious, which excludes eternal atoms.',
        'Svabhāva is unfabricated (akṛtrima) and independent of anything else (nirapekṣa), making "created svabhāva" a contradiction.',
        'Svabhāva is purely mental and conceptual, meaning physical objects lack it while minds retain it.',
        'Svabhāva is unknowable by perception but directly revealed by Vedic testimony.',
      ],
      correctIndex: 1,
      correctExplanation:
        'MMK 15.1–2 establishes that genuine svabhāva cannot be produced by causes and conditions (akṛtrima) and cannot depend upon anything else (parānanapekṣa/nirapekṣa). Conditioned things, being fabricated and dependent, cannot have svabhāva.',
      teachingTakeaway:
        'Conditioned svabhāva is an oxymoron in MMK 15: whatever is made or dependent cannot be an intrinsic essence.',
      distractorAnalysis: {
        0: {
          trapName: 'Dharmakīrti Arthakriyā Mix-Up',
          whyTempting: 'Later Buddhist logicians define real particulars via causal efficacy (arthakriyā) and momentariness.',
          refutation: 'MMK 15.2 defines svabhāva as unfabricated and non-dependent precisely to refute Abhidharma essentialism.',
        },
        2: {
          trapName: 'Asymmetrical Idealism Error',
          whyTempting: 'Yogācāra differentiates dependent consciousness from imagined external objects.',
          refutation: 'Nāgārjuna denies svabhāva equally to mental and physical phenomena.',
        },
        3: {
          trapName: 'Mīmāṃsā/Nyāya Projection',
          whyTempting: 'Brahmanical schools invoke śabda-pramāṇa for supersensible realities.',
          refutation: 'MMK 15 critiques svabhāva internally on ontological/causal grounds, never exempting Vedic essences.',
        },
      },
    },
    {
      id: 'madh-q003',
      number: 3,
      tier: 'Basic',
      subfield: 'svabhava-critique-mmk',
      topic: 'Equation of Pratītyasamutpāda and Śūnyatā',
      sourceAnchor: 'Nāgārjuna, Mūlamadhyamakakārikā 24.18',
      stem: 'In the celebrated verse MMK 24.18, Nāgārjuna declares that dependent co-origination (pratītyasamutpāda) is identical with:',
      options: [
        'Annihilation (uccheda), non-existence (abhāva), and conceptual silence.',
        'Intrinsic causal power (kāritra), permanent atoms (paramāṇu), and storehouse consciousness.',
        'Emptiness (śūnyatā), dependent designation (upādāya prajñapti), and the Middle Way (madhyamā pratipad).',
        'Only conventional illusion (mithyāsaṃvṛti) devoid of moral consequence.',
      ],
      correctIndex: 2,
      correctExplanation:
        'MMK 24.18 explicitly identifies four terms: whatever is dependently originated is emptiness (śūnyatā), that is dependent designation (prajñaptir upādāya), and that itself is the Middle Way.',
      teachingTakeaway:
        'MMK 24.18 is the master key preventing emptiness from being misread as cosmic nothingness.',
      distractorAnalysis: {
        0: {
          trapName: 'Nihilist Misreading (Nāstitva)',
          whyTempting: 'Readers unfamiliar with MMK 24 often equate "empty" with "non-existent."',
          refutation: 'MMK 24.18–19 and 15.10–11 explicitly distinguish emptiness from non-existence and annihilation.',
        },
1: {
          trapName: 'Syncretic Realism Trap',
          whyTempting: 'Mixes Vaibhāṣika, Vaiśeṣika, and Yogācāra technical terms.',
          refutation: 'Nāgārjuna rejects intrinsic kāritra and permanent atoms throughout MMK.',
        },
        3: {
          trapName: 'Relativist Ethics Collapse',
          whyTempting: 'Treats everything conventional as false illusion without moral weight.',
          refutation: 'MMK 24.18–40 preserves conventional karma, the Four Noble Truths, and liberation.',
        },
      },
    },
    {
      id: 'madh-q004',
      number: 4,
      tier: 'Basic',
      subfield: 'two-truths-ethics',
      topic: 'Pedagogical Role of Two Truths',
      sourceAnchor: 'Nāgārjuna, Mūlamadhyamakakārikā 24.8–10',
      stem: 'Why does Nāgārjuna state in MMK 24.10 that "without relying on worldly convention (vyavahāra), the ultimate (paramārtha) cannot be taught"?',
      options: [
        'Because conventional truth is more permanent and fundamental than ultimate truth.',
        'Because conventional truth must be replaced by a secret pre-linguistic Sanskrit alphabet.',
        'Because ultimate truth applies only to monastics while conventional truth applies only to laypeople.',
        'Because language, concepts, and Buddhist teachings operate within convention as the indispensable pedagogical vehicle for pointing to emptiness and attaining nirvāṇa.',
      ],
      correctIndex: 3,
      correctExplanation:
        'MMK 24.10 stresses that instruction, dialogue, and practice necessarily occur within conventional linguistic and causal frameworks; abandoning convention cuts off the very ladder leading to insight into paramārtha and nirvāṇa.',
      teachingTakeaway:
        'Convention is not an obstacle to be smashed; it is the sole communicative medium through which emptiness is realized.',
      distractorAnalysis: {
        0: {
          trapName: 'Hierarchy Inversion',
          whyTempting: 'Since convention comes first pedagogically, one might infer it is ontologically superior.',
          refutation: 'Conventional dependence is pedagogically prior, while paramārtha is the ultimate mode of being.',
        },
1: {
          trapName: 'Tantric/Esoteric Anachronism',
          whyTempting: 'Projects later mantra-phoneme doctrines onto MMK 24.',
          refutation: 'MMK 24.10 refers plainly to ordinary worldly convention (vyavahāra).',
        },
        2: {
          trapName: 'Sociological Caste/Status Split',
          whyTempting: 'Confuses two truths with two social groups.',
          refutation: 'Even Buddhas speak and act through convention; both truths concern all phenomena.',
        },
      },
    },
    {
      id: 'madh-q005',
      number: 5,
      tier: 'Basic',
      subfield: 'catuskoti-negation-logic',
      topic: 'Misgrasped Emptiness Simile',
      sourceAnchor: 'Nāgārjuna, Mūlamadhyamakakārikā 24.11',
      stem: 'In MMK 24.11, to what vivid danger does Nāgārjuna compare wrongly grasping emptiness (durgṛhītā śūnyatā)?',
      options: [
        'Staring directly into a solar eclipse without smoked quartz.',
        'Improperly seizing a venomous snake or mishandling a magical spell, which destroys the dull-witted.',
        'Drinking seawater while stranded on a raft in mid-ocean.',
        'Building a stone fortress on shifting desert sand.',
      ],
      correctIndex: 1,
      correctExplanation:
        'MMK 24.11 warns: "Wrongly grasped, emptiness destroys a person of small intelligence, just like a badly seized snake or a wrongly practiced spell (vidyā)."',
      teachingTakeaway:
        'Emptiness is potent medicine that turns lethal when confused with nihilism or moral recklessness.',
      distractorAnalysis: {
        0: {
          trapName: 'Plausible Invented Metaphor',
          whyTempting: 'Eclipse analogies sound fitting for overwhelming ultimate truth.',
          refutation: 'MMK 24.11 specifically uses the snake (sarpa) and spell (vidyā) simile, echoing MN 22.',
        },
        2: {
          trapName: 'Mirage/Thirst Conflation',
          whyTempting: 'Water/mirage imagery is common in Mahāyāna texts.',
          refutation: 'Not the simile in MMK 24.11.',
        },
        3: {
          trapName: 'Sandcastle Metaphor',
          whyTempting: 'Illustrates impermanence effectively.',
          refutation: 'Not Nāgārjuna’s canonical simile in MMK 24.11.',
        },
      },
    },
    {
      id: 'madh-q006',
      number: 6,
      tier: 'Basic',
      subfield: 'two-truths-ethics',
      topic: 'Ratnāvalī Dual Soteriology',
      sourceAnchor: 'Nāgārjuna, Ratnāvalī 1.3–5',
      stem: 'In the opening of the Ratnāvalī (Precious Garland), how does Nāgārjuna pair ethical virtue rooted in faith (śraddhā) with wisdom realizing emptiness (prajñā)?',
      options: [
        'Wisdom is exclusively for forest renunciants, while kings must reject emptiness to govern.',
        'Faith alone brings nirvāṇa immediately, rendering wisdom unnecessary for kings.',
        'Faith secures high rebirth (abhyudaya), while wisdom realizing emptiness secures the ultimate good of liberation (niḥśreyasa).',
        'Both abhyudaya and niḥśreyasa require worshipping an eternal creator deity.',
      ],
      correctIndex: 2,
      correctExplanation:
        'Ratnāvalī 1.3–5 teaches that ethical practice grounded in faith produces worldly flourishing and high rebirth (abhyudaya), whereas wisdom realizing emptiness delivers supreme liberation (niḥśreyasa)—with wisdom as chief and faith as prerequisite.',
      teachingTakeaway:
        'Ratnāvalī integrates conventional ethical flourishing with ultimate liberation rather than pitting them against each other.',
      distractorAnalysis: {
0: {
          trapName: 'Anti-Political Quietism',
          whyTempting: 'Assumes royal duties conflict with emptiness.',
          refutation: 'Nāgārjuna writes the entire treatise to instruct a sitting monarch in emptiness and compassionate governance.',
        },
        1: {
          trapName: 'Fideist Reduction',
          whyTempting: 'Mistakes Ratnāvalī’s praise of śraddhā for salvation by faith alone.',
          refutation: 'Ratnāvalī 1.5 explicitly ranks prajñā as primary for niḥśreyasa.',
        },
        3: {
          trapName: 'Theistic Interpolation',
          whyTempting: 'Conflates śraddhā with Brahmanical bhakti to Īśvara.',
          refutation: 'Nāgārjuna rejects creator-theism and anchors śraddhā in karma and Dharma.',
        },
      },
    },
    {
      id: 'madh-q007',
      number: 7,
      tier: 'Basic',
      subfield: 'two-truths-ethics',
      topic: 'Ratnāvalī Restorative Justice',
      sourceAnchor: 'Nāgārjuna, Ratnāvalī Ch. 4 (vv. 30–40)',
      stem: 'Which concrete criminal-justice reform does Nāgārjuna urge upon the king in Ratnāvalī Chapter 4 as an expression of bodhisattva compassion?',
      options: [
        'Mandating severe corporal mutilation to deter future bad karma.',
        'Restricting legal protections strictly to ordained monks.',
        'Allowing criminals to go completely unmonitored because karma is empty.',
        'Refraining from execution and harsh maiming, caring compassionately for prisoners, and releasing or rehabilitating them.',
      ],
      correctIndex: 3,
      correctExplanation:
        'In Ratnāvalī 4.30–40, Nāgārjuna advises the king to abolish capital punishment and maiming, provide food, medical care, and barbers to prisoners, and act with parental compassion aiming at rehabilitation.',
      teachingTakeaway:
        'Emptiness in Nāgārjuna’s political philosophy directly underwrites restorative, non-retributive justice and public welfare.',
      distractorAnalysis: {
        0: {
          trapName: 'Arthaśāstra Deterrence Mix-Up',
          whyTempting: 'Classical Indian royal treatises like Kauṭilya’s Arthaśāstra endorse harsh daṇḍa.',
          refutation: 'Ratnāvalī explicitly breaks with Arthaśāstra harshness in favor of restorative compassion.',
        },
1: {
          trapName: 'Clerical Privilege Trap',
          whyTempting: 'Overstates monastic exemptions.',
          refutation: 'Ratnāvalī’s welfare policies cover prisoners, travelers, the sick, and poor indiscriminately.',
        },
        2: {
          trapName: 'Antinomian Emptiness Error',
          whyTempting: 'Assumes emptiness abolishes civic order.',
          refutation: 'Nāgārjuna advocates humane detention and rehabilitation—not anarchy.',
        },
      },
    },
    {
      id: 'madh-q008',
      number: 8,
      tier: 'Basic',
      subfield: 'candrakirti-prasannapada-avatara',
      topic: 'Sevenfold Chariot Conclusion',
      sourceAnchor: 'Candrakīrti, Madhyamakāvatāra 6.150–165',
      stem: 'After demonstrating that a chariot cannot be found in any of seven analytical relations to its parts, what does Candrakīrti conclude in Madhyamakāvatāra 6?',
      options: [
        'Neither chariot nor self exists intrinsically, yet both exist conventionally as dependent imputations (upādāya prajñapti).',
        'A chariot possesses a hidden eighth essence called "chariot-shape" beyond the seven tests.',
        'Chariots do not exist even conventionally and passengers hallucinate riding them.',
        'Only the individual wooden spokes exist intrinsically while the chariot is nominal.',
      ],
      correctIndex: 0,
      correctExplanation:
        'In MA 6.158–165, Candrakīrti shows that failing all seven analytical searches proves the lack of svabhāva, yet the chariot and self function effortlessly in worldly convention as dependent designations.',
      teachingTakeaway:
        'Unfindability under ultimate search does not erase conventional reality; it reveals its mode of existence as upādāya prajñapti.',
      distractorAnalysis: {
        1: {
          trapName: 'Shape-Realism Slip',
          whyTempting: 'Shape feels intuitively like what makes parts into a chariot.',
          refutation: 'Shape/configuration is already item #7 in the sevenfold analysis and is explicitly refuted.',
        },
2: {
          trapName: 'Nihilist Misreading of Search',
          whyTempting: 'If you search 7 ways and find nothing, it is tempting to say nothing is there at all.',
          refutation: 'Candrakīrti immediately affirms conventional chariots carry people without contradiction.',
        },
        3: {
          trapName: 'Sautrāntika/Abhidharma Half-Measure',
          whyTempting: 'Abhidharma reduces wholes to real irreducible parts.',
          refutation: 'Candrakīrti applies the exact same sevenfold analysis recursively to wheels, spokes, and atoms.',
        },
      },
    },
    {
      id: 'madh-q009',
      number: 9,
      tier: 'Basic',
      subfield: 'santideva-ethical-madhyamaka',
      topic: 'Bodhicaryāvatāra Ch. 8 Core Practice',
      sourceAnchor: 'Śāntideva, Bodhicaryāvatāra 8.90–140',
      stem: 'What are the twin meditative principles at the heart of Bodhicaryāvatāra Chapter 8 that translate anātman into universal bodhisattva compassion?',
      options: [
        'Self-mortification (tapas) and total withdrawal from human society.',
        'Veneration of an eternal creator deity and preservation of caste hierarchy.',
        'Equality of self and other (parātma-samatā) and exchange of self and other (parātma-parivartana).',
        'Affirming reflexive self-awareness (svasaṃvedana) as the sole real self.',
      ],
      correctIndex: 2,
      correctExplanation:
        'BCA 8.90–173 systematically develops parātma-samatā (all beings equally desire happiness and shun suffering; pain has no intrinsic owner) and parātma-parivartana (shifting protective concern from ego to others).',
      teachingTakeaway:
        'Śāntideva turns Madhyamaka selflessness into concrete emotional and ethical practice via equality and exchange of self and other.',
      distractorAnalysis: {
        0: {
          trapName: 'Jain/Ascetic Confabulation',
          whyTempting: 'Ch. 8 does praise forest solitude earlier in the chapter for calm meditation.',
          refutation: 'Solitude in BCA 8 is strictly preparatory to cultivating universal compassion and altruism, not anti-social self-mortification.',
        },
1: {
          trapName: 'Brahmanical Interpolation',
          whyTempting: 'Contrasts sharply with Buddhist ethics.',
          refutation: 'Śāntideva explicitly refutes Īśvara in Ch. 9 and rejects ego-based hierarchy.',
        },
        3: {
          trapName: 'Yogācāra Svasaṃvedana Trap',
          whyTempting: 'Self-awareness sounds relevant to introspection.',
          refutation: 'Śāntideva fiercely refutes svasaṃvedana in BCA 9.17–26.',
        },
      },
    },
    {
      id: 'madh-q010',
      number: 10,
      tier: 'Basic',
      subfield: 'catuskoti-negation-logic',
      topic: 'Structure of the Catuṣkoṭi',
      sourceAnchor: 'Nāgārjuna, MMK 22.11 & 25.17',
      stem: 'Which four exhaustive propositions constitute the classical catuṣkoṭi (tetralemma) negated of intrinsic predicates in Madhyamaka?',
      options: [
        'Past, present, future, and timelessness.',
        'Perception, inference, scriptural testimony, and analogy.',
        'Matter, sensation, perception, and consciousness.',
        'P, not-P, both P and not-P, and neither P nor not-P.',
      ],
      correctIndex: 3,
      correctExplanation:
        'The catuṣkoṭi enumerates (1) affirmation (P), (2) negation (¬P), (3) conjunction (P ∧ ¬P), and (4) joint denial (¬P ∧ ¬¬P / neither P nor ¬P)—all four of which Madhyamaka negates when applied to svabhāva claims.',
      teachingTakeaway:
        'Master the four corners cleanly before examining why Madhyamaka rejects even the fourth.',
      distractorAnalysis: {
        0: {
          trapName: 'Tri-Temporal Category Error',
          whyTempting: 'Tri-temporal analysis (plus timelessness) is another Madhyamaka tool (e.g., MMK 2).',
          refutation: 'That is traikālya-parīkṣā, not the logical catuṣkoṭi.',
        },
1: {
          trapName: 'Four Pramāṇas Confusion',
          whyTempting: 'Candrakīrti adopts these four epistemic instruments in Prasannapadā Ch. 1.',
          refutation: 'Epistemic instruments are pramāṇas, not the tetralemma.',
        },
        2: {
          trapName: 'Skandha Substitution',
          whyTempting: 'Lists four of the five aggregates.',
          refutation: 'Skandhas are psychophysical constituents, not logical lemmas.',
        },
      },
    },
    {
      id: 'madh-q011',
      number: 11,
      tier: 'Intermediate',
      subfield: 'svabhava-critique-mmk',
      topic: 'MMK Ch. 2 Motion Deconstruction',
      sourceAnchor: 'Nāgārjuna, Mūlamadhyamakakārikā 2.1–6, 2.15',
      stem: 'Why does Nāgārjuna argue in MMK 2.5–6 that assigning present motion to "the currently-being-traversed path" (gamyamāna) leads to an absurdity?',
      options: [
        'Because gamyamāna already depends on motion for its definition, forcing either a motion without a path or two distinct motions and two movers.',
        'Because physical space is made of indivisible static atoms that block movement.',
        'Because only mental states move while physical bodies remain Parmenidean illusions.',
        'Because motion exists only in the past (gata) after an action finishes.',
      ],
      correctIndex: 0,
      correctExplanation:
        'In MMK 2.5–6, Nāgārjuna shows that calling a locus "gamyamāna" presupposes motion; attributing a second act of "moving" to it generates two motions (one making the path gamyamāna, one constituting the act) and hence two movers.',
      teachingTakeaway:
        'Nāgārjuna exposes how reifying grammar ("mover" + "motion" + "being-moved") fabricates redundant intrinsic entities.',
      distractorAnalysis: {
1: {
          trapName: 'Vaiśeṣika Atomism Projection',
          whyTempting: 'Atomist puzzles often underlie Zeno-like arguments.',
          refutation: 'MMK 2 does not invoke physical atoms; it analyzes temporal/grammatical relations of motion.',
        },
        2: {
          trapName: 'Mind-Only / Eleatic Hybrid',
          whyTempting: 'Parmenides denied motion in favor of static Being.',
          refutation: 'MMK 2.15–17 equally refutes static rest (sthiti) and makes no exception for mental motion.',
        },
        3: {
          trapName: 'Gata Misreading',
          whyTempting: 'MMK 2.1 explicitly starts with gata (already traversed).',
          refutation: 'MMK 2.1 denies motion in gata precisely because motion there has already ceased.',
        },
      },
    },
    {
      id: 'madh-q012',
      number: 12,
      tier: 'Intermediate',
      subfield: 'svabhava-critique-mmk',
      topic: 'MMK 18.1 Self-Aggregate Dilemma',
      sourceAnchor: 'Nāgārjuna, Mūlamadhyamakakārikā 18.1',
      stem: 'In MMK 18.1, what dilemma does Nāgārjuna pose against an intrinsically real Ātman in relation to the five aggregates (skandhas)?',
      options: [
        'If identical to the aggregates, it achieves instant nirvāṇa; if different, it becomes karmically responsible.',
        'If identical to the aggregates, it is subject to arising and passing away; if different from them, it lacks the defining characteristics of the aggregates.',
        'If identical to consciousness, it is eternal; if identical to form, it is empty.',
        'It must be located strictly inside the heart-cakra or outside the body.',
      ],
      correctIndex: 1,
      correctExplanation:
        'MMK 18.1 concisely states: if the self were the aggregates, it would have arising and perishing (udaya-vyaya); if it were different from the aggregates, it would not possess aggregate traits (and could never be known or related to experience).',
      teachingTakeaway:
        'Identity destroys the permanence of Ātman; radical difference destroys its experiential relevance.',
      distractorAnalysis: {
0: {
          trapName: 'Soteriological Inversion',
          whyTempting: 'Uses correct Buddhist vocabulary in an inverted causal claim.',
          refutation: 'Identity yields impermanence (not nirvāṇa); difference severs agency and suffering.',
        },
        2: {
          trapName: 'Mind/Matter Split',
          whyTempting: 'Cartesian dualists often exempt consciousness from impermanence.',
          refutation: 'In MMK, consciousness is one of the five impermanent skandhas subject to arising and ceasing.',
        },
        3: {
          trapName: 'Upaniṣadic/Tantric Interpolation',
          whyTempting: 'Early Upaniṣads sometimes locate the self in the space of the heart.',
          refutation: 'MMK 18.1 operates purely via logical identity vs. difference, not anatomical location.',
        },
      },
    },
    {
      id: 'madh-q013',
      number: 13,
      tier: 'Intermediate',
      subfield: 'vigrahavyavartani-epistemology',
      topic: 'Illusion-Cures-Illusion Defense (VV 22–28)',
      sourceAnchor: 'Nāgārjuna, Vigrahavyāvartanī 22–28',
      stem: 'How does Nāgārjuna answer the opponent in Vigrahavyāvartanī who claims that if Nāgārjuna’s own words lack svabhāva, they cannot refute essentialism?',
      options: [
        'He concedes his own thesis is the one unempty exception in reality.',
        'He invokes Vedic scriptural infallibility to guarantee his negation.',
        'He withdraws from all philosophical debate and refuses to write further verses.',
        'He agrees his words are empty, yet argues empty speech still functions causally like a magically created phantom (nirmāṇa) restraining another phantom.',
      ],
      correctIndex: 3,
      correctExplanation:
        'In VV 22–28, Nāgārjuna willingly accepts that his speech is empty of svabhāva (arising from throat, palate, and conditions), yet demonstrates via the nirmāṇa simile that conventional causal efficacy does not require intrinsic essence.',
      teachingTakeaway:
        'Nāgārjuna defeats the self-refutation trap by rejecting the realist’s hidden premise that efficacy requires svabhāva.',
      distractorAnalysis: {
        0: {
          trapName: 'Metalanguage Exemption Trap',
          whyTempting: 'Modern logicians often dodge paradox by stepping up a metalanguage level.',
          refutation: 'VV 22 explicitly denies any exception: Nāgārjuna’s words are empty too.',
        },
1: {
          trapName: 'Orthodox Brahmanical Shift',
          whyTempting: 'Nyāya appeals to śabda-pramāṇa.',
          refutation: 'Nāgārjuna rejects Vedic infallibility completely.',
        },
        2: {
          trapName: 'Quietist Surrender Misreading',
          whyTempting: 'Misreads VV 29 ("I have no thesis") as abandoning argument.',
          refutation: 'Nāgārjuna answers vigorously across VV 21–70.',
        },
      },
    },
    {
      id: 'madh-q014',
      number: 14,
      tier: 'Intermediate',
      subfield: 'two-truths-ethics',
      topic: 'Upādāya Prajñapti Status of Persons & Objects',
      sourceAnchor: 'MMK 24.18; Madhyamakāvatāra 6.158–159',
      stem: 'What does the technical Madhyamaka phrase upādāya prajñapti ("dependent designation") specify about ordinary objects such as chariots, pots, and persons?',
      options: [
        'They exist conventionally as functional designations imputed in dependence upon parts, causes, and linguistic practices—neither substantially real nor non-existent.',
        'They are pure subjective hallucinations projected by an isolated storehouse mind.',
        'They are eternal Platonic archetypes imitated by sensory matter.',
        'They are strictly meaningless linguistic sounds with zero empirical reference.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Upādāya prajñapti names the Middle Way mode of existence: entities neither possess intrinsic substantiality (dravyasat / svabhāva) nor collapse into sheer nothingness (abhāva), but exist conventionally in dependence upon bases of imputation.',
      teachingTakeaway:
        'Upādāya prajñapti is Nāgārjuna’s constructive alternative to both substance realism and nihilism.',
      distractorAnalysis: {
1: {
          trapName: 'Subjective Idealism Reduction',
          whyTempting: 'Saying things are "imputed" can sound like arbitrary daydreaming.',
          refutation: 'Dependent designation is constrained by empirical conditions (tathyasaṃvṛti), not private whim.',
        },
        2: {
          trapName: 'Platonic Realism Trap',
          whyTempting: 'Contrasts forms against sensory flux.',
          refutation: 'Madhyamaka rejects eternal archetypes completely.',
        },
        3: {
          trapName: 'Extreme Nominalist Nihilism',
          whyTempting: 'Overstates "mere name" to deny conventional reference.',
          refutation: 'Chariots carry passengers conventionally; designations track relational regularities.',
        },
      },
    },
    {
      id: 'madh-q015',
      number: 15,
      tier: 'Intermediate',
      subfield: 'catuskoti-negation-logic',
      topic: 'Emptiness of Emptiness (MMK 13.8)',
      sourceAnchor: 'Nāgārjuna, Mūlamadhyamakakārikā 13.7–8',
      stem: 'Whom does Nāgārjuna call "incurable" (asādhya) in MMK 13.8?',
      options: [
        'Householders who engage in political governance and commerce.',
        'Those who turn emptiness (śūnyatā) itself into a reified metaphysical view (dṛṣṭi).',
        'Logicians who employ reductio ad absurdum against Sāṃkhya.',
        'Monks who rely on conventional medicine when ill.',
      ],
      correctIndex: 1,
      correctExplanation:
        'MMK 13.8 states that the Victorious Ones taught emptiness as the antidote/exit for all metaphysical views (dṛṣṭi), whereas those who cling to emptiness itself as a view are declared incurable—like medicine that stays in the stomach and turns toxic.',
      teachingTakeaway:
        'Emptiness is a purgative method, never a new metaphysical trophy.',
      distractorAnalysis: {
        0: {
          trapName: 'Monastic Elitism Error',
          whyTempting: 'Assumes householder life is incompatible with Madhyamaka.',
          refutation: 'Ratnāvalī actively guides a lay king toward awakening.',
        },
        2: {
          trapName: 'Anti-Logic Bias',
          whyTempting: 'Conflates conceptual views with prasaṅga reasoning.',
          refutation: 'Prasaṅga is the very tool Nāgārjuna uses to dissolve dṛṣṭis.',
        },
        3: {
          trapName: 'Anti-Conventionalism Error',
          whyTempting: 'Takes "incurable" literally as rejecting physical medicine.',
          refutation: 'The medical metaphor comes from the Kāśyapaparivarta cited by Candrakīrti.',
        },
      },
    },
    {
      id: 'madh-q016',
      number: 16,
      tier: 'Intermediate',
      subfield: 'catuskoti-negation-logic',
      topic: 'Prapañcopaśama as Soteriological Goal',
      sourceAnchor: 'MMK Dedication, 18.5, 25.24',
      stem: 'Why do both the opening Dedication (Maṅgalaśloka) and the closing verses of MMK Ch. 25 characterize reality and liberation as prapañcopaśama?',
      options: [
        'Because liberation requires physically destroying one’s vocal cords to enforce total silence.',
        'Because language is incapable of conveying even conventional moral instructions.',
        'Because suffering is fueled by conceptual proliferation and reifying fabrication (prapañca), whose pacification brings peace beyond grasping.',
        'Because ultimate truth is a luminous cosmic sound vibrating beneath ordinary speech.',
      ],
      correctIndex: 2,
      correctExplanation:
        'MMK 18.5 traces karma and kleśas to conceptualizing reification (vikalpa/prapañca), which ceases in emptiness. Hence MMK opens and closes celebrating prapañcopaśama—the blissful quieting of reifying proliferation.',
      teachingTakeaway:
        'Madhyamaka dialectic is soteriological therapy aimed at ending kleśa-generating conceptual clinging.',
      distractorAnalysis: {
        0: {
          trapName: 'Literal Aphasia Misreading',
          whyTempting: 'Equates "quieting prapañca" with never speaking.',
          refutation: 'Buddhas continue teaching conventionally without internal reification.',
        },
1: {
          trapName: 'Anti-Vyavahāra Nihilism',
          whyTempting: 'Assumes critiquing prapañca invalidates conventional speech.',
          refutation: 'MMK 24.10 insists conventional language is indispensable for teaching Dharma.',
        },
        3: {
          trapName: 'Śabda-Brahman Interpolation',
          whyTempting: 'Echoes Bhartṛhari’s Hindu linguistic absolutism.',
          refutation: 'Madhyamaka rejects any eternal cosmic Word-Brahman.',
        },
      },
    },
    {
      id: 'madh-q017',
      number: 17,
      tier: 'Intermediate',
      subfield: 'aryadeva-prasangika-svatantrika',
      topic: 'Āryadeva’s Catuḥśataka Scope',
      sourceAnchor: 'Āryadeva, Catuḥśataka Chs. 8–16',
      stem: 'How does Āryadeva’s Catuḥśataka complement Nāgārjuna’s Mūlamadhyamakakārikā within early Indian Madhyamaka?',
      options: [
        'By extending Madhyamaka dialectics into sustained, point-by-point refutations of Brahmanical Ātman, Sāṃkhya guṇas, Vaiśeṣika atoms, and sensory-organ realism alongside graduated ethical training.',
        'By rejecting Nāgārjuna’s critique of svabhāva and restoring Sarvāstivāda dharma-lists.',
        'By introducing Dignāga’s three-mark syllogism two centuries before Dignāga.',
        'By advocating that kings abandon public welfare to avoid generating karma.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Āryadeva (Nāgārjuna’s principal direct disciple) devotes Catuḥśataka Chs. 1–8 to ethical/meditative preparation and Chs. 9–16 to dismantling non-Buddhist eternalism, Sāṃkhya, Vaiśeṣika partless atoms, and time.',
      teachingTakeaway:
        'Āryadeva took Madhyamaka directly into systematic polemics with every major non-Buddhist darśana.',
      distractorAnalysis: {
1: {
          trapName: 'Doctrinal Reversal Error',
          whyTempting: 'Tests whether the reader knows Āryadeva’s allegiance.',
          refutation: 'Āryadeva is Nāgārjuna’s foremost orthodox Madhyamaka heir.',
        },
        2: {
          trapName: 'Chronological Anachronism',
          whyTempting: 'Bhāviveka, not Āryadeva, introduced Dignāgan syllogisms into Madhyamaka.',
          refutation: 'Āryadeva (3rd c. CE) predates Dignāga (c. 480–540 CE).',
        },
        3: {
          trapName: 'Quietist Ethics Trap',
          whyTempting: 'Mistakes Ch. 1–8 renunciation verses for anti-compassion quietism.',
          refutation: 'Catuḥśataka 8.16 outlines a graduated ethical-to-gnostic path ("abandon demerit, then self-view, then all views").',
        },
      },
    },
    {
      id: 'madh-q018',
      number: 18,
      tier: 'Intermediate',
      subfield: 'candrakirti-prasannapada-avatara',
      topic: 'Candrakīrti’s Lokaprasiddha Principle',
      sourceAnchor: 'Candrakīrti, Prasannapadā Ch. 1; Madhyamakāvatāra 6.31–35',
      stem: 'What does Candrakīrti mean by characterizing conventional reality as lokaprasiddha and "delightful only when unanalyzed" (avicāraramaṇīya)?',
      options: [
        'Any superstition accepted by a majority of villagers must be accepted as ultimate truth.',
        'Everyday objects function reliably in ordinary worldly usage, yet dissolve when subjected to metaphysical analysis seeking intrinsic svabhāva.',
        'Philosophers should never analyze anything logically, even to refute Ātman.',
        'Only Sanskrit grammatical rules exist conventionally; physical pots do not.',
      ],
      correctIndex: 1,
      correctExplanation:
        'For Candrakīrti, conventional entities (pots, chariots, promises) operate smoothly within ordinary worldly consensus (lokaprasiddha) precisely because people do not demand an intrinsic essence-substratum; under ultimate search, those essences vanish.',
      teachingTakeaway:
        'Lokaprasiddha protects everyday practical reality from metaphysical over-engineering without endorsing Tīrthika dogmas.',
      distractorAnalysis: {
0: {
          trapName: 'Populist Relativism Trap',
          whyTempting: '"Accepted by the world" sounds like majority-rule truth.',
          refutation: 'In MA 6.25–35, Candrakīrti explicitly excludes philosophical posits like Ātman or Īśvara from valid worldly convention.',
        },
        2: {
          trapName: 'Anti-Analytical Misreading',
          whyTempting: '"Unanalyzed" sounds anti-intellectual.',
          refutation: 'Madhyamakāvatāra 6 conducts hundreds of verses of razor-sharp analysis to liberate us from svabhāva-clinging.',
        },
        3: {
          trapName: 'Linguistic Idealism Error',
          whyTempting: 'Overstates conventionality as purely verbal.',
          refutation: 'Pots hold water conventionally (tathyasaṃvṛti) in Candrakīrti’s realism of convention.',
        },
      },
    },
    {
      id: 'madh-q019',
      number: 19,
      tier: 'Intermediate',
      subfield: 'candrakirti-prasannapada-avatara',
      topic: 'Madhyamakāvatāra’s Ten-Bhūmi Architecture',
      sourceAnchor: 'Candrakīrti, Madhyamakāvatāra Ch. 1 & Ch. 6',
      stem: 'Within the structural plan of Candrakīrti’s Madhyamakāvatāra, where is the massive philosophical refutation of self-production, Yogācāra idealism, and the Chariot analysis situated—and why?',
      options: [
        'In Chapter 1, before compassion is introduced, to prove logic precedes ethics.',
        'In an appendix added only by Tibetan translators centuries later.',
        'Inside Chapter 6 (the Perfection of Wisdom, prajñāpāramitā), embedded within the ten bodhisattva stages (bhūmis) that begin with homage to Great Compassion.',
        'In Chapter 11 (Buddhahood), after conceptual language has been abandoned.',
      ],
      correctIndex: 2,
      correctExplanation:
        'Madhyamakāvatāra is organized across the ten bodhisattva bhūmis/pāramitās (mirroring the Daśabhūmika Sūtra): Ch. 1 praises Great Compassion as the seed, water, and fruit of Buddhahood, while Ch. 6 unfolds prajñā—before Chs. 7–11 complete the path.',
      teachingTakeaway:
        'Candrakīrti’s toughest philosophical chapter lives inside a graduated bodhisattva path anchored by compassion.',
      distractorAnalysis: {
        0: {
          trapName: 'Logic-First Structural Error',
          whyTempting: 'Modern readers often treat Ch. 6 as the whole book.',
          refutation: 'MA 1.1–4 famously opens with an extended homage to mahākaruṇā, not dry dialectics.',
        },
1: {
          trapName: 'Textual Authenticity Error',
          whyTempting: 'Prasannapadā survives in Sanskrit while MA survives complete in Tibetan.',
          refutation: 'MA’s ten-bhūmi architecture is authentically Candrakīrti’s own Indian design.',
        },
        3: {
          trapName: 'Ending-Placement Mistake',
          whyTempting: 'Assumes the deepest ontology comes last.',
          refutation: 'Ch. 6 corresponds to the 6th bhūmi (Abhimukhī) and prajñāpāramitā specifically.',
        },
      },
    },
    {
      id: 'madh-q020',
      number: 20,
      tier: 'Intermediate',
      subfield: 'santideva-ethical-madhyamaka',
      topic: 'Śāntideva’s Temporal Self-Parity Argument',
      sourceAnchor: 'Śāntideva, Bodhicaryāvatāra 8.95–103',
      stem: 'In Bodhicaryāvatāra 8.97–102, how does Śāntideva answer the egoist who insists "I should protect only my own pain, not a stranger’s"?',
      options: [
        'By arguing that a cosmic Ātman secretly unites all souls into one mystical body.',
        'By claiming physical pain is strictly imaginary and never truly hurts anyone.',
        'By threatening divine punishment from Īśvara for selfish individuals.',
        'By noting that your own future old-age self is a different moment-bundle you still protect, and ultimately "suffering has no owner"—just as a hand removes a thorn from a foot.',
      ],
      correctIndex: 3,
      correctExplanation:
        'Śāntideva argues (BCA 8.97–103) that if you protect your future self despite aggregate discontinuity across time, aggregate distinction between persons cannot justify neglecting others’ pain; pain has no intrinsic owner (duḥkhasya svāmī nāsti) and ought to be prevented simply because it hurts.',
      teachingTakeaway:
        'Śāntideva anticipates Parfitian reductionism: weakening ego boundaries extends rather than destroys rational care.',
      distractorAnalysis: {
        0: {
          trapName: 'Advaita Vedānta Merge Trap',
          whyTempting: 'The hand-and-foot analogy superficially resembles cosmic-unity metaphors.',
          refutation: 'Śāntideva’s argument uses *non-existence* of an owner (anātman), not a universal Brahman-Self.',
        },
1: {
          trapName: 'Pain-Denial Trap',
          whyTempting: 'Misreads emptiness as denying felt suffering.',
          refutation: 'BCA 8.102 treats suffering as emphatically real conventionally and urgently demanding relief.',
        },
        2: {
          trapName: 'Theistic Deterrence Error',
          whyTempting: 'Familiar from moral theology.',
          refutation: 'Śāntideva explicitly refutes Īśvara in Ch. 9.',
        },
      },
    },
    {
      id: 'madh-q021',
      number: 21,
      tier: 'Intermediate',
      subfield: 'santideva-ethical-madhyamaka',
      topic: 'Śikṣāsamuccaya’s Role in Śāntideva’s Thought',
      sourceAnchor: 'Śāntideva, Śikṣāsamuccaya Chs. 1, 13–15',
      stem: 'How does Śāntideva’s Śikṣāsamuccaya ("Compendium of Training") illuminate his philosophical project alongside the Bodhicaryāvatāra?',
      options: [
        'It repudiates Mahāyāna sūtras as non-authentic and teaches purely secular ethics.',
        'It anchors bodhisattva generosity, ethical guarding, mindfulness, and emptiness meditation in an extensively annotated anthology of Mahāyāna sūtras around 27 root kārikās.',
        'It defends Bhāviveka’s Svātantrika syllogisms against Candrakīrti’s prasajya method.',
        'It presents a Yogācāra defense of ālayavijñāna that contradicts BCA Ch. 9.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Śikṣāsamuccaya preserves 27 root kārikās and extensive Sanskrit sūtra citations demonstrating that rigorous bodhisattva vinaya, protecting/dedicating body and merit, and insight into emptiness form one unified practice.',
      teachingTakeaway:
        'Śikṣāsamuccaya proves Śāntideva was both a master sūtra scholar and an uncompromising Prāsaṅgika dialectician.',
      distractorAnalysis: {
        0: {
          trapName: 'Secular-Modernist Projection',
          whyTempting: 'Modern readers sometimes extract BCA’s ethics from its canonical roots.',
          refutation: 'Śikṣāsamuccaya is literally built out of canonical Mahāyāna sūtra quotations.',
        },
        2: {
          trapName: 'School-Alignment Confusion',
          whyTempting: 'Tests knowledge of Śāntideva’s Madhyamaka stance.',
          refutation: 'Śāntideva aligns squarely with Candrakīrti’s Prāsaṅgika critique, not Bhāviveka.',
        },
        3: {
          trapName: 'Doctrinal Contradiction Error',
          whyTempting: 'Ch. 14–15 cite sūtras discussing mind and emptiness.',
          refutation: 'Śikṣāsamuccaya consistently subordinates mind to emptiness rather than affirming Yogācāra paratantra realism.',
        },
      },
    },
    {
      id: 'madh-q022',
      number: 22,
      tier: 'Advanced',
      subfield: 'svabhava-critique-mmk',
      topic: 'Critique of Four Conditions in MMK 1.2–14',
      sourceAnchor: 'Nāgārjuna, Mūlamadhyamakakārikā 1.2–14',
      stem: 'After MMK 1.1 negates fourfold production generally, what specific target do verses 1.2–14 dismantle by arguing that "intrinsic nature (svabhāva) does not exist in conditions (pratyayas)"?',
      options: [
        'The Sautrāntika doctrine of nirvāṇa as pure absence.',
        'The Upaniṣadic doctrine of five elemental sheaths (kośas).',
        'The Abhidharma taxonomy of four causal conditions (hetu, ālambana, samanantara, adhipati) construed as houses of intrinsic causal power (kriyā).',
        'The Mahāsāṃghika thesis of supramundane Buddha-body.',
      ],
      correctIndex: 2,
      correctExplanation:
        'MMK 1.2 explicitly enumerates the four classical Abhidharma conditions—hetu, ālambana, samanantara, and adhipati—and 1.3–14 demonstrate that neither existent nor non-existent effects can reside in them via intrinsic causal activity (kriyā).',
      teachingTakeaway:
        'MMK Ch. 1 moves straight from general Brahmanical/Buddhist causal schemas (1.1) to Abhidharma’s four pratyayas (1.2–14).',
      distractorAnalysis: {
        0: {
          trapName: 'Wrong Abhidharma Target',
          whyTempting: 'Sautrāntika is another Abhidharma opponent.',
          refutation: 'MMK 1.2 targets the four-condition (catvāraḥ pratyayāḥ) causal schema shared by Sarvāstivāda/Abhidharma.',
        },
1: {
          trapName: 'Vedāntic Interpolation',
          whyTempting: 'Taittirīya Upaniṣad teaches five kośas.',
          refutation: 'Absent from MMK Ch. 1.',
        },
        3: {
          trapName: 'Lokottaravāda Conflation',
          whyTempting: 'Mahāsāṃghika Christology-like Buddha doctrines appear in Suite 5.',
          refutation: 'MMK 1.2–14 is strictly causal ontology.',
        },
      },
    },
    {
      id: 'madh-q023',
      number: 23,
      tier: 'Advanced',
      subfield: 'svabhava-critique-mmk',
      topic: 'Dissolution of Parabhāva in MMK 15.3',
      sourceAnchor: 'Nāgārjuna, Mūlamadhyamakakārikā 1.3 & 15.3',
      stem: 'Why does Nāgārjuna reject parabhāva ("other-essence" / extrinsic existence) alongside svabhāva in MMK 15.3?',
      options: [
        'Because parabhāva is a Sanskrit grammatical error coined by Bhāviveka.',
        'Because parabhāva belongs exclusively to unconditioned space (ākāśa) while svabhāva belongs to fire.',
        'Because accepting parabhāva would force Nāgārjuna to adopt Candrakīrti’s lokaprasiddha.',
        'Because parabhāva is defined as the svabhāva of an independent other; without svabhāva anywhere, there is no intrinsic "other" either.',
      ],
      correctIndex: 3,
      correctExplanation:
        'MMK 15.3 asks pointedly: "Without svabhāva, how could there be parabhāva? For the svabhāva of another entity is what is called parabhāva." Dependent origination is mutual co-constitution, not leaning on someone else’s intrinsic essence.',
      teachingTakeaway:
        'Never say Madhyamaka swaps svabhāva for parabhāva—both collapse together when svabhāva falls.',
      distractorAnalysis: {
0: {
          trapName: 'Fake Terminology Distractor',
          whyTempting: 'Tests whether the reader recognizes MMK 1.3 / 15.3.',
          refutation: 'Parabhāva is Nāgārjuna’s own central term in MMK 1.3 and 15.3.',
        },
        1: {
          trapName: 'Elemental Allocation Trap',
          whyTempting: 'Fire and space are frequent MMK examples.',
          refutation: 'MMK 15.3 is a purely logical dependency between the definitions of svabhāva and parabhāva.',
        },
        2: {
          trapName: 'Chronological Inversion',
          whyTempting: 'Candrakīrti comments on MMK centuries later.',
          refutation: 'Nāgārjuna wrote MMK 15.3 centuries before Candrakīrti.',
        },
      },
    },
    {
      id: 'madh-q024',
      number: 24,
      tier: 'Advanced',
      subfield: 'vigrahavyavartani-epistemology',
      topic: 'VV 33–39 Lamp Self-Illumination Refutation',
      sourceAnchor: 'Nāgārjuna, Vigrahavyāvartanī 33–39',
      stem: 'When the Nyāya opponent argues in Vigrahavyāvartanī 33 that epistemic instruments (pramāṇas) establish themselves like a lamp illuminating both itself and a pot, what is Nāgārjuna’s core refutation?',
      options: [
        'Illumination consists in dispelling darkness, yet no darkness resides inside a lit lamp to be dispelled—and if a lamp illuminated without contacting darkness, it would destroy darkness everywhere at a distance.',
        'A lamp is actually made of permanent fire-atoms that never interact with clay pots.',
        'A lamp illuminates itself only at the moment of extinction, not while burning.',
        'Only mental consciousness—not physical lamps—possesses the power of self-illumination.',
      ],
      correctIndex: 0,
      correctExplanation:
        'In VV 34–39, Nāgārjuna dismantles the lamp analogy: (1) there is no darkness inside a lamp for it to illuminate/dispel; (2) if light dispelled darkness without contact, a lamp here would dispel darkness across the entire world; and (3) by parity, darkness would obscure itself and become invisible.',
      teachingTakeaway:
        'VV 34–39 establishes the anti-reflexive template later deployed by Candrakīrti and Śāntideva against Yogācāra svasaṃvedana.',
      distractorAnalysis: {
1: {
          trapName: 'Vaiśeṣika Atomism Confusion',
          whyTempting: 'Lamps and pots are classic Nyāya–Vaiśeṣika examples.',
          refutation: 'Nāgārjuna refutes atomism rather than using permanent fire-atoms as a premise.',
        },
        2: {
          trapName: 'Momentariness Misapplication',
          whyTempting: 'Sounds like a tri-temporal paradox.',
          refutation: 'VV 34–39 specifically turns on the relation between illumination (prakāśana) and darkness (tamas).',
        },
        3: {
          trapName: 'Yogācāra Concession Error',
          whyTempting: 'Yogācārins later claim consciousness self-illuminates like a lamp.',
          refutation: 'Madhyamaka rejects self-illumination for consciousness too (MA 6.72, BCA 9.19–21).',
        },
      },
    },
    {
      id: 'madh-q025',
      number: 25,
      tier: 'Advanced',
      subfield: 'two-truths-ethics',
      topic: 'Candrakīrti’s Threefold Meaning of Saṃvṛti',
      sourceAnchor: 'Candrakīrti, Prasannapadā on MMK 24.8',
      stem: 'Which three complementary meanings of the term saṃvṛti does Candrakīrti articulate in Prasannapadā Ch. 24?',
      options: [
        'Creation, preservation, and cosmic dissolution.',
        'Sense-perception, logical inference, and Vedic revelation.',
        'Complete concealment (of true nature by ignorance), mutual dependence, and worldly linguistic convention.',
        'Physical matter, karmic seeds, and storehouse consciousness.',
      ],
      correctIndex: 2,
      correctExplanation:
        'Candrakīrti unpacks saṃvṛti etymologically and philosophically as (1) samantād āvaraṇam (total concealment via ignorance), (2) paraspara-sambhavana (mutual dependence), and (3) lokavyavahāra / saṅketa (worldly convention and linguistic agreement).',
      teachingTakeaway:
        'Remember all three glosses: only (1) ceases for an arhat/Buddha, while (2) and (3) remain valid conventional appearances.',
      distractorAnalysis: {
        0: {
          trapName: 'Hindu Trimūrti Cosmology',
          whyTempting: 'A famous Indian triad.',
          refutation: 'Unrelated to Candrakīrti’s etymology of saṃvṛti.',
        },
1: {
          trapName: 'Sāṃkhya/Nyāya Pramāṇa List',
          whyTempting: 'Three classic pramāṇas in Indian schools.',
          refutation: 'Not Candrakīrti’s gloss on saṃvṛti.',
        },
        3: {
          trapName: 'Yogācāra Cosmological Triad',
          whyTempting: 'Key Yogācāra categories.',
          refutation: 'Candrakīrti rejects ālayavijñāna realism in MA 6.',
        },
      },
    },
    {
      id: 'madh-q026',
      number: 26,
      tier: 'Advanced',
      subfield: 'two-truths-ethics',
      topic: 'Tathyasaṃvṛti vs. Mithyāsaṃvṛti',
      sourceAnchor: 'Candrakīrti, Madhyamakāvatāra 6.24–26',
      stem: 'How does Candrakīrti’s distinction between tathyasaṃvṛti and mithyāsaṃvṛti in Madhyamakāvatāra 6.24–26 prevent Madhyamaka from collapsing into "anything goes" relativism?',
      options: [
        'It grants tathyasaṃvṛti phenomena eternal svabhāva while denying it to mirages.',
        'It reserves tathyasaṃvṛti exclusively for non-conceptual meditation states.',
        'It identifies tathyasaṃvṛti with Yogācāra svasaṃvedana and mithyāsaṃvṛti with external matter.',
        'Within conventional reality, it separates perceptions arising via undamaged sense faculties (real water) from defective illusions (mirages, jaundice-yellowed shells), while denying svabhāva to both ultimately.',
      ],
      correctIndex: 3,
      correctExplanation:
        'MA 6.24–26 distinguishes veridical convention (undamaged organs apprehending ordinary functional things) from false convention (damaged organs or mirages). Both lack svabhāva ultimately, yet conventionally one quenches thirst and the other fails.',
      teachingTakeaway:
        'Intra-conventional epistemic standards remain fully intact inside Madhyamaka without invoking svabhāva.',
      distractorAnalysis: {
        0: {
          trapName: 'Conventional Essentialism Error',
          whyTempting: 'Tempting to ground reliability in svabhāva.',
          refutation: 'Even tathyasaṃvṛti is utterly empty of svabhāva.',
        },
1: {
          trapName: 'Mystical Inversion',
          whyTempting: 'Assumes "tathya" (true/accurate) must mean supramundane meditation.',
          refutation: 'Tathyasaṃvṛti explicitly concerns ordinary healthy sensory experience in the world.',
        },
        2: {
          trapName: 'Yogācāra Epistemic Mapping',
          whyTempting: 'Yogācāra treats mind as real and matter as error.',
          refutation: 'Candrakīrti rejects svasaṃvedana and equates the ontological status of mind and matter.',
        },
      },
    },
    {
      id: 'madh-q027',
      number: 27,
      tier: 'Advanced',
      subfield: 'catuskoti-negation-logic',
      topic: 'Prasajya vs. Paryudāsa Negation',
      sourceAnchor: 'Candrakīrti, Prasannapadā Ch. 1',
      stem: 'Why is the grammatical distinction between prasajya-pratiṣedha and paryudāsa-pratiṣedha decisive for understanding Nāgārjuna’s denial of self-production in MMK 1.1?',
      options: [
        'Prasajya negation is non-implicative pure cancellation, ensuring that denying self-production leaves zero commitment to other-production or any alternative essence.',
        'Prasajya negation is implicative, ensuring that denying self-production automatically proves other-production.',
        'Paryudāsa negation applies only to Vedic ritual injunctions and never appears in philosophy.',
        'Prasajya negation affirms the fourth corner of the catuṣkoṭi as a positive ineffable state.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Under prasajya-pratiṣedha (non-implicative negation), negating "arising from self" simply cancels that claim without implying "arising from other" (which paryudāsa would imply within an assumed domain).',
      teachingTakeaway:
        'Prasajya is the logical shield keeping each corner’s negation from pushing the Mādhyamika into the next corner.',
      distractorAnalysis: {
1: {
          trapName: 'Exact Definition Swap',
          whyTempting: 'Both terms begin with "p" and sound technical.',
          refutation: 'Paryudāsa is implicative; prasajya is non-implicative.',
        },
        2: {
          trapName: 'Over-Restriction to Mīmāṃsā',
          whyTempting: 'The distinction originates in Pāṇinian grammar and Mīmāṃsā exegesis.',
          refutation: 'Madhyamaka and Buddhist pramāṇa authors explicitly adopt both terms in philosophical logic.',
        },
        3: {
          trapName: 'Fourth-Koṭi Reification',
          whyTempting: 'Assumes pure cancellation leaves a mystical remainder.',
          refutation: 'Prasajya negates the fourth corner as cleanly as the first three.',
        },
      },
    },
    {
      id: 'madh-q028',
      number: 28,
      tier: 'Advanced',
      subfield: 'catuskoti-negation-logic',
      topic: 'Pedagogical Positive Catuṣkoṭi (MMK 18.8)',
      sourceAnchor: 'MMK 18.8; Candrakīrti, Prasannapadā Ch. 18',
      stem: 'How does Candrakīrti interpret the seemingly positive tetralemma of MMK 18.8 ("Everything is real, not real, both real and not real, and neither real nor not real—this is the Buddhas’ instruction")?',
      options: [
        'As proof that Nāgārjuna abandoned the Law of Non-Contradiction in Chapter 18.',
        'As a graduated pedagogical progression (anuśāsana) tailored sequentially to audiences at four levels of spiritual maturity, not a simultaneous metaphysical affirmation.',
        'As a scribal interpolation inserted by Bhāviveka’s disciples.',
        'As a description of the four spatial directions of Mount Meru.',
      ],
      correctIndex: 1,
      correctExplanation:
        'In Prasannapadā on MMK 18.8, Candrakīrti explains the four clauses sequentially as skillful pedagogy (upāya): teaching conventional reality to ward off nihilism, teaching emptiness to break realism, teaching Two Truths together, and finally teaching the pacification of both poles.',
      teachingTakeaway:
        'Context distinguishes graduated pedagogy (MMK 18.8) from categorical negative catuṣkoṭis (MMK 1.1, 22.11, 25.17).',
      distractorAnalysis: {
        0: {
          trapName: 'Flat Dialetheic Reading',
          whyTempting: 'Read in isolation, 18.8 looks like an endorsement of all four truth values at once.',
          refutation: 'Candrakīrti explicitly prevents a flat contradiction reading via audience-indexed sequential pedagogy.',
        },
        2: {
          trapName: 'Fake Text-Critical Escape',
          whyTempting: 'When a verse looks paradoxical, blaming interpolators is tempting.',
          refutation: 'MMK 18.8 is universally attested across Sanskrit, Tibetan, and Chinese (Zhonglun) witnesses.',
        },
        3: {
          trapName: 'Cosmological Confusion',
          whyTempting: 'Fourfold motifs often map onto directions.',
          refutation: 'MMK 18.8 concerns truth/reality predicates (tathyam / atathyam), not geography.',
        },
      },
    },
    {
      id: 'madh-q029',
      number: 29,
      tier: 'Advanced',
      subfield: 'aryadeva-prasangika-svatantrika',
      topic: 'Bhāviveka’s Critique of Buddhapālita',
      sourceAnchor: 'Bhāviveka, Prajñāpradīpa Ch. 1; Candrakīrti, Prasannapadā Ch. 1',
      stem: 'Why did Bhāviveka criticize Buddhapālita’s pure prasaṅga commentary on MMK 1.1 in the Prajñāpradīpa?',
      options: [
        'Because Buddhapālita denied emptiness and affirmed Sāṃkhya satkāryavāda.',
        'Because Bhāviveka rejected all logic and relied purely on devotional hymns.',
        'Because Buddhapālita relied too heavily on Śāntarakṣita’s Yogācāra synthesis.',
        'Because mere reductio omits a formally valid Dignāgan reason (hetu) and example (dṛṣṭānta), leaving the Madhyamaka position unestablished and vulnerable to reversal (prasaṅga-viparyaya).',
      ],
      correctIndex: 3,
      correctExplanation:
        'Bhāviveka faulted Buddhapālita for merely pointing out unwanted consequences ("arising would be pointless and endless") without stating an autonomous Dignāgan inference (hetu + dṛṣṭānta), arguing this invites mechanical reversal into "arising from other."',
      teachingTakeaway:
        'Bhāviveka sought logical rigor under Dignāgan debate rules—not ultimate essentialism.',
      distractorAnalysis: {
        0: {
          trapName: 'Target Inversion',
          whyTempting: 'Sāṃkhya satkāryavāda appears in MMK 1.1.',
          refutation: 'Buddhapālita *refuted* Sāṃkhya satkāryavāda via prasaṅga.',
        },
1: {
          trapName: 'Methodological Inversion',
          whyTempting: 'Reverses who champions formal logic.',
          refutation: 'Bhāviveka is the champion of formal Dignāgan syllogisms inside Madhyamaka.',
        },
        2: {
          trapName: 'Chronological Inversion',
          whyTempting: 'Śāntarakṣita is another Svātantrika thinker.',
          refutation: 'Śāntarakṣita lived in the 8th century, roughly 250 years after Buddhapālita and Bhāviveka.',
        },
      },
    },
    {
      id: 'madh-q030',
      number: 30,
      tier: 'Advanced',
      subfield: 'aryadeva-prasangika-svatantrika',
      topic: 'Candrakīrti’s Rebuttal of Bhāviveka',
      sourceAnchor: 'Candrakīrti, Prasannapadā Ch. 1',
      stem: 'In Prasannapadā Chapter 1, what fatal logical flaw does Candrakīrti diagnose in Bhāviveka’s autonomous Dignāgan syllogism ("Ultimately, internal sense-bases do not arise from themselves...")?',
      options: [
        'Under Dignāga’s own rules requiring an agreed common subject (ubhayasiddha dharmin), the subject is unestablished (āśrayāsiddha) because realist and Mādhyamika fundamentally disagree on its intrinsic status.',
        'Bhāviveka forgot to include a conclusion (nigamana).',
        'Internal sense-bases arise from themselves conventionally according to MMK 1.1.',
        'Dignāgan syllogisms are valid only in Yogācāra texts, never in Sanskrit.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Candrakīrti turns Dignāga’s own logic against Bhāviveka: a valid svatantra syllogism requires a subject commonly established for both debaters. If taken with svabhāva, the Mādhyamika rejects it; if taken as empty, the realist rejects it—yielding āśrayāsiddha.',
      teachingTakeaway:
        'Candrakīrti beats Bhāviveka inside Dignāga’s own rulebook without committing himself to Dignāga’s ontology.',
      distractorAnalysis: {
1: {
          trapName: 'Nyāya Five-Member Confusion',
          whyTempting: 'Nyāya has 5 members ending in nigamana, whereas Dignāga shortened inference.',
          refutation: 'Candrakīrti targets the shared-subject requirement (ubhayasiddha), not missing a 5th member.',
        },
        2: {
          trapName: 'False Conventional Claim',
          whyTempting: 'Sometimes conventional production is conceded.',
          refutation: 'Neither Nāgārjuna nor Candrakīrti accepts self-production even conventionally (MA 6.8–13).',
        },
        3: {
          trapName: 'Linguistic Absurdity',
          whyTempting: 'Obviously false.',
          refutation: 'Candrakīrti’s critique is purely epistemological/logical, not linguistic.',
        },
      },
    },
    {
      id: 'madh-q031',
      number: 31,
      tier: 'Advanced',
      subfield: 'candrakirti-prasannapada-avatara',
      topic: 'Candrakīrti’s Four Worldly Pramāṇas',
      sourceAnchor: 'Candrakīrti, Prasannapadā Ch. 1 (closing section)',
      stem: 'At the conclusion of Prasannapadā Chapter 1, why does Candrakīrti reject Dignāga’s two-pramāṇa system in favor of the classical fourfold worldly pramāṇas (perception, inference, testimony, analogy)?',
      options: [
        'Because Candrakīrti converted to Orthodox Nyāya realism and accepted Ātman.',
        'Because Dignāga’s system restricts perception to unconceptualizable intrinsic particulars (svalakṣaṇas), thereby sneaking essentialism back into epistemology.',
        'Because Dignāga denied the validity of inference altogether.',
        'Because the fourfold system guarantees infallible ultimate knowledge of svabhāva.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Candrakīrti critiques Dignāga’s split between svalakṣaṇa-grasping perception and sāmānyalakṣaṇa-grasping inference as artificial and essentialist; instead, he adopts the four worldly pramāṇas purely as ungrounded, mutually dependent conventional practices.',
      teachingTakeaway:
        'Preferring the four worldly pramāṇas over Dignāga’s two is Candrakīrti’s anti-essentialist defense of ordinary language.',
      distractorAnalysis: {
0: {
          trapName: 'Nyāya Conversion Myth',
          whyTempting: 'Four pramāṇas is historically the Nyāyasūtra list.',
          refutation: 'Candrakīrti strips the four pramāṇas of Nyāya’s foundationalist ontology (per VV 46–51).',
        },
        2: {
          trapName: 'Cārvāka Misattribution',
          whyTempting: 'Cārvāka rejected inference.',
          refutation: 'Dignāga championed anumāna as one of two pramāṇas; Candrakīrti explicitly accepts conventional inference too.',
        },
        3: {
          trapName: 'Foundationalist Reversal',
          whyTempting: 'Assumes accepting four pramāṇas means adopting foundationalism.',
          refutation: 'Candrakīrti endorses VV 46–51’s mutual-dependence anti-foundationalism.',
        },
      },
    },
    {
      id: 'madh-q032',
      number: 32,
      tier: 'Advanced',
      subfield: 'santideva-ethical-madhyamaka',
      topic: 'Śāntideva’s Two Truths in BCA 9.2',
      sourceAnchor: 'Śāntideva, Bodhicaryāvatāra 9.2',
      stem: 'How does Bodhicaryāvatāra 9.2 formulate the boundary between conventional truth (saṃvṛti) and ultimate reality (tattva / paramārtha)?',
      options: [
        'Ultimate reality is grasped solely by conceptual syllogisms, whereas conventional truth is non-conceptual.',
        'Conventional truth belongs to the physical body, while ultimate truth is the unconditioned storehouse mind.',
        'Ultimate reality is not within the scope of conceptual intellect (buddher agocaraḥ tattvam), for conceptual intellect is called conventional.',
        'There is only one truth—conventional truth—since ultimate truth does not exist.',
      ],
      correctIndex: 2,
      correctExplanation:
        'BCA 9.2 declares famously: "saṃvṛtiḥ paramārthaś ca satyadvayam idaṃ matam / buddher agocaraḥ tattvaṃ buddhiḥ saṃvṛtir ucyate"—placing dualistic conceptual intellect squarely inside saṃvṛti.',
      teachingTakeaway:
        'BCA 9.2 became one of the most fiercely debated verses in Tibetan scholasticism (Gorampa vs. Tsongkhapa) over how inference accesses emptiness.',
      distractorAnalysis: {
        0: {
          trapName: 'Exact Polarity Flip',
          whyTempting: 'Tests careful recall of BCA 9.2.',
          refutation: 'BCA 9.2 explicitly assigns buddhi to saṃvṛti and places tattva beyond buddhi’s conceptual grasp.',
        },
1: {
          trapName: 'Yogācāra Ālaya Projection',
          whyTempting: 'Splits mind and body along Yogācāra lines.',
          refutation: 'Śāntideva explicitly refutes Yogācāra mind-only and svasaṃvedana later in BCA 9.',
        },
        3: {
          trapName: 'One-Truth Reduction',
          whyTempting: 'Misreads "ultimate is beyond intellect" as "no ultimate truth."',
          refutation: 'The first half of BCA 9.2 explicitly asserts *two* truths (satyadvayam).',
        },
      },
    },
    {
      id: 'madh-q033',
      number: 33,
      tier: 'Advanced',
      subfield: 'santideva-ethical-madhyamaka',
      topic: 'Critique of Īśvara & Prakṛti in BCA 9',
      sourceAnchor: 'Śāntideva, Bodhicaryāvatāra 9.115–138',
      stem: 'What shared logical flaw does Śāntideva press against both the Nyāya–Vaiśeṣika Creator-God (Īśvara) and Sāṃkhya primordial Nature (Prakṛti) in Bodhicaryāvatāra 9?',
      options: [
        'An eternal, unchanging, self-sufficient cause cannot begin producing sequential temporal effects without either creating everything all at once or depending on auxiliary conditions.',
        'Both are too impermanent to last for a single causal instant.',
        'Neither doctrine ever appeared in classical Indian philosophy.',
        'Both doctrines already agree completely with Prāsaṅgika emptiness.',
      ],
      correctIndex: 0,
      correctExplanation:
        'In BCA 9.119–137, Śāntideva deploys the MMK 15 invariance critique: if Īśvara or Prakṛti is permanent and self-sufficient, it cannot explain why effects arise sequentially rather than all at once; if it relies on auxiliary desires or conditions, it forfeits independence.',
      teachingTakeaway:
        'A timeless, unchanging cause and sequential temporal effects are mutually incompatible.',
      distractorAnalysis: {
1: {
          trapName: 'Impermanence Inversion',
          whyTempting: 'Buddhist texts often critique things as impermanent.',
          refutation: 'Īśvara and Prakṛti are explicitly posited as *permanent* (nitya) causes, which is precisely the flaw Śāntideva exploits.',
        },
        2: {
          trapName: 'Historical Ignorance Trap',
          whyTempting: 'Obviously false.',
          refutation: 'Nyāya Īśvaravāda and Sāṃkhya Prakṛtivāda were Madhyamaka’s prime Brahmanical interlocutors.',
        },
        3: {
          trapName: 'Syncretic Collapse',
          whyTempting: 'Sometimes Prakṛti is loosely compared to empty potentiality.',
          refutation: 'Prakṛti is an eternal svabhāva-substance—the antithesis of śūnyatā.',
        },
      },
    },
    {
      id: 'madh-q034',
      number: 34,
      tier: 'Expert',
      subfield: 'svabhava-critique-mmk',
      topic: 'Non-Duality of Saṃsāra & Nirvāṇa (MMK 25.19–20)',
      sourceAnchor: 'Nāgārjuna, Mūlamadhyamakakārikā 25.19–20',
      stem: 'What precise philosophical thesis does Nāgārjuna express in MMK 25.19–20 ("Saṃsāra has not the slightest distinction from nirvāṇa; nirvāṇa has not the slightest distinction from saṃsāra")?',
      options: [
        'Afflicted beings are already morally perfected and need not practice ethics or wisdom.',
        'Neither saṃsāra nor nirvāṇa possesses intrinsic arising, ceasing, or svabhāva; their ultimate nature (dharmatā / emptiness) is non-dual, even though bondage and liberation differ conventionally.',
        'Nirvāṇa is simply physical death after which consciousness permanently evaporates.',
        'Saṃsāra is an eternal creator-mind dreaming itself into nirvāṇa.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Having refuted nirvāṇa as an intrinsic bhāva, abhāva, both, or neither (25.4–18), Nāgārjuna concludes in 25.19–20 that saṃsāra and nirvāṇa share identical ultimate limits (koṭi)—utter emptiness of intrinsic origination and cessation—without erasing conventional praxis.',
      teachingTakeaway:
        'Non-duality of saṃsāra and nirvāṇa is ontological (shared emptiness), never an excuse for ethical antinomianism.',
      distractorAnalysis: {
        0: {
          trapName: 'Antinomian Quietism Trap',
          whyTempting: 'A famous distortion in both ancient and modern dharma circles.',
          refutation: 'MMK 24 and Ratnāvalī insist on the necessity of ethical and wisdom cultivation conventionally.',
        },
        2: {
          trapName: 'Annihilationist Nirvāṇa Error',
          whyTempting: 'Materialists confuse parinirvāṇa with physical annihilation.',
          refutation: 'MMK 25.7–8 explicitly refutes nirvāṇa as abhāva (non-existence).',
        },
        3: {
          trapName: 'Advaitic Dream-Brahman Error',
          whyTempting: 'Sounds like cosmic Līlā.',
          refutation: 'Nāgārjuna rejects any eternal creator-mind.',
        },
      },
    },
    {
      id: 'madh-q035',
      number: 35,
      tier: 'Expert',
      subfield: 'vigrahavyavartani-epistemology',
      topic: 'Pramāṇa–Prameya Reciprocal Dependence (VV 46–51)',
      sourceAnchor: 'Nāgārjuna, Vigrahavyāvartanī 46–51',
      stem: 'In Vigrahavyāvartanī 46–51, why does Nāgārjuna compare the relation between epistemic instruments (pramāṇa) and objects of knowledge (prameya) to a father and son?',
      options: [
        'Because pramāṇas pass down hereditary svabhāva to their prameya offspring.',
        'Because a father always precedes his son chronologically, proving pramāṇas precede objects.',
        'Because if pramāṇas depend on prameyas and prameyas depend on pramāṇas, neither can claim prior intrinsic self-establishment (svataḥ siddhi), just as neither "father" nor "son" exists prior to their mutual relation.',
        'Because Nyāya logic allows only male Brahmins to debate.',
      ],
      correctIndex: 2,
      correctExplanation:
        'Nāgārjuna demonstrates in VV 46–51 that reciprocal dependence (parasparāpekṣā) between pramāṇa and prameya makes it impossible for either to be intrinsically established independently—collapsing foundationalist svataḥ-siddhi into conventional interdependence.',
      teachingTakeaway:
        'Mutual dependence between knower-instrument and known-object is fatal to intrinsic epistemic foundationalism.',
      distractorAnalysis: {
        0: {
          trapName: 'Biological Essentialism Misreading',
          whyTempting: 'Takes "father and son" as a transmission metaphor.',
          refutation: 'The point of VV 49–50 is logical/relational co-dependence, not hereditary transfer.',
        },
1: {
          trapName: 'Chronological Priority Flip',
          whyTempting: 'Biologically a man precedes his child.',
          refutation: 'Wait—the *title/status* "father" does not exist until there is a "son," nor "son" without "father"!',
        },
        3: {
          trapName: 'Sociological Distractor',
          whyTempting: 'Irrelevant to VV 46–51.',
          refutation: 'VV 46–51 is strictly epistemological.',
        },
      },
    },
    {
      id: 'madh-q036',
      number: 36,
      tier: 'Expert',
      subfield: 'vigrahavyavartani-epistemology',
      topic: 'Vaidalyaprakaraṇa Target',
      sourceAnchor: 'Nāgārjuna, Vaidalyaprakaraṇa',
      stem: 'What distinguishes the focus of Nāgārjuna’s Vaidalyaprakaraṇa ("Pulverization of the Categories") from the Mūlamadhyamakakārikā?',
      options: [
        'Vaidalyaprakaraṇa defends the 75 dharmas of the Sarvāstivāda Abhidharma.',
        'Vaidalyaprakaraṇa reconciles Madhyamaka with Jain syādvāda.',
        'Vaidalyaprakaraṇa is a medical treatise on Ayurvedic pulse diagnosis.',
        'Vaidalyaprakaraṇa systematically dismantles the sixteen dialectical categories (padārthas) of the Nyāyasūtra—such as pramāṇa, prameya, saṃśaya, and hetvābhāsa.',
      ],
      correctIndex: 3,
      correctExplanation:
        'Vaidalyaprakaraṇa takes on all sixteen formal Nyāya categories (Nyāyasūtra 1.1.1) one by one, showing through mutual-dependence and tri-temporal critiques that Nyāya debate machinery lacks intrinsic reality.',
      teachingTakeaway:
        'Together with Vigrahavyāvartanī, Vaidalya proves early Madhyamaka engaged Nyāya logic head-on.',
      distractorAnalysis: {
        0: {
          trapName: 'Abhidharma Confusion',
          whyTempting: 'MMK critiques Abhidharma categories.',
          refutation: 'Vaidalya specifically targets the 16 Nyāya padārthas.',
        },
1: {
          trapName: 'Jain Conflation',
          whyTempting: 'Syādvāda also has multi-valued formulations.',
          refutation: 'The 16 padārthas are strictly Nyāya, not Jaina.',
        },
        2: {
          trapName: 'Biographical Legend Confusion',
          whyTempting: 'Later hagiographies depict Nāgārjuna as an alchemist/physician.',
          refutation: 'Vaidalya ("pulverization") is a dialectical logical treatise, not medicine.',
        },
      },
    },
    {
      id: 'madh-q037',
      number: 37,
      tier: 'Expert',
      subfield: 'catuskoti-negation-logic',
      topic: 'Presupposition Failure vs. Dialetheism',
      sourceAnchor: 'Ruegg (1977), Westerhoff (2009) vs. Garfield & Priest (2003)',
      stem: 'In contemporary analytic Buddhist philosophy, what is the core disagreement between the "presupposition-failure" reading (Ruegg, Siderits, Westerhoff) and the "dialetheic" reading (Garfield, Priest) of Madhyamaka?',
      options: [
        'Whether Nāgārjuna wrote in Sanskrit or Pāli.',
        'Whether Nāgārjuna preserves classical non-contradiction via external prasajya cancellation of svabhāva-presuppositions, or embraces true contradictions (dialetheias) at the limits of expressibility.',
        'Whether Madhyamaka accepts the existence of Ātman conventionally.',
        'Whether MMK Ch. 24 was written by Śāntideva rather than Nāgārjuna.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Presupposition-failure / illocutionary theorists hold that external prasajya negation rejects all four corners cleanly without violating classical logic, whereas Garfield and Priest argue Madhyamaka generates genuine limit-contradictions ("ultimate nature is having no nature") requiring paraconsistent logic.',
      teachingTakeaway:
        'This debate highlights how formal semantics shapes our reading of MMK 13.8 and 22.11.',
      distractorAnalysis: {
        0: {
          trapName: 'Trivial Philological Distractor',
          whyTempting: 'Language questions occur in Buddhist studies.',
          refutation: 'Nobody disputes MMK was composed in Sanskrit.',
        },
        2: {
          trapName: 'False Consensus Distractor',
          whyTempting: 'Both camps agree Nāgārjuna denies Ātman.',
          refutation: 'The debate concerns logical semantics, not Ātman.',
        },
        3: {
          trapName: 'Fake Authorship Dispute',
          whyTempting: 'Tests textual orientation.',
          refutation: 'MMK 24 is undeniably Nāgārjuna’s.',
        },
      },
    },
    {
      id: 'madh-q038',
      number: 38,
      tier: 'Expert',
      subfield: 'aryadeva-prasangika-svatantrika',
      topic: 'Two Wings of Svātantrika',
      sourceAnchor: 'Bhāviveka, Tarkajvālā Ch. 5; Śāntarakṣita, Madhyamakālaṃkāra',
      stem: 'Why do Tibetan doxographers divide the Svātantrika tradition itself into Sautrāntika-Svātantrika (Bhāviveka) and Yogācāra-Svātantrika (Śāntarakṣita)?',
      options: [
        'Because Bhāviveka defended ultimate svabhāva whereas Śāntarakṣita defended ultimate emptiness.',
        'Because Bhāviveka rejected Dignāgan logic while Śāntarakṣita adopted it.',
        'Because Bhāviveka accepted external objects conventionally and refuted Yogācāra mind-only/svasaṃvedana, whereas Śāntarakṣita accepted mind-only and svasaṃvedana conventionally while affirming Madhyamaka emptiness ultimately.',
        'Because Śāntarakṣita rejected the Two Truths altogether.',
      ],
      correctIndex: 2,
      correctExplanation:
        'In Tarkajvālā Ch. 5, Bhāviveka sharply critiques Yogācāra denial of external objects and accepts conventional external objects (like Sautrāntika), whereas Śāntarakṣita’s Madhyamakālaṃkāra treats conventional reality as mind-only with svasaṃvedana before negating mind’s ultimate reality.',
      teachingTakeaway:
        'Never treat "Svātantrika" as monolithic: Bhāviveka and Śāntarakṣita hold opposite conventional ontologies on mind vs. external objects!',
      distractorAnalysis: {
0: {
          trapName: 'Ultimate-Svabhāva Caricature',
          whyTempting: 'Assumes earlier Svātantrikas were more essentialist ultimately.',
          refutation: 'Both Bhāviveka and Śāntarakṣita assert ultimate niḥsvabhāvatā unconditionally.',
        },
        1: {
          trapName: 'Dignāga Split Inversion',
          whyTempting: 'Śāntarakṣita wrote extensively on Dharmakīrti.',
          refutation: 'Bhāviveka was the very pioneer who brought Dignāgan trairūpya logic into Madhyamaka.',
        },
        3: {
          trapName: 'Two-Truths Denial Error',
          whyTempting: 'Tests basic knowledge of Śāntarakṣita.',
          refutation: 'Śāntarakṣita and Kamalaśīla explicitly structure their entire synthesis around the Two Truths.',
        },
      },
    },
    {
      id: 'madh-q039',
      number: 39,
      tier: 'Expert',
      subfield: 'candrakirti-prasannapada-avatara',
      topic: 'Candrakīrti’s Critique of Yogācāra Paratantra',
      sourceAnchor: 'Candrakīrti, Madhyamakāvatāra 6.45–97',
      stem: 'In Madhyamakāvatāra 6.45–97, how does Candrakīrti dismantle the Yogācāra claim that dependent consciousness (paratantra-svabhāva) exists intrinsically without external objects?',
      options: [
        'By arguing external physical atoms possess greater svabhāva than momentary cognitions.',
        'By appealing to Sāṃkhya puruṣa as the true witness of consciousness.',
        'By conceding that ālayavijñāna is ultimate truth while denying karma.',
        'By showing that consciousness (grāhaka) and object (grāhya) co-depend equally—just as in a dream both subject and object are ultimately unreal and conventionally workable—and by diagnosing ālayavijñāna teachings as provisional (neyārtha).',
      ],
      correctIndex: 3,
      correctExplanation:
        'Candrakīrti restores symmetry between subject and object: if external objects lack svabhāva, the awareness perceiving them cannot retain intrinsic paratantra-svabhāva either. Both are empty ultimately and equally viable conventionally.',
      teachingTakeaway:
        'Prāsaṅgika treats external form and consciousness with strict ontological parity.',
      distractorAnalysis: {
        0: {
          trapName: 'Vaibhāṣika Atomism Trap',
          whyTempting: 'Defending external objects sounds like defending physical realism.',
          refutation: 'Candrakīrti denies svabhāva to external atoms just as thoroughly as to mind.',
        },
1: {
          trapName: 'Sāṃkhya Witness Error',
          whyTempting: 'Puruṣa is pure consciousness.',
          refutation: 'Madhyamaka rejects puruṣa utterly.',
        },
        2: {
          trapName: 'Yogācāra Capitulation Error',
          whyTempting: 'Tathāgatagarbha/Yogācāra texts exalt ālayavijñāna.',
          refutation: 'Candrakīrti explicitly classifies ālayavijñāna and cittamātra passages as neyārtha (interpretable).',
        },
      },
    },
    {
      id: 'madh-q040',
      number: 40,
      tier: 'Expert',
      subfield: 'santideva-ethical-madhyamaka',
      topic: 'Śāntideva’s Rat-Bite Poison Rebuttal (BCA 9.24)',
      sourceAnchor: 'Śāntideva, Bodhicaryāvatāra 9.23–24',
      stem: 'What precise premise in Dignāga’s memory argument for reflexive awareness (svasaṃvedana) does Śāntideva’s winter rat-bite poison analogy (BCA 9.24) refute?',
      options: [
        'The premise that remembering a past experience ("I saw blue") is impossible unless the cognition reflexively cognized itself at the time of experience.',
        'The premise that poison can remain dormant in the body during winter.',
        'The premise that blue objects exist conventionally in the external world.',
        'The premise that memory can ever be reliable in everyday life.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Dignāga argued: we later remember both blue and seeing blue, so seeing must have self-cognized at t1. Śāntideva counters (9.24): a person bitten unknowingly by a hibernating rat in winter realizes/infers the past bite when thunder awakens the poison in spring—proving retrospective awareness of an experiential episode can arise relationally via associated objects without prior svasaṃvedana.',
      teachingTakeaway:
        'BCA 9.24 breaks the necessity link between retrospective memory and simultaneous reflexive self-awareness.',
      distractorAnalysis: {
1: {
          trapName: 'Literal Zoology Distractor',
          whyTempting: 'Focuses on the empirical vehicle of the simile rather than its logical target.',
          refutation: 'The rat-bite is accepted as the shared illustrative analogy, not the target refuted.',
        },
        2: {
          trapName: 'External-Object Diversion',
          whyTempting: 'Yogācāra debates often turn on external objects.',
          refutation: 'BCA 9.23–24 specifically targets the memory proof of svasaṃvedana.',
        },
        3: {
          trapName: 'Total Memory Skepticism',
          whyTempting: 'Assumes Śāntideva denies memory works.',
          refutation: 'Śāntideva affirms conventional memory of seeing—he just explains it relationally without svasaṃvedana.',
        },
      },
    },
    {
      id: 'madh-q041',
      number: 41,
      tier: 'Basic',
      subfield: 'svabhava-critique-mmk',
      topic: 'Middle Way Between Eternalism and Nihilism',
      sourceAnchor: 'MMK 15.7 & 15.10–11; SN 12.15 (Kaccānagotta Sutta)',
      stem: 'Which canonical sutta does Nāgārjuna explicitly cite by name in MMK 15.7 to anchor his rejection of both intrinsic existence (astitva) and nihilistic non-existence (nāstitva)?',
      options: [
        'The Brahmajāla Sutta.',
        'The Mahāparinibbāna Sutta.',
        'The Kātyāyanāvavāda (Kaccānagotta Sutta, SN 12.15).',
        'The Vessantara Jātaka.',
      ],
      correctIndex: 2,
      correctExplanation:
        'MMK 15.7 explicitly cites the Kātyāyanāvavāda ("Instruction to Kātyāyana"), where the Buddha rejects the extremes of "everything exists" (astitva / eternalism) and "nothing exists" (nāstitva / annihilationism), teaching dependent origination as the Middle Way.',
      teachingTakeaway:
        'MMK 15.7 is Nāgārjuna’s most explicit self-grounding in early Nikāya–Āgama Buddhavacana.',
      distractorAnalysis: {
0: {
          trapName: '62-Views Sutta Mix-Up',
          whyTempting: 'Brahmajāla Sutta catalogs eternalist and annihilationist views.',
          refutation: 'Though thematically related, MMK 15.7 names the Kātyāyanāvavāda specifically.',
        },
        1: {
          trapName: 'Famous Sutta Substitution',
          whyTempting: 'Mahāparinibbāna Sutta is famous for the Buddha’s passing.',
          refutation: 'It is not the sutta cited in MMK 15.7.',
        },
        3: {
          trapName: 'Jātaka Diversion',
          whyTempting: 'Vessantara illustrates generosity.',
          refutation: 'Unrelated to MMK 15.7.',
        },
      },
    },
    {
      id: 'madh-q042',
      number: 42,
      tier: 'Intermediate',
      subfield: 'vigrahavyavartani-epistemology',
      topic: 'Aim of Vigrahavyāvartanī',
      sourceAnchor: 'Nāgārjuna, Vigrahavyāvartanī 1–4, 70',
      stem: 'What primary philosophical problem prompted Nāgārjuna to compose the Vigrahavyāvartanī ("Dispeller of Disputes") alongside his own autocommentary?',
      options: [
        'Resolving Vinaya disputes over monastic robes and begging bowls.',
        'Reconciling Theravāda Vibhajjavāda with Sarvāstivāda pan-temporalism.',
        'Defending the historical authenticity of the Lotus Sūtra.',
        'Answering the charge that asserting universal emptiness is pragmatically self-refuting (svavacanavirodha), and turning the critique back against Nyāya pramāṇa foundationalism.',
      ],
      correctIndex: 3,
      correctExplanation:
        'Vigrahavyāvartanī responds directly to objections—chiefly from Nyāya/realist opponents—that an empty statement cannot negate svabhāva, and proceeds in vv. 31–70 to demolish self-certifying pramāṇas.',
      teachingTakeaway:
        'Vigrahavyāvartanī is Nāgārjuna’s dedicated epistemological defense of MMK.',
      distractorAnalysis: {
        0: {
          trapName: 'Vinaya Title Confusion',
          whyTempting: '"Disputes" (vigraha) also occurs in monastic dispute-settlement.',
          refutation: 'VV is purely philosophical epistemology and semantics, not Vinaya.',
        },
1: {
          trapName: 'Abhidharma Syncretism Error',
          whyTempting: 'Mentions Abhidharma schools.',
          refutation: 'Nāgārjuna rejects pan-temporalism completely in MMK 19.',
        },
        2: {
          trapName: 'Mahāyāna Sūtra Apologetics Trap',
          whyTempting: 'Later commentators defended Mahāyāna sūtras.',
          refutation: 'VV never discusses the Lotus Sūtra.',
        },
      },
    },
    {
      id: 'madh-q043',
      number: 43,
      tier: 'Intermediate',
      subfield: 'two-truths-ethics',
      topic: 'Ratnāvalī Audience & Scope',
      sourceAnchor: 'Nāgārjuna, Ratnāvalī Chs. 1–5',
      stem: 'Who is the historical/literary addressee of Nāgārjuna’s Ratnāvalī, and why is this philosophically significant?',
      options: [
        'A reigning Sātavāhana king in South/Central India, proving Nāgārjuna applied emptiness directly to royal statecraft, welfare economics, and criminal justice.',
        'A secluded forest hermit, proving Madhyamaka forbids civic participation.',
        'A Nyāya logician, making Ratnāvalī purely a formal logic manual.',
        'A Tibetan emperor during the 8th-century Samye Debate.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Composed as an epistle of counsel to a Sātavāhana monarch, Ratnāvalī weaves profound ontological emptiness (Chs. 1–2) seamlessly with public hospitals, food relief, prison reform, and bodhisattva governance (Chs. 3–5).',
      teachingTakeaway:
        'Ratnāvalī proves early Madhyamaka was deeply engaged with political ethics and social justice.',
      distractorAnalysis: {
1: {
          trapName: 'Renunciant Stereotype',
          whyTempting: 'Assumes Buddhist philosophy addresses only monks.',
          refutation: 'Ratnāvalī explicitly counsels a king on state administration.',
        },
        2: {
          trapName: 'Text-Genre Confusion',
          whyTempting: 'Vigrahavyāvartanī and Vaidalya engage Nyāya logic.',
          refutation: 'Ratnāvalī is royal ethical-soteriological counsel.',
        },
        3: {
          trapName: '600-Year Anachronism',
          whyTempting: 'Samye Debate also involved a king and Madhyamaka.',
          refutation: 'Nāgārjuna lived ~550 years before Trisong Detsen and the Samye Debate.',
        },
      },
    },
    {
      id: 'madh-q044',
      number: 44,
      tier: 'Advanced',
      subfield: 'aryadeva-prasangika-svatantrika',
      topic: 'Bhāviveka’s Paramārthataḥ Qualifier',
      sourceAnchor: 'Bhāviveka, Madhyamakahṛdayakārikā 3.26; Prajñāpradīpa Ch. 1',
      stem: 'Why does Bhāviveka insert the adverbial qualifier "paramārthataḥ" ("ultimately") into the thesis of his Madhyamaka syllogisms?',
      options: [
        'To affirm that eternal svabhāva exists ultimately while only conventions are empty.',
        'To avoid contradicting ordinary empirical experience (saṃvṛti), clarifying that arising and causal efficacy are denied strictly under ultimate scrutiny.',
        'To signal that the syllogism applies only to non-Buddhist Hindu texts.',
        'To convert prasajya negation into paryudāsa negation intentionally.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Bhāviveka adds "paramārthataḥ" ("Ultimately, internal sense-bases do not arise from themselves") so his negation of production does not clash with conventional perception of sprouts and eyes—though Candrakīrti argues this still fails Dignāga’s shared-subject rule.',
      teachingTakeaway:
        'Paramārthataḥ is Bhāviveka’s technical safety valve protecting conventional appearances inside formal Dignāgan syllogisms.',
      distractorAnalysis: {
        0: {
          trapName: 'Svātantrika Caricature',
          whyTempting: 'Confuses what paramārthataḥ qualifies.',
          refutation: 'Bhāviveka uses paramārthataḥ to *deny* svabhāva ultimately.',
        },
        2: {
          trapName: 'Sectarian Restriction Error',
          whyTempting: 'Tarkajvālā critiques Hindu schools.',
          refutation: 'Bhāviveka uses paramārthataḥ in MMK Ch. 1 against Abhidharma Buddhists too.',
        },
        3: {
          trapName: 'Paryudāsa Intent Error',
          whyTempting: 'Prāsaṅgikas accuse Svātantrikas of risking paryudāsa.',
          refutation: 'Bhāviveka does not intend paryudāsa—Candrakīrti alleges it as an unintended consequence.',
        },
      },
    },
    {
      id: 'madh-q045',
      number: 45,
      tier: 'Advanced',
      subfield: 'candrakirti-prasannapada-avatara',
      topic: 'Distinguishing Nāgārjuna’s 5-Fold vs. Candrakīrti’s 7-Fold Search',
      sourceAnchor: 'MMK 22.1 vs. Madhyamakāvatāra 6.150–151',
      stem: 'Which two analytical possibilities did Candrakīrti add in Madhyamakāvatāra 6.150–151 to expand Nāgārjuna’s fivefold Tathāgata/self schema (MMK 22.1) into the Sevenfold Chariot Analysis?',
      options: [
        'Creator-god (Īśvara) and primordial matter (prakṛti).',
        'Direct perception (pratyakṣa) and verbal testimony (āgama).',
        'Past karma and future rebirth.',
        'Mere collection of parts (samudāya) and spatial shape/configuration (saṃsthāna).',
      ],
      correctIndex: 3,
      correctExplanation:
        'MMK 22.1 checks (1) identical, (2) different, (3) whole-in-parts, (4) parts-in-whole, and (5) possessor. Candrakīrti adds (6) mere aggregate collection (samudāya) and (7) shape/arrangement (saṃsthāna) to eliminate reductionist and gestalt loopholes.',
      teachingTakeaway:
        'Items 6 (collection) and 7 (shape) are Candrakīrti’s signature additions to the classical fivefold search.',
      distractorAnalysis: {
        0: {
          trapName: 'Non-Buddhist Causes Distractor',
          whyTempting: 'Refuted elsewhere in MA and BCA 9.',
          refutation: 'Not part of the sevenfold whole-parts chariot taxonomy.',
        },
1: {
          trapName: 'Epistemological List Mix-Up',
          whyTempting: 'Appear in Prasannapadā Ch. 1.',
          refutation: 'These are pramāṇas, not chariot relations.',
        },
        2: {
          trapName: 'Temporal Karma Distractor',
          whyTempting: 'Central to rebirth theory.',
          refutation: 'Not among the seven mereological relations.',
        },
      },
    },
    {
      id: 'madh-q046',
      number: 46,
      tier: 'Expert',
      subfield: 'candrakirti-prasannapada-avatara',
      topic: 'Candrakīrti on Svasaṃvedana (MA 6.72–78)',
      sourceAnchor: 'Candrakīrti, Madhyamakāvatāra 6.72–78',
      stem: 'In Madhyamakāvatāra 6.73–76, how does Candrakīrti answer Dignāga’s inference that retrospective memory of "seeing blue" proves prior reflexive self-awareness (svasaṃvedana)?',
      options: [
        'By arguing that a future cognition cannot be proven from an effect unless intrinsic causal production exists—and conventionally, memory of "seeing" arises relationally together with the remembered object without reflexive self-splitting.',
        'By claiming that a second contemporaneous consciousness watches the first consciousness secretly.',
        'By conceding svasaṃvedana conventionally while rejecting it ultimately.',
        'By denying that humans ever remember past perceptual experiences.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Candrakīrti rejects Dignāga’s causal necessity claim ("memory requires prior svasaṃvedana") and refuses to grant svasaṃvedana even conventionally, showing that memory of experiencing arises relationally with the remembered object (MA 6.73–76)—a move Śāntideva sharpens via the rat-bite simile.',
      teachingTakeaway:
        'Unlike Śāntarakṣita, Candrakīrti rejects svasaṃvedana both ultimately AND conventionally.',
      distractorAnalysis: {
1: {
          trapName: 'Infinite Regress Trap',
          whyTempting: 'Nyāya posits a second-order anuvyavasāya cognition.',
          refutation: 'Candrakīrti avoids both Dignāga’s svasaṃvedana and Nyāya’s infinite regress of intrinsic watchers.',
        },
        2: {
          trapName: 'Śāntarakṣita Conflation',
          whyTempting: 'Śāntarakṣita explicitly accepts conventional svasaṃvedana in Madhyamakālaṃkāra 16.',
          refutation: 'Denying *even conventional* svasaṃvedana is a hallmark of Candrakīrti’s Prāsaṅgika.',
        },
        3: {
          trapName: 'Anti-Empirical Absurdity',
          whyTempting: 'Easy false extreme.',
          refutation: 'Candrakīrti fully affirms conventional memory.',
        },
      },
    },
    {
      id: 'madh-q047',
      number: 47,
      tier: 'Expert',
      subfield: 'aryadeva-prasangika-svatantrika',
      topic: 'Origin of Prāsaṅgika & Svātantrika Labels',
      sourceAnchor: 'History of Indo-Tibetan Madhyamaka (Patsab Nyima Drak / Tsongkhapa)',
      stem: 'Which historical statement accurately reflects the terminology "Prāsaṅgika" and "Svātantrika" in Indian vs. Tibetan Buddhism?',
      options: [
        'Nāgārjuna coined both terms in MMK Ch. 24 to excommunicate Bhāviveka.',
        'Neither Buddhapālita, Bhāviveka, nor Candrakīrti used those school labels for themselves; they were coined retrospectively in late Indian / early Tibetan scholasticism (11th–12th c. CE) to classify their methodological split.',
        'Candrakīrti called himself "Svātantrika" because he defended autonomous worldly convention.',
        'Bhāviveka founded the Prāsaṅgika monastery at Nālandā.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Indian masters simply called themselves Mādhyamikas. The Sanskritized labels Prāsaṅgika (Thal ’gyur ba) and Svātantrika (Rang rgyud pa) crystallized in early Tibetan translation/scholasticism (notably around Patsab Nyima Drak and Jayānanda) to systematize the Buddhapālita–Bhāviveka–Candrakīrti debate.',
      teachingTakeaway:
        'Knowing when a school label is retrospective prevents projecting later Tibetan rigidities anachronistically onto 6th-century India.',
      distractorAnalysis: {
        0: {
          trapName: '300-Year Anachronism',
          whyTempting: 'Sounds plausible if one forgets dates.',
          refutation: 'Nāgārjuna lived centuries before Bhāviveka.',
        },
        2: {
          trapName: 'Label Reversal',
          whyTempting: 'Tests whether the reader matches thinker to camp.',
          refutation: 'Candrakīrti is the archetype of Prāsaṅgika, not Svātantrika.',
        },
        3: {
          trapName: 'Camp & Thinker Flip',
          whyTempting: 'Nālandā is a real famous monastery.',
          refutation: 'Bhāviveka represents Svātantrika, not Prāsaṅgika.',
        },
      },
    },
    {
      id: 'madh-q048',
      number: 48,
      tier: 'Expert',
      subfield: 'svabhava-critique-mmk',
      topic: 'Candrakīrti’s Reclaimed Sense of Svabhāva',
      sourceAnchor: 'Candrakīrti, Prasannapadā Ch. 15 (on MMK 15.2)',
      stem: 'In Prasannapadā Chapter 15, how does Candrakīrti nuance the term svabhāva when discussing dharmatā (the true nature of phenomena)?',
      options: [
        'He secretly rehabilitates Sarvāstivāda 75-dharma svabhāva at the end of Ch. 15.',
        'He limits svabhāva exclusively to Brahmanical Ātman.',
        'He distinguishes rejected essence-svabhāva from a purely non-affirming secondary usage: emptiness itself—the fact of lacking intrinsic nature—is figuratively called the "true nature" (svabhāva/dharmatā) of things because it is unfabricated and invariant.',
        'He declares that only Buddhas’ physical bodies possess svabhāva.',
      ],
      correctIndex: 2,
      correctExplanation:
        'In a celebrated subtlety of Prasannapadā 15.2, Candrakīrti notes that while phenomena utterly lack real svabhāva, their very *absence of svabhāva* (niḥsvabhāvatā / dharmatā)—whether Buddhas arise or not—can figuratively be called their ultimate "nature," provided it is never reified into an entity.',
      teachingTakeaway:
        'Notice the irony: the only "unfabricated nature" things have is that they have no fabricated essence!',
      distractorAnalysis: {
        0: {
          trapName: 'Abhidharma Relapse Trap',
          whyTempting: 'Seeing the word svabhāva used positively in Prasannapadā 15 surprises careless readers.',
          refutation: 'Candrakīrti immediately reiterates that dharmatā is pure niḥsvabhāvatā (absence), never a Sarvāstivāda dravya.',
        },
1: {
          trapName: 'Brahmanical Conflation',
          whyTempting: 'Ātman is eternal and unfabricated.',
          refutation: 'Candrakīrti never grants svabhāva to Ātman.',
        },
        3: {
          trapName: 'Docetic Buddha-Body Error',
          whyTempting: 'Mahāyāna texts exalt Dharmakāya.',
          refutation: 'MMK 22 (Tathāgataparīkṣā) proves the Tathāgata is equally empty of svabhāva.',
        },
      },
    },
    {
      id: 'madh-q049',
      number: 49,
      tier: 'Expert',
      subfield: 'two-truths-ethics',
      topic: 'Critique of Premature Emptiness Teaching (Ratnāvalī 2)',
      sourceAnchor: 'Nāgārjuna, Ratnāvalī 2.4–24',
      stem: 'What pedagogical warning does Nāgārjuna issue in Ratnāvalī Chapter 2 regarding teaching profound emptiness to unprepared or unvirtuous listeners?',
      options: [
        'Just as improper medicine harms a weak patient, misunderstood emptiness drives unripe listeners to reject karma and fall into nihilistic ruin.',
        'It causes them to achieve Buddhahood instantly without ethical training.',
        'It reveals royal state secrets to rival kingdoms.',
        'It forces monastics to convert to Nyāya logic.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Parallel to MMK 24.11’s snake simile, Ratnāvalī 2.4–24 warns the king that profound emptiness taught prematurely—without foundational generosity, moral restraint, and compassion (abhyudaya)—breeds nihilism and ethical ruin.',
      teachingTakeaway:
        'Pedagogical sequencing (ethics/abhyudaya before emptiness/niḥśreyasa) is an ethical imperative in Ratnāvalī.',
      distractorAnalysis: {
1: {
          trapName: 'Sudden-Enlightenment Fantasy',
          whyTempting: 'Romanticizes emptiness as an instant shortcut.',
          refutation: 'Nāgārjuna explicitly warns of the exact opposite danger—spiritual ruin.',
        },
        2: {
          trapName: 'Political Secrecy Distractor',
          whyTempting: 'Ratnāvalī is addressed to a king.',
          refutation: 'The danger in Ch. 2 is soteriological nihilism, not military espionage.',
        },
        3: {
          trapName: 'Absurd School Shift',
          whyTempting: 'Obviously wrong.',
          refutation: 'Irrelevant to Ratnāvalī 2.',
        },
      },
    },
    {
      id: 'madh-q050',
      number: 50,
      tier: 'Expert',
      subfield: 'santideva-ethical-madhyamaka',
      topic: 'Structure of BCA 9.1–34 (Graded Yogic Insight)',
      sourceAnchor: 'Śāntideva, Bodhicaryāvatāra 9.1–16, 9.32–34',
      stem: 'In Bodhicaryāvatāra 9.3–15, how does Śāntideva order the dialectical ascent among worldlings, Śrāvaka/Abhidharma realists, Yogācāra idealists, and Mādhyamikas?',
      options: [
        'All philosophical schools hold equal ultimate validity, so no refutation occurs.',
        'Ordinary people are refuted by yogis (Abhidharma/Śrāvaka), and lower yogis are progressively refuted by higher yogis (Yogācāra → Madhyamaka), culminating in realizing even the antidote of emptiness leaves zero reified entity (9.32–34).',
        'Yogācāra refutes Madhyamaka at the summit of Chapter 9.',
        'Ordinary worldly cowherds refute both Yogācāra and Madhyamaka permanently.',
      ],
      correctIndex: 1,
      correctExplanation:
        'BCA 9.3–4 outlines a graded hierarchy of insight: yogis transcend ordinary worldly perception, and superior yogis surpass inferior ones by progressively stripping away remaining svabhāva-vestiges (first external self, then Abhidharma dharmas, then Yogācāra cittamātra) until neither existence nor non-existence remains before the mind (9.34).',
      teachingTakeaway:
        'BCA 9.34 ("When neither existent nor non-existent remains before intellect...") seals prapañcopaśama as the summit of Śāntideva’s dialectic.',
      distractorAnalysis: {
        0: {
          trapName: 'Flat Syncretism Error',
          whyTempting: 'Popular spirituality often treats all views as equally true.',
          refutation: 'BCA 9 explicitly engages in sharp graded refutation across schools.',
        },
        2: {
          trapName: 'Yogācāra Summit Reversal',
          whyTempting: 'Yogācāra pūrvapakṣins appear prominently in BCA 9.11–28.',
          refutation: 'Yogācāra is the *refuted* pūrvapakṣa in BCA 9, not the victor.',
        },
        3: {
          trapName: 'Lokaprasiddha Overstretch',
          whyTempting: 'Candrakīrti respects worldly convention.',
          refutation: 'In BCA 9.3, ordinary worldly vision is transcended by yogic realization of emptiness, not elevated above it.',
        },
      },
    },
  ],
};

export default nagarjunaMadhyamakaSuite;
