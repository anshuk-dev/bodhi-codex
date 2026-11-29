import type {
  CrossConnection,
  KeyDistractor,
  RecurringPattern,
} from '../../../types/philosophy.ts';

export const addedPatterns: RecurringPattern[] = [
  {
    name: 'Adventitiousness Asymmetry (Āgantuka vs. Prakṛti)',
    subfield: 'prabhasvaracitta-and-early-tgs',
    mechanics:
      'Repeatedly separates temporary, error-dependent defilements (clouds, silt, husks, clay molds) from awareness’s constitutive clarity, establishing that liberation requires removal rather than artificial creation.',
    canonicalExamples: [
      'AN 1.49–52 (pabhassara citta)',
      'Tathāgatagarbha Sūtra (gold in filth)',
      'Dharmakīrti, Pramāṇavārttika 2.208',
    ],
    recognitionCue: 'Watch for metaphors contrasting an incorruptible core with separable surface dirt or shells.',
    teachingHook: 'Dust can bury a mirror completely without scratching a single millimeter of its silver backing.',
    linkedConceptIds: ['nikaya-pabhassara-citta', 'adventitious-stains-logic'],
  },
  {
    name: 'Cataphatic Corrective Inversion (Antidote to Nihilism)',
    subfield: 'srimaladevi-and-ekayana',
    mechanics:
      'Deploys affirmative predicates ("Self," "Permanence," "Bliss," "Non-empty") NOT to affirm worldly ego-substances, but as shock-therapy against literalist or nihilistic misreadings of emptiness.',
    canonicalExamples: [
      'Śrīmālādevīsiṃhanādasūtra (four guṇapāramitās)',
      'Aṅgulimālīya Sūtra (rebuking Mañjuśrī)',
      'Mahāparinirvāṇa Sūtra (nirvāṇic ātman as aiśvarya)',
    ],
    recognitionCue: 'Whenever a Mahāyāna text asserts ātman or nitya right after criticizing saṃsāric skandhas or dry śūnyatā.',
    teachingHook: 'Never read Mahāyāna cataphasis without checking which extreme—eternalism or nihilism—it is currently countering.',
    linkedConceptIds: ['srimala-four-gunaparamitas', 'angulimaliya-affirmative-turn'],
  },
  {
    name: 'Dual-Polarity Hermeneutics (Śūnya / Aśūnya Split)',
    subfield: 'srimaladevi-and-ekayana',
    mechanics:
      'Resolves apparent contradiction between apophatic emptiness and positive Buddha-qualities by assigning emptiness to separable obstructions and non-emptiness to inseparable Dharma-capacities.',
    canonicalExamples: [
      'Śrīmālādevīsiṃhanādasūtra (śūnya-garbha / aśūnya-garbha)',
      'Ratnagotravibhāga 1.155',
      'Dasheng Qixinlun (Kong / Bukong aspects of Thusness)',
    ],
    recognitionCue: 'Any passage pairing "empty of X" directly with "not empty of Y."',
    teachingHook: 'Ask one diagnostic question: "Empty of WHAT, and non-empty of WHAT?"',
    linkedConceptIds: ['srimala-sunya-asunya', 'rgv-sunyata-corrective'],
  },
  {
    name: 'Unconditioned Ground vs. Conditioned Manifestation (Samalā / Nirmalā)',
    subfield: 'ratnagotravibhaga-systematics',
    mechanics:
      'Maintains strict ontological continuity of ultimate reality across saṃsāra and nirvāṇa while preserving a genuine soteriological transformation in epistemic/karmic status.',
    canonicalExamples: [
      'Ratnagotravibhāga 1.24–25, 1.47 (samalā vs. nirmalā tathatā)',
      'Anūnatvāpūrṇatvanirdeśa (sattvadhātu = dharmakāya)',
    ],
    recognitionCue: 'Contrasts a single invariant reality named differently when obscured vs. unveiled.',
    teachingHook: 'Changing a room’s curtains does not remodel the sunlight outside—yet the room transforms from dark to bright.',
    linkedConceptIds: ['rgv-samala-vs-nirmala', 'rgv-anunatva-sattvadhatu'],
  },
  {
    name: 'Pedagogical Upāya Framing of Buddha-Nature',
    subfield: 'lankavatara-and-awakening-of-faith',
    mechanics:
      'Explicits the psychological motive behind Tathāgatagarbha language: taught after Prajñāpāramitā to attract beings terrified by non-self and cure faintheartedness or contempt.',
    canonicalExamples: [
      'Laṅkāvatārasūtra Ch. 2 (reassuring those afraid of nairātmya)',
      'Ratnagotravibhāga 1.156–161 (five spiritual defects cured)',
    ],
    recognitionCue: 'Texts explicitly answering "Why did the Buddha teach garbha after teaching śūnyatā?"',
    teachingHook: 'Tathāgatagarbha is pedagogical architecture, not an unexamined metaphysical dogma.',
    linkedConceptIds: ['lanka-atman-disavowal', 'rgv-gotra-and-five-purposes'],
  },
  {
    name: 'Gotra Universalization (From Exclusion to Ekayāna)',
    subfield: 'srimaladevi-and-ekayana',
    mechanics:
      'Systematically dismantles permanent spiritual exclusion (icchantikas, agotras, fixed three-vehicle ceilings) by rooting universal awakening in undifferentiated Thusness.',
    canonicalExamples: [
      'Dharmakṣema T374 vs. Faxian T376',
      'Daosheng’s Jiankang dissent',
      'Ratnagotravibhāga 1.27–28',
    ],
    recognitionCue: 'Debates contrasting "some beings are burnt seeds forever" with "all beings possess dhātu."',
    teachingHook: 'Ekayāna universalism is the logical consequence of denying permanent intrinsic essence to defilement.',
    linkedConceptIds: ['icchantika-textual-debate', 'mahaparinirvana-buddhadhatu'],
  },
  {
    name: 'Hybrid Consciousness Architecture (Ālaya–Garbha Interface)',
    subfield: 'lankavatara-and-awakening-of-faith',
    mechanics:
      'Turns the eighth consciousness into a bidirectional pivot where conditioned karmic habits (saṃsāra) and unconditioned awakening-potential (nirvāṇa) interpenetrate.',
    canonicalExamples: [
      'Laṅkāvatārasūtra Ch. 6 (ocean and waves)',
      'Paramārtha’s amalavijñāna (9th consciousness)',
      'Dasheng Qixinlun (yixin ermen)',
    ],
    recognitionCue: 'Any model blending Yogācāra’s 8-consciousness map with Tathāgatagarbha’s pure mind.',
    teachingHook: 'Spot whether the author keeps ālaya conditioned (Xuanzang), adds a 9th (Paramārtha), or makes Mind two-gated (Qixinlun).',
    linkedConceptIds: ['lanka-garbha-alaya-fusion', 'paramartha-amalavijnana-bridge', 'qixinlun-one-mind-two-gateways'],
  },
  {
    name: 'Perfuming Reciprocity (Bidirectional Vāsanā / Xunxi)',
    subfield: 'lankavatara-and-awakening-of-faith',
    mechanics:
      'Explains both bondage and liberation through mutual causal/resonant impression: ignorance clouds Thusness, while Thusness subtly impels ignorance toward disillusionment and awakening.',
    canonicalExamples: [
      'Dasheng Qixinlun (fourfold xunxi)',
      'Fazang’s Huayan commentary (suiyuan / bubian)',
    ],
    recognitionCue: 'Arguments asking how an unconditioned reality can initiate liberation inside a deluded mindstream.',
    teachingHook: 'Compare Qixinlun’s internal perfuming by Thusness with Xuanzang’s rival doctrine of beginningless pure bījas.',
    linkedConceptIds: ['qixinlun-vasana-perfuming', 'ti-yong-and-suiyuan-bubian'],
  },
  {
    name: 'Hierarchical Two-Truths Stratification (Doxographical Ascent)',
    subfield: 'santarakshita-yogacara-svatantrika',
    mechanics:
      'Uses a lower school’s strongest arguments to refute an even cruder realism, before applying Madhyamaka’s ultimate razor to dissolve the lower school itself.',
    canonicalExamples: [
      'Śāntarakṣita, Madhyamakālaṃkāra vv. 91–93',
      'Kamalaśīla, Bhāvanākrama II meditative progression',
    ],
    recognitionCue: 'Formulas stating "Relying on X, abandon Y; then relying on Z, transcend X."',
    teachingHook: 'Doxography becomes a philosophical ladder: Sautrāntika/Realism → Cittamātra → Madhyamaka.',
    linkedConceptIds: ['santarakshita-two-truths-hierarchy', 'kamalasila-samatha-vipasyana-yuganaddha'],
  },
  {
    name: 'Mereological Unity–Plurality Razor (Ekānekaviyoga)',
    subfield: 'santarakshita-yogacara-svatantrika',
    mechanics:
      'Forces any putative real entity onto a mutually exclusive dichotomy—either strictly partless one (eka) or aggregate of partless ones (aneka)—and collapses both horns.',
    canonicalExamples: [
      'Śāntarakṣita, Madhyamakālaṃkāra v. 1',
      'Vasubandhu, Viṃśatikā vv. 11–15 (atoms)',
      'MA vv. 46–60 (Satyākāra vs. Alīkākāra)',
    ],
    recognitionCue: 'Arguments reducing spatial, temporal, or phenomenal complexity to "neither one nor many."',
    teachingHook: 'One logical blade cuts through Nyāya God, Vaibhāṣika atoms, and Yogācāra consciousness alike.',
    linkedConceptIds: ['ekanevaviyoga-argument', 'satyakara-alikakara-dilemma'],
  },
  {
    name: 'Conventional-Only Epistemic Preservation (Avicārita-prasiddha)',
    subfield: 'santarakshita-yogacara-svatantrika',
    mechanics:
      'Protects everyday logic, causal efficacy, and shared debate topics (dharmin) by treating conventional truth as coherent *only prior to ultimate scrutiny* (avicāraikaramaṇīya).',
    canonicalExamples: [
      'Jñānagarbha, Satyadvayavibhaṅga',
      'Kamalaśīla, Madhyamakāloka (defense of svatantrānumāna)',
    ],
    recognitionCue: 'Phrases like "unexamined conventional consensus" or "true vs. false conventionality."',
    teachingHook: 'Explains how Svātantrikas run formal Dignāga–Dharmakīrti syllogisms without committing to ultimate essences.',
    linkedConceptIds: ['jnanagarbha-satyadvayavibhanga', 'svatantrika-autonomous-syllogism'],
  },
  {
    name: 'Self-Consuming Reasoning (Fire-Sticks Paradigm)',
    subfield: 'kamalasila-bhavanakrama-samye',
    mechanics:
      'Resolves the paradox of using conceptual thought to attain non-conceptual wisdom by treating analytical insight as a catalytic instrument that burns up its own conceptual scaffolding.',
    canonicalExamples: [
      'Kāśyapaparivarta Sūtra (two rubbing sticks)',
      'Kamalaśīla, Bhāvanākrama III',
    ],
    recognitionCue: 'Responses to suddenists who object that "thinking about emptiness is still thinking."',
    teachingHook: 'Medicine clears disease and exits the body too; two sticks kindle a fire that turns both sticks to ash.',
    linkedConceptIds: ['kamalasila-fire-sticks-bhutapratyaveksa', 'kamalasila-bhavanakrama-triad'],
  },
  {
    name: 'Privative Silence vs. Cognitive Insight Diagnostic',
    subfield: 'kamalasila-bhavanakrama-samye',
    mechanics:
      'Exposes the equivocation between merely halting mental activity (blankness, sleep, stupor) and actively uprooting cognitive reification through discerning reality.',
    canonicalExamples: [
      'Kamalaśīla vs. Heshang Moheyan (Samye Debate)',
      'Bhāvanākrama II (laya vs. vivid vipaśyanā)',
    ],
    recognitionCue: 'Any polemic warning that "no-thought" (acintanā) mimics fainting or deep sleep.',
    teachingHook: 'Closing your eyes does not abolish the rope-snake illusion; turning on the light does.',
    linkedConceptIds: ['moheyan-wunian-quietism', 'kamalasila-fire-sticks-bhutapratyaveksa'],
  },
  {
    name: 'Inseparable Method–Wisdom Balancing (Upāya + Prajñā)',
    subfield: 'kamalasila-bhavanakrama-samye',
    mechanics:
      'Rejects any non-dualism that sidelines compassion, ethics, or the six pāramitās, insisting that realization without compassionate skillful means regresses into bondage.',
    canonicalExamples: [
      'Vimalakīrtinirdeśa dictum quoted in Bhāvanākrama I & III',
      'Kamalaśīla’s refutation of "white clouds" quietism',
    ],
    recognitionCue: 'Critiques of spiritual elitism or antinomianism claiming good deeds bind the mind.',
    teachingHook: 'Wisdom is the eyes; skillful compassion is the legs—cutting off legs in the name of clear vision leaves you stranded.',
    linkedConceptIds: ['kamalasila-upaya-prajna-critique'],
  },
  {
    name: 'Substrate–Appearance Structural Test (Locus vs. Super-Locus)',
    subfield: 'critical-buddhism-controversy',
    mechanics:
      'Audits metaphysical language for whether an alleged "source" acts as an independent causal/ontological creator-substrate (dhātuvāda) or merely names interdependent emptiness.',
    canonicalExamples: [
      'Matsumoto Shirō, Engi to kū',
      'Sallie B. King’s rejoinder on Foxing lun',
    ],
    recognitionCue: 'Diagrams or critiques mapping "one eternal ground generating plural illusions."',
    teachingHook: 'Teach students to run Matsumoto’s structural audit on every Tathāgatagarbha passage—then test whether RGV 1.154 passes or fails it.',
    linkedConceptIds: ['matsumoto-dhatuvada-critique', 'king-ruegg-rejoinder'],
  },
  {
    name: 'Neyārtha vs. Nītārtha Hermeneutic Partitioning',
    subfield: 'critical-buddhism-controversy',
    mechanics:
      'Determines doctrinal authority not by rejecting scriptures as fake, but by classifying rival turnings of the Dharma wheel as provisional pedagogy (neyārtha) vs. definitive truth (nītārtha).',
    canonicalExamples: [
      'Gelug Rangtong (RGV = neyārtha) vs. Jonang Shentong (RGV = nītārtha)',
      'Kamalaśīla’s Madhyamakāloka vs. Saṃdhinirmocana hierarchy',
    ],
    recognitionCue: 'Tibetan debates over which Turning of the Wheel is definitive.',
    teachingHook: 'Tibetan schools rarely call each other’s sūtras inauthentic; instead, they battle over which sūtras are provisional vs. definitive.',
    linkedConceptIds: ['shentong-vs-rangtong', 'mipham-santarakshita-synthesis'],
  },
];

export const addedCrossConnections: CrossConnection[] = [
  {
    targetSuiteId: 'buddhavacana-nikayas',
    targetSuiteTitle: 'Buddhavacana & Nikāya–Āgama Core',
    bridgeConcept: 'Pabhassara Citta (AN 1.49–52) & Four Viparyāsas',
    structuralParallel:
      'Early Nikāya assertions that the mind is luminous beneath adventitious defilements (AN 1.49–52) and that suffering arises from mistaking impermanent things as permanent/bliss/self/pure form the exact canonical anchor later expanded by Śrīmālādevī and the Ratnagotravibhāga.',
    keyContrast:
      'The Nikāyas apply anattā exhaustively without calling Nirvāṇa "ātman," whereas Śrīmālādevī and the Mahāparinirvāṇa Sūtra risk calling Dharmakāya "ātman-pāramitā" as an anti-nihilist corrective.',
    teachingBridge:
      'Show how Suite 12’s boldest cataphatic doctrines invert—without abandoning—Suite 02’s four viparyāsas.',
  },
  {
    targetSuiteId: 'early-sectarianism',
    targetSuiteTitle: 'Eighteen Nikāya Schools & Schisms',
    bridgeConcept: 'Mahāsāṃghika Prakṛtiprabhāsvaracitta vs. Sarvāstivāda',
    structuralParallel:
      'The intra-sectarian clash over whether defiled mind-moments retain an intrinsically pure nature (Mahāsāṃghika) or are inherently tainted by co-arising kleśas (Sarvāstivāda) directly anticipates Tathāgatagarbha’s samalā/nirmalā distinction.',
    keyContrast:
      'Early Mahāsāṃghika debates remained confined to Abhidharma psychology of mental moments, before Mahāyāna universalized luminosity into cosmic Dharmakāya.',
    teachingBridge:
      'Use Suite 05’s sectarianism to disprove the myth that Buddha-nature appeared ex nihilo in late Mahāyāna.',
  },
  {
    targetSuiteId: 'theravada-abhidhamma',
    targetSuiteTitle: 'Theravāda Abhidhamma & Vibhajjavāda',
    bridgeConcept: 'Bhavaṅga-citta vs. Tathāgatagarbha',
    structuralParallel:
      'Buddhaghosa identified AN 1.49–52’s pabhassara citta with the subliminal bhavaṅga continuum, creating a functional parallel to Mahāyāna’s luminous mental ground beneath active kamma-producing impulses.',
    keyContrast:
      'Theravāda bhavaṅga is strictly conditioned, karmically resultant (vipāka), and ceases at Parinibbāna—never an unconditioned Dharmakāya or universal Buddha-nature.',
    teachingBridge:
      'Contrast how the exact same Pāli sentence (AN 1.49) diverges into conditioned bhavaṅga in Theravāda vs. unconditioned garbha in Mahāyāna.',
  },
  {
    targetSuiteId: 'prajnaparamita-mahayana',
    targetSuiteTitle: 'Prajñāpāramitā & Early Mahāyāna Sūtras',
    bridgeConcept: 'Śūnyatā Safeguard & Ekayāna Universalism',
    structuralParallel:
      'Śrīmālādevī’s Ekayāna and RGV 1.154’s "nothing to remove or add" (echoing Abhisamayālaṃkāra 5.21) intentionally anchor Buddha-nature inside the Perfection of Wisdom tradition.',
    keyContrast:
      'While Prajñāpāramitā emphasizes apophatic deconstruction ("no form, no wisdom, no attainment"), Tathāgatagarbha emphasizes the positive soteriological efficacy of emptiness as *aśūnya-garbha*.',
    teachingBridge:
      'Teach RGV 1.156–161 as the pedagogical bridge connecting Second-Turning Prajñāpāramitā to Third-Turning Buddha-nature.',
  },
  {
    targetSuiteId: 'nagarjuna-madhyamaka',
    targetSuiteTitle: 'Nāgārjuna & Classical Madhyamaka',
    bridgeConcept: 'Svātantrika Method & Ekānekaviyoga',
    structuralParallel:
      'Śāntarakṣita and Kamalaśīla extend Nāgārjuna’s niḥsvabhāvatā and Bhāviveka’s Svātantrika syllogism into an encyclopedic logical critique (ekānekaviyoga) of all rival Indian systems.',
    keyContrast:
      'Candrakīrti’s Prāsaṅgika method rejects shared conventional subjects (svatantrānumāna) and conventional reflexive awareness (svasaṃvedana), whereas Śāntarakṣita embraces both conventionally.',
    teachingBridge:
      'Map Suite 10’s Bhāviveka–Candrakīrti fault line directly onto Suite 12’s Śāntarakṣita–Kamalaśīla synthesis.',
  },
  {
    targetSuiteId: 'pramana-epistemology',
    targetSuiteTitle: 'Dignāga, Dharmakīrti & Pramāṇa Epistemology',
    bridgeConcept: 'Svasaṃvedana, Trairūpya & PV 2.208 Luminosity',
    structuralParallel:
      'Śāntarakṣita and Kamalaśīla wrote the monumental Tattvasaṃgraha and Pañjikā defending Dharmakīrtian pramāṇa, integrating *svasaṃvedana*, *sahopalambhaniyama*, and *trairūpya* logic directly into Madhyamaka.',
    keyContrast:
      'While Dharmakīrti stopped at Sautrāntika/Yogācāra epistemological realism of unique particulars (svalakṣaṇa), Śāntarakṣita turned Pramāṇa logic against svabhāva itself via *ekānekaviyoga*.',
    teachingBridge:
      'Show how Suite 12 and Suite 13 are sibling Nālandā traditions—Kamalaśīla is equally a master of Pramāṇa and of Madhyamaka meditation.',
  },
  {
    targetSuiteId: 'chinese-buddhist-schools',
    targetSuiteTitle: 'Chinese Buddhist Schools (Tiantai, Huayan & Pure Land)',
    bridgeConcept: 'Dasheng Qixinlun, Daosheng & Paramārtha’s Legacy',
    structuralParallel:
      'The Awakening of Faith (Yixin ermen, ti–yong, benjue/shijue) and Dharmakṣema’s Nirvāṇa Sūtra (universal Foxing/icchantika inclusion) served as the foundational blueprint for Tiantai’s "inherent inclusion of good and evil" and Huayan’s Fazang synthesis.',
    keyContrast:
      'Xuanzang’s Faxiang school rejected both Qixinlun’s unconditioned-perfuming thesis and universal Buddhahood, defending five fixed gotras.',
    teachingBridge:
      'Suite 12 supplies the exact textual engine that makes Suite 15 (Huayan/Tiantai) philosophically intelligible.',
  },
  {
    targetSuiteId: 'chan-and-zen-philosophy',
    targetSuiteTitle: 'Chan & Zen Philosophy',
    bridgeConcept: 'Samye Sudden/Gradual Debate & Hongaku / Critical Buddhism',
    structuralParallel:
      'Heshang Moheyan’s Dunhuang Chan (*wunian*) and the *Dasheng Qixinlun*’s *benjue* directly link Suite 12 to Northern/Southern Chan subitism and medieval Japanese Tendai/Sōtō *hongaku*—and ultimately to Komazawa’s Critical Buddhism.',
    keyContrast:
      'While Kamalaśīla’s gradualism triumphed institutionally in Tibet, Chan/Zen institutionalized direct non-conceptual pointing in East Asia, leaving both traditions wrestling with ethical and quietist dangers.',
    teachingBridge:
      'Draw a continuous line from Samye (792 CE) to Sōtō Critical Buddhism (1989 CE): Hakamaya explicitly sides with Kamalaśīla against Moheyan!',
  },
];

export const addedDistractors: KeyDistractor[] = [
  {
    id: 'dist-12-01',
    trapName: 'Pabhassara = Eternal Soul Trap',
    subfield: 'prabhasvaracitta-and-early-tgs',
    severity: 'Classic',
    confusedPair: 'AN 1.49–52 naturally radiant mind vs. Upaniṣadic immutable Ātman',
    whySmartLearnersFallForIt:
      'Translating pabhassara as "naturally luminous" sounds superficially like an eternal substance unaffected by impermanence.',
    exactDistinction:
      'AN 1.49–52 affirms the functional/epistemic removability of adventitious defilements (āgantuka upakkilesa), not a permanent metaphysical entity; Theravāda equates it with conditioned bhavaṅga, and Mahāyāna explicitly denies it is an ātman.',
    primarySourceDisproof: 'AN 1.49–52 (tied directly to cittabhāvanā); Buddhaghosa, Manorathapūraṇī; Laṅkāvatāra Ch. 2',
    quickDiagnosticTest: 'Ask: "Does the text claim this radiant mind is an unchanging personal substance, or that stains are contingent visitors?"',
    argueToExposeIt: 'Point out that AN 1.49–52 ends by warning that those who misunderstand this fail *cittabhāvanā* (mental cultivation)—an action impossible for an immutable soul.',
  },
  {
    id: 'dist-12-02',
    trapName: 'Monolithic Static-Sculpture Reading of Nine Similes',
    subfield: 'prabhasvaracitta-and-early-tgs',
    severity: 'Subtle',
    confusedPair: 'All nine TGS similes as finished static statues vs. organic seed/womb similes',
    whySmartLearnersFallForIt:
      'Most summaries quote only "gold in filth" or "golden statue in tattered rags," assuming the Tathāgatagarbha Sūtra treats awakening solely as uncovering a finished object.',
    exactDistinction:
      'Two of the nine similes—the sprout inside the seed coat (#6) and the future cakravartin fetus inside the poor woman’s womb (#8)—explicitly portray organic growth and maturation requiring nourishing conditions.',
    primarySourceDisproof: 'Tathāgatagarbhasūtra (T666, similes 6 and 8)',
    quickDiagnosticTest: 'Check whether the simile depicts an unchangeable artifact (statue) or a developing germ (seed/fetus).',
    argueToExposeIt: 'Cite simile #6 and #8 whenever someone claims early Tathāgatagarbha literature ignored developmental cultivation.',
  },
  {
    id: 'dist-12-03',
    trapName: 'Saṃsāric Guṇapāramitā Inversion Trap',
    subfield: 'srimaladevi-and-ekayana',
    severity: 'Lethal',
    confusedPair: 'Guṇapāramitās applied to Dharmakāya vs. Viparyāsas applied to Skandhas',
    whySmartLearnersFallForIt:
      'Seeing the exact four words *nitya, sukha, ātman, śubha* in a Buddhist sūtra triggers either shock ("Mahāyāna became Hindu!") or misuse ("my ordinary ego is eternal and pure!").',
    exactDistinction:
      'Śrīmālādevī strictly confines the four guṇapāramitās to the unconditioned Dharmakāya precisely as an antidote against the four viparyāsas—which falsely apply those four terms to conditioned saṃsāric aggregates.',
    primarySourceDisproof: 'Śrīmālādevīsiṃhanādasūtra Ch. 8–9; Mahāparinirvāṇa Sūtra T374',
    quickDiagnosticTest: 'Ask: "Are permanence, bliss, self, and purity attributed to the five aggregates, or strictly to unconditioned Nirvāṇa?"',
    argueToExposeIt: 'Show the structural symmetry: the four viparyāsas are false *inside saṃsāra*; the four guṇapāramitās correct nihilism *about Dharmakāya*.',
  },
  {
    id: 'dist-12-04',
    trapName: 'Aśūnya = Inherent Substance Trap',
    subfield: 'srimaladevi-and-ekayana',
    severity: 'Lethal',
    confusedPair: 'Aśūnya-garbha (inseparable Buddha-qualities) vs. Svabhāva-existence',
    whySmartLearnersFallForIt:
      'In Madhyamaka, *aśūnya* ("non-empty") usually signals the enemy’s heresy of intrinsic self-existence (*svabhāva*).',
    exactDistinction:
      'In Śrīmālādevī and RGV 1.155, *śūnya* means "devoid of separable adventitious kleśas" while *aśūnya* means "inseparable from inconceivable awakened qualities"—a soteriological distinction of separability vs. inseparability, not Abhidharma svabhāva-ontology.',
    primarySourceDisproof: 'Śrīmālādevīsiṃhanādasūtra; Ratnagotravibhāga 1.154–155',
    quickDiagnosticTest: 'Check whether *aśūnya* is paired with "nothing to add or remove" (RGV 1.154).',
    argueToExposeIt: 'Quote RGV 1.154 right before 1.155: the text forbids adding or removing a single thing—ruling out reified substance.',
  },
  {
    id: 'dist-12-05',
    trapName: 'Faxian vs. Dharmakṣema Conflation Trap',
    subfield: 'srimaladevi-and-ekayana',
    severity: 'Subtle',
    confusedPair: 'Faxian’s 6-fascicle Nirvāṇa Sūtra (T376) vs. Dharmakṣema’s 40-fascicle recension (T374)',
    whySmartLearnersFallForIt:
      'Both bear the title "Mahāparinirvāṇa Sūtra," leading students to assume the entire Chinese canon always taught that icchantikas attain Buddhahood.',
    exactDistinction:
      'Faxian’s shorter 6-fascicle translation (and earlier strata of T374) barred icchantikas as burnt seeds; only the later fascicles of Dharmakṣema’s 40-fascicle Northern recension reversed this and vindicated Zhu Daosheng.',
    primarySourceDisproof: 'T376 vs. T374 (fasc. 22+); Gaoseng zhuan biography of Daosheng',
    quickDiagnosticTest: 'Check which recension (6-fascicle Southern vs. 40-fascicle Northern) is cited on the icchantika question.',
    argueToExposeIt: 'Recall Daosheng’s expulsion from Jiankang: he wouldn’t have been exiled if Faxian’s text had already included icchantikas!',
  },
  {
    id: 'dist-12-06',
    trapName: 'Samalā Tathatā Corruption Trap',
    subfield: 'ratnagotravibhaga-systematics',
    severity: 'Subtle',
    confusedPair: 'Samalā tathatā (Thusness *accompanied by* external stains) vs. intrinsic pollution of Thusness',
    whySmartLearnersFallForIt:
      'Translating *samalā tathatā* as "stained Thusness" makes it sound as though the absolute itself gets dirty and undergoes real alteration.',
    exactDistinction:
      'RGV defines *samalā* strictly relationally: Thusness remains stainless in its own nature even while *adventitiously obscured* by separable kleśas (like clear sky behind clouds).',
    primarySourceDisproof: 'Ratnagotravibhāga 1.24–25, 1.49–55',
    quickDiagnosticTest: 'Ask: "Are the stains blended into the essence of Thusness like dye in milk, or extrinsic like clouds covering the sun?"',
    argueToExposeIt: 'Invoke RGV’s gold-in-mud simile: mud coats the surface, never mutating the atomic purity of gold.',
  },
  {
    id: 'dist-12-07',
    trapName: 'Single-Author Consensus Fallacy on RGV',
    subfield: 'ratnagotravibhaga-systematics',
    severity: 'Subtle',
    confusedPair: 'Tibetan attribution (Maitreya/Asaṅga) vs. Chinese attribution (Sāramati)',
    whySmartLearnersFallForIt:
      'Tibetan textbooks routinely cite the Uttaratantra as "Maitreya’s treatise commented by Asaṅga" as undisputed historical fact.',
    exactDistinction:
      'While Tibetan tradition attributes the root kārikās to Maitreya and vyākhyā to Asaṅga, Chinese sources (T1611, Fazang) attribute the text to Sāramati (Jianyi), and modern philology identifies multi-layered redaction.',
    primarySourceDisproof: 'Ratnamati tr. T1611; Bu ston’s History of Buddhism; Takasaki Jikidō (1966)',
    quickDiagnosticTest: 'Verify whether a question asks about *Tibetan traditional attribution* or *Chinese/philological attribution*.',
    argueToExposeIt: 'Always distinguish Tibetan canon taxonomy (Five Dharmas of Maitreya) from Chinese Sāramati attribution.',
  },
  {
    id: 'dist-12-08',
    trapName: 'Innate Gotra Eliminates Practice Trap',
    subfield: 'ratnagotravibhaga-systematics',
    severity: 'Classic',
    confusedPair: 'Prakṛtistha-gotra (innate lineage → Dharmakāya) vs. Samudānīta-gotra (cultivated → Rūpakāyas)',
    whySmartLearnersFallForIt:
      'Assuming that if Buddha-lineage is naturally abiding (*prakṛtistha*), cultivated merit and study are redundant.',
    exactDistinction:
      'RGV 1.149–152 explicitly pairs innate *prakṛtistha-gotra* with Dharmakāya and nourished *samudānīta-gotra* with the Sambhogakāya and Nirmāṇakāya; without cultivation, the Form Bodies and manifestation never mature.',
    primarySourceDisproof: 'Ratnagotravibhāga 1.149–152',
    quickDiagnosticTest: 'Check which kāya corresponds to each gotra: Dharmakāya ↔ innate; Rūpakāyas ↔ cultivated.',
    argueToExposeIt: 'Unmined gold ore (*prakṛtistha*) cannot serve as royal currency until mined and minted (*samudānīta*).',
  },
  {
    id: 'dist-12-09',
    trapName: 'Laṅkāvatāra Ātman-Concession Trap',
    subfield: 'lankavatara-and-awakening-of-faith',
    severity: 'Classic',
    confusedPair: 'Tathāgatagarbha as upāya for śūnyatā vs. Tathāgatagarbha as Tīrthaka Ātman',
    whySmartLearnersFallForIt:
      'Because the Laṅkāvatāra mentions "eternal, pure, permanent" alongside garbha, careless readers miss Mahāmati’s question and the Buddha’s explicit rebuttal.',
    exactDistinction:
      'In Laṅkāvatāra Ch. 2, the Buddha explicitly denies that tathāgatagarbha equals the non-Buddhists’ Ātman, explaining it is a pedagogical synonym for *śūnyatā* and *nirvikalpa* to comfort those frightened by *nairātmya*.',
    primarySourceDisproof: 'Laṅkāvatārasūtra Ch. 2 (Nanjio pp. 77–79)',
    quickDiagnosticTest: 'Recall Mahāmati’s exact challenge in Ch. 2 and the Buddha’s potter-and-medicine reply.',
    argueToExposeIt: 'Quote Ch. 2 directly: the sūtra itself classifies *garbha* under *śūnyatā-upāya*, not *ātmavāda*.',
  },
  {
    id: 'dist-12-10',
    trapName: 'Classical Yogācāra = Garbha-Ālaya Conflation',
    subfield: 'lankavatara-and-awakening-of-faith',
    severity: 'Lethal',
    confusedPair: 'Asaṅga/Vasubandhu/Xuanzang conditioned ālayavijñāna vs. Laṅkā/Qixinlun garbha-ālaya',
    whySmartLearnersFallForIt:
      'Seeing "ālayavijñāna" in both Yogācāra and Awakening of Faith leads students to assume all Yogācārins equate ālaya with Buddha-nature.',
    exactDistinction:
      'In classical Indian Yogācāra (Triṃśikā, Cheng weishi lun), ālayavijñāna is conditioned, karmically neutral, and discarded/transformed at Buddhahood; only the Laṅkāvatāra–Paramārtha–Qixinlun strand merges ālaya with unconditioned tathāgatagarbha.',
    primarySourceDisproof: 'Vasubandhu, Triṃśikā vv. 2–5; Xuanzang, Cheng weishi lun vs. Qixinlun T1666',
    quickDiagnosticTest: 'Ask: "In this text, is ālayavijñāna extinguished/transformed at enlightenment, or is it the Mind-ground containing Thusness?"',
    argueToExposeIt: 'Highlight Xuanzang’s fierce rejection of Paramārtha’s *amalavijñāna* and *Qixinlun* perfuming as proof of the split.',
  },
  {
    id: 'dist-12-11',
    trapName: 'Historical Aśvaghoṣa Attribution Trap',
    subfield: 'lankavatara-and-awakening-of-faith',
    severity: 'Subtle',
    confusedPair: 'Traditional ascription of Dasheng Qixinlun to 2nd-c. Indian poet Aśvaghoṣa vs. 6th-c. Chinese synthesis',
    whySmartLearnersFallForIt:
      'The Chinese Taishō title attributes the treatise to Maming (Aśvaghoṣa), translated by Paramārtha.',
    exactDistinction:
      'No Sanskrit manuscript or Tibetan translation exists, and its *ti–yong* / *yixin ermen* vocabulary reflects mid-6th-century Chinese Dilun/Paramārtha debates rather than 2nd-century India.',
    primarySourceDisproof: 'Taishō T1666 colophon vs. modern philology (Liebenthal, Lai, Kashiwagi)',
    quickDiagnosticTest: 'Distinguish *traditional canon attribution* (Aśvaghoṣa/Paramārtha) from *critical historical provenance* (6th-c. China).',
    argueToExposeIt: 'Point out that *ti–yong* (essence–function) and *benjue/shijue* have no exact pre-6th-century Sanskrit counterparts.',
  },
  {
    id: 'dist-12-12',
    trapName: 'Hongaku Collapse of Shijue Trap',
    subfield: 'lankavatara-and-awakening-of-faith',
    severity: 'Subtle',
    confusedPair: 'Qixinlun’s balanced benjue + shijue vs. medieval hongaku one-sidedness',
    whySmartLearnersFallForIt:
      'Critical Buddhists sometimes read later Japanese antinomian *hongaku* back wholesale into the original *Dasheng Qixinlun*.',
    exactDistinction:
      'The Qixinlun itself devotes detailed analysis to *bujue* (non-enlightenment) and the four progressive stages of *shijue* (actualized awakening) requiring faith, precepts, and śamatha–vipaśyanā.',
    primarySourceDisproof: 'Dasheng Qixinlun (T1666, sections on Shijue and Xiuxing xinxin)',
    quickDiagnosticTest: 'Check whether the text eliminates practice (late extreme hongaku) or requires *shijue* to realize *benjue* (Qixinlun).',
    argueToExposeIt: 'Show the Qixinlun’s concluding practice chapters on the Five Gates (generosity, ethics, patience, vigor, śamatha–vipaśyanā).',
  },
  {
    id: 'dist-12-13',
    trapName: 'Śāntarakṣita = Ultimate Idealist Trap',
    subfield: 'santarakshita-yogacara-svatantrika',
    severity: 'Classic',
    confusedPair: 'Yogācāra–Svātantrika–Madhyamaka (conventional cittamātra) vs. ultimate Yogācāra',
    whySmartLearnersFallForIt:
      'Because the doxographical label starts with "Yogācāra–" and Śāntarakṣita refutes external atoms, novices think his ultimate position is Mind-Only.',
    exactDistinction:
      'Madhyamakālaṃkāra v. 92 explicitly states that Cittamātra holds *only conventionally*; verses 46–60 demolish Yogācāra ultimately via the Satyākāra/Alīkākāra dilemma and *ekānekaviyoga*.',
    primarySourceDisproof: 'Śāntarakṣita, Madhyamakālaṃkāra vv. 46–60, 91–93',
    quickDiagnosticTest: 'Ask: "What happens to non-dual consciousness in Śāntarakṣita’s *paramārtha*?" Answer: It too is *niḥsvabhāva*.',
    argueToExposeIt: 'Read MA v. 92 aloud: "Relying on Mind-Only, know external objects don’t exist; relying on THIS [Madhyamaka], know even THAT mind lacks self-nature."',
  },
  {
    id: 'dist-12-14',
    trapName: 'Bhāviveka–Śāntarakṣita Conventional Conflation',
    subfield: 'santarakshita-yogacara-svatantrika',
    severity: 'Lethal',
    confusedPair: 'Sautrāntika–Svātantrika (Bhāviveka) vs. Yogācāra–Svātantrika (Śāntarakṣita)',
    whySmartLearnersFallForIt:
      'Both are grouped under "Svātantrika–Madhyamaka" and both endorse autonomous syllogisms (*svatantrānumāna*).',
    exactDistinction:
      'They disagree sharply on **conventional ontology** and **svasaṃvedana**: Bhāviveka retains external atomic objects conventionally and rejects reflexive awareness, whereas Śāntarakṣita refutes external atoms conventionally and affirms reflexive awareness (*svasaṃvedana*) conventionally.',
    primarySourceDisproof: 'Bhāviveka, Madhyamakahṛdaya Ch. 5 vs. Śāntarakṣita, Madhyamakālaṃkāra vv. 11–21, 91–93',
    quickDiagnosticTest: 'Test two markers: (1) External objects conventionally? (2) Reflexive awareness (*svasaṃvedana*) conventionally?',
    argueToExposeIt: 'Remember the Tibetan sub-school names literally encode their conventional ally: *Sautrāntika*–Svātantrika vs. *Yogācāra*–Svātantrika.',
  },
  {
    id: 'dist-12-15',
    trapName: 'Prāsaṅgika–Svātantrika Svasaṃvedana Trap',
    subfield: 'santarakshita-yogacara-svatantrika',
    severity: 'Lethal',
    confusedPair: 'Śāntarakṣita’s conventional svasaṃvedana vs. Candrakīrti/Tsongkhapa’s total rejection of svasaṃvedana',
    whySmartLearnersFallForIt:
      'Since Śāntarakṣita accepts *svasaṃvedana* only conventionally (not ultimately), students assume all Madhyamakas agree with him.',
    exactDistinction:
      'Candrakīrti (MAv 6.72–77), Śāntideva (BCA 9.18–25), and Tsongkhapa reject *svasaṃvedana* even conventionally—arguing it implies self-establishing inherent nature; Śāntarakṣita and Mipham defend it conventionally as awareness’s non-objectified luminosity.',
    primarySourceDisproof: 'Śāntarakṣita, MA vv. 16–18 vs. Candrakīrti, Madhyamakāvatāra 6.72–77',
    quickDiagnosticTest: 'Ask: "Does this Madhyamaka allow Dignāga’s *svasaṃvedana* at the conventional level?"',
    argueToExposeIt: 'Use this exact divide to distinguish Yogācāra–Svātantrika (and Mipham) from strict Prāsaṅgika–Madhyamaka.',
  },
  {
    id: 'dist-12-16',
    trapName: 'Moheyan Caricature Trap (Ignoring Dunhuang)',
    subfield: 'kamalasila-bhavanakrama-samye',
    severity: 'Subtle',
    confusedPair: 'Later Tibetan polemical caricature of Moheyan vs. Dunhuang P.ch. 4646 historical record',
    whySmartLearnersFallForIt:
      'Tibetan chronicles (*sBa bzhed*) portray Moheyan as an outright enemy of all ethics who suffered a humiliating public defeat and suicide/expulsion.',
    exactDistinction:
      'Wang Xi’s Dunhuang dossier (*Dunwu dacheng zhengli jue*, P.ch. 4646) shows Moheyan citing *Vimalakīrti* and *Vajracchedikā*, affirming spontaneous non-conceptual performance of the six pāramitās rather than crude immorality, and even claiming imperial approval.',
    primarySourceDisproof: 'Pelliot chinois 4646 vs. sBa bzhed; Paul Demiéville, Le Concile de Lhasa (1952)',
    quickDiagnosticTest: 'Check whether a statement relies on *later Tibetan heresiography* or *contemporary Dunhuang Chan dossiers*.',
    argueToExposeIt: 'Present both records side by side: regardless of who "won" ceremonially, Tibet institutionalized Kamalaśīla’s gradualist curriculum.',
  },
  {
    id: 'dist-12-17',
    trapName: 'Conceptual-Cause Paradox Trap at Samye',
    subfield: 'kamalasila-bhavanakrama-samye',
    severity: 'Subtle',
    confusedPair: 'Bhūtapratyavekṣā (conceptual analysis producing non-conceptual gnosis) vs. conceptual attachment',
    whySmartLearnersFallForIt:
      'Moheyan’s objection sounds airtight at first glance: "How can conceptual reasoning ever produce non-conceptual realization?"',
    exactDistinction:
      'Kamalaśīla distinguishes *reifying conceptualization* (which clings to intrinsic entities) from *self-negating analytical prajñā* (*bhūtapratyavekṣā*), which—like two wooden sticks producing fire that consumes both sticks—dissolves conceptual fabrication.',
    primarySourceDisproof: 'Kamalaśīla, Bhāvanākrama III (quoting Kāśyapaparivarta)',
    quickDiagnosticTest: 'Invoke the Kāśyapaparivarta fire-sticks analogy.',
    argueToExposeIt: 'Ask: "Does extinguishing a fire require freezing the fuel, or letting the flame consume the sticks?"',
  },
  {
    id: 'dist-12-18',
    trapName: 'Conflating Hakamaya and Matsumoto’s Exact Critiques',
    subfield: 'critical-buddhism-controversy',
    severity: 'Subtle',
    confusedPair: 'Matsumoto’s structural dhātuvāda critique vs. Hakamaya’s epistemological/ethical critica-vs-topica critique',
    whySmartLearnersFallForIt:
      'Both scholars co-founded Critical Buddhism at Komazawa University in the same volume/moment, so readers treat their arguments as identical.',
    exactDistinction:
      'Matsumoto targets *ontological locus-monism* (*dhātuvāda*: L → S violating *pratītyasamutpāda*); Hakamaya targets *epistemological/ethical topicalism* (rejecting verbalized rational discrimination *dharma-vicaya* and legitimizing social *sabetsu* via *hongaku*).',
    primarySourceDisproof: 'Matsumoto, Engi to kū (1989) vs. Hakamaya, Hongaku shisō hihan (1989); Pruning the Bodhi Tree (1997)',
    quickDiagnosticTest: 'Match the technical term: *dhātuvāda / locus–super-locus* = Matsumoto; *topica vs. critica / dharma-vicaya* = Hakamaya.',
    argueToExposeIt: 'Notice their complementary angles: Matsumoto is primarily an Indo-Tibetan ontologist; Hakamaya is a Vico-inspired ethical/hermeneutic critic.',
  },
  {
    id: 'dist-12-19',
    trapName: 'Shentong = Crude Hindu Eternalism Trap',
    subfield: 'critical-buddhism-controversy',
    severity: 'Lethal',
    confusedPair: 'Jonang Shentong (gzhan stong) vs. Upaniṣadic Ātman/Brahman',
    whySmartLearnersFallForIt:
      'Dolpopa’s strong affirmation of permanent, unconditioned ultimate gnosis (*ye shes*) sounds very close to Vedānta—and Gelug/Critical Buddhist polemics call it eternalist.',
    exactDistinction:
      'Dolpopa insists that all conditioned phenomena are completely *rang stong* (empty of inherent existence), rejects a creator God or ego-soul, and defines ultimate *dharmadhātu* strictly via *Ratnagotravibhāga*’s *aśūnya-garbha*—empty of extrinsic *kleśas*, non-empty of non-dual Buddha-gnosis.',
    primarySourceDisproof: 'Dolpopa, Ri chos nges don rgya mtsho; Stearns, The Buddha from Dolpo (1999)',
    quickDiagnosticTest: 'Check whether Shentong affirms intrinsic existence (*rang stong*) for *saṃsāric* entities (No!) vs. for *ultimate* gnosis.',
    argueToExposeIt: 'Steelman Shentong before rehearsing Tsongkhapa’s critique: Shentong accepts 100% Madhyamaka self-emptiness for all conditioned phenomena.',
  },
  {
    id: 'dist-12-20',
    trapName: 'Critical Buddhism’s Own Essentialism Paradox',
    subfield: 'critical-buddhism-controversy',
    severity: 'Subtle',
    confusedPair: 'Historical plurality of Buddhist traditions vs. Critical Buddhism’s normative "essence of true Buddhism"',
    whySmartLearnersFallForIt:
      'Critical Buddhism presents itself as rigorously anti-essentialist, leading readers to miss its own methodological essentialism.',
    exactDistinction:
      'As Jacqueline Stone and Jamie Hubbard observe, defining a fixed ahistorical essence ("Only X is true Buddhism; Tathāgatagarbha, Huayan, and Zen hongaku are not Buddhism") applies an essentialist boundary-policing move to a 2,500-year evolving tradition.',
    primarySourceDisproof: 'Hubbard & Swanson (eds.), Pruning the Bodhi Tree (1997); Stone (1999)',
    quickDiagnosticTest: 'Ask: "Is Critical Buddhism making a *historical-descriptive* claim or a *normative-constructive* claim?"',
    argueToExposeIt: 'Affirm Critical Buddhism’s ethical and logical insights as a *normative* critique while declining its sweeping excommunication of East Asian Buddhism.',
  },
];
