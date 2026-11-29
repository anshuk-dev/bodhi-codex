import type { ExamQuestion } from '../../../types/philosophy.ts';

export const questionsPart2: ExamQuestion[] = [
  {
    id: 'pram-q151',
    number: 151,
    tier: 'Basic',
    subfield: 'two-pramana-dualism',
    topic: 'Dignāga’s Four Salutation Epithets & Dharmakīrti’s Mapping',
    sourceAnchor: 'Dignāga, Pramāṇasamuccaya 1.1; Dharmakīrti, Pramāṇavārttika Pramāṇasiddhi 1–10',
    stem: 'Dignāga’s opening verse in *Pramāṇasamuccaya* 1.1 honors the Buddha with four epithets alongside *pramāṇabhūta*: *jagaddhitaiṣin* ("benefactor of the world"), *śāstṛ* ("teacher"), *sugata* ("well-gone"), and *tāyin* ("protector"). How does Dharmakīrti systematically organize these four in *Pramāṇasiddhi*?',
    options: [
      'As four unrelated poetic titles borrowed from Vedic hymns to Indra.',
      'As a causal-soteriological sequence: *jagaddhitaiṣin* (compassionate intent) and *śāstṛ* (teaching wisdom) constitute the *causes* of Buddhahood, while *sugata* (personal liberation) and *tāyin* (liberating others) constitute its *fruits* (*phala*).',
      'As the four varieties of *pratyakṣa*: sensory, mental, reflexive, and yogic.',
      'As four Nyāya *pramāṇas* temporarily adopted before rejecting *śabda* and *upamāna*.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In *Pramāṇasiddhi*, Dharmakīrti transforms Dignāga’s brief salutation into a 285-verse philosophy of religious authority: *jagaddhitaiṣin* (great compassion) + *śāstṛ* (pedagogical wisdom) are the cultivated *causes* (*hetusampad*) across lifetimes, producing *sugata* (self-benefit, complete abandonment of obscurations) and *tāyin* (other-benefit, revealing the Four Noble Truths)—proving *pramāṇabhūta* means cultivated, not eternal, authority.',
    teachingTakeaway:
      'Dharmakīrti reads Dignāga’s opening salutation like a rigorous logical argument proving *why* the Buddha’s teaching is epistemically trustworthy.',
    distractorAnalysis: {
      0: {
        trapName: 'Ornamental Poetry Dismissal',
        whyTempting: 'Sanskrit treatises often begin with conventional *maṅgala* verses.',
        refutation: 'Dharmakīrti explicitly insists Dignāga’s salutation is a concentrated logical summary, not empty literary ornament.',
      },
      2: {
        trapName: 'Perception-Typology Confusion',
        whyTempting: 'Both lists have four items in Chapter 1.',
        refutation: 'The four perceptions (*indriya, mānasa, svasaṃvedana, yogi*) appear in PS 1.4–6, not the PS 1.1 salutation.',
      },
      3: {
        trapName: 'Nyāya-Pluralism Trap',
        whyTempting: 'Fourfold count matches Nyāya’s four *pramāṇas*.',
        refutation: 'Dignāga rejects Nyāya’s four *pramāṇas* immediately in PS 1.2.',
      },
    },
  },
  {
    id: 'pram-q152',
    number: 152,
    tier: 'Intermediate',
    subfield: 'two-pramana-dualism',
    topic: 'Dignāga’s Critique of the Vādavidhi Definition of Perception',
    sourceAnchor: 'Dignāga, Pramāṇasamuccaya 1.13–17 (Vādavidhi examination)',
    stem: 'In *Pramāṇasamuccaya* Ch. 1, Dignāga criticizes the definition of perception in *Vādavidhi* (traditionally linked to Vasubandhu): "Perception is cognition arising from that object" (*tato’rthād vijñānaṃ pratyakṣam*). Why does Dignāga reject this seemingly empirical formula?',
    options: [
      'Because Dignāga denies that external or internal causes play any role in producing cognition.',
      'Because *tato’rthāt* ("from that object") applies only to yogic perception, never ordinary eyes.',
      'Because any cognition—including inferential or erroneous conceptual cognitions—is causally conditioned by its object; *tato’rthāt* fails to exclude *kalpanā* (concepts) and fails to handle multiple causal conditions (*ālambana* vs. *adhipati*) cleanly.',
      'Because *Vādavidhi* was a Cārvāka materialist treatise denying inference.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In PS 1.13–17, Dignāga shows *tato’rthāt* ("from that object") is both too broad and ambiguous: even an illusory or conceptual cognition arises from causal conditions (including prior impressions and objects), and sense cognitions arise from *many* causes (sense organ, light, mind, object). Only *kalpanāpoḍha* ("free from conceptual construction") cleanly marks off *pratyakṣa* from *anumāna* and *vikalpa*.',
    teachingTakeaway:
      'Causal origin ("born from an object") is never enough to define perception—since conceptual judgments also depend on objects. Non-conceptuality (*kalpanāpoḍha*) is the true razor.',
    distractorAnalysis: {
      0: {
        trapName: 'Anti-Causal Caricature',
        whyTempting: 'Dignāga’s Yogācāra side questions external atoms.',
        refutation: 'Dignāga affirms causal dependence (*ālambana-pratyaya*); he rejects *tato’rthāt* as an inadequate *definition* of *pratyakṣa*.',
      },
      1: {
        trapName: 'Yogic-Only Distortion',
        whyTempting: 'Yogic perception is non-ordinary.',
        refutation: '*Vādavidhi* defined ordinary sensory perception, not exclusively *yogipratyakṣa*.',
      },
      3: {
        trapName: 'School Misattribution',
        whyTempting: 'Cārvākas do privilege perception.',
        refutation: '*Vādavidhi* is an early Buddhist dialectical treatise (generally attributed to Vasubandhu), not a Cārvāka text.',
      },
    },
  },
  {
    id: 'pram-q153',
    number: 153,
    tier: 'Advanced',
    subfield: 'two-pramana-dualism',
    topic: 'Dignāga’s Critique of Vaiśeṣika & Sāṃkhya Perception Models',
    sourceAnchor: 'Dignāga, Pramāṇasamuccaya 1.25–44 (Vaiśeṣika & Sāṃkhya sections)',
    stem: 'In *Pramāṇasamuccaya* Ch. 1, after critiquing *Vādavidhi* and Nyāya, Dignāga turns to Vaiśeṣika (perception born of *ātmendriyamanorthasannikarṣa*: Self–sense–mind–object contact) and Sāṃkhya (*śrotrādivṛtti*: functioning of ear, etc.). What core dilemma does he press against both?',
    options: [
      'Both systems omit *svataḥprāmāṇya* of the Vedas from sensory vision.',
      'Both systems deny that sense organs like eyes and ears play any role in visual or auditory cognition.',
      'Both systems define perception as strictly *kalpanāpoḍha*, borrowing Dignāga’s own verse.',
      'Vaiśeṣika relies on an omnipresent, unchanging *Ātman* incapable of dynamic contact with *manas* and real *dravyas/sāmānyas* that escape bare sensation, while Sāṃkhya’s *śrotrādivṛtti* traps immutable *Puruṣa* between being an inactive non-cognizer or mutably transforming like *buddhi*.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In PS 1.25–44, Dignāga dismantles rival Brahmanical definitions of perception: against Vaiśeṣika, an omnipresent, eternal *Ātman* cannot meaningfully enter new spatial contact (*sannikarṣa*) with *manas*, nor are substances/universals directly perceived apart from sense-impressions; against Sāṃkhya, if *buddhi* transforms while *Puruṣa* stays utterly immutable, *Puruṣa* cannot genuinely cognize—and if *Puruṣa* transforms, it loses eternality.',
    teachingTakeaway:
      'Dignāga’s Ch. 1 polemic shows *every* rival perception theory collapses because it anchors cognition in permanent substances (*Ātman/Puruṣa*) instead of momentary *vijñāna*.',
    distractorAnalysis: {
      0: {
        trapName: 'Mīmāṃsā-Confusion Trap',
        whyTempting: 'Dignāga does critique Mīmāṃsā right after Sāṃkhya in PS 1.45ff.',
        refutation: '*Svataḥprāmāṇya* of the Vedas is Mīmāṃsā’s doctrine, not the focus of the Vaiśeṣika/Sāṃkhya perception sections.',
      },
      1: {
        trapName: 'Sense-Denial Fabrication',
        whyTempting: 'Both schools distinguish consciousness from physical senses.',
        refutation: 'Both Vaiśeṣika (*indriya*) and Sāṃkhya (*śrotrādivṛtti*) explicitly include sense organs in their definitions of perception.',
      },
      2: {
        trapName: 'Plagiarism Inversion',
        whyTempting: 'Sounds clever.',
        refutation: 'Neither Vaiśeṣika nor Sāṃkhya defined perception as *kalpanāpoḍha*; they included substance/universal apprehension.',
      },
    },
  },
  {
    id: 'pram-q154',
    number: 154,
    tier: 'Expert',
    subfield: 'two-pramana-dualism',
    topic: 'Conceptual Thought as Self-Aware Pratyakṣa Internally',
    sourceAnchor: 'Dignāga, Pramāṇasamuccaya 1.6cd–7ab; Jinendrabuddhi, Viśālāmalavatī',
    stem: 'In *Pramāṇasamuccaya* 1.7ab, Dignāga makes a startling concession: "Even conceptual cognition (*kalpanā*) is *pratyakṣa* with respect to its own self-awareness (*svasaṃvedya*), though NOT with respect to its external object." Why does this NOT contradict *kalpanāpoḍha*?',
    options: [
      'Because when a thought ("pot") occurs, the *reflexive awareness* (*svasaṃvedana*) of the mental episode’s arising is itself non-conceptual and direct (*pratyakṣa* of its own mental occurrence), even while the *intentional content* projected outward ("pot") is conceptual (*kalpanā*) and thus non-perceptual.',
      'Because Dignāga changed his mind mid-chapter and accepted Nyāya’s *savikalpaka pratyakṣa*.',
      'Because *kalpanā* only happens in *svapna* (dreams), whereas *svasaṃvedana* happens only when awake.',
      'Because *pratyakṣa* means "inferential" whenever applied to mental concepts.',
    ],
    correctIndex: 0,
    correctExplanation:
      'This is one of the deepest subtleties in PS 1.7ab: take a conceptual judgment "That is a cow." *With respect to the external cow* (*arthe*), it is conceptual (*kalpanā*), NOT perception. Yet *as a conscious mental event occurring right now*, it is directly self-luminous (*svasaṃvedya*) without needing a second concept to observe itself—making its internal self-manifestation non-conceptual *pratyakṣa*!',
    teachingTakeaway:
      'Every thought is **conceptual toward its represented object**, yet **non-conceptually self-evident in its own occurrence**!',
    distractorAnalysis: {
      1: {
        trapName: 'Savikalpaka Concession Trap',
        whyTempting: 'Sounds like Dignāga is allowing conceptual perception.',
        refutation: 'PS 1.7ab explicitly denies that *kalpanā* is *pratyakṣa* regarding external objects (*na arthe*), preserving *kalpanāpoḍha*.',
      },
      2: {
        trapName: 'Dream-Boundary Fabrication',
        whyTempting: 'Distinguishes waking vs. dream states.',
        refutation: 'Ordinary waking thoughts are *kalpanā*, and *svasaṃvedana* characterizes every mental state waking or dreaming.',
      },
      3: {
        trapName: 'Lexical Reversal',
        whyTempting: 'Purely verbal confusion.',
        refutation: '*Pratyakṣa* never means "inferential" (*anumāna*) in Buddhist epistemology.',
      },
    },
  },
  {
    id: 'pram-q155',
    number: 155,
    tier: 'Intermediate',
    subfield: 'two-pramana-dualism',
    topic: 'Three Epistemic Domains: Pratyakṣa, Parokṣa, Atyantaparokṣa',
    sourceAnchor: 'Dharmakīrti, Nyāyabindu 1–2; Pramāṇavārttika Parārthānumāna 98–108; Tarkabhāṣā',
    stem: 'Buddhist Pramāṇa scholasticism classifies knowable matters into three epistemic tiers: *pratyakṣa* (directly perceptible), *parokṣa* (hidden, inferable via empirical *liṅga*), and *atyantaparokṣa* (radically inaccessible). Which domain belongs to *atyantaparokṣa*, and how is it legitimately evaluated?',
    options: [
      'Visible fire on a distant mountain, verified purely by *indriyapratyakṣa*.',
      'Subtle karmic maturation details and remote cosmic realms beyond ordinary perception or empirical *svabhāva/kārya* inference, evaluated conditionally via *āgamāśritānumāna* (scripture vetted for internal coherence and non-contradiction in the perceptible/inferable tiers).',
      'Simple sensory colors like blue and yellow, evaluated by *upamāna*.',
      'Mathematical truths like 2+2=4, evaluated by *arthāpatti*.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Dharmakīrti divides objects into (1) *pratyakṣa* (present sensory particulars), (2) *parokṣa* (concealed empirical facts like fire behind a hill, known by *anumāna*), and (3) *atyantaparokṣa* (radically inaccessible truths like exact karmic fruit or remote realms). Since we cannot directly verify *atyantaparokṣa* by eyes or ordinary smoke-like signs, we test the scripture’s *empirically checkable* claims (*pratyakṣa/parokṣa* consistency + absence of internal contradiction = *trikoṭiśuddha*) before trusting its *atyantaparokṣa* reports via *āgamāśritānumāna*.',
    teachingTakeaway:
      'Even when Buddhist logicians allow scriptural reliance on *atyantaparokṣa* ("radically hidden") karmic details, it remains a *vetted inference*—never blind *svataḥprāmāṇya*!',
    distractorAnalysis: {
      0: {
        trapName: 'Mere-Parokṣa Confusion',
        whyTempting: 'Distant fire is hidden from view.',
        refutation: 'Fire behind a smoky ridge is merely *parokṣa* (empirically inferable via *kārya-hetu*), not *atyantaparokṣa*.',
      },
      2: {
        trapName: 'Direct-Sensory Swap',
        whyTempting: 'Lists basic colors.',
        refutation: 'Colors are *pratyakṣa* (*svalakṣaṇa*), and Buddhists reject *upamāna*.',
      },
      3: {
        trapName: 'Mīmāṃsā-Arthāpatti Trap',
        whyTempting: 'Cites a non-sensory truth.',
        refutation: 'Buddhists reject *arthāpatti* as an independent pramāṇa.',
      },
    },
  },
  {
    id: 'pram-q156',
    number: 156,
    tier: 'Advanced',
    subfield: 'two-pramana-dualism',
    topic: 'Dignāga’s Traikālyaparīkṣā (Examination of the Three Times)',
    sourceAnchor: 'Dignāga, Traikālyaparīkṣā (Tibetan Tengyur)',
    stem: 'Dignāga’s short treatise *Traikālyaparīkṣā* (heavily adapted from Bhartṛhari’s *Vākyapadīya* 3.3.52–84) examines *pramāṇa* and *prameya* across past, present, and future. What core dialectical point does it establish?',
    options: [
      'That a valid cognition must exist identically across past, present, and future like an eternal Veda.',
      'That *pramāṇa* can only cognize future objects, never present ones.',
      'That treating external object (*prameya*) and cognition (*pramāṇa*) as wholly independent real entities standing in an external causal/relational bridge across the three times collapses into temporal contradictions—supporting their non-dual, momentary phenomenal interdependence.',
      'That time (*kāla*) is the fifth *pramāṇa* omitted from *Pramāṇasamuccaya*.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In *Traikālyaparīkṣā* (surviving in Tibetan translation, strikingly borrowing verses from Bhartṛhari’s *Sambandhasamuddeśa*!), Dignāga probes whether an external *prameya* relates to *pramāṇa* when the object is past, future, or present: if present simultaneously, how does one cause the other? If past/future, how does a non-existent item relate? The impasse undermines externalist subject–object dualism.',
    teachingTakeaway:
      '*Traikālyaparīkṣā* reveals Dignāga’s creative engagement with the great Grammarian Bhartṛhari—repurposing Bhartṛhari’s relational paradoxes for Buddhist Yogācāra epistemology.',
    distractorAnalysis: {
      0: {
        trapName: 'Eternalist Reversal',
        whyTempting: 'Bhartṛhari held *śabdabrahman* is eternal.',
        refutation: 'Dignāga repurposes Bhartṛhari’s verses to *refute* eternal external relations, not defend an eternal Veda.',
      },
      1: {
        trapName: 'Temporal Distortion',
        whyTempting: 'Focuses on future time.',
        refutation: 'Dignāga denies future objects can serve as perceptual *ālambana*.',
      },
      3: {
        trapName: 'Fake Fifth Pramāṇa',
        whyTempting: 'Mentions *kāla*.',
        refutation: 'Dignāga strictly admits only two *pramāṇas* (*pratyakṣa* and *anumāna*).',
      },
    },
  },
  {
    id: 'pram-q157',
    number: 157,
    tier: 'Expert',
    subfield: 'two-pramana-dualism',
    topic: 'Dhārāvāhikajñāna (Continuous Stream of Perception) & Ajñātārtha',
    sourceAnchor: 'Dharmakīrti, Pramāṇavārttika Pramāṇasiddhi 5; Dharmottara, Nyāyabinduṭīkā 1.1',
    stem: 'Dharmakīrti defines *pramāṇa* as revealing an *uncomprehended* object (*ajñātārthaprakāśa*). Opponents object: "When I stare steadily at a stationary pot for five seconds (*dhārāvāhikajñāna*), moments 2–5 seem to see the *same* pot—aren’t they redundant (*gṛhītagrāhi*)?" How do Dharmakīrti and Dharmottara resolve this?',
    options: [
      'They concede that moments 2–5 of staring at a pot are invalid errors (*bhrānta*).',
      'They reply that staring at a pot for five seconds is actually *anumāna*, not *pratyakṣa*.',
      'They introduce *upamāna* solely to validate moments 2–5 of steady gazing.',
      'They explain that because *all* reality is strictly momentary (*kṣaṇika*), each successive instant of sensory perception grasps a brand-new momentary pot-*svalakṣaṇa*—it is only the sluggish *conceptual* overlay ("this same pot") that mistakes a fresh series for an old static object.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In Nyāya/Mīmāṃsā, *dhārāvāhikajñāna* (sustained staring at one persistent pot) posed a notorious puzzle for any "novelty" (*anadhigata/ajñāta*) criterion of *pramāṇa*. Dharmakīrti and Dharmottara solve it effortlessly via *kṣaṇikatva* (universal momentariness): pot-moment-2 is numerically *distinct* from pot-moment-1! Every instant of *indriyapratyakṣa* genuinely reveals an *unseen* fresh *svalakṣaṇa*; only subsequent *vikalpa* blurs them into "the same old pot."',
    teachingTakeaway:
      'Momentariness (*kṣaṇabhaṅga*) solves a classic epistemology puzzle: you can never step into—or perceive—the exact same pot twice!',
    distractorAnalysis: {
      0: {
        trapName: 'Absurd Error Concession',
        whyTempting: 'If novelty failed, it *would* be non-pramāṇa.',
        refutation: 'Dharmakīrti’s momentariness saves sustained perception as genuinely valid at every instant.',
      },
      1: {
        trapName: 'Inference Misclassification',
        whyTempting: 'Sustained observation feels thoughtful.',
        refutation: 'Open-eyed staring at a visible pot remains *indriyapratyakṣa*, not *anumāna*.',
      },
      2: {
        trapName: 'Upamāna Smuggling',
        whyTempting: 'Comparing moment 2 with moment 1 sounds like analogy.',
        refutation: 'Buddhists never admit *upamāna*, and sensory moments don’t compare past moments.',
      },
    },
  },
  {
    id: 'pram-q158',
    number: 158,
    tier: 'Basic',
    subfield: 'two-pramana-dualism',
    topic: 'Etymology of Pramāṇa (Karaṇa / Sādhakatama)',
    sourceAnchor: 'Pāṇini, Aṣṭādhyāyī 1.4.42; Dignāga, PS 1.8–9; Dharmottara, NBT 1.1',
    stem: 'In Sanskrit grammar, *pramāṇa* combines *pra-mā* ("accurate measuring/cognizing") with the instrumental suffix *-ana* (*karaṇa*: "most effective causal instrument," *sādhakatama*). Why does this grammatical point ignite a major battle between Nyāya and Dignāga?',
    options: [
      'Nyāya insists a *karaṇa* (instrument, e.g., eye or sense-contact) must be causally *distinct* from its result (*pramāṇaphala*, cognition), whereas Dignāga collapses *pramāṇa* and *pramāṇaphala* into one non-dual cognitive event where the cognition’s object-likeness (*sārūpya*) acts as metaphorical "instrument."',
      'Dignāga argues *-ana* makes *pramāṇa* mean "eternal divine scripture" rather than "instrument."',
      'Nyāya denies that *pramāṇa* has anything to do with knowledge and treats it solely as a ritual altar measure.',
      'Dignāga rejects Pāṇinian grammar and invents a non-Sanskrit etymology from Tibetan.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Just as an axe (*karaṇa*) is distinct from the cutting of a tree (*phala*), Nyāya insists *pramāṇa* (sense-object contact or inferential knowledge of *vyāpti*) must be a separate causal tool producing the result (*pramiti*). Dignāga (PS 1.8–9) counters that unlike an axe, *sārūpya* (the cognition’s own object-conformity) is *intrinsic* to the arising cognition—so *pramāṇa* and *phala* are two functional perspectives on *one* cognitive act.',
    teachingTakeaway:
      'Nyāya = "Axe cuts tree" (separate tool + separate result). Dignāga = "Self-determining likeness" (tool and result are one cognitive event).',
    distractorAnalysis: {
      1: {
        trapName: 'Mīmāṃsā Distortion',
        whyTempting: 'Mīmāṃsā reveres Vedic *śabda*.',
        refutation: 'Dignāga never interprets *-ana* to mean eternal scripture.',
      },
      2: {
        trapName: 'Pre-Philosophical Literalism',
        whyTempting: '*Mā* indeed relates to measuring.',
        refutation: 'Nyāya is India’s flagship epistemological school treating *pramāṇa* rigorously as means of valid knowledge (*pramākaraṇa*).',
      },
      3: {
        trapName: 'Anachronistic Language Trap',
        whyTempting: 'Dignāga’s PS survived in Tibetan.',
        refutation: 'Dignāga wrote in classical Sanskrit centuries before Tibetan script was standardized.',
      },
    },
  },
  {
    id: 'pram-q159',
    number: 159,
    tier: 'Intermediate',
    subfield: 'two-pramana-dualism',
    topic: 'Reduction of Mīmāṃsā’s Sixth Pramāṇa (Abhāva)',
    sourceAnchor: 'Dharmakīrti, Nyāyabindu 2.12–14; Śāntarakṣita, TS Ch. 19 (Abhāvaparīkṣā)',
    stem: 'Bhāṭṭa Mīmāṃsakas recognize a sixth independent *pramāṇa* called *abhāva* ("non-existence/non-apprehension," claiming that knowing "there is no pot here" requires a special cognitive instrument beyond perception and inference). How do Dharmakīrti and Śāntarakṣita dispose of this sixth *pramāṇa*?',
    options: [
      'By accepting *abhāva* as a fifth *pratyakṣa* subtype alongside *yogipratyakṣa*.',
      'By showing that knowing an absence when all conditions of perceptibility are met (*upalabdhilakṣaṇaprāpta*) is nothing over and above *anupalabdhi-hetu*—a negative species of *anumāna* grounded in perceiving the empty locus (*bhūtala*).',
      'By claiming Buddhists can never know that anything is absent anywhere.',
      'By redefining *abhāva* as an eternal positive substance (*dravya*) grasped by *upamāna*.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Kumārila argued that since senses only contact *positive* things, knowing "there is no pot on this table" must come from a distinct sixth *pramāṇa* (*abhāva/anupalabdhi*). Dharmakīrti and Śāntarakṣita counter: what we *perceive* directly is simply the bare table (*kevala-bhūtala*) together with all conditions for seeing a pot if one were there; from that perception + non-apprehension, *anumāna* (*anupalabdhi-hetu*) infers the practical license to treat the table as pot-free (*vyavahāra*).',
    teachingTakeaway:
      'Mīmāṃsā turns "not seeing a pot" into a separate 6th *pramāṇa* (*abhāva*); Dharmakīrti folds it neatly into **inference** (*anupalabdhi-hetu*)!',
    distractorAnalysis: {
      0: {
        trapName: 'Perception-Subtypes Error',
        whyTempting: 'Four perception subtypes exist.',
        refutation: 'There is no fifth *pratyakṣa*; *anupalabdhi* is classified strictly under *anumāna* (NB Ch. 2).',
      },
      2: {
        trapName: 'Skeptical Caricature',
        whyTempting: 'Buddhists do deny real *abhāva* entities.',
        refutation: 'Denying *metaphysical* non-existence-stuff doesn’t stop Buddhists from making true *epistemic* judgments of absence ("no pot here").',
      },
      3: {
        trapName: 'Double-Error Trap',
        whyTempting: 'Uses Sanskrit metaphysical jargon.',
        refutation: 'Buddhists reject both eternal *abhāva* substances and *upamāna*.',
      },
    },
  },
  {
    id: 'pram-q160',
    number: 160,
    tier: 'Advanced',
    subfield: 'two-pramana-dualism',
    topic: 'Why Doubt (Saṃśaya) & Lucky Guesses Fail Pramāṇa',
    sourceAnchor: 'Dharmakīrti, Pramāṇavārttika Pramāṇasiddhi 1–6; Dharmottara, Nyāyabinduṭīkā 1.1',
    stem: 'Suppose someone peers through twilight fog at a tall silhouette and thinks "That might be a person, or maybe a tree stump," or randomly guesses "There’s water behind that dune" and happens to get lucky. Why does Dharmakīrti exclude *both* doubt (*saṃśaya*) and lucky guesswork from *pramāṇa*?',
    options: [
      'Because neither relies on Sanskrit scripture (*āgama*).',
      'Because both are *kalpanāpoḍha* and *pramāṇa* requires words.',
      'Because doubt lacks determinate ascertainment (*aniścaya*, failing to guide action reliably), while a lucky guess lacks a grounded causal or inferential tie (*avisaṃvādakatva* via *pratyakṣa* or *svabhāvapratibandha* *anumāna*)—being *akasmāt* (accidental) rather than epistemic reliability.',
      'Because Dharmakīrti actually accepts lucky guesses as valid *pramāṇa* so long as they quench thirst.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In Dharmottara’s NBT 1.1 and Dharmakīrti’s PV/NB, *pramāṇa* requires **non-accidental epistemic reliability** (*avisaṃvādaka*): (1) *saṃśaya* (wavering between "post or person") fails *niścaya* and cannot decisively guide *arthakriyā*; (2) a lucky guess or mirage-prompted walk that stumbles on real hidden water fails *pramāṇa* because the cognition’s own content (*ākāra*/reason) did not reliably track the water (*saṃvāda* was merely accidental, not born of valid *pratyakṣa* or *anumāna*).',
    teachingTakeaway:
      'Long before Edmund Gettier, Dharmakīrti and Dharmottara distinguished **lucky true belief** from **epistemically grounded *pramāṇa***!',
    distractorAnalysis: {
      0: {
        trapName: 'Scripturalism Trap',
        whyTempting: 'Scripture is discussed in *Pramāṇasiddhi*.',
        refutation: 'Ordinary empirical *pramāṇa* requires *pratyakṣa* or *anumāna*, never Sanskrit scripture.',
      },
      1: {
        trapName: 'Conceptuality Inversion',
        whyTempting: 'Mentions *kalpanāpoḍha*.',
        refutation: 'Doubt and guessing are *conceptual* (*savikalpaka*), not *kalpanāpoḍha*; and *pratyakṣa* does NOT require words.',
      },
      3: {
        trapName: 'Crude Pragmatism Trap',
        whyTempting: 'Misreads Dharmakīrti’s pragmatism as "whatever works by accident."',
        refutation: 'Dharmakīrti explicitly insists *pramāṇa* excludes *saṃvāda* by sheer coincidence (*kākatālīya*).',
      },
    },
  },
  {
    id: 'pram-q161',
    number: 161,
    tier: 'Expert',
    subfield: 'two-pramana-dualism',
    topic: 'Rational Verification of the Four Noble Truths',
    sourceAnchor: 'Dharmakīrti, Pramāṇavārttika Pramāṇasiddhi 145–285',
    stem: 'In the second half of *Pramāṇavārttika Pramāṇasiddhi*, why does Dharmakīrti undertake an elaborate rational defense of the Four Noble Truths (impermanence, suffering, *nairātmya*, cessation, and the path) inside a treatise on logic and epistemology?',
    options: [
      'To convert the Four Noble Truths into five-member Nyāya syllogisms required for monastic ordination.',
      'To argue that logic (*anumāna*) is useless for liberation and must be abandoned before entering the path.',
      'To prove that *duḥkha* is an eternal Vaiśeṣika universal (*jāti*) residing in all souls.',
      'To prove the Buddha’s title *pramāṇabhūta* by showing that his *core soteriological diagnoses* (that clinging to a permanent self breeds suffering, and insight into momentariness/selflessness ends it) can be independently verified by *pratyakṣa* and *anumāna*, rather than accepted on mere faith.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Dharmakīrti’s *Pramāṇasiddhi* bridges secular logic and Buddhist soteriology: to justify trusting the Buddha even on subtler karmic matters (*atyantaparokṣa*), one must verify that his *central diagnostic claims* (Four Noble Truths—impermanence, the causal link between *ātmagrāha* and *kleśa/duḥkha*, and the possibility of liberation via *nairātmya-bhāvanā*) withstand rigorous *pramāṇa* scrutiny.',
    teachingTakeaway:
      '*Pramāṇasiddhi* makes Dharmakīrti’s logic unapologetically soteriological: epistemology proves the Dharma’s core diagnosis is *rationally sound*, not blind dogma.',
    distractorAnalysis: {
      0: {
        trapName: 'Nyāya-Format Error',
        whyTempting: 'Dharmakīrti does formalize arguments.',
        refutation: 'Dharmakīrti rejects Nyāya’s five-member syllogism (*pañcāvayava*) and never links logic to Vinaya ordination rules.',
      },
      1: {
        trapName: 'Anti-Rationalist Inversion',
        whyTempting: 'Some later traditions emphasize non-conceptual meditation.',
        refutation: 'Dharmakīrti stresses that *yogipratyakṣa* presupposes prior rational *cintā* verification via *anumāna* (*bhūtārtha*).',
      },
      2: {
        trapName: 'Realist-Universal Trap',
        whyTempting: 'Uses Vaiśeṣika terminology.',
        refutation: 'Dharmakīrti denies eternal *jāti* universals and defines suffering via conditioned momentary *saṃskāras*.',
      },
    },
  },
  {
    id: 'pram-q162',
    number: 162,
    tier: 'Intermediate',
    subfield: 'two-pramana-dualism',
    topic: 'Why Memory (Smṛti) Is Excluded from Pramāṇa',
    sourceAnchor: 'Dharmakīrti, Pramāṇavārttika Pramāṇasiddhi 5; Nyāyabinduṭīkā 1.1',
    stem: 'Episodic memory ("I saw a blue lotus yesterday") is often true and practically useful. Why do both Nyāya and Dharmakīrti deny that *smṛti* (memory) qualifies as a valid *pramāṇa*?',
    options: [
      'Because memory neither grasps a present causally active *svalakṣaṇa* nor reveals *uncomprehended* (*ajñāta*) knowledge—it merely reproduces a previously acquired cognitive impression (*saṃskāra*), deriving any reliability solely from the original *pramāṇa*.',
      'Because memory is always factually false and leads agents astray.',
      'Because Buddhists deny that past moments leave mental traces (*vāsanā*).',
      'Because memory is actually a subtype of *yogipratyakṣa*.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Dharmakīrti’s system (as well as Nyāya), *smṛti* is non-pramāṇa for two converging reasons: (1) it fails *ajñātārthaprakāśa* (novelty), merely re-presenting *gṛhīta* (already-cognized) content; and (2) as conceptual recollection (*kalpanā*), it lacks immediate contact with a present *svalakṣaṇa* and lacks inferential *liṅga* grounding, borrowing whatever truth-claim it has from the prior original *pramāṇa*.',
    teachingTakeaway:
      'Memory is an **echo** (*anuvāda*), not a **source** (*pramāṇa*)—though Dignāga famously uses the *existence* of episodic memory to prove *svasaṃvedana*!',
    distractorAnalysis: {
      1: {
        trapName: 'Falsity Overstatement',
        whyTempting: 'Confuses "non-pramāṇa" with "false."',
        refutation: 'Memory can be completely accurate (*yathārtha*) without qualifying as an independent *pramāṇa*.',
      },
      2: {
        trapName: 'Vāsanā-Denial Trap',
        whyTempting: 'Buddhists deny a permanent soul storing memories.',
        refutation: 'Dharmakīrti relies heavily on momentary causal mental traces (*vāsanā/saṃskāra*) within a *santāna* to explain memory.',
      },
      3: {
        trapName: 'Yogic Confusion',
        whyTempting: 'Both involve mental cognitions.',
        refutation: '*Yogipratyakṣa* is vivid non-conceptual present vision, whereas ordinary *smṛti* is conceptual and blurry (*asphuṭa*).',
      },
    },
  },
  {
    id: 'pram-q163',
    number: 163,
    tier: 'Basic',
    subfield: 'two-pramana-dualism',
    topic: 'Pratyakṣābhāsa (Pseudo-Perception) Typology',
    sourceAnchor: 'Dignāga, Pramāṇasamuccaya 1.7cd–8ab; Dharmakīrti, Nyāyabindu 1.6 & commentaries',
    stem: 'In *Pramāṇasamuccaya* 1.7cd–8ab, Dignāga lists four types of *pratyakṣābhāsa* ("pseudo-perception" or faulty appearances mistaken for perception). Which description accurately captures them?',
    options: [
      'Only Vedic mantras spoken incorrectly.',
      'Erroneous conceptual superimpositions (*bhrānti*, like mirage-water), cognitions of conventional/conceptual constructions (*saṃvṛtisat*, like "this is a pot"), inferential cognitions mistaken for immediate sight (*anumāna* / *anumānika*), and memory/desire projections (*smārtābhilāṣika*)—plus physical sense-organ defects like *timira* (cataracts/double moon).',
      'Only *yogipratyakṣa* and *svasaṃvedana*, because Dignāga rejected internal perception.',
      'All four valid varieties of *indriyapratyakṣa* when experienced in darkness.',
    ],
    correctIndex: 1,
    correctExplanation:
      'PS 1.7cd–8ab enumerates *pratyakṣābhāsa*—pseudo-perceptions that masquerade as direct perception: (1) illusion (*bhrānti*, e.g., seeing silver in mother-of-pearl or water in a mirage), (2) conventional/conceptual judgments (*saṃvṛtisajjñāna*, e.g., conceptualizing a pot), (3) inferential/recollective/expectational cognitions (*anumānānumānika-smārtābhilāṣika*, all tainted by *kalpanā*), plus (4) sensory defects (*timira* / cataracts). Dharmakīrti later made *abhrānta* explicit in NB 1.4 to sharpen this boundary.',
    teachingTakeaway:
      'Every time you mistake a conceptual habit ("I just *saw* it’s a real silver coin!") for pure perception, you’ve fallen into *pratyakṣābhāsa*.',
    distractorAnalysis: {
      0: {
        trapName: 'Ritual-Grammar Trap',
        whyTempting: 'Mīmāṃsā stresses mantra pronunciation.',
        refutation: 'Dignāga’s *pratyakṣābhāsa* concerns cognitive psychology and epistemology, not Vedic chanting.',
      },
      2: {
        trapName: 'Typology Inversion',
        whyTempting: 'Swaps valid and invalid categories.',
        refutation: 'Dignāga explicitly affirms *svasaṃvedana* and *yogipratyakṣa* as valid *pratyakṣa*.',
      },
      3: {
        trapName: 'Darkness Distortion',
        whyTempting: 'Poor light can cause errors.',
        refutation: 'Genuine *pratyakṣa* is by definition valid, whereas *pratyakṣābhāsa* marks conceptual or sensory-defective pseudo-perceptions.',
      },
    },
  },
  {
    id: 'pram-q164',
    number: 164,
    tier: 'Advanced',
    subfield: 'two-pramana-dualism',
    topic: 'Kumārila’s Utility Attack on Non-Conceptual Perception',
    sourceAnchor: 'Kumārila Bhaṭṭa, Ślokavārttika Pratyakṣasūtra 112–120; Dharmakīrti, PV Pratyakṣa',
    stem: 'Kumārila Bhaṭṭa attacks Dignāga’s *kalpanāpoḍha* perception: "If raw perception grasps zero universals, zero names, and zero properties—merely dumb, mute staring like an infant or animal—then perception can never guide human action or speech, making it epistemically useless!" How does Dharmakīrti counter this?',
    options: [
      'By conceding *kalpanāpoḍha* perception is useless and adopting Kumārila’s *savikalpaka pratyakṣa*.',
      'By claiming non-conceptual perception speaks silent Sanskrit directly to the muscles.',
      'By distinguishing *immediate perceptual grasping* (*grahana*) from *subsequent conceptual determination* (*niścaya/adhyavasāya*): non-conceptual perception causally imprints the unique *svalakṣaṇa* form, immediately triggering a pragmatic *vikalpa* ("water!") that directs purposeful action toward the real particular.',
      'By arguing humans act purely by *yogipratyakṣa* without ever using concepts.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Kumārila’s *Pratyakṣasūtra* challenge is formidable: if *pratyakṣa* cannot even tell me "this is water," how does seeing water make me reach for my cup? Dharmakīrti’s reply (PV Pratyakṣa & NB/NBT): *pratyakṣa* delivers the causal flash of *svalakṣaṇa*; immediately in its wake (*pṛṣṭhalabdha*), conditioned by latent dispositions (*vāsanā*), a conceptual *niścaya* ("water!") arises *caused by* that perception, motivating action (*pravṛtti*)—so *pratyakṣa* is the indispensable root even though *vikalpa* steers the hand.',
    teachingTakeaway:
      'Sensation doesn’t have to wear a nametag to steer action: raw perception sparks the immediate conceptual label (*niścaya*) that turns sight into reach.',
    distractorAnalysis: {
      0: {
        trapName: 'Surrender Trap',
        whyTempting: 'Kumārila’s *nirvikalpaka → savikalpaka* two-stage perception is famous in Nyāya/Mīmāṃsā.',
        refutation: 'Dharmakīrti steadfastly denies that *savikalpaka* judgment is *pratyakṣa*.',
      },
      1: {
        trapName: 'Linguistic-Reflex Absurdity',
        whyTempting: 'Parodies *abhilāpa*.',
        refutation: 'Perception is strictly *anabhilāpya* (wordless); conceptual *niścaya* comes *after* perception.',
      },
      3: {
        trapName: 'Yogic-Action Overstretch',
        whyTempting: 'Yogis do act directly.',
        refutation: 'Ordinary everyday drinking and walking rely on post-perceptual *niścaya*, not *yogipratyakṣa*.',
      },
    },
  },
  {
    id: 'pram-q165',
    number: 165,
    tier: 'Expert',
    subfield: 'two-pramana-dualism',
    topic: 'Reconciling PS 1.4 ("Named After Sense") with Non-Sensory Perceptions',
    sourceAnchor: 'Dignāga, Pramāṇasamuccaya 1.4 & Vṛtti; Jinendrabuddhi, Viśālāmalavatī; Dharmottara, NBT',
    stem: 'In *Pramāṇasamuccaya* 1.4, Dignāga explains the word *pratyakṣa* (*prati-akṣa* = "pertaining to each sense organ") as named after the sense faculty because the sense is its *asādhāraṇa-hetu* (uncommon/specific cause), just like "barley-sprout." How do Dignāga and later commentators prevent this etymology from excluding *mānasa*, *svasaṃvedana*, and *yogipratyakṣa*?',
    options: [
      'They exclude *svasaṃvedana* and *yogipratyakṣa* from *pratyakṣa* in PS 1.6.',
      'They argue *akṣa* ("eye/sense") literally refers only to the physical *manas* organ inside the heart.',
      'They rewrite *pratyakṣa* as *parokṣa* whenever applied to yogis.',
      'They clarify that etymology (*vyutpatti*) explains how the word originated from ordinary *indriyapratyakṣa* (just as *paṅkaja*, "mud-born," denotes all lotuses including dry-land varieties), whereas the actual *scientific definition* (*lakṣaṇa*) is *kalpanāpoḍha*, which covers all four varieties.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In Sanskrit semantics, *vyutpatti-nimitta* (etymological origin of a word) differs from *pravṛtti-nimitta* (actual philosophical criterion/scope). Dignāga notes *pratyakṣa* got its name from the sense faculties (*akṣam akṣaṃ prati*) because sense organs are the distinctive cause of ordinary perception (like "drum-sound" or "barley-sprout"). Yet once defined strictly as *kalpanāpoḍha*, its scope legitimately covers *mānasa*, *svasaṃvedana*, and *yogipratyakṣa*—just as "mud-born" (*paṅkaja*) still designates a lotus grown in a clean tank.',
    teachingTakeaway:
      'Never confuse a word’s *etymology* (*praty-akṣa* = "before the eye") with its *technical definition* (*kalpanāpoḍha* = "non-conceptual")!',
    distractorAnalysis: {
      0: {
        trapName: 'Scope-Shrinkage Error',
        whyTempting: 'If you took *prati-akṣa* literally, non-sensory awareness would drop out.',
        refutation: 'PS 1.6 explicitly includes *svasaṃvedana* (including desire/anger) and *yogipratyakṣa* as valid *pratyakṣa*.',
      },
      1: {
        trapName: 'Anatomical Literalism',
        whyTempting: 'Classical Indian physiology links *manas* to the heart.',
        refutation: 'PS 1.4 explicitly discusses the *five external senses* (*indriya*) as *asādhāraṇa-hetu* for the etymology, not the heart.',
      },
      2: {
        trapName: 'Term-Swap Nonsense',
        whyTempting: 'Yogic knowledge is hidden from ordinary observers.',
        refutation: 'To the yogi, *yogipratyakṣa* is maximally direct *pratyakṣa*, never *parokṣa*.',
      },
    },
  },
  {
    id: 'pram-q166',
    number: 166,
    tier: 'Basic',
    subfield: 'svalaksana-samanyalaksana',
    topic: 'Paramārthasat vs. Saṃvṛtisat in Nyāyabindu vs. Madhyamaka',
    sourceAnchor: 'Dharmakīrti, Nyāyabindu 1.14–15; Nāgārjuna, Mūlamadhyamakakārikā 24.8',
    stem: 'In *Nyāyabindu* 1.14–15, Dharmakīrti declares that *svalakṣaṇa* alone is *paramārthasat* ("ultimately real") while *sāmānyalakṣaṇa* is *saṃvṛtisat* ("conventionally real"). How does Dharmakīrti’s *paramārthasat* differ critically from Nāgārjuna’s Madhyamaka use of *paramārtha*?',
    options: [
      'For Dharmakīrti (at the Sautrāntika/Abhidharma-epistemic tier), *paramārthasat* denotes causally efficacious momentary particulars (*arthakriyāsamartha*), whereas for Nāgārjuna *paramārtha* is *śūnyatā*—emptiness of all intrinsic nature (*svabhāva*), even in momentary particulars.',
      'For Dharmakīrti, *paramārthasat* means eternal Platonic universals, whereas for Nāgārjuna it means physical atoms.',
      'There is zero difference: both Dharmakīrti and Nāgārjuna treat *svalakṣaṇa* as utterly empty of causal efficacy.',
      'Dharmakīrti restricts *paramārthasat* solely to spoken Sanskrit words.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In NB 1.14–15, Dharmakīrti uses classical Abhidharma/Sautrāntika ontology: *paramārthasat* = what genuinely exists in its own right by exercising real causal efficacy (*arthakriyāsāmarthya*), namely momentary *svalakṣaṇa*; *saṃvṛtisat* = conceptual generalities (*sāmānyalakṣaṇa*) useful in convention. For Madhyamaka (Nāgārjuna/Candrakīrti), any causally dependent particular is itself *empty of svabhāva* (*śūnya*), so Dharmakīrti’s *paramārthasat* still falls within Madhyamaka’s conventional (*saṃvṛti*)!',
    teachingTakeaway:
      'Same Sanskrit pair (*paramārtha / saṃvṛti*), totally different criteria: Dharmakīrti = **causal power vs. mental fiction**; Madhyamaka = **emptiness vs. dependent appearances**.',
    distractorAnalysis: {
      1: {
        trapName: 'Double Inversion',
        whyTempting: 'Mixes up Platonism and atomism.',
        refutation: 'Dharmakīrti rejects eternal universals, and Nāgārjuna refutes inherently real physical atoms.',
      },
      2: {
        trapName: 'False Identity Trap',
        whyTempting: 'Later Tibetan commentators harmonize Dharmakīrti and Madhyamaka.',
        refutation: 'NB 1.14–15 explicitly defines *paramārthasat* via *positive causal efficacy* (*arthakriyāsāmarthya*), not Madhyamaka *niḥsvabhāvatā*.',
      },
      3: {
        trapName: 'Linguistic Reversal',
        whyTempting: 'Words are part of the suite.',
        refutation: 'Words operate solely over *saṃvṛtisat* (*sāmānyalakṣaṇas*), never *paramārthasat*.',
      },
    },
  },
  {
    id: 'pram-q167',
    number: 167,
    tier: 'Intermediate',
    subfield: 'svalaksana-samanyalaksana',
    topic: 'Santāna (Causal Continuum) Without an Underlying Dharmin',
    sourceAnchor: 'Dharmakīrti, Pramāṇavārttika Svārthānumāna & Santānāntarasiddhi',
    stem: 'If every *svalakṣaṇa* is completely unique and perishes after a single instant, how does Dharmakīrti explain why a river, a flame, or a person’s life appears continuous without positing a persisting substrate (*dharmin* / *dravya*)?',
    options: [
      'Through an invisible eternal thread (*sūtrātman*) binding momentary drops together.',
      'Through *santāna* (causal continuum): each momentary event gives rise to a *similarly structured* successor moment in tight contiguity (*nirantara-utpāda*), creating an unbroken functional stream that conceptual thought (*vikalpa*) mistakes for one enduring thing.',
      'Through *samavāya* (inherence) holding past and future moments inside one eternal universal.',
      'Through admitting that rivers and flames are actually exempt from momentariness.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Like frames on a cinema reel running at 60 fps, each momentary flame-instant produces a closely similar next flame-instant (*sadṛśakṣaṇaprabandha*)—a *santāna* (stream). Because human perception lacks infinite temporal resolution and *vikalpa* groups similar causal outputs (*ekārthakriyā*), we superimpose one persisting "lamp flame" or "person" (*dharmin*) onto an uninterrupted cascade of distinct momentary *svalakṣaṇas*.',
    teachingTakeaway:
      'There is no "river" holding water-moments together—only water-moment-1 causing water-moment-2 in tight enough succession that our mind calls the stream "the Ganges."',
    distractorAnalysis: {
      0: {
        trapName: 'Vedic-Ātman Smuggling',
        whyTempting: 'Sounds like a poetic metaphor for continuity.',
        refutation: 'Dharmakīrti rejects any persisting *sūtrātman* or *dharmin* underlying the stream.',
      },
      2: {
        trapName: 'Vaiśeṣika Samavāya Trap',
        whyTempting: 'Uses a real rival technical term.',
        refutation: 'Dharmakīrti dismantled *samavāya* in *Sambandhaparīkṣā*.',
      },
      3: {
        trapName: 'Selective Momentariness Error',
        whyTempting: 'Flames are classic Buddhist examples.',
        refutation: 'Flames are the *archetype* of momentariness, not an exemption from it.',
      },
    },
  },
  {
    id: 'pram-q168',
    number: 168,
    tier: 'Advanced',
    subfield: 'svalaksana-samanyalaksana',
    topic: 'Samāropa (Superimposition) & Bāhyatvenādhyavasāya',
    sourceAnchor: 'Dharmakīrti, Pramāṇavārttika Svārthānumāna 57–67; Dharmottara, NBT 1.12',
    stem: 'In *Pramāṇavārttika* and *Pramāṇaviniścaya*, Dharmakīrti describes ordinary conceptual thought (*vikalpa*) as operating via *samāropa* (superimposition) and *bāhyatvenādhyavasāya* ("determining an internal mental image as external"). Why does he call this delusion *epistemically constructive* rather than pure madness?',
    options: [
      'Because *samāropa* directly proves that external platonic universals really exist in nature.',
      'Because without *samāropa*, *yogipratyakṣa* could never perceive emptiness.',
      'Because although taking a mental construct ("fire-concept") as an external real thing is strictly an illusion (*bhrānti*), when that *vikalpa* arises reliably from prior fire-perception or valid *svabhāvapratibandha* inference, acting *as if* the construct were out there successfully guides the agent to real *svalakṣaṇa* fire.',
      'Because *samāropa* eliminates the need for *trairūpya* in public logic.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Every concept ("fire," "water") is actually an internal mental reflection (*buddhyākāra*) projected outward onto the world as if it were an external common entity (*bāhyatvenādhyavasāya*). Strictly speaking, that projection is erroneous (*bhrānta*), because no external universal exists! Yet when disciplined by perception or *svabhāvapratibandha* inference, this "benign error" connects our thoughts reliably to *arthakriyā*—warming hands or quenching thirst.',
    teachingTakeaway:
      'Think of a GPS map pin: the red dot on your phone isn’t the physical coffee shop, yet treating the dot as "out there on 5th Street" gets you your espresso (*avisaṃvāda*).',
    distractorAnalysis: {
      0: {
        trapName: 'Platonist Inversion',
        whyTempting: 'Mentions *samāropa* and universals.',
        refutation: '*Samāropa* explains why universals *seem* external precisely because they *aren’t* really out there.',
      },
      1: {
        trapName: 'Yogipratyakṣa Confusion',
        whyTempting: 'Meditation uses concepts at early stages.',
        refutation: '*Yogipratyakṣa* culminates precisely when *samāropa* and *kalpanā* drop away completely.',
      },
      3: {
        trapName: 'Logic-Abolition Error',
        whyTempting: 'Links error to logic.',
        refutation: '*Trairūpya* is the exact discipline ensuring our conceptual *adhyavasāya* tracks real *svabhāvapratibandha* rather than fantasy.',
      },
    },
  },
  {
    id: 'pram-q169',
    number: 169,
    tier: 'Expert',
    subfield: 'svalaksana-samanyalaksana',
    topic: 'Role of Niścaya (Ascertainment) in Guiding Pravṛtti',
    sourceAnchor: 'Dharmakīrti, Pramāṇavārttika Pratyakṣa & Pramāṇaviniścaya 1; Dharmottara, NBT 1',
    stem: 'In *Pramāṇavārttika*, Dharmakīrti confronts an acute puzzle: if *pratyakṣa* is completely non-conceptual (*avikalpaka*) and cannot judge "This is water," how can *pratyakṣa* count as *pramāṇa* that guides successful action (*pravṛtti*)? How does he solve the relation between *pratyakṣa* and *niścaya*?',
    options: [
      'He admits *pratyakṣa* alone directly produces verbal assertions without *vikalpa*.',
      'He claims *niścaya* is an independent third *pramāṇa* bridging perception and inference.',
      'He drops *pravṛtti* and *arthakriyā* as requirements for *pratyakṣa*.',
      'He explains that *pratyakṣa* generates *niścaya* (conceptual ascertainment) immediately after itself; *pratyakṣa* is *pramāṇa* insofar as it induces a *non-deceptive* practical *niścaya* (*niścayotpādakatva*), whereas if an unnoticed distraction prevents *niścaya* (like absent-mindedly glancing at grass), no effective *pramāṇa-vyavahāra* occurs.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Consider Dharmakīrti’s famous "absent-minded person" (*anyamanaska*): you walk past a blue flower while deep in thought; your eye technically has a raw sensory flash, yet you later say "I didn’t notice it" because no *niścaya* (conceptual ascertainment) arose! Dharmakīrti and Dharmottara explain that *pratyakṣa* functions epistemically in everyday life by **causing** an accurate post-perceptual *niścaya* (*svapṛṣṭhabhāviniścaya*) that eliminates contrary superimposition (*samāropa-vyavaccheda*) and enables purposeful action.',
    teachingTakeaway:
      'Raw perception supplies the non-conceptual *data*; immediate post-perceptual *niścaya* cashes it out into actionable *knowledge*—without turning perception itself conceptual!',
    distractorAnalysis: {
      0: {
        trapName: 'Verbal-Perception Error',
        whyTempting: 'Makes explanation easy.',
        refutation: 'Raw *pratyakṣa* is strictly *anabhilāpya* and never directly generates words without *vikalpa*.',
      },
      1: {
        trapName: 'Third-Pramāṇa Fabrication',
        whyTempting: '*Niścaya* does play a crucial epistemic role.',
        refutation: '*Niścaya* is conceptual *vikalpa* triggered by *pratyakṣa* (or *anumāna*), never a third *pramāṇa*.',
      },
      2: {
        trapName: 'Pragmatism-Abandonment Error',
        whyTempting: 'Separates pure perception from action.',
        refutation: 'Dharmakīrti and Dharmottara repeatedly tie *pramāṇa* to *pravṛtti* and *arthakriyā*.',
      },
    },
  },
  {
    id: 'pram-q170',
    number: 170,
    tier: 'Intermediate',
    subfield: 'svalaksana-samanyalaksana',
    topic: 'Yogipratyakṣa’s Object: Svalakṣaṇa vs. Abstract Truths',
    sourceAnchor: 'Dharmakīrti, Nyāyabindu 1.11; Dharmottara, Nyāyabinduṭīkā 1.11; Prajñākaragupta',
    stem: 'Wait: the Four Noble Truths (like "all conditioned things are impermanent/momentary") sound like general universal propositions (*sāmānyalakṣaṇa*). How can Dharmakīrti classify *yogipratyakṣa* (direct yogic insight into the Four Noble Truths) as *kalpanāpoḍha* grasping real *svalakṣaṇas*?',
    options: [
      'Because the yogi does not contemplate an abstract linguistic sentence ("All things are momentary"); rather, intense *bhāvanā* culminates in directly perceiving the real momentary flux and suffering-nature *in concrete phenomena themselves* (*svalakṣaṇa* as directly luminous, free of verbal concepts).',
      'Because yogis actually perceive eternal Platonic *impermanence-ness* (*anityatva-jāti*) hovering above objects.',
      'Because *yogipratyakṣa* is actually a disguised form of *anumāna* that Dharmakīrti mislabeled.',
      'Because yogis invent *svalakṣaṇas* out of thin air even when impermanence is false (*abhūtārtha*).',
    ],
    correctIndex: 0,
    correctExplanation:
      'Think of the difference between reading a medical textbook sentence ("Bodies decay every second") and *vividly seeing* momentary arising-and-passing happening right before your awareness without words. In NB 1.11, Dharmakīrti requires two conditions for *yogipratyakṣa*: (1) *bhūtārtha* (grounded in verified reality, excluding deluded fever-visions) and (2) *bhāvanāprakarṣaparyanta* (culmination of meditative cultivation where conceptual constructs drop off and reality’s momentary *svalakṣaṇa* shines directly).',
    teachingTakeaway:
      'Scholars start with *anumāna* ("Everything is momentary"); yogis cultivate that insight until *momentariness itself* becomes direct, wordless *pratyakṣa*.',
    distractorAnalysis: {
      1: {
        trapName: 'Nyāya-Universal Trap',
        whyTempting: 'Impermanence looks like a property shared by many things.',
        refutation: 'Impermanence in Buddhism isn’t an eternal *jāti*—it is the momentary perishing nature *identical* to each concrete *svalakṣaṇa*.',
      },
      2: {
        trapName: 'Inference Misclassification',
        whyTempting: 'The yogi *starts* from inferential study (*cintāmayī prajñā*).',
        refutation: 'While *anumāna* prepares the ground, *yogipratyakṣa* is defined precisely as *pratyakṣa* after *kalpanā* vanishes.',
      },
      3: {
        trapName: 'Abhūtārtha Error',
        whyTempting: 'Intense meditation on *aśubha* (foulness) or *kṛtsna* earth-discs can also turn vivid!',
        refutation: 'Commentators explicitly exclude non-factual visualizations (*abhūtārtha*) from *pramāṇa yogipratyakṣa*—it must be *bhūtārtha* (verified truth).',
      },
    },
  },
  {
    id: 'pram-q171',
    number: 171,
    tier: 'Basic',
    subfield: 'svalaksana-samanyalaksana',
    topic: 'Time & Space as Conceptual Sāmānyalakṣaṇas',
    sourceAnchor: 'Dharmakīrti, Pramāṇavārttika Svārthānumāna & Sambandhaparīkṣā; Tarkabhāṣā',
    stem: 'Vaiśeṣika ontology classifies Time (*kāla*) and Space (*dik*) as two single, eternal, all-pervading real substances (*dravya*) containing all events. How does Dharmakīrti classify unified Time and Space?',
    options: [
      'As real external *svalakṣaṇas* directly seen by the eyes.',
      'As conceptual constructs (*sāmānyalakṣaṇa* / *kalpanā*) abstracted from relations of before/after and near/far among momentary *svalakṣaṇas*—possessing zero independent causal efficacy (*arthakriyā*).',
      'As two varieties of *svasaṃvedana* consciousness.',
      'As eternal *apohas* created by *Īśvara* before the universe began.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Apply Dharmakīrti’s *arthakriyā* razor: does an eternal, partless container called "Time" or "Space" actually do any causal work over and above momentary causes producing momentary effects? No! "Past," "future," "east," and "west" are relative conceptual designations (*vikalpa*) superimposed on sequential causal order (*pūrvāparabhāva*) and spatial arrangements of momentary phenomena.',
    teachingTakeaway:
      'In Dharmakīrti’s process-ontology, events aren’t *inside* a giant cosmic box called Time; "Time" is just a conceptual label for causal succession itself!',
    distractorAnalysis: {
      0: {
        trapName: 'Vaiśeṣika Substance Error',
        whyTempting: 'Even Vaiśeṣika actually says *kāla* is inferred, not directly seen.',
        refutation: 'Dharmakīrti denies *kāla* and *dik* are real substances (*svalakṣaṇas*) at all.',
      },
      2: {
        trapName: 'Subjective-Idealism Distortion',
        whyTempting: 'Sounds vaguely Kantian (space/time as forms of sensibility).',
        refutation: 'Dharmakīrti places unified Time and Space under conceptual *kalpanā* / *sāmānyalakṣaṇa*, not non-conceptual *svasaṃvedana*.',
      },
      3: {
        trapName: 'Theistic Confusion',
        whyTempting: 'Combines Buddhist and Nyāya terms.',
        refutation: 'Dharmakīrti rejects both eternal *apohas* and *Īśvara*.',
      },
    },
  },
  {
    id: 'pram-q172',
    number: 172,
    tier: 'Advanced',
    subfield: 'svalaksana-samanyalaksana',
    topic: 'Role of Vāsanā (Habitual Dispositions) in Concept Formation',
    sourceAnchor: 'Dharmakīrti, Pramāṇavārttika Svārthānumāna 57–68 & Pratyakṣa 121ff.',
    stem: 'If perception gives only unique, wordless flashes (*svalakṣaṇas*) and no external universals exist in nature, how does Dharmakīrti explain why every human being—and even a newborn calf—spontaneously groups sensations into recurring "objects" (*sāmānyalakṣaṇas*)?',
    options: [
      'Because *Īśvara* implants innate Platonic ideas into every soul at birth.',
      'Because sensory organs themselves contain miniature dictionaries (*śabda-kośa*).',
      'Through beginningless *vāsanā* (latent cognitive-behavioral dispositions/imprints) conditioned by practical *arthakriyā* needs: perceptual experiences trigger deeply ingrained *vāsanās* that synthesize distinct instants into unified, action-guiding conceptual images (*kalpanā*).',
      'Through purely random hallucinations unrelated to causal regularities.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In PV, Dharmakīrti combines naturalistic evolutionary/pragmatic conditioning with Yogācāra *vāsanā* theory: living beings carry beginningless *anādi-vāsanā* (deeply sedimented habits of grouping things by shared *arthakriyā*—milk-nourishing, thorn-hurting, fire-burning). When a fresh *svalakṣaṇa* triggers perception, the activated *vāsanā* projects an internal unified likeness (*ākāra*) treated as a *sāmānyalakṣaṇa*.',
    teachingTakeaway:
      '*Vāsanā* is Dharmakīrti’s cognitive-science bridge: **natural causal similarity outside + sedimented habit inside = universal concepts without Platonic Forms**.',
    distractorAnalysis: {
      0: {
        trapName: 'Theistic Rationalism Trap',
        whyTempting: 'Echoes Descartes/Leibniz.',
        refutation: 'Dharmakīrti explicitly refutes *Īśvara* and innate external universals.',
      },
      1: {
        trapName: 'Biological Absurdity',
        whyTempting: 'Satirizes *indriya*.',
        refutation: 'Sense organs produce strictly *kalpanāpoḍha* sensations, never concepts.',
      },
      3: {
        trapName: 'Radical Arbitrariness Trap',
        whyTempting: 'Concepts *are* constructions.',
        refutation: '*Vāsanā*-driven concepts track real shared causal potencies (*ekārthakriyā*), not purely arbitrary randomness.',
      },
    },
  },
  {
    id: 'pram-q173',
    number: 173,
    tier: 'Expert',
    subfield: 'svalaksana-samanyalaksana',
    topic: 'Sphuṭābhatā vs. Asphuṭābhatā (Vivid vs. Dim Phenomenal Clarity)',
    sourceAnchor: 'Dharmakīrti, Pramāṇavārttika Pratyakṣa 281–286; Dharmottara, NBT 1.11–13',
    stem: 'In Dharmakīrti’s phenomenology, how does *sphuṭābhatā* ("vivid/crisp appearance") distinguish *pratyakṣa* (including *yogipratyakṣa*) from ordinary *kalpanā* (*vikalpa*), and what classic exception proves *sphuṭābhatā* alone isn’t enough without *bhūtārtha/abhrānta*?',
    options: [
      'Ordinary concepts are always vivid (*sphuṭābha*), while sensory perceptions are always blurry (*asphuṭābha*).',
      '*Sphuṭābhatā* belongs solely to auditory inference and never to visual cognition.',
      'Dharmakīrti denies any phenomenological difference between seeing fire and thinking about fire.',
      'Ordinary concepts (*vikalpa*) are always vague/schematic (*asphuṭābha*), whereas perception is maximally vivid (*sphuṭābha*)—yet intense passion, grief, or fever dreams (*kāmātura*) can also produce vivid *sphuṭābha* hallucinations, proving *yogipratyakṣa* additionally requires *bhūtārtha/abhrānta*.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Close your eyes and *think* of a mango: the conceptual image is hazy, schematic, un-detailed (*asphuṭābha*). Open your eyes and *look* at a mango: every pore and hue blazes with irreducible detail (*sphuṭābha*). Yet Dharmakīrti notes in PV Pratyakṣa 282 that someone crazed with grief or lust hallucinates their absent beloved with crystal-clear *sphuṭābhatā*! Hence vividness alone only marks *non-conceptuality* (or quasi-perceptual immediacy)—validity demands *abhrānta* / *bhūtārtha*!',
    teachingTakeaway:
      '**Vividness** (*sphuṭābha*) separates perception from concepts; **non-erroneous truth** (*abhrānta/bhūtārtha*) separates real perception/yogic vision from vivid hallucinations!',
    distractorAnalysis: {
      0: {
        trapName: 'Clarity Reversal Trap',
        whyTempting: 'Descartes called intellectual concepts "clear and distinct" and senses confused!',
        refutation: 'Dharmakīrti reverses Descartes: sensory particulars are *sphuṭābha* (maximally crisp), while concepts are *asphuṭābha* (abstract/schematic).',
      },
      1: {
        trapName: 'Modality Restriction',
        whyTempting: 'Sounds technical.',
        refutation: '*Sphuṭābhatā* applies across all sensory modalities and especially visual/yogic perception.',
      },
      2: {
        trapName: 'Phenomenology Denial',
        whyTempting: 'Over-intellectualizes *svalakṣaṇa*.',
        refutation: 'NB 1.13 explicitly proves *svalakṣaṇa* vs. *sāmānyalakṣaṇa* via difference in phenomenal vividness (*pratibhāsabheda*).',
      },
    },
  },
  {
    id: 'pram-q174',
    number: 174,
    tier: 'Intermediate',
    subfield: 'svalaksana-samanyalaksana',
    topic: 'Exclusion of Dreams (Svapna) from Pratyakṣa',
    sourceAnchor: 'Dharmakīrti, Pramāṇaviniścaya 1; Nyāyabindu 1.4; Śāntarakṣita, TS',
    stem: 'In a vivid dream, you might see an elephant without saying a word inside the dream. Why does Dharmakīrti exclude dream-cognitions (*svapnajñāna*) from valid *pratyakṣa*?',
    options: [
      'Because dreams are *bhrānta* (erroneous, lacking external *arthakriyā*—dream water cannot quench waking thirst—and arising from internal sleep-disturbed *vāsanās* rather than valid sense-object or *bhūtārtha* conditions) and are often saturated with *vikalpa* (*kalpanā*).',
      'Because dreams occur exclusively in the *ālayavijñāna* of Buddhas.',
      'Because no *svasaṃvedana* occurs during dreaming, rendering dreams unconscious.',
      'Because dreams are valid *anumāna* inferring past karmic sins.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Dream experiences actually play a huge role in Yogācāra (*Viṃśatikā* and *PVin* 1) to show *vijñāna* can display rich forms without external objects! Epistemically, however, dreams fail *pratyakṣa* on multiple counts: they are *bhrānta* (deceptive regarding empirical *arthakriyā*), lack functioning external sense-faculty causation (*indriyaja*), and largely represent *vikalpa* replays powered by sleep-dulled *vāsanās*—though *svasaṃvedana* still registers that the dream-awareness occurred.',
    teachingTakeaway:
      'Dreams prove that *phenomenal appearance* doesn’t require external matter—while *arthakriyā* failure proves dreams aren’t valid *pratyakṣa*.',
    distractorAnalysis: {
      1: {
        trapName: 'Buddha-Dream Fabrication',
        whyTempting: 'Uses Yogācāra terms.',
        refutation: 'Buddhas are free from delusive sleep-dreams (*svapna*), whereas ordinary beings dream via *avidyā/middha*.',
      },
      2: {
        trapName: 'Svasaṃvedana Denial',
        whyTempting: 'Dreams are illusions.',
        refutation: 'We *remember* our dreams upon waking—proving via Dignāga’s memory argument that *svasaṃvedana* operated during the dream!',
      },
      3: {
        trapName: 'Freudian-Inferential Mix-Up',
        whyTempting: 'Dreams may reflect *vāsanās*.',
        refutation: 'Dreaming itself is not valid *anumāna* governed by *trairūpya*.',
      },
    },
  },
  {
    id: 'pram-q175',
    number: 175,
    tier: 'Basic',
    subfield: 'svalaksana-samanyalaksana',
    topic: 'Indriyapratyakṣa & Rejection of Nyāya Visual-Ray Contact',
    sourceAnchor: 'Dharmakīrti, Nyāyabindu 1.7; Dignāga, Pramāṇasamuccaya 1.18ff.',
    stem: 'In *Nyāyabindu* 1.7, Dharmakīrti defines sensory perception simply as cognition "arising from a sense faculty" (*indriyaja*), pointedly avoiding Nyāya’s "born from sense-object contact" (*indriyārthasannikarṣa*). Why did Buddhists reject Nyāya’s *prāpyakāritva* ("contact-reaching") model for vision and hearing?',
    options: [
      'Because Buddhists claimed eyes and ears play no physical role in perception.',
      'Because eyes and ears grasp distant objects *without* shooting invisible physical beams across space (*aprāpyakāri*): if visual rays touched a distant mountain, we should see things behind walls or judge vast size-differences instantaneously just as well as up close.',
      'Because Dharmakīrti held only the nose and tongue are real sense organs.',
      'Because *sannikarṣa* meant verbal conversation between speaker and listener.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Traditional Nyāya held *all* five senses are *prāpyakāri* (operating by direct physical contact—forcing them to claim invisible *taijasa* light-rays shoot out of the eye to touch the distant moon!). Buddhists (building on Abhidharma *aprāpyakāritva* of eye and ear) countered: if vision worked by physical contact, why can’t you see through a thin transparent barrier or see in pitch dark when rays reach the wall, and why do huge mountains look smaller far away?',
    teachingTakeaway:
      'Buddhists classified touch, taste, and smell as contact senses (*prāpyakāri*), and sight and hearing as distance senses (*aprāpyakāri*)—matching modern optics and acoustics far better than Nyāya eye-beams!',
    distractorAnalysis: {
      0: {
        trapName: 'Sense-Denial Error',
        whyTempting: 'Contrasts with Nyāya.',
        refutation: '*Indriyapratyakṣa* literally means "sense-born"—Buddhists affirm the eye (*cakṣurindriya*) as *adhipati-pratyaya*.',
      },
      2: {
        trapName: 'Sensory-Exclusion Fabrication',
        whyTempting: 'Nose and tongue *do* require contact.',
        refutation: 'Buddhism recognizes all five physical sense faculties.',
      },
      3: {
        trapName: 'Lexical Confusion',
        whyTempting: 'Sanskrit compound misreading.',
        refutation: '*Sannikarṣa* means physical sense-object contact, not verbal conversation.',
      },
    },
  },
  {
    id: 'pram-q176',
    number: 176,
    tier: 'Advanced',
    subfield: 'svalaksana-samanyalaksana',
    topic: 'Svasaṃvedana of Conceptual Emotions & Thoughts',
    sourceAnchor: 'Dharmakīrti, Nyāyabindu 1.10; Dignāga, Pramāṇasamuccaya 1.6ab',
    stem: 'Emotion like "anger at my rival" or "desire for wealth" is clearly *conceptual* (*savikalpa*) insofar as it rests on clinging to a "rival" or "wealth." Why does Dharmakīrti nonetheless include anger, desire, and pleasure directly under *svasaṃvedana-pratyakṣa* in *Nyāyabindu* 1.10?',
    options: [
      'Because Dharmakīrti teaches that anger and greed are enlightened *yogipratyakṣa* states.',
      'Because he classifies emotions as external *svalakṣaṇas* perceived by the physical skin.',
      'Because regardless of whether the *object-directed content* of anger is conceptual/deluded, the immediate first-person *felt experience* of anger itself (*ātmasaṃvedana*) is directly self-manifest and non-conceptual—requiring no inference or verbal label to feel that you are angry.',
      'Because he treats anger as an eternal Nyāya quality (*guṇa*) residing in an unchanging *Ātman*.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In NB 1.10 (*sarvacittacaittānām ātmasaṃvedanam*) and PS 1.6ab (*rāgādiṣu*—"desire, etc."), Dignāga and Dharmakīrti cut a razor-sharp distinction: the *story* anger tells ("That scoundrel insulted me!") is thoroughly conceptual (*kalpanā*) and often false; yet the *immediate raw luminosity* of feeling angry right now is self-intimating, undeniable, non-conceptual *svasaṃvedana*!',
    teachingTakeaway:
      'You can be totally mistaken about *why* you’re angry (*kalpanā*), yet completely beyond error about *feeling* angry right now (*svasaṃvedana*).',
    distractorAnalysis: {
      0: {
        trapName: 'Spiritual Confusion',
        whyTempting: 'Both are in the 4-perception list.',
        refutation: 'Anger (*dveṣa*) is an afflicted *kleśa*, worlds apart from *yogipratyakṣa*.',
      },
      1: {
        trapName: 'Materialization Error',
        whyTempting: 'Anger feels physical (heat/flushing).',
        refutation: '*Citta-caitta* refers to internal mental events, not external tactile objects.',
      },
      3: {
        trapName: 'Nyāya-Ātman Trap',
        whyTempting: 'Nyāya *does* list desire/aversion/pleasure/pain as *guṇas* of *Ātman* perceived by *manas*.',
        refutation: 'Dharmakīrti rejects *Ātman* and replaces Nyāya’s internal *manas*-observation of soul-qualities with reflexive *svasaṃvedana*.',
      },
    },
  },
  {
    id: 'pram-q177',
    number: 177,
    tier: 'Expert',
    subfield: 'svalaksana-samanyalaksana',
    topic: 'Epistemological Mystery of Mānasapratyakṣa',
    sourceAnchor: 'Dharmottara, Nyāyabinduṭīkā 1.9; Prajñākaragupta; Durvekamiśra',
    stem: 'Why did later Buddhist logicians (including Dharmottara and Jñānaśrīmitra) describe Dharmakīrti’s *mānasapratyakṣa* (NB 1.9) as *siddhāntaprasiddha* ("established by doctrinal/theoretical necessity rather than isolated introspection")?',
    options: [
      'Because *mānasapratyakṣa* lasts for several hours and eclipses all five external senses.',
      'Because *mānasapratyakṣa* is actually just a synonym for *anumāna* in *Nyāyabindu*.',
      'Because *mānasapratyakṣa* was rejected by Dharmakīrti in *PV* and only invented by Durvekamiśra.',
      'Because ordinary people cannot introspectively single out that razor-thin, single-moment, non-conceptual mental perception sandwiched between *indriyapratyakṣa* and conceptual *vikalpa*—yet Dharma-scripture (*āgama*) and causal continuity (explaining how blind-from-birth or sense-to-concept transitions work) theoretically require it.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Dharmottara’s NBT 1.9 makes an astonishingly candid admission: nobody stops mid-glance and points introspectively to *mānasapratyakṣa*! Why then keep it? First, scripture (*āgama*, e.g., Abhidharma *manovijñāna* following *cakṣurvijñāna*) affirms a non-conceptual mental perception. Second, epistemologically it bridges raw sensory flashes (which vanish in 1 instant) to conceptual memory/judgment without violating *kalpanāpoḍha* or *ajñātārtha*—hence *siddhāntaprasiddha*.',
    teachingTakeaway:
      'Think of *mānasapratyakṣa* in Dharmottara as a **theoretical bridge-entity**: invisible to casual introspection, required by canonical *Abhidharma* continuity and *ajñātārtha* rules.',
    distractorAnalysis: {
      0: {
        trapName: 'Duration Distortion',
        whyTempting: 'Mental focus can last long.',
        refutation: '*Mānasapratyakṣa* in NB 1.9 is an instantaneous causal transition, never an hours-long state.',
      },
      1: {
        trapName: 'Inference Collapse',
        whyTempting: 'Both occur in the mind.',
        refutation: '*Mānasapratyakṣa* is strictly *kalpanāpoḍha* (non-conceptual), whereas *anumāna* is conceptual.',
      },
      2: {
        trapName: 'Textual Fabrication',
        whyTempting: 'Sounds like a philological twist.',
        refutation: 'Dharmakīrti himself defined *mānasapratyakṣa* in NB 1.9 and *PV* Pratyakṣa 239ff.',
      },
    },
  },
  {
    id: 'pram-q178',
    number: 178,
    tier: 'Intermediate',
    subfield: 'svalaksana-samanyalaksana',
    topic: 'Ākāra (Cognitive Aspect) vs. Sāmānyalakṣaṇa',
    sourceAnchor: 'Dharmakīrti, Pramāṇavārttika Pratyakṣa; Jñānaśrīmitra, Sākārasiddhiśāstra',
    stem: 'Both perceptual cognition and conceptual thought contain an internal phenomenal "form" or "aspect" (*ākāra*). What fundamental contrast separates the *ākāra* of *pratyakṣa* from the *ākāra* of *kalpanā* (*sāmānyalakṣaṇa*)?',
    options: [
      'A perceptual *ākāra* is a vivid, unique, causally generated likeness of an immediate *svalakṣaṇa* (unfit for verbal naming), whereas a conceptual *ākāra* (*buddhyākāra*) is a blurred, generic, exclusion-constructed image fit for speech (*abhilāpasaṃsargayogya*) and lacking direct causal efficacy.',
      'A perceptual *ākāra* is eternal and invisible, while a conceptual *ākāra* is an external physical atom.',
      'Perceptual *ākāras* are always false illusions, while conceptual *ākāras* are *paramārthasat*.',
      'There is no difference; Dignāga equated *ākāra* and *sāmānyalakṣaṇa* completely.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Buddhist representationalism (*Sākāravāda*), you never bypass *ākāras*—both seeing a rose and thinking "rose" involve phenomenal content inside mind. Yet their profiles diverge totally: sensory *ākāra* = vivid (*sphuṭa*), concrete, causally pushed into mind by a present *svalakṣaṇa*, non-verbal; conceptual *ākāra* = schematic (*asphuṭa*), exclusion-based (*apoha*), triggered by *vāsanā* and fit to merge with words.',
    teachingTakeaway:
      'Raw *ākāra* = **high-res photograph** caused by the particular right now; conceptual *ākāra* = **low-res icon** pulled from memory’s *apoha* folder.',
    distractorAnalysis: {
      1: {
        trapName: 'Ontological Inversion',
        whyTempting: 'Mixes up eternal and physical traits.',
        refutation: 'Perceptual *ākāras* are momentary mental appearances, and conceptual *ākāras* are mental constructs, not physical atoms.',
      },
      2: {
        trapName: 'Truth-Value Flip',
        whyTempting: 'From Yogācāra, all dualistic *ākāras* have an element of *avidyā*.',
        refutation: 'At the epistemic level (NB 1.14–15), *svalakṣaṇa* is *paramārthasat* and *sāmānyalakṣaṇa* is *saṃvṛtisat*, the exact opposite.',
      },
      3: {
        trapName: 'Collapse Error',
        whyTempting: 'Both are mental appearances.',
        refutation: 'Conflating sensory *ākāra* with conceptual *sāmānyalakṣaṇa* destroys Dignāga’s *pramāṇavyavasthā*.',
      },
    },
  },
  {
    id: 'pram-q179',
    number: 179,
    tier: 'Advanced',
    subfield: 'svalaksana-samanyalaksana',
    topic: 'Rejection of Vaiśeṣika Viśeṣa (Ultimate Differentiators)',
    sourceAnchor: 'Dharmakīrti, Pramāṇavārttika Svārthānumāna; Śāntarakṣita, TS Ch. 12 (Viśeṣaparīkṣā)',
    stem: 'Vaiśeṣika realists posited a special category called *viśeṣa* ("ultimate differentiator") inhering in each eternal atom and soul so that two identical-looking atoms remain distinct individuals. How do Dharmakīrti and Śāntarakṣita dismantle *viśeṣa*?',
    options: [
      'By adopting *viśeṣa* as a fifth Buddhist *skandha*.',
      'By asking what differentiates *one viśeṣa from another viśeṣa*: if *viśeṣas* differentiate themselves *by their own nature* (*svabhāvataḥ*) without needing a second *viśeṣa*, then atoms and particulars can differentiate themselves *by their own unique natures* (*svalakṣaṇa*) without *viśeṣa* at all!',
      'By claiming all atoms in the universe are actually one identical cosmic monad.',
      'By proving *viśeṣa* is identical to *apoha* via *Hetucakra* Cell 2.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Notice the structural parallel to Dharmakīrti’s *Sambandhaparīkṣā* regress against *samavāya*: Vaiśeṣika argues Atom A and Atom B can’t differ by themselves, so Atom A needs *Viśeṣa-1* and Atom B needs *Viśeṣa-2*. Dharmakīrti springs the razor: how do *Viśeṣa-1* and *Viśeṣa-2* differ from each other? If they require *sub-viśeṣas*, infinite regress (*anavasthā*) ensues; if *Viśeṣa-1* differs *by its own nature* (*svabhāvataḥ*), then *svalakṣaṇas* differ *by their own unique natures* with zero *viśeṣa* baggage!',
    teachingTakeaway:
      'Whenever a realist invents an "extra glue" (*samavāya*) or an "extra differentiator" (*viśeṣa*), Dharmakīrti uses **self-differentiation regress** to slice it cleanly away.',
    distractorAnalysis: {
      0: {
        trapName: 'Skandha Fabrication',
        whyTempting: 'Lists a real Buddhist list.',
        refutation: 'The five *skandhas* never include Vaiśeṣika’s *viśeṣa* category.',
      },
      2: {
        trapName: 'Advaita Monism Trap',
        whyTempting: 'Eliminating differences sounds monistic.',
        refutation: 'Dharmakīrti’s *svalakṣaṇas* are *radically distinct* particulars (*vyāvṛtta*), not one monistic substance.',
      },
      3: {
        trapName: 'Cell 2 Irrelevance',
        whyTempting: 'Uses technical Pramāṇa terms.',
        refutation: 'This is a metaphysical regress argument in TS Ch. 12, not a *Hetucakra* Cell 2 syllogism.',
      },
    },
  },
  {
    id: 'pram-q180',
    number: 180,
    tier: 'Basic',
    subfield: 'apoha-semantics',
    topic: 'Affirmative Grammar vs. Differential Semantic Function',
    sourceAnchor: 'Dignāga, Pramāṇasamuccaya 5.1 & 5.36',
    stem: 'Why does Dignāga insist in *Pramāṇasamuccaya* Ch. 5 that a positive-sounding noun like "tree" (*vṛkṣa*) operates semantically via *anyāpoha* ("exclusion of non-tree") rather than directly naming a shared real property?',
    options: [
      'Because Sanskrit grammar bans all positive nouns outside Vedic ritual hymns.',
      'Because Dignāga believed words refer exclusively to invisible numbers.',
      'Because no single, invariant positive universal ("treeness") exists across oak, pine, and palm—and if a word tried to name infinitely many individual particulars directly, *saṃketa* (learning a word’s convention) would be impossible.',
      'Because "tree" actually means "rock" in Dignāga’s *apoha* dictionary.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Dignāga’s PS 5 twin argument against direct positive word-reference (*śakti*): (1) A word cannot denote *every individual* particular directly, because particulars are infinite (*ānantya*) and constantly changing (*vyabhicāra*—you couldn’t learn "cow" without meeting all past and future cows!). (2) A word cannot denote a real *jāti* universal either, because real universals collapse under mereological paradoxes. Therefore, a word functions by carving out a conventional boundary (*anyāpoha*: excluding non-X).',
    teachingTakeaway:
      'Why *apoha*? Because you can’t point to *all* trees (*ānantya*) and there is no metaphysical *treeness* (*jāti-bhaṅga*)—so "tree" works by drawing a line against *non-trees*!',
    distractorAnalysis: {
      0: {
        trapName: 'Grammar Fabrication',
        whyTempting: 'Sanskrit grammar is central to Mīmāṃsā.',
        refutation: 'Sanskrit grammar embraces positive nouns (*vidhi*); Dignāga distinguishes surface positive form from deep differential *semantics*.',
      },
      1: {
        trapName: 'Pythagorean Nonsense',
        whyTempting: 'Purely absurd option.',
        refutation: 'Dignāga never reduces semantics to numbers.',
      },
      3: {
        trapName: 'Arbitrary Meaning Caricature',
        whyTempting: 'Parodies conventionalism.',
        refutation: 'Excluding *non-tree* preserves reliable pragmatic reference to trees, never turning "tree" into "rock."',
      },
    },
  },
  {
    id: 'pram-q181',
    number: 181,
    tier: 'Intermediate',
    subfield: 'apoha-semantics',
    topic: 'Atadvyāvṛtti ("Exclusion of What Is Not-That")',
    sourceAnchor: 'Dharmakīrti, Pramāṇavārttika Svārthānumāna 40–65',
    stem: 'In *Pramāṇavārttika* Ch. 1 (*Svārthānumāna*), Dharmakīrti systematically translates *sāmānya* (generality) into *atadvyāvṛtti* ("differentiation/exclusion from what is not-that"). How does *atadvyāvṛtti* explain why two distinct fires—one from oak wood, one from dry grass—are both legitimately called "fire"?',
    options: [
      'Because an eternal invisible universal *fireness* (*vahnitva*) resides equally in both flames.',
      'Because both flames happen to look identical in shape and height.',
      'Because the speaker perceives *vahnitva* directly via *mānasapratyakṣa*.',
      'Because despite being totally distinct *svalakṣaṇas*, both flames perform similar causal functions (burning/cooking/smoking) and thereby share the same *exclusion* from everything incapable of fire-effects (*atadvyāvṛtti*: "different from non-fire").',
    ],
    correctIndex: 3,
    correctExplanation:
      'In PV Svārtha 40–75, Dharmakīrti grounds *atadvyāvṛtti* in real *arthakriyā*: oak-fire and grass-fire share zero positive substance or Platonic *vahnitva*, yet *both* burn, illuminate, and boil water—unlike rocks, lakes, or ice! Thus, relative to the practical goal of cooking or avoiding burns, they naturally fall under one *atadvyāvṛtti* ("distinct from non-fires"), grounding one shared concept without any real universal.',
    teachingTakeaway:
      '*Atadvyāvṛtti* turns "sameness" upside down: two things aren’t similar because they **share a hidden thing**; they’re grouped because they **equally stand apart from non-doers**!',
    distractorAnalysis: {
      0: {
        trapName: 'Nyāya-Vahnitva Trap',
        whyTempting: 'That is literally Nyāya’s rival explanation.',
        refutation: 'Dharmakīrti invokes *atadvyāvṛtti* precisely to *eliminate* eternal *vahnitva*.',
      },
      1: {
        trapName: 'Naive Visual Resemblance',
        whyTempting: 'Flames do look alike.',
        refutation: 'Visual resemblance alone begs the question ("in virtue of what do shapes resemble?") and misses invisible functional fires (e.g., glowing embers vs. candle flame).',
      },
      2: {
        trapName: 'Mānasapratyakṣa Universal Error',
        whyTempting: 'Uses a real Dharmakīrtian term.',
        refutation: '*Mānasapratyakṣa* grasps *svalakṣaṇa*, never a universal *vahnitva*.',
      },
    },
  },
  {
    id: 'pram-q182',
    number: 182,
    tier: 'Advanced',
    subfield: 'apoha-semantics',
    topic: 'Genus–Species Inclusion Without Universals (Tree vs. Śiṃśapā)',
    sourceAnchor: 'Dignāga, Pramāṇasamuccaya 5.25–30',
    stem: 'In *Pramāṇasamuccaya* 5.25–30, how does Dignāga explain the asymmetric relation between a genus word ("tree") and a species word ("*śiṃśapā*")—specifically why "if it is a *śiṃśapā*, it is a tree" holds, while the converse fails—strictly using *apoha*?',
    options: [
      'Because "tree" excludes all *non-trees*, whereas "*śiṃśapā*" excludes all *non-śiṃśapās* (which includes all *non-trees* PLUS non-*śiṃśapā* trees like pine and mango)—so the exclusion-domain of "*śiṃśapā*" is *stricter* and wholly contained inside what "tree" leaves unexcluded, without requiring two nested positive universals.',
      'Because "*śiṃśapā*" is a completely empty noise that excludes nothing, whereas "tree" excludes everything.',
      'Because "tree" and "*śiṃśapā*" exclude the exact same objects, making both statements logically equivalent.',
      'Because an eternal universal *treeness* physically contains a smaller universal *śiṃśapā-ness* inside it.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Think in terms of set-exclusion! What does "tree" kick out? Rocks, clouds, cows—every *non-tree*. What does "*śiṃśapā*" kick out? Rocks, clouds, cows, *plus* oaks, pines, and mangos! Therefore, *nothing* can survive the "*śiṃśapā*" filter without also surviving the wider "tree" filter—yielding the exact asymmetry (*śiṃśapā* → tree, while tree ≠> *śiṃśapā*) with zero nested Platonic universals!',
    teachingTakeaway:
      'Wider concept = **smaller exclusion**; narrower species = **larger exclusion**! Dignāga gets clean taxonomy purely out of nested exclusions.',
    distractorAnalysis: {
      1: {
        trapName: 'Vacuity Reversal',
        whyTempting: 'Misreads negative semantics.',
        refutation: '"*Śiṃśapā*" is *more* informative precisely because it excludes *more* things (including other trees).',
      },
      2: {
        trapName: 'Symmetric Collapse',
        whyTempting: 'Both denote the same concrete tree when pointing at a *śiṃśapā*.',
        refutation: 'Though they *co-refer* to one *śiṃśapā* particular, their exclusion ranges differ asymmetrically (hence "tree" raises an *ākāṅkṣā* / expectation "which kind?").',
      },
      3: {
        trapName: 'Nyāya-Para/Apara Jāti Trap',
        whyTempting: 'Nyāya divides universals into higher (*para*, e.g. *sattā/treeness*) and lower (*apara*, e.g. *śiṃśapātva*).',
        refutation: 'Dignāga explicitly introduces his *apoha* hierarchy to *replace* Nyāya’s *para/apara jāti* realism.',
      },
    },
  },
  {
    id: 'pram-q183',
    number: 183,
    tier: 'Expert',
    subfield: 'apoha-semantics',
    topic: 'Kumārila’s Double-Negation & Vacuity Attack vs. Śāntarakṣita’s Reply',
    sourceAnchor: 'Kumārila, Ślokavārttika Apohavāda 1–42; Śāntarakṣita, TS 1015–1040',
    stem: 'In *Ślokavārttika Apohavāda*, Kumārila presses a sharp logical puzzle: "If *cow* means *exclusion of non-cow* (*agovyāvṛtti*), then *non-cow* already presupposes knowing *cow* (vicious circle!). Worse, if *non-cow* just means *absence of cow*, then excluding it makes *cow* a bare double negation with zero positive ground (*apoha* = real *jāti* in disguise!)." How does Śāntarakṣita break this circle in *Tattvasaṃgraha*?',
    options: [
      'He concedes Kumārila is right and embraces *jāti* as a conventional *pramāṇa*.',
      'He distinguishes three distinct semantic dimensions: (1) a positive mental image (*buddhyākāra/pratibimba*) directly triggered by linguistic habit, (2) objective difference among real particulars (*vastuvyāvṛtti*—Spot ≠ Horse naturally without needing any prior "cowness" universal), and (3) logical *apoha* reflection—breaking circularity because perceptual particulars differ naturally *before* language.',
      'He argues words signify *nothing* at all and communication works purely by telepathic *yogipratyakṣa*.',
      'He accepts that "non-cow" is an eternal positive universal (*agovatva*) so "cow" can exclude it cleanly.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Kumārila’s trick assumes you need the *concept* "cow" first to define "non-cow." Śāntarakṣita (building on Dharmakīrti) breaks the circle on the ground floor of perception: before any words exist, Spot and Dobbin already differ causally and perceptually (*vastuvyāvṛtti*)! When a speaker points to milk-giving Spot and says "cow," the listener’s *buddhyākāra* registers a positive image implicitly separated from horses/rocks (*paryudāsa*), without needing an eternal *gotva* universal at either end.',
    teachingTakeaway:
      'Circularity vanishes once you stop starting with dictionaries: **perceptual difference among particulars comes first**; *apoha* language only tracks and refines those practical boundaries!',
    distractorAnalysis: {
      0: {
        trapName: 'Capitulation Trap',
        whyTempting: 'Kumārila’s *Apohavāda* is notoriously subtle.',
        refutation: 'Śāntarakṣita devotes hundreds of verses in TS *Śabdārthaparīkṣā* to *refuting* Kumārila, never surrendering to *jāti*.',
      },
      2: {
        trapName: 'Telepathy Fabrication',
        whyTempting: 'Evokes *yogipratyakṣa*.',
        refutation: 'TS explains ordinary everyday speech via conventional *saṃketa* and *buddhyākāra*, never telepathy.',
      },
      3: {
        trapName: 'Negative-Universal Absurdity',
        whyTempting: 'Kumārila actually mocks Buddhists by asking if *apoha* is itself a positive *jāti*!',
        refutation: 'Admitting an eternal universal *agovatva* would violate Buddhist nominalism completely.',
      },
    },
  },
  {
    id: 'pram-q184',
    number: 184,
    tier: 'Intermediate',
    subfield: 'apoha-semantics',
    topic: 'Qualifier–Qualified (Viśeṣaṇa–Viśeṣya) Problem for Realists',
    sourceAnchor: 'Dignāga, PS 5.14–16; Dharmakīrti, PV Svārthānumāna; Mokṣākaragupta, Tarkabhāṣā',
    stem: 'In everyday speech we say "A white horse runs" or "A blue lotus blooms." Why do Dignāga and Dharmakīrti argue that realists who claim nouns and adjectives signify *real distinct universals* (*whiteness* and *horseness*) struggle to make sense of qualifier–qualified (*viśeṣaṇa-viśeṣya*) sentences?',
    options: [
      'Because realists deny that horses can ever be white.',
      'Because "white" and "horse" are verbs rather than nouns in Sanskrit.',
      'Because if "white" refers directly to the universal *whiteness* and "horse" refers to *horseness*, the sentence "a white horse" absurdly attributes *whiteness* to *horseness* (universals don’t have colors!) or needs mysterious *samavāya* chains—whereas under *apoha*, both terms cleanly eliminate non-white and non-horse items to co-select one concrete horse.',
      'Because *viśeṣaṇa* is only allowed in *Hetucakra* Cell 5.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Press the realist: what does the word "white" refer to? If *whiteness* (an abstract universal), and "horse" refers to *horseness*, then putting them together ("white horse") tries to qualify *horseness* by *whiteness*—nonsense, since universals themselves aren’t colored! Under *apoha*, "white" excludes non-white things and "horse" excludes non-horses, seamlessly converging on one and the same concrete *svalakṣaṇa* without absurdly painting one universal with another.',
    teachingTakeaway:
      'Nominalism handles "blue lotus" effortlessly: **two exclusions intersect on one thing**, whereas Platonism struggles to stick two separate Forms together!',
    distractorAnalysis: {
      0: {
        trapName: 'Empirical Absurdity',
        whyTempting: 'Purely silly.',
        refutation: 'Realists obviously affirm white horses exist; the clash is semantic-ontological.',
      },
      1: {
        trapName: 'Grammatical Error',
        whyTempting: 'Mentions Sanskrit parts of speech.',
        refutation: 'Both *śukla* (white) and *aśva* (horse) are nominal stems (*nāmapada*), not verbs (*kriyāpada*).',
      },
      3: {
        trapName: 'Cell 5 Misplacement',
        whyTempting: 'Uses logic jargon.',
        refutation: '*Viśeṣaṇa-viśeṣyabhāva* is a core topic of *apoha* semantics (PS 5), unrelated to Cell 5.',
      },
    },
  },
  {
    id: 'pram-q185',
    number: 185,
    tier: 'Basic',
    subfield: 'apoha-semantics',
    topic: 'Bhāmaha’s Poetic-Phenomenological Attack on Dignāga',
    sourceAnchor: 'Bhāmaha, Kāvyālaṃkāra 6.16–19',
    stem: 'Before Kumārila’s massive scholastic assault, the Sanskrit literary theorist Bhāmaha (*Kāvyālaṃkāra* 6.16–19) fired a famous early salvo against Dignāga’s *apoha*. What intuitive objection did Bhāmaha pose?',
    options: [
      'That *apoha* violates Sanskrit poetic meter (*anuṣṭubh*).',
      'That *apoha* makes all metaphors mean *svabhāva-hetu*.',
      'That Dignāga stole *apoha* from the *Rāmāyaṇa*.',
      'That if the word "cow" only means "exclusion of non-cow," we would need a *second* word to tell us what a cow positively *is*—and that no listener actually experiences bare negative exclusion when hearing a word like "cow" or "moon."',
    ],
    correctIndex: 3,
    correctExplanation:
      'In *Kāvyālaṃkāra* 6.16–19, Bhāmaha asks with devastating common sense: if "cow" meant *only* "not-non-cow," how would anyone ever grasp the positive referent of "cow" without already having another positive word? Poets know words instantly conjure vivid positive images—not sterile logical negations! That phenomenological challenge directly forced Dharmakīrti, Śāntarakṣita, and Ratnakīrti to build *buddhyākāra* and *anyāpohaviśiṣṭo vidhiḥ* into mature *apoha*.',
    teachingTakeaway:
      'Bhāmaha’s poetic critique ("Words make us *picture* a cow, not subtract horses!") catalyzed five centuries of Buddhist semantic evolution.',
    distractorAnalysis: {
      0: {
        trapName: 'Prosody Distortion',
        whyTempting: '*Kāvyālaṃkāra* is a poetics manual.',
        refutation: 'Bhāmaha’s critique in Ch. 6 is philosophical-semantic, not about poetic meter.',
      },
      1: {
        trapName: 'Metaphor-Logic Mismatch',
        whyTempting: 'Poetics studies metaphor (*upamā/rūpaka*).',
        refutation: 'Bhāmaha objects to *apoha*’s basic account of ordinary denotation, not *svabhāva-hetu*.',
      },
      2: {
        trapName: 'Historical Fabrication',
        whyTempting: 'Classic epic reference.',
        refutation: 'Purely invented; *apoha* is Dignāga’s Buddhist philosophical innovation.',
      },
    },
  },
  {
    id: 'pram-q186',
    number: 186,
    tier: 'Advanced',
    subfield: 'apoha-semantics',
    topic: 'Saṃketa (Linguistic Convention) Without Inspecting Infinite Particulars',
    sourceAnchor: 'Dharmakīrti, Pramāṇavārttika Svārthānumāna 114–128; Śāntarakṣita, TS 875–895',
    stem: 'Realists object to nominalism: "If there is no single universal *gotva*, how can a child learn the linguistic convention (*saṃketa*) for *cow*? You can’t point to all past, present, and future cows (*ānantya*), and learning *cow* from one cow wouldn’t cover another cow (*vyabhicāra*)!" How does Dharmakīrti dissolve this *ānantya-vyabhicāra* dilemma?',
    options: [
      'A teacher points to one visible cow and establishes *saṃketa* by excluding its non-cow counterparts (*anyāpoha*)—linking the word to a mental image (*buddhyākāra*) anchored in shared practical *arthakriyā* (milk/dewlap/plowing), so the learner effortlessly extends the boundary to future cows without inspecting all cows or needing an eternal *jāti*.',
      'The child actually inspects every cow across all three times via *yogipratyakṣa* before speaking.',
      'The child learns an eternal Platonic *gotva* directly from the teacher’s voice.',
      'Linguistic *saṃketa* is impossible; humans communicate solely through innate gestures.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Dharmakīrti’s answer to *ānantya* (infinitely many particulars) and *vyabhicāra* (over-extension/mismatch): pointing to *one* cow doesn’t tie the word "cow" to *that single momentary svalakṣaṇa alone* (which disappears an instant later!). Rather, the ostensive act triggers a schematic mental likeness (*buddhyākāra*) defined negatively against non-cows (*atadvyāvṛtti*) relative to cow-like causal powers—enabling reliable generalization across unseen cows without any eternal *jāti*.',
    teachingTakeaway:
      'Ostensive definition ("That’s a cow!") works not by tagging an invisible Form, nor by cataloging every cow on Earth, but by sketching a **contrastive prototype** (*atadvyāvṛtti*).',
    distractorAnalysis: {
      1: {
        trapName: 'Yogic-Child Absurdity',
        whyTempting: 'Invokes *yogipratyakṣa*.',
        refutation: 'Ordinary toddlers don’t learn language via *yogipratyakṣa* across past and future.',
      },
      2: {
        trapName: 'Realist-Gotva Trap',
        whyTempting: 'That is the Nyāya–Mīmāṃsā solution.',
        refutation: 'Dharmakīrti explicitly refutes *gotva* universals and still accounts for *saṃketa*.',
      },
      3: {
        trapName: 'Communication Skepticism',
        whyTempting: 'Takes the opponent’s reductio at face value.',
        refutation: 'Dharmakīrti shows *apoha* explains ordinary verbal learning cleanly.',
      },
    },
  },
  {
    id: 'pram-q187',
    number: 187,
    tier: 'Expert',
    subfield: 'apoha-semantics',
    topic: 'Jñānaśrīmitra’s Threefold Semantic Architecture in Apohaprakaraṇa',
    sourceAnchor: 'Jñānaśrīmitra, Apohaprakaraṇa (Nibandhāvalī)',
    stem: 'In his landmark *Apohaprakaraṇa*, how does Jñānaśrīmitra map the exact semantic roles of (1) positive mental image (*buddhyākāra*), (2) exclusion (*anyāpoha*), and (3) external particulars (*bāhya*) when a speaker utters "cow"?',
    options: [
      'The word directly touches external *svalakṣaṇas* first, and exclusion is completely absent.',
      'Primarily and directly (*śabdāt*), the word expresses a positive mental image (*ākāra*) qualified by exclusion (*apohaviśiṣṭo vidhiḥ*); exclusion (*anyāpoha*) is understood intrinsically/analytically as what delimits that image; and external particulars are reached *indirectly* via pragmatic superimposition (*adhyavasāya*).',
      'The word expresses external *sāmānya* first, *svasaṃvedana* second, and *nirvāṇa* third.',
      'All three levels collapse into bare *prasajya* non-existence without any mental image.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Jñānaśrīmitra’s *Apohaprakaraṇa* opens with a crisp verse later elaborated by Ratnakīrti: *śabdair tāvad bhāva eva ucyate...*—words primarily express a positive mental appearance (*vidhi/ākāra*), yet always fused with *anyāpoha* (excluding non-X), while external real particulars (*svalakṣaṇas*) are never directly touched by words—they are only pragmatically engaged via *adhyavasāya* ("taking the mental image for an outer thing").',
    teachingTakeaway:
      'Jñānaśrīmitra’s three-tier semantics gives *every* party its due: **positive phenomenology** (*buddhyākāra*), **nominalist rigor** (*apoha*), and **real-world action** (*adhyavasāya*).',
    distractorAnalysis: {
      0: {
        trapName: 'Direct-Reference Trap',
        whyTempting: 'Sounds like Nyāya or Millian direct reference.',
        refutation: 'All Buddhist Pramāṇa thinkers deny words directly touch *svalakṣaṇas*.',
      },
      2: {
        trapName: 'Doctrinal Grab-Bag',
        whyTempting: 'Combines authentic Sanskrit words.',
        refutation: 'Jñānaśrīmitra rejects external *sāmānya*, and *Apohaprakaraṇa* analyzes *ākāra*, *apoha*, and *adhyavasāya*.',
      },
      3: {
        trapName: 'Prasajya Collapse',
        whyTempting: 'Echoes early *apoha* caricatures.',
        refutation: 'Jñānaśrīmitra explicitly defends positive mental *ākāra* (*vidhi*) against bare-*prasajya* readings.',
      },
    },
  },
  {
    id: 'pram-q188',
    number: 188,
    tier: 'Intermediate',
    subfield: 'apoha-semantics',
    topic: 'Ratnakīrti on the Ontological Status of Apoha',
    sourceAnchor: 'Ratnakīrti, Apohasiddhi',
    stem: 'Opponents ask Ratnakīrti: "Where does *apoha* (exclusion of non-cow) live? Is it an external real entity, an internal real mental atom, or sheer non-existence?" What is Ratnakīrti’s answer in *Apohasiddhi*?',
    options: [
      'It is an eternal metaphysical substance hovering between cows like ether.',
      'It is a physical organ located inside the speaker’s tongue.',
      'It is neither an independent external entity nor bare metaphysical void, but a *conceptual/mental qualification* (*buddhi-niṣṭha / adhyavasita*) fused with the cognitive image (*ākāra*) that differentiates X from non-X in practical speech and thought.',
      'It is an unconditioned *asaṃskṛta* dharma identical to *ākāśa* in Vaibhāṣika Abhidharma.',
    ],
    correctIndex: 2,
    correctExplanation:
      'If *apoha* were reified into an eternal external property ("exclusion-of-non-cow-ness"), Buddhists would have smuggled a negative Platonic Form right back in! Ratnakīrti (*Apohasiddhi*) insists *apoha* is strictly *internal to conceptual determination* (*buddhyākāra-viśeṣaṇa*): when we say "Bring the cow," we act on an image conceptually delimited against non-cows (*atadvyāvṛtti*), without positing any floating external *apoha*-entity.',
    teachingTakeaway:
      '*Apoha* is not a spooky negative *thing* out in the pasture—it is how **conceptual thought** carves boundaries around positive appearances.',
    distractorAnalysis: {
      0: {
        trapName: 'Reified-Apoha Trap',
        whyTempting: 'Kumārila accused Buddhists of reifying *apoha* into an external *jāti*.',
        refutation: 'Ratnakīrti explicitly refuses to reify *apoha* into an external substance.',
      },
      1: {
        trapName: 'Biological Absurdity',
        whyTempting: 'Purely silly.',
        refutation: 'Semantics isn’t an anatomical organ.',
      },
      3: {
        trapName: 'Vaibhāṣika Asaṃskṛta Error',
        whyTempting: 'Vaibhāṣika *does* treat *ākāśa* and *pratisaṃkhyānirodha* as *asaṃskṛta*.',
        refutation: 'Pramāṇa nominalists reject *asaṃskṛta* real entities; *apoha* is a conceptual determination (*kalpanā*).',
      },
    },
  },
  {
    id: 'pram-q189',
    number: 189,
    tier: 'Basic',
    subfield: 'apoha-semantics',
    topic: 'Critique of Nyāya’s Triad (Vyakti–Ākṛti–Jāti) Word Meaning',
    sourceAnchor: 'Nyāya Sūtra 2.2.66; Śāntarakṣita, TS Ch. 16; Ratnakīrti, Apohasiddhi',
    stem: 'Nyāya Sūtra 2.2.66 proposes that a noun like "cow" signifies a triad: *vyakti* (individual), *ākṛti* (bodily configuration/shape), and *jāti* (universal). Why do Buddhist *apoha* philosophers reject *all three* as direct real word-referents (*vācya*)?',
    options: [
      'Because they hold words signify only Sanskrit root vowels.',
      'Because Buddhists believe only *ākṛti* (bodily shape) is an eternal *paramārthasat* entity.',
      'Because Nyāya Sūtra 2.2.66 actually defended *apoha* and Buddhists wanted to outdo it.',
      'Because *vyakti* (individuals) are infinite and momentary, *ākṛti* (shape) varies wildly across calves, bulls, and breeds, and *jāti* (universal) fails the "One-in-Many" mereological paradox—leaving only *apoha*-delimited mental images as the direct semantic content.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In *Tattvasaṃgraha* Ch. 16 (*Śabdārthaparīkṣā*) and *Apohasiddhi*, Buddhist nominalists dismantle all three prongs of *Nyāya Sūtra* 2.2.66: (1) *vyakti* fails because particulars are infinite (*ānantya*) and momentary, making fixed convention impossible; (2) *ākṛti* fails because a calf, an ox, and an injured cow have different spatial configurations (*avayavasaṃsthāna*); and (3) *jāti* fails because a single indivisible universal cannot wholly inhabit multiple separated particulars simultaneously. Thus words directly signify *apoha*-qualified mental images (*buddhyākāra*) superimposed onto practical life.',
    teachingTakeaway:
      'Nyāya’s three-legged semantic stool (*vyakti–ākṛti–jāti*) collapses leg by leg under Buddhist critique: particulars are too fleeting, shapes too variable, and universals mereologically impossible.',
    distractorAnalysis: {
      0: {
        trapName: 'Phonetic Caricature',
        whyTempting: 'Sanskrit grammarians (*Vyākaraṇa*) analyze roots (*dhātu*) and vowels.',
        refutation: 'Buddhist *apoha* analyzes conceptual semantics of whole words and sentences, not isolated root vowels.',
      },
      1: {
        trapName: 'Inverted Ontology Trap',
        whyTempting: 'Uses the authentic term *paramārthasat*.',
        refutation: 'Pramāṇa Buddhists treat *only* momentary, causally efficacious *svalakṣaṇas* as *paramārthasat*—never eternal bodily configurations (*ākṛti*).',
      },
      2: {
        trapName: 'Historical Reversal',
        whyTempting: 'Cites *Nyāya Sūtra* 2.2.66 accurately.',
        refutation: 'Gautama’s *Nyāya Sūtra* defends realist *vyakti–ākṛti–jāti*, which Dignāga and his successors directly attack.',
      },
    },
  },
  {
    id: 'pram-q190',
    number: 190,
    tier: 'Advanced',
    subfield: 'trairupya-hetucakra',
    topic: 'Logical Equivalence of Anvaya and Vyatireka in Dharmakīrti',
    sourceAnchor: 'Dharmakīrti, Hetubindu & Pramāṇaviniścaya 2; Nyāyabindu 2.5–7',
    stem: 'Dignāga states *anvaya* (presence in *sapakṣa*) and *vyatireka* (absence in *vipakṣa*) as two distinct conditions of *trairūpya*. Why does Dharmakīrti argue in *Hetubindu* and *Pramāṇaviniścaya* 2 that once *sapakṣa* and *vipakṣa* exhaust everything outside the *pakṣa*, *anvaya* and *vyatireka* are logically equivalent by contraposition?',
    options: [
      'Because "All H are S" (*anvaya*: wherever smoke exists, fire exists) and "All non-S are non-H" (*vyatireka*: wherever fire is absent, smoke is absent) express the exact same *svabhāvapratibandha* law; Dharmakīrti keeps both rules in *parārthānumāna* primarily for psychological clarity and dialectical completeness.',
      'Because Dharmakīrti denies *vyatireka* is ever valid in public debate and eliminates it from *Nyāyabindu*.',
      'Because *sapakṣa* and *vipakṣa* denote the exact same set of objects inside the *pakṣa*.',
      'Because *vyatireka* establishes *kārya-hetu* while *anvaya* establishes *anupalabdhi-hetu*.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In *Pramāṇaviniścaya* 2 and *Hetubindu*, Dharmakīrti sharpens Dignāga’s *trairūpya* with restrictive *eva* particles: *anvaya* states "only in *sapakṣa* is *H* present" (meaning all *H* is in *S*, i.e., *H → S*), while *vyatireka* states "in *vipakṣa*, *H* is strictly absent" (*¬S → ¬H*). Since *sapakṣa* and *vipakṣa* are mutually exclusive and jointly exhaustive of all non-*pakṣa* loci, one immediately entails the other (*arthāpattitaḥ*). Both are retained pedagogically to confirm the *niyama* positively and negatively.',
    teachingTakeaway:
      'Dharmakīrti reduces *anvaya* and *vyatireka* to two faces of one logical coin: *∀x (Hx → Sx)* ≡ *∀x (¬Sx → ¬Hx)*.',
    distractorAnalysis: {
      1: {
        trapName: 'Elimination Overreach',
        whyTempting: 'Dharmakīrti *does* argue one entails the other (*ekenaiva dvayor gatiḥ*).',
        refutation: 'He never bans *vyatireka*; in *Nyāyabindu* 3 he explicitly retains *sādharmya* and *vaidharmya* formulations.',
      },
      2: {
        trapName: 'Domain Collapse',
        whyTempting: 'Confuses the exclusion rule around *pakṣa*.',
        refutation: '*Sapakṣa* (possessing *sādhya*) and *vipakṣa* (lacking *sādhya*) are strict complements outside the *pakṣa*.',
      },
      3: {
        trapName: 'Hetu-Typology Mix-Up',
        whyTempting: 'Both *anvaya/vyatireka* and the three *hetus* appear in *Nyāyabindu* Ch. 2.',
        refutation: 'All three valid *hetus* (*svabhāva, kārya, anupalabdhi*) must satisfy both *anvaya* and *vyatireka*.',
      },
    },
  },
  {
    id: 'pram-q191',
    number: 191,
    tier: 'Expert',
    subfield: 'trairupya-hetucakra',
    topic: 'Sandigdhāsiddha & Epistemic Certainty in Pakṣadharmatā',
    sourceAnchor: 'Dharmakīrti, Nyāyabindu 3.60–66; Dharmottara, Nyāyabinduṭīkā 3',
    stem: 'Suppose there genuinely *is* smoke on a distant misty mountain, yet the debater merely suspects it might be mist (*bāṣpa*) rather than smoke. How does Dharmakīrti classify this reason in *Nyāyabindu* 3, and why does objective reality alone fail to make the inference valid?',
    options: [
      'It is a fully valid *kārya-hetu* because objective smoke causally entails fire regardless of human doubt.',
      'It is an *asādhāraṇa-anaikāntika* fallacy because mist occurs only on mountains.',
      'It is *sandigdhāsiddha* (doubtfully unestablished): because inference is an *epistemic* instrument (*pramāṇa*) producing certainty (*niścaya*), a reason whose presence on the *pakṣa* is doubted by the proponent or interlocutor fails *pakṣadharmatā* even if smoke objectively happens to be there.',
      'It is *viruddha* because mist proves the absence of fire.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In *Nyāyabindu* 3, Dharmakīrti subdivides *asiddha* (unestablished *hetu*) into *ubhayāsiddha*, *anyatarāsiddha*, *sandigdhāsiddha*, and *āśrayāsiddha*. Even if smoke physically exists on the hill, if the cognizer cannot distinguish smoke from fog, *pakṣadharmatā* is *sandigdhāsiddha* ("doubtfully established"): *pramāṇa* requires ascertained cognition (*niścita*), not lucky external correspondence (*kākatālīya*).',
    teachingTakeaway:
      'Buddhist logic is **epistemic, not merely externalist**: an un-ascertained truth on the hill cannot generate valid inferential knowledge.',
    distractorAnalysis: {
      0: {
        trapName: 'Externalist-Fact Trap',
        whyTempting: 'Smoke genuinely implies fire in nature.',
        refutation: 'Without *niścaya* of the *hetu* on the *pakṣa*, no *anumāna* occurs (*sandigdhāsiddha*).',
      },
      1: {
        trapName: 'Hetucakra Cell-5 Confusion',
        whyTempting: 'Both involve epistemic failure.',
        refutation: '*Asādhāraṇa* fails *anvaya* (zero *sapakṣas*), whereas *sandigdhāsiddha* fails *pakṣadharmatā* due to doubt about the *hetu* itself.',
      },
      3: {
        trapName: 'Viruddha Misclassification',
        whyTempting: 'Mist is cool/wet, opposite of fire.',
        refutation: 'Mist does not entail *¬fire*; more importantly, the fallacious *hetu* here is doubted smoke (*sandigdhāsiddha*), not a contradictory *viruddha* property.',
      },
    },
  },
  {
    id: 'pram-q192',
    number: 192,
    tier: 'Advanced',
    subfield: 'trairupya-hetucakra',
    topic: 'Upādhi (Extraneous Vitiating Condition) in "Fire → Smoke"',
    sourceAnchor: 'Dharmakīrti, Pramāṇavārttika Svārthānumāna & Hetubindu; Nyāyabindu 2–3',
    stem: 'Why can you reliably infer fire from smoke, yet you *cannot* reliably infer smoke from fire ("There is smoke on the hill because there is fire")? How does the technical concept of *upādhi* (vitiating condition) diagnose this asymmetry?',
    options: [
      'Because fire is an *anupalabdhi-hetu* while smoke is a *svabhāva-hetu*.',
      'Because "fire → smoke" depends on an unstated *upādhi*—wet fuel (*ārdrendhana*)—which is narrower than fire (a glowing red-hot iron ball has fire without wet fuel and produces no smoke), whereas "smoke → fire" requires no *upādhi* since fire is an indispensable cause of smoke.',
      'Because smoke is *paramārthasat* while fire is a purely conceptual *sāmānyalakṣaṇa*.',
      'Because fire is always invisible and fails *pakṣadharmatā*.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In Indian logic (sharpened by Dharmakīrti and systematized in late *pramāṇa* and Navya-Nyāya), an *upādhi* is an extraneous condition *U* that pervades the *sādhya* (*S → U*: wherever there is smoke, there is wet fuel) without pervading the *hetu* (*¬(H → U)*: red-hot iron balls have fire without wet fuel). Hence *H* ("fire") strays into *vipakṣa* (*vyabhicāra*). By contrast, *kārya-hetu* ("smoke → fire") has no *upādhi* because *tadutpatti* binds effect to its necessary causal complex.',
    teachingTakeaway:
      'To test any purported rule *H → S*, ask: "What secret *upādhi* condition *U* does *S* require that *H* lacks?" For fire → smoke, the *upādhi* is **wet fuel**!',
    distractorAnalysis: {
      0: {
        trapName: 'Hetu-Label Swap',
        whyTempting: 'Uses Dharmakīrti’s *hetu* taxonomy.',
        refutation: 'Smoke → fire is a *kārya-hetu*; fire → smoke attempts an invalid cause-to-effect inference.',
      },
      2: {
        trapName: 'Ontological Asymmetry Fiction',
        whyTempting: 'Contrasts *paramārthasat* and *sāmānyalakṣaṇa*.',
        refutation: 'Both particular fires and particular smokes are causally efficacious *svalakṣaṇas*.',
      },
      3: {
        trapName: 'Visibility Error',
        whyTempting: 'Mentions *pakṣadharmatā*.',
        refutation: 'Fire on a hill can be visible; the flaw lies in *vyāpti* (*anaikāntika* via *upādhi*), not *pakṣadharmatā*.',
      },
    },
  },
  {
    id: 'pram-q193',
    number: 193,
    tier: 'Expert',
    subfield: 'trairupya-hetucakra',
    topic: 'Five Varieties of Bādhita-Pakṣābhāsa in Dignāga vs. Dharmakīrti',
    sourceAnchor: 'Dignāga, Pramāṇasamuccaya 3.2 & Nyāyamukha; Dharmakīrti, Nyāyabindu 3.49–53',
    stem: 'Dignāga’s *Nyāyamukha* and *Pramāṇasamuccaya* Ch. 3 classify pseudo-theses (*pakṣābhāsa*) that are immediately defeated (*bādhita*) by perception, inference, scripture, common consensus (*lokaprasiddhi*), or self-contradiction (*svavacana*, e.g., "My mother is barren"). What crucial tightening does Dharmakīrti introduce in *Nyāyabindu* 3 regarding *āgama* and *lokaprasiddhi*?',
    options: [
      'Dharmakīrti adds ten more *pakṣābhāsas* to surpass Nyāya’s list.',
      'Dharmakīrti abolishes *pakṣābhāsa* entirely and allows "Fire is cold" as a valid thesis.',
      'Dharmakīrti makes *lokaprasiddhi* (popular opinion) override *pratyakṣa* in philosophical debate.',
      'Dharmakīrti drops *lokaprasiddhi* and unqualified *āgama* as standalone defeaters, subsuming valid defeat under *pratyakṣa*, *anumāna* (which includes *svavacana* as pragmatic self-contradiction), and *āptavāda-anumāna* (or *pratīti*), so only genuine epistemic contradiction blocks a thesis.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In *Nyāyabindu* 3.49–53, Dharmakīrti trims Dignāga’s fivefold list (*pratyakṣa-, anumāna-, āgama-, loka-, svavacanabādhita*): popular convention (*lokaprasiddhi*, e.g., calling the moon *śaśin* "hare-marked") is not an independent *pramāṇa* unless it reduces to inference/verbal convention (*pratīti*), and *svavacana* ("My mother is barren" or "All statements are false") is treated as a contradiction within inferential/conceptual usage (*anumāna* / *abhyupagama*). Dharmakīrti thus prevents dogmatic appeal to mere crowd consensus or unexamined scripture.',
    teachingTakeaway:
      'Dharmakīrti refuses to let popular opinion (*lokaprasiddhi*) veto logic—only *pratyakṣa*, *anumāna*, and internally consistent commitments (*abhyupagama*) can overrule a thesis.',
    distractorAnalysis: {
      0: {
        trapName: 'Proliferation Trap',
        whyTempting: 'Late *Nyāya* expands categories.',
        refutation: 'Dharmakīrti characteristically *parsimoniously reduces* Dignāga’s lists rather than padding them.',
      },
      1: {
        trapName: 'Anarchic-Debate Trap',
        whyTempting: 'Misreads Dharmakīrti’s trimming of *pakṣābhāsa*.',
        refutation: '"Fire is cold" remains *pratyakṣaviruddha* (refuted by tactile perception) in *NB* 3.',
      },
      2: {
        trapName: 'Conventionalist Inversion',
        whyTempting: 'Candrakīrti emphasizes *lokaprasiddhi* in Madhyamaka.',
        refutation: 'Dharmakīrti’s *Pramāṇa* school distinguishes rigorous *pramāṇa* from uncritical popular convention (*lokaprasiddhi*).',
      },
    },
  },
  {
    id: 'pram-q194',
    number: 194,
    tier: 'Advanced',
    subfield: 'trairupya-hetucakra',
    topic: 'Dharmiviśeṣaviparītasādhana (Subtle Viruddha in PS 3)',
    sourceAnchor: 'Dignāga, Nyāyamukha & Pramāṇasamuccaya 3; Śaṅkarasvāmin, Nyāyapraveśa',
    stem: 'In Sāṃkhya–Buddhist debates preserved via Dignāga’s *Nyāyamukha* and *Nyāyapraveśa*, a Sāṃkhya argues: "The eye exists for the sake of another (*parārtha*), because it is composite (*saṃghātatvāt*), like a bed." How does Dignāga expose this *hetu* as a subtle *viruddha* (*dharmiviśeṣaviparītasādhana*) rather than valid?',
    options: [
      'Because beds are eternal while eyes are momentary.',
      'Because "composite things exist for another’s use" (*parārtha*) in the examples (beds/chairs) always work for a *composite, embodied* user—so the *hetu* actually proves the eye serves an *embodied/composite* agent, directly contradicting the Sāṃkhya’s intended non-composite, disembodied *puruṣa*!',
      'Because *saṃghāta* ("composite") is unestablished in the eye (*svarūpāsiddha*).',
      'Because beds do not exist in *vipakṣa*.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In Dignāga’s fourfold classification of *viruddha* (inherited by *Nyāyapraveśa*), a reason is *dharmiviśeṣaviparītasādhana* ("proving the opposite of a specific qualification of the target property") when the example-backed *vyāpti* undermines the debater’s *intended* specific meaning. Every bed or seat exists for a *composite, physical body* (*saṃhata-parārtha*)—not for a disembodied, uncomposite *puruṣa*! Thus the Sāṃkhya’s own reason refutes the *puruṣa* it hoped to prove.',
    teachingTakeaway:
      'Watch out for **Trojan-horse *hetus***: your own empirical examples ("like a bed") may prove a *physical* user and secretly torpedo your *transcendental* soul!',
    distractorAnalysis: {
      0: {
        trapName: 'Irrelevant Contrast',
        whyTempting: 'Mentions Buddhist momentariness.',
        refutation: 'The logical flaw here concerns *composite vs. non-composite beneficiary*, not momentariness.',
      },
      2: {
        trapName: 'Asiddha Misdiagnosis',
        whyTempting: 'Confuses *viruddha* with *asiddha*.',
        refutation: 'Both Buddhist and Sāṃkhya agree the eye is *saṃghāta* (composite), so *pakṣadharmatā* holds.',
      },
      3: {
        trapName: 'Vipakṣa Logic Confusion',
        whyTempting: 'Uses *Hetucakra* vocabulary.',
        refutation: 'Beds are the *sapakṣa* example (*udāharaṇa*) of *parārtha*, not *vipakṣa*.',
      },
    },
  },
  {
    id: 'pram-q195',
    number: 195,
    tier: 'Expert',
    subfield: 'trairupya-hetucakra',
    topic: 'Why Dharmakīrti Eliminates Dignāga’s Viruddhāvyabhicārin',
    sourceAnchor: 'Dharmakīrti, Nyāyabindu 3.111–116 & Pramāṇaviniścaya 3',
    stem: 'Dignāga admitted *viruddhāvyabhicārin* ("non-deviating antinomy," where two rival reasons each satisfy *trairūpya* yet prove opposite theses—e.g., "sound is non-eternal because produced" vs. "sound is eternal because audible"). Why does Dharmakīrti famously abolish *viruddhāvyabhicārin* from valid reality-based logic in *Nyāyabindu* 3?',
    options: [
      'Because in Dharmakīrti’s *svabhāvapratibandha* framework, valid *vyāpti* reflects *real objective necessity* (*vastubalapravṛtta*): two genuinely necessary natural grounds cannot entail contradictory conclusions about one real object—so at least one of the rival reasons must lack real *svabhāvapratibandha* (arising only in *āgamāśritānumāna*, defective scriptural reasoning).',
      'Because Dharmakīrti agrees with Vaiśeṣika that sound is simultaneously eternal and non-eternal (*anekāntavāda*).',
      'Because audibility (*śrāvaṇatva*) belongs to Cell 2 of the *Hetucakra* and proves eternality validly.',
      'Because Dharmakīrti rejected *trairūpya* altogether in *Nyāyabindu* 3.',
    ],
    correctIndex: 0,
    correctExplanation:
      'For Dignāga, whose *trairūpya* could rely on observed *adarśana* (non-observation of counterexamples), two seemingly well-behaved reasons could stalemate (*viruddhāvyabhicārin*). Dharmakīrti (*NB* 3.111–116) cuts the Gordian knot: genuine *anumāna* rests on *vastubala* (the force of reality via *tādātmya* or *tadutpatti*). Since reality cannot instantiate *P* and *¬P* simultaneously, two contradictory inferences *cannot* both rest on real *svabhāvapratibandha*! (Notice "sound is eternal because audible" isn’t even valid in *Hetucakra*—it’s Cell 5 *asādhāraṇa*—and Dignāga’s own example involved *Vaiśeṣika* scriptural definitions.)',
    teachingTakeaway:
      'Dharmakīrti’s move from **observational logic** to **causal-essential necessity** (*vastubala*) makes genuine logical antinomies impossible in nature.',
    distractorAnalysis: {
      1: {
        trapName: 'Jaina Syādvāda Confusion',
        whyTempting: 'Sounds like Jaina *anekāntavāda* ("non-one-sidedness").',
        refutation: 'Dharmakīrti strictly upholds the Law of Non-Contradiction (*parasparaparihāra*) for real particulars.',
      },
      2: {
        trapName: 'Cell-5 Mislabeling',
        whyTempting: 'Audibility is a classic Dignāgan example.',
        refutation: 'Audibility is Cell 5 (*asādhāraṇa*), not Cell 2; furthermore, Vaiśeṣika’s "eternal sound" example relied on dogmatic *śāstra* premises, not Cell 2.',
      },
      3: {
        trapName: 'Trairūpya Rejection Myth',
        whyTempting: 'Dharmakīrti *does* criticize earlier formulations.',
        refutation: '*Nyāyabindu* 2–3 explicitly defends and refines *trairūpya* rather than abandoning it.',
      },
    },
  },
  {
    id: 'pram-q196',
    number: 196,
    tier: 'Advanced',
    subfield: 'trairupya-hetucakra',
    topic: 'Prasaṅga and Prasaṅgaviparyaya in Buddhist Dialectics',
    sourceAnchor: 'Dharmakīrti, Pramāṇavārttika; Kamalaśīla, Tattvasaṃgrahapañjikā; Prajñākaragupta',
    stem: 'In Buddhist–Brahmanical debates, when a Buddhist philosopher deploys a *prasaṅga* (reductio ad absurdum) using a premise *only the opponent accepts* (*parābhyupagama*), why must the Buddhist be careful before automatically converting that *prasaṅga* into a *prasaṅgaviparyaya* (positive counter-proof of the Buddhist thesis)?',
    options: [
      'Because *prasaṅga* arguments are prohibited by *Vādanyāya* as *adoṣodbhāvana*.',
      'Because *prasaṅgaviparyaya* can only be used in *svārthānumāna*, never in spoken debate.',
      'Because a *prasaṅga* merely shows the opponent’s own premise (*A*) entails an absurdity (*¬B*), which forces the opponent to drop *A*—unless the Buddhist *also* independently endorses the contrapositive *svabhāvapratibandha* ("*B → ¬A*") on mutually accepted *pramāṇas*, converting it into a positive proof commits *anyatarāsiddha* (relying on a premise the Buddhist himself rejects!).',
      'Because *prasaṅga* proves *Īśvara* exists when reversed.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Later Pramāṇa masters (following Dharmakīrti, Kamalaśīla, and Tibetan *thal ’gyur* reception) sharply distinguish *prasaṅga* (destructive reductio using the opponent’s presuppositions) from *prasaṅgaviparyaya* (its contrapositive reversal into a *svatantra* proof). If you say to a Vaiśeṣika, "If universals are eternal and unitary, perceiving one cow must perceive all cows!"—that defeats the opponent’s thesis without you endorsing real universals. To assert a positive *svatantra* thesis of your own, you need a *hetu* that *you* and the opponent both establish (*ubhayasiddha*).',
    teachingTakeaway:
      'A **destructive reductio** (*prasaṅga*) borrows the opponent’s weapons; a **positive proof** (*svatantra*) must stand on mutually verified ground.',
    distractorAnalysis: {
      0: {
        trapName: 'Vādanyāya Misreading',
        whyTempting: 'Cites *Vādanyāya*’s defeat ground *adoṣodbhāvana*.',
        refutation: 'Exposing an opponent’s genuine internal contradiction via *prasaṅga* is valid refutation, not a spurious objection.',
      },
      1: {
        trapName: 'Svārtha-Parārtha Mix-Up',
        whyTempting: 'Splits private and public inference.',
        refutation: 'Both *prasaṅga* and *prasaṅgaviparyaya* are dialectical tools central to *parārthānumāna* (public debate).',
      },
      3: {
        trapName: 'Theistic Non-Sequitur',
        whyTempting: 'Mentions *Īśvara* debates.',
        refutation: 'Buddhists use *prasaṅga* to *refute* *Īśvara*, never to prove him.',
      },
    },
  },
  {
    id: 'pram-q197',
    number: 197,
    tier: 'Expert',
    subfield: 'trairupya-hetucakra',
    topic: 'Why Ten Forms of Anupalabdhi Reduce to Svabhāvānupalabdhi',
    sourceAnchor: 'Dharmakīrti, Nyāyabindu 2.31–44 & Hetubindu; Dharmottara, NBṬ 2',
    stem: 'In *Nyāyabindu* 2.31–44, Dharmakīrti lists 11 sub-formulas of valid non-perception (*anupalabdhi*), such as *kāraṇānupalabdhi* ("no smoke because no fire"), *vyāpakānupalabdhi* ("no *śiṃśapā* because no tree"), and *viruddhopalabdhi* ("no cold because fire"). Why does Dharmakīrti declare that *svabhāvānupalabdhi* ("no X because perceptible X is not perceived") is the foundational engine underlying all the other 10?',
    options: [
      'Because in every derivative formula, what is actually non-perceived is the *cause*, *pervader*, or *opposite*—and knowing *that* cause/pervader is absent (or its incompatible opposite is present) ultimately rests on *svabhāvānupalabdhi* (or direct perception) plus *tādātmya*, *tadutpatti*, or *virodha*, thereby inferring the target’s absence indirectly.',
      'Because the other 10 formulas are actually fallacious *anaikāntika* pseudo-reasons.',
      'Because *svabhāvānupalabdhi* is a form of *pratyakṣa* that perceives non-existence (*abhāva*) with the eyeballs.',
      'Because Dharmakīrti borrowed all 11 directly from Kumārila’s *abhāva-pramāṇa*.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In *Nyāyabindu* 2.43–44, Dharmakīrti explains that the remaining ten *anupalabdhi* varieties work *paramparayā* (indirectly) through conceptual links of *tādātmya*, *tadutpatti*, or *virodha*. Take *vyāpakānupalabdhi* ("No *śiṃśapā* here, because no tree is perceived here"): first, *svabhāvānupalabdhi* establishes "tree is absent"; then, via *tādātmya* (*śiṃśapā → tree*), "tree absent" entails "*śiṃśapā* absent." Thus all 11 reduce structurally to non-perception of a perceptible nature (*dṛśyānupalabdhi*) combined with Dharmakīrti’s three fundamental relations!',
    teachingTakeaway:
      'All 11 *anupalabdhi* formulas are **one core rule** ("Perceptible X unperceived → no X") chained onto *tādātmya*, *tadutpatti*, or *virodha*.',
    distractorAnalysis: {
      1: {
        trapName: 'Valid-Form Dismissal',
        whyTempting: 'Contrasts the 1st formula with the other 10.',
        refutation: 'Dharmakīrti presents all 11 in *Nyāyabindu* 2 as genuinely valid epistemic formulations.',
      },
      2: {
        trapName: 'Mīmāṃsā-Nyāya Abhāva Trap',
        whyTempting: 'Nyāya claims absence is perceived by *viśeṣaṇatā* sense-contact.',
        refutation: 'Dharmakīrti insists non-perception (*anupalabdhi*) is an *inference* from the presence of the empty locus (*bhūtala*), never direct perception of an ontological *abhāva*.',
      },
      3: {
        trapName: 'Kumārila-Borrowing Myth',
        whyTempting: 'Kumārila also analyzes non-apprehension (*anupalabdhi*).',
        refutation: 'Kumārila makes *anupalabdhi* a *sixth independent pramāṇa*; Dharmakīrti reduces all 11 forms strictly to *anumāna*.',
      },
    },
  },
  {
    id: 'pram-q198',
    number: 198,
    tier: 'Advanced',
    subfield: 'trairupya-hetucakra',
    topic: 'Viruddhakāryopalabdhi & Subtle Incompatibility in Anupalabdhi',
    sourceAnchor: 'Dharmakīrti, Nyāyabindu 2.35–42; Dharmottara, NBṬ 2',
    stem: 'Examine this *Nyāyabindu* 2 inference: "There are no goosebumps/shivering from cold (*śītakārya*) here, because there is smoke (*dhūma*)." Which of Dharmakīrti’s 11 *anupalabdhi* types does this illustrate, and why does it work?',
    options: [
      '*Svabhāvānupalabdhi*, because shivering is directly invisible.',
      '*Kāryānupalabdhi*, because shivering causes smoke.',
      '*Vyāpakānupalabdhi*, because cold is a broader genus than smoke.',
      '*Viruddhakāryopalabdhi* (perception of an effect of an incompatible opposite): smoke is the effect (*kārya*) of fire, fire is incompatible (*viruddha*) with cold, and cold is the cause of shivering—so perceiving smoke positively infers fire, which rules out cold and hence cold’s effect.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Dharmakīrti’s example in *Nyāyabindu* 2.38 showcases *viruddhakāryopalabdhi* ("apprehension of the effect of the incompatible"): you don’t directly perceive the fire, nor do you fail to see shivering directly—you perceive *smoke* (the effect of fire). Since smoke → fire (*tadutpatti*), fire excludes cold (*virodha*), and no-cold → no-cold-effect (*kāraṇānupalabdhi*), you validly infer the absence of cold-induced shivering!',
    teachingTakeaway:
      'Notice the three-link chain in *viruddhakāryopalabdhi*: perceive **smoke** → infer **fire** → exclude **cold** → exclude **shivering**.',
    distractorAnalysis: {
      0: {
        trapName: 'Type-1 Simplification',
        whyTempting: '*Svabhāvānupalabdhi* is the most famous type.',
        refutation: 'Here you *positively perceive* smoke (*upalabdhi*), rather than failing to perceive shivering directly.',
      },
      1: {
        trapName: 'Causal Inversion',
        whyTempting: 'Mentions *kārya*.',
        refutation: 'Smoke is the *kārya* of *fire* (the *opposite* of cold), not an effect of shivering.',
      },
      2: {
        trapName: 'Genus-Species Confusion',
        whyTempting: 'Cites *vyāpakānupalabdhi*.',
        refutation: 'Smoke and cold are not genus/species (*tādātmya*); their relation involves causal *tadutpatti* and *virodha*.',
      },
    },
  },
  {
    id: 'pram-q199',
    number: 199,
    tier: 'Expert',
    subfield: 'trairupya-hetucakra',
    topic: 'Vādanyāya’s Reduction of Nyāya’s 22 Nigrahasthānas to Two',
    sourceAnchor: 'Dharmakīrti, Vādanyāya; Śāntarakṣita, Vādanyāyavipañcitārtha',
    stem: '*Nyāya Sūtra* 5.2 lists 22 distinct "grounds of defeat" (*nigrahasthāna*) in formal debate, including *pratijñāhāni*, *matānujñā*, and *kālātīta*. In *Vādanyāya* ("Logic of Debate"), how does Dharmakīrti radically reform *nigrahasthāna*?',
    options: [
      'He rejects *nigrahasthāna* altogether, claiming debates never have losers.',
      'He collapses all legitimate grounds of defeat into strictly **two**: (1) for the proponent, *asādhanāṅgavacana* (failing to state the valid inferential proof-elements, or stating irrelevancies), and (2) for the respondent, *adoṣodbhāvana* (charging a non-existent flaw against a sound proof).',
      'He expands Nyāya’s 22 grounds into 36 rhetorical tricks (*chala* and *jāti*).',
      'He rules that whoever speaks first in Sanskrit verse automatically wins the debate.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In *Vādanyāya* (commented on by Śāntarakṣita in *Vipañcitārtha*), Dharmakīrti purges Indian debate theory of purely verbal "gotcha" traps (like penalizing a debater merely for repeating a point, *punarukta*, or changing phrasing). A genuine truth-seeking debate turns solely on whether the proponent delivers a sound *trairūpya* proof (*asādhanāṅgavacana* if they fail) and whether the critic identifies a real logical flaw (*adoṣodbhāvana* if they raise bogus objections).',
    teachingTakeaway:
      '*Vādanyāya* turns debate from a **linguistic obstacle course** into pure **epistemic accountability**: prove cleanly (*sādhanāṅga*), or critique truthfully (*doṣa*).',
    distractorAnalysis: {
      0: {
        trapName: 'Relativist Withdrawal',
        whyTempting: 'Sounds like a peaceful monastic stance.',
        refutation: 'Dharmakīrti spent his life winning debates and wrote *Vādanyāya* specifically to codify decisive victory and defeat.',
      },
      2: {
        trapName: 'Sophistry-Expansion Trap',
        whyTempting: '*Chala* and *jāti* are real *Nyāya Sūtra* terms.',
        refutation: 'Dharmakīrti explicitly condemns *chala* (quibbling) and *jāti* (futile rejoinders) as dishonest distractions from *pramāṇa*.',
      },
      3: {
        trapName: 'Formalist Absurdity',
        whyTempting: 'Sanskrit debates used śloka summaries.',
        refutation: 'Logic, not meter or speaking order, governs *Vādanyāya*.',
      },
    },
  },
  {
    id: 'pram-q200',
    number: 200,
    tier: 'Intermediate',
    subfield: 'trairupya-hetucakra',
    topic: 'Dṛṣṭāntābhāsa (Fallacious Examples) in Parārthānumāna',
    sourceAnchor: 'Dharmakīrti, Nyāyabindu 3.120–136',
    stem: 'Consider the argument: "Sound is eternal because it is incorporeal (*amūrta*), like an atom (*paramāṇu*) / or like a pot (*ghaṭa*)." According to Dharmakīrti’s classification of fallacious examples (*dṛṣṭāntābhāsa*) in *Nyāyabindu* 3, why do "like an atom" and "like a pot" fail as *sādharmya-dṛṣṭāntas* here?',
    options: [
      'Because neither pots nor atoms can be named in Sanskrit.',
      'Because both are valid examples that prove sound is eternal.',
      'Because "like an atom" is *sādhanavikalā* (Vaiśeṣika atoms are held to be eternal, yet *possess* minimal corporeal form/size *mūrtatva*, lacking the *hetu* "incorporeal"), while "like a pot" is *ubhayavikalā* (a pot is neither eternal nor incorporeal, lacking *both* *sādhya* and *hetu*).',
      'Because *dṛṣṭānta* is banned in *Nyāyabindu* 3.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In *Nyāyabindu* 3.120–136, Dharmakīrti classifies *dṛṣṭāntābhāsas* (pseudo-examples) into *sādhyavikalā* (lacking target *sādhya*), *sādhanavikalā* (lacking *hetu*), *ubhayavikalā* (lacking both), and *ananvaya/apradarśitānvaya* (failing to show *vyāpti*). Against a Vaiśeṣika, "like an atom" is *sādhanavikalā* because Vaiśeṣika atoms have *mūrta* (finite corporeality/activity), while "like a pot" lacks *both* eternality and incorporeality (*ubhayavikalā*).',
    teachingTakeaway:
      'A homologue example (*sādharmya-dṛṣṭānta*) must instantiate **both** the reason (*sādhana*) and the target property (*sādhya*)—missing either or both breaks the example.',
    distractorAnalysis: {
      0: {
        trapName: 'Linguistic Absurdity',
        whyTempting: 'Pots and atoms are standard terms.',
        refutation: 'Both are canonical philosophical nouns; the flaw is logical.',
      },
      1: {
        trapName: 'Valid-Proof Trap',
        whyTempting: 'Mimics the structure of classical Vaiśeṣika syllogisms.',
        refutation: 'Neither example exhibits both *amūrtatva* and *nityatva* together.',
      },
      3: {
        trapName: 'Dṛṣṭānta-Ban Myth',
        whyTempting: 'Dharmakīrti says the *dṛṣṭānta* is not an *independent* logical member (*avayava*) separate from *vyāpti*.',
        refutation: 'He explicitly states the *vyāpti* proposition is illustrated *via* a valid *dṛṣṭānta* (*NB* 3.118–120), which is why he catalogs *dṛṣṭāntābhāsas*.',
      },
    },
  },
  {
    id: 'pram-q201',
    number: 201,
    tier: 'Advanced',
    subfield: 'dharmakirti-causal-realism',
    topic: 'Sambandhaparīkṣā Critique of Real Relations (Sambandha)',
    sourceAnchor: 'Dharmakīrti, Sambandhaparīkṣā 1–6 & Vṛtti',
    stem: 'In the opening verses of *Sambandhaparīkṣā* ("Examination of Relations"), how does Dharmakīrti dismantle the Nyāya–Vaiśeṣika realist belief that a relation *R* (such as contact *saṃyoga* or inherence *samavāya*) is a real third entity linking *A* and *B*?',
    options: [
      'He shows *R* faces a fatal dilemma: either *R* depends on *A* and *B* (*pāratantrya*)—in which case *A* and *B* are already complete before *R* arises and don’t relate—or *R* is an independent entity, requiring *another* relation *R₂* to bind *R* to *A* and *B*, triggering an infinite regress (*anavasthā*)!',
      'He argues relations exist only inside eternal Vedic sentences.',
      'He grants that *saṃyoga* is real, and rejects only *samavāya*.',
      'He contends that *A* and *B* are literally identical substances so no relation is needed.',
    ],
    correctIndex: 0,
    correctExplanation:
      '*Sambandhaparīkṣā* 1–6 is a tour de force of metaphysical deconstruction (anticipating F. H. Bradley’s regress by over a millennium!): if *R* (relation) is real and distinct from *A* and *B*, what connects *R* to *A*? Either nothing (so *R* floats unrelated!) or a further relation *R₂*, ad infinitum. Conversely, if *R* depends on *A* and *B* (*pāratantrya*), Dharmakīrti asks how *already finished* entities *A* and *B* can acquire a real "dependence" without changing their own natures. Relations are therefore purely conceptual (*kalpita*).',
    teachingTakeaway:
      'Long before Bradley’s Regress, Dharmakīrti’s *Sambandhaparīkṣā* proved that a "real relation" either floats unattached or explodes into infinite meta-relations.',
    distractorAnalysis: {
      1: {
        trapName: 'Mīmāṃsā Vedic Trap',
        whyTempting: 'Mīmāṃsā posits an eternal relation between word and meaning (*autpattika-sambandha*).',
        refutation: 'Dharmakīrti explicitly refutes Mīmāṃsā’s eternal word-meaning relation in the *Sambandhaparīkṣā* as well!',
      },
      2: {
        trapName: 'Partial-Realism Compromise',
        whyTempting: '*Saṃyoga* seems empirically visible when two hands clap.',
        refutation: 'Dharmakīrti rejects *both* *saṃyoga* (contact) and *samavāya* (inherence) as conceptually superimposed.',
      },
      3: {
        trapName: 'Advaita Monism Confusion',
        whyTempting: 'Sounds like Advaita *abheda*.',
        refutation: 'In *Sambandhaparīkṣā*, cause and effect (*A* and *B*) are strictly distinct momentary particulars (*bhinna*), not one substance.',
      },
    },
  },
  {
    id: 'pram-q202',
    number: 202,
    tier: 'Expert',
    subfield: 'dharmakirti-causal-realism',
    topic: 'Reconciling Sambandhaparīkṣā’s No-Relations with Svabhāvapratibandha',
    sourceAnchor: 'Dharmakīrti, Sambandhaparīkṣā 7–15 & Vṛtti; PV Svārthānumāna',
    stem: 'If *Sambandhaparīkṣā* proves no real relation (*sambandha*) exists in ultimate reality, doesn’t that destroy Dharmakīrti’s own inferential glue, *svabhāvapratibandha* ("natural necessary connection")? How does Dharmakīrti resolve this apparent self-contradiction?',
    options: [
      'He admits *svabhāvapratibandha* is an eternal *samavāya* universal exempted from *Sambandhaparīkṣā*.',
      'He abandons *anumāna* completely after writing *Sambandhaparīkṣā*.',
      'He retracts *Sambandhaparīkṣā* in his later *Nyāyabindu*.',
      'He explains that *tādātmya* (one single particular viewed under two conceptual exclusions) and *tadutpatti* (one momentary cause *ceasing* as the next arises) require **no ontological third-entity bridge** (*sambandha*): conceptual thought constructs the relational predicate ("cause–effect" or "pervader–pervaded") *upon* non-relational momentary sequences.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In *Sambandhaparīkṣā* 7–15, Dharmakīrti tackles *kāryakāraṇabhāva* directly: because cause *C* (at *t₁*) and effect *E* (at *t₂*) never even *coexist* at the same instant, there is zero real bridge-entity stretching between them! Rather, *E*’s arising depends solely on *C*’s prior presence and absence (*anvayavyatireka*). Conceptual cognition (*kalpanā*) overlays the relational tag "causally bound" (*pratibaddha*) onto this real asymmetrical sequence—making logic reliable without reifying relations.',
    teachingTakeaway:
      'There is no cosmic "rope" tying cause at *t₁* to effect at *t₂*—only a regular asymmetric sequence onto which thought maps *tadutpatti*.',
    distractorAnalysis: {
      0: {
        trapName: 'Samavāya Smuggling',
        whyTempting: 'Calls *svabhāvapratibandha* a "natural tie."',
        refutation: 'Dharmakīrti sharply distinguishes *svabhāvapratibandha* from Vaiśeṣika *samavāya*.',
      },
      1: {
        trapName: 'Epistemic Nihilism',
        whyTempting: 'Assumes no real relations = no valid inference.',
        refutation: 'Dharmakīrti explicitly keeps *anumāna* valid (*avisaṃvādaka*) at the conventional-pragmatic level.',
      },
      2: {
        trapName: 'Chronological Fabrication',
        whyTempting: 'Invents a retraction narrative.',
        refutation: '*Nyāyabindu* and *Sambandhaparīkṣā* are fully consistent across Dharmakīrti’s mature corpus.',
      },
    },
  },
  {
    id: 'pram-q203',
    number: 203,
    tier: 'Advanced',
    subfield: 'dharmakirti-causal-realism',
    topic: 'Upādāna-kāraṇa vs. Sahakāri-pratyaya Against Cārvāka Physicalism',
    sourceAnchor: 'Dharmakīrti, Pramāṇavārttika Pramāṇasiddhi 34–63; Manorathanandin, PVV',
    stem: 'In *Pramāṇasiddhi* 34–63, Dharmakīrti refutes the materialist (Cārvāka) claim that consciousness is merely an emergent byproduct of the four physical elements (*mahābhūta*), analogous to alcohol’s intoxicating power arising from fermented rice and jaggery. What causal distinction anchors Dharmakīrti’s rebuttal?',
    options: [
      'He grants that physical elements are the *upādāna-kāraṇa* (material cause) of consciousness in this life, but exempts Buddhas.',
      'He distinguishes *upādāna-kāraṇa* (substantial/homogenous material cause, which must match the basic nature of its effect—awareness arising from prior awareness) from *sahakāri-pratyaya* (co-operating auxiliary conditions, such as the physical sense-body): while physical health affects mental clarity as an auxiliary condition, non-sentient matter cannot serve as the *upādāna* of luminous awareness!',
      'He argues an eternal immaterial *ātman* generates consciousness out of nothing.',
      'He claims intoxication in fermented rice is an illusion (*pratyakṣābhāsa*).',
    ],
    correctIndex: 1,
    correctExplanation:
      'In *PV Pramāṇasiddhi*, Dharmakīrti analyzes mind–body correlation with remarkable precision: yes, bodily injury or intoxication modifies cognition (*anuvidhāna*), just as a defective lens alters vision—that proves the body is a *sahakāri-pratyaya* (auxiliary condition). However, by *upādāna* vs. *sahakāri* asymmetry (later refined by Prajñākaragupta and Kamalaśīla), consciousness’s defining *luminosity/non-insentience* (*ajaḍatva*) requires an immediately preceding moment of consciousness (*samanantarapratyaya*) as its *upādāna-kāraṇa*, refuting pure physicalism and grounding rebirth.',
    teachingTakeaway:
      'Correlations between brain/body and mind prove the body is an **auxiliary condition** (*sahakārin*), not the **material origin** (*upādāna*) of consciousness itself.',
    distractorAnalysis: {
      0: {
        trapName: 'Concession Error',
        whyTempting: 'Sounds like a middle path.',
        refutation: 'Dharmakīrti denies physical elements are the *upādāna-kāraṇa* of *any* ordinary consciousness, not just Buddhas.',
      },
      2: {
        trapName: 'Nyāya-Ātman Trap',
        whyTempting: 'Both Nyāya and Buddhism refute Cārvāka materialism.',
        refutation: 'Dharmakīrti grounds mental continuity in a *momentary mindstream* (*cittasantāna*), explicitly rejecting a permanent *ātman*.',
      },
      3: {
        trapName: 'Analogy-Denial Error',
        whyTempting: 'The Cārvāka’s fermentation analogy is famous.',
        refutation: 'Dharmakīrti explains *why* the fermentation analogy fails (intoxicating power is just another material disposition, unlike reflexive *svasaṃvedana*), rather than calling fermentation an optical illusion.',
      },
    },
  },
  {
    id: 'pram-q204',
    number: 204,
    tier: 'Expert',
    subfield: 'dharmakirti-causal-realism',
    topic: 'The Kurvadrūpatva Move Against "Waiting for Auxiliary Conditions"',
    sourceAnchor: 'Dharmakīrti, Pramāṇavārttika Svārthānumāna & Hetubindu; Ratnakīrti, Kṣaṇabhaṅgasiddhi',
    stem: 'When Dharmakīrti’s *kramākrama* argument attacks eternal entities ("If *X* is permanent, why doesn’t it produce all its effects at once?"), an eternalist replies: "*X* doesn’t change! It simply waits patiently for auxiliary conditions (*sahakāripratyaya*, like water and soil for a seed) to arrive before acting." How does the *kurvadrūpatva* ("having an acting nature") step crush this escape hatch?',
    options: [
      'By admitting auxiliary conditions are eternal *Īśvara* decrees.',
      'By claiming water and soil have no causal efficacy at all.',
      'By asking: When auxiliary conditions arrive, do they produce any new *acting-nature* (*kurvadrūpa / atiśaya*) in *X* or not? If YES, *X* changed and perished (not permanent!); if NO, then *X* at *t₂* is identical to *X* at *t₁*, so *X* still cannot explain why it acts at *t₂* rather than *t₁*—rendering auxiliary conditions causally impotent!',
      'By shifting to Madhyamaka *catuṣkoṭi* and rejecting causation completely.',
    ],
    correctIndex: 2,
    correctExplanation:
      'The *kurvadrūpatva* dilemma (honed in *Hetubindu* and weaponized by Jñānaśrīmitra and Ratnakīrti) blocks the "dormant potency + trigger" defense completely. If a permanent seed already possesses the capacity to sprout (*kurvadrūpa*), it must sprout *immediately* at *t₁*; if it lacks that nature (*akurvadrūpa*) until soil and water arrive, then either soil and water impart a real modification (*atiśaya*)—which means the "permanent" seed perished and became a new causal moment—or they impart nothing, leaving the seed as barren at *t₂* as at *t₁*!',
    teachingTakeaway:
      'Either auxiliary conditions **alter** the thing (so it isn’t permanent!) or they **do nothing** to it (so it can never start acting later!).',
    distractorAnalysis: {
      0: {
        trapName: 'Theistic Capitulation',
        whyTempting: 'Nyāya invokes *Īśvara* as cosmic coordinator.',
        refutation: 'Dharmakīrti applies *kramākrama* directly against *Īśvara* too!',
      },
      1: {
        trapName: 'Single-Cause Distortion',
        whyTempting: 'Stresses the seed’s momentariness.',
        refutation: 'Dharmakīrti affirms *kāraṇasāmagrī* (causal complexes): water and soil genuinely co-produce the new causal seed-moment (*atiśaya*).',
      },
      3: {
        trapName: 'Madhyamaka Conflation',
        whyTempting: 'Madhyamaka uses *catuṣkoṭi* against *svabhāva*.',
        refutation: 'Dharmakīrti’s *kurvadrūpa* argument is a causal *Pramāṇa* dilemma establishing *kṣaṇabhaṅga*, not Madhyamaka *catuṣkoṭi*.',
      },
    },
  },
  {
    id: 'pram-q205',
    number: 205,
    tier: 'Advanced',
    subfield: 'dharmakirti-causal-realism',
    topic: 'Nirhetuka-vināśa (Causeless Destruction) Argument for Momentariness',
    sourceAnchor: 'Dharmakīrti, Pramāṇavārttika Svārthānumāna 193–198 & Vādanyāya; Śāntarakṣita, TS 353–390',
    stem: 'In *Pramāṇavārttika* and *Vādanyāya*, Dharmakīrti defends the paradoxical thesis of *nirhetuka-vināśa*: destruction (*vināśa*) requires **no external cause**. What logical contradiction awaits anyone who thinks a pot stays intact until an external "destroyer" (like a hammer) causes its destruction?',
    options: [
      'A cause must produce an *effect* (*kārya*), yet "destruction" (*abhāva*) is non-existence—an unproduced nothingness that cannot receive causal efficacy (*arthakriyā*)! Moreover, if the pot had an inherent nature to *endure* rather than perish, no external cause could strip away its essential nature (*svabhāva*), whereas if perishing *is* its nature, it perishes the moment it is born without waiting for a hammer.',
      'Because hammers are softer than clay pots at the atomic level.',
      'Because *vināśa* is an eternal *asaṃskṛta* dharma in Dharmakīrti’s ontology.',
      'Because external causes can only destroy *sāmānyalakṣaṇas*, never *svalakṣaṇas*.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Dharmakīrti’s *vināśitva* / *nirhetuka-vināśa* proof runs on two razor-sharp prongs: (1) Ontologically, *vināśa* (non-existence of the pot) is *abhāva*, incapable of being *produced* by a cause (causing "nothing" is causing nothing at all!); (2) Modally, if a pot’s produced nature were *non-perishable* (*avināśin*), nothing could force it to perish (*na svabhāvānyathātvam*); hence perishability (*vināśitva*) is built into its very production (*svarūpa*), meaning it ceases immediately upon arising without needing a destructor!',
    teachingTakeaway:
      'If a thing needed an outside killer to die, either killing produces "nothingness" (absurd) or the thing was naturally immortal (also absurd); therefore, **cessation is intrinsic to arising**.',
    distractorAnalysis: {
      1: {
        trapName: 'Physics Distractor',
        whyTempting: 'Mentions clay and hammers.',
        refutation: 'The argument is purely modal and causal-ontological, not about material hardness.',
      },
      2: {
        trapName: 'Vaibhāṣika Asaṃskṛta Mix-Up',
        whyTempting: 'Vaibhāṣikas classify cessation (*nirodha*) as *asaṃskṛta*.',
        refutation: 'Dharmakīrti rejects *asaṃskṛta* real entities; *vināśa* is not an eternal entity at all.',
      },
      3: {
        trapName: 'Domain Inversion',
        whyTempting: 'Distinguishes *svalakṣaṇa* from *sāmānyalakṣaṇa*.',
        refutation: '*Sāmānyalakṣaṇas* are timeless conceptual fictions; *svalakṣaṇas* are the momentary realities that cease.',
      },
    },
  },
  {
    id: 'pram-q206',
    number: 206,
    tier: 'Expert',
    subfield: 'dharmakirti-causal-realism',
    topic: 'What the Hammer Actually Causes in Nirhetuka-vināśa',
    sourceAnchor: 'Dharmakīrti, Vādanyāya; Śāntarakṣita, Tattvasaṃgraha 375–385; Kamalaśīla, TSP',
    stem: 'Realists scoff at *nirhetuka-vināśa*: "If destruction has no cause, why does a clay pot stay intact on the shelf for years and shatter *only* when struck by a hammer?" How do Dharmakīrti and Śāntarakṣita explain the hammer’s real causal role?',
    options: [
      'They concede that the pot on the shelf is truly static and non-momentary until struck.',
      'They explain that even on the shelf, the pot is a *rapidly regenerating series* (*santāna*) of momentary pot-causes producing similar pot-moments; when the hammer strikes, it acts as a co-operating cause (*kāraṇa*) that **produces a new dissimilar series** (*visadṛśa-santāna*: potsherds!), NOT the "non-existence" of the pot (which simply ceased on its own like every prior moment).',
      'They reply that the hammer only destroys our *mental concept* (*kalpanā*) of the pot while the real pot remains whole.',
      'They claim the hammer travels backward in time to prevent the potter from making the pot.',
    ],
    correctIndex: 1,
    correctExplanation:
      'This is one of the sharpest clarifications in *Vādanyāya* and *Tattvasaṃgraha*: the realist assumes "pot on the shelf" = one unchanging entity, and "smashed pot" = hammer causing *non-existence*. For Dharmakīrti, *every* moment of the pot on the shelf already perished without a cause, replaced by a fresh *similar* pot-moment (*sadṛśasantāna*). The hammer is a **positive cause of a positive effect**—namely, the *visadṛśasantāna* (broken sherds)! Nothing ever "causes non-existence."',
    teachingTakeaway:
      'A hammer doesn’t manufacture "non-pot"; it redirects a momentary stream from **pot-moments** into **sherd-moments** (*visadṛśasantāna*).',
    distractorAnalysis: {
      0: {
        trapName: 'Concession Trap',
        whyTempting: 'Matches everyday perceptual illusion of persistence.',
        refutation: 'Dharmakīrti never concedes static persistence; the shelf-pot is a *sadṛśa-santāna* (similar-looking flux).',
      },
      2: {
        trapName: 'Subjective-Illusion Trap',
        whyTempting: 'Sounds vaguely idealist.',
        refutation: 'Even on the Sautrāntika causal level, real potsherds are caused (*visadṛśa-kārya*), not merely a change in thoughts.',
      },
      3: {
        trapName: 'Temporal Absurdity',
        whyTempting: 'Playful paradox.',
        refutation: 'Buddhist momentariness operates strictly forward in causal order (*pūrvāparakrama*).',
      },
    },
  },
  {
    id: 'pram-q207',
    number: 207,
    tier: 'Advanced',
    subfield: 'dharmakirti-causal-realism',
    topic: 'Atiśayādhāna (Imparting Causal Distinction) in Hetubindu',
    sourceAnchor: 'Dharmakīrti, Hetubindu; Arcaṭa, Hetubinduṭīkā',
    stem: 'In *Hetubindu*, Dharmakīrti examines a dry seed sitting in a granary versus the seed sprouting in moist soil. How does his *atiśayādhāna* ("imparting of an extra distinction/capacity") argument prove that even the seed-stream must undergo real momentary transformation before sprouting?',
    options: [
      'He argues a granary seed has a permanent *jāti* that waits passively for water without any change.',
      'He claims moisture merely washes away an illusory veil hiding an already-grown sprout inside the seed.',
      'He denies water and soil play any role in sprouting (*ahetuvāda*).',
      'He shows that if water and soil imparted *no* real new distinction (*atiśaya*) to the seed-state, the granary seed and soil seed would be identical and could not differ in effect; yet if they *do* impart a new *atiśaya*, the non-distinct old seed perished and a genuinely new, distinct *kāraṇasāmagrī*-moment (*upakārya-upakāraka*) arose!',
    ],
    correctIndex: 3,
    correctExplanation:
      'In *Hetubindu*, Dharmakīrti uses *atiśayādhāna* to dismantle both permanent substrates and static auxiliary-cause models. Realists claim water and soil merely "assist" an enduring seed (*upakāra*) without changing its essence. Dharmakīrti pins them down: does this assistance produce a real *atiśaya* (new functional difference) or not? If not, "assistance" is an empty word; if yes, then is that *atiśaya* identical to the seed (so the old seed perished and a new seed arose!) or separate from it (triggering an infinite regress of what links the *atiśaya* to the seed)?',
    teachingTakeaway:
      'Either auxiliary conditions produce a **real new moment** (*atiśaya*)—proving flux—or they produce **nothing**, making assistance meaningless.',
    distractorAnalysis: {
      0: {
        trapName: 'Granary-Permanence Trap',
        whyTempting: 'States the Nyāya–Vaiśeṣika realist defense.',
        refutation: 'Dharmakīrti’s *atiśayādhāna* dilemma is specifically crafted to refute this realist defense.',
      },
      1: {
        trapName: 'Sāṃkhya Satkāryavāda Trap',
        whyTempting: 'Echoes Sāṃkhya’s pre-existent effect (*satkāryavāda*).',
        refutation: 'Buddhism defends *asatkāryavāda* (novel arising of conditioned moments), explicitly rejecting pre-existent sprouts.',
      },
      2: {
        trapName: 'Ahetuvāda Error',
        whyTempting: 'Misreads momentariness as anti-causality.',
        refutation: 'Dharmakīrti insists on *kāraṇasāmagrī*—seed, water, and soil *jointly* generate the sprout-producing moment.',
      },
    },
  },
  {
    id: 'pram-q208',
    number: 208,
    tier: 'Expert',
    subfield: 'dharmakirti-causal-realism',
    topic: 'Deriving the Four Noble Truths in PV Pramāṇasiddhi',
    sourceAnchor: 'Dharmakīrti, Pramāṇavārttika Pramāṇasiddhi 179–285',
    stem: 'In the *Pramāṇasiddhi* chapter, Dharmakīrti sets out to verify the Buddha’s enlightenment not by blind faith (*āgama*) alone, but by rational *anumāna*. How does he rationally demonstrate the *duḥkha-satya* (Truth of Suffering) and *samudaya-satya* (Origin) using *svabhāva-hetu* and *kārya-hetu*?',
    options: [
      'He proves them strictly from Vedic *śruti* passages reinterpreted allegorically.',
      'He claims the Four Noble Truths can only be accepted via *āptavākya* without any inference.',
      'He argues that because the five psycho-physical aggregates (*skandhas*) are momentary products governed by fluctuating conditions (*anityatva/kāraṇādhīnatva*), they are inherently unstable and *duḥkha* (*svabhāva-hetu*); and because craving (*tṛṣṇā*) and self-grasping (*satkāyadṛṣṭi*) arise *prior* to suffering and co-vary with it (*anvaya-vyatireka*), they are rationally established as its cause (*samudaya*), whose eradication (*nirodha*) is possible because self-view is a removable error!',
      'He restricts *duḥkha* strictly to physical pain and ignores *satkāyadṛṣṭi*.',
    ],
    correctIndex: 2,
    correctExplanation:
      '*PV Pramāṇasiddhi* 179–285 is Dharmakīrti’s philosophical justification of Buddhist soteriology: (1) *Duḥkha*: conditioned aggregates are momentary/contingent (*anityatva* → *duḥkha* via *saṃskāraduḥkhatā*); (2) *Samudaya*: craving (*tṛṣṇā*) rooted in false *ātma-dṛṣṭi* drives cyclic rebirth (*kārya-kāraṇa* tested by *anvaya-vyatireka*); (3) *Nirodha*: since *ātma-dṛṣṭi* is an adventitious error (*āgantuka*) contradicted by reality (*nairātmya*), it is **uprootable** (*prahāṇa*); (4) *Mārga*: repeated cultivation of *nairātmya* destroys it.',
    teachingTakeaway:
      'In *Pramāṇasiddhi*, the Four Noble Truths become an **epistemic-causal proof**: instability (*duḥkha*), error-driven craving (*samudaya*), uprootability of error (*nirodha*), and corrective insight (*mārga*).',
    distractorAnalysis: {
      0: {
        trapName: 'Vedic Appropriation Error',
        whyTempting: 'Other schools cite *śruti*.',
        refutation: 'Dharmakīrti rejects Vedic authority (*apauruṣeyatva*) and uses non-Vedic *anumāna*.',
      },
      1: {
        trapName: 'Fideist Trap',
        whyTempting: 'The Buddha is *pramāṇabhūta*.',
        refutation: 'Dharmakīrti’s entire point in *Pramāṇasiddhi* is that we trust the Buddha *because* his core Four Truths stand up to independent *pramāṇa*!',
      },
      3: {
        trapName: 'Hedonic Narrowing',
        whyTempting: 'Ordinary English "suffering" means physical pain.',
        refutation: 'Dharmakīrti explicitly grounds *duḥkha* in existential contingency (*saṃskāra-duḥkhatā*) driven by *satkāyadṛṣṭi*.',
      },
    },
  },
  {
    id: 'pram-q209',
    number: 209,
    tier: 'Advanced',
    subfield: 'dharmakirti-causal-realism',
    topic: 'Āvṛtānāvṛta Dilemma Against Nyāya–Vaiśeṣika Wholes (Avayavin)',
    sourceAnchor: 'Dharmakīrti, Pramāṇavārttika Pratyakṣa & Sambandhaparīkṣā; Śāntarakṣita, TS 595–615',
    stem: 'Nyāya–Vaiśeṣika insists a cloth (*paṭa*) is a single real whole (*avayavin*) over and above its threads (*avayava*). How does Dharmakīrti’s *āvṛtānāvṛta* (covered vs. uncovered) and *raktārakta* (dyed vs. undyed) paradox refute this unitary *avayavin*?',
    options: [
      'If the *avayavin* is strictly **one** indivisible whole, then when you cover or dye *half* the cloth red while leaving the other half uncovered/white, that single *avayavin* would simultaneously have to be *both* covered and uncovered (or red and white)—contradicting the Law of Non-Contradiction! Splitting it into two parts just collapses the unitary *avayavin* back into its threads/parts.',
      'He accepts the unitary *avayavin* on condition that it resides inside an eternal *samavāya*.',
      'He argues a red cloth is actually colorless until named by a speaker (*apoha*).',
      'He claims threads do not exist at all, only the unitary cloth exists.',
    ],
    correctIndex: 0,
    correctExplanation:
      'One of Dharmakīrti’s deadliest mereological arguments (*PV Pratyakṣa*, elaborated in *Tattvasaṃgraha*): Nyāya says the *avayavin* is a single real entity residing wholly in its parts via *samavāya*. Put your hand over half a pot or dye half a cloth red: is the *one* whole pot covered or uncovered? Moving one thread moves the whole—yet half sits still! Saying "part of the whole is red, part is white" admits the "whole" has *internal parts*, collapsing the extra *avayavin* entity into an aggregate (*samudāya*) of momentary particulars.',
    teachingTakeaway:
      'Paint half a table blue: if the table were one indivisible whole (*avayavin*), it would simultaneously be **wholly blue and wholly un-blue**!',
    distractorAnalysis: {
      1: {
        trapName: 'Nyāya Capitulation',
        whyTempting: 'Uses Nyāya’s *samavāya* solution.',
        refutation: 'Dharmakīrti attacks both *avayavin* and *samavāya* relentlessly.',
      },
      2: {
        trapName: 'Semantic Idealism Error',
        whyTempting: 'Applies *apoha* to colors.',
        refutation: 'Particular red patches are real *svalakṣaṇas* grasped pre-linguistically by *pratyakṣa*.',
      },
      3: {
        trapName: 'Mereological Inversion',
        whyTempting: 'Reverses whole and parts.',
        refutation: 'Buddhists reduce the macro-whole to *parts* (*avayava* / momentary *dharmas*), never the reverse.',
      },
    },
  },
  {
    id: 'pram-q210',
    number: 210,
    tier: 'Expert',
    subfield: 'dharmakirti-causal-realism',
    topic: 'From Vināśitva-Anumāna (Kāryatva) to Sattvānumāna (Sat)',
    sourceAnchor: 'Dharmakīrti, Pramāṇaviniścaya 2 & Hetubindu; Arcaṭa, HBṬ; Jñānaśrīmitra, Kṣaṇabhaṅgādhyāya',
    stem: 'Why did later Buddhist logicians (Arcaṭa, Dharmottara, Jñānaśrīmitra, Ratnakīrti) treat *sattvānumāna* ("Whatever **exists** is momentary") as a decisive logical upgrade over the earlier *vināśitva-anumāna* ("Whatever **is produced** is momentary")?',
    options: [
      'Because "being produced" (*kāryatva*) left unproduced eternal entities (like Nyāya’s *ākāśa*, eternal *paramāṇus*, *ātman*, or *Īśvara*) untouched outside the *pakṣa*, whereas using **existence itself (*sattva* = *arthakriyāsāmarthya*)** as the *hetu* sweeps *every* putative real entity—produced or unproduced—into the momentariness proof!',
      'Because *vināśitva-anumāna* was actually invented by Kumārila Bhaṭṭa.',
      'Because *sattvānumāna* eliminates the need for *tādātmya* and relies purely on *tadutpatti*.',
      'Because *vināśitva-anumāna* proved only that external things are permanent.',
    ],
    correctIndex: 0,
    correctExplanation:
      'If you argue "Sound is momentary because it is *produced* (*kṛtakatvāt*)," a Vaiśeṣika shrugs: "Sure, produced pots and sounds perish—but *ākāśa*, *atoms*, *ātman*, and *Īśvara* are *unproduced* (*akṛtaka*), so your proof never touches them!" By shifting the *hetu* in *Hetubindu* / *PVin* 2 from *kṛtakatva* to *sattva* ("existence = capacity for causal efficacy *arthakriyā*"), and showing via *kramākrama* that causal efficacy *entails* momentariness (*svabhāva-hetu*), Dharmakīrti and Jñānaśrīmitra catch **all existents**—leaving "unproduced eternals" empty of causal existence (*asat*)!',
    teachingTakeaway:
      'Replacing "**produced**" with "**existent**" (*sattvānumāna*) closes the loophole for eternal atoms, souls, and gods: **if it exists, it acts; if it acts, it’s momentary**.',
    distractorAnalysis: {
      1: {
        trapName: 'Attribution Fabrication',
        whyTempting: 'Mentions Kumārila.',
        refutation: 'Kumārila opposed momentariness; *vināśitva* is Buddhist.',
      },
      2: {
        trapName: 'Hetu-Relation Swap',
        whyTempting: 'Confuses *tādātmya* and *tadutpatti*.',
        refutation: '*Sattvānumāna* is a paradigmatic *svabhāva-hetu* grounded in *tādātmya* (existence ≡ causal efficacy ≡ momentariness).',
      },
      3: {
        trapName: 'Opposite-Conclusion Error',
        whyTempting: 'Sounds paradoxical.',
        refutation: '*Vināśitva-anumāna* proved impermanence/momentariness of products, never permanence.',
      },
    },
  },
  {
    id: 'pram-q211',
    number: 211,
    tier: 'Expert',
    subfield: 'dharmakirti-causal-realism',
    topic: 'Jñānaśrīmitra’s Kṣaṇabhaṅgādhyāya Strategy for Vyāpti via Vyatireka',
    sourceAnchor: 'Jñānaśrīmitra, Kṣaṇabhaṅgādhyāya (Nibandhāvalī)',
    stem: 'In *Kṣaṇabhaṅgādhyāya*, Jñānaśrīmitra defends *sattvānumāna* ("Whatever exists is momentary, like a pot/cloud; sound/the soul exists") against the Nyāya charge that we have no non-controversial *sapakṣa* example known to be *strictly momentary*. How does Jñānaśrīmitra secure the *vyāpti* ("existence → momentariness") rigorously?',
    options: [
      'He abandons *sattvānumāna* and retreats to quoting *Saṃyutta Nikāya* verses on *anicca*.',
      'He insists *vyāpti* is established **via *vyatireka* first** through a *vipakṣabādhakapramāṇa* (a defeater proving absence in the heterologue): in the *vipakṣa* ("non-momentary / permanent"), both sequential and simultaneous causal efficacy (*kramākramābhyām arthakriyā*) are demonstrably impossible, which forces absence of *sattva* ("existence") in the non-momentary—thereby locking in "existence → momentariness" and rendering *sapakṣa* examples (like a cloud or spark) unassailable!',
      'He concedes that *kṣaṇikatva* is unprovable by inference and visible only by *mānasapratyakṣa*.',
      'He defines "momentary" (*kṣaṇika*) to mean "lasting three days" so pots easily qualify.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Nyāya critics (like Vācaspati Miśra) challenged: "Even a pot or cloud isn’t *observed* by me to perish in one instant, so where is your agreed *sapakṣa*?" In *Kṣaṇabhaṅgādhyāya*, Jñānaśrīmitra flips the burden onto *vyatireka*: *vipakṣabādhakapramāṇa* (*kramākrama* reductio) conclusively eliminates *arthakriyā* (*sattva*) from *anything non-momentary* (*akṣaṇika*). Once "non-momentary → non-existent" (*¬M → ¬E*) is sealed by *bādhaka*, its contrapositive "existent → momentary" (*E → M*) holds universally—and any visibly dynamic thing like a cloud or flame serves as a *sapakṣa*!',
    teachingTakeaway:
      'Jñānaśrīmitra’s masterstroke: even if opponents doubt whether clouds perish *each instant*, **reductio proves permanent things cannot act at all** (*vipakṣabādhaka*), sealing the *vyāpti*.',
    distractorAnalysis: {
      0: {
        trapName: 'Scriptural Retreat',
        whyTempting: 'Early Buddhism teaches *anicca*.',
        refutation: '*Kṣaṇabhaṅgādhyāya* is famous as a pinnacle of pure *yukti* (rational argument), not scriptural citation.',
      },
      2: {
        trapName: 'Direct-Perception-Only Myth',
        whyTempting: 'Some later Buddhists discussed whether *yogipratyakṣa* sees momentariness.',
        refutation: 'Jñānaśrīmitra defends *sattvānumāna* specifically as a rigorous public *anumāna*.',
      },
      3: {
        trapName: 'Redefinition Caricature',
        whyTempting: 'Mocks temporal duration.',
        refutation: '*Kṣaṇikatva* strictly means ceasing immediately without persisting into a second moment (*sthitibhaṅga*).',
      },
    },
  },
  {
    id: 'pram-q212',
    number: 212,
    tier: 'Expert',
    subfield: 'dharmakirti-causal-realism',
    topic: 'Ratnakīrti’s Two Treatises: Anvayātmikā vs. Vyatirekātmikā',
    sourceAnchor: 'Ratnakīrti, Kṣaṇabhaṅgasiddhi Anvayātmikā & Vyatirekātmikā (Nibandhāvalī)',
    stem: 'Ratnakīrti (Jñānaśrīmitra’s great disciple at Vikramaśīla) uniquely authored *two* companion treatises on momentariness: *Kṣaṇabhaṅgasiddhi Anvayātmikā* (Positive Concomitance) and *Kṣaṇabhaṅgasiddhi Vyatirekātmikā* (Negative Concomitance). Why did he write both, and how do they complement each other?',
    options: [
      'He wrote *Anvayātmikā* as a Vaiśeṣika before converting to Buddhism in *Vyatirekātmikā*.',
      'He wrote *Anvayātmikā* exclusively for *apoha* and *Vyatirekātmikā* exclusively for *svasaṃvedana*.',
      'Because *Anvayātmikā* highlights the positive *svabhāva-hetu* formulation ("Whatever exists is momentary, like a pot/cloud")—defending *antarvyāpti* and direct positive *vyāpti-graha*—while *Vyatirekātmikā* counters Nyāya’s *asiddha-vipakṣa* ("hare’s horn") trap by demonstrating how *kramākrama* excludes *arthakriyā* from the *conceptual* locus of non-momentary entities (*akṣaṇika*).',
      'Because *Anvayātmikā* proves *Īśvara* exists while *Vyatirekātmikā* denies *Īśvara*.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Ratnakīrti’s paired *Kṣaṇabhaṅgasiddhis* address two distinct Nyāya objections: (1) If the Buddhist argues positively (*anvaya*: "Whatever exists is momentary"), Nyāya asks how we verify *vyāpti* across all existents; *Anvayātmikā* shows how *tādātmya* and *antarvyāpti* secure the positive rule without external *dṛṣṭānta* dependence. (2) If the Buddhist argues negatively (*vyatireka*: "Whatever is non-momentary is non-existent"), Nyāya objects that "non-momentary" is an unreal non-entity (*tuccha/asiddha-vipakṣa*)! *Vyatirekātmikā* resolves this via *kalpita-vipakṣa* (*bādhakapramāṇa* operating over conceptual counter-possibilities).',
    teachingTakeaway:
      'Together, Ratnakīrti’s *Anvayātmikā* and *Vyatirekātmikā* shield *sattvānumāna* from **both** Nyāya flanks: *unverified sapakṣa* and *non-existent vipakṣa*.',
    distractorAnalysis: {
      0: {
        trapName: 'Conversion Fiction',
        whyTempting: 'Some Indian scholars did switch schools (e.g., Dignāga’s early Vātsīputrīya background).',
        refutation: 'Ratnakīrti wrote both treatises as a mature Buddhist master synthesizing Jñānaśrīmitra’s system.',
      },
      1: {
        trapName: 'Topic Misattribution',
        whyTempting: 'Ratnakīrti *did* write *Apohasiddhi* and *Citrādvaitaprakāśavāda*.',
        refutation: 'Both *Kṣaṇabhaṅgasiddhi* treatises are dedicated specifically to proving universal momentariness (*kṣaṇikatva*).',
      },
      3: {
        trapName: 'Theistic Fabrication',
        whyTempting: 'Ratnakīrti *did* write *Īśvarasādhanadūṣaṇa*.',
        refutation: 'He never proved *Īśvara* in *Anvayātmikā*; he rigorously refuted *Īśvara*.',
      },
    },
  },
  {
    id: 'pram-q213',
    number: 213,
    tier: 'Advanced',
    subfield: 'dharmakirti-causal-realism',
    topic: 'Vācaspati Miśra’s Sahakāri-Upādhi Charge vs. Jñānaśrīmitra',
    sourceAnchor: 'Vācaspati Miśra, Nyāyavārttikatātparyaṭīkā; Jñānaśrīmitra, Kṣaṇabhaṅgādhyāya',
    stem: 'To block Dharmakīrti’s *kramākrama* attack on permanent causes, Vācaspati Miśra (and Trilocana) propose that "being accompanied by auxiliary conditions" (*sahakāri-sākalyam*)—not momentariness—is the real *upādhi* explaining why a permanent seed acts *sequentially*. How does Jñānaśrīmitra dismantle Vācaspati’s *sahakāri* defense?',
    options: [
      'He proves that a permanent seed *cannot even receive or partner with* auxiliary conditions without either (a) generating a real change in the seed (destroying permanence!) or (b) remaining totally indifferent to those conditions (so their presence makes zero causal difference)—proving *sahakāri-sākalyam* presupposes momentariness rather than replacing it!',
      'He admits *sahakāri-sākalyam* refutes *sattvānumāna* and abandons *kramākrama*.',
      'He argues Vācaspati Miśra stole the *upādhi* concept from Cārvāka texts.',
      'He claims auxiliary conditions never accompany momentary things either.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Vācaspati’s clever counter-move says: "A permanent seed doesn’t sprout until soil, water, and season assemble (*sahakārisākalya*), so permanence doesn’t force simultaneous effects!" Jñānaśrīmitra springs the *Hetubindu* trap right back on Vācaspati: can *sahakārins* exert any real *upakāra* (causal assistance) upon an unchangeable entity? If the permanent seed at *t₂* (with water) is *intrinsically identical* to the permanent seed at *t₁* (without water), then why did it sprout at *t₂*? Only a *changing, momentary* seed can enter new *sāmagrī* configurations!',
    teachingTakeaway:
      '**Auxiliary conditions can’t rescue a static substance**: if water changes how a seed behaves, the seed had to **change** (*kṣaṇika*).',
    distractorAnalysis: {
      1: {
        trapName: 'Buddhist Surrender Myth',
        whyTempting: 'Vācaspati’s objection *is* famously formidable.',
        refutation: 'Jñānaśrīmitra’s *Kṣaṇabhaṅgādhyāya* systematically refutes Vācaspati and Trilocana point by point.',
      },
      2: {
        trapName: 'Historical Fabrication',
        whyTempting: 'Cites Cārvāka.',
        refutation: '*Upādhi* theory evolved within the Dharmakīrti–Nyāya–Mīmāṃsā logical tradition, not Cārvāka.',
      },
      3: {
        trapName: 'Causal-Complex Denial',
        whyTempting: 'Sounds like extreme atomism.',
        refutation: 'Buddhists enthusiastically embrace *sahakārisākalya*—precisely because *only momentary* entities can cooperate in changing complexes!',
      },
    },
  },
  {
    id: 'pram-q214',
    number: 214,
    tier: 'Expert',
    subfield: 'dharmakirti-causal-realism',
    topic: 'Udayana’s Pratyabhijñā Objection in Ātmatattvaviveka vs. Ratnakīrti',
    sourceAnchor: 'Udayana, Ātmatattvaviveka; Ratnakīrti, Kṣaṇabhaṅgasiddhi & Sthirasiddhidūṣaṇa',
    stem: 'In *Ātmatattvaviveka*, the Navya-Nyāya giant Udayana counters Buddhist momentariness with everyday *pratyabhijñā* ("recognition"): "I directly perceive *This is that same jar* (*sa evāyaṃ ghaṭaḥ*) and *I am the same person who saw it yesterday*!" How does Ratnakīrti (and Buddhist *sthirasiddhidūṣaṇa*) expose *pratyabhijñā* as non-probative of real persistence?',
    options: [
      'He argues *pratyabhijñā* is actually an *anumāna* that validly proves an eternal *ātman*.',
      'He claims *pratyabhijñā* never occurs in ordinary human psychology.',
      'He concedes *pratyabhijñā* proves jars endure for centuries, restricting momentariness strictly to thoughts.',
      'He demonstrates that *pratyabhijñā* is a **conceptual synthesis** (*kalpanā*) fusing present sensory input with past memory-traces (*saṃskāra*) under **similarity** (*sādṛśya*) within an uninterrupted causal stream (*santāna*)—like mistaking a fast-replenished river or flame for "the exact same water/flame," so *pratyabhijñā* is *bhrānta* (erroneous) with respect to numerical identity.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Realists treat "This is that same Devadatta" (*pratyabhijñā*) as direct *pratyakṣa* of numerical persistence (*sthiratva*). Ratnakīrti (*Sthirasiddhidūṣaṇa* / *Kṣaṇabhaṅgasiddhi*) replies: (1) *Pratyakṣa* can never grasp *past* time (*"that"* belongs to memory, not present sense-contact!), so recognition is a hybrid *vikalpa* (*memory + present perception*); (2) Mistaking rapid replacement of similar moments (*sadṛśaparāparotpatti*) for numerical sameness happens constantly—just as we say "This is the *same* lamp flame" or "I bathed in the *same* Ganges twice" despite constant flux!',
    teachingTakeaway:
      'Recognition ("This is that same flame!") confuses **qualitative continuity across a stream** (*santāna-sādṛśya*) with **numerical sameness** (*ekatva*).',
    distractorAnalysis: {
      0: {
        trapName: 'Nyāya-Ātman Capitulation',
        whyTempting: 'States Udayana’s exact conclusion.',
        refutation: 'Ratnakīrti dismantles *pratyabhijñā* rather than endorsing an eternal *ātman*.',
      },
      1: {
        trapName: 'Phenomenological Denial',
        whyTempting: 'Rejects the opponent’s starting point.',
        refutation: 'Buddhists freely acknowledge we *feel* "This is that same person/pot"—they diagnose it as a pervasive *conceptual illusion* (*bhrānti*).',
      },
      2: {
        trapName: 'Dualistic Split',
        whyTempting: 'Some traditions separate slow matter from fast thoughts.',
        refutation: '*Sattvānumāna* proves *all* existents—physical pots and mental moments alike—are strictly momentary.',
      },
    },
  },
  {
    id: 'pram-q215',
    number: 215,
    tier: 'Intermediate',
    subfield: 'dharmakirti-causal-realism',
    topic: 'Dharmakīrti’s Critique of Apauruṣeya (Authorless Eternal Veda)',
    sourceAnchor: 'Dharmakīrti, Pramāṇavārttika Svārthānumāna 213–340',
    stem: 'Mīmāṃsā argues that the Veda is infallible precisely because it is *apauruṣeya* (authorless and eternal, free from human error or deceit). How does Dharmakīrti invert Mīmāṃsā’s own argument in *Pramāṇavārttika Svārthānumāna* 213–340?',
    options: [
      'He argues that removing a speaker destroys epistemic grounding rather than guaranteeing it: words convey meaning only via human convention (*saṃketa*) and speaker-intention (*vivakṣā*); an "authorless" collection of sounds could mean *anything* (even immoral or contradictory things) since there is no wise, compassionate speaker whose causal reliability (*avisaṃvādakatva*) can be verified!',
      'He concedes the Sanskrit Veda is authorless, but claims the Pāli Canon is even older.',
      'He maintains that *apauruṣeya* scriptures are valid only when chanted in *svārthānumāna*.',
      'He claims words inherently possess an eternal *śakti* inside each Sanskrit syllable (*varṇa*).',
    ],
    correctIndex: 0,
    correctExplanation:
      'In the final third of *PV Svārthānumāna*, Dharmakīrti launches a devastating attack on Mīmāṃsā’s *apauruṣeyatva*. Mīmāṃsā thinks: "Human authors can lie or err; therefore, an authorless Veda must be faultless!" Dharmakīrti replies: "No—trustworthiness (*prāmāṇya*) is a property of a **speaker’s knowledge and benevolence**! Remove the speaker and you remove all criteria for picking one interpretation over another (why trust *Veda* over a randomly blown-stone pattern or gibberish?). Even worse, if the Veda is eternal and fixed, its meaning cannot adapt or be verified via *avisaṃvādaka* empirical reliability."',
    teachingTakeaway:
      'Mīmāṃsā’s **"no author = no human bias"** turns into Dharmakīrti’s **"no author = no accountable intelligence or verifiable meaning"**!',
    distractorAnalysis: {
      1: {
        trapName: 'Age-Contest Trap',
        whyTempting: 'Buddhist–Brahmanical polemics occasionally debated antiquity.',
        refutation: 'Dharmakīrti rejects the *very concept* of eternal authorless scripture, claiming *buddhavacana* is authoritative *because* the Buddha cultivated wisdom (*pramāṇabhūta*).',
      },
      2: {
        trapName: 'Private-Chant Absurdity',
        whyTempting: 'Uses *svārthānumāna*.',
        refutation: '*Svārthānumāna* is private non-verbal inference, unrelated to Vedic chanting.',
      },
      3: {
        trapName: 'Mīmāṃsā-Sphota Confusion',
        whyTempting: 'Mīmāṃsā *does* posit eternal *varṇas* with innate *śakti*.',
        refutation: 'Dharmakīrti explicitly refutes innate *śakti* and eternal *varṇas* in *PV Svārthānumāna*.',
      },
    },
  },
  {
    id: 'pram-q216',
    number: 216,
    tier: 'Advanced',
    subfield: 'svasamvedana-idealism',
    topic: 'Dignāga’s Smṛti (Memory) Argument for Svasaṃvedana in PS 1.11cd',
    sourceAnchor: 'Dignāga, Pramāṇasamuccaya 1.11cd & Vṛtti; Dharmakīrti, PV Pratyakṣa 485–492',
    stem: 'In *Pramāṇasamuccaya* 1.11cd, Dignāga presents *two* arguments for reflexive self-awareness (*svasaṃvedana*): the infinite-regress argument and the *smṛti* (memory) argument. How does the *smṛti* argument establish that every past cognition must have been self-cognized *when it first occurred*?',
    options: [
      'Because memory creates brand-new sensory objects that were never experienced.',
      'Because memory requires an eternal *ātman* storing photographic plates.',
      'Because when I later recall "I saw blue yesterday," I remember **both** the blue object *and* the past seeing-episode (*anubhava*) itself! Since memory (*smṛti*) can only reproduce what was *previously experienced* (*anubhūta*), the past seeing-episode must itself have been cognized at *t₁*—not by a separate second-order thought (which triggers infinite regress), but intrinsically by *svasaṃvedana*!',
      'Because *smṛti* itself is the highest form of *pratyakṣa* in Dignāga’s system.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Dignāga’s *smṛti* proof in PS 1.11cd is an enduring classic of philosophy of mind: you don’t merely remember "blue existed yesterday"—you remember "**I experienced** blue yesterday" (the subjective *experiencing* is part of your memory!). Memory never invents an *unexperienced* datum (*nānubhūte smṛtiḥ*). If yesterday’s blue-cognition was un-experienced (*apratyakṣa*), how did it enter memory? Positing a second-order introspective thought (*anuvyavasāya*) to observe it fails because either *that* second thought wasn’t experienced (so you wouldn’t remember *experiencing*!) or it starts an infinite regress. Hence *svasaṃvedana* is mandatory.',
    teachingTakeaway:
      'You remember **experiencing** the sunset, not merely "sunset occurred"—proving the experience itself was **self-illuminating** as it happened.',
    distractorAnalysis: {
      0: {
        trapName: 'Creative-Memory Inversion',
        whyTempting: 'Mistakes memory for imagination (*kalpanā*).',
        refutation: 'Indian epistemology uniformly defines *smṛti* as reproducing prior experience (*pūrvānubhava*), never inventing unexperienced content.',
      },
      1: {
        trapName: 'Nyāya-Ātman Trap',
        whyTempting: 'Nyāya uses memory continuity to argue for *ātman*.',
        refutation: 'Dignāga uses *smṛti* strictly within a *no-self* stream to prove *svasaṃvedana*.',
      },
      3: {
        trapName: 'Smṛti-Pramāṇa Error',
        whyTempting: 'Memory plays a central epistemic role here.',
        refutation: 'Both Dignāga and Dharmakīrti exclude *smṛti* from *pramāṇa* (*anadhigata* novelty rule); memory is the *evidence* for prior *svasaṃvedana*, not a *pramāṇa* itself.',
      },
    },
  },
  {
    id: 'pram-q217',
    number: 217,
    tier: 'Expert',
    subfield: 'svasamvedana-idealism',
    topic: 'Trirūpatā: How Sārūpya and Svasaṃvedana Share Pramāṇa/Phala Roles',
    sourceAnchor: 'Dignāga, Pramāṇasamuccaya 1.8–10 & Vṛtti; Jinendrabuddhi, Viśālāmalavatī',
    stem: 'In *Pramāṇasamuccaya* 1.8–10, Dignāga presents *two* seemingly competing candidates for *pramāṇaphala* (epistemic result): first "cognition of the object" (*viṣayādhigati*, with *sārūpya* as *pramāṇa*), and immediately after, *svasaṃvedana* ("self-awareness," with *grāhakākāra* / *grāhyākāra* as *pramāṇa/prameya*). How do Jinendrabuddhi and Dharmakīrti harmonize these two models?',
    options: [
      'They harmonize them as **two levels of epistemic description**: from the Sautrāntika/externalist standpoint (*bāhyārthanaya*), the cognition’s conformity (*sārūpya*) to the outer object acts as *pramāṇa* and grasping that object is the *phala*; from the ultimate Yogācāra/reflexive standpoint (*vijñaptimātra*), *svasaṃvedana* itself is the *phala* of the cognition’s internal subject-form (*grāhakākāra*) apprehending its internal object-form (*grāhyākāra*)—both occurring within one non-dual awareness!',
      'They admit Dignāga contradicted himself in consecutive verses because two authors wrote PS 1.',
      'They declare *sārūpya* belongs solely to *anumāna* while *svasaṃvedana* belongs solely to *yogipratyakṣa*.',
      'They equate *pramāṇaphala* with the external physical pot rather than any mental state.',
    ],
    correctIndex: 0,
    correctExplanation:
      'PS 1.9–10 is the famous hinge where Dignāga shifts from external-object talk to internal *ākāra*-analysis (*trirūpatā*): (1) *grāhyākāra* (the "blue" appearance inside consciousness = *prameya*); (2) *grāhakākāra* (the subjective apprehending aspect = *pramāṇa*); and (3) *svasaṃvitti* (reflexive self-awareness of the whole episode = *pramāṇaphala*). Dharmakīrti (*PV Pratyakṣa* 320–365) and Jinendrabuddhi (*Viśālāmalavatī*) explain that *sārūpya* (in *bāhyārtha* mode) and *svasaṃvitti* (in *vijñānavāda* mode) both preserve *pramāṇa = pramāṇaphala* non-duality.',
    teachingTakeaway:
      'PS 1.9–10 layers two lenses onto one mental event: **Sautrāntika lens** (*sārūpya* → object-grasp) and **Yogācāra lens** (*grāhaka* → *svasaṃvedana*).',
    distractorAnalysis: {
      1: {
        trapName: 'Redaction-Split Fiction',
        whyTempting: 'Modern philology sometimes posits textual layers.',
        refutation: 'Dignāga *explicitly* bridges PS 1.9 and PS 1.10 in his own *Vṛtti* as complementary standpoints.',
      },
      2: {
        trapName: 'Scope-Splitting Error',
        whyTempting: 'Distinguishes epistemic instruments.',
        refutation: 'Both *sārūpya* and *svasaṃvedana* operate right inside ordinary sensory *pratyakṣa*.',
      },
      3: {
        trapName: 'Physical-Result Trap',
        whyTempting: 'Nyāya treats physical action (*hānopādāna*) or external contact as distinct from the instrument.',
        refutation: 'Dignāga emphatically defines *pramāṇaphala* as *savyāpārapratīti* (the resulting cognition itself), never an inert external pot.',
      },
    },
  },
  {
    id: 'pram-q218',
    number: 218,
    tier: 'Advanced',
    subfield: 'svasamvedana-idealism',
    topic: 'Lamp vs. Sword-Blade Metaphor: Dissolving Svātmani Kriyāvirodha',
    sourceAnchor: 'Dharmakīrti, Pramāṇavārttika Pratyakṣa 327–338, 476–485; Prajñākaragupta, PVA',
    stem: 'Critics (Nyāya, Mīmāṃsā, and Madhyamaka) attack *svasaṃvedana* with *svātmani kriyāvirodha* ("nothing acts on itself"): a sword cannot cut itself, a fingertip cannot touch itself, and an acrobat cannot stand on his own shoulders. How does Dharmakīrti counter this physical-action analogy?',
    options: [
      'He claims a very sharp sword *can* cut its own blade at the atomic level.',
      'He concedes *svasaṃvedana* is a literal subject-object action, but exempts consciousness by divine miracle.',
      'He rejects the lamp (*pradīpa*) analogy too, arguing consciousness is completely dark to itself.',
      'He points out that *svasaṃvedana* is **not** a transitive action (*kriyā*) of an agent (*kartṛ*) poking an external patient (*karman*): just as a **lamp (*pradīpa*)** needs no second lamp to become visible because its *very nature is illumination*, consciousness’s nature is self-luminous (*svayaṃ-prakāśa*)—subject–object grammar (*grāhaka–grāhya*) is merely a conceptual metaphor projected onto unitary awareness!',
    ],
    correctIndex: 3,
    correctExplanation:
      'In *PV Pratyakṣa* (especially verses 327–338 & 476–485), Dharmakīrti diagnoses *svātmani kriyāvirodha* as a category mistake: cutting and touching are *physical causal interactions* requiring distinct spatial parts (blade vs. bamboo). Awareness is **not** a physical tool colliding with itself! Like a lamp shining in a dark room—you don’t light a *second* flashlight to see the first lamp’s light—cognition’s *essence* (*svarūpa*) is manifestation (*prakāśa*). Saying "cognition knows itself" only translates that non-insentient luminosity into dualistic Sanskrit grammar.',
    teachingTakeaway:
      'Knowing yourself isn’t like a **sword cutting itself** (mechanical collision); it’s like a **lamp shining** (luminosity requires no second lamp).',
    distractorAnalysis: {
      0: {
        trapName: 'Literalist Absurdity',
        whyTempting: 'Playful reversal of the sword trope.',
        refutation: 'Dharmakīrti agrees a sword cannot cut itself; he rejects the *relevance* of the sword analogy to consciousness.',
      },
      1: {
        trapName: 'Miracle-Exemption Trap',
        whyTempting: 'Sounds like special pleading.',
        refutation: 'Dharmakīrti rejects *kartṛ-karma* duality inside *svasaṃvedana* altogether rather than pleading a miraculous exception.',
      },
      2: {
        trapName: 'Nyāya-Parataḥprakāśa Confusion',
        whyTempting: 'Nyāya *does* deny self-luminosity, comparing cognition to an eye that needs light/introspection.',
        refutation: 'Dharmakīrti champions the *pradīpa* (self-luminous lamp) analogy throughout *PV* and *PVin*.',
      },
    },
  },
  {
    id: 'pram-q219',
    number: 219,
    tier: 'Expert',
    subfield: 'svasamvedana-idealism',
    topic: 'Prābhākara Triputīpratyakṣa vs. Buddhist Svasaṃvedana',
    sourceAnchor: 'Śālikanātha, Prakaraṇapañcikā; Śāntarakṣita, Tattvasaṃgraha 2012–2084',
    stem: 'Unlike Nyāya (*anuvyavasāya*) and Bhāṭṭa Mīmāṃsā (*jñātatā*), the Prābhākara school of Mīmāṃsā *agrees* with Buddhists that every cognition is self-luminous (*svaprakāśa*). Yet what decisive metaphysical gulf still separates Prābhākara *triputīpratyakṣa* from Buddhist *svasaṃvedana*?',
    options: [
      'Prābhākaras deny that external objects can ever be known.',
      'Prābhākara *triputīpratyakṣa* claims every cognitive flash reveals **three** ontologically distinct realities simultaneously—(1) an eternal knower (*ātman/jñātṛ*), (2) an external object (*jñeya*), and (3) the cognition itself (*jñāna*)—whereas Buddhist *svasaṃvedana* admits **no eternal ātman** (and in Yogācāra mode, no external substance either), treating luminosity as non-dual momentary awareness!',
      'Prābhākaras hold that only yogis possess self-luminous cognition, never ordinary people.',
      'Buddhists accept an eternal *jñātṛ*, while Prābhākaras defend *anātman*.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In Indian philosophy of mind, the "self-luminosity" (*svaprakāśa*) camp is split internally: Prābhākara Mīmāṃsā (*triputīpratyakṣa*, lit. "triple-fold perception") insists that saying "I know this pot" directly manifests *jñātṛ* (eternal *ātman*), *jñeya* (real outer pot), and *jñāna* (cognition) all at once—with cognition illuminating itself like a lamp, *and* manifesting the self and pot. Buddhist *svasaṃvedana* rejects *jñātṛ* (*ātman*) as an unperceived conceptual superimposition (*satkāyadṛṣṭi*), keeping only the non-dual momentary cognition (*citta*).',
    teachingTakeaway:
      'Both Prābhākaras and Buddhists champion **self-luminous cognition**, but Prābhākara packs **three real entities** (*ātman + object + cognition*) into the flash, while Buddhism leaves **zero eternal self**.',
    distractorAnalysis: {
      0: {
        trapName: 'Idealist Attribution Error',
        whyTempting: 'Conflates *svaprakāśa* with idealism.',
        refutation: 'Prābhākaras are staunch *external realists* who insist the outer *jñeya* is directly revealed in *triputī*.',
      },
      2: {
        trapName: 'Yogic-Restriction Error',
        whyTempting: 'Conflates *svaprakāśa* with *yogipratyakṣa*.',
        refutation: 'For Prābhākaras, *every* ordinary cognition ("I see a pot") is *triputī-svaprakāśa*.',
      },
      3: {
        trapName: 'School Inversion',
        whyTempting: 'Flips the two schools’ core doctrines.',
        refutation: 'Orthodox Mīmāṃsā defends *ātman*; Buddhism defends *anātman*.',
      },
    },
  },
  {
    id: 'pram-q220',
    number: 220,
    tier: 'Expert',
    subfield: 'svasamvedana-idealism',
    topic: 'Defending Sahopalambhaniyama Against the "Rāhu and Moon" Counterexample',
    sourceAnchor: 'Dharmakīrti, Pramāṇaviniścaya 1.54ab; Śāntarakṣita, TS 2029–2035; Vācaspati Miśra',
    stem: 'Nyāya–Mīmāṃsā critics mock Dharmakīrti’s *sahopalambhaniyama* ("Since blue and the cognition of blue are always apprehended together, they are non-different"): "During a solar eclipse or under a lamp, light and pot (or Rāhu and the Sun/Moon) are apprehended together too, yet they aren’t identical!" How do Dharmakīrti and Śāntarakṣita disarm this objection?',
    options: [
      'By conceding that a lamp and a pot are literally the exact same physical object.',
      'By dropping *sahopalambhaniyama* and relying solely on *āgama* for Yogācāra idealism.',
      'By emphasizing the word ***niyama*** ("strict, exceptionless *invariability*"): a pot can be touched in the dark *without* a lamp, and the Moon is seen every full-moon night *without* Rāhu; by contrast, blue is **never, under any modality**, apprehended apart from blue-cognition, nor blue-cognition apart from blue—establishing strict mutual dependency (*abheda*) rather than accidental co-occurrence!',
      'By asserting Rāhu is an optical hallucination caused by *yogipratyakṣa*.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In *PVin* 1.54 (*sahopalambhaniyamād abhedo nīlataddhiyoḥ*), every syllable works hard—especially ***niyama*** ("invariable rule")! Two distinct things like a lamp and a pot can occasionally *co-occur* in visual perception, yet fail *niyama*: you can feel a pot in pitch darkness without a lamp, and see a lamp in an empty sky without a pot. You can **never**, however, apprehend blue without a blue-awareness, nor have a blue-awareness with zero blue-aspect! (Even Nyāya’s counter-explanation that "blue is the object of blue-cognition" presupposes an unperceived outer blue-in-itself, which fails *niyama* scrutiny.)',
    teachingTakeaway:
      'The magic word in *sahopalambha-**niyama*** is **invariability**: lamp and pot can part ways in the dark, whereas **blue and blue-awareness are inseparable**. ',
    distractorAnalysis: {
      0: {
        trapName: 'Absurd Concession',
        whyTempting: 'Takes the opponent’s *reductio* straight.',
        refutation: 'Dharmakīrti easily separates lamp and pot via *vyabhicāra* (tactile perception without light).',
      },
      1: {
        trapName: 'Scriptural Retreat',
        whyTempting: 'Yogācāra sūtras like *Laṅkāvatāra* teach *cittamātra*.',
        refutation: 'Dharmakīrti and Śāntarakṣita rigorously defend *sahopalambhaniyama* in *pramāṇa* treatises.',
      },
      3: {
        trapName: 'Astronomical Non-Sequitur',
        whyTempting: 'Mentions Rāhu and *yogipratyakṣa*.',
        refutation: 'The logical reply turns on *vyabhicāra* (Rāhu and Moon are seen separately on other nights), not *yogipratyakṣa*.',
      },
    },
  },
  {
    id: 'pram-q221',
    number: 221,
    tier: 'Advanced',
    subfield: 'svasamvedana-idealism',
    topic: 'Prajñākaragupta & Ratnakīrti on Citrādvaita (Variegated Non-Duality)',
    sourceAnchor: 'Prajñākaragupta, Pramāṇavārttikālaṃkāra; Ratnakīrti, Citrādvaitaprakāśavāda',
    stem: 'When you look at a multicolored peacock feather or mosaic (*citra*), critics ask Yogācāra idealists: "If consciousness is unitary and non-dual (*advaita*), how can one cognition contain *many* distinct colors (blue, gold, green) without shattering into multiple parts—and if it has parts, isn’t it no longer one awareness?" How do Prajñākaragupta and Ratnakīrti resolve this *citrādvaita* paradox?',
    options: [
      'They concede that each color pixel is an independent external *paramāṇu* outside consciousness.',
      'They reply that **variegatedness (*citratā*) is a single unified phenomenal mode (*ekākāra*)** rather than an aggregate of spatial bricks: you directly experience *one* undivided *citra*-awareness (just as a single momentary thought grasps a whole melody or pattern at once), and only later *conceptual* analysis (*kalpanā*) slices that seamless visual gestalt into "blue here, gold there."',
      'They maintain that humans actually perceive only one pure monochrome color at a time via *mānasapratyakṣa*.',
      'They agree with *nirākāravāda* that the multicolored image is an utterly non-existent illusion (*alīka*).',
    ],
    correctIndex: 1,
    correctExplanation:
      'In *Pramāṇavārttikālaṃkāra* (commenting on PV Pratyakṣa) and Ratnakīrti’s *Citrādvaitaprakāśavāda*, *citrādvaita* ("non-duality of the variegated") defends *satyākāravāda* (realist aspect-idealism): an experiential field—like seeing a butterfly wing—is not built by gluing separate spatial atoms together; its *multiplicity-in-unity* (*citra-eka-rūpatā*) is an irreducible phenomenal given in *svasaṃvedana*! Treating "blue" and "yellow" inside a visual gestalt as spatially separate substances applies material *avayava* logic to non-spatial luminous awareness.',
    teachingTakeaway:
      '*Citrādvaita* refuses to atomize experience: **variegatedness** (*citra*) is one unified experiential texture, not a bag of tiny color-bricks.',
    distractorAnalysis: {
      0: {
        trapName: 'Atomist Surrender',
        whyTempting: 'Sautrāntikas talk about external *paramāṇus*.',
        refutation: 'Prajñākaragupta and Ratnakīrti are Yogācāra *sākāra-advaitavādins* who reject external *paramāṇus*.',
      },
      2: {
        trapName: 'Serial-Monochrome Fiction',
        whyTempting: 'Some *Abhidharma* models debate rapid seriality of senses.',
        refutation: '*Citrādvaita* explicitly affirms simultaneous variegated appearance within *one* unified cognition.',
      },
      3: {
        trapName: 'Nirākāra Confusion',
        whyTempting: 'Ratnākaraśānti *did* argue *alīkākāravāda*.',
        refutation: 'Prajñākaragupta and Ratnakīrti are champions of *satyākāravāda* (the *citra* aspect is genuinely real as awareness), opposing Ratnākaraśānti.',
      },
    },
  },
  {
    id: 'pram-q222',
    number: 222,
    tier: 'Expert',
    subfield: 'svasamvedana-idealism',
    topic: 'The Vikramaśīla Schism: Satyākāravāda vs. Alīkākāravāda',
    sourceAnchor: 'Jñānaśrīmitra, Sākārasiddhiśāstra; Ratnākaraśānti, Prajñāpāramitopadeśa & Vijñaptimātratāsiddhi',
    stem: 'At 11th-century Vikramaśīla University, two brilliant Yogācāra *pramāṇa* camps—*Satyākāravāda* (Jñānaśrīmitra, Ratnakīrti) and *Alīkākāravāda / Nirākāravāda* (Ratnākaraśānti)—clashed fiercely over the ontological status of perceptual *ākāras* (the appearing blue/yellow forms). What exact philosophical disagreement divided them?',
    options: [
      '*Satyākāravāda* accepted an eternal *ātman*, while *Alīkākāravāda* rejected *ātman*.',
      '*Alīkākāravāda* defended external physical pots, while *Satyākāravāda* denied them.',
      'They disagreed only on whether *Hetucakra* Cell 5 is valid or invalid.',
      '*Satyākāravāda* held that the phenomenal *ākāra* (blue-form) is **truly real as the non-dual nature of luminous consciousness itself** (*prakāśa = ākāra*), whereas *Alīkākāravāda* insisted that **all specific spatial/variegated *ākāras* are false/adventitious illusions (*alīka*)**—since admitting real *ākāras* would infect unitary awareness (*prakāśamātra*) with spatial multiplicity (*ekānekaviyoga*)!',
    ],
    correctIndex: 3,
    correctExplanation:
      'This internal Yogācāra schism is one of the finest debates in late Indian Buddhism. Ratnākaraśānti (*Vijñaptimātratāsiddhi*, *Prajñāpāramitopadeśa*) wields *ekānekaviyoga* ("neither one nor many"): if the variegated blue-yellow *ākāra* were *ultimately real* inside consciousness, consciousness would be either *one* (contradicting spatial left-right differences) or *many* (shattering non-duality); therefore only pure formless luminosity (*nirākāra prakāśamātra*) is real and *ākāras* are *alīka* (false appearances of ignorance). Jñānaśrīmitra (*Sākārasiddhiśāstra*) counters that an *unreal* blue *ākāra* could never appear vividly in *pratyakṣa* or ground *pratītyasamutpāda*—luminosity *is* its self-manifesting *ākāra*!',
    teachingTakeaway:
      'Vikramaśīla’s great Yogācāra rift: **Are appearances (*ākāras*) the real fabric of luminous mind** (*Satyākāra*), **or a dreamlike stain on pure formless light** (*Alīkākāra*)?',
    distractorAnalysis: {
      0: {
        trapName: 'Ātman Misattribution',
        whyTempting: 'Pure *prakāśamātra* sounds superficially like Advaita *ātman*.',
        refutation: 'Ratnākaraśānti remains strictly Buddhist (*anātman*, momentary *vijñaptimātra*), never positing a Vedāntic *ātman*.',
      },
      1: {
        trapName: 'Realist-Idealist Inversion',
        whyTempting: 'Confuses *ākāra* (mental aspect) with external objects.',
        refutation: 'Both schools are Yogācāra *idealists* (*vijñaptimātra*) who deny mind-independent external matter.',
      },
      2: {
        trapName: 'Logical-Trivia Error',
        whyTempting: 'Mentions *Hetucakra*.',
        refutation: 'Both schools share Dharmakīrtian *trairūpya* logic; their dispute is purely over *ākāra* ontology.',
      },
    },
  },
  {
    id: 'pram-q223',
    number: 223,
    tier: 'Expert',
    subfield: 'svasamvedana-idealism',
    topic: 'Jñānaśrīmitra’s Sākārasiddhiśāstra Argument Against Alīkākāravāda',
    sourceAnchor: 'Jñānaśrīmitra, Sākārasiddhiśāstra (Nibandhāvalī)',
    stem: 'In *Sākārasiddhiśāstra*, how does Jñānaśrīmitra press his decisive epistemological counter-attack against Ratnākaraśānti’s claim that the appearing blue form (*nīlākāra*) in perception is utterly unreal (*alīka*) while only formless consciousness (*prakāśamātra*) is real?',
    options: [
      'He argues that **manifestation (*prakāśa*) and its determinate content (*ākāra*) are inseparable**: an utterly unreal (*alīka / tuccha*) non-entity like a sky-flower has zero causal efficacy (*arthakriyā*) and *cannot appear vividly* in non-conceptual *pratyakṣa*; if the blue *ākāra* were unreal, *svasaṃvedana* itself would be witnessing an impossible nothingness (*asat-khyāti*) and even *yogipratyakṣa* of the Buddha would vanish into featureless blankness!',
      'He concedes *alīkākāravāda* for waking perception, reserving *satyākāravāda* strictly for dreams.',
      'He replies that *ākāras* exist as eternal Vaiśeṣika *samavāya* qualities inhering in space.',
      'He denies that *pratyakṣa* ever has phenomenal vividness (*sphuṭābhatā*).',
    ],
    correctIndex: 0,
    correctExplanation:
      'Jñānaśrīmitra’s *Sākārasiddhiśāstra* turns Dharmakīrti’s *arthakriyā* and *svasaṃvedana* criteria against *nirākāravāda*: formless awareness with an *alīka* (unreal) *ākāra* cannot explain *why* blue appears now and yellow later (*pratibhāsa-niyama*), because a sheer non-entity (*alīka*) has no causal power to differentiate consciousness! If *alīka* can manifest vividly in *pratyakṣa*, then non-conceptual *pratyakṣa* collapses into universal error (*abhrānta* fails!), and even a Buddha’s awakened cognition would be either blank or deluded.',
    teachingTakeaway:
      'Jñānaśrīmitra’s challenge to *alīkākāravāda*: **"How can an utterly unreal nothing (*alīka*) paint vivid blue across non-conceptual awareness?"**',
    distractorAnalysis: {
      1: {
        trapName: 'Dream-Waking Inversion',
        whyTempting: 'Dreams are classic Buddhist examples of illusion.',
        refutation: 'Jñānaśrīmitra argues *even in a dream*, the *appearing* cognitive *ākāra* is real as a momentary mental event (only its *externalized* reference is false).',
      },
      2: {
        trapName: 'Vaiśeṣika Category Error',
        whyTempting: 'Uses *samavāya*.',
        refutation: 'Jñānaśrīmitra rejects *samavāya* and external space substances completely.',
      },
      3: {
        trapName: 'Phenomenal Denial',
        whyTempting: 'Opposite of *Sākārasiddhiśāstra*.',
        refutation: '*Sphuṭābhatā* (vivid phenomenal presence) is the very premise Jñānaśrīmitra uses to prove *ākāras* are real.',
      },
    },
  },
  {
    id: 'pram-q224',
    number: 224,
    tier: 'Advanced',
    subfield: 'svasamvedana-idealism',
    topic: 'Śāntideva’s Bodhicaryāvatāra Critique of Dignāga’s Memory Argument',
    sourceAnchor: 'Śāntideva, Bodhicaryāvatāra 9.17–25; Candrakīrti, Madhyamakāvatāra 6.72–76',
    stem: 'In *Bodhicaryāvatāra* 9.24, the Prāsaṅgika Madhyamaka master Śāntideva offers a famous colorful counterexample—the **bear bitten by a rat while hibernating**—to dismantle Dignāga’s *smṛti* (memory) proof of *svasaṃvedana*. How does Śāntideva’s bear-and-rat analogy work?',
    options: [
      'It proves that animals possess *yogipratyakṣa* during winter hibernation.',
      'It shows that a bear remembers the rat’s bite *only* because the bear had *svasaṃvedana* in its sleep.',
      'It illustrates how memory of experiencing (*"I saw blue"*) can arise **via subsequent conceptual/inferential connection with the experienced object** *without* requiring a built-in self-awareness at *t₁*: just as a hibernating bear bitten by a rat doesn’t feel the rat’s venom *while asleep*, yet upon waking and feeling the swollen wound *later infers/remembers* "I was bitten!", consciousness need only cognize the *object* at *t₁* to later reconstruct "I saw it"!',
      'It argues that rats and bears share a single *ālaya-vijñāna* mindstream.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Both Candrakīrti (*Madhyamakāvatāra* 6.72–76) and Śāntideva (*BCA* 9.17–25) strike straight at the heart of Dignāga’s *smṛti* argument. Dignāga assumed: "You remember *seeing blue*, so the *seeing* must have been self-experienced at *t₁*." Śāntideva answers: not so! What was directly experienced at *t₁* was simply *blue* (the object). Later, recalling *blue*—together with our ordinary conventional habit of positing a subject—triggers the retrospective thought "I saw blue," just as the waking bear infers the unexperienced poison-bite from the present swelling! (Note: *Svātantrika* Mādhyamikas like Śāntarakṣita push back against this in *Madhyamakālaṃkāra*!)',
    teachingTakeaway:
      'Prāsaṅgikas break the memory proof: remembering "**I saw** blue" can be a **retrospective reconstruction** from remembering *blue*, without needing *svasaṃvedana* at *t₁*.',
    distractorAnalysis: {
      0: {
        trapName: 'Yogic-Animal Absurdity',
        whyTempting: 'Mentions hibernation.',
        refutation: 'Śāntideva’s example illustrates *unconscious* injury later inferred, the opposite of *yogipratyakṣa*.',
      },
      1: {
        trapName: 'Argument Reversal',
        whyTempting: 'Assumes the bear example supports Dignāga.',
        refutation: 'Śāntideva deploys the sleeping-bear analogy explicitly to *refute* Dignāga’s *svasaṃvedana*!',
      },
      3: {
        trapName: 'Ālaya-Vijñāna Confabulation',
        whyTempting: 'Yogācāra uses *ālayavijñāna*.',
        refutation: 'Prāsaṅgika Madhyamaka rejects *ālayavijñāna* and *svasaṃvedana* alike at the ultimate level (and Candrakīrti rejects them even conventionally).',
      },
    },
  },
  {
    id: 'pram-q225',
    number: 225,
    tier: 'Expert',
    subfield: 'svasamvedana-idealism',
    topic: 'Śāntarakṣita’s Madhyamakālaṃkāra Synthesis: Conventional Svasaṃvedana as Ajaḍatva',
    sourceAnchor: 'Śāntarakṣita, Madhyamakālaṃkāra 16–18 & Auto-commentary; Kamalaśīla, MAP',
    stem: 'Unlike Candrakīrti and Śāntideva, the Yogācāra–Svātantrika–Madhyamaka architect Śāntarakṣita (*Madhyamakālaṃkāra* 16–18) *defends* *svasaṃvedana* against Prāsaṅgika and Nyāya attacks—yet *also* maintains emptiness (*niḥsvabhāvatā*). How does he pull off this two-tier balancing act?',
    options: [
      'He defines *svasaṃvedana* as an eternal, uncaused *svabhāva* immune to *ekānekaviyoga*.',
      'He rejects *svasaṃvedana* conventionally and accepts it only as a Vedic *mantra*.',
      'He restricts *svasaṃvedana* exclusively to *apoha* concepts of pots.',
      'He defines *svasaṃvedana* **conventionally** (*saṃvṛti*) as *jaḍa-vyāvṛtti* ("sheer exclusion of insentience/inertness"—no reflexive agent-patient split at all!), which smoothly distinguishes mind from rocks; yet when analyzed **ultimately** (*paramārtha*) via *ekānekaviyoga*, even self-aware cognition lacks inherent unitary or plural essence (*niḥsvabhāva*).',
    ],
    correctIndex: 3,
    correctExplanation:
      '*Madhyamakālaṃkāra* 16 is legendary: "Consciousness arises as the opposite of insentient matter (*jaḍarūpād vyāvṛtta*); this very non-insentient nature is its self-awareness (*svasaṃvedana*)." By defining *svasaṃvedana* strictly negatively as *ajaḍatva* (not as a sword cutting itself!), Śāntarakṣita immunizes conventional *svasaṃvedana* from *kartṛ-karma* contradiction—while in verses 44–62 he turns *ekānekaviyoga* onto *ākāras* and consciousness itself to demonstrate ultimate emptiness!',
    teachingTakeaway:
      'Śāntarakṣita’s *Madhyamakālaṃkāra* formula: **Conventionally**, *svasaṃvedana* is simply mind’s **non-insentience** (*ajaḍatva*); **ultimately**, even it dissolves under *neither-one-nor-many*.',
    distractorAnalysis: {
      0: {
        trapName: 'Svabhāva Reification',
        whyTempting: 'Śāntarakṣita praises *svasaṃvedana* in verse 16.',
        refutation: 'As a Mādhyamika, Śāntarakṣita explicitly applies *ekānekaviyoga* to show *svasaṃvedana* lacks *paramārtha svabhāva*.',
      },
      1: {
        trapName: 'Prāsaṅgika Conflation',
        whyTempting: 'Candrakīrti *did* reject *svasaṃvedana* even conventionally.',
        refutation: 'This exact issue distinguishes Śāntarakṣita’s Yogācāra–Madhyamaka synthesis from Candrakīrti’s Prāsaṅgika stance.',
      },
      2: {
        trapName: 'Apoha-Category Error',
        whyTempting: 'Uses *vyāvṛtti* language (*jaḍavyāvṛtti*).',
        refutation: '*Svasaṃvedana* belongs to non-conceptual *pratyakṣa*, not verbal *apoha* concepts.',
      },
    },
  },
  {
    id: 'pram-q226',
    number: 226,
    tier: 'Advanced',
    subfield: 'svasamvedana-idealism',
    topic: 'Santānāntarasiddhi: Avoiding Solipsism Inside Yogācāra Idealism',
    sourceAnchor: 'Dharmakīrti, Santānāntarasiddhi (Proof of Other Mindstreams); Vinītadeva, Ṭīkā',
    stem: 'A Sautrāntika realist challenges a Yogācāra idealist (*vijñaptimātravādin*): "Sure, I can infer other minds from watching external physical bodies speak and move—but if you deny mind-independent physical bodies exist, you’re trapped in solipsism!" How does Dharmakīrti refute solipsism *within* Yogācāra in *Santānāntarasiddhi*?',
    options: [
      'He shows the Yogācāra inference has the **exact same formal *tadutpatti* structure** as the realist’s: whenever I see *my own* purposeful movement/speech *appearances* (*vijñapti*), they are preceded by *my* volition (*cetanā*); when I experience *other* bodies’ purposeful speech/action *appearances* (*vijñapti*) *without* my own volition causing them, I validly infer another volitional mindstream (*santānāntara*) as their *kāraṇa*—without needing physical matter in between!',
      'He concedes solipsism is logically true in Yogācāra and retreats to Sautrāntika.',
      'He argues other minds are perceived directly by ordinary sensory *indriyapratyakṣa*.',
      'He invokes *Īśvara* to transmit telepathic signals between isolated *ātman* substances.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In *Santānāntarasiddhi* ("Proof of Other Mindstreams"), Dharmakīrti systematically translates the Sautrāntika inference ("speech/gesture → other mind") into pure Yogācāra terms: in *vijñaptimātra*, we never directly touch an external physical larynx anyway—what we observe are *mental appearances* (*vijñapti*) of speech and purposeful action. Because *my* purposeful action-appearances always co-vary with prior volition, observing purposeful speech-appearances that *lack* my prior volition licenses a *kārya-hetu* inference to *another* mindstream (*cittasantāna*) interacting causally with mine (and Vinītadeva’s commentary underlines why this preserves Mahāyāna compassion without solipsism!).',
    teachingTakeaway:
      'In *Santānāntarasiddhi*, you don’t need a physical bridge to infer other minds: **un-willed purposeful speech-appearances** inside experience still point to **other volitional streams**.',
    distractorAnalysis: {
      1: {
        trapName: 'Solipsism Capitulation',
        whyTempting: 'Idealism is often accused of solipsism in Western philosophy.',
        refutation: 'Dharmakīrti wrote *Santānāntarasiddhi* specifically to *refute* solipsism (*ekacittavāda*).',
      },
      2: {
        trapName: 'Direct-Mind-Reading Error',
        whyTempting: 'Bodhisattvas are said to have *paracittajñāna* (*yogipratyakṣa*).',
        refutation: 'For ordinary non-yogis, *Santānāntarasiddhi* explicitly insists other minds are known via *anumāna* (*parokṣa*), not *indriyapratyakṣa*!',
      },
      3: {
        trapName: 'Theistic-Monism Error',
        whyTempting: 'Resembles Leibnizian pre-established harmony or *Īśvara*.',
        refutation: 'Dharmakīrti is an anti-theist and anti-*ātman* philosopher relying strictly on *tadutpatti* inference.',
      },
    },
  },
  {
    id: 'pram-q227',
    number: 227,
    tier: 'Expert',
    subfield: 'svasamvedana-idealism',
    topic: 'Dharmakīrti’s "Sliding Scale of Analysis" (Sautrāntika to Yogācāra)',
    sourceAnchor: 'Dharmakīrti, Pramāṇavārttika Pratyakṣa 209–399 & Pramāṇaviniścaya 1',
    stem: 'Scholars (following Tibetan doxographers and modern interpreters like Georges Dreyfus and John Dunne) note that Dharmakīrti shifts between external-object causal realism (Sautrāntika) and *vijñaptimātra* idealism (Yogācāra) *within the very same texts* (*PV Pratyakṣa*, *PVin* 1). What explains this methodological "sliding scale of analysis"?',
    options: [
      'Dharmakīrti changed his mind halfway through dictating *Pramāṇavārttika* and forgot to edit earlier verses.',
      'He adopts a **pedagogical-dialectical ascent**: he first establishes *pramāṇa* rules on shared Sautrāntika external-object assumptions (because ordinary people and Nyāya–Vaiśeṣika opponents accept external things, making *trairūpya* and *kṣaṇabhaṅga* publicly compelling), and then ascends to the higher *Yogācāra* standpoint (*svasaṃvedana*, *sahopalambhaniyama*, *ākāra-non-duality*) to resolve the deep incoherencies of external atomism!',
      'He treats Sautrāntika as ultimate truth (*paramārtha*) and Yogācāra as mere error (*bhrānti*).',
      'He reserves Sautrāntika exclusively for logic and Madhyamaka *prasaṅga* exclusively for perception.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Dharmakīrti explicitly states in *PV Pratyakṣa* (e.g., around v. 219 / v. 320ff.) that external objects are provisionally granted *as if* real (*bāhyārthābhyupagama*) for ordinary epistemic and logical discourse (*vyavahāra*), because Sautrāntika realism cleanly refutes eternalism, universals, and Vedas on opponents’ own realist turf. Yet whenever pressed on *how* atoms can look like continuous tables (*Ālambanaparīkṣā*) or how mind touches matter (*sahopalambhaniyama*), he steps up to *Yogācāra* (*vijñaptimātra*) as his deeper philosophical truth.',
    teachingTakeaway:
      'Dharmakīrti’s **sliding scale**: argue like a **Sautrāntika** to win empirical/logical debates with realists; ascend to **Yogācāra** to solve the ultimate puzzles of perception.',
    distractorAnalysis: {
      0: {
        trapName: 'Sloppy-Editing Myth',
        whyTempting: 'Explains tension via carelessness.',
        refutation: 'Dharmakīrti explicitly announces the shift of standpoint inside *PV Pratyakṣa* itself.',
      },
      2: {
        trapName: 'Hierarchy Reversal',
        whyTempting: 'Most introductory logic courses teach only Dharmakīrti’s Sautrāntika model.',
        refutation: 'Dharmakīrti clearly ranks Yogācāra *vijñaptimātra* above Sautrāntika externalism (*PV Pratyakṣa* 320ff., *PVin* 1).',
      },
      3: {
        trapName: 'Madhyamaka Misattribution',
        whyTempting: 'Śāntarakṣita later adds Madhyamaka above Yogācāra.',
        refutation: 'Dharmakīrti himself stops the ascent at Yogācāra *sākāra-vijñaptimātra*, not Madhyamaka.',
      },
    },
  },
  {
    id: 'pram-q228',
    number: 228,
    tier: 'Advanced',
    subfield: 'svasamvedana-idealism',
    topic: 'Differentiating Mānasapratyakṣa and Svasaṃvedana in Jinendrabuddhi & Dharmottara',
    sourceAnchor: 'Jinendrabuddhi, Viśālāmalavatī on PS 1.6; Dharmottara, Nyāyabinduṭīkā 1.9',
    stem: 'Both *mānasapratyakṣa* (mental perception) and *svasaṃvedana* (reflexive self-awareness) are non-sensory (*anindriyaja*), non-conceptual (*kalpanāpoḍha*) perceptions in Dignāga and Dharmakīrti. How do commentators like Dharmottara and Jinendrabuddhi keep them from collapsing into the exact same faculty?',
    options: [
      'They assign *mānasapratyakṣa* exclusively to animals and *svasaṃvedana* exclusively to Buddhas.',
      'They hold that *mānasapratyakṣa* is conceptual (*savikalpaka*) while *svasaṃvedana* is non-conceptual.',
      'They distinguish them by **object and causal role**: *svasaṃvedana* is the *simultaneous* self-luminosity of **every** mental state (grasping the cognition’s own awareness-form), whereas *mānasapratyakṣa* is a *subsequent* non-conceptual mental moment (in *NB* 1.9, immediately following an *indriyapratyakṣa* moment as its *samanantarapratyaya*) that apprehends the *immediately succeeding external object-moment* (*svaviṣayānantaraviṣayasahakāri*)—bridging raw sensory input to conceptual judgment without overlapping the sense-moment!',
      'They claim *mānasapratyakṣa* perceives external *paramāṇus* directly without any *ākāra*.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In *Nyāyabindu* 1.9 and Dharmottara’s *Ṭīkā*, *mānasapratyakṣa* is notoriously subtle: it is *not* introspection of our own mind (that’s *svasaṃvedana*!). Rather, when sense-cognition at *t₁* grasps external object-moment *O₁*, the *next* mental moment *t₂*—caused jointly by the sense-cognition (*samanantarapratyaya*) and the immediately succeeding external object-moment *O₂*—non-conceptually grasps *O₂* without depending on the eye-organ (*indriya*) directly! Meanwhile, *svasaṃvedana* accompanies *both* *t₁* and *t₂* simultaneously as their intrinsic self-awareness.',
    teachingTakeaway:
      '*Svasaṃvedana* = **inward simultaneous self-luminosity** of any mental state; *Mānasapratyakṣa* = the **post-sensory mental handoff** catching the next instant (*O₂*) before concepts fire.',
    distractorAnalysis: {
      0: {
        trapName: 'Species-Hierarchy Fiction',
        whyTempting: 'Invents a neat division.',
        refutation: 'Both occur in ordinary human cognition; only *yogipratyakṣa* is restricted to advanced meditators.',
      },
      1: {
        trapName: 'Kalpanā Violation',
        whyTempting: 'English "mental" sounds conceptual.',
        refutation: 'All four *pratyakṣas*—explicitly including *mānasapratyakṣa*—must be *kalpanāpoḍha* (non-conceptual)!',
      },
      3: {
        trapName: 'Nirākāra-Atom Trap',
        whyTempting: 'Combines two unrelated terms.',
        refutation: 'Dharmakīrti’s *pratyakṣa* operates through *ākāra / sārūpya*, never bare *nirākāra* contact with isolated atoms.',
      },
    },
  },
  {
    id: 'pram-q229',
    number: 229,
    tier: 'Expert',
    subfield: 'svasamvedana-idealism',
    topic: 'How Bhāvanā Converts Conceptual Meditation into Non-Conceptual Yogipratyakṣa',
    sourceAnchor: 'Dharmakīrti, Nyāyabindu 1.11 & PV Pratyakṣa 281–286; Dharmottara, NBṬ 1.11',
    stem: 'Dharmakīrti defines *pratyakṣa* as strictly *kalpanāpoḍha* (non-conceptual), yet says *yogipratyakṣa* arises from prolonged meditation (*bhāvanāprakarṣaparyantaja*) on truths like impermanence or the Four Noble Truths—which begin as *conceptual* teachings! How do Dharmakīrti and Dharmottara explain this leap across the *kalpanāpoḍha* barrier?',
    options: [
      'Through the analogy of intense erotic longing or grief (*kāma-śoka-bhaya*): when a *conceptual* thought is cultivated repeatedly with single-pointed intensity through three stages (*bhāvanā* culminating in *prakarṣaparyanta*), conceptual-verbal mediation drops away and the object shines forth with immediate sensory-like *vividness* (*sphuṭābhatā*), crossing over into non-conceptual direct perception—unlike delusional grief, *yogipratyakṣa* targets a *pramāṇa*-verified truth (*bhūtārtha*) so it is also *abhrānta*!',
      'By dropping *kalpanāpoḍha* from the definition of *yogipratyakṣa* in *Nyāyabindu* 1.11.',
      'By claiming yogis hear an eternal physical voice chanting the Four Truths in *ākāśa*.',
      'By asserting *yogipratyakṣa* is actually a disguised *svabhāva-hetu* inference.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In *PV Pratyakṣa* 281–286 and *NBṬ* 1.11, Dharmakīrti and Dharmottara trace *yogipratyakṣa* across three developmental thresholds: (1) *sphuṭābha-prārambha* (clarity just dawning, still conceptual), (2) *asphuṭābha-vikṣepa* / partial vividness as if veiled by mica (*abhraka*), and (3) *prakarṣaparyanta* ("culmination of cultivation"), where all *vikalpa* labels evaporate and reality appears *like a gooseberry in the palm of one’s hand* (*karāmalakavat*). What separates *yogipratyakṣa* from an obsessive lover’s hallucination (*kāmādyupaplava*, which is *also* vivid and non-conceptual!) is *abhrānta*: yogic cultivation starts from *anumāna*-verified truth (*bhūtārtha*), not delusion.',
    teachingTakeaway:
      'Just as obsessive grief can turn a thought into a vivid apparition, **meditative cultivation (*bhāvanā*)** turns *reason-verified* truth into **direct, label-free *sphuṭābhatā* vision**.',
    distractorAnalysis: {
      1: {
        trapName: 'Definition Abandonment',
        whyTempting: 'Seems like an easy fix for the concept-to-perception puzzle.',
        refutation: '*NB* 1.4–11 insists *all four* *pratyakṣas*—especially *yogipratyakṣa*—are strictly *kalpanāpoḍha* and *abhrānta*.',
      },
      2: {
        trapName: 'Mīmāṃsā-Ākāśa Trap',
        whyTempting: 'Invokes Vedic sound.',
        refutation: 'Yogic perception is direct intuitive insight, not auditory reception of eternal sounds.',
      },
      3: {
        trapName: 'Anumāna Collapse',
        whyTempting: 'Yogic meditation *starts* from *śruta* and *anumāna*.',
        refutation: 'Its *culmination* (*yogipratyakṣa*) transcends inferential mediation into direct *pratyakṣa*.',
      },
    },
  },
  {
    id: 'pram-q230',
    number: 230,
    tier: 'Intermediate',
    subfield: 'svasamvedana-idealism',
    topic: 'Epistemic Limits of Svasaṃvedana on Conceptual Emotions',
    sourceAnchor: 'Dignāga, Pramāṇasamuccaya 1.6ab & 1.7ab; Dharmakīrti, PV Pratyakṣa 249–253',
    stem: 'Dignāga states that even conceptual thoughts (*kalpanā*) and emotions like desire or anger are *pratyakṣa* with respect to *svasaṃvedana* ("self-awareness"). Why does this NOT mean "If I feel righteous anger at you, my anger proves you actually wronged me"?',
    options: [
      'Because anger is never cognized by *svasaṃvedana* at all—only joy is.',
      'Because *svasaṃvedana* is an *anumāna* that always yields false conclusions.',
      'Because Dignāga excludes emotions from *citta* and *caitta* in *PS* 1.',
      'Because *svasaṃvedana* non-conceptually validates *only* the **internal occurrence and felt quality** of the mental episode itself ("anger is arising right now"), **not** the external truth or conceptual judgment ("you insulted me") embedded inside that emotion!',
    ],
    correctIndex: 3,
    correctExplanation:
      'In *PS* 1.7ab (*kalpanāpi svasaṃvittāv iṣṭā nārthe vikalpanāt*), Dignāga draws a crystal-clear boundary: conceptual cognition and affective states (*rāga, dveṣa, sukha, duḥkha*) are **non-pratyakṣa** regarding the *external* story they project ("This person is wicked!"), because that projection is mediated by *vikalpa* (*kalpanā*). Yet **inwardly**, as immediate felt mental events (*svasaṃvitti*), you do not *infer* that you are feeling angry—you immediately and non-conceptually experience the anger itself!',
    teachingTakeaway:
      '*Svasaṃvedana* guarantees "**I am undeniably experiencing anger**," never "**My anger’s story about the world is accurate**."',
    distractorAnalysis: {
      0: {
        trapName: 'Hedonic Restriction Error',
        whyTempting: 'Restricts self-awareness to positive states.',
        refutation: 'PS 1.6 explicitly lists *rāga* (desire), *dveṣa* (aversion/anger), *moha*, *sukha*, and *duḥkha* as *svasaṃvedana*.',
      },
      1: {
        trapName: 'Pramāṇa Misclassification',
        whyTempting: 'Distrusts emotions.',
        refutation: '*Svasaṃvedana* is one of the four *pratyakṣas*, not an *anumāna*.',
      },
      2: {
        trapName: 'Abhidharma Exclusion Myth',
        whyTempting: 'Mentions *citta/caitta*.',
        refutation: 'Dignāga explicitly extends *svasaṃvedana* across *all* *cittas* and *caittas* (mental factors).',
      },
    },
  },
  {
    id: 'pram-q231',
    number: 231,
    tier: 'Expert',
    subfield: 'apoha-semantics',
    topic: 'Jñānaśrīmitra Solving Vācaspati Miśra’s Adhyavasāya Dilemma',
    sourceAnchor: 'Vācaspati Miśra, NVTT; Jñānaśrīmitra, Apohaprakaraṇa; Ratnakīrti, Apohasiddhi',
    stem: 'Vācaspati Miśra springs an acute trap on Buddhist *apoha* semantics: "You say words convey an internal mental image (*ākāra*) which is *superimposed* (*adhyavasāya*) onto an external particular (*svalakṣaṇa*). But to superimpose *A* (mental image) onto *B* (external particular)—like mistaking mother-of-pearl for silver—you must *already perceive* *B*! Since conceptual thought *never* perceives *svalakṣaṇas*, *adhyavasāya* is impossible!" How does Jñānaśrīmitra dissolve Vācaspati’s dilemma?',
    options: [
      'He concedes conceptual thought directly perceives *svalakṣaṇas* via *indriyapratyakṣa*.',
      'He redefines *adhyavasāya* not as a deliberate cognitive comparison between two perceived items (*A* and *B*), but as **pragmatic non-discrimination (*bhedāgraha*) and action-readiness (*pravṛtti-yogyatā*)**: triggered indirectly by past perception’s *vāsanā* trail, the concept presents a vivid image *without* flagging it as "merely internal," thereby steering bodily action reliably toward the causally matching external locus (*svalakṣaṇa*)!',
      'He abolishes *adhyavasāya* and admits words directly denote Nyāya *sāmānya* universals.',
      'He claims *adhyavasāya* occurs only during *yogipratyakṣa*, never in ordinary speech.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Vācaspati Miśra’s *adhyavasāya* objection was the sharpest Nyāya weapon against Dharmottara’s *apoha* model: if *vikalpa* is blind to *svalakṣaṇas*, how can it "project" an image onto an unseen *svalakṣaṇa*? Jñānaśrīmitra (*Apohaprakaraṇa*, echoed in Ratnakīrti’s *Apohasiddhi*) clarifies that *adhyavasāya* is **not** *A = B* judgment requiring simultaneous sight of *B*. Rather, driven by causal *vāsanā* left by prior *pratyakṣa*, conceptual awareness fails to notice the boundary between image and outer thing (*abhedagraha / bhedāgraha*) and smoothly mobilizes practical action (*pravṛtti*) toward the external *arthakriyā* region!',
    teachingTakeaway:
      'Conceptual projection (*adhyavasāya*) isn’t **comparing** inner image to outer object; it’s **acting seamlessly** on the image without noticing it’s only an inner proxy (*bhedāgraha*).',
    distractorAnalysis: {
      0: {
        trapName: 'Kalpanāpoḍha Surrender',
        whyTempting: 'Would give *vikalpa* direct contact with *svalakṣaṇa*.',
        refutation: 'Every Buddhist *pramāṇa* thinker maintains *svalakṣaṇa* is strictly off-limits to direct conceptual grasp.',
      },
      2: {
        trapName: 'Nyāya-Sāmānya Capitulation',
        whyTempting: 'States Vācaspati’s goal.',
        refutation: 'Jñānaśrīmitra defends *apoha* and *adhyavasāya* vigorously against Vācaspati.',
      },
      3: {
        trapName: 'Yogic-Misplacement Error',
        whyTempting: 'Invokes *yogipratyakṣa*.',
        refutation: '*Adhyavasāya* is the hallmark of *ordinary conceptual error/speech*, completely absent in non-conceptual *yogipratyakṣa*!',
      },
    },
  },
  {
    id: 'pram-q232',
    number: 232,
    tier: 'Advanced',
    subfield: 'apoha-semantics',
    topic: 'Dharmottara’s Āropya Model of Conceptual Referents',
    sourceAnchor: 'Dharmottara, Apohaprakaraṇa & Nyāyabinduṭīkā',
    stem: 'Between Dharmakīrti and Jñānaśrīmitra stands Dharmottara, whose influential *Apohaprakaraṇa* defines the direct referent of a word (*śabdārtha*) as an *āropya* (superimposed fictional object). Why does Dharmottara insist this *āropya* is *neither* an external real (*bāhya*) *nor* a real internal mental awareness (*jñānarūpa*)?',
    options: [
      'Because he believes *āropya* is a third eternal *asaṃskṛta* realm hovering between mind and world.',
      'Because he denies that internal awareness (*svasaṃvedana*) exists.',
      'Because as a *content* of conceptual illusion (*bhrānta*), the imagined "universal cow" appears **as if external** (so it isn’t experienced as "just my subjective mind"), yet is **empirically non-existent outside** (unlike a real *svalakṣaṇa*): thus Dharmottara treats the word-object as a *strictly fictional externalized construct* (*āropya*), saving real mental awareness from falsely being identified with universals!',
      'Because *āropya* refers to *paramāṇu* atoms that cannot be seen.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Dharmottara’s *Apohaprakaraṇa* (surviving in Tibetan and reconstructed/cited in Sanskrit) made a pivotal move: earlier *apoha* accounts struggled over whether "cow" means *nothing* (too negative!) or *my internal mind-state* (then when I say "Bring the cow," am I asking you to bring my mind?!). Dharmottara’s *āropya* splits the **real cognitive event** (*vikalpa-vijñāna*, which *is* real as a mental moment!) from its **imagined externalized object-content** (*āropya* / *adhyavasita*, which is unreal *alīka* as an external universal, yet serves as the common public anchor for speech and action!).',
    teachingTakeaway:
      'Dharmottara’s *āropya* distinguishes the **real thought-act** from its **useful fictional target**: when you say "Bring the cow," you don’t mean "Bring my brain state"—you point via a shared *imagined proxy* (*āropya*)!',
    distractorAnalysis: {
      0: {
        trapName: 'Third-Realm Reification',
        whyTempting: 'Sounds like Frege’s "Third Realm" of senses.',
        refutation: 'For Dharmottara, *āropya* is explicitly *unreal/fictional* (*avastu / alīka*), never an eternal Platonic third realm.',
      },
      1: {
        trapName: 'Svasaṃvedana-Denial Myth',
        whyTempting: 'Contrasts *āropya* with *jñānarūpa*.',
        refutation: 'Dharmottara affirms *svasaṃvedana* of the *vikalpa-act* itself; only the *projected universal content* (*āropya*) is non-real.',
      },
      3: {
        trapName: 'Atomist Confusion',
        whyTempting: 'Atoms are also unperceived individually.',
        refutation: '*Paramāṇus* (in Sautrāntika) are real *svalakṣaṇas*, whereas *āropya* is a conceptual fiction (*samāropa*).',
      },
    },
  },
  {
    id: 'pram-q233',
    number: 233,
    tier: 'Expert',
    subfield: 'apoha-semantics',
    topic: 'Kumārila’s "Undifferentiated Negation" Attack vs. Śāntarakṣita’s Vyāvṛttyāśraya',
    sourceAnchor: 'Kumārila Bhaṭṭa, Ślokavārttika Apohavāda 42–80; Śāntarakṣita, TS 1040–1075',
    stem: 'In *Ślokavārttika* (*Apohavāda*), Kumārila Bhaṭṭa argues: "If *cow* means *exclusion of non-cow* and *horse* means *exclusion of non-horse*, since *mere non-existence/exclusion* (*abhāva/apoha*) is uniform and lacks internal features, how can one exclusion differ from another exclusion—and wouldn’t knowing *non-cow* already presuppose knowing *cow*?" How does Śāntarakṣita (*TS* 1040–1075) answer Kumārila?',
    options: [
      'He replies that exclusions are differentiated **not by an occult essence inside "negation" itself, but by their distinct *mental images* (*buddhyākāra*) and *causal bases of exclusion* (*vyāvṛttyāśraya*)**—the cow-image triggered by cow-efficacy vs. the horse-image triggered by horse-efficacy—and *exclusion* is an intrinsic analytic aspect of that positive *ākāra*, not a prior separate step requiring you to list all non-cows first!',
      'He concedes that "cow" and "horse" actually mean the exact same negative void.',
      'He argues Kumārila is right about *apoha* and adopts Mīmāṃsā’s *ākṛti/jāti* universal.',
      'He claims words differentiate exclusions via an eternal *sphoṭa* syllable.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Kumārila’s *Apohavāda* attack targeted Dignāga’s spare negative wording: if *apoha* = bare external *abhāva*, then "non-existent absence" has no distinguishing properties, so "exclusion of non-cow" and "exclusion of non-horse" would collapse into the same blank nothingness! Śāntarakṣita (*Tattvasaṃgraha* 1040–1075) repairs this using *buddhyākāra* (*paryudāsa*): what differentiates "cow" from "horse" is the **determinate mental reflection (*pratibimba*)** generated via distinct causal *vāsanās* from cow-like vs. horse-like particulars (*vyāvṛttyāśraya*). You don’t inventory every non-cow on earth first; the *cow-ākāra* inherently excludes everything *not* sharing its cow-efficacy.',
    teachingTakeaway:
      'Negations don’t blur into one blank void because **each word carries a distinct mental prototype (*buddhyākāra*)** anchored to distinct real-world causal powers.',
    distractorAnalysis: {
      1: {
        trapName: 'Semantic Collapse',
        whyTempting: 'Repeats Kumārila’s *reductio* as if Buddhists accepted it.',
        refutation: 'Śāntarakṣita directly refutes Kumārila’s charge that *apohas* collapse into indistinguishability.',
      },
      2: {
        trapName: 'Mīmāṃsā Surrender',
        whyTempting: 'Kumārila is a formidable opponent.',
        refutation: 'Śāntarakṣita spends nearly 350 verses in *TS* dismantling Kumārila’s realism.',
      },
      3: {
        trapName: 'Bhartṛhari-Sphoṭa Trap',
        whyTempting: '*Sphoṭa* is a famous Indian linguistic theory.',
        refutation: 'Śāntarakṣita refutes Bhartṛhari’s *sphoṭa* as fiercely as Kumārila’s *jāti*.',
      },
    },
  },
  {
    id: 'pram-q234',
    number: 234,
    tier: 'Advanced',
    subfield: 'apoha-semantics',
    topic: 'Uddyotakara’s "Sarva / Sat" (All / Existent) Paradox Against Anyāpoha',
    sourceAnchor: 'Uddyotakara, Nyāyavārttika 2.2.66; Dharmakīrti, PV Svārthānumāna; Ratnakīrti, Apohasiddhi',
    stem: 'The Nyāya logician Uddyotakara poses a clever logical paradox against *anyāpoha* ("every word means exclusion of its opposite"): "What about words like **all (*sarva*)**, **existent (*sat*)**, or **knowable (*jñeya*)**? Nothing real falls *outside* *all* or *knowable*—so there is no *non-all* or *non-knowable* to exclude!" How do Dharmakīrti and Ratnakīrti resolve this quantifier problem?',
    options: [
      'They ban words like *all*, *existent*, and *knowable* from Buddhist philosophy.',
      'They agree that *sarva* denotes an eternal real universal *sarvatva* (*all-ness*).',
      'They claim "non-all" means a secret second universe outside *ākāśa*.',
      'They reply that *apoha* operates over **conceptual/linguistic contrasts (*kalpita-bheda*)**, not merely real external counter-entities: thus *sat* ("existent") excludes **conceptual non-existents (*asat*, like sky-flowers or permanent souls)**, *jñeya* excludes the non-cognized/fictional, and *sarva* ("all") excludes **partiality/incompleteness (*asarva / eka-deśa*)** relative to a conversational domain!',
    ],
    correctIndex: 3,
    correctExplanation:
      'Uddyotakara’s *sarva* paradox assumes *anyāpoha* needs a *real external thing* sitting outside the class to be excluded. Dharmakīrti and Ratnakīrti (*Apohasiddhi*) show that conceptual exclusion (*kalpita-vyāvṛtti*) has no such requirement: even an empty or impossible concept (*asat*, "hare’s horn," or "merely *some* rather than *all*") supplies the contrastive foil! When you say *sat* ("existent"), you exclude *asat* (un-efficacious fictions); when you say *sarva* ("all"), you exclude *kiṃcit* / *asarva* ("merely partial").',
    teachingTakeaway:
      '*Apoha* doesn’t need a *real* monster outside the fence to define "all" or "existent"—**conceptual contrast** (excluding "mere part" or "fiction") works cleanly!',
    distractorAnalysis: {
      0: {
        trapName: 'Lexical-Ban Fiction',
        whyTempting: 'Sounds like a radical nominalist purge.',
        refutation: 'Buddhists constantly use *sarva* (*sarvaṃ kṣaṇikam*) and *sat* (*yat sat tat kṣaṇikam*) as central technical terms!',
      },
      1: {
        trapName: 'Realist-Universal Trap',
        whyTempting: 'Even Nyāya (*Udayana*) blocks *jñeyatva* as a *jāti* via *jātibādhakas*.',
        refutation: 'Neither Buddhists nor mature Nyāya accept *sarvatva* as a real *jāti*.',
      },
      2: {
        trapName: 'Cosmological Fabrication',
        whyTempting: 'Takes "outside *all*" spatially.',
        refutation: 'The contrast is semantic-conceptual (*kalpita*), not a spatial second universe.',
      },
    },
  },
  {
    id: 'pram-q235',
    number: 235,
    tier: 'Expert',
    subfield: 'apoha-semantics',
    topic: 'Dignāga’s Appropriation of Pratibhā (Sentence-Meaning) in PS 5',
    sourceAnchor: 'Dignāga, Pramāṇasamuccaya 5.46–50; Bhartṛhari, Vākyapadīya 2',
    stem: 'In *Pramāṇasamuccaya* Chapter 5, after dismantling word-level realism via *anyāpoha*, Dignāga addresses how an entire **sentence** (*vākya*) yields unified comprehension without Bhartṛhari’s eternal *śabdabrahman* or Mīmāṃsā’s word-concatenation realism. What concept does Dignāga adapt from Bhartṛhari while stripping out its metaphysics?',
    options: [
      'He adopts Mīmāṃsā’s eternal Vedic *apūrva* (*adṛṣṭa*) as the essence of sentence meaning.',
      'He adopts ***pratibhā*** ("intuitive flash of holistic sentence-understanding") as a **constructed, momentary conceptual cognition** (*vikalpa*) emerging from sequentially heard *apoha*-excluded words—rejecting Bhartṛhari’s claim that *pratibhā* taps an eternal *śabdabrahman*!',
      'He claims sentences are *pratyakṣa* perceptions grasped directly by the eardrum without *apoha*.',
      'He argues sentences have no meaning at all—only isolated nouns can convey information.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In PS 5.46–50 (studied closely by Masaaki Hattori and Richard Hayes), Dignāga borrows Bhartṛhari’s brilliant insight from *Vākyapadīya* Ch. 2: when you hear "Bring the white cow," you don’t merely pile up four isolated dictionary atoms—a holistic flash of practical understanding (*pratibhā* / *vākyārtha*) dawns. Yet unlike Bhartṛhari, Dignāga insists this *pratibhā* is *impermanent, conventional, and conceptual* (*kalpanā*), generated by sequential *apoha* exclusions narrowing down an actionable mental picture.',
    teachingTakeaway:
      'Dignāga **naturalizes Bhartṛhari’s *pratibhā***: holistic sentence meaning is a **momentary conceptual flash** (*vikalpa*), not a mystical eternal *śabdabrahman*.',
    distractorAnalysis: {
      0: {
        trapName: 'Mīmāṃsā Apūrva Mix-Up',
        whyTempting: 'Mīmāṃsā links Vedic sentences to *apūrva* and *bhāvanā*.',
        refutation: 'Dignāga rejects *apūrva* and adapts Bhartṛhari’s *pratibhā* instead.',
      },
      2: {
        trapName: 'Auditory-Pratyakṣa Error',
        whyTempting: 'We *hear* sentences with our ears.',
        refutation: 'The ear hears raw momentary phonemes (*pratyakṣa*); grasping *sentence meaning* (*pratibhā*) is strictly conceptual (*anumāna / vikalpa*).',
      },
      3: {
        trapName: 'Word-Atomism Error',
        whyTempting: 'PS 5 focuses heavily on single nouns like "cow."',
        refutation: 'PS 5.46–50 explicitly explains whole-sentence comprehension (*vākyārtha*) via *pratibhā*.',
      },
    },
  },
  {
    id: 'pram-q236',
    number: 236,
    tier: 'Advanced',
    subfield: 'apoha-semantics',
    topic: 'Dharmakīrti on Abstract Suffixes (-tva / -tā): Nīla vs. Nīlatva',
    sourceAnchor: 'Dharmakīrti, Pramāṇavārttika Svārthānumāna 58–67 & 143–175',
    stem: 'Realists point to ordinary grammar: we say *both* "This lotus is blue (*nīla*)" *and* "There is blueness (*nīlatva*) in this lotus"—which looks like an individual locus possessing a distinct universal property via *samavāya*! How does Dharmakīrti account for abstract suffixes like *-tva / -tā* ("-ness") purely within nominalist *apoha*?',
    options: [
      'Through **bhedābheda-vivakṣā (speaker’s pragmatic focus of exclusion)**: both "blue" (*nīla*) and "blueness" (*nīlatva*) refer indirectly to the *exact same* real momentary particular—however, "blue" signals exclusion of non-blue while *leaving room for other co-occurring properties* (like "lotus"), whereas the abstract suffix *-tva* ("blueness") signals *strictly focusing on the non-blue exclusion alone* while pragmatically **suppressing** all other attributes of that particular!',
      'By conceding that abstract nouns like *nīlatva* actually denote real Vaiśeṣika *jātis* while concrete adjectives do not.',
      'By claiming abstract nouns are strictly meaningless Sanskrit grammar mistakes (*apabhraṃśa*).',
      'By equating *nīlatva* with *svasaṃvedana* and *nīla* with *pratyakṣābhāsa*.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In *PV Svārthānumāna* (and Svavṛtti on vv. 58–67), Dharmakīrti gives a remarkably modern linguistic explanation of *-tva / -tā* abstraction without reifying Platonic Forms: a single real blue-lotus particular differs from *non-blue* things AND from *non-lotus* things. If a speaker says "blue" (*nīla*), they highlight non-blue exclusion while keeping the substrate open to other qualifiers ("blue lotus"). If they say "blueness" (*nīlatva*), the suffix instructs the listener to *ignore* other exclusions ("lotus-ness, fragrance") and isolate *only* the non-blue contrast (*vivakṣā-bheda*)!',
    teachingTakeaway:
      'Adding **"-ness"** (*-tva*) doesn’t conjure up an invisible Platonic entity—it’s simply a linguistic spotlight telling the listener, **"Focus *only* on the color-contrast here!"**',
    distractorAnalysis: {
      1: {
        trapName: 'Partial-Platonism Trap',
        whyTempting: 'Abstract nouns look most like Platonic universals.',
        refutation: 'Dharmakīrti never admits *jāti* for *-tva* nouns; he reduces the difference purely to speaker *vivakṣā* (communicative focus).',
      },
      2: {
        trapName: 'Grammatical-Purge Error',
        whyTempting: 'Sounds like harsh positivism.',
        refutation: 'Dharmakīrti explains *why* ordinary Sanskrit abstract nouns are useful and coherent without metaphysical inflation.',
      },
      3: {
        trapName: 'Epistemic-Mismatch Error',
        whyTempting: 'Mixes perception/error terms into semantics.',
        refutation: 'Both *nīla* and *nīlatva* are conceptual *apoha* designations, neither *svasaṃvedana* nor sensory *pratyakṣābhāsa*.',
      },
    },
  },
  {
    id: 'pram-q237',
    number: 237,
    tier: 'Expert',
    subfield: 'apoha-semantics',
    topic: 'Ratnakīrti’s Critique of Nyāya’s Viśiṣṭa-Pratīti (Qualified Cognition)',
    sourceAnchor: 'Ratnakīrti, Apohasiddhi (Nibandhāvalī)',
    stem: 'Nyāya insists that when we see a cow and say "cow," we have a *viśiṣṭa-pratīti* ("qualified cognition": an individual cow qualified by the real universal *gotva*). How does Ratnakīrti turn Nyāya’s own two-stage perceptual theory (*nirvikalpaka* → *savikalpaka*) against *viśiṣṭa-pratīti* in *Apohasiddhi*?',
    options: [
      'He argues Nyāya actually forbids *savikalpaka* perception altogether.',
      'He claims Nyāya defines *gotva* as a momentary *svasaṃvedana* mental image.',
      'He traps Nyāya with an internal dilemma: for Nyāya, a *viśiṣṭa-buddhi* ("*X* qualified by *Y*") presupposes *prior* independent cognition of the qualifier *Y* (*viśeṣaṇajñāna*); yet in Nyāya’s own *nirvikalpaka* (non-conceptual) perception, neither *gotva* nor *samavāya* is grasped as a distinct named qualifier—and if *gotva* is supposedly grasped independently *without* the individual first, nobody ever sees a disembodied "cow-ness" floating without a cow!',
      'He concedes *gotva* is perceived directly via *viśeṣaṇatā* contact, rejecting only *śabda*.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Ratnakīrti’s *Apohasiddhi* uses an internal *prasaṅga* against Nyāya’s own rule *viśeṣaṇajñānasāpekṣā viśiṣṭabuddhiḥ* ("qualified cognition depends on prior cognition of the qualifier"): to know "this individual (*vyakti*) is qualified by *gotva* (*jāti*)," you must already grasp *gotva* cleanly! Yet Nyāya admits *nirvikalpaka* perception does not conceptualize "universal vs. individual," and no sense organ ever apprehends pure *gotva* apart from a particular cow or grasps invisible *samavāya* glue. Thus Nyāya’s "qualified cognition" collapses, leaving *apoha*-delimited *ākāra* as the genuine cognitive reality!',
    teachingTakeaway:
      'Ratnakīrti turns Nyāya’s own rule against them: **"You can’t know X is qualified by *gotva* unless you already grasped *gotva* separately—which you never do!"**',
    distractorAnalysis: {
      0: {
        trapName: 'Nyāya Misrepresentation',
        whyTempting: 'Buddhists exclude *savikalpaka* from *pratyakṣa*, not Nyāya.',
        refutation: 'Nyāya strongly champions *savikalpaka pratyakṣa*; Ratnakīrti exploits Nyāya’s own *nirvikalpaka → savikalpaka* sequence.',
      },
      1: {
        trapName: 'School-Doctrine Swap',
        whyTempting: 'Attributes Buddhist mentalism to Nyāya.',
        refutation: 'Nyāya insists *gotva* is an objective mind-independent external universal.',
      },
      3: {
        trapName: 'Partial-Realism Error',
        whyTempting: '*Viśeṣaṇatā* is a real Nyāya *sannikarṣa* for *abhāva*.',
        refutation: 'Ratnakīrti rejects *gotva*, *samavāya*, and *viśeṣaṇatā* alike.',
      },
    },
  },
  {
    id: 'pram-q238',
    number: 238,
    tier: 'Advanced',
    subfield: 'apoha-semantics',
    topic: 'Jayanta Bhaṭṭa vs. Ratnakīrti on Negative Existentials and Denials',
    sourceAnchor: 'Jayanta Bhaṭṭa, Nyāyamañjarī; Ratnakīrti, Apohasiddhi',
    stem: 'Jayanta Bhaṭṭa (*Nyāyamañjarī*) challenges *apoha* theorists over negative statements like "This animal is **not** a cow" (*nāyaṃ gauḥ*) or "There is no pot here": "If *cow* already means *exclusion of non-cow*, then saying *not a cow* turns into a bizarre double-negation (*exclusion of exclusion of non-cow*), which should collapse back into positive *non-cow* or become nonsensical!" How does Ratnakīrti reply in *Apohasiddhi*?',
    options: [
      'He admits negative statements are impossible under *apoha* and bans *nañ* ("not") particles.',
      'He claims "not a cow" actually affirms that the animal is an eternal *ātman*.',
      'He replies that *apoha* applies only to nouns beginning with consonants.',
      'He explains that under *anyāpohaviśiṣṭo vidhiḥ*, the word "cow" presents a **positive conceptual cow-image** (delimited from non-cows), and the negative particle "not" (*nañ*) simply **denies the applicability or external presence of that positive cow-image** in the current locus (*"This is not cow-like / no cow-presence here"*), producing clean ordinary negation with zero confusing double-negation!',
    ],
    correctIndex: 3,
    correctExplanation:
      'Jayanta’s double-negation barb only wounds a *naive* "pure negation" (*nivṛttimātra*) caricature of *apoha*! Under Ratnakīrti’s mature formulation (*anyāpohaviśiṣṭo vidhiḥ*), the *primary* cognitive content summoned by "cow" is a positive cow-appearance (*vidhi/ākāra*), inherently bounded against non-cows. Therefore, "not a cow" (*na gauḥ*) negates *that determinate cow-character/referent* in the subject—not a pure abstract double-negative! Meanwhile, if the listener already sees a horse, "not a cow" simply rules out cow-superimposition.',
    teachingTakeaway:
      'Because "cow" presents a **bounded positive image**, "**not a cow**" cleanly cancels *that image’s* application here—no mind-bending double-negative math needed!',
    distractorAnalysis: {
      0: {
        trapName: 'Particle-Ban Fiction',
        whyTempting: 'Exaggerates Buddhist anti-realism.',
        refutation: 'Buddhists extensively formalize negative statements (*anupalabdhi*, *nañ* semantics) in *Apohasiddhi* and *NB* 2.',
      },
      1: {
        trapName: 'Ātman Non-Sequitur',
        whyTempting: 'Random Brahmanical term.',
        refutation: 'Completely unrelated to *Apohasiddhi*’s semantics of negation.',
      },
      2: {
        trapName: 'Phonological Absurdity',
        whyTempting: 'Playful distraction.',
        refutation: '*Apoha* is a semantic theory independent of initial phonemes.',
      },
    },
  },
  {
    id: 'pram-q239',
    number: 239,
    tier: 'Intermediate',
    subfield: 'apoha-semantics',
    topic: 'Two-Step Inferential Structure of Testimony (Śabda) in Dharmakīrti',
    sourceAnchor: 'Dharmakīrti, Pramāṇavārttika Svārthānumāna 213–218 & Parārthānumāna; Manorathanandin',
    stem: 'When a trustworthy person tells you, "There are ripe mangoes on the riverbank," Dharmakīrti denies *śabda* (verbal testimony) is an independent *pramāṇa*, reducing it to *anumāna*. Crucially, what *immediate* reality does the speaker’s utterance actually serve as a *kārya-hetu* for, before you infer the mangoes themselves?',
    options: [
      'It directly proves the mangoes exist via *svabhāva-hetu* (*tādātmya*) between Sanskrit phonemes and fruit.',
      'It first infers **the speaker’s own mental intention/belief (*vaktrabhiprāya*)** via *tadutpatti* (speech is an effect of the speaker’s thought to communicate); only *if* we additionally have reason to trust that speaker’s competence and honesty (*āptatva / avisaṃvādakatva*) can we take a *second* inferential step from the speaker’s belief to the external mangoes!',
      'It produces immediate *indriyapratyakṣa* of mangoes in the listener’s stomach.',
      'It proves the eternal *apauruṣeya* status of the speaker’s words.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In *PV Svārthānumāna* 213–218, Dharmakīrti draws an incisive distinction that protects *anumāna* from gullibility: words do *not* have a natural causal tie (*svabhāvapratibandha*) directly to external mangoes (otherwise liars couldn’t lie—every utterance of "mango" would force mangoes to exist!). Instead, an utterance is a *kārya-hetu* directly proving only the **speaker’s intention/desire to express** (*vivakṣā / abhiprāya*). Inferring *real mangoes* from the speaker’s intention requires a separate premise—that the speaker is reliable (*avisaṃvādaka*) on this matter!',
    teachingTakeaway:
      'Words directly prove **what the speaker wants to convey** (*vaktrabhiprāya*); trusting them about **the world** requires an extra check on **speaker reliability**!',
    distractorAnalysis: {
      0: {
        trapName: 'Natural-Word-Tie Error',
        whyTempting: 'Conflates *śabda* with Mīmāṃsā’s natural *autpattika* word–object bond.',
        refutation: 'Dharmakīrti insists words relate to meanings purely by human *saṃketa* (convention), never natural *tādātmya* to fruit.',
      },
      2: {
        trapName: 'Sensory-Confusion Trap',
        whyTempting: 'Uses *indriyapratyakṣa*.',
        refutation: 'Hearing words never gives direct visual/gustatory *pratyakṣa* of unseen mangoes.',
      },
      3: {
        trapName: 'Vedic Inversion',
        whyTempting: 'Cites *apauruṣeya*.',
        refutation: 'Dharmakīrti invokes speaker *abhiprāya* precisely to *refute* authorless *apauruṣeyatva*.',
      },
    },
  },
  {
    id: 'pram-q240',
    number: 240,
    tier: 'Expert',
    subfield: 'apoha-semantics',
    topic: 'Asymmetry of Vidhi and Niṣedha in Ratnakīrti’s Apohasiddhi',
    sourceAnchor: 'Ratnakīrti, Apohasiddhi (Nibandhāvalī)',
    stem: 'In *Apohasiddhi*, Ratnakīrti notes an important semantic asymmetry between affirmative and negative statements (*vidhi* vs. *niṣedha*): why does a positive statement ("This is a *śiṃśapā*") *necessarily* communicate exclusion (*anyāpoha*: "not non-*śiṃśapā*"), whereas a bare denial ("This is *not* a *śiṃśapā*") does *not* force one specific positive image (*like pine or oak*)?',
    options: [
      'Because in Ratnakīrti’s *anyāpohaviśiṣṭo vidhiḥ*, grasping a determinate **positive** identity (*śiṃśapā*) logically *delimits* it from everything outside its boundary (*arthāpattitaḥ* exclusion of non-*śiṃśapā* is built into the positive form!), whereas bare *negation* ("not a *śiṃśapā*") merely removes one candidate from the locus without specifying *which* positive substitute (oak, palm, rock, or empty air) occupies it!',
      'Because bare negation is actually *svasaṃvedana* while positive predication is *anumāna*.',
      'Because Sanskrit grammar forbids negative sentences from referring to trees.',
      'Because Ratnakīrti holds positive statements are *pratyakṣa* while negative statements are *upamāna*.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Ratnakīrti uses this asymmetry in *Apohasiddhi* to prove that exclusion (*apoha*) is neither an external thing nor a separate second step after positive grasping. Every determinate affirmation ("It is blue") carves out a figure against a ground—so excluding non-blue is *intrinsic* to knowing blue (*vidher eva vyavaccheda-nāntarīyakatvam*). By contrast, knowing "It is *not* blue" leaves the entire positive field open (red, yellow, green, transparent). This neat asymmetry explains both why positive words naturally entail *apoha* and why *niṣedha* behaves differently!',
    teachingTakeaway:
      'Naming **what something is** automatically fences out everything it isn’t; saying **what it isn’t** leaves the remaining positive landscape wide open.',
    distractorAnalysis: {
      1: {
        trapName: 'Faculty-Mismatch Error',
        whyTempting: 'Applies *svasaṃvedana* vs. *anumāna*.',
        refutation: 'Both positive and negative verbal statements operate within conceptual *apoha* semantics (*anumāna* sphere).',
      },
      2: {
        trapName: 'Grammatical Fabrication',
        whyTempting: 'Playful distractor.',
        refutation: 'Sanskrit negative compounds and particles apply freely to trees and all nouns.',
      },
      3: {
        trapName: 'Upamāna Misattribution',
        whyTempting: 'Cites *upamāna* (Nyāya analogy).',
        refutation: 'Ratnakīrti rejects *upamāna* completely; verbal statements are never sensory *pratyakṣa*.',
      },
    },
  },
  {
    id: 'pram-q241',
    number: 241,
    tier: 'Expert',
    subfield: 'late-navya-pramana',
    topic: 'Jñānaśrīmitra’s Vyāpticarcā on Grounding Induction Beyond Bhūyodarśana',
    sourceAnchor: 'Jñānaśrīmitra, Vyāpticarcā (Nibandhāvalī); Dharmakīrti, Hetubindu',
    stem: 'Nyāya logicians claim invariable concomitance (*vyāpti*, e.g., "wherever there is smoke, there is fire") is established simply by *bhūyodarśana* ("repeated observation without noticing an exception," plus *tarka*). In *Vyāpticarcā* ("Investigation of Concomitance"), why does Jñānaśrīmitra reject *bhūyodarśana* alone as epistemically powerless?',
    options: [
      'Because Jñānaśrīmitra denies that *vyāpti* exists at all, endorsing radical skepticism.',
      'Because he argues *vyāpti* is revealed solely by a Vedic *ṛṣi* during *yogipratyakṣa*.',
      'Because **observing a thousand instances without seeing a counterexample (*bhūyodarśana*) never rules out a counterexample at instance #1,001 (*vyabhicāra-śaṅkā*)**—what actually secures *vyāpti* is Dharmakīrti’s *pañcakāraṇī* (*pratyakṣa + anupalabdhi* locking in *tadutpatti*) for causal laws, and *bādhakapramāṇa* (reductio of the opposite) for *tādātmya*!',
      'Because he insists a single observation of two unrelated clouds establishes *vyāpti* universally.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In *Vyāpticarcā*, Jñānaśrīmitra addresses the exact problem David Hume later made famous in Europe: no finite stack of positive observations (*bhūyodarśana*) can turn "all observed *H*s were *S*s" into necessary "all *H*s everywhere are *S*s"! Even Nyāya’s *sāmānyalakṣaṇa-pratyāsatti* (claiming we mystically perceive "smokeness" in every smoke) begs the question by assuming real *jātis*. Jñānaśrīmitra insists necessity comes only from grasping *svabhāvapratibandha*: either via *pañcakāraṇī* causal isolation (*tadutpatti*) or *vipakṣabādhaka* modal contradiction (*tādātmya*).',
    teachingTakeaway:
      'Jñānaśrīmitra’s *Vyāpticarcā* beats Hume to the punch: **a thousand observations without *svabhāvapratibandha* still leave room for counterexample #1,001**.',
    distractorAnalysis: {
      0: {
        trapName: 'Humean-Skepticism Confusion',
        whyTempting: 'Sounds like Hume’s inductive skepticism.',
        refutation: 'Unlike Hume, Jñānaśrīmitra *does* think *vyāpti* is rigorously knowable—via *pañcakāraṇī* and *bādhakapramāṇa*, not bare *bhūyodarśana*.',
      },
      1: {
        trapName: 'Mystical-Vedic Trap',
        whyTempting: 'Replaces logic with revelation.',
        refutation: '*Vyāpticarcā* is a razor-sharp logical treatise rejecting Vedic revelation.',
      },
      3: {
        trapName: 'Hasty-Generalization Caricature',
        whyTempting: 'Some texts mention *sakṛddarśana* ("seeing once") for *tādātmya* conceptual clarity.',
        refutation: 'Unrelated clouds lack *svabhāvapratibandha*; *vyāpti* requires causal *pañcakāraṇī* or *bādhaka*, never random single coincidence.',
      },
    },
  },
  {
    id: 'pram-q242',
    number: 242,
    tier: 'Expert',
    subfield: 'late-navya-pramana',
    topic: 'Ratnakīrti’s Īśvarasādhanadūṣaṇa Against Nyāya’s Teleological Creator',
    sourceAnchor: 'Ratnakīrti, Īśvarasādhanadūṣaṇa (Nibandhāvalī); Vācaspati Miśra; Udayana, Nyāyakusumāñjali',
    stem: 'Vācaspati Miśra and Udayana defend a Nyāya cosmological-design argument for God (*Īśvara*): "The earth, mountains, and sprouts (*kṣityādi*) have an intelligent creator (*buddhimat-kartṛ-pūrvaka*), because they are effects (*kāryatvāt*), like a pot." In his masterpiece *Īśvarasādhanadūṣaṇa* ("Refutation of the Proofs of *Īśvara*"), how does Ratnakīrti dismantle this *kāryatva* inference?',
    options: [
      'He concedes *Īśvara* created the physical mountains, denying only that *Īśvara* created conscious souls.',
      'He rejects the inference as *āśrayāsiddha* on the grounds that mountains do not exist.',
      'He argues that *Īśvara* is proved by *svabhāva-hetu* rather than *kārya-hetu*.',
      'He exposes a fatal *vyabhicāra* / *viruddha* equivocation in *kāryatva* + *buddhimat*: in our only observed examples (pots, houses), the intelligent maker is an **embodied, limited, sequentially acting (*śarīrin, kramika*) agent** who shapes pre-existing clay—so *kāryatva* either fails *vyāpti* for natural organisms (grass/mountains arise without artisans, *upādhi*: *sanniveśaviśeṣa* / *anvayavyatireka* with human agency) OR proves an **embodied, impermanent, non-omniscient** maker, contradicting Nyāya’s disembodied eternal *Īśvara*!',
    ],
    correctIndex: 3,
    correctExplanation:
      'Ratnakīrti’s *Īśvarasādhanadūṣaṇa* (echoing Dharmakīrti’s *PV Pramāṇasiddhi* 10–28 and Śāntarakṣita’s *TS* Ch. 2) targets Nyāya’s flagship *kāryatva* proof (*"effect → intelligent designer"*). First, we *know* pots have human potters not merely from abstract "effect-ness," but by observing positive and negative co-variation (*anvayavyatireka*) between potters and pots—whereas we *observe* forests and grass growing from seeds/soil/rain *without* a potter! Second, every known intelligent designer acts with a *body* and *sequentially* (*kramākrama*); an eternal bodiless *Īśvara* cannot initiate creation at *t₁* rather than *t₀*.',
    teachingTakeaway:
      'Ratnakīrti’s trap for Nyāya’s Watchmaker God: **"Pots prove *embodied, finite, clay-needing* potters—either your analogy fails for wild grass, or it proves a *non-omniscient* mortal god!"**',
    distractorAnalysis: {
      0: {
        trapName: 'Deist Concession Myth',
        whyTempting: 'Sounds like a compromise.',
        refutation: 'Ratnakīrti systematically refutes *Īśvara*’s existence altogether in *Īśvarasādhanadūṣaṇa*.',
      },
      1: {
        trapName: 'Āśrayāsiddha Misdiagnosis',
        whyTempting: 'Yogācāras deny mind-independent matter.',
        refutation: 'Even granting *kṣityādi* conventionally as *pakṣa*, Ratnakīrti attacks the *vyāpti* (*upādhi/vyabhicāra*) and *viruddha* (*bodiless vs. embodied*) directly on realist logic.',
      },
      2: {
        trapName: 'Theistic Inversion',
        whyTempting: 'Uses *svabhāva-hetu*.',
        refutation: 'Ratnakīrti is refuting *Īśvara*, never proving him.',
      },
    },
  },
  {
    id: 'pram-q243',
    number: 243,
    tier: 'Expert',
    subfield: 'late-navya-pramana',
    topic: 'Ratnakīrti’s Santānāntaradūṣaṇa vs. Dharmakīrti’s Santānāntarasiddhi',
    sourceAnchor: 'Ratnakīrti, Santānāntaradūṣaṇa (Nibandhāvalī); Dharmakīrti, Santānāntarasiddhi',
    stem: 'Dharmakīrti wrote *Santānāntarasiddhi* ("Proof of Other Mindstreams") to rescue Yogācāra from solipsism. Yet four centuries later, Ratnakīrti—a devout Dharmakīrtian!—wrote *Santānāntaradūṣaṇa* ("Refutation of Other Mindstreams"). How are these two seemingly opposite treatises reconciled?',
    options: [
      'Ratnakīrti converted to Cārvāka materialism and denied all minds exist.',
      'Ratnakīrti operates at **the ultimate level of non-dual Yogācāra (*paramārtha-citrādvaita*)**, arguing that in reality free from subject–object duality (*kalpanā*), there are **no ultimate real boundaries (*bheda*) separating discrete mindstreams**—while fully preserving Dharmakīrti’s *Santānāntarasiddhi* as valid **conventional (*saṃvṛti/vyavahāra*) inference** for everyday ethics and compassion!',
      'Ratnakīrti discovered a copy of *Santānāntarasiddhi* forged by Kumārila Bhaṭṭa.',
      'Ratnakīrti proved that *only* rocks have mindstreams while humans do not.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Ratnakīrti’s *Santānāntaradūṣaṇa* is one of the boldest texts in the Vikramaśīla *Nibandhāvalī*. Far from attacking Dharmakīrti, Ratnakīrti pushes Dharmakīrti’s own non-dual *vijñaptimātra* to its ultimate *advaita* conclusion: at the conventional level (*saṃvṛti*), Dharmakīrti’s *kārya-hetu* inference of other minds is completely sound; yet *ultimately* (*paramārtha*), since non-dual awareness (*svasaṃvedana / citrādvaita*) never perceives another mindstream directly (*pratyakṣa*) and cannot logically ground real plurality (*bheda*) of *santānas* without reifying *kalpanā* boundaries, strict ultimate reality transcends the self-vs.-other-mindstreams split!',
    teachingTakeaway:
      'Dharmakīrti proves other minds **conventionally** (*vyavahāra*) to defeat solipsism; Ratnakīrti dissolves ultimate mind-boundaries (*paramārtha*) into **non-dual awareness** (*advaita*).',
    distractorAnalysis: {
      0: {
        trapName: 'Cārvāka Misattribution',
        whyTempting: 'Notice the word "Refutation" in the title.',
        refutation: 'Ratnakīrti is a *Yogācāra idealist*, the polar opposite of a Cārvāka materialist.',
      },
      2: {
        trapName: 'Forgery Fiction',
        whyTempting: 'Invents textual drama.',
        refutation: 'Dharmakīrti’s *Santānāntarasiddhi* is universally accepted as genuine; Ratnakīrti shifts the *satya* (level of truth), not textual authenticity.',
      },
      3: {
        trapName: 'Panpsychist Absurdity',
        whyTempting: 'Playful inversion.',
        refutation: 'Rocks are *jaḍa* (insentient appearances), not separate mindstreams.',
      },
    },
  },
  {
    id: 'pram-q244',
    number: 244,
    tier: 'Advanced',
    subfield: 'late-navya-pramana',
    topic: 'Ratnakīrti’s Sarvajñasiddhi Against Kumārila’s Ceiling on Knowledge',
    sourceAnchor: 'Ratnakīrti, Sarvajñasiddhi (Nibandhāvalī); Śāntarakṣita, TS Ch. 26; Kumārila, Ślokavārttika',
    stem: 'Kumārila Bhaṭṭa mocked the Buddhist claim that the Buddha achieved omniscience (*sarvajñatva*), arguing that biological faculties have fixed limits: "Even if you practice jumping every day for a century, you will never leap across the ocean; likewise, human cognition cannot expand to omniscience!" How does Ratnakīrti refute Kumārila’s jumping analogy in *Sarvajñasiddhi*?',
    options: [
      'He distinguishes **material-physical capacities (*śarīradharma*, like jumping)**—which hit hard bodily limits of fatigue, gravity, and muscle—from **mental qualities (*cetoguṇa*, like compassion and wisdom)** rooted in a non-material *cittasantāna*: unlike jumping (where each jump starts over without accumulating), mental cultivation (*abhyāsa*) accumulates *vāsanā*-momentum across moments and removes adventitious obscurations (*āvaraṇa*)—just as repeatedly refining gold removes *all* dross until 100% purity is reached!',
      'He claims a yogi actually *can* jump across the ocean in one leap via *pramāṇasaṃplava*.',
      'He concedes the Buddha is not omniscient (*sarvajña*) and knows only the Four Noble Truths.',
      'He argues omniscience is conferred externally by *Īśvara* upon death.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Continuing a debate launched by Dharmakīrti (*PV Pramāṇasiddhi*) and Śāntarakṣita (*TS* Ch. 26 *Atīndriyārthadarśīparīkṣā*), Ratnakīrti’s *Sarvajñasiddhi* exposes the flaw in Kumārila’s jumping analogy: jumping relies on fluctuating physical elements (*upādāna* of body/effort) that cannot store prior leaps cumulatively and face mechanical limits. By contrast, ignorance (*avidyā*) is merely an *adventitious error* (*āgantuka-mala*) contradicted by *pramāṇa*, while insight into *nairātmya* and *pratītyasamutpāda* has a homogenous mental *upādāna* (*cittasantāna*) capable of steady cumulative refinement (*uttarottaraviśeṣa*)—like heating gold or boiling water—until all obscurations vanish!',
    teachingTakeaway:
      'Mental wisdom (*cetoguṇa*) isn’t like **long-jumping** (resetting each try against gravity); it’s like **refining gold**—each pass strips away finite dross until **total clarity** (*sarvajñatā*).',
    distractorAnalysis: {
      1: {
        trapName: 'Literalist Counter-Claim',
        whyTempting: 'Classic *siddhi* miracle lore.',
        refutation: 'Ratnakīrti’s philosophical argument *grants* physical limits on jumping specifically to contrast *śarīradharma* with *cetoguṇa*.',
      },
      2: {
        trapName: 'Dharmakīrtian Split Error',
        whyTempting: 'Dharmakīrti in *PV Pramāṇasiddhi* v. 31–33 emphasizes *upayukta-sarvajña* ("knowing all that matters for liberation") against *īśvara*-style omniscience.',
        refutation: 'In *Sarvajñasiddhi*, Ratnakīrti explicitly defends *full* Buddhist omniscience (*sarvajñatva*—both *dharmajña* and *sarvākārajñatā*) against Kumārila!',
      },
      3: {
        trapName: 'Theistic-Grace Error',
        whyTempting: 'Nyāya links liberation/knowledge to *Īśvara*.',
        refutation: 'Ratnakīrti forcefully refutes *Īśvara* and grounds Buddhahood in self-cultivated *abhyāsa*.',
      },
    },
  },
  {
    id: 'pram-q245',
    number: 245,
    tier: 'Expert',
    subfield: 'late-navya-pramana',
    topic: 'Jñānaśrīmitra’s Yoginirṇayaprakaraṇa on Non-Conceptual Yogic Clarity',
    sourceAnchor: 'Jñānaśrīmitra, Yoginirṇayaprakaraṇa (Nibandhāvalī)',
    stem: 'In *Yoginirṇayaprakaraṇa*, Jñānaśrīmitra faces a fierce realist objection against *yogipratyakṣa*: "Meditation (*bhāvanā*) repeats a *conceptual* memory or inference (*vikalpa*)—like endlessly reciting *All things are momentary*. Repeating a concept a million times can only make a *stronger concept* or a vivid *hallucination*! How could *vikalpa* ever birth *non-conceptual, non-erroneous* (*kalpanāpoḍha abhrānta*) perception?" What is Jñānaśrīmitra’s reply?',
    options: [
      'He agrees *yogipratyakṣa* remains conceptual (*savikalpaka*) forever.',
      'He argues *yogipratyakṣa* requires physical eye-contact (*indriya-sannikarṣa*) with impermanence.',
      'He claims *bhāvanā* deletes all memory and leaves the yogi comatose (*suṣupti*).',
      'He shows that **intensity of mental cultivation changes the causal mode of manifestation**: just as continuous contemplation of a loved one’s face eventually overwhelms verbal reflection and produces a vivid, *immediate non-conceptual apparition* (*sphuṭābha*), deep *bhāvanā* sheds *kalpanā*’s dim indirectness (*asphuṭatva*)—and unlike erotic delusion, because the meditated object (momentariness / *nairātmya*) was *already verified by pramāṇa* (*vastubala*), the resulting direct clarity is **both** *kalpanāpoḍha* **and** *abhrānta* (veridical)!',
    ],
    correctIndex: 3,
    correctExplanation:
      '*Yoginirṇayaprakaraṇa* is Jñānaśrīmitra’s dedicated defense of Dharmakīrti’s *yogipratyakṣa* against Bhāṭṭa Mīmāṃsā and Nyāya skeptics (like Jayanta Bhaṭṭa and Vācaspati). Critics argued: "Meditation is *manas*-driven and conceptual; sensory clarity requires sense-organ proximity (*indriyasannikarṣa*)!" Jñānaśrīmitra counters that sense-proximity is only *one* contingent cause of *sphuṭābhatā* (vividness)—intensive mental *bhāvanā* is *another* genuine cause of vividness (*sphuṭābhatva-kāraṇa*), as everyday psychology proves in intense grief or fear. The *veridicality* (*abhrānta*) comes from its *pramāṇa*-established object (*satyārtha*), not from eyeballs!',
    teachingTakeaway:
      'In *Yoginirṇayaprakaraṇa*, **vividness** comes from *intense meditative focus* (shedding dim labels), while **truthfulness** comes from *prior inferential verification* (*bhūtārtha*).',
    distractorAnalysis: {
      0: {
        trapName: 'Savikalpaka Concession',
        whyTempting: 'Sounds plausible for meditative contemplation.',
        refutation: 'Jñānaśrīmitra strictly defends *yogipratyakṣa* as *kalpanāpoḍha* (non-conceptual).',
      },
      1: {
        trapName: 'Nyāya-Sannikarṣa Trap',
        whyTempting: 'Nyāya ties perceptual clarity to sense-object contact.',
        refutation: 'Jñānaśrīmitra explicitly refutes the claim that only *indriya-sannikarṣa* can generate *sphuṭābhatā*.',
      },
      2: {
        trapName: 'Blank-Mind Caricature',
        whyTempting: 'Confuses yogic insight with dreamless sleep (*suṣupti*) or *nirodha-samāpatti*.',
        refutation: '*Yogipratyakṣa* is maximally lucid *sphuṭābha* cognition of reality, not unconscious coma.',
      },
    },
  },
  {
    id: 'pram-q246',
    number: 246,
    tier: 'Expert',
    subfield: 'late-navya-pramana',
    topic: 'Prajñākaragupta vs. Dharmottara on Pramāṇa: Sākṣātkāra vs. Prāpaṇaśakti',
    sourceAnchor: 'Dharmottara, Nyāyabinduṭīkā 1.1; Prajñākaragupta, Pramāṇavārttikālaṃkāra',
    stem: 'Dharmakīrti’s two towering commentators—**Dharmottara** (Kashmir, 8th–9th c.) and **Prajñākaragupta** (8th–9th c., *Pramāṇavārttikālaṃkāra*)—split over how to interpret *avisaṃvādaka* ("non-deceptive") as the defining mark of *pramāṇa*. How does their emphasis diverge?',
    options: [
      'Dharmottara rejects *pratyakṣa* completely, while Prajñākaragupta rejects *anumāna*.',
      'Dharmottara says *pramāṇa* applies only to enlightened Buddhas, while Prajñākaragupta restricts it to animals.',
      'Dharmottara emphasizes **pragmatic external attainment (*prāpaṇaśakti / arthakriyāsthiti*)**: a cognition is *pramāṇa* insofar as it reliably guides action (*pravṛtti*) to obtain the expected real object (making *pratyakṣa* alone almost secondary until *niścaya* points to action); whereas Prajñākaragupta prioritizes **immediate non-dual realization/self-luminosity (*sākṣātkāra / svaprakāśa*)** and defends even *arthakriyā* internally within Yogācāra *citrādvaita*!',
      'Both agree that *pramāṇa* means infallible correspondence to an eternal *Īśvara*.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Comparing Dharmottara’s *Nyāyabinduṭīkā* with Prajñākaragupta’s *Alaṃkāra* reveals two classic interpretive poles of Dharmakīrti: (1) **Dharmottara** reads *NB* in a fiercely *external-pragmatist* key—cognition is *pramāṇa* because it *shows* (*pradarśaka*) and *leads* (*prāpaka*) an agent to successful causal efficacy (*prāpaṇaśakti*); (2) **Prajñākaragupta** reads *PV* in a soaring *Yogācāra soteriological-idealist* key—even *pramāṇa*’s non-deceptiveness is grounded in *direct, self-illuminating experiential realization* (*sākṣātkāra*), culminating in non-dual *citrādvaita* and the Buddha’s awakened *prajñā*!',
    teachingTakeaway:
      'Think of **Dharmottara** as the **pragmatic realist** (*"Does it get you real water?"*) and **Prajñākaragupta** as the **Yogācāra contemplative** (*"Does it shine in non-dual *sākṣātkāra*?"*).',
    distractorAnalysis: {
      0: {
        trapName: 'Pramāṇa-Splitting Myth',
        whyTempting: 'Invents a neat either/or contrast.',
        refutation: 'Both Dharmottara and Prajñākaragupta faithfully defend Dharmakīrti’s strict two-*pramāṇa* system (*pratyakṣa* + *anumāna*).',
      },
      1: {
        trapName: 'Audience Inversion',
        whyTempting: 'Absurd restriction.',
        refutation: 'Both analyze ordinary human *pramāṇa* alongside *yogipratyakṣa* / *pramāṇabhūta*.',
      },
      3: {
        trapName: 'Theistic Conflation',
        whyTempting: 'Nyāya grounds *pramāṇa* in *Īśvara*.',
        refutation: 'Both Buddhist commentators reject *Īśvara* entirely.',
      },
    },
  },
  {
    id: 'pram-q247',
    number: 247,
    tier: 'Advanced',
    subfield: 'late-navya-pramana',
    topic: 'Mokṣākaragupta’s Tarkabhāṣā on Antarvyāpti vs. Bahirvyāpti Scope',
    sourceAnchor: 'Mokṣākaragupta, Tarkabhāṣā (Parārthānumāna section); Ratnākaraśānti, Antarvyāptisamarthana',
    stem: 'In the late Vikramaśīla handbook *Tarkabhāṣā*, Mokṣākaragupta neatly summarizes the *antarvyāpti* ("internal concomitance") vs. *bahirvyāpti* ("external concomitance") debate championed by Ratnākaraśānti and Jñānaśrīmitra. When is *antarvyāpti* indispensable rather than *bahirvyāpti*?',
    options: [
      'When the thesis is **universal in scope** (such as *sattvānumāna*: *"All existents are momentary"*), leaving **no external *sapakṣa* outside the *pakṣa*** (*dharmin*) to serve as an independent *bahir-dṛṣṭānta*—forcing *vyāpti* ("existence → momentariness") to be grasped *internally within the pakṣa itself* (*antarvyāpti*), whereas ordinary everyday inferences (smoke → fire on a hill) use *bahirvyāpti* (kitchen hearth)!',
      'Whenever the debater forgets to bring a clay pot into the debate hall.',
      'Only in *anupalabdhi* inferences about unicorns and sky-flowers.',
      'Strictly in *svārthānumāna*, whereas *antarvyāpti* is illegal in *parārthānumāna*.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Dignāga’s *Hetucakra*, the *pakṣa* ("hill") is kept outside *sapakṣa* ("kitchen") so you verify *vyāpti* on an independent *external* example (*bahirvyāpti*) without begging the question. But what happens in *sarva-upasaṃhāra* (all-inclusive) Buddhist proofs like *"Everything that exists is momentary"* or *"All conditioned things are empty"*? If "all existents" is the *pakṣa*, nothing *existent* remains outside it to be a *sapakṣa*! Ratnākaraśānti (*Antarvyāptisamarthana*) and Mokṣākaragupta (*Tarkabhāṣā*) resolve this cleanly: once *tādātmya* or *bādhakapramāṇa* locks in *vyāpti* conceptually inside the *dharmin* itself (*antarvyāpti*), no outside *dṛṣṭānta* is needed.',
    teachingTakeaway:
      'Use **external examples** (*bahirvyāpti*) for local hills and kitchens; use **internal concomitance** (*antarvyāpti*) when your thesis covers **all of reality**!',
    distractorAnalysis: {
      1: {
        trapName: 'Literalist Joke',
        whyTempting: 'Pots are common debate examples.',
        refutation: 'The distinction is logical-scope based (*sarva-pakṣa* vs. partial *pakṣa*), not theatrical props.',
      },
      2: {
        trapName: 'Fictional-Scope Error',
        whyTempting: '*Asat* examples arise in *vyatireka* debates.',
        refutation: '*Antarvyāpti* specifically empowers universal positive theses (*yat sat tat kṣaṇikam*), not unicorn *anupalabdhi*.',
      },
      3: {
        trapName: 'Parārtha-Ban Myth',
        whyTempting: '*Parārthānumāna* classically cites a *dṛṣṭānta*.',
        refutation: '*Tarkabhāṣā* presents *antarvyāpti* specifically within its *Parārthānumāna* (debate) chapter!',
      },
    },
  },
  {
    id: 'pram-q248',
    number: 248,
    tier: 'Expert',
    subfield: 'late-navya-pramana',
    topic: 'Śāntarakṣita’s Tattvasaṃgraha Ch. 23 & Madhyamakālaṃkāra "Escalator of Views"',
    sourceAnchor: 'Śāntarakṣita, Tattvasaṃgraha Ch. 23 (Bahirarthaparīkṣā) & Madhyamakālaṃkāra 63–97; Kamalaśīla, TSP',
    stem: 'In *Tattvasaṃgraha* Ch. 23 (*Bahirarthaparīkṣā*) and *Madhyamakālaṃkāra*, how do Śāntarakṣita and Kamalaśīla arrange Sautrāntika *pramāṇa*, Yogācāra *vijñaptimātra*, and Madhyamaka *śūnyatā* into a coherent philosophical ascent without letting them contradict each other?',
    options: [
      'They assert that all three schools hold the exact same ultimate ontology.',
      'They deploy a **progressive dialectical ascent (*satyadvaya* ladder)**: (1) first, Sautrāntika *pramāṇa* (*kṣaṇabhaṅga, apoha*) dismantles Brahmanical eternalism, *ātman*, and universals; (2) next, Yogācāra *svasaṃvedana* and Dignāga’s *Ālambanaparīkṣā* refute external Sautrāntika atoms (*bahirartha*), establishing conventional *cittamātra* (*MA* 92); and (3) finally, Madhyamaka’s *ekānekaviyoga* deconstructs even mind-moments ultimately, landing in non-foundational *niḥsvabhāvatā*!',
      'They refute Yogācāra first, then adopt Vaibhāṣika realism as the highest ultimate truth.',
      'They declare *pramāṇa* logic useless even conventionally, embracing pure *Prāsaṅgika* silence from verse 1.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Śāntarakṣita’s famous summary verse *Madhyamakālaṃkāra* 92 (*cittamātraṃ samāruhya bāhyam arthaṃ na cintayet...*) crystallizes the great 8th-century synthesis (*Yogācāra–Svātantrika–Madhyamaka*): you do not throw away Dharmakīrti’s logic! Instead, *pramāṇa* serves as the disciplined conventional engine (*saṃvṛti*)—climbing from Sautrāntika causal realism (against Vaiśeṣika/Mīmāṃsā), through Yogācāra *sākāra-vijñaptimātra* (against external atoms), and finally releasing even consciousness’s *svabhāva* via *ekānekaviyoga* into Madhyamaka emptiness (*paramārtha*).',
    teachingTakeaway:
      'Śāntarakṣita’s **three-step escalator**: **Sautrāntika** refutes eternal souls/gods → **Yogācāra** refutes outer matter → **Madhyamaka** empties even mind’s intrinsic essence.',
    distractorAnalysis: {
      0: {
        trapName: 'Syncretic Flattening',
        whyTempting: 'Sounds ecumenical.',
        refutation: 'Śāntarakṣita explicitly refutes Sautrāntika external atoms in *TS* Ch. 23 and Yogācāra ultimate *svabhāva* in *MA*.',
      },
      2: {
        trapName: 'Doxographical Inversion',
        whyTempting: 'Reverses the traditional Indian-Tibetan four-school ranking.',
        refutation: 'Vaibhāṣika is the *lowest* realist rung in the ascent, never the highest ultimate truth.',
      },
      3: {
        trapName: 'Anti-Rationalist Trap',
        whyTempting: 'Mistakes Śāntarakṣita for a hard Prāsaṅgika.',
        refutation: 'As a *Svātantrika* logician, Śāntarakṣita uses formal *svatantrānumāna* (*ekānekaviyoga*) extensively!',
      },
    },
  },
  {
    id: 'pram-q249',
    number: 249,
    tier: 'Expert',
    subfield: 'late-navya-pramana',
    topic: 'Candrakīrti’s Prasannapadā Ch. 1 Critique of Dignāga’s Pramāṇa Program',
    sourceAnchor: 'Candrakīrti, Prasannapadā Ch. 1 (esp. commentary on MMK 1.1)',
    stem: 'In Chapter 1 of *Prasannapadā*, the Prāsaṅgika master Candrakīrti launches a sharp critique against Dignāga’s *Pramāṇa* revolution—objecting specifically to Dignāga’s *pramāṇavyavasthā* (two strict *pramāṇas* for two strict object-domains) and *svalakṣaṇa*. Why does Candrakīrti reject Dignāga’s epistemological overhaul even at the conventional level?',
    options: [
      'Because Candrakīrti secretly defends Nyāya’s eternal *Īśvara* and *ātman*.',
      'Because Candrakīrti claims *yogipratyakṣa* proves external *paramāṇu* atoms are permanent.',
      'Because Candrakīrti argues that redefining *pratyakṣa* as purely *kalpanāpoḍha* and positing ultimate, causally self-defined *svalakṣaṇas* violates **ordinary worldly convention (*lokavyavahāra*)** *while secretly smuggling in intrinsic essence (*svabhāva*) under a new name*: in everyday life, people rightly say "I *see* a pot" (treating *pot* as perceptible, closer to *loka-pramāṇasaṃplava*), and Madhyamaka needs no foundationalist *svabhāva*-epistemology!',
      'Because Candrakīrti thinks Dignāga admitted *too many* (six) *pramāṇas* instead of two.',
    ],
    correctIndex: 2,
    correctExplanation:
      '*Prasannapadā* Ch. 1 (the famous *Tarkajvālā* / Dignāga excursus) is a landmark intra-Buddhist clash: Candrakīrti accuses Dignāga of undermining both *loka* (ordinary speech) and *śūnyatā*! First, if *svalakṣaṇa* is defined by its own intrinsic self-mark (*svalakṣaṇa* = *svabhāva*!), it falls prey to Nāgārjuna’s *svabhāva*-critique; second, claiming nobody ever "perceives a pot" (only ineffable momentary color-patches) breaks with everyday convention (*lokasaṃvṛti*) without achieving ultimate truth. Ironically, Candrakīrti ends up endorsing a pragmatic worldly four-*pramāṇa* usage (*pratyakṣa, anumāna, upamāna, āgama*) *strictly without metaphysical foundations*!',
    teachingTakeaway:
      'Candrakīrti’s Prāsaṅgika jab at Dignāga: **"In trying to purify perception from words, you invented an un-worldly *svabhāva* (*svalakṣaṇa*)—just trust ordinary worldly *seeing a pot* without foundations!"**',
    distractorAnalysis: {
      0: {
        trapName: 'Orthodox-Theist Misattribution',
        whyTempting: 'Candrakīrti adopts four *loka-pramāṇas* reminiscent of Nyāya’s list.',
        refutation: 'Candrakīrti adopts them purely as *unexamined worldly convention*, fiercely rejecting Nyāya’s *Īśvara*, *ātman*, and *pramāṇa*-realism.',
      },
      1: {
        trapName: 'Atomist-Eternality Fabrication',
        whyTempting: 'Mixes Vaibhāṣika and Yogic terms.',
        refutation: 'Candrakīrti rejects *all* inherent *svabhāva*, including eternal atoms.',
      },
      3: {
        trapName: 'Count Inversion',
        whyTempting: 'Mīmāṃsā has six *pramāṇas*.',
        refutation: 'Dignāga famously reduced *pramāṇas* to *two*; it is Candrakīrti who playfully retains Nyāya’s four as mere worldly speech!',
      },
    },
  },
  {
    id: 'pram-q250',
    number: 250,
    tier: 'Expert',
    subfield: 'late-navya-pramana',
    topic: 'The Nibandhāvalī Triad: How Kṣaṇabhaṅga, Apoha, and Citrādvaita Lock Together',
    sourceAnchor: 'Jñānaśrīmitra, Nibandhāvalī; Ratnakīrti, Nibandhāvalī (Kṣaṇabhaṅga, Apoha, Citrādvaita)',
    stem: 'Looking across the complete *Nibandhāvalī* of Jñānaśrīmitra and Ratnakīrti (11th c. Vikramaśīla), how do their three flagship doctrines—**momentariness (*kṣaṇabhaṅga*)**, **exclusion semantics (*apoha*)**, and **variegated aspect-idealism (*sākāra-citrādvaita*)**—form one tightly interlocked anti-realist system?',
    options: [
      'They are three unrelated essays written for rival sects that contradict one another.',
      'Only *apoha* is Buddhist, while *kṣaṇabhaṅga* and *citrādvaita* belong to Nyāya–Vaiśeṣika.',
      '*Citrādvaita* proves external physical atoms exist permanently, while *apoha* proves *ātman* is real.',
      '***Kṣaṇabhaṅga* (*sattvānumāna*)** strips reality of all enduring substances, wholes, and eternal *jātis*, leaving only fleeting, unique causal flashes; ***Apoha*** (*anyāpohaviśiṣṭo vidhiḥ*) explains how language and thought still categorize those radically unique flashes via *exclusion-delimited mental images* (*buddhyākāra*) without reifying universals; and ***Sākāra-citrādvaita*** grounds those vivid images inside non-dual reflexive awareness (*svasaṃvedana*), eliminating mind-independent matter and eternal selves alike!',
    ],
    correctIndex: 3,
    correctExplanation:
      'The *Nibandhāvalī* of Jñānaśrīmitra and Ratnakīrti represents the pinnacle of classical Indian Buddhist epistemology: (1) *Kṣaṇabhaṅga* establishes an ontology of pure radical flux (*arthakriyā* = momentariness), leaving *zero* enduring things to share real universals; (2) *Apoha* solves the resulting semantic crisis ("how do words generalize across incomparable moments?") via *buddhyākāra* + *anyāpoha* + *adhyavasāya*; and (3) *Sākārasiddhi / Citrādvaita* completes the circle by showing that both sensory vividness (*pratyakṣa*) and conceptual *ākāras* reside coherently within luminous non-dual consciousness (*svasaṃvedana*), defeating Nyāya–Mīmāṃsā realism on every front.',
    teachingTakeaway:
      'Vikramaśīla’s grand synthesis: **Momentariness** dissolves static things → **Apoha** explains general thought without universals → **Sākāra-citrādvaita** unites appearance and awareness in non-dual luminosity.',
    distractorAnalysis: {
      0: {
        trapName: 'Fragmentation Myth',
        whyTempting: 'The *Nibandhāvalī* consists of separate topical monographs (*prakaraṇas*).',
        refutation: 'Each *prakaraṇa* cross-references the others as interlocking pillars of one unified Yogācāra–Pramāṇa worldview.',
      },
      1: {
        trapName: 'School-Attribution Inversion',
        whyTempting: 'Nyāya and Vikramaśīla debated these constantly.',
        refutation: 'Nyāya–Vaiśeṣika fiercely *opposed* *kṣaṇabhaṅga*, *apoha*, and *citrādvaita* alike.',
      },
      2: {
        trapName: 'Doctrine Inversion',
        whyTempting: 'Scrambles key technical terms.',
        refutation: '*Citrādvaita* denies external matter, and *apoha* denies real universals and eternal *ātman*.',
      },
    },
  },
];