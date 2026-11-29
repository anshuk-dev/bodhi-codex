import type { ExamQuestion } from '../../../types/philosophy.ts';

export const questionsPart2: ExamQuestion[] = [
  {
    id: 'bmr-q-151',
    number: 151,
    tier: 'Basic',
    subfield: 'mcmahan-buddhist-modernism',
    topic: 'Heinz Bechert’s Coinage (1966)',
    sourceAnchor: 'Heinz Bechert, Buddhismus, Staat und Gesellschaft (1966)',
    stem: 'Which scholar originally introduced the analytical category *Buddhistischer Modernismus* ("Buddhist modernism") in 1966 to classify modern rationalized, lay-centered Asian Buddhist movements?',
    options: [
      'Colonel Henry Steel Olcott',
      'T.W. Rhys Davids',
      'German Indologist Heinz Bechert',
      'Robert H. Sharf',
    ],
    correctIndex: 2,
    correctExplanation:
      'In his 1966 study *Buddhismus, Staat und Gesellschaft in den Ländern des Theravāda-Buddhismus*, Heinz Bechert coined *Buddhistischer Modernismus*—framing modern rationalist, socially engaged, demythologized Buddhism as a distinct historical formation rather than mere decay.',
    teachingTakeaway:
      'Bechert (1966) coined "Buddhist modernism" first; Obeyesekere (1970) & Gombrich (1988) added "Protestant Buddhism"; McMahan (2008) mapped its Western cultural genealogy.',
    distractorAnalysis: {
      0: {
        trapName: 'Actor-Analyst Confusion',
        whyTempting: 'Olcott was a prime *practitioner* of Buddhist modernism.',
        refutation: 'Olcott lived in 1832–1907 and never used the 1966 sociological term.',
      },
      1: {
        trapName: 'Victorian Philologist Swap',
        whyTempting: 'Rhys Davids shaped modern views of Buddhism.',
        refutation: 'Rhys Davids believed he was recovering "original Buddhism," not coining a sociology of modernism.',
      },
      3: {
        trapName: 'Later Critic Swap',
        whyTempting: 'Sharf wrote a landmark 1995 critique of Buddhist modernism.',
        refutation: 'Sharf built upon Bechert’s earlier 1966 terminology.',
      },
    },
  },
  {
    id: 'bmr-q-152',
    number: 152,
    tier: 'Basic',
    subfield: 'mcmahan-buddhist-modernism',
    topic: 'McMahan’s Definition of Buddhist Modernism',
    sourceAnchor: 'David L. McMahan, The Making of Buddhist Modernism (2008), Ch. 1',
    stem: 'How does David L. McMahan characterize "Buddhist modernism" overall in *The Making of Buddhist Modernism* (2008)?',
    options: [
      'As an authentic, completely unchanged preservation of 5th-century BCE Magadhan monasticism',
      'As an illegitimate Western consumer counterfeit with zero authentic Asian participation',
      'As a genuinely hybrid historical formation co-created through global dialogue between Asian Buddhist reformers and Western modernity (science, Protestantism, psychology, Romanticism)',
      'As a movement restricted exclusively to California Zen centers after 1965',
    ],
    correctIndex: 2,
    correctExplanation:
      'McMahan refuses both "pure essence recovered" and "fake Western distortion," demonstrating how Sri Lankan, Burmese, Chinese, and Japanese reformers joined Western thinkers to produce hybrid Buddhist modernisms.',
    teachingTakeaway:
      'Hybridity is not a synonym for inauthenticity: just as Chinese Buddhism fused with Daoism, modern Buddhism fused with Enlightenment science and Romanticism.',
    distractorAnalysis: {
      0: {
        trapName: 'Modernist Amnesia',
        whyTempting: 'Many contemporary Dharma books claim exactly this.',
        refutation: 'McMahan’s entire book disproves the myth that modernist forms are untouched antiquity.',
      },
      1: {
        trapName: 'Traditionalist Purism',
        whyTempting: 'Critics sometimes dismiss Westernized Dharma as pure fabrication.',
        refutation: 'McMahan highlights decisive Asian pioneers (Dharmapala, Soyen Shaku, Ledi, Taixu) as primary co-authors.',
      },
      3: {
        trapName: 'Geographic Truncation',
        whyTempting: '1960s California is famous.',
        refutation: 'Buddhist modernism began in 19th-century Colombo, Rangoon, Kyoto, and Shanghai.',
      },
    },
  },
  {
    id: 'bmr-q-153',
    number: 153,
    tier: 'Intermediate',
    subfield: 'mcmahan-buddhist-modernism',
    topic: 'McMahan’s Concept of Demythologization',
    sourceAnchor: 'David L. McMahan, The Making of Buddhist Modernism (2008), Ch. 2',
    stem: 'In McMahan’s framework, what hermeneutical operation is "demythologization" performing when a modern teacher says, "Mount Meru, *devas*, and hungry ghosts are just cultural metaphors from ancient India"?',
    options: [
      'Literalizing canonical geography against modern astronomy',
      'Restoring classical Vinaya monastic hierarchy over lay authority',
      'Extracting an alleged rational-ethical core by declaring traditional cosmological beings and miracles non-essential mythic wrapping incompatible with scientific naturalism',
      'Elevating Pure Land prayers to Amitābha above all ethical conduct',
    ],
    correctIndex: 2,
    correctExplanation:
      'Drawing an analogy to Protestant theologian Rudolf Bultmann, McMahan shows how demythologization treats cosmology, miracles, and spirit realms as dispensable ancient clothing wrapped around timeless psychological/causal truths.',
    teachingTakeaway:
      'Demythologization protects Dharma’s scientific credibility—yet quietly assumes modern disenchanted naturalism is the final judge of ancient texts.',
    distractorAnalysis: {
      0: {
        trapName: 'Cosmological Literalism',
        whyTempting: 'Some conservative monastics actually defended Meru early on.',
        refutation: 'Demythologization does the exact opposite of literalizing Mount Meru.',
      },
      1: {
        trapName: 'Detraditionalization Reversal',
        whyTempting: 'Another McMahan engine.',
        refutation: 'Vinaya hierarchy concerns *authority*, not cosmological demythologizing.',
      },
      3: {
        trapName: 'Devotional Reversal',
        whyTempting: 'Pure Land is huge in Asia.',
        refutation: 'Demythologization tends to downplay or allegorize literal Pure Land heavens.',
      },
    },
  },
  {
    id: 'bmr-q-154',
    number: 154,
    tier: 'Intermediate',
    subfield: 'mcmahan-buddhist-modernism',
    topic: 'McMahan’s Concept of Detraditionalization',
    sourceAnchor: 'David L. McMahan, The Making of Buddhist Modernism (2008), Ch. 2 & 7',
    stem: 'Which shift in epistemic authority defines McMahan’s category of "detraditionalization"?',
    options: [
      'Replacing individual judgment with unquestioning obedience to village *bhikkhus*',
      'Requiring all lay meditators to memorize the entire Pāli *Vinaya* before sitting',
      'Transferring authority from institutional lineage, monastic hierarchy, and external ritual toward autonomous individual judgment and private interior verification',
      'Reinstating royal *dhammarāja* patronage in Mandalay',
    ],
    correctIndex: 2,
    correctExplanation:
      'Echoing Charles Taylor’s "expressive individualism," detraditionalization relocates spiritual authority inside the sovereign individual—who curates practices from books or retreats while feeling free to discard institutional traditions that feel "dogmatic."',
    teachingTakeaway:
      'Detraditionalization turns "taking Refuge in the Sangha" into an optional lifestyle accessory rather than binding institutional belonging.',
    distractorAnalysis: {
      0: {
        trapName: 'Traditional Authority',
        whyTempting: 'Describes premodern deference.',
        refutation: 'Detraditionalization *dismantles* deference to external hierarchy.',
      },
      1: {
        trapName: 'Scholastic Barrier Fabrication',
        whyTempting: 'Traditional education memorized texts.',
        refutation: 'Detraditionalization bypasses heavy textual/monastic prerequisites.',
      },
      3: {
        trapName: 'Political Nostalgia',
        whyTempting: 'Royal loss triggered Burmese lay meditation.',
        refutation: 'Royal restoration is the antithesis of individual detraditionalization.',
      },
    },
  },
  {
    id: 'bmr-q-155',
    number: 155,
    tier: 'Basic',
    subfield: 'mcmahan-buddhist-modernism',
    topic: 'Psychologization of the Six Realms',
    sourceAnchor: 'David L. McMahan, The Making of Buddhist Modernism (2008), Ch. 2',
    stem: 'Which example best illustrates the "psychologization" engine of Buddhist modernism?',
    options: [
      'Interpreting the six realms of rebirth (*hell, hungry ghost, animal, human, asura, deva*) not as future literal rebirth destinations, but as fluctuating psychological moods we experience within a single workday',
      'Building a grand stūpa to transfer karmic merit (*puñña*) to deceased ancestors',
      'Debating whether past and future *dharmas* possess *svabhāva* in Sarvāstivāda Abhidharma',
      'Performing a Sinhala *pirit* chanting ceremony for rain and good harvest',
    ],
    correctIndex: 0,
    correctExplanation:
      'From Chögyam Trungpa’s psychological readings of Tibetan realms to contemporary mindfulness workshops, psychologization translates cosmological rebirth destinies into internal emotional syndromes (e.g., *preta* = addictive craving; *naraka* = rage).',
    teachingTakeaway:
      'Psychologization preserves traditional imagery vividly while stripping away its literal trans-life karmic cosmology.',
    distractorAnalysis: {
      1: {
        trapName: 'Traditional Ritual Economy',
        whyTempting: 'Core practice across Buddhist Asia.',
        refutation: 'Merit transfer presupposes literal post-mortem realms rather than internal psychology.',
      },
      2: {
        trapName: 'Classical Scholasticism',
        whyTempting: 'Abhidharma analyzes consciousness deeply.',
        refutation: 'Sarvāstivāda ontological realism is classical Indian scholasticism, not modern therapeutic psychologization.',
      },
      3: {
        trapName: 'Vernacular Liturgy',
        whyTempting: 'Traditional village Buddhism.',
        refutation: '*Paritta* chanting assumes cosmological *devas* and karmic blessing, not modern psychotherapy.',
      },
    },
  },
  {
    id: 'bmr-q-156',
    number: 156,
    tier: 'Advanced',
    subfield: 'mcmahan-buddhist-modernism',
    topic: 'Kālāma Sutta in Modernist Detraditionalization',
    sourceAnchor: 'AN 3.65 (Kālāma Sutta); Bhikkhu Bodhi (1988); McMahan (2008)',
    stem: 'Why do scholars like Bhikkhu Bodhi and David McMahan critique the popular modernist slogan calling the *Kālāma Sutta* (AN 3.65) "the Buddha’s Charter of Free Inquiry endorsing pure empiricist individualism"?',
    options: [
      'Because the *Kālāma Sutta* explicitly commands villagers to worship Brahmā blindly',
      'Because the sutta’s title was forged in 19th-century London by Rhys Davids',
      'Because the Buddha was advising *uncommitted non-Buddhist skeptics* how to avoid harmful greed/hatred/delusion by consulting both personal moral testing *and* the consensus of the wise (*viññū*)—not encouraging disciples to discard lineage or cosmology',
      'Because the *Kālāma Sutta* forbids any personal observation in meditation',
    ],
    correctIndex: 2,
    correctExplanation:
      'In AN 3.65, the Buddha tells perplexed villagers neither to accept hearsay nor mere personal opinion (*diṭṭhi-nijjhānakkhanti*—actually listed among the 10 *unreliable* sources!), but to test whether actions foster greed, hatred, and delusion and whether they are praised by the wise (*viññūpasattha*). Modernism omits half the list to turn it into Enlightenment individualism.',
    teachingTakeaway:
      'Always read the *entire* list of 10 discarded grounds in AN 3.65: it rejects *both* blind tradition *and* arbitrary personal reasoning!',
    distractorAnalysis: {
      0: {
        trapName: 'Theistic Inversion',
        whyTempting: 'Kālāmas heard many teachers.',
        refutation: 'The Buddha explicitly warns against blind reliance on sacred scripture or teacher prestige.',
      },
      1: {
        trapName: 'Conspiracy Fabrication',
        whyTempting: 'PTS popularized it globally.',
        refutation: 'AN 3.65 (*Kesamutti Sutta*) is a genuine early canonical sutta with Chinese Āgama parallels (*MA* 16).',
      },
      3: {
        trapName: 'Anti-Empirical Reversal',
        whyTempting: 'Balances modernist overstatement.',
        refutation: 'The Buddha does tell them "when you know for yourselves..." (*attanā va jāneyyātha*), specifically regarding ethical wholesomeness.',
      },
    },
  },
  {
    id: 'bmr-q-157',
    number: 157,
    tier: 'Advanced',
    subfield: 'mcmahan-buddhist-modernism',
    topic: 'Romanticism vs. Early Nikāyas on Nature & Interdependence',
    sourceAnchor: 'David L. McMahan, The Making of Buddhist Modernism (2008), Ch. 3–6; Thanissaro Bhikkhu (2002)',
    stem: 'How does the Romantic–Transcendentalist strand of Buddhist modernism (Emerson, Thoreau, Watts, Snyder) alter the traditional Nikāya valence of dependent origination (*paṭiccasamutpāda*)?',
    options: [
      'It recasts *paṭiccasamutpāda* from a sober diagnosis of how suffering (*dukkha*) arises so we can dismantle craving into an ecstatic celebration of organic cosmic oneness with Nature',
      'It turns *paṭiccasamutpāda* into a mechanistic 18th-century Newtonian clockwork devoid of beauty',
      'It rejects ecological interdependence as a capitalist myth',
      'It restricts *paṭiccasamutpāda* exclusively to post-mortem hell realms',
    ],
    correctIndex: 0,
    correctExplanation:
      'As McMahan and Thanissaro both demonstrate, early Pāli suttas invoke *paṭiccasamutpāda* primarily to map the causal chain producing *dukkha* and inspire *nibbidā* (disenchantment/release). Romantic-inflected modernism—drawing via D.T. Suzuki and Huayan’s Indra’s Net on Emersonian nature mysticism—transforms interdependence into joyous belonging in a living web.',
    teachingTakeaway:
      'Early Nikāyas: interdependence explains why *saṃsāra* traps us; Romantic modernism: interdependence proves we belong joyfully to the cosmos.',
    distractorAnalysis: {
      1: {
        trapName: 'Scientific vs. Romantic Swap',
        whyTempting: 'McMahan covers both currents.',
        refutation: 'Mechanistic clockwork describes Scientific Buddhism, whereas Romanticism celebrates living organic wholeness.',
      },
      2: {
        trapName: 'Eco-Inversion',
        whyTempting: 'Some critics question "Interbeing" rhetoric.',
        refutation: 'Gary Snyder and Deep Ecology enthusiastically embraced interdependence.',
      },
      3: {
        trapName: 'Cosmological Narrowing',
        whyTempting: 'Rebirth links appear in the 12 *nidānas*.',
        refutation: 'Romantic modernism minimized rebirth realms rather than restricting *paṭiccasamutpāda* to hells.',
      },
    },
  },
  {
    id: 'bmr-q-158',
    number: 158,
    tier: 'Expert',
    subfield: 'mcmahan-buddhist-modernism',
    topic: 'Robert Sharf’s Critique of "Meditative Experience"',
    sourceAnchor: 'Robert H. Sharf, "Buddhist Modernism and the Rhetoric of Meditative Experience" (Numen 42, 1995)',
    stem: 'What central historical claim does Robert H. Sharf challenge in his landmark 1995 article "Buddhist Modernism and the Rhetoric of Meditative Experience"?',
    options: [
      'That the Pāli Canon contains any words describing breath or posture',
      'That classical Asian monasteries ever used meditation halls',
      'The modernist assumption that private, unmediated subjective "experience" (*taiken* / Jamesian mysticism) served historically as the decisive universal essence and authority of Asian Buddhism',
      'That William James ever wrote *The Varieties of Religious Experience*',
    ],
    correctIndex: 2,
    correctExplanation:
      'Sharf shows that elevating inner, pre-linguistic subjective experience as the ultimate court of religious truth entered modern Zen (via Nishida and D.T. Suzuki reading William James) and modern *vipassanā* apologetics—whereas premodern Asian sanghas regulated authority primarily through Vinaya orthopraxy, ritual mastery, and textual lineage.',
    teachingTakeaway:
      'Sharf targets *experiential foundationalism* (the modern theory that religion’s essence is private non-conceptual feeling), not the historical existence of contemplative manuals.',
    distractorAnalysis: {
      0: {
        trapName: 'Overstatement Caricature',
        whyTempting: 'Casual readers misread Sharf as denying all ancient meditation.',
        refutation: 'Sharf explicitly cites *Satipaṭṭhāna* and *Visuddhimagga* taxonomies as prescriptive monastic maps.',
      },
      1: {
        trapName: 'Institutional Falsehood',
        whyTempting: 'Chan *zendo* halls are famously institutionalized.',
        refutation: 'Sharf analyzes *how* medieval Chan halls functioned liturgically and symbolically rather than claiming they didn’t exist.',
      },
      3: {
        trapName: 'Bibliographical Nonsense',
        whyTempting: 'None—James’s 1902 book is central.',
        refutation: 'Sharf explicitly traces Nishida’s *pure experience* back to William James.',
      },
    },
  },
  {
    id: 'bmr-q-159',
    number: 159,
    tier: 'Intermediate',
    subfield: 'mcmahan-buddhist-modernism',
    topic: 'Erich Fromm & D.T. Suzuki (1960)',
    sourceAnchor: 'D.T. Suzuki, Erich Fromm & Richard De Martino, Zen Buddhism and Psychoanalysis (1960)',
    stem: 'What historic 1957 Cuernavaca workshop and 1960 book marked a watershed in McMahan’s "psychologization" of Buddhism in the West?',
    options: [
      'Colonel Olcott’s *Buddhist Catechism* revised with Sigmund Freud',
      'T.W. Rhys Davids’s *Lectures on Freudian Nirvana*',
      '*Zen Buddhism and Psychoanalysis*, co-authored by D.T. Suzuki, psychoanalyst Erich Fromm, and Richard De Martino',
      'Mahāsī Sayadaw’s *Psychotherapy of the Abdomen*',
    ],
    correctIndex: 2,
    correctExplanation:
      'Convened in Mexico in 1957 and published in 1960, the Suzuki–Fromm dialogue explicitly mapped Zen *satori* onto humanistic psychoanalysis’s goal of overcoming existential alienation and making the unconscious conscious—cementing the therapist-Dharma alliance.',
    teachingTakeaway:
      'Before 1970s mindfulness clinics, D.T. Suzuki and Erich Fromm forged the postwar template translating awakening into psychological wholeness.',
    distractorAnalysis: {
      0: {
        trapName: 'Chronological Impossible',
        whyTempting: 'Both engaged modern mind sciences.',
        refutation: 'Olcott died in 1907 before Freud’s dialogue with Eastern traditions peaked.',
      },
      1: {
        trapName: 'Invented Title',
        whyTempting: 'Caroline Rhys Davids wrote *Buddhist Psychology*.',
        refutation: 'T.W. Rhys Davids never lectured on Freudian *nirvāṇa*.',
      },
      3: {
        trapName: 'Fake Book Title',
        whyTempting: 'Clinical psychologists later used Mahāsī noting.',
        refutation: 'Mahāsī wrote *Practical Insight Meditation*, never a psychotherapy book of that title.',
      },
    },
  },
  {
    id: 'bmr-q-160',
    number: 160,
    tier: 'Intermediate',
    subfield: 'mcmahan-buddhist-modernism',
    topic: 'Charles Taylor’s "Buffered Self" & Expressive Individualism',
    sourceAnchor: 'David L. McMahan, The Making of Buddhist Modernism (2008), Ch. 2 & 7; Charles Taylor, A Secular Age (2007)',
    stem: 'Why does David McMahan invoke philosopher Charles Taylor’s account of modern Western "inwardness" and "expressive individualism" to explain Western Buddhist meditation?',
    options: [
      'Because Taylor argues modern Westerners effortlessly embrace external spirit-demons and ancestral ghosts',
      'Because modern Westerners experience the self as an interior psychological space seeking authentic self-expression—making silent solo meditation feel instantly natural while making bowing to relics or merit-transfer feel alien',
      'Because Charles Taylor converted to Burmese Theravāda in 1965',
      'Because Taylor claimed Buddhism invented European Enlightenment rationalism',
    ],
    correctIndex: 1,
    correctExplanation:
      'McMahan draws on Taylor’s history of Western modernity (*Sources of the Self* / *A Secular Age*) to show why modern practitioners intuitively treat "going inside the mind" as real spirituality while dismissing external cosmic spirits (*porous self*) and ritual merit as "superstition."',
    teachingTakeaway:
      'What feels "intuitively obvious" to a modern meditator—inner mind = real, outer ritual = hollow—is itself a product of post-Reformation Western subjectivity.',
    distractorAnalysis: {
      0: {
        trapName: 'Porous vs. Buffered Inversion',
        whyTempting: 'Taylor discusses the premodern *porous self* open to spirits.',
        refutation: 'Modernity produced the *buffered self*, insulated from cosmic spirits.',
      },
      2: {
        trapName: 'Biographical Fabrication',
        whyTempting: 'Taylor wrote respectfully on Buddhism later.',
        refutation: 'Charles Taylor is a Catholic-background Canadian philosopher.',
      },
      3: {
        trapName: 'Causal Reversal',
        whyTempting: 'Voltaire and Schopenhauer admired Asian sages.',
        refutation: 'Taylor traced inwardness through Augustine, Descartes, Locke, and Romanticism—not Buddhism.',
      },
    },
  },
  {
    id: 'bmr-q-161',
    number: 161,
    tier: 'Advanced',
    subfield: 'mcmahan-buddhist-modernism',
    topic: 'Affirmation of Ordinary Life in Modern Buddhism',
    sourceAnchor: 'David L. McMahan, The Making of Buddhist Modernism (2008), Ch. 8 (Mindfulness & Ordinary Life)',
    stem: 'How does McMahan explain the tremendous contemporary popularity of "washing the dishes mindfully" and sanctifying ordinary daily routines?',
    options: [
      'As strictly identical to early Pāli *jhāna* instructions that urge monks to enjoy domestic householder chores indefinitely',
      'As a fusion of East Asian Chan/Zen "everyday mind is the Way" aesthetics with the Reformation-era Western "affirmation of ordinary life" (sanctifying domestic work and lay family existence over monastic cloisters)',
      'As a direct borrowing from 19th-century Burmese royal court etiquette',
      'As an invention of Eugène Burnouf in 1844',
    ],
    correctIndex: 1,
    correctExplanation:
      'McMahan weaves together Charles Taylor’s "affirmation of ordinary life" (Protestant sanctification of kitchen/shop vocations), Romantic poetic attention to humble daily objects, and Chan/Thich Nhat Hanh’s "mindfulness in dishwashing"—contrasting sharply with classical monastic renunciation of household entanglement.',
    teachingTakeaway:
      'Even "mindful dishwashing" carries both Zen heritage (*ordinary mind*) and Protestant–Romantic elevation of domestic everydayness.',
    distractorAnalysis: {
      0: {
        trapName: 'Nikāya Retrojection',
        whyTempting: '*Sampajañña* covers daily monastic postures.',
        refutation: 'Early Nikāyas explicitly describe household life as "dusty" (*sambādha*) compared to the open air of renunciation (*pabbajjā*).',
      },
      2: {
        trapName: 'Courtly Misattribution',
        whyTempting: 'Burma is central to mindfulness history.',
        refutation: 'Burmese *vipassanā* centered on intensive retreat centers rather than Romantic aestheticizing of chores.',
      },
      3: {
        trapName: 'Philologist Misattribution',
        whyTempting: 'Burnouf appears in Subfield 1.',
        refutation: 'Burnouf translated Indian manuscripts; he never wrote mindfulness-in-daily-life manuals.',
      },
    },
  },
  {
    id: 'bmr-q-162',
    number: 162,
    tier: 'Expert',
    subfield: 'mcmahan-buddhist-modernism',
    topic: 'D.T. Suzuki’s Two-Way Romantic Mediation',
    sourceAnchor: 'David L. McMahan (2008), Ch. 4–5; Robert Sharf, "The Zen of Japanese Nationalism" (1993)',
    stem: 'Why is D.T. Suzuki (1870–1966) a pivotal figure in McMahan’s account of Buddhist modernism rather than simply an "authentic voice of timeless Japanese Zen"?',
    options: [
      'Because Suzuki actively synthesized Rinzai Zen with William James, Emanuel Swedenborg, Ralph Waldo Emerson, German Romanticism, and Meiji *Shin Bukkyō* nationalism—presenting a detraditionalized, anti-ritual "Zen experience" tailored to Western seekers',
      'Because Suzuki was actually an American Theosophist born in Chicago',
      'Because Suzuki insisted Zen required 20 years of monastic funeral liturgy before reading English books',
      'Because Suzuki rejected *prajñā* and *satori* as superstitious myths',
    ],
    correctIndex: 0,
    correctExplanation:
      'Working for Paul Carus in Illinois (1897–1908) and translating Swedenborg before writing his famous *Essays in Zen Buddhism*, Suzuki framed Zen as pure, spontaneous, non-dogmatic experience free of temple ritual—deliberately aligning Zen with American Transcendentalism and Jamesian pragmatism.',
    teachingTakeaway:
      'D.T. Suzuki didn’t passively translate medieval Japanese monastery life; he co-authored global Zen modernism using Western Romantic and Jamesian concepts.',
    distractorAnalysis: {
      1: {
        trapName: 'Identity Fabrication',
        whyTempting: 'Suzuki lived 11 years in Illinois.',
        refutation: 'Daisetz Teitarō Suzuki was born in Kanazawa, Japan (1870), and trained under Soyen Shaku at Engaku-ji.',
      },
      2: {
        trapName: 'Ritualist Reversal',
        whyTempting: 'Actual Rinzai monasteries rely heavily on formal liturgy.',
        refutation: 'Suzuki famously *downplayed* temple ritual and funerary Zen in his English writings.',
      },
      3: {
        trapName: 'Concept Reversal',
        whyTempting: 'Suzuki was modernist.',
        refutation: '*Satori* and *prajñā* intuition were the very centerpiece of Suzuki’s philosophy.',
      },
    },
  },
  {
    id: 'bmr-q-163',
    number: 163,
    tier: 'Intermediate',
    subfield: 'mcmahan-buddhist-modernism',
    topic: 'Selective Enchantment in Modernism',
    sourceAnchor: 'David L. McMahan, The Making of Buddhist Modernism (2008), Ch. 6–7',
    stem: 'What does McMahan mean by observing that Buddhist modernism practices *selective* demythologization rather than total secular materialism?',
    options: [
      'Modernists reject every Buddhist term while retaining medieval Christian angels',
      'Modernists routinely discard *devas*, hells, and Mount Meru as "ancient folklore," yet preserve or re-enchant concepts like karma-as-cosmic-justice, universal interconnectedness, or spiritual awakening that resonate with modern ethical and Romantic needs',
      'Modernists keep Mount Meru literally while rejecting the Four Noble Truths',
      'Modernists ban all metaphors from mindfulness poetry',
    ],
    correctIndex: 1,
    correctExplanation:
      'Rather than stripping out everything non-empirical uniformly, modernist Buddhism selectively trims what embarrasses scientific reason (hell tortures, six-armed deities taken literally) while cherishing enchanted notions of deep ecological "interbeing," intuitive wisdom, and moral cosmic balance.',
    teachingTakeaway:
      'Nobody demythologizes neutrally: every modernist decides *which* enchanted ideas feel inspiring ("interconnected cosmos") vs. embarrassing ("hungry ghosts").',
    distractorAnalysis: {
      0: {
        trapName: 'Christian Swap Error',
        whyTempting: 'Includes Western influence.',
        refutation: 'Western Buddhists do not retain medieval Christian angels.',
      },
      2: {
        trapName: 'Exact Inversion',
        whyTempting: 'Tests which goes and which stays.',
        refutation: 'Mount Meru is the *first* cosmology discarded; the Four Noble Truths are the *last* retained.',
      },
      3: {
        trapName: 'Aesthetic Reversal',
        whyTempting: 'Scientific modernism is dry.',
        refutation: 'Romantic modernism overflows with nature poetry and metaphor.',
      },
    },
  },
  {
    id: 'bmr-q-164',
    number: 164,
    tier: 'Basic',
    subfield: 'mcmahan-buddhist-modernism',
    topic: 'Thoreau, Emerson & Early American Transcendentalist Reception',
    sourceAnchor: 'David L. McMahan (2008), Ch. 4–5; Rick Fields, How the Swans Came to the Lake (1981)',
    stem: 'How did 19th-century American Transcendentalists like Ralph Waldo Emerson and Henry David Thoreau prepare the cultural soil for Western Buddhist modernism?',
    options: [
      'By establishing strict Theravāda *bhikkhu* ordination centers at Walden Pond in 1845',
      'By publishing early translations (like *The Dial*’s 1844 *Lotus Sūtra* excerpts) and championing contemplative solitude in nature, non-conformist inner intuition, and suspicion of church dogma',
      'By writing the *Buddhist Catechism* in 1850',
      'By campaigning against European philology in Paris',
    ],
    correctIndex: 1,
    correctExplanation:
      'Thoreau (translating Eugène Burnouf’s *Lotus Sūtra* French chapters for *The Dial* in 1844) and Emerson helped popularize a lexicon of contemplative nature-solitude, self-reliant inner intuition, and anti-institutional spirituality into which 20th-century Zen and mindfulness later stepped effortlessly.',
    teachingTakeaway:
      'Thoreau literally translated Burnouf’s *Lotus Sūtra* excerpts into English in 1844—linking Paris philology, Walden Pond, and modern Dharma!',
    distractorAnalysis: {
      0: {
        trapName: 'Institutional Anachronism',
        whyTempting: 'Thoreau’s Walden cabin sounds monastic.',
        refutation: 'No *bhikkhu* ordination existed at Walden Pond.',
      },
      2: {
        trapName: 'Author Swap',
        whyTempting: 'Both are 19th-century Americans.',
        refutation: 'Colonel Olcott authored the *Buddhist Catechism* in Colombo in 1881.',
      },
      3: {
        trapName: 'Source Inversion',
        whyTempting: 'Transcendentalists relied on European scholars.',
        refutation: 'Thoreau actively translated *from* Burnouf’s Parisian French work.',
      },
    },
  },
  {
    id: 'bmr-q-165',
    number: 165,
    tier: 'Advanced',
    subfield: 'mcmahan-buddhist-modernism',
    topic: 'MBSR & Clinical Secularization of Mindfulness',
    sourceAnchor: 'Jon Kabat-Zinn, Full Catastrophe Living (1990); Jeff Wilson, Mindful America (2014)',
    stem: 'When Jon Kabat-Zinn launched Mindfulness-Based Stress Reduction (MBSR) at UMass Medical Center in 1979, which modernist transformations culminated in clinical secular mindfulness?',
    options: [
      'Burmese/Zen lay meditation traditions merged with medical psychology, completely detaching *sati* from monastic robes, karma, rebirth, and *nirvāṇa* under an empirical therapeutic framework',
      'Requiring chronic-pain patients to recite the *Heart Sūtra* and take refuge in Amitābha',
      'Translating Pāli Abhidhamma into Latin for Catholic hospitals',
      'Reviving colonial Sinhala *Gihi Vinaya* etiquette codes in American clinics',
    ],
    correctIndex: 0,
    correctExplanation:
      'Drawing from Zen (Seung Sahn) and Burmese-derived IMS *vipassanā* (Goldstein, Kornfield), Kabat-Zinn stripped away explicit religious vocabulary, framing mindfulness ("paying attention in a particular way: on purpose, in the present moment, and nonjudgmentally") as universal stress medicine—completing McMahan’s *demythologization*, *detraditionalization*, and *psychologization*.',
    teachingTakeaway:
      'MBSR represents the clinical climax of McMahan’s modernist triad—winning medical validation while sparking debates over "McMindfulness."',
    distractorAnalysis: {
      1: {
        trapName: 'Religious Re-Insertion',
        whyTempting: 'Kabat-Zinn personally studied Zen.',
        refutation: 'MBSR deliberately excluded explicit Buddhist chants and religious refuge vows so secular clinics would adopt it.',
      },
      2: {
        trapName: 'Language Fabrication',
        whyTempting: 'Medicine uses Latin roots.',
        refutation: 'MBSR used plain contemporary psychological English.',
      },
      3: {
        trapName: 'Colonial Confusion',
        whyTempting: 'Both regulate lay life.',
        refutation: '*Gihi Vinaya* is 1898 Sinhala domestic etiquette, unrelated to UMass pain clinics.',
      },
    },
  },
  {
    id: 'bmr-q-166',
    number: 166,
    tier: 'Intermediate',
    subfield: 'mcmahan-buddhist-modernism',
    topic: 'The "McMindfulness" Critique',
    sourceAnchor: 'Ronald Purser, McMindfulness (2019); David McMahan & Erik Braun (eds.), Meditation, Buddhism, and Science (2017)',
    stem: 'What central structural risk do critics like Ronald Purser ("McMindfulness") identify when Buddhist modernism’s psychologization enters corporate and neoliberal institutions?',
    options: [
      'That employees will abandon productivity to join forest monasteries en masse',
      'That stripped of *sīla*, *anattā*, and systemic critique of greed (*lobha*), mindfulness becomes a privatized stress-coping pacifier helping workers adapt smoothly to exploitative workplaces without challenging systemic *dukkha*',
      'That corporations will force executives to memorize the *Saṃyuktāgama*',
      'That clinical mindfulness forces atheists to believe in literal hungry ghosts',
    ],
    correctIndex: 1,
    correctExplanation:
      'When *sammā-sati* (Right Mindfulness embedded in Eightfold Path ethics and liberation from craving) becomes value-neutral present-moment focus for productivity, critics warn it functions as "capitalist spirituality"—treating structural burnout purely as an individual emotional management problem.',
    teachingTakeaway:
      'Contrast *McMindfulness* (adjusting quietly to stressed workplaces) with *Renjian Fojiao* and Engaged Buddhism (transforming unjust social conditions).',
    distractorAnalysis: {
      0: {
        trapName: 'Opposite Economic Fear',
        whyTempting: 'Classical renunciation threatens economic output.',
        refutation: 'Corporations buy mindfulness precisely to *boost* retention and focus.',
      },
      2: {
        trapName: 'Scholastic Absurdity',
        whyTempting: 'Textual literacy is rare in corporate apps.',
        refutation: 'Corporate mindfulness avoids canonical texts entirely.',
      },
      3: {
        trapName: 'Cosmological Reversal',
        whyTempting: 'Traditional Buddhism teaches realms.',
        refutation: 'Clinical/corporate mindfulness strictly removes hungry ghosts and rebirth.',
      },
    },
  },
  {
    id: 'bmr-q-167',
    number: 167,
    tier: 'Expert',
    subfield: 'mcmahan-buddhist-modernism',
    topic: 'Traditionalist vs. Modernist Readings of *Sati* (Mindfulness)',
    sourceAnchor: 'Rupert Gethin, "On Some Definitions of Mindfulness" (2011); Bhikkhu Bodhi (2011)',
    stem: 'How does classical Pāli scholarship (e.g., Rupert Gethin, Bhikkhu Bodhi) complicate the famous modernist definition of *sati* as strictly "non-judgmental, bare present-moment awareness"?',
    options: [
      'Pāli texts prove *sati* meant blind dogmatic allegiance to Brahmins',
      'Classical Pāli *sati* literally derives from "memory/recollection" (*smṛti*) and functions *ethically and discriminatively*—remembering to distinguish wholesome (*kusala*) from unwholesome (*akusala*) states rather than suspending moral evaluation',
      'Early texts define *sati* solely as hypnotic trance suppressing all sensory awareness',
      'The word *sati* never appears in the *Mahāsatipaṭṭhāna Sutta*',
    ],
    correctIndex: 1,
    correctExplanation:
      'As Gethin and Bodhi clarify, *sati* (*smṛti*) carries the semantic root of *remembering/bearing in mind* (e.g., recalling the Dharma’s wholesome qualities) paired with *sampajañña* (clear comprehension). Calling it purely "non-judgmental" reflects modernist therapeutic/Romantic reframing—useful clinically, yet subtly distinct from canonical *sammā-sati*.',
    teachingTakeaway:
      'Canonical *sati* isn’t morally neutral blankness; it actively *remembers* what is wholesome (*kusala*) vs. unwholesome (*akusala*).',
    distractorAnalysis: {
      0: {
        trapName: 'Anti-Vedic Inversion',
        whyTempting: 'Brahmins used *smṛti* for remembered tradition.',
        refutation: 'Buddhists repurposed *sati* for bearing *Dhamma* in mind, not obeying Brahmins.',
      },
      2: {
        trapName: 'Trance Confusion',
        whyTempting: 'Concentration states exist.',
        refutation: 'Wakeful *sati* is the exact opposite of blank hypnotic trance.',
      },
      3: {
        trapName: 'Textual Absurdity',
        whyTempting: 'Tests basic vocabulary.',
        refutation: '*Sati-paṭṭhāna* literally has *sati* in its title!',
      },
    },
  },
  {
    id: 'bmr-q-168',
    number: 168,
    tier: 'Intermediate',
    subfield: 'mcmahan-buddhist-modernism',
    topic: 'Paul Carus & *The Gospel of Buddha* (1894)',
    sourceAnchor: 'Paul Carus, The Gospel of Buddha (1894); Martin Verhoeven',
    stem: 'Why was German-American publisher Paul Carus’s 1894 anthology *The Gospel of Buddha*—ironically adopted even in Japanese and Sri Lankan Buddhist schools—a textbook case of Buddhist modernism?',
    options: [
      'It printed literal unedited Pāli palm-leaf manuscripts without translation',
      'Carus stitched together disparate Theravāda and Mahāyāna passages into a biblical gospel-style narrative purged of "superstition" and aligned with his own Monistic "Religion of Science"',
      'It defended Tibetan *abhiṣeka* secrecy against public print',
      'It was written by Master Taixu in Wuhan',
    ],
    correctIndex: 1,
    correctExplanation:
      'Blending biblical cadence ("Gospel" chapters and verses) with rationalist editing, Carus created an idealized "scientific Buddha" praised by Soyen Shaku (whose young student D.T. Suzuki translated it into Japanese!) and taught in Ceylonese Buddhist schools—a striking example of East–West co-creation.',
    teachingTakeaway:
      'An American monist editor wrote *The Gospel of Buddha* in Illinois—and Asian Buddhist schools promptly adopted it as a textbook!',
    distractorAnalysis: {
      0: {
        trapName: 'Philological Error',
        whyTempting: 'Scholars did edit raw texts.',
        refutation: 'Carus freely rewrote and harmonized English translations into gospel prose.',
      },
      2: {
        trapName: 'Esoteric Reversal',
        whyTempting: 'Secret traditions existed.',
        refutation: 'Carus was an Enlightenment rationalist hostile to occult secrecy.',
      },
      3: {
        trapName: 'Author & Era Confusion',
        whyTempting: 'Taixu valued modern texts.',
        refutation: 'Carus published *The Gospel of Buddha* in 1894 when Taixu was four years old.',
      },
    },
  },
  {
    id: 'bmr-q-169',
    number: 169,
    tier: 'Advanced',
    subfield: 'mcmahan-buddhist-modernism',
    topic: 'McMahan on "Buddhism Isn’t a Religion, It’s a Philosophy/Science"',
    sourceAnchor: 'David L. McMahan, The Making of Buddhist Modernism (2008), Ch. 1–2',
    stem: 'How does McMahan’s genealogical approach analyze the common modern assertion: *"Buddhism is not a religion; it is a philosophy / way of life / science of mind"*?',
    options: [
      'As an exact verbatim quote from the *Dhammapada*',
      'As a modern defensive strategy forged in colonial encounters—accepting Western Protestant definitions of "religion" (= irrational faith in a creator God + dogma) only to exempt Buddhism from that critique',
      'As proof that Asian temples historically never had prayers, shrines, or monks',
      'As a decree passed by the Sixth Buddhist Council in 1956',
    ],
    correctIndex: 1,
    correctExplanation:
      'Claiming "Buddhism isn’t a religion" presupposes the modern Western concept of "religion" as blind theistic dogma—allowing modernists to escape Enlightenment critiques of religion while quietly hiding two millennia of Buddhist shrines, liturgy, relics, cosmology, and monastic vows.',
    teachingTakeaway:
      'Saying "Buddhism isn’t a religion" doesn’t describe ancient Asia; it accepts a Western Protestant definition of "religion" and steps outside it.',
    distractorAnalysis: {
      0: {
        trapName: 'Textual Fabrication',
        whyTempting: 'Sounds pithy enough to be canonical.',
        refutation: 'Ancient Sanskrit/Pāli had no modern category "religion vs. philosophy/science" (*dhamma/śāsana* spanned all three).',
      },
      2: {
        trapName: 'Historical Blindness',
        whyTempting: 'Rhetoric shapes perception.',
        refutation: 'Buddhist temples across Asia are saturated with devotional shrines, chanting, and monastic ritual.',
      },
      3: {
        trapName: 'Council Misattribution',
        whyTempting: '1956 celebrated Buddhism globally.',
        refutation: 'The Sixth Council affirmed traditional Theravāda Tipiṭaka orthodoxy, including cosmology and monastic *sāsana*.',
      },
    },
  },
  {
    id: 'bmr-q-170',
    number: 170,
    tier: 'Expert',
    subfield: 'mcmahan-buddhist-modernism',
    topic: 'Hybridity Across History vs. Modernity',
    sourceAnchor: 'David L. McMahan, The Making of Buddhist Modernism (2008), Ch. 9',
    stem: 'Why does McMahan compare contemporary Western/global Buddhist modernism to 4th-century Chinese Chan/Huayan or 8th-century Tibetan Buddhism?',
    options: [
      'To prove that 4th-century Chinese monks read Ralph Waldo Emerson',
      'To demonstrate that cross-cultural translation into local host idioms (Daoist terms in China, *bon*/Tantric synthesis in Tibet, science/psychology/Romanticism in modernity) is how Buddhism has *always* lived—so hybridity alone does not invalidate Buddhist modernism',
      'To argue that Tibetan monks invented the Pali Text Society',
      'To claim no doctrinal changes ever occurred between India, China, and America',
    ],
    correctIndex: 1,
    correctExplanation:
      'Whenever Buddhism crossed major cultural boundaries, it adopted local conceptual frameworks (*gexue* Daoist terms in China; scientific/psychological terms in the West) and underwent mutual transformation. Recognizing this historical continuity guards against purist dismissal while enabling rigorous normative evaluation.',
    teachingTakeaway:
      'Compare: Indian Dharma + Daoism → Chan; Indian Dharma + Modernity → Buddhist Modernism.',
    distractorAnalysis: {
      0: {
        trapName: 'Chronological Absurdity',
        whyTempting: 'Emerson engaged Asian thought.',
        refutation: 'Obviously 4th-century China predated Emerson by 1,400 years.',
      },
      2: {
        trapName: 'Institutional Absurdity',
        whyTempting: 'Both preserved canons.',
        refutation: 'T.W. Rhys Davids founded the PTS in London in 1881.',
      },
      3: {
        trapName: 'Ahistorical Staticism',
        whyTempting: 'Traditions emphasize continuity.',
        refutation: 'McMahan’s whole argument highlights *massive* doctrinal and institutional transformation across eras.',
      },
    },
  },
  {
    id: 'bmr-q-171',
    number: 171,
    tier: 'Intermediate',
    subfield: 'mcmahan-buddhist-modernism',
    topic: 'The "No-Religion / Spiritual-But-Not-Religious" Affinity',
    sourceAnchor: 'David L. McMahan (2008), Ch. 7; Ann Gleig, American Dharma (2019)',
    stem: 'Why did late-20th-century "Spiritual But Not Religious" (SBNR) Western seekers gravitate disproportionately toward modernist Buddhism?',
    options: [
      'Because Buddhist modernism demanded strict adherence to Sinhala caste customs',
      'Because detraditionalization, psychologization, and demythologization presented Dharma as an experiential, non-theistic personal inquiry free from institutional guilt or creeds',
      'Because Western converts eagerly sought literal rebirth in Naraka hell realms',
      'Because SBNR seekers preferred hereditary village *pirit* ceremonies over meditation',
    ],
    correctIndex: 1,
    correctExplanation:
      'Disillusioned with authoritarian Western churches yet hungering for existential depth, SBNR readers found in Buddhist modernism—especially detraditionalized meditation and Romantic nature-interconnectedness—a custom-tailored sanctuary.',
    teachingTakeaway:
      'Modernist Buddhism didn’t accidentally attract SBNR seekers; it was co-built over a century to resonate with post-church individualism.',
    distractorAnalysis: {
      0: {
        trapName: 'Exclusionary Inversion',
        whyTempting: 'Caste existed historically in some temples.',
        refutation: 'SBNR seekers detested caste and hierarchical exclusivism.',
      },
      2: {
        trapName: 'Cosmological Mismatch',
        whyTempting: 'Hell realms are canonical.',
        refutation: 'SBNR modernists generally ignored or psychologized hell realms.',
      },
      3: {
        trapName: 'Practice Reversal',
        whyTempting: 'Ritual is resurging among some Gen-Z Buddhists.',
        refutation: 'Classic 20th-century SBNR culture favored solo meditation over village liturgy.',
      },
    },
  },
  {
    id: 'bmr-q-172',
    number: 172,
    tier: 'Advanced',
    subfield: 'mcmahan-buddhist-modernism',
    topic: 'Alan Watts & Beat Zen vs. Institutional Discipline',
    sourceAnchor: 'Alan Watts, The Way of Zen (1957); David L. McMahan (2008), Ch. 5',
    stem: 'How did Alan Watts and Beat writers (Jack Kerouac, Allen Ginsberg) exemplify Romantic–Transcendentalist Buddhist modernism in 1950s America?',
    options: [
      'By enforcing strict 4:00 a.m. *vinaya* monastic schedules across San Francisco',
      'By celebrating spontaneous non-conformist intuition, artistic rebellion against bourgeois industrialism, and cosmic play while largely bypassing monastic discipline and institutional vows',
      'By translating Ledi Sayadaw’s *Paramattha Dīpanī* into Burmese verse',
      'By campaigning for Taixu’s *Three Revolutions* inside Kuomintang temples',
    ],
    correctIndex: 1,
    correctExplanation:
      'Building on D.T. Suzuki’s anti-institutional Zen framing and Romantic critiques of technological alienation, Beat Zen and Alan Watts cast Dharma as liberating bohemian spontaneity—leading Suzuki and later Zen roshis (like Shunryu Suzuki) to critique "Beat Zen" for missing disciplined sitting.',
    teachingTakeaway:
      'Note the tension inside 1950s American Zen: Beat romantic spontaneity (*Kerouac/Watts*) vs. rigorous institutional *zazen* (*Shunryu Suzuki*).',
    distractorAnalysis: {
      0: {
        trapName: 'Discipline Inversion',
        whyTempting: 'Snyder and later San Francisco Zen Center actually *did* practice strict schedules.',
        refutation: 'Watts and Kerouac famously resisted institutional monastic discipline ("Square Zen").',
      },
      2: {
        trapName: 'Burmese Swap',
        whyTempting: 'Burmese Abhidhamma is austere.',
        refutation: 'Beat poets engaged Japanese Zen and Tibetan tantric imagery, not Ledi’s Abhidhamma.',
      },
      3: {
        trapName: 'Chinese Politics Swap',
        whyTempting: '1950s coincided with Taiwan’s growth.',
        refutation: 'Beats had nothing to do with Republican Chinese sangha reforms.',
      },
    },
  },
  {
    id: 'bmr-q-173',
    number: 173,
    tier: 'Expert',
    subfield: 'mcmahan-buddhist-modernism',
    topic: 'Ann Gleig’s "Post-Modern / Post-Colonial" Critique Within Western Buddhism',
    sourceAnchor: 'Ann Gleig, American Dharma: Buddhism Beyond Modernity (2019)',
    stem: 'What emerging 21st-century shift beyond classic McMahan-style Buddhist modernism does Ann Gleig document in *American Dharma* (2019)?',
    options: [
      'A complete return to 19th-century Victorian Orientalist contempt for Asian immigrants',
      'Growing critical awareness among younger Western practitioners of white-convert privilege, corporate "McMindfulness," sexual abuse cover-ups, and renewed respect for Asian heritage communities, ritual, and systemic racial/social justice',
      'Universal adoption of Colonel Olcott’s Mesmeric ether theories',
      'Banning female teachers from Insight Meditation centers',
    ],
    correctIndex: 1,
    correctExplanation:
      'Gleig argues that contemporary Western Dharma is entering a "post-modern" self-critical phase—confronting the "two Buddhisms" racial divide (convert meditation vs. Asian-American heritage temples), questioning detraditionalized individualism, and embracing relational accountability and collective trauma awareness.',
    teachingTakeaway:
      'Buddhist modernism is not the end of history: contemporary Dharma is already critiquing 20th-century modernist blind spots!',
    distractorAnalysis: {
      0: {
        trapName: 'Trend Reversal',
        whyTempting: 'Racism persisted historically.',
        refutation: 'Gleig documents active *anti-racist* and decolonial reckonings inside contemporary convert communities.',
      },
      2: {
        trapName: '19th-Century Anachronism',
        whyTempting: 'Olcott belongs to this suite.',
        refutation: '21st-century Buddhists do not invoke Mesmeric ether.',
      },
      3: {
        trapName: 'Gender Reversal',
        whyTempting: 'Patriarchal scandals happened in some centers.',
        refutation: 'IMS and contemporary American Dharma feature prominent female leadership and feminist critiques.',
      },
    },
  },
  {
    id: 'bmr-q-174',
    number: 174,
    tier: 'Intermediate',
    subfield: 'mcmahan-buddhist-modernism',
    topic: 'Demythologizing *Karma* into Psychological Habit',
    sourceAnchor: 'David L. McMahan, The Making of Buddhist Modernism (2008), Ch. 2 & 7',
    stem: 'What philosophical cost occurs when Buddhist modernists reinterpret *karma* solely as immediate psychological habit formation ("angry thoughts make you miserable right now") while dropping multi-life rebirth?',
    options: [
      'It restores traditional Abhidhamma *paṭisandhi* rebirth-linking consciousness in full',
      'It aligns smoothly with naturalism, yet alters Buddhism’s classical moral cosmology—removing the long-term karmic horizon explaining unmerited present suffering or cosmic justice across lifetimes',
      'It forces modernists to worship Vedic Indra for good harvests',
      'It strengthens traditional monastic *dāna–puñña* funerary merit-transfer',
    ],
    correctIndex: 1,
    correctExplanation:
      'In classical Nikāyas and Mahāyāna alike, *kamma* operates across lifetimes (*diṭṭhadhammavedanīya*, *upapajjavedanīya*, *aparāpariyavedanīya*)—explaining both moral accountability beyond death and why virtuous people can still suffer now. Reducing *karma* to immediate mood-hygiene changes the entire existential stakes of *saṃsāra*.',
    teachingTakeaway:
      'Naturalizing *karma* into "habits have consequences today" wins scientific plausibility at the price of shrinking *saṃsāra* to one biography.',
    distractorAnalysis: {
      0: {
        trapName: 'Abhidhamma Contradiction',
        whyTempting: '*Paṭisandhi* is the technical karma-rebirth link.',
        refutation: 'Dropping rebirth specifically abandons *paṭisandhi* continuity.',
      },
      2: {
        trapName: 'Vedic Fabrication',
        whyTempting: 'Naturalists drop deities too.',
        refutation: 'Secularizing karma moves further *away* from Vedic ritualism.',
      },
      3: {
        trapName: 'Ritual Reversal',
        whyTempting: 'Merit transfer is huge in Asia.',
        refutation: 'Without rebirth realms, transferring merit to departed ancestors loses its literal premise.',
      },
    },
  },
  {
    id: 'bmr-q-175',
    number: 175,
    tier: 'Basic',
    subfield: 'mcmahan-buddhist-modernism',
    topic: 'The "Buddhist Modernism" Umbrella Term',
    sourceAnchor: 'David L. McMahan, The Making of Buddhist Modernism (2008), Ch. 1',
    stem: 'Which of the following four figures/movements would David McMahan classify *outside* Asian-Western Buddhist modernism?',
    options: [
      'Anagārika Dharmapala’s Maha Bodhi revival and 1893 Chicago address',
      'Ledi Sayadaw and Mahāsī Sayadaw’s mass lay *vipassanā* mobilization',
      'A pre-colonial 15th-century rural Thai village monastery performing *paritta* protection chants and merit-dedication entirely untouched by print, colonialism, or Western science',
      'Master Taixu’s *Renjian Fojiao* reform in Republican China',
    ],
    correctIndex: 2,
    correctExplanation:
      'Dharmapala, Burmese mass lay *vipassanā*, and Taixu’s *Renjian Fojiao* are all iconic expressions of Buddhist modernism—forged through print culture, laicization, colonial/state crisis, and modernizing reform—whereas an unmodernized 15th-century village monastery represents pre-modern traditional Buddhism.',
    teachingTakeaway:
      'Buddhist modernism is NOT "Western converts only"—Asian reformers in Colombo, Monywa, and Wuhan were its primary pioneers.',
    distractorAnalysis: {
      0: {
        trapName: 'Modernist Core Figure',
        whyTempting: 'He wore robes in Sri Lanka.',
        refutation: 'Dharmapala is universally cited as an archetype of Buddhist modernism.',
      },
      1: {
        trapName: 'Modernist Core Movement',
        whyTempting: 'Rooted in conservative Burma.',
        refutation: 'Mass lay *vipassanā* centers and print tracts are prime examples of Burmese Buddhist modernism.',
      },
      3: {
        trapName: 'Modernist Core Reformer',
        whyTempting: 'Monastic Chinese reformer.',
        refutation: 'Taixu’s seminary reform and *Renjian Fojiao* explicitly engaged modern science and Western institutions.',
      },
    },
  },
  {
    id: 'bmr-q-176',
    number: 176,
    tier: 'Advanced',
    subfield: 'colonial-textualization',
    topic: 'Comparing Burnouf, Rhys Davids & Schopen',
    sourceAnchor: 'Burnouf (1844); Rhys Davids (1881); Schopen (1991)',
    stem: 'Trace the methodological shift across 150 years of Buddhology represented by the sequence **Eugène Burnouf → T.W. Rhys Davids → Gregory Schopen**:',
    options: [
      'From Tibetan oral Tantra → Chinese Chan → Sanskrit epigraphy',
      'From Paris Sanskrit manuscript stratification → London Pāli textual primitivism → Critical archaeological/epigraphic exposure of "Protestant presuppositions"',
      'From Burmese lay *vipassanā* → Sri Lankan Sunday schools → Japanese Kyoto School',
      'From stone inscriptions → museum theft → rejection of all written sources',
    ],
    correctIndex: 1,
    correctExplanation:
      'Burnouf (1844) launched European Buddhist philology from Nepalese Sanskrit MSS; Rhys Davids (1881) institutionalized the Pāli Canon as rational "original Buddhism"; Schopen (1991) turned archaeology and inscriptions back against that 19th-century textualist consensus to expose its hidden Protestant biases.',
    teachingTakeaway:
      'Burnouf → Rhys Davids → Schopen tracks the rise and critical self-interrogation of Western textual Buddhology.',
    distractorAnalysis: {
      0: {
        trapName: 'Tradition Scramble',
        whyTempting: 'All are legitimate branches of Buddhist studies.',
        refutation: 'Neither Burnouf nor Rhys Davids began with Tibetan oral Tantra or Chinese Chan.',
      },
      2: {
        trapName: 'Subfield Swap',
        whyTempting: 'Lists other movements in this suite.',
        refutation: 'None of those three scholars led Burmese meditation or Sri Lankan Sunday schools.',
      },
      3: {
        trapName: 'Order Inversion',
        whyTempting: 'Inscriptions *are* older.',
        refutation: 'Academic Buddhology went *from* manuscripts *to* epigraphic critique under Schopen, not the reverse.',
      },
    },
  },
  {
    id: 'bmr-q-177',
    number: 177,
    tier: 'Expert',
    subfield: 'olcott-theosophical-universalism',
    topic: 'Why Sumangala Endorsed the *Catechism* Despite Differences',
    sourceAnchor: 'Stephen Prothero, The White Buddhist (1996); Anne Blackburn (2010)',
    stem: 'Why did a conservative, classically trained monastic titan like Hikkaduwe Sri Sumangala grant his formal certification (*imprimatur*) to Olcott’s 1881 *Buddhist Catechism*?',
    options: [
      'Because Sumangala secretly converted to Blavatsky’s *Secret Doctrine* occultism',
      'Because Sumangala recognized that an English-and-Sinhala rationalist school primer would urgently equip Buddhist youths to resist aggressive missionary schools—even while he carefully edited out Blavatsky’s esoteric heterodoxies',
      'Because British governors threatened to close Vidyodaya Pirivena unless he signed',
      'Because the Catechism contained verbatim translations of Buddhaghosa’s entire *Visuddhimagga*',
    ],
    correctIndex: 1,
    correctExplanation:
      'Far from being duped by Theosophy, Sumangala scrutinized Olcott’s draft line by line, insisting on orthodox Theravāda corrections before certifying it—deploying Olcott’s educational technology strategically against missionary schools while maintaining monastic doctrinal control.',
    teachingTakeaway:
      'Sinhala senior monks weren’t passive followers of Olcott; Sumangala edited and leveraged Olcott’s *Catechism* for monastic educational defense.',
    distractorAnalysis: {
      0: {
        trapName: 'Conversion Fiction',
        whyTempting: 'Sumangala joined the BTS board initially.',
        refutation: 'Sumangala later publicly repudiated Theosophical occultism when it clashed with Theravāda.',
      },
      2: {
        trapName: 'Colonial Coercion Error',
        whyTempting: 'Colonial pressure existed.',
        refutation: 'British authorities had zero interest in forcing monks to sign Olcott’s Buddhist primer.',
      },
      3: {
        trapName: 'Length/Content Confusion',
        whyTempting: 'Sumangala taught *Visuddhimagga*.',
        refutation: 'The *Catechism* was a concise modern Q&A booklet, not a translation of Buddhaghosa.',
      },
    },
  },
  {
    id: 'bmr-q-178',
    number: 178,
    tier: 'Expert',
    subfield: 'dharmapala-protestant-buddhism',
    topic: 'Victorian Moralism vs. Early Pāli Aesthetics',
    sourceAnchor: 'Gombrich & Obeyesekere (1988); Dharmapala, Gihi Vinaya (1898)',
    stem: 'Which feature of Dharmapala’s *Gihi Vinaya* (1898) most clearly betrays Victorian Protestant-bourgeois influence rather than ancient Pāli *Sigālovāda Sutta* ethics?',
    options: [
      'Advising householders to abstain from killing living beings and stealing',
      'Exhorting laypeople to maintain friendships and honor parents',
      'Prescribing Western-style table-knife manners, clean starched clothing, strict clock-punctuality, disdain for folk "vulgarity," and anti-sensual Victorian domestic prudery',
      'Teaching the Five Precepts (*pañcasīla*) on *uposatha* days',
    ],
    correctIndex: 2,
    correctExplanation:
      'Abstaining from killing, respecting parents, and keeping *pañcasīla* are authentically ancient (*Sigālovāda Sutta*, DN 31). What marked *Gihi Vinaya* as specifically "Protestant Buddhist" was layering 200+ Victorian bourgeois etiquette norms—cutlery habits, clock-time efficiency, and Victorian prudery—onto Buddhist lay discipline.',
    teachingTakeaway:
      'Spot the Victorian seam inside Dharmapala’s *Gihi Vinaya*: ancient *sīla* merged with colonial middle-class etiquette.',
    distractorAnalysis: {
      0: {
        trapName: 'Ancient Core Confusion',
        whyTempting: 'Appears in *Gihi Vinaya*.',
        refutation: 'Non-killing and non-stealing are basic ancient *pañcasīla*, not Victorian imports.',
      },
      1: {
        trapName: 'Canonical Core Confusion',
        whyTempting: 'Appears in both texts.',
        refutation: 'Honoring parents and loyal friends are the literal six directions of *Sigālovāda Sutta*.',
      },
      3: {
        trapName: 'Ancient Practice Confusion',
        whyTempting: 'Revivalists encouraged *uposatha* observance.',
        refutation: 'Lay *uposatha* observance goes straight back to early Nikāya texts.',
      },
    },
  },
  {
    id: 'bmr-q-179',
    number: 179,
    tier: 'Intermediate',
    subfield: 'burmese-mass-vipassana',
    topic: 'Comparing Burmese and Sri Lankan Lay Revivals',
    sourceAnchor: 'Erik Braun (2013); Richard Gombrich & Gananath Obeyesekere (1988)',
    stem: 'What striking structural difference separated the late-19th/early-20th-century Buddhist revivals in Sri Lanka versus Burma?',
    options: [
      'Sri Lanka’s Protestant Buddhism was spearheaded largely by English-educated urban laity (like Dharmapala) focusing on schools, print polemics, and social ethics, whereas Burma’s mass *vipassanā* revolution was initiated by elite Pāli-learned monks (Ledi, Mingun) democratizing Abhidhamma and seated meditation',
      'Sri Lanka rejected all education while Burma banned meditation',
      'Burma was colonized by France while Sri Lanka was colonized by Japan',
      'Sri Lanka adopted *Renjian Fojiao* while Burma adopted Japanese Zen',
    ],
    correctIndex: 0,
    correctExplanation:
      'While both reacted to British colonial disruption and Christian pressure, Sinhala Protestant Buddhism pivoted first around lay organizations (BTS, YMBA, Maha Bodhi) and moral-educational reform, whereas Burmese *sāsana* preservation—catalyzed by the abrupt 1885 monarchy collapse—mobilized monastic Abhidhamma titans to spread lay *vipassanā*.',
    teachingTakeaway:
      'Sri Lanka led with lay schools & organizational mimicry; Burma led with monastic-sponsored mass *Abhidhamma* & *vipassanā*!',
    distractorAnalysis: {
      1: {
        trapName: 'Exact Reversal',
        whyTempting: 'Scrambles both profiles.',
        refutation: 'Sri Lanka built hundreds of schools; Burma pioneered mass meditation.',
      },
      2: {
        trapName: 'Imperial Geography Error',
        whyTempting: 'Indochina was French.',
        refutation: 'Both Sri Lanka (Ceylon) and Burma (Myanmar) were ruled by the British Empire.',
      },
      3: {
        trapName: 'East Asian Conflation',
        whyTempting: 'Cross-suite terms.',
        refutation: '*Renjian Fojiao* is Chinese/Taiwanese; Zen is Japanese.',
      },
    },
  },
  {
    id: 'bmr-q-180',
    number: 180,
    tier: 'Advanced',
    subfield: 'taixu-renjian-fojiao',
    topic: 'Comparing Dharmapala, Ledi, and Taixu',
    sourceAnchor: 'Comparative Buddhist Modernism Synthesis',
    stem: 'What shared sociological driver unified Anagārika Dharmapala (Ceylon), Ledi Sayadaw (Burma), and Master Taixu (China) despite their differing traditions?',
    options: [
      'All three sought to abolish monastic celibacy and marry',
      'All three responded to modern political-colonial or secular-state threats to traditional Dharma patronage by mobilizing print media, educational institutions, and lay-oriented revitalization',
      'All three taught identical 10-day Goenka *vedanā* body-scans',
      'All three lived in London and wrote exclusively in French',
    ],
    correctIndex: 1,
    correctExplanation:
      'Across Theravāda Ceylon, Theravāda Burma, and Mahāyāna China, existential threats to traditional sangha protection (British Christian hegemony, 1885 monarchy loss, 1910s–20s temple confiscations) drove visionary reformers to harness modern print, schools, and active lay engagement.',
    teachingTakeaway:
      'Across Asia, external crisis → internal modernization: print presses + modern academies + mobilized laity.',
    distractorAnalysis: {
      0: {
        trapName: 'Meiji Projection',
        whyTempting: 'Meiji Japan normalized married clergy.',
        refutation: 'Ledi and Taixu stayed lifelong celibate monks, and Dharmapala took lifelong celibate *anāgārika* vows (and final ordination).',
      },
      2: {
        trapName: 'Technique Overgeneralization',
        whyTempting: 'Goenka comes from Ledi’s line.',
        refutation: 'Taixu and Dharmapala did not teach Goenka body-scanning.',
      },
      3: {
        trapName: 'Geographic Fiction',
        whyTempting: 'Taixu and Dharmapala visited London.',
        refutation: 'All three lived and worked primarily in Asia in Sinhala/Burmese/Chinese.',
      },
    },
  },
  {
    id: 'bmr-q-181',
    number: 181,
    tier: 'Expert',
    subfield: 'yinshun-neo-madhyamaka',
    topic: 'Yinshun vs. Taixu on Doctrinal Anchor',
    sourceAnchor: 'Don Pittman (2001); Yinshun, Zhongguan jinlun (1949) & Miaoyun ji',
    stem: 'Although Ven. Yinshun revered Master Taixu as his mentor, what sharp philosophical difference separated Yinshun’s mature framework from Taixu’s own doctrinal synthesis?',
    options: [
      'Taixu rejected *Renjian Fojiao* while Yinshun invented the term',
      'Taixu tended toward traditional Chinese harmonizing (*Yogācāra + Tathāgatagarbha/Awakening of Faith* synthesis), whereas Yinshun critically demoted *Tathāgatagarbha* (*Zhenchang weixin*) and anchored *Renjian Fojiao* strictly in the *Saṃyuktāgama* and Nāgārjuna’s *Prāsaṅgika* emptiness',
      'Taixu wanted to convert to Burmese Theravāda while Yinshun worshipped Amitābha’s literal golden body exclusively',
      'Yinshun wanted to seize monastery lands via *miaochan xingxue*',
    ],
    correctIndex: 1,
    correctExplanation:
      'Taixu championed Yogācāra (*Weishi*) and still praised the *Awakening of Faith* and Tiantai/Huayan syncretism; Yinshun broke boldly with Taixu’s inclusive harmonizing by arguing that East Asian *Zhenchang weixin* compromised *anātman* and needed a rigorous Neo-Madhyamaka and Āgama reset.',
    teachingTakeaway:
      'Taixu = *Renjian* institution-builder + Yogācāra/Huayan synthesizer; Yinshun = *Renjian* philosopher + Āgama/Madhyamaka purifier.',
    distractorAnalysis: {
      0: {
        trapName: 'Coinage Reversal',
        whyTempting: 'Yinshun popularized *renjian fojiao* deeply.',
        refutation: 'Taixu coined *rensheng* and *renjian fojiao* in 1928/1933.',
      },
      2: {
        trapName: 'Double Inversion',
        whyTempting: 'Scrambles their stances.',
        refutation: 'Yinshun critiqued literal Pure Land escapism, and Taixu stayed a Chinese Mahāyāna synthesizer.',
      },
      3: {
        trapName: 'Hostile Misattribution',
        whyTempting: 'Both critiqued temple abuses.',
        refutation: 'Yinshun defended monastic integrity against secular confiscation.',
      },
    },
  },
  {
    id: 'bmr-q-182',
    number: 182,
    tier: 'Intermediate',
    subfield: 'burmese-mass-vipassana',
    topic: 'Mahāsī vs. U Ba Khin on Mental Labeling',
    sourceAnchor: 'Mahāsī Sayadaw, Practical Insight Meditation; S.N. Goenka, Discourse Summaries',
    stem: 'Suppose a retreat instructor warns students: *"Do NOT silently label thoughts or sensations with words like ‘rising,’ ‘pain,’ or ‘thinking’—simply sweep silent equanimous awareness from head to toe feeling physical sensations directly."* Which Burmese lineage is being taught?',
    options: [
      'Mingun Jetawun → Mahāsī Sayadaw',
      'Sayagyi U Ba Khin → S.N. Goenka',
      'Taixu → Master Sheng Yen',
      'Hikkaduwe Sri Sumangala → Anagārika Dharmapala',
    ],
    correctIndex: 1,
    correctExplanation:
      'The U Ba Khin / S.N. Goenka tradition explicitly discourages verbal mental noting (seeing words as conceptual *paññatti*) and prescribes silent systematic scanning of bodily *vedanā* following three days of nostril *ānāpāna*. By contrast, Mingun–Mahāsī *requires* continuous mental noting.',
    teachingTakeaway:
      'No verbal noting + nostril *ānāpāna* + head-to-toe *vedanā* scan = U Ba Khin / Goenka. Verbal mental noting + abdominal rising/falling = Mingun / Mahāsī.',
    distractorAnalysis: {
      0: {
        trapName: 'Burmese Rival Lineage',
        whyTempting: 'Both are Rangoon *vipassanā* schools.',
        refutation: 'Mahāsī centers explicitly teach silent mental noting ("rising, falling, planning, aching").',
      },
      2: {
        trapName: 'Chinese Chan Swap',
        whyTempting: 'Sheng Yen taught silent illumination.',
        refutation: 'Sheng Yen’s *mozhao* is Chan awareness, not head-to-toe Burmese *vedanā* sweeping.',
      },
      3: {
        trapName: 'Sri Lankan Swap',
        whyTempting: 'Also modern Theravāda.',
        refutation: 'Sumangala and Dharmapala did not teach systematic *vedanā* body-scanning.',
      },
    },
  },
  {
    id: 'bmr-q-183',
    number: 183,
    tier: 'Intermediate',
    subfield: 'colonial-textualization',
    topic: 'Colonial Discovery of Aśokan Inscriptions (James Prinsep)',
    sourceAnchor: 'James Prinsep (1837 decipherment of Brāhmī script); Charles Allen, Ashoka',
    stem: 'How did James Prinsep’s 1837 decipherment of Brāhmī script and the Aśokan edicts intersect with colonial European "textualization" of Buddhism?',
    options: [
      'It proved King Aśoka was actually a Greek Christian missionary',
      'Combined with Sri Lankan *Mahāvaṃsa* chronicles (George Turnour), it anchored Siddhārtha Gautama and Aśoka in verifiable secular world chronology—feeding Western admiration for a rational moral emperor-patron',
      'It disproved the existence of Pāli language in ancient South Asia',
      'It led European scholars to abandon all Sanskrit and Pāli manuscript editing',
    ],
    correctIndex: 1,
    correctExplanation:
      'Prinsep’s decipherment of "Devānāmpiya Piyadasi" (linked via George Turnour’s *Mahāvaṃsa* translation to Emperor Aśoka) gave European historians concrete stone corroboration of an ethical, tolerant Buddhist emperor—reinforcing Victorian admiration for early Indian Buddhism over contemporary Asian practice.',
    teachingTakeaway:
      'Even early archaeology (Aśoka’s stone pillars) initially reinforced the colonial contrast between a "glorious rational ancient past" and "degenerate modern Asia."',
    distractorAnalysis: {
      0: {
        trapName: 'Ethnic Fabrication',
        whyTempting: 'Aśoka’s edicts mention Hellenistic kings (Antiochus, Ptolemy).',
        refutation: 'Aśoka was the Indian Mauryan emperor, not a Greek Christian.',
      },
      2: {
        trapName: 'Linguistic Error',
        whyTempting: 'Edicts are in Prakrit dialects rather than literary Pāli.',
        refutation: 'They confirmed early Middle Indo-Aryan Prakrit usage closely related to Pāli.',
      },
      3: {
        trapName: 'Methodological Reversal',
        whyTempting: 'Epigraphy challenged texts later under Schopen.',
        refutation: 'In the 1830s–1880s, Prinsep’s discoveries actually *accelerated* textual editing.',
      },
    },
  },
  {
    id: 'bmr-q-184',
    number: 184,
    tier: 'Expert',
    subfield: 'olcott-theosophical-universalism',
    topic: 'Why Olcott’s *Buddhist Catechism* Still Circulated in Asian Schools',
    sourceAnchor: 'Stephen Prothero, The White Buddhist (1996); Ananda Guruge',
    stem: 'Despite later breaks between Sinhala monks and Theosophy, why did editions of Olcott’s *Buddhist Catechism* remain in use in Sri Lankan and Asian Buddhist schools for generations?',
    options: [
      'British colonial law fined schools that dropped it',
      'It solved an urgent modern pedagogical problem: offering standardized, examinable, English-and-vernacular doctrinal clarity formatted like modern school textbooks',
      'It contained secret maps to Bodh Gaya’s temple treasury',
      'It was written in Burmese verse by Ledi Sayadaw',
    ],
    correctIndex: 1,
    correctExplanation:
      'Once colonial education organized learning into grade-level classrooms, standardized Q&A textbooks became indispensable. Even after monastics rejected Blavatsky’s occultism, Olcott’s streamlined *Catechism* gave schools a crisp, anti-missionary doctrinal primer.',
    teachingTakeaway:
      'Institutional form often outlives original ideology: classroom catechism pedagogy stayed useful long after Theosophy faded from Sri Lanka.',
    distractorAnalysis: {
      0: {
        trapName: 'Legal Fiction',
        whyTempting: 'Colonial inspection regulated schools.',
        refutation: 'British authorities never mandated Olcott’s Buddhist textbook.',
      },
      2: {
        trapName: 'Adventure Fiction',
        whyTempting: 'None historically.',
        refutation: 'The *Catechism* was purely an educational Q&A booklet.',
      },
      3: {
        trapName: 'Author Confusion',
        whyTempting: 'Ledi also wrote short manuals.',
        refutation: 'Olcott wrote the *Buddhist Catechism* in 1881 in Ceylon.',
      },
    },
  },
  {
    id: 'bmr-q-185',
    number: 185,
    tier: 'Advanced',
    subfield: 'dharmapala-protestant-buddhism',
    topic: 'Comparing Dharmapala & Ambedkar on India’s Buddhist Revival',
    sourceAnchor: 'Anagārika Dharmapala, Maha Bodhi speeches; B.R. Ambedkar, The Buddha and His Dhamma (1957)',
    stem: 'How did Anagārika Dharmapala’s earlier Indian Buddhist revival (1891–1933) differ fundamentally from Dr. B.R. Ambedkar’s 1956 *Navayāna* mass conversion?',
    options: [
      'Dharmapala led millions of Dalits in Nagpur while Ambedkar focused strictly on Bodh Gaya stone architecture',
      'Dharmapala mobilized transnational pan-Buddhist diplomacy and upper/middle-class respectability to reclaim sacred Indian pilgrimage sites (Bodh Gaya, Sārnāth), whereas Ambedkar deployed Buddhism explicitly as an anti-caste liberation movement for oppressed Dalits, revising karma and monasticism',
      'Dharmapala rejected the Pāli Canon while Ambedkar endorsed Hindu *varṇa* hierarchy',
      'Both refused to allow laypeople to read Buddhist scriptures',
    ],
    correctIndex: 1,
    correctExplanation:
      'Dharmapala rebuilt India’s physical Buddhist pilgrimage infrastructure (Maha Bodhi Society, Mūlagandhakuṭī Vihāra at Sārnāth) and sometimes invoked proud "Aryan" heritage; two decades later, Ambedkar ignited mass Dalit conversion in Nagpur—reinterpreting Buddhism fiercely against Brahmanical caste and classical karma fatalism.',
    teachingTakeaway:
      'Dharmapala rebuilt India’s sacred Buddhist geography; Ambedkar built India’s living Dalit Buddhist mass community.',
    distractorAnalysis: {
      0: {
        trapName: 'Role Reversal',
        whyTempting: 'Both revived Buddhism in India.',
        refutation: 'Nagpur (Oct 1956) was Ambedkar’s mass conversion; Bodh Gaya/Sārnāth were Dharmapala’s campaigns.',
      },
      2: {
        trapName: 'Double Inversion',
        whyTempting: 'Scrambles positions.',
        refutation: 'Dharmapala revered the Pāli Canon, and Ambedkar spent his life dismantling Hindu *varṇa* caste.',
      },
      3: {
        trapName: 'Scriptural Reversal',
        whyTempting: 'Both championed literacy.',
        refutation: 'Both fiercely promoted lay scriptural literacy.',
      },
    },
  },
  {
    id: 'bmr-q-186',
    number: 186,
    tier: 'Intermediate',
    subfield: 'burmese-mass-vipassana',
    topic: 'Meaning of *Vipassanūpakkilesa* in Modern Retreats',
    sourceAnchor: 'Mahāsī Sayadaw, Progress of Insight; Visuddhimagga Ch. XX',
    stem: 'Why do Mahāsī Sayadaw and classical *Visuddhimagga* manuals warn modern lay meditators carefully about *vipassanūpakkilesa* ("imperfections/corruptions of insight")?',
    options: [
      'Because brilliant lights, rapture (*pīti*), bliss, and effortless clarity arising at the stage of *udayabbaya-ñāṇa* easily seduce inexperienced meditators into falsely believing they have already attained *arahantship* or *nibbāna*',
      'Because *vipassanūpakkilesa* refers to falling asleep during chanting',
      'Because it means forgetting to pay retreat tuition fees',
      'Because it is a Chinese Chan term for *kōan* intellectualism',
    ],
    correctIndex: 0,
    correctExplanation:
      'As laypeople experienced intense retreat insights without decades of monastic guidance, Mahāsī emphasized the *Visuddhimagga*’s ten *vipassanūpakkilesas* (radiant light *obhāsa*, intense rapture, tranquility, pseudo-knowledge)—warning students to note even ecstasy as impermanent (*anicca*) rather than mistaking peak experiences for awakening.',
    teachingTakeaway:
      'Classical maps inside Burmese *vipassanā* act as guardrails against modern spiritual narcissism ("I saw bright light, so I’m enlightened!").',
    distractorAnalysis: {
      1: {
        trapName: 'Hindrance Confusion',
        whyTempting: 'Sleepiness is *thīna-middha*.',
        refutation: '*Vipassanūpakkilesas* happen precisely when concentration and insight feel extraordinarily vivid, not sleepy.',
      },
      2: {
        trapName: 'Institutional Error',
        whyTempting: 'Retreat logistics.',
        refutation: 'Burmese centers run on *dāna*, and the term is classical Pāli Abhidhamma.',
      },
      3: {
        trapName: 'Tradition Swap',
        whyTempting: 'Chan calls enlightenment fixation "Zen sickness."',
        refutation: '*Vipassanūpakkilesa* is strictly a Pāli *Visuddhimagga* / Mahāsī category.',
      },
    },
  },
  {
    id: 'bmr-q-187',
    number: 187,
    tier: 'Expert',
    subfield: 'taixu-renjian-fojiao',
    topic: 'Taixu’s *Renjian* vs. Yinshun’s *Renjian* Emphasis',
    sourceAnchor: 'Yinshun, Qili qiji zhi renjian fojiao (1989); Stefania Travagnin',
    stem: 'How did Ven. Yinshun subtly correct what he saw as a lingering ambiguity in Master Taixu’s *Renjian Fojiao* program?',
    options: [
      'Yinshun urged dropping social charity altogether to restore paid funerary chanting',
      'While Taixu sometimes harmonized uncritically with Western science, nationalism, and *Zhenchang* metaphysics to defend the sangha, Yinshun insisted on a strict *qili qiji* Madhyamaka/Āgama standard so modern adaptation never became *suhua* (vulgar secularization)',
      'Yinshun argued Taixu was too critical of ghost rituals (*guishen fojiao*)',
      'Yinshun replaced *Renjian Fojiao* with Tibetan Tantric deity yoga',
    ],
    correctIndex: 1,
    correctExplanation:
      'Honoring Taixu’s breakthrough, Yinshun nonetheless cautioned that some followers interpreted *Renjian Fojiao* merely as secular social service, cultural festivals, or uncritical scientific apologetics—insisting instead on *qili* (ultimate *śūnyatā* wisdom) alongside *qiji* (human relevance).',
    teachingTakeaway:
      'Taixu opened the gate to the human world; Yinshun installed the philosophical quality-control lock (*qili qiji*).',
    distractorAnalysis: {
      0: {
        trapName: 'Exact Reversal',
        whyTempting: 'Yinshun was more scholarly/quiet than Hsing Yun.',
        refutation: 'Yinshun mentored Cheng Yen (Tzu Chi!) and fiercely opposed *guishen* commercialism.',
      },
      2: {
        trapName: 'Stance Inversion',
        whyTempting: 'Yinshun critiqued Taixu gently.',
        refutation: 'Yinshun *agreed* wholeheartedly with Taixu’s critique of ghost-funeral commercialism.',
      },
      3: {
        trapName: 'Tradition Error',
        whyTempting: 'Yinshun respected Fazun’s Tibetan translations.',
        refutation: 'Yinshun remained a Chinese Madhyamaka–Āgama scholar, never replacing *Renjian Fojiao* with Tantra.',
      },
    },
  },
  {
    id: 'bmr-q-188',
    number: 188,
    tier: 'Basic',
    subfield: 'olcott-theosophical-universalism',
    topic: 'Meaning of the Six Colors of the Buddhist Flag',
    sourceAnchor: 'Colombo Committee (1885); Pāli Commentaries on Buddha’s Aura (*Chabbaṇṇa-raṃsi*)',
    stem: 'What do the five solid vertical stripes and sixth combined stripe on the 1885 international Buddhist Flag classically represent?',
    options: [
      'The five continents plus Antarctica',
      'The six-colored radiant aura (*chabbaṇṇa-raṃsi*—blue, yellow, red, white, orange, and their combined *prabhāsvara* brilliance) said to emanate from the Buddha’s body upon awakening',
      'The six British colonial governors of Ceylon',
      'The six stages of Mahāsī abdominal noting',
    ],
    correctIndex: 1,
    correctExplanation:
      'Anchored in Theravāda commentarial descriptions of the Buddha’s enlightenment aura—*nīla* (blue/compassion), *pīta* (yellow/Middle Path), *lohita* (red/blessing of practice), *odāta* (white/purity), *mañjeṭṭha* (orange/wisdom), and *pabhassara* (combined radiant truth)—the flag united traditional iconography with modern banner symbolism.',
    teachingTakeaway:
      'Every stripe encodes classical Pāli aura symbolism inside modern civic-flag geometry.',
    distractorAnalysis: {
      0: {
        trapName: 'Olympic Rings Confusion',
        whyTempting: 'Five colors resemble Olympic continental rings.',
        refutation: 'The Buddhist flag predated the 1913 Olympic rings by nearly 30 years and derives from *chabbaṇṇa-raṃsi*.',
      },
      2: {
        trapName: 'Colonial Loyalty Fiction',
        whyTempting: 'Flags often honor monarchs.',
        refutation: 'The flag celebrated anti-missionary Buddhist civic identity, not British governors.',
      },
      3: {
        trapName: 'Burmese Technique Confusion',
        whyTempting: 'Burmese *vipassanā* has stages.',
        refutation: 'The flag was created in Colombo in 1885, decades before Mahāsī Sayadaw.',
      },
    },
  },
  {
    id: 'bmr-q-189',
    number: 189,
    tier: 'Intermediate',
    subfield: 'mcmahan-buddhist-modernism',
    topic: 'Detraditionalization vs. Traditional Refuge',
    sourceAnchor: 'David L. McMahan, The Making of Buddhist Modernism (2008), Ch. 2 & 7',
    stem: 'How does detraditionalized Western mindfulness alter the traditional role of the "Three Jewels" (*Buddha, Dharma, Sangha*)?',
    options: [
      'It elevates monastic *Sangha* authority above personal experience',
      'It tends to isolate "Dharma" (redefined as psychological technique/insight) from institutional monastic *Sangha* and cosmological devotion to the *Buddha*',
      'It eliminates Dharma entirely to worship only monastic robes',
      'It requires daily *pūjā* offerings before an image of Siddhārtha’s relics',
    ],
    correctIndex: 1,
    correctExplanation:
      'Under detraditionalization, practitioners frequently embrace a stripped-down "Dharma" (mindfulness, compassion, non-attachment) as an individual therapeutic toolkit while bypassing ordained *Sangha* authority and devotional *Buddha* veneration.',
    teachingTakeaway:
      'Modernism extracts portable *Dharma* techniques from the relational ecology of *Buddha* devotion and *Sangha* accountability.',
    distractorAnalysis: {
      0: {
        trapName: 'Authority Reversal',
        whyTempting: 'Describes traditional Buddhism.',
        refutation: 'Detraditionalization specifically *diminishes* monastic hierarchy.',
      },
      2: {
        trapName: 'Absurd Inversion',
        whyTempting: 'None.',
        refutation: 'Modernists love "Dharma/meditation" and dislike ceremonial monastic robes.',
      },
      3: {
        trapName: 'Ritual Reversal',
        whyTempting: 'Traditional devotional practice.',
        refutation: 'Detraditionalization sidesteps relic *pūjā* as "external ritual."',
      },
    },
  },
  {
    id: 'bmr-q-190',
    number: 190,
    tier: 'Expert',
    subfield: 'burmese-mass-vipassana',
    topic: 'Epistemological Shift in Ledi’s *Vipassanā Dīpanī*',
    sourceAnchor: 'Erik Braun, The Birth of Insight (2013), Ch. 4–5',
    stem: 'According to Erik Braun, how did Ledi Sayadaw bridge classical *Abhidhamma* scholasticism and modern lay empirical epistemology in his *Dīpanī* manuals?',
    options: [
      'By declaring all *Abhidhamma* texts irrelevant illusions',
      'By teaching laypeople that *Abhidhamma*’s ultimate realities (*paramattha-dhammas*: *citta, cetasika, rūpa, nibbāna*) are not abstract dogmas to memorize blindly, but verifiable micro-processes directly observable within one’s own body-mind via *vipassanā*',
      'By adopting Hegelian dialectic from German missionaries',
      'By restricting *Abhidhamma* strictly to royal court astrologers',
    ],
    correctIndex: 1,
    correctExplanation:
      'Braun shows Ledi’s genius was *experientializing Abhidhamma*: turning what had been an intimidating monastic textbook taxonomy into an empirical self-observation manual where householders verify *anicca* and *anattā* directly in momentary experience.',
    teachingTakeaway:
      'Ledi transformed *Abhidhamma* from a remote clerical encyclopedia into a portable lay microscope for watching mind-body flux.',
    distractorAnalysis: {
      0: {
        trapName: 'Anti-Scholastic Error',
        whyTempting: 'Some Western *vipassanā* teachers ignore Abhidhamma.',
        refutation: 'Ledi wrote dozens of *Abhidhamma* commentaries and viewed it as the indispensable lens for *vipassanā*.',
      },
      2: {
        trapName: 'Philosophical Misattribution',
        whyTempting: 'Kyoto School engaged Hegel.',
        refutation: 'Ledi worked completely inside Pāli-Burmese canonical and commentarial sources.',
      },
      3: {
        trapName: 'Elitist Inversion',
        whyTempting: 'Before Ledi, *Abhidhamma* was elite.',
        refutation: 'Ledi famously *broke* elite restriction by teaching lay villagers and women.',
      },
    },
  },
  {
    id: 'bmr-q-191',
    number: 191,
    tier: 'Intermediate',
    subfield: 'dharmapala-protestant-buddhism',
    topic: 'Dharmapala’s Critique of "Lazy Monks"',
    sourceAnchor: 'Anagārika Dharmapala, Return to Righteousness; Gombrich & Obeyesekere (1988)',
    stem: 'Why did Anagārika Dharmapala frequently criticize traditional Sri Lankan village *bhikkhus* even while dedicating his life to Buddhist revival?',
    options: [
      'Because he wanted monks to embrace married household life like Japanese Jōdo Shinshū priests',
      'Because he accused complacent monks of hoarding temple land revenues, indulging caste exclusion in ordination, and failing to preach active social-moral reform and meditation to the public',
      'Because he believed monks were reading too many Pali Text Society books',
      'Because he opposed monks speaking Sinhala',
    ],
    correctIndex: 1,
    correctExplanation:
      'Dharmapala attacked feudal temple landlordism (*viharagam*), Siyam Nikāya caste barriers against non-Goyigama candidates, and passive ritual routine—demanding disciplined, missionary-minded monks who taught *sīla*, *vipassanā*, and social uplift.',
    teachingTakeaway:
      'Dharmapala’s anti-clericalism wasn’t anti-Buddhist—it was reformist outrage against feudal temple complacency under colonial crisis.',
    distractorAnalysis: {
      0: {
        trapName: 'Japanese Reform Conflation',
        whyTempting: 'Meiji Japan had married clergy.',
        refutation: 'Dharmapala demanded *stricter* monastic celibacy and austerity, never married monks.',
      },
      2: {
        trapName: 'Scholarly Inversion',
        whyTempting: 'He criticized Western bias sometimes.',
        refutation: 'Dharmapala praised PTS textual scholarship and urged monks to study widely.',
      },
      3: {
        trapName: 'Linguistic Absurdity',
        whyTempting: 'He wrote in English abroad.',
        refutation: 'Dharmapala passionately championed Sinhala language revival against anglicized elites.',
      },
    },
  },
  {
    id: 'bmr-q-192',
    number: 192,
    tier: 'Advanced',
    subfield: 'yinshun-neo-madhyamaka',
    topic: 'Yinshun on *Anātman* vs. *Tathāgatagarbha*’s "Four Virtues"',
    sourceAnchor: 'Yinshun, Rulaizang zhi yanjiu (1981); Mahāparinirvāṇa Sūtra',
    stem: 'How did Yinshun handle the *Mahāparinirvāṇa Sūtra*’s famous teaching attributing "Permanence, Bliss, Self, and Purity" (*nitya, sukha, ātman, śubha*) to Buddha-nature (*tathāgatagarbha*)?',
    options: [
      'He declared the *Mahāparinirvāṇa Sūtra* an invalid Hindu forgery',
      'He explained these positive terms strictly as contextual *upāya* (*nei-yārtha* / *neyārtha*)—a pedagogical antidote to calm those fearing annihilation—noting that *Laṅkāvatāra* and *Ratnagotravibhāga* themselves clarify *tathāgatagarbha* is NOT a substantial *Ātman*',
      'He embraced literal *ātman* permanence as superior to Nāgārjuna’s *śūnyatā*',
      'He claimed the terms refer exclusively to Mount Meru',
    ],
    correctIndex: 1,
    correctExplanation:
      'Rather than discarding canonical *Tathāgatagarbha* sūtras, Yinshun applied classical *nītārtha/neyārtha* hermeneutics: pointing to passages in the *Laṅkāvatāra Sūtra* itself warning that *tathāgatagarbha* must never be confused with the Brahmanical *ātman* of non-Buddhists.',
    teachingTakeaway:
      'Yinshun used the *Laṅkāvatāra*’s own internal self-corrective passage to keep *Tathāgatagarbha* safely inside Madhyamaka boundaries.',
    distractorAnalysis: {
      0: {
        trapName: 'Critical Buddhism Overreach',
        whyTempting: 'Hakamaya/Matsumoto came close to rejecting it.',
        refutation: 'Yinshun honored the *Mahāparinirvāṇa Sūtra* as genuine Mahāyāna *upāya*.',
      },
      2: {
        trapName: 'Exact Position Inversion',
        whyTempting: 'Some Chinese masters leaned toward literal permanence.',
        refutation: 'Yinshun consistently subordinated *Zhenchang* to *Xingkong weiming*.',
      },
      3: {
        trapName: 'Cosmological Nonsense',
        whyTempting: 'None.',
        refutation: 'The four *pāramitās* describe Nirvāṇa/Dharmakāya qualities, never Mount Meru.',
      },
    },
  },
  {
    id: 'bmr-q-193',
    number: 193,
    tier: 'Intermediate',
    subfield: 'taixu-renjian-fojiao',
    topic: 'Taixu’s Ecumenical Eight-School Synthesis',
    sourceAnchor: 'Taixu, "Zhongguo Fojiao tezhi zai Chan" & Panjiao essays; Don Pittman (2001)',
    stem: 'How did Taixu reorganize the traditional eight Chinese Mahāyāna schools in his *Wuchang* educational vision?',
    options: [
      'He outlawed Pure Land and Tiantai while preserving only Chan',
      'He treated all eight schools as complementary pedagogical resources rather than feuding sectarian monopolies—though personally elevating Yogācāra (*Weishi*) and Chan as vital engines for modern intellectual and ethical engagement',
      'He merged all eight into Sri Lankan Siyam Nikāya',
      'He replaced them with eight branches of Western Freudianism',
    ],
    correctIndex: 1,
    correctExplanation:
      'Unlike Yinshun’s sharper Neo-Madhyamaka critique, Taixu maintained an inclusive Chinese ecumenical spirit across the classical eight schools (*Tiantai, Huayan, Chan, Pure Land, Sanlun, Weishi, Vinaya, Esoteric*), reorganizing them around modern moral and Bodhisattva praxis.',
    teachingTakeaway:
      'Taixu harmonized the eight Chinese schools ecumenically; his disciple Yinshun introduced sharper critical historical *panjiao*.',
    distractorAnalysis: {
      0: {
        trapName: 'Sectarian Reduction',
        whyTempting: 'Some reformers pick one favorite school.',
        refutation: 'Taixu explicitly embraced all eight Chinese schools as an organic whole.',
      },
      2: {
        trapName: 'Tradition Swap',
        whyTempting: 'Taixu admired Theravāda *Vinaya*.',
        refutation: 'He sought Sino-Theravāda dialogue, not dissolving Mahāyāna into Siyam Nikāya.',
      },
      3: {
        trapName: 'Psychologism Fabrication',
        whyTempting: 'He engaged modern psychology.',
        refutation: 'His curriculum remained firmly anchored in the eight classical Mahāyāna traditions.',
      },
    },
  },
  {
    id: 'bmr-q-194',
    number: 194,
    tier: 'Basic',
    subfield: 'colonial-textualization',
    topic: 'Meaning of "Pāli Primitivism"',
    sourceAnchor: 'Philip Almond (1988); Steven Collins, Nirvana and Other Buddhist Felicities (1998)',
    stem: 'What do historians mean when they refer to "Pāli primitivism" in 19th-century European Buddhist studies?',
    options: [
      'The belief that Sinhala villages were technologically primitive',
      'The scholarly assumption that the Pāli Canon uniquely preserves an unadulterated, rational "original Buddhism" far superior to later Mahāyāna, Vajrayāna, and living Asian devotional practices',
      'A movement advocating living without any written texts in jungle caves',
      'An archaeological discovery of Stone Age Buddhist tools',
    ],
    correctIndex: 1,
    correctExplanation:
      'Coined to describe Rhys Davids and Victorian Orientalism, "Pāli primitivism" treats the earliest recoverable Pāli layer as the sole pure standard—justifying dismissal of Mahāyāna, Tibetan Tantra, and contemporary ritual as later corruptions.',
    teachingTakeaway:
      '"Primitivism" here means *idealizing the earliest textual stratum as pure essence*—not calling ancient Buddhists uncivilized.',
    distractorAnalysis: {
      0: {
        trapName: 'Colloquial Trap',
        whyTempting: 'Uses everyday sense of "primitive."',
        refutation: 'In religious studies, "primitivism" means attributing normative purity to an original foundational era (*Ur-Buddhismus*).',
      },
      2: {
        trapName: 'Anti-Textual Inversion',
        whyTempting: 'Opposite of textualism.',
        refutation: 'Pāli primitivism was intensely *textual*, centered on printed PTS editions.',
      },
      3: {
        trapName: 'Archaeological Fiction',
        whyTempting: 'Sounds literal.',
        refutation: 'No Stone Age Buddhist artifacts exist.',
      },
    },
  },
  {
    id: 'bmr-q-195',
    number: 195,
    tier: 'Expert',
    subfield: 'mcmahan-buddhist-modernism',
    topic: 'Disenchanted Science vs. Romantic Interiority Tension',
    sourceAnchor: 'David L. McMahan, The Making of Buddhist Modernism (2008), Ch. 3–5',
    stem: 'Why does David McMahan argue that contemporary Buddhist modernism contains an unresolved internal tension between its *Enlightenment–Scientific* parent and its *Romantic–Transcendentalist* parent?',
    options: [
      'Because scientists never practice meditation while Romantics hate nature',
      'Because Enlightenment rationalism views the cosmos as value-neutral mechanistic causality stripped of mystery, whereas Romanticism yearns for an enchanted, purposive, organically unified living cosmos—creating subtle friction inside modern Dharma rhetoric',
      'Because Enlightenment thinkers came from Burma while Romantics came from Taiwan',
      'Because Romanticism invented the Abhidhamma *kalāpa* theory',
    ],
    correctIndex: 1,
    correctExplanation:
      'McMahan deftly exposes the split personality inside modern Dharma: one moment appealing to cold, disenchanted empirical neuroscience ("no ghost in the machine, just neural conditioning"), the next shifting into warm Romantic awe ("everything is sacredly interconnected in the web of life").',
    teachingTakeaway:
      'Spot the subtle tension in modern Dharma books: cold mechanistic neuro-reductionism vs. warm Romantic cosmic-oneness mysticism.',
    distractorAnalysis: {
      0: {
        trapName: 'Caricature Error',
        whyTempting: 'Overstates differences.',
        refutation: 'Many contemplative scientists practice meditation, and Romantics revere nature.',
      },
      2: {
        trapName: 'Geographic Nonsense',
        whyTempting: 'Mixes subfields arbitrarily.',
        refutation: 'Both Enlightenment rationalism and Romanticism are European/American currents interacting globally with Asia.',
      },
      3: {
        trapName: 'Historical Inversion',
        whyTempting: 'Modernists compare *kalāpas* to physics.',
        refutation: '*Kalāpa* theory arose in post-canonical Theravāda Abhidhamma (*Visuddhimagga* / *Abhidhammatthasaṅgaha*).',
      },
    },
  },
  {
    id: 'bmr-q-196',
    number: 196,
    tier: 'Intermediate',
    subfield: 'olcott-theosophical-universalism',
    topic: 'Blavatsky vs. Olcott on Buddhism',
    sourceAnchor: 'Stephen Prothero, The White Buddhist (1996); Helena Blavatsky, The Secret Doctrine (1888)',
    stem: 'How did Colonel Henry Steel Olcott’s public engagement with Asian Buddhism diverge from his co-founder Helena Petrovna Blavatsky’s *Secret Doctrine* occultism?',
    options: [
      'Blavatsky focused on empirical Pāli schools in Colombo while Olcott founded hidden Tibetan lodges',
      'While Blavatsky increasingly elevated esoteric Tibetan "Mahatmas" and universal occult synthesis above historical Pāli texts, Olcott devoted immense practical energy to orthodox-vetted Theravāda education, schools, and pan-Buddhist diplomacy',
      'Olcott banned Blavatsky from taking *pañcasīla* at Galle',
      'Blavatsky translated the entire *Abhidhammapiṭaka* into Russian',
    ],
    correctIndex: 1,
    correctExplanation:
      'Although both took *pañcasīla* together in Galle (1880), Blavatsky’s *Esoteric Buddhism* / *Secret Doctrine* claims outraged Sinhala monks like Sumangala—whereas Olcott worked tirelessly for decades building Buddhist schools, drafting the Catechism with Sumangala’s oversight, and uniting Theravāda and Japanese Buddhists.',
    teachingTakeaway:
      'Distinguish Olcott (practical Buddhist reformer & educator) from Blavatsky (esoteric occultist claiming hidden Himalayan "Masters").',
    distractorAnalysis: {
      0: {
        trapName: 'Exact Role Swap',
        whyTempting: 'Both co-founded Theosophy.',
        refutation: 'Olcott led practical Ceylonese schooling; Blavatsky focused on esoteric Tibetan Mahatmas.',
      },
      2: {
        trapName: 'Historical Falsehood',
        whyTempting: 'They later diverged.',
        refutation: 'Both knelt side-by-side to take *pañcasīla* at Galle in May 1880.',
      },
      3: {
        trapName: 'Translation Fabrication',
        whyTempting: 'Blavatsky was Russian-born.',
        refutation: 'She never translated the *Abhidhammapiṭaka*.',
      },
    },
  },
  {
    id: 'bmr-q-197',
    number: 197,
    tier: 'Basic',
    subfield: 'taixu-renjian-fojiao',
    topic: 'Dharma Drum’s "Spiritual Environmentalism"',
    sourceAnchor: 'Master Sheng Yen, Protecting the Spiritual Environment (Fagushan)',
    stem: 'How did Master Sheng Yen’s Dharma Drum Mountain expand Taixu’s *Renjian Fojiao* into contemporary 21st-century ecological and cultural reform in Taiwan?',
    options: [
      'Through "Protecting the Spiritual Environment" (*xinling huanbao*)—linking inner greed-reduction and minimalist simplicity with physical environmental protection, zero-waste eco-burials, and anti-extravagant weddings',
      'By requiring every citizen to abandon cities for mountain hermitages',
      'By expanding commercial paper-money burning rituals at funerary halls',
      'By discouraging meditation in favor of political party campaigning',
    ],
    correctIndex: 0,
    correctExplanation:
      'Sheng Yen diagnosed ecological crisis as an outer mirror of inner mental pollution (*tan, chen, chi*), pioneering tree/ocean eco-burials and simple green Dharma weddings that directly reformed traditional Chinese funeral/ritual extravagance.',
    teachingTakeaway:
      'Dharma Drum’s "Spiritual Environmentalism" modernized both ecology and Chinese life-cycle rituals in Taixu’s exact *anti-guishen* spirit.',
    distractorAnalysis: {
      1: {
        trapName: 'Escapist Inversion',
        whyTempting: 'Sounds green.',
        refutation: 'Sheng Yen aimed to transform urban lay culture, not empty cities.',
      },
      2: {
        trapName: 'Ritual Reversal',
        whyTempting: 'Paper money burning is huge in Taiwanese folk religion.',
        refutation: 'Dharma Drum actively campaigned *against* burning ghost money and extravagant commercial funerals.',
      },
      3: {
        trapName: 'Practice Swap',
        whyTempting: 'Engaged Buddhism can be political.',
        refutation: 'Sheng Yen centered Chan meditation retreats while keeping Dharma Drum non-partisan.',
      },
    },
  },
  {
    id: 'bmr-q-198',
    number: 198,
    tier: 'Advanced',
    subfield: 'burmese-mass-vipassana',
    topic: 'Anāgārika Munindra: The Burmese–Indian Bridge to the West',
    sourceAnchor: 'Mirka Knaster, Living This Life Fully: Stories and Teachings of Munindra (2010)',
    stem: 'What unique transnational role did Bengali-born master Anāgārika Munindra (1915–2003) play between Dharmapala’s Bodh Gaya, Mahāsī Sayadaw’s Burma, and the American Insight Meditation Society?',
    options: [
      'He served as superintendent of the Bodh Gaya Mahābodhi Temple, trained intensively under Mahāsī Sayadaw in Rangoon, and then taught both S.N. Goenka’s early circles and American IMS founders (Joseph Goldstein, Sharon Salzberg, Daniel Goleman) in Bodh Gaya',
      'He translated Taixu’s Complete Works into Pāli',
      'He founded the Pali Text Society in Calcutta in 1881',
      'He served as Prime Minister U Nu’s cabinet minister',
    ],
    correctIndex: 0,
    correctExplanation:
      'Ordained early in Dharmapala’s Maha Bodhi orbit, serving at Sārnāth and Bodh Gaya before spending nine years studying Abhidhamma and *satipaṭṭhāna* with Mahāsī Sayadaw in Rangoon, Munindra returned to Bodh Gaya in the late 1960s and mentored the key Western pioneers of Insight Meditation and mindfulness science.',
    teachingTakeaway:
      'Munindra is the living human junction connecting Dharmapala’s Bodh Gaya, Mahāsī’s Burma, and Western mindfulness.',
    distractorAnalysis: {
      1: {
        trapName: 'Chinese Translation Myth',
        whyTempting: 'Inter-Asian ties existed.',
        refutation: 'Munindra worked in Bengali, Hindi, English, Burmese, and Pāli, not Chinese.',
      },
      2: {
        trapName: 'Date & Founder Error',
        whyTempting: 'Calcutta hosted the Maha Bodhi Society.',
        refutation: 'PTS was founded in London (1881) by Rhys Davids before Munindra was born (1915).',
      },
      3: {
        trapName: 'Nationality Confusion',
        whyTempting: 'Close to Rangoon leadership.',
        refutation: 'Munindra was a Bengali Indian Buddhist from Chittagong/Bengal, not a Burmese politician.',
      },
    },
  },
  {
    id: 'bmr-q-199',
    number: 199,
    tier: 'Expert',
    subfield: 'yinshun-neo-madhyamaka',
    topic: 'Yinshun on *Abhidharma* vs. *Madhyamaka*',
    sourceAnchor: 'Yinshun, Shuoyiqieyoubu weizhu de lunshu yu lunshi zhi yanjiu (1968)',
    stem: 'In his monumental 1968 study of Sarvāstivāda Abhidharma (*Shuoyiqieyoubu weizhu...*), why did Ven. Yinshun critique Abhidharma essentialism even while championing the early *Saṃyuktāgama*?',
    options: [
      'Because he viewed Sarvāstivāda’s taxonomy of permanent self-existent *svabhāva-dharmas* across the three times (*sarvam asti*) as a scholastic reification that betrayed the fluid *pratītyasamutpāda* of the *Saṃyuktāgama*—explaining why Nāgārjuna had to dismantle it',
      'Because he thought Sarvāstivāda was too similar to *Zhenchang weixin* pure mind',
      'Because Sarvāstivāda was written originally in Tibetan',
      'Because he wanted to prove the *Saṃyuktāgama* taught eternal Creator God theology',
    ],
    correctIndex: 0,
    correctExplanation:
      'Yinshun’s genius rested on a double critique: on one flank, Sarvāstivāda Abhidharma fragmented reality into reified, self-existent *svabhāva* building blocks; on the opposite flank, *Zhenchang weixin* dissolved plurality into one permanent cosmic Mind. Only Nāgārjuna’s *Prāsaṅgika* reading of *Saṃyuktāgama* avoids both traps.',
    teachingTakeaway:
      'Yinshun’s Middle Way cuts both ways: against Abhidharma *svabhāva*-pluralism AND against *Tathāgatagarbha* *Ātman*-monism.',
    distractorAnalysis: {
      1: {
        trapName: 'Ontology Conflation',
        whyTempting: 'Both have *svabhāva* issues.',
        refutation: 'Sarvāstivāda is *pluralistic dharmic realism*, the opposite of *Tathāgatagarbha* idealist monism.',
      },
      2: {
        trapName: 'Language Error',
        whyTempting: 'Tibetan preserves some Sarvāstivāda Vinaya.',
        refutation: 'Sarvāstivāda Abhidharma was composed in Sanskrit/Gandhāran Prakrit and preserved heavily in Chinese *Taishō*.',
      },
      3: {
        trapName: 'Theistic Absurdity',
        whyTempting: 'None.',
        refutation: 'Early Āgamas and Yinshun firmly reject creator-God metaphysics.',
      },
    },
  },
  {
    id: 'bmr-q-200',
    number: 200,
    tier: 'Intermediate',
    subfield: 'dharmapala-protestant-buddhism',
    topic: 'Sir Edwin Arnold, Bodh Gaya, and Dharmapala’s Vow',
    sourceAnchor: 'Anagārika Dharmapala, Diary Entry (Jan 22, 1891)',
    stem: 'What historic vow did Anagārika Dharmapala record in his diary on January 22, 1891, upon kneeling before the neglected Bodhi Tree shrine at Bodh Gaya?',
    options: [
      'To abandon Asia permanently and settle in Chicago as a university professor',
      'To dedicate his life to rescuing the sacred Mahābodhi site from neglect and restoring it to international Buddhist stewardship',
      'To convert the Śaiva *mahant* to Burma’s Mahāsī noting practice',
      'To destroy all Hindu temples in Bihar',
    ],
    correctIndex: 1,
    correctExplanation:
      'Moved to tears at seeing Buddhist statues neglected or re-dressed as Hindu deities under the Śaiva *mahant*’s estate, Dharmapala vowed to remain in India and campaign globally for Buddhist reclamation of Bodh Gaya—leading directly to the Maha Bodhi Society four months later.',
    teachingTakeaway:
      'January 22, 1891 at Bodh Gaya is the existential turning point that transformed a Ceylonese Theosophical clerk into a global Buddhist crusader.',
    distractorAnalysis: {
      0: {
        trapName: 'Direction Error',
        whyTempting: 'He spoke brilliantly in Chicago in 1893.',
        refutation: 'Dharmapala returned repeatedly to India and Sri Lanka as his lifelong base.',
      },
      2: {
        trapName: 'Anachronism',
        whyTempting: 'Bodh Gaya later hosted *vipassanā* centers.',
        refutation: 'Mahāsī wasn’t born until 1904.',
      },
      3: {
        trapName: 'Violent Distortion',
        whyTempting: 'Religious property disputes can look hostile.',
        refutation: 'Dharmapala waged his campaign strictly via courts, press, diplomacy, and pilgrimage.',
      },
    },
  },
  {
    id: 'bmr-q-201',
    number: 201,
    tier: 'Basic',
    subfield: 'colonial-textualization',
    topic: 'Hermann Oldenberg’s *Buddha* (1881)',
    sourceAnchor: 'Hermann Oldenberg, Buddha: Sein Leben, seine Lehre, seine Gemeinde (1881)',
    stem: 'How did German Indologist Hermann Oldenberg’s hugely influential 1881 study *Buddha* reinforce the colonial textualist view of early Buddhism?',
    options: [
      'By portraying the Buddha based on Pāli canonical suttas as an aristocratic Indian ethical rationalist whose teaching later degenerated into cosmic mythology',
      'By arguing Tibetan *bardo* rituals were the Buddha’s earliest teaching',
      'By prioritizing living Burmese village spirit cults over all Pāli scriptures',
      'By claiming the Buddha never taught *dukkha* or *anattā*',
    ],
    correctIndex: 0,
    correctExplanation:
      'Alongside Rhys Davids in Britain, Oldenberg’s *Buddha* (1881) anchored European scholarship firmly in the Pāli Vinaya and Sutta Piṭakas—celebrating a sober, rational, aristocratic sage while treating supernatural miracles and Mahāyāna as later corruption.',
    teachingTakeaway:
      'Oldenberg (Germany) and Rhys Davids (Britain) formed the twin European pillars of 1880s Pāli textualist Buddhism.',
    distractorAnalysis: {
      1: {
        trapName: 'Tradition Swap',
        whyTempting: 'Tibet fascinated later scholars like Evans-Wentz.',
        refutation: 'Oldenberg worked strictly on Vedic and Pāli sources.',
      },
      2: {
        trapName: 'Methodological Inversion',
        whyTempting: 'Ethnography arose much later.',
        refutation: 'Oldenberg never used Burmese spirit cults as primary evidence.',
      },
      3: {
        trapName: 'Doctrinal Nonsense',
        whyTempting: 'Oldenberg debated *nirvāṇa*’s exact meaning.',
        refutation: '*Dukkha* and *anattā* were central to Oldenberg’s portrait.',
      },
    },
  },
  {
    id: 'bmr-q-202',
    number: 202,
    tier: 'Intermediate',
    subfield: 'olcott-theosophical-universalism',
    topic: 'Pan-Asian Signatories of the 1891 Fourteen Beliefs',
    sourceAnchor: 'H.S. Olcott, "Fundamental Buddhistic Beliefs" (1891)',
    stem: 'Why was securing signatures from Japanese Mahāyāna delegates alongside Sri Lankan and Burmese Theravādins on Olcott’s 1891 *Fourteen Fundamental Buddhistic Beliefs* historically novel?',
    options: [
      'Because Northern and Southern Buddhists had lived for centuries in largely separate textual, liturgical, and linguistic worlds with almost no shared ecumenical creed',
      'Because Japan had previously banned all knowledge of Siddhārtha Gautama',
      'Because Sri Lanka previously used only Japanese kanji scripts',
      'Because the 1891 meeting took place inside the Vatican',
    ],
    correctIndex: 0,
    correctExplanation:
      'Historically, East Asian Mahāyāna and Southeast Asian Theravāda evolved along distinct canonical, linguistic, and institutional tracks. Olcott’s 1891 platform—forged after his 1889 Japan tour—created one of the very first formal ecumenical accords bridging both branches.',
    teachingTakeaway:
      'Pan-Buddhist solidarity across Theravāda and Mahāyāna was a modern diplomatic achievement, not an ancient institutional given.',
    distractorAnalysis: {
      1: {
        trapName: 'Historical Error',
        whyTempting: 'Mahāyāna emphasizes cosmic Buddhas.',
        refutation: 'Śākyamuni was always revered across Japanese Buddhism.',
      },
      2: {
        trapName: 'Linguistic Absurdity',
        whyTempting: 'Both had rich literary traditions.',
        refutation: 'Sri Lanka used Sinhala and Pāli scripts, never Japanese kanji.',
      },
      3: {
        trapName: 'Geographic Fiction',
        whyTempting: 'Vatican II happened in the 1960s.',
        refutation: 'Olcott drafted the 1891 platform at Adyar (Madras), India.',
      },
    },
  },
  {
    id: 'bmr-q-203',
    number: 203,
    tier: 'Advanced',
    subfield: 'burmese-mass-vipassana',
    topic: 'Khaṇika-samādhi (Momentary Concentration) in Dry Insight',
    sourceAnchor: 'Mahāsī Sayadaw, Progress of Insight; Visuddhimagga commentaries',
    stem: 'How does Mahāsī Sayadaw’s *sukkhavipassaka* ("dry-insight") pedagogy solve the traditional objection that deep *jhāna* absorption is required before *vipassanā* can arise?',
    options: [
      'By claiming concentration (*samādhi*) plays zero role in insight meditation',
      'By appealing to *khaṇika-samādhi* (momentary concentration)—arguing that unbroken moment-to-moment noting stabilizes the mind sufficiently with each passing object to sustain *vipassanā-ñāṇa* without prior fixed *jhāna* mastery',
      'By substituting *mantra* visualization for *sīla*',
      'By insisting only fully ordained monks possess *khaṇika-samādhi*',
    ],
    correctIndex: 1,
    correctExplanation:
      'Drawing on commentarial discussions in the *Visuddhimagga-mahāṭīkā*, Mahāsī argued that *khaṇika-samādhi*—concentration gathering instantaneously onto each changing physical or mental phenomenon—is functionally equivalent in steadiness to access concentration (*upacāra-samādhi*) for liberating insight.',
    teachingTakeaway:
      '*Khaṇika-samādhi* is the technical commentarial key unlocking mass lay *vipassanā* for people lacking months to master fixed *jhānas*.',
    distractorAnalysis: {
      0: {
        trapName: 'Technique Caricature',
        whyTempting: '"Dry insight" drops *jhāna*.',
        refutation: 'Mahāsī insists *samādhi* is indispensable—specifically *khaṇika-samādhi*, not zero concentration.',
      },
      2: {
        trapName: 'Tantric Confusion',
        whyTempting: 'Visualization stabilizes mind too.',
        refutation: 'Mahāsī strictly follows Pāli *satipaṭṭhāna*, not deity mantra.',
      },
      3: {
        trapName: 'Soteriological Inversion',
        whyTempting: 'Monks traditionally led *samādhi*.',
        refutation: 'The entire point of *khaṇika-samādhi* in Burmese revivalism was enabling lay householders to reach insight.',
      },
    },
  },
  {
    id: 'bmr-q-204',
    number: 204,
    tier: 'Intermediate',
    subfield: 'taixu-renjian-fojiao',
    topic: 'Taixu vs. Hu Shi & May Fourth Secular Intellectuals',
    sourceAnchor: 'Taixu, Haichaoyin essays; Don Pittman (2001)',
    stem: 'How did Master Taixu respond to China’s 1919 May Fourth / New Culture secularist intellectuals (like Hu Shi and Chen Duxiu) who dismissed Buddhism as unscientific medieval superstition?',
    options: [
      'He agreed Buddhism was irrational and urged closing every monastery',
      'He entered public intellectual print debate—conceding superstition existed in folk *guishen* rituals while arguing that purified Mahāyāna philosophy (*Yogācāra*, *Madhyamaka*, *Renjian Fojiao*) surpassed mechanistic materialism in ethics and epistemology',
      'He fled permanently to Burma to practice silent noting',
      'He banned Wuchang seminarians from reading modern Chinese newspapers',
    ],
    correctIndex: 1,
    correctExplanation:
      'Rather than retreating into monastic isolation, Taixu engaged May Fourth iconoclasts directly in *Haichaoyin* and public lectures—disarming their critique by condemning folk funeral superstition himself while presenting reformed Buddhist philosophy as intellectually rigorous.',
    teachingTakeaway:
      'Taixu turned the New Culture Movement’s own anti-superstition rhetoric against funeral commercialism to defend philosophical Mahāyāna.',
    distractorAnalysis: {
      0: {
        trapName: 'Capitulation Error',
        whyTempting: 'He conceded abuses existed.',
        refutation: 'Taixu defended Buddhist wisdom vigorously as superior to bare materialism.',
      },
      2: {
        trapName: 'Flight Fabrication',
        whyTempting: 'He visited Burma in 1940.',
        refutation: 'Taixu fought energetically inside China throughout the 1920s–1940s.',
      },
      3: {
        trapName: 'Censorship Reversal',
        whyTempting: 'Conservative abbots distrusted modern papers.',
        refutation: 'Taixu required seminarians to engage modern science, philosophy, and current affairs.',
      },
    },
  },
  {
    id: 'bmr-q-205',
    number: 205,
    tier: 'Expert',
    subfield: 'yinshun-neo-madhyamaka',
    topic: 'Yinshun’s Analysis of *Dasheng Qixin Lun* (Awakening of Faith)',
    sourceAnchor: 'Yinshun, Dasheng qixin lun jiangji (Lectures on the Awakening of Faith, 1950/1992)',
    stem: 'How did Ven. Yinshun evaluate the immensely influential East Asian treatise *Dasheng qixin lun* (*Awakening of Faith in the Mahāyāna*) within his mature Neo-Madhyamaka framework?',
    options: [
      'He proved the text was composed personally by Śākyamuni in Pāli',
      'He treated it respectfully as the crowning doctrinal synthesis of *Zhenchang weixin lun* ("True Permanent Mind")—valuing its practical *Bodhicitta* encouragement while refusing to rank its ontological One-Mind above Nāgārjuna’s *Xingkong weiming*',
      'He demanded its complete expulsion from the Chinese *Taishō* Canon as demonic heresy',
      'He argued it taught Burmese *sukkhavipassaka* abdominal noting',
    ],
    correctIndex: 1,
    correctExplanation:
      'Unlike Ouyang Jingwu’s Nanjing institute (which fiercely attacked the *Awakening of Faith* as conflating *tathatā* and *ālayavijñāna*) or Japanese Critical Buddhists (who rejected it outright), Yinshun lectured compassionately on the text—placing it as the summit of the *Zhenchang weixin* stream while maintaining Madhyamaka’s epistemological primacy.',
    teachingTakeaway:
      'Compare three modern stances on *Awakening of Faith*: Ouyang Jingwu (Yogācāra critique), Critical Buddhism (expulsion), Yinshun (respectful subordination to Madhyamaka).',
    distractorAnalysis: {
      0: {
        trapName: 'Authorial Absurdity',
        whyTempting: 'Tradition attributed it to Aśvaghoṣa.',
        refutation: 'Modern philology—and Yinshun himself—noted its Chinese composition/editorial context.',
      },
      2: {
        trapName: 'Exclusion Overstatement',
        whyTempting: 'Yinshun critiqued *Zhenchang weixin*.',
        refutation: 'Yinshun never demanded expelling *Awakening of Faith*; he published full lecture commentaries on it.',
      },
      3: {
        trapName: 'Technique Mismatch',
        whyTempting: 'Both teach calm and insight (*śamatha–vipaśyanā*).',
        refutation: '*Awakening of Faith* teaches Chinese Mahāyāna *zhiguan*, not Burmese dry-insight noting.',
      },
    },
  },
  {
    id: 'bmr-q-206',
    number: 206,
    tier: 'Intermediate',
    subfield: 'mcmahan-buddhist-modernism',
    topic: 'Demythologization of *Māra* into Psychological Shadow',
    sourceAnchor: 'David L. McMahan, The Making of Buddhist Modernism (2008), Ch. 2',
    stem: 'In pre-modern Buddhist narratives versus modern psychological Dharma, how does the figure of *Māra* transform under McMahan’s demythologization and psychologization engines?',
    options: [
      'From a literal cosmic Lord of the Desire Realm (*Kāmaloka*) with armies of demons into an inner Jungian shadow or psychological metaphor for neurotic craving and self-doubt',
      'From an inner psychological neurosis into a literal cosmic warrior worshipped by modern neuroscientists',
      'From a Pāli king into a 19th-century Burmese meditator',
      'Modernist books never mention Māra at all',
    ],
    correctIndex: 0,
    correctExplanation:
      'Classical texts portray Māra both as a real cosmic *deva* ruling the Paranirmitavaśavartin heaven and as personified death/defilement (*kilesa-māra*). Modernism keeps only the internal psychological shadow metaphor while discarding Māra as a literal celestial tempter with physical demon armies.',
    teachingTakeaway:
      'Watch Māra shrink from a literal cosmic realm ruler into an inner psychological obstacle.',
    distractorAnalysis: {
      1: {
        trapName: 'Direction Reversal',
        whyTempting: 'Reverses modern and premodern.',
        refutation: 'Neuroscientists do not worship literal demon kings.',
      },
      2: {
        trapName: 'Biographical Nonsense',
        whyTempting: 'None.',
        refutation: 'Māra is a mythic/cosmic Buddhist figure, never a Burmese meditator.',
      },
      3: {
        trapName: 'Omission Falsehood',
        whyTempting: 'Modernists drop *some* cosmology.',
        refutation: 'Modernist teachers (e.g., Tara Brach, Kornfield) love invoking "inviting Māra to tea" purely as psychological metaphor.',
      },
    },
  },
  {
    id: 'bmr-q-207',
    number: 207,
    tier: 'Basic',
    subfield: 'dharmapala-protestant-buddhism',
    topic: 'Significance of 1893 Chicago for Global Buddhism',
    sourceAnchor: 'J.H. Barrows (ed.), The World’s Parliament of Religions (1893); Judith Snodgrass (2003)',
    stem: 'Why do historians treat the 1893 World’s Parliament of Religions in Chicago as a landmark moment for global Buddhist modernism?',
    options: [
      'Because Western colonial powers officially banned Christianity there',
      'Because Asian Buddhist ambassadors—most notably Anagārika Dharmapala and Soyen Shaku—addressed Western audiences directly in English as peers, framing Buddhism as a rational, compassionate, scientific world religion',
      'Because Taixu and Yinshun debated *Renjian Fojiao* there',
      'Because the Pali Text Society was dissolved at the Parliament',
    ],
    correctIndex: 1,
    correctExplanation:
      'At Chicago’s Columbian Exposition, Dharmapala (from Ceylon/India) and Soyen Shaku’s delegation (from Meiji Japan) seized an unprecedented global media stage to present Asian Dharma as modern, ethical, and compatible with science.',
    teachingTakeaway:
      'Chicago 1893 marks Asian modernizers stepping directly onto the Western public stage.',
    distractorAnalysis: {
      0: {
        trapName: 'Historical Absurdity',
        whyTempting: 'Asia made a huge splash.',
        refutation: 'The Parliament was organized by liberal American Protestants confident of Christian supremacy.',
      },
      2: {
        trapName: 'Chronological Error',
        whyTempting: 'Taixu later visited the West in 1928–1929.',
        refutation: 'In 1893 Taixu was three years old and Yinshun wasn’t born until 1906.',
      },
      3: {
        trapName: 'Institutional Falsehood',
        whyTempting: 'PTS was British.',
        refutation: 'The PTS continued flourishing independently in London.',
      },
    },
  },
  {
    id: 'bmr-q-208',
    number: 208,
    tier: 'Intermediate',
    subfield: 'burmese-mass-vipassana',
    topic: 'Meaning of *Nāma-rūpa-pariccheda-ñāṇa*',
    sourceAnchor: 'Mahāsī Sayadaw, Progress of Insight; Visuddhimagga Ch. XVIII',
    stem: 'In Mahāsī Sayadaw’s *Progress of Insight*, what does the first stage—*nāma-rūpa-pariccheda-ñāṇa*—enable a lay meditator to directly discern?',
    options: [
      'The exact dates of their future incarnations',
      'The clear analytical separation between fleeting physical phenomena (*rūpa*, e.g., rising-falling pressure) and knowing mental awareness/intention (*nāma*), shattering the illusion of a solid "I" who breathes',
      'Mystical union with an eternal cosmic Buddha-mind',
      'Memories of past royal dynasties in Pagan',
    ],
    correctIndex: 1,
    correctExplanation:
      'Instead of experiencing a unified ego ("I am breathing"), unbroken noting reveals two distinct conditioned streams: unconscious physical motion/heat/pressure (*rūpa*) and momentary mental cognizing (*nāma*), launching the *vipassanā-ñāṇa* sequence.',
    teachingTakeaway:
      'The very first step of Burmese *vipassanā* applies Abhidhamma dual-process dissection (*nāma* vs. *rūpa*) to dissolve ego-solidity.',
    distractorAnalysis: {
      0: {
        trapName: 'Psychic Power Confusion',
        whyTempting: 'Classical *abhiññā* includes past-life memory.',
        refutation: '*Nāma-rūpa-pariccheda-ñāṇa* is bare analytic insight into present mind-body processes, not clairvoyance.',
      },
      2: {
        trapName: 'Zhenchang Monism Swap',
        whyTempting: 'Non-dual traditions speak of cosmic mind.',
        refutation: 'Theravāda insight *dissects* into fleeting *nāma-rūpa* processes rather than merging into a Cosmic Self.',
      },
      3: {
        trapName: 'Historical Fantasy',
        whyTempting: 'Pagan is in Burma.',
        refutation: 'Has nothing to do with *nāma-rūpa* insight.',
      },
    },
  },
  {
    id: 'bmr-q-209',
    number: 209,
    tier: 'Expert',
    subfield: 'colonial-textualization',
    topic: 'Textualization’s Effect on Asian Reformers Themselves',
    sourceAnchor: 'Donald S. Lopez Jr. (1995); Richard King (1999)',
    stem: 'How did European "textualization" indirectly reshape how colonized Asian elites themselves evaluated their own local religious traditions?',
    options: [
      'Asian elites burned their own Sanskrit and Pāli texts in protest',
      'English-educated Asian reformers often internalized Western textual criteria—coming to view their own rural neighbors’ relic festivals, spirit shrines, and chanting as embarrassing "corruptions" departing from canonical Pāli books',
      'Asian elites became exclusively devoted to European astrology',
      'European philology had zero readership in Colombo, Calcutta, or Tokyo',
    ],
    correctIndex: 1,
    correctExplanation:
      'As Richard King and Donald Lopez demonstrate, colonial textualization didn’t stay inside London libraries: bilingual Asian elites adopted the Victorian hierarchy ("pure ancient text" vs. "corrupt peasant ritual") to police and reform their own domestic traditions.',
    teachingTakeaway:
      'Victorian textualism became an internal Asian reform filter—helping explain why Dharmapala scorned village *deva* rituals.',
    distractorAnalysis: {
      0: {
        trapName: 'Destruction Myth',
        whyTempting: 'Anti-colonial anger ran deep.',
        refutation: 'Asian elites cherished and printed Pāli/Sanskrit canons proudly.',
      },
      2: {
        trapName: 'Absurd Fabrication',
        whyTempting: 'None.',
        refutation: 'Western astrology played no role in Sinhala/Chinese Buddhist reforms.',
      },
      3: {
        trapName: 'Isolationist Error',
        whyTempting: 'Overstates colonial divide.',
        refutation: 'Dharmapala, Sumangala, Nanjio Bunyiu, and Taixu actively read and interacted with European Indology.',
      },
    },
  },
  {
    id: 'bmr-q-210',
    number: 210,
    tier: 'Intermediate',
    subfield: 'taixu-renjian-fojiao',
    topic: 'Comparison: Tzu Chi vs. Fo Guang Shan',
    sourceAnchor: 'Richard Madsen, Democracy’s Dharma (2007); Stuart Chandler (2004)',
    stem: 'How do Taiwan’s two largest *Renjian Fojiao* organizations—Ven. Cheng Yen’s Tzu Chi and Master Hsing Yun’s Fo Guang Shan—complementarily express Taixu’s modernizing legacy?',
    options: [
      'Tzu Chi bans hospitals while Fo Guang Shan bans universities',
      'Tzu Chi channels lay volunteer energy into decentralized medical-disaster charity and environmental recycling, whereas Fo Guang Shan emphasizes grand monastic-led temples, universities, global cultural outreach, and doctrinal publishing',
      'Both rejected all lay participation to stay strictly inside forest caves',
      'Tzu Chi is Theravāda while Fo Guang Shan is Tibetan Gelug',
    ],
    correctIndex: 1,
    correctExplanation:
      'Though both stem from Taixu’s *Renjian Fojiao*, Tzu Chi (Hualien, 1966) became world-renowned for agile medical, disaster-relief, and grassroots recycling volunteerism led by laywomen under Ven. Cheng Yen, whereas Fo Guang Shan (Kaohsiung, 1967) built monumental cultural complexes, universities, and BLIA chapters worldwide.',
    teachingTakeaway:
      'Think of Taiwan’s *Renjian Fojiao* triad cleanly: Tzu Chi (compassionate humanitarian relief), Fo Guang Shan (cultural/educational outreach), Dharma Drum (Chan scholarship & spiritual ecology).',
    distractorAnalysis: {
      0: {
        trapName: 'Exact Reversal',
        whyTempting: 'Swaps core signatures.',
        refutation: 'Tzu Chi is famous for its hospitals; Fo Guang Shan is famous for its universities.',
      },
      2: {
        trapName: 'Hermit Caricature',
        whyTempting: 'Classical Chinese monks lived in mountain monasteries.',
        refutation: 'Both movements built massive global urban lay-engaged networks.',
      },
      3: {
        trapName: 'Sectarian Error',
        whyTempting: 'Global dialogue exists.',
        refutation: 'Both belong squarely to Taiwanese Chinese Mahāyāna.',
      },
    },
  },
  {
    id: 'bmr-q-211',
    number: 211,
    tier: 'Advanced',
    subfield: 'yinshun-neo-madhyamaka',
    topic: 'Why Yinshun Criticized *Tianhua* (Deification of the Buddha)',
    sourceAnchor: 'Yinshun, Fofa gailun (1949) & Qili qiji zhi renjian fojiao (1989)',
    stem: 'Why did Ven. Yinshun warn that overemphasizing cosmic, superhuman *sambhogakāya* / *deva*-like glorification of the Buddha (*tianhua*) weakens Buddhist ethics?',
    options: [
      'Because he thought ordinary humans lack any capacity to attain awakening',
      'Because turning the Buddha into an other-worldly cosmic deity breeds passive dependency ("wait for celestial grace") and detaches human practitioners from imitating Śākyamuni’s historical human struggle, ethics, and wisdom',
      'Because he opposed translating Indian Mahāyāna sūtras into Chinese',
      'Because he wanted Buddhists to worship Confucian sage-kings instead',
    ],
    correctIndex: 1,
    correctExplanation:
      'When Siddhārtha is worshipped solely as an unreachable cosmic god hovering above *saṃsāra*, laypeople reduce Dharma to bargaining prayers (*qiufo baoyou*). Restoring the *Ekottarāgama* insight that "all Buddhas arise in the human world" restores moral urgency: awakening happens through human ethical and wisdom cultivation.',
    teachingTakeaway:
      '*Tianhua* turns the Buddha into a divine patron to bribe; *Renjian* keeps Śākyamuni as our human exemplar and teacher.',
    distractorAnalysis: {
      0: {
        trapName: 'Exact Opposite',
        whyTempting: 'Cosmic Buddhas look powerful.',
        refutation: 'Yinshun opposed *tianhua* precisely because he *affirmed* human capacity for Buddhahood!',
      },
      2: {
        trapName: 'Textual Fabrication',
        whyTempting: 'Yinshun prioritized early strata.',
        refutation: 'Yinshun studied and lectured extensively across Chinese Mahāyāna translations.',
      },
      3: {
        trapName: 'Confucian Assimilation Error',
        whyTempting: 'Critics accused *Renjian* of Confucian humanism.',
        refutation: 'Yinshun explicitly grounded his humanism in *pratītyasamutpāda* and *nirvāṇa*, rejecting Confucian ontological substantialism.',
      },
    },
  },
  {
    id: 'bmr-q-212',
    number: 212,
    tier: 'Expert',
    subfield: 'mcmahan-buddhist-modernism',
    topic: 'William James & The Birth of "Pure Experience"',
    sourceAnchor: 'Robert Sharf (1995); David McMahan (2008), Ch. 4–5; Nishida Kitarō, An Inquiry into the Good (1911)',
    stem: 'How did American pragmatist psychologist William James’s 1902 concept of "religious experience" (*Varieties*) and "pure experience" (*Essays in Radical Empiricism*) enter 20th-century Asian Buddhist modernism?',
    options: [
      'Through Nishida Kitarō and D.T. Suzuki adopting Jamesian "pure experience" (*junsui keiken*) to articulate Zen *satori* as an unmediated, non-dual ground prior to subject–object split and immune to scientific falsification',
      'Through Ledi Sayadaw inviting William James to teach at Mandalay in 1905',
      'Through James translating the *Saṃyuktāgama* for Master Yinshun',
      'Through James founding the Maha Bodhi Society with Dharmapala in Calcutta',
    ],
    correctIndex: 0,
    correctExplanation:
      'William James himself had attended lectures by Dharmapala at Harvard (1903, famously telling him "Take my chair; you are better equipped to lecture on psychology than I!"). In turn, Nishida Kitarō (*Zen no kenkyū*, 1911) and D.T. Suzuki adapted James’s "pure experience" to frame Zen as universal, pre-dogmatic direct awakening.',
    teachingTakeaway:
      'A genuine transatlantic loop: Dharmapala impressed William James at Harvard, while James’s "pure experience" reshaped Nishida and D.T. Suzuki’s Zen!',
    distractorAnalysis: {
      1: {
        trapName: 'Geographic Fabrication',
        whyTempting: 'James admired Buddhism warmly.',
        refutation: 'William James never visited Burma or met Ledi Sayadaw.',
      },
      2: {
        trapName: 'Chronological Impossible',
        whyTempting: 'Both valued empirical observation.',
        refutation: 'James died in 1910 when Yinshun was four years old.',
      },
      3: {
        trapName: 'Organization Confusion',
        whyTempting: 'James and Dharmapala *did* meet at Harvard in 1903.',
        refutation: 'Dharmapala founded Maha Bodhi in Colombo in 1891—twelve years before meeting James.',
      },
    },
  },
  {
    id: 'bmr-q-213',
    number: 213,
    tier: 'Basic',
    subfield: 'burmese-mass-vipassana',
    topic: 'Meaning of *Sukkhavipassaka*',
    sourceAnchor: 'Visuddhimagga Ch. XVIII; Mahāsī Sayadaw, Practical Insight Meditation',
    stem: 'In Theravāda meditation theory popularized by 20th-century Burmese masters, what does the Pāli term *sukkhavipassaka* ("dry-insight meditator") signify?',
    options: [
      'Meditating in desert climates without drinking water',
      'Attaining liberating insight (*vipassanā*) directly through observing impermanent *nāma–rūpa* with momentary concentration (*khaṇika-samādhi*) without first cultivating deep absorption *jhānas*',
      'Studying dry *Abhidhamma* books without ever meditating',
      'Practicing only chanting (*paritta*) without silent sitting',
    ],
    correctIndex: 1,
    correctExplanation:
      '"Dry" (*sukkha*) metaphorically means lacking the "moisture" of prior deep *samatha jhāna* bliss; the meditator enters directly into observing the Three Marks via *satipaṭṭhāna*, making intense retreats feasible for ordinary laypeople.',
    teachingTakeaway:
      '*Sukkhavipassaka* ("dry" = without *jhānic* moisture) is the classical doctrinal engine behind modern mass *vipassanā* retreats.',
    distractorAnalysis: {
      0: {
        trapName: 'Literal Climate Trap',
        whyTempting: 'Play on the word "dry."',
        refutation: '"Dry" refers metaphorically to lacking the tranquil *jhāna* "moisture" of *samatha*, not weather or hydration.',
      },
      2: {
        trapName: 'Theory vs. Practice Error',
        whyTempting: 'Sounds intellectual ("dry study").',
        refutation: '*Vipassaka* specifically denotes active contemplative insight practice.',
      },
      3: {
        trapName: 'Practice Reversal',
        whyTempting: 'Chanting is traditional.',
        refutation: 'Dry insight centers strictly on direct silent observation of rising/falling phenomena.',
      },
    },
  },
  {
    id: 'bmr-q-214',
    number: 214,
    tier: 'Intermediate',
    subfield: 'dharmapala-protestant-buddhism',
    topic: 'Dharmapala’s Anti-Colonial Critique of Missionaries & Alcohol',
    sourceAnchor: 'Anagārika Dharmapala, Sinhala Bauddhaya; Return to Righteousness (1965)',
    stem: 'Why did the Buddhist temperance movement become a central pillar of Sinhala Protestant Buddhism under Dharmapala and the YMBA?',
    options: [
      'Because British colonial taxation actively licensed and expanded arrack and toddy taverns across Buddhist villages, making sobriety both a Fifth Precept duty and anti-colonial economic resistance',
      'Because wine was required for traditional Sinhala *uposatha* ceremonies',
      'Because Colonel Olcott prohibited tea and coffee throughout Colombo',
      'Because Burmese monks forbade water offerings at Bodh Gaya',
    ],
    correctIndex: 0,
    correctExplanation:
      'Under British rule, colonial excise policies proliferated liquor taverns in rural Ceylon, raising revenue while devastating peasant households. Buddhist temperance crusades (1904–1912) united monks and lay reformers in defending the Fifth Precept (*surāmeraya*) as patriotic resistance.',
    teachingTakeaway:
      'Buddhist temperance wasn’t prudish whimsy: British colonial excise policy literally profited from expanding rural taverns.',
    distractorAnalysis: {
      1: {
        trapName: 'Precept Violation Error',
        whyTempting: 'None.',
        refutation: 'The Fifth Precept strictly forbids intoxicants.',
      },
      2: {
        trapName: 'Beverage Confusion',
        whyTempting: 'Tea plantations dominated Ceylon.',
        refutation: 'Temperance targeted alcoholic arrack/toddy taverns, never tea.',
      },
      3: {
        trapName: 'Ritual Nonsense',
        whyTempting: 'None.',
        refutation: 'Pure water offerings are standard across Theravāda shrines.',
      },
    },
  },
  {
    id: 'bmr-q-215',
    number: 215,
    tier: 'Advanced',
    subfield: 'taixu-renjian-fojiao',
    topic: 'Taixu’s *Renjian* vs. Christian Social Gospel',
    sourceAnchor: 'Don A. Pittman, Toward a Modern Chinese Buddhism (2001), Ch. 5–6',
    stem: 'How did Republican-era Protestant Christian social institutions (YMCA schools, hospitals, relief agencies) influence Master Taixu’s *Renjian Fojiao* reforms?',
    options: [
      'Taixu secretly adopted Christian baptism for Wuchang seminarians',
      'Taixu explicitly admired Christian charitable hospitals and modern universities as a wake-up call—urging Buddhists to match and surpass them with Mahāyāna *bodhicitta* social compassion rather than losing Chinese youth to missionary schools',
      'Christian missionaries financed Taixu’s *Haichaoyin* journal',
      'Taixu closed Buddhist orphanages so Christians could run them',
    ],
    correctIndex: 1,
    correctExplanation:
      'Just as Christian missionary schools sparked Sri Lanka’s BTS counter-schools, in 1920s China Taixu pointed to Christian hospitals, schools, and YMCAs to shame passive monasteries into building modern Buddhist academies, clinics, and lay youth associations.',
    teachingTakeaway:
      'Across both Theravāda Sri Lanka and Mahāyāna China, competitive envy of missionary social-service infrastructure catalyzed Buddhist institutional modernization.',
    distractorAnalysis: {
      0: {
        trapName: 'Conversion Fiction',
        whyTempting: 'He respected Christian social service.',
        refutation: 'Taixu remained an uncompromising Mahāyāna monk critiquing Christian theism.',
      },
      2: {
        trapName: 'Funding Error',
        whyTempting: 'Taixu’s friend Karl Ludvig Reichelt ran a Christian-Buddhist center in Nanjing.',
        refutation: '*Haichaoyin* was funded by Chinese Buddhists, not Christian missions.',
      },
      3: {
        trapName: 'Reversal',
        whyTempting: 'None.',
        refutation: 'Taixu actively inspired Buddhist orphanages, clinics, and schools.',
      },
    },
  },
  {
    id: 'bmr-q-216',
    number: 216,
    tier: 'Expert',
    subfield: 'yinshun-neo-madhyamaka',
    topic: 'Yinshun’s Classification of *Xingkong Weiming* vs. *Xuwang Weishi*',
    sourceAnchor: 'Yinshun, Yindu zhi Fojiao (1942) & Zhongguan jinlun (1949)',
    stem: 'Why did Ven. Yinshun rank *Xuwang weishi lun* (Yogācāra: "Illusory Consciousness-Only") below *Xingkong weiming lun* (Madhyamaka: "Emptiness and Mere Designation") in his three-stream *panjiao*?',
    options: [
      'Because Yogācāra rejected *karma* and rebirth',
      'Because while praising Yogācāra’s sharp analysis of defiled mental causation, Yinshun argued its reliance on a real underlying *paratantra-svabhāva* (dependent-nature storehouse *ālayavijñāna*) stopped short of Madhyamaka’s thoroughgoing *niḥsvabhāvatā*',
      'Because Yogācāra taught that external mountains are made of permanent *Ātman*',
      'Because Xuanzang refused to translate any Yogācāra texts into Chinese',
    ],
    correctIndex: 1,
    correctExplanation:
      'Following classical Indian *Madhyamaka–Yogācāra* debates (Bhāviveka/Candrakīrti vs. Dharmapāla), Yinshun admired Yogācāra’s psychological precision (*xuwang* = illusory conditioned cognition) yet warned that positing *paratantra* consciousness as an ultimately real substratum (*ālayavijñāna*) paved the conceptual stepping-stone toward *Zhenchang weixin* eternalism.',
    teachingTakeaway:
      'For Yinshun, Yogācāra (*Xuwang weishi*) is the crucial historical bridge—and warning slope—between Madhyamaka *śūnyatā* and *Tathāgatagarbha* True-Mind monism.',
    distractorAnalysis: {
      0: {
        trapName: 'Doctrinal Falsehood',
        whyTempting: 'Critiques sometimes allege idealism.',
        refutation: 'Yogācāra built the most intricate karmic continuity model (*ālayavijñāna-bīja*) in Indian Buddhism.',
      },
      2: {
        trapName: 'Idealist Reversal',
        whyTempting: 'Confuses Yogācāra with Vedānta.',
        refutation: 'Yogācāra specifically denied *external* real matter and *Ātman*, focusing on momentary cognitive streams.',
      },
      3: {
        trapName: 'Historical Absurdity',
        whyTempting: 'None.',
        refutation: 'Xuanzang was China’s greatest translator of Yogācāra (*Cheng weishi lun*).',
      },
    },
  },
  {
    id: 'bmr-q-217',
    number: 217,
    tier: 'Intermediate',
    subfield: 'mcmahan-buddhist-modernism',
    topic: 'Modernist "Buddhism and Science" Vulnerability',
    sourceAnchor: 'Donald S. Lopez Jr., Buddhism and Science: A Guide for the Perplexed (2008)',
    stem: 'What structural vulnerability does Donald S. Lopez Jr. diagnose in 150 years of apologetics claiming *"Buddhism is uniquely compatible with modern science"*?',
    options: [
      'Science has never changed since 1880, making the claim redundant',
      'Because "science" itself keeps changing (from 19th-century ether/Darwinism to quantum mechanics to cognitive neuroscience), apologists must endlessly retrofit ancient Dharma to match whatever scientific theory is currently fashionable',
      'Because the Pāli Canon contains zero causal analysis',
      'Because Buddhist monks are barred from studying mathematics',
    ],
    correctIndex: 1,
    correctExplanation:
      'Lopez tracks how "Scientific Buddhism" claimed Buddhism agreed with Mesmeric ether in 1885, Einsteinian relativity in 1925, quantum physics in 1975, and neuroplasticity in 2005—showing the apologetic risk of tying timeless soteriological liberation to shifting scientific models.',
    teachingTakeaway:
      'If Buddhism’s validity depends on matching *today’s* physics or neuroscience, what happens when *tomorrow’s* science overturns today’s paradigm?',
    distractorAnalysis: {
      0: {
        trapName: 'Static Science Myth',
        whyTempting: 'Textbook science feels settled.',
        refutation: 'Scientific paradigms shifted dramatically from 1880 ether physics to 2020s neuroscience.',
      },
      2: {
        trapName: 'Canonical Ignorance',
        whyTempting: 'Anti-apologists exaggerate.',
        refutation: '*Paṭiccasamuppāda* and Abhidhamma are deeply causal analyses.',
      },
      3: {
        trapName: 'Prohibition Fiction',
        whyTempting: 'None.',
        refutation: 'Monastics historically studied astronomy, logic, and medicine.',
      },
    },
  },
  {
    id: 'bmr-q-218',
    number: 218,
    tier: 'Basic',
    subfield: 'colonial-textualization',
    topic: 'Why Victorians Hated Tantric & Popular Ritual Buddhism',
    sourceAnchor: 'Philip Almond (1988); Donald Lopez (1995)',
    stem: 'In 19th-century British writing on Buddhism, why were Tibetan Vajrayāna and village Theravāda *pūjā* routinely condemned as "degeneration"?',
    options: [
      'Because Victorians viewed ritual chanting, relics, and deity imagery through an anti-Catholic Protestant lens as "priestcraft" betraying the pure rational ethic found in ancient books',
      'Because Tibetan texts were written in Pāli rather than Sanskrit',
      'Because British missionaries loved Vajrayāna mandalas more than Pāli suttas',
      'Because village Buddhists refused to accept modern medicine',
    ],
    correctIndex: 0,
    correctExplanation:
      'Protestant Victorian culture equated genuine religion with quiet moral interiority and written scripture; visible ritual, incense, relics, bells, and hierarchy looked disturbingly "Romish/Papist"—leading writers to exile living Asian practice as "degeneration" from Gautama’s original rationalism.',
    teachingTakeaway:
      'Victorian attacks on "degenerate Asian Buddhism" were frequently domestic Protestant anti-Catholic polemics wearing Orientalist robes.',
    distractorAnalysis: {
      1: {
        trapName: 'Language Error',
        whyTempting: 'Pāli/Sanskrit distinctions mattered.',
        refutation: 'Tibetan canons were translated primarily from *Sanskrit*, not Pāli.',
      },
      2: {
        trapName: 'Preference Inversion',
        whyTempting: '20th-century Westerners grew fascinated by mandalas.',
        refutation: '19th-century Victorians generally found Tantric imagery abhorrent or "idolatrous."',
      },
      3: {
        trapName: 'Anachronistic Distractor',
        whyTempting: 'Colonial medicine tensions existed.',
        refutation: 'The critique of "degeneration" centered on anti-ritual Protestant aesthetics.',
      },
    },
  },
  {
    id: 'bmr-q-219',
    number: 219,
    tier: 'Intermediate',
    subfield: 'burmese-mass-vipassana',
    topic: 'Role of *Dāna* Economy in Goenka & Mahāsī Centers',
    sourceAnchor: 'S.N. Goenka, Vipassana Research Institute; Ingrid Jordt (2007)',
    stem: 'Even while modernizing *vipassanā* for global urban audiences, what classical Buddhist economic institution did both Mahāsī centers and S.N. Goenka’s global centers strictly preserve?',
    options: [
      'Charging commercial market rates scaled to corporate salaries',
      'The voluntary *dāna* (gift) economy—where courses, food, and lodging are offered without fixed fees, funded solely by voluntary gratitude donations from prior students',
      'State-mandated monastery taxation on village rice harvests',
      'Selling merit-certificates signed by British governors',
    ],
    correctIndex: 1,
    correctExplanation:
      'Preserving the traditional Theravāda refusal to sell Dhamma for profit, both Burmese Mahāsī centers and Goenka’s global network finance retreats exclusively through *dāna* from students who have completed a course—creating a striking anti-commercial contrast with corporate mindfulness apps.',
    teachingTakeaway:
      'Even the most secularized global *vipassanā* networks retained the ancient *dāna* (non-commercial gift) ethic.',
    distractorAnalysis: {
      0: {
        trapName: 'Corporate Mindfulness Conflation',
        whyTempting: 'Many Western retreat centers charge hefty tuition.',
        refutation: 'Goenka and traditional Mahāsī centers strictly forbid charging tuition.',
      },
      2: {
        trapName: 'Premodern Tax Error',
        whyTempting: 'Precolonial kings endowed monastic lands.',
        refutation: 'Modern global Goenka centers are independent non-profit trusts funded by voluntary donations.',
      },
      3: {
        trapName: 'Absurd Fabrication',
        whyTempting: 'Indulgence analogy.',
        refutation: 'Never existed in Burmese *vipassanā*.',
      },
    },
  },
  {
    id: 'bmr-q-220',
    number: 220,
    tier: 'Advanced',
    subfield: 'olcott-theosophical-universalism',
    topic: 'Olcott’s *Buddhist Catechism* vs. Traditional *Paritta*',
    sourceAnchor: 'Richard Gombrich & Gananath Obeyesekere (1988); H.S. Olcott (1881)',
    stem: 'What deeper epistemic shift occurred when Sinhala Buddhist schools replaced traditional Jātaka storytelling and *paritta* recitation training with Olcott’s *Buddhist Catechism*?',
    options: [
      'Buddhism shifted from an embodied, narrative, liturgical-cosmological world into a propositional belief-system centered on "correct rational answers"',
      'Children were no longer allowed to learn the Five Precepts',
      'Schools substituted Japanese *kōans* for Pāli verses',
      'Monks lost all literacy in Sinhala',
    ],
    correctIndex: 0,
    correctExplanation:
      'Rather than encountering Dharma primarily through embodied *pūjā*, *Jātaka* moral dramas, and protective *paritta* chanting, modern school-going youths learned Buddhism as a set of crisp propositional truths ("What is Nirvana? Q&A #..."), echoing Protestant creed-centered education.',
    teachingTakeaway:
      'The catechism format turned "Dharma as lived ritual/narrative path" into "Buddhism as testable doctrinal propositions."',
    distractorAnalysis: {
      1: {
        trapName: 'Content Error',
        whyTempting: 'Modernized format.',
        refutation: 'The Five Precepts were prominently taught in Olcott’s *Catechism*.',
      },
      2: {
        trapName: 'Tradition Swap',
        whyTempting: 'Japanese contact happened in 1889.',
        refutation: 'Sri Lankan schools never replaced Pāli with Japanese *kōans*.',
      },
      3: {
        trapName: 'Literacy Reversal',
        whyTempting: 'English rose in prestige.',
        refutation: 'Sinhala print literacy exploded during the Buddhist revival.',
      },
    },
  },
  {
    id: 'bmr-q-221',
    number: 221,
    tier: 'Expert',
    subfield: 'taixu-renjian-fojiao',
    topic: 'Comparing Ouyang Jingwu’s & Taixu’s Responses to *Dasheng Qixin Lun*',
    sourceAnchor: 'Eyal Aviv, Differentiating the Pearl from the Fish-Eye (2020); Taixu, "Foxue jiangyan"',
    stem: 'In the intense 1920s Chinese Republican debate over the *Awakening of Faith* (*Dasheng qixin lun*), how did Taixu respond to Ouyang Jingwu’s Nanjing *Neixueyuan* critique?',
    options: [
      'Taixu agreed completely with Ouyang that the *Awakening of Faith* was an un-Buddhist heresy',
      'Taixu defended the *Awakening of Faith* as a profound *Tathāgatagarbha* synthesis compatible with Yogācāra when read dynamically, resisting Ouyang’s rigid separation of *ālayavijñāna* and *tathatā*—before Yinshun later mediated both positions',
      'Taixu banned Yogācāra from the Wuchang curriculum in retaliation',
      'Taixu argued the *Awakening of Faith* came from Burma',
    ],
    correctIndex: 1,
    correctExplanation:
      'One of modern Chinese philosophy’s sharpest debates pitted Ouyang Jingwu and Lü Cheng (who argued *Awakening of Faith* corrupted authentic Indian Yogācāra by turning pure *tathatā* into an active creator-source of *saṃsāra*) against Taixu, who defended Chinese *Tathāgatagarbha* syncretism. Yinshun later absorbed Ouyang’s critical rigor while shifting ultimate ground to Nāgārjuna.',
    teachingTakeaway:
      'Map the 1920s Chinese triad cleanly: Ouyang/Lü Cheng (purist Indian Yogācāra critique) vs. Taixu (inclusive *Tathāgatagarbha* defense) → Yinshun (Neo-Madhyamaka resolution).',
    distractorAnalysis: {
      0: {
        trapName: 'Position Conflation',
        whyTempting: 'Yinshun later echoed parts of the *Zhenchang* critique.',
        refutation: 'Taixu himself vigorously *defended* the *Awakening of Faith* against Ouyang Jingwu’s school.',
      },
      2: {
        trapName: 'Curriculum Reversal',
        whyTempting: 'They clashed bitterly.',
        refutation: 'Taixu prized *Weishi*/Yogācāra deeply at Wuchang and taught it throughout his life.',
      },
      3: {
        trapName: 'Geographic Nonsense',
        whyTempting: 'None.',
        refutation: 'Everyone knew the text circulated strictly in the Chinese Mahāyāna tradition.',
      },
    },
  },
  {
    id: 'bmr-q-222',
    number: 222,
    tier: 'Intermediate',
    subfield: 'yinshun-neo-madhyamaka',
    topic: 'Yinshun’s Rejection of Sectarian "Eight Schools" Chauvinism',
    sourceAnchor: 'Yinshun, Yindu zhi Fojiao (1942) & Qili qiji zhi renjian fojiao (1989)',
    stem: 'Why did Ven. Yinshun refuse to identify his *Renjian Fojiao* philosophy exclusively with any single traditional Chinese sect (such as Linji Chan, Tiantai, or Pure Land)?',
    options: [
      'Because he considered sectarian lineage rivalries and ancestral temple factions obstacles to returning to the shared early Āgama–Madhyamaka core of *Buddhavacana*',
      'Because he was ordained into Sri Lankan Amarapura Nikāya',
      'Because he believed all eight Chinese schools were non-Buddhist inventions',
      'Because Taiwanese law prohibited sectarian monastery names',
    ],
    correctIndex: 0,
    correctExplanation:
      'Breaking from late-imperial lineage-patriotism where each sect declared itself supreme, Yinshun advocated an overarching "complete Dharma" (*yuanman de Fofa*) anchored in early *pratītyasamutpāda* and Nāgārjuna—evaluating every school critically by *qili qiji*.',
    teachingTakeaway:
      'Yinshun replaced partisan Chinese sect-loyalty with historical-critical fidelity to the Āgama–Madhyamaka root.',
    distractorAnalysis: {
      1: {
        trapName: 'Ordination Swap',
        whyTempting: 'He respected early Theravāda canons.',
        refutation: 'Yinshun held Chinese Mahāyāna ordination (*bhikṣu* and *bodhisattva* precepts) all his life.',
      },
      2: {
        trapName: 'Extreme Hyperbole',
        whyTempting: 'He critiqued *Zhenchang weixin*.',
        refutation: 'Yinshun wrote sympathetic histories of Chan and Chinese schools, critiquing misplaced ultimacy rather than discarding them.',
      },
      3: {
        trapName: 'Legal Fabrication',
        whyTempting: 'None.',
        refutation: 'Traditional sects operated freely in Taiwan.',
      },
    },
  },
  {
    id: 'bmr-q-223',
    number: 223,
    tier: 'Basic',
    subfield: 'mcmahan-buddhist-modernism',
    topic: 'Romantic Image of the Solitary Meditating Buddha',
    sourceAnchor: 'David L. McMahan (2008); Philip Almond (1988)',
    stem: 'Why has the image of a solitary individual sitting quietly beneath a tree observing their own mind become the overwhelming global icon of "Buddhism" today?',
    options: [
      'Because 95% of pre-modern Asian Buddhists never entered temples, never chanted, and meditated silently alone every day',
      'Because European textualization, Burmese mass *vipassanā* laicization, and Western Romantic-individualist preferences all converged on private solo meditation as the quintessential Buddhist act',
      'Because chanting and community festivals are forbidden in the Pāli Canon',
      'Because Colonel Olcott banned statues of walking Buddhas in 1885',
    ],
    correctIndex: 1,
    correctExplanation:
      'Historically, most Buddhists—monks and laypeople alike—spent far more time in chanting, merit-making, textual study, and communal ritual than solitary sitting. The modern supremacy of the lone meditator reflects the convergence of Protestant interiority, Burmese laicization, and Western Romantic individualism.',
    teachingTakeaway:
      'The lone cushion meditator is a real canonical motif—amplified into the *sole* icon of Buddhism by modern cross-cultural selection.',
    distractorAnalysis: {
      0: {
        trapName: 'Demographic Retrojection',
        whyTempting: 'Modern convert culture looks like this.',
        refutation: 'Historically, seated meditation was practiced intensively by a minority of monastics, not 95% of Asian Buddhists.',
      },
      2: {
        trapName: 'Canonical Fabrication',
        whyTempting: 'Purists downplay festivals.',
        refutation: '*Uposatha* gatherings, chanting, and communal *dāna* are integral throughout the Pāli Canon.',
      },
      3: {
        trapName: 'Absurd Fabrication',
        whyTempting: 'None.',
        refutation: 'Olcott never banned walking Buddha statues.',
      },
    },
  },
  {
    id: 'bmr-q-224',
    number: 224,
    tier: 'Advanced',
    subfield: 'dharmapala-protestant-buddhism',
    topic: 'Comparing Olcott and Dharmapala on Cosmopolitanism vs. Nationalism',
    sourceAnchor: 'Stephen Prothero (1996); H.L. Seneviratne (1999)',
    stem: 'What sharp divergence eventually drove a wedge between Colonel Olcott and his young protégé Anagārika Dharmapala around 1905–1907?',
    options: [
      'Dharmapala objected to Theosophy’s universalist syncretism (which equated Buddhism with Hindu Advaita and occultism under Annie Besant) and insisted on fiercely autonomous, distinctly Buddhist identity and Sinhala revival',
      'Olcott became an aggressive Sinhala ethno-nationalist while Dharmapala converted to Theosophy',
      'Dharmapala opposed reclaiming Bodh Gaya while Olcott marched there alone',
      'Olcott banned Dharmapala from speaking English',
    ],
    correctIndex: 0,
    correctExplanation:
      'Once Annie Besant steered Adyar Theosophy toward Hindu neo-Vedānta and occult "World Teacher" syncretism, Dharmapala severed ties bitterly—insisting that Siddhārtha Gautama’s Dharma is uniquely supreme and cannot be folded into a generic Hindu–Theosophical umbrella.',
    teachingTakeaway:
      'The student outgrew the mentor: Olcott wanted ecumenical universalist synthesis; Dharmapala demanded unapologetic Buddhist distinctiveness.',
    distractorAnalysis: {
      1: {
        trapName: 'Exact Role Swap',
        whyTempting: 'Both worked together closely in the 1880s.',
        refutation: 'Dharmapala—not Olcott—championed Sinhala cultural nationalism and parted over Buddhist exclusivity.',
      },
      2: {
        trapName: 'Campaign Reversal',
        whyTempting: 'Both cared about India.',
        refutation: 'Bodh Gaya was Dharmapala’s lifelong passion; Olcott grew uneasy with Dharmapala’s anti-Hindu litigation.',
      },
      3: {
        trapName: 'Linguistic Absurdity',
        whyTempting: 'None.',
        refutation: 'Olcott relied on Dharmapala’s fluent English as an interpreter in the 1880s.',
      },
    },
  },
  {
    id: 'bmr-q-225',
    number: 225,
    tier: 'Expert',
    subfield: 'colonial-textualization',
    topic: 'Why "Original Buddhism" Always Looks Like the Scholar’s Own Era',
    sourceAnchor: 'Donald S. Lopez Jr. (1995); Thomas Tweed, The American Encounter with Buddhism (1992)',
    stem: 'What historiographical pattern do Thomas Tweed and Donald Lopez uncover when surveying two centuries of Western claims to have finally isolated "Original Buddhism"?',
    options: [
      'Every generation discovers the exact same unchanging literal cosmology',
      'Each era projects its own highest cultural ideal onto Gautama: Victorian Stoic-Protestant rationalist (1880s), Nietzschean/existential hero (1950s), ecological Romantic (1970s), or evolutionary neuroscientist (2000s)',
      'Western scholars never updated their portrait after Eugène Burnouf in 1844',
      'Asian Buddhists exclusively rejected all Western portraits',
    ],
    correctIndex: 1,
    correctExplanation:
      'Acting like a cultural Rorschach inkblot, the reconstructed "historical Buddha" reliably mirrors the interpreter’s own ideal—Victorian ethical gentleman in 1885, existentialist rebel in 1955, therapist/ecologist in 1975, predictive-processing neuroscientist in 2015.',
    teachingTakeaway:
      'Whenever someone announces they’ve uncovered the "pure historical Buddha stripped of culture," check whether he looks suspiciously like a modern Western intellectual.',
    distractorAnalysis: {
      0: {
        trapName: 'Static Consensus Myth',
        whyTempting: 'Philology did stabilize many dates.',
        refutation: 'Interpretations of Gautama’s core message shifted radically decade by decade.',
      },
      2: {
        trapName: 'Frozen Field Error',
        whyTempting: 'Burnouf was foundational.',
        refutation: 'Scholarly portraits evolved enormously across two centuries.',
      },
      3: {
        trapName: 'One-Way Street Myth',
        whyTempting: 'Critiques highlight Western power.',
        refutation: 'Asian reformers actively co-created and leveraged these portraits.',
      },
    },
  },
  {
    id: 'bmr-q-226',
    number: 226,
    tier: 'Intermediate',
    subfield: 'burmese-mass-vipassana',
    topic: 'Mahāsī Sayadaw’s *Bhaṅga-ñāṇa* (Knowledge of Dissolution)',
    sourceAnchor: 'Mahāsī Sayadaw, Progress of Insight (Visuddhi-ñāṇa-kathā)',
    stem: 'In Mahāsī Sayadaw’s map of the 16 *vipassanā-ñāṇas*, why is *bhaṅga-ñāṇa* ("knowledge of dissolution") a decisive turning point that often triggers profound existential terror (*bhaya-ñāṇa*) before equanimity?',
    options: [
      'Because meditators suddenly remember past-life crimes',
      'Because the meditator ceases noticing the *arising* phase of objects and sees *only* ceaseless, rapid vanishing of both body and observing consciousness—dissolving any stable ground to cling to',
      'Because abdominal breathing stops permanently for three weeks',
      'Because the meditator merges permanently into *Zhenchang* True Mind',
    ],
    correctIndex: 1,
    correctExplanation:
      'At *bhaṅga-ñāṇa*, both observed phenomena and the noting mind itself are experienced as breaking apart instantaneously. Seeing no solid refuge anywhere in *saṃsāra*, the mind naturally passes through fear (*bhaya*), misery (*ādīnava*), and disenchantment (*nibbidā*) toward *saṅkhārupekkhā* (equanimity toward formations).',
    teachingTakeaway:
      'Notice how far Mahāsī’s authentic *dukkha-ñāṇas* ("knowledge of terror and disenchantment") stand from cozy modern "feel-good stress relief"!',
    distractorAnalysis: {
      0: {
        trapName: 'Karmic Memory Confusion',
        whyTempting: 'Retreats evoke intense emotions.',
        refutation: '*Bhaṅga* specifically concerns perceiving universal momentary *dissolution*.',
      },
      2: {
        trapName: 'Physiological Myth',
        whyTempting: 'Subtle breath occurs in deep *samādhi*.',
        refutation: 'Breath does not physically halt for weeks in *bhaṅga-ñāṇa*.',
      },
      3: {
        trapName: 'Mahāyāna Monism Error',
        whyTempting: 'Bliss states occur earlier.',
        refutation: '*Bhaṅga* deepens *anattā* dissolution, the opposite of clinging to an eternal True Mind.',
      },
    },
  },
  {
    id: 'bmr-q-227',
    number: 227,
    tier: 'Basic',
    subfield: 'taixu-renjian-fojiao',
    topic: 'Taiwan’s "Four Great Mountains"',
    sourceAnchor: 'Richard Madsen (2007); Taiwanese Buddhist Studies',
    stem: 'Which four major Taiwanese Buddhist organizations—commonly called the "Four Great Mountains" (*Si da shantou*)—collectively carried Master Taixu’s *Renjian Fojiao* legacy into the 21st century?',
    options: [
      'Tzu Chi, Fo Guang Shan, Dharma Drum Mountain, and Chung Tai Shan',
      'Maha Bodhi Society, Pali Text Society, YMBA, and IMC Rangoon',
      'Vidyodaya, Vidyālankāra, Siyam Nikāya, and Amarapura Nikāya',
      'Sanlun, Faxiang, Huayan, and Tiantai in Tang Chang’an',
    ],
    correctIndex: 0,
    correctExplanation:
      'Founded respectively by Ven. Cheng Yen (Tzu Chi), Master Hsing Yun (Fo Guang Shan), Master Sheng Yen (Dharma Drum Mountain), and Master Wei Chueh (Chung Tai Shan), these four movements transformed Taiwan into a vibrant laboratory of modernized Chinese Mahāyāna—especially Tzu Chi, FGS, and DDM in explicit *Renjian Fojiao* dialogue.',
    teachingTakeaway:
      'Knowing Taiwan’s "Four Great Mountains" anchors Taixu’s 1920s mainland vision in massive living global institutions.',
    distractorAnalysis: {
      1: {
        trapName: 'South/Southeast Asia Swap',
        whyTempting: 'All are major modernist institutions in this suite.',
        refutation: 'Those four belong to Sri Lanka, Britain, and Burma.',
      },
      2: {
        trapName: 'Sri Lankan Monastic Swap',
        whyTempting: 'Major modern Buddhist institutions.',
        refutation: 'Those belong strictly to Sri Lankan Theravāda.',
      },
      3: {
        trapName: 'Medieval Tang Anachronism',
        whyTempting: 'Classical Chinese foundations.',
        refutation: 'Tang Chang’an schools predated Taiwan’s modern organizations by over a millennium.',
      },
    },
  },
  {
    id: 'bmr-q-228',
    number: 228,
    tier: 'Expert',
    subfield: 'yinshun-neo-madhyamaka',
    topic: 'Yinshun on *Prajñapti* (Mere Designation) in *Xingkong Weiming Lun*',
    sourceAnchor: 'Yinshun, Zhongguan jinlun (1949), Ch. 4–6; Nāgārjuna, MMK 24.18',
    stem: 'In naming Nāgārjuna’s Madhyamaka stream *Xingkong Weiming Lun* (性空唯名論 — "Emptiness of Intrinsic Nature and Mere Designation"), what dual error was Ven. Yinshun simultaneously guarding against?',
    options: [
      'Guarding against *svabhāva* essentialism via *xingkong* (empty of intrinsic nature) AND guarding against nihilistic abolition of conventional language/ethics via *weiming* (*upādāya prajñapti* — valid conventional designation)',
      'Guarding against the *Saṃyuktāgama* while defending *Ātman*',
      'Guarding against moral precepts while promoting Tantric antinomianism',
      'Guarding against Pāli while promoting exclusively Latin translations',
    ],
    correctIndex: 0,
    correctExplanation:
      'Every syllable in *Xingkong weiming* matters: *xingkong* (*niḥsvabhāvatā*) denies intrinsic self-existence (*svabhāva*), refuting both Abhidharma realism and *Zhenchang* mind-monism; *weiming* (*prajñaptimātra*) affirms that conditioned worldly conventions—ethics, compassion, causal institutions—function validly *as* dependent designations without needing substantialist foundations.',
    teachingTakeaway:
      '*Xingkong* defeats eternalist essence; *weiming* defeats nihilist voidness. Together they enact Nāgārjuna’s Middle Way.',
    distractorAnalysis: {
      1: {
        trapName: 'Double Inversion',
        whyTempting: 'Scrambles Yinshun’s anchors.',
        refutation: 'Yinshun championed *Saṃyuktāgama* and rejected *Ātman* completely.',
      },
      2: {
        trapName: 'Antinomian Error',
        whyTempting: 'Emptiness is sometimes abused antinomianly.',
        refutation: 'Yinshun fiercely upheld monastic Vinaya and lay *sīla*.',
      },
      3: {
        trapName: 'Linguistic Absurdity',
        whyTempting: 'None.',
        refutation: 'Latin played no role in Yinshun’s philosophy.',
      },
    },
  },
  {
    id: 'bmr-q-229',
    number: 229,
    tier: 'Intermediate',
    subfield: 'mcmahan-buddhist-modernism',
    topic: 'Why Traditionalists Also Use Modernist Arguments',
    sourceAnchor: 'David L. McMahan, The Making of Buddhist Modernism (2008), Ch. 1 & 9',
    stem: 'What irony does McMahan point out when contemporary Asian or Western "anti-modernist traditionalists" debate online or in universities?',
    options: [
      'They refuse to use electricity or microphones',
      'Even defenders of traditional Buddhism routinely rely on modernist tools—print books, individual choice rhetoric, scientific compatibility claims, or romantic authenticity appeals—making pure pre-modern isolation virtually impossible',
      'They all secretly agree with S.N. Goenka’s anti-sectarianism',
      'They quote exclusively from Colonel Olcott’s *Buddhist Catechism*',
    ],
    correctIndex: 1,
    correctExplanation:
      'Modernity is the water everyone swims in: even traditionalist polemics against "Westernized mindfulness" deploy critical textual history, global print media, and psychological apologetics—demonstrating that modern Buddhism is a spectrum of negotiations rather than a neat fence.',
    teachingTakeaway:
      'Nobody debates outside modernity: even anti-modernist critiques use modern historiography and individual-choice rhetoric.',
    distractorAnalysis: {
      0: {
        trapName: 'Amish Caricature',
        whyTempting: 'Confuses traditionalism with anti-technology.',
        refutation: 'Buddhist traditionalists eagerly use modern media and technology.',
      },
      2: {
        trapName: 'Factual Error',
        whyTempting: 'Goenka is famous.',
        refutation: 'Traditional sectarian monastics frequently critique Goenka’s anti-sectarian rhetoric.',
      },
      3: {
        trapName: 'Source Misattribution',
        whyTempting: 'Olcott wrote early primers.',
        refutation: 'Contemporary traditionalists cite classical Pāli, Tibetan, or Chinese commentaries, not Olcott.',
      },
    },
  },
  {
    id: 'bmr-q-230',
    number: 230,
    tier: 'Basic',
    subfield: 'colonial-textualization',
    topic: 'Role of Brian Houghton Hodgson',
    sourceAnchor: 'Eugène Burnouf (1844); Donald Lopez (1995)',
    stem: 'Who was the British East India Company official stationed in Kathmandu (1820s–1840s) whose collection of hundreds of Sanskrit Buddhist manuscripts enabled Eugène Burnouf’s European breakthrough?',
    options: [
      'Colonel Henry Steel Olcott',
      'Brian Houghton Hodgson',
      'L. Austine Waddell',
      'Gananath Obeyesekere',
    ],
    correctIndex: 1,
    correctExplanation:
      'Brian Houghton Hodgson (with Nepalese Newar scholar Amṛtānanda) gathered and copied vast caches of Sanskrit Mahāyāna and Tantric manuscripts in Nepal, dispatching them to Calcutta, London, and Paris—providing the literal textual raw material for Burnouf’s 1844 *Introduction*.',
    teachingTakeaway:
      'No Hodgson + Newar pandit Amṛtānanda in Kathmandu → no Burnouf in Paris.',
    distractorAnalysis: {
      0: {
        trapName: 'Later American Reformer',
        whyTempting: 'Olcott also collected manuscripts in Ceylon.',
        refutation: 'Olcott arrived in South Asia in 1879–1880, long after Hodgson.',
      },
      2: {
        trapName: 'Tibetologist Swap',
        whyTempting: 'Waddell studied Himalayan Buddhism.',
        refutation: 'Waddell wrote in the 1890s on Tibetan "Lamaism."',
      },
      3: {
        trapName: 'Modern Anthropologist Swap',
        whyTempting: 'Appears prominently in this suite.',
        refutation: 'Obeyesekere is a 20th-century Sri Lankan anthropologist.',
      },
    },
  },
  {
    id: 'bmr-q-231',
    number: 231,
    tier: 'Intermediate',
    subfield: 'burmese-mass-vipassana',
    topic: 'Why Women Flocked to Burmese Mass Lay Meditation',
    sourceAnchor: 'Erik Braun (2013); Ingrid Jordt (2007); Hiroko Kawanami',
    stem: 'What profound social shift did Burma’s mass lay *vipassanā* movement unleash for Burmese women (laywomen and *thilashin* eight-precept nuns)?',
    options: [
      'Women were barred from entering Mahāsī meditation centers',
      'While full *bhikkhunī* ordination remained unavailable in Burma, lay *vipassanā* centers allowed women to achieve widely recognized *ñāṇa* attainment, lead lay study groups, and claim direct soteriological equality with monks',
      'Women were restricted exclusively to cooking *dāna* meals without meditating',
      'Ledi Sayadaw banned female literacy in Burmese',
    ],
    correctIndex: 1,
    correctExplanation:
      'Unable to receive *bhikkhunī* ordination in orthodox Burmese Theravāda, Burmese women seized Ledi’s *Abhidhamma* societies and Mahāsī/U Ba Khin centers enthusiastically—demonstrating that *nibbāna* realization through *vipassanā* did not depend on male monastic robes.',
    teachingTakeaway:
      'Mass lay *vipassanā* became a quiet engine of female spiritual empowerment across modern Burma.',
    distractorAnalysis: {
      0: {
        trapName: 'Exclusion Fiction',
        whyTempting: 'Women lacked *bhikkhunī* status.',
        refutation: 'Women consistently formed a huge majority of meditators in Burmese *vipassanā* centers.',
      },
      2: {
        trapName: 'Traditional Stereotype',
        whyTempting: 'Temple kitchen work was traditional.',
        refutation: 'Meditation centers freed women to sit equally on cushions alongside monks and laymen.',
      },
      3: {
        trapName: 'Exact Inversion',
        whyTempting: 'None.',
        refutation: 'Ledi’s vernacular booklets explicitly empowered female lay readers.',
      },
    },
  },
  {
    id: 'bmr-q-232',
    number: 232,
    tier: 'Expert',
    subfield: 'dharmapala-protestant-buddhism',
    topic: 'Dharmapala’s Complex Relationship to Caste',
    sourceAnchor: 'Anagārika Dharmapala; Kitsiri Malalgoda; H.L. Seneviratne (1999)',
    stem: 'How did Protestant Buddhism under Dharmapala challenge caste hierarchy inside Sri Lankan monasticism?',
    options: [
      'By glorifying the Siyam Nikāya’s exclusive Goyigama-only *upasampadā* rule',
      'By denouncing caste exclusion in ordination as a corrupt Hindu import contrary to the Buddha’s Dhamma, aligning warmly with non-Goyigama maritime reformist *nikāyas* (Amarapura and Rāmañña)—even while Dharmapala’s own family belonged to a wealthy Colombo caste',
      'By inventing four new Sinhala monastic castes',
      'By aligning with Brahmanical *Manusmṛti* rules',
    ],
    correctIndex: 1,
    correctExplanation:
      'Since 1764, the prestigious Kandyan Siyam Nikāya restricted higher ordination to the dominant Goyigama caste, prompting coastal castes to bring fresh ordinations from Burma (Amarapura Nikāya, 1803; Rāmañña Nikāya, 1864). Dharmapala fiercely condemned monastic caste discrimination as un-Buddhist.',
    teachingTakeaway:
      'Anti-caste reform inside Sinhala Buddhism began with maritime *nikāyas* (Amarapura/Rāmañña) and Protestant Buddhist egalitarian critique.',
    distractorAnalysis: {
      0: {
        trapName: 'Hierarchy Inversion',
        whyTempting: 'Siyam Nikāya is Sri Lanka’s largest order.',
        refutation: 'Dharmapala sharply attacked Goyigama caste exclusivity in ordination.',
      },
      2: {
        trapName: 'Fabrication',
        whyTempting: 'New *nikāyas* formed.',
        refutation: 'Amarapura and Rāmañña formed specifically to *open* ordination beyond one caste.',
      },
      3: {
        trapName: 'Hindu Mismatch',
        whyTempting: 'Dharmapala used "Aryan" rhetoric.',
        refutation: 'He explicitly condemned Brahmanical caste rules as un-Buddhist.',
      },
    },
  },
  {
    id: 'bmr-q-233',
    number: 233,
    tier: 'Intermediate',
    subfield: 'taixu-renjian-fojiao',
    topic: 'Taixu’s Sino-Tibetan Buddhist Institute',
    sourceAnchor: 'Taixu; Ven. Fazun; Gray Tuttle, Tibetan Buddhists in the Making of Modern China (2005)',
    stem: 'Why did Master Taixu establish the Sino-Tibetan Buddhist Institute (*Han-Zang Jiaoliyuan*) in Chongqing in 1932, sending Chinese monks like Fazun to study in Tibet?',
    options: [
      'To replace all Chinese Mahāyāna with Tibetan Gelug liturgy',
      'To recover Indian Madhyamaka and Pramāṇa treatises preserved in Tibetan (especially Tsongkhapa and Candrakīrti), bridge Chinese and Tibetan Buddhists, and enrich modern Chinese scholarship',
      'To ban Tibetan monks from entering Sichuan',
      'To prepare a joint invasion of British Burma',
    ],
    correctIndex: 1,
    correctExplanation:
      'Recognizing that the Tibetan Tengyur preserved crucial late-Indian Madhyamaka (*Prāsaṅgika*), Pramāṇa, and Abhidharma works absent from Chinese, Taixu sent gifted students like Fazun to Tibet—whose translations directly fueled Yinshun’s Neo-Madhyamaka revolution.',
    teachingTakeaway:
      'Taixu’s Chongqing Sino-Tibetan college (1932) forged the translation pipeline that gave Yinshun access to Tsongkhapa and Candrakīrti.',
    distractorAnalysis: {
      0: {
        trapName: 'Replacement Overstatement',
        whyTempting: 'He respected Tibetan scholasticism deeply.',
        refutation: 'Taixu aimed at mutual enrichment and ecumenical Chinese–Tibetan solidarity, not replacing Chinese Buddhism.',
      },
      2: {
        trapName: 'Exclusion Reversal',
        whyTempting: 'Geopolitical tensions existed.',
        refutation: 'The institute actively welcomed Tibetan masters like Geshe Sherab Gyatso to teach Chinese monks.',
      },
      3: {
        trapName: 'Militarist Fiction',
        whyTempting: 'WWII loomed soon after.',
        refutation: 'The institute was a scholarly seminary, not a military academy.',
      },
    },
  },
  {
    id: 'bmr-q-234',
    number: 234,
    tier: 'Advanced',
    subfield: 'mcmahan-buddhist-modernism',
    topic: 'Interdependence vs. Interconnection: Subtle Ontological Shift',
    sourceAnchor: 'David L. McMahan, The Making of Buddhist Modernism (2008), Ch. 6',
    stem: 'In McMahan’s analysis of eco-Buddhism and contemporary Dharma, how does Romantic-modernist "interconnectedness" quietly diverge from classical Indian *pratītyasamutpāda*?',
    options: [
      'Classical *pratītyasamutpāda* negates intrinsic existence (*niḥsvabhāvatā*) to undermine ego-clinging, whereas Romantic "interconnectedness" sometimes reifies "the Whole Web" into an enchanted, holistic super-entity akin to Western pantheism',
      'Classical *pratītyasamutpāda* taught that everything exists in total isolation with no causal links',
      'Romantic interconnectedness insists humans should destroy ecosystems',
      'Classical Madhyamaka taught that all beings share one eternal Cosmic Soul',
    ],
    correctIndex: 0,
    correctExplanation:
      'McMahan cautions that when Nāgārjuna’s *śūnyatā* (lack of inherent essence) merges uncritically with Spinozan/Emersonian holism, "everything is connected" can drift into worshipping a unified Cosmic Whole (*svabhāva* by the back door), softening Buddhism’s sharp deconstruction of substantiality.',
    teachingTakeaway:
      'Check the ontology: Madhyamaka *interdependence* dissolves inherent things without creating a Cosmic Super-Thing; Romantic *interconnection* often creates an enchanted Whole.',
    distractorAnalysis: {
      1: {
        trapName: 'Atomist Misreading',
        whyTempting: 'Contrasts sharply with holism.',
        refutation: 'Dependent origination is literally the denial of isolated independent existence.',
      },
      2: {
        trapName: 'Eco-Inversion',
        whyTempting: 'None.',
        refutation: 'Romantic eco-Buddhism champions passionate environmental stewardship.',
      },
      3: {
        trapName: 'Vedāntic Conflation',
        whyTempting: 'Resembles *Zhenchang* misunderstandings.',
        refutation: 'Madhyamaka explicitly refutes an eternal Cosmic Soul.',
      },
    },
  },
  {
    id: 'bmr-q-235',
    number: 235,
    tier: 'Intermediate',
    subfield: 'olcott-theosophical-universalism',
    topic: 'Olcott’s Educational Legacy Beyond Sri Lanka',
    sourceAnchor: 'H.S. Olcott, Old Diary Leaves; Stephen Prothero (1996)',
    stem: 'In addition to Ceylon’s Buddhist schools, which marginalized Indian community did Colonel Olcott actively build free "Panchama" schools for in Madras during the 1890s—inspiring early Dalit-Buddhist consciousness?',
    options: [
      'British colonial civil servants’ children',
      'Madras Dalit ("untouchable") children excluded from caste-Hindu schools, founding the Olcott Panchama Free Schools with Iyothee Thass’s Tamil Buddhist movement nearby',
      'Burmese royal princes in Mandalay',
      'French Orientalists in Pondicherry',
    ],
    correctIndex: 1,
    correctExplanation:
      'At Adyar in the 1890s, Olcott established free Panchama schools for Dalit children and supported Tamil anti-caste pioneer Pandit Iyothee Thass (who traveled with Olcott to Ceylon in 1898 to take *pañcasīla* under Sumangala and founded the Sakya Buddhist Society)—a crucial South Indian precursor to Ambedkar.',
    teachingTakeaway:
      'Olcott and Tamil visionary Iyothee Thass launched an anti-caste South Indian Buddhist revival fifty years before Ambedkar’s 1956 Nagpur conversion!',
    distractorAnalysis: {
      0: {
        trapName: 'Class Inversion',
        whyTempting: 'Elite English schools existed.',
        refutation: 'Olcott’s Madras free schools specifically served impoverished Panchama/Dalit children.',
      },
      2: {
        trapName: 'Geographic/Status Error',
        whyTempting: 'Thibaw lived in India.',
        refutation: 'Panchama refers to outcaste South Indian communities, not Burmese royalty.',
      },
      3: {
        trapName: 'Absurd Mismatch',
        whyTempting: 'Pondicherry is near Madras.',
        refutation: 'French scholars didn’t attend Madras charity free schools.',
      },
    },
  },
  {
    id: 'bmr-q-236',
    number: 236,
    tier: 'Expert',
    subfield: 'burmese-mass-vipassana',
    topic: 'Contested Stream-Entry (*Sotāpanna*) Claims in Modern Burma',
    sourceAnchor: 'Robert Sharf (1995); Ingrid Jordt (2007); Mahāsī lineage records',
    stem: 'What sensitive monastic controversy arose in mid-20th-century Burma when lay *vipassanā* centers began certifying or confirming practitioners’ attainment of *sotāpatti* (stream-entry)?',
    options: [
      'Since classical Vinaya forbids monks from boasting of superhuman attainments (*uttarimanussadhamma*) to laypeople—and no outward test cleanly verifies inner *magga-phala*—orthodox critics warned against subjective delusion and institutional inflation of *ariya* status',
      'Because Burmese law awarded tax exemptions solely to confirmed *sotāpannas*',
      'Because Mahāsī Sayadaw declared *sotāpatti* impossible in the *Kali Yuga*',
      'Because only the British Crown could legally certify *arahants*',
    ],
    correctIndex: 0,
    correctExplanation:
      'Both Sharf (critically) and Jordt (ethnographically) highlight the delicacy of *ariya* attainment interviews: Mahāsī-trained teachers carefully cross-examined retreatants’ descriptions against the *Visuddhimagga*’s 16 *ñāṇas* without violating *Pārājika* 4 (false claim of spiritual attainment), yet skeptics questioned turning inner reports into institutional status.',
    teachingTakeaway:
      'When mass laity begin aiming directly for *sotāpatti*, ancient Vinaya reticence about inner states collides with modern interview-based confirmation.',
    distractorAnalysis: {
      1: {
        trapName: 'Fiscal Fabrication',
        whyTempting: 'U Nu gave civil servants meditation leave.',
        refutation: 'No tax exemption existed for stream-entrants.',
      },
      2: {
        trapName: 'Soteriological Inversion',
        whyTempting: 'Some pessimists doubted modern enlightenment.',
        refutation: 'Mahāsī’s entire movement vigorously insisted stream-entry *is* achievable right now.',
      },
      3: {
        trapName: 'Colonial Nonsense',
        whyTempting: 'None.',
        refutation: 'British authorities never certified Buddhist attainments.',
      },
    },
  },
  {
    id: 'bmr-q-237',
    number: 237,
    tier: 'Intermediate',
    subfield: 'yinshun-neo-madhyamaka',
    topic: 'Yinshun on *Āgama* vs. Pāli *Nikāya* Studies',
    sourceAnchor: 'Yinshun, Yuanshi Fojiao shengdian zhi jicheng (1971)',
    stem: 'How did Ven. Yinshun’s comparative study of the Chinese *Āgamas* and Pāli *Nikāyas* differ from 19th-century European "Pāli primitivism"?',
    options: [
      'Yinshun refused to read Pāli sources completely and condemned Theravāda',
      'Rather than assuming the Pāli Canon alone was pristine, Yinshun compared Chinese Āgamas (such as Sarvāstivāda *Za Ahanjing*) side-by-side with Pāli Nikāyas to trace shared pre-sectarian strata—and showed their continuity with early Mahāyāna rather than pitting them against Mahāyāna',
      'Yinshun proved Pāli was invented in 19th-century London',
      'Yinshun argued the Chinese Āgamas were translated from Tibetan Tantra',
    ],
    correctIndex: 1,
    correctExplanation:
      'Working through Japanese *Taishō* scholarship and comparative Pāli–Chinese parallels, Yinshun avoided both Pāli fundamentalism (which ignored Chinese Āgama variants) and Chinese Mahāyāna dismissal of the Āgamas—demonstrating that shared Nikāya–Āgama teachings form the common root of all Buddhism.',
    teachingTakeaway:
      'Yinshun pioneered modern *comparative Āgama–Nikāya* philology in Chinese decades before it became mainstream in Western universities.',
    distractorAnalysis: {
      0: {
        trapName: 'Sectarian Error',
        whyTempting: 'Yinshun was Mahāyāna.',
        refutation: 'Yinshun deeply respected Pāli Nikāyas and regularly cross-referenced them with Chinese Āgamas.',
      },
      2: {
        trapName: 'Absurd Fabrication',
        whyTempting: 'Critiques of colonial textualization exist.',
        refutation: 'Yinshun fully recognized Pāli’s ancient Indian provenance.',
      },
      3: {
        trapName: 'Canonical Mismatch',
        whyTempting: 'None.',
        refutation: 'Chinese Āgamas were translated from Indian Prakrit/Sanskrit canons in the 4th–5th centuries CE.',
      },
    },
  },
  {
    id: 'bmr-q-238',
    number: 238,
    tier: 'Basic',
    subfield: 'dharmapala-protestant-buddhism',
    topic: 'Dharmapala’s Sārnāth Revival (Mūlagandhakuṭī Vihāra)',
    sourceAnchor: 'Maha Bodhi Society records; Sārnāth Mūlagandhakuṭī Vihāra (1931)',
    stem: 'Besides Bodh Gaya, which sacred Indian site did Anagārika Dharmapala transform into a thriving modern pilgrimage center by constructing the Mūlagandhakuṭī Vihāra in 1931?',
    options: [
      'Ajantā Caves',
      'Sārnāth (Deer Park near Varanasi, site of the Buddha’s First Sermon)',
      'Nāgārjunakoṇḍa',
      'Amarāvatī',
    ],
    correctIndex: 1,
    correctExplanation:
      'With support from benefactors like Mary Foster of Honolulu, Dharmapala built the grand Mūlagandhakuṭī Vihāra at Sārnāth (consecrated 1931, adorned with frescoes by Japanese painter Kosetsu Nosu), enshrined relics gifted by the Archaeological Survey of India, and spent his final days there.',
    teachingTakeaway:
      'Sārnāth’s Mūlagandhakuṭī Vihāra (built by a Sinhala reformer, funded from Hawaii, painted by a Japanese artist) literally embodied pan-Buddhist modernism in stone.',
    distractorAnalysis: {
      0: {
        trapName: 'Cave Site Confusion',
        whyTempting: 'Famous Buddhist art site.',
        refutation: 'Ajantā is famous for ancient paintings, not Dharmapala’s modern vihāra.',
      },
      2: {
        trapName: 'Southern Site Confusion',
        whyTempting: 'Major Andhra Buddhist site.',
        refutation: 'Nāgārjunakoṇḍa is in Andhra Pradesh, not Dharmapala’s Sārnāth headquarters.',
      },
      3: {
        trapName: 'Museum Relic Confusion',
        whyTempting: 'Amarāvatī sculptures went to the British Museum.',
        refutation: 'Dharmapala’s final monastery and ordination site was Sārnāth.',
      },
    },
  },
  {
    id: 'bmr-q-239',
    number: 239,
    tier: 'Intermediate',
    subfield: 'mcmahan-buddhist-modernism',
    topic: 'Mary Foster & Early Female Patronage of Buddhist Modernism',
    sourceAnchor: 'Maha Bodhi Society Archives; Thomas Tweed (1992)',
    stem: 'Who was Honolulu heiress Mary Elizabeth Mikahala Foster, honored throughout Maha Bodhi Society history?',
    options: [
      'A Hawaiian-American philanthropist who met Dharmapala in Honolulu in 1893 and became the single largest financial patron enabling the Maha Bodhi Society’s schools, hospitals, and Sārnāth Vihāra',
      'The founder of the Pali Text Society in London',
      'A Burmese *vipassanā* teacher under Ledi Sayadaw',
      'Master Taixu’s English translator in Wuhan',
    ],
    correctIndex: 0,
    correctExplanation:
      'After meeting Dharmapala aboard a ship docking in Honolulu while returning from the 1893 Chicago Parliament, Mary Foster donated immense wealth across thirty years—funding Colombo schools, Calcutta headquarters, and the Sārnāth temple—demonstrating transnational women’s *dāna* in building Buddhist modernism.',
    teachingTakeaway:
      'Dharmapala’s global institutions didn’t run on speeches alone; Native Hawaiian/American philanthropist Mary Foster financed the Maha Bodhi revival.',
    distractorAnalysis: {
      1: {
        trapName: 'British Society Confusion',
        whyTempting: 'Caroline Rhys Davids ran PTS later.',
        refutation: 'T.W. Rhys Davids founded the PTS in 1881.',
      },
      2: {
        trapName: 'Burmese Swap',
        whyTempting: 'Women led Burmese study groups.',
        refutation: 'Mary Foster lived in Hawaii and funded South Asian Maha Bodhi projects.',
      },
      3: {
        trapName: 'Chinese Swap',
        whyTempting: 'Taixu had Western contacts.',
        refutation: 'Mary Foster’s patronage supported Dharmapala’s Maha Bodhi Society.',
      },
    },
  },
  {
    id: 'bmr-q-240',
    number: 240,
    tier: 'Expert',
    subfield: 'taixu-renjian-fojiao',
    topic: 'Taixu’s 1940 Goodwill Mission & Pan-Asian Solidarity',
    sourceAnchor: 'Taixu’s 1939–1940 Dharma Mission diaries; Don Pittman (2001)',
    stem: 'What dual diplomatic and religious objective drove Master Taixu’s 1939–1940 wartime mission across Burma, India, and Sri Lanka?',
    options: [
      'Converting Sri Lanka into a province of Wuhan',
      'Countering Japanese wartime propaganda among South/Southeast Asian Buddhists, securing international sympathy for China against Japanese invasion, and fostering Theravāda–Mahāyāna ecumenical exchange',
      'Seeking British permission to outlaw the *Saṃyuktāgama*',
      'Studying Goenka’s 10-day *vipassanā* audio tapes',
    ],
    correctIndex: 1,
    correctExplanation:
      'Backed by China’s Nationalist government during the Sino-Japanese War, Taixu traveled across Rangoon, Calcutta, Sārnāth, Bodh Gaya, Colombo, and Kandy—meeting Nehru, Gandhi, Tagore, and Theravāda elders to rally Asian Buddhist solidarity against Japanese militarism while exchanging monastic students.',
    teachingTakeaway:
      'Taixu’s 1939–1940 trip blended wartime anti-imperial diplomacy with modern Mahāyāna–Theravāda ecumenical fraternity.',
    distractorAnalysis: {
      0: {
        trapName: 'Imperial Absurdity',
        whyTempting: 'Nationalism played a role.',
        refutation: 'China was defending itself against Japanese invasion, seeking moral solidarity.',
      },
      2: {
        trapName: 'Textual Inversion',
        whyTempting: 'None.',
        refutation: 'Chinese modernists revered the Āgamas.',
      },
      3: {
        trapName: 'Chronological Impossible',
        whyTempting: 'Taixu visited Rangoon.',
        refutation: 'Goenka didn’t start teaching 10-day courses until 1969.',
      },
    },
  },
  {
    id: 'bmr-q-241',
    number: 241,
    tier: 'Intermediate',
    subfield: 'yinshun-neo-madhyamaka',
    topic: 'Meaning of *Qili Qiji* (契理契機)',
    sourceAnchor: 'Yinshun, Qili qiji zhi renjian fojiao (1989)',
    stem: 'In Ven. Yinshun’s two-part hermeneutical principle *Qili qiji* (契理契機), what happens if a Buddhist reform movement achieves *qiji* without *qili*?',
    options: [
      'It stays locked in medieval monasteries ignoring modern human pain',
      'It adapts smoothly to popular modern tastes and social utility (*qiji*), yet drifts away from *anātman*, *śūnyatā*, and liberating wisdom (*qili*)—collapsing into secular social work or superstitious fad',
      'It achieves instant *Prāsaṅgika* awakening for all citizens',
      'It automatically turns into Burmese Abhidhamma',
    ],
    correctIndex: 1,
    correctExplanation:
      '*Qiji* ("fitting the capacities/needs of the era") without *qili* ("fidelity to the fundamental principle of dependent emptiness") produces popular accommodation (*suhua*) that pleases contemporary crowds while forfeiting liberating Dharma; conversely, *qili* without *qiji* becomes sterile antiquarianism.',
    teachingTakeaway:
      '*Qili* = doctrinal truth (*śūnyatā/pratītyasamutpāda*); *Qiji* = contemporary pedagogical relevance. Both are mandatory.',
    distractorAnalysis: {
      0: {
        trapName: 'Inverted Failure Mode',
        whyTempting: 'Describes *qili* without *qiji*.',
        refutation: 'Ignoring modern pain is failing *qiji*, not failing *qili*.',
      },
      2: {
        trapName: 'Soteriological Contradiction',
        whyTempting: 'None.',
        refutation: 'Abandoning *qili* loses *Prāsaṅgika* wisdom rather than attaining it.',
      },
      3: {
        trapName: 'Tradition Swap',
        whyTempting: 'None.',
        refutation: 'Failing *qili* produces secularization, not Burmese Abhidhamma.',
      },
    },
  },
  {
    id: 'bmr-q-242',
    number: 242,
    tier: 'Advanced',
    subfield: 'burmese-mass-vipassana',
    topic: 'Why U Ba Khin Emphasized *Anicca* Above All',
    sourceAnchor: 'Sayagyi U Ba Khin, The Essentials of Buddha Dhamma in Meditative Practice',
    stem: 'In Sayagyi U Ba Khin and S.N. Goenka’s pedagogy, why is direct experiential perception of *anicca* (impermanence) in bodily sensations treated as the decisive pivot liberating the mind?',
    options: [
      'Because observing pleasant and painful sensations arising and passing away dissolves subconscious *saṅkhāra* conditioning—proving experientially that *dukkha* and *anattā* follow naturally once craving/aversion stop reacting to fleeting *vedanā*',
      'Because *anicca* proves physical matter is eternal and solid',
      'Because noticing *anicca* eliminates the need for *sīla* precepts',
      'Because U Ba Khin believed *anicca* was a Mahāyāna innovation unknown to Theravāda',
    ],
    correctIndex: 0,
    correctExplanation:
      'Echoing the *Paṭiccasamuppāda* link *vedanā → taṇhā* (feeling conditions craving), U Ba Khin taught that observing physical *vedanā* with equanimity (*upekkhā*) and clear awareness of *anicca* breaks habitual blind reactions at their somatic root, uprooting deep *saṅkhāras*.',
    teachingTakeaway:
      'U Ba Khin/Goenka’s operational hook: intercept *vedanā → taṇhā* in the body by observing *anicca* with equanimity.',
    distractorAnalysis: {
      1: {
        trapName: 'Ontology Inversion',
        whyTempting: 'None.',
        refutation: '*Anicca* proves radical impermanence, the exact opposite of solid permanence.',
      },
      2: {
        trapName: 'Antinomian Error',
        whyTempting: 'Some non-dual groups drop precepts.',
        refutation: 'Both U Ba Khin and Goenka treat *sīla* as the non-negotiable foundation for *samādhi* and *paññā*.',
      },
      3: {
        trapName: 'Canonical Confusion',
        whyTempting: 'None.',
        refutation: '*Anicca* is the first of the Three Marks (*tilakkhaṇa*) at the heart of Pāli Theravāda.',
      },
    },
  },
  {
    id: 'bmr-q-243',
    number: 243,
    tier: 'Expert',
    subfield: 'mcmahan-buddhist-modernism',
    topic: 'Comparing "Protestant Buddhism" and "Buddhist Modernism"',
    sourceAnchor: 'Heinz Bechert (1966); Gombrich & Obeyesekere (1988); David McMahan (2008)',
    stem: 'How do scholars differentiate the analytical scope of "Protestant Buddhism" from "Buddhist modernism"?',
    options: [
      '"Protestant Buddhism" applies exclusively to American Zen, while "Buddhist modernism" applies solely to 19th-century Sri Lanka',
      '"Protestant Buddhism" (Obeyesekere/Gombrich) targets the specific Sri Lankan anti-Christian/Protestant-mimicking colonial revival, whereas "Buddhist modernism" (Bechert/McMahan) is the broader trans-regional umbrella encompassing Burma, China, Japan, Tibet, and Western Romantic/scientific hybrids',
      'The two terms are mutually contradictory and cannot overlap in Sri Lanka',
      '"Protestant Buddhism" refers to Christian converts in Colombo, while "Buddhist modernism" refers to ancient Aśokan edicts',
    ],
    correctIndex: 1,
    correctExplanation:
      'Keeping scholarly terms crisp: *Protestant Buddhism* illuminates the specific colonial Sinhala dialectic with evangelical Christianity (laicization, YMBA, *Gihi Vinaya*); *Buddhist modernism* spans that Sri Lankan phenomenon *plus* Burmese lay *vipassanā*, Chinese *Renjian Fojiao*, Japanese *Shin Bukkyō*, and Western Romantic/therapeutic hybrids.',
    teachingTakeaway:
      'Think Venn diagram: Sri Lankan *Protestant Buddhism* sits as a major regional sub-type inside the wider global circle of *Buddhist Modernism*.',
    distractorAnalysis: {
      0: {
        trapName: 'Exact Geographic Swap',
        whyTempting: 'Both are modern categories.',
        refutation: 'Gombrich & Obeyesekere studied Sri Lanka; Bechert & McMahan spanned the globe.',
      },
      2: {
        trapName: 'False Dichotomy',
        whyTempting: 'Some scholars prefer one term over the other.',
        refutation: 'McMahan explicitly treats Sri Lankan Protestant Buddhism as a prime engine of global Buddhist modernism.',
      },
      3: {
        trapName: 'Anachronistic Error',
        whyTempting: 'None.',
        refutation: 'Neither term describes Christian converts or ancient Mauryan edicts.',
      },
    },
  },
  {
    id: 'bmr-q-244',
    number: 244,
    tier: 'Intermediate',
    subfield: 'olcott-theosophical-universalism',
    topic: 'Why Olcott Rejected Christian Exclusivism in *Old Diary Leaves*',
    sourceAnchor: 'H.S. Olcott, Old Diary Leaves & The Buddhist Catechism (1881)',
    stem: 'What personal background made Colonel Henry Steel Olcott receptive to becoming a champion of Sinhala Buddhism in the 1870s–1880s?',
    options: [
      'He was raised as a hereditary Sri Lankan temple trustee',
      'Disillusioned with orthodox Protestant Calvinism, drawn to 1870s American spiritualism and comparative esotericism, and disgusted by aggressive Christian missionary condescension in Asia, he saw in rationalized Buddhism a non-dogmatic universal ethics',
      'He had studied Pāli at Oxford under Max Müller for twenty years',
      'He sought to convert Buddhists into American Presbyterians',
    ],
    correctIndex: 1,
    correctExplanation:
      'An American agricultural reformer, Civil War colonel, and investigator of spiritualism, Olcott rejected Protestant dogma early and found in Gunananda’s 1873 Pānadura triumph an Asian rationalism capable of standing up to missionary arrogance.',
    teachingTakeaway:
      'Western skepticism toward Western Christian dogma—paired with Asian anti-missionary resistance—forged the 1880 Galle alliance.',
    distractorAnalysis: {
      0: {
        trapName: 'Biographical Fiction',
        whyTempting: 'He identified deeply with Ceylon.',
        refutation: 'Olcott was born in Orange, New Jersey in 1832.',
      },
      2: {
        trapName: 'Academic Fabrication',
        whyTempting: 'He corresponded with scholars.',
        refutation: 'Olcott was an organizer and journalist, not an Oxford philologist.',
      },
      3: {
        trapName: 'Exact Opposite',
        whyTempting: 'None.',
        refutation: 'Olcott actively thwarted missionary conversions by building Buddhist schools.',
      },
    },
  },
  {
    id: 'bmr-q-245',
    number: 245,
    tier: 'Advanced',
    subfield: 'colonial-textualization',
    topic: 'The "Two-Tier" Bias in Colonial Historiography',
    sourceAnchor: 'Gregory Schopen (1991); Peter Brown (parallels noted by Schopen)',
    stem: 'What hidden class-and-status prejudice does Gregory Schopen expose in the classic colonial explanation of why Indian Buddhism "accumulated" relic worship and merit-transfer?',
    options: [
      'The unfounded claim that educated elite monks practiced purely rational, silent meditation while superstitious "vulgar laity" forced image cults, stūpas, and merit-transfer onto reluctant monasteries',
      'The claim that only kings could read Pāli grammar',
      'The claim that nuns ran all Indian universities',
      'The claim that Chinese pilgrims never visited India',
    ],
    correctIndex: 0,
    correctExplanation:
      'Echoing Peter Brown’s critique of "two-tier" models in early Christian history, Schopen showed that Buddhologists blamed "vulgar lay masses" for every non-rationalist practice—ignoring stone inscriptions proving senior *Tripiṭaka*-knowing monks and nuns led relic cults and merit-dedications themselves.',
    teachingTakeaway:
      'Whenever a textbook blames "ignorant laypeople" for corrupting "pure monastic philosophy," check the epigraphy: monks led the stūpa cults too!',
    distractorAnalysis: {
      1: {
        trapName: 'Elitist Distortion',
        whyTempting: 'Monks preserved Pāli.',
        refutation: 'Monks—not kings—were the primary custodians of Pāli.',
      },
      2: {
        trapName: 'Gender Fabrication',
        whyTempting: 'Schopen *did* highlight prominent nun donors in inscriptions!',
        refutation: 'Schopen showed nuns were wealthy active donors, not sole university rectors.',
      },
      3: {
        trapName: 'Historical Error',
        whyTempting: 'None.',
        refutation: 'Faxian and Xuanzang’s Indian travelogues are canonical pillars of Buddhist history.',
      },
    },
  },
  {
    id: 'bmr-q-246',
    number: 246,
    tier: 'Expert',
    subfield: 'yinshun-neo-madhyamaka',
    topic: 'Why Yinshun’s Critique Resonated Across Taiwan’s Monastic Colleges',
    sourceAnchor: 'Marcus Bingenheimer; Stefania Travagnin, "Yinshun’s Legacy in Contemporary Taiwan"',
    stem: 'How did Ven. Yinshun’s prolific writings reshape Taiwanese Buddhist education from the 1970s onward despite conservative opposition in the 1950s?',
    options: [
      'Taiwanese seminaries banned all *MMK* study',
      'His systematic multi-volume *Miaoyun ji* ("Wondrous Cloud Collection") and historical-critical methodology trained an entire generation of Taiwanese nun-scholars, university professors, and reform leaders (including Ven. Cheng Yen and Ven. Zhaohui), making *Renjian Fojiao* intellectually mainstream',
      'His books were translated exclusively into Burmese for Mandalay novices',
      'He abolished *Fuyan Foxueyuan* (Fuyan Buddhist Institute) in Hsinchu',
    ],
    correctIndex: 1,
    correctExplanation:
      'Teaching at Fuyan Buddhist Institute and publishing the massive *Miaoyun ji* and *Huayu ji*, Yinshun bridged critical philology and active Bodhisattva ethics—mentoring figures from humanitarian pioneer Ven. Cheng Yen to feminist engaged scholar-nun Ven. Chao-hwei (Zhaohui).',
    teachingTakeaway:
      'From conservative suspicion in 1953 to intellectual dominance by the 1990s, Yinshun reshaped modern Sinophone Buddhism from within.',
    distractorAnalysis: {
      0: {
        trapName: 'Reversal',
        whyTempting: 'Conservative backlash existed in 1953.',
        refutation: 'Taiwanese seminaries came to teach Madhyamaka and Yinshun’s works extensively.',
      },
      2: {
        trapName: 'Language Error',
        whyTempting: 'International reach.',
        refutation: '*Miaoyun ji* circulated primarily in Chinese across Taiwan, Hong Kong, Malaysia, and global Chinese diasporas.',
      },
      3: {
        trapName: 'Institutional Error',
        whyTempting: 'Yinshun moved frequently due to health.',
        refutation: 'Yinshun founded Fuyan Vihāra/Institute in Hsinchu (1953), which remains a major hub of his legacy.',
      },
    },
  },
  {
    id: 'bmr-q-247',
    number: 247,
    tier: 'Intermediate',
    subfield: 'burmese-mass-vipassana',
    topic: 'Role of Pāli Commentarial *Abhidhamma* in Modern Meditation',
    sourceAnchor: 'Erik Braun (2013); Mahāsī Sayadaw; U Ba Khin',
    stem: 'What common Western misconception does knowing the true history of Ledi Sayadaw, Mahāsī Sayadaw, and U Ba Khin immediately shatter?',
    options: [
      'The assumption that modern *vipassanā* meditation has nothing to do with classical Theravāda *Abhidhamma*—when in fact all major Burmese insight lineages are explicitly structured on *Abhidhamma* concepts (*paramattha, nāma-rūpa, kalāpa, vipassanā-ñāṇa*)',
      'The assumption that Burmese meditators ever sit cross-legged',
      'The assumption that S.N. Goenka spoke Hindi and English',
      'The assumption that Mahāsī Sayadaw was a Burmese monk',
    ],
    correctIndex: 0,
    correctExplanation:
      'Many contemporary mindfulness practitioners view *Abhidhamma* as dusty, irrelevant medieval scholasticism while adoring Burmese *vipassanā*—unaware that Ledi, Mahāsī, and U Ba Khin explicitly built their lay meditation methods directly out of Pāli Abhidhamma ontology.',
    teachingTakeaway:
      'Remove *Abhidhamma* from Burmese *vipassanā* and the whole technical engine (*nāma–rūpa*, *kalāpa*, 16 *ñāṇas*) disappears!',
    distractorAnalysis: {
      1: {
        trapName: 'Trivial Absurdity',
        whyTempting: 'None.',
        refutation: 'Seated posture is standard across Burmese retreats.',
      },
      2: {
        trapName: 'Biographical Fact',
        whyTempting: 'None.',
        refutation: 'Goenka famously gave bilingual Hindi and English discourses across India and globally.',
      },
      3: {
        trapName: 'Biographical Fact',
        whyTempting: 'None.',
        refutation: 'Mahāsī Sayadaw was indeed a celebrated Burmese Theravāda monk.',
      },
    },
  },
  {
    id: 'bmr-q-248',
    number: 248,
    tier: 'Advanced',
    subfield: 'dharmapala-protestant-buddhism',
    topic: 'Comparing *Anāgārika* with *Dasa-sil-mātā* in Sri Lanka',
    sourceAnchor: 'Tessa Bartholomeusz, Women Under the Bo Tree (1994); Gombrich & Obeyesekere (1988)',
    stem: 'How did the rise of the *dasa-sil-mātā* ("ten-precept mothers") movement in early-20th-century Sri Lanka parallel Anagārika Dharmapala’s male *anāgārika* innovation?',
    options: [
      'Both created liminal, celibate, robe-wearing renunciant roles outside classical full *bhikkhu/bhikkhunī* ordination—allowing women (*dasa-sil-mātās*, inspired partly by Burmese *thilashins*) to pursue contemplative study and social service amid colonial modernization',
      'Both eliminated celibacy to promote married clergy',
      'Both prohibited women from observing the Ten Precepts',
      'Both originated inside 1960s California Zen centers',
    ],
    correctIndex: 0,
    correctExplanation:
      'With formal Theravāda *bhikkhunī* ordination absent in Ceylon, pioneering Sri Lankan women like Catherine de Alwis (Sudharmācārī, trained in Burma in 1902–1905!) established the *dasa-sil-mātā* vocation—paralleling Dharmapala’s liminal celibate lay-renunciant *anāgārika* space.',
    teachingTakeaway:
      'Look at the Burma–Ceylon female connection: Sudharmācārī trained in Burma as a *thilashin* to launch Sri Lanka’s modern *dasa-sil-mātā* movement!',
    distractorAnalysis: {
      1: {
        trapName: 'Celibacy Inversion',
        whyTempting: 'Modern roles look "lay."',
        refutation: 'Both *anāgārika* and *dasa-sil-mātā* strictly observed lifelong celibacy (*brahmacariya*).',
      },
      2: {
        trapName: 'Name Contradiction',
        whyTempting: 'None.',
        refutation: '*Dasa-sil-mātā* literally means "Ten-Precept Mother."',
      },
      3: {
        trapName: 'Geographic/Date Error',
        whyTempting: 'Western Buddhism championed women.',
        refutation: 'Sri Lankan *dasa-sil-mātās* pioneered their movement in the early 1900s.',
      },
    },
  },
  {
    id: 'bmr-q-249',
    number: 249,
    tier: 'Expert',
    subfield: 'mcmahan-buddhist-modernism',
    topic: 'Diagnostic Audit of a Hybrid Modernist Passage',
    sourceAnchor: 'David L. McMahan (2008); Robert Sharf (1995); Erik Braun (2013)',
    stem: 'Evaluate the following modern seminar statement: *"Buddha never founded a religion or cared about ritual; he simply discovered an empirically verifiable 10-day inner stress-relief science proving all life is mystically one."* Which combination of errors from this Suite does this statement commit?',
    options: [
      'None—it summarizes Schopen, Braun, and McMahan accurately',
      'Colonial textualization (erasing ancient ritual/inscriptions), anachronistic projection of 1950s Burmese lay retreats onto 5th-c. BCE India, and conflating Scientific demythologization with Romantic cosmic-oneness mysticism',
      'Yinshun’s *qili qiji* excess combined with Taixu’s *guishen fojiao*',
      'Strict adherence to *Vimalakīrti* Pure Land orthodoxy',
    ],
    correctIndex: 1,
    correctExplanation:
      'Every clause triggers a distinct critical alarm from Suite 19: denying ancient ritual ignores Schopen’s inscriptions; projecting 10-day lay stress science back to 500 BCE erases 1885–1960s Burmese history (Braun); and fusing "empirical science" with "mystically one" exposes McMahan’s ambivalent Enlightenment–Romantic hybridity.',
    teachingTakeaway:
      'Mastering Suite 19 equips you to unpack every historical layer packed inside one casual contemporary slogan.',
    distractorAnalysis: {
      0: {
        trapName: 'Modernist Gullibility',
        whyTempting: 'Sounds like a bestselling mindfulness blurb.',
        refutation: 'Schopen, Braun, and McMahan all dismantle parts of that exact claim.',
      },
      2: {
        trapName: 'Chinese Category Mismatch',
        whyTempting: 'Uses suite vocabulary.',
        refutation: 'Neither Yinshun’s *qili qiji* nor funeral *guishen fojiao* describes Western 10-day stress-science slogans.',
      },
      3: {
        trapName: 'Scriptural Absurdity',
        whyTempting: 'None.',
        refutation: 'The *Vimalakīrti Sūtra* does not teach 10-day secular stress science.',
      },
    },
  },
  {
    id: 'bmr-q-250',
    number: 250,
    tier: 'Expert',
    subfield: 'taixu-renjian-fojiao',
    topic: 'Grand Synthesis Across Suite 19: Modernity, Agency & Canon',
    sourceAnchor: 'Synthesizing Almond, Olcott, Dharmapala, Ledi, Taixu, Yinshun, McMahan',
    stem: 'Stepping back across all seven subfields of Buddhist Modernism, Colonialism & Revival (1844–present), which overarching historical thesis best captures the global transformation?',
    options: [
      'European Orientalists single-handedly invented modern Buddhism in London while Asian monastics played zero active role',
      'Facing colonial rule, Christian missions, lost royal/imperial patronage, and secular modernity, Asian reformers (Gunananda, Dharmapala, Ledi, Mahāsī, Taixu, Yinshun) and Western interlocutors (Burnouf, Rhys Davids, Olcott, James, Carus) co-authored plural "Buddhist modernisms"—democratizing texts and meditation for the laity while wrestling continuously over ritual, nationalism, *śūnyatā*, and secularization',
      'Modern Buddhism merely copied 19th-century Burmese *vipassanā* identically across Sri Lanka, China, and America without regional variation',
      'All modernist reforms permanently eliminated devotional ritual, nationalism, and metaphysics from Buddhism worldwide',
    ],
    correctIndex: 1,
    correctExplanation:
      'Rather than one-way Western imposition or uniform global homogenization, modern Buddhism emerged as plural, contested East–West co-creations—from Sinhala *Protestant Buddhism* and Burmese *mass vipassanā* to Chinese *Renjian Fojiao* and Taiwan’s *Neo-Madhyamaka*—each negotiating ancient canonical fidelity alongside modern crisis and hybridity.',
    teachingTakeaway:
      'Think plural *Buddhist modernisms*: regional Asian crises + East–West cross-pollination = laicization, textualism, social engagement, and ongoing critical debate.',
    distractorAnalysis: {
      0: {
        trapName: 'Eurocentric Erasure',
        whyTempting: 'Power asymmetries in colonialism were real.',
        refutation: 'Denies decisive agency to Gunananda, Sumangala, Dharmapala, Ledi, Taixu, and Yinshun.',
      },
      2: {
        trapName: 'Monolithic Flattening',
        whyTempting: 'Burmese *vipassanā* spread very widely.',
        refutation: 'Ignores the radically distinct trajectories of Chinese/Taiwanese *Renjian Fojiao* and Sri Lankan *Protestant Buddhism*.',
      },
      3: {
        trapName: 'Secular Triumphalism',
        whyTempting: 'Demythologization feels dominant in Western media.',
        refutation: 'Devotional *pūjā*, *Tathāgatagarbha*, *dāna* merit-making, and religious nationalism remain vibrant across global Buddhism.',
      },
    },
  },
];
