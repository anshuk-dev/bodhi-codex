import type {
  CoreConcept,
  LexiconEntry,
  SubfieldOverview,
} from '../../../types/philosophy.ts';

export const addedPrimarySources: string[] = [
  'Sammohavinodanī (Commentary on the Vibhaṅga, Buddhaghosa, 5th c. CE)',
  'Pañcappakaraṇaṭṭhakathā (Commentary on Dhātukathā, Puggalapaññatti, Kathāvatthu, Yamaka, Paṭṭhāna, Buddhaghosa)',
  'Paramatthamañjūsā (Mahāṭīkā on the Visuddhimagga, Dhammapāla, c. 6th c. CE)',
  'Abhidhammatthavibhāvinī-ṭīkā (Commentary on Abhidhammatthasaṅgaha, Sumaṅgala, 12th c. CE)',
  'Nāmarūpapariccheda & Paramatthavinicchaya (Ācariya Anuruddha)',
  'Mohavicchedanī (Abhidhamma-mātikā-atthavaṇṇanā, Kassapa of Coḷa, c. 12th–13th c. CE)',
  'Peṭakopadesa & Nettippakaraṇa (Para-canonical Vibhajjavāda Hermeneutical Treatises)',
  'Milindapañha (Questions of King Milinda, Para-canonical Pāli Treatise)',
  'Niyama-dīpanī & Paṭṭhānuddesa-dīpanī (Ledi Sayadaw, late 19th–early 20th c.)',
  'Visuddhimagga-mahāṭīkā / Atthasālinī Mūlaṭīkā (Ānanda Vanaratana, c. 6th–8th c. CE)',
];

export const subfields: SubfieldOverview[] = [
  {
    id: 'paramattha-vs-pannatti',
    name: 'Four Ultimate Realities (Paramattha-dhamma) vs. Paññatti',
    summary:
      'Deconstructs everyday persons, objects, and abstractions (paññatti) into four irreducible analytical realities: 89/121 classes of consciousness (citta), 52 mental factors (cetasika), 28 material phenomena (rūpa), and the sole unconditioned element (nibbāna).',
    coreTension:
      'How to treat citta, cetasika, rūpa, and nibbāna as genuine ultimate realities (paramattha) possessing distinct causal profiles without turning them into eternal substances or collapsing Nibbāna into mere non-existence.',
    whyOftenOverlooked:
      'Readers either conflate Theravāda paramatthas with Sarvāstivāda timeless dravyas, or dismiss paññatti as mere illusion rather than an indispensable conventional truth (sammuti-sacca).',
  },
  {
    id: 'seven-canonical-books',
    name: 'The Seven Canonical Abhidhamma Books (Sattappakaraṇa)',
    summary:
      'Maps the architectural progression of the Pāli Abhidhammapiṭaka across Dhammasaṅgaṇī, Vibhaṅga, Dhātukathā, Puggalapaññatti, Kathāvatthu, Yamaka, and Paṭṭhāna—moving from static mātikā taxonomy to exhaustive relational synthesis.',
    coreTension:
      'Reconciling the traditional narrative of the Buddha preaching Abhidhamma in Tāvatiṃsa to Sāriputta with historical-critical development from early mātikās to Third Council systematization.',
    whyOftenOverlooked:
      'Most modern primers skip straight to the medieval Abhidhammatthasaṅgaha, leaving the distinct methodologies of Vibhaṅga, Dhātukathā, and Yamaka largely unread.',
  },
  {
    id: 'sabhava-momentary-ontology',
    name: 'Sabhāva, Momentary Process Ontology & Kalāpas',
    summary:
      'Examines Theravāda’s distinctive non-substantialist ontology: intrinsic analytical markers (sabhāva), three sub-moments (uppāda-ṭhiti-bhaṅga), the 1:17 duration ratio between nāma and rūpa, minimal material clusters (kalāpas), and the deconstruction of fourfold compactness (ghana).',
    coreTension:
      'Defining sabhāva precisely enough to differentiate paramatthas from paññatti while avoiding Vaibhāṣika trikāla substantialism and reifying static sub-moments (ṭhiti).',
    whyOftenOverlooked:
      'Scholars trained in Madhyamaka routinely project Nāgārjuna’s target svabhāva onto Theravāda sabhāva, missing Theravāda’s own explicit anti-substantialist glosses.',
  },
  {
    id: 'cittavithi-bhavanga',
    name: 'Cittavīthi Cognitive Process & Bhavaṅga',
    summary:
      'Details the micro-phenomenology of mind: the passive resultant life-continuum (paṭisandhi–bhavaṅga–cuti), the 17-moment sense-door process (pañcadvāra-vīthi), mind-door absorption (appanā-vīthi), and the strict ethical isolation of karmic activity to javana.',
    coreTension:
      'Explaining seamless personal memory, sleep continuity, and karmic inheritance strictly through sequential one-at-a-time moments (ekacittakkhaṇika) without invoking an Ātman or co-present Yogācāra ālayavijñāna.',
    whyOftenOverlooked:
      'Without mastering the distinction between passive vipāka phases and active javana moments, practitioners mistake sensory pain or subliminal impressions for new kamma.',
  },
  {
    id: 'patthana-24-conditions',
    name: 'Paṭṭhāna 24 Conditional Relations (Paccaya)',
    summary:
      'Replaces naive linear single-cause explanations with a 24-dimensional web of conditionality—encompassing roots (hetu), objects (ārammaṇa), predominance (adhipati), contiguity (anantara), conascence (sahajāta), mutuality (aññamañña), postnascence (pacchājāta), repetition (āsevana), kamma, vipāka, nutriment (āhāra), and presence (atthi/avigata).',
    coreTension:
      'Explaining how asynchronous kamma ripens across lifetimes and how later mental states sustain pre-existing matter without violating strict presentism.',
    whyOftenOverlooked:
      'Because the Paṭṭhāna looks forbidding in canonical permutations, its transformative philosophical insight—multi-directional simultaneous and retroactive conditioning—is rarely taught.',
  },
  {
    id: 'kathavatthu-logic',
    name: 'Kathāvatthu Logical Method & Sectarian Refutations',
    summary:
      'Analyzes Moggaliputta Tissa’s formal dialectical engine (aṭṭhamukha: anuloma, paṭikamma, niggaha) defending Vibhajjavāda against Pudgalavāda (ultimate person), Sarvāstivāda (sarvam asti), Mahāsāṃghika/Sammatīya (fallen Arahant, docetism), and antarābhava.',
    coreTension:
      'Refuting rival Buddhist schools using pure conditional contraposition and Sutta hermeneutics before the rise of formal Indian Pramāṇa syllogisms.',
    whyOftenOverlooked:
      'Its repetitive oral cadence masks a remarkably disciplined formal logic of contraposition and reductio ad absurdum.',
  },
  {
    id: 'commentarial-visuddhimagga',
    name: 'Commentarial Aṭṭhakathā, Visuddhimagga & Compendia Tradition',
    summary:
      'Traces how Buddhaghosa’s Visuddhimagga and Aṭṭhasālinī, Buddhadatta, Dhammapāla, Anuruddha’s Abhidhammatthasaṅgaha, and Ledi Sayadaw’s Paramatthadīpanī synthesize canonical Abhidhamma into the Seven Purifications (Satta Visuddhi) and the 16 Progress of Insight knowledges (vipassanā-ñāṇa).',
    coreTension:
      'Bridging hyper-detailed scholastic taxonomy with direct meditative phenomenology while resisting the medieval tendency to reify technical terms (as audited by Ledi Sayadaw).',
    whyOftenOverlooked:
      'Western philosophy surveys often treat Buddhaghosa as merely conservative and miss the dynamic internal debates across Dhammapāla, Sumaṅgala, and Ledi Sayadaw.',
  },
];

export const addedLexicon: LexiconEntry[] = [
  {
    term: 'Citta',
    transliteration: 'चित्त (Pāli / Skt.)',
    tradition: 'Theravāda Abhidhamma',
    meaning: 'Bare cognizing event (ārammaṇa-vijānana); divided into 89 or 121 classes across 4 planes and 4 functional natures.',
    source: 'Abhidhammatthasaṅgaha I.1–3',
    contrastTerm: 'Cetasika (qualifying mental factors)',
    teachingCue: 'Never translate citta as "the mind" as a container; translate it as "an act of knowing."',
  },
  {
    term: 'Cetasika',
    transliteration: 'चेतसिक (Pāli) / चैतसिक (Skt.)',
    tradition: 'Theravāda Abhidhamma',
    meaning: 'Mental concomitants (52 factors) that co-arise, co-cease, and share object and base with citta.',
    source: 'Abhidhammatthasaṅgaha II.1',
    contrastTerm: 'Citta (the bare cognitive awareness)',
    teachingCue: 'Compare citta + cetasika to water + dissolved pigments or a chord played simultaneously.',
  },
  {
    term: 'Rūpa',
    transliteration: 'रूप (Pāli / Skt.)',
    tradition: 'Theravāda Abhidhamma',
    meaning: 'Materiality characterized by resistance/deformability (ruppana); 28 phenomena (4 mahābhūtas + 24 upādā-rūpas).',
    source: 'Dhammasaṅgaṇī Rūpa-kaṇḍa; Visuddhimagga XIV.34',
    contrastTerm: 'Nāma (citta + cetasika)',
    teachingCue: 'Stress that Theravāda rūpa is dynamic physical behavior, not solid miniature billiard balls.',
  },
  {
    term: 'Nibbāna',
    transliteration: 'निब्बान (Pāli) / निर्वाण (Skt.)',
    tradition: 'Theravāda Abhidhamma',
    meaning: 'The sole unconditioned paramattha (asaṅkhata-dhātu), free from arising-presence-dissolution; direct object of magga and phala.',
    source: 'Visuddhimagga XVI.64–74',
    contrastTerm: 'Saṅkhata-dhamma (conditioned phenomena)',
    teachingCue: 'Emphasize that Nibbāna is a positive unconditioned reality, not mere conceptual absence (abhāva).',
  },
  {
    term: 'Javana',
    transliteration: 'जवन (Pāli)',
    tradition: 'Theravāda Cognitive Process',
    meaning: 'Lit. "running swiftly"; the seven active impulsion moments in a full cittavīthi where karmic volition (kusala/akusala) or Arahant kiriya executes.',
    source: 'Abhidhammatthasaṅgaha IV.6–12',
    contrastTerm: 'Vipāka (passive resultant phases like pañca-viññāṇa)',
    teachingCue: 'Point out that javana is the exact locus of moral freedom and cognitive habit.',
  },
  {
    term: 'Paṭisandhi',
    transliteration: 'पटिसन्धि (Pāli) / प्रतिसंधि (Skt.)',
    tradition: 'Theravāda Rebirth Phenomenology',
    meaning: 'Rebirth-linking consciousness; the single resultant moment immediately succeeding prior-life cuti with zero intermediate gap.',
    source: 'Visuddhimagga XVII.163–166',
    contrastTerm: 'Cuti (death-consciousness)',
    teachingCue: 'Use paṭisandhi to explain how Theravāda replaces antarābhava with instant anantara-paccaya.',
  },
  {
    term: 'Tadārammaṇa',
    transliteration: 'तदारम्मण (Pāli: taṃ + ārammaṇa)',
    tradition: 'Theravāda Cognitive Process',
    meaning: 'Registration consciousness ("taking that very object"); two resultant moments trailing strong kāmāvacara javanas to savor the object before returning to bhavaṅga.',
    source: 'Abhidhammatthasaṅgaha IV.6, IV.10',
    contrastTerm: 'Javana (active impulsion)',
    teachingCue: 'Note that tadārammaṇa never occurs in rūpa, arūpa, or lokuttara jhāna processes.',
  },
  {
    term: 'Voṭṭhapana',
    transliteration: 'वोट्ठपन (Pāli)',
    tradition: 'Theravāda Cognitive Process',
    meaning: 'Determining consciousness (actually the functional manodvārāvajjana acting at a five-sense door) that decides/formats the sensory impression just before javana.',
    source: 'Abhidhammatthasaṅgaha IV.6',
    contrastTerm: 'Santīraṇa (investigating vipāka)',
    teachingCue: 'Highlight voṭṭhapana as the hinge between passive vipāka reception and active javana reaction.',
  },
  {
    term: 'Kalāpa',
    transliteration: 'कलाप (Pāli)',
    tradition: 'Theravāda Material Ontology',
    meaning: 'Lit. "bundle/sheaf"; the smallest indivisible physical cluster (minimum 8 inseparable rūpas: suddhaṭṭhaka) arising and perishing together over 17 mind-moments.',
    source: 'Visuddhimagga XI / XIV; Abhidhammatthasaṅgaha VI.16',
    contrastTerm: 'Paramāṇu (Sarvāstivāda/Vaiśeṣika isolated atom)',
    teachingCue: 'Show why kalāpa is a relational bundle rather than a solitary Democritean atom.',
  },
  {
    term: 'Khaṇa',
    transliteration: 'खण (Pāli) / क्षण (Skt.)',
    tradition: 'Theravāda Momentariness',
    meaning: 'Sub-moment (uppāda, ṭhiti, bhaṅga); three sub-moments make 1 cittakkhaṇa, while 51 sub-moments (17 cittakkhaṇas) equal one rūpa lifespan.',
    source: 'Abhidhammatthasaṅgaha IV.7',
    contrastTerm: 'Santati (macroscopic continuity)',
    teachingCue: 'Always distinguish mind-moment (cittakkhaṇa = 3 khaṇas) from matter lifespan (17 cittakkhaṇas).',
  },
  {
    term: 'Ghana',
    transliteration: 'घन (Pāli / Skt.)',
    tradition: 'Theravāda Vipassanā Epistemology',
    meaning: 'Deceptive "compactness" or apparent solidity (fourfold: santati, samūha, kicca, ārammaṇa) that hides momentary, selfless processes until dissected by insight.',
    source: 'Visuddhimagga XX; Paramatthamañjūsā',
    contrastTerm: 'Vinibbhoga (analytical dissection)',
    teachingCue: 'Compare ghana to seeing a spinning fan blade as a solid translucent disc.',
  },
  {
    term: 'Mātikā',
    transliteration: 'मातिका (Pāli) / मातृका (Skt.)',
    tradition: 'Canonical Abhidhamma',
    meaning: 'Lit. "matrix/mother-list"; the mnemonic table of 22 triplets and 100 couplets opening the Dhammasaṅgaṇī and structuring the entire Abhidhammapiṭaka.',
    source: 'Dhammasaṅgaṇī §1',
    contrastTerm: 'Niddesa (detailed exposition)',
    teachingCue: 'Explain mātikā as the "table of logical coordinates" indexing every dhamma.',
  },
  {
    term: 'Sahajāta-paccaya',
    transliteration: 'सहजात-पच्चय (Pāli)',
    tradition: 'Paṭṭhāna Causality',
    meaning: 'Conascence condition; one phenomenon causing another to arise simultaneously with itself (e.g., lamp and light, citta and cetasikas, 4 primaries).',
    source: 'Paṭṭhāna I.6',
    contrastTerm: 'Purejāta-paccaya (prenascent condition)',
    teachingCue: 'Use the lamp-and-light simile from Paṭṭhāna commentary to dispel "cause must precede effect" dogma.',
  },
  {
    term: 'Pacchājāta-paccaya',
    transliteration: 'पच्छाजात-पच्चय (Pāli)',
    tradition: 'Paṭṭhāna Causality',
    meaning: 'Postnascence condition; later-arisen mental phenomena (citta + cetasikas) supporting and maintaining previously arisen bodily rūpa.',
    source: 'Paṭṭhāna I.11',
    contrastTerm: 'Purejāta-paccaya (prior matter supporting later mind)',
    teachingCue: 'Use the rain nourishing earlier-sprouted seedlings simile.',
  },
  {
    term: 'Upanissaya-paccaya',
    transliteration: 'उपनिस्सय-पच्चय (Pāli)',
    tradition: 'Paṭṭhāna Causality',
    meaning: 'Decisive support condition; powerful inducement operating via prized object (ārammaṇūpanissaya), immediate contiguity (anantarūpanissaya), or natural habit/circumstance (pakatūpanissaya).',
    source: 'Paṭṭhāna I.9',
    contrastTerm: 'Nissaya-paccaya (direct present support/foundation)',
    teachingCue: 'Highlight pakatūpanissaya as Abhidhamma’s deep psychology of habit, climate, and character.',
  },
  {
    term: 'Āsevana-paccaya',
    transliteration: 'आसेवन-पच्चय (Pāli)',
    tradition: 'Paṭṭhāna Causality',
    meaning: 'Repetition condition; each preceding javana moment strengthening the subsequent homogeneous javana moment in a cognitive series.',
    source: 'Paṭṭhāna I.12',
    contrastTerm: 'Anantara-paccaya (mere immediate succession without amplification)',
    teachingCue: 'Analogize āsevana to coats of paint or repeated piano scales strengthening neural fluency.',
  },
  {
    term: 'Gotrabhū',
    transliteration: 'गोत्रभू (Pāli) / गोत्रभू (Skt.)',
    tradition: 'Theravāda Soteriology',
    meaning: 'Change-of-lineage consciousness; the pivotal mundane mahākusala moment that first takes Nibbāna as object, stepping out of puthujjana status immediately before magga.',
    source: 'Visuddhimagga XXII.5–10',
    contrastTerm: 'Magga-citta (supramundane path moment that cuts fetters)',
    teachingCue: 'Describe gotrabhū as sighting the far shore; magga is setting foot on it and burning the boat.',
  },
  {
    term: 'Vipassanūpakkilesa',
    transliteration: 'विपस्सनूपक्किलेस (Pāli)',
    tradition: 'Visuddhimagga Meditation Theory',
    meaning: 'Ten subtle corruptions of insight (light, knowledge, rapture, tranquility, etc.) arising in tender Udayabbaya-ñāṇa that tempt meditators into mistaking bliss for Awakening.',
    source: 'Visuddhimagga XX.105–130',
    contrastTerm: 'Maggāmagga-ñāṇadassana (discernment separating true path from pseudo-path)',
    teachingCue: 'Warn students that even radiant meditation experiences become traps when appropriated by conceit (māna).',
  },
  {
    term: 'Saṅkhārupekkhā',
    transliteration: 'सङ्खारुपेक्खा (Pāli)',
    tradition: 'Visuddhimagga Meditation Theory',
    meaning: 'Equanimity toward all conditioned formations; the culminating mundane insight knowledge right before adaptation (anuloma) and supramundane path.',
    source: 'Visuddhimagga XXI.61–73',
    contrastTerm: 'Upekkhā-vedanā (mere neutral sensory feeling)',
    teachingCue: 'Distinguish sharp, panoramic wisdom-equanimity toward formations from dull indifferent feeling.',
  },
  {
    term: 'Aṭṭhamukha',
    transliteration: 'अट्ठमुख (Pāli)',
    tradition: 'Kathāvatthu Logic',
    meaning: 'The eightfold dialectical opening structure of Kathāvatthu I.1 combining direct refutation (anuloma), rejoinder (paṭikamma), defeat (niggaha), application (upanayana), and conclusion (niggamana).',
    source: 'Kathāvatthu-aṭṭhakathā 8–22',
    contrastTerm: 'Pramāṇa Trairūpya (later Dignāga syllogism)',
    teachingCue: 'Show how Moggaliputta Tissa enforces rigorous logical symmetry on both debaters.',
  },
];

export const addedConcepts: CoreConcept[] = [
  // Subfield 1: paramattha-vs-pannatti (5 added + 5 base = 10? Let's keep ~5-6 per subfield = 36 total)
  {
    id: 'khandha-ayatana-dhatu-mapping',
    name: 'Khandha, Āyatana & Dhātu Taxonomic Equivalence',
    tier: 'Basic',
    subfield: 'paramattha-vs-pannatti',
    definition:
      'Abhidhamma aligns the four paramatthas with the three classic Nikāya analytical schemes: 5 aggregates (khandha), 12 sense-bases (āyatana), and 18 elements (dhātu), showing how identical phenomena are grouped differently for different pedagogical diagnoses.',
    intuitiveAnalogy:
      'Like viewing the same city through three maps—by zoning (khandhas), by transit hubs (āyatanas), and by active commuter flows (dhātus).',
    mechanism:
      'Citta becomes viññāṇakkhandha, manāyatana, and 7 viññāṇa-dhātus; the 52 cetasikas divide across vedanā-, saññā-, and saṅkhārakkhandha while joining subtle rūpa and nibbāna inside dhammāyatana and dhammadhātu; the 28 rūpas map onto rūpakkhandha, 10 physical āyatanas/dhātus, plus dhammāyatana. Nibbāna is khandha-vimutta (outside the 5 aggregates) yet included in dhammāyatana/dhammadhātu.',
    nuanceAndEdgeCases:
      'Crucially, "khandha" applies strictly to conditioned (saṅkhata) phenomena—so Nibbāna is NEVER a khandha! Yet because Nibbāna can be an object of mind-door cognition, it IS part of dhammāyatana and dhammadhātu.',
    argueAndTeachPlaybook:
      'Use this alignment table to dispel the myth that Abhidhamma replaced Sutta categories; it simply gives exact mathematical bijections between them.',
    linkedConceptIds: ['paramattha-vs-pannatti', 'dhatukatha-14-methods'],
    linkedSuiteIds: ['buddhavacana-nikayas'],
    primarySource: 'Vibhaṅga Ch. 1–3; Abhidhammatthasaṅgaha VII.34–40',
    recallAnchor: 'Nibbāna = khandha-vimutta (not an aggregate) yet inside dhammāyatana and dhammadhātu.',
  },
  {
    id: 'sabbacittasadharana-7',
    name: 'Seven Universal Mental Factors (Sabbacittasādhāraṇa)',
    tier: 'Basic',
    subfield: 'paramattha-vs-pannatti',
    definition:
      'The minimal structural core of any conscious moment: phassa (contact), vedanā (feeling), saññā (perception), cetanā (volition), ekaggatā (one-pointedness), jīvitindriya (psychic vitality), and manasikāra (attention).',
    intuitiveAnalogy:
      'Seven indispensable crew members required for any ship to float and steer—even before choosing whether it carries medicine (kusala) or poison (akusala).',
    mechanism:
      'No citta among the 89 classes—not even minimal rootless eye-consciousness or profound cessation-adjacent perception—can arise without all seven functioning concurrently through sahajāta and sampayutta conditions. Phassa bridges object and awareness; manasikāra turns mind toward the object; ekaggatā holds it on that single object for one cittakkhaṇa.',
    nuanceAndEdgeCases:
      'Ekaggatā here does NOT mean meditative jhāna concentration—even a distracted, restless mind (uddhacca) possesses momentary ekaggatā enough to cognize ONE object at a single instant, though weak and unsteady.',
    argueAndTeachPlaybook:
      'Clarify the difference between baseline ekaggatā (cognitive focusing on one object per instant) and developed samādhi/jhāna ekaggatā.',
    linkedConceptIds: ['cetasika-52', 'citta-ultimate'],
    linkedSuiteIds: ['early-buddhist-praxis'],
    primarySource: 'Abhidhammatthasaṅgaha II.2; Aṭṭhasālinī 107–133',
    recallAnchor: 'Phassa, Vedanā, Saññā, Cetanā, Ekaggatā, Jīvitindriya, Manasikāra.',
  },
  {
    id: 'akusala-citta-12',
    name: 'Taxonomy of the 12 Unwholesome Consciousnesses (Akusala-citta)',
    tier: 'Intermediate',
    subfield: 'paramattha-vs-pannatti',
    definition:
      'Theravāda classifies all unwholesome mental episodes into 12 exact permutations: 8 greed-rooted (lobha-mūla), 2 hatred-rooted (dosa-mūla), and 2 delusion-rooted (moha-mūla) cittas.',
    intuitiveAnalogy:
      'A diagnostic periodic table of suffering: differentiating pleasant attachment with a justifying ideology (diṭṭhigatasampayutta) from raw impulse or cold perplexity.',
    mechanism:
      'The 8 lobha-mūla cittas combine 2 feelings (somanassa joy / upekkhā equanimity) × 2 view-states (diṭṭhi-associated / view-dissociated) × 2 instigations (unprompted asaṅkhārika / prompted sasaṅkhārika). The 2 dosa-mūla cittas are always accompanied by displeasure (domanassa), unprompted or prompted. The 2 moha-mūla cittas are always accompanied by upekkhā, paired either with skeptical doubt (vicikicchā) or restlessness (uddhacca).',
    nuanceAndEdgeCases:
      'Notice two profound psychological laws encoded in this grid: (1) hatred NEVER arises with pleasant feeling (it is strictly domanassa-sahagata), whereas greed often feels joyful (somanassa); (2) wrong-view (diṭṭhi) attaches exclusively to lobha-mūla, showing that clinging to opinions is structurally a species of greed!',
    argueAndTeachPlaybook:
      'Point out the brilliance of pairing diṭṭhi (dogmatic wrong view) with lobha rather than moha alone: ideological dogmatism persists because we crave the identity or comfort the view delivers.',
    linkedConceptIds: ['citta-ultimate', 'cetasika-52'],
    linkedSuiteIds: ['early-buddhist-praxis'],
    primarySource: 'Dhammasaṅgaṇī §365–430; Abhidhammatthasaṅgaha I.4–7',
    recallAnchor: '12 Akusala = 8 Lobha + 2 Dosa (always domanassa) + 2 Moha (vicikicchā / uddhacca).',
  },
  {
    id: 'sobhana-cetasika-25',
    name: 'Twenty-Five Beautiful Mental Factors (Sobhana-cetasika)',
    tier: 'Intermediate',
    subfield: 'paramattha-vs-pannatti',
    definition:
      'The 25 beautiful cetasikas—19 universal beautiful factors, 3 abstinences (virati), 2 illimitables (appamaññā: compassion and sympathetic joy), and the faculty of wisdom (paññindriya)—that elevate consciousness into kusala, sobhana-vipāka, or sobhana-kiriya.',
    intuitiveAnalogy:
      'Like balanced structural architecture where 19 foundational virtues (faith, mindfulness, moral shame/fear, pliancy, uprightness) stabilize the floor while wisdom (paññā) supplies clear lighting when conditions permit.',
    mechanism:
      'The 19 universals (saddhā, sati, hiri, ottappa, alobha, adosa, tatramajjhattatā, plus 6 pairs of tranquility/lightness/pliancy/wieldiness/proficiency/rectitude for mental body and consciousness) co-arise in every beautiful citta. Notice that mettā (loving-kindness) is actually adosa (non-hatred) among the 19 universals, whereas karuṇā and muditā are separate occasional appamaññā factors taking suffering or happy beings (paññatti) as objects!',
    nuanceAndEdgeCases:
      'Because karuṇā and muditā take "living beings" (a conventional concept, paññatti) as their objects, they do NOT appear in supramundane magga/phala cittas (whose sole object is unconditioned Nibbāna) or in the 5th jhāna (which requires equanimity)!',
    argueAndTeachPlaybook:
      'Delight students with this precision: even wholesome compassion (karuṇā) depends on conceptual beings as its object, explaining why Nibbāna-focused path moments operate via tatramajjhattatā/adosa rather than conceptual pity.',
    linkedConceptIds: ['cetasika-52', 'pannatti-twofold'],
    linkedSuiteIds: ['early-buddhist-praxis'],
    primarySource: 'Abhidhammatthasaṅgaha II.5–9; Aṭṭhasālinī 119–135',
    recallAnchor: '25 = 19 Sobhana-sādhāraṇa + 3 Virati + 2 Appamaññā (karuṇā/muditā) + 1 Paññā.',
  },
  {
    id: 'paramattha-vs-nibbana-object',
    name: 'Ahetuka Cittas (18 Rootless Consciousnesses)',
    tier: 'Intermediate',
    subfield: 'paramattha-vs-pannatti',
    definition:
      'The 18 classes of consciousness completely devoid of any of the six ethical roots (lobha, dosa, moha, alobha, adosa, amoha): 7 unwholesome-resultants, 8 wholesome-resultants, and 3 rootless functionals (pañcadvārāvajjana, manodvārāvajjana, hasituppāda).',
    intuitiveAnalogy:
      'Like automatic camera shutters and raw sensor pixels—recording color, sound, or pain faithfully without yet adding ethical love, hatred, or wisdom.',
    mechanism:
      'Because the 10 sense-consciousnesses (seeing, hearing, smelling, tasting, touching—each wholesome or unwholesome resultant) plus 2 sampaṭicchana and 3 santīraṇa are purely resultant (vipāka) processing raw sense impact, they require no roots. Similarly, the 2 adverting cittas and the Arahant’s smile-consciousness (hasituppāda) are rootless functional (ahetuka kiriya).',
    nuanceAndEdgeCases:
      'Crucially, "rootless" does NOT mean lacking consciousness or volition: every ahetuka citta still has all 7 universal cetasikas (including cetanā). Moreover, bodily touch (kāya-viññāṇa) is paired with either pleasant (sukha) or painful (dukkha) bodily feeling, whereas the other four sense-consciousnesses always arise with neutral equanimity (upekkhā)—meaning pleasure/pain from sight or sound arises in javana/santīraṇa, not in bare seeing itself!',
    argueAndTeachPlaybook:
      'Reveal that brilliant Abhidhamma insight: bare seeing and hearing carry neutral upekkhā-vedanā; only bodily contact (kāya-viññāṇa) carries raw physical sukha or dukkha directly.',
    linkedConceptIds: ['citta-ultimate', 'cittavithi-17-moments'],
    linkedSuiteIds: ['buddhavacana-nikayas'],
    primarySource: 'Abhidhammatthasaṅgaha I.8–11',
    recallAnchor: '18 Ahetuka = 7 Akusala-vipāka + 8 Kusala-vipāka + 3 Kiriya; only kāya-viññāṇa feels physical sukha/dukkha.',
  },

  // Subfield 2: seven-canonical-books (5 added)
  {
    id: 'dhammasangani-matika',
    name: 'Dhammasaṅgaṇī: Mātikā & Fourfold Book Structure',
    tier: 'Basic',
    subfield: 'seven-canonical-books',
    definition:
      'The first Abhidhamma book ("Enumeration of Dhammas"), structured around an opening 22-triplet / 100-couplet matrix (mātikā) followed by four sections classifying states of consciousness, materiality, concise definitions, and commentarial synopsis.',
    intuitiveAnalogy:
      'A master philosophical encyclopedia where the index (mātikā) is laid out up front as a 122-dimension coordinate grid before every single mental and material phenomenon is plotted inside it.',
    mechanism:
      'After the mātikā, the Cittuppāda-kaṇḍa breaks down cittas and cetasikas by ethical type; the Rūpa-kaṇḍa systematically defines materiality via single, double, and multi-fold mātikās; the Nikkhepa-kaṇḍa supplies concise definitions of the entire mātikā; and the Atthuddhāra-kaṇḍa provides a compact summary exposition (often called the Sāriputta synopsis in tradition).',
    nuanceAndEdgeCases:
      'Notice that Dhammasaṅgaṇī does NOT yet list "89 cittas" as a rigid closed tally or "52 cetasikas" as a fixed canonical count (some factors appear in overlapping lists called ye-vā-panaka—"or whatever other factors arise"); those exact closed tallies were refined in later commentaries and the Abhidhammatthasaṅgaha.',
    argueAndTeachPlaybook:
      'Highlight the scholarly nuance: Dhammasaṅgaṇī’s "ye-vā-panaka" ("whatever other immaterial factors arise") shows that canonical Abhidhamma stayed phenomenologically open rather than fossilized.',
    linkedConceptIds: ['sattappakarana-overview', 'cetasika-52'],
    linkedSuiteIds: ['councils-and-canonization'],
    primarySource: 'Dhammasaṅgaṇī §1–§1600; Aṭṭhasālinī',
    recallAnchor: '4 parts: Cittuppāda, Rūpa, Nikkhepa, Atthuddhāra; opens with 22 tikas + 100 dukas.',
  },
  {
    id: 'vibhanga-18-analyses',
    name: 'Vibhaṅga: Eighteen Systematic Analyses',
    tier: 'Intermediate',
    subfield: 'seven-canonical-books',
    definition:
      'The second canonical Abhidhamma book ("Book of Analysis"), dedicating eighteen chapters to core doctrinal themes (khandhas, āyatanas, dhātus, truths, faculties, dependent arising, mindfulness, jhāna, path, etc.) analyzed via Sutta, Abhidhamma, and Interrogative methods.',
    intuitiveAnalogy:
      'A three-lens microscope applied to eighteen foundational Buddhist doctrines: first reading them at wide-angle (Suttanta), then zooming to cellular resolution (Abhidhamma), then stress-testing every term (Pañhāpucchaka).',
    mechanism:
      'In each major chapter, Suttanta-bhājanīya quotes and unpacks Nikāya definitions; Abhidhamma-bhājanīya re-casts the exact topic in pure impersonal dhamma-terms (e.g., transforming 12-link paṭiccasamuppāda into single-moment co-arising); and Pañhāpucchaka runs the topic through the Dhammasaṅgaṇī mātikā ("Which are wholesome? Which are rooted in greed?").',
    nuanceAndEdgeCases:
      'Not all 18 chapters include all three parts (e.g., Khuddakavatthu-vibhaṅga enumerates mental defilements by numerical increments, and Dhammahadaya-vibhaṅga summarizes cosmological and plane distribution), showing historical layering within the treatise.',
    argueAndTeachPlaybook:
      'Have students compare the Suttanta and Abhidhamma sections of Khandha-vibhaṅga or Paṭiccasamuppāda-vibhaṅga side by side to witness the exact birth of Abhidhamma method.',
    linkedConceptIds: ['sattappakarana-overview', 'ekacittakkhanika-paticcasamuppada'],
    linkedSuiteIds: ['buddhavacana-nikayas'],
    primarySource: 'Vibhaṅga Ch. 1–18; Sammohavinodanī',
    recallAnchor: '18 chapters; triad method: Suttanta-bhājanīya, Abhidhamma-bhājanīya, Pañhāpucchaka.',
  },
  {
    id: 'dhatukatha-14-methods',
    name: 'Dhātukathā: Fourteen Methods of Inclusion & Association',
    tier: 'Advanced',
    subfield: 'seven-canonical-books',
    definition:
      'The third canonical Abhidhamma book, rigorously cross-examining how every dhamma stands in relation to the 5 aggregates, 12 sense-bases, and 18 elements through fourteen logical procedures of inclusion (saṅgaha) and association (sampayoga).',
    intuitiveAnalogy:
      'A relational database join-query engine verifying zero inconsistencies across every taxonomy in the canon.',
    mechanism:
      'Taking 125 subject categories (khandhas, āyatanas, dhātus, truths, faculties, roots, mātikā items), the Dhātukathā asks in 14 systematic permutations: "With how many aggregates is X included (saṅgahita)? With how many is it unincluded (asaṅgahita)? With how many is it associated (sampayutta) or dissociated (vippayutta)?"',
    nuanceAndEdgeCases:
      'One famous payoff of Dhātukathā’s rigor is proving the exact taxonomic footprint of Nibbāna: unincluded in the 5 khandhas (0), yet included in 1 āyatana (dhammāyatana) and 1 dhātu (dhammadhātu), and completely dissociated from all conditioned mental factors in terms of co-arising (sampayutta).',
    argueAndTeachPlaybook:
      'Explain why monks memorized Dhātukathā despite its dryness: if you try to meditate on "aggregates" without knowing which phenomena fall inside which category, your conceptual boundaries blur.',
    linkedConceptIds: ['khandha-ayatana-dhatu-mapping', 'sattappakarana-overview'],
    linkedSuiteIds: ['councils-and-canonization'],
    primarySource: 'Dhātukathā Ch. 1–14; Pañcappakaraṇaṭṭhakathā',
    recallAnchor: '14 methods testing saṅgaha/asaṅgaha & sampayutta/vippayutta across khandha-āyatana-dhātu.',
  },
  {
    id: 'yamaka-paired-logic',
    name: 'Yamaka: Paired Converse Logic & Pariññā',
    tier: 'Advanced',
    subfield: 'seven-canonical-books',
    definition:
      'The sixth canonical Abhidhamma book ("Book of Pairs"), composed of ten chapters (Mūla, Khandha, Āyatana, Dhātu, Sacca, Saṅkhāra, Anusaya, Citta, Dhamma, Indriya) deploying symmetrical direct and converse questions to eliminate equivocation.',
    intuitiveAnalogy:
      'An oral Socratic logic drill checking universal quantification: "All A are B, but are all B A? All not-A are not-B, or are some not-A still B?"',
    mechanism:
      'Each chapter investigates terms across three angles—delimitation of terminology (paṇṇatti-vāra), temporal arising/ceasing across planes (pavatti-vāra), and full comprehension (pariññā-vāra)—always pairing anuloma ("Is every wholesome dhamma a wholesome root?") with paṭiloma ("Is every wholesome root a wholesome dhamma?") and their negations.',
    nuanceAndEdgeCases:
      'Yamaka reveals subtle quantifier asymmetries: e.g., every kusala-mūla (alobha, adosa, amoha) is a kusala-dhamma (Wait—only when in a kusala citta! In sobhana-vipāka or kiriya, alobha/adosa/amoha are NOT kusala, they are avyākata!). Thus BOTH "All A are B" and "All B are A" can fail unless conditioned precisely!',
    argueAndTeachPlaybook:
      'Give students that exact Yamaka puzzle ("Are all kusala dhammas kusala roots? Are all kusala roots kusala dhammas?")—both answers are NO, demonstrating why Yamaka cures sloppy thinking.',
    linkedConceptIds: ['sattappakarana-overview', 'kathavatthu-atthamukha'],
    linkedSuiteIds: ['pramana-epistemology'],
    primarySource: 'Yamaka (Mūla-yamaka & Khandha-yamaka); Pañcappakaraṇaṭṭhakathā',
    recallAnchor: '10 chapters; paired direct/converse + positive/negative questions resolving quantifier traps.',
  },
  {
    id: 'vibhajjavada-identity',
    name: 'Vibhajjavāda ("Doctrine of Analysis") & Canonical Hermeneutics',
    tier: 'Intermediate',
    subfield: 'seven-canonical-books',
    definition:
      'The historical self-designation of early Sri Lankan and Pāli Theravāda orthodoxy—meaning "those who analyze/make distinctions"—rooted in the Buddha’s own refusal in the Suttapiṭaka to answer ambiguous either/or questions one-sidedly (ekāṃsavyākaraṇīya vs. vibhajjavyākaraṇīya).',
    intuitiveAnalogy:
      'When asked "Does medicine heal?", a Vibhajjavādin refuses a blunt yes/no and replies: "Which medicine, for which illness, in what dose?"',
    mechanism:
      'In the Subha Sutta (MN 99), the Buddha declares himself a Vibhajjavādin ("vibhajjavādo kho ahaṃ... nāhaṃ ettha ekaṃsavādo") rather than an absolutist generalizing over householders vs. renunciants. At the Third Council under Aśoka, Moggaliputta Tissa adopted "Vibhajjavāda" as the litmus test distinguishing authentic Sthavira orthodoxy from Sarvāstivāda ("everything exists unconditionally") and Puggalavāda.',
    nuanceAndEdgeCases:
      'Historically, not only the Sri Lankan Mahāvihāra Theravādins called themselves Vibhajjavādins; mainland Dharmaguptakas, Mahīśāsakas, and Kāśyapīyas also shared Vibhajjavāda roots (differing from Sarvāstivāda on trikāla). Thus Theravāda represents the surviving Pāli Mahāvihāra lineage of the broader Vibhajjavāda family.',
    argueAndTeachPlaybook:
      'Connect Vibhajjavāda directly to the four ways of answering questions (AN 4.42: categorical, analytical, counter-question, setting aside) so learners see Abhidhamma as Sutta method weaponized against metaphysical dogma.',
    linkedConceptIds: ['sattappakarana-overview', 'kathavatthu-atthamukha'],
    linkedSuiteIds: ['councils-and-canonization', 'early-sectarianism'],
    primarySource: 'MN 99 (Subha Sutta); AN 4.42; Mahāvaṃsa V; Kathāvatthu-aṭṭhakathā',
    recallAnchor: 'Vibhajjavāda = refusing blanket metaphysical claims (ekāṃsavāda) by dissecting conditions and contexts.',
  },

  // Subfield 3: sabhava-momentary-ontology (5 added)
  {
    id: 'sabhava-analytic',
    name: 'Sabhāva as Analytical Salakkhaṇa (Empty of Self-Substance)',
    tier: 'Advanced',
    subfield: 'sabhava-momentary-ontology',
    definition:
      'In Theravāda Abhidhamma commentaries, sabhāva ("own-nature/intrinsic mark") means the concrete, irreducible functional characteristic (salakkhaṇa) that distinguishes one momentary dhamma from another—explicitly conditioned, transient, and devoid of independent substance.',
    intuitiveAnalogy:
      'Salt’s saltiness vs. sugar’s sweetness: having a distinct flavor-signature does not mean salt is eternal, uncaused, or self-creating.',
    mechanism:
      'The commentaries famously define a dhamma as "attano sabhāvaṃ dhāretī ti dhammo" ("that which bears its own characteristic"), immediately qualifying it in Visuddhimagga and ṭīkās with "parabhāva-suñña" and "paccayāyatta-vutti"—each dhamma’s sabhāva operates strictly in dependence on conditions (paccaya) and vanishes instantly.',
    nuanceAndEdgeCases:
      'Ledi Sayadaw (Paramatthadīpanī) warns against treating "dhamma" and "sabhāva" as two separate things ("a dhamma that *possesses* a sabhāva like a person wearing a coat"). Rather, sabhāva IS the dhamma itself as a dynamic happening—hardness IS earth-element, not an underlying substrate *having* hardness!',
    argueAndTeachPlaybook:
      'Deploy Ledi Sayadaw’s anti-grammar move: "Pāli says ’bears its own nature’ only as a figure of speech (kattukāraka); there is no bear behind the bearing."',
    linkedConceptIds: ['sabhava-vs-svabhava-contrast', 'paramattha-vs-pannatti'],
    linkedSuiteIds: ['nagarjuna-madhyamaka', 'sarvastivada-vaibhasika'],
    primarySource: 'Aṭṭhasālinī 39; Visuddhimagga VIII.246; Paramatthadīpanī',
    recallAnchor: 'Sabhāva = functional salakkhaṇa (e.g., hardness), NOT substance; dhamma IS its sabhāva.',
  },
  {
    id: 'khanavada-1-to-17-ratio',
    name: 'Khaṇavāda & the 1:17 Mind–Matter Duration Ratio',
    tier: 'Advanced',
    subfield: 'sabhava-momentary-ontology',
    definition:
      'Theravāda’s mature theory of momentariness assigns 3 sub-moments (uppāda, ṭhiti, bhaṅga) to a single mental moment (cittakkhaṇa), while assigning 17 cittakkhaṇas (51 sub-moments) to the lifespan of a material cluster (rūpa-kalāpa).',
    intuitiveAnalogy:
      'Imagine a musical chord (rūpa) vibrating across seventeen rapid beats of attention (cittas): the melody of thoughts flashes far faster than the resonance of physical matter.',
    mechanism:
      'Because a physical sense-organ (e.g., cakkhu-pasāda) and a physical visible object (rūpārammaṇa) must remain standing across the entire 17-moment pañcadvāra-vīthi—from atīta-bhavaṅga through 7 javanas and 2 tadārammaṇas—rūpa’s duration (ṭhiti) spans 49 sub-moments between its 1st uppāda sub-moment and 51st bhaṅga sub-moment.',
    nuanceAndEdgeCases:
      'Two material properties—jīvita-navaka/kammaja or cittaja-rūpa—have a subtle exception at death: when cuti-citta arises, kamma-born matter ceases arising 17 mind-moments BEFORE death so that all kammaja-rūpa expires cleanly on the bhaṅga sub-moment of cuti-citta! Also note that the four anipphanna characteristics (upacaya, santati, jaratā, aniccatā) map onto uppāda, ṭhiti, and bhaṅga of rūpa.',
    argueAndTeachPlaybook:
      'Explain why Sautrāntika radical momentariness (1-instant matter) forced Sautrāntika into causal indirectness/representationalism, whereas Theravāda’s 17-moment rūpa lifespan allows direct present-object sense perception!',
    linkedConceptIds: ['cittavithi-17-moments', 'rupa-kalapa'],
    linkedSuiteIds: ['sautrantika-critique'],
    primarySource: 'Abhidhammatthasaṅgaha IV.7, VI.9; Visuddhimagga XX.24',
    recallAnchor: '1 Citta = 3 khaṇas; 1 Rūpa = 17 cittakkhaṇas (51 khaṇas); kammaja-rūpa stops originating 17 moments before cuti.',
  },
  {
    id: 'rupa-kalapa',
    name: 'Rūpa-Kalāpa Ontology (21 Material Clusters)',
    tier: 'Intermediate',
    subfield: 'sabhava-momentary-ontology',
    definition:
      'Material phenomena never exist as isolated standalone elements; they always arise in microscopic, causally bound clusters called kalāpas (21 distinct types across kamma, citta, utu, and āhāra origins), bonded by cohesion (āpo) and separated by space-gaps (ākāsa-dhātu).',
    intuitiveAnalogy:
      'Like molecular packets rather than loose single atoms: you never encounter pure "color" floating without temperature, cohesion, and extension.',
    mechanism:
      'Every kalāpa contains at minimum the 8 inseparable elements (suddhaṭṭhaka). Kamma produces 9 types (including 5 sense-decads, 2 sex-decads, heart-base decad, vital nonad); citta produces 6 types (from pure octad up to bodily/vocal intimation sound-clusters); utu produces 4 types (pure octad, sound nonad, plus lightness/pliancy/wieldiness clusters); āhāra produces 2 types.',
    nuanceAndEdgeCases:
      'Notice the critical epistemological rule: a physical kalāpa is STILL composite and therefore conceptually dissectible—its constituent 8–13 rūpas are distinct paramatthas, whereas the cluster-unit "kalāpa" itself is technically treated by sub-commentaries as a structural grouping (kalāpa-samūha) rather than a new 29th paramattha!',
    argueAndTeachPlaybook:
      'Contrast Theravāda kalāpa with Vaiśeṣika/Vaibhāṣika paramāṇu: kalāpas are dynamic process-bundles sharing a single lifespan, not eternal spatial indivisible particles.',
    linkedConceptIds: ['rupa-28', 'ghana-fourfold-compactness'],
    linkedSuiteIds: ['sarvastivada-vaibhasika'],
    primarySource: 'Abhidhammatthasaṅgaha VI.16–22; Visuddhimagga XI / XVIII',
    recallAnchor: '21 Kalāpas: 9 Kamma + 6 Citta + 4 Utu + 2 Āhāra; minimum unit = 8-fold suddhaṭṭhaka.',
  },
  {
    id: 'ghana-fourfold-compactness',
    name: 'Ghana-Vinibbhoga (Dismantling Fourfold Compactness)',
    tier: 'Expert',
    subfield: 'sabhava-momentary-ontology',
    definition:
      'The analytical insight operation whereby four perceptual illusions of solidity (ghana: continuity, mass, function, and object) are broken apart so that the mind directly witnesses moment-to-moment non-self.',
    intuitiveAnalogy:
      'Slowing down a film reel frame by frame (santati-ghana), zooming into pixels (samūha-ghana), isolating separate instruments in an orchestra (kicca-ghana), and noticing each note heard separately (ārammaṇa-ghana).',
    mechanism:
      'Santati-ghana blurs successive arising-and-ceasing moments into an enduring river; samūha-ghana blurs co-arisen kalāpa elements or citta+cetasikas into one lump; kicca-ghana blurs distinct simultaneous functions (seeing, feeling, intending) into "me acting"; ārammaṇa-ghana blurs multiple cognitive objects/events into one continuous observer. Commentaries declare that until all four ghanas are penetrated, sakkāyadiṭṭhi’s subtle sense of solidity survives.',
    nuanceAndEdgeCases:
      'Note that Pa-Auk Sayadaw and Burmese vipassanā masters emphasize samūha-ghana dissection of kalāpas into the 4 primaries before advancing to santati-ghana in udayabbaya, whereas Mahasi Sayadaw’s school emphasizes immediate temporal santati-ghana observation of rising-and-falling phenomena.',
    argueAndTeachPlaybook:
      'Map this directly onto modern Burmese vipassanā pedagogy: both kalāpa-analysis and moment-to-moment noting target the exact same four commentarial ghanas.',
    linkedConceptIds: ['rupa-kalapa', 'satta-visuddhi-map'],
    linkedSuiteIds: ['buddhist-modernism-reform'],
    primarySource: 'Visuddhimagga XX; Paramatthamañjūsā; Abhidhammatthavibhāvinī',
    recallAnchor: '4 Ghanas: Santati (continuity), Samūha (cluster), Kicca (function), Ārammaṇa (object).',
  },
  {
    id: 'sabhava-vs-svabhava-contrast',
    name: 'Presentism & Rejection of Trikāla Substance',
    tier: 'Advanced',
    subfield: 'sabhava-momentary-ontology',
    definition:
      'Theravāda Vibhajjavāda insists that only present conditioned dhammas (and timeless Nibbāna) exist in the ultimate sense; past dhammas have completely ceased (niruddha) and future dhammas have not yet arisen (anuppanna).',
    intuitiveAnalogy:
      'Yesterday’s thunderclap is gone and tomorrow’s rain is unborn—only the present lightning flash actually performs work right now.',
    mechanism:
      'In Kathāvatthu I.6 and Sammohavinodanī, Theravāda distinguishes three senses of "present" (paccuppanna): momentary present (khaṇa-paccuppanna, a single uppāda-ṭhiti-bhaṅga), serial present (santati-paccuppanna, a continuous episode like sitting or thinking), and lifetime present (addhā-paccuppanna). Ultimately, only khaṇa-paccuppanna exists causally right now.',
    nuanceAndEdgeCases:
      'How do we speak meaningfully of past and future in Vibhajjavāda? Through paññatti (time-designation based on prior/future causal links) and through present memory-impressions or present causal trajectories—never by stashing real dhammas inside past/future ontological drawers.',
    argueAndTeachPlaybook:
      'Teach the three scales of "present" (momentary, serial, lifetime) to show how Theravāda connects ultra-precise physics/phenomenology to everyday monastic speech.',
    linkedConceptIds: ['sabhava-analytic', 'kv-sarvam-asti-critique'],
    linkedSuiteIds: ['sarvastivada-vaibhasika', 'analytic-buddhist-philosophy'],
    primarySource: 'Kathāvatthu I.6; Visuddhimagga XIV.185–190; Sammohavinodanī',
    recallAnchor: '3 Present scales: khaṇa (momentary), santati (serial), addhā (lifetime); past/future do NOT exist as substances.',
  },

  // Subfield 4: cittavithi-bhavanga (6 added)
  {
    id: 'cittavithi-17-moments',
    name: '17-Moment Pañcadvāra-vīthi (Five-Sense Cognitive Process)',
    tier: 'Intermediate',
    subfield: 'cittavithi-bhavanga',
    definition:
      'The complete, maximal sense-door perceptual cycle spanning 17 mind-moments: atīta-bhavaṅga (1), bhavaṅga-calana (2), bhavaṅgupaccheda (3), pañcadvārāvajjana (4), pañca-viññāṇa (5), sampaṭicchana (6), santīraṇa (7), voṭṭhapana (8), 7 javanas (9–15), and 2 tadārammaṇas (16–17).',
    intuitiveAnalogy:
      'The Aṭṭhasālinī’s Mango Simile: a king sleeps under a mango tree (bhavaṅga); a ripe mango falls and brushes his ear (impact/calana); he wakes (āvajjana), sees the fruit (viññāṇa), picks it up (sampaṭicchana), inspects it (santīraṇa), decides it is ripe (voṭṭhapana), eats seven bites (7 javanas), and swallows the last two lingering tastes (2 tadārammaṇas) before falling back asleep.',
    mechanism:
      'Notice the functional shift: moments 1–3, 5, 6, 7, 16, 17 are strictly vipāka (passive resultant); moments 4 and 8 are kiriya (rootless functional steering); ONLY moments 9–15 (javanas) are karmically active kusala/akusala (or Arahant kiriya). Depending on object intensity (atimahanta, mahanta, paritta, atiparitta), the cycle terminates at tadārammaṇa, javana, voṭṭhapana, or never leaves bhavaṅga vibration.',
    nuanceAndEdgeCases:
      'A common misconception is that we "understand" a chair or hear a meaningful word in a single 17-moment sense-door process. In fact, a single pañcadvāra-vīthi cognizes ONLY a raw present paramattha sense-datum (color patch, raw sound); subsequent rapid mind-door processes (manodvāra-vīthi: tad-anuvattaka) recall the just-passed datum, synthesize shapes/names (paññatti), and generate conceptual recognition and emotional narratives!',
    argueAndTeachPlaybook:
      'Use the "follow-up mind-door processes" (tad-anuvattaka manodvāra-vīthi) to explain how Theravāda bridges raw sensory physics and conceptual meaning without collapsing them.',
    linkedConceptIds: ['bhavanga-continuum', 'manodvara-vithi', 'cetana-javana-kamma'],
    linkedSuiteIds: ['early-buddhist-praxis', 'neuroscience-secular-ai-now'],
    primarySource: 'Abhidhammatthasaṅgaha IV.6–15; Aṭṭhasālinī 271–280',
    recallAnchor: '1-3 Bhavaṅga, 4 Āvajjana, 5 Viññāṇa, 6 Sampaṭicchana, 7 Santīraṇa, 8 Voṭṭhapana, 9-15 Javana, 16-17 Tadārammaṇa.',
  },
  {
    id: 'manodvara-vithi',
    name: 'Manodvāra-vīthi (Mind-Door Cognitive Process)',
    tier: 'Intermediate',
    subfield: 'cittavithi-bhavanga',
    definition:
      'Independent cognitive processes occurring purely through the mind-door (manodvāra = bhavaṅga) without fresh physical sense-impact—responsible for memory, imagination, conceptual synthesis, dreams, insight meditation, and jhāna/supramundane absorptions.',
    intuitiveAnalogy:
      'While the 5-sense-door vīthi is a live camera feed, the mind-door vīthi is the internal editing studio—replaying past clips, assembling words/stories, or entering deep meditative absorption.',
    mechanism:
      'In a standard kāmāvacara manodvāra-vīthi, bhavaṅga vibrates (calana) and stops (upaccheda), followed directly by manodvārāvajjana (1 moment, rootless functional), then 7 javanas, and (if the object is clear/vibhūta and kāmāvacara) 2 tadārammaṇas—skipping pañca-viññāṇa, sampaṭicchana, santīraṇa, and voṭṭhapana entirely.',
    nuanceAndEdgeCases:
      'Abhidhamma specifies four sequential "consequent mind-door processes" (tad-anuvattaka manodvāra-vīthi) immediately following a sense-door perception: (1) grasping the just-ceased object (atīta-ggahaṇa), (2) grasping its form/gestalt (samūha-ggahaṇa), (3) grasping its meaning (attha-ggahaṇa), and (4) grasping its linguistic name (nāma-ggahaṇa)!',
    argueAndTeachPlaybook:
      'Teach the four tad-anuvattaka manodvāra-vīthis—it reads like a 5th-century predictive-processing model of how raw pixels become named concepts!',
    linkedConceptIds: ['cittavithi-17-moments', 'appana-vithi'],
    linkedSuiteIds: ['pramana-epistemology', 'neuroscience-secular-ai-now'],
    primarySource: 'Abhidhammatthasaṅgaha IV.16–25; Abhidhammatthavibhāvinī',
    recallAnchor: 'Manodvārāvajjana → 7 Javanas → (2 Tadārammaṇas if vibhūta kāmāvacara); skips sampaṭicchana/santīraṇa.',
  },
  {
    id: 'patisandhi-bhavanga-cuti',
    name: 'Paṭisandhi–Bhavaṅga–Cuti & Death-Proximate Process',
    tier: 'Advanced',
    subfield: 'cittavithi-bhavanga',
    definition:
      'The mechanism of karmic rebirth across lifetimes: during the dying cognitive process (maraṇāsanna-vīthi), five weakened javanas grasp a kamma, kamma-sign, or destiny-sign, which directly determines the object and citta-type of the next life’s paṭisandhi, bhavaṅga, and cuti.',
    intuitiveAnalogy:
      'Like the final bookmark placed as a book closes—when the next volume opens immediately in the next moment, it opens at that exact page and tone.',
    mechanism:
      'At death, the dying person’s final javanas run only 5 times (instead of 7) due to failing heart-base vitality. Immediately upon cuti-citta’s dissolution (bhaṅga), a fresh paṭisandhi-citta arises in the new realm via anantara-paccaya, driven by the kamma that matured at death (garuka heavy, āsanna death-proximate, āciṇṇa habitual, or kaṭattā reserve kamma), taking the exact object presented to those final 5 javanas.',
    nuanceAndEdgeCases:
      'Crucially, the kamma that determines ONE’S OWN final javana is NOT necessarily the exact kamma that generates the next paṭisandhi—sometimes past weighty/habitual kamma projects a kammanimitta (image of the past deed) or gatinimitta (vision of the upcoming womb/realm) onto the dying mind-door, triggering the 5 final javanas.',
    argueAndTeachPlaybook:
      'Explain why Theravāda hospice care emphasizes reminding dying practitioners of past generosity or virtue: it shifts the ārammaṇa available to the final 5 javanas without magic or priestly absolution.',
    linkedConceptIds: ['bhavanga-continuum', 'no-antarabhava-argument'],
    linkedSuiteIds: ['early-buddhist-praxis'],
    primarySource: 'Visuddhimagga XVII.125–166; Abhidhammatthasaṅgaha V.28–35',
    recallAnchor: '5 final javanas (maraṇāsanna) → Cuti → immediate Paṭisandhi (same object: kamma, kammanimitta, or gatinimitta).',
  },
  {
    id: 'cetana-javana-kamma',
    name: 'Javana, Cetanā, and the Fourfold Kamma Classification',
    tier: 'Intermediate',
    subfield: 'cittavithi-bhavanga',
    definition:
      'Theravāda correlates the 7 javana moments directly with the timing of kammic maturation (pākakāla): the 1st javana ripens in this life (diṭṭhadhammavedanīya), the 7th in the next life (upapajjavedanīya), and javanas 2–6 across subsequent lifetimes until Nibbāna (aparāpariyavedanīya).',
    intuitiveAnalogy:
      'Seven seeds thrown from one hand: the first lacks āsevana backup so it must sprout quickly or become barren (ahosi-kamma); the middle five have mutual momentum to wait across ages; the seventh anchors the very next birth.',
    mechanism:
      'Supported by āsevana-paccaya, the 2nd–6th javanas receive amplification from preceding moments AND give amplification to succeeding moments, conferring boundless duration across future lives (aparāpariyavedanīya). The 1st javana lacks prior āsevana support (it can ripen only in this lifetime or lapse as ahosi), while the 7th lacks a following javana (ripening only in the immediately following existence or lapsing).',
    nuanceAndEdgeCases:
      'Even an Arahant’s past aparāpariyavedanīya kamma becomes ahosi-kamma (defunct) at parinibbāna, demonstrating that kamma is conditional potentiality, not an indestructible metaphysical ledger.',
    argueAndTeachPlaybook:
      'Use this 1 / 2–6 / 7 javana breakdown to show how meticulously Abhidhamma integrates cognitive micro-mechanics with ethical soteriology.',
    linkedConceptIds: ['cittavithi-17-moments', 'asevana-repetition'],
    linkedSuiteIds: ['early-buddhist-praxis'],
    primarySource: 'Visuddhimagga XIX.14–16; Abhidhammatthasaṅgaha V.18–22',
    recallAnchor: 'Javana 1 = this life; Javana 7 = next life; Javanas 2–6 = indefinite future lives; else Ahosi-kamma.',
  },
  {
    id: 'appana-vithi',
    name: 'Appanā-vīthi (Jhāna & Supramundane Absorption Processes)',
    tier: 'Advanced',
    subfield: 'cittavithi-bhavanga',
    definition:
      'A specialized high-intensity mind-door process (appanā-vīthi) in which four or three preliminary sense-sphere javanas (parikamma, upacāra, anuloma, plus gotrabhū) accelerate directly into sublime jhāna or supramundane path-fruition absorption.',
    intuitiveAnalogy:
      'A runway takeoff sequence: four rapid accelerating passes on the tarmac (kāmāvacara preparatory javanas) lifting off seamlessly into sustained flight (jhāna) or breaking Earth’s gravity altogether (lokuttara magga-phala).',
    mechanism:
      'In mundane samatha appanā-vīthi, after manodvārāvajjana, the mind runs parikamma–upacāra–anuloma–gotrabhū (each 1 moment of mahākusala/mahākiriya), followed immediately by sustained jhāna javanas (unbounded in number for mastered jhāna) without tadārammaṇa. In lokuttara appanā-vīthi, gotrabhū switches the object to Nibbāna, magga arises for strictly ONE moment, and 2 (or 3 for sharp-faculty tikkhapuggala) phala moments follow immediately before dropping back to bhavaṅga.',
    nuanceAndEdgeCases:
      'Because magga-citta arises for literally ONE single cittakkhaṇa in a person’s entire history at each of the four stages (Sotāpatti, Sakadāgāmi, Anāgāmi, Arahatta), Buddhaghosa calls it the rarest, swiftest transformative instant in existence—followed immediately by paccavekkhaṇa (reviewing vīthi) examining the path, fruition, Nibbāna, abandoned defilements, and remaining defilements.',
    argueAndTeachPlaybook:
      'Highlight the contrast: mundane jhāna can hold its appanā javana stream for hours, whereas supramundane magga-citta lasts strictly ONE mind-moment!',
    linkedConceptIds: ['manodvara-vithi', 'gotrabhu-threshold'],
    linkedSuiteIds: ['early-buddhist-praxis'],
    primarySource: 'Abhidhammatthasaṅgaha IV.21–25; Visuddhimagga IV & XXII',
    recallAnchor: 'Parikamma–Upacāra–Anuloma–Gotrabhū → Jhāna (many moments) OR Magga (strictly 1 moment) + 2–3 Phala.',
  },
  {
    id: 'pabhassara-citta-theravada',
    name: 'Pabhassara Citta Identified with Bhavaṅga',
    tier: 'Expert',
    subfield: 'cittavithi-bhavanga',
    definition:
      'In commenting on AN 1.49 ("Luminous, monks, is this mind, and it is defiled by adventitious defilements"), Theravāda commentaries identify the "luminous mind" (pabhassara citta) strictly with bhavaṅga—pure relative to active akusala javanas, yet still conditioned vipāka.',
    intuitiveAnalogy:
      'Clear glass water before ink is dropped in: it is naturally transparent relative to the ink (adventitious defilements in javanas), yet it is still ordinary H2O, not an eternal ocean of enlightenment.',
    mechanism:
      'Buddhaghosa (Manorathapūraṇī on AN 1.49 and Aṭṭhasālinī 140) explains that bhavaṅga is called pabhassara ("radiant/clear") because, as resultant consciousness (especially tihetuka bhavaṅga), it contains no akusala cetasikas; defilements enter only "adventitiously" (āgantuka) during active akusala javana impulses.',
    nuanceAndEdgeCases:
      'This marks a razor-sharp divergence from Mahāyāna Tathāgatagarbha and Tibetan/East Asian readings of prakṛti-prabhāsvara-citta: in Theravāda, pabhassara bhavaṅga is STILL conditioned, impermanent, and possessed even by unawakened beings with latent anusayas—so bhavaṅga is NOT already awakened Buddha-nature!',
    argueAndTeachPlaybook:
      'Use AN 1.49 + Manorathapūraṇī as a masterclass in sectarian hermeneutics: the exact same early sutta verse becomes bhavaṅga in Theravāda and Tathāgatagarbha in Mahāyāna.',
    linkedConceptIds: ['bhavanga-continuum', 'cittavithi-17-moments'],
    linkedSuiteIds: ['tathagatagarbha-synthesis', 'early-sectarianism'],
    primarySource: 'AN 1.49–52; Manorathapūraṇī I; Aṭṭhasālinī 140',
    recallAnchor: 'Theravāda pabhassara citta = uncorrupted vipāka bhavaṅga, NOT eternal unconditioned Buddha-nature.',
  },

  // Subfield 5: patthana-24-conditions (6 added)
  {
    id: 'sahajata-annamanna',
    name: 'Sahajāta, Aññamañña & Nissaya Paccayas (Simultaneous Support Web)',
    tier: 'Intermediate',
    subfield: 'patthana-24-conditions',
    definition:
      'Three tightly nested simultaneous conditions in the Paṭṭhāna: Conascence (sahajāta: A makes B arise with it), Mutuality (aññamañña: A and B mutually support each other like a tripod), and Support (nissaya: A acts as ground/foundation for B).',
    intuitiveAnalogy:
      'Three bamboo poles leaning together in a tripod (aññamañña): none stands first and none stands alone—if you pull one out, all three drop simultaneously.',
    mechanism:
      'Sahajāta connects citta+cetasikas, the 4 mahābhūtas, citta/kamma-to-co-arisen-rūpa, and nāma-hadayavatthu at paṭisandhi. Aññamañña is narrower: it holds among citta+cetasikas, among the 4 mahābhūtas, and between nāma and hadayavatthu ONLY at paṭisandhi (because citta does not mutually produce ordinary post-conception kamma-born matter). Nissaya is broader, encompassing both conascent sahajāta-nissaya and prenascent vatthu-nissaya.',
    nuanceAndEdgeCases:
      'Notice the precision: citta conditions cittaja-rūpa via sahajāta and nissaya, but NOT via aññamañña (since cittaja-rūpa does not reciprocally condition citta!). Only at the single moment of conception (paṭisandhi) do nāma and hadayavatthu condition each other mutually via aññamañña-paccaya.',
    argueAndTeachPlaybook:
      'Draw concentric circles: Nissaya (widest) > Sahajāta > Aññamañña (tightest mutual reciprocity) to show how Paṭṭhāna eliminates vague talk of "everything causes everything."',
    linkedConceptIds: ['patthana-24-overview', 'sampayutta-vs-vippayutta'],
    linkedSuiteIds: ['chinese-buddhist-schools'],
    primarySource: 'Paṭṭhāna I.6–8; Abhidhammatthasaṅgaha VIII.16–17',
    recallAnchor: 'Tripod = Aññamañña; Lamp+Light = Sahajāta; Earth/Canvas = Nissaya (includes prenascent sense-bases).',
  },
  {
    id: 'pacchajata-vs-purejata',
    name: 'Purejāta (Prenascence) vs. Pacchājāta (Postnascence)',
    tier: 'Advanced',
    subfield: 'patthana-24-conditions',
    definition:
      'Two asymmetrical mind–matter temporal relations in the Paṭṭhāna: Purejāta occurs when earlier-arisen materiality (sense-bases and sense-objects) conditions later consciousness; Pacchājāta occurs when later-arisen consciousness sustains earlier-arisen bodily materiality.',
    intuitiveAnalogy:
      'Purejāta is a pre-built musical instrument enabling a musician to play; Pacchājāta is subsequent rain nourishing young crops that already sprouted earlier.',
    mechanism:
      'Because rūpa lasts 17 mind-moments, the eye-sensitivity (cakkhu-pasāda) and visible object arising at moment 1 sit prior to eye-consciousness (moment 5) and condition it via vatthu-purejāta and ārammaṇa-purejāta. Conversely, every active citta + cetasika (except ahetuka/arūpa exceptions) sends sustaining vitality to already-existing kamma/citta/utu/āhāra-born bodily rūpa via pacchājāta-paccaya.',
    nuanceAndEdgeCases:
      'Crucial exception: At the very first moment of life (paṭisandhi), hadayavatthu and paṭisandhi-citta arise SIMULTANEOUSLY—so at conception, hadayavatthu is NOT purejāta, it is sahajāta-nissaya! Purejāta applies only from the second moment (bhavaṅga) onward. Also, in arūpaloka (no rūpa), NEITHER purejāta nor pacchājāta operates.',
    argueAndTeachPlaybook:
      'Test mastery with the paṭisandhi trick question: "Why isn’t heart-base a purejāta condition for rebirth-linking consciousness?" Because both arise simultaneously at moment 1!',
    linkedConceptIds: ['patthana-24-overview', 'khanavada-1-to-17-ratio'],
    linkedSuiteIds: ['analytic-buddhist-philosophy'],
    primarySource: 'Paṭṭhāna I.10–11; Visuddhimagga XVII.76–80',
    recallAnchor: 'Purejāta: earlier rūpa → later citta (not at paṭisandhi!). Pacchājāta: later citta → earlier rūpa.',
  },
  {
    id: 'arammana-adhipati-modes',
    name: 'Ārammaṇa (Object) & Adhipati (Predominance) Conditioning',
    tier: 'Intermediate',
    subfield: 'patthana-24-conditions',
    definition:
      'Conditionality exerted by the object of awareness (ārammaṇa-paccaya) and by supreme predominance (adhipati-paccaya), divided into object-predominance (ārammaṇādhipati) and conascent faculty predominance (sahajātādhipati).',
    intuitiveAnalogy:
      'Ārammaṇa is a cane helping an infirm person stand up; Ārammaṇādhipati is a cherished jewel or supreme ideal that magnetically commands the entire mind’s reverence.',
    mechanism:
      'Every citta and cetasika depends on an ārammaṇa-paccaya (visible form, sound, concept/paññatti, past/future thought, or Nibbāna)—so ALL 6 paramatthas+paññatti categories can serve as ārammaṇa! When an object is intensely esteemed (garuṃ katvā), it becomes ārammaṇādhipati (and ārammaṇūpanissaya). Meanwhile, sahajātādhipati occurs when one of chanda, viriya, citta, or vīmaṃsā rules a javana process.',
    nuanceAndEdgeCases:
      'Notice the asymmetric restriction: while ANY object (even a hateful enemy or mundane paññatti) can be ārammaṇa-paccaya, hatred-rooted (dosa-mūla) and delusion-rooted (moha-mūla) cittas CANNOT experience ārammaṇādhipati (because you only prize/esteem what you desire or deeply revere, such as greed-objects or Nibbāna!).',
    argueAndTeachPlaybook:
      'Highlight how Abhidhamma distinguishes mere cognitive attraction/focus (ārammaṇa) from motivational valorization (ārammaṇādhipati).',
    linkedConceptIds: ['patthana-24-overview', 'nibbana-asankhata'],
    linkedSuiteIds: ['early-buddhist-praxis'],
    primarySource: 'Paṭṭhāna I.2–3; Abhidhammatthasaṅgaha VIII.14–15',
    recallAnchor: 'Ārammaṇa = any cognitive object (even paññatti/Nibbāna); Adhipati = supreme esteemed object or 1 of 4 inner rulers.',
  },
  {
    id: 'upanissaya-threefold',
    name: 'Upanissaya-paccaya (Threefold Decisive Support)',
    tier: 'Advanced',
    subfield: 'patthana-24-conditions',
    definition:
      'Powerful causal inducement (upanissaya) operating in three distinct modes: Object Decisive Support (ārammaṇūpanissaya), Proximity Decisive Support (anantarūpanissaya), and Natural/Habitual Decisive Support (pakatūpanissaya).',
    intuitiveAnalogy:
      'While nissaya is the immediate floor under your feet right now, pakatūpanissaya is the entire history of training, climate, diet, and companions that strongly inclines what you do next.',
    mechanism:
      'Ārammaṇūpanissaya is identical in membership to ārammaṇādhipati (an intensely valued object pulling action). Anantarūpanissaya overlaps with anantara/samanantara/natthi/vigata (the immediately ceased citta clearing space with decisive momentum for the next citta). Pakatūpanissaya is the widest non-simultaneous causal umbrella in Theravāda: prior faith, greed, climate, food, teachers, or even past actions acting as powerful indirect predisposing conditions for later mental states.',
    nuanceAndEdgeCases:
      'Crucially, pakatūpanissaya allows ethically opposite conditioning across time—an unwholesome act (e.g., killing or anxiety) can serve as pakatūpanissaya for intense wholesome remorse and renunciation (samvega), and wholesome pride in learning can serve as pakatūpanissaya for unwholesome conceit!',
    argueAndTeachPlaybook:
      'Use pakatūpanissaya to explain how Theravāda handles environmental, social, and psychological conditioning without determinism.',
    linkedConceptIds: ['patthana-24-overview', 'patthana-4-master-synthesis'],
    linkedSuiteIds: ['engaged-buddhism-ecophilosophy'],
    primarySource: 'Paṭṭhāna I.9; Abhidhammatthasaṅgaha VIII.18',
    recallAnchor: '3 Upanissayas: Ārammaṇūpanissaya (esteemed object), Anantarūpanissaya (contiguity), Pakatūpanissaya (habit/climate/character).',
  },
  {
    id: 'anantara-natthi-vigata',
    name: 'Anantara, Samanantara, Natthi & Vigata (Contiguity Quartet)',
    tier: 'Intermediate',
    subfield: 'patthana-24-conditions',
    definition:
      'Four Paṭṭhāna conditions that share identical extension (applying strictly to successive mental moments, citta-cetasika), analyzing how the cessation of moment A enables moment B to arise seamlessly without gap.',
    intuitiveAnalogy:
      'A monarch abdicating the throne: "proximity" stresses no gap between reigns (anantara); "contiguity" stresses orderly lawful succession (samanantara); "absence" stresses the former king’s departure (natthi); "disappearance" stresses his vacant seat enabling the successor (vigata).',
    mechanism:
      'Every non-parinibbāna citta conditions the immediately next citta through all four simultaneously. Only the Arahant’s final cuti-citta (parinibbāna-cuti) ceases without functioning as anantara-paccaya for a subsequent citta!',
    nuanceAndEdgeCases:
      'Why list four if they apply to the exact same pairs of mental moments? Because Paṭṭhāna analyzes conditioning by aspect/mode (attha-vasena), distinguishing temporal adjacency (anantara), lawful ordering (cittaniyāma / samanantara), and causal clearing-space through non-persistence (natthi/vigata)—refuting the eternalist claim that old thoughts stay piled up.',
    argueAndTeachPlaybook:
      'Point to the Arahant’s final cuti-citta as the single dramatic exception where the Contiguity Quartet finally terminates.',
    linkedConceptIds: ['no-antarabhava-argument', 'patthana-24-overview'],
    linkedSuiteIds: ['early-sectarianism'],
    primarySource: 'Paṭṭhāna I.4–5, I.22–23; Abhidhammatthasaṅgaha VIII.14, 22',
    recallAnchor: '4 identical-extension conditions governing sequential mental flow; halted ONLY at parinibbāna-cuti.',
  },
  {
    id: 'ekacittakkhanika-paticcasamuppada',
    name: 'Ekacittakkhaṇika-Paṭiccasamuppāda (Single-Moment Dependent Arising)',
    tier: 'Expert',
    subfield: 'patthana-24-conditions',
    definition:
      'The Vibhaṅga and Sammohavinodanī doctrine that all twelve links of Dependent Origination operate concurrently within a single mind-moment via sahajāta and aññamañña conditions, complementing the three-lifetime Sutta model.',
    intuitiveAnalogy:
      'Seeing the twelve spokes of a bicycle wheel both in how each revolution rolls down the road (three-life model) and how all twelve spokes hold tension together in one instant (single-moment model).',
    mechanism:
      'In an unwholesome citta, delusion (moha) = avijjā; volition (cetanā) = saṅkhāra; citta = viññāṇa; associated mental factors = nāma(rūpa); manāyatana = saḷāyatana; phassa = phassa; vedanā = vedanā; lobha = taṇhā/upādāna; associated kamma/cetanā = bhava; the uppāda sub-moment = jāti; and ṭhiti-bhaṅga = jarāmaraṇa.',
    nuanceAndEdgeCases:
      'Wait—what about kusala or vipāka moments where lobha/moha are absent? In Vibhaṅga Ch. 6, even in wholesome or indeterminate single-moment analyses, the framework adapts (e.g., substituting non-moha/wholesome roots or omitting defiled links in lokuttara), demonstrating that the 12-link formula models structural co-dependence, not solely gross greed.',
    argueAndTeachPlaybook:
      'This is one of the strongest primary-source answers to critics who claim Theravāda Abhidhamma abandoned early Buddhist dependent origination.',
    linkedConceptIds: ['vibhanga-18-analyses', 'sahajata-annamanna'],
    linkedSuiteIds: ['buddhavacana-nikayas', 'nagarjuna-madhyamaka'],
    primarySource: 'Vibhaṅga Ch. 6 (Paṭiccasamuppādavibhaṅga); Sammohavinodanī 130–215',
    recallAnchor: 'All 12 nidānas co-arise in ONE cittakkhaṇa: uppāda = jāti, ṭhiti-bhaṅga = jarāmaraṇa.',
  },

  // Subfield 6: kathavatthu-logic (5 added)
  {
    id: 'kathavatthu-atthamukha',
    name: 'Kathāvatthu Aṭṭhamukha (Eightfold Logical Refutation)',
    tier: 'Advanced',
    subfield: 'kathavatthu-logic',
    definition:
      'The rigorous five-stage / eight-opening dialectical engine used in Kathāvatthu I.1 to expose self-contradiction in rival Buddhist sects through symmetrical conditional implication and contraposition.',
    intuitiveAnalogy:
      'A cross-examination transcript where the prosecutor proves "If P then Q; you deny Q, so ¬P," and then hands the exact test to the defense ("Try reversing ¬P onto me") to prove only one side stays logically coherent.',
    mechanism:
      'Each debate cycles through Anuloma (Sakavādin draws out an embarrassing consequence Q from opponent’s thesis P), Paṭikamma (Paravādin tests whether the inverse traps the Sakavādin), Niggaha (Defeat—proving opponent contradicted their own concession), Upanayana (Application), and Niggamana (Conclusion). Combined across affirmative, negative, and comparative permutations in Kv I.1, this yields the famous eight openings (aṭṭhamukha).',
    nuanceAndEdgeCases:
      'Modern logicians (e.g., K.N. Jayatilleke, Jonardon Ganeri) note that Kathāvatthu employs valid classical propositional inference rules (Modus Ponens, Modus Tollens, Contraposition) centuries before Dignāga’s hetucakra—and strictly avoids relying on unshared sectarian scriptures until logical inconsistency is shown.',
    argueAndTeachPlaybook:
      'Translate a short 5-line exchange from Kathāvatthu I.1 into symbolic implication (P → Q; ¬Q ⊢ ¬P) so students immediately recognize its formal brilliance.',
    linkedConceptIds: ['sattappakarana-overview', 'kv-puggalakatha-critique'],
    linkedSuiteIds: ['pramana-epistemology', 'analytic-buddhist-philosophy'],
    primarySource: 'Kathāvatthu I.1; Kathāvatthu-aṭṭhakathā 8–22',
    recallAnchor: '5 steps: Anuloma, Paṭikamma, Niggaha, Upanayana, Niggamana; pure contraposition without Dharmakīrtian trairūpya.',
  },
  {
    id: 'kv-puggalakatha-critique',
    name: 'Puggalakathā (Kathāvatthu I.1 Refutation of Pudgalavāda)',
    tier: 'Intermediate',
    subfield: 'kathavatthu-logic',
    definition:
      'The longest and premier controversy of the Kathāvatthu, refuting the Vātsīputrīya–Sammatīya thesis that the "person" (puggala) is apprehended in the ultimate, real sense (saccikaṭṭha-paramattha).',
    intuitiveAnalogy:
      'Demanding whether "team spirit" is a 12th player sitting on the bench: if you admit it isn’t one of the players nor outside them, it is a relational description (paññatti), not another ultimate entity.',
    mechanism:
      'The Sakavādin forces the Puggalavādin to test the puggala against the 57 known ultimate items (rūpa, vedanā, ..., nibbāna), asking whether the puggala is identical to or different from them, conditioned or unconditioned, eternal or impermanent. Because the Puggalavādin insists puggala is "ineffable" (neither same nor different, neither conditioned nor unconditioned), they violate the exhaustive bivalence of saccikaṭṭha-paramattha.',
    nuanceAndEdgeCases:
      'Notice the philosophical subtlety: the Puggalavādin does NOT claim the puggala is an eternal Vedic Ātman! They claim it is a real, non-reducible moral subject neither identical nor separate from aggregates (like fire and fuel). Theravāda rejects even this middle-way "ineffable" entity, insisting on strict reduction of persons to aggregates + conventional paññatti.',
    argueAndTeachPlaybook:
      'Steelman the Puggalavādin first (moral agency and memory without eternalism) before showing why Theravāda thinks paṭisandhi + paccaya-santati already solves it without an extra ineffable entity.',
    linkedConceptIds: ['pannatti-twofold', 'kathavatthu-atthamukha'],
    linkedSuiteIds: ['early-sectarianism', 'analytic-buddhist-philosophy'],
    primarySource: 'Kathāvatthu I.1 (Puggalakathā)',
    recallAnchor: 'Puggala fails identity/difference and conditioned/unconditioned tests → demoted to paññatti.',
  },
  {
    id: 'kv-sarvam-asti-critique',
    name: 'Sabbam Atthī ti Kathā (Refutation of Sarvāstivāda Trikāla)',
    tier: 'Advanced',
    subfield: 'kathavatthu-logic',
    definition:
      'Kathāvatthu I.6’s systematic dismantling of the Sarvāstivāda thesis that past and future dharmas genuinely exist alongside present dharmas.',
    intuitiveAnalogy:
      'If a former president still "exists in office" right now alongside the current president, "former" loses all coherent meaning.',
    mechanism:
      'The Sakavādin asks whether past/future dhammas exist IN THE SAME WAY present dhammas exist. If yes, then past greed and present non-greed coexist now, or past aggregates are present—contradicting impermanence and the temporal meaning of "ceased" (niruddha). If they exist differently (lacking present activity), then the supposed timeless svabhāva duplicates temporal modes eternally, leading to an infinite regress of temporal qualifiers.',
    nuanceAndEdgeCases:
      'Later Sarvāstivāda (in the Vijñānakāya and Mahāvibhāṣā) responded with Vasumitra’s kāritra (present causal function) theory—exactly the move Theravāda commentators later attacked by showing that kāritra itself cannot change from non-acting to acting without impermanence invading svabhāva.',
    argueAndTeachPlaybook:
      'Contrast Kathāvatthu I.6 directly with Devaśarman’s Vijñānakāya—the two treatises mirror each other from opposite sides of the Indus.',
    linkedConceptIds: ['sabhava-vs-svabhava-contrast', 'kathavatthu-atthamukha'],
    linkedSuiteIds: ['sarvastivada-vaibhasika', 'sautrantika-critique'],
    primarySource: 'Kathāvatthu I.6; Vijñānakāya Ch. 1–2',
    recallAnchor: 'Kv I.6 attacks sarvam asti: ceased dhammas cannot exist now without collapsing past/present.',
  },
  {
    id: 'kv-parihani-arahant',
    name: 'Parihānikathā (Irreversibility of the Arahant & Critique of Mahādeva)',
    tier: 'Intermediate',
    subfield: 'kathavatthu-logic',
    definition:
      'Kathāvatthu I.2 and II.1–5 refuting rival sectarian claims (associated with Sammatīyas, Sarvāstivādins, and Mahāsāṃghika traditions around Mahādeva’s Five Points) that an Arahant can regress from liberation or suffer nocturnal impurity/ignorance.',
    intuitiveAnalogy:
      'Once a tree’s roots are burned to ash by fire (Arahatta-magga), winter weather cannot make it sprout leaves again.',
    mechanism:
      'In Kv I.2, the Sakavādin argues that if an Arahant could fall back to stream-entry or worldling status, the Noble Path’s eradication of defilements (samuccheda-pahāna) would collapse into temporary suppression (vikkhambhana-pahāna like mundane jhāna). In Kv II.1–4, Theravāda likewise rejects that an Arahant can be misled by Māra into emission (due to extinguished kāmarāga) or remain ignorant of Dhamma truths pertaining to liberation.',
    nuanceAndEdgeCases:
      'Theravāda makes one crucial concession in the commentaries: an Arahant CAN lose mastery of mundane jhāna pleasure (samāpatti-parihāni, like Elder Godhika in SN 4.23—who actually attained Arahantship only at death, or mundane-jhāna adept regression) due to illness, and an Arahant is NOT omniscient about trivial worldly geography/names (Kv II.2 distinguishes liberating wisdom from encyclopedic trivia).',
    argueAndTeachPlaybook:
      'Teach the distinction between losing mundane jhāna skill (possible if unwell) vs. losing supramundane fetter-eradication (impossible), and liberating omniscience vs. worldly trivia.',
    linkedConceptIds: ['kathavatthu-atthamukha', 'lokuttara-magga-phala'],
    linkedSuiteIds: ['early-sectarianism', 'councils-and-canonization'],
    primarySource: 'Kathāvatthu I.2, II.1–5',
    recallAnchor: 'Arahant cannot fall from path-eradication (samuccheda); worldly trivia ≠ spiritual ignorance.',
  },
  {
    id: 'no-antarabhava-argument',
    name: 'Antarābhavakathā (Rejection of Intermediate Existence)',
    tier: 'Intermediate',
    subfield: 'kathavatthu-logic',
    definition:
      'Kathāvatthu VIII.2’s refutation of an intermediate limbo-state (antarābhava) between death and rebirth, grounded in immediate conditional contiguity (anantara-paccaya).',
    intuitiveAnalogy:
      'A stamp pressing into soft wax or an echo rebounding across a canyon: the pattern transfers instantaneously at the moment of contact without a little invisible messenger walking across the gap.',
    mechanism:
      'Against Pubbaseliyas and Sammatīyas (and later Sarvāstivāda/Vasubandhu), the Sakavādin argues that the canon recognizes only three realms of becoming (kāma-, rūpa-, arūpa-bhava) and five destinies—never a fourth or sixth intermediate realm—and that ānantarika karmas (e.g., matricide) take effect immediately upon death ("anantarā nirayaṃ upapajjati"). Mentally, cuti-citta conditions paṭisandhi-citta in the immediately adjacent mind-moment with zero gap.',
    nuanceAndEdgeCases:
      'How does Theravāda explain the Kutūhalasālā Sutta (SN 44.9) and the "antarāparinibbāyin" non-returner? Commentaries interpret "antarā" in antarāparinibbāyin temporally as "attaining Nibbāna before the midpoint of a Pure Abode lifespan," and SN 44.9’s "craving as fuel" as describing the dying moment’s causal launch—not a multi-week ethereal bardo.',
    argueAndTeachPlaybook:
      'Compare this directly with Vasubandhu’s pro-antarābhava arguments in Abhidharmakośabhāṣya III (and later Tibetan Bardo) to sharpen cross-tradition precision.',
    linkedConceptIds: ['patisandhi-bhavanga-cuti', 'anantara-natthi-vigata'],
    linkedSuiteIds: ['early-sectarianism', 'vajrayana-tantra'],
    primarySource: 'Kathāvatthu VIII.2; Visuddhimagga XVII.163; SN 44.9',
    recallAnchor: 'Zero temporal gap: Cuti → Paṭisandhi in the next cittakkhaṇa via anantara-paccaya.',
  },

  // Subfield 7: commentarial-visuddhimagga (8 added -> total 36!)
  {
    id: 'visuddhimagga-structure',
    name: 'Visuddhimagga Architecture (Sīla–Samādhi–Paññā)',
    tier: 'Basic',
    subfield: 'commentarial-visuddhimagga',
    definition:
      'Buddhaghosa’s 5th-century magnum opus ("Path of Purification"), written at the Mahāvihāra in Anurādhapura as a comprehensive doctrinal and meditative encyclopedia organized across Morality (Ch. I–II), Concentration (Ch. III–XIII), and Wisdom (Ch. XIV–XXIII).',
    intuitiveAnalogy:
      'The complete architectural blueprint of Theravāda Buddhism: foundation piers (Sīla), stabilized scaffolding (Samādhi, 40 meditation subjects), and precision analytical construction/deconstruction (Paññā, Abhidhamma soil + Seven Purifications).',
    mechanism:
      'Chapters I–II treat Sīla-visuddhi; Chapters III–XI detail Citta-visuddhi across the 40 kammaṭṭhāna meditation objects (10 kasiṇas, 10 foulness, 10 recollections, 4 brahmavihāras, 4 formless states, perception of food-loathsomeness, 4-element definition); Chapters XII–XIII treat psychic powers; Chapters XIV–XVII construct the theoretical "soil of wisdom" (khandha, āyatana, dhātu, indriya, sacca, paṭiccasamuppāda); and Chapters XVIII–XXIII walk through Purifications 3–7.',
    nuanceAndEdgeCases:
      'Notice the structural marvel: Buddhaghosa embeds an entire Abhidhamma textbook (Ch. XIV–XVII) RIGHT BEFORE insight meditation (Ch. XVIII–XXIII), insisting that conceptual clarity on paramatthas ("soil of paññā") prevents meditative confusion.',
    argueAndTeachPlaybook:
      'Map the 23 chapters onto the 3 trainings and 7 purifications on one slide—students instantly grasp how every Pāli practice fits together.',
    linkedConceptIds: ['satta-visuddhi-map', 'vipassana-nana-16'],
    linkedSuiteIds: ['early-buddhist-praxis'],
    primarySource: 'Visuddhimagga Ch. I–XXIII (Buddhaghosa, 5th c. CE)',
    recallAnchor: '23 chapters: Ch. 1–2 Sīla, Ch. 3–13 Samādhi (40 subjects), Ch. 14–17 Paññā-soil, Ch. 18–23 Visuddhis 3–7.',
  },
  {
    id: 'vipassana-nana-16',
    name: 'The Sixteen Insight Knowledges (Solasa Vipassanā-ñāṇa)',
    tier: 'Intermediate',
    subfield: 'commentarial-visuddhimagga',
    definition:
      'The sequential phenomenological trajectory of insight meditation mapped in Visuddhimagga XVIII–XXIII (and Patisambhidāmagga): from discerning mind and matter through rise-and-fall, dissolution, existential terror, and equanimity to supramundane path, fruition, and reviewing.',
    intuitiveAnalogy:
      'A clinical staging chart of cognitive transformation—like observing a fever break through predictable crisis phases until lasting immunity is established.',
    mechanism:
      '1. Nāmarūpa-pariccheda (mind-matter discernment = Visuddhi 3); 2. Paccaya-pariggaha (discerning conditions = Visuddhi 4); 3. Sammasana (comprehension of the Three Marks); 4. Udayabbaya (rise and fall—where the 10 vipassanūpakkilesas occur = Visuddhi 5); 5–13. Bhaṅga, Bhaya, Ādīnava, Nibbidā, Muñcitukamyatā, Paṭisaṅkhā, Saṅkhārupekkhā, Anuloma (= Visuddhi 6); 14. Gotrabhū; 15. Magga (= Visuddhi 7); 16. Phala & Paccavekkhaṇa (frequently counted as 16 by keeping Gotrabhū/Magga/Phala/Paccavekkhaṇa distinct or grouping 9 main vipassanā-ñāṇas in Visuddhi 6).',
    nuanceAndEdgeCases:
      'Crucially, Visuddhimagga itself names "nine knowledges" under Paṭipadā-ñāṇadassana-visuddhi (from Udayabbaya through Anuloma), while later Burmese manuals (like Mahasi Sayadaw’s Visuddhi-ñāṇa-kathā) popularized the full 16-ñāṇa numbering starting from Nāmarūpa-pariccheda through Paccavekkhaṇa.',
    argueAndTeachPlaybook:
      'Remind students not to confuse the canonical 9 Paṭipadā-ñāṇas in Visuddhimagga XXI with the pedagogical 16-ñāṇa numbering of later Burmese manuals.',
    linkedConceptIds: ['satta-visuddhi-map', 'vipassanupakkilesa-10'],
    linkedSuiteIds: ['buddhist-modernism-reform'],
    primarySource: 'Visuddhimagga XVIII–XXIII; Paṭisambhidāmagga; Mahasi Sayadaw',
    recallAnchor: 'Nāmarūpa → Paccaya → Sammasana → Udayabbaya → Bhaṅga–Saṅkhārupekkhā → Anuloma → Gotrabhū → Magga → Phala → Paccavekkhaṇa.',
  },
  {
    id: 'vipassanupakkilesa-10',
    name: 'Maggāmagga-ñāṇadassana & the Ten Corruptions of Insight',
    tier: 'Intermediate',
    subfield: 'commentarial-visuddhimagga',
    definition:
      'The fifth Purification (Knowledge and Vision of What Is Path and Not-Path), specifically devoted to recognizing ten dazzling contemplative experiences (vipassanūpakkilesa) during tender Udayabbaya-ñāṇa as impermanent byproducts rather than Awakening.',
    intuitiveAnalogy:
      'Seeing glowing city lights from an overlook midway up a mountain and mistakenly shouting "We’ve reached the summit!"—stopping the climb prematurely.',
    mechanism:
      'When insight first sharpens into rise-and-fall, ten experiences burst forth: luminous aura (obhāsa), razor knowledge (ñāṇa), intense rapture (pīti), deep calm (passaddhi), bliss (sukha), resolute faith (adhimokkha), balanced effort (paggaha), luminous mindfulness (upaṭṭhāna), equanimity (upekkhā), and subtle attachment/relishing (nikanti). If craving/conceit/wrong-view latches onto them, insight stalls until the meditator applies the Three Marks to the light and bliss themselves.',
    nuanceAndEdgeCases:
      'Notice the paradox: the tenth item, nikanti (subtle relishing), is ALWAYS unwholesome attachment, whereas the first nine are genuine wholesome qualities that merely become *occasions* for corruption (upakkilesa-vatthu) when misidentified as the Noble Path!',
    argueAndTeachPlaybook:
      'Contrast the first 9 (wholesome meditative fruits misread by ego) with #10 nikanti (the actual subtle clinging that traps them).',
    linkedConceptIds: ['vipassana-nana-16', 'satta-visuddhi-map'],
    linkedSuiteIds: ['early-buddhist-praxis'],
    primarySource: 'Visuddhimagga XX.105–130',
    recallAnchor: 'Obhāsa, Ñāṇa, Pīti, Passaddhi, Sukha, Adhimokkha, Paggaha, Upaṭṭhāna, Upekkhā, Nikanti.',
  },
  {
    id: 'lokuttara-magga-phala',
    name: 'Four Supramundane Paths & Fruitions (Lokuttara Magga-Phala)',
    tier: 'Intermediate',
    subfield: 'commentarial-visuddhimagga',
    definition:
      'The eight supramundane classes of consciousness (4 Paths + 4 Fruitions: Sotāpatti, Sakadāgāmi, Anāgāmi, Arahatta), expanded to 40 when multiplied by the 5 jhāna levels, which take Nibbāna as object and progressively sever the ten fetters (saṃyojana).',
    intuitiveAnalogy:
      'Four precision surgical incisions (magga) followed immediately by the peace of healed tissue (phala): each path-moment severs a specific class of fetters forever.',
    mechanism:
      'Sotāpatti-magga severs self-view (sakkāyadiṭṭhi), skeptical doubt (vicikicchā), and clinging to rules/rituals (sīlabbataparāmāsa), limiting rebirth to at most 7 lives. Sakadāgāmi-magga attenuates sensual desire and ill-will. Anāgāmi-magga eradicates sensual desire (kāmarāga) and ill-will (paṭigha) completely, leading to Pure Abode rebirth if not perfected in this life. Arahatta-magga eradicates fine-material craving, immaterial craving, conceit (māna), restlessness (uddhacca), and ignorance (avijjā).',
    nuanceAndEdgeCases:
      'A subtle doctrinal rule: an Ariya can re-enter their achieved FRUITION (phala-samāpatti) repeatedly for hours as an oasis of Nibbānic peace, whereas the PATH moment (magga-citta) occurs literally ONCE per stage and can NEVER be repeated!',
    argueAndTeachPlaybook:
      'Ask: "Why can you enter phala-samāpatti a thousand times, yet never re-enter magga?" Because you cannot amputate the same fetters twice!',
    linkedConceptIds: ['nibbana-asankhata', 'appana-vithi'],
    linkedSuiteIds: ['buddhavacana-nikayas'],
    primarySource: 'Abhidhammatthasaṅgaha I.27–29, IV.23–25; Visuddhimagga XXII–XXIII',
    recallAnchor: '8 (or 40) Lokuttara cittas; Magga = once-only fetter-cutter; Phala = repeatable attainment (phala-samāpatti).',
  },
  {
    id: 'nirodha-samapatti',
    name: 'Nirodha-samāpatti (Attainment of Cessation)',
    tier: 'Expert',
    subfield: 'commentarial-visuddhimagga',
    definition:
      'The temporary complete suspension of all consciousness (citta), mental factors (cetasika), and mind-born materiality (cittaja-rūpa) for up to seven days—accessible exclusively to Non-Returners (Anāgāmins) and Arahants who have mastered all eight mundane meditative absorptions (4 rūpa + 4 arūpa jhānas).',
    intuitiveAnalogy:
      'Putting the entire mental software stream into total power-off hibernation while residual kamma-born body-heat and life-faculty keep the biological hardware minimally intact.',
    mechanism:
      'Entering requires alternating samatha and vipassanā sequentially through every jhāna up to the Sphere of Neither-Perception-Nor-Non-Perception (nevasaññānāsaññāyatana), where two javanas pass and consciousness ceases completely! While in cessation, kammaja-rūpa, utuja-rūpa, and āhāraja-rūpa persist (so the practitioner is alive, unlike a corpse, because āyu-usmā-indriya remain unbroken), while citta and cetasika are literally zero. Emergence triggers a single Anāgāmi- or Arahatta-phala moment taking Nibbāna as object before sinking into bhavaṅga.',
    nuanceAndEdgeCases:
      'Because consciousness is totally absent during Nirodha-samāpatti, it poses a famous edge case for anantara-paccaya: the last nevasaññānāsaññāyatana javana conditions the post-emergence phala-citta across a multi-day gap of zero mind-moments via anantara-paccaya—proving that anantara means "next mental event with no intervening mental event," NOT "zero elapsed clock-time"!',
    argueAndTeachPlaybook:
      'Drop that jaw-dropping Abhidhamma puzzle in seminar: "How can two thoughts separated by 7 days still satisfy anantara-paccaya?" Because no *other citta* intervened between them!',
    linkedConceptIds: ['anantara-natthi-vigata', 'lokuttara-magga-phala'],
    linkedSuiteIds: ['early-buddhist-praxis', 'yogacara-cittamatra'],
    primarySource: 'Visuddhimagga XXIII.16–52; Abhidhammatthasaṅgaha IX.22',
    recallAnchor: 'Requires Anāgāmin/Arahant + all 8 samāpattis; zero citta/cetasika for ≤7 days; emerges via 1 phala-citta.',
  },
  {
    id: 'abhidhammatthasangaha-synthesis',
    name: 'Anuruddha’s Abhidhammatthasaṅgaha & Compendia Tradition',
    tier: 'Basic',
    subfield: 'commentarial-visuddhimagga',
    definition:
      'Composed around the 11th–12th century CE by Ācariya Anuruddha in nine ultra-concise chapters, the Abhidhammatthasaṅgaha ("Compendium of the Things of Abhidhamma") became the universal pedagogical gateway to Theravāda Abhidhamma across Sri Lanka and Southeast Asia.',
    intuitiveAnalogy:
      'If the seven canonical books and Buddhaghosa’s commentaries are a multi-volume medical library, Anuruddha’s manual is the crystal-clear pocket anatomical atlas memorized by every practitioner.',
    mechanism:
      'Its nine chapters systematically cover: (1) Citta, (2) Cetasika, (3) Pakiṇṇaka (miscellaneous groupings: feeling, roots, functions, doors, objects, bases), (4) Vīthi (cognitive process), (5) Vīthimutta (planes, rebirth, kamma, death), (6) Rūpa & Nibbāna, (7) Samuccaya (categories like unwholesome/mixed/enlightenment factors), (8) Paccaya (Paṭṭhāna + Paṭiccasamuppāda + Paññatti), and (9) Kammaṭṭhāna (samatha + vipassanā meditation).',
    nuanceAndEdgeCases:
      'Its extreme brevity spawned an entire ṭīkā (sub-commentarial) battleground: first Sāriputta’s student Sumaṅgala wrote the canonical-like Abhidhammatthavibhāvinī-ṭīkā (12th c.), which later faced rigorous line-by-line correction by Ledi Sayadaw in 1897.',
    argueAndTeachPlaybook:
      'Always distinguish what belongs to the 7 canonical books vs. Buddhaghosa’s 5th-c. commentaries vs. Anuruddha’s 12th-c. compendium so students never commit chronological flattening.',
    linkedConceptIds: ['visuddhimagga-structure', 'ledi-paramatthadipani'],
    linkedSuiteIds: ['buddhist-modernism-reform'],
    primarySource: 'Abhidhammatthasaṅgaha Ch. I–IX (Ācariya Anuruddha)',
    recallAnchor: '9 chapters: Citta, Cetasika, Pakiṇṇaka, Vīthi, Vīthimutta, Rūpa/Nibbāna, Samuccaya, Paccaya, Kammaṭṭhāna.',
  },
  {
    id: 'ledi-paramatthadipani',
    name: 'Ledi Sayadaw’s Paramatthadīpanī & Burmese Abhidhamma Revival',
    tier: 'Expert',
    subfield: 'commentarial-visuddhimagga',
    definition:
      'Authored in 1897 by Burmese scholar-meditator Ledi Sayadaw, the Paramatthadīpanī ("Exposition of Ultimate Realities") audited and corrected hundreds of scholastic points in Sumaṅgala’s medieval Vibhāvinī-ṭīkā while democratizing Abhidhamma and vipassanā for laypeople.',
    intuitiveAnalogy:
      'Like a master watchmaker stripping away centuries of stiff grease from a medieval treatise so the living gears of canonical Paṭṭhāna spin smoothly again.',
    mechanism:
      'Ledi Sayadaw demonstrated that several medieval ṭīkā formulas—such as treating sabhāva as a quasi-property possessed by a dhamma, reifying the ṭhiti sub-moment of citta into frozen stasis, or confusing paññatti abstractions with real entities—betrayed canonical Abhidhamma. Alongside Paramatthadīpanī, his Niyama-dīpanī mapped five cosmic laws (utu, bīja, kamma, dhamma, citta) and his Paṭṭhānuddesa-dīpanī made the 24 conditions accessible to lay insight meditators.',
    nuanceAndEdgeCases:
      'Crucially, Ledi Sayadaw’s critique was NOT secular modernism dismissing Abhidhamma—he attacked *late medieval scholastic reifications* strictly in the name of *deeper fidelity* to the canonical Yamaka, Paṭṭhāna, and Buddhaghosa’s commentaries, sparking intense monastic debates across Myanmar and Sri Lanka.',
    argueAndTeachPlaybook:
      'Show how Ledi Sayadaw bridges Suite 06 (classical Theravāda Abhidhamma) and Suite 19 (modern lay vipassanā revival): his dry-insight pedagogy rests directly on his Abhidhamma rigor.',
    linkedConceptIds: ['sabhava-analytic', 'abhidhammatthasangaha-synthesis'],
    linkedSuiteIds: ['buddhist-modernism-reform'],
    primarySource: 'Paramatthadīpanī; Niyama-dīpanī; Paṭṭhānuddesa-dīpanī (Ledi Sayadaw)',
    recallAnchor: '1897 critique of Vibhāvinī-ṭīkā; de-reifies sabhāva and ṭhiti; pioneers lay Abhidhamma + vipassanā.',
  },
  {
    id: 'dry-insight-sukkhavipassaka',
    name: 'Sukkhavipassaka ("Dry-Insight") vs. Samathayānika Paths',
    tier: 'Advanced',
    subfield: 'commentarial-visuddhimagga',
    definition:
      'Theravāda commentarial soteriology’s crucial distinction between the Tranquility-Vehicle meditator (samathayānika), who attains mundane rūpa/arūpa jhānas before launching vipassanā, and the Bare-Insight meditator (sukkhavipassaka), who proceeds directly to insight using momentary concentration (khaṇika-samādhi) or access concentration.',
    intuitiveAnalogy:
      'Two travelers reaching the same summit: one first flies up by helicopter to an observation plateau (jhāna) and climbs the final ridge; the other hikes straight up the steep trail without stopping at the plateau (sukkhavipassaka).',
    mechanism:
      'In Buddhaghosa’s commentaries and Visuddhimagga (XVIII / XXI), while samathayānika attains absorption jhāna first and then investigates jhāna factors as impermanent, the sukkhavipassaka develops sufficient momentary/access stillness directly upon nāma-rūpa phenomena until reaching Anuloma and Gotrabhū—at the moment of Magga-citta itself, supramundane first-jhāna factors (vitakka, vicāra, pīti, sukha, ekaggatā) automatically arise!',
    nuanceAndEdgeCases:
      'This technical Abhidhamma point resolves a huge modern controversy: when a "dry-insight" Arahant attains Magga, their lokuttara consciousness STILL possesses first-jhāna concentration factors (paṭhamajjhāna-magga), even though they never cultivated mundane jhāna beforehand—explaining why canonical suttas require right concentration (sammā-samādhi) for awakening without blocking non-jhāna vipassanā lineages!',
    argueAndTeachPlaybook:
      'Use this distinction to referee modern Theravāda debates between jhāna-first teachers (e.g., Pa-Auk / Brahm) and dry-insight vipassanā teachers (e.g., Mahasi / Goenka).',
    linkedConceptIds: ['visuddhimagga-structure', 'lokuttara-magga-phala'],
    linkedSuiteIds: ['early-buddhist-praxis', 'buddhist-modernism-reform'],
    primarySource: 'Visuddhimagga XVIII.1–5, XXI.111; Paramatthamañjūsā; Abhidhammatthasaṅgaha IX',
    recallAnchor: 'Samathayānika (mundane jhāna → vipassanā) vs. Sukkhavipassaka (khaṇika/upacāra → lokuttara 1st-jhāna magga).',
  },
];
