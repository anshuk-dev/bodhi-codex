import type { CoreConcept, LexiconEntry, SubfieldOverview } from '../../../types/philosophy.ts';

export const addedPrimarySources: string[] = [
  'Nāgārjuna, Yuktiṣaṣṭikā (Sixty Stanzas on Reasoning)',
  'Nāgārjuna, Śūnyatāsaptati (Seventy Stanzas on Emptiness) & Vṛtti',
  'Nāgārjuna, Vaidalyaprakaraṇa (Pulverization of the Categories)',
  'Nāgārjuna, Suhṛllekha (Letter to a Friend)',
  'Āryadeva, Catuḥśataka (Four Hundred Verses, esp. Chs. 8–16 & Candrakīrti’s Vṛtti)',
  'Buddhapālita, Buddhapālitamūlamadhyamakavṛtti (Commentary on MMK)',
  'Bhāviveka, Prajñāpradīpa (Lamp of Wisdom) & Madhyamakahṛdayakārikā with Tarkajvālā',
  'Avalokitavrata, Prajñāpradīpaṭīkā (preserving Buddhapālita–Bhāviveka exchanges)',
  'Jñānagarbha, Satyadvayavibhaṅga (Differentiation of the Two Truths)',
  'Śāntideva, Śikṣāsamuccaya (Compendium of Training)',
];

export const subfields: SubfieldOverview[] = [
  {
    id: 'svabhava-critique-mmk',
    name: 'Nāgārjuna’s Critique of Svabhāva (Mūlamadhyamakakārikā)',
    summary:
      'Investigates Nāgārjuna’s systematic deconstruction of intrinsic nature (svabhāva) across causation (Ch. 1), motion (Ch. 2), essence (Ch. 15), selfhood (Ch. 18), and the identity of dependent origination and emptiness (Ch. 24), showing that emptiness is the very condition of possibility for phenomena rather than their annihilation.',
    coreTension:
      'If every putatively self-standing entity dissolves under ultimate analysis into relational dependence, how does Nāgārjuna avoid collapsing into nihilism (ucchedavāda) while dismantling Abhidharma dharma-realism?',
    whyOftenOverlooked:
      'Popular summaries reduce MMK to a mystical slogan ("nothing exists") or skip Ch. 15’s strict definition of svabhāva as unfabricated, non-dependent essence, missing why Nāgārjuna insists that even a world with svabhāva would be frozen and incapable of causal change.',
  },
  {
    id: 'vigrahavyavartani-epistemology',
    name: 'Vigrahavyāvartanī & Self-Refutation Reply',
    summary:
      'Examines Nāgārjuna’s defense against Nyāya–Vaiśeṣika and Abhidharma charges of self-refutation (svavacanavirodha), his famous declaration "I have no thesis" (nāsti ca mama pratijñā), his account of how empty speech refutes illusions, and his critique of foundationalist epistemic warrants (pramāṇas).',
    coreTension:
      'Can a philosopher who denies intrinsic essence to all statements and epistemic instruments coherently refute an opponent’s ontology without sawing off the very logical branch on which the refutation sits?',
    whyOftenOverlooked:
      'Commentators often isolate v. 29 ("I have no thesis") as anti-rational mysticism, ignoring vv. 21–28 (the illusion/echo efficacy of empty words) and vv. 31–51 (the trenchant epistemic critique of pramāṇa circularity and regress).',
  },
  {
    id: 'two-truths-ethics',
    name: 'Two Truths (Saṃvṛti vs. Paramārtha) & Ratnāvalī Ethics',
    summary:
      'Maps the architectural relation between conventional truth (lokasaṃvṛtisatya) and ultimate truth (paramārthasatya) in MMK 24 and Candrakīrti, together with Nāgārjuna’s socio-political and soteriological ethics in the Ratnāvalī (Precious Garland).',
    coreTension:
      'How can Madhyamaka simultaneously deny ultimate intrinsic reality to agents, karma, and moral merit while upholding compassionate governance, karmic responsibility, and bodhisattva generosity as indispensably valid?',
    whyOftenOverlooked:
      'Students treat the Two Truths as a two-world Platonism (appearance vs. real realm) and neglect Nāgārjuna’s concrete political ethics in Ratnāvalī Ch. 3–4 (abolishing harsh punishments, public welfare, medical care) as an applied consequence of emptiness.',
  },
  {
    id: 'catuskoti-negation-logic',
    name: 'Catuṣkoṭi Logic, Semantics & Negation',
    summary:
      'Analyzes the four-cornered tetralemma (P, ¬P, P ∧ ¬P, ¬(P ∨ ¬P)), the distinction between non-implicative negation (prasajya-pratiṣedha) and implicative negation (paryudāsa-pratiṣedha), the emptiness of emptiness (śūnyatāśūnyatā), and contemporary logical reconstructions.',
    coreTension:
      'When Madhyamaka negates all four lemmas of the catuṣkoṭi, does it violate the classical laws of non-contradiction and excluded middle, express dialetheic truth-value gluts, or perform an illocutionary rejection of presupposition-laden predicates?',
    whyOftenOverlooked:
      'Many readers conflate negative and positive catuṣkoṭis (e.g., MMK 1.1 vs. 18.8) or fail to grasp why prasajya negation is the technical linchpin preventing emptiness from turning into an implicit counter-essence.',
  },
  {
    id: 'aryadeva-prasangika-svatantrika',
    name: 'Āryadeva & The Prāsaṅgika vs. Svātantrika Schism',
    summary:
      'Traces Āryadeva’s Catuḥśataka polemics against Brahmanical and Abhidharma systems and the ensuing 6th-century methodological split between Buddhapālita’s pure reductio (prasaṅga) and Bhāviveka’s autonomous Dignāgan syllogism (svatantra-anumāna) in Tarkajvālā.',
    coreTension:
      'Must a Mādhyamika restrict philosophical method to exposing internal contradictions in an opponent’s premises (prasaṅga), or should Madhyamaka construct formally valid autonomous inferences using shared conventional subjects and the "ultimately" (paramārthataḥ) qualifier?',
    whyOftenOverlooked:
      'Retrospective Tibetan doxography often caricatures Bhāviveka as a naïve realist rather than recognizing his rigorous project to make Madhyamaka intelligible within Dignāgan pramāṇa debate norms.',
  },
  {
    id: 'candrakirti-prasannapada-avatara',
    name: 'Candrakīrti’s Prasannapadā & Madhyamakāvatāra',
    summary:
      'Covers Candrakīrti’s masterworks defending Buddhapālita against Bhāviveka, dismantling Dignāga’s pramāṇa foundationalism and Yogācāra paratantra/svasaṃvedana, articulating worldly consensus (lokaprasiddha), and executing the Sevenfold Chariot analysis of selflessness.',
    coreTension:
      'If Candrakīrti rejects both autonomous Dignāgan syllogisms and Yogācāra reflexive awareness (svasaṃvedana), on what non-foundational epistemic basis does ordinary worldly discourse (lokavyavahāra) operate without sliding into relativism?',
    whyOftenOverlooked:
      'Candrakīrti is frequently misunderstood as an irrational skeptic or ordinary-language conservative, missing how his anti-foundationalist account of lokaprasiddha targets metaphysical epistemology rather than empirical discernment.',
  },
  {
    id: 'santideva-ethical-madhyamaka',
    name: 'Śāntideva’s Ethical Madhyamaka (Bodhicaryāvatāra)',
    summary:
      'Explores Śāntideva’s seamless integration of Prāsaṅgika emptiness with radical altruistic praxis: the equality and exchange of self and other (parātma-samatā / parātma-parivartana) in Ch. 8 and the razor-sharp critique of Yogācāra svasaṃvedana, Sāṃkhya, and Nyāya in Ch. 9.',
    coreTension:
      'How does the metaphysical realization that "there is no owner of suffering" motivate impartial universal compassion rather than indifference toward pain whose subject is unreal?',
    whyOftenOverlooked:
      'Readers routinely divorce Ch. 8’s devotional-ethical meditations from Ch. 9’s austere epistemology, overlooking that Śāntideva’s argument against egoism is an explicit deductive consequence of Madhyamaka anātman.',
  },
];

export const addedLexicon: LexiconEntry[] = [
  {
    term: 'Parabhāva',
    transliteration: 'परभाव (Parabhāva)',
    tradition: 'Madhyamaka (MMK 1.3, 15.3)',
    meaning: 'Other-essence or extrinsic existence defined in relation to another entity’s intrinsic svabhāva; Nāgārjuna argues parabhāva presupposes svabhāva and falls with it.',
    source: 'MMK 1.3, 15.3; Prasannapadā Ch. 15',
    contrastTerm: 'Svabhāva (own-being)',
    teachingCue: 'Show that denying svabhāva does NOT leave entities with parabhāva—without an independent "self," there is no independent "other" either.',
  },
  {
    term: 'Pratijñā',
    transliteration: 'प्रतिज्ञा (Pratijñā)',
    tradition: 'Madhyamaka / Nyāya Debate Theory',
    meaning: 'A formal philosophical thesis or probandum asserted as intrinsically true; Nāgārjuna disclaims having a pratijñā in Vigrahavyāvartanī 29.',
    source: 'Vigrahavyāvartanī 29; Nyāyasūtra 1.1.33',
    contrastTerm: 'Prasaṅga (reductio consequence)',
    teachingCue: 'Clarify that rejecting a metaphysical pratijñā is not refusing to speak conventionally, but refusing to posit an ultimate intrinsic ground.',
  },
  {
    term: 'Svavacanavirodha',
    transliteration: 'स्ववचनविरोध (Svavacanavirodha)',
    tradition: 'Indian Logic / Madhyamaka Polemics',
    meaning: 'Self-contradiction or pragmatic self-refutation, wherein the truth of one’s statement undermines its own capacity to assert or refute.',
    source: 'Vigrahavyāvartanī 1–4; Candrakīrti, Prasannapadā Ch. 1',
    contrastTerm: 'Nirmāṇa-like conventional efficacy (VV 23)',
    teachingCue: 'Compare to the modern "liar/relativist objection" and show Nāgārjuna’s distinction between ontological emptiness and functional efficacy.',
  },
  {
    term: 'Parasparāpekṣā',
    transliteration: 'परस्परापेक्षा (Parasparāpekṣā)',
    tradition: 'Madhyamaka',
    meaning: 'Reciprocal or mutual dependence (e.g., pramāṇa and prameya, father and son, fire and fuel), proving neither member possesses independent svabhāva.',
    source: 'MMK 10 (Agnīndhana); Vigrahavyāvartanī 46–51',
    contrastTerm: 'Anapekṣa-svabhāva (non-dependent intrinsic nature)',
    teachingCue: 'Mutual dependence is Nāgārjuna’s signature acid test: if A requires B and B requires A, neither exists prior to or independent of the relation.',
  },
  {
    term: 'Tathatā / Dharmatā',
    transliteration: 'तथता / धर्मता (Tathatā / Dharmatā)',
    tradition: 'Madhyamaka / Mahāyāna',
    meaning: '"Suchness" or the true nature of dharmas—which in Madhyamaka denotes not a super-essence beyond phenomena, but their very emptiness of svabhāva.',
    source: 'MMK 18.9, 22.16; Bodhicaryāvatāra 9.2',
    contrastTerm: 'Ātman / Brahman / Paramārtha-vastu',
    teachingCue: 'Warn against reading tathatā as an Advaitic absolute; in Madhyamaka, tathatā is simply the fact that things lack intrinsic nature.',
  },
  {
    term: 'Prapañcopaśama',
    transliteration: 'प्रपञ्चोपशम (Prapañcopaśama)',
    tradition: 'Madhyamaka',
    meaning: 'The pacification or cessation of conceptual proliferation, reifying language, and cognitive fabrication (prapañca).',
    source: 'MMK Dedication (Maṅgalaśloka), MMK 18.5, 25.24',
    contrastTerm: 'Prapañca (conceptual fabrication/reification)',
    teachingCue: 'Notice that MMK begins and ends by characterizing emptiness/nirvāṇa as prapañcopaśama—soteriological release from linguistic hypostatization.',
  },
  {
    term: 'Upādāya Prajñapti',
    transliteration: 'उपादाय प्रज्ञप्ति (Upādāya Prajñapti)',
    tradition: 'Madhyamaka',
    meaning: 'Dependent designation: the mode in which entities (chariot, self, fire) exist strictly as conventions imputed in dependence upon constituent bases.',
    source: 'MMK 24.18; Madhyamakāvatāra 6.158–159',
    contrastTerm: 'Dravyasat (substantially real existence)',
    teachingCue: 'Use MMK 24.18 to link four terms: dependent origination = emptiness = dependent designation = the middle way.',
  },
  {
    term: 'Tathyasaṃvṛti',
    transliteration: 'तथ्यसंवृति (Tathyasaṃvṛti)',
    tradition: 'Madhyamaka (Candrakīrti / Bhāviveka)',
    meaning: 'Veridical or accurate conventional truth (e.g., a real water-pot in ordinary life), distinguished from erroneous conventional appearance (mithyāsaṃvṛti, e.g., a mirage).',
    source: 'Madhyamakāvatāra 6.24–26; Tarkajvālā 3.12',
    contrastTerm: 'Mithyāsaṃvṛti (false conventional appearance)',
    teachingCue: 'Defuse the "everything is an illusion so nothing matters" objection by showing Madhyamaka preserves empirical distinctions within saṃvṛti.',
  },
  {
    term: 'Mithyāsaṃvṛti',
    transliteration: 'मिथ्यासंवृति (Mithyāsaṃvṛti)',
    tradition: 'Madhyamaka',
    meaning: 'Distorted or defective conventional cognition (mirages, jaundice-yellowed shells, rope-snakes) that fails even by worldly standards.',
    source: 'Madhyamakāvatāra 6.24–25',
    contrastTerm: 'Tathyasaṃvṛti (reliable worldly convention)',
    teachingCue: 'Crucial rule: both mirage-water and real water are empty ultimately, yet conventionally one quenches thirst and the other does not.',
  },
  {
    term: 'Prasajya-pratiṣedha',
    transliteration: 'प्रसज्यप्रतिषेध (Prasajya-pratiṣedha)',
    tradition: 'Sanskrit Grammar / Prāsaṅgika Madhyamaka',
    meaning: 'Non-implicative negation: simply cancels the predicate/claim without asserting or presupposing an alternative positive counter-property (e.g., "a Brahmin should not drink liquor").',
    source: 'Prasannapadā Ch. 1; Pāṇinian vyākaraṇa tradition',
    contrastTerm: 'Paryudāsa-pratiṣedha (implicative negation)',
    teachingCue: 'Essential for MMK 1.1: "not arisen from self" does not imply "arisen from other"—each lemma is wiped clean without remainder.',
  },
  {
    term: 'Paryudāsa-pratiṣedha',
    transliteration: 'पर्युदासप्रतिषेध (Paryudāsa-pratiṣedha)',
    tradition: 'Sanskrit Grammar / Svātantrika Debate',
    meaning: 'Implicative or nominal negation: negates one predicate while implicitly affirming a complementary positive member within a domain (e.g., "a non-Brahmin").',
    source: 'Prasannapadā Ch. 1; Jñānagarbha, Satyadvayavibhaṅga',
    contrastTerm: 'Prasajya-pratiṣedha (pure cancellation)',
    teachingCue: 'Explain Candrakīrti’s worry that Bhāviveka’s qualified negations risk leaving an implicit positive residue via paryudāsa.',
  },
  {
    term: 'Śūnyatāśūnyatā',
    transliteration: 'शून्यताशून्यता (Śūnyatāśūnyatā)',
    tradition: 'Madhyamaka / Prajñāpāramitā',
    meaning: 'The emptiness of emptiness: emptiness itself lacks svabhāva, is dependently designated on empty things, and cannot be reified into an eternal Absolute.',
    source: 'MMK 13.7–8; Madhyamakāvatāra 6.185–186',
    contrastTerm: 'Śūnyatādṛṣṭi (reified view of emptiness as an entity)',
    teachingCue: 'Quote MMK 13.8: those who take emptiness as a metaphysical view (dṛṣṭi) are declared incurable by the Buddhas.',
  },
  {
    term: 'Prasaṅga',
    transliteration: 'प्रसङ्ग (Prasaṅga)',
    tradition: 'Prāsaṅgika Madhyamaka',
    meaning: 'An unwanted logical consequence (reductio ad absurdum) drawn solely from the opponent’s own accepted commitments without adopting an autonomous thesis.',
    source: 'Prasannapadā Ch. 1; Buddhapālitavṛtti on MMK 1.1',
    contrastTerm: 'Svatantra-anumāna (autonomous syllogism)',
    teachingCue: 'Emphasize that a prasaṅga uses the opponent’s own rules (paraprasiddha) as a mirror to collapse their svabhāva claim.',
  },
  {
    term: 'Svatantra-anumāna',
    transliteration: 'स्वतन्त्रानुमान (Svatantra-anumāna)',
    tradition: 'Svātantrika Madhyamaka (Bhāviveka)',
    meaning: 'An autonomous formal inference satisfying Dignāga’s trairūpya (three marks of a valid reason), employing a subject accepted in common by both debaters.',
    source: 'Prajñāpradīpa Ch. 1; Tarkajvālā',
    contrastTerm: 'Prasaṅga (opponent-relative reductio)',
    teachingCue: 'Show why Bhāviveka insists Buddhapālita’s bare reductios leave Madhyamaka vulnerable to logical reversal unless formalized.',
  },
  {
    term: 'Paramārthataḥ',
    transliteration: 'परमार्थतः (Paramārthataḥ)',
    tradition: 'Svātantrika Madhyamaka',
    meaning: '"Ultimately" or "from the ultimate standpoint"—Bhāviveka’s signature qualifier inserted into the thesis (pratijñā) of syllogisms to avoid contradicting conventional appearances.',
    source: 'Madhyamakahṛdayakārikā 3.26; Prajñāpradīpa Ch. 1',
    contrastTerm: 'Saṃvṛtitaḥ (conventionally)',
    teachingCue: 'Explain Candrakīrti’s razor against this qualifier: if the subject has no intrinsic reality, what can "ultimately" qualify, and to whom is the subject commonly established?',
  },
  {
    term: 'Lokaprasiddha',
    transliteration: 'लोकप्रसिद्ध (Lokaprasiddha)',
    tradition: 'Prāsaṅgika Madhyamaka (Candrakīrti)',
    meaning: 'What is acknowledged in ordinary worldly consensus without metaphysical analysis—accepted by Prāsaṅgikas as conventional truth without needing Dignāgan pramāṇa grounding.',
    source: 'Prasannapadā Ch. 1; Madhyamakāvatāra 6.31–35',
    contrastTerm: 'Svalakṣaṇa-siddha (established by intrinsic character)',
    teachingCue: 'Distinguish worldly consensus on tables and pots from "worldly philosophical theories" (like Ātman or Īśvara), which Candrakīrti rejects even conventionally.',
  },
  {
    term: 'Saptākāravicāra',
    transliteration: 'सप्ताकारविचार (Saptākāravicāra)',
    tradition: 'Prāsaṅgika Madhyamaka (Candrakīrti)',
    meaning: 'The sevenfold analytical search (extending Nāgārjuna’s fivefold analysis) proving neither self nor chariot exists as identical, different, possessor, locus, located, collection, or shape.',
    source: 'Madhyamakāvatāra 6.150–165',
    contrastTerm: 'Upādāya prajñapti (unexamined dependent imputation)',
    teachingCue: 'Show how Candrakīrti adds "mere collection" (6th) and "shape/arrangement" (7th) to Nāgārjuna’s classic fivefold Tathāgata/self schema.',
  },
  {
    term: 'Svasaṃvedana',
    transliteration: 'स्वसंवेदन (Svasaṃvedana)',
    tradition: 'Dignāga–Dharmakīrti / Yogācāra (Target of Madhyamaka Critique)',
    meaning: 'Reflexive self-awareness: the thesis that every cognition simultaneously cognizes itself without needing a second-order act; fiercely refuted by Candrakīrti and Śāntideva.',
    source: 'Madhyamakāvatāra 6.72–78; Bodhicaryāvatāra 9.17–26',
    contrastTerm: 'Parasaṃvedana / Relational memory inference',
    teachingCue: 'Highlight both Candrakīrti’s regress/agent-patient objection and Śāntideva’s famous rat-bite poison rebuttal of the memory argument.',
  },
  {
    term: 'Parātma-parivartana',
    transliteration: 'परात्मपरिवर्तन (Parātma-parivartana)',
    tradition: 'Śāntideva’s Ethical Madhyamaka',
    meaning: 'The meditative exchange of self and other: dismantling the arbitrary boundary of ego-cherishing by shifting one’s protective concern onto the suffering of others.',
    source: 'Bodhicaryāvatāra 8.110–173',
    contrastTerm: 'Ātmasneha (self-cherishing / ego-clinging)',
    teachingCue: 'Stress that this is not trading one ego for another’s ego, but dissolving the false owner-boundary altogether because "pain is pain."',
  },
  {
    term: 'Nītārtha / Neyārtha',
    transliteration: 'नीतार्थ / नेयार्थ (Nītārtha / Neyārtha)',
    tradition: 'Madhyamaka Hermeneutics',
    meaning: 'Definitive meaning (teachings directly expressing emptiness/ultimate truth) versus provisional/interpretable meaning (teachings on aggregates, self, or mind-only suited to novices).',
    source: 'Akṣayamatinirdeśasūtra (cited in Prasannapadā Ch. 1); Bodhicaryāvatāra 9.3–4',
    contrastTerm: 'Yogācāra Sandhinirmocana reversal of the Three Turnings',
    teachingCue: 'Contrast Madhyamaka (Second Turning Prajñāpāramitā = nītārtha) with Yogācāra (Third Turning Three Natures = nītārtha).',
  },
];

export const addedConcepts: CoreConcept[] = [
  // Subfield 1: svabhava-critique-mmk (6)
  {
    id: 'mmk1-fourfold-causation',
    name: 'MMK Ch. 1 Fourfold Critique of Production (Catuṣkoṭi-utpāda)',
    tier: 'Basic',
    subfield: 'svabhava-critique-mmk',
    definition:
      'MMK 1.1 opens the entire treatise by denying that any existent arises from itself (svataḥ), from another (parataḥ), from both (dvābhyām), or without a cause (ahetutaḥ), thereby dismantling every metaphysical model of intrinsic causal production.',
    intuitiveAnalogy:
      'Like asking whether an echo is born from itself (redundant), from an unrelated stranger (arbitrary), from both at once (doubling both defects), or from pure magic (chaos)—none fits intrinsic causation.',
    mechanism:
      'Self-production (Sāṃkhya satkāryavāda) renders arising futile or infinite; other-production (Abhidharma/Nyāya asatkāryavāda) implies anything could produce anything if cause and effect are intrinsically separate; both combines both flaws; causelessness destroys causal regularity altogether.',
    nuanceAndEdgeCases:
      'Nāgārjuna does not deny empirical, conventional production (sprouts come from seeds); he denies svabhāva-based production (utpāda of intrinsically real entities).',
    argueAndTeachPlaybook:
      'Walk students through the exhaustiveness of the four options: challenge them to invent a fifth logical mode of intrinsic production, then show why abandoning svabhāva leaves conventional dependence intact.',
    linkedConceptIds: ['svabhava-three-marks', 'pratityasamutpada-sunyata-equation', 'hetu-vs-pratyaya-mmk1'],
    linkedSuiteIds: ['pre-buddhist-matrix', 'sarvastivada-vaibhasika'],
    primarySource: 'MMK 1.1; Buddhapālitavṛtti & Prasannapadā Ch. 1; Madhyamakāvatāra 6.8–103',
    recallAnchor: 'MMK 1.1: Not from self, other, both, or no cause—no intrinsic arising anywhere.',
  },
  {
    id: 'hetu-vs-pratyaya-mmk1',
    name: 'Deconstruction of the Four Conditions (Pratyaya-parīkṣā)',
    tier: 'Advanced',
    subfield: 'svabhava-critique-mmk',
    definition:
      'In MMK 1.2–14, Nāgārjuna turns directly against Abhidharma causal taxonomy—root condition (hetu), object condition (ālambana), immediate condition (samanantara), and dominant condition (adhipati)—arguing that neither an existent nor a non-existent effect can reside in or be activated by conditions.',
    intuitiveAnalogy:
      'If a seed already contains the sprout, conditions do nothing; if the seed utterly lacks the sprout, no amount of water can coax out what has zero intrinsic relation to it.',
    mechanism:
      'Nāgārjuna tests whether the effect pre-exists in the conditions (satkārya), does not exist in them (asatkārya), or both, and demonstrates that calling something a "condition" (pratyaya) presupposes an effect that has not yet arisen—making conditionhood itself dependently co-arisen rather than an intrinsic causal power (kriyā).',
    nuanceAndEdgeCases:
      'Crucial for distinguishing Nāgārjuna’s target: MMK 1.1 addresses broad Brahmanical/Buddhist causal theories, while MMK 1.2–14 targets Sarvāstivāda Abhidharma’s four-condition architecture specifically.',
    argueAndTeachPlaybook:
      'Read MMK 1.3 ("The intrinsic nature of things does not exist in conditions") alongside Sarvāstivāda kāritra theory to show why Abhidharma causal powers collapse into circularity.',
    linkedConceptIds: ['mmk1-fourfold-causation', 'svabhava-three-marks'],
    linkedSuiteIds: ['sarvastivada-vaibhasika', 'theravada-abhidhamma'],
    primarySource: 'MMK 1.2–14; Prasannapadā on MMK 1.2–14',
    recallAnchor: 'Four Abhidharma pratyayas cannot house an intrinsic effect or causal power (kriyā).',
  },
  {
    id: 'mmk2-motion-triad',
    name: 'MMK Ch. 2 Analysis of Motion (Gatāgata-parīkṣā)',
    tier: 'Intermediate',
    subfield: 'svabhava-critique-mmk',
    definition:
      'Nāgārjuna’s tri-temporal deconstruction of motion across the already-traversed path (gata), the not-yet-traversed path (agata), and the currently-being-traversed locus (gamyamāna), exposing the incoherence of reifying motion and a mover as separable substances.',
    intuitiveAnalogy:
      'Trying to slice a falling raindrop into "already fallen," "not yet fallen," and a mystical present "currently-falling" segment that would require two distinct motions (one to qualify the path, one to move on it).',
    mechanism:
      'Neither gata (motion ceased) nor agata (motion unbegun) hosts present motion; meanwhile, gamyamāna is defined only by reference to motion itself, forcing either a single motion without a locus or a double motion requiring two movers (MMK 2.5–6). Nor can mover and motion be identical or distinct (MMK 2.18–21).',
    nuanceAndEdgeCases:
      'Unlike Zeno’s paradoxes, which often conclude that reality is a motionless Parmenidean One, Nāgārjuna denies stasis (sthiti) by the exact same tri-temporal logic (MMK 2.15–17).',
    argueAndTeachPlaybook:
      'Contrast MMK 2 with Zeno’s arrow: Nāgārjuna is not defending static Being; he dissolves both "mover" and "non-mover" as mutually dependent conceptual constructs.',
    linkedConceptIds: ['svabhava-three-marks', 'upadaya-prajnapti'],
    linkedSuiteIds: ['analytic-buddhist-philosophy'],
    primarySource: 'MMK 2.1–25 (Gatāgataparīkṣā)',
    recallAnchor: 'No gata, no agata, no gamyamāna without double motion; mover and motion co-depend.',
  },
  {
    id: 'mmk15-svabhava-definition',
    name: 'MMK Ch. 15 Criteria of Svabhāva (Akṛtrima & Niranvaya)',
    tier: 'Advanced',
    subfield: 'svabhava-critique-mmk',
    definition:
      'In MMK 15.1–2, Nāgārjuna codifies the strict philosophical definition of svabhāva: an essence cannot be produced by causes and conditions (akṛtrima, "unfabricated") and cannot depend on anything else (parānanapekṣa / nirapekṣa).',
    intuitiveAnalogy:
      'Calling something "created intrinsic essence" is like speaking of a "married bachelor" or "artificially natural diamond"—fabrication and independence mutually cancel.',
    mechanism:
      'Even heat in fire fails the svabhāva test because fire and heat arise dependent on fuel and friction (kṛtaka). If svabhāva existed, change (anyathābhāva) would be impossible (MMK 15.8), collapsing into eternalism (śāśvatavāda); denying it recklessly risks nihilism (ucchedavāda), which MMK 15.10–11 rejects via Buddha’s Kātyāyanāvavāda.',
    nuanceAndEdgeCases:
      'Note the decisive semantic shift from Abhidharma (where conditioned dharmas have svalakṣaṇa/svabhāva) to Nāgārjuna, who exposes that "conditioned svabhāva" is a contradiction in terms.',
    argueAndTeachPlaybook:
      'Always anchor debates on emptiness in MMK 15.1–2: ask whether a thing’s putative essence depends on causes; if yes, it is kṛtaka and therefore empty of svabhāva.',
    linkedConceptIds: ['svabhava-three-marks', 'pratityasamutpada-sunyata-equation'],
    linkedSuiteIds: ['buddhavacana-nikayas', 'sarvastivada-vaibhasika'],
    primarySource: 'MMK 15.1–11 (Svabhāvaparīkṣā); SN 12.15 (Kaccānagotta Sutta)',
    recallAnchor: 'MMK 15.2: Svabhāva is akṛtrima (unmade) and nirapekṣa (non-dependent)—thus impossible in conditioned things.',
  },
  {
    id: 'mmk18-atman-skandha-analysis',
    name: 'MMK Ch. 18 Fivefold Self-Aggregate Critique & Dharma-Realization',
    tier: 'Intermediate',
    subfield: 'svabhava-critique-mmk',
    definition:
      'MMK 18.1 opens with the classic binary dilemma against an intrinsic Ātman: if the self were the aggregates (skandhas), it would arise and perish; if different from them, it would lack aggregate characteristics—leading to the soteriological dissolution of "I" and "mine" (ahaṃkāra/mamakāra).',
    intuitiveAnalogy:
      'If a king is identical to his ministers, he dies when they retire; if utterly unrelated to ministers, he has no kingdom or royal traits at all.',
    mechanism:
      'Exhausting identity and difference eliminates clinging to "I" and "mine," which stops karma and kleśas driven by conceptual proliferation (vikalpa/prapañca, MMK 18.4–5). MMK 18.6–9 then cautions that Buddhas teach self, non-self, or neither pedagogically, while reality (tattva) is unconditioned by another, peaceful, and free of prapañca.',
    nuanceAndEdgeCases:
      'Candrakīrti expands MMK 18.1 (and MMK 22.1’s fivefold Tathāgata search) into the Sevenfold Chariot Analysis in Madhyamakāvatāra 6.',
    argueAndTeachPlaybook:
      'Connect MMK 18.1 directly to MMK 18.5: metaphysical analysis of self is not dry logic-chopping—its telos is extinguishing the fuel of kleśas (prapañcopaśama).',
    linkedConceptIds: ['candrakirti-sevenfold-chariot', 'prapancopasama', 'negative-vs-positive-catuskoti'],
    linkedSuiteIds: ['buddhavacana-nikayas', 'early-sectarianism'],
    primarySource: 'MMK 18.1–12 (Ātmaparīkṣā); MMK 22.1',
    recallAnchor: 'MMK 18.1–5: Neither same as nor other than skandhas; ceasing "I/mine" pacifies prapañca.',
  },
  {
    id: 'mmk25-nirvana-samsara-identity',
    name: 'MMK Ch. 25 Non-Duality of Saṃsāra and Nirvāṇa',
    tier: 'Expert',
    subfield: 'svabhava-critique-mmk',
    definition:
      'Nāgārjuna’s culminant claim (MMK 25.19–20) that there is not the slightest distinction between saṃsāra and nirvāṇa—the limit (koṭi) of nirvāṇa is the limit of saṃsāra—because neither possesses intrinsic existence or cessation.',
    intuitiveAnalogy:
      'Mistaking a rope for a snake and seeing it clearly as a rope do not happen in two separate geographical universes; liberation is seeing the very same dependently arisen field without reification.',
    mechanism:
      'In MMK 25.4–16, Nāgārjuna refutes nirvāṇa as an existent entity (bhāva, which would be conditioned and perishable), a non-existent absence (abhāva, which depends on bhāva), both, or neither. Because saṃsāra itself is empty of svabhāva and never truly originated intrinsically, nirvāṇa is not destroying real bondage but realizing the original non-arising (anutpāda) of phenomena.',
    nuanceAndEdgeCases:
      'This does NOT mean deluded suffering and Buddhahood are ethically or phenomenologically identical on the conventional level; it means their ultimate mode of being (śūnyatā / dharmatā) is identical.',
    argueAndTeachPlaybook:
      'Refute two errors at once: (1) Sarvāstivāda reification of nirvāṇa as an eternal bhāva-dharma; (2) quietist antinomianism claiming practice is unnecessary because "we are already in nirvāṇa."',
    linkedConceptIds: ['two-truths-samvrti-paramartha', 'pratityasamutpada-sunyata-equation'],
    linkedSuiteIds: ['prajnaparamita-mahayana', 'chan-and-zen-philosophy'],
    primarySource: 'MMK 25.1–24 (Nirvāṇaparīkṣā), esp. vv. 19–20',
    recallAnchor: 'MMK 25.19–20: Not the slightest difference between saṃsāra and nirvāṇa in ultimate emptiness.',
  },

  // Subfield 2: vigrahavyavartani-epistemology (5)
  {
    id: 'svavacanavirodha-self-refutation',
    name: 'The Svavacanavirodha (Self-Refutation) Charge in VV 1–4',
    tier: 'Intermediate',
    subfield: 'vigrahavyavartani-epistemology',
    definition:
      'The realist opponent’s foundational dilemma in Vigrahavyāvartanī 1–4: if all things (including Nāgārjuna’s own words) lack svabhāva, then his thesis statement lacks the intrinsic power to negate svabhāva; conversely, if his statement has power, universal emptiness is false.',
    intuitiveAnalogy:
      'Saying "every statement in this room is meaningless noise"—either your claim is also noise, or there is at least one exception falsifying "every."',
    mechanism:
      'The opponent presupposes an essentialist semantics: for a negation to succeed, it must possess an intrinsic causal property (svabhāva) capable of destroying the opponent’s thesis, just as real fire burns real fuel.',
    nuanceAndEdgeCases:
      'Modern analytic critics sometimes confuse Nāgārjuna’s reply with a Tarskian metalanguage split; in fact, Nāgārjuna accepts that his own words are ALSO empty (VV 22), rejecting the premise that efficacy requires svabhāva.',
    argueAndTeachPlaybook:
      'Stage this as a live seminar objection before revealing VV 22–29; students quickly see how tempting the essentialist presupposition is.',
    linkedConceptIds: ['vigraha-no-thesis', 'magical-emanation-speech', 'sunyata-of-sunyata'],
    linkedSuiteIds: ['analytic-buddhist-philosophy'],
    primarySource: 'Vigrahavyāvartanī (VV) 1–4 & Autocommentary (Svavṛtti)',
    recallAnchor: 'VV 1–4 Dilemma: Either Nāgārjuna’s speech is empty (impotent) or real (refuting universal emptiness).',
  },
  {
    id: 'magical-emanation-speech',
    name: 'Efficacy of Empty Speech (Nirmāṇa & Mirage Analogies, VV 22–28)',
    tier: 'Intermediate',
    subfield: 'vigrahavyavartani-epistemology',
    definition:
      'Nāgārjuna’s positive response to the self-refutation objection: words that are empty of svabhāva nonetheless function causally and conventionally to dispel illusions, just as a magically conjured phantom (nirmāṇa) can restrain another phantom.',
    intuitiveAnalogy:
      'An illusory bodyguard halting an illusory thief, or a reflection/echo conveying real warning information—neither needs intrinsic substantiality to produce conventional effects.',
    mechanism:
      'Because emptiness means dependent origination (pratītyasamutpāda), speech arising from breath, throat, palate, and social convention can legitimately cause an opponent to abandon false reifications without either speaker or word having svabhāva.',
    nuanceAndEdgeCases:
      'Notice the symmetry with MMK 24.14: emptiness is not causal impotence; rather, only empty things can interact causally at all.',
    argueAndTeachPlaybook:
      'Pair VV 23 (nirmāṇa) with VV 27 (a man mistaking a magically created woman for real, stopped by another conjured man): emptiness cures error internally.',
    linkedConceptIds: ['svavacanavirodha-self-refutation', 'pratityasamutpada-sunyata-equation'],
    linkedSuiteIds: ['prajnaparamita-mahayana'],
    primarySource: 'Vigrahavyāvartanī 21–28 & Svavṛtti',
    recallAnchor: 'VV 23–27: Empty words stop illusions just as a conjured phantom stops another phantom.',
  },
  {
    id: 'pramana-infinite-regress',
    name: 'Critique of Pramāṇa Foundationalism & Self-Illumination (VV 31–41)',
    tier: 'Advanced',
    subfield: 'vigrahavyavartani-epistemology',
    definition:
      'Nāgārjuna’s assault on the Nyāya doctrine of autonomous epistemic warrants (pramāṇas): if objects are established by pramāṇas, what establishes the pramāṇas—another pramāṇa (infinite regress, anavasthā) or no pramāṇa (violating the universality rule)?',
    intuitiveAnalogy:
      'Demanding every currency bill be certified by an external bank—either you face an infinite chain of certifiers, or you arbitrarily exempt the central bank from certification.',
    mechanism:
      'When the Naiyāyika replies that a pramāṇa certifies itself like a lamp (pradīpa) illuminating both itself and a pot (VV 33), Nāgārjuna refutes the lamp analogy (VV 34–39): light cannot illuminate itself because darkness does not reside in light to be dispelled, and if a lamp illuminates itself without contacting darkness, it would destroy darkness even at a distance.',
    nuanceAndEdgeCases:
      'This lamp critique later reverberates directly into Candrakīrti’s and Śāntideva’s refutations of Yogācāra/Dignāgan svasaṃvedana (reflexive awareness).',
    argueAndTeachPlaybook:
      'Trace the three-step epistemic fork: infinite regress (anavasthā), arbitrary dogmatism (self-exemption), or incoherent self-grounding (lamp).',
    linkedConceptIds: ['pramana-prameya-mutual-dependence', 'candrakirti-critique-svasamvedana', 'santideva-refutation-svasamvedana'],
    linkedSuiteIds: ['pramana-epistemology', 'pre-buddhist-matrix'],
    primarySource: 'Vigrahavyāvartanī 31–41 & Svavṛtti',
    recallAnchor: 'VV 31–41: Pramāṇa certification faces regress, arbitrary exemption, or the broken lamp analogy.',
  },
  {
    id: 'pramana-prameya-mutual-dependence',
    name: 'Reciprocal Dependence of Pramāṇa and Prameya (VV 42–51)',
    tier: 'Expert',
    subfield: 'vigrahavyavartani-epistemology',
    definition:
      'Nāgārjuna’s refutation of intrinsic epistemic grounding via mutual dependence (parasparāpekṣā): epistemic instruments (pramāṇas) and objects of knowledge (prameyas) cannot independently establish each other without collapsing into circularity, like father and son.',
    intuitiveAnalogy:
      'Asking "who gave birth to whom?" when neither "father" nor "son" can bear that title independently—a father only exists relative to a son and vice versa.',
    mechanism:
      'If pramāṇas depend on prameyas (no instrument of sight without visible objects) AND prameyas depend on pramāṇas (objects are known only via instruments), neither possesses prior intrinsic status (svataḥ siddhi). Both are conventionally co-constituted.',
    nuanceAndEdgeCases:
      'Nāgārjuna is not advocating epistemic chaos; he accepts conventional knowing without metaphysical foundationalism—a distinction later celebrated by Candrakīrti and contemporary pragmatists.',
    argueAndTeachPlaybook:
      'Present the father-son example (VV 49–50) to illustrate why coherentist/mutual interdependence is fatal to svabhāva foundationalism.',
    linkedConceptIds: ['pramana-infinite-regress', 'candrakirti-four-pramanas'],
    linkedSuiteIds: ['pramana-epistemology', 'analytic-buddhist-philosophy'],
    primarySource: 'Vigrahavyāvartanī 42–51 & Svavṛtti',
    recallAnchor: 'VV 46–50: Pramāṇa and prameya co-depend like father and son—fatal to foundational svabhāva.',
  },
  {
    id: 'vaidalya-sixteen-padarthas',
    name: 'Vaidalyaprakaraṇa Critique of the Sixteen Nyāya Padārthas',
    tier: 'Expert',
    subfield: 'vigrahavyavartani-epistemology',
    definition:
      'Nāgārjuna’s systematic prose-and-verse "pulverization" (vaidalya) of the sixteen Nyāya dialectical categories (pramāṇa, prameya, saṃśaya, dṛṣṭānta, hetvābhāsa, etc.), demonstrating that Nyāya’s formal debate machinery presupposes ungrounded intrinsic relations.',
    intuitiveAnalogy:
      'Disassembling a clockmaker’s precision toolkit gear by gear to show none of the gears can turn without leaning on the others.',
    mechanism:
      'Applying mutual dependence and tri-temporal analysis (before, during, after) to each of the 16 Nyāyasūtra categories, Nāgārjuna shows that a reason (hetu) cannot exist before its conclusion, nor an example (dṛṣṭānta) independently of what it exemplifies, nor a refutation (nigrahasthāna) independently of the thesis.',
    nuanceAndEdgeCases:
      'Though some modern scholars debated its authenticity, classical Indo-Tibetan Madhyamaka canonizes Vaidalyaprakaraṇa among Nāgārjuna’s Yukti corpus (Rigs tshogs drug) and it tightly mirrors Vigrahavyāvartanī’s anti-Nyāya arguments.',
    argueAndTeachPlaybook:
      'Highlight how Vaidalya shows Madhyamaka did not remain aloof from formal Nyāya logic, but engaged Nyāyasūtra categories line-by-line.',
    linkedConceptIds: ['pramana-infinite-regress', 'pramana-prameya-mutual-dependence'],
    linkedSuiteIds: ['pramana-epistemology'],
    primarySource: 'Nāgārjuna, Vaidalyaprakaraṇa (Pulverization of the Categories)',
    recallAnchor: 'Vaidalya dismantles all 16 Nyāya padārthas via mutual dependence and tri-temporal critique.',
  },

  // Subfield 3: two-truths-ethics (5)
  {
    id: 'candrakirti-three-samvrtis',
    name: 'Candrakīrti’s Threefold Etymology of Saṃvṛti',
    tier: 'Advanced',
    subfield: 'two-truths-ethics',
    definition:
      'In Prasannapadā Ch. 24 (commenting on MMK 24.8), Candrakīrti unfolds three complementary meanings of saṃvṛti: (1) complete concealment of true nature (samantād āvaraṇam), (2) mutual dependence (paraspara-sambhavana), and (3) worldly linguistic convention (lokavyavahāra / saṅketa).',
    intuitiveAnalogy:
      'A theater curtain that simultaneously hides backstage reality, functions only via audience-actor interplay, and operates by shared theatrical rules.',
    mechanism:
      'This threefold gloss bridges ontology, epistemology, and semantics: saṃvṛti conceals emptiness when misunderstood by ignorance (1), consists ontologically in interdependent arising (2), and operates epistemically/linguistically through shared social designations (3).',
    nuanceAndEdgeCases:
      'Crucially, meaning (2) and (3) remain valid for an awakened bodhisattva (as saṃvṛti-mātra, mere appearance), whereas meaning (1)—delusive concealment via svabhāva-projection—ceases.',
    argueAndTeachPlaybook:
      'Ask students why translating saṃvṛti merely as "illusion" or "falsehood" ruins Madhyamaka; use Candrakīrti’s three glosses to recover its constructive worldly dimension.',
    linkedConceptIds: ['two-truths-samvrti-paramartha', 'tathya-vs-mithya-samvrti', 'upadaya-prajnapti'],
    linkedSuiteIds: ['tibetan-scholasticism'],
    primarySource: 'Candrakīrti, Prasannapadā on MMK 24.8',
    recallAnchor: 'Three meanings of saṃvṛti: (1) concealing ignorance, (2) mutual dependence, (3) worldly convention.',
  },
  {
    id: 'tathya-vs-mithya-samvrti',
    name: 'Veridical vs. Erroneous Convention (Tathya vs. Mithyā Saṃvṛti)',
    tier: 'Advanced',
    subfield: 'two-truths-ethics',
    definition:
      'Madhyamakāvatāra 6.24–26’s internal stratification of conventional truth into tathyasaṃvṛti (undamaged sense organs apprehending ordinary objects like water or pots) and mithyāsaṃvṛti (defective organs or illusions like mirages and double moons).',
    intuitiveAnalogy:
      'In a dream-like theater, a real painted door still functions differently from an optical blind-spot—both lack ultimate essence, yet conventional discrimination distinguishes functional truth from error.',
    mechanism:
      'This distinction immunizes Madhyamaka against crude epistemic relativism ("if everything is empty, mirages and real water are equal"). Conventional reliability tracks undamaged sensory faculties and intersubjective coherence—without invoking svabhāva.',
    nuanceAndEdgeCases:
      'For Candrakīrti, even non-Buddhist metaphysical posits like Īśvara or Prakṛti fail to qualify as tathyasaṃvṛti because ordinary non-philosophical convention does not perceive them.',
    argueAndTeachPlaybook:
      'Use the real-water vs. mirage-water test to answer the perennial student objection: "If emptiness is true, why look both ways before crossing the street?"',
    linkedConceptIds: ['candrakirti-three-samvrtis', 'lokaprasiddha-worldly-convention'],
    linkedSuiteIds: ['sautrantika-critique', 'tibetan-scholasticism'],
    primarySource: 'Candrakīrti, Madhyamakāvatāra 6.24–26 & Bhāṣya',
    recallAnchor: 'MA 6.24–26: Tathya (undamaged senses) vs. Mithyā (mirages)—empirical truth without svabhāva.',
  },
  {
    id: 'upadaya-prajnapti',
    name: 'Upādāya Prajñapti (Dependent Designation)',
    tier: 'Intermediate',
    subfield: 'two-truths-ethics',
    definition:
      'The pivotal fourth term in MMK 24.18: whatever is dependently originated is emptiness, and "that itself is dependent designation (prajñaptir upādāya)"—meaning phenomena exist strictly as conceptual imputations anchored in relational bases.',
    intuitiveAnalogy:
      'A "constellation" or "constellation of Orion" is not a cosmic wire frame floating in space, nor sheer nothingness; it is a real conventional designation imputed upon a relational cluster of stars.',
    mechanism:
      'Upādāya prajñapti dissolves the false dichotomy between substantial existence (bhāva/dravyasat) and non-existence (abhāva). The self is neither the aggregates nor separate from them, but designated in dependence upon them (MMK 22.1; MA 6.158).',
    nuanceAndEdgeCases:
      'In Tibetan Prāsaṅgika exegesis (esp. Tsongkhapa), upādāya prajñapti becomes the key formula for "mere imputation by thought" (rtog pas btags tsam) that avoids both realism and nihilism.',
    argueAndTeachPlaybook:
      'Show how upādāya prajñapti rescues the term "Middle Way" in MMK 24.18: not a murky compromise between being and non-being, but dependent designation beyond both.',
    linkedConceptIds: ['pratityasamutpada-sunyata-equation', 'candrakirti-sevenfold-chariot'],
    linkedSuiteIds: ['early-sectarianism', 'tibetan-scholasticism'],
    primarySource: 'MMK 24.18; Madhyamakāvatāra 6.158–159',
    recallAnchor: 'MMK 24.18: Pratītyasamutpāda = Śūnyatā = Upādāya Prajñapti = Madhyamā Pratipad.',
  },
  {
    id: 'ratnavali-royal-ethics',
    name: 'Ratnāvalī Royal Ethics, Restorative Justice & Social Welfare',
    tier: 'Basic',
    subfield: 'two-truths-ethics',
    definition:
      'Nāgārjuna’s concrete political and socio-economic advice to a Sātavāhana king in the Ratnāvalī (Precious Garland, esp. Chs. 3–4), translating emptiness and compassion into public granaries, medical hospices, road rest-houses, and non-lethal rehabilitative justice.',
    intuitiveAnalogy:
      'Like a master physician treating prisoners with medicine and rehabilitation rather than mutilation—governing a kingdom as an extended bodhisattva clinic.',
    mechanism:
      'Because kingship, wealth, and subjects lack permanent svabhāva, hoarding or cruel retaliation rests on delusion. Ratnāvalī 4.30–40 urges releasing or rehabilitating prisoners rather than executing or maiming them, funding hospitals and schools, and stabilizing grain prices.',
    nuanceAndEdgeCases:
      'Refutes the widespread caricature that Madhyamaka is purely abstract, world-denying logic with no institutional or political ethics.',
    argueAndTeachPlaybook:
      'Assign Ratnāvalī Ch. 4 alongside MMK 24 to demonstrate that Nāgārjuna’s own corpus treats emptiness as the direct foundation for compassionate statecraft.',
    linkedConceptIds: ['abhyudaya-vs-nihsreyasa', 'two-truths-samvrti-paramartha'],
    linkedSuiteIds: ['engaged-buddhism-ecophilosophy', 'ambedkar-navayana-liberation'],
    primarySource: 'Nāgārjuna, Ratnāvalī (Precious Garland) Chs. 1–4, esp. 4.19–40',
    recallAnchor: 'Ratnāvalī Ch. 4: Emptiness grounds welfare hospices, fair justice, and abolition of cruel punishment.',
  },
  {
    id: 'abhyudaya-vs-nihsreyasa',
    name: 'High Rebirth (Abhyudaya) & Ultimate Good (Niḥśreyasa) in Ratnāvalī',
    tier: 'Intermediate',
    subfield: 'two-truths-ethics',
    definition:
      'Nāgārjuna’s opening soteriological architecture in Ratnāvalī 1.3–5: ethical virtue grounded in faith (śraddhā) secures worldly flourishing and high rebirth (abhyudaya), while wisdom (prajñā) realizing emptiness secures ultimate liberation (niḥśreyasa).',
    intuitiveAnalogy:
      'Two wings of a bird or a two-stage rocket: ethical generosity lifts the practitioner out of coarse suffering (abhyudaya), while insight into emptiness cuts the root of cyclic existence (niḥśreyasa).',
    mechanism:
      'Ratnāvalī 1.4–5 insists that wisdom is primary while faith/ethics are foundational prerequisites; moreover, Ratnāvalī 2.4–19 warns that teaching emptiness prematurely to unripe listeners causes nihilistic ruin—requiring ethical grounding first.',
    nuanceAndEdgeCases:
      'Mirrors the Two Truths pedagogically: ignoring abhyudaya in the name of niḥśreyasa violates the graduated Mahāyāna path of the two accumulations (puṇya and jñāna).',
    argueAndTeachPlaybook:
      'Use Ratnāvalī 1.3–5 to show the structural link between karma/ethics and emptiness without reducing one to the other.',
    linkedConceptIds: ['ratnavali-royal-ethics', 'two-truths-samvrti-paramartha'],
    linkedSuiteIds: ['early-buddhist-praxis', 'prajnaparamita-mahayana'],
    primarySource: 'Nāgārjuna, Ratnāvalī 1.1–12 & 2.1–24',
    recallAnchor: 'Ratnāvalī 1.4: Śraddhā (ethics) yields abhyudaya; Prajñā (emptiness) yields niḥśreyasa.',
  },

  // Subfield 4: catuskoti-negation-logic (5)
  {
    id: 'negative-vs-positive-catuskoti',
    name: 'Negative vs. Positive Catuṣkoṭi (MMK 1.1 / 25.17 vs. 18.8)',
    tier: 'Advanced',
    subfield: 'catuskoti-negation-logic',
    definition:
      'The critical structural distinction between the standard negative catuṣkoṭi (rejecting all four corners: neither P, nor ¬P, nor both, nor neither) and rare pedagogical positive/graduated catuṣkoṭis such as MMK 18.8 ("everything is real, non-real, both, and neither—that is the Buddhas’ teaching").',
    intuitiveAnalogy:
      'Negative catuṣkoṭi clears away four wrong diagnostic boxes; positive catuṣkoṭi uses four graded medicinal doses suited to students clinging to nihilism, eternalism, synthesis, or quietism.',
    mechanism:
      'In MMK 18.8, Candrakīrti reads the four clauses sequentially as pedagogical upāya (not as an endorsement of simultaneous metaphysical truth of all four!). Conversely, in MMK 22.11 and 25.17–18, all four predicates are categorically negated of the Tathāgata and nirvāṇa.',
    nuanceAndEdgeCases:
      'Treating MMK 18.8 as a literal affirmation of contradictions ignores Candrakīrti’s explicit pedagogical reading in Prasannapadā Ch. 18 and contrasts sharply with MMK 27’s pure negative tetralemma.',
    argueAndTeachPlaybook:
      'Place MMK 1.1, 18.8, and 22.11 side by side on the board so students see why context and pedagogical addressee govern the positive tetralemma.',
    linkedConceptIds: ['catuskoti-tetralemma', 'prasajya-vs-paryudasa', 'presupposition-failure-semantics'],
    linkedSuiteIds: ['buddhavacana-nikayas', 'analytic-buddhist-philosophy'],
    primarySource: 'MMK 1.1, 18.8, 22.11, 25.17–18; Prasannapadā Ch. 18',
    recallAnchor: 'MMK 18.8 is graded pedagogy (upāya), whereas MMK 1.1 / 22.11 / 25.17 are strict negative catuṣkoṭis.',
  },
  {
    id: 'prapancopasama',
    name: 'Prapañcopaśama (Pacification of Conceptual Proliferation)',
    tier: 'Intermediate',
    subfield: 'catuskoti-negation-logic',
    definition:
      'The soteriological goal of the Madhyamaka dialectic: not replacing bad metaphysical theses with a superior metaphysical thesis, but silencing the cognitive impulse (prapañca) that reifies words into intrinsic essences.',
    intuitiveAnalogy:
      'Like calming ripples on a pond by ceasing to throw stones—not by throwing a heavier "anti-ripple stone."',
    mechanism:
      'In the opening Maṅgalaśloka of MMK, dependent origination itself is praised as prapañcopaśama śiva ("the blissful pacification of conceptual proliferation"). When all four corners of the catuṣkoṭi are exhausted, grasping (upādāna) has nowhere to latch.',
    nuanceAndEdgeCases:
      'Prapañcopaśama does not mean aphasia or brain-dead blankness; awakened Buddhas continue to speak conventionally without internal reification (vikalpa).',
    argueAndTeachPlaybook:
      'Begin and end any lecture on MMK with MMK Dedication + 25.24 ("The pacification of all objectification and prapañca is blissful") to frame logic as meditative therapy.',
    linkedConceptIds: ['sunyata-of-sunyata', 'catuskoti-tetralemma', 'vigraha-no-thesis'],
    linkedSuiteIds: ['buddhavacana-nikayas', 'chan-and-zen-philosophy'],
    primarySource: 'MMK Maṅgalaśloka (Dedication), 18.5, 25.24',
    recallAnchor: 'MMK opens and closes with prapañcopaśama: dialectic quiets reifying proliferation.',
  },
  {
    id: 'snake-grasping-simile',
    name: 'MMK 24.11 Misgrasped Snake Simile (Durgṛhītā Śūnyatā)',
    tier: 'Basic',
    subfield: 'catuskoti-negation-logic',
    definition:
      'Nāgārjuna’s vivid warning in MMK 24.11 that wrongly grasped emptiness destroys a person of weak intelligence, just like a poorly caught venomous snake or badly practiced magical spell.',
    intuitiveAnalogy:
      'Grabbing a cobra by the tail instead of behind the head: the exact same snake that yields anti-venom in skilled hands becomes lethal when mishandled.',
    mechanism:
      'Misgrasping śūnyatā means turning "empty of svabhāva" into either (a) nihilism ("nothing exists, karma is fake") or (b) absolutism ("Emptiness is a cosmic void-substance"). Correct grasping sees emptiness strictly as dependent origination (MMK 24.18).',
    nuanceAndEdgeCases:
      'Echoes the Nikāya simile of the water-snake (Alagaddūpama Sutta, MN 22), showing Nāgārjuna’s continuity with early Buddhist hermeneutics.',
    argueAndTeachPlaybook:
      'Pair MMK 24.11 with MMK 13.8 (incurable illness): emptiness is a surgical tool, dangerous if turned into a dogma or excuse for moral cynicism.',
    linkedConceptIds: ['sunyata-of-sunyata', 'two-truths-samvrti-paramartha'],
    linkedSuiteIds: ['buddhavacana-nikayas'],
    primarySource: 'MMK 24.11; cf. Alagaddūpama Sutta (MN 22)',
    recallAnchor: 'MMK 24.11: Misgrasped emptiness ruins the dull-witted like a wrongly seized snake.',
  },
  {
    id: 'presupposition-failure-semantics',
    name: 'Presupposition-Failure & Illocutionary Semantics of the Catuṣkoṭi',
    tier: 'Expert',
    subfield: 'catuskoti-negation-logic',
    definition:
      'The classical-logic-compatible interpretation (championed by D.S. Ruegg, B.K. Matilal, Mark Siderits, and Jan Westerhoff) reading the negative catuṣkoṭi via prasajya negation as rejecting sentences whose subject-terms fail existential/svabhāva presupposition.',
    intuitiveAnalogy:
      'Asking "Is the king of France bald, non-bald, both, or neither?"—all four claims fail together because there is no king of France for the predicate to apply to.',
    mechanism:
      'Just as "the son of a barren woman is neither dark, pale, both, nor neither" does not violate classical logic once existential presupposition (svabhāva-existence) is distinguished from predicate-negation, MMK’s negations are external/illocutionary rejections ("it is not the case that P") rather than internal predicate affirmations.',
    nuanceAndEdgeCases:
      'Avoids attributing dialetheism (true contradictions) to Nāgārjuna while explaining why he explicitly affirms non-contradiction elsewhere (e.g., MMK 8.7: existent and non-existent are mutually exclusive like light and darkness).',
    argueAndTeachPlaybook:
      'Contrast internal predicate negation ("x is non-P") with external presupposition rejection ("cancel the entire domain of x-with-svabhāva") using the barren woman’s son example (Prasannapadā).',
    linkedConceptIds: ['prasajya-vs-paryudasa', 'dialetheic-catuskoti-reading', 'catuskoti-tetralemma'],
    linkedSuiteIds: ['analytic-buddhist-philosophy'],
    primarySource: 'Prasannapadā Ch. 1 & 25; Ruegg (1977), Matilal (1986), Westerhoff (2009)',
    recallAnchor: 'External prasajya negation rejects svabhāva presuppositions without violating classical non-contradiction.',
  },
  {
    id: 'dialetheic-catuskoti-reading',
    name: 'Paraconsistent & Dialetheic Interpretation of Madhyamaka',
    tier: 'Expert',
    subfield: 'catuskoti-negation-logic',
    definition:
      'The contemporary non-classical logical reading (pioneered by Graham Priest and Jay Garfield) arguing that Madhyamaka reaches the limit of expressibility (paradox of ineffability / emptiness of emptiness), generating genuine dialetheias—statements that are both true and false—handled via paraconsistent four-valued logic (FDE / LP).',
    intuitiveAnalogy:
      'Like the Liar Paradox at the boundary of semantic expressibility: asserting "ultimate reality has no nature" gives it the nature of having no nature, producing an unavoidable boundary contradiction.',
    mechanism:
      'In First-Degree Entailment (FDE) with four truth values (True, False, Both, Neither), the third and fourth lemmas of the catuṣkoṭi gain literal semantic values; Priest and Garfield argue Nāgārjuna’s rejection of all four corners (or affirmation of "emptiness is empty") exhibits dialetheic structure at the limits of thought.',
    nuanceAndEdgeCases:
      'Fiercely contested by Siderits, Westerhoff, and traditional Indo-Tibetan commentators (like Tsongkhapa), who insist Nāgārjuna strictly upholds the Law of Non-Contradiction and avoids paradox via Two Truths stratification and prasajya negation.',
    argueAndTeachPlaybook:
      'Teach this as an active analytic debate: present Priest–Garfield’s "limit-paradox" sympathetically, then test it against MMK 7.30 and 8.7 where Nāgārjuna uses contradiction as a decisive refutation tool.',
    linkedConceptIds: ['presupposition-failure-semantics', 'catuskoti-tetralemma'],
    linkedSuiteIds: ['analytic-buddhist-philosophy'],
    primarySource: 'Garfield & Priest (2003), "Nāgārjuna and the Limits of Thought"; cf. MMK 8.7, 13.8',
    recallAnchor: 'Priest–Garfield read Madhyamaka limits as dialetheic gluts; classical readers invoke prasajya & Two Truths.',
  },

  // Subfield 5: aryadeva-prasangika-svatantrika (5)
  {
    id: 'aryadeva-catuhsataka-critique',
    name: 'Āryadeva’s Catuḥśataka Polemics Against Nyāya, Vaiśeṣika & Sāṃkhya',
    tier: 'Intermediate',
    subfield: 'aryadeva-prasangika-svatantrika',
    definition:
      'Nāgārjuna’s foremost direct disciple Āryadeva (3rd c. CE) in the Catuḥśataka (Chs. 8–16) extends Madhyamaka into direct point-by-point refutation of Brahmanical Ātman, Sāṃkhya guṇas, Vaiśeṣika eternal atoms (paramāṇu), and time, while stressing in Ch. 8 that whoever sees one thing’s emptiness sees all things’ emptiness.',
    intuitiveAnalogy:
      'If Nāgārjuna forged the master key of emptiness inside Buddhist scholasticism, Āryadeva took it door-to-door across every rival Indian philosophical school.',
    mechanism:
      'Catuḥśataka 9–14 dismantle eternal substances, partless atoms (which cannot combine without spatial parts), sensory organs (does the eye go to the object or vice versa?), and sectarian pride—while Ch. 16 addresses the self-refutation objection in terms paralleling Vigrahavyāvartanī.',
    nuanceAndEdgeCases:
      'Catuḥśataka 8.16 ("First abandon demerit, next abandon self-view, then abandon all views") crystallizes the graduated ethical-epistemic pedagogy of Madhyamaka.',
    argueAndTeachPlaybook:
      'Highlight Catuḥśataka 8.15–16 and 9.12–16 (atom critique) so Āryadeva isn’t treated as a footnote to Nāgārjuna; both Candrakīrti and Dharmapāla wrote major commentaries on this work.',
    linkedConceptIds: ['svabhava-three-marks', 'vigraha-no-thesis'],
    linkedSuiteIds: ['pre-buddhist-matrix', 'sautrantika-critique'],
    primarySource: 'Āryadeva, Catuḥśataka Chs. 8–16 (esp. Candrakīrti’s Catuḥśatakaṭīkā)',
    recallAnchor: 'Catuḥśataka: Āryadeva targets Ātman, Sāṃkhya, Vaiśeṣika atoms; "see emptiness of one, see all."',
  },
  {
    id: 'buddhapalita-prasanga-method',
    name: 'Buddhapālita’s Prasaṅga Method (Exposing Internal Absurdity)',
    tier: 'Advanced',
    subfield: 'aryadeva-prasangika-svatantrika',
    definition:
      'Buddhapālita’s (c. 470–540 CE) commentarial method in Buddhapālitamūlamadhyamakavṛtti: interpreting MMK 1.1 purely by drawing out unwanted consequences (prasaṅga) from the opponent’s own premise (e.g., Sāṃkhya self-production renders arising pointless and infinite) without asserting an independent syllogism.',
    intuitiveAnalogy:
      'Judo rather than boxing: you do not plant an independent punch; you use the opponent’s own forward momentum to topple them.',
    mechanism:
      'If things already exist in their causes (self-production), arising is redundant (vaiyarthya) and would continue endlessly (anavasthā). Because the opponent themselves rejects redundancy and regress, their thesis collapses internally.',
    nuanceAndEdgeCases:
      'Crucial historical detail: Buddhapālita did NOT invent a school named "Prāsaṅgika"; he simply practiced reductio commentary on MMK, which Bhāviveka attacked and Candrakīrti fiercely defended.',
    argueAndTeachPlaybook:
      'Quote Buddhapālita’s concise two-sentence gloss on MMK 1.1 ("not from self, because arising would be pointless and endless") to show how Bhāviveka’s criticism sparked centuries of scholastic debate.',
    linkedConceptIds: ['prasangika-vs-svatantrika', 'bhaviveka-svatantra-anumana'],
    linkedSuiteIds: ['tibetan-scholasticism'],
    primarySource: 'Buddhapālita, Buddhapālitamūlamadhyamakavṛtti on MMK 1.1; Prasannapadā Ch. 1',
    recallAnchor: 'Buddhapālita on MMK 1.1: Self-arising is pointless & endless—pure opponent-driven prasaṅga.',
  },
  {
    id: 'bhaviveka-svatantra-anumana',
    name: 'Bhāviveka’s Svatantra-anumāna (Autonomous Syllogism Critique)',
    tier: 'Advanced',
    subfield: 'aryadeva-prasangika-svatantrika',
    definition:
      'Bhāviveka’s (c. 500–570 CE) three-pronged critique of Buddhapālita in Prajñāpradīpa Ch. 1: mere reductio fails to state a formal reason (hetu) and example (dṛṣṭānta), leaves the Madhyamaka position unestablished, and invites trivial reversal (prasaṅga-viparyaya) into "things arise from self."',
    intuitiveAnalogy:
      'Demanding that a defense attorney not merely mock holes in the prosecutor’s brief, but present a formally admissible counter-argument satisfying the court’s rules of evidence.',
    mechanism:
      'Adopting Dignāga’s three-condition inference (trairūpya), Bhāviveka constructs autonomous syllogisms such as: "Ultimately (paramārthataḥ), internal sense-bases do not arise from themselves, because they exist, like consciousness."',
    nuanceAndEdgeCases:
      'Bhāviveka believed he was defending Nāgārjuna from appearing logically sloppy to contemporary Nyāya and Dignāgan logicians—not reifying svabhāva ultimately.',
    argueAndTeachPlaybook:
      'Steelman Bhāviveka: show why "Buddhapālita’s method risks reversing into its opposite" was a serious formal-logic objection in 6th-century Indian debate halls.',
    linkedConceptIds: ['buddhapalita-prasanga-method', 'paramarthatah-qualification', 'prasangika-vs-svatantrika'],
    linkedSuiteIds: ['pramana-epistemology', 'tathagatagarbha-synthesis'],
    primarySource: 'Bhāviveka, Prajñāpradīpa Ch. 1; Candrakīrti, Prasannapadā Ch. 1',
    recallAnchor: 'Bhāviveka demands Dignāgan trairūpya (reason + example) to prevent prasaṅga reversal.',
  },
  {
    id: 'paramarthatah-qualification',
    name: 'The "Paramārthataḥ" Qualifier & Shared Subject Problem',
    tier: 'Expert',
    subfield: 'aryadeva-prasangika-svatantrika',
    definition:
      'The technical epicenter of Candrakīrti’s rebuttal of Bhāviveka: Bhāviveka inserts "ultimately" (paramārthataḥ) to protect conventional appearances in his syllogism, yet Candrakīrti shows this creates an impossible "unestablished subject" (āśrayāsiddha) dilemma under Dignāgan logic.',
    intuitiveAnalogy:
      'Insisting two debaters share an agreed neutral judge ("commonly appearing subject") when one believes the judge is an eternal soul and the other believes the judge is a mirage.',
    mechanism:
      'In Dignāga’s logic, subject (pakṣa/dharmin), reason, and example must be commonly established (ubhayasiddha) for both parties. If Bhāviveka means conventional eye-sense-bases without svabhāva, the realist opponent rejects that subject; if he means intrinsically real eye-sense-bases, the Mādhyamika rejects that subject (āśrayāsiddha / anyatarāsiddha).',
    nuanceAndEdgeCases:
      'Bhāviveka later (and Śāntarakṣita later still) tried distinguishing a bare, unanalyzed appearance of the subject from its metaphysical interpretation—a move Candrakīrti argues still sneaks in shared intrinsic characteristics (svalakṣaṇa).',
    argueAndTeachPlaybook:
      'This is the single finest technical test to separate Advanced from Expert Madhyamaka mastery: trace the āśrayāsiddha fallacy step by step.',
    linkedConceptIds: ['bhaviveka-svatantra-anumana', 'lokaprasiddha-worldly-convention', 'prasangika-vs-svatantrika'],
    linkedSuiteIds: ['pramana-epistemology', 'tibetan-scholasticism'],
    primarySource: 'Candrakīrti, Prasannapadā Ch. 1 (critique of Bhāviveka); Madhyamakahṛdayakārikā 3.26',
    recallAnchor: 'Candrakīrti’s razor: "paramārthataḥ" still leaves the syllogism’s subject unestablished (āśrayāsiddha) between debaters.',
  },
  {
    id: 'tarkajvala-doxography',
    name: 'Bhāviveka’s Madhyamakahṛdayakārikā & Tarkajvālā',
    tier: 'Expert',
    subfield: 'aryadeva-prasangika-svatantrika',
    definition:
      'Bhāviveka’s monumental verse treatise and autocommentary (Blaze of Reasoning), one of the earliest systematic Indian philosophical doxographies—critiquing Śrāvakayāna Abhidharma, Yogācāra, Sāṃkhya, Vaiśeṣika, Vedānta, Mīmāṃsā, and Jainism from a Svātantrika Madhyamaka vantage.',
    intuitiveAnalogy:
      'An encyclopedic philosophical courtroom in which every major Indian school presents its best case and faces structured Dignāgan Madhyamaka cross-examination.',
    mechanism:
      'Chapters 4–9 systematically engage rivals (notably Ch. 5’s sharp critique of Yogācāra Three Natures and external-object denial), while Ch. 3 (Tattvajñānaiṣaṇā) sets out Bhāviveka’s own Two Truths ontology where conventional objects are accepted as conventionally possessing definable characteristics.',
    nuanceAndEdgeCases:
      'Later Tibetan doxography splits Svātantrika further into Sautrāntika-Svātantrika (Bhāviveka, accepting conventional external objects) and Yogācāra-Svātantrika (Śāntarakṣita/Kamalaśīla, accepting conventional mind-only).',
    argueAndTeachPlaybook:
      'Use Tarkajvālā Ch. 5 to show that the Madhyamaka–Yogācāra clash predated Candrakīrti and was fiercely waged by Bhāviveka.',
    linkedConceptIds: ['bhaviveka-svatantra-anumana', 'prasangika-vs-svatantrika'],
    linkedSuiteIds: ['tathagatagarbha-synthesis', 'yogacara-cittamatra'],
    primarySource: 'Bhāviveka, Madhyamakahṛdayakārikā & Tarkajvālā Chs. 3–5, 8',
    recallAnchor: 'Tarkajvālā: Pioneering doxography + Sautrāntika-Svātantrika critique of Yogācāra and Vedānta.',
  },

  // Subfield 6: candrakirti-prasannapada-avatara (5)
  {
    id: 'lokaprasiddha-worldly-convention',
    name: 'Lokaprasiddha (Unanalyzed Worldly Consensus)',
    tier: 'Intermediate',
    subfield: 'candrakirti-prasannapada-avatara',
    definition:
      'Candrakīrti’s methodological touchstone: in conventional reality, Prāsaṅgikas defer to ordinary worldly usage (lokaprasiddha / avicāraramaṇīya—"delightful when unanalyzed") rather than reconstructing conventions through Abhidharma or Dignāgan metaphysics.',
    intuitiveAnalogy:
      'Navigating a city using ordinary street signs without needing a subatomic particle theory of asphalt—and knowing that dissecting the sign with an electron microscope will make the street disappear.',
    mechanism:
      'The world conventionally recognizes pots, sprouts, causes, and persons without searching for intrinsic nature (svabhāva). When philosophers try to "ground" convention in svalakṣaṇas or ālayavijñāna, they actually damage conventional truth (MA 6.31–35).',
    nuanceAndEdgeCases:
      'Crucial caveat: lokaprasiddha does NOT mean endorsing every popular superstition or sectarian dogma (Candrakīrti explicitly excludes philosophical views like Ātman or Creator-God from valid worldly convention).',
    argueAndTeachPlaybook:
      'Contrast "everyday cowherd speech" (which Candrakīrti respects conventionally) with "metaphysical philosopher speech" (which fails both ultimately and conventionally).',
    linkedConceptIds: ['candrakirti-four-pramanas', 'tathya-vs-mithya-samvrti'],
    linkedSuiteIds: ['pramana-epistemology', 'tibetan-scholasticism'],
    primarySource: 'Candrakīrti, Prasannapadā Ch. 1; Madhyamakāvatāra 6.23–35, 6.166',
    recallAnchor: 'Lokaprasiddha: Conventions thrive unanalyzed (avicāraramaṇīya) and crumble under svabhāva-analysis.',
  },
  {
    id: 'candrakirti-four-pramanas',
    name: 'Candrakīrti’s Four Worldly Pramāṇas vs. Dignāga’s Two',
    tier: 'Advanced',
    subfield: 'candrakirti-prasannapada-avatara',
    definition:
      'At the close of Prasannapadā Ch. 1, Candrakīrti rejects Dignāga’s reduction of epistemic instruments to two intrinsically defined pramāṇas (pratyakṣa grasping svalakṣaṇa, anumāna grasping sāmānyalakṣaṇa) and instead adopts the classical fourfold worldly taxonomy—perception, inference, testimony (āgama), and analogy (upamāna)—purely as ungrounded conventions.',
    intuitiveAnalogy:
      'Using four practical kitchen tools (knife, scale, recipe book, taste-comparison) without pretending any tool is made of indestructible metaphysical diamond.',
    mechanism:
      'Dignāga splits reality into unconceptualizable particulars (svalakṣaṇa) and conceptual universals (sāmānyalakṣaṇa), trapping "perception" inside pre-linguistic essence. Candrakīrti shows that ordinary speech calls even pots and persons "directly perceived" (pratyakṣa) and treats all four pramāṇas as mutually dependent conventions (VV 46–51).',
    nuanceAndEdgeCases:
      'This does not mean Candrakīrti is anti-empirical; it means he refuses Dignāga’s foundationalist ontology of svalakṣaṇa.',
    argueAndTeachPlaybook:
      'Highlight this surprise move in Prasannapadā Ch. 1: a Buddhist philosopher preferring the fourfold Nyāya-like worldly list over Dignāga’s two-pramāṇa reform precisely to avoid essentialism!',
    linkedConceptIds: ['lokaprasiddha-worldly-convention', 'pramana-prameya-mutual-dependence'],
    linkedSuiteIds: ['pramana-epistemology'],
    primarySource: 'Candrakīrti, Prasannapadā Ch. 1 (end of Ch. 1 critique of Dignāga)',
    recallAnchor: 'Prasannapadā Ch. 1: Rejects Dignāga’s svalakṣaṇa two-pramāṇa foundationalism for four worldly pramāṇas.',
  },
  {
    id: 'candrakirti-critique-svasamvedana',
    name: 'Candrakīrti’s Refutation of Svasaṃvedana (MA 6.72–78)',
    tier: 'Expert',
    subfield: 'candrakirti-prasannapada-avatara',
    definition:
      'In Madhyamakāvatāra 6.72–78, Candrakīrti attacks Dignāga’s and Yogācāra’s thesis of reflexive self-awareness (svasaṃvedana)—both its agency-action collapse (knife cutting itself) and its "memory requires prior self-awareness" inference.',
    intuitiveAnalogy:
      'Claiming a movie projector must film itself filming the screen, or else you could never later recall watching the movie.',
    mechanism:
      'First, a single cognition cannot simultaneously be agent, instrument, and object of itself. Second, against Dignāga’s memory proof ("I recall not only blue, but seeing blue, so seeing must have self-cognized"), Candrakīrti replies that later memory arises relationally from remembering the object plus the remembered cognitive context—just as memory presupposes no svabhāva-link because memory itself is empty.',
    nuanceAndEdgeCases:
      'Candrakīrti goes further than Bhāviveka and Śāntarakṣita (the latter defends conventional svasaṃvedana in Madhyamakālaṃkāra 16!), making denial of even conventional svasaṃvedana a classic marker of Indo-Tibetan Prāsaṅgika.',
    argueAndTeachPlaybook:
      'Contrast Candrakīrti (MA 6.73–76) with Śāntarakṣita (MAlaṃkāra 16) and Śāntideva (BCA 9.17–26) to map the exact fault-line within Madhyamaka.',
    linkedConceptIds: ['santideva-refutation-svasamvedana', 'candrakirti-critique-paratantra'],
    linkedSuiteIds: ['pramana-epistemology', 'yogacara-cittamatra', 'tathagatagarbha-synthesis'],
    primarySource: 'Candrakīrti, Madhyamakāvatāra 6.72–78 & Bhāṣya',
    recallAnchor: 'MA 6.72–78: Memory does not prove svasaṃvedana; single cognition cannot act upon itself.',
  },
  {
    id: 'candrakirti-critique-paratantra',
    name: 'Candrakīrti’s Critique of Yogācāra Paratantra & Ālayavijñāna (MA 6.45–97)',
    tier: 'Expert',
    subfield: 'candrakirti-prasannapada-avatara',
    definition:
      'Candrakīrti’s sustained assault in Madhyamakāvatāra 6.45–97 on Yogācāra idealism (cittamātra): refuting the claim that dependent nature (paratantra-svabhāva) exists intrinsically without external objects, and diagnosing ālayavijñāna as an interpretable (neyārtha) provisional teaching.',
    intuitiveAnalogy:
      'Calling a dream-dragon "fake" while insisting the dream-screen itself is made of indestructible concrete—if the object lacks intrinsic reality, the subjective awareness co-arising with it cannot remain intrinsically real.',
    mechanism:
      'Candrakīrti targets three Yogācāra pillars: (1) dream/hair-net analogies do not privilege consciousness over objects—both are equally unreal ultimately and equally functional conventionally; (2) cognition without an object (grāhya) collapses subjecthood (grāhaka); (3) Laṅkāvatāra and Daśabhūmika teachings on cittamātra mean "mind is the principal creator of karmic worlds," not an ontological denial of conventional matter.',
    nuanceAndEdgeCases:
      'Sets up the classic Indo-Tibetan Prāsaṅgika rule: external objects and mind share identical ontological status—both empty ultimately, both existent conventionally.',
    argueAndTeachPlaybook:
      'Use MA 6.48–71 to show how Candrakīrti turns Yogācāra’s own dependent-origination commitment against asymmetrical mind-only ontology.',
    linkedConceptIds: ['candrakirti-critique-svasamvedana', 'lokaprasiddha-worldly-convention'],
    linkedSuiteIds: ['yogacara-cittamatra', 'tathagatagarbha-synthesis'],
    primarySource: 'Candrakīrti, Madhyamakāvatāra 6.45–97 & Bhāṣya',
    recallAnchor: 'MA 6.45–97: Mind and object share equal status; paratantra lacks svabhāva; ālayavijñāna is neyārtha.',
  },
  {
    id: 'avatara-ten-bhumis-matrix',
    name: 'Madhyamakāvatāra’s Ten-Bhūmi Bodhisattva Structure',
    tier: 'Intermediate',
    subfield: 'candrakirti-prasannapada-avatara',
    definition:
      'The overarching architecture of Candrakīrti’s Madhyamakāvatāra, which organizes the entire Prāsaṅgika philosophy around the ten bodhisattva stages (bhūmis) and ten perfections (pāramitās)—placing the monumental critique of self, causation, and Yogācāra inside Chapter 6 (Prajñāpāramitā).',
    intuitiveAnalogy:
      'A ten-story cathedral where Chapters 1–5 build the ethical foundations (compassion, generosity, patience) so Chapter 6’s razor-sharp wisdom does not topple the practitioner into nihilism.',
    mechanism:
      'Candrakīrti opens with homage to Great Compassion (mahākaruṇā) rather than wisdom alone (MA 1.1–4), framing non-dual wisdom (Ch. 6) as the cognitive liberation that empowers stages 7–10 and culminates in Buddhahood (Ch. 11).',
    nuanceAndEdgeCases:
      'Because modern philosophy courses excerpt only Chapter 6, students often forget that Madhyamakāvatāra is formally a Daśabhūmika-style treatise on the bodhisattva path.',
    argueAndTeachPlaybook:
      'Always mention MA 1.1–4 (compassion as seed, water, and harvest of Buddhahood) when introducing MA 6.',
    linkedConceptIds: ['candrakirti-sevenfold-chariot', 'ratnavali-royal-ethics'],
    linkedSuiteIds: ['prajnaparamita-mahayana', 'tibetan-scholasticism'],
    primarySource: 'Candrakīrti, Madhyamakāvatāra Chs. 1–11 (esp. Ch. 1 & Ch. 6)',
    recallAnchor: 'Madhyamakāvatāra embeds Prāsaṅgika ontology (Ch. 6) inside the ten bodhisattva bhūmis.',
  },

  // Subfield 7: santideva-ethical-madhyamaka (5)
  {
    id: 'paratma-samata-argument',
    name: 'Equality of Self and Other (Parātma-samatā, BCA 8.90–103)',
    tier: 'Intermediate',
    subfield: 'santideva-ethical-madhyamaka',
    definition:
      'Śāntideva’s deductive ethical argument in Bodhicaryāvatāra 8.90–103: all beings equally desire happiness and fear suffering, and since no metaphysical owner separates "my" future pain from "another’s" pain, suffering ought to be prevented simply because it hurts—just as a hand removes a thorn from a foot.',
    intuitiveAnalogy:
      'My hand does not ask "why should I help that foot down there?" because both belong to one care-worthy system; likewise, "my future self tomorrow" and "my neighbor today" are equally distinct moments in emptiness.',
    mechanism:
      'BCA 8.95–98 prefigures Parfitian reductionism: why protect my own old-age self (a different moment-bundle) while ignoring another person’s bundle? BCA 8.102–103 concludes: suffering has no owner (duḥkhasya svāmī nāsti); it is to be warded off simply because it is suffering.',
    nuanceAndEdgeCases:
      'Watch the subtle objection in BCA 8.99–101 ("But my pain hurts me, not theirs!"): Śāntideva replies that "I" is a merely conventional habit of identification across aggregates, just like identifying with future moments of one’s own stream.',
    argueAndTeachPlaybook:
      'Have students test BCA 8.97 against their own intuition about saving money for their 80-year-old self—then see how Śāntideva extends that exact care-logic across persons.',
    linkedConceptIds: ['santideva-paratma-parivartana', 'candrakirti-sevenfold-chariot'],
    linkedSuiteIds: ['analytic-buddhist-philosophy', 'engaged-buddhism-ecophilosophy'],
    primarySource: 'Śāntideva, Bodhicaryāvatāra 8.90–103',
    recallAnchor: 'BCA 8.90–103: Hand-and-foot analogy + "pain has no owner"—equality of self and other.',
  },
  {
    id: 'santideva-two-truths-buddhi',
    name: 'Śāntideva’s Two Truths Formula (Buddher Agocaraḥ, BCA 9.2)',
    tier: 'Advanced',
    subfield: 'santideva-ethical-madhyamaka',
    definition:
      'Śāntideva’s famously terse formulation in Bodhicaryāvatāra 9.2: "Conventional and ultimate—these two truths are asserted; the ultimate is not the scope of conceptual intellect (buddhi), for intellect is called conventional."',
    intuitiveAnalogy:
      'A pair of eyeglasses cannot step outside vision to see the unmediated optical field as a painted object; conceptual intellect operates within saṃvṛti.',
    mechanism:
      'BCA 9.2–4 distinguishes ordinary worldly people (loka) from yogis (who realize emptiness in degrees, superior yogis refuting inferior ones), showing that conceptual analysis (vicāra) is itself conventional yet serves as the indispensable ladder to non-conceptual realization (9.32–34).',
    nuanceAndEdgeCases:
      'Commentators debate whether "buddher agocaraḥ tattvam" means ultimate truth cannot be understood via inference at all (Gorampa’s reading) or cannot be grasped via dualistic conceptual appearance while still inferable conceptually (Tsongkhapa’s reading).',
    argueAndTeachPlaybook:
      'Quote BCA 9.2 in full and immediately introduce the Tibetan interpretive split over "buddhi" to show how one verse sparks centuries of scholastic hermeneutics.',
    linkedConceptIds: ['two-truths-samvrti-paramartha', 'prapancopasama'],
    linkedSuiteIds: ['tibetan-scholasticism'],
    primarySource: 'Śāntideva, Bodhicaryāvatāra 9.2–4 & Prajñākaramati’s Pañjikā',
    recallAnchor: 'BCA 9.2: "Ultimate reality is not the domain of conceptual intellect (buddhi); buddhi is conventional."',
  },
  {
    id: 'santideva-refutation-svasamvedana',
    name: 'Śāntideva’s Critique of Svasaṃvedana & Rat-Bite Memory (BCA 9.17–26)',
    tier: 'Expert',
    subfield: 'santideva-ethical-madhyamaka',
    definition:
      'In Bodhicaryāvatāra 9.17–26, Śāntideva attacks Yogācāra’s reflexive awareness (svasaṃvedana) by refuting the lamp analogy (9.19–21, echoing VV 34–39), noting a sword cannot cut itself (9.18), and dismantling the memory inference via the celebrated rat-bite poison analogy (9.24).',
    intuitiveAnalogy:
      'Being bitten by a hibernating rat in winter without noticing the poison, then feeling the wound swell in spring thunder—retroactively remembering or inferring "I must have been bitten then" without having felt the bite at the time.',
    mechanism:
      'Yogācāra argues: if consciousness did not self-cognize at t1, how could we remember "I saw blue" at t2? Śāntideva replies (9.24): memory of the experiencing subject arises later by association with the remembered object (blue), just as spring thunder triggers awareness of an unnoticed winter rat-bite—no reflexive self-awareness at t1 is required.',
    nuanceAndEdgeCases:
      'In Prajñākaramati’s Pañjikā, BCA 9.24 is unpacked carefully: "seeing" is remembered inferentially or associatively because it was inextricably bound up with the object experienced, not because awareness turned back on itself like a spotlight.',
    argueAndTeachPlaybook:
      'Tell the rat-bite story vividly—it is the single most memorable counterexample in Indian philosophy of mind against Dignāga’s memory proof.',
    linkedConceptIds: ['candrakirti-critique-svasamvedana', 'pramana-infinite-regress'],
    linkedSuiteIds: ['yogacara-cittamatra', 'pramana-epistemology'],
    primarySource: 'Śāntideva, Bodhicaryāvatāra 9.17–26; Prajñākaramati, Bodhicaryāvatārapañjikā',
    recallAnchor: 'BCA 9.18–24: Sword cannot cut itself; winter rat-bite refutes Dignāga’s memory argument for svasaṃvedana.',
  },
  {
    id: 'santideva-critique-prakrti-isvara',
    name: 'Śāntideva’s Critique of Īśvara, Prakṛti & Atomism (BCA 9.115–138)',
    tier: 'Advanced',
    subfield: 'santideva-ethical-madhyamaka',
    definition:
      'In the closing philosophical debates of BCA Ch. 9, Śāntideva refutes Nyāya–Vaiśeṣika Creator-God (Īśvara), Sāṃkhya primordial matter (Prakṛti), and Vaibhāṣika/Vaiśeṣika permanent or partless causes—showing that an eternal, unchanging cause cannot suddenly begin producing temporal effects.',
    intuitiveAnalogy:
      'If an eternal unchanging oven were completely sufficient to bake bread, every loaf in history would have baked instantaneously from eternity.',
    mechanism:
      'If Īśvara is permanent and unconditioned, either He creates everything all at once or depends on auxiliary desires/conditions—losing independence (BCA 9.119–125). Similarly, Sāṃkhya Prakṛti as an equilibrium of three guṇas cannot produce effects without becoming either inert or fractured into conditioned causes (9.127–137).',
    nuanceAndEdgeCases:
      'Notice how Śāntideva wields the exact MMK 15.2 svabhāva-incompatibility principle ("what is permanent and independent cannot generate changing effects") against non-Buddhist theism and dualism.',
    argueAndTeachPlaybook:
      'Connect BCA 9.119–125 to Dharmakīrti’s anti-Īśvara arguments and MMK 15: permanence + causal agency is an internal contradiction.',
    linkedConceptIds: ['mmk15-svabhava-definition', 'aryadeva-catuhsataka-critique'],
    linkedSuiteIds: ['pre-buddhist-matrix', 'early-sectarianism'],
    primarySource: 'Śāntideva, Bodhicaryāvatāra 9.115–138',
    recallAnchor: 'BCA 9.119–137: Permanent Īśvara or Prakṛti cannot generate sequential temporal effects.',
  },
  {
    id: 'siksasamuccaya-bodhisattva-praxis',
    name: 'Śikṣāsamuccaya: Emptiness Integrated with Everyday Bodhisattva Vows',
    tier: 'Basic',
    subfield: 'santideva-ethical-madhyamaka',
    definition:
      'Śāntideva’s prose-and-kārikā anthology of Mahāyāna sūtras (Śikṣāsamuccaya, 19 chapters) demonstrating that Prāsaṅgika insight into emptiness is inseparable from rigorous vinaya-bodhisattva conduct, confession, body-mind mindfulness, and dedication of merit.',
    intuitiveAnalogy:
      'If Bodhicaryāvatāra is the poetic battle-hymn of the bodhisattva, Śikṣāsamuccaya is the heavily footnoted sūtra field manual.',
    mechanism:
      'Structured around 27 root kārikās summarizing giving (dāna), guarding (rakṣā), purifying (śuddhi), and increasing (vṛddhi) one’s body, possessions, and merit for all beings, the text culminates in Chs. 13–15 in satipaṭṭhāna and emptiness meditation (śūnyatākaruṇāgarbha).',
    nuanceAndEdgeCases:
      'Preserves invaluable Sanskrit quotations from otherwise lost Mahāyāna sūtras (e.g., Akṣayamatinirdeśa, Dharmasaṅgīti, Ratnamegha), proving Śāntideva was both an ultra-rigorous Madhyamaka logician and a deeply traditional sūtra scholar.',
    argueAndTeachPlaybook:
      'Dispels the stereotype of Śāntideva as "merely a devotional poet": cite Śikṣāsamuccaya Ch. 14 alongside BCA 9.',
    linkedConceptIds: ['paratma-samata-argument', 'ratnavali-royal-ethics'],
    linkedSuiteIds: ['prajnaparamita-mahayana', 'early-buddhist-praxis'],
    primarySource: 'Śāntideva, Śikṣāsamuccaya Chs. 1, 13–15',
    recallAnchor: 'Śikṣāsamuccaya: 27 kārikās + sūtra anthology uniting bodhisattva discipline with emptiness.',
  },
];
