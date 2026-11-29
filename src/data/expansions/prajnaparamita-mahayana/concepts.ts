import type { CoreConcept, LexiconEntry, SubfieldOverview } from '../../../types/philosophy.ts';

export const addedPrimarySources: string[] = [
  'Rāṣṭrapālaparipṛcchā Sūtra (Inquiry of Rāṣṭrapāla; Ratnakūṭa)',
  'Kāśyapaparivarta Sūtra (Section of Kāśyapa; early Ratnakūṭa treatise on emptiness as medicine)',
  'Akṣobhyavyūha Sūtra (Array of Akṣobhya’s Land Abhirati; Lokakṣema T313)',
  'Smaller Sukhāvatīvyūha Sūtra (Amitābha Sūtra; Kumārajīva T366 & Sanskrit)',
  'Daśabhūmika Sūtra (Ten Stages Scripture; independent & Avataṃsaka Ch. 26)',
  'Gaṇḍavyūha Sūtra (Entry into the Realm of Reality; Sudhana & Bhadracarīpraṇidhāna)',
  'Ajātaśatrukaukṛtyavinodana Sūtra (Dispelling the Remorse of Ajātaśatru; Lokakṣema T626)',
  'Upāyakauśalya Sūtra (Skill-in-Means Scripture; early Mahāyāna ethical casuistry)',
  'Mahāvastu Avadāna (Lokottaravāda proto-Mahāyāna bhūmi & transcendent buddhology)',
  'Yijing, Nanhai jigui neifa zhuan (Record of the Inner Law Sent Home from the Southern Seas, T2125)',
];

export const subfields: SubfieldOverview[] = [
  {
    id: 'origins-historiography',
    name: 'Origins & Historiography of Mahāyāna',
    summary:
      'Investigates how Mahāyāna actually emerged inside Indian Buddhism—examining Gregory Schopen’s cult-of-the-book and epigraphic-lag studies, Paul Harrison’s analysis of Lokakṣema’s earliest Chinese translations, Jan Nattier and Daniel Boucher on forest-ascetic rigor (Ugraparipṛcchā, Rāṣṭrapālaparipṛcchā), and the scholarly refutation of Akira Hirakawa’s lay stūpa-revolt hypothesis.',
    coreTension:
      'How could a movement whose earliest Chinese translations date to 179 CE leave virtually no unmistakably Mahāyāna Indian inscriptions until the 4th–5th century CE?',
    whyOftenOverlooked:
      'Introductory surveys still repeat the nineteenth-century "Protestant lay schism" myth instead of grappling with shared Nikāya Vinayas, monastic authorship, and polycentric ascetic origins.',
  },
  {
    id: 'prajnaparamita-core',
    name: 'Prajñāpāramitā Core (Aṣṭa, Vajracchedikā & Hṛdaya)',
    summary:
      'Explores the radicalization of emptiness from composite persons (pudgala-nairātmya) to all constituent dharmas (dharma-nairātmya) across the Aṣṭasāhasrikā, Ratnaguṇasaṃcayagāthā, Diamond Sūtra (non-abiding wisdom and triadic negation), and Heart Sūtra (bidirectional form-emptiness identity).',
    coreTension:
      'How can Prajñāpāramitā negate every Abhidharma category ("no eye, no ear... no attainment") without collapsing into nihilistic denial of experience and ethics?',
    whyOftenOverlooked:
      'Popular readings isolate poetic lines like "form is emptiness" or "no attainment" from their sharp anti-Vaibhāṣika polemical context and the Kāśyapaparivarta’s warning against reifying emptiness.',
  },
  {
    id: 'bodhicitta-paramitas',
    name: 'Bodhicitta, Pāramitās & Śrāvaka Contrast',
    summary:
      'Examines the Bodhisattva architecture: aspirational vs. engaged bodhicitta, the six and ten pāramitās purified by threefold non-apprehension (tri-maṇḍala-pariśuddhi), the ten bhūmis from Pramuditā through Acalā to Dharmameghā, omniscience taxonomies, and non-abiding nirvāṇa (apratiṣṭhita-nirvāṇa).',
    coreTension:
      'How does a Bodhisattva simultaneously vow to liberate infinite beings while knowing no substantial "being" exists to be liberated—and stay engaged in saṃsāra without clinging?',
    whyOftenOverlooked:
      'Students often flatten pāramitās into generic moral virtues, missing how Prajñāpāramitā requires emptiness-insight and non-abiding to turn ordinary virtue into a pāramitā.',
  },
  {
    id: 'lotus-ekayana-upaya',
    name: 'Saddharmapuṇḍarīka (Lotus Sūtra Ekayāna & Upāya)',
    summary:
      'Analyzes the Lotus Sūtra’s grand hermeneutical unification: reinterpreting the three vehicles (Śrāvaka, Pratyekabuddha, Bodhisattva) as compassionate skillful means (upāya) within the One Vehicle (Ekayāna) via the Burning House, Conjured City, and Physician parables, alongside universal prophecy (vyākaraṇa) and Chapter 16’s immeasurable Tathāgata lifespan.',
    coreTension:
      'Does declaring earlier teachings provisional (upāya) rescue canonical unity or undermine truthfulness and create an infinite regress of "merely provisional" doctrines?',
    whyOftenOverlooked:
      'Western philosophy curricula frequently skip narrative parables, missing how the Lotus Sūtra pioneered East Asia’s most sophisticated hermeneutics of doctrinal pluralism.',
  },
  {
    id: 'vimalakirti-advaya',
    name: 'Vimalakīrtinirdeśa (Advaya & Thunderous Silence)',
    summary:
      'Studies the Vimalakīrtinirdeśa’s brilliant deconstruction of binary oppositions—saṃsāra/nirvāṇa, pure/impure Buddha-fields, lay/monastic, male/female, defilement/bodhi—culminating in inconceivable liberation (acintya-vimokṣa), the Goddess’s critique of gender essence, and Vimalakīrti’s thunderous silence.',
    coreTension:
      'What separates Buddhist non-duality (advaya: "not-two" via emptiness) from Vedāntic monism (advaita: one eternal substantial Brahman), and why isn’t silence mere anti-intellectualism?',
    whyOftenOverlooked:
      'Superficial readers turn Vimalakīrti into a libertarian cheerleader for lay life or Zen quietism, overlooking his rigorous Prajñāpāramitā ontology and respect for genuine renunciation.',
  },
  {
    id: 'avatamsaka-interpenetration',
    name: 'Avataṃsaka & Gaṇḍavyūha Interpenetration',
    summary:
      'Traces the cosmic vision of the Buddhāvataṃsaka and Gaṇḍavyūha: Dharmadhātu mutual interpenetration, Indra’s Net, Ocean-Seal Samādhi (sāgaramudrā), Sudhana’s pilgrimage across 53 kalyāṇamitras, Maitreya’s Vairocana Tower, the 6th-bhūmi cittamātra verse, and Samantabhadra’s Ten Great Vows.',
    coreTension:
      'How can every dust mote contain all Buddha-lands without erasing empirical distinctions or relapsing into pantheistic holism?',
    whyOftenOverlooked:
      'Its vast scale and symbolic splendor lead analytical readers to treat Avataṃsaka as pure literary fantasy rather than a precise radicalization of dependent origination.',
  },
  {
    id: 'pure-land-trikaya',
    name: 'Early Sukhāvatī Pure Land & Trikāya Doctrine',
    summary:
      'Unites early Pure Land sūtras (Larger & Smaller Sukhāvatīvyūha, Akṣobhyavyūha, Pratyutpanna Samādhi) with evolving Mahāyāna buddhology from the two-body contrast (rūpakāya/dharmakāya) to the mature Three Bodies (Trikāya: Dharmakāya, Saṃbhogakāya, Nirmāṇakāya).',
    coreTension:
      'How do concrete visualized Buddha-fields (Sukhāvatī, Abhirati) and compassionate savior vows cohere with anti-essentialist emptiness and non-theistic karma?',
    whyOftenOverlooked:
      'Pure Land is frequently ghettoized into later Japanese devotionalism, obscuring its 2nd-century Indian symbiosis with Pratyutpanna-samādhi visualization and emptiness.',
  },
];

export const addedLexicon: LexiconEntry[] = [
  {
    term: 'Śākyabhikṣu',
    transliteration: 'शाक्यभिक्षु (Skt.)',
    tradition: 'Indian Mahāyāna Epigraphy',
    meaning:
      'Literally "monk of the Śākya lineage"; the characteristic title adopted by Mahāyāna monastic donors in Indian inscriptions from the 4th–5th century CE onward alongside universal merit dedication.',
    source: 'Gupta & post-Gupta inscriptions at Mathurā, Sārnāth, Ajantā (Schopen 1979)',
    contrastTerm: 'Bhikṣu without Mahāyāna merit-dedication formula',
    teachingCue:
      'Epigraphic proof that once Mahāyāna became visible in stone, its primary donors were ordained monks and nuns—not anti-monastic laypeople.',
  },
  {
    term: 'Āraṇyaka',
    transliteration: 'आरण्यक (Skt.)',
    tradition: 'Early Ascetic Mahāyāna',
    meaning:
      'Forest-dweller; an ascetic monk living in wilderness seclusion outside settled town monasteries, idealized in early Mahāyāna texts like the Ugraparipṛcchā and Rāṣṭrapālaparipṛcchā.',
    source: 'Ugraparipṛcchā Sūtra; Rāṣṭrapālaparipṛcchā Sūtra',
    contrastTerm: 'Grāmāntavihārin (settled village/monastery-dwelling monk)',
    teachingCue:
      'Early Mahāyāna often represented an ascetic *conservative* critique of comfortable urban monasticism.',
  },
  {
    term: 'Vaipulya',
    transliteration: 'वैपुल्य (Skt.) / 方廣 (Chin.)',
    tradition: 'Early Mahāyāna Canonization',
    meaning:
      '"Extensive/expanded discourses"; an ancient canonical genre name (one of the 9 or 12 aṅgas) adopted by Mahāyāna sūtras to legitimate their cosmic scale and new teachings as authentic Buddhavacana.',
    source: 'Saddharmapuṇḍarīka; Aṣṭasāhasrikā; Mahāvyutpatti',
    contrastTerm: 'Sūtra / Geya (short prose and verse formats of early collections)',
    teachingCue:
      'Mahāyānists didn’t claim to invent a new canon from scratch—they expanded an already accepted canonical genre.',
  },
  {
    term: 'Svabhāva-śūnyatā',
    transliteration: 'स्वभावशून्यता (Skt.) / 自性空 (Chin.)',
    tradition: 'Prajñāpāramitā & Madhyamaka',
    meaning:
      'Emptiness of own-being/intrinsic nature; the thesis that all dharmas lack independent, self-grounded essence.',
    source: 'Aṣṭasāhasrikā Ch. 1; Pañcaviṃśatisāhasrikā',
    contrastTerm: 'Pudgala-śūnyatā alone (Śrāvaka/Vaibhāṣika position)',
    teachingCue:
      'Always ask "empty *of what*?" The exact answer in Prajñāpāramitā is "empty of svabhāva," not empty of conventional existence.',
  },
  {
    term: 'Anupalambha',
    transliteration: 'अनुपलम्भ (Skt.) / 無所得 (Chin.)',
    tradition: 'Prajñāpāramitā',
    meaning:
      'Non-apprehension / non-attainment; the realization that neither phenomena nor nirvāṇa nor wisdom can be pinned down as graspable substantial objects.',
    source: 'Prajñāpāramitāhṛdaya ("aprāptitvāt"); Aṣṭasāhasrikā Ch. 1',
    contrastTerm: 'Upalambha (reifying apprehension / objectification)',
    teachingCue:
      'The Heart Sūtra’s "no attainment" (aprāpti) does not deny awakening; it denies turning awakening into a trophy grasped by an ego.',
  },
  {
    term: 'Animitta',
    transliteration: 'अनिमित्त (Skt.) / 無相 (Chin.)',
    tradition: 'Prajñāpāramitā (Three Doors to Liberation)',
    meaning:
      'Signlessness; perceiving phenomena without seizing upon reified conceptual marks or essentialized characteristics (nimitta).',
    source: 'Vajracchedikā §§4, 5, 26; Aṣṭasāhasrikā',
    contrastTerm: 'Nimitta-grāha (seizing on marks/signs)',
    teachingCue:
      'In Vajracchedikā §5: "All signs are deceptive (mṛṣā); if one sees all signs as non-signs, one sees the Tathāgata."',
  },
  {
    term: 'Māyopama',
    transliteration: 'मायोपम (Skt.) / 如幻 (Chin.)',
    tradition: 'Prajñāpāramitā & Vimalakīrti',
    meaning:
      'Illusion-like; appearing vividly to experience through dependent conditions while devoid of the solid intrinsic reality ordinary perception projects onto it.',
    source: 'Aṣṭasāhasrikā Ch. 2; Vajracchedikā §32',
    contrastTerm: 'Dravyasat (substantially real in Abhidharma)',
    teachingCue:
      'An illusion still appears—that’s why karma works—yet lacks solid substance.',
  },
  {
    term: 'Tri-maṇḍala-pariśuddhi',
    transliteration: 'त्रिमण्डलपरिशुद्धि (Skt.) / 三輪清淨 (Chin.)',
    tradition: 'Prajñāpāramitā Ethics',
    meaning:
      'Purity of the three spheres (agent, recipient, and act/object), liberating ethical action from egoistic reification.',
    source: 'Pañcaviṃśatisāhasrikā; Vajracchedikā §4',
    contrastTerm: 'Sāsrava-dāna (tainted generosity bound up with self-other clinging)',
    teachingCue:
      'Threefold purity is emptiness translated directly into everyday ethics.',
  },
  {
    term: 'Bhūmi',
    transliteration: 'भूमि (Skt.) / 地 (Chin.) / sa (Tib.)',
    tradition: 'Bodhisattvayāna Path',
    meaning:
      'Stage or "ground" of the Bodhisattva career; classically systematized as ten progressive stages from Pramuditā ("Joyous") to Dharmameghā ("Cloud of Dharma").',
    source: 'Daśabhūmika Sūtra; Mahāvastu (proto-list)',
    contrastTerm: 'Śrāvaka Four Paths and Fruits (Srotāpanna through Arhat)',
    teachingCue:
      'Each bhūmi pairs a specific pāramitā with deeper non-dual realization and cosmic compassion.',
  },
  {
    term: 'Avaivartika',
    transliteration: 'अवैवर्तिक (Skt.) / 不退轉 (Chin.)',
    tradition: 'Bodhisattvayāna & Pure Land',
    meaning:
      'Irreversible / non-retrogressing; the decisive status where a Bodhisattva can no longer fall back into Śrāvaka quiescence or lower realms before Buddhahood.',
    source: 'Aṣṭasāhasrikā Ch. 17; Daśabhūmika (8th Bhūmi); Smaller Sukhāvatīvyūha',
    contrastTerm: 'Sābhoga / tentative early practice vulnerable to discouragement',
    teachingCue:
      'Notice how Pure Land sūtras promise *avaivartika* status in Sukhāvatī—democratizing what takes aeons in the Daśabhūmika!',
  },
  {
    term: 'Anutpattika-dharma-kṣānti',
    transliteration: 'अनुत्पत्तिकधर्मक्षान्ति (Skt.) / 無生法忍 (Chin.)',
    tradition: 'Prajñāpāramitā, Daśabhūmika & Sukhāvatī',
    meaning:
      'Patient acceptance/forbearance of the non-arising of all dharmas; profound fearless realization that no phenomenon inherently arises or perishes.',
    source: 'Daśabhūmika (8th Bhūmi); Larger Sukhāvatīvyūha; Vimalakīrti Ch. 1',
    contrastTerm: 'Anitya-saṃjñā alone (conventional perception of arising and passing)',
    teachingCue:
      'Here *kṣānti* does not mean tolerating insults—it means cognitive receptivity without panic before radical non-arising.',
  },
  {
    term: 'Vyākaraṇa',
    transliteration: 'व्याकरण (Skt.) / 授記 (Chin.)',
    tradition: 'Saddharmapuṇḍarīka & Early Mahāyāna',
    meaning:
      'Prophecy or formal prediction of future Buddhahood bestowed by a Buddha upon a Bodhisattva or newly awakened Śrāvaka.',
    source: 'Saddharmapuṇḍarīka Ch. 6, 8, 9, 12; Aṣṭasāhasrikā',
    contrastTerm: 'Aniyatāyatana (uncertain destiny without formal assurance)',
    teachingCue:
      'In the Lotus Sūtra, conferring vyākaraṇa on Śāriputra, Ānanda, and Devadatta seals Ekayāna as concrete destiny, not mere theory.',
  },
  {
    term: 'Neyārtha / Nītārtha',
    transliteration: 'नेयार्थ / नीतार्थ (Skt.) / 不了義 / 了義 (Chin.)',
    tradition: 'Mahāyāna Hermeneutics',
    meaning:
      'Provisional/interpretable meaning (neyārtha, requiring contextual qualification via upāya) versus definitive/explicit meaning (nītārtha).',
    source: 'Saddharmapuṇḍarīka Ch. 2–3; Akṣayamatinirdeśa Sūtra',
    contrastTerm: 'Flat literalism treating every canonical utterance as equal',
    teachingCue:
      'The master key of Buddhist canon-management: what one sūtra treats as nītārtha, another may reclassify as neyārtha.',
  },
  {
    term: 'Acintya-vimokṣa',
    transliteration: 'अचिन्त्यविमोक्ष (Skt.) / 不可思議解脫 (Chin.)',
    tradition: 'Vimalakīrtinirdeśa',
    meaning:
      'Inconceivable liberation; the Bodhisattva’s freedom from reified dualities of space, time, size, and purity, symbolized by fitting Mount Sumeru into a mustard seed.',
    source: 'Vimalakīrtinirdeśa Sūtra Ch. 5–6',
    contrastTerm: 'Tarkagocara (domain of ordinary discursive conceptual measurement)',
    teachingCue:
      '"Inconceivable" does not mean irrational chaos; it means uncontained by conceptual measurement (prapañca).',
  },
  {
    term: 'Kalyāṇamitra',
    transliteration: 'कल्याणमित्र (Skt.) / 善知識 (Chin.)',
    tradition: 'Gaṇḍavyūha & Early Mahāyāna',
    meaning:
      'Spiritual friend or noble mentor; in the Gaṇḍavyūha, any awakened or skillful guide—monastic or lay—who opens a specific gate of liberation for the pilgrim.',
    source: 'Gaṇḍavyūha Sūtra (53 kalyāṇamitras); Aṣṭasāhasrikā',
    contrastTerm: 'Pāpamitra (misleading companion reinforcing clinging)',
    teachingCue:
      'Sudhana’s 53 kalyāṇamitras prove spiritual mentorship isn’t monopolized by one institutional rank.',
  },
  {
    term: 'Sāgaramudrā-samādhi',
    transliteration: 'सागरमुद्रासमाधि (Skt.) / 海印三昧 (Chin.)',
    tradition: 'Avataṃsaka Sūtra',
    meaning:
      'Ocean-Seal Samādhi; the Buddha’s serene, boundless meditative clarity in which every phenomenon across past, present, and future reflects simultaneously without ripple.',
    source: 'Buddhāvataṃsaka Sūtra',
    contrastTerm: 'Nirodha-samāpatti (cessation trance halting mental phenomena)',
    teachingCue:
      'Unlike cessation-trance that blanks out appearances, Ocean-Seal Samādhi holds the entire cosmos effortlessly in reflection.',
  },
  {
    term: 'Buddhakṣetra',
    transliteration: 'बुद्धक्षेत्र (Skt.) / 佛土 (Chin.)',
    tradition: 'Sukhāvatī, Vimalakīrti & Early Mahāyāna',
    meaning:
      'Buddha-field; the cosmic sphere of a Buddha’s compassionate activity and soteriological environment, purified through bodhisattva vows and purified perception.',
    source: 'Vimalakīrtinirdeśa Ch. 1; Larger Sukhāvatīvyūha Sūtra',
    contrastTerm: 'Sahā-lokadhātu (ordinary world of endurance with mixed defilements)',
    teachingCue:
      'Two dimensions interact: the *purified vow-field* (Sukhāvatī) and *purified perception* of this very world (Vimalakīrti Ch. 1).',
  },
  {
    term: 'Praṇidhāna',
    transliteration: 'प्रणिधान (Skt.) / 本願 (Chin.)',
    tradition: 'Pure Land & Avataṃsaka',
    meaning:
      'Vow or resolute aspiration; specifically Dharmākara’s 48 vows establishing Sukhāvatī or Samantabhadra’s 10 great vows concluding the Gaṇḍavyūha.',
    source: 'Larger Sukhāvatīvyūha Sūtra; Bhadracarīpraṇidhāna',
    contrastTerm: 'Taṇhā / Kāma-chanda (craving motivated by egoistic possession)',
    teachingCue:
      'Vow is purified intentionality directed toward universal liberation—never selfish wishing.',
  },
  {
    term: 'Saṃbhogakāya',
    transliteration: 'सम्भोगकाय (Skt.) / 報身 (Chin.) / longs spyod rdzogs pa’i sku (Tib.)',
    tradition: 'Trikāya Buddhology',
    meaning:
      'Enjoyment Body or Body of Bliss; the radiant, transcendent form adorned with major and minor marks manifesting to advanced Bodhisattvas in pure Buddha-fields as the fruit of vast merit.',
    source: 'Suvarṇaprabhāsottama Sūtra Ch. 3; Mahāyānasūtrālaṃkāra',
    contrastTerm: 'Nirmāṇakāya (historical fleshly emanation visible to ordinary beings)',
    teachingCue:
      'Think of Saṃbhogakāya as the middle bridge solving how cosmic Buddhas like Amitābha or Vairocana appear with sublime form without dying at age eighty.',
  },
  {
    term: 'Pratyutpanna-samādhi',
    transliteration: 'प्रत्युत्पन्नसमाधि (Skt.) / 般舟三昧 (Chin.)',
    tradition: 'Early Visualization & Pure Land',
    meaning:
      'Samādhi of Standing Face-to-Face with the Present Buddhas; a seven-day meditative visualization of Amitābha culminating in realization that visualized Buddhas are empty and mind-manifested.',
    source: 'Pratyutpannabuddhasaṃmukhāvasthitasamādhi Sūtra (T418)',
    contrastTerm: 'Purely post-mortem rebirth devotion without meditative insight',
    teachingCue:
      'Bridges Pure Land visualization and Prajñāpāramitā emptiness in the very earliest dated Mahāyāna translation layer (179 CE).',
  },
];

export const addedConcepts: CoreConcept[] = [
  // origins-historiography (4)
  {
    id: 'mahayana-epigraphic-lag',
    name: 'Mahāyāna Epigraphic Lag & Śākyabhikṣu Inscriptions',
    tier: 'Advanced',
    subfield: 'origins-historiography',
    definition:
      'The three-century gap between early Chinese translations of Mahāyāna sūtras (late 2nd c. CE) and the earliest unambiguous Mahāyāna donative inscriptions in India (4th–5th c. CE), overwhelmingly left by ordained monks and nuns styled "Śākyabhikṣu."',
    intuitiveAnalogy:
      'Like an underground literary movement whose manuscripts are already exported abroad long before its members gain enough institutional clout to carve their names on public monuments at home.',
    mechanism:
      'Gregory Schopen demonstrated that inscriptions dedicating merit "for the attainment of supreme knowledge by all beings" (anuttarajñānāvāptaye) by donors calling themselves Śākyabhikṣu/Śākyabhikṣuṇī appear only in the Gupta period, showing early Mahāyāna lacked dominant public institutional control during the Kuṣāṇa era.',
    nuanceAndEdgeCases:
      'Absence of Mahāyāna formulas in Kuṣāṇa inscriptions does not prove non-existence in India—it proves early Mahāyānists either lacked institutional wealth for stone monuments or initially used standard non-Mahāyāna donor formulas.',
    argueAndTeachPlaybook:
      'Pair Lokakṣema’s 179 CE date with Schopen’s 4th-century epigraphic threshold to dismantle both "Mahāyāna conquered India overnight" and "Mahāyāna wasn’t Indian."',
    linkedConceptIds: ['bodhisattvayana-not-sect', 'cult-of-the-book'],
    linkedSuiteIds: ['councils-and-canonization', 'early-sectarianism'],
    primarySource: 'Gregory Schopen, "Mahāyāna in Indian Inscriptions" (1979); Lokakṣema colophons',
    recallAnchor: '179 CE in Chinese translation vs. 4th–5th c. CE in Indian stone (Śākyabhikṣu) = Epigraphic Lag.',
  },
  {
    id: 'forest-hermit-hypothesis',
    name: 'Forest-Ascetic Origin Hypothesis (Āraṇyaka Rigor)',
    tier: 'Advanced',
    subfield: 'origins-historiography',
    definition:
      'The historiographical model developed by Paul Harrison, Reginald Ray, Jan Nattier, and Daniel Boucher arguing that key early Mahāyāna currents grew out of conservative, wilderness-dwelling ascetic monks (āraṇyakas) critiquing lax settled urban monasteries.',
    intuitiveAnalogy:
      'Not hip urbanites loosening strict monastic vows, but wilderness purists accusing comfortable campus administrators of forgetting the original fire.',
    mechanism:
      'Early Ratnakūṭa sūtras such as the Ugraparipṛcchā, Rāṣṭrapālaparipṛcchā, and Maitreyasiṃhanāda vehemently denounce town-monks entangled with patrons and praise dwelling in forests, begging alms, and keeping austere dhūtaguṇa practices.',
    nuanceAndEdgeCases:
      'While powerful for texts like Ugraparipṛcchā, the forest model doesn’t fit every early Mahāyāna text equally—some Prajñāpāramitā and Lotus passages presuppose skilled scribal networks and urban monastery libraries.',
    argueAndTeachPlaybook:
      'Use Ugraparipṛcchā to refute the cliché that Mahāyāna lowered ascetic standards to attract lay crowds.',
    linkedConceptIds: ['bodhisattvayana-not-sect', 'stupa-versus-pustaka'],
    linkedSuiteIds: ['early-buddhist-praxis', 'early-sectarianism'],
    primarySource: 'Ugraparipṛcchā Sūtra; Rāṣṭrapālaparipṛcchā Sūtra',
    recallAnchor: 'Āraṇyaka monks criticized lax town vihāras—early Mahāyāna often raised, not lowered, ascetic rigor.',
  },
  {
    id: 'stupa-versus-pustaka',
    name: 'Stūpa Cult vs. Book-Shrine Shift',
    tier: 'Intermediate',
    subfield: 'origins-historiography',
    definition:
      'The polemical realignment in early Mahāyāna sūtras that subordinated physical relic-stūpa worship (associated with Akira Hirakawa’s rejected origin theory) beneath copying, reciting, and venerating written Mahāyāna manuscripts.',
    intuitiveAnalogy:
      'Shifting sacred gravity from a founder’s tomb to a living constitution: the tomb preserves past bones, whereas the book reproduces awakening in present minds.',
    mechanism:
      'Sūtras such as Aṣṭasāhasrikā Ch. 3–5 argue that relic stūpas deserve veneration solely because the Buddha’s body was perfected by Prajñāpāramitā; therefore honoring the mother (the sūtra) vastly surpasses honoring her offspring (relics).',
    nuanceAndEdgeCases:
      'David Drewes and others caution that "book worship" rhetoric was partly self-promotional advertising for new sūtras rather than proof of isolated book-cult sects totally divorced from stūpas (consider Lotus Ch. 11’s Prabhūtaratna Stūpa!).',
    argueAndTeachPlaybook:
      'Contrast Aṣṭasāhasrikā Ch. 3 (book outranks relics) with Lotus Ch. 11 (stūpa houses living Dharma) to show Mahāyāna both contested and re-appropriated stūpa symbolism.',
    linkedConceptIds: ['cult-of-the-book', 'mahayana-epigraphic-lag'],
    linkedSuiteIds: ['councils-and-canonization', 'buddhavacana-nikayas'],
    primarySource: 'Aṣṭasāhasrikā Ch. 3–5; Saddharmapuṇḍarīka Ch. 10–11',
    recallAnchor: 'Relics get sanctity from Dharma; therefore the Prajñāpāramitā book outranks gold stūpas.',
  },
  {
    id: 'vaipulya-buddhavacana',
    name: 'Vaipulya & Visionary Buddhavacana Legitimation',
    tier: 'Intermediate',
    subfield: 'origins-historiography',
    definition:
      'The hermeneutical strategies early Mahāyāna sūtras used to counter Nikāya charges of fabrication—appealing to the classical Vaipulya genre, visionary encounters with living Buddhas in samādhi, and the maxim "whatever is well-spoken is the word of the Buddha."',
    intuitiveAnalogy:
      'Not forging an unrelated book, but claiming an unbroken direct broadcast from the awakened source—validated by inner conformity to Dharma rather than a closed postal stamp from 400 BCE.',
    mechanism:
      'Confronted with the objection "We never heard this in our Āgamas!", early sūtras employed three legitimations: (1) Aśokan/Nikāya criterion ("whatever agrees with Dharma/emptiness is Buddhavacana"), (2) secret preservation in Nāga realms until listeners matured, and (3) direct visionary transmission via samādhi (Pratyutpanna).',
    nuanceAndEdgeCases:
      'Mainstream Nikāya scholiasts (like Sarvāstivādins and Theravādins) rejected these claims using the Four Great Authorities (Mahāpadeśa), demanding strict chain-of-custody back to the First Council.',
    argueAndTeachPlaybook:
      'Connect this directly back to Suite 04 (Councils & Canonization): Mahāyāna expands the criteria of *buddhavacana* from historical chain-of-custody to soteriological coherence and meditative revelation.',
    linkedConceptIds: ['bodhisattvayana-not-sect', 'pratyutpanna-samadhi-visualization'],
    linkedSuiteIds: ['councils-and-canonization', 'buddhavacana-nikayas'],
    primarySource: 'Pratyutpanna Samādhi Sūtra; Aṣṭasāhasrikā; AN 8.53/Adhyāśayasaṃcodana echo',
    recallAnchor: 'Three defenses of new sūtras: Vaipulya genre, Dharma-congruence ("well-spoken"), and living samādhi revelation.',
  },

  // prajnaparamita-core (6)
  {
    id: 'astasahasrika-dharma-emptiness',
    name: 'Aṣṭasāhasrikā’s Dharma-Nairātmya (Emptiness of All Dharmas)',
    tier: 'Basic',
    subfield: 'prajnaparamita-core',
    definition:
      'The foundational thesis of the 8,000-line Perfection of Wisdom Sūtra that not only composite persons (pudgala) but every elementary Abhidharma factor (dharma)—including skandhas, Bodhisattvas, and Buddhahood—lacks intrinsic own-being (svabhāva).',
    intuitiveAnalogy:
      'Abhidharma dismantled a chariot into wooden spokes and axles; Aṣṭasāhasrikā dismantles even the spokes and axles into empty conceptual designations.',
    mechanism:
      'Repeatedly in Ch. 1, Subhūti searches for "Bodhisattva" and "Prajñāpāramitā" among the five skandhas and finds no intrinsic entity; when a Bodhisattva hears this and feels neither terror nor despair (anuttrāsa), they stand in Prajñāpāramitā.',
    nuanceAndEdgeCases:
      'Aṣṭasāhasrikā famously insists that "the mind’s essential nature is luminous" (prakṛtiś cittasya prabhāsvarā)—though here luminosity signifies natural non-defilement and emptiness rather than a substantial cosmic soul.',
    argueAndTeachPlaybook:
      'Highlight the psychological litmus test in Aṣṭasāhasrikā Ch. 1: genuine insight produces fearlessness before emptiness, whereas partial insight triggers existential terror.',
    linkedConceptIds: ['form-emptiness-identity', 'anupalambha-non-apprehension'],
    linkedSuiteIds: ['sarvastivada-vaibhasika', 'nagarjuna-madhyamaka'],
    primarySource: 'Aṣṭasāhasrikā Prajñāpāramitā, Ch. 1 (Sarvākārajñatācaryā)',
    recallAnchor: 'Not just no-self in persons, but no-self in dharmas: even "Bodhisattva" cannot be found.',
  },
  {
    id: 'vajracchedika-triadic-negation',
    name: 'Vajracchedikā Triadic Formula ("X is not X, therefore called X")',
    tier: 'Intermediate',
    subfield: 'prajnaparamita-core',
    definition:
      'The Diamond Sūtra’s signature dialectical syntax—affirming conventional designation X precisely by negating X’s putative intrinsic essence (svabhāva).',
    intuitiveAnalogy:
      'Like saying "a melody is not an object, therefore it is truly a melody": only by refusing to freeze notes into bricks does music flow.',
    mechanism:
      'Applied across world-systems, the Tathāgata’s 32 marks, Buddha-dharmas, and patience, the three-step rhythm shatters essentialism (Step 2) without sliding into silence-nihilism that bans helpful speech (Step 3).',
    nuanceAndEdgeCases:
      'In Kumārajīva’s Chinese translation ("即非...是名..."), this formula became the structural blueprint for Tiantai, Huayan, and Chan dialectics—and later D.T. Suzuki’s "logic of soku-hi" (is/not).',
    argueAndTeachPlaybook:
      'Teach students to paraphrase the formula explicitly as "X is not [self-existent] X; therefore it is [dependently/conventionally] called X." Instantly dissolves pseudo-contradiction.',
    linkedConceptIds: ['prajnaparamita-non-abiding', 'anupalambha-non-apprehension'],
    linkedSuiteIds: ['nagarjuna-madhyamaka', 'japanese-modern-kyoto'],
    primarySource: 'Vajracchedikā Prajñāpāramitā Sūtra §§8, 13, 14, 17, 21',
    recallAnchor: 'X → not-svabhāva-X → therefore validly named X: essentialism slain, convention rescued.',
  },
  {
    id: 'animitta-apranihita-sunyata',
    name: 'Three Doors to Liberation (Śūnyatā, Animitta, Apraṇihita)',
    tier: 'Intermediate',
    subfield: 'prajnaparamita-core',
    definition:
      'The contemplative triad of emptiness (no intrinsic essence), signlessness (no reified perceptual/conceptual marks), and wishlessness (no craving-based projection toward outcomes).',
    intuitiveAnalogy:
      'Three unlocked doors out of a prison room: dropping the belief the walls are solid (emptiness), dropping the obsession with decorating them (signlessness), and dropping the frantic urge to build a fantasy room elsewhere (wishlessness).',
    mechanism:
      'While early Nikāyas already grouped these three concentrations, Prajñāpāramitā fuses them with bodhisattva compassion: realizing signlessness prevents turning meditation achievements or Bodhisattva deeds into ego-badges.',
    nuanceAndEdgeCases:
      'Crucial caveat in Aṣṭasāhasrikā: a Bodhisattva enters the three doors *without* prematurely realizing the "reality-limit" (bhūtakoṭi) as an exit out of saṃsāra until upāya and compassion are complete.',
    argueAndTeachPlaybook:
      'Explain why *apraṇihita* (wishlessness) doesn’t contradict *praṇidhāna* (bodhisattva vow): wishlessness abandons *egoistic craving* for conditioned rewards, whereas vow operates non-dually for others.',
    linkedConceptIds: ['prajnaparamita-non-abiding', 'tri-mandala-parisuddhi'],
    linkedSuiteIds: ['early-buddhist-praxis', 'theravada-abhidhamma'],
    primarySource: 'Aṣṭasāhasrikā Ch. 18–20; Pañcaviṃśatisāhasrikā',
    recallAnchor: 'Śūnyatā (no essence), Animitta (no seized mark), Apraṇihita (no craving projection) = 3 Vimokṣamukhas.',
  },
  {
    id: 'mayopama-all-dharmas',
    name: 'Māyopama-Dharmatā (All Dharmas as Illusion-Like)',
    tier: 'Basic',
    subfield: 'prajnaparamita-core',
    definition:
      'The Prajñāpāramitā simile comparing all conditioned phenomena—and shockingly even nirvāṇa—to magical illusions, mirages, echoes, and dreams that appear vividly yet lack substantial reality.',
    intuitiveAnalogy:
      'A skilled magician conjuring an illusory elephant: spectators clearly see tusks and movement, yet there is no real flesh-and-blood animal to chain or ride.',
    mechanism:
      'By separating phenomenal appearance (ākāra / prabhāsa) from substantial essence (svabhāva), the māyopama doctrine explains how karmic causality, suffering, and teaching work seamlessly without needing rigid substances.',
    nuanceAndEdgeCases:
      'In Aṣṭasāhasrikā Ch. 2, Subhūti shocks the gods by declaring that even nirvāṇa is illusion-like (māyopama)—meaning if there were any dharma exceeding nirvāṇa, even that would be like a dream or magical show.',
    argueAndTeachPlaybook:
      'Always distinguish "illusion-like" (māyopama: functionally appearing, empty of svabhāva) from "non-existent" (asat / horn of a hare).',
    linkedConceptIds: ['form-emptiness-identity', 'astasahasrika-dharma-emptiness'],
    linkedSuiteIds: ['nagarjuna-madhyamaka', 'sautrantika-critique'],
    primarySource: 'Aṣṭasāhasrikā Ch. 2; Vajracchedikā §32',
    recallAnchor: 'A mirage appears clearly yet quenches no thirst: māyopama denies solidity, not appearance.',
  },
  {
    id: 'anupalambha-non-apprehension',
    name: 'Anupalambha & Aprāpti (Non-Apprehension / Non-Attainment)',
    tier: 'Advanced',
    subfield: 'prajnaparamita-core',
    definition:
      'The epistemic and soteriological culmination of Prajñāpāramitā in which no dharma is apprehended as an object (anupalambha) and nirvāṇa is realized precisely through "non-attainment" (aprāpti).',
    intuitiveAnalogy:
      'Searching carefully everywhere in a dark room for a ghost—the "discovery" is not catching a ghost in a jar, but realizing there was never a ghost to catch.',
    mechanism:
      'Abhidharma (especially Sarvāstivāda) modeled liberation via *prāpti* (a real dissociated possession-factor linking a person to cessation). The Heart Sūtra’s "no wisdom, and no attainment (aprāptitvāt)" directly strikes down that reified possession-model.',
    nuanceAndEdgeCases:
      'Aprāpti does NOT mean Bodhisattvas fail to wake up! As the very next line of the Heart Sūtra states, "by relying on Prajñāpāramitā, the Bodhisattva has no mental obstruction... and attains unsurpassed complete awakening."',
    argueAndTeachPlaybook:
      'Link *aprāptitvāt* in the Heart Sūtra directly back to Vaibhāṣika *prāpti* (Suite 07) to show its razor-sharp polemical edge.',
    linkedConceptIds: ['form-emptiness-identity', 'prajnaparamita-non-abiding'],
    linkedSuiteIds: ['sarvastivada-vaibhasika', 'sautrantika-critique'],
    primarySource: 'Prajñāpāramitāhṛdaya Sūtra; Aṣṭasāhasrikā Ch. 1',
    recallAnchor: 'No prāpti-trophy to grab: non-attainment of substantial dharmas IS how nirvāṇa-without-obstruction happens.',
  },
  {
    id: 'hrdaya-mantra-pedagogy',
    name: 'Heart Sūtra Mantra & Performative Distillation',
    tier: 'Intermediate',
    subfield: 'prajnaparamita-core',
    definition:
      'The concluding summation of the Heart Sūtra—declaring Prajñāpāramitā to be the "great mantra, great knowledge-mantra, unsurpassed mantra" culminating in *gate gate pāragate pārasaṃgate bodhi svāhā* ("gone, gone, gone beyond, gone utterly beyond, awakening, hail!").',
    intuitiveAnalogy:
      'After an exhaustive structural critique removes every metaphysical crutch, the mantra acts like a verbal push across the threshold—celebrating active crossing rather than descriptive mapping.',
    mechanism:
      'The Heart Sūtra fuses two modes: analytic negation (deconstructing the 5 skandhas, 18 dhātus, 12 links, and 4 truths) and liturgical/mantric performativity (condensing the entire 25,000-line wisdom teaching into a transportable sonic seal).',
    nuanceAndEdgeCases:
      'The mantra does not introduce a secret magical deity; *pāragate* ("gone to the other shore") phonetically echoes *pāramitā* ("gone beyond"), turning philosophical non-abiding into dynamic imperative.',
    argueAndTeachPlaybook:
      'Show how the Heart Sūtra bridges early analytical Prajñāpāramitā and the later dhāraṇī/mantra cultures that eventually fed Vajrayāna.',
    linkedConceptIds: ['form-emptiness-identity', 'cult-of-the-book'],
    linkedSuiteIds: ['vajrayana-tantra', 'chan-and-zen-philosophy'],
    primarySource: 'Prajñāpāramitāhṛdaya Sūtra (closing section)',
    recallAnchor: 'Gate gate pāragate: the mantra turns philosophical emptiness into an embodied leap beyond clinging.',
  },

  // bodhicitta-paramitas (6)
  {
    id: 'six-paramitas-architecture',
    name: 'Architecture of the Six Pāramitās',
    tier: 'Basic',
    subfield: 'bodhicitta-paramitas',
    definition:
      'The sequential and synergistic cultivation of generosity (dāna), ethical discipline (śīla), patience (kṣānti), vigorous effort (vīrya), meditative concentration (dhyāna), and wisdom (prajñā) as the curriculum of Bodhisattva awakening.',
    intuitiveAnalogy:
      'Five strong travelers (dāna through dhyāna) who have sturdy legs but cannot see, guided safely to the destination by one clear-eyed navigator (prajñā).',
    mechanism:
      'Each perfection supports the next: material detachment (dāna) enables moral restraint (śīla), which stabilizes tolerance under provocation (kṣānti), sustaining tireless energy (vīrya) for deep samādhi (dhyāna), which focuses insight into emptiness (prajñā)—and prajñā loops back to purify all five.',
    nuanceAndEdgeCases:
      'When expanded to ten pāramitās in the Daśabhūmika Sūtra, four additional perfections—skillful means (upāya-kauśalya), vow (praṇidhāna), power (bala), and transcendent knowledge (jñāna)—map onto bhūmis 7–10, detailing post-emptiness cosmic activity.',
    argueAndTeachPlaybook:
      'Always emphasize the feedback loop: prajñā is #6 in sequence yet functionally precedes and transforms #1–#5 into true pāramitās.',
    linkedConceptIds: ['tri-mandala-parisuddhi', 'ten-bhumis-ascent', 'ksanti-beyond-ego'],
    linkedSuiteIds: ['early-buddhist-praxis', 'tibetan-scholasticism'],
    primarySource: 'Aṣṭasāhasrikā; Ratnaguṇasaṃcayagāthā; Daśabhūmika Sūtra',
    recallAnchor: 'Dāna–Śīla–Kṣānti–Vīrya–Dhyāna are blind legs; Prajñā is the seeing eye making them transcendent.',
  },
  {
    id: 'ten-bhumis-ascent',
    name: 'The Ten Bodhisattva Bhūmis (Daśabhūmika)',
    tier: 'Advanced',
    subfield: 'bodhicitta-paramitas',
    definition:
      'The ten-stage progressive map of the Bodhisattva path—from Pramuditā ("Joyous," direct realization of emptiness and bodhicitta) through Acalā (8th, irreversible spontaneity) to Dharmameghā ("Cloud of Dharma," 10th, abhiṣeka consecration for Buddhahood).',
    intuitiveAnalogy:
      'Like ascending a ten-story observatory: the first floor already looks directly over the city of emptiness, floors 2–7 refine technique with effort, floor 8 switches to effortless autopilot, and floor 10 stands beneath the open sky of omniscience.',
    mechanism:
      'Each bhūmi matches one of the ten pāramitās, systematically clearing both afflictive obscurations (kleśāvaraṇa) and cognitive obscurations (jñeyāvaraṇa), expanding the Bodhisattva’s miraculous capacity to manifest across innumerable worlds.',
    nuanceAndEdgeCases:
      'Earlier proto-Mahāyāna lists existed—notably the Lokottaravāda *Mahāvastu*’s quite different ten bhūmis and the Aṣṭasāhasrikā’s occasional alternative lists—before the Daśabhūmika’s nomenclature became standard.',
    argueAndTeachPlaybook:
      'Pinpoint the three dramatic turning points: 1st bhūmi (entering noble path via direct emptiness), 6th bhūmi (realizing dependent origination as cittamātra), and 8th bhūmi (spontaneous irreversibility).',
    linkedConceptIds: ['six-paramitas-architecture', 'dasabhumika-cittamatra-verse', 'paramita-of-upaya-kausalya'],
    linkedSuiteIds: ['yogacara-cittamatra', 'tibetan-scholasticism'],
    primarySource: 'Daśabhūmika Sūtra (Avataṃsaka Ch. 26); Mahāvastu',
    recallAnchor: '1st Joyous (direct emptiness) → 6th Face-to-Face (cittamātra) → 8th Immovable (effortless) → 10th Cloud of Dharma.',
  },
  {
    id: 'tri-mandala-parisuddhi',
    name: 'Threefold Purity (Tri-maṇḍala-pariśuddhi)',
    tier: 'Intermediate',
    subfield: 'bodhicitta-paramitas',
    definition:
      'The ethical-contemplative principle that an act of generosity, discipline, or patience becomes truly transcendent only when the agent does not reify actor, recipient, or action.',
    intuitiveAnalogy:
      'When your right hand passes water to your left hand—helpful action occurs cleanly without the right hand demanding gratitude or keeping a debt ledger.',
    mechanism:
      'By applying śūnyatā across the three grammatical/phenomenological poles of action (kartṛ, karman, karaṇa/saṃpradāna), threefold purity severs moral pride, transactional expectation of reward, and resentment toward recipients.',
    nuanceAndEdgeCases:
      'Threefold purity does not make the agent indifferent to *effectiveness* (giving poison instead of food); conventional discernment of what relieves suffering sharpens when ego-anxiety drops.',
    argueAndTeachPlaybook:
      'Contrast "pure giving" (tri-maṇḍala-pariśuddhi) with "merit-investment giving" (seeking status or heavenly rebirth in Vajracchedikā §4).',
    linkedConceptIds: ['bodhicitta-dual-structure', 'six-paramitas-architecture'],
    linkedSuiteIds: ['early-buddhist-praxis', 'engaged-buddhism-ecophilosophy'],
    primarySource: 'Vajracchedikā §4; Pañcaviṃśatisāhasrikā',
    recallAnchor: 'No ego-giver, no indebted recipient, no reified gift = Threefold Purity.',
  },
  {
    id: 'sarvajnata-vs-ksayajnana',
    name: 'Omniscience Taxonomy vs. Śrāvaka Cessation Knowledge',
    tier: 'Expert',
    subfield: 'bodhicitta-paramitas',
    definition:
      'The epistemic differentiation between Śrāvaka attainment—framed as kṣayajñāna (knowledge of the destruction of defilements) or limited knowledge of the aggregates—and the Buddha’s sarvākārajñatā (omniscience of all aspects and skillful means).',
    intuitiveAnalogy:
      'Healing your own fever (kṣayajñāna) versus mastering comprehensive clinical medicine for every possible pathology across countless patients (sarvākārajñatā).',
    mechanism:
      'Large Prajñāpāramitā sūtras argue that Śrāvakas purify afflictive obscurations (kleśāvaraṇa) enough to halt personal rebirth, yet leave subtle cognitive obscurations (jñeyāvaraṇa) intact and lack the panoramic mastery of paths (mārgajñatā) needed to liberate diverse worlds.',
    nuanceAndEdgeCases:
      'This distinction enabled Mahāyāna thinkers to honor Arhats’ genuine freedom from personal greed and hatred while maintaining a massive epistemic gulf justifying the arduous Bodhisattva path.',
    argueAndTeachPlaybook:
      'Use the kleśāvaraṇa / jñeyāvaraṇa split to explain cleanly *what* an Arhat achieves vs. *what* remains uniquely Buddhahood.',
    linkedConceptIds: ['apratisthita-nirvana', 'ten-bhumis-ascent'],
    linkedSuiteIds: ['sarvastivada-vaibhasika', 'theravada-abhidhamma'],
    primarySource: 'Pañcaviṃśatisāhasrikā; Aṣṭasāhasrikā',
    recallAnchor: 'Arhat = afflictive defilements ended (kṣayajñāna); Buddha = cognitive obstructions cleared + all paths mastered (sarvākārajñatā).',
  },
  {
    id: 'ksanti-beyond-ego',
    name: 'Kṣānti Beyond Ego (Non-Self Patience & Non-Arising)',
    tier: 'Intermediate',
    subfield: 'bodhicitta-paramitas',
    definition:
      'The two-layered Mahāyāna depth of kṣānti: ethical forbearance toward hostile beings rooted in non-self (as in King Kali’s dismemberment), and ontological receptivity to emptiness/non-arising (anutpattika-dharma-kṣānti).',
    intuitiveAnalogy:
      'Punching empty air: a fist hurts only what braces rigidly against it; without an ego-wall, aggression finds nothing solid to bruise.',
    mechanism:
      'Ordinary patience suppresses anger while still thinking "he insulted *me*." Prajñāpāramitā patience cuts the root by dissolving *ātma-saṃjñā* and eventually recognizing that neither striker nor struck intrinsically arises.',
    nuanceAndEdgeCases:
      'Forgiveness rooted in emptiness does not equal passive collusion with injustice—compassionate intervention (upāya) can resist harm firmly without hatred.',
    argueAndTeachPlaybook:
      'Show how *kṣānti* brilliantly bridges ethical character (enduring harm) and metaphysical insight (accepting non-arising without terror).',
    linkedConceptIds: ['six-paramitas-architecture', 'vajracchedika-triadic-negation'],
    linkedSuiteIds: ['early-buddhist-praxis', 'nagarjuna-madhyamaka'],
    primarySource: 'Vajracchedikā §14; Daśabhūmika (3rd & 8th Bhūmis)',
    recallAnchor: 'No ātma-saṃjñā = anger has no hook; Dharma-kṣānti = fearlessness before non-arising.',
  },
  {
    id: 'paramita-of-upaya-kausalya',
    name: 'Upāya-Kauśalya as Seventh Pāramitā & Ethical Casuistry',
    tier: 'Advanced',
    subfield: 'bodhicitta-paramitas',
    definition:
      'The elevation of skillful means to the seventh perfection in the Daśabhūmika and dedicated texts like the Upāyakauśalya Sūtra—empowering advanced Bodhisattvas to adapt or even conditionally override conventional rules out of pure, non-selfish compassion.',
    intuitiveAnalogy:
      'An emergency surgeon breaking a patient’s ribs during CPR to restart a stopped heart: technically a physical injury, ethically an act of life-saving care.',
    mechanism:
      'In the Upāyakauśalya Sūtra’s famous ship-captain story (a past life of Śākyamuni as Captain Great Compassionate), the Bodhisattva kills a pirate plotting to murder 500 merchants in order to save the merchants’ lives AND spare the pirate hell-karma, willingly accepting karmic risk himself.',
    nuanceAndEdgeCases:
      'Strict guardrails govern this exception: (1) zero personal anger or self-interest, (2) full willingness to bear karmic suffering oneself, and (3) impossibility of alternative rescue. Without those, "upāya" degenerates into dangerous moral rationalization.',
    argueAndTeachPlaybook:
      'Bring up the Ship Captain case in ethics seminars to test students’ grasp of deontological Vinaya vs. Mahāyāna compassionate consequentialism.',
    linkedConceptIds: ['ekayana-upaya', 'ten-bhumis-ascent'],
    linkedSuiteIds: ['early-buddhist-praxis', 'engaged-buddhism-ecophilosophy'],
    primarySource: 'Upāyakauśalya Sūtra; Daśabhūmika Sūtra (7th Bhūmi)',
    recallAnchor: '7th Pāramitā: Upāya allows compassionate rule-exception ONLY with zero selfishness and full karmic accountability.',
  },

  // lotus-ekayana-upaya (5)
  {
    id: 'parable-of-burning-house',
    name: 'Parable of the Burning House & Three Carts',
    tier: 'Basic',
    subfield: 'lotus-ekayana-upaya',
    definition:
      'The foundational Lotus Sūtra parable (Ch. 3) in which a father rescues oblivious children from a blazing mansion by promising goat, deer, and ox carts outside, then bestows a single peerless Great White Ox Cart on all.',
    intuitiveAnalogy:
      'Telling toddlers absorbed in video games that ice-cream trucks are parked down the street so they bolt out of a house filling with smoke.',
    mechanism:
      'The blazing dilapidated mansion represents the triple world (kāma, rūpa, ārūpya) consumed by aging, sickness, and death; the toy carts symbolize the three provisional vehicles; the Great White Ox Cart reveals Ekayāna Buddhahood as the sole final reality.',
    nuanceAndEdgeCases:
      'Unlike an ordinary bait-and-switch that gives *less* than promised, the father fulfills every child with an infinitely superior vehicle—clearing the Buddha of lying (mṛṣāvāda).',
    argueAndTeachPlaybook:
      'Map every element clearly in class: Father = Buddha, Children = beings, Fire = dukkha/kleśas, 3 carts = triyāna, Great White Ox Cart = Ekayāna.',
    linkedConceptIds: ['ekayana-upaya', 'triyana-provisionality'],
    linkedSuiteIds: ['buddhavacana-nikayas', 'chinese-buddhist-schools'],
    primarySource: 'Saddharmapuṇḍarīka Sūtra, Ch. 3 (Aupamya)',
    recallAnchor: 'Burning Triple World + 3 Provisional Toy Carts → 1 Peerless Great White Ox Cart (Ekayāna).',
  },
  {
    id: 'triyana-provisionality',
    name: 'Triyāna as Provisional Accommodation (Neyārtha)',
    tier: 'Intermediate',
    subfield: 'lotus-ekayana-upaya',
    definition:
      'The Lotus Sūtra’s hermeneutical thesis that teaching Śrāvakayāna, Pratyekabuddhayāna, and Bodhisattvayāna as three separate ultimate destinies was an interpretable expedient (neyārtha), now superseded by the definitive (nītārtha) disclosure of Ekayāna.',
    intuitiveAnalogy:
      'Different bus routes marked "Downtown," "Midtown," and "Harbor" that all secretly converge onto the single high-speed main terminal once passengers board.',
    mechanism:
      'Chapter 2 declares that Buddhas appear in the world for "one great cause" (ekakṛtya): to open, demonstrate, awaken, and lead all beings into Buddha-insight. Five thousand arrogant monks famously walk out when hearing this—illustrating that Ekayāna demands humility before provisional limits.',
    nuanceAndEdgeCases:
      'Not all Mahāyāna schools accepted Lotus universalism unconditionally! Later Yogācāra (Sandhinirmocana / Faxiang) reversed the hierarchy, treating *Ekayāna* as provisional and asserting fixed spiritual lineages (pañcagotra), including icchantikas.',
    argueAndTeachPlaybook:
      'Flag the later Indian/East Asian split between Lotus *Ekayāna* (everyone becomes a Buddha) and Yogācāra *Triyāna/gotra* realism—essential context for Suites 11, 12, and 15.',
    linkedConceptIds: ['ekayana-upaya', 'universal-vyakarana-prophecy', 'conjured-city-sramana-rest'],
    linkedSuiteIds: ['yogacara-cittamatra', 'tathagatagarbha-synthesis', 'chinese-buddhist-schools'],
    primarySource: 'Saddharmapuṇḍarīka Sūtra, Ch. 2 (Upāyakauśalya)',
    recallAnchor: 'One Great Cause of Buddhas’ appearing = revealing Triyāna as neyārtha and Buddhayāna as nītārtha.',
  },
  {
    id: 'tathagata-lifespan-chapter-16',
    name: 'Immeasurable Lifespan of the Tathāgata (Ch. 16)',
    tier: 'Advanced',
    subfield: 'lotus-ekayana-upaya',
    definition:
      'The revolutionary buddhological disclosure in Lotus Ch. 16 that Śākyamuni did not attain awakening for the first time at Bodh Gayā, but awakened countless kalpas ago and uses apparent birth and parinirvāṇa purely as pedagogical upāya.',
    intuitiveAnalogy:
      'A master physician leaving town and sending false news of his death so stubborn, poisoned children finally drink the medicine he left on the table.',
    mechanism:
      'Just as the parable of the Prodigal Son (Ch. 4) and Medicinal Herbs (Ch. 5) illustrate patient conditioning, Ch. 16’s Physician parable explains why a constantly present Buddha would breed spiritual laziness—making apparent death necessary to awaken urgency.',
    nuanceAndEdgeCases:
      'In Tiantai/Nichiren exegesis, Ch. 16 marks the transition from the "trace teaching" (shaku-mon, Chs. 1–14, historical Śākyamuni) to the "origin teaching" (hon-mon, Chs. 15–28, eternal/primordial awakening).',
    argueAndTeachPlaybook:
      'Show how Ch. 16 bridges historical biography (Nirmāṇakāya) and cosmic permanence (Dharmakāya/Saṃbhogakāya) without turning the Buddha into an anthropomorphic Vedic creator.',
    linkedConceptIds: ['ekayana-upaya', 'trikaya-dharmakaya-axis', 'sambhogakaya-celestial-assembly'],
    linkedSuiteIds: ['chinese-buddhist-schools', 'tathagatagarbha-synthesis'],
    primarySource: 'Saddharmapuṇḍarīka Sūtra, Ch. 16 (Tathāgatāyuṣpramāṇa)',
    recallAnchor: 'Bodh Gayā and Kuśinagara are upāya-stages; the Physician fakes absence to cure complacency.',
  },
  {
    id: 'universal-vyakarana-prophecy',
    name: 'Universal Vyākaraṇa (Prophecy of Buddhahood)',
    tier: 'Intermediate',
    subfield: 'lotus-ekayana-upaya',
    definition:
      'The Lotus Sūtra’s systematic bestowal of definite predictions of future Buddhahood upon Arhats (Śāriputra, Mahākāśyapa, Subhūti, Ānanda), nuns (Mahāprajāpatī, Yaśodharā), the schismatic Devadatta, and the young Nāga Princess.',
    intuitiveAnalogy:
      'Converting a graduation list once reserved for an elite five-person honors seminar into an open covenant guaranteeing every enrolled being eventually reaches the summit.',
    mechanism:
      'By naming specific future Buddha-lands and titles for figures historically typecast as "finished Arhats" or "irredeemable traitors," the sūtra dramatizes Ekayāna concretely and erases permanent exclusion.',
    nuanceAndEdgeCases:
      'In Ch. 12, the Nāga Princess performs an instant transformation into a male body before displaying Buddhahood—revealing both radical soteriological inclusion and unresolved gender conventions inside Indian narrative culture.',
    argueAndTeachPlaybook:
      'Contrast the Nāga Princess’s swift sex change (Lotus Ch. 12) with the Goddess’s refusal of essential gender (Vimalakīrti Ch. 7).',
    linkedConceptIds: ['ekayana-upaya', 'goddess-sariputra-nonduality'],
    linkedSuiteIds: ['buddhavacana-nikayas', 'tathagatagarbha-synthesis'],
    primarySource: 'Saddharmapuṇḍarīka Sūtra, Chs. 6, 8, 9, 12, 13',
    recallAnchor: 'Śāriputra, nuns, Devadatta, Nāga Princess: universal vyākaraṇa makes Ekayāna personal destiny.',
  },
  {
    id: 'conjured-city-sramana-rest',
    name: 'The Conjured City (Arhatship as Compassionate Rest)',
    tier: 'Intermediate',
    subfield: 'lotus-ekayana-upaya',
    definition:
      'The Lotus Sūtra Ch. 7 parable depicting Śrāvaka nirvāṇa not as an error or illusion of Māra, but as a provisional phantom oasis conjured by the skilled guide to prevent exhausted travelers from abandoning the journey.',
    intuitiveAnalogy:
      'A base camp at 14,000 feet on Everest: you cannot stay there forever if your goal is the summit, yet without that halfway camp most climbers would collapse and quit.',
    mechanism:
      'Balances deep respect for early Buddhist cessation practices with Mahāyāna critique: once rested from saṃsāric terror, the guide dissolves the city and points to the nearby Place of Jewels (sarvajñatā).',
    nuanceAndEdgeCases:
      'Avoids sectarian hostility: the guide *himself* builds the city, validating Śrāvaka texts as authentic Dharma rescue.',
    argueAndTeachPlaybook:
      'Use Ch. 7 whenever students ask whether Mahāyāna rejects Arhats’ enlightenment as fake: it affirms their relief while reopening their horizon.',
    linkedConceptIds: ['ekayana-upaya', 'triyana-provisionality'],
    linkedSuiteIds: ['early-buddhist-praxis', 'early-sectarianism'],
    primarySource: 'Saddharmapuṇḍarīka Sūtra, Ch. 7 (Pūrvayoga)',
    recallAnchor: 'Halfway oasis in 500-yojana wilderness: Arhatship is real compassionate rest, not final destination.',
  },

  // vimalakirti-advaya (5)
  {
    id: 'acintya-vimoksa-inconceivable',
    name: 'Acintya-Vimokṣa (Inconceivable Liberation)',
    tier: 'Advanced',
    subfield: 'vimalakirti-advaya',
    definition:
      'The Bodhisattva’s liberation beyond conceptual metrics of size, distance, and time—dramatized when Vimalakīrti fits 84,000 vast lion-thrones into his small sickroom and compresses Mount Sumeru inside a mustard seed without distortion.',
    intuitiveAnalogy:
      'In a lucid dream, a tiny door opens onto an entire ocean without breaking the doorframe—because "tiny" and "oceanic" are relational appearances rather than rigid solid containers.',
    mechanism:
      'Because extension, location, and mutual exclusion (sapratighatva) are conceptual imputations rather than svabhāva properties, an awakened Bodhisattva displays non-obstructed containment (anticipating Avataṃsaka interpenetration).',
    nuanceAndEdgeCases:
      'The text warns that *acintya-vimokṣa* is neither cheap stage magic nor ontological chaos; it manifests exclusively to mature assemblies and shatter clinging to fixed spatial boundaries.',
    argueAndTeachPlaybook:
      'Point out the historical bridge: Vimalakīrti Ch. 6 ("Sumeru in a mustard seed") directly seeds the spatial paradoxes of the Avataṃsaka and Huayan traditions.',
    linkedConceptIds: ['vimalakirti-thunderous-silence', 'dharmadhatu-interpenetration', 'indras-net-infinite-reflection'],
    linkedSuiteIds: ['chinese-buddhist-schools', 'chan-and-zen-philosophy'],
    primarySource: 'Vimalakīrtinirdeśa Sūtra, Ch. 5–6',
    recallAnchor: '84,000 cosmic thrones in a 10-foot room: non-empty size collapses when svabhāva vanishes.',
  },
  {
    id: 'buddhaksetra-purification-mind',
    name: 'Purification of the Buddha-Field via Mind Purification',
    tier: 'Intermediate',
    subfield: 'vimalakirti-advaya',
    definition:
      'The opening doctrine of the Vimalakīrtinirdeśa (Ch. 1) establishing that a Bodhisattva’s pure land is created through cultivating virtuous, non-dual mind and ethics—and that perceiving our Sahā world as defiled reflects the observer’s own unpurified perception.',
    intuitiveAnalogy:
      'Wearing mud-smeared sunglasses and blaming the sunlit garden for looking murky.',
    mechanism:
      'Combines an ethical sequence ("sincere mind → deep resolve → practice → pure beings → pure Buddha-field") with an immediate phenomenological demonstration when Śākyamuni presses his toe to the earth, revealing the Sahā world as pure jeweled splendor.',
    nuanceAndEdgeCases:
      'Notice the subtle contrast with Sukhāvatī: Vimalakīrti brings Pure Land *immanence* back to this present world rather than locating purity only in a distant western cosmos.',
    argueAndTeachPlaybook:
      'Trace the Ch. 1 domino chain aloud: pure mind → pure practice → pure beings → pure land; then ask why Śāriputra saw thorns while Brahmā saw jewels.',
    linkedConceptIds: ['vimalakirti-thunderous-silence', 'sukhavati-dharmakara-vows'],
    linkedSuiteIds: ['chan-and-zen-philosophy', 'chinese-buddhist-schools'],
    primarySource: 'Vimalakīrtinirdeśa Sūtra, Ch. 1 (Buddhakṣetrapariśuddhi)',
    recallAnchor: 'As the mind is pure, so is the Buddha-field—Brahmā sees jewels where Śāriputra sees gravel.',
  },
  {
    id: 'goddess-sariputra-nonduality',
    name: 'Goddess & Śāriputra: Emptiness of Gender Marks',
    tier: 'Intermediate',
    subfield: 'vimalakirti-advaya',
    definition:
      'The celebrated episode in Vimalakīrti Ch. 7 where a resident Goddess defeats Śāriputra’s essentialist objection to her female body by swapping forms with him, proving that neither maleness nor femaleness exists intrinsically.',
    intuitiveAnalogy:
      'Arguing that an actor cannot play Hamlet while wearing a green coat—then swapping coats to prove the coat never dictated the acting.',
    mechanism:
      'When Śāriputra suddenly finds himself in female form and cannot locate any substantial "femaleness," the Goddess quotes his own experience against him: all dharmas lack fixed nature (svabhāva), so magical gender-constructs cannot bar awakening.',
    nuanceAndEdgeCases:
      'Remarkably progressive for ancient India: rather than validating male superiority by making the woman permanently turn male (as in Lotus Ch. 12), the Goddess restores both bodies and mocks the quest for fixed gender identity.',
    argueAndTeachPlaybook:
      'Use this passage as the gold standard for feminist-philosophical analysis inside classical Indian Buddhism: non-duality applied directly to deconstruct gender essentialism.',
    linkedConceptIds: ['vimalakirti-thunderous-silence', 'universal-vyakarana-prophecy'],
    linkedSuiteIds: ['nagarjuna-madhyamaka', 'engaged-buddhism-ecophilosophy'],
    primarySource: 'Vimalakīrtinirdeśa Sūtra, Ch. 7 (Devī)',
    recallAnchor: 'Body-swap proves neither male nor female has svabhāva—deconstructing gender essentialism at the root.',
  },
  {
    id: 'lay-bodhisattva-critique',
    name: 'Householder Critique of Institutional Literalism',
    tier: 'Basic',
    subfield: 'vimalakirti-advaya',
    definition:
      'Vimalakīrti’s diagnostic exposure of senior Śrāvakas (Ch. 3) to show that clinging to monastic posture, selective almsgiving, or literalist precept-pride undermines true renunciation.',
    intuitiveAnalogy:
      'A master musician in street clothes gently correcting conservatory professors who confuse holding a violin under a spotlight with actually playing in tune.',
    mechanism:
      'Vimalakīrti tells Śāriputra that true meditation (pratisamlayana) means neither appearing nor not-appearing in the triple world rather than merely sitting stiffly beneath a forest tree; he tells Mahākāśyapa that selective begging from the poor out of pity violates equanimity.',
    nuanceAndEdgeCases:
      'Vimalakīrti does NOT abolish Vinaya or claim lay life is easier; he embodies strict inner celibacy and non-attachment while showing that robes without emptiness can become another ego-armor.',
    argueAndTeachPlaybook:
      'Always read Ch. 3 alongside Ch. 4: Vimalakīrti rebukes *attachment to outer forms*, not sincere monastic praxis.',
    linkedConceptIds: ['vimalakirti-thunderous-silence', 'bodhisattvayana-not-sect'],
    linkedSuiteIds: ['early-buddhist-praxis', 'chan-and-zen-philosophy'],
    primarySource: 'Vimalakīrtinirdeśa Sūtra, Ch. 2–4',
    recallAnchor: 'True meditation isn’t just sitting stiffly under a tree; robes without non-clinging become a second cage.',
  },
  {
    id: 'klesa-as-bodhi-seed',
    name: 'Kleśas as Tathāgatagotra (Lotus Growing in Mud)',
    tier: 'Advanced',
    subfield: 'vimalakirti-advaya',
    definition:
      'Vimalakīrti’s paradoxical teaching (Ch. 8) that emotional defilements (kleśas) and conditioned views serve as the indispensable matrix ("family/seed of the Tathāgata") out of which Bodhisattva awakening blossoms, like lotuses blooming only in mud.',
    intuitiveAnalogy:
      'Compost and pond-mud: repulsive in isolation, yet no lotus flower can ever sprout on sterile marble.',
    mechanism:
      'Whereas Arhats who enter unconditioned extinction cannot generate fresh Bodhisattva resolve, beings caught in saṃsāric turmoil still possess the raw motivational energy and relational soil in which compassion and wisdom can awaken.',
    nuanceAndEdgeCases:
      'This does not justify indulging greed or hatred: mud nourishes a lotus only when a lotus seed (bodhicitta + wisdom) grows upward out of it.',
    argueAndTeachPlaybook:
      'Pair this with the later Tiantai doctrine "afflictions are awakening" (fannao ji puti) to trace its direct Indian sūtra root.',
    linkedConceptIds: ['apratisthita-nirvana', 'buddhaksetra-purification-mind'],
    linkedSuiteIds: ['tathagatagarbha-synthesis', 'chinese-buddhist-schools'],
    primarySource: 'Vimalakīrtinirdeśa Sūtra, Ch. 8 (Tathāgatagotra)',
    recallAnchor: 'No lotus grows on dry high plateaus; defiled saṃsāra is the mud nourishing Bodhisattva compassion.',
  },

  // avatamsaka-interpenetration (5)
  {
    id: 'indras-net-infinite-reflection',
    name: 'Indra’s Net (Indrajāla) & Mutual Containment',
    tier: 'Basic',
    subfield: 'avatamsaka-interpenetration',
    definition:
      'The cosmic emblem of Dharmadhātu interpenetration: an infinite web with multifaceted jewels at every node, each jewel mirroring every other jewel—and the reflections inside those jewels—without limit or obstruction.',
    intuitiveAnalogy:
      'Two facing mirrors expanded to an infinite multidimensional lattice: every node contains the whole web, and altering one jewel subtly alters every reflection everywhere.',
    mechanism:
      'Because no phenomenon possesses an impermeable core (svabhāva), its identity is exhaustively relational: "one in all, all in one" (ekam sarvasmin, sarvam ekasmin).',
    nuanceAndEdgeCases:
      'Though popularized in English via Francis Cook’s study of Huayan (Fazang), the jeweled-net imagery of Indra’s palace is deeply rooted in Avataṃsaka/Gaṇḍavyūha strata.',
    argueAndTeachPlaybook:
      'Connect Indra’s Net to ecological interdependence today (Suite 21) while reminding students that its philosophical basis is *emptiness of svabhāva*, not romantic nature-pantheism.',
    linkedConceptIds: ['dharmadhatu-interpenetration', 'maitreya-vairocana-kuta-tower'],
    linkedSuiteIds: ['chinese-buddhist-schools', 'engaged-buddhism-ecophilosophy'],
    primarySource: 'Buddhāvataṃsaka Sūtra; Fazang’s Huayan commentary tradition',
    recallAnchor: 'Every jewel mirrors every other jewel ad infinitum: radical interdependence without hard ontological walls.',
  },
  {
    id: 'sagara-mudra-samadhi',
    name: 'Ocean-Seal Samādhi (Sāgaramudrā-samādhi)',
    tier: 'Intermediate',
    subfield: 'avatamsaka-interpenetration',
    definition:
      'The Buddha’s primordial, unagitated meditative absorption in which the totality of past, present, and future phenomena appears simultaneously like constellations mirrored on a motionless ocean.',
    intuitiveAnalogy:
      'When ocean waves settle into glass-calm stillness, the entire night sky appears down to the faintest star—not by blocking out light, but by ceasing turbulence.',
    mechanism:
      'In the Avataṃsaka’s opening scenes, Vairocana/Śākyamuni does not even deliver the teaching primarily through linear speech; entering Ocean-Seal Samādhi radiates the cosmos itself as Dharma-teaching through Bodhisattvas like Samantabhadra.',
    nuanceAndEdgeCases:
      'Distinguish this from early Nikāya *nirodha-samāpatti* (cessation of perception and feeling): Ocean-Seal Samādhi is maximally luminous and pan-reflective rather than blank.',
    argueAndTeachPlaybook:
      'Use Ocean-Seal Samādhi to show how Avataṃsaka reverses standard epistemology: ultimate stillness *reveals* total multiplicity instead of blotting it out.',
    linkedConceptIds: ['dharmadhatu-interpenetration', 'acintya-vimoksa-inconceivable'],
    linkedSuiteIds: ['chinese-buddhist-schools', 'chan-and-zen-philosophy'],
    primarySource: 'Buddhāvataṃsaka Sūtra (Opening & Vairocana chapters)',
    recallAnchor: 'Glass-still ocean mirrors the whole sky: ultimate stillness equals unobstructed cosmic clarity.',
  },
  {
    id: 'gandavyuha-sudhana-pilgrimage',
    name: 'Gaṇḍavyūha Pilgrimage & 53 Kalyāṇamitras',
    tier: 'Intermediate',
    subfield: 'avatamsaka-interpenetration',
    definition:
      'The epic concluding book of the Avataṃsaka following young Sudhana’s South Indian journey across fifty-three diverse spiritual teachers—monastics, laywomen, sailors, kings, children, and non-Buddhists—each revealing one unique "gate of liberation."',
    intuitiveAnalogy:
      'An apprenticeship across an entire civilization where every artisan—from shipbuilder to grammarian to meditator—holds one indispensable piece of a vast mosaic.',
    mechanism:
      'Every teacher explicitly declares "I know only this single Bodhisattva liberation-gate" and refers Sudhana onward, dismantling spiritual elitism and proving that awakened wisdom manifests through plural vocations.',
    nuanceAndEdgeCases:
      'Depicted vividly in stone relief panels around the main galleries of Borobudur in Java—showing the Gaṇḍavyūha’s monumental Pan-Asian impact.',
    argueAndTeachPlaybook:
      'Highlight Vasumitrā (the courtesan teaching non-attachment through transformation of desire) and King Anala (using illusions to deter cruelty) as bold examples of upāya across social margins.',
    linkedConceptIds: ['dharmadhatu-interpenetration', 'maitreya-vairocana-kuta-tower'],
    linkedSuiteIds: ['chinese-buddhist-schools', 'engaged-buddhism-ecophilosophy'],
    primarySource: 'Gaṇḍavyūha Sūtra (53 Kalyāṇamitras)',
    recallAnchor: '53 diverse guides each confess knowing "only one gate": pluralism inside the Dharmadhātu.',
  },
  {
    id: 'maitreya-vairocana-kuta-tower',
    name: 'Maitreya’s Vairocana Tower & Samantabhadra’s Return',
    tier: 'Advanced',
    subfield: 'avatamsaka-interpenetration',
    definition:
      'The climactic vision inside Maitreya’s tower—where countless nested towers appear inside every jewel and Sudhana sees his entire infinite career—followed by Maitreya snapping his fingers to close the vision and sending Sudhana back to Mañjuśrī and Samantabhadra’s active vows.',
    intuitiveAnalogy:
      'Stepping inside an infinite cosmic VR observatory only to be gently escorted back outside to put that holistic insight to work in everyday streets.',
    mechanism:
      'Prevents visionary rapture from becoming escapism: entering the tower reveals interpenetration (*li-shi / shi-shi*), while exiting the tower back to Mañjuśrī (wisdom) and Samantabhadra (ten vows of compassionate action) integrates vision into practice.',
    nuanceAndEdgeCases:
      'Notice the circular pedagogy: Sudhana starts with Mañjuśrī, visits 53 teachers, enters Maitreya’s Tower, returns to Mañjuśrī, and culminates in Samantabhadra—progress is spiral, not discarding one’s starting ground.',
    argueAndTeachPlaybook:
      'Always emphasize the finger-snap closure! Maitreya warns Sudhana not to cling to the tower’s miracles—because every ordinary phenomenon *already* embodies the same emptiness and interpenetration.',
    linkedConceptIds: ['indras-net-infinite-reflection', 'gandavyuha-sudhana-pilgrimage'],
    linkedSuiteIds: ['chinese-buddhist-schools', 'chan-and-zen-philosophy'],
    primarySource: 'Gaṇḍavyūha Sūtra (Maitreya & Samantabhadra chapters)',
    recallAnchor: 'Snap open: infinite nested cosmos; snap closed: go practice Samantabhadra’s 10 vows in ordinary life.',
  },
  {
    id: 'dasabhumika-cittamatra-verse',
    name: 'Daśabhūmika’s "Cittamātra" Verse in Context',
    tier: 'Expert',
    subfield: 'avatamsaka-interpenetration',
    definition:
      'The celebrated 6th-bhūmi declaration—"The three realms are nothing but mind (cittamātra)"—originally formulated to explain how the twelve links of dependent origination operate within a single conditioned mental stream.',
    intuitiveAnalogy:
      'Saying "all twelve scenes of this movie unfold on one film reel" rather than claiming "the viewer is the only thing existing in the universe."',
    mechanism:
      'In the 6th bhūmi (Abhimukhī), Vajragarbha analyzes how ignorance, karmic formations, craving, and becoming weave saṃsāra without an enduring soul. Saying "three realms are cittamātra" denies an external Creator-God (Īśvara) or eternal Ātman pulling the strings.',
    nuanceAndEdgeCases:
      'While Vasubandhu later mobilized this line as canonical support for Yogācāra *vijñaptimātra* (Suite 11), Madhyamaka thinkers like Candrakīrti insisted the Daśabhūmika meant *citta* is merely the *chief* karmic agent—not an ultimate real substance.',
    argueAndTeachPlaybook:
      'This single verse is one of the best cross-suite hinges in the entire canon: read its original 12-nidāna context in Suite 09, then track how Suite 10 (Candrakīrti) and Suite 11 (Vasubandhu) fight over its meaning!',
    linkedConceptIds: ['ten-bhumis-ascent', 'dharmadhatu-interpenetration'],
    linkedSuiteIds: ['yogacara-cittamatra', 'nagarjuna-madhyamaka'],
    primarySource: 'Daśabhūmika Sūtra (6th Bhūmi, Abhimukhī)',
    recallAnchor: 'Originally about 12 nidānas without a Creator-Ātman—later contested battleground of Yogācāra vs. Madhyamaka.',
  },

  // pure-land-trikaya (5)
  {
    id: 'sukhavati-dharmakara-vows',
    name: 'Dharmākara’s 48 Vows & Pure Land Soteriology',
    tier: 'Basic',
    subfield: 'pure-land-trikaya',
    definition:
      'The Larger Sukhāvatīvyūha’s soteriological architecture in which the Bodhisattva monk Dharmākara vows to become Amitābha Buddha only on condition that his Buddha-field (Sukhāvatī) provides optimal conditions and accessible entry—famously Vow 18’s ten moments of sincere recollection—for beings seeking non-retrogression.',
    intuitiveAnalogy:
      'Building a tuition-free, hazard-free research sanctuary funded by lifetimes of charitable endowment so anyone sincere enough to board the shuttle can finish their doctorate without relapsing.',
    mechanism:
      'Rather than bypassing karma, Amitābha *uses* his own oceanic merit (parināmanā / merit-transfer) as an external assisting condition (adhipati-pratyaya) so beings reborn in Sukhāvatī hear Dharma constantly from jewel trees and birds and achieve irreversibility (avaivartika).',
    nuanceAndEdgeCases:
      'Textual note: the Sanskrit and older Chinese versions count different numbers of vows (e.g., 24 or 48); the 48-vow recension attributed to Sanghavarman (T360) became canonical across East Asia, and even Vow 18 excludes those who commit the five heinous crimes (ānantarya) and slander the Dharma—later softened in East Asian Pure Land exegesis.',
    argueAndTeachPlaybook:
      'Clarify two common mistakes immediately: (1) Sukhāvatī is not a final eternity-heaven, but an *irreversible training land* toward Buddhahood; (2) Amitābha operates through bodhisattva vows and merit-dedication, not ex nihilo divine omnipotence.',
    linkedConceptIds: ['pratyutpanna-samadhi-visualization', 'buddhaksetra-purification-mind'],
    linkedSuiteIds: ['chinese-buddhist-schools', 'early-buddhist-praxis'],
    primarySource: 'Larger Sukhāvatīvyūha Sūtra (T360, Vows 1–48)',
    recallAnchor: 'Dharmākara’s 48 vows engineer an optimized educational Buddha-field leading irreversibly to Buddhahood.',
  },
  {
    id: 'pratyutpanna-samadhi-visualization',
    name: 'Pratyutpanna-Samādhi: Visualization Meets Emptiness',
    tier: 'Advanced',
    subfield: 'pure-land-trikaya',
    definition:
      'One of the earliest dated Mahāyāna meditation manuals (translated 179 CE), guiding practitioners to visualize Amitābha in the western pure land for seven days until encountering him face-to-face—and immediately realizing that the visionary Buddha is mind-constructed and empty of svabhāva.',
    intuitiveAnalogy:
      'Learning to lucid-dream a wise teacher so vividly that you converse directly, then realizing inside the dream that both teacher and listener arise from the same empty, luminous mind.',
    mechanism:
      'Synthesizes Nikāya *buddhānusmṛti* (recollection of the Buddha) with Prajñāpāramitā *śūnyatā*: intense devotional concentration generates a vivid visionary encounter (*sammukha*), which then serves as direct contemplative proof of non-arising and mental construction.',
    nuanceAndEdgeCases:
      'The sūtra explicitly states the Buddhas neither come from the west nor does the meditator travel there—anticipating Yogācāra-Madhyamaka non-duality while preserving genuine devotional devotion.',
    argueAndTeachPlaybook:
      'Cite this 179 CE text whenever someone claims "early Pure Land was just lazy blind faith for peasants"—it was a rigorous 7-day non-stop standing/walking samādhi integrated with emptiness!',
    linkedConceptIds: ['sukhavati-dharmakara-vows', 'sambhogakaya-celestial-assembly'],
    linkedSuiteIds: ['early-buddhist-praxis', 'yogacara-cittamatra', 'chinese-buddhist-schools'],
    primarySource: 'Pratyutpannabuddhasaṃmukhāvasthitasamādhi Sūtra (T418)',
    recallAnchor: 'Visualize Amitābha 7 days → meet face-to-face → realize he is mind-manifested and empty.',
  },
  {
    id: 'trikaya-dharmakaya-axis',
    name: 'Dharmakāya: From Teaching-Corpus to Reality-Body',
    tier: 'Advanced',
    subfield: 'pure-land-trikaya',
    definition:
      'The evolution of Dharmakāya from its early Nikāya/Abhidharma sense (the Buddha’s body of pure teachings and awakened virtues) into the Mahāyāna ultimate dimension: emptiness (śūnyatā) and suchness (tathatā) itself, shared non-dually by all Buddhas.',
    intuitiveAnalogy:
      'Moving from "the author’s collected essays" (early dharmakāya) to "the underlying laws of reality those essays express" (Mahāyāna Dharmakāya).',
    mechanism:
      'In the Aṣṭasāhasrikā and Vajracchedikā §26, true vision of a Buddha is seeing *dharmatā* ("Buddhā dharmato draṣṭavyāḥ"); Suvarṇaprabhāsottama Ch. 3 formalizes Dharmakāya as the unconditioned, non-arising ground that neither enters birth nor passes away.',
    nuanceAndEdgeCases:
      'Careful philosophical guard: Dharmakāya is NOT an eternal cosmic person sitting on a throne; in Prajñāpāramitā/Madhyamaka, Dharmakāya is the non-dual suchness of all dharmas (*svābhāvikakāya* in later systematizations).',
    argueAndTeachPlaybook:
      'Track the semantic shift cleanly across Suites 02 → 07 → 09: Nikāya ("see the Dhamma, see me") → Vaibhāṣika (pure mental qualities of Buddha) → Mahāyāna (suchness/emptiness itself).',
    linkedConceptIds: ['sambhogakaya-celestial-assembly', 'nirmanakaya-skillful-manifestation', 'tathagata-lifespan-chapter-16'],
    linkedSuiteIds: ['buddhavacana-nikayas', 'sarvastivada-vaibhasika', 'tathagatagarbha-synthesis'],
    primarySource: 'Vajracchedikā §26; Suvarṇaprabhāsottama Sūtra Ch. 3',
    recallAnchor: 'Dharmakāya = ultimate suchness/emptiness, neither born at Kapilavastu nor extinguished at Kuśinagara.',
  },
  {
    id: 'sambhogakaya-celestial-assembly',
    name: 'Saṃbhogakāya: The Beatific Cosmic Teaching Body',
    tier: 'Advanced',
    subfield: 'pure-land-trikaya',
    definition:
      'The radiant, jewel-adorned "Enjoyment Body" appearing in pure Buddha-fields (like Amitābha in Sukhāvatī or Vairocana in Avataṃsaka) exclusively to high-stage Bodhisattvas as the luminous ripened fruit of boundless merit.',
    intuitiveAnalogy:
      'High-energy ultraviolet light invisible to naked human eyes yet dazzlingly clear to specialized instruments—manifesting between pure invisible light (Dharmakāya) and ordinary visible sparks (Nirmāṇakāya).',
    mechanism:
      'As Mahāyāna sūtras increasingly opened with cosmic Buddhas adorned with infinite lotus thrones preaching to myriads of Bodhisattvas, scholars needed a body distinct from mortal Śākyamuni (who aged and died) and formless Dharmakāya (which cannot speak in gold jewels).',
    nuanceAndEdgeCases:
      'Mature Trikāya theory later distinguished *svasaṃbhogakāya* (self-enjoyment of awakening) from *parasaṃbhogakāya* (radiant form enjoyed by tenth-bhūmi Bodhisattvas).',
    argueAndTeachPlaybook:
      'Explain *why* two bodies weren’t enough: the 2-body model couldn’t classify Amitābha or Vairocana cleanly—neither mortal flesh nor formless emptiness!',
    linkedConceptIds: ['trikaya-dharmakaya-axis', 'nirmanakaya-skillful-manifestation', 'sukhavati-dharmakara-vows'],
    linkedSuiteIds: ['yogacara-cittamatra', 'vajrayana-tantra'],
    primarySource: 'Suvarṇaprabhāsottama Ch. 3; Avataṃsaka & Sukhāvatīvyūha buddhology',
    recallAnchor: 'Neither mortal flesh nor formless emptiness: Saṃbhogakāya accounts for radiant cosmic Buddhas teaching high Bodhisattvas.',
  },
  {
    id: 'nirmanakaya-skillful-manifestation',
    name: 'Nirmāṇakāya: Skillful Historical Manifestation',
    tier: 'Basic',
    subfield: 'pure-land-trikaya',
    definition:
      'The "Emanation/Transformation Body" projected compassionately into ordinary conditioned realms—such as Siddhārtha Gautama walking in northern India, demonstrating birth, renunciation, teaching, and parinirvāṇa to match human karmic capacities.',
    intuitiveAnalogy:
      'The moon reflecting inside thousands of bowls of water on earth: the moon itself hasn’t climbed down into any bowl, yet every bowl receives a fitting, accessible reflection.',
    mechanism:
      'Drawing partly on earlier Lokottaravāda docetic tendencies (Mahāvastu) and Lotus Ch. 16 upāya, Nirmāṇakāya interprets historical limits (hunger, aging, 80-year death) as compassionate pedagogy rather than karmic bondage.',
    nuanceAndEdgeCases:
      'Stronger docetic versions (Mahāvastu) treat the human body as sheer illusion, whereas balanced Mahāyāna Trikāya sees Nirmāṇakāya as genuine conventional appearance seamlessly responsive to beings’ karma—not a deceptive puppet show.',
    argueAndTeachPlaybook:
      'Use the moon-and-water simile to show how Nirmāṇakāya appears simultaneously wherever receptive conditions ("clear water") assemble.',
    linkedConceptIds: ['trikaya-dharmakaya-axis', 'sambhogakaya-celestial-assembly', 'tathagata-lifespan-chapter-16'],
    linkedSuiteIds: ['early-sectarianism', 'buddhavacana-nikayas'],
    primarySource: 'Suvarṇaprabhāsottama Ch. 3; Saddharmapuṇḍarīka Ch. 16; Mahāvastu',
    recallAnchor: 'Nirmāṇakāya = compassionate historical projection (e.g., Śākyamuni) calibrated to ordinary beings’ karma.',
  },
];
