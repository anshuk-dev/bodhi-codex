import type { ExamQuestion } from '../../../types/philosophy.ts';

export const questionsPart1: ExamQuestion[] = [
  {
    id: 'pram-q051',
    number: 51,
    tier: 'Basic',
    subfield: 'two-pramana-dualism',
    topic: 'Pramāṇavyavasthā vs. Pramāṇasaṃplava',
    sourceAnchor: 'Dignāga, Pramāṇasamuccaya 1.2 & Vṛtti',
    stem: 'What exact epistemological thesis does Dignāga defend under the label pramāṇavyavasthā against Nyāya’s pramāṇasaṃplava?',
    options: [
      'Perception and inference never cognize the exact same epistemic object: perception grasps only unique particulars (svalakṣaṇa), while inference grasps only general features (sāmānyalakṣaṇa).',
      'Any object can be equally known by all four Nyāya pramāṇas simultaneously.',
      'Scriptural testimony always overrides sensory perception whenever they disagree.',
      'Inference is restricted exclusively to invisible gods and never applies to empirical fire.',
    ],
    correctIndex: 0,
    correctExplanation:
      'PS 1.2 rejects Nyāya’s *pramāṇasaṃplava* (epistemic confluence over one shared object) in favor of *pramāṇavyavasthā* (strict functional division): seeing fire grasps an unrepeatable particular flash, whereas inferring fire grasps a conceptual general exclusion.',
    teachingTakeaway:
      'Same hill, two utterly distinct epistemic objects: particular blaze (*pratyakṣa*) vs. conceptual fire-exclusion (*anumāna*).',
    distractorAnalysis: {
      1: {
        trapName: 'Nyāya Opponent Thesis',
        whyTempting: 'Describes *pramāṇasaṃplava*, the rival view.',
        refutation: 'Dignāga explicitly refutes *pramāṇasaṃplava* in PS 1.2.',
      },
      2: {
        trapName: 'Mīmāṃsā Scripturalism',
        whyTempting: 'Sounds orthodox.',
        refutation: 'Dignāga rejects *śabda* as a separate pramāṇa and subordinates verbal claims to perceptual/inferential testing.',
      },
      3: {
        trapName: 'Supernatural-Only Restriction',
        whyTempting: 'None.',
        refutation: 'Smoke-to-fire is the most famous example of Buddhist inference.',
      },
    },
  },
  {
    id: 'pram-q052',
    number: 52,
    tier: 'Intermediate',
    subfield: 'two-pramana-dualism',
    topic: 'Sārūpya as Epistemic Instrument',
    sourceAnchor: 'Dignāga, PS 1.9; Dharmakīrti, Nyāyabindu 1.20–21',
    stem: 'In Dharmakīrti’s Nyāyabindu 1.20–21, what specifically fulfills the role of pramāṇa (the "instrument" establishing why a cognition is of blue rather than yellow) within the non-dual pramāṇa = pramāṇaphala account?',
    options: [
      'An external physical ray of light leaping out of the eyeball.',
      'Phenomenal conformity or likeness to the object (arthasārūpya) borne by the cognition itself.',
      'A permanent mental substance (manas) storing eternal universals.',
      'The grammatical Sanskrit suffix attached by the speaker.',
    ],
    correctIndex: 1,
    correctExplanation:
      'NB 1.20–21 explicitly identifies *arthasārūpya* ("conformity/likeness to the object") as *pramāṇa*, because by its force cognition achieves determinate comprehension of that specific object (*arthapratīti = pramāṇaphala*)—though both are facets of one cognition.',
    teachingTakeaway:
      'Likeness (*sārūpya*) is the "means" (*pramāṇa*); comprehension of the object (*arthādhigati*) is the "result" (*phala*)—yet ontologically they are one.',
    distractorAnalysis: {
      0: {
        trapName: 'Nyāya Extramission Physics',
        whyTempting: 'Nyāya sometimes posits visual rays (*cakṣū-raśmi*) reaching objects.',
        refutation: 'Dignāga and Dharmakīrti deny that physical sense contact itself counts as *pramāṇa*.',
      },
      2: {
        trapName: 'Substantialist Soul Trap',
        whyTempting: 'Sounds Vaiśeṣika.',
        refutation: 'Buddhists reject eternal *manas* and eternal universals.',
      },
      3: {
        trapName: 'Linguistic Intrusion',
        whyTempting: 'None.',
        refutation: 'Perception is pre-linguistic (*kalpanāpoḍha*).',
      },
    },
  },
  {
    id: 'pram-q053',
    number: 53,
    tier: 'Advanced',
    subfield: 'two-pramana-dualism',
    topic: 'Rejection of Mīmāṃsā Arthāpatti (Presumption)',
    sourceAnchor: 'Dharmakīrti, PV Svārthānumāna; Śāntarakṣita, TS 1647–1691',
    stem: 'Mīmāṃsakas cite "Fat Devadatta never eats during the day, therefore he eats at night" as an irreducible fifth pramāṇa called arthāpatti (presumption). How do Buddhist logicians dismantle this?',
    options: [
      'By denying that anyone can ever know whether Devadatta eats at night.',
      'By showing arthāpatti is simply an inference (anumāna) grounded in disjunctive exclusion: fatness without daytime eating entails nighttime eating via causal necessity (kārya-hetu / vyatireka).',
      'By classifying arthāpatti as a variety of non-conceptual visual perception.',
      'By accepting arthāpatti as a third pramāṇa alongside perception and inference.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Dharmakīrti and Śāntarakṣita show that *arthāpatti* relies completely on causal concomitance (*tadutpatti*): since plumpness requires nourishment (*kārya-hetu*) and daytime eating is ruled out (*anupalabdhi*), nighttime eating follows by standard *anumāna* (*vyatireka*).',
    teachingTakeaway:
      'Mīmāṃsā’s *arthāpatti* is just camouflaged *anumāna* combining causal dependence with elimination of alternatives.',
    distractorAnalysis: {
      0: {
        trapName: 'Skeptical Surrender Trap',
        whyTempting: 'None.',
        refutation: 'Buddhists readily grant the conclusion—they just deny it requires a 5th pramāṇa.',
      },
      2: {
        trapName: 'Perceptual Misclassification',
        whyTempting: 'None.',
        refutation: 'Unseen nighttime eating is clearly inferential, not direct perception.',
      },
      3: {
        trapName: 'Minimalist Violation Trap',
        whyTempting: 'Makes a tempting compromise.',
        refutation: 'Dignāga and Dharmakīrti never budge from strictly two pramāṇas.',
      },
    },
  },
  {
    id: 'pram-q054',
    number: 54,
    tier: 'Intermediate',
    subfield: 'two-pramana-dualism',
    topic: 'Novelty Criterion (Anadhigata) Excluding Memory',
    sourceAnchor: 'Dharmakīrti, PV Pramāṇasiddhi 5; Dharmottara, NBT 1.1',
    stem: 'Why does Dharmakīrti define pramāṇa in Pramāṇavārttika Pramāṇasiddhi 5 as illuminating an *uncomprehended* object (ajñātārthaprakāśa), and what ordinary cognition does this deliberately exclude?',
    options: [
      'It excludes conceptual inference so that only yogic meditation counts as pramāṇa.',
      'It excludes memory (smṛti) and mere repetitive re-cognition of an already grasped concept, since a valid epistemic instrument must yield fresh epistemic access rather than parasitic recall.',
      'It excludes sensory perception of familiar household pots.',
      'It excludes self-awareness (svasaṃvedana) as redundant.',
    ],
    correctIndex: 1,
    correctExplanation:
      'PV *Pramāṇasiddhi* 5 states *ajñātārthaprakāśo vā*—requiring novelty (*anadhigata*) so that memory (*smṛti*, which merely reproduces a previously acquired impression without fresh contact or fresh inferential derivation) is not counted as an independent *pramāṇa*.',
    teachingTakeaway:
      'Memory preserves prior knowledge; a *pramāṇa* originates fresh non-deceptive epistemic access.',
    distractorAnalysis: {
      0: {
        trapName: 'Anti-Inference Error',
        whyTempting: 'Inference operates on generalities.',
        refutation: 'Inference reveals a *previously uncomprehended* conclusion (fire on the unseen hill), satisfying novelty!',
      },
      2: {
        trapName: 'Momentariness Oversight Trap',
        whyTempting: 'Wait—isn’t a household pot already seen yesterday?',
        refutation: 'Because every pot-moment is *kṣaṇika* (brand new every millisecond), seeing the pot at t2 grasps an *unprecedented* momentary *svalakṣaṇa*!',
      },
      3: {
        trapName: 'Anti-Svasaṃvedana Error',
        whyTempting: 'None.',
        refutation: '*Svasaṃvedana* illuminates each brand-new cognitive moment simultaneously as it arises.',
      },
    },
  },
  {
    id: 'pram-q055',
    number: 55,
    tier: 'Expert',
    subfield: 'two-pramana-dualism',
    topic: 'Atyantaparokṣa & Āgamāśritānumāna',
    sourceAnchor: 'Dharmakīrti, PV Svārthānumāna 213–218 & Pramāṇasiddhi',
    stem: 'How does Dharmakīrti justify relying on Buddhist scripture for "radically inaccessible" (atyantaparokṣa) karmic details without violating his rejection of śabda as an independent pramāṇa?',
    options: [
      'He admits a special exception where śabda becomes an independent third pramāṇa strictly for Vinaya rules.',
      'He argues for scripture-based inference (āgamāśritānumāna): once the Buddha’s central teachings (Four Noble Truths, non-self) pass independent perceptual and inferential scrutiny without contradiction, we validly infer his trustworthiness on subtle, otherwise inaccessible matters.',
      'He claims all karmic details are directly visible to ordinary human eyesight.',
      'He rejects every non-empirical Buddhist scripture as unauthentic.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In PV *Svārthānumāna* 213–218, Dharmakīrti distinguishes *pratyakṣa*-testable claims, *anumāna*-testable claims, and *atyantaparokṣa* claims (e.g. exact karmic maturation details). Trusting scripture on the third category is *āgamāśritānumāna*—still *inference*, grounded in checking the speaker’s empirical track record and internal consistency (*saṃvāda*).',
    teachingTakeaway:
      'Scriptural trust for Dharmakīrti is *earned* by passing independent rational audits on testable truths first.',
    distractorAnalysis: {
      0: {
        trapName: 'Third-Pramāṇa Slip',
        whyTempting: 'Tibetan scholastics sometimes refer colloquially to *lung tshad ma*.',
        refutation: 'In Dharmakīrti, scriptural reliance remains formally *āgamāśritānumāna*—a subtype of inference, never a third pramāṇa.',
      },
      2: {
        trapName: 'Ordinary-Perception Overclaim',
        whyTempting: 'None.',
        refutation: '*Atyantaparokṣa* literally means utterly beyond ordinary perception and ordinary inference.',
      },
      3: {
        trapName: 'Secular-Modernist Projection',
        whyTempting: 'Projects modern secular rejection of karma onto Dharmakīrti.',
        refutation: 'Dharmakīrti vigorously defends rebirth and karmic soteriology.',
      },
    },
  },
  {
    id: 'pram-q056',
    number: 56,
    tier: 'Basic',
    subfield: 'two-pramana-dualism',
    topic: 'Dignāga on Indriya (Sense Organ) vs. Cognition',
    sourceAnchor: 'Dignāga, Pramāṇasamuccaya 1.4 & Vṛtti',
    stem: 'In Pramāṇasamuccaya 1.4, why does Dignāga name sensory perception after the sense organ (e.g., "visual perception") rather than after its object ("color perception")?',
    options: [
      'Because the sense organ is the *uncommon, specific causal condition* (asādhāraṇa-hetu) differentiating visual perception from auditory perception, even though the object and mental factors are shared across moments.',
      'Because physical eyeballs are conscious substances that think conceptually.',
      'Because external color-objects do not act as causes at all in Sautrāntika.',
      'Because Sanskrit grammar forbids naming cognitions after colors.',
    ],
    correctIndex: 0,
    correctExplanation:
      'PS 1.4 explains *asādhāraṇahetutvād akṣais tad vyapadiśyate*: just as a drum-sound or barley-sprout is named after its distinctive specific cause (*asādhāraṇa-hetu*), perception is named *akṣa*-dependent (*pratyakṣa*) after the sense faculty (*indriya*) because colors can also be objects of *mānasa* or memory, whereas the eye-organ uniquely specifies eye-cognition.',
    teachingTakeaway:
      'Even in Sanskrit etymology (*prati + akṣa*), naming after the sense organ marks its *specific* causal role (*asādhāraṇa-hetu*).',
    distractorAnalysis: {
      1: {
        trapName: 'Conscious-Organ Fallacy',
        whyTempting: 'Nyāya treats the organ as an instrument.',
        refutation: 'Dignāga denies sense organs are conscious.',
      },
      2: {
        trapName: 'Causeless-Object Trap',
        whyTempting: 'Confuses Sautrāntika with strict Yogācāra.',
        refutation: 'In PS 1.4, *viṣaya* (object) is still treated as a *sādhāraṇa* (shared) cause alongside *samanantara-pratyaya*.',
      },
      3: {
        trapName: 'Grammatical Fabrication',
        whyTempting: 'None.',
        refutation: 'Sanskrit easily forms compounds like *rūpa-jñāna*.',
      },
    },
  },
  {
    id: 'pram-q057',
    number: 57,
    tier: 'Intermediate',
    subfield: 'svalaksana-samanyalaksana',
    topic: 'Proper Names as Conceptual Kalpanā',
    sourceAnchor: 'Dignāga, Pramāṇasamuccaya 1.3d & Vṛtti',
    stem: 'Why does Dignāga classify even an arbitrary proper name like "Dittha" (or "Devadatta") as conceptual construction (kalpanā) in Pramāṇasamuccaya 1.3d?',
    options: [
      'Because "Dittha" is actually a secret universal shared by all cows.',
      'Because applying a stable name binds a continuous stream of distinct momentary svalakṣaṇas across time into a single repeatable linguistic referent, going beyond raw sensory immediacy.',
      'Because proper names only exist in Tibetan translations.',
      'Because proper names cannot be spoken without Vedic rituals.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In PS 1.3d, *nāmayojanā* ("association with a proper name" like *Dittha*) is the very first example of *kalpanā*. Even a proper name designates an enduring constructed unity synthesized over countless momentary *svalakṣaṇas* and fit for repeated speech.',
    teachingTakeaway:
      'In Buddhist epistemology, naming *anything*—even a single person—already freezes flux into conceptual continuity.',
    distractorAnalysis: {
      0: {
        trapName: 'Genus Confusion',
        whyTempting: 'Mixes *nāman* (proper name) with *jāti* (genus).',
        refutation: 'PS 1.3d distinguishes *nāman* ("Dittha") separately from *jāti* ("cow").',
      },
      2: {
        trapName: 'Linguistic Absurdity',
        whyTempting: 'None.',
        refutation: '*Dittha* is a classic Sanskrit grammarians’ example.',
      },
      3: {
        trapName: 'Ritualistic Distractor',
        whyTempting: 'None.',
        refutation: 'Unrelated to Vedic ritual.',
      },
    },
  },
  {
    id: 'pram-q058',
    number: 58,
    tier: 'Advanced',
    subfield: 'svalaksana-samanyalaksana',
    topic: 'Ineffability of Svalakṣaṇa',
    sourceAnchor: 'Dharmakīrti, Pramāṇavārttika Pratyakṣa 123–145 & NB 1.12–16',
    stem: 'Why is a svalakṣaṇa fundamentally ineffable (anabhilāpya) in Dignāga–Dharmakīrti epistemology?',
    options: [
      'Because words can only operate through repeatable conventions (saṃketa) tied to exclusion-classes (sāmānyalakṣaṇa), whereas a momentary svalakṣaṇa vanishes immediately and has never been previously paired with a linguistic convention.',
      'Because Sanskrit lacks enough adjectives to describe rare colors.',
      'Because svalakṣaṇas exist only in deep dreamless sleep.',
      'Because speaking aloud destroys all physical particulars.',
    ],
    correctIndex: 0,
    correctExplanation:
      'To use a word meaningfully, a speaker must learn its convention (*saṃketa*) on one occasion and apply it on another. Since a *svalakṣaṇa* is unrepeatable and perishes in one instant, no word-convention can ever lock onto it directly—words always grasp *sāmānyalakṣaṇas* instead.',
    teachingTakeaway:
      'Convention requires repeatability; *svalakṣaṇas* never repeat—therefore language never touches the raw particular directly.',
    distractorAnalysis: {
      1: {
        trapName: 'Vocabulary-Deficit Misreading',
        whyTempting: 'Sounds modestly poetic.',
        refutation: 'The barrier is structural and ontological (*kṣaṇikatva*), not vocabulary size.',
      },
      2: {
        trapName: 'Suṣupti Confusion',
        whyTempting: 'None.',
        refutation: 'Every waking sensory flash grasps *svalakṣaṇas*.',
      },
      3: {
        trapName: 'Acoustic-Destruction Absurdity',
        whyTempting: 'None.',
        refutation: 'Speech does not physically annihilate particulars.',
      },
    },
  },
  {
    id: 'pram-q059',
    number: 59,
    tier: 'Expert',
    subfield: 'svalaksana-samanyalaksana',
    topic: 'Sāmānyalakṣaṇa in Abhidharma vs. Dignāga–Dharmakīrti',
    sourceAnchor: 'Dharmakīrti, NB 1.16–17 vs. Abhidharmakośa 6.14',
    stem: 'What critical shift in meaning separates "sāmānyalakṣaṇa" in earlier Abhidharma treatises (e.g., Abhidharmakośa) from "sāmānyalakṣaṇa" in Dignāga and Dharmakīrti?',
    options: [
      'In Abhidharma, sāmānyalakṣaṇa meant universal real marks shared by all conditioned dharmas (impermanence, suffering, non-self); in Dignāga–Dharmakīrti, it denotes a mind-constructed conceptual universal devoid of causal efficacy.',
      'In Abhidharma, it meant illusory mental concepts; in Dharmakīrti, it means eternal Platonic substances.',
      'Both traditions define sāmānyalakṣaṇa strictly as Vedic injunctions.',
      'Dharmakīrti abolishes the term completely and never uses sāmānyalakṣaṇa.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Abhidharma (*Kośa* 6.14), *sāmānyalakṣaṇa* refers to general dharma characteristics (*anityatā*, *duḥkhatā*, *anātmatā*) contemplated in *smṛtyupasthāna*. Dignāga and Dharmakīrti repurpose the term into a nominalist-epistemological category: *constructed* conceptual generalities (*vikalpa*-objects) contrasted against real *svalakṣaṇas*.',
    teachingTakeaway:
      'Always disambiguate Abhidharma *sāmānyalakṣaṇa* (shared marks like impermanence) from Pramāṇa *sāmānyalakṣaṇa* (conceptual universal).',
    distractorAnalysis: {
      1: {
        trapName: 'Historical Reversal Trap',
        whyTempting: 'Flips the two meanings neatly.',
        refutation: 'Dharmakīrti is strictly nominalist—never a Platonist.',
      },
      2: {
        trapName: 'Vedic Mix-Up',
        whyTempting: 'None.',
        refutation: 'Neither school equates it with Vedic injunctions.',
      },
      3: {
        trapName: 'Terminological Erasure Myth',
        whyTempting: 'None.',
        refutation: 'NB 1.16–17 explicitly defines *sāmānyalakṣaṇa* as inference’s object.',
      },
    },
  },
  {
    id: 'pram-q060',
    number: 60,
    tier: 'Intermediate',
    subfield: 'svalaksana-samanyalaksana',
    topic: 'Why Dharmakīrti Excludes Savikalpaka Pratyakṣa',
    sourceAnchor: 'Dharmakīrti, PV Pratyakṣa 123–145; Nyāyamañjarī debate',
    stem: 'Nyāya epistemologists recognize two stages of perception: indeterminate (nirvikalpaka) and determinate conceptual perception (savikalpaka, e.g., "I see a cow"). How does Dharmakīrti prove "savikalpaka pratyakṣa" is impossible?',
    options: [
      'Conceptualizing "cow" requires recalling a past linguistic convention (saṃketa) learned earlier; since memory-synthesis cannot be produced by present sense-object contact, determinate recognition belongs to thought (vikalpa), not sensory perception.',
      'Because cows cannot be perceived visually, only aurally.',
      'Because Nyāya refuses to accept any non-conceptual perception at all.',
      'Because determinate perception violates Sanskrit verb conjugation.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Dharmakīrti asks: if sensory contact alone produced "this is a cow," then someone who has never learned the word "cow" would immediately cognize "cow" upon opening their eyes! Because identifying "cow" requires retrieving past linguistic memory (*smṛti / saṃketa*), it interrupts bare sense-immediacy and belongs to *kalpanā*.',
    teachingTakeaway:
      'The newborn/stranger test: if naming a cow required only eyes + cow, a stranger who doesn’t speak the language would instantly hear the word "cow" from their eyeballs!',
    distractorAnalysis: {
      1: {
        trapName: 'Sensory Absurdity',
        whyTempting: 'None.',
        refutation: 'Cows are obviously visible *svalakṣaṇas* visually.',
      },
      2: {
        trapName: 'Nyāya-Position Distortion',
        whyTempting: 'Late Navya-Nyāya keeps *nirvikalpaka* too.',
        refutation: 'Nyāya accepts *both* *nirvikalpaka* and *savikalpaka* perception; Dharmakīrti rejects only the second.',
      },
      3: {
        trapName: 'Grammatical Irrelevance',
        whyTempting: 'None.',
        refutation: 'The argument turns on *saṃketa* memory-retrieval, not grammar.',
      },
    },
  },
  {
    id: 'pram-q061',
    number: 61,
    tier: 'Advanced',
    subfield: 'svalaksana-samanyalaksana',
    topic: 'Mānasapratyakṣa Continuity Puzzle',
    sourceAnchor: 'Dharmakīrti, Nyāyabindu 1.9; Dharmottara, Nyāyabinduṭīkā 1.9',
    stem: 'Why did later Buddhist commentators (like Dharmottara) struggle to explain Dharmakīrti’s definition of mānasapratyakṣa ("arising immediately from sensory perception as its equal-immediate condition, grasping the second moment of the object")?',
    options: [
      'Because if the eye continues perceiving the second moment of the object simultaneously, *mānasapratyakṣa* risks looking redundant or contradicting the rule that two cognitions of the same type don’t co-occur—leading Dharmottara to restrict it to a transitional instant between sense-moments or post-sensory closure.',
      'Because *mānasapratyakṣa* actually accepts eternal Ātman.',
      'Because Dharmakīrti forgot to mention *mānasapratyakṣa* in *Nyāyabindu*.',
      'Because *mānasapratyakṣa* is explicitly defined as verbal syllogistic reasoning.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Dharmottara notes a genuine doctrinal puzzle in NB 1.9: if *indriyapratyakṣa* continues running at t2 while *mānasapratyakṣa* also grasps t2, why isn’t *mānasapratyakṣa* blocked or blind? Commentators explain it either operates when sensory contact halts or acts as the non-conceptual mental link enabling subsequent conceptualization (*vikalpa*) to fire.',
    teachingTakeaway:
      'Knowing *mānasapratyakṣa*’s subtle exegetical puzzle shows mastery of commentarial *Pramāṇa* literature!',
    distractorAnalysis: {
      1: {
        trapName: 'Ātman Intrusion',
        whyTempting: 'None.',
        refutation: '*Mānasapratyakṣa* is strictly momentary and selfless.',
      },
      2: {
        trapName: 'Textual Omission Myth',
        whyTempting: 'None.',
        refutation: 'NB 1.9 explicitly defines *mānasapratyakṣa*.',
      },
      3: {
        trapName: 'Inferential Collapse',
        whyTempting: 'Confuses mental perception with conceptual thought.',
        refutation: '*Mānasapratyakṣa* is strictly *kalpanāpoḍha* (non-conceptual).',
      },
    },
  },
  {
    id: 'pram-q062',
    number: 62,
    tier: 'Intermediate',
    subfield: 'apoha-semantics',
    topic: 'Ontological Non-Existence of Abhāva in Apoha',
    sourceAnchor: 'Dharmakīrti, PV Svārthānumāna 163–185; Śāntarakṣita, TS',
    stem: 'Kumārila objects that if "cow" means "absence/exclusion of non-cow," then Buddhists are accidentally reifying an eternal negative entity (abhāva). How does Dharmakīrti counter this?',
    options: [
      'By insisting that exclusion (apoha) is not a real metaphysical entity floating in space—ontologically there are only unique positive particulars (svalakṣaṇa), and "exclusion" simply describes how conceptual thought and words classify those particulars pragmatically.',
      'By conceding that *abhāva* is an eternal seventh category alongside Vaiśeṣika *dravyas*.',
      'By claiming non-cows literally vanish from the universe whenever someone says "cow."',
      'By agreeing that *apoha* only works inside Vedic fire sacrifices.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Kumārila treated *apoha* as if it were a real ontological absence (*abhāva-vastu*). Dharmakīrti clarifies that *apoha* has ZERO independent ontological status: outside the mind, only positive momentary particulars exist; inside conceptual thought, "exclusion" is merely a functional differentiation (*vyāvṛtti*) rooted in shared causal effects.',
    teachingTakeaway:
      'Do not reify exclusion into a weird negative substance: *apoha* is a semantic *function*, not a negative *thing*.',
    distractorAnalysis: {
      1: {
        trapName: 'Navya-Nyāya Abhāva Category Trap',
        whyTempting: 'Later Nyāya–Vaiśeṣika added *abhāva* as a 7th real category (*padārtha*).',
        refutation: 'Buddhists strictly reject *abhāva* as an independent ontological category.',
      },
      2: {
        trapName: 'Magical Literalism',
        whyTempting: 'None.',
        refutation: 'Words do not annihilate external non-cows.',
      },
      3: {
        trapName: 'Mīmāṃsā Ritual Projection',
        whyTempting: 'None.',
        refutation: 'Buddhists reject Vedic ritualism.',
      },
    },
  },
  {
    id: 'pram-q063',
    number: 63,
    tier: 'Advanced',
    subfield: 'apoha-semantics',
    topic: 'Double Negation & Word-Domain Problem in Early Apoha',
    sourceAnchor: 'Kumārila, Ślokavārttika Apohavāda 14–40; Uddyotakara, Nyāyavārttika 2.2.65',
    stem: 'Why did Kumārila and Uddyotakara argue that if "cow" means "exclusion of non-cow" and "horse" means "exclusion of non-horse," then "cow" and "horse" would collapse into indistinguishable exclusions?',
    options: [
      'Because if *apoha* were a bare universal absence (*abhāva*), the absence-of-non-cow in a cow and the absence-of-non-horse in a horse would share no positive differentiating essence to keep "exclusion of non-cow" distinct from "exclusion of non-horse" (or "not non-cow" would turn every non-horse into a cow!).',
      'Because cows and horses belong to the exact same biological species.',
      'Because Sanskrit grammar forbids negative prefixes (*a-/nañ*) before animal nouns.',
      'Because Dignāga denied that horses exist at all.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Uddyotakara and Kumārila pressed: if exclusions lack positive anchors, how does "excluding non-cow" differ from "excluding non-horse," and why doesn’t a word just negate *everything* equally? Dharmakīrti, Śāntarakṣita, and Ratnakīrti answered that exclusions are grounded in distinct *positive* phenomenal forms (*buddhyākāra*) caused by distinct causal capacities (*ekārthakriyā*)!',
    teachingTakeaway:
      'Bare set-complement without positive phenomenal grounding runs into symmetry traps—forcing the Dharmakīrti–Ratnakīrti positive-image synthesis.',
    distractorAnalysis: {
      1: {
        trapName: 'Biological Fabrication',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
      2: {
        trapName: 'Grammatical Fabrication',
        whyTempting: 'None.',
        refutation: '*A-gauḥ* ("non-cow") is standard Sanskrit *nañ-tatpuruṣa* compounding.',
      },
      3: {
        trapName: 'Equine Denial Absurdity',
        whyTempting: 'None.',
        refutation: 'Dignāga uses cows and horses constantly as standard distinct examples.',
      },
    },
  },
  {
    id: 'pram-q064',
    number: 64,
    tier: 'Expert',
    subfield: 'apoha-semantics',
    topic: 'Uddyotakara & Vācaspati vs. Apoha on Imperatives',
    sourceAnchor: 'Ratnakīrti, Apohasiddhi; Vācaspati Miśra, NVTT',
    stem: 'When realists ask "If the word ‘cow’ signifies an exclusion, how can a master’s command ‘Bring the cow!’ motivate a servant to fetch a positive living animal rather than a bare negation?", how does Ratnakīrti respond in Apohasiddhi?',
    options: [
      'He argues that the word evokes a positive mental cow-image qualified by exclusion (anyāpohaviśiṣṭo vidhiḥ), which by pragmatic projection (adhyavasāya) motivates the servant to act toward a real causal cow-particular.',
      'He concedes that servants actually bring a painted picture of a negation.',
      'He replies that commands only work when accompanied by pointing without words.',
      'He accepts that eternal *gotva* inheres in the cow after all.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In *Apohasiddhi*, Ratnakīrti seamlessly marries *anyāpohaviśiṣṭo vidhiḥ* with Dharmottara’s *adhyavasāya*: the command evokes a positive cow-appearance inherently contrasted with non-cows, and through *adhyavasāya* (pragmatic determination) the servant acts on a real *svalakṣaṇa* capable of milk/hauling!',
    teachingTakeaway:
      'Positive mental image + exclusion-boundary + *adhyavasāya* = seamless real-world action without real universals.',
    distractorAnalysis: {
      1: {
        trapName: 'Literalist Absurdity',
        whyTempting: 'None.',
        refutation: 'Ratnakīrti defends everyday linguistic efficacy.',
      },
      2: {
        trapName: 'Ostension-Only Retreat',
        whyTempting: 'Pointing handles *svalakṣaṇas* better.',
        refutation: 'Verbal commands clearly work without ostensive pointing.',
      },
      3: {
        trapName: 'Realist Surrender Trap',
        whyTempting: 'Vācaspati’s exact view.',
        refutation: 'Ratnakīrti refutes Vācaspati’s *jāti* relentlessly.',
      },
    },
  },
  {
    id: 'pram-q065',
    number: 65,
    tier: 'Basic',
    subfield: 'trairupya-hetucakra',
    topic: 'Cell 4 Viruddha Example in Hetucakra',
    sourceAnchor: 'Dignāga, Hetucakraḍamaru Cell 4',
    stem: 'In Dignāga’s Hetucakraḍamaru, why does the inference "Sound is permanent because it is produced (kṛtaka)" fall into Cell 4 as a contradictory reason (viruddha)?',
    options: [
      'Because being produced occurs in ZERO permanent things (0 sapakṣa) and in ALL impermanent things (all vipakṣa), proving the exact opposite of the thesis.',
      'Because sound is not produced at all (pakṣadharmatā fails).',
      'Because being produced occurs in all permanent things like eternal space.',
      'Because produced things exist only in the future.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Cell 4, *kṛtakatva* ("being produced") is present in *sound* (*pakṣadharmatā* holds), yet present in ZERO permanent things (*sapakṣa*) and ALL impermanent things (*vipakṣa*). Thus the reason proves sound is *impermanent*—directly contradicting the proponent’s thesis!',
    teachingTakeaway:
      'Cell 4 (*kṛtaka* → permanent) is the mirror-image inversion of Cell 2 (*kṛtaka* → impermanent).',
    distractorAnalysis: {
      1: {
        trapName: 'Asiddha Confusion',
        whyTempting: 'Wait—Mīmāṃsā claims sound is eternal/unproduced!',
        refutation: 'Dignāga places "produced → permanent" in Cell 4 specifically assuming *pakṣadharmatā* holds (in *Hetucakra*, all 9 cells presuppose Condition 1).',
      },
      2: {
        trapName: 'Sapakṣa Inversion',
        whyTempting: 'Reverses Cell 2.',
        refutation: 'Space is eternal and *unproduced*.',
      },
      3: {
        trapName: 'Temporal Distortion',
        whyTempting: 'None.',
        refutation: 'Irrelevant to *Hetucakra* distribution.',
      },
    },
  },
  {
    id: 'pram-q066',
    number: 66,
    tier: 'Intermediate',
    subfield: 'trairupya-hetucakra',
    topic: 'Cell 8 Valid Inference in Hetucakra',
    sourceAnchor: 'Dignāga, Hetucakraḍamaru Cell 8',
    stem: 'Why is Cell 8 ("Sound is impermanent because it is born of human effort [prayatnānantarīyaka]") completely VALID in Dignāga’s Hetucakra even though lightning is impermanent without being born of human effort?',
    options: [
      'Because trairūpya requires the reason to be present in at least some sapakṣa (pots are effort-born and impermanent) and absent from ALL vipakṣa (no permanent entity is effort-born)—it does NOT require the reason to cover every sapakṣa!',
      'Because lightning is actually permanent in Buddhist logic.',
      'Because Dignāga mistakenly thought lightning is produced by human effort.',
      'Because Cell 8 waives the third condition (vyatireka) entirely.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Trairūpya asserts H → S, not S → H! Because effort-bornness appears in *some* impermanent things (pots = *sapakṣa*) and *zero* permanent things (space = *vipakṣa*), Condition 2 (≥1 *sapakṣa*) and Condition 3 (0 *vipakṣa*) are both fully satisfied!',
    teachingTakeaway:
      'Lightning is the classic reminder that *H* can be a *proper subset* of *S* (*sapakṣaikadeśavṛtti*) and still yield 100% valid inference.',
    distractorAnalysis: {
      1: {
        trapName: 'Metaphysical Absurdity',
        whyTempting: 'None.',
        refutation: 'Lightning is the textbook Buddhist icon of fleeting impermanence.',
      },
      2: {
        trapName: 'Empirical Ignorance Attribution',
        whyTempting: 'None.',
        refutation: 'Dignāga deliberately chose effort-bornness *precisely* because lightning is non-effort-born!',
      },
      3: {
        trapName: 'Vyatireka-Waiver Trap',
        whyTempting: 'None.',
        refutation: 'Cell 8 strictly satisfies *vyatireka* (zero presence in *vipakṣa*).',
      },
    },
  },
  {
    id: 'pram-q067',
    number: 67,
    tier: 'Advanced',
    subfield: 'trairupya-hetucakra',
    topic: 'Cell 3 Inconclusive Example in Hetucakra',
    sourceAnchor: 'Dignāga, Hetucakraḍamaru Cell 3',
    stem: 'In Dignāga’s Hetucakraḍamaru, Cell 3 tests "Sound is effort-born (prayatnānantarīyaka) because it is impermanent (anitya)." Why is this argument invalid?',
    options: [
      'While impermanence is present in ALL effort-born things (all sapakṣa, e.g., pots), impermanence ALSO appears in SOME non-effort-born things (some vipakṣa, e.g., lightning, though absent in space), violating complete vipakṣa exclusion.',
      'Because impermanence is absent from all pots.',
      'Because sound is permanent and never impermanent.',
      'Because effort-born things are permanent.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Cell 3 reverses the valid Cell 8 syllogism! Every effort-born pot is impermanent (All *sapakṣa*), yet among non-effort-born things (*vipakṣa*), space is permanent while lightning is impermanent—so impermanence leaks into *some vipakṣa*, failing Condition 3!',
    teachingTakeaway:
      'Reversing a valid asymmetrical Cell 8 inference ("effort-born → impermanent") lands immediately in invalid Cell 3 ("impermanent → effort-born")!',
    distractorAnalysis: {
      1: {
        trapName: 'Sapakṣa Error',
        whyTempting: 'None.',
        refutation: 'All effort-born things are indeed impermanent.',
      },
      2: {
        trapName: 'Mīmāṃsā Premise Swap',
        whyTempting: 'Mīmāṃsā holds sound is eternal.',
        refutation: 'Even if true, Cell 3’s formal failure is *vipakṣa* leakage via lightning.',
      },
      3: {
        trapName: 'Semantic Inversion',
        whyTempting: 'None.',
        refutation: 'Effort-born things are classically impermanent.',
      },
    },
  },
  {
    id: 'pram-q068',
    number: 68,
    tier: 'Advanced',
    subfield: 'trairupya-hetucakra',
    topic: 'Dharmakīrti’s Restrictive "Eva" Placement in Trairūpya',
    sourceAnchor: 'Dharmakīrti, Nyāyabindu 2.5–7; PV Svārthānumāna 1',
    stem: 'In Nyāyabindu 2.5–7, why does Dharmakīrti carefully place the Sanskrit emphatic particle "eva" ("only") on Condition 2 (*sapakṣa eva sattvam*) AND Condition 3 (*asapakṣe cāsattvam eva*), rather than writing "in all sapakṣas"?',
    options: [
      'To stipulate that the reason occurs *only* in sapakṣas (excluding vipakṣa) and is *strictly* absent in vipakṣa—preserving validity for Cell 8 reasons that occur in only some sapakṣas while ruling out both asādhāraṇa (if absent everywhere) and sādhāraṇa (if leaking into vipakṣa).',
      'To require that every valid reason must occur in 100% of all sapakṣas without exception.',
      'To restrict inference solely to monks in monasteries.',
      'To remove pakṣadharmatā from trairūpya.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Notice Dharmakīrti’s surgical Sanskrit: *anumeye sattvam eva* (present in the subject—not merely postulated), *sapakṣa eva sattvam* (present *only* in homologues, i.e. not outside them, while still allowing partial coverage of *sapakṣa*), and *asapakṣe cāsattvam eva* (strictly non-existent in heterologues).',
    teachingTakeaway:
      'In Indian logic, shifting where *eva* ("only") attaches changes the entire logical quantifier!',
    distractorAnalysis: {
      1: {
        trapName: 'Misplaced-Eva Trap',
        whyTempting: 'That would be *sarva-sapakṣe sattvam eva*, a fatal misreading.',
        refutation: 'If it meant "in all sapakṣas," Cell 8 ("effort-born → impermanent") would falsely fail!',
      },
      2: {
        trapName: 'Sociological Fabrication',
        whyTempting: 'None.',
        refutation: 'Logic applies universally.',
      },
      3: {
        trapName: 'Condition-1 Deletion Trap',
        whyTempting: 'None.',
        refutation: 'Condition 1 (*anumeye sattvam eva*) is the very first item in NB 2.5.',
      },
    },
  },
  {
    id: 'pram-q069',
    number: 69,
    tier: 'Expert',
    subfield: 'trairupya-hetucakra',
    topic: 'Dharmakīrti Eliminating Viruddhāvyabhicārin',
    sourceAnchor: 'Dharmakīrti, Nyāyabindu 3.109–111 vs. Dignāga, Nyāyamukha',
    stem: 'Dignāga recognized a fourth inconclusive fallacy called viruddhāvyabhicārin ("antinomic counter-balanced reasons"—two apparently sound trairūpya arguments proving opposite conclusions). Why did Dharmakīrti boldly reject it in Nyāyabindu 3?',
    options: [
      'Because once inference is grounded in real natural ties (tādātmya and tadutpatti), two genuinely valid reasons can NEVER prove contradictory properties of one real thing—any apparent deadlock means at least one reason relies on faulty scripture or lacks svabhāvapratibandha.',
      'Because Dharmakīrti embraced dialetheic true contradictions.',
      'Because Dignāga never wrote anything about fallacies.',
      'Because Dharmakīrti accepted all contradictory arguments as valid.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Dignāga’s *viruddhāvyabhicārin* occurred when Vaiśeṣikas argued "sound is non-eternal (produced)" while Mīmāṃsakas argued "sound is eternal (audible/non-corporeal?)" or cited conflicting scriptural/observational marks. Dharmakīrti proved that real *svabhāvapratibandha* cannot contradict itself—so antinomy occurs only with defective *āgama* or false empirical premises.',
    teachingTakeaway:
      'Causal-essential realism (*svabhāvapratibandha*) eliminates logical antinomies: reality cannot host two true *vyāptis* proving P and ¬P.',
    distractorAnalysis: {
      1: {
        trapName: 'Dialetheism Retrojection',
        whyTempting: 'Modern paraconsistent readings of Madhyamaka exist.',
        refutation: 'Dharmakīrti strictly upholds the law of non-contradiction.',
      },
      2: {
        trapName: 'Historical Erasure Trap',
        whyTempting: 'None.',
        refutation: 'Dignāga classified *hetvābhāsas* in *Nyāyamukha* and *PS* 3.',
      },
      3: {
        trapName: 'Anything-Goes Caricature',
        whyTempting: 'None.',
        refutation: 'Dharmakīrti tightens rather than loosens fallacy detection.',
      },
    },
  },
  {
    id: 'pram-q070',
    number: 70,
    tier: 'Intermediate',
    subfield: 'trairupya-hetucakra',
    topic: 'Sub-Types of Asiddha (Unestablished Reason)',
    sourceAnchor: 'Dharmakīrti, Nyāyabindu 3.55–68',
    stem: 'If a Buddhist argues to a Vaiśeṣika opponent: "Pleasure and pain are unconscious because they are perishable," which specific sub-type of asiddha fallacy does Dharmakīrti say occurs?',
    options: [
      'Anyatarāsiddha ("unestablished for one of the two debaters"), because the Vaiśeṣika accepts pleasure’s perishability while a Sāṃkhya opponent denies it—or vice versa: in debate with Sāṃkhya, "being born/perishable" is anyatarāsiddha!',
      'Āśrayāsiddha, because neither debater believes pleasure exists.',
      'Viruddha, because perishability proves consciousness.',
      'Cell 5 asādhāraṇa, because only pleasure is perishable.',
    ],
    correctIndex: 0,
    correctExplanation:
      'NB 3.55–68 classifies *asiddha* into *ubhayāsiddha* (rejected by both, e.g., "sound is impermanent because visible"), *anyatarāsiddha* (accepted by proponent, rejected by opponent—like arguing from "perishable" or "created" against Sāṃkhya *satkāryavāda*!), *sandigdhāsiddha* (doubtful, like mistaking steam for smoke), and *āśrayāsiddha* (subject itself rejected, e.g., "Ātman is pervasive because...").',
    teachingTakeaway:
      '*Ubhayāsiddha* vs. *anyatarāsiddha* vs. *sandigdhāsiddha* vs. *āśrayāsiddha* = the 4 classic *asiddha* traps in Indian debate.',
    distractorAnalysis: {
      1: {
        trapName: 'Wrong Asiddha Sub-Type',
        whyTempting: 'Both are *asiddha* varieties.',
        refutation: 'Both debaters agree pleasure exists, so the *subject* (*āśraya*) is established; the *reason* fails for one party.',
      },
      2: {
        trapName: 'Viruddha Misclassification',
        whyTempting: 'None.',
        refutation: 'Perishability does not prove consciousness.',
      },
      3: {
        trapName: 'Cell 5 Misreading',
        whyTempting: 'None.',
        refutation: 'Pots and lightning are also perishable.',
      },
    },
  },
  {
    id: 'pram-q071',
    number: 71,
    tier: 'Intermediate',
    subfield: 'dharmakirti-causal-realism',
    topic: 'Three Types of Anupalabdhi vs. Eleven Formulas',
    sourceAnchor: 'Dharmakīrti, Nyāyabindu 2.28–47',
    stem: 'In Nyāyabindu 2.28–47, Dharmakīrti lists 11 varieties of valid non-apprehension (anupalabdhi-hetu), including "there is no cold touch here because there is fire" (viruddhopalabdhi). Why do all 11 still belong under anupalabdhi?',
    options: [
      'Because in every variety—whether denying the thing directly (svabhāvānupalabdhi) or affirming an incompatible opposite like fire (viruddhopalabdhi)—the inferential work establishes the practical absence (abhāva-vyavahāra) of a perceptible object.',
      'Because Dharmakīrti wanted to surpass Kumārila’s 6 pramāṇas with 11 pramāṇas.',
      'Because fire is physically invisible and imperceptible.',
      'Because Dharmakīrti regards all 11 as invalid fallacies.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In NB 2.43–44, Dharmakīrti explicitly summarizes that the other 10 formulations (*kāryānupalabdhi*, *viruddhopalabdhi*, *kāraṇānupalabdhi*, etc.) all reduce functionally to *svabhāvānupalabdhi*—justifying practical negative discourse (*abhāva-vyavahāra*) via causal or incompatibility relations among perceptibles.',
    teachingTakeaway:
      'All 11 *anupalabdhi* formulas are variations on one theme: perceptible exclusion justifying practical "there is no X here."',
    distractorAnalysis: {
      1: {
        trapName: 'Pramāṇa-Multiplication Misreading',
        whyTempting: 'Number 11 looks large.',
        refutation: 'All 11 are sub-varieties of *anumāna*, leaving strictly 2 pramāṇas.',
      },
      2: {
        trapName: 'Physical Absurdity',
        whyTempting: 'None.',
        refutation: 'Fire is a paradigm perceptible phenomenon.',
      },
      3: {
        trapName: 'Fallacy Reversal',
        whyTempting: 'None.',
        refutation: 'They appear in Chapter 2 as valid *hetus*, not Chapter 3 *hetvābhāsas*.',
      },
    },
  },
  {
    id: 'pram-q072',
    number: 72,
    tier: 'Advanced',
    subfield: 'dharmakirti-causal-realism',
    topic: 'Upādāna-kāraṇa & Dharmakīrti’s Proof of Rebirth Against Cārvāka',
    sourceAnchor: 'Dharmakīrti, Pramāṇavārttika Pramāṇasiddhi 34–65',
    stem: 'In Pramāṇavārttika Pramāṇasiddhi, how does Dharmakīrti argue against Cārvāka physicalists that consciousness does not originate solely from bodily elements and therefore continues across birth and death?',
    options: [
      'By applying homogeneous material-cause logic (upādāna-kāraṇa): a conscious moment requires an immediately preceding conscious moment as its substantial cause (while bodily sense-organs act merely as auxiliary conditions), so a newborn’s first mind requires a prior mind and a dying mind must condition a successor.',
      'By appealing blindly to Jātaka stories without logical argument.',
      'By claiming the physical brain is an eternal, uncreated substance.',
      'By asserting consciousness exists completely outside causality.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Dharmakīrti tests Cārvāka via covariation (*anvayavyatireka*): physical body corpses lack consciousness, and bodily changes (e.g. losing a limb) don’t destroy mental flow—showing body and mind stand in mutual *sahakāri* (auxiliary) rather than *upādāna* (substantial/homogeneous) causation. A conscious moment’s *upādāna* must be a prior conscious moment, ruling out a causeless "first" or dead-end "last" mind!',
    teachingTakeaway:
      'PV *Pramāṇasiddhi* uses pure causal logic (*upādāna* vs. *sahakāri* cause) to refute both eternal *Ātman* AND materialist annihilationism!',
    distractorAnalysis: {
      1: {
        trapName: 'Scriptural Dogmatism Projection',
        whyTempting: 'Rebirth is canonical.',
        refutation: 'PV *Pramāṇasiddhi* argues strictly via *pramāṇa* against non-Buddhist Cārvākas.',
      },
      2: {
        trapName: 'Eternal-Matter Absurdity',
        whyTempting: 'None.',
        refutation: 'Nothing physical is eternal in Buddhism.',
      },
      3: {
        trapName: 'Acausal-Mind Error',
        whyTempting: 'None.',
        refutation: 'Dharmakīrti insists every momentary mind is strictly caused (*pratītyasamutpanna*).',
      },
    },
  },
  {
    id: 'pram-q073',
    number: 73,
    tier: 'Expert',
    subfield: 'dharmakirti-causal-realism',
    topic: 'Two Types of Incompatibility (Virodha) in Dharmakīrti',
    sourceAnchor: 'Dharmakīrti, Nyāyabindu 3.74–78; Pramāṇaviniścaya',
    stem: 'In Nyāyabindu 3, what are the ONLY two types of real incompatibility (virodha) Dharmakīrti recognizes between phenomena?',
    options: [
      'Mutual exclusion of non-coexistence (sahānavasthāna-virodha, like heat and cold) and essential mutual contradiction (parasparaparihārasthita-virodha, like existence and non-existence / blue and non-blue).',
      'Spatial distance and alphabetical order.',
      'Grammatical gender clash and caste incompatibility.',
      'Simultaneous causation and non-conceptual perception.',
    ],
    correctIndex: 0,
    correctExplanation:
      'NB 3.74–78 codifies two fundamental incompatibilities: (1) *sahānavasthāna-virodha* (when one fully empowered cause destroys/prevents its rival in the same locus, like fierce fire destroying coldness), and (2) *parasparaparihārasthita-virodha* (logical/definitional exclusion where affirming X immediately denies non-X, like permanent vs. impermanent).',
    teachingTakeaway:
      'Causal opposition (*fire vs. cold*) + logical contradiction (*P vs. ¬P*) = Dharmakīrti’s complete theory of *virodha*.',
    distractorAnalysis: {
      1: {
        trapName: 'Trivial Nonsense',
        whyTempting: 'None.',
        refutation: 'Unrelated to *Nyāyabindu* logic.',
      },
      2: {
        trapName: 'Grammatical/Social Distractor',
        whyTempting: 'None.',
        refutation: 'Irrelevant to *virodha* ontology.',
      },
      3: {
        trapName: 'Random Technical Pairing',
        whyTempting: 'Uses real Buddhist terms.',
        refutation: 'Not Dharmakīrti’s two types of *virodha*.',
      },
    },
  },
  {
    id: 'pram-q074',
    number: 74,
    tier: 'Intermediate',
    subfield: 'svasamvedana-idealism',
    topic: 'Apratyakṣopalambhasya Principle',
    sourceAnchor: 'Dharmakīrti, Pramāṇaviniścaya 1.54ab',
    stem: 'What does Dharmakīrti’s famous epistemic principle "apratyakṣopalambhasya nārthadṛṣṭiḥ prasidhyati" (PVin 1.54ab) assert?',
    options: [
      'If the apprehension (cognition) itself is not directly perceived via svasaṃvedana, seeing any external object can never be established.',
      'Perception of objects is impossible unless you close your eyes.',
      'Only an invisible eternal soul can perceive physical pots.',
      'Inference always precedes perception in newborns.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Dharmakīrti pairs *sahopalambhaniyama* with *apratyakṣopalambhasya nārthadṛṣṭiḥ prasidhyati*: you can only claim "I see a pot" if your *seeing* is directly manifest to itself (*svasaṃvedana*); if cognition itself remained dark/unperceived (as in Bhāṭṭa Mīmāṃsā or unreflected Nyāya *vyavasāya*), you wouldn’t even know a pot appeared!',
    teachingTakeaway:
      'No self-aware awareness → no established object-awareness.',
    distractorAnalysis: {
      1: {
        trapName: 'Physical Absurdity',
        whyTempting: 'None.',
        refutation: 'Sight obviously involves open eyes.',
      },
      2: {
        trapName: 'Ātman Intrusion',
        whyTempting: 'None.',
        refutation: 'Dharmakīrti denies eternal *Ātman*.',
      },
      3: {
        trapName: 'Order Inversion',
        whyTempting: 'None.',
        refutation: 'Perception always grounds empirical inference, never the reverse.',
      },
    },
  },
  {
    id: 'pram-q075',
    number: 75,
    tier: 'Advanced',
    subfield: 'svasamvedana-idealism',
    topic: 'Bhāṭṭa Mīmāṃsā’s Jñātatā vs. Svasaṃvedana',
    sourceAnchor: 'Kumārila, Ślokavārttika Śūnyavāda; Śāntarakṣita, TS 2012–2030',
    stem: 'How does Bhāṭṭa Mīmāṃsā explain our knowledge that we just saw a pot—and how does Śāntarakṣita refute it in Tattvasaṃgraha?',
    options: [
      'Bhāṭṭas claim seeing produces an observable property of "knownness" (jñātatā) on the pot, from which we infer we saw it; Śāntarakṣita counters that "knownness" is simply cognition’s own phenomenal manifestation (svasaṃvedana), and an unperceived mental act cannot be inferred from an external object.',
      'Bhāṭṭas agree completely with Dharmakīrti on svasaṃvedana.',
      'Bhāṭṭas hold that only dreams produce *jñātatā*.',
      'Śāntarakṣita adopts Bhāṭṭa *jñātatā* as his ultimate Madhyamaka truth.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Kumārila’s Bhāṭṭa school famously proposed *jñātatā* ("cognizedness" born on the pot, from which cognition is inferred via *arthāpatti*). Śāntarakṣita (TS 2012ff.) demolishes this: what makes a pot "known" *is* its luminous appearance inside awareness—if awareness weren’t directly self-manifest, no mysterious glue called *jñātatā* on an inert clay pot could ever alert you!',
    teachingTakeaway:
      'Putting "knownness" (*jñātatā*) out on the clay pot just dodges the question: *how* do you know the pot’s knownness without self-luminous awareness?',
    distractorAnalysis: {
      1: {
        trapName: 'Fake Consensus',
        whyTempting: 'None.',
        refutation: 'Kumārila rejects *svasaṃvedana*.',
      },
      2: {
        trapName: 'Dream-Only Restriction',
        whyTempting: 'None.',
        refutation: '*Jñātatā* is proposed for ordinary waking perception.',
      },
      3: {
        trapName: 'Madhyamaka Conflation',
        whyTempting: 'None.',
        refutation: 'Śāntarakṣita refutes *jñātatā* and accepts *svasaṃvedana* conventionally.',
      },
    },
  },
  {
    id: 'pram-q076',
    number: 76,
    tier: 'Intermediate',
    subfield: 'apoha-semantics',
    topic: 'Vikalpa Image as Ontologically Unreal Yet Semantically Central',
    sourceAnchor: 'Dharmakīrti, PV Svārthānumāna 57–75; Jinendrabuddhi, PSṬ',
    stem: 'In Dharmakīrti’s theory of language, what is the ontological status of the shared mental image (buddhyākāra) evoked by a general word like "pot"?',
    options: [
      'As an inner cognitive event occurring in a mindstream at that moment, it is causally real as a mental episode (svalakṣaṇa-of-cognition), yet *insofar as it pretends to represent an external shared essence across pots*, it is a fabricated universal (sāmānyalakṣaṇa).',
      'It is an eternal physical substance floating outside all minds.',
      'It does not exist even inside consciousness.',
      'It is identical to the clay atoms inside a real pot.',
    ],
    correctIndex: 0,
    correctExplanation:
      'This is one of Dharmakīrti’s subtlest distinctions (PV *Svārthānumāna*): every mental event *qua* event is a momentary real *svalakṣaṇa* self-cognized by *svasaṃvedana*, whereas its *representational content* ("universal potness") is a *sāmānyalakṣaṇa* construct lacking external reality!',
    teachingTakeaway:
      'Separate the *mental vehicle* (real momentary thought-event) from its *intentional universal content* (conceptual construct).',
    distractorAnalysis: {
      1: {
        trapName: 'Platonic Realism Trap',
        whyTempting: 'None.',
        refutation: 'Buddhists reject eternal external universals.',
      },
      2: {
        trapName: 'Phenomenal Denial Trap',
        whyTempting: 'Early misreadings of *apoha* denied positive images.',
        refutation: 'Dharmakīrti affirms *buddhyākāra* occurs phenomenally in thought.',
      },
      3: {
        trapName: 'Atomistic Reduction',
        whyTempting: 'None.',
        refutation: 'Mental representations are conscious, not clay atoms.',
      },
    },
  },
  {
    id: 'pram-q077',
    number: 77,
    tier: 'Basic',
    subfield: 'trairupya-hetucakra',
    topic: 'Definition of Pakṣa (Subject of Inference)',
    sourceAnchor: 'Dharmakīrti, Nyāyabindu 3.36–53; Dignāga, PS 3',
    stem: 'In Buddhist formal logic, what four conditions must a proper thesis/subject-assertion (pakṣa) satisfy to enter public debate?',
    options: [
      'It must be intended as something to be proved (sādhya-iṣṭa), literally asserted by the proponent (svayam), not already established, and not contradicted (anirākṛta) by perception, inference, consensus, or one’s own doctrine.',
      'It must be a verse from the Vedas.',
      'It must already be proven true by direct perception before the debate begins.',
      'It must contradict every perceptual fact to challenge the audience.',
    ],
    correctIndex: 0,
    correctExplanation:
      'NB 3.37 states *svarūpeṇaiva svayam iṣṭo ’nirākṛtaḥ pakṣaḥ*: a valid *pakṣa* is what the debater *personally intends to prove* (*svayam iṣṭa*, not merely a side-comment or already proved *siddhasādhana*), and *not contradicted* (*anirākṛta*) by perception, inference, linguistic convention, or self-contradiction.',
    teachingTakeaway:
      'You cannot argue for what is already agreed (*siddhasādhana*) OR what is already disproved by perception (*pratyakṣabādhita*).',
    distractorAnalysis: {
      1: {
        trapName: 'Vedic Authority Intrusion',
        whyTempting: 'None.',
        refutation: 'Buddhists reject Vedic scripture as the criterion of a *pakṣa*.',
      },
      2: {
        trapName: 'Siddhasādhana Fallacy',
        whyTempting: 'Sounds super safe!',
        refutation: 'Trying to infer what both sides already perceive directly is the fallacy of *siddhasādhana* ("proving the already proved").',
      },
      3: {
        trapName: 'Pratyakṣabādhita Absurdity',
        whyTempting: 'None.',
        refutation: 'Contradicting perception makes it a *pakṣābhāsa* ("fire is cold").',
      },
    },
  },
  {
    id: 'pram-q078',
    number: 78,
    tier: 'Intermediate',
    subfield: 'trairupya-hetucakra',
    topic: 'Cell 1 Sādhāraṇa-anaikāntika Fallacy',
    sourceAnchor: 'Dignāga, Hetucakraḍamaru Cell 1',
    stem: 'In Dignāga’s Hetucakraḍamaru, why does "Sound is permanent because it is knowable (prameya)" fail in Cell 1?',
    options: [
      'Because "knowable" belongs to ALL permanent things (all sapakṣa) AND ALL impermanent things (all vipakṣa), making it far too common (sādhāraṇa-anaikāntika) to decide permanence.',
      'Because sound is unknowable (failing pakṣadharmatā).',
      'Because only impermanent things are knowable.',
      'Because Cell 1 proves sound is impermanent (viruddha).',
    ],
    correctIndex: 0,
    correctExplanation:
      'Everything—permanent space and impermanent pots alike—is knowable (*prameya*). Thus "knowable" sits in ALL *sapakṣa* AND ALL *vipakṣa* (Cell 1: *sādhāraṇa-anaikāntika*), giving zero discriminating power between permanence and impermanence.',
    teachingTakeaway:
      'A predicate true of *everything* (*prameya* / "existent") proves neither permanence nor impermanence in Cell 1.',
    distractorAnalysis: {
      1: {
        trapName: 'Asiddha Error',
        whyTempting: 'None.',
        refutation: 'Sound is clearly knowable.',
      },
      2: {
        trapName: 'Restrictive Misreading',
        whyTempting: 'Buddhists deny eternal things exist.',
        refutation: 'In *Hetucakra*’s standard debate schema, space (*ākāśa*) serves as the opponent’s agreed *sapakṣa* example of permanent knowables.',
      },
      3: {
        trapName: 'Viruddha Confusion',
        whyTempting: 'Easy confusion between Cell 1 and Cell 4.',
        refutation: 'Cell 1 proves neither side (*anaikāntika*); Cell 4 proves the opposite (*viruddha*).',
      },
    },
  },
  {
    id: 'pram-q079',
    number: 79,
    tier: 'Advanced',
    subfield: 'trairupya-hetucakra',
    topic: 'Cell 6 Viruddha Example in Hetucakra',
    sourceAnchor: 'Dignāga, Hetucakraḍamaru Cell 6',
    stem: 'Why does "Sound is permanent because it is effort-born (prayatnānantarīyaka)" land in Cell 6 of the Hetucakra rather than Cell 4?',
    options: [
      'Because effort-bornness appears in ZERO permanent things (no sapakṣa) and in SOME impermanent things (pots, though not lightning = some vipakṣa), still proving the opposite of permanence (viruddha).',
      'Because effort-bornness appears in all permanent things.',
      'Because lightning is born of human effort.',
      'Because Cell 6 is valid for proving permanence.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Notice the subtle contrast between Cell 4 ("produced → permanent") and Cell 6 ("effort-born → permanent"): both are *viruddha* (0 *sapakṣa*), yet "produced" covers ALL impermanent things (Cell 4: All *vipakṣa*), whereas "effort-born" covers only SOME impermanent things like pots while missing lightning (Cell 6: Some *vipakṣa*)!',
    teachingTakeaway:
      'Cell 4 = 0 sapakṣa, ALL vipakṣa; Cell 6 = 0 sapakṣa, SOME vipakṣa—both are equally *viruddha*!',
    distractorAnalysis: {
      1: {
        trapName: 'Sapakṣa Inversion',
        whyTempting: 'None.',
        refutation: 'Nothing permanent is born of human effort.',
      },
      2: {
        trapName: 'Empirical Error',
        whyTempting: 'None.',
        refutation: 'Lightning is the standard non-effort-born impermanent example.',
      },
      3: {
        trapName: 'Validity Inversion',
        whyTempting: 'Confuses Cell 6 with Cell 8.',
        refutation: 'Cell 8 proves *impermanence* from effort-bornness; Cell 6 tries to prove *permanence* from effort-bornness!',
      },
    },
  },
  {
    id: 'pram-q080',
    number: 80,
    tier: 'Expert',
    subfield: 'trairupya-hetucakra',
    topic: 'Cell 9 Inconclusive Example in Hetucakra',
    sourceAnchor: 'Dignāga, Hetucakraḍamaru Cell 9',
    stem: 'What classic debate argument illustrates Cell 9 (present in SOME sapakṣa and SOME vipakṣa) in Dignāga’s Hetucakraḍamaru?',
    options: [
      '"Sound is permanent because it is incorporeal/untouchable (amūrta / asparśavat)"—since untouchability appears in some permanent things (space, not Vaiśeṣika atoms) and some impermanent things (cognitions, not pots).',
      '"Sound is impermanent because it is produced."',
      '"Sound is permanent because it is audible."',
      '"There is fire on the hill because there is smoke."',
    ],
    correctIndex: 0,
    correctExplanation:
      'Cell 9 (*sapakṣaikadeśavṛtti vipakṣaikadeśavṛtti*) is famously illustrated by "incorporeal/untouchable" (*amūrta*): among permanent entities (*sapakṣa*), space is untouchable while Vaiśeṣika eternal atoms are touchable; among impermanent entities (*vipakṣa*), mental cognitions are untouchable while clay pots are touchable!',
    teachingTakeaway:
      'Cell 9 hits *some* of both columns: space + cognition (untouchable) vs. atoms + pots (touchable).',
    distractorAnalysis: {
      1: {
        trapName: 'Cell 2 Trap',
        whyTempting: 'Classic *Hetucakra* example.',
        refutation: '"Produced → impermanent" is valid Cell 2.',
      },
      2: {
        trapName: 'Cell 5 Trap',
        whyTempting: 'Classic *Hetucakra* example.',
        refutation: '"Audible → permanent" is Cell 5 (*asādhāraṇa*).',
      },
      3: {
        trapName: 'Kārya-hetu Trap',
        whyTempting: 'Valid Buddhist inference.',
        refutation: 'Smoke → fire is valid Cell 2/8, not Cell 9.',
      },
    },
  },
  {
    id: 'pram-q081',
    number: 81,
    tier: 'Intermediate',
    subfield: 'trairupya-hetucakra',
    topic: 'Why Dignāga Eliminates Dṛṣṭānta as a Separate Logical Ground',
    sourceAnchor: 'Dignāga, Pramāṇasamuccaya Ch. 4 (Dṛṣṭāntaparīkṣā)',
    stem: 'In Pramāṇasamuccaya Chapter 4 (Dṛṣṭāntaparīkṣā), how does Dignāga reinterpret the traditional Indian "example" (dṛṣṭānta, like "a kitchen") inside parārthānumāna?',
    options: [
      'Not as an independent sixth logical condition, nor as mere analogy between two particulars, but as the concrete locus showing where the universal concomitance (vyāpti) between reason and target holds—without which the general rule remains unanchored.',
      'As an optional decorative poem added for audience entertainment.',
      'As a proof that only kitchens can produce smoke.',
      'As an independent third pramāṇa replacing perception.',
    ],
    correctIndex: 0,
    correctExplanation:
      'PS 4 clarifies that the *dṛṣṭānta* is NOT an independent epistemic element separate from *trairūpya*’s Conditions 2 and 3; rather, stating "like a kitchen" (*sādharmya*) or "unlike a lake" (*vaidharmya*) exhibits the *sapakṣa/vipakṣa* base that proves *vyāpti* to the listener (*vyāptipradarśana*).',
    teachingTakeaway:
      'Buddhist logic is not pure analogical reasoning ("mountain is like kitchen"); the kitchen merely displays the universal rule *H → S*.',
    distractorAnalysis: {
      1: {
        trapName: 'Rhetorical Trivialization',
        whyTempting: 'None.',
        refutation: 'Dignāga spends an entire chapter defending proper *dṛṣṭāntas* and classifying *dṛṣṭāntābhāsas* (fallacious examples).',
      },
      2: {
        trapName: 'Narrow Inductivism',
        whyTempting: 'None.',
        refutation: 'A kitchen is merely a sample locus of universal fire-smoke concomitance.',
      },
      3: {
        trapName: 'Pramāṇa Inflation',
        whyTempting: 'Confuses *dṛṣṭānta* with *upamāna*.',
        refutation: 'Dignāga keeps strictly two pramāṇas.',
      },
    },
  },
  {
    id: 'pram-q082',
    number: 82,
    tier: 'Intermediate',
    subfield: 'trairupya-hetucakra',
    topic: 'Siddhasādhana (Proving the Already Established)',
    sourceAnchor: 'Dharmakīrti, Nyāyabindu 3',
    stem: 'If someone argues in public debate "Fire is hot because it is produced by heat-atoms" when both disputants already perceive directly that fire is hot, what debate error has occurred?',
    options: [
      'Siddhasādhana ("proving what is already established")—a fatal pakṣābhāsa because inference is meant to establish something unperceived/disputed, not belabor what perception already settled.',
      'Cell 8 validity.',
      'Svasaṃvedana self-awareness.',
      'Antarvyāpti triumph.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Under Dharmakīrti’s *pakṣa* rules (NB 3.37), a thesis must be *sādhya* (genuinely yet-to-be-established for the audience). Arguing for what the opponent already accepts or directly perceives wastes debate on *siddhasādhana*.',
    teachingTakeaway:
      'Inference steps in only where *pratyakṣa* hasn’t already settled the matter (*asiddha* thesis-to-be-proved, *sādhya*).',
    distractorAnalysis: {
      1: {
        trapName: 'Validity Confusion',
        whyTempting: 'The conclusion happens to be true.',
        refutation: 'A true conclusion doesn’t cure a redundant non-disputed *pakṣa* in *vāda*.',
      },
      2: {
        trapName: 'Wrong Subfield Term',
        whyTempting: 'None.',
        refutation: 'Unrelated to reflexive awareness.',
      },
      3: {
        trapName: 'Wrong Technical Term',
        whyTempting: 'None.',
        refutation: '*Antarvyāpti* handles universal theses, not trivial perceptual truisms.',
      },
    },
  },
  {
    id: 'pram-q083',
    number: 83,
    tier: 'Advanced',
    subfield: 'dharmakirti-causal-realism',
    topic: 'Why Dharmakīrti Rejects Eternal Atoms (Paramāṇu)',
    sourceAnchor: 'Dharmakīrti, PV Pratyakṣa; Śāntarakṣita, TS; Dignāga, Ālambanaparīkṣā',
    stem: 'How does Dharmakīrti’s causal-efficacy metaphysics dismantle the Vaiśeṣika doctrine of eternal, unchanging physical atoms (nitya-paramāṇu) combining to form pots?',
    options: [
      'By applying the kramākrama dilemma and spatial-conjunction paradox: if eternal atoms never change internally, they could not shift from uncombined to combined states, and partless atoms cannot touch on six sides without acquiring spatial parts.',
      'By claiming physical matter is made of four eternal deities.',
      'By accepting Vaiśeṣika eternal atoms inside Yogācāra idealism.',
      'By arguing atoms exist only in the past and future.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Dharmakīrti attacks eternal *paramāṇu* from two directions: (1) via *kramākrama* (an unchanging eternal atom cannot begin or stop producing a combined pot-effect), and (2) via Vasubandhu/Dignāga’s six-directional mereological critique (an indivisible point cannot join six neighbors on east/west/top/bottom without either collapsing into one point or dividing into parts).',
    teachingTakeaway:
      'Permanent atoms fail *both* temporal causality (*kramākrama*) and spatial combination (6-direction dilemma).',
    distractorAnalysis: {
      1: {
        trapName: 'Mythological Distractor',
        whyTempting: 'None.',
        refutation: 'Completely non-Buddhist.',
      },
      2: {
        trapName: 'Syncretic Error',
        whyTempting: 'None.',
        refutation: 'Yogācāra explicitly refutes eternal atoms.',
      },
      3: {
        trapName: 'Sarvāstivāda Trap',
        whyTempting: 'Sarvāstivāda holds past/future existence.',
        refutation: 'Even Sarvāstivāda dharmas are conditioned (*saṃskṛta*), not Vaiśeṣika *eternal* atoms.',
      },
    },
  },
  {
    id: 'pram-q084',
    number: 84,
    tier: 'Intermediate',
    subfield: 'dharmakirti-causal-realism',
    topic: 'Kāryakāraṇabhāva vs. Simultaneous Co-Causation',
    sourceAnchor: 'Dharmakīrti, Hetubindu; Pramāṇavārttika Svārthānumāna',
    stem: 'In Dharmakīrti’s causal realism, why must a cause (kāraṇa) strictly precede its effect (kārya) in time—rejecting Sarvāstivāda simultaneous causation (sahabhū-hetu) between distinct entities?',
    options: [
      'Because two things existing in the exact same instant are mutually independent (already co-existent) and neither can bestow existence on the other; genuine causal production requires a preceding complete causal complex (kāraṇa-sāmagrī) giving rise to the next moment’s effect.',
      'Because time flows backward in Buddhist cosmology.',
      'Because simultaneous entities would necessarily share the exact same physical weight.',
      'Because scripture prohibits simultaneous occurrences.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Following Sautrāntika (*Kośabhāṣya*) against Sarvāstivāda’s *sahabhū-hetu*, Dharmakīrti argues in *Hetubindu* and *Sambandhaparīkṣā* that if A and B arise simultaneously, A cannot be the producer of B (B already exists when A exists!), whereas if A is destroyed or lacking at t1, B fails at t2—proving causal origination is strictly sequential.',
    teachingTakeaway:
      'Coexisting things cannot *produce* one another; causation runs strictly across successive moments (*pūrva-apara*).',
    distractorAnalysis: {
      1: {
        trapName: 'Temporal Absurdity',
        whyTempting: 'None.',
        refutation: 'Time runs forward from cause to effect.',
      },
      2: {
        trapName: 'Physicalist Nonsense',
        whyTempting: 'None.',
        refutation: 'Weight is irrelevant.',
      },
      3: {
        trapName: 'Scriptural Dodge',
        whyTempting: 'None.',
        refutation: 'Dharmakīrti’s argument is purely logical-metaphysical.',
      },
    },
  },
  {
    id: 'pram-q085',
    number: 85,
    tier: 'Advanced',
    subfield: 'dharmakirti-causal-realism',
    topic: 'Causal Complex (Kāraṇasāmagrī) & Co-operative Efficacy',
    sourceAnchor: 'Dharmakīrti, Pramāṇavārttika & Hetubindu',
    stem: 'In Dharmakīrti’s theory of causality, when a sprout arises from seed, water, soil, and sunlight, what actually produces the sprout?',
    options: [
      'An unchanging eternal seed-substance helped by an external universal called "sprouting."',
      'The complete, unobstructed ensemble of momentary causal conditions (kāraṇasāmagrī) at moment t1 collectively producing the momentary sprout at t2, without any separate relational glue.',
      'Only the seed acting completely alone while water watches passively.',
      'An unseen divine supervisor (Īśvara) assembling the elements.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Because an individual dry seed in a jar cannot sprout alone, Dharmakīrti identifies the true productive cause as the *kāraṇasāmagrī*—the totality of mutually contiguous momentary conditions (final-moment seed + moisture + heat + soil) at t1, immediately yielding the sprout-moment at t2.',
    teachingTakeaway:
      'No solo "primary substance" acts alone: only the *entire momentary causal ensemble* (*sāmagrī*) at t1 yields the effect at t2.',
    distractorAnalysis: {
      0: {
        trapName: 'Substantialist-Universal Trap',
        whyTempting: 'Sounds Nyāya-like.',
        refutation: 'Dharmakīrti rejects both enduring seed-substance and real universals.',
      },
      2: {
        trapName: 'Solo-Cause Error',
        whyTempting: 'We colloquially call the seed "the cause."',
        refutation: 'A dry seed alone fails to sprout (*kramākrama*); only the *sāmagrī* succeeds.',
      },
      3: {
        trapName: 'Īśvara Intrusion',
        whyTempting: 'Nyāya adds *Īśvara* as instrumental supervisor (*nimitta-kāraṇa*).',
        refutation: 'Dharmakīrti refutes *Īśvara* in PV *Pramāṇasiddhi*.',
      },
    },
  },
  {
    id: 'pram-q086',
    number: 86,
    tier: 'Expert',
    subfield: 'svasamvedana-idealism',
    topic: 'Dignāga’s Svasaṃvedana Across All Cittas & Caittas',
    sourceAnchor: 'Dignāga, PS 1.6ab & 1.8–12; Dharmakīrti, NB 1.10',
    stem: 'Why does Dharmakīrti define svasaṃvedana in Nyāyabindu 1.10 explicitly as "sarvacittacaittānām ātmasaṃvedanam" (self-awareness of ALL minds and mental factors, including desire, anger, and pleasure)?',
    options: [
      'Because affective states like desire, pain, and anger are non-intentional or internal feelings that cannot be apprehended by outer eyes/ears—their very occurrence IS being felt non-conceptually by themselves, and this extends to every cognitive state alike.',
      'Because only emotions are self-aware while visual cognitions are unconscious.',
      'Because mental factors like anger are external physical objects.',
      'Because Dharmakīrti restricts *svasaṃvedana* solely to enlightened Buddhas.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In PS 1.6ab and NB 1.10, Dignāga and Dharmakīrti point out that *rāga* (desire), *dveṣa* (anger), *sukha* (pleasure), and *duḥkha* (pain) are unmistakably felt *directly* without any outer sense organ and without conceptual naming—showing *svasaṃvedana* is the universal self-manifest nature of *every* conscious *citta* and *caitta*.',
    teachingTakeaway:
      'Feelings of pleasure or anger prove *svasaṃvedana* effortlessly: you don’t need an eyeball or a second thought to feel pain when burned!',
    distractorAnalysis: {
      1: {
        trapName: 'Partial-Scope Error',
        whyTempting: 'Feelings are the clearest intuitive example.',
        refutation: 'NB 1.10 says *sarva-citta-caittānām*—*every* mind and mental factor, visual ones included!',
      },
      2: {
        trapName: 'Physicalist Misreading',
        whyTempting: 'None.',
        refutation: '*Caittas* are purely mental.',
      },
      3: {
        trapName: 'Buddha-Only Restriction',
        whyTempting: 'Confuses NB 1.10 with NB 1.11 (*yogipratyakṣa*).',
        refutation: 'Even an ordinary person’s anger or itch has *svasaṃvedana*.',
      },
    },
  },
  {
    id: 'pram-q087',
    number: 87,
    tier: 'Intermediate',
    subfield: 'svasamvedana-idealism',
    topic: 'Two-Aspects (Dvirūpatā) of Cognition in Dignāga',
    sourceAnchor: 'Dignāga, Pramāṇasamuccaya 1.11ab',
    stem: 'In Pramāṇasamuccaya 1.11ab, how does Dignāga prove that cognition has a twofold aspect (dvirūpatā: object-aspect and subject-aspect) rather than being bare formless consciousness?',
    options: [
      'From the phenomenological difference between cognizing an external-appearing object ("blue") and cognizing that cognition itself (or remembering "I saw blue" vs. remembering "blue")—if cognition had only one bare aspect, object-awareness and self-awareness would be indistinguishable.',
      'From the physical symmetry between left and right eyeballs.',
      'From dividing the soul into two eternal halves.',
      'From Nyāya’s distinction between perception and verbal testimony.',
    ],
    correctIndex: 0,
    correctExplanation:
      'PS 1.11ab argues *viṣayajñānatajjñānaviśeṣāt tu dvirūpatā*: because a cognition of an object (*viṣayajñāna*, e.g. blue) differs phenomenologically from the cognition of *that* cognition (*tajjñāna*), and later memories recall both the blue-content and the subjective seeing-act, cognition must carry both *svābhāsa* (self-appearance) and *viṣayābhāsa* (object-appearance).',
    teachingTakeaway:
      'Every conscious flash carries a built-in polarity: "what appears" (*viṣayābhāsa*) + "the appearing-to-itself" (*svābhāsa*).',
    distractorAnalysis: {
      1: {
        trapName: 'Anatomical Nonsense',
        whyTempting: 'None.',
        refutation: 'Dignāga is analyzing cognitive structure, not optics.',
      },
      2: {
        trapName: 'Dual-Soul Fabrication',
        whyTempting: 'None.',
        refutation: 'Buddhism rejects eternal souls.',
      },
      3: {
        trapName: 'Pramāṇa Mix-Up',
        whyTempting: 'None.',
        refutation: '*Dvirūpatā* is internal to a single perceptual moment.',
      },
    },
  },
  {
    id: 'pram-q088',
    number: 88,
    tier: 'Expert',
    subfield: 'late-navya-pramana',
    topic: 'Vācaspati Miśra’s Asiddha-Vipakṣa Trap Against Momentariness',
    sourceAnchor: 'Vācaspati Miśra, NVTT; Ratnakīrti, Kṣaṇabhaṅgasiddhi',
    stem: 'How did the Nyāya master Vācaspati Miśra attempt to trap Buddhist proofs of universal momentariness ("All existents are momentary") using the rules of Dignāgan trairūpya?',
    options: [
      'By posing the "unestablished vipakṣa" (asiddha-vipakṣa) dilemma: if Buddhists deny any non-momentary entities exist anywhere, their *vipakṣa* (non-momentary locus) is completely empty—so they cannot observe or verify negative concomitance (vyatireka) in it!',
      'By claiming pots last forever without ever breaking.',
      'By accepting universal momentariness for minds while denying it for pots.',
      'By rejecting *vyatireka* from logic altogether.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Vācaspati Miśra’s *asiddha-vipakṣa* trap was lethal to naive empiricist logic: in "Everything existent is momentary," what is the *vipakṣa* (non-momentary locus)? Since Buddhists say NO non-momentary thing exists, how can you claim "we observe absence of existence in non-momentary things"? Ratnakīrti solved this via *vipakṣabādhakapramāṇa* (modal reductio of non-momentary efficacy)!',
    teachingTakeaway:
      'Never underestimate Vācaspati Miśra: his *empty-vipakṣa* critique forced Vikramaśīla Buddhists to invent modal *vipakṣabādhakapramāṇa*.',
    distractorAnalysis: {
      1: {
        trapName: 'Crude Realism Caricature',
        whyTempting: 'None.',
        refutation: 'Nyāya agrees pots eventually break—they only deny *instantaneous* momentariness (*kṣaṇikatva*).',
      },
      2: {
        trapName: 'Cartesian Split',
        whyTempting: 'None.',
        refutation: 'Nyāya holds an enduring *Ātman* too.',
      },
      3: {
        trapName: 'Anti-Vyatireka Error',
        whyTempting: 'None.',
        refutation: 'Nyāya accepts *vyatireka* (*kevalavyatireki* inference too!).',
      },
    },
  },
  {
    id: 'pram-q089',
    number: 89,
    tier: 'Expert',
    subfield: 'late-navya-pramana',
    topic: 'Udayana’s Six Jātibādhakas Defending Real Universals',
    sourceAnchor: 'Udayana, Kiraṇāvalī & Ātmatattvaviveka',
    stem: 'To rescue real universals (jāti) from Buddhist infinite-regress and paradox attacks, what systematic tool did Udayana introduce in Nyāya–Vaiśeṣika?',
    options: [
      'The six jātibādhakas ("blockers of universalhood"—such as single-instance restriction, cross-cutting/saṃkara, and infinite regress/anavasthā) distinguishing genuine natural kinds like "cowness" from pseudo-universals like "universal-ness."',
      'Conceding that all universals are mere Buddhist apoha exclusions.',
      'Declaring every single Sanskrit noun denotes an infinite regress.',
      'Replacing all universals with *svasaṃvedana*.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Buddhists mocked Nyāya: "If cowness is a universal, isn’t universal-ness a universal, launching anavasthā?" Udayana codified six *jātibādhakas* (*vyakter abhedaḥ*, *tulyatvam*, *saṃkaraḥ*, *anavasthā*, *rūpahāniḥ*, *asambandhaḥ*) to fence out paradox-breeding pseudo-universals while preserving real natural kinds (*jāti*) like *gotva*.',
    teachingTakeaway:
      'Udayana’s *jātibādhakas* function like Russell’s Theory of Types in Indian realism—blocking self-referential regress!',
    distractorAnalysis: {
      1: {
        trapName: 'Buddhist Surrender Trap',
        whyTempting: 'None.',
        refutation: 'Udayana fiercely attacks *apoha*.',
      },
      2: {
        trapName: 'Regress Concession',
        whyTempting: 'None.',
        refutation: 'The *jātibādhakas* exist precisely to *stop* regress.',
      },
      3: {
        trapName: 'Yogācāra Swap',
        whyTempting: 'None.',
        refutation: 'Udayana rejects *svasaṃvedana* in favor of *anuvyavasāya*.',
      },
    },
  },
  {
    id: 'pram-q090',
    number: 90,
    tier: 'Advanced',
    subfield: 'late-navya-pramana',
    topic: 'Kamalaśīla’s Defense of Dharmakīrti Against Realist Critics',
    sourceAnchor: 'Kamalaśīla, Tattvasaṃgrahapañjikā & Nyāyabindupūrvapakṣasaṃkṣepa',
    stem: 'Beyond defending Yogācāra–Madhyamaka in Tibet, how did Kamalaśīla contribute directly to Indian Buddhist Pramāṇa scholarship?',
    options: [
      'Through his monumental *Tattvasaṃgrahapañjikā* (commenting on Śāntarakṣita’s *Tattvasaṃgraha*) and *Nyāyabindupūrvapakṣasaṃkṣepa*, systematically refuting Kumārila, Uddyotakara, Bhāmaha, and Cārvāka objections while refining *apoha*, *kṣaṇabhaṅga*, and *svasaṃvedana*.',
      'By rejecting all Buddhist logic as an obstacle to Chan sudden awakening.',
      'By translating the Ṛgveda into Tibetan as an infallible scripture.',
      'By founding the Bhāṭṭa Mīmāṃsā school.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Kamalaśīla (740–795 CE) was not only the victor of the Samye Debate in Tibet (*Bhāvanākrama*); his *Tattvasaṃgrahapañjikā* is one of the richest encyclopedias of Indian epistemology, preserving and refuting verbatim arguments from Kumārila, Uddyotakara, Śaṅkarasvāmin, and Cārvākas.',
    teachingTakeaway:
      'Kamalaśīla’s *Pañjikā* is a treasure-house preserving both Buddhist defenses and lost opponents’ Sanskrit arguments.',
    distractorAnalysis: {
      1: {
        trapName: 'Samye-Opponent Confusion',
        whyTempting: 'Hashang Moheyan rejected gradual reasoning at Samye.',
        refutation: 'Kamalaśīla *defended* rational analysis and gradual insight against Moheyan!',
      },
      2: {
        trapName: 'Vedic Fabrication',
        whyTempting: 'None.',
        refutation: 'Kamalaśīla refutes Vedic *apauruṣeyatva*.',
      },
      3: {
        trapName: 'Wrong School',
        whyTempting: 'None.',
        refutation: 'Kumārila Bhaṭṭa founded Bhāṭṭa Mīmāṃsā.',
      },
    },
  },
  {
    id: 'pram-q091',
    number: 91,
    tier: 'Expert',
    subfield: 'late-navya-pramana',
    topic: 'Ratnākaraśānti’s Nirākāra Critique of Citrādvaita',
    sourceAnchor: 'Ratnākaraśānti, Vijñaptimātratāsiddhi & Prajñāpāramitopadeśa',
    stem: 'How does the Vikramaśīla Nirākāra master Ratnākaraśānti use Dharmakīrti’s own logic to attack Prajñākaragupta and Jñānaśrīmitra’s Sākāra doctrine of citrādvaita ("variegated non-duality")?',
    options: [
      'He argues that if blue, yellow, and red phenomenal forms inside one awareness were genuinely real (satyākāra), a single indivisible cognition could not possess mutually distinct parts—so either consciousness splits into many (violating unity) or phenomenal forms are false illusions (alīka) on imageless luminous mind.',
      'He claims variegated colors prove external physical atoms exist independently.',
      'He argues that blue and yellow are literally the exact same wavelength.',
      'He concedes Nyāya’s eternal Ātman is the true locus of color.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Ratnākaraśānti deploys *ekānekaviyoga* inside Yogācāra: *citra* (variegated plurality) and *advaita* (indivisible unity) are mutually contradictory (*viruddha*) if *ākāras* are *real*! Therefore, while non-dual luminous mind (*prakāśamātra*) is real, the variegated sensory shapes (*ākāra*) appearing within it must be unreal (*alīkākāra*).',
    teachingTakeaway:
      'Ratnākaraśānti turns *one-or-many* against *citrādvaita* inside Vikramaśīla itself!',
    distractorAnalysis: {
      1: {
        trapName: 'Externalist Misreading',
        whyTempting: 'None.',
        refutation: 'Ratnākaraśānti is a devout Yogācāra idealist (*Vijñaptimātra*).',
      },
      2: {
        trapName: 'Anachronistic Physics',
        whyTempting: 'None.',
        refutation: 'Irrelevant to Indian *sākāra/nirākāra* debate.',
      },
      3: {
        trapName: 'Ātman Concession',
        whyTempting: 'None.',
        refutation: 'Ratnākaraśānti upholds *anātman*.',
      },
    },
  },
  {
    id: 'pram-q092',
    number: 92,
    tier: 'Intermediate',
    subfield: 'two-pramana-dualism',
    topic: 'Sāmānādhikaraṇa & Sārūpya in Dignāga’s Pramāṇaphala',
    sourceAnchor: 'Dignāga, Pramāṇasamuccaya 1.8–10; Jinendrabuddhi, PSṬ',
    stem: 'When Dignāga says cognition is "perceived as having an activity" (*savyāpārapratītatvāt*) in PS 1.8cd, what does he mean?',
    options: [
      'Cognition literally swings a physical mental axe at external objects.',
      'Although cognition performs no literal transitive action on an external thing, because it arises *with the object’s form* (viṣayākāra), ordinary speakers project an instrumental metaphor ("the means by which the object is known") onto what is actually a single self-manifest cognitive event.',
      'Only conceptual inference has activity while perception is completely passive and blank.',
      'Sense organs perform the cognitive act while awareness merely sleeps.',
    ],
    correctIndex: 1,
    correctExplanation:
      'PS 1.8cd explains why we speak *as if* cognition has an instrument (*pramāṇa*): bearing the object’s form (*viṣayākāra / sārūpya*) creates the *appearance* of an active instrument grasping an object—when in reality, the form-bearing arising and the cognitive result are non-different (*pramāṇa = phala*).',
    teachingTakeaway:
      '*Savyāpāra-pratīti* ("appearing as if active") explains away Nyāya’s instrumental grammar without reifying a separate *vyāpāra*!',
    distractorAnalysis: {
      0: {
        trapName: 'Literalist Metaphor Trap',
        whyTempting: 'The axe metaphor is widely quoted.',
        refutation: 'Dignāga uses the axe contrast precisely to *deny* literal transitive action.',
      },
      2: {
        trapName: 'Blank-Perception Misreading',
        whyTempting: 'None.',
        refutation: 'Perception clearly bears *viṣayākāra* (vivid phenomenal likeness).',
      },
      3: {
        trapName: 'Insentient-Knower Absurdity',
        whyTempting: 'None.',
        refutation: 'Sense organs are unconscious.',
      },
    },
  },
  {
    id: 'pram-q093',
    number: 93,
    tier: 'Basic',
    subfield: 'trairupya-hetucakra',
    topic: 'Identifying Pakṣa, Sādhya & Hetu in a Syllogism',
    sourceAnchor: 'Dharmakīrti, Nyāyabindu 2–3',
    stem: 'In the classical Indian inference "There is fire on the mountain because there is smoke," which item serves as the pakṣa (subject), sādhya (probandum), and hetu (reason)?',
    options: [
      'Pakṣa = mountain; Sādhya = fire (or having fire); Hetu = smoke.',
      'Pakṣa = smoke; Sādhya = mountain; Hetu = fire.',
      'Pakṣa = fire; Sādhya = smoke; Hetu = kitchen.',
      'Pakṣa = kitchen; Sādhya = lake; Hetu = mountain.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Buddhist and Indian logic, the *pakṣa* (or *dharmin*) is the locus under inquiry (*mountain*), the *sādhya* is the target property to be established (*presence of fire*), and the *hetu* (*liṅga*) is the probative sign (*smoke*).',
    teachingTakeaway:
      'Keep the three terms locked: Subject (*pakṣa*) + Target (*sādhya*) + Sign (*hetu*) + Corroborating locus (*dṛṣṭānta*: kitchen).',
    distractorAnalysis: {
      1: {
        trapName: 'Term Permutation Trap',
        whyTempting: 'Easy swap for beginners.',
        refutation: 'Smoke is the visible sign (*hetu*), not the subject.',
      },
      2: {
        trapName: 'Reversed Causality & Locus Swap',
        whyTempting: 'None.',
        refutation: 'Kitchen is the *sapakṣa* example (*dṛṣṭānta*), not the *hetu*.',
      },
      3: {
        trapName: 'Example-Confusion Trap',
        whyTempting: 'Uses *sapakṣa* and *vipakṣa* words.',
        refutation: 'Kitchen and lake are *dṛṣṭāntas*, not *pakṣa* and *sādhya*.',
      },
    },
  },
  {
    id: 'pram-q094',
    number: 94,
    tier: 'Intermediate',
    subfield: 'dharmakirti-causal-realism',
    topic: 'Anupalabdhi and Practical Discourse (Abhāva-vyavahāra)',
    sourceAnchor: 'Dharmakīrti, Nyāyabindu 2.12–16; PV Svārthānumāna 3–6',
    stem: 'If Dharmakīrti denies that "non-existence" (abhāva) is a real positive metaphysical entity, what is the exact conclusion established by a valid anupalabdhi-hetu ("there is no pot on this table")?',
    options: [
      'It justifies practical negative speech and action (abhāva-vyavahāra—acting as if no pot is present, such as setting a book down there), grounded positively in perceiving only the bare empty table-particular (kevala-bhūtala) rather than an occult "pot-absence" entity.',
      'It proves an eternal, causally active substance called "Absence" sits on the table.',
      'It proves that pots never exist anywhere in the universe.',
      'It establishes that tables are permanently unchanging.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Against Nyāya and Bhāṭṭa Mīmāṃsā (who treat "absence of pot" as an objective negative property or *abhāva* entity sitting on the floor), Dharmakīrti proves in NB 2.12ff. that we simply perceive the *bare surface* (*kevala-pradeśa*)—a completely positive *svalakṣaṇa*—which via *anupalabdhi* justifies negative verbalization and non-engagement (*abhāva-vyavahāra*).',
    teachingTakeaway:
      'There is no ghostly "pot-shaped absence" on the table; there is only the bare table *svalakṣaṇa*, grounding negative talk (*abhāva-vyavahāra*).',
    distractorAnalysis: {
      1: {
        trapName: 'Nyāya-Abhāva Realism Trap',
        whyTempting: 'Nyāya–Vaiśeṣika treats *abhāva* as a real category.',
        refutation: 'Dharmakīrti reduces *abhāva* to perceiving the bare positive locus (*kevala*).',
      },
      2: {
        trapName: 'Universal Denial Overreach',
        whyTempting: 'None.',
        refutation: '*Anupalabdhi* establishes only local situational absence.',
      },
      3: {
        trapName: 'Permanence Absurdity',
        whyTempting: 'None.',
        refutation: 'Tables are momentary *svalakṣaṇas*.',
      },
    },
  },
  {
    id: 'pram-q095',
    number: 95,
    tier: 'Advanced',
    subfield: 'apoha-semantics',
    topic: 'Why Realists Cannot Explain Negative Existentials Without Apoha',
    sourceAnchor: 'Dignāga, PS 5; Dharmakīrti, PV Svārthānumāna',
    stem: 'How do Buddhist nominalists turn negative sentences like "There is no Pegasus (or sky-lotus)" against Nyāya referential realism?',
    options: [
      'If words must latch onto real mind-independent universals or substances to have meaning, then "sky-lotus" or "rabbit-horn" should be utter gibberish—whereas under apoha, words operate via conceptual mental images and exclusion without needing an external real referent.',
      'By claiming rabbit-horns actually grow on rabbits in Tibet.',
      'By denying that anyone can ever utter negative sentences.',
      'By accepting a Platonic realm of non-existent beings.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Dharmakīrti (*PV Svārthānumāna* 205ff.) highlights a fatal dilemma for externalist semantics: if meaning requires a real external universal (*jāti*) or substance, how can you meaningfully deny "God exists" or "a rabbit-horn exists" without already affirming their real referents? Because *apoha* operates on conceptual *buddhyākāras*, non-referring terms remain perfectly intelligible!',
    teachingTakeaway:
      'Pegasus / *śaśaśṛṅga* ("rabbit’s horn"): meaningless gibberish if words need real external referents; crystal clear under conceptual *apoha*!',
    distractorAnalysis: {
      1: {
        trapName: 'Literalist Absurdity',
        whyTempting: 'None.',
        refutation: 'Rabbit-horn is the classic Sanskrit *alīka* (non-existent) example.',
      },
      2: {
        trapName: 'Linguistic Denial',
        whyTempting: 'None.',
        refutation: 'Negative existentials are ubiquitous in debate.',
      },
      3: {
        trapName: 'Meinongian Jungle Trap',
        whyTempting: 'Some Western realists posited subsistent non-existents.',
        refutation: 'Buddhists firmly reject Platonic/Meinongian non-existent entities.',
      },
    },
  },
  {
    id: 'pram-q096',
    number: 96,
    tier: 'Intermediate',
    subfield: 'two-pramana-dualism',
    topic: 'Dignāga vs. Nyāya on Sense-Object Contact (Sannikarṣa)',
    sourceAnchor: 'Dignāga, PS 1.4 & Vṛtti; Nyāya Sūtra 1.1.4',
    stem: 'Nyāya Sūtra 1.1.4 defines perception as cognition born from sense-object contact (indriyārthasannikarṣa), non-verbal, unerring, and determinate. Which two Nyāya elements does Dignāga retain/adapt and which does he fiercely reject?',
    options: [
      'He rejects "determinate/conceptual" (vyavasāyātmaka = savikalpaka) and rejects treating unconscious sense-contact itself as the pramāṇa, while retaining non-erroneous/non-verbal immediacy—stripped of *kalpanā*.',
      'He accepts *vyavasāyātmaka* (conceptual) perception and rejects sensory organs.',
      'He adopts Nyāya’s 6-fold *sannikarṣa* theory including inherence (*samavāya*) unchanged.',
      'He rejects *indriya* altogether as irrelevant to perception.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In PS 1, Dignāga critiques Nyāya Sūtra 1.1.4 directly: Nyāya’s *vyavasāyātmaka* ("determinate/conceptual") lets *kalpanā* sneak into perception, and Nyāya’s *sannikarṣa* (especially *samavāya*-based contact with universals) rests on unproved Vaiśeṣika metaphysics.',
    teachingTakeaway:
      'PS 1 systematically audits and dismantles Nyāya, Vaiśeṣika, Sāṃkhya, and Mīmāṃsā definitions of perception one by one!',
    distractorAnalysis: {
      1: {
        trapName: 'Savikalpaka Inversion',
        whyTempting: 'Reverses Dignāga’s core *kalpanāpoḍha* stance.',
        refutation: 'Dignāga explicitly expels conceptual determination from *pratyakṣa*.',
      },
      2: {
        trapName: 'Vaiśeṣika Samavāya Trap',
        whyTempting: 'Nyāya indeed teaches 6 kinds of *sannikarṣa*.',
        refutation: 'Dignāga rejects *samavāya* and real universals completely.',
      },
      3: {
        trapName: 'Anti-Indriya Overstatement',
        whyTempting: 'PS 1.8 says sense-organ isn’t the *pramāṇa*.',
        refutation: 'PS 1.4 still recognizes the sense organ as *asādhāraṇa-hetu* (causal condition) of sensory perception.',
      },
    },
  },
  {
    id: 'pram-q097',
    number: 97,
    tier: 'Advanced',
    subfield: 'svasamvedana-idealism',
    topic: 'Jayanta Bhaṭṭa’s Nyāyamañjarī Critique of Buddhist Perception',
    sourceAnchor: 'Jayanta Bhaṭṭa, Nyāyamañjarī; Dharmakīrti, PV Pratyakṣa',
    stem: 'In Nyāyamañjarī, what biting counter-example does the Nyāya wit Jayanta Bhaṭṭa throw at Dignāga’s claim that perception is strictly non-conceptual (kalpanāpoḍha)?',
    options: [
      'If seeing a person carrying a staff ("daṇḍī puruṣaḥ") isn’t perception—only bare unlabelled flashes are—then no ordinary human being could ever perceive a single everyday object or act coherently upon seeing a rushing elephant!',
      'That Buddhist monks are forbidden to open their eyes.',
      'That non-conceptual perception proves eternal Vedas exist.',
      'That only horses possess *kalpanāpoḍha* perception.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Jayanta argues vigorously in *Nyāyamañjarī* that *savikalpaka* recognition ("a man with a staff") immediately follows sense-contact with open eyes and drives human action, mocking Dignāga’s *nirvikalpaka*-only perception as useless. Dharmakīrti’s school replies that the rapid conceptual judgment *vikalpa* arises immediately *after* bare *pratyakṣa*, deceiving commonsense into blurring them together!',
    teachingTakeaway:
      'Rapid micro-temporal succession (*indriyapratyakṣa* → *mānasapratyakṣa* → *vikalpa*) explains why ordinary awareness feels conceptual "at first glance."',
    distractorAnalysis: {
      1: {
        trapName: 'Monastic Caricature',
        whyTempting: 'None.',
        refutation: 'Not Jayanta’s argument.',
      },
      2: {
        trapName: 'Vedic Non-Sequitur',
        whyTempting: 'None.',
        refutation: 'Unrelated to *savikalpaka* perception.',
      },
      3: {
        trapName: 'Animal-Only Distortion',
        whyTempting: 'None.',
        refutation: 'Humans obviously have *kalpanāpoḍha* sensory flashes too.',
      },
    },
  },
  {
    id: 'pram-q098',
    number: 98,
    tier: 'Expert',
    subfield: 'late-navya-pramana',
    topic: 'Devendrabuddhi & Śākyabuddhi’s Early PV Tradition',
    sourceAnchor: 'Devendrabuddhi, PV Pañjikā; Śākyabuddhi, PV Ṭīkā',
    stem: 'Why do modern historians of Buddhist philosophy treat Devendrabuddhi (Dharmakīrti’s direct disciple) and Śākyabuddhi separately from Prajñākaragupta when interpreting Pramāṇavārttika?',
    options: [
      'Devendrabuddhi’s *Pramāṇavārttikapañjikā* (and Śākyabuddhi’s sub-commentary) represents the conservative, tightly text-bound early interpretive line emphasizing Sautrāntika-style logic and cautious Yogācāra, whereas Prajñākaragupta’s *Alaṃkāra* advances bold, expansive Yogācāra *citrādvaita* and *paramārtha* readings.',
      'Because Devendrabuddhi wrote in Pāli in Sri Lanka while Prajñākaragupta wrote in Chinese.',
      'Because Devendrabuddhi rejected Dharmakīrti’s three *hetus* completely.',
      'Because Śākyabuddhi was actually a Bhāṭṭa Mīmāṃsaka opponent.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Tibetan and modern scholars (e.g., Franco, Dunne, Dreyfus) identify three distinct Indian commentarial lineages on Dharmakīrti: (1) Devendrabuddhi–Śākyabuddhi (faithful historical/textual line), (2) Dharmottara–Arcaṭa (Kashmiri epistemological innovation), and (3) Prajñākaragupta–Jñānaśrīmitra–Ratnakīrti (philosophical/Yogācāra *Alaṃkāra* synthesis).',
    teachingTakeaway:
      'There is no single monolithic "Dharmakīrti"—Indian commentators split into textual (*Devendrabuddhi*), Kashmiri (*Dharmottara*), and *Alaṃkāra* (*Prajñākaragupta*) streams!',
    distractorAnalysis: {
      1: {
        trapName: 'Geographic/Linguistic Error',
        whyTempting: 'None.',
        refutation: 'All wrote in Sanskrit in India (preserved largely in Tibetan).',
      },
      2: {
        trapName: 'Disloyalty Myth',
        whyTempting: 'Dharmakīrti allegedly rejected Devendrabuddhi’s first two drafts before approving the third.',
        refutation: 'Even with that legend, Devendrabuddhi remained Dharmakīrti’s most faithful expositor of the 3 *hetus*.',
      },
      3: {
        trapName: 'Sectarian Misidentification',
        whyTempting: 'None.',
        refutation: 'Śākyabuddhi was a premier Buddhist logician.',
      },
    },
  },
  {
    id: 'pram-q099',
    number: 99,
    tier: 'Intermediate',
    subfield: 'late-navya-pramana',
    topic: 'Durvekamiśra’s Dharmottarapradīpa & Hetubinduṭīkāloka',
    sourceAnchor: 'Durvekamiśra, Dharmottarapradīpa',
    stem: 'Who composed the Dharmottarapradīpa—a key surviving Sanskrit sub-commentary preserving both Dharmakīrti’s Nyāyabindu and Dharmottara’s Nyāyabinduṭīkā against Nyāya–Mīmāṃsā critiques?',
    options: [
      'Durvekamiśra (10th–11th century CE, disciple of Jitāri).',
      'Kumārila Bhaṭṭa.',
      'Nāgārjuna.',
      'Buddhaghosa.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Durvekamiśra (late 10th/early 11th c. CE) authored both *Dharmottarapradīpa* (on NBT) and *Hetubinduṭīkāloka* (on Arcaṭa’s *Hetubinduṭīkā*), defending the Kashmiri/Dharmottara *pramāṇa* tradition in original Sanskrit.',
    teachingTakeaway:
      'Durvekamiśra is a prime witness in surviving Sanskrit to post-Dharmottara debates with Vācaspati and Jayanta.',
    distractorAnalysis: {
      1: {
        trapName: 'Opponent Mix-Up',
        whyTempting: 'Major Mīmāṃsā figure.',
        refutation: 'Kumārila preceded Dharmottara by over a century and opposed Buddhism.',
      },
      2: {
        trapName: 'Chronological Anachronism',
        whyTempting: 'Major Buddhist philosopher.',
        refutation: 'Nāgārjuna lived ~500–600 years before Dharmottara.',
      },
      3: {
        trapName: 'Theravāda Mix-Up',
        whyTempting: 'Major Pāli commentator.',
        refutation: 'Buddhaghosa wrote *Visuddhimagga* in 5th-c. Sri Lanka.',
      },
    },
  },
  {
    id: 'pram-q100',
    number: 100,
    tier: 'Basic',
    subfield: 'two-pramana-dualism',
    topic: 'Dignāga’s Historical Role & Works',
    sourceAnchor: 'Dignāga, Pramāṇasamuccaya, Hetucakraḍamaru, Ālambanaparīkṣā',
    stem: 'Which four Sanskrit works are securely attributed to Dignāga (c. 480–540 CE) as foundational pillars of Buddhist epistemology and logic?',
    options: [
      'Pramāṇasamuccaya (with Vṛtti), Hetucakraḍamaru, Nyāyamukha, and Ālambanaparīkṣā.',
      'Mūlamadhyamakakārikā, Vigrahavyāvartanī, Ratnāvalī, and Śūnyatāsaptati.',
      'Visuddhimagga, Atthasālinī, Papañcasūdanī, and Kathāvatthu.',
      'Pramāṇavārttika, Nyāyabindu, Santānāntarasiddhi, and Sambandhaparīkṣā.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Dignāga authored *Pramāṇasamuccaya* (his late masterwork synthesizing his earlier texts), *Hetucakraḍamaru*, *Nyāyamukha*, and *Ālambanaparīkṣā* (plus *Traikālyaparīkṣā* and *Hastavālaprakaraṇa*).',
    teachingTakeaway:
      'Keep Dignāga’s canon distinct from Nāgārjuna’s (Suite 10), Buddhaghosa’s (Suite 6), and Dharmakīrti’s (PV/NB).',
    distractorAnalysis: {
      1: {
        trapName: 'Nāgārjuna Canon Trap',
        whyTempting: 'All famous Mahāyāna philosophical texts.',
        refutation: 'Those are Nāgārjuna’s Madhyamaka works.',
      },
      2: {
        trapName: 'Theravāda Canon Trap',
        whyTempting: 'Major Buddhist treatises.',
        refutation: 'Those belong to Theravāda Abhidhamma/commentaries.',
      },
      3: {
        trapName: 'Dharmakīrti Canon Trap',
        whyTempting: 'Same school, next century!',
        refutation: 'Those four were written by *Dharmakīrti*, Dignāga’s great successor.',
      },
    },
  },
  {
    id: 'pram-q101',
    number: 101,
    tier: 'Basic',
    subfield: 'svalaksana-samanyalaksana',
    topic: 'Dignāga’s Fivefold Grammatical Analysis of Kalpanā',
    sourceAnchor: 'Dignāga, Pramāṇasamuccaya 1.3d & Vṛtti',
    stem: 'In Pramāṇasamuccaya 1.3d, Dignāga defines conceptual construction (kalpanā) as association with name (nāman), universal (jāti), quality (guṇa), action (kriyā), and substance (dravya). Which Sanskrit example illustrates *dravya-kalpanā* (substance-association)?',
    options: [
      '"Dittha" (a bare proper name attached to an individual).',
      '"Daṇḍin" ("staff-bearer"—identifying someone via an associated substance/possession).',
      '"Śukla" ("white"—qualifying a thing by an attributed quality).',
      '"Pācaka" ("cook"—identifying an agent by an action).',
    ],
    correctIndex: 1,
    correctExplanation:
      'In PS 1.3d and Vṛtti, Dignāga gives five classical grammatical examples of *kalpanā*: *nāman* ("Dittha"), *jāti* ("cow"), *guṇa* ("white" / *śukla*), *kriyā* ("cook" / *pācaka*), and *dravya* ("staff-bearer" / *daṇḍin* or "horned" / *viṣāṇin*), matching Pāṇinian/Vaiśeṣika categories.',
    teachingTakeaway:
      'Dignāga’s fivefold list shows that *every* nominal classification—even proper names and possessive adjectives—contaminates bare perceptual immediacy.',
    distractorAnalysis: {
      0: {
        trapName: 'Nāma-Kalpanā Mix-Up',
        whyTempting: 'Dittha is the famous PS 1.3d example, just for the first category.',
        refutation: '"Dittha" illustrates *nāma-kalpanā* (proper-name association), not *dravya-kalpanā*.',
      },
      2: {
        trapName: 'Guṇa-Kalpanā Mix-Up',
        whyTempting: 'Also one of Dignāga’s five examples.',
        refutation: '"White" (*śukla*) illustrates *guṇa-kalpanā* (quality association).',
      },
      3: {
        trapName: 'Kriyā-Kalpanā Mix-Up',
        whyTempting: 'Also one of Dignāga’s five examples.',
        refutation: '"Cook" (*pācaka*) illustrates *kriyā-kalpanā* (action association).',
      },
    },
  },
  {
    id: 'pram-q102',
    number: 102,
    tier: 'Intermediate',
    subfield: 'two-pramana-dualism',
    topic: 'Rejection of Nyāya Recognition (Pratyabhijñā)',
    sourceAnchor: 'Dharmakīrti, Pramāṇavārttika Pratyakṣa; Ratnakīrti, Kṣaṇabhaṅgasiddhi',
    stem: 'Realists cite perceptual recognition ("This is that same Devadatta I saw yesterday") to argue that perception directly grasps persisting identity. How does Dharmakīrti analyze *pratyabhijñā*?',
    options: [
      'As pure *mānasapratyakṣa* directly apprehending yesterday’s past moment.',
      'As an unerring *svabhāva-hetu* proving permanent soul substance.',
      'As a composite *vikalpa* (conceptual synthesis) fusing a present perceptual image with a memory trace (saṃskāra) of a past cognition, not pure pratyakṣa.',
      'As a form of *upamāna* (comparison) valid only for human beings.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Because sensory perception grasps only the present momentary *svalakṣaṇa* in immediate contact, it cannot reach yesterday’s perished instant. Recognition ("this is that") is an error-prone *savikalpaka* judgment synthesized from present seeing plus memory traces (*vāsanā/saṃskāra*).',
    teachingTakeaway:
      'For Pramāṇa Buddhists, "sameness" across time is always a conceptual overlay (*adhyavasāya*), never an item found in raw perception.',
    distractorAnalysis: {
      0: {
        trapName: 'Mānasapratyakṣa Overstretch',
        whyTempting: 'Mānasapratyakṣa is a real mental perception category in NB 1.9.',
        refutation: 'Mānasapratyakṣa is non-conceptual and limited to the immediately following moment, never reaching yesterday or producing "that = this" judgments.',
      },
      1: {
        trapName: 'Permanent-Self Trap',
        whyTempting: 'Matches the Nyāya/Mīmāṃsā conclusion from recognition.',
        refutation: 'Dharmakīrti rejects persisting substances; similarity across a causal series (*santāna*) explains why recognition occurs without real identity.',
      },
      3: {
        trapName: 'Upamāna Misattribution',
        whyTempting: 'Recognition involves comparing past and present.',
        refutation: 'Buddhist epistemologists reject *upamāna* as an independent pramāṇa and classify recognition under conceptual *kalpanā*.',
      },
    },
  },
  {
    id: 'pram-q103',
    number: 103,
    tier: 'Advanced',
    subfield: 'two-pramana-dualism',
    topic: 'Sensory Errors & Optical Illusions in Dharmakīrti',
    sourceAnchor: 'Dharmakīrti, Nyāyabindu 1.4 & Pramāṇaviniścaya 1.4; Dharmottara, NBT',
    stem: 'In Nyāyabindu 1.4, Dharmakīrti cites *timira* (ocular floaters/cataracts), rapid whirling (*āśubhramaṇa* creating a fire-circle), traveling by boat (*nauyāna* seeing moving trees), and bile disturbance (*saṃkṣobha*) as examples of *bhrānta* (erroneous) cognition. Why couldn’t Dignāga’s bare *kalpanāpoḍha* alone exclude all of them?',
    options: [
      'Because these illusions occur directly at the pre-conceptual sensory level—appearances distorted by physical/physiological defects before any word or concept is applied.',
      'Because Dignāga explicitly classified optical illusions as valid *mānasapratyakṣa*.',
      'Because *timira* and *nauyāna* are actually valid inferences rather than perceptions.',
      'Because Dignāga believed physical senses never misfire unless possessed by demons.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Wait until you see a fire-circle (*alātacakra*) or double moon (*dvicandra*): even if you know conceptually that there is only one moon, the *non-conceptual visual appearance itself* shows two moons. Thus *kalpanāpoḍha* alone fails to bar non-conceptual sensory error, motivating Dharmakīrti’s *abhrānta*.',
    teachingTakeaway:
      'Knowing an illusion is an illusion doesn’t make the perceptual appearance vanish—proving sensory error can be strictly pre-conceptual (*avikalpaka*).',
    distractorAnalysis: {
      1: {
        trapName: 'Mānasapratyakṣa Confusion',
        whyTempting: 'Distinguishes sensory vs. mental levels.',
        refutation: 'Dignāga never called *timira* valid *mānasapratyakṣa*; he assumed the *pratyakṣābhāsa* section of PS 1.7cd–8ab already handled sensory errors.',
      },
      2: {
        trapName: 'Inference Misclassification',
        whyTempting: 'Moving shores involve misjudging motion.',
        refutation: 'Dharmakīrti treats the raw visual appearance of moving trees from a boat as non-conceptual sensory distortion, though *saṃvāda* fails when acting on it.',
      },
      3: {
        trapName: 'Naïve Sense-Infallibility',
        whyTempting: 'Some commentators try to defend Dignāga as thinking senses are pure.',
        refutation: 'PS 1.7cd–8ab explicitly discusses *timira* and *bhrānti* as *pratyakṣābhāsa* (pseudo-perception), though Dharmakīrti found PS 1.3c’s brief definition incomplete.',
      },
    },
  },
  {
    id: 'pram-q104',
    number: 104,
    tier: 'Expert',
    subfield: 'two-pramana-dualism',
    topic: 'Yogācāra Tension Around Dharmakīrti’s Abhrānta',
    sourceAnchor: 'Dharmakīrti, Pramāṇavārttika Pratyakṣa; Śāntarakṣita, TS 1312–1328; Prajñākaragupta',
    stem: 'Why did later Buddhist commentators split sharply over the meaning of *abhrānta* ("non-erroneous") in Nyāyabindu 1.4 when reconciling Dharmakīrti with Yogācāra *vijñaptimātra*?',
    options: [
      'Because in Yogācāra, *all* ordinary dualistic cognitions of external objects are fundamentally mistaken (bhrānta), forcing commentators like Śāntarakṣita and Dharmottara to specify *how* ordinary perception counts as "non-erroneous" relative to *arthakriyā* or *saṃvṛti*.',
      'Because Yogācāra philosophers insisted that perception must be *savikalpaka* (conceptual) to be non-erroneous.',
      'Because Dharmakīrti later deleted *abhrānta* from *Pramāṇaviniścaya* after converting to Madhyamaka.',
      'Because Jinendrabuddhi proved *abhrānta* was interpolated by Udayana.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In *Pramāṇavārttika* (Yogācāra level), *grāhyagrāhaka* duality itself is an error (*avidyā/bhrānti*). If *abhrānta* meant "free from all ontological illusion," no ordinary person would ever have *pratyakṣa*. Commentators (Dharmottara, Śāntarakṣita, Prajñākaragupta) therefore glossed *abhrānta* contextually as *avisaṃvādaka* (non-deceptive regarding pragmatic *arthakriyā*) at the Sautrāntika tier.',
    teachingTakeaway:
      'One word—*abhrānta*—reveals the tension between Dharmakīrti’s Sautrāntika empiricism and his ultimate Yogācāra non-dualism.',
    distractorAnalysis: {
      1: {
        trapName: 'Savikalpaka Trap',
        whyTempting: 'Nyāya claims *savikalpaka* makes perception determinate.',
        refutation: 'All Buddhist Pramāṇa thinkers—Sautrāntika and Yogācāra alike—hold *pratyakṣa* is *kalpanāpoḍha*.',
      },
      2: {
        trapName: 'Fake Textual History',
        whyTempting: 'Sounds like a philological twist.',
        refutation: '*Pramāṇaviniścaya* 1.4 explicitly retains *abhrāntam*, and Dharmakīrti never converted to Madhyamaka.',
      },
      3: {
        trapName: 'Anachronistic Interpolation Claim',
        whyTempting: 'Jinendrabuddhi does discuss Dignāga vs. Dharmakīrti on *abhrānta*.',
        refutation: 'Udayana lived centuries after Dharmakīrti and had no hand in editing *Nyāyabindu*.',
      },
    },
  },
  {
    id: 'pram-q105',
    number: 105,
    tier: 'Intermediate',
    subfield: 'two-pramana-dualism',
    topic: 'Svataḥprāmāṇya vs. Parataḥprāmāṇya',
    sourceAnchor: 'Śāntarakṣita, Tattvasaṃgraha Ch. 24 (Svataḥprāmāṇyaparīkṣā); Dharmakīrti, PV',
    stem: 'In the great Indian debate on whether epistemic validity (prāmāṇya) is intrinsic (*svataḥ*) or extrinsic (*parataḥ*), what distinct position do Dharmakīrti and Śāntarakṣita defend against Mīmāṃsā and Nyāya?',
    options: [
      'Both validity and invalidity are strictly intrinsic (*svataḥ*); no cognition ever requires verification.',
      'Validity is extrinsic (*parataḥ*) in that confirmation depends on subsequent pragmatic efficacy (*arthakriyā* / *vyavahāra*), though habitual/familiar cognitions (*abhyāsadaśā*) can achieve pragmatic certainty without endless checking.',
      'Only Vedic assertions possess intrinsic validity (*svataḥprāmāṇya*), while sense perceptions are intrinsically invalid.',
      'Validity is strictly impossible (*apramāṇavāda*) because all concepts are erroneous.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Mīmāṃsā defends *svataḥprāmāṇya* (validity is self-established; only falsity is extrinsic) to insulate the Veda from critique. Nyāya defends *parataḥprāmāṇya* (both validity and invalidity are established extrinsically by *pravṛttisāmarthya* / inference). Buddhists likewise reject intrinsic infallibility—arguing in TS Ch. 24 that *both* validity and invalidity are known via causal/pragmatic testing (*parataḥ*) or familiarity (*abhyāsa*), though *svasaṃvedana* itself is self-luminous.',
    teachingTakeaway:
      'Don’t confuse *svasaṃvedana* (cognition knows *that* it occurs intrinsically) with *svataḥprāmāṇya* (Mīmāṃsā’s claim that every cognition is automatically true until disproven).',
    distractorAnalysis: {
      0: {
        trapName: 'Sāṃkhya Extremism',
        whyTempting: 'Classical Indian philosophy charts often pair *svataḥ/svataḥ* as a logical slot.',
        refutation: 'Pure *svataḥ* for both validity and invalidity is associated with Sāṃkhya in doxographies, not Buddhism.',
      },
      2: {
        trapName: 'Mīmāṃsā Hybrid Trap',
        whyTempting: 'Describes Mīmāṃsā’s ultimate theological motivation.',
        refutation: 'Buddhists fiercely attack Vedic *svataḥprāmāṇya* in PV Pramāṇasiddhi and TS.',
      },
      3: {
        trapName: 'Skeptical Nihilism',
        whyTempting: 'Confuses Buddhist critique of conceptual superimposition with global skepticism.',
        refutation: 'Dharmakīrti insists *avisaṃvādaka* cognition is genuinely *pramāṇa*.',
      },
    },
  },
  {
    id: 'pram-q106',
    number: 106,
    tier: 'Basic',
    subfield: 'svalaksana-samanyalaksana',
    topic: 'Four Criteria of Svalakṣaṇa in Nyāyabindu',
    sourceAnchor: 'Dharmakīrti, Nyāyabindu 1.12–16',
    stem: 'In Nyāyabindu 1.12–16, Dharmakīrti identifies four distinguishing marks of a unique particular (*svalakṣaṇa*). Which set accurately lists them?',
    options: [
      'Eternal endurance, spatial ubiquity, verbal expressibility, and inherence in universals.',
      'Causal efficacy (arthakriyāsāmarthya), variation in phenomenal clarity by proximity (sannidhānāsannidhānābhyāṃ jñānapratibhāsabheda), total dissimilarity from all others (asādhāraṇa), and inability to be directly named (anabhilāpyatva).',
      'Mental construction, universal applicability, inferential necessity, and dependence on memory.',
      'Partless atomic permanence, resistance to contact, invisibility, and dependence on Īśvara.',
    ],
    correctIndex: 1,
    correctExplanation:
      'NB 1.12–16 characterizes *svalakṣaṇa* as: (1) uniquely its own (dissimilar to everything else), (2) varying in phenomenal vividness depending on proximity/distance (*sannidhānāsannidhāna*), (3) exclusively possessing causal efficacy (*arthakriyāsāmarthya*), and (4) being the sole ultimate reality (*paramārthasat*) grasped by *pratyakṣa* (and thus beyond direct verbal designation).',
    teachingTakeaway:
      'Notice the empirical test in NB 1.13: walk closer to a campfire—the *clarity* of your visual image grows sharper. Concepts don’t get blurrier when you walk ten feet back!',
    distractorAnalysis: {
      0: {
        trapName: 'Nyāya Universal Confusion',
        whyTempting: 'Lists textbook metaphysical traits—just of the *opposite* category.',
        refutation: 'Those describe eternal Nyāya universals (*jāti*), which Dharmakīrti rejects.',
      },
      2: {
        trapName: 'Sāmānyalakṣaṇa Inversion',
        whyTempting: 'All four are authentic NB concepts—for *sāmānyalakṣaṇa*.',
        refutation: 'Those characterize conceptual *vikalpa* / *sāmānyalakṣaṇa*, not *svalakṣaṇa*.',
      },
      3: {
        trapName: 'Vaiśeṣika Atomism Trap',
        whyTempting: 'Buddhists engage atomism in *Ālambanaparīkṣā*.',
        refutation: 'Dharmakīrti denies eternal atoms (*nitya-paramāṇu*) and creator gods (*Īśvara*).',
      },
    },
  },
  {
    id: 'pram-q107',
    number: 107,
    tier: 'Intermediate',
    subfield: 'svalaksana-samanyalaksana',
    topic: 'Pre-Verbal Infants & Animals Having Kalpanā',
    sourceAnchor: 'Dharmakīrti, Nyāyabindu 1.5 & Dharmottara, Nyāyabinduṭīkā 1.5',
    stem: 'Why did Dharmakīrti write *abhilāpasaṃsargayogyapratibhāsā pratītiḥ* ("fit/capable [*yogya*] of merging with verbal expression") rather than "actually joined with a Sanskrit or Prakrit word" when defining *kalpanā* in Nyāyabindu 1.5?',
    options: [
      'To explain why speechless newborns and animals still perform conceptual cognitions (like recognizing a breast or avoiding a stick) via latent dispositions (*vāsanā*) even without explicit language.',
      'To prove that animals possess innate knowledge of Sanskrit grammar.',
      'To allow yogis to speak conceptually while remaining in non-conceptual *yogipratyakṣa*.',
      'To restrict *kalpanā* exclusively to trained Vedic grammarians.',
    ],
    correctIndex: 0,
    correctExplanation:
      'If *kalpanā* required an *actual* spoken/thought word (*abhilāpasaṃsarga*), newborn infants and non-human animals would have *only* non-conceptual perception and could never group things into "food" vs. "danger." Adding *yogya* ("fit for / capable of verbal fusion") captures pre-linguistic categorization powered by beginningless *vāsanā*.',
    teachingTakeaway:
      '*Yogya* is Dharmakīrti’s masterstroke separating conceptuality from explicit human vocabulary: a dog recognizing "stick-to-be-avoided" is already doing *kalpanā*.',
    distractorAnalysis: {
      1: {
        trapName: 'Grammatical Nativism Trap',
        whyTempting: 'Bhartṛhari’s *śabdādvaita* links all cognition to *śabda-tattva*.',
        refutation: 'Dharmakīrti rejects Bhartṛhari’s linguistic monism; infants have *aptness* (*yogyatā*), not actual words.',
      },
      2: {
        trapName: 'Yogipratyakṣa Contradiction',
        whyTempting: 'Mentions *yogya* and *yogi*—a classic phonetic/lexical pun trap.',
        refutation: '*Yogya* ("fit/capable") is unrelated to *yogin*; *yogipratyakṣa* is strictly *kalpanāpoḍha*.',
      },
      3: {
        trapName: 'Exclusive Verbalism',
        whyTempting: 'Would follow if *yogya* were *dropped*.',
        refutation: 'Dropping *yogya* is the very flaw Dharmakīrti’s phrasing prevents.',
      },
    },
  },
  {
    id: 'pram-q108',
    number: 108,
    tier: 'Advanced',
    subfield: 'svalaksana-samanyalaksana',
    topic: 'Yogipratyakṣa’s Four Epistemic Stages',
    sourceAnchor: 'Dharmakīrti, Nyāyabindu 1.11 & Dharmottara, Nyāyabinduṭīkā 1.11',
    stem: 'In Nyāyabindu 1.11, Dharmakīrti defines yogic perception (*yogipratyakṣa*) as born from the culmination of intense meditative cultivation (*bhāvanāprakarṣaparyanta*) of a real object (*bhūtārtha*). How does Dharmottara detail the progression from conceptual study to direct yogic sight?',
    options: [
      'Through instantaneous grace (*prasāda*) from Īśvara bypassing all conceptual preparation.',
      'Through three progressive levels of meditative vividness (*sphuṭābhatā*): beginning with conceptual hearing/reflection (*śruta/cintā*), sharpening into near-vividness (*prāyaḥ sphuṭābhatā*), and culminating when conceptual construction drops away into crystal-clear direct vision (*kalpanāpoḍha*).',
      'Through memorizing all nine cells of the *Hetucakra* until concepts become eternal universals.',
      'Through shutting down *svasaṃvedana* completely so consciousness turns insentient.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Dharmakīrti and Dharmottara trace *yogipratyakṣa* as a non-mystical psychological transformation: first one verifies a truth (*bhūtārtha*, such as momentariness or the Four Noble Truths) via *pramāṇa* (scripture + inference), then repeatedly meditates (*bhāvanā*) until the mental image grows so vivid (*sphuṭābha*)—like the hallucination of a lovesick man, except grounded in reality (*bhūtārtha*)—that conceptuality falls away.',
    teachingTakeaway:
      'Notice Dharmakīrti’s daring analogy in PV Pratyakṣa 281–286: intense passion/grief can turn a mere thought into a vivid hallucination; *yogipratyakṣa* uses that exact same psychological engine on *verified truth*.',
    distractorAnalysis: {
      0: {
        trapName: 'Theistic Grace Trap',
        whyTempting: 'Common in Nyāya–Yoga discussions of *ārṣajñāna*.',
        refutation: 'Dharmakīrti rejects Īśvara and treats yogic vision as a causally lawful psychological cultivation (*bhāvanā*).',
      },
      2: {
        trapName: 'Eternal Universal Trap',
        whyTempting: 'Mentions *Hetucakra*.',
        refutation: 'Yogic perception grasps *svalakṣaṇa* reality directly, never eternal universals.',
      },
      3: {
        trapName: 'Insentient Trance Trap',
        whyTempting: 'Confuses *nirodhasamāpatti* with *yogipratyakṣa*.',
        refutation: '*Yogipratyakṣa* is maximally luminous cognition (*sphuṭābha*), not unconscious cessation.',
      },
    },
  },
  {
    id: 'pram-q109',
    number: 109,
    tier: 'Expert',
    subfield: 'svalaksana-samanyalaksana',
    topic: 'Mānasapratyakṣa Time-Lag & Causation',
    sourceAnchor: 'Dharmakīrti, Nyāyabindu 1.9; Dharmottara, NBT 1.9; Prajñākaragupta, PVA',
    stem: 'Why does Dharmakīrti insist in Nyāyabindu 1.9 that *mānasapratyakṣa* (mental perception) takes as its object the *immediately following second moment* of the external object rather than the exact first moment grasped by sensory perception?',
    options: [
      'Because if mental perception grasped the exact first moment already grasped by sensory perception, it would be redundant (*gṛhītagrāhi*) and fail Dharmakīrti’s "uncomprehended object" (*ajñātārtha*) requirement for pramāṇa.',
      'Because sensory organs destroy the first moment before consciousness can exist.',
      'Because the first moment is a universal (*sāmānyalakṣaṇa*) and only the second moment is a *svalakṣaṇa*.',
      'Because *mānasapratyakṣa* operates only during dreamless sleep.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In NB 1.9, *mānasapratyakṣa* arises with the immediately preceding sensory perception as its *samanantarapratyaya* (equal-immediate condition) and the *immediately contiguous second moment* (*svaviṣayānantaraviṣayasahakāri*) of the external series as its *ālambana*. Since Dharmakīrti requires *pramāṇa* to reveal a novel (*ajñāta*) datum, grasping the second instant prevents redundancy while bridging sensation to conceptual memory.',
    teachingTakeaway:
      'Dharmakīrti’s *mānasapratyakṣa* is razor-thin: non-conceptual, unobservable by ordinary introspection, postulated by causal-epistemic theory to link sense to mind without violating novelty (*ajñātārtha*).',
    distractorAnalysis: {
      1: {
        trapName: 'Destructive-Organ Fallacy',
        whyTempting: 'Moments do perish immediately.',
        refutation: 'Moments perish spontaneously (*nirhetuka-vināśa*), not because sense organs destroy them.',
      },
      2: {
        trapName: 'Flipped Polarity Trap',
        whyTempting: 'Reverses the ontological status of moments.',
        refutation: 'Every real external moment in the continuum is a *svalakṣaṇa*.',
      },
      3: {
        trapName: 'Sleep-State Confusion',
        whyTempting: 'Mental activity happens in dreams.',
        refutation: '*Mānasapratyakṣa* accompanies waking sensory perception immediately (and requires non-erroneousness).',
      },
    },
  },
  {
    id: 'pram-q110',
    number: 110,
    tier: 'Intermediate',
    subfield: 'apoha-semantics',
    topic: 'Paryudāsa vs. Prasajya Negation in Apoha',
    sourceAnchor: 'Śāntarakṣita, Tattvasaṃgraha 1004–1014; Kamalaśīla, TSP; Ratnakīrti, Apohasiddhi',
    stem: 'How do Śāntarakṣita and Kamalaśīla deploy the Sanskrit grammatical distinction between *paryudāsa-pratiṣedha* (nominally bound/term negation) and *prasajya-pratiṣedha* (propositional/verb-bound negation) to defend *apoha*?',
    options: [
      'They argue *apoha* uses strictly *prasajya* ("mere absence of everything") so words convey zero mental content.',
      'They show that *apoha* primarily conveys a positive mental reflection (*pratibimba*) via *paryudāsa* ("what is distinct from non-cow") while *prasajya* ("this is not a non-cow") operates at the level of secondary logical exclusion, avoiding pure vacuity.',
      'They reject both types of negation and adopt Nyāya’s *samavāya* (inherence) of universals.',
      'They restrict *paryudāsa* to Madhyamaka emptiness and *prasajya* to Vedic ritual injunctions.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Kumārila mocked *apoha* by reading it as pure *prasajya* negation ("nothingness"). Śāntarakṣita (TS 1004ff.) clarifies that verbal comprehension directly produces a positive conceptual image (*buddhyākāra / pratibimba*) functioning as *paryudāsa* (excluding others while presenting a concrete mental likeness), with *prasajya* negation implicit in analytical reflection.',
    teachingTakeaway:
      'Think of "non-smoker" (*paryudāsa* = a person who doesn’t smoke) vs. "there is no smoke" (*prasajya* = bare denial). *Apoha* isn’t mere void—it carves out a positive silhouette.',
    distractorAnalysis: {
      0: {
        trapName: 'Prasajya Caricature Trap',
        whyTempting: 'Many introductory summaries equate *apoha* with pure negation.',
        refutation: 'That is Kumārila’s caricature—and precisely what Śāntarakṣita and Ratnakīrti refute.',
      },
      2: {
        trapName: 'Nyāya Capitulation Trap',
        whyTempting: 'Mentions *samavāya*.',
        refutation: 'Śāntarakṣita writes a massive refutation of *jāti* and *samavāya* in *Tattvasaṃgraha*.',
      },
      3: {
        trapName: 'Madhyamaka–Mīmāṃsā Swap',
        whyTempting: 'Prasajya negation is indeed famous in Prāsaṅgika Madhyamaka, and both terms come from Mīmāṃsā/Vyākaraṇa.',
        refutation: 'In *TS Śabdārthaparīkṣā*, Śāntarakṣita actively employs both grammatical modes inside Buddhist *apoha* semantics.',
      },
    },
  },
  {
    id: 'pram-q111',
    number: 111,
    tier: 'Advanced',
    subfield: 'apoha-semantics',
    topic: 'One-in-Many Paradox Against Real Universals',
    sourceAnchor: 'Dharmakīrti, Pramāṇavārttika Svārthānumāna; Śāntarakṣita, TS Sāmānyaparīkṣā',
    stem: 'When Nyāya–Vaiśeṣika realists claim a single eternal universal *gotva* ("cowness") resides wholly in each individual cow via inherence (*samavāya*), what devastating mereological dilemma does Dharmakīrti press?',
    options: [
      'Either *gotva* resides *wholly* in Cow A (leaving none for Cow B, or multiplying one universal into many) OR it resides *partially* in each cow (contradicting the claim that universals are partless and eternal).',
      'If *gotva* exists, then cows must be invisible to *pratyakṣa* because universals have no color.',
      'If *gotva* exists, then *hetucakra* Cell 2 becomes invalid.',
      'If *gotva* exists, then calves could never be born because eternal entities prevent motion.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Dharmakīrti’s dilemma cuts cleanly: an eternal universal (*sāmānya*) is supposedly one (*eka*), partless (*niravayava*), and eternal (*nitya*). If all of *gotva* is in Spot, how can it simultaneously be in Daisy across the field? If part is in Spot and part in Daisy, it has parts and is composite/impermanent. Moreover, where was *gotva* before a calf was born—did it travel there, or sit in empty space?',
    teachingTakeaway:
      'The "One-in-Many" problem isn’t just Western Platonism—Dharmakīrti and Śāntarakṣita forged Indian philosophy’s sharpest razor against realist universals.',
    distractorAnalysis: {
      1: {
        trapName: 'Visibility Non-Sequitur',
        whyTempting: 'Dharmakīrti does say universals aren’t grasped by *pratyakṣa*, but Nyāya claims they *are* perceived.',
        refutation: 'The core logical/mereological refutation rests on the whole/part and locus-movement paradoxes, not colorlessness.',
      },
      2: {
        trapName: 'Logic-Irrelevance Trap',
        whyTempting: 'Uses technical jargon.',
        refutation: 'Hetucakra Cell 2 governs formal reason distribution, not the mereology of *jāti*.',
      },
      3: {
        trapName: 'Zeno-Style Motion Trap',
        whyTempting: 'Dharmakīrti does ask *how* a universal enters a newborn calf (*āgati/anāgati*), which is a famous sub-argument.',
        refutation: 'It doesn’t claim calves cannot be born—it shows the realist cannot coherently explain how an immobile eternal *jāti* suddenly connects to a newly produced calf.',
      },
    },
  },
  {
    id: 'pram-q112',
    number: 112,
    tier: 'Expert',
    subfield: 'apoha-semantics',
    topic: 'Samavāya Infinite Regress Critique',
    sourceAnchor: 'Dharmakīrti, Sambandhaparīkṣā 4; Śāntarakṣita, TS 774–790',
    stem: 'To explain how a universal (*cowness*) sticks to an individual cow, Nyāya–Vaiśeṣika posits a real external relation called inherence (*samavāya*). How does Dharmakīrti’s *Sambandhaparīkṣā* reduce *samavāya* to absurdity?',
    options: [
      'By showing *samavāya* cannot exist without a second *samavāya* to link it to the cow and cowness—and if *samavāya* needs no second relation to relate, then the cow and cowness needed no *samavāya* in the first place.',
      'By proving *samavāya* is identical to Buddhist *pratītyasamutpāda*.',
      'By claiming *samavāya* exists only in the mind of Īśvara and cannot be perceived.',
      'By conceding *samavāya* is real for qualities (*guṇa*) while denying it for universals (*jāti*).',
    ],
    correctIndex: 0,
    correctExplanation:
      'In *Sambandhaparīkṣā* (cf. Bradley’s Regress), Dharmakīrti traps the realist in a fork: if two distinct realities (cow and cowness) require a third real entity (*samavāya*) to relate them, then *samavāya*—being distinct from both—requires a *fourth* relation to connect *samavāya* to the cow, ad infinitum (*anavasthā*). If Vaiśeṣika stops the regress by declaring *samavāya* "self-relating" (*svataḥ*), why wasn’t the cow-cowness pair self-relating without *samavāya*?',
    teachingTakeaway:
      'Dharmakīrti anticipated F.H. Bradley’s famous "relational regress" by over twelve centuries in *Sambandhaparīkṣā*!',
    distractorAnalysis: {
      1: {
        trapName: 'False Syncretism Trap',
        whyTempting: 'Both involve connection/dependence.',
        refutation: 'Buddhism treats *pratītyasamutpāda* as sequential causal conditioning among momentary events, never an eternal ontological glue linking substances and universals.',
      },
      2: {
        trapName: 'Īśvara Red-Herring',
        whyTempting: 'Nyāya–Vaiśeṣika is theistic.',
        refutation: 'The *Sambandhaparīkṣā* refutation is purely structural (relational regress and causal dependence), not based on *Īśvara*.',
      },
      3: {
        trapName: 'Halfway Concession Trap',
        whyTempting: 'Sounds nuanced.',
        refutation: 'Dharmakīrti rejects *all* hypostatized real relations (*sambandha*)—whether *saṃyoga* or *samavāya*.',
      },
    },
  },
  {
    id: 'pram-q113',
    number: 113,
    tier: 'Intermediate',
    subfield: 'apoha-semantics',
    topic: 'Ekapratyavamarśa (Unified Conceptual Recognition)',
    sourceAnchor: 'Dharmakīrti, Pramāṇavārttika Svārthānumāna 73–75 & 108–112',
    stem: 'In *Pramāṇavārttika*, how does Dharmakīrti explain why entirely unique medicinal herbs (or cows) evoke one unified concept/word ("fever-cure" or "cow") without sharing any real Platonic/Nyāya universal?',
    options: [
      'Through shared *causal potency* (*ekārthakriyā*): distinct particulars produce a single type of practical effect (e.g., curing fever or giving milk), prompting a single unified conceptual judgment (*ekapratyavamarśa*).',
      'Through a subtle ethereal vibration (*śabda-brahman*) emanating from the herbs into the listener’s ears.',
      'Through arbitrary royal decree (*rājājñā*) unsupported by any natural causal regularity.',
      'Through *mānasapratyakṣa* directly inspecting the common universal inside the herbs.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Dharmakīrti’s brilliant naturalistic move (PV Svārtha 73–75): distinct particular herbs—sharing zero metaphysical common entity—each independently possess the causal capacity to cure fever (*ekakāryakāritva*). Experiencing similar effects triggers a single unifying mental judgment (*ekapratyavamarśa*) that projects a constructed commonality (*apoha*).',
    teachingTakeaway:
      'Dharmakīrti grounds categories in **similar causal outputs** rather than shared inner essences: things belong together because of what they *do*, not because of a ghost-universal inside them.',
    distractorAnalysis: {
      1: {
        trapName: 'Bhartṛhari Linguistic Monism',
        whyTempting: 'A famous rival Indian philosophy of language.',
        refutation: '*Śabda-brahman* is Bhartṛhari’s non-Buddhist Grammarian metaphysics.',
      },
      2: {
        trapName: 'Pure Conventionalism Caricature',
        whyTempting: 'Buddhists do emphasize convention (*saṃketa*).',
        refutation: 'While word-choice is conventional, Dharmakīrti grounds *why* certain particulars are grouped together in real causal capacities (*arthakriyā*), avoiding sheer arbitrariness.',
      },
      3: {
        trapName: 'Realist Perception Trap',
        whyTempting: 'Uses a real Buddhist term (*mānasapratyakṣa*).',
        refutation: 'There is no common universal inside the herbs to inspect.',
      },
    },
  },
  {
    id: 'pram-q114',
    number: 114,
    tier: 'Advanced',
    subfield: 'apoha-semantics',
    topic: 'Ratnakīrti’s Critique of Sequential "First Positive, Then Negative" Apoha',
    sourceAnchor: 'Ratnakīrti, Apohasiddhi; Jñānaśrīmitra, Apohaprakaraṇa',
    stem: 'In *Apohasiddhi*, why does Ratnakīrti reject *both* the pure negationist (*nivṛttimātra*) and the "two-stage sequential" (*vidhivādin*: first grasp a positive image, then afterwards exclude non-cows) interpretations of *apoha*?',
    options: [
      'Because phenomenological introspection proves that understanding "cow" happens in a single cognitive flash where positive appearance and exclusion of non-cow are mutually qualifying (*anyāpohaviśiṣṭo vidhiḥ*)—just as seeing a blue lotus grasps blue-and-lotus simultaneously.',
      'Because sequential cognition would prove that universals are eternal and unproduced.',
      'Because Ratnakīrti denied that words produce any mental image (*pratibimba*) at all.',
      'Because Ratnakīrti held that only *mantras*, not ordinary nouns, work by *apoha*.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In *Apohasiddhi*, Ratnakīrti argues against Kumārila and rival Buddhist interpreters alike: nobody hears "cow" and thinks in two separate steps ("Step 1: pure positive cow; Step 2: oh, exclude horses!"). Nor do we experience bare nothingness. Instead, the word delivers a **single cognitive act** whose positive phenomenal content is *internally qualified by* exclusion (*anyāpohaviśiṣṭo vidhiḥ*).',
    teachingTakeaway:
      'Ratnakīrti’s formula *anyāpohaviśiṣṭo vidhiḥ* ("a positive affirmation qualified by exclusion of others") represents the peak synthesis of five centuries of *apoha* debate.',
    distractorAnalysis: {
      1: {
        trapName: 'Reversed Consequence Trap',
        whyTempting: 'Universals are indeed at stake.',
        refutation: 'Ratnakīrti’s objection to the two-step model is phenomenological and semantic (no two-step awareness occurs; and a bare "positive cow" prior to exclusion would smuggle in a real universal).',
      },
      2: {
        trapName: 'Image-Denial Trap',
        whyTempting: 'Confuses Ratnakīrti with *nirākāra* Ratnākaraśānti.',
        refutation: 'Ratnakīrti is a *Sākāravādin* who explicitly affirms mental images (*ākāra*) in conceptual and perceptual cognition.',
      },
      3: {
        trapName: 'Mantra-Restriction Trap',
        whyTempting: 'Pāla Buddhists practiced Tantric mantra alongside logic.',
        refutation: '*Apohasiddhi* is a general treatise on all conceptual words (*śabda*), not restricted to mantras.',
      },
    },
  },
  {
    id: 'pram-q115',
    number: 115,
    tier: 'Basic',
    subfield: 'trairupya-hetucakra',
    topic: 'Complete Classification of Hetucakra Cells',
    sourceAnchor: 'Dignāga, Hetucakraḍamaru',
    stem: 'In Dignāga’s 3×3 *Hetucakraḍamaru* (9 combinations of *sapakṣa* [All / None / Some] × *vipakṣa* [All / None / Some]), which two cells contain **contradictory** (*viruddha*) reasons?',
    options: [
      'Cells 2 and 8.',
      'Cells 4 and 6.',
      'Cells 1 and 9.',
      'Cell 5 alone.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In the *Hetucakra* layout (Row 1 = All sapakṣa, Row 2 = No sapakṣa, Row 3 = Some sapakṣa; Col 1 = All vipakṣa, Col 2 = No vipakṣa, Col 3 = Some vipakṣa): Cell 2 (All sapakṣa, No vipakṣa) and Cell 8 (Some sapakṣa, No vipakṣa) are valid (*saddhetu*); Cell 4 (No sapakṣa, All vipakṣa) and Cell 6 (No sapakṣa, Some vipakṣa) are contradictory (*viruddha*), proving the *opposite* of the thesis!',
    teachingTakeaway:
      'Memorize the *Hetucakra* symmetry: Middle Column (Col 2, zero vipakṣa) holds Valid (2, 8) and *Asādhāraṇa* (5); Middle Row (Row 2, zero sapakṣa) holds *Viruddha* (4, 6) and *Asādhāraṇa* (5).',
    distractorAnalysis: {
      0: {
        trapName: 'Valid-Cell Inversion',
        whyTempting: 'Cells 2 and 8 are the other famous symmetric pair.',
        refutation: 'Cells 2 and 8 are the two **valid** (*saddhetu*) cells, not contradictory.',
      },
      2: {
        trapName: 'Inconclusive Corners Trap',
        whyTempting: 'Symmetric corner cells.',
        refutation: 'Cells 1, 3, 7, and 9 (plus Cell 5) are **inconclusive** (*anaikāntika*), because the reason appears in both sapakṣa and vipakṣa (or neither).',
      },
      3: {
        trapName: 'Center-Cell Misclassification',
        whyTempting: 'Cell 5 has zero sapakṣa too!',
        refutation: 'Because Cell 5 also has *zero* vipakṣa, it does not prove the opposite thesis; Dignāga classifies Cell 5 as *asādhāraṇa-anaikāntika* (uniquely inconclusive).',
      },
    },
  },
  {
    id: 'pram-q116',
    number: 116,
    tier: 'Intermediate',
    subfield: 'trairupya-hetucakra',
    topic: 'Hetucakra Cell 7 Example & Diagnosis',
    sourceAnchor: 'Dignāga, Hetucakraḍamaru Cell 7; Nyāyamukha',
    stem: 'Consider the debate argument: "Sound is *not* effort-born (*aprayatnānantarīyaka*) because it is impermanent (*anitya*)." Why does this land in Cell 7 of the *Hetucakra* and fail?',
    options: [
      'Because impermanence occurs in *some* sapakṣas (non-effort-born things like lightning, not eternal space) and *all* vipakṣas (effort-born things like pots are all impermanent), making it inconclusive (*anaikāntika*).',
      'Because impermanence occurs in *no* sapakṣas and *all* vipakṣas, making it contradictory (*viruddha*).',
      'Because sound is actually permanent, violating *pakṣadharmatā*.',
      'Because it is identical to Cell 2 and therefore completely valid.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Here *sādhya* = not effort-born (*aprayatnānantarīyaka*). *Sapakṣa* includes lightning (impermanent) and eternal space/atoms (permanent)—so *anitya* is in **some** sapakṣas. *Vipakṣa* = effort-born things (pots, etc.), all of which are impermanent—so *anitya* is in **all** vipakṣas. Row 3, Col 1 = Cell 7 (*anaikāntika*).',
    teachingTakeaway:
      'Cell 7 and Cell 3 both use *anitya* ("impermanent") on the pair effort-born vs. non-effort-born, flipping which side is *sapakṣa* vs. *vipakṣa*!',
    distractorAnalysis: {
      1: {
        trapName: 'Cell 4 Confusion',
        whyTempting: 'Has "All vipakṣas" in common with Cell 7.',
        refutation: 'Lightning is a non-effort-born impermanent *sapakṣa*, so *anitya* is present in *some* sapakṣas (Row 3), not none (Row 2).',
      },
      2: {
        trapName: 'Pakṣadharmatā Misdiagnosis',
        whyTempting: 'Mīmāṃsakas do dispute sound’s impermanence.',
        refutation: 'Dignāga’s *Hetucakra* evaluates the *anvaya/vyatireka* matrix assuming *pakṣadharmatā* (here argued against a Vaiśeṣika who accepts sound is impermanent).',
      },
      3: {
        trapName: 'Validity Blindspot',
        whyTempting: 'Misses that presence in vipakṣa destroys validity.',
        refutation: 'Being present in *all* vipakṣas (every effort-born pot is impermanent!) completely disqualifies the reason.',
      },
    },
  },
  {
    id: 'pram-q117',
    number: 117,
    tier: 'Advanced',
    subfield: 'trairupya-hetucakra',
    topic: 'Svarūpāsiddha vs. Āśrayāsiddha Fallacies',
    sourceAnchor: 'Dharmakīrti, Nyāyabindu 3.60–68; Mokṣākaragupta, Tarkabhāṣā',
    stem: 'In Nyāyabindu 3, Dharmakīrti classifies subtypes of *asiddha* (unestablished *pakṣadharmatā*). How does *āśrayāsiddha* ("unestablished locus/subject") differ from *svarūpāsiddha* ("unestablished in its own nature")?',
    options: [
      'In *āśrayāsiddha*, the subject (*pakṣa*) itself is non-existent for at least one debater (e.g., arguing to a Buddhist that "The omnipresent Ātman is conscious because..."), whereas in *svarūpāsiddha* the subject exists but the claimed reason clearly does not qualify it (e.g., "Sound is impermanent because it is visible").',
      'In *āśrayāsiddha*, the reason is valid in private inference (*svārtha*) but unestablished in public debate (*parārtha*).',
      'In *svarūpāsiddha*, the debater forgets to state the *dṛṣṭānta* (example), whereas in *āśrayāsiddha* the *dṛṣṭānta* is false.',
      'There is no difference; both terms are synonymous names for Cell 5 of the *Hetucakra*.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In *svarūpāsiddha* ("unestablished in nature"), the subject (sound) is accepted by both parties, but the reason (*cākṣuṣatva*, "visibility") manifestly does not belong to sound. In *āśrayāsiddha* ("unestablished substrate"), the very *subject* of the thesis—like "the sky-lotus" or "the Nyāya eternal Ātman" when debating a Buddhist—has no commonly accepted existence (*ubhayasiddha*), so no property can validly qualify it.',
    teachingTakeaway:
      '*Āśrayāsiddha* is why Buddhists can’t prove properties of a non-existent "self" directly—they must use *dharmigrāhaka* / *prasaṅga* or reframe the subject as a *concept*.',
    distractorAnalysis: {
      1: {
        trapName: 'Svārtha/Parārtha Mix-Up',
        whyTempting: 'Distinguishes private vs. public inference.',
        refutation: 'Both *āśrayāsiddha* and *svarūpāsiddha* break *pakṣadharmatā* in either mode (though *anyatarāsiddha* specifically marks disagreement between disputants).',
      },
      2: {
        trapName: 'Dṛṣṭāntābhāsa Mix-Up',
        whyTempting: 'Faulty examples are indeed a separate fallacy class in NB 3.',
        refutation: 'Errors in the *dṛṣṭānta* belong to *dṛṣṭāntābhāsa*, not *asiddha* subtypes of the *hetu*.',
      },
      3: {
        trapName: 'Cell 5 Collapse',
        whyTempting: 'Cell 5 is a famous fallacy.',
        refutation: 'Cell 5 is *asādhāraṇa-anaikāntika* (condition 2 failure), whereas *asiddha* is condition 1 (*pakṣadharmatā*) failure.',
      },
    },
  },
  {
    id: 'pram-q118',
    number: 118,
    tier: 'Expert',
    subfield: 'trairupya-hetucakra',
    topic: 'Dharmakīrti’s Vādanyāya Reform of Debate Defeat',
    sourceAnchor: 'Dharmakīrti, Vādanyāya (Points of Defeat in Debate)',
    stem: 'Nyāya Sūtra 5.2 lists 22 distinct *nigrahasthānas* (grounds of defeat in debate, including linguistic slips, hesitation, and shifting topics). How does Dharmakīrti drastically overhaul *nigrahasthāna* in his *Vādanyāya*?',
    options: [
      'He expands the list to 44 grammatical and stylistic errors to defeat Mīmāṃsā scholars on etiquette.',
      'He eliminates all rhetorical/etiquette technicalities and reduces genuine defeat strictly to two epistemic failures: the proponent failing to state a complete valid proof (*asādhanāṅgavacana*) or the opponent pointing out a non-existent fault (*adoṣodbhāvana*).',
      'He abolishes public debate entirely as an unwholesome *vikalpa* incompatible with meditation.',
      'He adopts all 22 Nyāya *nigrahasthānas* verbatim while adding only *viruddhāvyabhicārin*.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In *Vādanyāya*, Dharmakīrti transforms Indian debate from verbal sparring/gotcha-games into pure logical inquiry. Victory or defeat cannot turn on stuttering, repeating a word, or failing to reply within three seconds. The **only** genuine grounds of defeat are logical: (1) for the proponent, failing to supply the valid elements of proof (*asādhanāṅgavacana*—missing *pakṣadharmatā* or *vyāpti*); (2) for the opponent, raising bogus objections (*adoṣodbhāvana*).',
    teachingTakeaway:
      '*Vādanyāya* is Buddhist philosophy’s declaration of intellectual honesty: you don’t lose an argument because you paused for breath, only if your inference lacks validity.',
    distractorAnalysis: {
      0: {
        trapName: 'Hyper-Scholastic Inversion',
        whyTempting: 'Later scholasticism often multiplies lists.',
        refutation: 'Dharmakīrti performs a radical *reduction* from 22 down to 2.',
      },
      2: {
        trapName: 'Quietist Withdrawal Trap',
        whyTempting: 'Some ascetic passages discourage quarrel.',
        refutation: 'Dharmakīrti wrote *Vādanyāya* precisely to *reform* and sharpen philosophical debate.',
      },
      3: {
        trapName: 'Nyāya Borrowing Trap',
        whyTempting: 'Buddhists did borrow some logical terminology.',
        refutation: '*Vādanyāya* is a sustained polemic against Nyāya’s 22 *nigrahasthānas*—and Dharmakīrti explicitly rejected *viruddhāvyabhicārin*.',
      },
    },
  },
  {
    id: 'pram-q119',
    number: 119,
    tier: 'Intermediate',
    subfield: 'trairupya-hetucakra',
    topic: 'Sādharmya vs. Vaidharmya Syllogisms',
    sourceAnchor: 'Dharmakīrti, Nyāyabindu 3.9–26',
    stem: 'In *parārthānumāna* (inference for another), Dharmakīrti recognizes two equivalent two-part proof formulations: *sādharmya* (method of similarity) and *vaidharmya* (method of dissimilarity). Which pair accurately represents them for proving sound is impermanent from being produced (*kṛtaka*)?',
    options: [
      '*Sādharmya*: "Whatever is produced is impermanent, like a pot; sound is produced." / *Vaidharmya*: "Whatever is permanent is not produced, like space; sound is produced."',
      '*Sādharmya*: "Sound is like a pot; pots break." / *Vaidharmya*: "Space has no color; sound has no color."',
      '*Sādharmya*: "All impermanent things are produced." / *Vaidharmya*: "All non-produced things are impermanent."',
      '*Sādharmya* proves only *tādātmya* reasons, while *vaidharmya* proves only *tadutpatti* reasons.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In NB 3.9–26, *sādharmya* states the positive concomitance (*anvaya*: ∀x (Hx → Sx), exemplified by a *sapakṣa* pot) plus *pakṣadharmatā* (Ha). *Vaidharmya* states the contrapositive negative concomitance (*vyatireka*: ∀x (¬Sx → ¬Hx), exemplified by a *vipakṣa* eternal space) plus *pakṣadharmatā* (Ha)—mathematically equivalent via contraposition.',
    teachingTakeaway:
      '*Sādharmya* = Modus Ponens with a positive exemplar; *Vaidharmya* = Modus Tollens with a contrapositive exemplar. Dharmakīrti notes that asserting either properly implies the other.',
    distractorAnalysis: {
      1: {
        trapName: 'Bare Analogy Trap',
        whyTempting: 'Sounds like older pre-Dignāgan analogical reasoning.',
        refutation: 'Dignāga and Dharmakīrti require explicit *vyāpti* (universal concomitance), never bare resemblance.',
      },
      2: {
        trapName: 'Converse Fallacy Trap',
        whyTempting: 'Reverses *hetu* and *sādhya*—a classic formal error.',
        refutation: '"All impermanent things are produced" fails for lightning (in traditional lists) and reverses the direction of *vyāpti*.',
      },
      3: {
        trapName: 'Artificial Split Trap',
        whyTempting: 'Pairs two real dichotomies.',
        refutation: 'Both *sādharmya* and *vaidharmya* apply equally to *svabhāva*, *kārya*, and *anupalabdhi* hetus.',
      },
    },
  },
  {
    id: 'pram-q120',
    number: 120,
    tier: 'Basic',
    subfield: 'dharmakirti-causal-realism',
    topic: 'Structure & Chapter Order of Pramāṇavārttika',
    sourceAnchor: 'Dharmakīrti, Pramāṇavārttika; Devendrabuddhi; Manorathanandin',
    stem: 'Although *Pramāṇavārttika* ("Commentary on the Means of Knowledge") is often read starting with the famous *Pramāṇasiddhi* chapter, what was Dharmakīrti’s actual order of composition—and which is the *only* chapter for which he also wrote an auto-commentary (*Svavṛtti*)?',
    options: [
      'Pratyakṣa was composed first with an auto-commentary; Parārthānumāna was left unfinished.',
      'Svārthānumāna (Inference for Oneself) was composed first along with Dharmakīrti’s own prose *Svavṛtti* (completed later by Devendrabuddhi on the remaining three chapters: Pramāṇasiddhi, Pratyakṣa, and Parārthānumāna).',
      'Pramāṇasiddhi was composed first as a commentary on Nāgārjuna, and Dharmakīrti wrote *Svavṛtti* on all four chapters.',
      'Dharmakīrti wrote only *Nyāyabindu* and never wrote *Pramāṇavārttika*.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Philological and commentarial evidence (including Devendrabuddhi’s *Pañjikā*) confirms that Dharmakīrti first composed the *Svārthānumāna* chapter (Ch. 1 in critical editions like Gnoli’s, Ch. 3 in Tibetan order) together with his brilliant prose auto-commentary (*Svavṛtti*). He then composed *Pramāṇasiddhi*, *Pratyakṣa*, and *Parārthānumāna* in verse, entrusting prose commentary on those three to his pupil Devendrabuddhi.',
    teachingTakeaway:
      'Watch out for chapter numbering in modern citations! In Sanskrit editions (Gnoli/Miyasaka), Ch. 1 = *Svārthānumāna*, Ch. 2 = *Pramāṇasiddhi*, Ch. 3 = *Pratyakṣa*, Ch. 4 = *Parārthānumāna*; in Tibetan tradition, *Pramāṇasiddhi* is placed as Ch. 2 or Ch. 1.',
    distractorAnalysis: {
      0: {
        trapName: 'Wrong Svavṛtti Chapter',
        whyTempting: 'Pratyakṣa is huge and central.',
        refutation: 'Dharmakīrti’s only *Svavṛtti* covers *Svārthānumāna*, not *Pratyakṣa*.',
      },
      2: {
        trapName: 'Nāgārjuna Attribution Error',
        whyTempting: '*Pramāṇasiddhi* is famous and philosophical.',
        refutation: '*Pramāṇavārttika* comments on Dignāga’s *Pramāṇasamuccaya*, not Nāgārjuna, and Dharmakīrti wrote *Svavṛtti* on only one chapter.',
      },
      3: {
        trapName: 'Authorship Denial',
        whyTempting: 'No real basis, just confusion of short vs. long texts.',
        refutation: '*Pramāṇavārttika* is Dharmakīrti’s undisputed magnum opus.',
      },
    },
  },
  {
    id: 'pram-q121',
    number: 121,
    tier: 'Intermediate',
    subfield: 'dharmakirti-causal-realism',
    topic: 'Pañcakāraṇī vs. Trividha Causal Test',
    sourceAnchor: 'Dharmakīrti, Pramāṇaviniścaya 2 & Hetubindu; Mokṣākaragupta, Tarkabhāṣā',
    stem: 'In *Pramāṇaviniścaya* and *Hetubindu*, Dharmakīrti introduces *pañcakāraṇī* (fivefold perceptual/non-perceptual observations) to establish a causal link (*kāryakāraṇabhāva*) between fire (C) and smoke (E). Which sequence correctly captures all five steps?',
    options: [
      '1) Neither C nor E perceived; 2) C perceived; 3) E perceived; 4) C disappears; 5) E disappears.',
      '1) E perceived; 2) C imagined; 3) Scriptural confirmation; 4) Debate victory; 5) Yogic vision.',
      '1) C and E perceived permanently together; 2) C vanishes while E stays; 3) C returns; 4) E vanishes; 5) Both become eternal.',
      '1) C perceived without E; 2) E perceived without C; 3) Both perceived in a kitchen; 4) Both denied in a lake; 5) Verbal definition.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Dharmakīrti’s *pañcakāraṇī* (combining *pratyakṣa* and *anupalabdhi*) anticipates J.S. Mill’s Method of Agreement and Difference: (1) initial non-apprehension of E (smoke) before C (fire); (2) appearance of C; (3) appearance of E immediately after C; (4) disappearance of C; (5) disappearance of E (assuming no other cause is present). Later logicians like Jñānaśrīmitra condensed this to three steps (*trividha*).',
    teachingTakeaway:
      '*Pañcakāraṇī* = "Absent → Cause arrives → Effect arrives → Cause leaves → Effect leaves." Positive + negative counterfactual control without infinite induction!',
    distractorAnalysis: {
      1: {
        trapName: 'Scriptural-Yogic Grab-Bag',
        whyTempting: 'Lists real Buddhist epistemic terms.',
        refutation: 'Causal discovery (*kāryakāraṇabhāva*) in everyday phenomena like smoke and fire relies on ordinary empirical perception and non-apprehension, not scripture or yogic vision.',
      },
      2: {
        trapName: 'Causal Breakdown Trap',
        whyTempting: 'Contains perceptual steps.',
        refutation: 'If E stayed when C vanished (step 2), C wouldn’t be E’s necessary cause.',
      },
      3: {
        trapName: 'Contradictory Observation Trap',
        whyTempting: 'Sounds like a *Hetucakra* table.',
        refutation: 'Perceiving E without C (step 2) would refute C’s necessity for E.',
      },
    },
  },
  {
    id: 'pram-q122',
    number: 122,
    tier: 'Advanced',
    subfield: 'dharmakirti-causal-realism',
    topic: 'Nirhetuka-vināśa (Causeless Destruction)',
    sourceAnchor: 'Dharmakīrti, Pramāṇavārttika Svārthānumāna 193–200; Hetubindu',
    stem: 'Realists argue that a clay pot persists peacefully until a hammer strikes it—so destruction (*vināśa*) requires an external cause. How does Dharmakīrti prove *nirhetuka-vināśa* (perishing needs NO external cause) to establish momentariness (*kṣaṇikatva*)?',
    options: [
      'A pot’s very nature (*svabhāva*) born from its causes is perishable (*vināśī*); if it didn’t naturally perish at moment 2, no hammer could force an unperishing entity to become non-existent—rather, the hammer merely initiates a *broken-shard* series.',
      'A hammer causes destruction only by invoking an eternal universal called "Non-existence" (*abhāva*).',
      'Destruction is causeless because nothing ever arises in the first place (*ajāti*).',
      'God (Īśvara) withdraws sustaining energy at each instant, causing pots to crumble.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Dharmakīrti’s razor: (1) Can a cause produce *non-existence* (a hammer producing "pot-absence")? No—causing nothing is doing nothing! (2) If a pot’s nature is *not* already intrinsically bound to perish, no external hammer could alter its invariant essence (*svabhāva*). Therefore, things perish spontaneously (*nirhetuka-vināśa*) the moment after their causes produce them; the hammer merely acts as a cooperating condition (*sahakārin*) generating a shard-series instead of a second pot-moment.',
    teachingTakeaway:
      'When you drop a mug, the floor doesn’t "make non-existence"—the mug was already dying every microsecond; the floor simply redirects its causal stream into shards!',
    distractorAnalysis: {
      1: {
        trapName: 'Vaiśeṣika Abhāva Trap',
        whyTempting: 'Nyāya–Vaiśeṣika does treat *dhvaṃsābhāva* (posterior non-existence) as an effect produced by the hammer.',
        refutation: 'Dharmakīrti rejects real *abhāva* entities and denies causal power can aim at "producing nothing."',
      },
      2: {
        trapName: 'Gauḍapāda Ajāti Trap',
        whyTempting: 'Advaita Vedānta/some Madhyamaka readings speak of *ajāti* (non-arising).',
        refutation: 'Dharmakīrti’s causal realism affirms real momentary causal arising (*hetupratyayasāmagrī*).',
      },
      3: {
        trapName: 'Cartesian/Theistic Occasionalism',
        whyTempting: 'Al-Ghazālī or Malebranche used similar continuous-recreation arguments.',
        refutation: 'Dharmakīrti refutes *Īśvara* explicitly in PV Pramāṇasiddhi.',
      },
    },
  },
  {
    id: 'pram-q123',
    number: 123,
    tier: 'Expert',
    subfield: 'dharmakirti-causal-realism',
    topic: 'Dṛśyānupalabdhi (Perceptibility Condition on Absence)',
    sourceAnchor: 'Dharmakīrti, Nyāyabindu 2.13–14 & 2.28–30; Hetubindu',
    stem: 'Why is the qualifier *upalabdhilakṣaṇaprāpta* ("fulfilling all conditions of perceptibility") indispensable in Dharmakīrti’s formulation of *svabhāvānupalabdhi* (non-apprehension)?',
    options: [
      'Because the non-perception of an *imperceptible* or hidden entity (like a subterranean ghost, distant star, or someone else’s mind) proves *nothing* about its non-existence; absence can be validly inferred only when the object *would necessarily be perceived* if it were present.',
      'Because only yogis can fulfill the conditions of perceptibility for *anupalabdhi*.',
      'Because *anupalabdhi* proves the permanent non-existence of all external objects.',
      'Because *upalabdhilakṣaṇaprāpta* restricts *anupalabdhi* exclusively to sounds and odors, never visible pots.',
    ],
    correctIndex: 0,
    correctExplanation:
      'NB 2.13–14 guards against the classic "absence of evidence ≠ evidence of absence" fallacy: failing to see a ghost on a table proves nothing if ghosts are invisible (*adṛśya*). Only *dṛśyānupalabdhi*—non-perception of an object that *satisfies all causal conditions for being seen* (*upalabdhilakṣaṇaprāpta*: adequate light, open eyes, macroscopic size, unobstructed line of sight)—validly licenses concluding its absence.',
    teachingTakeaway:
      'Think of *upalabdhilakṣaṇaprāpta* as the epistemic equivalent of "If an elephant were in this bright room, I would see it; I don’t; therefore no elephant is here."',
    distractorAnalysis: {
      1: {
        trapName: 'Yogic Restriction Trap',
        whyTempting: 'Yogis perceive subtle things.',
        refutation: 'Everyday *dṛśyānupalabdhi* operates for ordinary perceivers inspecting a well-lit table.',
      },
      2: {
        trapName: 'Idealism Overreach Trap',
        whyTempting: 'Dharmakīrti does move toward Yogācāra.',
        refutation: '*Anupalabdhi* is a local empirical inference ("no pot here"), not a proof of global external-world denial.',
      },
      3: {
        trapName: 'Sensory-Modality Restriction',
        whyTempting: 'Arbitrary limitation.',
        refutation: 'The standard textbook example in NB 2.13 is precisely a visible *pot* (*ghaṭa*) on a floor/table.',
      },
    },
  },
  {
    id: 'pram-q124',
    number: 124,
    tier: 'Intermediate',
    subfield: 'dharmakirti-causal-realism',
    topic: 'Refutation of Teleological Creation (Īśvara)',
    sourceAnchor: 'Dharmakīrti, Pramāṇavārttika Pramāṇasiddhi 10–28',
    stem: 'In *Pramāṇasiddhi*, Nyāya realists argue by design (*saṃsthānaviśeṣa*): "Mountains and bodies have complex arrangement (*saṃniveśa*) like pots, therefore they have an intelligent Maker (*Īśvara*)." How does Dharmakīrti dismantle this teleological inference?',
    options: [
      'By noting an *anaikāntika/viruddha* equivocation in "arrangement": pots have a *specific* human-crafted structure whose *tadutpatti* causal link with potters we observe, whereas ant-hills, trees, and mountains arise without intelligent artisans—so mere "complexity" does not entail a cosmic potter.',
      'By arguing that pots themselves have no human potters and arise spontaneously.',
      'By conceding *Īśvara* exists as a creator of physical matter while denying he creates karmic results.',
      'By claiming the Buddha is actually identical to *Īśvara* under a different name.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In PV Pramāṇasiddhi 10–28, Dharmakīrti executes a textbook logical takedown: (1) If "arrangement" means *pot-like human artifact structure*, mountains lack it (*asiddha*). (2) If "arrangement" means *any structured configuration whatsoever*, then wild grass, termite mounds, and clouds have it without a human/bodily artisan—breaking *vyāpti* (*anaikāntika*). (3) Moreover, an eternal, changeless *Īśvara* cannot initiate creation at time T without violating *kramākrama*.',
    teachingTakeaway:
      'Dharmakīrti catches the Indian Design Argument in a clean fork: narrow the *hetu* ("man-made shape") and it’s *asiddha* on mountains; widen it ("any complexity") and *vyāpti* collapses!',
    distractorAnalysis: {
      1: {
        trapName: 'Everyday Causation Denial',
        whyTempting: 'Exaggerates Buddhist anti-causation.',
        refutation: 'Dharmakīrti explicitly affirms that pots are causally made by *real potters* (*kāryakāraṇabhāva*).',
      },
      2: {
        trapName: 'Half-Theism Concession',
        whyTempting: 'Some traditions (like Sāṃkhya/Yoga debates) differentiate creator vs. karma-dispenser.',
        refutation: 'Dharmakīrti rejects *Īśvara* across the board—both as material designer and cosmic ruler.',
      },
      3: {
        trapName: 'Syncretic Identification Trap',
        whyTempting: 'Later Hindu purāṇas absorbed Buddha as an avatāra.',
        refutation: 'PV Pramāṇasiddhi draws an uncompromising contrast between a *cultivated* compassionate Buddha (*pramāṇabhūta*) and an incoherent eternal *Īśvara*.',
      },
    },
  },
  {
    id: 'pram-q125',
    number: 125,
    tier: 'Advanced',
    subfield: 'dharmakirti-causal-realism',
    topic: 'Refutation of Svabhāva-Hetu as Analytic Tautology',
    sourceAnchor: 'Dharmakīrti, Pramāṇavārttika Svārthānumāna & Nyāyabindu 2.15–16',
    stem: 'Critics sometimes dismiss Dharmakīrti’s *svabhāva-hetu* ("This is a tree because it is a *śiṃśapā*") as a trivial, uninformative tautology ("A bachelor is unmarried"). Why is *svabhāva-hetu* genuinely epistemically informative (*ajñātārtha*) for Dharmakīrti?',
    options: [
      'Because although *śiṃśapā* and *tree* share one real underlying particular (*tādātmya*), a confused or partial observer may grasp the *śiṃśapā*-aspect (or hear the word) while erroneously doubting or overlooking its tree-nature—so inference removes a real cognitive obstacle (*samāropa*).',
      'Because *śiṃśapā* and *tree* are two completely separate physical substances linked by *tadutpatti*.',
      'Because *svabhāva-hetu* relies on observing a secret invisible *jāti* inside the bark.',
      'Because Dharmakīrti later abandoned *svabhāva-hetu* in *Hetubindu* as invalid.',
    ],
    correctIndex: 0,
    correctExplanation:
      'If someone knows "this is a *śiṃśapā*" and already holds "all *śiṃśapās* are trees," why isn’t the conclusion trivial? Dharmakīrti answers via *vyāvṛtti* (conceptual exclusions) and *samāropa* (superimposition): conceptually, "being a *śiṃśapā*" and "being a tree" are distinct exclusions; a listener who knows the local name *śiṃśapā* (or sees a *kṛtaka* sound) may fail to apply the *tree* (or *impermanent*) exclusion until inference corrects their conceptual blindspot.',
    teachingTakeaway:
      'In reality (*vastutaḥ*), the *śiṃśapā* and the *tree* are one inseparable particular; in thought (*buddhyā*), their exclusions differ—making *svabhāva-hetu* genuinely enlightening!',
    distractorAnalysis: {
      1: {
        trapName: 'Tadutpatti Collapse',
        whyTempting: 'Tadutpatti is the other valid *svabhāvapratibandha* link.',
        refutation: 'A *śiṃśapā* does not *produce* a tree later in time; it *is* a tree right now (*tādātmya*).',
      },
      2: {
        trapName: 'Realist Jāti Trap',
        whyTempting: 'Nyāya explains genus–species via *jāti* hierarchy.',
        refutation: 'Dharmakīrti explains genus–species purely via inclusive/exclusive *apoha* concepts grounded in one real particular.',
      },
      3: {
        trapName: 'Fake Abandonment Claim',
        whyTempting: 'Sounds scholarly.',
        refutation: '*Hetubindu* devotes extensive rigorous analysis to defending *svabhāva-hetu* (especially for proving momentariness from *sattā*).',
      },
    },
  },
  {
    id: 'pram-q126',
    number: 126,
    tier: 'Basic',
    subfield: 'svasamvedana-idealism',
    topic: 'Twofold vs. Threefold Cognition (Dvirūpatā / Trirūpatā)',
    sourceAnchor: 'Dignāga, Pramāṇasamuccaya 1.9–11; Ālambanaparīkṣā',
    stem: 'In *Pramāṇasamuccaya* 1.9–11, how does Dignāga reconcile his twofold cognitive model (*dvirūpatā*: object-aspect *viṣayābhāsa* + subject-aspect *svābhāsa*) with his threefold epistemic functional analysis (*prameya*, *pramāṇa*, *pramāṇaphala*)?',
    options: [
      'A single self-aware cognition possesses two phenomenal aspects (*grāhyākāra* and *grāhakākāra*) plus reflexive awareness (*svasaṃvedana*); the *viṣayākāra* serves as *prameya*, the *grāhakākāra* (conforming to it) serves as *pramāṇa*, and *svasaṃvedana* serves as *pramāṇaphala*.',
      'Three separate mental moments occur sequentially: first *prameya*, second *pramāṇa*, and third *pramāṇaphala*.',
      'Only external physical atoms are *prameya*, eyes are *pramāṇa*, and concepts are *pramāṇaphala*.',
      'Dignāga abandons *dvirūpatā* in PS 1.11 and affirms pure formless consciousness (*nirākāra*).',
    ],
    correctIndex: 0,
    correctExplanation:
      'In PS 1.10, Dignāga maps all three epistemic roles onto **one** unitary cognitive event without externalizing tools: the internal object-appearance (*viṣayābhāsa/grāhyākāra*) functions as what is cognized (*prameya*), the apprehending aspect (*svābhāsa/grāhakākāra*) functions as the instrument (*pramāṇa*), and reflexive self-cognition (*svasaṃvedana*) is the resulting awareness (*phala*). (PS 1.9 also frames the *external/Sautrāntika* reading where *viṣayākāra* itself is *pramāṇa*!).',
    teachingTakeaway:
      'Dignāga offers two compatible readings in PS 1.9–10: Sautrāntika-friendly (*sārūpya* = *pramāṇa*, *artha-pratīti* = *phala*) and Yogācāra-internal (*grāhya/grāhaka/svasaṃvedana*).',
    distractorAnalysis: {
      1: {
        trapName: 'Temporal Sequence Trap',
        whyTempting: 'Nyāya treats instrument and result as sequentially causal.',
        refutation: 'Dignāga insists all three are functional descriptions of a *single simultaneous cognitive act*, not three sequential moments.',
      },
      2: {
        trapName: 'Nyāya–Abhidharma Externalism',
        whyTempting: 'Sounds like a plausible commonsense mapping.',
        refutation: 'PS 1.8–10 specifically refutes taking physical eyes or external objects as the *pramāṇa/phala* pair.',
      },
      3: {
        trapName: 'Nirākāra Misattribution',
        whyTempting: 'Later Ratnākaraśānti defends *nirākāra*.',
        refutation: 'PS 1.11 explicitly argues *for* *dvirūpatā* (having forms/aspects), founding the Buddhist *Sākāra* tradition.',
      },
    },
  },
  {
    id: 'pram-q127',
    number: 127,
    tier: 'Intermediate',
    subfield: 'svasamvedana-idealism',
    topic: 'Infinite Regress Argument for Svasaṃvedana',
    sourceAnchor: 'Dignāga, Pramāṇasamuccaya 1.12; Śāntarakṣita, TS 2000–2028',
    stem: 'Nyāya epistemologists argue that a first cognition C1 ("I see a pot") is unconscious of itself until a second-order introspective cognition C2 (*anuvyavasāya*: "I know that I see a pot") grasps C1. What decisive *anavasthā* (infinite regress) trap does Dignāga spring against this?',
    options: [
      'If C1 requires a distinct cognition C2 to be known, then either C2 also requires C3 to be known (infinite regress, so nothing is ever knowingly experienced) OR C2 knows itself—which concedes *svasaṃvedana* right at C1.',
      'If C2 exists, then memory (*smṛti*) becomes eternal and cannot fade.',
      'If C2 grasps C1, then C1 must be a physical atom rather than a mental event.',
      'If C2 grasps C1, then two cognitions occupy the same visual organ simultaneously, violating *ekapratyavamarśa*.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Dignāga’s PS 1.12 regress argument: if a cognition cannot illuminate itself and needs a *second* cognition to reveal it, then the second cognition likewise cannot illuminate itself and needs a *third*, ad infinitum (*anavasthā*)—or else C2 remains forever unknown, leaving us unaware of our own awareness! Nyāya replies C2 only needs to be known if we choose to reflect with C3, which Buddhists counter fails to explain why C1 is *already* experienced and later remembered even without C2.',
    teachingTakeaway:
      'Either awareness is self-luminous (*svaprakāśa*) from the start, or you launch an infinite mirror-hall of meta-cognitions.',
    distractorAnalysis: {
      1: {
        trapName: 'Memory-Eternity Non-Sequitur',
        whyTempting: 'Memory is indeed part of PS 1.11’s companion argument.',
        refutation: 'The PS 1.12 regress argument shows *anavasthā* of cognitions, not eternal memory.',
      },
      2: {
        trapName: 'Physicalization Trap',
        whyTempting: 'Nyāya holds cognition is an unconscious *guṇa* of Ātman until apperceived.',
        refutation: 'Nyāya treats cognition as a mental quality of Ātman, not a physical atom.',
      },
      3: {
        trapName: 'Ekapratyavamarśa Misplacement',
        whyTempting: 'Uses a real Dharmakīrtian term.',
        refutation: '*Ekapratyavamarśa* belongs to Dharmakīrti’s *apoha* theory, not *svasaṃvedana* vs. *anuvyavasāya*.',
      },
    },
  },
  {
    id: 'pram-q128',
    number: 128,
    tier: 'Advanced',
    subfield: 'svasamvedana-idealism',
    topic: 'Śāntarakṣita’s Defense of Svasaṃvedana as Non-Insentience',
    sourceAnchor: 'Śāntarakṣita, Tattvasaṃgraha 1999–2011; Madhyamakālaṃkāra 16–18',
    stem: 'Prāsaṅgika Mādhyamikas (like Śāntideva in *Bodhicaryāvatāra* 9.17–25) mock *svasaṃvedana* as a contradictory "sword cutting itself" (*karmakartṛvirodha*). How does Śāntarakṣita defuse this *svātmani kriyāvirodha* objection in *Madhyamakālaṃkāra* and *Tattvasaṃgraha*?',
    options: [
      'He clarifies that *svasaṃvedana* does NOT mean consciousness splits into an agent-knife cutting itself as an external object; it simply means consciousness arises by nature as *non-insentient* (*ajaḍatva* / *jaḍavyāvṛtti*)—self-manifest like a lamp that doesn’t need another lamp to be seen.',
      'He concedes that a sharp sword really can cut its own blade if spun fast enough in *yogipratyakṣa*.',
      'He agrees with Śāntideva that *svasaṃvedana* is false even conventionally, adopting Bhāṭṭa *jñātatā*.',
      'He restricts *svasaṃvedana* solely to Buddhas and denies ordinary sentient beings possess it.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In *Madhyamakālaṃkāra* 16–17 and TS 2000–2002, Śāntarakṣita diagnoses the "sword cutting itself" objection as a category error: treating *svasaṃvedana* as a transitive action (*kriyā-kāraka* model). Rather, reflexive awareness is simply consciousness’s intrinsic nature of being *opposite to insentient matter* (*jaḍarūpāvyatirikta* / *ajaḍatva*)—just as light’s luminosity needs no second light.',
    teachingTakeaway:
      'Note the sharp Tibetan/Indian divide: Śāntarakṣita affirms *svasaṃvedana* conventionally (rejecting only ultimate *svabhāva*), whereas Candrakīrti and Śāntideva reject *svasaṃvedana* even conventionally!',
    distractorAnalysis: {
      1: {
        trapName: 'Literal Sword Fallacy',
        whyTempting: 'Humorous literalism.',
        refutation: 'Śāntarakṣita explicitly accepts that a sword *cannot* cut itself because *cutting* is a transitive physical action, unlike cognitive luminosity.',
      },
      2: {
        trapName: 'Mīmāṃsā Capitulation',
        whyTempting: 'Conflates Śāntarakṣita with Prāsaṅgika.',
        refutation: 'TS Ch. 23 explicitly refutes Kumārila’s *jñātatā* and defends *svasaṃvedana*.',
      },
      3: {
        trapName: 'Buddha-Only Restriction',
        whyTempting: 'Sounds exalted.',
        refutation: 'Śāntarakṣita holds *every* moment of sentient consciousness is conventionally *svasaṃvedana*.',
      },
    },
  },
  {
    id: 'pram-q129',
    number: 129,
    tier: 'Expert',
    subfield: 'svasamvedana-idealism',
    topic: 'Sahopalambhaniyama & Its Nyāya Critique',
    sourceAnchor: 'Dharmakīrti, Pramāṇaviniścaya 1.54; Jayanta Bhaṭṭa, Nyāyamañjarī; Udayana, ATV',
    stem: 'Dharmakīrti’s *sahopalambhaniyama* argues: "Blue and the awareness of blue are invariably apprehended together; therefore they are non-different (*abheda*), like two moons seen by double vision." What subtle technical counter-argument do Nyāya realists (and even some *sākāra* critics) raise against *sahopalambha* ("apprehended *together*")?',
    options: [
      'The very word *saha* ("together with") already presupposes duality between two distinct things (you cannot go "together with" yourself), AND invariable co-apprehension can equally arise from an external blue object acting as the necessary cause of blue-awareness.',
      'Blue and awareness of blue are *never* apprehended together because blue is only apprehended after awareness perishes.',
      '*Sahopalambhaniyama* commits *asādhāraṇa* (Cell 5) because *blue* has no *vipakṣa*.',
      'Dharmakīrti intended *sahopalambhaniyama* to prove Madhyamaka emptiness of consciousness itself.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Realists like Kumārila, Jayanta, and Udayana hit *sahopalambhaniyama* at two joints: (1) *Semantic trap*: "saha" ("together") implies two items, not one; (2) *Alternative explanation*: co-occurrence (*sahopalambha*) doesn’t prove identity (*abheda*)—for awareness of blue *depends* on blue as its causal condition (*viṣaya-kāraṇa*), so whenever you experience blue, awareness is naturally present too! (Dharmakīrti counters in PVin 1 that "always together" means *ekasāmagryadhīna* / strict phenomenal inseparability, ruling out an unexperienced external substrate).',
    teachingTakeaway:
      'In modern analytic terms, realists accuse *sahopalambhaniyama* of confusing an **epistemic constraint** ("you can’t experience blue without experiencing it") with an **ontological identity** ("blue = experience")—Berkeley’s "Master Argument" problem!',
    distractorAnalysis: {
      1: {
        trapName: 'Delayed-Awareness Trap',
        whyTempting: 'Sautrāntika causal lag actually *does* place the external atom one moment prior to the cognition!',
        refutation: 'While Sautrāntika allows a one-moment causal lag, realists don’t claim blue is *experienced* after awareness perishes; they say direct realism grasps blue concurrently or *sahopalambha* reflects causal correlation.',
      },
      2: {
        trapName: 'Cell 5 Misdiagnosis',
        whyTempting: 'Uses technical *Hetucakra* vocabulary.',
        refutation: 'Dharmakīrti explicitly supplies a *sapakṣa* example (the illusory double moon *dvicandra*, where phenomenal content and awareness are admittedly non-different).',
      },
      3: {
        trapName: 'Madhyamaka Conflation',
        whyTempting: 'Later Svātantrika thinkers cite *sahopalambhaniyama* en route to Madhyamaka.',
        refutation: 'Dharmakīrti’s *PVin* deploys *sahopalambhaniyama* to establish Yogācāra *vijñaptimātra*, not Madhyamaka *niḥsvabhāvatā*.',
      },
    },
  },
  {
    id: 'pram-q130',
    number: 130,
    tier: 'Intermediate',
    subfield: 'svasamvedana-idealism',
    topic: 'Santānāntarasiddhi & Inference of Other Minds',
    sourceAnchor: 'Dharmakīrti, Santānāntarasiddhi (Proof of Other Mindstreams)',
    stem: 'In *Santānāntarasiddhi*, Dharmakīrti faces an opponent asking: "If external physical bodies do not exist outside consciousness (*vijñaptimātra*), how can you infer other sentient mindstreams (*santānāntara*) from bodily speech and movement?" What is Dharmakīrti’s structural reply?',
    options: [
      'A Yogācārin does not need external matter: within one’s own mindstream, intentional bodily-speech *appearances* (*vijñapti*) precede one’s own intentional acts—so observing parallel un-willed speech/body appearances justifies inferring another mindstream’s causal agency (*pratyaya*), structurally identical to the realist’s inference.',
      'A Yogācārin cannot infer other minds by reason and must rely solely on *āgama* (scripture).',
      'All apparent other people are actually projections of one’s own *ālayavijñāna* with no real other mindstreams.',
      'Other minds are directly perceived by ordinary *indriyapratyakṣa* without needing inference.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In *Santānāntarasiddhi*, Dharmakīrti turns the tables on the realist: *even the realist* never perceives another person’s mind directly—they infer it from observing speech/gestures preceded by intentional mental states in their own case. Replacing "real physical movement" with "appearance (*pratibhāsa*) of movement caused by another’s *vijñapti* (inter-subjective coordination)" preserves the exact *kārya-hetu* inference without external matter—and explains why the Buddha can teach other beings.',
    teachingTakeaway:
      '*Santānāntarasiddhi* proves Yogācāra is **multi-mind idealism**, never solipsism: your mind infers my mind via shared phenomenal patterns caused across distinct mindstreams.',
    distractorAnalysis: {
      1: {
        trapName: 'Fideist Retreat',
        whyTempting: 'Scripture mentions other beings.',
        refutation: '*Santānāntarasiddhi* is explicitly a *logical* (*anumāna*) proof answering a Sautrāntika/realist opponent.',
      },
      2: {
        trapName: 'Solipsistic Caricature',
        whyTempting: 'The exact strawman Dharmakīrti wrote the treatise to demolish!',
        refutation: 'The entire point of *Santānāntarasiddhi* is to *prove* the real existence of other mindstreams (*santānāntara*).',
      },
      3: {
        trapName: 'Telepathy-for-All Trap',
        whyTempting: 'Yogis can achieve mind-reading (*paracittajñāna*).',
        refutation: 'For ordinary people, other minds are *parokṣa* (beyond sense perception) and known only via inference (*kārya-hetu*).',
      },
    },
  },
  {
    id: 'pram-q131',
    number: 131,
    tier: 'Basic',
    subfield: 'late-navya-pramana',
    topic: 'Ratnakīrti’s Sattvānumāna Formulation',
    sourceAnchor: 'Jñānaśrīmitra, Kṣaṇabhaṅgādhyāya; Ratnakīrti, Kṣaṇabhaṅgasiddhi',
    stem: 'What is the exact logical structure of the famous *sattvānumāna* ("proof of universal momentariness from mere existence") perfected by Dharmakīrti, Jñānaśrīmitra, and Ratnakīrti?',
    options: [
      '"All existents are momentary, because they exist (*sattvāt*), like a pot (*yathā ghaṭaḥ*)."',
      '"All existents are momentary, because they are invisible (*adṛśyatvāt*), like space."',
      '"All existents are permanent, because they are knowable (*prameyatvāt*), like atoms."',
      '"Pots are momentary, because they are made of clay (*mṛnmayatvāt*), like sound."',
    ],
    correctIndex: 0,
    correctExplanation:
      'In its mature *anvayātmikā* (positive concomitance) form: "Whatever exists (*yat sat*) is momentary (*tat kṣaṇikam*), like a pot/cloud; and these disputed entities exist." Its *vyāpti* is forged via *arthakriyā*: existence = causal efficacy; non-momentary things can act neither sequentially nor simultaneously (*kramākrama*); hence non-momentary = non-existent (*vipakṣabādhakapramāṇa*).',
    teachingTakeaway:
      '*Sattvānumāna* compresses Buddhist ontology into one breathtaking syllogism: **To be is to do; to do is to change every instant.**',
    distractorAnalysis: {
      1: {
        trapName: 'Contradictory Hetu Trap',
        whyTempting: 'Uses negative properties.',
        refutation: 'Space is treated as *permanent/non-existent* in Buddhist critique, and *adṛśyatva* fails *pakṣadharmatā* for visible existents.',
      },
      2: {
        trapName: 'Hetucakra Cell 1 Reversal',
        whyTempting: 'Uses a real *Hetucakra* term (*prameya*).',
        refutation: '*Prameyatva* is inconclusive (Cell 1) and proves the *opposite* of Buddhist momentariness.',
      },
      3: {
        trapName: 'Narrow Subject & Broken Example',
        whyTempting: 'Pots are a real example.',
        refutation: 'Sound is not made of clay (*sādhyavikala/asiddha* example), and *sattvānumāna* quantifies over *all* existents, not merely clay pots.',
      },
    },
  },
  {
    id: 'pram-q132',
    number: 132,
    tier: 'Intermediate',
    subfield: 'late-navya-pramana',
    topic: 'Antarvyāpti vs. Bahirvyāpti Debate',
    sourceAnchor: 'Ratnākaraśānti, Antarvyāptisamarthana; Jñānaśrīmitra, Kṣaṇabhaṅgādhyāya',
    stem: 'In universal inferences like *sattvānumāna* ("Whatever exists is momentary"), *every* real thing is already inside the subject (*sarva-saṃgṛhīta-pakṣa*), leaving no external *sapakṣa* example outside the subject! How do *Antarvyāptivādins* (e.g., Ratnākaraśānti) solve this?',
    options: [
      'They argue that concomitance (*vyāpti*) can be grasped *internally* (*antarvyāpti*) within the subject-locus itself once the essential tie (*tādātmya* or *vipakṣabādhaka*) between existence and momentariness is established—requiring no external *sapakṣa* example.',
      'They restrict *sattvānumāna* solely to pots so that trees can serve as external *sapakṣa* examples.',
      'They concede Vācaspati Miśra is right and abandon universal momentariness.',
      'They posit eternal space (*ākāśa*) as a positive *sapakṣa* example of momentariness.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Opponent Nyāya (like Vācaspati Miśra) objected: if the *pakṣa* is "all existents," there is no *sapakṣa* outside the *pakṣa* to serve as an example (*dṛṣṭānta*), nor any real *vipakṣa* (eternal things don’t exist!). *Bahirvyāptivādins* (like Jñānaśrīmitra/Mokṣākaragupta) keep an external example by narrowing the *pakṣa* ("disputed entities like soul/atoms, excluding agreed pots"). *Antarvyāptivādins* (notably Ratnākaraśānti, building on Jain logicians and Prajñākaragupta) boldly hold that *vyāpti* holds *inside* the subject itself (*antarvyāpti*) via *vipakṣabādhakapramāṇa* without needing any external *dṛṣṭānta*.',
    teachingTakeaway:
      '*Bahirvyāpti* = "Prove *vyāpti* on an agreed outside pot first"; *Antarvyāpti* = "Prove *vyāpti* internally inside the concept/subject itself."',
    distractorAnalysis: {
      1: {
        trapName: 'Bahirvyāpti Method Swap',
        whyTempting: 'That *is* an authentic Buddhist strategy—just the *rival* one!',
        refutation: 'Narrowing the *pakṣa* to preserve an agreed external *dṛṣṭānta* (pot) is *bahirvyāpti* (defended by Śāntarakṣita/Jñānaśrīmitra/Ratnakīrti), not *antarvyāpti*.',
      },
      2: {
        trapName: 'Capitulation Trap',
        whyTempting: 'Vācaspati’s objection was genuinely formidable.',
        refutation: 'Both *bahirvyāpti* and *antarvyāpti* Buddhists fiercely refuted Vācaspati Miśra.',
      },
      3: {
        trapName: 'Eternal Space Error',
        whyTempting: 'Space is frequently cited in *Hetucakra*.',
        refutation: 'Space (*ākāśa*) is unproduced/permanent in rival ontologies (a *vipakṣa* of momentariness, not a *sapakṣa*).',
      },
    },
  },
  {
    id: 'pram-q133',
    number: 133,
    tier: 'Advanced',
    subfield: 'late-navya-pramana',
    topic: 'Ratnakīrti’s Sarvajñasiddhi (Proof of Omniscience)',
    sourceAnchor: 'Ratnakīrti, Sarvajñasiddhi; Śāntarakṣita, TS Ch. 26 (Atīndriyārthadarśīparīkṣā)',
    stem: 'Kumārila Bhaṭṭa mocked Buddhist claims of the Buddha’s omniscience (*sarvajñatva*): "One can neither perceive nor infer an omniscient person, so how can Buddhists prove one exists?" How do Śāntarakṣita and Ratnakīrti (*Sarvajñasiddhi*) defend *sarvajñatva*?',
    options: [
      'By proving *dharmajñatva* (omniscience regarding the path to liberation/karma) via the law of limitless mental cultivation (*abhyāsātiśaya*): since wisdom and compassion are mental qualities capable of progressive intensification without an upper limit (*niratiśaya*), their culmination in a fully awakened mind is inferentially possible and defensible against Kumārila’s "non-perception" (*anupalabdhi*) attack.',
      'By claiming the Buddha is omniscient solely because he knows the exact number of insects in every universe simultaneously (*sarva-sarvajña* in Mīmāṃsā’s literal sense).',
      'By invoking *svataḥprāmāṇya* of the Pāli Nikāyas to declare debate over omniscience heretical.',
      'By arguing *sarvajñatva* is a *svabhāva-hetu* directly perceivable by ordinary eyes.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Kumārila argued: "We don’t see an omniscient person (*anupalabdhi*), so none exists." Dharmakīrti (PV Pramāṇasiddhi 32–34) and Ratnakīrti (*Sarvajñasiddhi*) counter: (1) Non-perception of an *imperceptible/distant* mind fails *upalabdhilakṣaṇaprāpta*—Kumārila’s *anupalabdhi* is invalid! (2) Positively, what matters soteriologically is *upayukta-sarvajñatva* (omniscience of the Four Noble Truths and karma), though Ratnakīrti also defends maximal omniscience (*sarvākārajñatā*) via limitless purification of mental obscurations (*āvaraṇaprahāṇa*) and *yogipratyakṣa* culmination.',
    teachingTakeaway:
      'Ratnakīrti turns Kumārila’s own weapon against him: you can’t prove no omniscient sage exists by saying "I haven’t bumped into one!" (*adṛśyānupalabdhi*).',
    distractorAnalysis: {
      1: {
        trapName: 'Counting-Insects Caricature',
        whyTempting: 'Literally a famous sarcastic jibe from Dharmakīrti himself (PV PS 33: "knowing how many insects exist is useless to us!").',
        refutation: 'Dharmakīrti famously mocked the "insect-counting" obsession, prioritizing soteriological omniscience (*heya-upādeya-jñāna*)—though later Ratnakīrti defended broad omniscience too via elimination of *kleśa/jñeyāvaraṇa*.',
      },
      2: {
        trapName: 'Mīmāṃsā Fideism Swap',
        whyTempting: 'Reverses Mīmāṃsā’s own tactic.',
        refutation: 'Buddhists explicitly reject *svataḥprāmāṇya* and engage Kumārila with formal *anumāna*.',
      },
      3: {
        trapName: 'Ordinary Perception Trap',
        whyTempting: 'Uses *svabhāva-hetu*.',
        refutation: 'Omniscience of another’s mindstream is precisely *imperceptible* to ordinary sensory eyes (*atīndriya*).',
      },
    },
  },
  {
    id: 'pram-q134',
    number: 134,
    tier: 'Expert',
    subfield: 'late-navya-pramana',
    topic: 'Udayana’s Six Jātibādhakas (Blockers of Universals)',
    sourceAnchor: 'Udayana, Kiraṇāvalī & Ātmatattvaviveka',
    stem: 'To rescue Nyāya–Vaiśeṣika realism about universals (*jāti*) from Buddhist *apoha* and infinite-regress refutations, Udayana codified six *jātibādhakas* (conditions blocking a concept from corresponding to a real universal). Which pair represents two genuine Udayanian *jātibādhakas*?',
    options: [
      '*Vyaktyabheda* (singleton uniqueness, e.g., "ether-ness" of singular *ākāśa*) and *anavasthā* (infinite regress, preventing "universal-ness" from being a real universal).',
      '*Tādātmya* (essential identity) and *tadutpatti* (causal derivation).',
      '*Kalpanāpoḍha* (non-conceptuality) and *abhrānta* (non-erroneousness).',
      '*Sādharmya* (similarity) and *vaidharmya* (dissimilarity).',
    ],
    correctIndex: 0,
    correctExplanation:
      'Udayana’s six *jātibādhakas* (Kiraṇāvalī) saved Nyāya realism by conceding that *many* general predicates (like "cooked-ness," "blindness," "universal-ness," or "space-ness") are merely imposed conceptual titles (*upādhi*), NOT real *jātis*: (1) *vyaktyabheda* (only one individual), (2) *tulyatva* (co-extensive synonyms), (3) *saṃkara* (overlapping cross-cutting classes), (4) *anavasthā* (infinite regress), (5) *rūpahāni* (destroying intrinsic nature, e.g., "differentiator-ness"), and (6) *asambandha* (lack of inherence, e.g., "absence-ness").',
    teachingTakeaway:
      'Udayana fought Dharmakīrti by *pruning* Nyāya’s ontology: instead of claiming *every* word names a real universal, he restricted *jāti* via six razor-sharp *jātibādhakas*!',
    distractorAnalysis: {
      1: {
        trapName: 'Dharmakīrtian Borrowing',
        whyTempting: 'Famous epistemic pair.',
        refutation: '*Tādātmya* and *tadutpatti* are Dharmakīrti’s two *svabhāvapratibandha* relations, not Udayana’s *jātibādhakas*.',
      },
      2: {
        trapName: 'Perception-Definition Swap',
        whyTempting: 'Famous epistemic pair.',
        refutation: '*Kalpanāpoḍha* and *abhrānta* define *pratyakṣa* in *Nyāyabindu*.',
      },
      3: {
        trapName: 'Syllogism-Type Swap',
        whyTempting: 'Famous logical pair.',
        refutation: '*Sādharmya* and *vaidharmya* are the two forms of *parārthānumāna*.',
      },
    },
  },
  {
    id: 'pram-q135',
    number: 135,
    tier: 'Intermediate',
    subfield: 'late-navya-pramana',
    topic: 'Mokṣākaragupta’s Tarkabhāṣā Fourfold Doxography',
    sourceAnchor: 'Mokṣākaragupta, Tarkabhāṣā Ch. 3 (Parārthānumāna / Siddhānta)',
    stem: 'In the concluding doxographical section of *Tarkabhāṣā* (11th–12th c.), how does Mokṣākaragupta systematically map the four major Indian Buddhist philosophical schools regarding *pramāṇa* and reality?',
    options: [
      'Vaibhāṣika (direct external realism: *bāhyārthapratyakṣavāda*), Sautrāntika (inferential external realism: *bāhyārthānumeyavāda*), Yogācāra (mind-only: *vijñaptimātra*, split into *sākāra* and *nirākāra*), and Madhyamaka (emptiness: *sarvaśūnyatāvāda* / *niḥsvabhāva*).',
      'Cārvāka, Nyāya, Mīmāṃsā, and Advaita Vedānta.',
      'Hinayāna, Theravāda, Zen, and Pure Land.',
      'Hetucakra, Apoha, Trairūpya, and Anupalabdhi.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Mokṣākaragupta’s *Tarkabhāṣā* (alongside *Sarvasiddhāntasaṃgraha* and Tibetan *Grub mtha’*) crystallized the classical four-school epistemic taxonomy: Vaibhāṣika = direct perception of external objects (*bāhyārthapratyakṣa*); Sautrāntika = external objects inferred via representational *ākāra* (*bāhyārthānumeya*); Yogācāra = mind-only (*vijñaptimātra* in *sākāra/nirākāra* branches); Madhyamaka = all phenomena empty of intrinsic nature (*niḥsvabhāva*).',
    teachingTakeaway:
      'This exact four-step epistemic ladder in *Tarkabhāṣā* shaped centuries of Tibetan monastic *grub mtha’* (tenet-system) education.',
    distractorAnalysis: {
      1: {
        trapName: 'Non-Buddhist School List',
        whyTempting: 'Four famous Indian schools.',
        refutation: 'Those are non-Buddhist (*āstika/nāstika*) schools, not the four Buddhist tenets.',
      },
      2: {
        trapName: 'Anachronistic Pan-Asian List',
        whyTempting: 'Real Buddhist traditions.',
        refutation: 'Indian *Tarkabhāṣā* does not classify East Asian Chan/Zen or Pure Land.',
      },
      3: {
        trapName: 'Topic-Instead-of-School Trap',
        whyTempting: 'Four genuine Pramāṇa topics.',
        refutation: 'Those are logical/semantic doctrines, not the four philosophical *siddhānta* schools.',
      },
    },
  },
  {
    id: 'pram-q136',
    number: 136,
    tier: 'Basic',
    subfield: 'two-pramana-dualism',
    topic: 'Reduction of Śabda (Testimony) to Anumāna',
    sourceAnchor: 'Dignāga, Pramāṇasamuccaya 2.5ab & 5.1; Dharmakīrti, PV Svārthānumāna 213ff.',
    stem: 'When Dignāga and Dharmakīrti reject *śabda* (verbal testimony/scripture) as a separate third *pramāṇa*, how do they evaluate a trustworthy person’s statement ("There is a fire across the river")?',
    options: [
      'As an *inference* (*anumāna* / *kārya-hetu*): from the utterance (effect) of a speaker tested for non-deceptiveness (*āpta/avisaṃvādaka*), one infers the speaker’s motivating knowledge/reality.',
      'As a form of direct *pratyakṣa* because words vibrate the eardrum directly.',
      'As totally worthless *vikalpa* that can never convey practical truth.',
      'As *svataḥprāmāṇya* whenever spoken in Sanskrit.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Hearing sounds is auditory *pratyakṣa*, but trusting what a sentence *signifies* about an unseen fire across the river is *anumāna*: "This speaker’s statement is reliable because it proceeds from a vetted, non-deceptive (*avisaṃvādaka*) observer"—or, in scripture (*āgama*), vetted across perceptible and inferable claims before trusting inaccessible (*atyantaparokṣa*) karmic claims (*trikoṭiśuddha*).',
    teachingTakeaway:
      'Words aren’t magic portals to reality—a sentence is simply an **empirical clue** (*hetu*) about the speaker’s trustworthiness and perceptual state.',
    distractorAnalysis: {
      1: {
        trapName: 'Sensory-Confusion Trap',
        whyTempting: 'We *do* hear spoken sounds by auditory perception.',
        refutation: 'Auditory *pratyakṣa* grasps only bare phonetic sound-particulars, not the distant fire signified by the words.',
      },
      2: {
        trapName: 'Skeptical Rejection Trap',
        whyTempting: 'Buddhists say words never touch *svalakṣaṇa*.',
        refutation: 'While testimony isn’t an *independent* pramāṇa, reliable testimony functions as valid *inference* (*avisaṃvādaka*).',
      },
      3: {
        trapName: 'Mīmāṃsā Linguistic Essentialism',
        whyTempting: 'Mimics Mīmāṃsā’s reverence for eternal Sanskrit.',
        refutation: 'Dharmakīrti explicitly mocks the fetishization of Sanskrit and eternal Vedas.',
      },
    },
  },
  {
    id: 'pram-q137',
    number: 137,
    tier: 'Advanced',
    subfield: 'dharmakirti-causal-realism',
    topic: 'Samagryadhīna Causation vs. Primary/Secondary Split',
    sourceAnchor: 'Dharmakīrti, Pramāṇavārttika Pratyakṣa & Hetubindu',
    stem: 'Everyday speech calls the seed the "main cause" (*upādāna*) of a sprout and water/soil/sunlight "auxiliary conditions" (*sahakāripratyaya*). What is Dharmakīrti’s strict metaphysical view of this distinction?',
    options: [
      'Ultimately, *all* cooperating factors immediately preceding the sprout jointly form a single causally sufficient totality (*kāraṇasāmagrī*), each equally indispensable—the "main vs. auxiliary" split is merely a pragmatic grammatical convention (*vivakṣā*).',
      'Only the seed actually produces the sprout; water and soil are inert mental constructs.',
      'The seed contains a permanent miniature sprout (*satkāryavāda*) that water merely washes clean.',
      'Auxiliary conditions operate one moment *after* the sprout has already arisen.',
    ],
    correctIndex: 0,
    correctExplanation:
      'If a seed alone could produce a sprout, sprouts would explode in dry storage jars! Dharmakīrti argues in *Hetubindu* and *PV* that causation requires the complete *kāraṇasāmagrī* (causal complex): seed, moisture, warmth, nutrients mutually transform into their final "ready-to-produce" moments (*antyāvasthā*), which jointly produce the sprout.',
    teachingTakeaway:
      'In strict Dharmakīrtian ontology, calling the seed "the cause" and sunlight "just a condition" is like calling the match "the cause" of fire while ignoring oxygen.',
    distractorAnalysis: {
      1: {
        trapName: 'Single-Cause Fallacy',
        whyTempting: 'Follows colloquial *upādāna* language.',
        refutation: 'A lone seed in a jar never sprouts; Dharmakīrti insists a single static cause cannot produce an effect without cooperating conditions.',
      },
      2: {
        trapName: 'Sāṃkhya Satkāryavāda Trap',
        whyTempting: 'Famous rival Indian causation theory.',
        refutation: 'Buddhists uphold *asatkāryavāda* (novel momentary production), rejecting Sāṃkhya’s pre-existent effect.',
      },
      3: {
        trapName: 'Post-Facto Causation Trap',
        whyTempting: 'Confuses backward *inference* with forward causation.',
        refutation: 'Causes must precede or converge immediately prior to the effect, never arise afterward.',
      },
    },
  },
  {
    id: 'pram-q138',
    number: 138,
    tier: 'Expert',
    subfield: 'late-navya-pramana',
    topic: 'Sākāravāda vs. Nirākāravāda Split on "Variegated" Images',
    sourceAnchor: 'Jñānaśrīmitra, Sākārasiddhiśāstra; Ratnakīrti, Citrādvaitaprakāśavāda; Ratnākaraśānti, Prajñāpāramitopadeśa',
    stem: 'Look at a multicolored butterfly wing (*citra*): you see blue, gold, and black simultaneously in one visual field. How do Sākāra-Yogācārins (Jñānaśrīmitra, Ratnakīrti) and Nirākāra-Yogācārins (Ratnākaraśānti) clash over this phenomenon?',
    options: [
      'Sākāravādins hold that the variegated forms (*ākāras*) are *real* features of non-dual consciousness (*citrādvaita*—"variegated non-duality"); Nirākāravādins counter via *ekānekaviyoga* that if multiple distinct colors were truly real in one mind, consciousness would shatter into many parts—so all phenomenal forms (*ākāras*) are ultimately false (*alīkākāra*) illusions.',
      'Sākāravādins deny anyone can see two colors at once; Nirākāravādins claim colors exist externally as Vaiśeṣika atoms.',
      'Sākāravādins attribute colors to *Īśvara*; Nirākāravādins attribute them to *pradhāna* (primordial matter).',
      'Both schools agree that blue and gold are actually permanent Nyāya universals (*jāti*).',
    ],
    correctIndex: 0,
    correctExplanation:
      'This is the great Vikramaśīla schism (*satyākāravāda* vs. *alīkākāravāda*): Prajñākaragupta, Jñānaśrīmitra, and Ratnakīrti defend *citrādvaita*—one unitary consciousness genuinely manifests variegated forms without losing non-duality ("like a painted cloth"). Ratnākaraśānti counters: "One cannot be many!"—deploying Dharmakīrti’s own mereological razor to conclude the variegated images are ultimately unreal (*alīka*), leaving pure luminous awareness (*prakāśamātra*) formless (*nirākāra*).',
    teachingTakeaway:
      'Memorize the Tibetan/Vikramaśīla labels: *Sākāra/Satyākāra* (Prajñākaragupta, Jñānaśrīmitra, Ratnakīrti) = forms are real (*citrādvaita*); *Nirākāra/Alīkākāra* (Ratnākaraśānti) = forms are false illusions on pure luminosity.',
    distractorAnalysis: {
      1: {
        trapName: 'External-Atom Reversal',
        whyTempting: 'Uses Vaiśeṣika atomism.',
        refutation: 'Both Sākāra and Nirākāra are *Yogācāra* (*vijñaptimātra*) camps rejecting external physical atoms.',
      },
      2: {
        trapName: 'Hindu-Theistic/Sāṃkhya Mix-Up',
        whyTempting: 'Uses classical Sanskrit metaphysics.',
        refutation: '*Īśvara* and *pradhāna* belong to Nyāya/Sāṃkhya, rejected by all Buddhist Pramāṇa masters.',
      },
      3: {
        trapName: 'Realist-Universal Trap',
        whyTempting: 'Colors are often discussed as *guṇa/jāti* in Nyāya.',
        refutation: 'Both schools are staunchly nominalist (*apoha*) and deny Nyāya universals.',
      },
    },
  },
  {
    id: 'pram-q139',
    number: 139,
    tier: 'Intermediate',
    subfield: 'two-pramana-dualism',
    topic: 'Sārūpya as Epistemic Determinant',
    sourceAnchor: 'Dignāga, Pramāṇasamuccaya 1.9; Dharmakīrti, Nyāyabindu 1.20–21',
    stem: 'Suppose fire causes both a visual cognition of fire and a painful burn, or blue light hits both eye and optic nerve. In *Nyāyabindu* 1.20–21, how does Dharmakīrti explain why a visual cognition is specifically *of blue* rather than *of the eye* (which also helped cause it)?',
    options: [
      'Through *sārūpya* ("phenomenal likeness/conformity of form"): the cognition bears the specific *form/likeness of blue* (*nīlasārūpya*), not the form of the eye—so *sārūpya* functions as the *pramāṇa* establishing cognitive object-directedness.',
      'Because the eye sends a tiny physical beam outward to touch blue directly without light (*prāpyakāritva*).',
      'Because the word "blue" (*śabda*) automatically whispers inside *indriyapratyakṣa*.',
      'Because the Ātman chooses which cause to label as object via free will.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Great causal puzzle! A visual cognition has *multiple* causes: external blue (*ālambana*), the eye (*adhipati*), and the prior mental moment (*samanantara*). Why do we say "I see *blue*" instead of "I see *my eye*"? Dharmakīrti (NB 1.20–21) answers: because the cognition arises **stamped with the likeness (*sārūpya*) of blue**, not of the eye! Thus *arthasārūpyam asya pramāṇam*—the likeness itself is the *pramāṇa*, and ascertaining the object (*arthapratīti*) is the *pramāṇaphala*.',
    teachingTakeaway:
      '*Sārūpya* solves the "which cause is the object?" puzzle without invoking an external soul or spooky intentional arrow.',
    distractorAnalysis: {
      1: {
        trapName: 'Nyāya Extramission Theory',
        whyTempting: 'Nyāya actually defended *prāpyakāritva* (visual rays touching the object)!',
        refutation: 'Buddhists rejected Nyāya visual-ray contact for vision (*aprāpyakāri*), holding vision operates at a distance via causal image-transmission.',
      },
      2: {
        trapName: 'Savikalpaka Intrusion',
        whyTempting: 'Associates labels with seeing.',
        refutation: '*Indriyapratyakṣa* is strictly wordless (*kalpanāpoḍha*).',
      },
      3: {
        trapName: 'Ātman Agency Trap',
        whyTempting: 'Nyāya attributes selective attention to the Ātman’s *manas*-contact.',
        refutation: 'Buddhism denies an *Ātman* choosing cognitive objects.',
      },
    },
  },
  {
    id: 'pram-q140',
    number: 140,
    tier: 'Basic',
    subfield: 'apoha-semantics',
    topic: 'Generalization Without Shared Essence',
    sourceAnchor: 'Dignāga, Pramāṇasamuccaya 5.1–4',
    stem: 'In *Pramāṇasamuccaya* Chapter 5 (*Apohaparīkṣā*), why does Dignāga argue that verbal knowledge (*śābda*) is just a species of inference (*anumāna*)?',
    options: [
      'Because a word does not directly contact or illuminate unique particulars (*svalakṣaṇa*); like smoke signaling fire, a word functions as a conventional sign (*liṅga*) indicating exclusion of whatever lacks its stipulated criterion (*anyāpoha*).',
      'Because every speaker must recite a five-member Nyāya syllogism before speaking a noun.',
      'Because words can only refer to invisible past lives and never to empirical objects.',
      'Because Dignāga believed words and smoke are physically identical substances.',
    ],
    correctIndex: 0,
    correctExplanation:
      'PS 5 opens with the thunderbolt: *na pramāṇāntaraṃ śābdam anumānāt* ("verbal cognition is no distinct pramāṇa apart from inference"). Why? Because a word conveys its own meaning (*svārtha*) purely by excluding what is other (*anyāpoha*)—operating over *sāmānyalakṣaṇas* via conventional association (*saṃketa*), just like an inferential mark (*liṅga*).',
    teachingTakeaway:
      'In Dignāga’s system, Chapter 5 on *Apoha* isn’t an isolated linguistics appendix—it is the **semantic engine** proving why *śabda* reduces to *anumāna*!',
    distractorAnalysis: {
      1: {
        trapName: 'Syllogism Absurdity',
        whyTempting: 'Parodies formal logic.',
        refutation: 'Dignāga doesn’t even accept the five-member Nyāya syllogism for logic, much less everyday speech.',
      },
      2: {
        trapName: 'Scope Distortion',
        whyTempting: 'Scriptural claims do include *atyantaparokṣa* topics.',
        refutation: 'PS 5 analyzes *all* general words ("tree," "cow," "blue"), not just invisible realities.',
      },
      3: {
        trapName: 'Material Identity Absurdity',
        whyTempting: 'Misreads "word as inferential sign."',
        refutation: 'The parallel is *functional/epistemic* (both operate via *sāmānyalakṣaṇa* exclusion), not physical identity.',
      },
    },
  },
  {
    id: 'pram-q141',
    number: 141,
    tier: 'Advanced',
    subfield: 'late-navya-pramana',
    topic: 'Dharmottara’s Epistemic Pragmatism (Prāpaṇaśakti)',
    sourceAnchor: 'Dharmottara, Nyāyabinduṭīkā 1.1',
    stem: 'Commentators debated what makes a cognition *avisaṃvādaka* ("non-deceptive") in Dharmakīrti’s system: is it mere passive accuracy, or active guidance? How does Dharmottara define *pramāṇa* in *Nyāyabinduṭīkā* 1.1?',
    options: [
      'He defines *pramāṇa* as *prāpaṇaśakti* ("capability of enabling the agent to attain/reach the practically efficacious object"), distinguishing initial illumination (*pravṛttiviṣayapradarśana*) from the subsequent attainment (*prāpti*) itself.',
      'He defines *pramāṇa* as eternal Vedic truth entirely disconnected from human action (*pravṛtti*).',
      'He restricts *pramāṇa* only to the *final* moment when water actually touches the tongue, denying earlier perception counts as valid.',
      'He claims *avisaṃvādaka* means "agreed upon by at least three Nyāya logicians."',
    ],
    correctIndex: 0,
    correctExplanation:
      'Dharmottara’s NBT 1.1 offers a landmark pragmatic analysis: *pramāṇa* does not physically *hand* you the water (legs and hands do that!), nor is it mere truth-value in a vacuum. Rather, it illuminates the *relevant object of action* (*pravṛttiviṣaya*) in a way that gives the agent *prāpaṇaśakti* (power to attain the expected causal efficacy when acting upon it).',
    teachingTakeaway:
      'Dharmottara bridges perception and agency: seeing real water is *pramāṇa* not because seeing *is* drinking, but because it reliably points you to water that *can* quench thirst.',
    distractorAnalysis: {
      1: {
        trapName: 'Quietist Contemplation Trap',
        whyTempting: 'Sounds like a detached epistemic ideal.',
        refutation: 'Dharmakīrti and Dharmottara explicitly ground *pramāṇa* in *puruṣārthasiddhi* (accomplishment of human practical aims).',
      },
      2: {
        trapName: 'Post-Action Collapse',
        whyTempting: 'Actual quenching confirms *saṃvāda*.',
        refutation: 'If only drinking counted as *pramāṇa*, seeing water across a courtyard could never motivate walking toward it.',
      },
      3: {
        trapName: 'Consensus Caricature',
        whyTempting: 'Distorts *saṃvāda* ("agreement/consistency").',
        refutation: '*Avisaṃvādaka* means consistency with *arthakriyā* (causal efficacy), not voting among philosophers.',
      },
    },
  },
  {
    id: 'pram-q142',
    number: 142,
    tier: 'Expert',
    subfield: 'late-navya-pramana',
    topic: 'Ratnakīrti’s Two Treatises on Momentariness (Anvaya vs. Vyatireka)',
    sourceAnchor: 'Ratnakīrti, Kṣaṇabhaṅgasiddhi Anvayātmikā & Vyatirekātmikā',
    stem: 'Why did the great 11th-century Vikramaśīla master Ratnakīrti compose *two* separate treatises proving universal momentariness—*Kṣaṇabhaṅgasiddhi Anvayātmikā* and *Kṣaṇabhaṅgasiddhi Vyatirekātmikā*?',
    options: [
      'Because establishing positive concomitance (*anvaya*: whatever exists is momentary) faces different Nyāya–Mīmāṃsā objections (like *āśrayāsiddha* and *dṛṣṭānta*-search) than establishing negative contraposition (*vyatireka*: whatever is non-momentary is non-existent, via *vipakṣabādhakapramāṇa*), and Ratnakīrti answered both logical architectures independently.',
      'Because he defended momentariness in the first book and then refuted it in the second after converting to Nyāya.',
      'Because *anvayātmikā* uses perception alone while *vyatirekātmikā* uses Vedic scripture alone.',
      'Because *anvayātmikā* proves only physical pots are momentary, while *vyatirekātmikā* proves only minds are eternal.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Building directly on his teacher Jñānaśrīmitra’s monumental *Kṣaṇabhaṅgādhyāya*, Ratnakīrti crafted twin gems of formal rigor: one proving *kṣaṇikatva* via *anvaya* (positive concomitance grounded in *arthakriyā* in agreed loci like pots/clouds), and a second proving it via *vyatireka* (showing via *kramākrama* that any supposed non-momentary *vipakṣa* collapses into causal impotence = *asat*).',
    teachingTakeaway:
      'Ratnakīrti’s twin *Kṣaṇabhaṅgasiddhi* monographs represent the summit of Sanskrit analytical rigor—answering Trilocana, Vācaspati Miśra, and Nyāya objections on both fronts.',
    distractorAnalysis: {
      1: {
        trapName: 'Fake Conversion Narrative',
        whyTempting: 'Both titles sound opposing.',
        refutation: '*Anvaya* and *vyatireka* are complementary logical directions proving the **same** Buddhist thesis (*kṣaṇabhaṅga*).',
      },
      2: {
        trapName: 'Pramāṇa Swap Trap',
        whyTempting: 'Distinguishes methods.',
        refutation: 'Both treatises are rigorous *anumāna* works; neither uses Vedic scripture as *pramāṇa*.',
      },
      3: {
        trapName: 'Half-Momentariness Error',
        whyTempting: 'Splits mind and matter.',
        refutation: 'Ratnakīrti proves *all* existents (*yat sat*)—physical and mental—are strictly momentary.',
      },
    },
  },
  {
    id: 'pram-q143',
    number: 143,
    tier: 'Intermediate',
    subfield: 'trairupya-hetucakra',
    topic: 'Sādhāraṇa vs. Asādhāraṇa Inconclusiveness',
    sourceAnchor: 'Dignāga, Hetucakraḍamaru Cells 1 & 5; Dharmakīrti, Nyāyabindu 3',
    stem: 'Both Cell 1 (*sādhāraṇa*: "too common") and Cell 5 (*asādhāraṇa*: "too exclusive") are classified as inconclusive (*anaikāntika*). What crisp contrast separates them?',
    options: [
      'Cell 1 (*sādhāraṇa*, e.g., "knowable") occurs in *all* sapakṣas AND *all* vipakṣas (proving too much to discriminate), whereas Cell 5 (*asādhāraṇa*, e.g., "audible") occurs in *zero* sapakṣas AND *zero* vipakṣas (occurring nowhere outside the disputed subject).',
      'Cell 1 violates *pakṣadharmatā*, whereas Cell 5 satisfies all three *trairūpya* conditions.',
      'Cell 1 proves permanence, whereas Cell 5 proves impermanence.',
      'Cell 1 is used only by Yogācārins, whereas Cell 5 is used only by Sautrāntikas.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Think of Goldilocks logic: a valid reason must stay strictly inside *sapakṣa* (some or all) and stay completely *out* of *vipakṣa*. Cell 1 (*sādhāraṇa*, like "knowable") spills everywhere—present in both *sapakṣa* (pots) and *vipakṣa* (space). Cell 5 (*asādhāraṇa*, like "audible" for sound) stays trapped inside the subject *pakṣa* itself—appearing in zero external *sapakṣas* and zero external *vipakṣas*, leaving us zero independent corroboration of *vyāpti*.',
    teachingTakeaway:
      '*Sādhāraṇa* (Cell 1) = "Everywhere at once" (too broad). *Asādhāraṇa* (Cell 5) = "Nowhere else at all" (too narrow). Neither locks down *vyāpti*!',
    distractorAnalysis: {
      1: {
        trapName: 'Condition-1 Confusion',
        whyTempting: 'Mentions *trairūpya*.',
        refutation: 'Both Cell 1 and Cell 5 satisfy *pakṣadharmatā* (sound really is knowable and really is audible); both fail condition 2/3 distribution.',
      },
      2: {
        trapName: 'Arbitrary Polarity Trap',
        whyTempting: 'Sound debates test permanence vs. impermanence.',
        refutation: 'Being inconclusive, neither Cell 1 nor Cell 5 proves *either* permanence or impermanence.',
      },
      3: {
        trapName: 'Sectarian Attribution Trap',
        whyTempting: 'Uses real Buddhist sub-school names.',
        refutation: 'The *Hetucakra* cells diagnose formal logical fallacies regardless of sectarian affiliation.',
      },
    },
  },
  {
    id: 'pram-q144',
    number: 144,
    tier: 'Basic',
    subfield: 'dharmakirti-causal-realism',
    topic: 'Tādātmya vs. Tadutpatti Exhaustiveness',
    sourceAnchor: 'Dharmakīrti, Nyāyabindu 2.18–25; Pramāṇavārttika Svārthānumāna 2',
    stem: 'In Dharmakīrti’s theory of *svabhāvapratibandha* (natural necessary tie), why can there be NO valid positive inference outside of *tādātmya* (essential identity) and *tadutpatti* (causal origination)?',
    options: [
      'Because if X is neither identical in essence to Y (*tādātmya*) nor causally produced by Y (*tadutpatti*), then X and Y are metaphysically independent—so X could easily exist without Y, making exceptionless *vyāpti* impossible (*avyabhicāra* fails).',
      'Because the Pāli Tipiṭaka forbids using more than two philosophical categories in logic.',
      'Because *anupalabdhi* is actually a third form of positive *tadutpatti* causation.',
      'Because Nyāya Sūtra 1.1.5 already proved only two causal ties exist.',
    ],
    correctIndex: 0,
    correctExplanation:
      'PV Svārtha 2 & NB 2.18–25 deliver Dharmakīrti’s transcendental deduction of inference: suppose X and Y are *not* the same underlying entity (*tādātmya*), and X does *not* originate from Y (*tadutpatti*). Then X has zero ontological dependence on Y! Why on earth couldn’t X occur somewhere without Y? Mere past co-occurrence (*adarśanamātra*) cannot guarantee future necessity—only *tādātmya* or *tadutpatti* locks down *vyāpti*.',
    teachingTakeaway:
      'Think of Dharmakīrti’s challenge to any rival logician: "Show me an exceptionless law between X and Y. Either X *is* Y (*tādātmya*), or Y *caused* X (*tadutpatti*). If neither, your law is coincidence!"',
    distractorAnalysis: {
      1: {
        trapName: 'Tipiṭaka Anachronism',
        whyTempting: 'Pāli Nikāyas have numbered lists.',
        refutation: '*Tādātmya* and *tadutpatti* are Dharmakīrti’s 7th-century Sanskrit logical innovations, not Pāli Tipiṭaka injunctions.',
      },
      2: {
        trapName: 'Anupalabdhi Misclassification',
        whyTempting: '*Anupalabdhi* is the third *hetu*.',
        refutation: '*Anupalabdhi* establishes *negative* (absence) conclusions via *svabhāva* / perceptibility conditions, not a third positive *svabhāvapratibandha*.',
      },
      3: {
        trapName: 'Nyāya Misattribution',
        whyTempting: 'Nyāya Sūtra 1.1.5 famously lists three inferences (*pūrvavat, śeṣavat, sāmānyatodṛṣṭa*).',
        refutation: 'Nyāya actually *opposed* Dharmakīrti’s strict two-tie reduction and allowed non-causal inferences (like inferring sunrise from constellation positions).',
      },
    },
  },
  {
    id: 'pram-q145',
    number: 145,
    tier: 'Advanced',
    subfield: 'svasamvedana-idealism',
    topic: 'Ālambanaparīkṣā Critique of Aggregated Atoms',
    sourceAnchor: 'Dignāga, Ālambanaparīkṣā 1–5 & Vṛtti',
    stem: 'In *Ālambanaparīkṣā* 1–5, Dignāga tests two candidate external perceptual objects (*ālambana*): (A) individual atoms (*paramāṇu*) and (B) gross aggregates (*saṃghāta*). What crisp two-condition test knocks out *both*?',
    options: [
      'A true *ālambana* must BOTH (1) *cause* the cognition (*utpattikāraṇa*) AND (2) *resemble* the cognition’s phenomenal form (*tadābhāsatā*). Individual atoms may cause cognition, but we don’t see tiny invisible atoms (failing Condition 2); gross aggregates appear as large shapes, yet aggregates aren’t real substantial causes beyond their atoms (failing Condition 1).',
      'Individual atoms fail because they are eternal, and gross aggregates fail because they are strictly unconditioned (*asaṃskṛta*).',
      'Both fail because Dignāga denies that cognition ever has any phenomenal form (*ākāra*) at all.',
      'Individual atoms fail because they are mental concepts (*sāmānyalakṣaṇa*), while gross aggregates fail because they are invisible.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Dignāga’s *Ālambanaparīkṣā* sets an unforgettable epistemic bar for external realism: an external object is the genuine *ālambana* only if it both **causes** the sensory cognition and **matches the form** appearing in the cognition. Realists crash on both prongs: (1) single atoms are sub-perceptual (no atomic form appears in seeing a cup); (2) macroscopic "wholes" (*avayavin* / *saṃghāta*) are mere conceptual labels or non-unitary collections lacking unified causal power (like a "double moon" caused by eye-disease, not a real double moon).',
    teachingTakeaway:
      '*Ālambanaparīkṣā* (only 8 verses!) became one of the most commented texts in Indian, Tibetan, and Chinese Yogācāra (Xuanzang/Kuiji and Vinītadeva!).',
    distractorAnalysis: {
      1: {
        trapName: 'Wrong Failure Reasons',
        whyTempting: 'Vaibhāṣika atoms are impermanent, though Vaiśeṣika atoms are eternal.',
        refutation: 'Even if atoms are momentary (as in Vaibhāṣika/Sautrāntika), they still fail Condition 2 (*tadābhāsatā*): our visual image does not look like isolated sub-microscopic dots.',
      },
      2: {
        trapName: 'Nirākāra Misattribution',
        whyTempting: 'Confuses Dignāga with *nirākāra* views.',
        refutation: 'Dignāga’s entire argument *depends* on cognition possessing phenomenal form (*ākāra/ābhāsa*).',
      },
      3: {
        trapName: 'Category Inversion',
        whyTempting: 'Swaps microscopic and macroscopic properties.',
        refutation: 'Gross objects are what *appear* visibly, whereas atoms are invisible.',
      },
    },
  },
  {
    id: 'pram-q146',
    number: 146,
    tier: 'Expert',
    subfield: 'late-navya-pramana',
    topic: 'Ekānekaviyoga ("Neither One Nor Many")',
    sourceAnchor: 'Śāntarakṣita, Madhyamakālaṃkāra 1–62; Kamalaśīla, Madhyamakālaṃkārapañjikā',
    stem: 'In *Madhyamakālaṃkāra* 1, Śāntarakṣita deploys the famous *ekānekaviyoga* inference ("These entities lack intrinsic nature [*niḥsvabhāva*], because they are neither truly one nor truly many, like a reflection"). How does this argument bridge Dharmakīrtian Pramāṇa logic with Madhyamaka emptiness?',
    options: [
      'It uses Dharmakīrti’s strict *vyāpti* and *anupalabdhi* (*vyāpakānupalabdhi*: absence of the pervading disjuncts "truly one" or "truly many" entails absence of real *svabhāva*) to systematically dismantle Vaibhāṣika atoms, Sautrāntika partless instants, and even Yogācāra *sākāra* / *nirākāra* consciousness.',
      'It argues that *vyāpti* itself is completely invalid and replaces all logic with Zen paradoxes.',
      'It proves that external physical atoms are truly "one" (*ekasvabhāva*) while minds are "many."',
      'It rejects Dharmakīrti’s *svabhāva-hetu* and *anupalabdhi-hetu* as Hinayāna delusions.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Śāntarakṣita’s *Madhyamakālaṃkāra* is the crowning *Yogācāra–Svātantrika–Madhyamaka* synthesis: using Dharmakīrti’s own impeccable *trairūpya* logic (*vyāpakānupalabdhi*: anything truly real must be either *truly one* or *truly many*; neither holds upon mereological/temporal analysis), he ascends the ladder—refuting external realists (via atoms/Sautrāntika critique), affirming *vijñaptimātra* conventionally, and then applying *ekānekaviyoga* to consciousness itself to arrive at Madhyamaka emptiness.',
    teachingTakeaway:
      'In *Madhyamakālaṃkāra*, Dharmakīrti’s Pramāṇa engine doesn’t fight Madhyamaka—it becomes the **formal logical vehicle** proving emptiness!',
    distractorAnalysis: {
      1: {
        trapName: 'Anti-Logic Caricature',
        whyTempting: 'Some confuse all Madhyamaka with anti-rationalism.',
        refutation: 'Śāntarakṣita is a *Svātantrika* Mādhyamika who relies rigorously on formal *trairūpya* inference.',
      },
      2: {
        trapName: 'Realist Atomism Reversal',
        whyTempting: 'Vaibhāṣika atoms are indeed posited as indivisible ones.',
        refutation: '*Madhyamakālaṃkāra* 11–14 uses spatial-facing (*digbhāgabheda*) to refute indivisible physical atoms.',
      },
      3: {
        trapName: 'Sectarian Dismissal Trap',
        whyTempting: 'Treats Pramāṇa as merely Sautrāntika.',
        refutation: 'Śāntarakṣita honors Dignāga and Dharmakīrti as masters of conventional *pramāṇa*.',
      },
    },
  },
  {
    id: 'pram-q147',
    number: 147,
    tier: 'Intermediate',
    subfield: 'dharmakirti-causal-realism',
    topic: 'Two Types of Real Incompatibility (Virodha)',
    sourceAnchor: 'Dharmakīrti, Nyāyabindu 3.74–78; Tarkabhāṣā',
    stem: 'In *Nyāyabindu* 3, Dharmakīrti explains *viruddhopalabdhi* ("apprehending X proves the absence of Y because X and Y are incompatible," like fire proving the absence of cold touch). Which two kinds of incompatibility (*virodha*) alone does he accept as genuine?',
    options: [
      '(1) *Sahānavasthāna-virodha* (inability to coexist in the same locus, like heat and cold, verified by sequential causal extinction) and (2) *Parasparaparihāra-virodha* (mutual exclusion between contradictory opposites, like existence and non-existence, or momentariness and non-momentariness).',
      '(1) Grammatical disagreement between nouns and verbs and (2) sectarian disagreement between monks.',
      '(1) Spatial distance across mountains and (2) temporal distance across kalpas.',
      '(1) Perception vs. memory and (2) *svārtha* vs. *parārtha*.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Dharmakīrti’s NB 3.74–78 reduces all real opposition to two strict types: (1) *sahānavasthāna-virodha*—where an empirical causal series (like strong fire) destroys the conditions of another (like cold touch) so both cannot co-occur in one place; and (2) *parasparaparihāra-virodha*—logical contradiction (*X* vs. *not-X*, or eternal vs. non-eternal), where affirming one exhaustively excludes the other with no middle ground.',
    teachingTakeaway:
      'Empirical antagonism (*fire vs. cold*) and logical contradiction (*momentary vs. non-momentary*) are Dharmakīrti’s only two *virodha* engines powering *anupalabdhi* and *vipakṣabādhaka*.',
    distractorAnalysis: {
      1: {
        trapName: 'Colloquial Conflict Trap',
        whyTempting: '"Incompatibility" sounds social/linguistic.',
        refutation: '*Virodha* in NB 3 is strict causal or logical incompatibility, not social or grammatical disagreement.',
      },
      2: {
        trapName: 'Separation vs. Opposition Trap',
        whyTempting: 'Distant things don’t meet.',
        refutation: 'Mere spatial or temporal separation isn’t *virodha*; snow on a peak and fire in a valley aren’t incompatible in one locus until brought together.',
      },
      3: {
        trapName: 'Epistemic Typology Swap',
        whyTempting: 'Uses genuine Pramāṇa pairs.',
        refutation: 'Those are distinct cognitive modes, not incompatible properties.',
      },
    },
  },
  {
    id: 'pram-q148',
    number: 148,
    tier: 'Basic',
    subfield: 'trairupya-hetucakra',
    topic: 'Dignāga’s Rejection of Nyāya’s Five-Member Syllogism',
    sourceAnchor: 'Dignāga, Pramāṇasamuccaya Ch. 3–4; Dharmakīrti, Nyāyabindu 3.1–8',
    stem: 'Traditional Nyāya requires five statements (*pañcāvayava*) in public debate: *pratijñā* (thesis), *hetu* (reason), *udāharaṇa* (example + rule), *upanaya* (application), and *nigamana* (conclusion). Why do Dharmakīrti and mature Buddhist logicians pare this down to just two (statement of *vyāpti* + *dṛṣṭānta*, and statement of *pakṣadharmatā*)?',
    options: [
      'Because once a listener knows the universal rule ("Wherever there is smoke, there is fire, as in a kitchen") and the local fact ("There is smoke on the hill"), the conclusion ("Fire is on the hill") follows automatically by rational necessity—rendering *pratijñā*, *upanaya*, and *nigamana* logically redundant.',
      'Because Dignāga prohibited stating a thesis (*pratijñā*) under any circumstances, even at the start of a debate.',
      'Because Buddhist monks were forbidden by Vinaya rules from speaking more than two sentences in debate.',
      'Because the *udāharaṇa* (example) alone proves the conclusion without mentioning the hill or smoke.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In *Nyāyabindu* 3.1–8, Dharmakīrti treats *parārthānumāna* strictly as expressing the three-conditioned mark (*trirūpaliṅgākhyāna*). Stating the *vyāpti* (general rule with example) plus *pakṣadharmatā* (reason present in the subject) already delivers all three conditions! Repeating the thesis at the end (*nigamana*) and re-applying (*upanaya*) adds zero probative force—though Dharmakīrti notes a *pratijñā* may informally introduce the topic.',
    teachingTakeaway:
      'Aristotle’s syllogism has 3 lines; Nyāya’s has 5; Dharmakīrti compresses public deduction to 2 essential premises because a rational listener draws the conclusion themselves!',
    distractorAnalysis: {
      1: {
        trapName: 'Pakṣa-Prohibition Distortion',
        whyTempting: 'Dharmakīrti *does* argue the *pratijñā* is not part of the probative *proof* (*sādhana*) itself.',
        refutation: 'Saying *pratijñā* isn’t an inferential *proof-member* doesn’t mean stating what’s under dispute is forbidden; PS Ch. 3 explicitly analyzes *pakṣa* criteria.',
      },
      2: {
        trapName: 'Vinaya Fabrication',
        whyTempting: 'Invokes monastic discipline.',
        refutation: 'Purely fabricated; the reduction is strictly epistemic and logical.',
      },
      3: {
        trapName: 'Missing Pakṣadharmatā Trap',
        whyTempting: 'Honors the importance of *udāharaṇa*.',
        refutation: 'Without *pakṣadharmatā* ("smoke is on *this* hill"), a general fire–smoke rule proves nothing about the hill.',
      },
    },
  },
  {
    id: 'pram-q149',
    number: 149,
    tier: 'Expert',
    subfield: 'late-navya-pramana',
    topic: 'Jinendrabuddhi’s Viśālāmalavatī on PS 1',
    sourceAnchor: 'Jinendrabuddhi, Viśālāmalavatī Pramāṇasamuccayaṭīkā',
    stem: 'Why is Jinendrabuddhi’s (8th c.) *Viśālāmalavatī* considered indispensable by modern Sanskrit and Tibetan scholars reconstructing Dignāga’s lost Sanskrit *Pramāṇasamuccaya*?',
    options: [
      'Because Dignāga’s original Sanskrit *Pramāṇasamuccaya* and *Vṛtti* were largely lost in India (surviving mostly in Tibetan), and Jinendrabuddhi’s *Viśālāmalavatī*—recently recovered in Sanskrit manuscripts from Tibet—preserves verbatim Sanskrit fragments of Dignāga alongside rigorous Dharmakīrtian reconciliation.',
      'Because Jinendrabuddhi was Dignāga’s direct teacher who dictated *Pramāṇasamuccaya* before Dignāga wrote *Hetucakra*.',
      'Because *Viśālāmalavatī* is the only commentary written in Pāli rather than Sanskrit.',
      'Because Jinendrabuddhi wrote it specifically to refute Dharmakīrti and restore Nyāya *pramāṇasaṃplava*.',
    ],
    correctIndex: 0,
    correctExplanation:
      'For over a century, Dignāga’s Sanskrit *Pramāṇasamuccaya* was known only through Tibetan translations and scattered quotations in Nyāya/Mīmāṃsā works. The discovery and critical editing (by Ernst Steinkellner et al.) of the Sanskrit manuscript of Jinendrabuddhi’s *Viśālāmalavatī* (c. 8th c., post-Dharmakīrti) revolutionized Buddhist studies by restoring huge stretches of Dignāga’s exact Sanskrit *kārikās* and *vṛtti* (*pramāṇa* prose).',
    teachingTakeaway:
      'Remember the commentarial lineage: **Dignāga** (PS) → **Dharmakīrti** (PV/PVin) → **Jinendrabuddhi** (*Viśālāmalavatī*, Sanskrit recovery of PS)!',
    distractorAnalysis: {
      1: {
        trapName: 'Chronological Inversion',
        whyTempting: 'Associates the two names closely.',
        refutation: 'Jinendrabuddhi lived in the 8th century, roughly 200 years *after* Dignāga and *after* Dharmakīrti.',
      },
      2: {
        trapName: 'Language Confusion Trap',
        whyTempting: 'Theravāda uses Pāli.',
        refutation: '*Viśālāmalavatī* is a high classical Sanskrit *ṭīkā*.',
      },
      3: {
        trapName: 'Anti-Dharmakīrti Trap',
        whyTempting: 'Jinendrabuddhi occasionally notes where Dignāga differs from Dharmakīrti (e.g., on *abhrānta*).',
        refutation: 'He interprets Dignāga sympathetically in light of Dharmakīrti and never defends Nyāya *pramāṇasaṃplava*.',
      },
    },
  },
  {
    id: 'pram-q150',
    number: 150,
    tier: 'Intermediate',
    subfield: 'apoha-semantics',
    topic: 'Co-Referential Predication (Sāmānādhikaraṇya) via Apoha',
    sourceAnchor: 'Dignāga, Pramāṇasamuccaya 5.14–16; Śāntarakṣita, TS 1090ff.',
    stem: 'In Sanskrit semantics, if "blue" and "lotus" signify completely different positive universals (*blueness* vs. *lotusness*), how could "blue lotus" (*nīlotpala*) refer to one single thing without collapsing blueness into lotusness? How does Dignāga’s *apoha* solve this?',
    options: [
      'A single particular flower can simultaneously fall outside *non-blue* things AND outside *non-lotus* things—two distinct negative exclusions effortlessly intersect on the very same concrete particular without requiring two positive universals to fuse.',
      'By claiming "blue" and "lotus" are exact synonyms that exclude the exact same set of non-objects.',
      'By asserting a third eternal universal called "bluelotus-ness" (*nīlotpalatva*) inheres in the flower.',
      'By denying that adjectives and nouns can ever meaningfully combine in ordinary language.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Dignāga’s *sāmānādhikaraṇya* (co-reference) argument in PS 5 is one of his proudest proofs for *apoha* over Nyāya realism: if "blue" denotes *blueness* and "lotus" denotes *lotusness*, the sentence "this lotus is blue" either equates two distinct universals (false!) or needs extra inherence glue. Under *apoha*, "blue" trims away all non-blue items and "lotus" trims away all non-lotuses; their intersection cleanly pinpoints one real particular without multiplying essences!',
    teachingTakeaway:
      'Think of Venn-diagram subtraction: "Not non-blue" ∩ "Not non-lotus" narrows down one flower by successive exclusions—zero Platonic glue required.',
    distractorAnalysis: {
      1: {
        trapName: 'Synonymy Collapse',
        whyTempting: 'Would explain co-reference trivially.',
        refutation: 'If "blue" and "lotus" excluded the exact same set, "blue lotus" would be a redundant tautology like "lotus lotus."',
      },
      2: {
        trapName: 'Compound-Universal Absurdity',
        whyTempting: 'Satirizes Nyāya realism.',
        refutation: 'Udayana’s *jātibādhakas* (*saṃkara*) explicitly block compound real universals; Buddhists reject *jāti* altogether.',
      },
      3: {
        trapName: 'Semantic Nihilism Trap',
        whyTempting: 'Misreads Buddhist skepticism of words.',
        refutation: 'PS 5 explains *how* qualification (*viśeṣaṇaviśeṣyabhāva*) succeeds via *apoha*, rather than denying it works.',
      },
    },
  },
];
