import type { CoreConcept, LexiconEntry, SubfieldOverview } from '../../../types/philosophy.ts';

export const addedPrimarySources: string[] = [
  'Vinaya Piṭaka, Parivāra (Vinaya Summaries, Mātikās, and Teacher Lineage)',
  'Dīgha Nikāya 33 (Saṅgīti Sutta) & 34 (Dasuttara Sutta — Proto-Abhidharma Mātikās)',
  'Majjhima Nikāya 108 (Gopakamoggallāna Sutta — Post-Parinibbāna Saṅgha Governance)',
  'Majjhima Nikāya 22 (Alagaddūpama Sutta — Navaṅga & Raft Hermeneutics)',
  'Kathāvatthu (Points of Controversy — I.1 Puggalakathā & Sectarian Refutations)',
  'Aśoka: Major Rock Edicts I, III, XII, XIII & Minor Rock Edicts (Maski, Gujarra)',
  'Sāñcī (Stūpa 2) & Sonari Brāhmī Reliquary Inscriptions (Hemavatācariya)',
  'Gāndhārī Kharoṣṭhī Birch-Bark Manuscripts (British Library & Senior Collections)',
  'Chinese Āgamas: Dīrghāgama (T. 1), Madhyamāgama (T. 26), Saṃyuktāgama (T. 99), Ekottarikāgama (T. 125)',
  'Mahāsāṃghika Vinaya (T. 1425) & Dharmaguptaka Vinaya (T. 1428 — Comparative Council Accounts)',
];

export const subfields: SubfieldOverview[] = [
  {
    id: 'vinaya-jurisprudence',
    name: 'Vinaya Jurisprudence & Saṅgha Polity',
    summary:
      'The constitutional law of early Buddhist monasticism: Pātimokkha fortnightly audits, territorial sīmā boundaries, kammavācā quorum syntax, seven Adhikaraṇasamatha settlement procedures, and the precise legal line between formal schism (saṅghabheda) and peaceful separate communion (nānāsaṃvāsa).',
    coreTension:
      'Preserving strict procedural uniformity without a supreme human pontiff while accommodating geographic expansion across distinct sīmās.',
    whyOftenOverlooked:
      'Philosophy surveys often treat Vinaya as dry monastic etiquette rather than a sophisticated non-monarchical legal system with mens rea defenses, quorum theory, and analogical precedent.',
  },
  {
    id: 'first-council-rajagaha',
    name: 'First Council at Rājagaha (Paṭhamasaṅgīti)',
    summary:
      'The post-parinibbāna assembly of 500 arahants at Sattapaṇṇi Cave led by Mahākassapa, Upāli, and Ānanda, remembered both for stabilizing Vinaya and Sutta recensions and for revealing internal tensions over minor rules, Ānanda’s five faults, Channa’s Brahmadaṇḍa, and Purāṇa’s principled dissent.',
    coreTension:
      'Consolidating a unified baseline of Dhamma-Vinaya immediately after the Founder’s death without suppressing authentic plural oral memories like Purāṇa’s.',
    whyOftenOverlooked:
      'Popular summaries depict Rājagaha as seamlessly sealing a finished Tipiṭaka, overlooking Cullavagga XI’s own admissions of dissent, omission of Abhidhamma, and unresolved minor-rule ambiguity.',
  },
  {
    id: 'second-council-vesali',
    name: 'Second Council at Vesālī (Dutiyasaṅgīti)',
    summary:
      'The century-post-parinibbāna Vinaya trial triggered by Yasa Kākaṇḍakaputta against the Vajjiputtaka monks’ ten indulgences (dasavatthūni)—especially handling gold and silver—resolved by Revata, Sabbakāmī, and an eight-elder ubbāhikā committee.',
    coreTension:
      'Enforcing ascetic non-monetary discipline across economically booming urban Gangetic monasteries while keeping procedural neutrality via balanced regional representation.',
    whyOftenOverlooked:
      'Older textbooks routinely conflate the Vesālī Vinaya council with the later doctrinal Sthavira–Mahāsāṃghika schism, ignoring that the Mahāsāṃghika Vinaya itself condemns the ten points.',
  },
  {
    id: 'third-council-pataliputta',
    name: 'Third Council at Pāṭaliputta (Tatiyasaṅgīti)',
    summary:
      'The Theravāda chronicle account of Aśoka’s purification of the Asokārāma Saṅgha under Moggaliputta Tissa after a seven-year uposatha suspension, employing Vibhajjavāda as the litmus test against eternalists/annihilationists and producing the Kathāvatthu.',
    coreTension:
      'Reconciling vivid Sri Lankan chronicle testimony (partially echoed by Aśoka’s anti-schism epigraphy) with total silence across all Northern Sanskrit, Tibetan, and Chinese traditions.',
    whyOftenOverlooked:
      'Introductory timelines present "First, Second, Third Council" as uniformly pan-Buddhist, erasing the crucial historiographical boundary between shared Vinaya memory and regional Vibhajjavāda self-legitimation.',
  },
  {
    id: 'asokan-epigraphy-missions',
    name: 'Emperor Aśoka’s Epigraphy & Missions',
    summary:
      'Third-century BCE Prakrit stone inscriptions—above all the Bhabra Edict naming seven canonical texts and the Kauśāmbī/Sāñcī/Sārnāth Schism Edicts—examined alongside Aśoka’s civic Dharma, Hellenistic diplomacy, and Moggaliputta’s nine missions corroborated by Sāñcī relic caskets.',
    coreTension:
      'Separating Aśoka’s universal, non-sectarian imperial Dharma (Rock and Pillar Edicts) from his explicitly Buddhist patronage (Bhabra, Lumbinī, Schism Edicts) and later chronicle embellishments.',
    whyOftenOverlooked:
      'Readers frequently project either monastic Four Noble Truths onto all Rock Edicts or treat chronicle mission stories as uncorroborated legend despite the Sāñcī/Sonari reliquary inscriptions.',
  },
  {
    id: 'oral-transmission-stratigraphy',
    name: 'Oral Transmission & Early Textual Stratigraphy',
    summary:
      'How specialized bhāṇaka guilds, unison saṅgīti chanting, navaṅga genres, and proto-Abhidharma mātikās preserved early teachings for four centuries before the 1st-century BCE Aluvihāra writing-down—triangulated today through Pāli Nikāyas, Chinese Āgamas, and Gāndhārī birch-bark scrolls.',
    coreTension:
      'Understanding how oral transmission achieved remarkable structural fidelity across split traditions while still generating guild variations and gradual textual stratification.',
    whyOftenOverlooked:
      'Modern readers assume either literal tape-recorder memorization from day one or free Homeric bardic invention, missing the distinctive mechanics of collective monastic chanting and mātikā indexing.',
  },
  {
    id: 'canonical-hermeneutics',
    name: 'Canonical Hermeneutics & Authority',
    summary:
      'The internal epistemological and interpretive canons of Buddhism: the Four Great References (Mahāpadesas), Four Reliances (Catuppaṭisaraṇa / Catuḥpratisaraṇa), the AN 2.25 nītattha/neyyattha distinction, Nettippakaraṇa exegesis, and early sandhāya-bhāṣita metaphors.',
    coreTension:
      'Evaluating newly claimed or paradoxical teachings without either authoritarian dogmatism or relativistic textual anarchy—and watching rival schools wield the exact same nītārtha rule to reverse one another’s metaphysics.',
    whyOftenOverlooked:
      'Nītārtha/neyārtha and the Four Reliances are often mistaken for late Mahāyāna inventions, obscuring their deep roots in AN 2.25, DN 16, and the Pāli exegetical treatises.',
  },
];

export const addedLexicon: LexiconEntry[] = [
  {
    term: 'Pātimokkha',
    transliteration: 'पातिमोक्ख (Pāli) / प्रातिमोक्ष (Skt.)',
    tradition: 'Vinaya Jurisprudence',
    meaning:
      'The core monastic code (227 rules for bhikkhus in Theravāda; 311 for bhikkhunīs) recited fortnightly at uposatha as a communal purification ritual.',
    source: 'Vinaya Suttavibhaṅga; Mahāvagga II',
    contrastTerm: 'Khandhaka (procedural/institutional regulations)',
    teachingCue: 'Pātimokkha is the individual penal code; Khandhaka is the constitutional-procedural code.',
  },
  {
    term: 'Uposatha',
    transliteration: 'उपोसथ (Pāli) / उपवसथ (Skt.)',
    tradition: 'Monastic Liturgy & Law',
    meaning:
      'Observance day on new and full moons (plus quarter-moons for laity) when all fully ordained monastics within a sīmā assemble to recite the Pātimokkha.',
    source: 'Vinaya Mahāvagga II',
    contrastTerm: 'Pavāraṇā (end-of-rains invitation for mutual admonition)',
    teachingCue: 'Suspending uposatha is the canonical signal that purity of communion has broken down.',
  },
  {
    term: 'Sīmā',
    transliteration: 'सीमा (Pāli / Skt.)',
    tradition: 'Vinaya Jurisprudence',
    meaning:
      'A formally demarcated monastic boundary (marked by stone, water, or natural landmarks) defining a single legal jurisdiction for valid saṅghakamma.',
    source: 'Vinaya Mahāvagga II.6–12',
    contrastTerm: 'Avippavāsa (living outside a boundary / unfixed limits)',
    teachingCue: 'Without a properly bounded sīmā, ordinations and Pātimokkha assemblies lose legal validity.',
  },
  {
    term: 'Nānāsaṃvāsa',
    transliteration: 'नानासंवास (Pāli)',
    tradition: 'Vinaya & Sectarian Law',
    meaning:
      '"Of different communion"; distinct monastic lineages or boundary communities conducting separate uposathas peacefully across separate sīmās without invalidating each other’s moral standing.',
    source: 'Vinaya Mahāvagga X; Cullavagga VII.5',
    contrastTerm: 'Samānasaṃvāsa (shared communion) / Saṅghabheda (schism)',
    teachingCue: 'Nānāsaṃvāsa explains why eighteen schools could coexist peacefully without committing the sin of schism.',
  },
  {
    term: 'Adhikaraṇasamatha',
    transliteration: 'अधिकरणसमथ (Pāli)',
    tradition: 'Vinaya Jurisprudence',
    meaning:
      'The seven legal procedures at the end of the Pātimokkha for settling four types of monastic issues (vivāda, anuvāda, āpatti, kicca).',
    source: 'Vinaya Cullavagga IV; Pātimokkha final section',
    contrastTerm: 'Pārājika (irreversible expulsion)',
    teachingCue: 'Here samatha means "legal settlement," not calm-abiding meditation!',
  },
  {
    term: 'Ubbāhikā',
    transliteration: 'उब्बाहिका (Pāli)',
    tradition: 'Vinaya Procedural Law',
    meaning:
      'Referral of a deadlocked or noisy assembly dispute to a smaller, balanced committee of respected Vinaya elders—used decisively at Vesālī.',
    source: 'Vinaya Cullavagga IV.14.19 & XII.2.7',
    contrastTerm: 'Yebhuyyasikā (majority ballot via wooden tickets)',
    teachingCue: 'Ubbāhikā avoids mob majoritarianism when technical Vinaya knowledge is at stake.',
  },
  {
    term: 'Khuddānukhuddaka',
    transliteration: 'खुद्दानुखुद्दक (Pāli)',
    tradition: 'First Council / Vinaya',
    meaning:
      '"Lesser and minor" training rules which the dying Buddha permitted the Saṅgha to abolish if it wished, but left undefined.',
    source: 'DN 16.6.3; Vinaya Cullavagga XI.1.9',
    contrastTerm: 'Pārājika / Garukāpatti (major grave offenses)',
    teachingCue: 'Ambiguity in "lesser and minor" triggered Mahākassapa’s conservative freeze at Rājagaha.',
  },
  {
    term: 'Brahmadaṇḍa',
    transliteration: 'ब्रह्मदण्ड (Pāli / Skt.)',
    tradition: 'Vinaya Discipline',
    meaning:
      'Literally "supreme penalty"; complete social boycott in which fellow monks neither speak to, instruct, nor admonish a recalcitrant monk until his pride breaks—applied to Channa.',
    source: 'DN 16.6.4; Vinaya Cullavagga XI.1.12–15',
    contrastTerm: 'Ukkhepanīyakamma (formal suspension from communion)',
    teachingCue: 'A non-violent psychological shock therapy: silence shatters Channa’s arrogance into awakening.',
  },
  {
    term: 'Dasavatthūni',
    transliteration: 'दसवत्थूनि (Pāli)',
    tradition: 'Second Council at Vesālī',
    meaning:
      'The ten specific Vinaya relaxations practiced by the Vajjiputtaka monks of Vesālī (culminating in accepting gold and silver) and condemned at the Second Council.',
    source: 'Vinaya Cullavagga XII.2.8',
    contrastTerm: 'Pañcavatthūni (Mahādeva’s five doctrinal points about arahants)',
    teachingCue: 'Ten points = Vesālī Vinaya trial; Five points = later doctrinal controversy over arahants.',
  },
  {
    term: 'Jātarūparajata',
    transliteration: 'जातरूपरजत (Pāli / Skt.)',
    tradition: 'Vinaya Economic Ethics',
    meaning:
      '"Gold and silver" (money/bullion); the tenth and decisive indulgence condemned at Vesālī, prohibited under Nissaggiya Pācittiya 18.',
    source: 'Vinaya Suttavibhaṅga NP 18; Cullavagga XII.1–2',
    contrastTerm: 'Kappiyakāraka (authorized lay steward handling funds)',
    teachingCue: 'Accepting cash directly into monastic hands breaks the mendicant boundary separating Saṅgha from merchant wealth.',
  },
  {
    term: 'Vibhajjavāda',
    transliteration: 'विभज्जवाद (Pāli) / विभज्यवाद (Skt.)',
    tradition: 'Third Council / Theravāda Identity',
    meaning:
      '"Doctrine of analysis/distinction"; originally the Buddha’s refusal to give blanket yes/no answers to complex ethical/karmic questions, later adopted as the self-designation of Moggaliputta Tissa’s orthodox lineage.',
    source: 'MN 99; AN 10.94; Samantapāsādikā I.61',
    contrastTerm: 'Ekaṃsavāda (categorical one-sided assertion) / Sarvāstivāda',
    teachingCue: 'Watch the historical shift: from analytical method in MN 99 to sectarian lineage banner at Pāṭaliputta.',
  },
  {
    term: 'Titthiyā',
    transliteration: 'तित्थिया (Pāli) / तीर्थिकाः (Skt.)',
    tradition: 'Third Council Narrative',
    meaning:
      '"Ford-makers" or rival non-Buddhist ascetics/sectarians; in the Third Council account, opportunistic infiltrators who donned yellow robes for Mauryan patronage without proper ordination.',
    source: 'Mahāvaṃsa 5; Samantapāsādikā I.53',
    contrastTerm: 'Upasampanna (validly ordained bhikkhu)',
    teachingCue: 'Royal wealth made robes financially attractive, sparking the crisis behind the Pāṭaliputta purge.',
  },
  {
    term: 'Devānampiya Piyadassi',
    transliteration: 'देवानंपिय पियदस्सि (Prakrit)',
    tradition: 'Aśokan Epigraphy',
    meaning:
      '"Beloved of the Gods, of Gracious Gaze"; Emperor Aśoka’s standard regnal title across most Rock and Pillar Edicts, linked directly to the name "Asoka" in Maski and sister edicts.',
    source: 'Aśokan Rock/Pillar Edicts; Maski Minor Rock Edict',
    contrastTerm: 'Caṇḍāśoka / Dharmāśoka (later literary epithets)',
    teachingCue: 'Devānampiya is not polytheistic worship—it is standard Mauryan imperial protocol.',
  },
  {
    term: 'Dhammavijaya',
    transliteration: 'धम्मविजय (Prakrit / Pāli)',
    tradition: 'Aśokan Political Philosophy',
    meaning:
      '"Conquest by Dharma"; Aśoka’s post-Kalinga doctrine replacing military expansion with moral persuasion, welfare missions, and diplomatic envoys.',
    source: 'Aśoka, Major Rock Edict XIII',
    contrastTerm: 'Digvijaya (military conquest)',
    teachingCue: 'RE XIII turns the trauma of Kalinga into an imperial ideology of soft-power ethics.',
  },
  {
    term: 'Dhammapaliyāya',
    transliteration: 'धम्मपलियाय (Prakrit) / धम्मपरियाय (Pāli)',
    tradition: 'Aśokan Canon History',
    meaning:
      '"Dharma-exposition" or discourse unit; the term Aśoka uses in the Bhabra Edict to refer to the seven canonical texts recommended to the Saṅgha.',
    source: 'Aśoka, Bhabra Edict; MN 115 (Bahudhātuka)',
    contrastTerm: 'Tipiṭaka (threefold closed basket collection)',
    teachingCue: 'Aśoka cites named dhammapaliyāyas rather than a three-basket canon title.',
  },
  {
    term: 'Navaṅga',
    transliteration: 'नवङ्ग (Pāli) / नवाङ्ग (Skt.)',
    tradition: 'Early Textual Taxonomy',
    meaning:
      'Ninefold division of the Buddha’s teaching by literary form (sutta, geyya, veyyākaraṇa, gāthā, udāna, itivuttaka, jātaka, abbhutadhamma, vedalla), predating the five-Nikāya structure.',
    source: 'MN 22; AN 4.6',
    contrastTerm: 'Pañcanikāya / Tipiṭaka (later structural divisions)',
    teachingCue: 'Early monks first categorized teachings by literary genre before sorting them by length into Nikāyas.',
  },
  {
    term: 'Sakāya Niruttiyā',
    transliteration: 'सकाय निरुत्तिया (Pāli)',
    tradition: 'Early Canonical Linguistics',
    meaning:
      '"In one’s own dialect/speech"; the Buddha’s permission in Cullavagga V.33 rejecting Vedic chandas in favor of accessible spoken idiom—interpreted by Buddhaghosa as Māgadhī/Pāli.',
    source: 'Vinaya Cullavagga V.33; Samantapāsādikā',
    contrastTerm: 'Chandaso (Vedic Sanskrit metrical Sanskritization)',
    teachingCue: 'One short Vinaya phrase captures Buddhism’s shift from vernacular pluralism to classical sacred language.',
  },
  {
    term: 'Potthaka',
    transliteration: 'पोत्थक (Pāli) / पुस्तक (Skt.)',
    tradition: 'Manuscript History',
    meaning:
      'Written book or palm-leaf/birch-bark manuscript; famously used in Mahāvaṃsa 33.100 ("potthakesu likhāpayuṃ") for the 1st-c. BCE Aluvihāra writing-down.',
    source: 'Mahāvaṃsa 33.100–101; Vinaya Cv references to writing',
    contrastTerm: 'Mukhapāṭha (oral recitation by mouth)',
    teachingCue: 'Aluvihāra marks the transition from mukhapāṭha dependence to potthaka preservation.',
  },
  {
    term: 'Catuppaṭisaraṇa / Catuḥpratisaraṇa',
    transliteration: 'चतुपटिसरण (Pāli) / चतुःप्रतिसरण (Skt.)',
    tradition: 'Canonical Hermeneutics',
    meaning:
      'The Four Reliances: rely on dharma not person, meaning not letter, definitive meaning not provisional, direct wisdom not ordinary consciousness.',
    source: 'Mahāvyutpatti 1545–1549; Bodhisattvabhūmi; Nettippakaraṇa affinities',
    contrastTerm: 'Puggalappasāda (personality-based devotion)',
    teachingCue: 'The Four Reliances turn hermeneutics into an anti-guru-cult safeguard.',
  },
  {
    term: 'Sandhāya-bhāṣita / Sandhābhāṣā',
    transliteration: 'सन्धाय भासित (Pāli) / सन्ध्याभाषा (Skt.)',
    tradition: 'Canonical Hermeneutics',
    meaning:
      '"Intentional, allusive, or cryptic speech" whose surface shock or paradox requires decoding to reveal its psychological/soteriological meaning (e.g., Dhp 294).',
    source: 'Dhammapada 294; MN/SN idioms; later Abhisandhi & Tantra',
    contrastTerm: 'Yathāruta (reading purely at face/surface word value)',
    teachingCue: 'Early canonical paradoxes like "kill mother and father" plant the seed for Mahāyāna abhisandhi and Tantric twilight language.',
  },
];

export const addedConcepts: CoreConcept[] = [
  // vinaya-jurisprudence (5)
  {
    id: 'catuparisuddhasila-fourfold-purity',
    name: 'Catupārisuddhasīla (Fourfold Purity of Monastic Morality)',
    tier: 'Basic',
    subfield: 'vinaya-jurisprudence',
    definition:
      'The four pillars integrating external monastic law with inner mindfulness: Pātimokkha restraint, sense-faculty restraint, purity of livelihood, and reflection on the four requisites.',
    intuitiveAnalogy:
      'Pātimokkha is the outer legal fence, while sense-restraint and requisite-mindfulness are the internal immune system keeping the monk from needing the fence broken.',
    mechanism:
      'While Vinaya procedures adjudicate observable bodily and vocal acts (kāya-vacī-kamma), catupārisuddhasīla embeds legal compliance within mental restraint so that rule-keeping supports liberation rather than mere legalism.',
    nuanceAndEdgeCases:
      'Vinaya courts can punish only observable Pātimokkha breaches; sense-restraint and requisite-reflection remain self-policed ethical dimensions linking Vinaya to Sutta praxis.',
    argueAndTeachPlaybook:
      'Use this fourfold schema to refute the caricature that early Vinaya was purely external legalism devoid of inner ethics.',
    linkedConceptIds: ['patimokkha-uposatha'],
    linkedSuiteIds: ['early-buddhist-praxis'],
    primarySource: 'Visuddhimagga I; Majjhima Nikāya 107; Vinaya Suttavibhaṅga',
    recallAnchor: 'Pātimokkha + Indriya + Ājīva + Paccaya = full monastic moral purity.',
  },
  {
    id: 'adhikaranasamatha-seven-procedures',
    name: 'Seven Adhikaraṇasamatha (Legal Settlement Procedures)',
    tier: 'Intermediate',
    subfield: 'vinaya-jurisprudence',
    definition:
      'The seven formal conflict-resolution mechanisms closing the Pātimokkha—confrontation (sammukhāvinaya), verdict of mindfulness (sativinaya), verdict of non-insanity (amūḷhavinaya), acknowledgment (paṭiññātakaraṇa), majority vote (yebhuyyasikā), condemnation of persistent prevarication (tassapāpiyyasikā), and covering with grass (tiṇavatthāraka).',
    intuitiveAnalogy:
      'A complete appellate and mediation toolkit built directly into the back of the criminal code so disputes never escalate into institutional civil war.',
    mechanism:
      'Disputes are sorted into four types (doctrinal contention, accusation, transgression, formal duty), each matched with mandatory sammukhāvinaya ("in the presence of" Saṅgha, Vinaya, Dhamma, and parties) plus specialized tools like committee referral (ubbāhikā) or blanket amnesty.',
    nuanceAndEdgeCases:
      'Majority voting (yebhuyyasikā) is explicitly forbidden when one side advocates an un-Dhammic/un-Vinaya position—preventing majoritarian tyranny over core constitutional law.',
    argueAndTeachPlaybook:
      'Demonstrate how Vinaya combines procedural fairness (accused present, mens rea exemptions) with substantive constitutional limits on majority vote.',
    linkedConceptIds: ['sima-and-kammavaca', 'vesali-ubbahika-committee'],
    linkedSuiteIds: ['early-buddhist-praxis'],
    primarySource: 'Vinaya Piṭaka, Cullavagga IV (Samathakkhandhaka); MN 104 (Sāmagāma Sutta)',
    recallAnchor: 'Seven legal pacifiers at the end of Pātimokkha prevent disputes from mutating into schism.',
  },
  {
    id: 'natti-and-quorum-defects',
    name: 'Ñatti Syntax & Four Types of Assembly Defects',
    tier: 'Advanced',
    subfield: 'vinaya-jurisprudence',
    definition:
      'The rigid grammatical and quorum conditions (ñatti motion + proclamation; minimum quorum of 4, 5, 10, or 20 monks depending on the act) required for a valid saṅghakamma, contrasted with defective assemblies (vagga).',
    intuitiveAnalogy:
      'Just as a notarized deed fails if missing a witness signature or wrong county jurisdiction, a Vinaya ordination or sanction fails if one clause of the motion is dropped or one resident monk is unexcused.',
    mechanism:
      'Mahāvagga IX distinguishes four grades of legal assembly by quorum size and tracks whether an act fails by defective matter (vatthu), defective motion/proclamation (ñatti/anussāvanā), defective boundary (sīmā), or absent member (vagga).',
    nuanceAndEdgeCases:
      'Because an invalid ordination leaves the candidate legally unordained, strict Vinaya schools treat kammavācā grammar and sīmā boundary mapping with extreme scholastic precision—inspiring centuries of sīmā treatises.',
    argueAndTeachPlaybook:
      'Explain why "silent consent" in kammavācā is neither passive apathy nor coercion: anyone may speak up during the three proclamations (anussāvanā) to halt the act.',
    linkedConceptIds: ['sima-and-kammavaca', 'patimokkha-uposatha'],
    linkedSuiteIds: ['early-sectarianism'],
    primarySource: 'Vinaya Piṭaka, Mahāvagga IX (Campeyyakkhandhaka)',
    recallAnchor: 'Four quorum tiers + flawless ñatti + unbroken sīmā = valid saṅghakamma.',
  },
  {
    id: 'pavarana-and-vassa-polity',
    name: 'Vassa Rain-Retreat & Pavāraṇā Mutual Admonition',
    tier: 'Basic',
    subfield: 'vinaya-jurisprudence',
    definition:
      'The three-month monsoon residency (vassa) binding wandering almsmen into settled local communities, culminating in Pavāraṇā ("invitation"), where every monk invites peers to point out any fault seen, heard, or suspected.',
    intuitiveAnalogy:
      'If Uposatha is a fortnightly compliance check, Pavāraṇā is an annual 360-degree peer review conducted before monks scatter for dry-season travel.',
    mechanism:
      'Vassa transforms itinerant renunciants into seasonal co-residents (Mahāvagga III), while Pavāraṇā (Mahāvagga IV) breaks hierarchical insulation by obligating even senior elders to invite honest moral feedback from juniors.',
    nuanceAndEdgeCases:
      'Historically, settled vassa residences (āvāsas and ārāmas) catalyzed both collective oral recitation (bhāṇaka guilds) and localized Vinaya variations (as seen in Vesālī’s āvāsakappa).',
    argueAndTeachPlaybook:
      'Show how the monsoon rhythm literally shaped Buddhist institutionalism: settled rains-retreats turned wandering ascetics into textual and legal communities.',
    linkedConceptIds: ['patimokkha-uposatha', 'bhanaka-oral-guilds'],
    linkedSuiteIds: ['early-buddhist-praxis'],
    primarySource: 'Vinaya Piṭaka, Mahāvagga III–IV (Vassūpanāyikakkhandhaka & Pavāraṇākkhandhaka)',
    recallAnchor: 'Monsoon settlement (vassa) → mutual feedback (pavāraṇā) → oral canon preservation.',
  },
  {
    id: 'vinaya-four-mahapadesas',
    name: 'The Vinaya Four Mahāpadesas (Analogical Casuistry)',
    tier: 'Advanced',
    subfield: 'vinaya-jurisprudence',
    definition:
      'The hermeneutical rule in Mahāvagga VI.40 allowing elders to judge novel, unmentioned substances, tools, or situations by testing whether they align with prohibited (akappiya) or permitted (kappiya) precedents.',
    intuitiveAnalogy:
      'Common-law analogical reasoning: if a new item isn’t in the statute book, ask whether it shares the causal nature of forbidden items or allowable ones.',
    mechanism:
      'Four conditional rules: (1) unmentioned + resembles unallowable + opposes allowable → forbidden; (2) unmentioned + resembles allowable + opposes unallowable → permitted; and parallel clauses for items resembling one while opposing the other.',
    nuanceAndEdgeCases:
      'Crucial structural contrast: Mahākassapa froze existing rules at Rājagaha, yet Mahāvagga VI.40 prevented total fossilization by equipping future generations to classify new realities (coffee, electricity, modern medicine) via kappiya analogy.',
    argueAndTeachPlaybook:
      'Contrast DN 16’s Sutta-authenticating Mahāpadesas (doctrinal test) with Mahāvagga VI.40’s Vinaya Mahāpadesas (casuistic legal test).',
    linkedConceptIds: ['khuddanukhuddaka-dilemma', 'mahapadesa-four-references'],
    linkedSuiteIds: ['theravada-abhidhamma'],
    primarySource: 'Vinaya Piṭaka, Mahāvagga VI.40 (Bhesajjakkhandhaka)',
    recallAnchor: 'Unmentioned ≠ paralyzed: align with kappiya/akappiya precedents.',
  },

  // first-council-rajagaha (5)
  {
    id: 'subhadda-kusinara-catalyst',
    name: 'Subhadda’s Remark at Kusinārā',
    tier: 'Basic',
    subfield: 'first-council-rajagaha',
    definition:
      'The catalyst incident recorded in Cullavagga XI.1.1 where the late-ordained elder Subhadda told grieving monks after the parinibbāna that they were now free to do whatever they pleased without the Buddha’s constant corrections.',
    intuitiveAnalogy:
      'The moment a strict headmaster dies and an unruly student whispers "now we can toss the rulebook"—galvanizing faculty to lock down the charter.',
    mechanism:
      'Mahākassapa, arriving too late for the cremation, hears Subhadda’s words and realizes that if antinomian complacency spreads unchecked, "non-Dhamma will shine and Dhamma will be obscured," prompting him to propose the 500-arahant recitation.',
    nuanceAndEdgeCases:
      'Learners frequently confuse this cynical old Subhadda (who entered the order late in life at Ātumā) with Subhadda the wandering paribbājaka who was the Buddha’s very last personal convert at Kusinārā (DN 16.5.23–30).',
    argueAndTeachPlaybook:
      'Always disambiguate the "two Subhaddas" at Kusinārā—one the Buddha’s final awakened disciple, the other the council-triggering cynic.',
    linkedConceptIds: ['rajagaha-first-council'],
    linkedSuiteIds: ['buddhavacana-nikayas'],
    primarySource: 'Vinaya Piṭaka, Cullavagga XI.1.1; DN 16.6.20',
    recallAnchor: 'Two Subhaddas at Kusinārā: last convert vs. council-sparking cynic.',
  },
  {
    id: 'ananda-night-before-arahantship',
    name: 'Ānanda’s Eve-of-Council Awakening',
    tier: 'Intermediate',
    subfield: 'first-council-rajagaha',
    definition:
      'The narrative in Cullavagga XI.1.6 in which Ānanda, barred from joining the 499 arahants while still a stream-enterer (sekha), strives all night and attains arahantship in the moment between standing and lying down.',
    intuitiveAnalogy:
      'An indispensable archivist barred from the supreme court until he passes the highest bar exam himself—succeeding on the eve of the session when he stops forcing effort.',
    mechanism:
      'Knowing Ānanda’s memory of the Suttas is irreplaceable yet refusing to lower the council’s spiritual qualification, Mahākassapa leaves one seat vacant; Ānanda practices walking meditation all night and awakens as he releases attachment while descending to rest.',
    nuanceAndEdgeCases:
      'This episode highlights the early Buddhist synthesis of scholarly retention (bahussuta) and direct experiential liberation (arahatta): neither pure book-learning nor unlearned ecstasy sufficed for canonical guardianship.',
    argueAndTeachPlaybook:
      'Use Ānanda’s story to bridge meditation praxis (Suite 03) and textual canonization (Suite 04): awakened insight was viewed as prerequisite for unbiased oral preservation.',
    linkedConceptIds: ['rajagaha-first-council', 'ananda-five-dukkata-charges'],
    linkedSuiteIds: ['early-buddhist-praxis'],
    primarySource: 'Vinaya Piṭaka, Cullavagga XI.1.4–6; Theragāthā 1045–1047',
    recallAnchor: '499 arahants + 1 vacant seat → Ānanda awakens between postures.',
  },
  {
    id: 'ananda-five-dukkata-charges',
    name: 'Ānanda’s Five Dukkaṭa Charges at Rājagaha',
    tier: 'Intermediate',
    subfield: 'first-council-rajagaha',
    definition:
      'The five formal criticisms leveled against Ānanda after the Rājagaha recitation: failing to ask which rules were minor, stepping on the Buddha’s rainy robe, letting women weep on the corpse first, failing to request the Buddha live an āyukappa, and advocating women’s ordination.',
    intuitiveAnalogy:
      'A post-mission debrief where the most loyal chief of staff is cross-examined by hardline colleagues for judgment calls made under immense pastoral pressure.',
    mechanism:
      'Notably, Cullavagga XI records subtle institutional politics between austere forest-ascetic Mahākassapa and pastoral, urban/female-inclusive Ānanda; Ānanda defends his non-culpable intentions on every count yet confesses "out of faith in the elders" (saddhāya) to maintain unity.',
    nuanceAndEdgeCases:
      'Parallel northern Vinayas vary the list slightly (some split or add giving the Buddha unfiltered water), and modern feminist/social historians read the fifth charge (bhikkhunī ordination) alongside Mahākassapa’s tension with Ānanda’s nuns in SN 16.11.',
    argueAndTeachPlaybook:
      'Highlight Ānanda’s distinction between inner non-guilt and outer communal deference—a striking model of ego-free institutional diplomacy.',
    linkedConceptIds: ['khuddanukhuddaka-dilemma', 'ananda-night-before-arahantship'],
    linkedSuiteIds: ['early-buddhist-praxis'],
    primarySource: 'Vinaya Piṭaka, Cullavagga XI.1.10; SN 16.11',
    recallAnchor: 'Five faults, zero malice, confessed out of saddhā (respect for the elders).',
  },
  {
    id: 'brahmadanda-on-channa',
    name: 'The Brahmadaṇḍa Penalty on Channa',
    tier: 'Intermediate',
    subfield: 'first-council-rajagaha',
    definition:
      'The Buddha’s dying disciplinary prescription—announced by Ānanda at Rājagaha and executed at Kosambī—imposing total silent non-engagement (brahmadaṇḍa) on the arrogant monk Channa until his pride collapsed.',
    intuitiveAnalogy:
      'When verbal arguments only feed an egomaniac’s combativeness, the community withdraws all conversational validation—leaving the ego nothing to push against.',
    mechanism:
      'Channa had boasted of his pre-enlightenment connection as Prince Siddhattha’s charioteer and refused monastic admonition; under Brahmadaṇḍa, monks ceased advising or rebuking him. Deprived of interpersonal sparring, Channa broke down in remorse, practiced diligently, and attained arahantship—automatically terminating the penalty.',
    nuanceAndEdgeCases:
      'Notice the sharp ethical restraint: Brahmadaṇḍa never denies food, shelter, or violence-free safety, nor is it permanent excommunication; the moment genuine moral reform occurs, the penalty dissolves ipso facto (Cv XI.1.15).',
    argueAndTeachPlaybook:
      'Contrast Brahmadaṇḍa (remedial silent non-instruction for an arrogant insider) with Pārājika (permanent expulsion for grave moral defeat).',
    linkedConceptIds: ['rajagaha-first-council', 'adhikaranasamatha-seven-procedures'],
    linkedSuiteIds: ['early-buddhist-praxis'],
    primarySource: 'DN 16.6.4; Vinaya Piṭaka, Cullavagga XI.1.12–15',
    recallAnchor: 'Channa’s pride defied correction → silent Brahmadaṇḍa → remorse → arahantship.',
  },
  {
    id: 'abhidhamma-silence-in-cv11',
    name: 'The Absence of Abhidhamma in Cullavagga XI',
    tier: 'Advanced',
    subfield: 'first-council-rajagaha',
    definition:
      'The decisive textual fact that the earliest canonical account of the First Council (Cullavagga XI) mentions only the recitation of Vinaya (by Upāli) and Dhamma/Suttas (by Ānanda), with zero mention of an Abhidhamma Piṭaka.',
    intuitiveAnalogy:
      'Reading an original 1787 convention minutes book that lists only two branches of law, revealing that a later third agency claiming 1787 origin actually grew later.',
    mechanism:
      'Whereas Buddhaghosa’s 5th-century CE Samantapāsādikā inserts all seven Abhidhamma treatises into the Rājagaha recitation, Cullavagga XI’s silence—confirmed across northern Vinaya parallels (though Dharmaguptaka/Mūlasarvāstivāda add Kṣudraka/Mātṛkā references)—demonstrates that the Abhidhamma Piṭaka crystallized after the earliest council memory.',
    nuanceAndEdgeCases:
      'Note carefully: some northern Vinayas (such as Mūlasarvāstivāda Kṣudrakavastu) mention Mahākāśyapa reciting a Mātṛkā ("matrix") at Rājagaha, showing how oral mātikās formed the transitional bridge before full Abhidharma treatises existed.',
    argueAndTeachPlaybook:
      'Use Cv XI vs. Samantapāsādikā to teach students how to spot later retrojections layered onto older canonical narratives.',
    linkedConceptIds: ['rajagaha-first-council', 'matika-proto-abhidharma'],
    linkedSuiteIds: ['theravada-abhidhamma', 'sautrantika-critique'],
    primarySource: 'Vinaya Cullavagga XI.1.7–8 vs. Samantapāsādikā I.15–18',
    recallAnchor: 'Cv XI = Vinaya + Dhamma only; Abhidhamma enters Rājagaha in later commentaries.',
  },

  // second-council-vesali (5)
  {
    id: 'yasa-kakandakaputta-mobilization',
    name: 'Yasa Kākaṇḍakaputta’s Whistleblowing & Mobilization',
    tier: 'Basic',
    subfield: 'second-council-vesali',
    definition:
      'The grassroots campaign by elder Yasa Kākaṇḍakaputta who publicly objected to the Vajjiputtakas’ silver collection on Uposatha day, withstood their attempted censure, and recruited western elders (Sambhūta Sāṇavāsī, Revata, Sabbakāmī) to convene the Second Council.',
    intuitiveAnalogy:
      'A visiting auditor spots unlawful cash collection at a flagship branch, warns the donors directly, survives a retaliatory disciplinary charge, and brings in senior constitutional jurists from upriver.',
    mechanism:
      'When the Vajjiputtakas sent Yasa to apologize to Vesālī laypeople (paṭisāraṇīyakamma), Yasa instead quoted Vinaya verses proving the Buddha forbade gold and silver—winning lay support and forcing an inter-regional elder trial.',
    nuanceAndEdgeCases:
      'Notice the geographic east–west dynamic (Vesālī/easterners vs. Pāṭheyyaka/westerners from Kauśāmbī, Soreyya, Ahogaṅga): regional monastic networks already possessed sufficient moral cohesion to check one another.',
    argueAndTeachPlaybook:
      'Show how laypeople acted as constitutional partners in Vinaya enforcement—once educated by Yasa, lay donors backed strict mendicancy.',
    linkedConceptIds: ['dasavatthuni-ten-points', 'jataruparajata-monetary-crisis'],
    linkedSuiteIds: ['early-sectarianism'],
    primarySource: 'Vinaya Piṭaka, Cullavagga XII.1.1–11',
    recallAnchor: 'Yasa refuses silver → survives paṭisāraṇīyakamma → rallies western elders.',
  },
  {
    id: 'vesali-ubbahika-committee',
    name: 'The Eight-Elder Ubbāhikā Committee at Vālikārāma',
    tier: 'Intermediate',
    subfield: 'second-council-vesali',
    definition:
      'The balanced judicial panel of four eastern elders (Sabbakāmī, Sāḷha, Khujjasobhita, Vāsabhagāmika) and four western elders (Revata, Sambhūta Sāṇavāsī, Yasa Kākaṇḍakaputta, Sumana) appointed at Vesālī to adjudicate the ten points cleanly.',
    intuitiveAnalogy:
      'A bipartisan eight-justice appellate panel drawn equally from both regions so neither east nor west can cry "rigged tribunal."',
    mechanism:
      'Under ubbāhikā (Cv XII.2.7), Revata formally questioned the oldest living elder—Sabbakāmī of Vesālī, 120 years ordained and Ānanda’s direct pupil—on each of the ten points; Sabbakāmī ruled every one unlawful against Suttavibhaṅga rules, and the full assembly of 700 ratified the judgment.',
    nuanceAndEdgeCases:
      'Having an eastern elder (Sabbakāmī, residing in Vesālī itself) pronounce the ten Vesālī practices unlawful deprived the Vajjiputtakas of any claim of regional bias.',
    argueAndTeachPlaybook:
      'Point out the strategic genius of seating Sabbakāmī: the prosecution came from the west, yet the decisive judicial verdict came from the east’s own most senior elder.',
    linkedConceptIds: ['dasavatthuni-ten-points', 'adhikaranasamatha-seven-procedures'],
    linkedSuiteIds: ['early-sectarianism'],
    primarySource: 'Vinaya Piṭaka, Cullavagga XII.2.7–8',
    recallAnchor: '4 Eastern + 4 Western elders; Revata questions Sabbakāmī; 700 ratify.',
  },
  {
    id: 'jataruparajata-monetary-crisis',
    name: 'Jātarūparajata & Early Monastic Monetization',
    tier: 'Intermediate',
    subfield: 'second-council-vesali',
    definition:
      'The tenth and central Vajjiputtaka indulgence—soliciting kahāpaṇa silver coins in a bronze water-bowl from layfolk on Uposatha day—reflecting the socio-economic clash between traditional non-monetary mendicancy and the Second Urbanization’s monetized Gangetic economy.',
    intuitiveAnalogy:
      'Pass-the-plate fundraising entering a movement legally built around walking silently with a begging bowl and touching zero currency.',
    mechanism:
      'In the 5th–4th centuries BCE, punch-marked silver coins (kahāpaṇas) proliferated in commercial hubs like Vesālī. The Vajjiputtakas argued small cash gifts were convenient for monastery upkeep, whereas Yasa and Sabbakāmī cited Nissaggiya Pācittiya 18 and the Maṇicūḷaka Sutta (SN 42.10) banning gold and silver unconditionally.',
    nuanceAndEdgeCases:
      'Later Vinaya practice developed the kappiyakāraka (authorized lay steward) loophole to handle donations for monastery repairs without monks directly touching or owning money—showing how economic pressures persisted after Vesālī.',
    argueAndTeachPlaybook:
      'Connect the Vesālī silver dispute to broader Indian economic history (monetization of Magadha–Vajji trade cities).',
    linkedConceptIds: ['dasavatthuni-ten-points', 'yasa-kakandakaputta-mobilization'],
    linkedSuiteIds: ['pre-buddhist-matrix'],
    primarySource: 'Vinaya Cullavagga XII.1.1 & XII.2.8; SN 42.10 (Maṇicūḷaka Sutta)',
    recallAnchor: 'Urban silver coins vs. NP 18 mendicant vow = economic core of Vesālī.',
  },
  {
    id: 'dasavatthuni-textual-classification',
    name: 'Structural Anatomy of the Dasavatthūni',
    tier: 'Advanced',
    subfield: 'second-council-vesali',
    definition:
      'The thematic clustering of the ten Vesālī indulgences into four legal domains: food/intoxicant relaxation (horn-salt, two-finger afternoon shadow, village second-meal, unchurned milk, unfermented palm-toddy), corporate quorum/boundary manipulation (separate uposatha inside one sīmā, retroactive consent), customary precedent-worship (āciṇṇakappa), equipment sizing (borderless mat), and cash (gold/silver).',
    intuitiveAnalogy:
      'Four loopholes in one bundle: stretching the kitchen clock, bypassing quorum rules, appealing to "my teacher always did it," and accepting cash.',
    mechanism:
      'Especially dangerous from a constitutional standpoint were points 4–6 (āvāsakappa, anumatikappa, āciṇṇakappa): permitting separate uposathas in one sīmā legalizes schism; permitting retroactive consent breaks quorum; and elevating teacher habit (āciṇṇakappa) above written Vinaya would destroy universal rule-of-law.',
    nuanceAndEdgeCases:
      'In Cullavagga XII.2.8, each of the ten points is refuted by citing the exact Pātimokkha/Khandhaka rule violated—modeling strict statutory jurisprudence rather than ad hoc moralizing.',
    argueAndTeachPlaybook:
      'Teach students the 5-food / 2-quorum / 1-precedent / 1-mat / 1-money breakdown so they see why points 4–6 threatened Saṅgha law as deeply as gold/silver.',
    linkedConceptIds: ['dasavatthuni-ten-points', 'sima-and-kammavaca'],
    linkedSuiteIds: ['early-sectarianism'],
    primarySource: 'Vinaya Piṭaka, Cullavagga XII.2.8',
    recallAnchor: '5 food/drink + 2 quorum/boundary + 1 custom-precedent + 1 mat + 1 cash = 10 points.',
  },
  {
    id: 'vesali-vs-mahasanghika-distinction',
    name: 'Distinguishing the Vesālī Council from the Sthavira–Mahāsāṃghika Split',
    tier: 'Expert',
    subfield: 'second-council-vesali',
    definition:
      'The critical modern scholarly consensus separating the Second Council at Vesālī (a shared Vinaya trial ~100 years post-parinibbāna where all schools condemned the ten points) from the later Sthavira–Mahāsāṃghika root schism.',
    intuitiveAnalogy:
      'Like distinguishing a unanimous 18th-century Supreme Court ruling against bribery from the later political party split over constitutional interpretation.',
    mechanism:
      'Dīpavaṃsa 5 conflated the defeated Vesālī monks with a counter-council ("Mahāsaṅgīti") producing the Mahāsāṃghika school. Yet Nattier & Prebish (1977), Cousins, and Frauwallner proved that the Mahāsāṃghika Vinaya itself condemns the ten points, while northern sources (Vasumitra) place the root split later at Pāṭaliputta over Mahādeva’s Five Points (or Sthavira Vinaya expansion).',
    nuanceAndEdgeCases:
      'Note that scholars still debate the exact trigger of the Sthavira–Mahāsāṃghika split (doctrinal Five Points vs. Sthavira expansion of Vinaya rules)—what is decisively settled is that it was NOT a Mahāsāṃghika defense of the Vesālī ten points.',
    argueAndTeachPlaybook:
      'Make this the centerpiece "myth-buster" of the Second Council module; it instantly elevates learners from textbook summaries to peer-reviewed Indology.',
    linkedConceptIds: ['dasavatthuni-ten-points', 'northern-silence-on-third-council'],
    linkedSuiteIds: ['early-sectarianism'],
    primarySource: 'Mahāsāṃghika Vinaya (T. 1425) vs. Dīpavaṃsa 5; Vasumitra’s Samayabhedoparacanacakra',
    recallAnchor: 'Mahāsāṃghika Vinaya itself rejects the 10 points → Vesālī ≠ Sthavira/Mahāsāṃghika split.',
  },

  // third-council-pataliputta (5)
  {
    id: 'asokarama-seven-year-suspension',
    name: 'The Seven-Year Uposatha Suspension at Asokārāma',
    tier: 'Basic',
    subfield: 'third-council-pataliputta',
    definition:
      'The institutional crisis triggering the Third Council account: lavish Mauryan patronage drew unordained non-Buddhists (titthiyā) into yellow robes, causing pure bhikkhus to refuse shared uposatha with them for seven years.',
    intuitiveAnalogy:
      'When tax-exempt charity draws impostors into guild uniforms, honest members boycott the biennial oath rather than share communion with impostors.',
    mechanism:
      'Because Vinaya forbids holding uposatha alongside unordained or heretical impostors (as it violates samānasaṃvāsa), the Asokārāma monks stopped reciting Pātimokkha. When Aśoka’s naive minister tried to force resumption by beheading protesting monks, the horrified king summoned Moggaliputta Tissa from Ahogaṅga Hill.',
    nuanceAndEdgeCases:
      'Notice the ironic sociological law: imperial generosity, not persecution, created the crisis—wealth without rigorous ordination gates corrodes monastic purity.',
    argueAndTeachPlaybook:
      'Link this crisis directly back to Vinaya law: the seven-year halt wasn’t laziness; it was strict adherence to Mahāvagga II’s purity requirement for uposatha.',
    linkedConceptIds: ['patimokkha-uposatha', 'pataliputta-third-council'],
    linkedSuiteIds: ['early-sectarianism'],
    primarySource: 'Mahāvaṃsa 5.229–266; Samantapāsādikā I.53–59',
    recallAnchor: 'Patronage flood → unordained infiltrators → 7-year uposatha halt → royal panic.',
  },
  {
    id: 'moggaliputta-tissa-vibhajjavada',
    name: 'Moggaliputta Tissa’s Vibhajjavāda Diagnostic Purge',
    tier: 'Intermediate',
    subfield: 'third-council-pataliputta',
    definition:
      'The screening procedure described in the Theravāda chronicles in which Aśoka, coached by Moggaliputta Tissa, questioned monks on the Buddha’s fundamental teaching ("Kiṃvādī sammāsambuddho?") and retained only those answering "Vibhajjavādī."',
    intuitiveAnalogy:
      'A medical-ideological triage test: instead of asking which temple you belong to, asking "How does the Buddha analyze reality?" immediately exposes eternalists and annihilationists.',
    mechanism:
      'Monks claiming the Buddha taught eternalism (sassatavāda), partial-eternalism, eel-wriggling, or annihilationism (ucchedavāda) were identified as titthiyā and expelled in white robes; those identifying the Buddha as Vibhajjavādī ("one who distinguishes/analyzes") were certified orthodox.',
    nuanceAndEdgeCases:
      'Historically, Aśoka could scarcely have mastered technical Abhidhamma taxonomy without coaching—and indeed the chronicle portrays him studying under Moggaliputta Tissa for seven days beforehand so he could recognize heresy.',
    argueAndTeachPlaybook:
      'Contrast the Third Council’s doctrinal test (what did the Buddha teach?) with the First and Second Councils’ strictly Vinaya-textual focus.',
    linkedConceptIds: ['pataliputta-third-council', 'vibhajjavada-method-vs-lineage'],
    linkedSuiteIds: ['theravada-abhidhamma'],
    primarySource: 'Samantapāsādikā I.59–61; Mahāvaṃsa 5.268–274',
    recallAnchor: '7 days of royal tutoring → "Vibhajjavādī" passes → 60,000 infiltrators disrobed.',
  },
  {
    id: 'kathavatthu-reductio-genesis',
    name: 'Genesis & Dialectical Method of the Kathāvatthu',
    tier: 'Advanced',
    subfield: 'third-council-pataliputta',
    definition:
      'The fifth book of the Theravāda Abhidhamma Piṭaka, attributed to Moggaliputta Tissa at the Third Council, systematically refuting over 200 sectarian propositions (starting with Pudgalavāda and Sarvāstivāda) via formal logical reductio.',
    intuitiveAnalogy:
      'A canonical debate transcript written in austere logical flowcharts, forcing each rival school’s thesis into self-contradiction before quoting sutta.',
    mechanism:
      'Every kathā pairs an orthodox interlocutor (Sakavādin) and an opponent (Paravādin, later identified in Buddhaghosa’s commentary as Vātsīputrīyas, Sarvāstivādins, Mahāsāṃghikas, etc.) across symmetrical fivefold/eightfold refutation cycles (anuloma, paṭiloma, niggaha).',
    nuanceAndEdgeCases:
      'Textual stratigraphy shows the Kathāvatthu expanded over generations after Moggaliputta Tissa (incorporating controversies involving later schools like Andhakas and Uttarāpathakas)—an early core at Pāṭaliputta plus centuries of living accretion!',
    argueAndTeachPlaybook:
      'Note how the Kathāvatthu proves Vibhajjavādins did not claim raw Buddha-authorship for every word of Abhidhamma: Moggaliputta Tissa is explicitly named as reciting/speaking it under the Buddha’s laid-down mātikā.',
    linkedConceptIds: ['pataliputta-third-council', 'matika-proto-abhidharma'],
    linkedSuiteIds: ['theravada-abhidhamma', 'early-sectarianism'],
    primarySource: 'Kathāvatthu I.1–XXIII; Atthasālinī 4–5',
    recallAnchor: 'Core under Moggaliputta Tissa + layered later theses = Theravāda’s anti-sectarian Abhidhamma shield.',
  },
  {
    id: 'northern-silence-on-third-council',
    name: 'Northern Silence & Historiography of the Third Council',
    tier: 'Expert',
    subfield: 'third-council-pataliputta',
    definition:
      'The stark historiographical asymmetry whereby Sarvāstivāda, Mahāsāṃghika, Dharmaguptaka, and Tibetan/Chinese sources know nothing of Moggaliputta Tissa’s Third Council or the Kathāvatthu, jumping instead from Vesālī (or Pāṭaliputta Mahādeva split) to Kaniṣka’s Kashmir council.',
    intuitiveAnalogy:
      'Comparing two national history textbooks: both cover World Wars I and II identically, yet one includes a crucial 1925 constitutional assembly that the other never mentions once.',
    mechanism:
      'Modern historians (Bechert, Frauwallner, Norman, Gombrich) synthesize three facts: (1) Aśoka’s Schism Edict proves real Mauryan monastic policing occurred; (2) Sāñcī relic inscriptions confirm real central/Himalayan missions; (3) Northern silence proves the specifically "Vibhajjavāda purification + Kathāvatthu" council was a regional Sthavira/Vibhajjavāda event, not a pan-Buddhist assembly.',
    nuanceAndEdgeCases:
      'Some scholars (e.g., Frauwallner) also noticed similarities between Moggaliputta Tissa’s missions and Aśoka’s diplomatic dūtas, while others (Gombrich) defend a plausible historical core around Sāñcī/Vidiśā/Pāṭaliputta stripped of chronicle exaggerations.',
    argueAndTeachPlaybook:
      'Train learners to hold both sides rigorously: don’t dismiss the Third Council as pure myth (epigraphy backs anti-schism and missions), and don’t claim it was pan-Buddhist.',
    linkedConceptIds: ['pataliputta-third-council', 'asoka-schism-edict'],
    linkedSuiteIds: ['early-sectarianism', 'sarvastivada-vaibhasika'],
    primarySource: 'Dīpavaṃsa 7 vs. Vasumitra’s Samayabhedoparacanacakra; Aśokan Schism Edict',
    recallAnchor: 'Confirmed by stones: anti-schism + Himavanta teachers. Regional only: Moggaliputta + Kathāvatthu.',
  },
  {
    id: 'vibhajjavada-method-vs-lineage',
    name: 'Vibhajjavāda: From Sutta Method to Sectarian Banner',
    tier: 'Advanced',
    subfield: 'third-council-pataliputta',
    definition:
      'The semantic evolution of "Vibhajjavāda" from a non-sectarian epistemological method in the early Nikāyas (answering nuanced questions by analytical distinction rather than blanket dogma) into the institutional label of the Theravāda/Mahāvihāra parent branch.',
    intuitiveAnalogy:
      'Like "Critical Realism" or "Pragmatism" shifting from a general method of inquiry into the proper name of one particular university department.',
    mechanism:
      'In MN 99 (Subha Sutta) and AN 10.94, the Buddha declares himself a vibhajjavādin ("one who speaks after analyzing") rather than an ekaṃsavādin ("one-sided absolutist"). By the post-Aśokan period, opponents of Sarvāstivāda’s pan-temporal realism ("all past/present/future dharmas exist") claimed the prestigious banner Vibhajjavādin for themselves.',
    nuanceAndEdgeCases:
      'Notably, in Vasubandhu’s Abhidharmakośabhāṣya (V.25), "Vibhajyavādin" can refer broadly to mainland Indian non-Sarvāstivāda Sthavira groups (such as Kāśyapīyas, Mahīśāsakas, and Dharmaguptakas) who denied that all past/future dharmas exist equally—not exclusively Sri Lankan Theravādins!',
    argueAndTeachPlaybook:
      'Point out Vasubandhu’s usage in the Kośa! Knowing that "Vibhajyavādin" had both a mainland anti-Sarvāstivāda sense and a Sri Lankan Theravāda sense is an expert-level distinction.',
    linkedConceptIds: ['moggaliputta-tissa-vibhajjavada', 'northern-silence-on-third-council'],
    linkedSuiteIds: ['theravada-abhidhamma', 'sarvastivada-vaibhasika'],
    primarySource: 'MN 99; AN 10.94; Abhidharmakośabhāṣya V.25; Samantapāsādikā I.61',
    recallAnchor: 'MN 99 method ("analyze, don’t generalize") → mainland anti-Sarvāstivāda cluster → Theravāda identity.',
  },

  // asokan-epigraphy-missions (5)
  {
    id: 'devanampiya-piyadassi-epigraphy',
    name: 'Devānampiya Piyadassi & Mauryan Stone Epigraphy',
    tier: 'Basic',
    subfield: 'asokan-epigraphy-missions',
    definition:
      'The corpus of over thirty Prakrit (plus Greek and Aramaic) Rock and Pillar Edicts issued across South Asia and Afghanistan by Emperor Aśoka (r. c. 268–232 BCE), constituting the earliest datable written historical documents of Indian Buddhism.',
    intuitiveAnalogy:
      'Before Aśoka’s stone pillars, Indian religious chronology floats in relative centuries; Aśoka’s edicts bolt Indian Buddhism onto datable Mediterranean history.',
    mechanism:
      'Written mainly in Brāhmī (heartland/south) and Kharoṣṭhī (northwest), plus bilingual Greek-Aramaic at Kandahar, the edicts cross-reference five contemporaneous Hellenistic kings (Antiochus II, Ptolemy II, Antigonus Gonatas, Magas, Alexander)—anchoring Mauryan chronology and early Buddhist texts around ~250 BCE.',
    nuanceAndEdgeCases:
      'In Major Rock Edict XIII, Aśoka dates his remorse to eight years after consecration following the Kalinga war; in Minor Rock Edict I, he states he became an upāsaka and later "approached the Saṅgha" (*saṃghe upayīte*) zealously.',
    argueAndTeachPlaybook:
      'Explain why Rock Edict XIII’s five Greek kings are the Rosetta Stone of early Buddhist dating.',
    linkedConceptIds: ['asoka-bhabra-edict', 'asokan-dharma-vs-monastic-dhamma'],
    linkedSuiteIds: ['buddhavacana-nikayas'],
    primarySource: 'Aśoka, Major Rock Edicts I–XIV; Minor Rock Edicts (Maski, Brahmagiri, Kandahar)',
    recallAnchor: 'Brāhmī + Kharoṣṭhī + Greek/Aramaic + 5 Hellenistic kings = Buddhism’s 3rd-c. BCE historical anchor.',
  },
  {
    id: 'asoka-schism-edict',
    name: 'The Schism Edict (Kauśāmbī, Sāñcī, Sārnāth)',
    tier: 'Intermediate',
    subfield: 'asokan-epigraphy-missions',
    definition:
      'Aśoka’s identical pillar/stone directive installed at three major monastic centers commanding royal officials (mahāmātras) to preserve monastic unity and expel any bhikkhu or bhikkhunī who splits the Saṅgha by dressing them in white robes.',
    intuitiveAnalogy:
      'A royal executive order posted at major monastery gates backing Vinaya expulsion with state enforcement.',
    mechanism:
      'Declaring "the Saṅgha has been made whole/united" (*saṃghe samage kaṭe*), Aśoka instructs officials to post one copy in their office and leave one accessible to lay upāsakas, who are expected to attend Uposatha-day inspections—integrating lay surveillance with monastic discipline.',
    nuanceAndEdgeCases:
      'Scholars debate whether Aśoka is *interpreting* Vinaya law as a Buddhist patron or overstepping traditional Vinaya autonomy by having lay mahāmātras enforce disrobing; notice too that the edict specifies *both* monks and nuns (*bhikhū vā bhikhunī vā*).',
    argueAndTeachPlaybook:
      'Show how the Schism Edict simultaneously confirms Aśoka intervened in Saṅgha splits while omitting all mention of Moggaliputta Tissa’s Third Council.',
    linkedConceptIds: ['sanghabheda-vs-nanasamvasa', 'northern-silence-on-third-council'],
    linkedSuiteIds: ['early-sectarianism'],
    primarySource: 'Aśoka, Schism Pillar Edict (Allahabad-Kauśāmbī, Sāñcī, Sārnāth)',
    recallAnchor: 'Saṃghe samage kaṭe → schismatics get white robes (odātāni dusāni) + non-monastic exile (anāvāsa).',
  },
  {
    id: 'asokan-dharma-vs-monastic-dhamma',
    name: 'Aśokan Civic Dharma vs. Monastic Nikāya Dhamma',
    tier: 'Intermediate',
    subfield: 'asokan-epigraphy-missions',
    definition:
      'The decisive distinction between the universal public ethic of Aśoka’s Rock and Pillar Edicts—centering on ahiṃsā, filial piety, truth, generosity, and inter-sectarian respect—and the specifically soteriological Dhamma of the Pāli Nikāyas.',
    intuitiveAnalogy:
      'A president’s pluralistic civic ethics address vs. a seminary’s technical theology: the same moral compass informs both, yet one avoids sectarian metaphysics while the other teaches salvation.',
    mechanism:
      'Across Rock Edicts III, IV, VII, XII, and XIII, Aśoka never cites the Four Noble Truths, anattā, or nibbāna; instead he promises rebirth in heaven (svarga) and worldly harmony, explicitly praising all sects (pāṣaṇḍas) in RE XII so long as they cultivate self-restraint and avoid disparaging others.',
    nuanceAndEdgeCases:
      'Some earlier historians mistook this omission to mean Aśoka barely knew Buddhist doctrine—until one checks the Bhabra and Lumbinī ("hida budhe jāte Śākyamunīti") edicts, which prove intimate Buddhist devotion alongside deliberate civic restraint in imperial edicts.',
    argueAndTeachPlaybook:
      'Pair RE XII (pluralistic sectarian respect) with Bhabra (devoted Buddhist reading list) to cure students of one-sided views of Aśoka.',
    linkedConceptIds: ['asoka-bhabra-edict', 'devanampiya-piyadassi-epigraphy'],
    linkedSuiteIds: ['buddhavacana-nikayas', 'engaged-buddhism-ecophilosophy'],
    primarySource: 'Aśoka, Rock Edicts III, XII, XIII & Pillar Edict VII vs. Bhabra & Rummindei Edicts',
    recallAnchor: 'Public Rock Edicts = civic ahiṃsā + svarga; Monastic Edicts = Triple Gem + 7 suttas.',
  },
  {
    id: 'asokan-dhammaduta-missions',
    name: 'Moggaliputta’s Nine Missions vs. RE XIII Envoys',
    tier: 'Advanced',
    subfield: 'asokan-epigraphy-missions',
    definition:
      'The post-Third Council missionary dispatches chronicled in Mahāvaṃsa 12 (sending monks to Kasmīra–Gandhāra, Mahisamaṇḍala, Vanavāsī, Aparantaka, Mahāraṭṭha, Yona, Himavanta, Suvaṇṇabhūmi, and Tambapaṇṇi) compared with Aśoka’s own diplomatic dūtas in Rock Edict XIII.',
    intuitiveAnalogy:
      'State cultural-medical embassies to Alexandria and Macedonia (RE XIII) vs. dedicated monastic ordination teams fanning out across South and Southeast Asia (Mahāvaṃsa 12).',
    mechanism:
      'Notice the subtle contrast: RE XIII lists western Hellenistic kingdoms (Seleucid Syria, Ptolemaic Egypt, Macedonia, Cyrene, Epirus) alongside South India and Tambapaṇṇi as recipients of Aśoka’s dhammavijaya envoys, whereas Mahāvaṃsa 12 credits Moggaliputta Tissa with sending monastic lineages primarily within South Asia, the Himalayan foothills, Gandhāra/Yona, and Suvaṇṇabhūmi.',
    nuanceAndEdgeCases:
      'Interestingly, Mahāvaṃsa 12 assigns a *Yona* (Greek-named or Greek-speaking) monk named *Yona Dhammarakkhita* to Aparantaka (western coast of India), reflecting early Hellenistic participation inside the Indian Saṅgha itself!',
    argueAndTeachPlaybook:
      'Ask students to compare the two maps side by side: RE XIII emphasizes west/Mediterranean diplomacy; Mahāvaṃsa 12 emphasizes pan-Indian, Himalayan, Lankan, and Suvaṇṇabhūmi monastic planting.',
    linkedConceptIds: ['sanchi-sonari-relic-corroboration', 'pataliputta-third-council'],
    linkedSuiteIds: ['early-sectarianism'],
    primarySource: 'Mahāvaṃsa 12; Samantapāsādikā I.63–70 vs. Aśoka, Major Rock Edict XIII',
    recallAnchor: 'RE XIII = Hellenistic kings + dhammavijaya; Mhv 12 = 9 monastic lineages (incl. Yona Dhammarakkhita, Soṇa-Uttara, Mahinda).',
  },
  {
    id: 'sanchi-sonari-relic-corroboration',
    name: 'Sāñcī & Sonari Reliquary Inscriptions',
    tier: 'Expert',
    subfield: 'asokan-epigraphy-missions',
    definition:
      'Early Brāhmī inscriptions on stone relic caskets excavated from Stūpa No. 2 at Sāñcī and Sonari (near Vidiśā), naming "Sapurisa Majjhima" and "Kāsapagota, teacher of the whole Himavanta," providing rare physical corroboration of the Mahāvaṃsa mission list.',
    intuitiveAnalogy:
      'Digging up first-century graves near a railway hub and finding the exact names and job titles recorded centuries later in a distant island chronicle.',
    mechanism:
      'Mahāvaṃsa 12 lists Majjhima as leading the mission to the Himavanta (accompanied in Samantapāsādikā/Dīpavaṃsa by Kassapagotta, Dundubhissara, Sahadeva, and Mūlakadeva). Finding caskets for Majjhima and "Kāsapagota Hemavatācariya" right around Vidiśā—Mahinda’s own maternal homeland—anchors the mission list in real central-Indian monastic history.',
    nuanceAndEdgeCases:
      'Paleographically, the Sāñcī Stūpa 2 casket inscriptions date roughly a century after Aśoka (c. 2nd century BCE), fitting venerated relics of famous missionary elders enshrined by their immediate disciples’ generation.',
    argueAndTeachPlaybook:
      'Use Sāñcī Stūpa 2 to cure excessive historiographical cynicism: Sri Lankan chronicles were not spinning missionary names out of thin air.',
    linkedConceptIds: ['asokan-dhammaduta-missions', 'northern-silence-on-third-council'],
    linkedSuiteIds: ['early-sectarianism'],
    primarySource: 'Sāñcī Stūpa 2 & Sonari Reliquary Inscriptions (Cunningham; Lüders List); Mahāvaṃsa 12.6, 41',
    recallAnchor: 'Vidiśā/Sāñcī stone caskets confirm "Majjhima" & "Kāsapagota Hemavatācariya."',
  },

  // oral-transmission-stratigraphy (6)
  {
    id: 'sangiti-collective-orality',
    name: 'Collective Saṅgīti Orality vs. Epic Improvisation',
    tier: 'Intermediate',
    subfield: 'oral-transmission-stratigraphy',
    definition:
      'The specialized mechanics of early Buddhist oral transmission—unison chanting (saṅgāyati), rigid pericopes, synonym strings, and peyyāla abbreviation—designed for verbatim structural preservation rather than Parry–Lord solo bardic performance.',
    intuitiveAnalogy:
      'Like a chorus singing a codified legal liturgy together rather than a solo blues guitarist improvising new verses every night.',
    mechanism:
      'Mark Allon and Lance Cousins demonstrated that prose repetitions, waxing-syllable numerical chains, and predictable narrative frames acted as error-checking checksums during group recitation, preventing random individual drift while allowing systematic guild-level adaptation.',
    nuanceAndEdgeCases:
      'Recognizing conservative communal chanting does not mean zero change occurred: whole suttas could be expanded via peyyāla, pericopes migrated between discourses, and regional Prakrit phonologies subtly shifted wording before writing fixed them.',
    argueAndTeachPlaybook:
      'Refute both extremes: oral transmission was neither fragile telephone-game improvisation nor magically immune to incremental redaction.',
    linkedConceptIds: ['bhanaka-oral-guilds', 'matika-proto-abhidharma'],
    linkedSuiteIds: ['buddhavacana-nikayas'],
    primarySource: 'DN 33; MN 103 (Kinti Sutta); Allon (1997), Cousins (1983), Wynne (2004)',
    recallAnchor: 'Communal unison chant + pericope checksums ≠ solo Homeric improvisation.',
  },
  {
    id: 'matika-proto-abhidharma',
    name: 'Mātikā Matrices as Proto-Abhidharma Architecture',
    tier: 'Intermediate',
    subfield: 'oral-transmission-stratigraphy',
    definition:
      'Structured summary tables of doctrinal categories (starting in suttas like DN 33, DN 34, and MN 111 and culminating in Dhammasaṅgaṇī and Śāriputrābhidharma) that bridged oral sutta memorization and formal Abhidharma ontology.',
    intuitiveAnalogy:
      'The table of contents and keyword taxonomy that first helped oral preachers recall sermons, then grew into a complete philosophical periodic table of mind and matter.',
    mechanism:
      'A preacher holding a mātikā—such as the 37 requisites of awakening or triplets (wholesome/unwholesome/indeterminate)—could systematically cross-classify every phenomenon without memorizing infinite separate anecdotes. Over generations, unpacking these matrices generated the Abhidhamma Piṭaka and Dharmaguptaka/Sarvāstivāda Śāstras.',
    nuanceAndEdgeCases:
      'Notice the Vinaya also has its own mātikā (the bare rule-list of the Pātimokkha before Suttavibhaṅga commentary was woven around it)—showing that "skeleton-matrix first, commentary second" is a pan-canonical generative rule.',
    argueAndTeachPlaybook:
      'Explain why early texts call a master "mātikādhara" ("holder of the matrices") alongside "vinayadhara" and "dhammadhara": mastering the index was mastering the system.',
    linkedConceptIds: ['bhanaka-oral-guilds', 'abhidhamma-silence-in-cv11'],
    linkedSuiteIds: ['theravada-abhidhamma', 'sarvastivada-vaibhasika'],
    primarySource: 'DN 33–34; Dhammasaṅgaṇī Mātikā; Vinaya Mahāvagga I & AN 5.79',
    recallAnchor: 'Mātikā = memory skeleton of Sutta/Vinaya → generative seed of Abhidharma.',
  },
  {
    id: 'navanga-ninefold-genres',
    name: 'Navaṅga Satthusāsana (Ninefold Genre Taxonomy)',
    tier: 'Basic',
    subfield: 'oral-transmission-stratigraphy',
    definition:
      'The pre-Piṭaka ninefold classification of the Teacher’s dispensation by literary form: sutta (prose), geyya (mixed prose-verse), veyyākaraṇa (exposition/Q&A), gāthā (verse), udāna (inspired utterances), itivuttaka ("thus-said"), jātaka (former-birth stories), abbhutadhamma (marvels), and vedalla (analytical dialogues).',
    intuitiveAnalogy:
      'Sorting a library by literary genre (essays, lyrics, dramas, interviews) before someone later reorganizes the shelves by book size (Long, Middle, Connected, Numbered).',
    mechanism:
      'Found in early discourses (MN 22, AN 4.6) and preserved across northern Sanskrit traditions (expanded to twelve dvādaśāṅga by adding nidāna, avadāna, and upadeśa), the navaṅga shows early Buddhists classifying texts functionally by rhetorical genre rather than by three closed baskets.',
    nuanceAndEdgeCases:
      'Later Theravāda commentaries retrofitted the navaṅga onto the already-formed Tipiṭaka (treating Vinaya and Pātimokkha as "sutta," Abhidhamma as "veyyākaraṇa," etc.)—even though the original nine genres clearly predate the five Nikāyas.',
    argueAndTeachPlaybook:
      'Compare Pāli 9-aṅga with Mahāyāna/Northern 12-aṅga to trace textual evolution across India.',
    linkedConceptIds: ['bhanaka-oral-guilds', 'matika-proto-abhidharma'],
    linkedSuiteIds: ['buddhavacana-nikayas', 'prajnaparamita-mahayana'],
    primarySource: 'MN 22.7; AN 4.6; Sumaṅgalavilāsinī I.23–24',
    recallAnchor: '9 genres (Navaṅga) → 5 Nikāyas / 4 Āgamas → 12 genres (Dvādaśāṅga).',
  },
  {
    id: 'sakaya-niruttiya-language-rule',
    name: 'Sakāya Niruttiyā & Vernacular Transmission',
    tier: 'Advanced',
    subfield: 'oral-transmission-stratigraphy',
    definition:
      'The Buddha’s ruling in Cullavagga V.33 prohibiting two Brahmin monks from forcing buddhavacana into elite Vedic Sanskrit meter (chandaso) and authorizing transmission "sakāya niruttiyā"—with major consequences for regional canons.',
    intuitiveAnalogy:
      'Refusing to lock scripture inside Latin liturgical hexameters so every region can hear the teaching in natural living speech—until one regional dialect later gets canonized as sacred itself.',
    mechanism:
      'By decoupling sacred truth from a single sacred phonology (unlike Vedic mantras where mispronouncing one syllable ruins the rite), Buddhism enabled parallel Prakrit transmissions in Māgadhī, Pāli, Gāndhārī, and Hybrid Sanskrit.',
    nuanceAndEdgeCases:
      'Scholars highlight the irony of Buddhaghosa’s gloss: where modern linguists see sakāya niruttiyā authorizing each monk’s own dialect (supported by MN 139 Araṇavibhaṅga Sutta’s warning not to cling to regional dialect words), Buddhaghosa read sakāya as "His [the Buddha’s] own Māgadhī speech" to defend Pāli exclusivity.',
    argueAndTeachPlaybook:
      'Pair Cv V.33 with MN 139 (Araṇavibhaṅga Sutta) on regional terms for "bowl" (pāti, patta, vittha...) to prove the Buddha’s thoroughgoing linguistic pragmatism.',
    linkedConceptIds: ['gandhari-kharosthi-manuscripts', 'bhanaka-oral-guilds'],
    linkedSuiteIds: ['buddhavacana-nikayas'],
    primarySource: 'Vinaya Cullavagga V.33; MN 139; Samantapāsādikā on Cv V.33',
    recallAnchor: 'No Vedic chandaso → vernacular freedom (Cv V.33 + MN 139) → plural Prakrit canons.',
  },
  {
    id: 'gandhari-kharosthi-manuscripts',
    name: 'Gāndhārī Kharoṣṭhī Scrolls & Āgama Parallels',
    tier: 'Advanced',
    subfield: 'oral-transmission-stratigraphy',
    definition:
      'The earliest surviving physical Buddhist manuscripts—birch-bark scrolls written in Kharoṣṭhī script and Gāndhārī Prakrit from the 1st century BCE to 3rd century CE—complemented by the four Chinese Āgamas translated from mainland Indian schools.',
    intuitiveAnalogy:
      'The Dead Sea Scrolls of Buddhism: physical northwest Indian witnesses from the same century as Aluvihāra, breaking the illusion that Pāli was the sole early canon.',
    mechanism:
      'Recovered from clay pots in Greater Gandhāra (British Library, Senior, Schøyen, Bajaur collections), these scrolls preserve Dharmaguptaka and Sarvāstivāda sūtras, a Gāndhārī Dharmapada, Rhinoceros verses, Avadānas, and scholastic commentaries (including early Abhidharma-like texts), revealing how multiple regional canons coexisted in Prakrit before Sanskritization.',
    nuanceAndEdgeCases:
      'Crucially, comparative analysis with Pāli Nikāyas and Chinese Āgamas shows neither total chaos nor verbatim cloning: shared narrative cores and doctrinal formulas coexist with differing pericopes, sequence orders, and sectarian framing.',
    argueAndTeachPlaybook:
      'Remind learners that our oldest extant Pāli manuscripts are medieval (mostly 15th–19th c., with rare earlier fragments), whereas Gāndhārī scrolls physically survive from ~1st c. BCE–CE!',
    linkedConceptIds: ['aluvihara-first-century-inscription', 'sakaya-niruttiya-language-rule'],
    linkedSuiteIds: ['buddhavacana-nikayas', 'early-sectarianism'],
    primarySource: 'British Library Kharoṣṭhī Scrolls (Salomon); Senior Scrolls; Chinese Āgamas (T. 1, 26, 99, 125)',
    recallAnchor: 'Gāndhārī birch-bark = oldest physical Buddhist MSS (1st c. BCE+); Pāli + Āgamas + Gāndhārī triangulate early core.',
  },
  {
    id: 'aluvihara-first-century-inscription',
    name: 'Writing Down the Canon at Aluvihāra (1st c. BCE)',
    tier: 'Basic',
    subfield: 'oral-transmission-stratigraphy',
    definition:
      'The landmark decision in Sri Lanka during King Vaṭṭagāmaṇī Abhaya’s reign (~29–17 BCE) where Mahāvihāra elders committed the Pāli Tipiṭaka and Sinhala Aṭṭhakathā to written books at Aluvihāra (Mātale) to prevent loss after famine and schism.',
    intuitiveAnalogy:
      'Realizing that an uninterrupted living chain of human hard drives is down to one surviving copy during a famine, monks finally print the backup to palm leaf.',
    mechanism:
      'After the twelve-year Brāhmaṇatissa famine/rebellion starved oral specialists and the Abhayagiri split challenged Mahāvihāra authority, elders convened at Aluvihāra ("seeing the decline of beings’ memory and power," *hāniṃ disvāna sattānaṃ*) and inscribed the three baskets.',
    nuanceAndEdgeCases:
      'Writing did NOT immediately abolish bhāṇaka memorization—oral recitation remained prestigious for centuries—nor did it freeze all textual variants instantly, though it created the enduring written architecture of the Theravāda Tipiṭaka.',
    argueAndTeachPlaybook:
      'Note the exact two verses in Mahāvaṃsa 33.100–101: they explicitly mention *both* Tipiṭaka text and Aṭṭhakathā commentary being written down together.',
    linkedConceptIds: ['bhanaka-oral-guilds', 'gandhari-kharosthi-manuscripts'],
    linkedSuiteIds: ['theravada-abhidhamma'],
    primarySource: 'Mahāvaṃsa 33.100–101; Dīpavaṃsa 20.20–21',
    recallAnchor: '1st c. BCE Aluvihāra = famine + Abhayagiri rivalry → Tipiṭaka + Aṭṭhakathā written in books.',
  },

  // canonical-hermeneutics (5)
  {
    id: 'mahapadesa-four-references',
    name: 'Cattāro Mahāpadesā (Four Great References)',
    tier: 'Intermediate',
    subfield: 'canonical-hermeneutics',
    definition:
      'The four-source authentication protocol (DN 16.4.7–11; AN 4.180) requiring any purported buddhavacana—whether attributed to the Buddha himself, a formal Saṅgha, a group of learned elders, or a lone scholar-elder—to be tested against Sutta and Vinaya.',
    intuitiveAnalogy:
      'A peer-review rule where even a letter claiming a Nobel laureate’s personal signature must still pass mathematical and experimental consistency checks before publication.',
    mechanism:
      'Two behavioral safeguards come first: do not applaud out of reverence (na abhinanditabbaṃ) and do not scorn out of prejudice (na paṭikkositabbaṃ). Memorize the exact wording carefully, then lay it alongside Sutta and compare with Vinaya; accept only if it fits.',
    nuanceAndEdgeCases:
      'Later Pali commentators (Sumaṅgalavilāsinī) expand "Sutta" here to include Abhidhamma/all Tipiṭaka and add "dhammatā" (nature of things), yet the canonical wording mentions Sutta and Vinaya only.',
    argueAndTeachPlaybook:
      'Pair the Four Mahāpadesas with Kālāma Sutta (AN 3.65): Kālāma governs personal experiential testing; Mahāpadesas govern communal scriptural authentication.',
    linkedConceptIds: ['nitattha-neyyattha-criterion', 'catuhpratisarana-four-reliances'],
    linkedSuiteIds: ['buddhavacana-nikayas', 'early-buddhist-praxis'],
    primarySource: 'DN 16.4.7–11; AN 4.180',
    recallAnchor: 'Four pedigrees → suspend praise/blame → lay beside Sutta, compare with Vinaya.',
  },
  {
    id: 'catuhpratisarana-four-reliances',
    name: 'Catuppaṭisaraṇa / Catuḥpratisaraṇa (Four Reliances)',
    tier: 'Intermediate',
    subfield: 'canonical-hermeneutics',
    definition:
      'The four ranked interpretive axioms—rely on dharma not person, meaning (artha) not letter (vyañjana), definitive (nītārtha) not provisional (neyārtha), and direct gnosis (jñāna) not discursive consciousness (vijñāna).',
    intuitiveAnalogy:
      'A four-stage philosophical filtration system stripping away guru-worship, pedantic literalism, pedagogical scaffolding, and conceptual overthinking.',
    mechanism:
      'Although crystallized as a formal four-item sutra/list in Sanskritic Mahāyāna and Sarvāstivāda scholastic texts (Catuḥpratisaraṇasūtra, Mahāvyutpatti, Akṣayamatinirdeśa, Bodhisattvabhūmi), each pair has deep early Pāli roots (AN 2.25 on nītattha/neyyattha, AN 4.139/Nettippakaraṇa on attha/byañjana, DN 16 on dhamma over person).',
    nuanceAndEdgeCases:
      'Notice how the fourth reliance (jñāna > vijñāna) does NOT reject rational exegesis prematurely; rather, it marks the threshold where conceptual discrimination gives way to direct awakened insight.',
    argueAndTeachPlaybook:
      'Teach students both the Pāli precursors and the classical Sanskrit fourfold formulation so they never mistake Catuḥpratisaraṇa for a purely late Tibetan invention.',
    linkedConceptIds: ['nitattha-neyyattha-criterion', 'mahapadesa-four-references'],
    linkedSuiteIds: ['nagarjuna-madhyamaka', 'prajnaparamita-mahayana'],
    primarySource: 'Mahāvyutpatti 1545–1549; Bodhisattvabhūmi; AN 2.25 & Nettippakaraṇa parallels',
    recallAnchor: 'Dharma > Person | Meaning > Letter | Definitive > Provisional | Gnosis > Discursive Thought.',
  },
  {
    id: 'nettippakarana-petakopadesa-exegesis',
    name: 'Nettippakaraṇa & Peṭakopadesa (Early Exegetical Treatises)',
    tier: 'Expert',
    subfield: 'canonical-hermeneutics',
    definition:
      'Two closely related early Indian Pāli treatises ("The Guide" and "Instruction on the Piṭaka," ascribed to Mahākaccāna) laying out a formal structural grammar of Dhamma interpretation—16 hāras (modes of conveying), 5 nayas (guidelines), and 18 root terms.',
    intuitiveAnalogy:
      'A canonical compiler-and-decompiler manual showing how every seemingly unrelated verse or discourse maps back onto the same core operating system of the Four Noble Truths.',
    mechanism:
      'Dividing sutta exposition into phrasing (byañjana, 6 terms) and meaning (attha, 6 terms), the Nettippakaraṇa’s 16 hāras (such as desanā, vicaya, yutti, padaṭṭhāna, lakkhaṇa) analyze how teaching adapts to listeners while remaining anchored in dependent origination.',
    nuanceAndEdgeCases:
      'Interestingly, the Nettippakaraṇa is included inside the Khuddaka Nikāya in the Burmese Chaṭṭha Saṅgāyana Tipiṭaka, whereas Sri Lankan and Thai traditions treat it as paracanonical—illustrating subtle regional variations in the open boundary of Khuddaka Nikāya.',
    argueAndTeachPlaybook:
      'Highlight the Nettippakaraṇa as living refutation of the claim that Theravāda lacked systematic hermeneutics before Buddhaghosa.',
    linkedConceptIds: ['nitattha-neyyattha-criterion', 'catuhpratisarana-four-reliances'],
    linkedSuiteIds: ['theravada-abhidhamma'],
    primarySource: 'Nettippakaraṇa (Ñāṇamoli trans., The Guide); Peṭakopadesa',
    recallAnchor: '16 Hāras + 5 Nayas + 18 Mūlapadas = Buddhism’s earliest exegetical manual.',
  },
  {
    id: 'sandhabhasha-early-foreshadowing',
    name: 'Early Sandhāya-bhāṣita & Cryptic Pedagogical Speech',
    tier: 'Advanced',
    subfield: 'canonical-hermeneutics',
    definition:
      'Canonical passages using shockingly paradoxical, allegorical, or oblique expressions ("sandhāya bhāsitaṃ," e.g., Dhp 294’s "slaying mother and father," or MN/SN riddles) that require non-literal decoding—foreshadowing Mahāyāna abhisandhi and Tantric sandhābhāṣā.',
    intuitiveAnalogy:
      'A surgeon saying "we must kill the mother and father inside you"—meaning craving and conceit—to shock listeners out of sleepy conventional hearing.',
    mechanism:
      'When surface wording (yathāruta) directly contradicts fundamental Vinaya or Dhamma (like the ānantariya ban on patricide), the interpreter recognizes sandhāya-bhāṣita and translates the conventional nouns into their intended psychological referents (taṇhā, asmimāna, etc.).',
    nuanceAndEdgeCases:
      'Later Yogācāra (Saṃdhinirmocana / Mahāyānasaṃgraha) systematized this into four "intentions" (abhisandhi) and four "allusive teachings" (abhisandhāya), and Tantras expanded it into sandhyābhāṣā ("twilight language")—yet the hermeneutic principle is already active in Dhammapada 294–295.',
    argueAndTeachPlaybook:
      'Show the historical continuity from Dhp 294 ("sandhāya bhāsitaṃ") → Yogācāra abhisandhi → Vajrayāna sandhābhāṣā.',
    linkedConceptIds: ['nitattha-neyyattha-criterion', 'nettippakarana-petakopadesa-exegesis'],
    linkedSuiteIds: ['yogacara-cittamatra', 'vajrayana-tantra'],
    primarySource: 'Dhammapada 294–295 & Dhp-aṭṭhakathā; SN 12.15; Nettippakaraṇa',
    recallAnchor: 'Kill "mother" (craving) & "father" (conceit) = canonical seed of sandhābhāṣā.',
  },
  {
    id: 'buddhavacana-subhasita-inversion',
    name: 'From "All Buddha-Speech Is Well Spoken" to "All Well-Spoken Truth Is Buddha-Speech"',
    tier: 'Expert',
    subfield: 'canonical-hermeneutics',
    definition:
      'The pivotal hermeneutical shift between Aśoka’s Bhabra Edict ("whatever was spoken by the Blessed Buddha, all that is well spoken") and later Mahāyāna sūtras like Adhyāśayasaṃcodana ("whatever is well spoken, Maitreya, is the word of the Buddha").',
    intuitiveAnalogy:
      'Moving from "every painting by Rembrandt is a masterpiece" (closed historical attribution) to "every authentic masterpiece displaying Rembrandt’s liberating truth counts as Rembrandt’s voice" (open functional attribution).',
    mechanism:
      'In Bhabra (and AN 8.8 Uttara Sutta, which already links subhāsita to the Buddha’s inspiration!), historical origination from Gotama validates the quality of the speech; when post-Aśokan schools faced newly emergent Prajñāpāramitā and Bodhisattva texts, Mahāyāna apologists flipped the criterion so soteriological efficacy (leading to dispassion and emptiness) certified buddhavacana status.',
    nuanceAndEdgeCases:
      'Early canonical precursors of the open criterion actually appear in AN 8.8 (where Uttara explains that whatever is well spoken is derived from the Buddha’s Dharma, like grain carried from a great granary)—showing Mahāyāna’s inversion exploited a genuine canonical seed.',
    argueAndTeachPlaybook:
      'Compare Bhabra Edict, AN 8.8 (Uttara Sutta), and Adhyāśayasaṃcodana to trace how Buddhism navigated the tension between historical canon closure and ongoing revelation.',
    linkedConceptIds: ['asoka-bhabra-edict', 'mahapadesa-four-references'],
    linkedSuiteIds: ['prajnaparamita-mahayana', 'early-sectarianism'],
    primarySource: 'Aśoka, Bhabra Edict; AN 8.8 (Uttara Sutta); Adhyāśayasaṃcodana Sūtra',
    recallAnchor: 'Bhabra: Buddhavacana → Subhāsita | Mahāyāna (via AN 8.8 seed): Subhāsita → Buddhavacana.',
  },
];
