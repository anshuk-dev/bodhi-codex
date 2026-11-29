import type {
  CoreConcept,
  LexiconEntry,
  SubfieldOverview,
} from '../../../types/philosophy.ts';

export const addedPrimarySources: string[] = [
  'Majjhima Nikāya 117 (Mahācattārīsaka Sutta — The Great Forty on Noble Eightfold Path)',
  'Majjhima Nikāya 44 (Cūḷavedalla Sutta — Dhammadinnā on Aggregates & Threefold Training)',
  'Majjhima Nikāya 118 (Ānāpānasati Sutta — Mindfulness of Breathing & Seven Bojjhaṅgas)',
  'Majjhima Nikāya 111 (Anupada Sutta — Sāriputta’s Step-by-Step Analysis of Jhānas)',
  'Majjhima Nikāya 121 (Cūḷasuññata Sutta — Gradual Descent into Emptiness)',
  'Majjhima Nikāya 57 (Kukkuravatika Sutta — Dog-Duty Ascetic & Fourfold Kamma)',
  'Majjhima Nikāya 136 (Mahākammavibhaṅga Sutta — Great Exposition of Action & Nuance)',
  'Majjhima Nikāya 47 (Vīmaṃsaka Sutta — Testing the Buddha’s Awakened Claims)',
  'Majjhima Nikāya 61 (Ambalaṭṭhika-rāhulovāda Sutta — Ethics as Mirror Reflection)',
  'Aṅguttara Nikāya 4.170 (Yuganaddha Sutta — Four Modes of Coupling Samatha & Vipassanā)',
  'Aṅguttara Nikāya 3.99 (Loṇaphala Sutta — The Lump of Salt & Moral Dilution)',
  'Saṃyutta Nikāya 55.7 (Veḷudvāreyya Sutta — Golden Rule & Stream-Entry Ethics)',
];

export const subfields: SubfieldOverview[] = [
  {
    id: 'eightfold-path',
    name: 'Noble Eightfold Path (Ariya Aṭṭhaṅgika Magga)',
    summary:
      'Analysis of the Buddhist path not as a rigid linear staircase from morality to wisdom, but as a reciprocally conditioning cybernetic loop governed by Right View (sammā-diṭṭhi), Right Effort (sammā-vāyāma), and Right Mindfulness (sammā-sati), culminating in the tenfold supramundane path (MN 117).',
    coreTension:
      'Whether sīla, samādhi, and paññā operate sequentially (first perfect ethics, then concentration, then wisdom) or as mutually reinforcing feedback loops where mundane conceptual Right View launches ethical praxis, which matures into supramundane direct-seeing Right View.',
    whyOftenOverlooked:
      'Introductory summaries flatten the Eightfold Path into a static laundry list of Sunday-school virtues, missing MN 117’s distinction between sāsava (tainted/meritorious) and anāsava (taintless/supramundane) factors and the structural trio of diṭṭhi-vāyāma-sati running behind every factor.',
  },
  {
    id: 'satipatthana-anapanasati',
    name: 'Satipaṭṭhāna & Ānāpānasati Praxis',
    summary:
      'The phenomenological architecture of mindfulness across the Four Establishments (kāya, vedanā, citta, dhammā) and the sixteen-step breath contemplation (MN 10, DN 22, MN 118), showing how bare cognitive framing transitions into vipassanā insight and the Seven Awakening Factors (bojjhaṅga).',
    coreTension:
      'Whether sati means passive, non-judgmental "bare attention" in the modern sense or active, evaluative remembering (anussati) paired with sampajañña (clear comprehension) and ātāpī (ardency) that deliberately cultivates wholesome states and discerns conditioned arising.',
    whyOftenOverlooked:
      'Popular mindfulness strips sati of sampajañña, internal/external (ajjhatta-bahiddhā) observation, and its culminating dhammānupassanā integration with the Hindrances, Aggregates, Sense-Bases, Awakening Factors, and Four Noble Truths.',
  },
  {
    id: 'samatha-vipassana-jhana',
    name: 'Samatha–Vipassanā & Jhāna/Arūpa States',
    summary:
      'Mapping the contemplative spectrum from overcoming the five hindrances (nīvaraṇa) into the four rūpa jhānas, the four formless spheres (arūpa āyatanas), and the cessation of perception and feeling (nirodha-samāpatti), alongside AN 4.170’s four modes of coupling calm and insight.',
    coreTension:
      'Whether full jhānic absorption is indispensable prior to liberating insight (paññā) or whether insight can precede/co-arise with calm, and how deep cessation states avoid collapsing into non-Buddhist yogic eternalism or physicalistic unconsciousness.',
    whyOftenOverlooked:
      'Modern "dry insight" (sukkha-vipassanā) vs. "jhāna-first" polemics often obscure the canonical pluralism of AN 4.170 and MN 111’s meticulous vipassanā-within-jhāna observation of mental factors.',
  },
  {
    id: 'kamma-cetana',
    name: 'Kamma as Ethicized Cetanā & Non-Fatalism',
    summary:
      'The Buddha’s radical interiorization of kamma from Vedic ritual precision and Jain physical particle-karma into intentional volition (cetanā, AN 6.63), paired with non-deterministic causal pluralism (SN 36.21) and non-linear fruit maturation (AN 3.99, MN 136).',
    coreTension:
      'Maintaining rigorous moral accountability across lifetimes without sliding into either pubbekatahetuvāda (kammic fatalism that everything felt is due to past action) or moral antinomianism (annihilationism).',
    whyOftenOverlooked:
      'Colloquial uses of "karma" reduce it to cosmic fatalism or mechanical tit-for-tat bookkeeping, ignoring SN 36.21’s explicit list of seven non-kammic causes of feeling and MN 136’s warning against simplistic one-to-one action-rebirth predictions.',
  },
  {
    id: 'early-epistemology',
    name: 'Early Epistemology & Truth-Guarding',
    summary:
      'Empirical, pragmatic, and fallibilist epistemology in the Nikāyas: the Kālāma criterion (AN 3.65), Caṅkī’s twelve-stage progression from guarding truth (saccānurakkhaṇā) to direct realization (MN 95), teacher-testing (MN 47), and the anatomy of conceptual proliferation (papañca, MN 18).',
    coreTension:
      'Resisting blind dogmatic authority (anussava, paramparā) and speculative logic (takka) without collapsing into relativistic "believe whatever feels good to you" individualism.',
    whyOftenOverlooked:
      'The Kālāma Sutta is routinely misquoted out of context as a charter for radical personal relativism, ignoring its immediate normative criterion (testing actions against greed, hatred, and delusion in dialogue with the wise) and MN 95’s disciplined distinction between preserving truth and awakening to truth.',
  },
  {
    id: 'lay-civic-monastic-ethics',
    name: 'Lay, Civic & Monastic Ethics',
    summary:
      'The social, political, and interpersonal architecture of early Buddhism: reciprocal household duties (DN 31), structural anti-poverty statecraft (DN 5), satirical deconstruction of caste and divine kingship (DN 27), the Golden Rule (SN 55.7), and the Brahmavihāras.',
    coreTension:
      'Bridging world-renouncing monastic soteriology (Vinaya) with constructive socio-economic, ecological, and civic ethics for householders and rulers without reducing Dharma to mere bourgeois respectability.',
    whyOftenOverlooked:
      'Stereotypes of early Buddhism as purely solitary ascetic escapism overlook DN 5’s analysis of crime as economic deprivation, DN 27’s proto-contractarian kingship, and DN 31’s dense web of horizontal social obligations.',
  },
  {
    id: 'soteriological-fruition',
    name: 'Soteriological Fruition Models',
    summary:
      'The four noble stages of liberation (Sotāpanna, Sakadāgāmī, Anāgāmī, Arahant), the progressive severance of the ten fetters (saṃyojana), typologies of liberation (ubhatobhāga-vimutta vs. paññā-vimutta; saddhānusārī vs. dhammānusārī), and the two aspects of nibbāna.',
    coreTension:
      'Explaining how an enlightened agent continues to act, teach, and feel physical pain (sa-upādisesa nibbāna) without generating new kammic clinging, and how subtle residual conceit (māna, SN 22.89) persists even in advanced stages short of Arahantship.',
    whyOftenOverlooked:
      'Accounts of awakening often treat enlightenment as an all-or-nothing binary event, ignoring the finely graded psychological diagnostics of the ten fetters and the distinct cognitive/affective profiles of Stream-enterers, Non-returners, and Arahants.',
  },
];

export const addedLexicon: LexiconEntry[] = [
  {
    term: 'Sammā-diṭṭhi',
    transliteration: 'सम्मादिट्ठि / सम्यग्दृष्टि',
    tradition: 'Pāli Nikāyas',
    meaning: 'Right View; bifurcated in MN 117 into mundane meritorious view (acknowledging kamma and rebirth) and supramundane taintless insight into the Four Noble Truths.',
    source: 'MN 117 (Mahācattārīsaka Sutta)',
    contrastTerm: 'Micchā-diṭṭhi (Wrong View) / Diṭṭhupādāna (clinging to views)',
    teachingCue: 'Never treat Right View as a mere creed; distinguish compass-level ethical trust from direct experiential seeing.',
  },
  {
    term: 'Sāsava vs. Anāsava',
    transliteration: 'सासव — अनासव',
    tradition: 'Pāli Nikāyas',
    meaning: 'Affected by influxes/taints (leading to meritorious rebirth) versus taint-free, supramundane (lokuttara), leading directly to nibbāna.',
    source: 'MN 117',
    contrastTerm: 'Puññabhāgiya (merit-partaking) vs. Ariya-lokuttara',
    teachingCue: 'Each of the first five path factors has a twin: one keeps you safe inside saṃsāra, the other steps off the wheel.',
  },
  {
    term: 'Sampajañña',
    transliteration: 'सम्पजञ्ञ / संप्रजन्य',
    tradition: 'Pāli Nikāyas',
    meaning: 'Clear comprehension or situational discernment (purpose, suitability, domain, non-delusion) paired inseparably with sati.',
    source: 'MN 10; DN 22; MN 119',
    contrastTerm: 'Muṭṭhassacca (forgetfulness / muddled awareness)',
    teachingCue: 'If sati holds the frame steady, sampajañña reads what is happening inside the frame and why it matters.',
  },
  {
    term: 'Ātāpī',
    transliteration: 'आतापी',
    tradition: 'Pāli Nikāyas',
    meaning: 'Ardent, energetically diligent; the sustained wholesome heat (viriya) that burns away unwholesome tendencies in satipaṭṭhāna.',
    source: 'MN 10 (Satipaṭṭhāna refrain)',
    contrastTerm: 'Kosajja (indolence) or attakilamatha (self-mortification)',
    teachingCue: 'Disproves the cliché that early Buddhist mindfulness is sleepy or passive relaxation.',
  },
  {
    term: 'Bojjhaṅga',
    transliteration: 'बोज्झङ्ग / बोध्यङ्ग',
    tradition: 'Pāli Nikāyas',
    meaning: 'Seven Factors of Awakening: sati, dhammavicaya, viriya, pīti, passaddhi, samādhi, upekkhā—grouped into arousing and calming triads.',
    source: 'SN 46 (Bojjhaṅga-saṃyutta); MN 118',
    contrastTerm: 'Pañca-nīvaraṇāni (Five Hindrances)',
    teachingCue: 'Teach them as a balanced thermostat: investigation, energy, and rapture lift a sluggish mind; tranquility, concentration, and equanimity cool an agitated one, while mindfulness regulates both.',
  },
  {
    term: 'Nīvaraṇa',
    transliteration: 'नीवरण / नीवारण',
    tradition: 'Pāli Nikāyas',
    meaning: 'The Five Hindrances obstructing both jhāna and liberating wisdom: kāmacchanda, vyāpāda, thīna-middha, uddhacca-kukkucca, vicikicchā.',
    source: 'DN 2; MN 10; SN 46.55 (Saṅgārava)',
    contrastTerm: 'Jhānaṅga (five jhāna factors)',
    teachingCue: 'Use the five water-bowl similes from SN 46.55 (dyed, boiling, mossy, wind-rippled, muddy water).',
  },
  {
    term: 'Vitakka & Vicāra',
    transliteration: 'वितक्क — विचार',
    tradition: 'Pāli Nikāyas',
    meaning: 'Initial application (placing attention) and sustained examination/rubbing of mind on its object; prominent in the first jhāna and quieted in the second.',
    source: 'DN 2; MN 43; MN 111',
    contrastTerm: 'Ariyo tuṇhībhāvo (noble silence of the second jhāna)',
    teachingCue: 'Distinguish jhānic vitakka-vicāra (gentle placement/inspection on the meditation sign) from discursive daydreaming (kāma-vitakka).',
  },
  {
    term: 'Pīti vs. Sukha',
    transliteration: 'पीति — सुख',
    tradition: 'Pāli Nikāyas',
    meaning: 'Rapture/energetic delight (mental interest/thrill, a saṅkhāra) versus serene bodily-mental bliss/ease (vedanā); pīti fades in third jhāna leaving pure sukha.',
    source: 'DN 2; MN 111; Vism IV',
    contrastTerm: 'Domanassa (mental grief) / Dukkha-vedanā',
    teachingCue: 'The desert traveler simile: spotting the oasis in the distance is pīti; drinking and bathing in the cool water is sukha.',
  },
  {
    term: 'Yuganaddha',
    transliteration: 'युगनद्ध',
    tradition: 'Pāli Nikāyas',
    meaning: 'Yoked together / coupled; specifically the simultaneous harnessing of samatha (calm) and vipassanā (insight) as one of four paths to Arahantship.',
    source: 'AN 4.170 (Yuganaddha Sutta)',
    contrastTerm: 'One-sided samatha-only or dry intellectual speculation',
    teachingCue: 'Like two oxen pulling a single cart: sometimes calm leads, sometimes insight leads, sometimes they pull abreast.',
  },
  {
    term: 'Nirodha-samāpatti',
    transliteration: 'निरोधसमापत्ति (सञ्ञावेदयितनिरोध)',
    tradition: 'Pāli Nikāyas',
    meaning: 'Attainment of the cessation of perception and feeling; accessible only to Anāgāmīs and Arahants mastering both samatha and vipassanā.',
    source: 'MN 43; MN 44; MN 111; AN 9.34',
    contrastTerm: 'Asaññasatta (mindless gods) or physical death',
    teachingCue: 'Unlike death, bodily heat and life-faculty persist while verbal, bodily, and mental formations temporarily cease.',
  },
  {
    term: 'Pubbekatahetuvāda',
    transliteration: 'पुब्बेकतहेतुवाद',
    tradition: 'Pāli Nikāyas',
    meaning: 'The rejected fatalistic doctrine (associated with Jains/Nigaṇṭhas in MN 101 and AN 3.61) that every present experience is solely caused by past kamma.',
    source: 'AN 3.61 (Titthāyatana); SN 36.21 (Sīvaka)',
    contrastTerm: 'Idappaccayatā (multi-factor present conditionality)',
    teachingCue: 'The Buddha explicitly condemns kammic fatalism as destroying moral agency.',
  },
  {
    term: 'Ahosi-kamma',
    transliteration: 'अहोसिकम्म',
    tradition: 'Pāli Nikāyas / Commentarial',
    meaning: 'Lapsed or defunct kamma whose causal window has passed without ripening (e.g., eclipsed by enlightenment or overwhelming counter-conditions).',
    source: 'MN 136; AN 3.99 (implicit principle); Patisambhidāmagga',
    contrastTerm: 'Ānantariya-kamma (actions with immediate next-life result)',
    teachingCue: 'Refutes mechanical karma-determinism: ripening depends on supporting conditions, just as a seed needs soil and water.',
  },
  {
    term: 'Saccānurakkhaṇā',
    transliteration: 'सच्चानुरक्खणा',
    tradition: 'Pāli Nikāyas',
    meaning: 'Guarding/preserving the truth—claiming "I have confidence in this" rather than dogmatically declaring "Only this is true, all else is foolish."',
    source: 'MN 95 (Caṅkī Sutta)',
    contrastTerm: 'Saccānubodha (awakening to truth) & Saccānupatti (final attainment)',
    teachingCue: 'Intellectual honesty before verification: hold faith or hypotheses transparently without epistemic overclaiming.',
  },
  {
    term: 'Sandiṭṭhiko & Ehipassiko',
    transliteration: 'सन्दिट्ठिको — एहिपस्सिको',
    tradition: 'Pāli Nikāyas',
    meaning: 'Directly visible in this very life and inviting empirical inspection ("come and see!"), two classical attributes of the Dhamma.',
    source: 'DN 16; SN 11.3; AN 3.70',
    contrastTerm: 'Itikirā / Paramparā (hearsay / unbroken tradition)',
    teachingCue: 'Epistemic confidence grounded in testability rather than esoteric secrecy.',
  },
  {
    term: 'Papañca',
    transliteration: 'पपञ्च / प्रपञ्च',
    tradition: 'Pāli Nikāyas',
    meaning: 'Conceptual proliferation; the runaway cascade from contact and feeling into perception, thought, and ego-centered craving/conceit/views.',
    source: 'MN 18 (Madhupiṇḍika Sutta); DN 21',
    contrastTerm: 'Nippapañca (freedom from conceptual proliferation, nibbāna)',
    teachingCue: 'In MN 18, notice the grammar shifts from passive ("eye-consciousness arises") to active takeover once papañca-saññā-saṅkhā assail the person.',
  },
  {
    term: 'Saṅgaha-vatthu',
    transliteration: 'सङ्गहवत्थु',
    tradition: 'Pāli Nikāyas',
    meaning: 'Four Bases of Social Solidarity/Integration: generosity (dāna), kindly speech (peyyavajja), beneficial action (atthacariyā), and impartiality/equal respect (samānattatā).',
    source: 'DN 31 (Siṅgālovāda); AN 4.32',
    contrastTerm: 'Four Agatis (biases: desire, anger, delusion, fear)',
    teachingCue: 'Social glue of early Buddhist civic ethics—not mere charity, but shared standing (samānattatā).',
  },
  {
    term: 'Mahāsammata',
    transliteration: 'महासम्मत',
    tradition: 'Pāli Nikāyas',
    meaning: '"Acclaimed by the Great Multitude"—the first ruler elected by social compact in Aggañña Sutta to curb theft and punish fairly.',
    source: 'DN 27 (Aggañña Sutta)',
    contrastTerm: 'Divine-right kingship or Vedic Puruṣa-sūkta caste hierarchy',
    teachingCue: 'Frames political legitimacy as functional wage-contract (a share of rice for maintaining justice), not cosmic birth-right.',
  },
  {
    term: 'Brahmavihāra',
    transliteration: 'ब्रह्मविहार',
    tradition: 'Pāli Nikāyas',
    meaning: 'Four Sublime Abodes (mettā, karuṇā, muditā, upekkhā) cultivated as boundless mental liberations (cetovimutti), reinterpreting "living with Brahmā" ethically.',
    source: 'DN 13 (Tevijja); MN 7; Sn 1.8',
    contrastTerm: 'Vedic sacrificial union with Brahmā via ritual',
    teachingCue: 'Subverts Brahmin soteriology: to reach Brahmā’s realm—and beyond—cultivate boundless goodwill, not animal sacrifice.',
  },
  {
    term: 'Saṃyojana',
    transliteration: 'संयोजन',
    tradition: 'Pāli Nikāyas',
    meaning: 'Ten Fetters binding beings to rebirth: five lower (orambhāgiya) fetters binding to kāmaloka, and five higher (uddhambhāgiya) fetters binding to rūpa/arūpa realms.',
    source: 'AN 10.13; MN 64; DN 33',
    contrastTerm: 'Āsavas (taints) & Anusayas (latent tendencies)',
    teachingCue: 'Use the ten fetters as a diagnostic grid distinguishing Sotāpanna (1–3), Anāgāmī (1–5), and Arahant (1–10).',
  },
  {
    term: 'Ubhatobhāga-vimutta',
    transliteration: 'उभतोभागविमुत्त',
    tradition: 'Pāli Nikāyas',
    meaning: '"Liberated in both ways"—an Arahant who has mastered the formless meditative liberations (vimokkhas) AND destroyed the āsavas through wisdom.',
    source: 'MN 70 (Kīṭāgiri Sutta); DN 15',
    contrastTerm: 'Paññā-vimutta (liberated by wisdom without formless attainments)',
    teachingCue: 'Proves that full awakening does not require the arūpa spheres, even though mastering both marks an extra meditative capacity.',
  },
];

export const addedConcepts: CoreConcept[] = [
  // eightfold-path (5)
  {
    id: 'threefold-training-sikkha',
    name: 'Threefold Training (Tisikkhā: Sīla–Samādhi–Paññā)',
    tier: 'Basic',
    subfield: 'eightfold-path',
    definition:
      'The functional grouping of the Eightfold Path into Higher Ethics (adhisīla-sikkhā: Right Speech, Action, Livelihood), Higher Mind (adhicitta-sikkhā: Right Effort, Mindfulness, Concentration), and Higher Wisdom (adhipaññā-sikkhā: Right View, Right Intention), as articulated by Bhikkhunī Dhammadinnā in MN 44.',
    intuitiveAnalogy:
      'Like clearing brush (ethics), steadying a surveyor’s tripod (concentration), and reading the terrain accurately through the lens (wisdom)—a steadier tripod improves sight, and clearer sight reveals better places to clear brush.',
    mechanism:
      'Ethics stabilizes interpersonal remorse (avippaṭisāra) and sensory restraint; concentration stabilizes attention free of hindrances; wisdom cuts off ignorance (avijjā) and retroactively purifies ethical conduct from subtle craving or pride.',
    nuanceAndEdgeCases:
      'In MN 44, Dhammadinnā notes that the Eightfold Path is NOT included under the Three Aggregates of Training as a part-whole inclusion in reverse; rather, the Three Trainings encompass the Eightfold Path factors (sīla = 3,4,5; samādhi = 6,7,8; paññā = 1,2), showing paññā stands functionally at the root despite being listed first.',
    argueAndTeachPlaybook:
      'Refute the claim that ethics is merely a dispensable preliminary ladder: cite AN 3.88–89 and MN 117 to show that matured wisdom preserves ethics effortlessly while mundane Right View already shapes ethical intention.',
    linkedConceptIds: ['ariyo-atthangiko-maggo', 'samma-ditthi-forerunner', 'sasava-vs-anasava-magga'],
    linkedSuiteIds: ['buddhavacana-nikayas', 'theravada-abhidhamma'],
    primarySource: 'MN 44 (Cūḷavedalla Sutta); AN 3.88–90 (Sikkhā Suttas)',
    recallAnchor: 'MN 44 reverses the order: Sīla (3–5), Samādhi (6–8), Paññā (1–2) mutually sustain one another.',
  },
  {
    id: 'sasava-vs-anasava-magga',
    name: 'Sāsava vs. Anāsava Path Factors (MN 117)',
    tier: 'Advanced',
    subfield: 'eightfold-path',
    definition:
      'The Mahācattārīsaka Sutta’s structural bifurcation of the first five path factors into two tiers: tainted/meritorious factors (sāsava, puññabhāgiya) that ripen in favorable rebirth, and noble, taintless, supramundane factors (ariyo anāsavo lokuttaro) directly constituting the liberating path.',
    intuitiveAnalogy:
      'Mundane Right View is like obeying highway laws to reach a nicer city within the country; supramundane Right View is the passport control that lets you exit the border of saṃsāra altogether.',
    mechanism:
      'Mundane Right View affirms kamma, generosity, and moral accountability; supramundane Right View is direct wisdom (paññindriya) seeing the Four Noble Truths while the noble path arises. Correspondingly, mundane ethics avoids harm for merit, whereas supramundane ethics is the immediate mental abstention (virati) accompanying the noble path.',
    nuanceAndEdgeCases:
      'MN 117 famously adds two fruition factors beyond the eight—Right Knowledge (sammā-ñāṇa) and Right Liberation (sammā-vimutti)—distinguishing the tenfold Arahant from the eightfold trainee (sekha).',
    argueAndTeachPlaybook:
      'Use MN 117 against both hyper-secularists (who deny kamma/rebirth as part of mundane Right View) and traditional moralists (who equate doing good deeds for heaven with nibbānic insight).',
    linkedConceptIds: ['samma-ditthi-forerunner', 'threefold-training-sikkha', 'miccha-vimutti-vs-samma-vimutti'],
    linkedSuiteIds: ['buddhavacana-nikayas', 'early-sectarianism'],
    primarySource: 'MN 117 (Mahācattārīsaka Sutta)',
    recallAnchor: 'Two tiers of Path 1–5: Sāsava (meritorious rebirth) vs. Anāsava Lokuttara (nibbānic liberation).',
  },
  {
    id: 'miccha-vimutti-vs-samma-vimutti',
    name: 'Tenfold Arahant Path: Sammā-ñāṇa & Sammā-vimutti',
    tier: 'Expert',
    subfield: 'eightfold-path',
    definition:
      'The canonical completion of the Eightfold Path into a tenfold path for the consummate one (asekha), adding Right Knowledge (sammā-ñāṇa) and Right Liberation (sammā-vimutti) to counter counterfeit meditative releases (micchā-vimutti).',
    intuitiveAnalogy:
      'Eight tools construct and sail the ship; the ninth is arriving and knowing the anchor is dropped; the tenth is stepping onto dry land.',
    mechanism:
      'MN 117 defines twenty wrong factors (ten unwholesome paths culminating in wrong knowledge and wrong liberation—mistaking temporary jhāna or annihilationist dogma for final freedom) against twenty bright factors culminating in direct reviewing knowledge (paccavekkhaṇa-ñāṇa) and unshakeable freedom of mind (akuppā cetovimutti).',
    nuanceAndEdgeCases:
      'This explains why early Buddhism calls the trainee’s practice "eight-factored" (sekha-paṭipadā) while the fully awakened Arahant embodies ten factors (asekha-dhammā), showing liberation is not an add-on outside the path’s causal grammar.',
    argueAndTeachPlaybook:
      'Deploy MN 117 when someone claims "the path ends before enlightenment, so enlightenment has no ethical or epistemic standards." Show that Right Knowledge and Right Liberation are structured against micchā-ñāṇa.',
    linkedConceptIds: ['sasava-vs-anasava-magga', 'ariyo-atthangiko-maggo', 'four-stages-awakening'],
    linkedSuiteIds: ['theravada-abhidhamma'],
    primarySource: 'MN 117; AN 10.103–122; DN 33 (Dasuttara)',
    recallAnchor: 'Sekha = 8 factors; Asekha (Arahant) = 10 factors (+ sammā-ñāṇa & sammā-vimutti).',
  },
  {
    id: 'samma-vayama-four-endeavors',
    name: 'Sammā-vāyāma (Four Right Endeavors / Sammappadhāna)',
    tier: 'Intermediate',
    subfield: 'eightfold-path',
    definition:
      'The fourfold regulatory discipline of mental energy: preventing unarisen unwholesome states (saṃvara), abandoning arisen unwholesome states (pahāna), arousing unarisen wholesome states (bhāvanā), and maintaining/maturing arisen wholesome states (anurakkhaṇā).',
    intuitiveAnalogy:
      'An ecosystem manager who locks out invasive weeds, uproots existing ones, plants native crops, and irrigates what has sprouted.',
    mechanism:
      'Rather than brute willpower, Right Effort pairs sense-restraint (indriya-saṃvara) with five practical techniques for subduing distracting thoughts (MN 20 Vitakkasaṇṭhāna: replacing, examining danger, ignoring, tracing causal root, and—only as a last resort—clenching teeth to crush mind with mind).',
    nuanceAndEdgeCases:
      'In SN 46.53 (Aggi Sutta), excessive viriya when the mind is already agitated acts like piling wet logs or fanning a raging fire; Right Effort therefore requires tuning energy to the mind’s current state, like Soṇa’s lute strings (AN 6.55).',
    argueAndTeachPlaybook:
      'Counter the caricature of meditation as willpower strain by citing Soṇa’s lute (AN 6.55) and MN 20’s five-tier escalation ladder.',
    linkedConceptIds: ['ariyo-atthangiko-maggo', 'five-nivaranas-hindrances', 'seven-bojjhanga-awakening-factors'],
    linkedSuiteIds: ['buddhavacana-nikayas'],
    primarySource: 'MN 117; MN 20 (Vitakkasaṇṭhāna); AN 4.13; AN 6.55 (Soṇa)',
    recallAnchor: 'Prevent, Abandon, Arouse, Maintain—tuned like Soṇa’s lute strings.',
  },
  {
    id: 'kalyanamitta-ethical-friendship',
    name: 'Kalyāṇamittatā (Spiritual Friendship as the Whole Path)',
    tier: 'Basic',
    subfield: 'eightfold-path',
    definition:
      'The relational condition declared in SN 45.2 (Upaḍḍha Sutta) to be not half, but the entirety (sakalam eva) of the noble life, because admirable companionship sparks, models, and sustains the Eightfold Path.',
    intuitiveAnalogy:
      'Just as dawn precedes sunrise as the unmistakable herald, spiritual friendship is the atmospheric condition in which the Eightfold Path reliably dawns (SN 45.49).',
    mechanism:
      'Externally, hearing the Dhamma from a wise friend (paratoghosa) combines with internal wise attention (yoniso manasikāra, MN 43) to generate Right View; community (saṅgha) mirrors blind spots and stabilizes ethical conduct.',
    nuanceAndEdgeCases:
      'The Buddha corrects Ānanda’s claim that friendship is half the holy life by noting that even his own teaching functions as kalyāṇamittatā for beings subject to birth and aging—yet friendship never replaces personal exertion (Dhp 276: Tathāgatas only point the way).',
    argueAndTeachPlaybook:
      'Use SN 45.2 to dismantle hyper-individualist myths of the solitary "lone-wolf" yogi in early Buddhism.',
    linkedConceptIds: ['ariyo-atthangiko-maggo', 'yoniso-manasikara-wise-attention', 'sigalovada-six-directions'],
    linkedSuiteIds: ['councils-and-canonization', 'engaged-buddhism-ecophilosophy'],
    primarySource: 'SN 45.2 (Upaḍḍha Sutta); SN 45.49; AN 8.54 (Dīghajāṇu)',
    recallAnchor: 'SN 45.2: Not half the holy life—the whole (sakalam eva) of it, heralding the Path like dawn.',
  },

  // satipatthana-anapanasati (5)
  {
    id: 'atapi-sampajano-satima',
    name: 'Ātāpī–Sampajāno–Satimā (The Cognitive Triad of Mindfulness)',
    tier: 'Intermediate',
    subfield: 'satipatthana-anapanasati',
    definition:
      'The invariable triple qualifier of satipaṭṭhāna practice in MN 10: ardent (ātāpī), clearly comprehending (sampajāno), and mindful (satimā), operating while subduing worldly greed and grief (vineyya loke abhijjhā-domanassaṃ).',
    intuitiveAnalogy:
      'A careful naturalist in the field: energized enough not to doze off (ātāpī), contextually literate about what species is before them (sampajāno), and keeping steady lens-memory on the specimen (satimā).',
    mechanism:
      'Sati remembers and sustains the phenomenological frame without drifting; sampajañña evaluates purpose, suitability, meditation domain, and non-delusion; ātāpī supplies ethical urgency so observation is transformative rather than voyeuristic.',
    nuanceAndEdgeCases:
      'Modern definitions of mindfulness as purely non-evaluative, value-neutral present-moment awareness clash with both sampajañña (which explicitly discriminates wholesome from unwholesome) and vineyya abhijjhā-domanassaṃ (active attenuation of craving and aversion).',
    argueAndTeachPlaybook:
      'Cite MN 10’s exact opening formula whenever contemporary mindfulness claims that Buddhist sati is strictly passive and amoral.',
    linkedConceptIds: ['satipatthana-four-foundations', 'anapanasati-sixteen-steps', 'yoniso-manasikara-wise-attention'],
    linkedSuiteIds: ['buddhist-modernism-reform', 'neuroscience-secular-ai-now'],
    primarySource: 'MN 10 (Satipaṭṭhāna Sutta); DN 22 (Mahāsatipaṭṭhāna)',
    recallAnchor: 'Three engines of MN 10: Ātāpī (ardency) + Sampajāno (clear comprehension) + Satimā (presence).',
  },
  {
    id: 'ajjhatta-bahiddha-contemplation',
    name: 'Ajjhatta–Bahiddhā (Internal & External Observation)',
    tier: 'Advanced',
    subfield: 'satipatthana-anapanasati',
    definition:
      'The Satipaṭṭhāna refrain requiring contemplation of body, feelings, mind, and dhammas internally (ajjhattaṃ), externally (bahiddhā), and both internally and externally (ajjhatta-bahiddhā), paired with observing arising, passing away, and both.',
    intuitiveAnalogy:
      'Studying meteorology not only in your own courtyard but across neighboring valleys until you recognize weather as an impersonal atmospheric system rather than "my private storm."',
    mechanism:
      'By inferentially or perceptually recognizing the same impermanent processes in other beings (bahiddhā), practitioners dissolve solipsistic self-reference ("my body," "my anger") and recognize impersonal conditionality (samudaya-vaya-dhammānupassī) culminating in non-clinging (anissito ca viharati).',
    nuanceAndEdgeCases:
      'Commentaries debate whether bahiddhā means observing other people’s bodies/states by bodily signs (or telepathic knowledge) or external sense objects; the Vibhaṅga reads it straightforwardly as observing another person’s body/feelings/mind, directly linking satipaṭṭhāna to intersubjective de-reification.',
    argueAndTeachPlaybook:
      'Point to the MN 10 refrain to show that mindfulness culminates in anattā and non-clinging ("clinging to nothing in the world"), not heightened narcissism.',
    linkedConceptIds: ['satipatthana-four-foundations', 'vedananupassana-affective-tone', 'dhammanupassana-hindrances-aggregates'],
    linkedSuiteIds: ['theravada-abhidhamma', 'engaged-buddhism-ecophilosophy'],
    primarySource: 'MN 10 refrain; Vibhaṅga (Satipaṭṭhānavibhaṅga)',
    recallAnchor: 'MN 10 refrain: Internal → External → Both → Arising & Vanishing → "There is a body" (for knowledge & mindfulness only).',
  },
  {
    id: 'vedananupassana-affective-tone',
    name: 'Vedanānupassanā & the Two Darts (SN 36.6 Sallatha)',
    tier: 'Intermediate',
    subfield: 'satipatthana-anapanasati',
    definition:
      'Contemplation of affective valence (sukha, dukkha, adukkhamasukha; worldly sāmisa vs. unworldly nirāmisa) as the strategic pivot where dependent origination’s link from feeling (vedanā) to craving (taṇhā) can be severed.',
    intuitiveAnalogy:
      'Being struck by one physical arrow (bodily pain) without stabbing yourself with a second mental arrow of panic, resentment, or self-pity (SN 36.6).',
    mechanism:
      'Because craving is conditioned by vedanā (specifically the underlying tendencies rāgānusaya to pleasant feeling, paṭighānusaya to painful feeling, and avijjānusaya to neutral feeling in MN 44/MN 148), watching vedanā merely as conditioned hedonic tone strips away automatic reactivity.',
    nuanceAndEdgeCases:
      'Neutral feeling (adukkhamasukhā vedanā) is the subtlest trap: people confuse calm indifference with liberation, whereas MN 44 warns that neutral feeling still harbors latent ignorance (avijjānusaya) unless its impermanence is discerned.',
    argueAndTeachPlaybook:
      'Connect MN 10’s vedanānupassanā directly to SN 36.6 and the dependent origination link vedanā → taṇhā to show why feeling-awareness is soteriologically decisive.',
    linkedConceptIds: ['satipatthana-four-foundations', 'sivaka-anti-fatalism', 'papanca-conceptual-proliferation'],
    linkedSuiteIds: ['buddhavacana-nikayas', 'neuroscience-secular-ai-now'],
    primarySource: 'MN 10; SN 36.6 (Sallatha); MN 44; MN 148 (Chachakka)',
    recallAnchor: 'First dart = bodily pain (inevitable); Second dart = reactive aversion (optional).',
  },
  {
    id: 'dhammanupassana-hindrances-aggregates',
    name: 'Dhammānupassanā (Five Structural Lenses on Experience)',
    tier: 'Advanced',
    subfield: 'satipatthana-anapanasati',
    definition:
      'The fourth and culminating foundation of mindfulness, contemplating experience through five canonical matrices: Five Hindrances, Five Aggregates of Clinging, Six Internal/External Sense-Bases (plus fetters), Seven Awakening Factors, and Four Noble Truths.',
    intuitiveAnalogy:
      'Switching from observing raw musical notes (body, feelings, mind-states) to reading the compositional score that explains why tension resolves or amplifies.',
    mechanism:
      'Dhammānupassanā trains the mind to recognize not just *that* a mental event is present, but *how* it arises conditionally (how a hindrance appears, is abandoned, and does not rearise; how a fetter forms at the eye-sight interface; how awakening factors are nourished).',
    nuanceAndEdgeCases:
      'Across the early recensions (Pāli MN 10, Chinese Madhyama-āgama MĀ 98, Ekottarika-āgama EĀ 12.1), the Hindrances and Seven Awakening Factors form the shared core of dhammānupassanā, showing how the fourth foundation directly bridges mindfulness practice to awakening.',
    argueAndTeachPlaybook:
      'Show advanced students that MN 10 is NOT generic "mindfulness of thoughts/phenomena"; dhammānupassanā specifically deploys Dhamma-categories (nīvaraṇa, khandha, āyatana, bojjhaṅga, sacca) as analytical optics.',
    linkedConceptIds: ['satipatthana-four-foundations', 'seven-bojjhanga-awakening-factors', 'five-nivaranas-hindrances'],
    linkedSuiteIds: ['buddhavacana-nikayas', 'theravada-abhidhamma'],
    primarySource: 'MN 10 (Dhammānupassanā section); DN 22',
    recallAnchor: 'Dhammānupassanā = 5 diagnostic lenses: Hindrances, Aggregates, Sense-Bases, Bojjhaṅgas, Four Truths.',
  },
  {
    id: 'seven-bojjhanga-awakening-factors',
    name: 'Satta Bojjhaṅgā (Seven Awakening Factors as Homeostatic Triad)',
    tier: 'Intermediate',
    subfield: 'satipatthana-anapanasati',
    definition:
      'The seven mental qualities culminating in awakening—sati (mindfulness), dhammavicaya (investigation of states), viriya (energy), pīti (rapture), passaddhi (tranquility), samādhi (concentration), and upekkhā (equanimity)—cultivated in MN 118 and balanced in SN 46.53.',
    intuitiveAnalogy:
      'Cooking a delicate broth: when the flame is too low (sluggish mind), add dry tinder and blow gently (investigation, energy, rapture); when it boils over (agitated mind), add cool water and cover (tranquility, concentration, equanimity); mindfulness checks the thermometer throughout.',
    mechanism:
      'In MN 118, the 16 steps of breath contemplation fulfill the four satipaṭṭhānas, which fulfill the seven bojjhaṅgas, which culminate in clear knowing and liberation (vijjā-vimutti). Notice each factor depends on the previous one in a causal cascade.',
    nuanceAndEdgeCases:
      'SN 46.53 (Aggi Sutta) warns against blindly applying all factors at all times: applying passaddhi/samādhi/upekkhā to a dull mind deepens torpor, while applying dhammavicaya/viriya/pīti to a restless mind fuels agitation.',
    argueAndTeachPlaybook:
      'Teach SN 46.53 alongside MN 118 so practitioners grasp the clinical precision of early Buddhist mental balancing.',
    linkedConceptIds: ['anapanasati-sixteen-steps', 'dhammanupassana-hindrances-aggregates', 'samma-vayama-four-endeavors'],
    linkedSuiteIds: ['theravada-abhidhamma'],
    primarySource: 'MN 118 (Ānāpānasati Sutta); SN 46.53 (Aggi Sutta)',
    recallAnchor: '3 Arousers (vicaya, viriya, pīti) + 3 Calmers (passaddhi, samādhi, upekkhā) + 1 Regulator (sati).',
  },

  // samatha-vipassana-jhana (5)
  {
    id: 'arupa-ayatanas-formless-spheres',
    name: 'Four Formless Spheres (Arūpa Āyatanas)',
    tier: 'Advanced',
    subfield: 'samatha-vipassana-jhana',
    definition:
      'Four ultra-refined meditative absorptions surmounting perception of physical form: infinite space (ākāsānañcāyatana), infinite consciousness (viññāṇañcāyatana), nothingness (ākiñcaññāyatana), and neither-perception-nor-non-perception (nevasaññānāsaññāyatana).',
    intuitiveAnalogy:
      'Zooming out from a detailed sculpture (fourth jhāna) to the gallery room itself (infinite space), then noticing only the act of perceiving space (infinite consciousness), then noting "there is nothing here" (nothingness), until cognition becomes too faint to label either present or absent.',
    mechanism:
      'Built strictly upon the fourth rūpa jhāna’s equanimity and unification, each arūpa sphere drops the previous object-framing while retaining subtle saṅkhāras (volitional formations) and impermanent aggregates—making them conditioned (saṅkhata) rather than final liberation.',
    nuanceAndEdgeCases:
      'In MN 26, Gotama learns ākiñcaññāyatana from Āḷāra Kālāma and nevasaññānāsaññāyatana from Uddaka Rāmaputta, then rejects both as final nibbāna because one still returns from them with latent craving intact.',
    argueAndTeachPlaybook:
      'Use MN 26 and MN 111 to explain how early Buddhism honors pre-Buddhist yogic depth while refusing to conflate deep non-dual/formless absorption with liberating insight.',
    linkedConceptIds: ['rupa-jhana-factors', 'nirodha-samapatti-cessation', 'ubhatobhaga-vs-panna-vimutta'],
    linkedSuiteIds: ['pre-buddhist-matrix', 'buddhavacana-nikayas'],
    primarySource: 'MN 26 (Ariyapariyesanā); MN 111 (Anupada); MN 121 (Cūḷasuññata)',
    recallAnchor: 'Space → Consciousness → Nothingness → Neither-perception-nor-non-perception: still saṅkhata, not yet nibbāna.',
  },
  {
    id: 'nirodha-samapatti-cessation',
    name: 'Nirodha-samāpatti (Cessation of Perception & Feeling)',
    tier: 'Expert',
    subfield: 'samatha-vipassana-jhana',
    definition:
      'The temporary suspension of all mental activities—perception (saññā), feeling (vedanā), and verbal/mental formations—entered only by Non-returners (Anāgāmīs) and Arahants who combine mastery of the eight meditative attainments with liberating insight.',
    intuitiveAnalogy:
      'Not shutting off the power plant permanently (death), nor idling the engine loudly (jhāna), but placing all cognitive software in complete, heat-preserving hibernation until the preset emergence condition triggers.',
    mechanism:
      'In MN 43 and MN 44, Sāriputta and Dhammadinnā differentiate nirodha-samāpatti from death: in a corpse, bodily, verbal, and mental formations have ceased AND life-vitality (āyu) and heat (usmā) are exhausted and sense faculties are broken; in cessation, vitality and heat remain and sense faculties stay bright and intact.',
    nuanceAndEdgeCases:
      'Crucially, MN 44 explains that upon emerging from cessation, the practitioner does not think "I am about to emerge"; rather, prior mental determination carries the mind smoothly into three contacts: emptiness (suññata), signless (animitta), and undirected (appaṇihita).',
    argueAndTeachPlaybook:
      'Cite MN 43/44 to refute both the claim that cessation equals death/annihilation and the claim that any unconscious trance (like dreamless sleep or coma) qualifies as nirodha-samāpatti.',
    linkedConceptIds: ['arupa-ayatanas-formless-spheres', 'samatha-vipassana-coupling', 'anagami-non-returner-dynamics'],
    linkedSuiteIds: ['theravada-abhidhamma', 'neuroscience-secular-ai-now'],
    primarySource: 'MN 43 (Mahāvedalla); MN 44 (Cūḷavedalla); AN 9.34 (Nibbāna-sukha)',
    recallAnchor: 'MN 44: Vitality (āyu), heat (usmā), and intact faculties distinguish cessation from a corpse.',
  },
  {
    id: 'yuganaddha-four-path-modes',
    name: 'AN 4.170 Yuganaddha: Four Roads to Liberation',
    tier: 'Advanced',
    subfield: 'samatha-vipassana-jhana',
    definition:
      'Ānanda’s canonical typology in AN 4.170 establishing four legitimate pathways to Arahantship: (1) vipassanā preceded by samatha, (2) samatha preceded by vipassanā, (3) samatha and vipassanā yoked simultaneously (yuganaddha), and (4) mind seized by dhamma-restlessness (dhammuddhacca) suddenly settling into concentration and cutting the fetters.',
    intuitiveAnalogy:
      'Four legitimate ways to cross a river: calm the currents first and row across; chart the rapids first and steady the boat; balance oar and rudder simultaneously; or catch a sudden calm after rough excitement.',
    mechanism:
      'In every case, the fetters are abandoned and underlying tendencies uprooted only when the mind attains the unified noble path where both calm and insight are present—even if one led and the other followed.',
    nuanceAndEdgeCases:
      'The fourth mode—dhammuddhacca (agitation/excitement over intense insight experiences, later analyzed in Paṭisambhidāmagga as the ten imperfections of insight, vipassanūpakkilesa)—shows that even dry-insight practitioners must eventually quiet the mind into samādhi for the path to strike.',
    argueAndTeachPlaybook:
      'Deploy AN 4.170 to settle sectarian "jhāna-first vs. dry-vipassanā" wars: the Nikāyas authorize multiple sequences while insisting that *both* samatha and vipassanā are present at the moment of liberation.',
    linkedConceptIds: ['samatha-vipassana-coupling', 'rupa-jhana-factors', 'five-nivaranas-hindrances'],
    linkedSuiteIds: ['theravada-abhidhamma', 'buddhist-modernism-reform'],
    primarySource: 'AN 4.170 (Yuganaddha Sutta); SN 47.10 (Bhikkhunī-upassaya)',
    recallAnchor: 'AN 4.170: Samatha→Vipassanā, Vipassanā→Samatha, Yuganaddha (coupled), or Dhammuddhacca-settled.',
  },
  {
    id: 'five-nivaranas-hindrances',
    name: 'Pañca Nīvaraṇāni (Five Hindrances & Their Antidotes)',
    tier: 'Basic',
    subfield: 'samatha-vipassana-jhana',
    definition:
      'The five immediate cognitive-emotional obstacles that obscure clarity of mind and block jhāna: sensual desire (kāmacchanda), ill-will (vyāpāda), sloth-and-torpor (thīna-middha), restlessness-and-remorse (uddhacca-kukkucca), and skeptical doubt (vicikicchā).',
    intuitiveAnalogy:
      'Five ways a bowl of water fails to reflect your face (SN 46.55): colored with dye (sensual desire), boiling hot (ill-will), overgrown with moss (sloth-torpor), whipped by wind (restlessness), or stirred muddy in the dark (doubt).',
    mechanism:
      'Each hindrance has specific nutriments (āhāra) and specific antidotes (anāhāra, SN 46.51): e.g., unwise attention to the attractive feeds sensual desire, while contemplating unattractiveness (asubha) starves it; wise reflection on loving-kindness (mettā) starves ill-will.',
    nuanceAndEdgeCases:
      'Temporarily suppressing the five hindrances yields access/jhāna concentration (vikkhambhana-pahāna), NOT permanent uprooting; only the supramundane paths sever them permanently (samuccheda-pahāna)—which is why even accomplished jhāna meditators can relapse if insight is missing.',
    argueAndTeachPlaybook:
      'Contrast temporary suppression in jhāna with permanent fetter-severance in stream-entry/non-returning/arahantship.',
    linkedConceptIds: ['rupa-jhana-factors', 'samma-vayama-four-endeavors', 'dhammanupassana-hindrances-aggregates'],
    linkedSuiteIds: ['buddhavacana-nikayas', 'theravada-abhidhamma'],
    primarySource: 'DN 2 (Sāmaññaphala); SN 46.51 (Āhāra); SN 46.55 (Saṅgārava)',
    recallAnchor: '5 Hindrances = 5 mirror-water distortions; jhāna suppresses them, paññā uproots them.',
  },
  {
    id: 'vitakka-vicara-subsidence',
    name: 'Gradual Subsidence of Formations (Anupubba-nirodha)',
    tier: 'Expert',
    subfield: 'samatha-vipassana-jhana',
    definition:
      'The canonical schema (SN 36.11 Rahogata; AN 9.31; MN 111) mapping progressive quieting across nine meditative stations: speech ceases in first jhāna, vitakka-vicāra in second, rapture in third, breathing in fourth, form-perception in infinite space, and so forth up to cessation of perception and feeling.',
    intuitiveAnalogy:
      'Descending into deep ocean calm layer by layer: first surface waves drop away, then wind-ripples, then currents, until even deep thermal murmurs go silent.',
    mechanism:
      'Rather than viewing jhānas as magical superpowers, the Nikāyas map them phenomenologically as progressive de-coarsening of bodily, verbal, and mental saṅkhāras (formations)—culminating in SN 36.11’s double track of progressive cessation (anupubba-nirodha) and progressive tranquility (anupubba-passaddhi).',
    nuanceAndEdgeCases:
      'In MN 111 (Anupada Sutta), Sāriputta demonstrates *anupada-dhamma-vipassanā*: dissecting individual mental factors (contact, feeling, perception, volition, consciousness, zeal, decision, energy, mindfulness, equanimity, attention) one by one as they arise and pass within each jhāna up to ākiñcaññāyatana.',
    argueAndTeachPlaybook:
      'Cite MN 111 against the widespread misconception that no mindfulness or insight discernment is possible inside jhāna.',
    linkedConceptIds: ['rupa-jhana-factors', 'arupa-ayatanas-formless-spheres', 'nirodha-samapatti-cessation'],
    linkedSuiteIds: ['theravada-abhidhamma', 'analytic-buddhist-philosophy'],
    primarySource: 'SN 36.11 (Rahogata); MN 111 (Anupada); AN 9.31',
    recallAnchor: '1st jhāna stills speech; 2nd stills vitakka-vicāra; 3rd stills pīti; 4th stills in-and-out breathing.',
  },

  // kamma-cetana (5)
  {
    id: 'fourfold-kamma-kukkuravatika',
    name: 'Fourfold Classification of Kamma (MN 57 Kukkuravatika)',
    tier: 'Intermediate',
    subfield: 'kamma-cetana',
    definition:
      'The Buddha’s diagnostic grid to two extreme ascetics (Punna the ox-ascetic and Seniya the dog-ascetic): kamma is (1) dark with dark result, (2) bright with bright result, (3) dark-and-bright with mixed result, and (4) neither dark nor bright with neither-dark-nor-bright result—the kamma that leads to the exhaustion of kamma.',
    intuitiveAnalogy:
      'Dirty water yields mud, clean water yields crops, brackish water yields mixed crops—but the fourth is turning off the irrigation pipe of craving altogether.',
    mechanism:
      'What is the fourth kamma ("kamma that ends kamma")? Volition (cetanā) to abandon the first three kinds of kamma, identified in AN 4.235 with the Noble Eightfold Path itself. Meanwhile, mimicking a dog or ox out of deluded asceticism yields either rebirth as an animal or hell if paired with wrong view.',
    nuanceAndEdgeCases:
      'Crucially, external bodily imitation (sīlabbata) without wholesome mind does not purify; and even "bright" kamma keeps one circling in blissful saṃsāra until the fourth kind of volition cuts clinging.',
    argueAndTeachPlaybook:
      'Use MN 57 to prove that nibbāna is not achieved by accumulating infinite positive merit (bright kamma), nor by anti-nomian inaction, but by path-volition aimed at relinquishing craving.',
    linkedConceptIds: ['cetana-as-kamma', 'ariyo-atthangiko-maggo', 'silabbata-vs-ariyakanta-sila'],
    linkedSuiteIds: ['pre-buddhist-matrix', 'buddhavacana-nikayas'],
    primarySource: 'MN 57 (Kukkuravatika Sutta); AN 4.232–237',
    recallAnchor: '4th Kamma in MN 57/AN 4.235 = volition to abandon dark, bright, and mixed kamma (= Noble Eightfold Path).',
  },
  {
    id: 'sivaka-anti-fatalism',
    name: 'SN 36.21 Sīvaka: Refutation of Kammic Determinism',
    tier: 'Intermediate',
    subfield: 'kamma-cetana',
    definition:
      'The Buddha’s explicit rejection of the thesis that every pleasant, painful, or neutral feeling is caused by past kamma, enumerating seven other natural/situational causes alongside kammic ripening.',
    intuitiveAnalogy:
      'Catching pneumonia because you sat wet in a freezing draft is physiology and weather—not "cosmic punishment for a past-life theft."',
    mechanism:
      'In SN 36.21, the Buddha lists eight causes of bodily feelings: (1) bile disorders, (2) phlegm, (3) wind, (4) imbalance of all three humors, (5) seasonal weather changes, (6) improper care/exertion, (7) external assault/accident (opakkamika), and (8) ONLY eighth, the ripening of kamma (kammavipākaja).',
    nuanceAndEdgeCases:
      'Saying "they went beyond what is personally known and beyond what the world recognizes as true" frames kammic fatalism as both an epistemic overreach and a moral hazard (AN 3.61: if everything is past-caused, present effort has no leverage).',
    argueAndTeachPlaybook:
      'Keep SN 36.21 ready whenever anyone invokes "their karma" to blame victims of illness, violence, or poverty: the Buddha himself explicitly called such reductionism false.',
    linkedConceptIds: ['cetana-as-kamma', 'lonaphala-salt-crystal', 'mahakammavibhanga-non-linearity'],
    linkedSuiteIds: ['pre-buddhist-matrix', 'engaged-buddhism-ecophilosophy'],
    primarySource: 'SN 36.21 (Moḷiyasīvaka Sutta); AN 3.61 (Titthāyatana Sutta)',
    recallAnchor: 'SN 36.21: Only 1 of 8 causes of feeling is kamma-vipāka; medical, climatic, and external assault causes are real.',
  },
  {
    id: 'lonaphala-salt-crystal',
    name: 'AN 3.99 Loṇaphala: Contextual Dilution of Kammic Fruit',
    tier: 'Advanced',
    subfield: 'kamma-cetana',
    definition:
      'The principle that the severity of kammic ripening depends not mechanically on the isolated act alone, but on the total ethical, cognitive, and meditative matrix of the agent’s character.',
    intuitiveAnalogy:
      'One lump of salt makes a small cup of water undrinkably salty, yet dissolves imperceptibly into the vast current of the Ganges river (AN 3.99).',
    mechanism:
      'A minor misdeed committed by a person undeveloped in body, virtue, mind, and wisdom lands with devastating experiential weight; the identical minor misdeed committed by someone cultivated in body, virtue, mind, and boundless awareness (including an Arahant or advanced practitioner) is felt right here in small degree and leaves little residual impact.',
    nuanceAndEdgeCases:
      'This is NOT moral license ("good people can sin freely"): rather, cultivated character vastly reduces the probability of grave harm while cushioning past minor slips against catastrophic escalation.',
    argueAndTeachPlaybook:
      'Use AN 3.99 to demolish crude "transactional banking" models of karma: character transformation alters the solvent volume in which past actions ripen.',
    linkedConceptIds: ['cetana-as-kamma', 'mahakammavibhanga-non-linearity', 'sivaka-anti-fatalism'],
    linkedSuiteIds: ['buddhavacana-nikayas', 'theravada-abhidhamma'],
    primarySource: 'AN 3.99 (Loṇaphala / Loṇakapalla Sutta)',
    recallAnchor: 'Salt in a cup (undeveloped character) vs. salt in the Ganges (cultivated mind & wisdom).',
  },
  {
    id: 'mahakammavibhanga-non-linearity',
    name: 'MN 136 Mahākammavibhaṅga: Non-Linear Maturation & Timing',
    tier: 'Expert',
    subfield: 'kamma-cetana',
    definition:
      'The Buddha’s subtle critique of simplistic one-to-one kammic deductions made by clairvoyant ascetics who see an evil-doer reborn in heaven (or a virtuous person in hell) and jump to false universal generalizations.',
    intuitiveAnalogy:
      'Seeing a smoker live to 90 and concluding "smoking improves longevity"—ignoring genetics, prior habits, and timing of disease.',
    mechanism:
      'MN 136 explains four permutations using timing and countervailing kamma: an evil-doer reborn in heaven had either previously performed a strong bright kamma, later performed a bright kamma, or held Right View at death—so they first experience that bright result before the unwholesome kamma ripens either here, next life, or in a subsequent birth.',
    nuanceAndEdgeCases:
      'The sutta explicitly refutes the fatalistic inference "there is no kamma" AND the naive inference "every action ripens immediately in the very next birth." Kamma operates as a complex, multi-temporal causal web.',
    argueAndTeachPlaybook:
      'Cite MN 136 against naive karma-theodicies and against skeptics who take short-term prosperity of the wicked as disproving ethical causation.',
    linkedConceptIds: ['cetana-as-kamma', 'lonaphala-salt-crystal', 'sivaka-anti-fatalism'],
    linkedSuiteIds: ['theravada-abhidhamma'],
    primarySource: 'MN 136 (Mahākammavibhaṅga Sutta)',
    recallAnchor: 'MN 136: Ripening occurs across three windows (now, next birth, or later births); never deduce single-act causality from one snapshot.',
  },
  {
    id: 'rahulovada-mirror-reflection',
    name: 'MN 61 Ambalaṭṭhika-rāhulovāda: Ethics as Three-Time Reflection',
    tier: 'Basic',
    subfield: 'kamma-cetana',
    definition:
      'The pragmatic moral reflection protocol taught to seven-year-old Rāhula: evaluating every bodily, verbal, and mental action before, during, and after execution using a mirror-like check for harm to oneself, harm to others, or harm to both.',
    intuitiveAnalogy:
      'Treating conscience like a mirror—not to obsess over guilt, but to inspect whether a proposed action smudges or clarifies the face of life before, while, and after acting.',
    mechanism:
      'Before acting: ask if it leads to self-affliction, other-affliction, or both (akusala); if yes, abstain. During action: if unexpected harm appears, stop mid-stream. After action: if harm occurred, confess/disclose to a wise companion and resolve restraint; if harmless, abide in joy and continue training.',
    nuanceAndEdgeCases:
      'MN 61 begins with an overturned water-pot parable on deliberate lying ("just as this pot is emptied and overturned, empty is the asceticism of one who feels no shame at telling a deliberate lie")—anchoring truthfulness as the epistemic foundation of all ethical reflection.',
    argueAndTeachPlaybook:
      'Show that early Buddhist ethics combines consequentialist harm-testing (self/other/both) with virtue-formation (honesty, non-denial, shame/moral dread, joy in harmlessness).',
    linkedConceptIds: ['cetana-as-kamma', 'attupanayika-golden-rule', 'kalama-epistemic-criterion'],
    linkedSuiteIds: ['engaged-buddhism-ecophilosophy', 'analytic-buddhist-philosophy'],
    primarySource: 'MN 61 (Ambalaṭṭhika-rāhulovāda Sutta)',
    recallAnchor: 'Before, During, After × (Self-harm, Other-harm, Both) + Confess/Learn without self-hatred.',
  },

  // early-epistemology (6)
  {
    id: 'canki-twelve-step-truth',
    name: 'MN 95 Caṅkī: Guarding Truth vs. Awakening to Truth',
    tier: 'Expert',
    subfield: 'early-epistemology',
    definition:
      'The epistemological masterclass distinguishing five unreliable grounds of belief, the virtue of "preserving truth" (saccānurakkhaṇā), and the twelve-step empirical apprenticeship from faith (saddhā) through scrutiny and effort to direct realization (saccānubodha) and final attainment (saccānupatti).',
    intuitiveAnalogy:
      'You may trust a geologist’s map enough to hike the canyon (guarding truth without pretending you have walked it yet); only after testing the rock strata step by step do you awaken to the canyon yourself.',
    mechanism:
      'First, the Buddha rejects five grounds—faith (saddhā), personal preference (ruci), oral tradition (anussava), reasoned reflection (ākāra-parivitakka), and reflective acceptance of a view (diṭṭhi-nijjhānakhanti)—because each can turn out empty or false. One preserves truth by honestly saying "this is my faith/tradition" rather than absolutizing it. Then, verifying a teacher’s freedom from greed, hatred, and delusion launches the 12-stage empirical sequence culminating in bodily realization of ultimate truth.',
    nuanceAndEdgeCases:
      'Remarkably, MN 95 lists BOTH "reasoned reflection" and "faith" as insufficient for final certainty—positioning early Buddhism neither as naive fideism nor as armchair rationalism, but as verified experiential pragmatism.',
    argueAndTeachPlaybook:
      'Pair MN 95 with AN 3.65 to show that early Buddhist epistemology is anti-dogmatic WITHOUT rejecting disciplined trust as a provisional starting hypothesis.',
    linkedConceptIds: ['kalama-epistemic-criterion', 'vimamsaka-testing-the-teacher', 'ehipassiko-sanditthiko-qualifiers'],
    linkedSuiteIds: ['pramana-epistemology', 'analytic-buddhist-philosophy'],
    primarySource: 'MN 95 (Caṅkī Sutta); MN 27 (Cūḷahatthipadopama)',
    recallAnchor: 'MN 95: 5 Fallible Grounds → Saccānurakkhaṇā (honest modesty) → 12-Step Verification → Saccānubodha.',
  },
  {
    id: 'vimamsaka-testing-the-teacher',
    name: 'MN 47 Vīmaṃsaka: Empirical Cross-Examination of the Teacher',
    tier: 'Advanced',
    subfield: 'early-epistemology',
    definition:
      'The protocol authorizing disciples to investigate the Tathāgata himself through prolonged eye-and-ear observation and direct interrogation to verify whether his claim to awakening is free of greed, hatred, delusion, pride, and hypocrisy.',
    intuitiveAnalogy:
      'An open-source audit of the founder: before adopting the framework, inspect whether the teacher’s private behavior under praise, fear, and anonymity matches his public claims.',
    mechanism:
      'Because a student cannot directly read the Buddha’s mind, MN 47 instructs them to examine observable bodily and verbal conduct over a long period ("Does he perform defiled states perceivable by eye or ear? Is his purity unbroken or intermittent? Is he motivated by fearlessness rather than fear?"), and only then ask him directly.',
    nuanceAndEdgeCases:
      'Notice the subtle hermeneutical standard: MN 47 defines "meaningful faith" (ākāravatī saddhā—reasoned, grounded confidence) as emerging *after* moral-behavioral scrutiny, not before it.',
    argueAndTeachPlaybook:
      'Cite MN 47 in debates on spiritual authority and guru-abuse: early Buddhism explicitly institutionalizes behavioral accountability for teachers.',
    linkedConceptIds: ['canki-twelve-step-truth', 'kalama-epistemic-criterion', 'ehipassiko-sanditthiko-qualifiers'],
    linkedSuiteIds: ['buddhist-modernism-reform'],
    primarySource: 'MN 47 (Vīmaṃsaka Sutta)',
    recallAnchor: 'MN 47: Audit the Teacher by eye, ear, longevity, and consistency → ākāravatī saddhā (reasoned confidence).',
  },
  {
    id: 'ehipassiko-sanditthiko-qualifiers',
    name: 'Sandiṭṭhiko–Akāliko–Ehipassiko–Opanayiko–Paccattaṃ Veditabbo',
    tier: 'Basic',
    subfield: 'early-epistemology',
    definition:
      'The five classical epistemic-soteriological attributes of the Dhamma: directly visible here and now (sandiṭṭhiko), immediate/timeless in result (akāliko), inviting empirical inspection ("come and see," ehipassiko), leading onward to liberation (opanayiko), and personally verifiable by the wise (paccattaṃ veditabbo viññūhi).',
    intuitiveAnalogy:
      'Like describing clean spring water: you do not take a priest’s word for its thirst-quenching effect after death—you taste it now and verify the cooling relief directly.',
    mechanism:
      'Each qualifier opposes a rival Vedic or śramaṇa epistemic flaw: sandiṭṭhiko opposes unverifiable post-mortem promises; akāliko opposes delayed sacrificial rewards; ehipassiko opposes secret esoteric initiations; paccattaṃ veditabbo viññūhi balances individual verification against the intersubjective standard of "the wise" (viññū).',
    nuanceAndEdgeCases:
      'Notice the plural *viññūhi* ("by the wise"): verification is personal (*paccattaṃ*), yet not arbitrary or immune to shared ethical-cognitive competence.',
    argueAndTeachPlaybook:
      'Highlight *viññūhi* in *paccattaṃ veditabbo viññūhi* to bridge subjective phenomenology and intersubjective rational accountability.',
    linkedConceptIds: ['kalama-epistemic-criterion', 'canki-twelve-step-truth', 'vimamsaka-testing-the-teacher'],
    linkedSuiteIds: ['buddhavacana-nikayas', 'neuroscience-secular-ai-now'],
    primarySource: 'DN 16; SN 11.3; AN 3.70; MN 38',
    recallAnchor: 'Visible now, immediate fruit, come-and-see, onward-leading, individually known *by the wise*.',
  },
  {
    id: 'papanca-conceptual-proliferation',
    name: 'Papañca (Perceptual Cascade & Conceptual Proliferation, MN 18)',
    tier: 'Expert',
    subfield: 'early-epistemology',
    definition:
      'The cognitive-linguistic mechanism traced in the Madhupiṇḍika Sutta (MN 18) whereby bare sensory contact and feeling trigger perception, thought, and conceptual proliferation (papañca), reversing agency so that "concepts/perceptions born of proliferation assail the person."',
    intuitiveAnalogy:
      'A tiny spark (eye + form) hits dry tinder (feeling + unskillful perception) and turns into a wildfire (thinking → proliferating fantasies of "I," "mine," "enemy") that ends up trapping the very person who thought they were in charge.',
    mechanism:
      'In Mahākaccāna’s analysis of MN 18: eye + form → eye-consciousness → contact (phassa) → feeling (vedanā) → what one feels, one perceives (sañjānāti) → what one perceives, one thinks about (vitakketi) → what one thinks about, one proliferates (papañceti) → papañca-saññā-saṅkhā overwhelm the subject regarding past, present, and future.',
    nuanceAndEdgeCases:
      'Papañca is specifically driven by three ego-taints (Sn 4.11, Niddesa): craving (taṇhā), conceit (māna), and dogmatic views (diṭṭhi). Stopping papañca does not mean stopping practical perception (an Arahant still sees forms and speaks), but halting ego-reifying spin.',
    argueAndTeachPlaybook:
      'Point out the grammatical shift in MN 18 from impersonal dependent arising ("conditioned by eye and form...") to passive victimhood ("papañca-perceptions assail him")—ego-thought turns the thinker into its own prisoner.',
    linkedConceptIds: ['vedananupassana-affective-tone', 'yoniso-manasikara-wise-attention', 'samma-ditthi-forerunner'],
    linkedSuiteIds: ['buddhavacana-nikayas', 'nagarjuna-madhyamaka', 'analytic-buddhist-philosophy'],
    primarySource: 'MN 18 (Madhupiṇḍika Sutta); DN 21 (Sakkapañha); Sn 4.14 (Tuvaṭaka)',
    recallAnchor: 'MN 18 chain: Contact → Feeling → Perception → Thought → Papañca (ego-spin takes over).',
  },
  {
    id: 'avyakata-pragmatic-epistemology',
    name: 'Avyākata & Pragmatic Soteriological Epistemology (MN 63 & MN 72)',
    tier: 'Intermediate',
    subfield: 'early-epistemology',
    definition:
      'The Buddha’s deliberate non-declaration on ten (or fourteen) metaphysical questions—world eternity/finitude, identity/difference of soul and body, and the post-mortem ontological status of the Tathāgata—grounded in epistemic soteriology and conceptual category-rejection.',
    intuitiveAnalogy:
      'Refusing to debate the caste and hometown of the archer before pulling out a poisoned arrow (MN 63), AND refusing to answer "in which direction did the extinguished flame go?" because the premise of relocation fails (MN 72).',
    mechanism:
      'Two distinct justifications operate in the Nikāyas: (1) Pragmatic urgency (MN 63 Cūḷamāluṅkya: unhelpful for dispassion and ending suffering), and (2) Semantic/ontological category error (MN 72 Aggivacchagotta: terms like "reborn/not reborn" presuppose clinging to the five aggregates; without fuel, the fourfold predication "does not apply" *na upeti*).',
    nuanceAndEdgeCases:
      'The Buddha does NOT plead ignorance ("I don’t know") nor endorse agnostic skepticism; he diagnoses the questions as *ṭhapanīya* (to be set aside, AN 4.42) because their presuppositions breed speculative entanglement (diṭṭhi-gahana).',
    argueAndTeachPlaybook:
      'Always pair MN 63 (the arrow) with MN 72 (the fire) so learners don’t reduce the avyākata strictly to anti-intellectual pragmatism; MN 72 gives a rigorous logical-semantic critique.',
    linkedConceptIds: ['kalama-epistemic-criterion', 'saupadisesa-anupadisesa-nibbana', 'papanca-conceptual-proliferation'],
    linkedSuiteIds: ['buddhavacana-nikayas', 'nagarjuna-madhyamaka', 'analytic-buddhist-philosophy'],
    primarySource: 'MN 63 (Cūḷamāluṅkya); MN 72 (Aggivacchagotta); AN 4.42 (Pañhabyākaraṇa)',
    recallAnchor: 'MN 63 = poisoned arrow (pragmatic irrelevance); MN 72 = extinguished flame (category failure: *na upeti*).',
  },
  {
    id: 'yoniso-manasikara-wise-attention',
    name: 'Yoniso Manasikāra (Radical / Origin-Tracing Attention)',
    tier: 'Intermediate',
    subfield: 'early-epistemology',
    definition:
      'Literally "attending down to the womb/origin" (*yoni*)—framed in MN 2 (Sabbāsava Sutta) and SN 45.55 as the supreme internal prerequisite for abandoning influxes (āsavas) and launching the Noble Eightfold Path.',
    intuitiveAnalogy:
      'Instead of endlessly swatting mosquitoes inside a house (unwise attention reacting to content), tracing the swamp and torn screen window where they breed (origin-tracing attention).',
    mechanism:
      'In MN 2, unwise attention (ayoniso manasikāra) fixates on questions like "Who am I? Was I in the past?" producing the thicket of views, whereas yoniso manasikāra directs cognitive framing onto the Four Noble Truths ("This is suffering... this is its cessation") so that the first three fetters collapse.',
    nuanceAndEdgeCases:
      'Yoniso manasikāra is cognitive framing *before* full vipassanā: it shifts attention from essentialist self-narratives ("Why is this happening to me?") to conditional process ("Given what condition does this pain/craving arise?").',
    argueAndTeachPlaybook:
      'Use MN 2 to show that Right View begins as a shift in *how questions are framed* (causal framing vs. identity framing).',
    linkedConceptIds: ['samma-ditthi-forerunner', 'kalyanamitta-ethical-friendship', 'atapi-sampajano-satima'],
    linkedSuiteIds: ['buddhavacana-nikayas', 'theravada-abhidhamma'],
    primarySource: 'MN 2 (Sabbāsava Sutta); SN 45.55; MN 43 (Mahāvedalla)',
    recallAnchor: 'External condition = Kalyāṇamitta (paratoghosa); Internal condition = Yoniso Manasikāra (SN 45.55 / MN 43).',
  },

  // lay-civic-monastic-ethics (5)
  {
    id: 'kutadanta-economic-dana',
    name: 'DN 5 Kūṭadanta: Socio-Economic Statecraft vs. Animal Sacrifice',
    tier: 'Intermediate',
    subfield: 'lay-civic-monastic-ethics',
    definition:
      'The Buddha’s political-economic intervention advising a troubled king (via the myth of King Mahāvijita) that banditry cannot be cured by executions or Vedic blood sacrifices, but only by distributing grain, capital, and fair wages—paired with a hierarchy of generosity culminating in moral restraint and awakening.',
    intuitiveAnalogy:
      'Trying to stop flooding with punitive fines and ritual prayers while ignoring broken dams; instead, rebuild irrigation, provide seed capital, and people stabilize the kingdom voluntarily.',
    mechanism:
      'DN 5 diagnoses social violence structurally: poverty → theft → execution → rebellion. The remedy is targeted public investment (seed and fodder for farmers, capital for traders, wages and food for state workers). The sutta then ranks offerings upward from material dāna, to refuges, to five precepts, to jhāna, to final destruction of taints.',
    nuanceAndEdgeCases:
      'Notice the gentle satire of Brahmin ritualism: the king conducts a "sacrifice" in which no cattle, goats, trees, or coerced laborers are harmed—everyone contributes willingly from surplus.',
    argueAndTeachPlaybook:
      'Cite DN 5 (alongside DN 26 Cakkavatti-sīhanāda) to rebut claims that early Buddhism has no structural political economy and only preaches individual charity.',
    linkedConceptIds: ['sigalovada-six-directions', 'agganna-social-contract-irony', 'brahmavihara-immeasurables'],
    linkedSuiteIds: ['ambedkar-navayana-liberation', 'engaged-buddhism-ecophilosophy'],
    primarySource: 'DN 5 (Kūṭadanta Sutta); DN 26 (Cakkavatti-sīhanāda)',
    recallAnchor: 'DN 5: Cure banditry with seed, capital, and wages—not executions or slaughtered cattle.',
  },
  {
    id: 'agganna-social-contract-irony',
    name: 'DN 27 Aggañña: Satirical Genealogy of Caste & Kingship',
    tier: 'Advanced',
    subfield: 'lay-civic-monastic-ethics',
    definition:
      'A cosmic-anthropological narrative addressed to two young Brahmins (Vāseṭṭha and Bhāradvāja) that demystifies Brahmin birth-supremacy and divine kingship by tracing social strata (khattiya, brāhmaṇa, vessa, sudda) to contingent ecological scarcity, hoarding, and a pragmatic wage-contract (Mahāsammata).',
    intuitiveAnalogy:
      'Deflating an aristocrat’s claim to blue blood by pulling out the town charter showing their ancestor was simply hired as security chief for a share of rice.',
    mechanism:
      'As luminous beings become greedy and hoard rice, private property and theft emerge; the community elects the fairest, ablest person ("Mahāsammata"—Acclaimed by the Multitude) to arbitrate disputes in exchange for a portion of rice. Thus kingship is functional, not ontological—and nobility belongs to moral conduct (dhamma), not birth.',
    nuanceAndEdgeCases:
      'Modern scholars (e.g., Gombrich, Collins) highlight the sutta’s biting parody of Vedic cosmogonies (e.g., mocking the claim that Brahmins were born from Brahmā’s mouth when they are visibly born from women’s wombs). Reading DN 27 as literal Buddhist physics misses its satirical anti-Brahmanical edge.',
    argueAndTeachPlaybook:
      'Pair DN 27 with MN 93 (Assalāyana) and Sn 1.7 (Vasala) to trace the Buddha’s comprehensive critique of *jāti* (birth-caste).',
    linkedConceptIds: ['kutadanta-economic-dana', 'sigalovada-six-directions', 'silabbata-vs-ariyakanta-sila'],
    linkedSuiteIds: ['pre-buddhist-matrix', 'ambedkar-navayana-liberation'],
    primarySource: 'DN 27 (Aggañña Sutta); MN 93 (Assalāyana); Sn 3.9 (Vāseṭṭha)',
    recallAnchor: 'DN 27: Mahāsammata = elected guardian paid in rice; caste arises from contingent division of labor, never cosmic essence.',
  },
  {
    id: 'brahmavihara-immeasurables',
    name: 'Four Brahmavihāras / Appamaññā (Immeasurable Mental Liberations)',
    tier: 'Intermediate',
    subfield: 'lay-civic-monastic-ethics',
    definition:
      'The four boundless social-contemplative attitudes—loving-kindness (mettā), compassion (karuṇā), empathetic joy (muditā), and equanimity (upekkhā)—pervaded across all directions without exclusion, serving both as ethical antidote and samādhi-jhana vehicle.',
    intuitiveAnalogy:
      'Radiating warmth like sunlight across every horizon without checking passports; compassion tends to suffering without collapsing into grief, empathetic joy celebrates others’ good fortune without envy, and equanimity steadies the heart without cold indifference.',
    mechanism:
      'Each Brahmavihāra directly neutralizes a specific defilement (AN 6.13 / MN 62): mettā undermines ill-will (vyāpāda), karuṇā undermines cruelty (vihesā), muditā undermines discontent/envy (arati), and upekkhā undermines partisan lust/aversion (paṭigha/rāga). Each also has a "near enemy" (commentarial insight: selfish attachment mimics mettā; pity/despair mimics karuṇā; callous apathy mimics upekkhā).',
    nuanceAndEdgeCases:
      'In DN 13 (Tevijja Sutta), the Buddha redefines union with Brahmā (Brahmā-sahavyatā) as cultivating these four boundless states rather than Vedic ritual—yet in MN 97 (Dhanañjāni) he warns Sāriputta that stopping at the Brahmā realm falls short of full liberation when higher wisdom is possible.',
    argueAndTeachPlaybook:
      'Distinguish Buddhist *upekkhā* (balanced, caring discernment) from stoic numbness or indifference, and cite DN 13 for the ethical transvaluation of Vedic theology.',
    linkedConceptIds: ['attupanayika-golden-rule', 'five-nivaranas-hindrances', 'sigalovada-six-directions'],
    linkedSuiteIds: ['pre-buddhist-matrix', 'engaged-buddhism-ecophilosophy'],
    primarySource: 'DN 13 (Tevijja); MN 7 (Vatthūpama); Sn 1.8 (Karaṇīyamettā); AN 6.13',
    recallAnchor: 'Mettā (vs. ill-will), Karuṇā (vs. cruelty), Muditā (vs. envy), Upekkhā (vs. bias/indifference).',
  },
  {
    id: 'attupanayika-golden-rule',
    name: 'Attūpanāyika Dhammapariyāya (The Empathetic Golden Rule, SN 55.7)',
    tier: 'Basic',
    subfield: 'lay-civic-monastic-ethics',
    definition:
      'The moral principle of "comparing oneself with others" (*attānaṃ upamaṃ katvā*, Dhp 129–130; SN 55.7 Veḷudvāreyya): because every being trembles at punishment, loves life, and dislikes betrayal, one abstains from killing, stealing, sexual misconduct, lying, divisive/harsh/idle speech—and urges others to do likewise.',
    intuitiveAnalogy:
      'Using your own nervous system as an ethical translator: "If I would recoil at being robbed, cheated, or humiliated, that same shock exists across the table."',
    mechanism:
      'SN 55.7 weaves empathetic reciprocity directly into Stream-Entry (sotāpatti): the noble disciple observes the ethical precepts in three modes—personally abstaining, encouraging others to abstain, and speaking in praise of abstention—yielding threefold ethical purity of body and speech.',
    nuanceAndEdgeCases:
      'Far from requiring belief in an eternal ātman, *attūpanāyika* works purely on empirical commonality of *vedanā* (all beings recoil from pain and desire ease)—grounding universal non-harm (*ahiṃsā*) inside anattā psychology.',
    argueAndTeachPlaybook:
      'Answer the classic critique ("How can Buddhism have empathy or human rights without a soul?") with SN 55.7 and Dhp 129–130: shared vulnerability to dukkha, not a metaphysical soul, grounds moral reciprocity.',
    linkedConceptIds: ['rahulovada-mirror-reflection', 'brahmavihara-immeasurables', 'sotapanna-stream-entry-factors'],
    linkedSuiteIds: ['buddhavacana-nikayas', 'analytic-buddhist-philosophy'],
    primarySource: 'SN 55.7 (Veḷudvāreyya Sutta); Dhp 129–130; Sn 3.11 (Nālaka)',
    recallAnchor: 'SN 55.7: Shared sensitivity to pain grounds ethics in 3 modes (do it, encourage it, praise it).',
  },
  {
    id: 'silabbata-vs-ariyakanta-sila',
    name: 'Sīlabbata-parāmāsa vs. Ariyakanta-sīla (Fetishized Rules vs. Noble Virtue)',
    tier: 'Advanced',
    subfield: 'lay-civic-monastic-ethics',
    definition:
      'The crucial Nikāya contrast between clinging to rituals, ascetic rules, and external observances as inherently salvific (*sīlabbata-parāmāsa*, the third fetter) and the unshakeable, joyful ethical integrity cherished by the noble ones (*ariyakanta-sīla*, SN 55.1–7).',
    intuitiveAnalogy:
      'Superstitiously polishing a medicine bottle expecting the glass to cure your fever (sīlabbata-parāmāsa) vs. taking the medicine and naturally living in clean health (ariyakanta-sīla).',
    mechanism:
      'Sīlabbata-parāmāsa treats rules, vows, fasts, or monastic dress as magical mechanisms that purify apart from insight into craving and intention (MN 57, SN 42.6). Once a Stream-enterer sees dependent arising, superstitious clinging to rules breaks—yet ethical discipline actually *deepens* into effortless, unbroken *ariyakanta-sīla* conducive to samādhi.',
    nuanceAndEdgeCases:
      'Understanding this distinction resolves the apparent paradox of why Vinaya rules are strictly maintained while *sīlabbata-parāmāsa* is abandoned at Stream-Entry: rules are instrumental scaffolds (like a raft), not fetishes.',
    argueAndTeachPlaybook:
      'Clarify for students that abandoning *sīlabbata-parāmāsa* does NOT mean abandoning the Five Precepts or Vinaya; it means abandoning the delusion that external observance alone liberates.',
    linkedConceptIds: ['ten-samyojana-fetters', 'sotapanna-stream-entry-factors', 'fourfold-kamma-kukkuravatika'],
    linkedSuiteIds: ['councils-and-canonization', 'chan-and-zen-philosophy'],
    primarySource: 'SN 55.1–7; MN 57 (Kukkuravatika); MN 2 (Sabbāsava); Vinaya Mahāvagga',
    recallAnchor: 'Stream-enterer breaks *clinging* to rules (sīlabbata-parāmāsa) yet perfects *ariyakanta-sīla*.',
  },

  // soteriological-fruition (5)
  {
    id: 'ten-samyojana-fetters',
    name: 'Dasa Saṃyojanāni (The Ten Fetters Across Four Stages)',
    tier: 'Intermediate',
    subfield: 'soteriological-fruition',
    definition:
      'The diagnostic taxonomy of ten psychological bonds tying beings to saṃsāra, divided into five lower fetters (orambhāgiya: identity-view, doubt, clinging to rules/rituals, sensual desire, ill-will) and five higher fetters (uddhambhāgiya: craving for fine-material existence, craving for formless existence, conceit, restlessness, ignorance).',
    intuitiveAnalogy:
      'Ten anchor chains holding a vessel in port: breaking the first three lets the ship point cleanly toward the open sea; attenuating 4–5 loosens its drag; cutting 4–5 severs attachment to the sensory harbor; cutting 6–10 releases even the subtle mooring lines of cosmic existence and ego-comparison.',
    mechanism:
      'Fetters 1–3 (*sakkāya-diṭṭhi, vicikicchā, sīlabbata-parāmāsa*) fall together at Stream-Entry; 4–5 (*kāma-rāga, vyāpāda*) weaken at Once-Return and fall at Non-Return; 6–10 (*rūpa-rāga, arūpa-rāga, māna, uddhacca, avijjā*) fall completely at Arahantship.',
    nuanceAndEdgeCases:
      'Notice the precision of the 8th fetter (*māna*, conceit/"I am"-comparison): even after *sakkāya-diṭṭhi* (theoretical belief in a permanent self) is destroyed at Stream-Entry, the visceral habit of "I am" conceit (*asmimāna*) lingers like scent in laundered cloth until Arahantship (SN 22.89 Khemaka).',
    argueAndTeachPlaybook:
      'Hammer home SN 22.89’s distinction between *sakkāya-diṭṭhi* (explicit self-view) and *asmimāna* (pre-theoretical "I am" conceit)—one of the sharpest psychological insights in early Buddhism.',
    linkedConceptIds: ['four-stages-awakening', 'sotapanna-stream-entry-factors', 'anagami-non-returner-dynamics'],
    linkedSuiteIds: ['buddhavacana-nikayas', 'theravada-abhidhamma'],
    primarySource: 'AN 10.13 (Saṃyojana Sutta); MN 64 (Mahāmāluṅkya); SN 22.89 (Khemaka)',
    recallAnchor: '1–3 = Sotāpanna; 4–5 weakened = Sakadāgāmī; 4–5 cut = Anāgāmī; 6–10 cut = Arahant.',
  },
  {
    id: 'sotapanna-stream-entry-factors',
    name: 'Sotāpattiyaṅga (Four Factors & Three Profiles of Stream-Entry)',
    tier: 'Basic',
    subfield: 'soteriological-fruition',
    definition:
      'The irreducible entry-point into irreversible liberation (Sotāpanna, "one who has entered the stream"): cutting the first three fetters, possessing four unshakeable factors (verified confidence in Buddha, Dhamma, Saṅgha, plus noble virtue *ariyakanta-sīla*), and guaranteed final awakening within at most seven lifetimes without falling into lower realms.',
    intuitiveAnalogy:
      'Crossing the continental divide: rain falling on the far side may meander through valleys, but every drop is gravitationally guaranteed to reach the ocean.',
    mechanism:
      'SN 55.1–5 and AN 3.85–86 emphasize that Stream-Entry does not require jhāna perfection—an ordinary layperson possessing ethical integrity and direct Dhamma-insight (dhamma-cakkhu: "whatever is subject to arising is subject to cessation") enters the noble community.',
    nuanceAndEdgeCases:
      'The Nikāyas distinguish *saddhānusārī* (faith-follower) and *dhammānusārī* (Dhamma-follower) as those practicing for the fruition of stream-entry (MN 70; SN 25 Okkantika-saṃyutta)—affirming both affective-trusting and analytical-investigative temperaments as valid entry modes.',
    argueAndTeachPlaybook:
      'Highlight SN 25 and MN 70 to show that Stream-Entry is accessible to laypeople (e.g., Anāthapiṇḍika, Visākhā) and accommodates both faith-leaning and wisdom-leaning practitioners.',
    linkedConceptIds: ['ten-samyojana-fetters', 'silabbata-vs-ariyakanta-sila', 'attupanayika-golden-rule'],
    linkedSuiteIds: ['councils-and-canonization', 'early-sectarianism'],
    primarySource: 'SN 55 (Sotāpatti-saṃyutta); SN 25 (Okkantika); MN 70 (Kīṭāgiri)',
    recallAnchor: 'Sotāpanna = cuts fetters 1–3, holds 4 unshakeable factors, max 7 births, no lower realms (*avinipātadhammo*).',
  },
  {
    id: 'anagami-non-returner-dynamics',
    name: 'Anāgāmī (Non-Returner) & Elimination of Sensual Desire and Ill-Will',
    tier: 'Advanced',
    subfield: 'soteriological-fruition',
    definition:
      'The third noble stage in which sensual craving (*kāma-rāga*) and ill-will/aversion (*vyāpāda*) are completely severed alongside the first three fetters, ensuring the practitioner is never reborn into the sensual realm (*kāma-dhātu*) and attains final nibbāna in the Pure Abodes (*Suddhāvāsa*) if not before.',
    intuitiveAnalogy:
      'Removing both the hook of craving for sensory thrills and the spike of anger; even though subtle delight in quiet states (rūpa/arūpa-rāga) and faint "I am" conceit remain, the magnet pulling one back into turbulent sensual existence is gone.',
    mechanism:
      'Because *kāma-rāga* and *vyāpāda* are two sides of hedonic reactivity in the sense-sphere, severing them requires mature *samādhi* plus *paññā* (AN 3.85–86: the Sotāpanna and Sakadāgāmī have fulfilled sīla and partial samādhi/paññā, whereas the Anāgāmī has fulfilled both sīla and samādhi completely).',
    nuanceAndEdgeCases:
      'Lay practitioners in the Nikāyas—most famously the potter Ghaṭīkāra (MN 81) and householder Citta (SN 41)—attain Non-Returning while living non-celibate or household-supporting lives beforehand, proving deep attainment is not confined by robe or gender (though Non-Returners live chaste thereafter).',
    argueAndTeachPlaybook:
      'Use AN 3.85–86’s training-matrix (Sotāpanna/Sakadāgāmī = full sīla; Anāgāmī = full sīla + full samādhi; Arahant = full sīla + samādhi + paññā) to map the four stages onto the Threefold Training.',
    linkedConceptIds: ['ten-samyojana-fetters', 'nirodha-samapatti-cessation', 'threefold-training-sikkha'],
    linkedSuiteIds: ['theravada-abhidhamma', 'early-sectarianism'],
    primarySource: 'AN 3.85–86 (Sekha Suttas); MN 64; SN 41 (Citta-saṃyutta)',
    recallAnchor: 'Anāgāmī = sīla + samādhi fulfilled, fetters 1–5 severed, never returns to sensual realm.',
  },
  {
    id: 'ubhatobhaga-vs-panna-vimutta',
    name: 'Ubhatobhāga-vimutta vs. Paññā-vimutta (Dual Paths to Arahantship)',
    tier: 'Expert',
    subfield: 'soteriological-fruition',
    definition:
      'The sevenfold typology of noble persons in MN 70 (Kīṭāgiri Sutta) culminating in two distinct classes of Arahants: *ubhatobhāga-vimutta* ("liberated in both ways," attaining the formless meditative liberations *vimokkha* plus destruction of āsavas) and *paññā-vimutta* ("liberated by wisdom," destroying the āsavas without dwelling in the formless spheres).',
    intuitiveAnalogy:
      'Two mountaineers reaching the exact same summit: one climbed every glacier ridge along the way (dual-liberated), while the other took a direct rock route straight to the peak (wisdom-liberated)—both stand at equal elevation above the valley.',
    mechanism:
      'In SN 12.70 (Susīma Sutta), newly awakened *paññā-vimutta* Arahants explicitly confirm to the skeptical monk Susīma that they lack psychic powers and formless spheres, yet they directly know dependent origination and the destruction of taints through wisdom.',
    nuanceAndEdgeCases:
      'Note carefully: *paññā-vimutta* still requires *at least* first jhāna or path-samādhi (per AN 9.36 Jhāna Sutta, dependence on at least first jhāna is standard in many suttas); what *paññā-vimutta* lacks is the eight meditative *vimokkhas* (especially the *arūpa* spheres and cessation), NOT ethical or basic concentrative stability.',
    argueAndTeachPlaybook:
      'Deploy MN 70 and SN 12.70 to refute both claims that Arahantship requires levitation/formless trances and claims that wisdom-liberation needs zero meditative stillness.',
    linkedConceptIds: ['arupa-ayatanas-formless-spheres', 'yuganaddha-four-path-modes', 'four-stages-awakening'],
    linkedSuiteIds: ['early-sectarianism', 'theravada-abhidhamma'],
    primarySource: 'MN 70 (Kīṭāgiri Sutta); SN 12.70 (Susīma Sutta); DN 15 (Mahānidāna)',
    recallAnchor: 'MN 70 & SN 12.70: Both reach full āsava-exhaustion; *ubhatobhāga* adds mastery of formless *vimokkhas*.',
  },
  {
    id: 'saupadisesa-anupadisesa-nibbana',
    name: 'Sa-upādisesa vs. Anupādisesa Nibbāna (With & Without Residue)',
    tier: 'Advanced',
    subfield: 'soteriological-fruition',
    definition:
      'The Itivuttaka (Iti 44) distinction between two dimensions of the single nibbāna-element: nibbāna with fuel-residue remaining (the living Arahant whose defilements are quenched while the five aggregates persist until natural death) and nibbāna without fuel-residue (parinibbāna after the breakup of the body, where all conditioned experience cools completely).',
    intuitiveAnalogy:
      'A glowing hearth after the last log has burned out (no new fuel added, fire of greed/hatred/delusion gone—living Arahant) versus the ashes completely cooled at dawn (no remaining sensory fuel—parinibbāna).',
    mechanism:
      'In Iti 44, the living Arahant still experiences pleasant and unpleasant bodily contacts through intact sense faculties (hence still feels physical pain without mental distress, SN 36.6), because the kammic residue (*upādi*, the current body-mind complex born of past craving) remains active until death; at death, all feelings delighting in nothing simply grow cool (*sītibhavissanti*).',
    nuanceAndEdgeCases:
      'Crucially, Iti 44 does NOT posit two different nibbānas ("partial enlightenment" vs. "real enlightenment"), nor does anupādisesa nibbāna equal annihilationist non-existence—MN 72 forbids applying "exists / does not exist" to an unconditioned freedom beyond grasping.',
    argueAndTeachPlaybook:
      'Use Iti 44 to answer why the historical Buddha still suffered back pain and dysentery after awakening, while keeping *upādi* (aggregates as past fuel) clearly distinct from *upādāna* (active clinging).',
    linkedConceptIds: ['avyakata-pragmatic-epistemology', 'four-stages-awakening', 'vedananupassana-affective-tone'],
    linkedSuiteIds: ['buddhavacana-nikayas', 'early-sectarianism'],
    primarySource: 'Itivuttaka 44 (Nibbānadhātu Sutta); SN 36.6; MN 72',
    recallAnchor: 'Iti 44: Sa-upādisesa = passions quenched, body-fuel remains; Anupādisesa = aggregates cool completely at death.',
  },
];
