import type { ExamQuestion } from '../../../types/philosophy.ts';

export const questionsPart1: ExamQuestion[] = [
  {
    id: 'ebp-q051',
    number: 51,
    tier: 'Basic',
    subfield: 'eightfold-path',
    topic: 'The Middle Way Twin Extremes',
    sourceAnchor: 'SN 56.11 (Dhammacakkappavattana Sutta)',
    stem: 'In the Buddha’s first discourse (SN 56.11), what two practical extremes does the Noble Eightfold Path explicitly reject as "low, vulgar, ignoble, and unbeneficial"?',
    options: [
      'Householder generosity and monastic mendicancy',
      'Devotion to sensual indulgence (kāmasukhallikānuyoga) and devotion to self-mortification (attakilamathānuyoga)',
      'Analytical philosophy and silent meditation',
      'Faith in the Buddha and adherence to the Vinaya',
    ],
    correctIndex: 1,
    correctExplanation:
      'SN 56.11 opens by warning renunciants against *kāmasukhallikānuyoga* (craving-driven sensual indulgence) and *attakilamathānuyoga* (painful, ignoble self-torture), defining the Noble Eightfold Path as the *majjhimā paṭipadā* (Middle Way) generating vision, knowledge, peace, and nibbāna.',
    teachingTakeaway:
      'Early Buddhism’s Middle Way is not lukewarm compromise; it rejects both hedonic enslavement and punitive body-hatred.',
    distractorAnalysis: {
      0: {
        trapName: 'Lay-vs.-Monastic Opposition',
        whyTempting: 'Assumes lay generosity and monastic renunciation are extremes.',
        refutation: 'Both lay generosity and ethical monasticism are praised throughout the Nikāyas.',
      },
      2: {
        trapName: 'Reason-vs.-Meditation Dichotomy',
        whyTempting: 'Modern dichotomy between intellect and contemplation.',
        refutation: 'The Eightfold Path integrates cognitive discernment (*sammā-diṭṭhi*) and concentration (*sammā-samādhi*).',
      },
      3: {
        trapName: 'Authority-vs.-Discipline False Binary',
        whyTempting: 'Mistakes external supports for extremes.',
        refutation: 'Confidence and Vinaya discipline support the Middle Way rather than violating it.',
      },
    },
  },
  {
    id: 'ebp-q052',
    number: 52,
    tier: 'Basic',
    subfield: 'eightfold-path',
    topic: 'Four Components of Right Speech',
    sourceAnchor: 'SN 45.8 (Magga-vibhaṅga Sutta)',
    stem: 'Which four verbal abstentions define Right Speech (sammā-vācā) in SN 45.8?',
    options: [
      'Abstaining from poetry, philosophy, humor, and public debate',
      'Abstaining from false speech, divisive/slanderous speech, harsh/abusive speech, and idle chatter',
      'Abstaining from all spoken language for six months each year',
      'Abstaining from Sanskrit, dialect, singing, and legal testimony',
    ],
    correctIndex: 1,
    correctExplanation:
      'SN 45.8 uniformly defines *sammā-vācā* as abstaining from lying (*musāvādā*), divisive/malicious tale-bearing (*pisuṇāya vācāya*), harsh/abusive words (*pharusāya vācāya*), and frivolous/empty chatter (*samphappalāpā*).',
    teachingTakeaway:
      'Right Speech evaluates not just factual truth, but unity, gentleness, and meaningful purpose.',
    distractorAnalysis: {
      0: {
        trapName: 'Anti-Intellectual Silence Myth',
        whyTempting: 'Confuses Right Speech with total verbal austerity.',
        refutation: 'Early monks composed *Theragāthā/Therīgāthā* verse and engaged in structured Dhamma debate.',
      },
      2: {
        trapName: 'Dumb-Ascetic Vow Error',
        whyTempting: 'In the Vinaya, the Buddha actually forbade the "dumb vow" (*mūgabbata*) of non-Buddhist ascetics.',
        refutation: 'Right Speech regulates *ethical* communication rather than imposing mute vows.',
      },
      3: {
        trapName: 'Linguistic Purism Confusion',
        whyTempting: 'Echoes Vinaya debates on chanting styles.',
        refutation: 'The Buddha explicitly allowed monks to learn his teaching in their own dialects (*sakāya niruttiyā*).',
      },
    },
  },
  {
    id: 'ebp-q053',
    number: 53,
    tier: 'Intermediate',
    subfield: 'eightfold-path',
    topic: 'Criteria for Difficult Truthful Speech',
    sourceAnchor: 'MN 58 (Abhayarājakumāra Sutta)',
    stem: 'In MN 58, Prince Abhaya challenges the Buddha over speaking harsh truths to Devadatta. Under which two conditions does the Tathāgata actually speak words that are factual and beneficial yet unpleasant/disagreeable to hearers?',
    options: [
      'Whenever the speaker feels righteous anger toward stubborn opponents',
      'Only when the speech is true, factual, AND beneficial—spoken at the proper time (*kālaññū*) out of compassion',
      'Never; Right Speech strictly forbids saying anything that causes a listener discomfort',
      'Whenever it wins a public debate regardless of the listener’s welfare',
    ],
    correctIndex: 1,
    correctExplanation:
      'MN 58 lays out a six-cell truth-utility-pleasantness matrix: the Tathāgata *never* speaks what is untrue or unbeneficial; regarding speech that is *true, factual, and connected with benefit* (*bhūtaṃ tacchaṃ atthasaṃhitaṃ*), he knows the right time to utter it whether pleasant or disagreeable—comparing it to pulling a sharp pebble from a child’s throat out of compassion.',
    teachingTakeaway:
      'Buddhist Right Speech is not cowardly niceness; compassionate timing sometimes demands telling hard truths.',
    distractorAnalysis: {
      0: {
        trapName: 'Righteous-Anger Justification',
        whyTempting: 'People often excuse harsh scolding as "speaking truth to power."',
        refutation: 'Anger destroys *avyāpāda* and turns speech into *pharusā vācā*; MN 58 bases corrective speech strictly on *anukampā* (compassion).',
      },
      2: {
        trapName: 'Polite-Evasion Error',
        whyTempting: 'Confuses non-harshness with never hurting anyone’s feelings.',
        refutation: 'The pebble-in-the-throat simile explicitly explains why painful intervention can be deeply compassionate.',
      },
      3: {
        trapName: 'Debate-Trophy Fallacy',
        whyTempting: 'Reduces truth to victory in argument.',
        refutation: 'MN 58 explicitly rejects speech unconnected with genuine *attha* (spiritual welfare).',
      },
    },
  },
  {
    id: 'ebp-q054',
    number: 54,
    tier: 'Intermediate',
    subfield: 'eightfold-path',
    topic: 'Patience and Non-Ill-Will Under Provocation',
    sourceAnchor: 'MN 21 (Kakacūpama Sutta)',
    stem: 'What extreme ethical benchmark does the Simile of the Saw (MN 21) establish regarding Right Intention (non-ill-will) and Right Speech?',
    options: [
      'Retaliate verbally only after five calm warnings have been ignored',
      'Even if bandits were to saw off your limbs with a two-handled saw, giving way to hate would violate the Buddha’s teaching; train instead to keep the mind uncorrupted and radiate loving-kindness',
      'Physical self-defense is permitted for monastics whenever speech insults fail',
      'A practitioner may feel private hatred inwardly so long as outward speech remains polite',
    ],
    correctIndex: 1,
    correctExplanation:
      'MN 21 establishes the famous uncompromising ideal of *avyāpāda* and *mettā*: even under brutal bodily dismemberment with a two-handled saw, harboring a hateful mind (*manopadosa*) means failing the Master’s instruction; one trains to speak kindly and pervade the assailants with boundless goodwill.',
    teachingTakeaway:
      'MN 21 separates inner ethical purity (*citta*) from mere outward politeness under pressure.',
    distractorAnalysis: {
      0: {
        trapName: 'Escalation-Threshold Myth',
        whyTempting: 'Practical legalism sounds reasonable.',
        refutation: 'MN 21 sets no quota after which hatred becomes permissible.',
      },
      2: {
        trapName: 'Martial Exemption Error',
        whyTempting: 'Confuses lay self-defense pragmatics with monastic non-retaliation.',
        refutation: 'MN 21 addresses monastics directly and forbids even inward ill-will.',
      },
      3: {
        trapName: 'Surface-Civility Illusion',
        whyTempting: 'Mistakes polite speech for ethical mastery.',
        refutation: 'The Buddha pairs clean speech explicitly with *cittaṃ anāvilaṃ*—an uncorrupted, unangered heart.',
      },
    },
  },
  {
    id: 'ebp-q055',
    number: 55,
    tier: 'Basic',
    subfield: 'eightfold-path',
    topic: 'Three Factors of Right Action',
    sourceAnchor: 'SN 45.8 (Magga-vibhaṅga Sutta)',
    stem: 'In SN 45.8, which three abstentions define Right Action (sammā-kammanta)?',
    options: [
      'Abstaining from destroying life, taking what is not given, and sexual misconduct',
      'Abstaining from all paid work, family life, and cooked food',
      'Abstaining from lying, harsh speech, and slander',
      'Abstaining from alcohol, meat, and garlic',
    ],
    correctIndex: 0,
    correctExplanation:
      'SN 45.8 defines *sammā-kammanta* consistently as abstaining from *pāṇātipāta* (killing living beings), *adinnādāna* (stealing), and *kāmesu micchācāra* (sexual misconduct; or *abrahmacariya* for full renunciants).',
    teachingTakeaway:
      'Right Action protects life, property/trust, and bodily-relational integrity.',
    distractorAnalysis: {
      1: {
        trapName: 'Monastic-Only Conflation',
        whyTempting: 'Assumes Right Action means renouncing lay livelihoods.',
        refutation: 'Right Action applies universally to laypeople and monastics alike.',
      },
      2: {
        trapName: 'Right-Speech Overlap',
        whyTempting: 'Mixes the two adjacent *sīla* factors.',
        refutation: 'Lying, harsh speech, and slander belong to *sammā-vācā*, not *sammā-kammanta*.',
      },
      3: {
        trapName: 'Later Dietary Taboo Projection',
        whyTempting: 'Projects later East Asian Mahāyāna dietary rules onto SN 45.8.',
        refutation: 'While intoxicants fall under the fifth lay precept (*surāmeraya*), meat and garlic are not part of SN 45.8’s *sammā-kammanta* definition.',
      },
    },
  },
  {
    id: 'ebp-q056',
    number: 56,
    tier: 'Advanced',
    subfield: 'eightfold-path',
    topic: 'Subtle Wrong Livelihood in MN 117',
    sourceAnchor: 'MN 117 (Mahācattārīsaka Sutta)',
    stem: 'How does MN 117 define Wrong Livelihood (micchā-ājīva) for renunciants, exposing subtle psychological dishonesty rather than merely illegal secular jobs?',
    options: [
      'Working as a farmer or carpenter in a village monastery',
      'Scheming (kuhanā), talking/flattering for gifts (lapanā), hinting (nemittikatā), belittling/pressuring donors (nippesikatā), and pursuing gain with gain (lābhena lābhaṃ nijigīsanatā)',
      'Accepting cooked food placed into an alms bowl by laywomen',
      'Teaching the Dhamma to merchants or kings',
    ],
    correctIndex: 1,
    correctExplanation:
      'MN 117 catalogs five subtle monastic corruptions of livelihood: *kuhanā* (affecting pious airs to impress donors), *lapanā* (wheedling/flattery), *nemittikatā* (dropping indirect hints for requisites), *nippesikatā* (harassing/guilting donors), and *lābhena lābhaṃ nijigīsanatā* (using small gifts strategically to bait larger returns).',
    teachingTakeaway:
      'MN 117 turns Right Livelihood inward into radical transparency around material dependency and spiritual manipulation.',
    distractorAnalysis: {
      0: {
        trapName: 'Lay-Trade Misplacement',
        whyTempting: 'Though monastics don’t farm under Vinaya, MN 117 isn’t discussing manual labor.',
        refutation: 'MN 117 specifically targets manipulative extraction of donations.',
      },
      2: {
        trapName: 'Alms-Misunderstanding',
        whyTempting: 'Confuses legitimate alms-round with begging manipulation.',
        refutation: 'Receiving alms silently without flattery or hinting is foundational *sammā-ājīva* for bhikkhus.',
      },
      3: {
        trapName: 'Teacher-Isolation Error',
        whyTempting: 'Assumes monastics must shun merchants and rulers.',
        refutation: 'The Buddha taught Anāthapiṇḍika, Pasenadi, and Bimbisāra regularly while refusing material bribery.',
      },
    },
  },
  {
    id: 'ebp-q057',
    number: 57,
    tier: 'Intermediate',
    subfield: 'eightfold-path',
    topic: 'Monastic Wrong Livelihood in Brahmajāla',
    sourceAnchor: 'DN 1 (Brahmajāla Sutta)',
    stem: 'Why does the Brahmajāla Sutta (DN 1) classify fortune-telling, astrology, palm-reading, and matchmaking as "base arts / wrong livelihood" (tiracchāna-vijjā / micchā-ājīva) for contemplatives?',
    options: [
      'Because such skills were reserved exclusively for royal priests',
      'Because monastics supported by lay alms exploit superstition and anxiety when selling predictive or magical services rather than living by ethical restraint and Dhamma',
      'Because the Buddha considered astronomical timekeeping mathematically impossible',
      'Because only Jain ascetics were permitted to read omens',
    ],
    correctIndex: 1,
    correctExplanation:
      'In DN 1’s extensive *mahāsīla* section, the Buddha rejects earning alms/prestige via omens, dreams, palmistry, astrology, love-charms, or political mediation as *tiracchāna-vijjā* ("animal/horizontal arts" divergent from liberation) and *micchā-ājīva*.',
    teachingTakeaway:
      'Early monastic ethics strictly forbids monetizing superstition or trading mystical favors for lay patronage.',
    distractorAnalysis: {
      0: {
        trapName: 'Guild-Monopoly Confusion',
        whyTempting: 'These were indeed Brahmin/priestly trades.',
        refutation: 'The Buddha rejects them as spiritually corrupting and exploitative, not out of guild deference.',
      },
      2: {
        trapName: 'Modern Astronomy Anachronism',
        whyTempting: 'Reads "science critique" into *tiracchāna-vijjā*.',
        refutation: 'The critique is soteriological and ethical—against selling predictive magic for livelihood.',
      },
      3: {
        trapName: 'Inter-Sectarian Deference Error',
        whyTempting: 'Arbitrary sectarian attribution.',
        refutation: 'Early Buddhism held rival ascetics to the same ethical criticism whenever they traded in charms.',
      },
    },
  },
  {
    id: 'ebp-q058',
    number: 58,
    tier: 'Basic',
    subfield: 'eightfold-path',
    topic: 'Four Right Efforts Sequence',
    sourceAnchor: 'SN 45.8; AN 4.13 (Padhāna Sutta)',
    stem: 'Which four tasks together define Right Effort (sammā-vāyāma) across the Nikāyas?',
    options: [
      'Physical fasting, breath-holding, night-vigils, and solitary wandering',
      'Preventing unarisen unwholesome states, abandoning arisen unwholesome states, arousing unarisen wholesome states, and maintaining/maturing arisen wholesome states',
      'Memorizing suttas, teaching novices, building vihāras, and debating heretics',
      'Suppressing all emotions—both pleasant and painful—without distinction',
    ],
    correctIndex: 1,
    correctExplanation:
      'SN 45.8 and AN 4.13 define *sammā-vāyāma* identically as the four right endeavors (*sammappadhāna*): *saṃvara* (non-arising of unarisen *akusala*), *pahāna* (abandoning arisen *akusala*), *bhāvanā* (arousing unarisen *kusala*), and *anurakkhaṇā* (guarding/developing arisen *kusala*).',
    teachingTakeaway:
      'Notice half of Right Effort is proactive cultivation of *kusala* states, not merely fighting bad habits.',
    distractorAnalysis: {
      0: {
        trapName: 'Tapas Austerity Substitution',
        whyTempting: 'Echoes generic Indian ascetic exertion.',
        refutation: 'Early Buddhism shifts *vāyāma* from bodily punishment to mental ecology.',
      },
      2: {
        trapName: 'Institutional Duties Confusion',
        whyTempting: 'Valid monastic activities, yet not the canonical definition.',
        refutation: '*Sammā-vāyāma* always refers specifically to the fourfold regulation of *akusala* and *kusala* states.',
      },
      3: {
        trapName: 'Blank Emotional Suppression',
        whyTempting: 'Ignores the *kusala* half of the formula.',
        refutation: 'Right Effort actively arouses and protects wholesome joy, tranquility, and awakening factors.',
      },
    },
  },
  {
    id: 'ebp-q059',
    number: 59,
    tier: 'Intermediate',
    subfield: 'eightfold-path',
    topic: 'Sense Restraint in Right Effort',
    sourceAnchor: 'AN 4.14 (Saṃvara Sutta); DN 2',
    stem: 'How does the endeavor of restraint (saṃvara-padhāna) operate at the six sense-doors according to DN 2 and AN 4.14?',
    options: [
      'Closing one’s eyes and plugging one’s ears permanently so no sensory contact occurs',
      'Upon seeing a form or hearing a sound, not seizing upon the general sign (nimitta) or secondary details (anuvyañjana) through which greed and grief would flood an unguarded faculty',
      'Suppressing memory of every pleasant object seen in childhood',
      'Only avoiding unpleasant sensory objects while indulging freely in pleasant ones',
    ],
    correctIndex: 1,
    correctExplanation:
      'In DN 2 and AN 4.14, *indriya-saṃvara* means neither blinding oneself nor shutting down contact, but refraining from grasping *nimitta* (attractive/repulsive holistic hook) and *anuvyañjana* (embellishing details) when sense-contact occurs—starving *abhijjhā* and *domanassa* before they flood consciousness.',
    teachingTakeaway:
      'Sense-restraint is perceptual discipline at the trigger of *nimitta-grasping*, not sensory deprivation.',
    distractorAnalysis: {
      0: {
        trapName: 'Pārāsariya Literal Blindness Error',
        whyTempting: 'In MN 152 (*Indriyabhāvanā*), a Brahmin student actually proposes not seeing forms or hearing sounds as sense-development!',
        refutation: 'The Buddha mocks that idea in MN 152 by saying then the blind and deaf would be the most developed sense-masters!',
      },
      2: {
        trapName: 'Repressive Memory Erasure',
        whyTempting: 'Mistakes present vigilance for erasing past memories.',
        refutation: '*Indriya-saṃvara* operates in live present contact (*cakkhunā rūpaṃ disvā*).',
      },
      3: {
        trapName: 'Hedonic Selection Fallacy',
        whyTempting: 'Tries to avoid only pain.',
        refutation: 'Greed (*abhijjhā*) toward pleasant signs and distress (*domanassa*) toward unpleasant signs are guarded symmetrically.',
      },
    },
  },
  {
    id: 'ebp-q060',
    number: 60,
    tier: 'Basic',
    subfield: 'eightfold-path',
    topic: 'Ignorance vs. Wisdom as Forerunner',
    sourceAnchor: 'SN 45.1 (Avijjā Sutta)',
    stem: 'In SN 45.1 (Avijjā Sutta), what structural symmetry links ignorance (avijjā) and clear knowledge (vijjā) to the wrong and right eightfold paths?',
    options: [
      'Ignorance is the forerunner of unwholesome states (giving rise to shamelessness, carelessness, and wrong view → wrong concentration), whereas knowledge (vijjā) is the forerunner of wholesome states (giving rise to moral shame/dread and Right View → Right Concentration).',
      'Ignorance generates wrong action first, while knowledge generates concentration first without touching ethics.',
      'Ignorance and knowledge only affect speculative views, leaving speech and action untouched.',
      'Knowledge destroys moral shame (hiri-ottappa) alongside ignorance.',
    ],
    correctIndex: 0,
    correctExplanation:
      'SN 45.1 opens the *Magga-saṃyutta* with exact symmetry: *avijjā* precedes all unwholesome states accompanied by *ahirika* and *anottappa* (lack of moral shame and fear of wrongdoing), generating wrong view through wrong concentration; *vijjā* precedes wholesome states accompanied by *hiri* and *ottappa*, generating Right View through Right Concentration.',
    teachingTakeaway:
      'Notice *hiri* (conscientious self-respect) and *ottappa* (heedfulness of moral consequences)—called "guardians of the world" (*AN 2.9*)—mediate directly between wisdom and ethical path factors.',
    distractorAnalysis: {
      1: {
        trapName: 'Broken Sequence Error',
        whyTempting: 'Drops the intermediate links (*hiri-ottappa* and Right View).',
        refutation: 'SN 45.1 explicitly traces *vijjā → hiri-ottappa → sammā-diṭṭhi → ... sammā-samādhi*.',
      },
      2: {
        trapName: 'Intellectualist Isolation',
        whyTempting: 'Restricts *avijjā/vijjā* to philosophy.',
        refutation: 'In SN 45.1, *vijjā* flows directly through moral conscience into speech, action, and livelihood.',
      },
      3: {
        trapName: 'Anti-Shame Modernist Bias',
        whyTempting: 'Modern psychology dislikes the word "shame."',
        refutation: 'In Pāli, *hiri* is healthy inner ethical self-respect (not toxic self-hatred), paired with *ottappa* (care about harming others).',
      },
    },
  },
  {
    id: 'ebp-q061',
    number: 61,
    tier: 'Intermediate',
    subfield: 'eightfold-path',
    topic: 'Mutual Cleansing of Virtue and Wisdom',
    sourceAnchor: 'DN 4 (Soṇadaṇḍa Sutta)',
    stem: 'What famous metaphor does the Brahmin Soṇadaṇḍa agree to with the Buddha in DN 4 to capture the relationship between ethical virtue (sīla) and wisdom (paññā)?',
    options: [
      'A staircase where the bottom step (sīla) is thrown away once reaching the roof (paññā)',
      'Just as one hand washes the other and one foot washes the other, wisdom is purified by virtue and virtue is purified by wisdom',
      'Oil floating unmixed above water inside a single jar',
      'A blind runner carrying a sighted cripple across a river',
    ],
    correctIndex: 1,
    correctExplanation:
      'In DN 4, the Buddha and Soṇadaṇḍa conclude: "Wisdom is purified by virtue, and virtue is purified by wisdom; where there is virtue there is wisdom, and where there is wisdom there is virtue—just as one might wash hand with hand or foot with foot (*hatthena vā hatthaṃ dhoveyya, pādena vā pādaṃ*)."',
    teachingTakeaway:
      'DN 4 kills the myth that wisdom renders ethics obsolete: the two clean and stabilize each other continuously.',
    distractorAnalysis: {
      0: {
        trapName: 'Disposable-Ladder Misreading',
        whyTempting: 'Mistakes MN 22’s raft simile (letting go of clinging to teachings after crossing) for discarding ethics *while* practicing or becoming immoral afterward.',
        refutation: 'The Buddha states explicitly in DN 4 that *sīla* and *paññā* are inseparable companions.',
      },
      2: {
        trapName: 'Dualistic Separation',
        whyTempting: 'Suggests they coexist without interaction.',
        refutation: 'Mutual washing explicitly denotes reciprocal purification.',
      },
      3: {
        trapName: 'Sāṅkhya Puruṣa-Prakṛti Simile',
        whyTempting: 'Famous simile from classical *Sāṅkhya-kārikā*!',
        refutation: 'The blind-and-lame image belongs to Sāṅkhya dualism, not DN 4.',
      },
    },
  },
  {
    id: 'ebp-q062',
    number: 62,
    tier: 'Intermediate',
    subfield: 'eightfold-path',
    topic: 'Sorting Thoughts in Two Piles',
    sourceAnchor: 'MN 19 (Dvedhāvitakka Sutta)',
    stem: 'Before his awakening, how did the Bodhisatta train his mind in the Dvedhāvitakka Sutta (MN 19) to prepare for jhāna?',
    options: [
      'By forcing all thinking to cease instantly through breath-retention',
      'By dividing all arising thoughts into two classes—sensual/ill-will/cruelty vs. renunciation/goodwill/harmlessness—reflecting on the danger of the first until it subsided, and cultivating the second without weariness',
      'By recording every thought in verse without judging its moral content',
      'By cultivating only sensual thoughts to exhaust desire through satiety',
    ],
    correctIndex: 1,
    correctExplanation:
      'In MN 19, the Bodhisatta split his thoughts into two heaps (*dvedhā*): whenever thoughts of *kāma, vyāpāda,* or *vihiṃsā* arose, he recognized "this leads to self-affliction, other-affliction, and blocks wisdom," driving them out like a cowherd guarding crops; meanwhile he fostered *nekkhamma, avyāpāda,* and *avihiṃsā* thoughts—noting that "whatever one frequently thinks and ponders becomes the inclination of the mind" (*cetaso nati*).',
    teachingTakeaway:
      'MN 19 shows how Right Effort and Right Intention practically rewire mental habits before entering jhāna.',
    distractorAnalysis: {
      0: {
        trapName: 'Pre-Bodhi Breath-Torture Conflation',
        whyTempting: 'MN 36 describes breath-stopping austerities.',
        refutation: 'MN 19 depicts his *post-austerity* wise cognitive training immediately preceding awakening.',
      },
      2: {
        trapName: 'Neutral Journaling Projection',
        whyTempting: 'Non-evaluative modern mindfulness habit.',
        refutation: 'MN 19 explicitly evaluates thoughts by whether they obstruct wisdom and cause affliction.',
      },
      3: {
        trapName: 'Tantric / Hedonic Exhaustion Myth',
        whyTempting: 'Assumes indulgence burns out craving.',
        refutation: 'MN 19 teaches the exact opposite: repeated brooding *strengthens* neural-mental inclination (*cetaso nati*).',
      },
    },
  },
  {
    id: 'ebp-q063',
    number: 63,
    tier: 'Advanced',
    subfield: 'eightfold-path',
    topic: 'Sāriputta’s Sixteen Doors to Right View',
    sourceAnchor: 'MN 9 (Sammādiṭṭhi Sutta)',
    stem: 'In the Sammādiṭṭhi Sutta (MN 9), how does Sāriputta characterize a noble disciple who holds Right View?',
    options: [
      'Solely as someone who accepts the ontological non-existence of external matter',
      'As someone who directly understands sixteen foundational matrices—starting with the wholesome/unwholesome and their roots, continuing through nutriment (āhāra), the Four Noble Truths, each link of dependent origination, and the taints (āsavas)',
      'Only as a fully liberated Arahant who has already exhausted all ten fetters',
      'As someone who memorizes the Abhidhamma Vibhaṅga verbatim',
    ],
    correctIndex: 1,
    correctExplanation:
      'In MN 9, Sāriputta answers "how does a noble disciple have Right View?" sixteen consecutive times—covering *kusala/akusala* and their roots, four *āhāras*, Four Noble Truths, aging-and-death down through ignorance, and *āsavas*—demonstrating that Right View begins with moral roots and deepens all the way through *paṭiccasamuppāda*.',
    teachingTakeaway:
      'MN 9 bridges ethical Right View (greed/hatred/delusion roots) seamlessly with dependent origination.',
    distractorAnalysis: {
      0: {
        trapName: 'Idealist Projection',
        whyTempting: 'Confuses later *Yogācāra* views with early Nikāya *sammā-diṭṭhi*.',
        refutation: 'MN 9 treats *āhāra* (including edible food *kabaḷīkārāhāra*) and *nāmarūpa* as genuinely conditioned phenomena.',
      },
      2: {
        trapName: 'Arahant-Only Gatekeeping',
        whyTempting: 'Notice the refrain in MN 9 actually says "abandons underlying passion, aversion, and I-am conceit"—raising the bar high.',
        refutation: 'While culminating in Arahantship, MN 9 explicitly includes trainees (*sekha*) cultivating Right View by understanding moral roots and *āhāras*.',
      },
      3: {
        trapName: 'Abhidhamma Anachronism',
        whyTempting: 'The scholastic style of MN 9 resembles early proto-Abhidhamma.',
        refutation: 'MN 9 precedes the canonical Abhidhamma Piṭaka and remains a foundational Sutta discourse.',
      },
    },
  },
  {
    id: 'ebp-q064',
    number: 64,
    tier: 'Basic',
    subfield: 'eightfold-path',
    topic: 'Dawn Metaphor for Spiritual Friendship',
    sourceAnchor: 'SN 45.49–55 (Sūriya-peyyāla)',
    stem: 'In the short series SN 45.49–55, what seven factors act successively as the "dawn" (aruṇugga) heralding the rising sun of the Noble Eightfold Path?',
    options: [
      'Ritual bathing, fasting, caste purity, mantra, sacrifice, solitude, and silence',
      'Good friendship (kalyāṇamittatā), ethical virtue, enthusiasm (chanda), self-consummation, right view, heedfulness (appamāda), and wise attention (yoniso manasikāra)',
      'The seven planets of Vedic astrology',
      'The seven kings of Magadha and Kosala',
    ],
    correctIndex: 1,
    correctExplanation:
      'SN 45.49–55 names seven successive "dawns" heralding the Noble Eightfold Path: *kalyāṇamittatā* (good friendship), *sīla-sampadā* (accomplishment in virtue), *chanda-sampadā* (wholesome aspiration), *atta-sampadā* (self-mastery), *diṭṭhi-sampadā* (view), *appamāda* (heedfulness), and *yoniso manasikāra* (wise attention).',
    teachingTakeaway:
      'Both outer relational support (*kalyāṇamittatā*) and inner cognitive framing (*yoniso manasikāra*) precede the sun of the Path.',
    distractorAnalysis: {
      0: {
        trapName: 'Vedic Purity Replacement',
        whyTempting: 'Dawn rituals (*sandhyā*) are prominent in Brahmanism.',
        refutation: 'Early Buddhism deliberately replaces dawn ablutions with ethical-cognitive precursors.',
      },
      2: {
        trapName: 'Astronomical Literalism',
        whyTempting: 'Hears "dawn and sun" literally.',
        refutation: 'The sunrise is purely an analogy for the arising of the Noble Eightfold Path.',
      },
      3: {
        trapName: 'Political History Confusion',
        whyTempting: 'Random historical guess.',
        refutation: 'SN 45.49–55 is purely psychological-ethical.',
      },
    },
  },
  {
    id: 'ebp-q065',
    number: 65,
    tier: 'Intermediate',
    subfield: 'eightfold-path',
    topic: 'Natural Causation from Virtue to Release',
    sourceAnchor: 'AN 10.1–2 (Kimatthiya & Cetanākaraṇīya Suttas)',
    stem: 'Why does AN 10.2 repeat "no act of volitional wishing need be performed" (na cetanāya karaṇīyaṃ) at each link from non-remorse (avippaṭisāra) through concentration and insight?',
    options: [
      'Because volition (cetanā) plays no role anywhere in Buddhist ethics',
      'Because once wholesome virtue is established, non-remorse, gladness, rapture, tranquility, happiness, concentration, and seeing reality unfold lawfully by causal conditionality (dhammatā) without strained forcing',
      'Because awakening happens completely randomly regardless of whether one keeps ethics',
      'Because wishing for enlightenment is classified as an unpardonable offense',
    ],
    correctIndex: 1,
    correctExplanation:
      'AN 10.2 teaches that *cetanā* is applied upstream in cultivating ethical restraint; once *sīla* is clean, *avippaṭisāra* (non-remorse), *pāmojja* (gladness), *pīti* (rapture), *passaddhi* (tranquility), *sukha* (happiness), and *samādhi* arise naturally by *dhammatā* (causal lawfulness)—just as you don’t need to "wish" a watered seed to sprout.',
    teachingTakeaway:
      'Clean ethics produces effortless joy, and joy produces effortless concentration—inverting joyless moralism.',
    distractorAnalysis: {
      0: {
        trapName: 'Overgeneralized Anti-Volition',
        whyTempting: 'Contradicts AN 6.63 if misread.',
        refutation: '*Cetanā* is essential in choosing ethical conduct (*sīla*); AN 10.2 means one doesn’t have to micromanage the downstream emotional fruit by anxious wishing.',
      },
      2: {
        trapName: 'Acausal Fatalism Error',
        whyTempting: 'Confuses "no anxious wishing" with "no causes."',
        refutation: 'AN 10.1 explicitly calls each prior stage the *attha* and *ānisamsa* (causal condition and benefit) of the next.',
      },
      3: {
        trapName: 'Anti-Aspiration Misreading',
        whyTempting: 'Confuses *taṇhā* (craving) with *chanda* (wholesome aspiration).',
        refutation: 'Wholesome aspiration (*kusala-chanda*) is explicitly praised in *sammappadhāna* and *iddhipāda*.',
      },
    },
  },
  {
    id: 'ebp-q066',
    number: 66,
    tier: 'Expert',
    subfield: 'eightfold-path',
    topic: 'Origin of the Title Mahācattārīsaka',
    sourceAnchor: 'MN 117 (Mahācattārīsaka Sutta)',
    stem: 'What forty items give the Mahācattārīsaka Sutta ("The Great Forty," MN 117) its distinctive title?',
    options: [
      'Forty ascetic vows practiced by Jain followers in Vesālī',
      'Twenty unwholesome factors (ten wrong path factors plus their ten evil results) contrasted with twenty bright factors (ten noble path factors plus their ten wholesome results)',
      'Forty breathing techniques taught before the four jhānas',
      'Forty social duties owed by kings to citizens',
    ],
    correctIndex: 1,
    correctExplanation:
      'At the climax of MN 117, the Buddha sums up: twenty factors are on the unwholesome side (10 wrong factors from *micchā-diṭṭhi* through *micchā-vimutti* plus the numerous evil states each originates) and twenty factors are on the wholesome side (10 right factors from *sammā-diṭṭhi* through *sammā-vimutti* plus the numerous wholesome states each originates)—making forty (*cattārīsa*) in total.',
    teachingTakeaway:
      'Notice the symmetry: *micchā-ñāṇa* (deluded certainty) and *micchā-vimutti* (false release) mirror *sammā-ñāṇa* and *sammā-vimutti*.',
    distractorAnalysis: {
      0: {
        trapName: 'Rival-Canon Confusion',
        whyTempting: 'Numbers like 40 sound like ascetic rules.',
        refutation: 'MN 117 is strictly an exposition of the noble path and its counterfeits.',
      },
      2: {
        trapName: 'Ānāpānasati Number Swap',
        whyTempting: 'Confuses 16 breath steps with 40.',
        refutation: 'Breath meditation has 16 steps (*MN 118*), while MN 117’s 40 are path-factor pairs.',
      },
      3: {
        trapName: 'Civic-List Guess',
        whyTempting: 'DN 31 has 30+ duties.',
        refutation: 'MN 117 never discusses civic or household law.',
      },
    },
  },
  {
    id: 'ebp-q067',
    number: 67,
    tier: 'Basic',
    subfield: 'eightfold-path',
    topic: 'Canonical Definition of Right Concentration',
    sourceAnchor: 'SN 45.8 (Magga-vibhaṅga); DN 22',
    stem: 'How do SN 45.8 and DN 22 uniformly define the eighth factor, Right Concentration (sammā-samādhi)?',
    options: [
      'Any moment of intense focus, including a sniper’s or thief’s concentration',
      'Entering and abiding in the four rūpa jhānas—characterized by seclusion from sensual desires and unwholesome states',
      'Repeating a sacred mantra until external silence descends',
      'Attaining the four formless spheres (arūpa āyatanas) exclusively',
    ],
    correctIndex: 1,
    correctExplanation:
      'In every major Nikāya analysis (*SN 45.8, DN 22, MN 141*), *sammā-samādhi* is defined explicitly by the stock formulas of the four *rūpa jhānas*—rooted in ethical seclusion (*vivicc’ eva kāmehi, vivicca akusalehi dhammehi*).',
    teachingTakeaway:
      'Value-neutral focus (like a predator’s or sniper’s focus) is *micchā-samādhi*; *sammā-samādhi* requires ethical seclusion from greed and ill-will.',
    distractorAnalysis: {
      0: {
        trapName: 'Amoral Focus Conflation',
        whyTempting: 'Treats "concentration" purely as attention engineering.',
        refutation: 'First jhāna requires *vivicca akusalehi dhammehi* (seclusion from unwholesome states), excluding malicious focus.',
      },
      2: {
        trapName: 'Mantra-Japa Projection',
        whyTempting: 'Later devotional or Hindu *dhyāna* tropes.',
        refutation: 'Canonical *sammā-samādhi* never defines itself via mantra repetition.',
      },
      3: {
        trapName: 'Arūpa-Only Restriction',
        whyTempting: 'Assumes higher means required.',
        refutation: 'The *sammā-samādhi* definition stops cleanly at the fourth *rūpa jhāna*—proving *arūpa* spheres are optional.',
      },
    },
  },
  {
    id: 'ebp-q068',
    number: 68,
    tier: 'Expert',
    subfield: 'eightfold-path',
    topic: 'Five-Factored Noble Concentration',
    sourceAnchor: 'AN 5.28 (Pañcaṅgika Sutta)',
    stem: 'In the Pañcaṅgika Sutta (AN 5.28), what fifth element crowns the four rūpa jhānas to complete "five-limbed noble right concentration"?',
    options: [
      'Infinite space (ākāsānañcāyatana)',
      'The reviewing sign (paccavekkhaṇa-nimitta)—a person sitting quietly reviewing another lying down, or standing reviewing another sitting',
      'Psychic telepathy (cetopariyañāṇa)',
      'Total suspension of consciousness (asaññasatta)',
    ],
    correctIndex: 1,
    correctExplanation:
      'AN 5.28 defines five-factored *ariya sammā-samādhi* as the four *rūpa jhānas* plus the *paccavekkhaṇa-nimitta* (reviewing sign/object of retrospective discernment), illustrated as standing observing one seated or sitting observing one lying down—enabling serene discernment of meditative states.',
    teachingTakeaway:
      'AN 5.28 builds lucid reflective observation directly into the architecture of noble concentration.',
    distractorAnalysis: {
      0: {
        trapName: 'Linear Arūpa Continuation',
        whyTempting: 'Standard list puts infinite space right after fourth jhāna.',
        refutation: 'AN 5.28 specifically inserts *paccavekkhaṇa-nimitta* as the fifth limb, not *ākāsānañcāyatana*.',
      },
      2: {
        trapName: 'Abhiññā Spillover',
        whyTempting: 'Higher knowledges often follow fourth jhāna in DN 2.',
        refutation: 'Telepathy is an optional *abhiññā*, not the fifth limb of *pañcaṅgika sammā-samādhi*.',
      },
      3: {
        trapName: 'Unconscious-Gods Error',
        whyTempting: 'Confuses stillness with blankness.',
        refutation: '*Asaññasatta* is a dead-end cosmic realm lacking mindfulness and insight.',
      },
    },
  },
  {
    id: 'ebp-q069',
    number: 69,
    tier: 'Advanced',
    subfield: 'eightfold-path',
    topic: 'Seven Requisites of Concentration',
    sourceAnchor: 'MN 117; SN 45.28 (Samādhi Sutta)',
    stem: 'In SN 45.28 and MN 117, what is the exact technical meaning of "noble right concentration with its supports and its requisites" (ariyo sammā-samādhi sa-upaniso sa-parikkhāro)?',
    options: [
      'Concentration assisted by incense, quiet caves, alms bowls, and robes',
      'Mental unification (cittekaggatā) surrounded and supported by the preceding seven factors of the Eightfold Path—Right View through Right Mindfulness',
      'Concentration aided by three doses of herbal stimulants',
      'Absorption supported exclusively by devotion to heavenly deities',
    ],
    correctIndex: 1,
    correctExplanation:
      'Both MN 117 and SN 45.28 define *ariyo sammā-samādhi sa-upaniso sa-parikkhāro* explicitly: "What are its requisites? Right View, Right Intention, Right Speech, Right Action, Right Livelihood, Right Effort, and Right Mindfulness. Whatever one-pointedness of mind is equipped with these seven factors is called noble right concentration."',
    teachingTakeaway:
      'Buddhist concentration is never an isolated attention skill; its genuine foundation (*parikkhāra*) is the entire sevenfold ethical-cognitive matrix.',
    distractorAnalysis: {
      0: {
        trapName: 'Material-Requisite Pun',
        whyTempting: '*Parikkhāra* in monastic life famously refers to the eight physical requisites (bowl, robes, razor, etc.).',
        refutation: 'In MN 117 and SN 45.28, *parikkhāra* is explicitly defined doctrinally as the other *seven path factors*.',
      },
      2: {
        trapName: 'Alchemical / Soma Projection',
        whyTempting: 'Echoes Vedic *soma* or later *rasāyana* tropes.',
        refutation: 'The fifth precept forbids intoxicants; path requisites are strictly psychological-ethical.',
      },
      3: {
        trapName: 'Theistic Dependency Error',
        whyTempting: 'Confuses concentration with *īśvara-praṇidhāna* (Yoga Sūtra devotion).',
        refutation: 'Buddhism grounds *samādhi* in *sīla*, *sati*, and *diṭṭhi*, not divine grace.',
      },
    },
  },
  {
    id: 'ebp-q070',
    number: 70,
    tier: 'Intermediate',
    subfield: 'eightfold-path',
    topic: 'Transcendental Dependent Origination',
    sourceAnchor: 'SN 12.23 (Upanisā Sutta)',
    stem: 'How does the Upanisā Sutta (SN 12.23) extend the standard twelve links of dependent origination beyond dukkha?',
    options: [
      'By ending the chain abruptly at aging-and-death with no further causal sequence',
      'By using dukkha itself as the proximate condition (upanisā) for confidence (saddhā), which triggers gladness, rapture, tranquility, happiness, concentration, seeing reality as it is, disenchantment, dispassion, liberation, and destruction of taints',
      'By reversing aging-and-death backward until birth becomes immortal',
      'By replacing dependent origination with eternalist creation',
    ],
    correctIndex: 1,
    correctExplanation:
      'SN 12.23 links the dark *saṃsāric* spiral (*avijjā → ... → dukkha*) directly into the bright soteriological spiral: *dukkha → saddhā → pāmojja → pīti → passaddhi → sukha → samādhi → yathābhūtañāṇadassana → nibbidā → virāga → vimutti → khaye ñāṇa*.',
    teachingTakeaway:
      '*Dukkha* itself—seen lucidly rather than numbed—becomes the existential catalyst launching confidence and the spiral of awakening.',
    distractorAnalysis: {
      0: {
        trapName: 'Truncation at Link 12',
        whyTempting: 'Most diagrams stop at "aging, death, and mass of suffering."',
        refutation: 'SN 12.23’s signature contribution is continuing seamlessly from *dukkha* into twelve liberating conditions.',
      },
      2: {
        trapName: 'Biological Immortality Error',
        whyTempting: 'Confuses cessation of *rebirth* with bodily immortality.',
        refutation: 'The chain ends *saṃsāric* ignorance and craving, not biological aging of the present body.',
      },
      3: {
        trapName: 'Ontological Reversal',
        whyTempting: 'Contradicts core Buddhist causality.',
        refutation: 'The bright spiral obeys the exact same *idappaccayatā* principle as the dark spiral.',
      },
    },
  },
  {
    id: 'ebp-q071',
    number: 71,
    tier: 'Intermediate',
    subfield: 'eightfold-path',
    topic: 'Ascetic Life vs. Goal of Ascetic Life',
    sourceAnchor: 'SN 45.35–36 (Sāmañña Suttas)',
    stem: 'In SN 45.35–36, how does the Buddha distinguish "the contemplative life" (sāmañña) from "the goal of the contemplative life" (sāmaññattha)?',
    options: [
      'The contemplative life is shaving the head; the goal is wearing ochre robes.',
      'The contemplative life is the Noble Eightfold Path itself; the goal of the contemplative life is the destruction of greed, hatred, and delusion (nibbāna).',
      'The contemplative life is living in the forest; the goal is attaining psychic powers.',
      'They are identical synonyms with no functional distinction.',
    ],
    correctIndex: 1,
    correctExplanation:
      'SN 45.35–36 defines *sāmañña* (and *brahmañña*) cleanly as the Noble Eightfold Path (*ariyo aṭṭhaṅgiko maggo*), while *sāmaññattha* (its aim/fruit) is *rāgakkhayo dosakkhayo mohakkhayo*—the extinction of greed, hatred, and delusion.',
    teachingTakeaway:
      'Path (*Eightfold Path*) and Goal (*extinction of the three fires*) are clearly related as vehicle and destination.',
    distractorAnalysis: {
      0: {
        trapName: 'External-Sign Confusion',
        whyTempting: 'Identifies asceticism with outward monastic badges.',
        refutation: 'The Nikāyas repeatedly insist external tonsure and robes do not make a true *samaṇa*.',
      },
      2: {
        trapName: 'Siddhi / Miracle Goal Error',
        whyTempting: 'Popular expectation of yogic powers.',
        refutation: 'Psychic powers are mundane side-fruits (*DN 2*), never the ultimate *sāmaññattha*.',
      },
      3: {
        trapName: 'Path-Goal Collapse',
        whyTempting: 'Echoes later Zen non-duality slogans.',
        refutation: 'In SN 45.35–36, the path and its fruit are explicitly distinguished sequentially.',
      },
    },
  },
  {
    id: 'ebp-q072',
    number: 72,
    tier: 'Basic',
    subfield: 'eightfold-path',
    topic: 'Lay Welfare Conditions',
    sourceAnchor: 'AN 8.54 (Dīghajāṇu / Vyagghapajja Sutta)',
    stem: 'In AN 8.54 (Dīghajāṇu Sutta), what four conditions lead to a layperson’s worldly welfare here and now, paired with four spiritual accomplishments leading to future welfare?',
    options: [
      'Worldly: energy/initiative, protection of wealth, good friendship, balanced living (spending neither extravagantly nor miserly); Spiritual: faith, virtue, generosity, wisdom',
      'Worldly: royal patronage, inherited caste, animal sacrifice, hoarding; Spiritual: fasting and celibacy',
      'Worldly: abandoning all property; Spiritual: entering the fourth arūpa sphere',
      'Worldly: military skill and astrology; Spiritual: scriptural memorization only',
    ],
    correctIndex: 0,
    correctExplanation:
      'AN 8.54 teaches householder Dīghajāṇu four present-welfare practices—*uṭṭhāna-sampadā* (diligent skill), *ārakkha-sampadā* (protecting earnings), *kalyāṇamittatā* (virtuous friends), *samajīvikatā* (living within one’s means)—paired with *saddhā, sīla, cāga* (generosity), and *paññā* (insight into arising and passing).',
    teachingTakeaway:
      'Early Buddhism integrates practical lay financial wisdom (*samajīvikatā*) seamlessly with liberating *paññā*.',
    distractorAnalysis: {
      1: {
        trapName: 'Brahmanical / Aristocratic Projection',
        whyTempting: 'Reflects Vedic householder ideals.',
        refutation: 'The Buddha explicitly condemns hoarding without generosity and rejects sacrificial slaughter.',
      },
      2: {
        trapName: 'Monastic-Standard Confusion',
        whyTempting: 'Applies monastic renunciation to householder ethics.',
        refutation: 'Dīghajāṇu specifically asked for a Dharma suited to householders enjoying sense-pleasures with families.',
      },
      3: {
        trapName: 'Warrior / Priestly Substitution',
        whyTempting: 'Reflects *kṣatriya* and *brāhmaṇa* class roles.',
        refutation: 'AN 8.54 prescribes universal ethical, financial, and contemplative skills.',
      },
    },
  },
  {
    id: 'ebp-q073',
    number: 73,
    tier: 'Advanced',
    subfield: 'eightfold-path',
    topic: 'Inclusion Paradox in MN 44',
    sourceAnchor: 'MN 44 (Cūḷavedalla Sutta)',
    stem: 'When Visākha asks Bhikkhunī Dhammadinnā in MN 44 whether the Three Aggregates of Training (sīla, samādhi, paññā) are included in the Noble Eightfold Path, or the Noble Eightfold Path is included in the Three Aggregates, what is her exact answer?',
    options: [
      'Both are equally included in each other symmetrically.',
      'The Three Aggregates are NOT included in the Noble Eightfold Path; rather, the Noble Eightfold Path IS included in the Three Aggregates (since each training encompasses specific path factors).',
      'Neither overlaps with the other; they belong to separate sects.',
      'Only Right Concentration is included in the Three Aggregates.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Dhammadinnā answers with analytical precision: the Three Aggregates of Training (*tayo khandhā*) are NOT included in the Eightfold Path; rather, the Eightfold Path IS included (*saṅgahito*) in the Three Aggregates—because *sīlakkhandha*, *samādhikkhandha*, and *paññākkhandha* are broader macro-categories encompassing the eight factors plus additional virtues/trainings.',
    teachingTakeaway:
      'MN 44’s asymmetrical inclusion rule became a model for later Abhidhamma category classification (*saṅgaha*).',
    distractorAnalysis: {
      0: {
        trapName: 'Symmetric Equivalence Assumption',
        whyTempting: 'Learners often treat the two lists as 1:1 identical.',
        refutation: 'Dhammadinnā explicitly denies symmetric inclusion because *sīla, samādhi,* and *paññā* encompass wider trainings than the eight path items alone.',
      },
      2: {
        trapName: 'False Dichotomy',
        whyTempting: 'Misreads the asymmetry as total separation.',
        refutation: 'The Eightfold Path sits squarely *inside* the Threefold Training.',
      },
      3: {
        trapName: 'Partial-Inclusion Error',
        whyTempting: 'Forgets speech/action/livelihood and view/intention map cleanly too.',
        refutation: 'All eight factors are assigned exhaustively across the three trainings.',
      },
    },
  },
  {
    id: 'ebp-q074',
    number: 74,
    tier: 'Expert',
    subfield: 'eightfold-path',
    topic: 'Gradual Training Rules & Resentment',
    sourceAnchor: 'MN 65 (Bhaddāli Sutta)',
    stem: 'In MN 65 (Bhaddāli Sutta), when the monk Bhaddāli complains that increasing monastic rules has made fewer monks attain awakening compared to early days, how does the Buddha explain why additional rules arise?',
    options: [
      'By admitting early monks were inferior and needed arbitrary control',
      'By explaining that rules are not laid down preemptively; just as a skilled surgeon treats sores only once conditions of taint (āsavaṭṭhānīyā dhammā) manifest in a growing, prosperous Saṅgha, rules arise remedially to protect harmony',
      'By abolishing all Vinaya rules immediately so monks can rely solely on spontaneity',
      'By declaring that awakening is no longer possible after the Buddha’s first twenty years',
    ],
    correctIndex: 1,
    correctExplanation:
      'In MN 65, the Buddha explains that as long as the Saṅgha was small and pure, few rules were needed; only once fame, material abundance, and large numbers brought *āsavaṭṭhānīyā dhammā* (conditions fostering taints) did the Teacher prescribe specific precepts remedially—comparing training to a thoroughbred colt broken in step by step rather than beaten.',
    teachingTakeaway:
      'Ethical rules in early Buddhism are pragmatic, contextual medicine (*vinaya*)—never arbitrary divine decrees.',
    distractorAnalysis: {
      0: {
        trapName: 'Golden-Age Pessimism',
        whyTempting: 'Reads rule growth as pure institutional decline.',
        refutation: 'The Buddha frames rules as responsive safeguards enabling a large diverse community to practice safely.',
      },
      2: {
        trapName: 'Antinomian Abolition',
        whyTempting: 'Assumes rules themselves block enlightenment.',
        refutation: 'The Buddha actually reprimands Bhaddāli’s refusal to keep the one-meal rule (*ekāsanabhojana*) as stemming from stubborn ego.',
      },
      3: {
        trapName: 'Saddhamma-Decline Anachronism',
        whyTempting: 'Confuses MN 65 with later prophecy texts on Dharma decline.',
        refutation: 'MN 65 affirms full awakening remains available through disciplined training.',
      },
    },
  },
  {
    id: 'ebp-q075',
    number: 75,
    tier: 'Intermediate',
    subfield: 'eightfold-path',
    topic: 'Right View and Causal Dependence',
    sourceAnchor: 'SN 12.15 (Kaccānagotta Sutta)',
    stem: 'How does the Kaccānagotta Sutta (SN 12.15) define Right View (sammā-diṭṭhi) philosophically in relation to "existence" (atthitā) and "non-existence" (natthitā)?',
    options: [
      'Right View asserts that everything exists eternally as immutable atoms.',
      'Seeing the arising of the world as it really is dissolves "non-existence," and seeing the cessation of the world as it really is dissolves "existence"—steering by the middle via dependent origination.',
      'Right View asserts that nothing exists at all, even conditionally.',
      'Right View refuses to recognize either arising or ceasing.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In SN 12.15, the Buddha tells Kaccāna that the world mostly leans on two extremes: existence (*atthitā*, eternalism) and non-existence (*natthitā*, annihilationism). Seeing dependent arising (*samudaya*) refutes absolute non-existence, and seeing dependent cessation (*nirodha*) refutes absolute eternal existence—defining *sammā-diṭṭhi* as dynamic conditionality.',
    teachingTakeaway:
      'SN 12.15 bridges ethical praxis (*Suite 03*) with Madhyamaka philosophy (*Nāgārjuna MMK 15.7 explicitly cites Kātyāyanāvavāda*).',
    distractorAnalysis: {
      0: {
        trapName: 'Eternalist / Atomist Trap',
        whyTempting: 'Reflects later Vaiśeṣika or Sarvāstivāda realism.',
        refutation: 'SN 12.15 explicitly rejects *atthitā* as one of the two extremes.',
      },
      2: {
        trapName: 'Annihilationist / Nihilist Trap',
        whyTempting: 'Confuses *anattā/nirodha* with *natthitā*.',
        refutation: 'Seeing empirical dependent arising explicitly eliminates *natthitā*.',
      },
      3: {
        trapName: 'Pure Static Illusionism',
        whyTempting: 'Projects later *ajātivāda* ("no arising") onto SN 12.15.',
        refutation: 'SN 12.15 affirms seeing genuine conditional *samudaya* and *nirodha* (*yathābhūtaṃ sammappaññāya passato*).',
      },
    },
  },
  {
    id: 'ebp-q076',
    number: 76,
    tier: 'Advanced',
    subfield: 'satipatthana-anapanasati',
    topic: 'Meaning of Ekāyano Maggo',
    sourceAnchor: 'MN 10 (Satipaṭṭhāna Sutta); MN 12',
    stem: 'What is the most accurate philological understanding of the famous phrase "ekāyano ayaṃ bhikkhave maggo" opening MN 10?',
    options: [
      '"A sectarian exclusive path forbidding any other meditative method like mettā or ānāpānasati"',
      '"A direct, unified, single-destination path leading straight to purification, overcoming sorrow, and realizing nibbāna"',
      '"A path to be practiced strictly alone in caves without any teacher or companion"',
      '"The easiest path requiring less effort than the Eightfold Path"',
    ],
    correctIndex: 1,
    correctExplanation:
      'In Pāli idiom (cf. *MN 12*’s "single-track trail leading straight to a pit"), *ekāyano maggo* signifies a direct, one-way, unbranching thoroughfare leading straight to a destination—not sectarian hostility toward *ānāpānasati* (which fulfills all four satipaṭṭhānas in MN 118) or *brahmavihāras*.',
    teachingTakeaway:
      'Translating *ekāyano* as "the only way" misreads a spatial-travel idiom as modern religious exclusivism.',
    distractorAnalysis: {
      0: {
        trapName: 'Sectarian "Only Way" Mistranslation',
        whyTempting: 'Common English rendering "the sole/only way."',
        refutation: 'The Buddha teaches *kāyagatāsati*, *ānāpānasati*, *brahmavihāras*, and *dhammānussati* throughout the Nikāyas—all harmonizing with *satipaṭṭhāna*.',
      },
      2: {
        trapName: 'Solitary-Etymology Pun',
        whyTempting: '*Eka* means "one/alone."',
        refutation: 'In *ekāyana*, *eka* modifies *ayana* ("going/course" = one-going/direct), not *ekako* ("a lone person"), and MN 10 includes *bahiddhā* contemplation.',
      },
      3: {
        trapName: 'Shortcut Illusion',
        whyTempting: 'Sounds like an express lane skipping *sīla*.',
        refutation: 'MN 10 presupposes *sīla* and *ātāpī* diligence; *ekāyano* denotes directness of aim, not laxity.',
      },
    },
  },
  {
    id: 'ebp-q077',
    number: 77,
    tier: 'Basic',
    subfield: 'satipatthana-anapanasati',
    topic: 'Postures vs. Clear Comprehension',
    sourceAnchor: 'MN 10 (Satipaṭṭhāna Sutta)',
    stem: 'In MN 10’s body contemplation (kāyānupassanā), how does the "Four Postures" (iriyāpatha) exercise differ from the "Clear Comprehension" (sampajañña) exercise?',
    options: [
      'Postures are practiced sitting only; sampajañña is practiced sleeping only.',
      'Postures track macro-positions ("when walking, I know \'I am walking\'... standing, sitting, lying down"), whereas sampajañña brings situational clarity to everyday micro-actions like looking, bending limbs, eating, dressing, and speaking.',
      'Postures are for laypeople; sampajañña is strictly for Arahants.',
      'Sampajañña replaces breath awareness entirely.',
    ],
    correctIndex: 1,
    correctExplanation:
      'MN 10 presents *iriyāpatha* (basic awareness of the four bodily postures: walking, standing, sitting, lying down) followed immediately by *sampajānakārī* (acting with clear comprehension across looking forward/aside, flexing/extending limbs, wearing robes/carrying bowl, eating/drinking, defecating/urinating, waking/speaking/keeping silent).',
    teachingTakeaway:
      'Early Buddhist mindfulness turns every ordinary human movement—including eating and using the bathroom—into contemplative training.',
    distractorAnalysis: {
      0: {
        trapName: 'Posture Restriction Error',
        whyTempting: 'Assumes meditation equals sitting.',
        refutation: 'Both sections explicitly span all postures and waking hours.',
      },
      2: {
        trapName: 'Elitist Stage Allocation',
        whyTempting: 'Confuses *sampajañña* with final knowledge.',
        refutation: '*Sampajañña* is foundational training (*sīla-indriyasaṃvara* stage in DN 2) practiced from the start.',
      },
      3: {
        trapName: 'Mutual Exclusion Error',
        whyTempting: 'Treats subsections as competing techniques.',
        refutation: 'MN 10 offers a coordinated toolkit within *kāyānupassanā*.',
      },
    },
  },
  {
    id: 'ebp-q078',
    number: 78,
    tier: 'Intermediate',
    subfield: 'satipatthana-anapanasati',
    topic: 'Purpose of Anatomical Contemplation',
    sourceAnchor: 'MN 10; SN 54.9 (Vesālī Sutta)',
    stem: 'What is the intended psychological function of contemplating the thirty-one/thirty-two bodily parts (head-hairs, nails, sinews, bile, blood, etc.) in MN 10—and what danger did SN 54.9 reveal when monks misapplied it?',
    options: [
      'To generate hatred and self-disgust toward physical life so one longs for death',
      'To dissolve blind sensual infatuation (subha-vipallāsa) by viewing the body realistically like a double-mouthed sack of assorted grains; in SN 54.9, misapplying it into morbid self-loathing led unstable monks to suicide, prompting the Buddha to teach Ānāpānasati instead',
      'To teach early Ayurvedic surgery inside monasteries',
      'To prove physical matter does not exist',
    ],
    correctIndex: 1,
    correctExplanation:
      'MN 10 uses the neutral, earthy simile of a sharp-eyed person examining a two-mouthed bag filled with rice, beans, and sesame—cultivating realistic non-infatuation rather than self-hatred. When some monks in SN 54.9 became disgusted and ashamed of their bodies to the point of suicide, the Buddha immediately prescribed peaceful *ānāpānasati* as the restorative antidote.',
    teachingTakeaway:
      'SN 54.9 proves early Buddhism treats morbid self-loathing as a dangerous distortion of *asubha* contemplation, never an ideal.',
    distractorAnalysis: {
      0: {
        trapName: 'Ascetic Body-Hatred Distortion',
        whyTempting: 'Translators rendering *paṭikkūla* as "foul/loathsome" encourage self-disgust.',
        refutation: 'SN 54.9 shows the Buddha actively intervened against self-disgust leading to suicide, redirecting monks to serene breath-joy.',
      },
      2: {
        trapName: 'Medical-Anatomy Reduction',
        whyTempting: 'List looks anatomical.',
        refutation: 'The purpose is soteriological de-infatuation (*nibbidā/virāga*), not surgical training.',
      },
      3: {
        trapName: 'Material-Illusionism Error',
        whyTempting: 'Assumes analysis erases physical reality.',
        refutation: 'Analyzing parts affirms conditioned composite materiality (*rūpa*) while dismantling deceptive glamour.',
      },
    },
  },
  {
    id: 'ebp-q079',
    number: 79,
    tier: 'Intermediate',
    subfield: 'satipatthana-anapanasati',
    topic: 'Butcher Simile & Four Elements',
    sourceAnchor: 'MN 10; MN 119 (Kāyagatāsati Sutta)',
    stem: 'In MN 10’s Four Elements contemplation (dhātu-manasikāra), why is the practitioner compared to a skilled butcher who slaughters a cow and sits at the crossroads displaying the cut portions?',
    options: [
      'To endorse animal slaughter as a lay occupation',
      'Because once the living "cow" (the reified "I / my body" concept) is analytically partitioned into earth, water, fire, and air elements, the illusion of a unified bodily self vanishes like the intact cow',
      'Because elements exist eternally as indestructible Vaiśeṣika atoms',
      'To encourage strict vegetarianism among forest bhikkhus',
    ],
    correctIndex: 1,
    correctExplanation:
      'Once a butcher cuts up a cow and lays out the portions at a crossroads, passersby no longer perceive "a cow"—they see meat parts. Likewise, contemplating the body solely as earth, water, fire, and air dissolves the conventional ego-gestalt "I/mine" (*sakkāya*) without denying functional physiology.',
    teachingTakeaway:
      'Mereological reduction (*cow → meat portions*; *"my body" → 4 elements*) dismantles *sakkāya-diṭṭhi* phenomenologically.',
    distractorAnalysis: {
      0: {
        trapName: 'Literal Trade Endorsement',
        whyTempting: 'Ignores *AN 5.177*’s ban on meat-trade for lay followers.',
        refutation: 'It is strictly a conceptual simile for mereological deconstruction, not occupational praise.',
      },
      2: {
        trapName: 'Atomistic Realism Error',
        whyTempting: 'Treats the four elements as permanent ultimate atoms.',
        refutation: 'In *MN 28* and *MN 62*, even the four *mahābhūtas* are impermanent, subject to change, and "not mine, not I, not my self."',
      },
      3: {
        trapName: 'Dietary-Polemic Projection',
        whyTempting: 'Reads "butcher" through modern vegan/meat debates.',
        refutation: 'MN 10’s simile concerns ontology of the body, not diet.',
      },
    },
  },
  {
    id: 'ebp-q080',
    number: 80,
    tier: 'Basic',
    subfield: 'satipatthana-anapanasati',
    topic: 'Charnel-Ground Reflection',
    sourceAnchor: 'MN 10 (Satipaṭṭhāna Sutta)',
    stem: 'Across the nine charnel-ground contemplations (sīvathikā) in MN 10, what single personal realization does the meditator apply back to their own living body?',
    options: [
      '"By practicing yoga, my body will never decompose like that corpse."',
      '"This body of mine is of the exact same nature (evaṃdhammo), will become just like that, and has not gone beyond that."',
      '"After death, the soul floats peacefully above the bones forever."',
      '"Only unawakened people’s bodies decay; an Arahant’s body turns directly into light."',
    ],
    correctIndex: 1,
    correctExplanation:
      'At every stage from a one-day-dead bloated corpse to white bones crumbling to dust, MN 10 instructs: *ayampi kho kāyo evaṃdhammo evaṃbhāvī etaṃ anatīto*—"this body too is of that same nature, will become like that, and has not escaped that."',
    teachingTakeaway:
      'Confronting mortality directly breaks denial (*māna/mada* of youth and health) and fuels sober urgency (*saṃvega*).',
    distractorAnalysis: {
      0: {
        trapName: 'Immortality-Alchemy Fantasy',
        whyTempting: 'Echoes Daoist/Siddha bodily immortality quests.',
        refutation: 'Even the Buddha’s physical body aged, ached, and broke up at Kuśinagara (*DN 16*).',
      },
      2: {
        trapName: 'Eternal-Soul Contrast',
        whyTempting: 'Common comforting grief response.',
        refutation: 'MN 10 uses corpse-contemplation strictly for non-clinging (*anissito*), never soul-comfort.',
      },
      3: {
        trapName: 'Rainbow-Body Anachronism',
        whyTempting: 'Projects much later Dzogchen *ja lus* narratives backward onto the Nikāyas.',
        refutation: 'In DN 16, the Buddha’s physical body is cremated conventionally leaving physical relics.',
      },
    },
  },
  {
    id: 'ebp-q081',
    number: 81,
    tier: 'Advanced',
    subfield: 'satipatthana-anapanasati',
    topic: 'Worldly vs. Unworldly Feelings',
    sourceAnchor: 'MN 10 (Vedanānupassanā); SN 36.31',
    stem: 'Why does MN 10 subdivide pleasant, painful, and neutral feelings further into "worldly/carnal" (sāmisa) and "unworldly/spiritual" (nirāmisa)?',
    options: [
      'Because spiritual pleasant feelings are eternal while worldly ones are impermanent',
      'To distinguish feelings bound up with sensual/material craving (sāmisa) from feelings arising through renunciation, jhāna, or wholesome Dharma-joy (nirāmisa), showing that even spiritual pain (longing for unattained liberation) differs from worldly frustration',
      'Because monastics are forbidden from noticing worldly pleasant feelings',
      'To rank all neutral feelings as enlightened',
    ],
    correctIndex: 1,
    correctExplanation:
      'MN 10 lists nine categories: pleasant/painful/neutral × general, *sāmisa* (tied to the five cords of sensuality), and *nirāmisa* (tied to renunciation and meditative cultivation—e.g., *nirāmisa dukkha* in SN 36.31 is longing for the supreme liberation realized by noble ones).',
    teachingTakeaway:
      'Not all pain is bad (wholesome aspiration-ache *nirāmisa dukkha* motivates practice), and not all pleasure is dangerous (*nirāmisa sukha* in jhāna heals sensual addiction).',
    distractorAnalysis: {
      0: {
        trapName: 'Eternalizing Spiritual Joy',
        whyTempting: 'Assumes *nirāmisa sukha* is permanent.',
        refutation: 'MN 10’s refrain explicitly applies *samudaya-vaya* (impermanence) to *every* feeling, including *nirāmisa* ones.',
      },
      2: {
        trapName: 'Suppression of Ordinary Sensation',
        whyTempting: 'Confuses noticing *sāmisa* feeling with sinning.',
        refutation: 'MN 10 instructs clearly *noticing* "I feel a worldly pleasant feeling" without clinging.',
      },
      3: {
        trapName: 'Neutral-as-Nirvāṇa Fallacy',
        whyTempting: 'Mistakes dull emotional flatness for liberation.',
        refutation: 'Ignorance (*avijjānusaya*) specifically hides inside neutral feeling (*MN 44*) unless impermanence is seen.',
      },
    },
  },
  {
    id: 'ebp-q082',
    number: 82,
    tier: 'Expert',
    subfield: 'satipatthana-anapanasati',
    topic: 'Latent Tendencies Paired with Feelings',
    sourceAnchor: 'MN 44 (Cūḷavedalla); MN 148 (Chachakka)',
    stem: 'According to MN 44 and MN 148, which latent tendency (anusaya) characteristically underlies each of the three hedonic feelings if left unexamined?',
    options: [
      'Lust (rāgānusaya) underlies pleasant feeling; aversion (paṭighānusaya) underlies painful feeling; ignorance (avijjānusaya) underlies neither-painful-nor-pleasant (neutral) feeling.',
      'Ignorance underlies pleasant feeling; lust underlies neutral feeling; conceit underlies painful feeling.',
      'Aversion underlies all three feelings equally.',
      'No latent tendency underlies neutral feeling because neutrality is already liberated.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Dhammadinnā (MN 44) and the Buddha (MN 148) pair them strictly: *rāgānusaya* (craving tendency) clings to *sukha-vedanā*; *paṭighānusaya* (resistance tendency) reacts to *dukkha-vedanā*; and *avijjānusaya* (ignorance tendency) lurks in *adukkhamasukhā vedanā* because neutral feeling is subtle and easily taken for granted or mistaken for peace.',
    teachingTakeaway:
      'Neutrality is not automatically awakening—without wisdom, *adukkhamasukhā vedanā* is the prime hiding place of ignorance.',
    distractorAnalysis: {
      1: {
        trapName: 'Mismatched Anusaya Matrix',
        whyTempting: 'Knows the three *anusayas* without remembering their exact pairings.',
        refutation: 'Pleasant triggers attachment (*rāga*), pain triggers repulsion (*paṭigha*), and neutral masks *avijjā*.',
      },
      2: {
        trapName: 'Uniform-Reactivity Error',
        whyTempting: 'Oversimplifies hedonic conditioning.',
        refutation: 'MN 44 clarifies that not *all* pleasant feelings trigger *rāga* (e.g., jhānic *sukha* actually helps weaken *kāma-rāga*), yet *rāgānusaya* is specifically tied to unskillful clinging to pleasure.',
      },
      3: {
        trapName: 'Indifference-as-Awakening Trap',
        whyTempting: 'Very common meditator error: confusing numb boredom or flat calm with nibbāna.',
        refutation: 'MN 44 explicitly identifies *avijjānusaya* as the tendency underlying neutral feeling.',
      },
    },
  },
  {
    id: 'ebp-q083',
    number: 83,
    tier: 'Intermediate',
    subfield: 'satipatthana-anapanasati',
    topic: 'Cittānupassanā Sixteen Mind-States',
    sourceAnchor: 'MN 10 (Cittānupassanā)',
    stem: 'How does Contemplation of Mind (cittānupassanā) in MN 10 diagnose mental states?',
    options: [
      'By psychoanalyzing childhood dreams to uncover repressed memories',
      'Through direct paired recognition of present mental quality—knowing a mind with lust vs. without lust, with anger vs. without anger, deluded vs. undeluded, contracted vs. scattered, exalted vs. unexalted, surpassed vs. unsurpassed, concentrated vs. unconcentrated, and liberated vs. unliberated',
      'By chanting a purification formula whenever a negative mood appears',
      'By classifying only meditative states above the second jhāna',
    ],
    correctIndex: 1,
    correctExplanation:
      'MN 10’s *cittānupassanā* presents eight clean dyads (16 states): *sarāga/vītarāga, sadosa/vītadosa, samoha/vītamoha, saṅkhitta/vikkhitta, mahaggata/amahaggata, sa-uttara/anuttara, samāhita/asamāhita, vimutta/avimutta*—training transparent, non-defensive mirror-knowledge of whatever quality currently characterizes *citta*.',
    teachingTakeaway:
      'Knowing clearly "my mind is angry" or "my mind is scattered" immediately steps out of identification with the mood.',
    distractorAnalysis: {
      0: {
        trapName: 'Depth-Psychology Projection',
        whyTempting: 'Freudian/Jungian models look backward into childhood.',
        refutation: '*Cittānupassanā* tracks present live phenomenological quality (*yathābhūtaṃ*), not speculative biography.',
      },
      2: {
        trapName: 'Ritual-Exorcism Error',
        whyTempting: 'Replaces observation with verbal incantation.',
        refutation: 'MN 10 stresses *pajānāti* ("clearly knows") rather than ritual chanting.',
      },
      3: {
        trapName: 'Jhāna-Only Gatekeeping',
        whyTempting: 'Forgets *amahaggata* and *asamāhita* are included.',
        refutation: '*Cittānupassanā* explicitly tracks ordinary distracted and defiled minds as well as exalted/concentrated ones.',
      },
    },
  },
  {
    id: 'ebp-q084',
    number: 84,
    tier: 'Advanced',
    subfield: 'satipatthana-anapanasati',
    topic: 'Five-Part Insight into Hindrances',
    sourceAnchor: 'MN 10 (Dhammānupassanā — Five Hindrances)',
    stem: 'In MN 10’s Dhammānupassanā section on the Five Hindrances, what five aspects must the practitioner understand about each hindrance (e.g., sensual desire or ill-will)?',
    options: [
      'Its Sanskrit etymology, astrological planet, bodily humor, ritual antidote, and past-life origin',
      'Whether it is present or absent, how an unarisen hindrance arises, how an arisen hindrance is abandoned, and how an abandoned hindrance will not arise again in the future',
      'Simply whether it feels pleasant or painful right now, without considering causation',
      'How to suppress it indefinitely by breath-holding',
    ],
    correctIndex: 1,
    correctExplanation:
      'MN 10’s hindrances section moves from static recognition (present vs. absent) directly into conditional etiology and soteriology: knowing *how* it arises (*uppādo*), *how* it is abandoned (*pahānaṃ*), and *how* future non-arising occurs (*āyatiṃ anuppādo*).',
    teachingTakeaway:
      'Even inside MN 10, mindfulness investigates *causal mechanisms*—not passive timeless snapshots.',
    distractorAnalysis: {
      0: {
        trapName: 'Esoteric Scholasticism',
        whyTempting: 'Projects medieval correspondences.',
        refutation: 'MN 10’s analysis is strictly psychological-causal.',
      },
      2: {
        trapName: 'Bare-Noting Truncation',
        whyTempting: 'Modern noting methods sometimes stop at "present / absent."',
        refutation: 'MN 10 explicitly adds the three causal-remedial clauses (*yathā ca anuppannassa... uppādo... pahānaṃ... āyatiṃ anuppādo*).',
      },
      3: {
        trapName: 'Forceful Breath-Holding',
        whyTempting: 'Wrong ascetic method.',
        refutation: 'Future non-arising comes through noble path wisdom (*samuccheda-pahāna*), not breath suppression.',
      },
    },
  },
  {
    id: 'ebp-q085',
    number: 85,
    tier: 'Expert',
    subfield: 'satipatthana-anapanasati',
    topic: 'Where the Fetter Forms at Sense-Bases',
    sourceAnchor: 'MN 10 (Āyatana section); SN 35.232 (Koṭṭhita)',
    stem: 'In MN 10’s sense-base contemplation (saḷāyatana) and SN 35.232, where does the "fetter" (saṃyojana) actually reside?',
    options: [
      'Inherently inside attractive external objects (like gold or music) that force the eye/ear into lust',
      'Inherently inside the physical eye or ear organ itself',
      'In the desire-and-lust (chandarāga) that arises in dependence on the meeting of sense-faculty and sense-object—not intrinsically in the eye or the form',
      'Solely in cosmic destiny outside human cognition',
    ],
    correctIndex: 2,
    correctExplanation:
      'In SN 35.232 (*Koṭṭhita*), Sāriputta illustrates with a black ox and a white ox tied by a single yoke-rope: neither ox is the fetter of the other—the *yoke* (*chandarāga*, desire-and-lust) binding them is the fetter! MN 10 therefore trains knowing eye, form, AND "the fetter that arises dependent on both."',
    teachingTakeaway:
      'Neither the physical senses nor external beauty are evil; bondage lies strictly in *chandarāga* at their interface.',
    distractorAnalysis: {
      0: {
        trapName: 'Blaming External Objects (Puritanism)',
        whyTempting: 'Common temptation to demonize sensory beauty or other people as inherently corrupting.',
        refutation: 'Sāriputta proves in SN 35.232 that the Buddha sees the exact same visible forms as everyone else without any fetter.',
      },
      1: {
        trapName: 'Blaming the Sense Organs',
        whyTempting: 'Leads to literal eye-plucking or body-hatred.',
        refutation: 'The sense organ itself is neutral *vipāka-rūpa*, not the *saṃyojana*.',
      },
      3: {
        trapName: 'External Determinism',
        whyTempting: 'Shifts locus outside cognition.',
        refutation: 'The fetter arises specifically *tadubhayaṃ paṭicca* ("dependent on both" sense-organ and object).',
      },
    },
  },
  {
    id: 'ebp-q086',
    number: 86,
    tier: 'Basic',
    subfield: 'satipatthana-anapanasati',
    topic: 'Hawk and Quail Ancestral Domain',
    sourceAnchor: 'SN 47.6 (Sakuṇagghi Sutta)',
    stem: 'In the Hawk and Quail Sutta (SN 47.6), what does the quail’s "ancestral home-ground" (paitikaṃ visayaṃ) that protects it from the hawk represent for a practitioner?',
    options: [
      'A fortified forest monastery protected by royal soldiers',
      'The Four Establishments of Mindfulness (cattāro satipaṭṭhānā), keeping awareness safely out of Māra’s trap of the five cords of sensual pleasure',
      'Remaining strictly within one’s birth caste',
      'Memorizing protective paritta verses before traveling',
    ],
    correctIndex: 1,
    correctExplanation:
      'In SN 47.6, a quail caught by a hawk laments straying from its ancestral rocky territory; escaping back beneath a clod of earth, it breaks the hawk’s breast when the hawk swoops blindly. The Buddha equates the quail’s safe native territory with the *four satipaṭṭhānas* and the hawk’s hunting ground with the five cords of sensual desire (*kāmaguṇā*).',
    teachingTakeaway:
      'Mindfulness is not passive vulnerability—it is the practitioner’s home-turf armor against sensory hijacking.',
    distractorAnalysis: {
      0: {
        trapName: 'Physical Sanctuary Literalism',
        whyTempting: 'Reads "ancestral territory" geographically.',
        refutation: 'The Buddha explicitly interprets the territory (*gocara*) internally as the *four satipaṭṭhānas*.',
      },
      2: {
        trapName: 'Caste-Boundary Misreading',
        whyTempting: '*Paitika* ("paternal/ancestral") sounds ancestral.',
        refutation: 'Early Buddhism rejects caste privilege (*DN 27*); "ancestral domain" means the contemplative inheritance of the Buddhas.',
      },
      3: {
        trapName: 'Protective-Chant Projection',
        whyTempting: 'Later *paritta* usage.',
        refutation: 'Protection in SN 47.6 comes from remaining grounded in body, feelings, mind, and dhammas.',
      },
    },
  },
  {
    id: 'ebp-q087',
    number: 87,
    tier: 'Intermediate',
    subfield: 'satipatthana-anapanasati',
    topic: 'Bamboo Acrobat & Mutual Protection',
    sourceAnchor: 'SN 47.19 (Sedaka Sutta)',
    stem: 'In SN 47.19 (Sedaka Sutta), what apparent paradox about self-care versus caring for others does the Buddha resolve using the simile of two bamboo acrobats?',
    options: [
      'That caring for others always requires neglecting your own mind completely',
      'That protecting oneself (by cultivating satipaṭṭhāna) protects others (through patience, non-harm, and sympathy), and protecting others protects oneself (through restraint and goodwill)',
      'That only Arahants can help other people safely',
      'That acrobats represent attachment to dangerous livelihoods',
    ],
    correctIndex: 1,
    correctExplanation:
      'When the apprentice Medakathālikā corrects her master ("Master, each must protect oneself—by watching our own balance we protect each other"), the Buddha endorses her wisdom: cultivating *satipaṭṭhāna* protects oneself and thereby spares others from one’s reactivity, while practicing patience, harmlessness, loving-kindness, and sympathy toward others simultaneously protects oneself.',
    teachingTakeaway:
      'Self-regulation (*satipaṭṭhāna*) and social care (*ahimsā/mettā*) are mutually reinforcing sides of one balance pole.',
    distractorAnalysis: {
      0: {
        trapName: 'Altruistic Self-Neglect Error',
        whyTempting: 'Common burnout trap among caregivers.',
        refutation: 'The Buddha approves the apprentice’s rebuttal of "you watch me and I’ll watch you" without self-balance.',
      },
      2: {
        trapName: 'Perfectionist Paralysis',
        whyTempting: 'Assumes beginners cannot benefit others.',
        refutation: 'Even ordinary practice of patience and non-harm immediately protects both sides.',
      },
      3: {
        trapName: 'Occupation-Critique Misreading',
        whyTempting: 'Confuses SN 47.19 with *SN 42.2* (*Tālapuṭa*).',
        refutation: 'Here the acrobats serve purely as a positive illustration of mutual balance.',
      },
    },
  },
  {
    id: 'ebp-q088',
    number: 88,
    tier: 'Advanced',
    subfield: 'satipatthana-anapanasati',
    topic: 'Clever Cook Reading the Mind’s Sign',
    sourceAnchor: 'SN 47.8 (Sūda Sutta)',
    stem: 'What contemplative error does the simile of the "foolish cook" versus the "wise cook" in SN 47.8 expose?',
    options: [
      'Eating food with too many spices during meditation retreats',
      'A foolish meditator practices satipaṭṭhāna mechanically without noticing the mind’s response-sign (nimitta)—never discerning which meditation approach settles, gladdens, or frees their own mind—unlike a wise cook who watches the king’s facial cues and adjusts seasoning accordingly',
      'Cooking one’s own meals instead of going on alms round',
      'Studying the Vinaya without memorizing Suttas',
    ],
    correctIndex: 1,
    correctExplanation:
      'In SN 47.8, a wise cook observes which dish the king reaches for, praises, or ignores, and adjusts future meals—thus receiving rewards. Likewise, a wise meditator notices *cittassa nimittaṃ* (how their mind actually responds: whether it concentrates, drops defilements, or grows dull) and adapts practice rather than grinding blindly through one script.',
    teachingTakeaway:
      'SN 47.8 pairs with SN 46.53: *satipaṭṭhāna* demands responsive feedback-literacy, not mechanical repetition.',
    distractorAnalysis: {
      0: {
        trapName: 'Dietary Literalism',
        whyTempting: 'Takes "cook" literally.',
        refutation: 'The cook is a pedagogical simile for phenomenological self-monitoring.',
      },
      2: {
        trapName: 'Vinaya-Rule Confusion',
        whyTempting: 'Monastics indeed do not cook under Vinaya.',
        refutation: 'The simile depicts a royal court chef serving a king.',
      },
      3: {
        trapName: 'Canon-Balance Guess',
        whyTempting: 'Unrelated to SN 47.8.',
        refutation: 'SN 47.8 focuses strictly on *satipaṭṭhāna* sensitivity to *citta-nimitta*.',
      },
    },
  },
  {
    id: 'ebp-q089',
    number: 89,
    tier: 'Expert',
    subfield: 'satipatthana-anapanasati',
    topic: 'Three Saṅkhāras in MN 44 & MN 118',
    sourceAnchor: 'MN 44 (Cūḷavedalla); MN 118 (Ānāpānasati)',
    stem: 'In MN 44, how does Dhammadinnā define the three formations (saṅkhāras) that MN 118 instructs the breath-meditator to discern and calm?',
    options: [
      'Bodily formation = arms and legs; verbal formation = spoken chants; mental formation = thoughts only.',
      'Bodily formation = in-and-out breathing (assāsa-passāsa); verbal formation = initial and sustained thought (vitakka-vicāra); mental formation = perception (saññā) and feeling (vedanā).',
      'Bodily formation = kamma; verbal formation = speech precepts; mental formation = liberation.',
      'All three formations are synonymous terms for the fifth aggregate (viññāṇa).',
    ],
    correctIndex: 1,
    correctExplanation:
      'Dhammadinnā explains in MN 44 why each is called a *saṅkhāra*: breathing is bound up with the body (*kāyasaṅkhāra*); having first placed and examined thought (*vitakka-vicāra*), one breaks into speech (*vacīsaṅkhāra*); and perception and feeling (*saññā ca vedanā ca*) are mental concomitants bound up with the mind (*cittasaṅkhāra*). This directly unlocks steps 4, 7, and 8 of MN 118!',
    teachingTakeaway:
      'Knowing MN 44’s exact definitions turns MN 118’s "tranquilizing bodily formation" and "discerning/tranquilizing mental formation" from vague poetry into exact meditative instructions.',
    distractorAnalysis: {
      0: {
        trapName: 'Gross-Action Confusion',
        whyTempting: 'Conflates *kāya/vacī/mano-saṅkhāra* with *kāya/vacī/mano-kamma* (volitional deeds).',
        refutation: 'In MN 44’s contemplative psychology, *kāya/vacī/cittasaṅkhāra* have those precise technical definitions (*assāsa-passāsa*, *vitakka-vicāra*, *saññā-vedanā*).',
      },
      2: {
        trapName: 'Kamma-Trio Swap',
        whyTempting: 'Notice *kāyasaṅkhāra* also appears in dependent origination (*avijjā → saṅkhārā*) meaning bodily/verbal/mental *kamma*.',
        refutation: 'Here, MN 44 explicitly addresses meditative cessation and *ānāpānasati*, defining *saṅkhāra* phenomenologically.',
      },
      3: {
        trapName: 'Viññāṇa Collapse',
        whyTempting: 'Blurs aggregates.',
        refutation: '*Saññā* and *vedanā* are distinct from *viññāṇa*.',
      },
    },
  },
  {
    id: 'ebp-q090',
    number: 90,
    tier: 'Intermediate',
    subfield: 'satipatthana-anapanasati',
    topic: 'Third Tetrad of Ānāpānasati',
    sourceAnchor: 'MN 118 (Ānāpānasati Sutta)',
    stem: 'What active regulatory skills compose the third tetrad of Ānāpānasati (steps 9–12, corresponding to cittānupassanā) in MN 118?',
    options: [
      'Holding the breath, counting to one hundred, visualizing light, and repeating a mantra',
      'Experiencing the mind (cittapaṭisaṃvedī), gladdening the mind (abhippamodayaṃ cittaṃ), concentrating the mind (samādahaṃ cittaṃ), and releasing the mind (vimocayaṃ cittaṃ)',
      'Criticizing the mind, ignoring feelings, suppressing thoughts, and inducing sleep',
      'Analyzing the thirty-two bodily parts on each inhalation',
    ],
    correctIndex: 1,
    correctExplanation:
      'Steps 9–12 of MN 118 train the practitioner to breathe in/out: (9) sensitive to mind, (10) gladdening mind (when sluggish/dry), (11) steadying/concentrating mind (when scattered), and (12) liberating mind from hindrances and constriction—fulfilling *cittānupassanā* dynamically.',
    teachingTakeaway:
      '*Cittānupassanā* in MN 118 is proactive mental tuning—gladdening, steadying, and releasing—not sterile surveillance.',
    distractorAnalysis: {
      0: {
        trapName: 'Commentarial Breath-Counting Backprojection',
        whyTempting: 'Breath counting (*gaṇanā*) appears in the *Visuddhimagga* as a beginner aid.',
        refutation: 'MN 118 itself teaches gladdening, concentrating, and liberating mind directly on the breath without counting.',
      },
      2: {
        trapName: 'Repressive Misunderstanding',
        whyTempting: 'Confuses release with repression.',
        refutation: 'Step 10 explicitly *gladdens* (*abhippamodayaṃ*) the mind.',
      },
      3: {
        trapName: 'First-Foundation Crossover',
        whyTempting: '32 parts belong to *kāyānupassanā* in MN 10.',
        refutation: 'MN 118’s third tetrad focuses strictly on *citta* quality and modulation.',
      },
    },
  },
  {
    id: 'ebp-q091',
    number: 91,
    tier: 'Basic',
    subfield: 'satipatthana-anapanasati',
    topic: 'Fourfold Chain in MN 118',
    sourceAnchor: 'MN 118 (Ānāpānasati Sutta)',
    stem: 'How does MN 118 link breathing meditation directly to the Seven Awakening Factors and final liberation?',
    options: [
      'Ānāpānasati skips satipaṭṭhāna and jumps directly to formless spheres.',
      'Sixteen-step ānāpānasati fulfills the four satipaṭṭhānas; the four satipaṭṭhānas fulfill the seven bojjhaṅgas; and the seven bojjhaṅgas fulfill clear knowledge and liberation (vijjā-vimutti).',
      'Ānāpānasati fulfills only kāyānupassanā, requiring other practices for the remaining three foundations.',
      'Seven bojjhaṅgas precede and cause ānāpānasati to begin.',
    ],
    correctIndex: 1,
    correctExplanation:
      'MN 118 culminates in a famous cascading synthesis: *ānāpānasati* developed in 16 steps fulfills the 4 *satipaṭṭhānas*; 4 *satipaṭṭhānas* fulfill the 7 *bojjhaṅgas*; 7 *bojjhaṅgas* fulfill *vijjā ca vimutti ca* (true knowledge and liberation).',
    teachingTakeaway:
      'A single complete breath practice encompasses the entire meditative arc of early Buddhism.',
    distractorAnalysis: {
      0: {
        trapName: 'Samatha-Only Truncation',
        whyTempting: 'Treats breath as merely a warm-up.',
        refutation: 'MN 118 explicitly traces *ānāpānasati* all the way to *vijjā-vimutti*.',
      },
      2: {
        trapName: 'Kāya-Only Restriction',
        whyTempting: 'Because breath is a bodily object, learners place *ānāpānasati* strictly under *kāyānupassanā*.',
        refutation: 'MN 118 explicitly maps the four tetrads across *all four* satipaṭṭhānas.',
      },
      3: {
        trapName: 'Inverted Sequence',
        whyTempting: 'Mixes up direction of fulfillment.',
        refutation: 'The cascade runs *ānāpānasati → satipaṭṭhāna → bojjhaṅga → vijjā-vimutti*.',
      },
    },
  },
  {
    id: 'ebp-q092',
    number: 92,
    tier: 'Advanced',
    subfield: 'satipatthana-anapanasati',
    topic: 'Nutriments of Hindrances vs. Awakening',
    sourceAnchor: 'SN 46.51 (Āhāra Sutta)',
    stem: 'In SN 46.51 (Āhāra Sutta), what specific "nutriment" (āhāra) feeds skeptical doubt (vicikicchā), and what starves it?',
    options: [
      'Fed by studying philosophy; starved by refusing to ask questions',
      'Fed by unwise attention (ayoniso manasikāra) to things that are bases for doubt; starved by wise attention to wholesome vs. unwholesome, blameworthy vs. blameless states',
      'Fed by eating heavy meals; starved by prolonged fasting',
      'Fed by living in cities; starved by avoiding all human teachers',
    ],
    correctIndex: 1,
    correctExplanation:
      'SN 46.51 systematically maps nutriments and anti-nutriments: *kāmacchanda* is fed by *subha-nimitta* (attractive sign) + unwise attention and starved by *asubha-nimitta* + wise attention; *vyāpāda* by *paṭigha-nimitta* vs. *mettā*; *thīna-middha* by boredom/laziness vs. *ārambhadhātu*; *uddhacca* by unsettled mind vs. *cetaso vūpasama*; and *vicikicchā* by doubt-provoking obsessions vs. clear ethical/wise discrimination.',
    teachingTakeaway:
      'Every hindrance has an exact cognitive fuel (*āhāra*) and exact contemplative starving strategy (*anāhāra*).',
    distractorAnalysis: {
      0: {
        trapName: 'Anti-Inquiry Misreading',
        whyTempting: 'Confuses skeptical paralysis (*vicikicchā*) with healthy critical inquiry (*vīmaṃsā*).',
        refutation: 'Wise discrimination (*dhammavicaya*) actually *starves* neurotic *vicikicchā*.',
      },
      2: {
        trapName: 'Physical-Food Literalism',
        whyTempting: 'Hears *āhāra* only as edible food.',
        refutation: 'SN 46.51 uses *āhāra* metaphorically for cognitive-attentional conditions.',
      },
      3: {
        trapName: 'Social-Withdrawal Substitution',
        whyTempting: 'Ignores *kalyāṇamitta* support.',
        refutation: 'Healthy *kalyāṇamitta* conversation actually clarifies and resolves *vicikicchā*.',
      },
    },
  },
  {
    id: 'ebp-q093',
    number: 93,
    tier: 'Intermediate',
    subfield: 'satipatthana-anapanasati',
    topic: 'Nutriment for Investigation of Dhammas',
    sourceAnchor: 'SN 46.51 (Āhāra Sutta)',
    stem: 'According to SN 46.51, what nourishes the second Awakening Factor, investigation of phenomena (dhammavicaya-sambojjhaṅga)?',
    options: [
      'Unwise speculation about past cosmic origins',
      'Frequent wise attention (yoniso manasikāra) to wholesome and unwholesome states, blameworthy and blameless states, inferior and superior states, dark and bright qualities',
      'Passively refusing to distinguish wholesome from unwholesome thoughts',
      'Memorizing Sanskrit grammar rules',
    ],
    correctIndex: 1,
    correctExplanation:
      'SN 46.51 states that *dhammavicaya* is nourished by frequent wise attention to evaluative distinctions (*kusalākusalā dhammā, sāvajjānavajjā dhammā, hīnappaṇītā dhammā, kaṇhasukkasappaṭibhāgā dhammā*)—proving awakening-investigation is overtly *normative-diagnostic*!',
    teachingTakeaway:
      'Discriminating wholesome from unwholesome states is not "judgmental ego"—it is literally the nutriment for *dhammavicaya*.',
    distractorAnalysis: {
      0: {
        trapName: 'Speculative-Thicket Confusion',
        whyTempting: 'Confuses *dhammavicaya* with metaphysical curiosity (*avyākata*).',
        refutation: 'SN 46.51 grounds *dhammavicaya* in practical psychological-ethical distinctions.',
      },
      2: {
        trapName: 'Non-Judgmental Passivity Error',
        whyTempting: 'Popular mindfulness cliché.',
        refutation: 'Refusing to distinguish *kusala* from *akusala* starves *dhammavicaya* rather than feeding it.',
      },
      3: {
        trapName: 'Linguistic Scholasticism',
        whyTempting: 'Unrelated academic pursuit.',
        refutation: 'SN 46.51 focuses on direct inner ethical-experiential discernment.',
      },
    },
  },
  {
    id: 'ebp-q094',
    number: 94,
    tier: 'Basic',
    subfield: 'satipatthana-anapanasati',
    topic: 'Benefits of Body Mindfulness',
    sourceAnchor: 'MN 119 (Kāyagatāsati Sutta)',
    stem: 'Which of the following is taught in MN 119 (Kāyagatāsati Sutta) as a direct psychological benefit of thoroughly cultivating mindfulness immersed in the body?',
    options: [
      'Ability to live indefinitely without food or water',
      'Conquering discontent and delight (aratiratisaho), conquering fear and dread, enduring cold, heat, hunger, and harsh speech, and gaining the four jhānas at will',
      'Automatic exemption from aging and illness',
      'Instant telepathic mastery over all forest animals',
    ],
    correctIndex: 1,
    correctExplanation:
      'MN 119 lists ten concrete fruits of *kāyagatāsati*: mastering boredom/thrill (*aratiratisaho*), conquering fear/terror (*bhayabheravasaho*), resilience under physical hardship and abusive words, effortless entry into the four jhānas, and—with insight—the higher knowledges and liberation.',
    teachingTakeaway:
      'Somatic grounding builds emotional resilience against boredom, panic, and verbal provocation.',
    distractorAnalysis: {
      0: {
        trapName: 'Superhuman Breatharian Myth',
        whyTempting: 'Assumes yogis transcend biology.',
        refutation: 'MN 119 specifically praises *enduring* hunger and cold patiently, not transcending physical needs.',
      },
      2: {
        trapName: 'Bodily Invulnerability Error',
        whyTempting: 'Confuses resilience with biological immunity.',
        refutation: 'Aging and sickness remain natural to any body.',
      },
      3: {
        trapName: 'Folklore Siddhi Substitution',
        whyTempting: 'Projects Jātaka-style motifs.',
        refutation: 'MN 119 focuses on psychological mastery and jhāna readiness.',
      },
    },
  },
  {
    id: 'ebp-q095',
    number: 95,
    tier: 'Intermediate',
    subfield: 'satipatthana-anapanasati',
    topic: 'Being an Island Unto Oneself',
    sourceAnchor: 'SN 47.13 (Cunda Sutta); DN 16 (Mahāparinibbāna)',
    stem: 'When the Buddha urges monks after Sāriputta’s death (SN 47.13) and before his own parinibbāna (DN 16) to "dwell as an island unto yourselves, with the Dhamma as your island" (attadīpā dhammadīpā), how does he immediately define what that means operationally?',
    options: [
      'Reading scriptures privately while avoiding community life',
      'Dwelling contemplating body in the body, feelings in feelings, mind in mind, and dhammas in dhammas—ardent, clearly comprehending, and mindful',
      'Inventing one’s own personal ethical precepts independent of the Buddha’s teaching',
      'Retiring to a literal river island in Magadha',
    ],
    correctIndex: 1,
    correctExplanation:
      'In both SN 47.13 and DN 16, the Buddha immediately glosses *attadīpā viharatha attasaraṇā anaññasaraṇā, dhammadīpā dhammasaraṇā anaññasaraṇā* with the exact definition of the four *satipaṭṭhānas*: that is literally *how* one dwells as an island and Dhamma-refuge.',
    teachingTakeaway:
      '"Be a lamp/island unto yourself" is not individualistic freelancing—it is the explicit prescription to practice the Four Establishments of Mindfulness.',
    distractorAnalysis: {
      0: {
        trapName: 'Textual-Soloism Projection',
        whyTempting: 'Protestant *sola scriptura* reading.',
        refutation: 'Early canons were oral, and the text explicitly glosses *attadīpa* via *satipaṭṭhāna* practice.',
      },
      2: {
        trapName: 'DIY-Dharma Distortion',
        whyTempting: 'Misreads *atta-dīpa* as "invent your own truth."',
        refutation: 'The phrase pairs *attadīpā* inseparably with *dhammadīpā*—taking the Dhamma’s *satipaṭṭhāna* training as refuge.',
      },
      3: {
        trapName: 'Geographic Literalism',
        whyTempting: '*Dīpa* means both "island" and "lamp."',
        refutation: 'It is a classic soteriological metaphor for flood-refuge (see Dhp 25), operationally defined as *satipaṭṭhāna*.',
      },
    },
  },
  {
    id: 'ebp-q096',
    number: 96,
    tier: 'Expert',
    subfield: 'satipatthana-anapanasati',
    topic: 'Causal Conditions of the Four Foundations',
    sourceAnchor: 'SN 47.42 (Samudaya Sutta)',
    stem: 'In SN 47.42 (Samudaya Sutta), what specific four causal conditions account for the origination (samudaya) and cessation (atthaṅgama) of body, feelings, mind, and dhammas respectively?',
    options: [
      'Body ← nutriment (āhāra); Feelings ← contact (phassa); Mind ← name-and-form (nāmarūpa); Dhammas ← attention (manasikāra)',
      'All four arise strictly from past-life kamma without present conditions',
      'Body ← air; Feelings ← water; Mind ← fire; Dhammas ← space',
      'Body ← craving; Feelings ← ignorance; Mind ← speech; Dhammas ← vows',
    ],
    correctIndex: 0,
    correctExplanation:
      'SN 47.42 gives a remarkably crisp conditional matrix for *satipaṭṭhāna*’s arising/passing refrain: body originates with *āhāra* (nutriment), feelings with *phassa* (sensory contact), mind (*citta*) with *nāmarūpa* (mentality-materiality), and *dhammā* with *manasikāra* (attention).',
    teachingTakeaway:
      'Notice the fourth link: *manasikāra-samudayā dhammānaṃ samudayo*—how we attend directly shapes which mental qualities/phenomena manifest.',
    distractorAnalysis: {
      1: {
        trapName: 'Past-Karma Reductionism',
        whyTempting: 'Default fallback for learners.',
        refutation: 'SN 47.42 identifies immediate *present* conditional factors (*āhāra, phassa, nāmarūpa, manasikāra*).',
      },
      2: {
        trapName: 'Four-Element Mapping Error',
        whyTempting: 'Arbitrary elemental correspondence.',
        refutation: 'Elements belong to *rūpa*; SN 47.42 maps psycho-physical dependent origination.',
      },
      3: {
        trapName: 'Scrambled Nidāna Chain',
        whyTempting: 'Mixes 12-link terms imprecisely.',
        refutation: 'The exact four canonical links in SN 47.42 are *āhāra, phassa, nāmarūpa, manasikāra*.',
      },
    },
  },
  {
    id: 'ebp-q097',
    number: 97,
    tier: 'Advanced',
    subfield: 'satipatthana-anapanasati',
    topic: 'Wild Elephant Taming Metaphor',
    sourceAnchor: 'MN 125 (Dantabhūmi Sutta)',
    stem: 'In the Dantabhūmi Sutta (MN 125), what does binding a newly caught forest elephant to a strong post with a stout rope represent in contemplative training?',
    options: [
      'Binding the mind to the Four Establishments of Mindfulness (satipaṭṭhānā) to subdue wild habits of householder desire and grief until it becomes gentle and ready for jhāna',
      'Forcing novice monks to remain inside locked cells for three years',
      'Subduing physical pain by tying the legs tightly in lotus posture',
      'Suppressing all memory of family names through chanting',
    ],
    correctIndex: 0,
    correctExplanation:
      'MN 125 likens the wild forest elephant clinging to forest habits to a disciple attached to the five cords of sensuality; the king’s elephant-trainer binds it to a stout post (*satipaṭṭhānas*) until wild urges wear down, then trains it in commands (subduing greed/ill-will/distraction) and advances into the jhānas and liberating knowledges.',
    teachingTakeaway:
      '*Satipaṭṭhāna* acts as the taming post stabilizing restless habits before deeper absorption and wisdom mature.',
    distractorAnalysis: {
      1: {
        trapName: 'Carceral Monasticism Error',
        whyTempting: 'Takes binding literally.',
        refutation: 'MN 125 explicitly decodes the post and rope as the four *satipaṭṭhānas*.',
      },
      2: {
        trapName: 'Postural Torture Myth',
        whyTempting: 'Associates tying with *āsana* strain.',
        refutation: 'The training leads gracefully into *sukha* and jhāna, not joint injury.',
      },
      3: {
        trapName: 'Amnesia Ritual Error',
        whyTempting: 'Unrelated to MN 125.',
        refutation: 'The text is an allegory for weaning attention off sensual distraction.',
      },
    },
  },
  {
    id: 'ebp-q098',
    number: 98,
    tier: 'Intermediate',
    subfield: 'satipatthana-anapanasati',
    topic: 'Girimānanda Ten Perceptions',
    sourceAnchor: 'AN 10.60 (Girimānanda Sutta)',
    stem: 'In AN 10.60 (Girimānanda Sutta), how does the Buddha heal the gravely ill monk Girimānanda through Ānanda’s recitation?',
    options: [
      'By prescribing a magical herbal amulet blessed by deities',
      'By having Ānanda teach ten contemplative perceptions (impermanence, non-self, unattractiveness, danger, abandoning, dispassion, cessation, disenchantment with the whole world, impermanence of all formations, and mindfulness of breathing)',
      'By instructing Girimānanda that his illness is purely deserved past-life punishment',
      'By promising immediate rebirth in Tusita heaven without insight',
    ],
    correctIndex: 1,
    correctExplanation:
      'AN 10.60 instructs Ānanda to guide the sick monk through ten therapeutic *saññās* culminating in *ānāpānasati* (with full 16 steps), reframing bodily vulnerability through impermanence and non-self; contemplating them clears Girimānanda’s distress and leads to recovery.',
    teachingTakeaway:
      'Healing in the Nikāyas works through liberating *saññā* (perceptual reframing) and calm breath, not fatalistic guilt.',
    distractorAnalysis: {
      0: {
        trapName: 'Magical-Talisman Projection',
        whyTempting: 'Popular apotropaic reading of *paritta* suttas.',
        refutation: 'Even in AN 10.60, the healing operates specifically through Girimānanda *understanding and contemplating* (*sutvā*) the ten perceptions.',
      },
      2: {
        trapName: 'Sīvaka Violation',
        whyTempting: 'Common fatalist reflex.',
        refutation: 'Nothing in AN 10.60 blames the illness on past-life guilt.',
      },
      3: {
        trapName: 'Devotional-Promise Substitution',
        whyTempting: 'Skips contemplation.',
        refutation: 'The text consists almost entirely of analytical and breath meditations.',
      },
    },
  },
  {
    id: 'ebp-q099',
    number: 99,
    tier: 'Basic',
    subfield: 'satipatthana-anapanasati',
    topic: 'Sati as Gatekeeper of the Fortress',
    sourceAnchor: 'AN 7.67 (Nagaropama Sutta)',
    stem: 'In the Simile of the Border Fortress (AN 7.67), what protective role does mindfulness (sati) play among the seven virtuous qualities defending the city of the mind?',
    options: [
      'The high stone wall surrounding the city',
      'The wise, experienced, intelligent gatekeeper who excludes strangers (unwholesome states) and admits only trusted citizens (wholesome states)',
      'The stored weapons inside the armory',
      'The royal moat filled with water',
    ],
    correctIndex: 1,
    correctExplanation:
      'AN 7.67 maps the seven *saddhammas* onto a frontier fortress: faith = foundation pillar, *hiri-ottappa* = moat, learned Dhamma = armory, energy = garrison, *sati* = the discerning gatekeeper (*dovāriko*), and wisdom = plastering the walls—highlighting *sati*’s active selective discernment at the mental threshold.',
    teachingTakeaway:
      'Calling *sati* a "discerning gatekeeper" (*paṇḍito vyatto medhāvī*) confirms again that canonical mindfulness evaluates what enters.',
    distractorAnalysis: {
      0: {
        trapName: 'Passive-Wall Metaphor',
        whyTempting: 'Sounds protective.',
        refutation: 'A passive wall cannot discriminate friend from foe; the *gatekeeper* metaphor specifically spotlights *sati*’s cognitive discrimination.',
      },
      2: {
        trapName: 'Armory Swap',
        whyTempting: 'Mixes the seven fortress parts.',
        refutation: 'The armory represents wide learning of Dhamma (*bahussuta*).',
      },
      3: {
        trapName: 'Moat Swap',
        whyTempting: 'Mixes up *hiri* and *sati*.',
        refutation: 'The moat represents *hiri* (moral shame/conscientiousness).',
      },
    },
  },
  {
    id: 'ebp-q100',
    number: 100,
    tier: 'Advanced',
    subfield: 'satipatthana-anapanasati',
    topic: 'Sati as Universal Regulator',
    sourceAnchor: 'SN 46.53 (Aggi Sutta)',
    stem: 'Why does SN 46.53 declare mindfulness (sati) alone among the seven Awakening Factors to be "always useful" (sabbatthikā), whether the mind is sluggish or agitated?',
    options: [
      'Because mindfulness induces deep sleep when agitated and waking alertness when dull',
      'Because mindfulness acts as the diagnostic monitor recognizing whether the mind is currently sluggish (needing arousers) or restless (needing calmers), and remembering not to over-apply either',
      'Because the other six Awakening Factors are optional once mindfulness is present',
      'Because mindfulness suppresses all six other factors equally',
    ],
    correctIndex: 1,
    correctExplanation:
      'SN 46.53 explains that *sati* is universally appropriate (*sabbatthikā*) precisely because it inspects mental tone without distorting it, allowing the practitioner to steer accurately between the three arousing factors (*dhammavicaya, viriya, pīti*) and three calming factors (*passaddhi, samādhi, upekkhā*).',
    teachingTakeaway:
      '*Sati* is the cybernetic sensor reading the mind’s state so the remaining six *bojjhaṅgas* can tune it safely.',
    distractorAnalysis: {
      0: {
        trapName: 'Sedative-Mindfulness Error',
        whyTempting: 'Treats mindfulness as a sleep aid.',
        refutation: '*Sati* supports clear wakefulness, never torpor.',
      },
      2: {
        trapName: 'Solo-Factor Reductionism',
        whyTempting: 'Assumes "always useful" means "all you need."',
        refutation: 'SN 46.53 explicitly instructs cultivating the *other six* factors strategically based on what *sati* detects.',
      },
      3: {
        trapName: 'Suppression Confusion',
        whyTempting: 'Opposes mindfulness to the other awakening factors.',
        refutation: '*Sati* coordinates and harmonizes all six *bojjhaṅgas*.',
      },
    },
  },
  {
    id: 'ebp-q101',
    number: 101,
    tier: 'Basic',
    subfield: 'samatha-vipassana-jhana',
    topic: 'Four Jhāna Pervasion Similes',
    sourceAnchor: 'DN 2 (Sāmaññaphala Sutta); MN 119',
    stem: 'In DN 2’s classic similes for how each of the four rūpa jhānas saturates the body-mind, what image illustrates the fourth jhāna?',
    options: [
      'A skilled bath-attendant kneading soap powder with water into a moist ball without dripping',
      'A deep pond fed by an internal cool spring overflowing with water',
      'A person sitting wrapped from head to foot in a spotless white cloth with no part uncovered',
      'Blue, red, or white lotuses growing entirely submerged in cool water',
    ],
    correctIndex: 2,
    correctExplanation:
      'DN 2’s four similes move from energetic kneading (1st: wet soap-ball), to effortless up-welling (2nd: spring-fed pond), to buoyant saturation (3rd: submerged lotuses), to luminous, undisturbed stillness (4th: seated wrapped head-to-foot in a spotless white cloth—pure equanimity and mindfulness).',
    teachingTakeaway:
      'Each simile conveys an unmistakable somatic-affective texture distinguishing the four jhānas experientially.',
    distractorAnalysis: {
      0: {
        trapName: 'First-Jhāna Simile',
        whyTempting: 'Famous DN 2 simile, just the wrong jhāna.',
        refutation: 'Kneading soap powder (*vitakka-vicāra* working *pīti-sukha* through the body) illustrates the *first* jhāna.',
      },
      1: {
        trapName: 'Second-Jhāna Simile',
        whyTempting: 'Another famous DN 2 simile.',
        refutation: 'The spring-fed pond (no external inflow, *vitakka-vicāra* subsided) illustrates the *second* jhāna.',
      },
      3: {
        trapName: 'Third-Jhāna Simile',
        whyTempting: 'Memorable DN 2 aquatic image.',
        refutation: 'Submerged cool lotuses (*sukha* permeating without *pīti*) illustrate the *third* jhāna.',
      },
    },
  },
  {
    id: 'ebp-q102',
    number: 102,
    tier: 'Advanced',
    subfield: 'samatha-vipassana-jhana',
    topic: 'Eleven Mental Imperfections in Samādhi',
    sourceAnchor: 'MN 128 (Upakkilesa Sutta)',
    stem: 'In the Upakkilesa Sutta (MN 128), when Anuruddha and his companions see inner light (obhāsa) and vision of forms vanish repeatedly during meditation, what does the Buddha diagnose?',
    options: [
      'That inner meditative light is demonic and should never arise in authentic Buddhist practice',
      'That eleven subtle mental imperfections (upakkilesas)—such as doubt, inattention, sloth-torpor, fear, elation, sluggishness, excess energy, deficient energy, longing, diversity-perception, and excessive fixation on forms—were disrupting their concentration',
      'That they forgot to perform Vedic fire offerings beforehand',
      'That they had already attained final Arahantship and needed no further focus',
    ],
    correctIndex: 1,
    correctExplanation:
      'In MN 128, the Buddha recounts facing the exact same disappearing *obhāsa* before his own awakening and systematically diagnoses eleven subtle *cittass’ upakkilesā* (imperfections of mind) ranging from doubt and fear to over-excitement (*uppila*), excess energy, deficient energy, and over-examining visual phenomena—teaching how to develop three-staged *samādhi* smoothly.',
    teachingTakeaway:
      'Subtle meditative light experiences are neither proof of enlightenment nor evil—they vanish whenever elation, fear, or imbalanced effort disturbs equanimity.',
    distractorAnalysis: {
      0: {
        trapName: 'Light-Phobia Reaction',
        whyTempting: 'Overcorrects against mystical light chasing.',
        refutation: 'In MN 128, the Buddha treats *obhāsa* calmly as a natural meditative precursor that stabilizes once *upakkilesas* are cleared.',
      },
      2: {
        trapName: 'Ritual-Failure Myth',
        whyTempting: 'Unrelated to Nikāya meditation.',
        refutation: 'The Buddha diagnoses purely psychological imbalances (*vitakka, vicāra, viriya, abhijappā*).',
      },
      3: {
        trapName: 'Premature-Fruition Trap',
        whyTempting: 'Light visions often tempt meditators to claim awakening.',
        refutation: 'MN 128 explicitly places this episode *before* Anuruddha’s and the Bodhisatta’s awakening.',
      },
    },
  },
  {
    id: 'ebp-q103',
    number: 103,
    tier: 'Intermediate',
    subfield: 'samatha-vipassana-jhana',
    topic: 'Eleven Doors to the Deathless',
    sourceAnchor: 'MN 52 (Aṭṭhakanāgara Sutta)',
    stem: 'In the Aṭṭhakanāgara Sutta (MN 52), how does Ānanda turn each of eleven meditative attainments (4 jhānas, 4 brahmavihāras, and 3 lower arūpa spheres) into a "door to the Deathless"?',
    options: [
      'By dwelling inside each blissful absorption permanently without ever exiting',
      'By reflecting insightfully while grounded in that attainment: "Even this attainment is conditioned (abhisaṅkhata) and volitionally produced (abhisañcetayita); whatever is conditioned is impermanent and subject to cessation"—attaining liberation or Non-Return',
      'By teaching that the eleven attainments are already unconditioned nibbāna',
      'By skipping them entirely in favor of pure intellectual debate',
    ],
    correctIndex: 1,
    correctExplanation:
      'MN 52 shows the exact Nikāya alchemy turning *samatha* into *vipassanā*: standing inside any of the eleven states, the practitioner discerns *idaṃ pi kho... abhisaṅkhataṃ abhisañcetayitaṃ; yaṃ kho pana kiñci abhisaṅkhataṃ... tad aniccaṃ nirodhadhammaṃ* ("this too is constructed and impermanent"), cutting the fetters right from that serene platform.',
    teachingTakeaway:
      'MN 52 is the blueprint for *samatha-vipassanā* synergy: deep absorption becomes the launchpad for seeing *saṅkhata* impermanence.',
    distractorAnalysis: {
      0: {
        trapName: 'Bliss-Addiction Trap',
        whyTempting: 'Mistakes lingering in jhāna for liberation.',
        refutation: 'Remaining attached to jhāna yields rebirth in Brahmā worlds (*AN 4.123*), not nibbāna.',
      },
      2: {
        trapName: 'Conditioned-as-Unconditioned Error',
        whyTempting: 'Conflates peaceful states with the unconditioned.',
        refutation: 'MN 52 explicitly calls all eleven *abhisaṅkhata* (conditioned/constructed).',
      },
      3: {
        trapName: 'Anti-Samādhi Bypass',
        whyTempting: 'Skips the meditative base.',
        refutation: 'MN 52 specifically uses each meditative attainment as the "single door" (*ekadvāra*) to the Deathless.',
      },
    },
  },
  {
    id: 'ebp-q104',
    number: 104,
    tier: 'Advanced',
    subfield: 'samatha-vipassana-jhana',
    topic: 'Cutting Five Lower Fetters via Jhāna + Insight',
    sourceAnchor: 'MN 64 (Mahāmāluṅkya Sutta)',
    stem: 'In MN 64 (Mahāmāluṅkya Sutta), why does the Buddha warn Māluṅkyaputta that even an infant—who has no explicit philosophical belief in "self" or "rituals"—still harbors the five lower fetters as latent tendencies (anusayas), and what path uproots them?',
    options: [
      'Infants are actually free of all lower fetters; adults acquire them solely from bad schooling.',
      'Even without explicit conceptual views, latent tendencies (*anusayas*) lie dormant in the infant; uprooting them permanently requires entering jhāna/formless absorption, observing the aggregates present there as impermanent, suffering, disease, and not-self, and turning the mind toward the Deathless.',
      'Only repeating monastic vows at age seven uproots latent tendencies.',
      'Latent tendencies disappear automatically with old age.',
    ],
    correctIndex: 1,
    correctExplanation:
      'MN 64 famously proves *anusayas* (latent dispositions toward *sakkāya-diṭṭhi, vicikicchā, sīlabbata-parāmāsa, kāma-rāga, vyāpāda*) exist prior to explicit philosophical theorizing, and prescribes *samatha + vipassanā*—viewing the five aggregates within jhāna/arūpa states through eleven insight lenses (impermanent, dukkha, disease, tumor, dart, empty, not-self...) before inclining toward the unconditioned.',
    teachingTakeaway:
      'MN 64 distinguishes latent disposition (*anusaya*) from active theoretical endorsement—explaining why philosophy alone cannot uproot deep conditioning.',
    distractorAnalysis: {
      0: {
        trapName: 'Infant-Innocence Literalism',
        whyTempting: 'Māluṅkyaputta’s exact naive assumption that the Buddha refutes!',
        refutation: 'The Buddha explicitly corrects Māluṅkyaputta: *sakkāyadiṭṭhānusayo* and the rest still lie latent in the infant (*anuseti*).',
      },
      2: {
        trapName: 'Ritual-Ordination Cure',
        whyTempting: 'Conflates *pabbajjā* with fetter eradication.',
        refutation: 'External ordination does not uproot *anusayas* without insight.',
      },
      3: {
        trapName: 'Biological-Maturation Myth',
        whyTempting: 'Assumes passions simply fade with age.',
        refutation: 'Without path-cultivation, latent tendencies persist across lifetimes.',
      },
    },
  },
  {
    id: 'ebp-q105',
    number: 105,
    tier: 'Expert',
    subfield: 'samatha-vipassana-jhana',
    topic: 'Why Nirodha-samāpatti Is Called "Happiness"',
    sourceAnchor: 'AN 9.34 (Nibbāna-sukha Sutta)',
    stem: 'In AN 9.34, when Udāyī objects that cessation of perception and feeling (nirodha-samāpatti) cannot be "happiness" (sukha) if nothing is felt there, how does Sāriputta answer?',
    options: [
      'By claiming subtle heavenly pleasure actually remains felt inside cessation',
      'By replying: "Precisely this is happiness here, friend—namely, that there is no felt sensation (vedayita) here," distinguishing freedom from conditioned feeling-turbulence as superior to hedonic pleasure',
      'By admitting nibbāna is misery rather than happiness',
      'By saying only bodily pleasure counts as genuine sukha',
    ],
    correctIndex: 1,
    correctExplanation:
      'When Sāriputta declares "Nibbāna is happiness" (*sukham idaṃ nibbānaṃ*), Udāyī asks how happiness can exist where nothing is felt (*natthi vedayitaṃ*). Sāriputta famously replies: *Etad eva khv’ ettha āvuso sukhaṃ, yad ettha natthi vedayitaṃ*—"Precisely that lack of felt sensation IS the happiness here"—because even pleasant *vedanā* in jhānas remains conditioned (*dukkha* in its impermanence), whereas cessation is utterly unburdened.',
    teachingTakeaway:
      'Early Buddhism distinguishes *vedayita-sukha* (pleasant hedonic sensation) from *upasama-sukha* (the supreme ease of complete pacification).',
    distractorAnalysis: {
      0: {
        trapName: 'Subtle-Vedanā Compromise',
        whyTempting: 'Tries to rescue "happiness" by sneaking feeling back into cessation.',
        refutation: 'Sāriputta affirms that zero *vedayita* occurs in cessation—and makes *that very absence* the higher *sukha*.',
      },
      2: {
        trapName: 'Schopenhauerian Pessimism',
        whyTempting: 'Assumes no feeling = bleak emptiness.',
        refutation: 'Sāriputta insists nibbāna is genuinely *sukha* (peace-happiness), never bleak.',
      },
      3: {
        trapName: 'Hedonic-Sensation Restriction',
        whyTempting: 'Udāyī’s very objection!',
        refutation: 'AN 9.34 exists specifically to transcend Udāyī’s restriction of *sukha* to *vedanā*.',
      },
    },
  },
  {
    id: 'ebp-q106',
    number: 106,
    tier: 'Expert',
    subfield: 'samatha-vipassana-jhana',
    topic: 'Three Contacts Upon Emerging from Cessation',
    sourceAnchor: 'MN 44 (Cūḷavedalla Sutta)',
    stem: 'According to Dhammadinnā in MN 44, which three contacts (phassa) touch the mind of a meditator immediately upon emerging from the cessation of perception and feeling (nirodha-samāpatti)?',
    options: [
      'Greed, hatred, and delusion',
      'Emptiness contact (suññato phasso), signless contact (animitto phasso), and undirected/desireless contact (appaṇihito phasso)',
      'Eye-contact, ear-contact, and nose-contact only',
      'Initial application (vitakka), sustained examination (vicāra), and rapture (pīti)',
    ],
    correctIndex: 1,
    correctExplanation:
      'MN 44 states that as the practitioner emerges from *saññāvedayitanirodha*, their mind naturally inclines toward seclusion (*vivekaninna*) and encounters three liberated modes of contact: *suññato phasso* (emptiness), *animitto phasso* (signless), and *appaṇihito phasso* (undirected/wishless)—the three gateways of liberation (*vimokkhamukha*).',
    teachingTakeaway:
      'The classical triad *suññata–animitta–appaṇihita* (emptiness, signlessness, wishlessness) is already codified in the early Nikāyas (*MN 43–44*, *SN 41.7*).',
    distractorAnalysis: {
      0: {
        trapName: 'Defilement Return Error',
        whyTempting: 'Assumes emerging restores ordinary worldling defilements.',
        refutation: 'Only Anāgāmīs and Arahants enter *nirodha-samāpatti*, so emergence cannot involve sensual greed/hatred.',
      },
      2: {
        trapName: 'Sensory-Reentry Guess',
        whyTempting: 'Sounds plausible physiologically.',
        refutation: 'MN 44 specifies the *mental* emergence sequence (*cittasaṅkhāra* arises first) touching *suññata, animitta, appaṇihita*.',
      },
      3: {
        trapName: 'First-Jhāna Regression Error',
        whyTempting: 'Mixes jhāna factors with emergence contacts.',
        refutation: 'MN 44 names the three *vimokkha* contacts explicitly.',
      },
    },
  },
  {
    id: 'ebp-q107',
    number: 107,
    tier: 'Expert',
    subfield: 'samatha-vipassana-jhana',
    topic: 'Order of Cessation vs. Emergence',
    sourceAnchor: 'MN 44 (Cūḷavedalla); SN 41.6 (Kāmabhū)',
    stem: 'In MN 44 and SN 41.6, how does the sequence in which the three formations cease when entering nirodha-samāpatti compare to the sequence in which they resume upon emerging?',
    options: [
      'Both entering and emerging proceed in identical order: bodily → verbal → mental.',
      'Entering ceases verbal (vitakka-vicāra) → bodily (breath) → mental (perception/feeling); emerging resumes in reverse order: mental → bodily → verbal.',
      'Entering ceases mental → bodily → verbal; emerging resumes bodily → verbal → mental.',
      'All three cease and resume at the exact same instant.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Entering follows progressive absorption (*SN 36.11 / MN 44*): verbal (*vacīsaṅkhāra* = *vitakka-vicāra*, 2nd jhāna) ceases first, bodily (*kāyasaṅkhāra* = breath, 4th jhāna) ceases second, and mental (*cittasaṅkhāra* = *saññā-vedanā*, cessation) ceases last. Emerging reverses cleanly: *cittasaṅkhāra* arises first (mental contact), then *kāyasaṅkhāra* (breath resumes), then *vacīsaṅkhāra* (thought/speech).',
    teachingTakeaway:
      'Mental awareness (*cittasaṅkhāra*) reboots *before* breathing and discursive thought upon emerging from cessation.',
    distractorAnalysis: {
      0: {
        trapName: 'Symmetry-Order Error',
        whyTempting: 'Assumes enter and exit run in the same direction.',
        refutation: 'MN 44 explicitly contrasts the forward descent (*vacī → kāya → citta*) with the reverse ascent (*citta → kāya → vacī*).',
      },
      2: {
        trapName: 'Total Reversal',
        whyTempting: 'Swaps entry and exit.',
        refutation: 'You cannot cease *cittasaṅkhāra* (*saññā-vedanā*) while *vitakka-vicāra* (*vacīsaṅkhāra*) is still running.',
      },
      3: {
        trapName: 'Instantaneous-Flip Error',
        whyTempting: 'Ignores the gradual *anupubba* architecture.',
        refutation: 'Both texts explicitly state *paṭhamaṃ... tato... pacchā* ("first... then... afterward").',
      },
    },
  },
  {
    id: 'ebp-q108',
    number: 108,
    tier: 'Intermediate',
    subfield: 'samatha-vipassana-jhana',
    topic: 'Why Gotama Left Āḷāra and Uddaka',
    sourceAnchor: 'MN 26 (Ariyapariyesanā Sutta)',
    stem: 'In the Ariyapariyesanā Sutta (MN 26), what exact reason did the Bodhisatta give for leaving his two meditative teachers Āḷāra Kālāma and Uddaka Rāmaputta after quickly mastering their highest attainments?',
    options: [
      'He discovered their meditation techniques were fraudulent and produced no real peace.',
      'He saw that neither the sphere of nothingness nor the sphere of neither-perception-nor-non-perception leads to disenchantment, dispassion, cessation, peace, direct knowledge, awakening, and nibbāna—only to rebirth in those lofty spheres.',
      'They refused to ordain members of the Śākya clan.',
      'Their teachings omitted vegetarianism and physical austerities.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In MN 26, Gotama fully verified *ākiñcaññāyatana* under Āḷāra and *nevasaññānāsaññāyatana* under Uddaka, yet left dissatisfied because "this Dhamma does not lead to *nibbidā, virāga, nirodha, upasama, abhiññā, sambodha, nibbāna*—only to reappearance in that sphere."',
    teachingTakeaway:
      'MN 26 draws the sharp boundary between pre-Buddhist *arūpa samādhi* (even at its summit) and Buddhist liberating *paññā*.',
    distractorAnalysis: {
      0: {
        trapName: 'Fraud-Accusation Distortion',
        whyTempting: 'Polemical assumption.',
        refutation: 'Gotama respected both teachers deeply and even thought of teaching them first after awakening!',
      },
      2: {
        trapName: 'Clan-Exclusion Fabrication',
        whyTempting: 'Both teachers actually offered Gotama *co-leadership* of their communities.',
        refutation: 'Gotama declined leadership precisely out of soteriological honesty, not social rejection.',
      },
      3: {
        trapName: 'Tapas-Expectation Error',
        whyTempting: 'He practiced austerities *after* leaving them.',
        refutation: 'He left because *arūpa* states failed to uproot *saṃsāric* rebirth, not due to lax asceticism.',
      },
    },
  },
  {
    id: 'ebp-q109',
    number: 109,
    tier: 'Intermediate',
    subfield: 'samatha-vipassana-jhana',
    topic: 'Distinct Fruits of Samatha and Vipassanā',
    sourceAnchor: 'AN 2.30 (Vijjābhāgiya Sutta)',
    stem: 'According to AN 2.30 (Vijjābhāgiya Sutta), what specific defilement is abandoned when tranquility (samatha) is developed, and what specific defilement is abandoned when insight (vipassanā) is developed?',
    options: [
      'Samatha abandons ignorance (avijjā); vipassanā abandons lust (rāga).',
      'Samatha develops mind (citta) and abandons lust (rāga), yielding liberation of mind (cetovimutti); vipassanā develops wisdom (paññā) and abandons ignorance (avijjā), yielding liberation by wisdom (paññāvimutti).',
      'Both abandon only anger (dosa), leaving ignorance untouched until death.',
      'Samatha abandons doubt while vipassanā abandons physical pain.',
    ],
    correctIndex: 1,
    correctExplanation:
      'AN 2.30 gives one of the clearest functional pairings in the canon: *samatha* develops *citta*, abandons *rāga* (passion/lust), and yields *cetovimutti*; *vipassanā* develops *paññā*, abandons *avijjā* (ignorance), and yields *paññāvimutti*—and both *rāga-virāga* and *avijjā-virāga* together constitute complete liberation.',
    teachingTakeaway:
      '*Samatha* cools affective craving (*rāga*); *vipassanā* cuts cognitive delusion (*avijjā*).',
    distractorAnalysis: {
      0: {
        trapName: 'Inverted Pairing',
        whyTempting: 'Swaps the two terms.',
        refutation: '*Rāga* is cooled by *samatha* (*cetovimutti*); *avijjā* is uprooted by *vipassanā* (*paññāvimutti*).',
      },
      2: {
        trapName: 'Postponed-Ignorance Error',
        whyTempting: 'Forgets *avijjā* falls via *vipassanā* in this life.',
        refutation: 'AN 2.30 explicitly assigns *avijjā-pahāna* to *vipassanā*.',
      },
      3: {
        trapName: 'Pain-Removal Confusion',
        whyTempting: 'Physical pain persists in *sa-upādisesa nibbāna*.',
        refutation: 'Neither *samatha* nor *vipassanā* removes physical nociception permanently during life.',
      },
    },
  },
  {
    id: 'ebp-q110',
    number: 110,
    tier: 'Advanced',
    subfield: 'samatha-vipassana-jhana',
    topic: 'Four Practitioner Profiles on Calm & Insight',
    sourceAnchor: 'AN 4.94 (Samādhi Sutta)',
    stem: 'In AN 4.94, what counsel does the Buddha give to a meditator who has gained internal tranquility of mind (ajjhattaṃ cetosamatha) but NOT higher wisdom of insight into phenomena (adhipaññā-dhammavipassanā)?',
    options: [
      'Remain satisfied in tranquility alone, because insight is unnecessary once samādhi is steady',
      'Approach a practitioner who possesses insight and question them: "How should formations (saṅkhārā) be seen, examined, and discerned with insight?"—then strive for both',
      'Abandon tranquility deliberately so the mind becomes agitated enough for insight',
      'Wait passively until a future lifetime for insight to arise spontaneously',
    ],
    correctIndex: 1,
    correctExplanation:
      'AN 4.94 classifies four types of practitioners: (1) calm without insight, (2) insight without calm, (3) neither, (4) both. The Buddha instructs type (1) to seek out an insight-master to learn *saṅkhāra*-discernment; type (2) to seek a calm-master to learn steadying/concentrating mind (*samādahaṃ*); type (3) to strive earnestly for both like extinguishing burning hair; and type (4) to press onward to *āsavakkhaya*.',
    teachingTakeaway:
      'AN 4.94 confirms calm-only and insight-only practitioners are *incomplete* trainees who must actively consult each other until possessing *both*.',
    distractorAnalysis: {
      0: {
        trapName: 'Samatha-Complacency Trap',
        whyTempting: 'High jhāna feels completely fulfilled.',
        refutation: 'AN 4.94 treats calm-without-insight as lacking a mandatory half of liberation.',
      },
      2: {
        trapName: 'Destructive Agitation Myth',
        whyTempting: 'Assumes insight requires breaking concentration.',
        refutation: 'Insight is built *upon* and *alongside* calm, never by cultivating distraction.',
      },
      3: {
        trapName: 'Passive Deferral',
        whyTempting: 'Contradicts urgency.',
        refutation: 'The text invokes the "turban/head on fire" urgency simile for acquiring both.',
      },
    },
  },
  {
    id: 'ebp-q111',
    number: 111,
    tier: 'Intermediate',
    subfield: 'samatha-vipassana-jhana',
    topic: 'Three Modes in AN 4.170',
    sourceAnchor: 'AN 4.170 (Yuganaddha Sutta)',
    stem: 'Which four sequences does Ānanda list in AN 4.170 (Yuganaddha Sutta) as legitimate ways practitioners declare Arahantship?',
    options: [
      'Calm then insight; insight then calm; calm and insight yoked together; mind seized by dhamma-restlessness settling into concentration',
      'Fasting then chanting; chanting then fasting; charity then ritual; study then silence',
      'Only jhāna-first followed by seven years of silence; no other sequence exists',
      'Formless spheres first, then first jhāna, then stream-entry',
    ],
    correctIndex: 0,
    correctExplanation:
      'AN 4.170 enumerates four canonical sequences: (1) *samathapubbaṅgamaṃ vipassanaṃ*, (2) *vipassanāpubbaṅgamaṃ samathaṃ*, (3) *samathavipassanaṃ yuganaddhaṃ*, and (4) *dhammuddhaccaviggahitaṃ mānasaṃ* settling into concentration—every one culminating in the path where *samatha* and *vipassanā* unite.',
    teachingTakeaway:
      'AN 4.170 provides the authoritative Nikāya charter for plural meditative sequences without sacrificing either calm or insight.',
    distractorAnalysis: {
      1: {
        trapName: 'Ritual-Ascetic Fabrication',
        whyTempting: 'Unrelated ascetic practices.',
        refutation: 'AN 4.170 deals exclusively with *samatha* and *vipassanā*.',
      },
      2: {
        trapName: 'Mono-Method Dogmatism',
        whyTempting: 'Reflects sectarian "only my teacher’s sequence works" rigidity.',
        refutation: 'Ānanda explicitly validates four distinct sequences.',
      },
      3: {
        trapName: 'Inverted Meditative Ladder',
        whyTempting: 'Reverses progression.',
        refutation: 'Formless spheres presuppose the four *rūpa jhānas*, not the reverse.',
      },
    },
  },
  {
    id: 'ebp-q112',
    number: 112,
    tier: 'Expert',
    subfield: 'samatha-vipassana-jhana',
    topic: 'Yoked Calm & Insight at the Six Sense-Bases',
    sourceAnchor: 'MN 149 (Mahāsaḷāyatanika Sutta)',
    stem: 'In the Mahāsaḷāyatanika Sutta (MN 149), how do samatha and vipassanā arise "yoked together" (yuganaddhā) directly out of right understanding of the six sense-spheres?',
    options: [
      'By retreating permanently from all six sense-bases into dreamless sleep',
      'When one knows and sees eye, visible form, eye-consciousness, contact, and resulting feeling as they truly are—without lust, fetter, or confusion—one abandons clinging to the five aggregates, and thereby samatha and vipassanā proceed yoked together, developing all 37 wings to awakening',
      'By merging the six sense-bases into an eternal universal eye',
      'By focusing only on the eye while neglecting ear, nose, tongue, body, and mind',
    ],
    correctIndex: 1,
    correctExplanation:
      'MN 149 shows that non-deluded, non-lusting insight at the six sense-bases halts accumulation of the five *upādānakkhandhas* and causes *samatha* and *vipassanā* to operate yoked together (*yuganaddhā vattanti*), simultaneously maturing the 4 *satipaṭṭhānas*, 4 right efforts, 4 bases of power, 5 faculties, 5 powers, 7 awakening factors, and Noble Eightfold Path.',
    teachingTakeaway:
      'MN 149 integrates sense-base phenomenology (*saḷāyatana*), *samatha-vipassanā yuganaddha*, and all 37 *bodhipakkhiya-dhammā* into one seamless insight.',
    distractorAnalysis: {
      0: {
        trapName: 'Sensory-Shutdown Error',
        whyTempting: 'Misreads *nirodha* as avoiding waking perception.',
        refutation: 'MN 149 operates explicitly *inside* active seeing, hearing, smelling, tasting, touching, and thinking.',
      },
      2: {
        trapName: 'Cosmic-Self Projection',
        whyTempting: 'Upaniṣadic flavor.',
        refutation: 'The text emphasizes *samudaya-vaya* and non-delusion, never a cosmic sensor.',
      },
      3: {
        trapName: 'Single-Sense Truncation',
        whyTempting: 'Ignores the *saḷāyatana* symmetry.',
        refutation: 'MN 149 repeats the analysis identically across all six sense-doors.',
      },
    },
  },
  {
    id: 'ebp-q113',
    number: 113,
    tier: 'Intermediate',
    subfield: 'samatha-vipassana-jhana',
    topic: 'Jhāna Rebirth vs. Pure Abodes',
    sourceAnchor: 'AN 4.123 (Paṭhamanānākaraṇa Sutta)',
    stem: 'In AN 4.123, what differentiates an ordinary worldling who masters the four jhānas from a noble disciple who masters the exact same four jhānas?',
    options: [
      'The worldling cannot actually enter the fourth jhāna at all.',
      'The worldling relishes and delights in the jhāna, taking rebirth in the corresponding Brahmā realm and eventually falling back to lower realms when that lifespan ends; the noble disciple contemplates the aggregates within that jhāna as impermanent, dukkha, and not-self, attaining nibbāna or the Pure Abodes (Suddhāvāsa) without returning.',
      'The worldling enters nibbāna slightly slower than the noble disciple.',
      'The noble disciple refuses to enter jhāna altogether.',
    ],
    correctIndex: 1,
    correctExplanation:
      'AN 4.123 contrasts two meditators achieving identical *rūpa jhānas*: the uninstructed *puthujjana* enjoys/clings to the absorption (*taṃ assādeti taṃ nikāmeti*), reaping Brahmā-world rebirth followed eventually by return to lower realms; the instructed *ariyasāvaka* discerns the five aggregates there as impermanent, empty, and not-self, leading directly to *parinibbāna* in the Pure Abodes (*Suddhāvāsa*)—never returning.',
    teachingTakeaway:
      'Same meditative concentration, opposite soteriological outcomes—the difference is *attachment to bliss* vs. *vipassanā into impermanence*.',
    distractorAnalysis: {
      0: {
        trapName: 'Puthujjana-Incapacity Myth',
        whyTempting: 'Assumes only Buddhists/noble ones can reach jhāna.',
        refutation: 'AN 4.123 and MN 26 explicitly recognize non-awakened *puthujjanas* mastering all four jhānas and even *arūpa* spheres.',
      },
      2: {
        trapName: 'Automatic-Nibbāna Fallacy',
        whyTempting: 'Assumes Brahmā-world rebirth guarantees nibbāna eventually.',
        refutation: 'AN 4.123 explicitly warns the uninstructed jhāna-master can still fall to hell, animal, or ghost realms after Brahmā life expires!',
      },
      3: {
        trapName: 'Anti-Jhāna Overreaction',
        whyTempting: 'Assumes noble disciples avoid jhāna.',
        refutation: 'The noble disciple in AN 4.123 actively enters and abides in all four jhānas.',
      },
    },
  },
  {
    id: 'ebp-q114',
    number: 114,
    tier: 'Expert',
    subfield: 'samatha-vipassana-jhana',
    topic: 'Limit of Step-by-Step Analysis in MN 111',
    sourceAnchor: 'MN 111 (Anupada Sutta)',
    stem: 'In the Anupada Sutta (MN 111), why does the Buddha note a sharp shift in how Sāriputta knew the eighth and ninth attainments (neither-perception-nor-non-perception and cessation) compared to the first seven attainments?',
    options: [
      'Sāriputta never attained the eighth or ninth states.',
      'Because perception is almost absent in the eighth and completely ceased in the ninth, Sāriputta did not dissect individual mental factors sequentially inside them in real time; instead, he emerged mindfully and viewed those past states in retrospect as having arisen after being absent and vanished after having been',
      'Because the eighth and ninth attainments are permanent and unconditioned',
      'Because Sāriputta lost all mindfulness for three months afterward',
    ],
    correctIndex: 1,
    correctExplanation:
      'MN 111’s phenomenological realism shines here: across jhānas 1–4 and the first three *arūpa* spheres, Sāriputta dissected every mental factor *anupada* ("one by one") as it arose and passed. In *nevasaññānāsaññāyatana* (where perception is ultra-faint) and *nirodha-samāpatti* (where perception/feeling cease completely), MN 111 switches phrasing: he *emerged mindfully* (*sato vuṭṭhahitvā*) and reviewed the lapsed states as impermanent conditioned occurrences.',
    teachingTakeaway:
      'MN 111 refuses to exaggerate introspection: where cognition itself fades or stops, insight inspects impermanence *upon emergence*.',
    distractorAnalysis: {
      0: {
        trapName: 'Underestimation of Sāriputta',
        whyTempting: 'Confuses Sāriputta with *paññā-vimutta* monks in SN 12.70.',
        refutation: 'MN 111 explicitly affirms Sāriputta mastered all nine attainments.',
      },
      2: {
        trapName: 'Eternalizing High States',
        whyTempting: 'Assumes beyond-analysis means eternal.',
        refutation: 'Upon emerging, Sāriputta explicitly sees *te dhamme... hutvā abhāvaṃ gate*—"having come to be, they vanished."',
      },
      3: {
        trapName: 'Amnesia-Blackout Error',
        whyTempting: 'Confuses cessation with coma.',
        refutation: 'He specifically emerges *sato* ("mindfully") and reviews the transition.',
      },
    },
  },
  {
    id: 'ebp-q115',
    number: 115,
    tier: 'Expert',
    subfield: 'samatha-vipassana-jhana',
    topic: 'Signless Concentration in MN 121',
    sourceAnchor: 'MN 121 (Cūḷasuññata Sutta)',
    stem: 'In MN 121, after transcending the sphere of nothingness, what subtle flaw does the meditator discern even inside "signless concentration of mind" (animitta cetosamādhi)?',
    options: [
      'That signless concentration is morally impure and breaks the Five Precepts',
      'That even signless concentration is conditioned and volitionally produced (abhisaṅkhata, abhisañcetayita), and therefore impermanent and subject to cessation—leading directly to release from the taints of sensuality, becoming, and ignorance',
      'That it still depends on visual colors and loud sounds',
      'That it must be replaced by repeating Vedic mantras',
    ],
    correctIndex: 1,
    correctExplanation:
      'Near the climax of MN 121, the meditator enters *animitta cetosamādhi* (the signless concentration of mind), yet refuses to idolize it: discerning *ayampi kho animitto cetosamādhi abhisaṅkhato abhisañcetayito; yaṃ kho pana kiñci abhisaṅkhataṃ... tad aniccaṃ nirodhadhammaṃ*, the mind releases from the three *āsavas* into genuine unconditioned *suññatā*.',
    teachingTakeaway:
      'Even "signless emptiness" as a meditative state is still *saṅkhata*—only seeing *that* conditionality breaks the final taints.',
    distractorAnalysis: {
      0: {
        trapName: 'Ethical-Violation Confusion',
        whyTempting: 'Confuses subtle *saṅkhata* flaw with moral transgression.',
        refutation: 'Signless concentration is ethically spotless; its limitation is ontological conditionality.',
      },
      2: {
        trapName: 'Sensory-Sign Conflation',
        whyTempting: 'Literally reverses "signless."',
        refutation: '*Animitta* specifically means free from perceptual *nimittas* of form and plurality.',
      },
      3: {
        trapName: 'Vedic Regression',
        whyTempting: 'Random anachronism.',
        refutation: 'MN 121 moves inward into *āsavakkhaya*, never backward to mantras.',
      },
    },
  },
  {
    id: 'ebp-q116',
    number: 116,
    tier: 'Intermediate',
    subfield: 'samatha-vipassana-jhana',
    topic: 'Seven Remedies for Drowsiness',
    sourceAnchor: 'AN 7.61 (Pacalāyana Sutta)',
    stem: 'In AN 7.61, when Mahāmoggallāna nods off while meditating, what sequence of practical remedies does the Buddha prescribe before finally advising a mindful nap?',
    options: [
      'Immediately lie down to sleep whenever the slightest drowsiness appears.',
      'Shift/ignore the perception causing drowsiness, reflect on learned Dhamma, recite Dhamma aloud, pull ears and rub limbs, stand up and splash eyes with water looking at stars, attend to perception of light (āloka-saññā), walk mindfully—and only if all fail, lie down mindfully on the right side with intention to rise promptly.',
      'Drink fermented stimulants or starve for seven days.',
      'Force the breath to stop until adrenaline spikes.',
    ],
    correctIndex: 1,
    correctExplanation:
      'AN 7.61 offers a famous seven-step clinical escalation for *thīna-middha*: cognitive shift → Dhamma reflection → vocal recitation → physical ear-pulling/rubbing → standing/cold water/gazing at open sky → *āloka-saññā* (daylight perception) → walking meditation → and finally, mindful lion-posture sleep without indulging laziness.',
    teachingTakeaway:
      'Early Buddhist praxis treats sleepiness pragmatically—first with physiological and attentional resets, and finally with wholesome, mindful rest.',
    distractorAnalysis: {
      0: {
        trapName: 'Immediate-Surrender Error',
        whyTempting: 'Sounds self-compassionate.',
        refutation: 'The Buddha prescribes seven active behavioral resets *before* permitting sleep.',
      },
      2: {
        trapName: 'Intoxicant / Mortification Violation',
        whyTempting: 'Extreme remedies.',
        refutation: 'Violates both the fifth precept and the Middle Way.',
      },
      3: {
        trapName: 'Breath-Torture Relapse',
        whyTempting: 'Echoes MN 36 pre-awakening errors.',
        refutation: 'Rejected by the Buddha after awakening.',
      },
    },
  },
  {
    id: 'ebp-q117',
    number: 117,
    tier: 'Advanced',
    subfield: 'samatha-vipassana-jhana',
    topic: 'Renunciation-Based vs. Sensual Joy',
    sourceAnchor: 'MN 137 (Saḷāyatanavibhaṅga Sutta)',
    stem: 'In MN 137 (Saḷāyatanavibhaṅga Sutta), how does the Buddha classify joy (somanassa), grief (domanassa), and equanimity (upekkhā) so practitioners do not reject wholesome emotions alongside unwholesome ones?',
    options: [
      'By declaring all joy and grief equally harmful, leaving only blank equanimity.',
      'By distinguishing six "home-life/sensual" (gehasita) joys, griefs, and equanimities from six "renunciation-based" (nekkhammasita) joys, griefs, and equanimities—teaching reliance on renunciation-based states to abandon sensual ones, and ultimately transcending even renunciation-based grief and equanimity.',
      'By permitting sensual joy for laypeople while reserving equanimity for monks.',
      'By redefining grief as impossible for any meditator.',
    ],
    correctIndex: 1,
    correctExplanation:
      'MN 137’s thirty-six positions (*chattiṃsa sattapadā*) teach subtle affective discernment: *nekkhammasita somanassa* (joy seeing impermanence of forms/sounds) overcomes *gehasita somanassa* (sensual thrill); even *nekkhammasita domanassa* (wholesome yearning for unattained liberation!) overcomes worldly frustration—before *nekkhammasita upekkhā* overcomes both, and non-clinging (*atammayatā*) transcends subtle equanimity-attachment too.',
    teachingTakeaway:
      'Buddhism is not anti-emotion: it systematically uses wholesome renunciation-joy and yearning to outgrow sensual craving.',
    distractorAnalysis: {
      0: {
        trapName: 'Stoic-Flatness Caricature',
        whyTempting: 'Assumes Buddhism hates all joy and sorrow.',
        refutation: 'MN 137 explicitly uses *nekkhammasita somanassa* and even *nekkhammasita domanassa* as strategic path-steps.',
      },
      2: {
        trapName: 'Status-Split Distortion',
        whyTempting: 'Splits lay vs. monastic unfairly.',
        refutation: 'Both laity and monastics use *nekkhammasita* insight to weaken *gehasita* craving.',
      },
      3: {
        trapName: 'Denial of Spiritual Longing',
        whyTempting: 'Assumes serious practitioners feel no grief.',
        refutation: 'MN 137 explicitly honors longing for liberation (*"When will I dwell in that sphere the noble ones dwell in?"*) as *nekkhammasita domanassa*.',
      },
    },
  },
  {
    id: 'ebp-q118',
    number: 118,
    tier: 'Intermediate',
    subfield: 'samatha-vipassana-jhana',
    topic: 'Five Corruptions of Gold',
    sourceAnchor: 'AN 5.23 (Upakkilesa Sutta); SN 46.33',
    stem: 'In AN 5.23, why does the Buddha compare the five hindrances to five metallic impurities (iron, copper, tin, lead, silver) mixed into raw gold ore?',
    options: [
      'Because goldsmiths represent greedy householders.',
      'Because just as impure gold is stiff, brittle, unworkable, and lacks radiance until smelted, a mind clouded by the five hindrances lacks suppleness, malleability, and brightness for direct knowledge and realization—whereas once refined, it turns effortlessly toward whatever higher wisdom is directed.',
      'Because only wealthy donors giving gold achieve jhāna.',
      'Because all five hindrances are permanent constituents of mind like metallic elements.',
    ],
    correctIndex: 1,
    correctExplanation:
      'AN 5.23 uses the gold-smelting metaphor (echoed in DN 2’s 4th-jhāna mind qualities: *mudu, kammaniya, pabhassara*) to explain *why* abandoning the five hindrances makes the mind ductile and luminous enough to be directed toward *abhiññā* and liberation (*āsavakkhaya*).',
    teachingTakeaway:
      'Mental hindrances are not evil sins—they are workable impurities obscuring the natural suppleness and brightness (*pabhassara*) of concentrated mind.',
    distractorAnalysis: {
      0: {
        trapName: 'Wealth-Morality Red Herring',
        whyTempting: 'Assumes gold is criticized.',
        refutation: 'Gold is a positive metaphor for the refined, malleable mind.',
      },
      2: {
        trapName: 'Patronage Distortion',
        whyTempting: 'Confuses metaphor with literal donation.',
        refutation: 'Purely psychological analogy.',
      },
      3: {
        trapName: 'Essentialized-Hindrance Fallacy',
        whyTempting: 'Takes impurities as permanent.',
        refutation: 'The very point of smelting is that impurities are adventitious and completely removable.',
      },
    },
  },
  {
    id: 'ebp-q119',
    number: 119,
    tier: 'Expert',
    subfield: 'samatha-vipassana-jhana',
    topic: 'Brahmavihāras Reaching Formless Spheres',
    sourceAnchor: 'SN 46.54 (Mettāsahagata Sutta)',
    stem: 'What remarkable integration of ethics, Awakening Factors, and high meditative attainments does SN 46.54 teach regarding the four Brahmavihāras?',
    options: [
      'Brahmavihāras block jhāna and must be dropped after Stream-Entry.',
      'Each Brahmavihāra—when cultivated together with the seven Awakening Factors—culminates at its peak in a distinct liberation: mettā in the beautiful (subhā), karuṇā in infinite space, muditā in infinite consciousness, and upekkhā in the sphere of nothingness.',
      'Brahmavihāras belong strictly to lay ethics and cannot generate samādhi.',
      'Only mettā reaches first jhāna, while karuṇā causes depression.',
    ],
    correctIndex: 1,
    correctExplanation:
      'SN 46.54 (*Haliddavasana / Mettāsahagata*) reveals a classic Nikāya synthesis: developing *mettā, karuṇā, muditā,* and *upekkhā* accompanied by the seven *bojjhaṅgas* reaches respectively *subha-vimokkha* (beautiful liberation), *ākāsānañcāyatana* (infinite space), *viññāṇañcāyatana* (infinite consciousness), and *ākiñcaññāyatana* (nothingness)—showing boundless compassion and deep absorption are continuous.',
    teachingTakeaway:
      'Far from being "just warm feelings," the *Brahmavihāras* scale all the way through *bojjhaṅga* and *arūpa* mastery.',
    distractorAnalysis: {
      0: {
        trapName: 'Ethics-vs.-Meditation Split',
        whyTempting: 'Assumes goodwill is merely a warm-up.',
        refutation: 'SN 46.54 couples the *Brahmavihāras* directly with the seven Awakening Factors.',
      },
      2: {
        trapName: 'Lay-Only Demotion',
        whyTempting: 'Popular modern view.',
        refutation: 'Monks in SN 46.54 ask specifically how Buddhists differ from non-Buddhist teachers in cultivating *Brahmavihāras*, and the Buddha answers via the seven *bojjhaṅgas*.',
      },
      3: {
        trapName: 'Near-Enemy Confusion',
        whyTempting: 'Confuses *karuṇā* with its near enemy (grief/pity).',
        refutation: 'True *karuṇā* with *bojjhaṅgas* expands serenely to infinite space, never into despair.',
      },
    },
  },
  {
    id: 'ebp-q120',
    number: 120,
    tier: 'Expert',
    subfield: 'samatha-vipassana-jhana',
    topic: 'Eight Liberations (Aṭṭha Vimokkhā)',
    sourceAnchor: 'DN 15 (Mahānidāna Sutta); AN 8.66',
    stem: 'In DN 15 (Mahānidāna Sutta) and AN 8.66, how do the Eight Liberations (aṭṭha vimokkhā) relate to ubhatobhāga-vimutta ("liberated in both ways") Arahantship?',
    options: [
      'They are eight monastic Vinaya vows taken at higher ordination.',
      'They comprise three form-related absorptive masteries (including beautiful liberation), the four formless spheres, and nirodha-samāpatti; mastering all eight in forward and reverse order alongside wisdom-exhaustion of taints defines the ubhatobhāga-vimutta Arahant.',
      'They are eight stages of rebirth in the sensual heavens.',
      'They are mandatory prerequisites without which no one can become a Sotāpanna or Arahant.',
    ],
    correctIndex: 1,
    correctExplanation:
      'DN 15 concludes with the eight *vimokkhas* (three *rūpa/subha* meditative masteries + four *arūpa* spheres + *saññāvedayitanirodha*), explicitly defining the *ubhatobhāga-vimutta* Arahant as one who enters and emerges from all eight at will AND has destroyed the *āsavas* with wisdom.',
    teachingTakeaway:
      'Mastery of the eight *vimokkhas* defines *dual* liberation (*ubhatobhāga*), while *paññā-vimutta* Arahants realize full *āsavakkhaya* without mastering the formless *vimokkhas*.',
    distractorAnalysis: {
      0: {
        trapName: 'Pātimokkha Pun',
        whyTempting: '*Pātimokkha* sounds similar to *vimokkha*.',
        refutation: '*Pātimokkha* is the monastic disciplinary code; the eight *vimokkhas* are deep meditative attainments.',
      },
      2: {
        trapName: 'Cosmological Realm Swap',
        whyTempting: 'Confuses meditative states with heavens.',
        refutation: 'These are contemplative attainments entered *here and now* (*samāpajjati ca vuṭṭhāti ca*).',
      },
      3: {
        trapName: 'Mandatory-Mastery Fallacy',
        whyTempting: 'Forgets *paññā-vimutta* Arahants (*SN 12.70*, *MN 70*).',
        refutation: 'MN 70 and SN 12.70 explicitly prove Arahantship does *not* require mastering the formless *vimokkhas*.',
      },
    },
  },
  {
    id: 'ebp-q121',
    number: 121,
    tier: 'Intermediate',
    subfield: 'samatha-vipassana-jhana',
    topic: 'Four Uses of Concentration in AN 4.41',
    sourceAnchor: 'AN 4.41 (Samādhi Sutta)',
    stem: 'In AN 4.41, the Buddha distinguishes four distinct developments of concentration (samādhi-bhāvanā) by their specific fruits. Which pairing correctly states all four?',
    options: [
      'Pleasant abiding here and now (4 jhānas); knowledge and vision (perception of light); mindfulness and clear comprehension (watching feeling, perception, thought arise/stay/fade); destruction of taints (contemplating rise and fall of the five aggregates)',
      'Wealth, fame, longevity, and royal power',
      'Four rūpa jhānas mapped respectively to each of the four castes',
      'Four formless spheres mapped respectively to the four Vedas',
    ],
    correctIndex: 0,
    correctExplanation:
      'AN 4.41 provides a brilliant functional taxonomy of *samādhi*: (1) 4 *jhānas* → pleasant abiding now (*diṭṭhadhammasukhavihāra*); (2) *āloka-saññā* (daylight perception) → knowledge and vision (*ñāṇadassana*); (3) watching *vedanā, saññā, vitakka* arise, persist, and vanish → *sati-sampajañña*; (4) watching rise and fall of the five *upādānakkhandhas* → destruction of taints (*āsavakkhaya*).',
    teachingTakeaway:
      'Concentration is not one monolithic trick—its *object and framing* determine whether it yields bliss, vision, mindfulness, or final liberation.',
    distractorAnalysis: {
      1: {
        trapName: 'Worldly-Reward Confusion',
        whyTempting: 'Appears in householder merit lists.',
        refutation: 'AN 4.41 maps purely contemplative fruits of *samādhi*.',
      },
      2: {
        trapName: 'Caste-Mapping Fabrication',
        whyTempting: 'Completely uncanonical.',
        refutation: 'Buddhism never links jhānas to caste.',
      },
      3: {
        trapName: 'Vedic-Synchronization Myth',
        whyTempting: 'Arbitrary fourfold pairing.',
        refutation: 'The four Vedas are never linked to *samādhi* fruits.',
      },
    },
  },
  {
    id: 'ebp-q122',
    number: 122,
    tier: 'Advanced',
    subfield: 'samatha-vipassana-jhana',
    topic: 'Vitakka-Vicāra Subtle Distinction',
    sourceAnchor: 'MN 43 (Mahāvedalla); MN 111; Visuddhimagga IV',
    stem: 'Within first jhāna, how do classical Nikāya and commentarial psychology differentiate vitakka from vicāra (distinct from ordinary distracted thinking)?',
    options: [
      'Vitakka is spoken speech aloud; vicāra is silent lip movement.',
      'Vitakka is initial application—lifting and placing attention onto the meditation object (like a bee flying toward a flower or striking a bell); vicāra is sustained exploration/rubbing of attention upon the object (like the bee circling the flower or the bell’s lingering resonance).',
      'Vitakka is unwholesome craving; vicāra is wisdom.',
      'Vitakka occurs only in fourth jhāna; vicāra occurs in third jhāna.',
    ],
    correctIndex: 1,
    correctExplanation:
      'While ordinary *kāma-vitakka* is restless discursive daydreaming, jhānic *vitakka* and *vicāra* are refined attentional placement and sustained inspection on the meditation sign—both subsiding peacefully upon entering second jhāna.',
    teachingTakeaway:
      'The bell-strike (*vitakka*) and lingering hum (*vicāra*) simile clarifies why *vitakka-vicāra* can coexist with deep first-jhāna absorption rather than equaling chatty distraction.',
    distractorAnalysis: {
      0: {
        trapName: 'Literal-Speech Confusion',
        whyTempting: 'Because MN 44 calls *vitakka-vicāra* "verbal formation" (*vacīsaṅkhāra*).',
        refutation: 'Speech itself ceases in first jhāna (*SN 36.11*); *vitakka-vicāra* are the *internal* mental precursors of speech that still persist in 1st jhāna.',
      },
      2: {
        trapName: 'Semantic-Negative Overgeneralization',
        whyTempting: 'Elsewhere *vitakka* refers to sensual thoughts (*MN 19*).',
        refutation: 'Context determines valence: *nekkhamma-vitakka* / jhānic *vitakka* is wholesome.',
      },
      3: {
        trapName: 'Jhāna-Order Inversion',
        whyTempting: 'Reversed placement.',
        refutation: 'Both *vitakka* and *vicāra* belong to 1st jhāna and cease moving into 2nd jhāna.',
      },
    },
  },
  {
    id: 'ebp-q123',
    number: 123,
    tier: 'Intermediate',
    subfield: 'samatha-vipassana-jhana',
    topic: 'Gradual Abandoning of Formations in Fourth Jhāna',
    sourceAnchor: 'DN 2; MN 111; AN 5.28',
    stem: 'What dual emotional relinquishment immediately precedes entering the fourth rūpa jhāna?',
    options: [
      'Abandoning both bodily pleasure (sukha) and bodily pain (dukkha), along with the prior disappearance of mental elation (somanassa) and mental dejection (domanassa)',
      'Abandoning mindfulness and equanimity simultaneously',
      'Abandoning physical posture and lying down flat',
      'Abandoning all knowledge of the Four Noble Truths',
    ],
    correctIndex: 0,
    correctExplanation:
      'The stock fourth-jhāna formula explicitly specifies: *sukhassa ca pahānā dukkhassa ca pahānā, pubb’ eva somanassadomanassānaṃ atthaṅgamā*—leaving behind both pleasure and pain, with earlier subsidence of elation and grief, entering *adukkhamasukhaṃ upekkhāsatipārisuddhiṃ* (neither-painful-nor-pleasant, pure equanimity and mindfulness).',
    teachingTakeaway:
      'Fourth jhāna drops hedonic polarity (*sukha/dukkha*) so awareness achieves crystal-clear neutral balance without dullness.',
    distractorAnalysis: {
      1: {
        trapName: 'Factor Inversion',
        whyTempting: 'Forgets *upekkhā* and *sati* are *purified* there.',
        refutation: 'The formula explicitly reads *upekkhāsatipārisuddhiṃ*—purity of equanimity and mindfulness.',
      },
      2: {
        trapName: 'Postural Misconception',
        whyTempting: 'Confuses relaxation with sleep.',
        refutation: 'Fourth jhāna is entered cleanly in seated or upright meditative poise (*pallankaṃ ābhujitvā*).',
      },
      3: {
        trapName: 'Anti-Wisdom Error',
        whyTempting: 'Separates samādhi from truth.',
        refutation: 'In DN 2, fourth jhāna is the exact clear platform from which the Four Noble Truths are penetrated.',
      },
    },
  },
  {
    id: 'ebp-q124',
    number: 124,
    tier: 'Basic',
    subfield: 'samatha-vipassana-jhana',
    topic: 'Pre-Conditions for First Jhāna',
    sourceAnchor: 'DN 2 (Sāmaññaphala); MN 27',
    stem: 'What five psychological obstacles (illustrated as debt, illness, prison, slavery, and a dangerous desert in DN 2) must temporarily subside before the first rūpa jhāna arises?',
    options: [
      'The five aggregates of clinging',
      'The five hindrances (pañca nīvaraṇāni): sensual desire, ill-will, sloth-and-torpor, restlessness-and-remorse, and skeptical doubt',
      'The five lay precepts',
      'The five physical sense organs',
    ],
    correctIndex: 1,
    correctExplanation:
      'DN 2 compares the five *nīvaraṇas* to crushing debt (*kāmacchanda*), debilitating disease (*vyāpāda*), imprisonment (*thīna-middha*), slavery (*uddhacca-kukkucca*), and a perilous bandit-filled desert (*vicikicchā*); seeing them abandoned inside oneself sparks gladness, rapture, tranquility, happiness, and immediate entry into the first jhāna.',
    teachingTakeaway:
      'Notice the positive bridge: seeing the five hindrances gone generates *pāmojja* and *pīti*, launching the first jhāna organically.',
    distractorAnalysis: {
      0: {
        trapName: 'Khandha-Elimination Error',
        whyTempting: 'Knows "five" is famous.',
        refutation: 'The five aggregates persist throughout life and throughout all four jhānas.',
      },
      2: {
        trapName: 'Precept-Abandonment Absurdity',
        whyTempting: 'Pure word-association on "five."',
        refutation: 'The five precepts are *kept* as the ethical foundation supporting jhāna, never abandoned.',
      },
      3: {
        trapName: 'Sensory-Annihilation Myth',
        whyTempting: 'Assumes sense organs shut off.',
        refutation: 'Sense faculties remain intact; it is *kāmacchanda* (sensual craving) and the other hindrances that subside.',
      },
    },
  },
  {
    id: 'ebp-q125',
    number: 125,
    tier: 'Expert',
    subfield: 'samatha-vipassana-jhana',
    topic: 'Mental Freedom via Signless & Immeasurable',
    sourceAnchor: 'MN 43 (Mahāvedalla Sutta)',
    stem: 'In MN 43, when Mahākoṭṭhita asks whether the "immeasurable liberation of mind" (appamāṇā cetovimutti), "liberation of mind through nothingness," "emptiness liberation," and "signless liberation" differ only in name or also in meaning, what is Sāriputta’s dual answer?',
    options: [
      'They differ completely in both name and ultimate liberation; only emptiness liberates.',
      'In one respect they differ in meaning (corresponding to distinct meditative approaches: brahmavihāras, nothingness, reflecting "this is empty of self," and non-attention to signs); in another respect—as "unshakeable liberation of mind" (akuppā cetovimutti) emptied of greed, hatred, and delusion—they are one in meaning, differing only in name.',
      'They differ solely in Pāli dialect with zero experiential variation.',
      'All four refer exclusively to temporary worldly trances without liberation.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Sāriputta gives a masterful two-perspective answer in MN 43: *meditatively/methodologically* (*atthanānā*), they have distinct meanings (*appamāṇā* = boundless *brahmavihāras*, *ākiñcaññā* = nothingness, *suññatā* = seeing empty of self/belonging to self, *animittā* = non-attention to all signs); yet *soteriologically* as unshakeable release (*akuppā cetovimutti*), greed, hatred, and delusion are the true "measurer," "something," "mark-maker"—so their eradication makes all four converge on the same supreme liberation.',
    teachingTakeaway:
      'MN 43 explains how multiple valid contemplative idioms converge on one unshakeable liberation (*akuppā cetovimutti*) once greed, hatred, and delusion end.',
    distractorAnalysis: {
      0: {
        trapName: 'One-Sided Exclusivism',
        whyTempting: 'Tries to privilege *suññatā* over the other three.',
        refutation: 'Sāriputta explicitly affirms both the distinct method-meanings AND their shared culmination in *akuppā cetovimutti*.',
      },
      2: {
        trapName: 'Flat Synonym Reduction',
        whyTempting: 'Misses the first half of Sāriputta’s answer.',
        refutation: 'Sāriputta explicitly states *atth’ āvuso pariyāyo yena... nānātthā c’ eva nānābyañjanā ca* ("there is a sense in which they differ in meaning too").',
      },
      3: {
        trapName: 'Mundane-Only Demotion',
        whyTempting: 'Forgets *akuppā cetovimutti*.',
        refutation: 'Sāriputta explicitly identifies their peak with the unshakeable release of an Arahant.',
      },
    },
  },
  {
    id: 'ebp-q126',
    number: 126,
    tier: 'Intermediate',
    subfield: 'kamma-cetana',
    topic: 'Sixfold Nibbedhika Analysis of Kamma',
    sourceAnchor: 'AN 6.63 (Nibbedhika Sutta)',
    stem: 'In AN 6.63 (Nibbedhika Sutta), after defining kamma as cetanā, what does the Buddha identify as the "origin/source" (nidāna-sambhava) from which kamma comes into play?',
    options: [
      'A permanent individual soul (jīva)',
      'Contact (phassa)',
      'Blind material chance (adhiccasamuppanna)',
      'Ancestral ritual debt from Vedic hymns',
    ],
    correctIndex: 1,
    correctExplanation:
      'Across all six categories in AN 6.63 (sensuality, feelings, perceptions, taints, *kamma*, suffering), the Buddha names *phassa* (sensory/mental contact) as their *nidāna-sambhava*—because without contact between faculty, object, and consciousness, no intentional reaction (*cetanā*) can arise.',
    teachingTakeaway:
      'Ground *kamma* inside *phassa* conditionality: we are not driven by a metaphysical soul-ledger, but by how *cetanā* responds at the moment of contact.',
    distractorAnalysis: {
      0: {
        trapName: 'Soul-Substrate Projection',
        whyTempting: 'Assumes karma needs an eternal *jīva* to carry it.',
        refutation: 'AN 6.63 explains *kamma* strictly within dependent contact-psychology (*phassa → cetanā*).',
      },
      2: {
        trapName: 'Chance / Acausality Error',
        whyTempting: 'Rejects determinism wrongly.',
        refutation: 'Conditioned by *phassa* is lawful causation, not randomness.',
      },
      3: {
        trapName: 'Vedic Ṛṇa Intrusion',
        whyTempting: 'Classical Brahmanical three-debts theory.',
        refutation: 'Absent from AN 6.63’s causal phenomenology.',
      },
    },
  },
  {
    id: 'ebp-q127',
    number: 127,
    tier: 'Basic',
    subfield: 'kamma-cetana',
    topic: 'Burnt Palm-Tree Metaphor for Roots',
    sourceAnchor: 'AN 3.34 (Nidāna Sutta)',
    stem: 'In AN 3.34 (Nidāna Sutta), why does the Buddha compare actions done out of non-greed (alobha), non-hatred (adosa), and non-delusion (amoha) to seeds of greed, hatred, and delusion uprooted like a palm tree severed at the crown?',
    options: [
      'Because wholesome actions never produce any happiness in this life or the next',
      'Because when greed, hatred, and delusion are abandoned and eradicated at the root—like a palm tree made baseless—unwholesome kamma cannot sprout into future becoming',
      'Because agricultural farming destroys good kamma',
      'Because once enlightened, even compassionate deeds cease completely',
    ],
    correctIndex: 1,
    correctExplanation:
      'AN 3.34 contrasts two trios of *kamma* sources: *lobha, dosa, moha* act like intact seeds planted in moist soil that inevitably sprout future painful fruit, whereas actions free of *lobha, dosa, moha* abandon those three roots like a palm tree pulled up at the crown (*tālāvatthukata*) incapable of future *saṃsāric* sprouting.',
    teachingTakeaway:
      'Wholesome roots (*alobha, adosa, amoha*) dismantle the fuel of future bondage rather than breeding new craving.',
    distractorAnalysis: {
      0: {
        trapName: 'Anti-Result Distortion',
        whyTempting: 'Misreads "no future becoming" as "no present peace."',
        refutation: 'AN 3.34 links *alobha, adosa, amoha* with ending *dukkha* itself.',
      },
      2: {
        trapName: 'Literal Botany Misreading',
        whyTempting: 'Takes palm tree literally.',
        refutation: 'The *tālāvatthukata* simile is a standard Nikāya metaphor for irreversible eradication of defilements.',
      },
      3: {
        trapName: 'Inaction Collapse',
        whyTempting: 'Assumes ending *saṃsāric* kamma ends compassionate action.',
        refutation: 'An Arahant’s deeds (*kriyā*) flow endlessly from *alobha, adosa, amoha* without generating *upādāna* rebirth fuel.',
      },
    },
  },
  {
    id: 'ebp-q128',
    number: 128,
    tier: 'Intermediate',
    subfield: 'kamma-cetana',
    topic: 'Three Sectarian Theses Refuted in AN 3.61',
    sourceAnchor: 'AN 3.61 (Titthāyatana Sutta)',
    stem: 'Why does the Buddha reject all three rival doctrines in AN 3.61—total past-kamma determinism (pubbekatahetu), total divine-creator determinism (issaranimmānahetu), and pure non-causality (ahetu-appaccaya)?',
    options: [
      'Because each denies empirical logic (takka) while agreeing on ethics',
      'Because if everything a person experiences is wholly fixed by past kamma, God’s will, or blind chance, there is no desire or effort (chanda/vāyāma) regarding what ought to be done or avoided—destroying moral agency and making ethical training impossible',
      'Because the Buddha secretly believed in a combination of divine creation and chance',
      'Because none of the three doctrines believed in heaven',
    ],
    correctIndex: 1,
    correctExplanation:
      'In AN 3.61, the Buddha delivers a crisp transcendental-practical refutation of all three deterministic/acausal dogmas: *yathābhūtaṃ*—if every present feeling and act were predetermined by past deeds, a creator God, or uncaused randomness, then moral desire and effort (*chanda, vāyāma*) to do good and avoid evil would lose all causal leverage (*karīyaṃ/akarīyaṃ*), leaving practitioners unguarded and undisciplined.',
    teachingTakeaway:
      'Early Buddhism defends open conditional agency (*idappaccayatā*) equally against past-karma fatalism, theological predestination, and pure randomness.',
    distractorAnalysis: {
      0: {
        trapName: 'Pure-Logic Objection',
        whyTempting: 'Sounds philosophical.',
        refutation: 'The Buddha’s objection is explicitly *ethical-soteriological*: all three destroy present moral effort (*vāyāma*).',
      },
      2: {
        trapName: 'Syncretic Compromise Myth',
        whyTempting: 'Guesses a blend.',
        refutation: 'The Buddha rejects *issaranimmāna* and *ahetuvāda* outright, and restricts *kamma* to one strand among many.',
      },
      3: {
        trapName: 'Heaven-Belief Red Herring',
        whyTempting: 'Unrelated.',
        refutation: 'Both past-karma determinists and theists strongly affirmed heavens; that is not the issue.',
      },
    },
  },
  {
    id: 'ebp-q129',
    number: 129,
    tier: 'Expert',
    subfield: 'kamma-cetana',
    topic: 'Empirical Refutation of Pain-Burning Karma',
    sourceAnchor: 'MN 101 (Devadaha Sutta)',
    stem: 'In the Devadaha Sutta (MN 101), how does the Buddha empirically test and dismantle the Jain (Nigaṇṭha) thesis that self-inflicted ascetic pain burns off past unwholesome kamma?',
    options: [
      'By praising self-torture when performed for thirty years continuously',
      'By asking whether Nigaṇṭhas actually know five verifiable facts (that they existed before, did specific evil deeds, how much pain remains, etc.) and exposing a painful contradiction: when they strive violently they suffer intensely, and when they stop striving they do not—meaning present self-inflicted striving itself causes their pain',
      'By arguing that past kamma never produces any painful consequences anywhere',
      'By recommending painless luxury instead of mental effort',
    ],
    correctIndex: 1,
    correctExplanation:
      'MN 101 shows the Buddha using empirical falsification (*sandiṭṭhika*): first exposing five unverifiable epistemological assumptions (*pubbe ahosiṃ... evaṃ kammaṃ akāsiṃ*), then applying a Mill’s-method test—when Jains torture themselves, intense pain arises; when they relax, pain ceases—proving present *opakkamika* self-striving, not ancient karma exhaustion, generates their agony, whereas abandoning craving ends dukkha visibly.',
    teachingTakeaway:
      'MN 101 combines sharp epistemology with empirical variation testing to refute painful karma-burning penance.',
    distractorAnalysis: {
      0: {
        trapName: 'Ascetic-Approval Flip',
        whyTempting: 'Assumes Buddhism endorses *tapas*.',
        refutation: 'The Buddha calls painful *tapas* "self-affliction" (*attakilamatha*) and utterly fruitless (*saphalaṃ* only when effort is skillful and joyful).',
      },
      2: {
        trapName: 'No-Vipāka Denial',
        whyTempting: 'Overcorrects against Jainism.',
        refutation: 'In the second half of MN 101, the Buddha affirms real kammic results while showing mental detachment (*nānupabbajati* / non-reliving craving) ends suffering.',
      },
      3: {
        trapName: 'Hedonism Misreading',
        whyTempting: 'Misreads rejecting pain-penance as endorsing indulgence.',
        refutation: 'MN 101 emphasizes *effort* (*upakkama padhāna*) that is *fruitful*—cultivating jhāna and non-craving rather than physical torture.',
      },
    },
  },
  {
    id: 'ebp-q130',
    number: 130,
    tier: 'Advanced',
    subfield: 'kamma-cetana',
    topic: 'Refuting Rigid Hell-Determinism for Any Killer',
    sourceAnchor: 'SN 42.8 (Saṅkhadhamana Sutta)',
    stem: 'When the headman Asibandhakaputta reports the Jain claim that "anyone who takes life, steals, or lies goes inevitably to hell," what fatal flaw does the Buddha point out in SN 42.8?',
    options: [
      'That killing is harmless if one chants afterwards',
      'That a killer does not spend every waking hour killing—there are moments of non-killing and even subsequent remorse, repentance, ethical reform, and boundless mettā; if one bad deed mechanically sealed hell forever, no transformation or liberation would ever be possible',
      'That hell realms do not exist in early Buddhist cosmology',
      'That only intentions matter, so physical murder carries zero kammic weight',
    ],
    correctIndex: 1,
    correctExplanation:
      'In SN 42.8, the Buddha exposes the incoherence of rigid single-act fatalism: even a murderer kills occasionally, not 24 hours a day, and can afterward reflect, see the danger, abandon killing, and cultivate *mettā, karuṇā, muditā, upekkhā*—like a conch-blower filling all four directions with sound so limited bad kamma (*pamāṇakataṃ kammaṃ*) no longer dominates.',
    teachingTakeaway:
      'Moral accountability is real, yet redemption and transformation remain open through present *cetanā* and boundless goodwill.',
    distractorAnalysis: {
      0: {
        trapName: 'Cheap-Absolution Distortion',
        whyTempting: 'Assumes rituals cancel murder.',
        refutation: 'The Buddha demands genuine remorse, *sīla* restraint, and deep *brahmavihāra* transformation.',
      },
      2: {
        trapName: 'Modernist Denial of Niraya',
        whyTempting: 'Treats *niraya* as non-canonical.',
        refutation: 'SN 42.8 explicitly warns of *apāya/niraya* for unrepented harm while rejecting *deterministic* inescapability.',
      },
      3: {
        trapName: 'Cetanā-Divorced-from-Act Fallacy',
        whyTempting: 'Misreads AN 6.63.',
        refutation: 'Physical murder *expresses* murderous *cetanā* and carries grave kammic weight.',
      },
    },
  },
  {
    id: 'ebp-q131',
    number: 131,
    tier: 'Intermediate',
    subfield: 'kamma-cetana',
    topic: 'Aṅgulimāla and Residual Ripening',
    sourceAnchor: 'MN 86 (Aṅgulimāla Sutta)',
    stem: 'After the former serial killer Aṅgulimāla attains Arahantship in MN 86 and is pelted with stones and sticks on alms round, how does the Buddha interpret Aṅgulimāla’s bleeding injuries?',
    options: [
      'As proof that Aṅgulimāla had secretly faked his Arahantship',
      'As the present-life ripening (diṭṭhe va dhamme) of residual kamma whose vastly heavier hell-fruits were attenuated by his complete character transformation and Arahantship',
      'As an unjust accident wholly unrelated to his past actions',
      'As permanent disqualification from entering parinibbāna',
    ],
    correctIndex: 1,
    correctExplanation:
      'When Aṅgulimāla returns bleeding, the Buddha tells him: "Endure it, brahmin! You are experiencing *right here and now* the ripening of kamma for which you would otherwise have boiled in hell for many hundreds of thousands of years"—perfectly exemplifying *AN 3.99*’s Ganges-dilution principle in action.',
    teachingTakeaway:
      'Awakening ends *future* rebirth-kamma, yet *past* kamma can still touch the remaining physical body (*sa-upādisesa*) in radically attenuated degree.',
    distractorAnalysis: {
      0: {
        trapName: 'Physical-Immunity Expectation',
        whyTempting: 'Assumes true Arahants can never be injured.',
        refutation: 'Even Mahāmoggallāna and the Buddha suffered bodily pain/injury; Arahantship ends mental suffering, not physical vulnerability.',
      },
      2: {
        trapName: 'Pure-Chance Overcorrection',
        whyTempting: 'Swings too far from SN 36.21.',
        refutation: 'While *SN 36.21* warns not *all* pain is kammic, MN 86 explicitly identifies Aṅgulimāla’s stoning as attenuated *kammavipāka*.',
      },
      3: {
        trapName: 'Irredeemable-Sinner Myth',
        whyTempting: 'Assumes murderers cannot awaken.',
        refutation: 'MN 86 celebrates Aṅgulimāla precisely as an Arahant whose final birth is confirmed.',
      },
    },
  },
  {
    id: 'ebp-q132',
    number: 132,
    tier: 'Basic',
    subfield: 'kamma-cetana',
    topic: 'Ownership of Kamma',
    sourceAnchor: 'MN 135 (Cūḷakammavibhaṅga Sutta); AN 5.57',
    stem: 'What famous fivefold refrain summarizes personal moral responsibility in MN 135 and AN 5.57 ("Five Subjects for Frequent Reflection")?',
    options: [
      '"Beings are helpless puppets of planets, ancestors, gods, chance, and kings."',
      '"Beings are owners of their kamma, heirs of kamma, born of kamma, related to kamma, and have kamma as their refuge; whatever kamma they do—good or evil—of that they will be the heir."',
      '"Beings inherit their caste and wealth strictly from their father’s bloodline."',
      '"Once forgiven by a priest, beings own neither good nor bad kamma."',
    ],
    correctIndex: 1,
    correctExplanation:
      'MN 135 and AN 5.57 repeat identically: *kammassakā māṇava sattā kammadāyādā kammayonī kammabandhū kammapaṭisaraṇā; yaṃ kammaṃ karonti kalyāṇaṃ vā pāpakaṃ vā tassa dāyādā bhavanti*—grounding moral accountability in voluntary conduct rather than birth or ritual.',
    teachingTakeaway:
      'Ownership of *kamma* (*kammassakatā*) empowers ethical agency: my choices—not birth or stars—shape my character.',
    distractorAnalysis: {
      0: {
        trapName: 'Determinism Inversion',
        whyTempting: 'Opposite of Buddhist agency.',
        refutation: 'Explicitly refuted in *AN 3.61*.',
      },
      2: {
        trapName: 'Brahmanical Lineage Claim',
        whyTempting: 'Subha’s caste question prompts MN 135.',
        refutation: 'The Buddha answers Subha’s caste inquiry by substituting *kamma* ownership for birth-rank.',
      },
      3: {
        trapName: 'Vicarious Absolution Error',
        whyTempting: 'Theistic grace model.',
        refutation: 'In early Buddhism, no priest can transfer or erase another’s intentional moral imprint.',
      },
    },
  },
  {
    id: 'ebp-q133',
    number: 133,
    tier: 'Intermediate',
    subfield: 'kamma-cetana',
    topic: 'Soldier’s Cetanā at Death',
    sourceAnchor: 'SN 42.3 (Yodhājīva Sutta)',
    stem: 'In SN 42.3, when a professional soldier asks whether warriors dying heroically in battle go straight to heaven as traditional teachers claim, why does the Buddha firmly deny it?',
    options: [
      'Because soldiers belong to the khattiya caste rather than the brāhmaṇa caste',
      'Because a soldier fighting in battle already holds a corrupted intention—"Let these beings be slain, slaughtered, annihilated!"—and dying with that hostile cetanā and wrong view leads to hell or animal rebirth',
      'Because carrying iron weapons violates Vedic ritual purity rules',
      'Because dying violently prevents any rebirth whatsoever',
    ],
    correctIndex: 1,
    correctExplanation:
      'After trying gently three times to refuse the question, the Buddha answers truthfully in SN 42.3: at the moment of combat, the soldier’s mind is already degraded by killing-intent (*ime sattā haññantu vā vajjhantu vā*) paired with the false view that slaughter earns heaven—so his *cetanā* propels a miserable rebirth.',
    teachingTakeaway:
      'SN 42.3 is one of the sharpest early Buddhist critiques of "holy war / warrior-heaven" ideology, grounded strictly in *cetanā* psychology.',
    distractorAnalysis: {
      0: {
        trapName: 'Caste-Exclusion Fallacy',
        whyTempting: 'Unrelated to *cetanā*.',
        refutation: 'Many *khattiyas* awakened; the issue is strictly violent killing *cetanā*.',
      },
      2: {
        trapName: 'Ritual-Pollution Confusion',
        whyTempting: 'External taboo logic.',
        refutation: 'The Buddha explicitly locates the cause in *cittaṃ gahitaṃ dukkaṭaṃ duppaṇihitaṃ* (corrupted mental intention) plus *micchā-diṭṭhi*.',
      },
      3: {
        trapName: 'Annihilationist Misconception',
        whyTempting: 'Assumes violent death stops continuity.',
        refutation: 'SN 42.3 specifies rebirth in *niraya* or *tiracchānayoni* (animal realm).',
      },
    },
  },
  {
    id: 'ebp-q134',
    number: 134,
    tier: 'Intermediate',
    subfield: 'kamma-cetana',
    topic: 'Entertainer’s Collective Kammic Effect',
    sourceAnchor: 'SN 42.2 (Tālapuṭa Sutta)',
    stem: 'Why does the Buddha warn the actor-guild leader Tālapuṭa in SN 42.2 that performers who delight theater audiences with intoxicating fictions face an unwholesome kammic trajectory?',
    options: [
      'Because all music and rhythm are inherently sinful in every context',
      'Because entertainers themselves are not free of lust, hatred, and delusion, and intentionally stimulate even stronger lust, hatred, and delusion in intoxicated spectators—compounding shared delusion',
      'Because theater actors charged money instead of living on alms',
      'Because dramas were performed in Prakrit instead of Sanskrit',
    ],
    correctIndex: 1,
    correctExplanation:
      'In SN 42.2, Tālapuṭa cites guild tradition that actors making crowds laugh enter the "Laughing Devas." The Buddha responds that spectators already bound by *rāga, dosa, moha* have those very passions *intensified* (*bhiyyosomattāya rāgāya/dosāya/mohāya*) by inflammatory performances—making the entertainer’s *cetanā* and wrong view unwholesome.',
    teachingTakeaway:
      'SN 42.2 applies *cetanā* ethics to cultural media: intentionally inflaming others’ greed, rage, and delusion is karmically weighty.',
    distractorAnalysis: {
      0: {
        trapName: 'Blanket Aesthetic Condemnation',
        whyTempting: 'Sounds puritanical.',
        refutation: 'The critique hinges specifically on *intensifying rāga, dosa, moha* in audiences while holding wrong view—not on artistry itself (cf. Tālapuṭa’s later poetic *Theragāthā* awakening!).',
      },
      2: {
        trapName: 'Commercial-Fee Error',
        whyTempting: 'Assumes charging money is wrong.',
        refutation: 'Lay earnings are affirmed in *DN 31* and *AN 8.54*; the issue here is psychological poisoning.',
      },
      3: {
        trapName: 'Linguistic Snobbery',
        whyTempting: 'Anachronistic.',
        refutation: 'Early Buddhism actively used local Prakrits rather than Sanskrit.',
      },
    },
  },
  {
    id: 'ebp-q135',
    number: 135,
    tier: 'Advanced',
    subfield: 'kamma-cetana',
    topic: 'Immeasurable Goodwill vs. Limited Kamma',
    sourceAnchor: 'AN 10.219 (Karajakāya Sutta)',
    stem: 'In AN 10.219 (Karajakāya Sutta), when the Buddha says one cannot know whether every past-life misdeed was burned away before awakening, how does boundless loving-kindness (mettā-cetovimutti) resolve the problem?',
    options: [
      'By magically erasing past events from cosmic history',
      'Whatever limited kamma (pamāṇakataṃ kammaṃ) was done previously cannot remain or linger in a mind saturated with immeasurable, all-pervading goodwill, compassion, empathetic joy, and equanimity—just as a small measure of salt cannot spoil a deep river',
      'By transferring one’s bad kamma onto ignorant bystanders',
      'By performing 108 animal sacrifices in atonement',
    ],
    correctIndex: 1,
    correctExplanation:
      'AN 10.219 pairs directly with AN 3.99: rather than trying to audit an unknowable ledger of past-life deeds, cultivating boundless *brahmavihāra-cetovimutti* renders limited past kamma (*pamāṇakataṃ kammaṃ*) powerless to dominate consciousness (*na taṃ tatrāvasissati*), while realizing *anāgāmī* or *arahant* status.',
    teachingTakeaway:
      'Boundless *mettā* is both a social virtue and a karmic solvent (*AN 10.219* + *AN 3.99*).',
    distractorAnalysis: {
      0: {
        trapName: 'Time-Reversal Magic',
        whyTempting: 'Misreads "cannot remain."',
        refutation: 'Past actions aren’t erased magically; their *capacity to ripen catastrophically* is overwhelmed by boundless cultivation.',
      },
      2: {
        trapName: 'Scapegoat Transfer Myth',
        whyTempting: 'Non-Buddhist ritual idea.',
        refutation: 'Violates *kammassakatā* (*MN 135*): no one transfers guilt onto innocent bystanders.',
      },
      3: {
        trapName: 'Sacrificial Atonement Regression',
        whyTempting: 'Vedic rite.',
        refutation: 'Condemned throughout the Nikāyas (*DN 5*).',
      },
    },
  },
  {
    id: 'ebp-q136',
    number: 136,
    tier: 'Intermediate',
    subfield: 'kamma-cetana',
    topic: 'Mental Doors in Ten Unwholesome Courses',
    sourceAnchor: 'MN 41 (Sāleyyaka Sutta); AN 10.176',
    stem: 'In the Nikāya list of ten unwholesome courses of action (akusala-kammapatha), which three belong specifically to the mental door (mano-kamma), proving inner attitudes themselves constitute kamma?',
    options: [
      'Killing, stealing, and sexual misconduct',
      'Covetousness (abhijjhā), ill-will (vyāpāda), and wrong view (micchā-diṭṭhi)',
      'Lying, divisive speech, and harsh speech',
      'Sleepiness, hunger, and physical cold',
    ],
    correctIndex: 1,
    correctExplanation:
      'MN 41 and AN 10.176 systematically divide the ten *akusala-kammapathas* into three bodily (killing, stealing, sexual misconduct), four verbal (lying, divisive, harsh, idle speech), and three mental: *abhijjhā* (coveting another’s property), *vyāpāda* (wishing harm/destruction on beings), and *micchā-diṭṭhi* (denying moral causality/rebirth/awakening).',
    teachingTakeaway:
      'Even before a finger moves or a word is spoken, settled covetousness, malice, and nihilistic denial are already active mental *kamma*.',
    distractorAnalysis: {
      0: {
        trapName: 'Bodily-Door Swap',
        whyTempting: 'Part of the same 10-list.',
        refutation: 'Those three are *kāya-kamma*, not *mano-kamma*.',
      },
      2: {
        trapName: 'Verbal-Door Swap',
        whyTempting: 'Part of the same 10-list.',
        refutation: 'Those three (plus *samphappalāpa*) are *vacī-kamma*.',
      },
      3: {
        trapName: 'Physiological-State Confusion',
        whyTempting: 'Unrelated bodily conditions.',
        refutation: 'Biological states like hunger or cold are morally neutral *vipāka/utu*, never *akusala-kammapatha*.',
      },
    },
  },
  {
    id: 'ebp-q137',
    number: 137,
    tier: 'Basic',
    subfield: 'kamma-cetana',
    topic: 'Deliberate Lying vs. Ethics',
    sourceAnchor: 'MN 61 (Ambalaṭṭhika-rāhulovāda Sutta)',
    stem: 'How does the Buddha use the overturned, empty water-pot simile at the start of MN 61 before teaching Rāhula moral reflection?',
    options: [
      'To demonstrate that water offerings must be poured slowly for ancestors',
      'To warn that anyone who feels no shame in telling a deliberate lie (sampajānamusāvāda) has emptied and overturned their contemplative integrity, leaving nothing wholesome intact',
      'To teach novices how to wash alms bowls properly',
      'To illustrate the impermanence of physical clay vessels',
    ],
    correctIndex: 1,
    correctExplanation:
      'The Buddha leaves a drop of water in a basin, tips it out, turns it upside down, and tells seven-year-old Rāhula: "Just so, empty, discarded, and overturned is the recluseship (*sāmañña*) of anyone who has no shame in telling a deliberate lie—even as a joke."',
    teachingTakeaway:
      'Truthfulness (*sacca*) is the structural container of all ethics and self-reflection: self-deception breaks the mirror before reflection can even begin.',
    distractorAnalysis: {
      0: {
        trapName: 'Ancestral-Libation Projection',
        whyTempting: 'Water pouring (*dakkhinodaka*) exists in *petavatthu* contexts.',
        refutation: 'MN 61’s bowl is purely a pedagogical prop condemning deliberate lying.',
      },
      2: {
        trapName: 'Monastic-Etiquette Literalism',
        whyTempting: 'Rāhula had just brought foot-washing water.',
        refutation: 'The foot-washing pot becomes a direct moral parable for lying.',
      },
      3: {
        trapName: 'Generic-Anicca Guess',
        whyTempting: 'Broken-pot imagery often illustrates impermanence.',
        refutation: 'Here the pot is whole and overturned to illustrate *emptiness of integrity* caused by *sampajānamusāvāda*.',
      },
    },
  },
  {
    id: 'ebp-q138',
    number: 138,
    tier: 'Advanced',
    subfield: 'kamma-cetana',
    topic: 'Five Grave Weighty Kammas',
    sourceAnchor: 'AN 5.129 (Ānantarika Sutta); Vinaya Cullavagga VII',
    stem: 'Which five actions are classified in early Buddhism as ānantariya-kamma—gravest offenses bearing immediate next-life karmic result that cannot be bypassed in this lifetime?',
    options: [
      'Eating meat, missing uposatha, speaking harshly, oversleeping, and touching money',
      'Matricide, parricide, killing an Arahant, maliciously drawing a Tathāgata’s blood, and intentionally causing schism in the Saṅgha (saṅghabheda)',
      'Skepticism, anger, pride, restlessness, and laziness',
      'Breaking any five minor Pātimokkha rules simultaneously',
    ],
    correctIndex: 1,
    correctExplanation:
      'AN 5.129 lists the five *ānantariya* (or *āpāyika nerayika*) acts of extraordinary relational/communal gravity: intentionally killing one’s mother, killing one’s father, killing an Arahant, drawing a Buddha’s blood with malicious intent, and splitting a harmonious monastic Saṅgha.',
    teachingTakeaway:
      'Notice how creating sectarian *saṅghabheda* ranks alongside parricide and Buddha-injury—reflecting early Buddhism’s immense ethical weight on communal harmony.',
    distractorAnalysis: {
      0: {
        trapName: 'Minor-Transgression Inflation',
        whyTempting: 'Lists common monastic/lay rules.',
        refutation: 'Minor Vinaya rules are easily confessed and repaired; *ānantariya* is reserved for five extreme acts.',
      },
      2: {
        trapName: 'Mental-Defilement Conflation',
        whyTempting: 'Lists hindrances/fetters.',
        refutation: 'Mental defilements alone do not constitute *ānantariya-kamma*.',
      },
      3: {
        trapName: 'Cumulative-Pātimokkha Myth',
        whyTempting: 'Assumes small rules add up to *ānantariya*.',
        refutation: 'The five *ānantariya* actions are qualitatively distinct severe moral/communal crimes.',
      },
    },
  },
  {
    id: 'ebp-q139',
    number: 139,
    tier: 'Intermediate',
    subfield: 'kamma-cetana',
    topic: 'External Assault as Non-Kammic Cause',
    sourceAnchor: 'SN 36.21 (Moḷiyasīvaka Sutta)',
    stem: 'In SN 36.21’s eightfold etiology of feelings, what does the seventh cause—opakkamika—signify?',
    options: [
      'A forgotten past-life vow ripening silently',
      'Pain caused by external deliberate assault, violence, or sudden physical accident inflicted by others or environment',
      'Bodily transformation achieved through jhāna',
      'Moral remorse arising after lying',
    ],
    correctIndex: 1,
    correctExplanation:
      'SN 36.21 distinguishes *opakkamika* (external assault/injury/attack—*opakkamikāni dukkhāni vedanāni*) explicitly from *kammavipākaja* (kammic ripening), establishing clear canonical room for unjust harm inflicted by external human or natural forces without blaming the victim’s karma.',
    teachingTakeaway:
      'Recognizing *opakkamika* as distinct from *kammavipāka* is vital for ethical clarity on violence, war, and structural injustice.',
    distractorAnalysis: {
      0: {
        trapName: 'Past-Karma Collapse',
        whyTempting: 'Collapses item 7 into item 8.',
        refutation: 'SN 36.21 explicitly enumerates *opakkamika* and *kammavipākaja* as separate causes 7 and 8.',
      },
      2: {
        trapName: 'Meditative-Siddhi Confusion',
        whyTempting: 'Confuses *upakkama* ("effort/attack") with *iddhipāda*.',
        refutation: 'Here *opakkamika* means painful assault/external intervention.',
      },
      3: {
        trapName: 'Psychological-Guilt Guess',
        whyTempting: 'Confuses bodily pain with mental remorse.',
        refutation: 'SN 36.21 catalogs causes of *bodily* medical and situational feelings.',
      },
    },
  },
  {
    id: 'ebp-q140',
    number: 140,
    tier: 'Expert',
    subfield: 'kamma-cetana',
    topic: 'Four Cases of Moral & Rebirth Permutations',
    sourceAnchor: 'MN 136 (Mahākammavibhaṅga Sutta)',
    stem: 'In MN 136, why can a person who lived virtuously in this life (abstaining from killing, stealing, etc.) still be seen reborn in a state of woe immediately after death without invalidating kammic law?',
    options: [
      'Because virtuous deeds produce pain just as often as wicked deeds',
      'Because either previously they performed a strong evil kamma yet to be experienced, or later they performed evil, or at the time of death they adopted wrong view (micchā-diṭṭhi)—so the painful fruit ripens first before their present bright kamma bears result in a subsequent birth',
      'Because virtue only benefits monastics and fails for laypeople',
      'Because death-moment consciousness erases all previous good habits permanently',
    ],
    correctIndex: 1,
    correctExplanation:
      'MN 136 systematically analyzes the "good person → bad rebirth" case (the exact inverse of "evil-doer → heaven"): prior unripened dark kamma, hidden later dark kamma, or grasping wrong view at death (*maraṇakāle micchādiṭṭhi samattā samādinnā*) precipitates an immediate bad rebirth, yet their present virtuous kamma is NOT wasted—it still ripens in a later existence.',
    teachingTakeaway:
      'MN 136 provides a sophisticated multi-lifetime model of causal queueing rather than naive one-to-one immediate bookkeeping.',
    distractorAnalysis: {
      0: {
        trapName: 'Moral-Skepticism Inference',
        whyTempting: 'The exact wrong conclusion of Potaliputta’s ascetics!',
        refutation: 'The Buddha explicitly refutes "good deeds are pointless" in MN 136.',
      },
      2: {
        trapName: 'Lay-Exclusion Error',
        whyTempting: 'Assumes lay *sīla* is weak.',
        refutation: 'The ten wholesome paths apply identically to householders and renunciants.',
      },
      3: {
        trapName: 'Permanent-Erasure Error',
        whyTempting: 'Overstates death-moment *citta*.',
        refutation: 'MN 136 explicitly affirms the good kamma *still* ripens afterward (*tassa ca kalyāṇassa kammassa vipāko...*), never erased permanently.',
      },
    },
  },
  {
    id: 'ebp-q141',
    number: 141,
    tier: 'Basic',
    subfield: 'kamma-cetana',
    topic: 'Unfruitful vs. Fruitful Kamma Seeds',
    sourceAnchor: 'AN 3.33 (Nidāna Sutta); Dhp 127',
    stem: 'While Dhammapada 127 declares "neither in the sky nor in mid-ocean nor in a mountain cave is there a place where one is freed from evil kamma," how does AN 3.33 show kammic seeds can genuinely lose their power to produce future rebirth?',
    options: [
      'By hiding inside sacred temples blessed by Brahmā',
      'Like intact seeds burned to ashes by fire and winnowed in a strong wind—meaning greed, hatred, and delusion are burned out by wisdom so unwholesome seeds can never sprout again',
      'By paying brahmin priests to recite expiatory mantras',
      'By emigrating to a distant continent',
    ],
    correctIndex: 1,
    correctExplanation:
      'Dhp 127 warns that *geographic escape* cannot dodge kamma; AN 3.33 shows the only true transformation is *inner* eradication of *lobha, dosa, moha*—compared to roasting seeds in fire, reducing them to ash, and scattering them in wind so future *saṃsāric* germination becomes impossible.',
    teachingTakeaway:
      'No external ritual or geography escapes *kamma*; only wisdom destroying its three roots burns the seed.',
    distractorAnalysis: {
      0: {
        trapName: 'Sacred-Space Sanctuary Myth',
        whyTempting: 'Dhp 127 specifically refutes sanctuary-hiding.',
        refutation: 'Sacred geography gives zero immunity from *cetanā* results.',
      },
      2: {
        trapName: 'Ritual-Expiation Error',
        whyTempting: 'Vedic *prāyaścitta* model.',
        refutation: 'Early Buddhism rejects priestly sin-transfer.',
      },
      3: {
        trapName: 'Physical-Flight Fallacy',
        whyTempting: 'Literally denied by Dhp 127.',
        refutation: 'Wherever you travel, your own mind-stream travels with you.',
      },
    },
  },
  {
    id: 'ebp-q142',
    number: 142,
    tier: 'Intermediate',
    subfield: 'kamma-cetana',
    topic: 'Miser’s Hoarding vs. Wise Use',
    sourceAnchor: 'SN 3.20 (Dutiya-aputtaka Sutta)',
    stem: 'In SN 3.20, when King Pasenadi wonders why an immensely rich merchant lived on sour gruel and coarse rags before dying heirless, what kammic diagnosis does the Buddha offer?',
    options: [
      'That the merchant attained Arahantship through extreme frugality',
      'That past generosity produced his present wealth, yet past regret after giving prevented his mind from enjoying or sharing it—leaving wealth unused for himself, family, friends, or spiritual gifts until royal confiscation',
      'That wealth itself is inherently evil regardless of how it is used',
      'That his caste prevented him from eating fine food',
    ],
    correctIndex: 1,
    correctExplanation:
      'In SN 3.20, the Buddha explains that the merchant once gave alms to a Paccekabuddha (generating huge wealth) yet regretted the gift afterward (*"better my slaves had eaten it!"*) and murdered his nephew—showing how contradictory past *cetanās* can manifest as immense wealth paired with an inability to enjoy or share it.',
    teachingTakeaway:
      'Generosity followed by stingy regret breeds wealth without joy; wholesome *cetanā* requires joy before, during, and after giving (*AN 6.37*).',
    distractorAnalysis: {
      0: {
        trapName: 'Frugality-as-Holiness Error',
        whyTempting: 'Mistakes miserliness for ascetic contentment.',
        refutation: 'Ascetic contentment is joyful non-hoarding; the merchant suffered miserly anxiety and hoarded millions.',
      },
      2: {
        trapName: 'Wealth-Evil Reductionism',
        whyTempting: 'Assumes Buddhism condemns wealth.',
        refutation: 'The Buddha explicitly praises *using* lawful wealth to nourish family, friends, and charitable gifts (*AN 4.61*).',
      },
      3: {
        trapName: 'Caste-Diet Confusion',
        whyTempting: 'Unrelated.',
        refutation: 'Wealthy *seṭṭhis* routinely dined finely.',
      },
    },
  },
  {
    id: 'ebp-q143',
    number: 143,
    tier: 'Basic',
    subfield: 'kamma-cetana',
    topic: 'Unintentional Physical Harm',
    sourceAnchor: 'MN 56 (Upāli Sutta); Vinaya Pārājika',
    stem: 'How does early Buddhist ethics (both Nikāyas and Vinaya casuistry) treat a blind or walking monk who accidentally steps on and kills insects without intending to harm them?',
    options: [
      'As incurring heavy murderous kamma identical to deliberate slaughter',
      'As carrying no unwholesome kammic culpability (unless driven by careless disregard), because kamma is rooted in intentional cetanā rather than bare physical contact',
      'As requiring immediate expulsion from the Saṅgha',
      'As morally worse than mentally wishing someone dead',
    ],
    correctIndex: 1,
    correctExplanation:
      'Consistent with AN 6.63 (*kamma = cetanā*) and the Buddha’s debate with Jain physicalism in MN 56, Vinaya jurisprudence systematically requires *sañcicca* ("deliberate intention") for *pārājika* or *pācittiya* killing offenses—exonerating genuinely unintentional accidents while still cultivating careful mindfulness (*sampajañña*).',
    teachingTakeaway:
      '*Sañcicca* (intentionality) is the legal-ethical hinge separating early Buddhist Vinaya from Jain physical-harm taboos.',
    distractorAnalysis: {
      0: {
        trapName: 'Jain Physical-Daṇḍa Thesis',
        whyTempting: 'Literally the Nigaṇṭha objection raised in early Vinaya stories (like Chakkhupāla’s story in commentary).',
        refutation: 'The Buddha explicitly ruled no offense (*anāpatti*) where there was no intent to kill.',
      },
      2: {
        trapName: 'Vinaya-Severity Error',
        whyTempting: 'Killing a *human* deliberately is *pārājika* expulsion.',
        refutation: 'Even for human death, accidental non-negligent harm is not *pārājika*.',
      },
      3: {
        trapName: 'Inverted Priority',
        whyTempting: 'Reverses MN 56.',
        refutation: 'MN 56 insists mental malice (*mano-kamma*) is far graver than accidental bodily movement.',
      },
    },
  },
  {
    id: 'ebp-q144',
    number: 144,
    tier: 'Expert',
    subfield: 'kamma-cetana',
    topic: 'Three Temporal Windows of Ripening',
    sourceAnchor: 'AN 6.63 (Nibbedhika Sutta); MN 136',
    stem: 'In AN 6.63, what threefold classification describes the temporal horizon across which kamma ripens (vipāka)?',
    options: [
      'Past eon, current lunar month, and eternal afterlife',
      'Here and now in this very life (diṭṭhe va dhamme), in the next rebirth (upapajja), or in some subsequent lifetime (apare vā pariyāye)',
      'Morning, noon, and evening of the same day',
      'Only after physical death, never in the present lifetime',
    ],
    correctIndex: 1,
    correctExplanation:
      'AN 6.63 enumerates the classic threefold ripening horizon: *diṭṭhe va dhamme* (in this very visible life), *upapajja* (in the immediately following birth), and *apare vā pariyāye* (in some later succession of births)—establishing why short-term prosperity of wrongdoers never disproves moral causation (*MN 136*).',
    teachingTakeaway:
      'Kamma operates across immediate, next-life, and long-range temporal horizons—explaining apparent delays in moral justice.',
    distractorAnalysis: {
      0: {
        trapName: 'Calendar / Eternalist Mix',
        whyTempting: 'Invented intervals.',
        refutation: 'AN 6.63 uses the exact threefold Pali terms *diṭṭhe va dhamme, upapajja, apare vā pariyāye*.',
      },
      2: {
        trapName: 'Instantaneous-Payback Myth',
        whyTempting: 'Popular "instant karma" meme.',
        refutation: 'While present-life consequences occur (*diṭṭhe va dhamme*), many ripen only later.',
      },
      3: {
        trapName: 'Post-Mortem-Only Restriction',
        whyTempting: 'Ignores present-life psychological and social effects.',
        refutation: 'AN 6.63 explicitly puts *diṭṭhe va dhamme* first.',
      },
    },
  },
  {
    id: 'ebp-q145',
    number: 145,
    tier: 'Intermediate',
    subfield: 'kamma-cetana',
    topic: 'Kamma-Ending via Eightfold Path',
    sourceAnchor: 'AN 6.63 (Nibbedhika Sutta)',
    stem: 'At the conclusion of AN 6.63’s sixfold analysis of kamma, what does the Buddha declare to be "the path leading to the cessation of kamma" (kammanirodhagāminī paṭipadā)?',
    options: [
      'Complete cessation of all physical movement and speech',
      'The Noble Eightfold Path itself (Right View through Right Concentration)',
      'Performing pilgrimage to the four sacred sites',
      'Observing strict silence on full-moon days',
    ],
    correctIndex: 1,
    correctExplanation:
      'In AN 6.63, *kammanirodha* (cessation of kamma) is the cessation of *phassa*, and *kammanirodhagāminī paṭipadā* is explicitly defined as *ayam eva ariyo aṭṭhaṅgiko maggo*—the Noble Eightfold Path, showing how praxis itself leads out of conditioned kammic becoming.',
    teachingTakeaway:
      'Every section of AN 6.63—including kamma-cessation—routes straight back to the Noble Eightfold Path.',
    distractorAnalysis: {
      0: {
        trapName: 'Ājīvika / Jain Inaction Error',
        whyTempting: 'Literalizes "ceasing action" as sitting motionless.',
        refutation: 'Stopping bodily motion while craving persists still generates *mano-kamma*; only the Eightfold Path ends *saṃsāric* kamma.',
      },
      2: {
        trapName: 'Pilgrimage Substitution',
        whyTempting: 'Later devotional practice (*DN 16* mentions four inspiring places).',
        refutation: 'AN 6.63 names the Eightfold Path explicitly.',
      },
      3: {
        trapName: 'Uposatha-Only Error',
        whyTempting: 'Confuses periodic observance with the path.',
        refutation: 'Not in AN 6.63.',
      },
    },
  },
  {
    id: 'ebp-q146',
    number: 146,
    tier: 'Intermediate',
    subfield: 'eightfold-path',
    topic: 'Right View on Nutriment in MN 9',
    sourceAnchor: 'MN 9 (Sammādiṭṭhi Sutta)',
    stem: 'In MN 9, why does Sāriputta include understanding the four nutriments (āhāra: edible food, sensory contact, mental volition, and consciousness) as a complete doorway into Right View?',
    options: [
      'Because dieting strictly on raw vegetables produces enlightenment',
      'Because understanding how all beings persist through four dependent nutriments—and how they arise from craving and cease with the Eightfold Path—reveals dependent origination across biological and psychological life',
      'Because consciousness requires no physical or sensory support whatsoever',
      'Because only edible food counts as conditioned',
    ],
    correctIndex: 1,
    correctExplanation:
      'MN 9 opens Right View’s causal section with the four *āhāras* (*kabaḷīkārāhāra* physical food, *phassāhāra* contact, *manosañcetanāhāra* mental volition, *viññāṇāhāra* consciousness): knowing each nutriment, its origin in craving (*taṇhā*), its cessation, and the Eightfold Path leading to its cessation uproots conceit and ignorance.',
    teachingTakeaway:
      'Dependent origination isn’t remote cosmology—it is visible every time you eat, make contact, intend, and stay conscious.',
    distractorAnalysis: {
      0: {
        trapName: 'Dietary-Ascetic Reduction',
        whyTempting: 'Fixates solely on "edible food."',
        refutation: 'Edible food is only one of four *āhāras*; MN 9 treats all four through the Four Noble Truths structure.',
      },
      2: {
        trapName: 'Disembodied-Consciousness Myth',
        whyTempting: 'Contradicts *viññāṇāhāra*.',
        refutation: 'In MN 9 and SN 12.64, consciousness itself is nourished by craving and *nāmarūpa*.',
      },
      3: {
        trapName: 'Partial Conditionality Error',
        whyTempting: 'Exempts mind from nutrition.',
        refutation: 'Contact, volition, and consciousness are explicitly called nutriments sustaining *saṃsāric* continuity.',
      },
    },
  },
  {
    id: 'ebp-q147',
    number: 147,
    tier: 'Advanced',
    subfield: 'satipatthana-anapanasati',
    topic: 'Mental Factors Inside Meditation',
    sourceAnchor: 'MN 118; MN 10',
    stem: 'When comparing MN 10 (Satipaṭṭhāna) and MN 118 (Ānāpānasati), why are the two suttas best understood as complementary rather than rival meditation systems?',
    options: [
      'MN 10 is exclusively for laypeople and MN 118 exclusively for forest monks.',
      'MN 10 organizes 21 diverse exercises across body, feelings, mind, and dhammas, whereas MN 118 uses one continuous anchor—breath—to fulfill all four satipaṭṭhānas systematically through four tetrads.',
      'MN 118 rejects kāyānupassanā and vedanānupassanā altogether.',
      'MN 10 omits the Seven Awakening Factors.',
    ],
    correctIndex: 1,
    correctExplanation:
      'MN 10 supplies an encyclopedic multi-object menu across the four foundations (including breath, postures, elements, corpses, feelings, mind-states, and five Dhamma-matrices), while MN 118 demonstrates how a single object—the breath—unfolds sequentially across *all four* satipaṭṭhānas into the seven *bojjhaṅgas*.',
    teachingTakeaway:
      'MN 10 = wide-angle architectural map; MN 118 = single-thread vertical drill fulfilling the entire map.',
    distractorAnalysis: {
      0: {
        trapName: 'Audience-Segregation Myth',
        whyTempting: 'Assumes different teachings fit different castes/statuses.',
        refutation: 'MN 10 was preached to the Kuru monks and laypeople alike; MN 118 was preached to a great assembly of monks.',
      },
      2: {
        trapName: 'Truncation Error',
        whyTempting: 'Ignores tetrads 1 and 2 of MN 118.',
        refutation: 'MN 118 explicitly maps Tetrad 1 to *kāyānupassanā* and Tetrad 2 to *vedanānupassanā*.',
      },
      3: {
        trapName: 'Omission Error',
        whyTempting: 'Forgets MN 10’s fourth section.',
        refutation: 'MN 10 explicitly includes the Seven Awakening Factors inside *dhammānupassanā*.',
      },
    },
  },
  {
    id: 'ebp-q148',
    number: 148,
    tier: 'Expert',
    subfield: 'samatha-vipassana-jhana',
    topic: 'Conditioned Emptiness vs. Non-Self in Jhāna',
    sourceAnchor: 'MN 64; AN 9.36 (Jhāna Sutta)',
    stem: 'In AN 9.36 (Jhāna Sutta), up through which meditative attainment does the Buddha explicitly declare liberation (āsavakkhaya) is directly realizable by observing the conditioned aggregates therein—and why do the final two stations differ?',
    options: [
      'Up through the sphere of nothingness (ākiñcaññāyatana) inclusive (the 7th station), because perception remains subtle yet distinct enough to discern impermanent factors; in neither-perception-nor-non-perception and cessation, perception is too faint or absent for live analytical discernment.',
      'Only inside the first jhāna; higher jhānas block liberation completely.',
      'Only inside nirodha-samāpatti; lower jhānas cannot liberate.',
      'Only outside all meditative absorptions entirely.',
    ],
    correctIndex: 0,
    correctExplanation:
      'AN 9.36 explicitly walks through seven attainments—four *rūpa jhānas* plus *ākāsānañcāyatana*, *viññāṇañcāyatana*, and *ākiñcaññāyatana*—stating "dependent on [each], I declare the destruction of taints," because up to *ākiñcaññāyatana* perceptual phenomena (*saññāsamāpatti*) remain clear enough for *vipassanā* analysis (*MN 111*), whereas the 8th and 9th require emerging first to observe them as impermanent.',
    teachingTakeaway:
      'AN 9.36 and MN 111 converge independently on the exact same epistemic boundary at the 7th station (*ākiñcaññāyatana*).',
    distractorAnalysis: {
      1: {
        trapName: 'First-Jhāna Restriction',
        whyTempting: 'Assumes higher jhānas are too quiet for insight.',
        refutation: 'AN 9.36 explicitly affirms liberation *nissāya* ("relying upon") 2nd, 3rd, 4th jhānas and the first three *arūpa* spheres too.',
      },
      2: {
        trapName: 'Cessation-Mandatory Myth',
        whyTempting: 'Assumes only the peak 9th state liberates.',
        refutation: 'Most Arahants (*paññā-vimutta*) liberate without *nirodha-samāpatti*.',
      },
      3: {
        trapName: 'Dry-Only Extremism',
        whyTempting: 'Denies jhānic liberation.',
        refutation: 'AN 9.36 makes the jhānas primary liberating platforms.',
      },
    },
  },
  {
    id: 'ebp-q149',
    number: 149,
    tier: 'Intermediate',
    subfield: 'kamma-cetana',
    topic: 'Mental Generosity & Joy Across Three Times',
    sourceAnchor: 'AN 6.37 (Chaḷaṅgadāna Sutta)',
    stem: 'In AN 6.37 (Chaḷaṅgadāna Sutta), what three temporal qualities of the donor’s cetanā (paired with three qualities of the recipient) make an act of giving (dāna) extraordinarily fruitful?',
    options: [
      'Giving huge amounts of gold in public while demanding royal tax exemptions',
      'Before giving, the donor is glad; while giving, their heart is bright and confident; and after giving, they are uplifted without regret—paired with recipients free of (or practicing to remove) greed, hatred, and delusion',
      'Giving anonymously while feeling painful resentment afterward',
      'Giving strictly to Brahmins born from pure lineage',
    ],
    correctIndex: 1,
    correctExplanation:
      'AN 6.37 outlines six factors of supreme *dāna*: three in the donor (*pubbeva dānā sumano*, *dadaṃ cittaṃ pasādeti*, *datvā attamano hoti*—glad beforehand, serene while giving, uplifted afterward) and three in the recipient (free of or striving to remove *rāga, dosa, moha*).',
    teachingTakeaway:
      'The kammic quality of giving tracks the *cetanā*-arc before, during, and after the gift—not the price tag.',
    distractorAnalysis: {
      0: {
        trapName: 'Public-Prestige Distortion',
        whyTempting: 'Common worldly philanthropy motive.',
        refutation: 'Pride or status-seeking taints *cetanā* with craving and conceit.',
      },
      2: {
        trapName: 'Regret-Poisoning Error',
        whyTempting: 'Literally the flaw of the miser in *SN 3.20*.',
        refutation: 'Post-gift regret undermines the third factor (*datvā attamano*).',
      },
      3: {
        trapName: 'Caste-Field Myth',
        whyTempting: 'Vedic *dakṣiṇā* rule.',
        refutation: 'Worthy recipients are defined by ethical freedom from *rāga, dosa, moha*, never caste.',
      },
    },
  },
  {
    id: 'ebp-q150',
    number: 150,
    tier: 'Basic',
    subfield: 'eightfold-path',
    topic: 'Four Noble Truths Inside Right View',
    sourceAnchor: 'SN 45.8 (Magga-vibhaṅga Sutta); DN 22',
    stem: 'In the standard Nikāya definition of Right View (sammā-diṭṭhi) found in SN 45.8 and DN 22, what four truths summarize its direct content?',
    options: [
      'The four castes, four Vedas, four stages of life, and four cosmic ages',
      'Knowledge of suffering (dukkha), knowledge of the origin of suffering (samudaya), knowledge of the cessation of suffering (nirodha), and knowledge of the way leading to the cessation of suffering (magga)',
      'Knowledge of earth, water, fire, and air',
      'Knowledge of past kings, future empires, astrology, and medicine',
    ],
    correctIndex: 1,
    correctExplanation:
      'SN 45.8 and DN 22 define *sammā-diṭṭhi* succinctly as direct knowing of the Four Noble Truths (*dukkhe ñāṇaṃ, dukkhasamudaye ñāṇaṃ, dukkhanirodhe ñāṇaṃ, dukkhanirodhagāminiyā paṭipadāya ñāṇaṃ*)—meaning the Eightfold Path contains a map of itself as its very first factor.',
    teachingTakeaway:
      'Self-referential elegance: the Fourth Noble Truth (Eightfold Path) begins with Right View, whose content is the Four Noble Truths.',
    distractorAnalysis: {
      0: {
        trapName: 'Brahmanical Fourfold Substitute',
        whyTempting: 'Classic Hindu fourfold social schema.',
        refutation: 'Completely foreign to *sammā-diṭṭhi*.',
      },
      2: {
        trapName: 'Material-Element Substitution',
        whyTempting: 'Four *mahābhūtas* appear in *kāyānupassanā*.',
        refutation: 'Understanding elements is an aid to *anattā*, not the full definition of *sammā-diṭṭhi*.',
      },
      3: {
        trapName: 'Worldly-Lore Substitution',
        whyTempting: 'Base arts (*tiracchāna-vijjā*).',
        refutation: 'Explicitly excluded from noble wisdom.',
      },
    },
  },
];
