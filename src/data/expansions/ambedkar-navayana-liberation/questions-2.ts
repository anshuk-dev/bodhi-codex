import type { ExamQuestion } from '../../../types/philosophy.ts';

export const questionsPart2: ExamQuestion[] = [
  {
    id: 'anl-q151',
    number: 151,
    tier: 'Basic',
    subfield: 'buddha-or-karl-marx',
    topic: 'Kathmandu 1956 Speech: *Buddha or Karl Marx*',
    sourceAnchor: 'B. R. Ambedkar, "Buddha or Karl Marx" (Kathmandu, Nov 20, 1956; BAWS Vol. 3)',
    stem: 'Where and when did B. R. Ambedkar deliver his landmark comparative address "Buddha or Karl Marx" just weeks before his passing?',
    options: [
      'At the Fourth Conference of the World Fellowship of Buddhists in Kathmandu, Nepal (November 20, 1956).',
      'At the Second International Socialist Congress in Paris (1920).',
      'At the Constituent Assembly in New Delhi (1949).',
      'At the Lahore Jat-Pat Todak Mandal Conference (1936).',
    ],
    correctIndex: 0,
    correctExplanation:
      'Ambedkar delivered "Buddha or Karl Marx" on November 20, 1956 at the Fourth World Fellowship of Buddhists conference in Kathmandu—just over a month after the Nagpur conversion and sixteen days before his death on December 6, 1956.',
    teachingTakeaway:
      'Delivered to an international Buddhist audience during the Cold War, "Buddha or Karl Marx" positions Buddhism as a superior ethical-social alternative to Soviet communism.',
    distractorAnalysis: {
      1: {
        trapName: 'European Socialist Anachronism',
        whyTempting: 'Marxist congresses met in Paris.',
        refutation: 'Ambedkar was a student in London/Columbia in 1920, not speaking on Buddha vs. Marx in Paris.',
      },
      2: {
        trapName: 'Constitutional Forum Confusion',
        whyTempting: 'Ambedkar gave famous speeches on Constitutional Morality in the Constituent Assembly.',
        refutation: '"Buddha or Karl Marx" was delivered in Kathmandu in 1956.',
      },
      3: {
        trapName: 'Lahore Event Confusion',
        whyTempting: 'Lahore 1936 was the cancelled *Annihilation of Caste* venue.',
        refutation: 'That was twenty years earlier and addressed Hindu caste reform.',
      },
    },
  },
  {
    id: 'anl-q152',
    number: 152,
    tier: 'Intermediate',
    subfield: 'buddha-or-karl-marx',
    topic: 'Shared Diagnosis: Exploitation and Private Property',
    sourceAnchor: 'Ambedkar, "Buddha or Karl Marx" (BAWS Vol. 3)',
    stem: 'In "Buddha or Karl Marx," what fundamental diagnosis does Ambedkar say the Buddha and Karl Marx share?',
    options: [
      'Both agree that history is driven by the divine will of Īśvara.',
      'Both recognize that there is pervasive suffering/exploitation (*dukkha*) in the world, and that private ownership of property brings power to one class and sorrow to another.',
      'Both advocate restoring feudal monarchy.',
      'Both claim that caste is a natural biological law.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Ambedkar notes a striking convergence of *ends*: both the Buddha and Marx identify systemic human suffering, locate a key root in possessive greed and private property, and seek a classless/exploitation-free society.',
    teachingTakeaway:
      'Ambedkar does not caricature Marx; he grants Marx’s critique of economic exploitation before critiquing Marxist *means*.',
    distractorAnalysis: {
      0: {
        trapName: 'Theistic Inversion',
        whyTempting: 'Reverses both thinkers.',
        refutation: 'Both the Buddha and Marx rejected theistic determinism.',
      },
      2: {
        trapName: 'Feudal Inversion',
        whyTempting: 'Purely false.',
        refutation: 'Both opposed feudal hierarchy.',
      },
      3: {
        trapName: 'Biological Caste Error',
        whyTempting: 'Purely false.',
        refutation: 'Both opposed hereditary social hierarchy.',
      },
    },
  },
  {
    id: 'anl-q153',
    number: 153,
    tier: 'Advanced',
    subfield: 'buddha-or-karl-marx',
    topic: 'Divergence of Means: Violence & Dictatorship vs. Moral Persuasion',
    sourceAnchor: 'Ambedkar, "Buddha or Karl Marx" (BAWS Vol. 3)',
    stem: 'Where does Ambedkar locate the decisive philosophical break between the Buddha’s method and Karl Marx’s method?',
    options: [
      'Marx relies on violent revolution and the dictatorship of the proletariat, whereas the Buddha relies on moral persuasion, *sīla*, *maitrī*, and democratic change of mind.',
      'Marx opposed industrialization, whereas the Buddha championed unregulated laissez-faire capitalism.',
      'The Buddha advocated violent class war, whereas Marx preached non-violence.',
      'Marx wanted to preserve the Sangha, whereas the Buddha abolished it.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Ambedkar argues that while the *end* (ending exploitation) overlaps, the *means* diverge sharply: communism relies on violence and dictatorship, which corrupts human liberty and leaves no ethical anchor once the state "withers away" (or fails to wither). The Buddha’s method transforms human character through *Dhamma*.',
    teachingTakeaway:
      'Ambedkar’s core thesis: "Society has been aiming to lay a new foundation... The means that the Communists wish to adopt in order to bring about communism are violence and dictatorship of the proletariat."',
    distractorAnalysis: {
      1: {
        trapName: 'Laissez-Faire Distortion',
        whyTempting: 'Cold War anti-communists often championed unregulated capitalism.',
        refutation: 'Ambedkar was a democratic socialist (*States and Minorities*), never a laissez-faire capitalist.',
      },
      2: {
        trapName: 'Total Reversal',
        whyTempting: 'Reverses both figures.',
        refutation: 'Marxist theory endorsed revolutionary seizure of power; the Buddha taught non-violent persuasion.',
      },
      3: {
        trapName: 'Institutional Inversion',
        whyTempting: 'Purely false.',
        refutation: 'The Buddha founded the Sangha; Marx critiqued religious institutions.',
      },
    },
  },
  {
    id: 'anl-q154',
    number: 154,
    tier: 'Expert',
    subfield: 'buddha-or-karl-marx',
    topic: 'The Sangha as Voluntarily Propertyless Communism',
    sourceAnchor: 'Ambedkar, "Buddha or Karl Marx" (BAWS Vol. 3)',
    stem: 'How does Ambedkar compare the Buddhist *Sangha*’s rules on property to Marxist communism?',
    options: [
      'He argues the Sangha practiced a far more thoroughgoing abolition of private property (allowing a bhikkhu only eight minimal requisites) without bloodshed or state coercion.',
      'He claims the Sangha required every monk to own gold mines.',
      'He argues the Sangha was a capitalist joint-stock corporation.',
      'He states that Marx copied the Vinaya Piṭaka word-for-word.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Ambedkar points out that the Buddha’s Sangha abolished private property far more rigorously than any Soviet decree—permitting bhikkhus only the eight requisites (*aṭṭha parikkhārā*: robes, bowl, needle, razor, water-strainer, etc.)—and achieved this voluntarily through moral conviction rather than terror.',
    teachingTakeaway:
      'For Ambedkar, the Sangha proves non-violent, voluntary communalism is historically possible.',
    distractorAnalysis: {
      1: {
        trapName: 'Factual Inversion',
        whyTempting: 'Purely false.',
        refutation: 'Vinaya forbids bhikkhus from handling or hoarding gold and silver.',
      },
      2: {
        trapName: 'Capitalist Anachronism',
        whyTempting: 'Purely false.',
        refutation: 'The Sangha held property in common (*saṅghika*) without private profit.',
      },
      3: {
        trapName: 'Plagiarism Fabrication',
        whyTempting: 'Purely invented.',
        refutation: 'Ambedkar compares the two independently; he never claimed Marx copied the Vinaya.',
      },
    },
  },
  {
    id: 'anl-q155',
    number: 155,
    tier: 'Advanced',
    subfield: 'buddha-or-karl-marx',
    topic: 'Critique of "Withering Away of the State"',
    sourceAnchor: 'Ambedkar, "Buddha or Karl Marx" (BAWS Vol. 3)',
    stem: 'What philosophical question does Ambedkar pose against the Marxist prophecy that the state will eventually "wither away" after the dictatorship of the proletariat?',
    options: [
      'When the state withers away and force is removed, what moral force will hold society together and prevent a return to exploitation if *Dhamma* (inner morality) has been destroyed?',
      'Whether the state will wither away into a Vedic monarchy.',
      'Whether tractors will stop working without a dictatorship.',
      'Whether the Sangha will elect a military general.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Ambedkar asks the devastating question: Communists say the dictatorship is temporary and the state will wither away; but once external police force disappears, only *Dhamma* (internalized moral conscience and *Maitrī*) can sustain social order without anarchy or renewed tyranny.',
    teachingTakeaway:
      'Force can seize power, but only *Dhamma* can sustain a free society once coercion is removed.',
    distractorAnalysis: {
      1: {
        trapName: 'Vedic Anachronism',
        whyTempting: 'Purely invented.',
        refutation: 'Ambedkar’s question concerns moral cohesion after state coercion.',
      },
      2: {
        trapName: 'Technological Non-Sequitur',
        whyTempting: 'Purely invented.',
        refutation: 'Has nothing to do with tractors.',
      },
      3: {
        trapName: 'Militarist Fabrication',
        whyTempting: 'Purely invented.',
        refutation: 'The Sangha is non-violent and non-military.',
      },
    },
  },
  {
    id: 'anl-q156',
    number: 156,
    tier: 'Intermediate',
    subfield: 'buddha-or-karl-marx',
    topic: 'Sacrifice of Liberty for Equality in Communism',
    sourceAnchor: 'Ambedkar, "Buddha or Karl Marx" (BAWS Vol. 3)',
    stem: 'Evaluating the French Revolution’s triad (Liberty, Equality, Fraternity), what imbalance does Ambedkar diagnose in Marxist communism?',
    options: [
      'Communism maximizes Liberty while abolishing Equality.',
      'Communism pursues Equality at the expense of Liberty and Fraternity, whereas the Buddha’s Dhamma harmonizes all three.',
      'Communism achieves Fraternity by preserving private monopolies.',
      'Communism was founded by French aristocrats.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Ambedkar observes that the French Revolution failed to produce Equality; Soviet Communism achieved a degree of material equality only by destroying Liberty (dictatorship) and Fraternity. Only the Buddha’s Dhamma can sustain Liberty, Equality, and Fraternity simultaneously.',
    teachingTakeaway:
      'Ambedkar’s political benchmark is the simultaneous preservation of Liberty, Equality, and Fraternity—none may be sacrificed.',
    distractorAnalysis: {
      0: {
        trapName: 'Triad Reversal',
        whyTempting: 'That describes laissez-faire liberalism, not Soviet communism.',
        refutation: 'Ambedkar criticized communism precisely for sacrificing *Liberty* under dictatorship.',
      },
      2: {
        trapName: 'Monopoly Contradiction',
        whyTempting: 'Purely false.',
        refutation: 'Communism abolishes private monopolies.',
      },
      3: {
        trapName: 'Historical Falsehood',
        whyTempting: 'Purely false.',
        refutation: 'Marxism emerged from 19th-century European socialist and Hegelian thought.',
      },
    },
  },
  {
    id: 'anl-q157',
    number: 157,
    tier: 'Expert',
    subfield: 'buddha-or-karl-marx',
    topic: '*States and Minorities* (1947): State Socialism by Constitutional Law',
    sourceAnchor: 'B. R. Ambedkar, States and Minorities (1947), Article II, Section II, Clause 4',
    stem: 'In *States and Minorities* (1947), what distinctive economic-constitutional model did Ambedkar propose to prevent both capitalist exploitation and communist dictatorship?',
    options: [
      'Unrestricted feudal landlordism (*zamindari*) protected as a fundamental right.',
      '"State Socialism" enshrined directly in the Constitution—key industries and agriculture nationalized/collectivized by democratic law rather than left to shifting parliamentary majorities or violent revolution.',
      'Abolishing all currency and returning to barter.',
      'Handing all factories over to hereditary caste guilds.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Ambedkar’s *States and Minorities* proposed Constitutional State Socialism: nationalizing key industries, insurance, and agricultural land (with compensation) by constitutional mandate so that economic democracy cannot be overturned by conservative legislatures or require violent Bolshevik upheaval.',
    teachingTakeaway:
      '*States and Minorities* is the institutional counterpart to *Buddha or Karl Marx*: structural socialism anchored in constitutional democracy.',
    distractorAnalysis: {
      0: {
        trapName: 'Zamindari Inversion',
        whyTempting: 'Conservative landlords fought to protect *zamindari*.',
        refutation: 'Ambedkar strongly advocated abolishing *zamindari* and landlord exploitation.',
      },
      2: {
        trapName: 'Anti-Monetary Myth',
        whyTempting: 'Purely invented.',
        refutation: 'Ambedkar was a trained economist (*The Problem of the Rupee*) who understood modern monetary systems.',
      },
      3: {
        trapName: 'Guild-Caste Error',
        whyTempting: 'Romantic nationalists praised caste guilds.',
        refutation: 'Ambedkar sought to annihilate caste guilds, not empower them.',
      },
    },
  },
  {
    id: 'anl-q158',
    number: 158,
    tier: 'Advanced',
    subfield: 'buddha-or-karl-marx',
    topic: 'Critique of Indian Marxists’ Base–Superstructure Dogmatism',
    sourceAnchor: 'Annihilation of Caste (1936), §§5–6 & Buddha or Karl Marx',
    stem: 'Why did Ambedkar criticize Indian Marxists who treated caste merely as an ideological "superstructure" that would automatically vanish after an economic revolution?',
    options: [
      'Because he argued caste is an autonomous, religiously sanctioned power structure—not just an economic relation—and Indian proletarians themselves are divided by graded caste inequality.',
      'Because he believed economic class has zero effect on human life.',
      'Because he thought Indian Marxists were too religious.',
      'Because he wanted workers to remain divided by caste.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In §§5–6 of *Annihilation of Caste*, Ambedkar confronts socialists directly: "Can you have economic reform without first bringing about a reform of the social order?" Caste prevents working-class solidarity before, during, and after any economic upheaval.',
    teachingTakeaway:
      'Ambedkar’s challenge to Indian Marxism: "The proletariat of India is not a homogeneous class; it is divided into castes."',
    distractorAnalysis: {
      1: {
        trapName: 'Anti-Economic Caricature',
        whyTempting: 'Critics sometimes accuse Ambedkar of ignoring economics.',
        refutation: 'Ambedkar held a PhD in Economics and proposed State Socialism in 1947.',
      },
      2: {
        trapName: 'Inversion',
        whyTempting: 'Purely false.',
        refutation: 'Indian Marxists were secular/atheist, yet often blind to caste’s religious-cultural autonomy.',
      },
      3: {
        trapName: 'Divisive Inversion',
        whyTempting: 'Purely false.',
        refutation: 'Ambedkar sought to *annihilate* caste so genuine solidarity could emerge.',
      },
    },
  },
  {
    id: 'anl-q159',
    number: 159,
    tier: 'Intermediate',
    subfield: 'buddha-or-karl-marx',
    topic: 'Constitutional Morality (Nov 4, 1948 Constituent Assembly Speech)',
    sourceAnchor: 'B. R. Ambedkar, Constituent Assembly Debates (Nov 4, 1948)',
    stem: 'When Ambedkar invoked George Grote’s concept of "Constitutional Morality" in the Constituent Assembly on November 4, 1948, what warning did he issue to India?',
    options: [
      'That Constitutional Morality is a natural instinct already perfected by caste society.',
      'That democracy in India is "only a top-dressing on an Indian soil, which is essentially undemocratic," so Constitutional Morality must be deliberately cultivated.',
      'That the Constitution should be rewritten every six months by astrologers.',
      'That Parliament should suspend all fundamental rights permanently.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Ambedkar warned that India’s social soil—shaped by caste hierarchy—was undemocratic; without cultivating Constitutional Morality (respect for peaceful legal forms, minority rights, and civic equality), democracy would be hollowed out from within.',
    teachingTakeaway:
      'Constitutional Morality is the civic counterpart of Buddhist *sīla* and *maitrī* in a pluralistic republic.',
    distractorAnalysis: {
      0: {
        trapName: 'Naturalism Inversion',
        whyTempting: 'Reverses Grote and Ambedkar.',
        refutation: 'Ambedkar explicitly quoted Grote: "Constitutional morality is not a natural sentiment. It has to be cultivated."',
      },
      2: {
        trapName: 'Astrological Absurdity',
        whyTempting: 'Purely invented.',
        refutation: 'Ambedkar rejected superstition.',
      },
      3: {
        trapName: 'Authoritarian Inversion',
        whyTempting: 'Purely false.',
        refutation: 'Ambedkar defended Fundamental Rights (especially Article 32) as the "heart and soul" of the Constitution.',
      },
    },
  },
  {
    id: 'anl-q160',
    number: 160,
    tier: 'Expert',
    subfield: 'buddha-or-karl-marx',
    topic: 'Three Warnings in "Grammar of Anarchy" (Nov 25, 1949)',
    sourceAnchor: 'B. R. Ambedkar, Final Constituent Assembly Address (Nov 25, 1949)',
    stem: 'In his famous November 25, 1949 Constituent Assembly speech, which three dangers did Ambedkar warn could destroy Indian democracy?',
    options: [
      '(1) Continuing extra-constitutional methods ("Grammar of Anarchy"); (2) *Bhakti* or hero-worship in politics; and (3) continuing social and economic inequality alongside political equality.',
      '(1) Too much literacy; (2) Abolishing caste; and (3) Building public schools.',
      '(1) Translating texts into Pāli; (2) Universal adult franchise; and (3) Women’s voting rights.',
      '(1) Vegetarianism; (2) Printing presses; and (3) Railways.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Ambedkar’s three famous warnings on Nov 25, 1949: abandon the "grammar of anarchy" now that constitutional methods exist; beware *bhakti* (hero-worship) in politics, which is a sure road to dictatorship; and resolve the "life of contradictions" between political equality ("one man, one vote") and social/economic inequality.',
    teachingTakeaway:
      'Ambedkar’s critique of political *bhakti* mirrors his Buddhist critique of blind *śraddhā* and deity-worship.',
    distractorAnalysis: {
      1: {
        trapName: 'Anti-Democratic Inversion',
        whyTempting: 'Purely false.',
        refutation: 'Ambedkar championed literacy, education, and caste annihilation.',
      },
      2: {
        trapName: 'Franchise Inversion',
        whyTempting: 'Purely false.',
        refutation: 'Ambedkar fought tirelessly for universal adult franchise and women’s rights.',
      },
      3: {
        trapName: 'Irrelevant List',
        whyTempting: 'Purely invented.',
        refutation: 'Has nothing to do with his Nov 25, 1949 speech.',
      },
    },
  },
  {
    id: 'anl-q161',
    number: 161,
    tier: 'Basic',
    subfield: 'buddha-or-karl-marx',
    topic: 'What Remains of Marxism After Ambedkar’s Critique?',
    sourceAnchor: 'Ambedkar, "Buddha or Karl Marx" (BAWS Vol. 3)',
    stem: 'In "Buddha or Karl Marx," which core Marxist insights does Ambedkar say remain valid even after rejecting Marxist violence and dictatorship?',
    options: [
      'That the purpose of philosophy is to reconstruct the world (not merely interpret it), and that exploitation rooted in private property must be ended.',
      'That only violent civil war can create moral virtue.',
      'That religion should be banned by secret police.',
      'That the Buddha’s Sangha was an enemy of the poor.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Ambedkar lists Marx’s enduring residue: philosophy’s task is to transform the world, private property’s power over others causes suffering, and society must abolish exploitation—all of which, he argues, the Buddha already addressed without bloodshed.',
    teachingTakeaway:
      'Ambedkar’s "Buddhist-Socialism" retains Marx’s emancipatory diagnosis while replacing Bolshevik coercion with *Dhamma* and constitutionalism.',
    distractorAnalysis: {
      1: {
        trapName: 'Violence Endorsement Error',
        whyTempting: 'Reverses Ambedkar’s main critique.',
        refutation: 'Ambedkar explicitly rejected Marxist violence.',
      },
      2: {
        trapName: 'Totalitarian Atheism Error',
        whyTempting: 'Soviet states suppressed religion.',
        refutation: 'Ambedkar championed *Saddhamma* and religious freedom.',
      },
      3: {
        trapName: 'Sangha Inversion',
        whyTempting: 'Purely false.',
        refutation: 'Ambedkar praised the Sangha as a model of voluntary equality.',
      },
    },
  },
  {
    id: 'anl-q162',
    number: 162,
    tier: 'Intermediate',
    subfield: 'buddha-or-karl-marx',
    topic: 'Rejection of Economic Determinism as Sole Historical Motor',
    sourceAnchor: 'Ambedkar, "Buddha or Karl Marx" (BAWS Vol. 3)',
    stem: 'Why does Ambedkar reject Karl Marx’s thesis of strict economic determinism (that economic forces alone determine all history, religion, and social structure)?',
    options: [
      'Because in India, caste and religious ideology (*Śāstras*) operate as powerful, independent forces that shape and override purely economic class interests.',
      'Because Ambedkar believed economics has no influence on politics.',
      'Because Marx never wrote about economics.',
      'Because Ambedkar thought geography determines everything.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Ambedkar points out that in India, a poor Brahmin and a poor Dalit do not unite as a single economic class because caste-prestige and religious ideology divide them. History is moved by moral, religious, and ideological forces as well as economic ones.',
    teachingTakeaway:
      'Caste proves that non-economic status hierarchies can override class solidarity—refuting mono-causal economic determinism.',
    distractorAnalysis: {
      1: {
        trapName: 'Binary Extremism',
        whyTempting: 'Critiquing determinism is mistaken for ignoring economics.',
        refutation: 'Ambedkar integrated economic analysis with sociological critique of religion.',
      },
      2: {
        trapName: 'Factual Absurdity',
        whyTempting: 'Purely false.',
        refutation: 'Marx wrote *Capital* and *Grundrisse*.',
      },
      3: {
        trapName: 'Geographic Determinism',
        whyTempting: 'Purely invented.',
        refutation: 'Ambedkar emphasized moral, institutional, and social agency.',
      },
    },
  },
  {
    id: 'anl-q163',
    number: 163,
    tier: 'Advanced',
    subfield: 'buddha-or-karl-marx',
    topic: 'The Buddha’s *Cakkavatti* Ideal vs. Proletarian Dictatorship',
    sourceAnchor: 'The Buddha and His Dhamma, Book III & "Buddha or Karl Marx"',
    stem: 'How does Ambedkar’s political reading of the Buddhist *Dhamma* contrast with the Marxist "dictatorship of the proletariat"?',
    options: [
      'Buddhism insists on *rājadharma* / *cakkavatti* ethics—governance constrained by moral law, economic welfare for the poor, and democratic consultation (as in the Vajjī republic)—rather than unchecked dictatorship.',
      'Buddhism demands that monks seize banks by armed force.',
      'Buddhism teaches that rulers are above all moral accountability.',
      'Buddhism forbids any form of taxation or public welfare.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Drawing on the *Mahāparinibbāna Sutta*’s praise of the Vajjian republic (7 conditions of welfare) and *Cakkavatti-Sīhanāda Sutta* (where poverty breeds crime and the state must alleviate destitution), Ambedkar links Buddhism to accountable, welfare-oriented democracy rather than dictatorship.',
    teachingTakeaway:
      'In Ambedkar’s political philosophy, *Dhamma* provides both the welfare mandate of socialism and the anti-tyranny limits of constitutionalism.',
    distractorAnalysis: {
      1: {
        trapName: 'Armed Monasticism Error',
        whyTempting: 'Purely invented.',
        refutation: 'Monks are strictly bound by non-violence.',
      },
      2: {
        trapName: 'Divine Right Error',
        whyTempting: 'Describes absolutist monarchy.',
        refutation: 'In Buddhist political theory, even the *Cakkavatti* is subordinate to *Dhamma*.',
      },
      3: {
        trapName: 'Libertarian Inversion',
        whyTempting: 'Purely false.',
        refutation: 'The *Kūṭadanta* and *Cakkavatti* suttas endorse state support for farmers, traders, and the needy.',
      },
    },
  },
  {
    id: 'anl-q164',
    number: 164,
    tier: 'Expert',
    subfield: 'buddha-or-karl-marx',
    topic: 'Why Communism Appeals in Asia—and How Buddhism Counters It',
    sourceAnchor: 'Ambedkar, "Buddha or Karl Marx" (1956) & "Buddhism and Communism" (1956)',
    stem: 'In his 1956 Kathmandu address, why did Ambedkar warn Asian Buddhist nations that traditional ritualized Buddhism would fail to stop the spread of communism?',
    options: [
      'Because young people facing poverty and inequality will turn to Marxism unless Buddhists recover the Buddha’s active social-economic ethics (*maitrī*, anti-exploitation, and social welfare).',
      'Because he wanted Asian Buddhists to adopt Vedic caste laws to fight communism.',
      'Because he believed communism was already dead in 1956.',
      'Because he thought only military alliances could defeat ideas.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Ambedkar told the World Fellowship of Buddhists that if Buddhism offers only passive ritual and other-worldly escapism, Asian youth will embrace Marxism; only a socially engaged Buddhism that addresses poverty and inequality can win hearts.',
    teachingTakeaway:
      'Ambedkar’s warning to global Buddhism: modernize your social ethics or lose the moral struggle for justice to violent revolution.',
    distractorAnalysis: {
      1: {
        trapName: 'Caste-Defense Error',
        whyTempting: 'Purely false.',
        refutation: 'Ambedkar argued caste makes society vulnerable to collapse, not resilient.',
      },
      2: {
        trapName: 'Historical Blindness',
        whyTempting: 'In 1956, the USSR and PRC were at peak Cold War influence.',
        refutation: 'Ambedkar was acutely aware of communism’s rising appeal in Asia.',
      },
      3: {
        trapName: 'Militarist Reduction',
        whyTempting: 'Cold War containment relied on military pacts.',
        refutation: 'Ambedkar argued ideological challenges require a superior moral and social philosophy.',
      },
    },
  },
  {
    id: 'anl-q165',
    number: 165,
    tier: 'Intermediate',
    subfield: 'buddha-or-karl-marx',
    topic: 'Ambedkar’s *Revolution and Counter-Revolution in Ancient India*',
    sourceAnchor: 'B. R. Ambedkar, Revolution and Counter-Revolution in Ancient India (MS c. 1950s; BAWS Vol. 3)',
    stem: 'In his posthumously published manuscript *Revolution and Counter-Revolution in Ancient India*, what two historical movements does Ambedkar frame as the "Revolution" and the "Counter-Revolution"?',
    options: [
      'The Sepoy Mutiny of 1857 as the Revolution and British rule as the Counter-Revolution.',
      'The rise of Buddhism (abolishing *varṇa* and Vedic sacrifice) as the Revolution, and Pushyamitra Śuṅga’s Brahmanical restoration (*Manusmṛti* and *Bhagavad Gītā*) as the Counter-Revolution.',
      'The Indus Valley Civilization as the Revolution and the Mauryan Empire as the Counter-Revolution.',
      'Gandhism as the Revolution and the Constitutional Assembly as the Counter-Revolution.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Ambedkar’s grand philosophy of Indian history interprets Buddhism (culminating under Ashoka) as an egalitarian social-moral Revolution, followed by a violent Brahmanical Counter-Revolution (Pushyamitra Śuṅga’s coup, *Manusmṛti*, and the *Bhagavad Gītā*’s defense of *chaturvarnya*).',
    teachingTakeaway:
      'Indian history, for Ambedkar, is not a timeless spiritual unity—it is a protracted ideological struggle between Buddhist egalitarianism and Brahmanical hierarchy.',
    distractorAnalysis: {
      0: {
        trapName: 'Modern Colonial Framing',
        whyTempting: '1857 is often called the First War of Independence.',
        refutation: 'Ambedkar’s manuscript explicitly analyzes *Ancient India*.',
      },
      2: {
        trapName: 'Chronological Confusion',
        whyTempting: 'Both are ancient Indian eras.',
        refutation: 'Ambedkar celebrates the Mauryan/Ashokan era as the zenith of the Buddhist Revolution.',
      },
      3: {
        trapName: 'Total Inversion',
        whyTempting: 'Purely false.',
        refutation: 'Ambedkar viewed the Constitution as reviving egalitarian principles.',
      },
    },
  },
  {
    id: 'anl-q166',
    number: 166,
    tier: 'Basic',
    subfield: 'buddha-or-karl-marx',
    topic: 'Ambedkar’s Slogan: "Educate, Agitate, Organize"',
    sourceAnchor: 'B. R. Ambedkar, All-India Depressed Classes Conference (Nagpur, July 1942)',
    stem: 'What are the three imperatives in Ambedkar’s famous mobilizing maxim for the Dalit emancipation movement?',
    options: [
      '"Pray, Fast, Submit."',
      '"Educate, Agitate, Organize."',
      '"Withdraw, Isolate, Meditate."',
      '"Accumulate, Hoard, Dominate."',
    ],
    correctIndex: 1,
    correctExplanation:
      'In his July 1942 speech at Nagpur, Ambedkar gave the movement its enduring triad: "Educate, Agitate, Organize"—linking critical knowledge (*prajñā*), fearless moral protest, and collective solidarity (*saṅgha*).',
    teachingTakeaway:
      '"Educate, Agitate, Organize" translates Navayāna *Prajñā* and *Saṅgha* into civic political praxis.',
    distractorAnalysis: {
      0: {
        trapName: 'Quietist Submission',
        whyTempting: 'Purely false.',
        refutation: 'Ambedkar urged self-respect and active struggle.',
      },
      2: {
        trapName: 'Hermit Withdrawal',
        whyTempting: 'Purely false.',
        refutation: 'Ambedkar insisted on civic engagement.',
      },
      3: {
        trapName: 'Capitalist Caricature',
        whyTempting: 'Purely false.',
        refutation: 'Ambedkar’s aim was universal dignity, not domination.',
      },
    },
  },
  {
    id: 'anl-q167',
    number: 167,
    tier: 'Expert',
    subfield: 'buddha-or-karl-marx',
    topic: 'Why Ambedkar Rejected Both *Laissez-Faire* Capitalism and Totalitarian Communism',
    sourceAnchor: 'Ambedkar, States and Minorities (1947) & "Buddha or Karl Marx" (1956)',
    stem: 'How does Ambedkar’s "Buddhist-Constitutional Socialism" critique the liberal-capitalist concept of "freedom of contract"?',
    options: [
      'He argues that in a society of extreme economic and caste inequality, "freedom of contract" without state safeguards simply gives the strong the legal liberty to dictate exploitative terms to the weak.',
      'He argues that all contracts should be written in Pāli.',
      'He claims capitalists always pay higher wages than necessary.',
      'He proposes abolishing all courts of law.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In *States and Minorities*, Ambedkar exposes formal "liberty of contract" under severe inequality: a starving landless Dalit has no real bargaining power against a landlord—hence constitutional democracy must guarantee positive economic rights and curb private monopoly.',
    teachingTakeaway:
      'True liberty requires material and social conditions of non-domination, not merely formal non-interference.',
    distractorAnalysis: {
      1: {
        trapName: 'Linguistic Absurdity',
        whyTempting: 'Purely invented.',
        refutation: 'Ambedkar’s critique is economic and legal.',
      },
      2: {
        trapName: 'Market Utopianism',
        whyTempting: 'Purely false.',
        refutation: 'Ambedkar documented systemic wage and land exploitation.',
      },
      3: {
        trapName: 'Legal Nihilism',
        whyTempting: 'Purely false.',
        refutation: 'Ambedkar relied heavily on constitutional courts and fundamental rights.',
      },
    },
  },
  {
    id: 'anl-q168',
    number: 168,
    tier: 'Advanced',
    subfield: 'buddha-or-karl-marx',
    topic: 'Maitrī as the Ground of Constitutional Fraternity',
    sourceAnchor: 'Constituent Assembly Debates (Nov 25, 1949) & TBHD Book III',
    stem: 'In Ambedkar’s political philosophy, why is Fraternity (*Maitrī*) the indispensable link between Liberty and Equality?',
    options: [
      'Because without Fraternity (*Maitrī*), Liberty destroys Equality (the strong crush the weak) and forced Equality destroys Liberty (as in dictatorship).',
      'Because Fraternity means reserving all government posts for one’s own brothers.',
      'Because Liberty and Equality are naturally identical.',
      'Because Fraternity is only a monastic greeting.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Ambedkar explains in his Nov 25, 1949 speech and *TBHD* that Liberty and Equality are in tension unless mediated by Fraternity (*Maitrī*): a sense of common brotherhood that makes citizens willingly restrain greed and defend one another’s rights.',
    teachingTakeaway:
      'Fraternity (*Maitrī*) is the moral keystone of Ambedkar’s constitutional triad—without it, Liberty and Equality cannot coexist.',
    distractorAnalysis: {
      1: {
        trapName: 'Nepotistic Literalism',
        whyTempting: 'Takes "brotherhood" literally as nepotism.',
        refutation: 'Fraternity means universal civic solidarity across all castes and genders.',
      },
      2: {
        trapName: 'Harmonious Identity Fallacy',
        whyTempting: 'Assumes all good values automatically align.',
        refutation: 'Ambedkar explicitly noted the tension between unchecked liberty and material equality.',
      },
      3: {
        trapName: 'Ritual Trivialization',
        whyTempting: 'Purely false.',
        refutation: 'Fraternity is a foundational constitutional value in India’s Preamble.',
      },
    },
  },
  {
    id: 'anl-q169',
    number: 169,
    tier: 'Intermediate',
    subfield: 'buddha-or-karl-marx',
    topic: 'Vajjī Republic as Democratic Precedent',
    sourceAnchor: 'The Buddha and His Dhamma, Book II & Mahāparinibbāna Sutta (DN 16)',
    stem: 'Why did Ambedkar cite the ancient Licchavi/Vajjī confederacy and the Buddhist Sangha’s *saṅghakamma* procedures in the Constituent Assembly?',
    options: [
      'To prove that parliamentary democracy, motions, voting, and quorum rules had deep indigenous roots in ancient Buddhist India—contradicting claims that democracy was purely a Western import.',
      'To argue that India should become a hereditary monarchy.',
      'To abolish the Lok Sabha in favor of village panchayats.',
      'To prove that ancient India had no political institutions.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In his Nov 25, 1949 address, Ambedkar cited the *Vinaya*’s *saṅghakamma* rules (speaker, whip, resolutions, ballot voting, quorum) and the Buddhist republics to show Indians had practiced parliamentary democracy in the Buddha’s time before losing it to caste hierarchy.',
    teachingTakeaway:
      'Ambedkar recovers Buddhist *saṅghakamma* as India’s lost democratic heritage.',
    distractorAnalysis: {
      1: {
        trapName: 'Monarchist Inversion',
        whyTempting: 'Purely false.',
        refutation: 'The Vajjīs were a *gaṇa-saṅgha* (republic), not a monarchy.',
      },
      2: {
        trapName: 'Gandhian Gram-Swaraj Confusion',
        whyTempting: 'Gandhians favored village panchayats.',
        refutation: 'Ambedkar famously opposed romanticizing caste-ridden villages in the Constituent Assembly.',
      },
      3: {
        trapName: 'Historical Erasure',
        whyTempting: 'Purely false.',
        refutation: 'Ambedkar highlighted the sophistication of ancient Buddhist parliamentary procedure.',
      },
    },
  },
  {
    id: 'anl-q170',
    number: 170,
    tier: 'Expert',
    subfield: 'buddha-or-karl-marx',
    topic: 'Article 17 & Article 25: Legal Abolition of Untouchability vs. Conversion Rights',
    sourceAnchor: 'Constitution of India (1950), Articles 17 & 25; Ambedkar’s 1956 Nagpur Conversion',
    stem: 'How do Article 17 (abolishing untouchability) and Article 25 (freedom of conscience and religion) together reflect Ambedkar’s dual strategy?',
    options: [
      'Article 17 criminalizes the public practice of untouchability by law, while Article 25 protects the citizen’s right to renounce caste-religion altogether and embrace a new moral community like Buddhism.',
      'Article 17 mandates Hindu temple entry, while Article 25 forbids conversion.',
      'Article 17 applies only to monasteries, while Article 25 applies only to foreigners.',
      'Both articles were opposed by Ambedkar.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Ambedkar recognized that legal prohibition of untouchability (Article 17) is necessary to protect Dalits in public life, yet insufficient to eradicate caste-consciousness—hence Article 25’s protection of religious freedom (including conversion) remains vital for spiritual-psychological emancipation.',
    teachingTakeaway:
      'Law (Article 17) restrains external discrimination; conversion (Article 25) transforms inner identity and community.',
    distractorAnalysis: {
      1: {
        trapName: 'Anti-Conversion Error',
        whyTempting: 'Later state-level laws restricted conversion.',
        refutation: 'Article 25 explicitly protects the right to "profess, practise and propagate religion."',
      },
      2: {
        trapName: 'Jurisdictional Fabrication',
        whyTempting: 'Purely false.',
        refutation: 'Fundamental Rights apply across the Republic of India.',
      },
      3: {
        trapName: 'Authorship Inversion',
        whyTempting: 'Purely false.',
        refutation: 'Ambedkar was chief architect of the Constitution and championed both provisions.',
      },
    },
  },
  {
    id: 'anl-q171',
    number: 171,
    tier: 'Intermediate',
    subfield: 'buddha-or-karl-marx',
    topic: 'Why Ambedkar Preferred Parliamentary Democracy Over Leninist Vanguardism',
    sourceAnchor: 'Ambedkar, "Conditions Precedent for the Successful Working of Democracy" (1952)',
    stem: 'In his 1952 Poona District Law Library lecture on democracy, what did Ambedkar identify as essential conditions for parliamentary democracy to succeed without collapsing into dictatorship?',
    options: [
      'A one-party state with no opposition.',
      'Absence of glaring social inequalities, a strong constitutional opposition, equality in law and administration, and observance of constitutional morality.',
      'Replacing all elections with hereditary priesthoods.',
      'Banning all trade unions and newspapers.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Ambedkar outlined concrete institutional and moral conditions: dismantling extreme social/economic inequality, protecting a legitimate opposition, impartial administration, and cultivating constitutional morality and public conscience.',
    teachingTakeaway:
      'Democracy is not merely periodic voting; it requires structural equality and an ethical public culture.',
    distractorAnalysis: {
      0: {
        trapName: 'Single-Party Authoritarianism',
        whyTempting: 'Vanguardist states ban opposition.',
        refutation: 'Ambedkar insisted an active opposition is vital to democracy.',
      },
      2: {
        trapName: 'Theocratic Error',
        whyTempting: 'Purely false.',
        refutation: 'Ambedkar opposed hereditary priesthoods.',
      },
      3: {
        trapName: 'Censorship Error',
        whyTempting: 'Purely false.',
        refutation: 'Ambedkar founded newspapers (*Mooknayak, Bahishkrit Bharat, Janata, Prabuddha Bharat*) and defended labor unions.',
      },
    },
  },
  {
    id: 'anl-q172',
    number: 172,
    tier: 'Basic',
    subfield: 'buddha-or-karl-marx',
    topic: 'The Independent Labour Party (1936) & Scheduled Castes Federation (1942)',
    sourceAnchor: 'Ambedkar’s Political Organizations (1936–1956)',
    stem: 'Why did Ambedkar found the Independent Labour Party (ILP) in 1936 and later plan the Republican Party of India (RPI) in 1956?',
    options: [
      'To build a broad-based democratic alliance of oppressed castes, workers, and peasants committed to social justice and constitutional liberty.',
      'To support British colonial rule indefinitely.',
      'To restrict political participation exclusively to Brahmin landlords.',
      'To merge with the Hindu Mahasabha.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Both the ILP (1936) and the envisioned RPI (1956, named after the US Republican Party’s anti-slavery legacy and republican equality) sought to unite Dalits, *bahujans*, and working people around constitutional democracy and economic justice.',
    teachingTakeaway:
      'Ambedkar’s political parties aimed to broaden Dalit struggle into a universal coalition for social democracy.',
    distractorAnalysis: {
      1: {
        trapName: 'Loyalist Caricature',
        whyTempting: 'Opponents falsely smeared Ambedkar as pro-British.',
        refutation: 'Ambedkar demanded *Swaraj* for all Indians, including Dalits, at the Round Table Conferences.',
      },
      2: {
        trapName: 'Class/Caste Inversion',
        whyTempting: 'Purely false.',
        refutation: 'ILP fought *khoti* landlordism and industrial exploitation.',
      },
      3: {
        trapName: 'Ideological Contradiction',
        whyTempting: 'Purely false.',
        refutation: 'Ambedkar fiercely opposed Hindu communalism.',
      },
    },
  },
  {
    id: 'anl-q173',
    number: 173,
    tier: 'Expert',
    subfield: 'buddha-or-karl-marx',
    topic: 'Buddhist *Dāna* vs. Communist Expropriation',
    sourceAnchor: 'Ambedkar, "Buddha or Karl Marx" (BAWS Vol. 3)',
    stem: 'In "Buddha or Karl Marx," how does Ambedkar contrast the Buddhist Sangha’s economic ethos with forced communist expropriation?',
    options: [
      'The Buddha taught that lasting transformation of greed (*lobha/taṇhā*) requires voluntary moral awakening and *dāna* (generosity) alongside just institutions, whereas forced expropriation by terror breeds resentment and new oligarchies.',
      'The Buddha taught that only rich merchants can enter *Nibbāna*.',
      'Marx advocated voluntary *dāna* instead of revolution.',
      'Ambedkar argued that private greed is the highest Buddhist virtue.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Ambedkar argues that the Buddha targeted the *psychology of greed* (*lobha*/*taṇhā*)—transforming human hearts so people willingly share and renounce exploitation—whereas violent expropriation leaves greed intact and merely transfers coercive power to state commissars.',
    teachingTakeaway:
      'Without transforming *lobha* (greed) and *dosa* (hatred), seizing property merely replaces one ruling elite with another.',
    distractorAnalysis: {
      1: {
        trapName: 'Prosperity-Gospel Distortion',
        whyTempting: 'Purely false.',
        refutation: 'The Buddha praised *appicchatā* (contentment with few wishes) and welcomed the poorest into the Sangha.',
      },
      2: {
        trapName: 'Marxist Inversion',
        whyTempting: 'Purely false.',
        refutation: 'Marx mocked bourgeois philanthropy as a palliative.',
      },
      3: {
        trapName: 'Greed Inversion',
        whyTempting: 'Purely false.',
        refutation: '*Lobha* is one of the Three Poisons (*akusala-mūla*) in Buddhism.',
      },
    },
  },
  {
    id: 'anl-q174',
    number: 174,
    tier: 'Advanced',
    subfield: 'buddha-or-karl-marx',
    topic: 'Ambedkar on the *Cakkavatti*’s Responsibility for Poverty',
    sourceAnchor: 'The Buddha and His Dhamma, Book III & Cakkavatti-Sīhanāda Sutta (DN 26)',
    stem: 'What political-economic lesson does Ambedkar draw from the canonical *Cakkavatti-Sīhanāda* narrative regarding crime and social disorder?',
    options: [
      'That poverty is caused by past-life sins and should be ignored by the state.',
      'That destitution (*dāliddiya*) breeds theft, violence, and moral collapse—therefore the state has a duty to provide capital and livelihood to the poor rather than merely punishing them.',
      'That executing all poor citizens cures theft.',
      'That kings should abolish all agriculture.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In *DN 26*, when the king fails to give wealth to the destitute, poverty spreads, leading to theft, lying, and violence; harsher punishment only escalates bloodshed. Ambedkar uses this to ground a Buddhist welfare-state ethic.',
    teachingTakeaway:
      'Buddhism’s *Cakkavatti* ideal locates the root of social disorder in unaddressed economic destitution, not innate criminality.',
    distractorAnalysis: {
      0: {
        trapName: 'Karma-Fatalism Trap',
        whyTempting: 'Fatalistic readings blame poverty on past karma.',
        refutation: 'The sutta explicitly blames the ruler’s failure to distribute resources.',
      },
      2: {
        trapName: 'Draconian Inversion',
        whyTempting: 'In the sutta, the king initially tries execution, which backfires.',
        refutation: 'Execution escalates violence; economic provision restores peace.',
      },
      3: {
        trapName: 'Anti-Agrarian Absurdity',
        whyTempting: 'Purely invented.',
        refutation: 'The suttas commend supporting farmers with seed and fodder.',
      },
    },
  },
  {
    id: 'anl-q175',
    number: 175,
    tier: 'Intermediate',
    subfield: 'buddha-or-karl-marx',
    topic: 'Why Ambedkar’s Buddhism Is Not "Opium of the People"',
    sourceAnchor: 'Ambedkar, "Buddha or Karl Marx" & The Buddha and His Dhamma, Book III',
    stem: 'How does Ambedkar respond to Marx’s famous dictum that "religion is the opium of the people"?',
    options: [
      'He agrees that *theistic, fatalistic religion* (which promises heaven while justifying earthly misery) acts as opium—but argues the Buddha’s *Dhamma* is the opposite: an awakening to human agency and social justice.',
      'He argues that opium was a sacred Buddhist sacrament.',
      'He claims Marx was praising religion as a helpful painkiller.',
      'He denies that any religion has ever justified oppression.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Ambedkar concedes Marx’s critique insofar as it applies to *Religion* (God, soul, fate, priestly pacification), which indeed drugs the oppressed. But *Dhamma*—by rejecting fatalism, caste, and other-worldly escape—empowers the oppressed to transform this world.',
    teachingTakeaway:
      'Ambedkar’s distinction between *Religion* and *Dhamma* directly answers Marx’s critique of religion.',
    distractorAnalysis: {
      1: {
        trapName: 'Literalist Absurdity',
        whyTempting: 'Purely invented.',
        refutation: 'The Fifth Precept forbids intoxicants.',
      },
      2: {
        trapName: 'Marx Misreading',
        whyTempting: 'Marx’s full quote calls religion "the sigh of the oppressed creature... the opium of the people."',
        refutation: 'Marx viewed religion as an illusory consolation that must be overcome.',
      },
      3: {
        trapName: 'Apologetic Denial',
        whyTempting: 'Purely false.',
        refutation: 'Ambedkar spent his life documenting how Brahmanical religion justified caste oppression.',
      },
    },
  },
  {
    id: 'anl-q176',
    number: 176,
    tier: 'Expert',
    subfield: 'buddha-or-karl-marx',
    topic: 'Constitutional Guarantees vs. Moral Conscience',
    sourceAnchor: 'Ambedkar, "Ranade, Gandhi and Jinnah" (1943) & Constituent Assembly Debates',
    stem: 'In his 1943 address "Ranade, Gandhi and Jinnah" and later constitutional speeches, how did Ambedkar formulate the relationship between law and public morality?',
    options: [
      'Law alone can cure every social evil without any change in public conscience.',
      'Public conscience is irrelevant once a constitution is printed.',
      'Rights are protected ultimately not by parchment alone, but by the social and moral conscience of the community; where public conscience opposes law, law is rendered impotent.',
      'Morality should replace all written constitutions.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Ambedkar famously observed that "rights are protected not by law but by the social and moral conscience of society." If society is hostile to equality (as under caste), even the best constitutional laws will be sabotaged in enforcement—hence *Dhamma* must transform social conscience.',
    teachingTakeaway:
      'Constitutional law and *Saddhamma* are mutually indispensable: law provides structural protection, *Dhamma* cultivates the conscience to uphold it.',
    distractorAnalysis: {
      0: {
        trapName: 'Legal Formalism Trap',
        whyTempting: 'Ambedkar was a brilliant jurist, so readers assume he trusted law alone.',
        refutation: 'Ambedkar repeatedly warned against fetishizing legal texts without social reform.',
      },
      1: {
        trapName: 'Cynical Positivism',
        whyTempting: 'Purely false.',
        refutation: 'Ambedkar insisted social conscience is the ultimate guarantor of rights.',
      },
      3: {
        trapName: 'Anti-Legal Romanticism',
        whyTempting: 'Purely false.',
        refutation: 'Ambedkar insisted on enforceable fundamental rights and constitutional remedies.',
      },
    },
  },
  {
    id: 'anl-q177',
    number: 177,
    tier: 'Advanced',
    subfield: 'contemporary-navayana-debate',
    topic: 'Is Navayāna a "Fourth Yāna"?',
    sourceAnchor: 'B. R. Ambedkar, Press Conference (Nagpur, Oct 13, 1956) & Contemporary Scholarship',
    stem: 'Why did Ambedkar describe his 1956 movement as *Navayāna* ("New Vehicle") in his October 13, 1956 Nagpur press conference?',
    options: [
      'To distinguish his socially engaged, rationalist, anti-caste Buddhism from sectarian splits between Hīnayāna and Mahāyāna—while remaining rooted in the Buddha’s core *Dhamma*.',
      'To claim he had invented a brand-new religion unrelated to Siddhārtha Gautama.',
      'To declare himself a Mahāyāna Bodhisattva superior to the Buddha.',
      'To merge Buddhism with Shaiva Siddhānta.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Asked by journalists on Oct 13, 1956 whether he was adopting Hīnayāna or Mahāyāna, Ambedkar replied that his Buddhism was neither sectarian camp—it was *Navayāna* (Neo-Buddhism / New Vehicle), returning to the original ethical, anti-caste spirit of the Buddha for the modern world.',
    teachingTakeaway:
      '*Navayāna* signals post-sectarian renewal: drawing on early Pāli ethics and Mahāyāna compassion without sectarian dogmatism.',
    distractorAnalysis: {
      1: {
        trapName: 'Non-Buddhist Discontinuity Trap',
        whyTempting: 'Orthodox critics sometimes claim Navayāna is not Buddhism.',
        refutation: 'Ambedkar took traditional *Tiśaraṇa* and *Pañcaśīla* from U Chandramani and rooted TBHD in the Pāli canon.',
      },
      2: {
        trapName: 'Egoistic Distortion',
        whyTempting: 'Purely false.',
        refutation: 'Ambedkar humbly took refuge in the Buddha, Dhamma, and Sangha.',
      },
      3: {
        trapName: 'Syncretic Error',
        whyTempting: 'Purely false.',
        refutation: 'Vows 1–3 explicitly renounce Hindu deities.',
      },
    },
  },
  {
    id: 'anl-q178',
    number: 178,
    tier: 'Expert',
    subfield: 'contemporary-navayana-debate',
    topic: 'Traditionalist Theravāda Critiques of TBHD',
    sourceAnchor: 'Maha Bodhi Journal Review (1959) & Bhikkhu Sangharakshita, Ambedkar and Buddhism (1986)',
    stem: 'What was the main criticism leveled by conservative Theravāda reviewers (such as the 1959 *Maha Bodhi* journal review) against Ambedkar’s *The Buddha and His Dhamma*?',
    options: [
      'That Ambedkar’s rejection of literal past-life *karma*/*rebirth* and his re-narration of the Four Noble Truths departed from orthodox Theravāda commentary (*Visuddhimagga*).',
      'That Ambedkar included too many Sanskrit Vedic hymns in TBHD.',
      'That Ambedkar refused to mention the Pāli canon.',
      'That Ambedkar’s prose was written in classical Tibetan.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Conservative Theravāda reviewers accused TBHD of being "Ambedkar’s Buddhism" rather than orthodox Theravāda because he rejected literal transmigration, questioned monastic quietism, and reframed *dukkha* socially. Later scholars and Sangharakshita defended Ambedkar’s hermeneutic as a legitimate modern *yāna*.',
    teachingTakeaway:
      'The *Maha Bodhi* debate highlights the core tension between commentarial orthodoxy and Ambedkar’s emancipatory hermeneutics.',
    distractorAnalysis: {
      1: {
        trapName: 'Vedic Confusion',
        whyTempting: 'Purely false.',
        refutation: 'TBHD excludes Vedic hymns.',
      },
      2: {
        trapName: 'Canonical Erasure Error',
        whyTempting: 'Purely false.',
        refutation: 'TBHD is built overwhelmingly from Pāli Nikāya material.',
      },
      3: {
        trapName: 'Language Fabrication',
        whyTempting: 'Purely false.',
        refutation: 'Ambedkar wrote TBHD in English.',
      },
    },
  },
  {
    id: 'anl-q179',
    number: 179,
    tier: 'Intermediate',
    subfield: 'contemporary-navayana-debate',
    topic: 'Eleanor Zelliot’s Scholarship on the Ambedkar Movement',
    sourceAnchor: 'Eleanor Zelliot, From Untouchable to Dalit: Essays on the Ambedkar Movement (1992)',
    stem: 'In Eleanor Zelliot’s landmark historical studies (*From Untouchable to Dalit*), what cultural and psychological transformation did she document among Maharashtra’s Mahār converts after 1956?',
    options: [
      'A rapid return to hereditary village *balutedari* duties.',
      'A dramatic surge in literacy, self-respect, rejection of caste-degrading labor, and an explosion of Dalit literature and Buddhist *vihāra* building.',
      'Total emigration of all Dalit Buddhists to Sri Lanka.',
      'Abandonment of constitutional politics.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Zelliot’s fieldwork documented how the 1956 conversion catalyzed psychological liberation, abandonment of demeaning traditional duties (like dragging dead cattle), educational mobilization, and the birth of modern Marathi Dalit literature and *vihāra* culture.',
    teachingTakeaway:
      'Post-1956 Dalit Buddhism proved its transformative power empirically in education, dignity, and cultural creativity.',
    distractorAnalysis: {
      0: {
        trapName: 'Reversal of History',
        whyTempting: 'Purely false.',
        refutation: 'Converts famously refused hereditary *mahārki*/*balutedari* servitude.',
      },
      2: {
        trapName: 'Migration Fabrication',
        whyTempting: 'Purely invented.',
        refutation: 'Converts remained in India to transform Indian society.',
      },
      3: {
        trapName: 'Apolitical Error',
        whyTempting: 'Purely false.',
        refutation: 'Dalit Buddhists remained deeply active in constitutional and electoral politics.',
      },
    },
  },
  {
    id: 'anl-q180',
    number: 180,
    tier: 'Advanced',
    subfield: 'contemporary-navayana-debate',
    topic: 'Gary Tartakov on Dalit-Buddhist Visual Culture & Architecture',
    sourceAnchor: 'Gary Michael Tartakov, "Art and Identity: The Rise of a New Buddhist Imagery" (1990)',
    stem: 'What distinctive feature of contemporary Dalit-Buddhist visual and architectural culture did art historian Gary Tartakov analyze?',
    options: [
      'The exclusive use of medieval Tantric wrathful deities in Dalit *vihāras*.',
      'A modern, civic-rationalist iconography pairing the historical Buddha with Ambedkar (often holding the Constitution) and *aśoka-cakra* stupa motifs in community *vihāras*.',
      'The complete ban on all images of the Buddha or Ambedkar.',
      'Copying Victorian Gothic cathedral spires.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Tartakov showed how Dalit-Buddhist communities forged an original visual idiom—placing the serene, human Buddha alongside Ambedkar in a blue suit holding the Constitution—representing spiritual and civic liberation side by side.',
    teachingTakeaway:
      'Navayāna visual culture bridges ancient Buddhist symbolism (Sarnath Lion Capital, *Dhammacakka*) with modern constitutional emancipation.',
    distractorAnalysis: {
      0: {
        trapName: 'Tantric Misattribution',
        whyTempting: 'Vajrayāna uses wrathful deities.',
        refutation: 'Dalit *vihāras* favor calm historical Buddha imagery and Ambedkar portraits.',
      },
      2: {
        trapName: 'Aniconism Error',
        whyTempting: 'Early Buddhism had aniconic phases.',
        refutation: 'Dalit *vihāras* actively use Buddha statues and Ambedkar imagery.',
      },
      3: {
        trapName: 'Architectural Confusion',
        whyTempting: 'Purely invented.',
        refutation: 'Dalit *vihāras* draw on Sanchi/Ajanta/Deekshabhoomi stupa motifs.',
      },
    },
  },
  {
    id: 'anl-q181',
    number: 181,
    tier: 'Expert',
    subfield: 'contemporary-navayana-debate',
    topic: 'Valerian Rodrigues & Pradeep Gokhale on Navayāna Philosophy',
    sourceAnchor: 'Valerian Rodrigues, The Essential Writings of B. R. Ambedkar (2002); Pradeep Gokhale (ed.), The Radical in Ambedkar (2018)',
    stem: 'How do contemporary Indian philosophers like Valerian Rodrigues and Pradeep Gokhale evaluate Ambedkar’s *Navayāna* in relation to classical Buddhist philosophy?',
    options: [
      'As an accidental misunderstanding caused by poor English.',
      'As a deliberate, philosophically coherent reconstruction—comparable to Mahāyāna’s own creative reinterpretation of early Buddhism—that foregrounds social *dukkha* and democratic *maitrī*.',
      'As a branch of orthodox Advaita Vedānta.',
      'As a rejection of all ethics.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Rodrigues and Gokhale argue that just as Nāgārjuna and Mahāyāna thinkers creatively reinterpreted early *Nikāya* teachings for new philosophical horizons, Ambedkar’s *Navayāna* is a rigorous modern philosophical hermeneutic centering social justice and rational ethics.',
    teachingTakeaway:
      'Buddhism has always evolved through *yāna*-level hermeneutic renewals; *Navayāna* is the modern emancipatory chapter of that history.',
    distractorAnalysis: {
      0: {
        trapName: 'Condescending Misreading',
        whyTempting: 'Early critics dismissed Ambedkar’s edits as amateurish.',
        refutation: 'Ambedkar explicitly stated and defended his four hermeneutic problems in the Introduction to TBHD.',
      },
      2: {
        trapName: 'Vedāntic Co-optation',
        whyTempting: 'Purely false.',
        refutation: 'Ambedkar sharply opposed Advaita’s *Ātman*/*Brahman* metaphysics.',
      },
      3: {
        trapName: 'Nihilist Distortion',
        whyTempting: 'Purely false.',
        refutation: 'Ambedkar’s *Navayāna* places ethics (*sīla* and *maitrī*) at the very center.',
      },
    },
  },
  {
    id: 'anl-q182',
    number: 182,
    tier: 'Intermediate',
    subfield: 'contemporary-navayana-debate',
    topic: 'Gail Omvedt’s *Buddhism in India: Challenging Brahmanism and Caste*',
    sourceAnchor: 'Gail Omvedt, Buddhism in India: Challenging Brahmanism and Caste (2003)',
    stem: 'In *Buddhism in India: Challenging Brahmanism and Caste* (2003), what historical continuity does Gail Omvedt trace from the Buddha through Jotirao Phule to Ambedkar?',
    options: [
      'A continuous non-Brahmanical, anti-caste, egalitarian cultural tradition—from Śramaṇa/Buddhist egalitarianism to Phule’s *Satyashodhak* movement and Ambedkar’s *Navayāna*.',
      'A continuous defense of Vedic ritualism.',
      'A purely European Enlightenment tradition with no Indian antecedents.',
      'A lineage of monastic celibacy hostile to all social reform.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Omvedt situates Ambedkar’s 1956 conversion within a two-and-a-half-millennium anti-caste counter-culture—linking early Buddhism, *Bhakti* radicals like Kabir/Tukaram, Phule, and Iyothee Thass to modern Dalit Buddhism.',
    teachingTakeaway:
      'Omvedt shows that Ambedkar’s *Navayāna* is deeply rooted in India’s long anti-Brahmanical emancipatory lineage.',
    distractorAnalysis: {
      1: {
        trapName: 'Brahmanical Inversion',
        whyTempting: 'Purely false.',
        refutation: 'Omvedt’s book explicitly analyzes the *challenge* to Brahmanism.',
      },
      2: {
        trapName: 'Eurocentric Erasure',
        whyTempting: 'Some critics call Ambedkar wholly Westernized.',
        refutation: 'Omvedt highlights deep indigenous anti-caste roots.',
      },
      3: {
        trapName: 'Quietist Error',
        whyTempting: 'Purely false.',
        refutation: 'Phule and Ambedkar were foremost social revolutionaries.',
      },
    },
  },
  {
    id: 'anl-q183',
    number: 183,
    tier: 'Basic',
    subfield: 'contemporary-navayana-debate',
    topic: 'Deekshabhoomi (Nagpur) & Chaityabhoomi (Mumbai) as Sacred Civic Spaces',
    sourceAnchor: 'Contemporary Dalit-Buddhist Pilgrimage & Liturgy',
    stem: 'What do Deekshabhoomi (Nagpur) and Chaityabhoomi (Mumbai) commemorate in contemporary Dalit-Buddhist life?',
    options: [
      'Deekshabhoomi commemorates the October 14, 1956 Dhamma-conversion; Chaityabhoomi commemorates Ambedkar’s Mahāparinirvāṇa (December 6, 1956).',
      'Both are medieval Hindu temples dedicated to Viṣṇu.',
      'Deekshabhoomi is where the Vedas were compiled.',
      'Chaityabhoomi is the birthplace of Karl Marx.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Every October 14 (Dhammachakra Pravartan Din) and December 6 (Mahāparinirvāṇa Din), millions of Dalit-Buddhists gather peacefully at Deekshabhoomi in Nagpur and Chaityabhoomi in Dadar, Mumbai—forming India’s largest egalitarian civic-spiritual pilgrimages.',
    teachingTakeaway:
      'Deekshabhoomi and Chaityabhoomi anchor Navayāna’s sacred geography in historical emancipation rather than mythological miracles.',
    distractorAnalysis: {
      1: {
        trapName: 'Hindu Temple Misattribution',
        whyTempting: 'Purely false.',
        refutation: 'Both are Buddhist stupa-memorials.',
      },
      2: {
        trapName: 'Vedic Anachronism',
        whyTempting: 'Purely false.',
        refutation: 'Deekshabhoomi is the 1956 conversion ground.',
      },
      3: {
        trapName: 'Biographical Absurdity',
        whyTempting: 'Purely invented.',
        refutation: 'Marx was born in Trier, Germany.',
      },
    },
  },
  {
    id: 'anl-q184',
    number: 184,
    tier: 'Expert',
    subfield: 'contemporary-navayana-debate',
    topic: 'Dalit Women’s *Buddha-Vandanā* and Feminist Navayāna Praxis',
    sourceAnchor: 'Sharmila Rege, Writing Caste/Writing Gender (2006) & Dalit Buddhist Ethnographies',
    stem: 'How have contemporary Dalit feminist scholars and practitioners (such as Sharmila Rege and Maharashtrian *mahilā maṇḍals*) engaged with Navayāna Buddhism?',
    options: [
      'By using *Buddha-vandanā* gatherings, *Therīgāthā* models, and Ambedkar’s 22 Vows to challenge both Brahmanical patriarchy and intra-community male dominance.',
      'By advocating the restoration of *sati* and child marriage.',
      'By barring women from entering Buddhist *vihāras*.',
      'By rejecting education for girls.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Dalit feminist scholarship and grassroots women’s *mahilā maṇḍals* celebrate Buddhism’s egalitarian space—replacing patriarchal Hindu fasts (*vaṭ-sāvitrī*, *karvā chauth*) with *pañcaśīla* ceremonies, *Therīgāthā* inspiration, and Ambedkar’s Hindu Code Bill legacy.',
    teachingTakeaway:
      'For Dalit women, Navayāna Buddhism is a lived daily liberation from patriarchal ritual fasting and caste-endogamous control.',
    distractorAnalysis: {
      1: {
        trapName: 'Patriarchal Inversion',
        whyTempting: 'Purely false.',
        refutation: 'Ambedkar fiercely opposed *sati* and enforced widowhood in 1916.',
      },
      2: {
        trapName: 'Exclusionary Fabrication',
        whyTempting: 'Purely false.',
        refutation: 'Women lead *vandanā* and community organizing in Dalit *vihāras*.',
      },
      3: {
        trapName: 'Anti-Education Error',
        whyTempting: 'Purely false.',
        refutation: 'Savitribai Phule and Ambedkarite Buddhism champion universal women’s education.',
      },
    },
  },
  {
    id: 'anl-q185',
    number: 185,
    tier: 'Advanced',
    subfield: 'contemporary-navayana-debate',
    topic: 'The 1950 Presidential Order & Scheduled Caste Buddhist Quota Struggle (1956–1990)',
    sourceAnchor: 'Constitution (Scheduled Castes) Order, 1950 & 1990 Amendment',
    stem: 'What constitutional anomaly did Dalits who converted to Buddhism in 1956 face until 1990 regarding Scheduled Caste (SC) affirmative action?',
    options: [
      'Under Paragraph 3 of the 1950 Presidential Order, SC status was restricted to Hindus (later extended to Sikhs in 1956), temporarily stripping Dalit converts to Buddhism of SC reservations until the 1990 amendment.',
      'Buddhists were given triple parliamentary seats automatically in 1950.',
      'The 1950 Order banned Hindus from voting.',
      'Buddhists were deported to Burma.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Paragraph 3 of the Constitution (Scheduled Castes) Order 1950 excluded non-Hindus from SC status; Sikhs were included in 1956, but Neo-Buddhists lost SC benefits upon conversion until V. P. Singh’s government amended the Order in May 1990 (on Ambedkar’s birth centenary).',
    teachingTakeaway:
      'Despite losing SC reservation benefits for 34 years (1956–1990), millions of Dalits remained steadfastly Buddhist—refuting claims of "material opportunism."',
    distractorAnalysis: {
      1: {
        trapName: 'Privilege Fabrication',
        whyTempting: 'Purely invented.',
        refutation: 'Converts actually *lost* SC reservations between 1956 and 1990.',
      },
      2: {
        trapName: 'Franchise Fabrication',
        whyTempting: 'Purely false.',
        refutation: 'Universal adult franchise applied to all citizens.',
      },
      3: {
        trapName: 'Deportation Myth',
        whyTempting: 'Purely false.',
        refutation: 'No such deportation occurred.',
      },
    },
  },
  {
    id: 'anl-q186',
    number: 186,
    tier: 'Intermediate',
    subfield: 'contemporary-navayana-debate',
    topic: 'Global Engaged Buddhism & Navayāna’s Distinctiveness',
    sourceAnchor: 'Christopher Queen & Sallie King (eds.), Engaged Buddhism: Buddhist Liberation Movements in Asia (1996)',
    stem: 'In Christopher Queen’s comparative study of Engaged Buddhism, what makes Ambedkar’s Navayāna distinct among twentieth-century Asian Buddhist movements?',
    options: [
      'It is a mass, subaltern, anti-caste liberation movement led from below by the historically oppressed, rather than a middle-class monastic or nationalist revival.',
      'It forbids any engagement with politics or law.',
      'It was founded by Japanese Zen samurai.',
      'It rejects all forms of social equality.',
    ],
    correctIndex: 0,
    correctExplanation:
      'While Sri Lankan, Thai, and Vietnamese Engaged Buddhism often emerged through monastic intellectuals or middle-class reformers, Ambedkar’s Navayāna is uniquely a mass emancipatory movement of ex-untouchables dismantling hereditary hierarchy.',
    teachingTakeaway:
      'Navayāna expands global "Engaged Buddhism" beyond charity or mindfulness into structural anti-caste liberation.',
    distractorAnalysis: {
      1: {
        trapName: 'Quietist Inversion',
        whyTempting: 'Purely false.',
        refutation: 'Navayāna is explicitly civic and political.',
      },
      2: {
        trapName: 'Geographic/Historical Error',
        whyTempting: 'Purely false.',
        refutation: 'Navayāna emerged in India under Ambedkar.',
      },
      3: {
        trapName: 'Egalitarian Inversion',
        whyTempting: 'Purely false.',
        refutation: 'Equality is Navayāna’s foundational vow (Vows 9–10).',
      },
    },
  },
  {
    id: 'anl-q187',
    number: 187,
    tier: 'Expert',
    subfield: 'contemporary-navayana-debate',
    topic: 'Vipassanā Meditation vs. Ambedkarite Social Praxis',
    sourceAnchor: 'Johannes Beltz, Mahar, Buddhist and Dalit (2005) & Contemporary Debates',
    stem: 'What nuanced debate exists in contemporary Maharashtra between S. N. Goenka’s Vipassanā movement and grassroots Ambedkarite Buddhist organizations?',
    options: [
      'Some Ambedkarite activists worry that an exclusively inward, apolitical focus on Vipassanā meditation risks depoliticizing Dalit struggle, while others integrate Vipassanā as inner *citta-pariyodapana* alongside social activism.',
      'Goenka banned all Dalits from meditation centers.',
      'Ambedkarite Buddhists forbid sitting quietly or breathing mindfully.',
      'Vipassanā requires worshipping Brahmā and Viṣṇu.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Scholars like Johannes Beltz document both fruitful convergence (many Dalit Buddhists practice Vipassanā for mental clarity) and constructive tension: Ambedkarite activists insist inner meditation must never replace collective struggle against caste injustice.',
    teachingTakeaway:
      'Navayāna’s perennial balance: inner mental purification (*citta-pariyodapana*) must empower, not eclipse, outer social transformation.',
    distractorAnalysis: {
      1: {
        trapName: 'Exclusionary Fabrication',
        whyTempting: 'Purely false.',
        refutation: 'Vipassanā centers are open to all regardless of caste.',
      },
      2: {
        trapName: 'Anti-Meditation Caricature',
        whyTempting: 'Critics sometimes claim Navayāna ignores meditation.',
        refutation: 'TBHD explicitly affirms mental cultivation (*samādhi* and mindfulness) alongside social ethics.',
      },
      3: {
        trapName: 'Theistic Confusion',
        whyTempting: 'Purely false.',
        refutation: 'Vipassanā is non-theistic.',
      },
    },
  },
  {
    id: 'anl-q188',
    number: 188,
    tier: 'Intermediate',
    subfield: 'contemporary-navayana-debate',
    topic: 'Post-1956 *Bauddha* Weddings & Funerals Without Brahmins',
    sourceAnchor: 'B. R. Ambedkar, Bauddha Pūjā Pāṭh & Contemporary Dalit-Buddhist Liturgy',
    stem: 'How did Dalit-Buddhist communities operationalize Vow 8 ("I shall not allow any ceremonies to be performed by Brahmins") in daily family life?',
    options: [
      'By eliminating marriages and funerals altogether.',
      'By developing vernacular and Pāli *Bauddha* rites—performed by community elders or *bhikkhus*—centered on *Tiśaraṇa*, *Pañcaśīla*, the 22 Vows, and egalitarian mutual consent.',
      'By hiring Christian pastors for all ceremonies.',
      'By performing secret Vedic fire sacrifices at night.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Inexpensive, dignified Buddhist life-cycle manuals (*Bauddha Pūjā Pāṭh* / *Dhammadīkṣā* guides) enabled families to conduct weddings (without dowry or priestly Sanskrit) and memorials using *Tiśaraṇa*, *Pañcaśīla*, and *Maitrī* chants.',
    teachingTakeaway:
      'Ritual autonomy is crucial to social autonomy: Vow 8 succeeded because communities built accessible, dignified Buddhist alternatives.',
    distractorAnalysis: {
      0: {
        trapName: 'Ceremonial Nihilism',
        whyTempting: 'Purely false.',
        refutation: 'Communities created vibrant new Buddhist ceremonies.',
      },
      2: {
        trapName: 'Tradition Substitution',
        whyTempting: 'Purely false.',
        refutation: 'The rites are distinctly Buddhist.',
      },
      3: {
        trapName: 'Syncretic Inversion',
        whyTempting: 'Purely false.',
        refutation: 'Vows 6–8 explicitly broke with Vedic fire and priestly rites.',
      },
    },
  },
  {
    id: 'anl-q189',
    number: 189,
    tier: 'Basic',
    subfield: 'contemporary-navayana-debate',
    topic: 'Suhasini & *Bhīmgīt* (Songs of Bhim and Buddha)',
    sourceAnchor: 'Contemporary Dalit-Buddhist Popular Culture (Maharashtra & North India)',
    stem: 'What role do *Bhīmgīt* and *Buddhagīt* (devotional-emancipatory songs) play in contemporary Dalit-Buddhist communities?',
    options: [
      'They transmit Ambedkar’s philosophy, the Buddha’s life story, and anti-caste pride orally across generations—especially among non-literate elders and youth.',
      'They are state-mandated military marches.',
      'They are chanted exclusively in classical Tibetan.',
      'They praise the *Manusmṛti*.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Singers like Vaman Kardak, Prahlad Shinde, and countless local *shāhīrs* (folk poets) turned *Annihilation of Caste* and *The Buddha and His Dhamma* into unforgettable Marathi and Hindi songs, making Navayāna philosophy a living popular culture.',
    teachingTakeaway:
      'Philosophy in Dalit Buddhism lives not only in books, but in *shāhīrī* music, street processions, and collective *vandanā*.',
    distractorAnalysis: {
      1: {
        trapName: 'Statist Mischaracterization',
        whyTempting: 'Purely false.',
        refutation: 'They are grassroots community songs.',
      },
      2: {
        trapName: 'Linguistic Error',
        whyTempting: 'Purely false.',
        refutation: 'They are sung in Marathi, Hindi, Tamil, Telugu, and regional vernaculars.',
      },
      3: {
        trapName: 'Ideological Inversion',
        whyTempting: 'Purely false.',
        refutation: 'They celebrate equality and critique caste.',
      },
    },
  },
  {
    id: 'anl-q190',
    number: 190,
    tier: 'Expert',
    subfield: 'contemporary-navayana-debate',
    topic: 'Aakash Singh Rathore’s *Ambedkar’s Preamble* & Political Theology',
    sourceAnchor: 'Aakash Singh Rathore, Ambedkar’s Preamble: A Secret History of the Constitution of India (2020)',
    stem: 'In recent scholarship such as Aakash Singh Rathore’s *Ambedkar’s Preamble*, how is the relationship between Ambedkar’s constitutionalism and his Buddhist *Dhamma* framed?',
    options: [
      'As two unrelated phases of his life that contradict each other.',
      'As a deeply unified philosophical project in which the Preamble’s Justice, Liberty, Equality, and Fraternity are the civic-constitutional expression of *Prajñā*, *Karuṇā*, *Śīla*, and *Maitrī*.',
      'As an attempt to establish a Buddhist monarchy in India.',
      'As a secret defense of *chaturvarnya*.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Contemporary political theorists (Rathore, Rodrigues, Soumyabrata Choudhury) show that Ambedkar’s constitutionalism and his Buddhism share one ethical architecture: *Fraternity* = *Maitrī*, *Equality* = anti-caste *Saddhamma*, and *Liberty* = *Attadīpo bhava*.',
    teachingTakeaway:
      'There is no "early secular Ambedkar" vs. "late religious Ambedkar": the Constitution and *The Buddha and His Dhamma* are twin expressions of one emancipatory vision.',
    distractorAnalysis: {
      0: {
        trapName: 'Two-Ambedkars Fallacy',
        whyTempting: 'Secularists sometimes treat 1956 as a sudden rupture with his constitutional work.',
        refutation: 'Ambedkar himself linked Liberty, Equality, and Fraternity to the Buddha in 1954.',
      },
      2: {
        trapName: 'Monarchist Error',
        whyTempting: 'Purely false.',
        refutation: 'Ambedkar was a lifelong republican democrat.',
      },
      3: {
        trapName: 'Inversion',
        whyTempting: 'Purely false.',
        refutation: 'Both projects aim to annihilate caste.',
      },
    },
  },
  {
    id: 'anl-q191',
    number: 191,
    tier: 'Advanced',
    subfield: 'contemporary-navayana-debate',
    topic: 'Navayāna vs. Hindu Nationalist Co-optation of the Buddha',
    sourceAnchor: '22 Vows (Vow 5) & Contemporary Indian Ideological Debates',
    stem: 'How does Ambedkar’s *Navayāna* (especially Vow 5 and *Revolution and Counter-Revolution*) directly challenge modern Hindu-nationalist narratives that portray Buddhism as merely a "reformist branch of Hinduism"?',
    options: [
      'By demonstrating that the Buddha rejected Vedic infallibility, *Īśvara*, *Ātman*, *yajña*, and *chaturvarnya*—constituting an autonomous, anti-Brahmanical philosophical revolution.',
      'By agreeing that the Buddha was the ninth *avatāra* of Viṣṇu.',
      'By claiming the Buddha wrote the *Manusmṛti*.',
      'By abandoning the Pāli canon.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Ambedkar anticipated and blocked Hindu assimilationism: Vow 5 explicitly rejects the Buddha-as-Viṣṇu-*avatāra* myth, and *TBHD* Book III systematically shows that Buddhism’s core tenets (*anattā*, *anicca*, anti-*varṇa*, anti-Veda) are incompatible with orthodox Hinduism.',
    teachingTakeaway:
      'Navayāna insists on Buddhism’s doctrinal and historical independence from Brahmanism.',
    distractorAnalysis: {
      1: {
        trapName: 'Avatāra Co-optation Trap',
        whyTempting: 'This is the exact Purāṇic claim Ambedkar fought.',
        refutation: 'Vow 5 explicitly calls this claim "false and mischievous propaganda."',
      },
      2: {
        trapName: 'Authorship Absurdity',
        whyTempting: 'Purely false.',
        refutation: 'Ambedkar burned *Manusmṛti* in 1927 as the antithesis of Buddhism.',
      },
      3: {
        trapName: 'Canonical Inversion',
        whyTempting: 'Purely false.',
        refutation: 'Ambedkar drew deeply on the Pāli canon.',
      },
    },
  },
  {
    id: 'anl-q192',
    number: 192,
    tier: 'Intermediate',
    subfield: 'contemporary-navayana-debate',
    topic: 'Ecological & Anti-Consumerist Potential of Navayāna',
    sourceAnchor: 'The Buddha and His Dhamma, Book III & Contemporary Dalit Ecophilosophy',
    stem: 'How do contemporary eco-philosophers connect Ambedkar’s *Navayāna* to environmental justice?',
    options: [
      'By linking the Buddha’s critique of *taṇhā* (unlimited craving) and *hiṁsā* with Ambedkar’s critique of caste-based environmental labor (manual scavenging, landlessness, water exclusion).',
      'By arguing that industrial pollution affects all castes equally and requires no social justice.',
      'By demanding that Dalits perform Vedic fire sacrifices to purify rivers.',
      'By rejecting all modern science.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Contemporary Dalit-Buddhist ecophilosophy highlights how Ambedkar’s own struggles (like the 1927 Mahad Satyagraha for public water) and the Buddha’s *Maitrī* toward all beings unite ecological sustainability with anti-caste environmental justice.',
    teachingTakeaway:
      'In India, access to clean water, land, and non-degrading work is simultaneously an ecological and an anti-caste issue.',
    distractorAnalysis: {
      1: {
        trapName: 'Caste-Blind Ecology Error',
        whyTempting: 'Mainstream environmentalism often ignores caste.',
        refutation: 'Dalit communities disproportionately bear toxic sanitation labor and water exclusion.',
      },
      2: {
        trapName: 'Vedic Ritual Error',
        whyTempting: 'Purely false.',
        refutation: 'Navayāna rejects Vedic sacrifice.',
      },
      3: {
        trapName: 'Anti-Science Inversion',
        whyTempting: 'Purely false.',
        refutation: 'Ambedkar championed scientific rationality.',
      },
    },
  },
  {
    id: 'anl-q193',
    number: 193,
    tier: 'Expert',
    subfield: 'contemporary-navayana-debate',
    topic: 'Soumyabrata Choudhury’s *Ambedkar and Other Immortals*',
    sourceAnchor: 'Soumyabrata Choudhury, Ambedkar and Other Immortals: An Untouchable Research Programme (2018)',
    stem: 'In contemporary philosophical readings such as Soumyabrata Choudhury’s *Ambedkar and Other Immortals*, what does Ambedkar’s turn to *Navayāna* represent conceptually?',
    options: [
      'A passive retreat from political antagonism into private meditation.',
      'An "untouchable research programme" that invents a universalist, egalitarian subject ("we, the Buddhists / citizens") escaping the suffocating enclosure of Hindu caste-ontology.',
      'A return to medieval Śaṅkarācārya metaphysics.',
      'An endorsement of colonial race science.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Choudhury reads Ambedkar’s conversion as a radical philosophical event: refusing to remain trapped as a sub-category ("Harijan" or "Depressed Class") inside Hindu ontology, and instead constituting a new universal, egalitarian subjectivity through *Dhamma*.',
    teachingTakeaway:
      'Conversion in 1956 is not mere change of label; it is the philosophical invention of a free, universal subject.',
    distractorAnalysis: {
      0: {
        trapName: 'Depoliticization Error',
        whyTempting: 'Purely false.',
        refutation: 'Choudhury emphasizes the militant emancipatory thrust of Ambedkar’s thought.',
      },
      2: {
        trapName: 'Advaita Inversion',
        whyTempting: 'Purely false.',
        refutation: 'Ambedkar rejected Vedāntic ontology.',
      },
      3: {
        trapName: 'Colonial Science Error',
        whyTempting: 'Purely false.',
        refutation: 'Ambedkar refuted colonial racial theories of caste.',
      },
    },
  },
  {
    id: 'anl-q194',
    number: 194,
    tier: 'Intermediate',
    subfield: 'contemporary-navayana-debate',
    topic: 'Ambedkar’s *Pali* Revival & Educational Institutions',
    sourceAnchor: 'People’s Education Society (Siddharth College, Mumbai 1946; Milind College, Aurangabad 1950)',
    stem: 'How did Ambedkar institutionalize Buddhist and rationalist higher education for marginalized students even before 1956?',
    options: [
      'By founding the People’s Education Society (1945) and establishing Siddharth College (Mumbai) and Milind College (Aurangabad)—named after Siddhārtha Gautama and King Milinda—offering Pāli and modern sciences.',
      'By opening exclusive Sanskrit *gurukuls* for Brahmins.',
      'By banning university education for Dalits.',
      'By converting all courts into monasteries.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Notice the names Ambedkar chose in 1946 and 1950: *Siddharth* College and *Milind* College (referencing the *Milindapañha*), explicitly introducing Pāli studies alongside law, science, and humanities for first-generation Dalit learners.',
    teachingTakeaway:
      'Ambedkar’s Buddhist turn was prepared institutionally a decade before Nagpur through the People’s Education Society.',
    distractorAnalysis: {
      1: {
        trapName: 'Gurukul Inversion',
        whyTempting: 'Purely false.',
        refutation: 'PES colleges were modern, egalitarian, secular institutions.',
      },
      2: {
        trapName: 'Anti-Education Absurdity',
        whyTempting: 'Purely false.',
        refutation: 'Education was Ambedkar’s first imperative ("Educate, Agitate, Organize").',
      },
      3: {
        trapName: 'Monastic Confusion',
        whyTempting: 'Purely false.',
        refutation: 'PES built colleges, not monasteries.',
      },
    },
  },
  {
    id: 'anl-q195',
    number: 195,
    tier: 'Advanced',
    subfield: 'contemporary-navayana-debate',
    topic: 'The Role of *Bhikkhus* vs. Lay *Dhammacārīs* in Contemporary Navayāna',
    sourceAnchor: 'Contemporary Dalit-Buddhist Movement & Triratna Bauddha Mahāsaṅgha / Bhadant Ānand Kausalyāyan',
    stem: 'What structural challenge regarding Sangha leadership has characterized post-1956 Navayāna Buddhism in India?',
    options: [
      'Balancing the need for trained, socially engaged *bhikkhus* and *bhikkhunīs* (inspired by Book V of TBHD) with vibrant lay-led *Dhammacārī* and *vihāra* committee movements.',
      'A rule forbidding any Indian citizen from becoming a *bhikkhu*.',
      'Mandatory hereditary succession of *bhikkhus* from father to son.',
      'Replacing all *vihāras* with stock exchanges.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Because Ambedkar passed away just seven weeks after Nagpur, Navayāna grew largely as a lay-led movement—later supplemented by Indian and international *bhikkhu*/*bhikkhunī* lineages and lay *Dhammacārī* orders (like TBMSG/Triratna), sparking ongoing debate on monastic training vs. lay leadership.',
    teachingTakeaway:
      'Post-1956 Navayāna is a living laboratory for Ambedkar’s Book V vision of a socially engaged Sangha.',
    distractorAnalysis: {
      1: {
        trapName: 'Ordination Ban Myth',
        whyTempting: 'Purely false.',
        refutation: 'Many Dalits have ordained as Theravāda and Mahāyāna monastics.',
      },
      2: {
        trapName: 'Hereditary Priesthood Error',
        whyTempting: 'Confuses Buddhist *Sangha* with hereditary Hindu *pūjārīs*.',
        refutation: 'Buddhist ordination is non-hereditary.',
      },
      3: {
        trapName: 'Commercial Absurdity',
        whyTempting: 'Purely invented.',
        refutation: 'Nothing to do with stock exchanges.',
      },
    },
  },
  {
    id: 'anl-q196',
    number: 196,
    tier: 'Expert',
    subfield: 'contemporary-navayana-debate',
    topic: 'Ambedkar’s *Riddles in Hinduism* & Epistemic Iconoclasm',
    sourceAnchor: 'B. R. Ambedkar, Riddles in Hinduism (MS c. 1954–1955; BAWS Vol. 4)',
    stem: 'Why did the Maharashtra government’s 1987 publication of Ambedkar’s *Riddles in Hinduism* (BAWS Vol. 4) spark intense political controversy, and what was Ambedkar’s philosophical method in that text?',
    options: [
      'It used internal textual contradictions from Vedic, Purāṇic, and Epic sources to demonstrate that orthodox Hinduism lacks a coherent moral-rational foundation, provoking backlash from conservative groups.',
      'It praised *Manusmṛti* as infallible.',
      'It was written by a British viceroy.',
      'It argued that Buddhism should be banned.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In *Riddles in Hinduism* (written 1954–1955 alongside *TBHD*), Ambedkar posed 24 sharp "riddles" exposing internal contradictions in Vedic-Purāṇic texts (including the Appendix on Rāma and Kṛṣṇa). Its 1987 publication led to huge Dalit-Buddhist counter-rallies defending freedom of critical inquiry.',
    teachingTakeaway:
      '*Riddles in Hinduism* is Ambedkar’s immanent critique of Brahmanical texts—clearing intellectual ground for the positive reconstruction in *TBHD*.',
    distractorAnalysis: {
      1: {
        trapName: 'Total Inversion',
        whyTempting: 'Purely false.',
        refutation: 'Ambedkar fiercely critiqued *Manusmṛti*.',
      },
      2: {
        trapName: 'Authorship Fabrication',
        whyTempting: 'Purely false.',
        refutation: 'Ambedkar authored it in 1954–1955.',
      },
      3: {
        trapName: 'Target Inversion',
        whyTempting: 'Purely false.',
        refutation: 'The text critiques Brahmanical contradictions, not Buddhism.',
      },
    },
  },
  {
    id: 'anl-q197',
    number: 197,
    tier: 'Intermediate',
    subfield: 'contemporary-navayana-debate',
    topic: 'Dalit Buddhism Beyond Maharashtra: UP, Punjab, Tamil Nadu',
    sourceAnchor: 'Maren Bellwinkel-Schempp, "From Bhakti to Buddhism" (2004) & Contemporary Studies',
    stem: 'Which regions outside Maharashtra have seen major Dalit-Buddhist and Ambedkarite *Navayāna* movements?',
    options: [
      'Uttar Pradesh (Agra, Lucknow, Kanpur), Punjab, and Tamil Nadu (building on Iyothee Thass’s legacy), as well as international Dalit-Buddhist networks.',
      'Nowhere outside a single neighborhood in Nagpur.',
      'Only Antarctica.',
      'Exclusively among European aristocrats.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Beyond Maharashtra, Uttar Pradesh (e.g., Agra’s Jatav Buddhist movement studied by Owen Lynch and Maren Bellwinkel-Schempp), Punjab (linking Ravidassia/Ambedkarite activism), Tamil Nadu, and diaspora groups in the UK/US form vibrant centers of Navayāna Buddhism.',
    teachingTakeaway:
      'Navayāna is a pan-Indian and global emancipatory Buddhist movement, not merely a regional Maharashtrian phenomenon.',
    distractorAnalysis: {
      1: {
        trapName: 'Regional Containment Myth',
        whyTempting: 'Maharashtra has the largest concentration of Neo-Buddhists.',
        refutation: 'Significant movements exist across UP, Punjab, Tamil Nadu, Karnataka, and the diaspora.',
      },
      2: {
        trapName: 'Geographic Absurdity',
        whyTempting: 'Purely invented.',
        refutation: 'False.',
      },
      3: {
        trapName: 'Demographic Inversion',
        whyTempting: 'Purely false.',
        refutation: 'Navayāna is led by Dalit and Bahujan communities.',
      },
    },
  },
  {
    id: 'anl-q198',
    number: 198,
    tier: 'Advanced',
    subfield: 'contemporary-navayana-debate',
    topic: 'Why "Neo-Buddhist" Is Often Contested in Favor of "Buddhist" or "Ambedkarite Buddhist"',
    sourceAnchor: 'Contemporary Dalit-Buddhist Self-Identification Debates',
    stem: 'Why do many followers of Ambedkar object to being labeled "Neo-Buddhists" by mainstream media when the label is used dismissively?',
    options: [
      'Because "Neo-Buddhist" is often used to imply they are "not real Buddhists" or merely political converts, whereas they affirm full continuity with the historical Buddha’s *Dhamma* (*Navayāna*).',
      'Because they reject the historical Buddha altogether.',
      'Because they prefer to be called orthodox Brahmins.',
      'Because the prefix "Neo-" is illegal under the Indian Constitution.',
    ],
    correctIndex: 0,
    correctExplanation:
      'While "Navayāna" is proudly embraced as a philosophical renewal, the English term "Neo-Buddhist" was sometimes weaponized by upper-caste commentators and conservative Buddhists to treat Dalit Buddhists as second-class or "fake" Buddhists—prompting insistence on simple "Buddhist" or "Ambedkarite Buddhist" dignity.',
    teachingTakeaway:
      'Naming matters: affirming "Buddhist" asserts equal standing in the global *Sangha* without erasing Ambedkar’s emancipatory contribution.',
    distractorAnalysis: {
      1: {
        trapName: 'Buddha-Rejection Myth',
        whyTempting: 'Purely false.',
        refutation: 'Ambedkarite Buddhists take refuge in the Buddha, Dhamma, and Sangha.',
      },
      2: {
        trapName: 'Varṇa Inversion',
        whyTempting: 'Purely false.',
        refutation: 'They explicitly renounced Hinduism and caste.',
      },
      3: {
        trapName: 'Legal Fabrication',
        whyTempting: 'Purely invented.',
        refutation: 'No such constitutional ban exists.',
      },
    },
  },
  {
    id: 'anl-q199',
    number: 199,
    tier: 'Expert',
    subfield: 'contemporary-navayana-debate',
    topic: 'Kancha Ilaiah Shepherd’s *Why I Am Not a Hindu* & Bahujan-Buddhist Critique',
    sourceAnchor: 'Kancha Ilaiah, Why I Am Not a Hindu (1996) & God as Political Philosopher (2000)',
    stem: 'In *God as Political Philosopher: Buddha’s Challenge to Brahminism* (2000), how does Kancha Ilaiah extend Ambedkar’s *Navayāna* reading of the Buddha?',
    options: [
      'He interprets the historical Buddha as India’s foremost political philosopher who challenged Brahmanical productive-class exploitation and established egalitarian *Sangha* democracy.',
      'He argues the Buddha was a defender of Vedic *yajña*.',
      'He claims the Buddha never opposed caste.',
      'He urges Dalitbahujans to adopt *Manusmṛti*.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Building directly on Ambedkar’s *Revolution and Counter-Revolution* and *TBHD*, Ilaiah reads the Buddha as a radical political philosopher whose *Sangha* and *Dhamma* valorized productive labor, rationalism, and democratic equality against Brahmanical parasitism.',
    teachingTakeaway:
      'Contemporary Dalitbahujan political theory treats the Buddha as an axial-age political philosopher, not merely a mystical recluse.',
    distractorAnalysis: {
      1: {
        trapName: 'Vedic Inversion',
        whyTempting: 'Purely false.',
        refutation: 'Ilaiah’s book highlights the Buddha’s anti-Vedic challenge.',
      },
      2: {
        trapName: 'Apologetic Erasure',
        whyTempting: 'Purely false.',
        refutation: 'Ilaiah centers the Buddha’s anti-caste struggle.',
      },
      3: {
        trapName: 'Scriptural Inversion',
        whyTempting: 'Purely false.',
        refutation: 'Ilaiah fiercely critiques *Manusmṛti*.',
      },
    },
  },
  {
    id: 'anl-q200',
    number: 200,
    tier: 'Intermediate',
    subfield: 'contemporary-navayana-debate',
    topic: '2001/2011 Indian Census & Buddhist Demographics',
    sourceAnchor: 'Census of India (1951, 1961, 2011)',
    stem: 'What dramatic demographic shift did the 1961 Census of India record immediately following Ambedkar’s 1956 Nagpur conversion?',
    options: [
      'India’s recorded Buddhist population jumped from roughly 180,000 (1951) to over 3.25 million (1961)—an increase of over 1,600%—driven overwhelmingly by Dalit conversions.',
      'India’s Buddhist population dropped to zero.',
      'All Buddhists moved to Tibet.',
      'Caste was abolished from the census permanently in 1961.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Before 1956, Buddhism had nearly vanished from its Indian heartland (around 180,823 in the 1951 Census, mostly in Himalayan borderlands). After Nagpur, the 1961 Census recorded 3,250,227 Buddhists (rising to ~8.4 million in 2011), making Dalit-Buddhism the overwhelming majority of Indian Buddhists.',
    teachingTakeaway:
      'Ambedkar’s 1956 *Dhammacakka-pravartana* single-handedly revived Buddhism as a living mass religion in modern India.',
    distractorAnalysis: {
      1: {
        trapName: 'Demographic Inversion',
        whyTempting: 'Purely false.',
        refutation: 'The 1961 Census showed an unprecedented surge.',
      },
      2: {
        trapName: 'Migration Fabrication',
        whyTempting: 'In 1959, Tibetan refugees arrived in India (the opposite direction).',
        refutation: 'Indian Dalit converts remained in India.',
      },
      3: {
        trapName: 'Census Policy Error',
        whyTempting: 'Purely false.',
        refutation: 'Scheduled Caste and Scheduled Tribe data continued to be enumerated in every census.',
      },
    },
  },
  {
    id: 'anl-q201',
    number: 201,
    tier: 'Advanced',
    subfield: 'critique-of-chaturvarnya',
    topic: 'Ambedkar vs. Gandhi on Caste and *Śāstras* (1936 Debate)',
    sourceAnchor: 'B. R. Ambedkar, "Reply to the Mahatma" (Appendix to 1937 Edition of Annihilation of Caste)',
    stem: 'In his "Reply to the Mahatma" (responding to Gandhi’s *Harijan* articles), why does Ambedkar insist that Gandhi’s distinction between *varṇa* (good) and *caste* (bad) is untenable?',
    options: [
      'Because *varṇa* was invented by British missionaries in 1858.',
      'Because Gandhi never wrote anything in *Harijan*.',
      'Because *varṇa* is the parent principle of graded inequality and hereditary occupation, legitimized by the very same *Śāstras* (*Vedas, Gītā, Smṛtis*) that sustain caste.',
      'Because Ambedkar wanted to keep *jāti* while abolishing *varṇa*.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Gandhi argued in *Harijan* (July 1936) that caste (*jāti*) was a distortion while *varṇa* was a noble hereditary law of ancestral calling. Ambedkar replied that *varṇa* and *caste* share the exact same root—birth-determined hierarchy sanctified by *Śāstras*—and one cannot destroy caste while worshipping *varṇa*.',
    teachingTakeaway:
      'Ambedkar’s debate with Gandhi hinges on whether *Śāstric* authority and *varṇa* can be salvaged or must be uprooted completely.',
    distractorAnalysis: {
      0: {
        trapName: 'Colonial Origin Myth',
        whyTempting: 'Some post-colonialists exaggerate colonial invention of caste.',
        refutation: 'Ambedkar traced *varṇa* to ancient Vedic and Dharmaśāstra texts.',
      },
      1: {
        trapName: 'Factual Falsehood',
        whyTempting: 'Purely false.',
        refutation: 'Gandhi published his critique of *Annihilation of Caste* in *Harijan* (July 11 & 18, 1936).',
      },
      3: {
        trapName: 'Inversion',
        whyTempting: 'Purely false.',
        refutation: 'Ambedkar sought to annihilate both *jāti* and *varṇa*.',
      },
    },
  },
  {
    id: 'anl-q202',
    number: 202,
    tier: 'Expert',
    subfield: 'critique-of-chaturvarnya',
    topic: 'Can You Have "Ideal" Hinduism Without Caste?',
    sourceAnchor: 'Annihilation of Caste (1936), §§20–24',
    stem: 'In Sections 20–24 of *Annihilation of Caste*, what does Ambedkar conclude is the *one* genuine reform that could save Hindu society if it refused to convert?',
    options: [
      'Building larger temples in every district.',
      'Translating *Manusmṛti* into English.',
      'Abolishing the hereditary priesthood, adopting a single standard religious book (or stripping *Śāstras* of legal/social authority), and making inter-caste marriage the norm.',
      'Requiring every citizen to memorize the Rigveda.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Before announcing that he would leave Hinduism, Ambedkar outlined radical reforms in §§22–24: abolish hereditary priesthood (replace with state-certified, exam-qualified priests open to all), strip *Śāstras* preaching caste of authority, and promote inter-marriage—yet he doubted orthodox Hinduism would ever accept them.',
    teachingTakeaway:
      'Ambedkar gave Hindu reformers a concrete institutional blueprint in §§22–24; their refusal confirmed his 1935 Yeola vow.',
    distractorAnalysis: {
      0: {
        trapName: 'Monumental Distractor',
        whyTempting: 'Purely invented.',
        refutation: 'Ambedkar explicitly prioritized structural reform over temple-building.',
      },
      1: {
        trapName: 'Translation Error',
        whyTempting: 'Purely false.',
        refutation: 'Ambedkar burned *Manusmṛti* in 1927; he did not propose preserving its authority.',
      },
      3: {
        trapName: 'Vedic Mandate Error',
        whyTempting: 'Purely false.',
        refutation: 'Ambedkar urged breaking the Vedas’ and *Śāstras*’ stranglehold on social morality.',
      },
    },
  },
  {
    id: 'anl-q203',
    number: 203,
    tier: 'Intermediate',
    subfield: 'nagpur-conversion-22-vows',
    topic: 'The 1935 Yeola Declaration: "I Will Not Die a Hindu"',
    sourceAnchor: 'B. R. Ambedkar, Yeola Depressed Classes Conference (Oct 13, 1935)',
    stem: 'What was the historic significance of Ambedkar’s October 13, 1935 announcement at the Yeola Conference?',
    options: [
      'He announced his retirement from law and politics.',
      'He declared that he was converting to Islam the next morning.',
      'He urged Dalits to stop wasting energy on Hindu temple-entry satyagrahas and declared: "Unfortunately I was born a Hindu, it was beyond my power; but I solemnly assure you that I will not die a Hindu."',
      'He endorsed the *Manusmṛti* as a constitutional document.',
    ],
    correctIndex: 2,
    correctExplanation:
      'After the exhausting 1930–1935 Kalaram Temple Entry Satyagraha at Nashik failed to soften caste-Hindu hearts, Ambedkar concluded at Yeola (Oct 13, 1935) that Dalit dignity was impossible *within* Hinduism—initiating the 21-year search that culminated at Nagpur on Oct 14, 1956.',
    teachingTakeaway:
      'Yeola (1935) marks the strategic shift from fighting for inclusion *inside* Hinduism to sovereign exit *out* of caste-religion.',
    distractorAnalysis: {
      0: {
        trapName: 'Retirement Myth',
        whyTempting: 'Purely false.',
        refutation: '1935–1956 were his most intense political and constitutional years.',
      },
      1: {
        trapName: 'Premature Conversion Error',
        whyTempting: 'Ambedkar studied multiple religions over 21 years.',
        refutation: 'He deliberately waited and evaluated options before choosing Buddhism in 1956.',
      },
      3: {
        trapName: 'Scriptural Inversion',
        whyTempting: 'Purely false.',
        refutation: 'He had burned *Manusmṛti* in 1927.',
      },
    },
  },
  {
    id: 'anl-q204',
    number: 204,
    tier: 'Expert',
    subfield: 'nagpur-conversion-22-vows',
    topic: 'Why Ambedkar Chose Buddhism Over Islam, Christianity, and Sikhism (1936–1956)',
    sourceAnchor: 'Ambedkar, "Buddha and the Future of His Religion" (1950) & Oct 15, 1956 Nagpur Speech',
    stem: 'In his 1950 essay "Buddha and the Future of His Religion" and his 1956 Nagpur speeches, what dual criteria made Buddhism superior to other conversion options for Indian Dalits?',
    options: [
      'Buddhism promised immediate military support from foreign empires.',
      'Buddhism allowed converts to keep caste endogamy intact.',
      'Buddhism offered a rational, non-dogmatic moral philosophy grounded in *Prajñā* and *Karuṇā* while remaining thoroughly indigenous to Indian soil and culture—avoiding "denationalization."',
      'Buddhism required no moral precepts.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Ambedkar explained that converting to Islam or Christianity risked alienating Dalits from India’s indigenous cultural matrix and still carried caste remnants in practice, whereas Buddhism was born on Indian soil, fiercely rational, anti-caste, and globally respected.',
    teachingTakeaway:
      'Buddhism uniquely satisfied both Ambedkar’s universalist rationalism (*Prajñā–Karuṇā*) and his commitment to indigenous Indian emancipation.',
    distractorAnalysis: {
      0: {
        trapName: 'Geopolitical Fabrication',
        whyTempting: 'Purely invented.',
        refutation: 'Ambedkar rejected foreign political dependency.',
      },
      1: {
        trapName: 'Caste-Preservation Error',
        whyTempting: 'Some South Asian Christian/Muslim communities retained caste practices, which Ambedkar criticized.',
        refutation: 'Ambedkar chose Buddhism to *destroy* caste, not preserve it.',
      },
      3: {
        trapName: 'Antinomian Error',
        whyTempting: 'Purely false.',
        refutation: 'Buddhism centers on *Pañcaśīla* and *Saddhamma*.',
      },
    },
  },
  {
    id: 'anl-q205',
    number: 205,
    tier: 'Intermediate',
    subfield: 'buddha-and-his-dhamma',
    topic: 'Why Ambedkar Dedicated *The Buddha and His Dhamma* to Three Gurus',
    sourceAnchor: 'B. R. Ambedkar, unpublished/draft Dedication & "My Three Gurus" (1954)',
    stem: 'Although *The Buddha and His Dhamma* was published posthumously without his final preface, whom did Ambedkar famously name as his "Three Gurus" in his 1954 speech?',
    options: [
      'Śaṅkarācārya, Manu, and Kautilya.',
      'Aristotle, Aquinas, and Augustine.',
      'The Buddha, Kabir, and Mahatma Jotirao Phule.',
      'Vivekananda, Dayananda, and Tilak.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In a 1954 address, Ambedkar named his three spiritual-intellectual Gurus: (1) The Buddha (who gave him *Prajñā* and *Karuṇā*), (2) Saint Kabir (who challenged Brahmanical orthodoxy in vernacular), and (3) Mahatma Jotirao Phule (who pioneered the modern anti-caste revolution in Maharashtra).',
    teachingTakeaway:
      'Ambedkar’s lineage—Buddha, Kabir, Phule—maps India’s continuous anti-caste egalitarian tradition.',
    distractorAnalysis: {
      0: {
        trapName: 'Brahmanical Triad Error',
        whyTempting: 'All three are famous classical Indian figures.',
        refutation: 'Ambedkar critiqued Manu’s hierarchy and Śaṅkara’s Vedānta.',
      },
      1: {
        trapName: 'European Scholastic Triad',
        whyTempting: 'Ambedkar studied Western philosophy at Columbia.',
        refutation: 'His three personal Gurus were Indian anti-caste exemplars.',
      },
      3: {
        trapName: 'Hindu Revivalist Triad',
        whyTempting: 'All three are 19th–20th century figures.',
        refutation: 'Ambedkar debated and critiqued Tilak and Dayananda’s *varṇa* defenses.',
      },
    },
  },
  {
    id: 'anl-q206',
    number: 206,
    tier: 'Basic',
    subfield: 'buddha-and-his-dhamma',
    topic: 'Structure of *The Buddha and His Dhamma* (Eight Books)',
    sourceAnchor: 'B. R. Ambedkar, The Buddha and His Dhamma (1957), Table of Contents',
    stem: 'Into how many Books is Ambedkar’s *The Buddha and His Dhamma* organized?',
    options: [
      'Four Books.',
      'Twelve Books.',
      'Eight Books (covering Siddhārtha’s early life, conversion campaign, Dhamma/Saddhamma, Kamma/Rebirth, the Sangha, contemporaries, last journey, and the man Siddhārtha).',
      'One single chapter.',
    ],
    correctIndex: 2,
    correctExplanation:
      '*The Buddha and His Dhamma* is structured into eight Books—moving systematically from Siddhārtha’s renunciation and enlightenment (Book I), his missionary campaigns (Book II), the philosophy of Dhamma and *Saddhamma* (Book III), *Kamma* and *Rebirth* (Book IV), the Sangha (Book V), contemporaries (Book VI), his last journey (Book VII), and a portrait of the Buddha as a human being (Book VIII).',
    teachingTakeaway:
      'The eight-book architecture reads like a modern rationalist gospel designed for lay study and community recitation.',
    distractorAnalysis: {
      0: {
        trapName: 'Four-Problems Confusion',
        whyTempting: 'The Introduction lists Four Problems, and Book IV is famous.',
        refutation: 'The complete work comprises Eight Books.',
      },
      1: {
        trapName: 'Numerical Fabrication',
        whyTempting: 'Purely invented.',
        refutation: 'There are Eight Books, not twelve.',
      },
      3: {
        trapName: 'Scope Underestimation',
        whyTempting: 'Purely false.',
        refutation: 'It is a massive, multi-book magnum opus.',
      },
    },
  },
  {
    id: 'anl-q207',
    number: 207,
    tier: 'Expert',
    subfield: 'buddha-and-his-dhamma',
    topic: 'Why Ambedkar Rewrote the Enlightenment Narrative (Book I, Part V)',
    sourceAnchor: 'The Buddha and His Dhamma, Book I, Part V ("Enlightenment")',
    stem: 'In Book I, Part V of *The Buddha and His Dhamma*, how does Ambedkar reframe Siddhārtha Gautama’s Enlightenment under the Bodhi tree?',
    options: [
      'As receiving cosmic superpowers to fly through walls and remember trillions of past lives.',
      'As an intense, rational intellectual-moral breakthrough—discovering that human suffering arises from social greed, hatred, and ignorance, and can be cured by ethical conduct (*Eightfold Path*) rather than ascetic self-torture.',
      'As a vision of Viṣṇu commanding him to restore *varṇa*.',
      'As a purely accidental dream.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Consistent with his demythologization, Ambedkar strips away Māra’s demon armies and supernatural *abhijñā* powers, presenting Enlightenment as Siddhārtha’s clear, compassionate discovery of the root causes of human misery (*dukkha*) and the practical ethical path to end it.',
    teachingTakeaway:
      'Ambedkar’s Bodhi tree is a triumph of *Prajñā* and *Karuṇā* over asceticism and superstition, not a mythological battle with demons.',
    distractorAnalysis: {
      0: {
        trapName: 'Supernatural Abhijñā Trap',
        whyTempting: 'Traditional Pāli texts (*Bhayabherava Sutta*) include memory of past lives.',
        refutation: 'Ambedkar deliberately omitted supernatural *abhijñā* claims to keep *TBHD* scientifically coherent.',
      },
      2: {
        trapName: 'Puranic Inversion',
        whyTempting: 'Purely false.',
        refutation: 'The Buddha rejected Vedic deities and *varṇa*.',
      },
      3: {
        trapName: 'Trivialization Error',
        whyTempting: 'Purely false.',
        refutation: 'Ambedkar treats Enlightenment as years of rigorous inquiry and meditation.',
      },
    },
  },
  {
    id: 'anl-q208',
    number: 208,
    tier: 'Advanced',
    subfield: 'dhamma-prajna-karuna-ethics',
    topic: 'The *Kālāma Sutta* as Charter of Free Inquiry vs. *Śabda-Pramāṇa*',
    sourceAnchor: 'The Buddha and His Dhamma, Book III, Part II & Annihilation of Caste §20',
    stem: 'How does Ambedkar’s use of the *Kālāma Sutta* in *TBHD* connect directly to his 1936 argument in *Annihilation of Caste*?',
    options: [
      'In 1936 he argued Hindus must obey the *Śāstras* blindly, whereas in 1956 he rejected all books.',
      'In both texts, Ambedkar identifies *blind submission to infallible scripture* (*śabda-pramāṇa* / *apauruṣeyatva*) as the root of moral slavery, and upholds critical, consequentialist testing of every teaching.',
      'Both texts argue that only Pāli grammar is infallible.',
      'Neither text mentions scripture or authority.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In *Annihilation of Caste* (§20), Ambedkar wrote: "You must destroy the authority of the Shastras and the Vedas." Twenty years later in *TBHD*, he cites the *Kālāma Sutta* to prove the Buddha himself forbade blind reliance on any sacred book (*mā piṭakasampadānena*).',
    teachingTakeaway:
      'Epistemic autonomy is the thread uniting 1936 (*Annihilation of Caste*) and 1956 (*The Buddha and His Dhamma*).',
    distractorAnalysis: {
      0: {
        trapName: 'Inversion Error',
        whyTempting: 'Purely false.',
        refutation: 'Ambedkar opposed blind scriptural obedience in both 1936 and 1956.',
      },
      2: {
        trapName: 'Linguistic Fetishism',
        whyTempting: 'Purely false.',
        refutation: 'Neither text treats grammar as infallible.',
      },
      3: {
        trapName: 'Omission Falsehood',
        whyTempting: 'Purely false.',
        refutation: 'Scriptural authority is a central theme of both works.',
      },
    },
  },
  {
    id: 'anl-q209',
    number: 209,
    tier: 'Intermediate',
    subfield: 'dhamma-prajna-karuna-ethics',
    topic: '*Anicca* (Impermanence) as Hope for Social Change',
    sourceAnchor: 'The Buddha and His Dhamma, Book III, Part III & IV',
    stem: 'Why does the classical Buddhist doctrine of *anicca* (impermanence of all conditioned things) carry profound political hope in Ambedkar’s *Navayāna*?',
    options: [
      'Because it proves that oppressive social structures like caste and feudalism are conditioned, historical, and changeable—not eternal divine laws (*sanātana*).',
      'Because it proves that no human effort can ever change anything.',
      'Because it teaches that caste is eternal and unchangeable.',
      'Because *anicca* applies only to rocks, never to human institutions.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Where Brahmanism claims *varṇāśrama-dharma* is *sanātana* (eternal and divinely fixed), *anicca* and *paṭiccasamuppāda* demonstrate that all social orders are conditioned and impermanent—hence caste can and must be dismantled.',
    teachingTakeaway:
      'Metaphysical impermanence (*anicca*) becomes sociological liberation: nothing oppressive is permanent.',
    distractorAnalysis: {
      1: {
        trapName: 'Fatalist Misreading',
        whyTempting: 'Impermanence can sound bleak if misread.',
        refutation: 'If things are impermanent, positive change is always possible through effort.',
      },
      2: {
        trapName: 'Sanātana Inversion',
        whyTempting: 'Orthodoxy calls *varṇa* eternal.',
        refutation: '*Anicca* directly refutes eternalism (*sassatavāda*).',
      },
      3: {
        trapName: 'Scope Restriction',
        whyTempting: 'Purely false.',
        refutation: '*Sabbe saṅkhārā aniccā* applies to all conditioned phenomena, including social institutions.',
      },
    },
  },
  {
    id: 'anl-q210',
    number: 210,
    tier: 'Expert',
    subfield: 'buddha-or-karl-marx',
    topic: 'Ambedkar’s *Poona Pact* (1932) & Electoral Democracy',
    sourceAnchor: 'Ambedkar, What Congress and Gandhi Have Done to the Untouchables (1945)',
    stem: 'How did Ambedkar’s experience of the 1932 Poona Pact (which replaced separate electorates for Depressed Classes with reserved seats in joint electorates) shape his later philosophical turn to Buddhism?',
    options: [
      'It convinced him that joint-electorate Hindu majorities could easily co-opt compliant Dalit representatives, reinforcing his conviction that Dalits needed an independent cultural-moral identity outside Hindu hegemony.',
      'It convinced him that separate electorates were unnecessary because caste had disappeared in 1932.',
      'It led him to abandon constitutional politics forever in 1932.',
      'It proved Gandhi supported separate electorates.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Ambedkar argued in *What Congress and Gandhi Have Done to the Untouchables* (1945) that joint electorates allowed caste-Hindu majorities to elect pliant Dalits rather than independent champions—deepening his realization that political safeguards alone cannot succeed without autonomous Dalit solidarity and cultural-religious emancipation.',
    teachingTakeaway:
      'The Poona Pact taught Ambedkar that minority emancipation requires both structural safeguards and autonomous community consciousness.',
    distractorAnalysis: {
      1: {
        trapName: 'Premature Triumphalism',
        whyTempting: 'Purely false.',
        refutation: 'Ambedkar bitterly criticized the Poona Pact’s effects.',
      },
      2: {
        trapName: 'Withdrawal Myth',
        whyTempting: 'Purely false.',
        refutation: 'Ambedkar went on to serve as Labour Member, Law Minister, and Chair of the Drafting Committee.',
      },
      3: {
        trapName: 'Historical Inversion',
        whyTempting: 'Purely false.',
        refutation: 'Gandhi fasted unto death *against* separate electorates for Depressed Classes.',
      },
    },
  },
  {
    id: 'anl-q211',
    number: 211,
    tier: 'Intermediate',
    subfield: 'south-asian-dalit-antecedents',
    topic: 'Iyothee Thass’s *Sakya Buddhist Society* & *Vihāra* Schools',
    sourceAnchor: 'G. Aloysius, Religion as Emancipatory Identity: A Buddhist Movement among the Tamils under Colonialism (1998)',
    stem: 'What practical grassroots institutions did Iyothee Thass’s *Sakya Buddhist Society* (1898) establish across Tamil Nadu and the Kolar Gold Fields?',
    options: [
      'Exclusive Sanskrit *mathas* for Brahmin scholars.',
      'Schools for Dalit children, reading rooms, mutual-aid associations, and non-Brahmanical Buddhist wedding/funeral rituals.',
      'Armed militias to conquer Madras.',
      'Factories manufacturing idols of Brahmā.',
    ],
    correctIndex: 1,
    correctExplanation:
      'As G. Aloysius documented, the Sakya Buddhist Society built schools, libraries, and *vihāra* spaces in Madras, Kolar Gold Fields, and Rangoon—pioneering egalitarian Dalit-Buddhist education and ritual autonomy half a century before Nagpur.',
    teachingTakeaway:
      'Iyothee Thass proved that anti-caste Buddhism succeeds when paired with grassroots schools, print culture, and community rituals.',
    distractorAnalysis: {
      0: {
        trapName: 'Varṇa Inversion',
        whyTempting: 'Purely false.',
        refutation: 'The society served Paraiyar and oppressed communities.',
      },
      2: {
        trapName: 'Militarist Fabrication',
        whyTempting: 'Purely false.',
        refutation: 'The movement was peaceful, educational, and journalistic.',
      },
      3: {
        trapName: 'Idol Fabrication',
        whyTempting: 'Purely false.',
        refutation: 'Thass rejected Brahmanical deity worship.',
      },
    },
  },
  {
    id: 'anl-q212',
    number: 212,
    tier: 'Advanced',
    subfield: 'south-asian-dalit-antecedents',
    topic: 'Dharmananda Kosambi’s *Bhagavān Buddha* (1940) & Ambedkar’s Book I',
    sourceAnchor: 'Dharmananda Kosambi, Bhagavān Buddha (1940); Meera Kosambi (trans., 2010)',
    stem: 'Which specific historiographical innovation in Dharmananda Kosambi’s Marathi biography *Bhagavān Buddha* (1940) directly influenced Book I of Ambedkar’s *The Buddha and His Dhamma*?',
    options: [
      'Presenting Siddhārtha’s renunciation as triggered by the Śākya–Koliya conflict over the Rohiṇī River rather than the miraculous Four Sights.',
      'Claiming the Buddha was born in Varanasi as a Brahmin.',
      'Translating the entire Tibetan Kangyur into Marathi.',
      'Arguing that the Buddha supported *chaturvarnya*.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Dharmananda Kosambi—pioneering Pāli scholar who taught at Harvard and Fergusson College—questioned the Four Sights legend in *Bhagavān Buddha* (1940) and highlighted the Śākya–Koliya Rohiṇī River conflict, which Ambedkar adopted and developed in Book I of *TBHD*.',
    teachingTakeaway:
      'Ambedkar’s Śākya–Koliya narrative stands on the shoulders of Dharmananda Kosambi’s critical Pāli scholarship.',
    distractorAnalysis: {
      1: {
        trapName: 'Biographical Falsehood',
        whyTempting: 'Purely false.',
        refutation: 'Kosambi affirmed Siddhārtha’s Śākya birth at Lumbinī/Kapilavastu.',
      },
      2: {
        trapName: 'Canon Confusion',
        whyTempting: 'Purely false.',
        refutation: 'Kosambi was a Pāli scholar, not a Tibetan translator.',
      },
      3: {
        trapName: 'Ideological Inversion',
        whyTempting: 'Purely false.',
        refutation: 'Kosambi emphasized the Buddha’s egalitarianism.',
      },
    },
  },
  {
    id: 'anl-q213',
    number: 213,
    tier: 'Expert',
    subfield: 'critique-of-chaturvarnya',
    topic: 'Ambedkar’s 1916 *Castes in India*: Surplus Man & Surplus Woman',
    sourceAnchor: 'B. R. Ambedkar, "Castes in India: Their Mechanism, Genesis and Development" (1916)',
    stem: 'In his 1916 Columbia seminar paper *Castes in India*, how did Ambedkar explain the origin of *sati*, enforced widowhood, and child marriage?',
    options: [
      'As random superstitions unrelated to caste.',
      'As structural mechanisms invented by endogamous castes to dispose of or control "surplus women" and "surplus men" so that numerical parity between sexes within the caste is preserved without inter-caste marriage.',
      'As laws imported from ancient Rome.',
      'As Buddhist monastic rules.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Ambedkar’s brilliant sociological deduction in 1916: if a caste enforces strict endogamy, any widowed spouse ("surplus woman" or "surplus man") threatens to marry outside the caste. Hence castes enforced *sati*, lifelong widowhood, and child marriage on women (and asceticism/remarriage on men) to police endogamy.',
    teachingTakeaway:
      'Patriarchal control over women’s sexuality is the indispensable lock on the prison of caste endogamy.',
    distractorAnalysis: {
      0: {
        trapName: 'Fragmentation Error',
        whyTempting: 'Reformers often treated widowhood and caste as separate issues.',
        refutation: 'Ambedkar proved they are functionally unified.',
      },
      2: {
        trapName: 'Foreign Origin Myth',
        whyTempting: 'Purely invented.',
        refutation: 'Ambedkar analyzed them as internal mechanisms of Indian caste endogamy.',
      },
      3: {
        trapName: 'Buddhist Misattribution',
        whyTempting: 'Purely false.',
        refutation: 'Buddhism condemned *sati* and allowed widow remarriage.',
      },
    },
  },
  {
    id: 'anl-q214',
    number: 214,
    tier: 'Basic',
    subfield: 'critique-of-chaturvarnya',
    topic: 'Mahad Satyagraha & Burning of *Manusmṛti* (1927)',
    sourceAnchor: 'Mahad Satyagraha (March & Dec 1927)',
    stem: 'What two landmark symbolic actions did Ambedkar lead at Mahad in 1927?',
    options: [
      'Drinking water from the public Chavdar Tank (March 1927) to assert civic equality, and publicly burning the *Manusmṛti* (December 25, 1927) to repudiate caste-scripture.',
      'Building a Vedic temple and crowning a king.',
      'Signing a pact to preserve untouchability.',
      'Retreating to a Himalayan monastery.',
    ],
    correctIndex: 0,
    correctExplanation:
      'At Mahad in 1927, Ambedkar led thousands of Dalits to drink from the Chavdar Tank (claiming public civic space) and, nine months later on Dec 25, 1927, burned *Manusmṛti*—the foundational charter of Brahmanical graded inequality.',
    teachingTakeaway:
      'Mahad 1927 united material civic rights (water) with ideological rupture (burning *Manusmṛti*).',
    distractorAnalysis: {
      1: {
        trapName: 'Vedic Inversion',
        whyTempting: 'Purely false.',
        refutation: 'Mahad repudiated Vedic-Dharmaśāstra hierarchy.',
      },
      2: {
        trapName: 'Submission Myth',
        whyTempting: 'Purely false.',
        refutation: 'Mahad was a militant assertion of human rights.',
      },
      3: {
        trapName: 'Hermit Withdrawal',
        whyTempting: 'Purely false.',
        refutation: 'Mahad was mass public satyagraha.',
      },
    },
  },
  {
    id: 'anl-q215',
    number: 215,
    tier: 'Intermediate',
    subfield: 'nagpur-conversion-22-vows',
    topic: 'Vow 18 & Vow 19: Renouncing Caste Inequality & Embracing New Birth',
    sourceAnchor: '22 Vows (Bāīs Pratijñā), Oct 14, 1956, Vows 18–22',
    stem: 'How does Vow 19 of the 22 Vows summarize the existential meaning of conversion to Buddhism?',
    options: [
      '"I renounce Hinduism, which is harmful for humanity and impedes the advancement and development of humanity because it is based on inequality, and adopt Buddhism as my religion."',
      '"I pledge to remain inside the caste system forever."',
      '"I accept that untouchability is caused by past-life karma."',
      '"I vow never to read any book."',
    ],
    correctIndex: 0,
    correctExplanation:
      'Vow 19 is the explicit existential pivot of the 22 Vows: renouncing Hinduism specifically *because* it is founded on inequality, and adopting Buddhism—followed by Vow 22 declaring "I believe I am having a new birth."',
    teachingTakeaway:
      'Vow 19 grounds conversion in universal humanism ("harmful for humanity"), not sectarian hatred.',
    distractorAnalysis: {
      1: {
        trapName: 'Submission Inversion',
        whyTempting: 'Purely false.',
        refutation: 'Vows 1–19 dismantle caste identity.',
      },
      2: {
        trapName: 'Karma-Fatalism Trap',
        whyTempting: 'Purely false.',
        refutation: 'Ambedkar rejected past-life caste fatalism.',
      },
      3: {
        trapName: 'Anti-Literacy Absurdity',
        whyTempting: 'Purely false.',
        refutation: 'Ambedkar urged "Educate, Agitate, Organize."',
      },
    },
  },
  {
    id: 'anl-q216',
    number: 216,
    tier: 'Expert',
    subfield: 'buddha-and-his-dhamma',
    topic: 'Ambedkar’s *Paṭiccasamuppāda* Without Metaphysical Rebirth',
    sourceAnchor: 'The Buddha and His Dhamma, Book III & Book IV',
    stem: 'How does Ambedkar interpret *Paṭiccasamuppāda* (Dependent Origination) in *The Buddha and His Dhamma*?',
    options: [
      'As a fatalistic three-lifetime wheel binding souls to caste.',
      'As a universal law of natural and moral causation (*hetu-phala*) showing that every phenomenon—including human suffering and social injustice—arises from identifiable causes and can be ended by removing those causes.',
      'As a proof that *Īśvara* created the universe out of nothing.',
      'As a secret mantra for attaining wealth.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Instead of reading the 12 *nidānas* solely as a three-life soul-transmigration cycle (as in later *Visuddhimagga* commentary), Ambedkar emphasizes *paṭiccasamuppāda* as rational causal law: nothing happens without causes, so *dukkha* is neither accidental nor divinely ordained—it can be abolished by changing its causes.',
    teachingTakeaway:
      'In Navayāna, *Paṭiccasamuppāda* is the scientific-ethical logic of social transformation.',
    distractorAnalysis: {
      0: {
        trapName: 'Three-Lifetime Commentarial Trap',
        whyTempting: 'Buddhaghosa’s *Visuddhimagga* interprets the 12 *nidānas* across three lives.',
        refutation: 'Ambedkar explicitly rejected past-life fatalism in favor of empirical causation.',
      },
      2: {
        trapName: 'Creationist Error',
        whyTempting: 'Purely false.',
        refutation: '*Paṭiccasamuppāda* directly refutes creation ex nihilo by *Īśvara*.',
      },
      3: {
        trapName: 'Prosperity Mantra Error',
        whyTempting: 'Purely invented.',
        refutation: '*Paṭiccasamuppāda* is a philosophical principle of conditionality.',
      },
    },
  },
  {
    id: 'anl-q217',
    number: 217,
    tier: 'Advanced',
    subfield: 'dhamma-prajna-karuna-ethics',
    topic: 'Why *Sīla* Precedes *Prajñā* in Social Ethics',
    sourceAnchor: 'The Buddha and His Dhamma, Book III, Part III ("Sīla")',
    stem: 'In Ambedkar’s ethical reconstruction, why is *Sīla* (moral conduct / non-harming) foundational even for *Prajñā* (wisdom)?',
    options: [
      'Because without *Sīla* (fearlessness, truthfulness, non-exploitation), intellectual cleverness degenerates into sophistry that justifies oppression.',
      'Because *Sīla* forbids learning mathematics or law.',
      'Because *Sīla* means obeying Brahmin priests.',
      'Because *Prajñā* is only for non-human deities.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Ambedkar stresses that *Sīla* ("disposition not to do evil and disposition to do good") is the bedrock of character; without *Sīla*, brilliant scholars become apologists for caste (*Manu*), whereas *Sīla* + *Prajñā* + *Karuṇā* yields liberating *Saddhamma*.',
    teachingTakeaway:
      'Character (*Sīla*) disciplines intellect (*Prajñā*) so knowledge serves liberation rather than domination.',
    distractorAnalysis: {
      1: {
        trapName: 'Anti-Intellectualism',
        whyTempting: 'Purely false.',
        refutation: 'Ambedkar championed modern science, law, and economics.',
      },
      2: {
        trapName: 'Priestly Obedience',
        whyTempting: 'Purely false.',
        refutation: '*Sīla* is autonomous ethical self-discipline.',
      },
      3: {
        trapName: 'Deity Restriction',
        whyTempting: 'Purely false.',
        refutation: '*Prajñā* is a human capacity.',
      },
    },
  },
  {
    id: 'anl-q218',
    number: 218,
    tier: 'Intermediate',
    subfield: 'buddha-or-karl-marx',
    topic: 'Ambedkar on "One Man, One Vote" vs. "One Man, One Value"',
    sourceAnchor: 'B. R. Ambedkar, Final Constituent Assembly Address (Nov 25, 1949)',
    stem: 'What famous contrast did Ambedkar draw on November 25, 1949 between India’s political life and its social-economic life?',
    options: [
      'On January 26, 1950, India would enter a "life of contradictions": political equality ("one man, one vote and one vote, one value") alongside social and economic inequality denying "one man, one value."',
      'India had already achieved complete economic equality in 1949.',
      'Political equality should be abolished until economic equality is achieved.',
      'Only landowners should have one vote.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Ambedkar’s immortal warning: "In politics we will have equality and in social and economic life we will have inequality. In politics we will be recognizing the principle of one man one vote and one vote one value. In our social and economic life, we shall, by reason of our social and economic structure, continue to deny the principle of one man one value."',
    teachingTakeaway:
      '"One man, one value" is the bridge between constitutional democracy and Buddhist *Maitrī*—demanding social and economic justice.',
    distractorAnalysis: {
      1: {
        trapName: 'Complacent Denial',
        whyTempting: 'Purely false.',
        refutation: 'Ambedkar warned that inequality threatened the Republic’s survival.',
      },
      2: {
        trapName: 'Anti-Franchise Error',
        whyTempting: 'Purely false.',
        refutation: 'Ambedkar fiercely defended universal adult suffrage.',
      },
      3: {
        trapName: 'Property-Franchise Error',
        whyTempting: 'Colonial councils had property qualifications.',
        refutation: 'Ambedkar championed universal franchise from the 1928 Simon Commission onward.',
      },
    },
  },
  {
    id: 'anl-q219',
    number: 219,
    tier: 'Expert',
    subfield: 'contemporary-navayana-debate',
    topic: 'Is *Navayāna* Compatible with Classical *Anattā* and *Śūnyatā*?',
    sourceAnchor: 'Pradeep Gokhale (ed.), The Radical in Ambedkar (2018) & Contemporary Buddhist Philosophy',
    stem: 'How do contemporary Buddhist philosophers reconcile Ambedkar’s anti-essentialist critique of caste with classical Buddhist *anattā* (non-self) and *śūnyatā* (emptiness)?',
    options: [
      'Both *anattā*/*śūnyatā* and Ambedkar’s anti-caste critique dismantle illusory, fixed essences (*svabhāva* / *jāti-essence*), revealing human identity as relational, conditioned, and open to ethical transformation.',
      'Classical *śūnyatā* teaches that caste is an eternal, unconditioned essence.',
      'Ambedkar argued that every caste possesses an eternal *Ātman*.',
      'They cannot be reconciled because *śūnyatā* is a Vedic concept.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Philosophers note deep structural resonance: just as Nāgārjuna’s *śūnyatā* deconstructs *svabhāva* (intrinsic, independent essence), Ambedkar deconstructs *jāti*/*varṇa* as a fabricated social *svabhāva*—showing human beings are relationally constituted and free from birth-essence.',
    teachingTakeaway:
      'Anti-essentialism (*anattā*/*śūnyatā*) is the metaphysical ally of anti-caste liberation.',
    distractorAnalysis: {
      1: {
        trapName: 'Svabhāva Inversion',
        whyTempting: 'Purely false.',
        refutation: '*Śūnyatā* explicitly refutes *svabhāva* (intrinsic essence).',
      },
      2: {
        trapName: 'Ātman Inversion',
        whyTempting: 'Purely false.',
        refutation: 'Ambedkar rejected *Ātman* and caste essence.',
      },
      3: {
        trapName: 'Provenance Error',
        whyTempting: 'Purely false.',
        refutation: '*Śūnyatā* is a foundational Buddhist concept, not Vedic.',
      },
    },
  },
  {
    id: 'anl-q220',
    number: 220,
    tier: 'Advanced',
    subfield: 'contemporary-navayana-debate',
    topic: 'Dalit Panther Literature & Buddhist Metaphors',
    sourceAnchor: 'Namdeo Dhasal, Golpitha (1972) & Baburao Bagul’s Dalit Literary Theory',
    stem: 'How did the 1970s Dalit Panther writers (such as Namdeo Dhasal and Baburao Bagul) draw on Ambedkar’s 1956 Buddhist turn?',
    options: [
      'They combined Ambedkarite Buddhist rationalism, self-respect, and anti-caste iconoclasm with radical poetic revolt against both Brahmanical hierarchy and economic exploitation.',
      'They urged Dalits to return to *Manusmṛti* orthodoxy.',
      'They wrote exclusively in classical Sanskrit.',
      'They banned all references to Ambedkar.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Though Dalit Panthers fused Ambedkarite thought with global anti-racist and Marxist idioms, their foundational manifesto and poetry (Dhasal, Bagul, Daya Pawar) celebrated Ambedkar’s 1956 liberation as the birth of fearless, autonomous Dalit consciousness.',
    teachingTakeaway:
      'Dalit literature is the aesthetic flowering of the 1956 *Navayāna* awakening.',
    distractorAnalysis: {
      1: {
        trapName: 'Orthodoxy Inversion',
        whyTempting: 'Purely false.',
        refutation: 'Dalit Panthers fiercely attacked *Manusmṛti* and caste.',
      },
      2: {
        trapName: 'Linguistic Error',
        whyTempting: 'Purely false.',
        refutation: 'They wrote in fiery vernacular Marathi.',
      },
      3: {
        trapName: 'Iconoclastic Inversion',
        whyTempting: 'Purely false.',
        refutation: 'Ambedkar was their central inspiration.',
      },
    },
  },
  {
    id: 'anl-q221',
    number: 221,
    tier: 'Intermediate',
    subfield: 'buddha-and-his-dhamma',
    topic: 'The Buddha’s Rejection of *Tapas* (Self-Mortification) in Book I',
    sourceAnchor: 'The Buddha and His Dhamma, Book I, Part IV–V',
    stem: 'Why does Ambedkar emphasize Siddhārtha’s rejection of extreme bodily self-mortification (*attakilamathānuyoga*) before his Enlightenment?',
    options: [
      'To show that starving the body clouds *Prajñā* (reason) and serves no moral or social purpose—establishing the Middle Way (*Majjhimā Paṭipadā*) of healthy, balanced ethical effort.',
      'To argue that the Buddha preferred luxury palaces over meditation.',
      'To prove that fasting is the only path to *Nibbāna*.',
      'To endorse Jain extreme asceticism.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Book I, Siddhārtha tests extreme *tapas* for six years, collapses, accepts Sujātā’s nourishment, and concludes that torturing the body destroys mental clarity without ending human suffering—vindicating the Middle Way.',
    teachingTakeaway:
      'The Middle Way rejects both sensual indulgence and masochistic asceticism in favor of clear, compassionate *Prajñā*.',
    distractorAnalysis: {
      1: {
        trapName: 'Hedonism Trap',
        whyTempting: 'His five companions accused him of reverting to luxury when he ate Sujātā’s milk-rice.',
        refutation: 'The Middle Way avoids both luxury (*kāmasukhallikānuyoga*) and self-torture.',
      },
      2: {
        trapName: 'Ascetic Inversion',
        whyTempting: 'Purely false.',
        refutation: 'Siddhārtha explicitly abandoned extreme fasting.',
      },
      3: {
        trapName: 'Sectarian Confusion',
        whyTempting: 'Extreme *tapas* is associated with *Nigaṇṭha* (Jain) and Brahmanical *tapas* traditions.',
        refutation: 'The Buddha critiqued extreme self-mortification.',
      },
    },
  },
  {
    id: 'anl-q222',
    number: 222,
    tier: 'Expert',
    subfield: 'dhamma-prajna-karuna-ethics',
    topic: 'Why *Maitrī* Requires Structural Justice, Not Mere Pity',
    sourceAnchor: 'The Buddha and His Dhamma, Book III & Annihilation of Caste',
    stem: 'In Ambedkar’s ethics, how does *Maitrī* (civic fraternity/loving-kindness) differ from paternalistic upper-caste "charity" or "pity" toward untouchables?',
    options: [
      'Paternalistic pity preserves the giver’s superiority and the recipient’s subordination, whereas *Maitrī* demands dismantling hierarchy so both stand as equal moral agents.',
      'Paternalistic charity is forbidden in Buddhism.',
      '*Maitrī* means giving leftovers to servants.',
      'There is no difference between pity and *Maitrī*.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Ambedkar sharply critiqued Gandhian *Harijan* paternalism ("compassionate uplift" that kept *varṇa* intact). True *Maitrī* (like *Fraternity*) is horizontal solidarity among equals, never vertical condescension from above.',
    teachingTakeaway:
      'Pity looks down; *Maitrī* looks across as equals.',
    distractorAnalysis: {
      1: {
        trapName: 'Dāna Confusion',
        whyTempting: 'Buddhism values *dāna* (generosity).',
        refutation: 'True *dāna* is offered with respect (*sakkaccaṁ*), not caste condescension.',
      },
      2: {
        trapName: 'Demeaning Caricature',
        whyTempting: 'Purely false.',
        refutation: 'Ambedkar fought against demeaning leftover-dependency.',
      },
      3: {
        trapName: 'Synonymy Fallacy',
        whyTempting: 'Purely false.',
        refutation: 'Vertical pity and horizontal *Maitrī* have opposite social effects.',
      },
    },
  },
  {
    id: 'anl-q223',
    number: 223,
    tier: 'Advanced',
    subfield: 'buddha-or-karl-marx',
    topic: 'Ambedkar’s *Problem of the Rupee* & Economic Realism',
    sourceAnchor: 'B. R. Ambedkar, The Problem of the Rupee (1923) & States and Minorities (1947)',
    stem: 'How did Ambedkar’s formal training as an economist (Columbia PhD, LSE DSc) inform his later synthesis in *Buddha or Karl Marx*?',
    options: [
      'It enabled him to engage Marx’s critique of capital and class exploitation with rigorous economic literacy, while designing concrete constitutional-socialist institutions rather than vague moralizing.',
      'It convinced him to ignore poverty completely.',
      'It led him to advocate returning to cowrie-shell currency.',
      'It made him a disciple of Milton Friedman.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Unlike purely monastic or literary commentators, Ambedkar brought PhD-level monetary, fiscal, and agrarian economics to his dialogue with Marx—understanding exactly how land, credit, and industrial monopoly perpetuate caste-class subjugation.',
    teachingTakeaway:
      'Ambedkar’s *Navayāna* is uniquely grounded in both canonical *Dhamma* and rigorous institutional economics.',
    distractorAnalysis: {
      1: {
        trapName: 'Omission Error',
        whyTempting: 'Purely false.',
        refutation: 'Ambedkar led anti-*khoti* peasant struggles and drafted progressive labor laws as Labour Member (1942–1946).',
      },
      2: {
        trapName: 'Monetary Absurdity',
        whyTempting: 'Purely invented.',
        refutation: 'His LSE DSc (*The Problem of the Rupee*) shaped the founding of the Reserve Bank of India.',
      },
      3: {
        trapName: 'Anachronistic Monetarism',
        whyTempting: 'Both wrote about money.',
        refutation: 'Ambedkar advocated State Socialism and public welfare, not Chicago-school neoliberalism.',
      },
    },
  },
  {
    id: 'anl-q224',
    number: 224,
    tier: 'Basic',
    subfield: 'nagpur-conversion-22-vows',
    topic: 'U Chandramani Mahasthavir’s Role at Nagpur (1956)',
    sourceAnchor: 'Nagpur Deekshabhoomi Ceremony, Oct 14, 1956',
    stem: 'Who was the senior Burmese Theravāda monk who administered the *Tiśaraṇa* and *Pañcaśīla* to B. R. Ambedkar on October 14, 1956 at Nagpur?',
    options: [
      'Mahasthavir U Chandramani (of Kushinagar).',
      'The 14th Dalai Lama.',
      'D. T. Suzuki.',
      'Mahatma Gandhi.',
    ],
    correctIndex: 0,
    correctExplanation:
      '83-year-old Burmese Theravāda elder Mahasthavir U Chandramani (residing at Kushinagar) administered *Tiśaraṇa* and *Pañcaśīla* to Ambedkar and Savita Ambedkar, establishing canonical *Sangha* continuity before Ambedkar turned to initiate the vast assembly and administer the 22 Vows.',
    teachingTakeaway:
      'U Chandramani’s participation anchored the 1956 *Navayāna* initiation in unbroken Theravāda monastic lineage.',
    distractorAnalysis: {
      1: {
        trapName: 'Tibetan Confusion',
        whyTempting: 'The Dalai Lama arrived in India in 1959.',
        refutation: 'U Chandramani officiated at Nagpur in 1956.',
      },
      2: {
        trapName: 'Zen Confusion',
        whyTempting: 'D. T. Suzuki was active in the 1950s.',
        refutation: 'Suzuki was a Japanese Zen scholar, not at Nagpur.',
      },
      3: {
        trapName: 'Historical Absurdity',
        whyTempting: 'Purely false.',
        refutation: 'Gandhi died in 1948 and was not a Buddhist monk.',
      },
    },
  },
  {
    id: 'anl-q225',
    number: 225,
    tier: 'Expert',
    subfield: 'contemporary-navayana-debate',
    topic: 'Hermeneutic Legitimacy: *Navayāna* vs. "Protestant Buddhism"',
    sourceAnchor: 'Richard Gombrich & Gananath Obeyesekere, Buddhism Transformed (1988) vs. Navayāna Scholars',
    stem: 'Why do scholars of Dalit Buddhism critique applying the label "Protestant Buddhism" (coined for Sri Lankan middle-class modernism) uncritically to Ambedkar’s *Navayāna*?',
    options: [
      'Because "Protestant Buddhism" centers on bourgeois anti-colonial nationalism and Sinhala ethnic identity, whereas *Navayāna* is a subaltern anti-caste revolution challenging *indigenous* Brahmanical hegemony and defending constitutional pluralism.',
      'Because Ambedkarite Buddhists are literally Lutherans.',
      'Because Sri Lanka has no Buddhists.',
      'Because Ambedkar never read any English books.',
    ],
    correctIndex: 0,
    correctExplanation:
      'While Sri Lankan "Protestant Buddhism" (Anagarika Dharmapala) often aligned with Sinhala majoritarian nationalism against Western missionaries, Ambedkar’s *Navayāna* is an emancipatory movement of India’s most oppressed communities against *internal* caste tyranny.',
    teachingTakeaway:
      'Do not conflate majoritarian Buddhist modernism (Sri Lanka) with subaltern emancipatory Buddhism (Navayāna).',
    distractorAnalysis: {
      1: {
        trapName: 'Literalist Misreading',
        whyTempting: 'Takes "Protestant" literally.',
        refutation: 'Gombrich/Obeyesekere used "Protestant" sociologically, not Christian-doctrinally.',
      },
      2: {
        trapName: 'Geographic Falsehood',
        whyTempting: 'Purely false.',
        refutation: 'Sri Lanka is a historic Theravāda heartland.',
      },
      3: {
        trapName: 'Biographical Falsehood',
        whyTempting: 'Purely false.',
        refutation: 'Ambedkar was one of the most widely read scholars of his era.',
      },
    },
  },
  {
    id: 'anl-q226',
    number: 226,
    tier: 'Intermediate',
    subfield: 'critique-of-chaturvarnya',
    topic: 'Social Endosmosis in *Annihilation of Caste*',
    sourceAnchor: 'Annihilation of Caste (1936), §14',
    stem: 'What metaphor borrowed from biology/physics (via John Dewey) does Ambedkar use in Section 14 of *Annihilation of Caste* to describe the free flow of ideas, sympathy, and fellowship blocked by caste?',
    options: [
      'Genetic mutation.',
      'Photosynthesis.',
      '"Social endosmosis"—where every social group shares in varied interests and communicates freely with others.',
      'Radioactive decay.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In §14, Ambedkar writes that an ideal society should be mobile and full of channels for conveying a change taking place in one part to other parts—there must be "social endosmosis," which caste’s rigid walls completely block.',
    teachingTakeaway:
      'Caste is anti-democratic because it prevents *social endosmosis*—turning society into isolated, mutually hostile silos.',
    distractorAnalysis: {
      0: {
        trapName: 'Biological Distractor',
        whyTempting: 'Sounds scientific.',
        refutation: 'Ambedkar specifically uses the Deweyan term "social endosmosis."',
      },
      1: {
        trapName: 'Botanical Distractor',
        whyTempting: 'Purely invented.',
        refutation: 'Not used in *Annihilation of Caste*.',
      },
      3: {
        trapName: 'Physics Distractor',
        whyTempting: 'Purely invented.',
        refutation: 'Not used in §14.',
      },
    },
  },
  {
    id: 'anl-q227',
    number: 227,
    tier: 'Advanced',
    subfield: 'critique-of-chaturvarnya',
    topic: 'Why Caste Destroys Public Spirit and Charity',
    sourceAnchor: 'Annihilation of Caste (1936), §13',
    stem: 'In Section 13 of *Annihilation of Caste*, how does Ambedkar argue that caste corrupts even seemingly virtuous acts like charity and public spirit among Hindus?',
    options: [
      'Caste makes people too generous to strangers.',
      'Caste forces all charity to be donated to Buddhist *vihāras*.',
      'Caste narrows loyalty and charity exclusively to one’s own caste-fellows, destroying universal public spirit and making virtue "caste-bound."',
      'Caste prohibits all forms of philanthropy.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Ambedkar observes in §13: "Caste has killed public spirit. Caste has destroyed the sense of public charity. Caste has made public opinion impossible. A Hindu’s public is his caste." Virtue becomes parochial.',
    teachingTakeaway:
      '"A Hindu’s public is his caste"—parochial loyalty masquerades as virtue while starving universal civic solidarity.',
    distractorAnalysis: {
      0: {
        trapName: 'Inversion Error',
        whyTempting: 'Purely false.',
        refutation: 'Ambedkar argues caste restricts sympathy to one’s own *jāti*.',
      },
      1: {
        trapName: 'Historical Falsehood',
        whyTempting: 'Purely false.',
        refutation: 'Caste-Hindu philanthropy rarely funded Buddhist institutions.',
      },
      3: {
        trapName: 'Overstatement Error',
        whyTempting: 'Purely false.',
        refutation: 'Charity exists, but it is channeled inside caste lines.',
      },
    },
  },
  {
    id: 'anl-q228',
    number: 228,
    tier: 'Expert',
    subfield: 'buddha-and-his-dhamma',
    topic: 'Why Ambedkar Included the *Sigālovāda* Lay Ethics in Book III',
    sourceAnchor: 'The Buddha and His Dhamma, Book III, Part V & Sigālovāda Sutta (DN 31)',
    stem: 'Why does Ambedkar give prominent place to the *Sigālovāda Sutta* (the Buddha’s ethics for householders) in *The Buddha and His Dhamma*?',
    options: [
      'Because it commands laypeople to worship the six cardinal directions literally.',
      'Because it commands slaves to never seek freedom.',
      'Because it transforms ritual direction-worship into reciprocal duties among parents/children, teachers/students, spouses, friends, employers/workers, and ascetics—proving Buddhism has a concrete civic ethic.',
      'Because it is a Vedic hymn.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In the *Sigālovāda Sutta*, the young householder Sigāla is worshipping the six directions; the Buddha redirects him to honor six *human relationships* through mutual respect, fair wages, rest, and care—demonstrating that Dhamma is ethical social reciprocity.',
    teachingTakeaway:
      'The *Sigālovāda Sutta* exemplifies Ambedkar’s thesis: Buddhism replaces superstitious ritual with reciprocal human responsibility.',
    distractorAnalysis: {
      0: {
        trapName: 'Ritual Literalism Trap',
        whyTempting: 'Sigāla is doing that *before* the Buddha teaches him.',
        refutation: 'The Buddha explicitly reinterprets the six directions ethically.',
      },
      1: {
        trapName: 'Pro-Slavery Distortion',
        whyTempting: 'Purely false.',
        refutation: 'The sutta requires employers to assign work according to strength, pay fair wages, provide healthcare, and grant leave.',
      },
      3: {
        trapName: 'Provenance Error',
        whyTempting: 'Purely false.',
        refutation: 'It is Dīgha Nikāya 31, a core Pāli Buddhist sutta.',
      },
    },
  },
  {
    id: 'anl-q229',
    number: 229,
    tier: 'Intermediate',
    subfield: 'dhamma-prajna-karuna-ethics',
    topic: 'Ambedkar’s *Dhammapada* Ethics: Mind as Forerunner',
    sourceAnchor: 'The Buddha and His Dhamma, Book III & Dhammapada vv. 1–2',
    stem: 'Why does *The Buddha and His Dhamma* echo the *Dhammapada*’s opening principle ("Mind precedes all phenomena; mind is their chief")?',
    options: [
      'To argue that material poverty is imaginary.',
      'To deny that physical bodies exist.',
      'To emphasize that moral transformation—shedding caste arrogance and internalized slavery—begins with cultivating *citta* through *Prajñā* and *Maitrī*.',
      'To claim that thinking alone builds bridges without labor.',
    ],
    correctIndex: 2,
    correctExplanation:
      'While Ambedkar never reduced material oppression to mere illusion, he recognized that caste is a "notion, a state of the mind" (*Annihilation of Caste* §20) and that Dalit liberation requires mental decolonization (*citta-pariyodapana*) alongside structural reform.',
    teachingTakeaway:
      'Because caste lives in the mind as well as in law, mental emancipation (*citta-pariyodapana*) is indispensable.',
    distractorAnalysis: {
      0: {
        trapName: 'Idealist Escapism',
        whyTempting: 'Vulgar idealism denies material suffering.',
        refutation: 'Ambedkar fought material poverty and untouchability relentlessly.',
      },
      1: {
        trapName: 'Solipsistic Error',
        whyTempting: 'Purely false.',
        refutation: 'Ambedkar’s Book IV explicitly affirms physical elements (*mahābhūtas*).',
      },
      3: {
        trapName: 'Magical Thinking Error',
        whyTempting: 'Purely invented.',
        refutation: 'Buddhism pairs right intention with right action and right livelihood.',
      },
    },
  },
  {
    id: 'anl-q230',
    number: 230,
    tier: 'Expert',
    subfield: 'nagpur-conversion-22-vows',
    topic: 'The 22 Vows as Speech-Act & Performative Sovereignty',
    sourceAnchor: '22 Vows (Bāīs Pratijñā), Oct 14, 1956',
    stem: 'Philosophically, why did Ambedkar compose the 22 Vows in the first-person singular ("I shall have no faith...", "I believe...", "I will endeavour...") rather than third-person doctrinal prose?',
    options: [
      'Because he forgot how to write in the third person.',
      'Because he wanted the vows to be secret.',
      'Because first-person performative speech-acts (*pratijñā*) enact individual moral agency and sovereign self-reconstitution—transforming passive victims of caste into self-authoring citizens of *Dhamma*.',
      'Because third-person grammar is forbidden in Marathi.',
    ],
    correctIndex: 2,
    correctExplanation:
      'By speaking each vow aloud in the first person ("I"), half a million people who had been denied voice and agency under caste performed a collective act of sovereign self-determination—claiming moral authorship of their new identity.',
    teachingTakeaway:
      'The 22 Vows are performative liberation: speaking "I renounce... I affirm..." constitutes a new moral subject.',
    distractorAnalysis: {
      0: {
        trapName: 'Trivializing Fabrication',
        whyTempting: 'Purely false.',
        refutation: 'Ambedkar was a master of legal and philosophical prose.',
      },
      1: {
        trapName: 'Esoteric Error',
        whyTempting: 'Purely false.',
        refutation: 'They were chanted publicly by ~500,000 people.',
      },
      3: {
        trapName: 'Grammatical Falsehood',
        whyTempting: 'Purely false.',
        refutation: 'Marathi has full third-person grammar.',
      },
    },
  },
  {
    id: 'anl-q231',
    number: 231,
    tier: 'Basic',
    subfield: 'south-asian-dalit-antecedents',
    topic: 'Krishnaji Arjun Keluskar’s 1907 Gift',
    sourceAnchor: 'Biographical Accounts of B. R. Ambedkar (1907)',
    stem: 'What book did Marathi scholar Krishnaji Arjun Keluskar gift to young Bhimrao Ambedkar in 1907 upon his passing the matriculation examination?',
    options: [
      'The *Manusmṛti*.',
      'Karl Marx’s *Das Kapital*.',
      'Keluskar’s own Marathi biography of the Buddha (*Bhagavān Gautama Buddhāñce Caritra*).',
      'A commentary on the Rigveda.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In 1907, when Bhimrao became one of the first Mahārs to pass matriculation, K. A. Keluskar gifted him his Marathi *Life of Gautama Buddha*—planting the lifelong seed that blossomed 49 years later at Nagpur.',
    teachingTakeaway:
      'Ambedkar’s engagement with the Buddha began in 1907, nearly half a century before 1956.',
    distractorAnalysis: {
      0: {
        trapName: 'Opponent Text Error',
        whyTempting: 'Purely false.',
        refutation: 'Ambedkar burned *Manusmṛti* in 1927.',
      },
      1: {
        trapName: 'Marxist Anachronism',
        whyTempting: 'Purely false.',
        refutation: 'Ambedkar read Marx later at Columbia/LSE.',
      },
      3: {
        trapName: 'Vedic Error',
        whyTempting: 'Purely false.',
        refutation: 'Keluskar’s gift was specifically his biography of the Buddha.',
      },
    },
  },
  {
    id: 'anl-q232',
    number: 232,
    tier: 'Intermediate',
    subfield: 'buddha-or-karl-marx',
    topic: 'Ambedkar’s *Mooknayak* (1920) & *Bahishkrit Bharat* (1927)',
    sourceAnchor: 'Ambedkar’s Marathi Journalism (1920–1956)',
    stem: 'Why did Ambedkar launch newspapers like *Mooknayak* ("Leader of the Voiceless", 1920), *Bahishkrit Bharat* (1927), and later *Prabuddha Bharat* (1956)?',
    options: [
      'To publish stock market tips for landlords.',
      'To promote British colonial censorship.',
      'Because mainstream caste-controlled media ignored or distorted Dalit struggles, requiring an independent subaltern press to awaken critical consciousness (*Prajñā*).',
      'Because he wanted to ban all books.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Recognizing that Dalits had no voice in the nationalist press, Ambedkar built an independent Marathi print sphere—culminating in renaming *Janata* to *Prabuddha Bharat* ("Awakened India") in 1956.',
    teachingTakeaway:
      'The evolution from *Mooknayak* ("Voiceless") to *Prabuddha Bharat* ("Enlightened India") traces Ambedkar’s entire emancipatory arc.',
    distractorAnalysis: {
      0: {
        trapName: 'Commercial Distractor',
        whyTempting: 'Purely false.',
        refutation: 'These papers ran at constant financial sacrifice for human rights.',
      },
      1: {
        trapName: 'Colonialist Caricature',
        whyTempting: 'Purely false.',
        refutation: 'Ambedkar’s journalism defended free expression and anti-caste democracy.',
      },
      3: {
        trapName: 'Absurdity',
        whyTempting: 'Purely false.',
        refutation: 'Ambedkar was a lifelong bibliophile and publisher.',
      },
    },
  },
  {
    id: 'anl-q233',
    number: 233,
    tier: 'Expert',
    subfield: 'buddha-and-his-dhamma',
    topic: 'Ambedkar’s Reading of *Majjhima* & *Dīgha* Dialogues on Caste (Assalāyana, Sonadaṇḍa, Ambaṭṭha)',
    sourceAnchor: 'The Buddha and His Dhamma, Book II & III; MN 93, DN 3, DN 4',
    stem: 'Which three canonical Pāli dialogues does Ambedkar’s *TBHD* draw upon to show the Buddha dismantling Brahmin claims of birth-superiority through Socratic cross-examination?',
    options: [
      'The *Bhagavad Gītā*, *Manusmṛti*, and *Arthaśāstra*.',
      'Only the *Tibetan Book of the Dead*.',
      'The *Ambaṭṭha Sutta*, *Sonadaṇḍa Sutta*, and *Assalāyana Sutta*—where the Buddha forces Brahmin interlocutors to concede that morality (*sīla*) and wisdom (*paññā*), not birth (*jāti*), define true worth.',
      'The *Yoga Vāsiṣṭha* and *Devī Māhātmya*.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In *Ambaṭṭha* (DN 3), *Sonadaṇḍa* (DN 4), and *Assalāyana* (MN 93), the Buddha uses gentle Socratic questioning to get proud Brahmins to admit that a virtuous, wise person of any birth is superior to an immoral Brahmin—canonical ammunition Ambedkar weaves throughout *TBHD*.',
    teachingTakeaway:
      'The Buddha’s Socratic method in the Pāli Nikāyas makes Brahmins refute their own birth-pride from their own premises.',
    distractorAnalysis: {
      0: {
        trapName: 'Brahmanical Texts Error',
        whyTempting: 'Purely false.',
        refutation: 'None of those three is a Buddhist sutta.',
      },
      1: {
        trapName: 'Tibetan Misattribution',
        whyTempting: 'Purely false.',
        refutation: 'The *Bardo Thodol* is not a Pāli Nikāya dialogue on caste.',
      },
      3: {
        trapName: 'Purāṇic/Vedāntic Error',
        whyTempting: 'Purely false.',
        refutation: 'Those are non-Buddhist Sanskrit texts.',
      },
    },
  },
  {
    id: 'anl-q234',
    number: 234,
    tier: 'Advanced',
    subfield: 'contemporary-navayana-debate',
    topic: 'Is *Navayāna* "Atheistic Humanism" or Authentic Buddhism?',
    sourceAnchor: 'Contemporary Navayāna Philosophy Debates (Gokhale, Queen, Sangharakshita)',
    stem: 'How do scholars like Sangharakshita and Pradeep Gokhale answer the charge that Ambedkar’s *Navayāna* is "merely secular humanism, not real Buddhism"?',
    options: [
      'They agree that Ambedkar had no interest in Buddhism.',
      'They claim Ambedkar secretly believed in Brahmā.',
      'They show that *Navayāna* retains core Buddhist pillars—*Tiśaraṇa*, *Pañcaśīla*, *Anattā*, *Anicca*, *Paṭiccasamuppāda*, *Prajñā*, *Karuṇā*, *Maitrī*, and the *Sangha*—while demythologizing non-essential supernaturalism.',
      'They argue secular humanism and Buddhism are legally the same word.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Unlike purely secular humanism, *Navayāna* centers on the historical Buddha as exemplar, *Tiśaraṇa* and *Pañcaśīla* liturgy, *citta-pariyodapana* (mental purification), *Prajñā–Karuṇā*, and *Sangha* community—constituting an authentic modern *yāna* of Buddhism.',
    teachingTakeaway:
      'Non-theistic does not mean non-Buddhist: early Buddhism itself was non-theistic and anti-metaphysical.',
    distractorAnalysis: {
      0: {
        trapName: 'Concession Error',
        whyTempting: 'Purely false.',
        refutation: 'Ambedkar devoted the last decade of his life to studying and writing *TBHD*.',
      },
      1: {
        trapName: 'Theistic Fabrication',
        whyTempting: 'Purely false.',
        refutation: 'Vow 1 explicitly renounces Brahmā.',
      },
      3: {
        trapName: 'Legalistic Confusion',
        whyTempting: 'Purely invented.',
        refutation: 'Their defense is philosophical and textual, not a legal pun.',
      },
    },
  },
  {
    id: 'anl-q235',
    number: 235,
    tier: 'Intermediate',
    subfield: 'dhamma-prajna-karuna-ethics',
    topic: 'Buddha’s *Bhavatu Sabba Maṅgalaṁ* vs. Caste-Exclusive Blessings',
    sourceAnchor: 'Navayāna *Vandanā* Liturgy & Pāli *Maṅgala* Tradition',
    stem: 'Why do Navayāna gatherings close with universal *Maitrī* wishes (*Sabbe sattā sukhī hontu* — "May all beings be happy") rather than caste-specific blessings?',
    options: [
      'Because Pāli has no words for specific castes.',
      'Because universal *Maitrī* actively trains the mind to overcome resentment and extend goodwill across all social boundaries without exception.',
      'Because it is required by the British Parliament.',
      'Because only monks are allowed to say it.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Chanting *Sabbe sattā sukhī hontu* ("May all beings be happy, peaceful, and free from suffering") embodies *Maitrī* as an inclusive, boundary-dissolving ethical practice.',
    teachingTakeaway:
      'Universal *Maitrī* refuses the logic of caste resentment, aiming at universal human emancipation.',
    distractorAnalysis: {
      0: {
        trapName: 'Linguistic Falsehood',
        whyTempting: 'Purely false.',
        refutation: 'Pāli has terms for *brāhmaṇa, khattiya, vessa, sudda, caṇḍāla*.',
      },
      2: {
        trapName: 'Colonial Fabrication',
        whyTempting: 'Purely false.',
        refutation: 'It is a classical Buddhist liturgical blessing.',
      },
      3: {
        trapName: 'Clerical Monopoly Error',
        whyTempting: 'Purely false.',
        refutation: 'All lay participants chant it together.',
      },
    },
  },
  {
    id: 'anl-q236',
    number: 236,
    tier: 'Expert',
    subfield: 'buddha-or-karl-marx',
    topic: 'Why Ambedkar’s *Fraternity* Differs from Marxist *Class Solidarity*',
    sourceAnchor: 'Ambedkar, "Buddha or Karl Marx" & Constituent Assembly Debates',
    stem: 'How does Ambedkar’s Buddhist-constitutional concept of *Fraternity* (*Maitrī*) differ from Marxist "proletarian class solidarity"?',
    options: [
      'Proletarian solidarity unites one class *against* another through class hatred and violent struggle, whereas *Maitrī*-based Fraternity seeks universal ethical fellowship across humanity while dismantling exploitative structures.',
      'Proletarian solidarity includes landlords and kings.',
      '*Maitrī* forbids workers from forming unions.',
      'They are completely identical in every detail.',
    ],
    correctIndex: 0,
    correctExplanation:
      'While Ambedkar strongly supported labor unions and anti-exploitation struggles, he warned in *Buddha or Karl Marx* that building society on hatred (*dosa*) and violent class war corrupts the victor; *Maitrī* seeks justice without dehumanizing hatred.',
    teachingTakeaway:
      'Fight unjust *structures* fiercely; cultivate *Maitrī* rather than permanent hatred toward human beings.',
    distractorAnalysis: {
      1: {
        trapName: 'Marxist Inversion',
        whyTempting: 'Purely false.',
        refutation: 'Marxist solidarity excludes the bourgeoisie/landlords as class enemies.',
      },
      2: {
        trapName: 'Anti-Union Error',
        whyTempting: 'Purely false.',
        refutation: 'Ambedkar championed trade union rights as Labour Member (1942–1946).',
      },
      3: {
        trapName: 'Identity Fallacy',
        whyTempting: 'Purely false.',
        refutation: 'Ambedkar explicitly contrasted the Buddha’s *maitrī* with Marxist class violence.',
      },
    },
  },
  {
    id: 'anl-q237',
    number: 237,
    tier: 'Advanced',
    subfield: 'south-asian-dalit-antecedents',
    topic: 'Bhadant Ānand Kausalyāyan & the Hindi Translation of *TBHD*',
    sourceAnchor: 'Bhadant Ānand Kausalyāyan, Buddha aur Unkā Dhamma (Hindi trans. of TBHD)',
    stem: 'How did Bhadant Ānand Kausalyāyan contribute to the spread of Ambedkar’s *Navayāna* across North India?',
    options: [
      'He translated *The Buddha and His Dhamma* into Hindi, wrote *Manusmṛti Jalāī Kyon Gaī?* ("Why Was Manusmṛti Burned?"), and founded *bhikkhu* training centers in Nagpur (Deekshabhoomi).',
      'He opposed Ambedkar’s 1956 conversion.',
      'He translated *TBHD* exclusively into Latin.',
      'He argued that North Indian Dalits should remain inside caste-Hinduism.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Born in Punjab and closely associated with Rahul Sankrityayan and Ambedkar, Bhadant Ānand Kausalyāyan was a towering Hindi Buddhist scholar-monk who translated *TBHD* into Hindi, defended the 1927 *Manusmṛti* burning, and nurtured Dalit-Buddhist leadership in Nagpur.',
    teachingTakeaway:
      'Kausalyāyan bridged North Indian rationalist Buddhism and Ambedkar’s 1956 *Navayāna* movement.',
    distractorAnalysis: {
      1: {
        trapName: 'Opposition Inversion',
        whyTempting: 'Purely false.',
        refutation: 'He was one of Ambedkar’s staunchest monastic allies.',
      },
      2: {
        trapName: 'Language Fabrication',
        whyTempting: 'Purely false.',
        refutation: 'He translated it into Hindi.',
      },
      3: {
        trapName: 'Ideological Inversion',
        whyTempting: 'Purely false.',
        refutation: 'He actively promoted Buddhist conversion.',
      },
    },
  },
  {
    id: 'anl-q238',
    number: 238,
    tier: 'Basic',
    subfield: 'nagpur-conversion-22-vows',
    topic: 'Vows 13–17: *Pañcaśīla* in the 22 Vows',
    sourceAnchor: '22 Vows (Bāīs Pratijñā), Vows 13–17',
    stem: 'What classical Buddhist ethical code is directly incorporated into Vows 13 through 17 of Ambedkar’s 22 Vows?',
    options: [
      'The Vedic *Aśvamedha* sacrifice.',
      'The Four *Āśramas* of Manu.',
      'The Five Precepts (*Pañcaśīla*): abstaining from killing, stealing, sexual misconduct, lying, and intoxicants.',
      'The Eightfold Yoga of Patañjali.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Vows 13–17 state verbatim the Five Precepts: I shall not kill, steal, indulge in sexual misconduct, tell lies, or drink/consume intoxicants—grounding the Nagpur conversion in universal Buddhist *sīla*.',
    teachingTakeaway:
      'Nearly a quarter of the 22 Vows (Vows 13–17) consist of the classical *Pañcaśīla*.',
    distractorAnalysis: {
      0: {
        trapName: 'Vedic Sacrifice Error',
        whyTempting: 'Purely false.',
        refutation: 'Vows 1–8 reject Vedic/Brahmanical rites.',
      },
      1: {
        trapName: 'Dharmaśāstra Error',
        whyTempting: 'Purely false.',
        refutation: 'Ambedkar rejected Manu’s *varṇāśrama* order.',
      },
      3: {
        trapName: 'Yoga Sūtra Confusion',
        whyTempting: 'Both have ethical restraints (*yama*).',
        refutation: 'Vows 13–17 are specifically the Buddhist *Pañcaśīla*.',
      },
    },
  },
  {
    id: 'anl-q239',
    number: 239,
    tier: 'Expert',
    subfield: 'buddha-and-his-dhamma',
    topic: 'Ambedkar’s Treatment of *Nāma-Rūpa* and *Viññāṇa* in Book IV',
    sourceAnchor: 'The Buddha and His Dhamma, Book IV, Part II ("Rebirth" & "Consciousness")',
    stem: 'In Book IV of *The Buddha and His Dhamma*, how does Ambedkar explain consciousness (*viññāṇa*) in relation to the body?',
    options: [
      'As an immortal, unchanging spirit that floats out of the skull at death.',
      'As an emergent phenomenon conditioned by physical sense-organs and elements—ceasing with bodily dissolution rather than migrating as a soul.',
      'As a gift bestowed exclusively upon Brahmins.',
      'As a synonym for *Īśvara*.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Consistent with his anti-eternalist, scientific-naturalist reading of *anattā*, Ambedkar treats consciousness as dependent on bodily sense-bases (*āyatana*) and conditions—rejecting any disembodied migrating soul (*jīva*/*ātman*).',
    teachingTakeaway:
      'Ambedkar’s *anattā* is uncompromising: consciousness is conditioned and embodied, never a ghost in the machine.',
    distractorAnalysis: {
      0: {
        trapName: 'Soul-Migration Trap',
        whyTempting: 'Popular Hinduism and some folk Buddhisms imagine a migrating spirit.',
        refutation: 'Ambedkar explicitly rejects a migrating consciousness-soul.',
      },
      2: {
        trapName: 'Caste Essentialism',
        whyTempting: 'Purely false.',
        refutation: 'Consciousness is universal to sentient beings.',
      },
      3: {
        trapName: 'Theistic Confusion',
        whyTempting: 'Purely false.',
        refutation: 'Buddhism rejects *Īśvara*.',
      },
    },
  },
  {
    id: 'anl-q240',
    number: 240,
    tier: 'Intermediate',
    subfield: 'contemporary-navayana-debate',
    topic: 'How *Navayāna* Reclaims Ashoka’s *Dhammacakka* & Lion Capital',
    sourceAnchor: 'National Symbols of India (1947–1950) & Navayāna Civic Identity',
    stem: 'What symbolic continuity links Ambedkar’s work on India’s national symbols (1947–1950) to his 1956 *Navayāna* conversion?',
    options: [
      'The 24-spoked Ashokan *Dhammacakka* on the national flag and the Sarnath Lion Capital as the state emblem—embedding Buddhist egalitarianism into the Republic’s public iconography.',
      'The selection of Manu’s portrait as the national emblem.',
      'The adoption of a Vedic sacrificial altar on the national flag.',
      'Banning all Ashokan inscriptions.',
    ],
    correctIndex: 0,
    correctExplanation:
      'India’s adoption of the Ashokan *Dhammacakka* (Wheel of Dhamma) and Sarnath Lion Capital (*Satyameva Jayate* beneath the four lions) reflects the constitutional recovery of India’s Buddhist egalitarian heritage—a heritage Ambedkar later made explicit at Nagpur.',
    teachingTakeaway:
      'India’s Republic already bears the Buddhist *Dhammacakka* at its center; Navayāna makes its egalitarian ethics lived reality.',
    distractorAnalysis: {
      1: {
        trapName: 'Manu Emblem Myth',
        whyTempting: 'Purely false.',
        refutation: 'The Sarnath Lion Capital is the state emblem.',
      },
      2: {
        trapName: 'Vedic Flag Myth',
        whyTempting: 'Purely false.',
        refutation: 'The central wheel is the Ashokan *Dhammacakka*.',
      },
      3: {
        trapName: 'Historical Erasure',
        whyTempting: 'Purely false.',
        refutation: 'Ashokan edicts are celebrated national heritage.',
      },
    },
  },
  {
    id: 'anl-q241',
    number: 241,
    tier: 'Advanced',
    subfield: 'critique-of-chaturvarnya',
    topic: 'Why Ambedkar Rejected "Reforming Caste from Within" After 1935',
    sourceAnchor: 'Annihilation of Caste (1936), §§20–26 & Yeola Speech (1935)',
    stem: 'What decisive sociological realization led Ambedkar to conclude in *Annihilation of Caste* that caste cannot be reformed merely by persuasive appeals to Hindu conscience?',
    options: [
      'Because Brahmins had no printing presses.',
      'Because caste is sustained by sacred *Śāstric* authority and vested material/status interests of the privileged—asking a privileged class to surrender its sacred monopoly voluntarily is historically naive.',
      'Because British law forbade Hindus from inter-dining.',
      'Because Dalits refused to learn how to read.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Ambedkar observed that priests and upper castes derive immense material, social, and psychological prestige from *Śāstric* hierarchy ("It is a mistake to suppose that the Brahmin will ever lead a movement to destroy caste"). Hence Dalits must organize and exit.',
    teachingTakeaway:
      'Power rarely dismantles its own sacred legitimation voluntarily; emancipation must be claimed by the oppressed.',
    distractorAnalysis: {
      0: {
        trapName: 'Technological Myth',
        whyTempting: 'Purely false.',
        refutation: 'Upper-caste elites dominated Indian print media.',
      },
      2: {
        trapName: 'Colonial Law Fabrication',
        whyTempting: 'Purely false.',
        refutation: 'No British law banned inter-dining.',
      },
      3: {
        trapName: 'Victim-Blaming Inversion',
        whyTempting: 'Purely false.',
        refutation: 'Dalits fought tirelessly for access to schools and literacy.',
      },
    },
  },
  {
    id: 'anl-q242',
    number: 242,
    tier: 'Expert',
    subfield: 'buddha-or-karl-marx',
    topic: 'Ambedkar’s *Hindu Code Bill* (1948–1951) as Anti-Caste & Buddhist Ethics',
    sourceAnchor: 'B. R. Ambedkar, Hindu Code Bill Debates (1948–1951) & Resignation Statement (Oct 1951)',
    stem: 'Why did Ambedkar resign as India’s first Law Minister in 1951 over the obstruction of the Hindu Code Bill, and how does this connect to his 1916 caste theory?',
    options: [
      'Because the Hindu Code Bill sought to abolish caste endogamy and patriarchal subordination (granting women property, divorce, and inter-caste marriage rights)—striking at the exact endogamous locks he had diagnosed in 1916.',
      'Because he wanted to restore *sati* and child marriage.',
      'Because he opposed women’s inheritance rights.',
      'Because he wanted to make Sanskrit the sole legal language.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In 1916, Ambedkar proved that caste survives by controlling women’s marriage and inheritance. His 1948–1951 Hindu Code Bill gave women equal inheritance, divorce rights, monogamy, and legal validity to inter-caste marriages—its sabotage by conservatives led to his 1951 resignation and accelerated his turn to Buddhism.',
    teachingTakeaway:
      'Ambedkar’s resignation over the Hindu Code Bill was a direct struggle against patriarchal caste-endogamy.',
    distractorAnalysis: {
      1: {
        trapName: 'Patriarchal Inversion',
        whyTempting: 'Purely false.',
        refutation: 'Ambedkar fought *against* child marriage and patriarchal tutelage.',
      },
      2: {
        trapName: 'Inheritance Inversion',
        whyTempting: 'Purely false.',
        refutation: 'He championed daughters’ equal inheritance rights.',
      },
      3: {
        trapName: 'Linguistic Error',
        whyTempting: 'Purely false.',
        refutation: 'The Bill was drafted in modern legal English.',
      },
    },
  },
  {
    id: 'anl-q243',
    number: 243,
    tier: 'Intermediate',
    subfield: 'dhamma-prajna-karuna-ethics',
    topic: 'Why *Dhamma* Is Universal Rather Than Tribal or National',
    sourceAnchor: 'The Buddha and His Dhamma, Book III, Part I',
    stem: 'In Book III of *The Buddha and His Dhamma*, why does Ambedkar insist that *Dhamma* is universal rather than bound to a single tribe, nation, or caste?',
    options: [
      'Because *Dhamma* is grounded in universal human capacities—suffering, reason (*Prajñā*), and compassion (*Karuṇā*)—which belong to all human beings regardless of birth or geography.',
      'Because the Buddha forbade anyone in India from practicing it.',
      'Because *Dhamma* is an international trade treaty.',
      'Because *Dhamma* requires everyone to speak the same language.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Unlike ethnic or caste religions tied to sacred geography or birth-lineage, *Dhamma* is rooted in universal human experience (*dukkha*, *sīla*, *prajñā*, *karuṇā*) and is open to every human being ("like the sky, with room for all").',
    teachingTakeaway:
      '*Dhamma*’s universality is moral, not imperial: it belongs to whoever practices righteousness.',
    distractorAnalysis: {
      1: {
        trapName: 'Geographic Inversion',
        whyTempting: 'Purely false.',
        refutation: 'The Buddha taught across northern India and welcomed everyone.',
      },
      2: {
        trapName: 'Commercial Reduction',
        whyTempting: 'Purely invented.',
        refutation: '*Dhamma* is ethical-spiritual law, not a trade pact.',
      },
      3: {
        trapName: 'Linguistic Monopolism',
        whyTempting: 'Purely false.',
        refutation: 'The Buddha explicitly permitted teaching in each region’s own tongue.',
      },
    },
  },
  {
    id: 'anl-q244',
    number: 244,
    tier: 'Expert',
    subfield: 'contemporary-navayana-debate',
    topic: 'Inter-Sectional Dialogue: Ambedkarite *Navayāna* & Black Liberation Thought',
    sourceAnchor: 'W. E. B. Du Bois–Ambedkar Correspondence (1946) & Suraj Yengde, Caste Matters (2019)',
    stem: 'What historical connection links Ambedkar’s anti-caste liberation philosophy with African American civil rights and Black liberation thought?',
    options: [
      'Ambedkar corresponded with W. E. B. Du Bois in 1946 comparing the plight of Dalits and African Americans, and later Dalit movements (such as the Dalit Panthers) drew inspiration from Black solidarity alongside Ambedkar’s *Navayāna*.',
      'Ambedkar argued that race and caste have nothing to teach each other.',
      'W. E. B. Du Bois converted Ambedkar to Christianity.',
      'Ambedkar opposed the abolition of slavery in the US.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In July 1946, Ambedkar wrote to W. E. B. Du Bois noting the deep parallel between the condition of Untouchables in India and Black Americans, requesting a copy of the NAACP’s UN petition—a solidarity later deepened by the Dalit Panthers and contemporary scholars like Suraj Yengde and Isabel Wilkerson.',
    teachingTakeaway:
      'Ambedkar situated Dalit emancipation within a global struggle against graded human hierarchy.',
    distractorAnalysis: {
      1: {
        trapName: 'Isolationist Error',
        whyTempting: 'Ambedkar distinguished caste from race analytically, yet saw deep political solidarity.',
        refutation: 'He actively reached out to Du Bois in 1946.',
      },
      2: {
        trapName: 'Biographical Fabrication',
        whyTempting: 'Purely false.',
        refutation: 'Ambedkar embraced Buddhism, not Christianity.',
      },
      3: {
        trapName: 'Moral Inversion',
        whyTempting: 'Purely false.',
        refutation: 'Ambedkar admired Abraham Lincoln and the abolitionist struggle.',
      },
    },
  },
  {
    id: 'anl-q245',
    number: 245,
    tier: 'Intermediate',
    subfield: 'buddha-and-his-dhamma',
    topic: 'The Buddha’s Attitude Toward Miraculous "Superstition" in *TBHD* Book VIII',
    sourceAnchor: 'The Buddha and His Dhamma, Book VIII ("The Man Who Was Siddhartha Gautama")',
    stem: 'In Book VIII of *The Buddha and His Dhamma*, what human portrait of the Buddha does Ambedkar leave with the reader?',
    options: [
      'A distant, wrathful deity demanding blood sacrifices.',
      'An accessible, deeply compassionate, intellectually fearless human teacher—tireless in walking among the poor, comforting the bereaved (like Kisā Gotamī), and reasoning with critics.',
      'A silent hermit who never spoke to householders.',
      'A military conqueror.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Book VIII gathers intimate vignettes of the Buddha’s humanity: his patience, humor, lack of anger (*akkodhena jine kodhaṁ*), tender care for sick monks, and gentle wisdom with grieving mothers like Kisā Gotamī—showing a fully human exemplar anyone can emulate.',
    teachingTakeaway:
      'A divine Buddha can only be worshipped; a human Buddha (*Book VIII*) can be *emulated*.',
    distractorAnalysis: {
      0: {
        trapName: 'Wrathful Deity Error',
        whyTempting: 'Purely false.',
        refutation: 'The Buddha opposed animal sacrifice and anger.',
      },
      2: {
        trapName: 'Hermit Misreading',
        whyTempting: 'Purely false.',
        refutation: 'The Buddha taught householders, kings, and outcastes for 45 years.',
      },
      3: {
        trapName: 'Militarist Distortion',
        whyTempting: 'Purely false.',
        refutation: 'The Buddha was a teacher of peace.',
      },
    },
  },
  {
    id: 'anl-q246',
    number: 246,
    tier: 'Advanced',
    subfield: 'nagpur-conversion-22-vows',
    topic: 'Why the 22 Vows Include Both Negative (1–8) and Positive (9–22) Commitments',
    sourceAnchor: '22 Vows (Bāīs Pratijñā), Oct 14, 1956',
    stem: 'What pedagogical logic explains why Ambedkar’s 22 Vows begin with eight negative renunciations (Vows 1–8) before moving to fourteen positive affirmations (Vows 9–22)?',
    options: [
      'You must first clear the mental and ritual ground of caste-deity dependency and priestly mediation (1–8) so that positive Buddhist equality, *Pañcaśīla*, and *Prajñā–Karuṇā* (9–22) are not re-absorbed into Hindu syncretism.',
      'Negative vows were meant only for men, positive vows only for women.',
      'Vows 1–8 were added by mistake.',
      'Vows 9–22 contradict Vows 1–8.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Historically, Hinduism absorbed heterodox movements by treating their founders as *avatāras* and keeping caste rituals intact. Vows 1–8 build a protective firewall against syncretic re-absorption, while Vows 9–22 construct a positive ethical and civic life.',
    teachingTakeaway:
      'Deconstruction (Vows 1–8) + Reconstruction (Vows 9–22) = irreversible psychological and social emancipation.',
    distractorAnalysis: {
      1: {
        trapName: 'Gender-Split Fabrication',
        whyTempting: 'Purely invented.',
        refutation: 'All 22 Vows were taken equally by women and men.',
      },
      2: {
        trapName: 'Accidental Error',
        whyTempting: 'Purely false.',
        refutation: 'Ambedkar carefully drafted every single vow.',
      },
      3: {
        trapName: 'Contradiction Fallacy',
        whyTempting: 'Purely false.',
        refutation: 'They form a unified, coherent sequence.',
      },
    },
  },
  {
    id: 'anl-q247',
    number: 247,
    tier: 'Expert',
    subfield: 'buddha-or-karl-marx',
    topic: 'Ambedkar’s *Annihilation of Caste* + *Buddha or Karl Marx* Synthesis',
    sourceAnchor: 'Annihilation of Caste (1936) & "Buddha or Karl Marx" (1956)',
    stem: 'Read together, how do *Annihilation of Caste* (1936) and *Buddha or Karl Marx* (1956) form a single coherent political philosophy?',
    options: [
      '1936 diagnoses *religion-sanctioned caste* as India’s foundational barrier to democracy and socialism; 1956 proposes *Navayāna Dhamma* as the non-violent, democratic moral revolution capable of achieving socialism without dictatorship.',
      '1936 defends caste, while 1956 defends Soviet dictatorship.',
      'Both essays argue that religion should be abolished by secret police.',
      'Both essays reject constitutional democracy.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In 1936, Ambedkar proved that neither political independence nor Marxist class-struggle could succeed while caste-religion ruled Indian minds. In 1956, he offered *Dhamma* as the constructive alternative: a rational, egalitarian moral community achieving the ends of socialism through democratic *Maitrī*.',
    teachingTakeaway:
      '1936 is the diagnosis (caste blocks democracy and socialism); 1956 is the cure (*Dhamma* grounds both).',
    distractorAnalysis: {
      1: {
        trapName: 'Double Inversion',
        whyTempting: 'Purely false.',
        refutation: '1936 attacks caste; 1956 critiques Marxist dictatorship.',
      },
      2: {
        trapName: 'Police-State Error',
        whyTempting: 'Purely false.',
        refutation: 'Ambedkar championed *Saddhamma* and civil liberties.',
      },
      3: {
        trapName: 'Anti-Democratic Error',
        whyTempting: 'Purely false.',
        refutation: 'Ambedkar was India’s foremost constitutional democrat.',
      },
    },
  },
  {
    id: 'anl-q248',
    number: 248,
    tier: 'Intermediate',
    subfield: 'south-asian-dalit-antecedents',
    topic: 'Rahul Sankrityayan’s *Bauddha Darśana* & Anti-Caste Rationalism',
    sourceAnchor: 'Rahul Sankrityayan, Bauddha Darśana (1942) & Volgā se Gaṅgā (1943)',
    stem: 'How did the Hindi polymath and Buddhist scholar-monk Rahul Sankrityayan contribute to the pre-1956 Indian intellectual climate that Ambedkar engaged?',
    options: [
      'By recovering Tibetan/Sanskrit Buddhist logic (*Pramāṇavārttika*), writing accessible Hindi works on *anattā* and *paṭiccasamuppāda*, and linking Buddhism to rationalist anti-caste critique.',
      'By defending the divine infallibility of the Vedas.',
      'By banning Hindi translations of Buddhist texts.',
      'By arguing that Dharmakīrti was a follower of Manu.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Rahul Sankrityayan’s expeditions to Tibet recovered lost Sanskrit Buddhist philosophical manuscripts (Dharmakīrti’s *Pramāṇavārttika*), while his Hindi writings popularized Buddhism as a rational, anti-caste, non-theistic philosophy across North India.',
    teachingTakeaway:
      'Sankrityayan, Kosambi, Narasu, and Thass formed the vibrant Indian Buddhist-rationalist milieu preceding 1956.',
    distractorAnalysis: {
      1: {
        trapName: 'Vedic Inversion',
        whyTempting: 'Purely false.',
        refutation: 'Sankrityayan was a staunch rationalist critic of Vedic orthodoxy.',
      },
      2: {
        trapName: 'Censorship Error',
        whyTempting: 'Purely false.',
        refutation: 'He translated major Pāli and Sanskrit texts into Hindi.',
      },
      3: {
        trapName: 'Philosophical Absurdity',
        whyTempting: 'Purely false.',
        refutation: 'Dharmakīrti fiercely critiqued Vedic *apauruṣeyatva*.',
      },
    },
  },
  {
    id: 'anl-q249',
    number: 249,
    tier: 'Advanced',
    subfield: 'contemporary-navayana-debate',
    topic: 'What Makes *Navayāna* a Living "Philosophy of Liberation" Today?',
    sourceAnchor: 'Contemporary Navayāna Philosophy & Global Buddhist Studies',
    stem: 'In contemporary global philosophy, why is Ambedkar’s *Navayāna* increasingly studied alongside Latin American Liberation Theology and Engaged Buddhism?',
    options: [
      'Because it demonstrates how an indigenous philosophical tradition can be rigorously re-read from the standpoint of the oppressed (*subaltern hermeneutics*) to dismantle structural hierarchy and build democratic fraternity.',
      'Because it requires converts to abandon all civic participation.',
      'Because it teaches that social inequality is spiritually good.',
      'Because it is a purely medieval monastic movement.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Scholars compare Ambedkar’s *Navayāna* to Liberation Theology because both read foundational canons from the vantage point of the marginalized—insisting that authentic spirituality must confront structural injustice in history.',
    teachingTakeaway:
      '*Navayāna* is India’s premier philosophy of liberation: uniting *Prajñā*, *Karuṇā*, and constitutional *Maitrī*.',
    distractorAnalysis: {
      1: {
        trapName: 'Quietist Error',
        whyTempting: 'Purely false.',
        refutation: '*Navayāna* demands active civic engagement.',
      },
      2: {
        trapName: 'Inequality Inversion',
        whyTempting: 'Purely false.',
        refutation: 'Equality is its core vow.',
      },
      3: {
        trapName: 'Chronological Error',
        whyTempting: 'Purely false.',
        refutation: '*Navayāna* was inaugurated in 1956.',
      },
    },
  },
  {
    id: 'anl-q250',
    number: 250,
    tier: 'Expert',
    subfield: 'contemporary-navayana-debate',
    topic: 'Capstone Synthesis: *Prajñā, Karuṇā, Śīla, Maitrī* & Constitutional Republic',
    sourceAnchor: 'Ambedkar’s Corpus (1916–1956): Annihilation of Caste, Constitution of India, TBHD, 22 Vows, Buddha or Karl Marx',
    stem: 'Which synthesis most accurately captures the philosophical unity of B. R. Ambedkar’s entire lifework from *Castes in India* (1916) to *The Buddha and His Dhamma* (1957)?',
    options: [
      'A purely negative critique of Hinduism with no positive social, constitutional, or ethical vision.',
      'An endorsement of violent class dictatorship as the only cure for caste.',
      'A unified emancipatory project: dismantling birth-bound graded inequality (*chaturvarnya*), enshrining Liberty–Equality–Fraternity in constitutional law, and grounding democratic citizenship in the Buddha’s non-theistic *Dhamma* of *Prajñā*, *Karuṇā*, and *Maitrī*.',
      'A defense of hereditary *varṇa* by worth (*guṇa-karma*) within a monarchical state.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Across forty years (1916–1956), Ambedkar’s sociology (*Castes in India*, *Annihilation of Caste*), constitutionalism (1950 Constitution, *States and Minorities*), and Buddhist reconstruction (*22 Vows*, *TBHD*, *Buddha or Karl Marx*) form one coherent arc: emancipating humanity from sacred hierarchy into rational, compassionate, democratic fellowship.',
    teachingTakeaway:
      'Ambedkar’s ultimate legacy: *Saddhamma* and Constitutional Democracy are two halves of one revolution for human dignity.',
    distractorAnalysis: {
      0: {
        trapName: 'Purely-Negative Caricature',
        whyTempting: 'Critics often reduce Ambedkar to anti-Hindu polemics.',
        refutation: 'Ambedkar built a massive positive architecture: the Indian Constitution, *TBHD*, and *Navayāna* community institutions.',
      },
      1: {
        trapName: 'Bolshevik Misattribution',
        whyTempting: 'Purely false.',
        refutation: 'Ambedkar explicitly rejected violent dictatorship in *Buddha or Karl Marx*.',
      },
      3: {
        trapName: 'Gandhian/Monarchist Inversion',
        whyTempting: 'Purely false.',
        refutation: 'Ambedkar refuted *varṇa* by worth in 1936 and championed a democratic republic.',
      },
    },
  },
];
