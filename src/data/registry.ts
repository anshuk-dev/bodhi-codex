import type { PhilosophySuite, SuiteMeta } from '../types/philosophy';
import type { SuiteExpansion } from './expansions/types';

export const SUITE_CATALOG: SuiteMeta[] = [
  {
    id: 'pre-buddhist-matrix',
    code: '01',
    title: 'Pre-Buddhist Śramaṇa & Vedic Matrix',
    subtitle: 'Late Vedic Sacrifice, Early Upaniṣads, Ājīvikas & the Six Śramaṇa Teachers',
    group: 'Pre-Buddhism & Buddhavacana',
    guideWords: 'ĀTMAN — ŚRAMAṆA',
    questionCount: 250,
  },
  {
    id: 'buddhavacana-nikayas',
    code: '02',
    title: 'Buddhavacana & Nikāya–Āgama Core',
    subtitle: 'Four Noble Truths, Anattā, Three Marks, Skandhas & Dependent Co-Arising',
    group: 'Pre-Buddhism & Buddhavacana',
    guideWords: 'DUKKHA — ANATTĀ',
    questionCount: 250,
  },
  {
    id: 'early-buddhist-praxis',
    code: '03',
    title: 'Early Buddhist Path, Ethics & Epistemology',
    subtitle: 'Eightfold Path, Satipaṭṭhāna, Jhānas, Kamma as Cetanā & Kālāma Inquiry',
    group: 'Pre-Buddhism & Buddhavacana',
    guideWords: 'CETANĀ — VIPASSANĀ',
    questionCount: 250,
  },
  {
    id: 'councils-and-canonization',
    code: '04',
    title: 'Early Saṅgha, Councils & Hermeneutics',
    subtitle: 'Rājagaha–Pāṭaliputta Councils, Aśokan Missions, Bhāṇakas & Nītārtha Rules',
    group: 'Pre-Buddhism & Buddhavacana',
    guideWords: 'VINAYA — NĪTĀRTHA',
    questionCount: 250,
  },
  {
    id: 'early-sectarianism',
    code: '05',
    title: 'Eighteen Nikāya Schools & Schisms',
    subtitle: 'Sthavira–Mahāsāṃghika Split, Mahādeva’s Five Points & Pudgalavāda Debates',
    group: 'Sectarianism & Abhidharma',
    guideWords: 'STHAVIRA — PUDGALA',
    questionCount: 250,
  },
  {
    id: 'theravada-abhidhamma',
    code: '06',
    title: 'Theravāda Abhidhamma & Vibhajjavāda',
    subtitle: 'Kathāvatthu, 24 Paṭṭhāna Conditions, Cittavīthi & Buddhaghosa’s Visuddhimagga',
    group: 'Sectarianism & Abhidharma',
    guideWords: 'CITTAVĪTHI — PAṬṬHĀNA',
    questionCount: 250,
  },
  {
    id: 'sarvastivada-vaibhasika',
    code: '07',
    title: 'Sarvāstivāda–Vaibhāṣika Realism',
    subtitle: 'Pan-Temporal Existence (Sarvam Asti), 75 Dharmas, Prāpti & Simultaneous Causation',
    group: 'Sectarianism & Abhidharma',
    guideWords: 'SARVAM ASTI — SVABHĀVA',
    questionCount: 250,
  },
  {
    id: 'sautrantika-critique',
    code: '08',
    title: 'Sautrāntika Nominalism & Vasubandhu’s Kośa',
    subtitle: 'Radical Momentariness (Kṣaṇabhaṅga), Mental Seeds (Bīja) & Representationalism',
    group: 'Sectarianism & Abhidharma',
    guideWords: 'BĪJA — KṢAṆIKATVA',
    questionCount: 250,
  },
  {
    id: 'prajnaparamita-mahayana',
    code: '09',
    title: 'Prajñāpāramitā & Early Mahāyāna Sūtras',
    subtitle: 'Bodhisattva Vow, Ekayāna Upāya, Vimalakīrti, Avataṃsaka & Trikāya Doctrine',
    group: 'Mahāyāna Turn & Pramāṇa',
    guideWords: 'BODHICITTA — UPĀYA',
    questionCount: 250,
  },
  {
    id: 'nagarjuna-madhyamaka',
    code: '10',
    title: 'Nāgārjuna & The Madhyamaka Dialectic',
    subtitle: 'Śūnyatā, Two Truths, Catuṣkoṭi, Prāsaṅgika vs. Svātantrika & Candrakīrti',
    group: 'Mahāyāna Turn & Pramāṇa',
    guideWords: 'ŚŪNYATĀ — CATUṢKOṬI',
    questionCount: 250,
  },
  {
    id: 'yogacara-cittamatra',
    code: '11',
    title: 'Yogācāra, Vijñaptimātra & Eight Consciousnesses',
    subtitle: 'Asaṅga–Vasubandhu, Ālayavijñāna, Three Natures & Sākāra vs. Nirākāra',
    group: 'Mahāyāna Turn & Pramāṇa',
    guideWords: 'ĀLAYA — TRISVABHĀVA',
    questionCount: 250,
  },
  {
    id: 'tathagatagarbha-synthesis',
    code: '12',
    title: 'Tathāgatagarbha & Yogācāra–Madhyamaka Synthesis',
    subtitle: 'Ratnagotravibhāga, Luminous Mind, Śāntarakṣita–Kamalaśīla & Samye Debate',
    group: 'Mahāyāna Turn & Pramāṇa',
    guideWords: 'BUDDHADHĀTU — SVĀTANTRIKA',
    questionCount: 250,
  },
  {
    id: 'pramana-epistemology',
    code: '13',
    title: 'Buddhist Logic & Epistemology (Dignāga–Dharmakīrti)',
    subtitle: 'Pramāṇasamuccaya, Apoha Exclusion, Trairūpya, Arthakriyā & Svasaṃvedana',
    group: 'Mahāyāna Turn & Pramāṇa',
    guideWords: 'PRATYAKṢA — APOHA',
    questionCount: 250,
  },
  {
    id: 'vajrayana-tantra',
    code: '14',
    title: 'Vajrayāna, Tantra & Sahajayāna Philosophy',
    subtitle: 'Guhyasamāja–Hevajra, Bliss-Emptiness, Subtle Body, Mahāmudrā & Sandhābhāṣā',
    group: 'Tantra, East Asian & Tibetan',
    guideWords: 'YUGANADDHA — MAHĀMUDRĀ',
    questionCount: 250,
  },
  {
    id: 'chinese-buddhist-schools',
    code: '15',
    title: 'Chinese Sinification: Tiantai, Huayan & Pure Land',
    subtitle: 'Sanlun, Zhiyi’s Threefold Truth, Fazang’s Indra’s Net & Tariki Soteriology',
    group: 'Tantra, East Asian & Tibetan',
    guideWords: 'YINIAN SANQIAN — SHISHI WUAI',
    questionCount: 250,
  },
  {
    id: 'chan-and-zen-philosophy',
    code: '16',
    title: 'Chan, Seon & Zen Philosophy',
    subtitle: 'Platform Sūtra, Sudden–Gradual Debate, Linji, Kanhua Kōan, Chinul & Dōgen',
    group: 'Tantra, East Asian & Tibetan',
    guideWords: 'UJI — GENJŌKŌAN',
    questionCount: 250,
  },
  {
    id: 'tibetan-scholasticism',
    code: '17',
    title: 'Tibetan Scholasticism: Rangtong, Shentong & Dzogchen',
    subtitle: 'Tsongkhapa vs. Gorampa, Dolpopa’s Shentong, Sakya Paṇḍita & Longchenpa’s Rigpa',
    group: 'Tantra, East Asian & Tibetan',
    guideWords: 'RANGTONG — RIGPA',
    questionCount: 250,
  },
  {
    id: 'japanese-modern-kyoto',
    code: '18',
    title: 'Japanese Traditions & The Kyoto School',
    subtitle: 'Kūkai Shingon, Hongaku, Shinran’s Shinjin, Nishida’s Basho & Absolute Nothingness',
    group: 'Tantra, East Asian & Tibetan',
    guideWords: 'SHINJIN — ZETTAI MU',
    questionCount: 250,
  },
  {
    id: 'buddhist-modernism-reform',
    code: '19',
    title: 'Buddhist Modernism, Colonialism & Revival',
    subtitle: 'Dharmapala, Olcott, Mass Vipassanā Laicization, Taixu & Yinshun',
    group: 'Modernity, Engaged & Today',
    guideWords: 'VIPASSANĀ — RENJIAN',
    questionCount: 250,
  },
  {
    id: 'ambedkar-navayana-liberation',
    code: '20',
    title: 'Ambedkar, Navayāna & Anti-Caste Liberation',
    subtitle: 'The Buddha and His Dhamma, Critique of Chaturvarnya, Social Dukkha & 22 Vows',
    group: 'Modernity, Engaged & Today',
    guideWords: 'PRABUDDHA — NAVAYĀNA',
    questionCount: 250,
  },
  {
    id: 'engaged-buddhism-ecophilosophy',
    code: '21',
    title: 'Engaged Buddhism, Peace Ethics & Eco-Dharma',
    subtitle: 'Thich Nhat Hanh’s Interbeing, Sulak Sivaraksa, Buddhadasa, Macy & War Ethics',
    group: 'Modernity, Engaged & Today',
    guideWords: 'INTERBEING — ECO-DHARMA',
    questionCount: 250,
  },
  {
    id: 'analytic-buddhist-philosophy',
    code: '22',
    title: 'Analytic & Cross-Cultural Buddhist Philosophy',
    subtitle: 'Siderits’ Reductionism, Garfield–Westerhoff, Catuṣkoṭi Dialetheism & Thompson',
    group: 'Modernity, Engaged & Today',
    guideWords: 'REDUCTIONISM — DIALETHEISM',
    questionCount: 250,
  },
  {
    id: 'neuroscience-secular-ai-now',
    code: '23',
    title: 'Neuroscience, Secular Buddhism & AI-Era Dharma',
    subtitle: 'Varela’s Neurophenomenology, Predictive Mind, Batchelor vs. Bodhi & AI Craving',
    group: 'Modernity, Engaged & Today',
    guideWords: 'NEUROPHENOMENOLOGY — TODAY',
    questionCount: 250,
  },
];

const suiteModules: Record<string, () => Promise<{ default: PhilosophySuite }>> = {
  'pre-buddhist-matrix': () => import('./suites/pre-buddhist-matrix'),
  'buddhavacana-nikayas': () => import('./suites/buddhavacana-nikayas'),
  'early-buddhist-praxis': () => import('./suites/early-buddhist-praxis'),
  'councils-and-canonization': () => import('./suites/councils-and-canonization'),
  'early-sectarianism': () => import('./suites/early-sectarianism'),
  'theravada-abhidhamma': () => import('./suites/theravada-abhidhamma'),
  'sarvastivada-vaibhasika': () => import('./suites/sarvastivada-vaibhasika'),
  'sautrantika-critique': () => import('./suites/sautrantika-critique'),
  'prajnaparamita-mahayana': () => import('./suites/prajnaparamita-mahayana'),
  'nagarjuna-madhyamaka': () => import('./suites/nagarjuna-madhyamaka'),
  'yogacara-cittamatra': () => import('./suites/yogacara-cittamatra'),
  'tathagatagarbha-synthesis': () => import('./suites/tathagatagarbha-synthesis'),
  'pramana-epistemology': () => import('./suites/pramana-epistemology'),
  'vajrayana-tantra': () => import('./suites/vajrayana-tantra'),
  'chinese-buddhist-schools': () => import('./suites/chinese-buddhist-schools'),
  'chan-and-zen-philosophy': () => import('./suites/chan-and-zen-philosophy'),
  'tibetan-scholasticism': () => import('./suites/tibetan-scholasticism'),
  'japanese-modern-kyoto': () => import('./suites/japanese-modern-kyoto'),
  'buddhist-modernism-reform': () => import('./suites/buddhist-modernism-reform'),
  'ambedkar-navayana-liberation': () => import('./suites/ambedkar-navayana-liberation'),
  'engaged-buddhism-ecophilosophy': () => import('./suites/engaged-buddhism-ecophilosophy'),
  'analytic-buddhist-philosophy': () => import('./suites/analytic-buddhist-philosophy'),
  'neuroscience-secular-ai-now': () => import('./suites/neuroscience-secular-ai-now'),
};

const expansionModules = import.meta.glob<{ default: SuiteExpansion }>(
  './expansions/*/index.ts',
);

function mergeSuiteExpansion(
  base: PhilosophySuite,
  exp: SuiteExpansion,
): PhilosophySuite {
  const seenSources = new Set(base.primarySources);
  const mergedSources = [...base.primarySources];
  for (const s of exp.addedPrimarySources ?? []) {
    if (!seenSources.has(s)) {
      seenSources.add(s);
      mergedSources.push(s);
    }
  }

  return {
    ...base,
    primarySources: mergedSources,
    subfields: exp.subfields,
    etymologyLexicon: [...base.etymologyLexicon, ...exp.addedLexicon],
    coreConcepts: [...base.coreConcepts, ...exp.addedConcepts],
    conceptualChains: [...base.conceptualChains, ...exp.addedChains],
    argumentReconstructions: [
      ...base.argumentReconstructions,
      ...exp.addedArguments,
    ],
    additionalProtocols: exp.addedProtocols,
    wisdomOutline: [...base.wisdomOutline, ...exp.addedWisdom],
    teachingScripts: exp.teachingScripts,
    connectionsAndPatterns: {
      recurringPatterns: [
        ...base.connectionsAndPatterns.recurringPatterns,
        ...exp.addedPatterns,
      ],
      crossConnections: [
        ...base.connectionsAndPatterns.crossConnections,
        ...exp.addedCrossConnections,
      ],
    },
    keyDistractors: [...base.keyDistractors, ...exp.addedDistractors],
    questions: [...base.questions, ...exp.addedQuestions],
  };
}

const suiteCache = new Map<string, PhilosophySuite>();

export async function loadSuite(id: string): Promise<PhilosophySuite> {
  const cached = suiteCache.get(id);
  if (cached) return cached;
  const loader = suiteModules[id];
  if (!loader) {
    throw new Error(`Unknown suite ID: ${id}`);
  }
  const expansionLoader = expansionModules[`./expansions/${id}/index.ts`];
  const [mod, expMod] = await Promise.all([
    loader(),
    expansionLoader ? expansionLoader() : Promise.resolve(null),
  ]);
  const merged = expMod ? mergeSuiteExpansion(mod.default, expMod.default) : mod.default;
  suiteCache.set(id, merged);
  return merged;
}
