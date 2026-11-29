import type {
  CrossConnection,
  KeyDistractor,
  RecurringPattern,
} from '../../../types/philosophy.ts';

export const addedPatterns: RecurringPattern[] = [
  {
    name: 'Liturgical Boundary Over Creedal Uniformity',
    subfield: 'vinaya-jurisprudence',
    mechanics:
      'Whenever monastic unity is tested, Vinaya resolves the boundary via shared ritual participation inside a sīmā (uposatha/pavāraṇā) rather than demanding metaphysical consensus.',
    canonicalExamples: [
      'Mahāvagga II sīmā quorum rules',
      'Asokārāma seven-year uposatha suspension (Mahāvaṃsa 5)',
      'Nānāsaṃvāsa coexistence of diverse Nikāyas',
    ],
    recognitionCue: 'Look for uposatha suspension or rival kammavācā as the legal barometer of communion.',
    teachingHook: 'Ask: Why could two monks holding opposite theories of time sit in one vihāra, while two groups holding separate uposathas inside one sīmā committed schism?',
    linkedConceptIds: ['patimokkha-uposatha', 'sanghabheda-vs-nanasamvasa'],
  },
  {
    name: 'Procedural Neutralization of Factionalism',
    subfield: 'second-council-vesali',
    mechanics:
      'Deadlocked or emotionally heated disputes are shifted out of chaotic floor majoritarianism into balanced committee panels or structured confrontation.',
    canonicalExamples: [
      'Eight-elder ubbāhikā committee (4 East / 4 West) at Vesālī (Cv XII.2.7)',
      'Prohibition of yebhuyyasikā majority vote against Dhamma-Vinaya (Cv IV)',
      'Tiṇavatthāraka blanket amnesty for entangled minor quarrels',
    ],
    recognitionCue: 'Spot balanced regional panels or procedural blocks on mob voting.',
    teachingHook: 'Contrast Vesālī’s 4-east/4-west committee with simple majority voting.',
    linkedConceptIds: ['vesali-ubbahika-committee', 'adhikaranasamatha-seven-procedures'],
  },
  {
    name: 'Dual-Track Authority: Memory + Awakening',
    subfield: 'first-council-rajagaha',
    mechanics:
      'Canonical guardianship repeatedly requires both encyclopedic textual retention (bahussuta) and direct ethical/spiritual purity (arahatta or Vinaya uprightness).',
    canonicalExamples: [
      'Ānanda attaining arahantship the night before Rājagaha (Cv XI.1.6)',
      'Sativinaya acquittal grounded in unimpeachable mindfulness',
      'Purāṇa respected for direct personal audition from the Buddha',
    ],
    recognitionCue: 'Notice when scholarly recall alone is treated as insufficient without awakened character.',
    teachingHook: 'Show why Ānanda couldn’t enter the 500 until the night before Rājagaha despite knowing the most suttas.',
    linkedConceptIds: ['ananda-night-before-arahantship', 'purana-dissent'],
  },
  {
    name: 'Retrospective Retrojection onto Foundational Councils',
    subfield: 'first-council-rajagaha',
    mechanics:
      'Later traditions project fully matured canons, Abhidharma books, or sectarian victories backward onto earlier foundational councils to secure apostolic legitimacy.',
    canonicalExamples: [
      'Samantapāsādikā inserting seven Abhidhamma books into Rājagaha despite Cv XI silence',
      'Dīpavaṃsa linking Vesālī’s defeated Vajjiputtakas to the Mahāsāṃghika split',
      'Theravāda elevating a regional Vibhajjavāda purification into a pan-Buddhist Third Council',
    ],
    recognitionCue: 'Compare the earliest Vinaya stratum against 5th-century CE commentarial chronicles.',
    teachingHook: 'Train students to ask: "Is this detail in Cullavagga XI–XII, or only in Samantapāsādikā?"',
    linkedConceptIds: ['abhidhamma-silence-in-cv11', 'vesali-vs-mahasanghika-distinction', 'northern-silence-on-third-council'],
  },
  {
    name: 'The Patronage Paradox: Wealth as Institutional Threat',
    subfield: 'third-council-pataliputta',
    mechanics:
      'Economic prosperity and royal generosity—intended to strengthen the Saṅgha—repeatedly erode mendicant boundaries and attract non-committed opportunists.',
    canonicalExamples: [
      'Commercial Vesālī monetization sparking jātarūparajata (Cv XII)',
      'Lavish Mauryan patronage drawing unordained titthiyā into robes (Mhv 5)',
      'Development of kappiyakāraka lay stewards to insulate monks from cash',
    ],
    recognitionCue: 'Trace disciplinary crises back to urban coinage or imperial endowment surges.',
    teachingHook: 'Point out that Buddhism’s hardest internal purges followed wealth, not poverty.',
    linkedConceptIds: ['jataruparajata-monetary-crisis', 'asokarama-seven-year-suspension'],
  },
  {
    name: 'Audience-Bifurcated Royal Discourse',
    subfield: 'asokan-epigraphy-missions',
    mechanics:
      'State patrons address pluralistic empires in universal civic ethics while reserving explicit doctrinal texts and disciplinary mandates for monastic audiences.',
    canonicalExamples: [
      'Aśoka’s Rock Edicts (civic ahiṃsā, svarga, sectarian harmony in RE XII)',
      'Aśoka’s Bhabra Edict (Triple Gem & 7 named suttas for Māgadha Saṅgha)',
      'Aśoka’s Schism Edict (white-robe expulsion at Kauśāmbī, Sāñcī, Sārnāth)',
    ],
    recognitionCue: 'Always ask: "Who is the intended reader of this Aśokan stone?"',
    teachingHook: 'Resolve the "was Aśoka really Buddhist?" puzzle in one minute by sorting public vs. monastic edicts.',
    linkedConceptIds: ['asokan-dharma-vs-monastic-dhamma', 'asoka-bhabra-edict', 'asoka-schism-edict'],
  },
  {
    name: 'Matrix-First Textual Generation',
    subfield: 'oral-transmission-stratigraphy',
    mechanics:
      'Bare mnemonic lists and skeleton tables precede—and subsequently generate—elaborated prose expositions, commentaries, and full Abhidharma treatises.',
    canonicalExamples: [
      'Pātimokkha rule-list → Suttavibhaṅga word-by-word commentary',
      'DN 33–34 numbered mātikās → Dhammasaṅgaṇī & Kathāvatthu',
      'Tipiṭaka written at Aluvihāra alongside its Aṭṭhakathā interpretive frame',
    ],
    recognitionCue: 'Look for compressed summary indices (mātikā) functioning as the seed of larger treatises.',
    teachingHook: 'Show how the same generative pattern builds both the Vinaya Piṭaka and the Abhidhamma Piṭaka.',
    linkedConceptIds: ['matika-proto-abhidharma', 'kathavatthu-reductio-genesis'],
  },
  {
    name: 'Acoustic Checksums in Collective Orality',
    subfield: 'oral-transmission-stratigraphy',
    mechanics:
      'Formulaic repetition, waxing-syllable strings, and peyyāla abbreviation cycles serve as communal error-detection protocols during unison chanting rather than aesthetic padding.',
    canonicalExamples: [
      'DN 33 Saṅgīti Sutta’s numerical progression 1–10',
      'Stock pericopes shared verbatim across Pāli Nikāyas and Chinese Āgamas',
      'Dīghabhāṇaka vs. Majjhimabhāṇaka guild specialization',
    ],
    recognitionCue: 'When repetitive sutta prose feels tedious to modern readers, identify its mnemonic checksum function.',
    teachingHook: 'Explain Mark Allon’s waxing-syllable insight: Pāli lists are often ordered by increasing syllable count for smooth vocal cadence.',
    linkedConceptIds: ['sangiti-collective-orality', 'bhanaka-oral-guilds'],
  },
  {
    name: 'Vernacular Liberation Followed by Classical Sacralization',
    subfield: 'oral-transmission-stratigraphy',
    mechanics:
      'Early Buddhism breaks Vedic sacred-language monopoly to teach in regional speech, yet subsequent scholasticism elevates its own preserved Prakrit or Sanskrit into quasi-sacred prestige.',
    canonicalExamples: [
      'Cullavagga V.33 rejecting Vedic chandaso for sakāya niruttiyā',
      'MN 139 warning not to cling to local dialect words',
      'Buddhaghosa later glossing sakāya niruttiyā as the Buddha’s own Māgadhī/Pāli',
    ],
    recognitionCue: 'Contrast the original anti-elitist ruling in Cv V.33 with later commentarial Pāli/Sanskrit prestige.',
    teachingHook: 'Ask students whether Pāli was the Buddha’s exact spoken mother tongue or a standardized Middle Indo-Aryan canonical koine.',
    linkedConceptIds: ['sakaya-niruttiya-language-rule', 'gandhari-kharosthi-manuscripts'],
  },
  {
    name: 'Parallel Independent Manuscript Transitions (1st c. BCE)',
    subfield: 'oral-transmission-stratigraphy',
    mechanics:
      'Oral canons transition to written media across distinct regions under demographic or institutional pressures, preserving independent regional snapshots.',
    canonicalExamples: [
      'Sri Lankan Pāli palm-leaf inscription at Aluvihāra (Mhv 33)',
      'Northwest Indian Gāndhārī Kharoṣṭhī birch-bark scrolls (British Library / Senior)',
      'Mainland Āgama transmissions later translated into Chinese',
    ],
    recognitionCue: 'Reject single-source canon myths by placing Aluvihāra and Gandhāra side by side in the 1st c. BCE.',
    teachingHook: 'Explain why Gāndhārī birch-bark scrolls shatter the illusion of a single Pāli-only early manuscript age.',
    linkedConceptIds: ['aluvihara-first-century-inscription', 'gandhari-kharosthi-manuscripts'],
  },
  {
    name: 'Internal Constitutional Self-Correction',
    subfield: 'canonical-hermeneutics',
    mechanics:
      'Early texts anticipate post-parinibbāna forgery and sectarian invention by embedding explicit testing protocols that override personal prestige.',
    canonicalExamples: [
      'DN 16 / AN 4.180 Four Mahāpadesas (Sutta-Vinaya cross-check)',
      'Mahāvagga VI.40 Vinaya Mahāpadesas (kappiya/akappiya analogy)',
      'Catuḥpratisaraṇa prioritizing dharma over person',
    ],
    recognitionCue: 'Look for mechanisms that suspend judgment on speaker credentials until textual/ethical coherence is verified.',
    teachingHook: 'Highlight how rare it is for an ancient scripture to prescribe skepticism even toward claims attributed directly to its own founder.',
    linkedConceptIds: ['mahapadesa-four-references', 'vinaya-four-mahapadesas', 'catuhpratisarana-four-reliances'],
  },
  {
    name: 'Semantic Stratification Without Textual Censorship',
    subfield: 'canonical-hermeneutics',
    mechanics:
      'When two canonical passages conflict on the surface, Buddhist exegetes preserve both intact by assigning them to different semantic strata (neyyattha vs. nītattha) rather than deleting either.',
    canonicalExamples: [
      'Dhp 160 ("self is protector") vs. Dhp 279 ("all dhammas non-self")',
      'SN 22.22 Bhārahāra Sutta ("burden-bearer") read as neyyattha by Theravāda',
      'Dhp 294 ("kill mother and father") decoded as sandhāya-bhāṣita',
    ],
    recognitionCue: 'Spot apparent doctrinal contradictions resolved by distinguishing conventional/pedagogical sense from definitive analysis.',
    teachingHook: 'Compare this preservationist strategy to editing out uncomfortable verses—Buddhism keeps the verse and stratifies the meaning.',
    linkedConceptIds: ['nitattha-neyyattha-criterion', 'sandhabhasha-early-foreshadowing'],
  },
  {
    name: 'Hermeneutic Inversion Across Rival Schools',
    subfield: 'canonical-hermeneutics',
    mechanics:
      'Successive Buddhist traditions preserve identical formal hermeneutic categories (AN 2.25; Catuḥpratisaraṇa; subhāsita) while inverting which doctrines count as definitive vs. provisional.',
    canonicalExamples: [
      'Theravāda: khandha/dhātu = nītattha; puggala = neyyattha',
      'Madhyamaka: śūnyatā = nītārtha; Abhidharma svabhāva = neyārtha',
      'Bhabra ("all Buddha-speech is well spoken") → Mahāyāna ("all well-spoken truth is Buddha-speech")',
    ],
    recognitionCue: 'Notice two schools agreeing on the exact same sutta rule while reaching opposite ontological rankings.',
    teachingHook: 'Show how AN 2.25 is the shared grammar of intra-Buddhist philosophical revolutions.',
    linkedConceptIds: ['nitattha-neyyattha-criterion', 'buddhavacana-subhasita-inversion'],
  },
  {
    name: 'Method-to-Sect Semantic Drift',
    subfield: 'third-council-pataliputta',
    mechanics:
      'Descriptive methodological adjectives from early discourses crystallize over centuries into proper sectarian or lineage identifiers.',
    canonicalExamples: [
      'Vibhajjavādin (MN 99 analytical answerer) → Pāṭaliputta Theravāda lineage name',
      'Bahussuta / Suttanta-holder → Sautrāntika school identity',
      'Theravāda ("teaching of the elders") → specific Sinhala-Southeast Asian school',
    ],
    recognitionCue: 'Check whether a term in a Nikāya sutta means a general practice/method rather than the later organized school sharing that name.',
    teachingHook: 'Ask: When MN 99 calls the Buddha a Vibhajjavādin, does it mean he belonged to the Sri Lankan Mahāvihāra sect?',
    linkedConceptIds: ['vibhajjavada-method-vs-lineage', 'moggaliputta-tissa-vibhajjavada'],
  },
  {
    name: 'From Remedial Shame to Awakened Reintegration',
    subfield: 'vinaya-jurisprudence',
    mechanics:
      'Except for irreversible pārājika, Vinaya discipline treats penalties as therapeutic and restorative—ending the moment genuine moral reform occurs.',
    canonicalExamples: [
      'Brahmadaṇḍa dissolving automatically upon Channa’s arahantship (Cv XI.1.15)',
      'Parivāsa and mānatta probation leading to abbhāna rehabilitation for saṅghādisesa',
      'Ānanda’s voluntary confession restoring harmony at Rājagaha',
    ],
    recognitionCue: 'Contrast rehabilitative Vinaya acts with irreversible pārājika defeat.',
    teachingHook: 'Show how Brahmadaṇḍa’s automatic termination proves Vinaya’s goal is transformation, not vindictive punishment.',
    linkedConceptIds: ['brahmadanda-on-channa', 'ananda-five-dukkata-charges'],
  },
  {
    name: 'Physical Epigraphy as Chronicle Calibration',
    subfield: 'asokan-epigraphy-missions',
    mechanics:
      'Archaeological inscriptions neither blindly confirm every pious chronicle miracle nor justify sweeping dismissal; they calibrate dates, real geographical networks, and institutional concerns.',
    canonicalExamples: [
      'Maski Edict confirming Devānampiya Piyadassi = Aśoka',
      'Sāñcī/Sonari relic caskets confirming Majjhima & Kassapagotta as Himavanta teachers',
      'Schism Edict confirming Aśokan white-robe expulsion without naming Moggaliputta Tissa',
    ],
    recognitionCue: 'Use stone inscriptions to distinguish corroborated historical cores from late narrative framing.',
    teachingHook: 'Model the middle way between naive fundamentalism and hyper-skeptical dismissal.',
    linkedConceptIds: ['sanchi-sonari-relic-corroboration', 'asoka-schism-edict', 'devanampiya-piyadassi-epigraphy'],
  },
];

export const addedCrossConnections: CrossConnection[] = [
  {
    targetSuiteId: 'pre-buddhist-matrix',
    targetSuiteTitle: 'Pre-Buddhist Śramaṇa & Vedic Matrix',
    bridgeConcept: 'Śramaṇa Saṅgha vs. Vedic Brāhmaṇa Orality & Language',
    structuralParallel:
      'Just as Vedic śākhās perfected oral preservation, Buddhist bhāṇakas built guild memory; yet Buddhism rejected Vedic apauruṣeyatva and sacred Sanskrit chandaso (Cv V.33) in favor of vernacular dialects and Gaṇasaṅgha republican kammavācā procedures.',
    keyContrast:
      'Vedic orality guarded exact phonetic mantras in immutable Sanskrit; Buddhist orality guarded semantic-doctrinal structure across living Prakrits.',
    teachingBridge:
      'Link Vinaya voting/quorum rules directly back to the Vajjian gaṇasaṅgha republics studied in Suite 01.',
  },
  {
    targetSuiteId: 'early-buddhist-praxis',
    targetSuiteTitle: 'Early Buddhist Path, Ethics & Epistemology',
    bridgeConcept: 'Kālāma Autonomy & Mahāpadesa Verification',
    structuralParallel:
      'The Kālāma Sutta’s rejection of blind reliance on tradition/rumor (Suite 03) finds its institutional counterpart in DN 16’s Four Mahāpadesas and the Four Reliances (Suite 04): personal discernment and communal Sutta-Vinaya coherence reinforce one another.',
    keyContrast:
      'Kālāma advises non-monastic seekers on ethical-experiential testing; Mahāpadesas guide ordained assemblies on authenticating purported scriptures.',
    teachingBridge:
      'Show that early Buddhism balanced individual epistemic responsibility with collective textual checks.',
  },
  {
    targetSuiteId: 'theravada-abhidhamma',
    targetSuiteTitle: 'Theravāda Abhidhamma & Vibhajjavāda',
    bridgeConcept: 'Mātikās, Vibhajjavāda & Kathāvatthu Genesis',
    structuralParallel:
      'Suite 04 traces how oral mātikās and Moggaliputta Tissa’s Pāṭaliputta Vibhajjavāda synthesis gave birth to the Kathāvatthu—setting the exact institutional and dialectical foundation for Suite 06’s Theravāda Abhidhamma system.',
    keyContrast:
      'Suite 04 examines the Third Council historiography and proto-Abhidharma origins; Suite 06 unpacks the mature 24 Paṭṭhāna conditions and cittavīthi psychology.',
    teachingBridge:
      'Trace the straight developmental line: DN 33 Saṅgīti Mātikā → Kathāvatthu → Buddhaghosa’s Visuddhimagga.',
  },
  {
    targetSuiteId: 'sarvastivada-vaibhasika',
    targetSuiteTitle: 'Sarvāstivāda–Vaibhāṣika Realism',
    bridgeConcept: 'Post-Aśokan Split & Northern Council Memory',
    structuralParallel:
      'Both Vibhajjavāda (Suite 04) and Sarvāstivāda (Suite 07) claim authentic Sthavira continuity after Aśoka—with Sarvāstivādins flourishing in Kasmīra–Gandhāra (Majjhantika’s mission region) and later convening their own Kashmir council under Kaniṣka.',
    keyContrast:
      'Theravāda anchors identity in Moggaliputta Tissa’s Pāṭaliputta council and Kathāvatthu; Sarvāstivāda omits Pāṭaliputta and centers on Kātyāyanīputra’s Jñānaprasthāna and the Mahāvibhāṣā.',
    teachingBridge:
      'Use Majjhantika’s mission to Kasmīra–Gandhāra to connect Suite 04’s geography directly to Sarvāstivāda’s homeland.',
  },
  {
    targetSuiteId: 'sautrantika-critique',
    targetSuiteTitle: 'Sautrāntika Nominalism & Vasubandhu’s Kośa',
    bridgeConcept: 'Sutta-Only Mahāpadesa Appeal Against Abhidharma Piṭaka',
    structuralParallel:
      'Sautrāntikas ("Sūtra-followers") weaponize the exact stratigraphic observation noted in Suite 04—namely that DN 16’s Mahāpadesas cite Sutta and Vinaya without mentioning Abhidharma—to challenge Vaibhāṣika Abhidharma’s status as direct buddhavacana.',
    keyContrast:
      'Suite 04 documents the historical omission of Abhidhamma in Cv XI and DN 16; Suite 08 explores how Sautrāntikas turn that omission into a radical nominalist epistemology.',
    teachingBridge:
      'Ask students: How would a Sautrāntika debate a Theravādin over whether Abhidharma was chanted at Rājagaha?',
  },
  {
    targetSuiteId: 'prajnaparamita-mahayana',
    targetSuiteTitle: 'Prajñāpāramitā & Early Mahāyāna Sūtras',
    bridgeConcept: 'From Bhabra’s Subhāsite to Mahāyāna Buddhavacana',
    structuralParallel:
      'Mahāyāna’s defense of new sūtras relies directly on Suite 04’s canonical hermeneutic shifts: flipping Aśoka’s Bhabra formula via AN 8.8 ("whatever is well spoken is buddhavacana") and deploying the Four Reliances (artha > vyañjana).',
    keyContrast:
      'Early councils anchored buddhavacana in communal oral lineage from Rājagaha; Mahāyāna supplemented oral lineage with soteriological efficacy and meditative visionary transmission.',
    teachingBridge:
      'Show how Mahāyāna didn’t break the hermeneutic rules—it leveraged AN 8.8, AN 2.25, and Catuḥpratisaraṇa from inside the tradition.',
  },
  {
    targetSuiteId: 'yogacara-cittamatra',
    targetSuiteTitle: 'Yogācāra, Vijñaptimātra & Eight Consciousnesses',
    bridgeConcept: 'Sandhāya-bhāṣita to Abhisandhi & Three-Turning Hermeneutics',
    structuralParallel:
      'Yogācāra’s Saṃdhinirmocana Sūtra (Three Turnings of the Wheel) and Asaṅga’s four abhisandhis systematize Suite 04’s early nītattha/neyyattha (AN 2.25) and sandhāya-bhāṣita (Dhp 294) distinctions.',
    keyContrast:
      'Early Pāli hermeneutics classifies conventional person-talk as neyyattha; Yogācāra classifies both early realism and unexplained emptiness as neyārtha requiring the Three Natures as nītārtha.',
    teachingBridge:
      'Trace the three-step evolution: AN 2.25 + Dhp 294 → Nettippakaraṇa → Saṃdhinirmocana’s hermeneutic turnings.',
  },
  {
    targetSuiteId: 'vajrayana-tantra',
    targetSuiteTitle: 'Vajrayāna Tantra & Esoteric Hermeneutics',
    bridgeConcept: 'Dhammapada 294 & Sandhābhāṣā "Twilight Language"',
    structuralParallel:
      'Shock-value transgressive metaphors in Dhp 294 ("slaying mother and father")—already recognized as sandhāya-bhāṣita in early Pāli tradition—anticipate Vajrayāna’s sandhyābhāṣā, where literal antinomian words encode subtle psychological/yogic transformation.',
    keyContrast:
      'Early canonical sandhāya-bhāṣita remains strictly allegorical within Vinaya celibacy and non-violence; Tantric sandhābhāṣā operates inside esoteric sādhanā and maṇḍala initiation.',
    teachingBridge:
      'Use Dhp 294 to cure the misconception that cryptic "shock-language" appeared out of nowhere in medieval Tantra.',
  },
  {
    targetSuiteId: 'engaged-buddhism-ecophilosophy',
    targetSuiteTitle: 'Engaged Buddhism & Ecophilosophy',
    bridgeConcept: 'Aśoka’s Civic Dharma, Ahiṃsā & Ecological Compassion',
    structuralParallel:
      'Aśoka’s Rock and Pillar Edicts (RE I animal protection, RE II medical herbs for humans and beasts, Pillar Edict V wildlife bans, RE XII inter-religious respect) serve as Engaged Buddhism’s premier classical precedent for non-sectarian public policy.',
    keyContrast:
      'Aśoka ruled as an imperial monarch exercising soft-power dhammavijaya; modern Engaged Buddhists operate in democratic/activist civil spheres.',
    teachingBridge:
      'Examine how modern Buddhist ethicists mine Aśoka’s Pillar Edict V (protecting forests and species) alongside Rock Edict XII.',
  },
];

export const addedDistractors: KeyDistractor[] = [
  {
    id: 'dist-two-subhaddas',
    trapName: 'Confusing the Two Subhaddas at Kusinārā',
    subfield: 'first-council-rajagaha',
    severity: 'Classic',
    confusedPair: 'Subhadda the wandering ascetic (last convert) vs. Subhadda the late-ordained monk (First Council trigger)',
    whySmartLearnersFallForIt:
      'Both figures appear at Kusinārā in the exact same final days of the Buddha’s life and bear the identical name Subhadda.',
    exactDistinction:
      'The paribbājaka Subhadda approached the dying Buddha in DN 16.5, became his final direct disciple, and attained arahantship; the cynical old monk Subhadda (who had been ordained late in life at Ātumā) rejoiced at the parinibbāna in Cv XI.1.1, triggering Mahākassapa’s First Council.',
    primarySourceDisproof: 'DN 16.5.23–30 vs. Vinaya Cullavagga XI.1.1.',
    quickDiagnosticTest: 'Ask: Was the council-triggering Subhadda a seeker converting on the Buddha’s deathbed, or an already-ordained monk resenting Vinaya discipline?',
    argueToExposeIt: 'Point out that the deathbed convert attained arahantship immediately, whereas the council-triggering Subhadda lamented the Buddha’s constant moral correction.',
  },
  {
    id: 'dist-ananda-pali-abhidhamma',
    trapName: 'Claiming Cullavagga XI Records Ānanda Reciting the Abhidhamma Piṭaka',
    subfield: 'first-council-rajagaha',
    severity: 'Subtle',
    confusedPair: 'Vinaya Cullavagga XI (Vinaya + Dhamma only) vs. Samantapāsādikā (retroactive Tipiṭaka)',
    whySmartLearnersFallForIt:
      'Later Theravāda tradition teaches that all three Piṭakas were rehearsed at Rājagaha, and readers retroactively assume this is in Cullavagga XI itself.',
    exactDistinction:
      'Cullavagga XI explicitly describes only Upāli reciting Vinaya and Ānanda reciting the five Nikāyas (Dhamma); Abhidhamma’s inclusion at Rājagaha appears only centuries later in commentaries like Buddhaghosa’s Samantapāsādikā.',
    primarySourceDisproof: 'Vinaya Cullavagga XI.1.7–8 contrasted with Samantapāsādikā I.15–18.',
    quickDiagnosticTest: 'Check the text of Cullavagga XI: does the word "Abhidhamma" appear in the recitation report? No.',
    argueToExposeIt: 'Distinguish canonical Vinaya memory (twofold Dhamma-Vinaya) from 5th-c. CE commentarial harmonization (threefold Tipiṭaka).',
  },
  {
    id: 'dist-purana-excommunicated',
    trapName: 'Assuming Purāṇa Was Condemned or Expelled for Rejecting the Rājagaha Recension',
    subfield: 'first-council-rajagaha',
    severity: 'Classic',
    confusedPair: 'Purāṇa’s non-condemned dissent vs. Devadatta/Channa disciplinary sanctions',
    whySmartLearnersFallForIt:
      'Modern readers assume that refusing to accept an ecumenical council’s canon automatically makes someone a heretic or schismatic.',
    exactDistinction:
      'Purāṇa politely praised the elders’ chanting while stating he would keep what he had directly heard from the Buddha; Cullavagga XI records zero censure, expulsion, or Brahmadaṇḍa against him.',
    primarySourceDisproof: 'Vinaya Cullavagga XI.1.11.',
    quickDiagnosticTest: 'Was Purāṇa punished like Channa? No—Channa was penalized for stubborn arrogance against admonition, whereas Purāṇa was respectfully left with his own direct memory.',
    argueToExposeIt: 'Use Purāṇa’s respected autonomy to prove Rājagaha did not claim monopoly erasure over other elders’ oral memories.',
  },
  {
    id: 'dist-ten-points-vs-five-points',
    trapName: 'Conflating the Ten Points of Vesālī (Dasavatthūni) with Mahādeva’s Five Points',
    subfield: 'second-council-vesali',
    severity: 'Lethal',
    confusedPair: 'Vajjiputtaka Ten Vinaya Indulgences (Cv XII) vs. Mahādeva’s Five Theses on Arahants',
    whySmartLearnersFallForIt:
      'Both are numbered lists associated with early pre-Aśokan/Aśokan councils and sectarian division.',
    exactDistinction:
      'The Dasavatthūni (10 points) at Vesālī are purely practical Vinaya rules (salt, eating past noon, gold/silver, etc.); Mahādeva’s Five Points are doctrinal claims about arahant fallibility (nocturnal emission, ignorance, doubt, awakening via others, vocal exclamation) debated later at Pāṭaliputta.',
    primarySourceDisproof: 'Vinaya Cullavagga XII.2.8 vs. Vasumitra’s Samayabhedoparacanacakra & Kathāvatthu II.1–5.',
    quickDiagnosticTest: 'Count the items and check the topic: 10 disciplinary allowances = Vesālī; 5 arahant-imperfection theses = Mahādeva.',
    argueToExposeIt: 'Remind students that silver coins and horn-salt have nothing to do with whether an arahant can have nocturnal emissions.',
  },
  {
    id: 'dist-yebhuyyasika-at-vesali',
    trapName: 'Thinking the Second Council Decided the Ten Points by Majority Ballot (Yebhuyyasikā)',
    subfield: 'second-council-vesali',
    severity: 'Subtle',
    confusedPair: 'Ubbāhikā (balanced 8-elder committee referral) vs. Yebhuyyasikā (floor majority vote)',
    whySmartLearnersFallForIt:
      'Students remember "700 monks gathered at Vesālī" and "voting procedures exist in Vinaya," assuming a 700-monk majority vote settled it.',
    exactDistinction:
      'When the 700-person assembly became too noisy, the elders explicitly invoked ubbāhikā—referring the case to an 8-member panel (4 East, 4 West) where Revata questioned Sabbakāmī—and Vinaya law forbids majority vote where one faction supports an unlawful practice.',
    primarySourceDisproof: 'Vinaya Cullavagga XII.2.7.',
    quickDiagnosticTest: 'Ask: Did the Vesālī elders distribute salākā voting sticks, or appoint 4 eastern + 4 western elders? They appointed the 8-elder committee.',
    argueToExposeIt: 'Explain why ubbāhikā protected statutory Vinaya accuracy from noisy floor numbers.',
  },
  {
    id: 'dist-adhikaranasamatha-meditation',
    trapName: 'Translating Adhikaraṇasamatha as "Calm Meditation Practice"',
    subfield: 'vinaya-jurisprudence',
    severity: 'Classic',
    confusedPair: 'Samatha (calm-abiding jhāna meditation) vs. Adhikaraṇa-samatha (legal dispute settlement)',
    whySmartLearnersFallForIt:
      'Samatha is one of the most famous terms in Buddhist meditation (samatha-vipassanā).',
    exactDistinction:
      'In Vinaya jurisprudence, adhikaraṇa means a formal legal issue/dispute, and samatha means pacification or judicial resolution—referring to the seven conflict-settlement procedures closing the Pātimokkha.',
    primarySourceDisproof: 'Vinaya Cullavagga IV (Samathakkhandhaka) & MN 104.',
    quickDiagnosticTest: 'Check the compound: are "majority vote" (yebhuyyasikā) and "verdict of non-insanity" (amūḷhavinaya) meditation techniques? No—they are legal procedures.',
    argueToExposeIt: 'Highlight how identical Pāli roots shift from contemplative to legal technical senses between Sutta and Vinaya.',
  },
  {
    id: 'dist-chanda-desire-vs-proxy',
    trapName: 'Confusing Vinaya "Chanda" (Proxy Consent) with Psychological Craving/Desire',
    subfield: 'vinaya-jurisprudence',
    severity: 'Subtle',
    confusedPair: 'Chanda in Abhidhamma/Sutta (desire/intention) vs. Chanda in Vinaya (valid proxy consent for kammavācā)',
    whySmartLearnersFallForIt:
      'Chanda is ubiquitous in Abhidhamma as "wish-to-act" (one of the four iddhipādas or pakinnaka cetasikas).',
    exactDistinction:
      'In Vinaya Mahāvagga II & IX, an ill resident monk inside a sīmā sends his chanda—legally binding proxy consent—so the assembly can convene a valid uposatha or kammavācā without becoming vagga.',
    primarySourceDisproof: 'Vinaya Mahāvagga II.23 & IX.3.',
    quickDiagnosticTest: 'Ask: Why does an ill monk "give chanda" to a messenger monk before Uposatha? Not psychological intention, but formal proxy consent.',
    argueToExposeIt: 'Another sharp example of Vinaya legal vocabulary repurposing ordinary Pāli psychological terms.',
  },
  {
    id: 'dist-parajika-reinstatable',
    trapName: 'Assuming Any Vinaya Offense Can Be Cleared by Confession or Probation',
    subfield: 'vinaya-jurisprudence',
    severity: 'Classic',
    confusedPair: 'Saṅghādisesa (rehabilitable via parivāsa/mānatta) vs. Pārājika (irreversible defeat)',
    whySmartLearnersFallForIt:
      'Compassion and forgiveness are central Buddhist themes, tempting learners to think confession restores everything.',
    exactDistinction:
      'Confession clears pācittiya/dukkaṭa faults and probation/rehabilitation restores saṅghādisesa faults, whereas any of the four pārājikas permanently terminates full monastic communion for this lifetime (asaṃvāsa).',
    primarySourceDisproof: 'Vinaya Suttavibhaṅga, Pārājika 1–4.',
    quickDiagnosticTest: 'Can a monk guilty of intentional murder or false claim of arahantship do a 6-day mānatta and return? Never.',
    argueToExposeIt: 'Explain that pārājika protects communal trust by making four foundational breaches irreversible within that life.',
  },
  {
    id: 'dist-sarvastivada-as-vibhajjavada',
    trapName: 'Confusing Vibhajjavāda with Sarvāstivāda Realism',
    subfield: 'third-council-pataliputta',
    severity: 'Subtle',
    confusedPair: 'Vibhajjavāda ("doctrine of analysis") vs. Sarvāstivāda ("everything-past-present-future-exists")',
    whySmartLearnersFallForIt:
      'Both names end in -vāda, emerged out of the post-Aśokan Sthavira matrix, and sound philosophically technical.',
    exactDistinction:
      'Vibhajjavādins are defined precisely by *opposing* Sarvāstivāda’s pan-temporal ontology ("only the present exists, plus past kamma not yet ripened" in mainland Vibhajyavāda; present-only in Theravāda Kathāvatthu I.6).',
    primarySourceDisproof: 'Kathāvatthu I.6 (Sabbam atthī ti kathā) & Abhidharmakośabhāṣya V.25.',
    quickDiagnosticTest: 'Check Kathāvatthu I.6: Does Moggaliputta Tissa defend "everything past/future exists" or refute it? He refutes it.',
    argueToExposeIt: 'Remember the polemical polarity: at the Third Council/Kathāvatthu, Vibhajjavāda and Sarvāstivāda stand on opposite sides.',
  },
  {
    id: 'dist-kathavatthu-pure-250bce',
    trapName: 'Assuming the Entire Extant Kathāvatthu Was Spoken Verbatim in 250 BCE',
    subfield: 'third-council-pataliputta',
    severity: 'Lethal',
    confusedPair: 'Moggaliputta Tissa’s 3rd-c. BCE core vs. Multi-century stratified expansion',
    whySmartLearnersFallForIt:
      'Because Theravāda attributes the Kathāvatthu to Moggaliputta Tissa at the Third Council, readers assume all 23 chapters froze on that day.',
    exactDistinction:
      'Internal stylistic and doxographical analysis (comparing earlier chapters like Puggalakathā against later chapters refuting Andhakas, Vetulyakas, and Uttarāpathakas) shows an early Pāṭaliputta core expanded over centuries as new sectarian controversies emerged.',
    primarySourceDisproof: 'Kathāvatthu-aṭṭhakathā attribution of later chapters to post-Aśokan schools (Andhakas, Vetulyakas); Norman (1983).',
    quickDiagnosticTest: 'Ask: Could Moggaliputta Tissa in 250 BCE have debated Vetulyaka/Mahāyānist-leaning theses from centuries later? Only if the text grew by accretion.',
    argueToExposeIt: 'Explain how the Kathāvatthu’s standardized *mātikā* debate format allowed later elders to append new controversies seamlessly.',
  },
  {
    id: 'dist-bhabra-lists-tipitaka',
    trapName: 'Claiming Aśoka’s Bhabra Edict Explicitly Names the "Tipiṭaka" or "Five Nikāyas"',
    subfield: 'asokan-epigraphy-missions',
    severity: 'Classic',
    confusedPair: 'Seven individual dhammapaliyāyas in Bhabra vs. Formal Tipiṭaka/Nikāya titles',
    whySmartLearnersFallForIt:
      'Since Bhabra’s seven texts mostly match items inside our modern Nikāyas and Suttanipāta, people misremember Bhabra as citing the Nikāyas by name.',
    exactDistinction:
      'The Bhabra Edict names seven individual discourse/verse titles (Vinayasamukase, Aliyavasāni, Anāgatabhayāni, Munigāthā, Moneyyasūte, Upatisapasine, Lāghulovāde) without once using the words Tipiṭaka, Nikāya, Āgama, or Abhidhamma.',
    primarySourceDisproof: 'Full Prakrit text of the Bhabra / Calcutta-Bairat Edict.',
    quickDiagnosticTest: 'Look for the word "Tipiṭaka" or "Majjhima Nikāya" in Bhabra—neither appears.',
    argueToExposeIt: 'Use Bhabra accurately: it proves named sutta units existed by ~250 BCE, NOT that the three-basket architectural labels were already standard.',
  },
  {
    id: 'dist-piyadassi-not-asoka',
    trapName: 'Thinking "Devānampiya Piyadassi" Was a Sri Lankan King or Different Monarch from Aśoka',
    subfield: 'asokan-epigraphy-missions',
    severity: 'Classic',
    confusedPair: 'Devānampiya Piyadassi (Aśoka Maurya) vs. Devānampiyatissa of Sri Lanka',
    whySmartLearnersFallForIt:
      'Sri Lanka’s contemporary king was named Devānampiyatissa ("Beloved of the Gods Tissa"), and major Mauryan edicts omit the personal name "Aśoka."',
    exactDistinction:
      'Dīpavaṃsa 6 explicitly identifies Aśoka as Piyadassi, and the Maski, Gujarra, Nittur, and Udegolam edicts literally bear "Devānampiyasa Asokasa"—proving Piyadassi is Emperor Aśoka Maurya.',
    primarySourceDisproof: 'Maski Minor Rock Edict; Gujarra Edict; Dīpavaṃsa 6.1–2.',
    quickDiagnosticTest: 'Check the Maski inscription: "Devānampiyasa Asokasa" removes all doubt.',
    argueToExposeIt: 'Note that Devānampiyatissa of Laṅkā actually *adopted* the title Devānampiya in homage to his Mauryan contemporary Aśoka.',
  },
  {
    id: 'dist-schism-edict-monks-only',
    trapName: 'Assuming Aśoka’s Schism Edict Applied Only to Monks (Bhikkhus)',
    subfield: 'asokan-epigraphy-missions',
    severity: 'Subtle',
    confusedPair: 'Male-only reading vs. Explicit inclusion of bhikkhunīs',
    whySmartLearnersFallForIt:
      'Many general discussions of saṅghabheda focus on Devadatta or male council elders.',
    exactDistinction:
      'Aśoka’s Schism Edict explicitly states "whoever—whether monk or nun (bhikhū vā bhikhunī vā)—splits the Saṅgha shall be made to wear white robes and dwell in a non-monastic residence," proving an active, institutionalized bhikkhunī Saṅgha across Mauryan centers.',
    primarySourceDisproof: 'Kauśāmbī / Sāñcī / Sārnāth Schism Pillar Edict.',
    quickDiagnosticTest: 'Check the exact Prakrit pair in the edict: *bhikhū vā bhikhunī vā* (both monks and nuns).',
    argueToExposeIt: 'Use this epigraphic detail to verify female monastic visibility in 3rd-century BCE India.',
  },
  {
    id: 'dist-parry-lord-homeric-suttas',
    trapName: 'Treating Early Buddhist Suttas as Improvised Oral Epics on the Parry–Lord Model',
    subfield: 'oral-transmission-stratigraphy',
    severity: 'Subtle',
    confusedPair: 'Conservative communal chanting (saṅgīti) vs. Solo bardic improvisation',
    whySmartLearnersFallForIt:
      'Both Homeric poetry and Pāli suttas are "oral literature" rich in repeated stock formulas.',
    exactDistinction:
      'Homeric bards improvised unique variations alone in performance; Buddhist bhāṇakas chanted standardized prose/verse collectively in unison (saṅgīti) with strict pericopes and mātikās designed to prevent improvisation.',
    primarySourceDisproof: 'Allon (1997), Cousins (1983), Wynne (2004); DN 33.',
    quickDiagnosticTest: 'Ask: Did bhāṇakas compete to invent fresher metaphors each night like Homeric rhapsodes? No—they policed exact unison recitation.',
    argueToExposeIt: 'Explain that identical word "formulaic" masks opposite institutional goals: creative variation (Homeric) vs. verbatim preservation (Buddhist saṅgīti).',
  },
  {
    id: 'dist-pali-oldest-manuscripts',
    trapName: 'Assuming Surviving Pāli Manuscripts Are Physically Older Than Gāndhārī Scrolls',
    subfield: 'oral-transmission-stratigraphy',
    severity: 'Lethal',
    confusedPair: 'Age of textual content/writing-down (1st c. BCE Aluvihāra) vs. Physical age of surviving manuscript artifacts',
    whySmartLearnersFallForIt:
      'Because Aluvihāra took place in the 1st century BCE, learners assume we possess 1st-century BCE Pāli palm-leaf manuscripts.',
    exactDistinction:
      'Tropical humidity in Sri Lanka and Southeast Asia destroyed ancient palm leaves, so nearly all surviving Pāli manuscripts date from the 15th–19th centuries CE (with rare earlier fragments like a 9th-c. Nepalese Vinaya leaf or Pyu gold plates), whereas dry Afghan clay pots preserved physical Gāndhārī birch-bark scrolls from the 1st c. BCE–3rd c. CE!',
    primarySourceDisproof: 'Salomon (1999) Ancient Buddhist Scrolls from Gandhāra vs. Pāli manuscript paleography.',
    quickDiagnosticTest: 'Distinguish "when a text was first written" (1st c. BCE in both Laṅkā and Gandhāra) from "the oldest surviving physical scroll on a museum table" (Gāndhārī).',
    argueToExposeIt: 'Teach the crucial difference between textual antiquity and physical artifact survival.',
  },
  {
    id: 'dist-agamas-from-pali',
    trapName: 'Believing the Chinese Āgamas Were Translated from the Pāli Nikāyas',
    subfield: 'oral-transmission-stratigraphy',
    severity: 'Classic',
    confusedPair: 'Mainland Indian Prakrit/Hybrid Sanskrit originals vs. Pāli Tipiṭaka',
    whySmartLearnersFallForIt:
      'Because Pāli is the best-preserved complete Indic Nikāya collection, beginners assume Chinese translators worked from Pāli.',
    exactDistinction:
      'The four Chinese Āgamas (T. 1, 26, 99, 125) were translated in the 4th–5th centuries CE from lost Indic Prakrit/Hybrid Sanskrit recensions belonging to Dharmaguptaka, Sarvāstivāda, and other mainland schools—making them independent siblings, not children, of the Pāli Nikāyas.',
    primarySourceDisproof: 'Comparative Nikāya–Āgama philology (Akanuma, Anālayo); colophons of Buddhayaśas, Saṅghadeva, Guṇabhadra.',
    quickDiagnosticTest: 'Ask: Why does the Chinese Madhyamāgama contain Sarvāstivāda doctrinal touches absent in Pāli Majjhima? Because its source text was Sarvāstivādin, not Pāli.',
    argueToExposeIt: 'Using "sibling canons" instead of "parent-and-translation" unlocks comparative Buddhist philology.',
  },
  {
    id: 'dist-mahapadesas-include-abhidhamma',
    trapName: 'Inserting "Abhidhamma" into the Canonical Text of DN 16’s Four Mahāpadesas',
    subfield: 'canonical-hermeneutics',
    severity: 'Subtle',
    confusedPair: 'Canonical DN 16 / AN 4.180 wording (Sutta + Vinaya) vs. Later commentarial gloss adding Abhidhamma',
    whySmartLearnersFallForIt:
      'Buddhaghosa’s commentary on DN 16 explicitly stretches "Sutta" to include Abhidhamma and the whole Tipiṭaka.',
    exactDistinction:
      'The canonical text of both DN 16 and AN 4.180 specifies strictly two standards: "lay them alongside the Sutta and compare them with the Vinaya" (*sutte otāretabbāni, vinaye sandassetabbāni*)—providing internal stratigraphic proof that Abhidhamma was not yet a distinct canonical standard.',
    primarySourceDisproof: 'DN 16.4.8 vs. Sumaṅgalavilāsinī II.565.',
    quickDiagnosticTest: 'Check the exact Pāli sentence in DN 16: only *sutte* and *vinaye* appear.',
    argueToExposeIt: 'Notice how commentarial harmonization quietly upgrades a twofold canon into a threefold one.',
  },
  {
    id: 'dist-catuhpratisarana-rejects-reason',
    trapName: 'Reading the Fourth Reliance (Jñāna > Vijñāna) as Anti-Rational Mysticism',
    subfield: 'canonical-hermeneutics',
    severity: 'Subtle',
    confusedPair: 'Transcending dualistic conceptual grasping (vijñāna → jñāna) vs. Abandoning logical consistency',
    whySmartLearnersFallForIt:
      'In English, contrasting "wisdom" with "intellect/consciousness" sounds like rejecting rational argumentation.',
    exactDistinction:
      'The Four Reliances work cumulatively: you first use rigorous textual/logical discernment (artha > vyañjana; nītārtha > neyārtha) to rule out error, and only then recognize that direct awakened realization (jñāna) surpasses mere conceptual/discursive cognition (vijñāna).',
    primarySourceDisproof: 'Bodhisattvabhūmi & Mahāyānasūtrālaṅkāra exegesis of Catuḥpratisaraṇa.',
    quickDiagnosticTest: 'Ask: Does the Third Reliance require sharp analytical discernment between definitive and provisional texts? Yes—so the Fourth cannot mean "stop thinking critically."',
    argueToExposeIt: 'Show how the Four Reliances move upward through reason, never below it.',
  },
  {
    id: 'dist-sandhabhasha-tantric-only',
    trapName: 'Thinking Intentional/Cryptic Language (Sandhāya-bhāṣita) Exists Only in Late Vajrayāna Tantra',
    subfield: 'canonical-hermeneutics',
    severity: 'Subtle',
    confusedPair: 'Early canonical sandhāya-bhāṣita (Dhp 294) vs. Medieval Tantric sandhyābhāṣā',
    whySmartLearnersFallForIt:
      'The term sandhābhāṣā / "twilight language" is famous primarily in Hevajra/Guhyasamāja Tantric scholarship.',
    exactDistinction:
      'Already in Dhammapada 294–295 ("having slain mother and father..."), early commentaries explicitly identify *sandhāya bhāsitaṃ* ("spoken with an intended hidden referent"), showing that paradoxical allegorical decoding began in early Sutta-canon pedagogy.',
    primarySourceDisproof: 'Dhammapada 294–295 & Dhammapada-aṭṭhakathā; SN 12.15.',
    quickDiagnosticTest: 'Ask: How else could Dhp 294 praise a monk for "slaying mother and father" without violating the most severe ānantariya sin? Only via early intentional/allegorical speech.',
    argueToExposeIt: 'Trace the lineage cleanly: early *sandhāya-bhāṣita* → Mahāyāna *abhisandhi* → Vajrayāna *sandhyābhāṣā*.',
  },
  {
    id: 'dist-sakaya-niruttiya-only-pali',
    trapName: 'Taking Buddhaghosa’s Gloss on Sakāya Niruttiyā as Uncontested Historical Fact',
    subfield: 'oral-transmission-stratigraphy',
    severity: 'Lethal',
    confusedPair: 'Each monk’s own dialect (modern philology) vs. The Buddha’s own Māgadhī/Pāli (Samantapāsādikā)',
    whySmartLearnersFallForIt:
      'Buddhaghosa is the towering authority of Theravāda exegesis, and "sakāya" ("one’s own") is grammatically ambiguous in isolation.',
    exactDistinction:
      'In Cv V.33, the two Brahmin monks specifically complain that monks of diverse clans and regional speeches are corrupting the Buddha’s word and ask to put it into Vedic Sanskrit (*chandaso*). Refusing chandaso and authorizing *sakāya niruttiyā* makes clear contextual sense as "each in his own dialect" (supported by MN 139), whereas Buddhaghosa’s reading ("in the Buddha’s Māgadhī") reflects later Pāli linguistic orthodoxy.',
    primarySourceDisproof: 'Vinaya Cullavagga V.33 & MN 139 vs. Samantapāsādikā on Cv V.33; Norman (1997).',
    quickDiagnosticTest: 'If the Buddha meant "keep it strictly in Māgadhī," why didn’t he simply say *Māgadhabhāsāya* instead of the reflexive *sakāya niruttiyā*?',
    argueToExposeIt: 'Use MN 139 alongside Cv V.33 to demonstrate the early Buddha’s anti-dialect-chauvinism.',
  },
];
