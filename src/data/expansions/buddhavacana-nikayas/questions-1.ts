import type { ExamQuestion } from '../../../types/philosophy.ts';

export const questionsPart1: ExamQuestion[] = [
  {
    id: 'bn-q051',
    number: 51,
    tier: 'Basic',
    subfield: 'buddhavacana-mahapadesa',
    topic: 'Gotamī Sutta Pragmatic Test',
    sourceAnchor: 'AN 8.53 (Gotamī Sutta)',
    stem: 'In the Gotamī Sutta (AN 8.53), what criterion does the Buddha give Mahāpajāpatī Gotamī for recognizing genuine Dhamma and Vinaya without relying on external guesswork?',
    options: [
      'Whatever promotes dispassion, detachment, shedding of defilements, frugality, contentment, seclusion, energy, and easy supportability',
      'Whatever agrees with ancient Vedic sacrificial hymns preserved by hereditary brahmins',
      'Whatever produces miraculous supernormal powers (iddhi) such as walking on water',
      'Whatever enjoys majority endorsement from the largest urban monastery',
    ],
    correctIndex: 0,
    correctExplanation:
      'In AN 8.53, the Buddha lists eight behavioral and affective touchstones—leading to dispassion (*virāga*), detachment (*visaṃyoga*), shedding (*apacaya*), frugality (*appicchatā*), contentment (*santuṭṭhi*), seclusion (*paviveka*), energy (*vīriyārambha*), and easy supportability (*subharatā*)—stating unequivocally: "Hold this as Dhamma, this as Vinaya, this as the Teacher’s instruction (*satthusāsana*)."',
    teachingTakeaway:
      'AN 8.53 pairs doctrinal Sutta-Vinaya checking (DN 16) with an ethical-soteriological test: authentic Dhamma measurably cools greed and ego.',
    distractorAnalysis: {
      1: {
        trapName: 'Brahmanical Continuity Error',
        whyTempting: 'Early Buddhism borrows and redefines Vedic terms.',
        refutation: 'AN 8.53 never validates doctrines by conformity with Vedic sacrificial hymns.',
      },
      2: {
        trapName: 'Psychic-Power Distractor',
        whyTempting: 'Psychic powers (*iddhi*) appear in the Nikāyas.',
        refutation: 'DN 11 (*Kevaṭṭa Sutta*) explicitly ranks psychic miracles below the miracle of instruction (*anusāsanī-pāṭihāriya*).',
      },
      3: {
        trapName: 'Institutional Majoritarianism',
        whyTempting: 'Sounds democratic and communal.',
        refutation: 'AN 8.53 appeals to psychological transformation toward dispassion, not headcount.',
      },
    },
  },
  {
    id: 'bn-q052',
    number: 52,
    tier: 'Intermediate',
    subfield: 'buddhavacana-mahapadesa',
    topic: 'Five Bases of Conviction vs. Knowledge (Caṅkī Sutta)',
    sourceAnchor: 'MN 95 (Caṅkī Sutta)',
    stem: 'In the Caṅkī Sutta (MN 95), why does the Buddha warn the young brahmin Kāpaṭhika against claiming "Only this is true, everything else is worthless" based solely on faith, approval, oral tradition, reasoned reflection, or reflective acceptance of a view?',
    options: [
      'Because all five grounds are "two-edged" (dvevācā): something thoroughly believed or reasoned out may turn out to be either true or hollow/false',
      'Because oral tradition and reasoned reflection are always false in 100% of cases',
      'Because only hereditary brahmin priests possess innate truth-preserving intuition',
      'Because truth can never be known directly by human beings in this life',
    ],
    correctIndex: 0,
    correctExplanation:
      'In MN 95, the Buddha evaluates five common epistemic grounds—faith (*saddhā*), personal liking (*ruci*), oral report (*anussava*), reasoned deliberation (*ākāraparivitakka*), and thoughtful acquiescence (*diṭṭhinijjhānakkhanti*)—showing each can turn out either *tuccha* (empty/false) or *sacca* (true). To safeguard truth (*saccānurakkhaṇa*), one should say "This is my faith/tradition" rather than absolutizing it before direct personal verification (*saccānubodha*).',
    teachingTakeaway:
      'Honesty about epistemic limits (*"this is my conviction"*) guards truth without dogmatism until direct realization verifies it.',
    distractorAnalysis: {
      1: {
        trapName: 'Blanket Anti-Rationalism',
        whyTempting: 'Mistakes epistemological fallibilism for total skepticism.',
        refutation: 'The Buddha says those five grounds have a *twofold* outcome (*dvedhā vipāko*)—sometimes true, sometimes false—not always false.',
      },
      2: {
        trapName: 'Vedic Birth-Privilege',
        whyTempting: 'Kāpaṭhika himself initially defends unbroken brahmanical transmission.',
        refutation: 'The Buddha dismantles Kāpaṭhika’s claim with the simile of a line of blind men (*andhaveṇī*).',
      },
      3: {
        trapName: 'Ultimate Agnosticism Error',
        whyTempting: 'Confuses guarding truth against premature dogmatism with denying truth.',
        refutation: 'The second half of MN 95 explicitly outlines the progressive path culminating in *saccānupatti* (final arrival at truth).',
      },
    },
  },
  {
    id: 'bn-q053',
    number: 53,
    tier: 'Advanced',
    subfield: 'buddhavacana-mahapadesa',
    topic: 'Mahāpadesa vs. Vinaya Allowances',
    sourceAnchor: 'DN 16 vs. Vinaya Mahāvagga VI.40',
    stem: 'What distinguishes the Four Mahāpadesas taught in DN 16 from the Four Mahāpadesas preserved in the Vinaya Mahāvagga?',
    options: [
      'DN 16’s Mahāpadesas govern textual-doctrinal authentication of claimed Buddhavacana against Sutta and Vinaya, whereas the Vinaya Mahāvagga’s Mahāpadesas evaluate unmentioned physical requisites and practices by analogy to what is allowable or prohibited',
      'DN 16 applies solely to nuns, while the Vinaya Mahāvagga applies solely to lay donors',
      'DN 16 authorizes inventing new doctrines by majority vote, while the Vinaya prohibits all interpretation',
      'Both texts contain the exact same word-for-word rule permitting medicinal roots',
    ],
    correctIndex: 0,
    correctExplanation:
      'Although sharing the technical label *cattāro mahāpadesā*, DN 16 addresses authenticating purported discourses (*idaṃ bhagavato vacanaṃ*) via Sutta–Vinaya concordance, whereas Mahāvagga VI.40 provides four analogical rules for judging unspecified items (what isn’t prohibited and accords with the unallowable is unallowable; what accords with the allowable is allowable, etc.).',
    teachingTakeaway:
      'Same technical phrase, two distinct legal-hermeneutical functions: authenticating *word* (DN 16) vs. extending *precept-scope* (Vinaya).',
    distractorAnalysis: {
      1: {
        trapName: 'Gender/Laity Partition Fabrication',
        whyTempting: 'Vinaya texts do contain separate Bhikkhunī sections.',
        refutation: 'Both Mahāpadesa sets apply to the *bhikkhu-saṅgha* (and broader monastic community), differing by topic rather than audience.',
      },
      2: {
        trapName: 'Voting-Invention Myth',
        whyTempting: 'Saṅgha kammavācā decisions involve consensus.',
        refutation: 'DN 16 checks claims against *already established* Sutta and Vinaya, never inventing novel doctrines by vote.',
      },
      3: {
        trapName: 'Homonym Collapse',
        whyTempting: 'Identical titles deceive readers who only check concordance tables.',
        refutation: 'Their contents are wholly distinct: four personal authorities in DN 16 vs. four analogical allowance rules in Mahāvagga.',
      },
    },
  },
  {
    id: 'bn-q054',
    number: 54,
    tier: 'Expert',
    subfield: 'buddhavacana-mahapadesa',
    topic: 'Oral Pericopes & Bhāṇaka Lineages',
    sourceAnchor: 'DN 33 (Saṅgīti Sutta); MN 103 (Kinti Sutta)',
    stem: 'Why does Sāriputta open the Saṅgīti Sutta (DN 33) with a massive numerically ordered compendium of doctrinal lists right after the death of the Jain leader Nigaṇṭha Nātaputta?',
    options: [
      'To create an authoritative shared oral rehearsal (saṅgāyanā) of core teachings so the Buddhist saṅgha avoids post-founder schisms over phrasing and meaning',
      'To prove that memorizing numbers without understanding ethics confers arahantship',
      'To adopt Jain fasting rituals wholesale into the Pāli Dīgha Nikāya',
      'To restrict Dhamma transmission strictly to written palm-leaf codices locked in Rājagaha',
    ],
    correctIndex: 0,
    correctExplanation:
      'In DN 33 (paralleling *Saṅgītiparyāya* in Sarvāstivāda), noting how Nātaputta’s followers splintered into bitter doctrinal quarrels immediately after his death, Sāriputta leads the monks in reciting unified numerical lists (Ones through Tens) so all agree in harmony (*samaggā sammodamānā avivadamānā*). MN 103 similarly teaches resolving disputes over meaning (*attha*) and phrasing (*byañjana*) peacefully.',
    teachingTakeaway:
      'Early Buddhist numbered lists (*mātikās*) were anti-schism mnemonic technology, not dry scholastic pedantry.',
    distractorAnalysis: {
      1: {
        trapName: 'Rote-Liberation Error',
        whyTempting: 'Memorization held immense prestige in ancient India.',
        refutation: 'Dhp 19 explicitly contrasts reciting many texts heedlessly with living the Dhamma even from few verses.',
      },
      2: {
        trapName: 'Syncretic-Borrowing Confusion',
        whyTempting: 'Nātaputta’s community appears at the opening of DN 33.',
        refutation: 'The Jain crisis serves as a *negative cautionary contrast*, motivating Buddhist doctrinal unity.',
      },
      3: {
        trapName: 'Writing Anachronism',
        whyTempting: 'Palm-leaf manuscripts eventually preserved the Nikāyas.',
        refutation: 'DN 33 explicitly portrays communal *oral* chanting (*saṅgāyitabbaṃ*), centuries before written redaction.',
      },
    },
  },
  {
    id: 'bn-q055',
    number: 55,
    tier: 'Intermediate',
    subfield: 'four-noble-truths',
    topic: 'Meaning of Ariya in "Four Noble Truths"',
    sourceAnchor: 'SN 56.23–27',
    stem: 'In SN 56.27 (*Tatha Sutta*) and related discourses of the Sacca Saṃyutta, why are the Four Truths called *ariyasaccāni* ("truths of the Noble Ones")?',
    options: [
      'Because only hereditary members of the Kṣatriya or Brahmin social castes ("Āryans") are permitted to study them',
      'Because they are discovered and verified as actual, unerring, and invariant (tathāni, avitathāni, anaññathāni) by the Noble Ones (the awakened Buddhas and arahants)',
      'Because they represent poetic metaphors that are strictly false at the ultimate level',
      'Because they were revealed exclusively inside the Ṛgveda prior to Gotama’s birth',
    ],
    correctIndex: 1,
    correctExplanation:
      'SN 56.23–28 explain *ariyasaccāni* both through the Buddha’s realization (awakening to them makes one an *ariya*) and their objective veracity (*tathāni, avitathāni, anaññathāni* — actual, unerring, not otherwise). In early Buddhism, *ariya* is systematically ethicalized from Vedic ethnic/caste nobility into spiritual awakening.',
    teachingTakeaway:
      'In Pali usage, *ariyasaccāni* means "the Noble Ones’ realities"—truths whose discovery *makes* someone noble regardless of birth.',
    distractorAnalysis: {
      0: {
        trapName: 'Caste-Ārya Projection',
        whyTempting: 'Vedic texts used *ārya* ethnically and socially.',
        refutation: 'DN 27 and MN 98 explicitly reject hereditary caste superiority and redefine *ariya* ethically/spiritually.',
      },
      2: {
        trapName: 'Fictionalist Reduction',
        whyTempting: 'Later Mahāyāna rhetoric sometimes deconstructs conventional formulations.',
        refutation: 'SN 56.27 emphatically labels the Four Truths actual and unerring (*avitathāni*).',
      },
      3: {
        trapName: 'Vedic Origin Fabrication',
        whyTempting: 'Wait-and-see confusion over pre-Buddhist influences.',
        refutation: 'SN 56.11 explicitly calls the Four Noble Truths teachings *"unheard before"* (*pubbe ananussutesu dhammesu*).',
      },
    },
  },
  {
    id: 'bn-q056',
    number: 56,
    tier: 'Advanced',
    subfield: 'four-noble-truths',
    topic: 'Simultaneous Penetration of the Four Truths',
    sourceAnchor: 'SN 56.30 (Gavampati Sutta)',
    stem: 'In SN 56.30 (*Gavampati Sutta*), how does the elder Gavampati clarify the relationship among seeing the Four Noble Truths at the moment of awakening?',
    options: [
      'Seeing dukkha simultaneously entails seeing its origin, its cessation, and the path leading to its cessation—just as each of the other three entails seeing all four',
      'One realizes Truth 1 in a first lifetime, Truth 2 in a second, Truth 3 in a third, and Truth 4 in a fourth',
      'Only the Buddha ever sees Truths 3 and 4, while disciples can see only Truths 1 and 2',
      'Seeing Truth 3 renders Truths 1, 2, and 4 completely imaginary',
    ],
    correctIndex: 0,
    correctExplanation:
      'In SN 56.30, Gavampati declares directly from the Buddha’s mouth: *"He who sees dukkha sees also the origin of dukkha, the cessation of dukkha, and the way leading to the cessation of dukkha"* (repeated symmetrically for all four truths). Because the four truths form one diagnostic-causal nexus, genuine insight into one reveals the entire structure.',
    teachingTakeaway:
      'While taught sequentially for pedagogy, the Four Noble Truths form a single integrated insight at stream-entry and awakening.',
    distractorAnalysis: {
      1: {
        trapName: 'Four-Lifetime Segregation',
        whyTempting: 'Four stages of awakening exist (stream-enterer through arahant).',
        refutation: 'Even a stream-enterer penetrates all four truths together (*abhisamaya*), later deepened to total exhaustion of taints.',
      },
      2: {
        trapName: 'Elitist Truth-Split',
        whyTempting: 'Overstates the gap between Buddha and arahant.',
        refutation: 'Countless lay and monastic disciples attain *dhammacakkhu* and realize all four truths in the Nikāyas.',
      },
      3: {
        trapName: 'Sublation-Illusionism',
        whyTempting: 'Imports non-dual Advaita sublation metaphors.',
        refutation: 'SN 56.30 affirms simultaneous mutual implication across all four truths.',
      },
    },
  },
  {
    id: 'bn-q057',
    number: 57,
    tier: 'Basic',
    subfield: 'four-noble-truths',
    topic: 'Handful of Siṃsapā Leaves',
    sourceAnchor: 'SN 56.31 (Siṃsapā Sutta)',
    stem: 'In the Siṃsapā Sutta (SN 56.31), why does the Buddha compare what he has taught to a handful of leaves compared to the entire Siṃsapā forest?',
    options: [
      'Because he kept secret doctrines hidden inside an esoteric inner circle',
      'Because he possesses vast direct knowledge beyond what he taught, yet deliberately restricted his instruction to the Four Noble Truths since only they are connected with the goal and lead to nibbāna',
      'Because the Nikāya canon lost ninety percent of its original discourses during the First Council',
      'Because forest trees are eternal whereas human words are impermanent',
    ],
    correctIndex: 1,
    correctExplanation:
      'In SN 56.31, the Buddha explains that what he has realized directly far exceeds what he teaches—just as forest leaves outnumber a handful—yet he teaches specifically *dukkha, samudaya, nirodha,* and *magga* because they are beneficial (*atthasaṃhita*), foundational to the holy life, and lead directly to dispassion, cessation, and nibbāna.',
    teachingTakeaway:
      'Selective soteriological focus (SN 56.31) is NOT secretive hoarding (DN 16): everything necessary for full awakening is in the handful.',
    distractorAnalysis: {
      0: {
        trapName: 'Esoteric-Fist Misread',
        whyTempting: 'A handful vs. a forest sounds like withholding secret teachings.',
        refutation: 'DN 16 explicitly denies any *ācariyamuṭṭhi*; what wasn’t taught wasn’t withheld out of elitism, but omitted because it doesn’t serve liberation.',
      },
      2: {
        trapName: 'Editorial-Loss Anachronism',
        whyTempting: 'Historical canons did suffer some textual loss over centuries.',
        refutation: 'SN 56.31 compares the *Buddha’s own pedagogical selection* to a forest, not later monastic archival loss.',
      },
      3: {
        trapName: 'Nature-Mysticism Invention',
        whyTempting: 'Poetic contrast of trees and words.',
        refutation: 'All forest leaves are equally impermanent; the simile strictly measures quantity vs. soteriological relevance.',
      },
    },
  },
  {
    id: 'bn-q058',
    number: 58,
    tier: 'Intermediate',
    subfield: 'five-aggregates',
    topic: 'Conjoined Mental Aggregates (Mahāvedalla Sutta)',
    sourceAnchor: 'MN 43 (Mahāvedalla Sutta)',
    stem: 'When Mahākoṭṭhita asks in MN 43 whether feeling (vedanā), perception (saññā), and consciousness (viññāṇa) are conjoined or separate, how does Sāriputta answer?',
    options: [
      'They operate in strict one-at-a-time succession separated by measurable gaps',
      'They are conjoined (saṃsaṭṭhā), not disjoined (no visaṃsaṭṭhā); whatever one feels, one perceives, and whatever one perceives, one cognizes—so it is impossible to separate them and point out their distinct boundaries in isolation',
      'Feeling and perception belong to the body, whereas consciousness belongs to an eternal soul',
      'Only consciousness exists ultimately, while feeling and perception are grammatical errors',
    ],
    correctIndex: 1,
    correctExplanation:
      'Sāriputta tells Mahākoṭṭhita in MN 43 that *vedanā*, *saññā*, and *viññāṇa* are inextricably conjoined (*saṃsaṭṭhā*) in lived cognitive episodes: you cannot peel out a naked chunk of feeling without perception and cognizance occurring simultaneously, even though wisdom analyzes their distinct functional roles.',
    teachingTakeaway:
      'MN 43 prevents reifying the mental aggregates into separate little rooms or sequential conveyor-belt stages.',
    distractorAnalysis: {
      0: {
        trapName: 'Sequential-Stages Error',
        whyTempting: 'The fixed chanting list (*rūpa–vedanā–saññā–saṅkhārā–viññāṇa*) suggests temporal sequence.',
        refutation: 'Sāriputta explicitly denies they can be separated and itemized in isolation.',
      },
      2: {
        trapName: 'Dualist Soul Partition',
        whyTempting: 'Splits affective sensation from "higher" awareness.',
        refutation: 'All three are equally non-self mental *khandhas* arising from contact.',
      },
      3: {
        trapName: 'Eliminativist Consciousness Monism',
        whyTempting: 'Echoes later hyper-idealist distortions.',
        refutation: 'Sāriputta affirms all three equally as conjoined experiential functions.',
      },
    },
  },
  {
    id: 'bn-q059',
    number: 59,
    tier: 'Advanced',
    subfield: 'five-aggregates',
    topic: 'Vajirā’s Chariot Simile & Conventional Being',
    sourceAnchor: 'SN 5.10 (Vajirā Sutta)',
    stem: 'When Māra taunts Bhikkhunī Vajirā in SN 5.10 by asking "By whom was this being (satta) created? Where does a being originate and cease?", what reply silences him?',
    options: [
      '"A being is a permanent soul emanated directly from Brahmā’s mind"',
      '"Just as the word ‘chariot’ arises when parts are assembled, so when the aggregates exist, there is the convention ‘a being’—yet in truth only dukkha arises and only dukkha ceases"',
      '"You are right, Māra, beings are utterly non-existent even as conventional labels"',
      '"Only female monastics escape being-hood through ascetic fasting"',
    ],
    correctIndex: 1,
    correctExplanation:
      'Bhikkhunī Vajirā delivers one of the most celebrated ontological verses in the entire canon: *"Why do you assume ‘a being,’ Māra? Have you fallen into speculative view? This is merely a heap of formations (*suddhasaṅkhārapuñjo*); no being is found here. Just as for an assemblage of parts the word ‘chariot’ (*ratho*) is used, so when the aggregates exist, there is the convention ‘a being’ (*satto ti sammuti*)."*',
    teachingTakeaway:
      'Vajirā’s chariot simile (SN 5.10) is the canonical ancestor of Nāgasena’s chariot argument in the *Milindapañha* and modern mereological reductionism.',
    distractorAnalysis: {
      0: {
        trapName: 'Brahmā-Creation Trap',
        whyTempting: 'Answers Māra’s question *"kenāyaṃ pakato satto"* literally.',
        refutation: 'Vajirā explicitly exposes *"satta"* ("a being") as Māra’s own speculative trap (*diṭṭhigata*).',
      },
      2: {
        trapName: 'Eliminativist Overkill',
        whyTempting: 'Focuses only on "no being is found here."',
        refutation: 'Vajirā explicitly affirms *"satto ti sammuti"*—conventional designation is completely legitimate when parts assemble.',
      },
      3: {
        trapName: 'Ascetic Gender Invention',
        whyTempting: 'Vajirā is a bhikkhunī debating Māra (mirroring Somā in SN 5.2).',
        refutation: 'Nothing about fasting or gender-exclusive release appears in SN 5.10.',
      },
    },
  },
  {
    id: 'bn-q060',
    number: 60,
    tier: 'Expert',
    subfield: 'five-aggregates',
    topic: 'Six-Aggregate / Eleven-Mode Completeness',
    sourceAnchor: 'SN 22.59; MN 109',
    stem: 'In SN 22.59 and MN 109, why does the Buddha apply *netaṃ mama, neso ham asmi, na meso attā* across eleven specific qualifiers ("past, future, present; internal or external; gross or subtle; inferior or superior; far or near") for each aggregate?',
    options: [
      'To leave zero ontological refuge—whether past karmic identity, future glorified astral body, or subtle meditative consciousness—where a seeker could hide a secret self',
      'To prove there are literally eleven eternal universes stacked hierarchically',
      'To exempt "subtle future consciousness" from non-self as a reward for good kamma',
      'Because eleven is a sacred Vedic number required to bless a monastic boundary',
    ],
    correctIndex: 0,
    correctExplanation:
      'The elevenfold totalizing formula (*yaṃ kiñci rūpaṃ atītānāgatapaccuppannaṃ ajjhattaṃ vā bahiddhā vā oḷārikaṃ vā sukhumaṃ vā hīnaṃ vā paṇītaṃ vā yaṃ dūre santike vā*) seals every imaginable loophole: one cannot claim "gross body is non-self, *subtle* consciousness is self" or "present mind is non-self, *future purified* state is self."',
    teachingTakeaway:
      'Those eleven adjectives act as an exhaustive logical quantifier (*for all x in aggregate K*): no subtle, superior, distant, or future exception exists.',
    distractorAnalysis: {
      1: {
        trapName: 'Cosmological Literalism',
        whyTempting: 'Eleven sounds like a realm count.',
        refutation: 'The eleven items are five temporal/spatial/qualitative pairs (3 + 2 + 2 + 2 + 2 = 11) quantifying every instance of an aggregate.',
      },
      2: {
        trapName: 'Subtle-Self Loophole',
        whyTempting: 'Exactly what spiritual eternalists wish the formula allowed.',
        refutation: 'Explicitly including *sukhuma* (subtle), *paṇīta* (superior/refined), and *anāgata* (future) closes that very loophole.',
      },
      3: {
        trapName: 'Vedic Ritualism Distractor',
        whyTempting: 'Vedic texts assign mystical symbolism to numbers.',
        refutation: 'Completely foreign to SN 22.59’s rigorous analytical logic.',
      },
    },
  },
  {
    id: 'bn-q061',
    number: 61,
    tier: 'Intermediate',
    subfield: 'three-marks',
    topic: 'Upaniṣadic Thesis Refuted by Name in MN 22',
    sourceAnchor: 'MN 22 (Alagaddūpama Sutta)',
    stem: 'In the Alagaddūpama Sutta (MN 22), how does the Buddha assess the sixth view-base (*diṭṭhiṭṭhāna*): "This cosmos is this self; having passed away, I shall become permanent, stable, eternal, not subject to change"?',
    options: [
      'He accepts it as the esoteric summit of Buddhist meditation',
      'He condemns it as "a complete and utter doctrine of fools" (kevalo paripūro bāladhammo), asking how one can cling to an eternal self when neither self nor anything belonging to self is truly apprehended',
      'He classifies it as an acceptable conventional belief for householders',
      'He declares it partially true of consciousness though false of the physical body',
    ],
    correctIndex: 1,
    correctExplanation:
      'MN 22 quotes the recognizable Upaniṣadic identification *"so loko so attā, so pecca bhavissāmi nicco dhuvo sassato avipariṇāmadhammo"* verbatim as the sixth *diṭṭhiṭṭhāna* and rejects it uncompromisingly as *kevalo paripūro bāladhammo* ("a totally complete doctrine of fools"), because neither *attā* nor *attaniya* (what belongs to self) is genuinely found (*saccato thetato anupalabbhamāne*).',
    teachingTakeaway:
      'MN 22 provides decisive textual proof that early Buddhism explicitly knew and rejected Upaniṣadic *ātman–cosmos* eternalism.',
    distractorAnalysis: {
      0: {
        trapName: 'Perennialist Syncretism',
        whyTempting: 'Neo-Vedāntic writers claim the Buddha never criticized the Upaniṣadic Self.',
        refutation: 'MN 22 explicitly quotes and dismisses *"so loko so attā"* as total folly.',
      },
      2: {
        trapName: 'Lay-Relativism Error',
        whyTempting: 'Some teachings adapt gently to lay ethics.',
        refutation: 'Even for laypeople, *sakkāyadiṭṭhi* and *so loko so attā* are classified as wrong view, never endorsed.',
      },
      3: {
        trapName: 'Split-Dualism Concession',
        whyTempting: 'Tries to save eternal consciousness.',
        refutation: 'MN 22 immediately interrogates all five aggregates—including consciousness—and denies permanence to every one.',
      },
    },
  },
  {
    id: 'bn-q062',
    number: 62,
    tier: 'Basic',
    subfield: 'three-marks',
    topic: 'Inferential Link from Anicca to Dukkha',
    sourceAnchor: 'SN 22.59; SN 22.15',
    stem: 'In the standard Nikāya refrain "Yam aniccaṃ taṃ dukkhaṃ; yaṃ dukkhaṃ tad anattā," why does impermanence entail unsatisfactoriness (dukkha)?',
    options: [
      'Because anything unstable and subject to involuntary dissolution cannot provide lasting security or refuge against loss and anxiety',
      'Because anything that moves in space physically bruises human skin',
      'Because impermanence proves the universe was cursed by an angry creator',
      'Because only non-physical things can ever feel pleasant',
    ],
    correctIndex: 0,
    correctExplanation:
      'In SN 22.15 and SN 22.59, the step from *anicca* to *dukkha* is existential and diagnostic: whatever is *vipariṇāmadhamma* (of the nature to change and break up) cannot deliver stable fulfillment; clinging to shifting processes guarantees *vipariṇāma-dukkhatā* and *saṅkhāra-dukkhatā*.',
    teachingTakeaway:
      'Impermanence does not mean "nothing is ever pleasant"; it means "nothing conditioned can be leaned on permanently as an ultimate refuge."',
    distractorAnalysis: {
      1: {
        trapName: 'Physicalist Caricature',
        whyTempting: 'Reduces *dukkha* to tactile discomfort.',
        refutation: 'Misses *vipariṇāma-dukkhatā* and *saṅkhāra-dukkhatā* completely.',
      },
      2: {
        trapName: 'Theistic Fall Narrative',
        whyTempting: 'Imports Abrahamic Fall motifs.',
        refutation: 'Early Buddhism rejects cosmic creation and divine curses outright.',
      },
      3: {
        trapName: 'Anti-Somatic Dualism',
        whyTempting: 'Pits spirit against matter.',
        refutation: 'Mental phenomena (*vedanā, saññā, viññāṇa*) are equally *anicca* and *dukkha* (SN 12.61).',
      },
    },
  },
  {
    id: 'bn-q063',
    number: 63,
    tier: 'Advanced',
    subfield: 'three-marks',
    topic: 'Contemplation of Impermanence & Non-Self in AN 6.104',
    sourceAnchor: 'AN 6.102–104 (Anicca / Dukkha / Anattā Suttas)',
    stem: 'Why does AN 6.104 teach that perceiving *anattā* across all *dhammas*—grounded in perceiving *anicca* and *dukkha* across all *saṅkhārā*—produces six immediate soteriological benefits, culminating in establishing the "unconditioned" realization?',
    options: [
      'Because seeing non-self cuts ego-centered pride (*asmīti māna*) and establishes non-clinging toward the conditioned, opening direct realization of *nibbāna*',
      'Because repeating the word *anattā* six times magically grants wealth in the next life',
      'Because perceiving *anattā* stops physical aging of the body permanently',
      'Because it allows the meditator to merge their individual soul into Brahmā’s palace',
    ],
    correctIndex: 0,
    correctExplanation:
      'In the *Anattānisaṃsa* triad (AN 6.102–104), contemplating *anicca* uproots worldly longing, contemplating *dukkha* generates dread of conditioned existence, and contemplating *anattā* in all *dhammas* cuts off ego-conceit and establishes the mind on peace beyond all constructions (*nibbāna*).',
    teachingTakeaway:
      'Each of the Three Marks does distinct psychological work: *anicca* loosens attachment, *dukkha* dissolves complacency, and *anattā* uproots the ego-hub.',
    distractorAnalysis: {
      1: {
        trapName: 'Mantra-Magicalism',
        whyTempting: 'Mechanical recitation beliefs appear in popular traditions.',
        refutation: 'AN 6.102–104 stresses genuine discerning insight (*anupassanā*), not vocal magic.',
      },
      2: {
        trapName: 'Physical Immortality Myth',
        whyTempting: 'Confuses deathlessness (*amata* = nibbāna) with biological immortality.',
        refutation: 'Even the Buddha’s body aged and passed away at Kusinārā (DN 16).',
      },
      3: {
        trapName: 'Brahmaloka Confusion',
        whyTempting: 'Brahmā’s realm is the highest goal in Vedic/popular lore.',
        refutation: 'DN 11 and MN 49 treat Brahmā himself as conditioned, impermanent, and ignorant of liberation.',
      },
    },
  },
  {
    id: 'bn-q064',
    number: 64,
    tier: 'Intermediate',
    subfield: 'dependent-co-arising',
    topic: 'Canonical Definition of Nāmarūpa in SN 12.2',
    sourceAnchor: 'SN 12.2 (Vibhaṅga Sutta)',
    stem: 'In the Paṭiccasamuppāda-vibhaṅga Sutta (SN 12.2), which exact five mental factors constitute "name" (nāma) inside the link nāmarūpa?',
    options: [
      'Feeling (vedanā), perception (saññā), intention (cetanā), contact (phassa), and attention (manasikāra)',
      'Eye, ear, nose, tongue, and bodily tactile sense',
      'Ignorance, craving, clinging, becoming, and birth',
      'Consciousness, memory, soul, intellect, and cosmic breath',
    ],
    correctIndex: 0,
    correctExplanation:
      'SN 12.2 explicitly defines *nāma* as *vedanā, saññā, cetanā, phassa, manasikāra*—and *rūpa* as the four great elements plus form derived from them (*cattāro ca mahābhūtā catunnañca mahābhūtānaṃ upādāyarūpaṃ*). Note how *viññāṇa* is *excluded* from *nāma* here because *viññāṇa* stands as the preceding/mutually conditioning link!',
    teachingTakeaway:
      'In aggregate lists, *nāma* often summarizes the four mental aggregates; in SN 12.2’s *nidāna* breakdown, *viññāṇa* stands separate and *nāma* equals those five core cognitive functions.',
    distractorAnalysis: {
      1: {
        trapName: 'Sense-Base Substitution',
        whyTempting: 'Five physical senses are central in *saḷāyatana*.',
        refutation: 'The sense faculties belong to *rūpa* / *saḷāyatana* (Link 5), not *nāma* (Link 4).',
      },
      2: {
        trapName: 'Nidāna-List Mixup',
        whyTempting: 'All five are real *nidānas*.',
        refutation: 'Those are Links 1, 8, 9, 10, 11—completely distinct from SN 12.2’s internal definition of *nāma*.',
      },
      3: {
        trapName: 'Sāṅkhya-Upaniṣadic Intrusion',
        whyTempting: '*Buddhi/ahaṃkāra/prāṇa* are Indian philosophical terms.',
        refutation: 'Consciousness is the separate Link 3, and soul/cosmic breath are absent from SN 12.2.',
      },
    },
  },
  {
    id: 'bn-q065',
    number: 65,
    tier: 'Advanced',
    subfield: 'dependent-co-arising',
    topic: 'Refuting "Who?" Questions (Phagguna Sutta)',
    sourceAnchor: 'SN 12.12 (Moḷiyaphagguna Sutta)',
    stem: 'In SN 12.12, when Moḷiyaphagguna asks "Who feeds on the consciousness-nutriment?" and "Who experiences contact / who craves?", why does the Buddha call those questions improper (*na kallo pañho*)?',
    options: [
      'Because asking "Who?" smuggles in a substantial ego-subject; the proper conditional question is not "Who feels/craves?" but "With what as condition does feeling/craving arise?"',
      'Because the Buddha did not believe consciousness or craving actually exist',
      'Because only arahants are allowed to utter interrogative pronouns',
      'Because craving is performed solely by external gods rather than humans',
    ],
    correctIndex: 0,
    correctExplanation:
      'In SN 12.12, the Buddha explicitly blocks every *"Ko nu kho..."* ("Who is it that feeds / contacts / feels / craves / clings?") by stating *"I do not say ‘one feeds’ [or ‘one craves’]"*—if one asked *"For whom is there feeling?"*, that too misfires. The valid question is *"With what as condition does feeling arise?"* → *"With contact as condition."* ',
    teachingTakeaway:
      'SN 12.12 reveals the linguistic precision of *anattā*: replacing agent-questions (*Who?*) with condition-questions (*With what as condition?*).',
    distractorAnalysis: {
      1: {
        trapName: 'Phenomenal Denial Error',
        whyTempting: 'Misreads rejecting "who craves" as denying craving.',
        refutation: 'The Buddha immediately affirms feeling and craving occur dependently (*phassapaccayā vedanā; vedanāpaccayā taṇhā*).',
      },
      2: {
        trapName: 'Grammatical-Taboo Caricature',
        whyTempting: 'Sounds quirky.',
        refutation: 'It is an ontological critique of agent-reification, not a rule banning pronouns.',
      },
      3: {
        trapName: 'External-Deity Fatalism',
        whyTempting: 'Shifts agency off the self onto gods.',
        refutation: 'Equally rejected by *paṭiccasamuppāda*.',
      },
    },
  },
  {
    id: 'bn-q066',
    number: 66,
    tier: 'Expert',
    subfield: 'dependent-co-arising',
    topic: 'Rejection of Both Oneness and Plurality (SN 12.48)',
    sourceAnchor: 'SN 12.48 (Lokāyatika Sutta)',
    stem: 'In the Lokāyatika Sutta (SN 12.48), when a brahmin asks whether "everything exists" (sabbaṃ atthi), "nothing exists" (sabbaṃ natthi), "all is a unity" (sabbaṃ ekattaṃ), or "all is a plurality" (sabbaṃ puthuttaṃ), how does the Buddha answer?',
    options: [
      'He endorses "all is a unity" (*sabbaṃ ekattaṃ*) as the true mystical meaning of dependent co-arising',
      'He rejects all four—calling them extreme positions—and teaches Dhamma in the middle through the twelve links of Paṭiccasamuppāda',
      'He endorses "all is a plurality" (*sabbaṃ puthuttaṃ*) as identical to the five aggregates',
      'He accepts "nothing exists" (*sabbaṃ natthi*) as the literal sense of śūnyatā',
    ],
    correctIndex: 1,
    correctExplanation:
      'In SN 12.48, the Buddha ranks *"all is a unity"* (*sabbaṃ ekattaṃ*, the third extreme) and *"all is a plurality"* (*sabbaṃ puthuttaṃ*, the fourth extreme) right alongside *"everything exists"* and *"nothing exists"*, refusing all four and teaching *paṭiccasamuppāda* in the middle.',
    teachingTakeaway:
      'SN 12.48 is the canonical silver bullet against both New-Age "dependent arising = cosmic One-ness" and atomistic pluralism (*puthuttaṃ*).',
    distractorAnalysis: {
      0: {
        trapName: 'Monistic Interdependence Trap',
        whyTempting: 'Modern ecological readings love equating *paṭiccasamuppāda* with "All Is One."',
        refutation: 'SN 12.48 explicitly rejects *sabbaṃ ekattaṃ* as a metaphysical extreme.',
      },
      2: {
        trapName: 'Atomistic Pluralism Error',
        whyTempting: 'The five aggregates and eighteen *dhātus* look pluralistic.',
        refutation: 'Conditioned factors lack isolated self-subsistence (*puthuttaṃ*), so SN 12.48 rejects radical plurality as well.',
      },
      3: {
        trapName: 'Nihilist Emptiness Distortion',
        whyTempting: 'Confuses non-self/emptiness with non-existence.',
        refutation: 'Explicitly rejected as the second extreme (*sabbaṃ natthi*).',
      },
    },
  },
  {
    id: 'bn-q067',
    number: 67,
    tier: 'Intermediate',
    subfield: 'dependent-co-arising',
    topic: 'Rejection of Three False Causal Theories (Titthāyatana Sutta)',
    sourceAnchor: 'AN 3.61 (Titthāyatana Sutta)',
    stem: 'In AN 3.61 (*Titthāyatana Sutta*), which three non-Buddhist explanations of human pleasure and pain does the Buddha refute because each destroys moral motivation and responsibility (*akriyāvāda*)?',
    options: [
      'Past-life kammic determinism (*pubbekatahetu*), creation by a Supreme Lord (*issaranimmānahetu*), and pure causeless chance (*ahetu-appaccaya*)',
      'Dependent co-arising, the Four Noble Truths, and the Noble Eightfold Path',
      'Material form, hedonic feeling, and sensory perception',
      'Monastic discipline, meditative calm, and analytical wisdom',
    ],
    correctIndex: 0,
    correctExplanation:
      'AN 3.61 demonstrates that if everything a person experiences is caused *exclusively* by (1) past deeds (*pubbekatahetu*, e.g. Jain determinism), (2) a creator deity’s will (*issaranimmānahetu*), or (3) no cause or condition whatsoever (*ahetu-appaccaya*, e.g. Makkhali Gosāla), then present ethical effort ("what ought to be done and not done") becomes meaningless—whereas *paṭiccasamuppāda* preserves present moral agency.',
    teachingTakeaway:
      'Even *pubbekatahetu* (saying *everything* experienced now is strictly fixed by past karma) is refuted by the Buddha in AN 3.61 because present volition (*cetanā*) co-shapes outcomes!',
    distractorAnalysis: {
      1: {
        trapName: 'Inverted Core Teachings',
        whyTempting: 'None—clearly core Buddhist items.',
        refutation: 'The Buddha teaches those three *against* the three sectarian views in AN 3.61.',
      },
      2: {
        trapName: 'Aggregate Substitution',
        whyTempting: 'Three familiar Nikāya categories.',
        refutation: 'These are three aggregates, not causal theories.',
      },
      3: {
        trapName: 'Threefold Training Confusion',
        whyTempting: '*Sīla, samādhi, paññā* form a triad.',
        refutation: 'They are the Buddhist training path, not rejected sectarian views.',
      },
    },
  },
  {
    id: 'bn-q068',
    number: 68,
    tier: 'Basic',
    subfield: 'ayatanas-dhatus',
    topic: 'Six Internal & Six External Āyatanas',
    sourceAnchor: 'SN 35.23; MN 115',
    stem: 'Which pair forms the sixth internal and external sense spheres (āyatana) in the canonical twelvefold list?',
    options: [
      'Mano (mind-organ / intellect) and dhammā (mental phenomena / mind-objects)',
      'Viññāṇa (consciousness) and nibbāna (unconditioned cessation)',
      'Ākāsa (space) and kāla (time)',
      'Cetanā (volition) and kamma (action)',
    ],
    correctIndex: 0,
    correctExplanation:
      'Alongside the five physical sense pairs (eye/forms, ear/sounds, nose/odors, tongue/flavors, body/tangibles), the sixth internal *āyatana* is *mano* (the mind-organ/faculty) and the sixth external *āyatana* is *dhammā* (ideas, memories, concepts, mental phenomena).',
    teachingTakeaway:
      'In early Buddhist cognitive psychology, thinking and remembering are treated symmetrically alongside seeing and hearing as a sixth sense door (*mano + dhammā*).',
    distractorAnalysis: {
      1: {
        trapName: 'Dhātu-Nibbāna Conflation',
        whyTempting: '*Viññāṇa* is in the 18 *dhātus*.',
        refutation: 'In the 12 *āyatanas*, the internal base is *mano* (not *viññāṇa*, which is the resultant consciousness in the 18 *dhātus*) and the object field is *dhammā*.',
      },
      2: {
        trapName: 'Vaiśeṣika Category Intrusion',
        whyTempting: 'Space and time are classical Indian philosophical categories.',
        refutation: 'They are not the sixth *āyatana* pair.',
      },
      3: {
        trapName: 'Action-Volition Swap',
        whyTempting: 'Both are central mental concepts.',
        refutation: 'They fall inside *dhammāyatana* / *saṅkhārakkhandha*, not the sixth internal/external pair itself.',
      },
    },
  },
  {
    id: 'bn-q069',
    number: 69,
    tier: 'Advanced',
    subfield: 'ayatanas-dhatus',
    topic: 'Where the Fetter Sits (Koṭṭhita Sutta)',
    sourceAnchor: 'SN 35.232 (Koṭṭhita Sutta)',
    stem: 'In SN 35.232, when Mahākoṭṭhita asks Sāriputta whether the eye is the fetter of visible forms or forms are the fetter of the eye, what answer does Sāriputta give?',
    options: [
      'The eye is the fetter of forms; therefore monks should blindfold themselves permanently',
      'Visible forms are inherently evil fetters; only invisible objects are pure',
      'Neither the eye nor visible forms are the fetter; rather, the desire-and-lust (chandarāga) that arises there in dependence on both is the fetter—like a black ox and a white ox yoked together',
      'Both eye and forms must be destroyed physically before liberation can occur',
    ],
    correctIndex: 2,
    correctExplanation:
      'Sāriputta explains that just as a black ox and white ox bound by one yoke are fettered not by each other directly but by the *yoke* (*yojana*), so neither the eye nor attractive forms are the fetter—the *desire-and-lust* (*chandarāga*) arising in dependence on both is the fetter. Otherwise an enlightened Buddha could never open his eyes without being bound!',
    teachingTakeaway:
      'SN 35.232 resolves sensory puritanism: sense organs and world-objects are innocent; the yoke is *chandarāga*.',
    distractorAnalysis: {
      0: {
        trapName: 'Sensory-Asceticism Trap',
        whyTempting: 'Extreme ascetics blamed sensory organs themselves.',
        refutation: 'Explicitly rejected by Sāriputta and by the Buddha in MN 152.',
      },
      1: {
        trapName: 'Manichean Matter-Evil Error',
        whyTempting: 'Blaming tempting objects is common across moralistic traditions.',
        refutation: 'Sāriputta explicitly says a Buddha sees the exact same visible forms without any fetter.',
      },
      3: {
        trapName: 'Somatic Destruction Fallacy',
        whyTempting: 'Misreads cessation of sense clinging as physical destruction of sense organs.',
        refutation: 'The Buddha lived forty-five years after awakening with fully functioning sense organs.',
      },
    },
  },
  {
    id: 'bn-q070',
    number: 70,
    tier: 'Expert',
    subfield: 'ayatanas-dhatus',
    topic: 'Sensory Cultivation Without Turning Blind or Deaf (MN 152)',
    sourceAnchor: 'MN 152 (Indriyabhāvanā Sutta)',
    stem: 'In MN 152 (*Indriyabhāvanā Sutta*), how does the Buddha define the "unsurpassed development of the sense faculties" (*anuttarā indriyabhāvanā*) in contrast to Pārāsariya’s teaching?',
    options: [
      'By never letting the eye see visible forms or the ear hear sounds',
      'By noticing immediately when liking, disliking, or both arise upon seeing/hearing, seeing them as conditioned and gross, and swiftly abandoning them into serene equanimity (upekkhā) as easily as blinking an eye',
      'By indulging every sense pleasure until boredom brings detachment',
      'By reciting Vedic hymns while staring continuously at the sun',
    ],
    correctIndex: 1,
    correctExplanation:
      'After mocking Pārāsariya’s "don’t see, don’t hear" method ("then the blind and deaf would be the highest meditators!"), the Buddha defines *anuttarā indriyabhāvanā* as swift mindful agility: when pleasant (*manāpa*), unpleasant (*amanāpa*), or mixed feelings arise through the six sense doors, the monk knows them as impermanent/conditioned and releases them instantly into *upekkhā*—like blinking, snapping fingers, or water drops rolling off a slanted lotus leaf.',
    teachingTakeaway:
      'Sense-mastery in the Nikāyas is cognitive agility in the middle of vivid perception, never sensory shutdown.',
    distractorAnalysis: {
      0: {
        trapName: 'Pārāsariya’s Refuted Position',
        whyTempting: 'That is literally the position Uttara quotes at the start of MN 152.',
        refutation: 'The Buddha explicitly ridicules it via the blind-and-deaf *reductio*.',
      },
      2: {
        trapName: 'Satiation Hedonism',
        whyTempting: 'Appears in certain tantric/folk rationalizations ("burn out desire by indulging it").',
        refutation: 'MN 75 compares scratching an itch with fire—indulgence intensifies craving rather than quenching it.',
      },
      3: {
        trapName: 'Brahmanical Tapas',
        whyTempting: 'Historical Indian ascetic practice.',
        refutation: 'Unrelated to MN 152’s mindful *upekkhā*.',
      },
    },
  },
  {
    id: 'bn-q071',
    number: 71,
    tier: 'Intermediate',
    subfield: 'avyakata-middle-way',
    topic: 'Non-Buddhist vs. Buddhist Reasons on the 10 Views (SN 44.8)',
    sourceAnchor: 'SN 44.8 (Vacchagotta Sutta)',
    stem: 'In SN 44.8, when Vacchagotta asks why non-Buddhist teachers readily answer the ten speculative questions ("The world is eternal," etc.) while Gotama does not, how does the Buddha explain the difference?',
    options: [
      'Non-Buddhist teachers possess superior astronomical instruments',
      'Non-Buddhist teachers regard the five aggregates as self (or self as possessing/containing them), whereas the Tathāgata knows the aggregates directly by their arising and passing away and therefore does not take up those positions',
      'Gotama forgot the answers after leaving Kapilavatthu',
      'Non-Buddhist teachers are guessing randomly while Gotama privately believes the world is eternal',
    ],
    correctIndex: 1,
    correctExplanation:
      'In SN 44.8 (and SN 44.7 with Mahāmoggallāna), the Buddha explains that rival teachers answer the ten questions precisely because they identify *rūpa, vedanā, saññā, saṅkhārā,* or *viññāṇa* with *attā* (via *sakkāyadiṭṭhi*). Seeing the rise and fall of the aggregates frees the Tathāgata from clinging to "I" and "mine," dissolving the compulsion to assert any of the ten views.',
    teachingTakeaway:
      'SN 44.7–8 unite two subfields directly: *avyākata* silence grows straight out of *anattā* insight into the five aggregates.',
    distractorAnalysis: {
      0: {
        trapName: 'Scientific Anachronism',
        whyTempting: 'Absurd foil.',
        refutation: 'The debate is ontological (*sakkāyadiṭṭhi* vs. *anattā*), not instrumental.',
      },
      2: {
        trapName: 'Amnesia Fabrication',
        whyTempting: 'None.',
        refutation: 'Contradicts SN 44.8’s explicit doctrinal analysis.',
      },
      3: {
        trapName: 'Private-Eternalism Myth',
        whyTempting: 'Crypto-eternalist speculation.',
        refutation: 'The Buddha explicitly grounds his non-declaration in seeing the aggregates’ arising and passing away (*anicca/anattā*).',
      },
    },
  },
  {
    id: 'bn-q072',
    number: 72,
    tier: 'Advanced',
    subfield: 'avyakata-middle-way',
    topic: 'The First Five Views of Brahmajāla: Partial Eternalism',
    sourceAnchor: 'DN 1 (Brahmajāla Sutta)',
    stem: 'In DN 1 (*Brahmajāla Sutta*), how does the Buddha diagnose the origin of the mistaken belief in an eternal Creator God (Mahābrahmā) among "partial eternalists" (*ekaccasassatavādā*)?',
    options: [
      'A primordial being is reborn first in an empty Brahmā palace after cosmic contraction, wishes for companions just as other beings arrive by karma, and falsely concludes "I am the Creator," while a later meditator recalls that rebirth and repeats the error',
      'Mahābrahmā genuinely created all five aggregates from nothingness, though humans forget it',
      'Brahmins invented the myth purely to collect cattle taxes without meditative experience',
      'Cosmic creation is declared true in DN 1 for laypeople but false for monks',
    ],
    correctIndex: 0,
    correctExplanation:
      'DN 1’s psychological genealogy of creationism is remarkable: when an empty Brahmā realm re-evolves, the first radiant being to fall there feels lonely and wishes for company; when other beings coincidentally descend due to exhausted merit, both the first being ("I wished them into existence—I am Brahmā, Maker, Creator!") and a later human yogi who only remembers back to that Brahmā birth mistake chronological priority for eternal omnipotence.',
    teachingTakeaway:
      'Notice the epistemic charity and psychological acuity of DN 1: even theism arises from an understandable *memory-horizon illusion* in meditation, not pure fraud.',
    distractorAnalysis: {
      1: {
        trapName: 'Theistic Compromise Trap',
        whyTempting: 'Softens Buddhist non-theism.',
        refutation: 'DN 1 explicitly classifies Brahmā-creationism as *ekaccasassatavāda*, a deluded view inside the 62-view net.',
      },
      2: {
        trapName: 'Crude Cynical Reductionism',
        whyTempting: 'Modern materialists often reduce religion solely to priestcraft.',
        refutation: 'While DN 27 critiques priestly pride, DN 1 attributes partial eternalism specifically to genuine *samādhi* memory limitations (*pubbenivāsānussati*).',
      },
      3: {
        trapName: 'Two-Truths Distortion',
        whyTempting: 'Misapplies skill-in-means (*upāya*).',
        refutation: 'DN 1 rejects all 62 views equally as *diṭṭhigata* rooted in ignorance and contact.',
      },
    },
  },
  {
    id: 'bn-q073',
    number: 73,
    tier: 'Expert',
    subfield: 'avyakata-middle-way',
    topic: 'Anurādha Sutta (SN 22.86 / SN 44.2)',
    sourceAnchor: 'SN 22.86 / SN 44.2 (Anurādha Sutta)',
    stem: 'In the Anurādha Sutta (SN 22.86 / SN 44.2), after Anurādha errs by telling rival wanderers that the Tathāgata is declared "apart from these four positions," how does the Buddha correct him?',
    options: [
      'He confirms a fifth mystical position exists beyond the tetralemma and teaches Anurādha its secret name',
      'He leads Anurādha to see that the Tathāgata cannot be apprehended as an essence even in this very life, and concludes: "Both formerly and now, Anurādha, I declare only dukkha and the cessation of dukkha"',
      'He admits the wanderers were right that the Tathāgata both exists and does not exist after death',
      'He instructs Anurādha to answer "The Tathāgata does not exist after death" to silence wanderers quickly',
    ],
    correctIndex: 1,
    correctExplanation:
      'Anurādha had tried to invent a "fifth" statement (*aññatra imehi catūhi ṭhānehi*), which exposed him to ridicule by the wanderers. The Buddha cross-examines him on impermanence and non-findability in this very life (like SN 22.85) and delivers the famous programmatic summary: *"Pubbe cāhaṃ Anurādha etarahi ca dukkhañceva paññapemi dukkhassa ca nirodhaṃ."* ',
    teachingTakeaway:
      'Refusing the 4-fold tetralemma is NOT asserting a cryptic 5th metaphysical state ("beyond both and neither"); it returns squarely to *dukkha* and its cessation.',
    distractorAnalysis: {
      0: {
        trapName: 'Fifth-Position Mysticism',
        whyTempting: 'Literally what Anurādha himself tried to say (*aññatra imehi catūhi ṭhānehi*)!',
        refutation: 'That is the exact mistake the Buddha rebukes Anurādha for making.',
      },
      2: {
        trapName: 'Third-Horn Acceptance',
        whyTempting: 'Sounds dialectical.',
        refutation: 'The Buddha rejects all four horns explicitly.',
      },
      3: {
        trapName: 'Second-Horn Shortcut',
        whyTempting: 'Sounds anti-metaphysical.',
        refutation: 'Saying "does not exist" falls straight into the second *avyākata* horn (*ucchedavāda*).',
      },
    },
  },
  {
    id: 'bn-q074',
    number: 74,
    tier: 'Basic',
    subfield: 'buddhavacana-mahapadesa',
    topic: 'The Four Nikāyas & Āgamas Correspondence',
    sourceAnchor: 'Comparative Nikāya–Āgama Canonics',
    stem: 'Which pairing accurately matches the four main Pāli Nikāyas with their corresponding Chinese Āgama collections?',
    options: [
      'Dīgha ↔ Dīrgha Āgama; Majjhima ↔ Madhyama Āgama; Saṃyutta ↔ Saṃyukta Āgama; Aṅguttara ↔ Ekottarika Āgama',
      'Dīgha ↔ Ekottarika; Majjhima ↔ Saṃyukta; Saṃyutta ↔ Dīrgha; Aṅguttara ↔ Madhyama',
      'Dīgha ↔ Vinaya; Majjhima ↔ Abhidharma; Saṃyutta ↔ Prajñāpāramitā; Aṅguttara ↔ Jātaka',
      'Only Dīgha and Majjhima have Āgama parallels; Saṃyutta and Aṅguttara were composed solely in Sri Lanka',
    ],
    correctIndex: 0,
    correctExplanation:
      'The structural correspondence is exact by organizational principle: Long (*Dīgha/Dīrgha*, T 1), Middle-Length (*Majjhima/Madhyama*, T 26), Connected/Topical (*Saṃyutta/Saṃyukta*, T 99), and Numerical/One-Up (*Aṅguttara/Ekottarika*, T 125).',
    teachingTakeaway:
      'Notice the Sanskrit *Ekottarika* ("increasing by one") matches Pāli *Aṅguttara* ("incremental by limbs/numbers").',
    distractorAnalysis: {
      1: {
        trapName: 'Permuted Correspondence',
        whyTempting: 'Tests exact lexicographical recall.',
        refutation: 'Long = *Dīrgha*, Middle = *Madhyama*, Connected = *Saṃyukta*, Numerical = *Ekottarika*.',
      },
      2: {
        trapName: 'Piṭaka-Genre Scramble',
        whyTempting: 'Mixes Sutta categories with later/other genres.',
        refutation: 'The Āgamas correspond specifically to the four primary Sutta Nikāyas.',
      },
      3: {
        trapName: 'Sri-Lankan-Invention Myth',
        whyTempting: 'Some older colonial scholarship doubted later Nikāya strata.',
        refutation: 'Both *Saṃyukta Āgama* (T 99) and *Ekottarika Āgama* (T 125) exist in full in the Taishō canon.',
      },
    },
  },
  {
    id: 'bn-q075',
    number: 75,
    tier: 'Intermediate',
    subfield: 'four-noble-truths',
    topic: 'Three Gratification–Danger–Escape Questions',
    sourceAnchor: 'MN 13 (Mahādukkhakkhandha Sutta); SN 22.26',
    stem: 'Before advising disenchantment with sense pleasures, material form, and feelings, what triple empirical investigation does the Nikāya canon consistently apply (e.g., MN 13; SN 22.26)?',
    options: [
      'Gratification (assāda), danger/drawback (ādīnava), and escape (nissaraṇa)',
      'Creation, preservation, and divine judgment',
      'Grammar, rhetoric, and poetic meter',
      'Birth, caste status, and royal patronage',
    ],
    correctIndex: 0,
    correctExplanation:
      'In MN 13 and across SN 22.26–28, the Buddha insists one cannot truly liberate oneself from sensory pleasures, aggregates, or views without knowing three things directly: their genuine *assāda* (gratification—what makes them alluring), their *ādīnava* (danger/instability/painful fallout), and their *nissaraṇa* (escape—removing desire-and-lust).',
    teachingTakeaway:
      'Early Buddhism never pretends sensual pleasures feel ugly; acknowledging genuine *assāda* makes its diagnosis of *ādīnava* credible rather than puritanical.',
    distractorAnalysis: {
      1: {
        trapName: 'Theistic Triad',
        whyTempting: 'Echoes Puranic/theistic triads.',
        refutation: 'Absent from Nikāya phenomenology.',
      },
      2: {
        trapName: 'Trivium Confusion',
        whyTempting: 'Classical rhetoric triad.',
        refutation: 'Unrelated to *assāda–ādīnava–nissaraṇa*.',
      },
      3: {
        trapName: 'Sociological Foil',
        whyTempting: 'Appears in social suttas like DN 27.',
        refutation: 'Not the analytical triad of MN 13 / SN 22.26.',
      },
    },
  },
  {
    id: 'bn-q076',
    number: 76,
    tier: 'Expert',
    subfield: 'four-noble-truths',
    topic: 'Sa-upādisesa vs. Anupādisesa Nibbāna',
    sourceAnchor: 'Iti 44 (Nibbānadhātu Sutta)',
    stem: 'In Itivuttaka 44 (*Nibbānadhātu Sutta*), what differentiates the two nibbāna elements: "with fuel remaining" (*sa-upādisesa*) and "without fuel remaining" (*anupādisesa*)?',
    options: [
      'One is temporary liberation in meditation, while the other is permanent rebirth in Brahmā’s heaven',
      'Sa-upādisesa nibbāna is an arahant’s destruction of greed, hatred, and delusion while the five sense faculties still remain alive; anupādisesa nibbāna is when all felt experience cools completely at the arahant’s final passing away',
      'Sa-upādisesa belongs to laypeople and anupādisesa belongs strictly to ordained monks',
      'They represent two completely contradictory soteriologies added by rival sects',
    ],
    correctIndex: 1,
    correctExplanation:
      'Iti 44 defines *sa-upādisesa nibbānadhātu* as an arahant whose *āsavas* are destroyed yet whose five sense faculties still stand (*tiṭṭhant’ eva pañcindriyāni*), experiencing pleasant and unpleasant sensations without craving; *anupādisesa nibbānadhātu* occurs at death when every felt condition cools right here (*idh’ eva sabbavedayitāni anabhinanditāni sītībhavissanti*).',
    teachingTakeaway:
      'Crucially, *sa-upādisesa* is NOT "incomplete enlightenment": the mind is already 100% liberated from defilements; only the biological aggregate-residue (*upādi* from past craving) runs its remaining course.',
    distractorAnalysis: {
      0: {
        trapName: 'Jhāna-vs.-Heaven Confusion',
        whyTempting: 'Temporary meditation states do fade.',
        refutation: 'An arahant’s *sa-upādisesa nibbāna* is irreversible destruction of *rāga, dosa, moha*, never temporary jhāna nor Brahmā-rebirth.',
      },
      2: {
        trapName: 'Lay/Monastic Split',
        whyTempting: 'Distinctions between lay and monastic status appear elsewhere.',
        refutation: 'Iti 44 describes *every* arahant during life vs. at parinibbāna.',
      },
      3: {
        trapName: 'Redactional-Contradiction Speculation',
        whyTempting: 'Higher critics occasionally suspect tension between present-life and post-mortem nirvāṇa.',
        refutation: 'Iti 44 seamlessly integrates both into one coherent doctrine of *upādi* (biological residue) vs. *kilesa* (defilement).',
      },
    },
  },
  {
    id: 'bn-q077',
    number: 77,
    tier: 'Basic',
    subfield: 'five-aggregates',
    topic: 'Meaning of Rūpa in the Five Aggregates',
    sourceAnchor: 'SN 22.56; SN 22.79 (Khajjanīya Sutta)',
    stem: 'According to SN 22.79 (*Khajjanīya Sutta*), why is the first aggregate called *rūpa* (material form)?',
    options: [
      'Because it is indestructible and eternally retains its exact visual shape',
      'Because it is afflicted/deformed/molested (*ruppati*) by cold, heat, hunger, thirst, and contact with gadflies, wind, and sun',
      'Because it exists only as a mental idea inside visual consciousness',
      'Because it is crafted out of divine light by Brahmā',
    ],
    correctIndex: 1,
    correctExplanation:
      'SN 22.79 gives vivid functional-etymological glosses for each aggregate: *rūpa* is so called because *"it is afflicted/worn down (*ruppati*)"* by cold, heat, hunger, thirst, and environmental friction—immediately undermining any illusion that the body is a sovereign, impervious self.',
    teachingTakeaway:
      'The Nikāyas’ folk-etymologies (*ruppati → rūpa*, *vedayati → vedanā*, *sañjānāti → saññā*) turn noun categories into vulnerable experiential verbs.',
    distractorAnalysis: {
      0: {
        trapName: 'Substantialist Inversion',
        whyTempting: 'Stone and bone feel solid.',
        refutation: 'Directly refuted by *ruppati* and SN 22.95’s lump of foam.',
      },
      2: {
        trapName: 'Idealist Reduction',
        whyTempting: 'Imports Yogācāra *vijñaptimātra*.',
        refutation: 'SN 22.56 defines *rūpa* explicitly as the four great elements and derived materiality (*mahābhūta* + *upādāyarūpa*).',
      },
      3: {
        trapName: 'Theistic Fabrication',
        whyTempting: 'Matches Upaniṣadic/Puranic myths.',
        refutation: 'Wholly absent from SN 22.79.',
      },
    },
  },
  {
    id: 'bn-q078',
    number: 78,
    tier: 'Intermediate',
    subfield: 'five-aggregates',
    topic: 'Functional Definitions of Vedanā, Saññā, Saṅkhārā, Viññāṇa',
    sourceAnchor: 'SN 22.79 (Khajjanīya Sutta); MN 43',
    stem: 'In SN 22.79 (*Khajjanīya Sutta*) and MN 43, what exact cognitive function distinguishes *saññā* (perception) from *viññāṇa* (consciousness)?',
    options: [
      'Saññā recognizes/identifies marks such as blue, yellow, red, or white (*sañjānāti*), whereas viññāṇa cognizes/discriminates hedonic and sensory qualities (*vijānāti*)',
      'Saññā is physical matter while viññāṇa is an eternal soul',
      'Saññā occurs only in animals while viññāṇa occurs only in gods',
      'Saññā creates future karma while viññāṇa is completely unconditioned',
    ],
    correctIndex: 0,
    correctExplanation:
      'SN 22.79 distinguishes *saññā* as recognizing qualitative signs/colors (*nīlakaṃ, pītakaṃ, lohitakaṃ, odātaṃ sañjānāti*) and *viññāṇa* as sensory-discriminative cognizance (*ambilaṃ, tittakaṃ... sukhaṃ, dukkhaṃ vijānāti*), while MN 43 stresses they co-occur inseparably.',
    teachingTakeaway:
      'Roughly: *viññāṇa* registers/knows the experiential presence of an object, while *saññā* tags/recognizes its distinguishing mark or concept.',
    distractorAnalysis: {
      1: {
        trapName: 'Soul-Matter Dualism',
        whyTempting: 'Makes consciousness eternal.',
        refutation: 'SN 22.79 explicitly calls *all five* aggregates conditioned, impermanent, and non-self.',
      },
      2: {
        trapName: 'Cosmological Segregation',
        whyTempting: 'None.',
        refutation: 'All sentient beings operate with all five aggregates.',
      },
      3: {
        trapName: 'Reversed Kamma & Unconditioned Trap',
        whyTempting: 'Mixes *cetanā/saṅkhārā* and *nibbāna*.',
        refutation: '*Saṅkhārā* (volition) creates kamma, and *viññāṇa* is thoroughly conditioned.',
      },
    },
  },
  {
    id: 'bn-q079',
    number: 79,
    tier: 'Expert',
    subfield: 'five-aggregates',
    topic: 'Rejection of "I Am Without Any Form or Consciousness"',
    sourceAnchor: 'DN 15 (Mahānidāna Sutta)',
    stem: 'In the second half of the Mahānidāna Sutta (DN 15), how does the Buddha refute the three subtle self-theories framed around feeling (*vedanā*)?',
    options: [
      'He accepts that "self is neither feeling nor devoid of feeling, yet possesses the capacity to feel" as true',
      'He refutes all three: (1) "Feeling is my self" fails because feelings are three mutually incompatible, impermanent types; (2) "Self is not feeling / insentient" fails because where nothing is felt at all, can "I am" even apply?; and (3) "My self feels / has feeling as an attribute" fails because if feeling ceased completely, could "I am this" still remain?',
      'He proves only painful feeling is non-self while pleasant feeling is eternal self',
      'He concedes feeling is non-self only to locate self inside perceptual labeling (*saññā*)',
    ],
    correctIndex: 1,
    correctExplanation:
      'DN 15 executes a surgical trilemma against any self-theory built on *vedanā*: (1) identifying self with feeling means when pleasant feeling ceases and painful feeling arises, "my self has passed away"; (2) claiming self is utterly insentient (*appaṭisaṃvedano*) collapses because where zero experience occurs, *"I am"* cannot arise; and (3) claiming self *possesses* feeling as an attribute (*attā me vediyati*) fails because if feeling totally ceased, *"I am this"* (*ayam aham asmi*) would vanish too.',
    teachingTakeaway:
      'DN 15 anticipates Hume and Kant in one stroke: you cannot identify "self" with shifting sensations, nor with an unknowable blank rock devoid of experience, nor with an attribute-owner that vanishes when attributes pause.',
    distractorAnalysis: {
      0: {
        trapName: 'Accepting the Third Option',
        whyTempting: 'Option 3 sounds philosophically sophisticated (substance + attribute).',
        refutation: 'DN 15 explicitly refutes all three positions systematically.',
      },
      2: {
        trapName: 'Hedonic Exceptionism',
        whyTempting: 'Tries to rescue blissful *ātman*.',
        refutation: 'DN 15 explicitly notes pleasant feeling too is conditioned, impermanent, and ceases.',
      },
      3: {
        trapName: 'Shift-Aggregate Evasion',
        whyTempting: 'Moves the goalpost from *vedanā* to *saññā*.',
        refutation: 'DN 15 proceeds straight into *nibbāna* through abandoning all seven stations of consciousness and eight liberations without clinging.',
      },
    },
  },
  {
    id: 'bn-q080',
    number: 80,
    tier: 'Intermediate',
    subfield: 'three-marks',
    topic: 'Root of Dukkha & Impermanence in SN 22.102',
    sourceAnchor: 'SN 22.102 (Aniccasaññā Sutta)',
    stem: 'According to SN 22.102 (*Aniccasaññā Sutta*), why is the cultivation of the perception of impermanence (*aniccasaññā*) praised above all other perceptions like a lion’s roar or elephant’s footprint?',
    options: [
      'Because once impermanence is deeply perceived, sensual lust, lust for existence, ignorance, and the "I am" conceit (*asmīti māna*) are all uprooted together',
      'Because perceiving impermanence makes the physical body immune to disease',
      'Because it substitutes for ethical conduct (*sīla*) and generosity (*dāna*)',
      'Because it confirms that all actions vanish immediately with zero karmic results',
    ],
    correctIndex: 0,
    correctExplanation:
      'In SN 22.102, the Buddha compares *aniccasaññā* to an elephant’s footprint (containing all smaller footprints) or autumn sun dispelling darkness: genuinely seeing impermanence wears away *kāmarāga*, *bhavarāga*, *avijjā*, and *asmīti māna*. Compare also SN 22.122: even an arahant continues contemplating the five aggregates as impermanent, dukkha, and non-self for pleasant abiding and mindfulness!',
    teachingTakeaway:
      '*Aniccasaññā* is not a bleak philosophical mood—it is the master solvent of craving, ignorance, and ego-conceit.',
    distractorAnalysis: {
      1: {
        trapName: 'Physical Immunity Myth',
        whyTempting: 'Confuses mental immunity with biological immunity.',
        refutation: 'Impermanence explicitly applies to the body’s vulnerability to illness.',
      },
      2: {
        trapName: 'Antinomian Insight',
        whyTempting: 'Elevates insight over ethics.',
        refutation: 'In the Nikāyas, *sīla* is the indispensable foundation for *samādhi* and *paññā*.',
      },
      3: {
        trapName: 'Karmic-Erasure Error',
        whyTempting: 'Confuses impermanence with causal discontinuity.',
        refutation: 'Conditioned actions ripen dependently precisely *because* reality is dynamic rather than frozen.',
      },
    },
  },
  {
    id: 'bn-q081',
    number: 81,
    tier: 'Advanced',
    subfield: 'three-marks',
    topic: 'Arahant’s Ongoing Contemplation of the Three Marks',
    sourceAnchor: 'SN 22.122 (Sīlavanta Sutta)',
    stem: 'In SN 22.122 (*Sīlavanta Sutta*), when Mahākoṭṭhita asks Sāriputta what a virtuous monk, a stream-enterer, and even an arahant should carefully attend to regarding the five clinging aggregates, what surprising reply does Sāriputta give?',
    options: [
      'An arahant stops attending to impermanence and non-self because those practices are only for beginners',
      'From virtuous beginner all the way to arahant, one still attends carefully to the five aggregates as impermanent, unsatisfactory, a disease, empty, and non-self—not because anything further remains to be attained by an arahant, but for pleasant abiding here and now and mindfulness/clear comprehension',
      'An arahant shifts focus to worshiping the eternal self behind the aggregates',
      'Only a virtuous beginner contemplates non-self; a non-returner contemplates eternal permanence',
    ],
    correctIndex: 1,
    correctExplanation:
      'In SN 22.122, Sāriputta applies the exact same elevenfold contemplation (*aniccato, dukkhato, rogato... suññato, anattato*) across *every* spiritual stage—virtuous beginner, stream-enterer, once-returner, non-returner, AND arahant—explaining that for the arahant nothing remains to be done, yet cultivating this vision conduces to *diṭṭhadhammasukhavihāra* (pleasant abiding here and now) and *satisampajañña*.',
    teachingTakeaway:
      'Even full awakening never outgrows *tilakkhaṇa* contemplation into an eternalist "post-emptiness Self" stage.',
    distractorAnalysis: {
      0: {
        trapName: 'Graduated-Outgrowth Myth',
        whyTempting: 'Assumes advanced sages transcend basic Three Marks meditation.',
        refutation: 'Sāriputta explicitly confirms arahants continue practicing the exact same contemplation.',
      },
      2: {
        trapName: 'Late-Stage Ātman Relapse',
        whyTempting: 'Certain perennialist readings imagine *anattā* is a provisional ladder to *Ātman*.',
        refutation: 'SN 22.122 proves *anattā* and *suññatā* remain true even for the perfected arahant.',
      },
      3: {
        trapName: 'Reversed Progression',
        whyTempting: 'None.',
        refutation: 'Directly contradicts Sāriputta’s uniform prescription in SN 22.122.',
      },
    },
  },
  {
    id: 'bn-q082',
    number: 82,
    tier: 'Expert',
    subfield: 'three-marks',
    topic: 'Mogharāja & Suññato Loka (Emptiness of Self)',
    sourceAnchor: 'Snp 5.16 (Mogharājamāṇavapucchā); SN 35.85 (Suñña Sutta)',
    stem: 'When Ānanda asks in SN 35.85 (*Suñña Sutta*) in what sense the world is said to be "empty" (*suñño loko*), and when Mogharāja receives the same instruction in Snp 5.16, what exact meaning of emptiness do the Nikāyas teach?',
    options: [
      'External material mountains and rivers do not exist outside personal dreams',
      'The eye, ear, nose, tongue, body, mind, and their objects/consciousnesses/feelings are "empty of a self or of anything belonging to a self" (suññaṃ attena vā attaniyena vā)',
      'An overarching cosmic Void-God swallows all individual souls after death',
      'Morality and truth are wholly empty social fictions with no karmic consequence',
    ],
    correctIndex: 1,
    correctExplanation:
      'SN 35.85 gives the crystal-clear Nikāya definition of *suññatā*: *"Because it is empty of self or of what belongs to self (*suññaṃ attena vā attaniyena vā*), it is said ‘empty is the world.’"* Likewise, Snp 5.16 instructs Mogharāja: *"View the world as empty (*suññato lokaṃ avekkhassu*), uprooting the view of self (*attānudiṭṭhiṃ ūhacca*), so you may cross beyond Death’s sight."*',
    teachingTakeaway:
      'In the Nikāyas, *suññatā* ("emptiness") is synonymous with *anattā*—empty of *attā* and *attaniya* across all six sense spheres.',
    distractorAnalysis: {
      0: {
        trapName: 'Dream-Solipsism Confabulation',
        whyTempting: 'Mixes later poetic illusion imagery with literal idealism.',
        refutation: 'SN 35.85 explicitly lists physical eyes, visible forms, and bodily tangibles as empty *of self*, not non-existent.',
      },
      2: {
        trapName: 'Reified Cosmic Void',
        whyTempting: 'Turns "empty" into a giant cosmic container.',
        refutation: 'Grammar is relational (*suññaṃ attena* = empty *of* self), not a Void-entity.',
      },
      3: {
        trapName: 'Moral-Relativism Distortion',
        whyTempting: 'Modern nihilism often equates "empty" with "meaningless."',
        refutation: 'Uprooting *attānudiṭṭhi* in Snp 5.16 fulfills the deepest ethical and soteriological discipline.',
      },
    },
  },
  {
    id: 'bn-q083',
    number: 83,
    tier: 'Basic',
    subfield: 'dependent-co-arising',
    topic: 'Meaning of Bhava & Jāti in SN 12.2',
    sourceAnchor: 'SN 12.2 (Vibhaṅga Sutta)',
    stem: 'In SN 12.2 (*Vibhaṅga Sutta*), how are the tenth and eleventh links—becoming (*bhava*) and birth (*jāti*)—canonically defined?',
    options: [
      'Bhava is threefold existence (sensual, fine-material, immaterial realms) and jāti is the manifestation of the aggregates and acquisition of sense bases in a realm of beings',
      'Bhava is physical death while jāti is entering the fourth meditative jhāna',
      'Bhava is only emotional mood swings within a single afternoon, and jāti means learning a new idea',
      'Bhava means eternal immutable Being (*sat*), and jāti means cosmic creation by Brahmā',
    ],
    correctIndex: 0,
    correctExplanation:
      'SN 12.2 explicitly defines *bhava* as *kāmabhava, rūpabhava, arūpabhava* (sensual, fine-material, and immaterial realms of becoming) and *jāti* as the birth, descent, appearance of the aggregates (*khandhānaṃ pātubhāvo*), and acquisition of the sense bases (*āyatanānaṃ paṭilābho*) among any order of beings.',
    teachingTakeaway:
      'While modern psychology often highlights micro-moments of "becoming," SN 12.2’s own literal definition explicitly encompasses multi-life cosmological rebirth across the three realms.',
    distractorAnalysis: {
      1: {
        trapName: 'Reversed-Cycle Fabrication',
        whyTempting: 'None.',
        refutation: 'Death belongs to Link 12 (*jarāmaraṇa*), and *jhāna* is cultivated in the Path, not Link 11.',
      },
      2: {
        trapName: 'Secular-Only Reduction',
        whyTempting: 'Some modern interpreters claim the Nikāyas *only* meant psychological moments by *bhava* and *jāti*.',
        refutation: 'SN 12.2’s verbatim words (*kāmabhava, rūpabhava, arūpabhava*; descent into the womb / *khandhānaṃ pātubhāvo*) explicitly include literal rebirth alongside psychological dynamics.',
      },
      3: {
        trapName: 'Upaniṣadic Being Intrusion',
        whyTempting: 'Sanskrit *bhāva/sat* can mean static existence elsewhere.',
        refutation: 'In SN 12.2, *bhava* is conditioned becoming driven by *upādāna*, never eternal Being.',
      },
    },
  },
  {
    id: 'bn-q084',
    number: 84,
    tier: 'Intermediate',
    subfield: 'dependent-co-arising',
    topic: 'Knowledge of Lawfulness Before Knowledge of Nibbāna',
    sourceAnchor: 'SN 12.70 (Susīma Sutta)',
    stem: 'In the Susīma Sutta (SN 12.70), what exact sequence of knowledge does the Buddha affirm when Susīma is puzzled that liberated monks lack psychic powers (*iddhi*) and formless attainments?',
    options: [
      'First knowledge of psychic flight (*iddhi*), then knowledge of past lives, and only optionally dependent co-arising',
      'First comes knowledge of the stability/lawfulness of Dhamma (*dhammaṭṭhiti-ñāṇa*, i.e., dependent co-arising), and afterward comes knowledge of nibbāna (*nibbāne ñāṇa*)',
      'First comes knowledge of nibbāna in deep trance, and only centuries later does one infer dependent co-arising',
      'Neither knowledge is needed; liberation occurs strictly through ritual recitation',
    ],
    correctIndex: 1,
    correctExplanation:
      'When Susīma asks how monks liberated by wisdom (*paññāvimuttā*) could declare arahantship without wielding supernormal *iddhis* or formless attainments, the Buddha replies unequivocally: *"Pubbe kho Susīma dhammaṭṭhitiñāṇaṃ, pacchā nibbāne ñāṇaṃ"* ("First, Susīma, knowledge of the regularity of Dhamma [*paṭiccasamuppāda* and *anicca/dukkha/anattā* of the aggregates]; afterward, knowledge of nibbāna").',
    teachingTakeaway:
      'SN 12.70 proves that insight into conditional lawfulness (*dhammaṭṭhiti-ñāṇa*)—not miraculous psychic feats—is the necessary epistemic gateway to nibbāna.',
    distractorAnalysis: {
      0: {
        trapName: 'Miracle-Prerequisite Trap',
        whyTempting: 'Susīma himself assumed arahants *must* possess *iddhi* and *arūpa* attainments.',
        refutation: 'SN 12.70 exists precisely to refute Susīma’s assumption via *paññāvimutta* arahants.',
      },
      2: {
        trapName: 'Reversed Epistemic Order',
        whyTempting: 'Inverts *dhammaṭṭhiti* and *nibbāna*.',
        refutation: 'The Buddha states the exact order explicitly: *pubbe* = *dhammaṭṭhiti-ñāṇa*, *pacchā* = *nibbāne ñāṇa*.',
      },
      3: {
        trapName: 'Ritualistic Anti-Gnosticism',
        whyTempting: 'None.',
        refutation: 'Contradicts the entire Nikāya emphasis on liberating *ñāṇadassana*.',
      },
    },
  },
  {
    id: 'bn-q085',
    number: 85,
    tier: 'Expert',
    subfield: 'dependent-co-arising',
    topic: 'Nutriments of Ignorance (AN 10.61)',
    sourceAnchor: 'AN 10.61 (Avijjā Sutta)',
    stem: 'In AN 10.61 (*Avijjā Sutta*), the Buddha states that "an earliest point (*purimā koṭi*) of ignorance is not discerned, yet it is discerned that ignorance has a specific condition (*idappaccayā avijjā*)." What does AN 10.61 identify as the immediate nutriment (*āhāra*) feeding ignorance?',
    options: [
      'A primordial cosmic Fall before the creation of space',
      'The five hindrances (*pañca nīvaraṇāni*), nourished by the three forms of misconduct, unrestrained sense faculties, lack of mindfulness/clear comprehension, unwise attention, lack of confidence, not listening to good Dhamma, and not associating with good people',
      'Exclusively genetic inheritance from parents’ bodies',
      'Nothing whatsoever—AN 10.61 proves ignorance is completely uncaused',
    ],
    correctIndex: 1,
    correctExplanation:
      'AN 10.61 traces a complete reverse causal ecosystem for ignorance: associating with bad people → not hearing true Dhamma → lack of confidence → unwise attention (*ayoniso manasikāra*) → lack of mindfulness/clear comprehension → unguarded sense faculties → three kinds of misconduct → five hindrances → ignorance (*avijjā*). Conversely, associating with the wise nourishes *vijjā-vimutti* (true knowledge and liberation).',
    teachingTakeaway:
      'Even though *saṃsāra* has no temporal First Day (*purimā koṭi*), *avijjā* is sustained right now by unwise attention and the five hindrances—meaning it can be starved right now.',
    distractorAnalysis: {
      0: {
        trapName: 'Genesis-Cosmology Projection',
        whyTempting: 'Western philosophy hunts for a historical "origin of ignorance."',
        refutation: 'AN 10.61 explicitly says no temporal earliest point (*purimā koṭi*) is discerned—only present sustaining conditions (*āhāra*).',
      },
      2: {
        trapName: 'Biological Determinism',
        whyTempting: 'Modern materialism reduces cognitive bias to genes.',
        refutation: 'AN 10.61 maps ethical, epistemic, and communal conditions (*unwise attention, five hindrances*).',
      },
      3: {
        trapName: 'Uncaused-Avijjā Trap',
        whyTempting: 'Since Link 1 opens the 12-link list, students assume it has no prior condition.',
        refutation: 'AN 10.61 explicitly declares: *"sāhāraṃ avijjaṃ vadāmi, no anāhāraṃ"* ("I say ignorance has a nutriment, not without a nutriment").',
      },
    },
  },
  {
    id: 'bn-q086',
    number: 86,
    tier: 'Basic',
    subfield: 'ayatanas-dhatus',
    topic: 'Six Elements of Dhātuvibhaṅga (MN 140)',
    sourceAnchor: 'MN 140 (Dhātuvibhaṅga Sutta)',
    stem: 'Which six elements (*chadhātu*) does the Buddha analyze in the Dhātuvibhaṅga Sutta (MN 140) to instruct Pukkusāti in equanimity and non-self?',
    options: [
      'Earth, water, fire, air, space (ākāsa), and consciousness (viññāṇa)',
      'Eye, ear, nose, tongue, body, and mind',
      'Form, feeling, perception, formations, consciousness, and nibbāna',
      'Greed, hatred, delusion, generosity, kindness, and wisdom',
    ],
    correctIndex: 0,
    correctExplanation:
      'In MN 140, the Buddha declares *"chadhāturo ayaṃ bhikkhu puriso"* ("This person consists of six elements"): *paṭhavī, āpo, tejo, vāyo, ākāsa,* and *viññāṇa*. Both internal and external instances of all six—explicitly including *ākāsa* and *viññāṇa*—are contemplated with *"netaṃ mama, neso ham asmi, na meso attā."* ',
    teachingTakeaway:
      'Notice how MN 140 puts *viññāṇa* on the exact same impermanent, non-self footing as earth, water, fire, air, and space.',
    distractorAnalysis: {
      1: {
        trapName: 'Internal Āyatana Substitution',
        whyTempting: 'Six sense organs also form a major sixfold list.',
        refutation: 'Those are the six *ajjhattikāyatanāni*, whereas MN 140 analyzes the six *dhātus* (*paṭhavī* through *viññāṇa*).',
      },
      2: {
        trapName: 'Aggregates + Nibbāna Hybrid',
        whyTempting: 'Five + one = six.',
        refutation: 'Does not appear as the *chadhātu* list.',
      },
      3: {
        trapName: 'Moral Roots Scramble',
        whyTempting: 'Three unwholesome + three wholesome roots = six.',
        refutation: 'Ethical roots (*mūla*), not MN 140’s *dhātus*.',
      },
    },
  },
  {
    id: 'bn-q087',
    number: 87,
    tier: 'Intermediate',
    subfield: 'ayatanas-dhatus',
    topic: 'Etymology of Loka in SN 35.82',
    sourceAnchor: 'SN 35.82 (Loka Sutta)',
    stem: 'In SN 35.82 (*Loka Sutta*), when a monk asks "In what way is it said ‘the world, the world’ (*loko, loko*)?", how does the Buddha answer?',
    options: [
      '"Because it endures forever (*līyati*), therefore it is called the world"',
      '"Because it is disintegrating (*lujjati*), therefore it is called the world"—specifically naming the six sense bases, objects, consciousnesses, contacts, and resulting feelings',
      '"Because it was forged by planetary gods out of eternal atoms"',
      '"Because the world is purely an illusion with zero sense contact"',
    ],
    correctIndex: 1,
    correctExplanation:
      'SN 35.82 uses a striking pun (*lujjatīti kho bhikkhu tasmā loko ti vuccati*): "It is breaking up / crumbling, therefore it is called the world"—immediately enumerating the six internal *āyatanas*, six external *āyatanas*, six *viññāṇas*, six *phassas*, and resulting *vedanās*.',
    teachingTakeaway:
      'For early Buddhism, "the world" isn’t a permanent stage on which we walk; it is the moment-to-moment crumbling interface of our six sense spheres.',
    distractorAnalysis: {
      0: {
        trapName: 'Etymological Inversion',
        whyTempting: 'Tests exact Pali root memory.',
        refutation: 'The text uses *lujjati* ("breaks apart / disintegrates"), the opposite of enduring forever.',
      },
      2: {
        trapName: 'Atomist-Theistic Invention',
        whyTempting: 'Matches Vaiśeṣika/theistic cosmologies.',
        refutation: 'Absent from SN 35.82.',
      },
      3: {
        trapName: 'Illusionist Over-Reading',
        whyTempting: 'Equates disintegration with zero contact.',
        refutation: 'SN 35.82 explicitly names eye, forms, consciousness, contact, and feeling as what is disintegrating.',
      },
    },
  },
  {
    id: 'bn-q088',
    number: 88,
    tier: 'Advanced',
    subfield: 'ayatanas-dhatus',
    topic: 'Sensing vs. Contacting via Language vs. Impact (DN 15)',
    sourceAnchor: 'DN 15 (Mahānidāna Sutta)',
    stem: 'How does the Mahānidāna Sutta (DN 15) analyze the conditionality of *phassa* (contact) across the *nāma* and *rūpa* dimensions?',
    options: [
      'It reduces all contact strictly to physical billiard-ball collisions between atoms',
      'It pairs *adhivacana-samphassa* (designation/conceptual contact rooted in *nāma-kāya*) with *paṭigha-samphassa* (sensory impact-contact rooted in *rūpa-kāya*), showing neither could manifest as contact without the other',
      'It claims linguistic designation happens solely after physical death',
      'It restricts contact exclusively to tactile skin sensations',
    ],
    correctIndex: 1,
    correctExplanation:
      'In DN 15, the Buddha asks Ānanda: if the attributes defining *nāma-kāya* were absent, could *adhivacana-samphassa* (verbal/conceptual labeling contact) be discerned in *rūpa-kāya*? No. Conversely, if the attributes defining *rūpa-kāya* were absent, could *paṭigha-samphassa* (sensory impingement contact) be discerned in *nāma-kāya*? No. Thus both *nāma* and *rūpa* jointly condition *phassa*.',
    teachingTakeaway:
      'DN 15 gives a dazzling proto-phenomenological account of contact: lived experience weaves sensory impact (*paṭigha*) and conceptual-linguistic designation (*adhivacana*) together.',
    distractorAnalysis: {
      0: {
        trapName: 'Physicalist Contact Reduction',
        whyTempting: 'In English, "contact" sounds purely physical.',
        refutation: 'DN 15 explicitly pairs physical impingement (*paṭigha*) with conceptual-linguistic designation (*adhivacana*).',
      },
      2: {
        trapName: 'Post-Mortem Misplacement',
        whyTempting: 'None.',
        refutation: 'Both modes operate continuously in ordinary waking cognition.',
      },
      3: {
        trapName: 'Tactile-Only Narrowing',
        whyTempting: '*Phoṭṭhabba* (tangibles) is the fifth sense sphere.',
        refutation: '*Phassa* applies to all six sense doors, and DN 15 analyzes its dual *nāma–rūpa* conditions.',
      },
    },
  },
  {
    id: 'bn-q089',
    number: 89,
    tier: 'Intermediate',
    subfield: 'avyakata-middle-way',
    topic: 'The Ten vs. Fourteen Avyākata List',
    sourceAnchor: 'MN 63; MN 72 vs. Sanskrit/Mahāyāna parallels',
    stem: 'How does the later Sanskrit/Mahāyāna list of fourteen undeclared questions (*caturdaśa avyākṛtavastūni*) differ structurally from the tenfold list in Pāli MN 63 and MN 72?',
    options: [
      'It drops the Tathāgata questions completely and replaces them with four questions about karma',
      'It covers the exact same four domains, expanding "world eternity" and "world finitude" from two binary options each into full fourfold *catuṣkoṭi* sets (4 + 4 + 2 + 4 = 14)',
      'It proves the Buddha eventually answered the four new questions affirmatively',
      'It switches the questions from cosmological speculation into Vinaya monastic rules',
    ],
    correctIndex: 1,
    correctExplanation:
      'Pāli MN 63 and MN 72 list 10 *avyākata*: eternity (2: eternal / not eternal), finitude (2: finite / infinite), soul-body (2: same / different), and post-mortem Tathāgata (4: exists / does not / both / neither) = 10. Later Sanskrit scholastic lists (Mahāvyutpatti, Sarvāstivāda, Madhyamaka) complete the tetralemma for eternity (both/neither) and finitude (both/neither), yielding 4 + 4 + 2 + 4 = 14.',
    teachingTakeaway:
      '10 vs. 14 is purely a logical expansion of the first two pairs into full *catuṣkoṭi* form, not a change of philosophical subject matter.',
    distractorAnalysis: {
      0: {
        trapName: 'New-Topic Assumption',
        whyTempting: 'Four extra items suggest four new subjects.',
        refutation: 'The Tathāgata tetralemma remains central in both 10- and 14-item lists.',
      },
      2: {
        trapName: 'Affirmative Resolution Myth',
        whyTempting: 'None.',
        refutation: 'All 14 remain *avyākṛta* ("undeclared").',
      },
      3: {
        trapName: 'Vinaya-Shift Error',
        whyTempting: 'None.',
        refutation: 'All 14 remain speculative metaphysical propositions.',
      },
    },
  },
  {
    id: 'bn-q090',
    number: 90,
    tier: 'Expert',
    subfield: 'avyakata-middle-way',
    topic: 'Sixty-Two Views Ending in Diṭṭhadhammanibbāna',
    sourceAnchor: 'DN 1 (Brahmajāla Sutta)',
    stem: 'Why is the inclusion of five "nibbāna here and now" (*diṭṭhadhammanibbānavāda*) theses as Views 58–62 in DN 1 (*Brahmajāla Sutta*) philosophically striking?',
    options: [
      'Because DN 1 shows that even theories explicitly claiming "liberation in this very life"—whether via maximal sensual gratification or mistaking the four *jhāna* absorptions for ultimate finality—remain *diṭṭhigata* traps if clung to as self-fulfillment',
      'Because DN 1 endorses sensual hedonism as the first stage of nibbāna',
      'Because the Buddha rejects present-life liberation entirely and postpones nibbāna strictly until after death',
      'Because Views 58–62 were inserted by medieval editors attacking Zen Buddhism',
    ],
    correctIndex: 0,
    correctExplanation:
      'Views 58–62 in DN 1 diagnose five pseudo-liberations: equating ultimate nibbāna here-and-now with (58) unbridled enjoyment of the five sensual cords, or (59–62) attaining the 1st, 2nd, 3rd, or 4th *jhāna*. Even deep meditative stillness becomes an eternalist or complacency trap inside the net if mistaken for the destruction of clinging and ignorance.',
    teachingTakeaway:
      'Real *sandiṭṭhika nibbāna* requires uprooting greed, hatred, and delusion—never settling for sensual bliss or even exalted *jhāna* bliss as final self-perfection.',
    distractorAnalysis: {
      1: {
        trapName: 'Hedonistic Endorsement Error',
        whyTempting: 'View 58 praises full sensual enjoyment.',
        refutation: 'DN 1 classifies View 58 inside the net of views born of craving and ignorance.',
      },
      2: {
        trapName: 'Postponed-Nibbāna Fallacy',
        whyTempting: 'Misreads rejecting *diṭṭhadhammanibbānavāda* as rejecting *diṭṭheva dhamme nibbāna*.',
        refutation: 'Arahants routinely realize nibbāna in this life (Iti 44 *sa-upādisesa*); DN 1 rejects *false identifications* of nibbāna with sensuality or temporary *jhāna*.',
      },
      3: {
        trapName: 'Zen-Polemic Anachronism',
        whyTempting: 'None.',
        refutation: 'DN 1 predates Chan/Zen by over a millennium and has a full Dīrgha Āgama (T 1 / DĀ 21) parallel.',
      },
    },
  },
  {
    id: 'bn-q091',
    number: 91,
    tier: 'Basic',
    subfield: 'buddhavacana-mahapadesa',
    topic: 'Fourfold Typology of Answering Questions',
    sourceAnchor: 'AN 4.42 (Pañhabyākaraṇa Sutta)',
    stem: 'In AN 4.42 (*Pañhabyākaraṇa Sutta*), which four ways of answering questions does the Buddha identify?',
    options: [
      'Categorically (*ekaṃsa*), analytically by distinguishing (*vibhajja*), by counter-questioning (*paṭipucchā*), and by setting aside (*ṭhapanīya*)',
      'Silently, poetically, violently, and mythologically',
      'Literally, allegorically, morally, and anagogically',
      'By caste rank, by royal decree, by astrology, and by majority ballot',
    ],
    correctIndex: 0,
    correctExplanation:
      'AN 4.42 enumerates the four canonical modes of philosophical reply: (1) *ekaṃsabyākaraṇīya* (direct yes/no, e.g., "Are all conditioned things impermanent?" → Yes), (2) *vibhajjabyākaraṇīya* (distinguishing cases, e.g., MN 99), (3) *paṭipucchābyākaraṇīya* (clarifying terms first via counter-question), and (4) *ṭhapanīya* (setting aside ill-formed questions, e.g., the *avyākata*).',
    teachingTakeaway:
      'AN 4.42 is the early Buddhist handbook of philosophical method—explaining why the Buddha is dogmatic on the Four Truths yet silent on *avyākata*.',
    distractorAnalysis: {
      1: {
        trapName: 'Irrationalist Foil',
        whyTempting: 'None.',
        refutation: 'Wholly uncanonical.',
      },
      2: {
        trapName: 'Medieval Christian Exegesis Intrusion',
        whyTempting: 'The famous fourfold sense of Scripture (*quadriga*).',
        refutation: 'Belongs to medieval European hermeneutics, not AN 4.42.',
      },
      3: {
        trapName: 'Socio-Political Foil',
        whyTempting: 'None.',
        refutation: 'Rejected throughout the Nikāyas.',
      },
    },
  },
  {
    id: 'bn-q092',
    number: 92,
    tier: 'Intermediate',
    subfield: 'four-noble-truths',
    topic: 'Noble Eightfold Path Divisions',
    sourceAnchor: 'SN 56.11; MN 44 (Cūḷavedalla Sutta)',
    stem: 'In MN 44 (*Cūḷavedalla Sutta*), how does Bhikkhunī Dhammadinnā organize the Noble Eightfold Path (Truth 4) under the three trainings (*tisso sikkhā*)?',
    options: [
      'She declares the Eightfold Path belongs solely to the training in concentration (*samādhi*)',
      'Right Speech, Action, and Livelihood = virtue (*sīla*); Right Effort, Mindfulness, and Concentration = concentration (*samādhi*); Right View and Right Intention = wisdom (*paññā*)',
      'Right View and Right Speech = virtue; Right Action and Right Mindfulness = wisdom; the rest = concentration',
      'She states the three trainings replace the Eightfold Path once one becomes a monastic',
    ],
    correctIndex: 1,
    correctExplanation:
      'Dhammadinnā teaches Visākha in MN 44 that the three trainings (*sīla, samādhi, paññā*) do not precede or contain the Eightfold Path arbitrarily—rather, the Eightfold Path *includes* the three trainings: Speech/Action/Livelihood = *sīlakkhandha*; Effort/Mindfulness/Concentration = *samādhikkhandha*; View/Intention = *paññākkhandha*.',
    teachingTakeaway:
      'Notice *paññā* (Right View & Intention) stands at the head of the Eightfold Path list, guiding ethical conduct (*sīla*) and meditative focus (*samādhi*) in a mutually reinforcing loop.',
    distractorAnalysis: {
      0: {
        trapName: 'Meditation-Only Reduction',
        whyTempting: 'Modern mindfulness movements sometimes reduce Buddhism to concentration.',
        refutation: 'MN 44 explicitly integrates ethics, concentration, and wisdom across all eight factors.',
      },
      2: {
        trapName: 'Factor Scramble',
        whyTempting: 'Mixes the exact eight factors across wrong headings.',
        refutation: 'Right View and Right Intention form *paññā*, while Speech, Action, and Livelihood form *sīla*.',
      },
      3: {
        trapName: 'Replacement Myth',
        whyTempting: 'Assumes the two lists are rival systems.',
        refutation: 'Dhammadinnā explicitly maps one onto the other (*ariye aṭṭhaṅgike magge tayo khandhā saṅgahitā*).',
      },
    },
  },
  {
    id: 'bn-q093',
    number: 93,
    tier: 'Advanced',
    subfield: 'four-noble-truths',
    topic: 'Nibbāna as Cessation of Greed, Hatred, Delusion',
    sourceAnchor: 'SN 38.1 (Nibbānapañhā Sutta)',
    stem: 'In SN 38.1 (*Jambukhādaka Saṃyutta*), when the wanderer Jambukhādaka asks Sāriputta directly, "What is nibbāna?", what concise definition does Sāriputta give?',
    options: [
      '"Eternal survival of a luminous soul in the highest Brahma realm"',
      '"The destruction of lust (rāgakkhayo), the destruction of hatred (dosakkhayo), and the destruction of delusion (mohakkhayo)—this is called nibbāna"',
      '"Total annihilation of physical space and all sentient beings simultaneously"',
      '"Complete indifference to whether others suffer or flourish"',
    ],
    correctIndex: 1,
    correctExplanation:
      'In SN 38.1 (and repeated identically in SN 38.2 for *arahatta*), Sāriputta answers without mystical obfuscation: *"Yā kho āvuso rāgakkhayo dosakkhayo mohakkhayo, idaṃ vuccati nibbānan ti"* ("The destruction of greed, hatred, and delusion: this is called nibbāna"), and names the Noble Eightfold Path as the way leading directly to its realization.',
    teachingTakeaway:
      'Keep SN 38.1 close alongside Ud 8.3: *nibbāna* is simultaneously the unconditioned escape (*asaṅkhata*) AND the concrete psychological extinction of *rāga, dosa, moha*.',
    distractorAnalysis: {
      0: {
        trapName: 'Brahmaloka Confusion',
        whyTempting: 'Conflates *nibbāna* with highest cosmic rebirth.',
        refutation: 'Even Brahma realms remain within *saṃsāra*.',
      },
      2: {
        trapName: 'Cosmic-Annihilation Caricature',
        whyTempting: 'Confuses ending *kilesas* with ending the physical universe.',
        refutation: 'Destruction of *rāga, dosa, moha* leaves an awakened sage compassionately teaching for decades.',
      },
      3: {
        trapName: 'Cold-Apathy Misread',
        whyTempting: 'Mistakes non-hatred and non-attachment for callous indifference.',
        refutation: 'Ending *dosa* (ill-will) unlocks boundless *mettā* and *karuṇā*, never callousness.',
      },
    },
  },
  {
    id: 'bn-q094',
    number: 94,
    tier: 'Intermediate',
    subfield: 'five-aggregates',
    topic: 'Six Conditions Defining Upādāna-Free Arahantship',
    sourceAnchor: 'MN 109 (Mahāpuṇṇama Sutta)',
    stem: 'In MN 109, how do all five aggregates come to have their root in desire (*chanda*), and how does liberation occur?',
    options: [
      'Each aggregate is rooted in desire (*chandamūlakā*), produced by contact (*phassa* for feeling/perception/formations, *nāmarūpa* for consciousness, *four great elements* for form), and liberation happens when clinging (*upādāna*) and all *I-making/mine-making* (*ahaṅkāra-mamaṅkāra*) toward them cease',
      'Each aggregate is rooted in a permanent cosmic self (*attā*) that gradually dissolves into space',
      'Only *viññāṇa* has a condition (*nāmarūpa*), whereas the other four aggregates are uncaused',
      'Clinging is identical with the aggregates themselves, so liberation requires dying immediately',
    ],
    correctIndex: 0,
    correctExplanation:
      'In MN 109, the Buddha systematically answers a monk’s full battery of structural questions: (1) all five *upādānakkhandhas* are rooted in *chanda* (desire/craving); (2) *upādāna* is neither identical to the aggregates nor wholly apart from them—rather *chandarāga* (desire-and-lust) toward them constitutes *upādāna*; (3) *mahābhūta* conditions *rūpa*, *phassa* conditions *vedanā/saññā/saṅkhārā*, and *nāmarūpa* conditions *viññāṇa*; and (4) releasing *ahaṅkāra-mamaṅkāra-mānānusaya* liberates the mind.',
    teachingTakeaway:
      'Notice MN 109’s jewel of precision: clinging (*upādāna*) is neither the aggregate itself nor a separate sixth thing—it is specifically *chandarāga* (desire-and-lust) directed at the aggregates.',
    distractorAnalysis: {
      1: {
        trapName: 'Eternal-Root Projection',
        whyTempting: 'Replaces *chanda* with *attā*.',
        refutation: 'Explicitly contradicted by MN 109’s *"chandamūlakā"* diagnosis.',
      },
      2: {
        trapName: 'Partial Conditionality Error',
        whyTempting: 'Remembers *nāmarūpa → viññāṇa* correctly but forgets the others.',
        refutation: 'MN 109 explicitly gives exact conditions for all five aggregates (elements → *rūpa*; *phassa* → *vedanā/saññā/saṅkhārā*; *nāmarūpa* → *viññāṇa*).',
      },
      3: {
        trapName: 'Aggregate-Clinging Identity Error',
        whyTempting: 'A monk in MN 109 literally asks whether clinging *is* the aggregates or apart from them!',
        refutation: 'The Buddha explicitly rejects that identity: *"Na kho bhikkhu taññeva upādānaṃ te pañcupādānakkhandhā... yo tattha chandarāgo taṃ tattha upādānaṃ."* ',
      },
    },
  },
  {
    id: 'bn-q095',
    number: 95,
    tier: 'Expert',
    subfield: 'five-aggregates',
    topic: 'Upādāna Is Desire-and-Lust, Not the Aggregates Themselves',
    sourceAnchor: 'SN 22.82 (Puṇṇama Sutta) / MN 109',
    stem: 'Why is the Buddha’s reply in SN 22.82 / MN 109—"Clinging is neither identical with the five clinging aggregates nor wholly separate from them; rather, the desire-and-lust (*chandarāga*) therein is the clinging"—crucial for Buddhist soteriology?',
    options: [
      'Because if clinging were identical with the aggregates, an arahant could never live without clinging; and if clinging existed wholly apart from the aggregates, one could abandon clinging without transforming how one relates to body and mind',
      'Because it proves desire-and-lust is an eternal unconditioned element',
      'Because it allows monks to keep sensual lust as long as they reject philosophical theories',
      'Because it proves the five aggregates are really just one single aggregate',
    ],
    correctIndex: 0,
    correctExplanation:
      'By defining *upādāna* functionally as *chandarāga* directed toward the five aggregates, the Buddha preserves both (a) the possibility of living liberation (*sa-upādisesa nibbāna*—the aggregates continue while *chandarāga* ceases) and (b) non-dual immanence of liberation (you dismantle clinging right inside your lived relation to the aggregates, not in an otherworldly sphere).',
    teachingTakeaway:
      '*Upādāna* is not a glue-substance separate from mind/body, nor identical to mind/body—it is the *posture of chandarāga* toward mind/body.',
    distractorAnalysis: {
      1: {
        trapName: 'Reified-Chandarāga Trap',
        whyTempting: 'None.',
        refutation: '*Chandarāga* is a conditioned defilement abandoned at arahantship.',
      },
      2: {
        trapName: 'Libertine Split',
        whyTempting: 'Misreads separating *upādāna* from aggregates.',
        refutation: 'Dropping *chandarāga* directly terminates sensual lust.',
      },
      3: {
        trapName: 'Aggregate Collapse',
        whyTempting: 'None.',
        refutation: 'MN 109 carefully maintains all five functional categories.',
      },
    },
  },
  {
    id: 'bn-q096',
    number: 96,
    tier: 'Intermediate',
    subfield: 'three-marks',
    topic: 'The Four Perversions vs. Direct Knowledge',
    sourceAnchor: 'AN 4.49 (Vipallāsa Sutta)',
    stem: 'In AN 4.49 (*Vipallāsa Sutta*), which three distinct cognitive faculties are said to suffer from the four inversions (*vipallāsa*)?',
    options: [
      'Perception (*saññā*), thought (*citta*), and view (*diṭṭhi*)',
      'Eye, ear, and nose',
      'Past, present, and future',
      'Earth, water, and fire',
    ],
    correctIndex: 0,
    correctExplanation:
      'AN 4.49 explicitly diagnoses *saññā-vipallāsa* (distortion of perception), *citta-vipallāsa* (distortion of thought/mood), and *diṭṭhi-vipallāsa* (distortion of doctrinal view) across the four errors: taking *anicca* as *nicca*, *dukkha* as *sukha*, *anattā* as *attā*, and *asubha* as *subha*.',
    teachingTakeaway:
      'Notice the clinical progression: distorted perceptual framing (*saññā*) feeds distorted thoughts (*citta*), which crystallize into dogmatic views (*diṭṭhi*).',
    distractorAnalysis: {
      1: {
        trapName: 'Sense-Organ Substitution',
        whyTempting: 'Only three of six senses.',
        refutation: 'AN 4.49 specifically names *saññā, citta, diṭṭhi*.',
      },
      2: {
        trapName: 'Three Times Confusion',
        whyTempting: 'Temporal triads recur often.',
        refutation: 'Not the three faculties of *vipallāsa* in AN 4.49.',
      },
      3: {
        trapName: 'Elements Fragment',
        whyTempting: 'Incomplete element list.',
        refutation: 'Unrelated to AN 4.49.',
      },
    },
  },
  {
    id: 'bn-q097',
    number: 97,
    tier: 'Basic',
    subfield: 'dependent-co-arising',
    topic: 'Meaning of Viññāṇa in SN 12.2',
    sourceAnchor: 'SN 12.2 (Vibhaṅga Sutta)',
    stem: 'How does the Paṭiccasamuppāda-vibhaṅga Sutta (SN 12.2) define the third link, consciousness (*viññāṇa*)?',
    options: [
      'As the six classes of sense-consciousness: eye-, ear-, nose-, tongue-, body-, and mind-consciousness',
      'As an eternal, unchanging witness-soul transcending the six senses',
      'As a universal cosmic memory bank shared telepathically by all humans',
      'As purely unconscious reflex muscle spasms during sleep',
    ],
    correctIndex: 0,
    correctExplanation:
      'SN 12.2 defines Link 3 (*viññāṇa*) briskly and concretely as the six classes of consciousness (*cha viññāṇakāyā*): *cakkhuviññāṇa, sotaviññāṇa, ghānaviññāṇa, jivhāviññāṇa, kāyaviññāṇa,* and *manoviññāṇa*—keeping dependent co-arising firmly tethered to embodied sensory-mental experience.',
    teachingTakeaway:
      'Whenever later traditions speculate about cosmic mind, remember SN 12.2’s own literal definition of *viññāṇa*: the six sensory-mental consciousnesses.',
    distractorAnalysis: {
      1: {
        trapName: 'Witness-Soul Projection',
        whyTempting: 'Upaniṣadic *vijñāna* often carries eternalist overtones.',
        refutation: 'SN 12.2 ties *viññāṇa* strictly to the six impermanent sense channels.',
      },
      2: {
        trapName: 'Jungian/Collective-Mind Anachronism',
        whyTempting: 'Sounds deep and universal.',
        refutation: 'Wholly absent from SN 12.2.',
      },
      3: {
        trapName: 'Reflex-Mechanism Foil',
        whyTempting: 'None.',
        refutation: 'The six *viññāṇakāyā* are conscious sensory/mental discernments.',
      },
    },
  },
  {
    id: 'bn-q098',
    number: 98,
    tier: 'Advanced',
    subfield: 'dependent-co-arising',
    topic: 'Four Nutriments (Āhāra) Sustaining Life and Rebirth',
    sourceAnchor: 'SN 12.11 (Āhāra Sutta); MN 38',
    stem: 'In SN 12.11 and MN 38, which four nutriments (*cattāro āhārā*) sustain beings who have come to be and assist those seeking birth, and what is identified as their common root?',
    options: [
      'Edible food, contact (*phassa*), mental volition (*manosañcetanā*), and consciousness (*viññāṇa*)—all four rooted in craving (*taṇhā*)',
      'Air, water, sunlight, and Vedic hymns—all rooted in Brahmā',
      'Belief, ritual, caste duty, and ascetic fasting—all rooted in *sīlabbata*',
      'Form, feeling, perception, and space—all rooted in *nibbāna*',
    ],
    correctIndex: 0,
    correctExplanation:
      'SN 12.11 (and MN 9 / MN 38) enumerates the four nutriments (*āhārā*): coarse/subtle material food (*kabaḷīkāro āhāro*), contact (*phassa*), mental volition (*manosañcetanā*), and consciousness (*viññāṇa*). Tracing them upstream yields: four nutriments → *taṇhā* → *vedanā* → *phassa* → *saḷāyatana* → *nāmarūpa* → *viññāṇa* → *saṅkhārā* → *avijjā*!',
    teachingTakeaway:
      'Note how SN 12.11’s *āhāra* analysis maps an entire alternative gateway into *paṭiccasamuppāda* centered on what sustains existential hunger.',
    distractorAnalysis: {
      1: {
        trapName: 'Ecological-Theistic Hybrid',
        whyTempting: 'Water/air/sunlight sustain biological organisms.',
        refutation: 'Misses the psychological nutriments (*phassa, manosañcetanā, viññāṇa*) of SN 12.11.',
      },
      2: {
        trapName: 'Brahmanical Dharma Substitute',
        whyTempting: 'Social duties sustain Vedic society.',
        refutation: 'Unrelated to SN 12.11’s psychological-biological *āhāras*.',
      },
      3: {
        trapName: 'Mixed Categories Error',
        whyTempting: 'Familiar Pali terms.',
        refutation: '*Nibbāna* never generates saṃsāric nutriments; *taṇhā* does.',
      },
    },
  },
  {
    id: 'bn-q099',
    number: 99,
    tier: 'Intermediate',
    subfield: 'ayatanas-dhatus',
    topic: 'Eighteen Mental Explorations (Manopavicāra)',
    sourceAnchor: 'MN 137 (Saḷāyatanavibhaṅga Sutta)',
    stem: 'In the Saḷāyatanavibhaṅga Sutta (MN 137), how does the Buddha classify the eighteen mental explorations (*aṭṭhārasa manopavicārā*) across the six sense spheres?',
    options: [
      'Six sense doors multiplied by three hedonic reactions—exploring objects conducive to gladness (*somanassa*), grief (*domanassa*), or equanimity (*upekkhā*)',
      'Eighteen astrological constellations ruling the six sense faculties',
      'Six elements multiplied by three past lifetimes',
      'Nine pleasant and nine painful physical illnesses',
    ],
    correctIndex: 0,
    correctExplanation:
      'MN 137 provides an extraordinary phenomenology of cognitive-affective habits: seeing a form, hearing a sound, smelling an odor, tasting a flavor, touching a tangible, or cognizing a mental object (*6 doors*), one examines/pursues objects yielding gladness (*somanassa*), grief (*domanassa*), or equanimity (*upekkhā*), producing 6 × 3 = 18 *manopavicārā*—then further dividing each into worldly (*gehasita*) vs. renunciant (*nekkhammasita*) modes!',
    teachingTakeaway:
      'Notice the surgical nuance in MN 137: even *grief* (*domanassa*) can be *nekkhammasita* (healthy distress at failing yet to attain liberation, motivating practice), whereas worldly equanimity (*gehasitā upekkhā*) is mere dull ignorance.',
    distractorAnalysis: {
      1: {
        trapName: 'Astrological Fabrication',
        whyTempting: 'None.',
        refutation: 'MN 137 is pure six-sense cognitive psychology.',
      },
      2: {
        trapName: 'Arithmetic Guess',
        whyTempting: '6 × 3 = 18.',
        refutation: 'It is 6 sense doors × 3 affective modes (*somanassa, domanassa, upekkhā*), not elements × lifetimes.',
      },
      3: {
        trapName: 'Medical Distractor',
        whyTempting: '9 + 9 = 18.',
        refutation: 'Unrelated to *manopavicāra* in MN 137.',
      },
    },
  },
  {
    id: 'bn-q100',
    number: 100,
    tier: 'Expert',
    subfield: 'avyakata-middle-way',
    topic: 'Sixty-Two Views vs. Eightfold Noble Insight',
    sourceAnchor: 'MN 76 (Sandaka Sutta); DN 1',
    stem: 'In MN 76 (*Sandaka Sutta*), why does Ānanda classify not only Makkhali Gosāla’s fatalism and Ajita Kesakambalī’s materialism as "unworthy of living the spiritual life (*abrahmacariyavāsa*)," but also extreme eternalist claims of infallible omniscience?',
    options: [
      'Because claiming permanent omniscient knowledge without error (*sabbaññū sabbadassāvī* at every moment even while asleep or begging) clashes with empirical observation of everyday errors, whereas true spiritual teachers distinguish what is verifiable from speculative boasting',
      'Because Ānanda taught that all knowledge is impossible and only blind devotion saves',
      'Because Makkhali Gosāla taught the Four Noble Truths imperfectly',
      'Because MN 76 rejects ethics in favor of pure skepticism',
    ],
    correctIndex: 0,
    correctExplanation:
      'In MN 76, Ānanda contrasts four *abrahmacariyavāsā* (ways negating the holy life: Ajita’s annihilationism, Pūraṇa’s non-action, Makkhali’s fatalism, Pakudha’s seven eternal elements) with four *anassāsikāni brahmacariyāni* (unsatisfying/uninspiring spiritual claims, starting with teachers boasting constant unbroken omniscience—e.g. Nigaṇṭha Nātaputta—who nevertheless walk into empty houses, ask people’s names, and get bitten by dogs).',
    teachingTakeaway:
      'Early Buddhism couples its critique of *sassata* and *uccheda* with fierce empirical honesty—mocking dogmatic claims of uninterrupted mechanical omniscience (compare MN 71 *Tevijjavacchagotta Sutta*).',
    distractorAnalysis: {
      1: {
        trapName: 'Fideistic Overcorrection',
        whyTempting: 'None.',
        refutation: 'MN 76 highlights verifiable direct realization (*sayam abhiññā sacchikatvā*), never blind devotion.',
      },
      2: {
        trapName: 'Śramaṇa Conflation',
        whyTempting: 'Makkhali was a contemporary śramaṇa.',
        refutation: 'Makkhali taught *ahetu-appaccaya* / *niyati* fatalism, directly opposed to the Four Noble Truths.',
      },
      3: {
        trapName: 'Skeptical Distortion',
        whyTempting: 'Critiquing rival teachers sounds skeptical.',
        refutation: 'MN 76 concludes by praising the Buddha’s verifiable path of *sīla, samādhi,* and *tevijjā*.',
      },
    },
  },
  {
    id: 'bn-q101',
    number: 101,
    tier: 'Intermediate',
    subfield: 'buddhavacana-mahapadesa',
    topic: 'Criteria for Authentic Dhamma-Exposition (MN 103)',
    sourceAnchor: 'MN 103 (Kinti Sutta)',
    stem: 'In the Kinti Sutta (MN 103), how does the Buddha instruct monks to handle apparent disagreements over phrasing (*byañjana*) versus meaning (*attha*) regarding core teachings like the thirty-seven wings of awakening?',
    options: [
      'Expel immediately any monk whose phrasing differs by a single syllable',
      'Distinguish whether the dispute concerns mere phrasing (*byañjana*) or actual meaning (*attha*); resolve phrasing discrepancies charitably in harmony, and never fracture the saṅgha over minor verbal variants when core meaning aligns',
      'Leave all meaning disputes unresolved because words cannot convey meaning',
      'Replace Pāli oral recitation with regional folk ballads',
    ],
    correctIndex: 1,
    correctExplanation:
      'In MN 103, the Buddha sets out a subtle 2 × 2 diagnostic matrix (*same meaning/different phrasing*, *different meaning/same phrasing*, etc.): where monks agree on *attha* (meaning, e.g., the 37 *bodhipakkhiya-dhammas*) and differ only in *byañjana* (phrasing), the difference is trivial and settled peacefully; where they differ in *attha*, one approaches the dissenter gently without anger to clarify meaning.',
    teachingTakeaway:
      'Early oral transmission tolerated minor phrasing flexibility (*byañjana*) across dialects precisely while safeguarding doctrinal meaning (*attha*).',
    distractorAnalysis: {
      0: {
        trapName: 'Verbal Fundamentalism',
        whyTempting: 'Rigid memorization sounds faithful.',
        refutation: 'MN 103 explicitly advises gentleness and charity over minor *byañjana* differences.',
      },
      2: {
        trapName: 'Linguistic Nihilism',
        whyTempting: 'Retrojects radical anti-language mysticism.',
        refutation: 'MN 103 carefully preserves precise doctrinal *attha* across the 37 aids to awakening.',
      },
      3: {
        trapName: 'Secularization Anachronism',
        whyTempting: 'None.',
        refutation: 'Uncanonical; Vinaya Cullavagga V.33 allows teaching in one’s own dialect (*sakāya niruttiyā*) precisely to preserve *Buddhavacana* meaning.',
      },
    },
  },
  {
    id: 'bn-q102',
    number: 102,
    tier: 'Advanced',
    subfield: 'buddhavacana-mahapadesa',
    topic: 'Nītārtha vs. Neyyārtha Hermeneutics in AN 2.25',
    sourceAnchor: 'AN 2.25 (Neyyattha Sutta)',
    stem: 'Which canonical rule in the Aṅguttara Nikāya (AN 2.25) warns against misinterpreting discourses whose meaning requires drawing out (*neyyattha*) versus those whose meaning is already definitive (*nītattha*)?',
    options: [
      'Two types of people misrepresent the Tathāgata: one who presents a *neyyattha* discourse as *nītattha*, and one who presents a *nītattha* discourse as *neyyattha*',
      'Only *neyyattha* discourses contain truth, whereas *nītattha* discourses are defective',
      'All Suttas are *neyyattha* and only Abhidhamma is *nītattha*',
      'Laypeople hear *nītattha* teachings while monks receive *neyyattha* allegories',
    ],
    correctIndex: 0,
    correctExplanation:
      'AN 2.24–25 (*Abhāsita* & *Neyyattha Suttas*) lay down the foundational Nikāya rule of hermeneutics: misrepresenting the Tathāgata occurs when one confuses what the Buddha spoke vs. did not speak, or confuses a teaching whose meaning requires interpretation (*neyyattha*, e.g., conventional person-talk like *loka-sāmaññā*) with one whose meaning is explicit/definitive (*nītattha*, e.g., *anattā* and *anicca*).',
    teachingTakeaway:
      'The famous Mahāyāna/Scholastic *nītārtha vs. neyārtha* distinction originates squarely inside AN 2.25.',
    distractorAnalysis: {
      1: {
        trapName: 'Inverted Priority',
        whyTempting: 'Switches the two Sanskrit/Pali terms.',
        refutation: 'Both kinds are authentic *Buddhavacana*; misrepresentation occurs when one swaps their hermeneutical status.',
      },
      2: {
        trapName: 'Abhidhamma-Monopoly Retrojection',
        whyTempting: 'Later Theravāda commentaries often treat Sutta as *neyyattha/vohāra* and Abhidhamma as *nītattha/paramattha*.',
        refutation: 'AN 2.25 itself sits inside the Sutta Piṭaka and applies *nītattha* directly to explicit Sutta passages.',
      },
      3: {
        trapName: 'Social-Tier Inversion',
        whyTempting: 'None.',
        refutation: 'AN 2.25 does not stratify *nītattha/neyyattha* by lay vs. monastic status.',
      },
    },
  },
  {
    id: 'bn-q103',
    number: 103,
    tier: 'Basic',
    subfield: 'four-noble-truths',
    topic: 'Right View as Foremost Factor of Truth 4',
    sourceAnchor: 'MN 117 (Mahācattārīsaka Sutta); SN 45.1',
    stem: 'In MN 117 (*Mahācattārīsaka Sutta*), why is Right View (*sammādiṭṭhi*) declared the "forerunner" (*pubbaṅgama*) of the Noble Eightfold Path?',
    options: [
      'Because one must first understand what constitutes wrong view, wrong intention, wrong speech, etc., and right view, right intention, etc., so every remaining factor functions harmoniously toward liberation',
      'Because holding Right View intellectually eliminates the need to practice Right Action or Right Concentration',
      'Because Right View comes chronologically last after attaining the fourth jhāna',
      'Because Right View applies exclusively to monastic debates',
    ],
    correctIndex: 0,
    correctExplanation:
      'MN 117 explains *"sammādiṭṭhi pubbaṅgamā"* cleanly: Right View discerns wrong view vs. right view (distinguishing mundane right view affirming karma/generosity from supramundane *lokuttara* right view penetrating the Four Noble Truths), and thereby guides Right Intention, Speech, Action, Livelihood, Effort, and Mindfulness in circling around Right Concentration.',
    teachingTakeaway:
      'The Eightfold Path is not an ethical laundry list; *sammādiṭṭhi* acts as the compass orienting every moral and meditative factor.',
    distractorAnalysis: {
      1: {
        trapName: 'Intellectualist Exemption',
        whyTempting: 'Assumes being "forerunner" means "sufficient by itself."',
        refutation: 'MN 117 explicitly teaches a dynamic mutual synergy of View, Effort, and Mindfulness supporting every factor.',
      },
      2: {
        trapName: 'Reversed Sequence Error',
        whyTempting: 'Wisdom (*paññā*) does mature fully after *samādhi*.',
        refutation: 'Initial *sammādiṭṭhi* still leads at the start as *pubbaṅgama* before maturing into full liberating wisdom.',
      },
      3: {
        trapName: 'Scholastic Narrowing',
        whyTempting: 'None.',
        refutation: 'MN 117 explicitly addresses mundane ethical right view relevant to all beings alongside supramundane insight.',
      },
    },
  },
  {
    id: 'bn-q104',
    number: 104,
    tier: 'Intermediate',
    subfield: 'four-noble-truths',
    topic: 'Mundane vs. Supramundane Right View in MN 117',
    sourceAnchor: 'MN 117 (Mahācattārīsaka Sutta)',
    stem: 'What distinction does MN 117 (*Mahācattārīsaka Sutta*) draw between the two levels of Right View (*sammādiṭṭhi*)?',
    options: [
      'Mundane right view (*sāsavā puññabhāgiyā*) affirms moral efficacy, generosity, kamma, and rebirth; supramundane right view (*ariyā anāsavā lokuttarā*) is the taintless wisdom factor of the Noble Path penetrating the Four Noble Truths',
      'Mundane right view believes in an eternal soul, while supramundane right view denies ethics',
      'Mundane right view is false, while only supramundane right view is ethical',
      'There is only one level of Right View recognized in the Majjhima Nikāya',
    ],
    correctIndex: 0,
    correctExplanation:
      'MN 117 carefully preserves ethical realism while distinguishing tiers of liberation: *sāsavā* (with taints, siding with merit) right view affirms giving, sacrifice, fruits of good and bad deeds, mother and father, and wise ascetics; *anāsavā lokuttarā* right view is the direct wisdom (*paññindriya*) of the Noble Eightfold Path.',
    teachingTakeaway:
      'Notice how MN 117 honors everyday ethical kamma-belief as genuine *sammādiṭṭhi* (meritorious) without confusing it with taintless liberating insight.',
    distractorAnalysis: {
      1: {
        trapName: 'Soul-vs.-Antinomian Distortion',
        whyTempting: 'Splits ethics from awakening clumsily.',
        refutation: 'Mundane right view never includes eternal *attā*, and supramundane right view never rejects ethics.',
      },
      2: {
        trapName: 'Devaluation of Merit',
        whyTempting: 'Overstates "tainted" (*sāsava*) as "false."',
        refutation: 'MN 117 explicitly names it *sammādiṭṭhi* ("Right View") and *puññabhāgiyā upadhivepakkā* (ripening in wholesome rebirth/support).',
      },
      3: {
        trapName: 'Flat-Taxonomy Error',
        whyTempting: 'Misses MN 117’s signature two-tier architecture.',
        refutation: 'The entire structure of MN 117 distinguishes *sāsava* vs. *anāsava* across five path factors.',
      },
    },
  },
  {
    id: 'bn-q105',
    number: 105,
    tier: 'Expert',
    subfield: 'four-noble-truths',
    topic: 'Six Methods to Abandon Āsavas (MN 2)',
    sourceAnchor: 'MN 2 (Sabbāsava Sutta)',
    stem: 'In the Sabbāsava Sutta (MN 2), which exact category of *āsavas* is abandoned specifically by "seeing" (*dassanā pahātabbā*) rather than by restraint or endurance?',
    options: [
      'Unwise attention regarding "Did I exist in the past? What am I? What will I become?", culminating in the six self-views ("I have a self" / "No self" / "By self I perceive self") and the first three fetters (*sakkāyadiṭṭhi, vicikicchā, sīlabbataparāmāsa*)',
      'Physical hunger and cold weather endured during forest alms-rounds',
      'Sensual pleasure experienced during the fourth jhāna',
      'Only the final tenth fetter of subtle ignorance (*avijjāsava*)',
    ],
    correctIndex: 0,
    correctExplanation:
      'MN 2 organizes overcoming the *āsavas* into seven practical strategies, opening with *dassanā pahātabbā* ("to be abandoned by seeing"): dropping obsessive ego-speculation (*"Was I? Am I? Shall I be?"*) and the six views of self (*"I have a self," "I have no self,"* etc.), thereby penetrating the Four Noble Truths and abandoning the first three fetters (*sakkāyadiṭṭhi, vicikicchā, sīlabbataparāmāsa*).',
    teachingTakeaway:
      'Look closely at MN 2’s list of six self-views: even *"I have a non-self"* / *"I have no self"* (*natthi me attā*) when grasped as an obsessive ego-stance is abandoned by seeing!',
    distractorAnalysis: {
      1: {
        trapName: 'Method-Swap Error',
        whyTempting: 'Cold, heat, hunger, and gadflies appear in MN 2.',
        refutation: 'Those are overcome by *adhivāsanā* (endurance), the fourth method in MN 2, not *dassanā*.',
      },
      2: {
        trapName: 'Jhāna Confabulation',
        whyTempting: 'None.',
        refutation: 'Sensual pleasures drop in *jhāna* itself, and the fourth *jhāna* is free of pleasure (*sukha*).',
      },
      3: {
        trapName: 'Final-Fetter Conflation',
        whyTempting: 'Confuses stream-entry *dassana* with final *bhāvanā*.',
        refutation: 'MN 2 explicitly assigns the first three fetters to *dassanā* (seeing at stream-entry) and *bhāvanā* (cultivation) to the enlightenment factors completing eradication.',
      },
    },
  },
  {
    id: 'bn-q106',
    number: 106,
    tier: 'Basic',
    subfield: 'five-aggregates',
    topic: 'Summary of Truth 1: Pañcupādānakkhandha',
    sourceAnchor: 'SN 56.11; SN 22.48',
    stem: 'How does the First Noble Truth in SN 56.11 conclude its enumeration of dukkha ("in brief... are dukkha")?',
    options: [
      '"In brief, the five aggregates of clinging (saṅkhittena pañcupādānakkhandhā) are dukkha"',
      '"In brief, the entire physical universe is an evil trap created by Māra"',
      '"In brief, only painful bodily sensations are dukkha"',
      '"In brief, existence itself should be violently hated"',
    ],
    correctIndex: 0,
    correctExplanation:
      'After listing birth, aging, sickness, death, association with the unloved, separation from the loved, and not getting what one wants, SN 56.11 culminates: *"saṅkhittena pañcupādānakkhandhā dukkhā"*—identifying the five *appropriated/clinging* aggregates as the comprehensive locus of dukkha.',
    teachingTakeaway:
      'Always retain the word *upādāna* in *"pañcupādānakkhandhā"*: clinging—not bare living—turns the five aggregates into dukkha.',
    distractorAnalysis: {
      1: {
        trapName: 'Gnostic Dualism Projection',
        whyTempting: 'Frames world-matter as demonic.',
        refutation: 'Early Buddhism never attributes world-creation to Māra.',
      },
      2: {
        trapName: 'Pain-Only Reduction',
        whyTempting: 'Reduces *dukkha* to Truth 1’s first tier (*dukkha-dukkhatā*).',
        refutation: 'Separation from the loved and *pañcupādānakkhandha* go far beyond physical pain.',
      },
      3: {
        trapName: 'Aversion-Distractor',
        whyTempting: 'Misreads *nibbidā* (disenchantment) as hatred.',
        refutation: 'Hatred (*dosa*) is itself an unwholesome root to be extinguished.',
      },
    },
  },
  {
    id: 'bn-q107',
    number: 107,
    tier: 'Intermediate',
    subfield: 'five-aggregates',
    topic: 'Six-Sense Origin of the Five Aggregates (MN 109)',
    sourceAnchor: 'MN 109 (Mahāpuṇṇama Sutta)',
    stem: 'According to MN 109, what are the proximate physical/cognitive causes (*hetu, paccaya*) for the manifestation (*paññāpanā*) of each of the five aggregates?',
    options: [
      'Four great elements for *rūpa*; contact (*phassa*) for *vedanā, saññā, saṅkhārā*; and name-and-form (*nāmarūpa*) for *viññāṇa*',
      'Only past-life karma for all five without present conditions',
      'Brahmā’s will for *rūpa* and *viññāṇa*, and chance for *vedanā*',
      'Unconditioned *nibbāna* generating all five equally',
    ],
    correctIndex: 0,
    correctExplanation:
      'In MN 109, the Buddha gives a crisp causal breakdown for the manifestation (*paññāpanāya*) of the five aggregates: the four great elements (*cattāro mahābhūtā*) condition *rūpakkhandha*; contact (*phassa*) conditions *vedanākkhandha, saññākkhandha,* and *saṅkhārakkhandha*; and *nāmarūpa* conditions *viññāṇakkhandha*.',
    teachingTakeaway:
      'MN 109 elegantly bridges the Five Aggregates (SN 22) directly into Dependent Co-Arising (SN 12) via *mahābhūta, phassa,* and *nāmarūpa*.',
    distractorAnalysis: {
      1: {
        trapName: 'Pubbekatahetu Error',
        whyTempting: 'Karma does play a background role across lives.',
        refutation: 'MN 109 explicitly names *present* causal supports (*mahābhūta, phassa, nāmarūpa*), consistent with AN 3.61.',
      },
      2: {
        trapName: 'Theistic-Random Hybrid',
        whyTempting: 'None.',
        refutation: 'Both divine creation and randomness are rejected in AN 3.61.',
      },
      3: {
        trapName: 'Asaṅkhata Confusion',
        whyTempting: 'None.',
        refutation: '*Nibbāna* is unconditioned and never generates *saṃsāric* aggregates.',
      },
    },
  },
  {
    id: 'bn-q108',
    number: 108,
    tier: 'Advanced',
    subfield: 'five-aggregates',
    topic: 'Floating Consciousness & Clinging in SN 22.53',
    sourceAnchor: 'SN 22.53 (Upaya Sutta)',
    stem: 'In SN 22.53 (*Upaya Sutta*), why does the Buddha declare that "one who approaches (*upayo*) is unliberated; one who does not approach (*anupayo*) is liberated" regarding consciousness (*viññāṇa*)?',
    options: [
      'Because consciousness requires the other four aggregates (form, feeling, perception, formations) as a standing-place/home (*viññāṇaṭṭhiti*); when passion (*rāga*) toward those four is abandoned, the object-support is cut off and consciousness becomes unestablished (*appatiṭṭhita*), non-growing, and liberated',
      'Because consciousness must ascend out of the body into an eternal seventh heaven',
      'Because consciousness destroys the body while remaining permanent itself',
      'Because *anupayo* means refusing to speak or eat',
    ],
    correctIndex: 0,
    correctExplanation:
      'SN 22.53–54 explain that consciousness standing engaged (*tiṭṭhamānaṃ*) finds footing/object-support (*ārammaṇa, patiṭṭhā*) in *rūpa, vedanā, saññā,* and *saṅkhārā* accompanied by delight (*nandī*). When lust (*rāga*) for those four aggregates is abandoned, the footing/object is severed, so consciousness ceases to grow (*avirūḷha*), constructs no new becoming (*anabhisaṅkhacca*), and is completely liberated (*vimutta*).',
    teachingTakeaway:
      'Notice the ecological symbiosis among the five aggregates in SN 22.53–54: *viññāṇa* doesn’t float magically; it feeds on delight in the other four aggregates (comparing them to seeds planted in earth and watered by *nandīrāga*).',
    distractorAnalysis: {
      1: {
        trapName: 'Astral-Ascent Myth',
        whyTempting: 'Imagines "unestablished consciousness" flying upward.',
        refutation: 'SN 22.53 explicitly connects *appatiṭṭhita* with non-growth and cooling (*parinibbāyati*), not spatial travel.',
      },
      2: {
        trapName: 'Eternal-Witness Relapse',
        whyTempting: 'Treating *viññāṇa* as permanently surviving apart from the four.',
        refutation: 'SN 22.53 explicitly adds *"yāyaṃ kāci viññāṇassa gati... sabbā sā pahīnā"* ("any rebirth-course of consciousness is abandoned").',
      },
      3: {
        trapName: 'Literalist Behavioral Error',
        whyTempting: 'None.',
        refutation: '*Upaya* refers technically to *taṇhā/diṭṭhi*-approach/engagement (*upādāna*), not speech or eating.',
      },
    },
  },
  {
    id: 'bn-q109',
    number: 109,
    tier: 'Expert',
    subfield: 'five-aggregates',
    topic: 'Rebuke of Sāti vs. Gandhabba in Conception (MN 38)',
    sourceAnchor: 'MN 38 (Mahātaṇhāsaṅkhaya Sutta)',
    stem: 'In the second half of MN 38 (*Mahātaṇhāsaṅkhaya Sutta*), after refuting Sāti’s view of an invariant transmigrating consciousness, what three conditions does the Buddha list as jointly required for conception in the womb?',
    options: [
      'Union of mother and father, the mother’s fertile season, and the presence of a *gandhabba* (the rebirth-linked stream of consciousness driven by craving)',
      'Divine breath from Brahmā, planetary alignment, and Vedic chanting',
      'Only maternal egg and paternal seed with zero mental/kammic continuity',
      'An unchanging eternal *ātman* stepping into a flesh house intact',
    ],
    correctIndex: 0,
    correctExplanation:
      'MN 38 strikes a razor-sharp Middle Way on embryogenesis and rebirth: it rejects Sāti’s eternal *viññāṇa* ("the exact same consciousness unchanged") while affirming that physical parental union + fertile season alone are insufficient without the *gandhabba* (standard Nikāya term for the dying being’s craving-conditioned consciousness-stream about to take rebirth—called *saṃvattanika viññāṇa* in MN 106).',
    teachingTakeaway:
      'MN 38 proves that early Buddhism affirmed rebirth (*gandhabba*) *without* an unchanging transmigrating soul (Sāti’s heresy)—combining biological and conditional-kammic factors.',
    distractorAnalysis: {
      1: {
        trapName: 'Brahmanical Ritual Addition',
        whyTempting: 'Vedic *garbhādhāna* rituals surround conception.',
        refutation: 'Wholly absent from MN 38’s naturalistic-karmic triad.',
      },
      2: {
        trapName: 'Materialist Reduction',
        whyTempting: 'Secular readers wish MN 38 stopped at Sāti’s refutation.',
        refutation: 'The *gandhabba* condition appears explicitly inside MN 38 itself immediately after Sāti’s rebuke.',
      },
      3: {
        trapName: 'Sāti’s Own Heresy Restated',
        whyTempting: 'Sounds like Sāti’s position.',
        refutation: 'The Buddha spends the entire opening of MN 38 dismantling that exact substantialist view.',
      },
    },
  },
  {
    id: 'bn-q110',
    number: 110,
    tier: 'Basic',
    subfield: 'three-marks',
    topic: 'Meaning of Sabbe Saṅkhārā Dukkha in Dhp 278',
    sourceAnchor: 'Dhp 277–279 (Maggavagga); AN 3.136',
    stem: 'According to Dhammapada 277–279, what happens when a practitioner sees with wisdom (*paññāya passati*) that all conditioned things are impermanent, unsatisfactory, and all phenomena are non-self?',
    options: [
      'One becomes disenchanted with suffering (*atha nibbindati dukkhe*)—this is the path to purity',
      'One enters violent despair and abandons ethical action',
      'One acquires political sovereignty over four continents',
      'One merges permanently with Brahmā upon reciting the three verses aloud',
    ],
    correctIndex: 0,
    correctExplanation:
      'Each of the three Dhammapada verses (277, 278, 279) ends with the identical liberating refrain: *"yadā paññāya passati, atha nibbindati dukkhe; esa maggo visuddhiyā"* ("when one sees this with wisdom, one turns away/grows disenchanted with suffering; this is the path to purification").',
    teachingTakeaway:
      '*Nibbidā* (disenchantment/sober disillusionment with clinging) is the healthy liberating outcome of seeing the Three Marks—never clinical depression or nihilism.',
    distractorAnalysis: {
      1: {
        trapName: 'Pathologizing Nibbidā',
        whyTempting: 'Older translations rendered *nibbidā* as "disgust" or "revulsion."',
        refutation: 'In the Nikāyas, *nibbidā* leads directly to joy-infused release: *nibbidā → virāga → vimutti* (SN 12.23).',
      },
      2: {
        trapName: 'Cakkavatti Confusion',
        whyTempting: 'World-rulers govern four continents in DN 26.',
        refutation: 'Dhp 277–279 points exclusively to *visuddhi* (purification/nibbāna).',
      },
      3: {
        trapName: 'Vedic-Recitation Magic',
        whyTempting: 'None.',
        refutation: '*Sabbe dhammā anattā* directly rules out union with an eternal Brahmā-Self.',
      },
    },
  },
  {
    id: 'bn-q111',
    number: 111,
    tier: 'Intermediate',
    subfield: 'three-marks',
    topic: 'Three Marks in the Cūḷasaccaka Sutta (MN 35)',
    sourceAnchor: 'MN 35 (Cūḷasaccaka Sutta)',
    stem: 'In MN 35 (*Cūḷasaccaka Sutta*), when the debater Saccaka asserts "Form is my self, feeling is my self...", what devastating analogy does the Buddha use to demolish Saccaka’s claim of self-sovereignty?',
    options: [
      'He compares Saccaka to a consecrated king who genuinely exercises life-and-death power over his subjects—asking Saccaka whether he can exercise similar power over his own aggregates ("let my form be thus, let it not be thus")',
      'He compares Saccaka to a farmer planting sesame seeds in rocky soil',
      'He asks Saccaka to prove the existence of atoms using geometry',
      'He concedes Saccaka’s point for bodily form while challenging only consciousness',
    ],
    correctIndex: 0,
    correctExplanation:
      'In MN 35, the Buddha asks whether King Pasenadi or King Ajātasattu has sovereign power (*vasa*) in his realm to execute, fine, or banish subjects; Saccaka agrees. The Buddha immediately asks: "Then when you claim *form is my self*, do you have such sovereign power over form to command *let my form be thus, let it not be thus*?" Saccaka freezes in stunned silence until threatened by Vajirapāṇi and forced to confess "No!"',
    teachingTakeaway:
      'MN 35 turns political sovereignty (*vasavattana*) into a vivid philosophical weapon: true *attā* requires sovereign mastery, which none of the five aggregates permit.',
    distractorAnalysis: {
      1: {
        trapName: 'Simile Substitution',
        whyTempting: 'Agricultural similes occur often in the Nikāyas.',
        refutation: 'MN 35’s famous refutation uses specifically the consecrated king’s sovereignty (*rañño khattiyassa muddhāvasittassa*).',
      },
      2: {
        trapName: 'Nyāya-Vaiśeṣika Anachronism',
        whyTempting: 'None.',
        refutation: 'No atomic geometry appears in MN 35.',
      },
      3: {
        trapName: 'Partial Concession Error',
        whyTempting: 'None.',
        refutation: 'The Buddha refutes Saccaka cleanly across all five aggregates.',
      },
    },
  },
  {
    id: 'bn-q112',
    number: 112,
    tier: 'Expert',
    subfield: 'three-marks',
    topic: 'Impermanence Grounds Non-Self Even Without Explicit Dukkha Step',
    sourceAnchor: 'MN 148 (Chachakka Sutta); SN 35.140–145',
    stem: 'In the Chachakka Sutta (MN 148), how does the Buddha argue directly from the threefold impermanence of the six sense doors, objects, consciousnesses, contacts, feelings, and cravings to non-self without pausing for an intermediate *dukkha* premise?',
    options: [
      '"If anyone says the eye [or mind, form, consciousness, contact, feeling, craving] is self, that is untenable: the arising and passing away (*uppādavayo*) of the eye is discerned; since its arising and passing away is discerned, it would follow that ‘my self arises and passes away’—therefore it is untenable that the eye is self"',
      '"Because only unperceived objects are eternal self, while perceived ones are false"',
      '"Because the sense doors exist only inside collective language"',
      '"Because pain and pleasure cancel out mathematically into zero self"',
    ],
    correctIndex: 0,
    correctExplanation:
      'MN 148 (*Chachakka Sutta*, "The Six Sixes") compresses the *anattā* argument into a razor-sharp logical contradiction (*na upapajjati*): claiming X is *attā* while observing X’s arising and passing away entails *"my self arises and passes away"* (*attā me uppajjati ca veti ca*)—directly violating the very meaning of *attā* as permanent, indestructible essence. Repeating this across all 36 factors (6×6) cuts through every sense-based ego-claim.',
    teachingTakeaway:
      'Notice the two distinct canonical arguments for *anattā*: the *sovereignty/dukkha* test (SN 22.59; MN 35) and the *direct arising-and-passing contradiction* (MN 148).',
    distractorAnalysis: {
      1: {
        trapName: 'Unperceived-Self Loophole',
        whyTempting: 'Tries to rescue a hidden *attā* outside sense doors.',
        refutation: 'SN 35.23 (*Sabba*) closes off any valid posits outside the six sense doors.',
      },
      2: {
        trapName: 'Linguistic Idealism',
        whyTempting: 'None.',
        refutation: 'MN 148 grounds its argument directly in observed *uppādavaya* (arising and passing away), not linguistic nominalism.',
      },
      3: {
        trapName: 'Hedonic Cancellation Foil',
        whyTempting: 'None.',
        refutation: 'Not in MN 148.',
      },
    },
  },
  {
    id: 'bn-q113',
    number: 113,
    tier: 'Basic',
    subfield: 'dependent-co-arising',
    topic: 'Meaning of Saṅkhārā as Link 2 in SN 12.2',
    sourceAnchor: 'SN 12.2 (Vibhaṅga Sutta)',
    stem: 'In SN 12.2 (*Vibhaṅga Sutta*), which three categories define *saṅkhārā* as the second link conditioned by ignorance (*avijjāpaccayā saṅkhārā*)?',
    options: [
      'Bodily formation (*kāyasaṅkhāra*), verbal formation (*vacīsaṅkhāra*), and mental formation (*cittasaṅkhāra*)',
      'Earth, water, and fire formations',
      'Past, present, and future lifetimes',
      'Monastic robe, bowl, and dwelling',
    ],
    correctIndex: 0,
    correctExplanation:
      'SN 12.2 defines the second *nidāna* as the triad *kāyasaṅkhāra, vacīsaṅkhāra, cittasaṅkhāra*—here referring to intentional karmic actions of body, speech, and mind driven by ignorance (unlike MN 44 where the same three terms refer to physiological breath, thought-discursiveness, and perception/feeling!).',
    teachingTakeaway:
      'Watch out for subtle cross-sutta polysemy: *kāya/vacī/citta-saṅkhāra* mean karmic volitions of body/speech/mind in SN 12.2, but breath / *vitakka-vicāra* / *saññā-vedanā* in MN 44!',
    distractorAnalysis: {
      1: {
        trapName: 'Elemental Fragment',
        whyTempting: 'Three elements.',
        refutation: 'Elements compose *rūpa*, not *avijjā*-conditioned *saṅkhārā*.',
      },
      2: {
        trapName: 'Temporal Triad',
        whyTempting: 'Common scholastic division.',
        refutation: 'Not SN 12.2’s definition of Link 2.',
      },
      3: {
        trapName: 'Monastic Requisites',
        whyTempting: 'None.',
        refutation: 'Completely unrelated.',
      },
    },
  },
  {
    id: 'bn-q114',
    number: 114,
    tier: 'Intermediate',
    subfield: 'dependent-co-arising',
    topic: 'Uninstructed vs. Instructed Response to Dependent Arising',
    sourceAnchor: 'SN 12.37 (Natumhāka Sutta); SN 22.33',
    stem: 'In SN 12.37 (*Natumhāka Sutta*), the Buddha says "This body does not belong to you, nor to anyone else (*nāyaṃ bhikkhave kāyo tumhākaṃ na pi aññesaṃ*)." How does he immediately explain what this body actually is?',
    options: [
      '"It is old kamma (*purāṇam idaṃ kammaṃ*), to be seen as generated and fashioned by volition, something to be felt (*vedayitaṃ*)"—calling for wise reflection on *paṭiccasamuppāda*',
      '"It is an evil illusion forged by a demiurge to imprison your pure soul"',
      '"It belongs secretly to the king of Magadha"',
      '"It popped into existence randomly without prior conditions"',
    ],
    correctIndex: 0,
    correctExplanation:
      'SN 12.37 delivers a famous encapsulation of karmic conditionality without ownership: the body is *"not yours, nor another’s; it is old kamma, generated and formed by volition, a basis for feeling"* (*purāṇam idaṃ bhikkhave kammaṃ abhisaṅkhataṃ abhisañcetayitaṃ vedayitaṃ*). Seeing this leads directly into *yoniso manasikāra* of *paṭiccasamuppāda* in forward and reverse order.',
    teachingTakeaway:
      'The body is an inherited conditioned consequence ("old kamma"), neither "mine" nor "someone else’s gift"—calling for non-possessive care and insight.',
    distractorAnalysis: {
      1: {
        trapName: 'Gnostic Demiurge Intrusion',
        whyTempting: 'Dualist traditions hate the body as a prison.',
        refutation: 'Early Buddhism treats the body neutrally as conditioned *purāṇa-kamma* usable as a vehicle for awakening.',
      },
      2: {
        trapName: 'Political Literalism',
        whyTempting: 'None.',
        refutation: 'Uncanonical foil.',
      },
      3: {
        trapName: 'Adhiccasamuppanna Error',
        whyTempting: 'None.',
        refutation: 'Calling it *abhisaṅkhataṃ abhisañcetayitaṃ* explicitly affirms volitional conditioning.',
      },
    },
  },
  {
    id: 'bn-q115',
    number: 115,
    tier: 'Expert',
    subfield: 'dependent-co-arising',
    topic: 'Different Sequence in SN 12.66 (Sammasana Sutta)',
    sourceAnchor: 'SN 12.66 (Sammasana Sutta)',
    stem: 'How does the Sammasana Sutta (SN 12.66) illustrate the flexibility of Nikāya dependent co-arising by tracing suffering directly to *upadhi* (substrates/acquisitions)?',
    options: [
      'It traces diverse forms of *dukkha* in the world back to *upadhi* (acquisitions/clinging-substrates), *upadhi* to craving (*taṇhā*), or straight to *chanda* (desire) conditioned by pleasant/alluring things (*piyarūpa sātarūpa*), stopping without needing to recite all 12 links mechanically',
      'It declares the 12-link list false and replaces it with four material elements',
      'It claims only *upadhi* exists permanently while all other links are imaginary',
      'It turns *upadhi* into a synonym for *nibbāna*',
    ],
    correctIndex: 0,
    correctExplanation:
      'SN 12.66 (*Sammasana Sutta*) compresses the diagnostic chain pragmatically: *dukkha* arises conditioned by *upadhi* (attachments/acquisitions), *upadhi* by *chanda* (desire/craving), and *chanda* by taking delight in whatever seems endearing and gratifying (*piyarūpa sātarūpa*) in the world. Like DN 15’s 9-link version and MN 18’s perceptual chain, SN 12.66 proves the Buddha deployed conditionality dynamically rather than dogmatically.',
    teachingTakeaway:
      'Watch how the Nikāyas adapt link chains to the audience: 12 links (SN 12.2), 9 links (DN 15), *āhāra* chain (SN 12.11), and *upadhi* chain (SN 12.66) all express one invariant *idappaccayatā*.',
    distractorAnalysis: {
      1: {
        trapName: 'Contradiction Speculation',
        whyTempting: 'Higher critics occasionally exaggerate minor link differences into doctrinal conflict.',
        refutation: 'SN 12.66 sits right inside the *Nidāna Saṃyutta* alongside SN 12.2 as complementary diagnostic focal lengths.',
      },
      2: {
        trapName: 'Reified-Upadhi Error',
        whyTempting: 'None.',
        refutation: '*Upadhi* is explicitly conditioned by *chanda* and ceases when *chanda* ceases.',
      },
      3: {
        trapName: 'Polarity Inversion',
        whyTempting: 'Confuses *upadhi* (acquisition) with *nirupadhi* / *upadhisaṅkhaya* (exhaustion of acquisitions = nibbāna).',
        refutation: 'Nibbāna is *upadhisaṅkhaya* (the destruction of *upadhi*), never *upadhi* itself.',
      },
    },
  },
  {
    id: 'bn-q116',
    number: 116,
    tier: 'Intermediate',
    subfield: 'ayatanas-dhatus',
    topic: 'The Empty Village Simile (SN 35.238)',
    sourceAnchor: 'SN 35.238 (Āsīvisopama Sutta)',
    stem: 'In the famous Āsīvisopama Sutta (SN 35.238), what do "the empty village" (*suñño gāmo*) and "the six village plunderers" symbolize?',
    options: [
      'The six internal sense bases (*ajjhattikāyatanāni*) are the empty village, and the six external sense objects (*bāhirāyatanāni*) are the six village plunderers',
      'Monasteries abandoned during famine and six rival sects',
      'The physical universe and six planetary deities',
      'Six unwholesome speeches and an empty mind during dreamless sleep',
    ],
    correctIndex: 0,
    correctExplanation:
      'SN 35.238 weaves a comprehensive allegory of liberation: four poisonous snakes = four great elements; five murderous enemies = five clinging aggregates; sixth concealed assassin = delight-and-lust (*nandīrāga*); empty village = six internal sense bases (because inspected by a wise person, they appear void, hollow, empty of self!); six plunderers = six external sense objects attacking each sense door; crossing the river on a raft = the Eightfold Path reaching the far shore (*nibbāna*).',
    teachingTakeaway:
      'Calling the six internal sense bases an "empty village" (*suñño gāmo*) captures *anattā* spatially: nobody is home inside the eye or mind-organ!',
    distractorAnalysis: {
      1: {
        trapName: 'Historical Literalism',
        whyTempting: 'Sounds like monastic chronicle.',
        refutation: 'The Buddha explicitly decodes every metaphor inside SN 35.238 itself.',
      },
      2: {
        trapName: 'Cosmological Projection',
        whyTempting: 'None.',
        refutation: 'Decoded strictly in terms of elements, aggregates, sense spheres, and path.',
      },
      3: {
        trapName: 'Sleep-State Foil',
        whyTempting: 'None.',
        refutation: 'Refers to the six internal sense faculties being empty of a self-owner.',
      },
    },
  },
  {
    id: 'bn-q117',
    number: 117,
    tier: 'Advanced',
    subfield: 'ayatanas-dhatus',
    topic: 'Four Types of Elements & Relativistic Perception (SN 14)',
    sourceAnchor: 'SN 14.11 (Sattadhātu Sutta); MN 115',
    stem: 'In SN 14.11 (*Sattadhātu Sutta*), how are specific *dhātu* categories such as light, beauty, boundless space, and nothingness discerned?',
    options: [
      'Relationally, through their contrasting pairs (*paṭicca paññāyati*): the light-element is discerned in dependence on darkness, beauty in dependence on ugliness, space in dependence on form, and so on',
      'As completely isolated eternal Platonic Forms existing independent of contrast',
      'Exclusively through chemical analysis of earth and water',
      'Only through auditory mantra recitation',
    ],
    correctIndex: 0,
    correctExplanation:
      'SN 14.11 demonstrates striking proto-relational epistemology: *"This element of light (*ābhādhātu*) is discerned in dependence on darkness (*andhakāraṃ paṭicca paññāyati*)"*; *"beauty (*subhadhātu*) in dependence on unattractiveness (*asubhaṃ*)"*; *"infinite space in dependence on form (*rūpaṃ*)"*—all the way to cessation of perception and feeling discerned in dependence on identity (*sakkāya-nirodha* vs. *sakkāya*).',
    teachingTakeaway:
      'Even meditative *dhātus* are known contrastively/dependently (*paṭicca paññāyati*), prefiguring later relational theories of meaning (*apoha* / emptiness).',
    distractorAnalysis: {
      1: {
        trapName: 'Platonic Realism Error',
        whyTempting: 'Beauty and light sound like eternal Forms.',
        refutation: 'SN 14.11 explicitly derives their discernibility from relational contrast (*paṭicca*), the opposite of self-subsistent Forms.',
      },
      2: {
        trapName: 'Physicalist Reduction',
        whyTempting: 'Only covers gross elements.',
        refutation: 'SN 14.11 treats perceptual and meditative *dhātus* (*ābhā, subha, ākāsānañcāyatana*, etc.).',
      },
      3: {
        trapName: 'Mantra Distractor',
        whyTempting: 'None.',
        refutation: 'Uncanonical.',
      },
    },
  },
  {
    id: 'bn-q118',
    number: 118,
    tier: 'Expert',
    subfield: 'ayatanas-dhatus',
    topic: 'SN 35.117 & Cessation of the Six Sense Spheres',
    sourceAnchor: 'SN 35.117 (Kāmaguṇa Sutta)',
    stem: 'In SN 35.117, how does the Buddha describe "that sphere (*tad āyatanaṃ*) to be understood where eye ceases and perception of form fades away, ear ceases and perception of sound fades away..."?',
    options: [
      'As the direct realization of the cessation of the six sense spheres (*saḷāyatananirodha*), explained by Ānanda immediately afterward as referring specifically to *nibbāna* (the cessation of existence/becoming)',
      'As literal surgical blinding and deafening of elderly monks',
      'As a physical planet located outside the Milky Way',
      'As permanent dreamless coma where wisdom is lost',
    ],
    correctIndex: 0,
    correctExplanation:
      'In SN 35.117 (*Kāmaguṇa Sutta*), the Buddha speaks cryptically of "that sphere (*tad āyatanaṃ*) to be known where eye, ear, nose, tongue, body, and mind-organ cease and their object-perceptions fade away." When bewildered monks ask Ānanda for clarification, Ānanda explains: *"The Blessed One spoke this with reference to the cessation of the six sense bases (*saḷāyatananirodha*)"*—which in SN 12.2 / Ud 8.1 marks *nibbāna* (specifically when all conditioned contact ceases without remainder, or in *nirodha-samāpatti* / *anupādisesa*).',
    teachingTakeaway:
      'SN 35.117 bridges SN 35.23 (*Sabba Sutta*) and Ud 8.1: *nibbāna* is not a thirteenth external object; it is realized in the *cessation* of the six conditioned sense spheres.',
    distractorAnalysis: {
      1: {
        trapName: 'Surgical Literalism',
        whyTempting: 'None.',
        refutation: 'Refuted by MN 152 and Ānanda’s explicit gloss in SN 35.117 itself.',
      },
      2: {
        trapName: 'Spatial-Realm Literalism',
        whyTempting: 'The word *āyatana* ("sphere/base") is also used in Ud 8.1 (*atthi bhikkhave tad āyatanaṃ*).',
        refutation: 'Ānanda explicitly interprets *tad āyatanaṃ* in SN 35.117 as *saḷāyatananirodha*—a soteriological cessation-state, not a geographic planet.',
      },
      3: {
        trapName: 'Blank-Coma Misread',
        whyTempting: 'Assumes cessation of sensory grasping equals unconscious stupor.',
        refutation: 'Earlier in the same sutta, the Buddha praises *veditabbam* ("to be known/realized") with mindfulness and wisdom.',
      },
    },
  },
  {
    id: 'bn-q119',
    number: 119,
    tier: 'Intermediate',
    subfield: 'avyakata-middle-way',
    topic: 'Sixty-Two Views: The Four Amarāvikkhepikas',
    sourceAnchor: 'DN 1 (Brahmajāla Sutta); DN 2',
    stem: 'In DN 1 (*Brahmajāla Sutta*), why are the four types of "eel-wrigglers" (*amarāvikkhepikā* — equivocating skeptics) criticized rather than praised alongside the Buddha’s own setting aside of the *avyākata*?',
    options: [
      'Because they evade even clear ethical and soteriological questions ("Is this wholesome or unwholesome?") out of fear of falsehood, fear of attachment, fear of skilled debaters, or sheer dull stupidity—whereas the Buddha categorically declares ethics and the Four Noble Truths while setting aside only ill-formed speculative traps',
      'Because the Buddha secretly affirmed every metaphysical extreme they doubted',
      'Because they refused to teach in Pāli',
      'Because eel-wrigglers believed in eternalism while the Buddha believed in annihilationism',
    ],
    correctIndex: 0,
    correctExplanation:
      'DN 1 diagnoses four psychological motives behind *amarāvikkhepa* ("I don’t say it’s thus, nor otherwise, nor not-so, nor not-not-so"): (1) fear of lying due to ignorance of what is wholesome/unwholesome, (2) fear of generating clinging/aversion, (3) fear of being cross-examined by sharp debaters, and (4) sheer stupidity (*manda momūha*). Unlike them, the Buddha speaks categorically (*ekaṃsa*) on wholesome/unwholesome conduct and the Four Noble Truths.',
    teachingTakeaway:
      'Notice the superficial similarity (*neither X nor not-X*) and total structural opposite: *amarāvikkhepa* dodges moral truth out of cowardice/ignorance; *avyākata* sets aside *only* malformed metaphysical binaries out of exact insight.',
    distractorAnalysis: {
      1: {
        trapName: 'Dogmatic Inversion',
        whyTempting: 'None.',
        refutation: 'The Buddha rejects eternalism and annihilationism just as firmly.',
      },
      2: {
        trapName: 'Linguistic Trivia',
        whyTempting: 'None.',
        refutation: 'Pāli vs. Prakrit plays no role in DN 1.',
      },
      3: {
        trapName: 'Category Swap',
        whyTempting: 'Eel-wrigglers are one group inside DN 1.',
        refutation: 'They are classified distinctly from both *sassatavāda* and *ucchedavāda*, and the Buddha rejects all three.',
      },
    },
  },
  {
    id: 'bn-q120',
    number: 120,
    tier: 'Expert',
    subfield: 'avyakata-middle-way',
    topic: 'Mahāmoggallāna’s Criterion in SN 44.7',
    sourceAnchor: 'SN 44.7 (Moggallāna Sutta)',
    stem: 'In SN 44.7 (*Moggallāna Sutta*), when Vacchagotta asks Mahāmoggallāna why non-Buddhist teachers declare the ten speculative views while Gotama refuses, what crisp diagnosis does Moggallāna give (later confirmed verbatim by the Buddha)?',
    options: [
      'Non-Buddhist teachers regard the six internal sense bases (*eye, ear, nose, tongue, body, mind*) as "this is mine, I am this, this is my self," whereas the Tathāgata regards each sense base as "this is not mine, I am not this, this is not my self"',
      'Non-Buddhist teachers lack access to the Chinese Āgamas',
      'Gotama believes only two of the ten views are true while hiding the other eight',
      'Moggallāna claims all ten views are true simultaneously in higher meditation',
    ],
    correctIndex: 0,
    correctExplanation:
      'While SN 44.8 explains the difference via the *five aggregates*, SN 44.7 (*Moggallāna Sutta*) delivers the exact parallel argument via the *six internal sense bases*: reifying eye, ear, nose, tongue, body, or mind with *"etaṃ mama, eso ham asmi, eso me attā"* compels speculative metaphysics; de-appropriating all six (*netaṃ mama...*) dissolves the *avyākata* obsession completely.',
    teachingTakeaway:
      'Compare SN 44.7 (6 sense doors) and SN 44.8 (5 aggregates): both prove that *sakkāyadiṭṭhi* is the hidden engine generating metaphysical speculation.',
    distractorAnalysis: {
      1: {
        trapName: 'Historical Anachronism',
        whyTempting: 'None.',
        refutation: 'Chinese Āgamas were translated centuries later.',
      },
      2: {
        trapName: 'Partial-Truth Myth',
        whyTempting: 'None.',
        refutation: 'The Tathāgata declines all ten equally.',
      },
      3: {
        trapName: 'Mystical Synthesis Error',
        whyTempting: 'None.',
        refutation: 'Contradicts Moggallāna’s clear *netaṃ mama* refutation.',
      },
    },
  },
  {
    id: 'bn-q121',
    number: 121,
    tier: 'Basic',
    subfield: 'buddhavacana-mahapadesa',
    topic: 'Kālāma Inquiry vs. Blind Tradition (AN 3.65)',
    sourceAnchor: 'AN 3.65 (Kesamutti / Kālāma Sutta)',
    stem: 'In AN 3.65 (*Kesamutti / Kālāma Sutta*), why does the Buddha instruct the Kālāmas not to accept a doctrine merely by oral report (*anussava*), lineage (*paramparā*), scripture (*piṭakasampadā*), or respect for a teacher (*samaṇo no garu*)?',
    options: [
      'Because you should know directly for yourselves (*attanā va jāneyyātha*) whether given practices lead to greed, hatred, and delusion (harm and suffering) or to non-greed, non-hatred, and non-delusion (welfare and happiness)',
      'Because every elder teacher is lying deliberately',
      'Because personal whim ("whatever feels fun right now") is the highest criterion of truth',
      'Because historical tradition is wholly worthless even when empirically verified',
    ],
    correctIndex: 0,
    correctExplanation:
      'Contrary to popular "believe whatever works for you" misquotes, AN 3.65 does NOT replace authority with relativistic whim; it tells the Kālāmas to test teachings directly by observable ethical-psychological consequences—specifically whether greed (*lobha*), hatred (*dosa*), and delusion (*moha*) grow or subside, confirmed by the wise (*viññūgarahitā* vs. *viññūpasatthā*).',
    teachingTakeaway:
      'Notice the two guards in AN 3.65: personal experiential verification (*attanā jāneyyātha*) PLUS intersubjective ethical judgment of the wise (*viññūpasatthā*)—never selfish relativism.',
    distractorAnalysis: {
      1: {
        trapName: 'Cynical Dismissal',
        whyTempting: 'None.',
        refutation: 'Teachers can be sincere yet mistaken; AN 3.65 focuses on epistemic reliability, not accusing fraud.',
      },
      2: {
        trapName: 'Modern Relativism Misquote',
        whyTempting: 'The most famous internet misreading of the Kālāma Sutta.',
        refutation: 'AN 3.65 explicitly anchors testing in objective abandonment of *lobha, dosa, moha* and praise by the wise.',
      },
      3: {
        trapName: 'Hyper-Antitraditionalism',
        whyTempting: 'Overstates rejection of *paramparā*.',
        refutation: 'Tradition is simply *insufficient on its own* without experiential verification.',
      },
    },
  },
  {
    id: 'bn-q122',
    number: 122,
    tier: 'Intermediate',
    subfield: 'buddhavacana-mahapadesa',
    topic: 'Ninefold Aṅga Classification of Buddhavacana',
    sourceAnchor: 'MN 22 (Alagaddūpama Sutta); AN 4.191',
    stem: 'In the Nikāyas (e.g., MN 22 and AN 4.191), what does the older literary classification *navaṅga satthusāsana* (nine limbs of the Teacher’s dispensation) categorize?',
    options: [
      'Nine literary genres of early oral Buddhavacana (sutta, geyya, veyyākaraṇa, gāthā, udāna, itivuttaka, jātaka, abbhutadhamma, vedalla) predating or paralleling the Nikāya/Piṭaka editorial divisions',
      'Nine monastic vows unique to the Sri Lankan forest tradition',
      'Nine cosmic heavens stacked above Brahmā’s palace',
      'Nine chapters of Nāgārjuna’s Mūlamadhyamakakārikā',
    ],
    correctIndex: 0,
    correctExplanation:
      'The *navaṅga satthusāsana*—enumerated across MN 22, AN 4.6, AN 4.191, and parallel Sanskrit/Chinese lists (often expanded to 12 *dharma-pravacanas*)—classifies oral teachings by *formal literary genre* (prose discourses, mixed prose-verse, expositions, verses, inspired utterances, "thus-said" sayings, birth stories, marvels, catechistic analyses), offering scholars an invaluable window into the pre-Nikāya oral organization of Buddhavacana.',
    teachingTakeaway:
      'Before texts were bound into the four Nikāyas / five Nikāyas, early communities already catalogued Buddhavacana across these nine oral performance genres.',
    distractorAnalysis: {
      1: {
        trapName: 'Vinaya-Vow Guess',
        whyTempting: 'Nine sounds like a monastic rule set.',
        refutation: 'The nine items are literary genres (*sutta, geyya, gāthā, udāna*, etc.).',
      },
      2: {
        trapName: 'Cosmological Guess',
        whyTempting: 'None.',
        refutation: '*Satthusāsana* means "the Teacher’s instruction/dispensation."',
      },
      3: {
        trapName: 'Madhyamaka Anachronism',
        whyTempting: 'None.',
        refutation: 'MMK has 27 chapters and is ~600 years later.',
      },
    },
  },
  {
    id: 'bn-q123',
    number: 123,
    tier: 'Advanced',
    subfield: 'four-noble-truths',
    topic: 'Refuting "Life Is Purely Suffering" via Assāda & Sukha',
    sourceAnchor: 'MN 13; MN 59 (Bahuvedanīya Sutta); MN 75',
    stem: 'In MN 13 (*Mahādukkhakkhandha Sutta*) and MN 59 (*Bahuvedanīya Sutta*), how does the Nikāya account of pleasure (*sukha*) preclude both pessimistic denial of joy and complacent hedonism?',
    options: [
      'It explicitly affirms that sensory pleasure (*kāma-sukha*) provides real gratification (*assāda*), while diagnosing its far greater peril (*ādīnava*) and ranking meditative *jhāna* bliss and nibbānic peace (*nibbāna-sukha*) immeasurably higher',
      'It denies that pleasant feelings occur anywhere in human biology',
      'It teaches that sensory pleasure is identical to nibbāna as long as one meditates afterward',
      'It argues pleasure and pain are illusions imposed by evil stars',
    ],
    correctIndex: 0,
    correctExplanation:
      'In MN 13, the Buddha asks: if sensory pleasures yielded zero gratification (*assāda*), beings wouldn’t fall infatuated with them! Yet compared to their short-lived pleasure, the *ādīnava* (strife, toil, aging, anxiety, karmic downfall) is immense. Further, MN 59 traces an ascending scale of happiness from sense-pleasures through four form *jhānas*, formless attainments, up to the cessation of perception and feeling—proving nibbāna’s peace far surpasses sensory thrills.',
    teachingTakeaway:
      'Early Buddhism never denies worldly pleasure; it asks whether a momentary spark is worth burning down the house for when deeper, unshakable peace is available.',
    distractorAnalysis: {
      1: {
        trapName: 'Bleak-Pessimism Caricature',
        whyTempting: 'Popular stereotypes of Buddhism.',
        refutation: 'MN 13 and MN 59 explicitly affirm real *sukha* and *assāda*.',
      },
      2: {
        trapName: 'Sensual-Nibbāna Conflation',
        whyTempting: 'Matches View 58 in DN 1.',
        refutation: 'Explicitly rejected in DN 1 (*Brahmajāla*) and MN 75 (*Māgandiya*).',
      },
      3: {
        trapName: 'Astrological Illusionism',
        whyTempting: 'None.',
        refutation: 'Rejected throughout the canon.',
      },
    },
  },
  {
    id: 'bn-q124',
    number: 124,
    tier: 'Expert',
    subfield: 'four-noble-truths',
    topic: 'Nibbāna as "Supreme Health" in MN 75 (Māgandiya Sutta)',
    sourceAnchor: 'MN 75 (Māgandiya Sutta)',
    stem: 'In the Māgandiya Sutta (MN 75), how does the Buddha answer the hedonist wanderer Māgandiya’s shock when the Buddha calls sensual pleasures "like scratching a leper’s sores over a charcoal pit"?',
    options: [
      'By explaining that a person blinded by craving (*taṇhā*) mistakes feverish relief for health—just as a leper thinks scorching his sores feels wonderful until cured—whereas one healed by dispassion sees nibbāna as *"ārogyaparamā lābhā"* (health is the supreme gain)',
      'By apologizing and agreeing that sensory indulgence is equal to nibbāna',
      'By claiming bodily disease is purely imaginary',
      'By arguing only painful self-starvation counts as true health',
    ],
    correctIndex: 0,
    correctExplanation:
      'In MN 75, the Buddha tells Māgandiya the vivid parable of a cured leper who watches another leper still scratching his festering limbs over glowing coals: what once felt "pleasant" while diseased (*craving-fever*) is instantly recognized as agonizing once healthy (*nibbāna*). Thus *"ārogyaparamā lābhā, nibbānaṃ paramaṃ sukhaṃ"* ("Health is the supreme gain; nibbāna is the supreme happiness").',
    teachingTakeaway:
      'Why does awakening look "joyless" to craving minds? For the same reason throwing away charcoal looks dull to someone convinced scratching wounds is paradise.',
    distractorAnalysis: {
      1: {
        trapName: 'Concession Invention',
        whyTempting: 'None.',
        refutation: 'Māgandiya himself converts by the end of MN 75 after grasping the cured-leper simile.',
      },
      2: {
        trapName: 'Illusionist Medical Denial',
        whyTempting: 'None.',
        refutation: 'The parable depends directly on the reality of sickness and cure.',
      },
      3: {
        trapName: 'Self-Mortification Trap',
        whyTempting: 'Confuses rejecting *kāma-sukha* with endorsing *attakilamatha*.',
        refutation: 'MN 75 explicitly honors non-sensual *jhānic* and nibbānic *sukha*, opposing painful self-mortification.',
      },
    },
  },
  {
    id: 'bn-q125',
    number: 125,
    tier: 'Basic',
    subfield: 'five-aggregates',
    topic: 'The Five Aggregates in MN 28 (Sāriputta’s Elephant Footprint)',
    sourceAnchor: 'MN 28 (Mahāhatthipadopama Sutta)',
    stem: 'In MN 28 (*Mahāhatthipadopama Sutta*), why does Sāriputta state that all wholesome states are gathered inside the Four Noble Truths just as every animal footprint fits inside an elephant’s footprint?',
    options: [
      'Because the First Noble Truth encompasses the five *upādānakkhandhas*, which he then analyzes thoroughly through internal and external earth, water, fire, air, space, and dependent sense-contact—concluding that seeing *paṭiccasamuppāda* equals seeing Dhamma',
      'Because an elephant is the sacred mount of Indra in Vedic mythology',
      'Because only five discourses exist in the entire Majjhima Nikāya',
      'Because Sāriputta rejects the Five Aggregates as inferior to the Four Elements',
    ],
    correctIndex: 0,
    correctExplanation:
      'Sāriputta uses the elephant-footprint simile in MN 28 to show the unifying scope of the Four Noble Truths: Truth 1 unfolds into the five clinging aggregates, *rūpa* unfolds into internal/external four great elements (tested against non-self even under brutal verbal/physical assault), and space/contact unfold into dependent co-arising (*yo paṭiccasamuppādaṃ passati so dhammaṃ passati*).',
    teachingTakeaway:
      'MN 28 is a masterclass showing how Four Truths + Five Aggregates + Elements + Sense Spheres + Dependent Co-Arising interlock into one seamless system.',
    distractorAnalysis: {
      1: {
        trapName: 'Vedic Mythology Distractor',
        whyTempting: 'Airāvata is Indra’s elephant.',
        refutation: 'The simile is strictly geometric/mereological: size-containment of footprints.',
      },
      2: {
        trapName: 'Numerical Non-Sequitur',
        whyTempting: 'None.',
        refutation: 'MN contains 152 suttas.',
      },
      3: {
        trapName: 'False Hierarchy Trap',
        whyTempting: 'Sāriputta spends long sections on the four great elements.',
        refutation: 'He explicitly presents the elements *as the analysis of rūpakkhandha*, the first of the five *upādānakkhandhas*.',
      },
    },
  },
  {
    id: 'bn-q126',
    number: 126,
    tier: 'Intermediate',
    subfield: 'five-aggregates',
    topic: 'No Essence in Form Even of a Fingernail’s Tip (SN 22.97)',
    sourceAnchor: 'SN 22.97 (Nakhasikhā Sutta)',
    stem: 'In SN 22.97 (*Nakhasikhā Sutta*), when the Buddha picks up a tiny pinch of dust on the tip of his fingernail and asks whether any *rūpa* (or feeling, perception, formations, consciousness) is permanent and eternal, what point does he illustrate?',
    options: [
      'Not even a fingernail-tip speck of any of the five aggregates is permanent, stable, eternal, or not subject to change—if it were, living the holy life for the complete ending of dukkha would be impossible or pointless',
      'Only a fingernail-tip fragment of consciousness is eternal while the rest dissolves',
      'Physical dust particles are eternal atoms (*paramāṇu*) while minds are impermanent',
      'Monks should collect sacred soil on their fingernails for ritual purity',
    ],
    correctIndex: 0,
    correctExplanation:
      'SN 22.97 (*Nakhasikhā Sutta*) shuts the door on "99% is impermanent, 1% is an eternal core": not even a tiny speck on a fingernail’s tip of *rūpa, vedanā, saññā, saṅkhārā,* or *viññāṇa* is *nicca, dhuva, sassata*. Ironically, if even one grain were eternal, liberation from conditioned rebirth wouldn’t be needed or possible in the same way (the Buddha cites remembering his own past rebirth as a Wheel-Turning King whose vast treasures all vanished).',
    teachingTakeaway:
      'Total impermanence across every scale (*even a fingernail-tip speck*) leaves zero room for a microscopic "immortal soul-particle" inside any aggregate.',
    distractorAnalysis: {
      1: {
        trapName: 'Micro-Soul Loophole',
        whyTempting: 'Tiny indestructible *jīva/puruṣa* doctrines exist in other schools.',
        refutation: 'SN 22.97 explicitly negates even a fingernail-tip speck across *all five* aggregates.',
      },
      2: {
        trapName: 'Vaiśeṣika Atomism Projection',
        whyTempting: 'Dust on fingernail resembles atomic particles.',
        refutation: 'The Buddha uses dust purely as a measure of *infinitesimal quantity*, rejecting eternal physical permanence.',
      },
      3: {
        trapName: 'Ritualistic Literalism',
        whyTempting: 'None.',
        refutation: 'Pure pedagogical prop.',
      },
    },
  },
  {
    id: 'bn-q127',
    number: 127,
    tier: 'Expert',
    subfield: 'five-aggregates',
    topic: 'Six-Step Contemplation of Aggregates (SN 22.56)',
    sourceAnchor: 'SN 22.56 (Upādānaparipavatta Sutta)',
    stem: 'In SN 22.56 (*Upādānaparipavatta Sutta*), what are the four turning phases (*catuparivaṭṭa*) of insight the Buddha completed regarding each of the five clinging aggregates before claiming full awakening?',
    options: [
      'Understanding the aggregate itself (*rūpa* etc.), its arising (*samudaya*), its cessation (*nirodha*), and the way leading to its cessation (*nirodhagāminī paṭipadā*)',
      'Memorizing its Sanskrit name, Pāli name, Prakrit name, and Tibetan name',
      'Tracing its cosmic birth, royal patronage, decline, and resurrection',
      'Loving it, fearing it, ignoring it, and destroying it physically',
    ],
    correctIndex: 0,
    correctExplanation:
      'SN 22.56 maps the exact Four Noble Truths template directly onto each of the Five Aggregates (*catuparivaṭṭa*): knowing *what* each aggregate is, *what originates* it (nutriment for *rūpa*, contact for *vedanā/saññā/saṅkhārā*, *nāmarūpa* for *viññāṇa*), *how it ceases* (cessation of nutriment/contact/*nāmarūpa*), and the *Noble Eightfold Path* leading to its cessation (4 phases × 5 aggregates = 20 insights).',
    teachingTakeaway:
      'Notice how SN 22.56 literally runs the Four Noble Truths’ diagnostic engine individually over all five aggregates!',
    distractorAnalysis: {
      1: {
        trapName: 'Philological Anachronism',
        whyTempting: 'None.',
        refutation: 'Tibetan translations occurred over a millennium later.',
      },
      2: {
        trapName: 'Historical Cycle Foil',
        whyTempting: 'None.',
        refutation: 'Uncanonical.',
      },
      3: {
        trapName: 'Affective Reactivity Foil',
        whyTempting: 'None.',
        refutation: 'Opposite of dispassionate insight (*yathābhūtaṃ*).',
      },
    },
  },
  {
    id: 'bn-q128',
    number: 128,
    tier: 'Intermediate',
    subfield: 'three-marks',
    topic: 'Three Marks & Sorrow Over Loss (Nakulapitā, SN 22.1)',
    sourceAnchor: 'SN 22.1 (Nakulapitā Sutta)',
    stem: 'In SN 22.1 (*Nakulapitā Sutta*), how does Sāriputta explain the difference between an untaught worldling and an instructed noble disciple regarding the Three Marks when aging or illness strikes?',
    options: [
      'The worldling’s body and mind are both afflicted (*āturakāya + āturacitta*) because they view the five aggregates through the 20 modes of *sakkāyadiṭṭhi* ("I am form; form changes; sorrow overtakes me"), whereas the noble disciple may have an afflicted body yet preserves an unafflicted mind (*āturakāyo anāturacitto*)',
      'The noble disciple uses psychic power to prevent physical aging completely',
      'Both suffer equally in mind and body until physical death arrives',
      'Sāriputta advises Nakulapitā to pretend pain is pleasant',
    ],
    correctIndex: 0,
    correctExplanation:
      'First the Buddha advises elderly Nakulapitā: *"Even though my body is afflicted, my mind shall not be afflicted (*āturakāyassa me sato cittaṃ anāturaṃ bhavissati*)."* Sāriputta then unpacks *how*: the worldling is trapped in the 20 modes of *sakkāyadiṭṭhi* ("I am form / form is mine"), so when form alters (*vipariṇāma-dukkhatā*), mental grief erupts; the noble disciple lacks those 20 *sakkāyadiṭṭhis*, keeping *citta anātura* despite physical frailty.',
    teachingTakeaway:
      '*Āturakāyo anāturacitto* ("afflicted in body, unafflicted in mind") is the practical existential payoff of dropping *sakkāyadiṭṭhi* amid *anicca*.',
    distractorAnalysis: {
      1: {
        trapName: 'Anti-Aging Miracle Myth',
        whyTempting: 'Nakulapitā literally came complaining of old age and sickness.',
        refutation: 'The Buddha concedes aging/affliction of the body (*āturakāya*) is unavoidable ("this body is like an eggshell").',
      },
      2: {
        trapName: 'Stoic-Equal-Suffering Error',
        whyTempting: 'None.',
        refutation: 'Contradicts the core distinction *āturacitta* vs. *anāturacitta*.',
      },
      3: {
        trapName: 'Forced-Positivity Distortion',
        whyTempting: 'Toxic positivity mimics equanimity.',
        refutation: 'Sāriputta prescribes uprooting *sakkāyadiṭṭhi*, never pretending pain feels pleasant (*vipallāsa*).',
      },
    },
  },
  {
    id: 'bn-q129',
    number: 129,
    tier: 'Advanced',
    subfield: 'three-marks',
    topic: 'Why Anicca & Anattā Do Not Undermine Ethical Care',
    sourceAnchor: 'SN 22.87 (Vakkali Sutta); DN 16',
    stem: 'In SN 22.87 (*Vakkali Sutta*), while reminding the dying monk Vakkali that all aggregates are impermanent, dukkha, and non-self, what famous principle does the Buddha proclaim regarding spiritual intimacy?',
    options: [
      '"Enough, Vakkali! Why look at this foul body? Whoever sees the Dhamma sees me; whoever sees me sees the Dhamma (*yo kho Vakkali dhammaṃ passati so maṃ passati*)"',
      '"Because the body is impermanent, nursing sick monks is pointless"',
      '"Gazing devoutly at my physical relics replaces understanding impermanence"',
      '"After death, you and I will embrace eternally in Brahmā’s realm"',
    ],
    correctIndex: 0,
    correctExplanation:
      'In SN 22.87, the Buddha personally visits the gravely ill Vakkali (showing deep pastoral compassion even while rejecting clinging to his physical form), probes whether Vakkali feels any remorse over precepts, guides him through *anicca–dukkha–anattā* of the aggregates, and utters *"Yo dhammaṃ passati so maṃ passati"*—shifting devotion from his impermanent physical form (*pūtikāya*) to realizing the Dhamma.',
    teachingTakeaway:
      'Compassion (visiting sick Vakkali) + *anicca/anattā* clarity (*yo dhammaṃ passati so maṃ passati*) work together seamlessly in Nikāya praxis.',
    distractorAnalysis: {
      1: {
        trapName: 'Callous-Impermanence Misread',
        whyTempting: 'Assumes non-attachment means neglecting sick people.',
        refutation: 'The Buddha personally traveled to nurse Vakkali and famously told monks *"Whoever would tend to me, let him tend to the sick"* (Vinaya Mahāvagga VIII.26).',
      },
      2: {
        trapName: 'Physical-Relic Reversal',
        whyTempting: 'Relic veneration became prominent post-parinibbāna.',
        refutation: 'SN 22.87 explicitly redirects Vakkali *away* from gazing at the Buddha’s physical body toward seeing Dhamma.',
      },
      3: {
        trapName: 'Eternalist Reunion Myth',
        whyTempting: 'Comforting in other traditions.',
        refutation: 'Incompatible with *anattā* and Vakkali’s final liberation (*anupādāya parinibbāna*).',
      },
    },
  },
  {
    id: 'bn-q130',
    number: 130,
    tier: 'Expert',
    subfield: 'three-marks',
    topic: 'Sāriputta’s Fourteen-Fold Contemplation of Each Aggregate',
    sourceAnchor: 'MN 111 (Anupada Sutta); SN 22.122',
    stem: 'In SN 22.122 (*Sīlavanta Sutta*), which diagnostic predicates accompany *anicca, dukkha,* and *anattā* in Sāriputta’s comprehensive eleven-term meditation formula on the five clinging aggregates?',
    options: [
      'As impermanent, suffering, a disease (*roga*), a boil (*gaṇḍa*), a dart (*salla*), misery (*agha*), an affliction (*ābādha*), alien (*para*), disintegrating (*paloka*), empty (*suñña*), and non-self (*anattā*)',
      'As eternal, blissful, sovereign, pure, uncreated, and divine',
      'As physical atoms, magnetic waves, and neural impulses',
      'As ten unanswered metaphysical hypotheses',
    ],
    correctIndex: 0,
    correctExplanation:
      'SN 22.122 preserves the celebrated elevenfold *vipassanā* lens (*ekādasānu-passanā*): *aniccato, dukkhato, rogato, gaṇḍato, sallato, aghato, ābādhato, parato, palokato, suññato, anattato*—showing how later exegetes (like Paṭisambhidāmagga and Visuddhimagga) systematically grouped these 11 terms directly under the Three Marks (*anicca, dukkha, anattā*)!',
    teachingTakeaway:
      'Notice *parato* ("alien/other"), *suññato* ("empty"), and *anattato* ("non-self") forming the *anattā* cluster inside Sāriputta’s own Nikāya formula.',
    distractorAnalysis: {
      1: {
        trapName: 'Inverted Vipallāsa List',
        whyTempting: 'Those match the Upaniṣadic/Vedāntic self-predicates.',
        refutation: 'Directly opposite to SN 22.122.',
      },
      2: {
        trapName: 'Neuroscience Anachronism',
        whyTempting: 'None.',
        refutation: 'Modern physics terminology.',
      },
      3: {
        trapName: 'Avyākata Mixup',
        whyTempting: 'None.',
        refutation: 'Unrelated to SN 22.122.',
      },
    },
  },
  {
    id: 'bn-q131',
    number: 131,
    tier: 'Basic',
    subfield: 'dependent-co-arising',
    topic: 'Meaning of Saḷāyatana in SN 12.2',
    sourceAnchor: 'SN 12.2 (Vibhaṅga Sutta)',
    stem: 'In the twelve-link chain (SN 12.2), what does Link 5—*saḷāyatana* ("six sense bases"), conditioned by *nāmarūpa*—specifically denote?',
    options: [
      'The six internal sense faculties: eye-base (*cakkhāyatana*), ear-base, nose-base, tongue-base, body-base, and mind-base (*manāyatana*)',
      'Only the six external sense objects excluding internal organs',
      'Six monastic assembly halls at Sāvatthī',
      'The six meditative supernormal knowledges (*abhiññā*)',
    ],
    correctIndex: 0,
    correctExplanation:
      'In SN 12.2, Link 5 (*saḷāyatana*) is defined strictly as the six *internal* sense bases (*cakkhāyatanaṃ, sotāyatanaṃ, ghānāyatanaṃ, jivhāyatanaṃ, kāyāyatanaṃ, manāyatanaṃ*), which then meet external objects and consciousness to produce Link 6 (*phassa*, contact).',
    teachingTakeaway:
      'Note the nuance: "Twelve *āyatanas*" includes 6 internal + 6 external (SN 35.23), whereas Link 5 "*saḷāyatana*" in the 12 *nidānas* specifically designates the 6 *internal* receptive bases.',
    distractorAnalysis: {
      1: {
        trapName: 'External-Only Inversion',
        whyTempting: 'The 12 *āyatanas* include 6 external fields.',
        refutation: 'SN 12.2 explicitly lists only the six internal organs/faculties for Link 5.',
      },
      2: {
        trapName: 'Architectural Literalism',
        whyTempting: 'None.',
        refutation: '*Āyatana* in psychological contexts means sense sphere/base.',
      },
      3: {
        trapName: 'Abhiññā Confusion',
        whyTempting: 'Six supernormal knowledges exist in the canon.',
        refutation: 'Not Link 5 of *paṭiccasamuppāda*.',
      },
    },
  },
  {
    id: 'bn-q132',
    number: 132,
    tier: 'Intermediate',
    subfield: 'dependent-co-arising',
    topic: 'Forty-Four Cases of Knowledge (SN 12.33)',
    sourceAnchor: 'SN 12.33 (Ñāṇavatthu Sutta)',
    stem: 'In SN 12.33 (*Ñāṇavatthu Sutta*), how does the Buddha expand insight into dependent co-arising into forty-four bases of knowledge (*catucattārīsa ñāṇavatthūni*)?',
    options: [
      'Applying four epistemic insights—knowing X, knowing X’s origin, knowing X’s cessation, and knowing the path to X’s cessation—to each of the eleven conditioned links from *jarāmaraṇa* back through *saṅkhārā* (4 × 11 = 44)',
      'Counting forty-four past Buddhas who realized *paṭiccasamuppāda*',
      'Dividing each of the 12 links into 44 physical atoms',
      'Memorizing forty-four speculative cosmologies',
    ],
    correctIndex: 0,
    correctExplanation:
      'SN 12.33 applies the exact Four Noble Truths matrix (nature, origin, cessation, path) individually to Links 12 down to 2 (11 conditioned links × 4 truths = 44)—and then adds *anvaye ñāṇa* (inferential knowledge extending that same causal law across past and future!), forming the famous 44 + 77 (SN 12.34) knowledge schemes.',
    teachingTakeaway:
      'SN 12.33 demonstrates that the Four Noble Truths and the Twelve Links are not two separate teachings; every link *is* a miniature Four Noble Truths curriculum!',
    distractorAnalysis: {
      1: {
        trapName: 'Lineage-Count Guess',
        whyTempting: 'Earlier Buddhas appear in DN 14.',
        refutation: '44 is 11 links × 4 Noble Truth insights.',
      },
      2: {
        trapName: 'Atomistic Guess',
        whyTempting: 'None.',
        refutation: 'Absent from SN 12.33.',
      },
      3: {
        trapName: 'Cosmological Foil',
        whyTempting: 'DN 1 does list 44 views about the future!',
        refutation: 'Great distractor—DN 1’s 44 future views are wholly distinct from SN 12.33’s 44 *ñāṇavatthūni* (11 links × 4 truths).',
      },
    },
  },
  {
    id: 'bn-q133',
    number: 133,
    tier: 'Expert',
    subfield: 'dependent-co-arising',
    topic: 'Knowledge of Dhamma-Regularity vs. Knowledge of the Unborn Past/Future (SN 12.33–34)',
    sourceAnchor: 'SN 12.33; SN 12.34 (Dutiyañāṇavatthu Sutta)',
    stem: 'In SN 12.33–34, what does the technical phrase *anvaye ñāṇa* ("knowledge by inferential extension/correspondence") accomplish alongside direct present-moment *dhammañāṇa*?',
    options: [
      'Having directly verified conditional arising and cessation here and now (*dhammañāṇa*), the noble disciple infers with certainty (*anvaye ñāṇa*) that all ascetics and brahmins in the past and future who understood or will understand reality understood this exact same conditional law',
      'It enables guessing lottery numbers and astrological fates without empirical evidence',
      'It proves past and future *dharmas* exist eternally as unchanging substances (*sarvam asti*)',
      'It rejects all inductive or inferential reasoning as unwholesome *takka*',
    ],
    correctIndex: 0,
    correctExplanation:
      'SN 12.33 (following directly on *dhammañāṇa*, direct present insight) defines *anvaye ñāṇa* (and DN 33 pairs *dhamme ñāṇa* + *anvaye ñāṇa*): once you see directly right now that *avijjā* conditions *saṅkhārā* and ceasing *avijjā* ceases *saṅkhārā*, you infer validly across past and future that whoever knew/will know *jarāmaraṇa* knew/will know it by this identical *idappaccayatā* structure.',
    teachingTakeaway:
      'Early Buddhism does *not* reject inference (*anvaye ñāṇa*) when anchored in direct experiential insight (*dhammañāṇa*); it rejects only ungrounded *takka* (bare speculative armchair logic).',
    distractorAnalysis: {
      1: {
        trapName: 'Divination Caricature',
        whyTempting: 'None.',
        refutation: 'Explicitly prohibited as *tiracchānavijjā* in DN 2.',
      },
      2: {
        trapName: 'Sarvāstivāda Retrojection',
        whyTempting: 'Past/future inference sounds like tri-temporal existence.',
        refutation: 'SN 12.33 infers *invariance of causal law*, NOT eternal substantial existence of past/future *dharmas*.',
      },
      3: {
        trapName: 'Blanket Anti-Inference Error',
        whyTempting: 'MN 95 critiques pure *takka* (reasoning without direct insight).',
        refutation: '*Anvaye ñāṇa* grounded in *dhammañāṇa* is praised as noble wisdom in SN 12.33 and DN 33.',
      },
    },
  },
  {
    id: 'bn-q134',
    number: 134,
    tier: 'Basic',
    subfield: 'ayatanas-dhatus',
    topic: 'Six Internal & Six External Elements in SN 35.1',
    sourceAnchor: 'SN 35.1–4 (Ajjhattānicca Sutta)',
    stem: 'Why does the Saḷāyatana Saṃyutta (SN 35.1–6) open by systematically applying *anicca → dukkha → anattā* equally to the six internal sense bases AND the six external sense objects across past, future, and present?',
    options: [
      'To show that neither internal subjectivity (the faculties) nor external objectivity (forms, sounds, concepts) contains an unchanging self-island; disenchantment spans the entire subject–object interface',
      'To prove only internal eyes are impermanent while external objects are eternal',
      'To show that only external sounds are suffering while internal ears are blissful',
      'To advise monks to abandon the sense bases for a permanent seventh sense',
    ],
    correctIndex: 0,
    correctExplanation:
      'The opening cluster of SN 35 applies the Three Marks symmetrically to *ajjhattikāni āyatanāni* (eye through mind) and *bāhirāni āyatanāni* (forms through mental objects) across all three times. Liberating dispassion (*nibbidā*) requires seeing non-self on *both* sides of contact—neither clinging to "my faculty" nor chasing "that eternal object."',
    teachingTakeaway:
      'Non-self in the sense-sphere model cuts *both* narcissistic subject-worship and obsessive object-fetishism.',
    distractorAnalysis: {
      1: {
        trapName: 'Asymmetric Eternalism',
        whyTempting: 'External nature looks more durable than fragile bodies.',
        refutation: 'SN 35.2 and 35.5 explicitly declare past/future/present external objects impermanent, dukkha, and non-self.',
      },
      2: {
        trapName: 'Reversed Asymmetry',
        whyTempting: 'None.',
        refutation: 'SN 35.1 declares all six internal bases equally impermanent, dukkha, and non-self.',
      },
      3: {
        trapName: 'Seventh-Sense Myth',
        whyTempting: 'None.',
        refutation: 'Directly ruled out by SN 35.23 (*Sabba Sutta*).',
      },
    },
  },
  {
    id: 'bn-q135',
    number: 135,
    tier: 'Intermediate',
    subfield: 'ayatanas-dhatus',
    topic: 'Guarding the Sense Doors (Indriya-saṃvara)',
    sourceAnchor: 'SN 35.120; MN 27; AN 4.14',
    stem: 'How does the canonical practice of "guarding the sense doors" (*indriyesu guttadvāratā*) operate psychologically according to MN 27 and SN 35.120?',
    options: [
      'When seeing a form or cognizing a mental phenomenon, one does not grasp at its "sign" (*nimitta*) or its "secondary features/details" (*anuvyañjana*) in ways that allow covetousness (*abhijjhā*) and grief (*domanassa*) to flow in',
      'By wearing blindfolds and wax earplugs throughout monastic life',
      'By refusing to perceive colors or distinguish objects functionally',
      'By forcing all feelings to turn pleasant through intense imagination',
    ],
    correctIndex: 0,
    correctExplanation:
      'In the standard *indriya-saṃvara* pericope (DN 2, MN 27, SN 35.120), guarding the sense doors means *na nimittaggāhī hoti nānubyañjanaggāhī*—not seizing onto attractive/repulsive evocative marks (*nimitta*) and provocative details (*anuvyañjana*) that flood the unguarded mind with *abhijjhā* (covetous longing) and *domanassa* (aversion/grief).',
    teachingTakeaway:
      'Notice the precision: functional perception remains crystal clear, while *evaluative seizing* (*nimitta-ggāha*) is intercepted right at the door.',
    distractorAnalysis: {
      1: {
        trapName: 'Blindfold Literalism',
        whyTempting: 'Sounds like literally shutting a physical door.',
        refutation: 'Directly refuted in MN 152 (*Indriyabhāvanā Sutta*).',
      },
      2: {
        trapName: 'Perceptual-Agnosia Error',
        whyTempting: 'Confuses *na nimittaggāhī* with inability to recognize objects.',
        refutation: '*Saññā* recognizes forms cleanly; *nimittaggāhī* specifically means latching onto arousing/irritating features with *abhijjhā-domanassa*.',
      },
      3: {
        trapName: 'Hedonic Fantasy Trap',
        whyTempting: 'None.',
        refutation: 'Replaces mindfulness with wishful fabrication.',
      },
    },
  },
  {
    id: 'bn-q136',
    number: 136,
    tier: 'Expert',
    subfield: 'ayatanas-dhatus',
    topic: 'Six-Sense Cessation & Non-Conceiving in MN 1 (Mūlapariyāya)',
    sourceAnchor: 'MN 1 (Mūlapariyāya Sutta)',
    stem: 'In the opening sutta of the Majjhima Nikāya (*Mūlapariyāya Sutta*, MN 1), what single cognitive mistake differentiates the untaught worldling (*puthujjana*) from the trainee (*sekha*), the arahant, and the Tathāgata across all twenty-four categories (from earth, water, fire, air through Brahmā, space, seen/heard/sensed/cognized, unity, diversity, All, and Nibbāna)?',
    options: [
      'The worldling *perceives* (*sañjānāti*) X and immediately *conceives/appropriates* (*maññati*) X ("as X, in X, apart from X, X is mine") and *delights* (*abhinandati*) in X—even conceiving *nibbāna* itself as a self-trophy—whereas the arahant and Tathāgata directly know (*abhijānāti*) X without conceiving (*na maññati*) because lust, hatred, delusion, and delight are destroyed',
      'The worldling eats meat while the Tathāgata eats only fruit',
      'The worldling believes in physical matter while the Tathāgata believes only in Brahmā',
      'The worldling perceives multiplicity while the arahant conceives cosmic oneness (*ekatta*) as eternal Self',
    ],
    correctIndex: 0,
    correctExplanation:
      'MN 1 (*Mūlapariyāya Sutta*, "The Root of All Things") is one of the deepest psychological-epistemological texts in the canon. Across 24 items—including the four great elements, Vedic/Buddhist heavens, the four experiential modes (*diṭṭha, suta, muta, viññāta*), unity (*ekatta*), plurality (*nānatta*), the All (*sabba*), and *nibbāna* itself—the worldling turns raw *saññā* into *maññanā* (egoic conceiving: *"in X, apart from X, X is mine"*) fueled by *abhinandana* (delight). Even *nibbāna* becomes an ego-object if conceived (*nibbānaṃ maññati*)!',
    teachingTakeaway:
      'MN 1 exposes the *root* (*mūla*) of suffering: *maññanā* (egoic appropriation/conceiving) fueled by *nandī* (delight)—which can hijack even the word *"Nibbāna"* itself!',
    distractorAnalysis: {
      1: {
        trapName: 'Dietary Foil',
        whyTempting: 'None.',
        refutation: 'Dietary rules play zero role in MN 1.',
      },
      2: {
        trapName: 'Vedāntic Inversion',
        whyTempting: 'Brahmā (*Pajāpati, Brahmā*) appears on MN 1’s list.',
        refutation: 'MN 1 explicitly criticizes conceiving *Brahmā* just like conceiving *earth* or *water*.',
      },
      3: {
        trapName: 'Oneness-Trap Confirmed by MN 1',
        whyTempting: '*Ekatta* (unity) appears right on MN 1’s list!',
        refutation: 'MN 1 explicitly lists *ekatta* ("unity") as something the worldling erroneously conceives and delights in (*ekattaṃ maññati*), while the Tathāgata does *not* conceive it.',
      },
    },
  },
  {
    id: 'bn-q137',
    number: 137,
    tier: 'Basic',
    subfield: 'avyakata-middle-way',
    topic: 'Meaning of "Tathāgata" in the Avyākata Tetralemma',
    sourceAnchor: 'MN 72; SN 44.1; Snp 5.7',
    stem: 'In the final four questions of the *avyākata* list ("After death, does a Tathāgata exist / not exist / both / neither?"), whom does the term *Tathāgata* specifically designate in early Nikāya usage?',
    options: [
      'Not only Gotama Buddha personally, but any fully liberated sage/arahant (used in SN 44 and MN 72 interchangeably with "liberated monk" *vimuttacitta bhikkhu*)',
      'Exclusively a pre-Buddhist solar deity worshipped in Kosala',
      'An ordinary unawakened layperson before stream-entry',
      'A cosmic creator-spirit distinct from all human beings',
    ],
    correctIndex: 0,
    correctExplanation:
      'While most frequently an epithet of the Buddha himself, in the *avyākata* dialogues (notably MN 72, where Vacchagotta first asks about "a monk whose mind is thus liberated" *vimuttacitta bhikkhu* right after the Tathāgata formula, and SN 22.85 where Sāriputta moves seamlessly from *khīṇāsava bhikkhu* to *Tathāgata*), *Tathāgata* designates any fully awakened being liberated from aggregate-clinging.',
    teachingTakeaway:
      'The post-mortem *avyākata* question concerns the fate of *any* liberated arahant/Tathāgata once the five aggregates cease—not a unique divine exception.',
    distractorAnalysis: {
      1: {
        trapName: 'Solar-Mythology Fiction',
        whyTempting: '19th-century solar-myth theorists tried reducing Buddha legends to sun myths.',
        refutation: 'Wholly refuted by historical and textual Nikāya scholarship.',
      },
      2: {
        trapName: 'Unawakened-Person Error',
        whyTempting: 'In SN 12.15 or DN 9, conventional *satta* ("being") is also used.',
        refutation: 'Unawakened beings *do* undergo dependent rebirth (*upapajjati*), whereas the *avyākata* question specifically asks about the *Tathāgata* (whose rebirth fuel is gone).',
      },
      3: {
        trapName: 'Theistic Projection',
        whyTempting: 'None.',
        refutation: 'Incompatible with Buddhist non-theism.',
      },
    },
  },
  {
    id: 'bn-q138',
    number: 138,
    tier: 'Intermediate',
    subfield: 'avyakata-middle-way',
    topic: 'Soul & Body Identical vs. Different (Avyākata Pair 3)',
    sourceAnchor: 'DN 6 (Mahāli Sutta); DN 7 (Jāliya Sutta); MN 63',
    stem: 'Why does the Buddha refuse both propositions of the third *avyākata* pair—"The soul/life-principle (*jīva*) is identical with the body (*sarīra*)" and "The soul is one thing, the body another"?',
    options: [
      'Because "soul = body" collapses into physicalist annihilationism (*ucchedavāda*) at death, while "soul ≠ body" collapses into eternalist substance-dualism (*sassatavāda*)—both presupposing an independent *jīva/attā* entity absent from dependent co-arising',
      'Because the body is unreal while the *jīva* is an eternal Jain monad',
      'Because he waited until later Abhidharma councils to decide which was true',
      'Because *sarīra* means "mind" in Pāli rather than "body"',
    ],
    correctIndex: 0,
    correctExplanation:
      'As DN 6 and DN 7 (*Mahāli* and *Jāliya Suttas*) illuminate alongside MN 63 and SN 12.35, affirming *"tam jīvaṃ taṃ sarīraṃ"* (soul = body) endorses materialist annihilationism (when the body breaks up, the being is utterly wiped out), whereas affirming *"aññaṃ jīvaṃ aññaṃ sarīraṃ"* (soul ≠ body) posits an immutable spiritual substance dwelling inside a shell like a sword in a sheath (*sassatavāda*). Both reify *jīva/attā*, so the Middle Way sets both aside.',
    teachingTakeaway:
      'Every pair in the 10 *avyākata* maps onto the *sassata vs. uccheda* axis: rejecting both *"jīva = body"* and *"jīva ≠ body"* refuses both materialism and Cartesian-style soul dualism.',
    distractorAnalysis: {
      1: {
        trapName: 'Jain-Jīva Intrusion',
        whyTempting: 'Jains taught distinct eternal *jīvas*.',
        refutation: 'The Buddha explicitly rejects *aññaṃ jīvaṃ aññaṃ sarīraṃ* as an eternalist extreme.',
      },
      2: {
        trapName: 'Deferred-Decision Myth',
        whyTempting: 'None.',
        refutation: 'Abhidharma preserves the same non-dual process view without positing a *jīva*.',
      },
      3: {
        trapName: 'Lexical Error',
        whyTempting: 'None.',
        refutation: '*Sarīra* unequivocally means physical body.',
      },
    },
  },
  {
    id: 'bn-q139',
    number: 139,
    tier: 'Advanced',
    subfield: 'avyakata-middle-way',
    topic: 'Upasīva’s Flame Simile in the Suttanipāta',
    sourceAnchor: 'Snp 5.7 (Upasīvamāṇavapucchā)',
    stem: 'In the ancient *Pārāyanavagga* verse dialogue (Snp 5.7), when Upasīva asks whether a liberated sage "does not exist, or remains forever intact without disease (*niccaṃ arogo*)", what poetic answer does the Buddha give?',
    options: [
      '"Just as a flame blown out by a gust of wind goes to rest and cannot be reckoned (*atthaṃ paleti na upeti saṅkhaṃ*), so the sage freed from the name-group goes to rest and cannot be reckoned; when all phenomena (*dhammā*) are removed, all pathways of speech (*vādapathā*) are also removed"',
      '"The sage sits eternally intact in an unblemished golden palace"',
      '"The sage turns into a gust of wind blowing eternally across the Himalayas"',
      '"The sage continues speaking debates in heaven forever"',
    ],
    correctIndex: 0,
    correctExplanation:
      'Snp 5.7 (*Upasīva-māṇava-pucchā*) is one of the oldest extant poetic expressions of the *avyākata* solution: *"Accī yathā vātavegena khitto atthaṃ paleti na upeti saṅkhaṃ... sabbesu dhammesu samūhatesu, samūhatā vādapathā pi sabbe."* Neither annihilated as a broken thing nor surviving eternally "without disease" as an *attā*-entity, the sage goes beyond conceptual reckoning (*na upeti saṅkhaṃ*) and linguistic assertion (*vādapatha*).',
    teachingTakeaway:
      'Notice the identical technical root across prose MN 72 and archaic verse Snp 5.7: *na upeti (saṅkhaṃ)*—"does not enter conceptual reckoning."',
    distractorAnalysis: {
      1: {
        trapName: 'Eternalist-Heaven Misread',
        whyTempting: 'Literally Upasīva’s own second alternative (*sassatiyā samāno... arogo*)!',
        refutation: 'The Buddha refuses Upasīva’s alternative directly via the extinguished-flame verse.',
      },
      2: {
        trapName: 'Literalizing the Wind-Simile',
        whyTempting: 'Mistakes the instrument (*vātavega*, gust of wind) for the destination.',
        refutation: 'The flame *goes to rest* (*atthaṃ paleti*) beyond counting—it does not turn into wind.',
      },
      3: {
        trapName: 'Contradiction with Vādapatha',
        whyTempting: 'None.',
        refutation: 'Snp 5.7 explicitly says all pathways of speech/assertion (*vādapathā*) are removed.',
      },
    },
  },
  {
    id: 'bn-q140',
    number: 140,
    tier: 'Expert',
    subfield: 'buddhavacana-mahapadesa',
    topic: 'Dialectal Flexibility vs. Vedic Chandas (Vinaya Cullavagga V.33)',
    sourceAnchor: 'Vinaya Cullavagga V.33 (Sakāya Niruttiyā)',
    stem: 'When two brahmin monks asked to standardize the Buddha’s words into Vedic poetic Sanskrit (*chandaso āropema*), why did the Buddha refuse and permit monks to learn Buddhavacana *sakāya niruttiyā*?',
    options: [
      'To forbid locking the Dhamma into an elite sacred priestly language, allowing the Buddha’s own Middle Indo-Aryan idiom / regional vernaculars (*sakāya niruttiyā*) so people across regions could understand the teaching directly',
      'Because the Buddha forbade learning any grammar or foreign languages',
      'Because only Classical Pāli—already fixed as a dead liturgical tongue in 500 BCE—was allowed',
      'To replace all prose discourses with wordless instrumental music',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Cullavagga V.33, the Buddha rebukes turning *Buddhavacana* into elite Vedic *chandas* (Sanskrit metered scripture), ruling instead *"anujānāmi bhikkhave sakāya niruttiyā buddhavacanaṃ pariyāpuṇituṃ"*—variously interpreted by modern philologists as "in each monk’s own regional dialect" (making Dhamma accessible across North India) or "in the Buddha’s own vernacular speech" (as Buddhaghosa glossed *Māgadhī*), both sharply rejecting Vedic priestly linguistic monopoly!',
    teachingTakeaway:
      'Unlike Vedic Brahmanism’s claim that Sanskrit syllables carry intrinsic magical power, early Buddhism prioritizes *transmissible semantic understanding* across Prakrit vernaculars.',
    distractorAnalysis: {
      1: {
        trapName: 'Anti-Linguistic Error',
        whyTempting: 'None.',
        refutation: 'Early Buddhist communities translated across Prakrits, Gāndhārī, Hybrid Sanskrit, Chinese, and Tibetan precisely on this principle.',
      },
      2: {
        trapName: 'Dead-Language Anachronism',
        whyTempting: 'Later Theravāda treated Pāli as *mūlabhāsā* (root language).',
        refutation: 'Pāli itself is a standardized Middle Indo-Aryan literary dialect formed over centuries—the Buddha taught across living North Indian Prakrits.',
      },
      3: {
        trapName: 'Musical Foil',
        whyTempting: 'None.',
        refutation: 'Vinaya strictly regulates monks singing Dhamma in drawn-out musical melodies (*āyatakena gītassarena*).',
      },
    },
  },
  {
    id: 'bn-q141',
    number: 141,
    tier: 'Intermediate',
    subfield: 'four-noble-truths',
    topic: 'Fourfold Truth Analysis in MN 141 (Saccavibhaṅga)',
    sourceAnchor: 'MN 141 (Saccavibhaṅga Sutta)',
    stem: 'In MN 141 (*Saccavibhaṅga Sutta*), why does the Buddha praise Sāriputta and Mahāmoggallāna side-by-side in connection with the Four Noble Truths?',
    options: [
      'He compares Sāriputta to a biological mother who gives birth (leading disciples to stream-entry by penetrating the Four Noble Truths) and Moggallāna to a foster mother who raises the child to maturity (arahantship)—followed by Sāriputta’s exhaustive analytical breakdown of every sub-clause of all four truths',
      'He assigns Sāriputta to laypeople and Moggallāna to devas exclusively',
      'He says Sāriputta teaches only Truths 1–2 while Moggallāna teaches Truths 3–4',
      'He criticizes analytical explanation of the Four Truths as inferior to wordless silence',
    ],
    correctIndex: 0,
    correctExplanation:
      'MN 141 models canonical continuity of *Buddhavacana*: after the Buddha announces the Four Truths briefly and retires, Sāriputta delivers a razor-sharp analytical commentary unpacking every term of *dukkha* (birth, aging, death, sorrow, etc.), *samudaya*, *nirodha*, and every single factor of the Eightfold Path—demonstrating how awakened disciples (*sāvakabhāsita*) transmit authentic *Buddhavacana* harmoniously.',
    teachingTakeaway:
      'MN 141 shows that analytical exposition by chief disciples (*Sāriputta*) stands fully inside authoritative Nikāya *Buddhavacana*.',
    distractorAnalysis: {
      1: {
        trapName: 'Audience Split Error',
        whyTempting: 'Moggallāna often visits deva realms in MN 37 / SN 40.',
        refutation: 'MN 141 explicitly assigns stream-entry vs. highest goal (*sotāpatti* vs. *uttamattha*) inside the monastic saṅgha.',
      },
      2: {
        trapName: 'Truth-Splitting Error',
        whyTempting: 'None.',
        refutation: 'Sāriputta expounds all four truths completely in MN 141.',
      },
      3: {
        trapName: 'Anti-Analytical Misread',
        whyTempting: 'None.',
        refutation: 'The Buddha praises Sāriputta as *"paṇḍito"* ("wise") specifically for his crisp analytical exposition.',
      },
    },
  },
  {
    id: 'bn-q142',
    number: 142,
    tier: 'Advanced',
    subfield: 'four-noble-truths',
    topic: 'Sankhāra-Dukkhatā & Neutral Feeling (MN 44)',
    sourceAnchor: 'MN 44 (Cūḷavedalla Sutta); SN 36.6',
    stem: 'In MN 44 (*Cūḷavedalla Sutta*), what underlying tendency (*anusaya*) lurks beneath neutral ("neither-painful-nor-pleasant") feeling (*adukkhamasukhā vedanā*), and what constitutes its true pleasant/unpleasant aspect?',
    options: [
      'Ignorance (*avijjānusaya*) underlies neutral feeling; its pleasant side is *knowledge* (*ñāṇasukhā*) of its rise and fall, while its painful side is *non-knowledge* (*aññāṇadukkhā*)',
      'Sensual lust underlies neutral feeling, and nothing underlies pleasant feeling',
      'Neutral feeling is completely liberated and identical to nibbāna automatically',
      'Aversion underlies neutral feeling, making equanimity an angry state',
    ],
    correctIndex: 0,
    correctExplanation:
      'Dhammadinnā’s subtle psychology in MN 44 pairs the three *vedanās* with three latent tendencies: *rāgānusaya* underlies pleasant feeling, *paṭighānusaya* underlies painful feeling, and *avijjānusaya* underlies neutral feeling! Moreover, she explains that neutral feeling’s "happiness" lies in clear *ñāṇa* (insight into its impermanence), whereas *aññāṇa* (dull unawareness) renders it *dukkha* (*saṅkhāra-dukkhatā*).',
    teachingTakeaway:
      'Ordinary neutral feeling ("feeling nothing special") is NOT enlightened equanimity—without insight (*ñāṇa*), it is steeped in *avijjā*!',
    distractorAnalysis: {
      1: {
        trapName: 'Swapped Anusaya Error',
        whyTempting: 'Mixes up the three *anusayas*.',
        refutation: 'Lust (*rāga*) underlies pleasant feeling, resistance (*paṭigha*) painful, and ignorance (*avijjā*) neutral.',
      },
      2: {
        trapName: 'Dull-Neutrality Confusion',
        whyTempting: 'Many meditators mistake numb, blank neutrality for *nibbāna*.',
        refutation: 'MN 44 explicitly flags *avijjānusaya* inside ordinary neutral feeling.',
      },
      3: {
        trapName: 'Aversion Intrusion',
        whyTempting: 'None.',
        refutation: 'Aversion underlies painful feeling, not neutral feeling.',
      },
    },
  },
  {
    id: 'bn-q143',
    number: 143,
    tier: 'Intermediate',
    subfield: 'five-aggregates',
    topic: 'No Refuge in Aggregates Like Five Murderers (SN 22.86 / SN 35.238)',
    sourceAnchor: 'SN 22.84; SN 35.238; SN 22.100',
    stem: 'In SN 22.100 (*Gaddulabaddha Sutta II*), why does the Buddha compare a worldling’s relationship to the five clinging aggregates to a dog tied by a leash to a stout post or pillar?',
    options: [
      'Because however much an uninstructed person runs around philosophizing or craving, they circle endlessly around the five aggregates—standing, sitting, or lying down right beside the pillar of *sakkāyadiṭṭhi* ("I am form...")—just as a leashed dog circles one post',
      'Because dogs possess eternal souls unlike human beings',
      'Because the five aggregates are an unbreakable cosmic pillar that can never be untied',
      'Because practicing ethics binds one permanently to saṃsāra',
    ],
    correctIndex: 0,
    correctExplanation:
      'In SN 22.99–100 (*Gaddulabaddha Suttas*), the Buddha uses the leashed-dog simile (*gaddulabaddho*) to show how uninstructed beings—even when pondering cosmic origins or fleeing pain—keep circling the exact same five *upādānakkhandhas* because they keep regarding each aggregate as "this is mine, I am this, this is my self." Only seeing *netaṃ mama...* unhooks the leash.',
    teachingTakeaway:
      'Think of SN 22.100’s image whenever ego keeps reinventing itself: switching from worldly ambition to spiritual vanity is still running in circles around the same post.',
    distractorAnalysis: {
      1: {
        trapName: 'Literalist Simile Confusion',
        whyTempting: 'None.',
        refutation: 'The dog symbolizes the craving-bound mind circling the aggregates.',
      },
      2: {
        trapName: 'Fatalist Misread',
        whyTempting: 'Focuses on "stout post."',
        refutation: 'SN 22.100 immediately prescribes training the mind to drop *netaṃ mama* and gain full liberation (*cittañ ca vimuccati*).',
      },
      3: {
        trapName: 'Antinomian Trap',
        whyTempting: 'None.',
        refutation: 'Ethics breaks the leash alongside wisdom; craving—not *sīla*—is the leash.',
      },
    },
  },
  {
    id: 'bn-q144',
    number: 144,
    tier: 'Advanced',
    subfield: 'five-aggregates',
    topic: 'Master-Painter Mind Creating Saṃsāra (SN 22.100)',
    sourceAnchor: 'SN 22.100 (Gaddulabaddha Sutta II)',
    stem: 'Immediately after the leashed-dog simile in SN 22.100, what does the Buddha compare the variegated biodiversity of saṃsāric realms (*sañcitta-citta*) to?',
    options: [
      'A master painter (*cittakāra*) painting diverse forms upon a smooth panel—proving that *citta* (the mind/volition) itself is even more variegated than the animal realm (*tiracchānayoni*) because beings are fashioned by mind-driven *kamma*',
      'A purely mechanical clock wound once by Brahmā',
      'An illusion where animals have zero sentience',
      'An eternal Platonic blueprint fixed before time',
    ],
    correctIndex: 0,
    correctExplanation:
      'SN 22.100 contains the celebrated pun on *citta* ("mind" and "variegated/painted artwork"): *"Just as a skilled painter (*cittakāra*) creates any figure out of dyes, even more variegated (*cittatara*) than the animal kingdom is this mind (*citta*)!"* Thus understanding how mind shapes conditioned rebirth motivates thorough examination of one’s own *citta* rather than blaming fate.',
    teachingTakeaway:
      'Notice the interplay of *citta* (mind) and *citta* (variegated): *kamma* as volitional *cetanā* paints the rich diversity of *saṃsāra* without a Creator God.',
    distractorAnalysis: {
      1: {
        trapName: 'Clockwork-Theism Foil',
        whyTempting: 'None.',
        refutation: 'Incompatible with *citta*-driven *paṭiccasamuppāda*.',
      },
      2: {
        trapName: 'Cartesian Automaton Error',
        whyTempting: 'None.',
        refutation: 'Early Buddhism affirms full sentience and moral consideration for animals.',
      },
      3: {
        trapName: 'Eternal-Blueprint Foil',
        whyTempting: 'None.',
        refutation: 'The "painting" is constantly redrawn by dynamic *cetanā* and *saṅkhārā*.',
      },
    },
  },
  {
    id: 'bn-q145',
    number: 145,
    tier: 'Expert',
    subfield: 'five-aggregates',
    topic: 'Six Aggregations of Self-View vs. Tathāgata’s Freedom (SN 22.87–88 / MN 22)',
    sourceAnchor: 'MN 22 (Alagaddūpama Sutta)',
    stem: 'In MN 22 (*Alagaddūpama Sutta*), why does the Buddha declare that the Tathāgata "cannot be traced (*ananuvejjo*) even in this very life" (*diṭṭheva dhamme*), and why do gods like Indra, Brahmā, and Pajāpati fail to locate a liberated monk’s consciousness?',
    options: [
      'Because a liberated monk’s consciousness has ceased to take fuel-foothold in any of the five aggregates or four elements—leaving zero karmic or essentialist coordinates by which even gods could track him as an identifiable ego-entity',
      'Because arahants turn physically invisible to human and divine eyesight upon awakening',
      'Because gods are completely blind and cannot perceive the physical world',
      'Because a liberated monk’s soul ascends above Brahmā’s palace to a secret heaven',
    ],
    correctIndex: 0,
    correctExplanation:
      'In MN 22 (echoed by SN 22.85 and SN 12.64), the Buddha declares *"diṭṭheva dhamme Tathāgato ananuvejjo"* ("even here and now, a Tathāgata is untraceable"): Indra, Brahmā, and Pajāpati searching for *"where the liberated monk’s consciousness is supported (*nissitaṃ viññāṇaṃ*)"* cannot locate any attachment-foothold. Note this is *not* physical invisibility (gods and humans see the monk walking!), but complete absence of ego-support (*patiṭṭhā*) in clinging.',
    teachingTakeaway:
      '*Ananuvejjo* ("untraceable") in MN 22 means zero *upādāna*-foothold for rebirth or substantialist pinpointing—not Harry-Potter invisibility nor a super-heaven!',
    distractorAnalysis: {
      1: {
        trapName: 'Invisibility Literalism',
        whyTempting: 'Sounds mysterious when gods "can’t find him."',
        refutation: 'MN 22 specifies what gods cannot find: *where his consciousness is supported/clinging* (*nissitaṃ*), not his visible body.',
      },
      2: {
        trapName: 'Deva-Blindness Foil',
        whyTempting: 'None.',
        refutation: 'Devās converse directly with the Buddha and monks throughout the Nikāyas.',
      },
      3: {
        trapName: 'Super-Heaven Eternalism',
        whyTempting: 'Upaniṣadic *brahmaloka* above Indra.',
        refutation: 'MN 22 explicitly denies any "support" (*nissita*) anywhere in the cosmos.',
      },
    },
  },
  {
    id: 'bn-q146',
    number: 146,
    tier: 'Intermediate',
    subfield: 'three-marks',
    topic: 'Distinction Between Conditioned Pain and Nibbāna’s Peace (MN 59)',
    sourceAnchor: 'MN 59 (Bahuvedanīya Sutta)',
    stem: 'In MN 59 (*Bahuvedanīya Sutta*), when Udāyin objects "How can cessation of perception and feeling (*saññāvedayitanirodha*) be counted as happiness (*sukha*) if nothing is felt there?", how does the Buddha reply?',
    options: [
      '"Not only pleasant *feeling* is counted as happiness; wherever and however happiness is attained—including freedom from the turbulence of feeling—the Tathāgata recognizes that as happiness (*sukha*)"',
      '"In cessation, an eternal blissful soul keeps feeling subtle divine tickles"',
      '"I misspoke earlier; cessation is actually sheer misery"',
      '"Only physical bodily pleasures count as genuine happiness"',
    ],
    correctIndex: 0,
    correctExplanation:
      'Udāyin raises an astute philosophical objection in MN 59: how can a state devoid of *vedanā* (*yaṃ vedayitaṃ natthi*) be called *sukha*? The Buddha replies brilliantly: *"The Tathāgata does not recognize happiness exclusively as pleasant feeling (*na kho Ānanda sukhaṃ yeva vedanaṃ sandhāya Tathāgato sukhasmiṃ paññāpeti*); rather, wherever and in whatever way happiness (*freedom from dukkha/turmoil*) is found, the Tathāgata declares that to be happiness."* ',
    teachingTakeaway:
      'MN 59 breaks the false assumption that *sukha* always requires an ego feeling a pleasant *vedanā*: peace-as-relief (*vūpasama-sukha*) transcends hedonic sensation.',
    distractorAnalysis: {
      1: {
        trapName: 'Subtle-Bliss-Soul Intrusion',
        whyTempting: 'Classic Vedāntic reply to the *saññāvedayitanirodha* objection.',
        refutation: 'The Buddha explicitly concedes *yaṃ tattha vedayitaṃ natthi* ("there is nothing felt there")—and redefines *sukha* around *peace/freedom*, not hidden subtle sensation.',
      },
      2: {
        trapName: 'Retraction Fabrication',
        whyTempting: 'None.',
        refutation: 'The Buddha defends calling cessation *sukha* against Pañcakaṅga’s and Udāyin’s confusion.',
      },
      3: {
        trapName: 'Carvāka Inversion',
        whyTempting: 'None.',
        refutation: 'Literally the opposite of MN 59’s ascending ladder of nine progressively subtler happinesses.',
      },
    },
  },
  {
    id: 'bn-q147',
    number: 147,
    tier: 'Advanced',
    subfield: 'dependent-co-arising',
    topic: 'Six-Step Contemplation of Contact & Feeling (SN 12.19)',
    sourceAnchor: 'SN 12.19 (Bālapaṇḍita Sutta)',
    stem: 'In SN 12.19 (*Bālapaṇḍita Sutta*), what differentiates the fool (*bāla*) and the wise person (*paṇḍita*) regarding the same body and external name-and-form?',
    options: [
      'Both possess a body and encounter external name-and-form conditioned by ignorance and craving, yet the fool has NOT abandoned ignorance and craving (so upon death they re-arise to *dukkha*), whereas the wise person HAS abandoned ignorance and craving (so upon death they make an end of *dukkha*)',
      'The fool has five aggregates whereas the wise person has six eternal elements',
      'The fool experiences dependent co-arising while the wise person operates by pure random chance',
      'The wise person’s physical body never dissolves at death',
    ],
    correctIndex: 0,
    correctExplanation:
      'SN 12.19 draws a crystal-clear contrast: both *bāla* and *paṇḍita* stand inside the same conditioned embodiment (*imassa kāyassa ca bāhirāya ca nāmarūpassa*) caused by past ignorance and craving. The sole difference is *brahmacariya*-praxis in the present life: one leaves *avijjā* and *taṇhā* intact and continues the *paṭiccasamuppāda* cycle; the other uproots them completely and ends rebirth.',
    teachingTakeaway:
      'Same biological condition, radically different conditional trajectory depending on whether *avijjā* and *taṇhā* are maintained or uprooted.',
    distractorAnalysis: {
      1: {
        trapName: 'Ontological Elite Error',
        whyTempting: 'Imagines wise sages are made of a different metaphysical substance.',
        refutation: 'SN 12.19 explicitly equates the embodied constitution of both fool and sage.',
      },
      2: {
        trapName: 'Randomness Escape Myth',
        whyTempting: 'Assumes freedom means escaping causality into randomness.',
        refutation: 'Liberation operates *by* causal cessation (*paṭiloma*), never randomness.',
      },
      3: {
        trapName: 'Physical Immortality Myth',
        whyTempting: 'None.',
        refutation: 'SN 12.19 explicitly discusses both at *"the breakup of the body"* (*kāyassa bhedā*).',
      },
    },
  },
  {
    id: 'bn-q148',
    number: 148,
    tier: 'Intermediate',
    subfield: 'ayatanas-dhatus',
    topic: 'Sixfold Analysis of Contact in SN 35.93',
    sourceAnchor: 'SN 35.93 (Dvaya Sutta II)',
    stem: 'In SN 35.93 (*Dvaya Sutta*), why does the Buddha say consciousness (*viññāṇa*) arises strictly "in dependence on a dyad (*dvayaṃ paṭicca*)"?',
    options: [
      'Because each sense consciousness arises only when an internal sense base (e.g., eye) and its corresponding external object (e.g., visible form) come together—both members of the dyad being unstable, impermanent, and shifting, making the resulting consciousness equally impermanent',
      'Because consciousness arises from a dyad of Eternal Soul (*puruṣa*) and Eternal Matter (*prakṛti*)',
      'Because two eternal gods jointly manufacture human thoughts',
      'Because consciousness requires both sleeping and waking simultaneously',
    ],
    correctIndex: 0,
    correctExplanation:
      'SN 35.92–93 (*Dvaya Suttas*) state both epistemologically ("a dyad" = the 6 pairs of internal + external *āyatanas*) and causally: *"Dvayaṃ bhikkhave paṭicca viññāṇaṃ sambhoti"*—consciousness arises strictly in dependence on organ + object. Since both organ and object are impermanent, changing, and non-self, how could the consciousness produced by two shifting conditions possibly be permanent?!',
    teachingTakeaway:
      'SN 35.93 gives an airtight causal proof of *viññāṇa*’s impermanence: an effect born of two impermanent parents (*organ + object*) cannot inherit permanence.',
    distractorAnalysis: {
      1: {
        trapName: 'Sāṅkhya Dualism Intrusion',
        whyTempting: '*Puruṣa + prakṛti* is India’s most famous philosophical dyad.',
        refutation: 'SN 35.93 explicitly defines *dvaya* as *eye + forms*, *ear + sounds*, etc. through *mind + dhammas*.',
      },
      2: {
        trapName: 'Polytheistic Foil',
        whyTempting: 'None.',
        refutation: 'Uncanonical.',
      },
      3: {
        trapName: 'Sleep-Waking Foil',
        whyTempting: 'None.',
        refutation: 'Unrelated to *dvaya* in SN 35.93.',
      },
    },
  },
  {
    id: 'bn-q149',
    number: 149,
    tier: 'Advanced',
    subfield: 'avyakata-middle-way',
    topic: 'Vacchagotta’s Final Awakening in MN 72 & MN 73',
    sourceAnchor: 'MN 72 (Aggivacchagotta Sutta); MN 73 (Mahāvacchagotta Sutta)',
    stem: 'What happened philosophically to the wanderer Vacchagotta across MN 72 (*Aggivacchagotta Sutta*) and MN 73 (*Mahāvacchagotta Sutta*) once he grasped the extinguished-fire simile?',
    options: [
      'He abandoned his obsessive attachment to the ten speculative views, took refuge as a lay follower in MN 72, and later ordained in MN 73 to verify the *dhamma*-analysis of wholesome/unwholesome states and attain full arahantship—proving the *avyākata* silence leads directly to liberation rather than unresolved perplexity',
      'He rejected Buddhism in anger and founded the eternalist Ājīvika school',
      'He persisted in arguing forever until the Buddha finally revealed the world is eternal',
      'He remained silent for forty years without practicing meditation',
    ],
    correctIndex: 0,
    correctExplanation:
      'Reading the Vacchagotta trilogy together (SN 44.8/10, MN 72, MN 73) shows a complete pedagogical arc: first Vacchagotta is bewildered by silence (SN 44.10) and misled by views; in MN 72 the fire simile breaks his attachment to speculative alternatives so he takes refuge; and in MN 73 (*Mahāvacchagotta Sutta*) he receives direct practical teaching on wholesome/unwholesome conduct, ordains, and attains arahantship with the three knowledges.',
    teachingTakeaway:
      'Vacchagotta’s journey proves the *avyākata* method works: dismantling bad questions clears the ground for liberating praxis.',
    distractorAnalysis: {
      1: {
        trapName: 'Inverted Outcome',
        whyTempting: 'Vacchagotta did express initial bewilderment (*sammoho*) in MN 72 and SN 44.10.',
        refutation: 'By the close of MN 72 he rejoices with the tree-branch simile and takes refuge; in MN 73 he becomes an arahant.',
      },
      2: {
        trapName: 'Secret-Answer Myth',
        whyTempting: 'None.',
        refutation: 'The Buddha never retreats from setting aside the 10 *avyākata*.',
      },
      3: {
        trapName: 'Quietist Paralysis Foil',
        whyTempting: 'None.',
        refutation: 'MN 73 depicts active ethical, meditative, and wisdom training (*samatha-vipassanā*).',
      },
    },
  },
  {
    id: 'bn-q150',
    number: 150,
    tier: 'Expert',
    subfield: 'avyakata-middle-way',
    topic: 'DN 16’s Final Lion’s Roar on Impermanence of Saṅkhārā',
    sourceAnchor: 'DN 16 (Mahāparinibbāna Sutta)',
    stem: 'How do the Buddha’s final recorded words in DN 16 (*"Handa dāni bhikkhave āmantayāmi vo: vayadhammā saṅkhārā, appamādena sampādetha"*) simultaneously encapsulate the Three Marks, Dependent Co-Arising, and Soteriological Pragmatism?',
    options: [
      'By declaring all conditioned formations subject to dissolution (*vayadhammā saṅkhārā*)—directly echoing *anicca/dukkha* and conditional cessation—while charging disciples to strive diligently (*appamādena sampādetha*) rather than mourning an eternal personality or speculating about post-mortem metaphysics',
      'By declaring that conditioned formations last forever while only human bodies decay',
      'By appointing Ānanda as the infallible earthly incarnation of the Buddha-Soul',
      'By commanding disciples to abandon meditation and memorize only cosmological timelines',
    ],
    correctIndex: 0,
    correctExplanation:
      'The *pacchimavācā* (final utterance) of DN 16 unites philosophy and practice in six Pāli words: *"Vayadhammā saṅkhārā; appamādena sampādetha"* ("All conditioned things are of the nature to vanish; strive on with heedfulness"). Even the Buddha’s own physical body is a *saṅkhāra* subject to dissolution (*vaya*, AN 3.47), while liberating effort (*appamāda*) belongs strictly to present-moment mindfulness.',
    teachingTakeaway:
      'The Buddha’s dying words mirror his first sermon (*yaṃ kiñci samudayadhammaṃ sabbaṃ taṃ nirodhadhammaṃ*): conditioned dissolution is universal, and heedfulness (*appamāda*) is the response.',
    distractorAnalysis: {
      1: {
        trapName: 'Selective Permanence Error',
        whyTempting: 'None.',
        refutation: '*Saṅkhārā* encompasses all conditioned physical and mental formations alike.',
      },
      2: {
        trapName: 'Successor-Pontiff Myth',
        whyTempting: 'Devotees wanted a personal successor.',
        refutation: 'DN 16 explicitly appoints *Dhamma and Vinaya*, not a human successor.',
      },
      3: {
        trapName: 'Speculative Reversal',
        whyTempting: 'None.',
        refutation: 'Opposite of *appamādena sampādetha*.',
      },
    },
  },
];
