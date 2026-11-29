import type { PhilosophySuite } from '../../types/philosophy.ts';

const pramanaEpistemologySuite: PhilosophySuite = {
  id: 'pramana-epistemology',
  code: '13',
  title: 'Buddhist Logic & Epistemology (Dignāga–Dharmakīrti)',
  subtitle: 'Pramāṇasamuccaya, Apoha Exclusion, Trairūpya, Arthakriyā & Svasaṃvedana',
  group: 'Mahāyāna Turn & Pramāṇa',
  guideWords: 'PRATYAKṢA — APOHA',
  summary:
    'Inaugurated by Dignāga (c. 480–540 CE) in his Pramāṇasamuccaya and radically transformed by Dharmakīrti (c. 600–660 CE) in the Pramāṇavārttika, the Buddhist Pramāṇa tradition—often termed Yogācāra–Sautrāntika epistemology—recast Buddhism into a rigorous critical philosophy capable of defeating Nyāya–Vaiśeṣika, Mīmāṃsā, and Sāṃkhya realists on neutral logical ground. Starting from the radical thesis that only two epistemic instruments (pramāṇa) exist—non-conceptual perception (pratyakṣa) grasping unique momentary particulars (svalakṣaṇa) and conceptual inference (anumāna) operating over constructed universals (sāmānyalakṣaṇa)—Dignāga dissolved scriptural testimony (śabda) into inference, equated the epistemic instrument with its cognitive result (pramāṇaphala = svasaṃvedana), formalized the three-condition criterion of valid reasoning (trairūpya) in the nine-cell Hetucakraḍamaru, and explained general terms without Platonic or Nyāya universals via exclusion of others (anyāpoha). Dharmakīrti deepened this architecture by grounding reality in causal efficacy (arthakriyāsāmarthya), solving the problem of inductive necessity (vyāpti) through natural essential and causal ties (tādātmya and tadutpatti), defending reflexive self-awareness and epistemic idealism via sahopalambhaniyama, and bequeathing a rich late-scholastic tradition through Dharmottara, Śāntarakṣita, Prajñākaragupta, Jñānaśrīmitra, and Ratnakīrti in relentless debate with Kumārila Bhaṭṭa, Vācaspati Miśra, and Udayana.',
  primarySources: [
    'Dignāga, Pramāṇasamuccaya (Compendium of Valid Cognition) & Autocommentary (Pramāṇasamuccayavṛtti)',
    'Dignāga, Hetucakraḍamaru (The Wheel of Reasons)',
    'Dignāga, Nyāyamukha (Introduction to Logic)',
    'Dignāga, Ālambanaparīkṣā (Examination of the Perceptual Object) & Vṛtti',
    'Dharmakīrti, Pramāṇavārttika (Commentary on the Pramāṇasamuccaya: Pramāṇasiddhi, Pratyakṣa, Svārthānumāna, Parārthānumāna) & Svavṛtti',
    'Dharmakīrti, Pramāṇaviniścaya (Ascertainment of Valid Cognition)',
    'Dharmakīrti, Nyāyabindu (Drop of Logic)',
    'Dharmakīrti, Hetubindu (Drop of Reason)',
    'Dharmakīrti, Vādanyāya (Logic of Debate)',
    'Dharmakīrti, Santānāntarasiddhi (Proof of Other Mindstreams)',
    'Dharmottara, Nyāyabinduṭīkā (Authoritative Commentary on Dharmakīrti’s Nyāyabindu)',
    'Śāntarakṣita, Tattvasaṃgraha (Compendium of Principles, esp. Pratyakṣa, Anumāna, Śabdārthaparīkṣā / Apoha, and Bahirarthaparīkṣā)',
  ],
  etymologyLexicon: [
    {
      term: 'Pramāṇa',
      transliteration: 'प्रमाण (Pramāṇa)',
      tradition: 'Indian Epistemology / Dignāga–Dharmakīrti',
      meaning:
        'A reliable epistemic instrument or source of valid, non-deceptive cognition (avisaṃvādaka jñāna); for Dignāga and Dharmakīrti, strictly limited to perception (pratyakṣa) and inference (anumāna).',
      source: 'Pramāṇasamuccaya 1.2; Pramāṇavārttika Pramāṇasiddhi 1–5; Nyāyabindu 1.1',
      contrastTerm: 'Pramāṇābhāsa (pseudo-cognition / error)',
      teachingCue:
        'Contrast Buddhist epistemic minimalism (2 pramāṇas) against Nyāya (4), Sāṃkhya (3), and Bhāṭṭa Mīmāṃsā (6).',
    },
    {
      term: 'Pratyakṣa',
      transliteration: 'प्रत्यक्ष (Pratyakṣa)',
      tradition: 'Dignāga–Dharmakīrti Epistemology',
      meaning:
        'Direct perception: cognition wholly free from conceptual construction (kalpanāpoḍha) and, in Dharmakīrti’s refinement, non-erroneous (abhrānta), grasping the unique particular.',
      source: 'Pramāṇasamuccaya 1.3c; Nyāyabindu 1.4',
      contrastTerm: 'Anumāna (conceptual inference) / Kalpanā (conceptualization)',
      teachingCue:
        'Unlike English "perception" (which often includes "seeing that it is a cup"), Buddhist pratyakṣa is strictly pre-linguistic and non-judgmental.',
    },
    {
      term: 'Svalakṣaṇa',
      transliteration: 'स्वलक्षण (Svalakṣaṇa)',
      tradition: 'Sautrāntika–Yogācāra Pramāṇa',
      meaning:
        'The unique, momentary, causally efficacious particular ("self-characterized") that constitutes the sole object of perception and the ultimate real (paramārthasat).',
      source: 'Pramāṇasamuccaya 1.2; Pramāṇavārttika Pratyakṣa 3, 53–54; Nyāyabindu 1.12–15',
      contrastTerm: 'Sāmānyalakṣaṇa (constructed general feature)',
      teachingCue:
        'Use Dharmakīrti’s test in NB 1.13: a svalakṣaṇa produces different cognitive vividness depending on spatial proximity or distance.',
    },
    {
      term: 'Sāmānyalakṣaṇa',
      transliteration: 'सामान्यलक्षण (Sāmānyalakṣaṇa)',
      tradition: 'Dignāga–Dharmakīrti Nominalism',
      meaning:
        'A general feature or conceptual universal constructed by thought (vikalpa) through exclusion of others; it lacks independent reality and causal efficacy, serving as the direct object of inference and language.',
      source: 'Pramāṇasamuccaya 1.2; Nyāyabindu 1.16–17',
      contrastTerm: 'Svalakṣaṇa (real particular) / Nyāya real Sāmānya',
      teachingCue:
        'Never confuse Buddhist sāmānyalakṣaṇa (conceptual construct) with Abhidharma generic marks (impermanence) or Nyāya’s eternal real universals.',
    },
    {
      term: 'Anyāpoha',
      transliteration: 'अन्यापोह (Anyāpoha)',
      tradition: 'Buddhist Semantics (Dignāga to Ratnakīrti)',
      meaning:
        '"Exclusion of what is other": the nominalist semantic mechanism whereby a general word like "cow" operates not by denoting a real universal "cowness," but by distinguishing items from non-cows.',
      source: 'Pramāṇasamuccaya Ch. 5; Pramāṇavārttika Svārthānumāna 40–185; Ratnakīrti Apohasiddhi',
      contrastTerm: 'Jāti / Sāmānya (realist universal)',
      teachingCue:
        'Highlight that apoha explains how words carve up similarity without invoking a metaphysical entity hovering over particulars.',
    },
    {
      term: 'Trairūpya',
      transliteration: 'त्रैरूप्य (Trairūpya)',
      tradition: 'Dignāga–Dharmakīrti Formal Logic',
      meaning:
        'The three mandatory conditions of a valid logical reason (hetu): (1) pakṣadharmatā (presence in the subject), (2) anvaya (presence in homologues/sapakṣa), and (3) vyatireka (complete absence in heterologues/vipakṣa).',
      source: 'Pramāṇasamuccaya 2.5cd; Hetucakraḍamaru; Nyāyabindu 2.5',
      contrastTerm: 'Hetvābhāsa (fallacious reason failing ≥1 condition)',
      teachingCue:
        'Show how each of the three rules maps onto a classic logical fallacy: unestablished (asiddha), inconclusive (anaikāntika), and contradictory (viruddha).',
    },
    {
      term: 'Arthakriyāsāmarthya',
      transliteration: 'अर्थक्रियासामर्थ्य (Arthakriyāsāmarthya)',
      tradition: 'Dharmakīrti Causal Realism',
      meaning:
        'Capacity for causal efficacy or purposeful effect-production: Dharmakīrti’s decisive ontological criterion distinguishing real momentary particulars from illusory, permanent, or conceptual fictions.',
      source: 'Pramāṇavārttika Pratyakṣa 3, 165; Nyāyabindu 1.15',
      contrastTerm: 'Aśakta / Nitya (causally impotent permanent entity)',
      teachingCue:
        'Ask students: "Can a universal or an unchanging eternal soul boil water or reflect light?" Causal efficacy is the razor that cuts away permanence.',
    },
    {
      term: 'Svasaṃvedana',
      transliteration: 'स्वसंवेदन (Svasaṃvedana)',
      tradition: 'Dignāga–Dharmakīrti Philosophy of Mind',
      meaning:
        'Reflexive self-awareness: every conscious episode non-conceptually illuminates itself (svayaṃ-prakāśa) simultaneously with its object-aspect, preventing infinite regress and serving as pramāṇaphala.',
      source: 'Pramāṇasamuccaya 1.8–12; Pramāṇavārttika Pratyakṣa 320–485; Nyāyabindu 1.10',
      contrastTerm: 'Paraprakāśa / Anuvyavasāya (Nyāya second-order introspection)',
      teachingCue:
        'Use the lamp metaphor: a lamp reveals a jar and itself in one flash; if a second lamp were needed to see the first, an infinite series of lamps would follow.',
    },
  ],
  progressionLadder: [
    {
      tier: 'Basic',
      focus: 'Two-Pramāṇa Architecture, Svalakṣaṇa/Sāmānyalakṣaṇa & Basic Trairūpya',
      competency:
        'State why Dignāga admits strictly two pramāṇas (pratyakṣa and anumāna), distinguish non-conceptual particulars from constructed universals, identify the four types of perception, and apply the three conditions of a valid hetu.',
      diagnosticCheck:
        'Can explain why "seeing a cow" as a categorized judgment already mixes perception with conceptualization (kalpanā), and identify which trairūpya rule fails in a flawed smoke–fire or sound–eternity syllogism.',
    },
    {
      tier: 'Intermediate',
      focus: 'Hetucakra, Apoha Basics, Dharmakīrti’s Three Hetus & Arthakriyā',
      competency:
        'Locate valid vs. invalid cells in Dignāga’s 9-cell Hetucakraḍamaru, contrast Buddhist two-step parārthānumāna with Nyāya’s five-step syllogism, explain why apoha replaces Nyāya jāti, and distinguish svabhāva, kārya, and anupalabdhi hetus.',
      diagnosticCheck:
        'Can show why Cell 2 and Cell 8 are the only valid slots in the Hetucakra and why Cell 5 (audibility) is the asādhāraṇa fallacy; can explain why permanent entities fail arthakriyā.',
    },
    {
      tier: 'Advanced',
      focus: 'Svabhāvapratibandha, Apoha Refinements, Svasaṃvedana & Sahopalambhaniyama',
      competency:
        'Reconstruct Dharmakīrti’s solution to induction via tādātmya and tadutpatti, analyze Kumārila’s and Bhāmaha’s objections to Dignāga’s apoha alongside Dharmakīrti’s causal-pragmatic reply, and trace the regress and memory arguments for svasaṃvedana.',
      diagnosticCheck:
        'Can defend why sahopalambhaniyama aims to dissolve external mind-independent matter without collapsing into solipsism (Santānāntarasiddhi), and why Dharmakīrti adds abhrānta to Dignāga’s kalpanāpoḍha.',
    },
    {
      tier: 'Expert',
      focus: 'Late Navya-Pramāṇa: Dharmottara, Jñānaśrīmitra, Ratnakīrti & Udayana',
      competency:
        'Contrast Dharmottara’s grāhya vs. adhyavaseya, Śāntarakṣita’s tripartite apoha, Jñānaśrīmitra and Ratnakīrti’s simultaneous-qualification apoha (anyāpohaviśiṣṭo vidhiḥ), antarvyāpti vs. bahirvyāpti in universal momentariness (sattvānumāna), and Udayana’s Ātmatattvaviveka counterattack.',
      diagnosticCheck:
        'Can adjudicate the shift from Sautrāntika to Yogācāra on Dharmakīrti’s sliding scale of analysis and explain how Ratnakīrti’s vipakṣabādhakapramāṇa secures universal momentariness against Nyāya objections.',
    },
  ],
  coreConcepts: [
    {
      id: 'two-pramana-vyavastha',
      name: 'Two-Pramāṇa Dualism & Epistemic Division of Labor (Pramāṇavyavasthā)',
      tier: 'Basic',
      subfield: 'two-pramana-dualism',
      definition:
        'Dignāga’s foundational thesis (PS 1.2) that valid epistemic instruments are strictly two—pratyakṣa (perception) and anumāna (inference)—correlating one-to-one with two mutually exclusive classes of objects (prameya): svalakṣaṇa and sāmānyalakṣaṇa.',
      intuitiveAnalogy:
        'Raw high-definition video footage versus a captioned map summary: one captures the unrepeatable concrete sensory event; the other operates entirely through symbols and categories.',
      mechanism:
        'Because every cognizable object is either a unique concrete particular or an abstract general feature—with no third ontological kind—exactly two pramāṇas suffice. Dignāga rejects Nyāya’s pramāṇasaṃplava (that the same fire can be both perceived and inferred) in favor of pramāṇavyavasthā: perception grasps the bare unique fire-flash without naming it "fire," whereas inference knows it only under the general concept "fireness." Scriptural testimony (śabda) and analogy (upamāna) are reduced to inference from speaker reliability or linguistic convention.',
      nuanceAndEdgeCases:
        'Note the crucial distinction between Dignāga and later Dharmakīrti/Dharmottara: while Dignāga maintains strict object-division (vyavasthā) at the level of directly grasped objects (grāhya), Dharmottara introduces adhyavasāya (pragmatic determination) so that inference indirectly targets the real particular for action despite directly grasping a concept.',
      argueAndTeachPlaybook:
        'Challenge students with Nyāya’s counterexample: "Surely I can see fire on the hill AND infer fire from smoke!" Show how Dignāga answers that the two cognitions never grasp the exact same epistemic object.',
      linkedConceptIds: ['svalaksana-particular', 'samanyalaksana-universal', 'pramana-phala-identity'],
      linkedSuiteIds: ['sautrantika-critique', 'yogacara-cittamatra'],
      primarySource: 'Dignāga, Pramāṇasamuccaya 1.2–3 & Vṛtti; Dharmakīrti, Pramāṇavārttika Pratyakṣa 1–6',
      recallAnchor: 'Two objects (particular / universal) → strictly two instruments (perception / inference); no overlap (pramāṇavyavasthā).',
    },
    {
      id: 'pramana-phala-identity',
      name: 'Non-Dual Identity of Pramāṇa and Pramāṇaphala',
      tier: 'Intermediate',
      subfield: 'two-pramana-dualism',
      definition:
        'Dignāga’s revolutionary anti-Nyāya thesis (PS 1.8–10) that the instrument of cognition (pramāṇa) and its cognitive result (pramāṇaphala) are not distinct entities—the cognition itself, bearing an object-aspect (viṣayākāra), functions metaphorically as the "means," while its self-apprehension or object-ascertainment IS the "fruit."',
      intuitiveAnalogy:
        'A mirror’s reflection of a face: we speak as if the mirror "uses" an instrument to produce an image, yet the surface’s taking on the face-shape and the resulting appearance are one single event.',
      mechanism:
        'Nyāya realists separate the sense organ (pramāṇa), sense-object contact (vyāpāra), and resulting judgment (phala) like axe, swinging, and felled tree. Dignāga counters that an unconscious sense organ cannot cognize anything; cognition alone makes the object manifest because it arises with the object’s form (sārūpya / viṣayākāra). Because it appears as having an activity (savyāpārapratītatvāt), we conventionally label the object-likeness the "instrument" and the arising awareness (or svasaṃvitti) the "result."',
      nuanceAndEdgeCases:
        'In PS 1.9–10, Dignāga gives two complementary readings of phala depending on analytical standpoint: (1) from the external-object (Sautrāntika) angle, object-comprehension (arthādhigati) via sārūpya is the result; (2) from the Yogācāra angle, svasaṃvitti (self-awareness) is the result, with the object-aspect (grāhyākāra) as prameya and subject-aspect (grāhakākāra) as pramāṇa.',
      argueAndTeachPlaybook:
        'Always contrast the Nyāya axe–woodcutter triad with Dignāga’s Sārūpya / Svasaṃvitti non-duality—this bridges epistemology directly into Yogācāra idealism.',
      linkedConceptIds: ['two-pramana-vyavastha', 'svasamvedana-reflexive'],
      linkedSuiteIds: ['yogacara-cittamatra', 'sautrantika-critique'],
      primarySource: 'Dignāga, Pramāṇasamuccaya 1.8–12 & Vṛtti; Dharmakīrti, Pramāṇavārttika Pratyakṣa 301–366; Nyāyabindu 1.18–21',
      recallAnchor: 'Pramāṇa = Pramāṇaphala: cognition’s object-likeness (sārūpya) is the "means"; its self-knowing (svasaṃvitti) is the "fruit."',
    },
    {
      id: 'svalaksana-particular',
      name: 'Svalakṣaṇa: The Momentary, Non-Conceptual Particular',
      tier: 'Basic',
      subfield: 'svalaksana-samanyalaksana',
      definition:
        'The unique, unrepeatable, momentary particular (kṣaṇika) free from all spatial, temporal, or conceptual generality; according to Dharmakīrti (NB 1.12–15), it is the exclusive object of perception and the sole ultimately real (paramārthasat) existent because it alone possesses causal efficacy.',
      intuitiveAnalogy:
        'A single lightning flash at an exact millisecond and coordinate—no name, category, or comparison with yesterday’s lightning is inside the flash itself.',
      mechanism:
        'Dharmakīrti provides four diagnostic marks of a svalakṣaṇa in Nyāyabindu 1.12–15: (1) it produces cognitions whose vividness varies with proximity or distance (sannidhānāsannidhānābhyāṃ jñānapratibhāsabhedaḥ), (2) it alone is capable of causal efficacy (arthakriyāsamartha), (3) it is completely unique (asādhāraṇa), not shared across loci, and (4) it lies beyond verbal expression (anabhilāpya).',
      nuanceAndEdgeCases:
        'Although svalakṣaṇa is called "ultimately real" (paramārthasat) in Dharmakīrti’s Sautrāntika-style tier of PV Pratyakṣa 3, within his highest Yogācāra tier even external physical svalakṣaṇas dissolve into momentary moments of non-dual consciousness.',
      argueAndTeachPlaybook:
        'Test students with Dharmakīrti’s proximity criterion: why does a perceived fire feel hotter and appear sharper as you step closer, whereas the concept "fire" never gets warmer or brighter?',
      linkedConceptIds: ['samanyalaksana-universal', 'pratyaksa-kalpanapodha', 'arthakriya-efficacy'],
      linkedSuiteIds: ['sautrantika-critique', 'theravada-abhidhamma'],
      primarySource: 'Dharmakīrti, Nyāyabindu 1.12–15; Pramāṇavārttika Pratyakṣa 3, 53–54',
      recallAnchor: 'Svalakṣaṇa = unique + momentary + causally efficacious + vividness-varying + ineffable.',
    },
    {
      id: 'samanyalaksana-universal',
      name: 'Sāmānyalakṣaṇa & Kalpanā (Constructed Universals)',
      tier: 'Basic',
      subfield: 'svalaksana-samanyalaksana',
      definition:
        'A general feature or universal (e.g., "cowness," "potness," "impermanence") fabricated by conceptual thought (kalpanā / vikalpa) by uniting distinct particulars under a shared exclusion; unlike Nyāya’s eternal real jāti, it is causally inert and conventionally real only (saṃvṛtisat).',
      intuitiveAnalogy:
        'The constellation Orion: the stars are real physical points of light, while the "hunter outline" connecting them exists only in the observer’s conceptual grouping.',
      mechanism:
        'In Dignāga (PS 1.3d), kalpanā is defined as associating a bare datum with name (nāman), universal (jāti), quality (guṇa), action (kriyā), or substance (dravya). Dharmakīrti simplifies this in Nyāyabindu 1.5 to *abhilāpasaṃsargayogyapratibhāsā pratītiḥ*—"a cognition whose appearance is fit to be fused with verbal designation." Because words can only grasp repeatable, shared features, all language and inference operate strictly on sāmānyalakṣaṇas.',
      nuanceAndEdgeCases:
        'Pre-linguistic infants and animals still have conceptual construction (kalpanā) under Dharmakīrti’s definition! Why? Because Dharmakīrti intentionally wrote "fit to be fused with speech" (abhilāpasaṃsarga-yogya) rather than "actually accompanied by uttered Sanskrit words," catching pre-verbal habit patterns (vāsanā) while refuting Bhartṛhari’s claim that all thought is literally overt language.',
      argueAndTeachPlaybook:
        'Emphasize the single word *yogya* ("fit/capable") in NB 1.5—it is one of Dharmakīrti’s sharpest technical innovations over Dignāga’s *nāmajātyādiyojanā*.',
      linkedConceptIds: ['svalaksana-particular', 'anyapoha-exclusion', 'pratyaksa-kalpanapodha'],
      linkedSuiteIds: ['sautrantika-critique', 'analytic-buddhist-philosophy'],
      primarySource: 'Dignāga, Pramāṇasamuccaya 1.3cd; Dharmakīrti, Nyāyabindu 1.5, 1.16–17; Pramāṇavārttika Pratyakṣa 123–145',
      recallAnchor: 'Kalpanā = cognition fit for verbal fusion (*abhilāpasaṃsargayogya*), producing causally inert sāmānyalakṣaṇas.',
    },
    {
      id: 'anyapoha-exclusion',
      name: 'Anyāpoha: Meaning as Exclusion of Others',
      tier: 'Intermediate',
      subfield: 'apoha-semantics',
      definition:
        'Dignāga’s anti-realist theory of language and concepts (PS Ch. 5): general words do not refer by latching onto eternal Platonic/Nyāya universals (sāmānya/jāti) nor by enumerating infinite particulars, but by excluding everything that is not of that kind (anyāpoha, e.g., "cow" excludes non-cows).',
      intuitiveAnalogy:
        'A spotlight fence or boundary line: you don’t need a magical invisible "cowness substance" hovering over cows to herd them—you just keep out everything that is not a cow.',
      mechanism:
        'Dignāga shows that real universals are metaphysically incoherent (how can one eternal, partless entity reside wholly in each separate cow simultaneously without splitting or migrating?) and unnecessary. Since words arise from inferential signs, a word communicates by ruling out incompatible alternatives (vyāvṛtti): "blue lotus" narrows the domain first by excluding non-lotuses, then non-blue things (sāmānādhikaraṇya).',
      nuanceAndEdgeCases:
        'Dignāga’s purely negative phrasing triggered fierce attacks from Bhāmaha and Kumārila Bhaṭṭa (circularity of "cow" ↔ "non-cow" and lack of positive phenomenology). Dharmakīrti, Śāntarakṣita, and Ratnakīrti subsequently transformed apoha from bare negation into pragmatically grounded causal similarity and simultaneous positive-appearance-qualified-by-exclusion.',
      argueAndTeachPlaybook:
        'Pair the metaphysical critique of universals (one-in-many paradox) with Dignāga’s grammatical argument on co-referential adjectives ("blue lotus"): if "blue" and "lotus" denoted positive essences, they would refer to the exact same thing or two unrelated things rather than narrowing an exclusion set.',
      linkedConceptIds: ['samanyalaksana-universal', 'kumarila-bhamaha-apoha-critique', 'ratnakirti-qualified-positive-apoha'],
      linkedSuiteIds: ['analytic-buddhist-philosophy', 'nagarjuna-madhyamaka'],
      primarySource: 'Dignāga, Pramāṇasamuccaya Ch. 5 (Apohaparīkṣā); Dharmakīrti, Pramāṇavārttika Svārthānumāna 40–185',
      recallAnchor: 'No eternal "cowness" needed: "cow" = exclusion of non-cows (*anyāpoha*) narrowing the domain of reference.',
    },
    {
      id: 'trairupya-three-conditions',
      name: 'Trairūpya: The Three Conditions of a Valid Reason (Hetu)',
      tier: 'Basic',
      subfield: 'trairupya-hetucakra',
      definition:
        'Dignāga’s canonical formalization of deductive-inductive validity (PS 2.5cd; NB 2.5): a reason (hetu, H) validly establishes a target property (sādhya, S) of a subject (pakṣa, P) if and only if H satisfies three conditions: pakṣadharmatā, anvaya (sapakṣa presence), and vyatireka (vipakṣa absence).',
      intuitiveAnalogy:
        'Testing a diagnostic biomarker for a disease: (1) the patient actually has the biomarker, (2) the biomarker is attested in known patients with the disease, and (3) the biomarker NEVER appears in anyone guaranteed free of the disease.',
      mechanism:
        'Formally: (1) Pakṣadharmatā: H is present in the subject P (e.g., smoke is on the hill); (2) Sapakṣe sattvam (Anvaya): H is present in at least some homologues (known S-loci, e.g., kitchens with fire and smoke); (3) Vipakṣe ’sattvam (Vyatireka): H is strictly absent from ALL heterologues (non-S loci, e.g., lakes lacking fire never have smoke). Dharmakīrti adds the emphatic particle *eva* ("only"): present *only* in sapakṣa (or in sapakṣa, and *strictly* absent in vipakṣa), tightening logical precision.',
      nuanceAndEdgeCases:
        'Crucial distinction: In condition (2), H need NOT be in *all* sapakṣas—only in *some* sapakṣa! For instance, "effort-born" proves "impermanent" for sound (Hetucakra Cell 8) even though lightning is impermanent without being effort-born. By contrast, condition (3) demands universal exclusion from *all* vipakṣas without exception.',
      argueAndTeachPlaybook:
        'Drill the asymmetry: *some* sapakṣa vs. *zero* vipakṣa! Most students mistakenly think anvaya requires H to be in ALL sapakṣas, which would falsely disqualify valid Cell 8 arguments.',
      linkedConceptIds: ['hetucakra-nine-cells', 'svabhava-karya-anupalabdhi', 'svabhavapratibandha-necessity'],
      linkedSuiteIds: ['analytic-buddhist-philosophy', 'early-buddhist-praxis'],
      primarySource: 'Dignāga, Pramāṇasamuccaya 2.5cd; Hetucakraḍamaru; Dharmakīrti, Nyāyabindu 2.5–7',
      recallAnchor: 'Trairūpya: (1) In pakṣa, (2) in ≥1 sapakṣa, (3) in ZERO vipakṣa.',
    },
    {
      id: 'arthakriya-efficacy',
      name: 'Arthakriyāsāmarthya: Causal Efficacy as the Criterion of Reality',
      tier: 'Intermediate',
      subfield: 'dharmakirti-causal-realism',
      definition:
        'Dharmakīrti’s decisive ontological principle (PV Pratyakṣa 3): "Whatever is capable of causal efficacy (arthakriyāsamartha) is ultimately real here; everything else is conventionally real only."',
      intuitiveAnalogy:
        'Real fire burns and boils water; a painted fire or the abstract concept "fireness" cannot heat a single drop—causal punch separates reality from mental fiction.',
      mechanism:
        'By tying existence (sattva) directly to causal efficacy, Dharmakīrti achieves a sweeping metaphysical purge in one stroke: (1) eternal substances like Ātman, God (Īśvara), Nyāya universals (sāmānya), and inherence (samavāya) cannot produce effects either gradually or simultaneously (kramākramavirodha), proving them non-existent; (2) real things must be radically momentary (kṣaṇika), because if a thing endured unchanged for two moments, it could not behave differently at t1 and t2.',
      nuanceAndEdgeCases:
        'Even "arthakriyā" carries two complementary senses in Dharmakīrti’s corpus: (a) objective causal productivity (producing an effect in the next moment), and (b) pragmatic fulfillment of human purposive action (puruṣārthasiddhi, as when perceiving water leads to quenching thirst—avisaṃvādakatva).',
      argueAndTeachPlaybook:
        'Use arthakriyā as the golden thread uniting Dharmakīrti’s ontology (momentariness), epistemology (non-deceptiveness), and semantics (why apoha tracks practical efficacy).',
      linkedConceptIds: ['svalaksana-particular', 'svabhavapratibandha-necessity', 'ratnakirti-sattvanumana'],
      linkedSuiteIds: ['sautrantika-critique', 'sarvastivada-vaibhasika'],
      primarySource: 'Dharmakīrti, Pramāṇavārttika Pratyakṣa 3, 165; Nyāyabindu 1.15; Hetubindu',
      recallAnchor: 'To be real = to make a causal difference (*arthakriyā*); unchanging permanents make zero difference.',
    },
    {
      id: 'svasamvedana-reflexive',
      name: 'Svasaṃvedana: Reflexive Self-Awareness (Svayaṃ-prakāśa)',
      tier: 'Advanced',
      subfield: 'svasamvedana-idealism',
      definition:
        'The doctrine, pioneered by Dignāga (PS 1.8–12) and extensively proved by Dharmakīrti (PV Pratyakṣa 320–485), that every conscious cognition is inherently, non-conceptually self-aware—simultaneously illuminating both its object-aspect and itself without needing a second-order act of introspection.',
      intuitiveAnalogy:
        'A burning lamp in a dark room: it reveals the table AND illuminates itself in the very same glow, requiring no second flashlight to see the flame.',
      mechanism:
        'Dignāga offers two classic proofs: (1) Infinite regress (anavasthā): if cognition C1 could only be known by a subsequent cognition C2 (Nyāya’s anuvyavasāya), C2 would require C3 ad infinitum, leaving us never aware of anything; (2) Episodic memory (smṛti): we remember not only "blue" but "my seeing of blue" (or "the pleasure I felt"); since memory presupposes prior direct experience of what is remembered, the original cognition must have already experienced itself. Dharmakīrti adds that non-awareness of cognition would block all awareness of objects (apratyakṣopalambhasya nārthadṛṣṭiḥ prasidhyati).',
      nuanceAndEdgeCases:
        'Within Mahāyāna, svasaṃvedana became the sharpest inter-school fault line: Yogācāra–Pramāṇa thinkers (and Śāntarakṣita) treated it as the indispensable definition of sentience (jaḍa vs. ajaḍa), whereas Prāsaṅgika Mādhyamikas like Candrakīrti (MA 6.72–78) and Śāntideva (BCA 9.17–26) fiercely attacked it—deploying the "sword cannot cut itself" and "rat-bite poison" objections!',
      argueAndTeachPlaybook:
        'Stage the three-way seminar debate: Nyāya (second-order introspection anuvyavasāya) vs. Dignāga–Dharmakīrti (intrinsic reflexive svasaṃvedana) vs. Candrakīrti–Śāntideva (Prāsaṅgika rejection of intrinsic reflexivity).',
      linkedConceptIds: ['pramana-phala-identity', 'sahopalambhaniyama-idealism', 'dharmakirti-sliding-scale'],
      linkedSuiteIds: ['yogacara-cittamatra', 'nagarjuna-madhyamaka', 'analytic-buddhist-philosophy'],
      primarySource: 'Dignāga, Pramāṇasamuccaya 1.8–12; Dharmakīrti, Pramāṇavārttika Pratyakṣa 320–485; Pramāṇaviniścaya 1.54–59',
      recallAnchor: 'No infinite regress + memory of seeing → every cognition self-illuminates (*svasaṃvedana*).',
    },
    {
      id: 'santarakshita-ratnakirti-synthesis',
      name: 'Navya-Pramāṇa Refinements: Dharmottara, Jñānaśrīmitra & Ratnakīrti',
      tier: 'Expert',
      subfield: 'late-navya-pramana',
      definition:
        'The post-Dharmakīrti Pāla-era renaissance (8th–11th c. CE) that defended Buddhist epistemology against Kumārila, Vācaspati Miśra, and Udayana by refining pragmatic determination (adhyavasāya), simultaneous qualified-positive apoha, internal concomitance (antarvyāpti), and universal momentariness (sattvānumāna).',
      intuitiveAnalogy:
        'Retrofitting a master fortress for artillery warfare: keeping Dignāga and Dharmakīrti’s foundations while sealing every logical gap exploited by Nyāya and Mīmāṃsā critics.',
      mechanism:
        'Key breakthroughs include: (1) Dharmottara’s split between direct grasped object (grāhya) and pragmatically ascertained target (adhyavaseya), explaining how conceptual inference guides action toward real particulars; (2) Jñānaśrīmitra and Ratnakīrti’s synthesis of apoha as *anyāpohaviśiṣṭo vidhiḥ* ("a positive mental representation qualified simultaneously by exclusion of others"), defeating Kumārila’s phenomenology objection; (3) Ratnakīrti’s formal *sattvānumāna* proving momentariness directly from existence (*arthakriyākāritva*) via internal concomitance (*antarvyāpti*) and *vipakṣabādhakapramāṇa*, sparking Udayana’s monumental *Ātmatattvaviveka* counteroffensive.',
      nuanceAndEdgeCases:
        'Notice the internal Buddhist split between Śāntarakṣita/Kamalaśīla (who use Dignāga–Dharmakīrti logic as an analytical ladder ascending to Madhyamaka emptiness via *ekānekaviyoga*) and Prajñākaragupta/Jñānaśrīmitra/Ratnakīrti (who defend *sākāra-vijñānavāda* / *citrādvaita* Yogācāra as the ultimate truth against *nirākāravādins* like Ratnākaraśānti).',
      argueAndTeachPlaybook:
        'Map the 600-year arc so students do not stop at Dharmakīrti: show how Ratnakīrti vs. Udayana represents the absolute summit of classical Indian analytical philosophy.',
      linkedConceptIds: ['ratnakirti-qualified-positive-apoha', 'ratnakirti-sattvanumana', 'dharmottara-grhya-adhyavaseya'],
      linkedSuiteIds: ['tathagatagarbha-synthesis', 'tibetan-scholasticism', 'yogacara-cittamatra'],
      primarySource: 'Dharmottara, Nyāyabinduṭīkā; Jñānaśrīmitra, Apohaprakaraṇa; Ratnakīrti, Apohasiddhi & Kṣaṇabhaṅgasiddhi; Udayana, Ātmatattvaviveka',
      recallAnchor: 'Late Pramāṇa = adhyavasāya (Dharmottara) + qualified-positive apoha + antarvyāpti momentariness (Jñānaśrīmitra/Ratnakīrti) vs. Udayana.',
    },
  ],
  conceptualChains: [
    {
      id: 'dignaga-epistemic-architecture-chain',
      title: 'From Radical Empiricism to Epistemic Idealism in Dignāga',
      subfield: 'two-pramana-dualism',
      arcSummary:
        'Traces how Dignāga’s strict separation of non-conceptual perception and conceptual inference leads internally to reflexive self-awareness and the Yogācāra dissolution of mind-independent atoms.',
      synthesisTakeaway:
        'Epistemology is never neutral in Dignāga: tightening perception to bare non-conceptual acquaintance ultimately destabilizes naive external realism.',
      linkedConceptIds: ['two-pramana-vyavastha', 'pramana-phala-identity', 'svasamvedana-reflexive'],
      steps: [
        {
          stepNumber: 1,
          label: 'Dual Object Partition',
          thinkerOrText: 'Dignāga, Pramāṇasamuccaya 1.2',
          claim: 'Reality splits exhaustively into unique particulars (svalakṣaṇa) and constructed generalities (sāmānyalakṣaṇa), justifying strictly two pramāṇas.',
          transitionWhy: 'If no third object-type exists, scripture (śabda) and analogy cannot be independent pramāṇas.',
        },
        {
          stepNumber: 2,
          label: 'Purification of Perception',
          thinkerOrText: 'Dignāga, Pramāṇasamuccaya 1.3cd',
          claim: 'Perception (pratyakṣa) is strictly stripped of all conceptual associations (kalpanāpoḍha: name, universal, quality, action, substance).',
          transitionWhy: 'Once external categorized objects are relegated to mental construction, what actually contacts cognition?',
        },
        {
          stepNumber: 3,
          label: 'Non-Dual Pramāṇa–Phala Collapse',
          thinkerOrText: 'Dignāga, Pramāṇasamuccaya 1.8–10',
          claim: 'Cognition’s bearing an object-aspect (viṣayākāra) IS the instrument, and its self-apprehension (svasaṃvitti) IS the result.',
          transitionWhy: 'If cognition only ever accesses its own internal aspect (ākāra), how can external atoms serve as the perceptual object?',
        },
        {
          stepNumber: 4,
          label: 'Refutation of External Object-Causes',
          thinkerOrText: 'Dignāga, Ālambanaparīkṣā 1–8',
          claim: 'Neither individual invisible atoms (missing the macro-appearance) nor macro-aggregates (lacking substantial reality) can be the perceptual support (ālambana); the internal cognizable form (jñeyarūpa) itself is the object.',
          transitionWhy: 'Dignāga’s epistemic analysis culminates smoothly in Yogācāra sākāra-vijñānavāda.',
        },
      ],
    },
    {
      id: 'apoha-dialectical-evolution',
      title: 'The Four-Stage Evolution of Apoha Semantics',
      subfield: 'apoha-semantics',
      arcSummary:
        'Follows the 500-year philosophical arms race from Dignāga’s negative exclusion through Kumārila’s critique to Dharmakīrti’s causal pragmatism, Śāntarakṣita’s reflection synthesis, and Ratnakīrti’s simultaneous qualification.',
      synthesisTakeaway:
        'Each Brahmanical attack forced Buddhist logicians to refine how positive conceptual appearances and negative exclusions collaborate without invoking real universals.',
      linkedConceptIds: ['anyapoha-exclusion', 'samanyalaksana-universal', 'santarakshita-ratnakirti-synthesis'],
      steps: [
        {
          stepNumber: 1,
          label: 'Pure Exclusion Formulation',
          thinkerOrText: 'Dignāga, Pramāṇasamuccaya Ch. 5',
          claim: 'General terms operate like inferential signs via anyāpoha ("exclusion of non-X"), eliminating real jāti universals.',
          transitionWhy: 'Leaves unclear how "non-cow" is known without circularly presupposing "cow," and why speech feels positive.',
        },
        {
          stepNumber: 2,
          label: 'Realist Counterattack',
          thinkerOrText: 'Kumārila Bhaṭṭa (Ślokavārttika) & Bhāmaha (Kāvyālaṃkāra)',
          claim: 'Exclusion presupposes a positive basis (mutual dependence, itaretarāśraya), fails phenomenological immediacy, and makes negative sentences redundant.',
          transitionWhy: 'To survive Mīmāṃsā–Nyāya scrutiny, apoha had to be grounded in pre-linguistic causal experience.',
        },
        {
          stepNumber: 3,
          label: 'Causal-Pragmatic Reorientation',
          thinkerOrText: 'Dharmakīrti, Pramāṇavārttika Svārthānumāna 40–185',
          claim: 'Distinct particulars produce a single cognitive judgment (ekapratyavamarśa) due to shared causal capacities (ekārthakriyā); the mind projects a mental image (buddhyākāra) whose functional role is practical exclusion.',
          transitionWhy: 'Still raised a question: when hearing "cow," does the positive image come first or the exclusion?',
        },
        {
          stepNumber: 4,
          label: 'Tripartite & Simultaneous Synthesis',
          thinkerOrText: 'Śāntarakṣita (TS), Jñānaśrīmitra & Ratnakīrti (Apohasiddhi)',
          claim: 'A word evokes a positive mental appearance simultaneously qualified by exclusion of others (anyāpohaviśiṣṭo vidhiḥ)—neither pure negation nor sequential two-step.',
          transitionWhy: 'Resolves phenomenology and circularity while keeping ultimate ontology strictly nominalist.',
        },
      ],
    },
    {
      id: 'dharmakirti-induction-to-momentariness',
      title: 'From Inductive Necessity (Svabhāvapratibandha) to Universal Momentariness',
      subfield: 'dharmakirti-causal-realism',
      arcSummary:
        'Demonstrates how Dharmakīrti’s repair of Dignāga’s induction problem via natural causal/essential necessity seamlessly drives his metaphysical proof of radical momentariness.',
      synthesisTakeaway:
        'The same causal realism that guarantees reliable inference (tadutpatti + tādātmya) guarantees that nothing unchanging can ever exist.',
      linkedConceptIds: ['arthakriya-efficacy', 'trairupya-three-conditions', 'santarakshita-ratnakirti-synthesis'],
      steps: [
        {
          stepNumber: 1,
          label: 'Dignāga’s Observational Gap',
          thinkerOrText: 'Dignāga, Hetucakraḍamaru',
          claim: 'Observing smoke with fire in kitchens and absent in lakes does not by itself prove smoke could never arise without fire elsewhere.',
          transitionWhy: 'Cārvāka skeptics and realists demand a non-accidental ground for universal concomitance (vyāpti).',
        },
        {
          stepNumber: 2,
          label: 'Natural Connection (Svabhāvapratibandha)',
          thinkerOrText: 'Dharmakīrti, Pramāṇavārttika Svārthānumāna 1–39; Hetubindu',
          claim: 'Invariable concomitance holds solely through essential identity (tādātmya → svabhāva-hetu) or causal origination (tadutpatti → kārya-hetu), discerned via perception and non-perception (pañcakāraṇī).',
          transitionWhy: 'If causal production is the backbone of reality and inference, what qualifies as real?',
        },
        {
          stepNumber: 3,
          label: 'Causal Efficacy Criterion',
          thinkerOrText: 'Dharmakīrti, Pramāṇavārttika Pratyakṣa 3',
          claim: 'Only what possesses causal efficacy (arthakriyāsāmarthya) is ultimately real.',
          transitionWhy: 'Apply this criterion to putatively permanent things (Ātman, God, universals, stable atoms).',
        },
        {
          stepNumber: 4,
          label: 'Kramākrama Dilemma & Sattvānumāna',
          thinkerOrText: 'Dharmakīrti (PV/VN) → Jñānaśrīmitra & Ratnakīrti (Kṣaṇabhaṅgasiddhi)',
          claim: 'A permanent entity can produce effects neither simultaneously (else nothing remains for later) nor sequentially (else its nature changed, violating permanence); hence whatever exists is momentary (yat sat tat kṣaṇikam).',
          transitionWhy: 'Completes the philosophical fusion of Sautrāntika momentariness with formal logic.',
        },
      ],
    },
  ],
  argumentReconstructions: [
    {
      id: 'arg-two-pramana-limitation',
      title: 'Dignāga’s Exhaustive Proof of Exactly Two Pramāṇas',
      subfield: 'two-pramana-dualism',
      proponent: 'Dignāga (expanded by Dharmakīrti)',
      sourceWork: 'Pramāṇasamuccaya 1.2 & Vṛtti; Pramāṇavārttika Pratyakṣa 1–63',
      premises: [
        'P1: Valid epistemic instruments (pramāṇas) are individuated strictly by the fundamental ontological kinds of cognizable objects (prameya).',
        'P2: Every possible object of valid cognition is either a unique, causally efficacious particular (svalakṣaṇa) or a repeatable general feature/concept (sāmānyalakṣaṇa), with no third ontological category.',
        'P3: Pratyakṣa (non-conceptual perception) alone grasps svalakṣaṇas, while anumāna (inference) alone grasps sāmānyalakṣaṇas.',
      ],
      bridgeRule: 'Functional completeness and non-redundancy of epistemic instruments over an exhaustive bipartite domain.',
      conclusion: 'Therefore, there are strictly two pramāṇas—pratyakṣa and anumāna—and putative extra pramāṇas like scriptural testimony (śabda) or analogy (upamāna) reduce to inference.',
      steelmanVersion:
        'Even if someone proposes a subtle or supersensible object (like dharma, karma, or distant stars), insofar as it is cognized discursively via concepts/words it belongs to sāmānyalakṣaṇa (inference), and insofar as it is encountered directly in yogic or sensory intuition it is svalakṣaṇa (perception).',
      classicObjection:
        'Nyāya and Mīmāṃsā object (e.g., Uddyotakara, Kumārila): (1) the same fire can be inferred from smoke and later perceived directly (pramāṇasaṃplava), refuting strict domain separation; (2) Vedic testimony conveys supersensible moral truths (dharma) inaccessible to human perception or ordinary causal inference.',
      counterReply:
        'Dignāga and Dharmakīrti reply: (1) inference cognizes only "fire-in-general" (an exclusion of non-fire), whereas perception contacts the unique blazing heat-moment—they never share the exact same object; (2) trustworthy testimony is just an inference from the speaker’s verified non-deceptiveness, whereas authorless Vedic injunctions lack any verifiable connection to reality.',
      seminarDebateMove:
        'Ask a Nyāya opponent: "Name one cognitive content delivered by testimony or analogy that is neither direct sensory acquaintance nor a conceptual relation—if it uses words, it already relies on inferential signs!"',
      teachingAnalogy:
        'Analog and digital capture: if every experience is either raw uncategorized sensory impact or symbolic categorization, adding a third category like "reading a book" is still symbolic decoding, not a third irreducible faculty.',
    },
    {
      id: 'arg-svasamvedana-regress-memory',
      title: 'Dignāga & Dharmakīrti’s Regress and Memory Argument for Svasaṃvedana',
      subfield: 'svasamvedana-idealism',
      proponent: 'Dignāga & Dharmakīrti',
      sourceWork: 'Pramāṇasamuccaya 1.11–12; Pramāṇavārttika Pratyakṣa 320–485; Pramāṇaviniścaya 1.54',
      premises: [
        'P1: We clearly have episodic memory not only of external contents ("blue") but also of our conscious acts ("my seeing of blue" or "my past pleasure").',
        'P2: Memory (smṛti) can recall only what was previously directly experienced (anubhūta).',
        'P3: If a primary cognition C1 were not aware of itself when occurring, it could only be experienced via a distinct second-order cognition C2 (Nyāya’s anuvyavasāya)—which either remains unknown itself (making C1’s being known impossible) or requires C3 ad infinitum (anavasthā).',
      ],
      bridgeRule: 'Elimination of infinite epistemic regress combined with the experiential precondition of reflexive memory.',
      conclusion: 'Therefore, every conscious cognition must non-conceptually illuminate itself (svasaṃvedana) in the very act of arising, simultaneously with its object-aspect.',
      steelmanVersion:
        'Reflexive self-awareness does not treat consciousness as both subject and object in the same sense (the Prāsaṅgika "knife cutting itself" caricature); rather, luminosity (prakāśatā) is the non-dual nature of consciousness itself, distinguishing mental events from insentient stones.',
      classicObjection:
        'Nyāya (Uddyotakara, Jayanta) claims C2 (anuvyavasāya) need not itself be cognized unless a third voluntary attention occurs, halting regress; meanwhile Mādhyamikas (Candrakīrti MA 6.72–78, Śāntideva BCA 9.17–26) object that an action cannot operate on itself (a blade cannot cut itself, a fingertip cannot touch itself) and memory of seeing can be inferred from remembering the object ("the rat-bite wound" analogy).',
      counterReply:
        'Dharmakīrti replies to Nyāya: an uncognized C2 leaves C1 just as blind as an unconscious stone, and shifting attention to C2 interrupts the perceptual stream; against Madhyamaka, lamp-illumination is not a transitive physical action like cutting—light needs no second light to shine, and BCA’s rat-bite inference yields only conceptual knowledge ("I must have seen blue"), not vivid first-person episodic recall ("how it felt to see blue").',
      seminarDebateMove:
        'Pin the Nyāya objector down: "At the exact moment you see blue (before any second-order reflection C2), are you conscious of seeing blue or completely zombie-blind to your own seeing?"',
      teachingAnalogy:
        'A glowing ember vs. a scalpel: a scalpel cuts something else (transitive action), whereas a glowing ember does not wait for a flashlight to become visible—its nature IS to glow.',
    },
    {
      id: 'arg-sahopalambhaniyama-idealism',
      title: 'Dharmakīrti’s Sahopalambhaniyama Proof of Epistemic Idealism',
      subfield: 'svasamvedana-idealism',
      proponent: 'Dharmakīrti (elaborated by Prajñākaragupta & Jñānaśrīmitra)',
      sourceWork: 'Pramāṇaviniścaya 1.54cd–59; Pramāṇavārttika Pratyakṣa 388–391',
      premises: [
        'P1: Blue and the awareness of blue are subject to an invariable rule of simultaneous co-apprehension (sahopalambhaniyama): one never experiences blue without awareness of blue, nor awareness without an object-aspect.',
        'P2: Distinct, mutually independent entities (like a cow and a horse, or a pot and a cloth) can be apprehended separately without one another.',
        'P3: Furthermore, an unperceived cognition cannot ground perception of an external object (apratyakṣopalambhasya nārthadṛṣṭiḥ prasidhyati).',
      ],
      bridgeRule: 'Invariable co-apprehension entails identity of ontological nature (abheda), just as in the optical illusion of a double moon.',
      conclusion: 'Therefore, the phenomenal object ("blue") and the cognition apprehending it are non-different (abheda); what appears as an external object is an internal aspect of consciousness.',
      steelmanVersion:
        'Even if an external realist claims causal regularity explains why blue and blue-cognition co-occur, Dharmakīrti points out that we never have independent access to the supposed external cause outside consciousness to verify any causal match (sārūpya) in the first place.',
      classicObjection:
        'Realists (Kumārila, Vācaspati Miśra, Udayana) and even Sautrāntikas object: (1) "together" (saha) presupposes two distinct things, so arguing from co-apprehension to identity is self-contradictory; (2) co-apprehension proves only epistemic inseparability (you can’t perceive X without perceiving), NOT metaphysical identity between external blue and internal awareness—just as Rahu is only seen during an eclipse without being identical to the moon!',
      counterReply:
        'Dharmakīrti and Śāntarakṣita reply: "saha" here means *ekasāmagryadhīna* or *ekapratibhāsa*—appearing within one single phenomenological presentation, provisionally speaking as if two in order to refute dualism (like pointing out the "two" moons are one); and if an external blue existed independently, nothing explains why its bare causal contact would necessarily share phenomenal presentation.',
      seminarDebateMove:
        'Expose the realist’s hidden equivocation: ask them to exhibit ONE instance of blue outside awareness to establish the comparison class for "two things always appearing together."',
      teachingAnalogy:
        'Dreaming of a blue mountain: you never encounter the dream-mountain without the dream-awareness, nor dream-awareness completely empty of form—not because two separate real objects are glued together, but because both are facets of one mind-event.',
    },
  ],
  operationalAnalysis: {
    id: 'protocol-trairupya-diagnosis',
    title: 'Trairūpya & Svabhāvapratibandha Argument Audit Protocol',
    subfield: 'trairupya-hetucakra',
    purpose:
      'Diagnose any Buddhist or Brahmanical inference (anumāna) step-by-step for formal validity under Dignāga’s three-condition Trairūpya, classify its exact Hetucakra cell or Hetvābhāsa fallacy, and verify whether its vyāpti rests on Dharmakīrti’s natural necessity (tādātmya, tadutpatti, or anupalabdhi).',
    steps: [
      {
        phase: '1. Formulate Pakṣa, Sādhya & Hetu',
        operation:
          'Isolate the subject (pakṣa, P), target property to be proved (sādhya, S), and probative reason (hetu, H), confirming the thesis is neither already contradicted by perception/inference nor unaccepted by the proponent.',
        edgeCaseFailure:
          'Āśrayāsiddha (unestablished subject): arguing about properties of "the horn of a hare" or an unshared metaphysical substratum (like Ātman in a Buddhist–Naiyāyika debate without common ground).',
      },
      {
        phase: '2. Test Pakṣadharmatā (Condition 1)',
        operation:
          'Check whether H actually belongs to P and is mutually agreed upon by both debaters (ubhayasiddha) without perceptual or logical contradiction.',
        edgeCaseFailure:
          'Asiddha (unestablished reason): e.g., claiming "Sound is impermanent because it is visible"—visibility fails to reside in sound (svarūpāsiddha).',
      },
      {
        phase: '3. Map Sapakṣa (Anvaya) & Vipakṣa (Vyatireka) in the Hetucakra',
        operation:
          'Check whether H occurs in at least one homologue (sapakṣa, where S holds) AND in zero heterologues (vipakṣa, where ¬S holds). Valid reasons land strictly in Cell 2 (All sapakṣa, No vipakṣa) or Cell 8 (Some sapakṣa, No vipakṣa).',
        edgeCaseFailure:
          'Anaikāntika (inconclusive, e.g., Cell 5 *asādhāraṇa* "audible" appearing in neither sapakṣa nor vipakṣa) or Viruddha (contradictory, Cells 4 & 6 appearing in NO sapakṣa and ALL/SOME vipakṣa).',
      },
      {
        phase: '4. Audit Vyāpti Grounding (Dharmakīrti’s Filter)',
        operation:
          'Determine whether the H → S concomitance rests on (a) tādātmya (svabhāva-hetu), (b) tadutpatti (kārya-hetu), or (c) perceptual non-apprehension (anupalabdhi-hetu), rather than accidental empirical correlation.',
        edgeCaseFailure:
          'Inferring smoke from fire (a non-necessary reversed causal link: dry fuel can burn smokelessly!) or claiming "all swans are white" without natural essential connection.',
      },
    ],
    workedCase: {
      scenario:
        'An opponent argues: "Sound must be permanent because it is audible (śrāvaṇa), unlike a pot (which is impermanent and inaudible)."',
      diagnosis:
        'Step 1–2: Subject = Sound (P), Target = permanent (S), Reason = audible (H). Audibility IS present in sound, so Pakṣadharmatā passes. Step 3: Check Sapakṣa (other permanent things like space/atoms): is audibility in any of them? NO. Check Vipakṣa (impermanent things like pots, lightning): is audibility in any of them? NO. Result: Hetucakra Cell 5 (No sapakṣa, No vipakṣa) → Asādhāraṇa-anaikāntika ("uniquely over-specific inconclusive reason"). It fails Condition 2 (anvaya) and provides zero independent concomitance.',
    },
    applyInDebateOrTeaching:
      'Use this 4-step protocol live in seminar by testing famous classical puzzles: "fire → smoke" (fails tadutpatti direction), "effort-born → impermanent" (passes in Cell 8!), and "knowable → permanent" (fails in Cell 1).',
  },
  wisdomOutline: [
    'Two objects, two instruments: perception meets the unrepeatable real without words; inference navigates the world using exclusion-built maps.',
    'Perception is silent: the moment you think "that is a blue lotus," pure pratyakṣa has already handed the baton to conceptual kalpanā.',
    'An instrument of knowing is not a physical axe striking a separate tree; cognition’s taking on an object-form and knowing itself are one non-dual event.',
    'General words do not point to eternal Platonic ghosts hovering above particulars; they carve practical boundaries by excluding what fails the test (*anyāpoha*).',
    'To exist in truth is to make a causal difference (*arthakriyā*); whatever sits eternally frozen outside change can neither burn a hand nor cause a thought.',
    'Observation alone sees only "so far"; necessity comes only when the reason shares the target’s nature (*tādātmya*) or springs from it as effect from cause (*tadutpatti*).',
    'Consciousness is a lamp, not a blind mirror waiting for a second eye: every awareness illuminates itself in the very instant it illuminates its world.',
  ],
  connectionsAndPatterns: {
    recurringPatterns: [
      {
        name: 'Epistemic Minimalism & Domain Bifurcation',
        subfield: 'two-pramana-dualism',
        mechanics:
          'Whenever rival schools multiply epistemic faculties (testimony, analogy, presumption, non-perception) or ontological kinds (universals, inherence, substances), Dignāga and Dharmakīrti compress them back into a strict two-tier divide: non-conceptual momentary efficacy vs. conceptual inferential construction.',
        canonicalExamples: [
          'Reducing Nyāya’s 4 pramāṇas and Mīmāṃsā’s 6 pramāṇas to pratyakṣa + anumāna (PS 1.2)',
          'Reducing Dharmakīrti’s valid hetus strictly to svabhāva, kārya, and anupalabdhi (NB 2.11–12)',
        ],
        recognitionCue:
          'Look for "strictly two" or "exhaustively three" partitions coupled with reduction of putative extra categories to inference or conceptualization.',
        teachingHook:
          'Frame Dignāga as India’s razor-sharp epistemic minimalist—Ockham’s razor sharpened by Abhidharma anti-substantialism.',
        linkedConceptIds: ['two-pramana-vyavastha', 'svalaksana-particular'],
      },
      {
        name: 'Sliding Scale of Analysis (Sautrāntika → Yogācāra)',
        subfield: 'svasamvedana-idealism',
        mechanics:
          'Dharmakīrti argues provisionally at a Sautrāntika external-particular tier when debating external realists on causal inference, then ascends to a Yogācāra mentalist tier when analyzing perception’s immediate object (sahopalambhaniyama), letting each tier dissolve the presuppositions of the previous one.',
        canonicalExamples: [
          'PV Pratyakṣa 3 (Sautrāntika causal svalakṣaṇas) → PV Pratyakṣa 320–485 (Yogācāra svasaṃvedana & vijñaptimātra)',
          'Śāntarakṣita’s Madhyamakālaṃkāra extending the ladder one step further from Yogācāra to Madhyamaka',
        ],
        recognitionCue:
          'Whenever Dharmakīrti seems to contradict himself on whether external matter exists, check which analytical tier of the text is active.',
        teachingHook:
          'Use Dreyfus and Dunne’s "sliding scale" insight to prevent students from misreading Dharmakīrti as confused between Sautrāntika and Yogācāra.',
        linkedConceptIds: ['svalaksana-particular', 'sahopalambhaniyama-idealism'],
      },
      {
        name: 'Causal-Pragmatic Grounding of Concepts (Samāropa + Arthakriyā)',
        subfield: 'apoha-semantics',
        mechanics:
          'Instead of treating concepts as pure fabrications floating in a vacuum or as mirrors of eternal Platonic Forms, Dharmakīrti shows how real causally distinct particulars trigger similar practical responses, leading the mind to superimpose a shared image (*ākāra*) for action.',
        canonicalExamples: [
          'Different medicinal herbs or cows causing shared expectation of healing/milk (PV Svārthānumāna 73–75)',
          'Dharmottara’s adhyavasāya bridging conceptual inference back to real svalakṣaṇas',
        ],
        recognitionCue:
          'Look for the pairing of "error/superimposition" (samāropa / bhrānti) with "successful practical attainment" (avisaṃvādakatva / arthakriyā).',
        teachingHook:
          'Explain how Buddhist inference can be "technically mistaken" (identifying a mental image with an external particular) yet epistemically reliable!',
        linkedConceptIds: ['samanyalaksana-universal', 'anyapoha-exclusion', 'arthakriya-efficacy'],
      },
      {
        name: 'Kramākrama Dilemma Against Permanence',
        subfield: 'dharmakirti-causal-realism',
        mechanics:
          'A recurring destructive fork used against Ātman, Īśvara, eternal Vedas, and Nyāya universals: ask whether an unchanging entity produces its effects all at once (simultaneously) or one by one (sequentially)—both horns destroy permanence.',
        canonicalExamples: [
          'Dharmakīrti’s refutation of Īśvara and eternal entities (PV Pramāṇasiddhi / Svārthānumāna)',
          'Ratnakīrti’s Kṣaṇabhaṅgasiddhi proving universal momentariness from sattva',
        ],
        recognitionCue:
          'Spot the binary fork: "If simultaneous, why any later capacity? If sequential, why wait for conditions if its nature is already complete?"',
        teachingHook:
          'Call this the "Permanent Entity Paradox": if nothing inside changes, why does it act at 3:00 PM instead of 2:00 PM?',
        linkedConceptIds: ['arthakriya-efficacy', 'santarakshita-ratnakirti-synthesis'],
      },
    ],
    crossConnections: [
      {
        targetSuiteId: 'sautrantika-critique',
        targetSuiteTitle: 'Sautrāntika Nominalism & Vasubandhu’s Kośa',
        bridgeConcept: 'Momentariness (Kṣaṇabhaṅga) & Anti-Realism Toward Universals/Unconditioned Dharmas',
        structuralParallel:
          'Dignāga and Dharmakīrti inherit Vasubandhu’s Sautrāntika nominalism—reducing Sarvāstivāda’s 75 dharmas, prāpti, and unconditioned space to conceptual designations (prajñaptisat) while treating momentary causal efficacy as the hallmark of dravyasat.',
        keyContrast:
          'Whereas Abhidharmakośa-era Sautrāntika argues largely through scriptural and Abhidharma causation critiques, Dharmakīrti weaponizes formal trairūpya logic and the kramākrama dilemma for pan-Indian public debate.',
        teachingBridge:
          'Trace the lineage directly: Vasubandhu → Dignāga (his reputed disciple) → Dharmakīrti → Ratnakīrti.',
      },
      {
        targetSuiteId: 'yogacara-cittamatra',
        targetSuiteTitle: 'Yogācāra, Vijñaptimātra & Eight Consciousnesses',
        bridgeConcept: 'Sākāra Cognition, Ālambanaparīkṣā & Svasaṃvedana',
        structuralParallel:
          'Dignāga’s Ālambanaparīkṣā formalizes Vasubandhu’s Viṃśatikā atom-critique into rigorous epistemic form, while svasaṃvedana and sahopalambhaniyama anchor Yogācāra sākāravāda (consciousness bearing inherent phenomenal aspects).',
        keyContrast:
          'Classical Yogācāra (Asaṅga/Vasubandhu) centers on the eight consciousnesses (ālayavijñāna, kliṣṭamanas) and Trisvabhāva; Dignāga–Dharmakīrti drop or minimize ālayavijñāna in public pramāṇa treatises to engage non-Buddhist realists without scriptural premises.',
        teachingBridge:
          'Ask students why Dignāga’s Pramāṇasamuccaya barely mentions ālayavijñāna despite his Yogācāra allegiance.',
      },
      {
        targetSuiteId: 'nagarjuna-madhyamaka',
        targetSuiteTitle: 'Nāgārjuna & The Madhyamaka Dialectic',
        bridgeConcept: 'Pramāṇa Foundationalism vs. Vigrahavyāvartanī & Prāsaṅgika Critique of Svasaṃvedana',
        structuralParallel:
          'Both Madhyamaka and Pramāṇa dismantle Brahmanical substance metaphysics (Ātman, eternal universals, Nyāya categories) and distinguish ultimate reality from conceptual fabrication.',
        keyContrast:
          'Dharmakīrti grounds epistemology in ultimately real momentary svalakṣaṇas and reflexive svasaṃvedana, whereas Candrakīrti (Prasannapadā Ch. 1, MA 6) and Śāntideva (BCA 9) reject autonomous Dignāgan syllogisms, svalakṣaṇas, and svasaṃvedana as residual foundationalism.',
        teachingBridge:
          'Show how Śāntarakṣita bridges the two in Madhyamakālaṃkāra, while Candrakīrti pulls them apart.',
      },
    ],
  },
  keyDistractors: [
    {
      id: 'dist-pramana-english-perception',
      trapName: 'Conflating Buddhist Pratyakṣa with Propositional "Seeing That"',
      subfield: 'two-pramana-dualism',
      severity: 'Classic',
      confusedPair: 'Non-conceptual pratyakṣa vs. perceptual judgment (savikalpaka pratyakṣa)',
      whySmartLearnersFallForIt:
        'In everyday English and Nyāya epistemology, "seeing a blue pot" counts as perception (savikalpaka pratyakṣa), so students assume Dignāga’s pratyakṣa includes object-recognition and naming.',
      exactDistinction:
        'For Dignāga and Dharmakīrti, the instant you identify "pot" or "blue," conceptualization (kalpanā) has already occurred—making that judgment inferential/conceptual rather than pure pratyakṣa, which is strictly kalpanāpoḍha.',
      primarySourceDisproof: 'Dignāga, Pramāṇasamuccaya 1.3c; Dharmakīrti, Nyāyabindu 1.4–5.',
      quickDiagnosticTest:
        'Does the cognition involve a word or repeatable category ("fit to be fused with speech")? If yes, it is NOT pratyakṣa in the Dignāga–Dharmakīrti system.',
      argueToExposeIt:
        'Explain that Nyāya accepts two stages of perception (nirvikalpaka and savikalpaka), whereas Dignāga amputates the second stage out of perception altogether.',
    },
    {
      id: 'dist-svalaksana-substance',
      trapName: 'Treating Svalakṣaṇa as an Enduring Atomic Substance',
      subfield: 'svalaksana-samanyalaksana',
      severity: 'Subtle',
      confusedPair: 'Buddhist momentary svalakṣaṇa vs. Vaiśeṣika permanent atom (paramāṇu)',
      whySmartLearnersFallForIt:
        'Because Dharmakīrti calls svalakṣaṇa "ultimately real" (paramārthasat) at the Sautrāntika tier, readers mistake it for a tiny enduring physical billiard-ball substance.',
      exactDistinction:
        'A svalakṣaṇa is radically momentary (kṣaṇika), arising and perishing in one instant as a causally efficacious event—never an enduring substance—and at Dharmakīrti’s higher Yogācāra tier it is non-dual with consciousness.',
      primarySourceDisproof: 'Dharmakīrti, Pramāṇavārttika Pratyakṣa 3, 53–54; Nyāyabindu 1.12–15.',
      quickDiagnosticTest:
        'Ask: "Can a svalakṣaṇa persist from t1 to t2?" No—persistence would freeze causal efficacy and collapse into permanence.',
      argueToExposeIt:
        'Point out that Vaiśeṣika permanent atoms are refuted precisely via arthakriyā and Ālambanaparīkṣā.',
    },
    {
      id: 'dist-apoha-bare-nothing',
      trapName: 'Caricaturing Apoha as "Nothing Positive Exists in Thought"',
      subfield: 'apoha-semantics',
      severity: 'Subtle',
      confusedPair: 'Semantic rejection of real universals vs. denial of positive mental appearances',
      whySmartLearnersFallForIt:
        'Early summaries translate anyāpoha literally as "pure negation of non-cow," inviting Kumārila’s objection that hearing "cow" obviously presents a positive image.',
      exactDistinction:
        'Dharmakīrti, Śāntarakṣita, and Ratnakīrti explicitly acknowledge a positive mental appearance (buddhyākāra / pratibimba) in thought; what apoha denies is that an external real universal (jāti) serves as its referent, since the mental image operates pragmatically by excluding non-members.',
      primarySourceDisproof: 'Ratnakīrti, Apohasiddhi (anyāpohaviśiṣṭo vidhiḥ); Śāntarakṣita, Tattvasaṃgraha 1003–1014.',
      quickDiagnosticTest:
        'Distinguish the *ontological referent* (none: no real universal) from the *phenomenal mental image* (positive appearance qualified by exclusion).',
      argueToExposeIt:
        'Quote Ratnakīrti’s synthesis: words express *anyāpohaviśiṣṭo vidhiḥ*—positive appearance qualified by exclusion of others.',
    },
    {
      id: 'dist-anvaya-universal-sapaksa',
      trapName: 'Thinking Condition 2 (Anvaya) Requires H in ALL Sapakṣas',
      subfield: 'trairupya-hetucakra',
      severity: 'Lethal',
      confusedPair: 'Sapakṣa presence (in ≥1 sapakṣa) vs. universal sapakṣa permeation',
      whySmartLearnersFallForIt:
        'Learners memorize "smoke is wherever there is fire?" or confuse *sapakṣe sattvam* with *all sapakṣas have H*, forgetting that valid Cell 8 in the Hetucakra has H in only SOME sapakṣas!',
      exactDistinction:
        'In Dignāga’s trairūpya, H → S requires only that S holds wherever H holds (so H is in ZERO vipakṣa) and H is attested in AT LEAST ONE sapakṣa; S does NOT have to entail H! For example, "effort-born → impermanent" is valid (Cell 8) even though lightning is impermanent without being effort-born.',
      primarySourceDisproof: 'Dignāga, Hetucakraḍamaru Cell 8; Dharmakīrti, Nyāyabindu 2.6–7.',
      quickDiagnosticTest:
        'Remember: H → S means H ⊆ S (every H is S), NOT S ⊆ H! So H need only occupy part of S (some sapakṣa) and zero of ¬S (no vipakṣa).',
      argueToExposeIt:
        'Draw the Venn diagram: circle H sits inside circle S—touching part of S (Cell 8) or all of S (Cell 2), while staying 100% outside ¬S.',
    },
    {
      id: 'dist-dignaga-abhranta',
      trapName: 'Attributing "Non-Erroneous" (Abhrānta) to Dignāga’s Definition of Perception',
      subfield: 'two-pramana-dualism',
      severity: 'Lethal',
      confusedPair: 'Dignāga’s PS 1.3c (kalpanāpoḍha only) vs. Dharmakīrti’s NB 1.4 (kalpanāpoḍham abhrāntam)',
      whySmartLearnersFallForIt:
        'Because Nyāyabindu 1.4 is the most widely memorized definition of Buddhist perception, students retroject Dharmakīrti’s word *abhrāntam* onto Dignāga.',
      exactDistinction:
        'Dignāga defined perception in PS 1.3c simply as *kalpanāpoḍham* ("free from conceptualization"), treating sensory illusions like moving trees from a boat as conceptual misjudgments (PS 1.7–8); Dharmakīrti deliberately added *abhrāntam* ("non-erroneous") in PVin 1.4 and NB 1.4 to exclude non-conceptual organic sensory malfunctions (timira eye disease, double moon, jaundice-yellow conch).',
      primarySourceDisproof: 'Dignāga, Pramāṇasamuccaya 1.3c, 1.7–8 vs. Dharmakīrti, Nyāyabindu 1.4 & Dharmottara, Nyāyabinduṭīkā.',
      quickDiagnosticTest:
        'Check whether the text is PS 1.3c (no *abhrānta*) or NB 1.4 / PVin 1.4 (adds *abhrānta*).',
      argueToExposeIt:
        'Also note the later sub-commentatorial debate: Dharmottara explains *abhrānta* against perceptual deception, while Dignāga had kept perception definitionally concise.',
    },
    {
      id: 'dist-dharmakirti-pure-sautrantika',
      trapName: 'Reading Dharmakīrti as a Static Sautrāntika External Realist',
      subfield: 'svasamvedana-idealism',
      severity: 'Subtle',
      confusedPair: 'Dharmakīrti’s provisional Sautrāntika tier vs. his higher Yogācāra idealist commitment',
      whySmartLearnersFallForIt:
        'Because Dharmakīrti’s Nyāyabindu and early PV Pratyakṣa speak freely of external particular svalakṣaṇas causing cognitions via sārūpya, introductory textbooks label him simply a Sautrāntika representationalist.',
      exactDistinction:
        'Dharmakīrti explicitly adopts external particulars only as a provisional concession for common logical debate (Sautrāntika tier), while defending Yogācāra *vijñaptimātra* via *sahopalambhaniyama* and *svasaṃvedana* in PV Pratyakṣa 320–485 and PVin 1.54–59 as the superior philosophical standpoint.',
      primarySourceDisproof: 'Dharmakīrti, Pramāṇavārttika Pratyakṣa 208–219, 320–398; Pramāṇaviniścaya 1.54cd–59.',
      quickDiagnosticTest:
        'Ask: "How does Dharmakīrti prove non-duality of blue and awareness of blue?" With *sahopalambhaniyama*—a quintessentially Yogācāra idealist proof.',
      argueToExposeIt:
        'Cite PV Pratyakṣa 219 where Dharmakīrti notes he previously spoke from the viewpoint of those who accept external objects, before advancing to Yogācāra analysis.',
    },
  ],
  questions: [
    {
      id: 'pram-q001',
      number: 1,
      tier: 'Basic',
      subfield: 'two-pramana-dualism',
      topic: 'Number of Pramāṇas in Dignāga',
      sourceAnchor: 'Dignāga, Pramāṇasamuccaya 1.2',
      stem: 'In Pramāṇasamuccaya 1.2, how many valid epistemic instruments (pramāṇas) does Dignāga recognize, and why?',
      options: [
        'Two (perception and inference), because all cognizable objects divide exhaustively into unique particulars (svalakṣaṇa) and general features (sāmānyalakṣaṇa).',
        'Four (perception, inference, analogy, and verbal testimony), matching the classical Nyāya Sūtra enumeration.',
        'Three (perception, inference, and scriptural testimony), matching Sāṃkhya epistemology.',
        'Six (adding presumption and non-apprehension), following Bhāṭṭa Mīmāṃsā.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Dignāga’s PS 1.2 states *pratyakṣam anumānaṃ ca pramāṇe*—strictly two pramāṇas—explicitly grounded in the bipartite division of knowables (*prameya*) into *svalakṣaṇa* and *sāmānyalakṣaṇa*.',
      teachingTakeaway:
        'Buddhist epistemic minimalism correlates the exact count of pramāṇas directly to the two kinds of objects.',
      distractorAnalysis: {
        1: {
          trapName: 'Nyāya Four-Pramāṇa Mix-Up',
          whyTempting: 'Nyāya is the main debate partner of Dignāga and accepts four pramāṇas.',
          refutation: 'Dignāga actively reduces Nyāya’s upamāna and śabda to anumāna.',
        },
        2: {
          trapName: 'Sāṃkhya Three-Pramāṇa Mix-Up',
          whyTempting: 'Scriptural testimony (āptavacana) seems plausible for a religious tradition.',
          refutation: 'Dignāga explicitly rejects śabda as an independent pramāṇa.',
        },
        3: {
          trapName: 'Mīmāṃsā Six-Pramāṇa Mix-Up',
          whyTempting: 'Anupalabdhi appears later in Dharmakīrti, tempting students to count six.',
          refutation: 'Dharmakīrti classifies anupalabdhi as a sub-type of inference (anumāna), not an independent pramāṇa.',
        },
      },
    },
    {
      id: 'pram-q002',
      number: 2,
      tier: 'Basic',
      subfield: 'two-pramana-dualism',
      topic: 'Dignāga’s Definition of Perception',
      sourceAnchor: 'Dignāga, Pramāṇasamuccaya 1.3c',
      stem: 'What is Dignāga’s foundational defining mark of perception (pratyakṣa) in Pramāṇasamuccaya 1.3c?',
      options: [
        'Cognition born solely from sense-object contact accompanied by a verbal name.',
        'Cognition wholly free from conceptual construction (kalpanāpoḍha).',
        'Cognition corroborated by Vedic scripture and social consensus.',
        'Cognition directed exclusively toward eternal universals (jāti).',
      ],
      correctIndex: 1,
      correctExplanation:
        'PS 1.3c states simply *pratyakṣaṃ kalpanāpoḍham*—"perception is free from conceptual construction," where *kalpanā* means association with names, universals, qualities, actions, and substances.',
      teachingTakeaway:
        'For Dignāga, the purity of perception lies in its total freedom from conceptualization.',
      distractorAnalysis: {
        0: {
          trapName: 'Nyāya Indriyārthasannikarṣa Trap',
          whyTempting: 'Echoes Nyāya Sūtra 1.1.4’s definition of perception plus savikalpaka naming.',
          refutation: 'Dignāga excludes naming (nāmayojanā) as kalpanā, disqualifying it from pratyakṣa.',
        },
        2: {
          trapName: 'Mīmāṃsā Authority Trap',
          whyTempting: 'Invokes consensus and scripture.',
          refutation: 'Dignāga rejects Vedic testimony and relies on non-conceptual immediacy.',
        },
        3: {
          trapName: 'Universal-Object Confusion',
          whyTempting: 'Inverts the two objects of pramāṇa.',
          refutation: 'Universals (sāmānyalakṣaṇa) belong to inference, never perception.',
        },
      },
    },
    {
      id: 'pram-q003',
      number: 3,
      tier: 'Basic',
      subfield: 'svalaksana-samanyalaksana',
      topic: 'Object of Perception vs. Inference',
      sourceAnchor: 'Dharmakīrti, Nyāyabindu 1.12–17',
      stem: 'According to Dignāga and Dharmakīrti, how do the respective objects of perception (pratyakṣa) and inference (anumāna) differ?',
      options: [
        'Perception grasps eternal substances; inference grasps momentary events.',
        'Both grasp the exact same object-class, differing only in clarity.',
        'Perception grasps unique momentary particulars (svalakṣaṇa); inference grasps constructed generalities (sāmānyalakṣaṇa).',
        'Perception grasps mental states only; inference grasps external physical objects only.',
      ],
      correctIndex: 2,
      correctExplanation:
        'In NB 1.12–17 and PS 1.2, perception’s object is *svalakṣaṇa* (unique, momentary, causally efficacious), whereas inference’s object is *sāmānyalakṣaṇa* (general, conceptual, repeatable).',
      teachingTakeaway:
        'Never conflate the two domains: particulars belong to pratyakṣa, universals to anumāna.',
      distractorAnalysis: {
        0: {
          trapName: 'Inverted Ontology Trap',
          whyTempting: 'Swaps the two terms around.',
          refutation: 'Dharmakīrti denies eternal substances altogether and assigns momentariness to svalakṣaṇas.',
        },
        1: {
          trapName: 'Nyāya Pramāṇasaṃplava Trap',
          whyTempting: 'Sounds commonsensical ("seeing fire vs. inferring fire").',
          refutation: 'Dignāga explicitly rejects pramāṇasaṃplava in favor of strict pramāṇavyavasthā.',
        },
        3: {
          trapName: 'Inner/Outer Split Trap',
          whyTempting: 'Confuses sensory perception with Yogācāra introspection.',
          refutation: 'Both sensory perception and self-awareness are pratyakṣa, while inference handles conceptual generalities across domains.',
        },
      },
    },
    {
      id: 'pram-q004',
      number: 4,
      tier: 'Basic',
      subfield: 'trairupya-hetucakra',
      topic: 'Three Conditions of Trairūpya',
      sourceAnchor: 'Dignāga, Pramāṇasamuccaya 2.5cd; Dharmakīrti, Nyāyabindu 2.5–7',
      stem: 'Which triad constitutes the three conditions (trairūpya) of a valid logical reason (hetu) in Dignāga and Dharmakīrti?',
      options: [
        'Presence in the subject (pakṣadharmatā), presence in at least some homologue (sapakṣa), and absence in all heterologues (vipakṣa).',
        'Presence in the subject, presence in ALL homologues without exception, and presence in at least one heterologue.',
        'Scriptural attestation, speaker virtue, and perceptual vividness.',
        'Thesis, reason, illustration, application, and conclusion.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Trairūpya requires (1) pakṣadharmatā (H in P), (2) sapakṣe sattvam (H in at least some S-locus), and (3) vipakṣe ’sattvam (H in zero non-S loci).',
      teachingTakeaway:
        'Memorize the asymmetry: in pakṣa, in ≥1 sapakṣa, in ZERO vipakṣa.',
      distractorAnalysis: {
        1: {
          trapName: 'Universal Sapakṣa Overreach',
          whyTempting: 'Learners wrongly think anvaya requires H in ALL sapakṣas.',
          refutation: 'Hetucakra Cell 8 proves H need only be in SOME sapakṣa, provided it is in NO vipakṣa.',
        },
        2: {
          trapName: 'Authoritative Testimony Confusion',
          whyTempting: 'Describes conditions for trusting a speaker.',
          refutation: 'Trairūpya is a formal structural criterion for valid inferential reasons.',
        },
        3: {
          trapName: 'Five-Member Nyāya Syllogism Trap',
          whyTempting: 'Lists the 5 steps of Nyāya parārthānumāna (pañcāvayava).',
          refutation: 'Those are rhetorical syllogism steps, not the three logical conditions of a hetu.',
        },
      },
    },
    {
      id: 'pram-q005',
      number: 5,
      tier: 'Basic',
      subfield: 'apoha-semantics',
      topic: 'Meaning of Anyāpoha',
      sourceAnchor: 'Dignāga, Pramāṇasamuccaya Ch. 5',
      stem: 'What problem is Dignāga’s theory of anyāpoha ("exclusion of others") primarily designed to solve?',
      options: [
        'How Vedic mantras produce ritual merit without human authors.',
        'How general words and concepts function meaningfully without positing eternal, mind-independent universals (jāti/sāmānya).',
        'How physical atoms combine into macro-objects via Nyāya inherence (samavāya).',
        'How meditative states eliminate sensory organs altogether.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Anyāpoha offers a nominalist semantics: a word like "cow" conveys shared reference by excluding everything that is non-cow, avoiding the metaphysical absurdities of Nyāya–Vaiśeṣika real universals.',
      teachingTakeaway:
        'Apoha is nominalist exclusion designed to replace realist universals.',
      distractorAnalysis: {
        0: {
          trapName: 'Mīmāṃsā Apūrva/Veda Trap',
          whyTempting: 'Mīmāṃsā debates Buddhists heavily in PS 5 and TS.',
          refutation: 'Buddhist apoha rejects Mīmāṃsā eternal word-essence (śabdanityatva) and Vedic apauruṣeyatva.',
        },
        2: {
          trapName: 'Vaiśeṣika Mereology Trap',
          whyTempting: 'Samavāya is indeed attacked by Buddhists.',
          refutation: 'Samavāya pertains to atom-whole inherence; apoha specifically addresses linguistic/conceptual generality.',
        },
        3: {
          trapName: 'Yogic Cessation Trap',
          whyTempting: 'Sounds like nirodhasamāpatti.',
          refutation: 'Apoha is a semantic and logical theory of ordinary language and inference.',
        },
      },
    },
    {
      id: 'pram-q006',
      number: 6,
      tier: 'Basic',
      subfield: 'dharmakirti-causal-realism',
      topic: 'Arthakriyā Criterion of Existence',
      sourceAnchor: 'Dharmakīrti, Pramāṇavārttika Pratyakṣa 3',
      stem: 'In Pramāṇavārttika Pratyakṣa 3, what single criterion does Dharmakīrti propose to distinguish the ultimately real (paramārthasat) from conceptual fictions?',
      options: [
        'Eternal immutability across past, present, and future.',
        'Capacity for causal efficacy (arthakriyāsāmarthya).',
        'Grammatical well-formedness in Sanskrit.',
        'Agreement with majority social convention.',
      ],
      correctIndex: 1,
      correctExplanation:
        'PV Pratyakṣa 3 famously declares: *arthakriyāsamarthaṃ yat tad atra paramārthasat*—"whatever is capable of causal efficacy is ultimately real here."',
      teachingTakeaway:
        'Being real for Dharmakīrti means being able to produce a real causal effect.',
      distractorAnalysis: {
        0: {
          trapName: 'Brahmanical/Sarvāstivāda Permanence Trap',
          whyTempting: 'Eternalism equates ultimate reality with immutability.',
          refutation: 'Dharmakīrti uses arthakriyā to prove that immutable eternal things are causally impotent and unreal.',
        },
        2: {
          trapName: 'Grammarian (Vaiyākaraṇa) Trap',
          whyTempting: 'Bhartṛhari centers reality on śabdatattva.',
          refutation: 'Words deal only in conceptual sāmānyalakṣaṇas, which lack causal efficacy.',
        },
        3: {
          trapName: 'Conventional Consensus Trap',
          whyTempting: 'Describes saṃvṛtisat (conventional reality).',
          refutation: 'Dharmakīrti explicitly contrasts causal paramārthasat against conventional saṃvṛtisat.',
        },
      },
    },
    {
      id: 'pram-q007',
      number: 7,
      tier: 'Basic',
      subfield: 'svasamvedana-idealism',
      topic: 'Four Types of Pratyakṣa',
      sourceAnchor: 'Dharmakīrti, Nyāyabindu 1.7–11; Dignāga, PS 1.4–6',
      stem: 'Which four varieties of direct perception (pratyakṣa) are enumerated by Dharmakīrti in Nyāyabindu 1.7–11?',
      options: [
        'Sensory, mental, self-awareness (svasaṃvedana), and yogic perception.',
        'Visual, auditory, inferential, and scriptural perception.',
        'External, internal, verbal, and analogical perception.',
        'Nirvikalpaka, savikalpaka, determinate, and indeterminate perception.',
      ],
      correctIndex: 0,
      correctExplanation:
        'NB 1.7–11 lists four non-conceptual perceptions: (1) indriyajñāna (sensory), (2) manovijñāna (mental perception following sensory contact), (3) svasaṃvedana (self-awareness of all mind/mental factors), and (4) yogijñāna (yogic direct insight).',
      teachingTakeaway:
        'Notice that self-awareness and yogic insight both count as non-conceptual pratyakṣa.',
      distractorAnalysis: {
        1: {
          trapName: 'Pramāṇa Mixing Trap',
          whyTempting: 'Combines two senses with two non-perceptual pramāṇas.',
          refutation: 'Inferential and scriptural knowledge are conceptual, never pratyakṣa.',
        },
        2: {
          trapName: 'Nyāya Hybrid Trap',
          whyTempting: 'Lists verbal and analogical modes.',
          refutation: 'Verbal and analogical modes belong to conceptual inference in Buddhism.',
        },
        3: {
          trapName: 'Nyāya Savikalpaka Trap',
          whyTempting: 'Nyāya distinguishes nirvikalpaka and savikalpaka perception.',
          refutation: 'Dignāga and Dharmakīrti reject savikalpaka (conceptual) perception as a contradiction in terms.',
        },
      },
    },
    {
      id: 'pram-q008',
      number: 8,
      tier: 'Basic',
      subfield: 'two-pramana-dualism',
      topic: 'Why Scripture Is Not a Separate Pramāṇa',
      sourceAnchor: 'Dignāga, Pramāṇasamuccaya 2.5ab; Dharmakīrti, PV Pramāṇasiddhi',
      stem: 'How does Dignāga classify reliable testimony or scripture (śabda / āptavacana) within his two-pramāṇa framework?',
      options: [
        'As a fifth independent pramāṇa restricted solely to monastic vinaya matters.',
        'As completely worthless and incapable of conveying any truth whatsoever.',
        'As a form of inference (anumāna), since accepting a statement relies on inferring the speaker’s reliability and conventional word-signs.',
        'As a form of sensory perception occurring through the ear organ.',
      ],
      correctIndex: 2,
      correctExplanation:
        'Dignāga (PS 2.5ab, PS 5.1) treats *āptavākya* as *anumāna*: hearing words gives only an inferential sign of the speaker’s communicative intent and verified non-deceptiveness, not a distinct third pramāṇa.',
      teachingTakeaway:
        'Even the Buddha’s teaching is epistemically validated via inference and direct yogic realization, not blind scriptural dogmatism.',
      distractorAnalysis: {
        0: {
          trapName: 'Institutional Exemption Trap',
          whyTempting: 'Sounds plausible given monastic Vinaya authority.',
          refutation: 'Dignāga admits strictly two pramāṇas with zero exceptions.',
        },
        1: {
          trapName: 'Anti-Scriptural Extremism Trap',
          whyTempting: 'Confuses reducing śabda with rejecting the Buddha’s words.',
          refutation: 'Dignāga opens PS 1.1 bowing to the Buddha as *pramāṇabhūta*; he validates scripture inferentially rather than dismissing it.',
        },
        3: {
          trapName: 'Auditory Conflation Trap',
          whyTempting: 'Words are indeed heard as sounds by the ear.',
          refutation: 'The ear perceives only bare sound-particulars, whereas understanding linguistic meaning requires conceptual inference.',
        },
      },
    },
    {
      id: 'pram-q009',
      number: 9,
      tier: 'Basic',
      subfield: 'svalaksana-samanyalaksana',
      topic: 'Dharmakīrti’s Proximity Vividness Test',
      sourceAnchor: 'Dharmakīrti, Nyāyabindu 1.13',
      stem: 'In Nyāyabindu 1.13, how does Dharmakīrti use spatial proximity and distance to distinguish a svalakṣaṇa from a sāmānyalakṣaṇa?',
      options: [
        'A sāmānyalakṣaṇa grows brighter as you walk closer to it, whereas a svalakṣaṇa stays uniform.',
        'A svalakṣaṇa produces differences in cognitive vividness (pratibhāsabheda) depending on proximity or distance, whereas a mental universal does not.',
        'A svalakṣaṇa is only visible at infinite distance through telescopic inference.',
        'Both produce identical vividness regardless of distance because space is illusory.',
      ],
      correctIndex: 1,
      correctExplanation:
        'NB 1.13 states: *yasya arthasya sannidhānāsannidhānābhyāṃ jñānapratibhāsabhedas tat svalakṣaṇam*—only a real particular shifts in perceptual clarity/vividness with proximity or distance.',
      teachingTakeaway:
        'Your mental concept "mountain" stays constant whether you are 100 miles away or standing on it; your perceptual image changes dramatically.',
      distractorAnalysis: {
        0: {
          trapName: 'Inverted Vividness Criterion',
          whyTempting: 'Reverses the subject of NB 1.13.',
          refutation: 'Universals/concepts do not change brightness with physical proximity.',
        },
        2: {
          trapName: 'Remote-Only Distortion',
          whyTempting: 'Nonsensical inversion of perceptual proximity.',
          refutation: 'Direct perception weakens with distance and sharpens up close.',
        },
        3: {
          trapName: 'Premature Idealist Flattening',
          whyTempting: 'Over-applies Yogācāra anti-spatiality to NB 1.13.',
          refutation: 'NB 1.13 explicitly relies on phenomenal proximity differences to mark svalakṣaṇas.',
        },
      },
    },
    {
      id: 'pram-q010',
      number: 10,
      tier: 'Basic',
      subfield: 'trairupya-hetucakra',
      topic: 'Svārthānumāna vs. Parārthānumāna',
      sourceAnchor: 'Dignāga, PS Chs. 2–3; Dharmakīrti, NB Chs. 2–3',
      stem: 'What is the fundamental distinction between svārthānumāna (inference for oneself) and parārthānumāna (inference for another)?',
      options: [
        'Svārthānumāna is cognitive (knowing an unperceived object via a three-conditioned sign), whereas parārthānumāna is verbal (communicating that three-conditioned sign to convince another).',
        'Svārthānumāna uses Vedic premises, whereas parārthānumāna uses Buddhist sūtras.',
        'Svārthānumāna requires five steps, whereas parārthānumāna requires only one.',
        'Svārthānumāna is valid only for monks, whereas parārthānumāna is for householders.',
      ],
      correctIndex: 0,
      correctExplanation:
        'In PS Chs. 2–3 and NB Chs. 2–3, *svārthānumāna* is the internal cognitive process (*jñānātmaka*), while *parārthānumāna* is its linguistic articulation (*śabdātmaka*) designed to trigger the same inferential cognition in a listener.',
      teachingTakeaway:
        'Logic is psychological epistemology when silent (*svārtha*) and public argumentation when spoken (*parārtha*).',
      distractorAnalysis: {
        1: {
          trapName: 'Sectarian Premise Trap',
          whyTempting: 'Confuses public debate with intra-sectarian exegesis.',
          refutation: 'Neither relies on Vedic premises; both rely on neutral trairūpya criteria.',
        },
        2: {
          trapName: 'Syllogism Step Reversal',
          whyTempting: 'Nyāya famously has 5 steps.',
          refutation: 'Svārthānumāna is non-verbal cognition (no rhetorical steps), while Buddhist parārthānumāna uses two core statements (vyāpti + pakṣadharmatā).',
        },
        3: {
          trapName: 'Social-Role Misreading',
          whyTempting: 'Takes "self/other" as monastic vs. lay.',
          refutation: '"For oneself" vs. "for another" is strictly an epistemic vs. communicative distinction.',
        },
      },
    },
    {
      id: 'pram-q011',
      number: 11,
      tier: 'Intermediate',
      subfield: 'two-pramana-dualism',
      topic: 'Dignāga’s Pramāṇa = Pramāṇaphala',
      sourceAnchor: 'Dignāga, Pramāṇasamuccaya 1.8–10',
      stem: 'Why does Dignāga reject the Nyāya distinction between an epistemic instrument (pramāṇa) and its epistemic result (pramāṇaphala)?',
      options: [
        'Because he denies that any cognition ever arises from sense organs or has an object-aspect.',
        'Because an unconscious sense organ performs no cognitive act; cognition’s taking on the object-aspect (viṣayākāra / sārūpya) and its self-apprehension are a single non-dual event metaphorically described as means and fruit.',
        'Because Nyāya rejects the reality of external objects entirely.',
        'Because only scripture can serve as both means and fruit simultaneously.',
      ],
      correctIndex: 1,
      correctExplanation:
        'In PS 1.8–10, Dignāga argues that cognition *appears* to act (*savyāpārapratītatvāt*) solely because it bears the object’s form (*viṣayākāra/sārūpya*); thus the form-bearing cognition is metaphorically the means, and its cognitive ascertainment/self-awareness is the result.',
      teachingTakeaway:
        'Unlike a woodcutter’s axe separate from the cut tree, awareness does not use an external tool to cognize—its own structure IS the knowing.',
      distractorAnalysis: {
        0: {
          trapName: 'Extreme Idealist Overstatement',
          whyTempting: 'Dignāga moves toward Yogācāra later in PS 1.',
          refutation: 'He explicitly affirms *viṣayākāra* (object-aspect) and treats sense-based cognition as having phenomenal structure.',
        },
        2: {
          trapName: 'Inverted Nyāya Realism',
          whyTempting: 'Confuses Nyāya with Yogācāra.',
          refutation: 'Nyāya is emphatically external-realist.',
        },
        3: {
          trapName: 'Scriptural Non-Duality Trap',
          whyTempting: 'Borrows Vedānta/Mīmāṃsā tone.',
          refutation: 'Dignāga excludes scripture as an independent pramāṇa.',
        },
      },
    },
    {
      id: 'pram-q012',
      number: 12,
      tier: 'Intermediate',
      subfield: 'two-pramana-dualism',
      topic: 'Dharmakīrti Adding Abhrānta to Perception',
      sourceAnchor: 'Dignāga, PS 1.3c vs. Dharmakīrti, Nyāyabindu 1.4',
      stem: 'Why did Dharmakīrti add the qualifier "non-erroneous" (abhrāntam) to Dignāga’s definition of perception ("kalpanāpoḍham") in Nyāyabindu 1.4?',
      options: [
        'To include conceptual judgments about universals inside perception.',
        'To exclude non-conceptual sensory illusions caused by organic defects or motion—such as seeing a double moon or moving trees from a boat—which Dignāga’s bare formula might otherwise let pass.',
        'To restrict perception exclusively to enlightened Buddhas.',
        'To reject svasaṃvedana as an illusion.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Dignāga (PS 1.7–8) argued sensory illusions are errors of *manovijñāna* conceptual interpretation, so *kalpanāpoḍha* sufficed. Dharmakīrti noticed that an eye disease (*timira*) causes a non-conceptual blur/double moon directly in the sense-organ, requiring *abhrāntam* to filter it out.',
      teachingTakeaway:
        'Dignāga: *kalpanāpoḍha* alone. Dharmakīrti: *kalpanāpoḍham abhrāntam*—to block pre-conceptual organic illusions.',
      distractorAnalysis: {
        0: {
          trapName: 'Savikalpaka Inclusion Trap',
          whyTempting: 'Sounds like a compromise with Nyāya.',
          refutation: 'Dharmakīrti remains rigidly committed to *kalpanāpoḍha* (non-conceptual).',
        },
        2: {
          trapName: 'Buddha-Only Restriction',
          whyTempting: 'Yogipratyakṣa is indeed non-erroneous.',
          refutation: 'Ordinary human sensory perception of blue is valid *abhrānta pratyakṣa* when organs function normally.',
        },
        3: {
          trapName: 'Anti-Svasaṃvedana Trap',
          whyTempting: 'Confuses Dharmakīrti with Candrakīrti.',
          refutation: 'Dharmakīrti vigorously defends *svasaṃvedana* in the very same chapter (NB 1.10).',
        },
      },
    },
    {
      id: 'pram-q013',
      number: 13,
      tier: 'Intermediate',
      subfield: 'trairupya-hetucakra',
      topic: 'Valid Cells of Dignāga’s Hetucakraḍamaru',
      sourceAnchor: 'Dignāga, Hetucakraḍamaru',
      stem: 'In Dignāga’s 3×3 Wheel of Reasons (Hetucakraḍamaru, assuming pakṣadharmatā holds), which two cells represent valid reasons (saddhetu)?',
      options: [
        'Cell 1 (all sapakṣa, all vipakṣa) and Cell 9 (some sapakṣa, some vipakṣa).',
        'Cell 2 (all sapakṣa, no vipakṣa) and Cell 8 (some sapakṣa, no vipakṣa).',
        'Cell 4 (no sapakṣa, all vipakṣa) and Cell 6 (no sapakṣa, some vipakṣa).',
        'Cell 5 (no sapakṣa, no vipakṣa) and Cell 2 (all sapakṣa, no vipakṣa).',
      ],
      correctIndex: 1,
      correctExplanation:
        'Only Cell 2 (in all sapakṣa, zero vipakṣa, e.g. "produced → impermanent") and Cell 8 (in some sapakṣa, zero vipakṣa, e.g. "effort-born → impermanent") satisfy both presence in sapakṣa and complete absence in vipakṣa.',
      teachingTakeaway:
        'Look down Column 2 (NO vipakṣa): top (Cell 2) and bottom (Cell 8) are valid; middle (Cell 5) fails because it is absent from sapakṣa too!',
      distractorAnalysis: {
        0: {
          trapName: 'Inconclusive Corners Trap',
          whyTempting: 'Symmetric corners look neat.',
          refutation: 'Cells 1 and 9 both violate vipakṣa exclusion, making them inconclusive (*anaikāntika*).',
        },
        2: {
          trapName: 'Contradictory Row Trap',
          whyTempting: 'Row 2 has uniform absence in sapakṣa.',
          refutation: 'Cells 4 and 6 are *viruddha* (contradictory), proving the opposite of the thesis!',
        },
        3: {
          trapName: 'Asādhāraṇa Inclusion Trap',
          whyTempting: 'Cell 5 has zero vipakṣa, tempting learners who forget Condition 2.',
          refutation: 'Cell 5 ("audible → permanent/impermanent") is *asādhāraṇa-anaikāntika* because it occurs in ZERO sapakṣas.',
        },
      },
    },
    {
      id: 'pram-q014',
      number: 14,
      tier: 'Intermediate',
      subfield: 'trairupya-hetucakra',
      topic: 'Cell 5 Asādhāraṇa Fallacy',
      sourceAnchor: 'Dignāga, Hetucakraḍamaru Cell 5',
      stem: 'Why does the argument "Sound is permanent (or impermanent) because it is audible (śrāvaṇatva)" fail in Cell 5 of Dignāga’s Hetucakra?',
      options: [
        'Because audibility does not belong to sound (pakṣadharmatā fails).',
        'Because audibility occurs exclusively in sound (the subject itself), appearing in ZERO sapakṣas and ZERO vipakṣas, providing no independent concomitance.',
        'Because audibility occurs in all permanent entities like space.',
        'Because sound is invisible to the eye.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Cell 5 is the *asādhāraṇa-anaikāntika* ("uniquely restricted inconclusive") fallacy: since only sound is audible, there is no independent homologue (*sapakṣa*) where audibility and permanence/impermanence can be co-observed.',
      teachingTakeaway:
        'A reason that applies *only* to the disputed subject itself cannot bridge from known examples to the subject.',
      distractorAnalysis: {
        0: {
          trapName: 'Asiddha Misdiagnosis',
          whyTempting: 'Easy confusion between Condition 1 and Condition 2.',
          refutation: 'Sound obviously possesses audibility; *pakṣadharmatā* holds.',
        },
        2: {
          trapName: 'All-Sapakṣa Misreading',
          whyTempting: 'Space is the medium of sound in Vaiśeṣika.',
          refutation: 'Space itself is NOT audible—only sound is audible.',
        },
        3: {
          trapName: 'Category Irrelevance Trap',
          whyTempting: 'Invisibility holds of sound, though irrelevant here.',
          refutation: 'Invisibility is not the reason used in this classic Cell 5 example.',
        },
      },
    },
    {
      id: 'pram-q015',
      number: 15,
      tier: 'Intermediate',
      subfield: 'trairupya-hetucakra',
      topic: 'Buddhist Two-Step vs. Nyāya Five-Step Syllogism',
      sourceAnchor: 'Dignāga, Nyāyamukha & PS Ch. 3; Dharmakīrti, Nyāyabindu 3',
      stem: 'How do Dignāga and Dharmakīrti streamline the five-member Nyāya syllogism (pañcāvayava) for parārthānumāna?',
      options: [
        'They expand it to seven members to include Vedic scriptural citations.',
        'They reduce it to the universal concomitance statement (vyāpti with example) and the subject-qualification statement (pakṣadharmatā), treating thesis, application, and conclusion as redundant.',
        'They eliminate all examples (dṛṣṭānta) as deceptive rhetoric.',
        'They replace deductive steps with meditative silence.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Whereas Nyāya uses pratijñā, hetu, udāharaṇa, upanaya, and nigamana, Dharmakīrti (NB 3) shows that stating the concomitance (with corroborative example) and *pakṣadharmatā* (e.g., "Whatever is produced is impermanent, like a pot; sound is produced") already logically yields the conclusion.',
      teachingTakeaway:
        'Buddhist *parārthānumāna* is virtually the classical Modus Ponens / universal instantiation syllogism without rhetorical repetition.',
      distractorAnalysis: {
        0: {
          trapName: 'Expansion Fabrication Trap',
          whyTempting: 'Mīmāṃsā/Jaina traditions sometimes discuss varying member counts (Jainas up to 10 in pedagogical contexts).',
          refutation: 'Buddhists strictly *compress* rather than expand the syllogism.',
        },
        2: {
          trapName: 'Anti-Dṛṣṭānta Overreach',
          whyTempting: 'Later *antarvyāpti* minimizes external examples.',
          refutation: 'Dignāga and Dharmakīrti retain the *dṛṣṭānta* within the *vyāpti* statement (though Dignāga denies it is an extra *member* beyond trairūpya).',
        },
        3: {
          trapName: 'Zen-Projection Trap',
          whyTempting: 'Projects Chan/Vimalakīrti silence onto Indian logicians.',
          refutation: 'Parārthānumāna is explicitly *śabdātmaka* (verbal argumentation).',
        },
      },
    },
    {
      id: 'pram-q016',
      number: 16,
      tier: 'Intermediate',
      subfield: 'dharmakirti-causal-realism',
      topic: 'Dharmakīrti’s Three Valid Hetus',
      sourceAnchor: 'Dharmakīrti, Nyāyabindu 2.11–18',
      stem: 'Which three mutually exclusive types of valid logical reasons (hetu) does Dharmakīrti recognize in Nyāyabindu 2.11–18?',
      options: [
        'Svabhāva-hetu (essential identity), kārya-hetu (effect), and anupalabdhi-hetu (non-apprehension).',
        'Pratyakṣa-hetu, śabda-hetu, and upamāna-hetu.',
        'Kāraṇa-hetu (cause), dṛṣṭānta-hetu (analogy), and āgama-hetu (scripture).',
        'Sapakṣa-hetu, vipakṣa-hetu, and pakṣa-hetu.',
      ],
      correctIndex: 0,
      correctExplanation:
        'NB 2.11–18 codifies strictly three valid reasons: *svabhāva* (based on *tādātmya*, e.g., śiṃśapā → tree), *kārya* (based on *tadutpatti*, e.g., smoke → fire), and *anupalabdhi* (non-perception of a perceptible object proving absence).',
      teachingTakeaway:
        'Two positive grounds (*tādātmya*, *tadutpatti*) plus one negative ground (*anupalabdhi*) = all valid inference.',
      distractorAnalysis: {
        1: {
          trapName: 'Pramāṇa-Label Confusion',
          whyTempting: 'Uses famous Nyāya pramāṇa names.',
          refutation: 'Those are pramāṇa names, not the three classes of inferential *hetu*.',
        },
        2: {
          trapName: 'Cause-Instead-of-Effect Trap',
          whyTempting: 'Students often assume you infer effect from cause (*kāraṇa-hetu*).',
          refutation: 'Dharmakīrti rejects *kāraṇa → kārya* as guaranteed inference because obstacles can block a cause; only *kārya → kāraṇa* (effect to cause) is necessary!',
        },
        3: {
          trapName: 'Trairūpya Slot Confusion',
          whyTempting: 'Mixes the three loci of a syllogism with types of reasons.',
          refutation: 'Pakṣa, sapakṣa, and vipakṣa are domains of evaluation, not hetu types.',
        },
      },
    },
    {
      id: 'pram-q017',
      number: 17,
      tier: 'Intermediate',
      subfield: 'dharmakirti-causal-realism',
      topic: 'Why Effect-to-Cause Not Cause-to-Effect',
      sourceAnchor: 'Dharmakīrti, Pramāṇavārttika Svārthānumāna 7–9',
      stem: 'Why does Dharmakīrti recognize kārya-hetu (inferring a cause from its effect) as a valid necessary inference, while rejecting inferring a future effect merely from its cause?',
      options: [
        'Because causes are always invisible and eternal, whereas effects are perceptible.',
        'Because an observed effect (like smoke) could not have arisen without its specific cause (fire), whereas a present cause (fire/seed) can still be blocked by missing auxiliary conditions or obstacles before producing its effect.',
        'Because Buddhist causality denies that causes precede their effects in time.',
        'Because scripture forbids predicting future events.',
      ],
      correctIndex: 1,
      correctExplanation:
        'By *tadutpatti*, if smoke actually exists, fire must have operated; conversely, wet wood or wind or dousing water can prevent a seed or fire from yielding a sprout or smoke—so cause-to-effect lacks strict necessity (*avyabhicāra*).',
      teachingTakeaway:
        'Inference travels backward from realized effect to necessary cause, never deterministically forward from an obstructed cause.',
      distractorAnalysis: {
        0: {
          trapName: 'Invisible-Cause Trap',
          whyTempting: 'Sounds metaphysical.',
          refutation: 'Fire and seeds are perfectly perceptible causes.',
        },
        2: {
          trapName: 'Simultaneous-Causation Confusion',
          whyTempting: 'Sarvāstivāda has *sahabhū-hetu* (simultaneous causes).',
          refutation: 'Dharmakīrti holds successive moment-to-moment causality (*kāryakāraṇabhāva*).',
        },
        3: {
          trapName: 'Anti-Prediction Dogma Trap',
          whyTempting: 'Invokes scriptural prohibition.',
          refutation: 'The asymmetry is purely logical and causal (*pratibandha* failure due to *pratibandhaka* obstacles).',
        },
      },
    },
    {
      id: 'pram-q018',
      number: 18,
      tier: 'Intermediate',
      subfield: 'apoha-semantics',
      topic: 'Kumārila’s Circularity Objection to Apoha',
      sourceAnchor: 'Kumārila Bhaṭṭa, Ślokavārttika Apohavāda',
      stem: 'What is Kumārila Bhaṭṭa’s classic circularity (itaretarāśraya) objection against Dignāga’s theory of anyāpoha?',
      options: [
        'If "cow" means "exclusion of non-cow," then grasping "non-cow" already presupposes knowing what "cow" is, making the definition viciously circular.',
        'If words signify particulars, every word would have to be shouted at maximum volume.',
        'If words signify universals, no two speakers could ever speak the same language.',
        'If exclusion exists, then Vedic rituals must be performed by Buddhists.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Kumārila argues in *Ślokavārttika Apohavāda*: negation (*non-cow*) is parasitical on the affirmed term (*cow*); thus Dignāga cannot define "cow" as "not non-cow" without circularly assuming a prior positive grasp of cow.',
      teachingTakeaway:
        'This circularity charge forced Dharmakīrti to root concepts in pre-linguistic causal experience (*ekapratyavamarśa*), not bare negation.',
      distractorAnalysis: {
        1: {
          trapName: 'Acoustic Absurdity Distractor',
          whyTempting: 'None.',
          refutation: 'Kumārila’s objection is semantic and epistemic, not acoustic.',
        },
        2: {
          trapName: 'Opponent-Position Swap',
          whyTempting: 'Sounds like a Buddhist attack on Nyāya.',
          refutation: 'Kumārila *defends* real universals (*ākṛti/jāti*) against Dignāga.',
        },
        3: {
          trapName: 'Ritual Non-Sequitur',
          whyTempting: 'Kumārila is a Mīmāṃsā ritualist.',
          refutation: 'Ritual orthopraxy is separate from the specific logical circularity argument in *Apohavāda*.',
        },
      },
    },
    {
      id: 'pram-q019',
      number: 19,
      tier: 'Intermediate',
      subfield: 'svasamvedana-idealism',
      topic: 'Memory Argument for Svasaṃvedana',
      sourceAnchor: 'Dignāga, Pramāṇasamuccaya 1.11cd; Dharmakīrti, PV Pratyakṣa',
      stem: 'How does Dignāga use episodic memory (smṛti) in Pramāṇasamuccaya 1.11 to prove that every cognition is reflexively self-aware (svasaṃvedana)?',
      options: [
        'Memory proves that an eternal Ātman stores past impressions across lifetimes.',
        'Because we later remember not only "blue" but "my past seeing of blue," and memory requires prior direct experience of what is remembered, the original cognition must have experienced itself.',
        'Because memory is itself a form of non-conceptual sensory perception.',
        'Because forgetting proves that awareness is physical brain matter.',
      ],
      correctIndex: 1,
      correctExplanation:
        'PS 1.11 argues: memory occurs both of the object (*viṣaya*) and of the cognition (*jñāna*), e.g. "I saw blue." Without *svasaṃvedana*, either you couldn’t remember the seeing, or you’d need a second cognition *jñānāntara* to observe the first, sparking infinite regress.',
      teachingTakeaway:
        'Memory of *having experienced* X implies the experience itself was directly experienced at the time.',
      distractorAnalysis: {
        0: {
          trapName: 'Nyāya-Ātman Memory Argument',
          whyTempting: 'Nyāya uses memory recognition (*pratyabhijñā*) to prove a permanent Self.',
          refutation: 'Dignāga denies an eternal Ātman and uses memory specifically for *momentary* reflexive awareness.',
        },
        2: {
          trapName: 'Memory-As-Perception Error',
          whyTempting: 'Both involve past objects.',
          refutation: 'Dignāga and Dharmakīrti classify memory as conceptual (*kalpanā*), NOT *pratyakṣa*.',
        },
        3: {
          trapName: 'Cārvāka Materialism Trap',
          whyTempting: 'Cārvāka reduces consciousness to physical elements.',
          refutation: 'Dignāga is an anti-materialist idealist-epistemologist.',
        },
      },
    },
    {
      id: 'pram-q020',
      number: 20,
      tier: 'Intermediate',
      subfield: 'svalaksana-samanyalaksana',
      topic: 'Dharmakīrti’s Redefinition of Kalpanā',
      sourceAnchor: 'Dharmakīrti, Nyāyabindu 1.5',
      stem: 'Why does Dharmakīrti redefine conceptual construction (kalpanā) in Nyāyabindu 1.5 as "a cognition whose appearance is fit to be fused with verbal expression" (abhilāpasaṃsargayogyapratibhāsā pratītiḥ)?',
      options: [
        'So that pre-verbal infants and animals—who lack spoken Sanskrit yet clearly categorize objects—are still recognized as having conceptual cognitions.',
        'To prove that only Brahmin grammarians are capable of conceptual thought.',
        'To include silent sensory perception within the category of kalpanā.',
        'To agree with Bhartṛhari that no consciousness exists without overt spoken language.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Dignāga’s *nāmajātyādiyojanā* sounded as if actual words must be attached; critics asked whether newborns or cows—who don’t know words—have *kalpanā*. Dharmakīrti’s word *yogya* ("fit/capable of") covers any generalized mental image (*ākāra*) structured by *vāsanā* even before overt vocabulary.',
      teachingTakeaway:
        'The single word *yogya* ("fit for speech") catches non-verbal animal/infant categorization while excluding pure sensory flashes.',
      distractorAnalysis: {
        1: {
          trapName: 'Sanskrit-Only Exclusion',
          whyTempting: 'Dignāga used grammatical terms (name, genus, quality, action, substance).',
          refutation: 'Dharmakīrti widens *kalpanā* beyond explicit grammar.',
        },
        2: {
          trapName: 'Perceptual Collapse Trap',
          whyTempting: 'Pre-verbal infants clearly perceive.',
          refutation: 'An infant’s bare sensory flash is *pratyakṣa*; its habit-driven categorization (e.g., reaching for the bottle as "milk-thing") is *kalpanā*.',
        },
        3: {
          trapName: 'Bhartṛhari Śabdādvaita Trap',
          whyTempting: 'Bhartṛhari held all cognition is shot through with word-principle (*śabda*).',
          refutation: 'Dharmakīrti fiercely rejects Bhartṛhari by insisting *pratyakṣa* is completely free of verbalizability (*anabhilāpya*).',
        },
      },
    },
    {
      id: 'pram-q021',
      number: 21,
      tier: 'Intermediate',
      subfield: 'dharmakirti-causal-realism',
      topic: 'Conditions for Valid Anupalabdhi',
      sourceAnchor: 'Dharmakīrti, Nyāyabindu 2.12–16',
      stem: 'Under Dharmakīrti’s logic, when does non-apprehension (anupalabdhi) validly prove the absence of a pot on a table?',
      options: [
        'Whenever anyone fails to think about a pot, regardless of lighting or eyesight.',
        'Only when the pot is of a kind that *would* be perceived if present—meaning all perceptual conditions obtain (upalabdhilakṣaṇaprāpta) yet no pot is perceived.',
        'Whenever scripture mentions that pots are impermanent.',
        'Even for inherently imperceptible entities like distant gods or microscopic atoms.',
      ],
      correctIndex: 1,
      correctExplanation:
        'NB 2.12–16 specifies that valid *anupalabdhi* requires *upalabdhilakṣaṇaprāpti* (fulfillment of all perceptual conditions—sufficient light, healthy eyes, unobstructed proximity). Failing to see an invisible ghost or a pot in pitch darkness proves nothing.',
      teachingTakeaway:
        'Absence of evidence IS evidence of absence *if and only if* the entity would be perceptible under the present conditions (*dṛśyānupalabdhi*).',
      distractorAnalysis: {
        0: {
          trapName: 'Subjective Ignorance Fallacy',
          whyTempting: 'Equates mere non-thought with objective absence.',
          refutation: 'Unattended or dark environments violate *upalabdhilakṣaṇaprāpti*.',
        },
        2: {
          trapName: 'Scriptural Irrelevance Trap',
          whyTempting: 'Sound Buddhist doctrine.',
          refutation: 'Impermanence does not establish local spatial absence on a table right now.',
        },
        3: {
          trapName: 'Imperceptible-Object Fallacy',
          whyTempting: 'Dharmakīrti discusses *viprakṛṣṭa* (inaccessible) objects.',
          refutation: 'Dharmakīrti explicitly insists *anupalabdhi* CANNOT disprove inherently imperceptible objects (*adṛśyānupalabdhi* is inconclusive!).',
        },
      },
    },
    {
      id: 'pram-q022',
      number: 22,
      tier: 'Intermediate',
      subfield: 'two-pramana-dualism',
      topic: 'Pramāṇabhūta in PS 1.1 & PV Pramāṇasiddhi',
      sourceAnchor: 'Dignāga, PS 1.1; Dharmakīrti, PV Pramāṇasiddhi 1–10',
      stem: 'When Dignāga opens Pramāṇasamuccaya 1.1 by saluting the Buddha as "pramāṇabhūta," what philosophical contrast does Dharmakīrti draw in the Pramāṇasiddhi chapter?',
      options: [
        'Unlike Mīmāṃsā’s eternal, authorless Veda or Nyāya’s eternally omniscient Creator God (Īśvara), the Buddha *became* authoritative (*bhūta*) through cultivating compassion and wisdom over lifetimes.',
        'The Buddha is an eternal uncreated sound-vibration identical to Brahman.',
        'The Buddha’s authority rests strictly on royal Mauryan patronage.',
        'The Buddha transcends logic and therefore cannot be defended through inference.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Both Dignāga and Dharmakīrti emphasize the participle *bhūta* ("having become"): the Buddha was not eternally infallible like Īśvara or an unauthored Veda, but *became* a reliable guide (*pramāṇabhūta*) through cultivated *mahākaruṇā* and insight into the Four Noble Truths.',
      teachingTakeaway:
        'The tiny word *bhūta* ("become") separates Buddhist soteriological epistemology from eternalist Creator/Veda theology.',
      distractorAnalysis: {
        1: {
          trapName: 'Vedānta/Grammarian Conflation',
          whyTempting: 'Echoes *śabdabrahman*.',
          refutation: 'Dharmakīrti refutes eternal *śabda* and Brahmanical eternity throughout PV.',
        },
        2: {
          trapName: 'Historical Reductionism',
          whyTempting: 'Aśoka patronized Buddhism historically.',
          refutation: 'Epistemic authority in PV *Pramāṇasiddhi* is grounded in compassion and truth-realization, not political sponsorship.',
        },
        3: {
          trapName: 'Anti-Rational Mysticism Trap',
          whyTempting: 'Assumes awakening is beyond all reasoning.',
          refutation: 'Dharmakīrti devotes an entire massive chapter (*Pramāṇasiddhi*) to proving the Buddha’s reliability rationally!',
        },
      },
    },
    {
      id: 'pram-q023',
      number: 23,
      tier: 'Intermediate',
      subfield: 'svasamvedana-idealism',
      topic: 'Dignāga’s Ālambanaparīkṣā Critique of Atoms',
      sourceAnchor: 'Dignāga, Ālambanaparīkṣā 1–5',
      stem: 'In the Ālambanaparīkṣā (Examination of the Perceptual Object), what dilemma does Dignāga pose against external realists claiming physical atoms are the perceptual object (ālambana)?',
      options: [
        'Atoms are too hot to touch and therefore burn the sense organs.',
        'Individual atoms lack macro-appearance (failing to match our perception of a gross blue patch), while gross aggregates lack substantial reality (failing to be real causes)—so the true ālambana is internal cognizable form (jñeyarūpa).',
        'Atoms move faster than consciousness and escape before perception occurs.',
        'Atoms exist only in the past and future, never in the present.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Dignāga sets two criteria for a genuine *ālambana*: it must both (1) cause the cognition (*hetu*) and (2) resemble its phenomenal appearance (*ākāravat*). Individual atoms may cause it (1) but lack the gross shape (2); aggregates have the gross shape (2) but are mere conceptual fictions lacking causal reality (1). Hence internal *jñeyarūpa* alone satisfies both.',
      teachingTakeaway:
        'Individual atoms: causal but no macro-form. Aggregates: macro-form but no real causal power. Winner: internal *ākāra*.',
      distractorAnalysis: {
        0: {
          trapName: 'Physicalist Caricature',
          whyTempting: 'None.',
          refutation: 'Dignāga’s argument is causal-mereological, not thermodynamic.',
        },
        2: {
          trapName: 'Velocity Myth',
          whyTempting: 'Confuses speed of consciousness with atom movement.',
          refutation: 'Not part of *Ālambanaparīkṣā*’s dual-criterion dilemma.',
        },
        3: {
          trapName: 'Sarvāstivāda Tri-Temporal Confusion',
          whyTempting: 'References Sarvāstivāda debates on *trikāla*.',
          refutation: 'The dilemma in *Ālambanaparīkṣā* turns on partless atoms vs. composite wholes, not time-periods.',
        },
      },
    },
    {
      id: 'pram-q024',
      number: 24,
      tier: 'Intermediate',
      subfield: 'dharmakirti-causal-realism',
      topic: 'Kramākrama Dilemma Against Permanent Agents',
      sourceAnchor: 'Dharmakīrti, PV; Ratnakīrti, Kṣaṇabhaṅgasiddhi',
      stem: 'How does Dharmakīrti’s kramākrama (sequential vs. simultaneous) dilemma dismantle the claim that an eternal, unchanging entity (like Ātman or Īśvara) can be causally productive?',
      options: [
        'If an unchanging entity has full causal power, it should produce all its effects simultaneously at once (leaving nothing for later); if it acts sequentially, it must change from non-acting to acting, destroying its permanence.',
        'Sequential effects require at least seven eternal souls collaborating simultaneously.',
        'Simultaneous effects violate Vedic grammar rules on verb tense.',
        'Permanent entities can act sequentially only if they reside inside physical pots.',
      ],
      correctIndex: 0,
      correctExplanation:
        'The *kramākrama* fork is lethal: an entity with causal potency either produces all its effects at once (*yugapat*)—contradicting sequential phenomena—or produces them sequentially (*krameṇa*)—which implies waiting on or changing with auxiliary conditions, contradicting immutability.',
      teachingTakeaway:
        'Unchanging cause + changing effects = contradiction. Either everything happens at t=0, or nothing ever happens.',
      distractorAnalysis: {
        1: {
          trapName: 'Pluralist Fabrication',
          whyTempting: 'Sounds vaguely Sāṃkhya-like.',
          refutation: 'Completely fabricated count.',
        },
        2: {
          trapName: 'Grammatical Irrelevance',
          whyTempting: 'Verb tenses do appear in Indian grammar debates.',
          refutation: 'Dharmakīrti’s argument is causal-ontological, not syntactic.',
        },
        3: {
          trapName: 'Nyāya-Locus Caricature',
          whyTempting: 'Pots are classic Vaiśeṣika examples.',
          refutation: 'Localization in a pot wouldn’t rescue permanence from the *kramākrama* dilemma.',
        },
      },
    },
    {
      id: 'pram-q025',
      number: 25,
      tier: 'Intermediate',
      subfield: 'late-navya-pramana',
      topic: 'Dharmottara’s Avisaṃvādaka Definition of Pramāṇa',
      sourceAnchor: 'Dharmottara, Nyāyabinduṭīkā 1.1; Dharmakīrti, PV Pramāṇasiddhi 1–5',
      stem: 'What does Dharmakīrti and Dharmottara’s characterization of valid cognition as avisaṃvādaka jñāna ("non-deceptive cognition") primarily mean?',
      options: [
        'Cognition that never makes grammatical mistakes when spoken aloud.',
        'Cognition that reliably matches or leads to the attainment of the expected causal efficacy (arthakriyā-sthiti / prāpaṇaśakti) when acted upon.',
        'Cognition that confirms pre-existing personal biases without challenge.',
        'Cognition produced solely during dreamless sleep.',
      ],
      correctIndex: 1,
      correctExplanation:
        'In PV *Pramāṇasiddhi* 1–3 and Dharmottara’s *Nyāyabinduṭīkā* 1.1, *avisaṃvāda* ("non-deceptiveness") is explicitly unpacked as reliability regarding causal efficacy (*arthakriyāsthiti*): seeing water is *pramāṇa* because going there actually lets you drink and quench thirst, unlike a mirage.',
      teachingTakeaway:
        'Truth in Buddhist epistemology has a built-in pragmatic test: does acting on the cognition deliver the promised causal result?',
      distractorAnalysis: {
        0: {
          trapName: 'Linguistic Correctness Trap',
          whyTempting: 'Mīmāṃsā/Vyākaraṇa emphasize Sanskrit purity.',
          refutation: 'Valid perception is completely pre-linguistic.',
        },
        2: {
          trapName: 'Psychological Bias Inversion',
          whyTempting: 'Literally "non-contradicting" sounds like agreeing with one’s opinions.',
          refutation: 'It means non-deceptive relative to causal reality, not ego-confirmation.',
        },
        3: {
          trapName: 'Suṣupti Confusion',
          whyTempting: 'Advaita Vedānta discusses dreamless sleep.',
          refutation: 'Dreamless sleep lacks object-directed *arthakriyā* testing.',
        },
      },
    },
    {
      id: 'pram-q026',
      number: 26,
      tier: 'Advanced',
      subfield: 'dharmakirti-causal-realism',
      topic: 'Svabhāvapratibandha Solving Humean Induction',
      sourceAnchor: 'Dharmakīrti, Pramāṇavārttika Svārthānumāna 1–39; Hetubindu',
      stem: 'How does Dharmakīrti’s doctrine of svabhāvapratibandha ("natural essential/causal tie") overcome the skeptical problem of induction left open by Dignāga’s observational Hetucakra?',
      options: [
        'By claiming a Creator God guarantees nature stays uniform every morning.',
        'By restricting necessary concomitance (vyāpti) strictly to essential identity (tādātmya) and causal origination (tadutpatti), so that once either relation is ascertained, no counterexample is even possible.',
        'By counting at least one thousand positive kitchen examples before inferring fire.',
        'By declaring all inductive claims merely probable guesses with zero certainty.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Mere repeated observation cannot rule out an unseen black swan or smokeless-smoke. Dharmakīrti grounds *vyāpti* in *svabhāvapratibandha*: either H’s very nature includes S (*tādātmya*: an *aśoka* tree cannot fail to be a tree), or H is causally produced only by S (*tadutpatti*: smoke without fire would lack its generating nature).',
      teachingTakeaway:
        'Dharmakīrti answers Hume before Hume: universal concomitance requires ontological *tādātmya* or *tadutpatti*, not mere sample size.',
      distractorAnalysis: {
        0: {
          trapName: 'Occasionalist/Theistic Trap',
          whyTempting: 'Similar to Cartesian/Nyāya moves invoking Īśvara.',
          refutation: 'Dharmakīrti vigorously refutes Īśvara in PV *Pramāṇasiddhi*.',
        },
        2: {
          trapName: 'Naive Enumerative Induction Trap',
          whyTempting: 'Cārvāka criticizes enumerative induction as insufficient.',
          refutation: 'Dharmakīrti agrees with Cārvāka that mere enumeration fails—that is precisely why he introduces *svabhāvapratibandha*!',
        },
        3: {
          trapName: 'Probabilist Surrender Trap',
          whyTempting: 'Sounds like modern Bayesian modesty.',
          refutation: 'Dharmakīrti insists valid *anumāna* yields *niścaya* (epistemic certainty), not mere statistical guesswork.',
        },
      },
    },
    {
      id: 'pram-q027',
      number: 27,
      tier: 'Advanced',
      subfield: 'dharmakirti-causal-realism',
      topic: 'Pañcakāraṇī Five-Step Causal Verification',
      sourceAnchor: 'Dharmakīrti, Pramāṇavārttika Svārthānumāna 34–38; Śāntarakṣita, TS',
      stem: 'How does Dharmakīrti establish a causal relation (kāryakāraṇabhāva / tadutpatti) between fire and smoke without infinite observation?',
      options: [
        'Through pañcakāraṇī (or trikāraṇī) joint perception and non-perception: before fire, no smoke; upon fire’s appearance, smoke appears; upon fire’s removal, smoke ceases (with no intervening extraneous cause).',
        'By meditating in isolation until an oracle confirms the causal link.',
        'By consulting the Vaiśeṣika list of eternal substances.',
        'By proving that fire and smoke are identical in essence (tādātmya).',
      ],
      correctIndex: 0,
      correctExplanation:
        'Dharmakīrti’s empirical method (*pratyakṣānupalambha*, formalized by later commentators as *pañcakāraṇī*) tests positive and negative covariation: (1) ¬fire & ¬smoke, (2) +fire, (3) +smoke, (4) ¬fire, (5) ¬smoke—Mill’s Method of Agreement and Difference centuries before Mill!',
      teachingTakeaway:
        'Note the combination: *tadutpatti* gives necessity once known, and *pratyakṣānupalambha* (presence/absence covariation) is how we discover it.',
      distractorAnalysis: {
        1: {
          trapName: 'Mystical Oracle Distractor',
          whyTempting: 'None.',
          refutation: 'Ordinary causal relations are established empirically, not oracularly.',
        },
        2: {
          trapName: 'Vaiśeṣika Authority Trap',
          whyTempting: 'Vaiśeṣika discusses causation.',
          refutation: 'Dharmakīrti rejects Vaiśeṣika substance-attribute ontology.',
        },
        3: {
          trapName: 'Tādātmya Conflation Trap',
          whyTempting: 'Confuses the two branches of *svabhāvapratibandha*.',
          refutation: 'Fire and smoke are distinct sequential events (*tadutpatti*), NOT identical (*tādātmya*, like oak and tree).',
        },
      },
    },
    {
      id: 'pram-q028',
      number: 28,
      tier: 'Advanced',
      subfield: 'apoha-semantics',
      topic: 'Dharmakīrti’s Causal Repair of Apoha',
      sourceAnchor: 'Dharmakīrti, Pramāṇavārttika Svārthānumāna 73–110',
      stem: 'How does Dharmakīrti rescue apoha from Kumārila’s charge that distinct particulars share nothing positive to unify them under one word like "cow"?',
      options: [
        'By conceding that a subtle eternal universal "cowness" really inheres in every cow.',
        'By arguing that distinct cow-particulars share a similar causal power to produce a single unifying judgment (ekapratyavamarśajñāna) and fulfill similar practical aims (ekārthakriyā), grounding conceptual grouping without any real universal.',
        'By claiming words refer strictly to the physical vocal cords of the speaker.',
        'By abandoning apoha altogether and adopting Bhartṛhari’s śabdabrahman.',
      ],
      correctIndex: 1,
      correctExplanation:
        'In PV *Svārthānumāna* 73ff., Dharmakīrti explains that just as distinct medicinal herbs each cure the same fever without sharing a mystical "anti-fever substance," distinct cows produce a shared cognitive effect (*ekapratyavamarśa*) and shared practical exclusion from non-cows.',
      teachingTakeaway:
        'Shared *effect* (producing the same cognition/action) replaces shared *essence* (an eternal universal).',
      distractorAnalysis: {
        0: {
          trapName: 'Realist Concession Trap',
          whyTempting: 'Seems like an easy compromise.',
          refutation: 'Dharmakīrti tirelessly dismantles *jāti/sāmānya* as absurd.',
        },
        2: {
          trapName: 'Phonetic Reduction Trap',
          whyTempting: 'Confuses *śabda* as sound-particular with word-meaning.',
          refutation: 'Meaning is conceptual-pragmatic, not vocal physiology.',
        },
        3: {
          trapName: 'Śabdādvaita Surrender Trap',
          whyTempting: 'Bhartṛhari is an interlocutor in PV.',
          refutation: 'Dharmakīrti robustly refutes *śabdabrahman* and preserves *apoha*.',
        },
      },
    },
    {
      id: 'pram-q029',
      number: 29,
      tier: 'Advanced',
      subfield: 'apoha-semantics',
      topic: 'Bhāmaha’s Objection to Negative Semantics',
      sourceAnchor: 'Bhāmaha, Kāvyālaṃkāra 6.16–19; Śāntarakṣita, TS 912',
      stem: 'What distinctive literary-semantic objection did the Sanskrit poetician Bhāmaha (Kāvyālaṃkāra 6.16–19) level against Dignāga’s early apoha theory?',
      options: [
        'If a word like "cow" meant only "exclusion of non-cow," then an additional cognitive faculty would be required to supply the positive thing being excluded, or else words would denote emptiness alone and fail to communicate poetic beauty or positive referents.',
        'Apoha violates Sanskrit metrical scansion in heroic epic poetry.',
        'Apoha proves that all poems must be written in Pāli rather than Sanskrit.',
        'Exclusion works only for verbs and never for nouns.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Bhāmaha argued in *Kāvyālaṃkāra* 6.16–19 (quoted by Śāntarakṣita in TS 912) that if "cow" merely excluded non-cows without positively expressing anything, then another word or mechanism would be needed to convey the positive cow-image—asking rhetorically what positive fruit remains after bare negation.',
      teachingTakeaway:
        'Bhāmaha’s literary critique of Dignāga helped catalyze Śāntarakṣita’s and Ratnakīrti’s positive-qualified apoha.',
      distractorAnalysis: {
        1: {
          trapName: 'Prosody Confusion',
          whyTempting: 'Bhāmaha is a poetician (*alaṃkāraśāstra*).',
          refutation: 'His critique in Ch. 6 targets philosophical semantics (*śabdārtha*), not meter.',
        },
        2: {
          trapName: 'Language-Choice Fabrication',
          whyTempting: 'None.',
          refutation: 'Dignāga and Bhāmaha both wrote in Sanskrit.',
        },
        3: {
          trapName: 'Verb-Only Distortion',
          whyTempting: 'Mīmāṃsā emphasizes verbs (*bhāvanā*) in Vedic injunctions.',
          refutation: 'Bhāmaha’s examples explicitly concern nouns like "cow" (*gauḥ*).',
        },
      },
    },
    {
      id: 'pram-q030',
      number: 30,
      tier: 'Advanced',
      subfield: 'svasamvedana-idealism',
      topic: 'Sahopalambhaniyama Objection & Reply',
      sourceAnchor: 'Dharmakīrti, PVin 1.54cd; Vācaspati Miśra / Udayana critique',
      stem: 'What logical flaw do Nyāya and Mīmāṃsā realists allege in Dharmakīrti’s sahopalambhaniyama argument ("blue and awareness of blue are always apprehended together, hence non-different")?',
      options: [
        'They claim blue can be seen effortlessly in total darkness without any awareness.',
        'They argue that "co-apprehension" proves only that seeing requires awareness—an epistemic condition—not metaphysical identity between external blue and internal cognition, and that the very word "together" (saha) presupposes two distinct things.',
        'They deny that blue is a color, treating it instead as an auditory vibration.',
        'They claim Dharmakīrti copied the argument verbatim from Cārvāka materialists.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Realists like Kumārila, Vācaspati Miśra, and Udayana hit two points: (1) *saha* ("together with") already concedes duality, and (2) epistemic inseparability (never observing X unperceived) doesn’t entail ontological identity—perhaps an external blue simply cannot be *perceived* without perception!',
      teachingTakeaway:
        'Notice the exact parallel to Berkeley’s "Master Argument" objection in Western philosophy: you can’t conceive X unconceived, yet does that prove X doesn’t exist unconceived?',
      distractorAnalysis: {
        0: {
          trapName: 'Blind-Perception Absurdity',
          whyTempting: 'Inverts the premise.',
          refutation: 'Realists agree you don’t perceive blue without awareness of blue.',
        },
        2: {
          trapName: 'Sensory-Modality Confusion',
          whyTempting: 'None.',
          refutation: 'Both sides treat blue as visual color.',
        },
        3: {
          trapName: 'Cārvāka Misattribution',
          whyTempting: 'Cārvākas reject inference.',
          refutation: 'Cārvākas are naive external materialists, the opposite of idealists.',
        },
      },
    },
    {
      id: 'pram-q031',
      number: 31,
      tier: 'Advanced',
      subfield: 'svasamvedana-idealism',
      topic: 'Dharmakīrti’s Proof of Other Mindstreams',
      sourceAnchor: 'Dharmakīrti, Santānāntarasiddhi',
      stem: 'In his Santānāntarasiddhi (Proof of Other Mindstreams), how does Dharmakīrti defend Yogācāra idealism against the charge of solipsism?',
      options: [
        'By abandoning Yogācāra and asserting that external physical bodies prove other minds directly by perception.',
        'By arguing that just as our own cognition observes purposeful speech and movement following our own volition (cetanā), observing purposeful speech and movement appearing within experience without our volition validly infers other mindstreams (by kārya-hetu) even on Yogācāra premises.',
        'By claiming that all sentient beings literally share one single cosmic Ātman.',
        'By conceding that solipsism is true until one attains Buddhahood.',
      ],
      correctIndex: 1,
      correctExplanation:
        'In *Santānāntarasiddhi*, Dharmakīrti shows that an idealist does not need external physical matter to infer other minds: within one’s own phenomenal stream, intentional signs (speech/gesture representations) follow volitions; encountering purposeful speech-appearances *not* preceded by one’s own volition warrants inferring another volitional stream (*santānāntara*).',
      teachingTakeaway:
        'Even if bodies are phenomenal appearances, the structural causal asymmetry between "my deliberate speech" and "unwilled speech answering me" grounds intersubjectivity.',
      distractorAnalysis: {
        0: {
          trapName: 'Idealist-Surrender Trap',
          whyTempting: 'A Sautrāntika would appeal to external physical bodies.',
          refutation: 'Dharmakīrti’s whole point in *Santānāntarasiddhi* is showing the *Vijñānavādin* can prove other minds *just as well* as the Sautrāntika!',
        },
        2: {
          trapName: 'Advaita Monism Trap',
          whyTempting: 'Sounds like one-mind (*ekacitta*) monism.',
          refutation: 'Dharmakīrti maintains strict plurality of distinct momentary mindstreams (*santāna*).',
        },
        3: {
          trapName: 'Solipsist Concession Trap',
          whyTempting: 'Idealism is often accused of solipsism.',
          refutation: 'The entire treatise is written explicitly to *refute* solipsism.',
        },
      },
    },
    {
      id: 'pram-q032',
      number: 32,
      tier: 'Advanced',
      subfield: 'two-pramana-dualism',
      topic: 'Dignāga on Mānasapratyakṣa (Mental Perception)',
      sourceAnchor: 'Dignāga, PS 1.6ab; Dharmakīrti, NB 1.9',
      stem: 'What exact role does mānasapratyakṣa (mental perception) play in Dignāga and Dharmakīrti’s fourfold typology of perception?',
      options: [
        'It is conceptual reflection ("this is a blue pot") that synthesizes sensory inputs into words.',
        'It is a non-conceptual mental perception arising in the immediate next moment after sensory perception, taking the immediate successor moment of the object as its support, bridging bare sense-contact and subsequent conceptualization.',
        'It refers exclusively to telepathic mind-reading by advanced arhats.',
        'It is identical to svasaṃvedana self-awareness.',
      ],
      correctIndex: 1,
      correctExplanation:
        'NB 1.9 defines *mānasapratyakṣa* as arising immediately from a sensory cognition as its *samanantara-pratyaya* and grasping the immediate second moment of the object—strictly non-conceptual (*kalpanāpoḍha*), NOT conceptual reflection and NOT *svasaṃvedana* (which is listed separately in NB 1.10).',
      teachingTakeaway:
        'Mental perception (NB 1.9) ≠ mental conceptualization (*kalpanā*) ≠ reflexive self-awareness (NB 1.10).',
      distractorAnalysis: {
        0: {
          trapName: 'Manovijñāna-As-Kalpanā Trap',
          whyTempting: 'In Abhidharma, *manovijñāna* handles conceptual thought.',
          refutation: 'Any *conceptual* mental thought is excluded from *pratyakṣa*; *mānasapratyakṣa* is strictly non-conceptual.',
        },
        2: {
          trapName: 'Yogipratyakṣa Confusion',
          whyTempting: 'Telepathy (*paracittajñāna*) is mental.',
          refutation: 'Extraordinary meditative insights fall under *yogipratyakṣa* (NB 1.11).',
        },
        3: {
          trapName: 'NB 1.9 / 1.10 Collapse',
          whyTempting: 'Both are non-sensory and non-conceptual.',
          refutation: 'Dharmakīrti lists *mānasapratyakṣa* (1.9) and *svasaṃvedana* (1.10) as two distinct kinds of perception.',
        },
      },
    },
    {
      id: 'pram-q033',
      number: 33,
      tier: 'Advanced',
      subfield: 'trairupya-hetucakra',
      topic: 'Viruddha vs. Anaikāntika Fallacies',
      sourceAnchor: 'Dignāga, Hetucakraḍamaru; Dharmakīrti, Nyāyabindu 3',
      stem: 'What distinguishes a contradictory reason (viruddha-hetvābhāsa) from an inconclusive reason (anaikāntika-hetvābhāsa) in Buddhist formal logic?',
      options: [
        'Viruddha fails pakṣadharmatā, whereas anaikāntika fails only the linguistic meter.',
        'Viruddha is absent from ALL sapakṣas and present in vipakṣas (proving the exact opposite of the thesis), whereas anaikāntika is present in some/all sapakṣas AND in vipakṣas (or absent from both, as in asādhāraṇa), leaving the thesis undecided.',
        'Viruddha applies only to perception, whereas anaikāntika applies only to inference.',
        'There is no difference; Dharmakīrti abolished both terms.',
      ],
      correctIndex: 1,
      correctExplanation:
        'In the *Hetucakra*, *viruddha* occupies Cells 4 and 6 (0 sapakṣa, all/some vipakṣa), proving ¬S instead of S (e.g., "Sound is permanent because it is produced"). *Anaikāntika* occupies Cells 1, 3, 5, 7, 9, leaving S undecided.',
      teachingTakeaway:
        '*Viruddha* = your own reason proves your opponent’s thesis! *Anaikāntika* = your reason proves neither side.',
      distractorAnalysis: {
        0: {
          trapName: 'Asiddha Mix-Up',
          whyTempting: 'Failing *pakṣadharmatā* is a major fallacy.',
          refutation: 'Failing *pakṣadharmatā* is *asiddha* (unestablished), not *viruddha*.',
        },
        2: {
          trapName: 'Pramāṇa Category Error',
          whyTempting: 'None.',
          refutation: 'All *hetvābhāsas* belong to inference (*anumāna*).',
        },
        3: {
          trapName: 'Elimination Myth',
          whyTempting: 'Dharmakīrti simplified some classifications.',
          refutation: 'Dharmakīrti retains the classic triad *asiddha*, *viruddha*, and *anaikāntika* in NB 3.',
        },
      },
    },
    {
      id: 'pram-q034',
      number: 34,
      tier: 'Advanced',
      subfield: 'late-navya-pramana',
      topic: 'Dharmottara’s Grāhya vs. Adhyavaseya',
      sourceAnchor: 'Dharmottara, Nyāyabinduṭīkā 1.12–17',
      stem: 'How does Dharmottara’s distinction between grāhya (directly grasped object) and adhyavaseya (pragmatically ascertained/determined object) resolve a tension in Dignāga–Dharmakīrti epistemology?',
      options: [
        'It explains how conceptual inference—even though its direct grasped content (grāhya) is a constructed universal (sāmānyalakṣaṇa)—can still guide successful practical action toward a real external particular (svalakṣaṇa) as its adhyavaseya.',
        'It proves that perception directly grasps eternal universals while inference grasps nothing.',
        'It replaces trairūpya with six Mīmāṃsā pramāṇas.',
        'It restricts yogic perception solely to grammatical texts.',
      ],
      correctIndex: 0,
      correctExplanation:
        'If inference grasps only *sāmānyalakṣaṇa* (which is causally inert!), how does inferring "fire on the hill" help you warm your hands at a real particular fire? Dharmottara clarifies that while the *grāhya* of inference is a conceptual image, through *adhyavasāya* (determinate projection) it directs action toward the real *svalakṣaṇa* (*adhyavaseya*).',
      teachingTakeaway:
        'Grasped (*grāhya*) = mental concept. Targeted for action (*adhyavaseya*) = real particular.',
      distractorAnalysis: {
        1: {
          trapName: 'Inverted Grāhya Trap',
          whyTempting: 'Reverses perception and inference.',
          refutation: 'Perception’s *grāhya* is always *svalakṣaṇa*.',
        },
        2: {
          trapName: 'Mīmāṃsā Intrusion',
          whyTempting: 'None.',
          refutation: 'Dharmottara remains strictly within Dharmakīrti’s two-pramāṇa system.',
        },
        3: {
          trapName: 'Textualist Distortion',
          whyTempting: 'None.',
          refutation: 'Yogic perception is non-conceptual and non-textual.',
        },
      },
    },
    {
      id: 'pram-q035',
      number: 35,
      tier: 'Advanced',
      subfield: 'late-navya-pramana',
      topic: 'Śāntarakṣita’s Tripartite Apoha',
      sourceAnchor: 'Śāntarakṣita, Tattvasaṃgraha 1003–1014 (Śabdārthaparīkṣā)',
      stem: 'In Tattvasaṃgraha (Śabdārthaparīkṣā), how does Śāntarakṣita systematize apoha to answer both Kumārila and Bhāmaha?',
      options: [
        'He proposes a three-aspect analysis: (1) direct positive grasp of a mental reflection (pratibimba/buddhyākāra), (2) indirect exclusion of dissimilar reflections (paryudāsa), and (3) absolute negation (prasajya) of real identity with other particulars.',
        'He claims words denote real eternal universals inside the mind of Brahmā.',
        'He argues words have zero meaning unless accompanied by hand gestures.',
        'He rejects all verbal communication as inferior to Nyāya’s five-step syllogism.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Śāntarakṣita distinguishes the primary semantic effect—a positive conceptual image (*pratibimba*) arising in awareness (*vidhi*)—from two levels of apoha: *paryudāsa* (implicative exclusion of other mental reflections/objects) and *prasajya* (bare denial that one particular literally IS another).',
      teachingTakeaway:
        'Śāntarakṣita’s genius: separating *what positively appears* (mental image) from *what negation does* (paryudāsa + prasajya).',
      distractorAnalysis: {
        1: {
          trapName: 'Theistic Platonism Trap',
          whyTempting: 'Sounds like Augustinian/Vedāntic universals.',
          refutation: 'Śāntarakṣita refutes both Creator God (*Īśvara*) and real universals in *Tattvasaṃgraha*.',
        },
        2: {
          trapName: 'Gesture Fabrication',
          whyTempting: 'None.',
          refutation: 'Not part of *Śabdārthaparīkṣā*.',
        },
        3: {
          trapName: 'Nyāya-Preference Trap',
          whyTempting: 'None.',
          refutation: 'Śāntarakṣita critiques Nyāya throughout *Tattvasaṃgraha*.',
        },
      },
    },
    {
      id: 'pram-q036',
      number: 36,
      tier: 'Advanced',
      subfield: 'svalaksana-samanyalaksana',
      topic: 'Why Dharmakīrti Calls Concepts "Mistaken" (Bhrānta) Yet Pragmatic',
      sourceAnchor: 'Dharmakīrti, Pramāṇavārttika Pratyakṣa & Svārthānumāna',
      stem: 'In what exact sense does Dharmakīrti regard ordinary inference (anumāna) as fundamentally "erroneous" (bhrānta) in its direct object, even while remaining an authentic pramāṇa?',
      options: [
        'Because inference mistakes its internal conceptual mental image (buddhyākāra) for an external shared property belonging to real particulars—a benign, pragmatically useful superimposition (samāropa) that still leads to causal attainment.',
        'Because inferential logic violates the law of non-contradiction.',
        'Because inference always miscounts the number of sense organs.',
        'Because inference works only in hallucinations and dreams.',
      ],
      correctIndex: 0,
      correctExplanation:
        'In PV *Pratyakṣa* and *Svārthānumāna*, Dharmakīrti makes the subtle epistemic concession that inference is technically *bhrānta* regarding its immediate *ālambana* (treating a conceptual universal as if it were an external real), yet *pramāṇa* because it is causally anchored (*arthakriyā-avisaṃvādaka*) in real particulars!',
      teachingTakeaway:
        'Inference is a "useful illusion" (*avisaṃvādaka-bhrānti*): map-reading mistakes symbols for terrain features, yet still gets you safely to the river.',
      distractorAnalysis: {
        1: {
          trapName: 'Anti-Logical Collapse',
          whyTempting: 'Conflates *bhrānta* with logical contradiction.',
          refutation: 'Dharmakīrti’s inference strictly obeys non-contradiction and *trairūpya*.',
        },
        2: {
          trapName: 'Irrelevant Detail',
          whyTempting: 'None.',
          refutation: 'Unrelated to sense-organ enumeration.',
        },
        3: {
          trapName: 'Dream-Only Overreach',
          whyTempting: 'Dreams are indeed *bhrānta*.',
          refutation: 'Valid inference leads to real waking causal fulfillment (*prāpaṇaśakti*), unlike dreams.',
        },
      },
    },
    {
      id: 'pram-q037',
      number: 37,
      tier: 'Advanced',
      subfield: 'dharmakirti-causal-realism',
      topic: 'Svabhāva-hetu (Tādātmya) Explained',
      sourceAnchor: 'Dharmakīrti, Nyāyabindu 2.13; Pramāṇavārttika Svārthānumāna',
      stem: 'In Dharmakīrti’s example of a svabhāva-hetu ("This is a tree because it is an aśoka/śiṃśapā"), what guarantees the necessary connection (tādātmya) without collapsing into circular begging the question?',
      options: [
        'Being an aśoka and being a tree are two spatially separate substances connected by divine decree.',
        'Ontologically, the concrete śiṃśapā’s own existence ALREADY IS its being a tree (single real entity); epistemically, someone can recognize the narrower concept "śiṃśapā" while doubting or needing reminding of the broader designation "tree."',
        'Being a tree causes aśoka-ness three moments later.',
        'The word "aśoka" literally rhymes with the word "vṛkṣa" (tree).',
      ],
      correctIndex: 1,
      correctExplanation:
        'This is Dharmakīrti’s classic defense of *svabhāva-hetu*: *ontologically*, there are not two properties glued together—one concrete particular bears both conceptual exclusions; *epistemically* (for a learner who knows the term *śiṃśapā* but hasn’t linked it to the broader exclusion *tree*), the inference delivers genuine new conceptual knowledge without circularity.',
      teachingTakeaway:
        'Ontological identity (*tādātmya*) + epistemic asymmetry (narrower vs. broader exclusion) = non-circular analytical necessity!',
      distractorAnalysis: {
        0: {
          trapName: 'Dual-Property Realism Trap',
          whyTempting: 'Nyāya treats *śiṃśapātva* and *vṛkṣatva* as two distinct real universals.',
          refutation: 'Dharmakīrti rejects distinct real universals; the tie is *tādātmya* (same underlying particular).',
        },
        2: {
          trapName: 'Tadutpatti Confusion',
          whyTempting: 'Confuses *svabhāva-hetu* with *kārya-hetu*.',
          refutation: 'Tree-ness does not temporally precede śiṃśapā-ness.',
        },
        3: {
          trapName: 'Etymological Nonsense',
          whyTempting: 'None.',
          refutation: 'They do not rhyme and Sanskrit semantics here is conceptual, not phonetic.',
        },
      },
    },
    {
      id: 'pram-q038',
      number: 38,
      tier: 'Expert',
      subfield: 'late-navya-pramana',
      topic: 'Jñānaśrīmitra & Ratnakīrti’s Simultaneous Apoha',
      sourceAnchor: 'Jñānaśrīmitra, Apohaprakaraṇa; Ratnakīrti, Apohasiddhi',
      stem: 'How do Jñānaśrīmitra (Apohaprakaraṇa) and Ratnakīrti (Apohasiddhi) adjudicate the debate between the "negation-first" (pratiṣedhavādin) and "affirmation-first" (vidhivādin) views of apoha?',
      options: [
        'They adopt a pure negation-first stance, denying any positive image enters consciousness when hearing "cow."',
        'They propose simultaneous synthesis (anyāpohaviśiṣṭo vidhiḥ): a word directly expresses a positive mental representation simultaneously qualified by the exclusion of others, with neither sequential primacy nor an external real universal.',
        'They concede to Vācaspati Miśra that words directly denote Nyāya jāti universals.',
        'They argue that positive affirmation occurs only in the morning and exclusion only at night.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Ratnakīrti opens *Apohasiddhi* by rejecting both sequential extremes (neither "positive first, then exclude" nor "exclude first, then positive"): in a single flash of understanding, the word presents a positive phenomenal form *qualified by* exclusion (*anyāpohaviśiṣṭo vidhiḥ*).',
      teachingTakeaway:
        'Ratnakīrti’s golden formula: *anyāpohaviśiṣṭo vidhiḥ* = positive phenomenal appearance *as* inherently contrasted with what it is not.',
      distractorAnalysis: {
        0: {
          trapName: 'Early-Apoha Regression',
          whyTempting: 'Sounds like a rigid defense of Dignāga.',
          refutation: 'Ratnakīrti explicitly critiques the pure *pratiṣedha* school for ignoring phenomenology.',
        },
        2: {
          trapName: 'Nyāya-Surrender Trap',
          whyTempting: 'Vācaspati Miśra is Ratnakīrti’s major Nyāya foil.',
          refutation: 'Ratnakīrti writes *Apohasiddhi* specifically to demolish Vācaspati’s *jāti*-realism.',
        },
        3: {
          trapName: 'Temporal Absurdity',
          whyTempting: 'None.',
          refutation: 'Synthesized simultaneity (*sahapratīti*) holds at every utterance.',
        },
      },
    },
    {
      id: 'pram-q039',
      number: 39,
      tier: 'Expert',
      subfield: 'late-navya-pramana',
      topic: 'Ratnakīrti’s Sattvānumāna & Antarvyāpti',
      sourceAnchor: 'Ratnakīrti, Kṣaṇabhaṅgasiddhi; Jñānaśrīmitra, Kṣaṇabhaṅgādhyāya',
      stem: 'Why did late Buddhist logicians like Jñānaśrīmitra, Ratnakīrti, and Ratnākaraśānti debate internal concomitance (antarvyāpti) versus external concomitance (bahirvyāpti) in the universal proof of momentariness ("Whatever exists is momentary")?',
      options: [
        'Because if *everything* existent is inside the subject (pakṣa = "all existents"), there is no external homologue (sapakṣa) left outside the subject to serve as a dṛṣṭānta—so concomitance must be established internally within the subject itself (antarvyāpti) or via vipakṣabādhakapramāṇa.',
        'Because external pots were banned from Indian debate halls by royal edict.',
        'Because internal concomitance relies solely on yogic telepathy rather than logic.',
        'Because they wanted to prove that nothing exists at all.',
      ],
      correctIndex: 0,
      correctExplanation:
        'In universal theses like "all existents are momentary" (*yat sat tat kṣaṇikam*) or Madhyamaka "all things lack svabhāva," nothing exists outside the *pakṣa* to serve as an uncontested external *sapakṣa* example (*bahirvyāpti*). Jñānaśrīmitra/Ratnakīrti solve this using *vipakṣabādhakapramāṇa* (contradiction in non-momentary existence) and *antarvyāpti*!',
      teachingTakeaway:
        'When your thesis covers *all* existents, you can’t step outside the universe for an external *dṛṣṭānta*—logic must work via *antarvyāpti* / *vipakṣabādhaka*.',
      distractorAnalysis: {
        1: {
          trapName: 'Historical Fabrication',
          whyTempting: 'None.',
          refutation: 'Pots remain standard examples whenever *bahirvyāpti* is used on restricted subjects.',
        },
        2: {
          trapName: 'Mysticism Misreading',
          whyTempting: '"Internal" sounds meditative.',
          refutation: '*Antarvyāpti* means internal to the logical subject (*pakṣa*) itself, purely logical.',
        },
        3: {
          trapName: 'Nihilist Misreading',
          whyTempting: 'Confuses momentariness with non-existence.',
          refutation: 'Momentary existence is robust causal existence (*sattva = arthakriyākāritva*).',
        },
      },
    },
    {
      id: 'pram-q040',
      number: 40,
      tier: 'Expert',
      subfield: 'late-navya-pramana',
      topic: 'Udayana’s Ātmatattvaviveka Counteroffensive',
      sourceAnchor: 'Udayana, Ātmatattvaviveka (Bauddhadhikkāra)',
      stem: 'Which four foundational Buddhist Pramāṇa doctrines does the great Nyāya philosopher Udayana systematically attack in the four chapters of his Ātmatattvaviveka ("Discrimination of the Reality of the Self")?',
      options: [
        'Momentariness (kṣaṇabhaṅga), denial of external objects (bāhyārthabhaṅga), absence of unified wholes/universals (guṇaguṇibhedabhaṅga / avayavin), and non-self (anupalambha / nairātmya).',
        'Monastic celibacy, vegetarianism, temple architecture, and Sanskrit prosody.',
        'The Four Noble Truths, the Eightfold Path, Pure Land faith, and Zen kōans.',
        'Śūnyatā, Tathāgatagarbha, Trikāya, and Guhyasamāja tantra.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Udayana’s *Ātmatattvaviveka* (also known as *Bauddhadhikkāra*) directly targets the four pillars of the Dignāga–Dharmakīrti–Ratnakīrti edifice: (1) universal momentariness (*kṣaṇabhaṅga*), (2) Yogācāra external-world refutation (*bāhyārthabhaṅga*), (3) Buddhist rejection of substance/attribute & real universals, and (4) non-self (*anātman*), to vindicate an enduring Ātman.',
      teachingTakeaway:
        'Udayana is the supreme Naiyāyika counterweight to Jñānaśrīmitra and Ratnakīrti.',
      distractorAnalysis: {
        1: {
          trapName: 'Institutional/Cultural Distractor',
          whyTempting: 'None.',
          refutation: '*Ātmatattvaviveka* is pure analytical metaphysics and epistemology.',
        },
        2: {
          trapName: 'Wrong-Tradition Mix-Up',
          whyTempting: 'Lists broad Buddhist doctrines.',
          refutation: 'Udayana specifically engages technical *pramāṇa* metaphysics.',
        },
        3: {
          trapName: 'Tantra/Madhyamaka Mix-Up',
          whyTempting: 'All are Indian Mahāyāna topics.',
          refutation: 'Udayana targets the *pramāṇa* quartet culminating in *nairātmya*.',
        },
      },
    },
    {
      id: 'pram-q041',
      number: 41,
      tier: 'Expert',
      subfield: 'svasamvedana-idealism',
      topic: 'Prajñākaragupta & Ratnakīrti on Citrādvaita',
      sourceAnchor: 'Prajñākaragupta, Pramāṇavārttikālaṃkāra; Ratnakīrti, Citrādvaitaprakāśavāda',
      stem: 'What philosophical puzzle does the Sākāra-Yogācāra doctrine of citrādvaita ("variegated non-duality"), championed by Prajñākaragupta and Ratnakīrti, attempt to solve?',
      options: [
        'How a single, non-dual moment of consciousness can exhibit a richly variegated sensory manifold (like a butterfly’s multi-colored wing) without splitting into multiple real physical atoms or multiple separate consciousnesses.',
        'How two different colors can never appear in the same dream.',
        'How external physical pigments chemically mix on a canvas.',
        'How the mind ceases all visual appearances during sensory perception.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Critics (both realists and Nirākāra Yogācārins like Ratnākaraśānti) asked: if blue, yellow, and red appear together in one visual field, either consciousness itself splits into many parts (violating its unity) or external variegated objects exist! Prajñākaragupta and Ratnakīrti reply with *citrādvaita*: variegation (*citra*) is an intrinsic, indivisible phenomenal unity (*advaita*) of awareness itself.',
      teachingTakeaway:
        '*Citrādvaita* defends *Sākāra* Yogācāra against the "one-or-many" (*ekānekaviyoga*) attack on variegated mental images.',
      distractorAnalysis: {
        1: {
          trapName: 'Monochrome Distortion',
          whyTempting: 'Inverts the premise.',
          refutation: 'Variegated dreams/visuals are the exact datum *citrādvaita* explains.',
        },
        2: {
          trapName: 'Materialist-Chemistry Trap',
          whyTempting: 'Uses literal painting language.',
          refutation: '*Citrādvaita* concerns non-dual *phenomenal* consciousness, not external paint.',
        },
        3: {
          trapName: 'Nirākāra Swap',
          whyTempting: 'Ratnākaraśānti held *nirākāravāda* (appearances are unreal illusions).',
          refutation: 'Prajñākaragupta and Ratnakīrti are *sākāravādins* affirming real phenomenal variegation within non-dual mind.',
        },
      },
    },
    {
      id: 'pram-q042',
      number: 42,
      tier: 'Expert',
      subfield: 'late-navya-pramana',
      topic: 'Śāntarakṣita’s Integration of Pramāṇa and Madhyamaka',
      sourceAnchor: 'Śāntarakṣita, Madhyamakālaṃkāra & Tattvasaṃgraha',
      stem: 'How does Śāntarakṣita combine Dharmakīrtian Pramāṇa epistemology with Madhyamaka emptiness in his Yogācāra–Svātantrika synthesis?',
      options: [
        'He affirms Dharmakīrtian logic, svasaṃvedana, and Yogācāra analysis as the highest valid *conventional* framework, then applies the "neither one nor many" (ekānekaviyoga) inference to show that even momentary consciousness-moments lack ultimate svabhāva.',
        'He rejects all Dharmakīrtian inference as invalid and relies strictly on Prāsaṅgika reductios.',
        'He declares Madhyamaka emptiness to be a nihilistic heresy refuted by Dignāga.',
        'He treats Nyāya’s eternal atoms as ultimately real.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Śāntarakṣita’s *Madhyamakālaṃkāra* uses a formal Dignāgan/Dharmakīrtian *svabhāva-hetu* (*ekānekaviyoga*) to deconstruct both external atoms and *citrādvaita* mental aspects at the ultimate level, while retaining *svasaṃvedana* and Yogācāra–Pramāṇa conventionally.',
      teachingTakeaway:
        'In Śāntarakṣita, Dharmakīrti’s epistemological engine becomes the very vehicle that carries reasoning into Madhyamaka emptiness.',
      distractorAnalysis: {
        1: {
          trapName: 'Prāsaṅgika Conflation',
          whyTempting: 'Candrakīrti rejects Dharmakīrtian autonomous inference.',
          refutation: 'Śāntarakṣita is the premier *Yogācāra–Svātantrika* who embraces autonomous inference.',
        },
        2: {
          trapName: 'Anti-Madhyamaka Inversion',
          whyTempting: 'Some pure Pramāṇa scholars stop at Yogācāra.',
          refutation: 'Śāntarakṣita explicitly concludes in favor of Madhyamaka *niḥsvabhāvatā*.',
        },
        3: {
          trapName: 'Vaiśeṣika Atomism Trap',
          whyTempting: 'None.',
          refutation: 'Both *Tattvasaṃgraha* and *Madhyamakālaṃkāra* demolish eternal atoms.',
        },
      },
    },
    {
      id: 'pram-q043',
      number: 43,
      tier: 'Basic',
      subfield: 'apoha-semantics',
      topic: 'Why Real Universals Fail Buddhist Logic',
      sourceAnchor: 'Dignāga, PS Ch. 5; Dharmakīrti, PV Svārthānumāna 143–160',
      stem: 'Which classic metaphysical paradox do Dignāga and Dharmakīrti urge against the Nyāya–Vaiśeṣika claim that a single eternal universal (like "cowness") inheres in many individual cows?',
      options: [
        'Does "cowness" reside wholly in each cow (causing one entity to be multiple and disconnected) or only partially in each cow (making each cow only a fragment of a cow)? Either horn collapses.',
        'Cows cannot be counted if universals exist.',
        'Universals would make every cow weigh twice as much.',
        'Eternal universals would force all cows to live forever.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Dharmakīrti presses the classic "one-in-many" dilemma: if partless eternal *gotva* resides completely in Cow A, how can it also reside completely in distant Cow B without being in the empty space between them or migrating when Cow B is born?',
      teachingTakeaway:
        'The spatial "wholly-here and wholly-there" dilemma exposes the incoherence of immanent real universals.',
      distractorAnalysis: {
        1: {
          trapName: 'Counting Fallacy',
          whyTempting: 'None.',
          refutation: 'Realists count particulars easily; the paradox concerns inherence location.',
        },
        2: {
          trapName: 'Physical Weight Caricature',
          whyTempting: 'None.',
          refutation: 'Universals are abstract non-material categories in Nyāya.',
        },
        3: {
          trapName: 'Mortality Confusion',
          whyTempting: 'Eternal universals might tempt confusion with mortal particulars.',
          refutation: 'Nyāya agrees individual cows die while *gotva* endures; Dharmakīrti attacks *how* an eternal universal attaches/detaches at birth and death.',
        },
      },
    },
    {
      id: 'pram-q044',
      number: 44,
      tier: 'Intermediate',
      subfield: 'trairupya-hetucakra',
      topic: 'Pakṣābhāsa (Pseudo-Theses) in Debate',
      sourceAnchor: 'Dignāga, Nyāyamukha; Dharmakīrti, Nyāyabindu 3',
      stem: 'Under Dharmakīrti’s Nyāyabindu 3, what happens if a debater puts forward a thesis (pakṣa) like "Fire is cold" or "Sound is inaudible"?',
      options: [
        'It is accepted as a valid creative hypothesis awaiting hetucakra testing.',
        'It is rejected upfront as a pseudo-thesis (pakṣābhāsa / pratijñābhāsa) because it is directly contradicted by perception (pratyakṣabādhita).',
        'It automatically wins the debate unless the opponent cites three Vedic hymns.',
        'It counts as a valid svabhāva-hetu.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Dharmakīrti (NB 3) lists *pakṣābhāsas* (pseudo-theses) defeated prior to syllogistic proof: those contradicted by perception (*pratyakṣaviruddha*, e.g. "fire is cold"), by inference (*anumānaviruddha*), by one’s own doctrine (*svavacanaviruddha*), or by linguistic consensus (*pratītiviruddha*).',
      teachingTakeaway:
        'Logic never overrides immediate perceptual falsification: "fire is cold" is disqualified at the gate (*pratyakṣabādhita*).',
      distractorAnalysis: {
        0: {
          trapName: 'Unrestricted-Hypothesis Trap',
          whyTempting: 'Modern formal logic allows any proposition to be tested.',
          refutation: 'Indian *vāda* (debate logic) disqualifies perceptually falsified theses before proof.',
        },
        2: {
          trapName: 'Vedic Burden-Shift',
          whyTempting: 'None.',
          refutation: 'Neither side uses Vedic hymns to test sensory facts.',
        },
        3: {
          trapName: 'Hetu/Pakṣa Category Error',
          whyTempting: 'None.',
          refutation: 'A thesis (*pakṣa*) is what is to be proved, not a *hetu*.',
        },
      },
    },
    {
      id: 'pram-q045',
      number: 45,
      tier: 'Basic',
      subfield: 'two-pramana-dualism',
      topic: 'Why Upamāna (Analogy) Is Rejected',
      sourceAnchor: 'Dignāga, Pramāṇasamuccaya 2; Dharmakīrti, PV',
      stem: 'How does Dignāga dispose of the Nyāya pramāṇa of upamāna (comparison/analogy, e.g., identifying a wild gavaya ox from "like a cow")?',
      options: [
        'He accepts upamāna as a third independent pramāṇa for zoological terms.',
        'He reduces it to a combination of perception (seeing the animal), memory of testimony (recalling "like a cow"), and conceptual inference—needing no separate epistemic instrument.',
        'He claims humans are incapable of recognizing similarities between animals.',
        'He classifies upamāna as a variety of yogic perception.',
      ],
      correctIndex: 1,
      correctExplanation:
        'When a forester tells you "a gavaya resembles a cow," and you later see a gavaya and recognize it, nothing occurs beyond hearing/remembering verbal testimony (= inference) and perceiving similarities (= perception/conceptual recognition). Hence *upamāna* is redundant.',
      teachingTakeaway:
        'Every time Nyāya proposes a new pramāṇa, Dignāga factors it cleanly into perception + inference/memory.',
      distractorAnalysis: {
        0: {
          trapName: 'Nyāya Concession Trap',
          whyTempting: 'Nyāya champions *upamāna* for naming (*saṃjñāsaṃjñisambandha*).',
          refutation: 'Dignāga firmly holds strictly two pramāṇas.',
        },
        2: {
          trapName: 'Cognitive-Incapacity Absurdity',
          whyTempting: 'Confuses rejecting *upamāna* as a separate pramāṇa with denying analogical recognition.',
          refutation: 'Buddhists acknowledge the cognitive feat, only denying it requires an irreducible third pramāṇa.',
        },
        3: {
          trapName: 'Yogic Misclassification',
          whyTempting: 'None.',
          refutation: 'Recognizing a wild ox is ordinary conceptual cognition, not *yogipratyakṣa*.',
        },
      },
    },
    {
      id: 'pram-q046',
      number: 46,
      tier: 'Intermediate',
      subfield: 'svasamvedana-idealism',
      topic: 'Dignāga’s Three Aspects of Cognition (Tri-bhāga)',
      sourceAnchor: 'Dignāga, Pramāṇasamuccaya 1.9–12',
      stem: 'In Dignāga’s Yogācāra-inflected analysis in Pramāṇasamuccaya 1.9–12, what are the three internal aspects (or roles) within a single moment of cognition?',
      options: [
        'Object-aspect (grāhyākāra = prameya), subject-aspect (grāhakākāra = pramāṇa), and reflexive self-awareness (svasaṃvitti = phala).',
        'Past aspect, present aspect, and future aspect.',
        'Earth, water, and fire elements.',
        'Perceiver, external atom, and universal inherence.',
      ],
      correctIndex: 0,
      correctExplanation:
        'PS 1.9–12 maps the epistemic triad internally onto consciousness itself: the phenomenal object-aspect (*grāhyākāra*) is what is cognized (*prameya*), the apprehending aspect (*grāhakākāra*) is the instrument (*pramāṇa*), and reflexive self-cognition (*svasaṃvitti*) is the result (*phala*)—all within one indivisible awareness.',
      teachingTakeaway:
        'Dignāga internalizes the entire subject–object–result architecture inside one conscious moment.',
      distractorAnalysis: {
        1: {
          trapName: 'Temporal Division Trap',
          whyTempting: 'Buddhist texts often list the three times.',
          refutation: 'PS 1.9–12 is analyzing the structural polarity of a *single* present cognition.',
        },
        2: {
          trapName: 'Mahābhūta Trap',
          whyTempting: 'None.',
          refutation: 'Elements are physical Abhidharma categories, not cognitive aspects.',
        },
        3: {
          trapName: 'Nyāya-Realist Triad Trap',
          whyTempting: 'Lists externalist components.',
          refutation: 'Dignāga explicitly removes external atoms and real inherence from the *phala* triad.',
        },
      },
    },
    {
      id: 'pram-q047',
      number: 47,
      tier: 'Advanced',
      subfield: 'late-navya-pramana',
      topic: 'Śāntarakṣita & Kamalaśīla vs. Mīmāṃsā Eternal Vedas',
      sourceAnchor: 'Śāntarakṣita, Tattvasaṃgraha (Śruti/Veda examination)',
      stem: 'How do Śāntarakṣita and Kamalaśīla dismantle Mīmāṃsā’s claim that the Vedas are authorless (apauruṣeya) and therefore intrinsically infallible?',
      options: [
        'By arguing that if the Vedas are eternal and unauthored, their words cannot refer to real momentary particulars or convey humanly intelligible intentions without either an author or non-eternal linguistic conventions, while eternal sound fails causal efficacy.',
        'By proving that the Vedas were actually composed in Tibetan in the 8th century.',
        'By conceding Vedic infallibility for rituals while banning Vedic grammar.',
        'By claiming that the Buddha originally authored the Ṛgveda.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Building on Dharmakīrti’s PV *Pramāṇasiddhi* and *Svārthānumāna*, Śāntarakṣita (*Tattvasaṃgraha*) turns Mīmāṃsā’s premise against itself: an "authorless" collection of sounds cannot even guarantee its own meaningfulness or non-falsity, and eternal sound-phonemes (*varṇanityatā*) violate *arthakriyā* and *kramākrama*.',
      teachingTakeaway:
        'Removing an author does not elevate a text to infallibility; it strips away the very epistemic anchor (speaker reliability) that makes testimony interpretable!',
      distractorAnalysis: {
        1: {
          trapName: 'Anachronistic Origin Myth',
          whyTempting: 'Śāntarakṣita traveled to Tibet.',
          refutation: 'Obviously false historically and textually.',
        },
        2: {
          trapName: 'Syncretic Concession Trap',
          whyTempting: 'None.',
          refutation: 'Buddhists firmly reject Vedic ritual infallibility (e.g., animal sacrifice critique).',
        },
        3: {
          trapName: 'Puranic-Inversion Myth',
          whyTempting: 'None.',
          refutation: 'The Buddha is never claimed to have authored the Vedas in Pramāṇa philosophy.',
        },
      },
    },
    {
      id: 'pram-q048',
      number: 48,
      tier: 'Expert',
      subfield: 'svasamvedana-idealism',
      topic: 'Candrakīrti & Śāntideva’s Anti-Svasaṃvedana Attack',
      sourceAnchor: 'Candrakīrti, MA 6.72–78; Śāntideva, BCA 9.17–26',
      stem: 'How do Prāsaṅgika Mādhyamikas (Candrakīrti and Śāntideva) counter Dharmakīrti’s memory argument for svasaṃvedana?',
      options: [
        'They deny that human beings have any memories at all.',
        'They argue that remembering a past awareness does not require the awareness to have illuminated itself (which violates "a sword cannot cut itself"); like remembering you were bitten by a rat when the poison later surfaces, memory of having seen blue can be inferred from remembering blue itself.',
        'They endorse Nyāya’s eternal Ātman as the true locus of memory.',
        'They accept svasaṃvedana as ultimately real (*paramārthasat*) while rejecting perception.',
      ],
      correctIndex: 1,
      correctExplanation:
        'In BCA 9.24, Śāntideva offers the vivid "rat-bite poison" analogy: a hibernating bear or sleeping person bitten by a rat doesn’t notice the bite at the time, yet infers it later when the venom erupts. Similarly, remembering "blue" lets us infer "I saw blue" without *svasaṃvedana*!',
      teachingTakeaway:
        'The Dignāga–Dharmakīrti lamp vs. the Candrakīrti–Śāntideva sword/rat-bite is one of the greatest intra-Buddhist debates in Indian history.',
      distractorAnalysis: {
        0: {
          trapName: 'Memory-Denial Caricature',
          whyTempting: 'None.',
          refutation: 'Prāsaṅgikas accept conventional memory (*lokaprasiddha*).',
        },
        2: {
          trapName: 'Ātman Concession Trap',
          whyTempting: 'None.',
          refutation: 'Madhyamaka fiercely refutes eternal Ātman.',
        },
        3: {
          trapName: 'Svasaṃvedana Inversion',
          whyTempting: 'Śāntarakṣita accepts *svasaṃvedana* conventionally.',
          refutation: 'Candrakīrti and Śāntideva reject *svasaṃvedana* even conventionally!',
        },
      },
    },
    {
      id: 'pram-q049',
      number: 49,
      tier: 'Expert',
      subfield: 'late-navya-pramana',
      topic: 'Mokṣākaragupta’s Tarkabhāṣā on Yogipratyakṣa',
      sourceAnchor: 'Mokṣākaragupta, Tarkabhāṣā; Dharmakīrti, NB 1.11 & PV Pratyakṣa 281–286',
      stem: 'How do Dharmakīrti and Mokṣākaragupta explain the mechanism by which yogic perception (yogipratyakṣa) becomes non-conceptual and direct rather than remaining mere conceptual meditation?',
      options: [
        'Through sustained, intense meditative cultivation (bhāvanāprakarṣaparyanta) on a true reality like the Four Noble Truths or momentariness, conceptual vividness crosses a threshold into direct, crystal-clear non-conceptual presentation, like a lover’s hyper-vivid vision.',
        'Through ingesting Vedic soma juice to awaken ancestral memories.',
        'Through abandoning all prior inferential learning and staring blankly at physical pots.',
        'Because yogis acquire a sixth physical eyeball on the forehead.',
      ],
      correctIndex: 0,
      correctExplanation:
        'NB 1.11 and PV *Pratyakṣa* 281–286 trace a three-stage progression: (1) understanding via scripture (*śrutamayī*), (2) rational inferential certainty (*cintāmayī*), and (3) repeated meditative cultivation (*bhāvanāmayī*) reaching its culmination (*prakarṣaparyanta*), where the object shines *sphuṭābha* (vividly and non-conceptually)—illustrated by Dharmakīrti’s famous analogy of an obsessed lover vividly seeing the beloved as if right before their eyes, except grounded in reality rather than delusion!',
      teachingTakeaway:
        'In Buddhist epistemology, logic (*cintā*) prepares the map; *bhāvanā* transforms inferential understanding into non-conceptual direct sight (*yogipratyakṣa*).',
      distractorAnalysis: {
        1: {
          trapName: 'Vedic Soma Distractor',
          whyTempting: 'Historical Vedic practice.',
          refutation: 'Completely foreign to Buddhist *pramāṇa* psychology.',
        },
        2: {
          trapName: 'Anti-Rational Quietism Trap',
          whyTempting: 'Sounds like naive anti-intellectual meditation.',
          refutation: 'Dharmakīrti explicitly emphasizes that *yogipratyakṣa* culminates meditation on truths previously ascertained via *pramāṇa* (*bhūtārthabhāvanā*).',
        },
        3: {
          trapName: 'Literal Anatomy Trap',
          whyTempting: 'Echoes symbolic "third eye" motifs.',
          refutation: '*Yogipratyakṣa* is a mental transformation (*bhāvanābala*), not an anatomical organ.',
        },
      },
    },
    {
      id: 'pram-q050',
      number: 50,
      tier: 'Expert',
      subfield: 'dharmakirti-causal-realism',
      topic: 'Why Permanent Space & Universals Cannot Ground Inference',
      sourceAnchor: 'Dharmakīrti, Pramāṇavārttika Svārthānumāna & Pramāṇasiddhi',
      stem: 'According to Dharmakīrti, why can neither eternal space (ākāśa) nor eternal universals serve as real relational glue (sambandha) in causal or inferential reasoning?',
      options: [
        'Because a "relation" (sambandha) requires either causal dependence (tadutpatti) or non-dual essential identity (tādātmya); two permanent, non-dependent entities cannot enter into an auxiliary relation without needing an infinite regress of secondary relations (like Vaiśeṣika samavāya).',
        'Because eternal space is invisible and therefore cannot be written into Sanskrit syllogisms.',
        'Because Dharmakīrti accepts Vaiśeṣika samavāya as the sole real relation.',
        'Because only liquid elements can enter into logical relations.',
      ],
      correctIndex: 0,
      correctExplanation:
        'In his *Sambandhaparīkṣā* (Examination of Relations), Dharmakīrti argues that real relations as third entities (like Vaiśeṣika inherence *samavāya*) generate an infinite regress (what relates the relation to its relata?) and fail *arthakriyā*. Only conceptual designations resting on *tadutpatti* or *tādātmya* survive.',
      teachingTakeaway:
        'Dharmakīrti’s *Sambandhaparīkṣā* anticipates F. H. Bradley’s relation-regress by more than a millennium!',
      distractorAnalysis: {
        1: {
          trapName: 'Perceptual-Nominalist Oversimplification',
          whyTempting: 'Space is indeed imperceptible.',
          refutation: 'The core argument in *Sambandhaparīkṣā* is structural dependence and regress, not mere invisibility.',
        },
        2: {
          trapName: 'Vaiśeṣika Conflation Trap',
          whyTempting: 'Uses technical term *samavāya*.',
          refutation: '*Samavāya* is Dharmakīrti’s prime target, never his doctrine.',
        },
        3: {
          trapName: 'Elemental Nonsense',
          whyTempting: 'None.',
          refutation: 'Completely unrelated to logical relations.',
        },
      },
    },
  ],
};

export default pramanaEpistemologySuite;
