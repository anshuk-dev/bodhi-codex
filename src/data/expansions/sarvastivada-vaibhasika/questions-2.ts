import type { ExamQuestion } from '../../../types/philosophy.ts';

export const questionsPart2: ExamQuestion[] = [
  {
    id: 'sv-q151',
    number: 151,
    tier: 'Basic',
    subfield: 'causation-epistemology',
    topic: 'Listing the Six Vaibhāṣika Causes',
    sourceAnchor: 'Abhidharmakośabhāṣya II.49',
    stem: 'Which list accurately names the six causes (ṣaḍ-hetu) of the Sarvāstivāda–Vaibhāṣika causal system?',
    options: [
      'Avidyā, saṃskāra, vijñāna, nāmarūpa, ṣaḍāyatana, sparśa',
      'Kāraṇa-hetu, sahabhū-hetu, sabhāga-hetu, saṃprayuktaka-hetu, sarvatraga-hetu, vipāka-hetu',
      'Hetu-pratyaya, samanantara-pratyaya, ālambana-pratyaya, adhipati-pratyaya, kāraṇa, phala',
      'Jāti, sthiti, jarā, anityatā, prāpti, aprāpti',
    ],
    correctIndex: 1,
    correctExplanation:
      'AKBh II.49 enumerates the six hetus: kāraṇa (efficient/non-obstructing), sahabhū (simultaneous), sabhāga (homogeneous), saṃprayuktaka (associated mental), sarvatraga (universal defilement), and vipāka (retributive maturation).',
    teachingTakeaway:
      'Learn the six hetus alongside the four pratyayas and five phalas as a unified 6–4–5 causal architecture.',
    distractorAnalysis: {
      0: {
        trapName: 'Nidāna Substitution',
        whyTempting: 'First six links of twelvefold dependent origination.',
        refutation: 'Those are nidānas of bhavacakra, not the six Abhidharma hetus.',
      },
      2: {
        trapName: 'Pratyaya Mashup',
        whyTempting: 'Mixes the four conditions with generic causal terms.',
        refutation: 'Hetu, samanantara, ālambana, and adhipati are the four pratyayas.',
      },
      3: {
        trapName: 'Viprayukta Substitution',
        whyTempting: 'Six conditioning forces.',
        refutation: 'Those are six of the 14 cittaviprayukta-saṃskāras.',
      },
    },
  },
  {
    id: 'sv-q152',
    number: 152,
    tier: 'Intermediate',
    subfield: 'causation-epistemology',
    topic: 'Ekaphala vs. Anyonyaphala in Sahabhū-hetu',
    sourceAnchor: 'Abhidharmakośabhāṣya II.50–51',
    stem: 'In Abhidharmakośabhāṣya II.50–51, what two structural subtypes of simultaneous causation (sahabhū-hetu) does Vaibhāṣika distinguish?',
    options: [
      'Reciprocal co-arising causes (anyonyaphala, where A and B mutually cause each other, like the 4 elements or citta and caittas) and non-reciprocal joint causes converging on a common single fruit (ekaphala, such as secondary anulakṣaṇas with the primary dharma)',
      'Past sahabhū-hetu and future sahabhū-hetu',
      'Wholesome-only sahabhū and unconditioned sahabhū',
      'Physical-only sahabhū and linguistic sahabhū',
    ],
    correctIndex: 0,
    correctExplanation:
      'AKBh II.50–51 makes a crucial precision: some sahabhū-hetus are mutually reciprocal (anyonyaphala—like the 4 great elements or citta + caittas), whereas the four secondary anulakṣaṇas (jātijāti, etc.) act synchronously on their single primary lakṣaṇa yet are NOT reciprocally caused by all 8 items equally (ekaphala nuance, sharing one common result with the primary dharma without mutual symmetry toward the dharma itself).',
    teachingTakeaway:
      'Every anyonyaphala is sahabhū-hetu, yet not every ekaphala group is fully reciprocal between every pair!',
    distractorAnalysis: {
      1: {
        trapName: 'Diachronic Error',
        whyTempting: 'Three times.',
        refutation: 'Sahabhū-hetu is strictly synchronous (same kṣaṇa).',
      },
      2: {
        trapName: 'Unconditioned Contradiction',
        whyTempting: 'Asaṃskṛtas exist always.',
        refutation: 'Unconditioned dharmas never act as sahabhū-hetu.',
      },
      3: {
        trapName: 'Category Exclusion',
        whyTempting: 'Matter and language.',
        refutation: 'Sahabhū-hetu applies across physical, mental, and viprayukta dharmas.',
      },
    },
  },
  {
    id: 'sv-q153',
    number: 153,
    tier: 'Advanced',
    subfield: 'causation-epistemology',
    topic: 'Directionality of Sabhāga-hetu in Path Stages',
    sourceAnchor: 'Abhidharmakośabhāṣya II.52',
    stem: 'In Vaibhāṣika’s rules for homogeneous cause (sabhāga-hetu) across spiritual grades (inferior, middling, superior), which causal transition is FORBIDDEN?',
    options: [
      'An inferior/weaker wholesome meditation acting as sabhāga-hetu for a superior/stronger wholesome meditation',
      'A superior/higher-grade supramundane path-dharma acting as sabhāga-hetu for an inferior/lower-grade path-dharma (e.g., Arhatship-path acting as sabhāga-hetu for Stream-Entry path)',
      'An equal-grade wholesome dharma acting as sabhāga-hetu for an equal-grade future dharma',
      'Anāsrava dharmas acting as sabhāga-hetu across different meditative bhūmis',
    ],
    correctIndex: 1,
    correctExplanation:
      'AKBh II.52 lays down an asymmetric cultivation rule: for wholesome and anāsrava path-dharmas, equal or weaker past causes can nourish equal or superior future effects (practice builds upward!), yet a superior stage (e.g., Arhat-knowledge) CANNOT serve as sabhāga-hetu for an inferior stage (such as Stream-Entry path)!',
    teachingTakeaway:
      'Notice the spiritual logic: effort grows from weak to strong (never downhill via sabhāga-hetu for path stages), and pure anāsrava dharmas cross bhūmi borders!',
    distractorAnalysis: {
      0: {
        trapName: 'Upward Growth Denial',
        whyTempting: 'Might expect strict equality only.',
        refutation: 'AKBh II.52 explicitly affirms that weaker practice acts as sabhāga-hetu for stronger subsequent practice.',
      },
      2: {
        trapName: 'Equality Denial',
        whyTempting: 'None.',
        refutation: 'Equal-to-equal is the textbook case of sabhāga-hetu.',
      },
      3: {
        trapName: 'Bhūmi-Boundary Overgeneralization',
        whyTempting: 'Mundane sabhāga-hetu IS strictly confined within one bhūmi!',
        refutation: 'AKBh II.52 specifically exempts outflow-free (anāsrava) dharmas from bhūmi-restriction because they belong to no realm.',
      },
    },
  },
  {
    id: 'sv-q154',
    number: 154,
    tier: 'Intermediate',
    subfield: 'causation-epistemology',
    topic: 'Condition Count Matrix (AKBh II.64)',
    sourceAnchor: 'Abhidharmakośabhāṣya II.64',
    stem: 'According to Abhidharmakośabhāṣya II.64, how many of the four conditions (pratyayas) are required to produce (a) citta and caittas, (b) the two mind-stopping samāpattis, (c) physical rūpa and other viprayuktas, and (d) the three asaṃskṛtas?',
    options: [
      '4, 4, 4, and 1',
      '4, 3, 2, and 0',
      '3, 2, 1, and 0',
      '4, 2, 3, and 0',
    ],
    correctIndex: 1,
    correctExplanation:
      'AKBh II.64 gives the famous descending ladder 4–3–2–0: citta/caittas arise from all 4 pratyayas; asaṃjñi- and nirodha-samāpatti arise from 3 (hetu, samanantara [the preceding entering mind!], and adhipati—lacking ālambana because they are acittaka!); rūpa and other viprayuktas arise from 2 (hetu and adhipati); and asaṃskṛtas arise from 0 conditions.',
    teachingTakeaway:
      'Memorize 4–3–2–0! The hidden jewel here is why the two samāpattis still have *samanantara-pratyaya* (3 conditions) even though they lack consciousness: the mind entering the samāpatti directly conditions the samāpatti via samanantara-pratyaya!',
    distractorAnalysis: {
      0: {
        trapName: 'Unconditioned Production Trap',
        whyTempting: 'Path attains Nirvāṇa.',
        refutation: 'Asaṃskṛtas are never *produced* by any pratyaya (0).',
      },
      2: {
        trapName: 'Under-counting Trap',
        whyTempting: 'Underestimates mental or material conditions.',
        refutation: 'Citta uses all 4 pratyayas; rūpa uses 2 (hetu + adhipati).',
      },
      3: {
        trapName: 'Samāpatti/Rūpa Swap',
        whyTempting: 'Since samāpattis are viprayuktas, one expects them to match other viprayuktas (2).',
        refutation: 'AKBh II.64 singles out the two samāpattis specifically for having 3 pratyayas (adding samanantara from the entering mind!).',
      },
    },
  },
  {
    id: 'sv-q155',
    number: 155,
    tier: 'Advanced',
    subfield: 'causation-epistemology',
    topic: 'The Eleven Universal Defilements of Sarvatraga-hetu',
    sourceAnchor: 'Abhidharmakośabhāṣya II.54, V.12',
    stem: 'Why are the 11 universal anuśayas of sarvatraga-hetu drawn exclusively from those abandoned by seeing Suffering (7) and Origin (4)—omitting Cessation and Path?',
    options: [
      'Because wrong views and doubts regarding Suffering and Origin pervade and corrupt all five defilement-groups of one’s own realm/bondage, whereas views directly rejecting Cessation or Path pertain narrowly to transcendent paths without seeding ordinary mundane attachment',
      'Because there are no defilements abandoned by seeing Cessation or Path',
      'Because Suffering and Origin are unconditioned',
      'Because only 11 mental factors exist in Vaibhāṣika',
    ],
    correctIndex: 0,
    correctExplanation:
      'AKBh V.12 explains that the 7 anuśayas under duḥkha-darśana-heya (all 5 dṛṣṭis + vicikitsā + avidyā) and 4 under samudaya-darśana-heya (mithyādṛṣṭi, dṛṣṭiparāmarśa, vicikitsā, avidyā)—totaling 11—take ordinary conditioned cyclic existence (the personal realm-dharmas) as their object and thus infect all five abandonment-categories in that bhūmi, whereas nirodha/mārga-heya views target the unconditioned/path directly.',
    teachingTakeaway:
      '7 (Suffering) + 4 (Origin) = 11 Sarvatraga-anuśayas; 9 of them even extend their object-scope across higher realms (sarvatragālambana)!',
    distractorAnalysis: {
      1: {
        trapName: 'Missing Path Categories',
        whyTempting: 'None.',
        refutation: 'Both Cessation and Path have specific darśana-heya anuśayas (just not sarvatraga ones).',
      },
      2: {
        trapName: 'Noble Truth Confusion',
        whyTempting: 'Cessation IS unconditioned.',
        refutation: 'Suffering and Origin are conditioned sāsrava truths.',
      },
      3: {
        trapName: 'Count Confusion',
        whyTempting: '11 = rūpas.',
        refutation: 'There are 46 caittas.',
      },
    },
  },
  {
    id: 'sv-q156',
    number: 156,
    tier: 'Basic',
    subfield: 'causation-epistemology',
    topic: 'Sense Organs Operating With Contact vs. Without Contact',
    sourceAnchor: 'Abhidharmakośabhāṣya I.43',
    stem: 'In Vaibhāṣika sensory physics (AKBh I.43), which sense faculties operate WITHOUT direct physical contact (aprāpyakāri) with their objects, and which operate WITH proximity/contact (prāpyakāri)?',
    options: [
      'All five physical senses require physical collision with their objects',
      'Eye, ear, and mind apprehend objects at a distance without physical contact (aprāpyakāri), whereas nose, tongue, and body require immediate proximity/contact (prāpyakāri)',
      'Only the ear operates at a distance; the eye must physically touch the sun',
      'None of the senses contact external objects at all',
    ],
    correctIndex: 1,
    correctExplanation:
      'AKBh I.43 classifies eye (cakṣus), ear (śrotra), and mind (manas) as aprāpyakāri ("reaching without touching"—otherwise the eye could not see distant stars or walls through glass without touching them), whereas nose (ghrāṇa), tongue (jihvā), and body (kāya) are prāpyakāri (requiring immediate molecular proximity, though still non-touching at the atomic paramāṇu level!).',
    teachingTakeaway:
      'Notice the nested subtlety: at the macro/organ level, nose/tongue/body are prāpyakāri (adjacent); at the ultimate atomic level, paramāṇus still cluster without overlapping (asparśana)!',
    distractorAnalysis: {
      0: {
        trapName: 'Nyāya Extramission Error',
        whyTempting: 'Nyāya-Vaiśeṣika holds the eye sends out visual rays to touch distant objects (prāpyakāri)!',
        refutation: 'Vaibhāṣika explicitly rejects Nyāya ray-extramission, insisting the eye sees from afar without touching.',
      },
      2: {
        trapName: 'Eye-Touch Fallacy',
        whyTempting: 'Light enters the eye in modern optics.',
        refutation: 'Vaibhāṣika keeps both eye and ear aprāpyakāri.',
      },
      3: {
        trapName: 'Total Isolation Error',
        whyTempting: 'Paramāṇus don’t touch.',
        refutation: 'AKBh I.43 explicitly calls nose, tongue, and body prāpyakāri at the organ/aggregate level.',
      },
    },
  },
  {
    id: 'sv-q157',
    number: 157,
    tier: 'Intermediate',
    subfield: 'causation-epistemology',
    topic: 'What Is "Seven-Atom" Aṇu Geometry?',
    sourceAnchor: 'Abhidharmamahāvibhāṣā ch. 132; AKBh III.85',
    stem: 'In Vaibhāṣika metrological atomism (AKBh III.85), how is the first composite spatial molecule—an "aṇu"—constructed out of partless paramāṇus?',
    options: [
      'Two paramāṇus fused into one point',
      'Seven paramāṇus arranged as one central atom surrounded in the six cardinal directions (east, west, north, south, up, down) without touching',
      'Eight paramāṇus arranged in a flat circle',
      'Four paramāṇus corresponding to earth, water, fire, wind',
    ],
    correctIndex: 1,
    correctExplanation:
      'AKBh III.85 defines the ascending spatial scale starting from the partless paramāṇu: 7 paramāṇus (1 center + 6 surrounding directions) form 1 aṇu; 7 aṇus form 1 loharajas (iron-dust); 7 loharajas form 1 abrajas (water-dust), and so forth.',
    teachingTakeaway:
      'Remember both numbers without mixing them up: 8 = inseparable *quality-dravyas* inside one minimal saṃghāta-paramāṇu; 7 = spatial *paramāṇus* forming one aṇu molecule!',
    distractorAnalysis: {
      0: {
        trapName: 'Two-Atom Diad Trap',
        whyTempting: 'Vaiśeṣika famously combines 2 paramāṇus into a dvyaṇuka (dyad) and 3 dyads into a tryaṇuka (6 atoms)!',
        refutation: 'Vaibhāṣika uses a 7-atom (1+6) grouping, NOT Vaiśeṣika’s 2-atom dyad.',
      },
      2: {
        trapName: '8-Dravya Confusion',
        whyTempting: '8 is the famous kāma-dhātu minimal dravya count.',
        refutation: '8 is the count of co-located elemental/qualitative dravyas, whereas 7 is the spatial multiplicative factor for aṇu.',
      },
      3: {
        trapName: 'Element-Count Confusion',
        whyTempting: 'Four mahābhūtas.',
        refutation: 'Four elements are always accompanied by 4 sensible qualities in kāma-dhātu.',
      },
    },
  },
  {
    id: 'sv-q158',
    number: 158,
    tier: 'Advanced',
    subfield: 'causation-epistemology',
    topic: 'Minimal Molecule With Sense-Organs (9 or 10 Dravyas)',
    sourceAnchor: 'Abhidharmakośabhāṣya II.22',
    stem: 'In kāma-dhātu, an external silent rock has 8 inseparable material dravyas in its minimal cluster. How many dravyas compose a minimal cluster inside a living physical eyeball (containing both body-faculty and eye-faculty, silent)?',
    options: [
      '8 dravyas only',
      '10 dravyas (the base 8 + kāyendriya [body-faculty] + cakṣur-indriya [eye-faculty]; adding sound makes 11)',
      '12 dravyas including avijñapti',
      '2 dravyas only',
    ],
    correctIndex: 1,
    correctExplanation:
      'AKBh II.22 builds cleanly upward from the 8-dravya base (4 mahābhūtas + color, odor, taste, touch): living body-tissue adds kāyendriya (= 9 dravyas); the eye, ear, nose, or tongue organ always sits inside living body-tissue, so it adds kāyendriya PLUS that specific sense-faculty (= 10 dravyas; or 11 if sound is co-produced!).',
    teachingTakeaway:
      'Count cleanly: inert silent matter = 8; silent living skin = 9; silent eye/ear/nose/tongue = 10; with sound = +1 (9/10/11)!',
    distractorAnalysis: {
      0: {
        trapName: 'Inert-Matter Under-count',
        whyTempting: '8 is the headline number.',
        refutation: 'Eye-organ tissue includes living tactile kāyendriya and translucent cakṣur-indriya.',
      },
      2: {
        trapName: 'Avijñapti Inclusion Error',
        whyTempting: '11 rūpas total.',
        refutation: 'Avijñapti is not part of the spatial material molecule-count in AKBh II.22.',
      },
      3: {
        trapName: 'Dual-Faculty Error',
        whyTempting: 'Mentions two faculties.',
        refutation: 'Faculties never exist without the 8 base dravyas.',
      },
    },
  },
  {
    id: 'sv-q159',
    number: 159,
    tier: 'Expert',
    subfield: 'causation-epistemology',
    topic: 'Bhadanta vs. Vasumitra on Atomic Proximity',
    sourceAnchor: 'Abhidharmakośabhāṣya I.43',
    stem: 'When Vaibhāṣikas debate why a compound rock does not fall apart if its atoms never touch, what nuanced disagreement among Sarvāstivāda elders does Vasubandhu report in AKBh I.43?',
    options: [
      'Vasumitra denies atomic contact completely (lest aggregates shrink to one point or atoms have parts), whereas Bhadanta (Dharmatrāta) allows "contact" defined purely as gapless immediate adjacency (nirantaratva)—which Vasubandhu deems acceptable as compatible with partlessness',
      'Vasumitra says atoms overlap completely, whereas Bhadanta denies atoms exist',
      'Both agree atoms have six physical surfaces glued together by water',
      'Both agree atoms are mental illusions',
    ],
    correctIndex: 0,
    correctExplanation:
      'In AKBh I.43, Vasumitra holds strictly that atoms never touch at all (bound by vāyu-dhātu), whereas Bhadanta defines "contact" (sparśa) simply as "having nothing in between" (nirantaratva)—which Vasubandhu approves in the Kośa (before later refuting even gapless adjacency in the Viṃśatikā!).',
    teachingTakeaway:
      'Look at Vasubandhu’s trajectory: in AKBh I.43 he prefers Bhadanta’s gapless adjacency (nirantaratva) over Vasumitra’s non-contact; in Viṃśatikā 12–14 he refutes BOTH!',
    distractorAnalysis: {
      1: {
        trapName: 'Anti-Atomist Misattribution',
        whyTempting: 'Confuses early Sarvāstivāda with Yogācāra.',
        refutation: 'Both Vasumitra and Bhadanta are atomic realists.',
      },
      2: {
        trapName: 'Part-Concession Error',
        whyTempting: 'Water causes cohesion.',
        refutation: 'Admitting six distinct physical surfaces ruins partlessness.',
      },
      3: {
        trapName: 'Yogācāra Retrojection',
        whyTempting: 'Vasubandhu later argues this.',
        refutation: 'Neither Vasumitra nor Bhadanta was an idealist.',
      },
    },
  },
  {
    id: 'sv-q160',
    number: 160,
    tier: 'Intermediate',
    subfield: 'causation-epistemology',
    topic: 'Three Kinds of Pratyakṣa in Vaibhāṣika / Abhidharma',
    sourceAnchor: 'Abhidharmamahāvibhāṣā ch. 95; Nyāyānusāra ch. 4',
    stem: 'Before Dignāga restricted "pratyakṣa" strictly to non-conceptual sensation (kalpanāpoḍha), how did Vaibhāṣika–Abhidharma classify direct perception?',
    options: [
      'Solely as yogic intuition; ordinary sensory perception was deemed inference',
      'Including both non-conceptual sensory perception (indriya-pratyakṣa) and immediate mental/experiential apprehension (anubhava-pratyakṣa / buddhi-pratyakṣa, such as feeling pleasure or discerning truths), grounded in direct object presence',
      'Strictly as verbal testimony from the Āgamas',
      'Solely as svasaṃvedana self-cognition',
    ],
    correctIndex: 1,
    correctExplanation:
      'Prior to Dignāga’s radical revolution, Sarvāstivāda–Vaibhāṣika used pratyakṣa broadly for immediate vivid apprehension—spanning sensory direct perception (indriya-pratyakṣa), inner feeling experience (anubhava-pratyakṣa), and clear discriminative insight (buddhi-pratyakṣa)—without restricting perception strictly to concept-free sensation.',
    teachingTakeaway:
      'Never retroject Dignāga’s hyper-strict definition ("kalpanāpoḍha" = completely free of conceptualization) onto Vaibhāṣika pratyakṣa!',
    distractorAnalysis: {
      0: {
        trapName: 'Mystical Restriction Error',
        whyTempting: 'Yogic perception is real.',
        refutation: 'Vaibhāṣika is staunchly empirical about everyday sensory pratyakṣa.',
      },
      2: {
        trapName: 'Pramāṇa Collapse Error',
        whyTempting: 'Scripture is authoritative.',
        refutation: 'Śabda/āgama is distinct from direct pratyakṣa.',
      },
      3: {
        trapName: 'Dignāga Confusion',
        whyTempting: 'Svasaṃvedana is one of Dignāga’s four pratyakṣas.',
        refutation: 'Vaibhāṣika rejects svasaṃvedana altogether.',
      },
    },
  },
  {
    id: 'sv-q161',
    number: 161,
    tier: 'Basic',
    subfield: 'causation-epistemology',
    topic: 'Four Conditions: Ālambana-pratyaya Scope',
    sourceAnchor: 'Abhidharmakośabhāṣya II.62',
    stem: 'Which of the 75 dharmas can function as ālambana-pratyaya (cognitive object-condition) for mental consciousness (manovijñāna)?',
    options: [
      'Only present physical matter (rūpa)',
      'All 75 dharmas—conditioned and unconditioned, past, present, and future',
      'Only the 46 caittas',
      'Only unconditioned dharmas',
    ],
    correctIndex: 1,
    correctExplanation:
      'In AKBh II.62, ālambana-pratyaya equals all dharmas without exception ("sarve dharmā ālambana-pratyayaḥ")—the five sensory consciousnesses take present sensory rūpas as ālambana, while manovijñāna can take all 75 dharmas across past, present, future, and the unconditioned!',
    teachingTakeaway:
      'Notice the symmetry between the two widest conditions: kāraṇa-hetu (adhipati) = all dharmas other than X; ālambana-pratyaya = all dharmas (even past/future/asaṃskṛta, excluding only the same-moment self for Vaibhāṣika).',
    distractorAnalysis: {
      0: {
        trapName: 'Five-Sense Restriction',
        whyTempting: 'True for the 5 physical senses.',
        refutation: 'Manovijñāna cognizes non-material, past, future, and unconditioned dharmas.',
      },
      2: {
        trapName: 'Introspection Restriction',
        whyTempting: 'Mind knows feelings.',
        refutation: 'Manovijñāna knows matter, viprayuktas, and Nirvāṇa too.',
      },
      3: {
        trapName: 'Transcendental Restriction',
        whyTempting: 'Nirvāṇa is the supreme object.',
        refutation: 'Ordinary thoughts take conditioned dharmas as ālambana constantly.',
      },
    },
  },
  {
    id: 'sv-q162',
    number: 162,
    tier: 'Advanced',
    subfield: 'causation-epistemology',
    topic: 'Why Does Vaibhāṣika Reject "One Citta Knows Everything Including Itself"?',
    sourceAnchor: 'Abhidharmakośabhāṣya VII.18',
    stem: 'In Abhidharmakośabhāṣya VII.18, when a meditator contemplates "All dharmas are non-self" (sarvadharmā anātmānaḥ), what exact subset of reality is EXCLUDED from that single moment’s cognitive object (ālambana)?',
    options: [
      'Physical matter and unconditioned space',
      'That very moment’s consciousness itself, its co-arising mental factors (saṃprayuktas), and its co-arising marks (sahabhūs)—which must be known in a second subsequent mind-moment',
      'Past and future dharmas',
      'The practitioner’s own body',
    ],
    correctIndex: 1,
    correctExplanation:
      'AKBh VII.18 makes a famous precision: when the mind contemplates "all dharmas are non-self," that first moment cognizes all other dharmas in the universe EXCEPT itself, its co-arising caittas, and its co-arising lakṣaṇas (because a dharma cannot cognize itself or its simultaneous supports directly!). A second subsequent moment then cognizes the first moment, completing universal knowledge in two kṣaṇas.',
    teachingTakeaway:
      'Memorize this two-moment loophole: Moment 1 knows all-except-self-cluster; Moment 2 knows Moment 1-cluster—anti-reflexivity preserved!',
    distractorAnalysis: {
      0: {
        trapName: 'Matter Exclusion Error',
        whyTempting: 'Anātman often focuses on mind.',
        refutation: 'Sarvadharma-anātman explicitly includes rūpa and ākāśa.',
      },
      2: {
        trapName: 'Presentism Intrusion',
        whyTempting: 'Memory seems indirect.',
        refutation: 'Past and future dharmas ARE directly included in the first moment’s ālambana.',
      },
      3: {
        trapName: 'Body Exclusion Error',
        whyTempting: 'Near-eye blind spot analogy.',
        refutation: 'One’s own body is external to citta and fully included in Moment 1.',
      },
    },
  },
  {
    id: 'sv-q163',
    number: 163,
    tier: 'Intermediate',
    subfield: 'causation-epistemology',
    topic: 'Why Can Only Citta and Caittas Be Saṃprayuktaka-hetu?',
    sourceAnchor: 'Abhidharmakośabhāṣya II.53',
    stem: 'Why are the four great elements (earth, water, fire, wind) classified as sahabhū-hetu yet excluded from saṃprayuktaka-hetu?',
    options: [
      'Because the four great elements arise sequentially rather than simultaneously',
      'Because although the four elements arise at the same time and place, they lack consciousness/intentionality—so they cannot share the mental equalities of cognitive base (āśraya), object (ālambana), and cognitive aspect (ākāra)',
      'Because the four elements are unconditioned',
      'Because the four elements have different svabhāvas whereas citta and caittas share one svabhāva',
    ],
    correctIndex: 1,
    correctExplanation:
      'Saṃprayuktaka-hetu requires all five mental equalities (āśraya, ālambana, ākāra, kāla, dravya). Since physical matter lacks an ālambana (cognitive object) and ākāra (apprehension mode), the four mahābhūtas are strictly sahabhū-hetu without being saṃprayuktaka-hetu.',
    teachingTakeaway:
      'Rule of inclusion: Saṃprayuktaka-hetu ⊂ Sahabhū-hetu (mental intentional subset of simultaneous causation).',
    distractorAnalysis: {
      0: {
        trapName: 'Sequential Matter Error',
        whyTempting: 'Sautrāntika denies simultaneous causation.',
        refutation: 'Vaibhāṣika holds the 4 elements co-arise synchronously.',
      },
      2: {
        trapName: 'Asaṃskṛta Error',
        whyTempting: 'None.',
        refutation: 'The four elements are conditioned rūpa.',
      },
      3: {
        trapName: 'Svabhāva Misreading',
        whyTempting: 'Confuses dravya-samatā with svabhāva identity.',
        refutation: 'Citta and caittas ALSO have different svabhāvas!',
      },
    },
  },
  {
    id: 'sv-q164',
    number: 164,
    tier: 'Expert',
    subfield: 'causation-epistemology',
    topic: 'Do Unwholesome Dharmas Have Vipāka-hetu Toward Wholesome Fruits?',
    sourceAnchor: 'Abhidharmakośabhāṣya II.54b–55',
    stem: 'Can an unwholesome act (akuśala) ever act as vipāka-hetu for a pleasant bodily feeling, or can a wholesome act act as vipāka-hetu for a wholesome mental state?',
    options: [
      'Yes; wholesome deeds produce wholesome virtues as vipāka-phala',
      'No on both counts: unwholesome karma produces strictly undesirable/painful avyākṛta vipāka, wholesome karma produces desirable/pleasant avyākṛta vipāka, and wholesome-to-wholesome causal momentum belongs to sabhāga-hetu (niṣyanda-phala), NEVER vipāka-hetu',
      'Yes; because vipāka-hetu produces all five fruits',
      'No; because only anāsrava wisdom produces vipāka-phala',
    ],
    correctIndex: 1,
    correctExplanation:
      'Vaibhāṣika separates moral habit-continuity from karmic retribution cleanly: good producing further good (like compassion strengthening future compassion) is sabhāga-hetu → niṣyanda-phala; good producing pleasant birth/health/pleasant feeling (which are morally avyākṛta!) is vipāka-hetu → vipāka-phala. Unwholesome karma never yields pleasant vipāka.',
    teachingTakeaway:
      'Never confuse niṣyanda-phala ("virtue breeds virtue, vice breeds vice") with vipāka-phala ("virtue/vice breeds neutral pleasure/pain")!',
    distractorAnalysis: {
      0: {
        trapName: 'Sabhāga/Vipāka Conflation',
        whyTempting: 'Everyday language calls good habits "the fruit of practice."',
        refutation: 'In strict Abhidharma, virtue breeding virtue is niṣyanda-phala, not vipāka-phala.',
      },
      2: {
        trapName: 'Over-extension',
        whyTempting: 'None.',
        refutation: 'Each hetu maps to a specific phala.',
      },
      3: {
        trapName: 'Anāsrava Reversal',
        whyTempting: 'Anāsrava is highest good.',
        refutation: 'Anāsrava dharmas transcend cyclic rebirth and NEVER act as vipāka-hetu!',
      },
    },
  },
  {
    id: 'sv-q165',
    number: 165,
    tier: 'Intermediate',
    subfield: 'causation-epistemology',
    topic: 'Why Can External Mountains Never Be Vipāka-phala?',
    sourceAnchor: 'Abhidharmakośabhāṣya II.57, IV.85',
    stem: 'In Vaibhāṣika karmic cosmology, if sentient beings’ collective karma shapes the rise and fall of physical worlds (bhājanaloka), why are mountains, oceans, and fertile harvests classified as adhipati-phala rather than vipāka-phala?',
    options: [
      'Because external environments have zero relation to karma',
      'Because vipāka-phala is strictly confined to individual sentient continua (sattvākhya: body, senses, feeling, lifespan), whereas shared insentient environments are collective indirect results produced via kāraṇa-hetu / adhipati-pratyaya',
      'Because mountains are unconditioned ākāśa',
      'Because only non-Buddhists believe karma affects environments',
    ],
    correctIndex: 1,
    correctExplanation:
      'AKBh II.57 defines vipāka-phala strictly as avyākṛta and sattvākhya (belonging to an individual sentient being’s continuum). Shared physical worlds (bhājanaloka) are insentient (asattvākhya) and experienced collectively by many beings—hence they are adhipati-phala of collective kāraṇa-hetu, not personal vipāka-phala!',
    teachingTakeaway:
      'Every time someone calls natural disasters "vipāka," Vaibhāṣika precision steps in: environments are collective adhipati-phala, while only sentient organisms’ traits are vipāka-phala.',
    distractorAnalysis: {
      0: {
        trapName: 'A-karmic Misreading',
        whyTempting: 'Distinguishes world from body.',
        refutation: 'AKBh IV.1 explicitly says "karmajaṃ lokavaicitryam" (cosmic variety arises from karma)—specifically as adhipati-phala!',
      },
      2: {
        trapName: 'Asaṃskṛta Error',
        whyTempting: 'None.',
        refutation: 'Mountains are conditioned rūpa.',
      },
      3: {
        trapName: 'Cultural Disclaimer Fiction',
        whyTempting: 'None.',
        refutation: 'Buddhist cosmology strongly affirms karmic world-shaping via adhipati-phala.',
      },
    },
  },
  {
    id: 'sv-q166',
    number: 166,
    tier: 'Advanced',
    subfield: 'causation-epistemology',
    topic: 'Vasubandhu’s "Chewing Space" Critique of AKBh I.42',
    sourceAnchor: 'Abhidharmakośabhāṣya I.42',
    stem: 'In Abhidharmakośabhāṣya I.42, why does Vasubandhu compare the Vaibhāṣika vs. Vijñānavādin debate ("Does the eye see or does consciousness see?") to "chewing empty space" (khakhaṭāyamāna / ākāśa-carvaṇa)?',
    options: [
      'Because he believes neither eyes nor consciousness exist at all',
      'Because treating "the eye" or "consciousness" as a discrete agent performing the verb "sees" reifies a fictional subject behind mere dependent co-arising ("eye and form being present, visual consciousness arises")',
      'Because seeing happens exclusively through the ear-faculty',
      'Because he endorses Dharmatrāta’s view that prajñā sees',
    ],
    correctIndex: 1,
    correctExplanation:
      'In his famous Sautrāntika punchline at AKBh I.42, Vasubandhu dismantles both sides by citing the Buddha’s dictum: "Dependent on eye and visible form, eye-consciousness arises"—asking "Who sees?" is an empty grammatical trap assuming an independent agent behind a bare causal process.',
    teachingTakeaway:
      'AKBh I.42 is a masterclass in how Sautrāntika uses process-Buddhism to dissolve Vaibhāṣika faculty-reification.',
    distractorAnalysis: {
      0: {
        trapName: 'Nihilist Misreading',
        whyTempting: 'Emptiness sounds like non-existence.',
        refutation: 'Sautrāntika affirms present eye-organ, form, and visual consciousness.',
      },
      2: {
        trapName: 'Sensory Swap Nonsense',
        whyTempting: 'None.',
        refutation: 'Absurd.',
      },
      3: {
        trapName: 'Minority Endorsement Error',
        whyTempting: 'Ghoṣaka held eye-related prajñā sees.',
        refutation: 'Vasubandhu rejects ALL agent-attribution answers equally.',
      },
    },
  },
  {
    id: 'sv-q167',
    number: 167,
    tier: 'Intermediate',
    subfield: 'causation-epistemology',
    topic: 'Why Are Rūpa and Viprayuktas Excluded from Samanantara-pratyaya?',
    sourceAnchor: 'Abhidharmakośabhāṣya II.62',
    stem: 'Why does Vaibhāṣika restrict samanantara-pratyaya ("equal and immediately antecedent condition") solely to citta and caittas, excluding physical matter (rūpa) and viprayukta-saṃskāras?',
    options: [
      'Because physical matter has no temporal continuity',
      'Because "sama" ("equal") signifies single-stream, single-cluster symmetry where one mental cluster yields its unique slot to an equally single successor cluster (never two simultaneous cittas!), whereas multiple physical atoms or viprayuktas co-exist heterogeneously in parallel',
      'Because matter is unconditioned',
      'Because samanantara-pratyaya means "cognitive object"',
    ],
    correctIndex: 1,
    correctExplanation:
      'AKBh II.62 explains "sama" ("equal") and "anantara" ("uninterrupted"): in one continuum, strictly one citta-cluster yields directly to one successor citta-cluster without heterogeneous overlap or multiplicity. By contrast, physical rūpa arises simultaneously in chaotic unequal aggregates (one atom can become many or vanish alongside others), so rūpa has sabhāga-hetu, never samanantara-pratyaya.',
    teachingTakeaway:
      'Rūpa flows diachronically via sabhāga-hetu; mind flows diachronically via BOTH sabhāga-hetu AND samanantara-pratyaya!',
    distractorAnalysis: {
      0: {
        trapName: 'Matter Continuity Denial',
        whyTempting: 'Excludes matter from samanantara.',
        refutation: 'Matter has robust diachronic continuity via sabhāga-hetu.',
      },
      2: {
        trapName: 'Asaṃskṛta Error',
        whyTempting: 'None.',
        refutation: 'Matter is conditioned.',
      },
      3: {
        trapName: 'Ālambana Swap',
        whyTempting: 'Confuses the 4 conditions.',
        refutation: 'Cognitive object is ālambana-pratyaya.',
      },
    },
  },
  {
    id: 'sv-q168',
    number: 168,
    tier: 'Basic',
    subfield: 'causation-epistemology',
    topic: 'Matching the Five Phalas to the Six Hetus',
    sourceAnchor: 'Abhidharmakośabhāṣya II.55–57',
    stem: 'Which pairing of Vaibhāṣika cause (hetu) and fruit (phala) is completely accurate?',
    options: [
      'Vipāka-hetu → niṣyanda-phala; Sahabhū-hetu → adhipati-phala',
      'Sabhāga-hetu & sarvatraga-hetu → niṣyanda-phala; Sahabhū-hetu & saṃprayuktaka-hetu → puruṣakāra-phala; Kāraṇa-hetu → adhipati-phala; Vipāka-hetu → vipāka-phala',
      'Kāraṇa-hetu → visaṃyoga-phala; Sabhāga-hetu → vipāka-phala',
      'All six hetus produce visaṃyoga-phala equally',
    ],
    correctIndex: 1,
    correctExplanation:
      'AKBh II.55–57 gives the exact correspondence: kāraṇa → adhipati-phala; sahabhū & saṃprayuktaka → puruṣakāra-phala; sabhāga & sarvatraga → niṣyanda-phala; vipāka → vipāka-phala; while the 5th fruit, visaṃyoga-phala (pratisaṃkhyā-nirodha), is attained via the Noble Path rather than produced by the six hetus.',
    teachingTakeaway:
      'Master this 6-to-5 mapping grid—it summarizes an entire chapter of Abhidharma causality.',
    distractorAnalysis: {
      0: {
        trapName: 'Fruit Swap',
        whyTempting: 'Mixes terms.',
        refutation: 'Vipāka-hetu → vipāka-phala; sahabhū → puruṣakāra-phala.',
      },
      2: {
        trapName: 'Unconditioned Misattribution',
        whyTempting: 'Kāraṇa covers everything.',
        refutation: 'Visaṃyoga-phala is not produced as a conditioned fruit of kāraṇa-hetu.',
      },
      3: {
        trapName: 'Blanket Overgeneralization',
        whyTempting: 'None.',
        refutation: 'None of the six hetus *produces* visaṃyoga-phala.',
      },
    },
  },
  {
    id: 'sv-q169',
    number: 169,
    tier: 'Advanced',
    subfield: 'causation-epistemology',
    topic: 'Are Samanantara and Sabhāga Redundant for Mind?',
    sourceAnchor: 'Abhidharmakośabhāṣya II.52, II.62',
    stem: 'Since a moment of consciousness is conditioned by its preceding moment, what is the exact difference between saying Mind₁ causes Mind₂ as sabhāga-hetu versus as samanantara-pratyaya?',
    options: [
      'They are exact synonyms with no functional difference',
      'Sabhāga-hetu requires the SAME moral species (wholesome → wholesome) and can act across gaps of many moments, whereas samanantara-pratyaya requires strict immediacy (opening the mental slot) and crosses moral boundaries (a wholesome mind can act as samanantara-pratyaya for an unwholesome mind!)',
      'Sabhāga-hetu acts across realms, whereas samanantara-pratyaya never crosses realms',
      'Sabhāga-hetu applies only to unwholesome minds; samanantara applies only to Arhats',
    ],
    correctIndex: 1,
    correctExplanation:
      'Crisp contrast: (1) Moral species: sabhāga-hetu MUST match moral class (kuśala → kuśala), whereas samanantara-pratyaya allows a wholesome mind to immediately give way to an unwholesome or neutral mind! (2) Immediacy: samanantara must be the immediately prior citta (zero mental moments in between), whereas past sabhāga-hetus from years ago can condition present thoughts!',
    teachingTakeaway:
      'Two clean tests: Moral flip allowed? → Samanantara. Mental gap of 10 years allowed? → Sabhāga!',
    distractorAnalysis: {
      0: {
        trapName: 'Synonym Fallacy',
        whyTempting: 'Both describe Mind₁ → Mind₂.',
        refutation: 'They govern completely orthogonal constraints (moral likeness vs. immediate slot-succession).',
      },
      2: {
        trapName: 'Realm Rule Reversal',
        whyTempting: 'Upper-realm meditation.',
        refutation: 'At death/rebirth or meditative entry, a kāma-dhātu mind CAN act as samanantara-pratyaya for a rūpa-dhātu dhyāna mind, whereas mundane sabhāga-hetu stays within one bhūmi!',
      },
      3: {
        trapName: 'Moral Restriction Error',
        whyTempting: 'None.',
        refutation: 'Both operate across wholesome, unwholesome, and neutral states.',
      },
    },
  },
  {
    id: 'sv-q170',
    number: 170,
    tier: 'Expert',
    subfield: 'causation-epistemology',
    topic: 'Why Does the First Moment of Pure Path (Duḥkhe Dharmajñāna-kṣānti) Have NO Sabhāga-hetu?',
    sourceAnchor: 'Abhidharmakośabhāṣya II.52, VI.26',
    stem: 'Which crucial meditative mind-moment in the Vaibhāṣika path arises with samanantara-pratyaya (from mundane meditative insight) yet has ZERO prior sabhāga-hetu?',
    options: [
      'A baby’s first visual perception of color',
      'The very first supramundane outflow-free moment of the Path of Seeing (duḥkhe dharmajñāna-kṣānti), because no prior anāsrava dharma existed in the practitioner’s beginningless saṃsāra to serve as its homogeneous cause',
      'The final dying mind of an Arhat',
      'The entry into dreamless sleep',
    ],
    correctIndex: 1,
    correctExplanation:
      'AKBh II.52 & VI.26 spotlight a dramatic soteriological exception: when a practitioner first enters the Path of Seeing (duḥkhe dharmajñāna-kṣānti), that initial outflow-free (anāsrava) wisdom has NO prior anāsrava dharma in her stream—so it arises from mundane laukikāgradharma as samanantara-pratyaya and adhipati-pratyaya, with ZERO sabhāga-hetu! (Compare: the Arhat’s final mind HAS prior sabhāga-hetu, yet lacks any *subsequent* samanantara-effect).',
    teachingTakeaway:
      'Bookends of the Noble Path: First anāsrava moment = no prior sabhāga-hetu; Last Arhat moment = no subsequent samanantara-effect!',
    distractorAnalysis: {
      0: {
        trapName: 'Beginningless Saṃsāra Error',
        whyTempting: 'First baby moment in this life.',
        refutation: 'The baby’s mind had prior neutral/defiled minds in previous lives as sabhāga-hetu.',
      },
      2: {
        trapName: 'Opposite-Bookend Swap',
        whyTempting: 'Arhat’s final mind IS a famous exception!',
        refutation: 'The Arhat’s final mind lacks *posterior* samanantara-effect, whereas it HAS ample prior sabhāga-hetus.',
      },
      3: {
        trapName: 'Sleep Confusion',
        whyTempting: 'None.',
        refutation: 'Sleep minds have abundant prior neutral sabhāga-hetus.',
      },
    },
  },
  {
    id: 'sv-q171',
    number: 171,
    tier: 'Intermediate',
    subfield: 'causation-epistemology',
    topic: 'How Does Vaibhāṣika Refute Īśvara (Creator God) or Singular Cause?',
    sourceAnchor: 'Abhidharmakośabhāṣya II.64d',
    stem: 'In Abhidharmakośabhāṣya II.64d, what decisive logical argument do Vaibhāṣikas deploy to prove that the universe cannot arise from a single eternal cause such as Īśvara (God) or Prakṛti?',
    options: [
      'Because an eternal unchanging single cause would either produce all effects simultaneously at once (rendering temporal succession impossible) or else depend on auxiliary conditions—contradicting its claim to be the sole self-sufficient cause',
      'Because Īśvara is classified as the 14th viprayukta-saṃskāra',
      'Because only ākāśa creates physical bodies',
      'Because eternal causes cannot exist in Kaśmīra',
    ],
    correctIndex: 0,
    correctExplanation:
      'AKBh II.64d deploys the classic anti-single-cause dilemma: things clearly arise successively (seed → sprout → leaf), not all at once; if an eternal unitary God were sufficient alone, all things would arise simultaneously forever; if God waits on auxiliary causes (like karma or time), then God is neither sole cause nor independent!',
    teachingTakeaway:
      'Notice the deep philosophical consistency: Vaibhāṣika argues against single eternal causes using the exact principle ("a constant unchanging cause cannot produce changing sequential effects alone") that Sautrāntika and Madhyamaka later turn against Vaibhāṣika svabhāva!',
    distractorAnalysis: {
      1: {
        trapName: 'Category Nonsense',
        whyTempting: 'None.',
        refutation: 'God is completely rejected by Vaibhāṣika.',
      },
      2: {
        trapName: 'Ākāśa Agency Error',
        whyTempting: 'Ākāśa is eternal.',
        refutation: 'Ākāśa creates nothing; it merely does not obstruct.',
      },
      3: {
        trapName: 'Geographical Joke',
        whyTempting: 'None.',
        refutation: 'Pure logical argument applicable everywhere.',
      },
    },
  },
  {
    id: 'sv-q172',
    number: 172,
    tier: 'Basic',
    subfield: 'causation-epistemology',
    topic: 'Why Are Conditioned Dharmas Never Born From One Cause Alone?',
    sourceAnchor: 'Abhidharmakośabhāṣya II.64',
    stem: 'In Vaibhāṣika causation, can any conditioned dharma ever arise from a single solitary cause (eka-hetu) without cooperating conditions?',
    options: [
      'Yes; mental consciousness arises from manas alone without an object',
      'No; no dharma arises from a single cause—every conditioned dharma requires a multiplicity of converging hetus and pratyayas (at minimum hetu-pratyaya and adhipati-pratyaya, plus sahabhū/samanantara/ālambana where applicable)',
      'Yes; physical atoms arise without conditions',
      'Only unwholesome thoughts arise from one cause',
    ],
    correctIndex: 1,
    correctExplanation:
      'AKBh II.64 states categorically: "na hi kiṃcid ekasmāt"—nothing whatsoever arises from one single cause alone! Even the simplest physical rūpa requires simultaneous 4 elements + 4 qualities (sahabhū-hetu), prior moment (sabhāga-hetu), and universal non-obstruction (kāraṇa-hetu / adhipati-pratyaya).',
    teachingTakeaway:
      'Relational multiplicity (sāmagrī) is mandatory in Vaibhāṣika causation.',
    distractorAnalysis: {
      0: {
        trapName: 'Single-Condition Error',
        whyTempting: 'Mental wandering feels autonomous.',
        refutation: 'Every vijñāna requires at least manas/āśraya AND ālambana plus all 4 pratyayas.',
      },
      2: {
        trapName: 'Atom Independence Error',
        whyTempting: 'Paramāṇus are ultimate.',
        refutation: 'Paramāṇus always co-arise in 8-dravya dependent clusters.',
      },
      3: {
        trapName: 'Moral Exception Fiction',
        whyTempting: 'None.',
        refutation: 'Unwholesome thoughts require all 4 pratyayas.',
      },
    },
  },
  {
    id: 'sv-q173',
    number: 173,
    tier: 'Advanced',
    subfield: 'causation-epistemology',
    topic: 'Why Can Citta Not Be Produced Without Sahabhū-hetu?',
    sourceAnchor: 'Abhidharmakośabhāṣya II.50–51, II.34',
    stem: 'Could a bare moment of consciousness (citta) ever arise alone completely devoid of accompanying mental factors (caittas), or vice versa?',
    options: [
      'Yes; during deep samādhi citta persists alone without feeling or contact',
      'No; citta and its co-arising caittas (at minimum the 10 universal mahābhūmikas) are mutually bound by sahabhū-hetu and saṃprayuktaka-hetu—neither can ever arise without the other',
      'Yes; feeling (vedanā) arises first, and citta arises one moment later',
      'Only in the formless realm does citta travel without caittas',
    ],
    correctIndex: 1,
    correctExplanation:
      'Vaibhāṣika strictly enforces co-arising mental holism: in every conscious moment across all three realms, citta and at least the 10 mahābhūmika caittas arise together as reciprocal sahabhū-hetu and saṃprayuktaka-hetu. Even in nirodha-samāpatti, when caittas stop, citta stops too!',
    teachingTakeaway:
      'Citta never travels naked—whenever consciousness is present, at least 10 caittas stand with it.',
    distractorAnalysis: {
      0: {
        trapName: 'Pure-Consciousness Myth',
        whyTempting: 'Non-dual traditions speak of bare awareness without thoughts.',
        refutation: 'In Vaibhāṣika, even the highest meditative mind has vedanā, saṃjñā, cetanā, samādhi, prajñā, etc.',
      },
      2: {
        trapName: 'Sequential Caitta Error',
        whyTempting: 'Dependent origination lists saṃskāra → vijñāna → sparśa → vedanā.',
        refutation: 'In Abhidharma moment-analysis, sparśa and vedanā arise simultaneously with vijñāna.',
      },
      3: {
        trapName: 'Ārūpya Exemption Error',
        whyTempting: 'Ārūpya drops rūpa.',
        refutation: 'Ārūpya drops rūpa only, retaining citta + caittas + viprayuktas.',
      },
    },
  },
  {
    id: 'sv-q174',
    number: 174,
    tier: 'Intermediate',
    subfield: 'causation-epistemology',
    topic: 'Why Does Sound (Śabda) Not Always Occur in Every Molecule?',
    sourceAnchor: 'Abhidharmakośabhāṣya II.22',
    stem: 'In the kāma-dhātu minimal physical molecule formula (AKBh II.22), why is sound (śabda) counted as an optional 9th/10th/11th factor rather than part of the invariant 8-dravya core?',
    options: [
      'Because sound is a mental factor rather than rūpa',
      'Because unlike color, odor, taste, and tangibility—which are permanently present in every kāma-dhātu material body—sound arises only intermittently when elements collide or vocalize (a silent stone lacks śabda)',
      'Because sound is an unconditioned dharma',
      'Because sound exists only in the formless realm',
    ],
    correctIndex: 1,
    correctExplanation:
      'AKBh II.22 distinguishes the 4 invariant sensible qualities (avinirbhāga: varṇa, gandha, rasa, spraṣṭavya) from śabda (sound), which arises contingently only when primary mahābhūtas strike or vibrate audibly—so a silent stone has 8 dravyas, whereas a ringing bell has 9!',
    teachingTakeaway:
      'A silent rock = 8 dravyas; a ringing rock = 9 dravyas; silent living body-tissue = 9; ringing/speaking living body-tissue = 10; speaking eye/ear-tissue = 11!',
    distractorAnalysis: {
      0: {
        trapName: 'Category Error',
        whyTempting: 'Words are viprayukta.',
        refutation: 'Acoustic sound (śabda) is strictly physical rūpa.',
      },
      2: {
        trapName: 'Mīmāṃsā Error',
        whyTempting: 'Vedic eternal sound.',
        refutation: 'Sound is impermanent conditioned rūpa.',
      },
      3: {
        trapName: 'Realm Inversion',
        whyTempting: 'None.',
        refutation: 'Ārūpya-dhātu has zero sound (zero rūpa).',
      },
    },
  },
  {
    id: 'sv-q175',
    number: 175,
    tier: 'Expert',
    subfield: 'causation-epistemology',
    topic: 'Can Past Karma Cause Present External Weather via Vipāka?',
    sourceAnchor: 'Abhidharmakośabhāṣya II.54b–57',
    stem: 'In Vaibhāṣika causal taxonomy, why must any karma-produced feature of a sentient being’s body that is *pleasant or painful* (or its life-span and organs) be distinguished from the *moral* acts the being performs in this life?',
    options: [
      'Because present moral choices (kuśala/akuśala) are never themselves vipāka-phala (since vipāka-phala is strictly avyākṛta!), though they can be encouraged by prior moral tendencies via sabhāga-hetu (niṣyanda-phala)',
      'Because present moral choices are unconditioned',
      'Because vipāka-phala is always unwholesome',
      'Because external weather IS vipāka-phala whereas choices are adhipati-phala',
    ],
    correctIndex: 0,
    correctExplanation:
      'A vital anti-fatalist pillar of Vaibhāṣika ethics: present virtuous or vicious choices (cetanā) are NEVER compelled as vipāka-phala of past karma, because vipāka-phala is exclusively morally neutral (avyākṛta)! Past karma produces our sensory hardware and pleasure/pain sensitivity (vipāka), while present character inclines us via modifiable sabhāga-hetu (niṣyanda).',
    teachingTakeaway:
      'Because vipāka is strictly avyākṛta, past karma NEVER forces anyone to commit a present sin as vipāka—preserving moral responsibility!',
    distractorAnalysis: {
      1: {
        trapName: 'Asaṃskṛta Error',
        whyTempting: 'Free will sounds unconditioned.',
        refutation: 'Moral cetanā is conditioned by present objects and attention.',
      },
      2: {
        trapName: 'Moral Confusion',
        whyTempting: 'Suffering feels bad.',
        refutation: 'Suffering feeling (duḥkha-vedanā) is avyākṛta, never akuśala.',
      },
      3: {
        trapName: 'Inverted Assignment',
        whyTempting: 'Reverses both.',
        refutation: 'External weather is adhipati-phala; sentient organism is vipāka-phala.',
      },
    },
  },
  {
    id: 'sv-q176',
    number: 176,
    tier: 'Intermediate',
    subfield: 'causation-epistemology',
    topic: 'Why Are There Exactly Six Hetus and Four Pratyayas Historically?',
    sourceAnchor: 'Abhidharmamahāvibhāṣā ch. 16; Abhidharmakośabhāṣya II.49, II.61',
    stem: 'How do the four conditions (pratyayas)—explicitly attested in early Āgama/Abhidharma matrices—relate historically and structurally to the six causes (hetus) codified in the Jñānaprasthāna?',
    options: [
      'The six hetus replace the four pratyayas completely',
      'The four pratyayas articulate the broader sūtra-rooted conditional framework, while the six hetus dissect "hetu-pratyaya" (5 hetus) and "adhipati-pratyaya" (kāraṇa-hetu) into fine-grained simultaneous, homogeneous, universal-defilement, and karmic-maturation mechanisms',
      'The four pratyayas apply only to matter, while the six hetus apply only to mind',
      'The six hetus were borrowed unchanged from Theravāda’s 24 Paṭṭhāna paccayas',
    ],
    correctIndex: 1,
    correctExplanation:
      'Historically, the four pratyayas appear across early Abhidharma traditions (including Madhyamaka MMK ch. 1!), whereas the six-hetu taxonomy was systematically formulated in Sarvāstivāda (Jñānaprasthāna / Vijñānakāya / Mahāvibhāṣā) to unpack hetu-pratyaya (5 hetus) and adhipati-pratyaya (kāraṇa-hetu) in granular causal detail.',
    teachingTakeaway:
      'This explains why Nāgārjuna critiques the 4 pratyayas in MMK 1 while Sarvāstivādins themselves focus intensely on the 6 hetus.',
    distractorAnalysis: {
      0: {
        trapName: 'Replacement Myth',
        whyTempting: 'Both classify causes.',
        refutation: 'Vaibhāṣika retains and integrates both systems side by side in AKBh II.',
      },
      2: {
        trapName: 'Mind-Matter Split Error',
        whyTempting: 'None.',
        refutation: 'Both systems cover mind and matter.',
      },
      3: {
        trapName: 'Theravāda Borrowing Myth',
        whyTempting: 'Theravāda has 24 paccayas (which include sahajāta, aññamañña, vipāka, kamma, etc.).',
        refutation: 'Theravāda rejects the Vaibhāṣika six-hetu taxonomy (and vice versa), though both grew from shared Abhidharma soil.',
      },
    },
  },
  {
    id: 'sv-q177',
    number: 177,
    tier: 'Advanced',
    subfield: 'causation-epistemology',
    topic: 'Are the Two Eyes Seeing Simultaneously or One Eye at a Time?',
    sourceAnchor: 'Abhidharmakośabhāṣya I.42–43',
    stem: 'In the Abhidharmakośabhāṣya I.42–43 analysis of binocular vision, why does Vaibhāṣika discuss whether one eye sees or both eyes see simultaneously?',
    options: [
      'To prove that two eye-consciousnesses arise simultaneously in the brain',
      'To defend the physical eye-faculty as the seer: both physical eye-faculties (sharing one single āśraya-base in one moment of single cakṣur-vijñāna) can cooperate to yield clearer vision (like opening two windows) without violating the "one citta per moment" rule',
      'To prove that blind people see via manas',
      'To reject the existence of visible shape',
    ],
    correctIndex: 1,
    correctExplanation:
      'An ingenious objection in AKBh I.43 asks: if opening both eyes gives clearer vision than one eye, wouldn’t two visual consciousnesses arise at once? Vaibhāṣika answers: there is still strictly ONE eye-consciousness (citta), supported synchronously by both physical eye-organs acting jointly as one unified āśraya!',
    teachingTakeaway:
      'One citta can sit on two cooperating physical eye-faculties synchronously—no dual consciousness needed!',
    distractorAnalysis: {
      0: {
        trapName: 'Dual-Citta Violation',
        whyTempting: 'Two eyes = two channels.',
        refutation: 'Vaibhāṣika strictly forbids two simultaneous cittas in one continuum.',
      },
      2: {
        trapName: 'Irrelevant Issue',
        whyTempting: 'None.',
        refutation: 'Debates normal binocular vision.',
      },
      3: {
        trapName: 'Nominalist Inversion',
        whyTempting: 'None.',
        refutation: 'Vaibhāṣika affirms real shape.',
      },
    },
  },
  {
    id: 'sv-q178',
    number: 178,
    tier: 'Intermediate',
    subfield: 'causation-epistemology',
    topic: 'Can One Eye-Consciousness Take Both Sound and Color Simultaneously?',
    sourceAnchor: 'Abhidharmakośabhāṣya I.17, II.34',
    stem: 'Can a single moment of consciousness in an ordinary person simultaneously apprehend a visual color (via cakṣur-indriya) and an audible sound (via śrotra-indriya)?',
    options: [
      'Yes; ordinary human perception blends sight and sound inside a single sense-moment',
      'No; in any single kṣaṇa, only ONE sense-consciousness (either eye or ear or mind, etc.) can arise, alternating so rapidly that everyday experience mistakes quick succession for simultaneity—while manovijñāna later integrates their remembered contents',
      'Yes, except during dreamless sleep',
      'Only if the person possesses prāpti of ākāśa',
    ],
    correctIndex: 1,
    correctExplanation:
      'Strict Vaibhāṣika psychology holds that because two cittas cannot coexist in one continuum (and a single sensory citta depends on one specific sense-organ āśraya), sight and sound alternate kṣaṇa by kṣaṇa—like a fast-spinning firebrand appearing as a continuous fiery circle!',
    teachingTakeaway:
      'Abhidharma explains apparent multi-sensory simultaneity via ultra-rapid alternation (firebrand illusion), never parallel sensory consciousnesses.',
    distractorAnalysis: {
      0: {
        trapName: 'Phenomenological Naive Realism',
        whyTempting: 'We feel like we see and hear at the exact same instant.',
        refutation: 'Abhidharma explicitly deconstructs that phenomenal impression as rapid alternation.',
      },
      2: {
        trapName: 'Sleep Non-Sequitur',
        whyTempting: 'None.',
        refutation: 'Even in waking life, only one citta arises per instant.',
      },
      3: {
        trapName: 'Prāpti Absurdity',
        whyTempting: 'None.',
        refutation: 'Ākāśa cannot have prāpti.',
      },
    },
  },
  {
    id: 'sv-q179',
    number: 179,
    tier: 'Expert',
    subfield: 'causation-epistemology',
    topic: 'Why Are Conditioned Dharmas Dependent on Six Causes Despite Having Svabhāva?',
    sourceAnchor: 'Abhidharmamahāvibhāṣā ch. 76; AKBh II.49–55',
    stem: 'In Sarvāstivāda causal theory, what precisely do the six causes (ṣaḍ-hetu) explain about a conditioned dharma if its svabhāva already exists in the future?',
    options: [
      'They create its svabhāva out of absolute nothingness',
      'They explain the assembly of conditions that activates its present kāritra (bringing it from future to present), determines which specific future dharma-tokens arise rather than remaining blocked, and shapes the structural coherence of its present manifestation',
      'They transform unconditioned dharmas into conditioned ones',
      'They serve solely as poetic labels with no real ontological referents',
    ],
    correctIndex: 1,
    correctExplanation:
      'Sarvāstivāda causation never creates svabhāva ex nihilo; rather, the six hetus and four pratyayas govern *transition into present kāritra* (utpatti in the temporal sense of functional activation), mutual structural support (sahabhū/saṃprayuktaka), and type-selection across the continuum (sabhāga/vipāka).',
    teachingTakeaway:
      'Causation in Sarvāstivāda = conditional activation of kāritra and structural pairing, NOT creation of essence ex nihilo.',
    distractorAnalysis: {
      0: {
        trapName: 'Asatkāryavāda Confusion',
        whyTempting: 'Normal view of causation.',
        refutation: 'Vaibhāṣika strictly rejects creation from nothingness (abhūtvā bhāva).',
      },
      2: {
        trapName: 'Asaṃskṛta Error',
        whyTempting: 'None.',
        refutation: 'Unconditioned dharmas never become conditioned.',
      },
      3: {
        trapName: 'Sautrāntika Reduction',
        whyTempting: 'Vasubandhu reduces many causal distinctions.',
        refutation: 'Vaibhāṣika treats the causal taxonomy as describing real dharma-relations.',
      },
    },
  },
  {
    id: 'sv-q180',
    number: 180,
    tier: 'Intermediate',
    subfield: 'causation-epistemology',
    topic: 'Can Mental Consciousness Know the Present Directly Without Lag?',
    sourceAnchor: 'Abhidharmakośabhāṣya I.17, IX; Nyāyānusāra ch. 4',
    stem: 'Given that manas is defined as the immediately preceding consciousness (anantarātītaṃ vijñānam), can manovijñāna ever directly cognize a present external rūpa?',
    options: [
      'No; manovijñāna can only cognize past and future dharmas',
      'Yes; while a sensory vijñāna (like eye-consciousness) grasps present external rūpa in Moment 1, manovijñāna arises in Moment 2 (supported by Moment 1 as manas) to cognize either that past object, present ongoing external objects (or present co-existing objects other than itself), past/future dharmas, or unconditioned dharmas',
      'No; external rūpa is completely unknowable by manovijñāna',
      'Yes; because manovijñāna is identical with the physical eyeball',
    ],
    correctIndex: 1,
    correctExplanation:
      'Manovijñāna has the broadest cognitive scope of all six consciousnesses: unlike the five physical senses (restricted to present sense-objects), manovijñāna can apprehend all 75 dharmas—present external matter, past/future objects, mental factors, viprayuktas, and unconditioned realities (excluding only itself and its same-moment mental cluster!).',
    teachingTakeaway:
      'Rule: 5 sense-vijñānas = present sensory rūpa only; manovijñāna = everything (except its own exact present moment-cluster)!',
    distractorAnalysis: {
      0: {
        trapName: 'Present-Exclusion Error',
        whyTempting: 'Manas is an immediately *past* mind.',
        refutation: 'Manas being past does not stop manovijñāna from taking a present dharma (such as another present person’s mind in telepathy or a present sound) as its ālambana!',
      },
      2: {
        trapName: 'Scope Underestimation',
        whyTempting: 'Splits mind and senses too rigidly.',
        refutation: 'AKBh I.48 affirms manovijñāna cognizes all 18 dhātus.',
      },
      3: {
        trapName: 'Materialism Error',
        whyTempting: 'None.',
        refutation: 'Manas is purely mental.',
      },
    },
  },
  {
    id: 'sv-q181',
    number: 181,
    tier: 'Basic',
    subfield: 'causation-epistemology',
    topic: 'Why Are There 11 Tangibles Inside Spraṣṭavya-āyatana?',
    sourceAnchor: 'Abhidharmakośabhāṣya I.10',
    stem: 'Which two groups compose the eleven tactile dharmas apprehended by the body-faculty (kāyendriya) in Vaibhāṣika physics?',
    options: [
      '4 great elements (earth, water, fire, wind) + 7 derived tangibles (smoothness, roughness, heaviness, lightness, cold, hunger, thirst)',
      '5 sense organs + 5 sense objects + avijñapti',
      '3 poisons + 8 noble path factors',
      '4 colors + 7 shapes',
    ],
    correctIndex: 0,
    correctExplanation:
      'AKBh I.10 lists the exact 11 tangible dharmas inside spraṣṭavya-āyatana: 4 primary mahābhūtas (earth, water, fire, wind) plus 7 upādāya tangibles (ślakṣṇatva, karkaśatva, gurutva, laghutva, śīta, jighatsā, pipāsā).',
    teachingTakeaway:
      'Note that all 11 tangibles are grouped into ONE single āyatana (spraṣṭavya) and ONE dharma-category in the 11-rūpa summary (specifically 5 sense objects = rūpa, śabda, gandha, rasa, spraṣṭavya)!',
    distractorAnalysis: {
      1: {
        trapName: '11-Rūpa-Total Confusion',
        whyTempting: '11 is ALSO the total number of rūpa types!',
        refutation: '5 organs + 5 objects + avijñapti = the 11 *rūpa categories*, whereas 4 elements + 7 derived = the 11 *tactiles* inside spraṣṭavya!',
      },
      2: {
        trapName: 'Soteriological Mashup',
        whyTempting: '3 + 8 = 11.',
        refutation: 'Purely mental/path categories, not tactile matter.',
      },
      3: {
        trapName: 'Visual Substitution',
        whyTempting: '4 + 7 = 11.',
        refutation: 'Colors and shapes belong to visual rūpa-āyatana.',
      },
    },
  },
  {
    id: 'sv-q182',
    number: 182,
    tier: 'Advanced',
    subfield: 'causation-epistemology',
    topic: 'Why Is Darkness (Andhakāra) Classified as Visible Rūpa?',
    sourceAnchor: 'Abhidharmakośabhāṣya I.10, I.28',
    stem: 'In Vaibhāṣika physics, is darkness (tamas / andhakāra) merely the logical absence of light, or is it a real physical color-dharma?',
    options: [
      'Merely a conceptual absence (abhāva) of photons, possessing zero dravya reality',
      'A real conditioned visible color-dharma (varṇa-rūpa) apprehended by the eye-faculty, whereas Sautrāntika treats darkness as mere absence of light',
      'An unconditioned dharma identical with ākāśa',
      'A mental factor (caitta) inside delusion',
    ],
    correctIndex: 1,
    correctExplanation:
      'Consistent with its hyper-realism against mere negative absences, Vaibhāṣika classifies darkness (tamas) alongside light (āloka), smoke, dust, and mist as real secondary colors (varṇa) inside visible rūpa-āyatana—arguing that we visibly see darkness at night, whereas we do not "see" non-existence! Sautrāntikas reject this, defining darkness merely as non-appearance of light.',
    teachingTakeaway:
      'Even darkness is a positive real color-dharma for Vaibhāṣikas—exemplifying their relentless allergy to causally active "absences" (abhāva)!',
    distractorAnalysis: {
      0: {
        trapName: 'Sautrāntika / Common-Sense Reduction',
        whyTempting: 'Scientifically, darkness is absence of light.',
        refutation: 'That is the Sautrāntika position, explicitly opposed by Vaibhāṣika realism.',
      },
      2: {
        trapName: 'Ākāśa Conflation',
        whyTempting: 'Ākāśa-dhātu involves light and darkness.',
        refutation: 'Ākāśa-dhātu (cavity) is conditioned visible rūpa, NOT unconditioned ākāśa.',
      },
      3: {
        trapName: 'Metaphorical Error',
        whyTempting: 'Ignorance is called darkness.',
        refutation: 'Physical night-darkness is literal rūpa-āyatana.',
      },
    },
  },
  {
    id: 'sv-q183',
    number: 183,
    tier: 'Intermediate',
    subfield: 'causation-epistemology',
    topic: 'Why Does Sautrāntika Representationalism Follow From Rejecting Sahabhū-hetu?',
    sourceAnchor: 'Abhidharmakośabhāṣya I.42, IX; Tattvasaṅgraha / Pramāṇa parallels',
    stem: 'What logical chain explains why rejecting Vaibhāṣika’s simultaneous causation (sahabhū-hetu) pushes Sautrāntikas toward representationalism (sākāra-jñāna)?',
    options: [
      'If a cause must strictly precede its effect, then the external object at t₁ must already have perished when sensory consciousness arises at t₂—so consciousness at t₂ cannot directly perceive the vanished external object, and can only apprehend a present mental likeness (ākāra) left behind',
      'Because Sautrāntikas believe external objects never exist at all',
      'Because Sautrāntikas believe consciousness travels backward in time',
      'Because Sautrāntikas treat ākāra as an unconditioned viprayukta',
    ],
    correctIndex: 0,
    correctExplanation:
      'Under strict momentariness PLUS strict sequential causality (cause at t₁ → effect at t₂), by the time eye-consciousness arises at t₂, the external blue patch at t₁ is dead and non-existent! Therefore, what consciousness actually presents at t₂ must be an internal mental aspect/representation (ākāra) resembling the vanished cause.',
    teachingTakeaway:
      'See the architectural inevitability: Vaibhāṣika saves direct perception ONLY by keeping sahabhū-hetu; Sautrāntika sacrifices direct perception because it demands cause-before-effect!',
    distractorAnalysis: {
      1: {
        trapName: 'Yogācāra Conflation',
        whyTempting: 'Later Vasubandhu rejects external objects.',
        refutation: 'Sautrāntika affirms external objects as inferred causes (bāhyārthānumeyavāda).',
      },
      2: {
        trapName: 'Time-Travel Fiction',
        whyTempting: 'None.',
        refutation: 'Pure distractor.',
      },
      3: {
        trapName: 'Category Error',
        whyTempting: 'None.',
        refutation: 'Sautrāntika rejects viprayuktas entirely.',
      },
    },
  },
  {
    id: 'sv-q184',
    number: 184,
    tier: 'Expert',
    subfield: 'causation-epistemology',
    topic: 'Is Kāraṇa-hetu Identical to Adhipati-pratyaya in Every Respect?',
    sourceAnchor: 'Abhidharmakośabhāṣya II.50, II.61–62',
    stem: 'How do Vaibhāṣika manuals compare kāraṇa-hetu (one of the 6 hetus) and adhipati-pratyaya (one of the 4 pratyayas)?',
    options: [
      'They have completely disjoint referents with zero overlap',
      'They are co-extensive in referent ("svato ’nye"—every dharma other than the effect itself), distinguished perspectivally by whether they are analyzed inside the six-cause taxonomy (yielding adhipati-phala) or the four-condition taxonomy',
      'Adhipati-pratyaya applies only to mental dharmas, while kāraṇa-hetu applies only to matter',
      'Kāraṇa-hetu includes the effect itself, while adhipati-pratyaya excludes it',
    ],
    correctIndex: 1,
    correctExplanation:
      'AKBh II.61–62 equates kāraṇa-hetu and adhipati-pratyaya extensionally: both encompass all dharmas other than the effect itself (both active helpers and passive non-obstructors) and both correlate with adhipati-phala, viewed through the hetu-lens versus the pratyaya-lens.',
    teachingTakeaway:
      'Clean equivalence: 5 hetus = hetu-pratyaya; 1 kāraṇa-hetu = adhipati-pratyaya.',
    distractorAnalysis: {
      0: {
        trapName: 'False Dichotomy',
        whyTempting: 'Two different names.',
        refutation: 'AKBh explicitly identifies adhipati-pratyaya with kāraṇa-hetu.',
      },
      2: {
        trapName: 'Scope Error',
        whyTempting: 'Samanantara is mental-only.',
        refutation: 'Both kāraṇa and adhipati cover all conditioned and unconditioned dharmas.',
      },
      3: {
        trapName: 'Self-Causation Error',
        whyTempting: 'None.',
        refutation: 'Neither allows self-causation ("svato ’nye").',
      },
    },
  },
  {
    id: 'sv-q185',
    number: 185,
    tier: 'Intermediate',
    subfield: 'causation-epistemology',
    topic: 'Sautrāntika Objection to Passive Kāraṇa-hetu',
    sourceAnchor: 'Abhidharmakośabhāṣya II.50a',
    stem: 'How does Vasubandhu (as Sautrāntika) mock the Vaibhāṣika inclusion of passive non-obstructors (like distant Mount Sumeru or unconditioned ākāśa) inside kāraṇa-hetu?',
    options: [
      'By praising passive non-obstruction as the deepest truth of Buddhism',
      'By asking how something that contributes zero causal energy—and whose removal makes no difference—can meaningfully be called a "cause" (hetu) of everything in the cosmos',
      'By claiming Mount Sumeru is actually a vipāka-hetu',
      'By arguing only wholesome deeds are non-obstructive',
    ],
    correctIndex: 1,
    correctExplanation:
      'In AKBh II.50a, Sautrāntika objects that calling everything that merely fails to block X a "cause" of X trivializes causality (making even a distant barren rock a "cause" of my headache)—whereas Vaibhāṣika defends passive kāraṇa-hetu by arguing that if the cosmos turned totally solid with no room, X could not arise.',
    teachingTakeaway:
      'This clash contrasts counterfactually tight causal relevance (Sautrāntika) against holistic non-obstruction conditions (Vaibhāṣika).',
    distractorAnalysis: {
      0: {
        trapName: 'Tone Reversal',
        whyTempting: 'None.',
        refutation: 'Vasubandhu critiques passive kāraṇa-hetu.',
      },
      2: {
        trapName: 'Category Error',
        whyTempting: 'None.',
        refutation: 'Sumeru is collective adhipati-phala, never vipāka-hetu.',
      },
      3: {
        trapName: 'Moral Confusion',
        whyTempting: 'None.',
        refutation: 'Non-obstruction is morally neutral.',
      },
    },
  },
  {
    id: 'sv-q186',
    number: 186,
    tier: 'Advanced',
    subfield: 'causation-epistemology',
    topic: 'Are Past Dharmas Capable of Serving as Sahabhū-hetu?',
    sourceAnchor: 'Abhidharmakośabhāṣya II.50–51',
    stem: 'Which of the six causes (ṣaḍ-hetu) operate STRICTLY in the present (same kṣaṇa), and which can operate diachronically from past to present/future?',
    options: [
      'All six hetus operate simultaneously in the same kṣaṇa',
      'Sahabhū-hetu and saṃprayuktaka-hetu operate strictly simultaneously (present-with-present); sabhāga, sarvatraga, and vipāka operate strictly diachronically (past/present cause → later effect); kāraṇa-hetu covers both synchronous, diachronic, and timeless relations',
      'Vipāka-hetu is simultaneous, while sahabhū-hetu is diachronic',
      'Only kāraṇa-hetu operates in the present',
    ],
    correctIndex: 1,
    correctExplanation:
      'AKBh II.50–55 maps the temporal profiles cleanly: sahabhū & saṃprayuktaka = synchronous (same kṣaṇa); sabhāga, sarvatraga, & vipāka = strictly sequential (cause earlier than effect—note sabhāga and sarvatraga can be past/present → later, while vipāka is always bhinnakāla); kāraṇa = universal across simultaneous, sequential, and unconditioned items.',
    teachingTakeaway:
      'Temporal map of the 6 hetus: 2 synchronous (sahabhū, saṃprayuktaka) + 3 diachronic (sabhāga, sarvatraga, vipāka) + 1 omni-temporal (kāraṇa)!',
    distractorAnalysis: {
      0: {
        trapName: 'All-Simultaneous Error',
        whyTempting: 'None.',
        refutation: 'Vipāka-hetu is explicitly defined as bhinnakāla (different time from its fruit).',
      },
      2: {
        trapName: 'Direct Inversion',
        whyTempting: 'Swaps terms.',
        refutation: 'Exact opposite of AKBh II.50–55.',
      },
      3: {
        trapName: 'Under-inclusion',
        whyTempting: 'None.',
        refutation: 'Sahabhū and saṃprayuktaka are defined by present simultaneity.',
      },
    },
  },
  {
    id: 'sv-q187',
    number: 187,
    tier: 'Intermediate',
    subfield: 'causation-epistemology',
    topic: 'How Does Vaibhāṣika Explain the Speed of Karma (Niyata vs. Aniyata)?',
    sourceAnchor: 'Abhidharmakośabhāṣya IV.49–54',
    stem: 'In Vaibhāṣika karmic timing (AKBh IV.50), what are the three temporal schedules for determinate karma (niyata-karma) to ripen into vipāka-phala?',
    options: [
      'Instantaneous simultaneous ripening only',
      'Ripening in this very life (dṛṣṭadharmavedanīya), ripening in the very next rebirth (upapadyavedanīya), or ripening in any subsequent later rebirth (aparaparyāyavedanīya)',
      'Ripening only after entering Nirvāṇa',
      'Ripening exclusively in the formless realm',
    ],
    correctIndex: 1,
    correctExplanation:
      'AKBh IV.50 classifies determinate karmic ripening temporally into three schedules: present-life (dṛṣṭadharmavedanīya), next-life (upapadyavedanīya, such as the five ānantarya heinous crimes), and subsequent-lives (aparaparyāyavedanīya)—alongside indeterminate/unspecified timing (aniyata).',
    teachingTakeaway:
      'Notice the fourth possible category (aniyata): karma not fixed in ripening or timing, which can potentially be outrun or mitigated before ripening—whereas ānantarya sins are fixed for the very next birth!',
    distractorAnalysis: {
      0: {
        trapName: 'Simultaneous Vipāka Error',
        whyTempting: 'Sahabhū is simultaneous.',
        refutation: 'Vipāka-hetu NEVER ripens simultaneously in the exact same kṣaṇa as the deed (even dṛṣṭadharmavedanīya ripens at a *later* moment in this life).',
      },
      2: {
        trapName: 'Post-Nirvāṇa Absurdity',
        whyTempting: 'None.',
        refutation: 'Parinirvāṇa terminates all future rebirth and vipāka.',
      },
      3: {
        trapName: 'Ārūpya Restriction',
        whyTempting: 'None.',
        refutation: 'Applies across all three realms.',
      },
    },
  },
  {
    id: 'sv-q188',
    number: 188,
    tier: 'Advanced',
    subfield: 'causation-epistemology',
    topic: 'Can an Arhat Still Experience Physical Pain as Vipāka?',
    sourceAnchor: 'Abhidharmakośabhāṣya IV.54, VI.58',
    stem: 'Once an Arhat permanently severs all defilements and attains liberation while alive (sopadhiśeṣa-nirvāṇa), why can the Arhat still experience bodily pain (such as Maudgalyāyana’s beating or the Buddha’s backache)?',
    options: [
      'Because Arhats still retain unwholesome mental aversion (pratigha)',
      'Because past karma’s vipāka-phala (bodily organism and physical painful sensation) continues ripening across the remaining bodily skandhas (upadhi) until death, even though mental suffering/craving (daurmanasya/kleśa) is wholly extinguished',
      'Because Arhats lack jīvitendriya',
      'Because physical pain is unconditioned',
    ],
    correctIndex: 1,
    correctExplanation:
      'An Arhat has extinguished all present kleśa-prāptis, so no new rebirth-projecting karma is created and no mental grief (daurmanasya) arises. Yet the current bodily organism itself IS residual vipāka-phala of past deeds—leaving physical painful bodily feelings (kāyikī duḥkha-vedanā, which are morally avyākṛta!) possible until parinirvāṇa.',
    teachingTakeaway:
      'Remember the two arrows: bodily duḥkha-vedanā (avyākṛta vipāka) continues in living Arhats; mental daurmanasya-vedanā (connected to aversion) is gone forever.',
    distractorAnalysis: {
      0: {
        trapName: 'Kleśa-Persistence Error',
        whyTempting: 'Pain feels aversive.',
        refutation: 'Arhats have zero pratigha/aversion.',
      },
      2: {
        trapName: 'Life-Force Error',
        whyTempting: 'None.',
        refutation: 'Living Arhats retain jīvitendriya until death.',
      },
      3: {
        trapName: 'Asaṃskṛta Error',
        whyTempting: 'None.',
        refutation: 'Pain is conditioned vedanā.',
      },
    },
  },
  {
    id: 'sv-q189',
    number: 189,
    tier: 'Expert',
    subfield: 'causation-epistemology',
    topic: 'What Is "Prāpti-hetu" vs. "Utpatti-hetu" for Nirvāṇa?',
    sourceAnchor: 'Abhidharmakośabhāṣya II.55, VI',
    stem: 'In Vaibhāṣika causal logic, if the Noble Eightfold Path does NOT cause pratisaṃkhyā-nirodha via utpatti-hetu (productive causation), what precise causal role does the Path play relative to Nirvāṇa?',
    options: [
      'Zero role; Nirvāṇa happens randomly without path cultivation',
      'It acts as prāpti-hetu (obtaining/realizing cause): the Path causes the conditioned prāpti of pratisaṃkhyā-nirodha to arise in the practitioner’s continuum, without producing the unconditioned Nirvāṇa itself',
      'It acts as vipāka-hetu producing Nirvāṇa as a neutral rebirth',
      'It acts as sahabhū-hetu making Nirvāṇa momentary',
    ],
    correctIndex: 1,
    correctExplanation:
      'Vaibhāṣika solves the "conditioned path → unconditioned fruit" paradox by splitting production (utpatti) from realization/acquisition (prāpti): the Path produces *prāpti* of pratisaṃkhyā-nirodha (making visaṃyoga-phala belong to the yogi), while pratisaṃkhyā-nirodha itself remains eternal and unproduced.',
    teachingTakeaway:
      'Think of discovering an eternal mathematical theorem: your study causes your *acquisition/discovery* of the truth, not the truth’s timeless validity.',
    distractorAnalysis: {
      0: {
        trapName: 'Quietist Fatalism',
        whyTempting: 'If Nirvāṇa is uncaused, why meditate?',
        refutation: 'Without cultivating the path, you never generate prāpti of Nirvāṇa!',
      },
      2: {
        trapName: 'Vipāka Misclassification',
        whyTempting: 'Path produces fruit.',
        refutation: 'Anāsrava path never acts as vipāka-hetu, and Nirvāṇa is visaṃyoga-phala, never vipāka-phala.',
      },
      3: {
        trapName: 'Conditioned Collapse',
        whyTempting: 'Path and attainment occur together.',
        refutation: 'Unconditioned dharmas cannot be sahabhū-hetu.',
      },
    },
  },
  {
    id: 'sv-q190',
    number: 190,
    tier: 'Intermediate',
    subfield: 'causation-epistemology',
    topic: 'Are the Four Great Elements Separable in Reality?',
    sourceAnchor: 'Abhidharmakośabhāṣya II.22, I.12',
    stem: 'In Vaibhāṣika physics, can you ever isolate pure "earth-element" (solidity) completely devoid of water, fire, and wind inside a physical rock or drop of liquid?',
    options: [
      'Yes; pure earth-atoms exist wholly alone inside diamonds',
      'No; all four mahābhūtas are invariably co-present (avinirbhāga) in every material cluster—what makes water feel fluid or fire feel hot is the predominance (utkarṣa) of one element over the other three, not the absence of the others',
      'Yes; fire can exist without earth or wind',
      'No; because all four elements are merely mental concepts',
    ],
    correctIndex: 1,
    correctExplanation:
      'Every physical cluster contains all four mahābhūtas bound by sahabhū-hetu: even roaring fire contains subtle earth (resistance), water (cohesion), and wind (motion), and liquid water contains subtle earth (supporting boats) and fire (variable temperature)—differentiated solely by elemental intensity/predominance (utkarṣa).',
    teachingTakeaway:
      'Elemental composition in Abhidharma is always *all-four-together-by-predominance*, never pure single-element isolation!',
    distractorAnalysis: {
      0: {
        trapName: 'Vaiśeṣika Pure-Atom Error',
        whyTempting: 'Nyāya-Vaiśeṣika posits pure isolated earth-atoms.',
        refutation: 'Vaibhāṣika explicitly rejects isolated single-element atoms (AKBh II.22).',
      },
      2: {
        trapName: 'Single-Element Flame Error',
        whyTempting: 'Fire seems pure energy.',
        refutation: 'Even flame has all four mahābhūtas.',
      },
      3: {
        trapName: 'Idealism Error',
        whyTempting: 'None.',
        refutation: 'The four elements are physical dravyas.',
      },
    },
  },
  {
    id: 'sv-q191',
    number: 191,
    tier: 'Intermediate',
    subfield: 'causation-epistemology',
    topic: 'Fivefold Causes Within Hetu-pratyaya',
    sourceAnchor: 'Abhidharmakośabhāṣya II.61',
    stem: 'Which five of the six Vaibhāṣika hetus together constitute "hetu-pratyaya" (the first of the four conditions)?',
    options: [
      'Kāraṇa, sahabhū, sabhāga, saṃprayuktaka, sarvatraga (excluding vipāka)',
      'Sahabhū, sabhāga, saṃprayuktaka, sarvatraga, and vipāka (excluding kāraṇa-hetu)',
      'Kāraṇa, vipāka, jāti, sthiti, jarā',
      'Samanantara, ālambana, adhipati, sabhāga, vipāka',
    ],
    correctIndex: 1,
    correctExplanation:
      'AKBh II.61 explicitly states: five hetus (sahabhū, sabhāga, saṃprayuktaka, sarvatraga, and vipāka) constitute hetu-pratyaya, while the remaining one—kāraṇa-hetu—equals adhipati-pratyaya.',
    teachingTakeaway:
      'Formula: 6 Hetus = 5 (Hetu-pratyaya) + 1 Kāraṇa (Adhipati-pratyaya).',
    distractorAnalysis: {
      0: {
        trapName: 'Wrong Exclusion',
        whyTempting: 'Vipāka feels delayed/special.',
        refutation: 'Vipāka-hetu IS part of hetu-pratyaya; kāraṇa-hetu is the one separated out as adhipati-pratyaya.',
      },
      2: {
        trapName: 'Lakṣaṇa Mashup',
        whyTempting: 'Jāti/sthiti/jarā are causal marks.',
        refutation: 'They are viprayukta-saṃskāras, not among the 6 hetus.',
      },
      3: {
        trapName: 'Pratyaya Mashup',
        whyTempting: 'Mixes pratyayas and hetus.',
        refutation: 'Samanantara and ālambana are pratyayas, not hetus.',
      },
    },
  },
  {
    id: 'sv-q192',
    number: 192,
    tier: 'Advanced',
    subfield: 'causation-epistemology',
    topic: 'How Long Does One Kṣaṇa Last?',
    sourceAnchor: 'Abhidharmakośabhāṣya III.85–86; Mahāvibhāṣā ch. 136',
    stem: 'In Abhidharmakośabhāṣya III.85–86, how does Vaibhāṣika cosmology conceptualize the duration of a single "kṣaṇa" (moment)?',
    options: [
      'Roughly one human heartbeat (about one second)',
      'The irreducible minimal temporal atom—the shortest conceivable interval required for a dharma to arise and exercise kāritra (traditionally reckoned as 1/64th or 1/65th of a finger-snap, or 120 kṣaṇas per tatkṣaṇa)',
      'One full day and night',
      'An unconditioned timeless eternity',
    ],
    correctIndex: 1,
    correctExplanation:
      'AKBh III.85–86 defines kṣaṇa as the temporal atom matching the spatial paramāṇu: 120 kṣaṇas = 1 tatkṣaṇa, 60 tatkṣaṇas = 1 lava (and in the Mahāvibhāṣā ch. 136, roughly 64/65 kṣaṇas pass during a vigorous finger-snap, achāṭāsaṅghāta)—or conceptually, the single indivisible instant of one dharma’s kāritra.',
    teachingTakeaway:
      'Paramāṇu (minimal spatial unit) : kṣaṇa (minimal temporal unit) : vyañjana/akṣara (minimal linguistic unit) — the three foundational minima of Vaibhāṣika analysis (AKBh III.85)!',
    distractorAnalysis: {
      0: {
        trapName: 'Macro-Duration Error',
        whyTempting: 'A second feels brief.',
        refutation: 'Abhidharma kṣaṇas are orders of magnitude faster than heartbeats.',
      },
      2: {
        trapName: 'Ahorātra Confusion',
        whyTempting: 'One of the larger temporal units in AKBh III.86.',
        refutation: 'An ahorātra (day-and-night) contains millions of kṣaṇas.',
      },
      3: {
        trapName: 'Asaṃskṛta Error',
        whyTempting: 'None.',
        refutation: 'Kṣaṇa measures conditioned transience.',
      },
    },
  },
  {
    id: 'sv-q193',
    number: 193,
    tier: 'Expert',
    subfield: 'causation-epistemology',
    topic: 'The Three Antas (Paramāṇu, Kṣaṇa, Akṣara)',
    sourceAnchor: 'Abhidharmakośabhāṣya III.85c–d',
    stem: 'Which triad of minimal indivisible units ("three limits" / anta) does Abhidharmakośabhāṣya III.85 align across matter, time, and language?',
    options: [
      'Rūpa, vedanā, vijñāna',
      'Paramāṇu (smallest unit of matter), akṣara/vyañjana (smallest unit of language), and kṣaṇa (smallest unit of time)',
      'Ākāśa, pratisaṃkhyā-nirodha, apratisaṃkhyā-nirodha',
      'Kāma, rūpa, ārūpya',
    ],
    correctIndex: 1,
    correctExplanation:
      'AKBh III.85c–d explicitly pairs the three minima of reality: "paramāṇvakṣarakṣaṇāḥ rūpanāmādhvaparyantāḥ"—the ultimate lower bounds of matter (paramāṇu), names/language (akṣara/vyañjana), and time-periods (kṣaṇa).',
    teachingTakeaway:
      'This single verse captures the entire granular architectural spirit of Vaibhāṣika realism: atomized space, atomized time, atomized phonology.',
    distractorAnalysis: {
      0: {
        trapName: 'Skandha Subset',
        whyTempting: 'Fundamental psychological categories.',
        refutation: 'Not the three lower-bound minima.',
      },
      2: {
        trapName: 'Asaṃskṛta Triad',
        whyTempting: 'Three unconditioned realities.',
        refutation: 'They have no size or minimal duration.',
      },
      3: {
        trapName: 'Cosmological Triad',
        whyTempting: 'Three realms.',
        refutation: 'Macro-realms, not indivisible minima.',
      },
    },
  },
  {
    id: 'sv-q194',
    number: 194,
    tier: 'Intermediate',
    subfield: 'causation-epistemology',
    topic: 'Why Can One Dharma Never Be Kāraṇa-hetu of Itself?',
    sourceAnchor: 'Abhidharmakośabhāṣya II.50a',
    stem: 'Why does the Vaibhāṣika definition of kāraṇa-hetu explicitly specify "svato ’nye" ("all dharmas OTHER than itself")?',
    options: [
      'To prevent self-causation (svata utpatti), since an entity cannot produce or fail to obstruct its own arising before it exists',
      'Because a dharma actually causes only itself',
      'Because past dharmas cannot be kāraṇa-hetu',
      'To exclude unconditioned dharmas from kāraṇa-hetu',
    ],
    correctIndex: 0,
    correctExplanation:
      'Just as a knife cannot cut itself or a finger cannot touch its own tip, no dharma can act as its own cause ("svato ’nye"—excluding itself). Every conditioned dharma depends exclusively on other dharmas.',
    teachingTakeaway:
      'This exclusion of self-causation aligns Vaibhāṣika cleanly with the Buddha’s anti-svataḥ-utpatti stance later formalized in Nāgārjuna’s tetralemma (MMK 1.1).',
    distractorAnalysis: {
      1: {
        trapName: 'Sāṃkhya Reversal',
        whyTempting: 'Self-causation.',
        refutation: 'Buddhism uniformly rejects svata utpatti.',
      },
      2: {
        trapName: 'Temporal Exclusion Error',
        whyTempting: 'None.',
        refutation: 'Past, present, future, and unconditioned dharmas are all kāraṇa-hetu for X (excluding X itself).',
      },
      3: {
        trapName: 'Asaṃskṛta Exclusion Error',
        whyTempting: 'Asaṃskṛtas don’t produce effects via the other 5 hetus.',
        refutation: 'Asaṃskṛtas ARE included in kāraṇa-hetu (precisely as non-obstructing conditions)!',
      },
    },
  },
  {
    id: 'sv-q195',
    number: 195,
    tier: 'Advanced',
    subfield: 'causation-epistemology',
    topic: 'Difference Between Eye-Cognition and Auditory Cognition Speed',
    sourceAnchor: 'Abhidharmakośabhāṣya I.43',
    stem: 'In Vaibhāṣika physics, what striking difference exists between the eye and the ear regarding the *relative size* of their apprehended objects?',
    options: [
      'Both eye and ear can apprehend only objects vastly larger than the sense organ',
      'Eye, ear, and mind can apprehend objects larger than, equal to, or smaller than the physical sense organ (e.g., seeing Mt. Sumeru, hearing a faint whisper or huge thunder), whereas nose, tongue, and body apprehend ONLY aggregates equal in size/contact to the touched organ-area (samaviṣayagrāhi)',
      'Only the tongue apprehends objects larger than itself',
      'None of the five senses apprehend objects equal to their own size',
    ],
    correctIndex: 1,
    correctExplanation:
      'AKBh I.43 distinguishes the three distance-senses (aprāpyakāri: eye, ear, mind—capable of grasping things larger, equal, or smaller than the organ) from the three contact-senses (prāpyakāri: nose, tongue, body—which apprehend precisely the local molecular array matching the area in contact, samaviṣayagrāhi).',
    teachingTakeaway:
      'Distance senses = flexible scale; contact senses = exact local scale (samaviṣayagrāhi).',
    distractorAnalysis: {
      0: {
        trapName: 'Overgeneralization',
        whyTempting: 'Mountains are large.',
        refutation: 'The eye also sees tiny dust motes smaller than the pupil.',
      },
      2: {
        trapName: 'Organ Inversion',
        whyTempting: 'None.',
        refutation: 'The tongue only tastes molecules directly touching the taste-organ.',
      },
      3: {
        trapName: 'Negative Absurdity',
        whyTempting: 'None.',
        refutation: 'All five can grasp same-size portions.',
      },
    },
  },
  {
    id: 'sv-q196',
    number: 196,
    tier: 'Basic',
    subfield: 'samghabhadra-defense',
    topic: 'Saṃghabhadra’s Two Major Works',
    sourceAnchor: 'Nyāyānusāra (T 1562); Samayapradīpikā (T 1563)',
    stem: 'Which two monumental works authored by the 5th-century Kaśmīra master Saṃghabhadra survive in Xuanzang’s Chinese translations as the pinnacle of Neo-Vaibhāṣika defense?',
    options: [
      'Jñānaprasthāna and Prakaraṇapāda',
      'Abhidharmanyāyānusāra (T 1562) and Abhidharmasamayapradīpikā (T 1563)',
      'Abhidharmahṛdaya and Saṃyuktābhidharmahṛdaya',
      'Viṃśatikā and Triṃśikā',
    ],
    correctIndex: 1,
    correctExplanation:
      'Saṃghabhadra composed the 80-fascicle Abhidharmanyāyānusāra ("Conformance to Correct Reasoning," polemically dismantling Vasubandhu and Śrīlāta) and the 40-fascicle Abhidharmasamayapradīpikā ("Illuminator of True Doctrines," a positive constructive exposition)—both translated by Xuanzang.',
    teachingTakeaway:
      'Think of Nyāyānusāra as the fierce polemical brief, and Samayapradīpikā as the streamlined orthodox textbook.',
    distractorAnalysis: {
      0: {
        trapName: 'Canonical Era Swap',
        whyTempting: 'Both are Sarvāstivāda.',
        refutation: 'Those are early canonical Ṣaṭpāda treatises.',
      },
      2: {
        trapName: 'Hṛdaya Era Swap',
        whyTempting: 'Earlier digests.',
        refutation: 'Authored by Dharmaśrī and Dharmatrāta.',
      },
      3: {
        trapName: 'Yogācāra Swap',
        whyTempting: 'Famous Sanskrit treatises.',
        refutation: 'Authored by Vasubandhu.',
      },
    },
  },
  {
    id: 'sv-q197',
    number: 197,
    tier: 'Intermediate',
    subfield: 'samghabhadra-defense',
    topic: 'Why Did Saṃghabhadra Re-title His Treatise "Nyāyānusāra"?',
    sourceAnchor: 'Xuanzang, Datang Xiyuji; Paramārtha’s Biography of Vasubandhu',
    stem: 'According to Buddhist biographical tradition (Xuanzang and Paramārtha), how did Vasubandhu react upon reading Saṃghabhadra’s massive critique of the Abhidharmakośabhāṣya?',
    options: [
      'He burned the Nyāyānusāra and exiled Saṃghabhadra from Kaśmīra',
      'He declined an in-person debate (citing old age or strategy), acknowledged Saṃghabhadra’s brilliance, and remarked that the work’s deep conformity to Kaśmīra reasoning merited the title "Nyāyānusāra" ("Conformance to Reason") rather than its initial working title',
      'He immediately converted back to Vaibhāṣika orthodoxy and burned the Kośa',
      'He never heard of Saṃghabhadra because they lived 500 years apart',
    ],
    correctIndex: 1,
    correctExplanation:
      'According to Xuanzang’s Datang Xiyuji (though hagiographically stylized), Vasubandhu praised the sharpness of Saṃghabhadra’s arguments—calling it worthy of the name Nyāyānusāra ("Following Reason," replacing an earlier polemical title like "Slicing Hailstones / Kośa-refutation")—while avoiding a direct debate in Ayodhyā.',
    teachingTakeaway:
      'Whether literally historical or hagiographic, the story reflects the profound intellectual respect Saṃghabhadra’s defense commanded across Indian Buddhism.',
    distractorAnalysis: {
      0: {
        trapName: 'Hostile Fiction',
        whyTempting: 'Heated polemics.',
        refutation: 'Buddhist debate etiquette and Xuanzang’s account emphasize mutual scholarly awe.',
      },
      2: {
        trapName: 'Recantation Fiction',
        whyTempting: 'Would vindicate orthodoxy.',
        refutation: 'Vasubandhu never recanted his critique of Vaibhāṣika; he moved onward into Yogācāra.',
      },
      3: {
        trapName: 'Chronological Gap Error',
        whyTempting: 'Confusion with early masters.',
        refutation: 'Saṃghabhadra was a younger contemporary or immediate successor of Vasubandhu (5th c. CE).',
      },
    },
  },
  {
    id: 'sv-q198',
    number: 198,
    tier: 'Expert',
    subfield: 'samghabhadra-defense',
    topic: 'Kāritra (Phalākṣepa-śakti) vs. Sāmarthya (Vyāpāra)',
    sourceAnchor: 'Saṃghabhadra, Nyāyānusāra ch. 52 (T 1562)',
    stem: 'In Nyāyānusāra ch. 52, what exact causal criterion separates Saṃghabhadra’s "kāritra" from "sāmarthya" (capability/auxiliary function)?',
    options: [
      'Kāritra is the mental intention of humans; sāmarthya is physical energy of rocks',
      'Kāritra is strictly the present moment’s power to project (ākṣepa) an immediately succeeding homogeneous or karmic fruit—which occurs once and defines presentness—whereas sāmarthya encompasses auxiliary cooperative conditioning (such as serving as past memory-object or assisting an effect) that can operate without being present',
      'Kāritra applies only to unconditioned dharmas; sāmarthya applies only to conditioned ones',
      'Kāritra and sāmarthya are two distinct 76th and 77th dravyas',
    ],
    correctIndex: 1,
    correctExplanation:
      'Saṃghabhadra’s surgical distinction in Nyāyānusāra ch. 52 defines kāritra narrowly as phalākṣepa-śakti (power to project a succeeding fruit), ensuring only present dharmas have kāritra. Meanwhile, auxiliary causal capacities (sāmarthya)—like a past object conditioning present memory or a past deed assisting ripening—do NOT make the past dharma present.',
    teachingTakeaway:
      'This exact kāritra/sāmarthya distinction is Saṃghabhadra’s signature Neo-Vaibhāṣika breakthrough.',
    distractorAnalysis: {
      0: {
        trapName: 'Mind-Matter Split Error',
        whyTempting: 'Kāritra sounds agent-like.',
        refutation: 'Both rūpa and citta have kāritra in the present.',
      },
      2: {
        trapName: 'Asaṃskṛta Inversion',
        whyTempting: 'None.',
        refutation: 'Unconditioned dharmas have zero kāritra.',
      },
      3: {
        trapName: 'Dravya-Addition Trap',
        whyTempting: 'Vasubandhu accuses Vaibhāṣika of multiplying entities.',
        refutation: 'Saṃghabhadra explicitly denies kāritra is a separate extra dravya.',
      },
    },
  },
  {
    id: 'sv-q199',
    number: 199,
    tier: 'Advanced',
    subfield: 'samghabhadra-defense',
    topic: 'Saṃghabhadra on Why Kāritra Requires No Second Kāritra',
    sourceAnchor: 'Saṃghabhadra, Nyāyānusāra ch. 52',
    stem: 'How does Saṃghabhadra block Vasubandhu’s charge that kāritra itself would need a second kāritra (infinite regress) to enter the present?',
    options: [
      'By declaring kāritra is unconditioned',
      'By explaining that kāritra is not an independent entity distinct from the dharma itself—rather, kāritra simply IS the dharma itself insofar as assembled auxiliary conditions enable it to project its next fruit; hence it needs no second meta-kāritra',
      'By admitting an infinite hierarchy of kāritras exists in reality',
      'By abandoning Vasumitra’s avasthānyathātva for Buddhadeva’s relationalism',
    ],
    correctIndex: 1,
    correctExplanation:
      'Saṃghabhadra refuses both horns of Vasubandhu’s fork: kāritra is neither an eternally active property identical to bare svabhāva, nor a separate 76th conditioned substance needing its own meta-kāritra. It is the conditioned relational occurrence of the dharma itself under assembled conditions—just as "walking" needs no second walker.',
    teachingTakeaway:
      'Relational-occurrence deflection: kāritra isn’t a separate substance, so it cannot trigger a substance-regress!',
    distractorAnalysis: {
      0: {
        trapName: 'Asaṃskṛta Escape',
        whyTempting: 'Avoids regress.',
        refutation: 'Making kāritra unconditioned destroys temporal passage.',
      },
      2: {
        trapName: 'Regress Acceptance Error',
        whyTempting: 'None.',
        refutation: 'Saṃghabhadra explicitly rejects infinite regress.',
      },
      3: {
        trapName: 'Master Swap',
        whyTempting: 'Relational sound.',
        refutation: 'Saṃghabhadra stays firmly loyal to Vasumitra’s avasthānyathātva.',
      },
    },
  },
  {
    id: 'sv-q200',
    number: 200,
    tier: 'Expert',
    subfield: 'samghabhadra-defense',
    topic: 'Saṃghabhadra’s Attack on Śrīlāta’s Anudhātu',
    sourceAnchor: 'Saṃghabhadra, Nyāyānusāra ch. 18, 50',
    stem: 'What was Sthavira Śrīlāta’s concept of "anudhātu" (or pūrvānudhātu), and why did Saṃghabhadra attack it relentlessly in the Nyāyānusāra?',
    options: [
      'Anudhātu was a Sautrāntika substitute for prāpti/sarvam asti—a subtle secondary karmic/cognitive element carried forward across the present mental continuum; Saṃghabhadra attacked it as either contradictory (if mixed with wholesome mind), disguised viprayukta (if separate), or causally impotent (if mere prajñapti)',
      'Anudhātu was a fourth unconditioned dharma',
      'Anudhātu was Śrīlāta’s word for external earth atoms',
      'Saṃghabhadra enthusiastically adopted anudhātu into Kaśmīra orthodoxy',
    ],
    correctIndex: 0,
    correctExplanation:
      'Śrīlāta (the Sautrāntika "Sthavira") posited anudhātu ("subsidiary element/perfumed trace") to explain how karmic potencies and dormant defilements persist across present moments without sarvam asti or prāpti. Saṃghabhadra presses the exact same trilemma as against Vasubandhu’s bīja: Śrīlāta’s anudhātu cannot coherently sit inside an incompatible present citta without contradicting its moral nature or covertly reinventing prāpti!',
    teachingTakeaway:
      'Saṃghabhadra treats Vasubandhu’s bīja and Śrīlāta’s anudhātu as twin Sautrāntika evasions of prāpti.',
    distractorAnalysis: {
      1: {
        trapName: 'Asaṃskṛta Confusion',
        whyTempting: 'Dhātu sounds fundamental.',
        refutation: 'Anudhātu is strictly a conditioned stream-trace in Sautrāntika.',
      },
      2: {
        trapName: 'Materialism Error',
        whyTempting: 'Dhātu can mean physical element.',
        refutation: 'Śrīlāta’s anudhātu is psychophysical karmic/habitual continuity.',
      },
      3: {
        trapName: 'Adoption Myth',
        whyTempting: 'Later syntheses blended schools.',
        refutation: 'Saṃghabhadra tore Śrīlāta’s anudhātu to shreds.',
      },
    },
  },
  {
    id: 'sv-q201',
    number: 201,
    tier: 'Intermediate',
    subfield: 'samghabhadra-defense',
    topic: 'Saṃghabhadra on Ārya vs. Worldling Without Prāpti',
    sourceAnchor: 'Nyāyānusāra ch. 12',
    stem: 'In defending prāpti in Nyāyānusāra ch. 12, what concrete dilemma does Saṃghabhadra pose to any presentist who denies prāpti?',
    options: [
      'Why do stones fall downward without prāpti?',
      'At the exact moment an ordinary person (pṛthagjana) and a Stream-Winner (Srotaāpanna) are both experiencing a mundane sensory perception (like seeing a blue flower), their active conscious minds are morally identical—so without prāpti/aprāpti, what real ontological difference distinguishes the Stream-Winner from the worldling?',
      'Why does space not obstruct arrows?',
      'How do words sound louder in caves?',
    ],
    correctIndex: 1,
    correctExplanation:
      'Saṃghabhadra sharpens the classic AKBh II.36 argument: while an Ārya and a pṛthagjana are both neutrally perceiving a blue lotus or feeling bodily cold, neither mind holds active noble wisdom nor active view-defilement! Only real prāpti (of extinguished/attained dharmas) and aprāpti ground the decisive soteriological difference between an unliberated being and a Noble One.',
    teachingTakeaway:
      'The "Neutral-Mind Moment Test": when both an Arhat and a thief eat plain rice with neutral mind, what makes one liberated and one bound? Vaibhāṣika answers: prāpti and aprāpti!',
    distractorAnalysis: {
      0: {
        trapName: 'Insentient Error',
        whyTempting: 'Physics puzzle.',
        refutation: 'Prāpti never applies to stones.',
      },
      2: {
        trapName: 'Ākāśa Confusion',
        whyTempting: 'None.',
        refutation: 'Unrelated to prāpti.',
      },
      3: {
        trapName: 'Acoustic Error',
        whyTempting: 'None.',
        refutation: 'Unrelated to prāpti.',
      },
    },
  },
  {
    id: 'sv-q202',
    number: 202,
    tier: 'Advanced',
    subfield: 'samghabhadra-defense',
    topic: 'Saṃghabhadra’s Defense of Avijñapti-rūpa Against Cetanā-Vāsanā',
    sourceAnchor: 'Nyāyānusāra ch. 35–36',
    stem: 'Why does Saṃghabhadra reject Vasubandhu’s Sautrāntika attempt to replace avijñapti-rūpa with mere "non-forgetting mental intention/seeds" (cetanā-vāsanā)?',
    options: [
      'Because he argues mental vows vanish during deep unconscious states (such as unconscious coma or asamprajñāta absorption), and because sūtras explicitly affirm that merit grows continuously even while a monk is asleep or distracted—requiring a real non-mental bodily stream (avijñapti-rūpa)',
      'Because Saṃghabhadra denies that cetanā exists in humans',
      'Because avijñapti-rūpa is directly visible under a microscope',
      'Because he believes vows are written on external palm leaves',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Nyāyānusāra ch. 35–36, Saṃghabhadra points out that a monastic’s prātimokṣa vow remains intact even if the monk temporarily enters an acittaka unconscious state or is distracted by anger/sleep—where active wholesome mental remembering is wholly absent! Furthermore, bodily and vocal restraint are *bodily/vocal* virtues, grounded physically in avijñapti-rūpa.',
    teachingTakeaway:
      'Notice the embodied realism: bodily restraint alters the body itself via avijñapti-rūpa, surviving even acittaka unconsciousness!',
    distractorAnalysis: {
      1: {
        trapName: 'Cetanā Denial Error',
        whyTempting: 'None.',
        refutation: 'Vaibhāṣika counts cetanā among the 10 universal mahābhūmikas.',
      },
      2: {
        trapName: 'Visibility Contradiction',
        whyTempting: 'Direct realism.',
        refutation: 'Avijñapti-rūpa is expressly anidarśana (invisible) and apratigha.',
      },
      3: {
        trapName: 'Literalism Error',
        whyTempting: 'None.',
        refutation: 'Absurd.',
      },
    },
  },
  {
    id: 'sv-q203',
    number: 203,
    tier: 'Expert',
    subfield: 'samghabhadra-defense',
    topic: 'Saṃghabhadra’s Saṃcaya Theory vs. Dignāga’s Ālambanaparīkṣā',
    sourceAnchor: 'Nyāyānusāra ch. 4; Dignāga, Ālambanaparīkṣā vv. 2–5',
    stem: 'How does Saṃghabhadra’s "saṃcaya" (cooperative aggregate) defense of direct perception set the exact target for Dignāga’s Ālambanaparīkṣā?',
    options: [
      'Saṃghabhadra argued that while single atoms are imperceptible, an assembled cooperative array (saṃcaya) of real atoms acts jointly as a real external ālambana; Dignāga later countered that if the array has no new substance beyond atoms, gross shape (like a double moon) cannot belong to the external atoms',
      'Saṃghabhadra denied atoms exist, and Dignāga defended them',
      'Both Saṃghabhadra and Dignāga defended image-less direct realism',
      'Dignāga praised Saṃghabhadra’s saṃcaya theory as flawless',
    ],
    correctIndex: 0,
    correctExplanation:
      'Saṃghabhadra’s Nyāyānusāra ch. 4 rescued Vaibhāṣika direct perception by arguing that real atoms arranged in a saṃcaya ("accumulation/array") acquire cooperative efficacy to appear as a macroscopic visual object. In the Ālambanaparīkṣā, Dignāga specifically refutes this saṃcaya-hypothesis (alongside single-atom realism), arguing an aggregate is neither a real dravya nor genuinely distinct from its imperceptible atoms—paving the way for internal Yogācāra ākāras.',
    teachingTakeaway:
      'Tracing Nyāyānusāra ch. 4 → Ālambanaparīkṣā reveals one of the sharpest inter-school dialogues in Indian philosophy!',
    distractorAnalysis: {
      1: {
        trapName: 'Pole-Swap Error',
        whyTempting: 'Both discuss atoms.',
        refutation: 'Saṃghabhadra is the atomic realist; Dignāga refutes external atomism.',
      },
      2: {
        trapName: 'Epistemological Swap',
        whyTempting: 'Dignāga writes on pratyakṣa.',
        refutation: 'Dignāga is sākāra (mental-form/idealism in Ālambanaparīkṣā), opposing Saṃghabhadra’s nirākāra realism.',
      },
      3: {
        trapName: 'Agreement Fiction',
        whyTempting: 'None.',
        refutation: 'Dignāga systematically refutes it.',
      },
    },
  },
  {
    id: 'sv-q204',
    number: 204,
    tier: 'Expert',
    subfield: 'samghabhadra-defense',
    topic: 'Saṃghabhadra on Negative Existentials & Illusions',
    sourceAnchor: 'Nyāyānusāra ch. 50–51',
    stem: 'When Vasubandhu cites illusions (a whirling firebrand circle) and negative judgments ("a hare’s horn does not exist") to argue that cognition does NOT always have a real existent object (vastu-ālambana), how does Saṃghabhadra respond?',
    options: [
      'He concedes that illusions prove all external objects are unreal',
      'He argues that illusions mis-synthesize real perceived dharmas (the real burning torch-moments), while negative statements cognize real existent linguistic nāma-kāyas ("hare," "horn") together with the real absence-referents (real hares and real horns separately)—leaving zero truly objectless cognitions',
      'He claims hare’s horns actually exist in the future',
      'He declares illusions occur outside the six consciousnesses',
    ],
    correctIndex: 1,
    correctExplanation:
      'In Nyāyānusāra ch. 50–51, Saṃghabhadra refuses to concede nirālambanā buddhi: an illusion mis-interprets real existent sensory dharmas (real glowing embers moving rapidly), while fictional/negative thoughts like "hare’s horn" or "13th āyatana" take real nāma-kāyas (words/names!) and real component concepts ("hare" + "horn") as their genuine ālambana.',
    teachingTakeaway:
      'Notice the philosophical elegance: real nāma-kāyas + real component dravyas = semantic truthmakers for fictional and negative thoughts without Meinongian impossible objects!',
    distractorAnalysis: {
      0: {
        trapName: 'Yogācāra Capitulation',
        whyTempting: 'Mirage/firebrand are classic Yogācāra examples.',
        refutation: 'Saṃghabhadra fiercely upholds external realism.',
      },
      2: {
        trapName: 'Future-Monster Absurdity',
        whyTempting: 'Sarvam asti.',
        refutation: 'Absolute impossibilities (atyanta-asat) like a barren woman’s son do NOT exist even in the future!',
      },
      3: {
        trapName: 'Consciousness Exclusion Error',
        whyTempting: 'None.',
        refutation: 'Illusions are mental interpretations in manovijñāna.',
      },
    },
  },
  {
    id: 'sv-q205',
    number: 205,
    tier: 'Intermediate',
    subfield: 'samghabhadra-defense',
    topic: 'Saṃghabhadra’s Defense of Sahabhū-hetu Against the "Cow’s Horns" Analogy',
    sourceAnchor: 'Nyāyānusāra ch. 15; AKBh II.50',
    stem: 'Sautrāntikas mock simultaneous causation (sahabhū-hetu) by comparing it to the left and right horns of a bull: they arise together, yet neither causes the other! How does Saṃghabhadra refute this analogy?',
    options: [
      'By claiming the left horn actually DOES cause the right horn',
      'By distinguishing mere accidental simultaneity (cow’s horns—cutting off the left horn does not prevent the right horn from growing) from constitutive mutual dependence (tripod reeds or citta-caittas, verified by strict anvaya-vyatireka: if one is absent, the other cannot arise at that very instant)',
      'By admitting sahabhū-hetu is sequential after all',
      'By denying that bulls have horns',
    ],
    correctIndex: 1,
    correctExplanation:
      'In Nyāyānusāra ch. 15, Saṃghabhadra points out the Sautrāntika straw man: Vaibhāṣika never claimed *all* simultaneous events cause each other! The modal test of anvaya-vyatireka ("present together, absent together") cleanly distinguishes incidental co-presence (two horns of a bull, which have independent causes) from genuine reciprocal sahabhū-hetu (lamp and light, or 4 elements).',
    teachingTakeaway:
      'Modal counterfactual test (anvaya-vyatireka) separates incidental simultaneity (bull’s horns) from constitutive mutual causation (tripod reeds).',
    distractorAnalysis: {
      0: {
        trapName: 'Bullet-Biting Error',
        whyTempting: 'None.',
        refutation: 'Absurd; horns grow independently from skull tissue.',
      },
      2: {
        trapName: 'Sautrāntika Concession',
        whyTempting: 'Avoids circularity.',
        refutation: 'Saṃghabhadra fiercely defends genuine simultaneity.',
      },
      3: {
        trapName: 'Absurdity',
        whyTempting: 'None.',
        refutation: 'Pure distractor.',
      },
    },
  },
  {
    id: 'sv-q206',
    number: 206,
    tier: 'Advanced',
    subfield: 'samghabhadra-defense',
    topic: 'Does Saṃghabhadra Reject All Sautrāntika Criticisms of the Kośabhāṣya?',
    sourceAnchor: 'Nyāyānusāra (T 1562); Samayapradīpikā (T 1563)',
    stem: 'How does Saṃghabhadra treat Vasubandhu’s verse summaries (Kośakārikās) in his Samayapradīpikā and Nyāyānusāra?',
    options: [
      'He rejects every single verse of the Abhidharmakośa as totally worthless',
      'He retains and respects the vast majority of Vasubandhu’s verses whenever they accurately capture Vaibhāṣika doctrine, selectively amending specific verses/lines where Vasubandhu injected Sautrāntika bias or "kila" skepticism while thoroughly refuting Vasubandhu’s prose Bhāṣya',
      'He translates Vasubandhu’s Bhāṣya verbatim without adding a word',
      'He replaces all 75 dharmas with 100 Yogācāra dharmas',
    ],
    correctIndex: 1,
    correctExplanation:
      'Saṃghabhadra explicitly appreciates the pedagogical elegance of Vasubandhu’s kārikās—preserving most verses intact in the Nyāyānusāra and Samayapradīpikā while rewriting flawed verses (such as dropping "kila" or correcting causal/temporal definitions) and delivering relentless prose counter-arguments against Vasubandhu’s Sautrāntika Bhāṣya.',
    teachingTakeaway:
      'Saṃghabhadra didn’t throw away the Kośa—he hijacked Vasubandhu’s verse masterpiece back for Vaibhāṣika orthodoxy!',
    distractorAnalysis: {
      0: {
        trapName: 'Total Rejection Myth',
        whyTempting: 'They are fierce rivals.',
        refutation: 'Nyāyānusāra literally uses the Kośakārikās as its structural verse base!',
      },
      2: {
        trapName: 'Uncritical Copying Error',
        whyTempting: 'None.',
        refutation: 'Saṃghabhadra edits verses and demolishes the prose Bhāṣya.',
      },
      3: {
        trapName: 'Yogācāra Swap',
        whyTempting: 'None.',
        refutation: 'Saṃghabhadra remains strictly Vaibhāṣika.',
      },
    },
  },
  {
    id: 'sv-q207',
    number: 207,
    tier: 'Intermediate',
    subfield: 'samghabhadra-defense',
    topic: 'Saṃghabhadra’s Defense of Samanantara-pratyaya Across Nirodha-samāpatti',
    sourceAnchor: 'Nyāyānusāra ch. 12–13; AKBh II.44',
    stem: 'Vasubandhu (and later Yogācārins) argued that if all mind ceases in nirodha-samāpatti, a past mind long vanished cannot re-ignite consciousness days later without present physical seeds or ālayavijñāna. How does Saṃghabhadra counter?',
    options: [
      'He adopts ālayavijñāna quietly',
      'He argues that under sarvam asti, the pre-absorption mind remains genuinely real as a past dharma and exerts cross-temporal causal capacity (sāmarthya) as samanantara-pratyaya the instant the nirodha-samāpatti dharma expires—whereas Sautrāntika’s claim that a purely physical body can spark brand-new consciousness from body-seeds violates mind-from-mind law',
      'He denies nirodha-samāpatti stops consciousness at all',
      'He says consciousness restarts randomly without any cause',
    ],
    correctIndex: 1,
    correctExplanation:
      'Saṃghabhadra turns the tables on Vasubandhu’s AKBh II.44 proposal (that post-cessation consciousness arises from the physical body-with-seeds!): claiming a physical body creates consciousness violates the Buddha’s principle that mind requires a mental samanantara-pratyaya. With sarvam asti, the last pre-absorption citta stays real and safely hands the baton across the gap!',
    teachingTakeaway:
      'Saṃghabhadra exposes the strange Sautrāntika dilemma in AKBh II.44: either mind arises from body (bordering on Cārvāka materialism!) or you need past-to-present mental causality (Vaibhāṣika)!',
    distractorAnalysis: {
      0: {
        trapName: 'Yogācāra Assimilation Fiction',
        whyTempting: 'Ālaya solves the gap.',
        refutation: 'Saṃghabhadra fiercely rejects ālayavijñāna.',
      },
      2: {
        trapName: 'Vasumitra Minority Swap',
        whyTempting: 'One text attributes a subtle-mind view to Vasumitra.',
        refutation: 'Saṃghabhadra follows strict Kaśmīra acittaka orthodoxy.',
      },
      3: {
        trapName: 'Ahetuka Absurdity',
        whyTempting: 'None.',
        refutation: 'Nothing arises uncaused in Vaibhāṣika.',
      },
    },
  },
  {
    id: 'sv-q208',
    number: 208,
    tier: 'Expert',
    subfield: 'samghabhadra-defense',
    topic: 'Saṃghabhadra on Dharmas Outside vs. Inside Prajñapti',
    sourceAnchor: 'Nyāyānusāra ch. 50 (T 1562)',
    stem: 'In Nyāyānusāra ch. 50, what refined distinction does Saṃghabhadra draw within "conventional/nominal entities" (prajñapti-sat) to defend Sarvāstivāda against Sautrāntika nominalism?',
    options: [
      'He declares all prajñaptis are completely non-existent illusions like sky-flowers',
      'He distinguishes grounded prajñapti (dharmas/aggregates like pots or armies that depend on real existent dravyas—sadravya-prajñapti) from ungrounded fictional prajñapti (like a pudgala/self or hare’s horn lacking any real dravya referent)',
      'He claims pots and chariots are actually the 76th and 77th ultimate dravyas',
      'He merges all 75 dravyas into prajñapti-sat',
    ],
    correctIndex: 1,
    correctExplanation:
      'Saṃghabhadra sharpens Vaibhāṣika mereology: "pot" is prajñapti-sat grounded in real physical dravyas (hence conventionally real and empirically reliable), whereas "pudgala" (self) or "13th āyatana" is an empty label devoid of corresponding unifying dravya—preventing Sautrāntikas from lumping real atomic wholes together with sheer fictions!',
    teachingTakeaway:
      'Two tiers of prajñapti in Saṃghabhadra: grounded conventional composites (pots) vs. ungrounded fabrications (ātman/pudgala).',
    distractorAnalysis: {
      0: {
        trapName: 'Nihilist Flattening',
        whyTempting: 'Contrasts dravya vs. prajñapti sharply.',
        refutation: 'Saṃghabhadra insists everyday composite objects are conventionally real, not illusions.',
      },
      2: {
        trapName: 'Macro-Realism Error',
        whyTempting: 'Saṃcaya defense.',
        refutation: 'Macro labels ("pot") remain prajñapti-sat; only the cooperative atomic reals (dravyas) are dravya-sat.',
      },
      3: {
        trapName: 'Madhyamaka Collapse',
        whyTempting: 'Everything empty.',
        refutation: 'Total betrayal of Vaibhāṣika realism.',
      },
    },
  },
  {
    id: 'sv-q209',
    number: 209,
    tier: 'Intermediate',
    subfield: 'samghabhadra-defense',
    topic: 'Saṃghabhadra’s Defense of the Four Saṃskṛta-lakṣaṇas',
    sourceAnchor: 'Nyāyānusāra ch. 13–14; AKBh II.45–46',
    stem: 'When Vasubandhu argues that jāti, sthiti, jarā, and anityatā are merely conceptual descriptions of a *series* of moments (beginning, continuing, changing, ending of a lifespan) rather than real entities inside one kṣaṇa, how does Saṃghabhadra respond?',
    options: [
      'He agrees that single moments have no impermanence',
      'He argues that if a single momentary dharma lacked its own inherent origination, duration, weakening, and cessation forces at the micro-level, a macro-series of inert unchanging moments could never magically become impermanent—just as zero plus zero never equals one',
      'He removes sthiti and jarā to leave only two marks',
      'He makes the four marks unconditioned',
    ],
    correctIndex: 1,
    correctExplanation:
      'In Nyāyānusāra ch. 13–14, Saṃghabhadra challenges Vasubandhu’s macro-series explanation: how can a stream of moments "originate, endure, age, and perish" if each constituent kṣaṇa does not itself undergo real origination, momentary efficacy-hold, weakening, and termination? Macro-impermanence presupposes micro-lakṣaṇas!',
    teachingTakeaway:
      'Saṃghabhadra’s micro-to-macro principle: you cannot derive real temporal dynamism in a stream from moments that lack real dynamic principles.',
    distractorAnalysis: {
      0: {
        trapName: 'Self-Contradiction Error',
        whyTempting: 'None.',
        refutation: 'Vaibhāṣika affirms single-moment impermanence.',
      },
      2: {
        trapName: 'Count Reduction Error',
        whyTempting: 'Trilakṣaṇasūtra has 3.',
        refutation: 'Saṃghabhadra defends all 4 primary + 4 secondary marks.',
      },
      3: {
        trapName: 'Asaṃskṛta Error',
        whyTempting: 'None.',
        refutation: 'Impossible for conditioned forces.',
      },
    },
  },
  {
    id: 'sv-q210',
    number: 210,
    tier: 'Advanced',
    subfield: 'samghabhadra-defense',
    topic: 'Saṃghabhadra on Direct Perception & Eye-Faculty (Cakṣuḥ Paśyati)',
    sourceAnchor: 'Nyāyānusāra ch. 4–5',
    stem: 'How does Saṃghabhadra defend the classic Vaibhāṣika view that the eye-faculty sees (against Vasubandhu’s "who sees?" dismissal)?',
    options: [
      'By claiming the eyeball literally thinks conceptually',
      'By clarifying that Vaibhāṣika does not posit an ego-agent inside the eye; rather, "the eye sees" specifies the distinct causal-instrumental role of cakṣur-indriya (being blocked by walls and anchoring spatial direction) within the interdependent seeing event, without collapsing organ into bare non-spatial consciousness',
      'By switching to the Sautrāntika representationalist view',
      'By claiming consciousness is physical matter',
    ],
    correctIndex: 1,
    correctExplanation:
      'Saṃghabhadra deftly defuses Vasubandhu’s "chewing space" sarcasm: Vaibhāṣika never treats cakṣur-indriya as a little conscious homunculus! Saying "the eye sees" simply pinpoints the spatially localized translucent organ as the distinct causal locus explaining occlusion, binocular clarity, and blind spots—roles bare non-spatial vijñāna cannot explain alone.',
    teachingTakeaway:
      'Saṃghabhadra reframes "cakṣuḥ paśyati" from naive substance-agent talk into irreducible embodied functional differentiation.',
    distractorAnalysis: {
      0: {
        trapName: 'Homunculus Caricature',
        whyTempting: 'Easy straw man of "the eye sees."',
        refutation: 'Vaibhāṣika strictly holds the eye cannot see without eye-consciousness.',
      },
      2: {
        trapName: 'Representationalist Capitulation',
        whyTempting: 'None.',
        refutation: 'Saṃghabhadra remains uncompromisingly nirākāra direct realist.',
      },
      3: {
        trapName: 'Materialism Error',
        whyTempting: 'None.',
        refutation: 'Consciousness is strictly non-material citta.',
      },
    },
  },
  {
    id: 'sv-q211',
    number: 211,
    tier: 'Expert',
    subfield: 'samghabhadra-defense',
    topic: 'Why Can Past Karma Still Ripen Under Saṃghabhadra’s Kāritra/Sāmarthya Model?',
    sourceAnchor: 'Nyāyānusāra ch. 52',
    stem: 'Using Saṃghabhadra’s distinction between kāritra and sāmarthya, trace precisely how a past unwholesome act committed ten years ago produces a painful rebirth next lifetime.',
    options: [
      'Ten years ago the act exercised kāritra to project/bind its future vipāka-fruit (phalākṣepa); today and at rebirth, though past and devoid of kāritra, that existing past dharma still exerts auxiliary sāmarthya (cooperative capacity) alongside present causes to deliver the fruit',
      'The past act leaps forward into the present and exercises kāritra a second time',
      'The past act turns into an unconditioned dharma',
      'The past act ceases into total nothingness and leaves an imaginary seed',
    ],
    correctIndex: 0,
    correctExplanation:
      'Saṃghabhadra’s two-step mechanism: (1) At the instant of the deed, the act exercises kāritra once—seeding/projecting (ākṣepa) its future vipāka-relation; (2) later, when auxiliary conditions ripen at death/rebirth, the past deed—still real in svabhāva though past—exerts sāmarthya (not kāritra!) to bring forth the vipāka-phala without re-entering the present.',
    teachingTakeaway:
      'Present kāritra (initial fruit-projection) + Past sāmarthya (subsequent fruit-delivery) = Saṃghabhadra’s complete karmic physics.',
    distractorAnalysis: {
      1: {
        trapName: 'Double-Kāritra Violation',
        whyTempting: 'Simple explanation.',
        refutation: 'A dharma exercises kāritra strictly once.',
      },
      2: {
        trapName: 'Asaṃskṛta Error',
        whyTempting: 'None.',
        refutation: 'Past karma remains conditioned.',
      },
      3: {
        trapName: 'Sautrāntika Swap',
        whyTempting: 'Describes bīja.',
        refutation: 'Saṃghabhadra rejects Sautrāntika bīja.',
      },
    },
  },
  {
    id: 'sv-q212',
    number: 212,
    tier: 'Intermediate',
    subfield: 'samghabhadra-defense',
    topic: 'Saṃghabhadra’s Critique of "Sautrāntika" Title & Canon',
    sourceAnchor: 'Nyāyānusāra ch. 1 (T 1562)',
    stem: 'Why does Saṃghabhadra polemically challenge the very self-designation "Sautrāntika" ("Followers of the Sūtras") in the Nyāyānusāra?',
    options: [
      'Because Sautrāntikas secretly worshipped Vedic gods',
      'Because he argues Vasubandhu and Śrīlāta cherry-pick sūtras and ignore canonical Āgama passages (such as those affirming past/future rūpa and three times) whenever sūtras conflict with their presentist rationalism—meaning Vaibhāṣikas are the true followers of ALL sūtras',
      'Because Sautrāntikas wrote no commentaries at all',
      'Because Saṃghabhadra rejected the Sūtra Piṭaka entirely',
    ],
    correctIndex: 1,
    correctExplanation:
      'Saṃghabhadra turns the honorific label back against his opponents: true adherence to the Sūtras requires honoring literal Āgama declarations (e.g., "past and future rūpa exist," "dual condition for vijñāna") rather than explaining them away via strained grammatical metaphors whenever convenient.',
    teachingTakeaway:
      'Notice the symmetric hermeneutical war: Sautrāntika accuses Vaibhāṣika of inventing non-sūtra Abhidharma; Saṃghabhadra accuses Sautrāntika of twisting sūtras to fit nominalist dogma!',
    distractorAnalysis: {
      0: {
        trapName: 'Polemical Exaggeration',
        whyTempting: 'None.',
        refutation: 'Completely untrue.',
      },
      2: {
        trapName: 'Falsehood',
        whyTempting: 'None.',
        refutation: 'Vasubandhu’s Bhāṣya is itself a massive commentary.',
      },
      3: {
        trapName: 'Canon Rejection Error',
        whyTempting: 'Vaibhāṣikas defend Abhidharma.',
        refutation: 'Vaibhāṣikas deeply revere the Sūtra Piṭaka alongside the Abhidharma Piṭaka.',
      },
    },
  },
  {
    id: 'sv-q213',
    number: 213,
    tier: 'Advanced',
    subfield: 'samghabhadra-defense',
    topic: 'Saṃghabhadra on Prāpti vs. Moral Contamination',
    sourceAnchor: 'Nyāyānusāra ch. 12',
    stem: 'In Nyāyānusāra ch. 12, how does Saṃghabhadra answer the objection that having a "present unwholesome prāpti of greed" inside a wholesome mind-moment would corrupt that wholesome mind just as badly as a Sautrāntika seed (bīja)?',
    options: [
      'He cannot answer it and drops prāpti',
      'Because prāpti is a *cittaviprayukta-saṃskāra*—completely disjoined from consciousness (neither associated with citta nor sharing its ālambana/ākāra)—so an unwholesome prāpti runs alongside the continuum without entering or tainting the wholesome citta-caitta cluster itself',
      'Because prāpti is unwholesome only when the person is asleep',
      'Because prāpti is unconditioned pratisaṃkhyā-nirodha',
    ],
    correctIndex: 1,
    correctExplanation:
      'This reveals the architectural brilliance of the *viprayukta* category: precisely because prāpti is *disjoined from mind* (cittaviprayukta), an unwholesome prāpti can belong to the continuum simultaneously with a pure wholesome citta WITHOUT contaminating the wholesome citta’s fivefold mental association! Sautrāntika rejects viprayuktas, leaving its bījas homeless inside citta itself.',
    teachingTakeaway:
      'Viprayukta = mental quarantine! It keeps dormant unwholesome ties separate from active wholesome consciousness.',
    distractorAnalysis: {
      0: {
        trapName: 'Surrender Fiction',
        whyTempting: 'None.',
        refutation: 'This is literally Saṃghabhadra’s strongest counter-punch.',
      },
      2: {
        trapName: 'Sleep Error',
        whyTempting: 'None.',
        refutation: 'Moral valence of prāpti mirrors its object waking or sleeping.',
      },
      3: {
        trapName: 'Category Error',
        whyTempting: 'None.',
        refutation: 'Prāpti is conditioned.',
      },
    },
  },
  {
    id: 'sv-q214',
    number: 214,
    tier: 'Expert',
    subfield: 'samghabhadra-defense',
    topic: 'Saṃghabhadra on Dream Objects & Memory Accuracy',
    sourceAnchor: 'Nyāyānusāra ch. 4, 50',
    stem: 'How does Saṃghabhadra prevent dreams, mirages, and hallucinations from undermining Vaibhāṣika direct realism?',
    options: [
      'By conceding that waking perception is also a dream',
      'By distinguishing waking sensory pratyakṣa (where the 5 physical senses apprehend present external saṃcaya aggregates directly) from manovijñāna dreams/illusions, which recombine real past sensory dharmas and real nāma-kāyas under sleep-clouded middha or faulty conditions',
      'By claiming dreams foresee future uncreated realities',
      'By denying that dreams ever occur in Arhats or humans',
    ],
    correctIndex: 1,
    correctExplanation:
      'In Nyāyānusāra ch. 4 & 50, Saṃghabhadra insists dreams and illusions do not prove perceptual objects are purely internal fabrications: waking eye-perception directly grasps present real aggregates, whereas dreams occur solely in manovijñāna (since the 5 senses are shut down in sleep!) reassembling real previously experienced dharmas under mental confusion.',
    teachingTakeaway:
      'Notice the clean division: 5 sense-doors = waking direct realism; manovijñāna = able to mis-combine real past/present elements in dreams.',
    distractorAnalysis: {
      0: {
        trapName: 'Yogācāra Dream-Argument',
        whyTempting: 'Vasubandhu opens Viṃśatikā with the dream argument!',
        refutation: 'Saṃghabhadra explicitly blocks that move.',
      },
      2: {
        trapName: 'Prophetic Overgeneralization',
        whyTempting: 'Prophetic dreams appear in Buddhist tales.',
        refutation: 'Ordinary dreams are mistaken manovijñāna recombinations of real past/present dharmas.',
      },
      3: {
        trapName: 'Factual Absurdity',
        whyTempting: 'Arhats don’t have *defiled* dreams.',
        refutation: 'Ordinary humans obviously dream constantly.',
      },
    },
  },
  {
    id: 'sv-q215',
    number: 215,
    tier: 'Intermediate',
    subfield: 'samghabhadra-defense',
    topic: 'Did Saṃghabhadra Know Vasubandhu’s Later Yogācāra Works?',
    sourceAnchor: 'Modern Scholarship (Cox, Dhammajoti, Willemen) & Nyāyānusāra',
    stem: 'What do modern historians of Buddhist philosophy generally observe about the target of Saṃghabhadra’s polemics in the Nyāyānusāra?',
    options: [
      'Saṃghabhadra focuses almost exclusively on Vasubandhu’s Abhidharmakośabhāṣya (Sautrāntika critiques) and Śrīlāta, engaging little or nothing of Vasubandhu’s later Yogācāra idealism (Viṃśatikā/Triṃśikā)',
      'Saṃghabhadra spends 80 fascicles commenting exclusively on the Yogācārabhūmi',
      'Saṃghabhadra wrote the Nyāyānusāra before the Jñānaprasthāna was composed',
      'Saṃghabhadra quotes Candrakīrti and Dharmakīrti by name',
    ],
    correctIndex: 0,
    correctExplanation:
      'Modern scholarship (Collett Cox, K. L. Dhammajoti) confirms that the Nyāyānusāra is aimed squarely at the Abhidharmakośabhāṣya and Sthavira Śrīlāta’s Sautrāntika/Dārṣṭāntika positions—containing virtually no explicit engagement with Vasubandhu’s developed Yogācāra works (supporting either that Saṃghabhadra wrote before Vasubandhu’s Yogācāra turn or addressed strictly the Abhidharma arena).',
    teachingTakeaway:
      'Chronological anchor: Nyāyānusāra = intra-Abhidharma battle (Vaibhāṣika vs. Sautrāntika Kośabhāṣya/Śrīlāta), prior to Dignāga and Dharmakīrti.',
    distractorAnalysis: {
      1: {
        trapName: 'Yogācāra Misattribution',
        whyTempting: 'Vasubandhu is famous for Yogācāra.',
        refutation: 'Nyāyānusāra follows the Kośakārikās verse by verse.',
      },
      2: {
        trapName: 'Pre-Canonical Inversion',
        whyTempting: 'None.',
        refutation: 'Saṃghabhadra is 5th century CE, centuries after Jñānaprasthāna.',
      },
      3: {
        trapName: 'Post-6th-Century Anachronism',
        whyTempting: 'Famous later critics.',
        refutation: 'Dharmakīrti and Candrakīrti lived in the 7th century CE, long after Saṃghabhadra.',
      },
    },
  },
  {
    id: 'sv-q216',
    number: 216,
    tier: 'Basic',
    subfield: 'samghabhadra-defense',
    topic: 'Core Purpose of the Samayapradīpikā',
    sourceAnchor: 'Saṃghabhadra, Abhidharmasamayapradīpikā (T 1563)',
    stem: 'How does Saṃghabhadra’s shorter companion treatise, the Abhidharmasamayapradīpikā (T 1563), differ in style and purpose from the 80-fascicle Nyāyānusāra (T 1562)?',
    options: [
      'Samayapradīpikā defends Sautrāntika while Nyāyānusāra defends Vaibhāṣika',
      'Nyāyānusāra conducts exhaustive polemical refutations of Vasubandhu and Śrīlāta, whereas Samayapradīpikā omits lengthy polemics to offer a concise, positive manual of corrected Kaśmīra Vaibhāṣika orthodoxy',
      'Samayapradīpikā is written in Pāli for Sri Lankan monks',
      'Nyāyānusāra covers only meditation, while Samayapradīpikā covers only cosmology',
    ],
    correctIndex: 1,
    correctExplanation:
      'Saṃghabhadra himself explains that after writing the massive polemical Nyāyānusāra against Vasubandhu and Śrīlāta, he distilled its positive constructive teachings—removing most tedious refutations—into the 40-fascicle Samayapradīpikā ("Illuminator of the True Tenets") for students seeking clear Kaśmīra doctrine.',
    teachingTakeaway:
      'Nyāyānusāra = comprehensive polemic; Samayapradīpikā = streamlined orthodox digest.',
    distractorAnalysis: {
      0: {
        trapName: 'Self-Contradiction Myth',
        whyTempting: 'None.',
        refutation: 'Both works share the exact same Neo-Vaibhāṣika stance.',
      },
      2: {
        trapName: 'Language Error',
        whyTempting: 'None.',
        refutation: 'Composed in Sanskrit, preserved in Xuanzang’s Chinese.',
      },
      3: {
        trapName: 'Topical Split Fiction',
        whyTempting: 'None.',
        refutation: 'Both follow the complete eight-chapter structure of the Kośa.',
      },
    },
  },
  {
    id: 'sv-q217',
    number: 217,
    tier: 'Expert',
    subfield: 'samghabhadra-defense',
    topic: 'Saṃghabhadra on "Past and Future Exist" vs. Sautrāntika Idiom',
    sourceAnchor: 'Nyāyānusāra ch. 50–52',
    stem: 'How does Saṃghabhadra counter Vasubandhu’s grammatical argument that "asti" ("exists") in sūtras about past and future rūpa merely means "was" or "will be"?',
    options: [
      'He concedes the point and abandons the scriptural argument',
      'He argues that the Buddha—the most precise speaker in existence—explicitly paired "asti" with "atīta" and "anāgata" without adding qualifiers when defining objects of dispassion, AND contrasts the Buddha’s declaration of "non-existent" things (like a permanent self) with his declaration that past and future dharmas DO exist',
      'He claims Sanskrit has no past tense verbs',
      'He admits past dharmas are non-existent metaphors',
    ],
    correctIndex: 1,
    correctExplanation:
      'In Nyāyānusāra ch. 50, Saṃghabhadra refuses to let Vasubandhu reduce canonical "asti" to loose colloquial tense-idiom: if "past rūpa exists" meant "it does not exist now," then why did the Buddha explicitly contrast existent past/future dharmas against non-existent things, and how can one practice contemplative dispassion (nirvid) toward sheer non-existence?',
    teachingTakeaway:
      'Saṃghabhadra’s hermeneutical principle: do not demote literal Buddhavacana ("asti") to metaphor when philosophical consistency (intentionality and karma) favors the literal reading.',
    distractorAnalysis: {
      0: {
        trapName: 'Surrender Fiction',
        whyTempting: 'Grammatical reply is clever.',
        refutation: 'Saṃghabhadra fiercely defends the literal reading.',
      },
      2: {
        trapName: 'Linguistic Absurdity',
        whyTempting: 'None.',
        refutation: 'Sanskrit has rich past/future tenses—making the Buddha’s use of present-tense "asti" even more pointed!',
      },
      3: {
        trapName: 'Sautrāntika Concession',
        whyTempting: 'None.',
        refutation: 'Saṃghabhadra upholds full sarvam asti.',
      },
    },
  },
  {
    id: 'sv-q218',
    number: 218,
    tier: 'Advanced',
    subfield: 'samghabhadra-defense',
    topic: 'Saṃghabhadra on Nirākāra Direct Perception & Temporal Co-existence',
    sourceAnchor: 'Nyāyānusāra ch. 4, 15',
    stem: 'Why does Saṃghabhadra insist that if Sautrāntikas are right that the object perishes *before* sensory consciousness arises, then direct perception (pratyakṣa) becomes impossible?',
    options: [
      'Because sensory consciousness can never cognize an already-vanished non-existent object—meaning under Sautrāntika sequentialism, every "perception" would actually be blind inference of a vanished ghost rather than direct sensory contact with the world',
      'Because consciousness takes 100 years to travel from the eye to the object',
      'Because Sautrāntikas reject inference too',
      'Because past objects turn into unconditioned space',
    ],
    correctIndex: 0,
    correctExplanation:
      'Saṃghabhadra anticipates the classic anti-representationalist critique: if at the moment you see blue, the external blue object no longer exists, then you never *directly perceive* blue—you only infer a dead past cause from an internal mental copy! Thus sahabhū-hetu (synchronous object-and-eye cooperation) is indispensable for authentic direct perception.',
    teachingTakeaway:
      'Saṃghabhadra rightly diagnoses the fatal epistemic vulnerability of Sautrāntika representationalism: once direct contact is lost, skepticism/idealism lurks right behind the veil.',
    distractorAnalysis: {
      1: {
        trapName: 'Velocity Absurdity',
        whyTempting: 'None.',
        refutation: 'Delay is one single kṣaṇa, not 100 years.',
      },
      2: {
        trapName: 'Pramāṇa Error',
        whyTempting: 'None.',
        refutation: 'Sautrāntikas explicitly rely on inference (anumāna) to know external objects (bāhyārthānumeyavāda)!',
      },
      3: {
        trapName: 'Asaṃskṛta Error',
        whyTempting: 'None.',
        refutation: 'Past objects become nothing in Sautrāntika, never ākāśa.',
      },
    },
  },
  {
    id: 'sv-q219',
    number: 219,
    tier: 'Intermediate',
    subfield: 'samghabhadra-defense',
    topic: 'Saṃghabhadra’s Refinement of Viprayukta-saṃskāra Reality',
    sourceAnchor: 'Nyāyānusāra ch. 12–14',
    stem: 'Against Vasubandhu’s complaint that viprayukta-saṃskāras like prāpti, sabhāgatā, and nāma-kāya cannot be observed independently like colors or sounds, what epistemological criterion does Saṃghabhadra use to prove their existence?',
    options: [
      'He claims yogis can touch prāpti with their physical fingertips',
      'He argues that just as an invisible sense-organ (cakṣur-indriya) is inferred as real from its indispensable causal-explanatory necessity (seeing ceases when the subtle organ is damaged), viprayuktas are legitimately established by causal-soteriological inference (anumāna) wherever rūpa and citta alone fail to explain observed phenomena',
      'He concedes they do not exist in reality',
      'He declares them visible exclusively to Brahmā',
    ],
    correctIndex: 1,
    correctExplanation:
      'Saṃghabhadra draws a brilliant parallel to the sense faculties (indriyas): even Sautrāntikas admit that translucent cakṣur-indriya is wholly invisible to the naked eye yet inferentially real because it explains seeing! Likewise, prāpti, jīvitendriya, and nāma-kāya are validly inferred reals required by coherent Abhidharma explanation.',
    teachingTakeaway:
      'Realism via "Inference to the Best Explanation": if invisible sense-faculties are real by causal necessity, invisible viprayuktas earn reality on the exact same epistemic grounds!',
    distractorAnalysis: {
      0: {
        trapName: 'Tangibility Error',
        whyTempting: 'None.',
        refutation: 'Viprayuktas are non-material and apratigha.',
      },
      2: {
        trapName: 'Nominalist Surrender',
        whyTempting: 'None.',
        refutation: 'Saṃghabhadra defends all 14 viprayuktas as dravya-sat.',
      },
      3: {
        trapName: 'Theistic/Cosmological Dodge',
        whyTempting: 'None.',
        refutation: 'Grounds them in philosophical reasoning, not Brahmā.',
      },
    },
  },
  {
    id: 'sv-q220',
    number: 220,
    tier: 'Expert',
    subfield: 'samghabhadra-defense',
    topic: 'Saṃghabhadra vs. Vasubandhu on "Sāmagrī" (Assemblage) Causation',
    sourceAnchor: 'Nyāyānusāra ch. 15–16, 52',
    stem: 'Why does Saṃghabhadra reject Vasubandhu’s view that "causal power" belongs merely to an abstract "assemblage" (sāmagrī) of conditions rather than real co-acting dharmas?',
    options: [
      'Because "assemblage" (sāmagrī) is merely a collective label (prajñapti-sat); if individual component dharmas lack real efficacy (kāritra/sāmarthya), summing zero real potencies inside a nominal label can never produce a real effect',
      'Because Saṃghabhadra denies that multiple conditions ever combine',
      'Because sāmagrī is the 15th viprayukta in Vaibhāṣika',
      'Because only one single dharma causes each effect',
    ],
    correctIndex: 0,
    correctExplanation:
      'Saṃghabhadra anticipates modern anti-nominalist metaphysics: calling conditions an "assemblage" (sāmagrī) cannot do causal work by itself if the assemblage is just a conceptual name! Real effects demand real causal properties (kāritra/sāmarthya) residing in the constituent dravyas themselves.',
    teachingTakeaway:
      'Saṃghabhadra’s rule: prajñapti cannot pull causal weight—causal work must always cash out in real dravya-properties!',
    distractorAnalysis: {
      1: {
        trapName: 'Single-Cause Fallacy',
        whyTempting: 'Critiques sāmagrī.',
        refutation: 'Vaibhāṣika strongly affirms multiple cooperating conditions—just insisting the causal power resides in the real dharmas, not a floating "assemblage."',
      },
      2: {
        trapName: 'Yogācāra 24-List Intrusion',
        whyTempting: 'Sāmagrī actually IS added to Yogācāra’s 24 viprayuktas!',
        refutation: 'Vaibhāṣika counts strictly 14 viprayuktas and excludes sāmagrī as a separate dharma.',
      },
      3: {
        trapName: 'Eka-hetu Contradiction',
        whyTempting: 'None.',
        refutation: 'Vaibhāṣika explicitly rejects single-cause production.',
      },
    },
  },
  {
    id: 'sv-q221',
    number: 221,
    tier: 'Intermediate',
    subfield: 'samghabhadra-defense',
    topic: 'Saṃghabhadra on Shape (Saṃsthāna) as Real Dravya',
    sourceAnchor: 'Nyāyānusāra ch. 2, 34',
    stem: 'How does Saṃghabhadra defend the Kaśmīra thesis that geometric shape (saṃsthāna, such as roundness or squareness) is a real dravya distinct from color (varṇa), against Vasubandhu’s claim that shape is just arranged color?',
    options: [
      'By claiming shape is audible sound',
      'By pointing out that we can apprehend shape (e.g., long/round) tactually in pitch darkness or visually at twilight when specific colors cannot be discriminated—proving shape has a distinct causal/perceptual profile from color alone',
      'By claiming blind people see colors with their skin',
      'By arguing shape is an unconditioned dharma',
    ],
    correctIndex: 1,
    correctExplanation:
      'Saṃghabhadra (echoing AKBh I.10 debates) argues that seeing the faint silhouette of a jar in dim twilight without discerning whether it is blue or red—and recognizing bodily gestures (kāya-vijñapti) independently of skin color—proves saṃsthāna cannot reduce completely to varṇa (note: Sautrāntika replies twilight only fails to distinguish specific color-types, while tactile shape is merely inferred from sequential touch!).',
    teachingTakeaway:
      'Notice the philosophical sharpness: "silhouette in dim light" = Vaibhāṣika proof that shape ≠ color!',
    distractorAnalysis: {
      0: {
        trapName: 'Sense-Modal Nonsense',
        whyTempting: 'None.',
        refutation: 'Shape belongs to visible rūpa-āyatana.',
      },
      2: {
        trapName: 'Tactile-Color Fallacy',
        whyTempting: 'Blind people feel shape.',
        refutation: 'Tactile feeling grasps hardness/smoothness (spraṣṭavya), and Sautrāntikas say shape is inferred from touch, whereas Vaibhāṣikas say genuine saṃsthāna is strictly visual while tactile cues trigger mental inference!',
      },
      3: {
        trapName: 'Asaṃskṛta Error',
        whyTempting: 'Geometry sounds eternal.',
        refutation: 'Saṃsthāna is conditioned rūpa.',
      },
    },
  },
  {
    id: 'sv-q222',
    number: 222,
    tier: 'Advanced',
    subfield: 'samghabhadra-defense',
    topic: 'Why Does Saṃghabhadra Reject Sautrāntika’s "Subtle Seed" in Unconscious States?',
    sourceAnchor: 'Nyāyānusāra ch. 12–13',
    stem: 'If a Sautrāntika argues that karmic seeds (bīja) reside in the *body* (rūpa) during nirodha-samāpatti rather than in mind, how does Saṃghabhadra dismantle that physical-seed escape?',
    options: [
      'He agrees that physical muscles store unwholesome greed',
      'He argues that physical rūpa is morally indeterminate (avyākṛta) and non-intentional—it cannot store moral defilement-potential (like doubt or wrong view) or trigger the first post-cessation mental consciousness without violating the rule that mind cannot arise solely from insentient matter',
      'He says rocks also store karmic seeds',
      'He adopts Yogācāra’s ālayavijñāna instead',
    ],
    correctIndex: 1,
    correctExplanation:
      'In AKBh II.44, Vasubandhu cites early Sautrāntikas claiming mind and body mutually seed each other ("sendriya-kāya" holds mental seeds during nirodha-samāpatti). Saṃghabhadra blasts this: insentient physical matter lacks intentionality and moral defilement—letting matter alone generate consciousness collapses Buddhism into Cārvāka materialism!',
    teachingTakeaway:
      'Saṃghabhadra catches Sautrāntika between a rock and a hard place: put seeds in wholesome mind (contradiction), or put seeds in body (materialism)!',
    distractorAnalysis: {
      0: {
        trapName: 'Capitulation Fiction',
        whyTempting: 'None.',
        refutation: 'Saṃghabhadra rejects physical mind-seeds completely.',
      },
      2: {
        trapName: 'Animist Error',
        whyTempting: 'None.',
        refutation: 'Absurd.',
      },
      3: {
        trapName: 'Yogācāra Swap',
        whyTempting: 'Yogācāra actually solves this exact dilemma with ālayavijñāna.',
        refutation: 'Saṃghabhadra uses sarvam asti + samanantara-pratyaya, never ālayavijñāna.',
      },
    },
  },
  {
    id: 'sv-q223',
    number: 223,
    tier: 'Expert',
    subfield: 'samghabhadra-defense',
    topic: 'Saṃghabhadra on Ālambana of "Empty Space" vs. Real Space',
    sourceAnchor: 'Nyāyānusāra ch. 2, 50',
    stem: 'How does Saṃghabhadra defend unconditioned ākāśa (space) as a real ultimate dharma against Sautrāntikas who claim "space" is merely the non-existence of tangible resistance (sparśābhāva-mātra)?',
    options: [
      'He admits space is nothing at all',
      'He argues that sheer non-existence (abhāva) cannot serve as an ālambana of true cognition or explain why light, birds, and matter move unimpededly in real spatial expanses—and cites sūtras affirming ākāśa as real support where wind rests',
      'He reclassifies ākāśa as visible darkness',
      'He identifies ākāśa with the 14th viprayukta',
    ],
    correctIndex: 1,
    correctExplanation:
      'Consistent with his anti-abhāva realism, Saṃghabhadra rejects Sautrāntika’s "space = mere absence of obstacles": an absence is pure nothingness and cannot be an object of positive knowledge or account for the canonical sūtra teaching that the great wind-circle rests in real ākāśa. Hence unconditioned ākāśa has positive non-obstructive svabhāva (anāvaraṇa).',
    teachingTakeaway:
      'Across all three asaṃskṛtas, Saṃghabhadra enforces one principle: "absence" cannot explain real knowledge or real freedom—there must be a positive unconditioned dravya.',
    distractorAnalysis: {
      0: {
        trapName: 'Sautrāntika Concession',
        whyTempting: 'None.',
        refutation: 'Saṃghabhadra defends ākāśa as dravya-sat.',
      },
      2: {
        trapName: 'Ākāśa-dhātu Confusion',
        whyTempting: 'Ākāśa-dhātu IS light and darkness.',
        refutation: 'Saṃghabhadra carefully keeps unconditioned ākāśa distinct from visible ākāśa-dhātu.',
      },
      3: {
        trapName: 'Category Error',
        whyTempting: 'None.',
        refutation: 'Ākāśa is asaṃskṛta, not conditioned viprayukta.',
      },
    },
  },
  {
    id: 'sv-q224',
    number: 224,
    tier: 'Intermediate',
    subfield: 'samghabhadra-defense',
    topic: 'Saṃghabhadra’s Rebuttal to "Pratisaṃkhyā-nirodha Is Mere Absence of Defilements"',
    sourceAnchor: 'Nyāyānusāra ch. 17, 50; AKBh II.55',
    stem: 'Vasubandhu (as Sautrāntika) argues in AKBh II.55 that Nirvāṇa (pratisaṃkhyā-nirodha) is merely the *non-arising* (abhāva) of future suffering and defilements—just as an extinguished flame simply stops. Why does Saṃghabhadra reject this "mere cessation/absence" view of Nirvāṇa?',
    options: [
      'Because he believes Nirvāṇa is an eternal celestial paradise filled with golden palaces',
      'Because calling the supreme goal of the Buddhist path "sheer nothingness" (abhāva) degrades the highest Noble Truth (Nirodha-satya) into zero, violates sūtras calling Nirvāṇa the supreme real dharma ("paramārtha-kuśala" / "kṣema"), and makes Nirvāṇa incapable of serving as ālambana-pratyaya for the Path of Seeing',
      'Because he believes Nirvāṇa is conditioned',
      'Because he equates Nirvāṇa with ālayavijñāna',
    ],
    correctIndex: 1,
    correctExplanation:
      'In Nyāyānusāra ch. 17 & 50, Saṃghabhadra fiercely attacks Sautrāntika’s reduction of Nirvāṇa to non-existence: during the 3rd Noble Truth moments of darśana-mārga, the yogi directly cognizes Cessation (nirodha-satya) as ālambana-pratyaya! Since total nothingness cannot be an ālambana or "the supreme among all dharmas" (as taught in the sūtras), pratisaṃkhyā-nirodha must be a real existent unconditioned entity.',
    teachingTakeaway:
      'Notice the theological stakes: for Vaibhāṣika, Sautrāntika’s Nirvāṇa-as-mere-absence looks dangerously close to annihilationism (ucchedavāda)!',
    distractorAnalysis: {
      0: {
        trapName: 'Popular Heaven Myth',
        whyTempting: 'Pure Land imagery.',
        refutation: 'Vaibhāṣika Nirvāṇa is austere unconditioned disjunction, never a physical paradise.',
      },
      2: {
        trapName: 'Conditioned Error',
        whyTempting: 'None.',
        refutation: 'Nirvāṇa is strictly asaṃskṛta.',
      },
      3: {
        trapName: 'Yogācāra Confusion',
        whyTempting: 'None.',
        refutation: 'No ālayavijñāna in Vaibhāṣika.',
      },
    },
  },
  {
    id: 'sv-q225',
    number: 225,
    tier: 'Advanced',
    subfield: 'samghabhadra-defense',
    topic: 'Saṃghabhadra on Threefold Knowledge of Past, Present, Future',
    sourceAnchor: 'Nyāyānusāra ch. 50–52',
    stem: 'How does Saṃghabhadra use the canonical statement "The Buddha knows past, present, and future dharmas" against Sautrāntikas?',
    options: [
      'He argues that if past and future dharmas were absolute non-entities, the Buddha’s "omniscience of the three times" would collapse into knowing nothing at all regarding the past and future, or knowing only present hallucinations',
      'He argues the Buddha only knows present dharmas',
      'He claims the Buddha’s mind is unconditioned',
      'He rejects the Buddha’s knowledge of the future',
    ],
    correctIndex: 0,
    correctExplanation:
      'Saṃghabhadra presses a devastating epistemic corollary against presentists: genuine knowledge (jñāna) must track truth and reality; if past and future are completely non-existent (asat), then either the Buddha knows nothing about past and future, or his "knowledge" takes non-existent fictions—undermining the Buddha’s veracity.',
    teachingTakeaway:
      'Compare this directly to modern truthmaker objections against presentism in analytic metaphysics (Bigelow, Sider, Cameron)!',
    distractorAnalysis: {
      1: {
        trapName: 'Presentist Error',
        whyTempting: 'None.',
        refutation: 'Contradicts Sarvāstivāda.',
      },
      2: {
        trapName: 'Asaṃskṛta Mind Error',
        whyTempting: 'Tathāgatagarbha sounds eternal.',
        refutation: 'In Vaibhāṣika, even the Buddha’s jñāna is conditioned anāsrava consciousness.',
      },
      3: {
        trapName: 'Open-Theism Projection',
        whyTempting: 'Modern open-theism limits future knowledge.',
        refutation: 'Sarvāstivāda affirms Buddha’s knowledge of past and future.',
      },
    },
  },
  {
    id: 'sv-q226',
    number: 226,
    tier: 'Expert',
    subfield: 'samghabhadra-defense',
    topic: 'What Is "Anupalabdhi" / "Sāmānya-grāha" in Saṃghabhadra’s Negative-Judgment Reply?',
    sourceAnchor: 'Nyāyānusāra ch. 50–51',
    stem: 'When we recognize "Sound is not present in this silent room," how does Saṃghabhadra analyze the ālambana-condition of that cognition without conceding cognitions of pure nothingness?',
    options: [
      'By claiming silence is an audible sound',
      'By explaining that cognition directly apprehends the real present silent room (lacking sound) together with the real past/future sound-concept and the real nāma-kāya "sound," framing the relational judgment "not here"—so every cognitive constituent remains grounded in real dharmas',
      'By conceding non-existence is a 76th real dharma',
      'By denying we can ever notice silence',
    ],
    correctIndex: 1,
    correctExplanation:
      'Saṃghabhadra avoids positing an ugly "real non-existence entity" (unlike Nyāya-Vaiśeṣika’s abhāva-padārtha!): noticing silence takes real positive constituents—the present quiet place, real remembered/known sound-types, and real linguistic nāma-kāyas—apprehended comparatively.',
    teachingTakeaway:
      'Compare Vaibhāṣika (no separate abhāva category; decompose negations into positive dravyas + nāma-kāyas) with Nyāya-Vaiśeṣika (makes abhāva a 7th real category!).',
    distractorAnalysis: {
      0: {
        trapName: 'Paradoxical Pun',
        whyTempting: 'None.',
        refutation: 'Silence is not sound.',
      },
      2: {
        trapName: 'Nyāya-Vaiśeṣika Confusion',
        whyTempting: 'Nyāya-Vaiśeṣika treats abhāva as a real category.',
        refutation: 'Vaibhāṣika strictly keeps 75 dharmas and refuses to add abhāva as a 76th.',
      },
      3: {
        trapName: 'Phenomenological Denial',
        whyTempting: 'None.',
        refutation: 'Absurd.',
      },
    },
  },
  {
    id: 'sv-q227',
    number: 227,
    tier: 'Intermediate',
    subfield: 'samghabhadra-defense',
    topic: 'Saṃghabhadra on Whether Past/Future Dharmas Have "Sāmarthya" Even Without Kāritra',
    sourceAnchor: 'Nyāyānusāra ch. 52',
    stem: 'In Saṃghabhadra’s Neo-Vaibhāṣika ontology, what prevents a future dharma’s sāmarthya (capacity) from prematurely forcing its fruit into existence before the present moment arrives?',
    options: [
      'Future dharmas actually have zero sāmarthya; only past dharmas have sāmarthya',
      'Sāmarthya includes passive/referential or cooperative assisting power (such as serving as an ālambana-object of prophecy or awaiting condition-assembly), whereas the actual initiation/projection of a new fruit-stream (phalākṣepa) belongs strictly to present kāritra when full conditions converge',
      'Future dharmas are blocked by ākāśa until they explode',
      'Only wholesome future dharmas have sāmarthya',
    ],
    correctIndex: 1,
    correctExplanation:
      'Saṃghabhadra carefully calibrates sāmarthya so it never usurps present kāritra: a future dharma can serve as an ālambana of prophetic knowledge (passive/relational sāmarthya) yet cannot actively project a fruit (kāritra) until present causes assemble.',
    teachingTakeaway:
      'Only present kāritra projects a fruit; past/future sāmarthya supports cognitive reference and auxiliary conditioning.',
    distractorAnalysis: {
      0: {
        trapName: 'Future-Exclusion Error',
        whyTempting: 'Past karma seems active.',
        refutation: 'Future dharmas serve as ālambana for anticipation/prophecy—so they exert sāmarthya as cognitive objects!',
      },
      2: {
        trapName: 'Ākāśa Obstruction Contradiction',
        whyTempting: 'None.',
        refutation: 'Ākāśa never blocks anything.',
      },
      3: {
        trapName: 'Moral Bias',
        whyTempting: 'None.',
        refutation: 'Applies neutrally across moral classes.',
      },
    },
  },
  {
    id: 'sv-q228',
    number: 228,
    tier: 'Advanced',
    subfield: 'samghabhadra-defense',
    topic: 'Why Does Saṃghabhadra Defend the 16-Moment Gradual Darśana-mārga?',
    sourceAnchor: 'Nyāyānusāra ch. 61–64; AKBh VI.25–30',
    stem: 'How does Saṃghabhadra defend the Vaibhāṣika 16-moment gradual Path of Seeing (anupūrvābhisamaya) against schools claiming all Four Noble Truths are penetrated in one single instant (ekābhisamaya)?',
    options: [
      'By claiming the Four Noble Truths have completely unrelated contradictions',
      'Because Suffering, Origin, Cessation, and Path possess distinct objective characteristics (lakṣaṇa) and distinct realms (kāma vs. rūpa/ārūpya)—and since one citta can take only one structured aspect (ākāra) per instant, penetrating all four truths requires sequential distinct moments',
      'Because 16 is a sacred Vedic number',
      'Because Arhats do not penetrate Cessation at all',
    ],
    correctIndex: 1,
    correctExplanation:
      'True to Vaibhāṣika single-citta/single-ākāra discipline (saṃprayuktaka-hetu), one moment of consciousness cannot simultaneously take Suffering (impermanent/empty), Origin (cause), Cessation (peaceful unconditioned), and Path (delivering) with their distinct ākāras and realm-targets; hence gradual sequential penetration (8 kṣāntis + 8 jñānas) is psychologically mandatory!',
    teachingTakeaway:
      'Notice how "1 citta = 1 ākāra per moment" structurally dictates the entire 16-moment soteriology!',
    distractorAnalysis: {
      0: {
        trapName: 'Fragmentation Error',
        whyTempting: 'None.',
        refutation: 'The Four Truths are deeply interconnected.',
      },
      2: {
        trapName: 'Numerology Myth',
        whyTempting: 'None.',
        refutation: '16 comes strictly from 4 Truths × (dharma + anvaya) × (kṣānti + jñāna).',
      },
      3: {
        trapName: 'Soteriological Absurdity',
        whyTempting: 'None.',
        refutation: 'Every Stream-Winner penetrates all Four Truths in darśana-mārga.',
      },
    },
  },
  {
    id: 'sv-q229',
    number: 229,
    tier: 'Expert',
    subfield: 'samghabhadra-defense',
    topic: 'Saṃghabhadra’s Legacy on Direct Realism vs. Later Indian Buddhism',
    sourceAnchor: 'Nyāyānusāra (T 1562); Dignāga–Śāntarakṣita citations',
    stem: 'In the sweeping arc of Indian Buddhist philosophy from the 5th to 8th centuries, why does Saṃghabhadra’s Nyāyānusāra hold enduring historical importance even outside Kaśmīra?',
    options: [
      'It became the foundational scripture of Zen monasteries in Japan',
      'It articulated the most rigorous defense of external atomic aggregate perception (saṃcaya) and non-reflexive direct realism—providing the exact high-water mark against which Dignāga (Ālambanaparīkṣā), Dharmakīrti, and Śāntarakṣita forged Mahāyāna epistemology',
      'It converted Nāgārjuna back to Abhidharma realism',
      'It introduced Sanskrit grammar to Sri Lanka',
    ],
    correctIndex: 1,
    correctExplanation:
      'Even after Mahāyāna pramāṇa and Madhyamaka rose to prominence in India, Saṃghabhadra’s refined Vaibhāṣika realism remained the premier realist foil: Dignāga’s Ālambanaparīkṣā targets his saṃcaya theory, Xuanzang translated both his works in China, and Tang Jushe masters used Nyāyānusāra as the gold standard of orthodox Abhidharma.',
    teachingTakeaway:
      'Vaibhāṣika did not die with Vasubandhu—Saṃghabhadra sharpened it into the formidable realist interlocutor that shaped Dignāga’s revolution.',
    distractorAnalysis: {
      0: {
        trapName: 'Sectarian Confusion',
        whyTempting: 'Xuanzang translated it in Tang China.',
        refutation: 'Chan/Zen focuses on Prajñāpāramitā/Tathāgatagarbha, not 80-fascicle Abhidharma scholasticism.',
      },
      2: {
        trapName: 'Reverse Chronology Error',
        whyTempting: 'None.',
        refutation: 'Nāgārjuna lived ~300 years before Saṃghabhadra.',
      },
      3: {
        trapName: 'Geographical Error',
        whyTempting: 'None.',
        refutation: 'Sri Lanka remained Theravāda Pāli.',
      },
    },
  },
  {
    id: 'sv-q230',
    number: 230,
    tier: 'Intermediate',
    subfield: 'samghabhadra-defense',
    topic: 'Saṃghabhadra on Why "Past" Dharmas Are Still Real Without Spatial Relocation',
    sourceAnchor: 'Nyāyānusāra ch. 50–52',
    stem: 'When Sautrāntikas mock sarvam asti by asking "Where do future dharmas sit before arriving, and where do past dharmas pile up after passing?", how does Saṃghabhadra reply?',
    options: [
      'He locates the future above Mount Sumeru and the past beneath the ocean',
      'He rejects the spatial metaphor as a category mistake: non-material temporal status (kāritra not yet exercised vs. already ceased) involves zero spatial movement—just as a melody’s unplayed notes are not hiding inside a box before being sung',
      'He admits past dharmas float inside unconditioned ākāśa as dust',
      'He abandons past and future existence',
    ],
    correctIndex: 1,
    correctExplanation:
      'Saṃghabhadra dismisses the "where do they go?" objection as a naive spatialization of time: dharmas do not commute geographically from a future warehouse to a present stage! Only their functional kāritra condition changes without any spatial locomotion.',
    teachingTakeaway:
      'Spatializing time ("where are past dharmas stored?") is a classic category mistake exposed by Saṃghabhadra.',
    distractorAnalysis: {
      0: {
        trapName: 'Mythological Literalism',
        whyTempting: 'Sumeru is cosmic center.',
        refutation: 'Completely absent from Vaibhāṣika ontology.',
      },
      2: {
        trapName: 'Dust-in-Space Caricature',
        whyTempting: 'Mocking pan-temporalism.',
        refutation: 'Conditioned mental dharmas aren’t spatial at all, and physical dharmas don’t stack up in space.',
      },
      3: {
        trapName: 'Presentist Surrender',
        whyTempting: 'None.',
        refutation: 'Saṃghabhadra defends sarvam asti.',
      },
    },
  },
  {
    id: 'sv-q231',
    number: 231,
    tier: 'Advanced',
    subfield: 'samghabhadra-defense',
    topic: 'Saṃghabhadra on Buddhavacana & Linguistic Kāyas',
    sourceAnchor: 'Nyāyānusāra ch. 1, 14',
    stem: 'Why does Saṃghabhadra fiercely defend Kaśmīra orthodoxy’s claim that the Buddha’s teaching (Buddhavacana) consists essentially of nāma-pada-vyañjana-kāyas (viprayukta) rather than mere acoustic vocal sounds (śabda)?',
    options: [
      'Because he believes the Buddha never spoke aloud with his mouth',
      'Because if Buddhavacana were merely ephemeral sound-vibrations, then non-verbal beings, parrots, or meaningless acoustic echoes would possess the Dharma—and the same Dharma could not remain invariant across translations, recitations, and speakers',
      'Because nāma-kāyas are eternal Vedic sounds',
      'Because śabda is unconditioned',
    ],
    correctIndex: 1,
    correctExplanation:
      'Saṃghabhadra argues that acoustic vibration (śabda) is mere physical air-striking shared by thunder and nonsense; what makes the Buddha’s teaching *Dharma* (meaningful soteriological propositions) is the objective semantic structure (nāma/pada/vyañjana-kāya) conveyed by speech.',
    teachingTakeaway:
      'Distinguishing meaningless noise (śabda) from semantic truth-bearing propositions (pada-kāya) is why Saṃghabhadra fights so hard for linguistic viprayuktas.',
    distractorAnalysis: {
      0: {
        trapName: 'Docetic Mahāyāna Intrusion',
        whyTempting: 'Some Mahāyāna texts say the Buddha never spoke a word.',
        refutation: 'Vaibhāṣika affirms the historical Buddha literally spoke aloud (vāg-vijñapti), manifesting real nāma-kāyas.',
      },
      2: {
        trapName: 'Mīmāṃsā Confusion',
        whyTempting: 'Eternal word.',
        refutation: 'Semantic kāyas remain conditioned saṃskāras.',
      },
      3: {
        trapName: 'Category Error',
        whyTempting: 'None.',
        refutation: 'Śabda is conditioned rūpa.',
      },
    },
  },
  {
    id: 'sv-q232',
    number: 232,
    tier: 'Expert',
    subfield: 'samghabhadra-defense',
    topic: 'Does Saṃghabhadra Accept "Two Conditions Alone" for Mental Cessation?',
    sourceAnchor: 'Nyāyānusāra ch. 12–13; AKBh II.44, II.64',
    stem: 'In Nyāyānusāra, when discussing how the two mind-stopping samāpattis arise (with 3 pratyayas: hetu, samanantara, adhipati), what nuance does Saṃghabhadra defend against Sautrāntikas?',
    options: [
      'That the mind entering nirodha-samāpatti acts as samanantara-pratyaya NOT for a simultaneous mind, but for the viprayukta-saṃskāra nirodha-samāpatti itself—which actively prevents new minds from arising until its duration ends',
      'That nirodha-samāpatti has ālambana-pratyaya',
      'That nirodha-samāpatti is unconditioned Nirvāṇa itself',
      'That only physical food produces nirodha-samāpatti',
    ],
    correctIndex: 0,
    correctExplanation:
      'A classic Abhidharma paradox: how can a *non-mental* viprayukta dharma (nirodha-samāpatti) have a *samanantara-pratyaya* (when normally only cittas succeed samanantara-pratyaya)? Saṃghabhadra and Vaibhāṣika explain that the entering citta vacates the mental slot *specifically* by giving rise to the blocking samāpatti-force (3 pratyayas: hetu, samanantara, adhipati—no ālambana!), and later serves as samanantara-pratyaya for the emerging citta!',
    teachingTakeaway:
      'The 2 samāpattis are the ONLY non-mental dharmas in all of Vaibhāṣika that arise via samanantara-pratyaya!',
    distractorAnalysis: {
      1: {
        trapName: 'Ālambana Violation',
        whyTempting: 'Mind-related attainment.',
        refutation: 'Because the samāpattis are non-mental (acittaka), they have NO ālambana-pratyaya (hence 3, not 4!).',
      },
      2: {
        trapName: 'Theravāda/Sautrāntika Confusion',
        whyTempting: 'Nirodha sounds like Nirvāṇa.',
        refutation: 'Vaibhāṣika sharply distinguishes conditioned nirodha-samāpatti (temporary pause) from unconditioned pratisaṃkhyā-nirodha.',
      },
      3: {
        trapName: 'Physicalist Error',
        whyTempting: 'None.',
        refutation: 'Absurd.',
      },
    },
  },
  {
    id: 'sv-q233',
    number: 233,
    tier: 'Intermediate',
    subfield: 'samghabhadra-defense',
    topic: 'Saṃghabhadra vs. Vasubandhu on "Who Attains Liberation?"',
    sourceAnchor: 'Nyāyānusāra ch. 12; AKBh IX (Pudgalapratiṣedha)',
    stem: 'Despite their fierce battles over sarvam asti, prāpti, and avijñapti, on what core Buddhist tenet do Saṃghabhadra and Vasubandhu stand in complete solidarity?',
    options: [
      'Both agree that past and future dharmas exist eternally',
      'Both rigorously reject any permanent ātman or Pudgalavāda "person" (pudgala) over and above the conditioned skandhas/dharmas, affirming anātman and dependent origination',
      'Both agree that external atoms do not exist',
      'Both agree that ālayavijñāna is the eighth consciousness',
    ],
    correctIndex: 1,
    correctExplanation:
      'Both Kaśmīra Vaibhāṣikas (Vijñānakāya ch. 2, Saṃghabhadra) and Vasubandhu (AKBh IX Pudgalaviniścaya) unite fiercely against Nyāya/Sāṃkhya ātman and Vātsīputrīya pudgala—their family feud is strictly over whether anti-ātman dharma-analysis requires pan-temporal dravyas and viprayuktas or present moment-streams and bījas.',
    teachingTakeaway:
      'Never lose sight of the shared Buddhist horizon: Vaibhāṣika vs. Sautrāntika is an intra-anātman debate over the cleanest metaphysical mechanics.',
    distractorAnalysis: {
      0: {
        trapName: 'Sarvam Asti Consensus Myth',
        whyTempting: 'Both are in the Kośa.',
        refutation: 'Vasubandhu forcefully rejects sarvam asti in AKBh V.25–27.',
      },
      2: {
        trapName: 'Yogācāra Over-extension',
        whyTempting: 'Vasubandhu later writes Viṃśatikā.',
        refutation: 'Neither Saṃghabhadra nor Kośabhāṣya-Sautrāntika denies external matter.',
      },
      3: {
        trapName: 'Ālaya Consensus Myth',
        whyTempting: 'None.',
        refutation: 'Both schools in the Kośa/Nyāyānusāra operate strictly with six consciousnesses.',
      },
    },
  },
  {
    id: 'sv-q234',
    number: 234,
    tier: 'Basic',
    subfield: 'samghabhadra-defense',
    topic: 'Saṃghabhadra’s Doctrinal Allegiance',
    sourceAnchor: 'Nyāyānusāra (T 1562)',
    stem: 'Which historical role best summarizes Master Saṃghabhadra’s place in Buddhist intellectual history?',
    options: [
      'The founder of the Sautrāntika school',
      'The preeminent 5th-century Neo-Vaibhāṣika defender of Kaśmīra Sarvāstivāda orthodoxy against Vasubandhu and Śrīlāta',
      'The translator who brought Pāli Abhidhamma to Tibet',
      'The first commentator on Nāgārjuna’s Mūlamadhyamakakārikā',
    ],
    correctIndex: 1,
    correctExplanation:
      'Saṃghabhadra (c. 5th c. CE) stands as the greatest Neo-Vaibhāṣika systematizer and apologist, defending and analytically upgrading Kaśmīra realism in the Nyāyānusāra and Samayapradīpikā.',
    teachingTakeaway:
      'Saṃghabhadra = Kaśmīra’s supreme champion of refined Vaibhāṣika realism.',
    distractorAnalysis: {
      0: {
        trapName: 'Opponent Swap',
        whyTempting: 'He debated Sautrāntikas constantly.',
        refutation: 'Kumāralāta/Śrīlāta represent early Sautrāntika; Saṃghabhadra is their fiercest Vaibhāṣika adversary.',
      },
      2: {
        trapName: 'Tibetan/Pāli Confusion',
        whyTempting: 'None.',
        refutation: 'Saṃghabhadra worked in Sanskrit in North India/Kaśmīra.',
      },
      3: {
        trapName: 'Madhyamaka Swap',
        whyTempting: 'None.',
        refutation: 'Completely unrelated to MMK commentaries.',
      },
    },
  },
  {
    id: 'sv-q235',
    number: 235,
    tier: 'Expert',
    subfield: 'samghabhadra-defense',
    topic: 'Saṃghabhadra’s Distinction on "Svalakṣaṇa" vs. "Prajñapti" in Aggregate Perception',
    sourceAnchor: 'Nyāyānusāra ch. 4',
    stem: 'When defending direct sensory perception of external objects against the objection that single atoms are invisible, what dual condition must a physical collection satisfy in Saṃghabhadra’s saṃcaya theory?',
    options: [
      'It must be blessed by a Buddha and shaped like a lotus',
      'Its constituent atoms must be real dravyas (preserving ontological realism) AND assembled densely in cooperative spatial unity (saṃcaya) so they jointly trigger the sense-organ’s threshold without turning the aggregate itself into a new 76th substance',
      'Each single atom must expand to the size of a mountain',
      'It must turn into an internal mental image (ākāra) before entering the eye',
    ],
    correctIndex: 1,
    correctExplanation:
      'Saṃghabhadra’s saṃcaya realism balances two demands: (1) avoid inventing a new "whole-substance" (unlike Vaiśeṣika’s avayavin, which Vaibhāṣikas reject!), while (2) showing how real adjacent atoms collectively possess threshold-crossing perceptual efficacy (unlike sheer ungrounded fictions).',
    teachingTakeaway:
      'Notice the middle way in mereology: Vaibhāṣika rejects both Vaiśeṣika’s real whole-substance (avayavin) AND Sautrāntika’s internal-veil representationalism!',
    distractorAnalysis: {
      0: {
        trapName: 'Devotional Fiction',
        whyTempting: 'None.',
        refutation: 'Pure physical-epistemic theory.',
      },
      2: {
        trapName: 'Size Absurdity',
        whyTempting: 'None.',
        refutation: 'Paramāṇus remain minimal.',
      },
      3: {
        trapName: 'Representationalist Swap',
        whyTempting: 'Sautrāntika/Dignāga move.',
        refutation: 'Saṃghabhadra rejects internal representational ākāras.',
      },
    },
  },
  {
    id: 'sv-q236',
    number: 236,
    tier: 'Intermediate',
    subfield: 'seventy-five-dharmas',
    topic: 'Comparative Abhidharma: 75 vs. 82 vs. 100 Dharmas',
    sourceAnchor: 'Abhidharmakośa vs. Abhidhammatthasaṅgaha vs. Baifa Mingmen Lun',
    stem: 'Comparing the three great Buddhist Abhidharma inventories—Vaibhāṣika (75), Theravāda (82), and Yogācāra (100)—which category is COMPLETELY ABSENT from Theravāda yet present in both Vaibhāṣika (14) and Yogācāra (24)?',
    options: [
      'Rūpa (matter)',
      'Cittaviprayukta-saṃskāra (conditioning forces disjoined from mind and matter)',
      'Caitta / Cetasika (mental factors)',
      'Asaṃskṛta / Nibbāna (unconditioned)',
    ],
    correctIndex: 1,
    correctExplanation:
      'Theravāda classifies all 82 paramattha dhammas strictly into 4 categories: citta (1), cetasika (52), rūpa (28), and nibbāna (1)—completely rejecting the cittaviprayukta-saṃskāra category! Both Vaibhāṣika (14) and Yogācāra (24, treated as nominal designations of mind/matter states) retain the fivefold Pañcavastuka architecture.',
    teachingTakeaway:
      'Theravāda = 4 ultimate categories (no viprayuktas); Vaibhāṣika & Yogācāra = 5 Pañcavastuka categories (with 14 and 24 viprayuktas respectively).',
    distractorAnalysis: {
      0: {
        trapName: 'Rūpa Error',
        whyTempting: 'None.',
        refutation: 'Theravāda has 28 rūpas.',
      },
      2: {
        trapName: 'Cetasika Error',
        whyTempting: 'None.',
        refutation: 'Theravāda has 52 cetasikas.',
      },
      3: {
        trapName: 'Asaṃskṛta Error',
        whyTempting: 'Theravāda rejects ākāśa and apratisaṃkhyā-nirodha.',
        refutation: 'Theravāda still retains 1 unconditioned dharma (Nibbāna), whereas viprayuktas are 0.',
      },
    },
  },
  {
    id: 'sv-q237',
    number: 237,
    tier: 'Advanced',
    subfield: 'causation-epistemology',
    topic: 'Comparative Material Cluster: Vaibhāṣika Octad vs. Theravāda Suddhaṭṭhaka',
    sourceAnchor: 'Abhidharmakośabhāṣya II.22 vs. Visuddhimagga XI / Abhidhammatthasaṅgaha VI',
    stem: 'Both Vaibhāṣika and Theravāda define the minimal unit of external inanimate matter as an inseparable eightfold octad containing the 4 great elements + color + odor + taste + ONE eighth factor. What differs in that eighth factor?',
    options: [
      'Vaibhāṣika places "spraṣṭavya" (tangibility) as the 8th item, whereas Theravāda places "ojā" (nutritive essence/nutriment) as the 8th item (because Theravāda treats tangibles directly as 3 of the 4 mahābhūtas, excluding water)',
      'Vaibhāṣika places sound, whereas Theravāda places space',
      'Vaibhāṣika places avijñapti, whereas Theravāda places jīvitendriya',
      'They are identical in all eight items',
    ],
    correctIndex: 0,
    correctExplanation:
      'A classic comparative gem: Vaibhāṣika’s 8-dravya cluster = 4 mahābhūtas + varṇa, gandha, rasa, spraṣṭavya; Theravāda’s suddhaṭṭhaka ("pure octad") = 4 mahābhūtas + vaṇṇa, gandha, rasa, ojā (nutriment)—because in Theravāda, phoṭṭhabba (tangibility) is not a separate derived item, and āpo (water/cohesion) is non-tangible!',
    teachingTakeaway:
      '8th item of the minimal octad: Vaibhāṣika = spraṣṭavya; Theravāda = ojā (nutriment)!',
    distractorAnalysis: {
      1: {
        trapName: 'Sound/Space Swap',
        whyTempting: 'Both are rūpa items.',
        refutation: 'Sound is excluded from silent rocks in both schools.',
      },
      2: {
        trapName: 'Living-Tissue Intrusion',
        whyTempting: 'Theravāda does have a jīvita-navaka (life-nonad)!',
        refutation: 'Jīvita is the 9th item for *living* matter in Theravāda, not the 8th item of the *pure* octad.',
      },
      3: {
        trapName: 'False Identity',
        whyTempting: 'Both have 8 items.',
        refutation: 'The 8th item sharply distinguishes the two traditions’ physics.',
      },
    },
  },
  {
    id: 'sv-q238',
    number: 238,
    tier: 'Intermediate',
    subfield: 'seventy-five-dharmas',
    topic: 'Comparative Psychology: Neutral Universals (7 vs. 10)',
    sourceAnchor: 'Abhidharmakośabhāṣya II.24 vs. Abhidhammatthasaṅgaha II',
    stem: 'Why can an unwholesome mind in Sarvāstivāda contain smṛti (mindfulness) and samādhi (concentration), whereas Theravāda Abhidhamma forbids sati in unwholesome cittas?',
    options: [
      'Because Sarvāstivāda encourages unwholesome deeds',
      'Because Sarvāstivāda classifies smṛti, samādhi, and mati/prajñā among the 10 morally neutral universal mahābhūmikas (defining baseline cognitive retention, focus, and discernment), whereas Theravāda classifies only 7 baseline factors as universal (sabbacittasādhāraṇa) and restricts sati and paññā exclusively to wholesome sobhana minds',
      'Because Theravāda has no mental factors at all',
      'Because smṛti is a viprayukta in Sarvāstivāda',
    ],
    correctIndex: 1,
    correctExplanation:
      'In Sarvāstivāda psychology, smṛti (non-forgetfulness/retention), samādhi (single-object mental convergence), and mati/prajñā (object-discrimination) are basic cognitive capacities present in every citta—so a thief stalking a target still possesses corrupted smṛti and samādhi. Theravāda restricts sati and paññā strictly to ethical sobhana states.',
    teachingTakeaway:
      '7 Theravāda universals vs. 10 Sarvāstivāda mahābhūmikas = a landmark psychological contrast explaining "wrong mindfulness" (micchā-sati / mithyā-smṛti).',
    distractorAnalysis: {
      0: {
        trapName: 'Moral Distortion',
        whyTempting: 'None.',
        refutation: 'Sarvāstivāda rigorously condemns unwholesome acts.',
      },
      2: {
        trapName: 'Factual Error',
        whyTempting: 'None.',
        refutation: 'Theravāda lists 52 cetasikas.',
      },
      3: {
        trapName: 'Category Error',
        whyTempting: 'None.',
        refutation: 'Smṛti is one of the 10 mahābhūmika caittas.',
      },
    },
  },
  {
    id: 'sv-q239',
    number: 239,
    tier: 'Advanced',
    subfield: 'sarvam-asti',
    topic: 'Mapping Nāgārjuna’s MMK Targets Directly onto Vaibhāṣika',
    sourceAnchor: 'Nāgārjuna, Mūlamadhyamakakārikā ch. 1, 7, 15',
    stem: 'Which triad of Nāgārjuna’s Mūlamadhyamakakārikā chapters targets the exact structural pillars of Sarvāstivāda–Vaibhāṣika Abhidharma?',
    options: [
      'Chapters 1 (Four Pratyayas), 7 (Origination–Duration–Cessation + Jātijāti), and 15 (Svabhāva & Intrinsic Nature)',
      'Chapters 1 (Ālayavijñāna), 7 (Svasaṃvedana), and 15 (Apoha)',
      'Chapters 1 (Bhavaṅga), 7 (Hadayavatthu), and 15 (Cittavīthi)',
      'Chapters 1 (Trikāya), 7 (Tathāgatagarbha), and 15 (Indra’s Net)',
    ],
    correctIndex: 0,
    correctExplanation:
      'Nāgārjuna’s MMK engages classical Sanskrit Abhidharma—above all Sarvāstivāda—chapter by chapter: Chapter 1 critiques the four pratyayas (hetu, ālambana, samanantara, adhipati); Chapter 7 directly dismantles saṃskṛta-lakṣaṇas and secondary origination-of-origination (utpādotpāda / jātijāti!); and Chapter 15 refutes intrinsic svabhāva.',
    teachingTakeaway:
      'Mastering Vaibhāṣika Abhidharma is the indispensable prerequisite for reading Nāgārjuna’s Mūlamadhyamakakārikā accurately!',
    distractorAnalysis: {
      1: {
        trapName: 'Post-Nāgārjuna Anachronism',
        whyTempting: 'Major Mahāyāna doctrines.',
        refutation: 'Ālayavijñāna, svasaṃvedana, and apoha were systematized after Nāgārjuna.',
      },
      2: {
        trapName: 'Theravāda Anachronism',
        whyTempting: 'Abhidhamma terms.',
        refutation: 'MMK was written in Sanskrit against Northern Sanskrit Abhidharma (especially Sarvāstivāda), not Pāli Visuddhimagga terminology.',
      },
      3: {
        trapName: 'East Asian/Late Mahāyāna Anachronism',
        whyTempting: 'Famous Mahāyāna motifs.',
        refutation: 'Not the contents of MMK 1, 7, 15.',
      },
    },
  },
  {
    id: 'sv-q240',
    number: 240,
    tier: 'Expert',
    subfield: 'causation-epistemology',
    topic: 'Svalakṣaṇa Inversion: Vaibhāṣika vs. Dharmakīrti',
    sourceAnchor: 'Abhidharmakośabhāṣya I.2b, VI.14 vs. Pramāṇavārttika III',
    stem: 'How does the meaning of "svalakṣaṇa" undergo a radical conceptual inversion between Sarvāstivāda–Vaibhāṣika Abhidharma and Dignāga–Dharmakīrti’s Pramāṇa epistemology?',
    options: [
      'In Vaibhāṣika, svalakṣaṇa is a repeatable essential kind-nature (e.g., all fire-dharmas share heat-svalakṣaṇa across time), whereas in Dignāga–Dharmakīrti, svalakṣaṇa is a strictly unrepeatable, non-conceptual, momentary point-particular—demoting repeatable kind-essences to unreal conceptual universals (sāmānya-lakṣaṇa)',
      'In Vaibhāṣika, svalakṣaṇa is unreal, whereas in Dharmakīrti, svalakṣaṇa is eternal',
      'Both schools define svalakṣaṇa identically as a verbal universal',
      'Vaibhāṣika borrowed svalakṣaṇa directly from Dharmakīrti',
    ],
    correctIndex: 0,
    correctExplanation:
      'A quintessential doctoral distinction: in Vaibhāṣika, "heat" is the svalakṣaṇa of every fire-dharma (a real repeatable natural kind-essence), while "impermanence" is a true sāmānya-lakṣaṇa. In Dignāga–Dharmakīrti’s nominalist revolution, ANY shared repeatable trait ("heat across two fires") is demoted to a mental fiction (sāmānya-lakṣaṇa), restricting svalakṣaṇa strictly to the unique unrepeatable point-instant!',
    teachingTakeaway:
      'Vaibhāṣika svalakṣaṇa = repeatable essence-type; Dharmakīrti svalakṣaṇa = unrepeatable particular token!',
    distractorAnalysis: {
      1: {
        trapName: 'Reality Inversion',
        whyTempting: 'None.',
        refutation: 'Vaibhāṣika treats svalakṣaṇa as real; Dharmakīrti treats svalakṣaṇa as strictly momentary.',
      },
      2: {
        trapName: 'Nominalist Collapse',
        whyTempting: 'Same Sanskrit word.',
        refutation: 'They sit on opposite sides of the realism/nominalism divide.',
      },
      3: {
        trapName: 'Reverse Chronology',
        whyTempting: 'None.',
        refutation: 'Vaibhāṣika predates Dharmakīrti by over half a millennium.',
      },
    },
  },
  {
    id: 'sv-q241',
    number: 241,
    tier: 'Intermediate',
    subfield: 'canon-vibhasa',
    topic: 'Vaibhāṣika’s Placement in Tibetan Doxography (Grub mtha’)',
    sourceAnchor: 'Tibetan Grub mtha’ literature (Jetsün Chökyi Gyaltsen / Jangya Rolpai Dorje)',
    stem: 'In classical Tibetan monastic doxography (grub mtha’, "Tenets")—which arranges Buddhist philosophy into four ascending schools—how is Vaibhāṣika positioned relative to Sautrāntika, Cittamātra, and Madhyamaka?',
    options: [
      'As the highest pinnacle transcending Madhyamaka',
      'As the foundational first tier (Bye brag smra ba)—characterized by affirming external partless atoms, image-less direct perception (nirākāra), pan-temporal substantial existence (at least in classical 18-subschool descriptions), and rejecting svasaṃvedana—training students before climbing to Sautrāntika, Cittamātra, and Madhyamaka',
      'Excluded completely from Buddhist tenets as a non-Buddhist Hindu school',
      'Equated identically with Prāsaṅgika Madhyamaka',
    ],
    correctIndex: 1,
    correctExplanation:
      'Tibetan doxography places Vaibhāṣika (Bye brag smra ba) as the first of the four classical Buddhist philosophical systems: external-object realists affirming partless atoms and nirākāra perception without self-cognition (svasaṃvedana), paired with Sautrāntika (sākāra + svasaṃvedana) as the second Śrāvakayāna tenet system, before Mahāyāna Cittamātra and Madhyamaka.',
    teachingTakeaway:
      'Tibetan fourfold ladder: (1) Vaibhāṣika (externalist, nirākāra, no svasaṃvedana) → (2) Sautrāntika (externalist, sākāra, svasaṃvedana) → (3) Cittamātra → (4) Madhyamaka.',
    distractorAnalysis: {
      0: {
        trapName: 'Hierarchy Inversion',
        whyTempting: 'None.',
        refutation: 'Prāsaṅgika Madhyamaka holds the apex in Tibetan doxography.',
      },
      2: {
        trapName: 'Out-group Error',
        whyTempting: 'Critiqued for svabhāva.',
        refutation: 'Vaibhāṣika is strictly revered as an authentic Buddhist school holding the Three/Four Seals.',
      },
      3: {
        trapName: 'Identity Absurdity',
        whyTempting: 'None.',
        refutation: 'They occupy opposite ends of the fourfold ladder.',
      },
    },
  },
  {
    id: 'sv-q242',
    number: 242,
    tier: 'Advanced',
    subfield: 'viprayukta-samskaras',
    topic: 'From Vaibhāṣika Viprayuktas to Yogācāra’s 24 Viprayuktas',
    sourceAnchor: 'Abhidharmakośabhāṣya II.35 vs. Mahāyāna-śatadharma-prakāśamukha',
    stem: 'When Yogācāra expands the Pañcavastuka list from Vaibhāṣika’s 75 dharmas to 100 dharmas (expanding 14 viprayuktas to 24), what profound *ontological downgrade* do the viprayuktas undergo in Yogācāra compared to Vaibhāṣika?',
    options: [
      'Yogācāra promotes viprayuktas to eternal unconditioned realities',
      'Whereas Vaibhāṣika asserts all 14 viprayukta-saṃskāras are real ultimate dravya-entities, Yogācāra treats all 24 viprayuktas as purely nominal/conventional designations (prajñapti-sat) of changing phases in mind, mental factors, and matter',
      'Yogācāra eliminates viprayuktas completely down to zero',
      'Yogācāra classifies all 24 viprayuktas under physical rūpa',
    ],
    correctIndex: 1,
    correctExplanation:
      'A brilliant doctrinal twist: Vasubandhu’s Sautrāntika critique won the *ontological* battle inside Yogācāra! Yogācāra keeps and expands the pedagogical list (14 → 24, adding pṛthagjanatva, kāla, deśa, saṃkhyā, sāmagrī, etc.), yet explicitly defines ALL 24 viprayuktas as merely conceptual designations (prajñapti-sat) superimposed on mind/matter states—never ultimate dravyas!',
    teachingTakeaway:
      'Vaibhāṣika: 14 viprayuktas = REAL dravyas. Yogācāra: 24 viprayuktas = CONVENIENT prajñapti designations!',
    distractorAnalysis: {
      0: {
        trapName: 'Elevation Error',
        whyTempting: 'List grows from 14 to 24.',
        refutation: 'Bigger taxonomy ≠ stronger realism; Yogācāra deflates them to prajñapti.',
      },
      2: {
        trapName: 'Theravāda Confusion',
        whyTempting: 'Theravāda has 0 viprayuktas.',
        refutation: 'Yogācāra counts 24.',
      },
      3: {
        trapName: 'Materialization Error',
        whyTempting: 'None.',
        refutation: 'Yogācāra denies independent material atoms altogether.',
      },
    },
  },
  {
    id: 'sv-q243',
    number: 243,
    tier: 'Intermediate',
    subfield: 'sarvam-asti',
    topic: 'Truthmaker Problem: Why Presentists Struggle With Past-Tense Truths',
    sourceAnchor: 'Abhidharmakośabhāṣya V.25; Analytic Philosophy Comparisons',
    stem: 'In cross-cultural analytic philosophy, which famous contemporary metaphysical argument closely parallels the Sarvāstivāda defense of past reality against Sautrāntika presentism?',
    options: [
      'The Truthmaker Objection to Presentism: true propositions about the past (e.g., "The Buddha taught at Sārnāth") and genuine memories/causal explanations seem to require real ontological truthmakers—which pure presentism struggles to supply without positing mysterious present properties or Lucretian traces',
      'Behaviorist elimination of consciousness',
      'Moral relativism',
      'Solipsistic skepticism of other minds',
    ],
    correctIndex: 0,
    correctExplanation:
      'Vaibhāṣika’s dual-object and past-karma arguments anticipate the analytic Truthmaker Objection (Armstrong, Bigelow, Sider): if the past is literally nothing (asat), what makes past-tense historical truths or memories *true* rather than arbitrary? Sautrāntika’s bīja/santati-pariṇāma parallels "Lucretian" present-tense property-traces—which Saṃghabhadra attacks as disguised real entities!',
    teachingTakeaway:
      'Truthmaker realism (Vaibhāṣika) vs. Lucretian/seed presentism (Sautrāntika) bridges 5th-century Kaśmīra and 21st-century metaphysics effortlessly.',
    distractorAnalysis: {
      1: {
        trapName: 'Irrelevant Theory',
        whyTempting: 'None.',
        refutation: 'Vaibhāṣika is staunchly anti-behaviorist about citta/caittas.',
      },
      2: {
        trapName: 'Ethical Confusion',
        whyTempting: 'None.',
        refutation: 'Sarvāstivāda holds strict objective karmic law.',
      },
      3: {
        trapName: 'Solipsism Confusion',
        whyTempting: 'None.',
        refutation: 'Vaibhāṣika affirms real external worlds and telepathic knowledge of others’ minds (paracitta-jñāna).',
      },
    },
  },
  {
    id: 'sv-q244',
    number: 244,
    tier: 'Expert',
    subfield: 'seventy-five-dharmas',
    topic: 'Are There Any Wholesome Dharmas in Ārūpya-dhātu Without Avijñapti?',
    sourceAnchor: 'Abhidharmakośabhāṣya IV.13–17',
    stem: 'In the formless realm (ārūpya-dhātu), where all eleven rūpas—including avijñapti-rūpa—are absent, how can an Ārya still possess "pure outflow-free discipline" (anāsrava-saṃvara)?',
    options: [
      'Because in ārūpya-dhātu, discipline exists strictly as a mental quality or past-prāpti/future-prāpti? Actually, wait: in Vaibhāṣika, anāsrava-saṃvara is strictly anāsrava avijñapti-rūpa—does an ārūpya Ārya have anāsrava-saṃvara?',
      'In strict Kaśmīra Vaibhāṣika (AKBh IV.17), because anāsrava-saṃvara IS avijñapti-rūpa (dependent on the 4 mahābhūtas), an Ārya reborn in ārūpya-dhātu possesses anāsrava mental paths yet does NOT manifest active present anāsrava-saṃvara-rūpa there (having only past/future prāpti of kāma/rūpa discipline), whereas anāsrava mindfulness/morality continues mentally',
      'Because ārūpya-dhātu is filled with subtle visible gold atoms',
      'Because avijñapti-rūpa is actually a mental caitta',
    ],
    correctIndex: 1,
    correctExplanation:
      'A super-subtle doctrinal check from AKBh IV.17: because all saṃvara (including dhyāna- and anāsrava-saṃvara) is classified by Vaibhāṣikas as avijñapti-*rūpa*, and ārūpya-dhātu lacks the four mahābhūtas, there is NO present physical avijñapti-rūpa in ārūpya-dhātu! Instead, an ārūpya Ārya retains prāpti of past/future physical restraint (or mental non-transgression), illustrating how rigidly Vaibhāṣika enforces "avijñapti requires the 4 elements."',
    teachingTakeaway:
      'Even anāsrava-saṃvara is physical avijñapti-rūpa in Vaibhāṣika—proving how seriously the school takes material dependence on the 4 mahābhūtas!',
    distractorAnalysis: {
      0: {
        trapName: 'Hesitant Formulation',
        whyTempting: 'Looks like an unclear question stem.',
        refutation: 'Option 1 gives the exact canonical AKBh IV.17 ruling cleanly.',
      },
      2: {
        trapName: 'Realm Contradiction',
        whyTempting: 'Rūpa-dhātu has subtle matter.',
        refutation: 'Ārūpya-dhātu is wholly devoid of matter.',
      },
      3: {
        trapName: 'Category Error',
        whyTempting: 'Sautrāntika treats restraint mentally.',
        refutation: 'Vaibhāṣika strictly classifies saṃvara as avijñapti-rūpa.',
      },
    },
  },
  {
    id: 'sv-q245',
    number: 245,
    tier: 'Intermediate',
    subfield: 'four-masters-time',
    topic: 'Identifying the Master Without Studying Names: Analogy Match',
    sourceAnchor: 'Abhidharmakośabhāṣya V.25',
    stem: 'A philosopher explains: "Suppose a single bronze coin is placed on the units line of a merchant’s counting mat, then moved to the hundreds line. The bronze never transforms into silver, nor did it carry all values simultaneously—only its positional function changed." Which Vaibhāṣika theory is this?',
    options: [
      'Dharmatrāta’s bhāvānyathātva',
      'Vasumitra’s avasthānyathātva',
      'Ghoṣaka’s lakṣaṇānyathātva',
      'Buddhadeva’s anyonyathātva',
    ],
    correctIndex: 1,
    correctExplanation:
      'This directly paraphrases Vasumitra’s famous counting-token (vartikā) analogy for avasthānyathātva in AKBh V.25: the token’s material substance never changes, nor does it hold 1, 100, and 1,000 simultaneously; its positional condition (kāritra) alone shifts.',
    teachingTakeaway:
      'Positional value on a counting board = Vasumitra’s avasthānyathātva.',
    distractorAnalysis: {
      0: {
        trapName: 'Gold-Reshaping Trap',
        whyTempting: 'Metal analogy!',
        refutation: 'Gold molded into bowl/crown alters *shape/mode* (Dharmatrāta), whereas a counting token never changes shape—only its *board slot*!',
      },
      2: {
        trapName: 'Ghoṣaka Swap',
        whyTempting: 'None.',
        refutation: 'Ghoṣaka uses the attached-man analogy.',
      },
      3: {
        trapName: 'Buddhadeva Swap',
        whyTempting: 'None.',
        refutation: 'Buddhadeva uses the mother-daughter analogy.',
      },
    },
  },
  {
    id: 'sv-q246',
    number: 246,
    tier: 'Basic',
    subfield: 'seventy-five-dharmas',
    topic: 'Which Dharmas Are Both Unconditioned and Cognizable?',
    sourceAnchor: 'Abhidharmakośabhāṣya I.5–6, II.62',
    stem: 'In Vaibhāṣika epistemology, can an ordinary or noble mind genuinely cognize the three unconditioned dharmas (ākāśa, pratisaṃkhyā-nirodha, apratisaṃkhyā-nirodha)?',
    options: [
      'No; unconditioned dharmas lie completely beyond all consciousness',
      'Yes; all three asaṃskṛtas belong to dharma-āyatana and legitimately function as cognitive object-conditions (ālambana-pratyaya) for mental consciousness (manovijñāna)',
      'Only ākāśa can be seen by the physical eye; the two nirodhas are unknowable',
      'Only pratisaṃkhyā-nirodha is cognized; ākāśa is an illusion',
    ],
    correctIndex: 1,
    correctExplanation:
      'All 75 dharmas—including all 3 asaṃskṛtas inside dharma-āyatana—can serve as ālambana-pratyaya for manovijñāna. Indeed, directly realizing pratisaṃkhyā-nirodha (Cessation-truth) is essential to the 16-moment Path of Seeing!',
    teachingTakeaway:
      'Unconditioned = outside time and productive causation, NOT outside knowledge (ālambana)!',
    distractorAnalysis: {
      0: {
        trapName: 'Ineffability Overstatement',
        whyTempting: 'Mystical descriptions of Nirvāṇa.',
        refutation: 'If Nirvāṇa were uncognizable, Nirodha-satya could never be realized in darśana-mārga.',
      },
      2: {
        trapName: 'Ākāśa-Eye Fallacy',
        whyTempting: 'Confuses ākāśa with visible ākāśa-dhātu.',
        refutation: 'True unconditioned ākāśa is invisible to the physical eye.',
      },
      3: {
        trapName: 'Sautrāntika Half-Mix',
        whyTempting: 'None.',
        refutation: 'Vaibhāṣika treats all three asaṃskṛtas as real cognizable dravyas.',
      },
    },
  },
  {
    id: 'sv-q247',
    number: 247,
    tier: 'Advanced',
    subfield: 'viprayukta-samskaras',
    topic: 'Diagnosing an Argument About Sleep and Vow Continuity',
    sourceAnchor: 'Abhidharmakośabhāṣya II.36, IV.4; Nyāyānusāra ch. 35',
    stem: 'Suppose a scholar argues: "When a monk falls into dreamless sleep, he cannot rely on active mental volition (cetanā) to maintain his ordination; therefore, his moral discipline must endure either as subtle unmanifest matter (avijñapti-rūpa) or via mental seeds (bīja)." Which school defends the FIRST horn, and which defends the SECOND?',
    options: [
      'First horn (avijñapti-rūpa): Kaśmīra Vaibhāṣika; Second horn (bīja / non-forgetting cetanā-vāsanā): Sautrāntika',
      'First horn: Sautrāntika; Second horn: Vaibhāṣika',
      'First horn: Theravāda; Second horn: Vaibhāṣika',
      'First horn: Madhyamaka; Second horn: Pudgalavāda',
    ],
    correctIndex: 0,
    correctExplanation:
      'This exact divergence crystallizes AKBh IV.4 and Nyāyānusāra ch. 35: Vaibhāṣika preserves vow continuity physically via avijñapti-rūpa (supported by prāpti), whereas Sautrāntika rejects avijñapti-rūpa and preserves vow continuity via ongoing mental dispositions/seeds (cetanā-viśeṣa / bīja).',
    teachingTakeaway:
      'Dreamless sleep + vows = instant diagnostic fork between Vaibhāṣika (avijñapti-rūpa) and Sautrāntika (bīja/cetanā-vāsanā)!',
    distractorAnalysis: {
      1: {
        trapName: 'School Inversion',
        whyTempting: 'Swaps the two schools.',
        refutation: 'Vaibhāṣika champions avijñapti-rūpa; Sautrāntika champions bīja.',
      },
      2: {
        trapName: 'Theravāda Misattribution',
        whyTempting: 'Theravāda is also Abhidharma.',
        refutation: 'Theravāda rejects avijñapti-rūpa altogether, explaining sleep via bhavaṅga and moral restraint via virati-cetasikas.',
      },
      3: {
        trapName: 'Irrelevant Pairing',
        whyTempting: 'None.',
        refutation: 'Neither school defends avijñapti-rūpa or bīja in this classical Abhidharma form.',
      },
    },
  },
  {
    id: 'sv-q248',
    number: 248,
    tier: 'Expert',
    subfield: 'samghabhadra-defense',
    topic: 'Synthesis: Why Saṃghabhadra’s System Demands Four Pillars Together',
    sourceAnchor: 'Nyāyānusāra (passim)',
    stem: 'In Saṃghabhadra’s mature Neo-Vaibhāṣika architecture, which four doctrines interlock seamlessly so that removing any one threatens the rest?',
    options: [
      'Ālayavijñāna, trisvabhāva, apoha, and svasaṃvedana',
      'Sarvam asti (pan-temporal svabhāva), kāritra/sāmarthya distinction, prāpti/viprayukta realism, and sahabhū-hetu enabling nirākāra direct perception of saṃcaya aggregates',
      'Śūnyatā, catuṣkoṭi, two truths, and prasaṅga',
      'Bhavaṅga, hadayavatthu, 24 paccayas, and ekābhisamaya',
    ],
    correctIndex: 1,
    correctExplanation:
      'Saṃghabhadra’s architecture is an airtight mutual-support system: sarvam asti + kāritra/sāmarthya ground past karma, memory, and cross-gap samanantara-pratyaya; prāpti quarantines dormant defilements away from single-stream wholesome citta; and sahabhū-hetu grounds direct nirākāra perception of external atomic arrays (saṃcaya).',
    teachingTakeaway:
      'Understanding Vaibhāṣika as an *interlocking engineering system*—not a random grab-bag of lists—is the ultimate mark of mastery.',
    distractorAnalysis: {
      0: {
        trapName: 'Yogācāra–Pramāṇa Mashup',
        whyTempting: 'Four famous Sanskrit terms.',
        refutation: 'Every single one belongs to Yogācāra/Dignāga, opposed by Vaibhāṣika.',
      },
      2: {
        trapName: 'Madhyamaka Quartet',
        whyTempting: 'Four famous dialectic pillars.',
        refutation: 'Belongs to Nāgārjuna/Candrakīrti.',
      },
      3: {
        trapName: 'Theravāda Quartet',
        whyTempting: 'Four genuine Abhidhamma pillars.',
        refutation: 'Belongs strictly to Pāli Theravāda.',
      },
    },
  },
  {
    id: 'sv-q249',
    number: 249,
    tier: 'Intermediate',
    subfield: 'canon-vibhasa',
    topic: 'Why Did Vaibhāṣika Serve as the Springboard for Later Indian Philosophy?',
    sourceAnchor: 'Abhidharmakośabhāṣya; Viṃśatikā; Mūlamadhyamakakārikā; Ālambanaparīkṣā',
    stem: 'Which statement best captures the overarching historical significance of Sarvāstivāda–Vaibhāṣika realism within classical Indian and East Asian Buddhism?',
    options: [
      'It was an obscure minor sect whose texts disappeared before influencing any other Buddhist school',
      'By pushing pluralist dharma-realism, mereological atomism, and causal taxonomy to maximum systematic rigor, it forged the analytical vocabulary of Sanskrit Buddhism—serving as the essential dialectical foil for Madhyamaka, Sautrāntika, Yogācāra, and Pramāṇa',
      'It rejected all philosophy in favor of wordless Chan meditation',
      'It existed solely in Sri Lanka alongside Theravāda',
    ],
    correctIndex: 1,
    correctExplanation:
      'Sarvāstivāda–Vaibhāṣika was the heavyweight intellectual engine of Northwest Indian Buddhism: Nāgārjuna critiqued its four pratyayas and svabhāva, Vasubandhu built his Sautrāntika and Yogācāra critiques directly out of its Kośa/atomism dilemmas, Dignāga attacked Saṃghabhadra’s saṃcaya perception, and East Asian and Tibetan scholastics institutionalized its taxonomy for over a millennium.',
    teachingTakeaway:
      'Every higher Buddhist philosophical turn (Madhyamaka, Sautrāntika, Yogācāra, Pramāṇa) is directly responding to Sarvāstivāda–Vaibhāṣika questions.',
    distractorAnalysis: {
      0: {
        trapName: 'Obscurity Myth',
        whyTempting: 'Few Sanskrit originals survived whole.',
        refutation: 'Its Chinese, Tibetan, and Kośa footprint shaped virtually all Northern and East Asian Buddhism.',
      },
      2: {
        trapName: 'Chan Inversion',
        whyTempting: 'None.',
        refutation: 'Vaibhāṣika is the apex of systematic scholasticism.',
      },
      3: {
        trapName: 'Geographical Error',
        whyTempting: 'None.',
        refutation: 'Centered in Mathurā, Gandhāra, Bactria, and Kaśmīra.',
      },
    },
  },
  {
    id: 'sv-q250',
    number: 250,
    tier: 'Expert',
    subfield: 'samghabhadra-defense',
    topic: 'Capstone Synthesis: Identifying Five Authentic Vaibhāṣika Commitments Together',
    sourceAnchor: 'Abhidharmakośakārikā I–VI; Nyāyānusāra (T 1562)',
    stem: 'Which diagnostic profile belongs UNMISTAKABLY to orthodox Kaśmīra Sarvāstivāda–Vaibhāṣika—and to NO other classical Buddhist school?',
    options: [
      '82 dhammas, presentism, hadayavatthu, bhavaṅga, 1 unconditioned Nibbāna, no antarābhava',
      '75 dharmas, pan-temporal svabhāva differentiated by Vasumitra’s kāritra (refined by Saṃghabhadra’s kāritra/sāmarthya), 14 real viprayukta-saṃskāras (including prāpti), avijñapti-rūpa, 3 unconditioned dharmas, sahabhū-hetu, and nirākāra direct perception without svasaṃvedana',
      'Presentism, mental seeds (bīja), rejection of prāpti and avijñapti, ākāra-representationalism, and svasaṃvedana',
      '8 consciousnesses, 100 dharmas (24 nominal viprayuktas), 6 asaṃskṛtas including tathatā, and rejection of external atoms',
    ],
    correctIndex: 1,
    correctExplanation:
      'Every single marker in option 1 locks together exclusively for Kaśmīra Sarvāstivāda–Vaibhāṣika: 75 dravyas, sarvam asti via kāritra (plus Saṃghabhadra’s kāritra/sāmarthya), 14 real viprayukta-saṃskāras, physical avijñapti-rūpa, 3 asaṃskṛtas, simultaneous sahabhū-hetu, and image-less direct perception with anti-reflexivity (no svasaṃvedana).',
    teachingTakeaway:
      'Compare all four profiles side-by-side: Option 0 = Theravāda; Option 1 = Sarvāstivāda–Vaibhāṣika; Option 2 = Sautrāntika; Option 3 = Yogācāra!',
    distractorAnalysis: {
      0: {
        trapName: 'Theravāda Profile',
        whyTempting: 'Authentic classical Abhidhamma.',
        refutation: 'Unmistakably Pāli Theravāda Abhidhamma.',
      },
      2: {
        trapName: 'Sautrāntika Profile',
        whyTempting: 'Shares Kośa vocabulary.',
        refutation: 'Unmistakably Sautrāntika nominalism.',
      },
      3: {
        trapName: 'Yogācāra Profile',
        whyTempting: 'Inherits Pañcavastuka structure.',
        refutation: 'Unmistakably Yogācāra Vijñaptimātra.',
      },
    },
  },
];
