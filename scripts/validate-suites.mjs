import fs from 'node:fs';
import path from 'node:path';

export const EXPECTED_IDS = [
  'pre-buddhist-matrix',
  'buddhavacana-nikayas',
  'early-buddhist-praxis',
  'councils-and-canonization',
  'early-sectarianism',
  'theravada-abhidhamma',
  'sarvastivada-vaibhasika',
  'sautrantika-critique',
  'prajnaparamita-mahayana',
  'nagarjuna-madhyamaka',
  'yogacara-cittamatra',
  'tathagatagarbha-synthesis',
  'pramana-epistemology',
  'vajrayana-tantra',
  'chinese-buddhist-schools',
  'chan-and-zen-philosophy',
  'tibetan-scholasticism',
  'japanese-modern-kyoto',
  'buddhist-modernism-reform',
  'ambedkar-navayana-liberation',
  'engaged-buddhism-ecophilosophy',
  'analytic-buddhist-philosophy',
  'neuroscience-secular-ai-now',
];

const onlyArg = process.argv.find((a) => a.startsWith('--only='))?.split('=')[1];
const targetIds = onlyArg ? onlyArg.split(',').filter(Boolean) : EXPECTED_IDS;

const suitesDir = path.resolve(process.cwd(), 'src/data/suites');
const expansionsDir = path.resolve(process.cwd(), 'src/data/expansions');
let failures = 0;
let totalQuestions = 0;
let totalConcepts = 0;
let totalPatterns = 0;
let totalDistractors = 0;

function walkStrings(value, cb) {
  if (typeof value === 'string') {
    cb(value);
  } else if (Array.isArray(value)) {
    for (const item of value) walkStrings(item, cb);
  } else if (value && typeof value === 'object') {
    for (const v of Object.values(value)) walkStrings(v, cb);
  }
}

for (const id of targetIds) {
  const filePath = path.join(suitesDir, `${id}.ts`);
  const expPath = path.join(expansionsDir, id, 'index.ts');

  if (!fs.existsSync(filePath)) {
    console.error(`MISSING SUITE FILE: ${filePath}`);
    failures++;
    continue;
  }
  if (!fs.existsSync(expPath)) {
    console.error(`MISSING EXPANSION PACK: ${expPath}`);
    failures++;
    continue;
  }

  const mod = await import(filePath);
  const expMod = await import(expPath);
  const base = mod.default;
  const exp = expMod.default;

  if (!base || base.id !== id) {
    console.error(`INVALID BASE EXPORT OR ID MISMATCH in ${id}.ts`);
    failures++;
    continue;
  }
  if (!exp || exp.suiteId !== id) {
    console.error(`INVALID EXPANSION EXPORT OR suiteId MISMATCH in ${id}/index.ts`);
    failures++;
    continue;
  }

  const suite = {
    ...base,
    subfields: exp.subfields ?? [],
    etymologyLexicon: [...base.etymologyLexicon, ...(exp.addedLexicon ?? [])],
    coreConcepts: [...base.coreConcepts, ...(exp.addedConcepts ?? [])],
    conceptualChains: [...base.conceptualChains, ...(exp.addedChains ?? [])],
    argumentReconstructions: [
      ...base.argumentReconstructions,
      ...(exp.addedArguments ?? []),
    ],
    protocols: [base.operationalAnalysis, ...(exp.addedProtocols ?? [])],
    wisdomOutline: [...base.wisdomOutline, ...(exp.addedWisdom ?? [])],
    teachingScripts: exp.teachingScripts ?? [],
    recurringPatterns: [
      ...base.connectionsAndPatterns.recurringPatterns,
      ...(exp.addedPatterns ?? []),
    ],
    crossConnections: [
      ...base.connectionsAndPatterns.crossConnections,
      ...(exp.addedCrossConnections ?? []),
    ],
    keyDistractors: [...base.keyDistractors, ...(exp.addedDistractors ?? [])],
    questions: [...base.questions, ...(exp.addedQuestions ?? [])],
  };

  if (suite.subfields.length < 6) {
    console.error(`SUBFIELDS < 6 in ${id} (got ${suite.subfields.length})`);
    failures++;
  }
  if (suite.etymologyLexicon.length < 22) {
    console.error(`LEXICON < 22 in ${id} (got ${suite.etymologyLexicon.length})`);
    failures++;
  }
  if (suite.coreConcepts.length < 40) {
    console.error(`CORE CONCEPTS < 40 in ${id} (got ${suite.coreConcepts.length})`);
    failures++;
  }
  const conceptIds = new Set();
  for (const c of suite.coreConcepts) {
    if (!c.id || conceptIds.has(c.id)) {
      console.error(`DUPLICATE OR EMPTY CONCEPT ID "${c.id}" in ${id}`);
      failures++;
    }
    conceptIds.add(c.id);
  }
  for (const c of exp.addedConcepts ?? []) {
    if (
      !c.subfield ||
      !c.intuitiveAnalogy ||
      !c.nuanceAndEdgeCases ||
      !c.argueAndTeachPlaybook
    ) {
      console.error(`INCOMPLETE EXPANSION CONCEPT "${c.id}" in ${id}`);
      failures++;
    }
  }
  if (suite.conceptualChains.length < 8) {
    console.error(`CHAINS < 8 in ${id} (got ${suite.conceptualChains.length})`);
    failures++;
  }
  if (suite.argumentReconstructions.length < 11) {
    console.error(`ARGUMENTS < 11 in ${id} (got ${suite.argumentReconstructions.length})`);
    failures++;
  }
  if (suite.protocols.length < 5) {
    console.error(`PROTOCOLS < 5 in ${id} (got ${suite.protocols.length})`);
    failures++;
  }
  if (suite.wisdomOutline.length < 22) {
    console.error(`WISDOM < 22 in ${id} (got ${suite.wisdomOutline.length})`);
    failures++;
  }
  if (suite.teachingScripts.length < 6) {
    console.error(`TEACHING SCRIPTS < 6 in ${id} (got ${suite.teachingScripts.length})`);
    failures++;
  }
  if (suite.recurringPatterns.length < 18) {
    console.error(`PATTERNS < 18 in ${id} (got ${suite.recurringPatterns.length})`);
    failures++;
  }
  if (suite.crossConnections.length < 10) {
    console.error(`CROSS CONNECTIONS < 10 in ${id} (got ${suite.crossConnections.length})`);
    failures++;
  }
  for (const conn of suite.crossConnections) {
    if (!EXPECTED_IDS.includes(conn.targetSuiteId)) {
      console.error(`INVALID crossConnection targetSuiteId "${conn.targetSuiteId}" in ${id}`);
      failures++;
    }
  }
  if (suite.keyDistractors.length < 24) {
    console.error(`KEY DISTRACTORS < 24 in ${id} (got ${suite.keyDistractors.length})`);
    failures++;
  }

  let mathTeXHits = 0;
  walkStrings(suite, (str) => {
    if (/\$[^$\n]+\$/.test(str)) {
      mathTeXHits++;
    }
  });
  if (mathTeXHits > 0) {
    console.error(`RAW LATEX $...$ DETECTED (${mathTeXHits} strings) in ${id}; use Unicode/prose instead`);
    failures++;
  }

  if (suite.questions.length !== 250) {
    console.error(`QUESTION COUNT ERROR in ${id}: expected 250, got ${suite.questions.length}`);
    failures++;
  } else {
    const stems = new Set();
    const qIds = new Set();
    for (let i = 0; i < suite.questions.length; i++) {
      const q = suite.questions[i];
      if (!q.id || qIds.has(q.id)) {
        console.error(`DUPLICATE OR EMPTY QUESTION ID in ${id} Q#${i + 1}`);
        failures++;
      }
      qIds.add(q.id);
      if (q.number !== i + 1) {
        console.error(`QUESTION NUMBER SEQUENCE ERROR in ${id}: expected ${i + 1}, got ${q.number}`);
        failures++;
      }
      if (!q.stem || stems.has(q.stem.trim())) {
        console.error(`DUPLICATE OR EMPTY STEM in ${id} Q#${i + 1}`);
        failures++;
      }
      stems.add(q.stem?.trim());
      if (!Array.isArray(q.options) || q.options.length !== 4) {
        console.error(`OPTIONS != 4 in ${id} Q#${i + 1}`);
        failures++;
      } else if (new Set(q.options.map((o) => o.trim())).size !== 4) {
        console.error(`DUPLICATE OPTIONS in ${id} Q#${i + 1}`);
        failures++;
      }
      if (![0, 1, 2, 3].includes(q.correctIndex)) {
        console.error(`INVALID correctIndex in ${id} Q#${i + 1}`);
        failures++;
      }
      if (!q.correctExplanation || !q.sourceAnchor) {
        console.error(`MISSING explanation or sourceAnchor in ${id} Q#${i + 1}`);
        failures++;
      }
      const wrongIndices = [0, 1, 2, 3].filter((idx) => idx !== q.correctIndex);
      for (const wi of wrongIndices) {
        const d = q.distractorAnalysis?.[wi];
        if (!d || !d.trapName || !d.whyTempting || !d.refutation) {
          console.error(`MISSING distractorAnalysis[${wi}] in ${id} Q#${i + 1}`);
          failures++;
        }
      }
    }
  }

  totalQuestions += suite.questions.length;
  totalConcepts += suite.coreConcepts.length;
  totalPatterns += suite.recurringPatterns.length;
  totalDistractors += suite.keyDistractors.length;
}

if (failures > 0) {
  console.error(`Validation failed with ${failures} error(s).`);
  process.exit(1);
}

console.log(
  `Validated ${targetIds.length} suites: ${totalQuestions} questions, ${totalConcepts} concepts, ${totalPatterns} patterns, ${totalDistractors} distractors, 0 failures.`
);
