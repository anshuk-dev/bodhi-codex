import type { ExamQuestion } from '../../../types/philosophy.ts';

export const questionsPart2: ExamQuestion[] = [
  {
    id: 'bn-q151',
    number: 151,
    tier: 'Intermediate',
    subfield: 'buddhavacana-mahapadesa',
    topic: 'Mahāpadesa vs. Personal Authority in AN 4.180',
    sourceAnchor: 'AN 4.180 (Mahāpadesa Sutta)',
    stem: 'In AN 4.180, if a monk compares a purported saying of the Buddha against Sutta and Vinaya and discovers that it does NOT harmonize with Sutta or show concordance with Vinaya, what exact conclusion must be drawn?',
    options: [
      'Assume the monk who checked it lacks sufficient jhāna to understand secret doctrines',
      'Retain it as optional poetry for lay ceremonies only',
      'Conclude explicitly that "this is certainly not the word of the Blessed One; it has been wrongly grasped by that monk/community," and reject it (*chaḍḍeyyātha*)',
      'Refer the dispute to the king of Kosala for royal arbitration',
    ],
    correctIndex: 2,
    correctExplanation:
      'AN 4.180 (paralleling DN 16) sets out a decisive binary test: only if a statement descends cleanly into Sutta (*sutte otaranti*) and agrees with Vinaya (*vinaye sandissanti*) should it be concluded to be genuine *Buddhavacana* well grasped; if it diverges from Sutta and Vinaya, one must conclude *"addhā idaṃ na c’eva tassa bhagavato vacanaṃ, duggahītañ ca"* and discard it (*chaḍḍeyyātha*).',
    teachingTakeaway:
      'The Mahāpadesas are not polite suggestions; they prescribe outright rejection (*chaḍḍeyyātha*) when claims fail Sutta–Vinaya concordance.',
    distractorAnalysis: {
      0: {
        trapName: 'Guru-Infallibility Excuse',
        whyTempting: 'Discourages questioning elders.',
        refutation: 'AN 4.180 explicitly authorizes even junior monks to test claims from senior elders against Sutta and Vinaya.',
      },
      1: {
        trapName: 'Ceremonial Compromise',
        whyTempting: 'Sounds inclusive.',
        refutation: 'The text explicitly commands discarding (*chaḍḍeyyātha*) inconsistent claims.',
      },
      3: {
        trapName: 'Political Arbitration',
        whyTempting: 'Later kings like Aśoka intervened in saṅgha harmony.',
        refutation: 'AN 4.180 locates doctrinal arbitration strictly inside the *saṅgha* via Sutta and Vinaya.',
      },
    },
  },
  {
    id: 'bn-q152',
    number: 152,
    tier: 'Expert',
    subfield: 'buddhavacana-mahapadesa',
    topic: 'Sutta-Exposition by Disciples Authenticated as Buddhavacana',
    sourceAnchor: 'MN 18; MN 44; AN 10.115',
    stem: 'Why do discourses delivered primarily by senior disciples—such as Bhikkhunī Dhammadinnā (MN 44), Mahākaccāna (MN 18 / MN 138), and Sāriputta (MN 28 / MN 141)—carry full *Buddhavacana* status inside the Nikāyas?',
    options: [
      'Because disciples secretly wrote them centuries later and falsely forged the Buddha’s signature',
      'Because any monk or nun was allowed to rewrite core Dhamma freely without review',
      'Because later councils abolished the distinction between Buddha-speech and lay folklore',
      'Because the Buddha explicitly reviewed and ratified their expositions word-for-word—declaring "I would have answered in the exact same words and phrases (*eteh’ eva padehi eteh’ eva byañjanehi*)"',
    ],
    correctIndex: 3,
    correctExplanation:
      'Across MN 18, MN 44, MN 138, AN 10.115, and SN 44.1, when interlocutors report a disciple’s exposition to the Buddha, he gives formal canonical ratification (*anumodana*): *"Dhammadinnā [or Mahākaccāna / Khemā] is wise (*paṇḍitā*); had you asked me that same question, I would have explained it with these exact words and phrases; hold this in memory!"*',
    teachingTakeaway:
      'Canonical *Buddhavacana* includes *sāvakabhāsita* (disciple-spoken) and *bhikkhunī*-spoken discourses explicitly ratified as concordant with Dhamma.',
    distractorAnalysis: {
      0: {
        trapName: 'Forgery Hypothesis',
        whyTempting: 'Critical suspicion ignores internal oral conventions.',
        refutation: 'The texts transparently credit Dhammadinnā, Khemā, Mahākaccāna, and Sāriputta by name—never forging attribution.',
      },
      1: {
        trapName: 'Unchecked Freelancing Error',
        whyTempting: 'None.',
        refutation: 'MN 22 (*Aritṭha*) and MN 38 (*Sāti*) show the Buddha sharply correcting monks whose expositions distorted Dhamma.',
      },
      2: {
        trapName: 'Genre Erasure',
        whyTempting: 'None.',
        refutation: 'Ratification depends strictly on doctrinal identity (*eteh’ eva byañjanehi*).',
      },
    },
  },
  {
    id: 'bn-q153',
    number: 153,
    tier: 'Advanced',
    subfield: 'buddhavacana-mahapadesa',
    topic: 'Comparative Convergence on the First Sermon (SN 56.11 vs. Āgama/Vinaya Parallels)',
    sourceAnchor: 'SN 56.11; SĀ 379; Mūlasarvāstivāda & Dharmaguptaka Parallels',
    stem: 'What does comparative scholarship across SN 56.11, *Saṃyukta Āgama* (SĀ 379), and parallel Vinaya accounts reveal as the invariant doctrinal core of the First Sermon?',
    options: [
      'A purely mythological biography of past Buddhas without ethical teachings',
      'Only the two extremes of indulgence and mortification, without the Four Noble Truths',
      'The Middle Way (Noble Eightfold Path) avoiding sensual indulgence and self-mortification, the Four Noble Truths, the three turnings / twelve modes (*tiparivaṭṭa dvādasākāra*), and Koṇḍañña’s realization that "whatever arises is subject to cessation"',
      'A detailed Abhidharma matrix of twenty-four conditional relations',
    ],
    correctIndex: 2,
    correctExplanation:
      'While minor framing variations exist across the Pāli (*SN 56.11 / Vinaya Mahāvagga*), Sarvāstivāda (*SĀ 379*), Dharmaguptaka, and Mahīśāsaka versions (such as exact sequencing of the 12 modes or deva acclamations), all independent lineages preserve the Middle Way, the Eightfold Path, the Four Noble Truths with the 3×4 task-completion turnings, and Koṇḍañña’s *samudaya–nirodha* insight.',
    teachingTakeaway:
      'Comparative Āgama–Nikāya cross-checking confirms that the Four Noble Truths and Middle Way belong to the earliest recoverable stratum of Buddhism.',
    distractorAnalysis: {
      0: {
        trapName: 'Hagiography-Only Claim',
        whyTempting: 'None.',
        refutation: 'SN 56.11 and SĀ 379 are overwhelmingly doctrinal and soteriological.',
      },
      1: {
        trapName: 'Truncated-Sermon Error',
        whyTempting: 'Some skeptical hypotheses try carving out the Four Truths as later.',
        refutation: 'All extant Nikāya, Āgama, and Vinaya parallels share the Four Truths + Eightfold Path together.',
      },
      3: {
        trapName: 'Abhidharma Anachronism',
        whyTempting: 'The 24 conditions come from the *Paṭṭhāna*.',
        refutation: 'Post-canonical Abhidhamma developments absent from SN 56.11 / SĀ 379.',
      },
    },
  },
  {
    id: 'bn-q154',
    number: 154,
    tier: 'Basic',
    subfield: 'four-noble-truths',
    topic: 'Middle Way Between Two Behavioral Extremes in SN 56.11',
    sourceAnchor: 'SN 56.11 (Dhammacakkappavattana Sutta)',
    stem: 'In the opening lines of the Dhammacakkappavattana Sutta (SN 56.11), which two behavioral extremes (*dve antā*) must one who has gone forth avoid?',
    options: [
      'Debating logic (*takka*) and chanting verses (*gāthā*)',
      'Monastic ordination and lay generosity',
      'Devotion to sensual indulgence (*kāmasukhallikānuyoga*) and devotion to self-mortification (*attakilamathānuyoga*)',
      'Living in cities and meditating in silence',
    ],
    correctIndex: 2,
    correctExplanation:
      'SN 56.11 opens by rejecting *kāmasukhallikānuyoga* (base, vulgar, ignoble, unbeneficial pursuit of sensual pleasure) and *attakilamathānuyoga* (painful, ignoble, unbeneficial self-mortification), unveiling the *majjhimā paṭipadā*—the Noble Eightfold Path—which yields vision, knowledge, peace, direct insight, awakening, and nibbāna.',
    teachingTakeaway:
      'Notice the Buddha tested *both* extremes personally in MN 26 and MN 36 (royal luxury and near-starvation) before uncovering the Eightfold Middle Way.',
    distractorAnalysis: {
      0: {
        trapName: 'Scholastic Foil',
        whyTempting: 'None.',
        refutation: 'Both prose reasoning and verse recitation appear throughout the Nikāyas.',
      },
      1: {
        trapName: 'Role Polarity Foil',
        whyTempting: 'None.',
        refutation: 'Both lay and monastic disciples walk the Noble Path harmoniously.',
      },
      3: {
        trapName: 'Geography Foil',
        whyTempting: 'None.',
        refutation: 'Monks dwelled in both forest hermitages and urban parks (*Jetavana, Veḷuvana*).',
      },
    },
  },
  {
    id: 'bn-q155',
    number: 155,
    tier: 'Intermediate',
    subfield: 'four-noble-truths',
    topic: 'Truth 3 Synonyms in the Asankhata Saṃyutta (SN 43)',
    sourceAnchor: 'SN 43.1–44 (Asaṅkhata Saṃyutta)',
    stem: 'In SN 43 (*Asaṅkhata Saṃyutta*), which constellation of epithets does the Buddha apply directly to "the Unconditioned" (*asaṅkhata*) alongside the destruction of greed, hatred, and delusion?',
    options: [
      'Supreme Creator, Cosmic Sovereign, and Eternal Soul',
      'Imperishable physical longevity and magical gold alchemy',
      'Transience, alteration, and conditioned becoming',
      'The uninclined (*anata*), taintless (*anāsava*), truth (*sacca*), far shore (*pāra*), subtle (*nipuṇa*), deathless (*amata*), shelter (*tāṇa*), island (*dīpa*), refuge (*saraṇa*), and peace (*santi*)',
    ],
    correctIndex: 3,
    correctExplanation:
      'SN 43.1–44 strings together thirty-three positive and apophatic epithets for *nibbāna* / *asaṅkhata*—starting with "destruction of greed, hatred, delusion" and spanning *anata, anāsava, sacca, pāra, nipuṇa, sududdasa, ajajjara, dhuva, apalokita, anidassana, nippapañca, santa, amata, paṇīta, siva, khema, taṇhakkhaya, acchariya, abbhuta, anītika, nibbāna, abyāpajjha, virāga, suddhi, mutti, anālaya, dīpa, leṇa, tāṇa, saraṇa, parāyaṇa*.',
    teachingTakeaway:
      'SN 43 proves early Buddhism never defined *nibbāna* as grim nihilism: it is *khema* (safety), *santi* (peace), *amata* (deathless), and *nippapañca* (free of proliferation)—while remaining *anattā* (AN 3.136).',
    distractorAnalysis: {
      0: {
        trapName: 'Theistic-Ātman Projection',
        whyTempting: 'Words like *dhuva* ("stable") and *amata* ("deathless") occur in SN 43.',
        refutation: 'None of SN 43’s 33 terms assert a Creator God or an *ātman*; *anālaya* ("free of clinging/home") and *nippapañca* explicitly rule out egoic substance.',
      },
      1: {
        trapName: 'Alchemical Myth',
        whyTempting: 'None.',
        refutation: 'Wholly absent from the Nikāyas.',
      },
      2: {
        trapName: 'Conditioned-Marks Confusion',
        whyTempting: 'None.',
        refutation: 'Those describe *saṅkhata*, the exact opposite of *asaṅkhata*.',
      },
    },
  },
  {
    id: 'bn-q156',
    number: 156,
    tier: 'Expert',
    subfield: 'four-noble-truths',
    topic: 'Six-Step Path vs. Four Noble Truths Diagnostic Fit (MN 141 / DN 22)',
    sourceAnchor: 'DN 22 (Mahāsatipaṭṭhāna Sutta)',
    stem: 'How does the Mahāsatipaṭṭhāna Sutta (DN 22) expand the Second and Third Noble Truths (origin and cessation of craving) beyond SN 56.11’s brief statement?',
    options: [
      'It drops craving (*taṇhā*) altogether and attributes suffering solely to astral fate',
      'It states that craving arises and ceases strictly in the next lifetime without present-life visibility',
      'It systematically traces where craving arises and settles (*uppajjamānā uppajjati / nivisamānā nivisati*) and where it ceases (*pahīyamānā pahīyati*) across sixty phenomenological loci: the six sense bases, objects, consciousnesses, contacts, feelings, perceptions, volitions, cravings, initial thoughts, and sustained thoughts (10 × 6 = 60)',
      'It reduces the Four Noble Truths to four ritual offerings at stupas',
    ],
    correctIndex: 2,
    correctExplanation:
      'DN 22’s expansive *Saccapabba* (Truths section) locates *samudaya* and *nirodha* right inside *"whatever is endearing and pleasurable in the world"* (*yaṃ loke piyarūpaṃ sātarūpaṃ*), then enumerates all sixty sense-mediated sites (6 doors, 6 objects, 6 consciousnesses, 6 contacts, 6 feelings, 6 perceptions, 6 intentions, 6 cravings, 6 initial applications *vitakka*, 6 sustained thoughts *vicāra*) where craving takes root and where it can be abandoned.',
    teachingTakeaway:
      'DN 22 turns the Second and Third Noble Truths into a surgical *satipaṭṭhāna* map: craving is never an abstract cloud—it lands specifically at one of those 60 observable sensory-mental junctures.',
    distractorAnalysis: {
      0: {
        trapName: 'Fatalist Inversion',
        whyTempting: 'None.',
        refutation: 'DN 22 centers squarely on *taṇhā* and its abandonment.',
      },
      1: {
        trapName: 'Postponed-Soteriology Trap',
        whyTempting: 'None.',
        refutation: 'DN 22 promises awakening in this very life (*diṭṭheva dhamme aññā*) through observing those 60 loci right now.',
      },
      3: {
        trapName: 'Ritualist Anachronism',
        whyTempting: 'None.',
        refutation: 'Wholly absent from DN 22.',
      },
    },
  },
  {
    id: 'bn-q157',
    number: 157,
    tier: 'Intermediate',
    subfield: 'five-aggregates',
    topic: 'Seven Cases of Investigation of Aggregates (SN 22.57)',
    sourceAnchor: 'SN 22.57 (Sattaṭṭhāna Sutta)',
    stem: 'In SN 22.57 (*Sattaṭṭhāna Sutta*), what makes a monk "skilled in seven cases (*sattaṭṭhānakusalo*)" and "a triple investigator (*tividhūpaparikkhī*)" regarding the five aggregates?',
    options: [
      'Knowing seven grammatical cases of Pāli nouns and three Sanskrit meters',
      'Knowing seven monastic meals and three robe colors',
      'Knowing each aggregate’s nature, origin, cessation, path to cessation, gratification (*assāda*), danger (*ādīnava*), and escape (*nissaraṇa*)—and investigating by elements (*dhātu*), sense bases (*āyatana*), and dependent co-arising (*paṭiccasamuppāda*)',
      'Knowing seven cosmic heavens and three hells',
    ],
    correctIndex: 2,
    correctExplanation:
      'SN 22.57 (*Sattaṭṭhāna Sutta*) unites two core Nikāya templates into a seven-point mastery grid over every aggregate: the 4 Noble Truth phases (*aggregate, origin, cessation, path*) + the 3 Empirical Assessment steps (*assāda, ādīnava, nissaraṇa*) = 7 cases (*sattaṭṭhāna*); paired with investigating by *dhātu, āyatana,* and *paṭiccasamuppāda* (*tividhūpaparikkhī*).',
    teachingTakeaway:
      'Notice how SN 22.57 serves as an architectural blueprint combining nearly every major analytical method of Suite 02 in one sutta!',
    distractorAnalysis: {
      0: {
        trapName: 'Grammatical Foil',
        whyTempting: 'Sanskrit/Pāli grammar literally has seven nominal cases (*vibhatti*).',
        refutation: 'SN 22.57 defines the seven cases strictly soteriologically around the five aggregates.',
      },
      1: {
        trapName: 'Vinaya Trivia Foil',
        whyTempting: 'None.',
        refutation: 'Uncanonical.',
      },
      3: {
        trapName: 'Cosmological Foil',
        whyTempting: 'None.',
        refutation: 'Completely unrelated to SN 22.57.',
      },
    },
  },
  {
    id: 'bn-q158',
    number: 158,
    tier: 'Basic',
    subfield: 'five-aggregates',
    topic: 'Four Great Elements Composing Rūpa',
    sourceAnchor: 'MN 28; MN 62; SN 22.56',
    stem: 'In standard Nikāya definitions of the first aggregate (*rūpakkhandha*), which four great elements (*cattāro mahābhūtā*) alongside derived materiality (*upādāyarūpa*) constitute material form?',
    options: [
      'Earth (*paṭhavī*), water (*āpo*), fire (*tejo*), and wind/air (*vāyo*)',
      'Space (*ākāsa*), consciousness (*viññāṇa*), darkness (*tamas*), and light (*ābhā*)',
      'Gold, silver, iron, and copper',
      'Feeling, perception, volition, and contact',
    ],
    correctIndex: 0,
    correctExplanation:
      'Across MN 28, MN 62 (*Mahārāhulovāda*), and SN 22.56, *rūpa* is defined as the four great elements—earth (solidity/extension), water (cohesion/fluidity), fire (heat/maturation), and air/wind (motion/distension)—together with form derived from them (*catunnañca mahābhūtānaṃ upādāyarūpaṃ*).',
    teachingTakeaway:
      'The four *mahābhūtas* represent physical properties (solidity, cohesion, temperature, motion), not isolated chemical elements like H2O.',
    distractorAnalysis: {
      1: {
        trapName: 'Mixed Dhātu Intrusion',
        whyTempting: '*Ākāsa* and *viññāṇa* join the 4 elements in MN 140’s *6-element* list.',
        refutation: 'Those two are *not* part of the *cattāro mahābhūtā* defining *rūpa* (*ākāsa* is non-obstructive space, *viññāṇa* is the 5th aggregate).',
      },
      2: {
        trapName: 'Metallurgical Foil',
        whyTempting: 'None.',
        refutation: 'Metals are composed of the four *mahābhūtas*.',
      },
      3: {
        trapName: 'Mental Nāma Substitution',
        whyTempting: 'Those belong to *nāma* in SN 12.2.',
        refutation: 'Mental factors are non-material, not *mahābhūtas*.',
      },
    },
  },
  {
    id: 'bn-q159',
    number: 159,
    tier: 'Expert',
    subfield: 'five-aggregates',
    topic: 'No Essence Even Between Two Aggregates (SN 22.47)',
    sourceAnchor: 'SN 22.47 (Samanupassanā Sutta)',
    stem: 'In SN 22.47 (*Samanupassanā Sutta*), what crucial link does the Buddha establish between *sakkāyadiṭṭhi* ("regarding the aggregates as self") and the lingering notion "I am" (*asmīti*)?',
    options: [
      'Even when a monk claims "I do not regard form, feeling, etc. as self," as long as they still entertain *"I am"* toward the five clinging aggregates, *taṇhā* and *māna* remain fueled—until seeing the aggregates’ rise and fall removes *"I am"* completely, yielding full freedom',
      'He confirms *"I am"* (*asmīti*) is the true permanent Self behind *sakkāyadiṭṭhi*',
      'He states that *sakkāyadiṭṭhi* is wholly harmless as long as one feels *"I am"*',
      'He teaches that all ascetics and brahmins who hold *"I am"* escape rebirth automatically',
    ],
    correctIndex: 0,
    correctExplanation:
      'SN 22.47 explains that all ascetics and brahmins who regard anything as self regard the five *upādānakkhandhas* (or one of them). Even more subtly, when *"I am"* (*asmīti*) lingers, the five sense faculties descend into grasping and clinging. Only when *"I am"* is eradicated through dispassion toward the five aggregates do all five faculties cease fueling renewed becoming.',
    teachingTakeaway:
      'SN 22.47 reinforces SN 22.89 (*Khemaka*): the sense *"I am"* (*asmīti*) is itself grounded in clinging to the five aggregates and falls away at full awakening.',
    distractorAnalysis: {
      1: {
        trapName: 'Ahaṃkāra-Eternalism Projection',
        whyTempting: 'Advaita/Sāṅkhya sometimes treat pure "I am" (*aham asmi*) as primal consciousness.',
        refutation: 'SN 22.47 and SN 22.89 treat *asmīti* strictly as an unwholesome conceit/fetter to be uprooted.',
      },
      2: {
        trapName: 'Complacency Error',
        whyTempting: 'None.',
        refutation: 'The entire sutta urges uprooting *asmīti* alongside *samanupassanā*.',
      },
      3: {
        trapName: 'Universal-Salvation Foil',
        whyTempting: 'None.',
        refutation: 'Contradicts SN 22.47 directly.',
      },
    },
  },
  {
    id: 'bn-q160',
    number: 160,
    tier: 'Intermediate',
    subfield: 'three-marks',
    topic: 'Three Marks Applied to All Conditioned Existence (SN 22.45)',
    sourceAnchor: 'SN 22.45 (Anicca Sutta)',
    stem: 'In SN 22.45, how does the Buddha connect the Three Marks (*anicca → dukkha → anattā*) to release of mind (*cittaṃ vimuccati*)?',
    options: [
      'By advising monks to force their minds to stay permanently cheerful',
      'By declaring that what is impermanent is suffering, what is suffering is non-self, and what is non-self should be seen with right wisdom as "this is not mine, I am not this, this is not my self"—whereupon mind becomes dispassionate and liberated from taints (*anupādāya*)',
      'By teaching that only physical form is non-self while consciousness is self',
      'By instructing monks to meditate on eternal Brahmā to escape impermanence',
    ],
    correctIndex: 1,
    correctExplanation:
      'SN 22.45 delivers the clean inferential chain across all five aggregates: *yaṃ aniccaṃ taṃ dukkhaṃ; yaṃ dukkhaṃ tad anattā; yad anattā taṃ "netaṃ mama, neso ham asmi, na meso attā" ti evam etaṃ yathābhūtaṃ sammappaññāya daṭṭhabbaṃ*—leading directly to dispassion and non-clinging liberation of mind (*anupādāya āsavehi cittaṃ vimuccati*).',
    teachingTakeaway:
      'Notice the seamless arc in SN 22.45: ontological observation (*anicca*) → existential assessment (*dukkha*) → non-ownership (*anattā*) → taintless release (*vimutti*).',
    distractorAnalysis: {
      0: {
        trapName: 'Voluntaristic Cheerfulness Trap',
        whyTempting: 'None.',
        refutation: 'Forcing cheerfulness ignores *anicca* and breeds suppression.',
      },
      2: {
        trapName: 'Mind-Exemption Error',
        whyTempting: 'Classic spiritual dualism.',
        refutation: 'SN 22.45 steps identically through all five aggregates including *viññāṇa*.',
      },
      3: {
        trapName: 'Eternal-Refuge Relapse',
        whyTempting: 'None.',
        refutation: 'Brahmā is conditioned and subject to impermanence.',
      },
    },
  },
  {
    id: 'bn-q161',
    number: 161,
    tier: 'Expert',
    subfield: 'three-marks',
    topic: 'Contradiction of Calling Impermanent Blissful or Self (SN 35.140–145 / MN 109)',
    sourceAnchor: 'SN 22.59; MN 35; MN 148',
    stem: 'In Nikāya logic, why does *"Is it fitting to regard what is impermanent, unsatisfactory, and subject to change as ‘this is mine, I am this, this is my self’?"* receive an emphatic *"No, venerable sir"* (*no h’ etaṃ bhante*)?',
    options: [
      'Because "self" (*attā*) by conceptual definition in the Indian debate denotes an autonomous, permanent, immune controller—predicates logically incompatible with conditioned change, vulnerability, and dependence',
      'Because the Buddha secretly knew a real self existed elsewhere and didn’t want monks mistaking the body for it',
      'Because calling anything "mine" is banned as an ungrammatical Sanskrit error',
      'Because suffering things are morally evil and therefore taboo to mention',
    ],
    correctIndex: 0,
    correctExplanation:
      'Across SN 22.59, MN 35, and MN 148, the Buddha accepts the interlocutor’s own working definition of *attā* (autonomous controller, permanent, inherently secure/blissful) solely for *reductio ad absurdum*: since *zero* experiential factors (aggregates or sense spheres) satisfy those criteria, claiming any of them as *attā* is logically self-contradictory.',
    teachingTakeaway:
      'Early Buddhist *anattā* is an internal *reductio* using the essentialist’s own definition of *ātman*: test experience against permanence and sovereignty, and every candidate fails.',
    distractorAnalysis: {
      1: {
        trapName: 'Hidden-Ātman Hypothesis',
        whyTempting: 'Perennialists read *netaṃ mama* as "not *this*, so look for the *True* Self!"',
        refutation: 'SN 35.23 (*Sabba*), MN 22, and AN 3.136 (*sabbe dhammā anattā*) systematically close every external hiding place.',
      },
      2: {
        trapName: 'Grammar-Taboo Foil',
        whyTempting: 'None.',
        refutation: 'DN 9 explicitly permits conventional pronoun usage (*loka-sāmaññā*) without clinging.',
      },
      3: {
        trapName: 'Moral-Taboo Error',
        whyTempting: 'None.',
        refutation: 'Truth 1 requires thoroughly *studying* and understanding *dukkha*, never treating it as taboo.',
      },
    },
  },
  {
    id: 'bn-q162',
    number: 162,
    tier: 'Intermediate',
    subfield: 'dependent-co-arising',
    topic: 'How Ignorance Conditions Volitions Across Three Realms (SN 12.51)',
    sourceAnchor: 'SN 12.51 (Parivīmaṃsana Sutta)',
    stem: 'In SN 12.51 (*Parivīmaṃsana Sutta*), how does the Buddha explain the seeming puzzle that *avijjāpaccayā saṅkhārā* produces not only demeritorious (*apuññābhisaṅkhāra*) rebirths, but also meritorious (*puññābhisaṅkhāra*) and imperturbable (*āneñjābhisaṅkhāra*, formless jhāna) rebirths?',
    options: [
      'Because as long as *avijjā* (ignorance of the Four Noble Truths) remains unextinguished, even noble moral deeds and exalted formless meditative absorptions construct conditioned *kammic* formations propelling renewed *bhava* and birth—whereas an arahant whose ignorance has faded away constructs neither meritorious, demeritorious, nor imperturbable *saṅkhārā*',
      'Because meritorious deeds are caused by Brahmā while only demeritorious deeds are caused by ignorance',
      'Because an arahant stops doing all compassionate actions altogether',
      'Because imperturbable absorptions automatically grant final nibbāna without wisdom',
    ],
    correctIndex: 0,
    correctExplanation:
      'SN 12.51 (*Parivīmaṃsana Sutta*) gives one of the subtlest teachings on *kamma* and *paṭiccasamuppāda*: an unawakened person acting under *avijjā* constructs *puññābhisaṅkhāra* (leading to happy human/deva rebirth), *apuññābhisaṅkhāra* (unhappy rebirth), or *āneñjābhisaṅkhāra* (formless *arūpa* realms). When *avijjā* ceases completely, *saṅkhārā* driving future rebirth cease; the arahant feels pleasant/painful/neutral sensations knowing *"upon breakup of the body, all felt experiences without delight will cool right here"* (like a potter’s glowing vessel or heated iron cooling calmly).',
    teachingTakeaway:
      'Meritorious *kamma* produces a pleasant *saṃsāric* dream, not exit from *saṃsāra*; only wisdom uprooting *avijjā* steps off the wheel of *saṅkhārā*.',
    distractorAnalysis: {
      1: {
        trapName: 'Dual-Source Causation',
        whyTempting: 'Attributes good to God and evil to ignorance.',
        refutation: 'SN 12.51 explicitly traces all three (*puñña, apuñña, āneñja*) formations to *avijjā* when awakening is absent.',
      },
      2: {
        trapName: 'Inaction Caricature',
        whyTempting: 'Misreads "constructs neither meritorious nor demeritorious *saṅkhārā*" as doing nothing.',
        refutation: 'An arahant acts tirelessly out of compassion (e.g., teaching for 45 years), yet *kiriya* actions free of *avijjā/taṇhā* produce no rebirth-fueling *bhava*.',
      },
      3: {
        trapName: 'Ārāḷa/Uddaka Trap',
        whyTempting: 'The Buddha’s former teachers mistook formless absorptions (*āneñja*) for final liberation.',
        refutation: 'MN 26 and SN 12.51 explicitly place *āneñjābhisaṅkhāra* inside *saṃsāric* conditioning when *avijjā* remains.',
      },
    },
  },
  {
    id: 'bn-q163',
    number: 163,
    tier: 'Advanced',
    subfield: 'dependent-co-arising',
    topic: 'Wrong View of "Is It Me Who Experiences?" in SN 12.35',
    sourceAnchor: 'SN 12.35 (Avijjāpaccayā Sutta)',
    stem: 'In SN 12.35 (*Avijjāpaccayā Sutta*), when a monk asks "What, venerable sir, are aging-and-death, and *whose* is this aging-and-death (*kassa c’ idaṃ jarāmaraṇaṃ*)?", how does the Buddha correct the question’s grammar and link it directly to the *avyākata*?',
    options: [
      'He states that saying "this is aging-and-death and it belongs to *this* one" vs. "aging-and-death is one thing and the owner is another" are two verbalizations of the same eternalism/annihilationism trap (*same as soul = body vs. soul ≠ body*)—whereas with *jāti* ceasing, *jarāmaraṇa* ceases',
      'He replies that aging-and-death belongs strictly to an eternal *jīva*',
      'He concedes aging-and-death happens only to bad monks',
      'He confirms that the soul is completely separate from the aging body',
    ],
    correctIndex: 0,
    correctExplanation:
      'SN 12.35 performs a dazzling synthesis of *paṭiccasamuppāda* and *avyākata*: asking *"Whose is aging-and-death?"* forces either *"aging-and-death is identical to the sufferer"* (= *"jīva = sarīra"*, annihilationism) or *"aging-and-death is one thing, the owner another"* (= *"jīva ≠ sarīra"*, eternalism)—making the holy life impossible in both! Avoiding both extremes, the Tathāgata teaches *"jātipaccayā jarāmaraṇaṃ"* and *"jātinirodhā jarāmaraṇanirodho."* ',
    teachingTakeaway:
      'SN 12.35 proves that *paṭiccasamuppāda* and the *avyākata* refusal of *jīva =/≠ sarīra* are two faces of one single anti-essentialist logic.',
    distractorAnalysis: {
      1: {
        trapName: 'Ownership Eternalism',
        whyTempting: 'Literally *"kassa c’ idaṃ"* ("whose is this?").',
        refutation: 'The Buddha explicitly calls that question *na kallo pañho* ("improper question").',
      },
      2: {
        trapName: 'Moralistic Biology',
        whyTempting: 'None.',
        refutation: 'Even the Buddha’s own physical body aged and died (DN 16).',
      },
      3: {
        trapName: 'Jīva ≠ Sarīra Endorsement',
        whyTempting: 'Sounds spiritual.',
        refutation: 'SN 12.35 explicitly names *"aññaṃ jīvaṃ aññaṃ sarīraṃ"* as an extreme rendering the holy life impossible.',
      },
    },
  },
  {
    id: 'bn-q164',
    number: 164,
    tier: 'Basic',
    subfield: 'ayatanas-dhatus',
    topic: 'Contrast of Contact Across the Six Sense Doors',
    sourceAnchor: 'SN 35.93; MN 18; SN 12.2',
    stem: 'According to MN 18 and SN 12.2, how many factors must come together (*saṅgati*) for sensory contact (*phassa*) to arise at any sense door?',
    options: [
      'Two factors: external physical object and soul',
      'One factor: mind-organ functioning alone in silence',
      'Three factors: internal sense faculty, external sense object, and the corresponding sense consciousness (*tiṇṇaṃ saṅgati phasso*)',
      'Five factors: earth, water, fire, air, and ether',
    ],
    correctIndex: 2,
    correctExplanation:
      'MN 18 states the canonical triad explicitly: in dependence on eye and forms arises eye-consciousness; *"tiṇṇaṃ saṅgati phasso"* ("the meeting/concurrence of the three is contact"), repeated symmetrically across ear/sounds, nose/odors, tongue/tastes, body/tangibles, and mind/mental objects.',
    teachingTakeaway:
      'Even when light hits your retina while your attention is deeply absorbed elsewhere, without *cakkhu-viññāṇa* converging with organ and object, no *phassa* occurs!',
    distractorAnalysis: {
      0: {
        trapName: 'Substance-Soul Dualism',
        whyTempting: 'Replaces dependent consciousness with a soul.',
        refutation: 'MN 18 explicitly names dependent *viññāṇa*, never a soul.',
      },
      1: {
        trapName: 'Solitary-Mind Idealism',
        whyTempting: 'None.',
        refutation: 'Even mind-contact (*manosamphassa*) requires the triad: *mano + dhammā + manoviññāṇa*.',
      },
      3: {
        trapName: 'Element-List Substitution',
        whyTempting: 'None.',
        refutation: 'The five elements do not define *phassa*.',
      },
    },
  },
  {
    id: 'bn-q165',
    number: 165,
    tier: 'Expert',
    subfield: 'ayatanas-dhatus',
    topic: 'Six-Sense Basis of Lokanirodha in SN 35.107',
    sourceAnchor: 'SN 35.107 (Lokasamudaya Sutta)',
    stem: 'How does SN 35.107 (*Lokasamudaya Sutta*) explain the "origin and passing away of the world (*lokassa samudayo ca atthaṅgamo ca*)" in terms of sense spheres and *paṭiccasamuppāda*?',
    options: [
      'It traces the origin of the world directly through the six sense doors → contact → feeling → craving → clinging → becoming → birth → aging-death-suffering, and the passing away of the world through the remainderless cessation of craving at those very sense doors',
      'It calculates astronomical precession cycles of solar eclipses',
      'It asserts that the physical Earth vanishes the instant a single monk attains stream-entry',
      'It claims the world originates from Brahmā’s tears and ends by flood',
    ],
    correctIndex: 0,
    correctExplanation:
      'SN 35.107 provides one of the clearest bridges between the *āyatana* model (SN 35) and *paṭiccasamuppāda* (SN 12): beginning directly at eye + forms → eye-consciousness → contact → feeling → craving → clinging → becoming → birth → *dukkha*, it declares *"this is the origin of the world"* (*ayaṃ lokassa samudayo*), and ceasing craving → ceasing clinging → ... → ceasing *dukkha* is *"the passing away of the world"* (*lokassa atthaṅgamo*).',
    teachingTakeaway:
      'Notice how SN 35.107 starts the dependent co-arising chain right at sense-contact (Link 6) rather than *avijjā*, linking lived perception immediately to world-making and world-cessation.',
    distractorAnalysis: {
      1: {
        trapName: 'Astronomical Literalism',
        whyTempting: 'None.',
        refutation: '*Loka* in SN 35 is phenomenological-soteriological, not astrophysical.',
      },
      2: {
        trapName: 'Solipsistic World-Explosion',
        whyTempting: 'Misreads *lokanirodha* as physical planet vanishing.',
        refutation: 'The Buddha himself walked upon the physical earth for 45 years after realizing *lokanirodha* (AN 4.45).',
      },
      3: {
        trapName: 'Puranic Flood Myth',
        whyTempting: 'None.',
        refutation: 'Wholly alien to SN 35.107.',
      },
    },
  },
  {
    id: 'bn-q166',
    number: 166,
    tier: 'Intermediate',
    subfield: 'avyakata-middle-way',
    topic: 'Vatsa/Vacchagotta & Why Non-Buddhist Teachers Differ (SN 44.3–6)',
    sourceAnchor: 'SN 44.3–6 (Sāriputta-Koṭṭhita Suttas)',
    stem: 'In SN 44.3–6, when Mahākoṭṭhita asks Sāriputta *why* the four post-mortem alternatives regarding the Tathāgata are left undeclared, which four distinct psychological causes does Sāriputta give across those four consecutive dialogues?',
    options: [
      'Because declaring any of the four arises from (1) not knowing/seeing the five aggregates, (2) delighting in form/feeling/perception/formations/consciousness (*rūpārāma* etc.), (3) delighting in craving (*taṇhārāma*), or (4) delighting in becoming, clinging, or proliferation (*bhavārāma / upādānārāma / papañcārāma*)',
      'Because the Buddha secretly feared being out-debated by Brahmins',
      'Because Sāriputta didn’t know MN 72’s fire simile yet',
      'Because post-mortem existence is prohibited from discussion on full-moon days',
    ],
    correctIndex: 0,
    correctExplanation:
      'SN 44.3–6 preserve four brilliant consecutive dialogues between Sāriputta and Mahākoṭṭhita diagnosing the affective root of insisting on the four Tathāgata positions: craving/delight in the aggregates (44.3), attachment to becoming (*bhava*, 44.4), attachment to clinging (*upādāna*, 44.5), and delight in *taṇhā* or conceptual proliferation (*papañca*, 44.6). Once delight in aggregates, becoming, clinging, and *papañca* ceases, the compulsion to affirm any of the four views dies out.',
    teachingTakeaway:
      'Sāriputta and Koṭṭhita trace speculative metaphysics straight back to *rāma/abhinandana* (delight) in *khandhas, bhava, upādāna, taṇhā,* and *papañca*.',
    distractorAnalysis: {
      1: {
        trapName: 'Debate-Cowardice Caricature',
        whyTempting: 'None.',
        refutation: 'The Buddha and Sāriputta effortlessly refuted top debaters like Saccaka (MN 35) and Dīghanakha (MN 74).',
      },
      2: {
        trapName: 'Ignorance-of-Simile Foil',
        whyTempting: 'None.',
        refutation: 'Sāriputta gives a deeper *affective-causal* diagnosis complementary to MN 72.',
      },
      3: {
        trapName: 'Calendar-Taboo Foil',
        whyTempting: 'None.',
        refutation: 'Uncanonical.',
      },
    },
  },
  {
    id: 'bn-q167',
    number: 167,
    tier: 'Expert',
    subfield: 'avyakata-middle-way',
    topic: 'Dīghanakha Sutta (MN 74): Rejecting "Nothing Pleases Me" & "Everything Pleases Me"',
    sourceAnchor: 'MN 74 (Dīghanakha Sutta)',
    stem: 'In MN 74 (*Dīghanakha Sutta*), when the wanderer Dīghanakha boasts "My view is *Nothing pleases me* (*sabbaṃ me na khamati*)," how does the Buddha expose his self-contradiction and steer him to the Middle Way?',
    options: [
      'He asks whether even that very view ("Nothing pleases me") pleases him—showing that if it doesn’t, he doesn’t hold his own view; if it does, he clings just like partisans of "Everything pleases me" or "Some things please me," trapping all three in dispute—before teaching dispassionate insight into the three types of feeling (*vedanā*)',
      'He enthusiastically agrees that "Nothing pleases me" is identical to nibbāna',
      'He commands Dīghanakha to adopt "Everything pleases me" (*sabbaṃ me khamati*) instead',
      'He uses physical violence to end the debate',
    ],
    correctIndex: 0,
    correctExplanation:
      'MN 74 displays dazzling Socratic-dialectical mastery (incidentally causing Sāriputta, fanning behind the Buddha, to attain full arahantship upon hearing it!). The Buddha traps Dīghanakha’s universal negativism (*sabbaṃ me na khamati*) in a self-referential paradox, places it alongside universal affirmation and partial affirmation as three view-extremes generating disputes (*viggaha*), and guides him instead to contemplate the impermanence of pleasant, painful, and neutral feelings.',
    teachingTakeaway:
      'Anti-view extremism ("I reject all views!") still operates as an ego-clung view (*diṭṭhupādāna*) if asserted dogmatically—until *vedanā*-clinging itself dissolves.',
    distractorAnalysis: {
      1: {
        trapName: 'Pseudo-Nibbānic Cynicism',
        whyTempting: '"Nothing pleases me" sounds vaguely like *nibbidā* (disenchantment).',
        refutation: 'The Buddha explicitly dismantles Dīghanakha’s cynical slogan as self-contradictory and dispute-generating.',
      },
      2: {
        trapName: 'Polar-Swap Error',
        whyTempting: 'None.',
        refutation: 'The Buddha explicitly rejects all three views (*all, none, some*).',
      },
      3: {
        trapName: 'Foil',
        whyTempting: 'None.',
        refutation: 'Completely antithetical to Nikāya ethics.',
      },
    },
  },
  {
    id: 'bn-q168',
    number: 168,
    tier: 'Intermediate',
    subfield: 'buddhavacana-mahapadesa',
    topic: 'Four Persons Who Misrepresent vs. Represent the Tathāgata (AN 2.23–25)',
    sourceAnchor: 'AN 2.23–25',
    stem: 'According to AN 2.23–25, which two mistakes constitute misrepresenting (*abbhācikkhati*) the Tathāgata regarding textual interpretation?',
    options: [
      'Translating Pāli into Sinhala and chanting aloud in groups',
      'Questioning elderly monks and writing commentaries',
      'Explaining what was *not* spoken by the Tathāgata as spoken by him (and vice versa), and explaining a *neyyattha* (interpretable) discourse as *nītattha* (definitive) or vice versa',
      'Teaching laypeople ethics instead of deep philosophy',
    ],
    correctIndex: 2,
    correctExplanation:
      'AN 2.23–25 pair textual authenticity (*abhāsita vs. bhāsita*) with hermeneutical precision (*neyyattha vs. nītattha*). Misattribution—putting fabricated words in the Buddha’s mouth—and misreading conventional/pedagogical statements as absolute ontology (or literal ultimate statements as mere allegories) both misrepresent the Tathāgata.',
    teachingTakeaway:
      'Modern "fake Buddha quotes" violate AN 2.23; literalizing conventional person-talk (*Bhāra Sutta*) into an eternal soul violates AN 2.25.',
    distractorAnalysis: {
      0: {
        trapName: 'Translation-Taboo Error',
        whyTempting: 'None.',
        refutation: 'Early Buddhism actively encouraged translating and learning Dhamma across dialects (*sakāya niruttiyā*).',
      },
      1: {
        trapName: 'Inquiry-Taboo Error',
        whyTempting: 'None.',
        refutation: 'DN 16 explicitly encourages testing elders’ statements against Sutta and Vinaya.',
      },
      3: {
        trapName: 'Audience-Restriction Myth',
        whyTempting: 'None.',
        refutation: 'The Buddha regularly taught laypeople both ethics (*sīla/dāna*) and profound Dhamma (*anattā, suññatā*).',
      },
    },
  },
  {
    id: 'bn-q169',
    number: 169,
    tier: 'Basic',
    subfield: 'four-noble-truths',
    topic: 'Meaning of Nirodha vs. Annihilation',
    sourceAnchor: 'SN 56.11; SN 22.85; Ud 8.3',
    stem: 'What specifically ceases (*nirujjhati*) in the Third Noble Truth (*dukkha-nirodha*)?',
    options: [
      'All physical stars, mountains, and biological ecosystems',
      'The capacity to speak or think clearly while alive',
      'All compassion and goodwill toward suffering beings',
      'Craving (*taṇhā*), clinging (*upādāna*), ignorance (*avijjā*), and the resulting generation of future suffering (*dukkha*)',
    ],
    correctIndex: 3,
    correctExplanation:
      'SN 56.11 defines Truth 3 explicitly: *"It is the remainderless fading away and cessation of that very craving (*tassā yeva taṇhāya asesavirāganirodho*), giving it up, relinquishing it, letting it go, non-reliance on it."* Nothing real that makes life compassionate or wise is destroyed; only the pathogen (*taṇhā/avijjā*) and its fruit (*dukkha*) cease.',
    teachingTakeaway:
      'Truth 3 targets *taṇhā* and *dukkha*—leaving wisdom, mindfulness, and compassion fully intact during life and beyond suffering.',
    distractorAnalysis: {
      0: {
        trapName: 'Cosmic-Destruction Error',
        whyTempting: 'Misreads *lokanirodha* physically.',
        refutation: 'The physical world did not vanish when Gotama attained *nibbāna* under the Bodhi tree.',
      },
      1: {
        trapName: 'Cognitive-Blankout Error',
        whyTempting: 'None.',
        refutation: 'The Buddha displayed razor-sharp cognition and eloquence for 45 years post-awakening.',
      },
      2: {
        trapName: 'Compassion-Loss Misread',
        whyTempting: 'Assumes "non-attachment" removes love/care.',
        refutation: 'Ending greed and hatred unleashes *mettā* and *karuṇā* free of possessive strings.',
      },
    },
  },
  {
    id: 'bn-q170',
    number: 170,
    tier: 'Advanced',
    subfield: 'four-noble-truths',
    topic: 'Four Noble Truths Inside the First Watch vs. Third Watch of Awakening',
    sourceAnchor: 'MN 4 (Bhayabherava Sutta); MN 36 (Mahāsaccaka Sutta)',
    stem: 'In MN 4 and MN 36, during the third watch of the night of awakening, how do the Four Noble Truths relate to the destruction of the *āsavas*?',
    options: [
      'The Buddha applies the Four Noble Truths formula twice: directly knowing *"This is dukkha... origin... cessation... path"* AND simultaneously knowing *"These are the āsavas... this is the origin of āsavas... cessation of āsavas... path to cessation of āsavas"*, whereupon his mind is liberated from sensual, becoming, and ignorance taints',
      'He drops the Four Noble Truths in the third watch and adopts Upaniṣadic *ātman* meditation',
      'He realizes only the first two truths and leaves the third and fourth for Ānanda',
      'He attains psychic powers only, discovering the Four Truths years later at Benares',
    ],
    correctIndex: 0,
    correctExplanation:
      'MN 4 and MN 36 reveal the exact cognitive event of Buddhahood in the third watch (*āsavakkhaya-ñāṇa*): direct vision (*yathābhūtaṃ abbhaññāsiṃ*) of both the Four Noble Truths regarding *dukkha* AND the Four Noble Truths applied directly to the *āsavas*—triggering immediate liberation of mind (*kāmāsavā, bhavāsavā, avijjāsavā cittaṃ vimuccittha*) and the lion’s roar *"Khīṇā jāti... nāparaṃ itthattāya."* ',
    teachingTakeaway:
      'The Four Noble Truths were not an external sermon invented for the five ascetics; they constituted the very epistemic structure of the Buddha’s own awakening!',
    distractorAnalysis: {
      1: {
        trapName: 'Upaniṣadic-Awakening Revisionism',
        whyTempting: 'Some scholars try separating the enlightenment story from the Four Truths.',
        refutation: 'MN 4, MN 36, and MN 100 explicitly place the dual Four Truths insight at the exact climax of the third watch.',
      },
      2: {
        trapName: 'Incomplete-Awakening Foil',
        whyTempting: 'None.',
        refutation: 'All four truths are penetrated together.',
      },
      3: {
        trapName: 'Post-Bodhi Invention Foil',
        whyTempting: 'None.',
        refutation: 'Benares (SN 56.11) *communicated* what had already been realized at Bodh Gayā.',
      },
    },
  },
  {
    id: 'bn-q171',
    number: 171,
    tier: 'Intermediate',
    subfield: 'five-aggregates',
    topic: 'Refuting "Self = Consciousness" in MN 148',
    sourceAnchor: 'MN 148 (Chachakka Sutta)',
    stem: 'In MN 148 (*Chachakka Sutta*), if an opponent retreats from "the eye is self" to "eye-consciousness (*cakkhuviññāṇa*) is self" or "feeling (*vedanā*) is self," what identical refutation shuts down that retreat?',
    options: [
      'Declaring consciousness too refined to be analyzed logically',
      'Admitting consciousness is eternal while only forms change',
      'Showing that both eye-consciousness and feeling manifestly arise and pass away (*uppādavayo paññāyati*) in dependence on contact—meaning claiming them as self entails "my self arises and passes away," which is untenable (*na upapajjati*)',
      'Substituting *manoviññāṇa* as the true permanent self behind eye-consciousness',
    ],
    correctIndex: 2,
    correctExplanation:
      'MN 148 applies the *uppādavaya* (arising-and-passing-away) contradiction uniformly across all six sets of six: 6 internal bases, 6 external objects, 6 consciousnesses, 6 contacts, 6 feelings, and 6 cravings. Even *manoviññāṇa* (mind-consciousness) and *manosamphassajā vedanā* visibly arise and cease, making selfhood untenable.',
    teachingTakeaway:
      'No retreat up the ladder—from eye to form to consciousness to contact to feeling—escapes observable *uppādavaya*.',
    distractorAnalysis: {
      0: {
        trapName: 'Mystical-Exemption Trap',
        whyTempting: 'None.',
        refutation: 'MN 148 relentlessly analyzes all 36 factors without exemption.',
      },
      1: {
        trapName: 'Consciousness-Eternalism',
        whyTempting: 'Standard idealist retreat.',
        refutation: 'Explicitly disproved inside MN 148.',
      },
      3: {
        trapName: 'Mind-Consciousness Loophole',
        whyTempting: 'Hides self inside the 6th door (*mano*) after dropping the 5 physical senses.',
        refutation: 'MN 148 systematically runs the exact same refutation on *mano, dhammā, manoviññāṇa, manosamphassa,* and *manosamphassajā vedanā*.',
      },
    },
  },
  {
    id: 'bn-q172',
    number: 172,
    tier: 'Expert',
    subfield: 'five-aggregates',
    topic: 'Aggregate Clinging vs. Aggregate Cessation in SN 22.55',
    sourceAnchor: 'SN 22.55 (Udāna Sutta)',
    stem: 'In SN 22.55 (*Udāna Sutta*), what inspired utterance (*udāna*) does the Buddha explain by saying *"no ca me siyā, no ca me bhavissati; na bhavissāmi, na me bhavissati"* ("Had it not been, it would not be mine; it shall not be, and it shall not be mine")?',
    options: [
      'A nihilistic vow to destroy the physical world immediately',
      'An eternalist prayer to preserve one’s soul across future ages',
      'A reflective formula for breaking past/future attachment (*pubbanta-aparanta*) so that a monk neither delights in existing becoming nor clings to future becoming—leading either to non-returning (if a subtle clinging to peace remains) or immediate arahantship (if totally unattached)',
      'A grammatical exercise in Pāli future-tense verb conjugation',
    ],
    correctIndex: 2,
    correctExplanation:
      'In SN 22.55, a monk asks how *"no c’ assa no ca me siyā, na bhavissati na me bhavissati"* operates. The Buddha explains: an uninstructed worldling fears annihilation when hearing this (*uccheda-terror*!), whereas a wise monk sees past formations ceased (*no c’ assa...*) and relinquishes delight in future formations (*na bhavissati...*), severing the five lower fetters (or achieving arahantship outright if even subtle attachment drops).',
    teachingTakeaway:
      'Notice the exquisite psychological test in SN 22.55: the very realization that terrifies an *attā*-clinging worldling as "annihilation" liberates the noble disciple as release from future fuel.',
    distractorAnalysis: {
      0: {
        trapName: 'World-Nihilism Confusion',
        whyTempting: 'Literally the worldling’s own panicked misreading inside SN 22.55 ("I will be annihilated!").',
        refutation: 'The Buddha explicitly distinguishes the noble non-clinging insight from worldling annihilationist panic.',
      },
      1: {
        trapName: 'Polarity Inversion',
        whyTempting: 'None.',
        refutation: 'The formula explicitly negates future *becoming* (*na bhavissati*).',
      },
      3: {
        trapName: 'Grammatical Foil',
        whyTempting: 'It genuinely showcases optative + future tense forms (*siyā / bhavissati*)!',
        refutation: 'Its function in SN 22.55 is profound soteriological relinquishment, not grammar drill.',
      },
    },
  },
  {
    id: 'bn-q173',
    number: 173,
    tier: 'Basic',
    subfield: 'three-marks',
    topic: 'Non-Self Across All Conditioned and Unconditioned Realities',
    sourceAnchor: 'AN 3.136; Dhp 279',
    stem: 'Which single Pāli phrase from Dhammapada 279 and AN 3.136 guarantees that *nibbāna* itself cannot be equated with an eternal personal or cosmic Self (*ātman*)?',
    options: [
      'Sabbe saṅkhārā aniccā',
      'Sabbe saṅkhārā dukkhā',
      'Sabbe dhammā anattā',
      'Sabbe sattā sukhi hontu',
    ],
    correctIndex: 2,
    correctExplanation:
      '*Sabbe dhammā anattā* ("All phenomena/realities are non-self") deliberately shifts from *saṅkhārā* (used in the first two seals) to *dhammā*, encompassing both conditioned phenomena (*saṅkhata*) and the unconditioned *nibbāna* (*asaṅkhata*).',
    teachingTakeaway:
      'Three words—*sabbe dhammā anattā*—close the door forever on turning *nibbāna* into an Advaita-style Cosmic Self.',
    distractorAnalysis: {
      0: {
        trapName: 'First-Mark Swap',
        whyTempting: 'Part of the same triad.',
        refutation: 'Scoped strictly to *saṅkhārā* (conditioned things), not unconditioned *nibbāna*.',
      },
      1: {
        trapName: 'Second-Mark Swap',
        whyTempting: 'Part of the same triad.',
        refutation: 'Scoped strictly to *saṅkhārā*, not *nibbāna* (which is *paramaṃ sukhaṃ*).',
      },
      3: {
        trapName: 'Mettā Blessing Foil',
        whyTempting: 'Famous Pāli loving-kindness aspiration.',
        refutation: 'Not one of the Three Marks.',
      },
    },
  },
  {
    id: 'bn-q174',
    number: 174,
    tier: 'Intermediate',
    subfield: 'three-marks',
    topic: 'Six Similes for Sense-Pleasures & Impermanence in MN 54',
    sourceAnchor: 'MN 54 (Potaliya Sutta)',
    stem: 'In MN 54 (*Potaliya Sutta*), when the Buddha uses the similes of a bare meatless bone, a piece of flesh fought over by vultures, a grass torch carried against the wind, a pit of glowing embers, a dream, borrowed goods, and a fruit tree shaken down, what feature of the Three Marks do they vividly dramatize?',
    options: [
      'How clinging to impermanent (*anicca*) sensory objects inevitably converts fleeting gratification into frustration, danger, and anxiety (*dukkha*)—because one never truly owns them (*anattā*)',
      'That monks are forbidden from borrowing books or walking outdoors',
      'That dreams prove external matter does not exist',
      'That physical bones are eternal while flesh decays',
    ],
    correctIndex: 0,
    correctExplanation:
      'MN 54’s seven similes (and MN 22’s expansion to ten) illustrate why sensory pleasures provide tiny reward at massive cost: like borrowed ornaments (*yācitaka*) that owners reclaim at any moment, or a dream vanishing upon waking, impermanence (*anicca*) and non-ownership (*anattā*) guarantee distress (*dukkha*) wherever clinging persists.',
    teachingTakeaway:
      'Notice the borrowed-goods simile (*yācitakūpama*): "yours" was always on temporary loan from shifting conditions.',
    distractorAnalysis: {
      1: {
        trapName: 'Literalist Prohibition Foil',
        whyTempting: 'None.',
        refutation: 'Pure pedagogical parables for sensory attachment (*kāma*).',
      },
      2: {
        trapName: 'Dream-Idealism Misread',
        whyTempting: 'Later Yogācāra/Madhyamaka texts use the dream simile ontologically.',
        refutation: 'In MN 54, the dream simile (*supinakūpama*) highlights *transience and emptiness of lasting satisfaction* upon waking, not non-existence of external objects.',
      },
      3: {
        trapName: 'Somatic Absurdity Foil',
        whyTempting: 'None.',
        refutation: 'A meatless bone (*aṭṭhikaṅkala*) represents zero lasting nourishment.',
      },
    },
  },
  {
    id: 'bn-q175',
    number: 175,
    tier: 'Advanced',
    subfield: 'three-marks',
    topic: 'Dhammaniyāmatā in AN 3.136 vs. Contingent Creation',
    sourceAnchor: 'AN 3.136 (Uppādā Sutta)',
    stem: 'In AN 3.136 (*Uppādā Sutta*), what does the Buddha affirm about the ontological status of the Three Marks (*sabbe saṅkhārā aniccā / dukkhā; sabbe dhammā anattā*)?',
    options: [
      'They hold true only during lifetimes when a Buddha arises and preaches them',
      'They apply exclusively to human beings on Jambudīpa, not to devas or Brahmās',
      'They hold strictly as an arbitrary decree enforced by Buddhist councils',
      'Whether Tathāgatas arise or do not arise, that realm/principle (*dhātu*) remains established—as stability of Dhamma (*dhammaṭṭhitatā*) and invariable lawfulness (*dhammaniyāmatā*)—which a Tathāgata awakens to, penetrates, and proclaims',
    ],
    correctIndex: 3,
    correctExplanation:
      'AN 3.136 deploys the exact same objectivity formula found in SN 12.20 (*Paccaya Sutta*): *"Uppādā vā bhikkhave tathāgatānaṃ anuppādā vā tathāgatānaṃ, ṭhitā va sā dhātu dhammaṭṭhitatā dhammaniyāmatā: sabbe saṅkhārā aniccā..."* Impermanence, conditioned unsatisfactoriness, and universal non-self are mind-independent structural regularities discovered—never invented—by Buddhas.',
    teachingTakeaway:
      'Both *paṭiccasamuppāda* (SN 12.20) and the *tilakkhaṇa* (AN 3.136) share the exact same objective realism clause: *uppādā vā tathāgatānaṃ anuppādā vā...*',
    distractorAnalysis: {
      0: {
        trapName: 'Constructivist Relativism',
        whyTempting: 'Modern anti-realists treat Dharma solely as a cultural language game.',
        refutation: 'AN 3.136 explicitly rejects cultural relativity: the principle stands whether Buddhas appear or not.',
      },
      1: {
        trapName: 'Planetary-Scope Restriction',
        whyTempting: 'None.',
        refutation: 'Gods and Brahmās are explicitly subject to *anicca, dukkha,* and *anattā* throughout the canon (e.g., MN 49).',
      },
      2: {
        trapName: 'Institutional Positivism',
        whyTempting: 'None.',
        refutation: 'Councils merely preserve what the Buddha discovered.',
      },
    },
  },
  {
    id: 'bn-q176',
    number: 176,
    tier: 'Intermediate',
    subfield: 'dependent-co-arising',
    topic: 'Middle Way Between Self-Causation and Other-Causation (SN 12.18)',
    sourceAnchor: 'SN 12.18 (Timbaruka Sutta)',
    stem: 'In SN 12.18 (*Timbaruka Sutta*), when Timbaruka asks whether pleasure and pain (*sukhadukkha*) are self-wrought (*sayaṃkata*) or other-wrought (*paraṅkata*), how does the Buddha’s answer mirror SN 12.17 (*Acelakassapa*)?',
    options: [
      'He rejects *"the same one acts and feels pleasure/pain"* (eternalism) and *"one acts and a wholly different one feels"* (annihilationism), teaching instead *paṭiccasamuppāda* in the middle—starting from *avijjā* through *jāti* and *jarāmaraṇa*',
      'He replies that pleasure is self-wrought while pain is inflicted by others',
      'He confirms Timbaruka’s hypothesis that pleasure and pain arise without cause',
      'He refuses to speak to Timbaruka because he is a non-monastic wanderer',
    ],
    correctIndex: 0,
    correctExplanation:
      'Extending SN 12.17 (*dukkha* only) to *sukhadukkha* (both pleasure and pain) in SN 12.18, the Buddha applies the identical anti-eternalist/anti-annihilationist middle way: *vedanā* (whether pleasant or painful) arises dependently within *paṭiccasamuppāda*, avoiding both substantial identity of agent-experiencer and complete rupture.',
    teachingTakeaway:
      'Both *dukkha* (SN 12.17) and *sukha* (SN 12.18) obey the exact same Middle Way of dependent co-arising.',
    distractorAnalysis: {
      1: {
        trapName: 'Split-Karma Error',
        whyTempting: 'Sounds like a neat compromise.',
        refutation: 'Both pleasant and painful *vedanā* depend on *phassa* and *kamma* conditions equally.',
      },
      2: {
        trapName: 'Adhiccasamuppanna Foil',
        whyTempting: 'None.',
        refutation: 'Explicitly rejected in SN 12.17–18.',
      },
      3: {
        trapName: 'Exclusivity Myth',
        whyTempting: 'None.',
        refutation: 'The Buddha answers Timbaruka openly and Timbaruka takes refuge.',
      },
    },
  },
  {
    id: 'bn-q177',
    number: 177,
    tier: 'Expert',
    subfield: 'dependent-co-arising',
    topic: 'Six-Step Reverse Tracing in DN 15: Why Craving Needs Feeling & Contact',
    sourceAnchor: 'DN 15 (Mahānidāna Sutta)',
    stem: 'In DN 15 (*Mahānidāna Sutta*), what secondary branch does the Buddha trace directly off *taṇhā* (craving) *before* continuing upstream to *vedanā* and *phassa*, showing how craving explodes into social conflict?',
    options: [
      'Craving → seeking (*pariyesanā*) → gain (*lābha*) → decision-making/evaluation (*vinicchaya*) → desire-and-lust (*chandarāga*) → attachment (*ajjhosāna*) → possessiveness (*pariggaha*) → stinginess (*macchariya*) → safeguarding (*ārakkha*) → taking up sticks, swords, quarrels, and falsehoods',
      'Craving → monastic ordination → jhāna → nibbāna',
      'Craving → cosmic creation → flood → apocalypse',
      'Craving → grammatical Sanskritization → Vedic ritual',
    ],
    correctIndex: 0,
    correctExplanation:
      'One of DN 15’s most remarkable sociological insights is its nine-step *social* offshoot from *taṇhā*! While the primary causal trunk goes backward (*taṇhā ← vedanā ← phassa ← nāmarūpa ↔ viññāṇa*), DN 15 simultaneously traces *taṇhā* forward into economics and violence: craving → pursuit → acquisition → valuation → infatuation → clinging → possessiveness → stinginess → hoarding/guarding → weapons, brawls, slander, and war!',
    teachingTakeaway:
      'DN 15 proves *paṭiccasamuppāda* is not merely private interior psychology: *taṇhā* generates structural greed, hoarding, and armed conflict.',
    distractorAnalysis: {
      1: {
        trapName: 'Upanisā Swap',
        whyTempting: 'SN 12.23 does trace an upward liberative branch.',
        refutation: 'SN 12.23 pivots from *dukkha* to *saddhā*, not from *taṇhā* to *jhāna*; DN 15 traces *taṇhā* specifically into social conflict.',
      },
      2: {
        trapName: 'Apocalyptic Foil',
        whyTempting: 'None.',
        refutation: 'Absent from DN 15.',
      },
      3: {
        trapName: 'Cultural Foil',
        whyTempting: 'None.',
        refutation: 'Absent from DN 15.',
      },
    },
  },
  {
    id: 'bn-q178',
    number: 178,
    tier: 'Basic',
    subfield: 'dependent-co-arising',
    topic: 'Meaning of Paccaya ("Condition") in SN 12.20',
    sourceAnchor: 'SN 12.20 (Paccaya Sutta)',
    stem: 'In SN 12.20 (*Paccaya Sutta*), which four qualities characterize *paṭiccasamuppāda* (the conditional relation itself) whenever ignorance conditions formations or birth conditions aging-and-death?',
    options: [
      'Arbitrariness, miracle, divine grace, and caprice',
      'Actuality (*tathatā*), non-falsity/unerringness (*avitathatā*), invariability (*anaññathatā*), and specific conditionality (*idappaccayatā*)',
      'Permanence, bliss, selfhood, and autonomy',
      'Silence, mystery, poetic license, and secrecy',
    ],
    correctIndex: 1,
    correctExplanation:
      'SN 12.20 describes the invariant causal relation at every link using the celebrated quartet: *tathatā* (thusness/actuality), *avitathatā* (not-otherwise-ness / reliability), *anaññathatā* (invariancy—only these conditions yield this result), and *idappaccayatā* (specific conditionality).',
    teachingTakeaway:
      'Note how *tathatā* enters early Buddhism as a crisp descriptor of lawful conditional regularity (*this condition → this result*), long before East Asian "Suchness" metaphysics.',
    distractorAnalysis: {
      0: {
        trapName: 'Randomness/Theism Foil',
        whyTempting: 'None.',
        refutation: 'Opposite of *dhammaniyāmatā*.',
      },
      2: {
        trapName: 'Vipallāsa Foil',
        whyTempting: 'None.',
        refutation: 'Those are inverted *vipallāsa* attributes.',
      },
      3: {
        trapName: 'Esoteric Foil',
        whyTempting: 'None.',
        refutation: 'SN 12.20 explicitly proclaims *paṭiccasamuppāda* openly.',
      },
    },
  },
  {
    id: 'bn-q179',
    number: 179,
    tier: 'Intermediate',
    subfield: 'ayatanas-dhatus',
    topic: 'Six-Sense Origin vs. Escape in SN 35.13–14',
    sourceAnchor: 'SN 35.13–18 (Pubbesambodha & Assāda Suttas)',
    stem: 'In SN 35.13–14, what did Gotama say he had to understand thoroughly about the six internal and six external sense spheres *before* claiming full unsurpassed awakening?',
    options: [
      'Their anatomical nerve pathways and retinal optics',
      'The gratification (*assāda*), danger (*ādīnava*), and escape (*nissaraṇa*) regarding each of the six internal and six external sense spheres',
      'How to shut off all six senses permanently through breath-holding',
      'How to transform the eye and ear into eternal divine organs',
    ],
    correctIndex: 1,
    correctExplanation:
      'SN 35.13–18 apply the exact *assāda–ādīnava–nissaraṇa* triad (paralleled in SN 22.26–28 for aggregates) to the six internal and six external *āyatanas*: awakening requires recognizing the genuine pleasure/ease dependent on eye/forms (*assāda*), their impermanent/unsatisfactory peril (*ādīnava*), and removing desire-and-lust toward them (*chandarāgavinaya = nissaraṇa*).',
    teachingTakeaway:
      'Look at the structural symmetry across the Saṃyutta Nikāya: *assāda–ādīnava–nissaraṇa* is applied identically to elements (SN 14), aggregates (SN 22), and sense spheres (SN 35).',
    distractorAnalysis: {
      0: {
        trapName: 'Modern Anatomy Anachronism',
        whyTempting: 'None.',
        refutation: 'Buddhist analysis is phenomenological and soteriological, not physiological neurology.',
      },
      2: {
        trapName: 'Self-Mortification Rejection',
        whyTempting: 'Gotama tried breathless *jhāna* prior to awakening in MN 36.',
        refutation: 'MN 36 explicitly shows Gotama *abandoned* painful breath-holding as futile.',
      },
      3: {
        trapName: 'Immortal-Organ Myth',
        whyTempting: 'None.',
        refutation: 'All six sense organs remain *anicca* and *anattā* even for a Buddha.',
      },
    },
  },
  {
    id: 'bn-q180',
    number: 180,
    tier: 'Expert',
    subfield: 'ayatanas-dhatus',
    topic: 'Why the Mind-Organ (Mano) Acts as Resort of the Five Physical Senses (MN 43)',
    sourceAnchor: 'MN 43 (Mahāvedalla Sutta); SN 48.42',
    stem: 'In MN 43 (*Mahāvedalla Sutta*) and SN 48.42 (*Uṇṇābha Sutta*), when asked what unites the five separate physical sense faculties (eye, ear, nose, tongue, body) which each have distinct domains (*gocaravisaya*), what answer is given?',
    options: [
      'An eternal immortal soul (*attā*) synthesizes their inputs like a miniature king inside the skull',
      'The mind (*mano*) is their resort/refuge (*paṭisaraṇa*), and *mano* experiences/partakes of their collective field (*tesaṃ gocaravisayaṃ paccanubhoti*)—while *mano* itself depends on mindfulness, mindfulness on liberation, and liberation on nibbāna',
      'The five senses never interact in any cognitive synthesis',
      'Space (*ākāsa*) synthesizes sights and sounds physically outside the body',
    ],
    correctIndex: 1,
    correctExplanation:
      'In MN 43 and SN 48.42, Sāriputta and the Buddha explain cross-modal integration without a Cartesian homunculus: the five sense faculties operate in separate sensory ranges, yet *mano* (the sixth internal sense base) serves as their shared *paṭisaraṇa* (resort/synthesizing interface). Crucially, MN 43 immediately asks what *mano* rests on (*paṭisaraṇa*), tracing it down a purely *conditioned/soteriological* chain: *mano → sati → vimutti → nibbāna* (with nibbāna resting on nothing beyond itself!).',
    teachingTakeaway:
      'Notice how early Buddhism solves Kant’s "unity of apperception" problem without a transcendental Ego: *mano* integrates the five senses functionally, and rests ultimately on *sati → vimutti → nibbāna*, not an *ātman*!',
    distractorAnalysis: {
      0: {
        trapName: 'Nyāya-Ātman Synthesis Argument',
        whyTempting: 'Nyāya philosophers famously argued an eternal *ātman* must exist precisely to unite sights, touches, and tastes!',
        refutation: 'MN 43 and SN 48.42 explicitly assign cross-modal integration to conditioned *mano*, never an *ātman*.',
      },
      2: {
        trapName: 'Disconnected-Senses Foil',
        whyTempting: 'None.',
        refutation: 'Daily experience clearly integrates sights and sounds, which MN 43 explains via *mano*.',
      },
      3: {
        trapName: 'External-Space Foil',
        whyTempting: 'None.',
        refutation: 'Wholly uncanonical.',
      },
    },
  },
  {
    id: 'bn-q181',
    number: 181,
    tier: 'Intermediate',
    subfield: 'avyakata-middle-way',
    topic: 'Sixty-Two Views: Sevenfold Annihilationism in DN 1',
    sourceAnchor: 'DN 1 (Brahmajāla Sutta)',
    stem: 'In DN 1 (*Brahmajāla Sutta*), what unites the seven annihilationist theses (*satta ucchedavādā*)—ranging from gross physical annihilation at death all the way up to annihilation of an immaterial consciousness-self at the cessation of the base of neither-perception-nor-non-perception?',
    options: [
      'Each posits an already-existing substantial self (*sato sattassa*)—whether material, mind-made, or formless—which is subsequently cut off, destroyed, and ceases to be at death',
      'Each teaches *anattā* accurately and differs only on meditation posture',
      'Each denies that human bodies die physically',
      'Each affirms eternal survival in Brahmā’s realm',
    ],
    correctIndex: 0,
    correctExplanation:
      'DN 1’s seven *ucchedavādas* prove how subtle annihilationism can be: even someone believing in seven heavens and four formless cosmic realms counts as an annihilationist if they assert *"this real existing self (*sato sattassa*), whether gross physical or ultra-subtle formless, gets utterly cut off and annihilated (*ucchedaṃ vināsaṃ vibhavaṃ*) at death!"* Every *ucchedavāda* reifies a real *satta/attā* first and then destroys it.',
    teachingTakeaway:
      'Annihilationism (*ucchedavāda*) isn’t just crude atheism; even a believer in subtle cosmic heavens falls into *ucchedavāda* if they view a real *self* getting destroyed at some terminal stage.',
    distractorAnalysis: {
      1: {
        trapName: 'Anattā–Uccheda Conflation',
        whyTempting: 'Classic confusion targeted throughout Suite 02.',
        refutation: '*Anattā* denies a substantial *sato satto* in the first place (SN 22.85), whereas *ucchedavāda* affirms *"sato sattassa"* and asserts its destruction.',
      },
      2: {
        trapName: 'Inverted Foil',
        whyTempting: 'None.',
        refutation: 'The core thesis is literally death-destruction.',
      },
      3: {
        trapName: 'Sassata Swap',
        whyTempting: 'None.',
        refutation: 'Survival forever belongs to *sassatavāda*, not *ucchedavāda*.',
      },
    },
  },
  {
    id: 'bn-q182',
    number: 182,
    tier: 'Expert',
    subfield: 'avyakata-middle-way',
    topic: 'Subtle Difference Between SN 44.10 and MN 72',
    sourceAnchor: 'MN 72 vs. SN 44.10',
    stem: 'Compare the Buddha’s rhetorical response to Vacchagotta in MN 72 (*Aggivacchagotta Sutta*) versus SN 44.10 (*Ānanda Sutta*). What crucial distinction separates the two dialogues?',
    options: [
      'In MN 72, the Buddha explicitly *replies* to each of the ten speculative *avyākata* propositions with *"No, Vaccha, I do not hold that view"* and explains *na upeti* via the fire simile; in SN 44.10, confronted with the bare binary *"Does a self exist / Does a self not exist?"*, the Buddha maintains *total silence* and later explains to Ānanda why both answers would mislead Vacchagotta',
      'In MN 72, the Buddha teaches eternalism, while in SN 44.10 he teaches annihilationism',
      'They are two contradictory translations of the same single conversation',
      'In SN 44.10, Vacchagotta attains arahantship immediately upon hearing silence',
    ],
    correctIndex: 0,
    correctExplanation:
      'Many learners lump MN 72 and SN 44.10 together as "the Buddha’s silence to Vacchagotta." In fact, MN 72 is *not* silent at all—the Buddha vigorously engages Vacchagotta, explicitly rejects all ten views (*mā h’ evaṃ Vaccha*), and delivers the fire simile! It is specifically SN 44.10 where Vacchagotta asks the naked ontological binary (*atth’ attā? / natth’ attā?*) and the Buddha responds with deliberate pedagogical silence (*tuṇhī ahosi*).',
    teachingTakeaway:
      'Distinguish MN 72 (eloquent category-error refutation of the 10 *avyākata*) from SN 44.10 (total silence on *"atth’ attā / natth’ attā"* to protect Vacchagotta from *uccheda*-despair).',
    distractorAnalysis: {
      1: {
        trapName: 'Polarized Misread',
        whyTempting: 'None.',
        refutation: 'Both texts reject both eternalism and annihilationism consistently.',
      },
      2: {
        trapName: 'Duplicate-Text Collapse',
        whyTempting: 'Both feature the wanderer Vacchagotta asking ontological questions.',
        refutation: 'The questions, responses (dialogue vs. silence), and similes differ completely across MN 72 and SN 44.10.',
      },
      3: {
        trapName: 'Outcome Confusion',
        whyTempting: 'Vacchagotta eventually becomes an arahant in MN 73.',
        refutation: 'In SN 44.10, Vacchagotta simply leaves puzzled (*uṭṭhāyāsanā pakkāmi*).',
      },
    },
  },
  {
    id: 'bn-q183',
    number: 183,
    tier: 'Basic',
    subfield: 'buddhavacana-mahapadesa',
    topic: 'Role of Ānanda as Guardian of Dhamma Treasury',
    sourceAnchor: 'DN 16; Vinaya Cullavagga XI; MN 108',
    stem: 'Why was Ānanda’s testimony indispensable at the First Council rehearsal (Cullavagga XI) following the Buddha’s parinibbāna in DN 16?',
    options: [
      'Because he forged new discourses to suit King Ajātasattu',
      'Because as the Buddha’s longtime personal attendant (*upaṭṭhāka*), he had memorized the discourses directly—having stipulated conditions ensuring he received every teaching delivered in his absence (*evaṃ me sutaṃ*)',
      'Because he alone possessed written notebooks locked in Vesālī',
      'Because he was the senior-most monk by monastic age before Mahākassapa',
    ],
    correctIndex: 1,
    correctExplanation:
      'Ānanda served as the Buddha’s personal attendant for twenty-five years and famously requested eight boons upon accepting the post, including that the Buddha repeat to him any discourse taught in his absence. Thus *"Evaṃ me sutaṃ"* ("Thus have I heard") at the head of Nikāya–Āgama suttas invokes Ānanda’s First-Council oral testimony (alongside Upāli’s Vinaya recitation).',
    teachingTakeaway:
      '*"Evaṃ me sutaṃ"* is an oral-citation stamp signaling eyewitness/earwitness transmission into communal *saṅgāyanā* rather than authorial invention.',
    distractorAnalysis: {
      0: {
        trapName: 'Cynical-Forgery Foil',
        whyTempting: 'None.',
        refutation: 'Ānanda was cross-examined publicly by 500 arahants (*saṅgīti*).',
      },
      2: {
        trapName: 'Notebook Anachronism',
        whyTempting: 'None.',
        refutation: 'Written redaction occurred centuries later; oral memory (*bahu-ssuta dhammadhara*) carried the canon.',
      },
      3: {
        trapName: 'Seniority Inversion',
        whyTempting: 'Ānanda was famously prominent.',
        refutation: 'Mahākassapa presided precisely as senior elder, while Ānanda attained arahantship right before the council convened.',
      },
    },
  },
  {
    id: 'bn-q184',
    number: 184,
    tier: 'Intermediate',
    subfield: 'four-noble-truths',
    topic: 'Why Truth 1 Includes "Association with Unloved & Not Getting What One Wants"',
    sourceAnchor: 'SN 56.11 (Dhammacakkappavattana Sutta)',
    stem: 'In SN 56.11’s classic enumeration of Truth 1—birth, aging, illness, death, *association with the unloved* (*appiyehi sampayogo*), *separation from the loved* (*piyehi vippayogo*), and *not getting what one wishes* (*yam p’ icchaṃ na labhati*)—what philosophical link connects these relational clauses to Truth 2?',
    options: [
      'They prove social relationships are inherently illegal for lay Buddhists',
      'They demonstrate that even before reaching physical decay, affective attachment (*taṇhā/piya*) turns normal relational instability into acute existential suffering',
      'They imply an arahant hates all friends and family equally',
      'They were borrowed verbatim from Jain dietary texts',
    ],
    correctIndex: 1,
    correctExplanation:
      'Notice how the last three items of Truth 1 (*appiyehi sampayogo, piyehi vippayogo, yam p’ icchaṃ na labhati*) immediately bridge *dukkha* to *taṇhā* (Truth 2): separation hurts *because* of possessive craving (*piya/chandarāga*), and unfulfilled wishing hurts *because* of thirst (*icchā/taṇhā*)—setting up Truth 3’s release from craving without requiring hatred of loved ones.',
    teachingTakeaway:
      'Truth 1’s relational list already hints at Truth 2: *not getting what you demand* reveals that *demanding* (*taṇhā*), not just external objects, drives suffering.',
    distractorAnalysis: {
      0: {
        trapName: 'Anti-Social Misread',
        whyTempting: 'None.',
        refutation: 'The Buddha praises noble friendship (*kalyāṇamittatā*, SN 45.2) as the *whole* of the spiritual life.',
      },
      2: {
        trapName: 'Cold-Detachment Caricature',
        whyTempting: 'Confuses non-clinging with hostility.',
        refutation: 'The Buddha wept for none yet acted with boundless *mettā* and care for sick monks and grieving laypeople alike.',
      },
      3: {
        trapName: 'Historical Borrowing Fiction',
        whyTempting: 'None.',
        refutation: 'Characteristic SN 56.11 Buddhavacana.',
      },
    },
  },
  {
    id: 'bn-q185',
    number: 185,
    tier: 'Expert',
    subfield: 'four-noble-truths',
    topic: 'Truth 1 & Truth 3 vs. Positive Pleasure in AN 3.103–104',
    sourceAnchor: 'AN 3.103–104 (Pubbeva me sambodhā)',
    stem: 'Why does the Buddha emphasize in AN 3.103–104 that he could NOT claim full awakening until he understood the world’s *assāda* (gratification) alongside its *ādīnava* (danger) and *nissaraṇa* (escape)?',
    options: [
      'Because denying *assāda* makes renunciation look like sour grapes or morbid gloom; acknowledging real worldly gratification proves awakening is an informed choice for *greater* peace (*nissaraṇa*), not ignorance of beauty or joy',
      'Because *assāda* is superior to *nissaraṇa* at all times',
      'Because monks must maximize sensual *assāda* before meditating',
      'Because *ādīnava* means eternal damnation',
    ],
    correctIndex: 0,
    correctExplanation:
      'AN 3.103–104 (*Assāda Suttas*) make *assāda* (gratification) an explicit epistemic condition for Buddhahood: *"If I had not directly known gratification as gratification, danger as danger, and escape as escape, I would not have claimed unsurpassed awakening."* Only someone who sees both why the world enchants AND why its enchantment disappoints can relinquish it cleanly without bitterness or hypocrisy.',
    teachingTakeaway:
      'True dispassion (*virāga*) is never blind bitterness against beauty; it sees *assāda* clearly and chooses *nissaraṇa* freely.',
    distractorAnalysis: {
      1: {
        trapName: 'Inverted Hierarchy',
        whyTempting: 'None.',
        refutation: 'Danger outweighs finite gratification, motivating *nissaraṇa* (escape).',
      },
      2: {
        trapName: 'Satiation Fallacy',
        whyTempting: 'Popular "try everything first" notion.',
        refutation: 'MN 75 compares sensual craving to scratching sores—indulgence fuels rather than cures thirst.',
      },
      3: {
        trapName: 'Eternal-Hell Intrusion',
        whyTempting: 'None.',
        refutation: '*Ādīnava* means empirical drawback/instability/danger, not eternal damnation.',
      },
    },
  },
  {
    id: 'bn-q186',
    number: 186,
    tier: 'Intermediate',
    subfield: 'five-aggregates',
    topic: 'Rādha’s Simile of Breaking Sandcastles (SN 23.2)',
    sourceAnchor: 'SN 23.2 (Satta Sutta)',
    stem: 'In SN 23.2 (*Satta Sutta*), after defining "a being" (*satta*) as clinging tightly (*visatta*) with desire-and-lust to the five aggregates, what unforgettable simile does the Buddha give Rādha for abandoning that clinging?',
    options: [
      'Children building little sandcastles (*paṃsu-agārakāni*) with intense possessive delight, and then knocking them down and scattering them with hands and feet the moment their interest fades (*vītarāgā*)',
      'A warrior conquering a granite fortress to keep eternally',
      'A merchant locking gold coins inside an iron vault forever',
      'A sculptor carving an eternal marble idol of Brahmā',
    ],
    correctIndex: 0,
    correctExplanation:
      'SN 23.1–2 preserve two gems: first a brilliant wordplay deriving *satta* ("a being") from *visatta* ("stuck/entangled" by *chandarāga* in the five aggregates); then the sandcastle simile: just as children fiercely guard mud-pies/sandcastles while infatuated with them, yet cheerfully kick them flat once playing ends (*vītarāgā*), so monks should scatter and dismantle craving toward the five aggregates.',
    teachingTakeaway:
      'Even the noun *"a being"* (*satta*) is analyzed as a symptom of being *"stuck"* (*visatta*) to the aggregates!',
    distractorAnalysis: {
      1: {
        trapName: 'Conquest Foil',
        whyTempting: 'None.',
        refutation: 'Opposite of playful non-attachment.',
      },
      2: {
        trapName: 'Hoarding Foil',
        whyTempting: 'None.',
        refutation: 'Symbolizes clinging, not relinquishment.',
      },
      3: {
        trapName: 'Idol-Eternalism Foil',
        whyTempting: 'None.',
        refutation: 'Uncanonical.',
      },
    },
  },
  {
    id: 'bn-q187',
    number: 187,
    tier: 'Expert',
    subfield: 'five-aggregates',
    topic: 'Four Floods / Four Yokes & Aggregate Liberation (SN 22.36–42)',
    sourceAnchor: 'SN 22.36 (Bhikkhu Sutta)',
    stem: 'In SN 22.36 (*Bhikkhu Sutta*), why does the Buddha say *"Whatever one has a latent tendency (*anuseti*) toward, by that one is measured/defined (*tena saṅkhaṃ gacchati*); whatever one does NOT have a latent tendency toward, by that one is NOT measured"*?',
    options: [
      'Because one is defined/classified as "bound to form, feeling, etc." solely insofar as latent attachment toward an aggregate persists—once latent tendencies toward all five aggregates cease, one cannot be categorized (*na tena saṅkhaṃ gacchati*) as bound anywhere in saṃsāra',
      'Because monks must literally measure their body weight daily for Vinaya compliance',
      'Because latent tendencies are immutable astrological traits stamped at birth',
      'Because arahants lose all ability to count numbers',
    ],
    correctIndex: 0,
    correctExplanation:
      'SN 22.36 connects psychology directly to the semantics of *saṅkhā* (reckoning/categorization, linking back to SN 44.1 *Khemā* and MN 72!): *"Yaṃ anuseti tena saṅkhaṃ gacchati"*—your habitual *anusaya* (underlying obsession/inclination) toward *rūpa, vedanā, saññā, saṅkhārā,* or *viññāṇa* is literally what creates your measurable ego-footprint! Dropping all *anusaya* leaves zero ontological handle (*na saṅkhaṃ gacchati*).',
    teachingTakeaway:
      'Identity isn’t a metaphysical bone inside you; it is *measuring/defining yourself through your latent obsessions* (*anusaya → saṅkhaṃ gacchati*).',
    distractorAnalysis: {
      1: {
        trapName: 'Physical Measurement Literalism',
        whyTempting: '*Saṅkhaṃ* relates to counting/measurement.',
        refutation: 'Idiomatic Pāli *saṅkhaṃ gacchati* means "is reckoned/categorized as."',
      },
      2: {
        trapName: 'Astrological Fatalism',
        whyTempting: 'None.',
        refutation: 'The Buddha teaches abandoning *anusayas* completely.',
      },
      3: {
        trapName: 'Arithmetical Absurdity',
        whyTempting: 'None.',
        refutation: 'Uncanonical foil.',
      },
    },
  },
  {
    id: 'bn-q188',
    number: 188,
    tier: 'Intermediate',
    subfield: 'three-marks',
    topic: 'Why Conditioning Entails Insecurity Even in Highest Realms (AN 4.123)',
    sourceAnchor: 'AN 4.123; MN 49 (Brahmanimantanika Sutta)',
    stem: 'In MN 49 (*Brahmanimantanika Sutta*), how does the Buddha refute Baka Brahmā’s proud boast that his heavenly realm is "permanent, stable, eternal, complete, not subject to passing away"?',
    options: [
      'By conceding Baka Brahmā’s palace is eternal while claiming an even higher heaven above it is eternal too',
      'By pointing out Baka’s own ignorance (*avijjā*): because even Brahmā’s vastly long lifespan will eventually decay (*anicca*) and fall into lower rebirths when merit exhausts, calling the conditioned "permanent" is delusion—and then demonstrating a realization ungraspable by *allness* (*sabbattatā*)',
      'By praising Brahmā as the true creator of the five aggregates',
      'By using physical force to tear down Brahmā’s palace',
    ],
    correctIndex: 1,
    correctExplanation:
      'MN 49 dramatizes the Three Marks on a cosmic scale: Baka Brahmā mistakes an extraordinarily long *saṅkhata* lifespan for *eternity* (*nicca, dhuva, sassata*). The Buddha exposes Baka’s mortality and demonstrates *viññāṇaṃ anidassanaṃ anantaṃ sabbato-pabhaṃ* (or in textual variants, *sabbato-pahaṃ* / unmanifest freedom not grasped by earth, water, fire, air, beings, gods, Brahmā, or "All-ness"), triumphing cleanly over both Brahmā and Māra.',
    teachingTakeaway:
      'Even a god ruling a cosmic aeon falls under *sabbe saṅkhārā aniccā*; mistaking long duration for true eternity is the cosmic root of *sassatavāda*.',
    distractorAnalysis: {
      0: {
        trapName: 'Higher-Heaven Eternalism',
        whyTempting: 'Upaniṣads stack higher *lokas*.',
        refutation: 'The Buddha declares *all* realms of becoming (*sabbattatā*) finite and conditioned.',
      },
      2: {
        trapName: 'Theistic Submission',
        whyTempting: 'None.',
        refutation: 'Opposite of MN 49’s entire polemic.',
      },
      3: {
        trapName: 'Violent Contest Foil',
        whyTempting: 'MN 49 does feature a psychic hide-and-seek contest!',
        refutation: 'It is a non-violent contest of invisibility/freedom from clinging (*Māra’s domain*), never destroying palaces by force.',
      },
    },
  },
  {
    id: 'bn-q189',
    number: 189,
    tier: 'Expert',
    subfield: 'three-marks',
    topic: 'Philological Debate on "Viññāṇaṃ Anidassanaṃ" (DN 11 & MN 49)',
    sourceAnchor: 'DN 11 (Kevaṭṭa Sutta); MN 49',
    stem: 'In scholarly interpretation of DN 11’s famous verse *"viññāṇaṃ anidassanaṃ anantaṃ sabbato-pabhaṃ"* (where the four great elements find no footing), why do Nikāya–Āgama scholars warn against turning it into an Advaita-style eternal Cosmic Consciousness?',
    options: [
      'Because in the immediate preceding prose of DN 11, *viññāṇa* explicitly ceases with the cessation of *nāmarūpa* (*viññāṇassa nirodhena etth’ etaṃ uparujjhati*), and comparative parallels (such as *Dīrgha Āgama* DĀ 24) and Dhammapāla’s/Buddhaghosa’s glosses read *anidassana* as an epithet of *nibbāna* (non-manifesting, infinite liberation) where *nāmarūpa* and *viññāṇa*-clinging cease—never an eternal conscious *ātman*',
      'Because DN 11 never existed in Pāli and was written in modern English',
      'Because *viññāṇa* means "earth element" in Dīgha Nikāya Pāli',
      'Because Advaita Vedānta predated the Buddha by a thousand years',
    ],
    correctIndex: 0,
    correctExplanation:
      'DN 11’s closing verse is one of the most fiercely debated lines in early Buddhist philology. Careful contextual reading notes: (1) just three lines later, DN 11 explicitly answers where *nāmarūpa* ceases without remainder: *"with the cessation of consciousness, this ceases"* (*viññāṇassa nirodhena etth’ etaṃ uparujjhati*)—contradicting any eternal conscious substratum; (2) the Dīrgha Āgama parallel (DĀ 24) lacks the problematic reading; and (3) standard exegetes gloss *viññāṇaṃ anidassanaṃ* either as *nibbāna* itself ("what is to be known [*viññātabba*], non-manifestative") or as *appatiṭṭhita* consciousness that no longer manifests rebirth (*sabbato-pahaṃ* = accessible from all 40 meditation subjects / relinquishing all). In *either* valid reading, *sabbe dhammā anattā* remains intact.',
    teachingTakeaway:
      'Never wrench one poetic verse in DN 11 out of context to overturn its own closing prose (*viññāṇassa nirodhena*), MN 38, and AN 3.136.',
    distractorAnalysis: {
      1: {
        trapName: 'Textual Fabrication Foil',
        whyTempting: 'None.',
        refutation: 'DN 11 is a canonical Dīgha Nikāya discourse.',
      },
      2: {
        trapName: 'Lexical Absurdity Foil',
        whyTempting: 'None.',
        refutation: '*Paṭhavī* means earth; *viññāṇa* means consciousness/cognition.',
      },
      3: {
        trapName: 'Chronological Inversion',
        whyTempting: 'Early Upaniṣads predated the Buddha, tempting confusion with Śaṅkara’s Advaita.',
        refutation: 'Classical Advaita Vedānta (Gauḍapāda/Śaṅkara) arose roughly a millennium *after* the Buddha.',
      },
    },
  },
  {
    id: 'bn-q190',
    number: 190,
    tier: 'Intermediate',
    subfield: 'dependent-co-arising',
    topic: 'Ten Links Variant in SN 12.65 (Nagara Sutta)',
    sourceAnchor: 'SN 12.65 (Nagara Sutta)',
    stem: 'In the Nagara Sutta (SN 12.65), where does the Bodhisatta’s reverse causal inquiry stop before rebounding forward, mirroring DN 15’s structural loop?',
    options: [
      'It traces *jarāmaraṇa* back through *nāmarūpa* to *viññāṇa*, and then sees *"This consciousness turns back (*paccudāvattati*); it does not go beyond name-and-form"* (*nāmarūpapaccayā viññāṇaṃ, viññāṇapaccayā nāmarūpaṃ*)—omitting *avijjā* and *saṅkhārā*',
      'It stops at *bhava* and attributes everything to Brahmā',
      'It invents four brand-new links after *jarāmaraṇa*',
      'It traces *avijjā* back to an uncaused creator atom',
    ],
    correctIndex: 0,
    correctExplanation:
      'Just like DN 15 (*Mahānidāna*), SN 12.65 (*Nagara Sutta*) portrays the pre-awakening Bodhisatta tracing suffering backward from aging-and-death down to *nāmarūpa* and *viññāṇa*, discovering *"paccudāvattati kho idaṃ viññāṇaṃ nāmarūpamhā nāparaṃ gacchati"* ("this consciousness turns back from name-and-form and goes no further"): *nāmarūpa ↔ viññāṇa* mutually condition each other (10 links total in SN 12.65, keeping *saḷāyatana*, unlike DN 15’s 9 links!).',
    teachingTakeaway:
      'Compare the exact link counts across the three great Nikāya formulations: SN 12.2 = 12 links; SN 12.65 = 10 links; DN 15 = 9 links—all converging on *idappaccayatā*.',
    distractorAnalysis: {
      1: {
        trapName: 'Theistic Insertion',
        whyTempting: 'None.',
        refutation: 'Completely absent from SN 12.65.',
      },
      2: {
        trapName: 'Extraneous-Links Foil',
        whyTempting: 'SN 12.23 adds upward *upanisā* links.',
        refutation: 'That occurs in SN 12.23, whereas SN 12.65 stops at the *viññāṇa ↔ nāmarūpa* pivot and teaches the Ancient City Path.',
      },
      3: {
        trapName: 'Atomist First-Cause Error',
        whyTempting: 'None.',
        refutation: 'Opposite of mutual *viññāṇa ↔ nāmarūpa* dependence.',
      },
    },
  },
  {
    id: 'bn-q191',
    number: 191,
    tier: 'Basic',
    subfield: 'dependent-co-arising',
    topic: 'Meaning of Avijjā in SN 12.2',
    sourceAnchor: 'SN 12.2 (Vibhaṅga Sutta)',
    stem: 'How does SN 12.2 (*Vibhaṅga Sutta*) define *avijjā* (ignorance), the first link in the twelvefold sequence?',
    options: [
      'Lack of literacy in reading palm-leaf Sanskrit grammar',
      'Not knowing suffering (*dukkhe aññāṇaṃ*), not knowing its origin (*dukkhasamudaye aññāṇaṃ*), not knowing its cessation (*dukkhanirodhe aññāṇaṃ*), and not knowing the path leading to its cessation (*dukkhanirodhagāminiyā paṭipadāya aññāṇaṃ*)',
      'Doubting whether the earth is flat or spherical',
      'Forgetting one’s childhood memories before age five',
    ],
    correctIndex: 1,
    correctExplanation:
      'SN 12.2 defines *avijjā* not as general scientific ignorance or low IQ, but specifically as existential-soteriological ignorance (*aññāṇa*) of the Four Noble Truths—missing how *dukkha* operates, what feeds it, how it ceases, and the Eightfold Path.',
    teachingTakeaway:
      'A genius physicist or logician can still be deeply entrenched in *avijjā* (SN 12.2), whereas an unlettered farmer penetrating the Four Noble Truths uproots *avijjā* completely.',
    distractorAnalysis: {
      0: {
        trapName: 'Academic-Literacy Confusion',
        whyTempting: 'Equates "ignorance" with lack of book learning.',
        refutation: 'Many unlettered disciples attained arahantship in the canon, while learned Vedic scholars often remained in *avijjā*.',
      },
      2: {
        trapName: 'Scientific-Trivia Error',
        whyTempting: 'None.',
        refutation: 'Astrophysics is irrelevant to *avijjā* in SN 12.2 (compare MN 63).',
      },
      3: {
        trapName: 'Amnesia Foil',
        whyTempting: 'None.',
        refutation: 'Autobiographical memory loss is unrelated to *avijjā*.',
      },
    },
  },
  {
    id: 'bn-q192',
    number: 192,
    tier: 'Advanced',
    subfield: 'dependent-co-arising',
    topic: 'Sāriputta’s Two Sheaves of Reeds Simile (SN 12.67)',
    sourceAnchor: 'SN 12.67 (Naḷakalāpī Sutta)',
    stem: 'In SN 12.67 (*Naḷakalāpī Sutta*), when Mahākoṭṭhita asks Sāriputta whether aging-and-death through *viññāṇa/nāmarūpa* are self-wrought, other-wrought, both, or causeless, how does Sāriputta explain the reciprocal pair *viññāṇa* and *nāmarūpa*?',
    options: [
      'Like two sheaves of reeds (*dve naḷakalāpiyo*) leaning against one another for support: if you pull either sheaf away, the other immediately collapses—neither exists self-wrought nor independently without the other',
      'Like two bricks stacked vertically where the bottom brick rests directly on eternal Brahmā',
      'Like two parallel train tracks that never touch or influence each other',
      'Like a permanent master puppet-handler pulling inert wooden strings',
    ],
    correctIndex: 0,
    correctExplanation:
      'Sāriputta rejects all four essentialist causal horns (*sayaṃkata, paraṅkata, ubhaya, adhicca*) for every link, then illustrates the reciprocal mutual dependency between *viññāṇa* and *nāmarūpa* with two sheaves of reeds (*dve naḷakalāpiyo*) leaning mutually: pulling away *viññāṇa* drops *nāmarūpa*, and pulling away *nāmarūpa* drops *viññāṇa*, rippling right down to the cessation of *dukkha*.',
    teachingTakeaway:
      'The Two Reeds (*naḷakalāpī*) is early Buddhism’s signature metaphor for non-foundational, symmetrical co-dependence (*viññāṇa ↔ nāmarūpa*).',
    distractorAnalysis: {
      1: {
        trapName: 'Foundationalist Inversion',
        whyTempting: 'Tries to locate an unmoved bedrock beneath the reeds.',
        refutation: 'The very genius of the leaning-reeds image is eliminating an unconditioned cosmic bedrock.',
      },
      2: {
        trapName: 'Cartesian Parallelism',
        whyTempting: 'Resembles Leibniz/Malebranche mind-body parallelism.',
        refutation: 'Leaning reeds exert mutual causal support; removing one collapses the other instantly.',
      },
      3: {
        trapName: 'Puppet-Soul Metaphor',
        whyTempting: 'None.',
        refutation: 'Completely opposite to mutual non-self interdependence.',
      },
    },
  },
  {
    id: 'bn-q193',
    number: 193,
    tier: 'Intermediate',
    subfield: 'ayatanas-dhatus',
    topic: 'Six-Sense Restraint vs. Pleasant/Painful Equanimity in SN 35.95',
    sourceAnchor: 'SN 35.95 (Māluṅkyaputta Sutta)',
    stem: 'In SN 35.95 (*Māluṅkyaputta Sutta*), how does the elder Māluṅkyaputta unpack the famous *"diṭṭhe diṭṭhamattaṃ"* ("in the seen, just the seen") verse-teaching after hearing it from the Buddha?',
    options: [
      'He explains that when mindfulness fails (*sati muṭṭhā*), one attends to the pleasing sign (*piyaṃ nimittaṃ*) of a seen/heard object, greed swells, and pain multiplies; when mindful, *"in the seen just the seen,"* passion finds no fuel, one is uninfatuated, and *citta* abides unstained in nibbāna’s proximity',
      'He concludes monks should never open their eyes outdoors',
      'He claims seeing pleasing objects proves an eternal beautiful God created forms',
      'He asserts only blind monks can attain *"diṭṭhe diṭṭhamattaṃ"*',
    ],
    correctIndex: 0,
    correctExplanation:
      'SN 35.95 is an invaluable canonical commentary inside the Nikāya itself! Receiving the identical terse instruction given to Bāhiya (Ud 1.10), Māluṅkyaputta explains in crystal-clear verse how *diṭṭhe diṭṭhamattaṃ* works practically: forgetting mindfulness lets *piyaṃ nimittaṃ* (an alluring sign) trigger *sarāga* (passionate mind), swelling feeling and suffering; keeping mindfulness prevents *nimitta*-seizing, leaving no egoic foothold ("not by that, not therein").',
    teachingTakeaway:
      'SN 35.95 demystifies Ud 1.10’s cryptic Bāhiya lines: "in the seen, just the seen" = mindful non-seizing of alluring/repulsive *nimittas*!',
    distractorAnalysis: {
      1: {
        trapName: 'Sensory-Shutdown Misread',
        whyTempting: 'None.',
        refutation: 'Māluṅkyaputta explicitly describes *seeing forms with the eye* mindfully (*rūpaṃ disvā satīmato*).',
      },
      2: {
        trapName: 'Theistic Aesthetics Intrusion',
        whyTempting: 'None.',
        refutation: 'Uncanonical.',
      },
      3: {
        trapName: 'MN 152 Refuted Error',
        whyTempting: 'None.',
        refutation: 'Explicitly ridiculed in MN 152.',
      },
    },
  },
  {
    id: 'bn-q194',
    number: 194,
    tier: 'Expert',
    subfield: 'ayatanas-dhatus',
    topic: 'Dhatuvibhaṅga (MN 140): Peace Beyond Six Elements & Equanimity Attachment',
    sourceAnchor: 'MN 140 (Dhātuvibhaṅga Sutta)',
    stem: 'Near the climax of MN 140 (*Dhātuvibhaṅga Sutta*), after Pukkusāti detaches from the six elements and abides in pure, radiant, supple equanimity (*upekkhā*), what final subtle attachment must he *still* avoid to reach arahantship?',
    options: [
      'Clinging even to that exalted *upekkhā* itself ("Mine is this pure equanimity!") or fashioning *bhava-saṅkhārā* toward the base of infinite space/consciousness/nothingness—instead seeing even that refined equanimity as conditioned (*saṅkhata*) and non-self',
      'Returning to Vedic cattle sacrifice',
      'Worshiping the consciousness-element (*viññāṇadhātu*) as eternal *ātman*',
      'Refusing to eat alms-food ever again',
    ],
    correctIndex: 0,
    correctExplanation:
      'MN 140 delivers a stunning lesson in non-clinging at the highest levels of *samādhi*: even after dropping attachment to earth, water, fire, air, space, and *viññāṇa*, only purified *upekkhā* remains like refined gold in a crucible. Yet if one delights in, clings to, or conceives *"this pure equanimity is mine"*, one remains tethered to *upādāna* and conditioned becoming! Letting go of even subtle *upekkhā*-appropriation leaves no fuel (*anupādāno parinibbāyati*), achieving the four supreme foundations (*paññā, sacca, cāga, upasama*).',
    teachingTakeaway:
      'Not even crystalline meditative equanimity is spared the *anattā* razor: delighting in pure *upekkhā* is still *upādāna* until relinquished.',
    distractorAnalysis: {
      1: {
        trapName: 'Ritual Relapse Foil',
        whyTempting: 'None.',
        refutation: 'Irrelevant to MN 140.',
      },
      2: {
        trapName: 'Viññāṇa-Ātman Trap',
        whyTempting: 'MN 140 mentions *viññāṇadhātu* right before *upekkhā*.',
        refutation: 'MN 140 explicitly subjects *viññāṇadhātu* to *netaṃ mama* before moving past even *upekkhā* clinging.',
      },
      3: {
        trapName: 'Extreme Fasting Foil',
        whyTempting: 'None.',
        refutation: 'Opposite of the Middle Way.',
      },
    },
  },
  {
    id: 'bn-q195',
    number: 195,
    tier: 'Intermediate',
    subfield: 'avyakata-middle-way',
    topic: 'Why Non-Existence After Death Is Equally Rejected (MN 72 / SN 44)',
    sourceAnchor: 'MN 72; SN 22.85; SN 44.1',
    stem: 'Why does the Buddha in MN 72 reject *"After death, a Tathāgata does NOT exist (*na hoti Tathāgato param maraṇā*)"* just as firmly as *"After death, a Tathāgata exists"*?',
    options: [
      'Because he hadn’t checked empirically whether death ends consciousness',
      'Because saying "does not exist after death" applies the extinction-of-an-entity predicate (*ucchedavāda*) to a Tathāgata who was never an aggregate-bound entity in the first place, misreading fuel-exhaustion as destroying a substantial self',
      'Because the Tathāgata definitely survives as an eternal disembodied ghost',
      'Because only non-Buddhists cease to exist at death',
    ],
    correctIndex: 1,
    correctExplanation:
      'In MN 72, both *"exists"* (Horn 1) and *"does not exist"* (Horn 2) fail identically on the extinguished-fire analogy: Vacchagotta himself admits that saying "the extinguished fire went nowhere / ceased to exist as a wandering ghost" doesn’t fit the question *"Which direction did it go?"*—because combustion simply lacked further fuel (*āhāra/upādāna*). Likewise, *na hoti* misrepresents cessation of fuel as annihilation of an entity (*ucchedavāda*, SN 22.85).',
    teachingTakeaway:
      'Both *"Tathāgata exists"* and *"Tathāgata does not exist"* commit the same subject-reification error—one eternalist, one annihilationist.',
    distractorAnalysis: {
      0: {
        trapName: 'Agnostic Ignorance Trap',
        whyTempting: 'Modern readers equate declining to answer with "I don’t know."',
        refutation: 'The Buddha explicitly states in MN 72 that he *knows and sees* the arising and ceasing of all five aggregates—that insight makes the predicate *na upeti*.',
      },
      2: {
        trapName: 'Eternalist Relapse',
        whyTempting: 'Rejecting "does not exist" tempts readers to assume "exists!"',
        refutation: 'MN 72 explicitly rejects Horn 1 (*hoti*) and Horn 3 (*hoti ca na ca hoti*) first!',
      },
      3: {
        trapName: 'Reversed Rebirth Error',
        whyTempting: 'None.',
        refutation: 'Unawakened beings continue cycling in *saṃsāra* conditioned by craving.',
      },
    },
  },
  {
    id: 'bn-q196',
    number: 196,
    tier: 'Expert',
    subfield: 'avyakata-middle-way',
    topic: 'Fourfold Catuṣkoṭi Rejection Across Early Nikāyas',
    sourceAnchor: 'MN 72; SN 44.1–2; SN 12.17',
    stem: 'In modern logical terms, what does the Buddha’s simultaneous rejection of all four alternatives (*exists, does not exist, both, neither*) in MN 72 and SN 44.1–2 represent?',
    options: [
      'An endorsement of irrationality claiming contradictory statements are all true simultaneously',
      'A presupposition-canceling external negation (*na upeti*): when a predicate domain ("migrating/reborn entity") fails to apply to the subject (an un-fueled Tathāgata), all four tetralemma propositions sharing that false presupposition fail together',
      'A provisional trick meaning "both exist and not-exist" is secretly true',
      'Sheer confusion between Aristotelian logic and Sanskrit grammar',
    ],
    correctIndex: 1,
    correctExplanation:
      'Far from violating non-contradiction, rejecting all four alternatives (*catuṣkoṭi*) in MN 72 reflects *illocutionary / presupposition-failure rejection* (like refusing to answer *"yes," "no," "both yes and no," or "neither"* to *"Is the current King of France bald?"* or *"Did the extinguished fire fly north?"*). Because all four horns presuppose a fuel-bound subject-category (*upapajjati/saṅkhā*), *na upeti* cleanly rejects the entire frame.',
    teachingTakeaway:
      'Think of *na upeti* across all four *catuṣkoṭi* horns as *"category error—none of the four options is well-typed!"*',
    distractorAnalysis: {
      0: {
        trapName: 'Irrationalist Mysticism',
        whyTempting: 'Pop Zen caricatures treat rejection of logic as irrationality.',
        refutation: 'MN 72 uses razor-sharp analogical reasoning (fire + fuel) to expose a category error.',
      },
      2: {
        trapName: 'Crypto-Dialetheism Error',
        whyTempting: 'Some later interpretations explore *both* or *neither* truth values.',
        refutation: 'In MN 72 and SN 44.2, the Buddha explicitly rejects Horn 3 (*both*) and Horn 4 (*neither*) along with Horns 1 and 2.',
      },
      3: {
        trapName: 'Anachronistic Foil',
        whyTempting: 'None.',
        refutation: 'Pure logical precision inside the early Pāli texts themselves.',
      },
    },
  },
  {
    id: 'bn-q197',
    number: 197,
    tier: 'Intermediate',
    subfield: 'buddhavacana-mahapadesa',
    topic: 'Internal vs. External Consistency in MN 11 (Cūḷasīhanāda)',
    sourceAnchor: 'MN 11 (Cūḷasīhanāda Sutta)',
    stem: 'In MN 11 (*Cūḷasīhanāda Sutta*), what decisive boundary separates the Buddhist community’s claim to unique liberating realization from rival śramaṇa and brahmin systems?',
    options: [
      'A claim that only Buddhists practice kindness or meditation',
      'The claim that while rivals preach overcoming sensual clinging, only the Buddha’s Dhamma thoroughly diagnoses and uproots all four *upādānas*—specifically *attavādupādāna* (clinging to a doctrine of self)—and divides all views cleanly along *bhavadiṭṭhi* (existence-craving) vs. *vibhavadiṭṭhi* (annihilation-craving)',
      'A royal decree banning rival śramaṇas from Magadha',
      'A secret magical initiation rite unavailable to rivals',
    ],
    correctIndex: 1,
    correctExplanation:
      'MN 11 ("The Shorter Discourse on the Lion’s Roar") explains *why* true awakened adepts (*samaṇas* 1–4) exist here: rival schools teach restraint of sensual clinging, some teach abandoning view/ritual clinging, yet *none* outside this Dhamma thoroughly understand and eradicate *attavādupādāna* (clinging to self-doctrine) alongside *bhavadiṭṭhi* and *vibhavadiṭṭhi*.',
    teachingTakeaway:
      'Early Buddhism openly acknowledges real moral/meditative overlap with rival śramaṇas while pinpointing *attavādupādāna* eradication (*anattā*) as its irreducible diagnostic edge.',
    distractorAnalysis: {
      0: {
        trapName: 'Monopoly-on-Virtue Error',
        whyTempting: 'None.',
        refutation: 'MN 11 explicitly acknowledges rivals share certain moral, meditative, and anti-sensual insights.',
      },
      2: {
        trapName: 'State-Monopoly Foil',
        whyTempting: 'None.',
        refutation: 'Completely unhistorical and uncanonical.',
      },
      3: {
        trapName: 'Esoteric-Rite Foil',
        whyTempting: 'None.',
        refutation: 'Contradicts DN 16’s open-hand teaching.',
      },
    },
  },
  {
    id: 'bn-q198',
    number: 198,
    tier: 'Basic',
    subfield: 'four-noble-truths',
    topic: 'Meaning of Sammā-Saṅkappa (Right Intention)',
    sourceAnchor: 'MN 141; SN 45.8',
    stem: 'In the Noble Eightfold Path (Truth 4), which three intentions constitute Right Intention (*sammā-saṅkappa*)?',
    options: [
      'Intention of renunciation (*nekkhamma*), non-ill-will (*abyāpāda*), and harmlessness/compassion (*avihiṃsā*)',
      'Intention of wealth, fame, and political conquest',
      'Intention of self-starvation, silence, and eternal rebirth in heaven',
      'Intention of debating, winning, and refuting opponents',
    ],
    correctIndex: 0,
    correctExplanation:
      'Across SN 45.8 and MN 141, Right Intention—the second factor of the wisdom (*paññā*) group—consists of *nekkhammasaṅkappa* (letting go of sensual grasping), *abyāpādasaṅkappa* (goodwill/freedom from ill-will), and *avihiṃsāsaṅkappa* (non-harming/compassion).',
    teachingTakeaway:
      'Notice how wisdom (*paññā*) in the Eightfold Path immediately translates Right View into warm ethical motivation (*abyāpāda* + *avihiṃsā*).',
    distractorAnalysis: {
      1: {
        trapName: 'Worldly-Gain Foil',
        whyTempting: 'None.',
        refutation: 'Opposite of *nekkhamma*.',
      },
      2: {
        trapName: 'Ascetic-Heaven Mixup',
        whyTempting: 'None.',
        refutation: 'Self-starvation is explicitly rejected in SN 56.11.',
      },
      3: {
        trapName: 'Disputatious Foil',
        whyTempting: 'None.',
        refutation: 'Warned against throughout *Suttanipāta Aṭṭhakavagga* and MN 22.',
      },
    },
  },
  {
    id: 'bn-q199',
    number: 199,
    tier: 'Expert',
    subfield: 'five-aggregates',
    topic: 'Difference Between Viññāṇa and Paññā in MN 43',
    sourceAnchor: 'MN 43 (Mahāvedalla Sutta)',
    stem: 'In MN 43 (*Mahāvedalla Sutta*), after explaining that feeling, perception, and consciousness are inseparable, how does Sāriputta distinguish *viññāṇa* (consciousness) from *paññā* (wisdom) regarding their relationship and practical duties?',
    options: [
      'They are conjoined, NOT identical in soteriological function: *paññā* is to be *developed* (*bhāvetabbā*) whereas *viññāṇa* is to be *thoroughly understood* (*pariññeyyaṃ*)—just as wisdom is what directly penetrates the Four Noble Truths while consciousness merely registers objects',
      '*Viññāṇa* is eternal while *paññā* is impermanent',
      '*Paññā* belongs exclusively to laypeople while *viññāṇa* belongs to monks',
      'They are completely unrelated faculties residing in separate organs',
    ],
    correctIndex: 0,
    correctExplanation:
      'MN 43 preserves Sāriputta’s priceless distinction: *"Wisdom is to be developed (*bhāvetabbā*), whereas consciousness is to be thoroughly understood (*pariññeyyaṃ*)"*—aligning *paññā* with Truth 4 (*magga*) and conditioned *viññāṇa* with Truth 1 (*dukkha/upādānakkhandha*)! Never mistake heightened sensory or meditative *viññāṇa* on its own for liberating *paññā*.',
    teachingTakeaway:
      'Mere conscious awareness (*viññāṇa*) is something to *comprehend* as impermanent and non-self (*pariññeyya*); *paññā* (discerning wisdom) is what we *cultivate* (*bhāvetabba*).',
    distractorAnalysis: {
      1: {
        trapName: 'Eternal-Consciousness Fallacy',
        whyTempting: 'Inverts *viññāṇa* into an absolute.',
        refutation: 'Sāriputta puts *viññāṇa* squarely under *pariññeyya*—the exact Truth 1 verb for conditioned *dukkha*!',
      },
      2: {
        trapName: 'Role-Split Foil',
        whyTempting: 'None.',
        refutation: 'Uncanonical.',
      },
      3: {
        trapName: 'Disjoint-Faculties Error',
        whyTempting: 'None.',
        refutation: 'MN 43 explicitly states *paññā* and *viññāṇa* are conjoined (*saṃsaṭṭhā*), differing by operational task.',
      },
    },
  },
  {
    id: 'bn-q200',
    number: 200,
    tier: 'Advanced',
    subfield: 'dependent-co-arising',
    topic: 'Cessation of Papañca & Stopping the Cycle (Snp 4.14 / MN 18)',
    sourceAnchor: 'MN 18; Snp 4.14 (Tuvaṭaka Sutta); AN 4.173',
    stem: 'In Snp 4.14 (*Tuvaṭaka Sutta*) and AN 4.173 (*Mahākoṭṭhita Sutta*), what is identified as the root of conceptual proliferation (*papañca-saṅkhā*), and what happens to *papañca* upon realizing virāga/nibbāna?',
    options: [
      'The root of *papañca-saṅkhā* is the conceit *"I am"* (*mūlaṃ papañcasaṅkhāya mantā asmīti sabbam uparundhe*), and as far as the six bases of contact extend, so far extends *papañca*—when the six bases of contact fade away and cease without remainder, *papañca* ceases and is stilled (*nippapañca*)',
      'The root of *papañca* is speaking human language; therefore arahants must take lifelong vows of muteness',
      'Papañca is rooted in physical eyesight and continues eternally even after parinibbāna',
      'Papañca is another name for Right Concentration (*sammā-samādhi*)',
    ],
    correctIndex: 0,
    correctExplanation:
      'Snp 4.14 traces *papañca-saṅkhā* directly to the ego-root *"I am"* (*asmīti*), advising the sage to completely check it (*uparundhe*). Complementarily, Sāriputta in AN 4.173 explains to Mahākoṭṭhita: asking *"Does anything remain after the six bases of contact cease?"* is itself *papañca*-proliferation (*appapañcaṃ papañceti*)! As far as the six *phassāyatanas* reach, *papañca* reaches; with their remainderless cessation comes *papañca-vūpasama* (*nippapañca*).',
    teachingTakeaway:
      'AN 4.173 ties *papañca* (MN 18), *āyatana* (SN 35.23), *asmīti* (Snp 4.14), and *avyākata* (MN 72) into one knot: asking speculative questions *beyond* the six sense bases is literally *papañca* proliferating the unproliferated (*appapañcaṃ papañceti*)!',
    distractorAnalysis: {
      1: {
        trapName: 'Muteness Confusion',
        whyTempting: 'Links *papañca* to verbal speech.',
        refutation: 'Arahants speak fluently and compassionately (DN 9 *loka-sāmaññā*) without egoic *papañca*.',
      },
      2: {
        trapName: 'Post-Mortem Proliferation Foil',
        whyTempting: 'None.',
        refutation: 'AN 4.173 explicitly equates cessation of six contact-bases with *papañca-nirodha*.',
      },
      3: {
        trapName: 'Opposite-Meaning Foil',
        whyTempting: 'None.',
        refutation: '*Sammā-samādhi* stills *papañca*; it is never called *papañca*.',
      },
    },
  },
  {
    id: 'bn-q201',
    number: 201,
    tier: 'Advanced',
    subfield: 'four-noble-truths',
    topic: 'Mutual Implication of the Four Truths in the Gavampati Sutta (SN 56.30)',
    sourceAnchor: 'SN 56.30 (Gavampati Sutta)',
    stem: 'In SN 56.30 (*Gavampati Sutta*), when monks debate whether seeing *dukkha* means seeing only Truth 1, what does the elder Gavampati affirm from the Buddha’s own mouth regarding the epistemic structure of the Four Noble Truths?',
    options: [
      'Whoever sees *dukkha* simultaneously sees its origin (*dukkhasamudaya*), its cessation (*dukkhanirodha*), and the path leading to its cessation (*dukkhanirodhagāminī paṭipadā*), because all four constitute one indivisible diagnostic complex',
      'Truth 1 is seen in the first watch of awakening, Truth 2 in the second watch, and Truths 3–4 only after physical death at *parinibbāna*',
      'Only an arahant can see *dukkha*; stream-enterers perceive Truth 4 without any insight into *dukkha* or *samudaya*',
      'Seeing *dukkha* collapses the four tasks (*pariññeyya, pahātabba, sacchikātabba, bhāvetabba*) into a single passive contemplation with no ethical action required',
    ],
    correctIndex: 0,
    correctExplanation:
      'In SN 56.30, Gavampati cites the Buddha’s explicit rule: *"Whoever sees suffering sees also the origin of suffering, the cessation of suffering, and the path leading to the cessation of suffering"* (*yo dukkhaṃ passati, dukkhasamudayaṃ pi so passati...*). Because Truth 1 (*pañcupādānakkhandhā*) is inherently conditioned by *taṇhā* (Truth 2), defined against *taṇhā-nirodha* (Truth 3), and diagnosed by the Eightfold Path (Truth 4), penetrating any one truth *as an ariyasacca* structurally implicates all four—without erasing their distinct practical tasks (*kicca*).',
    teachingTakeaway:
      'SN 56.30 anticipates the later *ekābhisamaya* ("single breakthrough") insight: the Four Noble Truths are four facets of one relational diagnosis, not four disconnected metaphysical propositions.',
    distractorAnalysis: {
      1: {
        trapName: 'Chronological Compartmentalization',
        whyTempting: 'Confuses the three watches of MN 4/36 with sequential insight into Truths 1–4 across lifetimes.',
        refutation: 'SN 56.30 explicitly teaches mutual epistemic implication in a single penetrating vision (*dassana*), not postponement of Truths 3–4 until death.',
      },
      2: {
        trapName: 'Postponed-Insight Error',
        whyTempting: 'Assumes Truth 1 is so profound only arahants see it.',
        refutation: 'Stream-entry (*sotāpatti*) is defined in SN 56.11 and SN 55 precisely by opening the Dhamma-eye into all Four Noble Truths.',
      },
      3: {
        trapName: 'Task-Collapse Fallacy',
        whyTempting: 'Infers from epistemic unity that the four distinct practical operations merge into passive watching.',
        refutation: 'Gavampati affirms simultaneous *seeing* (*passati*), while SN 56.11 strictly differentiates comprehending (*pariññeyya*), abandoning (*pahātabba*), realizing (*sacchikātabba*), and cultivating (*bhāvetabba*).',
      },
    },
  },
  {
    id: 'bn-q202',
    number: 202,
    tier: 'Expert',
    subfield: 'four-noble-truths',
    topic: 'Why the Newly Awakened Buddha Hesitated to Teach (MN 26 / MĀ 204)',
    sourceAnchor: 'MN 26 (Ariyapariyesanā Sutta); MĀ 204 (T 26)',
    stem: 'In both MN 26 (*Ariyapariyesanā Sutta*) and its Sarvāstivāda parallel MĀ 204 (T 26), what exact *twofold* difficulty (*duddasaṃ idaṃ ṭhānaṃ*) caused the Buddha to hesitate before teaching after his awakening?',
    options: [
      'First, fear that brahmins would persecute him; second, lack of an alphabet in Magadha to record the Vinaya rules',
      'First, specific conditionality and dependent co-arising (*idappaccayatā paṭiccasamuppāda*); second, the stilling of all formations and cessation of craving (*sabbasaṅkhārasamatha / taṇhākkhaya virāga nirodha nibbāna*), both hard to see for a generation delighting in attachment (*ālayarāma*)',
      'First, an esoteric secret Self (*paramātman*) reserved only for kṣatriyas; second, cosmic geography of Mount Sineru',
      'First, proving the existence of an eternal creator deity (*Brahmā*); second, refuting mathematical atomism',
    ],
    correctIndex: 1,
    correctExplanation:
      'MN 26 and MĀ 204 agree closely on the exact two structural realities that make the Dhamma *"hard to see"* (*duddasaṃ*) for beings engrossed in *ālaya* ("sticky attachment/resting-place"): (1) *idappaccayatā paṭiccasamuppāda* (the principle of dependent co-arising), and (2) *sabbasaṅkhārasamatha, sabbūpadhipaṭinissagga, taṇhākkhaya, virāga, nirodha, nibbāna* (the stilling of all conditioned formations and relinquishment of all acquisitions). Thus the hesitation concerned cognitive resistance to non-substantial conditionality and craving-cessation, not esoteric secrecy.',
    teachingTakeaway:
      'The Buddha’s post-awakening hesitation was rooted in the gap between conditioned attachment (*ālaya*) and the dual insight of *paṭiccasamuppāda* (Truth 2/1) and *nirodha* (Truth 3).',
    distractorAnalysis: {
      0: {
        trapName: 'Sociopolitical Fear Projection',
        whyTempting: 'Assumes hesitation stemmed from external persecution or lack of literacy.',
        refutation: 'MN 26 cites Brahmā Sahampati’s appeal to *"beings with little dust in their eyes"*; the obstacle is perceptual attachment (*ālaya*), not political fear or writing.',
      },
      2: {
        trapName: 'Esoteric-Self Projection',
        whyTempting: 'Reads Upaniṣadic caste/esotericism into the hesitation motif.',
        refutation: 'DN 16 explicitly rejects any *"closed fist of a teacher,"* and MN 26 names *paṭiccasamuppāda* and *taṇhākkhaya*, never a secret *ātman*.',
      },
      3: {
        trapName: 'Theistic-Cosmological Misattribution',
        whyTempting: 'Confuses Brahmā Sahampati’s narrative appearance with the doctrinal content of awakening.',
        refutation: 'Brahmā begs the Buddha to teach *paṭiccasamuppāda* and *nirodha*; the Dhamma is non-theistic.',
      },
    },
  },
  {
    id: 'bn-q203',
    number: 203,
    tier: 'Advanced',
    subfield: 'four-noble-truths',
    topic: 'Epistemic Invariance of the Four Noble Truths (SN 56.20)',
    sourceAnchor: 'SN 56.20 (Tatha Sutta)',
    stem: 'In SN 56.20 (*Tatha Sutta*), the Four Noble Truths are declared to be *tathāni, avitathāni, anaññathāni* ("actual, unerring, not otherwise"). What does this triad establish philosophically?',
    options: [
      'That the Four Truths are four eternal material atoms existing in the sky independently of sentient minds',
      'That anyone who memorizes the Pali wording of SN 56.11 automatically attains stream-entry without ethical conduct',
      'That the diagnostic lawfulness linking clinging-aggregates, craving, cessation, and the eightfold path holds invariantly as true reality—whether or not one notices it—without hypostatizing Truths as eternal Platonic substances',
      'That Truth 1 (*dukkha*) is permanent (*nicca*) and unconditioned (*asaṅkhata*) just like Truth 3 (*nibbāna*)',
    ],
    correctIndex: 2,
    correctExplanation:
      'SN 56.20 calls the Four Noble Truths *"actual, unerring, not otherwise"* (*tathāni avitathāni anaññathāni*)—the exact same invariance vocabulary SN 12.20 uses for *paṭiccasamuppāda* (*tathatā, avitathatā, anaññathatā*). This means the *structural relationship* (clinging produces *dukkha*; removing craving ends *dukkha*; the path accomplishes that removal) is an objective, unfailing causal truth (*ariyasacca*), not a cultural convention—even though the *objects* of Truth 1 (*pañcupādānakkhandhā*) remain impermanent and conditioned.',
    teachingTakeaway:
      'Invariance of the *truth* (*tathatā* of the causal diagnostic) is completely compatible with the *impermanence* of conditioned phenomena diagnosed by Truth 1.',
    distractorAnalysis: {
      0: {
        trapName: 'Substantialist Reification',
        whyTempting: 'Treats *"actual, not otherwise"* as claiming four eternal metaphysical things.',
        refutation: 'Truth 1 diagnoses *impermanent* clinging-aggregates, and Truth 4 is *bhāvetabba* (to be cultivated)—structural lawfulness is not a material substance.',
      },
      1: {
        trapName: 'Verbal-Automatism Fallacy',
        whyTempting: 'Confuses doctrinal invariance with magical efficacy of recitation.',
        refutation: 'SN 56.11 requires all three turnings—including *kicca-ñāṇa* (duty) and *kata-ñāṇa* (completion through ethical/meditative practice).',
      },
      3: {
        trapName: 'Asaṅkhata-Conflation Error',
        whyTempting: 'Slides from "the truth about *dukkha* is invariant" to "*dukkha* itself is unconditioned."',
        refutation: 'Only Truth 3 (*nirodha/nibbāna*) is *asaṅkhata*; *dukkha* is conditioned (*saṅkhata*) and ceases when its conditions cease.',
      },
    },
  },
  {
    id: 'bn-q204',
    number: 204,
    tier: 'Expert',
    subfield: 'four-noble-truths',
    topic: 'Four Truths Integrated with Elements, Sense Bases & Mental Explorations (AN 3.61 / MĀ 13)',
    sourceAnchor: 'AN 3.61 (Titthāyatana Sutta); MĀ 13 (T 26)',
    stem: 'In AN 3.61 (*Titthāyatana Sutta*) and its Chinese parallel MĀ 13 (T 26), after refuting past-kamma determinism (*pubbekatahetuvāda*), theistic determinism (*issaranimmānahetuvāda*), and acausalism (*ahetu-appaccayavāda*), how does the Buddha present his own unassailable *dhammadesanā*?',
    options: [
      'He replaces causal explanation entirely with silent meditation that ignores elements, sense organs, and feelings',
      'He proposes a fourth metaphysical creator principle called *prakṛti* from which the five aggregates evolve deterministically',
      'He admits that acausalism applies to pleasant feelings while past kamma determines all painful feelings',
      'He grounds the Four Noble Truths directly inside the six elements (*dhātus*), six bases of contact (*phassāyatanas*), and eighteen mental explorations (*manopavicāras*), showing how ignorance-conditioned contact yields suffering and its cessation yields liberation',
    ],
    correctIndex: 3,
    correctExplanation:
      'In AN 3.61 / MĀ 13, the Buddha’s positive alternative to the three fatalistic/acausal sectarian theses is an empirical synthesis: *"These are the six elements, these are the six bases of contact, these are the eighteen mental explorations, and these are the Four Noble Truths—such is the Dhamma taught by me, unrefuted, unstained, uncensured by wise recluses and brahmins."* By anchoring the Four Noble Truths inside element-contact phenomenology and *paṭiccasamuppāda*, the Buddha makes soteriology directly verifiable in present sense-experience and agency.',
    teachingTakeaway:
      'AN 3.61 proves that the Four Noble Truths are not an abstract catechism floating above psychology: they are explicitly embedded in the six *dhātus*, six *phassāyatanas*, and eighteen *manopavicāras*.',
    distractorAnalysis: {
      0: {
        trapName: 'Anti-Analytical Quietism',
        whyTempting: 'Assumes rejecting the three rival causal theories means rejecting all causal analysis.',
        refutation: 'The Buddha immediately lays out a rigorous 6-element, 6-contact, 18-exploration causal map leading into the Four Truths.',
      },
      1: {
        trapName: 'Sāṃkhya Projection',
        whyTempting: 'Imports later Sāṃkhya *prakṛti* cosmology into early Nikāya *dhātu* lists.',
        refutation: 'AN 3.61 uses the six Buddhist *dhātus* (earth, water, fire, air, space, consciousness) without any eternal *prakṛti* or *puruṣa*.',
      },
      2: {
        trapName: 'Selective Determinism Error',
        whyTempting: 'Tries to salvage partial kamma-fatalism for painful events.',
        refutation: 'AN 3.61 (parallel to SN 36.21 *Sīvaka Sutta*) rejects the claim that *everything* felt is due to past kamma, grounding present responsibility in *phassa* and *cetana*.',
      },
    },
  },
  {
    id: 'bn-q205',
    number: 205,
    tier: 'Advanced',
    subfield: 'four-noble-truths',
    topic: 'Recursive Mirroring of Āsavas & the Four Truths in Sāriputta’s Exposition (MN 9 / MĀ 29)',
    sourceAnchor: 'MN 9 (Sammādiṭṭhi Sutta); MĀ 29 (T 26); SĀ 344',
    stem: 'In MN 9 (*Sammādiṭṭhi Sutta*) and its Chinese parallels MĀ 29 (T 26) and SĀ 344, how does Sāriputta demonstrate the mutual conditioning between *avijjā* (ignorance) and the *āsavas* (cankers/taints) within the Four-Truth diagnostic framework?',
    options: [
      'He applies the exact fourfold schema (thing, origin, cessation, path) recursively to both: *"with the arising of the āsavas there is the arising of ignorance"* and *"with the arising of ignorance there is the arising of the āsavas,"* defining ignorance itself as non-knowledge of the Four Noble Truths',
      'He claims *avijjā* exists only in the nose and tongue, whereas *āsavas* exist only in the physical stomach',
      'He teaches that *āsavas* cease first in the first jhāna, while *avijjā* ceases only after physical death',
      'He replaces all sixteen topics of Right View with a single devotion to reciting the names of past Buddhas',
    ],
    correctIndex: 0,
    correctExplanation:
      'In the final section of MN 9 / MĀ 29, Sāriputta closes the circle of Right View: first he defines ignorance (*avijjā*) explicitly as not knowing the Four Noble Truths (*dukkhe aññāṇaṃ...*); then, when asked about the *āsavas* (*kāmāsava, bhavāsava, avijjāsava*), he identifies *avijjā* as the origin of the *āsavas*, and in the very next section identifies the *āsavas* as the origin of *avijjā*! Both pairs share the Eightfold Path as their cessation-way, proving that *avijjā* and *āsavas* form a self-reinforcing feedback loop broken only by penetrating the Four Truths.',
    teachingTakeaway:
      'MN 9 reveals why *āsava*-destruction (*khīṇāsava*) and Four-Truth insight are two sides of one coin: *avijjā* breeds *āsavas* and *āsavas* perpetuate *avijjā* until the Eightfold Path dismantles both.',
    distractorAnalysis: {
      1: {
        trapName: 'Crude Somatization',
        whyTempting: 'Takes "inflows" (*āsava*) literally as bodily fluids or sense-organ secretions.',
        refutation: 'MN 9 classifies *āsavas* as mental-existential taints of sensuality, becoming, and ignorance.',
      },
      2: {
        trapName: 'Jhānic-Cessation Conflation',
        whyTempting: 'Confuses temporary suppression of hindrances (*nīvaraṇa*) in jhāna with uprooting *āsavas*.',
        refutation: 'Both MN 9 and MN 2 make clear that *āsavas* and *avijjā* are uprooted together by liberating wisdom, not temporarily paused in jhāna or delayed until death.',
      },
      3: {
        trapName: 'Devotional Reductionism',
        whyTempting: 'Imports later Pure Land recitation practices into MN 9.',
        refutation: 'Sāriputta systematically unfolds sixteen analytical matrices of *sammādiṭṭhi*, culminating in Four Truths and dependent co-arising.',
      },
    },
  },
  {
    id: 'bn-q206',
    number: 206,
    tier: 'Expert',
    subfield: 'four-noble-truths',
    topic: 'The Concluding Clause of Truth 1: "Saṃkhittena Pañcupādānakkhandhā Dukkhā" (SN 56.11 / SĀ 379)',
    sourceAnchor: 'SN 56.11 (Dhammacakkappavattana Sutta); SĀ 379 (T 99)',
    stem: 'In the First Noble Truth formula shared across SN 56.11 and SĀ 379 (T 99), what philosophical function does the final summary clause *"in brief, the five aggregates subject to clinging are dukkha"* (*saṃkhittena pañcupādānakkhandhā dukkhā*) perform relative to the preceding list (birth, aging, sickness, death, sorrow, association with the unloved, separation from the loved, not getting what one wants)?',
    options: [
      'It adds an esoteric ninth mental pain felt only by monks who fail to reach the fourth jhāna',
      'It supplies the *extensional essence and ontological ground* of all the preceding instances—showing that *dukkha* is not merely episodic unpleasant events, but the very structure of appropriated conditioned existence itself',
      'It retracts birth, aging, and death as mere metaphors and limits *dukkha* strictly to abstract philosophy',
      'It proves that the physical body (*rūpa*) alone is *dukkha*, whereas mental consciousness (*viññāṇa*) stands completely outside Truth 1',
    ],
    correctIndex: 1,
    correctExplanation:
      'Every preceding item in Truth 1 (birth, aging, illness, death, grief, not getting what one wishes) names concrete manifestations of existential vulnerability; *"saṃkhittena pañcupādānakkhandhā dukkhā"* gathers them under their unifying structural root: whenever the five aggregates are gripped by appropriation (*upādāna*), the entire lived organism is *saṅkhāra-dukkhatā*—inherently unstable and unsafe. Crucially, this aligns Truth 1’s *pariññeyya* (to be fully understood) directly with the *Khandha Saṃyutta*’s analysis of all five aggregates—including *viññāṇa*!',
    teachingTakeaway:
      'Read Truth 1 from its climax backward: birth, aging, and loss are symptoms; *"the five clinging-aggregates"* (*pañcupādānakkhandhā*) are the comprehensive diagnosis.',
    distractorAnalysis: {
      0: {
        trapName: 'Discrete-Item Misreading',
        whyTempting: 'Reads *saṃkhittena* ("in brief") as just one more separate misery tagged onto the end of a list.',
        refutation: '*Saṃkhittena* explicitly signals a *summary synthesis* encompassing all previously named forms of suffering.',
      },
      2: {
        trapName: 'Metaphorical-Retraction Error',
        whyTempting: 'Supposes high philosophical synthesis cancels literal biological suffering.',
        refutation: 'Birth, aging, and death remain real manifestations of *dukkha-dukkhatā* and *vipariṇāma-dukkhatā* within the five clinging-aggregates.',
      },
      3: {
        trapName: 'Body-Only Dualism',
        whyTempting: 'Exempts consciousness from Truth 1.',
        refutation: '*Viññāṇupādānakkhandha* is explicitly the fifth of the five clinging-aggregates—every aggregate appropriated by clinging is Truth 1.',
      },
    },
  },
  {
    id: 'bn-q207',
    number: 207,
    tier: 'Advanced',
    subfield: 'four-noble-truths',
    topic: 'The Noble Eightfold Path as Synergistic Parivāra (MN 117 / MĀ 189)',
    sourceAnchor: 'MN 117 (Mahācattārīsaka Sutta); MĀ 189 (T 26)',
    stem: 'In MN 117 (*Mahācattārīsaka Sutta*) and its parallel MĀ 189 (T 26), how does the Buddha describe the operational relationship among Right View (*sammā-diṭṭhi*), Right Effort (*sammā-vāyāma*), Right Mindfulness (*sammā-sati*), and the remaining factors of Truth 4?',
    options: [
      'A practitioner must finish Right Speech completely before ever cultivating Right View, Right Effort, or Right Mindfulness',
      'Right Concentration (*sammā-samādhi*) operates entirely without ethical or cognitive support once sensory perception stops',
      'Right View, Right Effort, and Right Mindfulness *"run and circle around"* (*anuparidhāvanti anuparivattanti*) each factor as a mutually supporting entourage (*parivāra*) converging on *noble right concentration*, which in the *asekha* (adept) expands to include Right Knowledge (*sammā-ñāṇa*) and Right Liberation (*sammā-vimutti*)',
      'MN 117 rejects the Noble Eightfold Path as merely conventional and replaces it with forty unrelated ascetic austerities',
    ],
    correctIndex: 2,
    correctExplanation:
      'MN 117 / MĀ 189 prevents a mechanical, step-by-step misreading of the Noble Eightfold Path. First, it defines *"noble right concentration with its supports and requisites"* (*sa-upaniso sa-parikkhāro*) as unified around the prior seven factors; second, it states that *sammā-diṭṭhi*, *sammā-vāyāma*, and *sammā-sati* circle around *every* factor (distinguishing wrong from right, striving to abandon wrong and enter right, and mindfully dwelling in right). Finally, in the arahant (*asekha*), the eightfold trainer’s path matures into ten factors via *sammā-ñāṇa* and *sammā-vimutti*.',
    teachingTakeaway:
      'Truth 4 in MN 117 is an organic feedback ecology, not a linear ladder: *diṭṭhi*, *vāyāma*, and *sati* recursively regulate every ethical and meditative factor.',
    distractorAnalysis: {
      0: {
        trapName: 'Rigid Linear-Stage Fallacy',
        whyTempting: 'Assumes the numbered order 1–8 dictates strict chronological completion before starting the next item.',
        refutation: 'MN 117 explicitly places *sammā-diṭṭhi* first and shows *diṭṭhi, vāyāma, sati* circling around *all* factors simultaneously.',
      },
      1: {
        trapName: 'Stand-Alone Concentration Error',
        whyTempting: 'Treats *samādhi* as a bare attentional technique divorced from view and ethics.',
        refutation: 'The central thesis of MN 117 is that noble *sammā-samādhi* exists *only* with the preceding seven factors as its *parikkhāra* (requisites).',
      },
      3: {
        trapName: 'Numerological Misreading',
        whyTempting: 'Confuses the title *"Great Forty"* (*Mahācattārīsaka*) with forty new ascetic vows.',
        refutation: 'The "forty" arises from twenty wholesome and twenty unwholesome pairs across the ten factors (8 path + *ñāṇa* + *vimutti*).',
      },
    },
  },
  {
    id: 'bn-q208',
    number: 208,
    tier: 'Expert',
    subfield: 'four-noble-truths',
    topic: 'Apophatic Ontology of Truth 3: Ajātaṃ Abhūtaṃ Akataṃ Asaṅkhataṃ (Ud 8.3 / Iti 43)',
    sourceAnchor: 'Ud 8.3 (Tatiya-nibbāna Sutta); Iti 43 (Ajāta Sutta)',
    stem: 'Why do Ud 8.3 and Iti 43 insist on the existence of the *"unborn, unbecome, unmade, unconditioned"* (*atthi bhikkhave ajātaṃ abhūtaṃ akataṃ asaṅkhataṃ*) as the escape (*nissaraṇa*) from the born, become, made, and conditioned—while still refusing to identify Truth 3 with an eternal creator or Self?',
    options: [
      'Because *asaṅkhata* denotes a distant paradise planet inhabited by eternal brahmās who grant grace',
      'Because without an unconditioned dimension, Truth 3 (*nirodha*) would collapse into mere non-being; yet apophatic negations (*a-jāta, a-bhūta, a-kata, a-saṅkhata*) define nibbāna strictly by *cessation of conditioned fabrication and clinging*, never as a substantial *ātman* or cosmic creator',
      'Because Ud 8.3 quietly endorses Upaniṣadic *brahman* as the true inner witness (*sākṣin*) behind all five aggregates',
      'Because conditioned things (*saṅkhata*) are purely illusory projections generated by an unconditioned cosmic Mind',
    ],
    correctIndex: 1,
    correctExplanation:
      'Ud 8.3 and Iti 43 provide the ontological anchor of Truth 3 (*dukkhanirodha*): if only the *jāta, bhūta, kata, saṅkhata* existed, no *escape* (*nissaraṇa*) from conditioned suffering would be discernible. Yet every predicate in the tetrad is *apophatic* (*a-* privative): not born, not brought into becoming, not fabricated, not conditioned. Unlike Upaniṣadic *brahman* (which is *sat–cit–ānanda* and cosmic source/self), *asaṅkhata* in Ud 8.1–3 and SN 43 neither creates the world nor constitutes a personal *attā* (*sabbe dhammā anattā*, AN 3.136).',
    teachingTakeaway:
      'Ud 8.3 threads the needle of Truth 3: *nibbāna* is real enough to make liberation genuinely possible (*atthi... nissaraṇaṃ*), yet apophatically free of any creator-substance or *ātman*.',
    distractorAnalysis: {
      0: {
        trapName: 'Spatial-Paradise Localization',
        whyTempting: 'Reads *"there is that sphere"* (Ud 8.1) as a literal geographic realm.',
        refutation: 'Ud 8.1 explicitly denies earth, water, fire, air, sun, moon, coming, or going—ruling out any spatial realm.',
      },
      2: {
        trapName: 'Crypto-Vedāntic Assimilation',
        whyTempting: 'Matches negative predicates (*ajāta*) with *Advaita* descriptions of *brahman/ātman*.',
        refutation: 'Ud 8.1–3 never calls the unconditioned *attā* or world-ground; AN 3.136 includes *all* dhammas (including *asaṅkhata*) under *anattā*.',
      },
      3: {
        trapName: 'Cosmic-Idealism Projection',
        whyTempting: 'Imports later *Cittamātra* or *Tathāgatagarbha* emanation metaphysics.',
        refutation: 'Ud 8.3 poses a soteriological *contrast* between *saṅkhata* and *asaṅkhata*, not an idealistic emanation of the conditioned from an absolute Mind.',
      },
    },
  },
  {
    id: 'bn-q209',
    number: 209,
    tier: 'Expert',
    subfield: 'five-aggregates',
    topic: 'Verbal-Process Hermeneutics of the Five Aggregates (SN 22.79 / SĀ 46)',
    sourceAnchor: 'SN 22.79 (Khajjanīya Sutta); SĀ 46 (T 99)',
    stem: 'In SN 22.79 (*Khajjanīya Sutta*) and its parallel SĀ 46 (T 99), how does the Buddha define each of the five aggregates—especially *rūpa* and *saṅkhārā*—to dismantle substantialist ontology?',
    options: [
      'Through active verbal-process etymologies: *rūpa* is so called because it is afflicted/deformed (*ruppati*) by cold, heat, hunger, and insects; *vedanā* because it feels (*vedayati*); *saññā* because it perceives (*sañjānāti*); *saṅkhārā* because they construct the conditioned into its conditioned state (*saṅkhatam abhisaṅkharonti*); and *viññāṇa* because it cognizes (*vijānāti*)',
      'By declaring that each aggregate is an eternal irreducible substance (*dravya*) that merely changes accidental qualities over time',
      'By defining *saṅkhārā* solely as bodily respiration and *viññāṇa* as an immortal soul riding inside the heart',
      'By reducing all five aggregates to four subatomic physical particles (*paramāṇu*) lacking any mental activity',
    ],
    correctIndex: 0,
    correctExplanation:
      'SN 22.79 / SĀ 46 gives the Nikāyas’ most brilliant anti-substantialist definition of the aggregates: every *khandha* is defined by *what it does or undergoes*, not as a static thing-in-itself. *Rūpa* is defined passively by vulnerability (*ruppati* — "is molested/altered"), while *saṅkhārā* are defined dynamically as *"constructing conditioned form into formness, conditioned feeling into feelingness..."* (*saṅkhatam abhisaṅkharonti*). Thus the "person" is a recursive network of ongoing constructive processes (*khajjanīya* = being "devoured" by them when clung to).',
    teachingTakeaway:
      'SN 22.79 turns five nouns into five verbs: *ruppati, vedayati, sañjānāti, abhisaṅkharonti, vijānāti*—there is no static owner behind the functioning.',
    distractorAnalysis: {
      1: {
        trapName: 'Dravya-Substance Retrojection',
        whyTempting: 'Imports Vaiśeṣika or later Abhidharma substance-attribute grammar into early Nikāya *khandhas*.',
        refutation: 'SN 22.79 defines each *khandha* solely by dynamic interaction and vulnerability, never as an enduring *dravya*.',
      },
      2: {
        trapName: 'Breath-and-Soul Reduction',
        whyTempting: 'Confuses MN 44’s *kāyasaṅkhāra* (breath) with the entire *saṅkhārakkhandha*, and reifies *viññāṇa*.',
        refutation: 'In SN 22.79, *saṅkhārā* denotes active volitional construction across all five aggregates, and *viññāṇa* merely cognizes sour/bitter/etc.',
      },
      3: {
        trapName: 'Cārvāka Materialism',
        whyTempting: 'Overextends *anattā* into physicalist reductionism.',
        refutation: 'Four of the five aggregates (*vedanā, saññā, saṅkhārā, viññāṇa*) are irreducible mental/experiential processes alongside *rūpa*.',
      },
    },
  },
  {
    id: 'bn-q210',
    number: 210,
    tier: 'Advanced',
    subfield: 'five-aggregates',
    topic: 'Tathāgata vs. Wisdom-Liberated Arahant on the Five Aggregates (SN 22.58 / SĀ 75)',
    sourceAnchor: 'SN 22.58 (Sammāsambuddha Sutta); SĀ 75 (T 99)',
    stem: 'In SN 22.58 (*Sammāsambuddha Sutta*) and SĀ 75 (T 99), what distinction—and what fundamental identity—exists between a Tathāgata (Fully Awakened Buddha) and a wisdom-liberated (*paññāvimutta*) monk regarding the five aggregates?',
    options: [
      'A Tathāgata retains a subtle eternal sixth aggregate, whereas a *paññāvimutta* monk possesses only four aggregates',
      'Both are equally liberated without clinging (*anupādā vimutto*) from all five aggregates; the sole difference (*viseso*) is that the Tathāgata originated and revealed the unarisen path (*anuppannassa maggassa uppādetā*), whereas disciples follow that path afterward (*maggānugā*)',
      'The Tathāgata has destroyed all five aggregates while still alive, whereas the *paññāvimutta* monk keeps them until death',
      'A *paññāvimutta* monk is still subject to rebirth in the form realm, whereas only a Tathāgata escapes the five aggregates',
    ],
    correctIndex: 1,
    correctExplanation:
      'SN 22.58 / SĀ 75 draws an uncompromising boundary against Buddha-deification: with respect to liberation from *rūpa, vedanā, saññā, saṅkhārā,* and *viññāṇa*, there is *zero ontological superiority*—both the Tathāgata and the *paññāvimutta* arahant are liberated through disenchantment, dispassion, and non-clinging (*nibbidā virāgā nirodhā anupādā vimutto*). The distinction is strictly historical-pedagogical: the Tathāgata is *maggassa uppādetā, maggaññū, maggavidū, maggakovido* (originator and supreme knower/teacher of the path), while disciples are *maggānugā* (path-followers).',
    teachingTakeaway:
      'SN 22.58 proves early Buddhist egalitarianism in liberation: awakening yields the *exact same* aggregate-freedom for Buddha and disciple; what sets the Buddha apart is discovering and mapping the path.',
    distractorAnalysis: {
      0: {
        trapName: 'Sixth-Aggregate Apotheosis',
        whyTempting: 'Assumes the Buddha’s superiority requires a higher metaphysical constituent.',
        refutation: 'SN 22.58 applies the exact same five-aggregate analysis to both Buddha and *paññāvimutta* arahant.',
      },
      2: {
        trapName: 'Living-Dissolution Confusion',
        whyTempting: 'Confuses liberation *from clinging* to aggregates with physical annihilation of the aggregates while alive.',
        refutation: 'Both the Buddha and living arahants retain the five aggregates (as *anāsava* / *sa-upādisesa*) until death.',
      },
      3: {
        trapName: 'Incomplete-Arahant Error',
        whyTempting: 'Undervalues *paññāvimutta* liberation relative to *ubhatobhāgavimutta* or Buddhahood.',
        refutation: '*Paññāvimutta* arahants have completely severed all rebirth-producing fetters and clinging to the five aggregates.',
      },
    },
  },
  {
    id: 'bn-q211',
    number: 211,
    tier: 'Expert',
    subfield: 'five-aggregates',
    topic: 'Yamaka’s Annihilationist Error Refuted via Diṭṭheva Dhamme (SN 22.85 / SĀ 104)',
    sourceAnchor: 'SN 22.85 (Yamaka Sutta); SĀ 104 (T 99)',
    stem: 'In SN 22.85 (*Yamaka Sutta*) and SĀ 104 (T 99), how does Sāriputta dismantle the monk Yamaka’s view that *"an arahant is annihilated and perishes at the breakup of the body, and does not exist after death"*?',
    options: [
      'By assuring Yamaka that an arahant’s subtle soul survives eternally in a higher Brahma heaven',
      'By forbidding Yamaka from asking philosophical questions and ordering him to memorize Vinaya rules instead',
      'By first gaining Yamaka’s agreement that the five aggregates are impermanent and non-self, and then demonstrating that a Tathāgata cannot be pinned down as truth and reality (*saccato thetato*) *even in this very life* (*diṭṭheva dhamme*) as identical to, inside, apart from, or possessing the aggregates—so no entity exists to be "annihilated" at death',
      'By arguing that only physical *rūpa* is destroyed at death, while *viññāṇa* persists unchanged forever',
    ],
    correctIndex: 2,
    correctExplanation:
      'Sāriputta’s move in SN 22.85 / SĀ 104 is surgically diagnostic: Yamaka thinks he is affirming orthodox *anattā* by saying the arahant "is annihilated at death." Sāriputta reveals that *annihilationism presupposes a real substantial Tathāgata existing now* to be destroyed later! By testing all five aggregates across four locational possibilities (is the Tathāgata form? in form? apart from form? all five aggregates together? apart from all five?) and forcing Yamaka to admit a Tathāgata is unapprehendable *even here and now* (*diṭṭheva dhamme saccato thetato anupalabbhamāno*), the very grammatical subject of "annihilation" vanishes—leaving only *"dukkha ceases."* ',
    teachingTakeaway:
      'SN 22.85 shows the logical symmetry of eternalism and annihilationism: both covertly reify a substantial being *before* death; deconstructing the five aggregates *here and now* dissolves both.',
    distractorAnalysis: {
      0: {
        trapName: 'Eternalist Overcorrection',
        whyTempting: 'Assumes the only alternative to annihilationism is post-mortem survival of a subtle self.',
        refutation: 'Sāriputta rejects *both* survival and annihilation because no substantial Tathāgata can be found *even while alive*.',
      },
      1: {
        trapName: 'Anti-Intellectual Dismissal',
        whyTempting: 'Conflates Yamaka’s correction with MN 63’s refusal to answer Mālunkyaputta.',
        refutation: 'Sāriputta engages Yamaka in a rigorous step-by-step Socratic elenchus over the five aggregates.',
      },
      3: {
        trapName: 'Substance-Consciousness Fallacy',
        whyTempting: 'Saves *viññāṇa* from death to escape annihilationism.',
        refutation: 'Sāriputta explicitly asks Yamaka whether the Tathāgata is *viññāṇa*, in *viññāṇa*, or apart from *viññāṇa*, and Yamaka answers "No" to all.',
      },
    },
  },
  {
    id: 'bn-q212',
    number: 212,
    tier: 'Advanced',
    subfield: 'five-aggregates',
    topic: 'Conventional Alignment Without Reification in the Puppha Sutta (SN 22.94 / SĀ 37)',
    sourceAnchor: 'SN 22.94 (Puppha Sutta); SĀ 37 (T 99)',
    stem: 'In SN 22.94 (*Puppha Sutta*) and SĀ 37 (T 99), what does the Buddha mean by declaring *"I do not dispute with the world; rather, the world disputes with me"* (*nāhaṃ bhikkhave lokena vivadāmi, loko ca mayā vivadati*) in the context of the five aggregates?',
    options: [
      'That the Buddha accepts all popular Brahmanical beliefs about caste and eternal *ātman* to avoid social friction',
      'That the Buddha refuses to discuss philosophy with laypeople and speaks only to forest ascetics',
      'That the Buddha agrees completely with ordinary uninstructed worldlings that the five aggregates are permanent and pleasurable',
      'That what the *wise in the world* (*loke paṇḍitā*) agree does not exist—namely permanent, stable, eternal, non-changing form, feeling, perception, formations, and consciousness—he too agrees does not exist; and what they agree *does* exist—impermanent, *dukkha*, changing aggregates—he too affirms, while refusing worldly reification of a self',
    ],
    correctIndex: 3,
    correctExplanation:
      'SN 22.94 / SĀ 37 is an extraordinary early Nikāya text on linguistic/epistemic realism. The Buddha does not invent a private metaphysics out of spite; he aligns with empirical consensus (*loke paṇḍitā sammutiyā* — what the observant wise in the world recognize): nobody can find permanent, unchanging aggregates (*niccaṃ dhuvaṃ sassataṃ*), whereas impermanent, unstable, painful aggregates are manifestly observable (*aniccaṃ dukkhaṃ vipariṇāmadhammaṃ*). Hence the Buddha says he does not quarrel with observed empirical facts—it is dogmatic worldlings who quarrel with Dhamma when it traces those same facts to *anattā* and *nibbāna* (growing unsullied like a lotus rising above muddy water).',
    teachingTakeaway:
      'SN 22.94 shows why early Buddhism is empirically grounded rather than nihilistic: it affirms conventional observable *khandha*-processes while rejecting unobservable eternal substances.',
    distractorAnalysis: {
      0: {
        trapName: 'Relativistic Accommodation',
        whyTempting: 'Reads *"I do not dispute with the world"* as passive conformity to conventional dogma.',
        refutation: 'The Buddha explicitly invokes *loke paṇḍitā* ("the wise in the world") and rejects permanence and selfhood across all five aggregates.',
      },
      1: {
        trapName: 'Elitist Withdrawal',
        whyTempting: 'Interprets non-disputation as avoiding dialogue with outsiders.',
        refutation: 'The Buddha routinely debated kings, wanderers, and brahmins; non-disputation here concerns empirical premises about aggregate impermanence.',
      },
      2: {
        trapName: 'Inverse Consensus Error',
        whyTempting: 'Reverses what the wise agree exists vs. does not exist.',
        refutation: 'SN 22.94 states the exact opposite: permanent aggregates *do not exist*; impermanent, *dukkha* aggregates *do exist*.',
      },
    },
  },
  {
    id: 'bn-q213',
    number: 213,
    tier: 'Expert',
    subfield: 'five-aggregates',
    topic: 'Reconciling "Attadīpā" with Non-Self in the Attadīpa Sutta (SN 22.43 / SN 47.9)',
    sourceAnchor: 'SN 22.43 (Attadīpa Sutta); SN 47.9; DN 16',
    stem: 'Philologists and philosophers sometimes misread the Buddha’s injunction *"Dwell with yourselves as an island, yourselves as a refuge"* (*attadīpā viharatha attasaraṇā*) as endorsing a hidden *ātman*. How do SN 22.43, SN 47.9, and DN 16 themselves block this reading?',
    options: [
      'SN 22.43 immediately follows *attadīpā* with rigorous *yoniso manasikāra* showing that all five aggregates are impermanent, *dukkha*, and changing—and SN 47.9 / DN 16 explicitly gloss *"dwelling with oneself as an island"* as dwelling in the four foundations of mindfulness (*satipaṭṭhānas*), proving *atta-* is purely reflexive (*"rely on your own practice"*), not an ontological Self',
      'SN 22.43 explains that *attadīpa* refers only to the physical island of Sri Lanka',
      'DN 16 admits that *anattā* was a provisional teaching and reveals an immortal *attā* on the Buddha’s deathbed',
      'SN 47.9 replaces the four *satipaṭṭhānas* with worship of an inner divine spark (*jīvātman*)',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Pāli (as in Sanskrit *ātman*), *attā* routinely functions as an ordinary reflexive pronoun (*"oneself"*), not solely as the metaphysical *ātman* of Upaniṣadic philosophy. Crucially, the canon itself leaves zero ambiguity: in SN 22.43 (*Attadīpa Sutta*), the very method prescribed for being *attadīpa* is investigating the origin and passing away of form, feeling, perception, formations, and consciousness to escape sorrow and despair! And in DN 16 and SN 47.9, when Ānanda asks *how* a monk dwells *attadīpa*, the Buddha defines it verbatim as cultivating the four *satipaṭṭhānas* (*kāya, vedanā, citta, dhammā*).',
    teachingTakeaway:
      'Never confuse grammatical reflexive *atta-* ("oneself/self-reliance") with metaphysical *attā* ("eternal Self"): SN 22.43 and DN 16 explicitly define *attadīpa* through *khandha*-insight and *satipaṭṭhāna*.',
    distractorAnalysis: {
      1: {
        trapName: 'Anachronistic Geography',
        whyTempting: 'Plays on *dīpa* meaning both "island" and "lamp/light."',
        refutation: '*Attadīpa* is a generic metaphor for self-reliant safety amidst the flood of *saṃsāra*, having nothing to do with Sri Lanka.',
      },
      2: {
        trapName: 'Deathbed-Secret Myth',
        whyTempting: 'Mirrors modern neo-Vedāntic readings of *attadīpa* as "be a lamp of the true Self."',
        refutation: 'DN 16 rejects a *"closed fist"* and seals the Buddha’s final words with *"vayadhammā saṅkhārā"*—impermanence of all conditioned things.',
      },
      3: {
        trapName: 'Jīva-Soul Substitution',
        whyTempting: 'Reads *satipaṭṭhāna* as introspection to discover a permanent witness-soul.',
        refutation: 'Each *satipaṭṭhāna* contemplates rising and passing away (*samudaya-vaya-dhammānupassī*) without appropriating anything in the world.',
      },
    },
  },
  {
    id: 'bn-q214',
    number: 214,
    tier: 'Advanced',
    subfield: 'five-aggregates',
    topic: 'Six View-Bases & Jetavana Twigs in the Alagaddūpama Sutta (MN 22 / MĀ 200)',
    sourceAnchor: 'MN 22 (Alagaddūpama Sutta); MĀ 200 (T 26)',
    stem: 'In MN 22 (*Alagaddūpama Sutta*) and MĀ 200 (T 26), after listing the six bases for views (*cha diṭṭhiṭṭhānāni*—identifying each of the five aggregates plus the eternal cosmos-self as *"This is mine, this I am, this is my self"*), why does the Buddha ask the monks whether they would feel distress if people gathered and burned the grass, sticks, and leaves in Jetavana monastery?',
    options: [
      'To test whether the monks were obeying the monastic rule against cutting down living plants',
      'To show that emotional agitation (*paritassanā*) arises strictly from *possessive identification* (*"This is mine / this is my self"*): just as one feels zero distress when dry twigs in Jetavana are carried off because one does not regard them as *"I"* or *"mine,"* abandoning *"I/mine"* toward the five aggregates eliminates existential fear over their change',
      'To prove that the external physical world does not exist outside consciousness',
      'To illustrate that arahants become emotionally numb and incapable of noticing physical fire or sensory events',
    ],
    correctIndex: 1,
    correctExplanation:
      'MN 22 / MĀ 200 gives a crystalline diagnostic of the *mechanism* behind existential terror (*paritassanā*): it is not impermanence *per se* that torments us, but *appropriative clinging* (*"etaṃ mama, eso’ham asmi, eso me attā"*). When strangers collect and burn grass and twigs in Jetavana, the monks feel no grief (*"Why? Because that is neither our self nor belonging to our self"*). Treating the five aggregates with that exact non-proprietary clarity leaves change intact while extinguishing anxiety.',
    teachingTakeaway:
      'The Jetavana twigs simile isolates the causal variable of suffering: impermanence + *"mine"* = terror (*paritassanā*); impermanence − *"mine"* = equanimity and freedom.',
    distractorAnalysis: {
      0: {
        trapName: 'Vinaya-Rule Literalism',
        whyTempting: 'Connects cutting plants with *Pācittiya* 11 (*bhūtagāma*).',
        refutation: 'The twigs are *dry/dead* (*tiṇakaṭṭhasākhāpalāsa*) and the Buddha explicitly draws the ontological parallel to the five aggregates (*"even so, abandon what is not yours"*).',
      },
      2: {
        trapName: 'Idealist Misreading',
        whyTempting: 'Assumes non-ownership means the twigs are illusions.',
        refutation: 'The analogy works precisely *because* the twigs are real external objects burning up without harming you once you do not claim them as "mine."',
      },
      3: {
        trapName: 'Affective-Numbness Caricature',
        whyTempting: 'Mistakes freedom from *paritassanā* for sensory unconsciousness.',
        refutation: 'The monks see the twigs being carried away clearly; they simply lack egoic agitation.',
      },
    },
  },
  {
    id: 'bn-q215',
    number: 215,
    tier: 'Expert',
    subfield: 'five-aggregates',
    topic: 'Upādāniyā Dhammā vs. Upādāna & Subtle View-Fixation (SN 22.121 & SN 22.81)',
    sourceAnchor: 'SN 22.121 (Upādāniya Sutta); SN 22.81 (Pālileyyaka Sutta); SĀ 57 (T 99)',
    stem: 'Synthesizing SN 22.121 (*Upādāniya Sutta*) and SN 22.81 (*Pālileyyaka Sutta* / SĀ 57), how do the Nikāyas distinguish *"things capable of being clung to"* (*upādāniyā dhammā*) from *clinging* (*upādāna*) itself—even in subtle meditative insight?',
    options: [
      'Clinging (*upādāna*) is a physical property inherent inside form and feeling, so the five aggregates must be destroyed to end clinging',
      'Any thought at all—even Right View—is identical to *upādāna* and must be replaced by blank non-thought',
      'The five aggregates are *upādāniyā dhammā* (bases liable to clinging), whereas *upādāna* is specifically desire-and-lust (*chandarāga*) toward them; further, SN 22.81 warns that even contemplating *"Form is impermanent"* can subtly perpetuate a fabricated *saṅkhāra* if grasped as a view-fixation rather than seen as conditioned and impermanent itself',
      'SN 22.121 classifies only external material wealth as *upādāniya* and exempts meditative states of consciousness',
    ],
    correctIndex: 2,
    correctExplanation:
      'SN 22.121 draws a razor-sharp analytical boundary: the five aggregates are *upādāniyā dhammā* (things prone to be clung to), while *upādāna* itself is *yo tattha chandarāgo* (the desire-and-lust directed toward them). Thus liberation never requires annihilating the aggregates; it removes *chandarāga*. Even more subtly, in SN 22.81 / SĀ 57, the Buddha traces *every* lingering attachment—even to the intellectual proposition *"I am"* or *"Form is impermanent"*—back to a conditioned *saṅkhāra* arisen from contact-born *avijjā*, demonstrating that insight itself must not be fossilized into a new identity-view.',
    teachingTakeaway:
      'SN 22.121 separates fuel-material (*upādāniya* = the 5 aggregates) from combustion (*upādāna* = *chandarāga*), while SN 22.81 prevents turning anti-clinging formulas into new *saṅkhāra*-clinging.',
    distractorAnalysis: {
      0: {
        trapName: 'Physical-Inherence Error',
        whyTempting: 'Assumes *"clinging-aggregates"* means clinging is welded inseparably into the aggregates themselves.',
        refutation: 'SN 22.82 and SN 22.121 explicitly reject equating *upādāna* with the aggregates: *upādāna* is *chandarāga*, which can be severed while the aggregates continue.',
      },
      1: {
        trapName: 'Anti-Cognitive Blankness',
        whyTempting: 'Extends SN 22.81’s warning about *saṅkhāra*-fixation into a rejection of all discernment.',
        refutation: 'SN 22.81 ends in liberating *paññā* that knows the impermanence and cessation of that very *saṅkhāra*, not blank stupor.',
      },
      3: {
        trapName: 'Internal-Exemption Fallacy',
        whyTempting: 'Limits clinging to external possessions while exempting refined mental states.',
        refutation: 'SN 22.121 lists all five aggregates—explicitly including *viññāṇa*—as *upādāniyā dhammā*.',
      },
    },
  },
  {
    id: 'bn-q216',
    number: 216,
    tier: 'Advanced',
    subfield: 'five-aggregates',
    topic: 'The Carpenter’s Adze-Handle Simile on Non-Forced Liberation (SN 22.101)',
    sourceAnchor: 'SN 22.101 (Vāsijaṭa Sutta / Nāvā Sutta)',
    stem: 'In SN 22.101 (*Vāsijaṭa Sutta*), why does the Buddha compare a monk who craves awakening (*"Oh, may my mind be liberated from the āsavas without clinging!"*) to a hen sitting on eggs or a carpenter looking at his adze-handle?',
    options: [
      'Because awakening happens purely by random luck without ethical training or meditation',
      'Because a monk must wait passively for cosmic time cycles to finish before practicing the Noble Eightfold Path',
      'Because only forest monks who use carpentry tools can understand the impermanence of the five aggregates',
      'Because liberation from clinging to the five aggregates cannot be coerced by impatient wishing, nor can one measure daily incremental depletion of the *āsavas*—just as a carpenter sees his adze-handle gradually worn down by steady work, steady cultivation of the 37 *bodhipakkhiyā dhammā* inevitably wears away the taints',
    ],
    correctIndex: 3,
    correctExplanation:
      'SN 22.101 diagnoses one of the subtlest paradoxes in spiritual praxis: turning the *wish for liberation* into restless craving (*"Why isn’t my mind free yet?"*) obstructs freedom, whereas steady neglect of practice (*anuyoga* missing) never frees the mind either. Like a hen faithfully brooding eggs (whose hatching cannot be forced by wishful thinking, yet fails without warmth) or a carpenter noticing his wooden handle has worn down over time without seeing each millimeter erode daily, steady cultivation of the *satipaṭṭhānas, iddhipādas,* and *bojjhaṅgas* naturally erodes the *āsavas* and aggregate-clinging.',
    teachingTakeaway:
      'SN 22.101 resolves the "desire-to-end-desire" paradox: substitute steady causal cultivation (the 37 *bodhipakkhiyā dhammā*) for impatient results-monitoring.',
    distractorAnalysis: {
      0: {
        trapName: 'Acausal-Luck Misreading',
        whyTempting: 'Focuses only on "you can’t force it by wishing" and ignores the causal conditions.',
        refutation: 'The Buddha explicitly insists on *bhāvanānuyoga* (commitment to developing the 37 awakening factors) as the necessary cause.',
      },
      1: {
        trapName: 'Ājīvika-Fatalism Drift',
        whyTempting: 'Echoes Makkhali Gosāla’s claim that liberation ripens automatically over aeons.',
        refutation: 'The carpenter must actually swing the adze every day; without effort (*vāyāma*), the handle never wears down and the eggs rot.',
      },
      2: {
        trapName: 'Literal-Occupation Foil',
        whyTempting: 'Reads the simile as prescribing manual labor.',
        refutation: 'The adze-handle is an analogy for the gradual exhaustion of the *āsavas* through meditative practice.',
      },
    },
  },
  {
    id: 'bn-q217',
    number: 217,
    tier: 'Expert',
    subfield: 'five-aggregates',
    topic: 'Five Seeds & Four Stations of Consciousness in the Bīja Sutta (SN 22.54 / SĀ 39)',
    sourceAnchor: 'SN 22.54 (Bīja Sutta); SĀ 39 (T 99)',
    stem: 'In SN 22.54 (*Bīja Sutta*) and SĀ 39 (T 99), how do the metaphors of the *earth element* (*pathavīdhātu*), the *water element* (*āpodhātu*), and the *five kinds of seeds* (*bījajāta*) model the interaction among the five aggregates in saṃsāric continuity?',
    options: [
      'The first four aggregates (*rūpa, vedanā, saññā, saṅkhārā*) act as the four *stations of consciousness* ("earth"), consciousness (*viññāṇa*) acts as the "seed," and delight-and-lust (*nandīrāga*) acts as the "water"—so removing *nandīrāga* prevents consciousness-seeds from sprouting into renewed becoming without invoking any enduring soul',
      'Consciousness (*viññāṇa*) is the eternal earth element upon which physical form sprouts as a temporary illusion',
      'All five aggregates are compared to dead rocks incapable of growth, proving that karma has no future fruit',
      'The water element represents *sammā-samādhi* watering the seed of an eternal self inside the heart',
    ],
    correctIndex: 0,
    correctExplanation:
      'SN 22.54 / SĀ 39 offers a strikingly precise systems model of how *saṃsāra* runs without a soul. Just as five botanical seeds (root, stem, joint, cutting, seed) require soil (*earth*) and moisture (*water*) to sprout and grow (*vuddhi, virūḷhi, vepulla*), *viññāṇa* (the seed) requires the other four aggregates (*rūpa, vedanā, saññā, saṅkhārā*) as its four stations (*catasso viññāṇaṭṭhitiyo* = earth) and *nandīrāga* (delight-and-lust = water) to proliferate. When *nandīrāga* toward the four stations dries up, *viññāṇa* becomes *appatiṭṭhita* ("unestablished") and no longer germinates future becoming (*āyatiṃ punabbhavābhinibbatti*).',
    teachingTakeaway:
      'SN 22.54 explains rebirth without an *ātman*: *viññāṇa* (seed) + the other four *khandhas* (soil) + *nandīrāga* (water) = growth; dry up *nandīrāga* and the seed never sprouts again.',
    distractorAnalysis: {
      1: {
        trapName: 'Seed–Soil Inversion',
        whyTempting: 'Makes *viññāṇa* the permanent ground ("earth") of the other aggregates.',
        refutation: 'SN 22.54 explicitly maps the *first four* aggregates to the earth element (*viññāṇaṭṭhitiyo*) and *viññāṇa* itself to the vulnerable, dependent *seed*.',
      },
      2: {
        trapName: 'Karmic-Nihilism Error',
        whyTempting: 'Inverts the organic growth metaphor into barrenness.',
        refutation: 'The entire point of the simile is explaining *how* karmic/delighted consciousness grows abundantly when watered by *nandīrāga*.',
      },
      3: {
        trapName: 'Substantial-Self-Seed Misreading',
        whyTempting: 'Projects *bīja* ("seed") as a pure *ātman* nurtured by meditation.',
        refutation: 'The "water" is explicitly *nandīrāga* (defilement/lust), and liberation means *drying out* the seed’s capacity to germinate.',
      },
    },
  },
  {
    id: 'bn-q218',
    number: 218,
    tier: 'Expert',
    subfield: 'three-marks',
    topic: 'Sovereign Control (Vasavattana) vs. Affliction in SN 22.59 (SĀ 34)',
    sourceAnchor: 'SN 22.59 (Anattalakkhaṇa Sutta); SĀ 34 (T 99)',
    stem: 'In SN 22.59 (*Anattalakkhaṇa Sutta*) and SĀ 34 (T 99), the Buddha opens his argument for *anattā* by stating: *"If form were self, it would not lead to affliction (*ābādhāya*), and one could command of form: ‘Let my form be thus; let my form not be thus.’"* Against which specific philosophical criterion is this *vasavattana* (sovereign control) premise directed?',
    options: [
      'Against the claim that humans should develop omnipotent magical powers to conquer neighboring kingdoms',
      'Against the Upaniṣadic/Brahmanical conception of *ātman* as the autonomous, blissful, self-mastering *antaryāmin* (inner controller) immune to involuntary affliction—showing that none of the five aggregates satisfies the very properties required to be an *attā*',
      'Against medical physicians who claimed bodily illness could be cured with herbs',
      'Against the view that form is impermanent, attempting to prove instead that an unseen soul controls form',
    ],
    correctIndex: 1,
    correctExplanation:
      'Philosophers occasionally misread SN 22.59’s opening argument as an absurd demand for universal omnipotence ("if you can’t reshape your body by fiat, you don’t exist!"). In its Indian historical context (e.g., *Bṛhadāraṇyaka Upaniṣad* 3.7 *antaryāmin* and *Chāndogya* 8.7 *apahatapāpmā vijaro vimṛtyuḥ*), *ātman* is by definition the sovereign, uncoerced, sorrow-free inner ruler (*vasavattī*). The Buddha takes that opponent’s own definition of *attā* and runs an empirical modus tollens: since *every* aggregate—from physical form up to consciousness—undergoes unwanted affliction (*ābādhāya saṃvattati*) and disobeys fiat control (*na ca labbhati*), *none* of the five aggregates can qualify as *attā*.',
    teachingTakeaway:
      'SN 22.59’s *vasavattana* argument is an internal *reductio* using the Brahmanical definition of *ātman* (sovereign, inviolable inner controller), followed immediately by the *anicca → dukkha → anattā* chain.',
    distractorAnalysis: {
      0: {
        trapName: 'Political-Omnipotence Caricature',
        whyTempting: 'Misses the technical Brahmanical background of *vasavattana* ("inner mastery").',
        refutation: 'The argument concerns inner autonomy over one’s own psychophysical constituents, not political conquest.',
      },
      2: {
        trapName: 'Medical-Literalist Foil',
        whyTempting: 'Reads *ābādha* ("affliction") merely as clinical pathology.',
        refutation: 'Even healthy bodies age, fatigue, and die against our wishes; *ābādha* covers all involuntary vulnerability across all five aggregates.',
      },
      3: {
        trapName: 'Hidden-Controller Inversion',
        whyTempting: 'Uses the lack of aggregate control to infer a separate soul *above* the aggregates.',
        refutation: 'The second half of SN 22.59 closes off any transcendent *attā* inside or outside the aggregates (*sabbaṃ... netaṃ mama... na meso attā*).',
      },
    },
  },
  {
    id: 'bn-q219',
    number: 219,
    tier: 'Advanced',
    subfield: 'three-marks',
    topic: 'Channa’s Terror at Non-Self Resolved via Middle Way Conditionality (SN 22.90 / SĀ 262)',
    sourceAnchor: 'SN 22.90 (Channa Sutta); SĀ 262 (T 99)',
    stem: 'In SN 22.90 (*Channa Sutta*) and SĀ 262 (T 99), the monk Channa confesses that even though he sees the five aggregates are impermanent and non-self, *"my mind does not leap forward into the cessation of all formations... agitation and clinging arise, and my mind turns back thinking: ‘Then what is my self?’"* How does Ānanda resolve Channa’s existential terror?',
    options: [
      'By assuring Channa that a quiet, blissful subtle self remains untouched beneath the five impermanent aggregates',
      'By telling Channa to stop meditating on impermanence and focus solely on external devotional rituals',
      'By recalling the Buddha’s Kaccānagotta instruction on *paṭiccasamuppāda*—showing that clinging to binary "existence" (*atthitā*) or "non-existence" (*natthitā*) fuels Channa’s panic, whereas seeing the world arise and cease strictly as conditions (*"Only dukkha arises, only dukkha ceases"*) proves nothing real is being destroyed',
      'By declaring that Channa’s terror proves he lacks the karma to awaken in this lifetime',
    ],
    correctIndex: 2,
    correctExplanation:
      'SN 22.90 / SĀ 262 exposes a classic intermediate pitfall: reciting the Three Marks intellectually while unconsciously retaining an *atthitā/natthitā* binary framework causes *anattā* to feel like terrifying self-annihilation (*"Then what becomes of my self?"*). Ānanda heals Channa not by retreating into crypto-eternalism, nor by repeating bare *anattā* formulas, but by invoking the *Kaccānagotta Sutta* (SN 12.15): observing dependent arising removes non-existence (*natthitā*), and observing dependent cessation removes existence (*atthitā*). Once Channa sees that *only conditioned dukkha* ever arose or ceases, his terror vanishes and he attains realization.',
    teachingTakeaway:
      'SN 22.90 bridges *Tilakkhaṇa* and *Paṭiccasamuppāda*: *anattā* terrifies only when paired with hidden eternalism; dependent co-arising heals the terror by showing no real self was ever there to lose.',
    distractorAnalysis: {
      0: {
        trapName: 'Pastoral Eternalism Compromise',
        whyTempting: 'Comforts existential dread by smuggling in a deep hidden self.',
        refutation: 'Ānanda refuses any comfort based on an eternal self; he administers the full *Kaccānagotta* Middle Way.',
      },
      1: {
        trapName: 'Retreat-from-Insight Error',
        whyTempting: 'Assumes contemplating *anicca/anattā* caused the problem and must be abandoned.',
        refutation: 'Ānanda deepens insight by integrating the Three Marks with *paṭiccasamuppāda* (*lokasamudaya* and *lokanirodha*).',
      },
      3: {
        trapName: 'Karmic-Disqualification Fallacy',
        whyTempting: 'Interprets psychological resistance as permanent spiritual incapacity.',
        refutation: 'Right after hearing Ānanda’s exposition of *paṭiccasamuppāda*, Channa breaks through (*dhammābhisamaya*) on the spot.',
      },
    },
  },
  {
    id: 'bn-q220',
    number: 220,
    tier: 'Expert',
    subfield: 'three-marks',
    topic: 'Why Body-Self Is Less Misleading Than Mind-Self in SN 12.61 (SĀ 289)',
    sourceAnchor: 'SN 12.61 (Assutavā Sutta); SĀ 289 (T 99)',
    stem: 'In SN 12.61 (*Assutavā Sutta*) and SĀ 289 (T 99), why does the Buddha declare that it would be better (*varaṃ*) for an uninstructed worldling to take the four-element physical *body* as self than to take the *mind* (*citta, mano, viññāṇa*) as self?',
    options: [
      'Because the physical body is genuinely permanent and reaches nibbāna after death',
      'Because the physical body belongs to *rūpa-khandha*, which is outside the Three Marks of existence',
      'Because the Buddha accepted Cārvāka physicalism and denied the existence of mental events',
      'Because the physical body visibly persists for years (even a century), making its eventual impermanence obvious, whereas *citta/mano/viññāṇa* arises as one thing and ceases as another (*aññadeva uppajjati aññaṃ nirujjhati*) day and night—faster than a monkey seizing and releasing branches—making mental-substance reification far harder to detect',
    ],
    correctIndex: 3,
    correctExplanation:
      'SN 12.61 / SĀ 289 targets one of philosophy’s deepest instincts (shared by Upaniṣadic *ātman* and Cartesian *res cogitans*): assuming the fleeting physical body is obviously mortal while the interior "mind/consciousness" must be the stable, enduring self. The Buddha flips that intuition upside down: relatively speaking, the body looks stable for decades, whereas mind-cognition flickers incessantly—arising as one event and ceasing as another (*aññadeva uppajjati aññaṃ nirujjhati*) like a forest monkey grabbing one branch and letting go to grab another. Therefore, mistaking mind for *attā* is even more deluded than mistaking the body for *attā*.',
    teachingTakeaway:
      'SN 12.61 inverts Cartesian dualism: the mind is *more* visibly momentary than the body, so taking consciousness as an enduring self is a deeper illusion than identifying with flesh.',
    distractorAnalysis: {
      0: {
        trapName: 'Relative-vs.-Absolute Confusion',
        whyTempting: 'Reads *"stands for ten, twenty, a hundred years"* as affirming bodily permanence.',
        refutation: 'SN 12.61 states *"even longer"* is still finite and subject to decay (*khayadhammā*), contrasting *comparative* duration with mental momentariness.',
      },
      1: {
        trapName: 'Rūpa-Exemption Fallacy',
        whyTempting: 'Supposes *rūpa* escapes *anicca/anattā*.',
        refutation: 'SN 12.61 teaches disenchantment (*nibbidā*) toward *both* body and mind; both are impermanent and non-self.',
      },
      2: {
        trapName: 'Materialist Misattribution',
        whyTempting: 'Mistakes prioritizing bodily transparency for denying mental phenomena.',
        refutation: 'The Buddha explicitly describes *citta/mano/viññāṇa* in vivid phenomenological detail and prescribes *paṭiccasamuppāda* contemplation of mind.',
      },
    },
  },
  {
    id: 'bn-q221',
    number: 221,
    tier: 'Advanced',
    subfield: 'three-marks',
    topic: 'Epistemic Dependency of Non-Self Perception on Impermanence (AN 6.102–104)',
    sourceAnchor: 'AN 6.102–104 (Aniccānupassī / Anodhi / Anattasaññā Suttas)',
    stem: 'In AN 6.102–104, how do the contemplations of impermanence (*aniccasaññā*), suffering (*dukkhasaññā*), and non-self (*anattasaññā*) relate operationally within meditative insight?',
    options: [
      'Perception of impermanence (*aniccasaññā*) establishes the condition for perception of *dukkha* in all formations, which in turn directly stabilizes perception of *non-self* (*"aniccasaññino hi anattasaññā saṇṭhāti"*), culminating in relinquishing all conceiving (*mānasa*) and realizing nibbāna',
      'One must suppress perception of impermanence completely before beginning contemplation of non-self',
      'AN 6.104 limits *aniccasaññā* exclusively to external rocks and trees, never applying it to meditative states',
      'Perception of non-self precedes perception of impermanence and teaches that impermanent things belong to a hidden self',
    ],
    correctIndex: 0,
    correctExplanation:
      'AN 6.102–104 spells out the cognitive mechanics of the Three Marks in meditation: seeing unconditioned instability (*anicca*) undermines the illusion of secure refuge (*dukkhasaññā*), and seeing everything conditioned as unstable and unreliable strips away the intuitive foothold of ownership (*"aniccasaññino... anattasaññā saṇṭhāti"* — *"in one who perceives impermanence, the perception of non-self becomes firmly established"*). Once *anattasaññā* takes root, egoic pride (*asmimāna*) collapses in this very life (*diṭṭheva dhamme nibbānaṃ*).',
    teachingTakeaway:
      'In the Nikāyas, *anicca* is the contemplative doorway: deeply perceiving impermanence is what naturally locks *anattā* into place without forced intellectual denial.',
    distractorAnalysis: {
      1: {
        trapName: 'Sequential-Replacement Error',
        whyTempting: 'Treats meditation themes as mutually exclusive stages where the earlier perception must be dropped.',
        refutation: 'AN 6.104 treats *aniccasaññā* as the ongoing *support* that keeps *anattasaññā* steady.',
      },
      2: {
        trapName: 'External-Only Impermanence',
        whyTempting: 'Applies *anicca* to material objects while exempting inner awareness.',
        refutation: 'AN 6.102 explicitly includes *sabbe saṅkhārā* (all conditioned formations, internal and external).',
      },
      3: {
        trapName: 'Inverted-Foundation Fallacy',
        whyTempting: 'Reverses the canonical pedagogical progression.',
        refutation: 'Across SN 22.59 and AN 6.104, *anicca* consistently grounds *dukkha* and *anattā*, never the reverse.',
      },
    },
  },
  {
    id: 'bn-q222',
    number: 222,
    tier: 'Expert',
    subfield: 'three-marks',
    topic: 'Mountain River & Cow-Dung Similes on Zero Permanent Essence (SN 22.93 & SN 22.96)',
    sourceAnchor: 'SN 22.93 (Nadī Sutta); SN 22.96 (Gomayapiṇḍa Sutta)',
    stem: 'How do the *mountain river* (*nadī pabbateyyā*) simile in SN 22.93 and the *lump of cow-dung* (*gomayapiṇḍa*) dialogue in SN 22.96 reinforce the universal scope of *anicca* and *dukkha* against attempts to salvage even a minuscule permanent essence?',
    options: [
      'They teach that while gross bodily matter flows away like a river, a grain-sized permanent soul survives at the bottom of consciousness',
      'SN 22.93 compares clinging to any aggregate—however subtle—to a drowning person grabbing brittle riverbank grass (*kāsa/kusa*) that snaps under his weight, while SN 22.96 denies that there exists even a *tiny clump* (*appamattakopi attabhāvapaṭilābho*) of acquired existence that is permanent, stable, and eternal',
      'SN 22.96 argues that only physical animal bodies lack permanence, whereas celestial *deva* existence is permanent',
      'Both suttas advise practitioners to withdraw from rivers and rural villages in order to attain permanent physical health',
    ],
    correctIndex: 1,
    correctExplanation:
      'In SN 22.93 (*Nadī Sutta*), the uninstructed person swept downstream in a raging mountain torrent grasps overhanging *kāsa* grass, reeds, and shrubs—every handhold tears out by the roots and pulls him further into ruin (*anayabyasana*). Likewise, seeking safety inside *any* of the five aggregates fails because each aggregate itself is swept along in the torrent of impermanence. In SN 22.96 (*Gomayapiṇḍa Sutta*), holding up a tiny pinch of cow-dung, the Buddha denies that *even that minuscule* an individualized existence (*attabhāvapaṭilābha*) in any realm—human, *deva*, or his own past royal births—is permanent or non-subject to change.',
    teachingTakeaway:
      'SN 22.93 and 22.96 eliminate "micro-essentialism": there is no safe riverbank grass inside the five aggregates and not even a pinch of existence immune to *anicca*.',
    distractorAnalysis: {
      0: {
        trapName: 'Micro-Soul Salvage',
        whyTempting: 'Shrinks the *ātman* down to a tiny point to evade macro-level impermanence.',
        refutation: 'SN 22.96 explicitly uses a microscopic pinch of matter to deny *even the smallest* permanent *attabhāva*.',
      },
      2: {
        trapName: 'Celestial-Permanence Illusion',
        whyTempting: 'Assumes long-lived *deva* rebirths escape *anicca*.',
        refutation: 'SN 22.96 specifically cites the Buddha’s own magnificent past life as a wheel-turning monarch (*mahāsudassana*)—and even heavenly realms—as utterly impermanent.',
      },
      3: {
        trapName: 'Literal-Geography Distractor',
        whyTempting: 'Confuses rhetorical imagery with ascetic rules.',
        refutation: 'The river and cow-dung are pedagogical similes for *saṃsāric* transience across all realms of becoming.',
      },
    },
  },
  {
    id: 'bn-q223',
    number: 223,
    tier: 'Advanced',
    subfield: 'three-marks',
    topic: 'Meditative Attainments Exposed as Saṅkhata in the Pañcattaya Sutta (MN 102)',
    sourceAnchor: 'MN 102 (Pañcattaya Sutta)',
    stem: 'In MN 102 (*Pañcattaya Sutta*), how does the Buddha critique ascetic theories claiming to have realized "ultimate peace (*paramadiṭṭhadhammanibbāna*)" or an "indestructible unified self" inside advanced meditative absorptions (such as the sphere of neither-perception-nor-non-perception)?',
    options: [
      'He accepts that the eighth meditative attainment (*nevasaññānāsaññāyatana*) is already final unconditioned nibbāna',
      'He rejects meditative concentration altogether as a Brahminical delusion incompatible with liberation',
      'He exposes every such attainment as *saṅkhata* (constructed/conditioned) and *oḷārika* (gross/fabricated) relative to complete cessation, observing that whoever grasps that peaceful state is still clinging to conditioned fabrication (*upādāna*) and has not transcended *anicca* and *dukkha*',
      'He contends that meditative absorptions are permanent (*nicca*) only when practiced without breathing',
    ],
    correctIndex: 2,
    correctExplanation:
      'MN 102 (*Pañcattaya Sutta*) is a masterclass in applying the Three Marks to *high meditative states*. Rival contemplatives mistook deep meditative stillness—even *ākiñcaññāyatana* ("nothingness") and *nevasaññānāsaññāyatana* ("neither-perception-nor-non-perception")—for an eternal self or ultimate nibbāna. The Buddha does not deny their experiential peace; he diagnoses *how they arise*: *"That too is fabricated, gross (*oḷārika*); there is cessation of fabrications (*saṅkhārānaṃ nirodho*)—knowing that, seeing the escape beyond it, the Tathāgata has gone beyond!"* Even subtle non-dual absorption remains *saṅkhata*, hence *anicca* and not *nibbāna*.',
    teachingTakeaway:
      'MN 102 guards against spiritual bypassing: any meditative state you enter and exit—however sublime—is *saṅkhata* (fabricated) and therefore falls under *sabbe saṅkhārā aniccā*.',
    distractorAnalysis: {
      0: {
        trapName: 'Summit-Absorption Equivocation',
        whyTempting: 'Assumes the highest formless jhāna must equal final awakening.',
        refutation: 'MN 26 and MN 102 explicitly show Gotama rejecting *ākiñcaññāyatana* and *nevasaññānāsaññāyatana* as falling short of *nibbāna*.',
      },
      1: {
        trapName: 'Anti-Samādhi Overreaction',
        whyTempting: 'Infers from critiquing meditative clinging that meditation itself is useless.',
        refutation: 'The Buddha praises jhāna as a vital tool while insisting it be seen as conditioned (*saṅkhata*) rather than absolutized.',
      },
      3: {
        trapName: 'Breathless-Permanence Myth',
        whyTempting: 'Conflates physical stillness with unconditioned permanence.',
        refutation: 'MN 102 declares *all* constructed meditative attainments (*saṅkhata*) inferior to cessation of formations (*saṅkhāranirodha*).',
      },
    },
  },
  {
    id: 'bn-q224',
    number: 224,
    tier: 'Expert',
    subfield: 'three-marks',
    topic: 'Layered Eradication of the Four Vipallāsas Across Awakening Stages (AN 4.49)',
    sourceAnchor: 'AN 4.49 (Vipallāsa Sutta)',
    stem: 'In AN 4.49 (*Vipallāsa Sutta*), the four cognitive inversions (taking the impermanent as permanent, *dukkha* as pleasurable, non-self as self, and the foul as attractive) manifest across three strata: *perception* (*saññā*), *thought/mind* (*citta*), and *view* (*diṭṭhi*). What is the decisive soteriological consequence of distinguishing *diṭṭhi-vipallāsa* from *saññā-* and *citta-vipallāsa*?',
    options: [
      'A stream-enterer (*sotāpanna*) immediately abandons all twelve forms of *vipallāsa* at once, leaving zero sensual desire or anger',
      'Explicit doctrinal *view-perversion* (*diṭṭhi-vipallāsa*) requires philosophical study alone, whereas *saññā-vipallāsa* cannot be overcome even by arahants',
      'Perception (*saññā*) is always truthful, whereas only explicit philosophical views (*diṭṭhi*) distort reality',
      'Even after a stream-enterer destroys explicit *diṭṭhi-vipallāsa* (abandoning *sakkāyadiṭṭhi* / self-doctrine), pre-reflective *saññā-* and *citta-vipallāsas* (habitual impulses of attraction, fear, and *"I am"*) persist until higher paths (*anāgāmī* / *arahant*) purify perception and mind completely',
    ],
    correctIndex: 3,
    correctExplanation:
      'AN 4.49 maps why intellectual conversion is insufficient for liberation. At stream-entry (*sotāpatti*), *diṭṭhi-vipallāsa* (holding explicit theoretical views that conditioned things are permanent, purely blissful, or a self) is severed cleanly with the destruction of *sakkāyadiṭṭhi*. Yet reflexive perceptual habits (*saññā-vipallāsa*) and affective cognitive reactions (*citta-vipallāsa*)—such as reacting to the *asubha* body with lust or reacting to *anattā* aggregates with subtle conceit (*asmīti*)—continue until non-returning and arahantship extinguish *rāga, paṭigha,* and *avijjā* completely.',
    teachingTakeaway:
      'AN 4.49 explains the gap between "knowing *anattā* conceptually" (*diṭṭhi* corrected) and "experiencing *anattā* instinctively" (*saññā* and *citta* transformed).',
    distractorAnalysis: {
      0: {
        trapName: 'Single-Shot Perfectionism',
        whyTempting: 'Assumes seeing the Four Truths at stream-entry eliminates all residual perceptual bias immediately.',
        refutation: 'Canonically, stream-enterers still retain sensual lust and aversion (*kāmarāga, byāpāda*)—proving *saññā/citta-vipallāsa* remain partially intact until *anāgāmī/arahant*.',
      },
      1: {
        trapName: 'Incorrigible-Perception Despair',
        whyTempting: 'Treats hardwired perceptual illusions as biologically unalterable.',
        refutation: 'AN 4.49 explicitly portrays the Noble Ones (*ariyā*) as abandoning *all three* (*saññā, citta, diṭṭhi*) perversions.',
      },
      2: {
        trapName: 'Naive-Perception Empiricism',
        whyTempting: 'Assumes raw perception is neutral and distortion enters only with explicit theories.',
        refutation: 'AN 4.49 diagnoses distortion already inside pre-reflective *saññā* and *citta* prior to articulated *diṭṭhi*.',
      },
    },
  },
  {
    id: 'bn-q225',
    number: 225,
    tier: 'Advanced',
    subfield: 'three-marks',
    topic: 'Temporal Arising-and-Passing Reductio Across Thirty-Six Factors (MN 148 / SĀ 304)',
    sourceAnchor: 'MN 148 (Chachakka Sutta); SĀ 304 (T 99)',
    stem: 'In MN 148 (*Chachakka Sutta*) and its parallel SĀ 304 (T 99), how does the Buddha refute the thesis *"Eye-consciousness is self"* (and symmetrically *"Eye / Forms / Contact / Feeling / Craving is self"*) without invoking the intermediate step of *dukkha*?',
    options: [
      'By demonstrating directly that arising and passing away (*uppādavayā paññāyanti*) are observed in each factor: if X were *attā*, then *"my self arises and passes away"* would follow—an immediate logical contradiction of an immutable self',
      'By appealing to an unseen seventh sense organ that overrides eye-consciousness',
      'By conceding that eye-consciousness is self during waking life while denying it during dreamless sleep',
      'By declaring that visual objects exist only inside mind-consciousness and therefore cannot affect the self',
    ],
    correctIndex: 0,
    correctExplanation:
      'MN 148 / SĀ 304 executes a sleek, airtight two-premise *reductio* across all six sextets (36 factors): (1) *Attā* by definition cannot undergo arising and passing away (*uppādavaya*); (2) for every sensory factor—eye, sights, eye-consciousness, eye-contact, feeling, and craving—its arising and passing away are directly manifest (*uppādavayā paññāyanti*). Therefore, *"The eye is self"* entails the absurd corollary *"My self arises and passes away"* (*uppajjati ca me attā veti cāti*). Notice how *anicca* alone suffices to refute *attā* without requiring the *dukkha* bridge.',
    teachingTakeaway:
      'MN 148 shows the logical sharpness of the Three Marks: observable *uppādavaya* (arising and vanishing) directly contradicts the very grammar of an enduring *attā*.',
    distractorAnalysis: {
      1: {
        trapName: 'Seventh-Sense Invention',
        whyTempting: 'Searches for a transcendental observer behind the six senses.',
        refutation: 'MN 148 applies the exact same *uppādavaya* refutation to the sixth sense (*mano*, mind-objects, mind-consciousness, contact, feeling, craving) as well!',
      },
      2: {
        trapName: 'Upaniṣadic-Sleep Retreat',
        whyTempting: 'Echoes *Māṇḍūkya Upaniṣad* analyses of waking vs. deep sleep.',
        refutation: 'MN 148 makes no exception for any state; whenever sensory consciousness arises, its *uppādavaya* refutes selfhood.',
      },
      3: {
        trapName: 'Subjective-Idealism Import',
        whyTempting: 'Assumes external forms are mental projections.',
        refutation: 'MN 148 treats internal sense-bases and external objects symmetrically as dependently co-arising conditions of contact.',
      },
    },
  },
  {
    id: 'bn-q226',
    number: 226,
    tier: 'Expert',
    subfield: 'dependent-co-arising',
    topic: 'Paṭiccasamuppāda vs. Paṭiccasamuppannā Dhammā in SN 12.20 (SĀ 296)',
    sourceAnchor: 'SN 12.20 (Paccaya Sutta); SĀ 296 (T 99)',
    stem: 'In SN 12.20 (*Paccaya Sutta*) and SĀ 296 (T 99), what critical conceptual distinction does the Buddha draw between *paṭiccasamuppāda* ("dependent co-arising") and *paṭiccasamuppannā dhammā* ("dependently arisen phenomena")?',
    options: [
      '*Paṭiccasamuppāda* refers exclusively to physical astronomy, while *paṭiccasamuppannā dhammā* refers exclusively to monks’ vows',
      '*Paṭiccasamuppāda* is the invariant causal lawfulness (*ṭhitā va sā dhātu dhammaṭṭhitatā dhammaniyāmatā idappaccayatā* — true whether Tathāgatas arise or not), whereas *paṭiccasamuppannā dhammā* are the twelve concrete phenomena themselves, each explicitly characterized as impermanent, conditioned, and subject to exhaustion and cessation',
      'Both terms mean identical eternal substances that neither arise nor pass away',
      '*Paṭiccasamuppannā dhammā* are unconditioned (*asaṅkhata*), whereas *paṭiccasamuppāda* is merely a temporary mental projection',
    ],
    correctIndex: 1,
    correctExplanation:
      'SN 12.20 / SĀ 296 prevents two opposite confusions at once. First, it establishes the *objectivity* of conditional lawfulness (*paṭiccasamuppāda*): whether Buddhas appear or not, *"that element stands—stability of Dhamma, regularity of Dhamma, specific conditionality"* (*tathatā, avitathatā, anaññathatā, idappaccayatā*). Second, it refuses to turn the items governed by that law into permanent metaphysical entities: each link—from *avijjā* down to *jarāmaraṇa*—is a *paṭiccasamuppanna dhamma*: impermanent (*anicca*), conditioned (*saṅkhata*), dependently arisen (*paṭiccasamuppanna*), subject to destruction, vanishing, fading away, and cessation (*khaya-, vaya-, virāga-, nirodha-dhamma*).',
    teachingTakeaway:
      'SN 12.20 separates the *invariant conditional pattern* (which always holds) from the *conditioned events* (which always arise and cease).',
    distractorAnalysis: {
      0: {
        trapName: 'Cosmological-Monastic Split',
        whyTempting: 'Invents an artificial nature-vs.-ethics divide.',
        refutation: 'SN 12.20 explicitly applies both terms to the twelve soteriological links from *avijjā* to *jarāmaraṇa*.',
      },
      2: {
        trapName: 'Eternalist Collapse',
        whyTempting: 'Mistakes *"stability of Dhamma"* (*dhammaṭṭhitatā*) for permanence of the twelve links.',
        refutation: 'SN 12.20 immediately calls every link *anicca, khayadhamma, vayadhamma* ("impermanent, subject to exhaustion and vanishing").',
      },
      3: {
        trapName: 'Subjectivist Inversion',
        whyTempting: 'Reverses the terms and denies the objectivity of conditional lawfulness.',
        refutation: 'Only *nibbāna* is *asaṅkhata*; *paṭiccasamuppannā dhammā* are explicitly *saṅkhata*, and *paṭiccasamuppāda* holds regardless of observers.',
      },
    },
  },
  {
    id: 'bn-q227',
    number: 227,
    tier: 'Advanced',
    subfield: 'dependent-co-arising',
    topic: 'Nine Links, Mutual Loops & Social Conflict in the Mahānidāna Sutta (DN 15 / DĀ 13 / MĀ 97)',
    sourceAnchor: 'DN 15 (Mahānidāna Sutta); DĀ 13 (T 1); MĀ 97 (T 26)',
    stem: 'Comparing DN 15 (*Mahānidāna Sutta*) and its Chinese parallels DĀ 13 (T 1) and MĀ 97 (T 26) against the standard twelve-link formula of SN 12.1, what do DN 15’s structural variations reveal about early Buddhist *paṭiccasamuppāda*?',
    options: [
      'That the Buddha forgot three links in DN 15, forcing later Sri Lankan editors to invent *avijjā, saṅkhārā,* and *saḷāyatana*',
      'That *paṭiccasamuppāda* applies exclusively to international warfare and never to rebirth or embryology',
      'That *paṭiccasamuppāda* is a flexible, multi-scale analytical tool—here omitting *avijjā/saṅkhārā/saḷāyatana*, locking *viññāṇa* and *nāmarūpa* into mutual co-conditioning (*aññamaññapaccaya*), and branching from *taṇhā* into a nine-step sociological cascade of greed, hoarding, quarrels, and violence',
      'That *nāmarūpa* is an uncaused primary substance that produces *viññāṇa* without any reciprocal dependence',
    ],
    correctIndex: 2,
    correctExplanation:
      'DN 15 / DĀ 13 / MĀ 97 decisively refutes the assumption that early Buddhist dependent co-arising was a frozen, single-track dogma. First, it stops at *viññāṇa ↔ nāmarūpa* in reciprocal interdependence (*"Should consciousness not descend into the mother’s womb... or cease in a child, could nāmarūpa grow?"* and *"Should consciousness find no foothold in nāmarūpa, could birth/aging/death arise?"*). Second, from *taṇhā* (craving), it splits into an acute social-conflict branch: *taṇhā → pariyesanā* (seeking) → *lābha* (gain) → *vinicchaya* (valuation) → *chandarāga* → *ajjhosāna* (attachment) → *pariggaha* (possessiveness) → *macchariya* (stinginess) → *ārakkha* (guarding) → sticks, swords, quarrels, lying, and violence.',
    teachingTakeaway:
      'DN 15 proves *paṭiccasamuppāda* is simultaneously embryological-psychological (*viññāṇa ↔ nāmarūpa*) and socio-political (*taṇhā → hoarding → violence*).',
    distractorAnalysis: {
      0: {
        trapName: 'Textual-Amnesia Hypothesis',
        whyTempting: 'Assumes any non-twelve-link sequence must reflect textual corruption or omission.',
        refutation: 'Independent Pāli (DN 15), Dharmaguptaka (DĀ 13), and Sarvāstivāda (MĀ 97) recensions all preserve variants of this condensed mutual-loop framework alongside 12-link texts.',
      },
      1: {
        trapName: 'Sociological-Only Reduction',
        whyTempting: 'Focuses solely on the *taṇhā → weapons* cascade and misses the womb/rebirth loop.',
        refutation: 'DN 15 explicitly frames *viññāṇa ↔ nāmarūpa* via entry into the mother’s womb (*mātukucchi*).',
      },
      3: {
        trapName: 'One-Way Physicalism',
        whyTempting: 'Reads *nāmarūpa → viññāṇa* as one-directional materialism.',
        refutation: 'DN 15 explicitly insists on *both* directions: *nāmarūpa* depends on *viññāṇa* and *viññāṇa* depends on *nāmarūpa*.',
      },
    },
  },
  {
    id: 'bn-q228',
    number: 228,
    tier: 'Expert',
    subfield: 'dependent-co-arising',
    topic: 'Rejecting Agent-Predicate Questions in the Moḷiyaphagguna Sutta (SN 12.12 / SĀ 372)',
    sourceAnchor: 'SN 12.12 (Moḷiyaphagguna Sutta); SĀ 372 (T 99)',
    stem: 'In SN 12.12 (*Moḷiyaphagguna Sutta*) and SĀ 372 (T 99), when the monk Phagguna asks *"Who feeds on consciousness-nutriment?"*, *"Who contacts?"*, *"Who feels?"*, *"Who craves?"*, and *"Who clings?"*, why does the Buddha reply *"Not a valid question"* (*no kallo pañho*)?',
    options: [
      'Because the Buddha did not know which of the five aggregates experienced contact',
      'Because asking *"Who?"* covertly imports an agent (*kāraka / attā*) standing behind the verb, so the Buddha reframes every query from *"Who X’s?"* into condition-based grammar (*"Conditioned by what does X arise?"*)',
      'Because Phagguna asked the question aloud during the monastic silence period',
      'Because consciousness-nutriment feeds only animals and never human monks',
    ],
    correctIndex: 1,
    correctExplanation:
      'SN 12.12 / SĀ 372 exemplifies linguistic therapy in the early canon. Phagguna’s grammar (*ko nu kho āhāreti? ko phusati? ko vediyati?*) smuggles in an implicit substantial subject (*"Who?"*) beneath experiential processes—guaranteeing that any direct answer ("the self" or "nobody") falls into eternalism or annihilationism. The Buddha therefore rejects the presupposition (*no kallo pañho: "I do not say ‘one contacts’"*), translating every *"Who?"* into *"Conditioned by what?"* (*kimpaccayā*): conditioned by the six sense bases, contact; conditioned by contact, feeling; conditioned by feeling, craving; conditioned by craving, clinging.',
    teachingTakeaway:
      'SN 12.12 replaces subject-agent syntax (*"Who feels?"*) with dependent-condition syntax (*"With contact as condition, feeling"*).',
    distractorAnalysis: {
      0: {
        trapName: 'Agnostic-Ignorance Misreading',
        whyTempting: 'Assumes refusing to answer *"Who?"* indicates missing knowledge.',
        refutation: 'The Buddha immediately supplies the exact causal answer (*saḷāyatanapaccayā phasso*, etc.) once the hidden agent is stripped out.',
      },
      2: {
        trapName: 'Etiquette-Infraction Foil',
        whyTempting: 'Treats *no kallo pañho* as a breach of monastic politeness.',
        refutation: '*No kallo pañho* ("not a proper/well-formed question") is a technical epistemological critique of the question’s false presupposition.',
      },
      3: {
        trapName: 'Cosmological-Scope Foil',
        whyTempting: 'Misinterprets *viññāṇāhāra* as belonging to lower realms.',
        refutation: 'The four nutriments sustain all beings who have come to be or are seeking rebirth, including humans.',
      },
    },
  },
  {
    id: 'bn-q229',
    number: 229,
    tier: 'Advanced',
    subfield: 'dependent-co-arising',
    topic: 'Middle Way Between Monism and Radical Pluralism in SN 12.48',
    sourceAnchor: 'SN 12.48 (Lokāyatika Sutta)',
    stem: 'In SN 12.48 (*Lokāyatika Sutta*), a brahmin cosmologist asks whether *"all is one"* (*sabbaṃ ekattaṃ*) or *"all is a plurality"* (*sabbaṃ puthuttaṃ*). Why does the Buddha reject both extremes and teach *paṭiccasamuppāda* instead?',
    options: [
      'Because asserting *"all is one"* collapses distinct causal conditions and moral distinctions into monistic identity (*sabbaṃ ekattaṃ*), while asserting *"all is radical plurality"* severs causal interdependence into disconnected, unconditioned atoms (*sabbaṃ puthuttaṃ*)—and both are speculative extremes transcended by dependent co-arising',
      'Because the Buddha taught that *"all is one"* is true in meditation while *"all is a plurality"* is true in daily life',
      'Because *paṭiccasamuppāda* affirms a third cosmological substance that mixes unity and plurality in equal fractions',
      'Because the Buddha refused to talk with brahmin cosmologists about existence or unity',
    ],
    correctIndex: 0,
    correctExplanation:
      'SN 12.48 extends the Middle Way of *paṭiccasamuppāda* from temporal persistence (*atthitā/natthitā*, SN 12.15) to mereological/ontological metaphysics: *ekatta* (monistic oneness, e.g., Upaniṣadic cosmic identity) vs. *puthutta* (radical disconnected plurality, e.g., Ajita Kesakambali’s or Pakudha Kaccāyana’s discrete uncombinable elements). Notice the Buddha’s systematic hierarchy of errors in SN 12.48: *"All exists"* (*sabbaṃ atthi*) is the oldest cosmology, *"all does not exist"* (*sabbaṃ natthi*) is the second, *"all is a unity"* (*sabbaṃ ekattaṃ*) is the third, and *"all is a plurality"* (*sabbaṃ puthuttaṃ*) is the fourth—all four bypassed by teaching the Dhamma by the middle (*majjhena*) via the twelve links.',
    teachingTakeaway:
      'SN 12.48 maps four ontological extremes—existence, non-existence, monism (*ekatta*), and atomistic plurality (*puthutta*)—showing *paṭiccasamuppāda* avoids all four.',
    distractorAnalysis: {
      1: {
        trapName: 'Two-Truths Hybrid Compromise',
        whyTempting: 'Tries to keep both extremes by assigning them to meditative vs. conventional realms.',
        refutation: 'SN 12.48 explicitly instructs the brahmin to set *both* *ekatta* and *puthutta* aside (*ete ubho ante anupagamma*).',
      },
      2: {
        trapName: 'Jain-Anekānta Conflation',
        whyTempting: 'Mistakes the Buddhist Middle Way for a synthesis combining unity and plurality.',
        refutation: 'The Buddha does not fuse *ekatta* + *puthutta*; he replaces substance-categories altogether with conditional co-arising.',
      },
      3: {
        trapName: 'Dialogue-Refusal Foil',
        whyTempting: 'Confuses rejecting speculative extremes with refusing conversation.',
        refutation: 'The Buddha engages the *Lokāyatika* brahmin directly and converts him into a lay follower (*upāsaka*).',
      },
    },
  },
  {
    id: 'bn-q230',
    number: 230,
    tier: 'Expert',
    subfield: 'dependent-co-arising',
    topic: 'Intending, Planning & Latent Tendencies in the Cetanā Suttas (SN 12.38–40 / SĀ 359)',
    sourceAnchor: 'SN 12.38–40 (Cetanā Suttas); SĀ 359 (T 99)',
    stem: 'In SN 12.38 (*Cetanā Sutta*) and SĀ 359 (T 99), the Buddha analyzes three levels of mental conditioning: what one *intends* (*ceteti*), what one *plans/contrives* (*pakappeti*), and what one *harbors as a latent tendency* (*anuseti*). Why is the third factor (*anuseti*) decisive for saṃsāric continuity?',
    options: [
      'Because latent tendencies (*anusaya*) operate only after physical death and have zero effect during present awareness',
      'Because even if a being neither actively *intends* (*na ceteti*) nor *plans* (*na pakappeti*), as long as a latent tendency (*anuseti*) remains underlying, that *anusaya* acts as an object-support (*ārammaṇa*) for the stationing of consciousness (*viññāṇassa ṭhitiyā*) and renewed becoming',
      'Because *ceteti* refers exclusively to bodily movement while *pakappeti* refers to *nibbāna*',
      'Because once a practitioner stops planning (*na pakappeti*) for five minutes, all *anusayas* are automatically uprooted',
    ],
    correctIndex: 1,
    correctExplanation:
      'SN 12.38–40 / SĀ 359 demonstrates an astonishing psychological depth often missed by naive voluntarism ("just stop thinking or deciding!"). The Buddha explicitly traces *four* permutations: even when active volition (*ceteti*) and conceptual planning (*pakappeti*) cease momentarily (for instance in deep stillness, infant states, or passive distraction), if *anuseti* (latent bias/tendency) persists beneath the surface, it still serves as an *ārammaṇa* (landing-support) where consciousness settles (*viññāṇe patiṭṭhite virūḷhe*) and drives future becoming (*āyatiṃ punabbhavābhinibbatti*). Only when *all three*—intending, planning, and underlying tendency—cease does renewed becoming stop.',
    teachingTakeaway:
      'SN 12.38 explains why superficial mental quietism isn’t awakening: *anusaya* (subconscious latent tendency) keeps the *viññāṇa*-cycle anchored even when conscious *cetanā* and *pakappanā* pause.',
    distractorAnalysis: {
      0: {
        trapName: 'Post-Mortem-Only Deferral',
        whyTempting: 'Ignores the present-moment role of *anusaya* in stabilizing consciousness.',
        refutation: 'SN 12.38 tracks how *anusaya* immediately functions as an *ārammaṇa* for consciousness *now*, producing future *nāmarūpa* and *punabbhava*.',
      },
      2: {
        trapName: 'Term-Mismapping Foil',
        whyTempting: 'Distorts basic Pāli terminology.',
        refutation: '*Ceteti* is mental intention/volition, and *pakappeti* is conceptual fabrication/planning—neither means *nibbāna*.',
      },
      3: {
        trapName: 'Temporary-Suppression Fallacy',
        whyTempting: 'Assumes pausing discursive planning uproots latent defilements.',
        refutation: 'SN 12.38 explicitly warns that *no ceteti, no pakappeti, atha ce anuseti* still keeps the cycle alive!',
      },
    },
  },
  {
    id: 'bn-q231',
    number: 231,
    tier: 'Advanced',
    subfield: 'dependent-co-arising',
    topic: 'Sunbeam & Painter’s Dye Similes for Unestablished Consciousness (SN 12.64 / SĀ 374)',
    sourceAnchor: 'SN 12.64 (Atthirāga Sutta); SĀ 374 (T 99)',
    stem: 'In SN 12.64 (*Atthirāga Sutta*) and SĀ 374 (T 99), the Buddha uses two similes—an artist’s lacquer/dye painting figures on a smooth panel, and a sunbeam entering an eastern window of a peaked house—to illustrate *appatiṭṭhita viññāṇa* ("unestablished consciousness"). What does the sunbeam simile specifically signify?',
    options: [
      'That the mind of an arahant merges into the physical sun at the end of life',
      'That consciousness acts like paint creating permanent eternal souls on a wooden canvas',
      'That just as a sunbeam entering a window lands on the western wall—but if that wall, the earth, and the waters below were removed, the light-beam would remain *unestablished* (*appatiṭṭhita*)—when *rāga, nandī,* and *taṇhā* toward the four nutriments cease, consciousness finds no landing-platform to sprout into renewed becoming',
      'That consciousness disappears into total unconsciousness the moment a monk enters the first jhāna',
    ],
    correctIndex: 2,
    correctExplanation:
      'In SN 12.64 / SĀ 374, lust, delight, and craving (*rāga, nandī, taṇhā*) toward any of the four nutriments (*kabaḷīkārāhāra, phassāhāra, manosañcetanāhāra, viññāṇāhāra*) act like the western wall, earth, and water upon which a sunbeam (*pabhā/ābhā*) lands and becomes *established* (*patiṭṭhitā*). When craving for the four nutriments is abandoned, there is no landing-surface (*ārammaṇa*) for rebirth-producing consciousness; consciousness becomes *appatiṭṭhita* ("unestablished, unstationed")—neither annihilated like a cut-down entity nor re-planted into future *nāmarūpa*.',
    teachingTakeaway:
      'The sunbeam of SN 12.64 explains *appatiṭṭhita viññāṇa* without eternalism: removing the "wall" of craving removes *landing and germination* (*nāmarūpassa avakkanti*), not an eternal cosmic soul.',
    distractorAnalysis: {
      0: {
        trapName: 'Solar-Pantheism Literalism',
        whyTempting: 'Takes the sunbeam simile as literal cosmic absorption.',
        refutation: 'The sunbeam illustrates the *absence of an object-support* (*ārammaṇa*) for rebirth-consciousness, not merging into sunlight.',
      },
      1: {
        trapName: 'Reversed-Painter Analogy',
        whyTempting: 'Confuses the artist’s painting (conditioned karmic fabrication) with eternity.',
        refutation: 'Both similes contrast conditioned landing (*patiṭṭhita*) under *rāga* with liberation when the support is removed.',
      },
      3: {
        trapName: 'Jhānic-Blackout Error',
        whyTempting: 'Equates *appatiṭṭhita* with blank unconsciousness during jhāna.',
        refutation: 'A living arahant has *appatiṭṭhita* freedom from *rāga/taṇhā* toward nutriments while remaining lucid and fully aware.',
      },
    },
  },
  {
    id: 'bn-q232',
    number: 232,
    tier: 'Expert',
    subfield: 'dependent-co-arising',
    topic: 'Transcendental Spiral Upanisā Conditioning in SN 12.23',
    sourceAnchor: 'SN 12.23 (Upanisā Sutta)',
    stem: 'In SN 12.23 (*Upanisā Sutta*), the Buddha traces the twelve links down to *jāti → jarāmaraṇa → dukkha*, and then—instead of stopping—continues: *"With dukkha as proximate cause (*upanisā*), faith (*saddhā*); with faith, gladness (*pāmojja*)... concentration (*samādhi*) → knowledge and vision of things as they are (*yathābhūtañāṇadassana*) → disenchantment (*nibbidā*) → dispassion (*virāga*) → liberation (*vimutti*) → knowledge of the destruction of the taints (*āsavakkhaye ñāṇa*)."* Why is this extension philosophically vital?',
    options: [
      'It proves that *dukkha* automatically forces every suffering person into awakening without practice',
      'It introduces a thirteenth link where *avijjā* creates *saddhā* directly',
      'It abandons dependent co-arising midway through the path and invokes unconditioned divine grace (*anugraha*)',
      'It proves that *liberation itself is causally structured (*paṭiccasamuppanna*)*—bridging the cycle of suffering directly into an ascending causal spiral of praxis and liberating insight, like mountain rain feeding streams, rivers, and the great ocean',
    ],
    correctIndex: 3,
    correctExplanation:
      'Often overlooked in favor of standard 12-link diagrams, SN 12.23 (*Upanisā Sutta*) shows that the Buddha did not view dependent co-arising merely as a trap (*vaṭṭa*) to escape from into an unconditioned causal vacuum. Rather, penetrating *dukkha* with wise reflection (*saddhā* rooted in seeing the problem) initiates an upward causal cascade (*vivaṭṭa-upanisā*)—progressing seamlessly from joy and stillness (*pāmojja → pīti → passaddhi → sukha → samādhi*) into liberating insight (*yathābhūtañāṇadassana → nibbidā → virāga → vimutti → khaye ñāṇa*). Awakening is thus thoroughly intelligible and cultivable within conditionality.',
    teachingTakeaway:
      'SN 12.23 turns *paṭiccasamuppāda* from a closed wheel of bondage into an open spiral: *dukkha* (seen clearly) → *saddhā* → *samādhi* → *yathābhūtañāṇadassana* → *vimutti*.',
    distractorAnalysis: {
      0: {
        trapName: 'Deterministic-Optimism Error',
        whyTempting: 'Assumes *dukkha → saddhā* happens automatically for all beings.',
        refutation: 'Untrained worldlings react to *dukkha* with aversion or sensual pursuit (SN 36.6); only when met with wise attention/Dhamma-hearing does *dukkha* spark *saddhā*.',
      },
      1: {
        trapName: 'Link-Skipping Confabulation',
        whyTempting: 'Collapses the intermediate eleven links between *avijjā* and *dukkha*.',
        refutation: 'SN 12.23 carefully walks through all links from *avijjā* down to *dukkha* before pivoting upward via *saddhā*.',
      },
      2: {
        trapName: 'Grace-Intervention Projection',
        whyTempting: 'Assumes a causal system cannot liberate itself without external divine rescue.',
        refutation: 'Every single step from *saddhā* to *āsavakkhaye ñāṇa* is explicitly labeled *upanisā* (proximate conditional support).',
      },
    },
  },
  {
    id: 'bn-q233',
    number: 233,
    tier: 'Advanced',
    subfield: 'dependent-co-arising',
    topic: 'Dhammaṭṭhitiñāṇa Before Nibbāne Ñāṇa in the Susīma Sutta (SN 12.70 / SĀ 347)',
    sourceAnchor: 'SN 12.70 (Susīma Sutta); SĀ 347 (T 99)',
    stem: 'In SN 12.70 (*Susīma Sutta*) and SĀ 347 (T 99), when the wanderer Susīma asks the Buddha how monks can claim arahantship without possessing psychic powers (*iddhis*) or formless absorptions, what invariable epistemic sequence does the Buddha declare?',
    options: [
      '*"First comes knowledge of the regularity of conditionality (*dhammaṭṭhitiñāṇa*), and afterward comes knowledge of nibbāna (*nibbāne ñāṇa*)"*—confirming that direct insight into dependent co-arising and non-self across the aggregates, not supernormal powers or formless jhānas, is indispensable for liberation',
      '*"First come psychic powers (*iddhis*), and afterward comes knowledge of conditionality"*',
      '*"Formless absorptions alone are sufficient for arahantship even without understanding paṭiccasamuppāda"*',
      '*"Arahantship occurs by faith alone, with no knowledge of either conditionality or nibbāna"*',
    ],
    correctIndex: 0,
    correctExplanation:
      'SN 12.70 / SĀ 347 (*Susīma Sutta*) is the locus classicus establishing *paññāvimutta* ("liberated by wisdom") arahants as fully awakened even without supernormal *iddhis* or *arūpa* attainments. When Susīma is baffled by monks who declare *"birth is destroyed"* while lacking psychic feats, the Buddha explains the invariant epistemic law (*Pubbe kho Susīma dhammaṭṭhitiñāṇaṃ, pacchā nibbāne ñāṇaṃ*): direct insight into *paṭiccasamuppāda* and the impermanence/non-self of the five aggregates comes first, and knowledge of *nibbāna* follows.',
    teachingTakeaway:
      'SN 12.70 anchors liberation squarely in insight (*dhammaṭṭhitiñāṇa* = seeing *paṭiccasamuppāda* and *tilakkhaṇa*), distinguishing essential awakening from optional supernormal powers.',
    distractorAnalysis: {
      1: {
        trapName: 'Siddhi-Priority Fallacy',
        whyTempting: 'Assumes supernormal powers are prerequisites for wisdom.',
        refutation: 'The *paññāvimutta* monks explicitly lack *iddhis* yet are declared fully liberated arahants by the Buddha.',
      },
      2: {
        trapName: 'Formless-Jhāna Sufficiency',
        whyTempting: 'Equates deep formless samādhi with awakening.',
        refutation: 'The entire point of SN 12.70 is that *paññā* into conditionality—not *arūpa-samāpatti*—is the essential prerequisite for *nibbāne ñāṇa*.',
      },
      3: {
        trapName: 'Fideistic Reduction',
        whyTempting: 'Conflates non-attainment of *iddhis* with non-cognitive faith.',
        refutation: 'Both *dhammaṭṭhitiñāṇa* and *nibbāne ñāṇa* are forms of direct penetrative *ñāṇa* (knowledge), not blind belief.',
      },
    },
  },
  {
    id: 'bn-q234',
    number: 234,
    tier: 'Expert',
    subfield: 'dependent-co-arising',
    topic: 'Exposing Hidden Self-Theories in the Four Causal Extremes (SN 12.17 / SĀ 302)',
    sourceAnchor: 'SN 12.17 (Acelakassapa Sutta); SĀ 302 (T 99)',
    stem: 'In SN 12.17 (*Acelakassapa Sutta*) and SĀ 302 (T 99), why does the Buddha tell the naked ascetic Kassapa that asserting *"suffering is self-made"* (*sayaṃkataṃ*) entails eternalism (*sassata*), whereas asserting *"suffering is other-made"* (*paraṃkataṃ*) entails annihilationism (*uccheda*)?',
    options: [
      'Because *sayaṃkataṃ* means physical self-harming asceticism and *paraṃkataṃ* means harming others',
      'Because *sayaṃkataṃ* presupposes an identical enduring agent (*"the very same one who acts experiences the result"*, *so karoti so paṭisaṃvediyati*), whereas *paraṃkataṃ* splits agent and experiencer into disconnected entities (*"one acts, another experiences"*, *añño karoti añño paṭisaṃvediyati*)—both relying on substantial entity-metaphysics dissolved by *paṭiccasamuppāda*',
      'Because the Buddha accepted that suffering arises randomly without any cause (*adhiccasamuppanna*)',
      'Because Kassapa was secretly teaching that only *Brahmā* creates suffering in hell realms',
    ],
    correctIndex: 1,
    correctExplanation:
      'SN 12.17 / SĀ 302 lays bare the hidden ontological commitments inside the four causal views (*sayaṃkataṃ, paraṃkataṃ, ubhayaṃ, adhiccasamuppannaṃ*). Saying suffering is *"created by oneself"* posits a permanent identical entity persisting from deed to fruit (*so karoti so paṭisaṃvediyati* → eternalism, *sassata*). Saying suffering is *"created by another"* (external fate, deity, or totally disconnected event) sunders karmic continuity (*añño karoti añño paṭisaṃvediyati* → annihilationism, *uccheda*). Teaching *avijjāpaccayā saṅkhārā...* in the middle preserves moral-causal coherence without an identical enduring substance.',
    teachingTakeaway:
      'SN 12.17 unmasks causation-extremes as disguised self-theories: *sayaṃkata* = eternal identical agent (*sassata*); *paraṃkata* = broken discontinuity (*uccheda*); *paṭiccasamuppāda* = causal continuity without an invariant self.',
    distractorAnalysis: {
      0: {
        trapName: 'Ascetic-Ethics Literalism',
        whyTempting: 'Takes *sayaṃkata* ("self-made") to mean self-mortification (*attakilamatha*).',
        refutation: 'While Kassapa is a self-mortifying ascetic, the Buddha explicitly glosses *sayaṃkata* and *paraṃkata* ontologically via *so karoti* vs. *añño karoti*.',
      },
      2: {
        trapName: 'Fortuitous-Origination Error',
        whyTempting: 'Assumes rejecting self-causation and other-causation leaves randomness.',
        refutation: 'SN 12.17 explicitly rejects the fourth option (*asayaṃkāraṃ aparaṃkāraṃ adhiccasamuppannaṃ*) as well, teaching *paṭiccasamuppāda* instead.',
      },
      3: {
        trapName: 'Theistic-Projection Foil',
        whyTempting: 'Reads *paraṃkata* solely as divine creationism.',
        refutation: '*Paraṃkata* covers any external or disconnected causality (deity, planetary fate, or disconnected momentary selves) that breaks *kamma-vipāka* continuity.',
      },
    },
  },
  {
    id: 'bn-q235',
    number: 235,
    tier: 'Expert',
    subfield: 'ayatanas-dhatus',
    topic: 'Epistemic Boundary of the Sabba Sutta: Vācāvatthukameva (SN 35.23 / SĀ 319)',
    sourceAnchor: 'SN 35.23 (Sabba Sutta); SĀ 319 (T 99)',
    stem: 'In SN 35.23 (*Sabba Sutta*) and SĀ 319 (T 99), after defining *"The All"* (*sabba*) as the six internal and six external sense spheres (*eye + forms ... mind + mental phenomena*), what exact reason does the Buddha give for rejecting anyone who claims to proclaim *"another All"* (*aññaṃ sabbaṃ*) beyond those twelve?',
    options: [
      'That such a claim would merely be *a matter of empty words* (*vācāvatthukameva*), impossible to explain (*na sampāyeyya*) upon questioning, and would plunge the speaker into vexation (*vighāta*) because it lies beyond the experiential domain (*avisayasmiṃ*)',
      'That the Buddha forbids talking about the sixth sense (*mano*) and its mental phenomena (*dhammā*)',
      'That *nibbāna* itself is merely a sensory hallucination produced by eye and ear',
      'That an invisible thirteenth sense organ exists exclusively for deities in the formless realms',
    ],
    correctIndex: 0,
    correctExplanation:
      'Wait—examine the closing lines of SN 35.23 / SĀ 319 carefully: *"If someone were to say, ‘Rejecting this All, I will make known another All,’ that would be mere talk on his part (*vācāvatthukameva*); when questioned, he could not substantiate it and would fall into vexation (*vighātaṃ āpajjeyya*). Why? Because it would be outside his experiential domain (*yathā taṃ avisayasmiṃ*)."* By including *mano* and *dhammā* (mind and mental objects/phenomena, which encompass meditative and conceptual domains), the twelve *āyatanas* already exhaust every possible epistemic channel—closing off unverifiable speculative metaphysics while leaving *nibbāna* knowable as *dhammāyatana* / cessation of *saḷāyatana*-clinging.',
    teachingTakeaway:
      'SN 35.23 establishes an internalist epistemic boundary (*avisayasmiṃ*): any claim outside the six sensory and mental spheres is *vācāvatthukameva*—ungrounded verbal posturing.',
    distractorAnalysis: {
      1: {
        trapName: 'Five-Sense Restriction',
        whyTempting: 'Forgets that *mano + dhammā* are the sixth pair of the twelve *āyatanas*.',
        refutation: 'SN 35.23 explicitly lists *mano ca dhammā ca* alongside the five physical sense pairs.',
      },
      2: {
        trapName: 'Nibbāna-Reductionism',
        whyTempting: 'Assumes delimiting *"The All"* to the 12 *āyatanas* reduces *nibbāna* to conditioned sense-delusion.',
        refutation: 'As SN 35.117 and Ud 8.1 clarify, *nibbāna* is realized as the *cessation* of clinging across the six sense bases, not as a sensory illusion.',
      },
      3: {
        trapName: 'Thirteenth-Sphere Invention',
        whyTempting: 'Imports an extra metaphysical faculty for formless realms.',
        refutation: 'Formless states operate within *mano* and *dhammā* (the 6th *āyatana* pair), never a 13th *āyatana*.',
      },
    },
  },
  {
    id: 'bn-q236',
    number: 236,
    tier: 'Advanced',
    subfield: 'ayatanas-dhatus',
    topic: 'Why Eighteen Dhātus Disaggregate Consciousness Beyond Twelve Āyatanas (MN 115 / MĀ 181)',
    sourceAnchor: 'MN 115 (Bahudhātuka Sutta); MĀ 181 (T 26)',
    stem: 'In MN 115 (*Bahudhātuka Sutta*) and MĀ 181 (T 26), what decisive analytical advantage does the *eighteen elements* (*aṭṭhārasa dhātuyo*) framework introduce over the *twelve sense spheres* (*dvādasāyatanāni*)?',
    options: [
      'It eliminates the mind (*mano*) completely and reduces all cognition to physical eye and ear nerves',
      'It introduces six immortal souls—one residing permanently inside each sense organ',
      'It replaces *paṭiccasamuppāda* with an eternal list of eighteen atomic substances',
      'It explicitly separates *consciousness* (*viññāṇa*) into six domain-specific conscious events (*cakkhu-viññāṇa* through *mano-viññāṇa*) alongside the six faculties and six object fields—preventing the illusion of a single unitary observer sitting behind all six doors',
    ],
    correctIndex: 3,
    correctExplanation:
      'In the twelve *āyatanas*, *viññāṇa* is functionally subsumed under the doors/mind. In the eighteen *dhātus* of MN 115 / MĀ 181, the Buddha splits each sensory encounter into three distinct causal elements: organ (*cakkhu-dhātu*), object (*rūpa-dhātu*), and consciousness (*cakkhu-viññāṇa-dhātu*)—all the way through *mano-dhātu, dhamma-dhātu, mano-viññāṇa-dhātu*. Because visual consciousness, auditory consciousness, and mental consciousness arise *separately* in dependence on their specific organs and objects (just as fire is named after its fuel in MN 38), there is no monolithic inner homunculus watching through six windows.',
    teachingTakeaway:
      'Moving from 12 *āyatanas* to 18 *dhātus* blocks the "unitary witness" fallacy: consciousness itself fragments into six condition-dependent *viññāṇa-dhātus*.',
    distractorAnalysis: {
      0: {
        trapName: 'Neural-Eliminativism Foil',
        whyTempting: 'Assumes physical organs alone explain experience.',
        refutation: 'MN 115 explicitly preserves *mano-dhātu*, *dhamma-dhātu*, and *mano-viññāṇa-dhātu*.',
      },
      1: {
        trapName: 'Homunculus-Multiplication Error',
        whyTempting: 'Treats *dhātu* ("element") as six tiny permanent souls.',
        refutation: 'Each *dhātu* is impermanent, conditioned, and non-self—not a tiny soul.',
      },
      2: {
        trapName: 'Eternal-Atom Projection',
        whyTempting: 'Retrojects later *Vaiśeṣika* or *Sarvāstivāda* *svabhāva* ontology onto Nikāya *dhātus*.',
        refutation: 'In MN 115, *dhātu-kusalatā* ("skill in elements") is immediately paired with *paṭiccasamuppāda-kusalatā* and *ṭhānāṭhāna-kusalatā*.',
      },
    },
  },
  {
    id: 'bn-q237',
    number: 237,
    tier: 'Expert',
    subfield: 'ayatanas-dhatus',
    topic: 'De-Appropriating Even Radiant Equanimity in the Dhātuvibhaṅga Sutta (MN 140 / MĀ 162)',
    sourceAnchor: 'MN 140 (Dhātuvibhaṅga Sutta); MĀ 162 (T 26)',
    stem: 'In MN 140 (*Dhātuvibhaṅga Sutta*) and MĀ 162 (T 26), after Pukkusāti analyzes his body and mind into the six elements (*earth, water, fire, air, space, consciousness*), what subtle attachment does the Buddha warn him against regarding the *pure, bright equanimity* (*upekkhā parisuddhā pariyodātā*) remaining after the first five elements are relinquished?',
    options: [
      'Delighting in, approving of, and holding onto that pure *upekkhā*—because even if one conceives *"I am this equanimity"* or directs it toward the highest formless spheres (*ākāsānañcāyatana* up to *nevasaññānāsaññāyatana*), that refined *upekkhā* remains *saṅkhata* (fabricated) and bound for future becoming rather than unconditioned peace (*upasama*)',
      'Allowing *upekkhā* to cool down, since the Buddha instructs Pukkusāti to preserve the fire element as an eternal inner spark',
      'Assuming *viññāṇa-dhātu* is an eternal creator deity above the other five elements',
      'Refusing to share the six-element meditation with lay householders or wanderers',
    ],
    correctIndex: 0,
    correctExplanation:
      'MN 140 / MĀ 162 delivers one of the deepest warnings in early Buddhist contemplative philosophy. Having dissolved body-identification into the four physical elements plus space (*ākāsa*), only pure, radiant, pliant *viññāṇa* and *upekkhā* remain—precisely the stage where contemplatives fall into non-dual consciousness absolutism! The Buddha compares clinging to this luminous *upekkhā* to a goldsmith refining pure gold only to forge it back into an ornament—or worse, steering that equanimity into formless realms. Only by seeing *"Even this pure, bright equanimity is conditioned and thought out (*abhisaṅkhatā abhisañcetayitā*)—whatever is conditioned is impermanent (*anicca*) and ceases"* does Pukkusāti relinquish *maññanā* (conceiving) and attain supreme peace (*paramā santī*).',
    teachingTakeaway:
      'MN 140 draws the exact line between *luminous contemplative equanimity* (still *saṅkhata* and impermanent) and *nirvāṇic peace* (seeing even *upekkhā* as fabricated and letting go).',
    distractorAnalysis: {
      1: {
        trapName: 'Element-Preservation Misreading',
        whyTempting: 'Mistakes physical fire (*tejo-dhātu*) for an inner spiritual fire.',
        refutation: 'MN 140 relinquishes earth, water, fire, and air equally as non-self.',
      },
      2: {
        trapName: 'Consciousness-Absolutism Trap',
        whyTempting: 'Stops at *"only pure consciousness remains"* and stops reading MN 140.',
        refutation: 'The Buddha explicitly forces Pukkusāti to analyze the remaining *viññāṇa/upekkhā* as *abhisaṅkhata* and impermanent.',
      },
      3: {
        trapName: 'Sectarian-Secrecy Foil',
        whyTempting: 'Forgets who Pukkusāti is.',
        refutation: 'The Buddha teaches this entire profound analysis in a potter’s shed to a wanderer he has just met!',
      },
    },
  },
  {
    id: 'bn-q238',
    number: 238,
    tier: 'Advanced',
    subfield: 'ayatanas-dhatus',
    topic: 'Why Pleasant and Neutral Feelings Burn in the Fire Sermon (SN 35.28 / SĀ 197)',
    sourceAnchor: 'SN 35.28 (Ādittapariyāya Sutta); SĀ 197 (T 99); Vinaya Mahāvagga I.21',
    stem: 'In SN 35.28 (*Ādittapariyāya Sutta* / SĀ 197), why does the Buddha declare that *pleasant* (*sukha*) and *neither-painful-nor-pleasant* (*adukkhamasukha*) feelings born of six-sense contact are *"burning"* (*āditta*) right alongside painful feelings?',
    options: [
      'Because every sensory experience—even pleasant meditation—is actually painful *physical* torture in disguise',
      'Because "burning" refers not solely to hedonic pain, but to combustion with the fires of greed (*rāga*), hatred (*dosa*), delusion (*moha*), and inevitable birth, aging, death, sorrow, and despair across all conditioned sense-contact',
      'Because pleasant feelings are prohibited by the Vinaya and can never arise in an arahant',
      'Because the fire-worshipping Kassapa brothers believed only physical fire could burn',
    ],
    correctIndex: 1,
    correctExplanation:
      'Delivered to a thousand former fire-worshipping Jatilas led by Uruvela Kassapa, SN 35.28 / SĀ 197 brilliantly adapts their sacred fire imagery to phenomenological *āyatana* analysis. Every sense-door, object, consciousness, contact, and *all three* hedonic tones (*sukha, dukkha, adukkhamasukha*) are *"ablaze"* (*āditta*)—not because pleasant ice cream feels physically painful, but because clinging to pleasant feeling fuels *rāgaggi* (fire of greed), resisting pain fuels *dosaggi* (fire of aversion), and ignoring neutral feeling fuels *mohaggi* (fire of delusion), keeping the entire wheel of birth, aging, and death burning.',
    teachingTakeaway:
      'SN 35.28 proves "all is burning" is a *diagnostic* statement about *rāga–dosa–moha* and transience across all three feeling-tones, not emotional pessimism.',
    distractorAnalysis: {
      0: {
        trapName: 'Hedonic-Collapse Misreading',
        whyTempting: 'Reduces *āditta* / *dukkha* to unpleasant physical sensation.',
        refutation: 'The Buddha explicitly preserves the distinction between *sukha*, *dukkha*, and *adukkhamasukha* feelings while showing *all three* fuel clinging and decay.',
      },
      2: {
        trapName: 'Arahant-Insensibility Error',
        whyTempting: 'Assumes arahants never feel pleasant bodily or meditative sensations.',
        refutation: 'Arahants feel pleasant bodily sensations and jhānic bliss (*sukha*) without the fire of *rāga* (greed) toward them.',
      },
      3: {
        trapName: 'Audience-Reduction Foil',
        whyTempting: 'Confuses the pedagogical occasion (former fire-worshippers) with the doctrinal meaning.',
        refutation: 'The Buddha uses fire precisely to redefine what truly burns (*rāgaggi, dosaggi, mohaggi*) across all six sense spheres.',
      },
    },
  },
  {
    id: 'bn-q239',
    number: 239,
    tier: 'Expert',
    subfield: 'ayatanas-dhatus',
    topic: 'Sensual Rebound & Anusaya Dynamics in the Sallatha Sutta (SN 36.6 / SĀ 470)',
    sourceAnchor: 'SN 36.6 (Sallatha Sutta); SĀ 470 (T 99)',
    stem: 'Beyond distinguishing the first dart (bodily pain) from the second dart (mental anguish), what specific *behavioral-cognitive rebound* in SN 36.6 (*Sallatha Sutta*) and SĀ 470 (T 99) explains how painful bodily feeling traps the uninstructed worldling in *greed* (*rāgānusaya*) as well as *aversion* (*paṭighānusaya*)?',
    options: [
      'Aversion to pain automatically converts into insight into non-self',
      'Bodily pain permanently extinguishes sensual desire in worldlings',
      'Being struck by painful feeling (*dukkhā vedanā*), the uninstructed worldling grieves, resists (*paṭighānusaya*), and—knowing no escape from painful feeling *other than sensual pleasure*—actively chases sensual delight (*kāmasukhābhinandana*), simultaneously reinforcing *rāgānusaya* and *avijjānusaya*',
      'Painful feeling causes worldlings to enter the fourth jhāna accidentally without ethical preparation',
    ],
    correctIndex: 2,
    correctExplanation:
      'Readers frequently stop after the "Two Arrows" headline of SN 36.6 and miss its brilliant psychological mechanism explaining *why pain feeds lust*: *"Touched by painful feeling, he resists it (*paṭighavā hoti*), and knowing no escape from painful feeling apart from sensual pleasure (*aññatra kāmasukhā*), he delights in sensual pleasure (*kāmasukhaṃ abhinandati*)."* Thus one episode of physical pain triggers *all three* latent tendencies: *paṭighānusaya* (aversion to pain), *rāgānusaya* (compensatory craving for pleasure), and *avijjānusaya* (ignorance of the origin/cessation of neutral and painful feelings). The *sutavā ariyasāvaka* breaks this loop by feeling the first dart cleanly without mental proliferation.',
    teachingTakeaway:
      'SN 36.6 maps the hidden engine of addictive pleasure-seeking: we chase *kāmasukha* as an escape hatch from *paṭigha* against the first dart—feeding *paṭigha, rāga,* and *avijjā* together.',
    distractorAnalysis: {
      0: {
        trapName: 'Automatic-Insight Illusion',
        whyTempting: 'Assumes suffering automatically awakens people.',
        refutation: 'SN 36.6 shows uninstructed resistance to pain entrenches *paṭighānusaya* and *avijjā* instead.',
      },
      1: {
        trapName: 'Pain-Extinguishes-Lust Error',
        whyTempting: 'Supposes physical misery naturally suppresses desire.',
        refutation: 'The Buddha diagnoses the exact opposite: uninstructed pain *drives* compensatory delight in *kāmasukha*.',
      },
      3: {
        trapName: 'Accidental-Jhāna Foil',
        whyTempting: 'Confuses fourth-jhāna equanimity with worldling coping.',
        refutation: 'Fourth jhāna transcends sensual pleasure, whereas the worldling knows no escape *except* sensual pleasure.',
      },
    },
  },
  {
    id: 'bn-q240',
    number: 240,
    tier: 'Advanced',
    subfield: 'ayatanas-dhatus',
    topic: 'Cutting Subject-Agency (Tena) and Spatial Locus (Tattha) in the Bāhiya Sutta (Ud 1.10)',
    sourceAnchor: 'Ud 1.10 (Bāhiya Sutta)',
    stem: 'In Ud 1.10 (*Bāhiya Sutta*), why does the Buddha follow *"In the seen there will be just the seen (*diṭṭhe diṭṭhamattaṃ*)"* with the precise threefold deduction: *"Then, Bāhiya, you will not be ‘by that’ (*na tena*); when you are not ‘by that,’ you will not be ‘therein’ (*na tattha*); when you are not ‘therein,’ you will be neither here, nor beyond, nor in between (*nevidha na huraṃ na ubhayamantarena*)"*?',
    options: [
      'To instruct Bāhiya to close his eyes and ears permanently so sensory objects stop entering the brain',
      'To teach Bāhiya that he will teleport invisibly between celestial realms after death',
      'To prove that sense objects are purely imaginary dreams created by an eternal soul',
      'To trace how halting *papañca*-elaboration at bare sensory cognition removes *identificatory agency* (*tena* — no "you" constituted *by/through* the seen) and *substantial localization* (*tattha* — no "you" located *in* the seen, external world, or in-between), which is the end of *dukkha*',
    ],
    correctIndex: 3,
    correctExplanation:
      'Ud 1.10 (*Bāhiya Sutta*) packs an entire phenomenological liberation into four compressed clauses. Ordinarily, sensory contact (*diṭṭha, suta, muta, viññāta*) triggers *papañca* (MN 18), constructing an ego-agent *"by that"* (*tena*: *"I am the seer/affected one via this experience"*) and placing that ego *"therein"* (*tattha*: located inside the body, outside in objects, or hovering in between). When bare cognition stops at *diṭṭhamattaṃ* ("just the seen," free of *chandarāga* and ego-appropriation), no ego-subject arises *by* it (*na tena*), hence no self-locus exists *in* it (*na tattha*), and therefore neither *"here"* (this life), *"beyond"* (next life), nor *"in between"*—*"just this is the end of dukkha."* ',
    teachingTakeaway:
      'Ud 1.10 shows how *diṭṭhamattaṃ* (non-proliferated bare sense-cognition) collapses both subject-instrument (*na tena*) and subject-location (*na tattha*), ending *dukkha* immediately.',
    distractorAnalysis: {
      0: {
        trapName: 'Sensory-Shutoff Literalism',
        whyTempting: 'Confuses *"just the seen"* with closing the senses.',
        refutation: 'Bāhiya is explicitly instructed *while seeing, hearing, sensing, and cognizing* (*diṭṭhe, sute, mute, viññāte*), not while shutting down sensory organs (cf. MN 152).',
      },
      1: {
        trapName: 'Spatial-Teleportation Error',
        whyTempting: 'Takes *"neither here, nor beyond, nor in between"* as literal geographic travel.',
        refutation: 'SN 35.82 and Ud 1.10 use *idha/huraṃ* for saṃsāric loci of self-identification and rebirth, not physical travel.',
      },
      2: {
        trapName: 'Solipsistic-Dream Projection',
        whyTempting: 'Assumes *"just the seen"* denies external reality in favor of an idealist soul.',
        refutation: 'Ud 1.10 explicitly dissolves the *"you"* (*na tena, na tattha*), leaving zero room for an idealist self.',
      },
    },
  },
  {
    id: 'bn-q241',
    number: 241,
    tier: 'Expert',
    subfield: 'ayatanas-dhatus',
    topic: 'Phenomenological Redefinition of Loka Across SN 35.82 & AN 4.45 (SĀ 1307)',
    sourceAnchor: 'SN 35.82 (Loka Sutta); AN 4.45 (Rohitassa Sutta); SĀ 1307 (T 99)',
    stem: 'Synthesizing SN 35.82 (*Loka Sutta*) and AN 4.45 (*Rohitassa Sutta* / SĀ 1307), how do the early Nikāyas and Āgamas redefine *"the world"* (*loka*) and *"reaching the end of the world"*?',
    options: [
      'Etymologically as *"that which disintegrates/crumbles"* (*lujjatīti kho loko*) across the six internal and external *āyatanas*, and phenomenologically as arising and ceasing *"right within this fathom-long carcass endowed with perception and mind"* (*imasmiṃyeva byāmamatte kaḷevare sasaññimhi samanake*)—so the end of *dukkha* cannot be reached by physical cosmic travel',
      'As an infinite physical universe whose outer boundary can be reached only by flying at divine speed for a hundred years',
      'As a purely fictional concept that ceases to matter once one moves to a secluded forest hermitage',
      'As an eternal, unchanging cosmic sphere (*brahmaloka*) outside the six sense bases',
    ],
    correctIndex: 0,
    correctExplanation:
      'In SN 35.82, the Buddha answers *"Why is it called ‘the world’ (loka)?"* with a brilliant wordplay on *lujjati* ("breaks apart / crumbles"): *"It is disintegrating (*lujjati*), therefore it is called the world (*loka*)"*—immediately identifying what disintegrates as the eye, forms, eye-consciousness, eye-contact, and feelings across all six doors. In AN 4.45 / SĀ 1307, when the former seer Rohitassa confesses he failed to walk to the end of the physical cosmos despite supernormal speed, the Buddha confirms one cannot reach the end of suffering by walking, yet declares the world, its origin, its cessation, and the path right inside *"this fathom-long sentient body"* (*byāmamatte kaḷevare sasaññimhi samanake*).',
    teachingTakeaway:
      'SN 35.82 + AN 4.45 transform cosmology into phenomenology: *loka* is not an astronomical container outside you—it is the crumbling six-sense matrix right here.',
    distractorAnalysis: {
      1: {
        trapName: 'Rohitassa’s Original Mistake',
        whyTempting: 'Repeats the very literalist error Rohitassa tried for a hundred years before dying mid-journey.',
        refutation: 'The entire point of AN 4.45 / SĀ 1307 is that physical space-travel *cannot* reach the end of the world (*loka-anta*).',
      },
      2: {
        trapName: 'Geographic-Escape Illusion',
        whyTempting: 'Confuses retreating from social noise with escaping the six-sense *loka*.',
        refutation: 'You carry your fathom-long six-sense body (*loka*) into the deepest forest; only abandoning craving ends *loka*.',
      },
      3: {
        trapName: 'Cosmic-Substance Inversion',
        whyTempting: 'Reifies *loka* into an eternal metaphysical realm.',
        refutation: 'SN 35.82 explicitly defines *loka* by *lujjati*—constant crumbling/impermanence across the six senses.',
      },
    },
  },
  {
    id: 'bn-q242',
    number: 242,
    tier: 'Advanced',
    subfield: 'ayatanas-dhatus',
    topic: 'The Black Ox & White Ox Simile in the Koṭṭhita Sutta (SN 35.232 / SĀ 250)',
    sourceAnchor: 'SN 35.232 (Koṭṭhita Sutta); SĀ 250 (T 99)',
    stem: 'In SN 35.232 (*Koṭṭhita Sutta*) and SĀ 250 (T 99), how does Sāriputta illustrate his answer to Mahākoṭṭhita’s question: *"Is the eye the fetter of forms, or are forms the fetter of the eye?"*?',
    options: [
      'He declares that the physical eye itself is the fetter and must be physically blinded to attain arahantship',
      'He compares the sense organ and sense object to a *black ox and a white ox yoked together by a single rope* (*ekena dāmena saṃyuttā*): neither ox is the fetter of the other—the fetter (*saṃyojana*) is strictly the *desire-and-lust* (*chandarāga*) arising in dependence on both, which is why the Buddha sees visible forms clearly yet has no fetter',
      'He claims external visual objects actively reach out and enslave the mind even in dreamless sleep',
      'He argues that only mental objects (*dhammā*) can fetter, whereas eye-forms never produce craving',
    ],
    correctIndex: 1,
    correctExplanation:
      'SN 35.232 / SĀ 250 (alongside MN 152 *Indriyabhāvanā*) refutes naive asceticism that blames either physical sense organs ("pluck out the eye!") or external objects ("banish all beautiful sights!") for bondage. Sāriputta draws the vivid simile of a black ox and a white ox yoked by one strap: *"Would it be right to say the black ox is the fetter of the white ox, or the white ox is the fetter of the black ox? No—the yoke/strap tying them together is the fetter!"* Likewise, the eye is not the fetter of forms, nor forms of the eye; *chandarāga* (desire-and-lust) arising from their contact is the yoke. Hence the Buddha has an eye and sees forms without any fetter (*chandarāgo natthi*).',
    teachingTakeaway:
      'SN 35.232 separates contact from bondage: organ (black ox) and object (white ox) can remain fully functional while the yoke (*chandarāga*) is cut cleanly.',
    distractorAnalysis: {
      0: {
        trapName: 'Self-Blinding Asceticism',
        whyTempting: 'Conflates sense-restraint (*indriyasaṃvara*) with physical sensory deprivation.',
        refutation: 'Sāriputta explicitly proves that the Buddha’s eyes remain intact and see forms freely because *chandarāga* is absent (see also MN 152).',
      },
      2: {
        trapName: 'Object-Determinism Error',
        whyTempting: 'Blames alluring external objects as intrinsically binding.',
        refutation: 'If forms themselves were the fetter, an awakened Buddha could never walk through a village without becoming fettered again.',
      },
      3: {
        trapName: 'Physical-Sense Exemption',
        whyTempting: 'Limits *saṃyojana* exclusively to abstract mental thoughts.',
        refutation: 'Sāriputta applies the black-ox/white-ox yoke symmetrically to all six doors: eye, ear, nose, tongue, body, and mind.',
      },
    },
  },
  {
    id: 'bn-q243',
    number: 243,
    tier: 'Expert',
    subfield: 'avyakata-middle-way',
    topic: 'Pragmatic Triage (MN 63) vs. Semantic Presupposition-Failure (MN 72)',
    sourceAnchor: 'MN 63 (Cūḷamāluṅkya Sutta) / MĀ 221; MN 72 (Aggivacchagotta Sutta) / SĀ 962',
    stem: 'Why is reading MN 63 (*Cūḷamāluṅkya Sutta* / MĀ 221) in isolation insufficient to explain the Buddha’s refusal to answer the ten/fourteen *avyākata* questions, and how does MN 72 (*Aggivacchagotta Sutta* / SĀ 962) supply the deeper semantic-ontological reason?',
    options: [
      'MN 63 shows the Buddha secretly knew all fourteen metaphysical answers and only withheld them to save time, whereas MN 72 retracts that claim',
      'MN 63 teaches that *tathāgata* is eternal, whereas MN 72 teaches that *tathāgata* is annihilated',
      'MN 63 offers a *pragmatic medical triage* (pulling out the poisoned arrow of craving before debating irrelevant metaphysics), which alone could sound like pragmatic agnosticism; MN 72 adds the *semantic-ontological diagnosis* (*na upeti* — "does not apply"): asking where a liberated Tathāgata goes after death is a category mistake like asking whether an extinguished fire went north, south, east, or west',
      'MN 63 applies only to monastic Vinaya offenses, whereas MN 72 applies only to astronomy',
    ],
    correctIndex: 2,
    correctExplanation:
      'Together, MN 63 / MĀ 221 and MN 72 / SĀ 962 form a two-tier defense of the *avyākata* silence. On a superficial reading of MN 63 alone, Māluṅkyaputta’s arrow parable might look as if the Buddha simply declines to disclose hidden truths (*"I haven’t declared whether the world is eternal because it doesn’t help you heal"*). MN 72 / SĀ 962 closes that loophole completely for the four Tathāgata-post-mortem questions: none of *"reappears," "does not reappear," "both,"* or *"neither"* applies (*na upeti*) because all fuel (*upādāna* = the five aggregates by which a Tathāgata could be reckoned) has been abandoned at the root. Asking where a fire went after its fuel is exhausted is a logically ill-formed presupposition, not missing data.',
    teachingTakeaway:
      'Pair MN 63 (soteriological irrelevance: *na atthasaṃhita*) with MN 72 (semantic presupposition-failure: *na upeti*): the Buddha isn’t hiding answers—the questions themselves are ill-formed.',
    distractorAnalysis: {
      0: {
        trapName: 'Pragmatic-Agnosticism Reduction',
        whyTempting: 'Assumes the Buddha withholds hidden "true answers" to the tetralemma solely for practical focus.',
        refutation: 'MN 72 explicitly states *every single limb* of the fourfold tetralemma *"does not apply"* (*na upeti*)—there is no hidden true limb.',
      },
      1: {
        trapName: 'Contradiction-Between-Suttas Error',
        whyTempting: 'Misreads MN 72’s "freed from reckoning by form" as eternalism or its fire-going-out as annihilationism.',
        refutation: 'MN 72 rejects *both* "reappears" (*upapajjati*) and "does not reappear" (*na upapajjati*) explicitly.',
      },
      3: {
        trapName: 'Domain-Compartmentalization Foil',
        whyTempting: 'Invents an artificial Vinaya-vs.-cosmology split.',
        refutation: 'Both MN 63 and MN 72 address the exact same list of undeclared metaphysical viewpoints (*avyākatāni diṭṭhigatāni*).',
      },
    },
  },
  {
    id: 'bn-q244',
    number: 244,
    tier: 'Advanced',
    subfield: 'avyakata-middle-way',
    topic: 'Compassionate Pedagogical Silence on "Atthattā" vs. "Natthattā" (SN 44.10 / SĀ 961)',
    sourceAnchor: 'SN 44.10 (Ānanda / Atthattā Sutta); SĀ 961 (T 99)',
    stem: 'In SN 44.10 (*Ānanda Sutta*) and SĀ 961 (T 99), why does the Buddha maintain complete silence (*tuṇhī ahosi*) when Vacchagotta asks *"Is there a self?"* (*atthattā*) and *"Is there no self?"* (*natthattā*), rather than affirming *anattā* directly as he does to his monks?',
    options: [
      'Because the Buddha secretly accepted the existence of *ātman* when speaking with non-Buddhist wanderers',
      'Because the Buddha had lost his voice after teaching all morning',
      'Because in SN 44.10 the Buddha had not yet formulated the doctrine of *anattā*',
      'Because answering *"There is a self"* would side with eternalism and contradict reality (*sabbe dhammā anattā*), whereas answering *"There is no self"* to an already bewildered Vacchagotta (*sammūḷhassa*) would push him into greater confusion (*"Alas! Before I had a self, and now it exists no more!"*)',
    ],
    correctIndex: 3,
    correctExplanation:
      'SN 44.10 / SĀ 961 is the Nikāyas’ masterpiece of pedagogical hermeneutics. Right after Vacchagotta leaves, Ānanda asks why the Buddha stayed silent. The Buddha’s answer distinguishes *truth* from *communicative misfire*: (1) saying *"There is a self"* would endorse eternalism (*sassatavāda*) and violate *"all phenomena are non-self"* (*sabbe dhammā anattā*)—notice the Buddha explicitly affirms *anattā* to Ānanda in the very explanation!; (2) saying *"There is no self"* without analytical preparation would confirm annihilationism (*ucchedavāda*) in Vacchagotta’s bewildered mind (*"My self used to exist and now has been destroyed!"*). Silence protected Vacchagotta from mishearing *anattā* as nihilism.',
    teachingTakeaway:
      'SN 44.10 proves silence is *not* agnosticism about *anattā*: the Buddha explicitly affirms *sabbe dhammā anattā* to Ānanda, while withholding a bare *"no"* that Vacchagotta would misread as annihilation.',
    distractorAnalysis: {
      0: {
        trapName: 'Crypto-Ātman Apologetic',
        whyTempting: 'Cites the Buddha’s silence on *"Is there no self?"* as proof he wouldn’t deny *ātman*.',
        refutation: 'Literally two sentences later, the Buddha tells Ānanda that affirming *"There is a self"* would contradict his knowledge that *sabbe dhammā anattā*!',
      },
      1: {
        trapName: 'Biographical-Trivialization Foil',
        whyTempting: 'Reduces deliberate *tuṇhībhāva* to physical fatigue.',
        refutation: 'The Buddha immediately engages Ānanda in a crystal-clear philosophical explanation of why he kept silent.',
      },
      2: {
        trapName: 'Chronological-Evolution Myth',
        whyTempting: 'Supposes *anattā* was invented later.',
        refutation: 'The text itself explicitly cites *sabbe dhammā anattā* as the decisive reason not to answer *"atthattā."*',
      },
    },
  },
  {
    id: 'bn-q245',
    number: 245,
    tier: 'Expert',
    subfield: 'avyakata-middle-way',
    topic: 'Nun Khemā’s Great Ocean Simile & Freedom from Aggregate-Reckoning (SN 44.1)',
    sourceAnchor: 'SN 44.1 (Khemā Sutta); cf. SĀ 962 & SĀ² 196',
    stem: 'In SN 44.1 (*Khemā Sutta*), when King Pasenadi asks Bhikkhunī Khemā why the Buddha has not declared whether a Tathāgata exists, does not exist, both, or neither after death, how does Khemā’s *Ganges sand-grains* and *great ocean* (*mahāsamudda*) analogy resolve the puzzle?',
    options: [
      'Just as no accountant can measure the sand-grains of the Ganges or the drops of water in the great ocean, a Tathāgata freed from reckoning by all five aggregates (*rūpa-saṅkhā-vimutto... viññāṇa-saṅkhā-vimutto*) is *"deep, immeasurable, hard to fathom like the great ocean"* (*gambhīro appameyyo duppariyogāho*)—defeating every category of the tetralemma',
      'Just as rivers lose their names upon entering the ocean, an arahant merges into a single cosmic God (*Īśvara*) after death',
      'The great ocean represents the endless cycle of *saṃsāra*, implying that a Tathāgata continues to be reborn forever',
      'Khemā states that the Buddha did not answer simply because women and kings are forbidden to discuss metaphysics',
    ],
    correctIndex: 0,
    correctExplanation:
      'In SN 44.1, Bhikkhunī Khemā—later confirmed verbatim by the Buddha himself when Pasenadi repeats the exact same questions to him!—exposes why the fourfold tetralemma breaks down. Every linguistic/conceptual reckoning (*saṅkhā*) of a person presupposes the five aggregates (*rūpa, vedanā, saññā, saṅkhārā, viññāṇa*). Because a Tathāgata has abandoned those aggregates at the root (*ucchinnamūlo tālāvatthukato*), he is *freed from reckoning by form... freed from reckoning by consciousness* (*viññāṇasaṅkhāvimutto*). Hence he is *"deep, immeasurable, hard to fathom like the great ocean"*—not as a gigantic super-soul, but because all quantitative/substantial predicates fail.',
    teachingTakeaway:
      'Khemā’s ocean in SN 44.1 (verified word-for-word by the Buddha) reveals *why* *avyākata* fails: remove the five aggregate-metrics (*saṅkhā*) and the question "exists or not?" loses every measurable referent.',
    distractorAnalysis: {
      1: {
        trapName: 'Theistic-Ocean-Merger Confusion',
        whyTempting: 'Imports *Muṇḍaka Upaniṣad* 3.2.8 ("rivers merge into the sea, abandoning name and form into the Supreme Person").',
        refutation: 'Khemā compares the Tathāgata’s *immeasurability* to trying to count ocean-drops—nowhere does she mention merging into a Supreme Deity or *brahman*.',
      },
      2: {
        trapName: 'Saṃsāric-Ocean Equivocation',
        whyTempting: 'Confuses the metaphor of *ogha/mahāsamudda* as *saṃsāra* elsewhere with Khemā’s usage.',
        refutation: 'Here the ocean symbolizes *appameyyatā* ("immeasurability beyond conceptual reckoning") of the liberated Tathāgata.',
      },
      3: {
        trapName: 'Gender-Protocol Distractor',
        whyTempting: 'Ignores Khemā’s canonical eminence as foremost in wisdom among nuns (*mahāpaññānaṃ*).',
        refutation: 'Pasenadi praises Khemā’s wisdom and the Buddha affirms her exact words verbatim.',
      },
    },
  },
  {
    id: 'bn-q246',
    number: 246,
    tier: 'Advanced',
    subfield: 'avyakata-middle-way',
    topic: 'Genetic Epistemology & Phassapaccayā Critique in the Brahmajāla Sutta (DN 1 / DĀ 21)',
    sourceAnchor: 'DN 1 (Brahmajāla Sutta); DĀ 21 (T 1)',
    stem: 'In DN 1 (*Brahmajāla Sutta*) and its parallel DĀ 21 (T 1), after cataloging sixty-two metaphysical standpoints (*dvāsaṭṭhi diṭṭhigatāni*) concerning the past and future of the self and cosmos, how does the Buddha uniformly diagnose and undercut *all sixty-two* at once?',
    options: [
      'By conceding that the first four eternalist views are true while only the annihilationist views are false',
      'By showing that every speculative standpoint arises *conditioned by sensory/mental contact* (*phassapaccayā*)—whether from partial past-life recall, meditative absorption, logical conjecture, or fear—so anyone asserting those views remains trapped inside feeling, craving, and clinging (*taṇhā-upādāna-bhava*), whereas the Tathāgata knows their origin, cessation, and escape (*nissaraṇa*)',
      'By proposing a sixty-third speculative view affirming that the universe is finite in three directions and infinite in the fourth',
      'By declaring that meditative visions are infallible revelations of cosmic truth',
    ],
    correctIndex: 1,
    correctExplanation:
      'DN 1 / DĀ 21 does not attempt a piecemeal metaphysical debate with sixty-two rival cosmologies. Instead, the Buddha performs a devastating *genetic epistemology*: he traces the psychological and meditative origins of each view (e.g., remembering only one or several cosmic cycles in *jhāna* and assuming the self is eternal; observing another deity fall and assuming one was created by Brahmā; or fearful "eel-wriggling" *amarāvikkhepa*) and seals all sixty-two with one refrain: *"That too is conditioned by contact (*phassapaccayā*)!"* Because every view-holder experiences feeling from contact, craving from feeling, and clinging from craving, they remain bound to *bhava*, whereas the Tathāgata stands free outside the net (*brahmajāla*) by knowing contact’s origin, passing away, gratification, danger, and escape.',
    teachingTakeaway:
      'DN 1 turns metaphysics on its head: instead of arguing inside sixty-two speculative claims, expose *phassapaccayā*—all sixty-two are conditioned reactions inside the cycle of contact and craving.',
    distractorAnalysis: {
      0: {
        trapName: 'Selective-Eternalism Compromise',
        whyTempting: 'Assumes the Buddha prefers eternalism over annihilationism.',
        refutation: 'DN 1 explicitly rejects all four eternalisms and all four partial-eternalisms equally as *phassapaccayā* entrapments.',
      },
      2: {
        trapName: 'Sixty-Third-View Trap',
        whyTempting: 'Treats the Buddha’s Dhamma as just another metaphysical theory competing on the same level.',
        refutation: 'The Tathāgata steps *outside* all 62 views by dismantling view-clinging (*diṭṭhupādāna*) at the level of *phassa* and *vedanā*.',
      },
      3: {
        trapName: 'Meditative-Infallibility Fallacy',
        whyTempting: 'Assumes deep *samādhi* visions guarantee accurate ontology.',
        refutation: 'DN 1 explicitly shows how genuine *jhānic* recollections of past aeons led sages *into* false eternalism and creationism because their interpretive framework lacked *paṭiccasamuppāda*.',
      },
    },
  },
  {
    id: 'bn-q247',
    number: 247,
    tier: 'Expert',
    subfield: 'avyakata-middle-way',
    topic: 'Acquired Selves, Dairy Simile & Loka-sāmaññā in the Poṭṭhapāda Sutta (DN 9 / DĀ 28)',
    sourceAnchor: 'DN 9 (Poṭṭhapāda Sutta); DĀ 28 (T 1)',
    stem: 'In DN 9 (*Poṭṭhapāda Sutta*) and DĀ 28 (T 1), how does the Buddha resolve Citta Hatthisāriputta’s puzzle over whether the gross (*oḷārika*), mind-made (*manomaya*), and formless (*arūpa*) "acquired selves" (*attapaṭilābha*) are real at the same time or successively—and what semantic principle does he state at the climax?',
    options: [
      'He teaches that all three selves coexist permanently as three immortal Russian-nesting souls inside the heart',
      'He argues that language refers to eternal Platonic archetypes unchanged by conditioned transformation',
      'Using the *milk → curds → butter → ghee → cream of ghee* sequence, he shows that at any time only the currently arisen *attapaṭilābha* is reckoned as real—not past or future ones—and concludes that terms like *"gross/mind-made/formless self"* are merely worldly conventions (*loka-sāmaññā, loka-niruttiyo, loka-vohārā, loka-paññattiyo*) which the Tathāgata uses without clinging (*aparāmasaṃ*)',
      'He forbids monks from ever using pronouns like *"I"* or *"self"* in everyday speech',
    ],
    correctIndex: 2,
    correctExplanation:
      'DN 9 / DĀ 28 gives the canon’s sharpest linguistic-ontological model. When Citta asks whether the past/future "acquired selves" (*attapaṭilābha*) are true when the present one occurs, the Buddha points to dairy transformation: when milk becomes curds, it is reckoned only as curds (not milk, butter, or ghee); when butter becomes ghee, only as ghee. Similarly, when a gross, mind-made, or formless personality-acquisition occurs, only that phase is reckoned. Crucially, the Buddha seals the discourse with the *loka-sāmaññā* principle: *"All these are merely worldly names, worldly expressions, worldly usages, worldly designations, which the Tathāgata uses without misapprehending/clinging to them (*aparāmasaṃ*)."*',
    teachingTakeaway:
      'DN 9 anticipates later two-truths pragmatics: awakened speech uses conventional labels (*loka-sāmaññā*) fluently *without* projecting eternal entities behind the nouns (*aparāmasaṃ*).',
    distractorAnalysis: {
      0: {
        trapName: 'Coexisting-Souls Error',
        whyTempting: 'Reads the three *attapaṭilābhas* as simultaneous layers of a permanent subtle body.',
        refutation: 'The dairy analogy explicitly shows each phase replaces the previous reckoning—never coexisting as three eternal souls.',
      },
      1: {
        trapName: 'Linguistic-Realism Projection',
        whyTempting: 'Assumes distinct words must map onto immutable essences.',
        refutation: 'The Buddha explicitly reduces *attapaṭilābha* terms to *loka-paññatti* ("worldly designations") tracking changing phases.',
      },
      3: {
        trapName: 'Pronoun-Taboo Misreading',
        whyTempting: 'Thinks *anattā* prohibits saying "I" or "you."',
        refutation: 'DN 9 explicitly endorses using worldly conventions (*vohāra*) skillfully while remaining free of *parāmāsa* (clinging/misapprehension).',
      },
    },
  },
  {
    id: 'bn-q248',
    number: 248,
    tier: 'Advanced',
    subfield: 'avyakata-middle-way',
    topic: 'Refuting a Fifth Position Beyond the Tetralemma in the Anurādha Sutta (SN 44.2 / SĀ 106)',
    sourceAnchor: 'SN 22.86 / SN 44.2 (Anurādha Sutta); SĀ 106 (T 99)',
    stem: 'In SN 44.2 (also SN 22.86 *Anurādha Sutta*) and SĀ 106 (T 99), when non-Buddhist wanderers press the monk Anurādha with the fourfold tetralemma about a post-mortem Tathāgata, Anurādha replies with a *fifth* statement: *"A Tathāgata is declared apart from these four cases."* How does the Buddha correct Anurādha’s fifth-position formula?',
    options: [
      'By congratulating Anurādha for discovering the hidden fifth absolute truth beyond the tetralemma',
      'By instructing Anurādha to tell the wanderers that a Tathāgata simply ceases to exist like a broken clay pot',
      'By conceding that the wanderers are right to insist that one of the four tetralemma limbs must hold true',
      'By demonstrating that *even here and now* (*diṭṭheva dhamme*), a Tathāgata cannot be apprehended as truth and reality (*saccato thetato anupalabbhamāno*) inside or apart from the five aggregates—so *all* ontological claims (including a "fifth" beyond the four) lack a referent, and the Buddha declares only *"dukkha and the cessation of dukkha"*',
    ],
    correctIndex: 3,
    correctExplanation:
      'SN 44.2 / SĀ 106 closes one of the most tempting philosophical escape hatches: trying to turn the *avyākata* silence into a mysterious *"fifth ineffable category"* ("exists in a higher fifth way apart from the four!"). The Buddha gently reproves Anurādha: you cannot legitimately declare a Tathāgata *"apart from those four cases"* (*aññatra imehi catūhi ṭhānehi*) because *even right now while alive* (*diṭṭheva dhamme*), a Tathāgata cannot be pinned down as a substantial essence inside, outside, or apart from the five impermanent aggregates! Without an apprehendable entity-referent, both the fourfold tetralemma *and* any fifth trans-tetralemma affirmation dissolve—leaving only the Buddha’s timeless declaration: *"Formerly as well as now, I teach only dukkha and the cessation of dukkha."*',
    teachingTakeaway:
      'SN 44.2 blocks turning *avyākata* into a mystical fifth ontological claim: there is no hidden super-entity "beyond the four"—only *dukkha* and *dukkha-nirodha*.',
    distractorAnalysis: {
      0: {
        trapName: 'Fifth-Ineffable-Truth Trap',
        whyTempting: 'Assumes rejecting the 4-valued tetralemma implies endorsing a 5th mystical reality.',
        refutation: 'The Buddha explicitly rebukes Anurādha’s fifth statement as incoherent with *diṭṭheva dhamme anupalabbhamāno*.',
      },
      1: {
        trapName: 'Annihilationist Simplification',
        whyTempting: 'Drops back into the second limb ("does not exist") to silence the wanderers.',
        refutation: 'The Buddha never instructs Anurādha to affirm annihilationism (*"does not exist after death"*).',
      },
      2: {
        trapName: 'Bivalent-Logic Surrender',
        whyTempting: 'Yields to the wanderers’ assumption that the tetralemma is exhaustive of reality.',
        refutation: 'The Buddha exposes the false presupposition underlying *every* limb of the tetralemma.',
      },
    },
  },
  {
    id: 'bn-q249',
    number: 249,
    tier: 'Expert',
    subfield: 'avyakata-middle-way',
    topic: 'Sakkāyadiṭṭhi as the Root Cause of Avyākata Assertions (SN 44.8 / SĀ 959)',
    sourceAnchor: 'SN 44.8 (Vacchagotta Sutta); SĀ 959 (T 99); SĀ² 192',
    stem: 'In SN 44.8 (*Vacchagotta Sutta*) and its Chinese parallels SĀ 959 and SĀ² 192, when Vacchagotta asks *"What is the cause and reason why non-Buddhist wanderers assert one of the ten undeclared viewpoints, whereas the ascetic Gotama does not?"*, what structural root cause does the Buddha identify?',
    options: [
      'Non-Buddhist wanderers assert those viewpoints because they regard form, feeling, perception, formations, or consciousness *as* self, or self as possessing them, or them in self, or self in them (*sakkāyadiṭṭhi*); the Tathāgata does *not* regard the five aggregates in those twenty ways, so no reified subject remains to which the ten predicates can attach',
      'Non-Buddhist wanderers lacked access to Pali grammar, whereas Gotama spoke a superior divine dialect',
      'The Tathāgata refrains from asserting them solely out of political diplomacy toward King Bimbisāra',
      'Non-Buddhist wanderers assert them because they practiced too much breath mindfulness (*ānāpānasati*)',
    ],
    correctIndex: 0,
    correctExplanation:
      'SN 44.8 / SĀ 959 provides the single cleanest structural explanation uniting *anattā* (Five Aggregates) with *avyākata* (Unanswered Questions). Why do rival schools furiously debate whether *"the soul and body are identical or different"* or *"the Tathāgata exists or does not exist after death"*? Because every one of those ten propositions presupposes a reified *"self"* generated by viewing one or more of the five aggregates through the twenty modes of *sakkāyadiṭṭhi* (*rūpaṃ attato samanupassati...*). Once the Tathāgata ceases to project an *attā* onto *rūpa, vedanā, saññā, saṅkhārā,* or *viññāṇa*, the grammatical subject of all ten *avyākata* theses collapses.',
    teachingTakeaway:
      'SN 44.8 reveals the hidden link: *sakkāyadiṭṭhi* (identifying self with the 5 aggregates) is the exact cognitive engine manufacturing all ten *avyākata* debates.',
    distractorAnalysis: {
      1: {
        trapName: 'Linguistic-Chauvinism Foil',
        whyTempting: 'Attracts superficial readers thinking dialect explains philosophical divergence.',
        refutation: 'Vinaya Cullavagga V.33 rejects elitist dialect hierarchy; SN 44.8 identifies *sakkāyadiṭṭhi*, not language, as the cause.',
      },
      2: {
        trapName: 'Political-Diplomacy Reduction',
        whyTempting: 'Imagines silence was mere courtly caution.',
        refutation: 'The Buddha explicitly locates the difference in insight vs. delusion regarding the five aggregates.',
      },
      3: {
        trapName: 'Practice-Inversion Foil',
        whyTempting: 'Blames Buddhist meditation for non-Buddhist speculation.',
        refutation: '*Ānāpānasati* cuts off speculative views; rival teachers clung to *sakkāyadiṭṭhi*.',
      },
    },
  },
  {
    id: 'bn-q250',
    number: 250,
    tier: 'Expert',
    subfield: 'avyakata-middle-way',
    topic: 'Craving as Rebirth-Fuel (Taṇhupādāna) in the Kutūhalasālā Sutta (SN 44.9 / SĀ 957)',
    sourceAnchor: 'SN 44.9 (Kutūhalasālā Sutta); SĀ 957 (T 99); SĀ² 190',
    stem: 'In SN 44.9 (*Kutūhalasālā Sutta*) and its parallels SĀ 957 and SĀ² 190, Vacchagotta presses a classic objection: if there is no permanent *ātman*, what bridges the gap *"when a being has laid down this body and has not yet arisen in another body"*? How does the Buddha answer without smuggling in a transmigrating soul?',
    options: [
      'He declares that rebirth ceases to occur altogether once one rejects an eternal *ātman*',
      'Using the simile of fire burning with fuel—and a flame blown onward by the wind—he declares that when a being lays down this body without having yet arisen in another, *"its fuel is craving (*taṇhupādānaṃ*), for at that time craving is its fuel"* (*taṇhā hissa tasmiṃ samaye upādānaṃ hoti*)',
      'He explains that a tiny luminous homunculus (*gandhabba-ātman*) flies unchanged from corpse to womb without any dependence on craving',
      'He refuses to speak on the topic and walks away silently without answering Vacchagotta',
    ],
    correctIndex: 1,
    correctExplanation:
      'SN 44.9 / SĀ 957 is a pivotal canonical witness on *how rebirth works without an eternal self*. Unlike his silence in SN 44.10 (where Vacchagotta asked the binary *"Is there a self?"*), here Vacchagotta asks a *causal-process* question about rebirth transition—and the Buddha answers directly! Just as fire burns only while supplied with fuel (*sa-upādāna*) and goes out when fuel is exhausted (*anupādāna*)—and just as wind carries a flame across a gap (*"At that time the wind is its fuel"* [*vātaṃ upādānaṃ*])—when a being lays down one body before arising in another, *craving* (*taṇhā*) itself acts as the sustaining *upādāna* ("fuel/clinging") carrying the causal continuum onward, without any permanent *attā* migrating across.',
    teachingTakeaway:
      'SN 44.9 completes the *Avyākata* dossier: the Buddha rejects an immutable transmigrating *ātman*, yet directly answers Vacchagotta’s rebirth question via *taṇhupādāna*—craving as the combustible fuel bridging lives.',
    distractorAnalysis: {
      0: {
        trapName: 'Annihilationist-Rebirth Denial',
        whyTempting: 'Assumes *anattā* entails that death ends all causal continuity for unawakened beings.',
        refutation: 'The Buddha explicitly affirms rebirth continuity for beings *still fueled by craving* (*sa-upādāna*), reserving *anupādāna* liberation solely for arahants.',
      },
      2: {
        trapName: 'Homunculus-Soul Import',
        whyTempting: 'Turns the wind-borne flame into a permanent subtle soul flying independently of conditions.',
        refutation: 'The entire simile works via *upādāna* ("fuel"): a flame has no unchanging essence and continues *solely* in dependence on fuel (*taṇhā*).',
      },
      3: {
        trapName: 'Overgeneralized-Silence Error',
        whyTempting: 'Confuses SN 44.9 with SN 44.10’s silence.',
        refutation: 'In SN 44.9, the Buddha does *not* stay silent—he gives the explicit *taṇhupādāna* flame-and-wind explanation.',
      },
    },
  },
];
