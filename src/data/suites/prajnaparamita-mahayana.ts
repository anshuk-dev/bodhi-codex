import type { PhilosophySuite } from '../../types/philosophy.ts';

const prajnaparamitaMahayanaSuite: PhilosophySuite = {
  id: 'prajnaparamita-mahayana',
  code: '09',
  title: 'Prajñāpāramitā & Early Mahāyāna Sūtras',
  subtitle: 'Bodhisattva Vow, Ekayāna Upāya, Vimalakīrti, Avataṃsaka & Trikāya Doctrine',
  group: 'Mahāyāna Turn & Pramāṇa',
  guideWords: 'BODHICITTA — UPĀYA',
  summary:
    'Spanning roughly the first century BCE through the fourth century CE, the early Mahāyāna sūtra movement emerged not as an institutional schism or a lay rebellion against monasticism, but as an ascetic, text-centered, and devotional reformulation of the Bodhisattva vocation embedded within existing Nikāya-ordained monasteries and forest hermitages. Grounded in the Prajñāpāramitā ("Perfection of Wisdom") corpus—from the Aṣṭasāhasrikā and Ratnaguṇasaṃcayagāthā through the Vajracchedikā and Hṛdaya—early Mahāyāna extended emptiness (śūnyatā) from the composite person (pudgala-nairātmya) to all constituent dharmas (dharma-nairātmya), exposing the Vaibhāṣika and Abhidharma pursuit of self-existent essences (svabhāva) as subtle conceptual clinging. Upon that apophatic ground arose the Bodhisattva ideal: generating awakening-mind (bodhicitta), cultivating the six or ten pāramitās across ten bhūmis without reifying agent, recipient, or gift, and realizing non-abiding nirvāṇa (apratiṣṭhita-nirvāṇa) out of great compassion (mahākaruṇā). This soteriological paradigm expanded across major scriptural architectures: the Saddharmapuṇḍarīka (Lotus Sūtra) reframed the three vehicles as skillful means (upāya-kauśalya) within the One Vehicle (Ekayāna) and unveiled the immeasurable lifespan of the Tathāgata; the Vimalakīrtinirdeśa collapsed dualities between saṃsāra and nirvāṇa, householder and renunciant, culminating in thunderous silence; the Avataṃsaka and Gaṇḍavyūha envisioned the cosmos as a holographic Dharmadhātu of mutual interpenetration symbolized by Indra’s Net; and early Sukhāvatī and Pratyutpanna texts alongside buddhological reflections forged the Three Bodies (Trikāya) doctrine uniting ultimate reality (Dharmakāya), visionary bliss (Saṃbhogakāya), and pedagogical manifestation (Nirmāṇakāya).',
  primarySources: [
    'Aṣṭasāhasrikā Prajñāpāramitā Sūtra (Perfection of Wisdom in 8,000 Lines; Lokakṣema T224 & Sanskrit)',
    'Ratnaguṇasaṃcayagāthā (Verses on the Accumulation of Precious Qualities)',
    'Vajracchedikā Prajñāpāramitā Sūtra (Diamond Sūtra; Kumārajīva T235 & Sanskrit)',
    'Prajñāpāramitāhṛdaya Sūtra (Heart Sūtra; shorter & longer recensions)',
    'Pañcaviṃśatisāhasrikā Prajñāpāramitā Sūtra (Perfection of Wisdom in 25,000 Lines)',
    'Saddharmapuṇḍarīka Sūtra (Lotus Sūtra; Kumārajīva T262 & Sanskrit)',
    'Vimalakīrtinirdeśa Sūtra (Teaching of Vimalakīrti; Kumārajīva T475, Xuanzang T476 & Sanskrit)',
    'Buddhāvataṃsaka Sūtra (Flower Ornament Scripture, esp. Daśabhūmika & Gaṇḍavyūha Sūtras)',
    'Sukhāvatīvyūha Sūtras (Larger & Smaller Land of Bliss Scriptures; Sanghavarman T360)',
    'Pratyutpannabuddhasaṃmukhāvasthitasamādhi Sūtra (Lokakṣema T418)',
    'Ugraparipṛcchā Sūtra (Inquiry of Ugra; Ratnakūṭa collection)',
    'Suvarṇaprabhāsottama Sūtra (Golden Light Sūtra; early Trikāya exposition)',
  ],
  etymologyLexicon: [
    {
      term: 'Prajñāpāramitā',
      transliteration: 'प्रज्ञापारमिता (Skt.) / 般若波羅蜜多 (Chin.)',
      tradition: 'Prajñāpāramitā Sūtras',
      meaning:
        'Perfection of wisdom; non-conceptual, non-abiding insight into the emptiness of own-being (svabhāva-śūnyatā) across all conditioned and unconditioned dharmas.',
      source: 'Aṣṭasāhasrikā Prajñāpāramitā, Ch. 1; Vajracchedikā §§10, 14',
      contrastTerm: 'Abhidharmic prajñā (analytic discrimination of svabhāva-dharmas)',
      teachingCue:
        'Literally "wisdom gone beyond" (pāram-itā) or "highest perfection" (parama-itā)—not a super-concept, but the cessation of all conceptual grasping.',
    },
    {
      term: 'Bodhicitta',
      transliteration: 'बोधिचित्त (Skt.) / 菩提心 (Chin.) / byang chub sems (Tib.)',
      tradition: 'Early Mahāyāna Bodhisattvayāna',
      meaning:
        'The mind/resolve directed toward supreme, complete awakening (anuttarā samyaksaṃbodhi) for the liberation of all sentient beings, integrating compassion and wisdom.',
      source: 'Aṣṭasāhasrikā Ch. 1; Gaṇḍavyūha Sūtra',
      contrastTerm: 'Śrāvakabodhi-citta (resolve for personal liberation from saṃsāra)',
      teachingCue:
        'Never just a pious wish: it comprises aspirational resolve (praṇidhāna-bodhicitta) and engaged practice (prasthāna-bodhicitta) anchored in emptiness.',
    },
    {
      term: 'Upāya-kauśalya',
      transliteration: 'उपायकौशल्य (Skt.) / 方便善巧 (Chin.) / thabs mkhas (Tib.)',
      tradition: 'Saddharmapuṇḍarīka & Vimalakīrti',
      meaning:
        'Skill-in-means; pedagogical and salvific adaptability whereby a Buddha or advanced Bodhisattva deploys provisional teachings or actions suited to listeners’ capacities.',
      source: 'Saddharmapuṇḍarīka Ch. 2–3; Vimalakīrtinirdeśa Ch. 2',
      contrastTerm: 'Nītārtha (definitive teaching) vs. neyārtha (interpretable/provisional teaching)',
      teachingCue:
        'In the Lotus Sūtra, upāya is not pious deception—it is compassionate calibration that leads beings out of danger toward truth they could not initially bear.',
    },
    {
      term: 'Ekayāna',
      transliteration: 'एकयान (Skt.) / 一乘 (Chin.)',
      tradition: 'Saddharmapuṇḍarīka Sūtra',
      meaning:
        'The One Vehicle; the doctrine that the three vehicles (Śrāvakayāna, Pratyekabuddhayāna, Bodhisattvayāna) are provisional pedagogical devices converging on single Buddhahood.',
      source: 'Saddharmapuṇḍarīka Ch. 2–3 (Parable of the Burning House)',
      contrastTerm: 'Triyāna (three separate vehicles with distinct final attainments)',
      teachingCue:
        'Crucial nuance: the Lotus does not say three separate paths exist permanently; the three carts outside turn out to be replaced by one great bullock-cart.',
    },
    {
      term: 'Advaya',
      transliteration: 'अद्वय (Skt.) / 不二 (Chin.)',
      tradition: 'Vimalakīrtinirdeśa & Prajñāpāramitā',
      meaning:
        'Non-duality; the collapse of binary conceptual polarities (saṃsāra/nirvāṇa, pure/impure, lay/monastic) because both poles lack intrinsic nature.',
      source: 'Vimalakīrtinirdeśa Ch. 8/9 (Gate of Non-Duality)',
      contrastTerm: 'Advaita (Vedāntic monism of a single substantial Brahman)',
      teachingCue:
        'Advaya ("not-two") is not "one" (eka)! Reducing two opposites to a single cosmic substance violates emptiness; Vimalakīrti’s silence transcends even verbal non-duality.',
    },
    {
      term: 'Dharmadhātu',
      transliteration: 'धर्मधातु (Skt.) / 法界 (Chin.) / chos dbyings (Tib.)',
      tradition: 'Avataṃsaka & Gaṇḍavyūha',
      meaning:
        'The "realm of phenomena/truth"; in Avataṃsaka thought, the luminous, unconditioned totality in which every particular phenomenon interpenetrates every other without obstruction.',
      source: 'Avataṃsaka Sūtra; Gaṇḍavyūha (Vairocana Tower)',
      contrastTerm: 'Dharmadhātu in Nikāya/Abhidharma (strictly the 18th dhātu: mental objects)',
      teachingCue:
        'Track the semantic shift: from the Abhidharma inventory item ("mental-object element") to the holographic cosmic matrix of unobstructed interdependence.',
    },
    {
      term: 'Apratiṣṭhita-nirvāṇa',
      transliteration: 'अप्रतिष्ठितनिर्वाण (Skt.) / 無住處涅槃 (Chin.)',
      tradition: 'Prajñāpāramitā & Bodhisattvayāna',
      meaning:
        'Non-abiding nirvāṇa; liberation that neither remains trapped in defiled saṃsāra (via wisdom) nor withdraws into quiescent personal extinction (via compassion).',
      source: 'Aṣṭasāhasrikā; Vajracchedikā §10; later Yogācāra-Madhyamaka synthesis',
      contrastTerm: 'Sopadhiśeṣa / Nirupadhiśeṣa-nirvāṇa (Śrāvaka nirvāṇa with or without remainder)',
      teachingCue:
        'Non-abiding is not hovering awkwardly between two places; seeing saṃsāra and nirvāṇa as equally empty removes any impulse to flee the world.',
    },
    {
      term: 'Trikāya',
      transliteration: 'त्रिकाय (Skt.) / 三身 (Chin.) / sku gsum (Tib.)',
      tradition: 'Buddhological synthesis across Mahāyāna Sūtras',
      meaning:
        'The Three Bodies of the Buddha: Dharmakāya (reality/truth body), Saṃbhogakāya (enjoyment/beatific body teaching advanced Bodhisattvas), and Nirmāṇakāya (emanation body in history).',
      source: 'Suvarṇaprabhāsottama Ch. 3; Lotus Ch. 16; Aṣṭasāhasrikā (rūpakāya vs. dharmakāya)',
      contrastTerm: 'Two-body (rūpakāya / dharmakāya) schema of early Nikāyas and Sarvāstivāda',
      teachingCue:
        'Early Mahāyāna began with a two-body contrast (dharmakāya vs. rūpakāya) before differentiating the transcendent cosmic preacher (Saṃbhogakāya) from Śākyamuni’s historical manifestation.',
    },
  ],
  progressionLadder: [
    {
      tier: 'Basic',
      focus: 'Core Vocabulary, Textual Landmarks & Historical Framing',
      competency:
        'Distinguish Mahāyāna as an inclusive Bodhisattva vocation within existing monastic orders from the false "schismatic split" myth; summarize the basic aims of Prajñāpāramitā, Lotus, Vimalakīrti, Avataṃsaka, and Sukhāvatī sūtras.',
      diagnosticCheck:
        'Can you explain why early Mahāyānists observed the same Prātimokṣa Vinaya as Nikāya monks and name the six pāramitās?',
    },
    {
      tier: 'Intermediate',
      focus: 'Doctrinal Mechanics & Inter-Sūtra Contrasts',
      competency:
        'Explain dharma-nairātmya vs. pudgala-nairātmya, the Diamond Sūtra’s "A is not A, therefore it is called A" logic, Ekayāna vs. Triyāna in the Lotus parables, and Vimalakīrti’s non-duality.',
      diagnosticCheck:
        'Can you demonstrate why "form is emptiness" in the Heart Sūtra does not mean form vanishes into nothingness?',
    },
    {
      tier: 'Advanced',
      focus: 'Institutional Historiography, Soteriological Paradoxes & Textual Evolution',
      competency:
        'Evaluate Schopen’s cult-of-the-book vs. Hirakawa’s stūpa thesis and Harrison’s forest hypothesis; analyze apratiṣṭhita-nirvāṇa, Dharmadhātu interpenetration, and the shift from two-body to three-body buddhology.',
      diagnosticCheck:
        'Can you diagnose why Gregory Schopen found no Mahāyāna donative inscriptions in India prior to the 4th–5th century CE despite Chinese translations by Lokakṣema in 179 CE?',
    },
    {
      tier: 'Expert',
      focus: 'Primary-Source Exegesis, Polemical Defense & Philosophical Synthesis',
      competency:
        'Reconstruct hermeneutical tensions between Lotus provisionalism and literal Buddhavacana claims, distinguish Buddhist advaya from monistic Advaita, and resolve apparent contradictions between Sukhāvatī realism and Prajñāpāramitā emptiness.',
      diagnosticCheck:
        'Can you defend Vimalakīrti’s silence against the charge of anti-intellectualism while distinguishing it from both skeptical quietism and ineffable absolutism?',
    },
  ],
  coreConcepts: [
    {
      id: 'bodhisattvayana-not-sect',
      name: 'Mahāyāna as Vocation, Not Institutional Sect',
      tier: 'Basic',
      subfield: 'origins-historiography',
      definition:
        'Early Mahāyāna was not a separate monastic denomination (nikāya) with its own ordination lineage (Vinaya), but an optional spiritual path (Bodhisattvayāna) practiced by monks, nuns, and laypeople inside existing Sarvāstivāda, Mahāsāṃghika, Dharmaguptaka, and other Nikāya communities.',
      intuitiveAnalogy:
        'Like an honors-research track inside a university: students share the same campus, dormitories, and disciplinary code, even though a subset takes on an extraordinary multi-decade thesis.',
      mechanism:
        'Monastic ordination in Indian Buddhism was strictly governed by Vinaya lineages (nikāya). Early Mahāyāna texts never prescribe an alternative Prātimokṣa code for monks; instead, Chinese pilgrims (Faxian, Xuanzang, Yijing) explicitly report "Mahāyāna" and "Hīnayāna" monks living together in the same monasteries under a shared Vinaya.',
      nuanceAndEdgeCases:
        'The later "Mahāyāna vs. Theravāda" dichotomy is anachronistic: Theravāda is only one surviving Southern Nikāya school, and early Mahāyānists originally called their ideal Bodhisattvayāna or Mahāyāna in polemical contrast to Śrāvakayāna rather than targeting Sri Lankan Theravāda specifically.',
      argueAndTeachPlaybook:
        'Refute the "Protestant Reformation of Buddhism" cliché immediately: Mahāyāna did not abolish monasticism, reject the Vinaya, or start as a lay uprising; texts like the Ugraparipṛcchā actually praise severe forest asceticism.',
      linkedConceptIds: ['cult-of-the-book', 'forest-hermit-hypothesis', 'vaipulya-buddhavacana'],
      linkedSuiteIds: ['early-sectarianism', 'councils-and-canonization'],
      primarySource: 'Ugraparipṛcchā Sūtra; Yijing, Nanhai jigui neifa zhuan (T2125)',
      recallAnchor: 'Shared Vinaya, distinct vow: Mahāyāna = yāna (vehicle/vocation), not nikāya (ordination sect).',
    },
    {
      id: 'cult-of-the-book',
      name: 'Cult of the Book (Pustaka-pūjā)',
      tier: 'Intermediate',
      subfield: 'origins-historiography',
      definition:
        'Gregory Schopen’s influential thesis (1975) that early Mahāyāna communities organized around the ritual veneration, copying, and preservation of written sūtra manuscripts as sacred loci superseding physical relic stūpas.',
      intuitiveAnalogy:
        'Instead of building pilgrimage shrines around the founder’s bones, the movement turned portable manuscripts into mobile sanctuaries whose very physical presence consecrated the ground where they rested.',
      mechanism:
        'In passages across the Aṣṭasāhasrikā, Saddharmapuṇḍarīka, and Vajracchedikā, the spot of earth where a sūtra roll is recited, copied, or kept becomes worthy of worship as a caitya (shrine), explicitly outranking in merit the construction of countless jewel stūpas over bodily relics.',
      nuanceAndEdgeCases:
        'Critics (e.g., David Drewes, Daniel Boucher) note that "cult of the book" texts still frequently invoke stūpa imagery and oral recitation; writing was not purely anti-oral, nor did book worship automatically define a single unified institutional network across India.',
      argueAndTeachPlaybook:
        'Cite Aṣṭasāhasrikā Ch. 3–4 directly: the Buddha tells Śakra that venerating the Prajñāpāramitā manuscript yields vastly greater merit than filling Jambudvīpa with stūpas of Śarīra relics because relics derive their sanctity from Prajñāpāramitā.',
      linkedConceptIds: ['stupa-versus-pustaka', 'bodhisattvayana-not-sect'],
      linkedSuiteIds: ['councils-and-canonization', 'buddhavacana-nikayas'],
      primarySource: 'Aṣṭasāhasrikā Prajñāpāramitā Ch. 3–5; Vajracchedikā §12, §15',
      recallAnchor: 'Where the sūtra rests, that spot becomes a caitya—book sanctifies space over bones.',
    },
    {
      id: 'prajnaparamita-non-abiding',
      name: 'Non-Abiding Wisdom (Apratiṣṭhita-prajñā)',
      tier: 'Intermediate',
      subfield: 'prajnaparamita-core',
      definition:
        'Wisdom that neither fixes upon conditioned phenomena (saṃsāra) nor grasps at unconditioned cessation (nirvāṇa), thereby liberating cognition from all reifying standpoints (sthāna).',
      intuitiveAnalogy:
        'Like a bird flying through open sky: it does not need to build perches in midair in order to travel, and grabbing onto a perch would end its flight.',
      mechanism:
        'Because all dharmas lack intrinsic essence (svabhāva), any mental act that "stands on" or apprehends (upalambha) a phenomenon—even "emptiness" or "nirvāṇa" itself—reinstates duality between apprehender and apprehended. Non-abiding wisdom operates without objectifying grounds.',
      nuanceAndEdgeCases:
        'In Vajracchedikā §10, Subhūti is instructed to generate a mind that "does not abide anywhere" (apratisṭhitaṃ cittam utpādayitavyam)—the very verse famously said to trigger Huineng’s awakening in Chan Buddhism.',
      argueAndTeachPlaybook:
        'When students ask "If nothing is grasped, how does a Bodhisattva act?", contrast paralytic nihilism with effortless responsiveness: letting go of fixed perches enables frictionless movement across situations.',
      linkedConceptIds: ['vajracchedika-triadic-negation', 'anupalambha-non-apprehension', 'apratisthita-nirvana'],
      linkedSuiteIds: ['nagarjuna-madhyamaka', 'chan-and-zen-philosophy'],
      primarySource: 'Vajracchedikā Prajñāpāramitā §§10, 14; Aṣṭasāhasrikā Ch. 1–2',
      recallAnchor: 'Apratiṣṭhita-citta: generate an unanchored mind that abides nowhere—neither form nor cessation.',
    },
    {
      id: 'form-emptiness-identity',
      name: 'Identity of Form & Emptiness (Rūpa-Śūnyatā)',
      tier: 'Basic',
      subfield: 'prajnaparamita-core',
      definition:
        'The Heart Sūtra’s signature fourfold formula declaring that form (rūpa) is emptiness and emptiness is form—meaning emptiness is not a realm apart from phenomena, nor do phenomena exist independently of emptiness.',
      intuitiveAnalogy:
        'Waves and water—or better, a sculpture and its openness to carving: emptiness is not what remains after you smash the statue; it is the statue’s very condition of possibility as a dependent, non-static configuration.',
      mechanism:
        'Against the two-tier error that treats emptiness as an invisible background ether behind concrete things (or as annihilation of things), Avalokiteśvara asserts bidirectional non-difference: rūpaṃ śūnyatā śūnyataiva rūpam, extending across all five skandhas (feeling, perception, formations, consciousness).',
      nuanceAndEdgeCases:
        'The Heart Sūtra immediately proceeds to negate the Abhidharma categories themselves ("no eye, ear, nose... no ignorance, no attainment")—not to deny empirical experience conventionally, but to strip the path’s diagnostic toolkit of svabhāva-status.',
      argueAndTeachPlaybook:
        'Always pair "form is emptiness" (anti-essentialism: no fixed core) with "emptiness is form" (anti-nihilism: emptiness appears precisely as dependent phenomena). Dropping either half collapses the middle way.',
      linkedConceptIds: ['astasahasrika-dharma-emptiness', 'mayopama-all-dharmas', 'hrdaya-mantra-pedagogy'],
      linkedSuiteIds: ['nagarjuna-madhyamaka', 'sarvastivada-vaibhasika'],
      primarySource: 'Prajñāpāramitāhṛdaya Sūtra (Heart Sūtra); Pañcaviṃśatisāhasrikā',
      recallAnchor: 'Rūpaṃ śūnyatā, śūnyataiva rūpam: emptiness is not behind form or after form—it is form’s own dependent nature.',
    },
    {
      id: 'bodhicitta-dual-structure',
      name: 'Dual Structure of Bodhicitta (Praṇidhāna & Prasthāna)',
      tier: 'Basic',
      subfield: 'bodhicitta-paramitas',
      definition:
        'The awakening-mind articulated as two inseparable dimensions: aspirational bodhicitta (praṇidhāna, vowing to attain Buddhahood for all beings) and engaged bodhicitta (prasthāna/caryā, actively undertaking the six pāramitās).',
      intuitiveAnalogy:
        'The difference between deciding to travel to a distant city (aspirational) and actually walking step by step down the road (engaged)—as Śāntideva later put it.',
      mechanism:
        'Relative bodhicitta pairs boundless compassion toward sentient beings with the resolve for omniscience; ultimate bodhicitta realizes the emptiness of self, beings, and awakening itself. Without ultimate bodhicitta, compassion risks burnout and savior-ego; without relative bodhicitta, emptiness risks sterile quietism.',
      nuanceAndEdgeCases:
        'Aṣṭasāhasrikā Ch. 1 already warns that a Bodhisattva must liberate "countless beings" while knowing "no being whatsoever is led to nirvāṇa"—holding compassionate action and ontological non-reification simultaneously.',
      argueAndTeachPlaybook:
        'Show how early Mahāyāna bridges ethics and metaphysics: universal love is not an emotional add-on to emptiness; seeing no rigid boundary between self and other makes universal compassion rational.',
      linkedConceptIds: ['six-paramitas-architecture', 'tri-mandala-parisuddhi', 'apratisthita-nirvana'],
      linkedSuiteIds: ['early-buddhist-praxis', 'tibetan-scholasticism'],
      primarySource: 'Aṣṭasāhasrikā Ch. 1; Vajracchedikā §3; Gaṇḍavyūha Sūtra',
      recallAnchor: 'Praṇidhāna (wish to go) + Prasthāna (actually walking) = Bodhicitta; empty of ego, full of vow.',
    },
    {
      id: 'apratisthita-nirvana',
      name: 'Non-Abiding Nirvāṇa (Apratiṣṭhita-nirvāṇa)',
      tier: 'Advanced',
      subfield: 'bodhicitta-paramitas',
      definition:
        'The distinctive Mahāyāna mode of Buddhahood in which wisdom prevents relapse into saṃsāric defilement while great compassion prevents withdrawal into quiescent personal extinction.',
      intuitiveAnalogy:
        'A master physician who is completely immune to a plague (wisdom) and therefore remains inside the quarantine ward healing patients rather than retiring to a sterile mountain estate (compassion).',
      mechanism:
        'Earlier Śrāvaka models framed final nirvāṇa without remainder (nirupadhiśeṣa-nirvāṇa) as total cessation of rebirth and world-engagement. Mahāyāna sūtras criticize premature quiescence as a subtle attachment to peace, redefining highest nirvāṇa as freedom from both conditioned bondage and unconditioned withdrawal.',
      nuanceAndEdgeCases:
        'This does not mean the Buddha suffers or retains subtle ignorance to stay in saṃsāra; rather, freed from all clinging to either polarity, compassionate activity unfolds spontaneously without klesic karma.',
      argueAndTeachPlaybook:
        'Resolve the classic paradox: "Doesn’t staying in saṃsāra mean you aren’t free?" Answer: One stays *not* out of craving for existence, nor does one enter *nirvāṇa* as a separate bunker; non-abiding is total freedom in action.',
      linkedConceptIds: ['prajnaparamita-non-abiding', 'bodhicitta-dual-structure', 'sarvajnata-vs-ksayajnana'],
      linkedSuiteIds: ['early-buddhist-praxis', 'theravada-abhidhamma', 'yogacara-cittamatra'],
      primarySource: 'Aṣṭasāhasrikā; Saddharmapuṇḍarīka Ch. 16; Vimalakīrtinirdeśa Ch. 5',
      recallAnchor: 'Wisdom frees from saṃsāra; compassion prevents fleeing into quiet nirvāṇa: non-abiding = freedom without retreat.',
    },
    {
      id: 'ekayana-upaya',
      name: 'Ekayāna & Upāya-kauśalya (One Vehicle & Skillful Means)',
      tier: 'Intermediate',
      subfield: 'lotus-ekayana-upaya',
      definition:
        'The central soteriological hermeneutic of the Lotus Sūtra: the three paths (Śrāvaka, Pratyekabuddha, Bodhisattva) are provisional pedagogies (upāya) devised to rescue beings of varied temperaments, all culminating in the single vehicle (Ekayāna) of Buddhahood.',
      intuitiveAnalogy:
        'A father enticing children out of a burning mansion by promising three kinds of toy carts (goat, deer, ox)—then giving every single child the most magnificent jeweled ox-cart once outside.',
      mechanism:
        'In Chapter 2, Śākyamuni reveals that earlier discourses on personal arhatship as the final goal were compassionate accommodations (neyārtha), because beings terrified of the long Bodhisattva career needed an immediate exit from suffering before hearing the ultimate destination.',
      nuanceAndEdgeCases:
        'Does Ekayāna mean the father lied? Chapter 3 explicitly defends him against falsehood: since the supreme ox-cart exceeds every earlier promise, there is no deception—only pedagogical grading toward universal Buddhahood (buddhayāna).',
      argueAndTeachPlaybook:
        'Use the Lotus Sūtra to explain how Mahāyāna manages canon-pluralism without throwing away the Āgamas/Nikāyas: earlier scriptures aren’t rejected as false; they are recontextualized as valid first-stage rescues.',
      linkedConceptIds: ['parable-of-burning-house', 'triyana-provisionality', 'universal-vyakarana-prophecy'],
      linkedSuiteIds: ['buddhavacana-nikayas', 'chinese-buddhist-schools'],
      primarySource: 'Saddharmapuṇḍarīka Sūtra Ch. 2 (Upāyakauśalya) & Ch. 3 (Aupamya)',
      recallAnchor: 'Three carts lure you out of the fire; one Great Bullock Cart awaits every survivor = Ekayāna.',
    },
    {
      id: 'vimalakirti-thunderous-silence',
      name: 'Vimalakīrti’s Thunderous Silence',
      tier: 'Advanced',
      subfield: 'vimalakirti-advaya',
      definition:
        'The climax of the Vimalakīrtinirdeśa’s "Gate of Non-Duality," where thirty-one Bodhisattvas articulate verbal formulas of non-duality, Mañjuśrī notes that all speech remains dualistic, and Vimalakīrti responds with absolute silence.',
      intuitiveAnalogy:
        'If thirty-one poets eloquently explain why darkness and light aren’t separate, and one philosopher warns that even calling them "non-dual" creates a distinction between speech and reality—only turning off the microphone performs the point.',
      mechanism:
        'Language operates by contrast and exclusion (apoha/differentiation): stating "saṃsāra and nirvāṇa are non-dual" still posits "non-duality" over against "duality" and relies on subject-predicate structure. Vimalakīrti’s silence (tūṣṇīṃbhāva) enacts rather than describes the cessation of conceptual proliferation (prapañca).',
      nuanceAndEdgeCases:
        'Vimalakīrti’s silence is NOT agnosticism, embarrassment (as with the silent defeat of an opponent), or ineffable substance-mysticism; it is pedagogically framed by the preceding 31 dialectical dismantlings and Mañjuśrī’s explicit gloss, "This is truly entering non-duality!"',
      argueAndTeachPlaybook:
        'Contrast Vimalakīrti’s silence with the Buddha’s silence on the avyākata (unanswered) questions: the Nikāya silence refuses ill-formed metaphysical questions; Vimalakīrti’s silence exposes the structural limit of any affirmative proposition about ultimate truth.',
      linkedConceptIds: ['acintya-vimoksa-inconceivable', 'goddess-sariputra-nonduality', 'lay-bodhisattva-critique'],
      linkedSuiteIds: ['chan-and-zen-philosophy', 'nagarjuna-madhyamaka'],
      primarySource: 'Vimalakīrtinirdeśa Sūtra Ch. 8/9 (Advayadharmamukhapraveśa)',
      recallAnchor: '31 dualities dismantled by words → Mañjuśrī exposes words as dual → Vimalakīrti’s silence roars like thunder.',
    },
    {
      id: 'dharmadhatu-interpenetration',
      name: 'Dharmadhātu Interpenetration',
      tier: 'Advanced',
      subfield: 'avatamsaka-interpenetration',
      definition:
        'The Avataṃsaka vision of reality as a boundless, non-obstructed field (dharmadhātu) in which every part contains and reflects the whole, and every phenomenon interpenetrates every other without losing its distinctiveness.',
      intuitiveAnalogy:
        'A hall of perfectly angled mirrors, or a hologram where shattering the plate leaves every tiny shard capable of reproducing the entire three-dimensional image.',
      mechanism:
        'Because no dharma possesses an isolating core (svabhāva), nothing holds borders that lock other phenomena out. Mutual dependence (pratītyasamutpāda) radicalized means that each thing’s identity is constituted by all other things—a single dust mote contains infinite Buddha-lands without expanding.',
      nuanceAndEdgeCases:
        'Interpenetration does not erase empirical distinctions into featureless soup (a common misreading); Huayan later formalized this from the Avataṃsaka as shishi wu’ai (non-obstruction between phenomenon and phenomenon), preserving particularity inside totality.',
      argueAndTeachPlaybook:
        'Trace the philosophical jump from Nagarjuna’s negative emptiness ("X lacks svabhāva") to Avataṃsaka’s positive interpenetration ("because X lacks closed borders, X mirrors and supports the entire cosmos").',
      linkedConceptIds: ['indras-net-infinite-reflection', 'sagara-mudra-samadhi', 'maitreya-vairocana-kuta-tower'],
      linkedSuiteIds: ['chinese-buddhist-schools', 'engaged-buddhism-ecophilosophy'],
      primarySource: 'Buddhāvataṃsaka Sūtra; Gaṇḍavyūha Sūtra (Vairocana Tower)',
      recallAnchor: 'No svabhāva = no walls: one dust mote reflects infinite worlds without collapsing distinctions.',
    },
  ],
  conceptualChains: [
    {
      id: 'chain-emptiness-to-nonabiding',
      title: 'From Pudgala-Nairātmya to Apratiṣṭhita-Nirvāṇa',
      subfield: 'prajnaparamita-core',
      arcSummary:
        'Traces how radicalizing emptiness from persons to dharmas compels the soteriological transition from fleeing saṃsāra to non-abiding Buddhahood.',
      synthesisTakeaway:
        'Compassion is not added onto emptiness from outside; dismantling the ontological wall between saṃsāra and nirvāṇa removes any metaphysical refuge outside the world of beings.',
      linkedConceptIds: ['form-emptiness-identity', 'prajnaparamita-non-abiding', 'apratisthita-nirvana'],
      steps: [
        {
          stepNumber: 1,
          label: 'Abhidharma Baseline: Pudgala Empty, Dharmas Real',
          thinkerOrText: 'Sarvāstivāda / Vaibhāṣika Abhidharma',
          claim: 'Composite persons are merely nominal (prajñaptisat), but ultimate dharmas possess irreducible own-being (svabhāva / dravyasat).',
          transitionWhy: 'Early Prajñāpāramitā sees this lingering svabhāva-realism as a subtle foothold for clinging to subtle constituents and to nirvāṇa as an entity.',
        },
        {
          stepNumber: 2,
          label: 'Extension to Dharma-Nairātmya',
          thinkerOrText: 'Aṣṭasāhasrikā Ch. 1 & Heart Sūtra',
          claim: 'All five skandhas, twelve āyatanas, eighteen dhātus, and even nirvāṇa lack svabhāva and are illusion-like (māyopama).',
          transitionWhy: 'If both saṃsāric dharmas and unconditioned dharmas lack intrinsic boundaries, neither can serve as an absolute, self-contained metaphysical domain.',
        },
        {
          stepNumber: 3,
          label: 'Deconstruction of Conceptual Apprehension',
          thinkerOrText: 'Vajracchedikā §§10, 14',
          claim: 'Because no dharma is intrinsically fixed, the Bodhisattva must cultivate an unanchored mind (apratiṣṭhita-citta) that clings to neither dharmas nor non-dharmas.',
          transitionWhy: 'Without mental anchoring, there is no impulse to treat personal extinction as a safer sanctuary than compassionate engagement.',
        },
        {
          stepNumber: 4,
          label: 'Soteriological Culmination: Non-Abiding Nirvāṇa',
          thinkerOrText: 'Bodhisattvayāna Synthesis',
          claim: 'Wisdom dissolves bondage in saṃsāra; compassion prevents retreat into solitary quiescence—yielding apratiṣṭhita-nirvāṇa.',
          transitionWhy: 'What began as a technical ontology of dharmas transforms the final ideal of awakening from exit to compassionate presence.',
        },
      ],
    },
    {
      id: 'chain-ekayana-hermeneutic',
      title: 'The Lotus Sūtra’s Hermeneutical Arc: Triyāna to Ekayāna',
      subfield: 'lotus-ekayana-upaya',
      arcSummary:
        'Follows how the Saddharmapuṇḍarīka legitimates prior Nikāya/Śrāvaka teachings while subordinating them to universal Buddhahood.',
      synthesisTakeaway:
        'Upāya transforms apparent doctrinal contradiction into graded curriculum: earlier truths remain rescue-effective without being final.',
      linkedConceptIds: ['ekayana-upaya', 'parable-of-burning-house', 'tathagata-lifespan-chapter-16'],
      steps: [
        {
          stepNumber: 1,
          label: 'Crisis of Apparent Contradiction',
          thinkerOrText: 'Saddharmapuṇḍarīka Ch. 2 (Śāriputra’s perplexity)',
          claim: 'If the Buddha earlier taught arhatship as final nirvāṇa, how can he now declare that only the Buddha-vehicle is real without convicting himself of inconsistency?',
          transitionWhy: 'A straightforward literalist reading would pit Mahāyāna against the Āgamas; a meta-pedagogical principle is required.',
        },
        {
          stepNumber: 2,
          label: 'Rescue Before Refinement (The Burning House)',
          thinkerOrText: 'Saddharmapuṇḍarīka Ch. 3',
          claim: 'Deluded beings absorbed in sensory play will not leave the burning house of saṃsāra for an abstract, millennia-long vow; tailored promises (goat, deer, ox carts) get them out alive.',
          transitionWhy: 'Urgency justifies provisional tailoring (upāya), yet once safe, the deeper promise must be fulfilled.',
        },
        {
          stepNumber: 3,
          label: 'Universal Prophecy & Revaluation of Arhats',
          thinkerOrText: 'Saddharmapuṇḍarīka Ch. 6, 8, 9, 12',
          claim: 'Śāriputra, Mahākāśyapa, Ānanda, and even the Dragon Princess and Devadatta receive vyākaraṇa (prophecy of supreme Buddhahood).',
          transitionWhy: 'If everyone is bound for Buddhahood, the historical Buddha’s eighty-year life and parinirvāṇa also need reinterpretation.',
        },
        {
          stepNumber: 4,
          label: 'Immeasurable Lifespan & Cosmic Presence',
          thinkerOrText: 'Saddharmapuṇḍarīka Ch. 16 (Tathāgatāyuṣpramāṇa)',
          claim: 'Śākyamuni achieved awakening countless kalpas ago; even his parinirvāṇa is a skillful means (like the physician feigning death) to prevent complacency.',
          transitionWhy: 'The Ekayāna vehicle opens directly onto transcendent buddhology, anticipating the Trikāya framework.',
        },
      ],
    },
    {
      id: 'chain-historiography-mahayana',
      title: 'Historiographical Shift: From "Lay Revolt" to Embedded Ascetic Movement',
      subfield: 'origins-historiography',
      arcSummary:
        'Maps the twentieth- and twenty-first-century scholarly overturning of nineteenth-century misconceptions about Mahāyāna origins.',
      synthesisTakeaway:
        'Early Mahāyāna emerged inside conservative monastic/forest networks through new textual ideals, not as an anti-monastic lay populism.',
      linkedConceptIds: ['bodhisattvayana-not-sect', 'cult-of-the-book', 'forest-hermit-hypothesis'],
      steps: [
        {
          stepNumber: 1,
          label: 'Nineteenth-Century Colonial/Protestant Myth',
          thinkerOrText: 'Early Indology & Hirakawa’s Stūpa Hypothesis',
          claim: 'Mahāyāna began as a lay-led devotional revolt against austere, world-denying monastic elites, centered on stūpa worship.',
          transitionWhy: 'Close philological reading of the earliest Chinese translations (Lokakṣema, 2nd c. CE) and Indian epigraphy dismantled this picture.',
        },
        {
          stepNumber: 2,
          label: 'Epigraphic Silence & Chronological Lag',
          thinkerOrText: 'Gregory Schopen (Epigraphy & Cult of the Book)',
          claim: 'Despite literary attestations by the 1st–2nd c. CE, unmistakable Mahāyāna donative inscriptions ("Śākyabhikṣu") appear only around the 4th–5th c. CE—and overwhelmingly belong to ordained monastics.',
          transitionWhy: 'If donors were monks rather than lay rebels, what were early Mahāyānists actually doing?',
        },
        {
          stepNumber: 3,
          label: 'Monastic Book Veneration & Forest Asceticism',
          thinkerOrText: 'Paul Harrison, Jan Nattier (Ugraparipṛcchā), Reginald Ray',
          claim: 'Texts like Ugraparipṛcchā and Rāṣṭrapālaparipṛcchā show extreme monastic rigor—praising wilderness dwelling (āraṇyaka) and criticizing urban monastic laxity.',
          transitionWhy: 'Even lay figures like Vimalakīrti function as rhetorical mirrors shaming lax or literalist monastics rather than establishing a separate lay church.',
        },
        {
          stepNumber: 4,
          label: 'Polycentric, Embedded Emergence',
          thinkerOrText: 'Contemporary Consensus (Silk, Boucher, Drewes)',
          claim: 'Early Mahāyāna arose polycentrically across Indian regions as diverse textual and visionary currents (Prajñāpāramitā, Pure Land, Lotus, Avataṃsaka) coexisting inside Nikāya monasteries.',
          transitionWhy: 'Explains both the shared Vinaya observed across India and the immense stylistic diversity of early Mahāyāna sūtras.',
        },
      ],
    },
  ],
  argumentReconstructions: [
    {
      id: 'arg-vajracchedika-triadic',
      title: 'The Diamond Sūtra’s Triadic Logic ("X is not X, therefore it is called X")',
      subfield: 'prajnaparamita-core',
      proponent: 'Subhūti / Buddha in Vajracchedikā Prajñāpāramitā',
      sourceWork: 'Vajracchedikā Prajñāpāramitā Sūtra (§§8, 13, 14, 17, 21)',
      premises: [
        'P1: Ordinary language mistakes conventional designations ("Buddha-dharmas," "world-systems," "perfection of patience") for entities endowed with intrinsic, self-contained essence (svabhāva).',
        'P2: Upon insight into emptiness, every posited entity X lacks intrinsic essence ("X is not-X" / na X).',
        'P3: Yet precisely because X is empty of fixed essence, it functions dependently and can be conventionally designated without metaphysical inflation.',
      ],
      bridgeRule:
        'Semantic Rescue via Negation: Stripping X of essentialist reification is the sole condition under which the label "X" avoids falsehood.',
      conclusion:
        'Therefore, X is not [intrinsically] X, and precisely for that reason it is [validly] called X (tena ucyate X iti).',
      steelmanVersion:
        'Far from committing a logical contradiction (X ∧ ¬X), the formula distinguishes ontological level from linguistic convention: ¬(X has svabhāva) justifies conventional reference to X.',
      classicObjection:
        'A formal logician objects that "A is not A, therefore it is called A" violates the Law of Non-Contradiction and renders all predicates meaningless.',
      counterReply:
        'The two occurrences of "A" do not predicate in the same sense: the negation denies intrinsic essence (svabhāva) or conceptual reification, whereas the affirmation restores non-deluded conventional usage (prajñapti). Only an unchangeable, frozen "A" would make dependent naming impossible.',
      seminarDebateMove:
        'Ask the objector: "If a river were a fixed, frozen solid (svabhāva-A), could it flow as a river? Only because a river is never a static self-same entity is it truly a river!"',
      teachingAnalogy:
        'Like a "storm": a storm is not a solid object hovering in the sky (so "a storm is not a storm"), yet precisely because wind, pressure, and rain interact dynamically, we accurately call that process a storm.',
    },
    {
      id: 'arg-vimalakirti-purified-land',
      title: 'Purification of the Buddha-Field through Mind Purification',
      subfield: 'vimalakirti-advaya',
      proponent: 'Śākyamuni & Vimalakīrti (Chapter 1)',
      sourceWork: 'Vimalakīrtinirdeśa Sūtra, Ch. 1 (Buddhakṣetrapariśuddhi)',
      premises: [
        'P1: Śāriputra wonders why, if a Bodhisattva’s pure intention creates a pure Buddha-field (buddhakṣetra), Śākyamuni’s Sahā world appears full of rocks, thorns, and impurities.',
        'P2: Phenomenal perception of purity or impurity depends on the cognitive-ethical conditioning (afflictions vs. wisdom) of the perceiver’s mind.',
        'P3: When the mind is purified of conceptual grasping and dualistic judgment, the world is directly perceived as a jeweled pure land (demonstrated when the Buddha touches the earth with his toe).',
      ],
      bridgeRule:
        'Phenomenological Correlation Principle: As the Bodhisattva’s mind is pure, so is their Buddha-field (cittapariśuddhyā buddhakṣetrapariśuddhiḥ).',
      conclusion:
        'Therefore, the apparent impurity of Śākyamuni’s world lies in Śāriputra’s dualistic perception (like a blind person blaming the sun for darkness), not in any defect of the Buddha’s awakening.',
      steelmanVersion:
        'Rather than preaching naive subjective solipsism ("just think happy thoughts and thorns vanish"), the argument diagnoses how dualistic preference manufactures existential repugnance toward conditioned phenomena.',
      classicObjection:
        'Realists ask: If touching the earth with his toe transformed rocks into jewels only momentarily, doesn’t ordinary physical suffering—hunger, rocks, disease—remain objectively real once the vision fades?',
      counterReply:
        'The Buddha does not deny conventional suffering for unawakened beings—that is why Bodhisattvas work inside the Sahā world! Rather, he dismantles the assumption that a "pure land" is purely an external real-estate upgrade disconnected from ethical and perceptual transformation.',
      seminarDebateMove:
        'Highlight the double move in Ch. 1: first the Buddha teaches *ethical* field-purification (practicing generosity, patience, and emptiness cultivates beings who become one’s pure land), then he reveals *perceptual* immediacy.',
      teachingAnalogy:
        'Two people walk into the same rainy forest: one blinded by hatred sees mud and misery; a master botanist sees an intricate, luminous ecosystem. The rain did not change; the perceptual apparatus did.',
    },
    {
      id: 'arg-lotus-upayic-consistency',
      title: 'The Lotus Sūtra’s Defense of Upāya Against the Charge of Deception',
      subfield: 'lotus-ekayana-upaya',
      proponent: 'Śākyamuni to Śāriputra',
      sourceWork: 'Saddharmapuṇḍarīka Sūtra, Ch. 3 (Burning House Parable)',
      premises: [
        'P1: Children trapped inside a burning mansion ignore warnings about fire because they are absorbed in play and lack comprehension of imminent danger.',
        'P2: The father knows they desire small toy carts (goat, deer, ox) and promises those specific carts outside, prompting them to flee safely.',
        'P3: Once outside, instead of giving them inferior toys, the father bestows upon every child a vast, richly jeweled great white ox-cart far surpassing what he initially promised.',
      ],
      bridgeRule:
        'Beneficent Exceedance Rule: A pedagogical promise made in life-or-death urgency that is fulfilled with something qualitatively superior to what was promised is not culpable falsehood (mṛṣāvāda).',
      conclusion:
        'Therefore, the Buddha’s earlier teaching of three distinct vehicles culminating in arhatship was pure skillful compassion (upāya), not deceptive lying.',
      steelmanVersion:
        'Truthfulness in soteriology is measured by salvific efficacy and ultimate non-harm rather than rigid literalism that lets listeners perish in ignorance.',
      classicObjection:
        'An Abhidharma literalist protests: If a text explicitly says "there are three final liberations," and you later claim "actually there is only one," how do we know *Ekayāna* isn’t itself another provisional lure for a future sūtra?',
      counterReply:
        'The Lotus explicitly marks Ekayāna as *nītārtha* (definitive) in two ways: first, it encompasses *all* earlier paths without leaving any being stranded; second, in later East Asian hermeneutics (Tiantai), even provisional teachings are recognized as expressions of the One Vehicle rather than disposable lies.',
      seminarDebateMove:
        'Notice the irony that the objector’s fear ("what if Ekayāna is also provisional?") actually drove the later development of the *Tathāgatagarbha* and *Huayan* hermeneutics, which debated whether Ekayāna is a literal fourth cart or identical with the Great Bullock Cart.',
      teachingAnalogy:
        'Teaching an arithmetic beginner "you cannot subtract 7 from 3" is not lying to them—it prevents confusion until they are ready for negative numbers in algebra.',
    },
  ],
  operationalAnalysis: {
    id: 'protocol-tri-mandala-diagnosis',
    title: 'Protocol for Practicing & Evaluating Non-Abiding Action (Tri-maṇḍala-pariśuddhi)',
    subfield: 'bodhicitta-paramitas',
    purpose:
      'Diagnose whether an ethical or meditative act (giving, patience, teaching) remains trapped in subtle ego-reification or embodies Prajñāpāramitā non-abiding wisdom.',
    steps: [
      {
        phase: '1. Inspect the Three Spheres (Tri-maṇḍala)',
        operation:
          'Analyze the action into its three structural poles: (a) Agent ("I am the generous giver"), (b) Object/Recipient ("that needy recipient"), and (c) Act/Gift ("this precious gift or merit").',
        edgeCaseFailure:
          'Spiritual narcissism: inflating the "Bodhisattva identity" ("Look how selfless I am being!"), which covertly reinforces satkāyadṛṣṭi (self-view) under altruistic disguise.',
      },
      {
        phase: '2. Apply Emptiness Analysis (Dharma-nairātmya)',
        operation:
          'Recognize that all three spheres arise dependently in mutual relation (no giver without recipient and gift), lacking independent svabhāva.',
        edgeCaseFailure:
          'Callous quietism: concluding "since giver and recipient are empty, I don’t need to give food or medicine at all"—confusing emptiness of essence with non-existence of suffering.',
      },
      {
        phase: '3. Verify Signless Compassion (Animitta-karuṇā)',
        operation:
          'Execute the generous or compassionate act fully on the conventional level while releasing expectation of reward, status, or fixed conceptual "marks" (nimitta) of merit.',
        edgeCaseFailure:
          'Transactional merit-hoarding: treating pāramitā practice as cosmic banking for personal status rather than open-handed responsiveness.',
      },
    ],
    workedCase: {
      scenario:
        'A practitioner gives substantial aid to a community, feels proud of accumulating "Bodhisattva merit," and grows resentful when recipients appear ungrateful.',
      diagnosis:
        'Failure at Step 1 & Step 3: Although conventionally generous (dāna), the act remained impure across the three spheres (sāsrava-dāna) because the giver reified themselves as benefactor, the recipient as indebted debtor, and the act as a possessed badge. Applying tri-maṇḍala-pariśuddhi dissolves resentment at the root without halting generosity.',
    },
    applyInDebateOrTeaching:
      'Use this three-step check whenever students ask how Mahāyāna ethics differs from standard virtue ethics: it pairs maximal moral commitment with radical deconstruction of moral self-congratulation.',
  },
  wisdomOutline: [
    'Mahāyāna did not break away from monastic Buddhism; it grew inside Nikāya monasteries as an uncompromising vow to awaken for all beings.',
    'If you grasp at emptiness as a subtle sanctuary, you have missed Prajñāpāramitā—just as a traveler who clings to the raft cannot cross to safety.',
    'Form is not abolished by emptiness; form is precisely how emptiness appears when conditioned causes assemble.',
    'The Diamond Sūtra’s paradox—"X is not X, therefore it is called X"—slays essentialism without murdering ordinary speech.',
    'In the Lotus Sūtra, skillful means (upāya) is not a pious lie; it is wisdom speaking the only language a listener inside a burning house can hear.',
    'Thirty-one voices explain non-duality with brilliance; only Vimalakīrti’s thunderous silence refuses to trap non-duality inside another concept.',
    'Because no dharma owns private walls (svabhāva), Indra’s Net lets every dewdrop mirror the entire cosmos without erasing a single detail.',
  ],
  connectionsAndPatterns: {
    recurringPatterns: [
      {
        name: 'Radicalization of Earlier Buddhist Categories',
        subfield: 'prajnaparamita-core',
        mechanics:
          'Early Mahāyāna sūtras repeatedly take foundational Nikāya/Abhidharma frameworks (skandhas, nirvāṇa, dharmadhātu, buddhānusmṛti) and invert or universalize them by removing svabhāva-boundaries.',
        canonicalExamples: [
          'Heart Sūtra negating the 5 skandhas, 18 dhātus, and 4 Noble Truths as empty of svabhāva',
          'Dharmadhātu expanding from the 18th perceptual element to the interpenetrating cosmos in Avataṃsaka',
        ],
        recognitionCue: 'Watch for familiar Abhidharma lists suddenly declared "unborn" or "not two."',
        teachingHook: 'Mahāyāna never invents out of thin air; it stretches classical Abhidharma concepts until their essentialist seams burst.',
        linkedConceptIds: ['form-emptiness-identity', 'dharmadhatu-interpenetration'],
      },
      {
        name: 'Double-Bind Rejection (Neither Eternalism nor Nihilism, Neither Saṃsāra nor Quiescence)',
        subfield: 'bodhicitta-paramitas',
        mechanics:
          'Whenever a concept risks reification on one pole or cynical dismissal on the other, the sūtra rejects both extremes simultaneously.',
        canonicalExamples: [
          'Apratiṣṭhita-nirvāṇa (neither stuck in saṃsāra nor withdrawn into private nirvāṇa)',
          'Vajracchedikā rejecting both grasping dharmas and grasping non-dharmas (adharma)',
        ],
        recognitionCue: 'Look for "neither X nor non-X" or "not abiding in either shore."',
        teachingHook: 'If a student lands on "nothing matters" OR "nirvāṇa is an eternal substance," show they fell off the narrow ridge on one side.',
        linkedConceptIds: ['apratisthita-nirvana', 'prajnaparamita-non-abiding'],
      },
      {
        name: 'Pedagogical Inversion (Householder & Marginal Figures Teaching Arhats)',
        subfield: 'vimalakirti-advaya',
        mechanics:
          'Senior male Śrāvaka elders (Śāriputra, Mahākāśyapa, Subhūti) are humbled or instructed by laypeople, women, goddesses, and young pilgrims to expose literalist attachment to monastic status.',
        canonicalExamples: [
          'Vimalakīrti rebuking the Ten Great Disciples and the Goddess transforming Śāriputra’s body',
          'The eight-year-old Nāga Princess achieving instant Buddhahood in Lotus Ch. 12',
          'Sudhana learning from 53 lay, female, ascetic, and royal teachers in Gaṇḍavyūha',
        ],
        recognitionCue: 'A venerable elder protests "impossible according to the texts!" just before a dramatic reversal.',
        teachingHook: 'These scenes critique institutional complacency, not monastic discipline itself—recall Vimalakīrti praises true renunciation of mind.',
        linkedConceptIds: ['goddess-sariputra-nonduality', 'lay-bodhisattva-critique', 'gandavyuha-sudhana-pilgrimage'],
      },
      {
        name: 'Spatial & Temporal Magnification (Cosmic Scale as Anti-Parochial Therapy)',
        subfield: 'avatamsaka-interpenetration',
        mechanics:
          'Sūtras deploy astronomical numbers (innumerable kalpas, Ganges-sand Buddha-lands, jeweled towers) to shatter cramped, single-world, single-lifetime expectations of awakening.',
        canonicalExamples: [
          'Lotus Ch. 16 revealing Śākyamuni awakened countless myriads of koṭis of kalpas ago',
          'Gaṇḍavyūha’s Vairocana Tower opening into infinite nested towers inside a single enclosure',
        ],
        recognitionCue: 'Hyperbolic cosmos-multiplication signaling a shift from historical biography to cosmic buddhology.',
        teachingHook: 'Cosmic hyperbole isn’t mere fantasy; it serves as contemplative shock therapy against ego-scale thinking.',
        linkedConceptIds: ['tathagata-lifespan-chapter-16', 'maitreya-vairocana-kuta-tower', 'dharmadhatu-interpenetration'],
      },
    ],
    crossConnections: [
      {
        targetSuiteId: 'sarvastivada-vaibhasika',
        targetSuiteTitle: 'Sarvāstivāda–Vaibhāṣika Realism',
        bridgeConcept: 'Svabhāva (Own-Being of Dharmas)',
        structuralParallel:
          'Vaibhāṣika Abhidharma constructed the rigorous ontological catalog of 75 real dharmas endowed with svabhāva that early Prajñāpāramitā sūtras directly targeted.',
        keyContrast:
          'Vaibhāṣika limits emptiness to composite persons (pudgala) while defending dharma-realism; Prajñāpāramitā applies emptiness universally to all 75 dharmas.',
        teachingBridge:
          'You cannot understand the Heart Sūtra’s "no eye, no ear... no attainment" until you see it dismantling the Abhidharma textbook list item by item.',
      },
      {
        targetSuiteId: 'nagarjuna-madhyamaka',
        targetSuiteTitle: 'Nāgārjuna & Madhyamaka',
        bridgeConcept: 'Śūnyatā as Dependent Origination & Non-Abiding',
        structuralParallel:
          'Nāgārjuna’s Mūlamadhyamakakārikā translates the poetic, paradoxical intuitions of the Prajñāpāramitā sūtras into formal dialectical logic (prasaṅga).',
        keyContrast:
          'Sūtras proclaim emptiness through dialogue, simile, and performative negation; Madhyamaka proves it via reductio ad absurdum against rival Indian philosophical schools.',
        teachingBridge:
          'Think of Prajñāpāramitā as the prophetic poetry of emptiness and Nāgārjuna as its rigorous analytic philosophy.',
      },
      {
        targetSuiteId: 'chinese-buddhist-schools',
        targetSuiteTitle: 'Chinese Buddhist Schools (Tiantai, Huayan, Pure Land)',
        bridgeConcept: 'Pan-jiao (Doctrinal Classification) of Lotus, Avataṃsaka & Sukhāvatī',
        structuralParallel:
          'Every major Sinitic school elevated a specific early Mahāyāna sūtra as its supreme apex: Tiantai crowned the Lotus, Huayan crowned the Avataṃsaka, and Jingtu crowned the Sukhāvatīvyūha.',
        keyContrast:
          'Indian Mahāyāna left these diverse sūtras in loose coexistence; Chinese scholiasts built systematic temporal-hermeneutical hierarchies (wushi bajiao) to unify them.',
        teachingBridge:
          'Suite 09 supplies the raw canonical architecture out of which East Asian Buddhism forged its great systematic traditions.',
      },
    ],
  },
  keyDistractors: [
    {
      id: 'dist-split-church-myth',
      trapName: 'The "Schismatic Lay Revolt" Myth',
      subfield: 'origins-historiography',
      severity: 'Classic',
      confusedPair: 'Mahāyāna as a separate ordained sect born from lay rebellion vs. Bodhisattvayāna as an embedded vocation within Nikāya monasteries',
      whySmartLearnersFallForIt:
        'Nineteenth-century analogies to the Protestant Reformation, plus dramatic lay figures like Vimalakīrti and early translations of Hirakawa’s stūpa thesis, make a "lay populist breakaway" feel intuitively tidy.',
      exactDistinction:
        'Early Mahāyāna had no separate Vinaya ordination lineage; monastics lived inside existing Nikāya communities, and texts like the Ugraparipṛcchā praise intense forest asceticism rather than anti-monastic laxity.',
      primarySourceDisproof:
        'Ugraparipṛcchā Sūtra (restricting ultimate ascetic realization to forest renunciants); Yijing’s 7th-c. report that Mahāyāna and Hīnayāna monks follow the same Vinaya.',
      quickDiagnosticTest: 'Ask: "Did Mahāyāna invent a new Prātimokṣa ordination code in India?" Answer: No.',
      argueToExposeIt:
        'Point out that if Mahāyāna had been a lay revolt, its earliest surviving texts (like Rāṣṭrapālaparipṛcchā and Aṣṭasāhasrikā) wouldn’t be obsessed with severe monastic forest practices and manuscript copying.',
    },
    {
      id: 'dist-sunyata-nihilism',
      trapName: 'Emptiness as Cosmic Void or Annihilation',
      subfield: 'prajnaparamita-core',
      severity: 'Classic',
      confusedPair: 'Śūnyatā (absence of independent svabhāva) vs. Abhāva / Ucchedavāda (total non-existence of phenomena)',
      whySmartLearnersFallForIt:
        'English "emptiness" suggests an empty bucket or black vacuum, and Heart Sūtra negations ("no form, no feeling, no eye") sound like flat ontological denial.',
      exactDistinction:
        'Emptiness means phenomena are empty *of self-contained, independent essence*, precisely because they exist dependently (pratītyasamutpāda). Hence "emptiness itself is form."',
      primarySourceDisproof:
        'Prajñāpāramitāhṛdaya Sūtra ("śūnyataiva rūpam"); Kāśyapaparivarta §64 (warning that clinging to emptiness is an incurable disease).',
      quickDiagnosticTest: 'If "no eye, no ear" meant literal non-existence, how could "emptiness is form" also be true?',
      argueToExposeIt:
        'Quote Kāśyapaparivarta’s physician metaphor: emptiness is medicine to purge views of svabhāva; someone who reifies emptiness into a void turns the medicine into poison.',
    },
    {
      id: 'dist-advaya-vs-advaita',
      trapName: 'Conflating Buddhist Advaya with Vedāntic Advaita',
      subfield: 'vimalakirti-advaya',
      severity: 'Lethal',
      confusedPair: 'Advaya (non-duality via mutual emptiness of extremes) vs. Advaita (monistic identity with a single eternal Brahman)',
      whySmartLearnersFallForIt:
        'Both Sanskrit terms translate as "non-dual," and Vimalakīrti’s silence plus cosmic Dharmadhātu language superficially resemble Upaniṣadic mysticism.',
      exactDistinction:
        'Advaita posits one ultimate, permanent, substantial reality (Sat-Cit-Ānanda Brahman). Buddhist advaya ("not-two") strictly avoids asserting "one" (eka) as an ultimate substance, dismantling both duality and monistic unity via emptiness.',
      primarySourceDisproof:
        'Vimalakīrtinirdeśa Ch. 8/9 (where even calling things "non-dual" is surpassed by silence); Aṣṭasāhasrikā Ch. 1 (neither one nor two).',
      quickDiagnosticTest: 'Ask: "Does Vimalakīrti’s silence reveal an eternal cosmic Self?" Answer: Never—it silences all conceptual assertions including substantial unity.',
      argueToExposeIt:
        'Show that in Vimalakīrti, "not-two" negates dualistic concepts without replacing them with an ontological Super-One.',
    },
    {
      id: 'dist-upaya-deception',
      trapName: 'Reducing Upāya to Cynical Pious Fraud',
      subfield: 'lotus-ekayana-upaya',
      severity: 'Subtle',
      confusedPair: 'Upāya-kauśalya (compassionate pedagogical calibration) vs. manipulative lying or relativism ("anything goes")',
      whySmartLearnersFallForIt:
        'The father in the Burning House promises three toy carts knowing he will hand out only one Great Ox Cart—looking like bait-and-switch.',
      exactDistinction:
        'Upāya is constrained by three strict criteria: (1) pure compassion without self-interest, (2) immediate salvific rescue from danger, and (3) fulfillment with something superior to the initial promise.',
      primarySourceDisproof:
        'Saddharmapuṇḍarīka Ch. 3 (the Buddha explicitly asks Śāriputra whether the father committed falsehood, and Śāriputra answers "No, World-Honored One, because he saved their lives and gave them far greater wealth").',
      quickDiagnosticTest: 'Does the father gain personal profit or cheat the children out of value? No—he gives vastly more than promised.',
      argueToExposeIt:
        'Compare teaching Newtonian gravity before General Relativity: simplified models that preserve safety and progress toward deeper truth are pedagogical necessity, not fraud.',
    },
    {
      id: 'dist-pure-land-naive-theism',
      trapName: 'Reading Sukhāvatī as Naive Eternalist Heaven',
      subfield: 'pure-land-trikaya',
      severity: 'Subtle',
      confusedPair: 'Sukhāvatī (constructed pure Buddha-field conditioned by Dharmākara’s vows to optimize awakening) vs. eternal creator-god paradise',
      whySmartLearnersFallForIt:
        'Golden ground, jewel trees, choral birds, and Amitābha’s saving vows look superficially identical to Western/theistic heavens.',
      exactDistinction:
        'Amitābha is not an uncreated creator deity but a former monk (Dharmākara) whose bodhisattva merit matured into an ideal educational milieu where beings hear the Dharma effortlessly and attain irreversible non-retrogression toward nirvāṇa.',
      primarySourceDisproof:
        'Larger Sukhāvatīvyūha Sūtra (Dharmākara’s 48 vows as karmic-bodhisattva conditioning; even the birds proclaim emptiness, non-self, and impermanence).',
      quickDiagnosticTest: 'What do the jeweled birds and breezes in Sukhāvatī sing? Not static eternal bliss, but the Dharma of emptiness and non-self!',
      argueToExposeIt:
        'Point out that Sukhāvatī is an *upaya* training academy—a karmically optimized Buddha-field—not a permanent vacation from impermanence.',
    },
    {
      id: 'dist-trikaya-three-gods',
      trapName: 'Reifying Trikāya into Three Separate Buddhas',
      subfield: 'pure-land-trikaya',
      severity: 'Lethal',
      confusedPair: 'Trikāya (three interrelated modes or dimensions of awakening) vs. three independent deities or a literal Christian Trinity',
      whySmartLearnersFallForIt:
        'Translating kāya as "body" and picturing Dharmakāya, Amitābha/Vairocana (Saṃbhogakāya), and Śākyamuni (Nirmāṇakāya) as three distinct individuals invites tritheistic visualization.',
      exactDistinction:
        'Trikāya expresses non-dual functionality: Dharmakāya is the empty, unconditioned nature of reality/awakening itself; Saṃbhogakāya is its luminous manifestation to high-stage Bodhisattvas; Nirmāṇakāya is its compassionate projection into ordinary history.',
      primarySourceDisproof:
        'Suvarṇaprabhāsottama Sūtra Ch. 3 (explaining how the Tathāgata does not actually pass away because Dharmakāya is the unconditioned ground of manifested bodies).',
      quickDiagnosticTest: 'Can Nirmāṇakāya exist independently of Dharmakāya? No—like reflections in water relative to the moon.',
      argueToExposeIt:
        'Compare light, its radiant halo visible to keen eyes, and its warmth felt on earth: one reality functioning across differing epistemic capacities.',
    },
  ],
  questions: [
    {
      id: 'ppm-q-001',
      number: 1,
      tier: 'Basic',
      subfield: 'origins-historiography',
      topic: 'Institutional Nature of Early Mahāyāna',
      sourceAnchor: 'Yijing, Nanhai jigui neifa zhuan; Ugraparipṛcchā Sūtra',
      stem: 'According to contemporary historical consensus in Buddhist studies, how was early Indian Mahāyāna institutionally related to existing Nikāya Buddhism?',
      options: [
        'It originated in Sri Lanka as a breakaway schism from the Mahāvihāra Theravāda lineage in the first century BCE.',
        'It began as an anti-monastic lay revolution that immediately expelled all ordained monks from northern Indian vihāras.',
        'It emerged as an inclusive Bodhisattva vocation practiced within existing Nikāya-ordained monasteries without creating a separate Vinaya.',
        'It established an independent Prātimokṣa monastic code specifically forbidding adherence to the Mūlasarvāstivāda or Dharmaguptaka Vinayas.',
      ],
      correctIndex: 2,
      correctExplanation:
        'Early Mahāyāna was a yāna (spiritual vehicle/vocation)—Bodhisattvayāna—rather than an ordination sect (nikāya). Mahāyāna monks received ordination under standard Nikāya Vinayas and coexisted inside the same monasteries.',
      teachingTakeaway:
        'Never confuse a yāna (soteriological orientation) with a nikāya (Vinaya ordination lineage).',
      distractorAnalysis: {
        1: {
          trapName: 'The Schismatic Lay Revolt Myth',
          whyTempting: 'Early 20th-century scholars mistakenly analogized Mahāyāna to a lay Protestant Reformation.',
          refutation: 'Texts like the Ugraparipṛcchā and Rāṣṭrapālaparipṛcchā show intense monastic and forest-ascetic orientation, not an anti-monastic lay uprising.',
        },
        0: {
          trapName: 'Anachronistic Theravāda-Mahāyāna Binary',
          whyTempting: 'Modern comparative religion contrasts Mahāyāna primarily against Sri Lankan Theravāda.',
          refutation: 'Early Indian Mahāyāna developed primarily in Northwest India, Gandhāra, and Āndhra alongside Sarvāstivāda, Dharmaguptaka, and Mahāsāṃghika communities.',
        },
        3: {
          trapName: 'Phantom Mahāyāna Vinaya',
          whyTempting: 'Later East Asian Bodhisattva Precepts (e.g., Brahmajāla Sūtra) can be mistaken for an early Indian Prātimokṣa.',
          refutation: 'Indian Mahāyānists never replaced the monastic Prātimokṣa Vinaya; Bodhisattva vows supplemented rather than replaced Nikāya ordination.',
        },
      },
    },
    {
      id: 'ppm-q-002',
      number: 2,
      tier: 'Basic',
      subfield: 'prajnaparamita-core',
      topic: 'Heart Sūtra Formula',
      sourceAnchor: 'Prajñāpāramitāhṛdaya Sūtra',
      stem: 'In the Heart Sūtra (Prajñāpāramitāhṛdaya), what is the philosophical import of Avalokiteśvara’s declaration "Form is emptiness, emptiness is form" (rūpaṃ śūnyatā śūnyataiva rūpam)?',
      options: [
        'Emptiness is not an ontological realm separate from phenomena; rather, emptiness is the very dependent mode of existence of form itself.',
        'Physical forms dissolve into cosmic nothingness once meditation deepens sufficiently.',
        'Material form is an evil illusion created by ignorance, whereas emptiness is an eternal transcendent substance.',
        'Only mental consciousness exists ultimately, while physical form is merely a linguistic error.',
      ],
      correctIndex: 0,
      correctExplanation:
        'The bidirectional equation ("form is emptiness" AND "emptiness is form") prevents both reifying form as svabhāva-existent and reifying emptiness as an empty void apart from dependent phenomena.',
      teachingTakeaway:
        'Always read the two halves of the Heart Sūtra’s equation together: anti-essentialism plus anti-nihilism.',
      distractorAnalysis: {
        1: {
          trapName: 'Emptiness as Annihilation',
          whyTempting: 'English "emptiness" suggests vacuity or disappearance of physical objects.',
          refutation: 'If form simply vanished, emptiness could not "be form" (śūnyataiva rūpam).',
        },
        2: {
          trapName: 'Dualistic Substance-Mysticism',
          whyTempting: 'Sounds similar to Neoplatonic or Gnostic matter/spirit dualism.',
          refutation: 'Equating form and emptiness explicitly collapses any two-world split between degraded matter and pure emptiness.',
        },
        3: {
          trapName: 'Subjective Idealism Collapse',
          whyTempting: 'Conflates Prajñāpāramitā with simplified Mind-Only readings.',
          refutation: 'The Heart Sūtra immediately declares feeling, perception, formations, and consciousness to be equally empty—not privileging consciousness over form.',
        },
      },
    },
    {
      id: 'ppm-q-003',
      number: 3,
      tier: 'Basic',
      subfield: 'bodhicitta-paramitas',
      topic: 'The Six Pāramitās',
      sourceAnchor: 'Aṣṭasāhasrikā Prajñāpāramitā; Ratnaguṇasaṃcayagāthā',
      stem: 'Which list correctly gives the classical six pāramitās (perfections) cultivated by a Bodhisattva in early Prajñāpāramitā literature?',
      options: [
        'Right view, right intention, right speech, right action, right livelihood, and right effort',
        'Faith (śraddhā), mindfulness (smṛti), equanimity (upekṣā), compassion (karuṇā), renunciation (naiṣkramya), and truth (satya)',
        'Generosity, non-violence, celibacy, truthfulness, non-stealing, and ascetic austerity',
        'Generosity (dāna), moral discipline (śīla), patience (kṣānti), vigor (vīrya), meditative concentration (dhyāna), and wisdom (prajñā)',
      ],
      correctIndex: 3,
      correctExplanation:
        'The standard Mahāyāna six pāramitās are dāna, śīla, kṣānti, vīrya, dhyāna, and prajñā—with prajñā acting as the guiding "eye" that turns the first five into transcendent perfections.',
      teachingTakeaway:
        'In early Mahāyāna, prajñā is not merely the sixth item on a checklist; without wisdom, the first five are mundane (laukika) rather than pāramitās.',
      distractorAnalysis: {
        1: {
          trapName: 'Mixed Indriya/Brahmavihāra Substitution',
          whyTempting: 'Lists authentic Buddhist virtues (faith, mindfulness, equanimity) that appear in Nikāya lists.',
          refutation: 'These belong to the five spiritual faculties (indriya), brahmavihāras, or Theravāda’s ten pāramīs—not the canonical Mahāyāna six.',
        },
        0: {
          trapName: 'Noble Eightfold Path Swap',
          whyTempting: 'Uses genuine Early Buddhist core terms ("Right X").',
          refutation: 'Those are the first six limbs of the Noble Eightfold Path, not the Bodhisattva pāramitās.',
        },
        2: {
          trapName: 'Jain/Pañcaśīla Hybrid',
          whyTempting: 'Overlaps with five lay precepts and Jain mahāvratas.',
          refutation: 'Moral precepts are subsumed under śīla-pāramitā, not listed separately as the six perfections.',
        },
      },
    },
    {
      id: 'ppm-q-004',
      number: 4,
      tier: 'Basic',
      subfield: 'lotus-ekayana-upaya',
      topic: 'Parable of the Burning House',
      sourceAnchor: 'Saddharmapuṇḍarīka Sūtra, Ch. 3 (Aupamya)',
      stem: 'In the Lotus Sūtra’s Parable of the Burning House, what do the three smaller carts (goat, deer, and ox) and the single grand white-ox cart respectively symbolize?',
      options: [
        'Three stages of monastic ordination, and lay devotion as the final goal',
        'The three provisional vehicles (Śrāvaka, Pratyekabuddha, Bodhisattva) as skillful means, and the single supreme vehicle of Buddhahood (Ekayāna)',
        'The three baskets of the canon (Tripiṭaka), and the Prajñāpāramitā mantra as their replacement',
        'Three realms of saṃsāra (desire, form, formless), and non-returner rebirth in Sukhāvatī',
      ],
      correctIndex: 1,
      correctExplanation:
        'The three promised carts represent the provisional teaching of three separate vehicles (triyāna) tailored to varied inclinations; the single splendid white-ox cart given to all outside signifies the One Vehicle (Ekayāna).',
      teachingTakeaway:
        'Remember: in Chinese/Tiantai exegesis there is debate over whether the original third ox-cart is identical to or surpassed by the final Great White Ox Cart—but textually, three provisional promises resolve into one supreme Buddha-vehicle.',
      distractorAnalysis: {
        0: {
          trapName: 'Ordination-Rank Misreading',
          whyTempting: 'Projects institutional hierarchy onto a soteriological parable.',
          refutation: 'The carts explicitly represent the three yānas (Śrāvaka, Pratyekabuddha, Bodhisattva), not novice/monk/lay status.',
        },
        2: {
          trapName: 'Tripiṭaka Substitution',
          whyTempting: 'Both use the number three as a canonical grouping.',
          refutation: 'Sūtra, Vinaya, and Abhidharma are textual genres, whereas the parable addresses paths of liberation.',
        },
        3: {
          trapName: 'Triloka Cosmology Confusion',
          whyTempting: 'The burning house itself symbolizes the triple world (kāma, rūpa, ārūpya-dhātu) on fire with aging and death.',
          refutation: 'The *house* is the triple world; the *carts* are the vehicles of escape from it.',
        },
      },
    },
    {
      id: 'ppm-q-005',
      number: 5,
      tier: 'Basic',
      subfield: 'vimalakirti-advaya',
      topic: 'Vimalakīrti’s Identity & Role',
      sourceAnchor: 'Vimalakīrtinirdeśa Sūtra, Ch. 2–3',
      stem: 'What philosophical function does Vimalakīrti’s status as a wealthy, married Licchavi householder serve in the Vimalakīrtinirdeśa Sūtra?',
      options: [
        'It demonstrates that lay life is intrinsically superior to celibate monasticism and commands monks to abandon robes.',
        'It dramatizes non-duality (advaya) by showing that awakening lies in freedom from conceptual clinging rather than external social or monastic markers.',
        'It proves that economic wealth and political power are reliable signs of advanced Bodhisattva attainment.',
        'It provides a historical biography proving Mahāyāna began among merchants in Vaiśālī independent of the Saṃgha.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Vimalakīrti lives in Vaiśālī wearing lay robes while embodying profound monastic detachment, humbling great Śrāvaka disciples precisely to expose their attachment to external institutional forms over inner non-clinging.',
      teachingTakeaway:
        'Vimalakīrti is not anti-monastic; he tells monks that true renunciation is mental non-attachment—and his text still idealizes profound spiritual discipline.',
      distractorAnalysis: {
        0: {
          trapName: 'Anti-Monastic Overcorrection',
          whyTempting: 'Vimalakīrti sharply rebukes Śāriputra, Mahākāśyapa, and other senior monks.',
          refutation: 'He rebukes their rigid literalism and selective compassion, never the monastic path itself; in Ch. 4 he praises true monkhood.',
        },
        2: {
          trapName: 'Prosperity-Dharma Misreading',
          whyTempting: 'The text describes his immense wealth, jewelry, and presence in gambling halls and brothels.',
          refutation: 'His presence in worldly venues is upāya to teach beings there without attachment ("like a lotus untouched by mud"), not an endorsement of greed.',
        },
        3: {
          trapName: 'Literary Fiction as Literal History',
          whyTempting: 'Mistakes dramatic sūtra setting in Vaiśālī for sociological archive.',
          refutation: 'Vimalakīrtinirdeśa is a sophisticated literary drama composed centuries after the Buddha, not a sociological census.',
        },
      },
    },
    {
      id: 'ppm-q-006',
      number: 6,
      tier: 'Basic',
      subfield: 'avatamsaka-interpenetration',
      topic: 'Indra’s Net Metaphor',
      sourceAnchor: 'Avataṃsaka Sūtra / Huayan Tradition',
      stem: 'What does the celebrated image of Indra’s Net (Indrajāla) illustrate in Avataṃsaka philosophy?',
      options: [
        'The cosmic trap of māyā that deceives sentient beings into believing the external world is real',
        'The indestructible atomic lattice postulated by Sarvāstivāda-Vaibhāṣika realism',
        'The hierarchical chain of command from Vairocana down to earthly kings',
        'The universal interdependence and mutual interpenetration (dharmadhātu) in which every phenomenon reflects and supports all others',
      ],
      correctIndex: 3,
      correctExplanation:
        'In Indra’s Net, a vast net has a multifaceted jewel at every knot, each jewel reflecting every other jewel—and the reflections inside those jewels—ad infinitum, symbolizing unobstructed mutual containment across the dharmadhātu.',
      teachingTakeaway:
        'Notice the semantic flip: in earlier Indian lore Indra’s net traps enemies; in Avataṃsaka/Huayan thought it becomes the luminous emblem of universal non-obstructed interdependence.',
      distractorAnalysis: {
        0: {
          trapName: 'Vedic Illusion-Trap Confusion',
          whyTempting: 'In the Atharva Veda and early lore, Indrajāla often meant magical snare or illusion.',
          refutation: 'While early Indian usage carried the sense of magic net, Avataṃsaka-inspired philosophy repurposes the jeweled net to model non-dual inter-reflection.',
        },
        2: {
          trapName: 'Political Hierarchy Projection',
          whyTempting: 'Indra is king of the Trāyastriṃśa gods, suggesting cosmic monarchy.',
          refutation: 'Every jewel in the net occupies an equally central node relative to all others—subverting one-way hierarchy.',
        },
        1: {
          trapName: 'Vaibhāṣika Atomism Swap',
          whyTempting: 'Both describe microscopic constituents forming a larger whole.',
          refutation: 'Vaibhāṣika paramāṇus are self-contained, mutually external substances; Indra’s jewels have no closed ontological boundaries.',
        },
      },
    },
    {
      id: 'ppm-q-007',
      number: 7,
      tier: 'Basic',
      subfield: 'pure-land-trikaya',
      topic: 'Three Bodies of the Buddha',
      sourceAnchor: 'Suvarṇaprabhāsottama Sūtra Ch. 3; Mahāyāna Buddhology',
      stem: 'Which pairing accurately defines the three bodies (Trikāya) of a Buddha in mature Mahāyāna buddhology?',
      options: [
        'Dharmakāya (reality/truth body), Saṃbhogakāya (beatific/enjoyment body), Nirmāṇakāya (emanation body appearing in history)',
        'Dharmakāya (monastic community), Saṃbhogakāya (written sūtras), Nirmāṇakāya (bodhisattva vows)',
        'Dharmakāya (historical fleshly body), Saṃbhogakāya (reliquary stūpa), Nirmāṇakāya (eternal emptiness)',
        'Dharmakāya (mental aggregate), Saṃbhogakāya (physical form aggregate), Nirmāṇakāya (unconditioned space)',
      ],
      correctIndex: 0,
      correctExplanation:
        'Trikāya integrates ultimate reality/awakened truth (Dharmakāya), the luminous radiant body perceived by advanced Bodhisattvas in pure realms (Saṃbhogakāya), and compassionate historical manifestations like Śākyamuni (Nirmāṇakāya).',
      teachingTakeaway:
        'Keep the epistemic gradient clear: ordinary beings perceive Nirmāṇakāya; high-bhūmi Bodhisattvas perceive Saṃbhogakāya; Dharmakāya is ultimate reality beyond dualistic perception.',
      distractorAnalysis: {
        2: {
          trapName: 'Inversion of Dharmakāya & Nirmāṇakāya',
          whyTempting: 'Lists genuine Trikāya names in scrambled definitions.',
          refutation: 'Nirmāṇakāya is the manifested historical body; Dharmakāya is the unconditioned body of truth/dharma.',
        },
        1: {
          trapName: 'Triratna Conflation',
          whyTempting: 'Substitutes the Three Jewels (Buddha, Dharma, Saṃgha) concepts into Trikāya.',
          refutation: 'While Dharmakāya resonates with Dharma as truth, Trikāya classifies modes of Buddhahood rather than the Three Jewels.',
        },
        3: {
          trapName: 'Skandha-Category Mismatch',
          whyTempting: 'Connects body-words (kāya) to psychophysical aggregates.',
          refutation: 'Trikāya concerns buddhological dimensions of awakening, not ordinary five-skandha anatomy.',
        },
      },
    },
    {
      id: 'ppm-q-008',
      number: 8,
      tier: 'Intermediate',
      subfield: 'origins-historiography',
      topic: 'Gregory Schopen’s Cult of the Book',
      sourceAnchor: 'Aṣṭasāhasrikā Ch. 3–5; Schopen (1975)',
      stem: 'What primary textual evidence led Gregory Schopen to formulate his "cult of the book" hypothesis for early Mahāyāna?',
      options: [
        'Early Mahāyāna inscriptions record lay guilds purchasing copies of the Abhidharmakośa exclusively for public libraries.',
        'Archaeological excavations discovered dedicated Mahāyāna printing presses in Gandhāra dating to 150 BCE.',
        'Early Mahāyāna sūtras declare that any ground where a written Prajñāpāramitā or Lotus manuscript is kept becomes a sacred shrine (caitya) rivaling or surpassing relic stūpas.',
        'The Pāli Vinaya explicitly excommunicated any monk who possessed palm-leaf manuscripts.',
      ],
      correctIndex: 2,
      correctExplanation:
        'In texts such as the Aṣṭasāhasrikā, Saddharmapuṇḍarīka, and Vajracchedikā, the text itself is ritually homologized to a caitya—receiving flowers, incense, and circumambulation—yielding greater merit than worshipping bodily relics in stūpas.',
      teachingTakeaway:
        'The "cult of the book" is a textual pattern inside early Mahāyāna sūtras themselves—not an archaeological discovery of ancient libraries.',
      distractorAnalysis: {
        1: {
          trapName: 'Anachronistic Printing Technology',
          whyTempting: 'Woodblock printing did later surge with Buddhist texts in Tang China and Korea.',
          refutation: 'Woodblock printing appeared over half a millennium later in East Asia; early Indian sūtras were hand-copied on birch bark or palm leaf.',
        },
        3: {
          trapName: 'Fabricated Vinaya Ban',
          whyTempting: 'Reflects the true historical fact that early Buddhism was oral for centuries.',
          refutation: 'Writing down the Pāli Tipiṭaka itself occurred in Sri Lanka in the 1st century BCE; no Vinaya rule banned writing sūtras.',
        },
        0: {
          trapName: 'Chronological & School Error',
          whyTempting: 'Mentions Gandhāra/libraries and a real treatise.',
          refutation: 'Abhidharmakośa is a 4th–5th century Sarvāstivāda/Sautrāntika treatise, not an early Mahāyāna sūtra.',
        },
      },
    },
    {
      id: 'ppm-q-009',
      number: 9,
      tier: 'Intermediate',
      subfield: 'origins-historiography',
      topic: 'Critique of Hirakawa’s Stūpa Thesis',
      sourceAnchor: 'Ugraparipṛcchā Sūtra; Paul Harrison & Gregory Schopen',
      stem: 'Why have scholars such as Gregory Schopen, Paul Harrison, and Jan Nattier largely rejected Akira Hirakawa’s thesis that Mahāyāna originated among lay stūpa-worshippers outside the monastic saṃgha?',
      options: [
        'Early Mahāyāna sūtras unanimously command followers to destroy existing relic stūpas.',
        'Epigraphic records show stūpas were exclusively Hindu shrines until the Gupta period.',
        'Laypeople in ancient India were legally barred from visiting stūpas or donating to monasteries.',
        'Early Mahāyāna texts like the Ugraparipṛcchā actually display a conservative, monk-centered, often forest-ascetic ethos and even disparage stūpa-worship relative to teaching or copying sūtras.',
      ],
      correctIndex: 3,
      correctExplanation:
        'Close study of the earliest Chinese translations (e.g., Lokakṣema’s corpus, Ugraparipṛcchā) reveals that early Mahāyāna texts were largely authored by austere monks—many advocating wilderness dwelling—while Nikāya monks already participated heavily in stūpa cults.',
      teachingTakeaway:
        'Hirakawa rightly noticed stūpa devotion was widespread, but wrongly split stūpas (lay) from vihāras (monastic). Both monks and laity venerated stūpas, and Mahāyāna emerged largely from ascetic/literate monastics.',
      distractorAnalysis: {
        1: {
          trapName: 'False Archaeological Claim',
          whyTempting: 'Relates stūpas to pre-Buddhist tumuli.',
          refutation: 'Mauryan and Śuṅga-era stūpas (Sāñcī, Bhārhut) are unmistakably Buddhist and heavily patronized by Nikāya monastics and laity alike.',
        },
        2: {
          trapName: 'Inversion of Patronage History',
          whyTempting: 'Creates a sharp socio-legal barrier to explain conflict.',
          refutation: 'Inscriptions at Bhārhut and Sāñcī prove both lay donors and monks/nuns freely funded stūpa railings and gateways.',
        },
        0: {
          trapName: 'Iconoclastic Misreading of Book-Cult Rhetoric',
          whyTempting: 'Early Prajñāpāramitā asserts manuscript veneration generates *greater* merit than stūpa worship.',
          refutation: 'Claiming comparative superiority ("higher merit") is not commanding physical destruction of stūpas.',
        },
      },
    },
    {
      id: 'ppm-q-010',
      number: 10,
      tier: 'Intermediate',
      subfield: 'prajnaparamita-core',
      topic: 'Vajracchedikā Triadic Negation',
      sourceAnchor: 'Vajracchedikā Prajñāpāramitā Sūtra §§8, 13, 14',
      stem: 'In the Diamond Sūtra’s recurrent pattern—"What the Tathāgata taught as the perfection of wisdom, that is not the perfection of wisdom; therefore it is called the perfection of wisdom"—what does the middle negation deny?',
      options: [
        'That the perfection of wisdom has any practical benefit for moral conduct',
        'That "perfection of wisdom" corresponds to a fixed, self-existent entity (svabhāva) graspable as a conceptual object',
        'That Śākyamuni Buddha ever actually preached Prajñāpāramitā in India',
        'That Subhūti possessed sufficient meditation skill to understand the teaching',
      ],
      correctIndex: 1,
      correctExplanation:
        'The triadic formula negates essentialist reification ("X is not [an intrinsically real] X") so that the practitioner does not cling to the very label "perfection of wisdom," thereby validating its conventional pedagogical use.',
      teachingTakeaway:
        'Negation in the Diamond Sūtra targets metaphysical grasping (saṃjñā / grāha), never conventional ethical utility.',
      distractorAnalysis: {
        0: {
          trapName: 'Moral Antinomianism Trap',
          whyTempting: 'The Diamond Sūtra similarly says "generosity is not generosity," sounding dismissive of ethics.',
          refutation: 'Vajracchedikā §4 explicitly urges Bodhisattvas to practice generosity without abiding in marks (apratisṭhita-dāna).',
        },
        2: {
          trapName: 'Historicist Misattribution',
          whyTempting: 'Echoes modern historical skepticism about Mahāyāna authorship.',
          refutation: 'Inside the sūtra itself, the negation is ontological and linguistic, not an editorial confession of apocrypha.',
        },
        3: {
          trapName: 'Ad Hominem Reduction',
          whyTempting: 'Subhūti weeps in §14 out of awe at the teaching’s profundity.',
          refutation: 'Subhūti is praised in the sūtra as foremost among those dwelling in non-contention (araṇavihārin).',
        },
      },
    },
    {
      id: 'ppm-q-011',
      number: 11,
      tier: 'Intermediate',
      subfield: 'prajnaparamita-core',
      topic: 'Māyopama (Illusion-Like Dharmas)',
      sourceAnchor: 'Aṣṭasāhasrikā Ch. 1–2; Vajracchedikā §32',
      stem: 'When the Diamond Sūtra’s closing stanza compares all conditioned phenomena (saṃskṛta-dharma) to "a star at dawn, a bubble in a stream, a flash of lightning, a mirage, and a dream," what philosophical point is it making?',
      options: [
        'Phenomena do not exist in any sense whatsoever, so karmic consequences are illusory hallucinations that cannot cause suffering.',
        'The external material world was projected by an evil demiurge and must be escaped into an eternal dreamless realm.',
        'Phenomena appear vividly and function conventionally yet lack enduring, independent essence (svabhāva), dissolving any basis for clinging.',
        'Only unconditioned dharmas (asaṃskṛta) possess real intrinsic svabhāva, unlike conditioned bubbles.',
      ],
      correctIndex: 2,
      correctExplanation:
        'Illusion-similes (māyopama) illustrate deceptive appearance vs. actual mode of existence: a mirage or dream is undeniably experienced, yet lacks the solid independent essence our clinging projects onto it.',
      teachingTakeaway:
        'Māyopama critiques ontological solidity, not experiential occurrence—a mirage still appears, even though you cannot drink it.',
      distractorAnalysis: {
        0: {
          trapName: 'Karmic Nihilism Trap',
          whyTempting: '"Dream" and "illusion" in English imply "fake and inconsequential."',
          refutation: 'In Indian Mahāyāna, suffering inside a nightmare is still experienced as painful until awakening; karma remains efficacious conventionally.',
        },
        1: {
          trapName: 'Gnostic Demiurge Confusion',
          whyTempting: 'Equates māyā with a malevolent world-illusion.',
          refutation: 'Buddhism posits no creator demiurge; misconception arises from dependent ignorance (avidyā), not an external deceiver.',
        },
        3: {
          trapName: 'Incomplete Emptiness (Vaibhāṣika Fallback)',
          whyTempting: 'The verse specifically says saṃskṛta (conditioned) dharmas.',
          refutation: 'Elsewhere in Prajñāpāramitā (e.g., Aṣṭasāhasrikā Ch. 2), even nirvāṇa itself is declared illusion-like (māyopama) if reified!',
        },
      },
    },
    {
      id: 'ppm-q-012',
      number: 12,
      tier: 'Intermediate',
      subfield: 'bodhicitta-paramitas',
      topic: 'Two Truths of Bodhisattva Rescue',
      sourceAnchor: 'Vajracchedikā Prajñāpāramitā §3',
      stem: 'In Vajracchedikā §3, the Buddha declares that a Bodhisattva must vow to lead all classes of beings to complete nirvāṇa, "yet no being whatsoever has been led to nirvāṇa." How does the sūtra resolve this apparent paradox?',
      options: [
        'Because "being" (sattva) is a nominal construct lacking intrinsic selfhood, clinging to a "being" or "self" disqualifies one from being a true Bodhisattva.',
        'It teaches that beings are already physically inside parinirvāṇa, so helping them is redundant.',
        'It restricts Bodhisattva salvation solely to invisible gods rather than human beings.',
        'It admits the Bodhisattva ultimately fails in their vow because sentient beings are too stubborn.',
      ],
      correctIndex: 0,
      correctExplanation:
        'If a Bodhisattva retains notions of a self (ātman), being (sattva), life-principle (jīva), or person (pudgala), they are not a Bodhisattva; compassionate rescue operates without reifying separate ontological "beings."',
      teachingTakeaway:
        'Vajracchedikā §3 is the classic bridge between boundless compassion ("save everyone") and radical non-reification ("no fixed entity called a self exists").',
      distractorAnalysis: {
        3: {
          trapName: 'Pessimistic Literalism',
          whyTempting: '"No being has been led" sounds like zero success rate.',
          refutation: 'The phrase negates the reified ontological referent ("a substantial being"), not the efficacy of liberation from suffering.',
        },
        2: {
          trapName: 'Cosmological Restriction',
          whyTempting: 'The verse lists egg-born, womb-born, moisture-born, and miraculously born beings.',
          refutation: 'Those four birth-modes exhaust *all* sentient beings across Buddhist cosmology, excluding none.',
        },
        1: {
          trapName: 'Lazy Quietism ("Nothing to Do")',
          whyTempting: 'Anticipates distorted readings of "already enlightened."',
          refutation: 'The sūtra explicitly commands generating the resolve to liberate *all* beings—never counseling passivity.',
        },
      },
    },
    {
      id: 'ppm-q-013',
      number: 13,
      tier: 'Intermediate',
      subfield: 'bodhicitta-paramitas',
      topic: 'Threefold Purity in Generosity',
      sourceAnchor: 'Aṣṭasāhasrikā; Vajracchedikā §4; Pañcaviṃśatisāhasrikā',
      stem: 'What makes generosity (dāna) into genuine dāna-pāramitā according to early Prajñāpāramitā doctrine?',
      options: [
        'Threefold purity (tri-maṇḍala-pariśuddhi): not reifying giver, recipient, or gift as intrinsically existent',
        'Giving exclusively to fully ordained monks rather than impoverished laypeople',
        'Donating at least half of one’s household wealth while taking a public vow of poverty',
        'Dedicating the karmic merit strictly toward rebirth in Trāyastriṃśa heaven',
      ],
      correctIndex: 0,
      correctExplanation:
        'Ordinary generosity accumulates conditioned merit when framed by giver, recipient, and gift; wisdom-infused dāna-pāramitā relinquishes reification across all three spheres (tri-maṇḍala-pariśuddhi) and abides in signlessness.',
      teachingTakeaway:
        'It is the *cognitive posture* (non-abiding emptiness) rather than the *monetary size* of the gift that transforms dāna into dāna-pāramitā.',
      distractorAnalysis: {
        1: {
          trapName: 'Field-of-Merit Narrowing',
          whyTempting: 'Classical Nikāya texts emphasize monks as the supreme field of merit (puṇyakṣetra).',
          refutation: 'Prajñāpāramitā shifts the criterion of pāramitā from the recipient’s status to the non-abiding wisdom of the act.',
        },
        2: {
          trapName: 'Quantitative Asceticism',
          whyTempting: 'Jātaka tales dramatize Bodhisattvas giving away kingdoms or limbs.',
          refutation: 'Without emptiness, giving away a kingdom still remains mundane generosity (laukika-dāna) rather than pāramitā.',
        },
        3: {
          trapName: 'Saṃsāric Merit-Banking',
          whyTempting: 'Vajracchedikā §4 contrasts giving without abiding in signs with seeking heavenly reward.',
          refutation: 'Seeking heavenly rebirth is explicitly what non-abiding dāna transcends.',
        },
      },
    },
    {
      id: 'ppm-q-014',
      number: 14,
      tier: 'Intermediate',
      subfield: 'lotus-ekayana-upaya',
      topic: 'Stūpa of Prabhūtaratna',
      sourceAnchor: 'Saddharmapuṇḍarīka Sūtra, Ch. 11 (Stūpasaṃdarśana)',
      stem: 'In Chapter 11 of the Lotus Sūtra, the past Buddha Prabhūtaratna appears inside an airborne jeweled stūpa and shares his seat with Śākyamuni. What doctrinal point does this cosmic tableau enforce?',
      options: [
        'Bodily relics of dead Buddhas are spiritually superior to living Dharma preaching.',
        'Śākyamuni must step down and hand leadership of the saṃgha to Prabhūtaratna.',
        'A Buddha’s awakening is not extinguished at parinirvāṇa; all Buddhas share the same Ekayāna truth across past and present.',
        'Only airborne meditation creates valid miraculous relics.',
      ],
      correctIndex: 2,
      correctExplanation:
        'Prabhūtaratna—supposedly long entered into parinirvāṇa—manifests specifically to bear witness to the Lotus Sūtra and invites Śākyamuni to sit beside him inside the stūpa, prefiguring Ch. 16’s revelation that Buddhas are not annihilated at death.',
      teachingTakeaway:
        'Remember this iconic "Two Buddhas seated side by side" scene: it is the dramatic link between Ch. 2’s Ekayāna and Ch. 16’s eternal/immeasurable Tathāgata lifespan.',
      distractorAnalysis: {
        0: {
          trapName: 'Pure Relic-Superiority Misreading',
          whyTempting: 'A giant jeweled stūpa dominates the scene.',
          refutation: 'Prabhūtaratna vowed his stūpa would appear specifically wherever the *Lotus Sūtra is preached*, subordinating the stūpa to the Dharma.',
        },
        1: {
          trapName: 'Succession Crisis Fantasy',
          whyTempting: 'Two kings on one throne usually signals abdication.',
          refutation: 'Sharing the seat symbolizes non-dual continuity and shared authority of all Buddhas in Ekayāna.',
        },
        3: {
          trapName: 'Siddhi-Fixation',
          whyTempting: 'Focuses on the miraculous levitation.',
          refutation: 'Supernormal display in the Lotus always functions as a visual signifier of a buddhological doctrine.',
        },
      },
    },
    {
      id: 'ppm-q-015',
      number: 15,
      tier: 'Intermediate',
      subfield: 'lotus-ekayana-upaya',
      topic: 'The Parable of the Conjured City',
      sourceAnchor: 'Saddharmapuṇḍarīka Sūtra, Ch. 7 (Pūrvayoga)',
      stem: 'How does the Parable of the Conjured City (Chapter 7 of the Lotus Sūtra) characterize the nirvāṇa attained by Śrāvaka Arhats?',
      options: [
        'As an illusory trap created by Māra to prevent monks from reaching heaven',
        'As a real and compassionate mid-journey rest stop conjured by the guide so exhausted travelers can catch their breath before continuing to the Place of Jewels',
        'As a permanent final destination equal to Buddhahood in every respect',
        'As a failed state requiring forced rebirth in hell to restart the path',
      ],
      correctIndex: 1,
      correctExplanation:
        'The wise guide conjures a phantom city halfway across a treacherous 500-yojana wilderness so weary travelers don’t turn back; once rested, he dissolves the city and tells them the real treasure (omniscience/Buddhahood) lies just ahead.',
      teachingTakeaway:
        'Notice the pastoral warmth of the Conjured City: arhatship isn’t mocked as evil; it is honored as essential rest without being the journey’s end.',
      distractorAnalysis: {
        0: {
          trapName: 'Māra-Demonization Error',
          whyTempting: '"Phantom/conjured city" sounds sinister in English.',
          refutation: 'In the parable, the *wise guide himself* (representing the Buddha) creates the city out of compassion.',
        },
        2: {
          trapName: 'Equivalence Collapse',
          whyTempting: 'Preserves early Nikāya parity between arhat and Buddha nirvāṇa.',
          refutation: 'The entire chapter explicitly distinguishes the rest stop (Śrāvaka cessation) from the Place of Jewels (sarvajñatā / Buddhahood).',
        },
        3: {
          trapName: 'Punitive Rebirth Fabrication',
          whyTempting: 'Dramatizes departure from quiescence.',
          refutation: 'Arhats are gently awakened and given prophecy (vyākaraṇa) to advance toward Buddhahood, never punished.',
        },
      },
    },
    {
      id: 'ppm-q-016',
      number: 16,
      tier: 'Intermediate',
      subfield: 'vimalakirti-advaya',
      topic: 'Goddess and Śāriputra Debate',
      sourceAnchor: 'Vimalakīrtinirdeśa Sūtra, Ch. 7',
      stem: 'When the Goddess in Vimalakīrti’s room magically swaps bodies with Śāriputra after he asks why she does not transform out of her female form, what philosophical point is demonstrated?',
      options: [
        'Female rebirth is karmically superior to male rebirth for achieving arhatship.',
        'Śāriputra secretly wished to become a celestial deity.',
        'Magic spells are a higher pramāṇa (means of knowledge) than philosophical debate.',
        'Both "maleness" and "femaleness" are empty, illusion-like conventional marks lacking intrinsic essence (svabhāva), so gendered obstacles to Buddhahood do not exist.',
      ],
      correctIndex: 3,
      correctExplanation:
        'When Śāriputra cannot even find an intrinsic "female nature" inside his newly female body (nor a "male nature" he lost), the Goddess exposes gendered essentialism as an empty conceptual superimposition (parikalpa).',
      teachingTakeaway:
        'Contrast this with sūtras that still require a woman to change into a male body before awakening (even Lotus Ch. 12 Nāga Princess does a rapid sex change): Vimalakīrti’s Goddess blows up the premise of fixed gender essence altogether.',
      distractorAnalysis: {
        0: {
          trapName: 'Reversed Essentialism',
          whyTempting: 'The Goddess defeats Śāriputra, tempting readers to declare female essence superior.',
          refutation: 'Swapping bodies proves *neither* male nor female has an innate essence—not that female is a superior essence.',
        },
        2: {
          trapName: 'Miracle-Over-Reason Trap',
          whyTempting: 'A magical transformation settles the exchange.',
          refutation: 'The miracle serves as an empirical *argument* illustrating Prajñāpāramitā emptiness ("all dharmas have no fixed nature").',
        },
        1: {
          trapName: 'Psychological Projection',
          whyTempting: 'Replaces doctrinal critique with personal motive.',
          refutation: 'Śāriputra asks the question out of conventional doctrinal assumptions regarding the 32 marks / five obstacles.',
        },
      },
    },
    {
      id: 'ppm-q-017',
      number: 17,
      tier: 'Intermediate',
      subfield: 'avatamsaka-interpenetration',
      topic: 'Sudhana’s 53 Teachers in Gaṇḍavyūha',
      sourceAnchor: 'Gaṇḍavyūha Sūtra (Final book of Avataṃsaka)',
      stem: 'In the Gaṇḍavyūha Sūtra, why is the young pilgrim Sudhana guided by Mañjuśrī to seek instruction from fifty-three diverse kalyāṇamitras (good friends)—including a ship’s captain, a courtesan, a child, and a king—rather than a single monastic master?',
      options: [
        'Because each teacher taught a mutually contradictory religion that Sudhana had to refute',
        'To prove that monastic teachers had completely lost the Dharma by the time the sūtra was written',
        'To enact Dharmadhātu interpenetration soteriologically: awakening expresses itself across every station of life, and each teacher embodies a unique facet of the infinite path',
        'To establish a mandatory secular curriculum before entering tantric initiation',
      ],
      correctIndex: 2,
      correctExplanation:
        'Each kalyāṇamitra confesses knowing only one "gate of liberation" (vimokṣa-mukha) and sends Sudhana onward—illustrating that ultimate truth (dharmadhātu) pervades ordinary society and exceeds any single role or perspective.',
      teachingTakeaway:
        'Notice that Sudhana’s teachers include monks, nuns, laywomen, boys, non-Buddhists, and kings—modeling radical epistemic humility ("I know only this one gate").',
      distractorAnalysis: {
        1: {
          trapName: 'Anti-Monastic Misreading',
          whyTempting: 'Prominence of lay and unexpected teachers seems to sideline monks.',
          refutation: 'Sudhana’s pilgrimage *starts* with monks (Meghaśrī, Sāgaramegha) and includes monastic masters alongside laypeople.',
        },
        0: {
          trapName: 'Doxographical Polemic Trap',
          whyTempting: 'Mistakes diversity of teachers for debate-targets.',
          refutation: 'Each kalyāṇamitra is venerated as a true Bodhisattva guide, never refuted.',
        },
        3: {
          trapName: 'Anachronistic Tantric Projection',
          whyTempting: 'Includes transgressive-looking teachers (like King Anala’s fierce illusions or Vasumitrā).',
          refutation: 'The Gaṇḍavyūha belongs to early-to-middle Mahāyāna Avataṃsaka literature predating mature Vajrayāna initiation lineages.',
        },
      },
    },
    {
      id: 'ppm-q-018',
      number: 18,
      tier: 'Intermediate',
      subfield: 'pure-land-trikaya',
      topic: 'Dharmākara’s 48 Vows & Pure Land Causality',
      sourceAnchor: 'Larger Sukhāvatīvyūha Sūtra (T360)',
      stem: 'In the Larger Sukhāvatīvyūha Sūtra, how is the existence of Amitābha’s pure land Sukhāvatī explained within Buddhist causal doctrine?',
      options: [
        'Sukhāvatī is the karmic and merit-ripening (vipāka) of the Bodhisattva Dharmākara’s forty-eight vows fulfilled across countless aeons of pāramitā practice.',
        'Amitābha created Sukhāvatī ex nihilo as an eternal omnipotent creator god before time began.',
        'Sukhāvatī is an unconditioned asaṃskṛta-dharma identical with space (ākāśa) that has no causal origin.',
        'Sukhāvatī exists purely as a geographic region west of Gandhāra discovered by Silk Road travelers.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Buddhism rejects ex nihilo creation; Amitābha was once an aspirant monk named Dharmākara who surveyed countless Buddha-lands, formulated 48 specific vows (praṇidhāna), and cultivated immeasurable merit over aeons so that his awakened field manifests these optimal conditions.',
      teachingTakeaway:
        'Pure Land cosmology remains strictly faithful to karma and pratītyasamutpāda: even Amitābha’s paradise is the fruit of bodhisattva vows and practice.',
      distractorAnalysis: {
        1: {
          trapName: 'Theistic Creator Projection',
          whyTempting: 'Amitābha’s immense power and grace look superficially like creator-god theology.',
          refutation: 'Dharmākara takes vows *before* a previous Buddha (Lokeśvararāja), confirming an ongoing causal continuum without a First Cause.',
        },
        2: {
          trapName: 'Asaṃskṛta Confusion',
          whyTempting: 'Some later East Asian thinkers assimilate Pure Land to Dharmakāya/nirvāṇa.',
          refutation: 'In the early Sukhāvatīvyūha narrative itself, Sukhāvatī is causally produced by Dharmākara’s praṇidhāna and kuśalamūla (wholesome roots).',
        },
        3: {
          trapName: 'Euhemerist Geography Error',
          whyTempting: 'Sukhāvatī is located "to the west" (paścimāyāṃ diśi).',
          refutation: 'The sūtra locates it "a hundred thousand koṭis of Buddha-fields to the west"—cosmic soteriological space, not Bactria.',
        },
      },
    },
    {
      id: 'ppm-q-019',
      number: 19,
      tier: 'Advanced',
      subfield: 'origins-historiography',
      topic: 'Epigraphic Silence vs. Literary Evidence',
      sourceAnchor: 'Gregory Schopen, "Mahāyāna in Indian Inscriptions" (1979)',
      stem: 'What striking discrepancy did Gregory Schopen document between Chinese translations of early Mahāyāna sūtras and Indian archaeological/epigraphic records?',
      options: [
        'Inscriptions in India exclusively record laywomen funding Mahāyāna sūtras, with zero monastic donors.',
        'Indian inscriptions mention Mahāyāna already in Aśoka’s 3rd-century BCE edicts, whereas Chinese translations began only in the 8th century CE.',
        'No Indian inscription ever uses Mahāyāna terminology prior to the Muslim conquests of the 12th century.',
        'Although Mahāyāna sūtras were already translated into Chinese by the late 2nd century CE (e.g., Lokakṣema, 179 CE), unmistakably Mahāyāna donative inscriptions in India only appear around the 4th–5th century CE.',
      ],
      correctIndex: 3,
      correctExplanation:
        'Lokakṣema translated the Aṣṭasāhasrikā, Pratyutpanna Samādhi, and other Mahāyāna texts in Luoyang by ~179 CE, proving Indian composition earlier—yet distinctively Mahāyāna inscriptions (such as the formula "śākyabhikṣu" and dedicating merit to all beings’ supreme awakening) do not surface in India until the Gupta era (4th–5th c. CE).',
      teachingTakeaway:
        'This "epigraphic lag" proves early Mahāyāna remained a minority movement (or lacked separate institutional branding) inside Nikāya monasteries for centuries.',
      distractorAnalysis: {
        1: {
          trapName: 'Reversed Chronology',
          whyTempting: 'Aśoka’s Bhabra edict mentions suttas, leading some to project Mahāyāna back to Mauryan times.',
          refutation: 'Aśoka’s inscriptions name early Nikāya/Āgama texts; Chinese translation began in the 2nd century CE, centuries before Indian Mahāyāna epigraphy.',
        },
        0: {
          trapName: 'Lay-Donor Stereotype',
          whyTempting: 'Fits the old "lay Mahāyāna" assumption.',
          refutation: 'Schopen showed that once Mahāyāna inscriptions appear, over 70% of donors identify themselves as ordained monks and nuns (śākyabhikṣu / śākyabhikṣuṇī)!',
        },
        2: {
          trapName: 'Excessive Late-Dating',
          whyTempting: 'Exaggerates the absence of early evidence.',
          refutation: 'Gupta and Pāla periods yield hundreds of Mahāyāna votive inscriptions across Mathurā, Ajantā, Sārnāth, and Nālandā.',
        },
      },
    },
    {
      id: 'ppm-q-020',
      number: 20,
      tier: 'Advanced',
      subfield: 'prajnaparamita-core',
      topic: 'Rāhulabhadra’s Hymn & Prajñāpāramitā Epithets',
      sourceAnchor: 'Aṣṭasāhasrikā Ch. 7, 12; Ratnaguṇasaṃcayagāthā',
      stem: 'Why do early Prajñāpāramitā sūtras call the Perfection of Wisdom "the mother of all Buddhas" (buddhamātā)?',
      options: [
        'Because Prajñāpāramitā was originally a Hindu fertility goddess absorbed into Gandhāran Buddhism',
        'Because non-abiding insight into emptiness (dharma-nairātmya) is the indispensable generative cause without which no Bodhisattva can ripen the other five pāramitās into Buddhahood',
        'Because Śākyamuni’s biological mother Māyādevī composed the Aṣṭasāhasrikā in Tuṣita heaven',
        'Because women alone were initially permitted to memorize the 8,000-line recension',
      ],
      correctIndex: 1,
      correctExplanation:
        'In the Aṣṭasāhasrikā, the five other perfections are likened to blind travelers who cannot reach the city of omniscience without prajñāpāramitā as their sighted guide; thus wisdom births all Tathāgatas (buddhamātā).',
      teachingTakeaway:
        'Iconographic personification of Prajñāpāramitā as a goddess came *after*—not before—the philosophical metaphor of wisdom as "mother of Buddhas."',
      distractorAnalysis: {
        0: {
          trapName: 'Reverse Iconographic Genealogy',
          whyTempting: 'Later Tantric and Pāla art depicts Prajñāpāramitā as a four-armed golden goddess.',
          refutation: 'Early texts like the Aṣṭasāhasrikā treat "mother" metaphorically; iconographic deification emerged centuries later.',
        },
        2: {
          trapName: 'Māyādevī Conflation',
          whyTempting: 'Shares the "mother of Buddha" epithet.',
          refutation: 'Māyādevī is the historical birth-mother; Prajñāpāramitā is the *dharmic* mother of all Buddhas past, present, and future.',
        },
        3: {
          trapName: 'Gender-Exclusive Myth',
          whyTempting: 'Links grammatical gender of *prajñā* (feminine) with audience.',
          refutation: 'Subhūti and Śāriputra are the primary interlocutors in the Aṣṭasāhasrikā, not an exclusively female circle.',
        },
      },
    },
    {
      id: 'ppm-q-021',
      number: 21,
      tier: 'Advanced',
      subfield: 'bodhicitta-paramitas',
      topic: 'Three Modes of Omniscience',
      sourceAnchor: 'Pañcaviṃśatisāhasrikā; Abhisamayālaṃkāra synthesis',
      stem: 'In large Prajñāpāramitā sūtras (such as the Pañcaviṃśatisāhasrikā), how is the Bodhisattva’s cognitive attainment contrasted with that of Śrāvakas regarding knowledge of all aspects?',
      options: [
        'Śrāvakas attain total cosmic omniscience (sarvākārajñatā) immediately upon stream-entry, whereas Bodhisattvas wait until the tenth bhūmi.',
        'Śrāvakas and Pratyekabuddhas seek knowledge of all general emptiness/impermanence (sarvajñatā in this specific schema), whereas Bodhisattvas cultivate path-knowledge (mārgajñatā) culminating in a Buddha’s knowledge of all modes/aspects (sarvākārajñatā).',
        'Bodhisattvas reject all forms of knowledge (jñāna) as incompatible with faith.',
        'Only Pratyekabuddhas can know the emptiness of dharmas, while Buddhas know only physical geography.',
      ],
      correctIndex: 1,
      correctExplanation:
        'The Pañcaviṃśatisāhasrikā (systematized later in the Abhisamayālaṃkāra) distinguishes three levels of knowledge: sarvajñatā (knowledge of bases/skandhas shared with Śrāvakas), mārgākārajñatā (Bodhisattva mastery of all paths to help diverse beings), and sarvākārajñatā (Buddha’s non-dual knowledge of all aspects simultaneously).',
      teachingTakeaway:
        'Watch terminology carefully: in the 25,000-line Prajñāpāramitā, *sarvajñatā* can specifically denote the Śrāvaka scope (knowing the aggregates/truths), while *sarvākārajñatā* names full Buddhahood!',
      distractorAnalysis: {
        0: {
          trapName: 'Inverted Attainment Scope',
          whyTempting: 'Uses the true technical term *sarvākārajñatā*.',
          refutation: 'Stream-enterers destroy the first three fetters; *sarvākārajñatā* belongs exclusively to complete Buddhahood.',
        },
        2: {
          trapName: 'Anti-Epistemic Fideism',
          whyTempting: 'Confuses Prajñāpāramitā’s critique of *conceptual grasping* with rejecting awakened cognition.',
          refutation: 'Prajñāpāramitā culminates in *sarvākārajñatā*—transcendent cognitive clarity—not irrational blind faith.',
        },
        3: {
          trapName: 'Absurd Competence Split',
          whyTempting: 'Plays on the category of Pratyekabuddhas.',
          refutation: 'Pratyekabuddhas awaken independently without founding a saṃgha, not by monopolizing dharma-emptiness.',
        },
      },
    },
    {
      id: 'ppm-q-022',
      number: 22,
      tier: 'Advanced',
      subfield: 'bodhicitta-paramitas',
      topic: 'Irreversibility (Avaivartika) & The Eighth Bhūmi',
      sourceAnchor: 'Daśabhūmika Sūtra (Avataṃsaka); Aṣṭasāhasrikā Ch. 17',
      stem: 'In the ten-bhūmi schema of the Daśabhūmika Sūtra, what decisive transition occurs at the eighth stage, Acalā ("The Immovable")?',
      options: [
        'The Bodhisattva first generates relative bodhicitta and enters the monastic novitiate.',
        'The Bodhisattva finally learns the six pāramitās after mastering tantric alchemy in stages 1–7.',
        'The Bodhisattva abandons compassion toward hell-beings to enter private parinirvāṇa.',
        'Having realized non-arising dharmas (anutpattika-dharma-kṣānti), the Bodhisattva becomes irreversible (avaivartika), acting spontaneously without deliberate mental effort (anābhoga).',
      ],
      correctIndex: 3,
      correctExplanation:
        'Stages 1–7 (culminating in Dūraṃgamā) still involve deliberate, effortful striving (sābhoga). Entering the 8th bhūmi (Acalā), full realization of anutpattika-dharma-kṣānti renders compassionate wisdom spontaneous, effortless (anābhoga), and irreversible.',
      teachingTakeaway:
        'Keep the three major thresholds of the Daśabhūmika clear: 1st bhūmi (Pramuditā: direct insight into emptiness), 8th bhūmi (Acalā: effortless irreversibility), 10th bhūmi (Dharmameghā: consecration for Buddhahood).',
      distractorAnalysis: {
        0: {
          trapName: 'First-Step Confusion',
          whyTempting: 'Bodhicitta does mark the entry to the path.',
          refutation: 'Generating bodhicitta occurs *before* the 1st bhūmi (Pramuditā), not at the 8th.',
        },
        2: {
          trapName: 'Śrāvaka-Retreat Trap',
          whyTempting: 'At the 8th bhūmi, Buddhas actually have to *rouse* the Bodhisattva from peaceful absorption so they remember their original vows!',
          refutation: 'Buddhas remind the 8th-bhūmi Bodhisattva of their vows precisely *so they do not* rest in quiet cessation—they never abandon beings.',
        },
        1: {
          trapName: 'Reversed Pāramitā Order',
          whyTempting: 'Puts tantra before pāramitās.',
          refutation: 'The Daśabhūmika pairs bhūmis 1–6 with the first six pāramitās and bhūmis 7–10 with upāya, praṇidhāna, bala, and jñāna.',
        },
      },
    },
    {
      id: 'ppm-q-023',
      number: 23,
      tier: 'Advanced',
      subfield: 'lotus-ekayana-upaya',
      topic: 'Chapter 16: Lifespan of the Tathāgata',
      sourceAnchor: 'Saddharmapuṇḍarīka Sūtra, Ch. 16 (Tathāgatāyuṣpramāṇa)',
      stem: 'In Chapter 16 of the Lotus Sūtra, why does Śākyamuni declare that his apparent attainment of awakening under the Bodhi tree in Gayā and his impending parinirvāṇa were both skillful displays?',
      options: [
        'To reveal that he actually attained awakening countless aeons ago and continues guiding beings, manifesting apparent extinction (like the physician feigning death) only so disciples do not grow complacent.',
        'To confess that historical accounts of Siddhārtha Gautama were completely fabricated by later kings.',
        'To prove that death is an illusion and physical bodies live forever if one recites the Lotus title.',
        'To argue that historical time runs backward inside Pure Land realms.',
      ],
      correctIndex: 0,
      correctExplanation:
        'In the Parable of the Skilled Physician, a doctor leaves and sends word of his own death so his poisoned sons—who refused medicine while he stood nearby—are shocked into taking the antidote. Likewise, the Tathāgata’s parinirvāṇa is upāya cultivating urgency.',
      teachingTakeaway:
        'Chapter 16 transforms the historical biography of Śākyamuni into an ongoing cosmic manifestation—while carefully noting that his longevity is still conditioned/symbolic of awakened presence, not eternal creator-substance.',
      distractorAnalysis: {
        1: {
          trapName: 'Modern Historicist Anachronism',
          whyTempting: 'Sounds like a modern historian questioning biography.',
          refutation: 'The sūtra affirms Śākyamuni’s historical appearance as real *upāya* manifestation, not as fraudulent fiction.',
        },
        2: {
          trapName: 'Biological Immortality Literalism',
          whyTempting: '"Immeasurable lifespan" sounds like physical immortality of flesh.',
          refutation: 'The sūtra explicitly explains that the physical body *appears* to pass into parinirvāṇa as upāya; it is not claiming the 80-year fleshly corpse stays physically alive in India.',
        },
        3: {
          trapName: 'Time-Reversal Fabrication',
          whyTempting: 'Plays on cosmic temporal expansion.',
          refutation: 'The text invokes vast spans of forward-moving kalpas ("dust motes of crushed world-systems"), never backward time.',
        },
      },
    },
    {
      id: 'ppm-q-024',
      number: 24,
      tier: 'Advanced',
      subfield: 'vimalakirti-advaya',
      topic: 'Defilements as Seeds of Buddhahood',
      sourceAnchor: 'Vimalakīrtinirdeśa Sūtra, Ch. 7–8 (Tathāgatagotra)',
      stem: 'What does Vimalakīrti mean in Chapter 8 when he declares that all the sixty-two wrong views and emotional defilements (kleśas) are the "family/seed of the Tathāgata" (tathāgatagotra)?',
      options: [
        'Bodhisattvas should deliberately indulge in hatred and greed because indulgence produces instant enlightenment.',
        'Only individuals born into wealthy royal families possess the seed of Buddhahood.',
        'Just as a lotus cannot grow on dry high ground but only in deep mud, great compassion and awakening arise only within the conditioned mire of saṃsāra rather than in sterile, unconditioned withdrawal.',
        'Wrong views are literally identical with right view, so philosophical analysis is pointless.',
      ],
      correctIndex: 2,
      correctExplanation:
        'Vimalakīrti uses the lotus-in-mud analogy: someone already sunk in the quiescent abyss of the unconditioned (as Arhats were accused of doing) cannot cultivate the Bodhisattva mind; awakening transforms saṃsāric affliction from within rather than fleeing to dry ground.',
      teachingTakeaway:
        'Crucial guard against antinomianism: the mud *nourishes* the lotus when wisdom transforms it—you don’t worship the mud as the flower.',
      distractorAnalysis: {
        0: {
          trapName: 'Antinomian License Trap',
          whyTempting: 'Equating kleśas with the seed of awakening sounds like "sin boldly to awaken."',
          refutation: 'The mud analogy emphasizes *compassionate engagement* in a defiled world, not abandoning śīla or indulging craving.',
        },
        3: {
          trapName: 'Epistemic Indifference',
          whyTempting: 'Collapses conventional right vs. wrong views.',
          refutation: 'Wrong views remain obstacles unless penetrated by non-dual wisdom.',
        },
        1: {
          trapName: 'Caste/Class Reduction of Gotra',
          whyTempting: 'Sanskrit *gotra* ordinarily means clan or family lineage.',
          refutation: 'Vimalakīrti subverts biological or elite gotra by locating the Buddha-lineage inside universal saṃsāric condition.',
        },
      },
    },
    {
      id: 'ppm-q-025',
      number: 25,
      tier: 'Advanced',
      subfield: 'avatamsaka-interpenetration',
      topic: 'Vairocana Tower & Sāgaramudrā Samādhi',
      sourceAnchor: 'Gaṇḍavyūha Sūtra; Avataṃsaka Sūtra',
      stem: 'Inside Maitreya’s vast Vairocana Tower at the climax of the Gaṇḍavyūha Sūtra, what phenomenon does Sudhana witness regarding spatial containment?',
      options: [
        'A throne occupied exclusively by Śrāvakas who refuse entry to lay Bodhisattvas.',
        'Each individual room inside the tower completely vanishes once he steps through the threshold.',
        'A giant ledger book listing the fixed atomic weights of all 75 Vaibhāṣika dharmas.',
        'Inside the single tower are countless other towers, and inside every speck and ornament of each tower appear all other towers and Sudhana’s entire cosmic career without crowding or mutual obstruction.',
      ],
      correctIndex: 3,
      correctExplanation:
        'When Maitreya snaps his fingers and opens the Vairocana-vyūhālaṃkāra-garbha tower, Sudhana beholds infinite spatial and temporal mutual containment—every jewel, pillar, and tower mirrors all others without losing distinct identity—symbolizing the dharmadhātu.',
      teachingTakeaway:
        'Note the double closure: when Maitreya snaps his fingers again, the vision dissolves back into ordinary space—showing that cosmic interpenetration is not a separate physical building, and Sudhana must return to Mañjuśrī and Samantabhadra’s active practice.',
      distractorAnalysis: {
        1: {
          trapName: 'Monistic Erasure Error',
          whyTempting: 'Mistakes non-duality for the disappearance of distinct objects.',
          refutation: 'The Gaṇḍavyūha dwells obsessively on crystal-clear, hyper-detailed distinctions inside total mutual containment.',
        },
        2: {
          trapName: 'Abhidharma Atomism Transfer',
          whyTempting: 'Uses real Indian Buddhist terminology.',
          refutation: 'Vaibhāṣika impenetrability (sapratighatva) is the exact opposite of Avataṃsaka non-obstruction (apratigha / wu’ai).',
        },
        0: {
          trapName: 'Exclusionary Inversion',
          whyTempting: 'Plays on monastic-lay tensions.',
          refutation: 'Sudhana is a young lay merchant’s son warmly welcomed by Maitreya inside the tower.',
        },
      },
    },
    {
      id: 'ppm-q-026',
      number: 26,
      tier: 'Advanced',
      subfield: 'pure-land-trikaya',
      topic: 'Pratyutpanna Samādhi & Visionary Empty Realism',
      sourceAnchor: 'Pratyutpannabuddhasaṃmukhāvasthitasamādhi Sūtra (T418)',
      stem: 'How does the early Pratyutpanna Samādhi Sūtra—one of the earliest dated Mahāyāna texts (translated 179 CE)—reconcile meditative visualization of Amitābha with Prajñāpāramitā emptiness?',
      options: [
        'It insists Amitābha is a purely external solid substance unrelated to the meditator’s mind.',
        'After visualizing Amitābha face-to-face for seven days, the practitioner realizes the Buddha seen is like a dream-reflection—arising from mind itself and empty of intrinsic essence—demonstrating non-duality of visualization and emptiness.',
        'It forbids all visualization of Buddhas as violations of the second precept.',
        'It claims visualization gives immortality only if performed inside a physical Sukhāvatī temple in Mathurā.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Remarkably, this 2nd-century text integrates Amitābha-visualization (buddhānusmṛti) directly with śūnyatā: seeing Amitābha directly as in a dream teaches the meditator that "whatever I see is mind-made and lacks svabhāva," dissolving both naive realism and dry abstraction.',
      teachingTakeaway:
        'This text demolishes the textbook stereotype that "Pure Land faith" and "Prajñāpāramitā emptiness" were originally opposed camps.',
      distractorAnalysis: {
        0: {
          trapName: 'Naive Dualistic Realism',
          whyTempting: 'The title literally means "standing face-to-face with the Buddhas of the present."',
          refutation: 'Ch. 3 explicitly qualifies the vision: "the Buddhas do not come from anywhere, nor do I go anywhere; all is mind-manifested."',
        },
        2: {
          trapName: 'Iconoclastic Prohibition Error',
          whyTempting: 'Echoes Vajracchedikā §26 ("whoever sees me in form sees wrongly").',
          refutation: 'Pratyutpanna *prescribes* structured visualization as the very medium to realize emptiness.',
        },
        3: {
          trapName: 'Spatial Localization Error',
          whyTempting: 'Links early devotional practice to Mathurā art history.',
          refutation: 'The sūtra specifies practicing in seclusion anywhere, without requiring any specific shrine.',
        },
      },
    },
    {
      id: 'ppm-q-027',
      number: 27,
      tier: 'Expert',
      subfield: 'origins-historiography',
      topic: 'Forest-Hermit vs. Urban-Monastery Tension',
      sourceAnchor: 'Rāṣṭrapālaparipṛcchā Sūtra; Ugraparipṛcchā Sūtra (Nattier, Boucher)',
      stem: 'What sociological insight do Daniel Boucher and Jan Nattier extract from the fierce polemics in the Rāṣṭrapālaparipṛcchā and Ugraparipṛcchā Sūtras?',
      options: [
        'Early Mahāyānists were wealthy urban intellectuals mocking austere forest-dwelling monks as anti-social extremists.',
        'Both texts were written by Jain ascetics attempting to convert Buddhist laity.',
        'An austere ascetic faction within monasteries—committed to wilderness living (āraṇyaka) and strict detachment—attacked settled, comfortable town-monks who despised their new Bodhisattva texts.',
        'Early Mahāyāna prohibited monks from reading or copying manuscripts in forest hermitages.',
      ],
      correctIndex: 2,
      correctExplanation:
        'Boucher (on Rāṣṭrapālaparipṛcchā) and Nattier (on Ugraparipṛcchā) show conservative, ascetic monks praising forest austerity and criticizing worldly, settled monastic elites—explaining why early Mahāyāna texts repeatedly anticipate hostility and slander from fellow monks.',
      teachingTakeaway:
        'Reverses the common bias: far from "relaxing the rules," early Mahāyāna texts often demanded *harsher* discipline than comfortable institutional monasteries!',
      distractorAnalysis: {
        0: {
          trapName: 'Inverted Polemical Direction',
          whyTempting: 'Modern readers associate Mahāyāna with lay-friendly urban universalism.',
          refutation: 'Ugraparipṛcchā literally tells the lay householder Ugra that supreme perfection requires leaving home for the forest.',
        },
        1: {
          trapName: 'Inter-Religious Misattribution',
          whyTempting: 'Severe asceticism recalls Jainism.',
          refutation: 'Both texts are unmistakably Buddhist Ratnakūṭa Mahāyāna sūtras advocating the Bodhisattva path.',
        },
        3: {
          trapName: 'False Anti-Literacy Claim',
          whyTempting: 'Assumes forest hermits must be illiterate.',
          refutation: 'Early forest-oriented Mahāyāna monks combined ascetic retreat with intense scriptural composition and preservation.',
        },
      },
    },
    {
      id: 'ppm-q-028',
      number: 28,
      tier: 'Expert',
      subfield: 'prajnaparamita-core',
      topic: 'Heart Sūtra Textual History Debate',
      sourceAnchor: 'Prajñāpāramitāhṛdaya (Jan Nattier, 1992; Pañcaviṃśatisāhasrikā)',
      stem: 'What significant philological finding did Jan Nattier advance regarding the textual origin of the Heart Sūtra (Prajñāpāramitāhṛdaya)?',
      options: [
        'The shorter Heart Sūtra appears to have been compiled in China (drawing verbatim from Kumārajīva’s Chinese translation of the Pañcaviṃśatisāhasrikā) and subsequently translated back into Sanskrit.',
        'The Heart Sūtra was engraved in Pāli on gold plates by King Aśoka at Lumbinī.',
        'Xuanzang forged the mantra gate gate pāragate out of Persian Zoroastrian hymns.',
        'The longer recension predates the Aṣṭasāhasrikā by at least three hundred years.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Comparing Kumārajīva’s Da pin bore boluomi jing (T223) with Xuanzang’s Chinese Heart Sūtra and extant Sanskrit manuscripts, Nattier argued persuasively that the core passage of the Heart Sūtra reflects Kumārajīva’s Chinese idiom translated back into Sanskrit (though scholars continue debating exact Sanskrit/Chinese nuances).',
      teachingTakeaway:
        'Whether one fully accepts every detail of Nattier’s thesis or favors Central Asian hybrid compilation, knowing that the Heart Sūtra’s core passage derives verbatim from the 25,000-line Prajñāpāramitā is essential expert philology.',
      distractorAnalysis: {
        1: {
          trapName: 'Aśokan Gold-Plate Fabrication',
          whyTempting: 'Aśoka did erect the Lumbinī pillar.',
          refutation: 'No Prajñāpāramitā text exists in Pāli or in Mauryan epigraphy.',
        },
        2: {
          trapName: 'Etymological Fantasy',
          whyTempting: 'Xuanzang really is closely linked with the Heart Sūtra’s transmission.',
          refutation: '*Gate gate pāragate pārasaṃgate bodhi svāhā* is pure Buddhist Sanskrit/Prakrit-inflected dhāraṇī.',
        },
        3: {
          trapName: 'Inverted Corpus Stratification',
          whyTempting: 'Short texts are sometimes assumed to be older kernels.',
          refutation: 'In the Prajñāpāramitā corpus, the Heart Sūtra is a late liturgical *distillation* (hṛdaya) of the massive 25,000-line and 8,000-line sūtras.',
        },
      },
    },
    {
      id: 'ppm-q-029',
      number: 29,
      tier: 'Expert',
      subfield: 'vimalakirti-advaya',
      topic: 'Vimalakīrti’s Silence vs. Vedānta & Skepticism',
      sourceAnchor: 'Vimalakīrtinirdeśa Ch. 8/9; Aṣṭasāhasrikā',
      stem: 'How does Vimalakīrti’s "thunderous silence" differ rigorously from BOTH (a) Pyrrhonian skeptical aphasia and (b) Advaita Vedānta’s silent contemplation of Nirguṇa Brahman?',
      options: [
        'Unlike skeptical aphasia (suspension of judgment due to epistemic deadlock), Vimalakīrti’s silence follows decisive dialectical dissolution of all 31 dualities; unlike Advaita, it does not point to an ineffable substantial One (Brahman), since even unity is empty.',
        'It differs from skepticism by affirming an eternal cosmic Self, and from Advaita by rejecting meditative concentration.',
        'It is identical to Advaita Vedānta’s teaching on Brahman, differing only in using Prakrit instead of Sanskrit.',
        'It represents Vimalakīrti’s admission that Mañjuśrī defeated him in formal Nyāya debate.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Skeptics fall silent because opposing arguments balance out in uncertainty (epoche); Advaitins fall silent before a positive, unchanging, substantial Absolute (Brahman). Vimalakīrti’s silence enacts the absence of *both* duality and substantial unity after Mañjuśrī notes that verbalizing "non-duality" still presupposes linguistic duality.',
      teachingTakeaway:
        'A classic doctoral exam distinction: silence can mark ignorance, epistemic stalemate, substantialist mysticism, OR Madhyamaka/Vimalakīrti’s enactment of prapañca-cessation.',
      distractorAnalysis: {
        1: {
          trapName: 'Reversed Vedāntic/Skeptical Contrast',
          whyTempting: 'Puts the right vocabulary in the wrong alignment.',
          refutation: 'Buddhism never affirms an eternal cosmic Self (Ātman/Brahman).',
        },
        2: {
          trapName: 'Perennialist Collapse',
          whyTempting: '"Mystical silence everywhere means the same Absolute."',
          refutation: 'Conflating non-substantial *advaya* ("not-two") with substantial *advaita* ("one without a second") erases the core Buddhist doctrine of anātman/śūnyatā.',
        },
        3: {
          trapName: 'Nigrahasthāna (Debate-Defeat) Misreading',
          whyTempting: 'In Indian vāda rules, falling silent can count as a point of defeat (apratibhā).',
          refutation: 'Mañjuśrī immediately acclaims the silence as the supreme realization ("Sādhu! Sādhu!"), reversing ordinary debate-rule failure into performative triumph.',
        },
      },
    },
    {
      id: 'ppm-q-030',
      number: 30,
      tier: 'Expert',
      subfield: 'avatamsaka-interpenetration',
      topic: 'Daśabhūmika "Cittamātra" Verse',
      sourceAnchor: 'Daśabhūmika Sūtra (6th Bhūmi, Abhimukhī)',
      stem: 'When the 6th-bhūmi chapter of the Daśabhūmika Sūtra declares "These three realms are mind-only" (cittamātram idaṃ yad idaṃ traidhātukam), why do Madhyamaka and Huayan exegetes warn against reading it as naive solipsism?',
      options: [
        'Because the word *citta* in the Daśabhūmika actually means "physical atoms" in Prakrit.',
        'Because the verse was spoken by Māra to deceive the Bodhisattva on the sixth stage.',
        'Because in context, the verse analyzes how ignorance and volitional karmic formations drive the twelve links of dependent origination—showing mental conditioning generates saṃsāric bondage rather than denying interdependent reality or asserting an isolated ego-mind.',
        'Because Yogācāra later deleted the verse from all Sanskrit manuscripts of the Avataṃsaka.',
      ],
      correctIndex: 2,
      correctExplanation:
        'In the 6th bhūmi (Abhimukhī), the cittamātra statement introduces a subtle contemplation of the 12 nidānas of pratītyasamutpāda: all twelve links operate within one mental continuum without requiring a substantial ātman. Later Yogācāra cited it for vijñaptimātra, while Madhyamaka/Huayan read it as non-substantial dependent origination.',
      teachingTakeaway:
        'Context is everything: the Daśabhūmika’s *cittamātra* appears inside a contemplation of the *Twelve Links of Dependent Origination*, not as a solo-ego solipsism.',
      distractorAnalysis: {
        0: {
          trapName: 'Lexical Fabrication',
          whyTempting: 'Relies on Prakrit ambiguity.',
          refutation: '*Citta* unequivocally means mind/consciousness here.',
        },
        1: {
          trapName: 'Māra-Attribution Error',
          whyTempting: 'Occasionally in sūtras Māra speaks misleading lines.',
          refutation: 'Vajragarbha Bodhisattva delivers the entire Daśabhūmika teaching to the assembly with the Buddha’s approval.',
        },
        3: {
          trapName: 'Reversed Textual History',
          whyTempting: 'Inverts Yogācāra’s relation to the verse.',
          refutation: 'Vasubandhu cited this very Daśabhūmika verse in Viṃśatikā v. 1 to support vijñaptimātra—he championed it rather than deleting it!',
        },
      },
    },
    {
      id: 'ppm-q-031',
      number: 31,
      tier: 'Basic',
      subfield: 'origins-historiography',
      topic: 'Meaning of "Vaipulya" & "Mahāyāna"',
      sourceAnchor: 'Saddharmapuṇḍarīka; Aṣṭasāhasrikā; Early Canon Classifications',
      stem: 'Before "Mahāyāna" became the standard label, what term did many early Mahāyāna texts frequently use to classify their expansive scriptures and vehicle?',
      options: [
        'Vajrayāna ("Diamond Thunderbolt Vehicle")',
        'Vaipulya ("extensive/expanded discourses") and Bodhisattvayāna ("Vehicle of the Bodhisattva")',
        'Theravāda ("Doctrine of the Elders")',
        'Lokayāta ("Worldly Materialism")',
      ],
      correctIndex: 1,
      correctExplanation:
        'Early Mahāyāna texts repeatedly invoke the traditional nine- or twelve-fold textual genre category *Vaipulya* (extensive discourses) to claim canonical Buddhavacana status, and refer to the path itself as *Bodhisattvayāna* alongside *Mahāyāna*.',
      teachingTakeaway:
        'Using the existing canonical genre name *Vaipulya* allowed Mahāyāna sūtras to anchor themselves inside accepted Nikāya textual taxonomy.',
      distractorAnalysis: {
        2: {
          trapName: 'Southern Nikāya Label Swap',
          whyTempting: 'Famous early school name.',
          refutation: 'Theravāda designates the Vibhajjavāda lineage preserved in Pāli, not early Mahāyāna.',
        },
        0: {
          trapName: 'Later Tantric Anachronism',
          whyTempting: 'Sounds similar to Vajracchedikā.',
          refutation: 'Vajrayāna designates the esoteric Mantranaya movement emerging centuries later (c. 6th–7th c. CE onwards).',
        },
        3: {
          trapName: 'Heterodox Materialist Swap',
          whyTempting: 'Shares the suffix -yāna/-āyata rhythm.',
          refutation: 'Lokāyata/Cārvāka is the non-Buddhist materialist school rejecting karma and rebirth.',
        },
      },
    },
    {
      id: 'ppm-q-032',
      number: 32,
      tier: 'Basic',
      subfield: 'prajnaparamita-core',
      topic: 'Main Interlocutors of Prajñāpāramitā',
      sourceAnchor: 'Aṣṭasāhasrikā Prajñāpāramitā Ch. 1; Vajracchedikā §1',
      stem: 'Which famous Śrāvaka elder—revered in the Nikāyas as foremost in dwelling without contention (araṇavihārin)—serves as the primary interlocutor with the Buddha in both the Aṣṭasāhasrikā and Diamond Sūtras?',
      options: [
        'Nāgārjuna',
        'Devadatta',
        'Upāli',
        'Subhūti',
      ],
      correctIndex: 3,
      correctExplanation:
        'Subhūti, noted in the Aṅguttara Nikāya as foremost in both *araṇavihāra* (non-contention) and *dakkhiṇeyya* (worthiness of gifts), was ideally suited to expound non-abiding wisdom without argumentative grasping—often alongside Śāriputra.',
      teachingTakeaway:
        'Even the choice of Subhūti proves early Mahāyāna’s deep continuity with Nikāya characterization!',
      distractorAnalysis: {
        1: {
          trapName: 'Antagonist Substitution',
          whyTempting: 'Devadatta appears memorably in Lotus Ch. 12.',
          refutation: 'Devadatta is the Buddha’s schismatic cousin, not the main Prajñāpāramitā interlocutor.',
        },
        2: {
          trapName: 'Vinaya-Master Swap',
          whyTempting: 'Upāli recited the Vinaya at the First Council.',
          refutation: 'Upāli specializes in Vinaya rules, whereas Subhūti and Śāriputra represent emptiness and wisdom.',
        },
        0: {
          trapName: 'Historical Commentator Anachronism',
          whyTempting: 'Nāgārjuna is the towering philosopher of Prajñāpāramitā emptiness.',
          refutation: 'Nāgārjuna lived centuries after Śākyamuni and is not a character in the sūtras.',
        },
      },
    },
    {
      id: 'ppm-q-033',
      number: 33,
      tier: 'Intermediate',
      subfield: 'prajnaparamita-core',
      topic: 'Three Doors to Liberation',
      sourceAnchor: 'Aṣṭasāhasrikā; Pañcaviṃśatisāhasrikā; Heart Sūtra',
      stem: 'What are the "Three Doors to Liberation" (trīṇi vimokṣamukhāni) deployed throughout Prajñāpāramitā literature to dissolve clinging?',
      options: [
        'Sūtra, Vinaya, and Abhidharma',
        'Generosity (dāna), morality (śīla), and patience (kṣānti)',
        'Emptiness (śūnyatā), signlessness (animitta), and wishlessness (apraṇihita)',
        'Bodhicitta, karuṇā, and Sukhāvatī',
      ],
      correctIndex: 2,
      correctExplanation:
        'Borrowed from early Nikāya/Abhidharma meditation and universalized in Prajñāpāramitā, śūnyatā (no self/svabhāva), animitta (no reified perceptual marks), and apraṇihita (no craving-directed projection) systematically dismantle every mode of grasping.',
      teachingTakeaway:
        'Every time you see *animitta* ("signless") in the Diamond Sūtra or *śūnyatā* in the Heart Sūtra, you are watching the Three Doors to Liberation at work.',
      distractorAnalysis: {
        1: {
          trapName: 'First Three Pāramitās Swap',
          whyTempting: 'Genuine Mahāyāna trio.',
          refutation: 'Those are ethical perfections, not the three contemplative vimokṣamukhāni.',
        },
        0: {
          trapName: 'Tripiṭaka Confusion',
          whyTempting: 'Iconic Buddhist triad.',
          refutation: 'Refers to textual baskets, not meditative doors of liberation.',
        },
        3: {
          trapName: 'Modern Composite Triad',
          whyTempting: 'Combines genuine Suite 09 terms.',
          refutation: 'These never constitute the canonical *trīṇi vimokṣamukhāni*.',
        },
      },
    },
    {
      id: 'ppm-q-034',
      number: 34,
      tier: 'Intermediate',
      subfield: 'bodhicitta-paramitas',
      topic: 'Kṣānti Without Anger or Ego',
      sourceAnchor: 'Vajracchedikā §14 (King Kali dismemberment story)',
      stem: 'In Vajracchedikā §14, why was the Bodhisattva (in a past life) able to endure dismemberment by King Kali without feeling anger or hatred?',
      options: [
        'Because at that time he harbored no notion of self (ātma-saṃjñā), being, life-principle, or person—without an ego-axis, resentment had nowhere to land.',
        'Because he used a physical pain-blocking mantra that made his flesh feel nothing at all.',
        'Because he knew King Kali would immediately suffer torture in Avīci hell as vengeance.',
        'Because he believed his physical body belonged solely to the king under royal law.',
      ],
      correctIndex: 0,
      correctExplanation:
        'The Buddha explains that if he had clung to a "self" or "person" while his limbs were severed, ill-will (vyāpāda) would inevitably have arisen; realizing non-self neutralized resentment at its cognitive root.',
      teachingTakeaway:
        'Kṣānti-pāramitā isn’t gritting your teeth in suppressed rage; it is dismantling the "me" who feels personally insulted.',
      distractorAnalysis: {
        1: {
          trapName: 'Stoic Anesthesia Misreading',
          whyTempting: 'Physical pain would normally provoke reaction.',
          refutation: 'The text gives an explicitly *cognitive-ontological* reason (absence of ātma-saṃjñā), not sensory numbness.',
        },
        2: {
          trapName: 'Vindictive Karma Trap',
          whyTempting: 'Later versions of the Kṣāntivādin Jātaka do mention karmic consequences for the king.',
          refutation: 'Taking pleasure in an enemy’s future hell-suffering would itself violate kṣānti and compassion!',
        },
        3: {
          trapName: 'Political Submission Error',
          whyTempting: 'Distorts royal authority.',
          refutation: 'The sūtra centers exclusively on emptiness of self-notions, never royal property rights.',
        },
      },
    },
    {
      id: 'ppm-q-035',
      number: 35,
      tier: 'Basic',
      subfield: 'lotus-ekayana-upaya',
      topic: 'Devadatta & the Eight-Year-Old Nāga Princess',
      sourceAnchor: 'Saddharmapuṇḍarīka Sūtra, Ch. 12 (Devadatta)',
      stem: 'What dual barrier to Buddhahood does Chapter 12 of the Lotus Sūtra shatter by granting prophecy to Devadatta and portraying the immediate Buddhahood of the eight-year-old Nāga Princess?',
      options: [
        'Both Sanskrit grammar and Prakrit pronunciation in sūtra chanting',
        'Both vegetarianism and meat-eating in monastic dining halls',
        'Both solitary forest dwelling and urban scholarship',
        'Both extreme karmic criminality (Devadatta, who tried to split the saṃgha) and supposedly disqualifying biological/gender status (a young female serpent-dragon)',
      ],
      correctIndex: 3,
      correctExplanation:
        'Chapter 12 (often absent in early fragments, added in Kumārajīva’s text from separate manuscripts) radically universalizes Ekayāna: even the archetypal traitor Devadatta receives a prophecy of Buddhahood, and the young Nāga Princess—despite Śāriputra’s five-obstacles objection—instantly manifests Buddhahood.',
      teachingTakeaway:
        'Notice the lingering tension in Ch. 12: the Nāga Princess rapidly transforms into a male body before displaying Buddhahood in the south—unlike Vimalakīrti’s Goddess, who refuses to change sex permanently.',
      distractorAnalysis: {
        1: {
          trapName: 'Vinaya Dietary Swap',
          whyTempting: 'Devadatta famously demanded strict vegetarianism among his five ascetic rules.',
          refutation: 'Chapter 12 concerns universal Buddhahood despite past schism, not dietary law.',
        },
        0: {
          trapName: 'Philological Distractor',
          whyTempting: 'Language debates existed in Buddhist history.',
          refutation: 'Wholly unrelated to Devadatta and the Nāga Princess.',
        },
        2: {
          trapName: 'Lifestyle Polarity Swap',
          whyTempting: 'Appears in Ugraparipṛcchā historiography.',
          refutation: 'Ch. 12 tests universal *moral* and *gender/species* inclusion.',
        },
      },
    },
    {
      id: 'ppm-q-036',
      number: 36,
      tier: 'Intermediate',
      subfield: 'lotus-ekayana-upaya',
      topic: 'Bodhisattva Sadāparibhūta ("Never Disparaging")',
      sourceAnchor: 'Saddharmapuṇḍarīka Sūtra, Ch. 20 (Sadāparibhūta)',
      stem: 'In Chapter 20 of the Lotus Sūtra, why does Bodhisattva Sadāparibhūta bow deeply to every arrogant monk, nun, and layperson—even as they throw rocks and sticks at him—saying "I dare not slight you, for you will all become Buddhas"?',
      options: [
        'He takes a vow of total illiteracy because reading sūtras causes pride.',
        'He practices Ekayāna ethics in action: treating every sentient being as a future Buddha regardless of present hostility.',
        'He secretly believes bowing will magically curse his attackers with bad karma.',
        'He is performing a penance for having burned down a monastery in a prior life.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Sadāparibhūta’s practice (revealed to be a past life of Śākyamuni) translates the Lotus Sūtra’s universal Ekayāna doctrine into radical interpersonal reverence: seeing latent Buddhahood in everyone, even violent opponents.',
      teachingTakeaway:
        'Sadāparibhūta embodies the ethical payoff of Ekayāna: if *everyone* is destined for Buddhahood, contempt toward anyone is incoherent.',
      distractorAnalysis: {
        3: {
          trapName: 'Karmic Guilt Fabrication',
          whyTempting: 'Explains why he patiently accepts beatings.',
          refutation: 'The text states he endured abuse purely out of compassion and conviction in others’ Buddhahood.',
        },
        2: {
          trapName: 'Malicious Reverse-Blessing',
          whyTempting: 'Distorts patient endurance.',
          refutation: 'His sole motive is universal awakening; his attackers later purify their karma and become his disciples.',
        },
        0: {
          trapName: 'Anti-Textual Projection',
          whyTempting: 'Sadāparibhūta speaks only one twenty-four-character declaration instead of reciting long treatises.',
          refutation: 'Upon nearing death he hears and upholds the *entire* Lotus Sūtra, gaining vast mastery of speech.',
        },
      },
    },
    {
      id: 'ppm-q-037',
      number: 37,
      tier: 'Intermediate',
      subfield: 'vimalakirti-advaya',
      topic: 'Illness as Skillful Means in Vimalakīrti',
      sourceAnchor: 'Vimalakīrtinirdeśa Sūtra, Ch. 2 & Ch. 5',
      stem: 'When Mañjuśrī visits Vimalakīrti on his sickbed and asks the cause of his illness, what is Vimalakīrti’s famous reply?',
      options: [
        '"Because I ate unwholesome almsfood offered by careless monks in Vaiśālī."',
        '"Because sentient beings are sick, therefore I am sick; when all beings are healed of suffering’s delusions, my sickness ends."',
        '"Because my past-life murder of an Arhat is finally ripening in this final body."',
        '"Because physical sickness does not exist at all; only weak minds hallucinate pain."',
      ],
      correctIndex: 1,
      correctExplanation:
        'Vimalakīrti models compassionate solidarity ("because beings are sick, the Bodhisattva is sick"): his illness arises from mahākaruṇā and functions as an upāya-stage to draw visitors into Dharma dialogue on the emptiness of the physical body.',
      teachingTakeaway:
        'Great compassion is not detached pity from afar; Vimalakīrti literally experiences solidarity with conditioned vulnerability.',
      distractorAnalysis: {
        0: {
          trapName: 'Dietary Realism',
          whyTempting: 'Trivializes a pivotal chapter.',
          refutation: 'Vimalakīrti explicitly states his illness stems from great compassion, not bad digestion.',
        },
        2: {
          trapName: 'Ānantarya-Karma Transfer',
          whyTempting: 'Some Vinaya/Avadāna stories explain Buddha’s headaches via minor past karma.',
          refutation: 'Vimalakīrti explicitly attributes his illness to *beings’ ignorance and craving*, not personal moral guilt.',
        },
        3: {
          trapName: 'Docetic Pain-Denial',
          whyTempting: 'Confuses Vimalakīrti’s critique of clinging to the body ("this body is like foam") with denying suffering.',
          refutation: 'He acknowledges illness deeply as the existential condition of compassionate solidarity.',
        },
      },
    },
    {
      id: 'ppm-q-038',
      number: 38,
      tier: 'Intermediate',
      subfield: 'vimalakirti-advaya',
      topic: 'Vimalakīrti’s Critique of the Śrāvakas',
      sourceAnchor: 'Vimalakīrtinirdeśa Sūtra, Ch. 3 (Śrāvaka)',
      stem: 'Why do Śāriputra, Mahākāśyapa, Subhūti, and Ānanda all decline the Buddha’s request to visit the sick Vimalakīrti?',
      options: [
        'Because Licchavi law forbade ordained monks from entering private residences in Vaiśālī.',
        'Because the Buddha’s instructions forbade any monk from speaking to married householders.',
        'Because Vimalakīrti was an aggressive heretic who physically beat monks who knocked on his door.',
        'Each elder recalls an embarrassing episode where Vimalakīrti exposed their subtle attachment to literalist rules, discriminatory alms-rounds, or rigid notions of meditation and emptiness.',
      ],
      correctIndex: 3,
      correctExplanation:
        'Chapter 3 recounts a hilarious yet incisive sequence of flashbacks: Vimalakīrti chided Śāriputra for equating sitting silently under a tree with true meditation, Mahākāśyapa for begging only from the poor out of selective pity, and Ānanda for treating the Buddha’s body as subject to ordinary sickness.',
      teachingTakeaway:
        'Every rebuke in Chapter 3 targets a *specific Abhidharma/Śrāvaka literalism*—turning the frame story into a systematic critique of dualistic praxis.',
      distractorAnalysis: {
        0: {
          trapName: 'Fabricated Civic Law',
          whyTempting: 'Vaiśālī is indeed the Licchavi capital.',
          refutation: 'Monks routinely begged and visited households in Vaiśālī; hesitation is purely dialectical.',
        },
        2: {
          trapName: 'Physical Hostility Misreading',
          whyTempting: 'Explains fear dramatically.',
          refutation: 'The elders fear Vimalakīrti’s razor-sharp *eloquence* (pratibhāna), never physical violence.',
        },
        1: {
          trapName: 'False Vinaya Prohibition',
          whyTempting: 'Confuses rules on private solitary seating with women.',
          refutation: 'Monks regularly taught householders; the Buddha himself orders them to go visit Vimalakīrti.',
        },
      },
    },
    {
      id: 'ppm-q-039',
      number: 39,
      tier: 'Intermediate',
      subfield: 'avatamsaka-interpenetration',
      topic: 'Sāgaramudrā Samādhi (Ocean-Seal Samādhi)',
      sourceAnchor: 'Avataṃsaka Sūtra (Huayan / Xian-shou chapters)',
      stem: 'What does the Avataṃsaka image of the "Ocean-Seal Samādhi" (sāgaramudrā-samādhi) represent about the Buddha’s awakened awareness?',
      options: [
        'A mirror-still, non-conceptual oceanic awareness in which all phenomena across past, present, and future simultaneously reflect without disturbance or distortion',
        'A magical ritual used by sea merchants to calm monsoon storms in the Bay of Bengal',
        'A trance state that erases all sensory appearances into pitch blackness',
        'A breathing technique restricted to coastal monasteries in South India',
      ],
      correctIndex: 0,
      correctExplanation:
        'Just as a completely calm, vast ocean simultaneously reflects all constellations, clouds, and continents without ripples or preference, the Buddha’s sāgaramudrā-samādhi reflects the totality of the dharmadhātu effortlessly.',
      teachingTakeaway:
        'Notice how Ocean-Seal Samādhi unites stillness and totality: clarity doesn’t shut out phenomena; complete stillness lets *everything* appear cleanly.',
      distractorAnalysis: {
        2: {
          trapName: 'Blank-Mind Trance Confusion',
          whyTempting: 'Assumes deep samādhi means blank oblivion.',
          refutation: 'The ocean mirror metaphor emphasizes *maximum clarity and simultaneous reflection*, not blank darkness.',
        },
        1: {
          trapName: 'Maritime Folk-Magic Error',
          whyTempting: 'Sudhana meets sea captains (like Vaira) in Gaṇḍavyūha, and merchants feared ocean hazards.',
          refutation: '*Sāgara-mudrā* is an awakened meditative absorption, not a weather-control spell.',
        },
        3: {
          trapName: 'Geographic Literalism',
          whyTempting: 'Takes "ocean" literally.',
          refutation: 'Ocean serves as an ontological metaphor for vast, unobstructed mind.',
        },
      },
    },
    {
      id: 'ppm-q-040',
      number: 40,
      tier: 'Intermediate',
      subfield: 'pure-land-trikaya',
      topic: 'Rūpakāya vs. Dharmakāya Evolution',
      sourceAnchor: 'Aṣṭasāhasrikā Ch. 31; Pāli Nikāya echoes (SN 22.87)',
      stem: 'Before the full three-body (Trikāya) doctrine crystallized, what earlier twofold buddhological distinction did the Prajñāpāramitā sūtras inherit and transform?',
      options: [
        'The contrast between golden statues and stone footprints',
        'The contrast between an infant Buddha and an elderly Buddha',
        'The contrast between the Buddha’s physical/form body (rūpakāya) and his Dharma-body (dharmakāya—his corpus of teachings and awakened qualities)',
        'The contrast between Bodhisattvas of the eastern pure land and Bodhisattvas of the western pure land',
      ],
      correctIndex: 2,
      correctExplanation:
        'Already in early Nikāyas ("he who sees the Dhamma sees me") and Sarvāstivāda, *rūpakāya* (physical frame) was contrasted with *dharmakāya* (the assembly of pure dharmas/teachings). Prajñāpāramitā elevated *dharmakāya* into ultimate emptiness/suchness, eventually prompting a middle category (*Saṃbhogakāya*) to bridge ultimate truth and cosmic preaching.',
      teachingTakeaway:
        'Trace the evolution: 2 bodies (rūpakāya / dharmakāya) → realization that celestial preaching Buddhas don’t fit mortal flesh or abstract emptiness → 3 bodies (Dharmakāya, Saṃbhogakāya, Nirmāṇakāya).',
      distractorAnalysis: {
        1: {
          trapName: 'Biographical Phase Error',
          whyTempting: 'Trivializes buddhology into age stages.',
          refutation: 'Rūpakāya/dharmakāya is a structural distinction, not youth vs. old age.',
        },
        3: {
          trapName: 'Directional Pure Land Confusion',
          whyTempting: 'Abhirati (East, Akṣobhya) and Sukhāvatī (West, Amitābha) both appear in early Mahāyāna.',
          refutation: 'Spatial directions of Pure Lands are distinct from the two-body to three-body framework.',
        },
        0: {
          trapName: 'Art-Historical Reduction',
          whyTempting: 'Aniconic footprints vs. anthropomorphic statues is a real debate in Gandhāran art.',
          refutation: 'Doctrinal *kāya* theory addresses the ontological status of Buddhahood rather than sculptural media.',
        },
      },
    },
    {
      id: 'ppm-q-041',
      number: 41,
      tier: 'Advanced',
      subfield: 'pure-land-trikaya',
      topic: 'Akṣobhya’s Abhirati vs. Amitābha’s Sukhāvatī',
      sourceAnchor: 'Akṣobhyavyūha Sūtra (T313); Larger Sukhāvatīvyūha',
      stem: 'How does the early Akṣobhyavyūha Sūtra (translated by Lokakṣema in the 2nd c. CE) complement and contrast with the Sukhāvatīvyūha tradition?',
      options: [
        'Abhirati allows entry exclusively to kings and generals, barring monks.',
        'Abhirati teaches that Amitābha is a demonic obstacle to be destroyed by Akṣobhya.',
        'Akṣobhyavyūha is a Theravāda text rejecting all Bodhisattva vows.',
        'Abhirati (East) emphasizes arduous personal ascetic practice—such as Akṣobhya’s own vow never to harbor anger—and strict monastic purity, whereas Sukhāvatī (West) foregrounds accessible salvific resonance through Dharmākara’s vows even for struggling beings.',
      ],
      correctIndex: 3,
      correctExplanation:
        'Both sūtras are among the oldest Pure Land texts, but Akṣobhya’s eastern realm Abhirati ("The Imperturbable") requires intense self-effort, ethical rigor, and emulation of Akṣobhya’s vow against anger, whereas Sukhāvatī’s 18th/48 vows famously extend rescue even to distressed ordinary beings calling on Amitābha.',
      teachingTakeaway:
        'Early Pure Land wasn’t monolithic: eastern Abhirati leaned heavily toward rigorous ascetic emulation, while western Sukhāvatī maximized universal accessibility.',
      distractorAnalysis: {
        1: {
          trapName: 'Sectarian Warfare Fabrication',
          whyTempting: 'Invents rivalry between East and West Buddhas.',
          refutation: 'Later texts (including Vimalakīrti Ch. 12, where Vimalakīrti comes from Abhirati!) treat Akṣobhya and Amitābha harmoniously.',
        },
        2: {
          trapName: 'School Misattribution',
          whyTempting: 'Strict ascetic tone recalls earlier Nikāyas.',
          refutation: 'Akṣobhyavyūha is explicitly a Mahāyāna Bodhisattva scripture translated by Lokakṣema.',
        },
        0: {
          trapName: 'Caste/Class Inversion',
          whyTempting: 'Distorts royal patronage.',
          refutation: 'Abhirati heavily features monastic renunciation and strict ethical discipline.',
        },
      },
    },
    {
      id: 'ppm-q-042',
      number: 42,
      tier: 'Advanced',
      subfield: 'prajnaparamita-core',
      topic: 'Vajracchedikā §26: Seeing the Tathāgata',
      sourceAnchor: 'Vajracchedikā Prajñāpāramitā Sūtra §26',
      stem: 'What error is condemned by the famous verse in Vajracchedikā §26: "Those who see me in form, and those who seek me in sound, tread a mistaken path; they cannot see the Tathāgata"?',
      options: [
        'All forms of Buddhist chanting and visual art are intrinsically sinful.',
        'Reducing the Tathāgata to sensory physical marks (the 32 major marks of rūpakāya) rather than discerning the Buddha as Dharmakāya / emptiness of phenomena (dharmatā).',
        'Deaf and blind practitioners are barred from attaining arhatship.',
        'Only silent solitary meditation without teachers is valid in Mahāyāna.',
      ],
      correctIndex: 1,
      correctExplanation:
        'The verse warns against mistaking the physical rūpakāya (32 major marks and resonant voice) for the true nature of the Tathāgata: the next line explains that "Buddhas are to be seen as dharmatā (true nature of dharmas), for the Guides have Dharmakāya as their body."',
      teachingTakeaway:
        'Never quote §26a without §26b ("dharmato buddhā draṣṭavyāḥ"): it rejects *flesh-fetishism*, not devotional art properly understood as upāya.',
      distractorAnalysis: {
        0: {
          trapName: 'Puritanical Iconoclasm',
          whyTempting: 'Reading "seeing me in form is wrong" out of context sounds anti-icon.',
          refutation: 'Early Mahāyāna texts simultaneously encourage worshipping sūtras and images as skillful supports—what is criticized is mistaking form for ultimate essence.',
        },
        2: {
          trapName: 'Literal Sensory Disability Confusion',
          whyTempting: 'Fixes on "see" and "sound."',
          refutation: 'The verse addresses *any* practitioner relying on sensory objectification.',
        },
        3: {
          trapName: 'Anti-Teacher Extremism',
          whyTempting: 'Rejects external voice ("sound").',
          refutation: 'The entire sūtra is itself an oral teaching spoken by the Buddha to Subhūti!',
        },
      },
    },
    {
      id: 'ppm-q-043',
      number: 43,
      tier: 'Expert',
      subfield: 'origins-historiography',
      topic: 'Plurality vs. Monolithic Origin of Mahāyāna',
      sourceAnchor: 'Jonathan Silk; Paul Harrison; David Drewes',
      stem: 'Why do scholars like Jonathan Silk and Paul Harrison prefer speaking of "early Mahāyānas" (plural) rather than a single monolithic Mahāyāna movement?',
      options: [
        'Because Mahāyāna existed solely in China and never actually existed in India.',
        'Because each of the eighteen Nikāya schools invented a completely incompatible secret alphabet.',
        'Because early texts exhibit sharply divergent emphases—from radical apophatic emptiness (Prajñāpāramitā) and devotional Pure Land (Sukhāvatī) to ascetic forest rigor (Ugraparipṛcchā) and cosmic visionary splendor (Avataṃsaka)—with no single central council or uniform institutional leadership.',
        'Because Mahāyāna sūtras were all written by a single author using twenty different pen names.',
      ],
      correctIndex: 2,
      correctExplanation:
        'Textual strata show polycentric emergence across multiple Indian regions and monastic networks: different groups championed distinct sūtras (some emphasizing forest austerity, others book-cult ritual, others Amitābha-samādhi) before later scholasticism unified them under one "Mahāyāna" canon.',
      teachingTakeaway:
        'Recognizing early diversity explains why Sukhāvatī’s vivid jewel-gardens and the Diamond Sūtra’s stark apophaticism look so stylistically different yet sit together under the Mahāyāna umbrella.',
      distractorAnalysis: {
        1: {
          trapName: 'Secret Alphabet Fabrication',
          whyTempting: 'Connects to real Gāndhārī/Kharoṣṭhī vs. Brāhmī scripts.',
          refutation: 'Scripts were regional writing systems (Kharoṣṭhī in Northwest, Brāhmī elsewhere), not secret sectarian codes.',
        },
        0: {
          trapName: 'Sinitic Invention Fallacy',
          whyTempting: 'Pushes Chinese translation prominence too far.',
          refutation: 'While many Sanskrit originals are lost, Gāndhārī fragments (e.g., Schøyen / Bajaur Prajñāpāramitā), Gilgit manuscripts, and Indian citations confirm Indian origins.',
        },
        3: {
          trapName: 'Single-Author Fallacy',
          whyTempting: 'Simplifies textual diversity.',
          refutation: 'Linguistic, stylistic, and chronological divergence across centuries makes single authorship impossible.',
        },
      },
    },
    {
      id: 'ppm-q-044',
      number: 44,
      tier: 'Expert',
      subfield: 'bodhicitta-paramitas',
      topic: 'Ugraparipṛcchā Two-Tier Bodhisattva Model',
      sourceAnchor: 'Ugraparipṛcchā Sūtra (Jan Nattier, A Few Good Men)',
      stem: 'What surprising feature of the early Bodhisattva path does the Ugraparipṛcchā Sūtra reveal compared to later romanticized views of Mahāyāna?',
      options: [
        'While accommodating virtuous householder Bodhisattvas at initial stages, it treats monastic renunciation and strict wilderness asceticism as indispensable for deep realization—depicting the Bodhisattva ideal as an elite, arduous path for "a few good men."',
        'It declares that women are automatically advanced to the tenth bhūmi upon marriage.',
        'It forbids laypeople from practicing generosity or taking the Three Refuges.',
        'It gives householder Bodhisattvas full permission to attain supreme Buddhahood quickly through domestic enjoyment.',
      ],
      correctIndex: 0,
      correctExplanation:
        'As Jan Nattier demonstrated in *A Few Good Men*, the Ugraparipṛcchā instructs the householder Ugra on lay Bodhisattva ethics yet repeatedly stresses that householders remain mired in domestic entanglements and must eventually go forth into forest asceticism to fulfill the path.',
      teachingTakeaway:
        'Early Mahāyāna was often *more elitist and demanding* than later universalist stereotypes—before texts like the Lotus opened universal prophecy.',
      distractorAnalysis: {
        3: {
          trapName: 'Romantic Lay-Supremacy Projection',
          whyTempting: 'Projects Vimalakīrti’s exceptional literary figure onto the whole corpus.',
          refutation: 'Ugraparipṛcchā explicitly characterizes the household life as a bog and urges monastics to live in the forest.',
        },
        2: {
          trapName: 'Overstated Exclusion',
          whyTempting: 'Misreads hierarchy as total exclusion.',
          refutation: 'The first half of the sūtra prescribes detailed, authentic lay Bodhisattva practices (generosity, three refuges, equanimity).',
        },
        1: {
          trapName: 'Fabricated Domestic Attainment',
          whyTempting: 'Reverses early ascetic bias.',
          refutation: 'Ugraparipṛcchā notoriously contains strong patriarchal cautions urging male renunciants to view family ties with detachment.',
        },
      },
    },
    {
      id: 'ppm-q-045',
      number: 45,
      tier: 'Expert',
      subfield: 'lotus-ekayana-upaya',
      topic: 'Three-Cart vs. Four-Cart Debate (Tiantai/Faxiang Background)',
      sourceAnchor: 'Saddharmapuṇḍarīka Ch. 3 (Sanskrit vs. Kumārajīva)',
      stem: 'Which genuine textual crux in Chapter 3 of the Lotus Sūtra sparked centuries of East Asian hermeneutical debate over whether the Bodhisattvayāna is itself provisional or already the Great White Ox Cart?',
      options: [
        'In the Burning House parable, the father initially promises three carts (goat, deer, ox) and afterward gives a magnificent Great White Ox Cart—leaving ambiguous whether the Great White Ox Cart is identical with the third "ox cart" or a transcendent fourth vehicle beyond even provisional Bodhisattvayāna.',
        'The Sanskrit text mentions five bicycles whereas Kumārajīva translated four palanquins.',
        'Chapter 3 ends mid-sentence before stating which child survived the fire.',
        'Some manuscripts claim the father burned the house down himself to collect insurance.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Whether the Ekayāna Great White Ox Cart is a "fourth cart" transcending even a provisional Bodhisattvayāna (as Tiantai Zhiyi argued via Dharmarakṣa/Kumārajīva nuance) or simply the true fulfillment of the third ox-cart (as Faxiang/Kuiji argued based on Sanskrit readings) became one of East Asia’s deepest hermeneutical disputes.',
      teachingTakeaway:
        'This single textual ambiguity in Lotus Ch. 3 illustrates how Indian sūtra poetics catalyzed monumental systematic philosophy in China and Japan.',
      distractorAnalysis: {
        1: {
          trapName: 'Anachronistic Prop Swap',
          whyTempting: 'Obvious filler.',
          refutation: 'Classical carts pulled by goats, deer, and oxen appear in all versions.',
        },
        2: {
          trapName: 'Incomplete Manuscript Myth',
          whyTempting: 'Suggests textual corruption.',
          refutation: 'Chapter 3 is completely preserved in Sanskrit, Tibetan, and multiple Chinese translations.',
        },
        3: {
          trapName: 'Absurd Motive Invention',
          whyTempting: 'Distorts the cause of the fire.',
          refutation: 'The house catches fire accidentally due to decay and neglect (representing saṃsāric impermanence and defilement).',
        },
      },
    },
    {
      id: 'ppm-q-046',
      number: 46,
      tier: 'Expert',
      subfield: 'vimalakirti-advaya',
      topic: 'Acintya-Vimokṣa (Inconceivable Liberation)',
      sourceAnchor: 'Vimalakīrtinirdeśa Sūtra, Ch. 5–6',
      stem: 'In Chapter 6 of the Vimalakīrtinirdeśa, Vimalakīrti fits 84,000 vast lion-thrones from Mount Sumeru-scale realms into his tiny 10-foot-square room without shrinking the thrones or enlarging the room. How does the sūtra explain this feat?',
      options: [
        'It demonstrates advanced engineering tricks using hidden mirrors inside Licchavi architecture.',
        'It proves that the room actually existed inside an alternate physical universe governed by reversed gravity.',
        'It demonstrates "Inconceivable Liberation" (acintya-vimokṣa): because physical size (big/small) is a dependent mental imputation lacking svabhāva, an awakened Bodhisattva is unconstrained by reified spatial limits.',
        'It proves that Śāriputra was drugged with hallucinogenic incense.',
      ],
      correctIndex: 2,
      correctExplanation:
        'When Śāriputra wonders where the visiting monks will sit, Vimalakīrti displays *acintya-vimokṣa*—fitting Mount Sumeru inside a mustard seed without altering either—proving that spatial containment and mutual exclusion belong to conceptual reification rather than ultimate reality.',
      teachingTakeaway:
        'Notice the direct philosophical bridge from Vimalakīrti’s "Mount Sumeru in a mustard seed" to Avataṃsaka’s "one dust mote containing infinite worlds"!',
      distractorAnalysis: {
        0: {
          trapName: 'Stage-Magic Reduction',
          whyTempting: 'Dismisses canonical miracle tropes.',
          refutation: 'Inside the sūtra, the event explicitly teaches non-dual ontology (*acintya-vimokṣa*), not theatrical illusion.',
        },
        1: {
          trapName: 'Sci-Fi Multiverse Projection',
          whyTempting: 'Applies modern physics metaphors.',
          refutation: 'The mechanism is *emptiness of intrinsic size-attributes*, not alternative gravitational constants.',
        },
        3: {
          trapName: 'Naturalistic Debunking',
          whyTempting: 'Explains vision via intoxication.',
          refutation: 'Thirty-two thousand Bodhisattvas and celestial beings simultaneously sit on the thrones and hear Dharma.',
        },
      },
    },
    {
      id: 'ppm-q-047',
      number: 47,
      tier: 'Expert',
      subfield: 'avatamsaka-interpenetration',
      topic: 'Samantabhadra’s Ten Great Vows',
      sourceAnchor: 'Avataṃsaka Sūtra / Gaṇḍavyūha Closing Chapter (Bhadracarī)',
      stem: 'Why does Sudhana’s epic philosophical and visionary journey in the Gaṇḍavyūha Sūtra conclude with Samantabhadra’s Ten Great Vows (Bhadracarīpraṇidhāna)?',
      options: [
        'To announce that Sudhana failed his final examination and must start over.',
        'To ground cosmic Dharmadhātu insight back into concrete devotional and ethical practice—homage, praise, offerings, confession, rejoicing, requesting teaching, and dedicating all merit to universal awakening.',
        'To replace all Bodhisattva ethics with silent contemplation of empty space.',
        'To command readers to abandon the Avataṃsaka Sūtra in favor of Pure Land chanting only.',
      ],
      correctIndex: 1,
      correctExplanation:
        'After Maitreya’s cosmic tower and Mañjuśrī’s wisdom, Sudhana meets Samantabhadra ("Universal Good"), whose ten vows—culminating in universal dedication of merit and seeking rebirth in Sukhāvatī in the 40-fascicle recension—translate visionary interpenetration into lifelong ethical-devotional praxis.',
      teachingTakeaway:
        'Wisdom (Mañjuśrī) + Vision (Maitreya) must culminate in Action/Vow (Samantabhadra)—the classical Avataṃsaka triad!',
      distractorAnalysis: {
        2: {
          trapName: 'Quietistic Erasure',
          whyTempting: 'Assumes highest summit leaves ritual behind.',
          refutation: 'Samantabhadra’s vows explicitly prescribe embodied worship, confession, and boundless ethical service.',
        },
        0: {
          trapName: 'Failure Inversion',
          whyTempting: 'Mistakes circular return to Mañjuśrī/Samantabhadra for failure.',
          refutation: 'Meeting Samantabhadra marks Sudhana’s attainment of equality with all Buddhas’ praxis.',
        },
        3: {
          trapName: 'Exclusivist Sectarian Reading',
          whyTempting: 'The famous closing verses of Bhadracarī *do* aspire to see Amitābha in Sukhāvatī!',
          refutation: 'Seeing Amitābha is presented as an *inclusive gateway* fulfilling Samantabhadra’s Bodhisattva career, never an abandonment of Avataṃsaka.',
        },
      },
    },
    {
      id: 'ppm-q-048',
      number: 48,
      tier: 'Expert',
      subfield: 'pure-land-trikaya',
      topic: 'Svasaṃbhoga vs. Parasaṃbhoga Distinction',
      sourceAnchor: 'Suvarṇaprabhāsottama Ch. 3; later Trikāya scholasticism',
      stem: 'In mature Trikāya analysis growing out of Mahāyāna buddhology, why is the Saṃbhogakāya ("Enjoyment Body") necessary as a distinct category between Dharmakāya and Nirmāṇakāya?',
      options: [
        'Because Nirmāṇakāya only lasts for seven days after enlightenment.',
        'Because Dharmakāya cannot operate without a physical stomach and sensory organs.',
        'Because early sūtras mistakenly confused the Buddha with Brahmā and needed a third deity.',
        'Dharmakāya is beyond conceptual form and sensory perception, whereas Nirmāṇakāya appears mortal and limited to suit ordinary karmic vision; Saṃbhogakāya accounts for the radiant, transcendent cosmic Buddhas (like Vairocana or Amitābha) who preach Mahāyāna sūtras to advanced Bodhisattvas.',
      ],
      correctIndex: 3,
      correctExplanation:
        'If there were only unconditioned formless Dharmakāya and mortal historical Nirmāṇakāya, who are the jewel-crowned cosmic Buddhas presiding over vast pure-land assemblies of tenth-bhūmi Bodhisattvas? Saṃbhogakāya bridges that gap as the luminous body of bliss resulting from accumulated merit.',
      teachingTakeaway:
        'Saṃbhogakāya solves a genuine hermeneutical problem: explaining how transcendent, non-mortal Buddhas still possess luminous form to teach high Bodhisattvas.',
      distractorAnalysis: {
        1: {
          trapName: 'Anthropomorphic Reduction',
          whyTempting: 'Takes "enjoyment" (sambhoga) biologically.',
          refutation: 'Saṃbhogakāya denotes enjoyment of *Dharma-bliss* by Buddhas and Bodhisattvas, not biological consumption.',
        },
        2: {
          trapName: 'Brahma-Syncretism Error',
          whyTempting: 'Connects cosmic imagery to Hindu gods.',
          refutation: 'Trikāya evolved strictly out of internal Buddhist debates over buddhology (rūpakāya vs. dharmakāya and lokottara qualities).',
        },
        0: {
          trapName: 'Arbitrary Lifespan Fabrication',
          whyTempting: 'Recalls the seven weeks after awakening under the Bodhi tree.',
          refutation: 'Śākyamuni’s Nirmāṇakāya ministry lasted forty-five years.',
        },
      },
    },
    {
      id: 'ppm-q-049',
      number: 49,
      tier: 'Expert',
      subfield: 'prajnaparamita-core',
      topic: 'Sadāprarudita’s Quest in Aṣṭasāhasrikā Ch. 30–31',
      sourceAnchor: 'Aṣṭasāhasrikā Prajñāpāramitā Sūtra, Ch. 30–31',
      stem: 'In the closing chapters of the Aṣṭasāhasrikā Prajñāpāramitā, when Bodhisattva Sadāprarudita finally reaches Dharmodgata to hear the Perfection of Wisdom, what happens to the teacher and the teaching after the discourse ends?',
      options: [
        'Sadāprarudita rejects Dharmodgata’s teaching because he refuses to accept donations.',
        'Dharmodgata hands Sadāprarudita a secret password that renders all future study unnecessary.',
        'Dharmodgata vanishes into his room for seven years of deep samādhi, leaving Sadāprarudita to stand guard outside over the written manuscript kept inside a golden box—demonstrating that even the supreme teacher embodies non-abiding emptiness and honors the book-shrine.',
        'Both teacher and student immediately burn the Prajñāpāramitā scrolls to prove non-attachment.',
      ],
      correctIndex: 2,
      correctExplanation:
        'After teaching that Dharmas neither come nor go (tathatā), Dharmodgata enters samādhi for seven years while Sadāprarudita guards the written Prajñāpāramitā manuscript in a jeweled pavilion—weaving apophatic emptiness directly together with the cult of the book.',
      teachingTakeaway:
        'Sadāprarudita’s story unites three core themes of Suite 09 in one narrative: heroic self-sacrificing quest, profound emptiness teaching ("all dharmas neither come nor go"), and ritual reverence for the manuscript.',
      distractorAnalysis: {
        1: {
          trapName: 'Secret Mantra Shortcut',
          whyTempting: 'Anticipates later esotericism.',
          refutation: 'Dharmodgata teaches the emptiness and non-arising of dharmas, not a shortcut password.',
        },
        0: {
          trapName: 'Rejection Inversion',
          whyTempting: 'Sadāprarudita did try to sell his own flesh to make an offering.',
          refutation: 'Śakra restores his body, the merchant’s daughter joins him, and Dharmodgata gladly receives their pure devotion.',
        },
        3: {
          trapName: 'Iconoclastic Scroll-Burning',
          whyTempting: 'Confuses early Indian Prajñāpāramitā with a much later Chan anecdote (Deshan burning commentaries).',
          refutation: 'The Aṣṭasāhasrikā rigorously reveres and preserves the physical manuscript inside a golden casket.',
        },
      },
    },
    {
      id: 'ppm-q-050',
      number: 50,
      tier: 'Expert',
      subfield: 'vimalakirti-advaya',
      topic: 'Mañjuśrī’s Qualifying Critique Before the Silence',
      sourceAnchor: 'Vimalakīrtinirdeśa Sūtra, Ch. 8/9',
      stem: 'Why does Mañjuśrī’s own contribution—the thirty-second entry in the Vimalakīrtinirdeśa’s Gate of Non-Duality—immediately precede Vimalakīrti’s thunderous silence?',
      options: [
        'Mañjuśrī exposes the performative self-contradiction of the previous thirty-one answers: whatever can be spoken, explained, or indicated verbally remains inside dualistic discrimination, thereby setting up silence as the only adequate reply.',
        'Mañjuśrī admits he never studied Prajñāpāramitā and asks Vimalakīrti to tutor him.',
        'Mañjuśrī proclaims that non-duality means all thirty-one Bodhisattvas are equally wrong because only Vairocana exists.',
        'Mañjuśrī forbids the audience from ever speaking another word for the rest of the sūtra.',
      ],
      correctIndex: 0,
      correctExplanation:
        'After 31 Bodhisattvas each offer an incisive verbal dismantling of a polarity (birth/cessation, self/non-self, pure/impure), Mañjuśrī—the Bodhisattva of wisdom—points out that they have still used *words* (which operate by dualistic contrast). Only then does Vimalakīrti fall silent, and Mañjuśrī applauds that silence.',
      teachingTakeaway:
        'Notice the exact dialectical architecture: you need BOTH Mañjuśrī’s meta-linguistic diagnosis AND Vimalakīrti’s silence; without Mañjuśrī’s framing, silence alone would be ambiguous.',
      distractorAnalysis: {
        1: {
          trapName: 'False Ignorance Claim',
          whyTempting: 'Mañjuśrī defers to Vimalakīrti’s silence.',
          refutation: 'Mañjuśrī is the very embodiment of wisdom (prajñā) who alone dared visit Vimalakīrti when all Śrāvakas declined.',
        },
        2: {
          trapName: 'Substantial Monism Swap',
          whyTempting: 'Inserts Avataṃsaka terminology.',
          refutation: 'Mañjuśrī praises their formulas as valid *for words* while pointing beyond speech, never asserting a single substantial deity.',
        },
        3: {
          trapName: 'Literal Mute-Vow Misreading',
          whyTempting: 'Takes silence as a permanent rule.',
          refutation: 'Immediately in the next chapter, Vimalakīrti, Śāriputra, and the assembly resume speaking to offer food and teach Dharma!',
        },
      },
    },
  ],
};

export default prajnaparamitaMahayanaSuite;
