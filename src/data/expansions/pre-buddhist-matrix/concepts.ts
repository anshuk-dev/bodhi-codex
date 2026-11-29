import type {
  CoreConcept,
  LexiconEntry,
  SubfieldOverview,
} from '../../../types/philosophy.ts';

export const addedPrimarySources: string[] = [
  'Aitareya & Kauṣītaki Upaniṣads (Prāṇa supremacy & cosmic correlation)',
  'Muṇḍaka Upaniṣad (Parā vs. Aparā Vidyā & critique of Vedic ritual rafts)',
  'Śvetāśvatara Upaniṣad (Proto-Sāṃkhya guṇas, Prakṛti, & Īśvara synthesis)',
  'Māṇḍūkya Upaniṣad (Four states of consciousness: jāgarita, svapna, suṣupti, turīya)',
  'Dīgha Nikāya 13: Tevijja Sutta (Critique of Vedic Brahmā-union via Brahmin hearsay)',
  'Dīgha Nikāya 23: Pāyāsi Sutta (Kumāra Kassapa vs. physicalist empiricist Chieftain Pāyāsi)',
  'Dīgha Nikāya 27: Aggañña Sutta (Social-contract satire of Puruṣa Sūkta caste origins)',
  'Majjhima Nikāya 76: Sandaka Sutta (Ānanda’s 8-fold typology of heterodox śramaṇa paths)',
  'Majjhima Nikāya 93: Assalāyana Sutta & MN 98: Vāseṭṭha Sutta (Anti-varṇa empirical & moral critiques)',
  'Aṅguttara Nikāya 3.61: Titthāyatana Sutta & AN 6.57: Chabhijāti Sutta (Threefold determinism & Ājīvika color classes)',
];

export const subfields: SubfieldOverview[] = [
  {
    id: 'vedic-yajna-rta',
    name: 'Late Vedic Yajña & Ṛta Ritualism',
    summary:
      'Traces the transformation of early Ṛgvedic cosmic order (ṛta) into the Brāhmaṇas’ hyper-technical sacrificial cosmos (yajña, bandhutā) and its internal crisis over finite merit and re-death (punarmṛtyu).',
    coreTension:
      'Can ritual exactitude (karman) secure permanent immortality, or does any produced heaven eventually expire into punarmṛtyu?',
    whyOftenOverlooked:
      'Survey courses often leap straight from Ṛgveda hymns to Upaniṣadic mysticism, skipping the Brāhmaṇas where "karma," cosmic homology (bandhu), and re-death anxiety actually forged the problem-space.',
  },
  {
    id: 'upanisadic-atman-brahman',
    name: 'Early Upaniṣadic Ātman–Brahman Monism',
    summary:
      'Examines the revolutionary shift from external altar works to inner gnosis (vidyā), tracking Yājñavalkya, Uddālaka Āruṇi, the Pañcakośa layers, and the non-dual identity of witnessing consciousness (ātman) with cosmic ground (Brahman).',
    coreTension:
      'If the ultimate knower can never be objectified ("neti neti"), does apophatic inquiry discover an invariant eternal Self or merely reveal the limits of object-cognition?',
    whyOftenOverlooked:
      'Modern perennialism frequently collapses Upaniṣadic Ātman into Buddhist anattā, obscuring how sharply early Nikāya dialogues (MN 22, SN 22.59) targeted non-dual substance claims.',
  },
  {
    id: 'samkhya-yoga-proto-dualism',
    name: 'Sāṃkhya & Yogic Proto-Dualism',
    summary:
      'Reconstructs pre-classical Sāṃkhya–Yoga strata across Kaṭha and Śvetāśvatara Upaniṣads, early Mokṣadharma traditions, and the formless meditative lineages of Gotama’s teachers Āḷāra Kālāma and Uddaka Rāmaputta.',
    coreTension:
      'If pure awareness (puruṣa) is radically distinct from evolving psychophysical nature (prakṛti), is formless meditative isolation final liberation or merely an unawakened celestial pause?',
    whyOftenOverlooked:
      'Students read classical Īśvarakṛṣṇa Sāṃkhya backward into the 5th century BCE, missing the fluid, pre-systematic yogic cosmos that Gotama actually trained within.',
  },
  {
    id: 'sramana-second-urbanization',
    name: 'The Śramaṇa Renouncer Movement & Second Urbanization',
    summary:
      'Situates renunciation in the socio-economic and political ecology of Greater Magadha: iron-age agricultural surpluses, monetized trade, non-monarchical gaṇasaṅgha republics, merchant patronage, and organized challenges to hereditary varṇa.',
    coreTension:
      'Did śramaṇa asceticism emerge as an internal protest within Vedic Brahmanism, or from an autonomous non-Vedic Greater Magadha cultural matrix?',
    whyOftenOverlooked:
      'Purely doctrinal histories erase the urban marketplaces, gaṇasaṅgha assemblies, and kutūhalasālā debate halls that made full-time philosophical dissent materially possible.',
  },
  {
    id: 'six-teachers-samannaphala',
    name: 'The Six Teachers of Sāmaññaphala Sutta (DN 2)',
    summary:
      'Provides rigorous primary-source differentiation of the six non-Buddhist śramaṇa masters—Pūraṇa Kassapa, Makkhali Gosāla, Ajita Kesakambalī, Pakudha Kaccāyana, Sañjaya Belaṭṭhiputta, and Nigaṇṭha Nātaputta—across ethics, cosmology, and soteriology.',
    coreTension:
      'How do six competing renouncer paradigms variously affirm or dismantle moral causality, human agency, material composition, and epistemic commitment?',
    whyOftenOverlooked:
      'Learners routinely blur Kassapa’s akiriyavāda, Gosāla’s niyati, Ajita’s materialism, and Pakudha’s seven eternal substances into a vague smear of "ancient heterodoxy."',
  },
  {
    id: 'brahmajala-sixty-two-views',
    name: 'Brahmajāla Sutta (DN 1) 62 Speculative Views Taxonomy',
    summary:
      'Unpacks the exact 18 past-oriented and 44 future-oriented metaphysical positions mapped in the "Net of Brahmā," tracing how contemplative experiences, faulty logic, and craving-conditioned feeling generate dogmatic views.',
    coreTension:
      'Why does the Buddha diagnose speculative metaphysics through a phenomenology of contact and feeling (phassa → vedanā → taṇhā) instead of refuting each thesis solely on deductive grounds?',
    whyOftenOverlooked:
      'The 62-view section is often skimmed as tedious repetition, missing its brilliant combinatorial architecture (4+4+4+4+2 and 16+8+8+7+5) and psychological critique of meditative reification.',
  },
  {
    id: 'sramana-karma-epistemology',
    name: 'Comparative Kamma, Agency & Epistemological Matrix',
    summary:
      'Synthesizes the cross-school battles over karmic causation (ritual vs. material influx vs. mental cetanā), fatalistic vs. open causality (AN 3.61, MN 101), materialist empiricism (DN 23), and the Middle Way (SN 12.15).',
    coreTension:
      'How can one defend real ethical accountability and rebirth continuity without sliding into either substantialist eternalism (sassatavāda) or physicalist annihilationism (ucchedavāda)?',
    whyOftenOverlooked:
      'Treating "karma" or "epistemology" as monolithic Indian defaults hides the fierce methodological wars between Jain strict-liability physics, Lokāyata perception-only empiricism, and Buddhist conditional volition.',
  },
];

export const addedLexicon: LexiconEntry[] = [
  {
    term: 'Bandhutā / Bandhu',
    transliteration: 'बन्धुता (bandhutā)',
    tradition: 'Brāhmaṇa Ritualism',
    meaning:
      'Hidden structural correspondence linking microcosmic ritual elements (altar bricks, meters, priest’s breath) to macrocosmic forces (earth, sun, seasons), enabling ritual control.',
    source: 'Śatapatha Brāhmaṇa 6.1–10',
    contrastTerm: 'Paṭiccasamuppāda (causal conditionality rather than symbolic magic homology)',
    teachingCue: 'Show how Upaniṣadic "tat tvam asi" radicalizes ritual bandhutā into total ontological identity.',
  },
  {
    term: 'Punarmṛtyu',
    transliteration: 'पुनर्मृत्यु (punarmṛtyu)',
    tradition: 'Late Brāhmaṇa / Early Upaniṣadic',
    meaning:
      '"Re-death": the haunting fear that even celestial immortality won by Vedic sacrifices eventually depletes, subjecting the soul to dying again.',
    source: 'Śatapatha Brāhmaṇa 10.4.3.10; Bṛhadāraṇyaka Upaniṣad 1.2.7, 3.2.10',
    contrastTerm: 'Amṛta (deathlessness) & Nibbāna (unconditioned cessation)',
    teachingCue: 'Explain punarmṛtyu as the hinge turning Vedic ritualism toward liberation-focused philosophy.',
  },
  {
    term: 'Nāmarūpa',
    transliteration: 'नामरूप (nāmarūpa)',
    tradition: 'Upaniṣadic vs. Early Buddhist',
    meaning:
      'In Upaniṣads, differentiated manifestations ("name and form") projected by Brahman; in Buddhism, conditioned mental factors (nāma) and physical materiality (rūpa) mutually dependent on viññāṇa.',
    source: 'Chāndogya Upaniṣad 6.3.2; Mahānidāna Sutta (DN 15)',
    contrastTerm: 'Advaya Brahman (non-dual substratum beneath nāmarūpa)',
    teachingCue: 'Use nāmarūpa to demonstrate Buddhist borrowing plus radical de-substantialization.',
  },
  {
    term: 'Neti Neti',
    transliteration: 'नेति नेति (na iti, na iti)',
    tradition: 'Early Upaniṣadic (Yājñavalkya)',
    meaning:
      '"Not thus, not thus": apophatic via negativa stripping away every finite objective predicate to point toward the non-objectifiable Ātman.',
    source: 'Bṛhadāraṇyaka Upaniṣad 2.3.6, 3.9.26, 4.2.4',
    contrastTerm: 'Catuṣkoṭi negation & Anattā',
    teachingCue: 'Clarify that neti neti still affirms an absolute ontological substratum ("truth of truth"), unlike anattā.',
  },
  {
    term: 'Antaryāmin',
    transliteration: 'अन्तर्यामिन् (antaryāmin)',
    tradition: 'Upaniṣadic',
    meaning:
      'The "Inner Controller" abiding within earth, water, fire, speech, and mind—controlling all things from within while remaining unseen and immortal.',
    source: 'Bṛhadāraṇyaka Upaniṣad 3.7.3–23',
    contrastTerm: 'Vasavattin (the autonomous inner controller denied in MN 35 & SN 22.59)',
    teachingCue: 'Notice how the Buddha’s famous Anattalakkhaṇa test ("if form were self, one could command it: let my form be thus") directly targets an antaryāmin-style controller.',
  },
  {
    term: 'Pañcakośa',
    transliteration: 'पञ्चकोश (pañcakośa)',
    tradition: 'Taittirīya Upaniṣad',
    meaning:
      'Five concentric "sheaths" concealing the innermost Self: food (annamaya), breath (prāṇamaya), mind (manomaya), intellect (vijñānamaya), and bliss (ānandamaya).',
    source: 'Taittirīya Upaniṣad 2.1–5',
    contrastTerm: 'Pañcakkhandha (five aggregates without any inner kernel)',
    teachingCue: 'Contrast peeling an onion (pañcakkhandha) vs. opening nested Russian dolls holding a jewel (pañcakośa).',
  },
  {
    term: 'Puruṣa & Prakṛti',
    transliteration: 'पुरुष — प्रकृति (puruṣa — prakṛti)',
    tradition: 'Proto-Sāṃkhya & Classical Sāṃkhya',
    meaning:
      'Dualistic split between passive, unchanging witness-consciousness (puruṣa) and dynamic, unconscious material-psychic nature (prakṛti) evolving through three guṇas.',
    source: 'Kaṭha Upaniṣad 1.3.11; Śvetāśvatara Upaniṣad 1.12, 4.5',
    contrastTerm: 'Paṭiccasamuppāda (mind and matter as mutually conditioned processes)',
    teachingCue: 'Emphasize that in Sāṃkhya, intellect (buddhi) and ego (ahaṃkāra) belong to material prakṛti, NOT to puruṣa.',
  },
  {
    term: 'Triguṇa',
    transliteration: 'त्रिगुण (sattva, rajas, tamas)',
    tradition: 'Proto-Sāṃkhya',
    meaning:
      'Three fundamental strands or qualities composing prakṛti: sattva (luminosity/clarity), rajas (energy/restlessness), and tamas (inertia/darkness).',
    source: 'Śvetāśvatara Upaniṣad 4.5; Chāndogya Upaniṣad 6.4 (threefold elements precursor)',
    contrastTerm: 'Tikusala/Akusala roots (ethical-psychological qualities rather than cosmic stuff)',
    teachingCue: 'Show how Śvetāśvatara’s red-white-black she-goat bridges Chāndogya’s tri-color elements into Sāṃkhya’s guṇas.',
  },
  {
    term: 'Gaṇasaṅgha',
    transliteration: 'गणसङ्घ (gaṇasaṅgha)',
    tradition: 'Greater Magadha Political Culture',
    meaning:
      'Non-monarchical aristocratic republics (e.g., Śākyas, Vajjis/Licchavis, Mallas) governed by deliberative assemblies rather than hereditary kings.',
    source: 'Mahāparinibbāna Sutta (DN 16.1–4); Pāṇini Aṣṭādhyāyī',
    contrastTerm: 'Rājya (centralized hereditary monarchy like Magadha & Kosala)',
    teachingCue: 'Link republican deliberation directly to Buddhist Vinaya voting and consensus rules.',
  },
  {
    term: 'Akiriyavāda',
    transliteration: 'अकिरियवाद (akiriyavāda)',
    tradition: 'Pūraṇa Kassapa',
    meaning:
      'Doctrine of moral non-action/inefficacy: bodily or verbal acts of cruelty, charity, or restraint yield zero ethical merit or demerit.',
    source: 'Sāmaññaphala Sutta (DN 2.17); Aṅguttara Nikāya 3.61',
    contrastTerm: 'Kiriyavāda (doctrine of ethical efficacy championed by the Buddha & Mahāvīra)',
    teachingCue: 'Highlight that the Buddha proudly called himself a kiriyavādin in contrast to Kassapa (AN 3.61, MN 71).',
  },
  {
    term: 'Saṃsārasuddhi',
    transliteration: 'संसारसुद्धि (saṃsārasuddhi)',
    tradition: 'Ājīvika (Makkhali Gosāla)',
    meaning:
      '"Purification through transmigration itself": liberation comes solely when an allotted cosmic itinerary of 8,400,000 eons finishes, never via effort or virtue.',
    source: 'Sāmaññaphala Sutta (DN 2.20)',
    contrastTerm: 'Visuddhi via Sīla–Samādhi–Paññā',
    teachingCue: 'Point out the irony: Gosāla affirms saṃsāra and mokṣa while stripping out moral causation between them.',
  },
  {
    term: 'Abhijāti',
    transliteration: 'अभिजाति (abhijāti)',
    tradition: 'Ājīvika Classification',
    meaning:
      'Six color-coded spiritual birth-classes (black, blue, red, yellow, white, supremely white) mapping beings’ predetermined cosmic trajectory.',
    source: 'Chabhijāti Sutta (AN 6.57)',
    contrastTerm: 'Buddhist Kamma-based spiritual stratification (MN 98)',
    teachingCue: 'Note how Gosāla preserves caste-like fixed spiritual tiers via color determinism rather than Vedic birth.',
  },
  {
    term: 'Sattakāyavāda',
    transliteration: 'सत्तकायवाद (sattakāyavāda)',
    tradition: 'Pakudha Kaccāyana',
    meaning:
      'Pluralistic eternalism of seven uncreated, barren, unalterable substances: earth, water, fire, air, pleasure, pain, and life-soul (jīva).',
    source: 'Sāmaññaphala Sutta (DN 2.26)',
    contrastTerm: 'Anicca / Paṭiccasamuppāda & Ajita’s four-element annihilationism',
    teachingCue: 'Always contrast Pakudha’s 7 eternal bodies against Ajita’s 4 mortal elements.',
  },
  {
    term: 'Amarāvikkhepa',
    transliteration: 'अमराविक्खेप (amarāvikkhepa)',
    tradition: 'Sañjaya Belaṭṭhiputta',
    meaning:
      '"Eel-wriggling": systematic refusal to affirm, deny, jointly assert, or jointly negate metaphysical/karmic claims to avoid error or debate defeat.',
    source: 'DN 1.2.24–28; DN 2.32',
    contrastTerm: 'Vibhajjavāda (analytical distinction) & Avyākata (strategic setting-aside)',
    teachingCue: 'Use amarāvikkhepa to distinguish cowardly agnostic evasion from diagnostic silence.',
  },
  {
    term: 'Cātuyāma Saṃvara',
    transliteration: 'चातुयाम संवर (cātuyāma saṃvara)',
    tradition: 'Early Jainism (Nigaṇṭha Nātaputta)',
    meaning:
      'Fourfold ascetic restraint (linked to Pārśvanātha’s four vows) restraining all harmful activity in body, speech, and mind.',
    source: 'Sāmaññaphala Sutta (DN 2.29); Uttarādhyayana 23',
    contrastTerm: 'Pañcasīla / Paṭipadā grounded in mental cetanā',
    teachingCue: 'Decode DN 2.29’s punning Pāli phrase "sabbavāri-vārita" (restrained from all evil/cold water containing life).',
  },
  {
    term: 'Nirjarā',
    transliteration: 'निर्जरा (nirjarā)',
    tradition: 'Jain Soteriology',
    meaning:
      'Wearing away or burning off previously accumulated physical karmic matter from the soul through deliberate ascetic endurance (tapas).',
    source: 'Devadaha Sutta (MN 101); Tattvārthasūtra 9',
    contrastTerm: 'Buddhist rejection of attakilamathānuyoga (self-mortification)',
    teachingCue: 'Explain why Jains value bodily pain positively as karmic debt-burning while Buddhists deem self-torture fruitless.',
  },
  {
    term: 'Sassatavāda',
    transliteration: 'सस्सतवाद (sassatavāda)',
    tradition: 'Brahmajāla Taxonomy (DN 1)',
    meaning:
      'Eternalism: the metaphysical view that self and world are unproduced, barren as a mountain peak, and persist eternally unchanged.',
    source: 'Brahmajāla Sutta (DN 1.1.30–36); SN 12.15',
    contrastTerm: 'Ucchedavāda (annihilationism) & Majjhima-paṭipadā',
    teachingCue: 'Show that DN 1 traces eternalism not to malice, but to finite meditative memory mistaken for eternity.',
  },
  {
    term: 'Ekaccasassatavāda',
    transliteration: 'एकच्चसस्सतवाद (ekaccasassatavāda)',
    tradition: 'Brahmajāla Taxonomy (DN 1)',
    meaning:
      'Partial Eternalism: holding that some aspect of reality (e.g., Brahmā or mental consciousness) is eternal while bodies and lesser beings are impermanent.',
    source: 'Brahmajāla Sutta (DN 1.2.1–15)',
    contrastTerm: 'Complete Sassatavāda & Sabbe saṅkhārā aniccā',
    teachingCue: 'Point out that personal-creator theism and Cartesian mind-body dualism both land here in DN 1.',
  },
  {
    term: 'Adhiccasamuppanna',
    transliteration: 'अधिच्चसमुप्पन्न (adhiccasamuppanna)',
    tradition: 'Brahmajāla Taxonomy (DN 1)',
    meaning:
      'Fortuitous origination: claiming that self and world arise randomly out of nothing without antecedent cause or condition.',
    source: 'Brahmajāla Sutta (DN 1.2.29–34); SN 12.17',
    contrastTerm: 'Paṭiccasamuppāda (conditioned co-arising)',
    teachingCue: 'Contrast "arising by chance" (adhiccasamuppanna) with "arising by conditions" (paṭiccasamuppanna).',
  },
  {
    term: 'Diṭṭhadhammanibbāna',
    transliteration: 'दिट्ठधम्मनिब्बान (diṭṭhadhammanibbāna)',
    tradition: 'Brahmajāla Taxonomy (DN 1)',
    meaning:
      'Five heterodox claims identifying either full sensory pleasure or one of the four rūpa-jhānas as final liberation here and now.',
    source: 'Brahmajāla Sutta (DN 1.3.19–25)',
    contrastTerm: 'Sandiṭṭhika Nibbāna via complete destruction of greed, hatred, and delusion',
    teachingCue: 'Warn students that the term "nibbāna here and now" can name either counterfeit jhāna-bliss or authentic arahantship.',
  },
];

export const addedConcepts: CoreConcept[] = [
  {
    id: 'purusa-sukta-cosmogony',
    name: 'Puruṣa Sūkta Cosmic Dismemberment & Varṇa Ideology',
    tier: 'Basic',
    subfield: 'vedic-yajna-rta',
    definition:
      'Ṛgveda 10.90 depicts the cosmos and the four social orders (brāhmaṇa, rājanya/kṣatriya, vaiśya, śūdra) emerging from the primordial sacrifice of Cosmic Man (Puruṣa), sacralizing social hierarchy as cosmic anatomy.',
    intuitiveAnalogy:
      'Turning society into a single eternal organism whose mouth, arms, thighs, and feet cannot trade functions without violating cosmic biology.',
    mechanism:
      'By equating mouth = priest, arms = warrior, thighs = merchant/farmer, and feet = servant, late Vedic ideology grounded hereditary varṇa privileges in sacrificial cosmogony.',
    nuanceAndEdgeCases:
      'Indologists note RV 10.90 is a late tenth-maṇḍala hymn and the sole Ṛgvedic passage naming the four varṇas—showing hierarchical caste theology solidified gradually rather than existing identically in earliest Vedic times.',
    argueAndTeachPlaybook:
      'Pair RV 10.90 directly with DN 27 (Aggañña Sutta) and MN 93 (Assalāyana) to show how early Buddhism dismantled birth-based ontology with historical social-contract theory.',
    linkedConceptIds: ['vedic-rta-to-yajna', 'varnasrama-critique-buddhism'],
    linkedSuiteIds: ['ambedkar-navayana-liberation', 'buddhavacana-nikayas'],
    primarySource: 'Ṛgveda 10.90.11–12; Aggañña Sutta (DN 27)',
    recallAnchor: 'RV 10.90 Puruṣa limbs → Varṇa ontology; DN 27 mocks & historicizes it.',
  },
  {
    id: 'pranagnihotra-interiorization',
    name: 'Prāṇāgnihotra & Forest Interiorization of Sacrifice',
    tier: 'Intermediate',
    subfield: 'vedic-yajna-rta',
    definition:
      'The Āraṇyaka and early Upaniṣadic reinterpretation of the twice-daily Agnihotra fire-sacrifice as a continuous meditative offering into the five vital breaths (prāṇas) within one’s own body.',
    intuitiveAnalogy:
      'Converting a physical brick altar and ghee ladle into an internal metabolic sanctuary where every inhalation and meal becomes a silent sacrifice.',
    mechanism:
      'When ascetic wanderers lacked external sacrificial fires, priests/contemplatives preserved ritual efficacy by mapping fire, fuel, and oblation onto prāṇa, speech, and food (Chāndogya 5.19–24; Kauṣītaki 2.5).',
    nuanceAndEdgeCases:
      'This move both protected Vedic prestige against ascetic withdrawal and inadvertently undermined priestly monopoly—preparing the Buddhist redirection of "true fire-tending" to ethical self-mastery (SN 7.9, AN 7.44).',
    argueAndTeachPlaybook:
      'Demonstrate the continuity of metaphorical strategy: Upaniṣads interiorize fire into prāṇa; the Buddha interiorizes fire into overcoming the three fires of greed, hatred, and delusion (SN 35.28).',
    linkedConceptIds: ['vedic-rta-to-yajna', 'punarmrtyu-samsara-genesis'],
    linkedSuiteIds: ['early-buddhist-praxis'],
    primarySource: 'Chāndogya Upaniṣad 5.19–24; Bṛhadāraṇyaka 1.1; Ādittapariyāya Sutta (SN 35.28)',
    recallAnchor: 'Brick altar → Prāṇa breath-altar (Upaniṣads) → Extinguishing 3 mental fires (Buddha).',
  },
  {
    id: 'para-apara-vidya-mundaka',
    name: 'Muṇḍaka Critique of Ritual Boats: Parā vs. Aparā Vidyā',
    tier: 'Intermediate',
    subfield: 'vedic-yajna-rta',
    definition:
      'The Muṇḍaka Upaniṣad’s sharp epistemic hierarchy splitting "lower knowledge" (aparā vidyā—including all four Vedas and ritual sciences!) from "higher knowledge" (parā vidyā—direct realization of the Imperishable).',
    intuitiveAnalogy:
      'Calling the entire Vedic ritual-and-heaven apparatus a "leaky, unsafe boat" (plavā hy ete adṛḍhā yajñarūpāḥ) unable to carry passengers across the ocean of rebirth.',
    mechanism:
      'While preserving formal reverence for Vedic heritage, Muṇḍaka 1.1.4–5 and 1.2.7–10 radicalize Upaniṣadic critique by demoting the Vedas themselves to aparā vidyā, trapping fools in old age and death.',
    nuanceAndEdgeCases:
      'Though Muṇḍaka is likely somewhat younger than Bṛhadāraṇyaka/Chāndogya (overlapping the śramaṇa era), it reveals how aggressively inner gnosis challenged external Brāhmaṇa orthopraxy even inside the Upaniṣadic corpus.',
    argueAndTeachPlaybook:
      'Compare Muṇḍaka’s "leaky ritual boats" with the Buddha’s "blind leading the blind" critique of Vedic ritualists in Tevijja Sutta (DN 13)—one retains Brahman-monism, the other drops both Veda and Ātman.',
    linkedConceptIds: ['punarmrtyu-samsara-genesis', 'tevijja-blind-leading-blind'],
    linkedSuiteIds: ['buddhavacana-nikayas'],
    primarySource: 'Muṇḍaka Upaniṣad 1.1.4–5, 1.2.7–10',
    recallAnchor: 'Muṇḍaka 1.2.7: Vedic yajñas = leaky boats (adṛḍhā plavāḥ); Vedas = aparā vidyā.',
  },
  {
    id: 'satapatha-agnicayana-bandhu',
    name: 'Agnicayana & Bandhutā Cosmic Homologies',
    tier: 'Advanced',
    subfield: 'vedic-yajna-rta',
    definition:
      'The monumental building of the falcon-shaped Vedic fire altar in Śatapatha Brāhmaṇa 6–10 as a symbolic reconstruction of Prajāpati’s dismembered body and cosmic time.',
    intuitiveAnalogy:
      'Building a precision scale-model of the universe out of 10,800 bricks so that aligning the altar re-synchronizes time, seasons, and the patron’s immortality.',
    mechanism:
      'Through bandhutā ("hidden connection"), the priest asserts structural equivalence between meters, layers, breaths, and cosmic spheres—treating sacrifice as constructive metaphysics rather than mere petition.',
    nuanceAndEdgeCases:
      'Paradoxically, the more cosmic power priests attributed to altar-knowledge (vidyā), the easier it became for Śāṇḍilya (ŚB 10.6.3) and later Upaniṣads to claim that knowing the truth mentally suffices without bricks.',
    argueAndTeachPlaybook:
      'Cite ŚB 10.6.3 (the famous Śāṇḍilya-vidyā appearing verbatim in Chāndogya 3.14!) as smoking-gun textual proof of Brāhmaṇa-to-Upaniṣad transition.',
    linkedConceptIds: ['vedic-rta-to-yajna', 'sandilya-vidya-monism'],
    linkedSuiteIds: ['vajrayana-tantra'],
    primarySource: 'Śatapatha Brāhmaṇa 6.1.1, 10.6.3; Chāndogya Upaniṣad 3.14',
    recallAnchor: 'ŚB 10.6.3 → ChU 3.14: Brick altar homology mutates directly into heart-space Ātman.',
  },
  {
    id: 'yajnavalkya-neti-neti',
    name: 'Yājñavalkya’s Neti Neti & Unseen Seer Epistemology',
    tier: 'Intermediate',
    subfield: 'upanisadic-atman-brahman',
    definition:
      'Yājñavalkya’s apophatic doctrine in the Bṛhadāraṇyaka Upaniṣad establishing that the ultimate subject (ātman) can never become an object of sensory or conceptual cognition.',
    intuitiveAnalogy:
      'Trying to bite your own teeth or look directly at your own unmirrored retina—every attempt to objectify the subject presupposes the very subject you are looking for.',
    mechanism:
      'In dialogues with Uṣasta, Kahola, Gārgī, and Maitreyī, Yājñavalkya asks "By what means would one know the Knower?" (BṛhU 2.4.14 / 4.5.15), eliminating subject–object duality in favor of pure non-dual awareness (vijñānaghana).',
    nuanceAndEdgeCases:
      'Careful scholars distinguish Yājñavalkya’s vijñānaghana ("mass of consciousness") from both classical Śaṅkara Advaita illusionism (māyāvāda) and Buddhist moment-to-moment viññāṇa.',
    argueAndTeachPlaybook:
      'Use Yājñavalkya’s famous question—"Where there is duality as it were, one sees another; when all has become Ātman, whom would one see?"—to illustrate non-duality before contrasting Buddhist anattā.',
    linkedConceptIds: ['upani-atman-brahman', 'antaryamin-inner-controller'],
    linkedSuiteIds: ['yogacara-cittamatra', 'tathagatagarbha-synthesis'],
    primarySource: 'Bṛhadāraṇyaka Upaniṣad 2.4.14, 3.4.2, 3.8.8, 4.5.15',
    recallAnchor: 'BṛhU 2.4.14: Vijñātāram are kena vijānīyāt ("By what would one know the Knower?").',
  },
  {
    id: 'antaryamin-inner-controller',
    name: 'Antaryāmin (Inner Controller) & Vasavattin Critique',
    tier: 'Intermediate',
    subfield: 'upanisadic-atman-brahman',
    definition:
      'Yājñavalkya’s doctrine (BṛhU 3.7) of an immortal, unseen Inner Controller dwelling inside all cosmic elements and sense faculties, contrasted directly with the Buddha’s "power-wielder" (vasavattin) refutation of self.',
    intuitiveAnalogy:
      'An invisible puppeteer inside earth, fire, eyes, and mind pulling every string without ever appearing on stage.',
    mechanism:
      'In BṛhU 3.7, Uddālaka Āruṇi asks what "thread" (sūtra) and "inner controller" hold worlds together; Yājñavalkya answers that the immortal Ātman controls every element and organ from within.',
    nuanceAndEdgeCases:
      'In SN 22.59 (Anattalakkhaṇa Sutta) and MN 35 (Cūḷasaccaka Sutta), the Buddha tests the exact criterion of an inner sovereign controller: if any aggregate were self, we could command "may my body/feeling be thus and not otherwise"—since we cannot, no antaryāmin-self exists in the aggregates.',
    argueAndTeachPlaybook:
      'Place BṛhU 3.7 alongside MN 35 ("just as a king exercises sway in his realm") to prove the early Nikāyas directly engaged the Upaniṣadic controller model of ātman.',
    linkedConceptIds: ['upani-atman-brahman', 'yajnavalkya-neti-neti'],
    linkedSuiteIds: ['buddhavacana-nikayas'],
    primarySource: 'Bṛhadāraṇyaka Upaniṣad 3.7.1–23; MN 35; SN 22.59',
    recallAnchor: 'Antaryāmin (inner ruler) vs. Vasavattin test ("can you command your skandhas?").',
  },
  {
    id: 'sandilya-vidya-monism',
    name: 'Śāṇḍilya-vidyā & Micro–Macrocosmic Ātman',
    tier: 'Basic',
    subfield: 'upanisadic-atman-brahman',
    definition:
      'The earliest condensed Upaniṣadic formulation (Chāndogya 3.14 / ŚB 10.6.3) identifying the tiny Ātman inside the lotus of the heart—smaller than a mustard seed—with the Brahman greater than heaven and earth.',
    intuitiveAnalogy:
      'An entire infinite sky reflected intact inside a single drop of dew inside the chest.',
    mechanism:
      'Combining paradox of scale (smaller than a kernel of millet, larger than all worlds) with ethical resolve (kratu), Śāṇḍilya affirms that one enters this Ātman–Brahman immediately at death.',
    nuanceAndEdgeCases:
      'Notice the phrase "sarvaṃ khalv idaṃ brahma tajjalān" ("all this is Brahman, from which it arises, dissolves, and breathes")—a monistic totality that early Buddhism avoids by refusing a single ontological ground.',
    argueAndTeachPlaybook:
      'Highlight how MN 22’s target formula ("this world is the Self...") echoes Śāṇḍilya’s "all this is Brahman, my self within the heart."',
    linkedConceptIds: ['satapatha-agnicayana-bandhu', 'upani-atman-brahman'],
    linkedSuiteIds: ['tathagatagarbha-synthesis'],
    primarySource: 'Chāndogya Upaniṣad 3.14.1–4; Śatapatha Brāhmaṇa 10.6.3',
    recallAnchor: 'ChU 3.14: Smaller than millet seed in heart = Greater than all cosmos (Tajjalān).',
  },
  {
    id: 'bhumavidya-narada-sanatkumara',
    name: 'Bhūmā-vidyā & Mastery Beyond Mantra Memorization',
    tier: 'Intermediate',
    subfield: 'upanisadic-atman-brahman',
    definition:
      'Sanatkumāra’s instruction to Nārada in Chāndogya 7, contrasting bookish Vedic erudition ("mere name," nāma) with the Plentitude (bhūmā) where one sees nothing else, hears nothing else, and experiences non-dual bliss.',
    intuitiveAnalogy:
      'Confusing an exhaustive restaurant menu (all four Vedas plus grammar and astronomy) with actually tasting the nourishing feast.',
    mechanism:
      'Nārada confesses he is merely a mantra-knower (mantravid), not a self-knower (ātmavid), and therefore still sorrowful; Sanatkumāra ascends through 15 faculties to Bhūmā ("the Infinite/Plentitude") as the sole locus of joy (sukha).',
    nuanceAndEdgeCases:
      'Both Sanatkumāra and the Buddha critique empty Vedic memorization, yet diverge at the summit: Sanatkumāra identifies bliss with infinite Ātman-plentitude, while the Buddha treats all felt sukha—even subtle—as conditioned and impermanent.',
    argueAndTeachPlaybook:
      'Use Nārada’s confession ("I know the Vedas, sir, yet I grieve") alongside DN 13 (Tevijja) to show inner dissatisfaction with Vedic scholasticism across both traditions.',
    linkedConceptIds: ['upani-atman-brahman', 'tevijja-blind-leading-blind'],
    linkedSuiteIds: ['early-buddhist-praxis'],
    primarySource: 'Chāndogya Upaniṣad 7.1–26',
    recallAnchor: 'ChU 7: Nārada = Mantravid (sorrowful) vs. Ātmavid (crossing sorrow via Bhūmā).',
  },
  {
    id: 'mandukya-avastha-turiya',
    name: 'Avasthā-traya & Turīya Consciousness Mapping',
    tier: 'Advanced',
    subfield: 'upanisadic-atman-brahman',
    definition:
      'The Upaniṣadic mapping of three empirical states—waking (jāgarita/vaiśvānara), dreaming (svapna/taijasa), and dreamless sleep (suṣupti/prājña)—culminating in the silent "Fourth" (turīya) witness-ground (prefigured in BṛhU 4.3, ChU 8.7–12, and systematized in Māṇḍūkya).',
    intuitiveAnalogy:
      'Three shifting movies projected onto one unchanging silver screen (turīya), plus the resting resonance of the syllable Oṃ (A–U–M + silence).',
    mechanism:
      'In Chāndogya 8.7–12 (Prajāpati instructing Indra) and Bṛhadāraṇyaka 4.3, deep dreamless sleep points toward desireless unity yet appears dark/unconscious to Prajāpati’s Indra; Māṇḍūkya clarifies turīya not as a fourth state alongside sleep, but the non-dual substrate of all three.',
    nuanceAndEdgeCases:
      'Māṇḍūkya Upaniṣad itself is likely post-early-Buddhist (some scholars note Gauḍapāda-era contacts), while its three-state seed in BṛhU 4.3 and ChU 8 clearly predates or parallels early Buddhism—making careful stratification essential.',
    argueAndTeachPlaybook:
      'Compare deep dreamless sleep (suṣupti) in ChU 8 with the Buddhist attainment of cessation of perception and feeling (saññāvedayitanirodha): Upaniṣads locate an eternal witness there; early Buddhism defines it strictly by cessation of mental formations.',
    linkedConceptIds: ['yajnavalkya-neti-neti', 'upani-atman-brahman'],
    linkedSuiteIds: ['yogacara-cittamatra', 'tathagatagarbha-synthesis'],
    primarySource: 'Bṛhadāraṇyaka 4.3.7–33; Chāndogya 8.7–12; Māṇḍūkya Upaniṣad 1–12',
    recallAnchor: 'Waking + Dream + Deep Sleep → Turīya (silent screen) vs. Nirodha-samāpatti.',
  },
  {
    id: 'brhu-445-desire-karma',
    name: 'Bṛhadāraṇyaka 4.4.5 Desire–Resolve–Karma Chain',
    tier: 'Intermediate',
    subfield: 'upanisadic-atman-brahman',
    definition:
      'One of the earliest explicit psychological-karmic chains in Indian philosophy: "As one’s desire (kāma) is, so is one’s resolve (kratu); as one’s resolve is, so one acts (karma); as one acts, so one attains."',
    intuitiveAnalogy:
      'Desire is the seed, intention is the sprout, action is the trunk, and rebirth destiny is the harvest fruit.',
    mechanism:
      'In BṛhU 4.4.5–6, Yājñavalkya explains rebirth via lingering desire-attachment (kāmayamāna) and contrasts it with the desireless sage (akāmayamāna) whose breaths do not depart because "being Brahman, he goes to Brahman."',
    nuanceAndEdgeCases:
      'Remarkably close to Buddhist taṇhā → cetanā → kamma → bhava! The watershed split is that Yājñavalkya sees desire as clinging to false multiplicity hiding an eternal Ātman, whereas the Buddha sees desire as fueled by clinging to *any* notion of self.',
    argueAndTeachPlaybook:
      'Put BṛhU 4.4.5–6 beside the Twelve Nidānas to showcase both the shared Indian psychological insight into craving-driven rebirth and the decisive Buddhist departure on anattā.',
    linkedConceptIds: ['punarmrtyu-samsara-genesis', 'buddhist-middle-way-sramana'],
    linkedSuiteIds: ['early-buddhist-praxis', 'buddhavacana-nikayas'],
    primarySource: 'Bṛhadāraṇyaka Upaniṣad 4.4.5–6',
    recallAnchor: 'BṛhU 4.4.5: Kāma → Kratu → Karma → Rebirth (precursor to Buddhist Taṇhā–Cetanā).',
  },
  {
    id: 'samkhya-purusa-prakrti-dualism',
    name: 'Sāṃkhya Puruṣa–Prakṛti Dualism & Multiplicity of Souls',
    tier: 'Intermediate',
    subfield: 'samkhya-yoga-proto-dualism',
    definition:
      'The classical and epic Sāṃkhya metaphysical division of reality into uncreated, inactive, plural conscious witnesses (puruṣas) and one unconscious, dynamic material-cognitive nature (prakṛti).',
    intuitiveAnalogy:
      'A lame person with sharp eyes (puruṣa) riding on the shoulders of a blind runner (prakṛti): together they navigate the forest until the blind runner stops dancing and the rider steps free.',
    mechanism:
      'Unlike Upaniṣadic monism (one Ātman–Brahman), mature Sāṃkhya posits numerically distinct puruṣas (proved by separate births, deaths, and liberations) paired with a single productive prakṛti whose evolutes include buddhi, ahaṃkāra, manas, senses, and elements.',
    nuanceAndEdgeCases:
      'Early Mokṣadharma (Mahābhārata 12) texts sometimes speak of a 26th principle (Supreme Puruṣa/Īśvara) unifying the 25 tattvas, whereas classical Sāṃkhya rejects Īśvara—showing pre-classical Sāṃkhya was a loose family of contemplative cosmologies.',
    argueAndTeachPlaybook:
      'Emphasize that in Sāṃkhya, psychological ego (ahaṃkāra) and intellect (buddhi) are *material evolutes of prakṛti*—making Sāṃkhya dualism radically different from Cartesian mind-body dualism.',
    linkedConceptIds: ['proto-samkhya-chariot', 'alara-uddaka-samapatti'],
    linkedSuiteIds: ['yogacara-cittamatra', 'pramana-epistemology'],
    primarySource: 'Śvetāśvatara Upaniṣad 1.8–12, 4.5; Mahābhārata 12.290–306 (Mokṣadharma)',
    recallAnchor: 'Sāṃkhya = Plural Puruṣas (silent witnesses) + Single Prakṛti (includes buddhi & ego).',
  },
  {
    id: 'alara-uddaka-samapatti',
    name: 'Āḷāra Kālāma & Uddaka Rāmaputta’s Formless Samāpattis',
    tier: 'Intermediate',
    subfield: 'samkhya-yoga-proto-dualism',
    definition:
      'The pre-Buddhist contemplative attainments of "nothingness" (ākiñcaññāyatana) and "neither-perception-nor-non-perception" (nevasaññānāsaññāyatana) practiced by Gotama’s two yoga teachers in MN 26.',
    intuitiveAnalogy:
      'Turning down the radio volume until no words are audible (ākiñcaññāyatana), then hovering at the faintest threshold between sound and silence (nevasaññānāsaññāyatana)—yet leaving the radio plugged in.',
    mechanism:
      'Gotama mastered both attainments rapidly via faith, energy, mindfulness, concentration, and discernment, yet discovered they merely suppress gross sensory defilements for cosmic ages without yielding nibbāna.',
    nuanceAndEdgeCases:
      'Scholarly debate (Bronkhorst vs. Wynne) examines whether these formless realms were pre-Buddhist proto-Sāṃkhya/Upaniṣadic practices or Buddhist schematizations of early Brahmin-yogic samādhi; MN 26 explicitly depicts them as non-Buddhist precursors.',
    argueAndTeachPlaybook:
      'Use Gotama’s refusal of co-leadership under both teachers to define the structural difference between samādhi-escape and vipassanā-awakening.',
    linkedConceptIds: ['proto-samkhya-chariot', 'ditthadhammanibbana-five'],
    linkedSuiteIds: ['early-buddhist-praxis', 'theravada-abhidhamma'],
    primarySource: 'Ariyapariyesanā Sutta (MN 26); Mahāsaccaka Sutta (MN 36)',
    recallAnchor: 'Āḷāra (7th arūpa) & Uddaka (8th arūpa): Gotama rejects sublime trance without craving-extinction.',
  },
  {
    id: 'satkaryavada-proto-causality',
    name: 'Proto-Satkāryavāda (Pre-Existence of Effect in Cause)',
    tier: 'Advanced',
    subfield: 'samkhya-yoga-proto-dualism',
    definition:
      'The causal metaphysics rooted in Chāndogya 6.2 ("how could being arise from non-being?") and developed in Sāṃkhya holding that an effect already exists in latent, unmanifest form inside its material cause before manifestation.',
    intuitiveAnalogy:
      'Sesame oil is already inside sesame seeds before pressing—you cannot squeeze oil out of sand, because pressing only manifests what is pre-existent.',
    mechanism:
      'Because "nothing comes from nothing" (ex nihilo nihil fit), causation is mere transformation (pariṇāma) of an enduring material substrate (prakṛti/sat), never genuine novelty.',
    nuanceAndEdgeCases:
      'Early Buddhism rejects *both* satkāryavāda (effect pre-exists in permanent cause → eternalism) and asatkāryavāda in its chaotic sense (things pop out uncaused → adhiccasamuppanna), defending conditional arising (idappaccayatā) of genuinely new, impermanent events.',
    argueAndTeachPlaybook:
      'Show how Chāndogya 6.2’s "Sat alone existed in the beginning" seeded classical satkāryavāda, which Nāgārjuna later demolishes in MMK Chapter 1.',
    linkedConceptIds: ['upani-atman-brahman', 'samkhya-purusa-prakrti-dualism'],
    linkedSuiteIds: ['nagarjuna-madhyamaka', 'sarvastivada-vaibhasika'],
    primarySource: 'Chāndogya Upaniṣad 6.2.1–2; Mahābhārata 12; Sāṃkhyakārikā 9 (classical statement)',
    recallAnchor: 'Oil in sesame seed (Satkāryavāda) = ChU 6.2 Sat-only monism → Sāṃkhya pariṇāma.',
  },
  {
    id: 'yoga-pratyahara-dhyana',
    name: 'Pre-Buddhist Yogic Sense-Withdrawal & Tapas Matrix',
    tier: 'Basic',
    subfield: 'samkhya-yoga-proto-dualism',
    definition:
      'The shared ascetical and contemplative technology of sixth–fifth century BCE India—breath-holding (prāṇāyāma/appāṇakajhāna), sensory withdrawal (pratyāhāra), fasting, and one-pointed stillness—practiced across proto-Yoga, Jainism, and Ājīvikism.',
    intuitiveAnalogy:
      'A tortoise pulling all limbs inside its shell (Bhagavad Gītā / Kaṭha / Nikāya simile) to sever external stimulation.',
    mechanism:
      'Early yogic praxis equated mastery over sensory craving with arresting bodily motion, breath, and metabolic heat—either to burn away karma (Jain tapas) or isolate pure awareness (Kaṭha 2.3.10: "when the five senses stand still with manas and buddhi does not stir, that is the supreme course").',
    nuanceAndEdgeCases:
      'In MN 36 (Mahāsaccaka Sutta), Gotama distinguishes non-Buddhist violent breath-arrest (causing piercing headaches and stomach pains) from the joyful, non-violent first jhāna he remembered under the rose-apple tree as a child.',
    argueAndTeachPlaybook:
      'Contrast Kaṭha 2.3.10–11’s "highest state" (paramā gati) of sensory arrest with the Buddha’s joyful, lucid mindfulness (sati-sampajañña) inside jhāna.',
    linkedConceptIds: ['alara-uddaka-samapatti', 'proto-samkhya-chariot'],
    linkedSuiteIds: ['early-buddhist-praxis'],
    primarySource: 'Kaṭha Upaniṣad 2.3.10–11; Śvetāśvatara 2.8–15; Mahāsaccaka Sutta (MN 36)',
    recallAnchor: 'Kaṭha 2.3.10 defines Yoga as steady sense-reining; MN 36 rejects violent breath-suppression.',
  },
  {
    id: 'sramana-counterculture',
    name: 'Śramaṇa–Brāhmaṇa Polarity (Snake & Mongoose Motif)',
    tier: 'Basic',
    subfield: 'sramana-second-urbanization',
    definition:
      'The structural sociological opposition in ancient India between hereditary, household-based Vedic priests (brāhmaṇas) and celibate, mendicant renouncers (śramaṇas), immortalized by grammarian Patañjali as naturally antagonistic like snake and mongoose.',
    intuitiveAnalogy:
      'Two parallel ecosystems competing for royal patronage and lay prestige: temple/altar ritual specialists vs. forest/urban philosophical mendicants.',
    mechanism:
      'While compound phrases like "samaṇa-brāhmaṇā" in Aśokan edicts and Nikāyas show both groups enjoyed public alms and respect, they clashed over Vedic infallibility, animal sacrifice, birth-based caste, and whether householder life or renunciation is ideal.',
    nuanceAndEdgeCases:
      'Ironically, Brahmanism later absorbed renouncer ideals by creating the four-stage āśrama system (placing saṃnyāsa at the end of life after marriage and ritual duty), neutralizing the śramaṇa threat of lifelong youthful renunciation.',
    argueAndTeachPlaybook:
      'Explain the āśrama synthesis (Dharmasūtras) as Brahmanism’s brilliant institutional counter-move to keep youths from abandoning Vedic marriage for śramaṇa orders.',
    linkedConceptIds: ['greater-magadha-matrix', 'varnasrama-critique-buddhism'],
    linkedSuiteIds: ['councils-and-canonization', 'ambedkar-navayana-liberation'],
    primarySource: 'Patañjali Mahābhāṣya 2.4.9; Aśoka Rock Edicts; Gautama Dharmasūtra 3',
    recallAnchor: 'Śramaṇa–Brāhmaṇa = snake & mongoose; Āśrama system domesticated renunciation into old age.',
  },
  {
    id: 'kutuhalasala-debate-culture',
    name: 'Kutūhalasālā & Royal Debate Patronage',
    tier: 'Intermediate',
    subfield: 'sramana-second-urbanization',
    definition:
      'Public "halls of curiosity/debate" (kutūhalasālā) in parks around Rājagaha, Sāvatthī, and Vesālī where rival śramaṇa and brāhmaṇa leaders debated metaphysics before crowds, merchants, and kings.',
    intuitiveAnalogy:
      'An ancient Gangetic Agora or public speaker’s park where philosophical schools won converts, prestige, and royal endowments through live dialectics.',
    mechanism:
      'Texts like the Udumbarikā-sīhanāda Sutta (DN 25), Poṭṭhapāda Sutta (DN 9), and Sandaka Sutta (MN 76) depict wandering paribbājakas gathering in queen Mallikā’s or Queen Udumbarikā’s halls to test doctrines under strict rules of debate.',
    nuanceAndEdgeCases:
      'Public debate bred both rigorous logic (early rules of contradiction and analogy) and theatrical sophistry (vāda-chala), explaining why the Buddha warns monks against contentious wrangling (Kalahavivāda Sutta, Sn 4.11) while still engaging masters.',
    argueAndTeachPlaybook:
      'Paint the scene of Queen Mallikā’s park in DN 9 ("shut up, quiet down—the ascetic Gotama is approaching!") to show how lively and public pre-Buddhist philosophy actually was.',
    linkedConceptIds: ['greater-magadha-matrix', 'ganasangha-institutional-model'],
    linkedSuiteIds: ['pramana-epistemology', 'early-buddhist-praxis'],
    primarySource: 'Poṭṭhapāda Sutta (DN 9); Udumbarikā Sutta (DN 25); Sandaka Sutta (MN 76)',
    recallAnchor: 'Kutūhalasālā = public curiosity-parks driving Indian dialectics and conversion.',
  },
  {
    id: 'ganasangha-institutional-model',
    name: 'Vajjian Gaṇasaṅgha Constitutionalism in the Early Saṅgha',
    tier: 'Intermediate',
    subfield: 'sramana-second-urbanization',
    definition:
      'The direct transfer of egalitarian, assembly-based governance practices from northern Indian oligarchic republics (Vajji, Śākya, Malla) into early Buddhist monastic law (Vinaya).',
    intuitiveAnalogy:
      'A citizen senate drafting parliamentary rules of order—quorum, agenda motions (ñatti), unanimous or ballot voting (salākā)—inside a mendicant community.',
    mechanism:
      'In DN 16.1, when King Ajātasattu plans to conquer the Vajjians, the Buddha lists seven conditions keeping the Vajjians invincible (frequent assemblies, concord, preserving ancient law, honoring elders) and immediately instructs the monks in seven parallel monastic conditions.',
    nuanceAndEdgeCases:
      'Gaṇasaṅghas were oligarchic republics of kṣatriya clans rather than universal modern democracies; the Buddhist Saṅgha radicalized the model by opening assembly parity across former castes.',
    argueAndTeachPlaybook:
      'Point out to political philosophy students that the Pāli Vinaya preserves the oldest detailed parliamentary procedure surviving from ancient Asia, inherited from Magadhan-edge republics.',
    linkedConceptIds: ['greater-magadha-matrix', 'varnasrama-critique-buddhism'],
    linkedSuiteIds: ['councils-and-canonization', 'ambedkar-navayana-liberation'],
    primarySource: 'Mahāparinibbāna Sutta (DN 16.1.1–11); Vinaya Cullavagga 4',
    recallAnchor: 'DN 16: Vajjian 7 non-decline rules → Monastic Saṅgha parliamentary procedures.',
  },
  {
    id: 'varnasrama-critique-buddhism',
    name: 'Early Śramaṇa Deconstruction of Varṇa Essentialism',
    tier: 'Basic',
    subfield: 'sramana-second-urbanization',
    definition:
      'The multi-pronged critique by Buddhists, Jains, and Ājīvikas against the Vedic doctrine that birth (jāti) confers intrinsic spiritual purity, ontological hierarchy, or exclusive access to liberation.',
    intuitiveAnalogy:
      'Judges testing coins by gold purity rather than mint-stamp: a coin struck in a village forge of pure gold outperforms a lead coin stamped in a royal palace.',
    mechanism:
      'In Vāseṭṭha Sutta (MN 98 / Sn 3.9), the Buddha argues biologically: grass, trees, worms, birds, and cattle have distinct species marks, whereas humans share one anatomical species—distinctions of farmer, artisan, merchant, or brāhmaṇa are occupational conventions (kamma-jāti), not biological essences.',
    nuanceAndEdgeCases:
      'While early Buddhism abolished caste distinctions *inside* the monastic Saṅgha ("as rivers lose their names upon entering the ocean," Ud 5.5), it critiqued lay caste arrogance without advocating armed revolution against secular kingship.',
    argueAndTeachPlaybook:
      'Cite MN 98’s biological species argument ("no species-mark divides human from human") as one of the earliest scientific arguments against biological racism/casteism in world history.',
    linkedConceptIds: ['purusa-sukta-cosmogony', 'sramana-counterculture'],
    linkedSuiteIds: ['ambedkar-navayana-liberation', 'engaged-buddhism-ecophilosophy'],
    primarySource: 'Vāseṭṭha Sutta (MN 98 / Sn 3.9); Assalāyana Sutta (MN 93); Udāna 5.5',
    recallAnchor: 'MN 98 biological unity argument: humans share one species; occupational labels are conventional.',
  },
  {
    id: 'purana-kassapa-akiriyavada',
    name: 'Pūraṇa Kassapa’s Akiriyavāda (Radical Moral Anti-Realism)',
    tier: 'Basic',
    subfield: 'six-teachers-samannaphala',
    definition:
      'The doctrine ascribed to Pūraṇa Kassapa in DN 2.17 asserting that actions of extreme violence or supreme generosity produce zero moral merit (puñña) or demerit (pāpa).',
    intuitiveAnalogy:
      'A ledger book whose ink evaporates the instant you write in it: murder on the south bank of the Ganges and charity on the north bank leave the exact same blank page.',
    mechanism:
      'Whether one hacks beings into a heap of flesh or gives vast alms, "there is no evil from that, no coming of evil; no merit from that, no coming of merit"—separating physical action completely from moral accountability.',
    nuanceAndEdgeCases:
      'Later Pāli commentaries sometimes link Pūraṇa Kassapa with Ājīvika figures (AN 6.57 depicts Pūraṇa Kassapa teaching the sixfold abhijāti schema!), suggesting real historical cross-pollination between Kassapa and Gosāla’s followers.',
    argueAndTeachPlaybook:
      'Use AN 6.57 as an expert nuance showing why Pāli traditions sometimes conflated Pūraṇa and Makkhali, while DN 2 keeps Kassapa focused strictly on ethical inefficacy (akiriyavāda).',
    linkedConceptIds: ['makkhali-gosala-niyati', 'pakudha-sattakayavada'],
    linkedSuiteIds: ['early-buddhist-praxis'],
    primarySource: 'Sāmaññaphala Sutta (DN 2.17); Chabhijāti Sutta (AN 6.57)',
    recallAnchor: 'Kassapa = North/South bank of Ganges simile → Akiriyavāda (zero merit/demerit).',
  },
  {
    id: 'pakudha-sattakayavada',
    name: 'Pakudha Kaccāyana’s Seven-Body Atomistic Eternalism',
    tier: 'Intermediate',
    subfield: 'six-teachers-samannaphala',
    definition:
      'The radical metaphysical pluralism of Pakudha Kaccāyana positing seven uncreated, barren, unalterable substances (earth, water, fire, air, pleasure, pain, soul/jīva) that cannot interact or destroy one another.',
    intuitiveAnalogy:
      'Seven types of indestructible cosmic diamond marbles sliding past each other in empty space—no marble can ever chip, melt, or create another marble.',
    mechanism:
      'Because every fundamental constituent is eternal and non-interactive (vañjha, "barren"), even thrusting a sharp sword through a neck merely parts the interstices between the seven substances—so there is neither killer nor killed.',
    nuanceAndEdgeCases:
      'Notice the startling reification of sukha and dukkha as *substances* (kāya) alongside the four physical elements and jīva—an archaic pre-Aristotelian ontology where qualities/feelings had not yet been separated from substance!',
    argueAndTeachPlaybook:
      'Show students how Pakudha proves that "having a soul (jīva)" does NOT guarantee ethics—if soul and matter are mutually barren eternal blocks, moral agency disappears just as thoroughly as in materialism.',
    linkedConceptIds: ['ajita-kesakambali-materialism', 'purana-kassapa-akiriyavada'],
    linkedSuiteIds: ['sarvastivada-vaibhasika', 'analytic-buddhist-philosophy'],
    primarySource: 'Sāmaññaphala Sutta (DN 2.26); Sandaka Sutta (MN 76)',
    recallAnchor: 'Pakudha = 4 elements + sukha + dukkha + jīva = 7 barren eternal bodies; sword passes between.',
  },
  {
    id: 'sanjaya-amaravikkhepa',
    name: 'Sañjaya Belaṭṭhiputta’s Amarāvikkhepa Scepticism',
    tier: 'Intermediate',
    subfield: 'six-teachers-samannaphala',
    definition:
      'The non-committal epistemological stance of Sañjaya Belaṭṭhiputta, who met every speculative or ethical-karmic question with a fourfold denial ("not thus, not otherwise, not neither, not not-neither").',
    intuitiveAnalogy:
      'An eel slipping through wet fingers whenever asked to commit to any philosophical proposition—even whether wholesome deeds bear fruit.',
    mechanism:
      'Applying a four-position rejection formula across ten metaphysical questions (afterlife existence, spontaneous rebirth, fruits of good/bad kamma, post-mortem state of a Tathāgata), Sañjaya avoids asserting any proposition whatsoever.',
    nuanceAndEdgeCases:
      'Historical irony: Sāriputta and Moggallāna—the Buddha’s two foremost disciples—were originally senior disciples of a wanderer named Sañjaya in Rājagaha (Vinaya Mahāvagga 1.23), leaving him immediately upon hearing Assaji’s verse on conditioned causation ("ye dhammā hetuppabhavā...").',
    argueAndTeachPlaybook:
      'Tell the story of Sāriputta leaving Sañjaya for Assaji’s causal verse to dramatize the contrast between sterile scepticism and explanatory dependent co-arising.',
    linkedConceptIds: ['brahmajala-sixty-two-grid', 'avyakata-vs-amaravikkhepa'],
    linkedSuiteIds: ['nagarjuna-madhyamaka', 'early-buddhist-praxis'],
    primarySource: 'Sāmaññaphala Sutta (DN 2.32); Brahmajāla Sutta (DN 1.2.24–28); Vinaya Mahāvagga 1.23',
    recallAnchor: 'Sañjaya = Eel-wriggler 4-fold refusal; Sāriputta & Moggallāna left him for causal Dhamma.',
  },
  {
    id: 'ajivika-abhijati-cosmology',
    name: 'Ājīvika Cosmic Determinism & Six Abhijātis',
    tier: 'Advanced',
    subfield: 'six-teachers-samannaphala',
    definition:
      'The elaborate mathematical and biological cosmology of the Ājīvikas (Makkhali Gosāla), featuring 8,400,000 great eons, 4,900 Ājīvika livelihoods, 7 human/divine/hellish classes, and 6 color-coded soul lineages (abhijāti).',
    intuitiveAnalogy:
      'A gigantic cosmic computer script pre-compiled down to the exact micro-number of rebirths and the precise spiritual color-tint of every soul.',
    mechanism:
      'Despite rejecting moral causation (kamma) and free human effort (purisakāra), Ājīvika cosmology preserved rigid structural order: every soul passes sequentially through black, blue, red, yellow, white, and supremely white states before automatic release (maṇḍapāna / final drink crisis).',
    nuanceAndEdgeCases:
      'Scholars (A.L. Basham) note that Ājīvikas survived as an influential ascetic order for over 1,500 years (receiving cave donations from Emperor Aśoka and surviving in South India into the medieval period), proving Gosāla was a major philosophical rival, not a marginal footnote.',
    argueAndTeachPlaybook:
      'Mention Aśoka’s Barabar Hill cave inscriptions dedicated to the Ājīvikas so students grasp how formidable and long-lived Gosāla’s order actually was.',
    linkedConceptIds: ['makkhali-gosala-niyati', 'purana-kassapa-akiriyavada'],
    linkedSuiteIds: ['councils-and-canonization'],
    primarySource: 'Sāmaññaphala Sutta (DN 2.20); Chabhijāti Sutta (AN 6.57); Bhagavatī Sūtra 15',
    recallAnchor: 'Ājīvikas: 8.4M eons + 6 abhijātis + Barabar caves; rival order lasting over a millennium.',
  },
  {
    id: 'jain-syadvada-anekanta-roots',
    name: 'Early Jain Syādvāda & Non-One-Sidedness Roots',
    tier: 'Advanced',
    subfield: 'six-teachers-samannaphala',
    definition:
      'The embryonic Jain method of qualified perspectival assertion ("maybe/from one perspective it is," syāt) emerging in early Ardhamāgadhī dialogues to reconcile permanence of soul-substance (dravya) with change of karmic modes (paryāya).',
    intuitiveAnalogy:
      'A gold necklace melted into a ring: from the perspective of gold-substance it is permanent; from the perspective of necklace-shape it perished; from the perspective of ring-shape it originated.',
    mechanism:
      'Recorded already in Mahāvīra’s answers to Gautama Indrabhūti in the Bhagavatī Sūtra ("from one aspect the soul is eternal, from another non-eternal"), this perspectival realism avoids absolute dogmatism while retaining eternal substance ontology.',
    nuanceAndEdgeCases:
      'Compare with the Buddha’s vibhajjavāda ("teaching by making distinctions"): Jains use perspectivism to *preserve* eternalist substance alongside change, whereas the Buddha uses analytical distinction to dissolve substance altogether.',
    argueAndTeachPlaybook:
      'Use the gold-ornament analogy to teach why Jainism can coherently say "eternal and non-eternal" without collapsing into Buddhist emptiness.',
    linkedConceptIds: ['nigantha-nataputta-catuyama', 'vibhajjavada-vs-syadvada'],
    linkedSuiteIds: ['early-sectarianism', 'analytic-buddhist-philosophy'],
    primarySource: 'Bhagavatī Sūtra (Viyāhapaṇṇatti); Sūtrakṛtāṅga 1.14; MN 99',
    recallAnchor: 'Jain Anekāntavāda: eternal as substance (dravya), impermanent as mode (paryāya).',
  },
  {
    id: 'carvaka-lokayata-hedonism-nuance',
    name: 'Ajita’s Ascetic Materialism vs. Classical Cārvāka Lokāyata',
    tier: 'Intermediate',
    subfield: 'six-teachers-samannaphala',
    definition:
      'The important historical distinction between Ajita Kesakambalī—an ascetic śramaṇa wearing a coarse hair-blanket who denied karma and afterlife—and later urban Cārvāka–Lokāyata hedonism.',
    intuitiveAnalogy:
      'Epicurus in a monk’s hair-shirt vs. a cynical aristocrat drinking wine on borrowed credit: both are physicalists, yet their lifestyles are poles apart.',
    mechanism:
      'Ajita in DN 2 lived an austere renouncer’s life ("kesakambalī" = hair-blanket wearer) even while preaching four-element annihilationism, whereas later Brahmanical/Buddhist doxographies (Sarvadarśanasaṃgraha) caricature Lokāyata as sensual hedonism mocking priests.',
    nuanceAndEdgeCases:
      'Even the word "Lokāyata" in early Nikāyas (e.g., DN 5, AN 3.58) often meant "worldly casuistry/sophistry" studied by Brahmins before becoming the standard label for physicalist schools.',
    argueAndTeachPlaybook:
      'Protect students from projecting medieval Madhva’s famous Cārvāka verse ("drink ghee on credit") mechanically onto the austere sixth-century BCE hair-blanket ascetic Ajita.',
    linkedConceptIds: ['ajita-kesakambali-materialism', 'payasi-empirical-reductio'],
    linkedSuiteIds: ['pramana-epistemology'],
    primarySource: 'DN 2.23; DN 23; Kūṭadanta Sutta (DN 5); Sarvadarśanasaṃgraha Ch. 1 (contrast)',
    recallAnchor: 'Ajita = austere hair-blanket materialist; Lokāyata = originally "worldly sophistry" → Cārvāka.',
  },
  {
    id: 'pubbanta-eighteen-views',
    name: 'Pubbantakappikā: The 18 Past-Oriented Speculations',
    tier: 'Advanced',
    subfield: 'brahmajala-sixty-two-views',
    definition:
      'The first major division of the Brahmajāla Sutta (DN 1), systematically classifying all eighteen ways speculators construct theories about origins and the past: 4 eternalisms, 4 partial eternalisms, 4 cosmic finitude views, 4 eel-wriggling agnostics, and 2 fortuitous originationists.',
    intuitiveAnalogy:
      'Five lenses looking backward into cosmic history (4+4+4+4+2 = 18), each distorting incomplete yogic memory or logical extrapolation into an absolute dogma.',
    mechanism:
      'Each past-view attempts to answer "Did I exist in the past? What was I? How did the cosmos begin?" either by over-extending past-life recollection or by over-generalizing rational inference (takka).',
    nuanceAndEdgeCases:
      'Notice why 4 eel-wrigglings (amarāvikkhepa) and 4 cosmic extent views (antānanta) sit inside the *past*-oriented 18: in DN 1, cosmological finitude and sceptical refusal on good/bad realms stem from failing to resolve foundational past/world-order questions.',
    argueAndTeachPlaybook:
      'Drill the formula 4 + 4 + 4 + 4 + 2 = 18 so students can place any past-origin view (like creationism or chance) in seconds.',
    linkedConceptIds: ['brahmajala-sixty-two-grid', 'ekaccasassatavada-brahma-delusion'],
    linkedSuiteIds: ['buddhavacana-nikayas'],
    primarySource: 'Brahmajāla Sutta (DN 1.1.28–2.34)',
    recallAnchor: '18 Past Views = 4 Sassata + 4 Ekaccasassata + 4 Antānanta + 4 Amarāvikkhepa + 2 Adhicca.',
  },
  {
    id: 'aparanta-forty-four-views',
    name: 'Aparantakappikā: The 44 Future-Oriented Speculations',
    tier: 'Advanced',
    subfield: 'brahmajala-sixty-two-views',
    definition:
      'The second major division of DN 1, mapping forty-four theories about post-mortem destiny and ultimate fulfillment: 16 percipient survivalisms, 8 non-percipient survivalisms, 8 neither-nor survivalisms, 7 annihilationisms, and 5 here-and-now nibbānas.',
    intuitiveAnalogy:
      'A five-wing future observatory (16+8+8+7+5 = 44) projecting either post-death survival, post-death erasure, or instant present bliss.',
    mechanism:
      'All forty-four future-views remain trapped in identity-view (sakkāyadiṭṭhi) because they speculate over what happens to an imagined "self" after death or what peak experience fulfills that self right now.',
    nuanceAndEdgeCases:
      'Notice the subtle structural lesson: both the 32 survivalist views and the 7 annihilationist views fall inside aparantakappikā, proving that asserting "I cease at death" is just as much a speculative future-view as asserting "I live forever."',
    argueAndTeachPlaybook:
      'Drill 16 + 8 + 8 + 7 + 5 = 44 and ask why "5 here-and-now nibbānas" count as *future/goal* views (aparanta): they project ultimate soteriological fulfillment.',
    linkedConceptIds: ['brahmajala-sixty-two-grid', 'ditthadhammanibbana-five'],
    linkedSuiteIds: ['buddhavacana-nikayas'],
    primarySource: 'Brahmajāla Sutta (DN 1.2.35–3.25)',
    recallAnchor: '44 Future Views = 16 Saññī + 8 Asaññī + 8 Nevasaññī + 7 Uccheda + 5 Diṭṭhadhammanibbāna.',
  },
  {
    id: 'ekaccasassatavada-brahma-delusion',
    name: 'Four Subtypes of Ekaccasassatavāda (Partial Eternalism)',
    tier: 'Advanced',
    subfield: 'brahmajala-sixty-two-views',
    definition:
      'DN 1’s fourfold classification of theories claiming one entity is eternal while others perish: (1) Great Brahmā creator-illusion, (2) "Play-corrupted" gods (khiḍḍāpadosikā), (3) "Mind-corrupted" gods (manopadosikā), and (4) rationalist mind-vs-body dualism.',
    intuitiveAnalogy:
      'Splitting the universe into an indestructible VIP lounge (God or pure Mind) and a disposable outer courtyard (creatures or physical senses).',
    mechanism:
      'Types 1–3 arise from meditators recalling celestial falls—either Brahmā’s palace, gods who forget to eat through sensual play, or gods who burn out through mutual envy—while Type 4 arises from rationalists dividing impermanent sense-organs from an eternal citta/viññāṇa.',
    nuanceAndEdgeCases:
      'Type 4 (DN 1.2.13–15) is a lethal conceptual trap for modern students: it sounds almost identical to Cartesian dualism or "eternal consciousness," yet the Buddha explicitly rejects it as a partial-eternalist speculation.',
    argueAndTeachPlaybook:
      'Spotlight Type 1 (theism) and Type 4 (eternal mind vs. mortal body) to show how DN 1 simultaneously critiques personal creationism and mind-substance dualism.',
    linkedConceptIds: ['brahmajala-sixty-two-grid', 'pubbanta-eighteen-views'],
    linkedSuiteIds: ['yogacara-cittamatra', 'analytic-buddhist-philosophy'],
    primarySource: 'Brahmajāla Sutta (DN 1.2.1–15)',
    recallAnchor: '4 Partial Eternalisms = Brahmā + Play-gods + Envy-gods + Rationalist Eternal-Mind/Mortal-Sense.',
  },
  {
    id: 'antananatavada-cosmic-bounds',
    name: 'Antānantavāda: Four Cosmic Spatial Hypotheses',
    tier: 'Intermediate',
    subfield: 'brahmajala-sixty-two-views',
    definition:
      'Four Brahmajāla views disputing whether the world (loka) is spatially finite, infinite, finite-vertical/infinite-horizontal, or neither finite nor infinite.',
    intuitiveAnalogy:
      'Four astronomers drawing radically incompatible maps of cosmic borders based solely on how far their meditation-telescopes happened to zoom.',
    mechanism:
      'Three derive from meditative perception of a bounded, unbounded, or asymmetrically bounded mental sphere (kasiṇa/concentration range) projected onto the cosmos; the fourth arises purely from speculative reasoning (takka).',
    nuanceAndEdgeCases:
      'These four match the first tetralemma of the famous unanswered questions (avyākata: "the world is finite / infinite / both / neither") in MN 63 and MN 72, demonstrating that DN 1 systematically anticipates the avyākata grid.',
    argueAndTeachPlaybook:
      'Point out the recurring 3+1 epistemic pattern in DN 1: three meditative-projection views plus one pure-reasoner (takkī) view.',
    linkedConceptIds: ['pubbanta-eighteen-views', 'avyakata-vs-amaravikkhepa'],
    linkedSuiteIds: ['nagarjuna-madhyamaka'],
    primarySource: 'Brahmajāla Sutta (DN 1.2.16–23); Cūḷamāluṅkya Sutta (MN 63)',
    recallAnchor: 'Antānantavāda = 3 meditative-kasiṇa projections + 1 rationalist → Finite/Infinite/Both/Neither.',
  },
  {
    id: 'ditthadhammanibbana-five',
    name: 'Five Counterfeit Nibbānas (Sensual & Jhānic Reification)',
    tier: 'Advanced',
    subfield: 'brahmajala-sixty-two-views',
    definition:
      'The closing group of five future-views in DN 1.3.19–25, where theorists mistake either full five-sense gratification or one of the four material jhānas (rūpa-jhānas) for supreme, immediate nibbāna.',
    intuitiveAnalogy:
      'Mistaking a painkiller (sense pleasure) or an anesthetized operating room (fourth jhāna equanimity) for permanent bodily cure.',
    mechanism:
      'Each theorist proclaims "this self attains supreme nibbāna here and now" (paramadiṭṭhadhammanibbāna) upon entering sensual bliss or the 1st, 2nd, 3rd, or 4th jhāna; the Buddha counters that all five remain conditioned, impermanent (saṅkhata), and subject to agitation.',
    nuanceAndEdgeCases:
      'Crucially, the Buddha does *not* reject the four jhānas—he places them as Right Concentration inside the Noble Eightfold Path! He rejects *reifying* jhāna into final liberation without uprooting craving.',
    argueAndTeachPlaybook:
      'Distinguish carefully: in DN 1, the 4th jhāna is a counterfeit *goal* when treated as final nibbāna, whereas in DN 2 it is a vital *instrument* preceding wisdom-knowledge.',
    linkedConceptIds: ['aparanta-forty-four-views', 'alara-uddaka-samapatti'],
    linkedSuiteIds: ['early-buddhist-praxis', 'chan-and-zen-philosophy'],
    primarySource: 'Brahmajāla Sutta (DN 1.3.19–25); Pañcattaya Sutta (MN 102)',
    recallAnchor: '5 Diṭṭhadhammanibbānas = Sensual pleasure + Jhānas 1–4 mistaken for final extinction.',
  },
  {
    id: 'paritassitavipphandita-genealogy',
    name: 'Phassa → Vedanā → Paritassita Genealogy of Metaphysics',
    tier: 'Expert',
    subfield: 'brahmajala-sixty-two-views',
    definition:
      'The Buddha’s second-order diagnostic conclusion to DN 1: all sixty-two metaphysical systems are merely the "trembling and wriggling" (paritassita-vipphandita) of craving conditioned by feeling (vedanā) and sensory/mental contact (phassa).',
    intuitiveAnalogy:
      'Instead of arguing over whether 62 fever-dreams are geographically accurate, a physician diagnoses the shared infection (contact + unexamined feeling → craving) generating all 62 dreams.',
    mechanism:
      'Every view-holder asserts "only this is true, all else is worthless" based on personal experience of pleasant, painful, or neutral vedanā; because they do not comprehend feeling’s conditional arising and cessation, feeling triggers craving (taṇhā), clinging (upādāna), and metaphysical fixation (diṭṭhi).',
    nuanceAndEdgeCases:
      'This move explains why DN 1 is not anti-rational or relativistic: it claims objective phenomenological truth about *how views arise from affective clinging* while refusing to play the unawakened ontology game.',
    argueAndTeachPlaybook:
      'Draw the loop: Phassa → Vedanā → Taṇhā → Upādāna → 62 Diṭṭhis. Ask students why modern analytic debates about consciousness or free will might also hide existential craving.',
    linkedConceptIds: ['brahmajala-sixty-two-grid', 'avyakata-vs-amaravikkhepa'],
    linkedSuiteIds: ['buddhavacana-nikayas', 'early-buddhist-praxis'],
    primarySource: 'Brahmajāla Sutta (DN 1.3.32–74)',
    recallAnchor: 'DN 1 climax: 62 views = trembling of craving (paritassita-vipphandita) rooted in phassa & vedanā.',
  },
  {
    id: 'brahmajala-ucchedavada',
    name: 'Seven-Stratum Annihilationism (Ucchedavāda) in DN 1',
    tier: 'Advanced',
    subfield: 'brahmajala-sixty-two-views',
    definition:
      'DN 1.3.9–16’s taxonomy showing that annihilationism occurs not only for gross physical bodies (Ajita-style materialism), but across seven ascending conceptions of a self (gross physical, divine-sensual, divine-mind-made, and the four formless spheres) each declared mortal at death.',
    intuitiveAnalogy:
      'Whether a climber thinks they fall off a 1-story porch or a 7-story skyscraper at death, both assume there is a substantial "self-object" that gets shattered at the end.',
    mechanism:
      'Each subtype identifies a subtler body or formless self ("this self is made of infinite consciousness..."), yet concludes "upon the breakup of the body it is annihilated, cut off, and does not exist after death."',
    nuanceAndEdgeCases:
      'Why would someone believe in a *formless* self that gets annihilated at death? Because meditators could accept subtle celestial or contemplative selves in this life while still denying post-mortem rebirth!',
    argueAndTeachPlaybook:
      'Use the sevenfold ucchedavāda grid to refute the simplistic idea that DN 1 only addresses crude physicalists; it catches subtle spiritual materialists too.',
    linkedConceptIds: ['ajita-kesakambali-materialism', 'aparanta-forty-four-views'],
    linkedSuiteIds: ['buddhavacana-nikayas'],
    primarySource: 'Brahmajāla Sutta (DN 1.3.9–16); Pañcattaya Sutta (MN 102)',
    recallAnchor: '7 Ucchedavādas: Gross + Kāma + Rūpa + 4 Arūpa selves all claimed to be wiped out at death.',
  },
  {
    id: 'jain-kamma-vs-buddhist-cetana',
    name: 'Jain Physicalist Kamma vs. Buddhist Psychological Cetanā',
    tier: 'Intermediate',
    subfield: 'sramana-karma-epistemology',
    definition:
      'The fundamental axis dividing the two greatest surviving śramaṇa traditions: Jains classify karma as quasi-material particles adhering through physical/verbal/mental acts (with kāyadaṇḍa heaviest), while Buddhists identify karma purely with volition (cetanā / manokamma).',
    intuitiveAnalogy:
      'Jain karma works like invisible soot sticking to a bright crystal whenever you step near smoke (even accidentally); Buddhist karma works like a mental blueprint carving habitual grooves in intention.',
    mechanism:
      'In MN 56, the Buddha forces Upāli to admit that unintentional bodily accidents cannot outweigh deliberate mental malice; in AN 6.63, the Buddha defines kamma directly as "volition (cetanā), for having willed, one acts by body, speech, and mind."',
    nuanceAndEdgeCases:
      'Because early Jainism treats physical harm as automatically binding karma, Jain monks wear mouth-cloths and sweep paths to avoid accidental killing—consistent with their physicalist ontology—whereas Buddhist monks prioritize intentional mindfulness.',
    argueAndTeachPlaybook:
      'Compare both traditions’ monastic rules on insects: sweeping the ground before sitting (Jain physical prevention) vs. intentionally cultivating non-harming awareness (Buddhist intentionality).',
    linkedConceptIds: ['nigantha-nataputta-catuyama', 'devadaha-threefold-critique'],
    linkedSuiteIds: ['early-buddhist-praxis', 'engaged-buddhism-ecophilosophy'],
    primarySource: 'Upāli Sutta (MN 56); Nibbedhika Sutta (AN 6.63); Ācārāṅga Sūtra',
    recallAnchor: 'Jain = physical soot (kāyadaṇḍa > manodaṇḍa); Buddhist = cetanā (manokamma > kāyakamma).',
  },
  {
    id: 'devadaha-threefold-critique',
    name: 'Titthāyatana & Devadaha Critique of Closed Determinisms',
    tier: 'Advanced',
    subfield: 'sramana-karma-epistemology',
    definition:
      'The Buddha’s systematic dismantling (AN 3.61, MN 101) of all three closed causal worldviews—past-karma fatalism (pubbekatahetu), creator-God determinism (issaranimmānahetu), and non-causality (ahetu-appaccaya)—in favor of open conditional agency.',
    intuitiveAnalogy:
      'All three deterministic theories lock the steering wheel of present moral responsibility—whether by past-life concrete, divine remote-control, or random wind.',
    mechanism:
      'In AN 3.61, the Buddha demonstrates that if any of the three views were true, murderers and thieves would have no moral agency or reason to strive; in SN 36.21 (Sīvaka Sutta), he adds that experience arises from eight causes (bile, phlegm, wind, imbalance, seasons, stress, external assault, and kamma)—making kamma *one* condition, not everything.',
    nuanceAndEdgeCases:
      'SN 36.21 is crucial for debunking "popular karma fatalism": claiming "everything happens strictly because of past karma" is explicitly labeled an anti-Buddhist heresy!',
    argueAndTeachPlaybook:
      'Pair AN 3.61 with SN 36.21 (Sīvaka) to show students that Buddhism rejects "everything is karma" just as firmly as it rejects "nothing is karma."',
    linkedConceptIds: ['jain-kamma-vs-buddhist-cetana', 'makkhali-gosala-niyati'],
    linkedSuiteIds: ['early-buddhist-praxis', 'ambedkar-navayana-liberation'],
    primarySource: 'Titthāyatana Sutta (AN 3.61); Devadaha Sutta (MN 101); Sīvaka Sutta (SN 36.21)',
    recallAnchor: 'AN 3.61 rejects Past-Karma-Only, God-Only, & No-Cause; SN 36.21 lists 8 causes (only 1 is kamma).',
  },
  {
    id: 'payasi-empirical-reductio',
    name: 'Pāyāsi Sutta Critique of Naive Physicalist Empiricism',
    tier: 'Intermediate',
    subfield: 'sramana-karma-epistemology',
    definition:
      'Kumāra Kassapa’s logical and analogical refutation of Chieftain Pāyāsi’s macabre empirical "proofs" against rebirth and karmic survival in Dīgha Nikāya 23.',
    intuitiveAnalogy:
      'A blind-from-birth man concluding "colors do not exist because I cannot touch them" commits the exact mistake of measuring subtle realities with coarse instruments.',
    mechanism:
      'Pāyāsi tries weighing corpses, sealing dying prisoners in iron-banded jars, and asking dead friends to report back; Kassapa replies with analogies showing that consciousness/dreams, hidden fire in wood-sticks, and breath inside a conch cannot be detected by crude physical dissection.',
    nuanceAndEdgeCases:
      'Notice that Kassapa’s analogies defend *mental/karmic continuity* without slipping into a gross physical ghost—preserving Buddhist non-substantialism while exposing physicalism’s verificationist self-contradiction.',
    argueAndTeachPlaybook:
      'Use Pāyāsi’s sealed-jar experiment to show that ancient India had explicit proto-experimental materialist arguments—and explicit philosophical rebuttals to them.',
    linkedConceptIds: ['ajita-kesakambali-materialism', 'carvaka-lokayata-hedonism-nuance'],
    linkedSuiteIds: ['pramana-epistemology', 'neuroscience-secular-ai-now'],
    primarySource: 'Pāyāsi Sutta (DN 23)',
    recallAnchor: 'DN 23: Pāyāsi weighs corpses & seals jars; Kassapa counters with dreams, conch, and fire-sticks.',
  },
  {
    id: 'vibhajjavada-vs-syadvada',
    name: 'Vibhajjavāda ("Analytical Distinction") vs. Blanket Dogma',
    tier: 'Intermediate',
    subfield: 'sramana-karma-epistemology',
    definition:
      'The Buddha’s explicit self-description (MN 99, AN 4.42) as a vibhajjavādin—one who answers complex questions by breaking down ambiguous terms rather than giving crude one-sided yes/no verdicts (ekaṃsavāda).',
    intuitiveAnalogy:
      'Asked "Is water safe?", a careful chemist replies "That depends—boiled spring water yes, stagnant pond water no," refusing a reckless yes/no binary.',
    mechanism:
      'In AN 4.42 (Pañhabyākaraṇa Sutta), four question-handling modes are distinguished: categorical yes/no (ekaṃsa), analytical distinction (vibhajja), counter-questioning (paṭipucchā), and setting aside (ṭhapanīya).',
    nuanceAndEdgeCases:
      'Vibhajjavāda later became the proud historical self-designation of the Theravāda/Mahāvihāra lineage (especially at the Third Council under Moggaliputta-Tissa), rooted directly in this Nikāya methodological principle.',
    argueAndTeachPlaybook:
      'Connect AN 4.42’s fourfold pedagogy to why the Buddha could answer "yes" categorically to the Four Noble Truths, "analyze" whether householders succeed ethically, and "set aside" the unanswered ontological riddles.',
    linkedConceptIds: ['avyakata-vs-amaravikkhepa', 'jain-syadvada-anekanta-roots'],
    linkedSuiteIds: ['theravada-abhidhamma', 'councils-and-canonization'],
    primarySource: 'Subha Sutta (MN 99); Pañhabyākaraṇa Sutta (AN 4.42)',
    recallAnchor: 'AN 4.42: 4 answers = Categorical, Analytical (Vibhajja), Counter-question, Set-aside.',
  },
  {
    id: 'avyakata-vs-amaravikkhepa',
    name: 'Avyākata ("Undeclared Questions") vs. Sceptical Evasion',
    tier: 'Expert',
    subfield: 'sramana-karma-epistemology',
    definition:
      'The crucial diagnostic distinction between the Buddha’s principled setting-aside of ten/fourteen unanswered metaphysical questions (avyākata: world eternal/not, finite/infinite, soul=body/different, Tathāgata exists/not after death) and Sañjaya’s indiscriminate eel-wriggling.',
    intuitiveAnalogy:
      'Refusing to answer "Has your unicorns’ horn turned purple?" because the premise presupposes unicorns (diagnostic rejection), vs. refusing to answer whether medicine heals illness out of cowardice (sceptical evasion).',
    mechanism:
      'In MN 63 (Cūḷamāluṅkya: poisoned arrow) and MN 72 (Aggivacchagotta: extinguished fire), the Buddha sets aside avyākata questions because (a) they are irrelevant to ending suffering and (b) every quadrant presupposes a substantial self/Tathāgata-entity ("where does an extinguished fire go?").',
    nuanceAndEdgeCases:
      'Unlike Sañjaya—who even evaded whether ethical deeds bear karmic fruit—the Buddha declares the Four Noble Truths categorically (vyākata) and sets aside only ill-formed ontological traps.',
    argueAndTeachPlaybook:
      'Use the "extinguished fire" dialogue in MN 72 to prove the Buddha’s silence is *not* ignorance or agnosticism—it is grammatical/ontological category-rejection.',
    linkedConceptIds: ['sanjaya-amaravikkhepa', 'vibhajjavada-vs-syadvada'],
    linkedSuiteIds: ['buddhavacana-nikayas', 'nagarjuna-madhyamaka'],
    primarySource: 'Cūḷamāluṅkya Sutta (MN 63); Aggivacchagotta Sutta (MN 72); DN 2.32',
    recallAnchor: 'Sañjaya evades ethics from fear/dullness; Buddha sets aside avyākata for presupposing an entity.',
  },
  {
    id: 'tevijja-blind-leading-blind',
    name: 'Tevijja Sutta Critique of Vedic Śruti & Brahmā-Union',
    tier: 'Intermediate',
    subfield: 'sramana-karma-epistemology',
    definition:
      'The Buddha’s epistemic dismantlement (DN 13) of Brahmin claims to lead followers to union with Brahmā (brahmasahavyatā) solely on the authority of memorized Vedic hymns (śruti/anussava).',
    intuitiveAnalogy:
      'A man passionately declaring "I am in love with the beauty queen of the land!" while unable to describe her caste, height, complexion, or village—or a string of blind men holding each other’s coats.',
    mechanism:
      'Asking Vāseṭṭha whether *any* Brahmin teacher, his teacher, or even the ancient Vedic seers (Atthaka, Vāmaka, Viśvāmitra) ever saw Brahmā face-to-face, the Buddha exposes Vedic hearsay (anussava) as groundless, then redefines the true path to Brahmā as ethical restraint plus boundless loving-kindness (mettā/brahmavihāra).',
    nuanceAndEdgeCases:
      'Notice the strategic brilliance: instead of attacking Brahmā’s existence directly, the Buddha proves that Brahmins’ own epistemic warrant (unbroken traditional hearsay) fails its own test, and replaces ritualism with ethical-meditative brahmavihāras.',
    argueAndTeachPlaybook:
      'Combine DN 13 (blind men analogy) with MN 95 (Caṅkī Sutta’s preservation of truth) to illustrate early Buddhist epistemic empiricism vs. Vedic revelation.',
    linkedConceptIds: ['para-apara-vidya-mundaka', 'bhumavidya-narada-sanatkumara'],
    linkedSuiteIds: ['early-buddhist-praxis', 'pramana-epistemology'],
    primarySource: 'Tevijja Sutta (DN 13); Caṅkī Sutta (MN 95)',
    recallAnchor: 'DN 13: Blind leading blind + unseen beauty queen → Vedic hearsay fails; mettā leads to Brahmā.',
  },
  {
    id: 'acelakassapa-four-causal-views',
    name: 'Acelakassapa Sutta (SN 12.17) Fourfold Causal Matrix',
    tier: 'Expert',
    subfield: 'sramana-karma-epistemology',
    definition:
      'The Buddha’s refusal of all four pre-Buddhist causal accounts of suffering presented by the naked ascetic Kassapa: self-caused (sayaṃkata), other-caused (paraṃkata), both, and uncaused/fortuitous (adhiccasamuppanna).',
    intuitiveAnalogy:
      'Rejecting four rigid explanations of a traffic jam ("driver alone," "other car alone," "both independent actors," "magic") in favor of analyzing the systemic interaction of road, speed, and signals.',
    mechanism:
      'Why reject "self-caused" and "other-caused"? Because in SN 12.17 the Buddha diagnoses "self-caused" ("the doer and experiencer are the same") as Eternalism (sassata) and "other-caused" ("one acts, a different entity suffers") as Annihilationism (uccheda)—dissolving all four horns via dependent origination (avijjā → saṅkhārā → dukkha).',
    nuanceAndEdgeCases:
      'This exact fourfold formula in SN 12.17 becomes the structural blueprint for Nāgārjuna’s opening verse of Mūlamadhyamakakārikā (MMK 1.1: "not from self, not from other, not from both, not without cause")!',
    argueAndTeachPlaybook:
      'Put SN 12.17 directly next to MMK 1.1: students are amazed to discover Nāgārjuna’s famous opening tetralemma comes straight out of an early Pāli dialogue with a naked ascetic.',
    linkedConceptIds: ['buddhist-middle-way-sramana', 'pubbanta-eighteen-views'],
    linkedSuiteIds: ['nagarjuna-madhyamaka', 'buddhavacana-nikayas'],
    primarySource: 'Acelakassapa Sutta (SN 12.17); Timbaruka Sutta (SN 12.18)',
    recallAnchor: 'SN 12.17: Rejects Self-caused (eternalism), Other-caused (annihilationism), Both, & Uncaused → Paṭiccasamuppāda.',
  },
];
