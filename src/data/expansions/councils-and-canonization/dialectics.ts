import type {
  ArgumentReconstruction,
  ConceptualChain,
  OperationalProtocol,
  TeachingScript,
} from '../../../types/philosophy.ts';

export const addedChains: ConceptualChain[] = [
  {
    id: 'khuddanukhuddaka-to-vinaya-freeze',
    title: 'From Ambiguous Dying Permission to Rājagaha’s Legal Freeze',
    subfield: 'first-council-rajagaha',
    arcSummary:
      'Traces how an unclarified clause in DN 16 ("lesser and minor rules") combined with elder disagreement and lay optics to lock down the entire Vinaya code.',
    synthesisTakeaway:
      'Institutional conservatism at Rājagaha was a crisis-management decision under semantic ambiguity, not a metaphysical claim that every minor rule is timelessly unalterable.',
    linkedConceptIds: ['rajagaha-first-council', 'khuddanukhuddaka-dilemma', 'ananda-five-dukkata-charges'],
    steps: [
      {
        stepNumber: 1,
        label: 'Dying Concession Without Definition',
        thinkerOrText: 'Dīgha Nikāya 16.6.3',
        claim: 'The Buddha tells Ānanda the Saṅgha may abolish khuddānukhuddakāni sikkhāpadāni after his passing—if it wishes.',
        transitionWhy: 'Because Ānanda never asked which rules belong to that subset, the permission arrives at Rājagaha undefined.',
      },
      {
        stepNumber: 2,
        label: 'Fragmentation of Elder Opinions',
        thinkerOrText: 'Vinaya Cullavagga XI.1.9',
        claim: 'Elders propose incompatible cutoffs: everything below Pārājika, below Saṅghādisesa, below Aniyata, below Nissaggiya, below Pācittiya, or below Pāṭidesanīya.',
        transitionWhy: 'Selecting any cutoff without consensus would fracture the Saṅgha on day one.',
      },
      {
        stepNumber: 3,
        label: 'Public-Trust Argument & Unanimous Freeze',
        thinkerOrText: 'Mahākassapa (Cullavagga XI.1.9)',
        claim: 'Householders would mock the monks for abandoning training rules while the Master’s pyre is barely cool; therefore retain all established rules unchanged.',
        transitionWhy: 'While existing rules are frozen, future unprecedented cases still require a flexible jurisprudence.',
      },
      {
        stepNumber: 4,
        label: 'Compensatory Flexibility via Analogical Mahāpadesas',
        thinkerOrText: 'Vinaya Mahāvagga VI.40',
        claim: 'Unmentioned items are judged by structural conformity to allowable (kappiya) vs. unallowable (akappiya) precedents.',
        transitionWhy: 'This pairing—freezing explicit rules while licensing kappiya analogy—defines classical Theravāda Vinaya conservatism.',
      },
    ],
  },
  {
    id: 'monetization-to-vesali-verdict',
    title: 'Urban Monetization, Whistleblowing & the Vesālī Verdict',
    subfield: 'second-council-vesali',
    arcSummary:
      'Follows how Gangetic cash circulation generated the ten Vajjiputtaka indulgences, sparked Yasa’s lay-backed campaign, and concluded in the eight-elder ubbāhikā tribunal.',
    synthesisTakeaway:
      'The Second Council defeated local custom-worship (āciṇṇakappa) and cash acceptance through balanced regional procedure rather than authoritarian fiat.',
    linkedConceptIds: ['dasavatthuni-ten-points', 'yasa-kakandakaputta-mobilization', 'vesali-ubbahika-committee', 'jataruparajata-monetary-crisis'],
    steps: [
      {
        stepNumber: 1,
        label: 'Economic Drift in Commercial Vesālī',
        thinkerOrText: 'Vinaya Cullavagga XII.1.1',
        claim: 'Vajjiputtaka bhikkhus collect kahāpaṇa silver coins in a water-filled bronze bowl from Uposatha laity alongside nine food/quorum relaxations.',
        transitionWhy: 'Accepting direct currency erodes mendicant dependence and splits local custom from Suttavibhaṅga law.',
      },
      {
        stepNumber: 2,
        label: 'Yasa’s Refusal & Lay Education',
        thinkerOrText: 'Yasa Kākaṇḍakaputta (Cullavagga XII.1.2–10)',
        claim: 'Refusing his share, Yasa cites SN 42.10/Vinaya prohibitions to Vesālī householders and escapes to rally western elders.',
        transitionWhy: 'East–west geographic polarization risks turning a Vinaya dispute into permanent regional schism.',
      },
      {
        stepNumber: 3,
        label: 'Bipartisan Ubbāhikā Panel',
        thinkerOrText: 'Cullavagga XII.2.7',
        claim: '700 monks refer the dispute to an eight-elder committee (4 eastern, 4 western), with westerner Revata interrogating easterner Sabbakāmī.',
        transitionWhy: 'Cross-examination by textual precedent removes regional suspicion and secures unanimous ratification.',
      },
      {
        stepNumber: 4,
        label: 'Pan-Vinaya Consensus (Distinct from Later Schism)',
        thinkerOrText: 'Theravāda & Mahāsāṃghika Vinayas',
        claim: 'All extant Vinayas record the condemnation of the ten points, separating Vesālī from the later Sthavira–Mahāsāṃghika split.',
        transitionWhy: 'Comparative Vinaya reading clears away centuries of chronicle conflation.',
      },
    ],
  },
  {
    id: 'patronage-to-pataliputta-and-missions',
    title: 'Imperial Wealth, Purification at Pāṭaliputta & Nine Missions',
    subfield: 'third-council-pataliputta',
    arcSummary:
      'Traces how Mauryan wealth destabilized monastic purity at Asokārāma, prompting Moggaliputta Tissa’s Vibhajjavāda screening, Kathāvatthu refutations, and trans-regional missions.',
    synthesisTakeaway:
      'State patronage brings existential corruption alongside missionary reach—requiring ideological screening and diaspora decentralization.',
    linkedConceptIds: ['asokarama-seven-year-suspension', 'moggaliputta-tissa-vibhajjavada', 'kathavatthu-reductio-genesis', 'asokan-dhammaduta-missions'],
    steps: [
      {
        stepNumber: 1,
        label: 'Material Patronage & Titthiya Infiltration',
        thinkerOrText: 'Mahāvaṃsa 5; Samantapāsādikā I.53',
        claim: 'Lavish royal support draws unordained non-Buddhists into robes, halting valid uposatha for seven years.',
        transitionWhy: 'When a royal minister’s violent intervention backfires, Aśoka must summon monastic jurist Moggaliputta Tissa.',
      },
      {
        stepNumber: 2,
        label: 'Vibhajjavāda Screening & White-Robe Expulsion',
        thinkerOrText: 'Samantapāsādikā I.59–61; Schism Edict parallel',
        claim: 'Monks affirming eternalism or annihilationism are disrobed; those affirming Vibhajjavāda restore pure communion.',
        transitionWhy: 'Purifying existing personnel still leaves divergent sectarian theses circulating inside the broader Saṅgha.',
      },
      {
        stepNumber: 3,
        label: 'Kathāvatthu Compilation',
        thinkerOrText: 'Kathāvatthu (Puggalakathā et al.)',
        claim: 'Moggaliputta Tissa models formal reductio arguments against Personalists and pan-temporal Realists.',
        transitionWhy: 'To secure the purified lineage against future imperial collapse in Magadha, missions carry the Dhamma outward.',
      },
      {
        stepNumber: 4,
        label: 'Nine Missions & Archaeological Traces',
        thinkerOrText: 'Mahāvaṃsa 12; Sāñcī Stūpa 2 Caskets',
        claim: 'Teams radiate from Gandhāra and Himavanta to Suvaṇṇabhūmi and Laṅkā, partially echoed in Sāñcī reliquaries.',
        transitionWhy: 'Geographic radiation guarantees survival even as Magadhan dynasties rise and fall.',
      },
    ],
  },
  {
    id: 'asokan-stone-to-canonical-dating',
    title: 'From Devānampiya’s Stone Edicts to Canonical Stratigraphy',
    subfield: 'asokan-epigraphy-missions',
    arcSummary:
      'Explains how epigraphers triangulate Maski, Rock Edict XIII, Bhabra, and the Schism Edicts to establish fixed chronological anchors for third-century BCE Buddhist texts.',
    synthesisTakeaway:
      'Stone inscriptions provide hard lower-bound dates that neither exaggerate canonical antiquity nor dissolve early Buddhism into timeless myth.',
    linkedConceptIds: ['devanampiya-piyadassi-epigraphy', 'asoka-bhabra-edict', 'asoka-schism-edict', 'asokan-dharma-vs-monastic-dhamma'],
    steps: [
      {
        stepNumber: 1,
        label: 'Identity Verification (Maski & Sister Edicts)',
        thinkerOrText: 'Maski Minor Rock Edict (1915)',
        claim: '"Devānampiyasa Asokasa" proves the Piyadassi inscriptions belong to Emperor Aśoka Maurya.',
        transitionWhy: 'Once authorship is fixed, Hellenistic synchronisms lock down absolute calendar dates.',
      },
      {
        stepNumber: 2,
        label: 'Hellenistic Synchronism (~250 BCE)',
        thinkerOrText: 'Major Rock Edict XIII',
        claim: 'Named Greek kings (Antiochus II, Ptolemy II, Antigonus, Magas, Alexander) anchor Aśoka’s mid-reign to c. 260–250 BCE.',
        transitionWhy: 'With absolute dating secure, Bhabra’s titles reveal what texts existed at that exact horizon.',
      },
      {
        stepNumber: 3,
        label: 'Bhabra’s Seven Named Discourses',
        thinkerOrText: 'Bhabra / Calcutta-Bairat Edict',
        claim: 'Named Prakrit sutta units (Munigāthā, Lāghulovāde, Anāgatabhayāni, etc.) predate 250 BCE, without a closed Tipiṭaka title.',
        transitionWhy: 'Comparing Bhabra and Schism Edicts against Rock Edict XII separates civic policy from monastic canon history.',
      },
      {
        stepNumber: 4,
        label: 'Civic Dharma vs. Monastic Canon',
        thinkerOrText: 'RE XII vs. Bhabra & Schism Edicts',
        claim: 'Aśoka speaks pluralistic ethics to empire and specific scriptural reverence to monks, calibrating modern reconstructions of Mauryan Buddhism.',
        transitionWhy: 'Epigraphy acts as the external control group against later chronicle exaggeration.',
      },
    ],
  },
  {
    id: 'nava-to-tripiṭaka-writing',
    title: 'From Nine Genres & Bhāṇaka Guilds to Birch-Bark and Palm-Leaf',
    subfield: 'oral-transmission-stratigraphy',
    arcSummary:
      'Maps the multi-century evolution of textual preservation from genre-based navaṅga and unison saṅgīti to specialized guilds, written scrolls in Gandhāra, and Aluvihāra books.',
    synthesisTakeaway:
      'Buddhism shifted from oral guilds to written books independently in northwest India and Sri Lanka during the 1st century BCE.',
    linkedConceptIds: ['navanga-ninefold-genres', 'sangiti-collective-orality', 'bhanaka-oral-guilds', 'gandhari-kharosthi-manuscripts', 'aluvihara-first-century-inscription'],
    steps: [
      {
        stepNumber: 1,
        label: 'Genre Clustering & Pericope Memory',
        thinkerOrText: 'MN 22 (Navaṅga); DN 33 (Mātikā)',
        claim: 'Teachings first circulate in nine literary forms stabilized by communal chanting and numerical matrices.',
        transitionWhy: 'Expanding volume exceeds any single monk’s memory capacity, forcing division of labor.',
      },
      {
        stepNumber: 2,
        label: 'Bhāṇaka Guild Specialization',
        thinkerOrText: 'Sumaṅgalavilāsinī I.15; Bhārhut/Sāñcī donor inscriptions',
        claim: 'Guilds of Dīgha-, Majjhima-, Saṃyutta-, Aṅguttara-, and Jātaka-bhāṇakas preserve distinct collections in parallel.',
        transitionWhy: 'Guild isolation produces subtle narrative divergences while keeping the core intact.',
      },
      {
        stepNumber: 3,
        label: 'Parallel 1st-Century BCE Manuscript Revolutions',
        thinkerOrText: 'Mahāvaṃsa 33 (Aluvihāra) & Gāndhārī Kharoṣṭhī Scrolls',
        claim: 'Northwest India writes Gāndhārī birch-bark scrolls while Sri Lanka inscribes Pāli palm-leaf books under crisis.',
        transitionWhy: 'Surviving Gāndhārī scrolls, Chinese Āgamas, and Pāli Nikāyas allow modern triangulation.',
      },
      {
        stepNumber: 4,
        label: 'Comparative Triangulation',
        thinkerOrText: 'Modern Nikāya–Āgama–Gāndhārī Philology',
        claim: 'Cross-referencing three independent textual streams isolates pre-sectarian strata from regional redactions.',
        transitionWhy: 'Textual plurality becomes a historical microscope rather than an embarrassment.',
      },
    ],
  },
  {
    id: 'vernacular-freedom-to-sacred-pali',
    title: 'From Sakāya Niruttiyā to Canonical Language Prestige',
    subfield: 'oral-transmission-stratigraphy',
    arcSummary:
      'Traces the paradoxical linguistic arc from the Buddha’s anti-Vedic vernacular permission to regional Prakrit canons and eventual sacred-language prestige (Pāli and Hybrid/Classical Sanskrit).',
    synthesisTakeaway:
      'Buddhism began by rejecting sacred-language elitism—yet each major scholastic wing eventually sacralized its own canonical dialect.',
    linkedConceptIds: ['sakaya-niruttiya-language-rule', 'gandhari-kharosthi-manuscripts'],
    steps: [
      {
        stepNumber: 1,
        label: 'Rejection of Vedic Chandas',
        thinkerOrText: 'Vinaya Cullavagga V.33',
        claim: 'The Buddha forbids turning his teaching into Vedic metrical Sanskrit, authorizing sakāya niruttiyā.',
        transitionWhy: 'De-sacralizing linguistic form invites rapid translation across India’s dialects.',
      },
      {
        stepNumber: 2,
        label: 'Non-Clinging to Regional Terms',
        thinkerOrText: 'Majjhima Nikāya 139 (Araṇavibhaṅga Sutta)',
        claim: 'Monks should neither over-attach to local dialect words (pāti, patta, vittha) nor violate common usage.',
        transitionWhy: 'Multiple Middle Indo-Aryan oral recensions—Pāli, Gāndhārī, Māgadhī—develop side by side.',
      },
      {
        stepNumber: 3,
        label: 'Northern Sanskritization vs. Southern Māgadhī Sacralization',
        thinkerOrText: 'Sarvāstivāda Sanskrit vs. Buddhaghosa’s Samantapāsādikā',
        claim: 'Northern schools shift toward Sanskrit for scholastic prestige; Buddhaghosa reinterprets sakāya niruttiyā as the Buddha’s own Māgadhī.',
        transitionWhy: 'Both wings stabilize trans-regional canons at the cost of forgetting early vernacular fluidity.',
      },
      {
        stepNumber: 4,
        label: 'Philological Recovery of Prakrit Plurality',
        thinkerOrText: 'Edgerton, Norman, Salomon',
        claim: 'Gāndhārī manuscripts and Māgadhī-isms in Pāli confirm an originally diverse Prakrit transmission.',
        transitionWhy: 'Linguistic fossils inside Pāli itself preserve echoes of the earlier Gangetic dialects.',
      },
    ],
  },
  {
    id: 'hermeneutic-escalation-nikaya-to-mahayana',
    title: 'Hermeneutic Escalation: Mahāpadesas, AN 2.25 & the Subhāsita Flip',
    subfield: 'canonical-hermeneutics',
    arcSummary:
      'Demonstrates how early hermeneutical tools—designed to guard historical coherence—were systematically redeployed across schools to resolve doctrinal contradictions and expand canonical horizons.',
    synthesisTakeaway:
      'Every Buddhist revolution argued in the grammar of existing hermeneutics rather than discarding canonical rules outright.',
    linkedConceptIds: ['mahapadesa-four-references', 'nitattha-neyyattha-criterion', 'catuhpratisarana-four-reliances', 'sandhabhasha-early-foreshadowing', 'buddhavacana-subhasita-inversion'],
    steps: [
      {
        stepNumber: 1,
        label: 'Baseline Intertextual Filtering',
        thinkerOrText: 'DN 16 & AN 4.180 (Four Mahāpadesas)',
        claim: 'Purported teachings are accepted only if they harmonize with core Sutta and Vinaya.',
        transitionWhy: 'Yet what happens when two authentic-sounding suttas appear to say opposite things (e.g., "person" vs. "non-self")?',
      },
      {
        stepNumber: 2,
        label: 'Semantic Stratification (Nītattha vs. Neyyattha)',
        thinkerOrText: 'AN 2.25; Manorathapūraṇī; Nettippakaraṇa',
        claim: 'Conventional or shock-metaphorical statements (sandhāya-bhāṣita) are graded as neyyattha and subordinated to definitive nītattha insight.',
        transitionWhy: 'This creates a portable ranking mechanism—whose criteria rely on meaning (artha) over bare wording (vyañjana).',
      },
      {
        stepNumber: 3,
        label: 'The Four Reliances & Subhāsita Expansion',
        thinkerOrText: 'Catuḥpratisaraṇa; AN 8.8 → Adhyāśayasaṃcodana',
        claim: 'Prioritizing meaning and gnosis enables later schools to flip Bhabra’s rule into "whatever is well spoken is buddhavacana."',
        transitionWhy: 'Once functional truth authenticates scripture, new sūtras can claim definitive nītārtha status over older Abhidharma literalism.',
      },
      {
        stepNumber: 4,
        label: 'Rival Ontological Fulcrums',
        thinkerOrText: 'Kathāvatthu vs. Madhyamaka/Yogācāra',
        claim: 'Theravāda uses AN 2.25 to refute Pudgalavāda; Madhyamaka uses AN 2.25 to demote Abhidharma svabhāva to neyārtha.',
        transitionWhy: 'Tracing this shared toolkit unifies early Nikāya hermeneutics with all later Buddhist philosophy.',
      },
    ],
  },
];

export const addedArguments: ArgumentReconstruction[] = [
  {
    id: 'purana-pluralism-argument',
    title: 'Purāṇa’s Argument for Retaining Direct Personal Audition',
    subfield: 'first-council-rajagaha',
    proponent: 'Elder Purāṇa of Dakkhiṇāgiri',
    sourceWork: 'Vinaya Piṭaka, Cullavagga XI.1.11',
    premises: [
      'P1: The 500 elders at Rājagaha chanted a well-ordered recitation of Dhamma and Vinaya, which deserves respect.',
      'P2: However, Purāṇa and his 500 companions were absent during the Rājagaha proceedings and had previously received teachings directly in the Buddha’s presence.',
      'P3: Direct personal recollection from the Teacher remains an authentic mode of oral preservation unless shown to contradict core Dhamma-Vinaya.',
    ],
    bridgeRule:
      'A regional council’s consensus recension commands esteem without automatically invalidating independent direct memories held in good faith.',
    conclusion:
      'Therefore, Purāṇa may honor the Rājagaha recitation while continuing to preserve and transmit the Dhamma and Vinaya exactly as he personally heard them.',
    steelmanVersion:
      'Before writing, centralization could easily erase authentic local recollections of the Buddha’s forty-five-year ministry; Purāṇa models respectful non-uniformity without schism.',
    classicObjection:
      'Doesn’t allowing independent memories undermine the entire goal of Rājagaha—namely preventing post-parinibbāna drift like Subhadda’s?',
    counterReply:
      'Subhadda wanted moral license to abandon restraint; Purāṇa wanted fidelity to what he himself heard from the Buddha. In northern Vinayas (Mahīśāsaka/Dharmaguptaka), Purāṇa’s differences concern minor Vinaya allowances (like cooking indoors during famine), leaving core Dhamma-Vinaya intact.',
    seminarDebateMove:
      'Ask: Why did the redactors of Cullavagga XI keep Purāṇa’s refusal in the text if they wanted readers to believe Rājagaha closed the canon forever?',
    teachingAnalogy:
      'Like a witness who respects a blue-ribbon commission’s report yet declines to shred his own verbatim field notebooks from the event.',
  },
  {
    id: 'yasa-anti-money-argument',
    title: 'Yasa Kākaṇḍakaputta’s Argument Against Monastic Cash Collection',
    subfield: 'second-council-vesali',
    proponent: 'Yasa Kākaṇḍakaputta & Sabbakāmī',
    sourceWork: 'Vinaya Cullavagga XII.1–2; SN 42.10 (Maṇicūḷaka Sutta)',
    premises: [
      'P1: Under Nissaggiya Pācittiya 18 and canonical discourses like the Maṇicūḷaka Sutta, the Buddha categorically forbade Śākya-puttiya recluses from accepting or consenting to gold and silver.',
      'P2: The Vajjiputtaka monks of Vesālī placed a bronze water-bowl before laypeople on Uposatha day, explicitly soliciting coins ("Give a kahāpaṇa, half, or quarter-kahāpaṇa") for monastic requisites.',
      'P3: Customary local convenience or "everyone in Vesālī does it" (āciṇṇakappa) cannot override an explicit Vinaya prohibition.',
    ],
    bridgeRule:
      'Explicit statutory prohibitions in the Suttavibhaṅga trump local customary practice (āciṇṇakappa) regardless of economic convenience.',
    conclusion:
      'Therefore, jātarūparajata (accepting gold and silver) is strictly unallowable (akappiya) and must be repudiated by the Saṅgha.',
    steelmanVersion:
      'Even if small coins seem harmlessly practical in a monetized city, normalizing cash dissolves the structural boundary of mendicancy and turns monasteries into wealth-accumulating corporations.',
    classicObjection:
      'How could large urban monasteries procure robes, medicine, and building repairs in a coin economy without handling money?',
    counterReply:
      'Vinaya already provided the kappiyakāraka (lay steward) mechanism: lay donors entrust funds to a lay attendant who purchases allowable requisites on request without monks owning or touching currency.',
    seminarDebateMove:
      'Contrast Vajjiputtaka direct solicitation with modern kappiyakāraka arrangements—how thin is the boundary in practice?',
    teachingAnalogy:
      'Like judicial ethics forbidding judges from accepting cash "tips" even for courthouse upkeep, requiring an independent public bursar instead.',
  },
  {
    id: 'nanasamvasa-pluralism-argument',
    title: 'The Vinaya Argument for Peaceful Coexistence Across Schools (Nānāsaṃvāsa)',
    subfield: 'vinaya-jurisprudence',
    proponent: 'Classical Vinaya Jurists (Mahāvagga X & Cullavagga VII.5)',
    sourceWork: 'Vinaya Mahāvagga X; Cullavagga VII.5',
    premises: [
      'P1: Formal saṅghabheda (schism) occurs only when at least four bhikkhus on each side intentionally hold rival uposatha or kammavācā rituals within the exact same sīmā boundary.',
      'P2: Monks belonging to distinct ordination lineages or doctrinal schools (e.g., Sarvāstivāda and Mahāsāṃghika) can reside in separate sīmās—or refrain from joint kammavācā—as nānāsaṃvāsa ("different communion").',
      'P3: Merely holding different metaphysical interpretations of dharmas or non-self does not split a sīmā’s ritual act.',
    ],
    bridgeRule:
      'Where liturgical jurisdiction inside a single sīmā is not forcibly split, institutional diversity remains lawful nānāsaṃvāsa rather than sinful saṅghabheda.',
    conclusion:
      'Therefore, the eighteen Nikāya schools—and later Mahāyāna and Śrāvakayāna practitioners—could coexist peacefully without automatically incurring the grave karmic offense of schism.',
    steelmanVersion:
      'By defining schism procedurally and territorially rather than creedally, Vinaya law prevented philosophical innovation from triggering automatic mutual excommunication.',
    classicObjection:
      'Wait—Cullavagga VII.5 lists holding "non-Dhamma as Dhamma" among the eighteen grounds of schism! Doesn’t doctrine count after all?',
    counterReply:
      'Those eighteen doctrinal/Vinaya pretexts are *causes/occasions* (*bhedakavatthūni*) only when weaponized to hold separate rival uposathas inside one sīmā; holding a view without splitting a sīmā’s kammavācā is not saṅghabheda.',
    seminarDebateMove:
      'Ask why Chinese pilgrims like Xuanzang and Yijing saw "Hīnayāna and Mahāyāna" monks eating and studying in the same Indian monastery.',
    teachingAnalogy:
      'Like two independent bar associations operating in neighboring counties without either claiming authority to disbar the other inside its own courtroom.',
  },
  {
    id: 'bhabra-open-canon-argument',
    title: 'The Bhabra Edict Argument Against a Sealed Pre-Aśokan Tipiṭaka',
    subfield: 'asokan-epigraphy-missions',
    proponent: 'Historical-Epigraphic Criticism (e.g., Rhys Davids, Norman, Schopen)',
    sourceWork: 'Aśoka, Bhabra / Calcutta-Bairat Edict',
    premises: [
      'P1: In the Bhabra Edict (~250 BCE), Aśoka addresses the Māgadha Saṅgha on scripture preservation, urging monks and laity to study core texts.',
      'P2: Instead of referencing a threefold "Tipiṭaka," "five Nikāyas," or any Abhidharma book, Aśoka names seven individual dhammapaliyāyas with archaic or non-Pāli-identical titles (such as Vinayasamukase and Lāghulovāde).',
      'P3: If a finalized, uniformly titled threefold Tipiṭaka already governed Magadha in 250 BCE, an imperial patron explicitly recommending canonical study to the Māgadha Saṅgha would plausibly cite its standard divisions.',
    ],
    bridgeRule:
      'Contemporary third-century BCE epigraphic citation patterns reflect the actual state of textual organization better than chronicles written 700 years later.',
    conclusion:
      'Therefore, while recognizable early sutta texts clearly circulated by c. 250 BCE, the closed threefold Tipiṭaka architecture and standardized Nikāya index matured gradually after Aśoka.',
    steelmanVersion:
      'Bhabra proves both antiquity and fluidity: individual suttas like Rāhulovāda and Muni Sutta are undeniably pre-Aśokan, yet canon boundaries and titles remained open.',
    classicObjection:
      'Perhaps Aśoka already knew a Tipiṭaka and simply chose seven favorite suttas—just as a modern scholar might recommend seven essays without naming the whole library catalog.',
    counterReply:
      'Even granting selective recommendation, the archaic Prakrit title forms (Upatisapasine, Vinayasamukase) diverge from later Pāli standardization, reinforcing that fixed canonical nomenclature had not yet crystallized uniformly across Magadha.',
    seminarDebateMove:
      'Have students check which of the seven Bhabra texts correspond to Suttanipāta (Munigāthā, Moneyyasūte/Nālaka, Upatisapasine/Sāriputta)—notice how heavily early verse texts figure!',
    teachingAnalogy:
      'Like finding a 1795 reading list citing "The Federalist essay on factions" and six pamphlets before any standardized collected-works edition existed.',
  },
  {
    id: 'asoka-pluralist-dharma-argument',
    title: 'Reconciling Aśoka’s Non-Sectarian Rock Edicts with His Buddhist Devotion',
    subfield: 'asokan-epigraphy-missions',
    proponent: 'Mauryan Epigraphic Historians (Thapar, Gombrich, Olivelle)',
    sourceWork: 'Major Rock Edict XII vs. Bhabra & Rummindei (Lumbinī) Edicts',
    premises: [
      'P1: Major Rock Edicts rarely mention the Buddha, Four Noble Truths, or nirvāṇa, instead preaching ahiṃsā, parental respect, heaven (svarga), and equal reverence toward Brāhmaṇas and Śramaṇas (RE XII).',
      'P2: Yet Minor Rock Edict I ("entered the Saṅgha zealously"), Bhabra ("reverence in Buddha, Dhamma, Saṅgha"), Rummindei (Lumbinī pilgrimage), and the Schism Edict show unmistakable personal Buddhist commitment.',
      'P3: An emperor governing a vast multi-religious polity distinguishes public civic ideology from personal sectarian affiliation.',
    ],
    bridgeRule:
      'Absence of technical monastic soteriology in public imperial edicts reflects audience-calibrated statesmanship rather than ignorance of Buddhism.',
    conclusion:
      'Therefore, Aśoka consciously crafted a universal civic Dharma for imperial cohesion while personally practicing and protecting the Buddhist Saṅgha.',
    steelmanVersion:
      'Rather than forcing Buddhist nirvāṇa doctrine onto Jains, Ājīvikas, and Vedic Brahmins, Aśoka translated Buddhist compassion into a shared civic grammar.',
    classicObjection:
      'Could Aśoka have been merely a generic Indian moralist whose "Buddhism" was exaggerated by later monks?',
    counterReply:
      'The Rummindei Pillar ("here the Blessed One Śākyamuni was born"), Bhabra’s seven suttas, and the Schism Edict’s white-robe Vinaya expulsion are carved in Mauryan stone—long before Sri Lankan chroniclers.',
    seminarDebateMove:
      'Read RE XII aloud in class: "Whoever praises his own sect and disparages others’ actually harms his own sect"—ask how that echoes DN 1 Brahmajāla’s non-defensiveness.',
    teachingAnalogy:
      'Like a devoutly Catholic constitutional statesman issuing pluralistic civic proclamations in public while attending parish liturgy and defending church canon privately.',
  },
  {
    id: 'collective-orality-fidelity-argument',
    title: 'The Acoustic-Checksum Argument for Early Oral Reliability',
    subfield: 'oral-transmission-stratigraphy',
    proponent: 'Mark Allon, Lance Cousins, Alexander Wynne',
    sourceWork: 'Comparative Nikāya–Āgama Stylistics & DN 33 (Saṅgīti Sutta)',
    premises: [
      'P1: Solo bardic epics (Parry–Lord) vary wildly across performances because one poet improvises metric lines live for entertainment.',
      'P2: Early Buddhist suttas instead rely on communal unison chanting (saṅgīti), rigid stock pericopes, waxing-syllable synonym strings, and numbered mātikā grids explicitly designed to detect omission or alteration.',
      'P3: When independent Pāli, Chinese Āgama, and Gāndhārī recensions are compared, large stretches of doctrinal structure, similes, and dialogue plots align closely despite centuries of separation.',
    ],
    bridgeRule:
      'High structural convergence across geographically separated oral lineages, combined with built-in mnemonic checksums, supports substantial preservation of an early pre-sectarian core.',
    conclusion:
      'Therefore, dismissing all early Nikāya teachings as late literary inventions ignores the demonstrable stabilizing power of communal bhāṇaka transmission.',
    steelmanVersion:
      'Orality is neither infallible verbatim perfection nor arbitrary storytelling; institutionalized unison chanting acts as a low-drift replication medium.',
    classicObjection:
      'If bhāṇaka chanting was so conservative, how did Dīghabhāṇakas and Majjhimabhāṇakas end up disagreeing on Khuddaka inclusions and Siddhattha’s four sights?',
    counterReply:
      'Separate guilds stabilized their *own* assigned collections rigorously, while peripheral narrative frames and supplementary Khuddaka anthologies remained more open—precisely what stratigraphic philology predicts.',
    seminarDebateMove:
      'Ask students to compare the repetitive "peyyāla" cadence in MN 10 or SN 56.11 with Vedic padapāṭha vs. Homeric epic.',
    teachingAnalogy:
      'Like choral singing from memorized score-sheets in separate conservatories: core melodies stay remarkably faithful even if two choirs add different encore pieces.',
  },
  {
    id: 'nitattha-anti-pudgala-argument',
    title: 'Theravāda’s AN 2.25 Argument Against Pudgalavāda Personalism',
    subfield: 'canonical-hermeneutics',
    proponent: 'Moggaliputta Tissa / Buddhaghosa',
    sourceWork: 'Kathāvatthu I.1; AN 2.25 Commentary (Manorathapūraṇī II.118)',
    premises: [
      'P1: Canonical suttas contain both impersonal process statements (five aggregates, anattā, conditioned arising) and person-referring expressions ("one person arises," "the person who bears the burden" SN 22.22).',
      'P2: Under AN 2.25, some suttas are neyyattha (whose meaning requires unpacking into ultimate terms) and some are nītattha (definitive).',
      'P3: If person-referring suttas were taken as nītattha, they would contradict explicit anattā declarations ("all dhammas are non-self"); if taken as neyyattha conventions designating an aggregate-stream, all suttas harmonize.',
    ],
    bridgeRule:
      'Between two plausible classifications, the reading that renders the whole canon mutually consistent without positing an unconditioned entity beyond the aggregates must be adopted.',
    conclusion:
      'Therefore, person-talk in the Nikāyas is neyyattha (conventional shorthand), whereas impersonal khandha/paṭiccasamuppāda analysis is nītattha.',
    steelmanVersion:
      'Rather than deleting uncomfortable suttas like the Bhārahāra Sutta (SN 22.22), AN 2.25 preserves every word while fixing its semantic level.',
    classicObjection:
      'The Vātsīputrīya/Pudgalavādin replies: Why does SN 22.22 explicitly distinguish the "burden" (the five aggregates) from the "burden-bearer" (the person)? Doesn’t treating the bearer as just the burden collapse the metaphor?',
    counterReply:
      'Theravāda answers that at the conventional level, prior craving-driven aggregates act as the "carrier" of suffering across moments, without requiring an ontological pudgala separate from the aggregates.',
    seminarDebateMove:
      'Point forward to Suite 05 (Pudgalavāda) and Suite 10 (Madhyamaka): watch how Nāgārjuna turns this exact consistency move against Abhidharma svabhāva!',
    teachingAnalogy:
      'Like reading "the river carried the boat" without inventing a ghostly "River-Entity" separate from flowing water molecules.',
  },
  {
    id: 'subhasita-mahayana-expansion-argument',
    title: 'How Later Sūtras Legitimized Open Revelation via AN 8.8 & Catuḥpratisaraṇa',
    subfield: 'canonical-hermeneutics',
    proponent: 'Early Mahāyāna Hermeneuts vs. Śrāvaka Traditionalists',
    sourceWork: 'AN 8.8 (Uttara Sutta); Adhyāśayasaṃcodana Sūtra; Mahāvyutpatti 1545–1549',
    premises: [
      'P1: Traditionalists demand historical chain-of-custody from Rājagaha to authenticate buddhavacana, rejecting newly emergent texts.',
      'P2: Yet AN 8.8 itself analogizes well-spoken Dharma to grain drawn from a vast granary ("whatever is well spoken is all the word of the Blessed One"), and Catuḥpratisaraṇa prioritizes meaning (artha) over literal wording (vyañjana) and wisdom (jñāna) over conventional intellect.',
      'P3: Furthermore, Mahāpadesa tests coherence with core liberation (dispassion, non-clinging, emptiness), not merely parchment provenance.',
    ],
    bridgeRule:
      'When soteriological coherence and transformative truth—rather than exclusive historical recitation lists—define buddhavacana, authentic insights articulated after the parinibbāna qualify as buddhavacana.',
    conclusion:
      'Therefore, "whatever is well spoken [conducive to awakening] is the word of the Buddha," legitimizing ongoing canonical expansion.',
    steelmanVersion:
      'Far from lawless anything-goes relativism, Mahāyāna anchored "well spoken" strictly in four seals (impermanence, suffering, non-self/emptiness, peace) and the Four Reliances.',
    classicObjection:
      'Śrāvaka objection (e.g., Bhāviveka’s opponent in Tarkajvālā): If every well-spoken ethical maxim is "spoken by the Buddha," won’t Upaniṣadic or Stoic proverbs accidentally become Buddhist scripture?',
    counterReply:
      'In Adhyāśayasaṃcodana, "well spoken" is strictly defined by four criteria: linked to Dharma, non-defiled, dismantling afflictions, and pointing toward nirvāṇa—excluding external non-Buddhist systems.',
    seminarDebateMove:
      'Compare Aśoka’s Bhabra Edict ("all spoken by the Buddha is well spoken") directly against Adhyāśayasaṃcodana ("all well spoken is spoken by the Buddha").',
    teachingAnalogy:
      'Moving from verifying a symphony by physical signature at the premiere to verifying it by strict harmonic fidelity to the composer’s foundational theme.',
  },
  {
    id: 'aluvihara-writing-necessity-argument',
    title: 'The Aluvihāra Rationale: Why Orality Yielded to Ink in 1st-Century BCE Sri Lanka',
    subfield: 'oral-transmission-stratigraphy',
    proponent: 'Mahāvihāra Elders under Vaṭṭagāmaṇī Abhaya',
    sourceWork: 'Mahāvaṃsa 33.100–101; Dīpavaṃsa 20.20–21',
    premises: [
      'P1: For nearly four centuries, monks preferred oral transmission (mukhapāṭha) because communal recitation ensures teacher-student correction and guards texts from solitary misuse.',
      'P2: During the twelve-year Brāhmaṇatissa famine and South Indian invasions, vast numbers of bhāṇakas perished (at one point only one monk remembered the Mahāniddesa), while the Abhayagiri split threatened institutional consensus.',
      'P3: Reliance solely on fragile human memory under demographic collapse risked permanent extinction of Tipiṭaka and Aṭṭhakathā.',
    ],
    bridgeRule:
      'When the structural conditions enabling safe oral replication collapse, preserving the Dhamma requires adopting durable written media despite oral ideals.',
    conclusion:
      'Therefore, the Mahāvihāra elders rightly convened at Aluvihāra to commit both Tipiṭaka and Aṭṭhakathā to palm-leaf books.',
    steelmanVersion:
      'Writing was adopted not because monks forgot how to memorize, nor out of disdain for orality, but as crisis-driven redundancy.',
    classicObjection:
      'Did writing down the canon accidentally freeze Sri Lankan Pāli as a "pure original," leading later generations to undervalue mainland Prakrit and Āgama variants?',
    counterReply:
      'Yes—historically, Aluvihāra stabilized Theravāda’s Pāli Tipiṭaka magnificently while also creating a misleading impression among later readers that Pāli was the sole written early canon (a bias corrected today by Gāndhārī scrolls).',
    seminarDebateMove:
      'Ask why the elders wrote down the *Aṭṭhakathā* commentaries alongside the Tipiṭaka—showing how essential interpretive context already was!',
    teachingAnalogy:
      'Like an endangered-language elders’ council finally recording audio and dictionaries when the fluent speaker population drops into single digits.',
  },
];

export const addedProtocols: OperationalProtocol[] = [
  {
    id: 'kammavaca-validity-audit',
    title: 'Kammavācā Legal Validity & Quorum Audit Protocol',
    subfield: 'vinaya-jurisprudence',
    purpose:
      'To test whether a proposed or past monastic legal act (ordination, boundary setting, probation, or expulsion) is legally valid (kammakata) or void (akata/vagga) under Mahāvagga II & IX.',
    steps: [
      {
        phase: '1. Verify Sīmā Integrity & Assembly Quorum',
        operation:
          'Confirm the exact sīmā boundary markers and verify that the required minimum quorum (4, 5, 10, or 20 fully ordained bhikkhus) is met with zero unexcused absentees inside the boundary.',
        edgeCaseFailure:
          'Holding an uposatha in a separate building inside the same sīmā (Vajjiputtaka āvāsakappa) or forgetting a sick resident monk’s chanda proxy.',
      },
      {
        phase: '2. Validate Matter (Vatthu) & Candidate Qualification',
        operation:
          'Confirm the legal subject matter is legitimate and the subject/candidate satisfies Vinaya prerequisites (e.g., no pārājika defeat, full age/consent for ordination).',
        edgeCaseFailure:
          'Performing saṅghakamma on an unordained impostor (titthiya) or attempting to reinstate a monk defeated by pārājika.',
      },
      {
        phase: '3. Audit Ñatti & Anussāvanā Recitation',
        operation:
          'Check that the formal motion (ñatti) and required one or three proclamations (anussāvanā) are recited flawlessly in real time before the assembly.',
        edgeCaseFailure:
          'Seeking retroactive consent (anumatikappa) from absent monks after the motion was already proclaimed.',
      },
      {
        phase: '4. Classify Any Rupture Correctly',
        operation:
          'If disagreement persists, determine whether two groups of 4+ monks split the uposatha inside one sīmā (saṅghabheda) or peacefully operate separate lineages in separate sīmās (nānāsaṃvāsa).',
        edgeCaseFailure:
          'Branding a peaceful separate-lineage monastery as guilty of saṅghabheda.',
      },
    ],
    workedCase: {
      scenario:
        'A monastery of twelve monks inside one consecrated sīmā wants to pass a disciplinary motion quickly while two senior monks are meditating in the rear hut; the organizer proposes voting now and collecting their approval at dinner (anumatikappa).',
      diagnosis:
        'Step 1 fails immediately: two qualified residents inside the sīmā are neither present nor represented by prior chanda. Step 3 confirms retroactive approval (anumatikappa) was explicitly condemned at the Second Council of Vesālī (Cv XII.2.8). Therefore the act is vagga (incomplete) and legally null.',
    },
    applyInDebateOrTeaching:
      'Use this checklist whenever analyzing why the Vesālī council treated āvāsakappa and anumatikappa as existential threats to Saṅgha law.',
  },
  {
    id: 'council-historiography-triangulation',
    title: 'Three-Witness Triangulation Protocol for Early Council Claims',
    subfield: 'third-council-pataliputta',
    purpose:
      'To evaluate historical claims about Rājagaha, Vesālī, and Pāṭaliputta without falling into either naive chronicle literalism or sweeping historical skepticism.',
    steps: [
      {
        phase: '1. Cross-Check Pan-Vinaya Attestation',
        operation:
          'Compare Theravāda Cullavagga against Mahāsāṃghika, Dharmaguptaka, Mahīśāsaka, Sarvāstivāda, and Mūlasarvāstivāda accounts to identify shared pan-Buddhist core vs. single-school additions.',
        edgeCaseFailure:
          'Assuming a detail unique to Buddhaghosa’s 5th-c. CE Samantapāsādikā (e.g., reciting all seven Abhidhamma books at Rājagaha) was attested in all early Vinayas.',
      },
      {
        phase: '2. Anchor Against Contemporary Stone Epigraphy',
        operation:
          'Check Aśoka’s Rock, Pillar, Bhabra, and Schism Edicts—plus Sāñcī/Sonari relic caskets—for hard 3rd–2nd c. BCE archaeological benchmarks.',
        edgeCaseFailure:
          'Projecting 600-year-later chronicle titles ("Third Council," "Kathāvatthu") directly onto Aśoka’s stone inscriptions where they do not appear.',
      },
      {
        phase: '3. Audit Doctrinal vs. Disciplinary Anachronisms',
        operation:
          'Test whether the reported dispute matches the institutional horizon of its alleged century (e.g., Vinaya cash rules vs. fully developed Abhidharma ontology).',
        edgeCaseFailure:
          'Conflating Vesālī’s ten Vinaya points with later sectarian disputes over Mahādeva’s Five Points.',
      },
      {
        phase: '4. Synthesize Probability Tiers',
        operation:
          'Separate high-confidence historical cores (e.g., Vesālī Vinaya trial; Aśokan anti-schism policing and Himalayan missions) from sectarian retrospectives.',
        edgeCaseFailure:
          'Treating partial regionalization (like Pāṭaliputta’s Vibhajjavāda framing) as proof that Aśoka’s edicts or missions were fabricated.',
      },
    ],
    workedCase: {
      scenario:
        'A student argues: "Since Northern canons never mention the Third Council under Moggaliputta Tissa, the entire story of Aśoka purifying the Saṅgha and sending Buddhist missions is a Sri Lankan fairy tale."',
      diagnosis:
        'Step 1 confirms Northern silence makes a pan-Buddhist Third Council unlikely. However, Step 2 counters the "pure fairy tale" leap: Aśoka’s Schism Edict (Kauśāmbī/Sāñcī/Sārnāth) independently proves imperial anti-schism expulsion in white robes, and Sāñcī Stūpa 2 relic caskets confirm Majjhima and Kassapagotta as Himavanta teachers. Step 4 concludes: real Aśokan policing and missions occurred, later framed through a regional Vibhajjavāda lens.',
    },
    applyInDebateOrTeaching:
      'This four-step method models mature historical-critical scholarship for any contested Buddhist council or lineage claim.',
  },
  {
    id: 'textual-stratigraphy-diagnostic',
    title: 'Textual Stratigraphy Protocol: Dating & Layering Early Discourses',
    subfield: 'oral-transmission-stratigraphy',
    purpose:
      'To distinguish pre-sectarian oral cores from bhāṇaka, Ābhidharmika, and regional manuscript layers across Pāli, Gāndhārī, and Chinese Āgama witnesses.',
    steps: [
      {
        phase: '1. Triangulate Nikāya, Āgama & Gāndhārī Witnesses',
        operation:
          'Locate parallels across the Pāli Nikāyas, the four Chinese Āgamas, and surviving Gāndhārī birch-bark scrolls; map shared pericopes vs. divergent endings or sectarian glosses.',
        edgeCaseFailure:
          'Treating the Pāli version automatically as the unaltered parent of the Chinese Āgama rather than a sibling branch.',
      },
      {
        phase: '2. Scan Linguistic & Genre Fossils',
        operation:
          'Check for archaic Māgadhī-isms, early navaṅga verse cores (like Aṭṭhakavagga/Pārāyanavagga), or embedded mātikā lists vs. later commentarial prose.',
        edgeCaseFailure:
          'Confusing later prose introductions (nidāna) with the archaic verse core they frame.',
      },
      {
        phase: '3. Check Internal Chronological Markers',
        operation:
          'Identify post-parinibbāna narrative markers (e.g., MN 108 Gopakamoggallāna, MN 124 Bakkula, AN 5.50 King Muṇḍa) or Abhidharma taxonomy absent from DN 16’s Sutta-Vinaya baseline.',
        edgeCaseFailure:
          'Assuming every sutta in the four Nikāyas was spoken verbatim before the Buddha’s death.',
      },
      {
        phase: '4. Inspect Bhāṇaka & Aluvihāra Framing',
        operation:
          'Consult commentarial notes for Dīgha-/Majjhimabhāṇaka disagreements and evaluate Khuddaka boundary variations across Burmese, Sri Lankan, and Thai editions.',
        edgeCaseFailure:
          'Assuming a fixed, closed Khuddaka Nikāya list existed identically across all Theravāda traditions from Rājagaha.',
      },
    ],
    workedCase: {
      scenario:
        'A reader points to MN 108 (Gopakamoggallāna Sutta), where Ānanda explains to a Magadhan minister why the Saṅgha has no human successor *after* the Buddha’s parinibbāna, and asks how this can be in the Majjhima Nikāya if Rājagaha finalized the canon.',
      diagnosis:
        'Step 3 flags MN 108 as an explicit post-parinibbāna discourse set in Rājagaha shortly after the Buddha’s death. Step 1–4 clarify that the Nikāyas were living oral collections transmitted by bhāṇakas that incorporated authentic early post-parinibbāna elders’ dialogues before gradual closure toward Aluvihāra.',
    },
    applyInDebateOrTeaching:
      'Use MN 108 and AN 5.50 (King Muṇḍa, generations after Ajātasattu) to make textual stratigraphy crystal clear.',
  },
  {
    id: 'nitartha-sandhabhasha-decoder',
    title: 'Nītattha / Neyyattha & Sandhāya-bhāṣita Decoding Protocol',
    subfield: 'canonical-hermeneutics',
    purpose:
      'To decode paradoxical, conventional, or apparently contradictory canonical statements without falling into literalist reification or arbitrary allegorizing.',
    steps: [
      {
        phase: '1. Detect Surface Tension with Core Dhamma-Vinaya',
        operation:
          'Ask whether a literal (yathāruta) reading contradicts undisputed pillars like anattā, dependent origination, or fundamental Vinaya bans (e.g., ānantariya crimes).',
        edgeCaseFailure:
          'Accepting a shock-metaphor literally (e.g., "kill mother and father" in Dhp 294) or reifying conventional pronouns ("self," "person").',
      },
      {
        phase: '2. Test Classification Under AN 2.25',
        operation:
          'Determine whether the text serves a pedagogical/conventional entry-point (neyyattha) or states ultimate conditioned analysis (nītattha) within the speaker’s doctrinal framework.',
        edgeCaseFailure:
          'Equating neyyattha with "untrue/worthless" instead of recognizing its pragmatic truth and salvific necessity.',
      },
      {
        phase: '3. Apply Nettippakaraṇa & Catuḥpratisaraṇa Filters',
        operation:
          'Separate surface phrasing (vyañjana) from intended causal/psychological referent (artha), anchoring the decoded sense in the Four Noble Truths.',
        edgeCaseFailure:
          'Inventing arbitrary private symbolism disconnected from canonical vocabulary (e.g., ignoring that Dhp 294 explicitly maps onto taṇhā and asmimāna).',
      },
      {
        phase: '4. Flag Inter-School Fulcrum Shifts',
        operation:
          'Explicitly note whether you are applying the Theravāda/Abhidhamma fulcrum (dhamma = nītattha; puggala = neyyattha) or the Madhyamaka fulcrum (śūnyatā = nītārtha; svabhāva = neyārtha).',
        edgeCaseFailure:
          'Mixing Theravāda and Madhyamaka classifications without naming the ontological shift.',
      },
    ],
    workedCase: {
      scenario:
        'A student compares Dhammapada 160 ("Self indeed is the protector of self" / attā hi attano nātho) with Dhammapada 279 ("All dhammas are non-self" / sabbe dhammā anattā) and accuses the canon of logical incoherence.',
      diagnosis:
        'Step 1 flags the surface contradiction on "attā." Step 2 applies AN 2.25: Dhp 160 uses reflexive conventional speech (neyyattha) meaning "personal karmic agency/self-reliance—no external god saves you," while Dhp 279 states the definitive ontological mark (nītattha) that no permanent metaphysical ātman exists among phenomena. Step 3 verifies artha over vyañjana: both verses cohere completely.',
    },
    applyInDebateOrTeaching:
      'Works brilliantly on Dhp 160 vs. Dhp 279, Dhp 294, and SN 22.22 (Bhārahāra Sutta).',
  },
  {
    id: 'asokan-edict-classifier',
    title: 'Aśokan Edict Domain-Classifier (Civic vs. Monastic Epigraphy)',
    subfield: 'asokan-epigraphy-missions',
    purpose:
      'To accurately interpret any newly encountered Aśokan inscription by separating public imperial ethics, personal Buddhist pilgrimage/devotion, and monastic legal intervention.',
    steps: [
      {
        phase: '1. Identify Audience & Script Context',
        operation:
          'Check whom the edict addresses—general subjects/mahāmātras across provinces (Rock/Pillar Edicts) vs. the Māgadha Saṅgha (Bhabra) vs. specific monastery officials (Schism Edict).',
        edgeCaseFailure:
          'Reading a public pluralistic Rock Edict as if it were an internal monastic catechism.',
      },
      {
        phase: '2. Map Ethical vs. Soteriological Vocabulary',
        operation:
          'Distinguish civic Dharma terms (dayā, dāna, sādhu, ahiṃsā, svarga, pāṣaṇḍa harmony) from explicitly Buddhist markers (Triple Gem, seven dhammapaliyāyas, saṅghabheda, Śākyamuni).',
        edgeCaseFailure:
          'Expecting Four Noble Truths in Rock Edict XIII and wrongly concluding Aśoka was not really Buddhist when they are absent.',
      },
      {
        phase: '3. Cross-Reference Chronicle Narratives',
        operation:
          'Check whether later Pāli chronicles corroborate, embellish, or diverge from the stone text (e.g., RE XIII Greek envoys vs. Mhv 12 missions; Schism Edict vs. Third Council).',
        edgeCaseFailure:
          'Treating Mahāvaṃsa embellishments (like 84,000 stūpas in one day) on the same evidentiary footing as contemporary Brāhmī stone.',
      },
      {
        phase: '4. Draw Measured Historical Conclusions',
        operation:
          'State what the stone proves strictly (terminus ante quem for named suttas, anti-schism state enforcement, Hellenistic dates) vs. what remains chronicle inference.',
        edgeCaseFailure:
          'Over-claiming that Bhabra proves a closed Pāli Tipiṭaka.',
      },
    ],
    workedCase: {
      scenario:
        'An essay claims: "Aśoka’s Major Rock Edict XII proves he rejected the idea that Buddhism was uniquely true, because he tells people to honor all sects equally and never mentions nirvāṇa."',
      diagnosis:
        'Step 1 notes RE XII is addressed to an entire multi-religious empire. Step 2 recognizes RE XII promotes public inter-sectarian speech restraint (vācāguti) and mutual learning, not relativistic rejection of Buddhist truth—which Bhabra and Lumbinī ("hida budhe jāte") firmly establish on the monastic/personal track. Step 4 concludes Aśoka practiced pluralistic statecraft alongside personal Buddhist conviction.',
    },
    applyInDebateOrTeaching:
      'Ideal for seminar discussions on Mauryan secularism vs. Buddhist kingship.',
  },
];

export const addedWisdom: string[] = [
  'Before a single word of philosophy is debated at Rājagaha, Upāli recites the Vinaya: discipline is the constitutional container that keeps memory trustworthy.',
  'Subhadda’s cynical sigh at Kusinārā taught the early Saṅgha a timeless institutional lesson: antinomianism always waits right behind the Founder’s funeral.',
  'Ānanda’s five confessions at Rājagaha prove that institutional humility—"out of faith in the elders"—can heal tension without falsifying conscience.',
  'Brahmadaṇḍa never starved or beat Channa; removing the audience of debate starved his pride into awakening.',
  'When elders at Vesālī faced 700 shouting monks, they didn’t hold a mob plebiscite—they appointed a balanced 4-east/4-west ubbāhikā court.',
  'The Vajjiputtakas’ silver water-bowl shows that urbanization and coinage test monastic ideals far more subtly than royal persecution ever did.',
  'Aśoka’s public Rock Edicts speak the civic language of non-violence and sectarian harmony; his Bhabra Edict speaks the intimate language of the Triple Gem and seven suttas.',
  'Maski’s stone inscription turned "Devānampiya Piyadassi" from a literary puzzle into an anchor of world Buddhist chronology.',
  'Finding Majjhima and Kassapagotta’s names on Sāñcī stone caskets reminds historians that old monastic chronicles often preserve real bones beneath royal legend.',
  'Early Buddhism was orally stabilized by unison chanting (saṅgīti) and numbered matrices (mātikās), not improvised like Homeric bards.',
  'The Buddha’s refusal of Vedic meter (chandaso) in Cullavagga V.33 made Buddhism India’s first great vernacular philosophical revolution.',
  'Aluvihāra’s palm-leaf turn wasn’t betrayal of oral tradition—it was emergency life-support when famine thinned the bhāṇakas.',
  'Gāndhārī birch-bark scrolls prove that 1st-century BCE Buddhism was already a multilingual library, not a single Pāli monolith.',
  'The Four Mahāpadesas democratized authenticity: even "the Buddha told me personally" must still pass cross-examination by Sutta and Vinaya.',
  'Notice what is missing from DN 16’s Mahāpadesas: Abhidhamma—a silent fossil revealing how early the Sutta-Vinaya criterion took shape.',
  'The Four Reliances dismantle guru-worship at the root: rely on dharma over person, meaning over letter, definitive over provisional, wisdom over chatter.',
  'Saying a sutta is neyyattha does not mean it is false; it means you must unpack its conventional shorthand before building metaphysics on it.',
  'Every great Indian Buddhist school fought its fiercest battles inside AN 2.25’s distinction—never by rejecting the rule, always by redrawing the line between nītattha and neyyattha.',
];

export const teachingScripts: TeachingScript[] = [
  {
    id: 'script-sanghabheda-vs-heresy',
    topic: 'Why Doctrinal Disagreement Alone Is Not Schism (Saṅghabheda)',
    subfield: 'vinaya-jurisprudence',
    noviceExplanation:
      'In Western history, a schism usually starts when two groups disagree about theology or creed. In early Buddhist Vinaya law, two monks can argue intensely about philosophy and still remain in full unity—schism (saṅghabheda) happens only when at least four monks on each side inside the same monastery boundary deliberately split the fortnightly Pātimokkha ceremony.',
    expertDefense:
      'Cullavagga VII.5 and Saṅghādisesa 10–11 codify bheda strictly as territorial-liturgical bifurcation (*nānā uposathaṃ karonti, nānā saṅghakammaṃ karonti*) within one *sīmā*—even though doctrinal or Vinaya pretexts (*aṭṭhārasa bhedakavatthūni*) motivate the split. This explains how Sarvāstivādins, Pudgalavādins, and Mahāyānists cohabited in Indian vihāras as peaceful *nānāsaṃvāsa* rather than mutual schismatics.',
    socraticSequence: [
      'Suppose two monks in the same monastery disagree on whether past dharmas exist—have they committed saṅghabheda?',
      'What happens legally if they still sit together peacefully inside the same sīmā for fortnightly uposatha?',
      'How does defining schism around ritual communion inside a single sīmā explain peaceful pluralism across India’s eighteen Nikāya schools?',
    ],
    memorableAnalogy:
      'Argue philosophy all afternoon at the dinner table—you’re still one household; schism is setting up a second competing kitchen inside the same house and refusing to eat together.',
    commonAudienceTrap:
      'Assuming the eighteen Nikāyas split like Protestant denominations solely over abstract philosophical creeds.',
  },
  {
    id: 'script-rajagaha-openness',
    topic: 'First Council at Rājagaha: Stabilization Without Total Closure',
    subfield: 'first-council-rajagaha',
    noviceExplanation:
      'Right after the Buddha passed away, 500 senior monks met at Rājagaha to chant and agree on his rules and teachings before memories faded. Yet the canon’s own report shows it wasn’t an authoritarian lock-down: elders argued over minor rules, and a late-arriving elder named Purāṇa politely kept his own direct memories of what he had heard from the Buddha.',
    expertDefense:
      'Cullavagga XI deliberately juxtaposes Mahākassapa’s conservative freeze on *khuddānukhuddakāni sikkhāpadāni* (under institutional indeterminacy and lay optics) with Purāṇa’s non-condemned dissent (*yathā mayā bhagavato sammukhā sutaṃ*), alongside total omission of the Abhidhamma Piṭaka—internal textual proof against later commentarial claims (Samantapāsādikā) of a sealed three-basket canon at Rājagaha.',
    socraticSequence: [
      'Why did Mahākassapa refuse to drop the "minor rules" even though DN 16 says the Buddha permitted it?',
      'If Rājagaha was meant to outlaw all rival textual memories, why did Cullavagga XI preserve Purāṇa’s refusal without punishing him?',
      'How does the absence of Abhidhamma in Cv XI reshape our timeline of the Tipiṭaka?',
    ],
    memorableAnalogy:
      'Rājagaha built the sturdy frame and foundation of a house—not a vacuum-sealed glass vault.',
    commonAudienceTrap:
      'Thinking all five Nikāyas and seven Abhidhamma books existed verbatim in 483/400 BCE.',
  },
  {
    id: 'script-vesali-not-mahasanghika',
    topic: 'Disentangling Vesālī (10 Points) from the Mahāsāṃghika Schism',
    subfield: 'second-council-vesali',
    noviceExplanation:
      'A century after the Buddha, monks at Vesālī started bending ten monastic rules—even collecting silver coins from laypeople. Elders from across northern India met in a balanced eight-person committee and ruled all ten unlawful. Importantly, despite what old textbooks claim, that ruling did not create the Mahāsāṃghika school—even the Mahāsāṃghika rulebook condemns taking silver!',
    expertDefense:
      'While Dīpavaṃsa 5 links the defeated Vajjiputtakas to a counter-council (*Mahāsaṅgīti*), comparative Vinaya research (Nattier & Prebish 1977; Cousins) establishes that the extant Mahāsāṃghika Vinaya (T. 1425) shares the exact condemnation of *jātarūparajata* and the ten points. The root Sthavira–Mahāsāṃghika split occurred later at Pāṭaliputta over Vinaya expansion or Mahādeva’s Five Points.',
    socraticSequence: [
      'Which of the ten Vajjiputtaka points threatened monastic quorum and boundary law, beyond food and money?',
      'Why did choosing Sabbakāmī (an eastern elder) as the respondent neutralize eastern complaints of bias?',
      'If Mahāsāṃghikas were the defeated silver-takers of Vesālī, what would you expect their own Vinaya to say about silver?',
    ],
    memorableAnalogy:
      'You wouldn’t claim a political party was founded to legalize embezzlement if its own founding charter bans embezzlement.',
    commonAudienceTrap:
      'Repeating the outdated Dīpavaṃsa conflation of Vesālī with the Sthavira–Mahāsāṃghika schism.',
  },
  {
    id: 'script-third-council-historiography',
    topic: 'Third Council Historiography: Chronicle vs. Epigraphy',
    subfield: 'third-council-pataliputta',
    noviceExplanation:
      'Sri Lankan chronicles describe a Third Council under Emperor Aśoka where Moggaliputta Tissa expelled corrupt impostors, championed "Vibhajjavāda," and wrote the Kathāvatthu. Modern historians notice two big clues: Aśoka’s own stone edicts confirm he expelled schismatics in white robes, yet neither Aśoka’s stones nor Northern Buddhist texts ever mention Moggaliputta Tissa or this Third Council.',
    expertDefense:
      'Triangulating *Mahāvaṃsa* 5 and *Samantapāsādikā* against Aśoka’s Schism Pillar Edicts (Kauśāmbī, Sāñcī, Sārnāth), Sāñcī Stūpa 2 reliquaries (Majjhima, Kāsapagota), and Vasumitra’s silence yields a balanced synthesis: historical Mauryan anti-schism enforcement and trans-regional missions occurred, while the Pāṭaliputta *Vibhajjavāda* council and *Kathāvatthu* reflect a regional Sthavira/Theravāda consolidation retrospectively universalized.',
    socraticSequence: [
      'Why would Aśoka’s generosity attract unordained impostors into robes in the first place?',
      'What does the silence of Sarvāstivāda and Mahāsāṃghika sources suggest about the scope of Moggaliputta Tissa’s council?',
      'Why do the Sāñcī relic caskets prevent us from dismissing the Mahāvaṃsa mission account as pure invention?',
    ],
    memorableAnalogy:
      'History by triangulation: stone edicts give the skeleton, reliquary caskets confirm names on the map, and regional chronicles supply the lineage memory.',
    commonAudienceTrap:
      'Either treating the Pāṭaliputta Third Council as universally accepted by all Buddhist schools, or dismissing the entire Aśokan narrative as pure myth.',
  },
  {
    id: 'script-asoka-two-tracks',
    topic: 'Aśoka’s Two Tracks: Civic Dharma vs. Monastic Dhamma',
    subfield: 'asokan-epigraphy-missions',
    noviceExplanation:
      'If you read Aśoka’s famous Rock Edicts, you might wonder if he even knew Buddhism—there’s no mention of the Four Noble Truths or Nirvana, only kindness to animals, respecting parents, and being polite to all religions. Then you read the Bhabra Edict, where he bows to the Buddha, Dharma, and Sangha and recommends seven specific Buddhist suttas! He wasn’t confused—he knew the difference between speaking as an emperor to everyone and speaking as a devotee to monks.',
    expertDefense:
      'Contrasting RE XII (inter-sectarian *vācāguti* and shared moral essence *sāravaḍhi*) and RE XIII (*dhammavijaya* toward five Hellenistic kings) with Bhabra (*dhammapaliyāyas*), Rummindei, and the Schism Edict demonstrates Aśoka’s deliberate bifurcation between universal pluralistic statecraft and personal monastic patronage—while Bhabra simultaneously provides a ~250 BCE terminus ante quem for named sutta texts without citing a closed Tipiṭaka.',
    socraticSequence: [
      'Why might an emperor ruling Brahmins, Jains, Ājīvikas, and Greeks avoid preaching *anattā* on public highway pillars?',
      'What specific evidence in the Bhabra Edict proves Aśoka knew named canonical discourses?',
      'What does the absence of "Tipiṭaka" or "Abhidhamma" in Bhabra tell us about canon development in 250 BCE?',
    ],
    memorableAnalogy:
      'A multilingual diplomat using shared civic grammar at the UN assembly while speaking native technical liturgy inside his home monastery.',
    commonAudienceTrap:
      'Claiming Aśoka’s Rock Edicts preached the Four Noble Truths, or claiming Aśoka wasn’t really an informed Buddhist.',
  },
  {
    id: 'script-oral-to-written',
    topic: 'How Bhāṇakas, Mātikās & Birch-Bark Preserved the Word',
    subfield: 'oral-transmission-stratigraphy',
    noviceExplanation:
      'Before printing or even regular writing of scriptures, monks formed specialized chanting guilds called bhāṇakas—like living audio departments—using condensed memory-lists called mātikās and rhythmic group chanting to keep teachings stable. Around the 1st century BCE, both northwest India (on Gāndhārī birch-bark) and Sri Lanka (at Aluvihāra during a terrible famine) independently started writing canons down.',
    expertDefense:
      'Combining Allon/Cousins’ critique of Parry–Lord improvisation with Buddhaghosa’s records of *Dīghabhāṇaka* vs. *Majjhimabhāṇaka* disagreements, *navaṅga* genre stratification, *sakāya niruttiyā* vernacularization (Cv V.33), and modern Nikāya–Āgama–Gāndhārī triangulation reveals how oral fidelity and regional textual divergence operated simultaneously.',
    socraticSequence: [
      'Why is group chanting (saṅgīti) far more conservative than a solo poet singing an epic?',
      'How can a condensed mātikā list function both as a memory aid and as the seed of Abhidharma philosophy?',
      'Why were the Gāndhārī Kharoṣṭhī birch-bark scrolls such a game-changer for scholars used to treating Pāli as the only early witness?',
    ],
    memorableAnalogy:
      'Think of mātikās as the compressed ZIP index and bhāṇakas as synchronized choir servers—until famine and migration prompted printing to birch-bark and palm-leaf backups.',
    commonAudienceTrap:
      'Assuming oral transmission meant wild distortion—or assuming Pāli is the oldest surviving physical manuscript tradition.',
  },
  {
    id: 'script-mahapadesa-nitattha',
    topic: 'How Buddhism Authenticates & Interprets Its Own Canon',
    subfield: 'canonical-hermeneutics',
    noviceExplanation:
      'How do you know if a teaching really reflects the Buddha’s wisdom—especially when two texts seem to clash? Early Buddhism gave two master tools: first, the Four Great References (Mahāpadesas), which say don’t trust prestige blindly, check everything against core Sutta and Vinaya; second, AN 2.25’s rule separating provisional everyday phrasing (neyyattha) from definitive ultimate analysis (nītattha).',
    expertDefense:
      'Integrating DN 16’s *Mahāpadesas*, AN 2.25’s *nītattha/neyyattha*, *Nettippakaraṇa*’s 16 *hāras*, *Catuḥpratisaraṇa*’s Four Reliances, and *sandhāya-bhāṣita* metaphors (Dhp 294) reveals a unified hermeneutic engine. Crucially, while Theravāda uses AN 2.25 to classify *puggala* as *neyyattha* and *anattā/khandhas* as *nītattha*, Madhyamaka later keeps the exact same rule while demoting *svabhāva*-Abhidharma to *neyārtha*.',
    socraticSequence: [
      'Under the Four Mahāpadesas, why can’t even a claim "direct from the Buddha’s mouth" bypass Sutta-Vinaya verification?',
      'If Dhammapada 294 literally says "kill mother and father," how do early hermeneutics prevent an absurd literal reading?',
      'Why do Theravāda and Madhyamaka both endorse AN 2.25 yet classify Abhidharma claims differently?',
    ],
    memorableAnalogy:
      'AN 2.25 is the operating-system rule everyone shares; changing which texts sit in the "definitive" folder changes the whole philosophical output.',
    commonAudienceTrap:
      'Thinking *neyyattha* means "false," or thinking the Four Reliances and *nītārtha/neyārtha* were invented only in late Mahāyāna.',
  },
];
