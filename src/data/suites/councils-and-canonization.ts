import type { PhilosophySuite } from '../../types/philosophy.ts';

const suite: PhilosophySuite = {
  id: 'councils-and-canonization',
  code: '04',
  title: 'Early Saṅgha, Councils & Hermeneutics',
  subtitle: 'Rājagaha–Pāṭaliputta Councils, Aśokan Missions, Bhāṇakas & Nītārtha Rules',
  group: 'Pre-Buddhism & Buddhavacana',
  guideWords: 'VINAYA — NĪTĀRTHA',
  summary:
    'This suite traces how the living oral teachings of Gotama Buddha were institutionalized into an enduring monastic polity, a multi-recension textual canon, and a self-regulating hermeneutical tradition across the first four centuries after the parinibbāna. Beginning with Vinaya jurisprudence—where the Pātimokkha, sīmā boundaries, and kammavācā consensus transform individual renunciants into a corporate Saṅgha—the trajectory moves through the First Council at Rājagaha (marked by the khuddānukhuddaka dilemma and Purāṇa’s principled dissent) and the Second Council at Vesālī (deciding the ten Vinaya indulgences by formal committee). It then confronts the contested Third Council at Pāṭaliputta, comparing Theravāda chronicle claims about Moggaliputta Tissa’s Vibhajjavāda purge and the Kathāvatthu with Emperor Aśoka’s own Prakrit epigraphy—especially the Bhabra Edict’s seven named texts and the Schism Edict—before examining oral bhāṇaka guilds, proto-Abhidharma mātikās, the Aluvihāra writing-down, Gāndhārī birch-bark scrolls, and the enduring interpretive canons of the Four Great References (Mahāpadesas), Four Reliances (Catuḥpratisaraṇa), and nītattha/neyyattha distinction.',
  primarySources: [
    'Vinaya Piṭaka, Cullavagga XI (Pañcasatikakkhandhaka — First Council at Rājagaha)',
    'Vinaya Piṭaka, Cullavagga XII (Sattasatikakkhandhaka — Second Council at Vesālī)',
    'Vinaya Piṭaka, Mahāvagga II & IX (Uposatha, Sīmā, and Kammavācā Jurisprudence)',
    'Vinaya Piṭaka, Cullavagga IV & VII (Adhikaraṇasamatha & Saṅghabheda)',
    'Dīgha Nikāya 16 (Mahāparinibbāna Sutta — Cattāro Mahāpadesā & Khuddānukhuddaka)',
    'Aṅguttara Nikāya 2.25 (Neyyattha Sutta — Definitive vs. Interpretable Discourses)',
    'Aṅguttara Nikāya 4.180 (Mahāpadesa Sutta — Four Great Authorities)',
    'Aśoka: Bhabra / Calcutta-Bairat Minor Rock Edict (Seven Canonical Texts)',
    'Aśoka: Schism Pillar Edicts (Kauśāmbī, Sāñcī, Sārnāth)',
    'Dīpavaṃsa & Mahāvaṃsa (Chs. 3–5, 12, 33 — Three Councils, Missions & Aluvihāra)',
    'Buddhaghosa, Samantapāsādikā (Bāhiranidāna — Historical Introduction to Vinaya)',
    'Nettippakaraṇa & Peṭakopadesa (Early Theravāda Hermeneutical Treatises)',
  ],
  etymologyLexicon: [
    {
      term: 'Vinaya',
      transliteration: 'विनय (Pāli / Skt.)',
      tradition: 'Early Buddhist Monastic Law',
      meaning:
        'Literally "leading out" or "removing" (defilements and misconduct); the corporate legal code, procedural acts, and disciplinary narratives governing the bhikkhu and bhikkhunī Saṅghas.',
      source: 'Vinaya Piṭaka, Suttavibhaṅga & Khandhaka; Samantapāsādikā I.19',
      contrastTerm: 'Dhamma (doctrinal/salvific teaching)',
      teachingCue:
        'Vinaya is not arbitrary etiquette; it is the institutional exoskeleton preserving the conditions for Dhamma realization across generations.',
    },
    {
      term: 'Saṅgīti',
      transliteration: 'सङ्गीति (Pāli / Skt.)',
      tradition: 'Early Buddhist Councils',
      meaning:
        'Literally "chanting together" or "communal recitation"; the standard canonical term for what modern historiography calls a Buddhist "council," emphasizing collective memory authentication rather than parliamentary voting.',
      source: 'DN 33 (Saṅgīti Sutta); Vinaya Cv XI–XII',
      contrastTerm: 'Vāda / Vivāda (doctrinal disputation)',
      teachingCue:
        'Translating saṅgīti merely as "council" hides its acoustic heart: orthodoxy in early Buddhism was verified by unison recitation.',
    },
    {
      term: 'Kammavācā',
      transliteration: 'कम्मवाचा (Pāli) / कर्मवाचना (Skt.)',
      tradition: 'Vinaya Jurisprudence',
      meaning:
        'Formal legal motion and proclamation read aloud before a validly constituted chapter within a sīmā boundary to enact ordination, probation, or dispute settlement.',
      source: 'Vinaya Mahāvagga I, IX; Cullavagga IV',
      contrastTerm: 'Pātimokkha (fortnightly rule recitation)',
      teachingCue:
        'A kammavācā requires unbroken procedural syntax, quorum, and unanimous consent (silent assent) or formal committee referral—one misstep invalidates the act.',
    },
    {
      term: 'Saṅghabheda',
      transliteration: 'सङ्घभेद (Pāli) / सङ्गभेद (Skt.)',
      tradition: 'Vinaya & Schism Law',
      meaning:
        'Formal schism of the monastic community, strictly defined as two rival factions holding separate uposatha or kammavācā proceedings inside the same boundary (sīmā) out of malice or false dharma.',
      source: 'Vinaya Cv VII.5; Pātimokkha Saṅghādisesa 10–11',
      contrastTerm: 'Nānāsaṃvāsa (separate communion across distinct sīmās)',
      teachingCue:
        'Doctrinal disagreement alone does not constitute saṅghabheda; schism is a territorial-liturgical rupture inside one sīmā.',
    },
    {
      term: 'Bhāṇaka',
      transliteration: 'भाणक (Pāli)',
      tradition: 'Oral Canon Preservation',
      meaning:
        'A specialized reciter or guild of reciters tasked with memorizing, rehearsing, and transmitting a specific division of the canon (e.g., Dīghabhāṇakā, Majjhimabhāṇakā, Jātakabhāṇakā).',
      source: 'Milindapañha 341; Sumaṅgalavilāsinī I.15; Sāñcī/Bhārhut inscriptions',
      contrastTerm: 'Potthaka-lekhana (manuscript writing)',
      teachingCue:
        'Because different bhāṇaka guilds specialized in different collections, their commentarial memories preserve illuminating disagreements over textual history.',
    },
    {
      term: 'Mātikā',
      transliteration: 'मातिका (Pāli) / मातृका (Skt.)',
      tradition: 'Proto-Abhidharma & Oral Scaffolding',
      meaning:
        'Literally "matrix" or "mother-list"; condensed numbered topical tables of dhammas and doctrinal categories used as mnemonic skeletons for oral suttas and later expanded into Abhidharma.',
      source: 'DN 33–34; MN 32 (Mahāgosiṅga); Dhammasaṅgaṇī Mātikā',
      contrastTerm: 'Niddesa / Vibhaṅga (extended analytical exposition)',
      teachingCue:
        'Think of a mātikā as the compressed index tree from which an oral preacher could expand a two-hour discourse—and out of which Abhidharma grew.',
    },
    {
      term: 'Nītattha / Neyyattha',
      transliteration: 'नीतत्थ / नेय्यत्थ (Pāli); नीतार्थ / नेयार्थ (Skt.)',
      tradition: 'Canonical Hermeneutics',
      meaning:
        'Respectively, a teaching whose meaning is already drawn out and definitive (nītattha) versus a teaching whose meaning still requires drawing out or contextual interpretation (neyyattha).',
      source: 'AN 2.25 (Neyyattha Sutta); Nettippakaraṇa; Manorathapūraṇī II.118',
      contrastTerm: 'Sammuti-sacca vs. Paramattha-sacca (Two Truths)',
      teachingCue:
        'All Buddhist schools agree on the nītārtha/neyārtha rule, yet they fiercely disagree on which sūtras belong in which column.',
    },
    {
      term: 'Mahāpadesa',
      transliteration: 'महापदेस (Pāli) / महापदेश (Skt.)',
      tradition: 'Canonical Authentication',
      meaning:
        '"Great Authority" or "Great Reference"; the four source-claims (Buddha, local Saṅgha, group of elders, single elder) whose authentic status must be tested against Sutta and Vinaya rather than personal prestige.',
      source: 'DN 16.4.7–11; AN 4.180; Vinaya Mahāvagga VI.40',
      contrastTerm: 'Āptavākya (unquestioned testimony of an authority)',
      teachingCue:
        'Early Buddhism subordinated charismatic lineage claims to textual coherence: even "I heard it from the Buddha" must pass Sutta-Vinaya cross-examination.',
    },
  ],
  progressionLadder: [
    {
      tier: 'Basic',
      focus: 'Foundational Narrative & Institutional Architecture',
      competency:
        'Identify the core institutions of early monastic governance (Pātimokkha, Uposatha, sīmā), the basic profiles of the First, Second, and Third Councils, Emperor Aśoka’s role, and the basic meaning of bhāṇaka oral transmission and nītattha vs. neyyattha.',
      diagnosticCheck:
        'Can you match Rājagaha, Vesālī, and Pāṭaliputta to their presiding elders, core crises, and canonical outcomes without confusing the ten Vinaya points with later sectarian theses?',
    },
    {
      tier: 'Intermediate',
      focus: 'Procedural Jurisprudence, Epigraphic Cross-Checks & Textual Genres',
      competency:
        'Explain kammavācā validity, distinguish saṅghabheda from nānāsaṃvāsa, analyze the khuddānukhuddaka dilemma and Purāṇa’s dissent, list key items from the dasavatthūni, and compare Aśoka’s Bhabra and Schism Edicts against chronicle narratives.',
      diagnosticCheck:
        'Can you explain why Purāṇa’s refusal at Rājagaha and Aśoka’s Bhabra Edict complicate the picture of a single sealed Tipiṭaka in 400–250 BCE?',
    },
    {
      tier: 'Advanced',
      focus: 'Historiographical Tension, Stratigraphy & Hermeneutic Machinery',
      competency:
        'Evaluate why northern Sanskrit-Chinese canons omit the Third Council, reconstruct how mātikās and navaṅga schemas evolved into Piṭakas, compare Pāli Nikāyas with Chinese Āgamas and Gāndhārī birch-bark finds, and apply the Four Mahāpadesas and Four Reliances.',
      diagnosticCheck:
        'Can you adjudicate a dispute over an unattested sutta claim using the Mahāpadesa protocol while distinguishing Vibhajjavāda as an analytic method from a sectarian brand?',
    },
    {
      tier: 'Expert',
      focus: 'Critical Canon-Formation Theory & Cross-Tradition Polemics',
      competency:
        'Synthesize philological, epigraphic, and Vinaya-legal evidence to critique anachronisms in traditional council chronicles, trace how Pāli vs. Mahāyāna schools invert nītārtha/neyārtha classifications, and connect early sandhāya-bhāṣita to Nettippakaraṇa and later hermeneutics.',
      diagnosticCheck:
        'Can you defend a nuanced thesis on the historical historicity of the Pāṭaliputta Council and explain how both Theravāda and Madhyamaka weaponize AN 2.25 / Catuḥpratisaraṇa against Abhidharma adversaries?',
    },
  ],
  coreConcepts: [
    {
      id: 'patimokkha-uposatha',
      name: 'Pātimokkha & Fortnightly Uposatha',
      tier: 'Basic',
      subfield: 'vinaya-jurisprudence',
      definition:
        'The Pātimokkha (227 rules for bhikkhus in Theravāda; varying slightly in other Vinayas) is the core monastic penal and training code recited every lunar fortnight (uposatha) by all fully ordained monastics residing within a single sīmā boundary.',
      intuitiveAnalogy:
        'Like an aviation pre-flight safety audit combined with a constitutional renewal: the entire community gathers fortnightly to ask aloud whether any rule has been breached, restoring transparency before proceeding.',
      mechanism:
        'Before recitation begins, every monk inside the sīmā must be present or send proxy consent (chanda) and declaration of purity (pārisuddhi). Minor offenses must be confessed beforehand; silence during recitation signifies purity, binding the assembly in samānasaṃvāsa (shared communion).',
      nuanceAndEdgeCases:
        'Pātimokkha recitation is strictly valid only among monastics who share the same communion and have no unresolved pārājika (defeat) offense. Notably, Aśoka’s Third Council crisis is framed precisely as a seven-year suspension of the uposatha because pure bhikkhus refused communion with unordained infiltrators.',
      argueAndTeachPlaybook:
        'Point out that the Buddha reportedly replaced personal charismatic authority with Dhamma-Vinaya (DN 16), and Uposatha is the fortnightly engine that makes "Dhamma-Vinaya as Teacher" operationally real.',
      linkedConceptIds: ['sima-and-kammavaca', 'sanghabheda-vs-nanasamvasa'],
      linkedSuiteIds: ['buddhavacana-nikayas', 'early-buddhist-praxis'],
      primarySource: 'Vinaya Piṭaka, Mahāvagga II (Uposathakkhandhaka); Suttavibhaṅga',
      recallAnchor: 'Fortnight + Sīmā + Pātimokkha recital = the liturgical heartbeat of Saṅgha unity.',
    },
    {
      id: 'sima-and-kammavaca',
      name: 'Sīmā Boundaries & Kammavācā Consensus',
      tier: 'Intermediate',
      subfield: 'vinaya-jurisprudence',
      definition:
        'A sīmā is a formally demarcated monastic legal territory within which all resident bhikkhus form a single jurisdictional unit, and kammavācā is the standardized ritual-legal formula by which that unit executes binding acts (saṅghakamma).',
      intuitiveAnalogy:
        'Just as a municipal charter defines city limits and quorum rules so that ordinances carry legal force, a sīmā defines who counts toward quorum and a kammavācā ensures no act passes by informal clique.',
      mechanism:
        'A valid saṅghakamma requires four conditions: a proper matter (vatthu), a properly demarcated sīmā, full presence (or proxy chanda where permitted) of the assembly (samagga), and flawless recitation of the ñatti (motion) followed by one or three proclamations (ñattidutiya / ñatticatuttha kamma).',
      nuanceAndEdgeCases:
        'At Vesālī, the Vajjiputtaka monks’ fourth and fifth points (āvāsakappa and anumatikappa) directly attacked this architecture by holding separate uposathas inside one sīmā and seeking retroactive consent after an incomplete kammavācā—threats that would have dismantled corporate quorum.',
      argueAndTeachPlaybook:
        'Show students how early Buddhist monasticism invented a non-monarchical republic of law: no abbot holds veto power over a valid kammavācā, yet even a single unexcused absentee inside the sīmā renders the act vagga (incomplete/invalid).',
      linkedConceptIds: ['patimokkha-uposatha', 'dasavatthuni-ten-points'],
      linkedSuiteIds: ['early-sectarianism'],
      primarySource: 'Vinaya Piṭaka, Mahāvagga II.6–12 & IX (Campeyyakkhandhaka)',
      recallAnchor: 'No sīmā, no quorum; no flawless kammavācā, no valid ordination or legal act.',
    },
    {
      id: 'sanghabheda-vs-nanasamvasa',
      name: 'Saṅghabheda (Schism) vs. Nānāsaṃvāsa (Separate Communion)',
      tier: 'Advanced',
      subfield: 'vinaya-jurisprudence',
      definition:
        'Saṅghabheda is the grave offense (one of the five ānantariya crimes if done maliciously) of splitting a united Saṅgha into rival factions conducting separate uposathas within the same sīmā, whereas nānāsaṃvāsa is lawful non-intercommunion across distinct Vinaya lineages or boundaries.',
      intuitiveAnalogy:
        'Saṅghabheda is like two rival governments claiming tax authority inside the exact same capital building; nānāsaṃvāsa is like two neighboring jurisdictions recognizing separate courts without civil war.',
      mechanism:
        'Under Cullavagga VII.5, saṅghabheda requires at least four monks on each side inside one sīmā intentionally holding separate saṅghakammas over one of eighteen schismatic grounds. By contrast, when monks simply differ on lineage ordinations across separate sīmās without invalidating each other’s moral standing, they are nānāsaṃvāsa ("of different communion"), not schismatics.',
      nuanceAndEdgeCases:
        'This legal precision solves a huge historical puzzle: why could eighteen Nikāya schools coexist peacefully in Indian monasteries like Nālandā (as Xuanzang and Yijing observed)? Because separate ordination lineages constituted nānāsaṃvāsa, not sinful saṅghabheda.',
      argueAndTeachPlaybook:
        'Correct the widespread misconception that "schism" in Buddhism meant holding a different metaphysical theory; in Vinaya law, schism is strictly a breakdown of shared liturgical jurisdiction inside one sīmā.',
      linkedConceptIds: ['sima-and-kammavaca', 'asoka-schism-edict'],
      linkedSuiteIds: ['early-sectarianism'],
      primarySource: 'Vinaya Piṭaka, Cullavagga VII.5; Pātimokkha Saṅghādisesa 10–11',
      recallAnchor: 'Schism = rival uposatha inside ONE sīmā; separate Nikāyas = nānāsaṃvāsa.',
    },
    {
      id: 'rajagaha-first-council',
      name: 'First Council at Rājagaha (Paṭhamasaṅgīti)',
      tier: 'Basic',
      subfield: 'first-council-rajagaha',
      definition:
        'The foundational assembly of 500 arahants convened at Sattapaṇṇi Cave near Rājagaha during the first rains-retreat after the Buddha’s parinibbāna, led by Mahākassapa with Upāli reciting the Vinaya and Ānanda reciting the Suttas.',
      intuitiveAnalogy:
        'An emergency constitutional convention called immediately after the founder’s death to lock in an authoritative oral record before regional memories could drift.',
      mechanism:
        'Trigger: Subhadda’s remark at Kusinārā celebrating freedom from the Buddha’s discipline. Mahākassapa secures Ajātasattu’s patronage, selects 499 arahants plus Ānanda (who attains arahantship the night before), and establishes the sequence: Vinaya first (Upāli) because discipline is the lifespan of the teaching, followed by Dhamma (Ānanda).',
      nuanceAndEdgeCases:
        'Cullavagga XI never mentions the Abhidhamma Piṭaka being recited at Rājagaha—only Vinaya and Dhamma—whereas later Theravāda commentaries (Samantapāsādikā) retroactively fold Abhidhamma into Ānanda’s or Sāriputta’s lineage. Modern scholars view Cv XI as a legendary-institutional memory built on real early redactional activity.',
      argueAndTeachPlaybook:
        'Emphasize why Vinaya precedes Sutta at Rājagaha: without behavioral and procedural boundaries, doctrinal memory has no institutional container.',
      linkedConceptIds: ['khuddanukhuddaka-dilemma', 'purana-dissent'],
      linkedSuiteIds: ['buddhavacana-nikayas'],
      primarySource: 'Vinaya Piṭaka, Cullavagga XI.1; Samantapāsādikā I.4–33',
      recallAnchor: 'Sattapaṇṇi Cave, 500 arahants, Mahākassapa presiding, Upāli (Vinaya) + Ānanda (Dhamma).',
    },
    {
      id: 'khuddanukhuddaka-dilemma',
      name: 'The Khuddānukhuddaka Dilemma & Ānanda’s Five Faults',
      tier: 'Intermediate',
      subfield: 'first-council-rajagaha',
      definition:
        'The canonical crisis in which the dying Buddha permitted the Saṅgha to abolish "lesser and minor rules" (khuddānukhuddakāni sikkhāpadāni), yet Ānanda omitted to ask which rules qualified, prompting Mahākassapa’s conservative freeze on all rules.',
      intuitiveAnalogy:
        'A founder’s will allows heirs to discard "minor bylaws," but nobody wrote down which bylaws are minor—so the executors keep every single clause to avoid legitimizing selective disobedience.',
      mechanism:
        'When the elders disagree wildly at Rājagaha—some claiming only Pārājika is major, others drawing the line after Saṅghādisesa, Aniyata, Nissaggiya, or Pācittiya—Mahākassapa proposes retaining every established rule (apannattaṃ na paññāpetabbaṃ, paññattaṃ na samucchinditabbaṃ) lest laypeople mock monks for discarding discipline while the Master’s pyre is scarcely cold.',
      nuanceAndEdgeCases:
        'Alongside this failure, Ānanda was charged with four other dukkaṭa faults (stepping on the Buddha’s rainy robe, letting women weep on his corpse, failing to ask him to live an āyukappa, and championing bhikkhunī ordination). Ānanda’s reply—"I see no fault in these, yet out of faith in the elders I confess them"—models humble institutional deference over egoic defensiveness.',
      argueAndTeachPlaybook:
        'Use this episode to show that Vinaya conservatism was a deliberate political-pastoral decision at Rājagaha, NOT a claim that the Buddha himself forbade future adaptation.',
      linkedConceptIds: ['rajagaha-first-council', 'purana-dissent'],
      linkedSuiteIds: ['early-buddhist-praxis'],
      primarySource: 'DN 16.6.3; Vinaya Piṭaka, Cullavagga XI.1.9–10',
      recallAnchor: 'Undefined "minor rules" → elders split on boundaries → Mahākassapa freezes the entire code.',
    },
    {
      id: 'purana-dissent',
      name: 'Purāṇa of Dakkhiṇāgiri’s Principled Dissent',
      tier: 'Intermediate',
      subfield: 'first-council-rajagaha',
      definition:
        'The recorded refusal of the elder Purāṇa (arriving late at Rājagaha with 500 monks) to substitute the council’s newly standardized recension for what he himself had directly heard and memorized from the Buddha.',
      intuitiveAnalogy:
        'An independent eyewitness respectfully congratulates the official commission on its thorough report while declining to overwrite his own direct notes.',
      mechanism:
        'When invited to endorse the council’s Dhamma and Vinaya, Purāṇa replies: "Well chanted by the elders are the Dhamma and Vinaya; nevertheless, as I myself heard and received it in the presence of the Blessed One, just so will I hold it" (yathā mayā bhagavato sammukhā sutaṃ sammukhā paṭiggahitaṃ, tath’ev’āhaṃ dhāressāmīti).',
      nuanceAndEdgeCases:
        'Northern Vinayas (Mahīśāsaka, Dharmaguptaka) sharpen this tension by listing specific dietary/Vinaya items Purāṇa remembered differently—and yet Cullavagga XI leaves his dissent standing without condemning him as a schismatic! This proves the First Council could not impose universal textual uniformity across India.',
      argueAndTeachPlaybook:
        'Cite Purāṇa whenever someone claims the First Council created a monolithic closed canon; the Theravāda Vinaya itself preserves the memory of legitimate plural oral traditions.',
      linkedConceptIds: ['rajagaha-first-council', 'bhanaka-oral-guilds'],
      linkedSuiteIds: ['early-sectarianism'],
      primarySource: 'Vinaya Piṭaka, Cullavagga XI.1.11',
      recallAnchor: '"Well chanted by the elders—yet I will hold what I myself heard from the Buddha."',
    },
    {
      id: 'dasavatthuni-ten-points',
      name: 'Second Council at Vesālī & the Dasavatthūni (Ten Points)',
      tier: 'Basic',
      subfield: 'second-council-vesali',
      definition:
        'Convened a century after the parinibbāna at Vālikārāma in Vesālī to adjudicate ten Vinaya relaxations (dasavatthūni)—most explosively the acceptance of gold and silver—practiced by the Vajjiputtaka monks.',
      intuitiveAnalogy:
        'A supreme judicial panel reviewing ten local exemptions—from keeping spare salt in a horn to accepting cash donations—and striking all ten down as unconstitutional under the original code.',
      mechanism:
        'After Yasa Kākaṇḍakaputta rejects the Vajjiputtakas’ silver collection and rallies western elders (Revata, Sambhūta Sāṇavāsī, and the ancient Sabbakāmī), an eight-member ubbāhikā committee (four eastern, four western elders) examines each point against Suttavibhaṅga rules—salt in a horn, two-finger shadow after noon, second meal in another village, duplicate uposatha in one sīmā, retroactive consent, precedent-following, unchurned milk, unfermented toddy, borderless mat, and gold/silver—and declares all ten unlawful.',
      nuanceAndEdgeCases:
        'Historically, the Vesālī council was strictly a Vinaya dispute, NOT the origin of the Sthavira–Mahāsāṃghika split: the Mahāsāṃghika Vinaya itself condemns the ten points (especially gold and silver)! Conflating Vesālī with Mahādeva’s doctrinal five points is a classic historiographical error.',
      argueAndTeachPlaybook:
        'Group the ten points by theme (food/time, boundary/quorum, precedent, money) so learners master them structurally rather than by brute rote.',
      linkedConceptIds: ['sima-and-kammavaca', 'pataliputta-third-council'],
      linkedSuiteIds: ['early-sectarianism'],
      primarySource: 'Vinaya Piṭaka, Cullavagga XII (Sattasatikakkhandhaka)',
      recallAnchor: '100 years post-parinibbāna, Vesālī, 700 monks, 8-elder ubbāhikā, 10 Vinaya points rejected.',
    },
    {
      id: 'pataliputta-third-council',
      name: 'Third Council at Pāṭaliputta & Vibhajjavāda',
      tier: 'Intermediate',
      subfield: 'third-council-pataliputta',
      definition:
        'According to Sri Lankan Pāli chronicles, an assembly of 1,000 arahants convened under Aśoka’s patronage and presided over by Moggaliputta Tissa to purge non-Buddhist infiltrators, affirm Vibhajjavāda ("doctrine of analysis") as authentic teaching, and compile the Kathāvatthu.',
      intuitiveAnalogy:
        'A royal-backed doctrinal audit where Moggaliputta Tissa tests clergy not by sectarian loyalty oaths, but by whether they analyze phenomena critically rather than falling into eternalism or annihilationism.',
      mechanism:
        'After corrupt wealth drew non-Buddhist ascetics (titthiyā) into monastic robes and halted uposatha at Asokārāma for seven years, Moggaliputta Tissa advises Aśoka to interview monks on the Buddha’s teaching. Those answering "eternalist" (sassatavāda) or "annihilationist" (ucchedavāda) are expelled; those answering "Vibhajjavāda" are retained, the Tipiṭaka is recited, and Moggaliputta delivers the Kathāvatthu.',
      nuanceAndEdgeCases:
        'Crucial critical check: no northern Sanskrit, Tibetan, or Chinese tradition mentions this Third Council or Moggaliputta Tissa, and Aśoka’s own Schism Edict never names Vibhajjavāda or Kathāvatthu. Scholars therefore treat the Pāṭaliputta narrative as a later Theravāda/Vibhajjavāda regional-sectarian consolidation layered onto historical Aśokan monastic policing.',
      argueAndTeachPlaybook:
        'Separate two meanings of Vibhajjavāda: in the Nikāyas it denotes the Buddha’s analytical method (MN 99); in the post-Aśokan chronicle it becomes the self-designation of the Theravāda parent lineage.',
      linkedConceptIds: ['asoka-schism-edict', 'asokan-dhammaduta-missions'],
      linkedSuiteIds: ['early-sectarianism', 'theravada-abhidhamma'],
      primarySource: 'Dīpavaṃsa 7; Mahāvaṃsa 5; Samantapāsādikā I.53–61; Kathāvatthu',
      recallAnchor: 'Pāṭaliputta + Moggaliputta Tissa + Vibhajjavāda + Kathāvatthu—absent in northern canons!',
    },
    {
      id: 'asoka-bhabra-edict',
      name: 'Aśoka’s Bhabra (Calcutta-Bairat) Edict & Seven Named Texts',
      tier: 'Intermediate',
      subfield: 'asokan-epigraphy-missions',
      definition:
        'A unique Prakrit inscription addressed directly to the Māgadha Saṅgha in which Emperor Aśoka professes faith in the Triple Gem, declares all well-spoken words of the Buddha authoritative, and recommends seven specific Dharma texts for study.',
      intuitiveAnalogy:
        'A third-century BCE archaeological time capsule giving us the earliest datable reading list of named Buddhist scriptures etched directly in stone.',
      mechanism:
        'Unlike his public rock edicts on civic Dharma, Aśoka here writes as an upāsaka to monastics, naming: Vinayasamukase, Aliyavasāni (Ariyavaṃsa), Anāgatabhayāni, Munigāthā (Muni Sutta), Moneyyasūte, Upatisapasine, and Lāghulovāde (Rāhulovāda on falsehood).',
      nuanceAndEdgeCases:
        'Because the titles use older Prakrit forms (e.g., Lāghulovāde with l/r shift, Upatisapasine, and the still-debated Vinayasamukase), the Bhabra Edict proves that recognizable early sutta units circulated in Magadha by ~250 BCE—yet notably mentions neither a closed "Tipiṭaka" nor any Abhidharma book.',
      argueAndTeachPlaybook:
        'Highlight the contrast between Bhabra’s "all spoken by the Buddha is well spoken" (subhāsite) and the later Mahāyāna inversion "whatever is well spoken is the word of the Buddha."',
      linkedConceptIds: ['asoka-schism-edict', 'bhanaka-oral-guilds'],
      linkedSuiteIds: ['buddhavacana-nikayas'],
      primarySource: 'Aśoka, Bhabra / Calcutta-Bairat Minor Rock Edict (c. 258–250 BCE)',
      recallAnchor: 'Bhabra Edict = 7 named suttas on stone, proving c. 250 BCE sutta circulation before written Tipiṭaka.',
    },
    {
      id: 'bhanaka-oral-guilds',
      name: 'Bhāṇaka Guilds, Mātikās & Oral Stratigraphy',
      tier: 'Intermediate',
      subfield: 'oral-transmission-stratigraphy',
      definition:
        'The decentralized system of specialized reciter guilds (bhāṇakas) and mnemonic topical matrices (mātikās) that transmitted, structured, and slowly stratified the early Buddhist canon centuries before writing.',
      intuitiveAnalogy:
        'Like specialized departments in an oral university: one guild guarded the Long Discourses, another the Middle, another the Jātakas, cross-checking one another via shared index tables (mātikās).',
      mechanism:
        'Contrary to solo Homeric improvisation, bhāṇaka transmission relied on communal chanting (saṅgīti), rigid pericope formulas, peyyāla abbreviation loops, and numbered mātikā grids (as in DN 33 Saṅgīti Sutta) that guaranteed high structural stability while allowing sectarian arrangement differences.',
      nuanceAndEdgeCases:
        'Buddhaghosa preserves telling disagreements between Dīghabhāṇakas and Majjhimabhāṇakas (e.g., whether Khuddaka texts like Buddhavaṃsa were recited at Rājagaha, or whether Prince Siddhattha saw all four sights on one day or four separate days)—proving oral guilds maintained independent memory tracks until the 1st-century BCE Aluvihāra writing-down.',
      argueAndTeachPlaybook:
        'Compare Pāli Nikāyas with Chinese Āgamas and Gāndhārī Kharoṣṭhī scrolls to show students how philologists separate a common pre-Aśokan core from later bhāṇaka/sectarian layers.',
      linkedConceptIds: ['asoka-bhabra-edict', 'mahapadesa-four-references'],
      linkedSuiteIds: ['buddhavacana-nikayas', 'theravada-abhidhamma'],
      primarySource: 'Sumaṅgalavilāsinī I.15; Mahāvaṃsa 33.100–101; DN 33–34',
      recallAnchor: 'Bhāṇakas = guild memory; Mātikās = mnemonic seeds of Abhidharma; Aluvihāra = 1st c. BCE ink.',
    },
    {
      id: 'nitattha-neyyattha-criterion',
      name: 'Nītattha vs. Neyyattha & Canonical Hermeneutics',
      tier: 'Advanced',
      subfield: 'canonical-hermeneutics',
      definition:
        'The foundational Buddhist hermeneutical distinction (AN 2.25) between discourses of definitive, already-unpacked meaning (nītattha) and discourses of provisional, context-dependent meaning requiring interpretation (neyyattha), alongside the Four Great References (Mahāpadesas) and Four Reliances (Catuḥpratisaraṇa).',
      intuitiveAnalogy:
        'Reading a legal code alongside everyday idioms: "a person exists" is ordinary shorthand (neyyattha) that must be unpacked into changing aggregates (nītattha), never mistaken for an ultimate metaphysical substance.',
      mechanism:
        'AN 2.25 warns that two fools slander the Tathāgata: one who treats a neyyattha text as nītattha, and one who treats a nītattha text as neyyattha. Paired with the Mahāpadesas (test every claim against Sutta and Vinaya) and the Four Reliances (rely on dharma not person, meaning not letter, definitive not provisional, wisdom not discursive consciousness), the canon builds its own internal error-correction engine.',
      nuanceAndEdgeCases:
        'While Theravāda commentaries classify conventional person-talk (puggala, satta) as neyyattha and anattā/aggregates as nītattha, Mahāyāna sūtras (Akṣayamatinirdeśa, Saṃdhinirmocana) invert the target: Abhidharma emptiness-free dharmas become neyārtha, and emptiness or mind-only becomes nītārtha.',
      argueAndTeachPlaybook:
        'Show how AN 2.25 is the shared constitutional battleground of Buddhist philosophy: every major school accepts the distinction, then uses it to demote its rivals’ proof-texts.',
      linkedConceptIds: ['bhanaka-oral-guilds', 'pataliputta-third-council'],
      linkedSuiteIds: ['nagarjuna-madhyamaka', 'early-sectarianism'],
      primarySource: 'AN 2.25 (Neyyattha Sutta); DN 16.4.7–11; Mahāvyutpatti 1545–1549',
      recallAnchor: 'AN 2.25: confuse nītattha with neyyattha and you misrepresent the Buddha.',
    },
  ],
  conceptualChains: [
    {
      id: 'charisma-to-corporate-law',
      title: 'From Living Teacher to Corporate Vinaya Polity',
      subfield: 'vinaya-jurisprudence',
      arcSummary:
        'Traces how the Buddha’s refusal to appoint a human successor shifted authority onto Dhamma-Vinaya, requiring territorial sīmās, fortnightly Pātimokkha audits, and unanimous kammavācā procedures.',
      synthesisTakeaway:
        'Monastic continuity did not depend on papal succession; it depended on a decentralized legal protocol reproducible in any village sīmā.',
      linkedConceptIds: ['patimokkha-uposatha', 'sima-and-kammavaca', 'sanghabheda-vs-nanasamvasa'],
      steps: [
        {
          stepNumber: 1,
          label: 'Rejection of Personal Succession',
          thinkerOrText: 'Dīgha Nikāya 16 (Mahāparinibbāna Sutta 6.1)',
          claim: 'After my passing, the Dhamma and Vinaya I have taught and laid down shall be your Teacher.',
          transitionWhy: 'Leaving no single human monarch creates an urgent governance problem: who enforces discipline when disputes arise?',
        },
        {
          stepNumber: 2,
          label: 'Territorial Jurisdiction via Sīmā',
          thinkerOrText: 'Vinaya Mahāvagga II.6–12',
          claim: 'All fully ordained monastics residing within a bounded sīmā form one autonomous assembly (samagga saṅgha).',
          transitionWhy: 'Defining a bounded assembly makes total attendance verifiable rather than endlessly indeterminate.',
        },
        {
          stepNumber: 3,
          label: 'Fortnightly Pātimokkha Self-Audit',
          thinkerOrText: 'Vinaya Mahāvagga II (Uposathakkhandhaka)',
          claim: 'Every fortnight, the assembly confesses prior offenses and recites the Pātimokkha in unanimous silence.',
          transitionWhy: 'Routine liturgical transparency turns abstract moral rules into lived communal accountability.',
        },
        {
          stepNumber: 4,
          label: 'Kammavācā & Schism Thresholds',
          thinkerOrText: 'Vinaya Mahāvagga IX & Cullavagga VII.5',
          claim: 'Binding acts require exact motion-and-proclamation syntax; splitting the uposatha inside one sīmā constitutes saṅghabheda.',
          transitionWhy: 'By pinning schism to liturgical rupture inside one sīmā, the Saṅgha accommodates geographical growth and regional lineages (nānāsaṃvāsa).',
        },
      ],
    },
    {
      id: 'council-trajectory-rajagaha-to-pataliputta',
      title: 'Three Councils: From Preservation to Purification',
      subfield: 'third-council-pataliputta',
      arcSummary:
        'Maps the institutional evolution across Rājagaha, Vesālī, and Pāṭaliputta as the Saṅgha confronts first the loss of the Founder, then disciplinary laxity, and finally imperial patronage and ideological infiltration.',
      synthesisTakeaway:
        'Each council responds to a distinct existential threat: memory drift (Rājagaha), economic/disciplinary erosion (Vesālī), and state-induced corruption and doctrinal pluralism (Pāṭaliputta).',
      linkedConceptIds: ['rajagaha-first-council', 'dasavatthuni-ten-points', 'pataliputta-third-council'],
      steps: [
        {
          stepNumber: 1,
          label: 'Rājagaha: Memory Stabilization & Conservative Freeze',
          thinkerOrText: 'Cullavagga XI (Pañcasatikakkhandhaka)',
          claim: 'Triggered by Subhadda’s irreverence, Mahākassapa has Upāli and Ānanda rehearse Vinaya and Dhamma while refusing to abolish undefined minor rules.',
          transitionWhy: 'Fixing an oral baseline prevents immediate fragmentation, yet Purāṇa’s dissent shows regional lineages still resist total centralization.',
        },
        {
          stepNumber: 2,
          label: 'Vesālī: Judicial Rejection of Ten Relaxations',
          thinkerOrText: 'Cullavagga XII (Sattasatikakkhandhaka)',
          claim: 'A century later, an 8-elder ubbāhikā committee rejects the Vajjiputtakas’ ten points—especially cash donations—by strict precedent from Suttavibhaṅga.',
          transitionWhy: 'The Vesālī procedure establishes how cross-regional elders arbitrate disciplinary drift without invoking a single pontiff.',
        },
        {
          stepNumber: 3,
          label: 'Pāṭaliputta: Imperial Patronage Crisis & Vibhajjavāda Purge',
          thinkerOrText: 'Dīpavaṃsa 7; Mahāvaṃsa 5; Samantapāsādikā',
          claim: 'Under Aśoka, material wealth draws heretics into robes; Moggaliputta Tissa restores uposatha by testing monks with the Vibhajjavāda criterion and compiling Kathāvatthu.',
          transitionWhy: 'Disciplinary defense now expands into explicit doctrinal-philosophical demarcation—though regional chronicles diverge on whether this council was pan-Buddhist.',
        },
        {
          stepNumber: 4,
          label: 'Dhammadūta Missions & Aluvihāra Inscription',
          thinkerOrText: 'Mahāvaṃsa 12 & 33',
          claim: 'Post-council missions carry localized Tipiṭaka recensions from Gandhāra to Laṅkā, where famine and schism later compel written preservation at Aluvihāra.',
          transitionWhy: 'Geographic dispersion plus regional council memories explain why Pāli, Gāndhārī, and Chinese canons share a deep core while diverging in frame and Abhidharma.',
        },
      ],
    },
    {
      id: 'oral-matrix-to-hermeneutics',
      title: 'From Spoken Sutta to Mātikā, Written Canon & Hermeneutic Rules',
      subfield: 'canonical-hermeneutics',
      arcSummary:
        'Explains how an unwritten teaching evolved internal mnemonic scaffolds, passed into competing regional manuscripts, and required explicit interpretive rules to adjudicate authenticity.',
      synthesisTakeaway:
        'Canonization in Buddhism was never a single council decree; it was an interlocking system of guild recitation, summary matrices, source-verification protocols, and semantic stratification.',
      linkedConceptIds: ['bhanaka-oral-guilds', 'asoka-bhabra-edict', 'nitattha-neyyattha-criterion'],
      steps: [
        {
          stepNumber: 1,
          label: 'Navaṅga & Collective Chant',
          thinkerOrText: 'MN 22; DN 33 (Saṅgīti Sutta)',
          claim: 'Early teachings circulate in nine literary genres (navaṅga) stabilized by communal recitation and numbered mātikā lists.',
          transitionWhy: 'As discourse volume grows beyond any single monk’s capacity, labor must be divided across specialized guilds.',
        },
        {
          stepNumber: 2,
          label: 'Bhāṇaka Guild Specialization & Aśokan Witness',
          thinkerOrText: 'Bhabra Edict; Sumaṅgalavilāsinī I.15',
          claim: 'Bhāṇaka lineages guard distinct collections; by c. 250 BCE, Aśoka cites seven named texts on stone in Magadha.',
          transitionWhy: 'Divergent bhāṇaka versions and new scholastic compositions force the community to articulate explicit tests for authentic buddhavacana.',
        },
        {
          stepNumber: 3,
          label: 'Four Mahāpadesas as Coherence Gatekeeper',
          thinkerOrText: 'DN 16.4.7–11 & AN 4.180',
          claim: 'Any claimed saying—even attributed directly to the Buddha—must be laid alongside existing Sutta and Vinaya before acceptance.',
          transitionWhy: 'Once a text passes authenticity checks, interpreters still face contradictions between conventional and ultimate statements.',
        },
        {
          stepNumber: 4,
          label: 'Nītattha/Neyyattha & Four Reliances',
          thinkerOrText: 'AN 2.25; Nettippakaraṇa; Catuḥpratisaraṇa',
          claim: 'Interpreters distinguish definitive (nītattha) from interpretable (neyyattha) passages, privileging meaning over letter and wisdom over discursive thought.',
          transitionWhy: 'This hermeneutic toolkit equips both Theravāda Abhidhamma and later Mahāyāna dialecticians to synthesize an ever-expanding scriptural corpus.',
        },
      ],
    },
  ],
  argumentReconstructions: [
    {
      id: 'mahakassapa-anti-repeal-argument',
      title: 'Mahākassapa’s Argument Against Repealing Minor Rules',
      subfield: 'first-council-rajagaha',
      proponent: 'Mahākassapa (Cullavagga XI.1.9)',
      sourceWork: 'Vinaya Piṭaka, Cullavagga XI.1.9',
      premises: [
        'P1: The Buddha permitted the Saṅgha to abolish "lesser and minor rules" (khuddānukhuddakāni sikkhāpadāni), yet left no consensus definition of which rules fall into that class.',
        'P2: The elders at Rājagaha disagree sharply over the boundary (ranging from everything below Pārājika to everything below Pāṭidesanīya).',
        'P3: Lay householders already observe monastic conduct closely and would accuse the Saṅgha of relaxing discipline immediately after the Buddha’s parinibbāna if rules were publicly dropped.',
      ],
      bridgeRule:
        'Under institutional indeterminacy, preserving an undisputed baseline prevents both internal schism over boundaries and catastrophic loss of lay moral confidence.',
      conclusion:
        'Therefore, the Saṅgha should neither enact new rules not laid down by the Buddha nor abolish any rule already laid down, training strictly in all existing precepts.',
      steelmanVersion:
        'Even recognizing that the Buddha intended flexibility, exercising a discretionary repeal power without an agreed rule-of-recognition would shatter corporate legitimacy at the exact fragile moment of founder-transition.',
      classicObjection:
        'Did Mahākassapa effectively nullify an explicit dying permission of the Buddha (DN 16.6.3), turning provisional monastic regulations into rigid absolutes?',
      counterReply:
        'Cullavagga XI frames Mahākassapa’s motion as a unanimous kammavācā of the 500 elders exercising their own permitted discretion ("if the Saṅgha wishes"): choosing not to exercise an option is legally consistent with having the option.',
      seminarDebateMove:
        'Ask whether a later Saṅgha could still invoke DN 16.6.3 today, or whether Rājagaha created a binding precedent of non-repeal.',
      teachingAnalogy:
        'Like a constitutional convention inheriting an ambiguous amendment clause and voting unanimously to keep the original text intact rather than risk opening Pandora’s box on day one.',
    },
    {
      id: 'mahapadesa-coherence-argument',
      title: 'The Mahāpadesa Argument: Textual Coherence Over Charismatic Attribution',
      subfield: 'canonical-hermeneutics',
      proponent: 'Gotama Buddha (Mahāparinibbāna Sutta / AN 4.180)',
      sourceWork: 'DN 16.4.7–11; AN 4.180',
      premises: [
        'P1: A monk may claim a teaching comes directly from the Buddha, an official Saṅgha, a group of learned elders, or a single eminent specialist.',
        'P2: Human memory, lineage pride, and charismatic authority are all fallible; therefore neither blind acceptance (abhinandana) nor knee-jerk dismissal (paṭikkosana) is epistemically justified.',
        'P3: An authentic teaching must cohere with the established baseline of Sutta and Vinaya (sutte otāretabbāni, vinaye sandassetabbāni).',
      ],
      bridgeRule:
        'Epistemic legitimacy in buddhavacana transmission is determined by structural consistency with core doctrine and discipline, not by pedigree claims alone.',
      conclusion:
        'Therefore, any novel claim—regardless of its prestigious chain of transmission—must be accepted if and only if it harmonizes with Sutta and Vinaya, and rejected if it diverges.',
      steelmanVersion:
        'The Mahāpadesas convert scriptural authentication from an uncheckable appeal to speaker credentials into a public, repeatable intertextual test accessible to the entire community.',
      classicObjection:
        'Circularity objection: doesn’t testing a new sutta against "the Sutta" presuppose we already possess an uncorrupted Sutta standard—and what if rival schools hold different baseline Suttas?',
      counterReply:
        'Early Buddhism treats the Sutta-Vinaya baseline as a dense web of mutually reinforcing core patterns (Four Noble Truths, paṭiccasamuppāda, three marks, core sila) rather than a single vulnerable axiom; later Abhidharma/Mahāyāna debates then shift toward philosophical coherence (dharmatā) when collections expand.',
      seminarDebateMove:
        'Compare the Buddhist Mahāpadesas with Vedic śruti/apauruṣeyatva: Buddhism demotes pedigree in favor of doctrinal coherence, yet still requires an anchor corpus.',
      teachingAnalogy:
        'Like verifying an alleged newly discovered Mozart manuscript not merely by the dealer’s certificate of provenance, but by harmony, counterpoint, and compositional syntax.',
    },
    {
      id: 'historiographical-third-council-argument',
      title: 'Critical Historiography of the Pāṭaliputta Council & Aśokan Epigraphy',
      subfield: 'third-council-pataliputta',
      proponent: 'Modern Historical-Philological Scholarship (e.g., Bechert, Norman, Gombrich)',
      sourceWork: 'Aśokan Schism Edict vs. Dīpavaṃsa 7 / Mahāvaṃsa 5 / Samantapāsādikā',
      premises: [
        'P1: Contemporary Aśokan stone edicts (Kauśāmbī, Sāñcī, Sārnāth Schism Edict; Bhabra Edict) are primary third-century BCE evidence, whereas the Pāli chronicles were composed in Sri Lanka 600–800 years later.',
        'P2: Aśoka’s Schism Edict orders civil officials (mahāmātras) to expel schismatics in white robes, yet mentions neither Moggaliputta Tissa, nor Vibhajjavāda, nor the Kathāvatthu, nor a 1,000-monk recitation.',
        'P3: Furthermore, none of the Northern Buddhist traditions (Sarvāstivāda, Mahāsāṃghika, Mūlasarvāstivāda) preserve any memory of a Third Council under Moggaliputta Tissa.',
      ],
      bridgeRule:
        'An event absent from contemporary royal epigraphy and all rival sectarian traditions, yet central to one regional lineage’s self-legitimation centuries later, is unlikely to have been a pan-Buddhist ecumenical council.',
      conclusion:
        'Therefore, the "Third Council" at Pāṭaliputta most plausibly reflects a localized Vibhajjavāda/Theravāda institutional purification (perhaps linked to historical Aśokan anti-schism interventions) retrospectively elevated into a universal third saṅgīti.',
      steelmanVersion:
        'Rejecting the pan-Buddhist historicity of the Third Council does not dismiss the whole account as pure fiction; it distinguishes genuine third-century BCE monastic policing (attested by the Schism Edict) from later Theravāda apologetic framing.',
      classicObjection:
        'Traditional Theravāda defense: Aśoka’s inscriptions were brief imperial directives aimed at local officials, not monastic chronicles, and the Bhilsa/Sāñcī relic inscriptions confirm names like Majjhima and Kassapagotta from the Mahāvaṃsa mission list!',
      counterReply:
        'The Sāñcī relic caskets indeed corroborate historical missionary networks into central India and the Himalayas, proving the chronicle preserves real early strata—yet the specifically Vibhajjavāda doctrinal test and Kathāvatthu redaction remain best understood as a regional school’s crystallization rather than an all-India council.',
      seminarDebateMove:
        'Model historiographical charity: show how Sāñcī relic inscriptions validate the missions while northern silence constrains the council’s scope.',
      teachingAnalogy:
        'Like reading a later denominational history alongside contemporary federal court orders: the court orders confirm the legal crisis happened, while the denominational history reflects one church’s retrospective self-vindication.',
    },
  ],
  operationalAnalysis: {
    id: 'mahapadesa-authenticity-audit',
    title: 'Four-Step Canonical Authentication & Hermeneutic Protocol',
    subfield: 'canonical-hermeneutics',
    purpose:
      'To adjudicate a contested teaching, textual variant, or Vinaya practice by combining the Four Mahāpadesas (DN 16 / AN 4.180), Vinaya jurisdiction checks, and the Nītattha/Neyyattha filter (AN 2.25).',
    steps: [
      {
        phase: '1. Suspend Pedigree Bias (Na Abhinandana / Na Paṭikkosana)',
        operation:
          'Record the claimed chain of authority (Buddha, local Saṅgha, elders, or lone scholar) without letting prestige compel acceptance or prejudice trigger immediate rejection.',
        edgeCaseFailure:
          'Accepting a dubious sutta solely because a famous elder or prestigious monastery endorsed it—or dismissing a genuine regional Āgama parallel because it lacks Pāli wording.',
      },
      {
        phase: '2. Intertextual Cross-Check (Sutte Otāretabbaṃ, Vinaye Sandassetabbaṃ)',
        operation:
          'Compare the claim against established Sutta core doctrines (Four Noble Truths, dependent origination, anattā) and Vinaya boundaries/kammavācā principles, checking cross-recension witnesses where available.',
        edgeCaseFailure:
          'Treating later Abhidharma or commentarial vocabulary as the sole standard in the Mahāpadesa test, where the canonical text specifies Sutta and Vinaya.',
      },
      {
        phase: '3. Hermeneutic Classification (Neyyattha vs. Nītattha)',
        operation:
          'If the statement passes coherence checks yet sounds paradoxical or conventional (e.g., speaking of a "person" carrying burdens, or "killing mother and father"), determine whether it is neyyattha (pedagogical/conventional) or nītattha (definitive).',
        edgeCaseFailure:
          'Literalizing a pedagogical metaphor (sandhāya-bhāṣita) into metaphysics, or dismissing a definitive doctrinal claim as merely figurative.',
      },
      {
        phase: '4. Jurisdictional & Reliance Integration (Catuḥpratisaraṇa)',
        operation:
          'Apply the Four Reliances (meaning over letter, wisdom over discursive intellect) and verify whether any practical implication alters sīmā or Vinaya communion (nānāsaṃvāsa vs. saṅghabheda).',
        edgeCaseFailure:
          'Confusing a legitimate textual-hermeneutic difference across lineages with an act of saṅghabheda.',
      },
    ],
    workedCase: {
      scenario:
        'A monk cites a passage saying "One person (ekapuggalo) arises in the world for the welfare of many" (AN 1.170) to argue that an enduring metaphysical Person (pudgala) exists beyond the five aggregates, claiming he learned this from a revered elder.',
      diagnosis:
        'Step 1 suspends deference to the elder. Step 2 checks Sutta coherence: the passage itself is authentic AN wording, NOT a forgery, yet an enduring pudgala contradicts the anattā/khandha core across the Nikāyas. Step 3 therefore classifies "ekapuggala" as neyyattha (conventional designation for a causal series of aggregates) rather than nītattha. Step 4 relies on meaning (artha) over bare noun-reification (vyañjana), refuting Pudgalavāda without rejecting the canonical sutta.',
    },
    applyInDebateOrTeaching:
      'Walk students through this four-step audit whenever they encounter a scheinbar contradiction between two canonical passages (e.g., "self is lord of self" in Dhp 160 vs. "all dhammas are non-self" in Dhp 279).',
  },
  wisdomOutline: [
    'The Buddha made Dhamma-Vinaya—not a human pontiff—his successor; every council and kammavācā exists to keep that impersonal rule functional.',
    'Saṅgīti literally means "chanting together": early Buddhist orthodoxy was born as acoustic consensus inside an oral guild, not silent reading of a printed book.',
    'Purāṇa’s polite dissent at Rājagaha proves that early Buddhism tolerated parallel oral memories before any single canon could claim monopoly.',
    'In Vinaya law, schism (saṅghabheda) is not holding a weird philosophy—it is splitting the fortnightly uposatha inside one sīmā boundary.',
    'The Vesālī Council was a Vinaya trial over ten monastic indulgences (especially silver and gold), not the doctrinal Sthavira–Mahāsāṃghika schism.',
    'Aśoka’s stone edicts remember seven named suttas and anti-schism expulsion—but stay conspicuously silent about Moggaliputta Tissa and the Kathāvatthu.',
    'Mātikās are the DNA of the canon: condensed memory-lists that both stabilized oral suttas and germinated into systematic Abhidharma.',
    'AN 2.25 is the master key to Buddhist polemics: every school agrees you must separate definitive (nītattha) from interpretable (neyyattha) speech, then fights over which texts sit in each column.',
  ],
  connectionsAndPatterns: {
    recurringPatterns: [
      {
        name: 'Textualization Under Existential Threat',
        subfield: 'oral-transmission-stratigraphy',
        mechanics:
          'Major leaps in Buddhist canonization occur when continuity feels endangered: the Founder’s death triggers Rājagaha; economic laxity triggers Vesālī; patronage corruption triggers Pāṭaliputta; famine and political invasion trigger writing down at Aluvihāra.',
        canonicalExamples: [
          'Subhadda’s remark → Rājagaha First Council (Cv XI)',
          'Vajjiputtaka silver collection → Vesālī Second Council (Cv XII)',
          'Brāhmaṇatissa famine & Abhayagiri rivalry → Aluvihāra writing-down (Mhv 33)',
        ],
        recognitionCue: 'Look for a crisis of survival or legitimacy immediately preceding each canonical milestone.',
        teachingHook: 'Ask students: Why did monks wait ~400 years to write down the canon if writing existed in India earlier?',
        linkedConceptIds: ['rajagaha-first-council', 'bhanaka-oral-guilds'],
      },
      {
        name: 'Law Before Metaphysics in Early Identity',
        subfield: 'vinaya-jurisprudence',
        mechanics:
          'Across early Buddhism, monastic identity and schism are regulated primarily through shared practice (orthopraxy: sīmā, uposatha, Pātimokkha) rather than uniform metaphysical creeds.',
        canonicalExamples: [
          'Upāli precedes Ānanda at the First Council (Cv XI)',
          'Saṅghabheda defined by rival uposatha in one sīmā (Cv VII.5)',
          'Nānāsaṃvāsa coexistence of diverse doctrinal schools in Indian vihāras',
        ],
        recognitionCue: 'Whenever a question contrasts Vinaya procedure with doctrinal belief as the trigger for formal schism, Vinaya procedure governs.',
        teachingHook: 'Unlike Christian ecumenical councils defining creedal orthodoxy, early Buddhist councils began by securing Vinaya communion.',
        linkedConceptIds: ['patimokkha-uposatha', 'sanghabheda-vs-nanasamvasa'],
      },
      {
        name: 'The Coherence-Over-Pedigree Rule',
        subfield: 'canonical-hermeneutics',
        mechanics:
          'Authority claims based on lineage, charisma, or personal revelation are repeatedly subordinated to public intertextual testing and analytical scrutiny.',
        canonicalExamples: [
          'Four Mahāpadesas testing "direct from the Buddha" claims against Sutta and Vinaya (DN 16)',
          'Four Reliances prioritizing dharma over person, meaning over letter',
          'Vibhajjavāda analytic criterion in the Pāṭaliputta narrative',
        ],
        recognitionCue: 'Spot claims of "my master told me" being redirected to structural consistency with core teachings.',
        teachingHook: 'Connect DN 16’s Mahāpadesas back to the Kālāma Sutta’s epistemological autonomy.',
        linkedConceptIds: ['nitattha-neyyattha-criterion'],
      },
      {
        name: 'Stratigraphic Divergence Between Chronicles and Archaeology',
        subfield: 'asokan-epigraphy-missions',
        mechanics:
          'Later sectarian chronicles (Dīpavaṃsa, Mahāvaṃsa, Northern Avadānas) telescope gradual multi-century developments into dramatic single-emperor events, which epigraphy and comparative philology partially confirm and partially revise.',
        canonicalExamples: [
          'Aśoka’s Schism Edict vs. Theravāda Third Council narrative',
          'Sāñcī/Bhilsa relic caskets confirming Mahāvaṃsa Himavanta mission names',
          'Bhabra Edict naming 7 texts without mentioning a closed Tipiṭaka',
        ],
        recognitionCue: 'Always triangulate Pāli chronicles against Prakrit stone edicts and Chinese/Gāndhārī parallels.',
        teachingHook: 'Show how historians neither swallow chronicles uncritically nor dismiss them wholesale—they cross-examine stone against palm-leaf.',
        linkedConceptIds: ['pataliputta-third-council', 'asoka-bhabra-edict'],
      },
    ],
    crossConnections: [
      {
        targetSuiteId: 'buddhavacana-nikayas',
        targetSuiteTitle: 'Buddhavacana & Nikāya–Āgama Core',
        bridgeConcept: 'Oral Core Across Nikāyas, Āgamas & Gāndhārī Fragments',
        structuralParallel:
          'The doctrinal core analyzed in Suite 02 (Four Noble Truths, paṭiccasamuppāda, skandhas) provides the exact "Sutta baseline" used by DN 16’s Mahāpadesas to authenticate new discourses.',
        keyContrast:
          'Suite 02 examines what the early discourses teach; Suite 04 examines how guilds, councils, and scripts preserved, stratified, and adjudicated them.',
        teachingBridge:
          'Compare a single sutta (e.g., Sāmaññaphala or Mahāparinibbāna) across Pāli Nikāya and Chinese Āgama versions to make oral stratigraphy tangible.',
      },
      {
        targetSuiteId: 'early-sectarianism',
        targetSuiteTitle: 'Eighteen Nikāya Schools & Schisms',
        bridgeConcept: 'From Vinaya Communion to Sectarian Split',
        structuralParallel:
          'Vinaya concepts of sīmā, saṅghabheda, and nānāsaṃvāsa explain the exact legal mechanism by which the Sthavira–Mahāsāṃghika division and subsequent eighteen Nikāyas emerged.',
        keyContrast:
          'Suite 04 establishes the shared pre-sectarian Vinaya framework and Vesālī’s disciplinary consensus; Suite 05 traces the post-Vesālī ruptures (Mahādeva’s Five Points, Pudgalavāda, Sarvāstivāda splits).',
        teachingBridge:
          'Disentangle the Second Council at Vesālī (100 years, Vinaya ten points) from the later Pāṭaliputta assembly that split Sthaviras and Mahāsāṃghikas.',
      },
      {
        targetSuiteId: 'nagarjuna-madhyamaka',
        targetSuiteTitle: 'Nāgārjuna & The Madhyamaka Dialectic',
        bridgeConcept: 'Nītattha vs. Neyyattha & Catuḥpratisaraṇa',
        structuralParallel:
          'Nāgārjuna and Candrakīrti inherit the AN 2.25 nītārtha/neyārtha distinction and the Four Reliances directly from early canonical hermeneutics to resolve apparent contradictions among sūtras.',
        keyContrast:
          'Early Theravāda treats skandha/dhātu ontology as definitive (nītattha) and person-language as provisional (neyyattha), whereas Madhyamaka demotes svabhāva-laden Abhidharma claims to neyārtha and elevates śūnyatā to nītārtha.',
        teachingBridge:
          'Show how the same hermeneutic lever (AN 2.25) flips ideological worlds depending on where the fulcrum is placed.',
      },
    ],
  },
  keyDistractors: [
    {
      id: 'dist-second-council-mahasanghika',
      trapName: 'Conflating the Second Council (Vesālī) with the Sthavira–Mahāsāṃghika Split',
      subfield: 'second-council-vesali',
      severity: 'Lethal',
      confusedPair: 'Second Council over Dasavatthūni (10 Vinaya points) vs. Sthavira–Mahāsāṃghika Schism',
      whySmartLearnersFallForIt:
        'Traditional Theravāda chronicles (Dīpavaṃsa 5) link the defeated Vesālī monks to the later "Mahāsaṅgīti" / Mahāsāṃghikas, and older Western textbooks repeated this conflation.',
      exactDistinction:
        'Comparative Vinaya scholarship proves that the Mahāsāṃghika Vinaya itself condemns the ten Vajjiputtaka indulgences (including gold and silver); the Sthavira–Mahāsāṃghika split happened later over Vinaya expansion or Mahādeva’s five points, not at Vesālī.',
      primarySourceDisproof:
        'Vinaya Cv XII (no mention of Mahāsāṃghikas) vs. Mahāsāṃghika Vinaya’s own account of the 700 council rejecting the 10 points.',
      quickDiagnosticTest:
        'Ask: Did the Mahāsāṃghikas defend accepting gold and silver? No—every extant Vinaya rejects the dasavatthūni.',
      argueToExposeIt:
        'Point out that if the Mahāsāṃghikas had been the defeated Vajjiputtakas of Vesālī, their own surviving Vinaya would hardly celebrate the condemnation of the ten points.',
    },
    {
      id: 'dist-asoka-dharma-four-truths',
      trapName: 'Equating Aśoka’s Imperial Dharma with Monastic Abhidhamma/Nikāya Soteriology',
      subfield: 'asokan-epigraphy-missions',
      severity: 'Classic',
      confusedPair: 'Aśokan Civic Dharma (Rock/Pillar Edicts) vs. Monastic Dhamma (Four Noble Truths, Nibbāna)',
      whySmartLearnersFallForIt:
        'Aśoka was famously a Buddhist convert (upāsaka) who patronized the Saṅgha, so readers naturally assume his famous Rock Edicts preach the Four Noble Truths and Nirvana.',
      exactDistinction:
        'Except in specialized monastic inscriptions like the Bhabra Edict and Schism Edict, Aśoka’s public Rock and Pillar Edicts teach a universal civic ethic (ahiṃsā, parental respect, religious tolerance, dhammavijaya) without mentioning Four Noble Truths, anattā, or nibbāna.',
      primarySourceDisproof:
        'Major Rock Edicts III, XII, XIII (civic tolerance and svarga/heaven as reward) contrasted with Bhabra Edict (specifically addressing the Māgadha Saṅgha).',
      quickDiagnosticTest:
        'Scan Rock Edict XII or XIII: do you see dukkha, anattā, and nibbāna, or non-injury, obedience to elders, and sectarian mutual respect?',
      argueToExposeIt:
        'Distinguish Aśoka’s imperial public philosophy (for a multi-religious empire, promising heaven/svarga) from his private/monastic Buddhist patronage (Bhabra, Lumbinī, Schism Edicts).',
    },
    {
      id: 'dist-third-council-pan-buddhist',
      trapName: 'Assuming the Third Council at Pāṭaliputta Was Recognized by All Buddhist Schools',
      subfield: 'third-council-pataliputta',
      severity: 'Lethal',
      confusedPair: 'Universal Ecumenical Council vs. Regional Theravāda/Vibhajjavāda Consolidation',
      whySmartLearnersFallForIt:
        'Standard introductory charts list "First, Second, Third, Fourth Councils" symmetrically, obscuring the fact that the "Third" (Pāṭaliputta) and "Fourth" (Kaniṣka’s Kashmir vs. Sri Lanka’s Aluvihāra) differ completely by tradition.',
      exactDistinction:
        'While all major schools acknowledge Rājagaha (First) and Vesālī (Second), Northern Sanskrit, Tibetan, and Chinese traditions contain no record of Moggaliputta Tissa’s Pāṭaliputta council or the Kathāvatthu.',
      primarySourceDisproof:
        'Compare Mahāvaṃsa 5 / Samantapāsādikā with Vasumitra’s Samayabhedoparacanacakra and Paramārtha’s Nikāya histories.',
      quickDiagnosticTest:
        'Check whether Sarvāstivāda or Mahāsāṃghika Vinayas record Moggaliputta Tissa’s Vibhajjavāda purge—they do not.',
      argueToExposeIt:
        'Acknowledge Aśoka’s Schism Edict confirms imperial anti-schism enforcement, while showing that "Third Council + Vibhajjavāda + Kathāvatthu" is strictly a Theravāda historiographical memory.',
    },
    {
      id: 'dist-sanghabheda-heresy',
      trapName: 'Defining Saṅghabheda as Doctrinal Heresy Rather Than Liturgical Rupture',
      subfield: 'vinaya-jurisprudence',
      severity: 'Subtle',
      confusedPair: 'Vinaya Saṅghabheda (rival uposatha in one sīmā) vs. Christian/Western Doctrinal Heresy',
      whySmartLearnersFallForIt:
        'English translations render saṅghabheda as "schism," importing Western church-history assumptions where schism and heresy are primarily creedal disputes.',
      exactDistinction:
        'Under Vinaya Cullavagga VII.5, holding divergent philosophical theories does not trigger saṅghabheda unless at least four monks on each side conduct separate uposatha/kammavācā rituals within the same sīmā boundary.',
      primarySourceDisproof:
        'Vinaya Cullavagga VII.5 and Mahāvagga X (Kosambī dispute); historical coexistence of Mahāyāna and Śrāvakayāna monks in single vihāras.',
      quickDiagnosticTest:
        'Ask: Could a Sarvāstivādin and a Mahāsāṃghika live in the same monastery if they stayed out of each other’s sīmā-uposatha? Yes—nānāsaṃvāsa.',
      argueToExposeIt:
        'Remind interlocutors that Devadatta’s archetypal schism succeeded only when he drew away monks to hold a separate uposatha inside Rājagaha’s boundary.',
    },
    {
      id: 'dist-first-council-closed-tipitaka',
      trapName: 'Believing the Three Piṭakas Were Closed and Fixed Verbatim at Rājagaha',
      subfield: 'first-council-rajagaha',
      severity: 'Classic',
      confusedPair: 'Early Oral Rehearsal (Vinaya & Sutta Core) vs. Closed Three-Piṭaka Canon',
      whySmartLearnersFallForIt:
        'Commentarial retrospectives (Samantapāsādikā) say all five Nikāyas and seven Abhidhamma books were settled at Rājagaha, flattening four centuries of oral growth.',
      exactDistinction:
        'Cullavagga XI itself mentions only Vinaya and Dhamma (not Abhidhamma), records Purāṇa’s refusal to abandon his independent oral memory, and internal texts (e.g., Bāhiya/Subhadda post-parinibbāna references, MN 108 Gopakamoggallāna, Kathāvatthu) clearly date after the Buddha’s death.',
      primarySourceDisproof:
        'Vinaya Cv XI.1.11 (Purāṇa); MN 108 (set after the parinibbāna); Kathāvatthu (compiled 3rd c. BCE).',
      quickDiagnosticTest:
        'Ask: How could Rājagaha (c. 480/400 BCE) have finalized the Kathāvatthu (attributed to Moggaliputta Tissa ~250 BCE)?',
      argueToExposeIt:
        'Use MN 108 and Purāṇa’s dissent directly from the Pāli Canon itself to demonstrate canonical openness.',
    },
    {
      id: 'dist-nitattha-literalism',
      trapName: 'Confusing Nītattha (Definitive) with "Literal" and Neyyattha (Interpretable) with "False"',
      subfield: 'canonical-hermeneutics',
      severity: 'Subtle',
      confusedPair: 'Nītattha/Neyyattha (Semantic Directness) vs. Literal/True vs. Figurative/False',
      whySmartLearnersFallForIt:
        'In everyday English, "requires interpretation" sounds like "mere metaphor or untruth," and "definitive" sounds like "read literally word-for-word."',
      exactDistinction:
        'A neyyattha teaching is still authentic buddhavacana and pragmatically true/skillful—it simply uses conventional labels (like "person" or "self-discipline") whose soteriological sense must be unpacked in light of nītattha principles (such as anattā and dependent origination).',
      primarySourceDisproof:
        'AN 2.25 (Neyyattha Sutta) condemns anyone who rejects or distorts either type; Catuḥpratisaraṇa contrasts artha (meaning) over bare vyañjana (literal wording).',
      quickDiagnosticTest:
        'Is "a single person arises for the welfare of many" false? No—it is true conventionally, yet neyyattha metaphysically.',
      argueToExposeIt:
        'Show how literalizing a neyyattha statement ("person") creates Pudgalavāda eternalism, while calling neyyattha "false" violates the Buddha’s pedagogical upāya.',
    },
  ],
  questions: [
    {
      id: 'cc-q001',
      number: 1,
      tier: 'Basic',
      subfield: 'vinaya-jurisprudence',
      topic: 'Meaning of Saṅgīti',
      sourceAnchor: 'Vinaya Cv XI; DN 33',
      stem: 'What does the canonical Pāli/Sanskrit term "saṅgīti"—commonly translated as "Buddhist council"—literally mean?',
      options: [
        'Royal decree establishing a state church',
        'Chanting or reciting together in unison',
        'Secret esoteric initiation by elders',
        'Parliamentary majority vote on metaphysics',
      ],
      correctIndex: 1,
      correctExplanation:
        'Saṅgīti (sam + gīti) literally means "singing/chanting together." Early Buddhist councils authenticated the oral Dhamma and Vinaya through collective rhythmic recitation rather than ballot voting or royal edict.',
      teachingTakeaway: 'Early orthodoxy was acoustic consensus: what the community could chant together with one voice.',
      distractorAnalysis: {
        0: {
          trapName: 'Imperial Anachronism',
          whyTempting: 'Later kings like Ajātasattu and Aśoka patronized councils, making state-decree language sound plausible.',
          refutation: 'Kings provided logistics and security (as at Rājagaha), not the canonical mechanism; saṅgīti refers to communal monastic recitation.',
        },
        2: {
          trapName: 'Esoteric Projection',
          whyTempting: 'The restriction of Rājagaha to 500 arahants can look exclusive.',
          refutation: 'Saṅgīti is public communal recitation within the Saṅgha to preserve open canonical texts, not secret initiation.',
        },
        3: {
          trapName: 'Modern Parliamentary Bias',
          whyTempting: 'Later Vinaya procedures (yebhuyyasikā) do include majority voting in special disputes.',
          refutation: 'While majority vote exists for deadlock settlement, the word saṅgīti itself literally denotes unison chanting.',
        },
      },
    },
    {
      id: 'cc-q002',
      number: 2,
      tier: 'Basic',
      subfield: 'first-council-rajagaha',
      topic: 'Trigger for the First Council',
      sourceAnchor: 'Vinaya Piṭaka, Cullavagga XI.1.1',
      stem: 'According to Cullavagga XI, what incident immediately prompted Mahākassapa to propose convening the First Council at Rājagaha?',
      options: [
        'A king threatened to burn all monastic palm-leaf manuscripts',
        'An elderly monk named Subhadda rejoiced that the monks were now free to act without the Buddha’s restraint',
        'Ānanda proposed rewriting the Four Noble Truths into Sanskrit verse',
        'The Vajjiputtaka monks of Vesālī began collecting gold and silver coins',
      ],
      correctIndex: 1,
      correctExplanation:
        'While traveling to Kusinārā, Mahākassapa overheard the late-ordained monk Subhadda telling grieving bhikkhus to stop weeping because they were finally rid of the Great Recluse who kept saying "this is proper, this is improper." Alarmed, Mahākassapa called for a recitation of Dhamma and Vinaya.',
      teachingTakeaway: 'The First Council was triggered by moral/disciplinary alarm after the Founder’s death, not by speculative philosophy.',
      distractorAnalysis: {
        0: {
          trapName: 'Anachronistic Textuality',
          whyTempting: 'Book-burning sounds like a classic motive for canonization.',
          refutation: 'There were no palm-leaf canonical books at the parinibbāna; transmission was entirely oral for centuries.',
        },
        2: {
          trapName: 'Language Misattribution',
          whyTempting: 'Sanskritization occurred later in northern schools, and Ānanda did champion flexibility.',
          refutation: 'No Sanskritization proposal appears in Cv XI; Ānanda’s controversy concerned failing to clarify minor rules and women’s ordination.',
        },
        3: {
          trapName: 'Council Confusion',
          whyTempting: 'Gold and silver collection was a real council trigger—at the Second Council.',
          refutation: 'The Vajjiputtaka silver dispute occurred 100 years later at Vesālī, not immediately after the parinibbāna.',
        },
      },
    },
    {
      id: 'cc-q003',
      number: 3,
      tier: 'Basic',
      subfield: 'first-council-rajagaha',
      topic: 'Division of Recitation at Rājagaha',
      sourceAnchor: 'Vinaya Piṭaka, Cullavagga XI.1.7–8',
      stem: 'At the First Council in Sattapaṇṇi Cave, which two elders were questioned by Mahākassapa to recite the Vinaya and the Dhamma (Suttas), respectively?',
      options: [
        'Sāriputta (Vinaya) and Moggallāna (Dhamma)',
        'Upāli (Vinaya) and Ānanda (Dhamma)',
        'Ānanda (Vinaya) and Upāli (Dhamma)',
        'Revata (Vinaya) and Sabbakāmī (Dhamma)',
      ],
      correctIndex: 1,
      correctExplanation:
        'Mahākassapa first interrogated Upāli (the foremost Vinaya specialist) on the disciplinary rules and their origin stories, and then interrogated Ānanda (the Buddha’s personal attendant and foremost in hearing) on the discourses (Dhamma).',
      teachingTakeaway: 'Upāli = Vinaya; Ānanda = Dhamma/Sutta; Mahākassapa = Moderator.',
      distractorAnalysis: {
        0: {
          trapName: 'Pre-Parinibbāna Chronology Error',
          whyTempting: 'Sāriputta and Mahāmoggallāna were the Buddha’s two chief disciples.',
          refutation: 'Both Sāriputta and Mahāmoggallāna predeceased the Buddha, so neither attended the First Council.',
        },
        2: {
          trapName: 'Role Reversal',
          whyTempting: 'Both names are famously paired at Rājagaha.',
          refutation: 'Upāli—a former barber praised as foremost among Vinaya-holders—recited Vinaya, whereas Ānanda recited the Suttas.',
        },
        3: {
          trapName: 'Second Council Transplantation',
          whyTempting: 'Revata questioning Sabbakāmī is the famous Vinaya interrogation pair.',
          refutation: 'Revata and Sabbakāmī led the interrogation a century later at the Second Council in Vesālī.',
        },
      },
    },
    {
      id: 'cc-q004',
      number: 4,
      tier: 'Basic',
      subfield: 'second-council-vesali',
      topic: 'Core Issue at Vesālī',
      sourceAnchor: 'Vinaya Piṭaka, Cullavagga XII',
      stem: 'What was the central issue adjudicated at the Second Council of Vesālī (Sattasatikā), roughly a century after the parinibbāna?',
      options: [
        'Ten Vinaya indulgences (dasavatthūni) practiced by the Vajjiputtaka monks, culminating in accepting gold and silver',
        'Whether the Abhidhamma Piṭaka was spoken directly by the Buddha or composed by Sāriputta',
        'Whether arahants can still experience nocturnal emission and ignorance (Mahādeva’s Five Points)',
        'Writing down the Pāli Tipiṭaka onto palm leaves during a famine',
      ],
      correctIndex: 0,
      correctExplanation:
        'The Second Council at Vesālī convened 700 monks (with an 8-elder ubbāhikā committee) to examine the ten practices (dasavatthūni) adopted by the Vajjiputtaka bhikkhus—from storing salt in a horn to soliciting gold and silver—and declared all ten unlawful.',
      teachingTakeaway: 'Vesālī = 100 years post-parinibbāna, 700 monks, 10 Vinaya points (dasavatthūni).',
      distractorAnalysis: {
        1: {
          trapName: 'Abhidhamma Anachronism',
          whyTempting: 'Abhidhamma authorship was later debated by Sautrāntikas and Theravādins.',
          refutation: 'Cullavagga XII is exclusively about ten concrete Vinaya rules, not Abhidhamma provenance.',
        },
        2: {
          trapName: 'Sthavira–Mahāsāṃghika Conflation',
          whyTempting: 'Older surveys often merged the Second Council with the later Mahāsāṃghika schism.',
          refutation: 'Mahādeva’s Five Points belong to a later doctrinal dispute (recorded in Kathāvatthu / Vasumitra), not the Vesālī Vinaya trial.',
        },
        3: {
          trapName: 'Aluvihāra Confusion',
          whyTempting: 'Writing the canon down is a major council-like milestone.',
          refutation: 'The writing-down at Aluvihāra took place in Sri Lanka in the 1st century BCE, centuries after Vesālī.',
        },
      },
    },
    {
      id: 'cc-q005',
      number: 5,
      tier: 'Basic',
      subfield: 'third-council-pataliputta',
      topic: 'Presiding Elder & Text of the Third Council',
      sourceAnchor: 'Mahāvaṃsa 5; Samantapāsādikā I.53–61',
      stem: 'In the Theravāda chronicle account of the Third Council at Pāṭaliputta under King Aśoka, who presided over the purification of the Saṅgha and composed/recited the Kathāvatthu?',
      options: [
        'Mahinda Thera',
        'Moggaliputta Tissa',
        'Nāgasena',
        'Buddhaghosa',
      ],
      correctIndex: 1,
      correctExplanation:
        'Moggaliputta Tissa returned from retreat to advise Aśoka, oversaw the expulsion of non-Buddhist infiltrators using the Vibhajjavāda diagnostic question, led the 1,000-arahant recitation, and spoke the Kathāvatthu.',
      teachingTakeaway: 'Moggaliputta Tissa = Pāṭaliputta Third Council + Vibhajjavāda + Kathāvatthu + nine missions.',
      distractorAnalysis: {
        0: {
          trapName: 'Disciple Substitution',
          whyTempting: 'Mahinda was Aśoka’s son and Moggaliputta Tissa’s pupil who led the mission to Sri Lanka.',
          refutation: 'Mahinda was dispatched to Tambapaṇṇi after the council, whereas his teacher Moggaliputta Tissa presided at Pāṭaliputta.',
        },
        2: {
          trapName: 'Greco-Bactrian Shift',
          whyTempting: 'Nāgasena is a famous debating monk in Milindapañha.',
          refutation: 'Nāgasena debated King Menander (Milinda) in the 2nd century BCE, well after Aśoka.',
        },
        3: {
          trapName: 'Commentarial Leap',
          whyTempting: 'Buddhaghosa’s Samantapāsādikā is our main prose source for the Third Council story.',
          refutation: 'Buddhaghosa lived in the 5th century CE in Sri Lanka, ~700 years after Aśoka.',
        },
      },
    },
    {
      id: 'cc-q006',
      number: 6,
      tier: 'Basic',
      subfield: 'asokan-epigraphy-missions',
      topic: 'Significance of the Bhabra Edict',
      sourceAnchor: 'Aśoka, Bhabra / Calcutta-Bairat Edict',
      stem: 'Why is Emperor Aśoka’s Bhabra (Calcutta-Bairat) Minor Rock Edict uniquely important for the history of the Buddhist canon?',
      options: [
        'It lists the complete 227 rules of the Pāli Bhikkhu Pātimokkha verbatim',
        'It records Aśoka’s formal naming of seven specific Dharma texts recommended for monastic and lay recitation',
        'It gives the first dated mention of Mahāyāna Prajñāpāramitā sūtras',
        'It orders the Tipiṭaka to be translated from Pāli into Classical Sanskrit',
      ],
      correctIndex: 1,
      correctExplanation:
        'Addressed to the Māgadha Saṅgha, the Bhabra Edict explicitly names seven dhammapaliyāyāni (including Aliyavasāni, Anāgatabhayāni, Munigāthā, Moneyyasūte, Upatisapasine, Lāghulovāde, and Vinayasamukase), giving hard third-century BCE epigraphic proof of circulating named texts.',
      teachingTakeaway: 'Bhabra Edict = 7 named canonical texts in stone (~250 BCE).',
      distractorAnalysis: {
        0: {
          trapName: 'Overstatement of Scope',
          whyTempting: 'The first named text is Vinayasamukase ("Exaltation of Discipline").',
          refutation: 'The inscription is brief and names seven titles only; it does not reproduce the 227 Pātimokkha rules.',
        },
        2: {
          trapName: 'Mahāyāna Chronology Error',
          whyTempting: 'Mahāyāna sūtras appeared later in India.',
          refutation: 'All identifiable texts in Bhabra correspond to early Nikāya/Suttanipāta materials, centuries before Prajñāpāramitā.',
        },
        3: {
          trapName: 'Linguistic Inversion',
          whyTempting: 'Sanskrit eventually became prominent in northern Buddhism.',
          refutation: 'Aśoka’s edicts are in Prakrit (Māgadhī/regional Prakrits), never ordering a Sanskrit translation of a Pāli canon.',
        },
      },
    },
    {
      id: 'cc-q007',
      number: 7,
      tier: 'Basic',
      subfield: 'oral-transmission-stratigraphy',
      topic: 'Role of the Bhāṇakas',
      sourceAnchor: 'Sumaṅgalavilāsinī I.15; Milindapañha 341',
      stem: 'Who were the "bhāṇakas" in early Indian and Sri Lankan Buddhism?',
      options: [
        'Royal scribes employed to copy Sanskrit sūtras onto copper plates',
        'Specialized monastic reciter guilds who memorized and transmitted distinct sections of the oral canon',
        'Lay tax collectors overseeing monastery land endowments',
        'Debaters trained exclusively to refute Lokāyata materialists',
      ],
      correctIndex: 1,
      correctExplanation:
        'Bhāṇakas ("reciters") formed specialized oral transmission lineages—such as Dīghabhāṇakā, Majjhimabhāṇakā, Saṃyuttabhāṇakā, Aṅguttarabhāṇakā, and Jātakabhāṇakā—preserving specific divisions of the teachings before and alongside writing.',
      teachingTakeaway: 'Before books, specialized monastic guilds were living libraries.',
      distractorAnalysis: {
        0: {
          trapName: 'Scribal Confusion',
          whyTempting: 'Writing eventually preserved the texts.',
          refutation: 'Bhāṇaka literally means "speaker/reciter," referring to oral memorization and chanting guilds.',
        },
        2: {
          trapName: 'Economic Role Invention',
          whyTempting: 'Monasteries did later acquire lay administrators (kappiyakārakas).',
          refutation: 'Bhāṇakas were ordained monastic specialists in canonical recitation, not lay estate managers.',
        },
        3: {
          trapName: 'Polemical Narrowing',
          whyTempting: 'Monks did engage in philosophical debate.',
          refutation: 'Bhāṇakas are defined by preserving specific canonical collections, not anti-Lokāyata apologetics.',
        },
      },
    },
    {
      id: 'cc-q008',
      number: 8,
      tier: 'Basic',
      subfield: 'canonical-hermeneutics',
      topic: 'Nītattha vs. Neyyattha in AN 2.25',
      sourceAnchor: 'Aṅguttara Nikāya 2.25 (Neyyattha Sutta)',
      stem: 'In Aṅguttara Nikāya 2.25, which two people are said to misrepresent the Tathāgata?',
      options: [
        'One who chants suttas in local Prakrit, and one who chants them in Vedic meters',
        'One who explains a neyyattha (interpretable) discourse as nītattha (definitive), and one who explains a nītattha discourse as neyyattha',
        'One who studies Abhidhamma before Vinaya, and one who studies Jātakas after ordination',
        'One who memorizes fewer than five Nikāyas, and one who refuses alms in gold',
      ],
      correctIndex: 1,
      correctExplanation:
        'AN 2.25 succinctly defines the foundational canonical hermeneutic: misrepresenting a provisional/interpretable teaching (neyyattha) as definitive (nītattha), or vice versa, slanders the Tathāgata.',
      teachingTakeaway: 'Never confuse pedagogical/conventional framing (neyyattha) with ultimate doctrinal precision (nītattha).',
      distractorAnalysis: {
        0: {
          trapName: 'Language Rule Confusion',
          whyTempting: 'Vinaya Cullavagga V.33 discusses chanting in one’s own dialect vs. chandaso.',
          refutation: 'Language/dialect rules appear in Cullavagga V, whereas AN 2.25 concerns semantic interpretation (nītattha vs. neyyattha).',
        },
        2: {
          trapName: 'Curriculum Invention',
          whyTempting: 'Monastic curricula do order Vinaya before advanced study.',
          refutation: 'AN 2.25 addresses hermeneutical distortion, not study order.',
        },
        3: {
          trapName: 'Vinaya Mixing',
          whyTempting: 'Refusing gold is a standard Vinaya requirement.',
          refutation: 'Gold refusal is commendable under Vinaya, not a misrepresentation of the Buddha.',
        },
      },
    },
    {
      id: 'cc-q009',
      number: 9,
      tier: 'Intermediate',
      subfield: 'vinaya-jurisprudence',
      topic: 'Sīmā and Valid Kammavācā',
      sourceAnchor: 'Vinaya Mahāvagga II & IX',
      stem: 'Why does the Vinaya require every fully ordained monk residing inside a demarcated sīmā to be physically present (or send proxy chanda where permitted) for a formal saṅghakamma?',
      options: [
        'To guarantee that the monastery abbot can collect unanimity signatures for royal tax exemption',
        'Because any unexcused absentee inside the sīmā renders the assembly incomplete (vagga) and invalidates the kammavācā',
        'So that lay donors can verify how many monks live in the district',
        'Because Pātimokkha rules prohibit monks from traveling more than half a yojana during the dry season',
      ],
      correctIndex: 1,
      correctExplanation:
        'Under Mahāvagga II and IX, a kammavācā enacted while a qualified resident inside the sīmā is absent without sending chanda (consent) is legally vagga (defective/factional) and invalid—preventing cliques from hijacking monastic decisions.',
      teachingTakeaway: 'Quorum inside the sīmā protects corporate democracy: no secret back-room ordinations or expulsions.',
      distractorAnalysis: {
        0: {
          trapName: 'Fiscal Projection',
          whyTempting: 'Medieval Asian monasteries sometimes navigated state tax lists.',
          refutation: 'Mahāvagga’s sīmā rules are internal ecclesiastical law, predating royal monastery-tax systems.',
        },
        2: {
          trapName: 'Donor-Audit Confusion',
          whyTempting: 'Laypeople did sponsor meals for assemblies.',
          refutation: 'Uposatha and kammavācā are strictly internal to fully ordained monastics (no laypeople or novices present).',
        },
        3: {
          trapName: 'Vassa Rule Distortion',
          whyTempting: 'Travel restrictions apply during the three-month rains retreat (vassa).',
          refutation: 'Uposatha occurs year-round every fortnight, and travel is permitted in the dry season.',
        },
      },
    },
    {
      id: 'cc-q010',
      number: 10,
      tier: 'Intermediate',
      subfield: 'vinaya-jurisprudence',
      topic: 'Saṅghabheda vs. Nānāsaṃvāsa',
      sourceAnchor: 'Vinaya Cullavagga VII.5',
      stem: 'Which scenario strictly constitutes formal saṅghabheda ("splitting the Saṅgha") under classical Vinaya jurisprudence?',
      options: [
        'A scholar monk writes a treatise arguing that past and future dharmas exist while his neighbor denies it',
        'Two factions of at least four monks each conduct separate uposatha or kammavācā acts within the same sīmā boundary',
        'Monks in Sri Lanka and monks in Gandhāra use different recensions of the Pātimokkha inside their own separate sīmās',
        'A novice disagrees with his preceptor over whether a sutta is nītattha or neyyattha',
      ],
      correctIndex: 1,
      correctExplanation:
        'Cullavagga VII.5 defines saṅghabheda specifically by rival liturgical acts (uposatha, pavāraṇā, saṅghakamma) conducted by two groups (minimum 4 vs. 4 fully ordained monks) inside a single sīmā. Philosophical disagreement alone or separate communions across distinct sīmās (nānāsaṃvāsa) is not saṅghabheda.',
      teachingTakeaway: 'Vinaya defines schism jurisdictionally (two uposathas in one sīmā), not merely doctrinally.',
      distractorAnalysis: {
        0: {
          trapName: 'Creedal Fallacy',
          whyTempting: 'The Sarvāstivāda/Vibhajjavāda existence debate was fierce and famous.',
          refutation: 'Doktrinal debate without splitting a local sīmā’s communal rituals does not meet the Vinaya threshold for saṅghabheda.',
        },
        2: {
          trapName: 'Nānāsaṃvāsa Confusion',
          whyTempting: 'Different recensions sound like "different sects/schisms."',
          refutation: 'Distinct lineages operating in their own sīmās constitute nānāsaṃvāsa ("different communion"), not sinful saṅghabheda.',
        },
        3: {
          trapName: 'Actor & Threshold Error',
          whyTempting: 'Interpretive disagreements can spark tension.',
          refutation: 'Only fully ordained bhikkhus (minimum 4 per side) holding rival formal acts can effect saṅghabheda—never a single novice.',
        },
      },
    },
    {
      id: 'cc-q011',
      number: 11,
      tier: 'Intermediate',
      subfield: 'first-council-rajagaha',
      topic: 'The Khuddānukhuddaka Dilemma',
      sourceAnchor: 'DN 16.6.3; Vinaya Cullavagga XI.1.9',
      stem: 'Why did Mahākassapa persuade the First Council not to abolish the "lesser and minor rules" (khuddānukhuddakāni sikkhāpadāni) despite the Buddha’s dying permission in DN 16?',
      options: [
        'He claimed the Buddha had secretly rescinded that permission during his final jhāna',
        'The elders could not agree on which rules counted as "minor," and dropping rules immediately after the parinibbāna would invite lay criticism',
        'King Ajātasattu threatened to withdraw patronage if a single rule was altered',
        'Upāli proved that every rule in the Pātimokkha carried the same pārājika penalty',
      ],
      correctIndex: 1,
      correctExplanation:
        'Because Ānanda had not asked the Buddha to define khuddānukhuddaka, elders at Rājagaha differed wildly on where to draw the line, and Mahākassapa argued that householders would ridicule the Saṅgha for relaxing discipline as soon as the Teacher’s pyre cooled.',
      teachingTakeaway: 'Undefined boundaries + reputational risk to lay support led Rājagaha to freeze the entire Vinaya code.',
      distractorAnalysis: {
        0: {
          trapName: 'Fabricated Revocation',
          whyTempting: 'That would resolve the tension effortlessly.',
          refutation: 'No canonical text suggests a secret revocation; Cullavagga XI explicitly accepts the Buddha’s permission as genuine.',
        },
        2: {
          trapName: 'Royal Interference Myth',
          whyTempting: 'Ajātasattu hosted the council at Rājagaha.',
          refutation: 'Ajātasattu acted as logistical host (building the pavilion), never dictating internal Vinaya content.',
        },
        3: {
          trapName: 'Legal Flattening',
          whyTempting: 'All rules are taken seriously in Vinaya.',
          refutation: 'Vinaya sharply grades offenses from pārājika (expulsion) down to dukkaṭa and sekhiya.',
        },
      },
    },
    {
      id: 'cc-q012',
      number: 12,
      tier: 'Intermediate',
      subfield: 'first-council-rajagaha',
      topic: 'Purāṇa of Dakkhiṇāgiri',
      sourceAnchor: 'Vinaya Piṭaka, Cullavagga XI.1.11',
      stem: 'What historical significance does the episode of the elder Purāṇa at the end of Cullavagga XI hold for modern scholars of canon formation?',
      options: [
        'It proves Mahākassapa excommunicated all monks who refused to memorize the Abhidhamma',
        'It shows that the early Saṅgha preserved memory of respected elders who politely declined to overwrite their own direct oral recollections with the Rājagaha recension',
        'It explains how the Pāli canon was translated into Gāndhārī for the first time',
        'It marks the exact founding of the Mahāsāṃghika school at Rājagaha',
      ],
      correctIndex: 1,
      correctExplanation:
        'Purāṇa arrived with 500 monks after the recitation, praised the elders’ chanting, and stated he would retain the Dhamma and Vinaya just as he himself had heard it from the Buddha—and the Vinaya neither condemns nor expels him.',
      teachingTakeaway: 'Purāṇa’s non-condemned dissent is internal canonical proof that Rājagaha did not impose a monolithic closed text.',
      distractorAnalysis: {
        0: {
          trapName: 'Excommunication Invention',
          whyTempting: 'Councils in other religions often excommunicate dissenters.',
          refutation: 'Cv XI treats Purāṇa with complete respect and records no disciplinary penalty against him.',
        },
        2: {
          trapName: 'Linguistic Displacement',
          whyTempting: 'Dakkhiṇāgiri sounds like a distant region.',
          refutation: 'Dakkhiṇāgiri is near Rājagaha in Magadha; Gāndhārī transmission belongs centuries later in the northwest.',
        },
        3: {
          trapName: 'Early Schism Projection',
          whyTempting: 'Two groups holding slightly different versions looks like a sect split.',
          refutation: 'The Mahāsāṃghika split happened well after Rājagaha; Purāṇa represents decentralized oral pluralism, not a sectarian schism.',
        },
      },
    },
    {
      id: 'cc-q013',
      number: 13,
      tier: 'Intermediate',
      subfield: 'first-council-rajagaha',
      topic: 'Ānanda’s Confession & Brahmadaṇḍa',
      sourceAnchor: 'Vinaya Cullavagga XI.1.10–15',
      stem: 'How did Ānanda respond when the elders at Rājagaha charged him with five faults (including failing to clarify minor rules and advocating women’s ordination)?',
      options: [
        'He walked out with Purāṇa and founded a rival assembly at Vesālī',
        'He declared he did not personally perceive them as faults, yet confessed them out of faith and deference to the elders',
        'He appealed to King Ajātasattu to overrule Mahākassapa',
        'He imposed the Brahmadaṇḍa penalty on Mahākassapa in retaliation',
      ],
      correctIndex: 1,
      correctExplanation:
        'On each of the five dukkaṭa charges, Ānanda explained his non-malicious motive ("I did not see that as a fault"), yet voluntarily confessed ("out of faith in the venerable elders, I confess it as a fault") to preserve Saṅgha harmony.',
      teachingTakeaway: 'Ānanda models institutional humility without surrendering conscience; Brahmadaṇḍa was imposed on Channa, not by Ānanda on elders.',
      distractorAnalysis: {
        0: {
          trapName: 'Walkout Fiction',
          whyTempting: 'Being publicly criticized after attaining arahantship might tempt pride.',
          refutation: 'Ānanda was newly an arahant free of conceit and stayed to complete the council.',
        },
        2: {
          trapName: 'Secular Appeal Error',
          whyTempting: 'Royal arbitration appears later under Aśoka.',
          refutation: 'In Cullavagga XI, Ajātasattu plays no judicial role in monastic discipline.',
        },
        3: {
          trapName: 'Brahmadaṇḍa Inversion',
          whyTempting: 'Brahmadaṇḍa does appear right afterward in Cv XI under Ānanda’s charge.',
          refutation: 'Ānanda executed the Buddha’s dying instruction to impose Brahmadaṇḍa (silent non-engagement) on the stubborn monk Channa at Kosambī.',
        },
      },
    },
    {
      id: 'cc-q014',
      number: 14,
      tier: 'Intermediate',
      subfield: 'second-council-vesali',
      topic: 'Procedural Resolution at Vesālī',
      sourceAnchor: 'Vinaya Cullavagga XII.2.7–8',
      stem: 'When the large assembly of 700 monks at Vesālī grew noisy and contentious, which specific Vinaya mechanism did the elders invoke to adjudicate the ten points cleanly?',
      options: [
        'Yebhuyyasikā (secret wooden-ticket ballot by the entire crowd)',
        'Ubbāhikā (referral to a balanced eight-elder committee—four eastern, four western)',
        'Brahmadaṇḍa (total social boycott of all eastern monks)',
        'Royal ordeal administered by King Kālāsoka',
      ],
      correctIndex: 1,
      correctExplanation:
        'Following the Adhikaraṇasamatha rule of ubbāhikā, the assembly delegated deliberation to an eight-member panel evenly balanced between four eastern and four western elders (including Sabbakāmī and Revata), whose findings were then ratified by the full 700.',
      teachingTakeaway: 'Vesālī demonstrates Vinaya’s judicial toolkit: when a 700-person floor debate stalls, ubbāhikā refers the case to a balanced committee.',
      distractorAnalysis: {
        0: {
          trapName: 'Wrong Adhikaraṇasamatha',
          whyTempting: 'Yebhuyyasikā (majority vote via salākā tickets) is indeed one of the seven Vinaya settlement procedures.',
          refutation: 'Although yebhuyyasikā exists in Cv IV, Cv XII explicitly uses ubbāhikā (committee referral) because the easterners had many supporters and Vinaya law forbids majority voting against explicit Vinaya texts.',
        },
        2: {
          trapName: 'Wrong Penalty',
          whyTempting: 'Brahmadaṇḍa is a dramatic Vinaya penalty.',
          refutation: 'Brahmadaṇḍa applies to an individual recalcitrant monk (Channa), not a doctrinal/Vinaya committee trial.',
        },
        3: {
          trapName: 'Secular Substitution',
          whyTempting: 'Chronicles link Kālāsoka to the Vesālī era.',
          refutation: 'Cullavagga XII resolves the dispute purely through monastic Vinaya procedure without royal adjudication.',
        },
      },
    },
    {
      id: 'cc-q015',
      number: 15,
      tier: 'Intermediate',
      subfield: 'second-council-vesali',
      topic: 'Specifics of the Dasavatthūni',
      sourceAnchor: 'Vinaya Cullavagga XII.2.8',
      stem: 'Which pair accurately represents two of the ten Vajjiputtaka practices (dasavatthūni) condemned at Vesālī?',
      options: [
        'Studying Sanskrit grammar (vyākaraṇa) and worshipping stūpas on Uposatha day',
        'Eating after the shadow has passed two finger-breadths beyond noon (dvaṅgulakappa) and accepting gold and silver (jātarūparajata)',
        'Reciting the Abhidhamma Mātikā and ordaining women into the bhikkhunī Saṅgha',
        'Eating meat offered with three purities and wearing dyed cotton robes',
      ],
      correctIndex: 1,
      correctExplanation:
        'Among the ten points in Cv XII are dvaṅgulakappa (extending mealtime two finger-breadths past solar noon, violating Pācittiya 37) and jātarūparajata (accepting gold and silver, violating Nissaggiya Pācittiya 18), alongside horn-salt, village-meal, duplicate uposatha, retroactive consent, precedent, unchurned milk, unfermented toddy, and borderless mats.',
      teachingTakeaway: 'The dasavatthūni are concrete extensions of food, boundary, precedent, and money rules—never Mahāyāna or Abhidhamma disputes.',
      distractorAnalysis: {
        0: {
          trapName: 'Later Sectarian Projection',
          whyTempting: 'Sanskrit learning and stūpa worship became major markers of later Buddhism.',
          refutation: 'Neither Sanskrit grammar nor stūpa worship appears anywhere in the ten points of Cv XII.',
        },
        2: {
          trapName: 'Cross-Council Mixing',
          whyTempting: 'Women’s ordination was raised among Ānanda’s faults at Rājagaha.',
          refutation: 'Neither Abhidhamma nor bhikkhunī ordination is part of the Vajjiputtaka ten points.',
        },
        3: {
          trapName: 'Permitted Practice Confusion',
          whyTempting: 'Both sound like ascetic vs. lax debates.',
          refutation: 'Tikoṭiparisuddha meat and dyed cotton robes are standardly permitted in Theravāda Vinaya (subject to rules), not the ten condemned points.',
        },
      },
    },
    {
      id: 'cc-q016',
      number: 16,
      tier: 'Intermediate',
      subfield: 'third-council-pataliputta',
      topic: 'Meaning of Vibhajjavāda at Pāṭaliputta',
      sourceAnchor: 'Samantapāsādikā I.61; MN 99',
      stem: 'In the Pāli chronicle narrative of the Third Council, when King Aśoka asks what the Buddha taught, why does Moggaliputta Tissa approve only those who answer "Vibhajjavādī"?',
      options: [
        'Because Vibhajjavāda asserted that past, present, and future dhammas all exist substantially',
        'Because Vibhajjavāda identifies the Buddha as an "analyst/distinguisher" who rejects one-sided eternalism and annihilationism',
        'Because Vibhajjavāda was a secret mantra known only to monks born in Magadha',
        'Because Vibhajjavāda meant rejecting all Abhidhamma analysis in favor of bare faith',
      ],
      correctIndex: 1,
      correctExplanation:
        'Vibhajjavāda ("doctrine of analysis/making distinctions") characterizes the Buddha’s middle-way analytical approach (already seen in MN 99 Subha Sutta) against simplistic eternalism (sassatavāda) and annihilationism (ucchedavāda); it subsequently became the Theravāda parent-lineage identity.',
      teachingTakeaway: 'Vibhajjavāda = analytical discernment avoiding extreme metaphysics—not Sarvāstivāda pan-temporal realism.',
      distractorAnalysis: {
        0: {
          trapName: 'Sarvāstivāda Swap',
          whyTempting: 'Sarvāstivāda also grew out of the Sthavira stem around this era.',
          refutation: 'Asserting pan-temporal existence ("everything exists") is Sarvāstivāda, directly refuted by Vibhajjavādins in the Kathāvatthu.',
        },
        2: {
          trapName: 'Tantric Anachronism',
          whyTempting: 'Esoteric passwords appear in later traditions.',
          refutation: 'Vibhajjavāda is an open philosophical method, not an esoteric mantra.',
        },
        3: {
          trapName: 'Anti-Scholastic Inversion',
          whyTempting: 'Sautrāntikas later rejected Abhidharma Piṭaka authority.',
          refutation: 'The Pāṭaliputta Vibhajjavādins explicitly produced and defended the Kathāvatthu within the Abhidhamma Piṭaka.',
        },
      },
    },
    {
      id: 'cc-q017',
      number: 17,
      tier: 'Intermediate',
      subfield: 'asokan-epigraphy-missions',
      topic: 'Aśoka’s Schism Edict vs. Theravāda Chronicles',
      sourceAnchor: 'Aśoka, Kauśāmbī/Sāñcī/Sārnāth Schism Edict',
      stem: 'What penalty does Emperor Aśoka’s Schism Edict prescribe for any monk or nun who splits the Saṅgha (saṃghaṃ bhākhati)?',
      options: [
        'Execution by royal elephants in Pāṭaliputta',
        'Being dressed in white robes (odātāni dusāni) and expelled to a non-monastic residence (anāvāsa)',
        'Forfeiture of all Pali manuscripts and banishment to Laṅkā',
        'Silence for seven years without attending uposatha',
      ],
      correctIndex: 1,
      correctExplanation:
        'The Schism Pillar Edict (found at Kauśāmbī, Sāñcī, and Sārnāth) commands imperial officials to make schismatic monks or nuns wear white lay garments (odātāni dusāni) and reside in an non-monastic dwelling (anāvāsa)—i.e., forced disrobing/expulsion.',
      teachingTakeaway: 'White robes + non-residence (anāvāsa) = imperial enforcement of Vinaya disrobing against schismatics.',
      distractorAnalysis: {
        0: {
          trapName: 'Cruelty Myth',
          whyTempting: 'Buddhist legends sometimes portray pre-conversion Aśoka as "Caṇḍāśoka."',
          refutation: 'The Schism Edict reflects post-conversion Aśoka upholding Vinaya without capital punishment (and Mahāvaṃsa depicts him horrified when an overzealous minister kills monks).',
        },
        2: {
          trapName: 'Anachronistic Exile',
          whyTempting: 'Laṅkā became the refuge of Theravāda.',
          refutation: 'White-robe disrobing to an anāvāsa was local expulsion from the vihāra, not deportation to Sri Lanka or confiscation of nonexistent books.',
        },
        3: {
          trapName: 'Chronicler Reversal',
          whyTempting: 'The 7-year suspension of uposatha appears in the Mahāvaṃsa crisis.',
          refutation: 'Seven years without uposatha was the symptom of the crisis before Aśoka acted, not the penalty in the Schism Edict.',
        },
      },
    },
    {
      id: 'cc-q018',
      number: 18,
      tier: 'Intermediate',
      subfield: 'asokan-epigraphy-missions',
      topic: 'Aśoka’s Public Dharma vs. Monastic Dhamma',
      sourceAnchor: 'Aśoka, Major Rock Edicts XII & XIII',
      stem: 'How does the "Dharma" promoted across Aśoka’s Major Rock Edicts differ from the "Dhamma" of the Pāli Nikāyas?',
      options: [
        'The Rock Edicts forbid all animal compassion in order to support Vedic yajñas',
        'The Rock Edicts formulate a non-sectarian imperial civic ethic (ahiṃsā, parental respect, sectarian restraint, dhammavijaya) without mentioning the Four Noble Truths, anattā, or nibbāna',
        'The Rock Edicts focus exclusively on teaching the eight jhānas to Hellenistic kings',
        'The Rock Edicts reject karma and rebirth in favor of Cārvāka empiricism',
      ],
      correctIndex: 1,
      correctExplanation:
        'Aśoka’s public edicts address a pluralistic empire (including Brāhmaṇas, Ājīvikas, Jains, and Greeks), advocating ahiṃsā, care for elders/servants, mutual respect among sects (RE XII), and conquest by Dharma (RE XIII), while reserving explicit Triple-Gem and sutta citations for monastic inscriptions like Bhabra.',
      teachingTakeaway: 'Distinguish Aśoka the pluralistic statesman (Rock Edicts) from Aśoka the Buddhist lay patron (Bhabra/Schism/Lumbinī Edicts).',
      distractorAnalysis: {
        0: {
          trapName: 'Vedic Reversal',
          whyTempting: 'Vedic yajña was dominant before Buddhism.',
          refutation: 'Rock Edict I explicitly restricts animal slaughter and sacrificial feasts in the imperial kitchen.',
        },
        2: {
          trapName: 'Meditation Projection',
          whyTempting: 'RE XIII does mention sending dūtas to five Hellenistic kings.',
          refutation: 'Those diplomatic missions promoted medical care, non-violence, and moral conduct, never technical jhāna meditation.',
        },
        3: {
          trapName: 'Materialist Misreading',
          whyTempting: 'Civic ethics can look secular to modern eyes.',
          refutation: 'Aśoka repeatedly invokes the "next world" (paraloka) and heaven (svarga) as moral incentives.',
        },
      },
    },
    {
      id: 'cc-q019',
      number: 19,
      tier: 'Intermediate',
      subfield: 'oral-transmission-stratigraphy',
      topic: 'Mātikās as Proto-Abhidharma',
      sourceAnchor: 'DN 33–34; Dhammasaṅgaṇī',
      stem: 'What dual function did "mātikās" (topical summary matrices) serve in the transition from early oral suttas to systematic Abhidharma?',
      options: [
        'They served as rhythmic dance notation for lay festival processions',
        'They functioned both as mnemonic skeletons for oral discourse delivery and as the structural outlines expanded into Abhidharma treatises',
        'They were secret encryption keys used to hide Mahāyāna texts from Sthavira monks',
        'They listed only geographical itineraries of the Buddha’s forty-five rains-retreats',
      ],
      correctIndex: 1,
      correctExplanation:
        'In suttas like Saṅgīti (DN 33) and Dasuttara (DN 34), numbered mātikā lists act as mnemonic indices for communal chanting and preaching; later schools expanded these matrices (e.g., Dhammasaṅgaṇī’s triplets and duplets) into full Abhidharma analysis.',
      teachingTakeaway: 'Mātikā ("mother-list") = oral index skeleton first, Abhidharma architecture second.',
      distractorAnalysis: {
        0: {
          trapName: 'Ritual Trivialization',
          whyTempting: 'Oral traditions use rhythm.',
          refutation: 'Mātikās are sober doctrinal inventories of mental and ethical categories, not festival choreography.',
        },
        2: {
          trapName: 'Esoteric Fiction',
          whyTempting: 'Condensed lists can look cryptic to outsiders.',
          refutation: 'Mātikās belong squarely to pre-Mahāyāna Nikāya and Ābhidharmika pedagogy, openly memorized for teaching.',
        },
        3: {
          trapName: 'Biographical Confusion',
          whyTempting: 'Chronicles do list vassa locations.',
          refutation: 'Mātikās categorize dhammas (skandhas, indriyas, cetasikas), not travel logs.',
        },
      },
    },
    {
      id: 'cc-q020',
      number: 20,
      tier: 'Intermediate',
      subfield: 'oral-transmission-stratigraphy',
      topic: 'Writing Down of the Pāli Canon at Aluvihāra',
      sourceAnchor: 'Mahāvaṃsa 33.100–101; Dīpavaṃsa 20.20–21',
      stem: 'According to Sri Lankan chronicles, what twin historical crises compelled monks to write down the Pāli Tipiṭaka and Aṭṭhakathā at Aluvihāra (Mātale) during King Vaṭṭagāmaṇī Abhaya’s reign (1st c. BCE)?',
      options: [
        'Aśoka’s demand for stone copies and a fire at Sāñcī',
        'Severe famine/war (Brāhmaṇatissa peril) threatening oral lineages with extinction, alongside growing sectarian rivalry (Abhayagiri split)',
        'Arrival of Chinese pilgrim Xuanzang requesting palm-leaf exemplars',
        'A royal edict banning all communal chanting in Sri Lankan monasteries',
      ],
      correctIndex: 1,
      correctExplanation:
        'After the devastating twelve-year Brāhmaṇatissa famine and South Indian invasion nearly wiped out surviving bhāṇakas—compounded by the Abhayagiri rift at Mahāvihāra—elders realized oral transmission alone had become too fragile and committed Tipiṭaka and commentaries to books (potthakesu likhāpayuṃ).',
      teachingTakeaway: 'Aluvihāra (1st c. BCE) = writing as survival insurance when famine and schism threatened oral lineages.',
      distractorAnalysis: {
        0: {
          trapName: 'Century & Continent Error',
          whyTempting: 'Aśoka loved stone inscriptions.',
          refutation: 'Aśoka lived in 3rd c. BCE India; Aluvihāra occurred in 1st c. BCE Sri Lanka.',
        },
        2: {
          trapName: '700-Year Anachronism',
          whyTempting: 'Chinese pilgrims did collect manuscripts.',
          refutation: 'Xuanzang traveled in the 7th century CE, ~700 years after Vaṭṭagāmaṇī Abhaya.',
        },
        3: {
          trapName: 'Banning Myth',
          whyTempting: 'Hostile kings sometimes persecuted monks.',
          refutation: 'Vaṭṭagāmaṇī was a patron (though aligned with Abhayagiri); the Mahāvihāra elders themselves initiated the writing to save the dhamma.',
        },
      },
    },
    {
      id: 'cc-q021',
      number: 21,
      tier: 'Intermediate',
      subfield: 'canonical-hermeneutics',
      topic: 'The Four Mahāpadesas',
      sourceAnchor: 'DN 16.4.7–11; AN 4.180',
      stem: 'Under the Four Great References (Cattāro Mahāpadesā), what is the exact test applied when a monk says, "I heard this directly from the mouth of the Blessed One"?',
      options: [
        'Accept it immediately because direct eyewitness testimony overrides written collections',
        'Neither applaud nor reject it outright; lay it alongside the Sutta and compare it with the Vinaya',
        'Reject it automatically because no living monk could remember the Buddha accurately',
        'Submit it to a royal magistrate to verify the monk’s ordination certificate',
      ],
      correctIndex: 1,
      correctExplanation:
        'DN 16 and AN 4.180 prescribe epistemic suspension (n’eva abhinanditabbaṃ nappaṭikkositabbaṃ) followed by rigorous cross-checking against Sutta and Vinaya (sutte otāretabbāni, vinaye sandassetabbāni).',
      teachingTakeaway: 'Pedigree claims trigger verification, never blind reverence or reflexive cynicism.',
      distractorAnalysis: {
        0: {
          trapName: 'Eyewitness Fallacy',
          whyTempting: 'Direct audition sounds like the highest possible evidence.',
          refutation: 'Even direct-audition claims are explicitly subjected to Sutta-Vinaya verification because memory and understanding are fallible.',
        },
        2: {
          trapName: 'Cynical Dismissal',
          whyTempting: 'Oral claims can easily be fabricated.',
          refutation: 'The text explicitly forbids immediate rejection (na paṭikkositabbaṃ) prior to testing.',
        },
        3: {
          trapName: 'Secular Substitution',
          whyTempting: 'State officials sometimes policed monastic boundaries later.',
          refutation: 'The Mahāpadesas are internal doctrinal-disciplinary coherence tests, not civil credential checks.',
        },
      },
    },
    {
      id: 'cc-q022',
      number: 22,
      tier: 'Intermediate',
      subfield: 'canonical-hermeneutics',
      topic: 'The Four Reliances (Catuḥpratisaraṇa)',
      sourceAnchor: 'Mahāvyutpatti 1545–1549; Nettippakaraṇa precursors',
      stem: 'Which sequence accurately lists the Four Reliances (Catuḥpratisaraṇa / Catuppaṭisaraṇa) of Buddhist hermeneutics?',
      options: [
        'Rely on the elder not the text; the letter not the meaning; the literal not the figurative; sense-perception not wisdom',
        'Rely on the dharma not the person; the meaning (artha) not the letter (vyañjana); definitive meaning (nītārtha) not interpretable meaning (neyārtha); direct gnosis (jñāna) not ordinary consciousness (vijñāna)',
        'Rely on the king not the Saṅgha; Sanskrit not Prakrit; Abhidharma not Sūtra; monastic vows not insight',
        'Rely on oral chant not written scrolls; Pāli not Gāndhārī; majority vote not elders; miracle reports not Vinaya',
      ],
      correctIndex: 1,
      correctExplanation:
        'The Four Reliances systematically prioritize teaching over teacher-cult (dharma > pudgala), semantics over pedantry (artha > vyañjana), ultimate clarity over provisional accommodation (nītārtha > neyārtha), and non-dual insight over conceptual cognition (jñāna > vijñāna).',
      teachingTakeaway: 'Dharma > Person; Meaning > Letter; Definitive > Provisional; Wisdom > Discursive Thought.',
      distractorAnalysis: {
        0: {
          trapName: 'Exact Inversion',
          whyTempting: 'It contains all the right vocabulary pairs scrambled backwards.',
          refutation: 'Every single pair here reverses the canonical priority.',
        },
        2: {
          trapName: 'Institutional Distortion',
          whyTempting: 'Political patronage and Abhidharma prestige played historical roles.',
          refutation: 'The Four Reliances are hermeneutical principles of insight, never political or linguistic hierarchies.',
        },
        3: {
          trapName: 'Media Bias',
          whyTempting: 'Oral vs. written debates existed at Aluvihāra.',
          refutation: 'Catuḥpratisaraṇa addresses interpretive depth rather than writing media or regional Prakrit dialects.',
        },
      },
    },
    {
      id: 'cc-q023',
      number: 23,
      tier: 'Advanced',
      subfield: 'oral-transmission-stratigraphy',
      topic: 'Gāndhārī Kharoṣṭhī Birch-Bark Scrolls',
      sourceAnchor: 'British Library / Senior / Schøyen Gāndhārī Collections (1st c. BCE–3rd c. CE)',
      stem: 'How have the Gāndhārī Kharoṣṭhī birch-bark manuscripts (1st c. BCE–3rd c. CE) transformed modern understanding of early canonization?',
      options: [
        'They prove that the Pāli Tipiṭaka was translated from Classical Tibetan',
        'As the oldest surviving Buddhist manuscripts, they provide direct physical witnesses to non-Pāli (largely Dharmaguptaka/Sarvāstivāda) early canons, showing shared sutta cores alongside distinct regional genres and commentaries',
        'They contain the complete minutes of Moggaliputta Tissa’s Third Council at Pāṭaliputta',
        'They show that oral transmission never existed and the Buddha himself wrote birch-bark scrolls',
      ],
      correctIndex: 1,
      correctExplanation:
        'Dating back to the 1st century BCE–early centuries CE in Greater Gandhāra, these birch-bark scrolls (e.g., Gāndhārī Dharmapada, Rhinoceros Sūtra, Saṃgīti-sūtra commentary) offer the earliest extant physical manuscripts, confirming an early shared core alongside plural northwest Middle Indo-Aryan canonical traditions.',
      teachingTakeaway: 'Gāndhārī scrolls = oldest surviving Buddhist manuscripts, proving early canonical plurality beyond Pāli.',
      distractorAnalysis: {
        0: {
          trapName: 'Anachronistic Origin',
          whyTempting: 'Tibetan preserves huge canon translations.',
          refutation: 'Tibetan script and translations began in the 7th century CE, ~700+ years after the earliest Gāndhārī scrolls.',
        },
        2: {
          trapName: 'Wrong Geography & School',
          whyTempting: 'The scrolls date near the post-Aśokan centuries.',
          refutation: 'The Gāndhārī collections belong to northwest India (largely Dharmaguptaka/Sarvāstivāda), not Pāṭaliputta Theravāda chronicles.',
        },
        3: {
          trapName: 'Anti-Oral Fallacy',
          whyTempting: 'Early manuscript dates surprise students used to late palm-leaf dates.',
          refutation: 'Even 1st-century BCE Gāndhārī scrolls still sit ~350 years after the Buddha and exhibit clear oral-formulaic features.',
        },
      },
    },
    {
      id: 'cc-q024',
      number: 24,
      tier: 'Advanced',
      subfield: 'oral-transmission-stratigraphy',
      topic: 'Parry–Lord vs. Buddhist Orality',
      sourceAnchor: 'Lance Cousins, Mark Allon, Alexander Wynne on Early Buddhist Orality',
      stem: 'Why do scholars like Lance Cousins and Mark Allon qualify or reject applying the Parry–Lord model of Homeric oral-formulaic improvisation directly to the early Pāli Nikāyas?',
      options: [
        'Because the Pāli Nikāyas were actually composed silently on palm leaves in 480 BCE',
        'Because Buddhist oral transmission relied on communal unison chanting (saṅgīti), rigid peyyāla repetition, and mātikā scaffolding aimed at faithful preservation rather than solo bardic performance improvisation',
        'Because Pāli suttas contain no repeated formulas or stock phrases whatsoever',
        'Because bhāṇakas were forbidden to memorize prose and preserved only 4-line verses',
      ],
      correctIndex: 1,
      correctExplanation:
        'Unlike solo Yugoslav or Homeric bards improvising variations in real time before an audience, Buddhist bhāṇakas transmitted fixed, heavily patterned prose and verse through collective rehearsal (saṅgīti) and verbatim-oriented mnemonic scaffolding.',
      teachingTakeaway: 'Buddhist orality = collective conservative liturgy (saṅgīti), not solo epic improvisation.',
      distractorAnalysis: {
        0: {
          trapName: 'Premature Writing Myth',
          whyTempting: 'Rejecting oral improvisation might suggest writing from the start.',
          refutation: 'Cousins and Allon fully affirm centuries of orality—they simply distinguish conservative communal orality from solo epic improvisation.',
        },
        2: {
          trapName: 'Factual Inversion',
          whyTempting: 'Formulas are associated with Parry–Lord.',
          refutation: 'Pāli suttas are famously saturated with stock formulas (pericopes)—precisely as stabilization anchors for collective memorization.',
        },
        3: {
          trapName: 'Genre Error',
          whyTempting: 'Verse is easier to memorize in many cultures.',
          refutation: 'The vast majority of the four Nikāyas memorized by bhāṇakas is rhythmic, formulaic prose.',
        },
      },
    },
    {
      id: 'cc-q025',
      number: 25,
      tier: 'Advanced',
      subfield: 'third-council-pataliputta',
      topic: 'Northern Silence on the Third Council',
      sourceAnchor: 'Dīpavaṃsa 7 vs. Vasumitra & Chinese Vinayas',
      stem: 'What critical historiographical conclusion follows from the fact that Northern Sanskrit, Tibetan, and Chinese Buddhist traditions contain no record of Moggaliputta Tissa’s Third Council at Pāṭaliputta?',
      options: [
        'That Emperor Aśoka never existed and his edicts were forged in Sri Lanka',
        'That the Pāṭaliputta council was most likely a regional Vibhajjavāda/Theravāda institutional purification retrospectively elevated into a pan-Buddhist "Third Council"',
        'That Northern Buddhists destroyed all records of the council to hide their defeat in the Kathāvatthu',
        'That the First and Second Councils at Rājagaha and Vesālī must also have been Sri Lankan inventions',
      ],
      correctIndex: 1,
      correctExplanation:
        'Whereas Rājagaha (First) and Vesālī (Second) are attested across all major extant Vinaya traditions (Theravāda, Sarvāstivāda, Dharmaguptaka, Mahīśāsaka, Mahāsāṃghika), Pāṭaliputta under Moggaliputta Tissa is exclusively Theravāda, pointing to a regional Vibhajjavāda consolidation rather than an all-India council.',
      teachingTakeaway: 'Cross-tradition attestation distinguishes pan-Buddhist councils (1 & 2) from sectarian/regional councils (3).',
      distractorAnalysis: {
        0: {
          trapName: 'Hyper-Skepticism',
          whyTempting: 'Questioning chronicle details can slide into total skepticism.',
          refutation: 'Aśoka and his anti-schism interventions are independently confirmed by contemporary Prakrit inscriptions across India.',
        },
        2: {
          trapName: 'Conspiracy Projection',
          whyTempting: 'Sectarian polemics did omit rival triumphs.',
          refutation: 'Northern sources openly record Aśoka and even controversies at Pāṭaliputta (e.g., over Mahādeva), making deliberate suppression of a pan-Indian Moggaliputta council implausible.',
        },
        3: {
          trapName: 'Over-Generalization',
          whyTempting: 'Grouping all three Pāli council accounts together.',
          refutation: 'Precisely because Northern Vinayas independently confirm Rājagaha and Vesālī, their silence on Pāṭaliputta is diagnostically telling.',
        },
      },
    },
    {
      id: 'cc-q026',
      number: 26,
      tier: 'Advanced',
      subfield: 'asokan-epigraphy-missions',
      topic: 'Archaeological Corroboration of Missions',
      sourceAnchor: 'Sāñcī / Sonari Reliquary Inscriptions; Mahāvaṃsa 12',
      stem: 'Which archaeological discovery directly corroborates names preserved in the Mahāvaṃsa’s account of Moggaliputta Tissa’s post-Third Council missionary dispatches?',
      options: [
        'A golden tablet in Rangoon signed by Soṇa and Uttara',
        'Reliquary caskets at Sāñcī and Sonari inscribed in Brāhmī with the names Majjhima and Kassapagotta as "teachers of the Himavanta"',
        'A Greek scroll at Alexandria praising Mahinda’s translation of the Kathāvatthu',
        'A copper charter at Aluvihāra signed by Emperor Aśoka himself',
      ],
      correctIndex: 1,
      correctExplanation:
        'Nineteenth-century excavations at Stūpa No. 2 at Sāñcī and nearby Sonari uncovered stone relic caskets inscribed in early Brāhmī with "Sapurisa Majjhima" and "Kāsapagota, Hemavatācariya" ("teacher of the Himavanta"), matching the Himavanta mission named in Mahāvaṃsa 12 and Samantapāsādikā.',
      teachingTakeaway: 'Sāñcī relic inscriptions confirm the Mahāvaṃsa preserves authentic historical missionary memory.',
      distractorAnalysis: {
        0: {
          trapName: 'Fabricated Artifact',
          whyTempting: 'Soṇa and Uttara’s mission to Suvaṇṇabhūmi is famous in Southeast Asia.',
          refutation: 'No contemporary 3rd-c. BCE golden tablet signed by Soṇa and Uttara has ever been found in Rangoon.',
        },
        2: {
          trapName: 'Hellenistic Overreach',
          whyTempting: 'Aśoka’s RE XIII mentions Greek kings like Ptolemy II of Egypt.',
          refutation: 'No Alexandrian scroll mentioning Mahinda or the Kathāvatthu exists.',
        },
        3: {
          trapName: 'Chronology & Geography Error',
          whyTempting: 'Aluvihāra is a key canonical site.',
          refutation: 'Aluvihāra occurred in 1st-century BCE Sri Lanka, two centuries after Aśoka.',
        },
      },
    },
    {
      id: 'cc-q027',
      number: 27,
      tier: 'Advanced',
      subfield: 'asokan-epigraphy-missions',
      topic: 'Bhabra Edict & Open Canon',
      sourceAnchor: 'Aśoka, Bhabra Edict',
      stem: 'What does the Bhabra Edict’s famous phrase "e kechi bhaṃte bhagavatā budhena bhāsite save se subhāsite vā" ("whatever was spoken by the Blessed Buddha, all that is well spoken") indicate—especially when contrasted with later Mahāyāna formulas?',
      options: [
        'Aśoka had already accepted the Lotus Sūtra as buddhavacana',
        'Aśoka equated buddhavacana with what the historical Buddha spoke, whereas later Mahāyāna (e.g., Adhyāśayasaṃcodana) inverted the direction to "whatever is well spoken is the word of the Buddha"',
        'Aśoka rejected all oral discourses unless written in Kharosthī',
        'Aśoka declared his own Rock Edicts equal to the Pātimokkha',
      ],
      correctIndex: 1,
      correctExplanation:
        'Aśoka’s statement moves from source to quality ("everything spoken by the Buddha is well spoken"), reflecting a traditional historical anchor, whereas later Mahāyāna apologetics reversed the quantifier ("everything well spoken is spoken by the Buddha") to legitimize newly emerging sūtras.',
      teachingTakeaway: 'Direction of the quantifier matters: "All Buddha-speech is well spoken" (Bhabra) vs. "All well-spoken truth is Buddha-speech" (later Mahāyāna).',
      distractorAnalysis: {
        0: {
          trapName: 'Anachronistic Inclusion',
          whyTempting: 'Mahāyāna quotes Aśoka’s phrase fondly.',
          refutation: 'The Lotus Sūtra emerged centuries after Aśoka.',
        },
        2: {
          trapName: 'Script Confusion',
          whyTempting: 'Kharoṣṭhī was used in Aśoka’s northwestern edicts.',
          refutation: 'Bhabra itself is in Brāhmī script and explicitly urges monks and laity to "hear and reflect upon" (suṇeyu ca upadhāleyu ca) the seven texts.',
        },
        3: {
          trapName: 'Hubris Projection',
          whyTempting: 'Aśoka calls his own edicts "dhammalipi."',
          refutation: 'In Bhabra, Aśoka addresses the Saṅgha humbly as a lay devotee deferring to the Triple Gem, never equating his decrees with Pātimokkha.',
        },
      },
    },
    {
      id: 'cc-q028',
      number: 28,
      tier: 'Advanced',
      subfield: 'canonical-hermeneutics',
      topic: 'Early Sandhāya-bhāṣita Precursors',
      sourceAnchor: 'Dhammapada 294; Nettippakaraṇa',
      stem: 'How does Dhammapada 294 ("Having slain mother and father and two warrior kings... the brahmin walks untroubled") illustrate early canonical precursors to later sandhābhāṣā ("intentional/allusive language")?',
      options: [
        'It literally recommends patricide and regicide as Tantric antinomian rituals',
        'It uses deliberately shocking conventional nouns ("mother" = craving, "father" = conceit, "two kings" = eternalism and annihilationism) whose true referent is psychological defilement',
        'It was inserted by Devadatta during his attempt to murder King Bimbisāra',
        'It proves the early Pāli canon contained secret spells for political revolution',
      ],
      correctIndex: 1,
      correctExplanation:
        'Dhammapada 294 (explicated by the Dhammapada-aṭṭhakathā and cited alongside Nettippakaraṇa’s interpretive tools) employs paradoxical, shock-value allegory (sandhāya bhāsitaṃ) where "mother" denotes taṇhā (craving), "father" asmimāna (conceit), and "two kings" the two extreme views—foreshadowing later Mahāyāna abhisandhi and Tantric sandhyābhāṣā.',
      teachingTakeaway: 'Shock-metaphor hermeneutics didn’t begin with Tantra; Dhp 294 already demands allegorical decoding.',
      distractorAnalysis: {
        0: {
          trapName: 'Literalism Trap (AN 2.25)',
          whyTempting: 'The verse uses blunt words for killing parents and kings.',
          refutation: 'Killing parents is one of the five ānantariya crimes in Vinaya and Nikāyas; reading Dhp 294 literally violates both Vinaya and Sutta.',
        },
        2: {
          trapName: 'Narrative Invention',
          whyTempting: 'Devadatta did incite Ajātasattu to kill Bimbisāra.',
          refutation: 'Dhp 294 is attributed to the Buddha explaining the arahant Bhaddiya/Lakuṇṭaka Bhaddiya’s liberation, never to Devadatta.',
        },
        3: {
          trapName: 'Political Misreading',
          whyTempting: 'Mention of killing kings sounds seditious.',
          refutation: 'In Sutta-Vinaya context, the two kings symbolize philosophical extremes (sassata and uccheda views).',
        },
      },
    },
    {
      id: 'cc-q029',
      number: 29,
      tier: 'Advanced',
      subfield: 'oral-transmission-stratigraphy',
      topic: 'Bhāṇaka Disagreements in Commentaries',
      sourceAnchor: 'Sumaṅgalavilāsinī I.15; Papañcasūdanī',
      stem: 'What do recorded disagreements between the Dīghabhāṇakas and Majjhimabhāṇakas in Buddhaghosa’s commentaries reveal about canon formation?',
      options: [
        'That the two guilds fought a violent war in Anurādhapura over monastic property',
        'That even within Theravāda, distinct oral reciter lineages preserved slightly differing lists of canonical books and biographical details prior to manuscript standardization',
        'That the Majjhimabhāṇakas secretly belonged to the Sarvāstivāda school',
        'That Buddhaghosa invented all the Nikāyas from scratch in the 5th century CE',
      ],
      correctIndex: 1,
      correctExplanation:
        'Buddhaghosa faithfully notes where Dīghabhāṇakas and Majjhimabhāṇakas diverge—for example, on whether Khuddaka texts like Cariyāpiṭaka and Buddhavaṃsa belonged to the Rājagaha recitation, or whether Prince Siddhattha saw the four sights in one day or across intervals—proving parallel guild traditions within a single school.',
      teachingTakeaway: 'Internal bhāṇaka disagreements are a scholarly goldmine: they reveal living oral strata beneath the unified Pāli Tipiṭaka.',
      distractorAnalysis: {
        0: {
          trapName: 'Violent Conflict Projection',
          whyTempting: 'Sectarian friction did occur later between Mahāvihāra and Abhayagiri.',
          refutation: 'Bhāṇaka differences were scholarly-mnemonic variations amicably documented inside Mahāvihāra commentaries.',
        },
        2: {
          trapName: 'Sectarian Misattribution',
          whyTempting: 'Sarvāstivāda also had a Madhyamāgama.',
          refutation: 'The Pāli Majjhimabhāṇakas were orthodox Theravāda reciters of the Majjhima Nikāya, not Sarvāstivādins.',
        },
        3: {
          trapName: 'Hyper-Late Fabrication Myth',
          whyTempting: 'Buddhaghosa translated Sinhala commentaries into Pāli.',
          refutation: 'Buddhaghosa explicitly cites pre-existing Sinhala Aṭṭhakathās and early bhāṇaka memories; Gāndhārī and Āgama parallels confirm pre-Buddhaghosa antiquity.',
        },
      },
    },
    {
      id: 'cc-q030',
      number: 30,
      tier: 'Advanced',
      subfield: 'vinaya-jurisprudence',
      topic: 'Four Vinaya Mahāpadesas',
      sourceAnchor: 'Vinaya Piṭaka, Mahāvagga VI.40',
      stem: 'Besides the Sutta-authenticating Four Mahāpadesas of DN 16, how do the Vinaya’s own "Cattāro Mahāpadesā" (Mahāvagga VI.40) adjudicate items or practices not explicitly mentioned by the Buddha?',
      options: [
        'Anything unmentioned is automatically classified as a pārājika offense',
        'Whatever unmentioned item conforms to what is unallowable (akappiya) and opposes what is allowable (kappiya) is unallowable, whereas whatever conforms to the allowable and opposes the unallowable is permitted',
        'Monks must wait for a cosmic Bodhisattva to issue a new Vinaya every 500 years',
        'Local kings decide all unmentioned dietary and robe rules by decree',
      ],
      correctIndex: 1,
      correctExplanation:
        'Mahāvagga VI.40 provides a dynamic analogical rule of jurisprudence: unmentioned things are judged by structural affinity (anulometi) to explicitly forbidden (akappiya) vs. permitted (kappiya) precedents—allowing Vinaya to adapt to new climates, technologies, and foods.',
      teachingTakeaway: 'Vinaya has its own built-in analogical engine (kappiya/akappiya conformity) for unprecedented situations.',
      distractorAnalysis: {
        0: {
          trapName: 'Rigid Absolutism',
          whyTempting: 'Mahākassapa’s freeze at Rājagaha sounds rigidly conservative.',
          refutation: 'Even without repealing old rules, Mahāvagga VI.40 builds analogical flexibility for novel, unmentioned items.',
        },
        2: {
          trapName: 'Eschatological Projection',
          whyTempting: 'Maitreya beliefs appear later.',
          refutation: 'Mahāvagga VI.40 equips present-day Vinaya elders to decide immediately without waiting for a future Buddha.',
        },
        3: {
          trapName: 'Royal Sovereignty Confusion',
          whyTempting: 'Bimbisāra and Aśoka influenced external timing/enforcement.',
          refutation: 'Internal kappiya/akappiya judgments remain strictly within monastic Vinaya reasoning.',
        },
      },
    },
    {
      id: 'cc-q031',
      number: 31,
      tier: 'Advanced',
      subfield: 'canonical-hermeneutics',
      topic: 'Why Abhidhamma Is Absent from DN 16’s Mahāpadesas',
      sourceAnchor: 'DN 16.4.7–11; AN 4.180',
      stem: 'Why does the omission of "Abhidhamma" from the Four Mahāpadesas ("lay it alongside Sutta, compare it with Vinaya") matter for textual stratigraphy?',
      options: [
        'It proves the Buddha condemned all analytical psychology as unwholesome',
        'It indicates that at the time the Mahāpadesa pericope was formulated, the authoritative baseline consisted of Sutta and Vinaya—prior to the crystallization of a distinct third Abhidhamma Piṭaka',
        'It shows that Abhidhamma was secretly hidden inside the Vinaya’s Parivāra',
        'It demonstrates that the Mahāpadesas were invented by Sautrāntika scholars in the 4th century CE',
      ],
      correctIndex: 1,
      correctExplanation:
        'Across early Nikāya formulas (DN 16, AN 4.180, Cv XI), the canon is consistently twofold—Dhamma/Sutta and Vinaya—confirming modern stratigraphic consensus that the Abhidhamma Piṭaka matured as a third basket after the Mahāpadesa standard was already fixed.',
      teachingTakeaway: '"Dhamma-Vinaya" / "Sutta-Vinaya" (twofold) precedes "Tipiṭaka" (threefold) in early canonical strata.',
      distractorAnalysis: {
        0: {
          trapName: 'Anti-Analytical Leap',
          whyTempting: 'Sautrāntikas later questioned Abhidharma status.',
          refutation: 'Early suttas themselves contain proto-Abhidhamma mātikās (DN 33, MN 111); absence as a third basket reflects chronological stratigraphy, not condemnation of analysis.',
        },
        2: {
          trapName: 'Parivāra Confusion',
          whyTempting: 'Parivāra is a late Vinaya handbook/index.',
          refutation: 'Parivāra is a Vinaya summary, not a hidden container for the seven Abhidhamma books.',
        },
        3: {
          trapName: 'Reverse Chronology',
          whyTempting: 'Sautrāntikas loved appealing only to Sūtras.',
          refutation: 'The Mahāpadesas appear in Pāli DN 16, AN 4.180, and parallel Āgamas centuries before the Sautrāntika school arose.',
        },
      },
    },
    {
      id: 'cc-q032',
      number: 32,
      tier: 'Expert',
      subfield: 'second-council-vesali',
      topic: 'Distinguishing Vesālī from the Mahāsāṃghika Split',
      sourceAnchor: 'Nattier & Prebish (1977); Mahāsāṃghika Vinaya vs. Dīpavaṃsa 5',
      stem: 'Which piece of textual evidence most decisively refutes the older claim that the Mahāsāṃghika school originated as the defeated Vajjiputtaka laxists of the Second Council at Vesālī?',
      options: [
        'The Mahāsāṃghikas never possessed a Vinaya Piṭaka of their own',
        'The extant Mahāsāṃghika Vinaya itself records the Second Council at Vesālī and condemns the Vajjiputtakas’ practice of soliciting gold and silver',
        'Cullavagga XII explicitly states that Mahādeva led the Vajjiputtaka monks at Vesālī',
        'Aśoka’s Bhabra Edict explicitly calls the Vajjiputtakas "orthodox Sthaviras"',
      ],
      correctIndex: 1,
      correctExplanation:
        'As Nattier & Prebish and other Vinaya scholars demonstrated, the Mahāsāṃghika Vinaya’s own account of the 700-council at Vesālī condemns the acceptance of gold and silver—making it untenable to identify the Mahāsāṃghikas with the condemned Vesālī laxists.',
      teachingTakeaway: 'When the alleged "defeated party’s" own lawbook condemns the very offense at issue, the conflation collapses.',
      distractorAnalysis: {
        0: {
          trapName: 'Factual Falsehood',
          whyTempting: 'People assume Mahāsāṃghikas are proto-Mahāyānists who cared less for Vinaya.',
          refutation: 'The Mahāsāṃghika Vinaya survives intact in Chinese translation (Faxian’s version, T. 1425) and its Bhikṣuṇī-vinaya in Sanskrit/Hybrid Sanskrit.',
        },
        2: {
          trapName: 'Textual Fabrication',
          whyTempting: 'Mahādeva’s Five Points are often linked to Mahāsāṃghika origins.',
          refutation: 'Mahādeva is nowhere mentioned in Cullavagga XII.',
        },
        3: {
          trapName: 'Epigraphic Invention',
          whyTempting: 'Bhabra addresses the Māgadha Saṅgha.',
          refutation: 'The Bhabra Edict contains no sectarian names whatsoever—no Vajjiputtaka, Sthavira, or Mahāsāṃghika.',
        },
      },
    },
    {
      id: 'cc-q033',
      number: 33,
      tier: 'Expert',
      subfield: 'canonical-hermeneutics',
      topic: 'How Early Theravāda vs. Madhyamaka Deploy AN 2.25',
      sourceAnchor: 'Manorathapūraṇī II.118; Kathāvatthu-aṭṭhakathā vs. Prasannapadā',
      stem: 'How do classical Theravāda commentaries and Nāgārjuna/Candrakīrti’s Madhyamaka differently apply the nītattha/neyyattha distinction of AN 2.25?',
      options: [
        'Theravāda rejects AN 2.25 entirely, whereas Madhyamaka invents it',
        'Theravāda classifies conventional person-talk (puggala, satta) as neyyattha and ultimate khandha/anattā analysis as nītattha; Madhyamaka classifies svabhāva-oriented Abhidharma teachings as neyārtha and śūnyatā sūtras as nītārtha',
        'Theravāda treats all Jātakas as nītattha, while Madhyamaka treats only Vinaya rules as nītārtha',
        'Both schools agree that every discourse containing the word "self" (attā) must be excised from the canon',
      ],
      correctIndex: 1,
      correctExplanation:
        'In Theravāda (Manorathapūraṇī on AN 2.25; Kathāvatthu debate vs. Pudgalavādins), statements using "person" or "being" are neyyattha whereas impersonal dhammas/anattā are nītattha; Madhyamaka preserves the exact AN 2.25 / Catuḥpratisaraṇa structure while demoting intrinsic-nature (svabhāva) dharma talk to neyārtha and elevating śūnyatā to nītārtha.',
      teachingTakeaway: 'Same hermeneutic machine (AN 2.25), shifted ontological fulcrum.',
      distractorAnalysis: {
        0: {
          trapName: 'Attribution Error',
          whyTempting: 'Nītārtha/neyārtha is heavily famous in Tibetan Madhyamaka.',
          refutation: 'AN 2.25 is an original early Pāli Nikāya sutta explicitly commented on in Theravāda before Nāgārjuna.',
        },
        2: {
          trapName: 'Genre Caricature',
          whyTempting: 'Jātakas are narrative and Vinaya is prescriptive.',
          refutation: 'Neither school maps nītattha/neyyattha mechanically onto Jātaka vs. Vinaya.',
        },
        3: {
          trapName: 'Censorship Myth',
          whyTempting: 'Anattā seems hostile to the word attā.',
          refutation: 'Neither school deletes verses like Dhp 160 ("attā hi attano nātho"); both keep the text intact and classify its sense as conventional/reflexive.',
        },
      },
    },
    {
      id: 'cc-q034',
      number: 34,
      tier: 'Expert',
      subfield: 'asokan-epigraphy-missions',
      topic: 'Debate Over "Vinayasamukase" in the Bhabra Edict',
      sourceAnchor: 'Bhabra Edict; Schopen, Norman, Rhys Davids',
      stem: 'Why has the first of Aśoka’s seven recommended texts in the Bhabra Edict—"Vinayasamukase"—generated intense philological debate among scholars?',
      options: [
        'Because the stone is completely illegible at that line',
        'Because unlike the other six titles—which match known Nikāya/Suttanipāta titles fairly closely—"Vinayasamukase" ("Exaltation of Discipline") does not correspond unambiguously to a single extant sutta title, eliciting competing identifications (e.g., Dhammacakkappavattana, Pātimokkha, Atthavasa Vagga, Tuvaṭaka Sutta)',
        'Because it is written in Greek rather than Brāhmī Prakrit',
        'Because it explicitly refers to the Mahāvaṃsa chronicle',
      ],
      correctIndex: 1,
      correctExplanation:
        'While Lāghulovāde (MN 61), Munigāthā (Sn 1.12), Anāgatabhayāni (AN 5.77–80), and Aliyavasāni (AN 4.28) match known titles transparently, "Vinayasamukase" (Skt. Vinayasamutkarṣa) has no exact verbatim match in the Pāli index, prompting proposals ranging from the Pātimokkha prologue and AN 2.18–20 (Atthavasa Vagga) to Sn 4.14 (Tuvaṭaka Sutta) and SN 56.11.',
      teachingTakeaway: 'Bhabra’s one ambiguous title ("Vinayasamukase") reminds us that pre-canonical titles were not yet frozen to our printed editions.',
      distractorAnalysis: {
        0: {
          trapName: 'Paleographic Excuse',
          whyTempting: 'Many inscriptions are damaged.',
          refutation: 'The Brāhmī characters for Vi-na-ya-sa-mu-ka-se are clearly readable on the Calcutta-Bairat stone.',
        },
        2: {
          trapName: 'Kandahar Mixing',
          whyTempting: 'Aśoka did issue Greek and Aramaic edicts at Kandahar.',
          refutation: 'Bhabra (from Bairat in Rajasthan) is entirely in Māgadhī-inflected Prakrit in Brāhmī script.',
        },
        3: {
          trapName: '700-Year Inversion',
          whyTempting: 'Both mention Vinaya and Aśoka.',
          refutation: 'The Mahāvaṃsa was composed ~700 years after Aśoka in Sri Lanka.',
        },
      },
    },
    {
      id: 'cc-q035',
      number: 35,
      tier: 'Basic',
      subfield: 'first-council-rajagaha',
      topic: 'Patron and Venue of First Council',
      sourceAnchor: 'Vinaya Cullavagga XI; Samantapāsādikā',
      stem: 'Under which king’s sponsorship and at what specific site was the First Council held?',
      options: [
        'King Bimbisāra at Jetavana Monastery in Sāvatthī',
        'King Ajātasattu at the Sattapaṇṇi Cave near Rājagaha',
        'King Kālāsoka at Vālikārāma in Vesālī',
        'King Aśoka at Asokārāma in Pāṭaliputta',
      ],
      correctIndex: 1,
      correctExplanation:
        'King Ajātasattu of Magadha constructed the pavilion at the entrance to Sattapaṇṇi (Saptaparṇī) Cave on Mount Vebhāra outside Rājagaha for the 500 elders during the first rains-retreat after the parinibbāna.',
      teachingTakeaway: 'First Council = Ajātasattu + Sattapaṇṇi Cave + Rājagaha.',
      distractorAnalysis: {
        0: {
          trapName: 'Predecessor Swap',
          whyTempting: 'Bimbisāra was the Buddha’s famous early Magadhan patron.',
          refutation: 'Bimbisāra had been deposed and killed by his son Ajātasattu years before the parinibbāna.',
        },
        2: {
          trapName: 'Second Council Swap',
          whyTempting: 'Kālāsoka and Vālikārāma are authentic council details.',
          refutation: 'They belong to the Second Council at Vesālī a century later.',
        },
        3: {
          trapName: 'Third Council Swap',
          whyTempting: 'Aśoka and Asokārāma are authentic council details.',
          refutation: 'They belong to the Theravāda Third Council at Pāṭaliputta.',
        },
      },
    },
    {
      id: 'cc-q036',
      number: 36,
      tier: 'Basic',
      subfield: 'vinaya-jurisprudence',
      topic: 'Four Groups of Pārājika',
      sourceAnchor: 'Vinaya Piṭaka, Suttavibhaṅga (Pārājika 1–4)',
      stem: 'In the Pātimokkha code recited at Uposatha, what is the consequence of committing any of the four pārājika offenses (sexual intercourse, theft, intentional killing of a human, falsely claiming superhuman attainment)?',
      options: [
        'A brief confession before one fellow monk suffices for restoration',
        'Permanent expulsion ("defeat") from full monastic communion for this lifetime',
        'Three months of silent sweeping in the monastery courtyard',
        'A fine paid in silver to the local village headman',
      ],
      correctIndex: 1,
      correctExplanation:
        'Pārājika ("defeat") entails immediate, irreversible loss of bhikkhu status (asaṃvāsa) with no Vinaya procedure for reinstatement in that lifetime—distinguishing it sharply from rehabilitative saṅghādisesa or confessional pācittiya offenses.',
      teachingTakeaway: 'Pārājika = irreversible loss of communion; every lesser offense has a restorative path.',
      distractorAnalysis: {
        0: {
          trapName: 'Pācittiya Confusion',
          whyTempting: 'Confession restores many Vinaya breaches.',
          refutation: 'Simple confession heals pācittiya and dukkaṭa faults, never pārājika.',
        },
        2: {
          trapName: 'Parivāsa/Mānatta Distortion',
          whyTempting: 'Probation (parivāsa/mānatta) exists for serious offenses.',
          refutation: 'Probation and rehabilitation apply to saṅghādisesa offenses (the 13 next-gravest rules), not pārājika.',
        },
        3: {
          trapName: 'Civil Fine Confusion',
          whyTempting: 'Secular law uses monetary fines.',
          refutation: 'Monks cannot handle money and Vinaya imposes spiritual/communal sanctions, not silver fines.',
        },
      },
    },
    {
      id: 'cc-q037',
      number: 37,
      tier: 'Intermediate',
      subfield: 'oral-transmission-stratigraphy',
      topic: 'Navaṅga Ninefold Classification',
      sourceAnchor: 'MN 22; AN 4.6; Milindapañha',
      stem: 'Before the canonical division into three Piṭakas and five Nikāyas solidified, what earlier ninefold literary taxonomy (navaṅga satthusāsana) classified the Buddha’s teachings?',
      options: [
        'Nine historical councils held from Rājagaha to Gandhāra',
        'Nine literary genres: sutta, geyya, veyyākaraṇa, gāthā, udāna, itivuttaka, jātaka, abbhutadhamma, and vedalla',
        'Nine monastic ranks from novice to patriarch',
        'Nine Sanskrit philosophical systems including Nyāya and Mīmāṃsā',
      ],
      correctIndex: 1,
      correctExplanation:
        'Frequently cited in early suttas (e.g., MN 22 Alagaddūpama Sutta), the navaṅga classifies buddhavacana by formal genre—prose discourse, mixed prose-verse, exposition, verse, inspired utterance, "thus-said," birth-stories, marvels, and catechistic Q&A—prior to Piṭaka/Nikāya organization.',
      teachingTakeaway: 'Navaṅga (9 genres) is older than Tipiṭaka (3 baskets).',
      distractorAnalysis: {
        0: {
          trapName: 'Council Multiplication',
          whyTempting: 'Councils organize canon history.',
          refutation: 'Navaṅga means "nine limbs/genres" of the Dispensation, not nine councils.',
        },
        2: {
          trapName: 'Hierarchy Invention',
          whyTempting: 'Monastic seniority matters in Vinaya.',
          refutation: 'Navaṅga classifies textual forms (sutta, gāthā, jātaka, etc.), not clerical offices.',
        },
        3: {
          trapName: 'Darśana Confusion',
          whyTempting: 'Indian doxographies often count six or nine schools.',
          refutation: 'Navaṅga satthusāsana refers strictly to genres of the Buddha’s own teaching.',
        },
      },
    },
    {
      id: 'cc-q038',
      number: 38,
      tier: 'Intermediate',
      subfield: 'asokan-epigraphy-missions',
      topic: 'Mahinda & Saṅghamittā Mission to Laṅkā',
      sourceAnchor: 'Dīpavaṃsa 12–16; Mahāvaṃsa 12–19; Samantapāsādikā',
      stem: 'In the Pāli chronicles’ account of the post-Third Council mission to Tambapaṇṇi (Sri Lanka), why were both Mahinda and his sister Saṅghamittā sent?',
      options: [
        'Mahinda came only to conquer King Devānampiyatissa militarily, while Saṅghamittā drafted tax laws',
        'Mahinda established the bhikkhu Saṅgha and Vinaya/Sutta transmission, and Saṅghamittā was later summoned with the Bodhi-tree sapling so that Queen Anulā and Sri Lankan women could receive dual-Saṅgha bhikkhunī ordination',
        'Because Sri Lankan law prohibited male monks from teaching the Four Noble Truths',
        'Because Mahinda carried only the Vinaya while Saṅghamittā memorized only the Kathāvatthu',
      ],
      correctIndex: 1,
      correctExplanation:
        'When King Devānampiyatissa’s sister-in-law Anulā sought full ordination, Mahinda explained that under Vinaya rules a bhikkhunī must be ordained by both the bhikkhunī and bhikkhu Saṅghas—leading to the dispatch of Elder Nun Saṅghamittā along with the southern branch of the Bodhi Tree.',
      teachingTakeaway: 'Saṅghamittā’s mission wasn’t symbolic decoration—Vinaya law structurally required a bhikkhunī lineage to ordain women.',
      distractorAnalysis: {
        0: {
          trapName: 'Imperial Militarism Error',
          whyTempting: 'Kings sent envoys for conquest.',
          refutation: 'Mahinda’s mission exemplifies dhammavijaya (spiritual conversion), not military subjugation.',
        },
        2: {
          trapName: 'Teaching Prohibition Myth',
          whyTempting: 'Vinaya regulates interaction with women.',
          refutation: 'Mahinda did teach Anulā and women the Dhamma; what he could not do alone was confer full bhikkhunī upasampadā.',
        },
        3: {
          trapName: 'Arbitrary Division',
          whyTempting: 'Specialists divided oral texts.',
          refutation: 'Mahinda brought the Tipiṭaka and Sinhala commentary tradition; Saṅghamittā’s unique necessity was dual-Saṅgha ordination.',
        },
      },
    },
    {
      id: 'cc-q039',
      number: 39,
      tier: 'Advanced',
      subfield: 'vinaya-jurisprudence',
      topic: 'Adhikaraṇasamatha Seven Procedures',
      sourceAnchor: 'Vinaya Cullavagga IV; Pātimokkha final section',
      stem: 'Why are the seven Adhikaraṇasamatha ("settlement of legal issues") rules placed at the very end of the Pātimokkha recital?',
      options: [
        'Because they are optional meditative visualizations recited only during rainy retreats',
        'Because they provide the complete procedural toolbox—from face-to-face confrontation (sammukhāvinaya) and memory-clearance to majority vote, committee referral (ubbāhikā), and "covering with grass" (tiṇavatthāraka)—for resolving monastic disputes without violence or schism',
        'Because they list seven royal courts to which monks must appeal criminal cases',
        'Because they specify seven ascetic austerities (dhutaṅgas) for forest hermits',
      ],
      correctIndex: 1,
      correctExplanation:
        'The seven Adhikaraṇasamathas (sammukhāvinaya, sativinaya, amūḷhavinaya, paṭiññātakaraṇa, yebhuyyasikā, tassapāpiyyasikā, tiṇavatthāraka) turn the Pātimokkha from a mere list of prohibitions into a self-contained judicial procedural code.',
      teachingTakeaway: 'Pātimokkha ends with procedural law (Adhikaraṇasamatha) so communities know how to settle disputes cleanly.',
      distractorAnalysis: {
        0: {
          trapName: 'Contemplative Reduction',
          whyTempting: 'Samatha usually means calm-abiding meditation!',
          refutation: 'In Vinaya compounds (adhikaraṇa-samatha), samatha means legal "pacification/settlement" of disputes, not jhāna meditation.',
        },
        2: {
          trapName: 'Secular Judiciary Trap',
          whyTempting: 'Legal procedures evoke state courts.',
          refutation: 'All seven mechanisms operate purely inside the monastic assembly.',
        },
        3: {
          trapName: 'Dhutaṅga Confusion',
          whyTempting: 'Numbered lists of ascetic practices exist (13 dhutaṅgas).',
          refutation: 'The seven Adhikaraṇasamathas are legal resolution procedures, not ascetic austerities.',
        },
      },
    },
    {
      id: 'cc-q040',
      number: 40,
      tier: 'Expert',
      subfield: 'oral-transmission-stratigraphy',
      topic: 'Pāli Nikāyas vs. Chinese Āgamas',
      sourceAnchor: 'Comparative Nikāya–Āgama Studies (Anālayo, Akanuma, Yinshun)',
      stem: 'What primary methodological insight emerges from comparing the four Pāli Nikāyas against the four Chinese Āgamas (preserved from Dharmaguptaka, Sarvāstivāda, and related Indian recensions)?',
      options: [
        'That the Chinese Āgamas were translated directly from the modern Pāli Tipiṭaka in the 19th century',
        'That where Pāli Nikāyas and Chinese Āgamas converge in structure and doctrine despite centuries of geographic and sectarian separation, scholars can reliably reconstruct a pre-sectarian early Buddhist core, while divergences expose later school-specific redactions',
        'That the four Āgamas share zero parallel discourses with the Pāli Nikāyas',
        'That the Ekottarikāgama is completely identical word-for-word to the Pāli Aṅguttara Nikāya',
      ],
      correctIndex: 1,
      correctExplanation:
        'Triangulating Pāli (Theravāda) against the Chinese Āgamas—Dīrghāgama (Dharmaguptaka), Madhyamāgama (Sarvāstivāda), Saṃyuktāgama (Sarvāstivāda/Mūlasarvāstivāda), and Ekottarikāgama—functions like comparative textual genetics: deep agreement across split lineages points back to a shared early oral stratum before sectarian drift.',
      teachingTakeaway: 'Nikāya + Āgama + Gāndhārī triangulation is the gold standard for recovering pre-sectarian early Buddhism.',
      distractorAnalysis: {
        0: {
          trapName: 'Reverse Translation Myth',
          whyTempting: 'Pāli is often mistakenly viewed as the direct source of all early canons.',
          refutation: 'The Chinese Āgamas were translated in the 4th–5th centuries CE from Prakrit/Hybrid Sanskrit originals of mainland Indian schools (Dharmaguptaka, Sarvāstivāda, etc.), not from Pāli.',
        },
        2: {
          trapName: 'Exaggerated Divergence',
          whyTempting: 'Northern vs. Southern Buddhism sound worlds apart.',
          refutation: 'Thousands of suttas correspond closely in plot, similes, and core doctrine across Nikāyas and Āgamas.',
        },
        3: {
          trapName: 'False Identity',
          whyTempting: 'Both follow the numerical "one-up" organization.',
          refutation: 'The Ekottarikāgama (T. 125) actually diverges significantly from the Pāli Aṅguttara Nikāya, even incorporating proto-Mahāyāna motifs.',
        },
      },
    },
    {
      id: 'cc-q041',
      number: 41,
      tier: 'Basic',
      subfield: 'second-council-vesali',
      topic: 'Yasa Kākaṇḍakaputta’s Role',
      sourceAnchor: 'Vinaya Cullavagga XII.1',
      stem: 'Who was the wandering elder who arrived in Vesālī, refused the Vajjiputtakas’ offer of a share of solicited silver, and mobilized western elders for the Second Council?',
      options: [
        'Subhadda of Kusinārā',
        'Yasa Kākaṇḍakaputta',
        'Moggaliputta Tissa',
        'Channa of Kosambī',
      ],
      correctIndex: 1,
      correctExplanation:
        'Yasa Kākaṇḍakaputta saw Vesālī monks collecting coins in a water-filled bronze bowl from laypeople on Uposatha day, publicly warned the laity that gold/silver is forbidden to Śākya-puttiya recluses, and then traveled west to summon Sambhūta Sāṇavāsī and Revata.',
      teachingTakeaway: 'Yasa Kākaṇḍakaputta was the whistleblower who triggered the Vesālī investigation.',
      distractorAnalysis: {
        0: {
          trapName: 'First Council Confusion',
          whyTempting: 'Subhadda also catalyzed a council.',
          refutation: 'Subhadda’s irreverent remark triggered the First Council at Rājagaha, whereas Yasa triggered the Second Council.',
        },
        2: {
          trapName: 'Third Council Jump',
          whyTempting: 'Moggaliputta Tissa also rallied elders after a crisis.',
          refutation: 'Moggaliputta Tissa belongs to the Third Council under Aśoka, over a century after Vesālī.',
        },
        3: {
          trapName: 'Recalcitrant Monk Swap',
          whyTempting: 'Channa is a famous Vinaya figure.',
          refutation: 'Channa received the Brahmadaṇḍa after Rājagaha; he was not the Vesālī whistleblower.',
        },
      },
    },
    {
      id: 'cc-q042',
      number: 42,
      tier: 'Intermediate',
      subfield: 'asokan-epigraphy-missions',
      topic: 'How We Know "Devānampiya Piyadassi" Is Aśoka',
      sourceAnchor: 'Maski, Gujarra, Nittur, Udegolam Minor Rock Edicts',
      stem: 'Most of Aśoka’s inscriptions refer to him only by the royal epithet "Devānampiya Piyadassi." How did epigraphers confirm that this ruler was indeed Emperor Aśoka?',
      options: [
        'Only by reading medieval Thai Buddhist manuscripts',
        'Through a handful of Minor Rock Edicts—starting with Maski (1915) and later Gujarra, Nittur, and Udegolam—which explicitly pair "Devānampiya" with his personal name "Asoka"',
        'Because "Piyadassi" is literally the Sanskrit translation of "Aśoka"',
        'Through Alexander the Great’s personal diary discovered at Taxila',
      ],
      correctIndex: 1,
      correctExplanation:
        'After James Prinsep deciphered Brāhmī in 1837 and George Turnour linked "Piyadassi" to Sri Lankan chronicles, the 1915 discovery of the Maski Minor Rock Edict ("Devānampiyasa Asokasa")—later joined by Gujarra, Nittur, and Udegolam—provided direct epigraphic proof.',
      teachingTakeaway: 'Maski Edict (1915) sealed the stone link between Devānampiya Piyadassi and historical Aśoka.',
      distractorAnalysis: {
        0: {
          trapName: 'Late Chronicle Dependency',
          whyTempting: 'Chronicles were crucial clues before Maski.',
          refutation: 'While Dīpavaṃsa helped identify Piyadassi, Maski and sister edicts provided direct contemporary stone confirmation.',
        },
        2: {
          trapName: 'False Etymology',
          whyTempting: 'Both are complimentary epithets.',
          refutation: 'Piyadassi means "of gracious gaze," whereas Aśoka means "sorrowless"—they are distinct words.',
        },
        3: {
          trapName: 'Chronology Clash',
          whyTempting: 'Greeks interacted with Mauryas.',
          refutation: 'Alexander died in 323 BCE, decades before Aśoka’s grandfather Candragupta consolidated the Mauryan Empire and ~50+ years before Aśoka’s reign.',
        },
      },
    },
    {
      id: 'cc-q043',
      number: 43,
      tier: 'Intermediate',
      subfield: 'vinaya-jurisprudence',
      topic: 'Tiṇavatthāraka ("Covering with Grass")',
      sourceAnchor: 'Vinaya Cullavagga IV.13',
      stem: 'When a bitter, widespread monastic quarrel involves mutual accusations of many minor offenses on both sides so that individual trials would shatter the community, what exceptional Adhikaraṇasamatha procedure may the Saṅgha invoke?',
      options: [
        'Sativinaya (verdict of mindfulness)',
        'Tiṇavatthāraka ("covering over with grass"—a mutual blanket confession/amnesty excluding pārājika, saṅghādisesa, and lay-related offenses)',
        'Ukkhepanīyakamma (permanent suspension of the entire monastery)',
        'Dividing the monastery courtyard into two sīmās by a chalk line',
      ],
      correctIndex: 1,
      correctExplanation:
        'Tiṇavatthāraka ("covering filth with grass") allows both factions to assemble, execute a formal motion acknowledging mutual minor faults (excluding grave pārājika/saṅghādisesa crimes and lay offenses), and restore peace without endless forensic recrimination.',
      teachingTakeaway: 'Tiṇavatthāraka = Vinaya’s pragmatic amnesty mechanism for mutually entangled minor disputes.',
      distractorAnalysis: {
        0: {
          trapName: 'Wrong Procedure',
          whyTempting: 'Sativinaya is an authentic Adhikaraṇasamatha.',
          refutation: 'Sativinaya is a verdict of innocence granted to an arahant falsely accused of an offense.',
        },
        2: {
          trapName: 'Punitive Escalation Error',
          whyTempting: 'Suspension is a Vinaya act.',
          refutation: 'Ukkhepanīyakamma suspends an unrepentant individual monk who refuses to acknowledge a fault.',
        },
        3: {
          trapName: 'Schism Formalization Error',
          whyTempting: 'Separate sīmās avoid saṅghabheda across towns.',
          refutation: 'Arbitrarily splitting one functioning monastery’s sīmā during a quarrel is not tiṇavatthāraka.',
        },
      },
    },
    {
      id: 'cc-q044',
      number: 44,
      tier: 'Advanced',
      subfield: 'third-council-pataliputta',
      topic: 'Structure of Kathāvatthu Debate',
      sourceAnchor: 'Kathāvatthu I.1 (Puggalakathā)',
      stem: 'What formal dialectical method does Moggaliputta Tissa’s Kathāvatthu use to refute over two hundred contested sectarian propositions?',
      options: [
        'Quoting Emperor Aśoka’s pillar edicts as final proof',
        'Paired forward-and-reverse reductio ad absurdum (anuloma and paṭiloma) forcing the opponent (paravādin) into self-contradiction before citing a canonical sutta seal',
        'Appealing to Yogācāra three-nature epistemology',
        'Invoking meditative telepathy to read the opponent’s past lives',
      ],
      correctIndex: 1,
      correctExplanation:
        'In debates like the famous opening Puggalakathā, the Sakavādin (orthodox Theravādin) tests the Paravādin’s thesis through structured five-step/eight-step dialectical interrogations (anuloma, paṭiloma, niggaha) demonstrating absurdities, and seals the refutation with canonical suttas.',
      teachingTakeaway: 'Kathāvatthu pioneers formal Indian Buddhist logic (proto-prasaṅga reductio) long before Dignāga.',
      distractorAnalysis: {
        0: {
          trapName: 'Epigraphic Intrusion',
          whyTempting: 'Chronicles tie Kathāvatthu to Aśoka’s reign.',
          refutation: 'The Kathāvatthu never cites Aśoka or his edicts.',
        },
        2: {
          trapName: '600-Year Anachronism',
          whyTempting: 'Yogācāra also debated personalism.',
          refutation: 'Yogācāra three-nature theory arose in the 4th–5th centuries CE, centuries after the Kathāvatthu.',
        },
        3: {
          trapName: 'Supernormal Substitution',
          whyTempting: 'Arahants are credited with iddhi in chronicles.',
          refutation: 'Kathāvatthu is famously dry, rigorous inferential dialectic, not supernormal reading of minds.',
        },
      },
    },
    {
      id: 'cc-q045',
      number: 45,
      tier: 'Expert',
      subfield: 'canonical-hermeneutics',
      topic: 'Nettippakaraṇa’s Hermeneutic Apparatus',
      sourceAnchor: 'Nettippakaraṇa (16 Hāras, 5 Nayas, 18 Mūlapadas)',
      stem: 'What is the primary purpose of the early paracanonical/canonical Burmese-included treatise Nettippakaraṇa ("The Guide")?',
      options: [
        'To serve as a Vinaya manual for carving stone sīmā markers',
        'To supply preachers and commentators with a systematic exegetical toolkit—16 modes of conveying (hāras), 5 methods (nayas), and 18 root terms—for extracting consistent Dhamma meaning from diverse suttas',
        'To record the travel diary of Mahinda in Sri Lanka',
        'To translate the Sarvāstivāda Jñānaprasthāna into Pāli',
      ],
      correctIndex: 1,
      correctExplanation:
        'Alongside Peṭakopadesa, the Nettippakaraṇa (traditionally ascribed to Mahākaccāna and included in the Burmese Khuddaka Nikāya) codifies an extraordinary early hermeneutic system (16 hāras such as desanā, vicaya, yutti; 5 nayas) for showing how diverse sutta idioms converge on the Four Noble Truths.',
      teachingTakeaway: 'Nettippakaraṇa = Buddhism’s earliest surviving systematic manual of scriptural hermeneutics.',
      distractorAnalysis: {
        0: {
          trapName: 'Manual Confusion',
          whyTempting: 'Monastic handbooks exist for sīmā consecration.',
          refutation: 'Nettippakaraṇa deals exclusively with sutta exegesis and doctrinal synthesis, not boundary architecture.',
        },
        2: {
          trapName: 'Chronicle Swap',
          whyTempting: 'Sri Lankan works preserve early tradition.',
          refutation: 'Mahinda’s mission is chronicled in Dīpavaṃsa/Mahāvaṃsa; Nettippakaraṇa is an Indian-origin exegetical treatise.',
        },
        3: {
          trapName: 'School Mix-up',
          whyTempting: 'Both are technical scholastic works.',
          refutation: 'Jñānaprasthāna is Kātyāyanīputra’s Sarvāstivāda Abhidharma pillar, unrelated to Nettippakaraṇa.',
        },
      },
    },
    {
      id: 'cc-q046',
      number: 46,
      tier: 'Basic',
      subfield: 'oral-transmission-stratigraphy',
      topic: 'Language of the Early Oral Teaching',
      sourceAnchor: 'Vinaya Cullavagga V.33 (Sakāya Niruttiyā)',
      stem: 'In Vinaya Cullavagga V.33, how did the Buddha respond when two Brahmin-born monks proposed rendering his teachings into Vedic-style Sanskrit metrical verse (chandaso)?',
      options: [
        'He praised the idea and ordered all suttas converted into Vedic Sanskrit',
        'He forbade rendering his word into Vedic verse (chandaso) and permitted monks to learn buddhavacana "in one’s own dialect" (sakāya niruttiyā)',
        'He expelled the two monks from the Saṅgha with a pārājika penalty',
        'He ordered the teachings to be kept silent and never spoken aloud',
      ],
      correctIndex: 1,
      correctExplanation:
        'Rejecting the elitist sacralization of Vedic chandas ("it would not lead to the confidence of non-believers"), the Buddha permitted learning the teaching sakāya niruttiyā ("in one’s own dialect"—understood both as vernacular regional Prakrits and, by Buddhaghosa, as the Buddha’s own Māgadhī idiom).',
      teachingTakeaway: 'Buddhism began with anti-elitist vernacular accessibility—explaining why Pāli, Gāndhārī, and various Prakrits proliferated.',
      distractorAnalysis: {
        0: {
          trapName: 'Later Sanskritization Projection',
          whyTempting: 'Sarvāstivādins and Mahāyānists later used Sanskrit.',
          refutation: 'In Cv V.33, the Buddha explicitly forbids chandaso āropema ("putting into Vedic meter").',
        },
        2: {
          trapName: 'Severity Inflation',
          whyTempting: 'Disobeying the Buddha’s linguistic rule is a fault.',
          refutation: 'The penalty attached in Cv V.33 is a minor dukkaṭa ("wrongdoing"), nowhere near pārājika expulsion.',
        },
        3: {
          trapName: 'Quietist Invention',
          whyTempting: 'Later Chan speaks of wordless transmission.',
          refutation: 'The Buddha explicitly commanded learning and reciting his teaching in accessible speech.',
        },
      },
    },
    {
      id: 'cc-q047',
      number: 47,
      tier: 'Intermediate',
      subfield: 'first-council-rajagaha',
      topic: 'Ānanda’s Night-Before Arahantship',
      sourceAnchor: 'Vinaya Cullavagga XI.1.6; Samantapāsādikā',
      stem: 'Why was Ānanda’s participation in the First Council initially problematic for Mahākassapa, and how was it resolved?',
      options: [
        'Ānanda was only a novice under age twenty and had to be hurriedly ordained',
        'The 499 chosen members were all arahants while Ānanda was still a sekha (trainee/stream-enterer); he practiced intensely the night before the council and attained arahantship right before lying down',
        'Ānanda had committed a pārājika offense and needed a royal pardon',
        'Ānanda could not remember any sutta without written notes',
      ],
      correctIndex: 1,
      correctExplanation:
        'Although Ānanda had heard more teachings than anyone else, he remained a stream-enterer (sotāpanna) at the parinibbāna. Excluded until he eradicated all defilements, he strove through the night and broke through to arahantship in the famous posture "free of the four postures" while descending onto his bed.',
      teachingTakeaway: 'Memory alone didn’t qualify Ānanda for the Rājagaha council; awakened verification (arahantship) was also required.',
      distractorAnalysis: {
        0: {
          trapName: 'Age Confusion',
          whyTempting: 'Rāhula was ordained young.',
          refutation: 'Ānanda had been the Buddha’s full-time bhikkhu attendant for 25 years and was elderly at Rājagaha.',
        },
        2: {
          trapName: 'Charge Inflation',
          whyTempting: 'Ānanda did face five charges at the council.',
          refutation: 'His five faults were minor dukkaṭas—and royal pardons have no legal validity in Vinaya.',
        },
        3: {
          trapName: 'Memory Inversion',
          whyTempting: 'Oral overload could happen to ordinary people.',
          refutation: 'Ānanda was famously praised by the Buddha as foremost in mindfulness and retention (bahussutānaṃ).',
        },
      },
    },
    {
      id: 'cc-q048',
      number: 48,
      tier: 'Expert',
      subfield: 'asokan-epigraphy-missions',
      topic: 'Mission to Suvaṇṇabhūmi & Regional Legitimation',
      sourceAnchor: 'Mahāvaṃsa 12; Samantapāsādikā; Kalyāṇī Inscriptions',
      stem: 'Which pair of elders is credited in the Pāli chronicles with Moggaliputta Tissa’s mission to Suvaṇṇabhūmi ("Land of Gold," traditionally identified with Lower Burma/Mon–Thailand littoral)?',
      options: [
        'Majjhantika and Mahārakkhita',
        'Soṇa and Uttara',
        'Yona Dhammarakkhita and Rakkhita',
        'Upāli and Mahākassapa',
      ],
      correctIndex: 1,
      correctExplanation:
        'Mahāvaṃsa 12 records that Soṇa and Uttara were dispatched to Suvaṇṇabhūmi, where they overcame a sea-demoness (rakkhasī) and preached the Brahmajāla Sutta—becoming the foundational charter-myth for Mon and Burmese Theravāda legitimacy (e.g., King Dhammaceti’s 15th-c. Kalyāṇī Inscriptions).',
      teachingTakeaway: 'Soṇa & Uttara → Suvaṇṇabhūmi; Majjhantika → Kasmīra–Gandhāra; Mahinda → Tambapaṇṇi.',
      distractorAnalysis: {
        0: {
          trapName: 'Wrong Mission Regions',
          whyTempting: 'Both are genuine Mahāvaṃsa missionaries.',
          refutation: 'Majjhantika went to Kasmīra–Gandhāra and Mahārakkhita went to the Yona (Greek/Bactrian) country.',
        },
        2: {
          trapName: 'West-Coast Swap',
          whyTempting: 'Both names appear in the exact same list of nine missions.',
          refutation: 'Yona Dhammarakkhita went to Aparantaka (western India/Konkan) and Rakkhita went to Vanavāsī (Karnataka).',
        },
        3: {
          trapName: 'Two-Century Leap',
          whyTempting: 'Upāli and Mahākassapa are the best-known elders.',
          refutation: 'Upāli and Mahākassapa presided at the First Council ~150–200 years before Aśoka.',
        },
      },
    },
    {
      id: 'cc-q049',
      number: 49,
      tier: 'Advanced',
      subfield: 'vinaya-jurisprudence',
      topic: 'Sativinaya & Amūḷhavinaya',
      sourceAnchor: 'Vinaya Cullavagga IV.4–6',
      stem: 'In Vinaya judicial settlement (Adhikaraṇasamatha), what distinguishes sativinaya ("verdict of mindfulness") from amūḷhavinaya ("verdict of non-insanity")?',
      options: [
        'Sativinaya clears an arahant falsely accused of an offense he did not commit; amūḷhavinaya clears a monk for acts committed during a verified episode of temporary insanity',
        'Sativinaya punishes forgetfulness during chanting; amūḷhavinaya expels dull students from Abhidhamma class',
        'Sativinaya applies only to laywomen; amūḷhavinaya applies only to novices',
        'Both are synonyms for taking a secret wooden-ticket ballot',
      ],
      correctIndex: 0,
      correctExplanation:
        'Vinaya jurisprudence carefully distinguishes culpability states: sativinaya formally clears an awakened monk (like Dabba Mallaputta) whose mindfulness is unimpeachable when maliciously accused, whereas amūḷhavinaya grants legal exemption (after recovery) for actions done while genuinely deranged (ummattaka).',
      teachingTakeaway: 'Vinaya anticipated modern mens rea (culpable mental state) defenses in sativinaya and amūḷhavinaya.',
      distractorAnalysis: {
        1: {
          trapName: 'Wordplay Confusion',
          whyTempting: 'Sati means mindfulness/memory and mūḷha means delusion.',
          refutation: 'Neither procedure is punitive for poor study; both are formal acquittal verdicts restoring innocent monks.',
        },
        2: {
          trapName: 'Jurisdictional Error',
          whyTempting: 'Different rules apply to novices and laity.',
          refutation: 'Adhikaraṇasamatha procedures apply to fully ordained monastics within the Saṅgha.',
        },
        3: {
          trapName: 'Yebhuyyasikā Confusion',
          whyTempting: 'Wooden-ticket balloting is another Adhikaraṇasamatha.',
          refutation: 'Ballot voting is yebhuyyasikā, completely distinct from sativinaya and amūḷhavinaya.',
        },
      },
    },
    {
      id: 'cc-q050',
      number: 50,
      tier: 'Expert',
      subfield: 'canonical-hermeneutics',
      topic: 'Sakāya Niruttiyā: Two Classical Readings',
      sourceAnchor: 'Vinaya Cullavagga V.33; Samantapāsādikā on Cv V.33; Norman & Gombrich',
      stem: 'How does Buddhaghosa’s Samantapāsādikā interpretation of "sakāya niruttiyā" (Cv V.33) famously diverge from modern philological consensus?',
      options: [
        'Buddhaghosa reads it as "in Sanskrit," whereas modern philologists read it as "in Classical Chinese"',
        'Buddhaghosa reads "sakāya" ("one’s own") as referring to the Buddha’s own tongue—Māgadhī/Pāli—whereas most modern philologists (Edgerton, Norman, Gombrich) read it as "each monk’s own regional dialect"',
        'Buddhaghosa rejects the passage as a Mahāyāna interpolation, whereas modern scholars defend it',
        'There is zero divergence; Buddhaghosa explicitly advocated translating the Tipiṭaka into local vernaculars',
      ],
      correctIndex: 1,
      correctExplanation:
        'In Samantapāsādikā, Buddhaghosa glosses sakāya niruttiyā as "the Māgadhī language spoken by the Perfectly Awakened One" (i.e., Pāli), retroactively sacralizing Pāli; modern philologists point to the plural context ("monks of diverse clans, names, and origins") to argue it meant each monk’s own vernacular speech.',
      teachingTakeaway: 'Cv V.33’s "one’s own dialect" originally authorized vernacular plurality—yet commentarial orthodoxy later turned it into a charter for sacred Pāli.',
      distractorAnalysis: {
        0: {
          trapName: 'Language Confusion',
          whyTempting: 'Sanskrit and Chinese are major Buddhist languages.',
          refutation: 'Buddhaghosa championed Māgadhī (Pāli), never Sanskrit, and Chinese wasn’t at stake in Cv V.33.',
        },
        2: {
          trapName: 'Rejection Invention',
          whyTempting: 'Commentators sometimes questioned texts.',
          refutation: 'Buddhaghosa comments respectfully on Cv V.33 as authoritative Vinaya, simply reading sakāya ("his own") as the Buddha’s rather than the individual monk’s.',
        },
        3: {
          trapName: 'Harmonization Error',
          whyTempting: 'The Pāli phrase seems straightforward.',
          refutation: 'Ironically, Buddhaghosa’s commentarial gloss turned an anti-sacred-language permission into a sacred-Pāli doctrine—exactly the reverse of modern philological consensus.',
        },
      },
    },
  ],
};

export default suite;
