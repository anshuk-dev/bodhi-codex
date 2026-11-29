import type { ExamQuestion } from '../../../types/philosophy.ts';

export const questionsPart2: ExamQuestion[] = [
  {
    id: 'ta-q-151',
    number: 151,
    tier: 'Basic',
    subfield: 'patthana-24-conditions',
    topic: 'Listing & Grouping the 24 Paccayas',
    sourceAnchor: 'Paṭṭhāna (Paccayuddesa)',
    stem: 'Which four conditions appear as the very first quartet opening the Paṭṭhāna’s famous 24-condition recital (Paccayuddesa)?',
    options: [
      'Sahajāta, Aññamañña, Nissaya, and Upanissaya',
      'Kamma, Vipāka, Āhāra, and Indriya',
      'Hetu (root), Ārammaṇa (object), Adhipati (predominance), and Anantara (proximity)',
      'Atthi, Natthi, Vigata, and Avigata',
    ],
    correctIndex: 2,
    correctExplanation:
      'Every traditional Theravāda chanting of the Paccayuddesa begins: "Hetu-paccayo, Ārammaṇa-paccayo, Adhipati-paccayo, Anantara-paccayo..." followed by Samanantara, Sahajāta, Aññamañña, Nissaya, Upanissaya, Purejāta, Pacchājāta, Āsevana, Kamma, Vipāka, Āhāra, Indriya, Jhāna, Magga, Sampayutta, Vippayutta, Atthi, Natthi, Vigata, Avigata.',
    teachingTakeaway:
      'Memorizing the 24 in groups of four (1–4, 5–8, 9–12, 13–16, 17–20, 21–24) locks the canonical sequence permanently.',
    distractorAnalysis: {
      0: {
        trapName: 'Middle-Group Shift',
        whyTempting: 'Those are conditions #6–#9.',
        refutation: 'They follow samanantara in the second quartet.',
      },
      1: {
        trapName: 'Kamma-Group Shift',
        whyTempting: 'Those are conditions #13–#16.',
        refutation: 'They open the second half of the 24-paccaya list.',
      },
      3: {
        trapName: 'Closing-Quartet Inversion',
        whyTempting: 'Those are conditions #21–#24.',
        refutation: 'They close the 24-paccaya recital rather than opening it.',
      },
    },
  },
  {
    id: 'ta-q-152',
    number: 152,
    tier: 'Intermediate',
    subfield: 'patthana-24-conditions',
    topic: 'Six Mental Roots vs. Rootless Cittas',
    sourceAnchor: 'Paṭṭhāna I.1; Abhidhammatthasaṅgaha VIII.13',
    stem: 'In a greed-rooted (lobha-mūla) consciousness, which mental factors exercise hetu-paccaya (root condition) over the consciousness, co-arisen cetasikas, and cittaja-rūpa?',
    options: [
      'Only lobha alone, because moha is merely a passive accompaniment',
      'Both lobha (greed) and moha (delusion), operating concurrently as two simultaneous hetu-paccayas',
      'All 20 co-arisen cetasikas equally',
      'Only past-life kamma',
    ],
    correctIndex: 1,
    correctExplanation:
      'Every lobha-mūla citta is two-rooted (dvihetuka), containing BOTH lobha and moha as active hetu-paccayas! Likewise, dosa-mūla has two roots (dosa + moha), while moha-mūla has one root (moha), and tihetuka wholesome/resultant/kiriya cittas have three roots (alobha + adosa + amoha).',
    teachingTakeaway:
      'Remember that delusion (moha) never takes a holiday in greed or anger—every greed-moment and hatred-moment is simultaneously conditioned by moha-hetu.',
    distractorAnalysis: {
      0: {
        trapName: 'Single-Root Simplification',
        whyTempting: 'Called "greed-rooted" (lobha-mūla) for short.',
        refutation: 'Moha is an akusala-sādhāraṇa universal present in all 12 unwholesome cittas as an active root.',
      },
      2: {
        trapName: 'Hetu–Sahajāta Collapse',
        whyTempting: 'All 20 cetasikas exercise sahajāta-paccaya.',
        refutation: 'Only the 6 roots exercise hetu-paccaya.',
      },
      3: {
        trapName: 'Temporal Root Error',
        whyTempting: 'Past ignorance fuels rebirth.',
        refutation: 'Hetu-paccaya is strictly simultaneous (sahajāta) inside the present cittakkhaṇa.',
      },
    },
  },
  {
    id: 'ta-q-153',
    number: 153,
    tier: 'Advanced',
    subfield: 'patthana-24-conditions',
    topic: 'Ārammaṇa-paccaya Scope Including Paññatti',
    sourceAnchor: 'Paṭṭhāna I.2; Abhidhammatthasaṅgaha VIII.14',
    stem: 'Which single statement accurately captures the status of conceptual designations (paññatti) inside the 24 Paṭṭhāna conditional relations?',
    options: [
      'Paññatti can function as ārammaṇa-paccaya (and ārammaṇādhipati / ārammaṇūpanissaya) for mind-door cittas, yet NEVER as hetu, sahajāta, kamma, or atthi-paccaya',
      'Paññatti exercises all 24 paccayas equally with paramatthas',
      'Paññatti cannot enter any of the 24 paccayas under any circumstance',
      'Paññatti functions exclusively as pacchājāta-paccaya',
    ],
    correctIndex: 0,
    correctExplanation:
      'Because consciousness can take concepts—like "a kasiṇa earth-disk," "living beings" in mettā/karuṇā, or "time/space"—as its object, paññatti genuinely operates as ārammaṇa-paccaya (and even ārammaṇādhipati / ārammaṇūpanissaya when prized!). Yet lacking sabhāva and physical/mental occurrence, paññatti NEVER acts via atthi, sahajāta, or kamma.',
    teachingTakeaway:
      'Think of it practically: loving-kindness (mettā) toward "all beings" is powered by a conceptual object (paññatti) functioning as ārammaṇa-paccaya—yet never makes "beings" an ultimate paramattha!',
    distractorAnalysis: {
      1: {
        trapName: 'Ontological Leveling',
        whyTempting: 'Treating paññatti as fully causal.',
        refutation: 'Paññattis lack sabhāva and cannot exert presence (atthi) or conascence (sahajāta).',
      },
      2: {
        trapName: 'Total Exclusion Fallacy',
        whyTempting: 'Since paññatti isn’t paramattha, students think it never appears in Paṭṭhāna.',
        refutation: 'Abhidhammatthasaṅgaha VIII.14 explicitly lists "paññatti" among the objects exercising ārammaṇa-paccaya!',
      },
      3: {
        trapName: 'Postnascence Misapplication',
        whyTempting: 'Random technical choice.',
        refutation: 'Pacchājāta-paccaya belongs exclusively to citta/cetasikas sustaining bodily rūpa.',
      },
    },
  },
  {
    id: 'ta-q-154',
    number: 154,
    tier: 'Intermediate',
    subfield: 'patthana-24-conditions',
    topic: 'Twenty-Two Indriyas in Indriya-paccaya',
    sourceAnchor: 'Paṭṭhāna I.16; Vibhaṅga Ch. 5',
    stem: 'In Paṭṭhāna’s Indriya-paccaya (faculty condition), why are ONLY 15–20 of the 22 faculties active as indriya-paccaya rather than all 22 (specifically excluding the two sex-faculties and heart-base—wait: which two are excluded from indriya-paccaya)?',
    options: [
      'Eye-faculty and ear-faculty are excluded',
      'Female and male sex-faculties (itthindriya and purisindriya) are excluded because they neither act as bases for consciousness nor produce/sustain other material clusters directly in the manner of rūpa-jīvitindriya or pasādas',
      'Mind-faculty and wisdom-faculty are excluded',
      'Pleasure and pain are excluded',
    ],
    correctIndex: 1,
    correctExplanation:
      'Of the 22 canonical indriyas, 20 act as indriya-paccaya across three modes (sahajāta-indriya for 8 mental faculties + 3 supramundane faculties, purejāta-indriya for the 5 sense-pasādas, and rūpa-jīvitindriya for kammaja-kalāpas). The two physical sex-faculties (itthindriya, purisindriya) are excluded from indriya-paccaya because they merely mark sexual differentiation without governing consciousness or sustaining kalāpa vitality!',
    teachingTakeaway:
      'Notice the clinical functionalism of Paṭṭhāna: sex-rūpa defines morphological differentiation, not cognitive/vital governance (indriya-paccaya).',
    distractorAnalysis: {
      0: {
        trapName: 'Pasāda Exclusion Error',
        whyTempting: 'Sense organs are physical.',
        refutation: 'The 5 sense-faculties actively govern their respective sense-consciousnesses via vatthu-purejāta-indriya-paccaya.',
      },
      2: {
        trapName: 'Mental-Faculty Inversion',
        whyTempting: 'None.',
        refutation: 'Manindriya (citta) and paññindriya are among the strongest sahajāta-indriyas.',
      },
      3: {
        trapName: 'Feeling Exclusion Error',
        whyTempting: 'Feelings seem passive.',
        refutation: 'All 5 feeling faculties (sukha, dukkha, somanassa, domanassa, upekkhā) exercise sahajāta-indriya-paccaya.',
      },
    },
  },
  {
    id: 'ta-q-155',
    number: 155,
    tier: 'Advanced',
    subfield: 'patthana-24-conditions',
    topic: 'Purejāta-paccaya Two Sub-Modes',
    sourceAnchor: 'Paṭṭhāna I.10; Abhidhammatthasaṅgaha VIII.19',
    stem: 'Into what two distinct sub-relations does Abhidhamma divide Prenascence Condition (purejāta-paccaya)?',
    options: [
      'Kamma-purejāta and Citta-purejāta',
      'Past-life purejāta and Future-life purejāta',
      'Base-prenascence (vatthu-purejāta: the 6 physical bases supporting later cittas) and Object-prenascence (ārammaṇa-purejāta: present physical sense-objects supporting later sense/mind-door cittas)',
      'Wholesome-purejāta and Unwholesome-purejāta',
    ],
    correctIndex: 2,
    correctExplanation:
      'Purejāta-paccaya operates strictly across two physical-to-mental channels: (1) vatthu-purejāta (pre-arisen eye, ear, nose, tongue, body, or heart-base supporting subsequent cittas), and (2) ārammaṇa-purejāta (pre-arisen present colors, sounds, odors, tastes, tangibles—or all 18 nipphanna-rūpas at the mind-door—serving as objects for later cittas).',
    teachingTakeaway:
      'Notice that BOTH sub-modes of purejāta move strictly FROM physical rūpa TO mental nāma—never from mind to mind!',
    distractorAnalysis: {
      0: {
        trapName: 'Origin-Mode Mix-Up',
        whyTempting: 'Kamma and citta are material origins.',
        refutation: 'The two modes of purejāta are vatthu (base) and ārammaṇa (object), not kamma/citta.',
      },
      1: {
        trapName: 'Temporal Confusion',
        whyTempting: 'Purejāta means prior-born.',
        refutation: 'Both vatthu and object must STILL BE PRESENT during their 17-moment lifespan—past-life/future-life objects cannot be purejāta!',
      },
      3: {
        trapName: 'Ethical Misattribution',
        whyTempting: 'Ethical distinctions are ubiquitous.',
        refutation: 'All rūpa acting as purejāta is avyākata.',
      },
    },
  },
  {
    id: 'ta-q-156',
    number: 156,
    tier: 'Expert',
    subfield: 'patthana-24-conditions',
    topic: 'Vatthārammaṇa-purejāta at Death',
    sourceAnchor: 'Paṭṭhāna (Vatthu-purejāta); Abhidhammatthasaṅgaha IV.32 / VIII.19',
    stem: 'In a subtle edge case discussed in Abhidhamma commentaries, what unique situation occurs when a dying person’s heart-base (hadayavatthu) itself becomes the object of their mind-door cognition right before death?',
    options: [
      'The heart-base functions as vatthu-purejāta (base), ārammaṇa-purejāta (object), vippayutta, and atthi simultaneously—the single case where base and object coincide in the same physical cluster',
      'The heart-base ceases to be rūpa and turns into Nibbāna',
      'Hadayavatthu becomes identical with paṭisandhi-citta',
      'Mind-door cognition freezes permanently',
    ],
    correctIndex: 0,
    correctExplanation:
      'Ordinarily, the physical base (vatthu) and the cognitive object (ārammaṇa) are distinct; yet if a meditator or dying mind directly contemplates the currently persisting hadayavatthu (or its fading physical state) via manodvāra-vīthi, that exact heart-base serves simultaneously as BOTH vatthu-purejāta AND ārammaṇa-purejāta!',
    teachingTakeaway:
      'Notice also why a dying being’s last 17 moments before cuti run on the final kammaja hadayavatthu generated at the 17th-before-last moment.',
    distractorAnalysis: {
      1: {
        trapName: 'Element Transmutation Myth',
        whyTempting: 'Near-death mystification.',
        refutation: 'Physical rūpa never turns into unconditioned Nibbāna.',
      },
      2: {
        trapName: 'Mind–Matter Identity Error',
        whyTempting: 'They coincide at conception.',
        refutation: 'Hadayavatthu is rūpa and paṭisandhi is nāma; they remain distinct paramatthas.',
      },
      3: {
        trapName: 'Cessation Confusion',
        whyTempting: 'Death approaches.',
        refutation: 'Cittavīthi continues running until cuti-citta dissolves.',
      },
    },
  },
  {
    id: 'ta-q-157',
    number: 157,
    tier: 'Intermediate',
    subfield: 'patthana-24-conditions',
    topic: 'Pakatūpanissaya vs. Nānākkhaṇika-Kamma',
    sourceAnchor: 'Paṭṭhāna I.9, I.13; Abhidhammatthasaṅgaha VIII.18–19',
    stem: 'How does Natural Decisive Support (pakatūpanissaya-paccaya) differ from Asynchronous Kamma Condition (nānākkhaṇika-kamma-paccaya)?',
    options: [
      'Pakatūpanissaya applies only to animals; nānākkhaṇika-kamma applies only to devas',
      'Nānākkhaṇika-kamma links ONLY past ethical volition (cetanā) directly to its own future vipāka or kammaja-rūpa, whereas pakatūpanissaya allows almost any past mental state, habit, climate, food, friend, or even opposing ethical state to powerfully predispose future active javanas',
      'Nānākkhaṇika-kamma is simultaneous; pakatūpanissaya is exclusively postnascent',
      'They are exact synonyms',
    ],
    correctIndex: 1,
    correctExplanation:
      'Nānākkhaṇika-kamma-paccaya is strictly narrow: past kusala/akusala cetanā directly producing its own resultant vipāka or kammaja-rūpa. Pakatūpanissaya-paccaya is vastly broader: past faith, greed, anger, good teachers, healthy food, or hot weather acting as strong indirect motivational/environmental inducements shaping future active kusala or akusala javanas (e.g., past pride inducing remorse or wholesome study)!',
    teachingTakeaway:
      'Never reduce all psychological, social, and environmental conditioning to "kamma"—most of how environment, friends, and habits shape your next choice operates via pakatūpanissaya-paccaya!',
    distractorAnalysis: {
      0: {
        trapName: 'Realm Restriction Error',
        whyTempting: 'Random.',
        refutation: 'Both apply across realms.',
      },
      2: {
        trapName: 'Temporal Reversal',
        whyTempting: 'Sahajāta-kamma is simultaneous.',
        refutation: 'Nānākkhaṇika literally means "different-moment" (asynchronous), and neither is postnascent.',
      },
      3: {
        trapName: 'Synonym Collapse',
        whyTempting: 'Past kamma can ALSO act as pakatūpanissaya.',
        refutation: 'While a past kamma can exert BOTH nānākkhaṇika-kamma (toward its vipāka) and pakatūpanissaya (toward later javanas), their mechanisms and targets are distinct.',
      },
    },
  },
  {
    id: 'ta-q-158',
    number: 158,
    tier: 'Intermediate',
    subfield: 'patthana-24-conditions',
    topic: 'Sahajāta vs. Aññamañña Limitation on Cittaja-Rūpa',
    sourceAnchor: 'Paṭṭhāna I.6–7; Abhidhammatthasaṅgaha VIII.16–17',
    stem: 'When a wholesome mind generates smiling bodily posture (cittaja-rūpa) at the same moment, which condition connects the mind to that matter—and why is Aññamañña-paccaya excluded?',
    options: [
      'Both sahajāta and aññamañña connect them equally',
      'Sahajāta-paccaya (and nissaya/atthi/vippayutta) connects citta to cittaja-rūpa, while aññamañña (mutuality) is EXCLUDED because cittaja-rūpa does not reciprocally condition the arising of that citta',
      'Only purejāta connects them',
      'Only āsevana connects them',
    ],
    correctIndex: 1,
    correctExplanation:
      'Mutuality (aññamañña) requires strict bidirectional symmetry (like the 3 poles of a tripod). Citta + cetasikas cause cittaja-rūpa via sahajāta, yet cittaja-rūpa does not cause citta in return—so it is sahajāta WITHOUT aññamañña! (By contrast, inside citta+cetasikas, inside the 4 mahābhūtas, and between nāma and hadayavatthu at paṭisandhi, aññamañña DOES hold.)',
    teachingTakeaway:
      'Think of one-way co-arising vs. mutual co-arising: a lamp and its shadow arise together (sahajāta), yet the shadow doesn’t produce the lamp (no aññamañña).',
    distractorAnalysis: {
      0: {
        trapName: 'Over-Symmetrizing Mind and Matter',
        whyTempting: 'They arise at the exact same instant.',
        refutation: 'Simultaneity (sahajāta) does not imply reciprocal dependence (aññamañña).',
      },
      2: {
        trapName: 'Direction Error',
        whyTempting: 'Purejāta is matter-mind.',
        refutation: 'Purejāta runs from earlier sense-base/object to later mind, not from mind to co-arisen cittaja-rūpa.',
      },
      3: {
        trapName: 'Javana-Only Confusion',
        whyTempting: 'Javana generates strong cittaja-rūpa.',
        refutation: 'Āsevana links sequential javana minds to each other, not mind to matter.',
      },
    },
  },
  {
    id: 'ta-q-159',
    number: 159,
    tier: 'Advanced',
    subfield: 'patthana-24-conditions',
    topic: 'Kamma-Conditions of Lokuttara Magga → Phala',
    sourceAnchor: 'Paṭṭhāna; Abhidhammatthasaṅgaha IV.24, VIII.19',
    stem: 'In the supramundane appanā-vīthi, what makes the conditional link from Magga-citta (Path) to the immediately following Phala-citta (Fruition) unique among all kamma-vipāka relations in Theravāda?',
    options: [
      'Magga takes 100 years to ripen into Phala',
      'Magga-citta is "akālika" (immediately fruitful): its cetanā conditions the immediately next mind-moment Phala-citta simultaneously through BOTH anantara-paccaya and instantaneous nānākkhaṇika-kamma-paccaya with zero delay',
      'Magga produces Phala via pacchājāta-paccaya',
      'Phala precedes Magga in time',
    ],
    correctIndex: 1,
    correctExplanation:
      'Every mundane kamma waits at least some temporal/process distance (or lifetimes) before producing vipāka; ONLY lokuttara magga-citta produces its vipāka (phala-citta) in the VERY NEXT mind-moment via both anantara-paccaya AND nānākkhaṇika-kamma-paccaya—which is why the Dhamma is praised as "akālika" (giving immediate fruit without delay)!',
    teachingTakeaway:
      'Even "akālika" in the classic Dhamma chant has an exact Abhidhamma proof: Magga (moment N) → Phala (moment N+1)!',
    distractorAnalysis: {
      0: {
        trapName: 'Mundane Delay Projection',
        whyTempting: 'Most kamma waits across lives.',
        refutation: 'Supramundane path-kamma produces fruition immediately without delay.',
      },
      2: {
        trapName: 'Matter-Domain Error',
        whyTempting: 'Random.',
        refutation: 'Pacchājāta conditions physical matter, not mental phala-citta.',
      },
      3: {
        trapName: 'Sequence Inversion',
        whyTempting: 'None.',
        refutation: 'Fruition can never precede Path.',
      },
    },
  },
  {
    id: 'ta-q-160',
    number: 160,
    tier: 'Basic',
    subfield: 'patthana-24-conditions',
    topic: 'Three Components of Any Conditional Matrix',
    sourceAnchor: 'Paṭṭhāna-aṭṭhakathā',
    stem: 'In Paṭṭhāna commentary methodology, what are the three analytical terms identified when examining any specific conditional relation (such as hetu-paccaya)?',
    options: [
      'Past, present, and future',
      'Paccaya (the conditioning dhamma), Paccayuppanna (the conditioned dhamma), and Paccanīka (what stands outside that relation)',
      'Sīla, Samādhi, and Paññā',
      'Birth, aging, and death',
    ],
    correctIndex: 1,
    correctExplanation:
      'To master any of the 24 conditions, traditional Burmese/Sri Lankan Paṭṭhāna study specifies three elements: Paccaya (which dhammas act as this condition), Paccayuppanna (which dhammas arise/persist dependent on it), and Paccanīka (which dhammas fall outside the conditioned or conditioning set—e.g., Nibbāna is always outside paccayuppanna!).',
    teachingTakeaway:
      'Notice the invariant theorem: Nibbāna can be a *paccaya* (specifically ārammaṇa/ārammaṇādhipati/ārammaṇūpanissaya), yet Nibbāna is ALWAYS *paccanīka* with respect to *paccayuppanna* because Nibbāna is never conditionally produced!',
    distractorAnalysis: {
      0: {
        trapName: 'Temporal Triad Swap',
        whyTempting: 'Threefold scheme.',
        refutation: 'Not the three analytic terms of a Paṭṭhāna relation.',
      },
      2: {
        trapName: 'Path Training Swap',
        whyTempting: 'Visuddhimagga triad.',
        refutation: 'Not Paṭṭhāna relational anatomy.',
      },
      3: {
        trapName: 'Nidāna Subset',
        whyTempting: 'Dependent origination.',
        refutation: 'Not the three terms of a paccaya specification.',
      },
    },
  },
  {
    id: 'ta-q-161',
    number: 161,
    tier: 'Intermediate',
    subfield: 'patthana-24-conditions',
    topic: 'Why Āsevana Never Applies to Vipāka or Magga',
    sourceAnchor: 'Paṭṭhāna I.12; Abhidhammatthasaṅgaha VIII.19',
    stem: 'Which classes of consciousness are EXCLUDED from functioning as āsevana-paccaya (repetition condition)?',
    options: [
      'Unwholesome greed-rooted javanas',
      'All resultant (vipāka) moments, adverting/determining functionals (āvajjana/voṭṭhapana), and supramundane magga-citta (which lasts only 1 moment)—since āsevana operates strictly across repeated homogeneous mundane or kiriya javanas (and path-preceding anuloma/gotrabhū)',
      'Mahākusala javanas',
      'Jhāna javanas',
    ],
    correctIndex: 1,
    correctExplanation:
      'Āsevana requires sequential repetition of homogeneous active impulsion (javana) moments: mundane kusala, akusala, and Arahant kiriya javanas (2nd through 7th conditioned by 1st through 6th, plus gotrabhū/vodāna conditioned by anuloma). Vipāka is passive (e.g., 2nd tadārammaṇa is NOT strengthened by 1st via āsevana!), āvajjana occurs once, and magga occurs strictly once without repeating!',
    teachingTakeaway:
      'Notice that subtle distinction: 2 tadārammaṇas occur back to back, yet the 1st does NOT condition the 2nd via āsevana because tadārammaṇa is passive vipāka, not active javana!',
    distractorAnalysis: {
      0: {
        trapName: 'Moral Bias Error',
        whyTempting: 'Repetition sounds like virtuous practice.',
        refutation: 'Akusala javanas powerfully reinforce each other via āsevana—that’s how bad habits compound!',
      },
      2: {
        trapName: 'Wholesome Exclusion Error',
        whyTempting: 'None.',
        refutation: 'Mahākusala javanas 1–7 are paradigmatic examples of āsevana.',
      },
      3: {
        trapName: 'Jhāna Exclusion Error',
        whyTempting: 'Jhāna feels still.',
        refutation: 'Within appanā-jhāna, each successive jhāna javana strengthens the next via āsevana.',
      },
    },
  },
  {
    id: 'ta-q-162',
    number: 162,
    tier: 'Advanced',
    subfield: 'patthana-24-conditions',
    topic: 'Nissaya vs. Sahajāta Distinction',
    sourceAnchor: 'Paṭṭhāna I.8; Abhidhammatthasaṅgaha VIII.16',
    stem: 'Why does Paṭṭhāna distinguish Support Condition (nissaya-paccaya) from Conascence Condition (sahajāta-paccaya) even though both support co-present phenomena?',
    options: [
      'Nissaya is strictly mental while sahajāta is strictly physical',
      'Nissaya is broader than sahajāta: it includes BOTH conascent support (sahajāta-nissaya, where A and B arise together) AND prenascent physical-base support (vatthu-purejāta-nissaya, where eye-base arose earlier than eye-consciousness)',
      'Sahajāta is broader than nissaya because it includes past kamma',
      'Nissaya applies only to Nibbāna',
    ],
    correctIndex: 1,
    correctExplanation:
      'Think of nissaya as "the ground/canvas on which something stands." Sometimes the ground arises at the exact same moment as the supported phenomenon (sahajāta-nissaya: mahābhūtas supporting derived matter, citta-cetasikas supporting each other); other times the ground arose earlier and remains standing (vatthu-purejāta-nissaya: eye-base supporting seeing). Hence Nissaya > Sahajāta!',
    teachingTakeaway:
      'Keep the strict inclusion chain clear: Aññamañña ⊂ Sahajāta ⊂ Nissaya ⊂ Atthi/Avigata.',
    distractorAnalysis: {
      0: {
        trapName: 'Domain Split Error',
        whyTempting: 'Dualities.',
        refutation: 'Both apply to mind and matter.',
      },
      2: {
        trapName: 'Subset Reversal',
        whyTempting: 'Confusing nissaya with aññamañña.',
        refutation: 'Past kamma is neither sahajāta nor nissaya; and nissaya is wider than sahajāta.',
      },
      3: {
        trapName: 'Unconditioned Misplacement',
        whyTempting: 'Sounding foundational.',
        refutation: 'Nibbāna never acts as nissaya-paccaya (only as ārammaṇa/adhipati/upanissaya).',
      },
    },
  },
  {
    id: 'ta-q-163',
    number: 163,
    tier: 'Expert',
    subfield: 'patthana-24-conditions',
    topic: 'Jhāna-paccaya Excluding Ten Sense-Consciousnesses',
    sourceAnchor: 'Paṭṭhāna I.17; Abhidhammatthasaṅgaha VIII.20',
    stem: 'In Paṭṭhāna’s Jhāna-paccaya (defined broadly as close contemplation/inspection of an object by the 7 jhāna-factors: vitakka, vicāra, pīti, sukha, domanassa, upekkhā, ekaggatā), which ten consciousnesses are COMPLETELY EXCLUDED from Jhāna-paccaya?',
    options: [
      'The 8 lokuttara cittas',
      'The 10 five-sense-consciousnesses (dvi-pañca-viññāṇa), because their fleeting, passive reception is too weak for sustained "close contemplation" (upanijjhāna)—even though they contain ekaggatā and vedanā',
      'All 12 akusala cittas',
      'The 4 arūpa-jhāna cittas',
    ],
    correctIndex: 1,
    correctExplanation:
      'In a subtle Abhidhamma rule (Abhidhammatthasaṅgaha VIII.20), the 10 dvi-pañca-viññāṇas contain ekaggatā and feeling, yet commentaries note they are too fleeting and passive to exercise true "jhāna-upanijjhāna" (close mental gaze), and similarly they lack magga-paccaya (since they are rootless, passive, non-directional)! By contrast, ALL active cittas—including akusala cittas!—exercise jhāna-paccaya via micchā/sammā factors.',
    teachingTakeaway:
      'Notice the parity between Jhāna-paccaya and Magga-paccaya: both skip the 10 bare sense-consciousnesses (too weak/rootless) while including active akusala and kusala cittas!',
    distractorAnalysis: {
      0: {
        trapName: 'Supramundane Exclusion Error',
        whyTempting: 'Thinking jhāna is strictly mundane.',
        refutation: 'All 8/40 lokuttara cittas explicitly carry jhāna factors.',
      },
      2: {
        trapName: 'Akusala Exclusion Error',
        whyTempting: 'Jhāna sounds purely wholesome.',
        refutation: 'Remember Paṭṭhāna’s functional realism: intense angry fixation (dosa + domanassa + vitakka + ekaggatā) IS a powerful mode of wrong jhāna-paccaya!',
      },
      3: {
        trapName: 'Arūpa Exclusion Error',
        whyTempting: 'Arūpa goes beyond rūpa-jhāna.',
        refutation: 'Arūpa cittas still contain the 2 fifth-jhāna factors (upekkhā + ekaggatā).',
      },
    },
  },
  {
    id: 'ta-q-164',
    number: 164,
    tier: 'Intermediate',
    subfield: 'patthana-24-conditions',
    topic: 'Atthi-paccaya Five Sub-Divisions',
    sourceAnchor: 'Paṭṭhāna I.21; Abhidhammatthasaṅgaha VIII.22',
    stem: 'Which five sub-varieties constitute the Presence Condition (atthi-paccaya) in the Paṭṭhāna Niddesa?',
    options: [
      'Root, object, proximity, repetition, and kamma',
      'Conascence (sahajāta), Prenascence (purejāta), Postnascence (pacchājāta), Material Nutriment (āhāra), and Material Life-Faculty (rūpa-jīvitindriya)',
      'Past, present, future, space, and Nibbāna',
      'Eye, ear, nose, tongue, and body',
    ],
    correctIndex: 1,
    correctExplanation:
      'Whenever one thing supports another simply by being presently existent alongside it, it falls into one of Atthi-paccaya’s five canonical channels: sahajāta (arisen together), purejāta (arisen earlier and still present), pacchājāta (arisen later supporting still-present older matter), kabaḷīkārāhāra (nutritive essence sustaining bodily kalāpas), and rūpa-jīvitindriya (preserving kamma-born kalāpas).',
    teachingTakeaway:
      'Knowing these 5 sub-classes shows how cleanly Atthi-paccaya serves as one of Anuruddha’s four master headings in Ch. VIII.',
    distractorAnalysis: {
      0: {
        trapName: 'Sequential Inclusion Error',
        whyTempting: 'Core paccayas.',
        refutation: 'Anantara and nānākkhaṇika-kamma depend on *cessation* (natthi/vigata), not presence (atthi).',
      },
      2: {
        trapName: 'Ontological Category List',
        whyTempting: '5 categories.',
        refutation: 'Not the 5 sub-types of atthi-paccaya.',
      },
      3: {
        trapName: 'Sense-Base Reduction',
        whyTempting: 'Sense bases are purejāta-atthi.',
        refutation: 'They cover only part of one sub-class (vatthu-purejāta).',
      },
    },
  },
  {
    id: 'ta-q-165',
    number: 165,
    tier: 'Basic',
    subfield: 'patthana-24-conditions',
    topic: 'Natthi & Vigata Condition Example',
    sourceAnchor: 'Paṭṭhāna I.22–23',
    stem: 'Why does the Paṭṭhāna classify the immediately preceding mind-moment as conditioning the next mind-moment through "Absence Condition" (natthi-paccaya) and "Disappearance Condition" (vigata-paccaya)?',
    options: [
      'Because previous thoughts stay permanently inside the skull',
      'Because only by ceasing and vacating the single-moment stream (cittakkhaṇa) does the prior consciousness make room for the next consciousness to arise',
      'Because non-existence creates physical matter out of nothing',
      'Because Nibbāna ceases every moment',
    ],
    correctIndex: 1,
    correctExplanation:
      'Under the ekacittakkhaṇika law, two cittas can never occupy the same instant. Therefore, the just-ceased consciousness enables its successor precisely by disappearing (vigata) and becoming absent (natthi)—like a departing actor clearing the stage so the next actor can enter.',
    teachingTakeaway:
      'Absence (natthi) in Paṭṭhāna is NOT "something coming from nothing"—it is the specific causal clearance left by an immediately ceased mental event!',
    distractorAnalysis: {
      0: {
        trapName: 'Persistence Error',
        whyTempting: 'Memory retention.',
        refutation: 'Directly contradicts natthi/vigata.',
      },
      2: {
        trapName: 'Ex Nihilo Distortion',
        whyTempting: '"Absence condition" sounds like creation out of nothing.',
        refutation: 'Natthi-paccaya operates solely between contiguous mental events (anantara), never ex nihilo.',
      },
      3: {
        trapName: 'Conditioning Nibbāna',
        whyTempting: 'None.',
        refutation: 'Nibbāna neither arises nor disappears.',
      },
    },
  },
  {
    id: 'ta-q-166',
    number: 166,
    tier: 'Advanced',
    subfield: 'patthana-24-conditions',
    topic: 'Ledi Sayadaw’s Paṭṭhānuddesa-dīpanī',
    sourceAnchor: 'Paṭṭhānuddesa-dīpanī (Ledi Sayadaw)',
    stem: 'Why did Ledi Sayadaw compose the Paṭṭhānuddesa-dīpanī ("Manual of the Paṭṭhāna Conditional Relations") in modern Burma?',
    options: [
      'To replace the 24 paccayas with 4 Western Aristotelian causes',
      'To distill the immense combinatorial ocean of the canonical Paṭṭhāna into clear, systematic definitions and mental-process diagrams accessible to ordinary monks and lay vipassanā practitioners',
      'To argue that the Paṭṭhāna is a late forgery',
      'To defend Sarvāstivāda 6 hetus against Theravāda',
    ],
    correctIndex: 1,
    correctExplanation:
      'Historically, the canonical Paṭṭhāna’s combinatorial expanse intimidated all but specialist scholars; Ledi Sayadaw’s Paṭṭhānuddesa-dīpanī unlocked each of the 24 paccayas by pinning down paccaya, paccayuppanna, and paccanīka clearly so meditators could apply conditional insight directly to daily experience.',
    teachingTakeaway:
      'Ledi Sayadaw turned the Mahāpakaraṇa from an unread monument into a living Burmese philosophical and contemplative handbook.',
    distractorAnalysis: {
      0: {
        trapName: 'Western Reductionism',
        whyTempting: 'Aristotle’s 4 causes are often compared.',
        refutation: 'Ledi preserved all 24 canonical Paṭṭhāna relations faithfully.',
      },
      2: {
        trapName: 'Canon Rejection Myth',
        whyTempting: 'None.',
        refutation: 'Ledi deeply revered Paṭṭhāna as the summit of the Buddha’s wisdom.',
      },
      3: {
        trapName: 'Sectarian Reversal',
        whyTempting: 'None.',
        refutation: 'Ledi was thoroughly Vibhajjavāda Theravādin.',
      },
    },
  },

  // Subfield 6: Kathāvatthu Logic & Debates (Q167 - Q196)
  {
    id: 'ta-q-167',
    number: 167,
    tier: 'Intermediate',
    subfield: 'kathavatthu-logic',
    topic: 'Kathāvatthu Debate on Whether Everything Is Past Kamma',
    sourceAnchor: 'Kathāvatthu XVII.3 (Sabbaṃ idaṃ kammato ti kathā)',
    stem: 'In Kathāvatthu XVII.3, how does the Theravādin respond to the deterministic sectarian view that "everything a person experiences—including every present moral choice—is wholly caused by past kamma" (pubbekatahetuvāda)?',
    options: [
      'By endorsing total karmic fatalism',
      'By refuting it as contradicting the Noble Eightfold Path and present volitional agency—showing that if present kusala/akusala javanas were purely forced by past kamma, present moral effort and liberation would collapse into determinism',
      'By denying that past kamma produces pleasant/painful sensory vipāka',
      'By claiming present actions are uncaused random accidents',
    ],
    correctIndex: 1,
    correctExplanation:
      'Consistent with the Titthāyatana Sutta (AN 3.61), Kathāvatthu XVII.3 refutes pan-karmic determinism (Rājagirikas/Siddhatthikas): past kamma produces *vipāka* (sensory pleasure/pain, rebirth base), NOT present active *javana* choices (kusala/akusala kamma), which arise through present conditions including wise attention and effort!',
    teachingTakeaway:
      'This is one of Buddhism’s most liberating philosophical distinctions: past kamma dictates your *vipāka* weather, never your present *javana* steering!',
    distractorAnalysis: {
      0: {
        trapName: 'Fatalist Confusion',
        whyTempting: 'Folk karma rhetoric.',
        refutation: 'Kathāvatthu rejects pubbekatahetuvāda emphatically.',
      },
      2: {
        trapName: 'Kamma-Denial Overcorrection',
        whyTempting: 'Rejecting determinism.',
        refutation: 'Theravāda affirms past kamma produces vipāka, while preserving present agency in javana.',
      },
      3: {
        trapName: 'Ahetuvāda Error',
        whyTempting: 'Denying determinism.',
        refutation: 'Present javana is still conditioned (by pakatūpanissaya, yoniso manasikāra, ārammaṇa), never uncaused.',
      },
    },
  },
  {
    id: 'ta-q-168',
    number: 168,
    tier: 'Advanced',
    subfield: 'kathavatthu-logic',
    topic: 'Kathāvatthu on Whether Two Consciousnesses Can Co-Arise',
    sourceAnchor: 'Kathāvatthu-aṭṭhakathā; Milindapañha',
    stem: 'Why does Theravāda polemics (e.g., against Mahāsāṃghika / Sarvāstivāda parallel consciousness theories) insist that two cittas CANNOT arise concurrently in a single continuum?',
    options: [
      'Because only 1 cetasika exists per person',
      'Because consciousness is defined by singular functional unity per cittakkhaṇa (ekacittakkhaṇika), conditioned sequentially by anantara-paccaya—so allowing two simultaneous cittas would destroy moral unity of mind-moment and fracture a single stream into two separate beings',
      'Because physical matter blocks a second consciousness',
      'Because Arahants have zero consciousness while alive',
    ],
    correctIndex: 1,
    correctExplanation:
      'Under Theravāda’s anantara-paccaya architecture, one mind-moment clears out (natthi/vigata) for the next. Allowing two simultaneous cittas in one stream (as later Yogācāra did with ālaya + manas + 6 pravṛtti-vijñānas) would break single-stream anantara ordering and imply simultaneous competing subjects.',
    teachingTakeaway:
      'This single axiom (ekacittakkhaṇika) separates Theravāda’s serial cognitive model cleanly from Yogācāra’s multi-layered parallel model.',
    distractorAnalysis: {
      0: {
        trapName: 'Cetasika-Count Blunder',
        whyTempting: 'Singularity.',
        refutation: 'Dozens of cetasikas co-arise simultaneously with 1 citta; only *cittas* are singular per instant.',
      },
      2: {
        trapName: 'Physical Obstruction Myth',
        whyTempting: 'Matter has spatial resistance.',
        refutation: 'Even in immaterial arūpaloka (zero matter), strictly ONE citta arises at a time!',
      },
      3: {
        trapName: 'Annihilationist Distortion',
        whyTempting: 'Confusing sa-upādisesa with cessation.',
        refutation: 'Living Arahants have continuous active kiriya and vipāka cittas.',
      },
    },
  },
  {
    id: 'ta-q-169',
    number: 169,
    tier: 'Intermediate',
    subfield: 'kathavatthu-logic',
    topic: 'Kathāvatthu on Transference of Merit (Patti-dāna) vs. Transferring Kamma',
    sourceAnchor: 'Kathāvatthu VII.6 (Ito dinna-kathā); Khuddakapāṭha 7',
    stem: 'In Kathāvatthu VII.6, what subtle distinction does Theravāda maintain regarding offerings and "sharing merit" (pattidāna) with departed hungry ghosts (petas)?',
    options: [
      'Physical food literally flies into the peta’s mouth, or one’s own kamma is subtracted and handed over',
      'A donor cannot physically teleport food or subtract/transfer their own cetanā to another stream; rather, witnessing and rejoicing in the wholesome gift (pattānumodanā) generates a fresh wholesome kusala citta INSIDE the peta’s own mental stream, producing immediate fortunate relief',
      'Sharing merit has zero effect whatsoever on any beings',
      'Only Vedic priests can transfer merit',
    ],
    correctIndex: 1,
    correctExplanation:
      'In Kathāvatthu VII.6, Theravāda rejects crude literalism ("food/robes from here directly nourish beings there" as material transfer) while preserving canonical Tirokuḍḍa Sutta efficacy: the donor’s gift acts as an inspiring object (ārammaṇa / pakatūpanissaya) triggering joyful appreciation (anumodanā-kusala) in the peta’s own mind—so merit multiplies like lighting a second candle rather than splitting a pie!',
    teachingTakeaway:
      'This explains why Theravāda calls it "anumodanā" (rejoicing in merit) rather than violating personal kamma autonomy.',
    distractorAnalysis: {
      0: {
        trapName: 'Crude Material/Substance Transfer',
        whyTempting: 'Popular ritual phrasing ("sending food to ancestors").',
        refutation: 'Kv VII.6 explicitly refutes literal material/karmic substance transfer.',
      },
      2: {
        trapName: 'Ultra-Individualistic Dismissal',
        whyTempting: 'Reading "beings are heirs of their own kamma" rigidly.',
        refutation: 'Theravāda affirms petas genuinely benefit—precisely through generating their own joyful anumodanā kusala!',
      },
      3: {
        trapName: 'Brahmanical Śrāddha Import',
        whyTempting: 'Ancestral rites exist in Hinduism.',
        refutation: 'Buddhist pattidāna rejects priestly mediation.',
      },
    },
  },
  {
    id: 'ta-q-170',
    number: 170,
    tier: 'Advanced',
    subfield: 'kathavatthu-logic',
    topic: 'Kathāvatthu on Whether Unconditioned Elements Are Multiple',
    sourceAnchor: 'Kathāvatthu VI.1–6',
    stem: 'In Book VI of the Kathāvatthu, against sects proposing multiple unconditioned entities—such as Pratisaṃkhyā-nirodha, Apratisaṃkhyā-nirodha, Space (Ākāśa), Dependent Origination itself, or the Four Noble Truths as unconditioned—what does Theravāda defend?',
    options: [
      'Seven unconditioned elements',
      'Strictly ONE unconditioned element (Nibbāna)—arguing that space is a limiting material boundary (pariccheda), Dependent Origination is a law governing conditioned dhammas, and Nibbāna alone is asaṅkhata',
      'Zero unconditioned elements',
      'Three unconditioned elements identical to Sarvāstivāda',
    ],
    correctIndex: 1,
    correctExplanation:
      'Kathāvatthu VI.1–6 systematically strikes down every attempt to multiply unconditioned realities: neither paṭiccasamuppāda (VI.2), nor the Four Truths as a group (VI.3), nor space (VI.6), nor cessations/niyāma are separate asaṅkhata dhammas. If there were two unconditioned elements, one would differ from Nibbāna or Nibbāna would not be uniquely ultimate.',
    teachingTakeaway:
      'Theravāda = 1 Asaṅkhata (Nibbāna); Sarvāstivāda = 3 Asaṃskṛtas (ākāśa + 2 nirodhas); Yogācāra = 6 Asaṃskṛtas.',
    distractorAnalysis: {
      0: {
        trapName: 'Arbitrary Number',
        whyTempting: '7 Abhidhamma books.',
        refutation: 'Strictly 1 unconditioned paramattha in Theravāda.',
      },
      2: {
        trapName: 'Sautrāntika Projection',
        whyTempting: 'Sautrāntikas deny positive asaṃskṛta dharmas.',
        refutation: 'Theravāda firmly affirms Nibbāna as a real unconditioned paramattha.',
      },
      3: {
        trapName: 'Vaibhāṣika Hybrid',
        whyTempting: '3 asaṃskṛtas is the famous Abhidharma textbook count.',
        refutation: 'That 3-fold count is Sarvāstivāda-Vaibhāṣika, explicitly refuted in Kv VI.',
      },
    },
  },
  {
    id: 'ta-q-171',
    number: 171,
    tier: 'Expert',
    subfield: 'kathavatthu-logic',
    topic: 'Kathāvatthu Debate on "The Saṅgha Accepts Gifts" (Dakkhināvisuddhi)',
    sourceAnchor: 'Kathāvatthu XVII.6–10; XVIII.3',
    stem: 'In Kathāvatthu XVII.6–8, against Vetulyakas ("Mahāsuññatāvādins") who claimed that the Saṅgha in the ultimate sense cannot accept gifts or enjoy food because the real Saṅgha is purely an abstract supramundane path-state, what Vibhajjavāda balance does Theravāda defend?',
    options: [
      'That only statues can accept monastic donations',
      'That while "Saṅgha" as a collective noun is conventional (paññatti), the Noble Saṅgha consists of real living human practitioners (cattāri purisayugāni aṭṭha purisapuggalā) whose bodily/mental faculties genuinely receive requisites—rejecting Vetulyaka hyper-transcendental docetism',
      'That the Saṅgha is an unconditioned substance',
      'That giving gifts to monks yields no merit',
    ],
    correctIndex: 1,
    correctExplanation:
      'The Vetulyakas (early proto-Mahāyāna docetic radicalists) argued that since the true Ariya Saṅgha is supramundane (lokuttara magga-phala), an earthly monk eating rice is not the Saṅgha receiving a gift! Theravāda counters (Kv XVII.6–8) that the Ariya Saṅgha IS embodied by the four pairs/eight individuals who live in human bodies, practice Vinaya, and experience real conditioned requisites.',
    teachingTakeaway:
      'Look at the anti-docetic consistency across Kathāvatthu: just as Gotama really walked and spoke on earth (XVIII.1–2), the Ariya Saṅgha really eats almsfood in Sri Lanka and India!',
    distractorAnalysis: {
      0: {
        trapName: 'Idol Literalism',
        whyTempting: 'None.',
        refutation: 'Refuted in textual context.',
      },
      2: {
        trapName: 'Eternalizing the Saṅgha',
        whyTempting: 'Refuge reverence.',
        refutation: 'Only Nibbāna is unconditioned; the Noble Saṅgha consists of conditioned Ariya beings.',
      },
      3: {
        trapName: 'Vetulyaka Error',
        whyTempting: 'This is the opponent’s dangerous practical consequence exposed by the Sakavādin!',
        refutation: 'Theravāda fiercely defends the merit of offering requisites to the Saṅgha.',
      },
    },
  },
  {
    id: 'ta-q-172',
    number: 172,
    tier: 'Basic',
    subfield: 'kathavatthu-logic',
    topic: 'Sakavādin vs. Paravādin Dialogue Format',
    sourceAnchor: 'Kathāvatthu I.1; Kathāvatthu-aṭṭhakathā',
    stem: 'Who are the two unnamed debaters in every controversy of the Kathāvatthu?',
    options: [
      'Nāgārjuna and Vasubandhu',
      'The Sakavādin ("proponent of one’s own school," i.e., Theravāda Vibhajjavādin) and the Paravādin ("opponent," representing rival Nikāya schools identified in Buddhaghosa’s commentary)',
      'King Milinda and Nāgasena',
      'Buddhaghosa and Dhammapāla',
    ],
    correctIndex: 1,
    correctExplanation:
      'In the canonical text of Kathāvatthu, no historical sect names are printed; instead, the debate runs dialectically between Sakavādin (the Theravāda questioner/defender) and Paravādin (the sectarian opponent). Buddhaghosa’s Pañcappakaraṇaṭṭhakathā supplies the historical attributions (Vātsīputrīya, Sarvāstivāda, Mahāsāṃghika, Andhaka, Sammatīya, Vetulyaka, etc.).',
    teachingTakeaway:
      'Always credit Buddhaghosa’s commentary when naming *which* rival school holds a given Paravādin thesis—the canonical Kathāvatthu deliberately argues purely by logic without ad hominem labels!',
    distractorAnalysis: {
      0: {
        trapName: 'Mahāyāna Chronology Swap',
        whyTempting: 'Famous Buddhist philosophers.',
        refutation: 'Both lived centuries after Kathāvatthu.',
      },
      2: {
        trapName: 'Para-Canonical Swap',
        whyTempting: 'Famous Pāli debate.',
        refutation: 'Belongs to Milindapañha, not Kathāvatthu.',
      },
      3: {
        trapName: 'Commentator Swap',
        whyTempting: '5th–6th c. CE Theravāda giants.',
        refutation: 'They commented on texts centuries after Kathāvatthu.',
      },
    },
  },
  {
    id: 'ta-q-173',
    number: 173,
    tier: 'Intermediate',
    subfield: 'kathavatthu-logic',
    topic: 'Kathāvatthu on Five Ways of Entering the Path (No Gradual Path?)',
    sourceAnchor: 'Kathāvatthu II.9 / III.3–4',
    stem: 'In debates over whether Awakening occurs all at once ("ekābhisamaya") or progressively across the Four Noble Truths/Four Paths ("anupubbābhisamaya"), what position does Theravāda defend in Kathāvatthu?',
    options: [
      'That one becomes an Arahant instantaneously with zero prior insight, skipping Sotāpatti',
      'That within each single path-moment (e.g., Sotāpatti-magga), all Four Noble Truths are penetrated simultaneously (ekābhisamaya-at-path), YET across the overall spiritual career one progresses sequentially through the four distinct Paths (Sotāpatti → Sakadāgāmi → Anāgāmi → Arahatta) rather than skipping straight over fetters randomly',
      'That each of the Four Noble Truths takes four separate lifetimes to penetrate within Sotāpatti-magga',
      'That Stream-Entry requires no wisdom',
    ],
    correctIndex: 1,
    correctExplanation:
      'In a famous contrast with Sarvāstivāda’s 15-moment gradual abhisamaya (four moments per truth in darśana-mārga), Theravāda in Kathāvatthu (II.9 / III.3–4) holds that within ONE single magga-citta (taking Nibbāna as object), insight simultaneously accomplishes all four functions—comprehending Dukkha, abandoning Samudaya, realizing Nirodha, and developing Magga! Yet across the four Noble Stages, progress remains ordered.',
    teachingTakeaway:
      'Remember this razor-sharp Abhidharma contrast: Sarvāstivāda = 15/16 moments of gradual truth-penetration in darśanamārga; Theravāda = 1 single simultaneous moment (ekābhisamaya) of magga-citta doing all four truth-tasks at once!',
    distractorAnalysis: {
      0: {
        trapName: 'Radical Subitism Distortion',
        whyTempting: 'Ekābhisamaya sounds like Chan sudden enlightenment.',
        refutation: 'Theravāda requires gradual purification (Satta Visuddhi) leading up to magga, and 4 sequential stages (unless an exceptional practitioner passes rapidly through all 4 in one sitting).',
      },
      2: {
        trapName: 'Sarvāstivāda Projection',
        whyTempting: 'Sarvāstivāda splits truth-realization sequentially across 15 moments.',
        refutation: 'Theravāda explicitly refutes sequential truth-by-truth penetration inside a single path in Kv II.9!',
      },
      3: {
        trapName: 'Anti-Wisdom Error',
        whyTempting: 'None.',
        refutation: 'Magga-citta is literally led by paññindriya.',
      },
    },
  },
  {
    id: 'ta-q-174',
    number: 174,
    tier: 'Advanced',
    subfield: 'kathavatthu-logic',
    topic: 'Kathāvatthu on Whether Jhāna Can Be Entered While Hearing Sound',
    sourceAnchor: 'Kathāvatthu XVIII.8 (Sadda-sūṇāti ti kathā)',
    stem: 'In Kathāvatthu XVIII.8, why does the Theravādin reject the opponent’s claim that a meditator deeply absorbed in jhāna can hear external sounds (such as drums or voices) *during* absorption?',
    options: [
      'Because jhāna practitioners become physically deaf permanently',
      'Because under ekacittakkhaṇika and cittavīthi laws, jhāna absorption is an uninterrupted mind-door appanā stream taking a conceptual sign (nimitta) as object—so hearing a sound requires breaking out of jhāna into bhavaṅga and a five-sense-door ear-vīthi',
      'Because sound does not exist in reality',
      'Because ears shut physically during meditation',
    ],
    correctIndex: 1,
    correctExplanation:
      'Against Mahāsāṃghikas/Andhakas who claimed someone in samāpatti can still hear sounds (citing cases like a monk emerging after thunder), Theravāda argues strictly from cittavīthi mechanics: an appanā-vīthi mind takes ONLY the kasiṇa/paṭibhāga object—to cognize sound (saddārammaṇa), jhāna MUST drop back into bhavaṅga so an ear-door process (sota-dvāra-vīthi) can arise!',
    teachingTakeaway:
      'Compare this directly with modern meditation debates: if you hear the retreat bell while absorbed, that instant of hearing was a momentary exit from jhāna appanā into an ear-door vīthi!',
    distractorAnalysis: {
      0: {
        trapName: 'Permanent Deafness Absurdity',
        whyTempting: 'None.',
        refutation: 'Ear-sensitivity remains intact; it simply isn’t attended to during appanā.',
      },
      2: {
        trapName: 'Illusionism Error',
        whyTempting: 'Sound is temporary.',
        refutation: 'Sadda is a genuine paramattha upādā-rūpa.',
      },
      3: {
        trapName: 'Mechanical Valve Myth',
        whyTempting: 'Physical shutting.',
        refutation: 'Sound waves still strike the eardrum (utuja), yet no sota-viññāṇa arises until bhavaṅga yields to the ear-door.',
      },
    },
  },
  {
    id: 'ta-q-175',
    number: 175,
    tier: 'Intermediate',
    subfield: 'kathavatthu-logic',
    topic: 'Kathāvatthu on Spontaneous Rebirth of Bodhisattas',
    sourceAnchor: 'Kathāvatthu XXIII.3; XIV.2',
    stem: 'What position does the Kathāvatthu take against Andhaka/Mahāsāṃghika claims that the Bodhisatta entered his mother’s womb purely by miraculous wish-power rather than normal biological-karmic conception, or willingly entered woeful realms out of compassion?',
    options: [
      'It endorses both Mahāsāṃghika legends unconditionally',
      'It argues that while a Bodhisatta has awesome spiritual qualities, his rebirth and human embodiment still obey natural kamma-conditioned human biological and psychological laws—he does not bypass physical gestation or intentionally generate akusala realms',
      'It denies the Buddha was ever a Bodhisatta',
      'It asserts the Bodhisatta was already a Samyaksambuddha in Tuṣita',
    ],
    correctIndex: 1,
    correctExplanation:
      'True to its anti-docetic Vibhajjavāda realism, Kathāvatthu (XIV.2, XXIII.3) insists that even the Bodhisatta Gotama was still an unawakened puthujjana prior to sitting under the Bodhi tree—subject to real physical conception, gestation, and normal conditional laws, rather than conjuring an illusory magical body.',
    teachingTakeaway:
      'This anti-docetic instinct links all Kathāvatthu debates on the Buddha together: Gotama’s struggle and humanity were 100% genuine.',
    distractorAnalysis: {
      0: {
        trapName: 'Docetic Acceptance',
        whyTempting: 'Popular Jātaka/Lalitavistara embellishments.',
        refutation: 'Kathāvatthu specifically refutes docetic excesses.',
      },
      2: {
        trapName: 'Bodhisatta Denial',
        whyTempting: 'Theravāda critiques Mahāyāna.',
        refutation: 'Theravāda honors Gotama’s Bodhisatta career (e.g., Cariyāpiṭaka, Jātakas) while denying he was already awakened before Bodh Gayā.',
      },
      3: {
        trapName: 'Retroactive Buddhahood',
        whyTempting: 'Lotus Sūtra / Mahāyāna view.',
        refutation: 'Theravāda insists Siddhattha attained Buddhahood historically at age 35 in Bodh Gayā.',
      },
    },
  },
  {
    id: 'ta-q-176',
    number: 176,
    tier: 'Expert',
    subfield: 'kathavatthu-logic',
    topic: 'Kathāvatthu Debate on "Is Everything Impermanent?" (Anicca vs. Nibbāna)',
    sourceAnchor: 'Kathāvatthu IX.2; I.6',
    stem: 'In Kathāvatthu IX.2 ("Amataṃ ārammaṇaṃ..."), how does Theravāda reconcile the truth that Nibbāna is unconditioned and permanent with its refusal to posit eternal conditioned souls or eternal dhammas?',
    options: [
      'By declaring Nibbāna to be a personal cosmic creator',
      'By holding strictly that ALL conditioned phenomena (saṅkhārā) are impermanent while Nibbāna alone is unconditioned (asaṅkhata)—yet Nibbāna can serve as an experiential object (ārammaṇa) of supramundane mind WITHOUT thereby becoming conditioned or impermanent',
      'By claiming Nibbāna is also momentary and perishes every instant',
      'By denying that Nibbāna can ever be an object of consciousness',
    ],
    correctIndex: 1,
    correctExplanation:
      'Opponents in Kv IX.2 worried: if magga/phala takes Nibbāna as its object (ārammaṇa), doesn’t Nibbāna become entangled in dependent conditioning ("saṃyojana/paccaya")? The Sakavādin distinguishes: serving as a cognitive *object* (ārammaṇa-paccaya) does NOT turn Nibbāna into a *conditionally produced* (paccayuppanna) phenomenon—Nibbāna remains unconditioned while illuminating supramundane awareness!',
    teachingTakeaway:
      'Recall the Paṭṭhāna rule: Nibbāna is *paccaya* (conditioning object), NEVER *paccayuppanna* (conditioned effect).',
    distractorAnalysis: {
      0: {
        trapName: 'Theistic Eternalism',
        whyTempting: 'Permanent reality sounds like God.',
        refutation: 'Nibbāna is impersonal, non-agentive anattā.',
      },
      2: {
        trapName: 'Over-Impermanence Error',
        whyTempting: 'Everything changes.',
        refutation: 'Nibbāna is explicitly defined as nicca (permanent) and ajāta (unborn).',
      },
      3: {
        trapName: 'Unknowable Nibbāna Error',
        whyTempting: 'Beyond thought.',
        refutation: 'If Nibbāna could not be cognized by magga/phala, liberation could never be realized experientially.',
      },
    },
  },

  // Subfield 7: Commentarial Aṭṭhakathā, Visuddhimagga & Compendia (Q177 - Q220)
  {
    id: 'ta-q-177',
    number: 177,
    tier: 'Basic',
    subfield: 'commentarial-visuddhimagga',
    topic: 'Buddhaghosa’s Three Abhidhamma Commentaries',
    sourceAnchor: 'Aṭṭhasālinī, Sammohavinodanī, Pañcappakaraṇaṭṭhakathā',
    stem: 'What are the traditional titles of Buddhaghosa’s three commentaries covering all seven books of the Pāli Abhidhammapiṭaka?',
    options: [
      'Sumaṅgalavilāsinī, Papañcasūdanī, and Sāratthappakāsinī',
      'Aṭṭhasālinī (on Dhammasaṅgaṇī), Sammohavinodanī (on Vibhaṅga), and Pañcappakaraṇaṭṭhakathā (on the remaining five books)',
      'Abhidhammatthasaṅgaha, Abhidhammāvatāra, and Paramatthadīpanī',
      'Mahāvaṃsa, Dīpavaṃsa, and Cūḷavaṃsa',
    ],
    correctIndex: 1,
    correctExplanation:
      'Buddhaghosa’s monumental commentarial trilogy on the Abhidhammapiṭaka consists of Aṭṭhasālinī ("Expositor," on Dhammasaṅgaṇī), Sammohavinodanī ("Dispeller of Delusion," on Vibhaṅga), and Pañcappakaraṇaṭṭhakathā (covering Dhātukathā, Puggalapaññatti, Kathāvatthu, Yamaka, and Paṭṭhāna).',
    teachingTakeaway:
      'Always keep Buddhaghosa’s Nikāya commentaries (Sumaṅgalavilāsinī on DN, Papañcasūdanī on MN, etc.) distinct from his Abhidhamma trilogy!',
    distractorAnalysis: {
      0: {
        trapName: 'Nikāya Commentary Swap',
        whyTempting: 'Those are indeed three famous Buddhaghosa commentaries!',
        refutation: 'They comment on Dīgha, Majjhima, and Saṃyutta Nikāyas, not the Abhidhammapiṭaka.',
      },
      2: {
        trapName: 'Manuals/Ṭīkā Swap',
        whyTempting: 'Famous Abhidhamma works.',
        refutation: 'Authored respectively by Anuruddha, Buddhadatta, and Ledi Sayadaw.',
      },
      3: {
        trapName: 'Historical Chronicle Swap',
        whyTempting: 'Sri Lankan Pāli classics.',
        refutation: 'They are historical chronicles of Sri Lanka, not Abhidhamma commentaries.',
      },
    },
  },
  {
    id: 'ta-q-178',
    number: 178,
    tier: 'Intermediate',
    subfield: 'commentarial-visuddhimagga',
    topic: 'Fourfold Analytical Device (Lakkhaṇādi-catukka)',
    sourceAnchor: 'Visuddhimagga XIV.34; Aṭṭhasālinī 63',
    stem: 'What exact fourfold analytical template does Buddhaghosa apply systematically to every paramattha phenomenon in both Visuddhimagga and Aṭṭhasālinī?',
    options: [
      'Birth, aging, sickness, and death',
      'Characteristic (lakkhaṇa), Function (rasa), Manifestation (paccupaṭṭhāna), and Proximate Cause (padaṭṭhāna)',
      'Body, feeling, perception, and consciousness',
      'Cause, effect, agent, and goal',
    ],
    correctIndex: 1,
    correctExplanation:
      'Derived from the para-canonical Peṭakopadesa/Nettippakaraṇa tradition, Buddhaghosa’s lakkhaṇādi-catukka examines every dhamma via: (1) Lakkhaṇa (salient defining mark), (2) Rasa (task/accomplishment), (3) Paccupaṭṭhāna (how it appears experientially to mindfulness/insight), and (4) Padaṭṭhāna (its immediate proximate causal condition).',
    teachingTakeaway:
      'Think of this 4-quadrant card as Buddhaghosa’s diagnostic microscope: e.g., Citta has knowing-object (lakkhaṇa), forerunning (rasa), continuity (paccupaṭṭhāna), and nāma-rūpa as proximate cause (padaṭṭhāna)!',
    distractorAnalysis: {
      0: {
        trapName: 'Four Sights Substitution',
        whyTempting: 'Classic quartet.',
        refutation: 'Not Buddhaghosa’s analytical definition formula.',
      },
      2: {
        trapName: 'Aggregate Substitution',
        whyTempting: 'Four khandhas.',
        refutation: 'These are phenomena *to be analyzed*, not the 4 analytical lenses.',
      },
      3: {
        trapName: 'Generic Aristotelian Guess',
        whyTempting: 'Four causes.',
        refutation: 'Buddhaghosa rejects an "agent" (kāraka) completely.',
      },
    },
  },
  {
    id: 'ta-q-179',
    number: 179,
    tier: 'Intermediate',
    subfield: 'commentarial-visuddhimagga',
    topic: 'Five Reviewing Knowledges (Paccavekkhaṇa-ñāṇa)',
    sourceAnchor: 'Visuddhimagga XXII.19–22',
    stem: 'Immediately after attaining a Noble Path and Fruition, what five objects does the Ariya review in the ensuing Paccavekkhaṇa mind-door processes?',
    options: [
      'Past lives, future lives, cosmic realms, deities, and elements',
      'The Path just arisen (magga), the Fruition (phala), the unconditioned Nibbāna realized, the defilements abandoned (pahīna-kilesa), and (for the first 3 stages) the remaining defilements still to be abandoned (avasiṭṭha-kilesa)',
      'The 24 Paṭṭhāna conditions',
      'All five physical sense organs',
    ],
    correctIndex: 1,
    correctExplanation:
      'Following the lokuttara appanā-vīthi, the Ariya naturally enters reviewing processes (paccavekkhaṇa-vīthi) checking: (1) Path, (2) Fruition, (3) Nibbāna, (4) abandoned defilements, and (5) remaining defilements. Notice the telling exception: an Arahant has ONLY FOUR reviewings (skipping #5 because ZERO defilements remain!), yielding 19 total reviewing modes across all four stages!',
    teachingTakeaway:
      'Look at that precision: 5 reviewings × first 3 stages (= 15) + 4 reviewings at Arahantship (= 19 total paccavekkhaṇa-ñāṇas)!',
    distractorAnalysis: {
      0: {
        trapName: 'Abhiññā Conflation',
        whyTempting: 'Psychic knowledges review past lives.',
        refutation: 'Paccavekkhaṇa reviews strictly the soteriological transformation just completed.',
      },
      2: {
        trapName: 'Scholastic Substitution',
        whyTempting: 'Paṭṭhāna.',
        refutation: 'Not the five paccavekkhaṇa objects.',
      },
      3: {
        trapName: 'Physical Focus Error',
        whyTempting: 'Body contemplation.',
        refutation: 'Paccavekkhaṇa reviews magga, phala, Nibbāna, and defilements.',
      },
    },
  },
  {
    id: 'ta-q-180',
    number: 180,
    tier: 'Advanced',
    subfield: 'commentarial-visuddhimagga',
    topic: 'Visuddhimagga XXI.103: Sīkhabhūta / Vuṭṭhānagāminī-vipassanā',
    sourceAnchor: 'Visuddhimagga XXI.79–110',
    stem: 'In Chapter XXI of the Visuddhimagga, what does the technical term "Vuṭṭhānagāminī-vipassanā" ("insight leading to emergence") designate?',
    options: [
      'Giving up meditation and returning to lay life',
      'The culminating triad of insight knowledges—Equanimity Toward Formations (Saṅkhārupekkhā), Adaptation (Anuloma), and Change-of-Lineage (Gotrabhū)—that enables consciousness to "emerge" from conditioned saṅkhāras into unconditioned Nibbāna',
      'Waking up from physical sleep',
      'Emerging from Nirodha-samāpatti after seven days',
    ],
    correctIndex: 1,
    correctExplanation:
      'Buddhaghosa defines vuṭṭhānagāminī-vipassanā as the razor-sharp apex of mundane insight right where the mind "rises up/emerges" (vuṭṭhāna) out of all conditioned phenomena (sign/occurrence of saṅkhāras) to cross over into Nibbāna at Gotrabhū and Magga.',
    teachingTakeaway:
      'Notice the positive turn on "emergence": here "emerging" means rising out of the entire conditioned universe of formations into the unconditioned!',
    distractorAnalysis: {
      0: {
        trapName: 'Monastic Leaving Confusion',
        whyTempting: 'Vuṭṭhāna can mean rising from a seat or leaving.',
        refutation: 'In XXI.79, vuṭṭhāna means emerging from conditioned saṅkhāras into the Noble Path.',
      },
      2: {
        trapName: 'Sleep Literalism',
        whyTempting: 'Bhavaṅga-vuṭṭhāna.',
        refutation: 'Not ordinary waking up.',
      },
      3: {
        trapName: 'Nirodha Confusion',
        whyTempting: 'Nirodha-vuṭṭhāna is also a real phrase in Ch. XXIII!',
        refutation: 'Vuṭṭhānagāminī-vipassanā is specifically Buddhaghosa’s technical name for culminating insight leading to Magga in Ch. XXI.',
      },
    },
  },
  {
    id: 'ta-q-181',
    number: 181,
    tier: 'Expert',
    subfield: 'commentarial-visuddhimagga',
    topic: 'Sumaṅgala’s Abhidhammatthavibhāvinī vs. Ledi Sayadaw',
    sourceAnchor: 'Abhidhammatthavibhāvinī-ṭīkā; Paramatthadīpanī',
    stem: 'Why was Sumaṅgala’s 12th-century Abhidhammatthavibhāvinī-ṭīkā so revered in Sri Lanka and Southeast Asia—and what prompted Ledi Sayadaw’s explosive 1897 critique of it?',
    options: [
      'Sumaṅgala wrote in Chinese; Ledi corrected his Pāli grammar',
      'Sumaṅgala’s Vibhāvinī became the quasi-official Sri Lankan–Burmese textbook unpacking Anuruddha’s terse compendium; Ledi Sayadaw respected its pedagogy yet documented over 300 points where Sumaṅgala drifted toward scholastic reification (e.g., on sabhāva, ṭhiti, and paññatti) away from canonical Yamaka and Paṭṭhāna',
      'Sumaṅgala endorsed Pudgalavāda; Ledi defended Sarvāstivāda',
      'Ledi Sayadaw rejected the Abhidhammatthasaṅgaha altogether',
    ],
    correctIndex: 1,
    correctExplanation:
      'Written by Sumaṅgala (pupil of Sāriputta Saṅgharāja in Polonnaruwa, 12th c.), the Vibhāvinī-ṭīkā practically functioned as the standard lens through which monks read the Abhidhammatthasaṅgaha for 700 years. Ledi Sayadaw’s Paramatthadīpanī (1897) shook conservative Burmese monasticism by proving that dozens of Vibhāvinī glosses subtly reified dynamic process terms, sparking vigorous counter-defenses (like Abhidhammatthasaṅgaha-mahāṭīkā debates) well into the 20th century.',
    teachingTakeaway:
      'The Vibhāvinī vs. Paramatthadīpanī controversy proves Theravāda Abhidhamma remained a vibrant, self-critical philosophical tradition into modernity.',
    distractorAnalysis: {
      0: {
        trapName: 'Language Error',
        whyTempting: 'None.',
        refutation: 'Sumaṅgala wrote in classic Sri Lankan Pāli.',
      },
      2: {
        trapName: 'Sectarian Distortion',
        whyTempting: 'Polemics.',
        refutation: 'Both were orthodox Theravāda Mahāvihāra-lineage monks.',
      },
      3: {
        trapName: 'Wrong Target Error',
        whyTempting: 'Confusing the manual with its sub-commentary.',
        refutation: 'Ledi Sayadaw wrote Paramatthadīpanī AS a commentary on Anuruddha’s Abhidhammatthasaṅgaha, defending Anuruddha against Sumaṅgala’s ṭīkā!',
      },
    },
  },
  {
    id: 'ta-q-182',
    number: 182,
    tier: 'Intermediate',
    subfield: 'commentarial-visuddhimagga',
    topic: 'Kassapa of Coḷa’s Mohavicchedanī',
    sourceAnchor: 'Mohavicchedanī (Abhidhamma-mātikā-atthavaṇṇanā)',
    stem: 'What scholarly contribution did the South Indian Coḷa-era monk Kassapa make through his Pāli treatise Mohavicchedanī ("Dispeller of Confusion")?',
    options: [
      'A biography of Emperor Aśoka',
      'A unified, concise commentary explaining the foundational mātikās (triplets and couplets) across ALL SEVEN canonical Abhidhamma books in one systematic work',
      'A Sanskrit translation of the Kathāvatthu',
      'A critique of Buddhaghosa’s Visuddhimagga rejecting Sīla',
    ],
    correctIndex: 1,
    correctExplanation:
      'Composed in the 12th–13th century CE by Kassapa Thera of Coḷa (South India), Mohavicchedanī extracts and illuminates the core mātikās of every single book of the sevenfold Abhidhammapiṭaka—demonstrating the enduring South Indian–Sri Lankan Theravāda scholastic network.',
    teachingTakeaway:
      'Remember the major South Indian Theravāda Abhidhamma figures: Buddhadatta (5th c.), Dhammapāla (6th c.), Anuruddha (11th–12th c.), and Kassapa (12th–13th c.).',
    distractorAnalysis: {
      0: {
        trapName: 'Chronicle Error',
        whyTempting: 'None.',
        refutation: 'Pure Abhidhamma mātikā commentary.',
      },
      2: {
        trapName: 'Language/Text Error',
        whyTempting: 'South India had Sanskrit centers.',
        refutation: 'Mohavicchedanī is in Pāli.',
      },
      3: {
        trapName: 'Anti-Sīla Absurdity',
        whyTempting: 'None.',
        refutation: 'Thoroughly orthodox Theravāda.',
      },
    },
  },
  {
    id: 'ta-q-183',
    number: 183,
    tier: 'Intermediate',
    subfield: 'commentarial-visuddhimagga',
    topic: 'Buddhadatta’s Fourfold Reorganization',
    sourceAnchor: 'Abhidhammāvatāra (Buddhadatta)',
    stem: 'Why do historians of Pāli philosophy regard Buddhadatta’s Abhidhammāvatāra as a decisive structural pivot between Buddhaghosa’s commentaries and Anuruddha’s Abhidhammatthasaṅgaha?',
    options: [
      'Because Buddhadatta rejected Dhammasaṅgaṇī',
      'Because Buddhadatta was the first to reorganize the sprawling canonical Abhidhamma explicitly around the four paramattha headings—citta, cetasika, rūpa, nibbāna—instead of following book-by-book mātikā order',
      'Because Buddhadatta replaced Pāli with Tamil',
      'Because Buddhadatta introduced 75 dharmas from Kashmir',
    ],
    correctIndex: 1,
    correctExplanation:
      'Buddhaghosa’s commentaries followed the canonical order of the seven books and the Nikāya/Visuddhi sequence. His contemporary Buddhadatta (in Abhidhammāvatāra and Rūpārūpavibhāga) pioneered the clean four-topic topical synthesis (citta, cetasika, rūpa, nibbāna, plus paññatti/paccaya) that Anuruddha later perfected in the Abhidhammatthasaṅgaha.',
    teachingTakeaway:
      'Book-by-book canonical Abhidhamma → Buddhadatta’s 4-paramattha topical reorganization → Anuruddha’s 9-chapter master manual.',
    distractorAnalysis: {
      0: {
        trapName: 'Canon Rejection Myth',
        whyTempting: 'Reorganization.',
        refutation: 'Abhidhammāvatāra summarizes the canonical Abhidhamma faithfully.',
      },
      2: {
        trapName: 'Language Error',
        whyTempting: 'Buddhadatta worked in the Tamil Coḷa kingdom (Uragapura/Kāverīpaṭṭaṇa).',
        refutation: 'He wrote in fluent Pāli verse and prose.',
      },
      3: {
        trapName: 'Sarvāstivāda Import',
        whyTempting: '75 dharmas is Vasubandhu’s system.',
        refutation: 'Buddhadatta used the 4 Theravāda paramatthas.',
      },
    },
  },
  {
    id: 'ta-q-184',
    number: 184,
    tier: 'Basic',
    subfield: 'commentarial-visuddhimagga',
    topic: 'Forty-Year-Old / Classic Visuddhimagga Simile of the Blind and Lame',
    sourceAnchor: 'Visuddhimagga XVIII.34',
    stem: 'What philosophical truth about mind (nāma) and matter (rūpa) does Buddhaghosa illustrate in Visuddhimagga XVIII with the famous simile of the blind giant and the lame sharp-eyed traveler?',
    options: [
      'That the mind can move physical limbs by itself without matter',
      'That nāma (which has no physical motion-power, like the lame traveler) and rūpa (which has no knowing/intention, like the blind giant) achieve action ONLY through mutual interdependence—demolishing any "soul-driver" inside the body',
      'That physical blindness prevents meditative awakening',
      'That matter creates consciousness out of dead atoms',
    ],
    correctIndex: 1,
    correctExplanation:
      'In Visuddhimagga XVIII.34, Buddhaghosa likens materiality to a blind strong man and mentality to a sighted lame man: neither can walk the journey alone; only when the lame man climbs on the blind man’s shoulders do they move together. So too nāma and rūpa operate by mutual conditional dependence without a resident homunculus or Ātman.',
    teachingTakeaway:
      'Also paired with the marionette simile (Visuddhimagga XVIII.31): wooden strings (nāma) pull wooden limbs (rūpa), yet no puppeteer lives inside!',
    distractorAnalysis: {
      0: {
        trapName: 'Mind-Only Omnipotence',
        whyTempting: 'Mind seems active.',
        refutation: 'Mind without cittaja-rūpa cannot move physical space.',
      },
      2: {
        trapName: 'Literal Blindness Misreading',
        whyTempting: 'Blindness appears in the simile.',
        refutation: 'Strictly a metaphor for insentient rūpa.',
      },
      3: {
        trapName: 'Emergent Materialism',
        whyTempting: 'Modern physicalism.',
        refutation: 'Rūpa is the blind carrier, never the creator of consciousness.',
      },
    },
  },
  {
    id: 'ta-q-185',
    number: 185,
    tier: 'Advanced',
    subfield: 'commentarial-visuddhimagga',
    topic: 'Why Nirodha-samāpatti Protects the Body Without Mind',
    sourceAnchor: 'Visuddhimagga XXIII.38–42',
    stem: 'During Nirodha-samāpatti (when citta, cetasika, and cittaja-rūpa have completely ceased for up to seven days), why does the practitioner’s body NOT decompose like a corpse?',
    options: [
      'Because a hidden subtle soul stays behind in the heart',
      'Because kammaja-rūpa (including physical life-faculty, rūpa-jīvitindriya), utuja-rūpa (body heat), and āhāraja-rūpa persist uninterruptedly—and the practitioner’s pre-entry adhiṭṭhāna (determination) protects the body and requisites from fire, water, or weapons',
      'Because bhavaṅga keeps running softly in the background',
      'Because the practitioner leaves their body in an astral form',
    ],
    correctIndex: 1,
    correctExplanation:
      'Visuddhimagga XXIII.38–42 explains the difference between a corpse and an Ariya in Nirodha-samāpatti: in a corpse, āyu (life-faculty), usmā (bodily heat), AND viññāṇa have all ceased; in cessation, viññāṇa (all citta/cetasika, INCLUDING bhavaṅga!) has temporarily ceased, while kamma-born rūpa-jīvitindriya and digestive/physical heat (usmā) continue intact.',
    teachingTakeaway:
      'Notice the crucial contrast with Yogācāra: Yogācāra invented ālayavijñāna partly because it wouldn’t let all consciousness stop in Nirodha; Theravāda insists ALL citta (even bhavaṅga!) stops completely, sustained biologically by kammaja jīvita-rūpa!',
    distractorAnalysis: {
      0: {
        trapName: 'Subtle-Soul Fallback',
        whyTempting: 'Trying to keep something mental alive.',
        refutation: 'Theravāda explicitly rejects any remaining consciousness during Nirodha-samāpatti.',
      },
      2: {
        trapName: 'Bhavaṅga-Persistence Fallacy',
        whyTempting: 'Thinking bhavaṅga stays on like Yogācāra ālaya.',
        refutation: 'Bhavaṅga IS a citta—and ALL citta ceases in Nirodha-samāpatti!',
      },
      3: {
        trapName: 'Astral Projection Myth',
        whyTempting: 'None.',
        refutation: 'Total cessation is suspension of consciousness, not out-of-body travel.',
      },
    },
  },
  {
    id: 'ta-q-186',
    number: 186,
    tier: 'Intermediate',
    subfield: 'commentarial-visuddhimagga',
    topic: 'Saṅkhārupekkhā-ñāṇa Simile of Abandoning the Crow',
    sourceAnchor: 'Visuddhimagga XXI.65',
    stem: 'In Visuddhimagga XXI.65, how does Buddhaghosa illustrate the transition from Saṅkhārupekkhā-ñāṇa (Equanimity Toward Formations) into Nibbāna using the simile of the sailor’s direction-finding crow?',
    options: [
      'A crow flying higher into space forever',
      'Sailors release a crow from a ship mid-ocean: as long as no shore exists, it keeps circling back to the mast (mundane formations); the instant it spots the distant shore (Nibbāna), it flies straight toward it and never returns to the ship',
      'A crow building a permanent nest on the mast',
      'A crow drowning in the ocean',
    ],
    correctIndex: 1,
    correctExplanation:
      'The crow-and-ship simile (derived from DN 11 / Visuddhimagga XXI.65) captures Saṅkhārupekkhā brilliantly: insight keeps probing saṅkhāras all around ("impermanent, unsatisfactory, non-self") and landing back on the conditioned ship because it hasn’t sighted Nibbāna yet; once equanimity ripens through Anuloma into Gotrabhū, consciousness sights Nibbāna and leaps straight off the conditioned ship!',
    teachingTakeaway:
      'Notice why equanimity is necessary before Gotrabhū: only when you neither chase pleasant experiences nor flee unpleasant ones on the ship can you stop circling and look toward the far shore.',
    distractorAnalysis: {
      0: {
        trapName: 'Infinite Jhāna Error',
        whyTempting: 'Space.',
        refutation: 'The crow specifically seeks the solid shore (Nibbāna), not endless sky.',
      },
      2: {
        trapName: 'Complacent Attachment Error',
        whyTempting: 'Equanimity feels comfortable.',
        refutation: 'Settling on the ship is vipassanūpakkilesa/stagnation, not Gotrabhū.',
      },
      3: {
        trapName: 'Nihilist Misreading',
        whyTempting: 'Cessation sounds like drowning.',
        refutation: 'The crow lands safely on the distant island/shore of Deathless Nibbāna.',
      },
    },
  },
  {
    id: 'ta-q-187',
    number: 187,
    tier: 'Basic',
    subfield: 'commentarial-visuddhimagga',
    topic: 'Nine Insight Knowledges vs. Sixteen-Knowledge Map',
    sourceAnchor: 'Visuddhimagga XXI.1–2; Mahasi Sayadaw Visuddhi-ñāṇa-kathā',
    stem: 'In the Visuddhimagga itself, which exact subset of insight knowledges constitutes the sixth Purification (Paṭipadā-ñāṇadassana-visuddhi)?',
    options: [
      'All 16 knowledges from Nāmarūpa-pariccheda to Paccavekkhaṇa',
      'The nine knowledges from Contemplation of Rise and Fall (Udayabbaya, free of corruptions) through Dissolution (Bhaṅga), Fear, Danger, Disenchantment, Desire for Deliverance, Re-observation (Paṭisaṅkhā), Equanimity Toward Formations, and Adaptation (Anuloma)',
      'Only Morality and Concentration',
      'Only Gotrabhū and Magga',
    ],
    correctIndex: 1,
    correctExplanation:
      'Visuddhimagga XXI lists strictly NINE knowledges under Paṭipadā-ñāṇadassana-visuddhi ("Purification by Knowledge and Vision of the Way"): Udayabbaya (after clearing Visuddhi 5’s 10 corruptions) → Bhaṅga → Bhaya → Ādīnava → Nibbidā → Muñcitukamyatā → Paṭisaṅkhā → Saṅkhārupekkhā → Anuloma. Earlier stages (Nāmarūpa, Paccaya, Sammasana) sit in Visuddhis 3–5, and Magga sits in Visuddhi 7.',
    teachingTakeaway:
      'Knowing how the 9 Visuddhi-6 knowledges expand into the modern Burmese "16 vipassanā-ñāṇas" clears up endless confusion when comparing Buddhaghosa with Mahasi Sayadaw.',
    distractorAnalysis: {
      0: {
        trapName: 'Modern Manual Flattening',
        whyTempting: 'Popular Burmese charts call the whole 1–16 ladder "the vipassanā-ñāṇas."',
        refutation: 'In Visuddhimagga, Visuddhi 6 covers specifically the 9 knowledges from mature Udayabbaya through Anuloma.',
      },
      2: {
        trapName: 'Early-Stage Error',
        whyTempting: 'Foundation.',
        refutation: 'Those are Visuddhis 1 and 2.',
      },
      3: {
        trapName: 'Final-Moment Truncation',
        whyTempting: 'Culmination.',
        refutation: 'Magga-ñāṇa is Visuddhi 7 (Ñāṇadassana-visuddhi).',
      },
    },
  },
  {
    id: 'ta-q-188',
    number: 188,
    tier: 'Advanced',
    subfield: 'commentarial-visuddhimagga',
    topic: 'Paṭisaṅkhānupassanā-ñāṇa Role',
    sourceAnchor: 'Visuddhimagga XXI.47–60',
    stem: 'Why does Paṭisaṅkhānupassanā-ñāṇa ("Knowledge of Reflective Contemplation") arise *after* Desire for Deliverance (Muñcitukamyatā) and *before* Equanimity Toward Formations (Saṅkhārupekkhā)?',
    options: [
      'Because the meditator pauses insight to memorize Pali grammar',
      'Because wanting to escape conditioned formations (Muñcitukamyatā) is not enough by itself—the meditator must turn back to scrutinize formations once more with intense precision ("Why am I still bound?") under the Three Marks (especially 40/200+ modes) so clinging lets go cleanly into Saṅkhārupekkhā',
      'Because the meditator has forgotten Nāma-Rūpa discernment',
      'Because it produces physical levitation',
    ],
    correctIndex: 1,
    correctExplanation:
      'Buddhaghosa uses the fisherman-and-crab/snake simile (Visuddhimagga XXI.49): just as a fisherman grabs a water-snake thinking it’s a fish, realizes with horror it’s a snake (Bhaya/Ādīnava/Nibbidā), wants to throw it away (Muñcitukamyatā), and must carefully inspect how to uncoil its grip and swing it clear (Paṭisaṅkhā) before standing calmly free (Saṅkhārupekkhā)—so insight re-examines formations via the Three Marks to sever subtle attachment.',
    teachingTakeaway:
      'This explains why wanting enlightenment impatiently ("get me out of saṃsāra!") must mature into patient, clinical re-investigation before genuine equanimity opens.',
    distractorAnalysis: {
      0: {
        trapName: 'Scholastic Literalism',
        whyTempting: '"Reflective" sounds discursive.',
        refutation: 'Paṭisaṅkhā here is direct experiential re-observation of impermanence/dukkha/anattā, not textbook study.',
      },
      2: {
        trapName: 'Regression Myth',
        whyTempting: 'Going back to inspect formations sounds like slipping backward.',
        refutation: 'It is a higher, sharper spiral of insight preparing Saṅkhārupekkhā.',
      },
      3: {
        trapName: 'Iddhi Confusion',
        whyTempting: 'None.',
        refutation: 'Completely unrelated to psychic powers.',
      },
    },
  },
  {
    id: 'ta-q-189',
    number: 189,
    tier: 'Expert',
    subfield: 'commentarial-visuddhimagga',
    topic: 'Paramattha-vaṇṇanā / Ānanda’s Mūlaṭīkā on Abhidhamma',
    sourceAnchor: 'Abhidhamma Mūlaṭīkā (Ānanda Vanaratana)',
    stem: 'Which early Sri Lankan scholar authored the Mūlaṭīkā ("Root Sub-Commentary") on Buddhaghosa’s three Abhidhamma commentaries, initiating the Pāli ṭīkā genre that later influenced Dhammapāla and Ledi Sayadaw?',
    options: [
      'Ācariya Ānanda (often dated c. 6th–8th c. CE)',
      'Emperor Aśoka',
      'King Parākramabāhu I',
      'Dignāga',
    ],
    correctIndex: 0,
    correctExplanation:
      'Ācariya Ānanda composed the Mūlaṭīkā (Līnatthavaṇṇanā) on Buddhaghosa’s Aṭṭhasālinī, Sammohavinodanī, and Pañcappakaraṇaṭṭhakathā, later supplemented by Dhammapāla’s Anuṭīkā—engaging subtle ontological questions on sabhāva, khana-ṭhiti, and Paṭṭhāna logic that Ledi Sayadaw later praised.',
    teachingTakeaway:
      'Keep the Abhidhamma sub-commentarial chain straight: Buddhaghosa (Aṭṭhakathā) → Ānanda (Mūlaṭīkā) → Dhammapāla (Anuṭīkā) → Anuruddha (Compendium) → Sumaṅgala (Vibhāvinī) → Ledi Sayadaw (Paramatthadīpanī).',
    distractorAnalysis: {
      1: {
        trapName: 'Mauryan Anachronism',
        whyTempting: 'None.',
        refutation: 'Aśoka lived 700+ years before Buddhaghosa.',
      },
      2: {
        trapName: 'Royal Patron Confusion',
        whyTempting: '12th-c. Polonnaruwa unification.',
        refutation: 'A king, not the author of Mūlaṭīkā.',
      },
      3: {
        trapName: 'Pramāṇa Author Swap',
        whyTempting: 'Contemporary Sanskrit Buddhist logician.',
        refutation: 'Dignāga was a Yogācāra-Sautrāntika epistemologist, not a Pāli Theravāda commentator.',
      },
    },
  },
  {
    id: 'ta-q-190',
    number: 190,
    tier: 'Intermediate',
    subfield: 'paramattha-vs-pannatti',
    topic: 'Six Kinds of Attha-Paññatti',
    sourceAnchor: 'Abhidhammatthasaṅgaha VIII.30',
    stem: 'In Chapter VIII of the Abhidhammatthasaṅgaha, Anuruddha classifies conventional meaning-concepts (attha-paññatti) into subclasses such as *samūha-paññatti* ("land/chariot") and *santati-paññatti* ("person/time"). What unites all of them?',
    options: [
      'They are all eternal unconditioned elements',
      'They are mental constructs fabricated by mind-door cognition projecting continuity, shape, spatial direction, or collective unity onto ever-changing paramatthas—useful for communication yet devoid of sabhāva',
      'They are physical atoms discovered by meditation',
      'They exist only in the Sanskrit language',
    ],
    correctIndex: 1,
    correctExplanation:
      'Anuruddha illustrates attha-paññatti across six classic types: collective concepts (samūha-paññatti: chariot, army), shape/color concepts (saṇṭhāna: land, mountain), continuity concepts (santati: person, being), spatial concepts (disā: east, west), temporal concepts (kāla: morning, month), and boundary/void concepts (ākāsa: cave, well)—all cognitive syntheses built atop shifting paramatthas.',
    teachingTakeaway:
      'Even "east/west," "morning/year," and "cave" are rigorously classified as attha-paññatti!',
    distractorAnalysis: {
      0: {
        trapName: 'Unconditioned Confusion',
        whyTempting: 'Space and time sound cosmic.',
        refutation: 'Nibbāna is the sole unconditioned reality.',
      },
      2: {
        trapName: 'Materialization Error',
        whyTempting: 'Mountains and caves feel physical.',
        refutation: 'The *color/hardness* is paramattha rūpa; "mountain" or "cave-hole" as a bounded named entity is attha-paññatti.',
      },
      3: {
        trapName: 'Linguistic Parochialism',
        whyTempting: 'Sanskrit vs. Pāli.',
        refutation: 'Paññattis operate in all human languages and pre-verbal mental concepts.',
      },
    },
  },
  {
    id: 'ta-q-191',
    number: 191,
    tier: 'Basic',
    subfield: 'seven-canonical-books',
    topic: 'Why Dhammasaṅgaṇī Starts With Mental States Rather Than Rūpa',
    sourceAnchor: 'Dhammasaṅgaṇī §1–580; Aṭṭhasālinī 68',
    stem: 'Why does the Dhammasaṅgaṇī analyze consciousness and mental factors (Cittuppāda-kaṇḍa) BEFORE materiality (Rūpa-kaṇḍa), even though the 5 aggregates usually list Rūpakkhandha first?',
    options: [
      'Because Theravāda believes matter is an illusion created by mind',
      'Because ethical classification (kusala, akusala, avyākata—the opening triplet!) is governed by mind (citta-cetasika), whereas all rūpa is uniformly indeterminate (avyākata)',
      'Because rūpa was added by a later scribe',
      'Because only citta exists in human beings',
    ],
    correctIndex: 1,
    correctExplanation:
      'Buddhaghosa explains in Aṭṭhasālinī 68 that Dhammasaṅgaṇī opens with the Kusala-ttika ("wholesome, unwholesome, indeterminate"). Since mental states alone divide across kusala and akusala while rūpa is strictly avyākata, the exposition naturally begins with Cittuppāda-kaṇḍa—putting ethical psychology first!',
    teachingTakeaway:
      'In Abhidhamma, sequence follows pedagogical logic: ethical diagnostics (mind) first, neutral somatic substrate (matter) second.',
    distractorAnalysis: {
      0: {
        trapName: 'Yogācāra Idealism Error',
        whyTempting: 'Mind-first order.',
        refutation: 'Theravāda is strictly mind–matter dual-aspect realist.',
      },
      2: {
        trapName: 'Interpolation Guess',
        whyTempting: 'Different order than Vibhaṅga.',
        refutation: 'Rūpa-kaṇḍa is integral to canonical Dhammasaṅgaṇī.',
      },
      3: {
        trapName: 'Body-Denial Error',
        whyTempting: 'None.',
        refutation: 'Rūpa is explicitly analyzed in Dhammasaṅgaṇī §585–980.',
      },
    },
  },
  {
    id: 'ta-q-192',
    number: 192,
    tier: 'Intermediate',
    subfield: 'cittavithi-bhavanga',
    topic: 'Manodhātu vs. Manoviññāṇadhātu',
    sourceAnchor: 'Abhidhammatthasaṅgaha III.21; Vibhaṅga Ch. 3',
    stem: 'In Theravāda Abhidhamma’s 18-element (dhātu) mapping of the 89 cittas, which exact three consciousnesses constitute Mind-Element (manodhātu) rather than Mind-Consciousness-Element (manoviññāṇadhātu)?',
    options: [
      'Paṭisandhi, Bhavaṅga, and Cuti',
      'Pañcadvārāvajjana (5-door adverting) and the 2 Sampaṭicchana (receiving) cittas',
      'The 3 Moha-mūla and Dosa-mūla cittas',
      'The 3 Lokuttara cittas',
    ],
    correctIndex: 1,
    correctExplanation:
      'Of the 89 cittas, the 10 sense-consciousnesses form the 5 sense-viññāṇa-dhātus (2 each); strictly THREE cittas—pañcadvārāvajjana (kiriya) and the 2 sampaṭicchanas (kusala/akusala vipāka)—form *manodhātu* (handling the bare immediate handoff into and out of physical sense-doors); and ALL remaining 76 cittas (including bhavaṅga, manodvārāvajjana, santīraṇa, javanas, jhānas, paths) constitute *manoviññāṇadhātu*!',
    teachingTakeaway:
      'Remember the 10 + 3 + 76 = 89 partition across the 7 consciousness-dhātus!',
    distractorAnalysis: {
      0: {
        trapName: 'Vīthimutta Confusion',
        whyTempting: 'Three famous process-free functions.',
        refutation: 'Paṭisandhi, bhavaṅga, and cuti are all manoviññāṇadhātu.',
      },
      2: {
        trapName: 'Root-Class Error',
        whyTempting: 'None.',
        refutation: 'All akusala cittas are manoviññāṇadhātu.',
      },
      3: {
        trapName: 'Supramundane Swap',
        whyTempting: 'None.',
        refutation: 'There are 8 lokuttara cittas, all part of manoviññāṇadhātu.',
      },
    },
  },
  {
    id: 'ta-q-193',
    number: 193,
    tier: 'Advanced',
    subfield: 'sabhava-momentary-ontology',
    topic: 'Upādinnaka vs. Anupādinnaka Rūpa',
    sourceAnchor: 'Dhammasaṅgaṇī §653; Visuddhimagga XIV.73',
    stem: 'In Dhammasaṅgaṇī and Abhidhamma rūpa classification, what does "upādinnaka-rūpa" ("clung-to materiality") specifically designate?',
    options: [
      'Gold, houses, and possessions owned greedily',
      'Strictly kamma-born materiality (kammaja-rūpa: sense-organs, heart-base, life-faculty, etc.) produced by past craving-and-kamma—as opposed to citta-, utu-, and āhāra-born materiality (anupādinnaka)',
      'Only unwholesome mental thoughts',
      'Inanimate stones outside the body',
    ],
    correctIndex: 1,
    correctExplanation:
      'Despite its literal look ("grasped at"), in Abhidhamma *upādinnaka* is a technical synonym for *kammaja* (born of past kamma, which is fueled by clinging/taṇhā in the prior life)! Thus, your living kamma-born eye-sensitivity is upādinnaka-rūpa, while your citta-born breath/posture, utu-born body temperature, and external mountains are anupādinnaka-rūpa!',
    teachingTakeaway:
      'Watch out for that classic translation trap: *upādinnaka* does NOT mean "things you greedily cling to right now"—it means "materiality produced as the kammic fruit of past clinging"!',
    distractorAnalysis: {
      0: {
        trapName: 'Sutta-Literalist Trap',
        whyTempting: 'Upādāna means clinging.',
        refutation: 'Houses and gold are external utuja-rūpa, strictly anupādinnaka.',
      },
      2: {
        trapName: 'Mental Category Error',
        whyTempting: 'Clinging is mental.',
        refutation: 'Upādinnaka in the rūpa triplet refers specifically to kamma-born physical matter.',
      },
      3: {
        trapName: 'Inversion Error',
        whyTempting: 'None.',
        refutation: 'Stones are anupādinnaka.',
      },
    },
  },
  {
    id: 'ta-q-194',
    number: 194,
    tier: 'Expert',
    subfield: 'patthana-24-conditions',
    topic: 'Sixteen-fold vs. Twenty-Four Conditions in Jhāna/Magga',
    sourceAnchor: 'Paṭṭhāna; Abhidhammatthasaṅgaha VIII.20',
    stem: 'How many conditional relations (out of the 24) can simultaneously operate inside a single moment of supramundane first-jhāna Sotāpatti-magga-citta?',
    options: [
      'Only 1 (magga-paccaya)',
      'A dense overlapping web including hetu (3 roots), ārammaṇa (Nibbāna), adhipati (ārammaṇādhipati + 1 sahajātādhipati), anantara/samanantara/natthi/vigata (from gotrabhū), sahajāta, aññamañña, nissaya, upanissaya, purejāta (hadayavatthu), āsevana (Wait—gotrabhū conditioned magga via āsevana!), kamma (sahajāta), āhāra, indriya, jhāna, magga, sampayutta, vippayutta, atthi, and avigata—omitting strictly vipāka and pacchājāta (as conditioning factor onto itself)',
      'Zero, because supramundane states are unconditioned',
      'Strictly 24 out of 24 simultaneously',
    ],
    correctIndex: 1,
    correctExplanation:
      'Wait—check every detail! Sotāpatti-magga is kusala (NOT vipāka, so vipāka-paccaya does NOT apply inside magga-citta, whereas Phala HAS vipāka-paccaya!); it is conditioned by gotrabhū via anantara/samanantara/natthi/vigata/anantarūpanissaya AND āsevana; Nibbāna via ārammaṇa/ārammaṇādhipati/ārammaṇūpanissaya; hadayavatthu via purejāta/nissaya/vippayutta/atthi/avigata; and internally by hetu, sahajāta, aññamañña, kamma, āhāra, indriya, jhāna, magga, sampayutta! (While pacchājāta runs from magga outward to pre-existing bodily rūpa, not inward to magga itself.)',
    teachingTakeaway:
      'Notice the razor-sharp difference between Magga and Phala: Magga is kusala (has āsevana from gotrabhū, NO vipāka-paccaya internally); Phala is vipāka (has vipāka-paccaya internally, NO āsevana)!',
    distractorAnalysis: {
      0: {
        trapName: 'Single-Condition Reduction',
        whyTempting: 'Magga-citta is named after magga.',
        refutation: 'Paṭṭhāna never operates with just one isolated condition.',
      },
      2: {
        trapName: 'Unconditioned Path Error',
        whyTempting: 'Lokuttara sounds unconditioned.',
        refutation: 'Only Nibbāna is unconditioned; magga and phala cittas are conditioned (saṅkhata) supramundane events!',
      },
      3: {
        trapName: 'All-24 Overclaim',
        whyTempting: 'Magga is the supreme wholesome moment.',
        refutation: 'Vipāka-paccaya cannot operate inside active kusala magga-citta (only in resultant phala-citta).',
      },
    },
  },
  {
    id: 'ta-q-195',
    number: 195,
    tier: 'Intermediate',
    subfield: 'commentarial-visuddhimagga',
    topic: 'Sixteen-Step Ānāpānasati in Visuddhimagga VIII',
    sourceAnchor: 'Visuddhimagga VIII.145–244',
    stem: 'Where in the Visuddhimagga does Buddhaghosa demonstrate how breath mindfulness (ānāpānasati) bridges calm concentration (samatha) directly into analytical insight (vipassanā)?',
    options: [
      'Chapter I under Pātimokkha rules',
      'Chapter VIII, showing how the first twelve steps establish 1st–4th/5th jhāna via the luminous breath-paṭibhāga-nimitta while the final tetrad (impermanence, fading away, cessation, relinquishment) launches vipassanā onto the breath, body, feeling, and jhāna-mind',
      'Chapter XII under psychic flight',
      'Chapter XXIII only',
    ],
    correctIndex: 1,
    correctExplanation:
      'In Visuddhimagga VIII.145–244, Buddhaghosa maps all 16 steps of the Ānāpānasati Sutta (MN 118): steps 1–4 count and follow the breath-touch at the nostrils until paṭibhāga-nimitta yields full jhāna; steps 5–12 refine feeling and mind through jhāna; and steps 13–16 (aniccānupassī, virāgānupassī, nirodhānupassī, paṭinissaggānupassī) pivot from samatha into pure vipassanā.',
    teachingTakeaway:
      'Breath mindfulness is the single kammaṭṭhāna in Visuddhimagga explicitly shown carrying a practitioner all the way from counting breaths to Arahatta-phala.',
    distractorAnalysis: {
      0: {
        trapName: 'Chapter Misplacement',
        whyTempting: 'Sīla opens the book.',
        refutation: 'Sīla is Ch. I–II; ānāpānasati is Ch. VIII (Anussati-niddesa).',
      },
      2: {
        trapName: 'Iddhi Misplacement',
        whyTempting: 'Breathing/wind powers.',
        refutation: 'Ch. XII–XIII cover iddhis and abhiññās.',
      },
      3: {
        trapName: 'Closing Chapter Misplacement',
        whyTempting: 'Insight is near the end.',
        refutation: 'Ch. XXIII covers the benefits of paññā and Nirodha-samāpatti.',
      },
    },
  },
  {
    id: 'ta-q-196',
    number: 196,
    tier: 'Basic',
    subfield: 'cittavithi-bhavanga',
    topic: 'Sixteen-Fold vs. Twenty-Four Kamma Categories',
    sourceAnchor: 'Abhidhammatthasaṅgaha V.18–22',
    stem: 'In Theravāda kamma theory, what is the "order of ripening" (pākadāna-pariyāya) determining which kamma takes precedence at the death moment to produce the next birth?',
    options: [
      'Chronological oldest first',
      'Weighty kamma (garuka) → Death-proximate kamma (āsanna) → Habitual kamma (āciṇṇa) → Reserve/residual kamma (kaṭattā)',
      'Alphabetical order of deed names',
      'Physical size of the monastery donated',
    ],
    correctIndex: 1,
    correctExplanation:
      'Abhidhammatthasaṅgaha V.20 establishes the exact priority hierarchy: (1) Garuka (weighty—either the 5 ānantarika crimes or mastered rūpa/arūpa jhānas, overriding everything else); (2) Āsanna (remembered or performed right before death); (3) Āciṇṇa (habitual daily character); (4) Kaṭattā (any random past deed if the first three are absent).',
    teachingTakeaway:
      'Notice the pastoral brilliance of #2 (āsanna) vs. #3 (āciṇṇa): absent weighty garuka kamma, a deathbed wholesome reminder (āsanna) can elevate the next paṭisandhi—yet habitual daily practice (āciṇṇa) shapes what spontaneously surfaces in the dying mind!',
    distractorAnalysis: {
      0: {
        trapName: 'FIFO Queue Myth',
        whyTempting: 'First-in-first-out fairness.',
        refutation: 'Kamma is non-linear; a weighty deed today overrides deeds from 10,000 lives ago.',
      },
      2: {
        trapName: 'Absurdity',
        whyTempting: 'None.',
        refutation: 'No alphabetical sorting exists in kamma.',
      },
      3: {
        trapName: 'Materialistic Merit Myth',
        whyTempting: 'External gift size.',
        refutation: 'Garuka depends on cetanā intensity and jhāna/ānantarika gravity, not square footage.',
      },
    },
  },
  {
    id: 'ta-q-197',
    number: 197,
    tier: 'Intermediate',
    subfield: 'sabhava-momentary-ontology',
    topic: 'Five Ānantarika Weighty Karmas',
    sourceAnchor: 'Abhidhammatthasaṅgaha V.20; Vinaya / AN 5.129',
    stem: 'Why are the five ānantarika-kammas (matricide, patricide, killing an Arahant, wounding a Buddha, creating a Saṅgha schism) classified as "garuka" (weighty) in Abhidhamma rebirth mechanics?',
    options: [
      'Because a monastic council votes on them',
      'Because their extreme unwholesome cetanā overrides every other mundane kamma, producing inevitable rebirth in Avīci hell in the very next mind-moment after cuti-citta (anantarā) with zero intermediate delay',
      'Because they automatically trigger Nirodha-samāpatti',
      'Because they prevent future awakening forever across eternity',
    ],
    correctIndex: 1,
    correctExplanation:
      'Notice the very word "ānantarika" ("immediately next without interval"): once committed, no deathbed charity or jhāna can postpone its next-life paṭisandhi—even King Ajātasattu, despite deeply reforming and attaining faith later, could not attain Sotāpatti in that life due to patricide and fell into Lohakumbhī hell immediately upon death (later destined for Paccekabuddhahood!).',
    teachingTakeaway:
      'Even ānantarika kamma is NOT eternal damnation—once its next-life vipāka expires, future liberation remains open.',
    distractorAnalysis: {
      0: {
        trapName: 'Legalistic Confusion',
        whyTempting: 'Vinaya pārājikas are voted/adjudicated.',
        refutation: 'Ānantarika gravity operates by natural kamma-niyāma, not monastic voting.',
      },
      2: {
        trapName: 'Opposite Extreme',
        whyTempting: 'None.',
        refutation: 'Nirodha-samāpatti is exclusively for Anāgāmins/Arahants.',
      },
      3: {
        trapName: 'Eternal Hell Myth',
        whyTempting: 'Abrahamic eternal damnation.',
        refutation: 'Buddhism teaches ALL hells are impermanent and finite.',
      },
    },
  },
  {
    id: 'ta-q-198',
    number: 198,
    tier: 'Advanced',
    subfield: 'paramattha-vs-pannatti',
    topic: 'Vīriyārambha vs. Kusala Chanda (Desire-to-Act)',
    sourceAnchor: 'Aṭṭhasālinī 132; Abhidhammatthasaṅgaha II.3',
    stem: 'How does Theravāda Abhidhamma distinguish *chanda* (ethically variable wish-to-act, kattukamyatā-chanda) from *lobha* (unwholesome greed/craving)?',
    options: [
      'They are identical; Buddhists must eliminate all chanda too',
      'Lobha clings greedily with egoic grasping and self-delusion, whereas chanda is the bare intentional impulse to act/accomplish (kattukamyatā)—which becomes wholesome *dhammacchanda* (first of the 4 iddhipādas!) driving the Noble Path and present even in an Arahant’s compassionate kiriya actions',
      'Chanda is physical matter while lobha is mental',
      'Lobha is wholesome while chanda is unwholesome',
    ],
    correctIndex: 1,
    correctExplanation:
      'This distinction resolves the famous paradox "Isn’t wanting enlightenment just more craving (taṇhā)?" Abhidhamma separates *lobha/taṇhā* (akusala cetasika rooted in delusion) from *kattukamyatā-chanda* (one of the 6 ethically variable pakiṇṇaka cetasikas). Seeking Nibbāna or teaching out of compassion is wholesome *kusalacchanda* (and in an Arahant, pure *kiriya-chanda*), wholly free of lobha!',
    teachingTakeaway:
      'Never tell beginners "kill all desire"—show them the Abhidhamma line between *lobha* (selfish grasping) and *chanda* (clean purposeful aspiration).',
    distractorAnalysis: {
      0: {
        trapName: 'Anti-Motivation Fallacy',
        whyTempting: 'English "desire" conflates taṇhā and chanda.',
        refutation: 'Even the Buddha teaches chanda as the very first iddhipāda ("base of spiritual power").',
      },
      2: {
        trapName: 'Materialization Error',
        whyTempting: 'None.',
        refutation: 'Both chanda and lobha are immaterial cetasikas.',
      },
      3: {
        trapName: 'Polarity Inversion',
        whyTempting: 'None.',
        refutation: 'Lobha is strictly akusala; chanda is ethically variable.',
      },
    },
  },
  {
    id: 'ta-q-199',
    number: 199,
    tier: 'Expert',
    subfield: 'sabhava-momentary-ontology',
    topic: 'Paramattha-sabhāva & Nibbāna as "Sabhāva-dhamma"',
    sourceAnchor: 'Paramatthadīpanī; Visuddhimagga XVI; Aṭṭhasālinī',
    stem: 'In Theravāda scholasticism, does unconditioned Nibbāna possess "sabhāva" (intrinsic nature/mark), and if so, in what precise sense?',
    options: [
      'No—Nibbāna is pure emptiness lacking any sabhāva',
      'Yes—Nibbāna possesses its own unique intrinsic nature (sabhāva) as the unconditioned peaceful element (santi-lakkhaṇa), distinguishing it analytically from conditioned phenomena and conceptual paññattis, yet completely devoid of conditioned uppāda-ṭhiti-bhaṅga',
      'Yes—the exact same conditioned sabhāva as earth and fire',
      'Only during the Buddha’s lifetime',
    ],
    correctIndex: 1,
    correctExplanation:
      'All four paramatthas—including Nibbāna—possess sabhāva in Theravāda Abhidhamma (which is precisely why Nibbāna is a paramattha rather than a paññatti!): Nibbāna’s characteristic (lakkhaṇa) is peace (santi), its function is non-death (accuti), its manifestation is signlessness (animitta), and it has NO proximate cause (apadaṭṭhāna) because it is unconditioned!',
    teachingTakeaway:
      'Remember that famous Buddhaghosa exception in the 4-part template for Nibbāna: Characteristic = Peace; Function = Unchangingness; Manifestation = Signlessness; Proximate Cause = NONE (apadaṭṭhāna)!',
    distractorAnalysis: {
      0: {
        trapName: 'Madhyamaka Conflation',
        whyTempting: 'Nāgārjuna denies svabhāva to everything including nirvāṇa.',
        refutation: 'Theravāda grants analytical sabhāva (santi-lakkhaṇa) to Nibbāna precisely to keep it real rather than abhāva-paññatti.',
      },
      2: {
        trapName: 'Conditioning Nibbāna',
        whyTempting: 'Grouping all 4 paramatthas.',
        refutation: 'Conditioned dhammas have conditioned sabhāva (arising/ceasing); Nibbāna’s sabhāva is strictly unconditioned (apadaṭṭhāna).',
      },
      3: {
        trapName: 'Historical Limitation',
        whyTempting: 'None.',
        refutation: 'Nibbāna is timeless (akālika / nicca).',
      },
    },
  },
  {
    id: 'ta-q-200',
    number: 200,
    tier: 'Intermediate',
    subfield: 'cittavithi-bhavanga',
    topic: 'Why Sense-Door Consciousness Cannot Run Without Bhavaṅga Vibration',
    sourceAnchor: 'Abhidhammatthasaṅgaha IV.6–8',
    stem: 'Before an eye-door consciousness (cakkhu-viññāṇa) can see a flower, why must three passive moments (atīta-bhavaṅga, bhavaṅga-calana, bhavaṅgupaccheda) and one kiriya moment (pañcadvārāvajjana) precede it?',
    options: [
      'Because consciousness needs to warm up physically like a muscle',
      'Because bhavaṅga is tuned to the prior-life rebirth object and must be disturbed and arrested (calana → upaccheda) so pañcadvārāvajjana can break off the stream and orient awareness toward the newly impinging visible object',
      'Because eye-consciousness is generated by the heart-base directly',
      'Because 7 javanas come first',
    ],
    correctIndex: 1,
    correctExplanation:
      'Bhavaṅga flows continuously facing its own prior-life object. When a flower’s color strikes eye-sensitivity at atīta-bhavaṅga, the impact vibrates bhavaṅga (calana) and halts it (upaccheda), allowing pañcadvārāvajjana (5-door adverting) to turn attention away from bhavaṅga’s old object toward the eye-door—without that arrest-and-advert mechanism, seeing could never interrupt deep sleep or prior focus!',
    teachingTakeaway:
      'Think of pañcadvārāvajjana as the hardware interrupt handler pivoting the CPU from its background loop to the incoming visual port.',
    distractorAnalysis: {
      0: {
        trapName: 'Physical Muscle Analogy',
        whyTempting: 'Sounds intuitive.',
        refutation: 'Cittas do not need physical warm-up; it is a functional cognitive-object switch.',
      },
      2: {
        trapName: 'Wrong Physical Base',
        whyTempting: 'Hadayavatthu supports thinking.',
        refutation: 'Eye-consciousness depends strictly on cakkhu-pasāda, not hadayavatthu.',
      },
      3: {
        trapName: 'Sequence Reversal',
        whyTempting: 'Javana is important.',
        refutation: 'Javanas run at moments 9–15, AFTER seeing, receiving, investigating, and determining.',
      },
    },
  },
  {
    id: 'ta-q-201',
    number: 201,
    tier: 'Intermediate',
    subfield: 'seven-canonical-books',
    topic: 'Kathāvatthu vs. Puggalapaññatti Continuity',
    sourceAnchor: 'Puggalapaññatti; Kathāvatthu I.1',
    stem: 'How do Books IV (Puggalapaññatti) and V (Kathāvatthu) of the Pāli Abhidhammapiṭaka form a coordinated one-two philosophical punch regarding personal identity?',
    options: [
      'Book IV endorses an ultimate person while Book V rejects the aggregates',
      'Book IV preserves all Sutta person-classifications (stream-enterer, wrathful person, etc.) explicitly as conventional designations (paññatti), clearing the stage for Book V (Kv I.1) to prove that any attempt to elevate "person" into an ultimate reality (paramattha) collapses into contradiction',
      'Both books argue that "person" does not even exist conventionally',
      'Book IV is about plants while Book V is about animals',
    ],
    correctIndex: 1,
    correctExplanation:
      'Placed deliberately back-to-back in the Sattappakaraṇa, Puggalapaññatti first validates ethical and soteriological person-talk as sammuti-paññatti ("useful convention"), so that when Kathāvatthu I.1 immediately refutes Pudgalavāda, Theravāda cannot be accused of erasing moral responsibility or Sutta person-teachings!',
    teachingTakeaway:
      'Never read Kathāvatthu I.1 in isolation from Puggalapaññatti: together they establish "conventional persons YES, ultimate persons NO."',
    distractorAnalysis: {
      0: {
        trapName: 'Direct Inversion',
        whyTempting: 'Misreading "Puggala" in Book IV’s title.',
        refutation: 'Book IV explicitly calls persons *paññatti*, never paramattha.',
      },
      2: {
        trapName: 'Radical Eliminativism',
        whyTempting: 'Anattā extremism.',
        refutation: 'Book IV devotes an entire canonical treatise precisely to legitimate conventional person-types!',
      },
      3: {
        trapName: 'Absurd Topic Swap',
        whyTempting: 'None.',
        refutation: 'Both center on human/moral taxonomy and Abhidhamma ontology.',
      },
    },
  },
  {
    id: 'ta-q-202',
    number: 202,
    tier: 'Advanced',
    subfield: 'patthana-24-conditions',
    topic: 'Citta-Rūpa Mutuality Exception at Conception Only',
    sourceAnchor: 'Paṭṭhāna I.7; Abhidhammatthasaṅgaha VIII.17',
    stem: 'At which single instant in an entire lifetime do mentality (nāma: paṭisandhi-citta + cetasikas) and materiality (rūpa: hadayavatthu) mutually condition each other through Aññamañña-paccaya?',
    options: [
      'At every breath',
      'At the exact single moment of rebirth-linking (paṭisandhi-citta) in five-aggregate realms',
      'Only at the moment of death (cuti-citta)',
      'Only during dreamless sleep',
    ],
    correctIndex: 1,
    correctExplanation:
      'Throughout ordinary life after conception, hadayavatthu arises *before* the cittas it supports (purejāta-nissaya, no aññamañña), and citta produces cittaja-rūpa one-way (sahajāta, no aññamañña). ONLY at the exact single instant of conception (paṭisandhi) do hadayavatthu and paṭisandhi-citta co-arise simultaneously and support each other reciprocally via aññamañña-paccaya!',
    teachingTakeaway:
      'Remember this rare exception: conception (paṭisandhi) is the sole moment where mind and heart-base stand together like two poles of a tripod (aññamañña)!',
    distractorAnalysis: {
      0: {
        trapName: 'Overgeneralization Error',
        whyTempting: 'Mind and body interact constantly.',
        refutation: 'Interaction across life operates via purejāta, sahajāta, and pacchājāta—not mind–matter aññamañña.',
      },
      2: {
        trapName: 'Death Swap',
        whyTempting: 'End-of-life transition.',
        refutation: 'At cuti, hadayavatthu arose 17 moments earlier (purejāta), not simultaneously.',
      },
      3: {
        trapName: 'Sleep Confusion',
        whyTempting: 'Bhavaṅga.',
        refutation: 'During sleep bhavaṅga still rests on pre-arisen hadayavatthu via vatthu-purejāta.',
      },
    },
  },
  {
    id: 'ta-q-203',
    number: 203,
    tier: 'Expert',
    subfield: 'kathavatthu-logic',
    topic: 'Kathāvatthu on Whether Space Is Visible',
    sourceAnchor: 'Kathāvatthu VI.6; Dhammasaṅgaṇī',
    stem: 'In Theravāda Abhidhamma ontology (and Kathāvatthu debates), when you look at an empty sky or a gap between two trees, what are you actually seeing through eye-consciousness?',
    options: [
      'Unconditioned empty space (ākāsa-dhātu) directly through eye-sensitivity',
      'Strictly visible color/light patches (rūpārammaṇa—e.g., blue sky or contrasting edges), while the "gap/space" (ākāsa-dhātu or infinite space) is inferred/constructed by subsequent mind-door processes rather than directly seen by cakkhu-viññāṇa',
      'Pure Nibbāna',
      'Your own retina',
    ],
    correctIndex: 1,
    correctExplanation:
      'Because eye-consciousness (cakkhu-viññāṇa) takes EXCLUSIVELY visible color/form (vaṇṇāyatana / rūpārammaṇa) as its object, and pariccheda-ākāsa-dhātu is a subtle non-impacting (appaṭigha / sukhuma) anipphanna-rūpa, the physical eye NEVER sees "empty space"—the mind-door infers "gap/opening" by contrasting color boundaries!',
    teachingTakeaway:
      'Notice how rigorously empirical Theravāda optics is: the retina only receives color/light; "3D empty space" is a mind-door synthesis.',
    distractorAnalysis: {
      0: {
        trapName: 'Commonsense Optics Error',
        whyTempting: 'We say "I see the empty gap."',
        refutation: 'Ākāsa-dhātu is sukhuma appaṭigha rūpa, wholly invisible to eye-door vīthi.',
      },
      2: {
        trapName: 'Romantic Mysticism',
        whyTempting: 'Blue sky metaphors in Dzogchen/Zen.',
        refutation: 'Blue sky is conditioned utuja vaṇṇa-rūpa, never Nibbāna.',
      },
      3: {
        trapName: 'Internal Organ Error',
        whyTempting: 'Cakkhu-pasāda.',
        refutation: 'Pasāda-rūpa is itself sukhuma and invisible to external eye-cognition.',
      },
    },
  },
  {
    id: 'ta-q-204',
    number: 204,
    tier: 'Intermediate',
    subfield: 'commentarial-visuddhimagga',
    topic: 'Three Modes of Vipassanā Comprehension of Formations',
    sourceAnchor: 'Visuddhimagga XX.18–90',
    stem: 'When Buddhaghosa analyzes the three universal marks in Visuddhimagga XX, how does he correlate impermanence, dukkha, and non-self with *three specific modes* of contemplation?',
    options: [
      'Past, present, future',
      'Anicca = "not existing after having been" (hutvā abhāvaṭṭhena); Dukkha = "oppressed by incessant rise and fall" (udayabbaya-pīḷanaṭṭhena); Anattā = "uncontrollable / empty of inner sovereign" (avasavattanaṭṭhena)',
      'Body, speech, mind',
      'Greed, hatred, delusion',
    ],
    correctIndex: 1,
    correctExplanation:
      'Visuddhimagga XX–XXI defines each mark razor-sharply: Impermanence means utter non-persistence after arising (hutvā abhāva); Dukkha (even for pleasant jhānas!) means relentless oppression by arising-and-vanishing (udayabbaya-pīḷana); Non-Self means utter lack of mastery/ownership—refusing commands like "let me stay young or happy" (avasavattana).',
    teachingTakeaway:
      'That definition of dukkha ("udayabbaya-pīḷana") explains why even sublime jhāna bliss is still technically dukkha-sacca: anything you have to keep maintaining against vanishing is inherently unstable.',
    distractorAnalysis: {
      0: {
        trapName: 'Temporal Slice Error',
        whyTempting: 'Anicca relates to time.',
        refutation: 'Doesn’t capture the specific commentarial glosses of all three marks.',
      },
      2: {
        trapName: 'Three Doors Error',
        whyTempting: 'Triad.',
        refutation: 'Unrelated.',
      },
      3: {
        trapName: 'Three Roots Error',
        whyTempting: 'Triad.',
        refutation: 'Unrelated.',
      },
    },
  },
  {
    id: 'ta-q-205',
    number: 205,
    tier: 'Basic',
    subfield: 'paramattha-vs-pannatti',
    topic: 'Sixteen Cetasikas That Arise Conditionally (Aniyata-yogi)',
    sourceAnchor: 'Abhidhammatthasaṅgaha II.10–14',
    stem: 'In Abhidhammatthasaṅgaha Chapter II, why are eleven of the 52 cetasikas (such as envy, stinginess, worry, conceit, the 3 abstinences, and the 2 illimitables) termed "aniyata-yogi" (inconstant accompaniments)?',
    options: [
      'Because they arise randomly without any conditions',
      'Because even inside the specific class of citta to which they belong (e.g., dosa-mūla or mahākusala), they do NOT arise every time that citta occurs—arising only when specific situational triggers align',
      'Because they belong to rūpa sometimes and citta other times',
      'Because they exist only in past lives',
    ],
    correctIndex: 1,
    correctExplanation:
      'Unlike the 7 universals, 4 akusala universals, or 19 sobhana universals (which ALWAYS appear in their host cittas), the 11 aniyata-yogi factors appear only occasionally even within their compatible cittas: e.g., anger (dosa-mūla) can arise *without* envy (issā) or stinginess (macchariya); generosity (mahākusala) can arise *without* karuṇā or virati.',
    teachingTakeaway:
      'Aniyata-yogi = optional/situational guest factors; Niyata-yogi = mandatory resident factors of that citta class.',
    distractorAnalysis: {
      0: {
        trapName: 'Uncaused Chaos Error',
        whyTempting: 'Translating aniyata as "uncertain."',
        refutation: 'Every factor arises strictly by Paṭṭhāna conditions, never randomly.',
      },
      2: {
        trapName: 'Category Crossing Error',
        whyTempting: 'Flexibility.',
        refutation: 'All 52 cetasikas are strictly mental factors, never rūpa.',
      },
      3: {
        trapName: 'Temporal Restriction',
        whyTempting: 'None.',
        refutation: 'They arise constantly in present daily life.',
      },
    },
  },
  {
    id: 'ta-q-206',
    number: 206,
    tier: 'Intermediate',
    subfield: 'cittavithi-bhavanga',
    topic: 'Why Bhavaṅga Does Not Break in Asaññasatta (Mindless Realm)',
    sourceAnchor: 'Abhidhammatthasaṅgaha V.10, VI.26',
    stem: 'What constitutes the unique ontological exception of the "Non-Percipient" (Asaññasatta) Brahma realm in Theravāda Abhidhamma cosmology?',
    options: [
      'Beings there have ONLY citta and zero rūpa',
      'Beings there possess ONLY materiality (17 kamma-born and utu-born rūpas) for an entire aeon with ZERO citta, ZERO cetasikas, and ZERO bhavaṅga—restarting consciousness only when kamma-life expires and cuti/paṭisandhi resumes in kāmaloka',
      'Beings there dwell permanently in Nibbāna',
      'Beings there have 2 bhavaṅgas running simultaneously',
    ],
    correctIndex: 1,
    correctExplanation:
      'Just as the 4 arūpa realms have ONLY nāma (zero rūpa), the single Asaññasatta realm (attained by meditators who attain 5th jhāna and develop revulsion toward all perception/mind) has ONLY rūpa (ekavokāra-bhava: one-aggregate existence of 17 rūpas, no sense-bases or heart-base!) with ZERO consciousness for 500 aeons, until a past kāmāvacara kamma sparks paṭisandhi directly in kāmaloka!',
    teachingTakeaway:
      'Look at the cosmic symmetry of Theravāda Abhidhamma: Ekavokāra (1 aggregate: rūpa only in Asaññasatta) ↔ Catuvokāra (4 mental aggregates: nāma only in Arūpaloka) ↔ Pañcavokāra (all 5 aggregates in Kāma/Rūpa realms)!',
    distractorAnalysis: {
      0: {
        trapName: 'Arūpaloka Swap',
        whyTempting: 'Both are extreme Brahma realms.',
        refutation: 'Mind-only without matter is ARŪPALOKA; matter-only without mind is ASAÑÑASATTA.',
      },
      2: {
        trapName: 'Nibbāna Confusion',
        whyTempting: 'No mental suffering.',
        refutation: 'Asaññasatta is a mundane samsāric cul-de-sac that ends in lower-realm rebirth when its kamma expires.',
      },
      3: {
        trapName: 'Dual-Bhavaṅga Absurdity',
        whyTempting: 'None.',
        refutation: 'Zero bhavaṅga exists in Asaññasatta.',
      },
    },
  },
  {
    id: 'ta-q-207',
    number: 207,
    tier: 'Advanced',
    subfield: 'cittavithi-bhavanga',
    topic: 'How Asaññasatta Transition Tests Anantara-paccaya',
    sourceAnchor: 'Paṭṭhāna; Visuddhimagga XVII; Abhidhammatthasaṅgaha V.10',
    stem: 'In Theravāda Abhidhamma, what links the last consciousness a yogi had *before* being reborn in the mindless Asaññasatta realm (500 aeons earlier) to the first paṭisandhi-citta *after* exiting Asaññasatta?',
    options: [
      'A continuous hidden subconsciousness inside Asaññasatta',
      'Anantara-paccaya bridges across the 500-aeon gap of zero consciousness (just as in 7-day Nirodha-samāpatti), while past kāmāvacara kamma triggers the new paṭisandhi via nānākkhaṇika-kamma-paccaya when the Asaññasatta vital-nonad kalāpas expire',
      'An intermediate state (antarābhava)',
      'A creator deity restarting the brain',
    ],
    correctIndex: 1,
    correctExplanation:
      'Just as Nirodha-samāpatti suspends citta for up to 7 days, Asaññasatta suspends citta for 500 aeons! Because zero mental moments arose in between, the final cuti-citta of the prior human/deva life remains ordinally adjacent via anantara-paccaya to the next kāmāvacara paṭisandhi-citta—while the pre-Asaññasatta non-5th-jhāna kamma supplies the new paṭisandhi object!',
    teachingTakeaway:
      'Two edge cases prove the identical theorem in Theravāda: Nirodha-samāpatti (7 days) and Asaññasatta (500 aeons) both show anantara-paccaya measures *mental adjacency*, not clock-time!',
    distractorAnalysis: {
      0: {
        trapName: 'Secret-Consciousness Fallacy',
        whyTempting: '500 aeons without mind feels impossible to bridge.',
        refutation: 'Asaññasatta is literally defined by zero citta/cetasika.',
      },
      2: {
        trapName: 'Antarābhava Import',
        whyTempting: 'Limbo.',
        refutation: 'Theravāda rejects antarābhava; Asaññasatta is a full physical Brahma realm, not a bardo.',
      },
      3: {
        trapName: 'Theistic Intervention',
        whyTempting: 'None.',
        refutation: 'Buddhism rejects any creator deity.',
      },
    },
  },
  {
    id: 'ta-q-208',
    number: 208,
    tier: 'Intermediate',
    subfield: 'seven-canonical-books',
    topic: 'Dhātukathā vs. Puggalapaññatti Focus',
    sourceAnchor: 'Dhātukathā Ch. 1–14',
    stem: 'Which canonical Abhidhamma treatise applies fourteen intricate analytical methods (beginning with "included and unincluded," "associated and dissociated") to reconcile the aggregates, sense-bases, and elements?',
    options: [
      'Puggalapaññatti',
      'Kathāvatthu',
      'Dhātukathā',
      'Yamaka',
    ],
    correctIndex: 2,
    correctExplanation:
      'The Dhātukathā ("Discourse on Elements," Book III) systematically runs 125 subject terms through 14 relational modes—saṅgahita/asaṅgahita (inclusion/non-inclusion) and sampayutta/vippayutta (mental association/dissociation)—across the 5 khandhas, 12 āyatanas, and 18 dhātus.',
    teachingTakeaway:
      'Remember the keyword pair for Dhātukathā: *saṅgaha* (inclusion) & *sampayoga* (association) across 14 methods.',
    distractorAnalysis: {
      0: {
        trapName: 'Adjacent Book Swap',
        whyTempting: 'Book IV.',
        refutation: 'Puggalapaññatti classifies person-types numerically.',
      },
      1: {
        trapName: 'Controversy Book Swap',
        whyTempting: 'Book V.',
        refutation: 'Kathāvatthu conducts sectarian debates.',
      },
      3: {
        trapName: 'Logic Pairs Swap',
        whyTempting: 'Book VI.',
        refutation: 'Yamaka tests direct/converse quantifier conversion across 10 chapters.',
      },
    },
  },
  {
    id: 'ta-q-209',
    number: 209,
    tier: 'Advanced',
    subfield: 'sabhava-momentary-ontology',
    topic: 'Why Rūpa-Jīvitindriya Preserves Only Kamma-Born Matter',
    sourceAnchor: 'Abhidhammatthasaṅgaha VI.4, VI.16–22',
    stem: 'Why is material life-faculty (rūpa-jīvitindriya) present inside all 9 kamma-born kalāpas, yet COMPLETELY ABSENT from citta-born, utu-born, and āhāra-born kalāpas?',
    options: [
      'Because citta, utu, and āhāra matter is dead external rock',
      'Because citta, utu, and āhāra-born clusters are continuously sustained by their own immediate present generators (present mind, heat, nutriment), whereas kamma-born organs (eye, ear, heart-base) originate from *past* kamma and require an ongoing kamma-derived vital principle (rūpa-jīvitindriya) inside each cluster to maintain organic liveliness across their 17-moment span',
      'Because rūpa-jīvitindriya is an unwholesome mental factor',
      'Because only plants have rūpa-jīvitindriya',
    ],
    correctIndex: 1,
    correctExplanation:
      'Notice the functional elegance: your bodily organs (eyes, ears, heart-base) are generated by past kamma, which is no longer present right now—so each kamma-born kalāpa carries internal rūpa-jīvitindriya ("vitality") keeping the organ biologically alive (which is also why Asaññasatta mindless beings survive physically for aeons via jīvita-navaka kalāpas!).',
    teachingTakeaway:
      'Abhidhamma splits life-faculty into TWO paramatthas: nāma-jīvitindriya (universal cetasika preserving co-arisen mental states) and rūpa-jīvitindriya (preserving kammaja-kalāpas)!',
    distractorAnalysis: {
      0: {
        trapName: 'Somatic Exclusion Error',
        whyTempting: 'Living vs. non-living.',
        refutation: 'Citta-, utu-, and āhāra-born kalāpas inside your living flesh are genuine parts of a living organism too.',
      },
      2: {
        trapName: 'Ethical/Mental Confusion',
        whyTempting: 'Confusing with nāma-jīvitindriya.',
        refutation: 'Rūpa-jīvitindriya is physical avyākata materiality.',
      },
      3: {
        trapName: 'Botanical Misattribution',
        whyTempting: 'Plants seem alive.',
        refutation: 'Classical Theravāda holds plants lack kamma-born kalāpas (and lack consciousness), growing instead by bīja-niyāma and utu-born matter!',
      },
    },
  },
  {
    id: 'ta-q-210',
    number: 210,
    tier: 'Expert',
    subfield: 'commentarial-visuddhimagga',
    topic: 'Are Plants Sentient in Classical Theravāda Abhidhamma?',
    sourceAnchor: 'Kathāvatthu-aṭṭhakathā; Milindapañha; Vinaya Pācittiya 11',
    stem: 'How does classical Theravāda Abhidhamma (contrasted with Jainism and certain Indian animisms) classify trees and plants?',
    options: [
      'As possessing one-sense consciousness (ekendriya-jīva) and kamma-born life-faculty',
      'As purely utu-born material formations governed by bīja-niyāma (botanical seed-law) and utu-niyāma—lacking citta, cetasikas, paṭisandhi, and kamma-born jīvitindriya—even though monastic Vinaya prohibits destroying living vegetation (bhūtagāma) to honor ecological life and avoid offending tree-dwelling devatās or laity',
      'As reborn Arahants',
      'As unconditioned elements',
    ],
    correctIndex: 1,
    correctExplanation:
      'In direct polemic against Jainism’s ekendriya-jīva (one-sensed souls in plants and water), Theravāda Abhidhamma denies consciousness, kamma, or rebirth to plants: trees grow via utuja-kalāpas and bīja-niyāma ("seed-order"), while Vinaya protects plants as *bhūtagāma* ("growth/vegetation") out of ecological compassion, lay sensibility, and respect for arborial devatās.',
    teachingTakeaway:
      'Distinguish bīja-niyāma (biological/botanical growth without citta) from sentient pañcavokāra life (with paṭisandhi and kamma-born jīvitindriya).',
    distractorAnalysis: {
      0: {
        trapName: 'Jain Ekendriya-Jīva Import',
        whyTempting: 'Jains famously classify plants as one-sensed living souls.',
        refutation: 'Theravāda explicitly rejects ekendriya-jīva in Abhidhamma and Vinaya commentaries.',
      },
      2: {
        trapName: 'Animist Myth',
        whyTempting: 'Tree deities (rukkha-devatā) appear in Jātakas.',
        refutation: 'Rukkha-devatās are devas *living in/near* trees, NOT the biological plant itself!',
      },
      3: {
        trapName: 'Unconditioned Absurdity',
        whyTempting: 'None.',
        refutation: 'Plants are wholly conditioned utuja matter.',
      },
    },
  },
  {
    id: 'ta-q-211',
    number: 211,
    tier: 'Basic',
    subfield: 'cittavithi-bhavanga',
    topic: 'Sixteen Wholesome/Unwholesome vs. Twenty-One? Count of Jhāna Cittas',
    sourceAnchor: 'Abhidhammatthasaṅgaha I.18–26',
    stem: 'How many total sublime (mahaggata) consciousnesses belong to the Fine-Material (Rūpāvacara) and Immaterial (Arūpāvacara) spheres combined?',
    options: [
      '12 (8 Rūpāvacara + 4 Arūpāvacara)',
      '27 (15 Rūpāvacara [5 kusala + 5 vipāka + 5 kiriya] + 12 Arūpāvacara [4 kusala + 4 vipāka + 4 kiriya])',
      '54 total',
      '8 total',
    ],
    correctIndex: 1,
    correctExplanation:
      '15 Rūpāvacara (5 jhāna levels × kusala, vipāka, kiriya) + 12 Arūpāvacara (4 formless bases × kusala, vipāka, kiriya) = 27 mahaggata ("grown great / sublime") cittas. Notice there are ZERO akusala cittas in either sphere!',
    teachingTakeaway:
      'Verify the 89-citta grand sum easily: 54 Kāmāvacara + 15 Rūpāvacara + 12 Arūpāvacara + 8 Lokuttara = 89!',
    distractorAnalysis: {
      0: {
        trapName: 'Forgetting Vipāka and Kiriya',
        whyTempting: '4 Sutta jhānas + 4 arūpa = 8.',
        refutation: 'Each level has kusala (meditator), vipāka (Brahma rebirth/bhavaṅga), and kiriya (Arahant jhāna).',
      },
      2: {
        trapName: 'Kāmāvacara Count Hijack',
        whyTempting: '54 is a real citta count.',
        refutation: '54 is the count of kāmāvacara (sense-sphere) cittas.',
      },
      3: {
        trapName: 'Lokuttara Count Hijack',
        whyTempting: '8 is a real count.',
        refutation: '8 is the unexpanded lokuttara count.',
      },
    },
  },
  {
    id: 'ta-q-212',
    number: 212,
    tier: 'Intermediate',
    subfield: 'paramattha-vs-pannatti',
    topic: 'Six Pairs of Mental Pliancy/Tranquility in Sobhana Cetasikas',
    sourceAnchor: 'Abhidhammatthasaṅgaha II.6',
    stem: 'In the 19 universal beautiful factors (sobhana-sādhāraṇa), six pairs distinguish "kāya" (e.g., kāya-passaddhi) from "citta" (citta-passaddhi). What does "kāya" mean inside those six pairs?',
    options: [
      'The physical flesh body made of 28 rūpas',
      'The mental body (nāma-kāya)—specifically the accompanying aggregate of cetasikas (feeling, perception, formations)—paired alongside citta itself',
      'Only the bodily skin sensitivity',
      'The corpse in charnel-ground meditation',
    ],
    correctIndex: 1,
    correctExplanation:
      'Here "kāya" NEVER means physical matter! Kāya-passaddhi, kāya-lahutā, kāya-mudutā, kāya-kammaññatā, kāya-pāguññatā, and kāyujjukatā refer to the *collection of co-arisen cetasikas* ("mental body," nāma-kāya), harmonizing alongside *citta* (consciousness) itself—since these 12 factors are strictly mental cetasikas present even in bodiless arūpaloka!',
    teachingTakeaway:
      'Spot that classic Pāli translation trap: in Abhidhamma cetasika lists, *kāya* = "mental-factor group" (nāma-kāya), NOT physical body!',
    distractorAnalysis: {
      0: {
        trapName: 'Physical Kāya Misreading',
        whyTempting: 'In kāyānupassanā, kāya means physical body.',
        refutation: 'Bodily tranquility is physical cittaja-rūpa, whereas all 6 pairs of passaddhi/lahutā/mudutā are strictly immaterial mental cetasikas.',
      },
      2: {
        trapName: 'Sense-Organ Confusion',
        whyTempting: 'Kāya-pasāda.',
        refutation: 'Physical touch sensitivity is avyākata rūpa, absent in arūpa jhānas where sobhana-kāya-passaddhi flourishes.',
      },
      3: {
        trapName: 'Asubha Confusion',
        whyTempting: 'Visuddhimagga Ch. VI.',
        refutation: 'Completely unrelated.',
      },
    },
  },
  {
    id: 'ta-q-213',
    number: 213,
    tier: 'Advanced',
    subfield: 'patthana-24-conditions',
    topic: 'Fivefold Anantara-paccaya Exceptions?',
    sourceAnchor: 'Paṭṭhāna I.4; Abhidhammatthasaṅgaha VIII.14',
    stem: 'Across infinite saṃsāric rebirths, which single mental event in the Theravāda universe occurs WITHOUT ever acting as anantara-paccaya (proximity condition) for a subsequent consciousness?',
    options: [
      'First Sotāpatti-magga consciousness',
      'An Arahant’s final death-consciousness (parinibbāna-cuti-citta)',
      'Every ordinary dreamless sleep bhavaṅga',
      'Entering the 4th immaterial jhāna',
    ],
    correctIndex: 1,
    correctExplanation:
      'Every single non-parinibbāna citta—even before Nirodha-samāpatti or Asaññasatta!—conditions a later citta via anantara-paccaya. ONLY the Arahant’s final cuti-citta at an-upādisesa-parinibbāna ceases utterly without giving rise to any subsequent paṭisandhi or bhavaṅga!',
    teachingTakeaway:
      'Think of the majestic closure: *anantara-paccaya* runs unbroken for untold aeons until parinibbāna-cuti finally steps off the sequence.',
    distractorAnalysis: {
      0: {
        trapName: 'Path-Termination Error',
        whyTempting: 'Magga stops defilements.',
        refutation: 'Magga immediately conditions Phala via anantara-paccaya.',
      },
      2: {
        trapName: 'Sleep Pause Illusion',
        whyTempting: 'Sleep feels unconscious.',
        refutation: 'Each bhavaṅga moment continuously conditions the next bhavaṅga via anantara-paccaya.',
      },
      3: {
        trapName: 'Arūpa-Jhāna Error',
        whyTempting: 'High cessation.',
        refutation: 'Even after 4th arūpa jhāna (or Nirodha-samāpatti), a subsequent phala/bhavaṅga still arises.',
      },
    },
  },
  {
    id: 'ta-q-214',
    number: 214,
    tier: 'Expert',
    subfield: 'commentarial-visuddhimagga',
    topic: 'Atthasālinī on "Chandomūlakā Sabbe Dhammā"?',
    sourceAnchor: 'Aṭṭhasālinī 60–75; Milindapañha',
    stem: 'When Buddhaghosa analyzes the Dhammasaṅgaṇī’s 89 cittas, what distinguishes "akusala" from "vyāpāda/aversion" and "kiriya" regarding karmic potency (cetanā)?',
    options: [
      'Kiriya lacks cetanā altogether',
      'All three contain cetanā, yet ONLY kusala and akusala javanas possess generative kamma-potency (āyūhana), because vipāka is already-ripened fruit and kiriya lacks craving/ignorance-fuel (in Arahants) or karmic momentum (in āvajjana/voṭṭhapana)',
      'Vipāka cetanā creates double kamma',
      'Akusala lacks cetanā',
    ],
    correctIndex: 1,
    correctExplanation:
      'Aṭṭhasālinī clarifies that cetanā functions universally as mental coordinator in all 89 cittas, yet *karmic accumulation* (āyūhana / abhisaṅkhāra) requires active impulsion unexhausted by result and untied from Arahant freedom—isolating kamma-forging strictly to mundane kusala/akusala javanas (and lokuttara magga cutting kamma!).',
    teachingTakeaway:
      'Wait—notice that remarkable paradox: lokuttara magga-citta’s cetanā IS kusala kamma, specifically the fourth kind of kamma in AN 4.235: "kamma that leads to the exhaustion of kamma" (kammakkhayāya saṃvattati)!',
    distractorAnalysis: {
      0: {
        trapName: 'Universal-Exclusion Error',
        whyTempting: 'Kiriya is "inoperative."',
        refutation: 'Kiriya still has all 7 universal cetasikas including cetanā; it is inoperative *karmically* (no rebirth fruit), not cognitively.',
      },
      2: {
        trapName: 'Karmic Snowball Fallacy',
        whyTempting: 'Pain feels punishing.',
        refutation: 'Vipāka never creates new kamma.',
      },
      3: {
        trapName: 'Unintentional Evil Myth',
        whyTempting: 'Impulsiveness.',
        refutation: 'Every akusala citta has strong unwholesome cetanā.',
      },
    },
  },
  {
    id: 'ta-q-215',
    number: 215,
    tier: 'Intermediate',
    subfield: 'kathavatthu-logic',
    topic: 'Kathāvatthu on Whether Nibbāna Is Only One or Divided by Four Paths',
    sourceAnchor: 'Kathāvatthu VI.1–2; Visuddhimagga XVI',
    stem: 'Does attaining each of the four Noble Paths (Stream-Entry, Once-Return, Non-Return, Arahantship) realize four *different* Nibbānas, or the exact same single Nibbāna?',
    options: [
      'Four progressively larger Nibbānas',
      'Strictly the exact same single, undivided unconditioned Nibbāna—what differs across the four stages is the strength of each Path’s wisdom and which fetters it eradicates upon encountering Nibbāna',
      'Only Arahants experience Nibbāna; Sotāpannas see only space',
      'Two Nibbānas: one for laypeople, one for monks',
    ],
    correctIndex: 1,
    correctExplanation:
      'There is strictly ONE asaṅkhata Nibbāna. When Sotāpatti-magga realizes it, 3 fetters fall; when Sakadāgāmi-magga realizes the identical Nibbāna, lust/hatred weaken; Anāgāmi-magga cuts sensual lust/ill-will; Arahatta-magga cuts the remaining 5 fetters—like four lamps of increasing brightness illuminating the exact same mountain peak!',
    teachingTakeaway:
      'Notice the unity of the goal: Nibbāna has no degrees or hierarchies; only the *path-consciousness* realizing it has four progressive stages.',
    distractorAnalysis: {
      0: {
        trapName: 'Graduated-Nibbāna Fallacy',
        whyTempting: 'Four paths and two modes (sa/an-upādisesa) sound plural.',
        refutation: 'Unconditioned Nibbāna is indivisible.',
      },
      2: {
        trapName: 'Stream-Entry Downgrade',
        whyTempting: 'Sotāpannas still have up to 7 lives.',
        refutation: 'Stream-Entry is defined precisely by the first direct glimpse of Nibbāna (Dhammacakkhu).',
      },
      3: {
        trapName: 'Social Split',
        whyTempting: 'None.',
        refutation: 'Nibbāna is identical regardless of robe or lay status.',
      },
    },
  },
  {
    id: 'ta-q-216',
    number: 216,
    tier: 'Advanced',
    subfield: 'sabhava-momentary-ontology',
    topic: 'Paramatthadīpanī Critique of Rūpa’s Ṭhiti & Sabhāva',
    sourceAnchor: 'Paramatthadīpanī (Ledi Sayadaw); Vibhāvinī-ṭīkā',
    stem: 'According to Ledi Sayadaw’s Paramatthadīpanī, why is it philosophically dangerous to describe the three sub-moments (uppāda, ṭhiti, bhaṅga) of a single mental citta as "three static micro-bricks sitting next to each other"?',
    options: [
      'Because mental cittas actually last 17 moments like matter',
      'Because citta has no measurable spatial extension or frozen pause—uppāda, ṭhiti, and bhaṅga are dynamic analytical descriptors of rapid rising-maturing-ceasing process, and freezing ṭhiti into a motionless pause smuggles permanence inside momentariness',
      'Because only unwholesome thoughts have bhaṅga',
      'Because citta never arises at all',
    ],
    correctIndex: 1,
    correctExplanation:
      'Echoing Yamaka’s omission of ṭhiti for citta and Ānanda’s Mūlaṭīkā cautions, Ledi Sayadaw emphasized that conditioning is dynamic flow: if ṭhiti meant static unchanged lingering even for an instant, the dhamma wouldn’t be thoroughly impermanent! Rather, ṭhiti denotes the brief inflection of functional maturity (*kicca-sādhana* / peak turning toward dissolution) within continuous flux.',
    teachingTakeaway:
      'Ledi Sayadaw’s process-interpretation keeps khaṇavāda from collapsing into "miniature eternalism."',
    distractorAnalysis: {
      0: {
        trapName: 'Ratio Reversal',
        whyTempting: '17 is the famous Abhidhamma number.',
        refutation: '17 is strictly rūpa’s lifespan; citta is 1 cittakkhaṇa.',
      },
      2: {
        trapName: 'Selective Impermanence',
        whyTempting: 'None.',
        refutation: 'All conditioned cittas—even magga and phala—pass through dissolution.',
      },
      3: {
        trapName: 'Ajāti / Madhyamaka Import',
        whyTempting: 'Nāgārjuna critiques origination.',
        refutation: 'Theravāda affirms real conditional arising (uppāda), never ajātivāda.',
      },
    },
  },
  {
    id: 'ta-q-217',
    number: 217,
    tier: 'Basic',
    subfield: 'seven-canonical-books',
    topic: 'Why Dhammasaṅgaṇī Includes All 7 Books’ Vocabulary',
    sourceAnchor: 'Dhammasaṅgaṇī; Vibhaṅga; Paṭṭhāna',
    stem: 'Which canonical treatise serves as the master terminological dictionary (defining every triplet, couplet, ethical state, and material element) presupposed by the Vibhaṅga, Dhātukathā, Yamaka, and Paṭṭhāna?',
    options: [
      'Puggalapaññatti',
      'Kathāvatthu',
      'Dhammasaṅgaṇī',
      'Visuddhimagga',
    ],
    correctIndex: 2,
    correctExplanation:
      'Dhammasaṅgaṇī ("Enumeration of Dhammas," Book I) lays down the master mātikā (22 triplets + 100 couplets) and precise definitions of every dhamma, which Vibhaṅga applies, Dhātukathā cross-maps, Yamaka verifies logically, and Paṭṭhāna weaves into 24 conditional permutations.',
    teachingTakeaway:
      'Mastering Dhammasaṅgaṇī’s opening mātikā unlocks the vocabulary of all six remaining treatises.',
    distractorAnalysis: {
      0: {
        trapName: 'Wrong Book IV',
        whyTempting: 'Puggalapaññatti opens with 6 paññattis.',
        refutation: 'Book IV covers only person designations.',
      },
      1: {
        trapName: 'Polemical Book V',
        whyTempting: 'Famous debates.',
        refutation: 'Kathāvatthu presupposes Abhidhamma terms for debate, rather than serving as the master dictionary.',
      },
      3: {
        trapName: 'Post-Canonical Confusion',
        whyTempting: 'Visuddhimagga summarizes everything.',
        refutation: 'Visuddhimagga is Buddhaghosa’s 5th-c. commentary, not a canonical Abhidhammapiṭaka book.',
      },
    },
  },
  {
    id: 'ta-q-218',
    number: 218,
    tier: 'Intermediate',
    subfield: 'patthana-24-conditions',
    topic: 'Fourfold Kamma & Paṭṭhāna Paccayas in Moral Psychology',
    sourceAnchor: 'Abhidhammatthasaṅgaha VIII.19; Visuddhimagga XIX',
    stem: 'Suppose someone performs a single act of angry verbal abuse. Which Paṭṭhāna condition makes that anger *stronger* on the 4th–7th syllables than on the 1st syllable—and which condition makes the person *more likely* to snap again tomorrow?',
    options: [
      'Purejāta for the syllables; Vipāka for tomorrow',
      'Āsevana-paccaya (repetition across javanas 1–7) amplifies the immediate burst; Pakatūpanissaya-paccaya (habitual decisive support) predisposes tomorrow’s irritable reaction',
      'Pacchājāta for the syllables; Hetu for tomorrow',
      'Āhāra for the syllables; Magga for tomorrow',
    ],
    correctIndex: 1,
    correctExplanation:
      'Inside the single burst of anger, each javana moment reinforces the next via āsevana-paccaya (repetition). Across hours and days afterward, that past anger leaves no lingering soul-stain, yet serves as a powerful pakatūpanissaya-paccaya ("natural decisive support") lowering the threshold for tomorrow’s angry javanas!',
    teachingTakeaway:
      'Think of the clinical power of this pair: āsevana builds *within-episode* momentum (7 javanas); pakatūpanissaya builds *long-term* character habits!',
    distractorAnalysis: {
      0: {
        trapName: 'Material/Resultant Mismatch',
        whyTempting: 'Technical names.',
        refutation: 'Purejāta is prenascent matter; vipāka is passive result.',
      },
      2: {
        trapName: 'Temporal Swap',
        whyTempting: 'Hetu is root.',
        refutation: 'Hetu operates strictly concurrently inside a single mind-moment, never across tomorrow.',
      },
      3: {
        trapName: 'Nutriment Error',
        whyTempting: 'None.',
        refutation: 'Āhāra does not amplify javana momentum.',
      },
    },
  },
  {
    id: 'ta-q-219',
    number: 219,
    tier: 'Advanced',
    subfield: 'cittavithi-bhavanga',
    topic: 'Two Causes of Kāma-Realm Sensual Dreamless vs. Dreaming? No—Death Causes (4)',
    sourceAnchor: 'Abhidhammatthasaṅgaha V.30; Visuddhimagga XVII',
    stem: 'According to Abhidhammatthasaṅgaha Chapter V, what are the four causes of death (cuti) in a conditioned existence?',
    options: [
      'Greed, hatred, delusion, and conceit',
      'Exhaustion of lifespan (āyukkhaya), exhaustion of reproductive kamma (kammakkhaya), exhaustion of both simultaneously (ubhayakkhaya), and sudden destructive kamma cutting life short prematurely (upacchedaka-kamma)',
      'Earth, water, fire, and wind failing separately',
      'Sīla, samādhi, paññā, and vimutti',
    ],
    correctIndex: 1,
    correctExplanation:
      'Like an oil lamp going out because the wick burns out (āyukkhaya: biological realm lifespan limit), the oil runs dry (kammakkhaya: individual reproductive kamma expires), both run out together (ubhayakkhaya), or a gust of wind blows it out early (upacchedaka / upaghātaka-kamma cutting life mid-span).',
    teachingTakeaway:
      'This fourfold lamp simile explains why two individuals born in the same era die at wildly different ages—refuting both fatalism and accidental chaos.',
    distractorAnalysis: {
      0: {
        trapName: 'Defilement List',
        whyTempting: 'Mental roots.',
        refutation: 'They drive rebirth, not the 4 technical causes of death.',
      },
      2: {
        trapName: 'Element Imbalance Reduction',
        whyTempting: 'Āyurvedic physiology.',
        refutation: 'Element failure is the biological instrument of kamma-exhaustion or upacchedaka, not the fourfold Abhidhamma classification.',
      },
      3: {
        trapName: 'Path List',
        whyTempting: 'None.',
        refutation: 'Factors of awakening.',
      },
    },
  },
  {
    id: 'ta-q-220',
    number: 220,
    tier: 'Expert',
    subfield: 'commentarial-visuddhimagga',
    topic: 'Abhidhamma Psychology of Samatha-to-Vipassanā Pivot',
    sourceAnchor: 'Visuddhimagga XVIII.3–5; XXI.111; Abhidhammatthasaṅgaha IX',
    stem: 'Suppose a samathayānika meditator masters the 4th Rūpāvacara jhāna and then uses it as the "proximate foundation" (pādaka-jjhāna) for vipassanā insight. What exact mental event happens when they emerge from jhāna to contemplate its factors?',
    options: [
      'They analyze the jhāna factors *while still inside* the 4th jhāna absorption',
      'Because jhāna appanā takes strictly a single paññatti sign (paṭibhāga-nimitta) and cannot perform analytic vipassanā simultaneously, they emerge from jhāna into bhavaṅga and run a fresh *kāmāvacara mahākusala ñāṇa-sampayutta* mind-door vīthi taking the just-ceased jhāna citta and its factors as impermanent, dukkha, and non-self',
      'They permanently lose the ability to enter jhāna again',
      'They convert the paṭibhāga-nimitta directly into Nibbāna',
    ],
    correctIndex: 1,
    correctExplanation:
      'Because a single citta cannot take TWO objects (Nimitta AND Three Marks) simultaneously, vipassanā NEVER happens *inside* appanā-jhāna! Instead, the yogi emerges from jhāna, and in rapid kāmāvacara mahākusala mind-door processes dissects the immediately past jhāna-citta, its equanimity, and one-pointedness as conditioned, arisen-and-vanished saṅkhāras!',
    teachingTakeaway:
      'Wait—that also explains a subtle Abhidhamma rule: why does a 5th-jhāna yogi sometimes attain a *lower* jhāna-level path, or why do people alternate between jhāna and insight? Because insight itself is ALWAYS kāmāvacara mahākusala (or mahākiriya) inspecting conditioned dhammas!',
    distractorAnalysis: {
      0: {
        trapName: 'Simultaneous-Appanā-Insight Myth',
        whyTempting: 'Modern teachers sometimes talk about "vipassanā inside jhāna."',
        refutation: 'Strictly speaking in Abhidhamma, appanā-jhāna takes a conceptual paññatti nimitta, whereas vipassanā takes conditioned paramatthas marked by impermanence in kāmāvacara mind-door javanas immediately after emerging!',
      },
      2: {
        trapName: 'Destructive Insight Error',
        whyTempting: 'Seeing jhāna as dukkha.',
        refutation: 'Contemplating jhāna as anicca/dukkha removes clinging to it while leaving mastery of jhāna intact.',
      },
      3: {
        trapName: 'Nimitta-Nibbāna Collapse',
        whyTempting: 'Both are radiant and peaceful.',
        refutation: 'Paṭibhāga-nimitta is a conditioned attha-paññatti, utterly distinct from unconditioned Nibbāna.',
      },
    },
  },

  // Q221 - Q250: Master Syntheses, Comparative Edge Cases & Doctoral Precision
  {
    id: 'ta-q-221',
    number: 221,
    tier: 'Intermediate',
    subfield: 'paramattha-vs-pannatti',
    topic: 'Citta Count Across Planes: Why Only 12 Akusala?',
    sourceAnchor: 'Abhidhammatthasaṅgaha I.4–7, V.11–14',
    stem: 'In Theravāda cosmology, can an unwholesome greed-rooted (lobha-mūla) or hatred-rooted (dosa-mūla) consciousness arise inside a fine-material Rūpa-brahma or immaterial Arūpa-brahma deity?',
    options: [
      'Yes, Brahmas frequently experience hatred (dosa)',
      'A Brahma in Rūpa or Arūpa planes NEVER experiences hatred (dosa-mūla is suppressed completely in brahma realms!), yet unawakened Brahmas can still experience subtle greed/wrong-view (lobha-mūla) and delusion (moha-mūla) upon emerging from jhāna—such as Baka Brahmā’s eternalist pride',
      'No unwholesome citta of any kind can ever arise in a Brahma realm',
      'Only hatred arises there, never greed',
    ],
    correctIndex: 1,
    correctExplanation:
      'Abhidhammatthasaṅgaha V.15 notes a profound psychological asymmetry: Brahma realms have zero sense-sphere physical aversion/pain, so the 2 dosa-mūla cittas (and painful kāya-viññāṇa!) NEVER arise in Rūpa or Arūpa realms! However, unawakened Brahmas who have not attained Sotāpatti or Arahantship still retain lobha-mūla (e.g., clinging to eternal Brahma-status and wrong views like Baka Brahmā in MN 49!) and moha-mūla!',
    teachingTakeaway:
      'Even heavenly Brahmas can cling dogmatically to eternalism (diṭṭhi inside lobha-mūla)—proving jhāna suppresses anger completely without uprooting self-view!',
    distractorAnalysis: {
      0: {
        trapName: 'Dosa-Universal Error',
        whyTempting: 'Brahmas aren’t enlightened.',
        refutation: 'Dosa-mūla requires gross sensory displeasure/resistance absent in Brahma existence.',
      },
      2: {
        trapName: 'Heavenly Perfection Myth',
        whyTempting: 'Brahmas are lofty beings.',
        refutation: 'Suttas (MN 49, DN 1) explicitly show unawakened Brahmas falling into eternalist conceit and falling back to lower realms when their lifespan ends.',
      },
      3: {
        trapName: 'Direct Reversal',
        whyTempting: 'None.',
        refutation: 'Exact opposite of Abhidhamma distribution.',
      },
    },
  },
  {
    id: 'ta-q-222',
    number: 222,
    tier: 'Advanced',
    subfield: 'cittavithi-bhavanga',
    topic: 'Sixfold Purity of Conduct vs. Five Abhiññās in Cittavīthi',
    sourceAnchor: 'Abhidhammatthasaṅgaha IV.22; Visuddhimagga XII–XIII',
    stem: 'In Theravāda cognitive-process theory, how is a mundane supernormal knowledge (abhiññā, such as the divine eye or recollection of past lives) classified within the 89 cittas?',
    options: [
      'As a sixth immaterial jhāna',
      'Specifically as the 5th Rūpāvacara jhāna citta (either kusala in non-Arahants or kiriya in Arahants) acting in a specialized mind-door appanā-vīthi taking the target object (past life, distant sight, another’s mind) after emerging from the 5th jhāna base',
      'As an ahetuka sense-consciousness',
      'As an unconditioned Nibbānic cognition',
    ],
    correctIndex: 1,
    correctExplanation:
      'Theravāda does not invent extra citta-numbers for psychic powers (abhiññā): abhiññā-citta is literally the 5th rūpāvacara kusala or kiriya jhāna-citta functioning as a *single* appanā javana moment inside an abhiññā-vīthi (for instance, taking distant light/forms as ārammaṇa for dibba-cakkhu)!',
    teachingTakeaway:
      'Notice how economical Abhidhamma is: the exact same 5th jhāna consciousness can dwell in calm absorption OR pivot into supernormal cognition.',
    distractorAnalysis: {
      0: {
        trapName: 'Number-Expansion Error',
        whyTempting: 'Special powers sound like a higher plane.',
        refutation: 'Rūpāvacara stops at 5th jhāna; arūpāvacara has 4.',
      },
      2: {
        trapName: 'Sense-Door Conflation',
        whyTempting: '"Divine eye" and "divine ear" sound like physical sense-doors.',
        refutation: 'Dibba-cakkhu and dibba-sota operate strictly via the mind-door (manodvāra-vīthi), never physical eye- or ear-pasāda!',
      },
      3: {
        trapName: 'Supramundane Confusion',
        whyTempting: 'Miraculous prestige.',
        refutation: 'Five mundane abhiññās are strictly lokiya (even Devadatta possessed them!)—only āsavakkhaya-ñāṇa is lokuttara.',
      },
    },
  },
  {
    id: 'ta-q-223',
    number: 223,
    tier: 'Expert',
    subfield: 'patthana-24-conditions',
    topic: 'Why Anuruddha Uses Ārammaṇa, Upanissaya, Kamma, Atthi',
    sourceAnchor: 'Abhidhammatthasaṅgaha VIII.28',
    stem: 'In Anuruddha’s reduction of all 24 Paṭṭhāna paccayas into four master relations (ārammaṇa, upanissaya, kamma, atthi), under which single master heading do hetu, sahajāta, aññamañña, sampayutta, vippayutta, purejāta, pacchājāta, and avigata all collapse?',
    options: [
      'Ārammaṇa-paccaya',
      'Upanissaya-paccaya',
      'Kamma-paccaya',
      'Atthi-paccaya (Presence Condition)',
    ],
    correctIndex: 3,
    correctExplanation:
      'All synchronous and co-present mind–mind, matter–matter, and mind–matter supporting conditions (hetu, sahajāta, aññamañña, nissaya, purejāta, pacchājāta, vipāka, āhāra, indriya, jhāna, magga, sampayutta, vippayutta, avigata) operate precisely while the conditioning factor is *presently existing* alongside the conditioned—subsuming cleanly under Atthi-paccaya!',
    teachingTakeaway:
      'Verify the 4-bucket audit: Object → Ārammaṇa; Contiguity/Habit/Repetition → Upanissaya; Volitional Action → Kamma; Everything Co-Present → Atthi!',
    distractorAnalysis: {
      0: {
        trapName: 'Object Bucket Confusion',
        whyTempting: 'Purejāta includes ārammaṇa-purejāta.',
        refutation: 'Hetu, sahajāta, and pacchājāta are never object-relations.',
      },
      1: {
        trapName: 'Sequential Bucket Confusion',
        whyTempting: 'Upanissaya covers many non-simultaneous links.',
        refutation: 'Upanissaya subsumes anantara, samanantara, natthi, vigata, āsevana, and pakatūpanissaya—not simultaneous hetu/sahajāta.',
      },
      2: {
        trapName: 'Kamma Bucket Overextension',
        whyTempting: 'Kamma is famous.',
        refutation: 'Kamma bucket covers strictly sahajāta-kamma and nānākkhaṇika-kamma.',
      },
    },
  },
  {
    id: 'ta-q-224',
    number: 224,
    tier: 'Intermediate',
    subfield: 'seven-canonical-books',
    topic: 'Anupada vs. Mātikā Method in Canonical Abhidhamma',
    sourceAnchor: 'Dhammasaṅgaṇī; Vibhaṅga',
    stem: 'What primary methodological leap separates the canonical Abhidhammapiṭaka from the Suttapiṭaka discourses on the exact same topics (such as the Five Aggregates or Four Foundations of Mindfulness)?',
    options: [
      'Abhidhamma introduces devotional prayers to deities',
      'Abhidhamma strips out narrative audience framing, personal pronouns, and figurative metaphors (pariyāya) to analyze phenomena strictly via exhaustive definitions, universal/conditional matrices (mātikā), and impersonal causal relations (nippariyāya)',
      'Abhidhamma denies the Four Noble Truths',
      'Abhidhamma replaces meditation with ritual sacrifice',
    ],
    correctIndex: 1,
    correctExplanation:
      'As Buddhaghosa summarizes in Aṭṭhasālinī and Vibhaṅga demonstrates directly, Suttanta is *pariyāya-desanā* (contextual teaching tailored with person-metaphors to specific listeners), whereas Abhidhamma is *nippariyāya-desanā* (uncompromising, exhaustive, non-figurative analysis of dhammas as ultimate processes).',
    teachingTakeaway:
      'Pariyāya (contextual Sutta) vs. Nippariyāya (exhaustive Abhidhamma) is the classic Theravāda hermeneutical key.',
    distractorAnalysis: {
      0: {
        trapName: 'Devotional Shift Error',
        whyTempting: 'None.',
        refutation: 'Abhidhamma is the least devotional, most analytical corpus in the canon.',
      },
      2: {
        trapName: 'Truth Rejection Error',
        whyTempting: 'None.',
        refutation: 'Vibhaṅga devotes an entire chapter (Sacca-vibhaṅga) to the Four Noble Truths.',
      },
      3: {
        trapName: 'Brahmanical Ritual Error',
        whyTempting: 'None.',
        refutation: 'Abhidhamma directly fuels Satipaṭṭhāna and Visuddhimagga insight meditation.',
      },
    },
  },
  {
    id: 'ta-q-225',
    number: 225,
    tier: 'Intermediate',
    subfield: 'kathavatthu-logic',
    topic: 'Kathāvatthu Debate on Whether Defilements Exist Inside Sleep or Unconscious States',
    sourceAnchor: 'Kathāvatthu XI.1; IX.4',
    stem: 'Why does Theravāda in Kathāvatthu reject the claim that an unawakened person in dreamless sleep (bhavaṅga) or wholesome generosity is *simultaneously* harboring active akusala cetasikas hidden underneath?',
    options: [
      'Because sleeping people are temporarily Arahants',
      'Because under ekacittakkhaṇika and sampayutta rules, bhavaṅga and wholesome cittas cannot contain any akusala cetasikas—latent defilements (anusaya) mean *non-eradication of causal proneness* to future unwholesome javanas, not dormant unwholesome particles co-existing inside wholesome or resultant consciousness',
      'Because sleep destroys all kamma forever',
      'Because only greed exists during sleep while delusion disappears',
    ],
    correctIndex: 1,
    correctExplanation:
      'To avoid Sarvāstivāda/Mahāsāṃghika mind-dissociated entities AND avoid mixing light and darkness inside one citta, Theravāda defines the three levels of defilements cleanly: (1) Anusaya = non-uprooted latent disposition/proneness in the stream; (2) Pariyuṭṭhāna = active defilement rising into akusala javanas; (3) Vītikkama = physical/verbal transgression.',
    teachingTakeaway:
      'Memorize that three-tier defilement ladder: Anusaya (latent proneness, cut by Magga) → Pariyuṭṭhāna (mental obsession, calmed by Samādhi/Tadaṅga) → Vītikkama (bodily/verbal act, checked by Sīla)!',
    distractorAnalysis: {
      0: {
        trapName: 'Sleep-Enlightenment Fallacy',
        whyTempting: 'Bhavaṅga is free of active akusala cetasikas.',
        refutation: 'Being free of manifest greed in sleep doesn’t mean the fetters have been severed by Magga!',
      },
      2: {
        trapName: 'Kamma-Erasure Absurdity',
        whyTempting: 'None.',
        refutation: 'Sleep leaves past kamma and anusaya dispositions wholly intact.',
      },
      3: {
        trapName: 'Partial Akusala Error',
        whyTempting: 'None.',
        refutation: 'No akusala cetasikas exist inside resultant bhavaṅga.',
      },
    },
  },
  {
    id: 'ta-q-226',
    number: 226,
    tier: 'Advanced',
    subfield: 'sabhava-momentary-ontology',
    topic: 'Sixteen-Point Comparison: Theravāda vs. Sarvāstivāda Abhidharma',
    sourceAnchor: 'Abhidhammatthasaṅgaha; Abhidharmakośabhāṣya; Kathāvatthu',
    stem: 'Which exact doctrinal triad separates Theravāda Abhidhamma cleanly from Sarvāstivāda–Vaibhāṣika realism?',
    options: [
      'Theravāda affirms trikāla existence, 3 unconditioned dharmas, and 14 citta-viprayukta-saṃskāras',
      'Theravāda affirms strict presentism (rejecting trikāla existence), strictly 1 unconditioned reality (Nibbāna), and zero citta-vippayutta mental forces (rejecting prāpti and antarābhava)',
      'Theravāda affirms an ineffable puggala and rejects all 28 rūpas',
      'Theravāda teaches 75 dharmas and 4 saṃskṛta-lakṣaṇas',
    ],
    correctIndex: 1,
    correctExplanation:
      'Compare the two classic Abhidharma systems side-by-side: Sarvāstivāda = 75 dharmas (including 14 citta-viprayukta-saṃskāras like prāpti, 3 asaṃskṛtas including ākāśa), pan-temporal trikāla realism, 4 saṃskṛta-lakṣaṇas, and antarābhava. Theravāda = 4 paramatthas (89/52/28 + 1 Nibbāna), strict presentism, 3 sub-moments (uppāda-ṭhiti-bhaṅga), zero citta-vippayutta forces, and no antarābhava!',
    teachingTakeaway:
      'Having this exact 4-point comparative grid on call prevents any crossover confusion between Suite 06 (Theravāda) and Suite 07 (Sarvāstivāda).',
    distractorAnalysis: {
      0: {
        trapName: 'Full Sarvāstivāda Inversion',
        whyTempting: 'Every item listed is authentic Sarvāstivāda!',
        refutation: 'Theravāda explicitly rejects all three in Kathāvatthu.',
      },
      2: {
        trapName: 'Pudgalavāda–Idealism Hybrid',
        whyTempting: 'None.',
        refutation: 'Theravāda refutes Pudgalavāda and upholds the 28 rūpas.',
      },
      3: {
        trapName: 'Vaibhāṣika Taxonomy Swap',
        whyTempting: '75 dharmas and 4 lakṣaṇas are standard Sanskrit Abhidharma.',
        refutation: 'Belongs strictly to Sarvāstivāda, not Theravāda.',
      },
    },
  },
  {
    id: 'ta-q-227',
    number: 227,
    tier: 'Expert',
    subfield: 'sabhava-momentary-ontology',
    topic: 'Comparing Theravāda with Sautrāntika on Direct Perception',
    sourceAnchor: 'Abhidhammatthasaṅgaha IV.7; Abhidharmakośabhāṣya',
    stem: 'How does Theravāda’s 1:17 duration ratio between citta and rūpa prevent the representationalist dilemma that forced Sautrāntika into causal indirectness of perception?',
    options: [
      'By denying that external objects exist at all',
      'Because Sautrāntika compresses matter’s lifespan to 1 single instant—meaning an external object has already perished by the time sensory consciousness arises, forcing Sautrāntika to claim we only infer vanished objects via mental representations (ākāra)—whereas Theravāda lets the material object endure 17 mind-moments so cakkhu-viññāṇa and javana directly apprehend a still-present object via ārammaṇa-purejāta',
      'Because Theravāda accepts Sarvāstivāda pan-temporal existence of past objects',
      'Because Theravāda holds sense-organs are eternal',
    ],
    correctIndex: 1,
    correctExplanation:
      'This is one of the sharpest comparative payoffs in Abhidharma philosophy: Sautrāntika held *all* conditioned dharmas (including external matter) perish in 1 instant, creating a time-lag crisis ("by the time eye-consciousness arises at T+1, the external object at T is already dead!"), pushing Sautrāntika toward representationalism (sākāra-jñānavāda). Theravāda’s 17-moment rūpa lifespan keeps the physical sense-base and object *presently standing* (atthi/avigata) throughout the entire 17-moment cittavīthi!',
    teachingTakeaway:
      'Theravāda’s 1:17 ratio isn’t arbitrary numerology—it is an epistemological bridge preserving direct perceptual realism inside momentary ontology!',
    distractorAnalysis: {
      0: {
        trapName: 'Yogācāra Confusion',
        whyTempting: 'Epistemological idealism.',
        refutation: 'Theravāda is external-world realist.',
      },
      2: {
        trapName: 'Vaibhāṣika Confusion',
        whyTempting: 'Both Vaibhāṣika and Theravāda defend direct realism.',
        refutation: 'Vaibhāṣika defends direct realism via pan-temporal trikāla (or simultaneous sahabhū); Theravāda defends it via the 17-moment lifespan of present rūpa!',
      },
      3: {
        trapName: 'Eternal-Organ Fallacy',
        whyTempting: 'None.',
        refutation: 'Sense-organs perish every 17 mind-moments.',
      },
    },
  },
  {
    id: 'ta-q-228',
    number: 228,
    tier: 'Intermediate',
    subfield: 'commentarial-visuddhimagga',
    topic: 'Fourfold Paṭisambhidā (Analytical Knowledges)',
    sourceAnchor: 'Vibhaṅga Ch. 15 (Paṭisambhidā-vibhaṅga); Visuddhimagga XIV.21–31',
    stem: 'In both the Vibhaṅga and Visuddhimagga XIV, what are the four Analytical Knowledges (paṭisambhidā) that characterize consummate mastery of Abhidhamma and Dhamma teaching?',
    options: [
      'Earth, water, fire, and wind',
      'Knowledge of meanings/effects (attha-paṭisambhidā), principles/causes (dhamma-paṭisambhidā), language/etymology (nirutti-paṭisambhidā), and perspicuity/ready wit (paṭibhāna-paṭisambhidā)',
      'Form, feeling, perception, and consciousness',
      'Four Noble Truths',
    ],
    correctIndex: 1,
    correctExplanation:
      'Paṭisambhidā-vibhaṅga and Visuddhimagga XIV define the four paṭisambhidās as: (1) attha (analytical mastery of results/meanings/Nibbāna), (2) dhamma (mastery of causes/conditions/scriptural teachings), (3) nirutti (mastery of grammatical/linguistic expression), and (4) paṭibhāna (fluent insight into applying the first three instantaneously in teaching and debate).',
    teachingTakeaway:
      'Notice how "dhamma" = cause (paccaya) and "attha" = effect (paccayuppanna) inside Abhidhamma Paṭisambhidā usage!',
    distractorAnalysis: {
      0: {
        trapName: 'Elements Swap',
        whyTempting: 'Quartet.',
        refutation: 'Material primaries.',
      },
      2: {
        trapName: 'Aggregates Swap',
        whyTempting: 'Four khandhas.',
        refutation: 'Not the four paṭisambhidās.',
      },
      3: {
        trapName: 'Truths Swap',
        whyTempting: 'Quartet.',
        refutation: 'Four truths, not the four analytical discriminations.',
      },
    },
  },
  {
    id: 'ta-q-229',
    number: 229,
    tier: 'Basic',
    subfield: 'paramattha-vs-pannatti',
    topic: 'Sixty-Two or Twenty-Four? Total Number of Cetasikas',
    sourceAnchor: 'Abhidhammatthasaṅgaha II.1',
    stem: 'In standard Theravāda Abhidhamma, what is the exact total count of distinct mental factors (cetasika) and how do they break down across ethical categories?',
    options: [
      '46 cetasikas (following Sarvāstivāda)',
      '52 cetasikas: 13 ethically variable (aññasamāna) + 14 unwholesome (akusala) + 25 beautiful (sobhana)',
      '75 cetasikas',
      '28 cetasikas matching the rūpas',
    ],
    correctIndex: 1,
    correctExplanation:
      'Theravāda enumerates exactly 52 cetasikas: 13 aññasamāna (7 universal + 6 occasional), 14 akusala (4 universal + 3 greed-group + 4 hatred-group + 3 sloth/torpor/doubt), and 25 sobhana (19 universal + 3 abstinences + 2 illimitables + wisdom).',
    teachingTakeaway:
      'Check the cross-school contrast: Theravāda = 52 cetasikas; Sarvāstivāda = 46 caitasikas; Yogācāra = 51 caitasikas!',
    distractorAnalysis: {
      0: {
        trapName: 'Sarvāstivāda Count Swap',
        whyTempting: '46 is the exact Vasubandhu/Sarvāstivāda caitasika count!',
        refutation: 'Sarvāstivāda has 46 (and Yogācāra 51); Theravāda has 52.',
      },
      2: {
        trapName: 'Total-Dharma Count Hijack',
        whyTempting: '75 is famous in Abhidharma.',
        refutation: '75 is the Sarvāstivāda count of ALL dharmas.',
      },
      3: {
        trapName: 'Rūpa-Count Mirror Error',
        whyTempting: '28 is the rūpa count.',
        refutation: '28 rūpas vs. 52 cetasikas.',
      },
    },
  },
  {
    id: 'ta-q-230',
    number: 230,
    tier: 'Intermediate',
    subfield: 'cittavithi-bhavanga',
    topic: 'Why Does Abhidhamma Split Mind into 89 Cittas Yet Only 1 Viññāṇakkhandha?',
    sourceAnchor: 'Vibhaṅga Ch. 1; Abhidhammatthasaṅgaha VII.34',
    stem: 'How does Theravāda reconcile treating *viññāṇa* as a single fifth aggregate in the Nikāyas with splitting it into 89 (or 121) distinct cittas in Abhidhamma?',
    options: [
      'A single mind holds 89 little souls simultaneously',
      'All 89 classifications share the exact same ultimate defining characteristic—cognizing an object (vijānana)—and are differentiated functionally by their plane, ethical roots, feeling tone, and accompanying cetasikas',
      'Only 5 of the 89 cittas belong to viññāṇakkhandha',
      'Citta belongs to saṅkhārakkhandha rather than viññāṇakkhandha',
    ],
    correctIndex: 1,
    correctExplanation:
      'In Vibhaṅga Ch. 1 and Abhidhammatthasaṅgaha VII, every single one of the 89/121 cittas collapses into the one *viññāṇakkhandha* because all share the identical sabhāva of knowing an object; Abhidhamma subdivides them into 89 types strictly by relational pairing (roots, feelings, plane, wisdom, prompting) for diagnostic clarity.',
    teachingTakeaway:
      '89 cittas ≠ 89 independent substances; they are 89 contextual event-profiles of one basic function (cognizing)!',
    distractorAnalysis: {
      0: {
        trapName: 'Multiple-Soul Fallacy',
        whyTempting: 'Plural count.',
        refutation: 'Only one citta arises per cittakkhaṇa.',
      },
      2: {
        trapName: 'Partial Exclusion Error',
        whyTempting: '5 sense-viññāṇas.',
        refutation: 'All 89 cittas belong without exception to viññāṇakkhandha.',
      },
      3: {
        trapName: 'Aggregate Swap',
        whyTempting: 'Cetasikas go in saṅkhāra.',
        refutation: '50 cetasikas (excluding vedanā and saññā) belong to saṅkhārakkhandha, while all cittas are viññāṇakkhandha.',
      },
    },
  },
  {
    id: 'ta-q-231',
    number: 231,
    tier: 'Advanced',
    subfield: 'paramattha-vs-pannatti',
    topic: 'Three Modes of Upādāya-rūpa vs. Bhūta-rūpa Dependency',
    sourceAnchor: 'Visuddhimagga XIV.34–45; Paṭṭhāna',
    stem: 'Which Paṭṭhāna conditions connect the 4 great primaries (mahābhūtas) to the 24 derived material phenomena (upādā-rūpa) inside every material kalāpa?',
    options: [
      'Hetu, Ārammaṇa, and Sampayutta',
      'Sahajāta, Nissaya, Atthi, and Avigata (specifically WITHOUT aññamañña, because primaries support derived matter one-way without derived matter generating primaries)',
      'Anantara and Samanantara',
      'Pacchājāta and Āsevana',
    ],
    correctIndex: 1,
    correctExplanation:
      'Inside a kalāpa, the 4 mahābhūtas condition one another via sahajāta + aññamañña + nissaya + atthi + avigata; yet when those 4 primaries support derived color, odor, taste, or sensitivity (upādā-rūpa), it is strictly one-way (sahajāta + nissaya + atthi + avigata—NO aññamañña!), because color depends on earth/water/fire/wind, not vice versa!',
    teachingTakeaway:
      'Notice the strict asymmetry: primaries condition one another mutually (aññamañña), then support derived properties unilaterally (sahajāta-nissaya).',
    distractorAnalysis: {
      0: {
        trapName: 'Mental-Only Paccaya Mix',
        whyTempting: 'Core conditions.',
        refutation: 'Hetu, ārammaṇa, and sampayutta belong strictly to mental phenomena.',
      },
      2: {
        trapName: 'Contiguity Error',
        whyTempting: 'Common quartet.',
        refutation: 'Anantara and samanantara never link physical matter.',
      },
      3: {
        trapName: 'Wrong-Domain Mix',
        whyTempting: 'None.',
        refutation: 'Pacchājāta is mind-to-prior-matter; āsevana is javana-to-javana.',
      },
    },
  },
  {
    id: 'ta-q-232',
    number: 232,
    tier: 'Expert',
    subfield: 'kathavatthu-logic',
    topic: 'Kathāvatthu XVIII.1–2 on Buddha’s Compassion & Body',
    sourceAnchor: 'Kathāvatthu XVIII.1–4',
    stem: 'In Kathāvatthu XVIII.1–4, when Vetulyakas argue that "the Buddha never actually walked in the human world—only a phantom appearance taught the Dhamma while the real Buddha stayed in Tuṣita," how does the Sakavādin refute this docetic view?',
    options: [
      'By agreeing that Gotama was a holographic illusion',
      'By citing canonical suttas attesting the Buddha’s real physical birth at Lumbinī, ascetic austerity, awakening at Bodh Gayā, backache, physical aging, and bodily relics—showing that denying his real physical five-aggregate human life destroys the historical refuge of the Buddha',
      'By claiming the Buddha never spoke any Dhamma',
      'By asserting the Buddha was an eternal Vedic god',
    ],
    correctIndex: 1,
    correctExplanation:
      'Kv XVIII.1–2 stands as one of the earliest extant Buddhist critiques of proto-Mahāyāna/Mahāsāṃghika docetism: Moggaliputta’s school systematically marshals the Buddha’s concrete humanity (eating alms, sleeping, feeling back pain, saying "I am eighty years old" in DN 16) to prove that Awakening occurred in real conditioned human flesh, not via a heavenly avatar!',
    teachingTakeaway:
      'Contrast Kathāvatthu XVIII.1 directly with Mahāyāna Trikāya / Lotus Sūtra Ch. 16 (Suite 09): Theravāda refuses docetic nirmāṇakāya interpretations of Gotama.',
    distractorAnalysis: {
      0: {
        trapName: 'Opponent Concession',
        whyTempting: 'Docetic phrasing.',
        refutation: 'That is the exact Vetulyaka heresy refuted in Kv XVIII.1.',
      },
      2: {
        trapName: 'Silent-Buddha Error',
        whyTempting: 'Laṅkāvatāra / Vimalakīrti "not a single word spoken."',
        refutation: 'Theravāda affirms the Buddha genuinely uttered conditioned words (sadda-rūpa) for 45 years.',
      },
      3: {
        trapName: 'Avatāra Assimilation',
        whyTempting: 'Hindu Viṣṇu avatāra.',
        refutation: 'Buddhism rejects divine incarnation completely.',
      },
    },
  },
  {
    id: 'ta-q-233',
    number: 233,
    tier: 'Intermediate',
    subfield: 'commentarial-visuddhimagga',
    topic: 'Why Visuddhimagga Lists Only One Citta-Visuddhi Definition',
    sourceAnchor: 'Visuddhimagga III–XIII; XVIII.1',
    stem: 'In Buddhaghosa’s Visuddhimagga, what minimum level of concentration qualifies as the second Purification, Citta-visuddhi ("Purification of Mind"), sufficient to launch Stages 3–7 of insight?',
    options: [
      'Only the 4th immaterial absorption (nevasaññānāsaññāyatana)',
      'Access concentration (upacāra-samādhi) OR full absorption concentration (appanā-samādhi / jhāna)—which suppresses the five hindrances cleanly enough for nāmarūpa-pariccheda insight to begin (including momentary concentration for dry-insight practitioners)',
      'Zero concentration whatsoever',
      'Nirodha-samāpatti exclusively',
    ],
    correctIndex: 1,
    correctExplanation:
      'Visuddhimagga XVIII.1 explicitly defines Citta-visuddhi as *upacāra-samādhi* (access concentration) and *appanā-samādhi* (the 8 attainments)—with sub-commentaries (Paramatthamañjūsā) noting that deep momentary concentration (khaṇika-samādhi) in bare-insight practitioners fulfills the functional equivalent of access concentration by suppressing the five hindrances!',
    teachingTakeaway:
      'Look at how broad Buddhaghosa’s entry gate actually is: upacāra OR appanā qualifies for Citta-visuddhi—you do NOT have to master all 8 samāpattis before starting insight!',
    distractorAnalysis: {
      0: {
        trapName: 'Over-Maximalist Requirement',
        whyTempting: 'Highest samādhi.',
        refutation: 'Far beyond the minimum needed for Citta-visuddhi.',
      },
      2: {
        trapName: 'Distracted-Insight Myth',
        whyTempting: 'Dry insight.',
        refutation: 'Even dry-insight requires strong momentary concentration suppressing hindrances.',
      },
      3: {
        trapName: 'Circular Requirement',
        whyTempting: 'Cessation.',
        refutation: 'Nirodha-samāpatti requires ALREADY being at least an Anāgāmin (Visuddhi 7)!',
      },
    },
  },
  {
    id: 'ta-q-234',
    number: 234,
    tier: 'Intermediate',
    subfield: 'seven-canonical-books',
    topic: 'Why Puggalapaññatti Uses Numerical Aṅguttara Arrangement',
    sourceAnchor: 'Puggalapaññatti Ch. 1–10',
    stem: 'How is the main body of the Puggalapaññatti (after its opening mātikā of six paññattis) structurally organized?',
    options: [
      'By the 24 Paṭṭhāna paccayas',
      'In ten chapters ordered numerically from "ones" (ekaka: single person types like puthujjana, gotrabhū, arahat) up to "tens" (dasaka), closely mirroring the numerical style of the Aṅguttara Nikāya',
      'Chronologically by monastic councils',
      'Alphabetically by Pāli consonants',
    ],
    correctIndex: 1,
    correctExplanation:
      'Puggalapaññatti arranges hundreds of psychological, ethical, and soteriological human profiles in ascending numerical groups (1s through 10s, drawn largely from Aṅguttara Nikāya templates)—making it the bridge between Sutta moral psychology and Abhidhamma formal precision.',
    teachingTakeaway:
      'Because Puggalapaññatti preserves Aṅguttara-style material inside Abhidhammapiṭaka, historians view it as one of the earliest transitional texts of the canonical Abhidhamma.',
    distractorAnalysis: {
      0: {
        trapName: 'Book VII Confusion',
        whyTempting: 'Paṭṭhāna.',
        refutation: '24 paccayas belong to Paṭṭhāna.',
      },
      2: {
        trapName: 'Chronicle Format',
        whyTempting: 'None.',
        refutation: 'Ahistorical topical treatise.',
      },
      3: {
        trapName: 'Modern Dictionary Error',
        whyTempting: 'Reference work.',
        refutation: 'Ancient Pāli texts use numerical mātikā, never alphabetical order.',
      },
    },
  },
  {
    id: 'ta-q-235',
    number: 235,
    tier: 'Advanced',
    subfield: 'cittavithi-bhavanga',
    topic: 'Why Bhavaṅga Vibration Is Necessary When Rūpa Perishes',
    sourceAnchor: 'Abhidhammatthasaṅgaha IV.6–15',
    stem: 'If a physical visible form impinges on the eye-base at moment 1 (atīta-bhavaṅga) and takes 4 moments before seeing (cakkhu-viññāṇa) occurs at moment 5, why doesn’t the visual stimulus vanish before javana (moments 9–15) can react to it?',
    options: [
      'Because javana invents an imaginary mental copy after the object dies',
      'Because the physical visible form and eye-sensitivity endure for 17 mind-moments—allowing moments 5–15 (seeing, receiving, investigating, determining, and all 7 javanas) plus moments 16–17 (tadārammaṇas) to complete while the identical present rūpa-object is still standing',
      'Because past objects remain eternally existent in trikāla',
      'Because javanas take bhavaṅga as their object',
    ],
    correctIndex: 1,
    correctExplanation:
      'Notice the architectural lock-and-key design of Theravāda Abhidhamma: 1 atīta-bhavaṅga + 2 bhavaṅga-calana/upaccheda + 1 āvajjana + 1 viññāṇa + 1 sampaṭicchana + 1 santīraṇa + 1 voṭṭhapana + 7 javanas + 2 tadārammaṇas = EXACTLY 17 mind-moments—matching the exact 17-moment lifespan of the external color-kalāpa and internal eye-kalāpa!',
    teachingTakeaway:
      '1 + 2 + 1 + 1 + 1 + 1 + 1 + 7 + 2 = 17! Every single phase of the pañcadvāra-vīthi fits snugly inside one physical kalāpa cycle.',
    distractorAnalysis: {
      0: {
        trapName: 'Sautrāntika Projection',
        whyTempting: 'Sautrāntikas DO say sensory cognition sees a just-vanished mental imprint.',
        refutation: 'Theravāda’s 17-moment rūpa avoids that representationalist detour completely.',
      },
      2: {
        trapName: 'Sarvāstivāda Projection',
        whyTempting: 'Trikāla.',
        refutation: 'Theravāda rejects trikāla.',
      },
      3: {
        trapName: 'Object Error',
        whyTempting: 'None.',
        refutation: 'In an active eye-door vīthi, all 14 active cittas (moments 4–17) take the present visible color as their exact shared object!',
      },
    },
  },
  {
    id: 'ta-q-236',
    number: 236,
    tier: 'Expert',
    subfield: 'paramattha-vs-pannatti',
    topic: 'Can Paññatti Have Sāmaññalakkhaṇa (Impermanence)?',
    sourceAnchor: 'Abhidhammatthasaṅgaha VIII.29–32; Paramatthadīpanī',
    stem: 'In strict Abhidhamma ontology, is a conceptual designation (paññatti, such as "a chariot" or "a human being") classified as impermanent (anicca) in the exact same sense as conditioned paramatthas?',
    options: [
      'Yes—paññatti is an ultimate conditioned reality possessing uppāda-ṭhiti-bhaṅga',
      'No—paññatti is neither conditioned (saṅkhata) with its own uppāda-ṭhiti-bhaṅga NOR unconditioned (asaṅkhata) like Nibbāna; it stands outside time and real causal production (kāla-vimutta / asabhāva), while only its underlying paramatthas (wood, metal, aggregates) are impermanent and arising/ceasing',
      'Yes—paññatti is identical to unconditioned Nibbāna',
      'Yes—paññatti undergoes biological aging via rūpa-jīvitindriya',
    ],
    correctIndex: 1,
    correctExplanation:
      'A classic Abhidhamma doctoral distinction: in Dhammasaṅgaṇī and later ṭīkās (including Ledi Sayadaw), paññatti is "kāla-vimutta" (outside the three times as a real event) and "na vattabba" regarding saṅkhata/asaṅkhata in the strict ontological sense—because only dhammas with sabhāva arise and vanish! When a chariot burns, strictly speaking it is the wood/iron rūpa-kalāpas that change, while the concept "chariot" simply ceases to be applied.',
    teachingTakeaway:
      'Notice the threefold contrast: Conditioned paramatthas = arise and cease (saṅkhata); Nibbāna = real unconditioned without arising/ceasing (asaṅkhata); Paññatti = conceptual fiction lacking real arising/ceasing altogether!',
    distractorAnalysis: {
      0: {
        trapName: 'Reifying Concepts',
        whyTempting: 'Everyday chariots break and decay.',
        refutation: 'Only the paramattha elements of the chariot possess real uppāda-ṭhiti-bhaṅga.',
      },
      2: {
        trapName: 'Nibbāna–Paññatti Collapse',
        whyTempting: 'Both lack uppāda-ṭhiti-bhaṅga.',
        refutation: 'Nibbāna lacks arising/ceasing because it is a real unconditioned ultimate (paramattha); paññatti lacks arising/ceasing because it has zero intrinsic reality (asabhāva)!',
      },
      3: {
        trapName: 'Vitality Misattribution',
        whyTempting: 'None.',
        refutation: 'Only kamma-born kalāpas carry rūpa-jīvitindriya.',
      },
    },
  },
  {
    id: 'ta-q-237',
    number: 237,
    tier: 'Intermediate',
    subfield: 'commentarial-visuddhimagga',
    topic: 'Ten Kinds of Kasiṇa & Arūpa Prerequisites',
    sourceAnchor: 'Visuddhimagga IV–V, X',
    stem: 'In Visuddhimagga X, from which exact preliminary meditative attainment must a yogi begin in order to enter the first immaterial absorption (Infinite Space, Ākāsānañcāyatana)?',
    options: [
      'From bare breath mindfulness without jhāna',
      'From the 4th/5th Rūpāvacara jhāna attained on one of the first nine kasiṇas (removing that kasiṇa sign to contemplate boundless space—never from the space-kasiṇa itself!)',
      'From loving-kindness (mettā) directly',
      'From foulness (asubha) contemplation directly',
    ],
    correctIndex: 1,
    correctExplanation:
      'Visuddhimagga X specifies a classic technical rule: you enter Infinite Space ONLY by first mastering 5th (4th Sutta) rūpāvacara jhāna on one of the 9 non-space kasiṇas (earth, water, fire, wind, blue, yellow, red, white, light) and then dissolving/removing that kasiṇa disk to contemplate the boundless space it left behind—you CANNOT start from ākāsa-kasiṇa (limited space) or mettā/asubha directly!',
    teachingTakeaway:
      'Even meditative mechanics in Visuddhimagga follow tight conditional logic: you need a positive boundary-sign (kasiṇa) to "erase" into boundless space!',
    distractorAnalysis: {
      0: {
        trapName: 'Skip-Jhāna Error',
        whyTempting: 'Breath reaches 4th jhāna.',
        refutation: 'Commentaries stipulate mastering a non-space kasiṇa (specifically removing a kasiṇa sign) to pivot cleanly to infinite space.',
      },
      2: {
        trapName: 'Brahmavihāra Limit Error',
        whyTempting: 'Mettā radiates infinitely.',
        refutation: 'Mettā tops out at 3rd/4th Sutta jhāna; upekkhā brahmavihāra reaches 4th/5th rūpa-jhāna, still requiring a kasiṇa-removal pivot for arūpa.',
      },
      3: {
        trapName: 'Asubha Limit Error',
        whyTempting: 'Foulness induces dispassion.',
        refutation: 'Asubha meditations only reach the 1st rūpa-jhāna.',
      },
    },
  },
  {
    id: 'ta-q-238',
    number: 238,
    tier: 'Basic',
    subfield: 'patthana-24-conditions',
    topic: 'Six Sahajāta-Group Conditions Without Mind?',
    sourceAnchor: 'Abhidhammatthasaṅgaha VIII.16–22',
    stem: 'Which Paṭṭhāna conditions can operate inside an inanimate rock (utu-born pure octad kalāpas) where ZERO consciousness or mental factors exist?',
    options: [
      'Hetu, Ārammaṇa, and Sampayutta',
      'Sahajāta, Aññamañña, Nissaya, Atthi, and Avigata (binding the 4 mahābhūtas mutually and supporting the derived color, odor, taste, and ojā inside each kalāpa)',
      'Anantara, Samanantara, and Āsevana',
      'Pacchājāta and Vipāka',
    ],
    correctIndex: 1,
    correctExplanation:
      'Even a lifeless stone is a living Paṭṭhāna network! Inside every utuja-suddhaṭṭhaka kalāpa of granite, the four primaries condition each other and derived properties through Sahajāta, Aññamañña (among the 4 primaries), Nissaya, Atthi, and Avigata—with zero mental conditions (no hetu, ārammaṇa, anantara, kamma, vipāka, sampayutta, or pacchājāta).',
    teachingTakeaway:
      'Paṭṭhāna’s conditionalism isn’t purely psychological—it underpins inorganic physical reality (utuja-rūpa) too!',
    distractorAnalysis: {
      0: {
        trapName: 'Psychologizing Matter',
        whyTempting: 'Core paccayas.',
        refutation: 'Rocks have no mental roots, objects, or mental association.',
      },
      2: {
        trapName: 'Mental Contiguity Projection',
        whyTempting: 'Rocks persist over time.',
        refutation: 'Anantara and āsevana apply exclusively to mental cittas.',
      },
      3: {
        trapName: 'Mind-Dependent Error',
        whyTempting: 'None.',
        refutation: 'Both pacchājāta and vipāka require consciousness.',
      },
    },
  },
  {
    id: 'ta-q-239',
    number: 239,
    tier: 'Advanced',
    subfield: 'kathavatthu-logic',
    topic: 'Kathāvatthu on Whether Two Persons Can Share One Mind-Moment or One Being Be Reborn Twice',
    sourceAnchor: 'Kathāvatthu IV.6 / XII.3; Puggalapaññatti',
    stem: 'How does the Kathāvatthu handle sectarian questions about whether the Buddha’s Awakening was identical to or higher than an Arahant’s liberation from defilements?',
    options: [
      'It claims Arahants still keep 50% of ignorance',
      'It affirms that in terms of *liberation from defilements and fetters* (vimutti / Nibbāna), an Arahant and a Samyaksambuddha are equal (both fully cut all 10 fetters and exit saṃsāra), while the Buddha uniquely possesses self-discovery of the Path (anācariyaka), omniscience/ten powers (dasabala), and supreme teaching skill',
      'It claims Arahants are higher than Buddhas',
      'It denies that śrāvakas can become Arahants at all',
    ],
    correctIndex: 1,
    correctExplanation:
      'Consistent with SN 22.58 and Kathāvatthu debates against Mahāsāṃghika elevation/disparagement extremes, Theravāda affirms equal *vimutti* (one Nibbāna, zero remaining fetters for both Buddha and Arahant) while upholding the Buddha’s unmatched cosmic wisdom, ten Tathāgata powers, four fearlessnesses, and pioneering discovery of the forgotten Path.',
    teachingTakeaway:
      'Compare this squarely with Suite 09 (Mahāyāna Ekayāna / Lotus Sūtra): Theravāda holds Arahant vimutti is final and complete, never a temporary illusion.',
    distractorAnalysis: {
      0: {
        trapName: 'Mahāsāṃghika / Five-Points Error',
        whyTempting: 'Mahādeva attributed residual ignorance to Arahants.',
        refutation: 'Theravāda fiercely refutes that in Kathāvatthu II.1–5.',
      },
      2: {
        trapName: 'Inversion Error',
        whyTempting: 'None.',
        refutation: 'Never taught in any Buddhist school.',
      },
      3: {
        trapName: 'Soteriological Nihilism',
        whyTempting: 'None.',
        refutation: 'Central to Theravāda soteriology.',
      },
    },
  },
  {
    id: 'ta-q-240',
    number: 240,
    tier: 'Expert',
    subfield: 'commentarial-visuddhimagga',
    topic: 'Ledi Sayadaw’s Critique of Sumaṅgala on "Paññatti" & "Atthi"',
    sourceAnchor: 'Paramatthadīpanī (on Ch. VIII); Abhidhammatthavibhāvinī',
    stem: 'In Paramatthadīpanī’s critique of the Abhidhammatthavibhāvinī-ṭīkā, what general philosophical principle guided Ledi Sayadaw across all 325+ points of disagreement?',
    options: [
      'Replacing Pāli Abhidhamma with European empiricism',
      'Subordinating medieval scholastic abstractions and grammatical hypostases (such as treating sabhāva, lakṣaṇa, or ṭhiti as separate subsistent entities) back to dynamic canonical process-conditionality in the Paṭṭhāna and Yamaka',
      'Defending Sarvāstivāda dravya-svabhāva inside Burma',
      'Rejecting the Four Noble Truths as conventional',
    ],
    correctIndex: 1,
    correctExplanation:
      'Across his entire Paramatthadīpanī, Ledi Sayadaw acts as an internal de-reifier: whenever Sumaṅgala’s ṭīkā slipped into multiplying conceptual divisions as if they were real micro-substances or frozen static pauses, Ledi Sayadaw cited Yamaka and Paṭṭhāna to restore dynamic, selfless, processual reading—preparing the intellectual bedrock of Burma’s modern mass vipassanā movement.',
    teachingTakeaway:
      'Ledi Sayadaw is the rare bridge figure: a master Abhidhamma textualist whose anti-reification critique energized 20th-century experiential meditation.',
    distractorAnalysis: {
      0: {
        trapName: 'Colonial-Borrowing Myth',
        whyTempting: '1897 was colonial Burma.',
        refutation: 'Ledi argued strictly from Pāli canonical Abhidhamma, with zero reliance on Locke or Hume.',
      },
      2: {
        trapName: 'Sarvāstivāda Inversion',
        whyTempting: 'Both involve svabhāva/sabhāva.',
        refutation: 'Ledi’s entire campaign pushed AWAY from substance-realism.',
      },
      3: {
        trapName: 'Madhyamaka Conflation',
        whyTempting: 'De-reification.',
        refutation: 'Ledi upheld the Four Noble Truths and four paramatthas completely.',
      },
    },
  },
  {
    id: 'ta-q-241',
    number: 241,
    tier: 'Intermediate',
    subfield: 'paramattha-vs-pannatti',
    topic: 'Sixteen-fold vs. Twofold Citta-Cetasika-Rūpa-Nibbāna Order',
    sourceAnchor: 'Abhidhammatthasaṅgaha I.2, VI.30',
    stem: 'Why does the Abhidhammatthasaṅgaha place the exposition of Nibbāna at the very end of Chapter VI (immediately after Rūpa) rather than inside Chapter I alongside Citta?',
    options: [
      'Because Anuruddha forgot Nibbāna until Chapter VI',
      'Because Chapters I–V map all conditioned mental and life-continuum processes (citta, cetasika, vīthi, vīthimutta), Chapter VI completes conditioned reality with rūpa, and Nibbāna is immediately contrasted at the end of VI as the sole *asaṅkhata* (unconditioned) paramattha transcending all three conditioned paramatthas',
      'Because Nibbāna is a subtle variety of rūpa',
      'Because Nibbāna was added by a medieval editor',
    ],
    correctIndex: 1,
    correctExplanation:
      'After exhaustively mapping every conditioned mind-moment (Ch. I–V) and every conditioned material phenomenon (Ch. VI.1–29), Anuruddha closes the ontological survey at VI.30–32 by presenting Nibbāna as "lokuttaraṃ pana cittacetasikarūpavinimuttaṃ" (transmundane, wholly free from citta, cetasika, and rūpa)—dramatically spotlighting its unconditioned uniqueness before moving to doctrinal compilations (Ch. VII), conditionality (Ch. VIII), and meditation (Ch. IX).',
    teachingTakeaway:
      'Look at the architecture of Abhidhammatthasaṅgaha Ch. I–VI: Mind (I–V) + Matter (VIa) → Beyond Mind and Matter (VIb: Nibbāna)!',
    distractorAnalysis: {
      0: {
        trapName: 'Careless Composition Myth',
        whyTempting: 'Small section at end of Ch. VI.',
        refutation: 'Anuruddha explicitly announces all four paramatthas in verse I.2.',
      },
      2: {
        trapName: 'Materialization Blunder',
        whyTempting: 'Appears in the Rūpa chapter.',
        refutation: 'VI.30 explicitly declares Nibbāna is wholly free of rūpa.',
      },
      3: {
        trapName: 'Interpolation Myth',
        whyTempting: 'None.',
        refutation: 'Integral to Anuruddha’s original structure.',
      },
    },
  },
  {
    id: 'ta-q-242',
    number: 242,
    tier: 'Advanced',
    subfield: 'cittavithi-bhavanga',
    topic: 'Six-Door Synchronization & Heart-Base Support During Sense-Door Vīthi',
    sourceAnchor: 'Abhidhammatthasaṅgaha III.20; Paṭṭhāna',
    stem: 'During a single 17-moment eye-door cognitive process (cakkhu-dvāra-vīthi), which moments physically rely on *eye-sensitivity* (cakkhu-pasāda) as their vatthu, and which rely on *heart-base* (hadayavatthu)?',
    options: [
      'All 17 moments rely on eye-sensitivity',
      'ONLY moment 5 (cakkhu-viññāṇa) relies on cakkhu-pasāda as its vatthu; ALL other 16 moments—bhavaṅga, pañcadvārāvajjana, sampaṭicchana, santīraṇa, voṭṭhapana, 7 javanas, and 2 tadārammaṇas—rely on hadayavatthu as their vatthu!',
      'Moments 4–8 rely on eye-sensitivity; 9–17 rely on heart-base',
      'All 17 moments rely on heart-base equally',
    ],
    correctIndex: 1,
    correctExplanation:
      'Think of how crisp Abhidhamma physiology is: cakkhu-pasāda supports ONLY the single bare moment of cakkhu-viññāṇa (moment 5)! Instantly at moment 6 (sampaṭicchana, which is manodhātu), the physical support base shifts from the eye to the heart-base (hadayavatthu), where receiving, investigating, determining, all 7 javanas, and both tadārammaṇas execute!',
    teachingTakeaway:
      'In a 17-moment visual cycle, literally 1 moment runs on the eye-base and 16 moments run on the heart-base!',
    distractorAnalysis: {
      0: {
        trapName: 'Whole-Process Eye Myth',
        whyTempting: 'It’s called an eye-door vīthi.',
        refutation: 'Only cakkhu-viññāṇa itself uses cakkhu-pasāda as its vatthu (the other moments simply take the visual *object* through that door).',
      },
      2: {
        trapName: 'Arbitrary Split',
        whyTempting: 'Early vs. late phases.',
        refutation: 'Pañcadvārāvajjana and sampaṭicchana are manodhātu, which strictly depend on hadayavatthu.',
      },
      3: {
        trapName: 'Heart-Only Simplification',
        whyTempting: 'Hadayavatthu dominates.',
        refutation: 'If cakkhu-viññāṇa depended on heart-base, blind people with intact hearts could still see!',
      },
    },
  },
  {
    id: 'ta-q-243',
    number: 243,
    tier: 'Expert',
    subfield: 'patthana-24-conditions',
    topic: 'Why Does Abhidhamma Deny That Citta Can Take Itself Simultaneously?',
    sourceAnchor: 'Paṭṭhāna; Aṭṭhasālinī 113; Kathāvatthu XVI.4',
    stem: 'In Theravāda Abhidhamma, if an introspective yogi wants to observe an arising moment of greed (lobha-mūla citta) through mindfulness (cittānupassanā), can the yogi observe a citta *while that exact same citta is occurring*?',
    options: [
      'Yes, via Dignāga’s simultaneous svasaṃvedana',
      'No—under ekacittakkhaṇika and the ban on simultaneous self-objectification (except the unique case of knowing another’s mind or mind-continuity), the greedy citta ceases first, and a subsequent wholesome mind-door process immediately takes the *just-ceased* greedy citta (or its continuous series) as its past object via anantarūpanissaya',
      'No—it is impossible to ever observe mental states at all',
      'Yes—because bhavaṅga watches active javanas simultaneously',
    ],
    correctIndex: 1,
    correctExplanation:
      'In Theravāda Abhidhamma, a single citta cannot simultaneously be wholesome mindfulness AND unwholesome greed, nor can a blade cut itself in the same instant. Therefore, mindfulness (satipaṭṭhāna) of greed occurs immediately in the *next* mind-door vīthi taking the just-ceased akusala stream as an immediate past object—witnessing its swift vanishing right as awareness turns!',
    teachingTakeaway:
      'This explains the classic vipassanā insight: the moment you truly *notice* anger mindfully, that anger-moment has ALREADY ceased and wholesome awareness has taken its place!',
    distractorAnalysis: {
      0: {
        trapName: 'Pramāṇa Svasaṃvedana Import',
        whyTempting: 'Dignāga–Dharmakīrti teach simultaneous self-awareness.',
        refutation: 'Theravāda holds awareness knows itself sequentially via retrospective paccavekkhaṇa/manodvāra, not simultaneously.',
      },
      2: {
        trapName: 'Skeptical Dead-End',
        whyTempting: 'Denying simultaneous introspection.',
        refutation: 'Immediate sequential introspection (atīta-ārammaṇa) happens within milliseconds.',
      },
      3: {
        trapName: 'Parallel-Watcher Fallacy',
        whyTempting: 'Treating bhavaṅga like a hidden witness.',
        refutation: 'Bhavaṅga is stopped while javana runs.',
      },
    },
  },
  {
    id: 'ta-q-244',
    number: 244,
    tier: 'Intermediate',
    subfield: 'seven-canonical-books',
    topic: 'Mūla-yamaka vs. Khandha-yamaka Purpose',
    sourceAnchor: 'Yamaka Ch. 1–2',
    stem: 'In the Yamaka, what three thematic investigations ("vāra") systematically structure major chapters like Khandha-yamaka and Āyatana-yamaka?',
    options: [
      'Sīla, Samādhi, and Paññā',
      'Paṇṇatti-vāra (delimitation of terms), Pavatti-vāra (origination/cessation across time and cosmological realms), and Pariññā-vāra (full comprehension/abandonment across Noble stages)',
      'Past, Present, and Future',
      'Greed, Hatred, and Delusion',
    ],
    correctIndex: 1,
    correctExplanation:
      'Yamaka’s logical brilliance unfolds across three angles: (1) Paṇṇatti-vāra checks definitional identity/conversion; (2) Pavatti-vāra checks arising and ceasing across past, present, future, and all 31 planes (e.g., "For whom rūpa is ceasing, is vedanā ceasing?"); and (3) Pariññā-vāra checks who fully comprehends or abandons each factor!',
    teachingTakeaway:
      'Yamaka integrates formal logic (paṇṇatti), cosmology/process ontology (pavatti), and soteriology (pariññā).',
    distractorAnalysis: {
      0: {
        trapName: 'Visuddhimagga Triad Swap',
        whyTempting: 'Famous triad.',
        refutation: 'Not the three vāras of Yamaka.',
      },
      2: {
        trapName: 'Time Sub-Division Swap',
        whyTempting: 'Past/present/future appear *inside* Pavatti-vāra!',
        refutation: 'They are sub-cases inside Pavatti-vāra, not the three master vāras.',
      },
      3: {
        trapName: 'Three Roots Swap',
        whyTempting: 'Famous triad.',
        refutation: 'Unrelated to Yamaka’s chapter layout.',
      },
    },
  },
  {
    id: 'ta-q-245',
    number: 245,
    tier: 'Basic',
    subfield: 'commentarial-visuddhimagga',
    topic: 'Satta Visuddhi vs. Three Trainings Alignment',
    sourceAnchor: 'Visuddhimagga Ch. I–XXIII',
    stem: 'How do Buddhaghosa’s Seven Purifications (Satta Visuddhi) map onto the classical Three Trainings (Sīla, Samādhi, Paññā)?',
    options: [
      '1–3 = Sīla; 4–5 = Samādhi; 6–7 = Paññā',
      '1 = Sīla; 2 = Samādhi (Citta-visuddhi); 3–7 = Paññā (Diṭṭhi, Kaṅkhāvitaraṇa, Maggāmagga, Paṭipadā, and Ñāṇadassana)',
      '1–2 = Sīla; 3–4 = Samādhi; 5–7 = Paññā',
      'All 7 belong exclusively to Samādhi',
    ],
    correctIndex: 1,
    correctExplanation:
      'Look at the architecture of the Visuddhimagga: Stage 1 (Sīla-visuddhi) occupies Ch. I–II; Stage 2 (Citta-visuddhi = Samādhi) occupies Ch. III–XIII; and Stages 3–7 all unfold inside Wisdom (Paññā), occupying Ch. XVIII–XXIII (after the theoretical Paññā-soil in Ch. XIV–XVII)!',
    teachingTakeaway:
      '1 = Sīla, 2 = Samādhi, 3–7 = Paññā! Five of the seven purifications are progressive refinements of wisdom.',
    distractorAnalysis: {
      0: {
        trapName: 'Boundary Misplacement',
        whyTempting: 'Evenly splitting 7.',
        refutation: 'Diṭṭhi-visuddhi (Stage 3) is already vipassanā Paññā, never Sīla.',
      },
      2: {
        trapName: 'Balanced-Split Guess',
        whyTempting: '2-2-3 looks neat.',
        refutation: 'Stage 2 alone is Samādhi; Stages 3–7 belong wholly to Paññā.',
      },
      3: {
        trapName: 'Samādhi Overreach',
        whyTempting: 'Meditation focus.',
        refutation: 'Visuddhimagga explicitly allocates Stages 3–7 to Paññā.',
      },
    },
  },
  {
    id: 'ta-q-246',
    number: 246,
    tier: 'Advanced',
    subfield: 'paramattha-vs-pannatti',
    topic: 'Fourfold Function of Four Ultimate Realities in Practical Insight',
    sourceAnchor: 'Abhidhammatthasaṅgaha I.2; Visuddhimagga XVIII–XXII',
    stem: 'Why does Theravāda Abhidhamma maintain that *paramattha-dhammas* are NOT merely "more useful labels" than *paññatti*, yet still avoid turning conditioned paramatthas into eternal atoms?',
    options: [
      'Because paramatthas are invented by monastic vote',
      'Because citta, cetasika, and rūpa possess direct causal efficacy (kicca-sādhana) and condition-bound defining characteristics (sabhāva) verifiable in meditative experience—unlike conceptual composites (like "chariot")—yet remain strictly momentary, arising and perishing every instant via 24 paccayas',
      'Because only Nibbāna changes while citta is eternal',
      'Because paramatthas exist outside dependent origination',
    ],
    correctIndex: 1,
    correctExplanation:
      'This captures the razor-edge Vibhajjavāda middle way: unlike pure nominalism ("everything is equally just words"), Theravāda affirms that heat, anger, and knowing have real, irreducible causal sabhāvas experienced directly in vipassanā; yet unlike eternalism or Sarvāstivāda dravya-realism, all three conditioned paramatthas vanish instantaneously and exist purely by conditions.',
    teachingTakeaway:
      'Causal efficacy + direct experiential verifiability + radical impermanence = Theravāda’s signature paramattha realism.',
    distractorAnalysis: {
      0: {
        trapName: 'Conventionalist Collapse',
        whyTempting: 'Reducing everything to convention.',
        refutation: 'That describes paññatti, not paramattha.',
      },
      2: {
        trapName: 'Total Inversion',
        whyTempting: 'None.',
        refutation: 'Nibbāna is unchanging/unconditioned; citta changes every moment.',
      },
      3: {
        trapName: 'Independent-Entity Fallacy',
        whyTempting: 'Misreading "irreducible."',
        refutation: 'Conditioned paramatthas are irreducibly distinct analytically, yet 100% inside dependent origination.',
      },
    },
  },
  {
    id: 'ta-q-247',
    number: 247,
    tier: 'Expert',
    subfield: 'cittavithi-bhavanga',
    topic: 'Comparing Kāma-Avacara Jhāna-Like States vs. True Appanā',
    sourceAnchor: 'Visuddhimagga IV.74–78; Abhidhammatthasaṅgaha IV.21',
    stem: 'In cognitive-process terms (cittavīthi), what exact structural difference separates Deep Access Concentration (upacāra-samādhi) from First Jhāna Absorption (appanā-samādhi)?',
    options: [
      'Upacāra has zero jhāna factors',
      'In upacāra-samādhi, the 5 hindrances are suppressed and strong *kāmāvacara mahākusala* javanas run in repeated 7-moment cycles punctuated by bhavaṅga drops, whereas in appanā-samādhi, a single *rūpāvacara* javana stream sustains itself continuously without dropping back into bhavaṅga for minutes or hours',
      'Upacāra takes Nibbāna as object while appanā takes earth',
      'Upacāra occurs only in sleep',
    ],
    correctIndex: 1,
    correctExplanation:
      'Visuddhimagga IV.74 clarifies why access concentration still wobbles slightly (like a toddler learning to stand): upacāra remains in the *kāmāvacara* javana sphere, running 7 moments before briefly dipping into bhavaṅga and restarting; once appanā clicks at Gotrabhū, consciousness shifts plane into *rūpāvacara* javanas capable of uninterrupted continuity without bhavaṅga interruption!',
    teachingTakeaway:
      'Access concentration = strong kāmāvacara javana waves separated by brief bhavaṅga dips; Absorption = uninterrupted rūpāvacara javana lock!',
    distractorAnalysis: {
      0: {
        trapName: 'Factorless Access Myth',
        whyTempting: 'Only jhāna is called "jhāna."',
        refutation: 'Kāmāvacara mahākusala in upacāra already possesses weak/moderate vitakka, vicāra, pīti, sukha, ekaggatā!',
      },
      2: {
        trapName: 'Object Inversion',
        whyTempting: 'None.',
        refutation: 'Both mundane upacāra and appanā take the paṭibhāga-nimitta (paññatti) as object; only lokuttara takes Nibbāna.',
      },
      3: {
        trapName: 'Sleep Confusion',
        whyTempting: 'None.',
        refutation: 'Upacāra is lucid waking concentration.',
      },
    },
  },
  {
    id: 'ta-q-248',
    number: 248,
    tier: 'Expert',
    subfield: 'kathavatthu-logic',
    topic: 'Kathāvatthu’s Overall Contribution to Buddhist Epistemology & Logic',
    sourceAnchor: 'Kathāvatthu I.1; K.N. Jayatilleke, Early Buddhist Theory of Knowledge',
    stem: 'Why do historians of Indian logic (such as K.N. Jayatilleke and Jonardon Ganeri) consider Moggaliputta Tissa’s Kathāvatthu a landmark predating the Nyāya-Sūtras and Dignāga?',
    options: [
      'Because it invented the five-membered Nyāya syllogism',
      'Because it deploys a systematic, self-conscious, symmetry-checked calculus of conditional implication, disjunctive elimination, and Modus Tollens contraposition (Anuloma/Paṭikamma/Niggaha) to establish contradiction purely from an opponent’s own admissions',
      'Because it rejected logic completely in favor of silence',
      'Because it introduced the three-membered Dignāga hetucakra',
    ],
    correctIndex: 1,
    correctExplanation:
      'Centuries before Gautama’s Nyāya-Sūtras or Dignāga’s Pramāṇasamuccaya, Kathāvatthu I.1 standardized an explicit dialectical test procedure checking logical equivalence and contraposition (if P → Q and ¬Q, then ¬P) symmetrically across both debaters—demonstrating formal deductive awareness inside early Vibhajjavāda Buddhism.',
    teachingTakeaway:
      'Theravāda didn’t wait for medieval Sanskrit Pramāṇa to practice formal logic—Kathāvatthu and Yamaka already embodied rigorous deductive discipline in Pāli.',
    distractorAnalysis: {
      0: {
        trapName: 'Nyāya Retrojection',
        whyTempting: 'Five-part syllogism.',
        refutation: 'The five-membered syllogism belongs to Brahmanical Nyāya centuries later.',
      },
      2: {
        trapName: 'Anti-Rationalist Stereotype',
        whyTempting: 'Mystical reading of Buddhism.',
        refutation: 'Kathāvatthu is hundreds of pages of relentless formal refutation.',
      },
      3: {
        trapName: 'Pramāṇa Anachronism',
        whyTempting: 'Dignāga’s hetucakra.',
        refutation: 'Dignāga lived ~700 years after Moggaliputta Tissa.',
      },
    },
  },
  {
    id: 'ta-q-249',
    number: 249,
    tier: 'Advanced',
    subfield: 'commentarial-visuddhimagga',
    topic: 'How Visuddhimagga Bridges Abhidhamma Theory & Retreat Practice',
    sourceAnchor: 'Visuddhimagga XIV–XXIII',
    stem: 'What single overarching pedagogical thesis unites the entire structure of Buddhaghosa’s Visuddhimagga from Chapter I through Chapter XXIII?',
    options: [
      'That Abhidhamma is purely academic speculation unnecessary for meditation',
      'That liberative insight (paññā) requires ethical grounding (sīla) and mental stillness (samādhi), MUST be anchored in accurate analytical discernment of nāma, rūpa, and conditionality (Ch. XIV–XVII) to shatter self-illusion, and matures through disciplined stages of insight beyond pseudo-enlightenment bliss into supramundane realization of Nibbāna',
      'That jhāna alone without vipassanā cuts all fetters',
      'That laypeople should never study Abhidhamma',
    ],
    correctIndex: 1,
    correctExplanation:
      'The Visuddhimagga refuses to divorce ethics from meditation or meditation from Abhidhamma philosophy: Sīla stabilizes conduct, Samādhi gathers attention, Abhidhamma’s paramattha-and-paccaya framework supplies the analytical "soil of wisdom" (paññā-bhūmi), and the Seven Purifications translate that taxonomy into living soteriological freedom.',
    teachingTakeaway:
      'In Buddhaghosa’s vision, Abhidhamma is the anatomical map that guides contemplative surgery.',
    distractorAnalysis: {
      0: {
        trapName: 'Anti-Intellectual Modernism',
        whyTempting: 'Some contemporary mindfulness groups skip theory.',
        refutation: 'Buddhaghosa dedicates Chapters XIV–XVII specifically to Abhidhamma foundations *inside* his meditation manual.',
      },
      2: {
        trapName: 'Samatha-Only Error',
        whyTempting: 'Samādhi covers Ch. III–XIII.',
        refutation: 'Samādhi only suppresses hindrances (vikkhambhana); vipassanā and magga cut fetters (samuccheda).',
      },
      3: {
        trapName: 'Elitist Exclusion Myth',
        whyTempting: 'Visuddhimagga addresses bhikkhus primarily.',
        refutation: 'Buddhaghosa nowhere bars laypeople from Abhidhamma or insight, and modern Burmese masters later taught it worldwide.',
      },
    },
  },
  {
    id: 'ta-q-250',
    number: 250,
    tier: 'Expert',
    subfield: 'patthana-24-conditions',
    topic: 'Grand Synthesis: Why Theravāda Abhidhamma Ends With Paṭṭhāna',
    sourceAnchor: 'Paṭṭhāna; Visuddhimagga XVII–XXII; Paramatthadīpanī',
    stem: 'Considered as a complete philosophical system, why is it essential that the seven-book Abhidhammapiṭaka begins with Dhammasaṅgaṇī’s analytical splitting of phenomena and culminates in Paṭṭhāna’s 24-condition synthesis?',
    options: [
      'To prove that ultimate dhammas exist independently forever like Newtonian atoms',
      'Because analysis alone (Dhammasaṅgaṇī) risks seducing thinkers into reifying dhammas as isolated mini-essences—whereas Paṭṭhāna demonstrates that every single paramattha citta, cetasika, and rūpa exists solely as a fleeting node within 24 simultaneous and sequential conditional relations, uniting analytical precision with non-self interdependence',
      'Because Paṭṭhāna abolishes the Four Paramatthas in favor of Yogācāra Mind-Only',
      'Because Dhammasaṅgaṇī is only for beginners and holds false teachings',
    ],
    correctIndex: 1,
    correctExplanation:
      'Think of the grand arc of Suite 06: Dhammasaṅgaṇī deconstructs conventional wholes (paññatti) into irreducible functional events (paramatthas); Vibhaṅga, Dhātukathā, Puggalapaññatti, Kathāvatthu, and Yamaka refine, cross-index, defend against substrates, and verify logic; and Paṭṭhāna weaves every isolated element back into an intricate, dynamic 24-fold web of conditionality—completing Vibhajjavāda’s non-substantialist vision of reality and liberation.',
    teachingTakeaway:
      'Dhammasaṅgaṇī prevents conceptual vagueness; Paṭṭhāna prevents atomistic reification. Together they form the beating heart of Theravāda Abhidhamma.',
    distractorAnalysis: {
      0: {
        trapName: 'Atomistic Reification Error',
        whyTempting: 'Seeing lists of 52 and 28.',
        refutation: 'Paṭṭhāna explicitly dissolves isolated independence into 24-fold relationality.',
      },
      2: {
        trapName: 'Idealistic Sublation Error',
        whyTempting: 'Later Mahāyāna progression.',
        refutation: 'Paṭṭhāna preserves mind–matter distinction (vippayutta, purejāta, pacchājāta) to the very end.',
      },
      3: {
        trapName: 'Abrogation Myth',
        whyTempting: 'Madhyamaka/Zen ladder-kicking.',
        refutation: 'All seven canonical books stand in continuous mutual harmony.',
      },
    },
  },
];
