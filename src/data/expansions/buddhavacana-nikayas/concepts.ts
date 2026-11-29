import type {
  CoreConcept,
  LexiconEntry,
  SubfieldOverview,
} from '../../../types/philosophy.ts';

export const addedPrimarySources: string[] = [
  'Dīgha Nikāya (DN) 9: Poṭṭhapāda Sutta (States of Perception & Loka-sāmaññā)',
  'Dīgha Nikāya (DN) 22 / Majjhima Nikāya (MN) 10: Mahāsatipaṭṭhāna / Satipaṭṭhāna Sutta',
  'Majjhima Nikāya (MN) 22: Alagaddūpama Sutta (Water-Snake, Raft Simile & View-Bases)',
  'Majjhima Nikāya (MN) 28: Mahāhatthipadopama Sutta (Seeing Dependent Co-Arising as Seeing Dhamma)',
  'Majjhima Nikāya (MN) 38: Mahātaṇhāsaṅkhaya Sutta (Sāti’s Consciousness Error & Fire-Fuel Analogy)',
  'Majjhima Nikāya (MN) 44: Cūḷavedalla Sutta (Dhammadinnā on Sakkāyadiṭṭhi & Saṅkhārā)',
  'Majjhima Nikāya (MN) 109: Mahāpuṇṇama Sutta (Five Aggregates & Moral Accountability)',
  'Majjhima Nikāya (MN) 115 / 140: Bahudhātuka & Dhātuvibhaṅga Suttas (18 & 6 Elements)',
  'Saṃyutta Nikāya (SN) 22.22, 22.48, 22.85, 22.89, 22.95 (Bhāra, Khandha, Yamaka, Khemaka, Pheṇapiṇḍūpama)',
  'Saṃyutta Nikāya (SN) 35.28, 35.82, 36.6 & SN 44.1–10; Udāna 1.10 & 8.1–3; Dhammapada 277–279; Chinese Āgamas (T 1, T 26, T 99, T 125)',
];

export const subfields: SubfieldOverview[] = [
  {
    id: 'buddhavacana-mahapadesa',
    name: 'Historical Buddha & Oral Buddhavacana Criteria',
    summary:
      'Investigates how the earliest Buddhist community transmitted, audited, and authenticated the "word of the Buddha" (buddhavacana) without written manuscripts, centered on DN 16’s Four Mahāpadesas, AN 8.53’s soteriological filter, MN 99’s vibhajjavāda method, and comparative Pāli Nikāya–Chinese Āgama parallel criticism.',
    coreTension:
      'Preserving historical continuity and doctrinal fidelity across decentralized oral lineages (bhāṇakas) without either authoritarian guru-infallibility or dogmatic literalism.',
    whyOftenOverlooked:
      'Students often jump straight to philosophical content ("the Four Noble Truths") without asking *how we know* these texts are pre-sectarian or what internal rules the Nikāyas themselves give for testing authenticity.',
  },
  {
    id: 'four-noble-truths',
    name: 'Four Noble Truths (Cattāri Ariyasaccāni)',
    summary:
      'Examines the foundational therapeutic structure of SN 56.11: dukkha across its threefold typology, origination in threefold taṇhā and fourfold upādāna, cessation as the unconditioned asaṅkhata, and the Noble Eightfold Path mapped across the three turnings and twelve modes (tiparivaṭṭa dvādasākāra).',
    coreTension:
      'Distinguishing pervasive structural unsatisfactoriness (saṅkhāra-dukkhatā) and craving (taṇhā) from pessimistic world-denial or paradoxical hatred of wholesome aspiration (chanda).',
    whyOftenOverlooked:
      'Elementary summaries flatten dukkha to "pain," translate taṇhā as "all desire," and ignore the crucial task-assignments (pariññeyya, pahātabba, sacchikātabba, bhāvetabba) of SN 56.11.',
  },
  {
    id: 'five-aggregates',
    name: 'Five Aggregates (Pañcakkhandha) & Anattā',
    summary:
      'Analyzes the functional decomposition of psychophysical life into rūpa, vedanā, saññā, saṅkhārā, and viññāṇa, the decisive split between pañcakkhandha and pañcupādānakkhandha (SN 22.48), SN 22.59’s sovereignty/impermanence argument, the twenty modes of sakkāyadiṭṭhi (MN 44), and residual asmīti māna (SN 22.89).',
    coreTension:
      'Refuting any enduring sovereign proprietor (attā) while accounting for conventional personhood (Bhāra Sutta, SN 22.22) and moral-karmic responsibility (MN 109).',
    whyOftenOverlooked:
      'Readers routinely conflate bare khandhas with clinging khandhas and miss the layered psychological progression from intellectual sakkāyadiṭṭhi to pre-conceptual asmīti conceit.',
  },
  {
    id: 'three-marks',
    name: 'Three Marks of Existence (Tilakkhaṇa)',
    summary:
      'Traces the inferential and ontological architecture linking anicca (conditioned arising, alteration, passing away), dukkha (inherent insecurity of the conditioned), and anattā (non-self), emphasizing AN 3.136’s asymmetric scope (*saṅkhārā* vs. *dhammā*), the four vipallāsas (AN 4.49), and contrasts with Upaniṣadic sat–cit–ānanda.',
    coreTension:
      'Maintaining universal non-self (*sabbe dhammā anattā*) without collapsing unconditioned nibbāna into either conditioned impermanence or an eternal Vedāntic Self.',
    whyOftenOverlooked:
      'Popular paraphrases blur *saṅkhārā* and *dhammā*, erasing the deliberate canonical firewall against reifying nibbāna into an ātman.',
  },
  {
    id: 'dependent-co-arising',
    name: 'Twelve-Link Dependent Co-Arising (Paṭiccasamuppāda)',
    summary:
      'Covers the abstract conditional invariant *idappaccayatā* (SN 12.20), the twelvefold *anuloma/paṭiloma* cycles (SN 12.1–2), DN 15’s mutual *viññāṇa–nāmarūpa* feedback loop (SN 12.67 reeds simile), MN 18’s perceptual escalation into *papañca*, SN 12.23’s transcendental *upanisā* spiral, and SN 12.15’s Middle Way.',
    coreTension:
      'Accounting for coherent causal continuity across moments and lifetimes without positing either a deterministic single-track fatalism or an unchanging mental entity.',
    whyOftenOverlooked:
      'Commentarial three-lifetime diagrams frequently overshadow alternative Nikāya presentations (such as DN 15’s 9 links, MN 18’s sensory-cognitive cascade, and SN 12.23’s liberative spiral).',
  },
  {
    id: 'ayatanas-dhatus',
    name: 'Sense Spheres & Elements (Āyatana / Dhātu)',
    summary:
      'Maps the Nikāyas’ relational epistemology through the twelve āyatanas (SN 35.23 Sabba Sutta), eighteen dhātus (MN 115), six elements (MN 140), Fire Sermon (SN 35.28), Two Arrows (SN 36.6), Ud 1.10 Bāhiya’s bare cognition, and the phenomenological redefinition of "the world" (loka) within the fathom-long body (AN 4.45 / SN 35.82).',
    coreTension:
      'Closing the door on unverifiable metaphysical posits outside cognitive faculties while preserving meditative realization and the cessation of suffering.',
    whyOftenOverlooked:
      'Western philosophy classes fixate on the five aggregates and neglect the *āyatana* model, which actually dominates SN 35 (*Saḷāyatana Saṃyutta*) as the primary phenomenological map of experience.',
  },
  {
    id: 'avyakata-middle-way',
    name: 'Unanswered Questions (Avyākata) & Middle Way',
    summary:
      'Examines the ten/fourteen undeclared metaphysical theses across MN 63 (Poisoned Arrow), MN 72 (Extinguished Fire), SN 44.1 (Khemā’s Ocean), SN 44.10 (Silence to Vacchagotta), DN 1 (Brahmajāla’s 62 views), and DN 9 (*loka-sāmaññā* linguistic conventions) steering cleanly between eternalism (*sassata*) and annihilationism (*uccheda*).',
    coreTension:
      'Distinguishing logical presupposition-failure (*na upeti*) from mere agnostic ignorance, nihilism, or covert affirmation of an ineffable absolute Self.',
    whyOftenOverlooked:
      'Readers stop after MN 63’s pragmatic Arrow parable and miss the deeper semantic-ontological critique in MN 72, SN 22.85, and SN 44.10.',
  },
];

export const addedLexicon: LexiconEntry[] = [
  {
    term: 'Mahāpadesa',
    transliteration: 'महापदेस / महापदेश (Pāli/Skt)',
    tradition: 'Canonical Authentication',
    meaning:
      '"Great Reference" or criterion of authority — the fourfold procedure in DN 16 requiring any purported teaching to be tested against Sutta and Vinaya regardless of who spoke it.',
    source: 'DN 16; AN 4.180',
    contrastTerm: 'Puggalapamāṇa (uncritical reliance on personal charisma)',
    teachingCue:
      'Even a claim attributed to "the Lord face-to-face" must pass the Sutta–Vinaya concordance check.',
  },
  {
    term: 'Ehipassiko',
    transliteration: 'एहिपस्सिको (Pāli)',
    tradition: 'Epistemic Soteriology',
    meaning:
      '"Inviting one to come and see" — the Dhamma’s hallmark of open empirical verifiability rather than blind submission to dogma.',
    source: 'MN 38; SN 11.3; AN 6.47',
    contrastTerm: 'Andhaveṇīparamparā (blind leading the blind in unbroken tradition, MN 95)',
    teachingCue:
      'Pair *ehipassiko* ("come and see") with *paccattaṃ veditabbo viññūhi* ("to be realized personally by the wise").',
  },
  {
    term: 'Vibhajjavāda',
    transliteration: 'विभज्जवाद (Pāli)',
    tradition: 'Early Buddhist Methodology',
    meaning:
      '"Doctrine of analytical distinction" — the Buddha’s refusal (MN 99; AN 4.42) to answer ambiguous generalities with a flat yes/no before dissecting underlying conditions.',
    source: 'MN 99 (Subha Sutta); AN 4.42',
    contrastTerm: 'Ekaṃsavāda (one-sided blanket dogmatism on complex issues)',
    teachingCue:
      'Before becoming a sectarian label at the Third Council, *vibhajjavāda* simply named the Buddha’s own analytical habit.',
  },
  {
    term: 'Tiparivaṭṭa Dvādasākāra',
    transliteration: 'तिपरिवट्ट द्वादसाकार (Pāli)',
    tradition: 'Four Noble Truths Exegesis',
    meaning:
      'Three turnings (sacca-ñāṇa: truth known; kicca-ñāṇa: task known; kata-ñāṇa: task completed) across four truths yielding twelve epistemic modes certifying awakening.',
    source: 'SN 56.11 (Dhammacakkappavattana Sutta)',
    contrastTerm: 'Mere intellectual *sacca-ñāṇa* without practical completion (*kata-ñāṇa*)',
    teachingCue:
      '3 turnings × 4 truths = 12 modes: knowing *what*, knowing *what to do*, and knowing *it is done*.',
  },
  {
    term: 'Upādāna',
    transliteration: 'उपादान (Pāli/Skt)',
    tradition: 'Dependent Co-Arising / Aggregates',
    meaning:
      'Both "clinging/appropriation" and "fuel" — the active grasping (sensual, view-based, ritualistic, self-doctrine) that sustains combustion like wood feeding fire.',
    source: 'SN 12.2; MN 11; MN 72',
    contrastTerm: 'Anupādā-parinibbāna (extinguishment without remaining fuel)',
    teachingCue:
      'Keep the double meaning in mind: *upādāna* means both psychological "grasping" and physical "fuel"—unifying psychology and the fire similes.',
  },
  {
    term: 'Āsava',
    transliteration: 'आसव / आश्रव (Pāli/Skt)',
    tradition: 'Nikāya Soteriology',
    meaning:
      'Literally "inflows" or "cankers/taints" — deep-seated subconscious eruptions of sensuality (*kāmāsava*), craving for becoming (*bhavāsava*), and ignorance (*avijjāsava*) whose total destruction defines arahantship (*khīṇāsava*).',
    source: 'MN 2 (Sabbāsava Sutta); DN 16',
    contrastTerm: 'Anāsava (taintless freedom of an awakened mind)',
    teachingCue:
      'In SN 22.48, what separates ordinary *upādānakkhandha* from an arahant’s *khandha* is precisely whether they are *sāsava* (tainted) or *anāsava*.',
  },
  {
    term: 'Asaṅkhata',
    transliteration: 'असङ्खत / असंस्कृत (Pāli/Skt)',
    tradition: 'Nibbāna Ontology',
    meaning:
      '"Unconditioned" — free from arising, alteration while standing, and passing away (AN 3.47); equated in SN 43 with the destruction of greed, hatred, and delusion (nibbāna).',
    source: 'Ud 8.1–3; AN 3.47; SN 43.1–44',
    contrastTerm: 'Saṅkhata (conditioned phenomena subject to change)',
    teachingCue:
      'Remember: *asaṅkhata* escapes *anicca* and *dukkha*, yet remains *anattā* under *sabbe dhammā anattā*.',
  },
  {
    term: 'Saṅkhārā',
    transliteration: 'सङ्खारा / संस्काराः (Pāli/Skt)',
    tradition: 'Aggregates / Three Marks / Nidānas',
    meaning:
      'Context-sensitive polysemous term meaning either (1) the fourth aggregate of volitional/intentional impulses (*cetanā*), (2) the second *nidāna* generating karmic rebirth, or (3) broadly all conditioned things (*sabbe saṅkhārā aniccā*).',
    source: 'SN 22.56; SN 12.2; AN 3.136',
    contrastTerm: 'Asaṅkhata (the unconditioned)',
    teachingCue:
      'Always check context before translating *saṅkhārā*: in SN 22 it means volitional formations; in Dhp 277 it means all conditioned phenomena.',
  },
  {
    term: 'Sakkāyadiṭṭhi',
    transliteration: 'सक्कायदिट्ठि / सत्कायदृष्टि (Pāli/Skt)',
    tradition: 'Fetters & Non-Self',
    meaning:
      '"Identity view" (literally view regarding the "existing body/collection") — conceiving any of the five aggregates in 20 ways as self, possessed by self, inside self, or containing self.',
    source: 'MN 44; SN 22.1',
    contrastTerm: 'Asmīti māna (pre-theoretical visceral "I am" conceit)',
    teachingCue:
      '*Sakkāyadiṭṭhi* drops at stream-entry (*sotāpatti*), yet subtle *asmīti māna* lingers until arahantship (SN 22.89).',
  },
  {
    term: 'Asmīti Māna',
    transliteration: 'अस्मीति मान (Pāli)',
    tradition: 'Subtle Ego-Psychology',
    meaning:
      'The pre-conceptual affective conceit/measuring "I am" persisting across the five aggregates even after theoretical belief in an eternal self has been abandoned.',
    source: 'SN 22.89 (Khemaka Sutta); Ud 4.1',
    contrastTerm: 'Diṭṭhupādāna (explicit doctrinal views of a self)',
    teachingCue:
      'Khemaka’s laundry simile: even after the dirt (*sakkāyadiṭṭhi*) is washed out, the faint soap smell (*asmīti*) lingers.',
  },
  {
    term: 'Vipallāsa',
    transliteration: 'विपल्लास / विपर्यास (Pāli/Skt)',
    tradition: 'Cognitive Error',
    meaning:
      'Fourfold cognitive inversion operating at perception (*saññā*), thought (*citta*), and view (*diṭṭhi*): mistaking impermanent for permanent, suffering for happiness, non-self for self, and foul for attractive.',
    source: 'AN 4.49 (Vipallāsa Sutta)',
    contrastTerm: 'Yathābhūtañāṇadassana (knowledge and vision according to reality)',
    teachingCue:
      '*Vipallāsa* explains why people suffer *even while knowing* intellectually that things change: distortion sits deeper in *saññā* and *citta*.',
  },
  {
    term: 'Idappaccayatā',
    transliteration: 'इदप्पच्चयता / इदंप्रत्ययता (Pāli/Skt)',
    tradition: 'Causation Theory',
    meaning:
      '"Specific conditionality" or "this/that conditionality" — the invariant causal law that phenomena arise and cease solely in dependence upon specific supporting conditions (*imasmiṃ sati idaṃ hoti*).',
    source: 'SN 12.20; MN 26; MN 79',
    contrastTerm: 'Ahetu-appaccaya / Adhiccasamuppanna (causeless chance)',
    teachingCue:
      'If *paṭiccasamuppāda* is the 12-link map, *idappaccayatā* is the mathematical equation driving the map.',
  },
  {
    term: 'Anuloma / Paṭiloma',
    transliteration: 'अनुलोम / पटिलोम (Pāli/Skt)',
    tradition: 'Dependent Co-Arising Method',
    meaning:
      '"With the grain" (forward sequence tracing how suffering arises from ignorance) and "against the grain" (cessation sequence tracing how ending ignorance extinguishes suffering).',
    source: 'SN 12.1; Ud 1.1–1.3',
    contrastTerm: 'One-way mechanical determinism with no exit ramp',
    teachingCue:
      'If you teach only *anuloma*, students hear fatalism; *paṭiloma* supplies the mechanism of liberation.',
  },
  {
    term: 'Nāmarūpa',
    transliteration: 'नामरूप (Pāli/Skt)',
    tradition: 'Psychophysical Matrix',
    meaning:
      'Literally "name-and-form" — defined in SN 12.2 as *nāma* (feeling, perception, intention, contact, attention) paired with *rūpa* (the four great elements and derived materiality), mutually conditioning *viññāṇa* in DN 15.',
    source: 'SN 12.2; DN 15; SN 12.67',
    contrastTerm: 'Cartesian dualism of two independent substances (mind vs. matter)',
    teachingCue:
      'Notice that in SN 12.2, *viññāṇa* is a *separate* link conditioning *nāmarūpa*—so *nāma* is specifically the five non-viññāṇa mental factors.',
  },
  {
    term: 'Papañca',
    transliteration: 'पपञ्च / प्रपञ्च (Pāli/Skt)',
    tradition: 'Perceptual Phenomenology',
    meaning:
      'Conceptual proliferation / reifying elaboration — the cognitive snowballing after *vitakka* (MN 18) driven by craving, conceit, and views that multiplies ego-centered narratives ("I, mine, past, future").',
    source: 'MN 18 (Madhupiṇḍika Sutta); Snp 4.14; AN 4.173',
    contrastTerm: 'Nippapañca (freedom from conceptual proliferation / nibbāna)',
    teachingCue:
      '*Papañca* is why a simple bare perception ("someone frowned") spirals into a thirty-minute existential drama.',
  },
  {
    term: 'Phassa',
    transliteration: 'फस्स / स्पर्श (Pāli/Skt)',
    tradition: 'Sense-Sphere Analysis',
    meaning:
      '"Contact" — defined in MN 18 and SN 12.2 as the coincidence/concurrence of three factors (*tiṇṇaṃ saṅgati phasso*): an internal sense faculty, an external object, and the corresponding consciousness.',
    source: 'MN 18; SN 12.2; DN 15',
    contrastTerm: 'Naive physical impact between two inert particles',
    teachingCue:
      'Without all three—organ, object, AND consciousness—no *phassa* occurs; contact is already a triadic relational event.',
  },
  {
    term: 'Dhātu',
    transliteration: 'धातु (Pāli/Skt)',
    tradition: 'Analytical Taxonomy',
    meaning:
      '"Element" or "foundational property" — used in multiple Nikāya lists: the 18 cognitive elements (6 organs + 6 objects + 6 consciousnesses, MN 115) or the 6 elemental constituents (earth, water, fire, air, space, consciousness, MN 140).',
    source: 'MN 115; MN 140; SN 14',
    contrastTerm: 'Immutable eternal atoms (*paramāṇu*) of later Vaiśeṣika or Sarvāstivāda',
    teachingCue:
      'In the Nikāyas, *dhātus* are still deconstructed as impermanent and *anattā*—never permanent building blocks.',
  },
  {
    term: 'Sassatavāda / Ucchedavāda',
    transliteration: 'सस्सतवाद / उच्छेदवाद (Pāli)',
    tradition: 'Middle Way Critique',
    meaning:
      'The twin metaphysical extremes in DN 1 and SN 12.15: eternalism (positing an immutable self/world enduring identically forever) and annihilationism (positing an existing self that is utterly destroyed at death).',
    source: 'DN 1; SN 12.15; SN 12.17; SN 44.10',
    contrastTerm: 'Majjhimā paṭipadā / Paṭiccasamuppāda (conditional continuity without unchanging essence)',
    teachingCue:
      'Both extremes share one hidden mistake: they both assume a real unchanging entity (*attā*) first exists—and argue only over whether it survives or explodes at death.',
  },
  {
    term: 'Na Upeti',
    transliteration: 'न उपेति (Pāli)',
    tradition: 'Avyākata Logic',
    meaning:
      '"Does not apply" / "does not fit the case" — the Buddha’s logical verdict in MN 72 showing that all four alternatives of a presupposition-laden question fail category applicability.',
    source: 'MN 72 (Aggivacchagotta Sutta)',
    contrastTerm: 'Ignorant silence or undecidable skepticism',
    teachingCue:
      'Like asking "Which direction does an extinguished flame travel?"—*na upeti* refuses the broken grammar of the question.',
  },
  {
    term: 'Loka-sāmaññā',
    transliteration: 'लोकसामञ्ञा / लोकव्यवहार (Pāli/Skt)',
    tradition: 'Philosophy of Language',
    meaning:
      'Worldly conventions, usages, and shared linguistic designations ("person," "I," "milk," "curds") employed pragmatically by the Tathāgata without reifying them into metaphysical substances (*aparāmasaṃ*).',
    source: 'DN 9 (Poṭṭhapāda Sutta); SN 1.25',
    contrastTerm: 'Paramattha-attā (reifying grammar into an ontological soul)',
    teachingCue:
      'Awakened speech uses pronouns as useful pointers, like saying "the sun sets" without believing the sun orbits a flat earth.',
  },
];

export const addedConcepts: CoreConcept[] = [
  // Subfield 1: buddhavacana-mahapadesa (5 concepts)
  {
    id: 'nikaya-agama-stratigraphy',
    name: 'Pāli Nikāya & Chinese Āgama Parallel Criticism',
    tier: 'Intermediate',
    subfield: 'buddhavacana-mahapadesa',
    definition:
      'The historical-critical method of triangulating the four Pāli Nikāyas (Dīgha, Majjhima, Saṃyutta, Aṅguttara) and older Khuddaka layers (Suttanipāta, Udāna, Itivuttaka, Dhammapada) against the Chinese Āgamas (Dīrgha T 1, Madhyama T 26, Saṃyukta T 99, Ekottarika T 125) preserved from distinct mainland Indian monastic lineages.',
    intuitiveAnalogy:
      'Like recovering the original melody of a pre-recording folk song by comparing two oral branches that separated across oceans three centuries ago: where both branches preserve the same refrain, that core predates their separation.',
    mechanism:
      'Because the Theravāda Pāli canon descended through Sri Lanka while the Chinese Āgamas were translated from Prakrit/Sanskrit originals of Sarvāstivāda, Mūlasarvāstivāda, and Dharmaguptaka schools across North India and Central Asia, shared doctrinal patterns (e.g., SN 12.15 = SĀ 301; MN 63 = MĀ 221; SN 56.11 = SĀ 379) confirm a pre-sectarian early Buddhist core prior to Aśokan missions.',
    nuanceAndEdgeCases:
      'Differences between Nikāyas and Āgamas are equally illuminating: they expose later sectarian expansions, editorial framing shifts, or narrative harmonizations (for instance, certain miraculous embellishments or differing ordering of the 12 links in minor parallels), preventing naive fundamentalism about any single recension.',
    argueAndTeachPlaybook:
      'Counter hyper-skepticism ("we know nothing about early Buddhism because manuscripts are late") by demonstrating independent structural convergence across separate sectarian transmissions.',
    linkedConceptIds: ['buddhavacana-mahapadesa', 'bhavanga-oral-bhanaka'],
    linkedSuiteIds: ['councils-and-canonization', 'early-sectarianism'],
    primarySource: 'Pāli Nikāyas; Chinese Āgamas (T 1, T 26, T 99, T 125)',
    recallAnchor: 'Independent Branches (Sri Lanka Pāli + Central Asian Āgamas) = Pre-Sectarian Core',
  },
  {
    id: 'sanditthika-ehipassika',
    name: 'The Six Canonical Qualities of Dhamma (Sandiṭṭhiko–Ehipassiko)',
    tier: 'Basic',
    subfield: 'buddhavacana-mahapadesa',
    definition:
      'The standard Nikāya characterization of genuine Dhamma as *svākkhāto* (well-expounded), *sandiṭṭhiko* (directly visible here and now), *akāliko* (timeless/yielding immediate fruit), *ehipassiko* (inviting "come and see"), *opaneyyiko* (leading inward/onward to nibbāna), and *paccattaṃ veditabbo viññūhi* (individually verified by the wise).',
    intuitiveAnalogy:
      'A clinical medicine whose label tells you the exact chemical effects you can observe right now in your own bloodstream, rather than promising unverifiable rewards in another galaxy.',
    mechanism:
      'Together, these six epithets establish early Buddhism’s experiential epistemology: religious authority does not rest on blind inheritance (MN 95 *Caṅkī Sutta*) or deferred posthumous salvation alone, because the cessation of greed, hatred, and delusion is inspectable *in this very life* (*diṭṭheva dhamme*).',
    nuanceAndEdgeCases:
      'While *akāliko* often gets modernized as "culturally timeless," its primary Pāli usage contrasts with *kālika* ("requiring a wait across lifetimes"): mental purification yields immediate relief here and now (*sandiṭṭhika*), even when kammic maturation spans lives.',
    argueAndTeachPlaybook:
      'Use these six terms to show how early Buddhism blends soteriological confidence (*saddhā* as tested trust) with radical empirical accountability.',
    linkedConceptIds: ['buddhavacana-mahapadesa', 'vibhajjavada-analytical-method'],
    linkedSuiteIds: ['early-buddhist-praxis', 'buddhist-modernism-reform'],
    primarySource: 'MN 38; SN 11.3; AN 6.47; MN 95 (Caṅkī Sutta)',
    recallAnchor: 'Well-Expounded, Visible Now, Immediate, Come-and-See, Leading Onward, Self-Verified',
  },
  {
    id: 'bhavanga-oral-bhanaka',
    name: 'Oral Bhāṇaka Transmission & Pericope Authenticity',
    tier: 'Advanced',
    subfield: 'buddhavacana-mahapadesa',
    definition:
      'The communal oral-recitation architecture (*bhāṇaka* guilds: Dīgha-bhāṇakas, Majjhima-bhāṇakas, Saṃyutta-bhāṇakas, Aṅguttara-bhāṇakas) that preserved the Nikāya–Āgama corpus for over three centuries prior to writing through stylized pericopes (standardized formulaic blocks), numbered lists (*mātikā*), and communal chanting (*saṅgāyanā*).',
    intuitiveAnalogy:
      'An error-correcting choral network where specialized choirs memorize overlapping parts of an orchestral score with fixed refrains, preventing solo singers from quietly rewriting the melody.',
    mechanism:
      'Unlike Homeric improvisational bardic poetry—which shifts wording fluidly—Buddhist *bhāṇakas* combined formulaic repetition, rhythmic prose-verse alternation, and group recitation (*saṅgīti*) so doctrinal definitions (like the Four Noble Truths, Five Aggregates, and Dependent Co-Arising) stayed remarkably rigid across vast distances.',
    nuanceAndEdgeCases:
      'Different *bhāṇaka* lineages occasionally preserved slight narrative variants (e.g., whether a teaching appears in DN or MN, or minor differences in simile framing), showing living oral curation rather than mechanical tape-recording—yet core doctrinal matrices remain extraordinarily consistent.',
    argueAndTeachPlaybook:
      'Explain why Nikāya repetitions ("and feeling is impermanent... and perception is impermanent...") are not bad literary style: they are deliberate acoustic error-correction and meditative absorption technology.',
    linkedConceptIds: ['nikaya-agama-stratigraphy', 'buddhavacana-mahapadesa'],
    linkedSuiteIds: ['councils-and-canonization'],
    primarySource: 'DN 33 (Saṅgīti Sutta); Vinaya Cullavagga XI; DN 16',
    recallAnchor: 'Repetition = Oral Error-Correction + Shared Saṅgīti Memory Architecture',
  },
  {
    id: 'atta-dipa-dhamma-dipa',
    name: 'Attadīpa–Dhammadīpa Autonomy & Open-Hand Pedagogy',
    tier: 'Intermediate',
    subfield: 'buddhavacana-mahapadesa',
    definition:
      'The twin hermeneutical mandates of the Mahāparinibbāna Sutta (DN 16): (1) teaching publicly without an inner/outer esoteric secret (*anantaraṃ abāhiraṃ*, no *ācariyamuṭṭhi* "closed fist of a teacher"), and (2) instructing disciples after the Buddha’s passing to dwell as islands/refuges unto themselves with the Dhamma as their island/refuge (*attadīpā dhammadīpā*) via *satipaṭṭhāna*.',
    intuitiveAnalogy:
      'A master architect leaving the complete blueprint open on the table—no locked safe of secret measurements—and teaching apprentices how to read the plumb-line themselves.',
    mechanism:
      'By refusing to appoint a single authoritarian successor-pontiff and instead appointing *Dhamma and Vinaya* as the post-mortem teacher (DN 16), early Buddhism democratized verification while anchoring self-reliance strictly in disciplined mindfulness (*satipaṭṭhāna*) rather than egoistic self-invention.',
    nuanceAndEdgeCases:
      'The compound *attadīpa* plays constructively on *dīpa* meaning both "island" (safe refuge amid the flood of saṃsāra, as in Dhp 25) and "lamp" (traditional translation). Crucially, *atta* here is the reflexive pronoun ("yourselves"), immediately anchored in *dhammadīpa* and *satipaṭṭhāna*—never an endorsement of an eternal Upaniṣadic *ātman*.',
    argueAndTeachPlaybook:
      'Correct both extremes: authoritarian guru-absolutism ("my lineage holds a secret fist") and narcissistic individualism ("make up whatever Dhamma feels good to you").',
    linkedConceptIds: ['buddhavacana-mahapadesa', 'sanditthika-ehipassika'],
    linkedSuiteIds: ['councils-and-canonization', 'buddhist-modernism-reform'],
    primarySource: 'DN 16 (Mahāparinibbāna Sutta); SN 22.43; SN 47.9',
    recallAnchor: 'No Closed Fist (Ācariyamuṭṭhi) + Self/Dhamma Refuge Enacted Through Satipaṭṭhāna',
  },
  {
    id: 'vibhajjavada-analytical-method',
    name: 'Vibhajjavāda & the Fourfold Question-Response Typology',
    tier: 'Advanced',
    subfield: 'buddhavacana-mahapadesa',
    definition:
      'The Buddha’s explicit philosophical methodology articulated in MN 99 (*Subha Sutta*) and AN 4.42 (*Pañhabyākaraṇa Sutta*): classifying inquiries into four distinct response modes—categorical (*ekaṃsa*), analytical/distinguishing (*vibhajja*), counter-questioning (*paṭipucchā*), and setting aside (*ṭhapanīya*)—and identifying himself explicitly as a *vibhajjavādin* (one who makes careful distinctions).',
    intuitiveAnalogy:
      'A skilled diagnostic physician who answers "Does fever kill?" categorically ("Sometimes yes"), distinguishes "Is water medicine?" ("Clean water hydrates; contaminated water harms"), asks back "What do you mean by consciousness?", and sets aside astrological trivia.',
    mechanism:
      'This fourfold meta-logical grid prevents category collapse. Dogmatists treat every question as *ekaṃsa* (yes/no); skeptics (*amarāvikkhepikas* of DN 1) treat every question as *ṭhapanīya* (refusing all answers). The Buddha discriminates precisely when categorical assertion applies (Four Noble Truths), when conceptual disambiguation is required (MN 99, DN 9), when definitional clarification is needed first (counter-question), and when presuppositions misfire (*avyākata*).',
    nuanceAndEdgeCases:
      'Much later, at the Third Council under Aśoka, the Theravāda elders adopted *Vibhajjavādin* as a school identity against Sarvāstivāda; however, inside MN 99 and AN 10.94, the term is a non-sectarian methodological self-description of Gotama Buddha himself.',
    argueAndTeachPlaybook:
      'Teach AN 4.42 as the master key to Nikāya epistemology: whenever the Buddha seems evasive in one sutta and decisive in another, check which of the four question-classes the interlocutor posed.',
    linkedConceptIds: ['buddhavacana-mahapadesa', 'avyakata-pragmatism', 'pottapada-linguistic-convention'],
    linkedSuiteIds: ['early-sectarianism', 'theravada-abhidhamma', 'pramana-epistemology'],
    primarySource: 'MN 99 (Subha Sutta); AN 4.42 (Pañhabyākaraṇa Sutta); AN 10.94',
    recallAnchor: 'Four Question Modes: Categorical (Ekaṃsa), Analytical (Vibhajja), Counter-Question, Set Aside (Ṭhapanīya)',
  },

  // Subfield 2: four-noble-truths (5 concepts)
  {
    id: 'tiparivatta-dvadasakara',
    name: 'Three Turnings & Twelve Modes (Tiparivaṭṭa Dvādasākāra)',
    tier: 'Advanced',
    subfield: 'four-noble-truths',
    definition:
      'The twelve-part epistemic certification in SN 56.11 whereby the Buddha confirms his full awakening (*sammāsambodhi*) only after completing three distinct modes of insight—knowledge of the truth (*sacca-ñāṇa*), knowledge of its imperative task (*kicca-ñāṇa*), and knowledge of task completion (*kata-ñāṇa*)—across all Four Noble Truths.',
    intuitiveAnalogy:
      'Mastering surgery requires (1) identifying the anatomy, (2) knowing which incision removes the tumor, and (3) having actually completed the operation cleanly on the patient.',
    mechanism:
      'In SN 56.11, the first turning states *what* each truth is (*idaṃ dukkhaṃ*, etc.); the second turning assigns *what must be done* (*pariññeyya, pahātabba, sacchikātabba, bhāvetabba*); and the third turning attests *that the work is finished* (*pariññāta, pahīna, sacchikata, bhāvita*). Only this 3 × 4 matrix establishes unsurpassed liberation.',
    nuanceAndEdgeCases:
      'Notice the subtle contrast with later Mahāyāna usages of "Three Turnings of the Dharma Wheel" (*tri-dharmacakra-pravartana*, e.g., in the *Saṃdhinirmocana Sūtra*). In early Nikāya–Āgama texts, *tiparivaṭṭa* occurs *within* the single first sermon (SN 56.11 / SĀ 379) and refers strictly to the three epistemic phases over the Four Noble Truths.',
    argueAndTeachPlaybook:
      'Use *tiparivaṭṭa* to show students that Buddhism distinguishes philosophical comprehension (*sacca-ñāṇa*) from transformative mastery (*kata-ñāṇa*)—never confusing reading a menu with digesting a meal.',
    linkedConceptIds: ['cattari-ariyasaccani', 'dukkha-threefold', 'asava-eruption'],
    linkedSuiteIds: ['early-buddhist-praxis'],
    primarySource: 'SN 56.11 (Dhammacakkappavattana Sutta); SĀ 379',
    recallAnchor: '3 Epistemic Turnings (Fact, Task, Done) × 4 Noble Truths = 12 Awakening Modes',
  },
  {
    id: 'tanha-triad',
    name: 'Threefold Craving (Kāma-, Bhava-, Vibhava-taṇhā)',
    tier: 'Basic',
    subfield: 'four-noble-truths',
    definition:
      'The canonical taxonomy of the Second Noble Truth (SN 56.11; DN 22) classifying compulsive thirst (*taṇhā*) into craving for sensual stimulation (*kāma-taṇhā*), craving for eternal/renewed existence (*bhava-taṇhā*), and craving for non-existence/self-extinction (*vibhava-taṇhā*).',
    intuitiveAnalogy:
      'Three compulsive postures toward life’s restaurant: gorging on the buffet (*kāma*), demanding an eternal VIP booth forever (*bhava*), or flipping the table to make everything vanish (*vibhava*).',
    mechanism:
      'By grouping both attachment to eternal life (*bhava-taṇhā*) and desperate longing for annihilation (*vibhava-taṇhā*) under *taṇhā*, the Second Noble Truth mirrors the ontological Middle Way psychologically: eternalism and nihilism are not merely dry intellectual mistakes—they are affective forms of thirst.',
    nuanceAndEdgeCases:
      'Do not confuse *bhava-taṇhā* solely with gross physical ambition; it includes longing for immortal heaven or blissful eternal soulhood (*sassatavāda*). Conversely, *vibhava-taṇhā* explains why suicidal escapism or longing for oblivion at death does not liberate—it is still *taṇhā* driven by aversion to painful conditions.',
    argueAndTeachPlaybook:
      'Contrast *taṇhā* sharply with *chanda* (wholesome ethical/meditative resolve, SN 51.15) so learners never assume the Buddha wants humans devoid of purpose or compassion.',
    linkedConceptIds: ['cattari-ariyasaccani', 'upadana-fourfold', 'middle-way-ontology'],
    linkedSuiteIds: ['early-buddhist-praxis'],
    primarySource: 'SN 56.11; DN 22 (Mahāsatipaṭṭhāna Sutta); Iti 58',
    recallAnchor: 'Kāma (Sense), Bhava (Eternal Becoming), Vibhava (Annihilation/Escape)',
  },
  {
    id: 'upadana-fourfold',
    name: 'Fourfold Clinging (Upādāna) as Psychological Fuel',
    tier: 'Intermediate',
    subfield: 'four-noble-truths',
    definition:
      'The four modes in which craving hardens into entrenched appropriation (SN 12.2; MN 11): clinging to sense-pleasures (*kāmupādāna*), clinging to speculative views (*diṭṭhupādāna*), clinging to rules and ritual observances as intrinsically salvific (*sīlabbatupādāna*), and clinging to a doctrine of self (*attavādupādāna*).',
    intuitiveAnalogy:
      'If *taṇhā* is reaching out for a glowing coal, *upādāna* is clenching your fist tightly around it and calling it your identity, ideology, and sacred duty.',
    mechanism:
      'The dual etymology of *upādāna*—both "clinging" and "combustible fuel"—links human psychology to liberation-as-extinguishment (*nibbāna*). Notably, MN 11 (*Cūḷasīhanāda Sutta*) uses these four *upādānas* to separate Buddhist practice from non-Buddhist ascetics: while rivals claim to understand sensual clinging, only the Buddha thoroughly diagnoses and uproots *attavādupādāna* (self-doctrine clinging).',
    nuanceAndEdgeCases:
      'In the *sīlabbatupādāna* category, the Buddha does NOT reject ethical conduct (*sīla*) or monastic vows; he rejects superstitious attachment (*parāmāsa*) to external ascetic rules or purification rites (*vrata*) as mechanically producing liberation without wisdom and eradication of greed/hatred/delusion.',
    argueAndTeachPlaybook:
      'Show how three of the four *upādānas* are intellectual/religious ideologies (*diṭṭhi, sīlabbata, attavāda*)—explaining why doctrinal fanaticism is just as binding as sensual addiction.',
    linkedConceptIds: ['tanha-triad', 'paticcasamuppada-nidanas', 'sakkayaditthi-twenty'],
    linkedSuiteIds: ['pre-buddhist-matrix', 'early-buddhist-praxis'],
    primarySource: 'SN 12.2; MN 11 (Cūḷasīhanāda Sutta); DN 33',
    recallAnchor: 'Four Fuels: Sense-Pleasure, Dogmatic Views, Ritual-Fetishism, Self-Doctrine',
  },
  {
    id: 'nirodha-asankhata',
    name: 'Cessation (Nirodha) & the Unconditioned Reality (Asaṅkhata)',
    tier: 'Expert',
    subfield: 'four-noble-truths',
    definition:
      'The Third Noble Truth (SN 56.11) understood both functionally as the remainderless fading away and cessation of craving (*taṇhāya asesa-virāga-nirodha*) and ontologically in Ud 8.1–3 and SN 43 as the unconditioned (*asaṅkhata*)—the unborn, unbecome, unmade, unconditioned refuge beyond spatial locality and conditioned flux.',
    intuitiveAnalogy:
      'The cooling stillness when an engine overheated by friction is switched off: the heat does not move to a secret storage shed, yet cool peace is genuinely realized.',
    mechanism:
      'Ud 8.1 denies physical coordinates ("neither earth, water, fire, air; neither this world nor next; neither coming nor going") to prevent reifying nibbāna as a heavenly geography, while Ud 8.3 insists there *must* be the unconditioned because escape from conditioned suffering is directly attainable. Simultaneously, SN 38.1 defines nibbāna directly in ethical-psychological terms as the destruction of greed, hatred, and delusion.',
    nuanceAndEdgeCases:
      'In early Nikāyas, *sa-upādisesa* nibbāna (with residual aggregates, while alive) and *anupādisesa* nibbāna (without residual aggregates, at parinibbāna, Iti 44) are two phases of one liberation—never an annihilation of a self nor an eternal survival of a subtle soul (*sabbe dhammā anattā*, AN 3.136).',
    argueAndTeachPlaybook:
      'Hold Ud 8.3 ("there is that unconditioned"), SN 38.1 ("destruction of greed, hatred, delusion"), and AN 3.136 ("all dhammas are anattā") together; dropping any one of the three collapses nibbāna into nihilism, shallow psychology, or Vedāntic eternalism.',
    linkedConceptIds: ['cattari-ariyasaccani', 'tilakkhana-asymmetry', 'aggivacchagotta-fire-simile'],
    linkedSuiteIds: ['theravada-abhidhamma', 'tathagatagarbha-synthesis'],
    primarySource: 'SN 56.11; Ud 8.1–3; SN 43.1–44; SN 38.1; Iti 44',
    recallAnchor: 'Asaṅkhata = Real Escape (Ud 8.3) + Destruction of Defilements (SN 38.1) + Non-Self (AN 3.136)',
  },
  {
    id: 'asava-eruption',
    name: 'Exhaustion of the Āsavas (Taints) & Liberating Insight',
    tier: 'Advanced',
    subfield: 'four-noble-truths',
    definition:
      'The canonical benchmark of arahantship across the Nikāyas: the complete destruction of the three (sometimes four) deep-seated mental inflows/taints (*āsavas*)—sensual craving (*kāmāsava*), craving for becoming (*bhavāsava*), and ignorance (*avijjāsava*, with *diṭṭhāsava* added in some lists)—via direct insight into the Four Noble Truths (MN 2; MN 36).',
    intuitiveAnalogy:
      'Not merely mopping rainwater off a floor, but sealing the cracks in the basement foundation through which pressurized groundwater keeps seeping up.',
    mechanism:
      'In MN 2 (*Sabbāsava Sutta*), taints are overcome through seven complementary disciplines—seeing (*dassanā*, abandoning the first three fetters), restraint, wise use, endurance, avoidance, removal, and cultivation (*bhāvanā*). And in the standard awakening narrative (MN 4; MN 36), the decisive third watch of the night is *āsavakkhaya-ñāṇa*—seeing the Four Noble Truths directly both regarding *dukkha* and regarding the *āsavas* themselves.',
    nuanceAndEdgeCases:
      'Observe how SN 22.48 defines *upādānakkhandha* precisely via *sāsavā upādāniyā* ("with taints and clinging"): the destruction of the *āsavas* is literally what converts *upādānakkhandhas* into bare taint-free *khandhas* in a living arahant.',
    argueAndTeachPlaybook:
      'Connect *āsavakkhaya* to SN 22.48 and MN 2 to show that Nikāya liberation is both deeply practical (seven behavioral/meditative methods) and philosophically exact (dissolving *avijjāsava*).',
    linkedConceptIds: ['cattari-ariyasaccani', 'pancakkhandha', 'upanisa-spiral-conditioning'],
    linkedSuiteIds: ['early-buddhist-praxis'],
    primarySource: 'MN 2 (Sabbāsava Sutta); MN 36 (Mahāsaccaka Sutta); SN 22.48',
    recallAnchor: 'No Āsavas = No Clinging Aggregates = Arahantship ("Khīṇāsava")',
  },

  // Subfield 3: five-aggregates (5 concepts)
  {
    id: 'phenapindupama-similes',
    name: 'The Five Illusion Similes (Pheṇapiṇḍūpama Sutta, SN 22.95)',
    tier: 'Intermediate',
    subfield: 'five-aggregates',
    definition:
      'The celebrated poetic deconstruction in SN 22.95 (*Pheṇapiṇḍūpama Sutta*) matching each of the five aggregates to a natural image devoid of solid core (*asāraka*): form = lump of river foam (*pheṇapiṇḍa*); feeling = monsoon water bubble (*bubbuḷa*); perception = desert mirage (*marīcikā*); volitional formations = heartwood-less plantain trunk (*kadalikkhandha*); consciousness = magician’s illusion (*māyā*).',
    intuitiveAnalogy:
      'A magician projecting a glittering banquet out of smoke and mirrors: vivid enough to trigger craving, yet empty the instant you inspect its core.',
    mechanism:
      'Each simile targets a specific intuitive delusion: the body feels solid like stone, yet dissolves like foam; pleasure feels substantial, yet pops like a raindrop bubble; recognition feels transparently objective, yet shimmers like a mirage; habits feel backed by a sturdy inner will-wood, yet peel away like hollow banana sheaths; and consciousness feels like an all-seeing homunculus, yet performs sleight-of-hand like *māyā*.',
    nuanceAndEdgeCases:
      'Crucially, in the Nikāyas, calling *viññāṇa* "like a magician’s illusion" (*māyūpamaṃ*) does NOT mean nothing happens or external matter is unreal solipsism (as later hyper-idealism claims); it means consciousness appears to be a unitary enduring knower while actually functioning as a fleeting, manufactured trick of conditions.',
    argueAndTeachPlaybook:
      'Have learners map all five similes onto concrete everyday moments (e.g., mistaking emotional sting for permanent truth = water bubble; peeling habit justifications = banana trunk).',
    linkedConceptIds: ['pancakkhandha', 'anattalakkhana-argument'],
    linkedSuiteIds: ['prajnaparamita-mahayana', 'nagarjuna-madhyamaka'],
    primarySource: 'SN 22.95 (Pheṇapiṇḍūpama Sutta); SĀ 265',
    recallAnchor: 'Foam (Rūpa), Bubble (Vedanā), Mirage (Saññā), Banana Trunk (Saṅkhārā), Illusion (Viññāṇa)',
  },
  {
    id: 'bhara-sutta-puggala',
    name: 'The Burden, Carrier & Conventional Person (Bhāra Sutta, SN 22.22)',
    tier: 'Expert',
    subfield: 'five-aggregates',
    definition:
      'The fourfold schema of SN 22.22 (*Bhāra Sutta*): the burden (*bhāra*) = the five aggregates of clinging; the burden-carrier (*bhārahāra*) = "the person" (*puggala*, glossed immediately by conventional name and clan); taking up the burden (*bhārādāna*) = craving (*taṇhā*); laying down the burden (*bhāranikkhepana*) = remainderless cessation of craving.',
    intuitiveAnalogy:
      'Saying "this marathon runner carries a heavy backpack" uses a helpful everyday subject ("the runner") without implying an immortal ghost inside her sneakers separate from muscles, breath, and motion.',
    mechanism:
      'Historically, SN 22.22 became the single most contested proof-text between Vātsīputrīya–Sāṃmitīya *Pudgalavādins* (who argued the *puggala* cannot be reduced to the burden-aggregates and thus exists as an ineffable non-aggregate reality) and Theravāda/Sarvāstivāda critics (who pointed to the sutta’s own immediate definition of *puggala* as purely conventional designation: *"such-and-such venerable of such-and-such clan"*).',
    nuanceAndEdgeCases:
      'Notice the brilliance of SN 22.22’s closing verse: after laying down the heavy burden and not picking up another, one becomes hungerless (*nicchāto parinibbuto*)—confirming the sutta is a practical allegory for dropping craving, not an ontological proof of a sixth irreducible *pudgala* entity.',
    argueAndTeachPlaybook:
      'Pair SN 22.22 with DN 9 (*loka-sāmaññā*) and SN 5.10 (*Vajirā Sutta*’s chariot simile) to show how early Buddhism seamlessly accommodates conventional person-language without metaphysical substantialism.',
    linkedConceptIds: ['pancakkhandha', 'pottapada-linguistic-convention', 'anatta-not-annihilation'],
    linkedSuiteIds: ['early-sectarianism', 'theravada-abhidhamma', 'analytic-buddhist-philosophy'],
    primarySource: 'SN 22.22 (Bhāra Sutta); SN 5.10 (Vajirā Sutta)',
    recallAnchor: 'Burden = Clinging Aggregates; Carrier = Conventional Person; Picking Up = Taṇhā; Dropping = Nirodha',
  },
  {
    id: 'sakkayaditthi-twenty',
    name: 'Twenty Modes of Identity View (Sakkāyadiṭṭhi)',
    tier: 'Advanced',
    subfield: 'five-aggregates',
    definition:
      'The exhaustive canonical taxonomy of self-reification across the five aggregates (MN 44; SN 22.1): for each aggregate (*rūpa* through *viññāṇa*), conceiving (1) the aggregate as self, (2) self as possessing the aggregate, (3) the aggregate as inside self, or (4) self as inside the aggregate—totaling twenty variations (5 × 4 = 20).',
    intuitiveAnalogy:
      'Four ways a delusional passenger claims ownership of a train: "I *am* the locomotive," "I *own* the locomotive," "the locomotive sits inside my vast awareness," or "little hidden me sits inside the locomotive’s cab."',
    mechanism:
      'By enumerating all four spatial/possessive permutations per aggregate, the canon systematically seals every philosophical escape hatch. Even subtle spiritual dualisms—like viewing consciousness as an instrument owned by a deeper witness-soul (*attā rūpavantaṃ* / *attani viññāṇaṃ*) or placing a spark-soul inside consciousness (*viññāṇasmiṃ attānaṃ*)—are explicitly diagnosed as *sakkāyadiṭṭhi*, the very first fetter dropped at stream-entry.',
    nuanceAndEdgeCases:
      'In MN 44, Visākha asks Bhikkhunī Dhammadinnā how *sakkāyadiṭṭhi* ceases; she replies simply by *not* conceiving any of those four relations toward any aggregate. Notice too that *sakkāya* literally means "the existing assembly/body" (explained in MN 44 as the five *upādānakkhandhas*), refuting folk etymologies claiming *sakkāya* meant "true/real body" (*sat-kāya*) as opposed to false body.',
    argueAndTeachPlaybook:
      'Challenge anyone claiming "I don’t think I am my body, I think I am the silent owner using my body and mind" with Mode 2 of *sakkāyadiṭṭhi* ("self possessing the aggregates")—showing the Nikāyas already refuted that exact move.',
    linkedConceptIds: ['pancakkhandha', 'anattalakkhana-argument', 'asmi-mana-conceit'],
    linkedSuiteIds: ['early-buddhist-praxis', 'pre-buddhist-matrix'],
    primarySource: 'MN 44 (Cūḷavedalla Sutta); SN 22.1 (Nakulapitā Sutta); SN 22.47',
    recallAnchor: '5 Aggregates × 4 Self-Relations (Is, Possesses, In-Self, Self-In) = 20 Modes of Sakkāyadiṭṭhi',
  },
  {
    id: 'asmi-mana-conceit',
    name: 'Subtle "I Am" Conceit (Asmīti Māna) Beyond Theoretical Self-View',
    tier: 'Expert',
    subfield: 'five-aggregates',
    definition:
      'The pre-philosophical, affective intuition "I am" (*asmīti*) that persists across the five aggregates even in noble disciples (stream-enterers, once-returners, non-returners) who have completely eradicated theoretical identity-view (*sakkāyadiṭṭhi*), illuminated in the Khemaka Sutta (SN 22.89).',
    intuitiveAnalogy:
      'You consciously prove to yourself that the haunted house has no ghost (*sakkāyadiṭṭhi* dropped), yet your pulse still spikes and hairs stand up in the dark (*asmīti māna* lingering) until full habituation dissolves the reflex.',
    mechanism:
      'In SN 22.89, Khemaka explains that he neither says "form is I am" nor "apart from form is I am," yet "I am" (*asmīti*) still floats diffused through the five clinging aggregates like the scent of a flower belonging to neither petal, color, nor pollen alone, or residual alkali-scent in newly laundered cloth. Only sustained contemplation of the aggregates’ rise and fall (*udayabbayānupassī*) uproots this ninth/eighth higher fetter.',
    nuanceAndEdgeCases:
      'Whereas *sakkāyadiṭṭhi* is an explicit ontological belief ("there is a self X"), *asmīti māna* is an implicit felt center of gravity, comparison, and agency ("I am [here/better/worse/equal]"). This explains why intellectually grasping *anattā* in a philosophy seminar does not confer arahantship!',
    argueAndTeachPlaybook:
      'Use Khemaka’s laundry simile whenever students wonder why knowing *anattā* philosophically still leaves everyday ego-reactivity intact.',
    linkedConceptIds: ['sakkayaditthi-twenty', 'anattalakkhana-argument', 'paticcasamuppada-nidanas'],
    linkedSuiteIds: ['early-buddhist-praxis', 'neuroscience-secular-ai-now'],
    primarySource: 'SN 22.89 (Khemaka Sutta); Ud 4.1 (Meghiya Sutta)',
    recallAnchor: 'Sakkāyadiṭṭhi (Belief) Drops at Stream-Entry; Asmīti Māna (Residual Scent) Drops at Arahantship',
  },
  {
    id: 'sankhara-aggregate-dynamics',
    name: 'Saṅkhārā as Volitional Formations (Cetanā) vs. Conditioned Phenomena',
    tier: 'Intermediate',
    subfield: 'five-aggregates',
    definition:
      'The precise disambiguation of *saṅkhārā* across Nikāya strata: in SN 22.56 and SN 22.79 (*Khajjanīya Sutta*), the fourth aggregate (*saṅkhārakkhandha*) is defined specifically as the six classes of volition/intention (*sañcetanā* directed toward forms, sounds, odors, tastes, tangibles, and mental phenomena) and active constructing forces (*saṅkhataṃ abhisaṅkharonti*)—distinct from the broader sense of *saṅkhārā* as all conditioned things (*sabbe saṅkhārā aniccā*).',
    intuitiveAnalogy:
      'Compare "the builders on the construction site" (active *saṅkhārakkhandha* / *cetanā* shaping future experience) with "every constructed building in the city" (passive *sabbe saṅkhārā* meaning all conditioned phenomena).',
    mechanism:
      'SN 22.79 gives a remarkable dynamic definition of *saṅkhārā*: "they construct the conditioned" (*saṅkhataṃ abhisaṅkharontīti tasmā saṅkhārāti vuccanti*)—constructing form into form-ness, feeling into feeling-ness, and so on. Together with AN 6.63 (*cetanāhaṃ bhikkhave kammaṃ vadāmi*), this reveals that karmic agency in early Buddhism resides inside *saṅkhārakkhandha* without needing a soul-agent.',
    nuanceAndEdgeCases:
      'Additionally, MN 44 distinguishes three *saṅkhāras* in meditative physiology: bodily formations (*kāyasaṅkhāra* = in-and-out breathing), verbal formations (*vacīsaṅkhāra* = *vitakka-vicāra* thinking and pondering), and mental formations (*cittasaṅkhāra* = *saññā* and *vedanā*). Recognizing which sense of *saṅkhārā* a sutta uses prevents massive exegetical errors.',
    argueAndTeachPlaybook:
      'Teach the three distinct Nikāya meanings of *saṅkhārā* (volitional aggregate/karmic link; breath/thought/feeling meditative triads; all conditioned things) as an essential reading skill.',
    linkedConceptIds: ['pancakkhandha', 'tilakkhana-asymmetry', 'paticcasamuppada-nidanas'],
    linkedSuiteIds: ['early-buddhist-praxis', 'theravada-abhidhamma'],
    primarySource: 'SN 22.56; SN 22.79 (Khajjanīya Sutta); MN 44; AN 6.63',
    recallAnchor: 'Three Meanings of Saṅkhārā: Volition (Cetanā), Meditative Triad (MN 44), All Conditioned Things',
  },

  // Subfield 4: three-marks (5 concepts)
  {
    id: 'anicca-moment-flux',
    name: 'Impermanence (Anicca) as Threefold Conditioned Change (AN 3.47)',
    tier: 'Basic',
    subfield: 'three-marks',
    definition:
      'The Nikāya analysis of impermanence not merely as eventual destruction at death, but as the threefold signature of all conditioned things (*saṅkhatalakkhaṇa*, AN 3.47): arising (*uppāda*), passing away (*vaya*), and ongoing alteration while standing (*ṭhitassa aññathatta*).',
    intuitiveAnalogy:
      'A candle or human body does not stay frozen in pristine stillness until suddenly exploding at age eighty; every single second of "standing" (*ṭhiti*) is already continuous oxidation and cellular turnover (*aññathatta*).',
    mechanism:
      'By including *ṭhitassa aññathatta* ("otherwise-ness of what stands"), AN 3.47 blocks the intuitive illusion of static stability between birth and death. Even in the middle of a pleasant experience or a stable-looking mountain, continuous micro-alteration undermines any possible permanence (*nicca*), directly feeding the inference to *dukkha* and *anattā* in SN 22.59.',
    nuanceAndEdgeCases:
      'While the Nikāyas observe continuous rapid change (especially in mental events, SN 12.61), they do not yet articulate the technical Abhidharma/Sautrāntika doctrine of mathematical point-instants (*kṣaṇabhaṅga*) that destroy themselves in zero duration; *ṭhitassa aññathatta* preserves a recognizable duration phase during which alteration occurs.',
    argueAndTeachPlaybook:
      'Highlight *ṭhitassa aññathatta* as the bridge between everyday common-sense observation in the Nikāyas and later Buddhist momentariness theory in Suites 06–08.',
    linkedConceptIds: ['tilakkhana-asymmetry', 'assutava-mind-body-flux', 'anattalakkhana-argument'],
    linkedSuiteIds: ['theravada-abhidhamma', 'sautrantika-critique'],
    primarySource: 'AN 3.47 (Saṅkhata Sutta); SN 22.59; SN 12.61',
    recallAnchor: 'Uppāda (Arising) + Vaya (Ceasing) + Ṭhitassa Aññathatta (Changing While Standing)',
  },
  {
    id: 'anatta-not-annihilation',
    name: 'Anattā vs. Annihilationism (Yamaka Sutta, SN 22.85)',
    tier: 'Advanced',
    subfield: 'three-marks',
    definition:
      'Sāriputta’s rigorous clarification in SN 22.85 (*Yamaka Sutta*) that non-self (*anattā*) does NOT mean an existing saint or person is annihilated into nothingness at death (*uccheda*); rather, because no real intrinsic self is findable inside, apart from, or identical to the aggregates even in this very life (*diṭṭheva dhamme saccato thetato anupalabbhiyamāno*), "annihilation" lacks an object.',
    intuitiveAnalogy:
      'Asking whether a mirage-lake evaporated permanently at sunset: it makes no sense to mourn the destruction of water that was never an actual pond in the first place.',
    mechanism:
      'Yamaka had concluded from *anicca* and *anattā* that an arahant ceases into sheer annihilation at death. Sāriputta walks him through five identity/containment checks in the present moment, leading Yamaka to recant and declare instead: "When questioned thus, I should answer: Form is impermanent; what is impermanent is dukkha; what is dukkha has ceased and passed away."',
    nuanceAndEdgeCases:
      'Notice the subtle contrast between *Yamaka* (denying annihilation of a substantial arahant-self) and crude secularism (denying rebirth altogether): the Nikāyas reject *ucchedavāda* without sliding into eternalism, holding *only suffering arises and ceases* (Kaccānagotta, SN 12.15; Vajirā, SN 5.10).',
    argueAndTeachPlaybook:
      'Use SN 22.85 whenever learners confuse "no self" with "death is the ultimate nirvāṇa-annihilation"; Sāriputta proves non-self refutes annihilationism *right now*, before death even enters the picture.',
    linkedConceptIds: ['tilakkhana-asymmetry', 'middle-way-ontology', 'ananda-silence-hermeneutics'],
    linkedSuiteIds: ['nagarjuna-madhyamaka', 'analytic-buddhist-philosophy'],
    primarySource: 'SN 22.85 (Yamaka Sutta); SN 5.10 (Vajirā Sutta)',
    recallAnchor: 'Unfindable in This Very Life (Anupalabbhiyamāna) → Cannot Be Annihilated at Death',
  },
  {
    id: 'vipallasa-perceptual-distortions',
    name: 'Four Cognitive Inversions (Vipallāsa: Saññā, Citta, Diṭṭhi)',
    tier: 'Intermediate',
    subfield: 'three-marks',
    definition:
      'The fourfold distortion taxonomy of AN 4.49 (*Vipallāsa Sutta*) diagnosing how delusion inverts reality across three psychological strata—perception (*saññā*), thought (*citta*), and fixed view (*diṭṭhi*)—by taking impermanent as permanent, unsatisfactory as pleasurable, non-self as self, and unattractive as attractive.',
    intuitiveAnalogy:
      'Wearing rose-tinted distorting lenses (*saññā*) that feed flawed data to your inner narrator (*citta*), which then writes a dogmatic philosophical manifesto (*diṭṭhi*) insisting the world really is pink.',
    mechanism:
      'This three-level model explains why intellectual conviction alone rarely uproots suffering: a philosopher can refute *diṭṭhi-vipallāsa* (explicit eternal-self theory) in debate, yet still react automatically out of *saññā-vipallāsa* (habitual perceptual framing) and *citta-vipallāsa* (emotional assumption of permanence and selfhood) when threatened.',
    nuanceAndEdgeCases:
      'Note how *asubha/subha* (taking the unattractive body/sensory lure as intrinsically pure/attractive) stands as the fourth *vipallāsa* alongside the three marks (*anicca, dukkha, anattā*), directly motivating *asubha-bhāvanā* (contemplation of bodily parts) in MN 10/DN 22 to counterbalance sensual obsession.',
    argueAndTeachPlaybook:
      'Map the three strata (*saññā, citta, diṭṭhi*) to explain the difference between philosophical therapy (fixing *diṭṭhi*) and contemplative practice (retraining *saññā* and *citta*).',
    linkedConceptIds: ['tilakkhana-asymmetry', 'asmi-mana-conceit', 'dukkha-threefold'],
    linkedSuiteIds: ['early-buddhist-praxis', 'theravada-abhidhamma'],
    primarySource: 'AN 4.49 (Vipallāsa Sutta)',
    recallAnchor: '4 Inversions (Nicca, Sukha, Attā, Subha) × 3 Depths (Perception, Thought, View)',
  },
  {
    id: 'sat-cit-ananda-contrast',
    name: 'Tilakkhaṇa vs. Upaniṣadic Ātman & Later Sat–Cit–Ānanda',
    tier: 'Expert',
    subfield: 'three-marks',
    definition:
      'The structural philosophical contrast between the Nikāya Three Marks (*anicca, dukkha, anattā* with *sabbe dhammā anattā*) and Brahmanical-Vedāntic ontologies defining ultimate reality as eternal Being, pure Consciousness, and Bliss (*sat–cit–ānanda* / *ātman*).',
    intuitiveAnalogy:
      'If Vedānta hunts for an unbreakable diamond (*ātman*) hidden inside a crumbling wooden box, early Buddhism shows the box is woven entirely from shifting reeds—and peace comes from ceasing to hunt for the diamond.',
    mechanism:
      'Every leg of *sat–cit–ānanda* is systematically foreclosed in the Nikāyas as an ultimate essence: unchanging eternal substance (*sat* = *atthitā*) is rejected in SN 12.15; consciousness (*viññāṇa* / *cit*) is shown to be dependently arisen and transient in MN 38 and SN 12.61; and felt pleasure (*sukha-vedanā*) is conditioned and subject to *vipariṇāma-dukkhatā*, while nibbāna’s "supreme ease" (*paramaṃ sukhaṃ*, Dhp 204; MN 59) is explicitly defined as freedom *from* feeling-craving, never an eternal self-conscious bliss-subject.',
    nuanceAndEdgeCases:
      'In MN 22 (*Alagaddūpama Sutta*), the Buddha explicitly quotes and refutes the recognizable Upaniṣadic thesis *"so loko so attā, so pecca bhavissāmi nicco dhuvo sassato"* ("this world is this self; after death I shall become permanent, stable, eternal"), calling it complete and utter folly (*kevalo paripūro bāladhammo*).',
    argueAndTeachPlaybook:
      'Quote MN 22’s explicit refutation of *"so loko so attā"* alongside AN 3.136 (*sabbe dhammā anattā*) whenever perennialist readings claim the Buddha taught an unspoken *Ātman*.',
    linkedConceptIds: ['tilakkhana-asymmetry', 'nirodha-asankhata', 'assutava-mind-body-flux'],
    linkedSuiteIds: ['pre-buddhist-matrix', 'tathagatagarbha-synthesis'],
    primarySource: 'MN 22 (Alagaddūpama Sutta); AN 3.136; MN 38; MN 59 (Bahuvedanīya Sutta)',
    recallAnchor: 'MN 22 Explicitly Calls "So Loko So Attā" Total Folly; AN 3.136 Bars Nibbāna-as-Ātman',
  },
  {
    id: 'assutava-mind-body-flux',
    name: 'Mind Exceeding Body in Impermanence (Assutavā Sutta, SN 12.61)',
    tier: 'Advanced',
    subfield: 'three-marks',
    definition:
      'The striking psychological observation in SN 12.61 (*Assutavā Sutta*) that an uninstructed person errs even more profoundly by treating mind/consciousness (*citta, mano, viññāṇa*) as a permanent self than by treating the physical body (*rūpa*) as self, because mental states arise and cease far more rapidly than bodily tissues.',
    intuitiveAnalogy:
      'Looking at a slow-moving glacier (the body) versus sparks flickering off a bonfire (thoughts and moments of consciousness): neither is permanent, yet mistaking the sparks for a solid pillar is even wilder.',
    mechanism:
      'Religious seekers regularly abandon crude bodily identification ("I know my body will die") only to retreat into identifying with "my mind/spirit/awareness" as the timeless core. SN 12.61 preempts that spiritualized ego-retreat with the monkey-on-branches simile and pairs it directly with contemplating *paṭiccasamuppāda* in both *anuloma* and *paṭiloma*.',
    nuanceAndEdgeCases:
      'Note that SN 12.61 treats *citta*, *mano*, and *viññāṇa* functionally together as synonyms for the flickering mental stream ("what is called *citta*, and also *mano*, and also *viññāṇa*")—showing that early Nikāya usage has not yet split them into rigid Abhidhamma/Yogācāra technical compartments.',
    argueAndTeachPlaybook:
      'Deploy SN 12.61 against Cartesian mind-body dualism and modern "witness-consciousness" spiritualism: mind is *more* visibly flux-ridden than bone, not less.',
    linkedConceptIds: ['anicca-moment-flux', 'sat-cit-ananda-contrast', 'anattalakkhana-argument'],
    linkedSuiteIds: ['sautrantika-critique', 'yogacara-cittamatra', 'neuroscience-secular-ai-now'],
    primarySource: 'SN 12.61 (Assutavā Sutta); SN 12.62',
    recallAnchor: 'Body Lasts Years; Mind Changes Moment-by-Moment Like a Monkey Seizing Branches',
  },

  // Subfield 5: dependent-co-arising (6 concepts)
  {
    id: 'idappaccayata-formula',
    name: 'Specific Conditionality (Idappaccayatā) & Dhammaniyāmatā',
    tier: 'Intermediate',
    subfield: 'dependent-co-arising',
    definition:
      'The formal structural law underlying all causal sequences in the Nikāyas (SN 12.20; MN 79): *"Imasmiṃ sati idaṃ hoti, imassuppādā idaṃ uppajjati; imasmiṃ asati idaṃ na hoti, imassa nirodhā idaṃ nirujjhati"* ("When this is, that comes to be; with the arising of this, that arises; when this is not, that does not come to be; with the cessation of this, that ceases"), declared in SN 12.20 to remain invariant whether Buddhas appear or not (*dhammaṭṭhitatā, dhammaniyāmatā*).',
    intuitiveAnalogy:
      'The general law of combustion ("with oxygen and spark, flame arises; remove either, flame ceases") expressed independently of whether anyone happens to light a campfire in a given century.',
    mechanism:
      'In SN 12.20 (*Paccaya Sutta*), the Buddha distinguishes *paṭiccasamuppāda* (the principle of dependent co-arising characterized by objectivity *tathatā*, non-falsity *avitathatā*, invariability *anaññathatā*, and specific conditionality *idappaccayatā*) from *paṭiccasamuppannā dhammā* (the specific conditioned items like aging-and-death that are impermanent and subject to destruction).',
    nuanceAndEdgeCases:
      'Note carefully: in SN 12.20, *tathatā* ("thusness") refers to the objective lawfulness of conditionality itself—NOT a later Mahāyāna transcendental Cosmic Suchness substance—and conditioned *dhammas* remain wholly impermanent.',
    argueAndTeachPlaybook:
      'Use SN 12.20’s distinction between *paṭiccasamuppāda* (lawful pattern) and *paṭiccasamuppannā dhammā* (impermanent items) to clear up confusion over whether dependent arising itself is "eternal."',
    linkedConceptIds: ['paticcasamuppada-nidanas', 'anuloma-patiloma-symmetry', 'kaccanagotta-middle-way'],
    linkedSuiteIds: ['early-buddhist-praxis', 'nagarjuna-madhyamaka'],
    primarySource: 'SN 12.20 (Paccaya Sutta); MN 79; SĀ 296',
    recallAnchor: 'This Being, That Is; This Ceasing, That Ceases — Objective Law (Dhammaniyāmatā)',
  },
  {
    id: 'anuloma-patiloma-symmetry',
    name: 'Anuloma (Origination) & Paṭiloma (Cessation) Conditional Symmetry',
    tier: 'Basic',
    subfield: 'dependent-co-arising',
    definition:
      'The dual exposition of the twelve links in SN 12.1 and Ud 1.1–1.3: *anuloma* ("with the flow") traces the arising of the entire mass of suffering from ignorance through birth and death, whereas *paṭiloma* ("against the flow") traces the complete cessation of suffering through the cessation of ignorance and each subsequent condition.',
    intuitiveAnalogy:
      'Mapping both how a domino grid topples into disaster (*anuloma*) and which single supporting beam pulled out stops the chain reaction cold (*paṭiloma*).',
    mechanism:
      'Practically, *anuloma* and *paṭiloma* convert causality from fatalistic pessimism into radical empowerment: because suffering depends conditionally on *avijjā* and *taṇhā*, removing those conditions guarantees cessation (*nirodha*). Moreover, in lived practice (MN 38 / SN 12.1), one interrupts the cycle both top-down (wisdom uprooting *avijjā*) and mid-stream (mindfulness intercepting *vedanā → taṇhā*).',
    nuanceAndEdgeCases:
      'Be careful of a common trap: *paṭiloma* does NOT mean "aging-and-death causes birth to reverse backward in time"; it still runs forward conceptually from the cessation of *avijjā* → cessation of *saṅkhārā* → ... → cessation of *jarāmaraṇa*!',
    argueAndTeachPlaybook:
      'Draw the two arrows side-by-side: both *anuloma* and *paṭiloma* run from *avijjā* toward *jarāmaraṇa*—one tracing *samudaya* (arising), the other tracing *nirodha* (cessation).',
    linkedConceptIds: ['paticcasamuppada-nidanas', 'idappaccayata-formula', 'upanisa-spiral-conditioning'],
    linkedSuiteIds: ['early-buddhist-praxis'],
    primarySource: 'SN 12.1 (Paṭiccasamuppāda Sutta); Ud 1.1–1.3 (Bodhivagga)',
    recallAnchor: 'Anuloma = Arising Sequence (Avijjā → Dukkha); Paṭiloma = Cessation Sequence (¬Avijjā → ¬Dukkha)',
  },
  {
    id: 'mahanidana-mutual-loop',
    name: 'Mahānidāna Sutta (DN 15): Viññāṇa–Nāmarūpa Mutual Loop',
    tier: 'Expert',
    subfield: 'dependent-co-arising',
    definition:
      'The profound nine-link structural analysis in DN 15 (*Mahānidāna Sutta*), echoed in SN 12.65 and SN 12.67 (*Naḷakalāpī Sutta*), which omits *avijjā*, *saṅkhārā*, and *saḷāyatana* and establishes reciprocal dependence between consciousness (*viññāṇa*) and name-and-form (*nāmarūpa*)—neither serving as an uncaused primary foundation.',
    intuitiveAnalogy:
      'Two sheaves of bamboo reeds leaning together in a field (SN 12.67): neither stands upright on its own, and kicking away either sheaf immediately collapses the other.',
    mechanism:
      'In DN 15, the Buddha asks Ānanda: if consciousness did not descend into the mother’s womb, could name-and-form coalesce? No. Yet if consciousness found no foothold in name-and-form, could birth, aging, death, and future suffering come to be? Again, no. Thus *"this far only can one be born, age, die, pass away, and re-arise; this far extends the pathway of designation, language, and conceptuality."* Further, DN 15 splits *phassa* into *adhivacana-samphassa* (labeling/concept-contact in *nāma*) and *paṭigha-samphassa* (sensory impact-contact in *rūpa*), demonstrating how cognition and materiality co-constitute each other.',
    nuanceAndEdgeCases:
      'DN 15 directly refutes the scholarly myth that the Buddha always taught one rigid 12-link list or treated *avijjā* as an absolute First Cause. Even the number of links adapts pragmatically to the diagnostic point.',
    argueAndTeachPlaybook:
      'Use DN 15 and SN 12.67 to dismantle linear "First-Cause" questions ("If *avijjā* causes everything, what created *avijjā*?"): early Buddhism models mutually sustaining ecological loops, not linear cosmological creation.',
    linkedConceptIds: ['paticcasamuppada-nidanas', 'idappaccayata-formula', 'madhupindika-papanca'],
    linkedSuiteIds: ['early-buddhist-praxis', 'nagarjuna-madhyamaka'],
    primarySource: 'DN 15 (Mahānidāna Sutta); SN 12.65 (Nagara Sutta); SN 12.67 (Naḷakalāpī Sutta)',
    recallAnchor: 'DN 15 Stops at Mutual Viññāṇa ↔ Nāmarūpa Loop (Two Leaning Reeds, SN 12.67)',
  },
  {
    id: 'madhupindika-papanca',
    name: 'Perceptual Genesis & Papañca Cascade (Madhupiṇḍika Sutta, MN 18)',
    tier: 'Advanced',
    subfield: 'dependent-co-arising',
    definition:
      'Mahākaccāna’s famous cognitive-phenomenological expansion of a terse statement by the Buddha in MN 18 (*Madhupiṇḍika Sutta*): eye + form → eye-consciousness → contact (*phassa*) → feeling (*vedanā*) → perception (*saññā*) → thought (*vitakka*) → conceptual proliferation (*papañca*) → perceptions and notions tinged by proliferation (*papañca-saññā-saṅkhā*) assailing the person across past, present, and future.',
    intuitiveAnalogy:
      'A tiny snow crystal (raw visual contact) rolling down a slope of ego-investment until it becomes an avalanche (*papañca-saññā-saṅkhā*) that buries the hiker who started it.',
    mechanism:
      'Look closely at the grammatical inversion inside MN 18: through *phassa*, *vedanā*, and *saññā*, the grammatical phrasing remains impersonal or participatory ("what one feels, one perceives; what one perceives, one thinks about; what one thinks about, one proliferates"). Suddenly at the final stage, *papañca-saññā-saṅkhā samudācaranti*—the proliferated constructs *assail/overwhelm* the subject! Thus the Buddha’s root cure (in MN 18’s opening) is finding nothing in *papañca-saññā-saṅkhā* to delight in, welcome, or hold fast.',
    nuanceAndEdgeCases:
      'Earlier *Suttanipāta* verses (such as *Snp 4.14 Tuvaṭaka Sutta* and *Snp 4.11 Kalahavivāda*) trace the root of *papañca-saṅkhā* directly to the thought *"I am"* (*asmīti*), linking MN 18’s perceptual sequence directly to SN 22.89’s subtle conceit.',
    argueAndTeachPlaybook:
      'Map MN 18’s steps on a whiteboard to show precisely *where* healthy cognition turns pathological: neither sight nor bare perception (*saññā*) nor basic reflection (*vitakka*) is fatal until *papañca* hijacks agency.',
    linkedConceptIds: ['paticcasamuppada-nidanas', 'bahiya-bare-cognition', 'asmi-mana-conceit'],
    linkedSuiteIds: ['yogacara-cittamatra', 'pramana-epistemology', 'neuroscience-secular-ai-now'],
    primarySource: 'MN 18 (Madhupiṇḍika Sutta); Snp 4.14 (Tuvaṭaka Sutta); MĀ 115',
    recallAnchor: 'Contact → Feeling → Perception → Thought → Papañca (Subject Hijacked by Proliferation)',
  },
  {
    id: 'upanisa-spiral-conditioning',
    name: 'Transcendental Dependent Arising (Upanisā Sutta, SN 12.23)',
    tier: 'Advanced',
    subfield: 'dependent-co-arising',
    definition:
      'The transformative continuation of dependent co-arising in SN 12.23 (*Upanisā Sutta*), where the same conditional law (*upanisā*, supporting cause) turns *dukkha* into the proximate catalyst for *saddhā* (trust/confidence) → *pāmojja* (gladness) → *pīti* (rapture) → *passaddhi* (tranquility) → *sukha* (bliss) → *samādhi* (concentration) → *yathābhūtañāṇadassana* (seeing things as they are) → *nibbidā* (disenchantment) → *virāga* (dispassion) → *vimutti* (liberation) → *āsavakkhaye ñāṇa* (knowledge of destruction of taints).',
    intuitiveAnalogy:
      'Turning an incoming ocean wave that threatens to drown a surfer (*saṃsāric* conditionality) into the exact momentum that lifts the board cleanly ashore (*lokuttara* liberation).',
    mechanism:
      'SN 12.23 bridges ordinary existential suffering and final awakening without invoking supernatural grace: experiencing *dukkha* honestly triggers search and confidence (*saddhā*), which matures through emotional-somatic unification (*samādhi*) into liberating wisdom (*yathābhūtañāṇadassana* → *nibbidā* → *virāga* → *vimutti*).',
    nuanceAndEdgeCases:
      'Notice the explicit contrast with crude asceticism: liberation in SN 12.23 progresses *through* gladness, rapture, tranquility, and bliss—not grim self-punishment—before insight turns dispassionate (*nibbidā-virāga*).',
    argueAndTeachPlaybook:
      'Always pair SN 12.1 (the cyclic *saṃsāric* loop) with SN 12.23 (the upward *lokuttara* spiral) so students see that *paṭiccasamuppāda* explains both bondage *and* awakening.',
    linkedConceptIds: ['paticcasamuppada-nidanas', 'anuloma-patiloma-symmetry', 'asava-eruption'],
    linkedSuiteIds: ['early-buddhist-praxis', 'engaged-buddhism-ecophilosophy'],
    primarySource: 'SN 12.23 (Upanisā Sutta)',
    recallAnchor: 'Dukkha → Saddhā → Joy/Calm/Samādhi → Seeing Reality → Dispassion → Liberation',
  },
  {
    id: 'kaccanagotta-middle-way',
    name: 'Kaccānagotta Sutta (SN 12.15): Beyond Atthitā & Natthitā',
    tier: 'Expert',
    subfield: 'dependent-co-arising',
    definition:
      'The premier ontological Middle Way text of the early canon (SN 12.15 / SĀ 301), famously cited by Nāgārjuna (MMK 15.7), defining right view (*sammādiṭṭhi*) as transcending the binary habit of clinging to intrinsic existence (*atthitā*, "everything exists") and utter non-existence (*natthitā*, "nothing exists") via direct insight into *paṭiccasamuppāda*.',
    intuitiveAnalogy:
      'A rainbow neither possesses stone-like permanent existence independent of sun and mist (*atthitā*), nor is a sheer hallucination meaning nothing happens at all (*natthitā*); it appears dependently while conditions align and vanishes cleanly when they part.',
    mechanism:
      'The Buddha diagnoses why humans oscillate between eternalism and nihilism: clinging, grasping, and mental bias (*upāyūpādānābhinivesavinibandhā*). Conversely, one who does not grasp at *"this is my self"* realizes: *"What arises is only dukkha arising; what ceases is only dukkha ceasing"*—harboring no doubt or perplexity about dependent co-arising.',
    nuanceAndEdgeCases:
      'SN 12.15 does not teach linguistic quietism or deny conventional causality; it denies *self-existent substance* (*atthitā* as permanence/selfhood) while equally denying *nihilistic absence of arising* (*natthitā*). This exact dialectic becomes the charter text of later Madhyamaka philosophy.',
    argueAndTeachPlaybook:
      'Read SN 12.15 side-by-side with Nāgārjuna’s *Mūlamadhyamakakārikā* 15.7 to show the seamless continuity from Nikāya *paṭiccasamuppāda* to Mahāyāna *śūnyatā*.',
    linkedConceptIds: ['middle-way-ontology', 'idappaccayata-formula', 'anatta-not-annihilation'],
    linkedSuiteIds: ['nagarjuna-madhyamaka', 'analytic-buddhist-philosophy'],
    primarySource: 'SN 12.15 (Kaccānagotta Sutta); SĀ 301 (Kātyāyana Sūtra)',
    recallAnchor: 'Seeing Arising Refutes Natthitā; Seeing Cessation Refutes Atthitā; Only Dukkha Arises & Ceases',
  },

  // Subfield 6: ayatanas-dhatus (5 concepts)
  {
    id: 'eighteen-dhatus-taxonomy',
    name: 'Eighteen Elements (Aṭṭhārasa Dhātuyo) & Six-Element Deconstruction',
    tier: 'Intermediate',
    subfield: 'ayatanas-dhatus',
    definition:
      'The two complementary *dhātu* taxonomies of MN 115 (*Bahudhātuka Sutta*) and MN 140 (*Dhātuvibhaṅga Sutta*): (1) the eighteen cognitive elements pairing 6 internal sense bases, 6 external object fields, and 6 resultant consciousnesses; and (2) the six elemental constituents of a person—earth, water, fire, air, space (*ākāsa*), and consciousness (*viññāṇa*)—all subjected to *netaṃ mama*.',
    intuitiveAnalogy:
      'Eighteen elements disassemble experience like a circuit diagram (6 receivers + 6 signals + 6 awareness currents); six elements disassemble "my body-and-mind" like a recycling inventory returning iron, water, heat, air, empty volume, and awareness currents back to nature.',
    mechanism:
      'In MN 140, the Buddha tells Pukkusāti that a person (*chadhāturo ayaṃ puriso*) consists of six *dhātus*, six sense-contact bases (*chaphassāyatano*), and eighteen mental explorations. By systematically seeing external and internal earth, water, fire, air, space, and *even consciousness* (*viññāṇa*) as *"not mine, not I, not my self,"* clinging dissolves into equanimity (*upekkhā*) and peace.',
    nuanceAndEdgeCases:
      'Crucial anti-essentialist point: in MN 140, the Buddha refuses to exempt *viññāṇa* or *ākāsa* from *netaṃ mama*—unlike Sāṅkhya (*puruṣa*) or Nyāya-Vaiśeṣika (*eternal ākāśa* and *ātman*), all six *dhātus* are de-appropriated.',
    argueAndTeachPlaybook:
      'Show how the *khandhas* (5), *āyatanas* (12), and *dhātus* (18 or 6) offer three different zoom-lenses on the exact same non-self landscape—never three rival ontologies.',
    linkedConceptIds: ['sabba-sutta-empiricism', 'pancakkhandha', 'anattalakkhana-argument'],
    linkedSuiteIds: ['theravada-abhidhamma', 'sarvastivada-vaibhasika'],
    primarySource: 'MN 115 (Bahudhātuka Sutta); MN 140 (Dhātuvibhaṅga Sutta); SN 14',
    recallAnchor: '18 Dhātus = 6 Doors + 6 Objects + 6 Consciousnesses; 6 Dhātus = 4 Elements + Space + Viññāṇa',
  },
  {
    id: 'adittapariyaya-fire',
    name: 'The Fire Sermon (Ādittapariyāya, SN 35.28): Combustion & Cooling',
    tier: 'Basic',
    subfield: 'ayatanas-dhatus',
    definition:
      'The third canonical sermon (SN 35.28), delivered at Gayāsīsa to a thousand former fire-worshipping ascetics, declaring the entire sensory apparatus—6 internal bases, 6 objects, 6 consciousnesses, 6 contacts, and 18 resulting feelings—to be "burning" (*ādittaṃ*) with the fires of passion (*rāga*), aversion (*dosa*), and delusion (*moha*), plus birth, aging, and death.',
    intuitiveAnalogy:
      'Walking into a hall of sacred temple lamps and pointing out that the real scorching fire isn’t on the brass altar—it is raging inside every glance, sound, and reactive judgment.',
    mechanism:
      'SN 35.28 demonstrates the Nikāyas’ skill in *upāya*-like pedagogical re-signification long before Mahāyāna coined the term: sacred fire-worship is inverted into diagnosis of *kleśa*-combustion, setting up *nibbāna* (literally extinguishment / un-fueling) as cooling rather than annihilation.',
    nuanceAndEdgeCases:
      'Notice the exhaustive breadth: *everything* from eye-base down to neutral feeling (*adukkhamasukhā vedanā*) born of mind-contact is included as burning—because as long as *moha* (delusion) remains, even neutral feeling burns with underlying ignorance.',
    argueAndTeachPlaybook:
      'Teach SN 35.28 right alongside MN 72: in SN 35.28 the three fires are *rāga, dosa, moha*; in MN 72, the extinguished fire represents a liberated sage whose fuel has run out.',
    linkedConceptIds: ['sabba-sutta-empiricism', 'dukkha-threefold', 'aggivacchagotta-fire-simile'],
    linkedSuiteIds: ['pre-buddhist-matrix', 'early-buddhist-praxis'],
    primarySource: 'SN 35.28 (Ādittapariyāya Sutta); Vinaya Mahāvagga I.21',
    recallAnchor: 'All 6 Sense Circuits Burn With Rāga, Dosa, Moha → Nibbāna = Cooling/Un-Fueling',
  },
  {
    id: 'bahiya-bare-cognition',
    name: 'Bāhiya Sutta (Ud 1.10): Non-Proliferative Bare Cognition',
    tier: 'Expert',
    subfield: 'ayatanas-dhatus',
    definition:
      'The ultra-compressed instruction given in Ud 1.10 (*Bāhiya Sutta*) and echoed in SN 35.95 (*Māluṅkyaputta Sutta*): *"In the seen there will be just the seen; in the heard, just the heard; in the sensed, just the sensed; in the cognized, just the cognized."* When cognition stops there, *"you will not be by that... you will not be therein... neither here, nor beyond, nor in between—just this is the end of dukkha."*',
    intuitiveAnalogy:
      'Hearing a thunderstorm purely as crisp acoustic vibration before an inner narrator shouts "it’s ruining *my* picnic!" or "I’m trapped inside this mortal body!"',
    mechanism:
      'In SN 35.95, the elder Māluṅkyaputta receives the identical instruction and unpacks it in verse: normally, when one sees a pleasing or displeasing form and loses mindfulness, passion (*rāga*) or aversion swells, binding *citta*. Keeping *diṭṭhe diṭṭhamattaṃ* prevents *taṇhā* and *papañca* from constructing a reified subject ("you" *by that* / *therein*) standing behind the sense door.',
    nuanceAndEdgeCases:
      'Note a subtle philological point: *"muta"* ("sensed") covers smell, taste, and touch together, making four experiential categories (*diṭṭha, suta, muta, viññāta*)—a standard pre-Buddhist/early Buddhist summary of all six sense spheres. Beware New-Age readings claiming *na idha na huraṃ* ("neither here nor beyond") affirms an eternal ghost-realm; the text immediately concludes *es’ ev’ anto dukkhassa* ("just this is the end of suffering").',
    argueAndTeachPlaybook:
      'Connect Ud 1.10 directly with MN 18 (*Madhupiṇḍika*) and SN 35.95: Bāhiya’s instruction is simply *cutting MN 18’s sequence before vitakka–papañca constructs an "I"*.',
    linkedConceptIds: ['sabba-sutta-empiricism', 'madhupindika-papanca', 'sallatha-two-arrows'],
    linkedSuiteIds: ['chan-and-zen-philosophy', 'early-buddhist-praxis'],
    primarySource: 'Ud 1.10 (Bāhiya Sutta); SN 35.95 (Māluṅkyaputta Sutta)',
    recallAnchor: 'In the Seen, Just the Seen → No "You" Constructed Therein → End of Dukkha',
  },
  {
    id: 'sallatha-two-arrows',
    name: 'The Two Arrows (Sallatha Sutta, SN 36.6): Pain vs. Reactive Suffering',
    tier: 'Basic',
    subfield: 'ayatanas-dhatus',
    definition:
      'The canonical phenomenology of pain in SN 36.6 (*Sallatha Sutta*): when touched by bodily painful feeling (*kāyikā dukkhā vedanā*), an uninstructed worldling grieves and resists, thus experiencing two arrows (bodily pain + mental distress), whereas the instructed noble disciple experiences only the single bodily arrow without mental resistance or compensatory craving for sense-pleasure.',
    intuitiveAnalogy:
      'Stepping on a thorn (first arrow) versus angrily stabbing your own chest with a second thorn because you demand life never contain thorns.',
    mechanism:
      'SN 36.6 maps three exact underlying tendencies (*anusaya*) tied to the three hedonic tones (*vedanā*): resistance (*paṭighānusaya*) underlies painful feeling, lust (*rāgānusaya*) underlies pleasant feeling, and ignorance (*avijjānusaya*) underlies neutral feeling. Crucially, the Buddha adds that an uninstructed person experiencing pain knows no escape *except* chasing sensual pleasure—locking them inside the addictive pendulum.',
    nuanceAndEdgeCases:
      'This sutta decisively refutes claims that enlightenment makes a sage numb or invulnerable to physical trauma: even the Buddha felt bodily pain when injured by Devadatta’s splinter or illness (SN 1.38; DN 16), yet wholly free of the second arrow.',
    argueAndTeachPlaybook:
      'Use SN 36.6 to show the clinical realism of Nikāya psychology: physical *vedanā* is conditioned biology, while the second arrow (*domanassa* + *rāga/paṭigha*) is optional mental proliferation.',
    linkedConceptIds: ['dukkha-threefold', 'bahiya-bare-cognition', 'paticcasamuppada-nidanas'],
    linkedSuiteIds: ['early-buddhist-praxis', 'neuroscience-secular-ai-now'],
    primarySource: 'SN 36.6 (Sallatha Sutta)',
    recallAnchor: '1st Arrow = Physical Vedanā (Unavoidable); 2nd Arrow = Mental Resistance & Grief (Optional)',
  },
  {
    id: 'loka-phenomenological-world',
    name: 'The World (Loka) as Disintegrating Sense Experience',
    tier: 'Advanced',
    subfield: 'ayatanas-dhatus',
    definition:
      'The Nikāya redefinition of *loka* ("world") from external cosmological expanse to lived sense experience: defined etymologically in SN 35.82 as *"it is disintegrating (*lujjati*), therefore it is called the world (*loko*)"*, identified in SN 35.116 (*Lokantagamana Sutta*) with the six sense bases/objects/consciousnesses, and situated in AN 4.45 (*Rohitassa Sutta*) right within this fathom-long body (*byāmamatte kaḷevare*) with perception and mind.',
    intuitiveAnalogy:
      'Trying to hike to the edge of a virtual-reality simulation by sprinting faster inside its pixels, when the whole "world" is rendered right inside the headset’s six sensory channels.',
    mechanism:
      'This phenomenological turn redirects ancient Indian curiosity away from cosmic cartography (is the universe spatially infinite?) toward soteriological diagnosis: the "world" of lived *dukkha* begins with contact at the six sense doors and ends (*lokanirodha*) when clinging at those doors ceases.',
    nuanceAndEdgeCases:
      'Does redefining *loka* phenomenologically mean external physical trees or stars vanish in solipsism? No—SN 35.82 and AN 4.45 address the existential "world" in which suffering and liberation occur (*yaṃ loke piyarūpaṃ sātarūpaṃ*), fully compatible with conventional physical causality (DN 27) while prioritizing subjective-experiential access.',
    argueAndTeachPlaybook:
      'Combine SN 35.82 (*lujjati → loko*), SN 35.116 (six sense doors = world), and AN 4.45 (*byāmamatte kaḷevare*) as a unified trilogy showing how early Buddhism internalizes "cosmology" into phenomenology.',
    linkedConceptIds: ['sabba-sutta-empiricism', 'adittapariyaya-fire', 'avyakata-pragmatism'],
    linkedSuiteIds: ['yogacara-cittamatra', 'neuroscience-secular-ai-now'],
    primarySource: 'SN 35.82 (Loka Sutta); SN 35.116 (Lokantagamana Sutta); AN 4.45 / SN 2.26 (Rohitassa Sutta)',
    recallAnchor: 'Lujjati ("Disintegrating") = Loka; Declared in This Fathom-Long Body via Six Sense Doors',
  },

  // Subfield 7: avyakata-middle-way (5 concepts)
  {
    id: 'aggivacchagotta-fire-simile',
    name: 'Extinguished Fire Simile (MN 72) & Category Failure (Na Upeti)',
    tier: 'Advanced',
    subfield: 'avyakata-middle-way',
    definition:
      'The decisive logical defense of why the Buddha declines all ten *avyākata* views—and specifically all four post-mortem predicates regarding a Tathāgata—in MN 72 (*Aggivacchagotta Sutta*): just as asking whether a fire whose grass-and-wood fuel has burned out went north, south, east, or west *does not apply* (*na upeti*), so all four alternatives fail once aggregate-clinging is uprooted.',
    intuitiveAnalogy:
      'Asking "When my laptop’s battery dies and the screen turns black, did the desktop wallpaper move to Berlin, Tokyo, Lima, or nowhere-land?"—the question misidentifies an active process as a migrating object.',
    mechanism:
      'Notice the two-stage dialogue in MN 72: first the Buddha rejects holding any of the 10 positions as a *diṭṭhigataṃ* ("thicket/fetter of views" bringing suffering), affirming instead direct *diṭṭhaṃ* (seeing how each aggregate arises and ceases). When Vacchagotta then asks where the freed monk is reborn, the Buddha exposes that *upapajjati* ("is reborn") vs. *na upapajjati* ("is not reborn") presupposes fuel-bound existence (*upādāna*), which has been severed like a palm-stump.',
    nuanceAndEdgeCases:
      'Historically, *nibbāna* literally means "blown out / extinguished" (specifically an un-fueled fire cooling down—in ancient Indian physics a fire was thought to return to an unmanifest state when un-fueled, yet MN 72 carefully avoids turning that into eternalist survival, concluding instead with *na upeti* and *gambhīro appameyyo*).',
    argueAndTeachPlaybook:
      'Pair MN 72 with SN 44.8 (also to Vacchagotta): non-Buddhist teachers answer the 10 questions because they identify self with the aggregates; the Tathāgata declines them because he has seen aggregate-impermanence.',
    linkedConceptIds: ['avyakata-pragmatism', 'khema-immeasurable-ocean', 'ananda-silence-hermeneutics'],
    linkedSuiteIds: ['nagarjuna-madhyamaka', 'analytic-buddhist-philosophy'],
    primarySource: 'MN 72 (Aggivacchagotta Sutta); SN 44.8',
    recallAnchor: 'No Fuel → No Direction (N/S/E/W) → "Does Not Apply" (Na Upeti)',
  },
  {
    id: 'khema-immeasurable-ocean',
    name: 'Khemā’s Ocean Simile (SN 44.1): Deep, Immeasurable & Beyond Reckoning',
    tier: 'Expert',
    subfield: 'avyakata-middle-way',
    definition:
      'Bhikkhunī Khemā’s exact doctrinal parallel to the Buddha’s MN 72 explanation, preserved in SN 44.1 (*Khemā Sutta*) and confirmed word-for-word by the Buddha himself later in the sutta: because the aggregates by which one might reckon or designate a Tathāgata (*yena rūpena... viññāṇena Tathāgataṃ paññāpayamāno paññāpeyya*) are severed, the Tathāgata is freed from aggregate-reckoning (*rūpasaṅkhāvimutto*), deep and unfathomable like the great ocean.',
    intuitiveAnalogy:
      'Trying to weigh a melted iceberg in units of "ice-cube count": the measuring scale ("how many cubes?") loses its valid unit of measurement.',
    mechanism:
      'Notice the critical technical compound *rūpasaṅkhāvimutto* ("freed from reckoning/categorization by form," repeated for all five aggregates). Khemā never says the Tathāgata dissolves into an ocean-soul; she explicitly matches counting grains of Ganges sand or drops of ocean water to trying to count/predicate a liberated Tathāgata using conditioned aggregate categories.',
    nuanceAndEdgeCases:
      'When King Pasenadi subsequently tests the Buddha with the exact same question, the Buddha gives the *verbatim* reply down to the final syllable—a dramatic canonical endorsement of a female arahant’s philosophical authority on the highest ontological subtlety.',
    argueAndTeachPlaybook:
      'Cite SN 44.1 both for its razor-sharp anti-essentialist semantics (*saṅkhāvimutta*) and as canonical proof of women monastics (*bhikkhunīs*) teaching supreme philosophy verbatim alongside the Buddha.',
    linkedConceptIds: ['aggivacchagotta-fire-simile', 'avyakata-pragmatism', 'ananda-silence-hermeneutics'],
    linkedSuiteIds: ['early-buddhist-praxis', 'nagarjuna-madhyamaka'],
    primarySource: 'SN 44.1 (Khemā Sutta); SN 44.2 (Anurādha Sutta)',
    recallAnchor: 'Freed From Aggregate-Reckoning (Saṅkhāvimutta) = Unfathomable Like Ocean Drops (Not Cosmic Ocean-God)',
  },
  {
    id: 'ananda-silence-hermeneutics',
    name: 'Why the Buddha Stayed Silent on "Self vs. No-Self" (SN 44.10)',
    tier: 'Expert',
    subfield: 'avyakata-middle-way',
    definition:
      'The uniquely revealing dialogue of SN 44.10 (*Ānanda Sutta*) where the wanderer Vacchagotta poses the naked binary question *"Does a self exist?"* (*atth’ attā?*) followed by *"Does a self not exist?"* (*natth’ attā?*), and the Buddha maintains complete silence on both—explaining afterward to Ānanda why *both* one-word answers would have been doctrinally false or soteriologically disastrous.',
    intuitiveAnalogy:
      'A traveler asking "Is the unicorn in your backyard immortal or did you shoot it dead this morning?" Answering "No, it doesn’t exist anymore" makes him think you killed a real unicorn.',
    mechanism:
      'First, the Buddha tells Ānanda: had I answered "there is a self," I would have sided with eternalists (*sassatavādā*) and violated my own awakening knowledge that *"all phenomena are non-self"* (*sabbe dhammā anattā*). Second, had I answered "there is no self," the bewildered Vacchagotta would have concluded in despair: *"Previously I had a self, and now it no longer exists!"* (*ucchedavādā* annihilationism).',
    nuanceAndEdgeCases:
      'SN 44.10 destroys the lazy claim that "Buddhism is simply the philosophical assertion that no self exists." While *sabbe dhammā anattā* is unequivocally true (*saccato*), asserting a bare *"natth’ attā"* to an essentialist listener risks validating the very presupposition of a previously existing entity now obliterated!',
    argueAndTeachPlaybook:
      'SN 44.10 is the gold-standard exam weapon against both crypto-eternalists ("the Buddha’s silence meant there IS a higher Self!") and naive nihilists ("Buddhism simply says you don’t exist!").',
    linkedConceptIds: ['middle-way-ontology', 'anatta-not-annihilation', 'avyakata-pragmatism'],
    linkedSuiteIds: ['analytic-buddhist-philosophy', 'nagarjuna-madhyamaka'],
    primarySource: 'SN 44.10 (Ānanda Sutta / Atthattā Sutta); SĀ 961',
    recallAnchor: '"Atth’ Attā" Violates Sabbe Dhammā Anattā; "Natth’ Attā" Triggers Ucchedavāda Misreading',
  },
  {
    id: 'brahmajala-ditthigata',
    name: 'Brahmajāla Sutta (DN 1): 62 Views as Contact-Conditioned Net',
    tier: 'Advanced',
    subfield: 'avyakata-middle-way',
    definition:
      'The monumental taxonomy of sixty-two speculative views (*dvāsaṭṭhi diṭṭhigatāni*) in DN 1 (*Brahmajāla Sutta*), covering eighteen views about the past (eternalism, partial eternalism, finitism/infinitism, eel-wriggling skepticism, fortuitous origination) and forty-four about the future (percipient/non-percipient/neither survival, sevenfold annihilationism, fivefold present-life nibbāna)—all diagnosed identically as arisen conditioned by sensory contact (*phassapaccayā*).',
    intuitiveAnalogy:
      'Sixty-two ornate fish thrashing in different corners of one submerged net: whether a fish swims left (eternalism) or right (annihilationism), the net itself is woven from *phassa → vedanā → taṇhā*.',
    mechanism:
      'Rather than refuting sixty-two dogmas piece by piece on speculative grounds, DN 1 traces their genetic psychology: meditative memory limits (e.g., remembering only one aeon and falsely concluding oneself or Brahmā is eternal), faulty deductive logic (*takka-pariyāhata*), or fear of taking a moral stance (*amarāvikkhepa*). Knowing the arising, cessation, gratification, danger, and escape from the six bases of contact lifts the Tathāgata above the entire net.',
    nuanceAndEdgeCases:
      'Crucially, the last five views of the 62 are *diṭṭhadhammanibbānavāda* ("nibbāna here and now")—which sound superficially Buddhist, yet actually equate liberation with supreme sensual pleasure or with entering the four form/formless *jhānas* as ultimate eternal finality! Even meditative bliss can become view-entanglement (*diṭṭhigata*) if clung to as final self-fulfillment.',
    argueAndTeachPlaybook:
      'Use DN 1’s inclusion of *diṭṭhadhammanibbānavāda* (mistaking sensory pleasure or *jhāna* for final liberation) to show how penetrating the Buddha’s critique of spiritual materialism is.',
    linkedConceptIds: ['middle-way-ontology', 'avyakata-pragmatism', 'upadana-fourfold'],
    linkedSuiteIds: ['pre-buddhist-matrix', 'early-buddhist-praxis'],
    primarySource: 'DN 1 (Brahmajāla Sutta); DĀ 21',
    recallAnchor: '18 Past + 44 Future = 62 Views; All Rooted in Phassa → Vedanā → Taṇhā',
  },
  {
    id: 'pottapada-linguistic-convention',
    name: 'Poṭṭhapāda Sutta (DN 9): Worldly Conventions Without Reification',
    tier: 'Intermediate',
    subfield: 'avyakata-middle-way',
    definition:
      'The closing philosophy-of-language lesson in DN 9 (*Poṭṭhapāda Sutta*): after refuting three posited "acquisitions of a self" (gross material, mind-made, and formless) via the sequential milk → curds → butter → ghee simile (when one phase exists, the others do not coexist), the Buddha explains to Citta that terms like "self" and "person" are merely *loka-sāmaññā, loka-niruttiyo, loka-vohārā, loka-paññattiyo*—worldly designations used by the Tathāgata without reifying attachment (*aparāmasaṃ*).',
    intuitiveAnalogy:
      'Calling liquid cream "milk" today and calling it "butter" after churning tomorrow—useful kitchen labels that track real functional transformations without requiring an invisible eternal "Milk-Soul" hiding inside the churn.',
    mechanism:
      'In DN 9, Poṭṭhapāda asks whether perception (*saññā*) IS the self or something distinct; the Buddha rejects the question’s essentialist premise and analyzes how meditative absorptions arise and cease sequentially (*anupubbanirodha*), culminating in the cessation of perception and feeling. Later, when Citta worries that denying simultaneous self-acquisitions makes past/future karma incoherent, the dairy-transformation simile resolves the paradox effortlessly.',
    nuanceAndEdgeCases:
      'Look closely at the adverb *aparāmasaṃ* ("without misapprehending/clinging to"): this is the seed of the later Buddhist Two Truths distinction (*sammuti* vs. *paramattha*). In the Nikāyas, ordinary speech is never defective because it uses personal nouns; it becomes delusive only when speakers *parāmasati* (ontologically grasp) those nouns.',
    argueAndTeachPlaybook:
      'Teach DN 9’s dairy simile alongside SN 5.10’s chariot simile as early Buddhism’s clearest cure for the worry that *anattā* makes ordinary communication or temporal identity unintelligible.',
    linkedConceptIds: ['middle-way-ontology', 'bhara-sutta-puggala', 'vibhajjavada-analytical-method'],
    linkedSuiteIds: ['theravada-abhidhamma', 'nagarjuna-madhyamaka', 'analytic-buddhist-philosophy'],
    primarySource: 'DN 9 (Poṭṭhapāda Sutta); SN 5.10 (Vajirā Sutta)',
    recallAnchor: 'Milk → Curds → Butter → Ghee: Tathāgata Uses Worldly Labels Without Clinging (Aparāmasaṃ)',
  },
];
