import type { CoreConcept, LexiconEntry, SubfieldOverview } from '../../../types/philosophy.ts';

export const addedPrimarySources: string[] = [
  'Dharmakīrti, Sambandhaparīkṣā (Examination of Relations) & Vṛtti',
  'Devendrabuddhi, Pramāṇavārttikapañjikā (earliest commentary on PV)',
  'Śākyabuddhi, Pramāṇavārttikaṭīkā (sub-commentary on Devendrabuddhi)',
  'Jinendrabuddhi, Viśālāmalavatī Pramāṇasamuccayaṭīkā (essential Sanskrit commentary on PS)',
  'Prajñākaragupta, Pramāṇavārttikālaṃkāra (Ornament of Pramāṇavārttika, defending citrādvaita)',
  'Kamalaśīla, Tattvasaṃgrahapañjikā (detailed commentary on Śāntarakṣita’s TS)',
  'Arcaṭa, Hetubinduṭīkā & Durvekamiśra, Hetubinduṭīkāloka / Dharmottarapradīpa',
  'Jñānaśrīmitra, Nibandhāvalī (esp. Apohaprakaraṇa, Kṣaṇabhaṅgādhyāya & Sākārasiddhiśāstra)',
  'Ratnakīrti, Nibandhāvalī (esp. Apohasiddhi, Kṣaṇabhaṅgasiddhi, Citrādvaitaprakāśavāda & Sarvajñasiddhi)',
  'Mokṣākaragupta, Tarkabhāṣā (11th–12th c. systematic handbook of Buddhist logic)',
  'Kumārila Bhaṭṭa, Ślokavārttika (esp. Pratyakṣasūtra, Apohavāda, Śūnyavāda & Nirālambanavāda)',
  'Udayana, Ātmatattvaviveka (Bauddhadhikkāra) & Nyāyakusumāñjali (Navya-Nyāya counter-treatises)',
];

export const subfields: SubfieldOverview[] = [
  {
    id: 'two-pramana-dualism',
    name: 'Two-Pramāṇa Dualism & Non-Dual Epistemic Act',
    summary:
      'Examines Dignāga’s foundational restructuring of Indian epistemology in Pramāṇasamuccaya Ch. 1: admitting strictly two pramāṇas (pratyakṣa and anumāna) grounded in two mutually exclusive object-domains (pramāṇavyavasthā), reducing verbal testimony (śabda) and analogy (upamāna) to inference, adding abhrānta in Dharmakīrti, and collapsing instrument and result (pramāṇa = pramāṇaphala).',
    coreTension:
      'How can a strictly bipartite epistemology explain authoritative Buddhist scripture (buddhavacana), everyday perceptual recognition ("this is a pot"), and non-dual cognitive instrumentality without slipping back into Nyāya fourfold pluralism?',
    whyOftenOverlooked:
      'Introductory surveys treat "only perception and inference" as an obvious empiricist slogan, skipping Dignāga’s anti-overlap thesis (pramāṇavyavasthā vs. pramāṇasaṃplava) and his radical claim in PS 1.8–10 that cognition’s object-form is its own instrument.',
  },
  {
    id: 'svalaksana-samanyalaksana',
    name: 'Svalakṣaṇa vs. Sāmānyalakṣaṇa Divide',
    summary:
      'Investigates the razor-sharp metaphysical and cognitive boundary between unique, momentary, causally efficacious particulars (svalakṣaṇa) grasped pre-linguistically (kalpanāpoḍha) and constructed universal concepts (sāmānyalakṣaṇa / vikalpa) fit for verbal designation (abhilāpasaṃsargayogya).',
    coreTension:
      'If perception never grasps generalities and concepts never touch real particulars directly, how does conceptual thought avoid becoming an arbitrary hallucination divorced from practical reality?',
    whyOftenOverlooked:
      'Readers often confuse Buddhist sāmānyalakṣaṇa (mental construct) with Abhidharma generic marks of impermanence or overlook why Dharmakīrti’s word *yogya* ("fit for speech") includes pre-verbal infants and animals in conceptual cognition.',
  },
  {
    id: 'apoha-semantics',
    name: 'Apoha Nominalist Semantics',
    summary:
      'Traces Dignāga’s revolutionary theory of general reference without Platonic or Nyāya universals (*anyāpoha*: "exclusion of non-X"), the fierce objections by Bhāmaha and Kumārila Bhaṭṭa (circularity, phenomenology, double negation), and the four-century evolution through Dharmakīrti, Śāntarakṣita, Jñānaśrīmitra, and Ratnakīrti.',
    coreTension:
      'Can exclusion alone explain how words evoke positive mental pictures, enable co-referential predication ("blue lotus"), and ground shared communication without smuggling real universals back in through the back door?',
    whyOftenOverlooked:
      'Many textbooks freeze apoha at Dignāga’s bare negative formulation, missing Dharmakīrti’s causal-pragmatic turn (*ekapratyavamarśa*) and Ratnakīrti’s brilliant *anyāpohaviśiṣṭo vidhiḥ* simultaneous synthesis.',
  },
  {
    id: 'trairupya-hetucakra',
    name: 'Trairūpya & Hetucakra Formal Logic',
    summary:
      'Maps Dignāga’s formal logic in Pramāṇasamuccaya Chs. 2–3 and Hetucakraḍamaru: the three conditions of a valid reason (pakṣadharmatā, anvaya/sapakṣa, vyatireka/vipakṣa), the 9-cell matrix distinguishing valid Cells 2 and 8 from viruddha and asādhāraṇa fallacies, and the compression of Nyāya’s five-step syllogism into Buddhist two-step parārthānumāna.',
    coreTension:
      'Why does valid inference allow the reason to appear in only *some* homologues (Cell 8) while demanding *zero* appearances in heterologues, and how can logical rules work when debating opponents with incompatible ontologies?',
    whyOftenOverlooked:
      'Students routinely confuse sapakṣa presence ("at least one") with universal sapakṣa permeation ("all"), misclassify Cell 5 (*asādhāraṇa*), or miss the crucial difference between private cognitive inference (*svārthānumāna*) and public debate (*parārthānumāna*).',
  },
  {
    id: 'dharmakirti-causal-realism',
    name: 'Dharmakīrti’s Pramāṇavārttika & Causal-Epistemic Realism',
    summary:
      'Covers Dharmakīrti’s transformation of logic into a causal ontology: grounding reality in causal efficacy (arthakriyāsāmarthya), reducing all valid reasons to three (svabhāva-hetu, kārya-hetu, anupalabdhi-hetu), solving Humean induction via svabhāvapratibandha (tādātmya and tadutpatti), dismantling eternal substances via kramākrama, and testing causality via pañcakāraṇī.',
    coreTension:
      'How can radical momentariness—where nothing persists across two instants—simultaneously support exceptionless causal laws (*tadutpatti*) and necessary inferential certainty without invoking permanent causal powers or real relations (*sambandha*)?',
    whyOftenOverlooked:
      'Commentaries often split Dharmakīrti’s logic (*Nyāyabindu*) from his ontology (*PV Pramāṇasiddhi/Pratyakṣa*), obscuring how *arthakriyā* simultaneously solves induction, refutes Īśvara/Ātman, and proves universal momentariness.',
  },
  {
    id: 'svasamvedana-idealism',
    name: 'Svasaṃvedana Reflexive Self-Awareness & Epistemic Idealism',
    summary:
      'Explores Dignāga and Dharmakīrti’s philosophy of mind: every conscious episode non-conceptually illuminates itself (*svayaṃ-prakāśa*) to prevent infinite regress (*anavasthā*) and account for episodic memory; Dharmakīrti’s *sahopalambhaniyama* argument for Yogācāra *vijñaptimātra*; *Santānāntarasiddhi*’s refutation of solipsism; and the Prāsaṅgika attack by Candrakīrti and Śāntideva.',
    coreTension:
      'Does reflexive luminosity genuinely escape infinite regress without turning consciousness into a contradictory self-acting sword, and does *sahopalambhaniyama* actually establish idealism or only an epistemic constraint?',
    whyOftenOverlooked:
      'Analytic readers often isolate *svasaṃvedana* from *sahopalambhaniyama*, missing Dharmakīrti’s "sliding scale of analysis" from Sautrāntika causal realism up to Yogācāra *sākāravāda* non-duality.',
  },
  {
    id: 'late-navya-pramana',
    name: 'Late Navya-Pramāṇa Debates',
    summary:
      'Charts the golden 8th–12th century dialectical battles between Buddhist master-logicians (Dharmottara, Śāntarakṣita, Kamalaśīla, Prajñākaragupta, Jñānaśrīmitra, Ratnakīrti, Ratnākaraśānti, Mokṣākaragupta) and Brahmanical giants (Kumārila Bhaṭṭa, Vācaspati Miśra, Jayanta Bhaṭṭa, Udayana) over *adhyavasāya*, *sākāra/nirākāra*, *antarvyāpti*, *sattvānumāna*, and *Ātmatattvaviveka*.',
    coreTension:
      'In universal inferences like "all existents are momentary" (*sattvānumāna*), how can concomitance (*vyāpti*) be established without external examples, and can *sākāra* consciousness preserve unity amid variegated sensory appearances (*citrādvaita*)?',
    whyOftenOverlooked:
      'Western syllabi frequently end Indian Buddhist philosophy with Dharmakīrti (7th c.), missing four centuries of hyper-sophisticated Vikramaśīla and Navya-Nyāya breakthroughs.',
  },
];

export const addedLexicon: LexiconEntry[] = [
  {
    term: 'Kalpanāpoḍha',
    transliteration: 'कल्पनापोढ (Kalpanāpoḍha)',
    tradition: 'Dignāga–Dharmakīrti Epistemology',
    meaning:
      'Wholly free from conceptual construction (kalpanā): the indispensable defining mark of all four types of pratyakṣa in Dignāga (PS 1.3c) and Dharmakīrti (NB 1.4).',
    source: 'Pramāṇasamuccaya 1.3c; Nyāyabindu 1.4',
    contrastTerm: 'Savikalpaka / Kalpanā (conceptualized cognition)',
    teachingCue: 'Literally "stripped of imaginative/verbal superimposition"—perception before any word or label fires.',
  },
  {
    term: 'Abhrānta',
    transliteration: 'अभ्रान्त (Abhrānta)',
    tradition: 'Dharmakīrti Perception Theory',
    meaning:
      '"Non-erroneous": the second qualifier Dharmakīrti added to Dignāga’s *kalpanāpoḍha* in PVin 1.4 and NB 1.4 to exclude non-conceptual sensory defects such as seeing a double moon or moving shores.',
    source: 'Nyāyabindu 1.4; Pramāṇaviniścaya 1.4',
    contrastTerm: 'Bhrānta / Timirādyupapluta (sensory hallucination/illusion)',
    teachingCue: 'Remember the historical evolution: Dignāga omitted *abhrānta*; Dharmakīrti added it; later commentators debated whether it preserves Yogācāra compatibility.',
  },
  {
    term: 'Pramāṇavyavasthā',
    transliteration: 'प्रमाणव्यवस्था (Pramāṇavyavasthā)',
    tradition: 'Dignāga Epistemology',
    meaning:
      'Strict domain separation of epistemic instruments: perception grasps only svalakṣaṇas and inference grasps only sāmānyalakṣaṇas, with zero object-level overlap.',
    source: 'Pramāṇasamuccaya 1.2 & Vṛtti; Nyāyabinduṭīkā 1',
    contrastTerm: 'Pramāṇasaṃplava (Nyāya epistemic overlap)',
    teachingCue: 'Ask: "Can perception and inference ever cognize the exact same epistemic object?" Nyāya says yes (saṃplava); Dignāga says no (vyavasthā).',
  },
  {
    term: 'Sārūpya',
    transliteration: 'सारूप्य (Sārūpya)',
    tradition: 'Sautrāntika–Pramāṇa Representationalism',
    meaning:
      'Phenomenal likeness or conformity of form between an arising cognition and its object-cause, functioning in PS 1.9 and NB 1.20–21 as the criterion establishing what a cognition is *of* (pramāṇa).',
    source: 'Pramāṇasamuccaya 1.9; Nyāyabindu 1.20–21',
    contrastTerm: 'Ākārarahita / Nirākāravāda (formless cognition)',
    teachingCue: 'Sārūpya explains how "blue-shaped cognition" knows blue rather than yellow—not by reaching out, but by taking on blue’s likeness.',
  },
  {
    term: 'Pramāṇabhūta',
    transliteration: 'प्रमाणभूत (Pramāṇabhūta)',
    tradition: 'Dignāga–Dharmakīrti Soteriology',
    meaning:
      '"Having become an epistemic authority": Dignāga’s opening epithet for the Buddha (PS 1.1), unpacked by Dharmakīrti (PV Pramāṇasiddhi) to signify cultivated rather than eternal infallibility.',
    source: 'Pramāṇasamuccaya 1.1; Pramāṇavārttika Pramāṇasiddhi 1–10',
    contrastTerm: 'Nitya-pramāṇa (eternally authored Veda or Īśvara)',
    teachingCue: 'Focus on *bhūta* ("become"): Buddhist authority is historically achieved via compassion and wisdom, never eternally baked into cosmic decrees.',
  },
  {
    term: 'Avisaṃvādaka',
    transliteration: 'अविसंवादक (Avisaṃvādaka)',
    tradition: 'Dharmakīrti–Dharmottara Epistemology',
    meaning:
      '"Non-deceptive" or pragmatically reliable: cognition that leads an agent to attain the expected causal efficacy (arthakriyāsthiti / prāpaṇaśakti), Dharmakīrti’s overarching definition of pramāṇa.',
    source: 'Pramāṇavārttika Pramāṇasiddhi 1–3; Dharmottara, Nyāyabinduṭīkā 1.1',
    contrastTerm: 'Visaṃvādaka (deceptive cognition, e.g. mirage)',
    teachingCue: 'Avisaṃvādaka turns truth into successful guidance toward real causal power, like water that actually quenches thirst.',
  },
  {
    term: 'Pakṣadharmatā',
    transliteration: 'पक्षधर्मता (Pakṣadharmatā)',
    tradition: 'Dignāga–Dharmakīrti Logic',
    meaning:
      'First condition of trairūpya: the probative reason (hetu) must genuinely qualify the subject of inference (pakṣa) and be mutually accepted by both disputants.',
    source: 'Pramāṇasamuccaya 2.5cd; Nyāyabindu 2.5',
    contrastTerm: 'Asiddha-hetvābhāsa (unestablished reason)',
    teachingCue: 'No smoke on the hill = no inference of fire on the hill, even if the smoke–fire law is universal.',
  },
  {
    term: 'Sapakṣa & Vipakṣa',
    transliteration: 'सपक्ष — विपक्ष (Sapakṣa / Vipakṣa)',
    tradition: 'Dignāga–Dharmakīrti Logic',
    meaning:
      'Sapakṣa denotes homologues—loci similar to the subject in possessing the target property (sādhya); Vipakṣa denotes heterologues—all loci devoid of the target property.',
    source: 'Hetucakraḍamaru; Nyāyabindu 2.8–9',
    contrastTerm: 'Pakṣa (the disputed subject itself)',
    teachingCue: 'Careful: the subject (*pakṣa*) itself is excluded from both sapakṣa and vipakṣa during testing so you don’t beg the question!',
  },
  {
    term: 'Asādhāraṇa-anaikāntika',
    transliteration: 'असाधारणानैकान्तिक (Asādhāraṇa-anaikāntika)',
    tradition: 'Hetucakra Logic (Cell 5)',
    meaning:
      'The "uniquely restricted inconclusive" fallacy: a reason belonging *only* to the subject (like audibility for sound), occurring in zero sapakṣas and zero vipakṣas.',
    source: 'Dignāga, Hetucakraḍamaru Cell 5; Nyāyabindu 3',
    contrastTerm: 'Sādhāraṇa-anaikāntika (Cell 1, too broad: e.g. knowable)',
    teachingCue: 'Students miss this because "zero vipakṣa" looks safe—yet zero sapakṣa leaves the reason totally disconnected from any known example.',
  },
  {
    term: 'Svabhāvapratibandha',
    transliteration: 'स्वभावप्रतिबन्ध (Svabhāvapratibandha)',
    tradition: 'Dharmakīrti Induction Theory',
    meaning:
      'Natural necessary connection grounding invariable concomitance (vyāpti), bifurcating exhaustively into essential identity (tādātmya) and causal origination (tadutpatti).',
    source: 'Pramāṇavārttika Svārthānumāna 1–39; Hetubindu; Nyāyabindu 2.11–18',
    contrastTerm: 'Kākatālīya / Accidental empirical co-occurrence',
    teachingCue: 'Svabhāvapratibandha is Dharmakīrti’s answer to Humean skepticism: necessity comes from essence-inclusion or causal origin.',
  },
  {
    term: 'Tādātmya',
    transliteration: 'तादात्म्य (Tādātmya)',
    tradition: 'Dharmakīrti Logic (Svabhāva-hetu)',
    meaning:
      '"Having the same nature" (essential identity): the non-causal tie whereby a narrower concept entails a broader one over the exact same particular (e.g., śiṃśapā → tree; produced → impermanent).',
    source: 'Pramāṇavārttika Svārthānumāna 1–5; Nyāyabindu 2.13',
    contrastTerm: 'Tadutpatti (causal origination between distinct events)',
    teachingCue: 'Tādātmya is simultaneous co-inherence in one particular (*svabhāva-hetu*); tadutpatti is sequential cause–effect (*kārya-hetu*).',
  },
  {
    term: 'Tadutpatti',
    transliteration: 'तदुत्पत्ति (Tadutpatti)',
    tradition: 'Dharmakīrti Logic (Kārya-hetu)',
    meaning:
      '"Arising from that" (causal origination): the necessary relation connecting an effect back to its specific productive cause (e.g., smoke → fire), grounding *kārya-hetu*.',
    source: 'Pramāṇavārttika Svārthānumāna 7–9; Nyāyabindu 2.14',
    contrastTerm: 'Tādātmya (essential identity)',
    teachingCue: 'Always note directionality: effect entails prior cause (*kārya-hetu*), whereas cause does NOT necessarily entail future effect.',
  },
  {
    term: 'Anupalabdhi-hetu',
    transliteration: 'अनुपलब्धिहेतु (Anupalabdhi-hetu)',
    tradition: 'Dharmakīrti Negative Inference',
    meaning:
      'Non-apprehension of a perceptible object under full perceptual conditions (*upalabdhilakṣaṇaprāpta*), serving as Dharmakīrti’s third valid hetu to establish practical absence (abhāva-vyavahāra).',
    source: 'Nyāyabindu 2.12–16, 2.28–47',
    contrastTerm: 'Adṛśyānupalabdhi (non-perception of imperceptible entities)',
    teachingCue: 'Dharmakīrti classifies non-perception as a sub-species of *anumāna*, rejecting Bhāṭṭa Mīmāṃsā’s claim that *anupalabdhi* is a 6th pramāṇa.',
  },
  {
    term: 'Kramākramavirodha',
    transliteration: 'क्रमाक्रमविरोध (Kramākramavirodha)',
    tradition: 'Dharmakīrti–Ratnakīrti Momentariness',
    meaning:
      'The "sequential-simultaneous incompatibility" dilemma: an unchanging eternal entity can produce effects neither all at once nor one after another, proving everything real is momentary.',
    source: 'Pramāṇavārttika; Ratnakīrti, Kṣaṇabhaṅgasiddhi',
    contrastTerm: 'Kṣaṇikatva (radical momentariness)',
    teachingCue: 'The sharpest blade in Dharmakīrti’s arsenal against Īśvara, Ātman, and permanent atoms.',
  },
  {
    term: 'Sahopalambhaniyama',
    transliteration: 'सहोपलम्भनियम (Sahopalambhaniyama)',
    tradition: 'Dharmakīrti Yogācāra Idealism',
    meaning:
      '"Rule of invariable co-apprehension": because blue and the awareness of blue are invariably experienced together, they are non-different (abheda), refuting mind-independent external blue.',
    source: 'Pramāṇaviniścaya 1.54cd; Pramāṇavārttika Pratyakṣa 388–391',
    contrastTerm: 'Bāhyārthavāda (external-object realism)',
    teachingCue: 'Compare directly with Berkeley’s Master Argument—and note Vācaspati/Udayana’s epistemic vs. ontological objection.',
  },
  {
    term: 'Adhyavasāya',
    transliteration: 'अध्यवसाय (Adhyavasāya)',
    tradition: 'Dharmottara–Ratnakīrti Epistemology',
    meaning:
      'Pragmatic ascertainment or determinative projection by which conceptual cognition—though grasping only a mental image (*grāhya*)—targets and directs action toward a real particular (*adhyavaseya*).',
    source: 'Dharmottara, Nyāyabinduṭīkā 1.12–17; Ratnakīrti, Apohasiddhi',
    contrastTerm: 'Grāhya (directly apprehended content)',
    teachingCue: 'Dharmottara’s bridge: inference *grasps* a universal yet *targets* a particular via *adhyavasāya*.',
  },
  {
    term: 'Citrādvaita',
    transliteration: 'चित्राद्वैत (Citrādvaita)',
    tradition: 'Sākāra-Yogācāra (Prajñākaragupta & Ratnakīrti)',
    meaning:
      '"Variegated non-duality": the thesis that a single indivisible moment of consciousness simultaneously manifests diverse phenomenal shapes and colors without breaking into distinct parts.',
    source: 'Prajñākaragupta, Pramāṇavārttikālaṃkāra; Ratnakīrti, Citrādvaitaprakāśavāda',
    contrastTerm: 'Nirākāravāda (Ratnākaraśānti’s formless-cognition view)',
    teachingCue: 'Solves how a butterfly’s multi-colored wing appears in one unified moment of non-dual awareness.',
  },
  {
    term: 'Anyāpohaviśiṣṭo Vidhiḥ',
    transliteration: 'अन्यापोहविशिष्टो विधिः (Anyāpohaviśiṣṭo Vidhiḥ)',
    tradition: 'Vikramaśīla Apoha (Jñānaśrīmitra & Ratnakīrti)',
    meaning:
      '"A positive affirmation qualified by exclusion of others": Ratnakīrti’s synthesis asserting that words simultaneously present a positive mental image *as* excluding non-members.',
    source: 'Jñānaśrīmitra, Apohaprakaraṇa; Ratnakīrti, Apohasiddhi',
    contrastTerm: 'Pure Pratiṣedhavāda (negation-only) / Pure Vidhivāda',
    teachingCue: 'This single Sanskrit phrase settles the 400-year Kumārila vs. Dignāga semantic war.',
  },
  {
    term: 'Antarvyāpti',
    transliteration: 'अन्तर्व्याप्ति (Antarvyāpti)',
    tradition: 'Late Buddhist Logic (Ratnākaraśānti & Ratnakīrti)',
    meaning:
      '"Internal concomitance": establishing the invariable link between reason and target directly within the subject (*pakṣa*) itself without needing an external example (*dṛṣṭānta*), vital for universal theses like momentariness.',
    source: 'Ratnākaraśānti, Antarvyāptisamarthana; Ratnakīrti, Kṣaṇabhaṅgasiddhi',
    contrastTerm: 'Bahirvyāpti (external concomitance requiring outside example)',
    teachingCue: 'Essential whenever your thesis covers *all* existents, leaving zero external examples outside the subject.',
  },
  {
    term: 'Vipakṣabādhakapramāṇa',
    transliteration: 'विपक्षबाधकप्रमाण (Vipakṣabādhakapramāṇa)',
    tradition: 'Jñānaśrīmitra & Ratnakīrti Logic',
    meaning:
      '"Counter-proof refuting the heterologue": a formal reductio proving that no counterexample (such as a permanent causally active entity) can possibly exist, securing universal *vyāpti*.',
    source: 'Jñānaśrīmitra, Kṣaṇabhaṅgādhyāya; Ratnakīrti, Kṣaṇabhaṅgasiddhi',
    contrastTerm: 'Mere inductive observation (*darśanādarśana*)',
    teachingCue: 'How late Pāla logicians prove *yat sat tat kṣaṇikam* rigorously against Udayana.',
  },
];

export const addedConcepts: CoreConcept[] = [
  // Subfield 1: two-pramana-dualism (5 concepts; base has 2 -> 7 total)
  {
    id: 'pramanasamplava-vs-vyavastha',
    name: 'Pramāṇavyavasthā vs. Nyāya Pramāṇasaṃplava',
    tier: 'Intermediate',
    subfield: 'two-pramana-dualism',
    definition:
      'The methodological clash between Dignāga’s strict non-overlap of epistemic instruments (pramāṇavyavasthā)—where perception and inference never share the exact same object—and Nyāya’s pramāṇasaṃplava ("epistemic confluence"), which holds that one identical object (like fire) can be known successively by testimony, inference, and perception.',
    intuitiveAnalogy:
      'A strict passport border vs. shared open airspace: in Nyāya, multiple airlines land at the exact same airport; in Dignāga, perception lands exclusively at particular-airfields while inference lands exclusively at universal-terminals.',
    mechanism:
      'Nyāya argues that you can hear "there is fire on the hill" (śabda), infer it from smoke (anumāna), and then walk over and see it (pratyakṣa)—all cognizing the same fire. Dignāga replies that "fire" as heard or inferred is only an abstract exclusion of non-fire (*sāmānyalakṣaṇa*), whereas perception encounters an unrepeatable radiant heat-moment (*svalakṣaṇa*); thus the two cognitions never overlap on the same *prameya*.',
    nuanceAndEdgeCases:
      'Dharmottara softens the tension behaviorally: while the directly *grasped* objects remain strictly bifurcated (*vyavasthā*), inference pragmatically directs action toward the *same* real particular (*adhyavaseya*) that perception meets.',
    argueAndTeachPlaybook:
      'Present the hill-fire scenario first from Nyāya’s commonsense side, then ask students: "Can the word *fire* distinguish Tuesday’s 3:00 PM flame from Wednesday’s flame on its own?" That exposes the object gap.',
    linkedConceptIds: ['two-pramana-vyavastha', 'dharmottara-grhya-adhyavaseya'],
    linkedSuiteIds: ['analytic-buddhist-philosophy'],
    primarySource: 'Dignāga, Pramāṇasamuccaya 1.2 & Vṛtti; Vātsyāyana, Nyāyabhāṣya 1.1.3',
    recallAnchor: 'Nyāya *saṃplava* = same object via multiple pramāṇas; Dignāga *vyavasthā* = strict 1-to-1 object separation.',
  },
  {
    id: 'dharmakirti-abhranta-qualifier',
    name: 'Dharmakīrti’s Addition of Abhrānta ("Non-Erroneous")',
    tier: 'Intermediate',
    subfield: 'two-pramana-dualism',
    definition:
      'Dharmakīrti’s deliberate modification of Dignāga’s definition of perception (*kalpanāpoḍham*) by appending *abhrāntam* ("non-erroneous") in Pramāṇaviniścaya 1.4 and Nyāyabindu 1.4 to disqualify non-conceptual sensory illusions.',
    intuitiveAnalogy:
      'Adding a hardware calibration check to a software filter: Dignāga’s *kalpanāpoḍha* filtered out conceptual editing, while Dharmakīrti’s *abhrānta* also filters out a cracked camera lens.',
    mechanism:
      'Dignāga had argued (PS 1.7–8) that perceptual illusions (like mistaking moving shores from a boat) arise from faulty *manovijñāna* conceptual interpretation, making *abhrānta* superfluous. Dharmakīrti counter-argued that organic sense-impairments—like *timira* (cataract/vitreous floaters producing hair-strands or double moons) or bile-jaundice turning a conch yellow—distort raw non-conceptual sensory appearance itself prior to conceptualization.',
    nuanceAndEdgeCases:
      'Later commentators (Śāntarakṣita, Prajñākaragupta, Dharmottara) split on what *abhrānta* means at the Yogācāra tier: if all external appearances are ultimately non-dual consciousness, isn’t ordinary waking perception *bhrānta*? They answer that *abhrānta* in NB 1.4 means non-deceptive regarding *conventional causal efficacy* (*saṃvādaka* / *arthakriyā*), not metaphysical externalism!',
    argueAndTeachPlaybook:
      'Show how one word (*abhrānta*) exposes the friction between Dignāga’s clean dualism, Sautrāntika physiology, and Yogācāra idealism.',
    linkedConceptIds: ['pratyaksa-kalpanapodha', 'two-pramana-vyavastha', 'avisaṃvadaka-validity'],
    linkedSuiteIds: ['yogacara-cittamatra', 'sautrantika-critique'],
    primarySource: 'Dignāga, PS 1.3c, 1.7–8; Dharmakīrti, PVin 1.4, NB 1.4; Śāntarakṣita, TS 1311–1328',
    recallAnchor: 'Dignāga: *kalpanāpoḍha*. Dharmakīrti: *kalpanāpoḍham abhrāntam* (blocks *timira* eye illusions).',
  },
  {
    id: 'reduction-of-sabda-upamana',
    name: 'Reduction of Śabda (Testimony) & Upamāna (Analogy) to Inference',
    tier: 'Basic',
    subfield: 'two-pramana-dualism',
    definition:
      'The Buddhist Pramāṇa demolition of Brahmanical extra pramāṇas—showing that verbal testimony (śabda), comparison (upamāna), presumption (arthāpatti), and non-perception (abhāva) all collapse into inference (anumāna) or perception.',
    intuitiveAnalogy:
      'Showing that "reading a thermometer," "reading a weather report," and "using a comparison chart" are not mysterious sixth senses—they are all symbol-based inferences from trusted causal links.',
    mechanism:
      'In PS 2.5ab and PS 5.1, Dignāga argues that a reliable speaker’s statement (*āptavākya*) operates like smoke: from observing the utterance and inferring the speaker’s truthfulness and lack of error (*avisaṃvādakatva*), one infers the state of affairs—or else the speaker’s communicative intent. Similarly, Nyāya’s *upamāna* (recognizing a wild *gavaya* from "like a cow") factors completely into remembered testimony plus ordinary perception; Mīmāṃsā’s *arthāpatti* ("fat Devadatta doesn’t eat by day → eats by night") is simply disjunctive inference (*vyatireka* / *tādātmya-kārya*).',
    nuanceAndEdgeCases:
      'Note carefully: reducing *śabda* to *anumāna* does NOT make Buddhist scripture useless! In PV *Pramāṇasiddhi*, Dharmakīrti argues that for *atyantaparokṣa* (radically supersensible truths like subtle karma), once the Buddha’s teaching is verified as non-deceptive on testable points (Four Noble Truths, impermanence), relying on his testimony is a *valid inference* (*āgamāśritānumāna*)—whereas authorless Vedas lack any verifiable author!',
    argueAndTeachPlaybook:
      'Contrast "authorless infallible Veda" (Mīmāṃsā) with "empirically vetted trustworthy speaker" (Dharmakīrti’s *āgamāśritānumāna*).',
    linkedConceptIds: ['two-pramana-vyavastha', 'pramanabhuta-buddha'],
    linkedSuiteIds: ['pre-buddhist-matrix', 'councils-and-canonization'],
    primarySource: 'Dignāga, Pramāṇasamuccaya 2.5ab, Ch. 5; Dharmakīrti, PV Pramāṇasiddhi & Svārthānumāna 213–218',
    recallAnchor: 'Testimony, analogy, presumption = all disguised *anumāna*; only reliable authors survive verification.',
  },
  {
    id: 'pramanabhuta-buddha',
    name: 'Pramāṇabhūta: The Buddha as Cultivated Epistemic Authority',
    tier: 'Intermediate',
    subfield: 'two-pramana-dualism',
    definition:
      'Dignāga’s opening homage to the Buddha as *pramāṇabhūta* ("one who has become valid cognition / authoritative", PS 1.1) and Dharmakīrti’s 285-verse elaboration in PV *Pramāṇasiddhi*, establishing religious authority through rational soteriology rather than eternal revelation.',
    intuitiveAnalogy:
      'Trusting a master mountaineer who personally climbed and mapped the peak rather than an ancient anonymous stone tablet claiming the mountain is eternal.',
    mechanism:
      'Dharmakīrti breaks *pramāṇabhūta* into five sequential epithets from PS 1.1—*pramāṇabhūta* (authoritative), *jagaddhitaiṣin* (benevolent), *śāstṛ* (teacher), *sugata* (well-gone), *tāyin* (protector)—arguing both forwards (compassion cultivated over lifetimes drives discovery of the path to end suffering) and backwards (the Four Noble Truths are independently rational and verifiable, proving the teacher’s non-deceptiveness).',
    nuanceAndEdgeCases:
      'Why *bhūta* ("become")? Because in Sanskrit grammar, *bhūta* implies origination in time—directly targeting Nyāya’s eternal *Īśvara* and Mīmāṃsā’s uncreated *Veda*! A being who *became* enlightened via *abhyāsa* (practice) proves awakening is achievable by ordinary sentient beings too.',
    argueAndTeachPlaybook:
      'Use PV *Pramāṇasiddhi* to shatter the stereotype that Dharmakīrti was "purely secular logician": his entire logic serves to validate the Four Noble Truths and rebirth.',
    linkedConceptIds: ['reduction-of-sabda-upamana', 'avisaṃvadaka-validity'],
    linkedSuiteIds: ['buddhavacana-nikayas', 'early-buddhist-praxis'],
    primarySource: 'Dignāga, PS 1.1; Dharmakīrti, Pramāṇavārttika Pramāṇasiddhi 1–285',
    recallAnchor: 'Not eternally infallible (*nitya*), but *bhūta* ("become authoritative" via *mahākaruṇā* + Four Noble Truths).',
  },
  {
    id: 'avisaṃvadaka-validity',
    name: 'Avisaṃvādakatva & Dharmottara’s Prāpaṇaśakti',
    tier: 'Intermediate',
    subfield: 'two-pramana-dualism',
    definition:
      'Dharmakīrti’s overarching criterion of valid cognition in PV *Pramāṇasiddhi* 1–5: *pramāṇam avisaṃvādi jñānam* ("valid cognition is non-deceptive cognition"), paired with grasping an uncomprehended object (*ajñātārthaprakāśa*), unpacked by Dharmottara as power to lead to successful attainment (*prāpaṇaśakti*).',
    intuitiveAnalogy:
      'A GPS route is valid (*avisaṃvādaka*) not just because it looks neat on screen, but because driving it actually brings you to the real gas station.',
    mechanism:
      'Dharmakīrti offers two complementary marks of *pramāṇa* in PV *Pramāṇasiddhi* 3 and 5: (1) non-deceptiveness regarding causal efficacy (*arthakriyāsthiti*), and (2) illuminating a hitherto uncognized object (*ajñātārthaprakāśa*), which deliberately excludes memory (*smṛti*) and repetitive recognition (*dhārāvāhikajñāna* of the exact same concept) from being fresh *pramāṇas*. Dharmottara clarifies that cognition does not physically drag you to water—rather it *displays* (*pradarśaka*) the target and prompts goal-directed action (*pravṛtti*).',
    nuanceAndEdgeCases:
      'Crucial tension: If *ajñātārthaprakāśa* requires novelty, what about *svasaṃvedana* or the second moment of looking at a motionless pot? Dharmakīrti’s momentariness rescues novelty: at moment t2, the pot is a *brand-new* momentary *svalakṣaṇa*, never previously perceived!',
    argueAndTeachPlaybook:
      'Show why *novelty* (*anadhigata*) excludes memory from being a *pramāṇa*, and how *kṣaṇikatva* keeps continuous staring at a pot epistemically fresh every millisecond.',
    linkedConceptIds: ['arthakriya-efficacy', 'svalaksana-particular'],
    linkedSuiteIds: ['early-buddhist-praxis', 'analytic-buddhist-philosophy'],
    primarySource: 'Dharmakīrti, PV Pramāṇasiddhi 1–5; Dharmottara, Nyāyabinduṭīkā 1.1',
    recallAnchor: 'Pramāṇa = *avisaṃvādaka* (causally reliable) + *anadhigata* (reveals the previously uncognized).',
  },

  // Subfield 2: svalaksana-samanyalaksana (5 concepts; base has 2 -> 7 total)
  {
    id: 'pratyaksa-kalpanapodha',
    name: 'Fourfold Typology of Non-Conceptual Pratyakṣa',
    tier: 'Basic',
    subfield: 'svalaksana-samanyalaksana',
    definition:
      'Dignāga and Dharmakīrti’s exhaustive fourfold classification of non-conceptual perception (NB 1.7–11): (1) sensory perception (indriyajñāna), (2) non-conceptual mental perception (mānasapratyakṣa), (3) reflexive self-awareness (svasaṃvedana), and (4) yogic direct perception (yogijñāna).',
    intuitiveAnalogy:
      'Four camera feeds all bypassing the caption-writer: five outer lenses (sensory), the immediate internal buffer frame (mental perception), the camera’s self-monitoring battery/state indicator (svasaṃvedana), and high-precision scientific imaging (yogic insight).',
    mechanism:
      '(1) *Indriyapratyakṣa* arises directly from the five physical sense faculties grasping momentary external/phenomenal particulars. (2) *Mānasapratyakṣa* arises immediately after a sensory cognition (its *samanantara-pratyaya*), taking the immediate successor moment of the object—bridging sensory flux to thought without conceptualization. (3) *Svasaṃvedana* is every mind and mental factor’s direct self-luminosity. (4) *Yogipratyakṣa* is vivid non-conceptual realization born from perfected meditative cultivation (*bhāvanāprakarṣaparyanta*).',
    nuanceAndEdgeCases:
      'Dharmottara and later commentators famously agonized over *mānasapratyakṣa*: if it grasps the *second* moment of the object while the eye already grasps the *second* moment in continuous perception, aren’t they redundant or simultaneous? They reply that *mānasapratyakṣa* occurs in a brief transitional instant when sense-contact ceases or operates strictly as a *kṣaṇika* mental link—an admitted scriptural/Abhidharma inheritance from *manovijñāna*!',
    argueAndTeachPlaybook:
      'Always emphasize that *all four* are strictly *kalpanāpoḍha*—even *yogipratyakṣa* is pre-verbal direct seeing, not conceptual theology.',
    linkedConceptIds: ['svalaksana-particular', 'svasamvedana-reflexive', 'yogipratyaksa-cultivation'],
    linkedSuiteIds: ['theravada-abhidhamma', 'early-buddhist-praxis'],
    primarySource: 'Dignāga, PS 1.4–6; Dharmakīrti, Nyāyabindu 1.7–11; Dharmottara, NBT 1.9',
    recallAnchor: '4 Pratyakṣas: Sense + Mental-successor + Self-awareness + Yogic peak—zero *kalpanā* in any of them.',
  },
  {
    id: 'yogipratyaksa-cultivation',
    name: 'Yogipratyakṣa: From Conceptual Insight to Vivid Direct Sight',
    tier: 'Advanced',
    subfield: 'svalaksana-samanyalaksana',
    definition:
      'Non-conceptual direct realization of reality (such as the Four Noble Truths or universal momentariness) achieved when repeated meditative cultivation (bhāvanā) reaches its peak intensity (prakarṣaparyanta), transforming abstract inferential certainty into vivid immediacy (sphuṭābha).',
    intuitiveAnalogy:
      'Just as intense longing causes a lover to visualize the beloved as vividly as if standing right before them—except here the object meditated upon has been rigorously proved true by logic rather than fantasy.',
    mechanism:
      'In PV *Pratyakṣa* 281–286 and NB 1.11, Dharmakīrti solves the puzzle of how *conceptual* meditation (*bhāvanā*) can ever birth *non-conceptual* perception: repeated cultivation strips away dull conceptual mediation until awareness crosses a threshold (*prakarṣaparyanta*) into *sphuṭābha* (crystal-clear vividness), directly perceiving *svalakṣaṇas* of impermanence and suffering. Crucially, the lover’s hallucination is *bhrānta* (false/unreal), whereas the yogi’s realization is *abhrānta* because its content was first verified by *pramāṇa* (*bhūtārthabhāvanā*).',
    nuanceAndEdgeCases:
      'Non-Buddhist critics (Kumārila) mocked *yogipratyakṣa*: if meditation makes illusions vivid (like a lover’s fantasy), why trust a yogi? Dharmakīrti’s answer is two-pronged: meditation supplies *vividness* (*sphuṭatva*), while prior *anumāna* and *pratyakṣa* supply *truth-validity* (*pramāṇatva*)!',
    argueAndTeachPlaybook:
      'Use Dharmakīrti’s three-step epistemic path: *śrutamayī* (hearing) → *cintāmayī* (rational inference) → *bhāvanāmayī* culminating in *yogipratyakṣa*.',
    linkedConceptIds: ['pratyaksa-kalpanapodha', 'dharmakirti-abhranta-qualifier'],
    linkedSuiteIds: ['early-buddhist-praxis', 'tathagatagarbha-synthesis'],
    primarySource: 'Dharmakīrti, Pramāṇavārttika Pratyakṣa 281–286; Nyāyabindu 1.11; Mokṣākaragupta, Tarkabhāṣā',
    recallAnchor: 'Logic checks truth; *bhāvanā* turns truth crystal-vivid (*sphuṭābha*) into non-conceptual *yogipratyakṣa*.',
  },
  {
    id: 'abhilapasamsarga-yogya',
    name: 'Abhilāpasaṃsargayogyapratibhāsā: Dharmakīrti’s Kalpanā Formula',
    tier: 'Intermediate',
    subfield: 'svalaksana-samanyalaksana',
    definition:
      'Dharmakīrti’s precision formula for conceptual construction in Nyāyabindu 1.5: "a cognition whose phenomenal appearance is *fit to be associated with verbal expression*," capturing both explicit language-users and pre-linguistic infants or animals.',
    intuitiveAnalogy:
      'A pre-formatted spreadsheet cell ready to accept a text label—even if nobody has typed the word into it yet, its structure is already categorical rather than raw sensory static.',
    mechanism:
      'Dignāga had listed five grammatical associations (*nāma-jāti-guṇa-kriyā-dravya-yojanā*, PS 1.3d). Dharmakīrti realized realists could object either that newborns have no words (hence no *kalpanā*) or that *jāti* doesn’t exist. By defining *kalpanā* via *yogyatā* (fitness/capacity for verbal fusion, rooted in beginningless mental habits *vāsanā*), any generalized, repeatable mental image (*buddhyākāra*) counts as conceptual.',
    nuanceAndEdgeCases:
      'Does *yogyatā* apply to perception too? After all, I can look at a patch of blue and *later* call it "blue"! Dharmakīrti blocks this by specifying *pratibhāsa* (the *phenomenal appearance itself*): a perceptual *svalakṣaṇa* is unrepeatable and hyper-specific, so it itself cannot merge with a general word—what merges with the word is the subsequent conceptual *vikalpa* image!',
    argueAndTeachPlaybook:
      'Test students with the newborn puppy / human infant thought experiment: why does Dharmakīrti need *yogya* instead of Dignāga’s *nāmayojanā*?',
    linkedConceptIds: ['samanyalaksana-universal', 'svalaksana-particular'],
    linkedSuiteIds: ['analytic-buddhist-philosophy'],
    primarySource: 'Dharmakīrti, Nyāyabindu 1.5; Pramāṇavārttika Pratyakṣa 123–145',
    recallAnchor: '*Yogya* ("fit for speech") catches pre-verbal habits (*vāsanā*) while keeping raw sensory flux pre-linguistic.',
  },
  {
    id: 'samaropa-error-and-pragmatism',
    name: 'Samāropa & Bhrāntatva: Why Concepts Are Benign Illusions',
    tier: 'Advanced',
    subfield: 'svalaksana-samanyalaksana',
    definition:
      'Dharmakīrti’s striking epistemological claim that all conceptual thought and inference involve *samāropa* (superimposition) and are technically *bhrānta* (erroneous) with respect to their immediate phenomenal object, yet remain valid *pramāṇa* through indirect causal reliability.',
    intuitiveAnalogy:
      'Using a flat Mercator map to sail across a curved ocean: the flat lines literally misrepresent Earth’s curvature, yet following the map gets your ship safely into harbor.',
    mechanism:
      'In perception, you meet an unrepeatable *svalakṣaṇa*. In conceptual thought ("that is fire"), the mind conjures an internal mental reflection (*buddhyākāra* / *pratibimba*) and falsely projects it outward as if it were an external shared property belonging to real particulars (*bāhyatvenādhyavasāya*). Because no external shared universal exists, this projection is technically *bhrānta*; yet because real fire-particulars causally triggered that mental habit, acting on it leads to real warmth (*avisaṃvāda*).',
    nuanceAndEdgeCases:
      'This solves a huge paradox: how can Dharmakīrti define perception as *abhrānta* (non-erroneous) while calling inference *pramāṇa* even though inference is *bhrānta*? Answer: perception must be non-erroneous in its *direct presentation* (*pratibhāsa*), whereas inference need only be non-deceptive in its *practical outcome* (*arthakriyā-avisaṃvāda*)!',
    argueAndTeachPlaybook:
      'Highlight the contrast: *svapna* (dream) is deceptive error (*visaṃvādaka-bhrānti*); *anumāna* (inference) is non-deceptive error (*avisaṃvādaka-bhrānti*).',
    linkedConceptIds: ['samanyalaksana-universal', 'avisaṃvadaka-validity', 'dharmottara-grhya-adhyavaseya'],
    linkedSuiteIds: ['yogacara-cittamatra', 'nagarjuna-madhyamaka'],
    primarySource: 'Dharmakīrti, Pramāṇavārttika Pratyakṣa 55–57 & Svārthānumāna 73–100',
    recallAnchor: 'Inference = "useful error" (*avisaṃvādaka-bhrānti*): mistakes mental image for external universal, still hits real causal target.',
  },
  {
    id: 'fivefold-kalpana-dignaga',
    name: 'Dignāga’s Fivefold Kalpanā (Nāmajātyādiyojanā)',
    tier: 'Basic',
    subfield: 'svalaksana-samanyalaksana',
    definition:
      'Dignāga’s grammatical-categorical breakdown of conceptual construction in PS 1.3d: associating a raw sensory datum with (1) a proper name (*nāman*, "Dittha"), (2) a universal (*jāti*, "cow"), (3) a quality (*guṇa*, "white"), (4) an action (*kriyā*, "walking"), or (5) a substance (*dravya*, "staff-bearer").',
    intuitiveAnalogy:
      'Five grammatical tags your brain automatically slaps onto an unedited sensory photograph the instant you try to describe it in a sentence.',
    mechanism:
      'Drawing on Sanskrit grammatical categories (mirroring Mahābhāṣya’s *catuṣṭayī śabdānāṃ pravṛttiḥ* plus substance), Dignāga shows that even saying "this is Devadatta" (proper name) or "this is white" (quality) or "this is moving" (action) goes far beyond the instantaneous sensory flash by importing temporal continuity, comparison, and relational predicates.',
    nuanceAndEdgeCases:
      'Notice that *proper names* ("Dittha") are ALSO *kalpanā*! Even though a proper name picks out one individual person, "Dittha" synthesizes countless momentary *svalakṣaṇas* across years into a fictitious enduring identity—so proper names are just as conceptual as "cow."',
    argueAndTeachPlaybook:
      'Students often think proper names refer directly to *svalakṣaṇas*. Use Dignāga’s inclusion of *yadṛcchā-śabda / nāman* ("Dittha") to show that even "Socrates" is a conceptual synthesis over momentary events!',
    linkedConceptIds: ['samanyalaksana-universal', 'abhilapasamsarga-yogya'],
    linkedSuiteIds: ['sautrantika-critique'],
    primarySource: 'Dignāga, Pramāṇasamuccaya 1.3d & Vṛtti',
    recallAnchor: '5 Kalpanās: Name, Universal, Quality, Action, Substance—even proper names are *kalpanā*!',
  },

  // Subfield 3: apoha-semantics (6 concepts; base has 1 -> 7 total)
  {
    id: 'kumarila-bhamaha-apoha-critique',
    name: 'Bhāmaha & Kumārila’s Four-Pronged Attack on Early Apoha',
    tier: 'Intermediate',
    subfield: 'apoha-semantics',
    definition:
      'The devastating Brahmanical objections raised by poetician Bhāmaha (Kāvyālaṃkāra 6.16–19) and Mīmāṃsaka Kumārila Bhaṭṭa (Ślokavārttika, Apohavāda) against Dignāga’s negative semantics: circularity, phenomenological immediacy, double-negation collapse, and inability to ground co-reference.',
    intuitiveAnalogy:
      'Trying to explain what a "circle" is to someone who has never seen one solely by listing "not a square, not a triangle, not a cow..."—without a positive anchor, the exclusion loop never lands.',
    mechanism:
      'Kumārila presses four key charges: (1) *Itaretarāśraya* (circularity): knowing "non-cow" requires first knowing "cow"; (2) *Phenomenology*: hearing "cow" immediately evokes a positive image, not a bare negation; (3) *Infinite regress / emptiness*: if "cow" = absence of non-cow, an absence (*abhāva*) is uniform everywhere and cannot distinguish cow from horse; (4) *Verb/command failure*: "Bring the cow!" cannot ask someone to bring a bare negation.',
    nuanceAndEdgeCases:
      'Kumārila was no naive Platonist either—he treated universals (*ākṛti/jāti*) as non-different from individuals (*bhedābheda*), making his attack even harder for Buddhists to brush aside than rigid Nyāya dualism.',
    argueAndTeachPlaybook:
      'Teach Kumārila’s *Apohavāda* with full charity so students understand *why* Dharmakīrti and Ratnakīrti had to rebuild apoha from the ground up.',
    linkedConceptIds: ['anyapoha-exclusion', 'dharmakirti-causal-apoha', 'ratnakirti-qualified-positive-apoha'],
    linkedSuiteIds: ['pre-buddhist-matrix'],
    primarySource: 'Kumārila Bhaṭṭa, Ślokavārttika Apohavāda 1–176; Bhāmaha, Kāvyālaṃkāra 6.16–19',
    recallAnchor: 'Kumārila’s 4 hammers: Circularity + Positive Phenomenology + Indistinguishable Absences + Action Failure.',
  },
  {
    id: 'dharmakirti-causal-apoha',
    name: 'Dharmakīrti’s Causal-Pragmatic Reconstruction of Apoha',
    tier: 'Advanced',
    subfield: 'apoha-semantics',
    definition:
      'Dharmakīrti’s overhaul of apoha (PV *Svārthānumāna* 40–185) grounding general words not in bare logical negation, but in the shared causal capacity of distinct particulars to trigger a single conceptual judgment (ekapratyavamarśa) and serve shared practical ends (ekārthakriyā).',
    intuitiveAnalogy:
      'Different fever-medicines (willow bark, quinine, synthetic ibuprofen) share no single magic molecule, yet all cure fever; we group them together by what they *do* and exclude everything that fails to lower fever.',
    mechanism:
      'Dharmakīrti breaks Kumārila’s circularity by anchoring grouping *pre-linguistically*: (1) discrete real cows causally produce similar sensations and yield milk/hauling (*ekārthakriyā*); (2) the mind’s habit patterns (*vāsanā*) generate one unified mental reflection (*buddhyākāra*); (3) the mind mistakenly identifies that mental image with external particulars and calls the whole class "cow," thereby practically excluding everything lacking that causal role (*atatkāryavyāvṛtti*).',
    nuanceAndEdgeCases:
      'Notice how this answers phenomenology too! Why do you picture a positive cow-shape when hearing "cow"? Because the word triggers a positive *buddhyākāra*! Yet ontologically, that mental reflection refers only via exclusion—no real "cowness" universal exists outside the mind.',
    argueAndTeachPlaybook:
      'Use Dharmakīrti’s fever-medicine analogy (PV *Svārthānumāna* 73–75) to break the deadlock between Platonism and radical nominalism.',
    linkedConceptIds: ['anyapoha-exclusion', 'kumarila-bhamaha-apoha-critique', 'arthakriya-efficacy'],
    linkedSuiteIds: ['analytic-buddhist-philosophy'],
    primarySource: 'Dharmakīrti, Pramāṇavārttika Svārthānumāna 40–185',
    recallAnchor: 'Distinct particulars + shared practical effect (*ekārthakriyā*) → unified mental image (*ekapratyavamarśa*) → pragmatic exclusion.',
  },
  {
    id: 'samanadhikaranya-apoha',
    name: 'Sāmānādhikaraṇya: Co-Referential Predication ("Blue Lotus") via Apoha',
    tier: 'Advanced',
    subfield: 'apoha-semantics',
    definition:
      'Dignāga’s celebrated grammatical-semantic argument (PS 5.14–35) that co-referential phrases like "blue lotus" (*nīlotpala*) prove words operate by exclusion rather than by denoting positive universals.',
    intuitiveAnalogy:
      'Venn-diagram filtering: saying "non-red" and "non-triangular" narrows down the remaining shapes smoothly; if "blue" and "lotus" were positive independent essences, putting them side by side would either be redundant or contradictory.',
    mechanism:
      'Dignāga confronts the realist: in "blue lotus," if "blue" denotes the universal blueness (or blue quality) and "lotus" denotes lotusness (or lotus substance), they refer to *two different things*—so how can they stand in grammatical apposition (*sāmānādhikaraṇya*, referring to one object)? Conversely, if both denoted the exact same concrete particular, one word would make the other redundant (*paryāya*)! Under *apoha*, "lotus" excludes non-lotuses (roses, pots) and "blue" excludes non-blue things (white lotuses, red lotuses)—intersecting cleanly on one locus without redundancy or duality.',
    nuanceAndEdgeCases:
      'Kumārila and Uddyotakara countered that real universals can co-inhere in one substrate (*ekārthasamavāya*), yet Dignāga’s *Sambandhaparīkṣā*-style reply asks how two eternal universals attach to one substrate without *samavāya* infinite regress.',
    argueAndTeachPlaybook:
      'Put "blue lotus" on the board: show why two positive essences fail apposition while two exclusions intersect cleanly.',
    linkedConceptIds: ['anyapoha-exclusion', 'santarakshita-tripartite-apoha'],
    linkedSuiteIds: ['analytic-buddhist-philosophy'],
    primarySource: 'Dignāga, Pramāṇasamuccaya 5.14–35; Śāntarakṣita, Tattvasaṃgraha 1040–1065',
    recallAnchor: '"Blue lotus" = intersecting exclusions (excluding non-lotus ∧ excluding non-blue) without multiplying entities.',
  },
  {
    id: 'santarakshita-tripartite-apoha',
    name: 'Śāntarakṣita’s Threefold Apoha (Pratibimba, Paryudāsa & Prasajya)',
    tier: 'Expert',
    subfield: 'apoha-semantics',
    definition:
      'Śāntarakṣita’s systematic restructuring of apoha in Tattvasaṃgraha 1003–1014 (commented on by Kamalaśīla), distinguishing a word’s direct positive mental reflection (*pratibimba*) from two distinct grades of negative exclusion (*paryudāsa* and *prasajya*).',
    intuitiveAnalogy:
      'Three layers of a coin-mint stamp: (1) the positive raised image appearing in your mind (*pratibimba*), (2) the implicit rim separating this design from other coins (*paryudāsa*), and (3) the bare fact that this coin is NOT a silver bar (*prasajya*).',
    mechanism:
      'Answering Bhāmaha’s charge that words feel positive, Śāntarakṣita declares that a word *directly* produces a positive mental appearance (*pratibimba* / *buddhyākāra*, *vidhi*). *Paryudāsa* (implicative exclusion) occurs in two ways: the conceptual image itself is distinct from non-X images, and the real particular triggering it is distinct from non-X particulars. *Prasajya* (absolute non-implicative negation) simply states the bare truth that cow-particulars are not identical to non-cows.',
    nuanceAndEdgeCases:
      'By separating *paryudāsa* (which leaves a positive mental remainder) from *prasajya* (bare denial of identity), Śāntarakṣita blocks Kumārila’s charge that apoha reduces every utterance to pure nothingness (*abhāva*).',
    argueAndTeachPlaybook:
      'Cross-reference *prasajya* vs. *paryudāsa* negation with Madhyamaka (Suite 10)—same Sanskrit logical tools, applied here to semantics!',
    linkedConceptIds: ['kumarila-bhamaha-apoha-critique', 'ratnakirti-qualified-positive-apoha'],
    linkedSuiteIds: ['nagarjuna-madhyamaka', 'tathagatagarbha-synthesis'],
    primarySource: 'Śāntarakṣita, Tattvasaṃgraha 1003–1014 & Kamalaśīla, Pañjikā',
    recallAnchor: 'Śāntarakṣita’s triad: Direct mental image (*pratibimba*) + implicative exclusion (*paryudāsa*) + bare non-identity (*prasajya*).',
  },
  {
    id: 'ratnakirti-qualified-positive-apoha',
    name: 'Jñānaśrīmitra & Ratnakīrti: Anyāpohaviśiṣṭo Vidhiḥ',
    tier: 'Expert',
    subfield: 'apoha-semantics',
    definition:
      'The mature Vikramaśīla resolution of the apoha debate (*Apohaprakaraṇa* / *Apohasiddhi*): a word’s meaning is neither pure negation (*pratiṣedha*) nor pure positive universal (*vidhi*) followed sequentially by exclusion, but a single simultaneous grasp of a positive phenomenal form *qualified by* the exclusion of others (*anyāpohaviśiṣṭo vidhiḥ*).',
    intuitiveAnalogy:
      'Seeing a white patch against a dark frame: you don’t first see "white" in isolation and ten seconds later calculate "not-dark"—the contrast IS built directly into the single visual appearance.',
    mechanism:
      'Earlier post-Dharmakīrti Buddhists split into *pratiṣedhavādins* (negation-first) and *vidhivādins* (affirmation-first, like Dharmottara/Śāntarakṣita who sometimes sounded sequential). Jñānaśrīmitra and Ratnakīrti prove that neither sequential order works: if positive comes first, exclusion is superfluous; if negation comes first, circularity returns. Instead, cognition apprehends *anyāpohaviśiṣṭo vidhiḥ* in one undivided flash—like grasping "white" as already contrasted with non-white.',
    nuanceAndEdgeCases:
      'Crucially, "qualified by exclusion" does NOT mean the speaker consciously thinks the negative sentence "not a horse, not a pot..."! Rather, *exclusion* is an implicit functional qualifier embedded in the positive mental image’s determinate boundary (*vyavaccheda*), becoming explicit only when prompted ("Is a horse a cow? No").',
    argueAndTeachPlaybook:
      'Compare Ratnakīrti’s *Apohasiddhi* directly with modern inferentialist / contrastive semantics (e.g., Brandom or Saussurean differential value!).',
    linkedConceptIds: ['santarakshita-tripartite-apoha', 'santarakshita-ratnakirti-synthesis'],
    linkedSuiteIds: ['analytic-buddhist-philosophy'],
    primarySource: 'Jñānaśrīmitra, Apohaprakaraṇa; Ratnakīrti, Apohasiddhi',
    recallAnchor: 'Simultaneous *anyāpohaviśiṣṭo vidhiḥ*: positive mental form inherently contrasted with non-X in one flash.',
  },
  {
    id: 'one-in-many-universal-critique',
    name: 'Buddhist Refutation of Real Universals (Jāti/Sāmānya)',
    tier: 'Basic',
    subfield: 'apoha-semantics',
    definition:
      'The multi-pronged Buddhist dismantling of Nyāya–Vaiśeṣika real universals (eternal, partless, pervasive entities inhering in multiple particulars) via spatial localization paradoxes, causal impotence, and relation-regress.',
    intuitiveAnalogy:
      'Claiming one single invisible, unbreakable umbrella is simultaneously covering a cow in Delhi and a cow in Varanasi without stretching across the empty highway in between.',
    mechanism:
      'Dharmakīrti (PV *Svārthānumāna* 143–160) fires four questions at *gotva* ("cowness"): (1) Does it exist in the empty space between two cows? If yes, empty air is a cow! If no, how does it leap into a newborn calf without moving? (2) Does it reside wholly in each cow (multiplying one partless thing into many) or partially in each (making each cow half a cow)? (3) Since it is eternal, it fails *arthakriyā* and *kramākrama*. (4) Its relation of inherence (*samavāya*) triggers an infinite regress of relations.',
    nuanceAndEdgeCases:
      'Nyāya tried to answer (1) by saying *sāmānya* is omnipresent (*sarvagata*) yet *manifested* (*vyaṅgya*) only in cows. Dharmakīrti rejoins: an eternal entity cannot have its manifestation switched on and off without changing—or else what stops a horse from manifesting cowness?',
    argueAndTeachPlaybook:
      'Run the "Newborn Calf Puzzle" in class: where was eternal *gotva* one second before the calf was born, and how did it arrive without moving?',
    linkedConceptIds: ['anyapoha-exclusion', 'sambandhapariksa-relations'],
    linkedSuiteIds: ['sarvastivada-vaibhasika', 'sautrantika-critique'],
    primarySource: 'Dharmakīrti, PV Svārthānumāna 143–160; Śāntarakṣita, TS 707–745',
    recallAnchor: 'Newborn calf puzzle + whole/part dilemma + *samavāya* regress = real universals collapse.',
  },

  // Subfield 4: trairupya-hetucakra (5 concepts; base has 1 -> 6 total)
  {
    id: 'hetucakra-nine-cells',
    name: 'Hetucakraḍamaru: Complete 9-Cell Matrix Analysis',
    tier: 'Intermediate',
    subfield: 'trairupya-hetucakra',
    definition:
      'Dignāga’s terse, foundational logical treatise (*The Drum of the Wheel of Reasons*) mapping all 9 possible combinations of a reason’s distribution across homologues (*sapakṣa*: All / None / Some) and heterologues (*vipakṣa*: All / None / Some), assuming *pakṣadharmatā* is already satisfied.',
    intuitiveAnalogy:
      'A 3×3 diagnostic truth-grid for arguments: only two cells hit the green zone (no false positives, at least some true positives); two cells flip completely upside-down (contradictory); five cells scatter inconclusively.',
    mechanism:
      'Row 1 (in ALL sapakṣa): Cell 1 (All vipakṣa → *sādhāraṇa-anaikāntika*, e.g. knowable → permanent); **Cell 2 (No vipakṣa → VALID, e.g. produced → impermanent)**; Cell 3 (Some vipakṣa → inconclusive, e.g. impermanent → effort-born). Row 2 (in NO sapakṣa): Cell 4 (All vipakṣa → *viruddha*, e.g. produced → permanent); Cell 5 (No vipakṣa → *asādhāraṇa-anaikāntika*, e.g. audible → permanent/impermanent); Cell 6 (Some vipakṣa → *viruddha*, e.g. effort-born → permanent). Row 3 (in SOME sapakṣa): Cell 7 (All vipakṣa → inconclusive, e.g. impermanent → non-effort-born); **Cell 8 (No vipakṣa → VALID, e.g. effort-born → impermanent)**; Cell 9 (Some vipakṣa → inconclusive, e.g. incorporeal → permanent).',
    nuanceAndEdgeCases:
      'Note that all 9 cells in Dignāga’s original diagram use *Sound* (*śabda*) as the subject (*pakṣa*)—testing different attributes of sound against permanence/impermanence and effort-born/non-effort-born, reflecting the historic Mīmāṃsā–Buddhist debate on sound’s eternity!',
    argueAndTeachPlaybook:
      'Have students build the 3×3 grid from scratch using only "Sound is X because Y"—memorizing Cells 2 and 8 as valid, 4 and 6 as *viruddha*, and 5 as *asādhāraṇa*.',
    linkedConceptIds: ['trairupya-three-conditions', 'hetvabhasa-threefold-fallacies'],
    linkedSuiteIds: ['analytic-buddhist-philosophy'],
    primarySource: 'Dignāga, Hetucakraḍamaru 1–11',
    recallAnchor: '3×3 Wheel (all on *Sound*): Valid = Cells 2 & 8; Viruddha = 4 & 6; Asādhāraṇa = 5; Other inconclusive = 1, 3, 7, 9.',
  },
  {
    id: 'hetvabhasa-threefold-fallacies',
    name: 'Hetvābhāsa: Asiddha, Viruddha & Anaikāntika Fallacies',
    tier: 'Basic',
    subfield: 'trairupya-hetucakra',
    definition:
      'Dharmakīrti’s crisp three-part taxonomy of fallacious reasons (*hetvābhāsa*, NB 3) mapped directly onto violations of the three *trairūpya* conditions: *asiddha* (unestablished), *viruddha* (contradictory), and *anaikāntika* (inconclusive).',
    intuitiveAnalogy:
      'Three ways a medical blood test fails: (1) the sample isn’t even in the patient (*asiddha*), (2) the marker actually proves the patient is healthy (*viruddha*), or (3) the marker shows up randomly in both sick and healthy people (*anaikāntika*).',
    mechanism:
      '(1) *Asiddha* violates Condition 1 (*pakṣadharmatā*), e.g., *svarūpāsiddha* ("Sound is impermanent because it is visible"), *āśrayāsiddha* (unestablished subject like "the sky-lotus is fragrant"), or *anyatarāsiddha* (accepted by only one debater, like citing "momentariness" to prove something to a Naiyāyika). (2) *Viruddha* violates Conditions 2 & 3 inversely (present in 0 sapakṣa, present in vipakṣa → proves ¬S). (3) *Anaikāntika* fails Condition 3 (*sādhāraṇa*, appearing in vipakṣa) or Condition 2 (*asādhāraṇa*, appearing in neither sapakṣa nor vipakṣa).',
    nuanceAndEdgeCases:
      'Watch out for *viruddhāvyabhicārin* (two apparently valid arguments proving opposite conclusions, e.g. both permanent and impermanent sound), which Dignāga treated as a 4th inconclusive sub-type (*anaikāntika*)—whereas Dharmakīrti boldly *eliminated* it in NB 3, insisting two genuine *svabhāvapratibandha* proofs can never truly contradict each other!',
    argueAndTeachPlaybook:
      'Highlight *anyatarāsiddha* ("unestablished for one disputant"): in public *parārthānumāna*, a premise you believe true still fails if your opponent rejects it!',
    linkedConceptIds: ['trairupya-three-conditions', 'hetucakra-nine-cells'],
    linkedSuiteIds: ['early-buddhist-praxis', 'nagarjuna-madhyamaka'],
    primarySource: 'Dharmakīrti, Nyāyabindu 3.55–124; Pramāṇaviniścaya 3',
    recallAnchor: 'Fail Cond. 1 → *Asiddha*; Invert Cond. 2–3 → *Viruddha*; Leak into vipakṣa or nowhere → *Anaikāntika*.',
  },
  {
    id: 'svadharmi-ubhayasiddha-debate',
    name: 'Ubhayasiddha (Common Ground) & The Āśrayāsiddha Trap in Debate',
    tier: 'Advanced',
    subfield: 'trairupya-hetucakra',
    definition:
      'The strict rule in Buddhist *parārthānumāna* that both the subject (*dharmin/pakṣa*) and the probative reason (*hetu*) must be mutually accepted (*ubhayasiddha*) by proponent and opponent—creating a notorious puzzle when Buddhists debate Ātman or Īśvara.',
    intuitiveAnalogy:
      'Two chess players cannot play if one refuses to admit the opponent’s queen exists on the board—yet if you want to prove "Ātman is impermanent," saying "Ātman" risks conceding your opponent’s eternal soul!',
    mechanism:
      'If a Buddhist argues "Ātman is non-eternal because it is existent," a Naiyāyika objects *āśrayāsiddha* (the Buddhist doesn’t believe Ātman exists!) or claims the Buddhist just conceded Ātman’s existence. Dignāga and Dharmakīrti resolve this by using *nominal/conceptual* subjects (*vikalpabuddhiparikalpita-dharmin*) or neutral mutually agreed loci (like "the referent of the word Ātman" or "sound as an audible phenomenon"), famously provoking Candrakīrti’s *Prāsaṅgika* critique against Bhāviveka’s *Svātantrika* syllogisms!',
    nuanceAndEdgeCases:
      'This exact rule (*ubhayasiddha*) is the root of the historic Prāsaṅgika–Svātantrika split in Madhyamaka (Suite 10): Candrakīrti charged that an ultimate Mādhyamika and an essentialist realist share NO mutually established *svabhāva*-free subject for an autonomous Dignāgan syllogism!',
    argueAndTeachPlaybook:
      'Bridge Suite 13 and Suite 10 directly through *āśrayāsiddha*: show students how Dignāga’s strict logic rule created the Bhāviveka–Candrakīrti debate.',
    linkedConceptIds: ['hetvabhasa-threefold-fallacies', 'trairupya-three-conditions'],
    linkedSuiteIds: ['nagarjuna-madhyamaka'],
    primarySource: 'Dharmakīrti, Pramāṇavārttika Parārthānumāna & Vādanyāya; Candrakīrti, Prasannapadā Ch. 1',
    recallAnchor: '*Ubhayasiddha* = shared subject + shared reason; else *āśrayāsiddha* or *anyatarāsiddha* kills the syllogism.',
  },
  {
    id: 'pararthanumana-two-methods',
    name: 'Sādharmya vs. Vaidharmya Syllogisms (Modus Ponens & Modus Tollens)',
    tier: 'Intermediate',
    subfield: 'trairupya-hetucakra',
    definition:
      'Dharmakīrti’s two equivalent verbal forms of *parārthānumāna* in Nyāyabindu 3.9–29: *sādharmya-prayoga* (positive concomitance formulation, matching Modus Ponens) and *vaidharmya-prayoga* (contrapositive formulation, matching Modus Tollens).',
    intuitiveAnalogy:
      'Stating the same safety rule positively ("Everyone who enters the lab wears goggles; Devadatta entered the lab") or contrapositively ("Nobody without goggles is in the lab; Devadatta is in the lab").',
    mechanism:
      '*Sādharmya* states positive *anvaya*: "Whatever is produced is impermanent, like a pot; and sound is produced" (∀x(Hx → Sx), Hp ⊢ Sp). *Vaidharmya* states contrapositive *vyatireka*: "Wherever impermanence is absent, being produced is absent, like in eternal space; and sound is produced" (∀x(¬Sx → ¬Hx), Hp ⊢ Sp). Dharmakīrti proves both convey the exact same logical force because genuine *vyāpti* is bi-aspectual.',
    nuanceAndEdgeCases:
      'Why bother keeping *vaidharmya* if it’s logically equivalent to *sādharmya*? Because in live debate, an opponent often denies a counterexample or gets confused about *sapakṣa*; stating the *vaidharmya* form forces them to confront the impossible *vipakṣa* (e.g., an eternal produced thing) directly!',
    argueAndTeachPlaybook:
      'Show students that *anvaya* (H → S) and *vyatireka* (¬S → ¬H) are simply logical contrapositives of a single *vyāpti*!',
    linkedConceptIds: ['trairupya-three-conditions', 'hetucakra-nine-cells'],
    linkedSuiteIds: ['analytic-buddhist-philosophy'],
    primarySource: 'Dharmakīrti, Nyāyabindu 3.9–29',
    recallAnchor: '*Sādharmya* = H → S (positive example); *Vaidharmya* = ¬S → ¬H (contrapositive negative example).',
  },
  {
    id: 'vadanyaya-debate-rules',
    name: 'Dharmakīrti’s Vādanyāya: Rational Reform of Nigrahasthāna (Defeat Grounds)',
    tier: 'Advanced',
    subfield: 'trairupya-hetucakra',
    definition:
      'Dharmakīrti’s treatise *Vādanyāya* ("Logic of Debate"), which radically sweeps away Nyāya’s 22 rhetorical and nitpicking grounds of defeat (*nigrahasthāna*)—like speaking too fast or repeating a syllable—replacing them strictly with two logical defeat conditions: *asādhanāṅgavacana* and *adoṣodbhāvana*.',
    intuitiveAnalogy:
      'Throwing out petty courtroom technicalities ("you coughed while reading the brief!") so that a trial can be lost ONLY by failing to prove your case or falsely attacking a valid proof.',
    mechanism:
      'Nyāya Sūtra 5.2 listed 22 *nigrahasthānas* including hesitation, distraction, and speaking inaudibly. In *Vādanyāya*, Dharmakīrti argues that real philosophical debate aims at truth (*tattvabubhutsā*), not verbal ambush: the proponent loses strictly by *asādhanāṅgavacana* (failing to state valid *trairūpya* premises or stating fallacies), and the respondent loses strictly by *adoṣodbhāvana* (failing to point out an actual flaw in a bad argument or inventing fake flaws in a sound one).',
    nuanceAndEdgeCases:
      'Dharmakīrti even rejects Nyāya’s *pratijñāhāni* and *hetvantara* as separate defeat grounds, showing every genuine logical failure reduces cleanly to violating *trairūpya* or misidentifying a *hetvābhāsa*.',
    argueAndTeachPlaybook:
      'Highlight *Vādanyāya* as one of the earliest treatises on pure argumentative ethics and informal logic in world history.',
    linkedConceptIds: ['hetvabhasa-threefold-fallacies', 'pararthanumana-two-methods'],
    linkedSuiteIds: ['early-buddhist-praxis', 'councils-and-canonization'],
    primarySource: 'Dharmakīrti, Vādanyāya (with Śāntarakṣita’s Vipañcitārthā commentary)',
    recallAnchor: '22 Nyāya rhetorical traps → 2 Dharmakīrtian rules: fail to prove (*asādhanāṅgavacana*) or invent fake faults (*adoṣodbhāvana*).',
  },

  // Subfield 5: dharmakirti-causal-realism (6 concepts; base has 1 -> 7 total)
  {
    id: 'svabhavapratibandha-necessity',
    name: 'Svabhāvapratibandha: Solving Induction via Tādātmya & Tadutpatti',
    tier: 'Advanced',
    subfield: 'dharmakirti-causal-realism',
    definition:
      'Dharmakīrti’s masterstroke in PV *Svārthānumāna* 1–39 and *Hetubindu*: grounding universal invariable concomitance (*vyāpti / avinābhāva*) in an objective natural tie (*svabhāvapratibandha*)—exclusively either essential identity (*tādātmya*) or causal origination (*tadutpatti*).',
    intuitiveAnalogy:
      'Why are you 100% certain "every oak is a tree" and "all real smoke comes from fire," yet NOT certain "all crows are black"? Because oak-nature includes tree-nature (*tādātmya*) and smoke originates from fire (*tadutpatti*), whereas blackness has no natural tie to crowhood!',
    mechanism:
      'Against Cārvāka skeptics (who rightly objected that observing 1,000 smoky fires can never rule out an unobserved smokeless fire or fireless smoke), Dharmakīrti replies that mere co-observation (*darśana*) and non-observation (*adarśana*) NEVER generate necessity on their own! Necessity arises only when H’s very existence depends on S—either because H *is* S in essence (*tādātmya*, yielding *svabhāva-hetu*) or because H *arises from* S (*tadutpatti*, yielding *kārya-hetu*). Without one of those two ties, any correlation could break tomorrow.',
    nuanceAndEdgeCases:
      'What about Dharmakīrti’s third reason, *anupalabdhi-hetu*? It does not introduce a third *ontological* tie! Instead, non-apprehension rests on *tādātmya* between "being perceptible under full conditions and unperceived" and "being treated as absent" (specifically, *svabhāva-anupalabdhi* reduces conceptually to *svabhāva-hetu*).',
    argueAndTeachPlaybook:
      'Present Dharmakīrti’s explicit debate with Cārvāka: "Why can’t an emerald-colored fire or white crow exist, whereas fireless real smoke cannot?"',
    linkedConceptIds: ['arthakriya-efficacy', 'svabhava-karya-anupalabdhi', 'pancakarani-causal-test'],
    linkedSuiteIds: ['pre-buddhist-matrix', 'analytic-buddhist-philosophy'],
    primarySource: 'Dharmakīrti, Pramāṇavārttika Svārthānumāna 1–39; Hetubindu; Nyāyabindu 2.11–18',
    recallAnchor: 'Observation alone ≠ necessity; only *tādātmya* (same nature) or *tadutpatti* (causal origin) locks *vyāpti*.',
  },
  {
    id: 'svabhava-karya-anupalabdhi',
    name: 'Dharmakīrti’s Three Valid Hetus (Svabhāva, Kārya, Anupalabdhi)',
    tier: 'Intermediate',
    subfield: 'dharmakirti-causal-realism',
    definition:
      'The exhaustive triad of valid inferential reasons in Nyāyabindu 2.11–18: (1) *svabhāva-hetu* (inference from own-nature via *tādātmya*), (2) *kārya-hetu* (inference from effect to cause via *tadutpatti*), and (3) *anupalabdhi-hetu* (inference of absence from non-perception of a perceptible).',
    intuitiveAnalogy:
      'Three legitimate reasoning tracks: (1) definitional/taxonomic inclusion ("it’s a pine, so it’s a tree"), (2) causal detective work ("ash/smoke → prior fire"), and (3) justified absence-check ("brightly lit empty desk → no coffee mug here").',
    mechanism:
      '(1) *Svabhāva-hetu* infers a broader conceptual property from a narrower one applying to the exact same particular ("produced → impermanent", "śiṃśapā → tree"). (2) *Kārya-hetu* infers a distinct prior cause from its realized effect ("smoke → fire"). (3) *Anupalabdhi-hetu* justifies negative statements and action ("no pot here") when *upalabdhilakṣaṇaprāpti* holds; Dharmakīrti expands *anupalabdhi* into 11 (or 8) formal sub-varieties in NB 2.31–42 (e.g., *svabhāvānupalabdhi*, *kāryānupalabdhi*, *viruddhopalabdhi* like "no coldness here because fierce fire is perceived").',
    nuanceAndEdgeCases:
      'Why does NB 2.31 list *viruddhopalabdhi* ("feeling heat proves no cold sensation here") under *anupalabdhi*? Because perceiving an incompatible positive state (*fire/heat*) logically entails the non-apprehension/absence of its opposite (*cold*)—showing all negative inferences unify under *anupalabdhi*!',
    argueAndTeachPlaybook:
      'Drill students on why *kāraṇa-hetu* ("there is fuel/fire, therefore smoke MUST follow") is EXCLUDED: auxiliary causes can fail or be blocked!',
    linkedConceptIds: ['svabhavapratibandha-necessity', 'trairupya-three-conditions'],
    linkedSuiteIds: ['sautrantika-critique'],
    primarySource: 'Dharmakīrti, Nyāyabindu 2.11–47; Hetubindu',
    recallAnchor: '3 Valid Hetus: *Svabhāva* (tādātmya) + *Kārya* (tadutpatti) + *Anupalabdhi* (absence of perceptible).',
  },
  {
    id: 'pancakarani-causal-test',
    name: 'Pañcakāraṇī: Dharmakīrti’s Five-Fold Method for Discovering Causality',
    tier: 'Advanced',
    subfield: 'dharmakirti-causal-realism',
    definition:
      'The empirical protocol (PV *Svārthānumāna* 34–38, systematized by Śāntarakṣita and Mokṣākaragupta as *pañcakāraṇī*, "five cognitive steps") using joint perception (*pratyakṣa*) and non-perception (*anupalabdhi*) to establish *tadutpatti* between two phenomena like fire and smoke.',
    intuitiveAnalogy:
      'Controlled A/B experimental testing before modern statistics: verify baseline absence, introduce X, observe Y appear, remove X, observe Y disappear.',
    mechanism:
      'The five steps are: (1) non-perception of smoke prior to fire (while all perceptual conditions hold), (2) perception of fire, (3) immediate subsequent perception of smoke, (4) non-perception of fire (removal), and (5) subsequent non-perception of smoke—provided no other visible candidate cause explains the smoke. Earlier, Dharmakīrti sometimes summarizes this as *trikāraṇī* (three steps: non-apprehension before, apprehension of cause, apprehension of effect).',
    nuanceAndEdgeCases:
      'Does *pañcakāraṇī* guarantee no invisible demon or hidden wire produced the smoke? Dharmakīrti’s reply is nuanced: once *pañcakāraṇī* establishes that fire has the nature to produce smoke and smoke does not arise when fire-conditions vanish, positing unperceived occult causes (*adṛṣṭa*) without evidence fails epistemic parsimony and leaves causal discourse intact unless falsified.',
    argueAndTeachPlaybook:
      'Compare Dharmakīrti’s *pañcakāraṇī* side-by-side with J. S. Mill’s Joint Method of Agreement and Difference (1843)—over 1,100 years earlier!',
    linkedConceptIds: ['svabhavapratibandha-necessity', 'svabhava-karya-anupalabdhi'],
    linkedSuiteIds: ['early-buddhist-praxis', 'analytic-buddhist-philosophy'],
    primarySource: 'Dharmakīrti, Pramāṇavārttika Svārthānumāna 34–38; Mokṣākaragupta, Tarkabhāṣā',
    recallAnchor: 'Pañcakāraṇī: ¬S → +F → +S → ¬F → ¬S (Mill’s Method in 7th-c. India).',
  },
  {
    id: 'kramakrama-momentariness-proof',
    name: 'Kramākrama Dilemma & Proof of Universal Momentariness (Kṣaṇabhaṅga)',
    tier: 'Intermediate',
    subfield: 'dharmakirti-causal-realism',
    definition:
      'Dharmakīrti’s signature causal proof that every real existent must perish immediately in the moment it arises (*kṣaṇika*), because any putatively enduring entity faces an inescapable fork regarding simultaneous (*akrama*) versus sequential (*krama*) production of effects.',
    intuitiveAnalogy:
      'A seed sitting in a dry jar for three years: if the seed itself had zero inner change from Year 1 to Year 3, why didn’t it sprout in Year 1? If it needed water and soil to *change* its causal readiness, then the Year 1 dry seed and Year 3 wet seed are NOT the same unchanged entity!',
    mechanism:
      'Suppose entity E is real (*arthakriyāsamartha*) yet endures unchanged across t1 and t2. At t1, E either possesses the capacity to produce effect Y or lacks it. If E possesses it at t1, Y must arise at t1—so why wasn’t every later effect of E produced all at once at t1 (*akrama*)? If E waits for auxiliary conditions (*sahakārin*) at t2, does the auxiliary condition alter E or not? If it does NOT alter E, E at t2 is identical to E at t1 and still can’t act! If it DOES alter E, then E-at-t1 has ceased and a *new* momentary state E-at-t2 arose!',
    nuanceAndEdgeCases:
      'Wait—if everything perishes spontaneously in a single instant (*ahetuka-vināśa*), doesn’t a hammer smash a pot? Dharmakīrti’s radical Abhidharma-Sautrāntika answer: destruction (*vināśa*) needs NO external cause (*nirhetuka*)! The pot-moment naturally ceases on its own; the hammer merely acts as a cause for the *arising* of a new series of potsherd-moments (*visadṛśasantānotpatti*)!',
    argueAndTeachPlaybook:
      'Always pair *kramākrama* with Dharmakīrti’s startling doctrine of *causeless destruction* (*vināśasya nirhetukatva*): the hammer doesn’t cause non-existence; it causes *potsherds*.',
    linkedConceptIds: ['arthakriya-efficacy', 'ratnakirti-sattvanumana'],
    linkedSuiteIds: ['sautrantika-critique', 'theravada-abhidhamma'],
    primarySource: 'Dharmakīrti, Pramāṇavārttika; Hetubindu; Ratnakīrti, Kṣaṇabhaṅgasiddhi',
    recallAnchor: 'Permanent cause → either all effects at t=0 (*akrama*) or impossible change (*krama*); destruction needs no cause.',
  },
  {
    id: 'sambandhapariksa-relations',
    name: 'Sambandhaparīkṣā: Dharmakīrti’s Critique of Real Relations',
    tier: 'Expert',
    subfield: 'dharmakirti-causal-realism',
    definition:
      'Dharmakīrti’s brief, lethal treatise *Sambandhaparīkṣā* (25 verses + autocommentary) dismantling the Nyāya–Vaiśeṣika claim that relations—such as inherence (*samavāya*), conjunction (*saṃyoga*), and cause–effect relation—exist as real third entities connecting relata.',
    intuitiveAnalogy:
      'Trying to glue two bricks together with a real "glue-brick": soon you need super-glue to attach the glue-brick to Brick 1 and more glue for Brick 2, launching an endless chain of bricks!',
    mechanism:
      'Dharmakīrti poses a general dilemma against any real relation R linking A and B: (1) Dependence (*pāratantrya*): if R requires A and B to already exist before relating them, then A and B are independent and need no relation—while if A and B aren’t yet formed, R cannot connect non-existents! (2) Infinite regress (*anavasthā*): if R is a real distinct entity connecting A and B, what connects R to A and R to B? Another relation R2? (3) Fusion (*rūpaśleṣa*): two distinct things cannot fuse into one without losing their separate identities. Hence relations like causality, subject–object, and inherence are purely conceptual constructs (*kalpanā*) grounded in sequential arising (*nirantara-utpatti*).',
    nuanceAndEdgeCases:
      'Even *tadutpatti* and *tādātmya* are NOT real "glue-entities" sitting between fire and smoke! In *Sambandhaparīkṣā*, Dharmakīrti makes clear that "causal relation" simply describes the bare *immediacy of successive arising* (*kāryakāraṇabhāva* = *bhāvābhāvānurodhitā*), conceptualized by thought for practical inference.',
    argueAndTeachPlaybook:
      'Point out the uncanny parallel to F. H. Bradley’s famous "Bradley’s Regress" in *Appearance and Reality* (1893)—Dharmakīrti wrote the exact same regress 1,250 years earlier!',
    linkedConceptIds: ['svabhavapratibandha-necessity', 'one-in-many-universal-critique'],
    linkedSuiteIds: ['nagarjuna-madhyamaka', 'analytic-buddhist-philosophy'],
    primarySource: 'Dharmakīrti, Sambandhaparīkṣā 1–25 & Vṛtti',
    recallAnchor: 'No real "glue-entities": *Sambandhaparīkṣā* anticipates Bradley’s Regress against *samavāya* and real relations.',
  },
  {
    id: 'dharmakirti-isvara-critique',
    name: 'Dharmakīrti’s Critique of Creator God (Īśvara) & Eternal Teleology',
    tier: 'Intermediate',
    subfield: 'dharmakirti-causal-realism',
    definition:
      'Dharmakīrti’s systematic refutation in PV *Pramāṇasiddhi* 10–28 (and *Svārthānumāna*) of the Nyāya–Vaiśeṣika cosmological/teleological inference for a permanent Creator God (*Īśvara*) from worldly complexity ("products like mountains have an intelligent maker, like a pot").',
    intuitiveAnalogy:
      'Inferring from "an anthill has a shape like a clay pot" that a giant human potter sculpted the Himalayas—confusing *specific* human-artifact shape (*sanniveśaviśeṣa*) with *mere* generic shape.',
    mechanism:
      'Dharmakīrti exposes two fatal logical flaws in the Nyāya design argument: (1) *Anaikāntika / Viruddha* in the reason "being an arrangement of parts (*sanniveśa*)": we infer a potter from a pot because of its *specific* potter-shaped features known via *tadutpatti*, NOT from mere spatial shape—mountains and trees lack potter-features (just as ant-mounds arise without potters); (2) *Kramākrama* contradiction: an eternal, unchanging *Īśvara* could not create the world sequentially in time without either changing his own nature or creating everything at once, and if he depends on karma/instruments he isn’t autonomous.',
    nuanceAndEdgeCases:
      'In PV *Pramāṇasiddhi* 28ff., Dharmakīrti uses the same causal reasoning to defend *past and future lives* against Cārvāka physicalists: since every momentary cognition requires a homogeneous mental *upādāna-kāraṇa* (material mental cause, not mere inert body elements), a dying person’s last mind-moment cannot vanish causelessly and must condition a successor mind-moment!',
    argueAndTeachPlaybook:
      'Pair Dharmakīrti’s anti-Īśvara critique with his anti-Cārvāka rebirth proof in PV *Pramāṇasiddhi*—both flow identically from strict causal homogeneity!',
    linkedConceptIds: ['kramakrama-momentariness-proof', 'pramanabhuta-buddha'],
    linkedSuiteIds: ['pre-buddhist-matrix', 'buddhavacana-nikayas'],
    primarySource: 'Dharmakīrti, Pramāṇavārttika Pramāṇasiddhi 10–65; Śāntarakṣita, TS 46–93 (Īśvaraparīkṣā)',
    recallAnchor: 'No *Īśvara*: flawed design analogy + *kramākrama* contradiction; yet mental causality proves rebirth against Cārvāka.',
  },

  // Subfield 6: svasamvedana-idealism (5 concepts; base has 1 -> 6 total)
  {
    id: 'dharmakirti-sliding-scale',
    name: 'Dharmakīrti’s Sliding Scale of Analysis (Sautrāntika → Yogācāra)',
    tier: 'Advanced',
    subfield: 'svasamvedana-idealism',
    definition:
      'The hermeneutical key (identified by Georges Dreyfus and John Dunne) explaining why Dharmakīrti argues as a Sautrāntika external realist in portions of *Nyāyabindu* and *PV Pratyakṣa* before ascending to Yogācāra *vijñaptimātra* idealism later in the very same treatises.',
    intuitiveAnalogy:
      'A multi-stage pedagogical rocket: Stage 1 uses external particular-realist boosters to blow up eternal Ātman, God, and universals; once those are cleared, Stage 2 jettisons external matter itself via *sahopalambhaniyama*.',
    mechanism:
      'At the Sautrāntika tier, Dharmakīrti concedes external *svalakṣaṇa* causes producing internal mental representations (*sārūpya*)—allowing smooth debate with Nyāya/Mīmāṃsā on perception, inference, and causal efficacy. Then, in PV *Pratyakṣa* 208–219 and 320–485 (and PVin 1.54ff.), he explicitly remarks that external objects were provisionally granted for common discourse, turning *ālambana* and *sahopalambhaniyama* against externalism to establish non-dual *svasaṃvedana* consciousness (*vijñaptimātra*).',
    nuanceAndEdgeCases:
      'Traditional Tibetan doxography (*grub mtha’*) preserves this exact tension: Sakya and Gelug scholars often classify Dharmakīrti’s *PV* predominantly as Cittamātra (Yogācāra) *following* reasoning, while treating *Nyāyabindu*’s baseline presentation as Sautrāntika-style.',
    argueAndTeachPlaybook:
      'Quote PV *Pratyakṣa* 219 directly ("we previously accepted external objects only in conformity with worldly convention") whenever a student asks whether Dharmakīrti contradicted himself.',
    linkedConceptIds: ['svasamvedana-reflexive', 'sahopalambhaniyama-idealism'],
    linkedSuiteIds: ['sautrantika-critique', 'yogacara-cittamatra', 'tibetan-scholasticism'],
    primarySource: 'Dharmakīrti, Pramāṇavārttika Pratyakṣa 208–219, 320–398; Pramāṇaviniścaya 1.54–59',
    recallAnchor: 'Stage 1 (Sautrāntika): *svalakṣaṇas* kill permanence. Stage 2 (Yogācāra): *sahopalambhaniyama* dissolves external matter.',
  },
  {
    id: 'sahopalambhaniyama-idealism',
    name: 'Sahopalambhaniyama: Rule of Invariable Co-Apprehension',
    tier: 'Advanced',
    subfield: 'svasamvedana-idealism',
    definition:
      'Dharmakīrti’s celebrated epistemic proof of Yogācāra idealism (PVin 1.54cd): *sahopalambhaniyamād abhedo nīlataddhiyoḥ*—"because blue and the awareness of blue are invariably apprehended together, they are non-different," like the illusory double moon.',
    intuitiveAnalogy:
      'Whenever you look at a double moon by pressing your eyeball, the two moons never appear independently of each other or of the visual blur—proving they are not two independent moons in the sky.',
    mechanism:
      'Two genuinely distinct things (like a pot and a cloth, or two real stars) can be experienced independently. Yet nobody has EVER experienced an unperceived blue, nor a blue-awareness completely devoid of phenomenal blue-aspect. Coupled with *apratyakṣopalambhasya nārthadṛṣṭiḥ prasidhyati* ("without direct perception of awareness itself, no object-seeing can be established"), Dharmakīrti concludes that object-appearance and awareness are two facets of one non-dual cognitive event.',
    nuanceAndEdgeCases:
      'Both Kumārila (*Ślokavārttika Śūnyavāda/Nirālambanavāda*) and Udayana (*Ātmatattvaviveka*) mounted fierce counterattacks: "co-apprehension" (*saha*) proves epistemic co-dependence under perception, not ontological identity—you can’t see a dark room without light either, yet light isn’t the room! Late Yogācārins (Prajñākaragupta, Jñānaśrīmitra) replied by reformulating *saha* as *ekapratibhāsa* (unitary phenomenal presentation).',
    argueAndTeachPlaybook:
      'Pair *sahopalambhaniyama* with George Berkeley’s 1710 "Master Argument" (you cannot conceive an unconceived tree)—and ask students who has the stronger realist rebuttal: Udayana or Locke/Reid?',
    linkedConceptIds: ['svasamvedana-reflexive', 'dharmakirti-sliding-scale'],
    linkedSuiteIds: ['yogacara-cittamatra', 'analytic-buddhist-philosophy'],
    primarySource: 'Dharmakīrti, Pramāṇaviniścaya 1.54cd–59; PV Pratyakṣa 388–391; Jñānaśrīmitra, Sākārasiddhiśāstra',
    recallAnchor: '*Sahopalambhaniyama*: never blue without awareness of blue → non-different (*abheda*) like double-moon illusion.',
  },
  {
    id: 'santanantarasiddhi-solipsism',
    name: 'Santānāntarasiddhi: Refuting Solipsism Within Idealism',
    tier: 'Advanced',
    subfield: 'svasamvedana-idealism',
    definition:
      'Dharmakīrti’s dedicated short treatise (*Proof of Other Mindstreams*) demonstrating that even if external physical bodies are merely internal representations within consciousness (*vijñaptimātra*), an idealist can still rigorously infer the existence of other distinct sentient mindstreams (*santānāntara*).',
    intuitiveAnalogy:
      'Even inside a networked virtual-reality headset where you never directly touch physical hardware outside your screen, noticing coherent unscripted replies answering your messages proves another user is logged in.',
    mechanism:
      'Critics charged Yogācāra with solipsism: if there are no real external bodies, how can you infer other minds? Dharmakīrti replies via *kārya-hetu*: within my own stream, I observe an invariable causal pattern—my own volitions (*cetanā*) precede representations of my own speech and bodily movement. When I encounter coherent, purposeful speech and bodily-movement representations *not* preceded by my own volition, I validly infer another volitional mindstream as their indirect causal condition—employing the exact same structural inference a Sautrāntika externalist uses!',
    nuanceAndEdgeCases:
      'Does Dharmakīrti prove *strictly* how the Buddha knows other minds? In the closing section of *Santānāntarasiddhi*, he adds a striking Yogācāra caveat: for an awakened Buddha, ordinary dualistic subject–object representational mediation falls away, though even *Santānāntarasiddhi* leaves enlightened intersubjectivity partially beyond ordinary conceptual *vyavahāra*.',
    argueAndTeachPlaybook:
      'Show how *Santānāntarasiddhi* bridges epistemology and Mahāyāna ethics: without proving other mindstreams, Bodhisattva compassion (*mahākaruṇā*) would collapse into self-directed daydreaming!',
    linkedConceptIds: ['sahopalambhaniyama-idealism', 'svabhava-karya-anupalabdhi'],
    linkedSuiteIds: ['yogacara-cittamatra', 'prajnaparamita-mahayana'],
    primarySource: 'Dharmakīrti, Santānāntarasiddhi (preserved in Tibetan; edited/reconstructed into Sanskrit)',
    recallAnchor: 'Volition-free purposeful speech appearing in my stream → *kārya-hetu* proving other mindstreams without needing external flesh.',
  },
  {
    id: 'svasamvedana-vs-nyaya-anuvyavasaya',
    name: 'Svasaṃvedana vs. Nyāya Anuvyavasāya (Second-Order Introspection)',
    tier: 'Intermediate',
    subfield: 'svasamvedana-idealism',
    definition:
      'The sharpest epistemological debate in Indian philosophy of mind: Buddhist *svaprakāśa* / *svasaṃvedana* (every cognition is intrinsically self-aware at the instant it arises) versus Nyāya–Vaiśeṣika *paraprakāśa* / *anuvyavasāya* (cognition C1 grasps only an outer object and becomes known only if a separate second-order cognition C2 reflects on C1).',
    intuitiveAnalogy:
      'Built-in illuminated dashboard (light shines automatically when the engine runs) versus needing a handheld flashlight in a second step just to check whether the first sensor registered anything.',
    mechanism:
      'Nyāya holds that cognition is purely outward-facing (*vyavasāya*: "this is blue"); only optionally later does an inner mental perception (*anuvyavasāya*: "I know that I see blue") observe C1. Dharmakīrti attacks this with three hammers: (1) *Anavasthā* (regress): if C1 isn’t known until C2 observes it, C2 isn’t known until C3 observes C2, ad infinitum; (2) *Contemporaneous blind spot*: while C1 is happening, you’d be functionally unconscious of seeing blue; (3) *Momentary mismatch*: since C1 has already perished by the time C2 arises, C2 could never directly perceive C1!',
    nuanceAndEdgeCases:
      'Note the third school in this classical triangle: Bhāṭṭa Mīmāṃsā (*jñātatā-anumāna*) claimed cognitions are NEVER directly perceived at all—we only *infer* that we saw a pot from a newly acquired quality of "knownness" (*jñātatā*) on the pot itself! Dignāga and Dharmakīrti demolish *jñātatā* even more briskly via memory and *apratyakṣopalambhasya*.',
    argueAndTeachPlaybook:
      'Map the classic 3-way Indian philosophy of mind table: Buddhists (intrinsic *svaprakāśa*), Nyāya (second-order *anuvyavasāya*), Bhāṭṭa Mīmāṃsā (inferred *jñātatā*).',
    linkedConceptIds: ['svasamvedana-reflexive', 'pramana-phala-identity'],
    linkedSuiteIds: ['analytic-buddhist-philosophy', 'neuroscience-secular-ai-now'],
    primarySource: 'Dharmakīrti, PV Pratyakṣa 320–485; Nyāyamañjarī (Jayanta Bhaṭṭa); Ślokavārttika',
    recallAnchor: '3 Indian theories of knowing awareness: Buddhist *svasaṃvedana* vs. Nyāya *anuvyavasāya* vs. Bhāṭṭa *jñātatā*.',
  },
  {
    id: 'prasangika-anti-svasamvedana',
    name: 'Candrakīrti & Śāntideva’s Critique of Svasaṃvedana',
    tier: 'Expert',
    subfield: 'svasamvedana-idealism',
    definition:
      'The intra-Mahāyāna demolition of Yogācāra–Pramāṇa reflexive self-awareness by Prāsaṅgika Mādhyamikas—especially Candrakīrti (Madhyamakāvatāra 6.72–78) and Śāntideva (Bodhicaryāvatāra 9.17–26)—deploying self-action impossibility analogies and the rat-bite memory argument.',
    intuitiveAnalogy:
      'A razor-sharp sword cannot cut its own blade, an acrobat cannot climb onto their own shoulders, and a sleeper bitten by a rat doesn’t need to feel the bite at midnight to infer it from the swelling at dawn.',
    mechanism:
      'Against Dharmakīrti’s lamp analogy, Candrakīrti and Śāntideva ask: does darkness ever cover a lamp so that it needs to "illuminate itself" (BCA 9.18)? No—a lamp simply illuminates pots; calling it "self-illuminating" is a category mistake. Against Dharmakīrti’s memory argument, Śāntideva (BCA 9.24) offers the rat-bite analogy: a hibernating animal bitten in winter remembers the bite *inferentially* when the poison swells in spring—similarly, remembering an object ("blue") lets us infer our past seeing of blue without invoking intrinsic *svasaṃvedana*!',
    nuanceAndEdgeCases:
      'Later Tibetan debates (Tsongkhapa vs. Śākya Chokden / Mipham) turned heavily on this exact dispute: Tsongkhapa followed Candrakīrti in rejecting *svasaṃvedana* even conventionally, whereas Gorampa, Śākya Chokden, and Mipham defended Śāntarakṣita’s conventional acceptance of *svasaṃvedana*!',
    argueAndTeachPlaybook:
      'Stage BCA 9.24 (rat-bite) vs. Dharmakīrti’s phenomenalist reply (inference explains *that* I saw, not *what it felt like* to see—the *qualia* of experience!).',
    linkedConceptIds: ['svasamvedana-reflexive', 'svasamvedana-vs-nyaya-anuvyavasaya'],
    linkedSuiteIds: ['nagarjuna-madhyamaka', 'tibetan-scholasticism'],
    primarySource: 'Candrakīrti, Madhyamakāvatāra 6.72–78; Śāntideva, Bodhicaryāvatāra 9.17–26',
    recallAnchor: 'Sword cannot cut itself + Rat-bite poison (BCA 9.24) = Prāsaṅgika rejection of *svasaṃvedana*.',
  },

  // Subfield 7: late-navya-pramana (9 concepts; base has 1 -> 10 total)
  {
    id: 'dharmottara-grhya-adhyavaseya',
    name: 'Dharmottara’s Grāhya vs. Adhyavaseya Split',
    tier: 'Expert',
    subfield: 'late-navya-pramana',
    definition:
      'Dharmottara’s influential commentarial distinction in *Nyāyabinduṭīkā* separating what a cognition *directly grasps* in its phenomenal appearance (*grāhya* / *pratibhāsa*) from what it *pragmatically determines and targets for action* (*adhyavaseya*).',
    intuitiveAnalogy:
      'A radar blip on a screen (*grāhya*) versus the real physical aircraft in the sky (*adhyavaseya*) that the pilot maneuvers around.',
    mechanism:
      'Dignāga’s *pramāṇavyavasthā* created an acute action paradox: if inference only ever accesses a causally inert mental universal (*sāmānyalakṣaṇa*), why does inferring fire on a hill successfully guide you to boil water at a real *svalakṣaṇa* fire? Dharmottara resolves this: inference’s *grāhya* is a mental image (*sāmānya*), yet via *adhyavasāya* (determinative projection) it makes a real particular (*svalakṣaṇa*) its *adhyavaseya*—reconciling strict object-dualism with practical efficacy!',
    nuanceAndEdgeCases:
      'Notice the subtle asymmetry: in *perception*, BOTH the *grāhya* and the *adhyavaseya* (once a subsequent conceptual judgment *niścaya* is triggered) point to the *svalakṣaṇa*—actually, perception is non-conceptual and lacks *adhyavasāya* itself, merely inducing a *niścaya* judgment whose *adhyavaseya* is the *svalakṣaṇa*!',
    argueAndTeachPlaybook:
      'Use Dharmottara’s *grāhya/adhyavaseya* pair to show how late Pramāṇa becomes a deeply sophisticated philosophy of intentionality and reference.',
    linkedConceptIds: ['two-pramana-vyavastha', 'samaropa-error-and-pragmatism'],
    linkedSuiteIds: ['analytic-buddhist-philosophy'],
    primarySource: 'Dharmottara, Nyāyabinduṭīkā 1.12–17; Durvekamiśra, Dharmottarapradīpa',
    recallAnchor: 'Inference: *grāhya* = conceptual universal; *adhyavaseya* = real particular targeted for action.',
  },
  {
    id: 'ratnakirti-sattvanumana',
    name: 'Jñānaśrīmitra & Ratnakīrti’s Sattvānumāna (Momentariness from Existence)',
    tier: 'Expert',
    subfield: 'late-navya-pramana',
    definition:
      'The crowning deductive syllogism of Vikramaśīla Buddhist logic (Jñānaśrīmitra’s *Kṣaṇabhaṅgādhyāya* and Ratnakīrti’s *Kṣaṇabhaṅgasiddhi*): "Whatever exists (*yat sat*) is momentary (*tat kṣaṇikam*), like a cloud/pot; and sound/everything exists"—eliminating external dependence on observed decay.',
    intuitiveAnalogy:
      'Instead of waiting to watch a mountain erode over millions of years, proving it is eroding right now from the bare definition of what it means for a real mountain to interact causally.',
    mechanism:
      'Earlier Buddhists proved momentariness empirically via *vināśitva* (things eventually break) or *kramākrama* directly. Jñānaśrīmitra and Ratnakīrti compress *arthakriyāsāmarthya* straight into the *hetu* *sattva* ("existence = capacity for causal efficacy") and prove *vyāpti* via *vipakṣabādhakapramāṇa* (a non-momentary thing cannot act either sequentially or simultaneously, hence cannot exist!). Because *sattva* entails *kṣaṇikatva* by *tādātmya* (svabhāva-hetu), existence itself proves momentariness!',
    nuanceAndEdgeCases:
      'Why did Ratnakīrti write *two* versions of *Kṣaṇabhaṅgasiddhi*—*Anvayātmikā* (positive concomitance) and *Vyatirekātmikā* (negative concomitance)? Because Naiyāyikas like Trilocana and Vācaspati Miśra attacked *both* positive *svabhāva-hetu* proofs and negative *vipakṣabādhaka* proofs, forcing Ratnakīrti to fortify both *sādharmya* and *vaidharmya* tracks separately!',
    argueAndTeachPlaybook:
      'Walk students through the 3-word Sanskrit gem: *yat sat tat kṣaṇikam* ("whatever exists is momentary") and unpack how *sattva* secretly carries *arthakriyā* inside it.',
    linkedConceptIds: ['kramakrama-momentariness-proof', 'antarvyapti-vs-bahirvyapti'],
    linkedSuiteIds: ['sautrantika-critique'],
    primarySource: 'Jñānaśrīmitra, Kṣaṇabhaṅgādhyāya; Ratnakīrti, Kṣaṇabhaṅgasiddhi (Anvayātmikā & Vyatirekātmikā)',
    recallAnchor: '*Yat sat tat kṣaṇikam*: Existence = *arthakriyā* → *kramākrama* kills permanence → *sattva* proves momentariness.',
  },
  {
    id: 'antarvyapti-vs-bahirvyapti',
    name: 'Antarvyāpti vs. Bahirvyāpti in Universal Inferences',
    tier: 'Expert',
    subfield: 'late-navya-pramana',
    definition:
      'The heated late-Buddhist logical debate (spearheaded by Ratnākaraśānti’s *Antarvyāptisamarthana* and Ratnakīrti) over whether universal concomitance (*vyāpti*) must always be illustrated in an external example outside the subject (*bahirvyāpti*) or can be proved strictly inside the subject (*antarvyāpti*).',
    intuitiveAnalogy:
      'When trying to prove a theorem about *all numbers*, you cannot point to a "number outside all numbers" as a sample—the proof must hold internally across the domain itself.',
    mechanism:
      'In standard Dignāgan *bahirvyāpti*, to prove "Sound is impermanent," you cite an external *dṛṣṭānta* (pot). But when proving "All existents are momentary" (*sattvānumāna*) or "All things are empty" (*śūnyatā*), the *pakṣa* swallows *everything*! Opponents (Nyāya) cried foul: "You have no external *sapakṣa* example!" Ratnākaraśānti and Ratnakīrti (with subtle differences) defend *antarvyāpti*: once *vipakṣabādhakapramāṇa* proves that *sattva* cannot coexist with permanence anywhere, concomitance is grasped internally within the *pakṣa* itself without needing an outside *dṛṣṭānta*.',
    nuanceAndEdgeCases:
      'Note the nuance between Ratnākaraśānti and Jñānaśrīmitra/Ratnakīrti: Ratnākaraśānti championed radical *antarvyāpti* even in everyday logic, whereas Jñānaśrīmitra and Ratnakīrti often maintained *bahirvyāpti* conventionally (using a single pot as *pakṣa* first, or restricted *sarva*) while allowing *vipakṣabādhaka* to generalize universally.',
    argueAndTeachPlaybook:
      'Connect *antarvyāpti* back to *Hetucakra* Cell 5 (*asādhāraṇa*): explain why *antarvyāpti* does NOT rehabilitate "sound is permanent because audible" (audibility lacks any *vipakṣabādhakapramāṇa*!).',
    linkedConceptIds: ['ratnakirti-sattvanumana', 'hetucakra-nine-cells'],
    linkedSuiteIds: ['nagarjuna-madhyamaka', 'analytic-buddhist-philosophy'],
    primarySource: 'Ratnākaraśānti, Antarvyāptisamarthana; Ratnakīrti, Kṣaṇabhaṅgasiddhi; Mokṣākaragupta, Tarkabhāṣā',
    recallAnchor: 'When *pakṣa* = everything existent, no external *dṛṣṭānta* exists → *antarvyāpti* + *vipakṣabādhaka* saves the proof.',
  },
  {
    id: 'sakara-vs-nirakara-yogacara',
    name: 'Sākāravāda vs. Nirākāravāda (Prajñākaragupta/Ratnakīrti vs. Ratnākaraśānti)',
    tier: 'Expert',
    subfield: 'late-navya-pramana',
    definition:
      'The great 10th–11th century Vikramaśīla internal split within Yogācāra–Pramāṇa over whether phenomenal appearances (*ākāra*, like blue and yellow) are *intrinsically real* facets of non-dual awareness (*sākāra* / *satyākāravāda*) or *false, ultimately unreal* illusions superimposed on luminous formless mind (*nirākāra* / *alīkākāravāda*).',
    intuitiveAnalogy:
      'Are waves *real* expressions of the ocean (*sākāra*), or are the wave-shapes themselves illusory optical distortions on an utterly flat, imageless sea (*nirākāra*)?',
    mechanism:
      '*Sākāravādins* (Dignāga, Dharmakīrti, Prajñākaragupta, Jñānaśrīmitra, Ratnakīrti) argue that if appearances (*ākāra*) were completely unreal, consciousness couldn’t distinguish blue from yellow or validate *svasaṃvedana*—defending *citrādvaita* ("variegated non-duality"). *Nirākāravādins* (led by Ratnākaraśānti in *Prajñāpāramitopadeśa* and *Vijñaptimātratāsiddhi*) counter via *ekānekaviyoga*: anything variegated (*citra*) cannot be genuinely single (*eka*), so appearances must be *alīka* (false), leaving only pure non-dual luminosity (*prakāśamātra*) real!',
    nuanceAndEdgeCases:
      'This exact Indian debate passed directly into Tibet as the fierce clash between *rNam bden pa* (True Aspectarians = *Satyākāravāda*) and *rNam rdzun pa* (False Aspectarians = *Alīkākāravāda*), shaping Kagyu Mahāmudrā and Shentong traditions!',
    argueAndTeachPlaybook:
      'Show students that Vikramaśīla housed BOTH giants at the exact same university—Jñānaśrīmitra/Ratnakīrti (*sākāra*) vs. their colleague Ratnākaraśānti (*nirākāra*)!',
    linkedConceptIds: ['svasamvedana-reflexive', 'santarakshita-ratnakirti-synthesis'],
    linkedSuiteIds: ['yogacara-cittamatra', 'tibetan-scholasticism', 'tathagatagarbha-synthesis'],
    primarySource: 'Jñānaśrīmitra, Sākārasiddhiśāstra; Ratnakīrti, Citrādvaitaprakāśavāda; Ratnākaraśānti, Vijñaptimātratāsiddhi',
    recallAnchor: 'Vikramaśīla divide: *Sākāra* (Jñānaśrīmitra/Ratnakīrti: *citrādvaita*) vs. *Nirākāra* (Ratnākaraśānti: imageless luminosity).',
  },
  {
    id: 'udayana-atmatattvaviveka-debate',
    name: 'Udayana’s Ātmatattvaviveka & The Navya-Nyāya Counteroffensive',
    tier: 'Expert',
    subfield: 'late-navya-pramana',
    definition:
      'The formidable Brahmanical reply by 10th–11th century Nyāya master Udayana (*Ātmatattvaviveka* / *Bauddhadhikkāra* and *Nyāyakusumāñjali*), systematically attacking Jñānaśrīmitra and Ratnakīrti on momentariness, external realism, universals, and enduring selfhood.',
    intuitiveAnalogy:
      'The decisive championship rematch: after 500 years of Buddhist logical dominance, Udayana builds a hyper-technical analytical defense of eternal Ātman, *jāti*, and *Īśvara* using the Buddhists’ own rigorous standards.',
    mechanism:
      'Udayana strikes four pillars: (1) Against *kṣaṇabhaṅga*: he defends *sahakārivāda*—a stable cause doesn’t need to mutate internally to act sequentially; the *arrival* of auxiliary conditions (*sahakārin*) suffices without violating non-momentariness, and universal momentariness collapses memory and moral karmic responsibility; (2) Against *bāhyārthabhaṅga*: *sahopalambhaniyama* commits an epistemic–ontological fallacy; (3) Against *apoha*: real *jāti* universals are saved from regress via *jātibādhakas* (formal constraints blocking bad universals like "universal-ness"); (4) For *Ātman*: cross-sensory synthesis ("I touch what I saw") requires one enduring subject.',
    nuanceAndEdgeCases:
      'Notice Udayana’s historical importance: by formulating *jātibādhakas* (six conditions preventing infinite regress of universals) and sharp counterfactual conditionals (*tarka*), Udayana laid the foundation for Gangeśa’s *Navya-Nyāya* school after Buddhism waned in India.',
    argueAndTeachPlaybook:
      'Present Udayana’s *sahakārivāda* and *jātibādhakas* fairly so students see why the Buddhist–Nyāya debate didn’t end with an easy Buddhist knockout.',
    linkedConceptIds: ['ratnakirti-sattvanumana', 'one-in-many-universal-critique'],
    linkedSuiteIds: ['pre-buddhist-matrix', 'analytic-buddhist-philosophy'],
    primarySource: 'Udayana, Ātmatattvaviveka (Bauddhadhikkāra) & Nyāyakusumāñjali',
    recallAnchor: 'Udayana’s 4 strikes: *Sahakārivāda* (saves permanence) + *Bāhyārtha* + *Jātibādhakas* (saves universals) + *Ātman*.',
  },
  {
    id: 'vacaspati-jayanta-nyaya-interlocutors',
    name: 'Vācaspati Miśra & Jayanta Bhaṭṭa: Mid-Period Nyāya Critiques',
    tier: 'Advanced',
    subfield: 'late-navya-pramana',
    definition:
      'The crucial 9th–10th century Nyāya counterattacks by Jayanta Bhaṭṭa (*Nyāyamañjarī*) and Vācaspati Miśra (*Nyāyavārttikatātparyaṭīkā*) against Dharmakīrti and Dharmottara—especially targeting *apoha*, *svasaṃvedana*, *svabhāvapratibandha*, and *kṣaṇabhaṅga*.',
    intuitiveAnalogy:
      'The heavyweight sparring partners who forced Vikramaśīla Buddhists (Jñānaśrīmitra and Ratnakīrti) to invent *anyāpohaviśiṣṭo vidhiḥ* and *sattvānumāna*.',
    mechanism:
      'Vācaspati Miśra famously defended real universals (*jāti*) against *apoha* by claiming words directly express positive *ākṛti/jāti* while exclusion is merely an inferred secondary consequence—and attacked *kṣaṇabhaṅga* by arguing non-existent permanent things cannot serve as *vipakṣa* examples (*asiddha-vipakṣa*!). Meanwhile, Jayanta Bhaṭṭa savagely satirized *svasaṃvedana* and *yogipratyakṣa* in *Nyāyamañjarī*, defending Nyāya’s *anuvyavasāya* and *savikalpaka pratyakṣa*.',
    nuanceAndEdgeCases:
      'Look closely at Vācaspati’s clever logical trap against *kṣaṇabhaṅga*: "You claim non-momentary entities don’t exist at all; then your *vipakṣa* (non-momentary locus) is completely empty/unestablished, so how can you check *vyatireka* in it?" Ratnakīrti wrote *Kṣaṇabhaṅgasiddhi* specifically to answer Vācaspati’s *asiddha-vipakṣa* trap via *vikalpa-buddhi* and *vipakṣabādhakapramāṇa*!',
    argueAndTeachPlaybook:
      'Explain Vācaspati’s *empty-vipakṣa* paradox: how do you verify "no non-momentary thing is causally active" if you believe *nothing* is non-momentary?',
    linkedConceptIds: ['ratnakirti-sattvanumana', 'udayana-atmatattvaviveka-debate'],
    linkedSuiteIds: ['analytic-buddhist-philosophy'],
    primarySource: 'Vācaspati Miśra, Nyāyavārttikatātparyaṭīkā; Jayanta Bhaṭṭa, Nyāyamañjarī',
    recallAnchor: 'Vācaspati’s "empty vipakṣa" trap forced Ratnakīrti’s *vipakṣabādhakapramāṇa* breakthrough.',
  },
  {
    id: 'santarakshita-ekanekaviyoga',
    name: 'Śāntarakṣita’s Ekānekaviyoga ("Neither One Nor Many") Bridge to Madhyamaka',
    tier: 'Expert',
    subfield: 'late-navya-pramana',
    definition:
      'Śāntarakṣita’s master *svabhāva-hetu* syllogism in *Madhyamakālaṃkāra* v. 1: "Everything asserted by our own and others’ schools lacks intrinsic nature (*niḥsvabhāva*), because it lacks a unitary or plural nature (*ekānekaviyoga*), like a reflection (*pratibimba*)."',
    intuitiveAnalogy:
      'Testing whether a "solid" entity is truly a single indivisible brick or a heap of single indivisible bricks: if indivisible bricks are impossible (nothing partless can combine or vary!), then neither "one" nor "many" holds, so the whole edifice lacks *svabhāva*.',
    mechanism:
      'In *Madhyamakālaṃkāra* and *Tattvasaṃgraha*, Śāntarakṣita turns Dharmakīrtian logic against Dharmakīrti’s own ultimate entities: (1) Permanent substances aren’t "one" (because of *kramākrama*); (2) External Vaiśeṣika/Vaibhāṣika atoms aren’t "one" (the 6-directional conjunction puzzle from Vasubandhu’s *Viṃśatikā*); (3) Even *Sākāra* variegated consciousness (*citrādvaita*) isn’t truly "one" if blue and yellow genuinely differ! And since any "many" is simply a collection of "ones," lacking true unity entails lacking true plurality—proving Madhyamaka *niḥsvabhāvatā* by rigorous *svabhāva-hetu*!',
    nuanceAndEdgeCases:
      'Kamalaśīla’s *Madhyamakālaṃkārapañjikā* defends this syllogism against *āśrayāsiddha* charges by noting the *pakṣa* is taken conventionally without imputing *svabhāva*, and *ekānekaviyoga* operates as a *prasajya*-qualified *svabhāva-hetu* (*svabhāva-anupalabdhi*)!',
    argueAndTeachPlaybook:
      'Present *ekānekaviyoga* as the supreme bridge uniting Dharmakīrti’s *pramāṇa* engine (Suite 13) with Nāgārjuna’s *śūnyatā* (Suite 10) and *Yogācāra–Madhyamaka* (Suite 12).',
    linkedConceptIds: ['sakara-vs-nirakara-yogacara', 'santarakshita-ratnakirti-synthesis'],
    linkedSuiteIds: ['nagarjuna-madhyamaka', 'tathagatagarbha-synthesis'],
    primarySource: 'Śāntarakṣita, Madhyamakālaṃkāra 1–63 & Vṛtti; Kamalaśīla, Pañjikā',
    recallAnchor: '*Ekānekaviyoga*: No real "one" → no real "many" → all phenomena empty via Dharmakīrtian *svabhāva-hetu*.',
  },
  {
    id: 'moksakaragupta-tarkabhasa',
    name: 'Mokṣākaragupta’s Tarkabhāṣā: Late Pāla Synthesis & Doxography',
    tier: 'Intermediate',
    subfield: 'late-navya-pramana',
    definition:
      'Mokṣākaragupta’s 11th–12th century *Tarkabhāṣā* ("Language of Logic"), the most lucid late Indian Buddhist handbook summarizing *pratyakṣa*, *svārthānumāna*, *parārthānumāna*, *apoha*, *kṣaṇabhaṅga*, and culminating in a four-school philosophical ascent from Vaibhāṣika to Madhyamaka.',
    intuitiveAnalogy:
      'The pocket field-manual of Vikramaśīla’s entire 600-year epistemic tradition—distilling Dignāga, Dharmakīrti, Dharmottara, and Ratnakīrti into crystal prose.',
    mechanism:
      'Organized into three brisk chapters (*Pratyakṣa*, *Svārthānumāna*, *Parārthānumāna*), *Tarkabhāṣā* preserves key late refinements: Dharmottara’s *adhyavasāya*, *pañcakāraṇī* causal verification, the 11 varieties of *anupalabdhi*, Ratnakīrti’s *sattvānumāna* and *anyāpohaviśiṣṭo vidhiḥ*, and a closing *Siddhānta* doxography showing how Buddhist epistemology accommodates *Vaibhāṣika*, *Sautrāntika*, *Yogācāra*, and *Madhyamaka* viewpoints.',
    nuanceAndEdgeCases:
      'Notice its historical significance: written shortly before the late-12th century destruction of Vikramaśīla and Nālandā, *Tarkabhāṣā* (alongside Tibetan translations at Sangphu) served as a primary pedagogical bridge transmitting Indian *pramāṇa* into Tibetan *bsDus grwa* (Collected Topics) logic!',
    argueAndTeachPlaybook:
      'Recommend *Tarkabhāṣā* as the best primary-source gateway text for students transitioning from *Nyāyabindu* into late Vikramaśīla debates.',
    linkedConceptIds: ['santarakshita-ratnakirti-synthesis', 'ratnakirti-sattvanumana'],
    linkedSuiteIds: ['tibetan-scholasticism', 'tathagatagarbha-synthesis'],
    primarySource: 'Mokṣākaragupta, Tarkabhāṣā (Chs. 1–3)',
    recallAnchor: 'Tarkabhāṣā = late Vikramaśīla’s crystal-clear manual linking Dharmakīrti/Ratnakīrti to Tibetan *bsDus grwa*.',
  },
  {
    id: 'ratnakirti-sarvajnasiddhi',
    name: 'Ratnakīrti’s Sarvajñasiddhi: Logical Defense of Buddhahood’s Omniscience',
    tier: 'Expert',
    subfield: 'late-navya-pramana',
    definition:
      'Ratnakīrti’s *Sarvajñasiddhi* ("Proof of the Omniscient One"), defending Dharmakīrti’s thesis of the Buddha’s epistemic omniscience (*sarvajñatā*) against Mīmāṃsā skepticism (Kumārila’s claim that no human can perceive everything simultaneously).',
    intuitiveAnalogy:
      'Defending mastery not as memorizing every random phone number in the universe, but as purifying the mind’s mirror until every obstruction vanishes (*upayogī sarvajña* vs. *sarva-sarvajña*).',
    mechanism:
      'Kumārila argued (*Ślokavārttika*) that sense organs are limited and *anupalabdhi* shows we never see an omniscient person. Ratnakīrti counters: (1) *Anupalabdhi* fails against *viprakṛṣṭa* (non-manifest mental states of an awakened mind—*adṛśyānupalabdhi* proves nothing!); (2) Building on PV *Pramāṇasiddhi* and *Tattvasaṃgraha*, mental obstructions (*kleśa/jñeyāvaraṇa*) are adventitious, not intrinsic to luminosity (*prakāśasvabhāva*); through perfected *bhāvanā* on non-self and emptiness, a mindstream removes all cognitive veils (*upayogī sarvajña* knowing everything soteriologically relevant—and capable of directing attention to anything).',
    nuanceAndEdgeCases:
      'Crucial distinction inherited from Dharmakīrti (PV *Pramāṇasiddhi* 31–34): Dharmakīrti cares primarily about the Buddha being *upayogī-sarvajña* ("knowing everything needed for liberation—Four Noble Truths, karma"), mocking the demand to count insects (*kīṭasaṃkhyāparijñāna*); later Śāntarakṣita, Kamalaśīla, and Ratnakīrti also defend *sarvasarvajñatā* (unobstructed capacity to cognize all phenomena at once) against Mīmāṃsā.',
    argueAndTeachPlaybook:
      'Contrast Dharmakīrti’s sober soteriological omniscience ("don’t care how many bugs exist; knows the path out of *duḥkha*") with late Vikramaśīla’s maximal *sarvajñatā* defense.',
    linkedConceptIds: ['pramanabhuta-buddha', 'yogipratyaksa-cultivation'],
    linkedSuiteIds: ['prajnaparamita-mahayana', 'tathagatagarbha-synthesis'],
    primarySource: 'Ratnakīrti, Sarvajñasiddhi; Dharmakīrti, PV Pramāṇasiddhi 31–34; Śāntarakṣita, TS 3128–3646',
    recallAnchor: 'Adventitious mental veils can be removed via *bhāvanā* + *adṛśyānupalabdhi* cannot disprove an omniscient mind.',
  },
];
