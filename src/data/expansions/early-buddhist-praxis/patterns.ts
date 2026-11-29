import type {
  CrossConnection,
  KeyDistractor,
  RecurringPattern,
} from '../../../types/philosophy.ts';

export const addedPatterns: RecurringPattern[] = [
  {
    name: 'Cybernetic Three-Factor Steering (Diṭṭhi–Vāyāma–Sati)',
    subfield: 'eightfold-path',
    mechanics:
      'In MN 117, cognitive discernment (*sammā-diṭṭhi*), regulatory effort (*sammā-vāyāma*), and present vigilance (*sammā-sati*) circle around every ethical and cognitive factor rather than operating in a single-file sequence.',
    canonicalExamples: [
      'MN 117 (Mahācattārīsaka Sutta)',
      'MN 44 (Cūḷavedalla Sutta)',
    ],
    recognitionCue:
      'Whenever an early text lists Right View first yet places Wisdom as the culminating training.',
    teachingHook:
      'Compare it to a sailboat where rudder-reading, sail-trim, and horizon-watch adjust continuously on every tack.',
    linkedConceptIds: ['samma-ditthi-forerunner', 'threefold-training-sikkha', 'samma-vayama-four-endeavors'],
  },
  {
    name: 'Dual-Tier Transvaluation (Sāsava vs. Anāsava)',
    subfield: 'eightfold-path',
    mechanics:
      'The Nikāyas regularly preserve conventional ethical/meritorious practice (*sāsava*, rebirth-bettering) while introducing a supramundane, taintless tier (*anāsava*) directed at nibbāna.',
    canonicalExamples: [
      'MN 117 (mundane vs. noble Right View, Intention, Speech, Action, Livelihood)',
      'MN 57 (bright kamma vs. fourth non-bright/non-dark kamma)',
    ],
    recognitionCue:
      'Distinction between "partaking of merit" (*puññabhāgiya*) and "taintless supramundane" (*anāsava lokuttara*).',
    teachingHook:
      'Buddhism neither abolishes conventional goodness nor confuses heaven-earning merit with liberation.',
    linkedConceptIds: ['sasava-vs-anasava-magga', 'fourfold-kamma-kukkuravatika'],
  },
  {
    name: 'Active-Evaluative Sati Paired with Sampajañña',
    subfield: 'satipatthana-anapanasati',
    mechanics:
      'Early Buddhist mindfulness never stands alone as bare passive attention; it is structurally paired with ardency (*ātāpī*), clear comprehension (*sampajañña*), and subduing craving/grief (*vineyya loke abhijjhā-domanassaṃ*).',
    canonicalExamples: [
      'MN 10 & DN 22 refrain',
      'MN 119 (Kāyagatāsati Sutta)',
    ],
    recognitionCue:
      'Look for the formula *ātāpī sampajāno satimā* whenever satipaṭṭhāna is defined.',
    teachingHook:
      'Contrasts classical Buddhist cognitive-ethical vigilance with value-free corporate mindfulness.',
    linkedConceptIds: ['atapi-sampajano-satima', 'satipatthana-four-foundations'],
  },
  {
    name: 'Progressive De-Appropriation Refrain (Internal → External → Impermanence)',
    subfield: 'satipatthana-anapanasati',
    mechanics:
      'Every exercise in MN 10 loops through a standard refrain shifting observation from personal possession ("my body/feeling") to universal impersonal arising and vanishing (*ajjhatta-bahiddhā*, *samudaya-vaya*), ending in non-clinging.',
    canonicalExamples: [
      'MN 10 (all 21 contemplation subsections)',
      'MN 118 (fourth tetrad impermanence/relinquishment)',
    ],
    recognitionCue:
      'Notice the transition from localized somatic focus to "he abides independent, clinging to nothing in the world."',
    teachingHook:
      'Shows *vipassanā* is built directly into the closing loop of every *satipaṭṭhāna* exercise.',
    linkedConceptIds: ['ajjhatta-bahiddha-contemplation', 'dhammanupassana-hindrances-aggregates'],
  },
  {
    name: 'Homeostatic Mental Balancing (Arousers vs. Calmers)',
    subfield: 'satipatthana-anapanasati',
    mechanics:
      'Contemplative interventions target dynamic imbalances: sluggish minds receive arousing factors (investigation, energy, rapture), while agitated minds receive calming factors (tranquility, concentration, equanimity), mediated by mindfulness.',
    canonicalExamples: [
      'SN 46.53 (Aggi Sutta)',
      'AN 6.55 (Soṇa’s lute strings)',
    ],
    recognitionCue:
      'Similes of fire-stoking/extinguishing or musical string tension.',
    teachingHook:
      'Explains why early meditation rejects rigid one-size-fits-all willpower.',
    linkedConceptIds: ['seven-bojjhanga-awakening-factors', 'samma-vayama-four-endeavors'],
  },
  {
    name: 'Progressive Subtraction of Formations (Anupubba-nirodha)',
    subfield: 'samatha-vipassana-jhana',
    mechanics:
      'Higher absorptions are mapped phenomenologically as successive dropping of coarser mental and bodily activities—speech, vitakka-vicāra, pīti, breathing, form-perception—rather than acquiring metaphysical entities.',
    canonicalExamples: [
      'SN 36.11 (Rahogata Sutta)',
      'AN 9.31 (Anupubba-nirodha)',
      'MN 121 (Cūḷasuññata Sutta)',
    ],
    recognitionCue:
      'Ranked nine-step series showing which single factor ceases at each meditative threshold.',
    teachingHook:
      'Demystifies jhāna and arūpa states as graded cognitive-affective quieting.',
    linkedConceptIds: ['vitakka-vicara-subsidence', 'arupa-ayatanas-formless-spheres', 'nirodha-samapatti-cessation'],
  },
  {
    name: 'Instrumentalization & Critique of Pre-Buddhist Yoga',
    subfield: 'samatha-vipassana-jhana',
    mechanics:
      'The Nikāyas incorporate existing śramaṇic absorption techniques (four *arūpa* spheres, *brahmavihāras*) while re-contextualizing them as conditioned tools (*saṅkhata*) requiring *vipassanā* insight to yield liberation.',
    canonicalExamples: [
      'MN 26 (Āḷāra Kālāma & Uddaka Rāmaputta)',
      'MN 111 (Anupada — dissecting factors inside jhāna)',
      'DN 13 (Tevijja — brahmavihāra critique)',
    ],
    recognitionCue:
      'Praise of deep concentration followed immediately by "yet this does not lead to disenchantment, cessation, and nibbāna" unless insight is added.',
    teachingHook:
      'Shows early Buddhism’s signature move: neither reject deep samādhi nor worship trance.',
    linkedConceptIds: ['arupa-ayatanas-formless-spheres', 'yuganaddha-four-path-modes', 'brahmavihara-immeasurables'],
  },
  {
    name: 'Interiorized Ethicization of Action (Ritual/Body → Cetanā)',
    subfield: 'kamma-cetana',
    mechanics:
      'Moral weight shifts decisively from external ritual purity, caste birth, or physical-contact mechanics to conscious volition (*cetanā*) rooted in greed, hatred, and delusion or their opposites.',
    canonicalExamples: [
      'AN 6.63 (Nibbedhika)',
      'MN 56 (Upāli debate with Jains)',
      'MN 57 (Kukkuravatika)',
    ],
    recognitionCue:
      'Reversal of physicalist/ritualist hierarchies by prioritizing *mano-kamma* and *cetanā*.',
    teachingHook:
      'Turns karma from mechanical pollution into moral psychology.',
    linkedConceptIds: ['cetana-as-kamma', 'fourfold-kamma-kukkuravatika'],
  },
  {
    name: 'Multi-Causal Pluralism Against Determinism',
    subfield: 'kamma-cetana',
    mechanics:
      'Whenever interlocutors treat kamma as an omnipotent single-cause explanation of all pain or destiny, the Buddha introduces multiple concurrent causal streams (biology, climate, assault, present effort, character matrix).',
    canonicalExamples: [
      'SN 36.21 (Sīvaka — 8 causes of feeling)',
      'AN 3.61 (Titthāyatana)',
      'AN 3.99 (Loṇaphala)',
      'MN 136 (Mahākammavibhaṅga)',
    ],
    recognitionCue:
      'Lists of non-kammic causes or salt-dilution metaphors countering deterministic claims.',
    teachingHook:
      'Protects both empirical medicine and compassionate social action against victim-blaming.',
    linkedConceptIds: ['sivaka-anti-fatalism', 'lonaphala-salt-crystal', 'mahakammavibhanga-non-linearity'],
  },
  {
    name: 'Empirical-Ethical Falsification & Epistemic Modesty',
    subfield: 'early-epistemology',
    mechanics:
      'Early Buddhist epistemology rejects dogmatic appeal to revelation, lineage, or pure speculation while anchoring inquiry in observable reduction of greed, hatred, and delusion, behavioral auditing of teachers, and honest modesty (*saccānurakkhaṇā*) prior to verification.',
    canonicalExamples: [
      'AN 3.65 (Kālāma)',
      'MN 95 (Caṅkī)',
      'MN 47 (Vīmaṃsaka)',
    ],
    recognitionCue:
      'Lists of 5 or 10 insufficient epistemic grounds followed by behavioral/experiential verification criteria.',
    teachingHook:
      'Walks the razor’s edge between blind fideism and anything-goes subjectivism.',
    linkedConceptIds: ['kalama-epistemic-criterion', 'canki-twelve-step-truth', 'vimamsaka-testing-the-teacher'],
  },
  {
    name: 'Diagnostic Setting-Aside of Ill-Posed Metaphysics (Ṭhapanīya)',
    subfield: 'early-epistemology',
    mechanics:
      'Rather than answering speculative binaries ("eternal vs. non-eternal," "exists vs. does not exist after death"), the Buddha diagnoses their presuppositions as category errors rooted in aggregate-clinging and conceptual proliferation (*papañca*).',
    canonicalExamples: [
      'MN 63 (Cūḷamāluṅkya — arrow)',
      'MN 72 (Aggivacchagotta — fire)',
      'AN 4.42 (four modes of answering questions)',
    ],
    recognitionCue:
      'Use of *na upeti* ("does not apply") or refusal of all four *catuṣkoṭi* lemmas.',
    teachingHook:
      'Seeds later Madhyamaka and analytic critiques of presupposition failure.',
    linkedConceptIds: ['avyakata-pragmatic-epistemology', 'papanca-conceptual-proliferation'],
  },
  {
    name: 'Reciprocal Role-Ethics Replacing Unilateral Hierarchy',
    subfield: 'lay-civic-monastic-ethics',
    mechanics:
      'Vedic/social hierarchies (directional worship, caste supremacy, master–servant command) are systematically converted into horizontal two-way duties or functional contracts grounded in empathy (*attūpanāyika*).',
    canonicalExamples: [
      'DN 31 (Siṅgālovāda — six directions)',
      'SN 55.7 (Veḷudvāreyya)',
      'DN 27 (Mahāsammata)',
    ],
    recognitionCue:
      'Paired five-fold obligations ("in five ways a child ministers to parents, and in five ways parents reciprocate...").',
    teachingHook:
      'Shows early Buddhism actively democratized household and workplace norms.',
    linkedConceptIds: ['sigalovada-six-directions', 'attupanayika-golden-rule', 'agganna-social-contract-irony'],
  },
  {
    name: 'Structural Socio-Economics Using Dependent Origination',
    subfield: 'lay-civic-monastic-ethics',
    mechanics:
      'Just as psychological craving conditions dukkha, material destitution and unjust governance condition theft, violence, and civic collapse—requiring structural redistribution of capital, seed, and fair wages.',
    canonicalExamples: [
      'DN 5 (Kūṭadanta)',
      'DN 26 (Cakkavatti-sīhanāda)',
    ],
    recognitionCue:
      'Causal chains tracing crime back to royal failure to give wealth to the poor (*adāna → dāḷiddiya → adinnādāna*).',
    teachingHook:
      'Provides canonical bedrock for modern Engaged Buddhist economic analysis.',
    linkedConceptIds: ['kutadanta-economic-dana', 'agganna-social-contract-irony'],
  },
  {
    name: 'Semantic Subversion of Brahmanical Prestige Terms',
    subfield: 'lay-civic-monastic-ethics',
    mechanics:
      'Rather than merely attacking Vedic institutions externally, the Buddha appropriates elite terms (*brāhmaṇa*, *yañña* sacrifice, *brahmavihāra* union with Brahmā, directional worship) and redefines them ethically.',
    canonicalExamples: [
      'DN 5 (bloodless sacrifice)',
      'DN 13 (Brahmā-companionship as mettā)',
      'DN 31 (worshipping six directions as social ethics)',
      'Dhp 383–423 (Brāhmaṇavagga)',
    ],
    recognitionCue:
      'A Vedic ritual term reinterpreted inward as compassion, truthfulness, or civic care.',
    teachingHook:
      'Illustrates early Buddhism’s brilliant rhetorical strategy of ethical transvaluation.',
    linkedConceptIds: ['brahmavihara-immeasurables', 'kutadanta-economic-dana', 'sigalovada-six-directions'],
  },
  {
    name: 'Cognitive Break Before Affective De-Habituation (Diṭṭhi → Māna)',
    subfield: 'soteriological-fruition',
    mechanics:
      'Soteriological transformation occurs in distinct psychological strata: explicit metaphysical self-views (*sakkāya-diṭṭhi*) collapse early at Stream-Entry, whereas sensual habits (*kāma-rāga/vyāpāda*) drop at Non-Return and visceral "I am" conceit (*asmimāna*) dissolves only at Arahantship.',
    canonicalExamples: [
      'AN 10.13 (Ten Fetters)',
      'SN 22.89 (Khemaka’s soap-scent simile)',
    ],
    recognitionCue:
      'Distinction between abandoning a philosophical view and uprooting residual emotional/egocentric conditioning.',
    teachingHook:
      'Explains why genuine intellectual insight doesn’t immediately make one immune to anger or ego-flinching.',
    linkedConceptIds: ['ten-samyojana-fetters', 'sotapanna-stream-entry-factors', 'anagami-non-returner-dynamics'],
  },
  {
    name: 'Typological Pluralism of Awakening Temperaments',
    subfield: 'soteriological-fruition',
    mechanics:
      'Early texts avoid forcing all practitioners through one uniform psychological mold, recognizing faith-followers vs. Dhamma-followers (*saddhānusārī / dhammānusārī*), four path-couplings (*AN 4.170*), and dual Arahant profiles (*ubhatobhāga-vimutta* vs. *paññā-vimutta*).',
    canonicalExamples: [
      'MN 70 (Kīṭāgiri — seven noble persons)',
      'SN 25 (Okkantika-saṃyutta)',
      'SN 12.70 (Susīma)',
    ],
    recognitionCue:
      'Side-by-side validation of meditative-mastery virtuosos and insight-led practitioners.',
    teachingHook:
      'Safeguards against turning one meditative temperament into an exclusive orthodoxy.',
    linkedConceptIds: ['ubhatobhaga-vs-panna-vimutta', 'yuganaddha-four-path-modes', 'sotapanna-stream-entry-factors'],
  },
];

export const addedCrossConnections: CrossConnection[] = [
  {
    targetSuiteId: 'pre-buddhist-matrix',
    targetSuiteTitle: 'Pre-Buddhist Śramaṇa & Vedic Matrix',
    bridgeConcept: 'Ethicization of Karma & Appropriation of Yogic Absorption',
    structuralParallel:
      'Early Buddhist praxis arises directly in dialogue with Vedic sacrifice (*yañña*), Upaniṣadic interiorization, Jain physicalist karma (*daṇḍa*), and Ājīvika determinism (*niyati*).',
    keyContrast:
      'Whereas Jains treated accidental physical harm as heavy karmic stain and Ājīvikas denied moral agency, AN 6.63 locates kamma strictly in *cetanā* while MN 26 demotes pre-Buddhist *arūpa* states from final liberation to conditioned tools.',
    teachingBridge:
      'Show DN 5, DN 13, and MN 56 as direct ethical-philosophical transformations of pre-Buddhist rituals and asceticism.',
  },
  {
    targetSuiteId: 'buddhavacana-nikayas',
    targetSuiteTitle: 'Buddhavacana & Nikāya–Āgama Core',
    bridgeConcept: 'Praxis Operationalizing Dependent Origination & Anattā',
    structuralParallel:
      'Four Noble Truths, *paṭiccasamuppāda*, and *anattā* are not abstract doctrines in Suite 02; Suite 03 turns them into living protocols—*vedanānupassanā* severs the *vedanā → taṇhā* link, *papañca* maps cognitive clinging, and *satipaṭṭhāna* de-appropriates the five aggregates.',
    keyContrast:
      'Suite 02 supplies the ontological-diagnostic map; Suite 03 supplies the contemplative, ethical, and epistemic method to traverse it.',
    teachingBridge:
      'Pair SN 12.2 (*paṭiccasamuppāda*) with MN 18 (*Madhupiṇḍika*) and MN 10 (*vedanānupassanā*) to show theory becoming therapy.',
  },
  {
    targetSuiteId: 'councils-and-canonization',
    targetSuiteTitle: 'Early Saṅgha, Councils & Hermeneutics',
    bridgeConcept: 'Vinaya Institutionalization & Nītārtha–Neyyārtha Precedents',
    structuralParallel:
      'The ethic of *cetanā* (AN 6.63) and truthfulness (MN 61) underpins Vinaya casuistry (where unpremeditated or non-volitional acts often escape *pārājika* expulsion), while Kālāma/Mahāpadesa criteria structure doctrinal verification.',
    keyContrast:
      'While Suite 03 emphasizes personal epistemic verification (*ehipassiko*) and critique of *sīlabbata-parāmāsa*, Suite 04 tracks how the early Saṅgha preserved oral *bhāṇaka* canons and institutional boundaries without collapsing into blind literalism.',
    teachingBridge:
      'Use Vinaya intention-clauses alongside AN 6.63 to demonstrate how ethics shaped monastic law.',
  },
  {
    targetSuiteId: 'early-sectarianism',
    targetSuiteTitle: 'Eighteen Nikāya Schools & Schisms',
    bridgeConcept: 'Disputes Over Arahant Fallibility & Path Attainment',
    structuralParallel:
      'Mahādeva’s Five Points (debated in early schisms) directly test Suite 03’s boundaries: can an Arahant still experience involuntary physical phenomena, ignorance of mundane facts, or doubt?',
    keyContrast:
      'Nikāya texts like SN 22.89 (residual *asmimāna* ends at Arahantship) and Iti 44 (physical pain persists in *sa-upādisesa nibbāna*) became contested proof-texts between Sthaviras and Mahāsāṃghikas on Arahant perfection.',
    teachingBridge:
      'Trace the Sthavira–Mahāsāṃghika split directly back to ambiguities in Suite 03’s *soteriological-fruition* texts.',
  },
  {
    targetSuiteId: 'theravada-abhidhamma',
    targetSuiteTitle: 'Theravāda Abhidhamma & Vibhajjavāda',
    bridgeConcept: 'Jhāna-Factor Analysis & Visuddhimagga Path Maps',
    structuralParallel:
      'MN 111 (*Anupada*)—where Sāriputta enumerates individual mental factors inside each jhāna—and AN 4.170 directly inspire Abhidhamma *citta–cetasika* taxonomies and Buddhaghosa’s *Visuddhimagga* (*sīla–samādhi–paññā*, *jhāna*, *vipassanā-ñāṇas*).',
    keyContrast:
      'Nikāya praxis stays fluid, contextual, and metaphor-rich (AN 4.170 pluralism), whereas later Abhidhamma and *Visuddhimagga* formalize access/absorption thresholds, *cittavīthi* moments, and fixed 16-stage insight progressions.',
    teachingBridge:
      'Compare MN 111 side by side with Dhammasaṅgaṇī jhāna analysis to see how sutta phenomenology became scholastic psychology.',
  },
  {
    targetSuiteId: 'sautrantika-critique',
    targetSuiteTitle: 'Sautrāntika Nominalism & Vasubandhu’s Kośa',
    bridgeConcept: 'Cetanā, Mental Seeds (Bīja) & Non-Substantial Kamma',
    structuralParallel:
      'Facing the question "how does an intentional act (*cetanā*, AN 6.63) produce fruit centuries later without an eternal self or Sarvāstivāda timeless *svabhāva*?", Sautrāntikas theorize *cetanā-vāsanā* (karmic seeds/perfuming in the mental continuum).',
    keyContrast:
      'The Nikāyas state the moral-causal correlation pragmatically (AN 3.99, MN 136) without committing to a metaphysical bridge-mechanism; Sautrāntika builds an explicit momentary continuum theory to defend AN 6.63.',
    teachingBridge:
      'Frame Vasubandhu’s *Karmasiddhiprakaraṇa* as an Abhidharmic defense of AN 6.63’s volitional kamma.',
  },
  {
    targetSuiteId: 'pramana-epistemology',
    targetSuiteTitle: 'Buddhist Logic & Epistemology (Dignāga–Dharmakīrti)',
    bridgeConcept: 'From Nikāya Fallibilism to Formal Pramāṇa Theory',
    structuralParallel:
      'AN 3.65’s suspicion of verbal scripture (*anussava*) and pure deduction (*takka*) in favor of direct experiential verification (*sandiṭṭhiko*, *paccattaṃ veditabbo*) prefigures Dignāga’s narrowing of valid cognition (*pramāṇa*) to perception (*pratyakṣa*) and grounded inference (*anumāna*).',
    keyContrast:
      'Nikāya epistemology emphasizes ethical-soteriological fruit and teacher-character auditing (MN 47, MN 95), whereas Pramāṇa thinkers construct formal epistemological canons against Nyāya and Mīmāṃsā realists.',
    teachingBridge:
      'Trace *epassiko* and MN 95’s rejection of pure *takka* forward into Dharmakīrti’s *arthakriyā* (causal efficacy criterion).',
  },
  {
    targetSuiteId: 'ambedkar-navayana-liberation',
    targetSuiteTitle: 'Ambedkar, Navayāna & Anti-Caste Liberation',
    bridgeConcept: 'Anti-Caste Egalitarianism, Kālāma Reason & Structural Dukkha',
    structuralParallel:
      'B.R. Ambedkar draws heavily on AN 3.65 (anti-dogmatic rationalism), DN 27 & MN 93 (demolition of hereditary *varṇa*), DN 5 (poverty and social reconstruction), and *mettā/karuṇā* civic ethics to articulate Navayāna liberation.',
    keyContrast:
      'Ambedkar radically reinterprets or sidelines rebirth-linked *sāsava* kamma to rescue ethics from Brahmanical fatalistic victim-blaming—echoing SN 36.21’s anti-fatalism while departing from traditional Nikāya *saṃsāric* cosmology.',
    teachingBridge:
      'Evaluate Ambedkar’s critique alongside SN 36.21 and DN 27 to distinguish authentic Nikāya anti-fatalism from modern demythologization.',
  },
  {
    targetSuiteId: 'neuroscience-secular-ai-now',
    targetSuiteTitle: 'Neuroscience, Secular Buddhism & AI-Era Dharma',
    bridgeConcept: 'Satipaṭṭhāna, Two Darts, Papañca & Secularized Mindfulness',
    structuralParallel:
      'Contemporary affective neuroscience and predictive-processing models operationalize *vedanānupassanā* (SN 36.6 separating nociception from evaluative suffering), *ātāpī-sampajāno-satimā* attention regulation, and *papañca* (MN 18) as default-mode narrative spin.',
    keyContrast:
      'Clinical MBSR/secular programs often strip *sati* of *sammā-diṭṭhi*, *anattā* de-reification, and *saṃyojana*-uprooting, risking turning *satipaṭṭhāna* into stress optimization for high-craving lifestyles.',
    teachingBridge:
      'Use MN 10’s refrain (*anissito ca viharati*) and SN 36.6 to bridge empirical pain-science with authentic early Buddhist soteriology.',
  },
];

export const addedDistractors: KeyDistractor[] = [
  {
    id: 'dist-sila-first-only',
    trapName: 'Linear Ladder Caricature of Sīla–Samādhi–Paññā',
    subfield: 'eightfold-path',
    severity: 'Subtle',
    confusedPair: 'Sequential pedagogy vs. dynamic mutual conditioning (MN 117 / DN 4)',
    whySmartLearnersFallForIt:
      'Introductory summaries list the Threefold Training strictly in order (morality → concentration → wisdom), tempting students to think wisdom plays no role until ethics and concentration are 100% finished.',
    exactDistinction:
      'While ethical restraint precedes deep samādhi pedagogically, MN 117 explicitly puts *sammā-diṭṭhi* first as forerunner (*pubbaṅgama*) informing ethics via Right Effort and Right Mindfulness, while DN 4 (Soṇadaṇḍa) states wisdom and virtue wash each other like two hands.',
    primarySourceDisproof: 'MN 117 (Mahācattārīsaka Sutta); DN 4 (Soṇadaṇḍa Sutta); MN 44',
    quickDiagnosticTest: 'Ask: "Can a practitioner distinguish Right Speech from skillful manipulation without any Right View?"',
    argueToExposeIt:
      'Show that mundane Right View launches ethical action, which stabilizes concentration, which matures supramundane Right View.',
  },
  {
    id: 'dist-ten-factors-confusion',
    trapName: 'Confusing the Eightfold Trainee Path with the Tenfold Arahant Fruit',
    subfield: 'eightfold-path',
    severity: 'Lethal',
    confusedPair: 'Eightfold Path (sekha) vs. Tenfold Arahant Qualities (asekha)',
    whySmartLearnersFallForIt:
      'Because "Noble Eightfold Path" is universal shorthand, advanced students forget MN 117 and AN 10.103–122 expand the path to ten factors by adding *sammā-ñāṇa* and *sammā-vimutti*.',
    exactDistinction:
      'The path practiced by the trainee (*sekha*) has eight factors; the consummation embodied by the Arahant (*asekha*) has ten, adding Right Knowledge and Right Liberation to exclude counterfeit releases (*micchā-vimutti*).',
    primarySourceDisproof: 'MN 117; DN 33 (Dasuttara); AN 10.103–122',
    quickDiagnosticTest: 'Check whether the text is describing the *sekha* path of cultivation or the *asekha* culmination.',
    argueToExposeIt:
      'Remind interlocutors that MN 117 is titled "The Great Forty" precisely because it contrasts 20 wrong factors (10 × 2) with 20 bright factors (10 × 2).',
  },
  {
    id: 'dist-sati-passive-acceptance',
    trapName: 'Reducing Satipaṭṭhāna to Passive Non-Evaluative "Bare Attention"',
    subfield: 'satipatthana-anapanasati',
    severity: 'Classic',
    confusedPair: 'Canonical *sati + sampajañña + ātāpī* vs. modern non-judgmental acceptance',
    whySmartLearnersFallForIt:
      'Popular mindfulness instruction translates *sati* as "non-judgmental awareness," sounding resonant with non-aversion.',
    exactDistinction:
      'While *sati* avoids hateful reactivity (*domanassa*), MN 10 immediately pairs it with *ātāpī* (ardency), *sampajañña* (evaluative discernment of wholesome/unwholesome), and *vineyya loke abhijjhā-domanassaṃ*—plus active abandoning of hindrances.',
    primarySourceDisproof: 'MN 10 (Satipaṭṭhāna); MN 118 (Ānāpānasati); MN 117',
    quickDiagnosticTest: 'Does the definition include *sampajañña* and abandoning unwholesome states? If not, it is truncated mindfulness.',
    argueToExposeIt:
      'Point out that in MN 117, Right Mindfulness actively supports Right Effort to *abandon* wrong intention and *cultivate* right intention.',
  },
  {
    id: 'dist-dhammanupassana-random-thoughts',
    trapName: 'Mistaking Dhammānupassanā for Generic "Mindfulness of Thoughts"',
    subfield: 'satipatthana-anapanasati',
    severity: 'Subtle',
    confusedPair: '*Cittānupassanā* / random mental content vs. *Dhammānupassanā* structural frameworks',
    whySmartLearnersFallForIt:
      'Because *dhamma* can mean "phenomena" or "mental objects," translators loosely label the fourth foundation "mindfulness of thoughts/phenomena."',
    exactDistinction:
      'In MN 10, general states of mind belong to the third foundation (*cittānupassanā*), whereas *dhammānupassanā* specifically applies five Dhamma-analytical matrices: Five Hindrances, Five Aggregates, Six Sense-Bases/Fetters, Seven Awakening Factors, and Four Noble Truths.',
    primarySourceDisproof: 'MN 10 & DN 22 (Dhammānupassanā section)',
    quickDiagnosticTest: 'Ask: "Which of the five canonical matrices in MN 10 is being used to analyze the phenomenon?"',
    argueToExposeIt:
      'Read MN 10’s fourth section directly: not a single "watch passing clouds/thoughts" line appears—only rigorous analytical diagnostic templates.',
  },
  {
    id: 'dist-anapanasati-only-samatha',
    trapName: 'Treating Ānāpānasati as Pure Samatha Concentration Without Vipassanā',
    subfield: 'satipatthana-anapanasati',
    severity: 'Subtle',
    confusedPair: 'First tetrad breath-calming vs. the full 16-step insight arc (MN 118)',
    whySmartLearnersFallForIt:
      'Many teachers use breath awareness solely as a beginner calming anchor to reach access concentration or jhāna before switching to another vipassanā object.',
    exactDistinction:
      'In MN 118, the breath remains the continuous anchor across *all* sixteen steps—culminating in the fourth tetrad directly contemplating impermanence (*anicca*), fading away (*virāga*), cessation (*nirodha*), and relinquishment (*paṭinissagga*), fulfilling all seven *bojjhaṅgas*.',
    primarySourceDisproof: 'MN 118 (Ānāpānasati Sutta); SN 54 (Ānāpāna-saṃyutta)',
    quickDiagnosticTest: 'Notice whether breath practice stops at step 4 (calming bodily formation) or integrates steps 13–16.',
    argueToExposeIt:
      'Walk through all four tetrads of MN 118 to demonstrate that breath meditation spans body, feelings, mind, and liberating dhammas end to end.',
  },
  {
    id: 'dist-jhana-no-mindfulness',
    trapName: 'Assuming Jhāna Excludes Mindfulness and Analytical Discernment',
    subfield: 'samatha-vipassana-jhana',
    severity: 'Lethal',
    confusedPair: 'Blackout/subconscious trance vs. lucid Nikāya jhāna (MN 111 & DN 2)',
    whySmartLearnersFallForIt:
      'Reading later descriptions of *jhāna* as ultra-deep one-pointedness leads students to equate jhāna with blank, unconscious absorption devoid of cognitive awareness.',
    exactDistinction:
      'In the Nikāyas, the third and fourth jhānas explicitly feature *upekkhā-satipārisuddhi* (purity of mindfulness and equanimity), and in MN 111 Sāriputta dissects individual mental factors (*phassa, vedanā, saññā, cetanā...*) arising and vanishing inside each jhāna.',
    primarySourceDisproof: 'MN 111 (Anupada Sutta); DN 2 (third/fourth jhāna formulas)',
    quickDiagnosticTest: 'Check the canonical fourth jhāna formula: *upekkhā-satipārisuddhi*—mindfulness is *purified*, not erased.',
    argueToExposeIt:
      'Cite MN 111 verbatim: if jhāna abolished observational discernment, Sāriputta’s *anupada-dhamma-vipassanā* would be impossible.',
  },
  {
    id: 'dist-piti-sukha-conflation',
    trapName: 'Conflating Jhānic Rapture (Pīti) with Serene Bliss (Sukha)',
    subfield: 'samatha-vipassana-jhana',
    severity: 'Subtle',
    confusedPair: '*Pīti* (energetic joy/rapture, a *saṅkhāra*) vs. *Sukha* (easeful pleasure, a *vedanā*)',
    whySmartLearnersFallForIt:
      'Both terms translate roughly as "joy/happiness/bliss" in everyday English.',
    exactDistinction:
      'In the Nikāyas and Abhidhamma, *pīti* is an energized, thrilling interest present in 1st and 2nd jhāna (classified under *saṅkhārakkhandha*) that can feel slightly stirring, whereas *sukha* is peaceful hedonic ease (*vedanākkhandha*) that persists alone into 3rd jhāna after *pīti* fades.',
    primarySourceDisproof: 'DN 2; MN 111; AN 5.28; Vism IV',
    quickDiagnosticTest: 'Remember which factor drops at the boundary between 2nd and 3rd jhāna: *pīti* fades; *sukha* remains.',
    argueToExposeIt:
      'Use Buddhaghosa’s desert-traveler simile: seeing the oasis (*pīti*) vs. bathing and drinking cool water (*sukha*).',
  },
  {
    id: 'dist-nirodha-as-death-or-nibbana',
    trapName: 'Equating Nirodha-samāpatti Either with Physical Death or with Final Nibbāna',
    subfield: 'samatha-vipassana-jhana',
    severity: 'Lethal',
    confusedPair: '*Nirodha-samāpatti* vs. physical corpse / *anupādisesa nibbāna*',
    whySmartLearnersFallForIt:
      'All mental formations, perception, and feeling cease in *nirodha-samāpatti*, tempting readers to think the meditator either died or permanently entered final parinibbāna.',
    exactDistinction:
      'MN 43 & MN 44 prove it is NOT death because vitality (*āyu*), bodily heat (*usmā*), and bright sense-faculties persist; and it is NOT final *parinibbāna* because the Anāgāmī or Arahant emerges back into ordinary consciousness according to prior mental determination.',
    primarySourceDisproof: 'MN 43 (Mahāvedalla); MN 44 (Cūḷavedalla); AN 9.34',
    quickDiagnosticTest: 'Ask: "Are *āyu* and *usmā* extinguished, and does the person re-emerge into sensory life?"',
    argueToExposeIt:
      'Cite Dhammadinnā’s three-point differential diagnosis in MN 44 between a dead body and a monk in *saññāvedayitanirodha*.',
  },
  {
    id: 'dist-dry-insight-anti-samadhi',
    trapName: 'Reading AN 4.170 "Vipassanā-First" as Requiring Zero Samādhi',
    subfield: 'samatha-vipassana-jhana',
    severity: 'Subtle',
    confusedPair: 'Vipassanā preceding samatha vs. liberation completely without samādhi',
    whySmartLearnersFallForIt:
      'Modern "dry insight" polemics highlight AN 4.170’s second mode (*vipassanāpubbaṅgamaṃ samathaṃ*) as proof that concentration plays no essential role.',
    exactDistinction:
      'AN 4.170 explicitly states that *after* vipassanā precedes, samatha is cultivated so that the path arises when *both* are developed; likewise Right Concentration (*sammā-samādhi*) remains the eighth factor of every noble path.',
    primarySourceDisproof: 'AN 4.170 (Yuganaddha Sutta); SN 45.8; MN 149',
    quickDiagnosticTest: 'Read all four sentences of AN 4.170 mode 2: does the practitioner skip samatha or develop samatha second?',
    argueToExposeIt:
      'Show that "vipassanā first" specifies *sequence*, not *omission* of concentration.',
  },
  {
    id: 'dist-karma-fatalism-victim-blame',
    trapName: 'Equating Buddhist Kamma with Cosmic Determinism (Pubbekatahetuvāda)',
    subfield: 'kamma-cetana',
    severity: 'Classic',
    confusedPair: 'Conditioned volitional ethics (AN 6.63 / SN 36.21) vs. fatalistic past-causation',
    whySmartLearnersFallForIt:
      'Colloquial English "karma" and Hindu/Jain popular narratives frequently explain every illness, crime, or caste position as inevitable past-life payback.',
    exactDistinction:
      'The Buddha explicitly condemned *pubbekatahetuvāda* in AN 3.61 and MN 101 as destroying moral initiative, and in SN 36.21 enumerated seven non-kammic causes of feeling (humors, climate, lifestyle, external assault) alongside kammic ripening.',
    primarySourceDisproof: 'SN 36.21 (Sīvaka Sutta); AN 3.61 (Titthāyatana Sutta)',
    quickDiagnosticTest: 'Ask: "If someone is assaulted or contracts a flu, does SN 36.21 require attributing that exclusively to past kamma?" Answer: No.',
    argueToExposeIt:
      'Quote SN 36.21’s rebuke: teachers who blame all feelings on past kamma "go beyond what they know personally and beyond what the world recognizes as true."',
  },
  {
    id: 'dist-cetana-as-naive-good-intentions',
    trapName: 'Reducing AN 6.63 Cetanā to "Only Good Intentions Matter, Ignore Consequences"',
    subfield: 'kamma-cetana',
    severity: 'Subtle',
    confusedPair: 'Volitional ethics informed by wisdom vs. reckless "well-meaning" negligence',
    whySmartLearnersFallForIt:
      'Hearing "I declare intention to be kamma," students jump to pure Kantian/subjectivist intention-ethics divorced from empirical harm.',
    exactDistinction:
      'In the Nikāyas, *cetanā* is evaluated alongside delusion (*moha*) and heedlessness (*pamāda*), and MN 61 mandates testing real-world harm to self and others *before, during, and after* acting—meaning willful ignorance of foreseeable harm is itself unwholesome.',
    primarySourceDisproof: 'MN 61 (Ambalaṭṭhika-rāhulovāda); AN 6.63; Vinaya carelessness rules',
    quickDiagnosticTest: 'Check whether an agent investigated foreseeable harm (MN 61) or acted carelessly out of *moha*.',
    argueToExposeIt:
      'Pair AN 6.63 with MN 61: genuine wholesome *cetanā* actively tracks outcomes and halts mid-action when unexpected harm appears.',
  },
  {
    id: 'dist-bright-kamma-is-liberation',
    trapName: 'Confusing "Bright Kamma" (Merit) with Awakening (Kamma-Cessation)',
    subfield: 'kamma-cetana',
    severity: 'Subtle',
    confusedPair: 'Bright wholesome kamma (heavenly rebirth) vs. fourth kamma (ending kamma)',
    whySmartLearnersFallForIt:
      'Since moral practice avoids bad karma and earns good karma, learners assume maximal accumulation of bright karma automatically yields nibbāna.',
    exactDistinction:
      'MN 57 and AN 4.235 distinguish bright kamma (ripening in blissful saṃsāric rebirth) from the fourth kamma—neither dark nor bright—which is the volition of the Noble Eightfold Path aimed at abandoning clinging and exhausting kammic fuel.',
    primarySourceDisproof: 'MN 57 (Kukkuravatika); AN 4.235; MN 117',
    quickDiagnosticTest: 'Does the deed reinforce clinging to pleasant becoming (*bhava-taṇhā*) or relinquish clinging?',
    argueToExposeIt:
      'Remind students of the raft simile (MN 22): even wholesome states are navigated to cross the flood, not hoarded as eternal possessions.',
  },
  {
    id: 'dist-kalama-relativism',
    trapName: 'Reading the Kālāma Sutta as Epistemic Subjectivism ("Believe Whatever Feels True")',
    subfield: 'early-epistemology',
    severity: 'Classic',
    confusedPair: 'Anti-dogmatic empirical-ethical inquiry vs. unconstrained personal relativism',
    whySmartLearnersFallForIt:
      'Truncated internet quotes cite "do not go by tradition... know for yourselves" while omitting the entire normative criterion that immediately follows.',
    exactDistinction:
      'After clearing ten unreliable authorities, AN 3.65 immediately prescribes an objective psychological and communal criterion: test whether greed, hatred, and delusion produce harm and censure by the wise (*viññū*), while non-greed, non-hatred, and non-delusion yield welfare.',
    primarySourceDisproof: 'AN 3.65 (Kesamutti / Kālāma Sutta); MN 95 (Caṅkī)',
    quickDiagnosticTest: 'Quote the second half of AN 3.65’s instruction: *lobha, dosa, moha* and *viññū-garahita/pasattha*.',
    argueToExposeIt:
      'Show that the Buddha never says "if it feels authentic to you, keep it"; he demands testing against the observable poisons of greed, hatred, and delusion.',
  },
  {
    id: 'dist-canki-anti-faith-vs-saddha',
    trapName: 'Equating Early Buddhist Anti-Dogmatism with Rejection of All Saddhā (Confidence)',
    subfield: 'early-epistemology',
    severity: 'Subtle',
    confusedPair: 'Blind dogmatic belief (*amūlikā saddhā*) vs. reasoned/verified confidence (*ākāravatī saddhā*)',
    whySmartLearnersFallForIt:
      'Because AN 3.65 and MN 95 critique blind faith, rationalist readers conclude early Buddhism rejects *saddhā* entirely.',
    exactDistinction:
      'MN 95 and MN 47 sharply distinguish unexamined faith (which is fallible) from *ākāravatī saddhā* (reasoned confidence arising after behavioral audit of the teacher) and *saccānurakkhaṇā* (modestly holding working confidence without dogmatic exclusion) as the very launchpad of the 12-step verification sequence.',
    primarySourceDisproof: 'MN 95 (Caṅkī Sutta); MN 47 (Vīmaṃsaka Sutta); SN 48.10',
    quickDiagnosticTest: 'Ask: "What initiates step 2 of MN 95’s twelve-step awakening sequence?" Answer: *saddhā* grounded in examining purity.',
    argueToExposeIt:
      'Compare blind faith ("only this is true") with scientific working trust ("this teacher’s conduct passes audit; now I will test the method").',
  },
  {
    id: 'dist-avyakata-ignorance-skepticism',
    trapName: 'Interpreting the Unanswered Questions (Avyākata) as Ignorance or Mystical Agnosticism',
    subfield: 'early-epistemology',
    severity: 'Lethal',
    confusedPair: 'Skeptical ignorance ("I don’t know") vs. semantic/pragmatic category rejection (*na upeti*)',
    whySmartLearnersFallForIt:
      'Refusing to say yes or no to "Does the Tathāgata exist after death?" looks superficially like Sañjaya-style skeptical evasion.',
    exactDistinction:
      'In MN 72, the Buddha demonstrates why all four lemmas fail via the extinguished fire analogy: "where did the fire go?" presupposes a false fuel-anchored location (*na upeti* — "it does not apply"). It is diagnostic semantic clarity, not agnostic confusion.',
    primarySourceDisproof: 'MN 72 (Aggivacchagotta); MN 63 (Cūḷamāluṅkya); AN 4.42',
    quickDiagnosticTest: 'Ask: "Does the Buddha say *I don’t know* or *that predication does not apply*?"',
    argueToExposeIt:
      'Contrast Sañjaya Belaṭṭhiputta’s "I don’t think so, nor otherwise..." (DN 2) with the Buddha’s crisp *na upeti* ("does not fit the case") in MN 72.',
  },
  {
    id: 'dist-buddhism-anti-social-escapism',
    trapName: 'Caricaturing Early Buddhism as Monastic Escapism Indifferent to Economics and Justice',
    subfield: 'lay-civic-monastic-ethics',
    severity: 'Classic',
    confusedPair: 'Renunciant soteriology vs. active lay, workplace, and statecraft ethics',
    whySmartLearnersFallForIt:
      'Focus on monastic *bhikkhu* texts leads readers to overlook the Dīgha Nikāya’s extensive civic discourses.',
    exactDistinction:
      'DN 31 codifies mutual employer–worker duties (fair wages, leave, bonuses, health care), DN 5 prescribes state seed/capital distribution to cure crime rather than executions, and DN 27 dismantles birth-caste and divine-right monarchy.',
    primarySourceDisproof: 'DN 31 (Siṅgālovāda); DN 5 (Kūṭadanta); DN 26; DN 27',
    quickDiagnosticTest: 'Ask what King Mahāvijita does in DN 5 instead of executing bandits.',
    argueToExposeIt:
      'Show that dependent origination applies horizontally to poverty and violence just as vertically to craving.',
  },
  {
    id: 'dist-agganna-literal-physics',
    trapName: 'Reading DN 27 (Aggañña Sutta) as Literal Cosmological Dogma Rather Than Satire',
    subfield: 'lay-civic-monastic-ethics',
    severity: 'Lethal',
    confusedPair: 'Ironical anti-Brahmanical parody vs. literal scientific/cosmic history',
    whySmartLearnersFallForIt:
      'Taken out of its conversational frame with two Brahmin novices, the tale of luminous beings eating sweet earth-scum reads like naive mythology.',
    exactDistinction:
      'As Gombrich and Collins show, DN 27 is addressed specifically to Vāseṭṭha and Bhāradvāja to parody Vedic origin-myths (like the *Puruṣa-sūkta* birth of castes from Brahmā’s body) and replace sacred essence with contingent evolution and *Mahāsammata*’s functional wage-contract.',
    primarySourceDisproof: 'DN 27 (Aggañña Sutta opening dialogue with Vāseṭṭha)',
    quickDiagnosticTest: 'Check the immediate dramatic occasion of DN 27: Brahmins insulting Vāseṭṭha for joining a "lower-caste" Saṅgha.',
    argueToExposeIt:
      'Highlight the Buddha’s dry humor in DN 27 noting Brahmins are visibly born from women’s wombs, not Brahmā’s mouth.',
  },
  {
    id: 'dist-upekkha-cold-indifference',
    trapName: 'Equating Brahmavihāra Upekkhā with Emotional Numbness or Stoic Detachment',
    subfield: 'lay-civic-monastic-ethics',
    severity: 'Classic',
    confusedPair: 'Immeasurable *upekkhā* (balanced, non-biased care) vs. callous indifference (*aññāṇupekkhā*)',
    whySmartLearnersFallForIt:
      'Translating *upekkhā* as "detachment" or "indifference" makes the fourth Brahmavihāra sound incompatible with loving-kindness and compassion.',
    exactDistinction:
      '*Upekkhā* literally means "looking over/upon with balance"—standing squarely alongside *mettā, karuṇā,* and *muditā* as an antidote to partiality, resentment, and clinging control, while callous apathy is explicitly labeled its "near enemy" (*āsannapaccatthika*).',
    primarySourceDisproof: 'DN 13; MN 7; AN 6.13; Visuddhimagga IX',
    quickDiagnosticTest: 'Ask: "Can an awakened teacher possess *upekkhā* while tirelessly teaching out of *karuṇā*?" Yes.',
    argueToExposeIt:
      'Explain *upekkhā* as an emergency surgeon’s calm steadiness—deeply committed to healing (*karuṇā*) without panicking or playing favorites.',
  },
  {
    id: 'dist-sotapanna-no-asmimana',
    trapName: 'Assuming Stream-Entry Eliminates All "I Am" Conceit (Asmimāna)',
    subfield: 'soteriological-fruition',
    severity: 'Lethal',
    confusedPair: '*Sakkāya-diṭṭhi* (Fetter 1, cut at Stream-Entry) vs. *Māna / Asmimāna* (Fetter 8, cut at Arahantship)',
    whySmartLearnersFallForIt:
      'Since a Stream-enterer sees *anattā* directly and breaks *sakkāya-diṭṭhi*, students infer that all ego-sense ("I am") vanishes immediately.',
    exactDistinction:
      'In SN 22.89 (Khemaka Sutta), a noble trainee free of *sakkāya-diṭṭhi* still experiences subtle, non-conceptual "I am" (*asmimāna*) like faint soap-scent in laundered cloth until the eighth fetter falls at Arahantship.',
    primarySourceDisproof: 'SN 22.89 (Khemaka Sutta); AN 10.13 (Saṃyojana Sutta)',
    quickDiagnosticTest: 'Compare the Fetter numbers: *sakkāya-diṭṭhi* is Fetter 1; *māna* is Fetter 8.',
    argueToExposeIt:
      'Use Khemaka’s laundered-cloth analogy to separate conceptual wrong-belief from lingering visceral habit.',
  },
  {
    id: 'dist-arahant-immune-to-pain-or-needing-riddhi',
    trapName: 'Assuming Arahants Feel No Physical Pain or Must Possess Formless Powers',
    subfield: 'soteriological-fruition',
    severity: 'Subtle',
    confusedPair: 'Mental suffering (*domanassa* / 2nd dart) vs. bodily pain (*dukkha-vedanā* / 1st dart); *paññā-vimutta* vs. *ubhatobhāga-vimutta*',
    whySmartLearnersFallForIt:
      'Saying "the Arahant has ended all *dukkha*" tempts learners into thinking awakened beings never suffer bodily injury or must all exhibit telepathy and formless spheres.',
    exactDistinction:
      'Iti 44 (*sa-upādisesa nibbāna*) and SN 36.6 prove the living Arahant still feels physical pain from intact sense faculties without mental anguish; and MN 70 + SN 12.70 prove *paññā-vimutta* Arahants attain full liberation without psychic powers or *arūpa* realms.',
    primarySourceDisproof: 'Itivuttaka 44; SN 36.6 (Sallatha); SN 12.70 (Susīma); MN 70',
    quickDiagnosticTest: 'Ask Susīma’s question from SN 12.70: "Do you possess divine eye or formless spheres?" "No, friend, we are *paññā-vimutta*."',
    argueToExposeIt:
      'Separate existential-reactive suffering (eradicated) from nociceptive bodily sensation (persisting until *parinibbāna*).',
  },
];
