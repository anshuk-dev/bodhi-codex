import type {
  ArgumentReconstruction,
  ConceptualChain,
  OperationalProtocol,
  TeachingScript,
} from '../../../types/philosophy.ts';

export const addedChains: ConceptualChain[] = [
  {
    id: 'chain-12-luminosity-to-garbha',
    title: 'From Nikāya Luminous Mind to Ratnagotravibhāga Systematics',
    subfield: 'prabhasvaracitta-and-early-tgs',
    arcSummary:
      'Traces how a concise ethical pericope in the Aṅguttara Nikāya evolved across Mahāsāṃghika Abhidharma, early metaphorical sūtras, and Queen Śrīmālā’s doctrinal taxonomy into the systematic ontology of the Ratnagotravibhāga.',
    synthesisTakeaway:
      'Tathāgatagarbha did not descend from non-Buddhist Vedānta; it unfolded across centuries of intra-Buddhist reflection on how defiled beings remain capable of awakening.',
    linkedConceptIds: [
      'nikaya-pabhassara-citta',
      'mahasamghika-luminosity',
      'tgs-nine-similes',
      'srimala-sunya-asunya',
      'rgv-three-meanings-of-garbha',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Pabhassara Citta Pericope',
        thinkerOrText: 'Aṅguttara Nikāya 1.49–52',
        claim: 'Mind is naturally radiant (pabhassara) and corrupted only by adventitious stains (āgantukehi upakkilesehi).',
        transitionWhy: 'Created a hermeneutic puzzle: what is the ontological status of this "naturally radiant" mind across moments?',
      },
      {
        stepNumber: 2,
        label: 'Mahāsāṃghika Essential Luminosity',
        thinkerOrText: 'Mahāsāṃghika / Vibhajyavāda Abhidharma',
        claim: 'The underlying nature of awareness remains intrinsically pure (prakṛtiprabhāsvara) even when coexisting with temporary defilements.',
        transitionWhy: 'Sarvāstivāda rejection forced early Mahāyāna authors to articulate how purity endures without becoming an eternal Abhidharma substance.',
      },
      {
        stepNumber: 3,
        label: 'Parabolic Concealment',
        thinkerOrText: 'Tathāgatagarbha Sūtra (T666)',
        claim: 'Nine vivid similes (gold in filth, statue in rags, lotus in mud) proclaim that full Buddha-wisdom dwells concealed inside all beings.',
        transitionWhy: 'Parables alone lacked precise conceptual safeguards against mistaking the inner treasure for an Ātman.',
      },
      {
        stepNumber: 4,
        label: 'Empty / Non-Empty Polarity',
        thinkerOrText: 'Śrīmālādevīsiṃhanādasūtra (T353)',
        claim: 'Tathāgatagarbha is empty (śūnya) of separable defilements yet non-empty (aśūnya) of inseparable Buddha-qualities.',
        transitionWhy: 'Demanded formal śāstra systematization reconciling the Three Jewels, lineage (gotra), and Madhyamaka emptiness.',
      },
      {
        stepNumber: 5,
        label: 'Seven Vajrapadas & Three Reasons',
        thinkerOrText: 'Ratnagotravibhāga (Uttaratantra)',
        claim: 'Synthesizes Dharmakāya-pervasion, undifferentiated Thusness, and innate gotra under the safeguard that nothing is added or removed (RGV 1.154).',
        transitionWhy: 'Completed the Indian scholastic architecture of Tathāgatagarbha prior to its East Asian and Tibetan transformations.',
      },
    ],
  },
  {
    id: 'chain-12-icchantika-universalism',
    title: 'The Icchantika Arc: Exclusion, Dissent, and Ekayāna Vindication',
    subfield: 'srimaladevi-and-ekayana',
    arcSummary:
      'Follows the dramatic textual and doctrinal clash over whether the most spiritually ruined beings (icchantikas) can ever attain Buddhahood—from early exclusion to Chinese vindication.',
    synthesisTakeaway:
      'Universal Buddha-nature forced Mahāyāna soteriology to abandon permanent spiritual classes, even before full recensions reached southern China.',
    linkedConceptIds: [
      'mahaparinirvana-buddhadhatu',
      'icchantika-textual-debate',
      'srimala-ekayana-and-avidyavasabhumi',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Partial-Text Exclusion',
        thinkerOrText: 'Faxian’s 6-Fascicle Mahāparinirvāṇa Sūtra (T376, 418 CE)',
        claim: 'Beings who slander the Dharma and sever all wholesome roots (icchantikas) resemble burnt seeds incapable of Buddhahood.',
        transitionWhy: 'Created an internal contradiction with the sūtra’s opening thesis that all sentient beings possess Buddha-dhātu.',
      },
      {
        stepNumber: 2,
        label: 'Daosheng’s Deductive Dissent',
        thinkerOrText: 'Zhu Daosheng (c. 428–430 CE, Jiankang)',
        claim: 'If Buddha-nature is universal and indivisible, even icchantikas must possess it and eventually attain Buddhahood.',
        transitionWhy: 'Conservative clergy expelled Daosheng for contradicting the extant Chinese canon—until new manuscripts arrived from the north.',
      },
      {
        stepNumber: 3,
        label: 'Northern Recension Vindication',
        thinkerOrText: 'Dharmakṣema’s 40-Fascicle Mahāparinirvāṇa Sūtra (T374)',
        claim: 'Explicitly affirms that icchantikas possess Buddha-dhātu because Buddha-nature transcends present karmic roots and equals the Middle Way.',
        transitionWhy: 'Cemented Ekayāna universalism in East Asian Tiantai, Huayan, and Chan—even as Xuanzang’s later Yogācāra resisted it.',
      },
      {
        stepNumber: 4,
        label: 'Twofold Icchantika Nuance',
        thinkerOrText: 'Laṅkāvatārasūtra Ch. 2',
        claim: 'Distinguishes the deluded icchantika (whose awakening is merely delayed) from the compassionate bodhisattva-icchantika who vows never to enter private nirvāṇa.',
        transitionWhy: 'Transformed "icchantika" from an insult of hopeless damnation into the paradox of limitless Mahāyāna compassion.',
      },
    ],
  },
  {
    id: 'chain-12-alaya-garbha-merger',
    title: 'How Ālayavijñāna Merged with Tathāgatagarbha',
    subfield: 'lankavatara-and-awakening-of-faith',
    arcSummary:
      'Traces how two originally distinct Indian frameworks—conditioned karmic storehouse consciousness (ālaya) and unconditioned luminous Buddha-matrix (garbha)—were fused in the Laṅkāvatāra, Paramārtha, and the Awakening of Faith.',
    synthesisTakeaway:
      'Merging ālaya and garbha solved how unconditioned purity relates to karmic experience, while creating East Asia’s defining tension between Xuanzang and Huayan/Chan.',
    linkedConceptIds: [
      'lanka-garbha-alaya-fusion',
      'paramartha-amalavijnana-bridge',
      'qixinlun-one-mind-two-gateways',
      'qixinlun-vasana-perfuming',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Classical Separation',
        thinkerOrText: 'Asaṅga & Vasubandhu (Saṃdhinirmocana / Triṃśikā)',
        claim: 'Ālayavijñāna is conditioned, karmically neutral, and extinguished/transformed at Buddhahood; it is not an eternal pure soul.',
        transitionWhy: 'Left open how a purely defiled storehouse generates the initial unconditioned impulse toward awakening.',
      },
      {
        stepNumber: 2,
        label: 'Laṅkāvatāra Equivalence',
        thinkerOrText: 'Laṅkāvatārasūtra Ch. 6',
        claim: 'Identifies tathāgatagarbha with ālayavijñāna: the ocean-depth of garbha stirred into waves of the seven active consciousnesses.',
        transitionWhy: 'Did not fully explain how the unconditioned and conditioned coexist inside one eighth consciousness.',
      },
      {
        stepNumber: 3,
        label: 'Amalavijñāna Layering',
        thinkerOrText: 'Paramārtha (Foxing lun / Shiba kong lun)',
        claim: 'Distinguishes the conditioned eighth ālaya (dissolved at liberation) from a ninth stainless consciousness (amalavijñāna = tathatā).',
        transitionWhy: 'Set the stage for a cleaner unified architecture eliminating a separate ninth entity.',
      },
      {
        stepNumber: 4,
        label: 'One Mind, Two Gateways',
        thinkerOrText: 'Dasheng Qixinlun (Awakening of Faith, T1666)',
        claim: 'Subsumes Thusness (zhenru) and Ālaya-arising-and-ceasing (shengmie) as two non-dual gateways of One Mind interacting via mutual perfuming (xunxi).',
        transitionWhy: 'Became the shared metaphysical grammar of Tiantai, Huayan, Chan, and Japanese hongaku traditions.',
      },
    ],
  },
  {
    id: 'chain-12-svatantrika-ascent',
    title: 'The Nālandā Synthesis: Bhāviveka → Jñānagarbha → Śāntarakṣita → Kamalaśīla',
    subfield: 'santarakshita-yogacara-svatantrika',
    arcSummary:
      'Maps the dialectical evolution of Svātantrika–Madhyamaka from Bhāviveka’s external-object conventionalism to Śāntarakṣita’s Yogācāra–Madhyamaka hierarchy and Kamalaśīla’s logical-contemplative completion.',
    synthesisTakeaway:
      'Śāntarakṣita did not dilute Madhyamaka with Yogācāra; he ranked Yogācāra above atomic realism conventionally so Madhyamaka could deconstruct reality completely.',
    linkedConceptIds: [
      'jnanagarbha-satyadvayavibhanga',
      'santarakshita-two-truths-hierarchy',
      'ekanevaviyoga-argument',
      'satyakara-alikakara-dilemma',
      'kamalasila-madhyamakaloka',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Sautrāntika–Svātantrika Foundation',
        thinkerOrText: 'Bhāviveka (Prajñāpradīpa / Madhyamakahṛdaya)',
        claim: 'Validates autonomous syllogisms (svatantrānumāna) and retains external-object realism at the conventional level.',
        transitionWhy: 'Exposed Svātantrika to Vasubandhu/Dignāga’s devastating mereological refutation of partless external atoms.',
      },
      {
        stepNumber: 2,
        label: 'Causal Conventionalism',
        thinkerOrText: 'Jñānagarbha (Satyadvayavibhaṅga)',
        claim: 'Integrates Dharmakīrtian causal efficacy (arthakriyā) to divide conventional truth into true (effective) and false (illusory) appearances.',
        transitionWhy: 'Provided the two-truths precision needed for Śāntarakṣita’s upgrade of conventional ontology.',
      },
      {
        stepNumber: 3,
        label: 'Conventional Cittamātra & Ultimate Ekānekaviyoga',
        thinkerOrText: 'Śāntarakṣita (Madhyamakālaṃkāra)',
        claim: 'Refutes atoms via Yogācāra reflexive awareness (svasaṃvedana) conventionally, then refutes Yogācāra itself via "neither one nor many" ultimately.',
        transitionWhy: 'Required defense against both Yogācāra defenders of paratantra ultimacy and anti-analytical meditators.',
      },
      {
        stepNumber: 4,
        label: 'Epistemic & Meditative Completion',
        thinkerOrText: 'Kamalaśīla (Madhyamakāloka & Bhāvanākrama)',
        claim: 'Establishes non-dual mind’s emptiness in Madhyamakāloka and embeds Śāntarakṣita’s two-step ascent into seated vipaśyanā in Bhāvanākrama.',
        transitionWhy: 'Exported the completed Nālandā Yogācāra–Madhyamaka synthesis directly to imperial Tibet.',
      },
    ],
  },
  {
    id: 'chain-12-samye-clash',
    title: 'The Samye Debate & Tibet’s Gradualist Institutionalization',
    subfield: 'kamalasila-bhavanakrama-samye',
    arcSummary:
      'Traces the philosophical and historical trajectory of the 792–794 CE Samye controversy from Moheyan’s Chan teaching at the Tibetan court to Kamalaśīla’s refutation and long-term Tibetan aftermath.',
    synthesisTakeaway:
      'Samye decided whether Tibetan Buddhism would privilege wordless cessation of thought or analytical prajñā wedded to ethical upāya.',
    linkedConceptIds: [
      'samye-debate-historiography',
      'moheyan-wunian-quietism',
      'kamalasila-fire-sticks-bhutapratyaveksa',
      'kamalasila-upaya-prajna-critique',
      'karmasiddhi-and-samye-aftermath',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Chan Simultaneism in Lhasa',
        thinkerOrText: 'Heshang Moheyan (Dunhuang / Samye)',
        claim: 'All conceptualization—virtuous or unvirtuous—clouds mind like white and black clouds; awaken immediately by ceasing ideation (wunian).',
        transitionWhy: 'Alarmed King Trisong Detsen and followers of Śāntarakṣita, who saw monastic ethics and study eroding.',
      },
      {
        stepNumber: 2,
        label: 'Royal Summons of Kamalaśīla',
        thinkerOrText: 'Kamalaśīla (Bhāvanākrama I–III)',
        claim: 'Dissects the difference between privative mental blankness (acintanā) and liberating non-conceptual gnosis born from analytical prajñā.',
        transitionWhy: 'Deployed the Kāśyapaparivarta fire-sticks metaphor to show reason self-transcending into gnosis.',
      },
      {
        stepNumber: 3,
        label: 'Reuniting Upāya and Prajñā',
        thinkerOrText: 'Kamalaśīla (citing Vimalakīrtinirdeśa)',
        claim: 'Wisdom without compassionate skillful means is bondage; abandoning the six pāramitās destroys the Mahāyāna path.',
        transitionWhy: 'Royal decree institutionalized Indian gradualist scholasticism across Tibet (despite Dunhuang Chinese counter-records).',
      },
      {
        stepNumber: 4,
        label: 'Long Shadow in Tibetan Polemics',
        thinkerOrText: 'Sakya Paṇḍita to Tsongkhapa',
        claim: 'Re-deploys "Hva shang’s view" as the touchstone heresy whenever later Kagyu or Nyingma teachers defend non-conceptual direct recognition.',
        transitionWhy: 'Kept the tension between sudden recognition and gradual analysis alive throughout Tibetan history.',
      },
    ],
  },
  {
    id: 'chain-12-critical-buddhism-arc',
    title: 'Critical Buddhism & the Modern Hermeneutic Trial of Tathāgatagarbha',
    subfield: 'critical-buddhism-controversy',
    arcSummary:
      'Follows the twentieth-century reckoning sparked by Komazawa Sōtō Zen scholars Hakamaya and Matsumoto, tracing their accusation of Hindu essentialism and the global philological and philosophical responses it provoked.',
    synthesisTakeaway:
      'Even if Critical Buddhism’s blanket exclusion of Tathāgatagarbha overreaches historically, its structural test against dhātuvāda sharpens how Buddhists read Buddha-nature today.',
    linkedConceptIds: [
      'matsumoto-dhatuvada-critique',
      'hakamaya-hongaku-critique',
      'king-ruegg-rejoinder',
      'stone-gregory-hongaku-nuance',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Ethical Crisis in Modern Sōtō Zen',
        thinkerOrText: '1979 Machida Affair & Sōtō Social Reflection',
        claim: 'Confronts Sōtō institutional complicity in wartime nationalism and Burakumin social discrimination (sabetsu).',
        transitionWhy: 'Prompted scholars to ask whether a doctrinal root—not merely human weakness—enabled quietist complacency.',
      },
      {
        stepNumber: 2,
        label: 'The Dhātuvāda & Topicalism Diagnosis',
        thinkerOrText: 'Matsumoto Shirō & Hakamaya Noriaki (1989)',
        claim: 'Identifies Tathāgatagarbha/hongaku as anti-Buddhist "locus-monism" (dhātuvāda) and anti-rational "topicalism" undermining pratītyasamutpāda and moral critique.',
        transitionWhy: 'Provoked international backlash from Indologists, Buddhologists, and East Asian historians.',
      },
      {
        stepNumber: 3,
        label: 'Non-Substantialist Rejoinders',
        thinkerOrText: 'Sallie B. King, D.S. Ruegg, & Peter Gregory',
        claim: 'Demonstrates that classical Tathāgatagarbha works (RGV, Foxing lun, Laṅkāvatāra) define Buddha-nature via emptiness and relational potential, not an Ātman-substrate.',
        transitionWhy: 'Shifted debate from "authentic vs. heretical" to historically nuanced readings of specific traditions.',
      },
      {
        stepNumber: 4,
        label: 'Plural Historical Reckoning',
        thinkerOrText: 'Jacqueline Stone & Pruning the Bodhi Tree (1997)',
        claim: 'Shows hongaku texts functioned both conservatively and liberatingly in history, warning against Critical Buddhism’s own essentialist canon policing.',
        transitionWhy: 'Reframed Critical Buddhism as a vital modern normative voice rather than an objective historical verdict.',
      },
    ],
  },
  {
    id: 'chain-12-tibetan-rangtong-shentong',
    title: 'Tibetan Reception: From RGV & Śāntarakṣita to Rangtong, Shentong & Mipham',
    subfield: 'critical-buddhism-controversy',
    arcSummary:
      'Traces how Indian Tathāgatagarbha (RGV) and Yogācāra–Svātantrika (Śāntarakṣita) split into Tibet’s great Rangtong vs. Shentong hermeneutic divide before being re-synthesized by Mipham.',
    synthesisTakeaway:
      'The Tibetan Rangtong–Shentong debate proves that the exact same Indian verse (RGV 1.154–155) yields opposite ultimate ontologies depending on whether emptiness or luminosity is taken as primary.',
    linkedConceptIds: [
      'rgv-sunyata-corrective',
      'shentong-vs-rangtong',
      'mipham-santarakshita-synthesis',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Indian Source Ambiguity',
        thinkerOrText: 'Ratnagotravibhāga 1.154–155 & Three Turnings',
        claim: 'Combines apophatic Madhyamaka ("nothing to remove or add") with cataphatic non-emptiness of inseparable Buddha-qualities (aśūnya-garbha).',
        transitionWhy: 'Forced Tibetan translators and systematizers (Ngok Loden Sherab onward) to decide whether RGV is neyārtha or nītārtha.',
      },
      {
        stepNumber: 2,
        label: 'Jonang Shentong Synthesis',
        thinkerOrText: 'Dolpopa Sherab Gyaltsen (1292–1361)',
        claim: 'Declares Third Turning / RGV definitive (nītārtha): conditioned reality is empty of self (rang stong), while ultimate luminous gnosis is empty only of extrinsic stains (gzhan stong).',
        transitionWhy: 'Provoked Gelug refutations charging that an unconditioned, permanent gnosis-substrate revives Sāṃkhya/Vedānta eternalism.',
      },
      {
        stepNumber: 3,
        label: 'Gelug Rangtong Orthodoxy',
        thinkerOrText: 'Tsongkhapa & Gyaltsab Je (Dar ṭīk on RGV)',
        claim: 'Classifies Tathāgatagarbha sūtras as neyārtha: the "radiant core" literally refers to the emptiness of mind’s inherent existence + innate potential for transformation.',
        transitionWhy: 'Left Nyingma and Kagyu lineages seeking a middle path preserving experiential clear-light gnosis without eternalism.',
      },
      {
        stepNumber: 4,
        label: 'Rimé Coalescence',
        thinkerOrText: 'Mipham Gyatso (Commentary on Madhyamakālaṃkāra)',
        claim: 'Fuses Śāntarakṣita’s analytical emptiness (non-affirming negation) with RGV’s non-enumerated clear-light union (gsal stong zung ’jug).',
        transitionWhy: 'Demonstrated the enduring synergy between Suite 12’s two halves: Tathāgatagarbha and Yogācāra–Madhyamaka.',
      },
    ],
  },
];

export const addedArguments: ArgumentReconstruction[] = [
  {
    id: 'arg-12-adventitious-stains',
    title: 'Argument from the Adventitiousness of Afflictions (Āgantuka-kleśa)',
    subfield: 'prabhasvaracitta-and-early-tgs',
    proponent: 'AN 1.49–52 / Dharmakīrti (PV 2.207–211) / Ratnagotravibhāga 1.55–66',
    sourceWork: 'Ratnagotravibhāga 1.55–66; Pramāṇavārttika 2.207–211',
    premises: [
      'P1: Every mental affliction (rāga, dveṣa, moha) arises causally from cognitive error (viparyāsa—apprehending permanence/self where none exists).',
      'P2: The fundamental capacity of awareness (prabhāsvaracitta) does not require error in order to cognize reality; seeing things as they are directly contradicts and undermines error.',
      'P3: Whatever depends on removable error is adventitious (āgantuka), whereas insight aligned with reality (bhūtakoṭi) cannot be refuted by truth.',
    ],
    bridgeRule: 'Epistemic Asymmetry Principle: Truth-aligned cognition weakens error-dependent habits irreversibly, whereas error cannot permanently alter truth-capacity.',
    conclusion: 'Therefore, mind’s natural luminosity is structurally indestructible, and afflictions are contingently removable—making full liberation rationally possible.',
    steelmanVersion:
      'Even without positing an eternal soul-substance, one can prove liberation’s possibility because ignorance requires misperception while wisdom requires seeing reality; sustained reality-testing starves delusion without harming awareness.',
    classicObjection:
      'Sarvāstivāda Vaibhāṣikas object: if mind and greed arise together in the same instant, how can that mind-moment be called "intrinsically luminous" rather than genuinely defiled?',
    counterReply:
      'Calling awareness luminous does not deny that a present conditioned moment is tainted by greed; it denies that greed belongs to the invariant essence of knowing itself, just as a poisoned cup of water remains H2O in its solvent nature.',
    seminarDebateMove:
      'Invoke Dharmakīrti’s PV 2.208 alongside RGV 1.55 so realists cannot dismiss luminous mind as mere devotional metaphor.',
    teachingAnalogy:
      'Clouds can darken a noon sky completely, yet clouds have no power to turn the sun into a lump of coal—disperse the clouds and light shines automatically.',
  },
  {
    id: 'arg-12-srimala-gunaparamita',
    title: 'Śrīmālādevī’s Corrective Argument for the Four Guṇapāramitās',
    subfield: 'srimaladevi-and-ekayana',
    proponent: 'Queen Śrīmālā / Mahāparinirvāṇa Sūtra',
    sourceWork: 'Śrīmālādevīsiṃhanādasūtra (Ch. 8–9)',
    premises: [
      'P1: Ordinary worldlings fall into four perverted views (viparyāsas) by attributing permanence, bliss, self, and purity to the five conditioned aggregates (saṃsāra).',
      'P2: Śrāvakas counteract this by seeing conditioned things as impermanent, suffering, non-self, and impure—yet if they stop there, they project sheer negation even onto Nirvāṇa/Dharmakāya.',
      'P3: Dharmakāya is unconditioned (asaṃskṛta), free from suffering, autonomous from karmic compulsion, and devoid of adventitious stains.',
    ],
    bridgeRule: 'Soteriological Inversion Rule: Predicates false when applied to conditioned saṃsāra (nitya, sukha, ātman, śubha) become valid corrective descriptors when applied exclusively to unconditioned Dharmakāya.',
    conclusion: 'Therefore, teaching the four guṇapāramitās of Dharmakāya does not violate anātman; it completes the Middle Way by blocking both saṃsāric reification and nirvāṇic nihilism.',
    steelmanVersion:
      'In both the Śrīmālādevī and Mahāparinirvāṇa sūtras, calling Nirvāṇa "ātman" and "nitya" is explicitly semantic therapy against mistaking liberation for lifeless extinction, strictly prohibited from being applied back onto the five skandhas.',
    classicObjection:
      'Early Nikāya / Abhidharma critics object: the Buddha declared "sabbe dhammā anattā" (all dharmas—conditioned AND unconditioned Nirvāṇa—are non-self!), so calling Dharmakāya "ātman" directly contradicts Buddhavacana.',
    counterReply:
      'In the Mahāparinirvāṇa Sūtra, "ātman" in the guṇapāramitā triad is glossed not as a personal ego-substance (pudgala/jīva) possessing attributes, but as *aiśvarya* (unobstructed sovereignty over saṃsāra) and non-dependency—precisely the freedom that conditioned aggregates lack.',
    seminarDebateMove:
      'Ask the critic: "Do you deny that Nirvāṇa is bliss (paramaṃ sukhaṃ, Dhp 204) and deathless (amata)?" Once they concede bliss and deathlessness in Nirvāṇa, Queen Śrīmālā shows that guṇapāramitā extends the exact same grammar.',
    teachingAnalogy:
      'Saying "medicine is healthy" after warning "poison is deadly" does not contradict your warning about poison—it distinguishes the cure from the toxin.',
  },
  {
    id: 'arg-12-rgv-three-reasons',
    title: 'The Ratnagotravibhāga’s Threefold Proof of Universal Tathāgatagarbha',
    subfield: 'ratnagotravibhaga-systematics',
    proponent: 'Maitreya / Sāramati (Ratnagotravibhāga)',
    sourceWork: 'Ratnagotravibhāga 1.27–28',
    premises: [
      'P1: Because the Buddha’s Dharmakāya (wisdom-body) radiates universally without spatial or personal boundary, no sentient being lies outside its pervasion.',
      'P2: Because ultimate Thusness (tathatā) is non-dual and indivisible, the ultimate nature of a sentient being’s mind cannot differ in kind from the ultimate nature of a Buddha.',
      'P3: Because every sentient being possesses the innate spiritual lineage (gotra) capable of developing into awakening when conditions mature, awakening is never impossible.',
    ],
    bridgeRule: 'Disjunctive Completeness of Grounds: Universal Dharmakāya-presence, non-differentiated Thusness, and universal causal potential jointly establish Buddha-nature across all ontologies.',
    conclusion: 'Therefore, all sentient beings without exception always possess the Tathāgatagarbha.',
    steelmanVersion:
      'Even if a strict Madhyamaka rejects spatial "pervasion" metaphors in P1, P2 (non-difference of emptiness/tathatā) and P3 (universal transformability/gotra) independently secure universal Buddha-nature.',
    classicObjection:
      'Xuanzang’s Faxiang Yogācāra objects: if all beings had innate Buddha-gotra (P3), why do sūtras like the Saṃdhinirmocana and Laṅkāvatāra teach five distinct gotras including beings completely lacking awakened seeds (agotra / icchantika)?',
    counterReply:
      'The RGV (following Śrīmālādevī and Mahāparinirvāṇa) treats five-gotra exclusion as provisional (*neyārtha*) pedagogy intended to warn against laziness, whereas universal gotra is definitive (*nītārtha*) because *tathatā* cannot be partitioned into saved and permanently damned essences.',
    seminarDebateMove:
      'Show how the three premises correspond to three levels of reader receptivity: devotional/cosmic (P1), Madhyamaka/apophatic (P2), and psychological/causal (P3).',
    teachingAnalogy:
      'Gold exists everywhere in an empire’s mines in three ways: the king’s sovereignty covers all mines (P1), the chemical element of gold is identical everywhere (P2), and raw ore can be smelted into coin (P3).',
  },
  {
    id: 'arg-12-qixinlun-perfuming',
    title: 'Awakening of Faith Argument for Internal Perfuming by Thusness (Xunxi)',
    subfield: 'lankavatara-and-awakening-of-faith',
    proponent: 'Author of Dasheng Qixinlun (trad. Aśvaghoṣa)',
    sourceWork: 'Dasheng Qixinlun (T1666)',
    premises: [
      'P1: If sentient beings’ minds consisted purely of beginningless defiled karmic seeds (ignorance) without any intrinsic resonance with Thusness, no internal aspiration to reject saṃsāra and seek nirvāṇa could ever arise.',
      'P2: External teachings (Buddhas preaching Dharma) alone cannot explain why beings respond internally to awakening, just as a deaf ear cannot respond to music without an auditory capacity.',
      'P3: Within the One Mind, Mind as Thusness and Mind as Arising-and-Ceasing are non-dual, allowing Thusness to exert an internal perfuming influence (xunxi) upon ignorance.',
    ],
    bridgeRule: 'Sufficient Soteriological Condition: Liberation requires an internal resonance between conditioned delusion and unconditioned Thusness.',
    conclusion: 'Therefore, Thusness actively perfumes ignorance from within (benjue sparking shijue), making awakening both internally motivated and universally attainable.',
    steelmanVersion:
      'Without an innate soteriological attraction toward clarity inside the mind-stream itself, hearing external Dharma would be like lecturing a stone—external words only work because they awaken an internal capacity already leaning toward truth.',
    classicObjection:
      'Xuanzang and Kuiji (Cheng weishi lun) object: Thusness (tathatā) is unconditioned (asaṃskṛta) and immutable; positing that it "perfumes" or causally interacts with ignorance violates the fundamental Buddhist law that only conditioned moment-to-moment seeds (bīja) exert causal efficacy!',
    counterReply:
      'Huayan masters (Fazang) reply: Thusness does not act like a mechanical billiard ball colliding with ignorance; its "perfuming" is *dominant-condition resonance* (adhipati-pratyaya)—like a clean mirror silently enabling reflections to show their distortion—capturing the *suiyuan* (condition-responsive) dynamism of emptiness.',
    seminarDebateMove:
      'Frame this as the deepest philosophical fault line in Tang Chinese Buddhism: Faxiang’s strict causal purity (*unconditioned cannot cause*) vs. Qixinlun/Huayan’s non-dual resonance (*tathatā according with conditions*).',
    teachingAnalogy:
      'A tuning fork (external Dharma) only makes a second fork hum if the second fork already possesses the innate metallic resonance (internal perfuming of Thusness).',
  },
  {
    id: 'arg-12-santarakshita-atoms',
    title: 'Śāntarakṣita’s Mereological Refutation of External Atoms (MA vv. 11–15)',
    subfield: 'santarakshita-yogacara-svatantrika',
    proponent: 'Śāntarakṣita & Vasubandhu',
    sourceWork: 'Madhyamakālaṃkāra vv. 11–15; Tattvasaṃgraha (Bahirarthaparīkṣā)',
    premises: [
      'P1: For external matter to exist independently of consciousness, macroscopic objects must reduce either to indivisible partless atoms (paramāṇu) or to infinitely divisible extension.',
      'P2: If an atom is partless, then when surrounded by six neighbors (north, south, east, west, top, bottom), either (a) all six neighbors touch the exact same dimensionless point—causing the entire universe to collapse into a single atom’s size—or (b) the central atom faces each neighbor on a distinct side, proving it has six parts and is not indivisible.',
      'P3: If matter is infinitely divisible without foundational parts, macroscopic wholes lack any real constituent basis.',
    ],
    bridgeRule: 'Spatial Conjunction Dilemma: Spatial aggregation requires directional facing (digbhāgabheda), which contradicts strict partlessness.',
    conclusion: 'Therefore, external partless atoms are incoherent even conventionally, leaving Yogācāra non-dual cognition (cittamātra) as the superior conventional ontology.',
    steelmanVersion:
      'Śāntarakṣita follows Vasubandhu’s Viṃśatikā to clear the ground conventionally: before asking whether reality is empty *ultimately*, we can already prove by spatial geometry that naive external-brick realism fails *conventionally*.',
    classicObjection:
      'Vaibhāṣika / Nyāya-Vaiśeṣika realists reply: atoms do not actually touch one another; they cluster across microscopic empty intervals (nirantara / sāntara) held together by wind or divine/karmic forces, avoiding six-sided contact!',
    counterReply:
      'Śāntarakṣita rejoins: even with empty gaps between them, an atom must have a side facing the eastern gap and a different side facing the western gap—otherwise the eastern and western gaps would coincide! Spatial orientation itself entails parts.',
    seminarDebateMove:
      'Note that this exact argument equips Śāntarakṣita to surpass Bhāviveka: Bhāviveka accepted external objects conventionally; Śāntarakṣita uses Vasubandhu’s atom-refutation to upgrade conventional Madhyamaka to Yogācāra.',
    teachingAnalogy:
      'Try to stack seven perfectly dimensionless geometric points like dice: either they all merge into one invisible dot, or each central die needs six distinct faces—meaning it isn’t dimensionless after all.',
  },
  {
    id: 'arg-12-ekanevaviyoga',
    title: 'The Master Argument: Neither One Nor Many (Ekānekaviyoga, MA v. 1)',
    subfield: 'santarakshita-yogacara-svatantrika',
    proponent: 'Śāntarakṣita (after Śrīgupta)',
    sourceWork: 'Madhyamakālaṃkāra v. 1 & Svavṛtti',
    premises: [
      'P1: Any entity possessing intrinsic, independent nature (svabhāva) must possess that nature either as a true singularity (eka—utterly partless, uncompounded unity) or as a true plurality (aneka—a real manifold of true singularities).',
      'P2: Nothing posited by Buddhist or non-Buddhist systems—neither space, Īśvara, Ātman, atoms, nor even non-dual Yogācāra mind with variegated appearances—can withstand analysis as a true partless unity.',
      'P3: Because any true plurality presupposes true singularities as its constitutive units (just as a forest presupposes trees, and 100 presupposes 1), refuting true unity automatically refutes true plurality.',
    ],
    bridgeRule: 'Exhaustive Dichotomy Rule (Paraspara-parihāra): Unity and plurality exhaust all possible modes of intrinsic existence; lacking both entails niḥsvabhāvatā.',
    conclusion: 'Therefore, all entities—including non-dual consciousness itself—are ultimately without intrinsic nature (niḥsvabhāva), existing dependently like reflections.',
    steelmanVersion:
      'Unlike purely negative paradoxes, ekānekaviyoga is a formally valid Dignāga–Dharmakīrti syllogism using a commonly accepted conventional example (a mirror reflection) to prove emptiness across every possible metaphysical domain simultaneously.',
    classicObjection:
      'Prāsaṅgikas (Candrakīrti / Tsongkhapa) object: an autonomous Svātantrika syllogism requires both disputants to share the subject-locus (dharmin), yet a realist grasps entities as *inherently* present while a Madhyamaka sees them as *empty*, so no shared dharmin exists!',
    counterReply:
      'Kamalaśīla (Madhyamakāloka) replies: the shared dharmin is simply the *unexamined conventional appearance* (e.g., "this sound" or "this perceptual cognition") prior to metaphysical interpretation—just as two people arguing whether a distant mirage is water agree on "that shimmering patch ahead."',
    seminarDebateMove:
      'Show why ekānekaviyoga is uniquely powerful in Comparative Philosophy: it refutes physicalism (atoms), Cartesianism (partless soul), theism (partless God), AND classical idealism (partless mind) with a single structural dilemma.',
    teachingAnalogy:
      'If there is no such thing as a genuine one-dollar coin anywhere in the world, there cannot be a genuine hundred-dollar bill either—collapse "one" and "many" collapses automatically.',
  },
  {
    id: 'arg-12-satyakara-alikakara',
    title: 'Śāntarakṣita’s Dilemma Against Ultimate Yogācāra (Satyākāra vs. Alīkākāra)',
    subfield: 'santarakshita-yogacara-svatantrika',
    proponent: 'Śāntarakṣita',
    sourceWork: 'Madhyamakālaṃkāra vv. 46–60',
    premises: [
      'P1: Suppose, as Yogācāra claims, that non-dual reflexive consciousness (paratantra) ultimately exists with intrinsic nature (svabhāva).',
      'P2: In a single visual experience of a multicolored mosaic (blue, yellow, white), either those diverse phenomenal aspects (ākāra) are real intrinsic features of the one consciousness (Satyākāra), or they are utterly unreal false projections upon a featureless awareness (Alīkākāra).',
      'P3: If Satyākāra holds, one indivisible consciousness must simultaneously BE many mutually distinct colors (violating unity), or else all colors collapse into one undifferentiated awareness (contradicting experience).',
      'P4: If Alīkākāra holds, an utterly unreal, non-existent aspect cannot possess vivid experiential clarity or causal efficacy, nor can a featureless awareness relate coherently to multiple unreal images.',
    ],
    bridgeRule: 'Exhaustive Dilemma + Ekānekaviyoga: Whether perceptual appearances are real or unreal inside consciousness, ultimate mind fails the unity-or-plurality test.',
    conclusion: 'Therefore, Yogācāra cittamātra cannot stand as ultimate truth; it is valid only as a provisional conventional stepping-stone to Madhyamaka emptiness.',
    steelmanVersion:
      'Śāntarakṣita defeats Yogācāra on its home turf—phenomenology of unified variegated perception—showing that even if external matter is eliminated, the "one awareness / many appearances" problem inside mind remains fatally unresolved if consciousness has svabhāva.',
    classicObjection:
      'Ratnākaraśānti (later Alīkākāra defender) replies: the variegated colors do NOT belong to ultimate awareness; they are pure illusory error-appearances (bhrānti) generated by beginningless vāsanās while luminous awareness itself stays utterly non-dual and singular!',
    counterReply:
      'Kamalaśīla (Madhyamakāloka) rejoins: if those illusory colors are truly *experienced* right now, they cannot be utterly non-existent like a rabbit’s horn; yet if they exist dependently alongside awareness, then awareness depends on conditions and fails ultimate svabhāva either way.',
    seminarDebateMove:
      'Compare this directly to Kant’s or Husserl’s "unity of apperception vs. manifold of intuition" puzzle—Śāntarakṣita turns that phenomenal manifold into a razor against mental substance.',
    teachingAnalogy:
      'A single movie screen showing ten bright actors: either the screen itself splits into ten colors (losing its white unity) or the colors aren’t really on the screen (leaving unexplained how you see them).',
  },
  {
    id: 'arg-12-kamalasila-bhutapratyaveksa',
    title: 'Kamalaśīla’s Refutation of Quietist No-Thought (Amanasikāra / Acintanā)',
    subfield: 'kamalasila-bhavanakrama-samye',
    proponent: 'Kamalaśīla',
    sourceWork: 'Bhāvanākrama III (Samye Debate dossier)',
    premises: [
      'P1: Conceptual misconceptions (grāhya-grāhaka reification) are rooted in beginningless cognitive error—apprehending illusory things as inherently real.',
      'P2: Merely suspending conceptual attention (acintanā / wunian) suppresses surface thoughts temporarily without examining or refuting the underlying false belief in svabhāva—just like fainting, deep sleep, or non-Buddhist asaṃjñi-samāpatti.',
      'P3: Only analytical investigation of emptiness (bhūtapratyavekṣā) directly contradicts and uproots the root belief in inherent existence, naturally self-extinguishing into non-conceptual gnosis (nirvikalpa-jñāna).',
    ],
    bridgeRule: 'Diagnostic Distinction: Privative absence of thought (blankness) ≠ Positive cognitive wisdom (insight into emptiness).',
    conclusion: 'Therefore, Heshang Moheyan’s blank cessation of all ideation cannot produce liberation; analytical prajñā is the indispensable cause of non-conceptual awakening.',
    steelmanVersion:
      'Turning off a television screen does not fix a broken antenna; similarly, blanking out mental chatter leaves subconscious reification intact, whereas rigorous analytical insight dissolves the illusion permanently.',
    classicObjection:
      'Moheyan (in Dunhuang P.ch. 4646) counters: analytical investigation IS itself a conceptual construction (vikalpa); using thought to destroy thought is like trying to wash blood with blood—true non-conceptuality must drop conceptualization immediately!',
    counterReply:
      'Kamalaśīla cites the Kāśyapaparivarta fire-sticks simile: rubbing two wooden sticks together generates a fire that burns up both sticks completely! Conceptual analysis (bhūtapratyavekṣā) is the friction that ignites non-conceptual wisdom (nirvikalpa-jñāna), which then consumes conceptual fabrication itself.',
    seminarDebateMove:
      'Point out that Kamalaśīla’s critique also guards modern mindfulness against "cognitive bypass"—mistaking dull spacing-out or calm blankness for liberating insight.',
    teachingAnalogy:
      'Two dry sticks rubbed together spark a flame that reduces both sticks to ash—using conceptual analysis to burn up conceptual delusion.',
  },
  {
    id: 'arg-12-king-vs-matsumoto',
    title: 'Critical Buddhism vs. Non-Substantialist Rejoinder (Matsumoto vs. King)',
    subfield: 'critical-buddhism-controversy',
    proponent: 'Sallie B. King (rejoining Matsumoto Shirō)',
    sourceWork: 'Sallie B. King, Buddha Nature (1991) & Pruning the Bodhi Tree (1997)',
    premises: [
      'P1: Matsumoto defines dhātuvāda as a monistic ontology where a singular, unchanging, non-dependent substratum (locus) generates plural, derivative phenomena (super-locus)—like Vedāntic Brahman.',
      'P2: In primary Indian and Chinese Tathāgatagarbha treatises (Ratnagotravibhāga 1.154–155, Paramārtha’s Foxing lun), Buddha-nature is explicitly identified with *tathatā* (Thusness) and *śūnyatā* (emptiness of inherent existence)—NOT with an independent creator-substrate.',
      'P3: Furthermore, "buddhadhātu" functions soteriologically as a dynamic *relational potential* (the universal possibility of transformation grounded in dependent origination), not as a static metaphysical entity.',
    ],
    bridgeRule: 'Category Distinction: Soteriological potential / emptiness-grounded possibility ≠ Causal generative substance-monism.',
    conclusion: 'Therefore, Matsumoto’s charge that Tathāgatagarbha is inherently non-Buddhist dhātuvāda collapses Indian and early Chinese Tathāgatagarbha texts into a Vedāntic substance-ontology they explicitly reject.',
    steelmanVersion:
      'Even though later East Asian rhetoric (like certain medieval hongaku formulations) occasionally drifted toward monistic language that deserves Critical Buddhist scrutiny, the core Indian/early-Chinese Tathāgatagarbha doctrine remains thoroughly empty and relational.',
    classicObjection:
      'Matsumoto and Hakamaya counter: if Buddha-nature truly meant nothing more than emptiness and dependent origination, why did Tathāgatagarbha texts invent terms like *dhātu* ("locus"), *aśūnya* ("non-empty"), *nitya* ("permanent"), and *ātman* ("self")—words that inevitably pull practitioners back into essentialism?',
    counterReply:
      'King and Ruegg respond: those cataphatic terms operate as *therapeutic antidotes* (as RGV 1.156–161 explicitly explains) against faintheartedness and nihilistic despair; policing Buddhist history to ban pedagogical cataphasis mistakes grammatical nouns for ontological substances.',
    seminarDebateMove:
      'Split the verdict cleanly in seminar: concede to Matsumoto that *if* someone treats *dhātu* as a cosmic creator-substance, that violates Buddhism—while proving via RGV 1.154 and Foxing lun that classical authors themselves warned against that exact misreading.',
    teachingAnalogy:
      'Calling a seed’s potential to sprout "oak-nature" does not mean a miniature wooden oak tree is hiding inside the acorn; mistaking relational potential for a hidden mini-substance is a grammatical category mistake.',
  },
];

export const addedProtocols: OperationalProtocol[] = [
  {
    id: 'prot-12-garbha-atman-audit',
    title: 'Five-Question Diagnostic: Tathāgatagarbha vs. Tīrthaka Ātman',
    subfield: 'srimaladevi-and-ekayana',
    purpose:
      'Determine immediately whether a passage or contemporary teacher is presenting orthodox Buddhist Tathāgatagarbha or sliding into non-Buddhist Ātman/Vedānta essentialism.',
    steps: [
      {
        phase: '1. Empty/Non-Empty Target Audit',
        operation: 'Verify what is called "empty" (adventitious stains, skandha-reification) vs. "non-empty" (inseparable awakened qualities / capacity).',
        edgeCaseFailure: 'Treating the "non-empty" core as an immutable, thing-like soul-monad occupying the body.',
      },
      {
        phase: '2. Locus of Guṇapāramitās',
        operation: 'Check whether permanence, bliss, self, and purity are restricted strictly to unconditioned Dharmakāya/Nirvāṇa or projected back onto conditioned personality.',
        edgeCaseFailure: 'Claiming "my true eternal Self inside the five aggregates never dies"—which is classic satkāyadṛṣṭi.',
      },
      {
        phase: '3. Pedagogical Upāya Check',
        operation: 'Test against Laṅkāvatāra Ch. 2 and RGV 1.156–161: does the teaching function to cure despair and pride while leading toward emptiness (nirvikalpa)?',
        edgeCaseFailure: 'Claiming Buddha-nature replaces or refutes śūnyatā and pratītyasamutpāda.',
      },
      {
        phase: '4. Transformation Mandate Check',
        operation: 'Verify whether practice, ethical cultivation, and āśrayaparāvṛtti (moving from samalā to nirmalā tathatā) remain indispensable.',
        edgeCaseFailure: 'Antinomian quietism: "Since I am already inherently enlightened, ethics and study are pointless."',
      },
    ],
    workedCase: {
      scenario:
        'A speaker tells a retreat: "Every human has an immortal cosmic spark inside that is identical to Brahman, untouched by karma, so you never actually need to purify greed or study emptiness."',
      diagnosis:
        'Fails Steps 1, 3, and 4: reifies Buddha-nature into a permanent cosmic spark (dhātuvāda/Ātman), pits it against emptiness, and collapses samalā vs. nirmalā purification into antinomian quietism.',
    },
    applyInDebateOrTeaching:
      'Use this 4-step checklist whenever teaching the Śrīmālādevī or Ratnagotravibhāga to students coming from Advaita Vedānta or New Age backgrounds.',
  },
  {
    id: 'prot-12-santarakshita-two-step-razor',
    title: 'Śāntarakṣita’s Two-Step Analytical Ascent Protocol',
    subfield: 'santarakshita-yogacara-svatantrika',
    purpose:
      'Apply Śāntarakṣita’s Madhyamakālaṃkāra method systematically to deconstruct both physical realism and mental absolutism in philosophical debate or analytical meditation.',
    steps: [
      {
        phase: 'Step 1: Refute External Atomism (Conventional Cittamātra)',
        operation: 'Ask whether putative external objects are partless singularities (impossible under spatial conjunction/orientation) or infinite parts (groundless); shift analysis to mind-dependent appearance via sahopalambhaniyama and svasaṃvedana.',
        edgeCaseFailure: 'Stopping here and declaring non-dual mind to be the final, inherently existent absolute.',
      },
      {
        phase: 'Step 2: Apply Satyākāra / Alīkākāra Dilemma to Mind',
        operation: 'Inspect a variegated moment of consciousness: are its multiple appearances (blue, sound, pleasure) identical with one awareness (contradicting unity) or unreal overlays (unexplained appearance)?',
        edgeCaseFailure: 'Exempting "pure awareness" from mereological scrutiny by vague appeal to mystery.',
      },
      {
        phase: 'Step 3: Execute Ekānekaviyoga & Anchor in Pratibimba',
        operation: 'Conclude niḥsvabhāvatā ("neither one nor many") while preserving conventional dependent appearances "like a mirror reflection" (pratibimbavat).',
        edgeCaseFailure: 'Falling into nihilistic denial of conventional ethics and causal efficacy (tathya-saṃvṛti).',
      },
    ],
    workedCase: {
      scenario:
        'A panpsychist or classical idealist argues: "Physical matter reduces to illusions, so fundamental consciousness must be a single, indivisible, intrinsically real substance."',
      diagnosis:
        'Step 1 succeeds against physicalism, but Steps 2–3 dismantle the move to mental substance: ask how an indivisible substance accounts for a single unified perception containing simultaneous diverse qualia without either splitting (many) or failing to explain diversity (one).',
    },
    applyInDebateOrTeaching:
      'This exact sequence mirrors Kamalaśīla’s guided meditation in Bhāvanākrama II—showing how logic and contemplation share one architecture.',
  },
  {
    id: 'prot-12-kamalasila-samadhi-audit',
    title: 'Kamalaśīla’s Diagnostic: Liberating Gnosis vs. Quietist Blankness',
    subfield: 'kamalasila-bhavanakrama-samye',
    purpose:
      'Distinguish authentic Mahāyāna non-conceptual wisdom (nirvikalpa-jñāna) from meditative dullness, suppression of thought (acintanā), or ethical quietism.',
    steps: [
      {
        phase: '1. Preceding Analytic Grounding (Bhūtapratyavekṣā)',
        operation: 'Check whether non-conceptual absorption emerged *after* penetrating insight into the emptiness of subject and object (fire-sticks principle), or by forcibly halting thought.',
        edgeCaseFailure: 'Mistaking mere absence of inner monologue (like deep calm or fainting) for realization of emptiness.',
      },
      {
        phase: '2. Clarity vs. Laya (Sinking) Check',
        operation: 'Evaluate phenomenal vividness: authentic śamatha–vipaśyanā possesses razor-sharp clarity free of mental sinking (laya) and agitation (auddhatya).',
        edgeCaseFailure: 'Confusing drowsy, foggy stillness with peaceful non-duality.',
      },
      {
        phase: '3. Post-Meditation Upāya & Karuṇā Check',
        operation: 'Observe ethical conduct and active compassion after rising from stillness: does realization deepen commitment to the six pāramitās?',
        edgeCaseFailure: 'Using "non-conceptuality" as an excuse to dismiss ethical discipline, generosity, or compassion as "white clouds."',
      },
    ],
    workedCase: {
      scenario:
        'A meditator reports spending two hours in complete mental silence with zero thoughts, yet becomes irritable when interrupted and dismisses moral precepts as "mere conceptual dualism."',
      diagnosis:
        'Fails Steps 1 and 3: the stillness reflects *acintanā* (forced thought-suppression/laya) rather than analytical *bhūtapratyavekṣā*, and severing *upāya* confirms un-uprooted ego-clinging.',
    },
    applyInDebateOrTeaching:
      'Essential for contemporary meditation teachers bridging classical Bhāvanākrama diagnostics with modern mindfulness traps.',
  },
  {
    id: 'prot-12-qixinlun-hermeneutic-map',
    title: 'Awakening of Faith Diagnostic: Reading Yixin Ermen Without Monism',
    subfield: 'lankavatara-and-awakening-of-faith',
    purpose:
      'Parse East Asian "One Mind" (Dasheng Qixinlun) texts accurately without collapsing Thusness and Saṃsāra into either static dualism or crude pantheistic emanationism.',
    steps: [
      {
        phase: '1. Identify the Gateway (Zhenru vs. Shengmie)',
        operation: 'Determine whether a sentence describes Mind as Thusness (unconditioned, beyond language) or Mind as Arising-and-Ceasing (conditioned ālaya interplay).',
        edgeCaseFailure: 'Applying predicates of Mind as Thusness ("no ignorance, no cultivation needed") directly to uncultivated empirical ego.',
      },
      {
        phase: '2. Balance Benjue with Shijue',
        operation: 'Pair every affirmation of inherent enlightenment (benjue) with the temporal stages of actualized enlightenment (shijue) dissolving subtle delusion.',
        edgeCaseFailure: 'Falling into antinomian hongaku complacency that erases the path.',
      },
      {
        phase: '3. Distinguish Ti–Yong from Creator-Creation',
        operation: 'Read water-and-waves as non-dual essence–function (ti–yong), NOT as an anthropomorphic creator manufacturing separate souls.',
        edgeCaseFailure: 'Treating Thusness as a Demiurge pushing waves out by willful fiat.',
      },
    ],
    workedCase: {
      scenario:
        'A reader quotes Awakening of Faith: "Since all dharmas from the beginning are Mind as Thusness, delusion does not exist—why practice precepts?"',
      diagnosis:
        'Commits Step 1 & Step 2 errors: conflates the Gateway of Thusness with the Gateway of Arising-and-Ceasing and suppresses shijue (actualized awakening) under one-sided benjue.',
    },
    applyInDebateOrTeaching:
      'Clarifies Tang–Song Chan and Huayan texts for students who struggle with sudden vs. gradual paradoxes.',
  },
  {
    id: 'prot-12-critical-buddhism-audit',
    title: 'Critical Buddhism Stress-Test for Contemporary Buddha-Nature Claims',
    subfield: 'critical-buddhism-controversy',
    purpose:
      'Test any philosophical or socio-ethical claim grounded in Tathāgatagarbha against both Matsumoto’s dhātuvāda check and Hakamaya’s ethical-critical check.',
    steps: [
      {
        phase: '1. Dhātuvāda Structural Check (Matsumoto)',
        operation: 'Map whether the claim posits an independent, non-dependent generative substratum (L → S) or describes dependent relational potential grounded in śūnyatā.',
        edgeCaseFailure: 'Smuggling Vedāntic substance-monism beneath Buddhist terminology.',
      },
      {
        phase: '2. Critical Reason & Language Check (Hakamaya)',
        operation: 'Check whether the teaching honors rational discernment (dharma-vicaya) and textual accountability rather than anti-intellectual anti-rationalism.',
        edgeCaseFailure: 'Silencing legitimate philosophical questions with "words cannot touch it, just sit."',
      },
      {
        phase: '3. Social-Justice & Non-Discrimination Check',
        operation: 'Verify that innate Buddha-nature fosters active critique of oppression and caste/social injustice—never fatalistic acceptance of the status quo.',
        edgeCaseFailure: 'Invoking "all things as they are are already Buddha" to excuse structural harm or nationalism.',
      },
    ],
    workedCase: {
      scenario:
        'An apologist argues that because all beings and institutions express Original Enlightenment (hongaku), social hierarchy reflects cosmic harmony and protesting injustice is "dualistic attachment."',
      diagnosis:
        'Fails Step 3 (and Step 2) decisively: Hakamaya’s topicalism warning is completely vindicated here—innate Buddha-nature must empower compassionate critique of suffering, never quietist defense of oppression.',
    },
    applyInDebateOrTeaching:
      'Turns the Critical Buddhism debate into a constructive ethical filter for modern engaged Buddhism and Zen communities.',
  },
];

export const addedWisdom: string[] = [
  'AN 1.49–52 does not posit an eternal soul inside the skull; it declares that delusion is an uninvited guest (āgantuka), not the host of awareness.',
  'In the nine similes of the Tathāgatagarbha Sūtra, gold in filth is already pure—yet the sprout in the seed still needs soil, water, and time.',
  'Queen Śrīmālā’s golden rule: Buddha-nature is empty (śūnya) of every stain that can leave, and non-empty (aśūnya) of every Buddha-quality that cannot.',
  'The four guṇapāramitās (permanence, bliss, self, purity) are medicine strictly for unconditioned Dharmakāya; swallow them inside saṃsāra and they turn into the four viparyāsas.',
  'Daosheng defended the awakening of icchantikas by pure philosophical consistency at Lushan before Dharmakṣema’s forty-fascicle sūtra ever arrived to prove him right.',
  'In the Ratnagotravibhāga, samalā tathatā and nirmalā tathatā are one and the same sky—first behind storm clouds, then in open daylight.',
  'RGV 1.154 guards the entire tradition against substantialism: nothing is subtracted from reality, nothing is glued onto it; seeing truly IS liberation.',
  'Why teach Buddha-nature after Emptiness? RGV 1.156 answers clinically: to cure despair, contempt for others, false despair over faults, denial of virtues, and self-cherishing.',
  'Laṅkāvatāra Ch. 2 disarms critics fifteen centuries early: "Tathāgatagarbha is NOT the heretics’ Ātman—it is emptiness dressed in reassuring speech for those afraid of non-self."',
  'Awakening of Faith’s One Mind, Two Gateways refuses to divide reality into two substances: wetness (Thusness) and waves (Arising-and-Ceasing) share one ocean.',
  'Benjue without shijue breeds antinomian laziness; shijue without benjue breeds hopeless striving—full awakening discovers that temporal insight unveils timeless capacity.',
  'Xuanzang and Fazang split over one razor-sharp question: can unconditioned Thusness actively perfume conditioned minds, or do only conditioned pure seeds trigger change?',
  'Śāntarakṣita’s two-stage rocket (MA v. 92): ride Yogācāra cittamātra to escape the gravity of external-atom realism, then jettison even non-dual mind via Madhyamaka.',
  'Ekānekaviyoga works like dismantling currency: prove there are no genuine one-dollar coins, and every hundred-dollar pile vanishes automatically.',
  'Satyākāra vs. Alīkākāra catches Yogācāra in an inescapable mirror: either one mind splits into many real colors, or unreal colors explain nothing.',
  'At Samye, Moheyan feared that even white clouds of virtue obscure the sun; Kamalaśīla replied that analytical prajñā is the fire-sticks’ friction that consumes conceptualization itself.',
  'Critical Buddhism asks the sharpest modern mirror-question: when we say "Dhātu," are we pointing to relational emptiness—or smuggling Brahman back in through the Zen temple gate?',
];

export const teachingScripts: TeachingScript[] = [
  {
    id: 'ts-12-luminosity',
    topic: 'How Mind Can Be "Naturally Radiant" Without Being an Eternal Soul',
    subfield: 'prabhasvaracitta-and-early-tgs',
    noviceExplanation:
      'Imagine a clear glass of water stirred up with mud. The mud is really clouding your view right now, yet muddiness isn’t what water is made of—let the dirt settle or filter it out, and clarity returns. Early Buddhism calls mind "naturally radiant" in that exact sense: greed and hatred are passing storms, not mind’s permanent essence.',
    expertDefense:
      'From AN 1.49–52 through Mahāsāṃghika *prakṛtiprabhāsvaracitta* and Dharmakīrti’s *Pramāṇavārttika* 2.207–211, luminosity marks an *epistemic asymmetry*, not a static ontological substratum: error-dependent afflictions lack truth-grounding and collapse under insight, whereas awareness’s capacity to reflect reality persists across moments without requiring an immutable *ātman*.',
    socraticSequence: [
      'When anger fades after an argument, did your basic capacity to be aware vanish along with the anger, or did awareness outlast the emotion?',
      'If anger were the intrinsic nature of awareness, could anyone ever cultivate patience or attain freedom from anger?',
      'Does saying "anger is adventitious to awareness" require positing a permanent, unchanging ghost inside the brain—or simply noticing that cognitive distortion is causally contingent?',
    ],
    memorableAnalogy: 'A mountain stream temporarily clouded by storm-silt: silt is real as an obstruction, yet clarity is the baseline physics of water.',
    commonAudienceTrap: 'Equating *pabhassara citta* with an eternal, non-dependent Hindu *Ātman* or Cartesian soul.',
  },
  {
    id: 'ts-12-srimala-gunaparamita',
    topic: 'Why Śrīmālādevī Calls Nirvāṇa "Self, Permanence, Bliss, and Purity"',
    subfield: 'srimaladevi-and-ekayana',
    noviceExplanation:
      'In ordinary life, we cling to shaky relationships, bodies, and moods pretending they are permanent, pure, blissful, and our "true self"—and that causes suffering. Queen Śrīmālā flips the spotlight: stop hunting for permanence inside temporary things; true freedom (Dharmakāya) alone deserves those four words, precisely because it is free from every worldly trap.',
    expertDefense:
      'Queen Śrīmālā’s *guṇapāramitās* operate within a strictly bifurcated ontology (*śūnya-garbha* vs. *aśūnya-garbha*): the five *skandhas* remain unconditionally *anitya, duḥkha, anātman, aśubha*, while *nitya, sukha, ātman* (glossed in Mahāparinirvāṇa as *aiśvarya*/sovereignty), and *śubha* function as therapeutic counter-predicates exclusively for the unconditioned Dharmakāya, blocking nihilistic *ucchedavāda*.',
    socraticSequence: [
      'Why do early Buddhist teachings call conditioned things impermanent, suffering, and non-self—is the target of critique conditioned life or Nirvāṇa itself?',
      'If a practitioner decides Nirvāṇa is simply cold blank annihilation, what motivates them to pursue the Bodhisattva path?',
      'How does restricting "permanence, bliss, self-sovereignty, and purity" strictly to unconditioned Dharmakāya protect anātman in saṃsāra while preventing nihilism about liberation?',
    ],
    memorableAnalogy: 'A doctor warning "do not drink seawater for hydration" while pointing toward a fresh mountain spring.',
    commonAudienceTrap: 'Quoting the Mahāparinirvāṇa Sūtra’s "True Self" out of context as proof that Mahāyāna abandoned *anātman* and embraced Upaniṣadic *Ātman*.',
  },
  {
    id: 'ts-12-rgv-systematics',
    topic: 'If Everyone Already Has Buddha-Nature, Why Practice Meditation?',
    subfield: 'ratnagotravibhaga-systematics',
    noviceExplanation:
      'Having unrefined gold ore buried under your backyard doesn’t pay your bills until you dig it up, smelt it, and stamp it into coins! The Ratnagotravibhāga calls buried ore "stained Thusness" (tathāgatagarbha) and refined gold "stainless Thusness" (Dharmakāya). You don’t meditate to invent gold from scratch—you meditate to clear away the dirt covering it.',
    expertDefense:
      'RGV resolves the paradox through three structural pairs: (1) *samalā tathatā* vs. *nirmalā tathatā* (identical in essence, distinct via adventitious stains removed at *āśrayaparāvṛtti*), (2) *prakṛtistha-gotra* (innate ground yielding Dharmakāya) vs. *samudānīta-gotra* (cultivated virtues required to manifest Sambhogakāya and Nirmāṇakāya), and (3) RGV 1.154’s Madhyamaka safeguard (*nāpaneyam ataḥ kiñcit*).',
    socraticSequence: [
      'When a sculptor chisels a statue out of marble, or a refiner smelts gold from ore, is the gold newly manufactured or newly uncovered?',
      'What happens if a student assumes "innate Buddha-nature" means ethical discipline and meditation are unnecessary (ignoring *samudānīta-gotra*)?',
      'Conversely, what happens if a student thinks enlightenment must be built purely out of defiled mental bricks (*RGV* 1.156’s faintheartedness trap)?',
    ],
    memorableAnalogy: 'Gold ore in mud (*samalā*) vs. minted royal gold (*nirmalā*)—plus the mining labor (*samudānīta-gotra*) needed to circulate it.',
    commonAudienceTrap: 'Collapsing potential (*gotra*) into already-actualized fruition (ignoring the need for *āśrayaparāvṛtti* and the Form Bodies).',
  },
  {
    id: 'ts-12-qixinlun-one-mind',
    topic: 'One Mind, Two Gateways: How Water and Waves Explain Awakening of Faith',
    subfield: 'lankavatara-and-awakening-of-faith',
    noviceExplanation:
      'Think of the ocean on a windy day: there is the calm wetness of water, and there are towering rolling waves. Are water and waves two separate things? No—every wave is 100% water! The Awakening of Faith uses that image for your own mind: "Thusness" is the ocean’s calm wetness; "Arising-and-Ceasing" (ālayavijñāna) is the wave-motion stirred by ignorance. Waking up doesn’t destroy the ocean—it calms the wind of delusion.',
    expertDefense:
      'The *Dasheng Qixinlun* bridges the Laṅkāvatāra’s unresolved fusion of conditioned *ālayavijñāna* and unconditioned *tathāgatagarbha* via *yixin ermen*: *xin zhenru men* (unconditioned essence, *ti*) and *xin shengmie men* (conditioned dynamic function, *yong*, housing *benjue* and *bujue*). Through bidirectional *xunxi* (*vāsanā*), Thusness resonates internally inside ignorance to spark *shijue*, culminating in realizing *shijue ≡ benjue*.',
    socraticSequence: [
      'If a storm-driven wave calms down into flat water, did the H2O disappear—or only the agitated shape?',
      'Why does the Awakening of Faith insist on BOTH *benjue* (original enlightenment) and *shijue* (actualized enlightenment) rather than one alone?',
      'Why did Xuanzang’s Faxiang school criticize the Qixinlun’s claim that unconditioned Thusness actively "perfumes" conditioned ignorance?',
    ],
    memorableAnalogy: 'Water (wetness = Thusness) and waves (billowing form = Arising-and-Ceasing driven by wind of ignorance).',
    commonAudienceTrap: 'Reading "One Mind" as an external cosmic creator deity generating the physical universe out of thin air.',
  },
  {
    id: 'ts-12-santarakshita-synthesis',
    topic: 'Śāntarakṣita’s Two-Stage Rocket: Yogācāra First, Madhyamaka Last',
    subfield: 'santarakshita-yogacara-svatantrika',
    noviceExplanation:
      'To launch a satellite into deep space, a rocket uses two stages: the first booster lifts you free of Earth’s gravity, and then detaches so the second stage reaches orbit. Śāntarakṣita uses Yogācāra ("mind-only") as Stage 1 to break free from naive belief in tiny solid physical bricks—and then uses Madhyamaka ("neither one nor many") as Stage 2 to dissolve even the idea of a solid, self-existing mind.',
    expertDefense:
      'In *Madhyamakālaṃkāra* vv. 1, 11–21, 46–60, and 91–93, Śāntarakṣita outflanks both Vaibhāṣika/Bhāviveka atomism (showing partless *paramāṇus* collapse under spatial conjunction) and Yogācāra absolutism (showing variegated perception traps *paratantra* in the *Satyākāra/Alīkākāra* dilemma under *ekānekaviyoga*), preserving *svasaṃvedana* only conventionally.',
    socraticSequence: [
      'Why did Śāntarakṣita reject Bhāviveka’s willingness to keep external atoms at the conventional level?',
      'Suppose we accept Yogācāra’s move and say "there are only mental appearances inside one awareness"—what happens when we inspect a single perception containing blue, red, and round all at once?',
      'If neither external bricks nor an internal solid awareness withstands the "one or many" test, what kind of existence remains for everyday experience ("like a reflection")?',
    ],
    memorableAnalogy: 'A two-stage orbital rocket: Booster 1 (Cittamātra) escapes physicalism; Booster 2 (Madhyamaka) transcends idealism.',
    commonAudienceTrap: 'Thinking Śāntarakṣita was an eclectic who tried to make consciousness half-real and half-empty, rather than strictly *niḥsvabhāva* ultimately.',
  },
  {
    id: 'ts-12-samye-debate',
    topic: 'The Samye Debate: Why Stopping Thought Isn’t Enlightenment',
    subfield: 'kamalasila-bhavanakrama-samye',
    noviceExplanation:
      'Imagine you mistake a coiled rope in a dark room for a venomous snake. One teacher (Moheyan) says: "Close your eyes and stop thinking about anything at all—good thoughts and bad thoughts are just white and black clouds!" Another teacher (Kamalaśīla) says: "Closing your eyes just makes you sleepy; turn on a flashlight (wisdom) and look closely! Once you really see it’s a rope, fear vanishes naturally—and you stay awake to help others."',
    expertDefense:
      'In *Bhāvanākrama* III (countering the *dunwu* position preserved in Dunhuang’s *P.ch.* 4646), Kamalaśīla separates privative *acintanā* (which mimics *mūrcchā* or *asaṃjñi-samāpatti* without uprooting *vāsanās*) from liberating *nirvikalpa-jñāna* ignited by *bhūtapratyavekṣā* (*Kāśyapaparivarta* fire-sticks), while anchoring the path in *Vimalakīrti*’s inseparable *upāya–prajñā* union.',
    socraticSequence: [
      'Is there a difference between having zero thoughts because you fell into a coma or blank daydream, versus non-conceptual realization of emptiness?',
      'Wait—Moheyan has a sharp rebuttal: isn’t analytical thinking itself conceptual? How can conceptual analysis produce a *non-conceptual* result?',
      'Even if non-conceptual insight is achieved, why does Kamalaśīla insist that abandoning ethical *upāya* ("white clouds") destroys the Mahāyāna goal?',
    ],
    memorableAnalogy: 'Two dry wooden sticks rubbed together (*bhūtapratyavekṣā*) igniting a fire (*nirvikalpa-jñāna*) that consumes both sticks.',
    commonAudienceTrap: 'Caricaturing Moheyan as a lazy hedonist (ignoring Dunhuang’s Vimalakīrti nuances) OR endorsing blank thought-suppression as Buddhist insight.',
  },
  {
    id: 'ts-12-critical-buddhism',
    topic: 'Critical Buddhism: Is Buddha-Nature Secretly Hindu Essentialism?',
    subfield: 'critical-buddhism-controversy',
    noviceExplanation:
      'In the late 1980s, two Japanese Zen scholars (Hakamaya and Matsumoto) dropped a bombshell inside their own Zen school: they charged that "Buddha-nature" and "Original Enlightenment" sound suspiciously like an unchanging Hindu soul—and worse, that saying "everything is already enlightened just as it is" made Buddhists lazy about protesting war and social injustice. Defenders replied that Buddha-nature isn’t a hidden soul-thing at all, just our shared open potential to wake up and transform.',
    expertDefense:
      'Matsumoto’s *dhātuvāda* model (*singular unchanging locus → plural derivative super-locus*) and Hakamaya’s *critica vs. topica* binary expose genuine dangers of quietist essentialism and historical Zen social complicity; yet King (*Buddha Nature*), Ruegg, and Stone demonstrate that Indian *tathāgatagarbha* (RGV 1.154–155, *Foxing lun*) is apophatically grounded in *śūnyatā*, while historical *hongaku* functioned pluralistically rather than monolithically.',
    socraticSequence: [
      'Look at Matsumoto’s structural test: if a philosophy says "one eternal, independent ground generates all changing things," how does that compare to dependent origination?',
      'Now test the Ratnagotravibhāga (1.154–155) against Matsumoto’s diagram: does RGV claim *tathatā* causally *creates* the world, or that *tathatā* is the empty, stainless nature of mind?',
      'Even if Indian Buddha-nature passes the ontological test, what ethical lesson from Hakamaya’s critique of *hongaku* quietism must any modern Buddhist community preserve?',
    ],
    memorableAnalogy: 'A structural stress-test: checking whether a bridge’s support beams are rigid concrete monism (*dhātuvāda*) or flexible relational tension (*pratītyasamutpāda*).',
    commonAudienceTrap: 'Either blindly endorsing Critical Buddhism’s sweeping excommunication of East Asian Mahāyāna, or dismissing its ethical and philosophical critique out of hand.',
  },
];
