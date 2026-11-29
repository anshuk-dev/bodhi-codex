import type {
  CrossConnection,
  KeyDistractor,
  RecurringPattern,
} from '../../../types/philosophy.ts';

export const addedPatterns: RecurringPattern[] = [
  {
    name: 'Royal Coronation Grammar Re-Engineered as Vajrābhiṣeka',
    subfield: 'paramita-to-mantranaya',
    mechanics:
      'Buddhist Tantras appropriate medieval Indian imperial coronation (*rājyābhiṣeka*) rituals—water sprinkling, crown, vajra-scepter, royal palace (*maṇḍala*)—and re-signify sovereignty as mastery over the five aggregates and non-dual *śūnyatā*.',
    canonicalExamples: [
      'Sarvatathāgatatattvasaṃgraha (STTS) royal consecration of Sarvārthasiddha',
      'Fourfold *Anuttarayoga* *abhiṣeka* sequence (Vase through Fourth)',
      'Abhayākaragupta’s *Vajrāvalī* consecration liturgies',
    ],
    recognitionCue:
      'Whenever empowerment deploys crowns, vases, thrones, and territory-command imagery, look for the interior shift from political lordship to *skandha* transformation.',
    teachingHook:
      'Vajrayāna did not borrow royal imagery to chase worldly kingdoms; it crowned the practitioner sovereign over their own mind-*maṇḍala*.',
    linkedConceptIds: ['vt-four-empowered-initiations', 'vt-stts-five-abhisambodhis'],
  },
  {
    name: 'Sūtra Biography Re-Narration in Akaniṣṭha',
    subfield: 'paramita-to-mantranaya',
    mechanics:
      'Rather than discarding Śākyamuni’s historical enlightenment under the Bodhi tree, *Yoga* and *Anuttarayoga* Tantras re-narrate Buddhahood as completed through inner *maṇḍala* consecration in *Akaniṣṭha*, positioning tantric praxis as the esoteric culmination of the Bodhisattva path.',
    canonicalExamples: [
      'STTS Ch. 1 (Sarvārthasiddha instructed by all Tathāgatas in the Five *Abhisaṃbodhis*)',
      'Guhyasamāja Ch. 1–2 cosmic assembly narratives',
      'Five Certainties of Tantric *Saṃbhogakāya*',
    ],
    recognitionCue:
      'Notice when a tantra pauses Śākyamuni’s asceticism to introduce cosmic Tathāgatas teaching *bodhicitta*-moon and *vajra* contemplation.',
    teachingHook:
      'History becomes contemplative psychology: Bodhgayā’s external tree turns into the inner central channel and moon-disc heart.',
    linkedConceptIds: ['vt-stts-five-abhisambodhis', 'vt-five-certaintys-sambhogakaya'],
  },
  {
    name: 'Graduated Intimacy Index of Desire-Integration',
    subfield: 'tantra-taxonomies',
    mechanics:
      'Indo-Tibetan fourfold taxonomy indexes increasing contemplative non-duality onto progressively intimate relational stances—looking (*Kriyā*), smiling (*Caryā*), holding hands (*Yoga*), and union (*Anuttarayoga*)—matching method intensity to practitioner capacity.',
    canonicalExamples: [
      'Atiśa’s *Bodhipathapradīpa* & Tibetan *rgyud sde bzhi* doxographies',
      'Tsongkhapa’s *Sngags rim chen mo* fourfold desire-transformation schema',
      'Kriyā lord–servant vs. Yoga peer–union liturgy',
    ],
    recognitionCue:
      'Look for the four sensory-relational steps used to defend why *Anuttarayoga* handles fiercer *rāga* than *Kriyā*.',
    teachingHook:
      'The four tantra classes are four safety-ratings on emotional voltage, not four competing religions.',
    linkedConceptIds: ['vt-fourfold-tantra-taxonomy', 'vt-kriya-carya-outer-tantras'],
  },
  {
    name: 'Asymmetrical Pedagogical Polarity (Upāya-Māyādeha vs. Prajñā-Clear Light)',
    subfield: 'tantra-taxonomies',
    mechanics:
      'Within *Anuttarayoga*, every text teaches both method and wisdom, yet Father (*Yogottara*) Tantras disproportionately elaborate *upāya*, *maṇḍala* structure, and the Illusory Body (*māyādeha*), while Mother (*Yoginī*) Tantras disproportionately elaborate *prajñā*, *caṇḍālī*, and Clear Light bliss.',
    canonicalExamples: [
      '*Guhyasamāja* & *Pañcakrama* emphasis on *māyādeha*',
      '*Cakrasaṃvara* & *Vajravārāhī* emphasis on *caṇḍālī* and *caturānanda*',
      '*Kālacakra* Non-Dual synthesis of *śūnyatābimba* and *akṣara-mahāsukha*',
    ],
    recognitionCue:
      'Ask which Completion-Stage pillar receives the lion’s share of technical chapters—Illusory Body engineering or inner-heat Bliss.',
    teachingHook:
      'Father vs. Mother names the *pedagogical focus* of the Completion Stage, never the gender of the deity or practitioner.',
    linkedConceptIds: ['vt-father-mother-nondual', 'vt-yogottara-vs-yogini'],
  },
  {
    name: 'Non-Emissionary Energetic Retention (Kṣara Refusal → Akṣara-Mahāsukha)',
    subfield: 'bliss-emptiness-yuganaddha',
    mechanics:
      'Across *Hevajra*, *Cakrasaṃvara*, and *Kālacakra*, transforming bliss into wisdom hinges strictly on arresting downward discharge (*kṣara*) so melted *bodhicitta* turns upward in *avadhūtī* as unchanging bliss (*akṣara-mahāsukha*) realizing emptiness.',
    canonicalExamples: [
      '*Vimalaprabhā* on *Kālacakra* Ch. 4–5 polemic against *kṣara* emission',
      '*Hevajra* II.iii Four Moments culminating in *vilakṣaṇa*',
      'Six Dharmas *gtum mo* ascending (*pratiloma*) stabilization',
    ],
    recognitionCue:
      'Whenever erotic or bliss imagery appears in canonical Tantra, check for the immediate non-emission (*akṣara*) and markless (*vilakṣaṇa*) boundary.',
    teachingHook:
      'If ordinary pleasure leaks energy outward (*kṣara*), tantric bliss locks energy inward (*a-kṣara*) to illuminate *śūnyatā*.',
    linkedConceptIds: ['vt-kalacakra-aksara-bliss', 'vt-four-joys-and-moments'],
  },
  {
    name: 'Four-Row Matrix Alignment (Cakra × Bliss × Moment × Kāya)',
    subfield: 'bliss-emptiness-yuganaddha',
    mechanics:
      '*Yoginī* Tantra scholasticism encodes entire contemplative paths inside fourfold homological grids aligning subtle anatomy (*cakras*), phenomenology (Four Blisses), micro-temporality (Four Moments), and buddhology (Four Kāyas).',
    canonicalExamples: [
      '*Hevajra Tantra* I.i & II.iii–iv four-cakra/four-bliss correlations',
      'Kāṇha’s *Yogaratnamālā* commentary unpacking *vicitra* through *vilakṣaṇa*',
      'Mapping *Nirmāṇa, Dharma, Saṃbhoga, Mahāsukha* bodies onto navel, heart, throat, crown',
    ],
    recognitionCue:
      'Spot tetradic tables pairing bodily loci with experiential joys and Buddha-bodies.',
    teachingHook:
      'A single somatic event—melted *bindu* traversing four centers—becomes a living commentary on buddhology.',
    linkedConceptIds: ['vt-four-kayas-four-blisses-map', 'vt-vajra-body-cakras'],
  },
  {
    name: 'Three-Body Existential Purification (Death–Bardo–Rebirth → Trikāya)',
    subfield: 'utpatti-sampanna-krama',
    mechanics:
      '*Utpatti-krama* liturgies intentionally mirror the phenomenology of dying, intermediate state (*bardo*), and taking rebirth—dissolving into emptiness (*Dharmakāya*), arising as seed-syllable/light (*Saṃbhogakāya*), and manifesting full deity form (*Nirmāṇakāya*) to purify habitual *saṃsāric* cycling.',
    canonicalExamples: [
      'Three-stage *sādhana* structure (*’chi ba chos sku*, *bar do longs sku*, *skye ba sprul sku*)',
      '*Guhyasamāja* Generation-Stage liturgy and Tsongkhapa’s *Sngags rim*',
      'Daily liturgy rehearsing *Pañcakrama* dissolution',
    ],
    recognitionCue:
      'Look for the three sequential liturgical transitions: emptiness dissolution → seed/moon luminosity → complete form in a *maṇḍala*.',
    teachingHook:
      'Every daily *sādhana* is a dry run for dying gracefully into *Dharmakāya* instead of drifting helplessly into *bardo*.',
    linkedConceptIds: ['vt-three-kayas-in-tantra', 'vt-deity-yoga'],
  },
  {
    name: 'Pinpoint Concentration Hinge (Gross Maṇḍala → Subtle Bindu → Completion)',
    subfield: 'utpatti-sampanna-krama',
    mechanics:
      'Generation Stage bridges imaginative visualization and physiological Completion Stage by compressing the entire vast *maṇḍala* into a mustard-seed-sized *bindu* (*sūkṣma utpatti-krama*) at the nose-tip or heart, naturally drawing winds centrally.',
    canonicalExamples: [
      '*Guhyasamāja* Ch. 6–12 subtle *vajra* drop meditation',
      'Āryadeva’s *Caryāmelāpakapradīpa* transition from gross to subtle *utpatti*',
      'Tsongkhapa’s two-tier division of *Sthūla* and *Sūkṣma* Generation Stage',
    ],
    recognitionCue:
      'Watch for instructions shrinking the entire deity palace into a tiny *bindu* to steady restless *prāṇa*.',
    teachingHook:
      'First paint the whole mural (*sthūla*); then focus the whole projector onto a single pinprick (*sūkṣma*) until conceptual winds quiet.',
    linkedConceptIds: ['vt-subtle-vs-gross-utpatti', 'vt-panchakrama-overview'],
  },
  {
    name: 'Reverse-Order Subtle Emergence (Clear Light → Ālokopalabdhi → Māyādeha)',
    subfield: 'utpatti-sampanna-krama',
    mechanics:
      'Whereas the eightfold dissolution strips coarse elements down into Clear Light, *Pañcakrama* Stage 3 reverses the ladder (*pratiloma* emergence: *āloka-opalabdhi → ālokābhāsa → āloka*) to weave the very subtle five-colored wind into a luminous *māyādeha* rather than gross flesh.',
    canonicalExamples: [
      'Ārya Nāgārjuna’s *Pañcakrama* Ch. 3 (*Svādhiṣṭhānakrama*)',
      'Transition from Impure Illusory Body to Stage 4 Meaning Clear Light and Stage 5 *Yuganaddha*',
      'Six Dharmas Illusory Body (*sgyu lus*) post-Clear-Light emergence',
    ],
    recognitionCue:
      'Notice the *reverse* traversal of the Three Lights (*black → red → white*) after Clear Light rather than before it.',
    teachingHook:
      'Dissolving in is how you realize *Dharmakāya* emptiness; emerging in reverse out of subtle wind is how you forge *Rūpakāya* form.',
    linkedConceptIds: ['vt-mayadeha-illusory-body', 'vt-rainbow-body-and-yuganaddha'],
  },
  {
    name: 'Biological Threshold Homology (Death, Deep Sleep, Fainting, Climax)',
    subfield: 'subtle-body-six-dharmas',
    mechanics:
      '*Anuttarayoga* anchors its subtle-body claims in universal human physiology: four ordinary moments naturally compress winds toward the heart, giving untrained beings fleeting blackouts while giving trained yogins contemplative entryways into Clear Light and Dream Yoga.',
    canonicalExamples: [
      '*Pañcakrama* Ch. 2 eightfold dissolution mapped onto death and sleep',
      'Six Dharmas of Nāropa integrating Dream Yoga (*rmi lam*) and *Bardo*',
      'Explanation of why ordinary climax briefly touches *avadhūtī* before scattering',
    ],
    recognitionCue:
      'When sleep, dying, sneezing/fainting, and orgasm are grouped together as natural *prāṇa*-convergence moments.',
    teachingHook:
      'You already experience the subtle dissolution every night as you fall asleep—you just normally black out right before Clear Light.',
    linkedConceptIds: ['vt-three-lights-and-death-parallel', 'vt-dream-and-bardo-yogas'],
  },
  {
    name: 'Somatic Piloting via Breath–Syllable Synchronization (Vajrajāpa)',
    subfield: 'subtle-body-six-dharmas',
    mechanics:
      'By mapping inhalation (*oṃ*), retention (*āḥ*), and exhalation (*hūṃ*) onto involuntary breathing (21,600 breaths/day), Completion Stage converts biological respiration into non-verbal *mantra* steering *prāṇa* into *avadhūtī*.',
    canonicalExamples: [
      '*Pañcakrama* Ch. 1 (*Vajrajāpakrama* / Speech Isolation)',
      '*Kālacakra* 21,600 daily breaths mapped to 21,600 drops and solar/lunar cycles',
      '*Guhyasamāja* Ch. 18 *oṃ āḥ hūṃ* subtle breath yoga',
    ],
    recognitionCue:
      'Look for the number 21,600 or the triad *oṃ–āḥ–hūṃ* attached directly to inhalation, holding, and exhalation.',
    teachingHook:
      'Instead of repeating mantras with your lips for twenty minutes, *Vajrajāpa* turns every breath of your life into silent yoga.',
    linkedConceptIds: ['vt-bija-mantra-nada', 'vt-kalacakra-aksara-bliss'],
  },
  {
    name: 'Dual-Wing Lineage Synthesis (Siddha Spontaneity × Nālandā Exegesis)',
    subfield: 'mahasiddha-sahajayana',
    mechanics:
      'Despite anti-scholastic *dohā* satire, key Indian *Mahāsiddhas* (Nāropa, Maitrīpa, Ratnākaraśānti, Kāṇha) fused Nālandā/Vikramaśīla philosophical precision with direct uncontrived *sahaja* pointing-out, bequeathing both *Sūtra-Mahāmudrā* and *Tantric Six Dharmas* streams.',
    canonicalExamples: [
      'Nāropa serving as Nālandā northern gatekeeper *and* authoring *Sekoddeśaṭīkā* after serving Tilopa',
      'Maitrīpa writing both *Tattvaratnāvalī* doxography and *Amanasikārādhāra*',
      'Marpa and Gampopa uniting Kadampa ethics, *Mahāmudrā*, and *Nā ro chos drug*',
    ],
    recognitionCue:
      'Notice how fierce anti-book rhetoric coexists in the very same author with meticulous Sanskrit *pañjikā* scholarship.',
    teachingHook:
      'The *siddhas* attacked *clinging to books as substitutes for insight*, not philosophical rigor itself.',
    linkedConceptIds: ['vt-naropa-dakini-story', 'vt-mahasiddha-anti-scholasticism'],
  },
  {
    name: 'Vernacular Double-Coding (Outcaste & Artisanal Tropes as Avadhūtī Yoga)',
    subfield: 'mahasiddha-sahajayana',
    mechanics:
      'Apabhraṃśa *dohās* and Old Bengali *caryāgīti* songs simultaneously enact socio-ritual anti-caste subversion (honoring *ḍombīs*, *śabarīs*, cobblers, arrow-makers) and technical subtle-body pedagogy decoded in commentaries like Munidatta’s.',
    canonicalExamples: [
      'Kāṇha’s *Ḍombī* songs in *Caryāgītikoṣa* (#10, #18)',
      'Śabaripa’s mountain *Śabarī* song (#28) and Saraha the arrow-maker’s *Dohākoṣa*',
      'Lakṣmīṅkarā’s *Advayasiddhi* rejecting caste/idol purity while honoring women',
    ],
    recognitionCue:
      'Whenever an everyday artisan or marginalized caste figure appears in a tantric song, read on two planes: anti-caste ethics and *avadhūtī* physiology.',
    teachingHook:
      'The *Ḍombī* outside city walls is both a rebuke to Brahmanical untouchability and a cipher for the non-dual central channel.',
    linkedConceptIds: ['vt-caryagiti-semiotics', 'vt-doha-apabhramsa-poetics'],
  },
  {
    name: 'Concentric Ethical Containment (Tri-Saṃvara Harmony)',
    subfield: 'sandhabhasa-hermeneutics-ethics',
    mechanics:
      'Indo-Tibetan masters (*Atiśa*, *Sakya Paṇḍita*, *Tsongkhapa*) neutralize antinomian abuse by nesting *Prātimokṣa* non-harm, *Bodhisattva* altruism, and *Vajrayāna Samaya* pure perception as mutually supporting vows inside one continuum.',
    canonicalExamples: [
      'Atiśa’s *Bodhipathapradīpa* prohibiting literal *guhya/prajñājñāna* consort acts for ordained monks',
      'Sakya Paṇḍita’s *Sdom gsum rab dbye* (Distinguishing the Three Vows)',
      'Fourteen *mūlāpatti* root downfalls protecting guru, *vajra* siblings, own body, and women',
    ],
    recognitionCue:
      'Check how an author resolves tension between monastic celibacy/non-harm and fierce *Anuttarayoga* imagery.',
    teachingHook:
      'Tantric *samaya* is the *highest* floor of an ethical building—never a wrecking ball against the *Prātimokṣa* and *Bodhisattva* floors beneath it.',
    linkedConceptIds: ['vt-three-vows-samaya', 'vt-vajrasattva-purification'],
  },
  {
    name: 'Fourfold Exegetical Stratification (Akṣara → Samasta → Garbha → Kolika)',
    subfield: 'sandhabhasa-hermeneutics-ethics',
    mechanics:
      'Rather than flattening cryptic verses into vague allegory, *Pradīpoddyotana* preserves four concentric interpretive tiers—lexical grammar (*akṣara*), shared path (*samasta*), subtle-body Three Lights/winds (*garbha*), and ultimate *Yuganaddha* (*kolika*)—governed by the *ṣaṭkoṭi* grid.',
    canonicalExamples: [
      'Candrakīrti’s *Pradīpoddyotana* on *Guhyasamāja* Ch. 18',
      'Decoding "kill mother and father" across *Dhammapada* 294 and *Guhyasamāja* subtle-wind levels',
      '*Hevajra* II.iii internal *sandhābhāṣā* glossary',
    ],
    recognitionCue:
      'When a commentary refuses to choose a single flat meaning and instead unpacks lexical, general, subtle-body, and ultimate layers.',
    teachingHook:
      'True tantric exegesis is four-dimensional: even when the literal layer is flagged *na-yathāruta*, the subtle-body and ultimate layers follow strict rules.',
    linkedConceptIds: ['vt-four-modes-exegesis', 'vt-six-parameters-satkoti'],
  },
  {
    name: 'Pre-Initiation Vetting vs. Post-Initiation Pure Vision',
    subfield: 'sandhabhasa-hermeneutics-ethics',
    mechanics:
      'Classical *samaya* literature divides the guru–disciple relation into two sharp phases: relentless critical scrutiny of the teacher’s ethics and wisdom *before* empowerment (*brtag pa*), followed by pure vision and respectful dharma-discernment *after* empowerment—explicitly preserving the duty to decline unethical commands.',
    canonicalExamples: [
      '*Gurupañcāśikā* and Tsongkhapa’s *Fifty Stanzas* commentary',
      'Atiśa’s *Bodhipathapradīpa* teacher–disciple qualifications',
      '*Vimalaprabhā* instructions on distancing from teachers who break *śīla* and *bodhicitta*',
    ],
    recognitionCue:
      'Whenever *guru yoga* is discussed, check whether the source separates pre-*abhiṣeka* examination from post-*abhiṣeka* practice.',
    teachingHook:
      'Pure vision is never blind obedience: the canon commands you to vet the pilot thoroughly *before* boarding the plane.',
    linkedConceptIds: ['vt-abhinna-guru-yoga', 'vt-three-vows-samaya'],
  },
];

export const addedCrossConnections: CrossConnection[] = [
  {
    targetSuiteId: 'pre-buddhist-matrix',
    targetSuiteTitle: 'The Pre-Buddhist Indian Matrix',
    bridgeConcept: 'Vedic Homa, Royal Abhiṣeka & Upaniṣadic Prāṇa Re-Engineered',
    structuralParallel:
      'Vajrayāna absorbs pan-Indian ritual idioms—fire offerings (*homa*), royal consecration (*abhiṣeka*), sixfold yoga limbs (*ṣaḍaṅgayoga* echoing *Maitrī Upaniṣad*), and *prāṇa–nāḍī* physiology—into a comprehensive soteriological technology.',
    keyContrast:
      'Whereas Vedic *Mīmāṃsā* posits eternal Sanskrit phonemes (*śabda-nityatā*) and Upaniṣadic/Śaiva yoga seeks union with permanent *Ātman–Brahman*, Buddhist Tantra grounds *A-kāra* mantras and *caṇḍālī* in *ādyanutpāda* (non-arising emptiness) and *anātman*.',
    teachingBridge:
      'Show students how *Vairocanābhisaṃbodhi* and *Kālacakra* speak medieval India’s shared ritual language while inverting its *Ātman* metaphysics.',
  },
  {
    targetSuiteId: 'buddhavacana-nikayas',
    targetSuiteTitle: 'Early Buddhism, Buddhavacana & the Nikāyas',
    bridgeConcept: 'Five Skandhas Consecration & Dhammapada Metaphor Precedents',
    structuralParallel:
      'Early *buddhānusmṛti* (recollection of the Buddha) foreshadows deity-yoga, and *Dhammapada* v. 294 ("having slain mother and father [craving and ignorance]...") provides a canonical Pāli precedent for *sandhābhāṣā* shocking metaphor.',
    keyContrast:
      'Where the Nikāyas analyze the five *upādānakkhandha* as *dukkha* to cultivate disenchantment (*nibbidā*), *Guhyasamāja* consecrates the non-clinging aggregates as the Five Tathāgatas (*buddhakula*).',
    teachingBridge:
      'Put *Dhammapada* 294 side by side with *Guhyasamāja* to prove figurative "parent-slaying" is a pan-Buddhist poetic device, not a tantric aberration.',
  },
  {
    targetSuiteId: 'early-buddhist-praxis',
    targetSuiteTitle: 'Early Buddhist Praxis: Sīla, Samādhi & Paññā',
    bridgeConcept: 'Four Brahmavihāras in the Maṇḍala & Śamatha–Vipaśyanā in Mahāmudrā',
    structuralParallel:
      'The four gateways of a tantric *maṇḍala* encode the Four Immeasurables (*brahmavihāra*) and 37 Factors of Awakening, while Kagyü *Mahāmudrā*’s first two yogas (*rtse gcig* and *spros bral*) directly continue *śamatha* and *vipaśyanā*.',
    keyContrast:
      'Early praxis relies on *anupubbikathā* gradual renunciation and extinguishing *rāga* at the root, whereas *Anuttarayoga* takes *rāga*’s energetic charge into *avadhūtī* via *mahāsukha–śūnyatā*.',
    teachingBridge:
      'Demonstrate that Vajrayāna does not discard the 37 *bodhipākṣika dharmas*; it builds them right into the palace architecture of *utpatti-krama*.',
  },
  {
    targetSuiteId: 'prajnaparamita-mahayana',
    targetSuiteTitle: 'Prajñāpāramitā, Bodhisattva Ideal & Mahāyāna Turn',
    bridgeConcept: 'Bodhicitta, Upāya, and Engineering the Trikāya',
    structuralParallel:
      '*Vairocanābhisaṃbodhi* defines omniscience directly through *bodhicitta*, *mahākaruṇā*, and *upāya*, while *Anuttarayoga* inherits the *Prajñāpāramitā* *Trikāya* buddhology and *māyopama* ("illusion-like") world-view.',
    keyContrast:
      '*Pāramitāyāna* (*hetuyāna*) cultivates the causes of *Dharmakāya* and *Rūpakāya* over three incalculable eons; *Mantranaya* (*phalayāna*) furnishes a concrete subtle-body mechanism (*prabhāsvara* + *māyādeha*) to forge both bodies in one lifetime.',
    teachingBridge:
      'Explain *Yuganaddha* as the tantric solution to *Prajñāpāramitā*’s central paradox: how wisdom-emptiness and compassionate form unite without alternation.',
  },
  {
    targetSuiteId: 'tathagatagarbha-synthesis',
    targetSuiteTitle: 'Tathāgatagarbha & Buddha-Nature Synthesis',
    bridgeConcept: 'Luminous Mind (Prakṛtiprabhāsvara-citta) & Clear Light',
    structuralParallel:
      'The *Tathāgatagarbha* thesis that mind is innately luminous (*prakṛtiprabhāsvara*) and defilements are merely adventitious (*āgantuka*) becomes the experiential engine of *prabhāsvara* (Clear Light), *Guhyagarbha* primordial purity, and *Sūtra-Mahāmudrā*.',
    keyContrast:
      'While *Tathāgatagarbha* sūtras and *Uttaratantra* articulate innate buddhahood largely doctrinally and devotionally, *Anuttarayoga* operationalizes it physiologically inside the heart’s Indestructible Drop and the 8-stage dissolution.',
    teachingBridge:
      'Show how Dakpo Kagyü defenders of *Sūtra-Mahāmudrā* explicitly paired Maitrīpa’s *Amanasikārādhāra* with Maitreya’s *Ratnagotravibhāga* (*Uttaratantra*).',
  },
  {
    targetSuiteId: 'pramana-epistemology',
    targetSuiteTitle: 'Dignāga–Dharmakīrti Pramāṇa Epistemology',
    bridgeConcept: 'Svasaṃvedana & Non-Conceptual Perception in Tantric Exegesis',
    structuralParallel:
      'Vikramaśīla tantric masters (especially Ratnākaraśānti in *Muktāvalī*) deploy Dharmakīrti’s reflexive self-awareness (*svasaṃvedana*) and yogic direct perception (*yogipratyakṣa*) to explain how non-dual *mahāsukha* knows itself without subject–object bifurcation.',
    keyContrast:
      'Madhyamaka-leaning tantric masters (Candrakīrti’s *Pradīpoddyotana* tradition and later Gelug Prāsaṅgikas) reject *svasaṃvedana* as subtle foundationalism, grounding Clear Light strictly in emptiness (*niḥsvabhāvatā*).',
    teachingBridge:
      'Trace how Dharmakīrti’s epistemology entered 11th-century *Hevajra* commentaries—proving Indian *siddha* commentators were rigorous *pramāṇa* logicians.',
  },
  {
    targetSuiteId: 'chinese-buddhist-schools',
    targetSuiteTitle: 'Chinese Buddhism: Tiantai, Huayan, Pure Land & Zhenyan',
    bridgeConcept: 'Zhenyan / Two-Maṇḍala Synthesis & ’Pho ba–Pure Land Parallels',
    structuralParallel:
      'Tang *Zhenyan* (Śubhākarasiṃha, Vajrabodhi, Amoghavajra) and Japanese *Shingon* preserve the 7th-century Indian *Garbhadhātu* (*Vairocanābhisaṃbodhi*) + *Vajradhātu* (*STTS*) synthesis, while Tibetan *’pho ba* shares *Sukhāvatī* Pure Land rebirth aspirations.',
    keyContrast:
      'East Asian *Zhenyan*/*Shingon* largely stabilized around *Caryā* and *Yoga* Tantras without adopting Indian *Yoginī* sexual/charnel-ground yogas, whereas Indo-Tibetan traditions elevated *Anuttarayoga* (*Guhyasamāja–Kālacakra*) to the apex.',
    teachingBridge:
      'Compare Huayan’s interpenetrating *Dharmadhātu* with *Vairocanābhisaṃbodhi*’s *Garbhadhātu* *maṇḍala* to illuminate why Tang China welcomed early Tantra so eagerly.',
  },
  {
    targetSuiteId: 'tibetan-scholasticism',
    targetSuiteTitle: 'Tibetan Scholasticism: Rangtong, Shentong, Dzogchen & Lamrim',
    bridgeConcept: 'Systematization of Anuttarayoga, Three Vows & Mahāmudrā Debates',
    structuralParallel:
      'Tibetan scholasticism preserves the entire Indian *Anuttarayoga* corpus in translation and formalizes its internal architecture: Atiśa’s *Bodhipathapradīpa*, Sakya’s *Lam ’bras* & *Sdom gsum*, Kagyü’s *Mahāmudrā* + Six Dharmas, Gelug’s *Sngags rim chen mo*, and Nyingma’s *Guhyagarbha* / *Dzogchen*.',
    keyContrast:
      'Tibetan schools diverge sharply on classifying *Hevajra* (Non-Dual vs. Mother), whether *Sūtra-Mahāmudrā* stands without *abhiṣeka* (Gampopa vs. Sakya Paṇḍita), and whether *prabhāsvara* supports a *Rangtong* or *Shentong* reading.',
    teachingBridge:
      'Use *vajrayana-tantra* as the Indian root of every major Tibetan scholastic debate covered in Suite 17.',
  },
  {
    targetSuiteId: 'ambedkar-navayana-liberation',
    targetSuiteTitle: 'Ambedkar, Navayāna & Anti-Caste Buddhist Liberation',
    bridgeConcept: 'Anti-Caste Subversion from Medieval Siddhas to Modern Navayāna',
    structuralParallel:
      'Both medieval *Mahāsiddhas* (Saraha, Kāṇha, Lakṣmīṅkarā, *gaṇacakra* feasts) and modern Navayāna sharply repudiate Brahmanical *varṇa* purity/pollution taboos, priestly monopoly over Sanskrit ritual, and hereditary hierarchy.',
    keyContrast:
      '*Mahāsiddhas* attacked caste through esoteric *sandhābhāṣā*, *ḍombī* symbolism, and nocturnal *gaṇacakra* inversions aimed at non-dual *sahaja*, whereas Ambedkar articulated a secular, constitutional, and socio-political Buddhism skeptical of esoteric ritualism.',
    teachingBridge:
      'Comparing Saraha’s *Dohākoṣa* with Ambedkar’s critique of *chaturvarṇa* highlights both the deep anti-caste continuity in Indian Buddhism and the sharp methodological shift to modern civic rationalism.',
  },
];

export const addedDistractors: KeyDistractor[] = [
  {
    id: 'vt-dist-vairochana-yoga-class',
    trapName: 'Misclassifying Vairocanābhisaṃbodhi as Yoga or Anuttarayoga Tantra',
    subfield: 'tantra-taxonomies',
    severity: 'Subtle',
    confusedPair: 'Caryā Tantra (*Vairocanābhisaṃbodhi*) vs. Yoga Tantra (*STTS*) / Anuttarayoga',
    whySmartLearnersFallForIt:
      'Because *Vairocanābhisaṃbodhi* employs elaborate *maṇḍala* visualization and pairs directly with *STTS* in East Asian Shingon’s "Two Maṇḍalas," learners assume both belong to *Yoga* Tantra or *Anuttarayoga*.',
    exactDistinction:
      'In standard Indo-Tibetan fourfold taxonomy, *Vairocanābhisaṃbodhi* is the paradigm *Caryā* Tantra (balancing external ritual purity equally with internal yoga), whereas *STTS* is the root *Yoga* Tantra (predominance of internal union via the Five *Abhisaṃbodhis*). Neither contains *Anuttarayoga* *bindu–caṇḍālī* yogas.',
    primarySourceDisproof:
      'Buddhaguhya’s *Tantrārthāvatāra* and Atiśa/Tsongkhapa *rgyud sde bzhi* classifications explicitly assign *Vairocanābhisaṃbodhi* to *Caryā* (*Ubhaya*) and *STTS* to *Yoga*.',
    quickDiagnosticTest:
      'Check the outer-vs.-inner ratio and *abhiṣeka* set: balanced outer/inner + no Secret/Wisdom *abhiṣeka* = *Caryā*.',
    argueToExposeIt:
      'Remind students that *maṇḍalas* and mantras exist across all four tantra classes—they never by themselves prove *Yoga* or *Anuttarayoga* status.',
  },
  {
    id: 'vt-dist-father-mother-biology',
    trapName: 'Gendered Biology Reading of Father vs. Mother Tantras',
    subfield: 'tantra-taxonomies',
    severity: 'Classic',
    confusedPair: 'Completion-Stage Pedagogical Emphasis (*Upāya* vs. *Prajñā*) vs. Biological Gender Exclusivity',
    whySmartLearnersFallForIt:
      'The English labels "Father" (*pha rgyud*) and "Mother" (*ma rgyud*) suggest scriptures segregated by the gender of the practitioner or the central deity.',
    exactDistinction:
      'Both Father and Mother Tantras feature male and female deities (*yab-yum*) and initiates of all genders. *Cakrasaṃvara* has male Heruka at center yet is the paradigm *Mother* Tantra because its Completion Stage emphasizes *prajñā*, *caṇḍālī*, and Clear Light bliss, whereas Father Tantras (*Guhyasamāja*) emphasize *upāya* and the Illusory Body (*māyādeha*).',
    primarySourceDisproof:
      'Tsongkhapa’s *Sngags rim chen mo* and Sakya *Lam ’bras* commentaries define Father vs. Mother strictly by Completion-Stage emphasis (*māyādeha* vs. *mahāsukha–prabhāsvara*).',
    quickDiagnosticTest:
      'Does *Cakrasaṃvara* have a male central deity? Yes—yet it is classified as *Mother* Tantra, disproving the biological-gender rule instantly.',
    argueToExposeIt:
      'Point out *Vajrabhairava* (fierce male Father Tantra) vs. *Cakrasaṃvara* (fierce male Mother Tantra) to demolish the gender-label myth.',
  },
  {
    id: 'vt-dist-hevajra-single-school',
    trapName: 'Monolithic Classification of Hevajra Across Tibetan Schools',
    subfield: 'tantra-taxonomies',
    severity: 'Subtle',
    confusedPair: 'School-Specific Doxography (Sakya Non-Dual vs. Gelug Mother) vs. Universal Consensus',
    whySmartLearnersFallForIt:
      'Textbooks often present one clean three-column table (Father = *Guhyasamāja*, Mother = *Cakrasaṃvara*, Non-Dual = *Kālacakra*) as if all Tibetan lineages agreed.',
    exactDistinction:
      'Sakya masters (following Indian commentators and *Hevajra*’s explicit balance of *upāya* and *prajñā*) classify *Hevajra* as a Non-Dual (*gnyis med*) Tantra, whereas Gelug exegetes (like Tsongkhapa) classify *Hevajra* alongside *Cakrasaṃvara* as a Mother (*Yoginī*) Tantra, reserving Non-Dual primarily for *Kālacakra* (or *Mañjuśrīnāmasaṃgīti*).',
    primarySourceDisproof:
      'Compare Sakya *Lam ’bras* / Gorampa’s tantra classifications with Tsongkhapa’s *Sngags rim chen mo*.',
    quickDiagnosticTest:
      'Check whose lineage is classifying *Hevajra*: Sakya emphasizes Non-Dual (*advaya*); Gelug groups it under Mother Tantra.',
    argueToExposeIt:
      'Ask: "Why did Sakya and Gelug diverge on *Hevajra*?" Because *Hevajra* teaches both *mahāsukha* (Mother hallmark) and explicit non-dual *yuganaddha* synthesis.',
  },
  {
    id: 'vt-dist-saiva-reductionism',
    trapName: 'Crypto-Śaivism Reductionism in Yoginī Tantra History',
    subfield: 'paramita-to-mantranaya',
    severity: 'Lethal',
    confusedPair: 'Shared Medieval Ritual/Iconographic Grammar vs. Shared Śaiva Ontology',
    whySmartLearnersFallForIt:
      'Reading Alexis Sanderson’s discoveries of verbatim parallels between *Cakrasaṃvara*/*Abhidhānottara* and Śaiva *Vidyāpīṭha* texts, learners conclude Buddhist *Yoginī* Tantra is merely disguised Hinduism.',
    exactDistinction:
      'While Buddhist redactors demonstrably adapted charnel-ground motifs, skull-ornaments, and *pīṭha* lists from the shared medieval Indian *kāpālika* environment, they systematically excised *Śiva–Śakti* substance-theism and *ātman* metaphysics—substituting *śūnyatā*, *anātman*, *pratītyasamutpāda*, and universal *bodhicitta*.',
    primarySourceDisproof:
      'Sanderson (2009) himself emphasizes Buddhist doctrinal transformation alongside textual borrowing; *Cakrasaṃvara* Ch. 1–2 explicitly grounds its *maṇḍala* in *śūnyatā* and *bodhicitta*.',
    quickDiagnosticTest:
      'Compare the soteriological core: does the text retain an eternal creator *Śiva* or permanent *ātman*? If it negates both via *śūnyatā*, it is genuinely Buddhist.',
    argueToExposeIt:
      'Early Buddhism also adopted Vedic terms (*brāhmaṇa, karma, dharma*) and inverted their metaphysics; *Yoginī* Tantra repeated that classic Buddhist strategy in medieval syntax.',
  },
  {
    id: 'vt-dist-mimamsa-mantra',
    trapName: 'Mīmāṃsā Eternal-Sound Misreading of Buddhist Mantra',
    subfield: 'paramita-to-mantranaya',
    severity: 'Subtle',
    confusedPair: 'Buddhist *A-kāra* Emptiness Mantra Theory vs. Brahmanical *Śabda-nityatā*',
    whySmartLearnersFallForIt:
      'Seeing seed-syllables (*bīja*) like *oṃ*, *āḥ*, *hūṃ*, and *a* treated as potent cosmic condensations, readers import Vedic *Mīmāṃsā* ideas of eternal, uncreated Sanskrit phonemes.',
    exactDistinction:
      'In *Vairocanābhisaṃbodhi* and *STTS*, *mantra* derives its efficacy *not* from intrinsic eternal sound-substances (*svabhāva*), but from dependent co-arising, the awakened vows (*praṇidhāna*) of Buddhas, and the syllable *A* symbolizing *ādyanutpāda*—the primordial non-arising (emptiness) of all phenomena.',
    primarySourceDisproof:
      '*Vairocanābhisaṃbodhi* Ch. 2 & 6 explicitly gloss *A* as *ādyanutpāda* ("non-arising from the beginning"), directly contradicting *Mīmāṃsā* sound-eternalism.',
    quickDiagnosticTest:
      'Ask: "Are tantric phonemes *svabhāva*-existent eternal entities?" In Buddhist Tantra, the answer is always no—sounds too are empty.',
    argueToExposeIt:
      'Point out that *Vajrayāna* allows vernacular and Tibetan/Sino-Japanese phonetic realizations precisely because phonemes are empty conventional vehicles, not magical Brahmanical absolutes.',
  },
  {
    id: 'vt-dist-ratnakara-madhyamaka-blur',
    trapName: 'Collapsing Ratnākaraśānti’s Nirākāra Yogācāra into Prāsaṅgika',
    subfield: 'paramita-to-mantranaya',
    severity: 'Lethal',
    confusedPair: 'Ratnākaraśānti’s *Alīkākāra/Nirākāra* Luminosity (*Prakāśamātra*) vs. Candrakīrti’s *Niḥsvabhāvatā*',
    whySmartLearnersFallForIt:
      'Because both Ratnākaraśānti and Madhyamaka tantric masters comment reverently on *Hevajra* and reject dualistic *grāhya–grāhaka* appearances, learners lump all 11th-century Indian Tāntrikas into one "Madhyamaka" camp.',
    exactDistinction:
      'Ratnākaraśānti (*Muktāvalī*, *Prajñāpāramitopadeśa*) explicitly defends *Alīkākāra* ("false-aspect") Yogācāra: phenomenal appearances (*ākāra*) are illusory fabrications, whereas non-dual, aspectless self-luminous awareness (*prakāśamātra* / *svasaṃvedana*) is ultimately real (*pariniṣpanna*). Madhyamaka masters (*Maitrīpa*, *Pradīpoddyotana*) deny intrinsic ultimate existence even to luminosity.',
    primarySourceDisproof:
      'Ratnākaraśānti’s *Muktāvalī* on *Hevajra* and *Bhramahara* explicitly polemicize against both *Sākāra* Yogācāra (Jñānaśrīmitra) and unqualified *niḥsvabhāva* Madhyamaka.',
    quickDiagnosticTest:
      'Check whether non-dual *prakāśa* (luminosity) and *svasaṃvedana* are affirmed as *ultimately* real; if yes, you are reading Ratnākaraśānti’s *Nirākāra* Yogācāra, not Candrakīrti.',
    argueToExposeIt:
      'Highlight that Tibet’s *Rangtong–Shentong* debate directly inherits this 11th-century Vikramaśīla split between Madhyamaka emptiness and *Nirākāra* luminous reality.',
  },
  {
    id: 'vt-dist-exemplar-meaning-cl',
    trapName: 'Mistaking Exemplar Clear Light (Dṛṣṭānta) for Liberating Meaning Clear Light (Artha)',
    subfield: 'subtle-body-six-dharmas',
    severity: 'Lethal',
    confusedPair: 'Exemplar Clear Light (*Dpe’i ’od gsal*) vs. Meaning Clear Light (*Don gyi ’od gsal*)',
    whySmartLearnersFallForIt:
      'Both involve dissolving the 80 *prakṛtis* and Three Lights into a breathtaking, concept-free, luminous subtle consciousness at the heart.',
    exactDistinction:
      'In *Pañcakrama* Stage 2 (Mind Isolation), gathering winds produces *Exemplar Clear Light*—an ultra-subtle luminous calm that *resembles* ultimate truth yet has not severed innate *avidyā* through direct non-conceptual *śūnyatā* cognition. Only *Meaning Clear Light* (Stage 4 *Abhisaṃbodhi*, Path of Seeing) unites that ultra-subtle mind directly with *śūnyatā* realization to eradicate obscurations.',
    primarySourceDisproof:
      'Ārya Nāgārjuna’s *Pañcakrama* Ch. 2 & 4 and Tsongkhapa’s *Rim lnga gsal sgron* place *māyādeha* (Stage 3) *between* Exemplar Clear Light (Stage 2) and Meaning Clear Light (Stage 4).',
    quickDiagnosticTest:
      'Does the luminous absorption eliminate subtle cognitive obscurations (*jñeyāvaraṇa*) via direct emptiness insight, or merely quiet coarse winds temporarily? Only the former is *Artha Prabhāsvara*.',
    argueToExposeIt:
      'Ask: "If Exemplar Clear Light already realized ultimate emptiness directly, why would ordinary beings—who touch natural Clear Light at every death—still get reborn in *saṃsāra*?"',
  },
  {
    id: 'vt-dist-impure-pure-mayadeha',
    trapName: 'Conflating Impure Illusory Body (Aśuddha-Māyādeha) with Final Yuganaddha',
    subfield: 'utpatti-sampanna-krama',
    severity: 'Subtle',
    confusedPair: 'Stage 3 Impure Illusory Body vs. Stage 5 Pure Illusory Body / *Yuganaddha*',
    whySmartLearnersFallForIt:
      'Achieving an ethereal rainbow-like deity body woven from subtle winds (*māyādeha*) sounds like full *Saṃbhogakāya* Buddhahood.',
    exactDistinction:
      'In *Pañcakrama*, the Stage 3 *Svādhiṣṭhāna* Illusory Body (*aśuddha-māyādeha*) arises out of Exemplar Clear Light *before* innate ignorance and cognitive obscurations are severed; only after re-dissolving into Stage 4 Meaning Clear Light does the yogin emerge as the *Pure* Illusory Body (*śuddha-māyādeha*) united forever in Stage 5 *Yuganaddha*.',
    primarySourceDisproof:
      '*Pañcakrama* Ch. 3–5 & *Caryāmelāpakapradīpa* distinguish *aśuddha* (pre-Path of Seeing) from *śuddha* (post-Path of Seeing/Meditation) illusory bodies.',
    quickDiagnosticTest:
      'Has the practitioner passed through Stage 4 Ultimate Meaning Clear Light yet? If not, the rainbow wind-body is still *aśuddha-māyādeha*.',
    argueToExposeIt:
      'Notice the pedagogical genius: *māyādeha* shows that even supernatural subtle-body attainments remain incomplete until purified by direct emptiness wisdom.',
  },
  {
    id: 'vt-dist-skipping-utpatti',
    trapName: 'Premature Completionism: Skipping Utpatti-krama as "Mere Fabrication"',
    subfield: 'utpatti-sampanna-krama',
    severity: 'Subtle',
    confusedPair: 'Acknowledging *Utpatti-krama* as Constructed (*Kṛtrima*) vs. Treating It as Disposable',
    whySmartLearnersFallForIt:
      'Since Completion Stage (*saṃpanna-krama*) seeks uncontrived Clear Light and mocks artificial fabrication (*kṛtrima*), impatient students try to skip Generation Stage altogether.',
    exactDistinction:
      '*Guhyasamāja* and Tibetan *Ngags rim* masters compare *utpatti-krama* to scaffolding or a flight simulator: although conceptually constructed, it builds the single-pointed subtle-drop stability (*sūkṣma-yoga*) and *saṃsāra*-countering divine pride required so winds can enter *avadhūtī* safely in Completion Stage.',
    primarySourceDisproof:
      'Tsongkhapa’s *Sngags rim chen mo* & *Guhyasamāja* Ch. 6–12 insist *utpatti-krama* is the ripening cause (*smin byed*) for *saṃpanna-krama*—except for rare adepts ripened in past lives.',
    quickDiagnosticTest:
      'Can the practitioner hold single-pointed awareness on a subtle *bindu* without *laya* (dullness) or *auddhatya* (agitation)? If not, abandoning *utpatti-krama* leaves them ungrounded.',
    argueToExposeIt:
      'A ladder is "mere wood" compared to the roof, yet throwing away the ladder while standing on the ground doesn’t teleport you onto the roof.',
  },
  {
    id: 'vt-dist-samayasattva-external',
    trapName: 'Reading Jñānasattva Descent as Spirit Possession',
    subfield: 'utpatti-sampanna-krama',
    severity: 'Classic',
    confusedPair: 'Non-Dual Dissolution (*Jaḥ Hūṃ Baṃ Hoḥ*) vs. Mediumistic Trance Possession',
    whySmartLearnersFallForIt:
      'Liturgies invite the "Wisdom Being" (*jñānasattva*) from space to enter and merge with the visualized "Pledge Being" (*samayasattva*), sounding externally like spirit-invocation (*āveśa*).',
    exactDistinction:
      'While early tantric *āveśa* motifs existed historically, classical *Yoga* and *Anuttarayoga* *sādhana* explicitly establish that *jñānasattva* and *samayasattva* share the single empty *dharmadhātu* ("non-dual like water poured into water")—dissolving the illusion of a separate external rescuer rather than surrendering agency to a spirit.',
    primarySourceDisproof:
      '*STTS* four-syllable mantra (*jaḥ hūṃ baṃ hoḥ*—summon, enter, bind, rejoice) coupled with *oṃ śūnyatājñāna...* non-dual identity in *Niṣpannayogāvalī*.',
    quickDiagnosticTest:
      'Does the practitioner maintain lucid emptiness-awareness (*devatā-ahaṃkāra*) or lose conscious memory in dissociated trance? Lucid non-duality distinguishes *sādhana* from mediumship.',
    argueToExposeIt:
      'Point out that *samayasattva* and *jñānasattva* merge "like two drops of water"—neither is an autonomous ghost hijacking a passive host.',
  },
  {
    id: 'vt-dist-bodhicitta-physicalism',
    trapName: 'Reducing Tantric Bindu-Bodhicitta to Reproductive Hormones',
    subfield: 'bliss-emptiness-yuganaddha',
    severity: 'Subtle',
    confusedPair: 'Tantric Subtle-Drop *Bodhicitta* vs. Purely Physiological Semen/Endocrinology',
    whySmartLearnersFallForIt:
      'Hearing that white *bodhicitta* resides at the crown and red *bodhicitta* at the navel and correlate with reproductive fluids, materialist interpreters reduce Completion Stage to endocrine chemistry.',
    exactDistinction:
      'In *Anuttarayoga*, gross physiological fluids are merely the outer gross support (*sthūla*); true subtle *bodhicitta-bindu* is inseparable from *prāṇa* and *citta*, and cannot liberate without altruistic *bodhicitta* (universal compassion) and *śūnyatā* wisdom.',
    primarySourceDisproof:
      '*Bodhicittavivaraṇa* and *Kālacakra*/*Vimalaprabhā* insist drop-yoga devoid of compassion and emptiness yields worldly *siddhis* or rebirth in *saṃsāra*, never Buddhahood.',
    quickDiagnosticTest:
      'If someone retains fluid mechanically while harboring hatred and ego-clinging, do they realize *bodhicitta*? No—because tantric *bodhicitta* requires *karuṇā* and *śūnyatā*.',
    argueToExposeIt:
      'Remind learners why Tantra kept the word *bodhicitta* ("mind of awakening") instead of inventing a purely biological term: compassion and wisdom remain the soul of the drop.',
  },
  {
    id: 'vt-dist-vilaksana-hedonism',
    trapName: 'Overlooking Vilakṣaṇa ("Markless") in Hevajra’s Four Moments',
    subfield: 'bliss-emptiness-yuganaddha',
    severity: 'Lethal',
    confusedPair: 'Hevajra’s Four Moments (*Vicitra, Vipāka, Vimarda, Vilakṣaṇa*) vs. Purely Hedonic Peak',
    whySmartLearnersFallForIt:
      'Students memorize the Four Blisses (*ānanda* through *sahajānanda*) as an ascending escalator of pleasure and miss the parallel temporal matrix in *Hevajra* II.iii.',
    exactDistinction:
      'In *Hevajra* II.iii, the Four Moments culminate in *vilakṣaṇa* ("devoid of ordinary marks"), explicitly glossed as transcending *both* passion (*rāga*) and non-passion (*virāga*)—proving *sahajānanda* is non-conceptual emptiness-gnosis, not heightened sensory excitement.',
    primarySourceDisproof:
      '*Hevajra Tantra* II.iii.4–14 & Kāṇha’s *Yogaratnamālā* define *vilakṣaṇa* as free from both attachment to pleasure and aversion to cessation.',
    quickDiagnosticTest:
      'Ask: "What does the fourth moment *vilakṣaṇa* negate?" It negates *both* dualistic pleasure-clinging and dry aversion, leaving unconditioned *sahaja*.',
    argueToExposeIt:
      'The root *Hevajra* text itself embedded *vilakṣaṇa* inside the bliss table specifically to prevent hedonistic misunderstanding.',
  },
  {
    id: 'vt-dist-karmamudra-monastic-mandate',
    trapName: 'Assuming Physical Karmamudrā Is Mandatory for Enlightenment',
    subfield: 'bliss-emptiness-yuganaddha',
    severity: 'Classic',
    confusedPair: 'Internal *Jñānamudrā* + *Caṇḍālī* vs. Physical *Karmamudrā* Exclusivity',
    whySmartLearnersFallForIt:
      'Certain *Yoginī* verses praise consort practice dramatically, leading readers to suppose celibate monastics like Atiśa or Tsongkhapa could never complete *Anuttarayoga*.',
    exactDistinction:
      'Major Indo-Tibetan traditions affirm that both *karmamudrā* (external consort) and *jñānamudrā* (visualized wisdom consort coupled with *caṇḍālī* inner heat) are valid causes (*hetu*) for drawing winds into *avadhūtī* and realizing *mahāmudrā*; Atiśa’s *Bodhipathapradīpa* explicitly bars ordained monks from literal *karmamudrā* while upholding their full path via *jñānamudrā*.',
    primarySourceDisproof:
      'Atiśa’s *Bodhipathapradīpa* vv. 64–66 & Tsongkhapa’s *Sngags rim chen mo* affirm full Buddhahood via *jñānamudrā* and *gtum mo* (*caṇḍālī*) for monastics.',
    quickDiagnosticTest:
      'Check whether *karmamudrā* is the *fruit* (*mahāmudrā*) or merely one *catalyst* (*hetu*): it is a catalyst replaceable internally by *jñānamudrā* for those holding *brahmacarya*.',
    argueToExposeIt:
      'Ask how ordained Tibetan monastic lineages produced centuries of *Anuttarayoga* masters if physical consort practice were mandatory without exception.',
  },
  {
    id: 'vt-dist-anatomical-autopsy',
    trapName: 'Cadaver-Autopsy Fallacy Regarding Nāḍīs and Cakras',
    subfield: 'subtle-body-six-dharmas',
    severity: 'Classic',
    confusedPair: 'Subtle Living *Nāḍī–Prāṇa* Energetic Maps vs. Gross Surgical Anatomy',
    whySmartLearnersFallForIt:
      'Because Tantras speak vividly of channels along the spine, navel petals, and heart drops, literalists either expect scalpels to find *avadhūtī* or dismiss the entire subtle body as failed pre-modern anatomy.',
    exactDistinction:
      'Indo-Tibetan commentators explicitly state that *sūkṣma-nāḍīs* are non-gross energetic conduits active only in living psychophysical experience and varying across *sādhana* systems (4 *cakras* in *Hevajra*, 5 in *Guhyasamāja*, 6 in *Kālacakra*) as pragmatic phenomenological maps—not calcified pipes persisting in a corpse.',
    primarySourceDisproof:
      'Kongtrul’s *Treasury of Knowledge* (Book 6/8) & Tsongkhapa explain subtle channels as experiential wind-pathways rather than gross blood vessels or nerves.',
    quickDiagnosticTest:
      'If *Hevajra* maps 4 *cakras* and *Kālacakra* maps 6 *cakras* without claiming one text is anatomically "wrong," the maps are clearly functional meditative topologies.',
    argueToExposeIt:
      'Compare subtle *nāḍīs* to attentional pathways or neural-oscillatory networks—observable functionally while alive, absent when slicing dead tissue.',
  },
  {
    id: 'vt-dist-indestructible-atman',
    trapName: 'Mistaking the Heart’s Indestructible Drop for an Eternal Ātman',
    subfield: 'subtle-body-six-dharmas',
    severity: 'Lethal',
    confusedPair: 'Imperishable/Indestructible Drop (*Akṣara-bindu* / *Mi shigs pa’i thig le*) vs. Immutable Upaniṣadic *Ātman*',
    whySmartLearnersFallForIt:
      'Because the heart drop is called "indestructible" (*mi shigs pa*) until Buddhahood and houses the very subtle wind–mind across lifetimes, it sounds strikingly like a reincarnating soul.',
    exactDistinction:
      'In *Anuttarayoga*, the Indestructible Drop is called "indestructible" *relatively*—meaning it does not dissolve between lifetimes during ordinary death the way coarse elements do; yet it remains a conditioned, momentary continuum (*santāna*) of subtle *prāṇa* and *citta* utterly empty of *svabhāva* (*anātman*), not an unchanging substantial *Ātman*.',
    primarySourceDisproof:
      '*Guhyasamāja* & *Sngags rim* completion treatises explicitly define the heart *bindu* as dependently originated subtle wind–mind continuum (*skandha*-free only of *coarse* aggregates, never possessing *svabhāva*).',
    quickDiagnosticTest:
      'Ask: "Is the Indestructible Drop static, unconditioned, and independent (*svabhāvasiddha*)?" No—it carries karmic imprints and transforms continuously across *saṃsāra* into Buddhahood.',
    argueToExposeIt:
      'Just as Yogācāra’s *ālayavijñāna* is a dynamic stream rather than a static soul, Tantra’s heart *bindu* is a subtle dynamic wind–mind continuum.',
  },
  {
    id: 'vt-dist-phowa-vs-clearlight',
    trapName: 'Conflating ’Pho ba Consciousness Ejection with Death Clear Light Liberation',
    subfield: 'subtle-body-six-dharmas',
    severity: 'Subtle',
    confusedPair: '*’Pho ba* (*Saṃkrānti* to a Pure Land) vs. Recognizing Death Clear Light (*Dharmakāya* *Bardo*)',
    whySmartLearnersFallForIt:
      'Both belong to Nāropa’s Six Dharmas and both prepare the practitioner for the moment of death using the central channel *avadhūtī*.',
    exactDistinction:
      'Recognizing Clear Light (*’od gsal*) occurs at the culmination of death’s 8-stage dissolution to attain direct *Dharmakāya* awakening right there; *’pho ba* is a compassionate contingency method ("transference") propelling the subtle wind–mind drop upward out the crown (*brahmarandhra*) into a pure buddha-field (*Sukhāvatī*) for those unable to stabilize Clear Light or *māyādeha* directly at death.',
    primarySourceDisproof:
      'Nāropa’s *Ṣaḍdharma* & Tsongkhapa’s *Three Convictions* distinguish supreme Clear Light liberation from *’pho ba* transference as a skillful safety net.',
    quickDiagnosticTest:
      'Does the practice abide motionless in the heart’s Clear Light at Stage 8, or actively propel the *bindu* out the crown before rebirth winds seize it? The latter is *’pho ba*.',
    argueToExposeIt:
      'Clarify the hierarchy: landing directly in Clear Light is the highest attainment; *’pho ba* is the emergency ejection seat to a Pure Land.',
  },
  {
    id: 'vt-dist-stage4-at-stage0',
    trapName: 'Imitating Stage-4 Non-Meditation (Sgom med) from Stage 0',
    subfield: 'mahasiddha-sahajayana',
    severity: 'Classic',
    confusedPair: 'Kagyü Stage-4 *Non-Meditation* (*Sgom med*) vs. Beginner Unfocused Daydreaming',
    whySmartLearnersFallForIt:
      'Tilopa’s "do not meditate" and Saraha’s critique of forced meditation sound like permission to abandon disciplined *śamatha* posture and practice from day one.',
    exactDistinction:
      'In the Kagyü Four Yogas (*rtse gcig, spros bral, ro gcig, sgom med*), *Non-Meditation* sits at Stage 4—reached *only* after stabilizing One-Pointedness (*rtse gcig*), realizing Simplicity (*spros bral*), and integrating One Taste (*ro gcig*). Dropping effort at Stage 0 yields ordinary distraction (*rnam rtog*), not *Mahāmudrā*.',
    primarySourceDisproof:
      'Dakpo Tashi Namgyal’s *Moonbeams of Mahāmudrā* (*Phyag chen zla ba’i ’od zer*) strictly sequences the twelve sub-levels from lesser *rtse gcig* up to great *sgom med*.',
    quickDiagnosticTest:
      'When thoughts or irritation arise during "non-meditation," does the practitioner get swept away into reactivity? If yes, they are at Stage 0, not Stage 4.',
    argueToExposeIt:
      'A concert pianist plays effortlessly without thinking of fingerings *after* ten thousand hours of scales; a beginner refusing to practice scales isn’t playing *sgom med*.',
  },
  {
    id: 'vt-dist-siddha-anti-intellectual',
    trapName: 'Romanticizing Mahāsiddhas as Illiterate Anti-Scholastics',
    subfield: 'mahasiddha-sahajayana',
    severity: 'Subtle',
    confusedPair: 'Critique of *Pedantic Attachment to Words* vs. Rejection of Buddhist Learning',
    whySmartLearnersFallForIt:
      'Hagiographies of *Mahāsiddhas* burning books or working as cobblers and arrow-makers invite a romantic stereotype pitting wild anti-intellectual yogis against stupid monks.',
    exactDistinction:
      'Historically, top *Mahāsiddhas*—Nāropa (Nālandā gatekeeper), Maitrīpa (Vikramaśīla *paṇḍita*), Ratnākaraśānti, Kāṇha, Virūpa, Atiśa—were among India’s greatest monastic intellectuals. Their *dohās* target *conceptual clinging and scholastic vanity* devoid of direct realization, not philosophical clarity itself.',
    primarySourceDisproof:
      'Maitrīpa’s *Tattvaratnāvalī* (a master Madhyamaka doxography) and Nāropa’s *Sekoddeśaṭīkā* (an encyclopedic *Kālacakra* Sanskrit commentary).',
    quickDiagnosticTest:
      'Check who actually authored the Sanskrit *pañjikās* on *Hevajra* and *Kālacakra*: the very same *siddha* lineages.',
    argueToExposeIt:
      'The old *ḍākinī* didn’t tell Nāropa to forget Nālandā’s texts—she wept because he knew the *words* without yet living the *meaning*.',
  },
  {
    id: 'vt-dist-guru-blind-obedience',
    trapName: 'Weaponizing Samaya Devotion Into Unchecked Guru-Authoritarianism',
    subfield: 'sandhabhasa-hermeneutics-ethics',
    severity: 'Lethal',
    confusedPair: 'Tantric *Guru Yoga* Pure Vision vs. Unconditional Obedience to Abusive Commands',
    whySmartLearnersFallForIt:
      '*Gurupañcāśikā* and *samaya* lists warn severely against despising one’s guru, tempting both authoritarian teachers and fearful disciples to treat every personal demand as infallible Vajra-command.',
    exactDistinction:
      'Canonical texts mandate years of pre-empowerment vetting (*brtag pa*) of the guru’s *śīla*, *bodhicitta*, and wisdom; furthermore, *Kālacakra*/*Vimalaprabhā* and Tsongkhapa’s *Gurupañcāśikā* commentary explicitly state that if a guru commands actions violating *ahiṃsā*, *śīla*, or Dharma, the disciple must respectfully decline and keep distance while avoiding malicious hatred.',
    primarySourceDisproof:
      'Atiśa’s *Bodhipathapradīpa*; *Vimalaprabhā* on teacher qualifications; Tsongkhapa’s *Bla ma lnga bcu pa’i rnam bshad* allowing reasoned refusal of anti-Dharma orders.',
    quickDiagnosticTest:
      'Does a command violate *Bodhisattva* non-harm or exploit the student under threats of "Vajra Hell"? Then it breaks the guru’s own *samaya*, freeing the student from compliance.',
    argueToExposeIt:
      'In Vajrayāna’s own canon, *Dharma* and *bodhicitta* outrank any individual’s ego—devotion to the guru *as* Buddha never means obeying *adharma*.',
  },
  {
    id: 'vt-dist-kalacakra-mleccha-literalism',
    trapName: 'Literalist Military Reading of Kālacakra’s Śambhala Prophecy',
    subfield: 'tantra-taxonomies',
    severity: 'Subtle',
    confusedPair: 'Outer Apocalyptic Narrative (*Bāhya*) vs. Inner Subtle-Body Battle (*Adhyātma*)',
    whySmartLearnersFallForIt:
      '*Kālacakra* Ch. 1–2 explicitly mentions historical 11th-century Turko-Persian (*mleccha*/*tāyin*) forces and prophesies a future Śambhala king defeating them, sounding purely geopolitical or militant.',
    exactDistinction:
      'While reflecting real 11th-century North Indian anxieties and urging anti-caste solidarity among Brahmins, Śaivas, Jains, and Buddhists, *Vimalaprabhā* explicitly internalizes the prophecy: the true Śambhala is the yogin’s subtle body, and the ultimate victory is non-dual *akṣara-mahāsukha* conquering the inner *mleccha* of dualistic ignorance.',
    primarySourceDisproof:
      'Puṇḍarīka’s *Vimalaprabhā* Ch. 1–2 & 5 systematically maps Śambhala’s generals and armies onto the purified *skandhas*, *dhātus*, and *pāramitās*.',
    quickDiagnosticTest:
      'Ask whether *Kālacakra*’s highest truth stops at an external battle in Central Asia or moves through *Adhyātma* and *Other* (*Parama*) chapters into *ṣaḍaṅgayoga*.',
    argueToExposeIt:
      'Never extract Ch. 1’s outer apocalyptic frame from *Kālacakra*’s triadic (*Outer–Inner–Alternative*) hermeneutic.',
  },
];
